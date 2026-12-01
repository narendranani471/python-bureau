/* Python Bureau browser runtime. Pyodide 0.27.7 supports classic workers.
 * All execution takes place in this terminable worker, never in the UI thread.
 * Official runtime: https://pyodide.org/en/0.27.7/usage/quickstart.html
 */
"use strict";

const PYODIDE_ROOT = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
let runtimePromise;
let seabornReady = false;
let busy = false;

function status(id, message) {
  self.postMessage({ id, type: "status", message });
}

async function getRuntime(id) {
  if (!runtimePromise) {
    status(id, "Preparing Python — the first download may take a moment…");
    runtimePromise = (async () => {
      importScripts(PYODIDE_ROOT + "pyodide.js");
      const runtime = await loadPyodide({ indexURL: PYODIDE_ROOT });
      await runtime.runPythonAsync(`
import os as _bureau_os
_bureau_os.environ['MPLBACKEND'] = 'Agg'
`);
      return runtime;
    })().catch((error) => {
      runtimePromise = undefined;
      throw new Error("Python could not be downloaded. Check your connection and allow cdn.jsdelivr.net, then run again. " + (error.message || error));
    });
  }
  return runtimePromise;
}

const HARNESS = String.raw`
import base64 as _base64
import builtins as _builtins
import contextlib as _contextlib
import io as _io
import json as _json
import os as _os
import sys as _sys
import tempfile as _tempfile
import traceback as _traceback
import types as _types
from pyodide.code import eval_code_async as _eval_code_async

class _CappedOutput(_io.StringIO):
    def __init__(self):
        super().__init__()
        self.truncated = False
    def write(self, value):
        text = str(value)
        remaining = 64000 - self.tell()
        if len(text) > remaining:
            self.truncated = True
        if remaining > 0:
            super().write(text[:remaining])
        return len(text)

def _no_interactive_input(prompt=''):
    raise RuntimeError('Use the case data or function arguments instead of input(); this editor does not provide interactive stdin.')

async def _run_submission(payload_json):
    payload = _json.loads(payload_json)
    captured = _CappedOutput()
    result = {'ok': False, 'stdout': '', 'error': '', 'plots': [], 'testsPassed': None}
    module = _types.ModuleType('_bureau_submission')
    module.__dict__['__builtins__'] = dict(vars(_builtins))
    module.__dict__['input'] = _no_interactive_input
    _sys.modules['_bureau_submission'] = module
    namespace = module.__dict__
    original_cwd = _os.getcwd()
    original_path = list(_sys.path)
    workspace = _tempfile.TemporaryDirectory(prefix='bureau_')
    _os.chdir(workspace.name)
    _sys.path.insert(0, workspace.name)
    try:
        with _contextlib.redirect_stdout(captured), _contextlib.redirect_stderr(captured):
            try:
                if 'matplotlib' in _sys.modules:
                    import matplotlib
                    matplotlib.use('Agg', force=True)
                    import matplotlib.pyplot as plt
                    plt.close('all')
                    matplotlib.rcdefaults()
                await _eval_code_async(payload.get('setup', ''), globals=namespace, filename='<case data>')
                value = await _eval_code_async(payload.get('code', ''), globals=namespace, filename='<your code>')
                if value is not None:
                    print(repr(value))
                if payload.get('mode') == 'test':
                    if not payload.get('tests', '').strip():
                        raise ValueError('This case does not contain validation tests.')
                    await _eval_code_async(payload['tests'], globals=namespace, filename='<case checks>')
                    result['testsPassed'] = True
                result['ok'] = True
            except BaseException:
                result['error'] = _traceback.format_exc()
                if payload.get('mode') == 'test':
                    result['testsPassed'] = False
            if 'matplotlib.pyplot' in _sys.modules:
                import matplotlib.pyplot as plt
                try:
                    for figure_number in plt.get_fignums()[:6]:
                        figure = plt.figure(figure_number)
                        buffer = _io.BytesIO()
                        figure.savefig(buffer, format='png', dpi=110, bbox_inches='tight', facecolor='white')
                        result['plots'].append('data:image/png;base64,' + _base64.b64encode(buffer.getvalue()).decode('ascii'))
                except BaseException as plot_error:
                    print('Plot rendering failed: ' + str(plot_error))
                finally:
                    plt.close('all')
    finally:
        _os.chdir(original_cwd)
        _sys.path[:] = original_path
        # Drop case-created modules, while keeping downloaded scientific libraries warm.
        for name, imported in list(_sys.modules.items()):
            module_path = getattr(imported, '__file__', '') or ''
            if name == '_bureau_submission' or str(module_path).startswith(workspace.name + _os.sep):
                _sys.modules.pop(name, None)
        workspace.cleanup()
    result['stdout'] = captured.getvalue() + ('\n[Output truncated after 64,000 characters.]' if captured.truncated else '')
    return _json.dumps(result)
`;

self.onmessage = async ({ data }) => {
  const request = data || {};
  const { id } = request;
  if (busy) {
    self.postMessage({ id, type: "result", ok: false, stdout: "", error: "Another case is already running. Wait for it to finish or stop execution.", plots: [], testsPassed: request.mode === "test" ? false : null });
    return;
  }
  busy = true;
  let context;
  try {
    const runtime = await getRuntime(id);
    const packages = [...new Set(Array.isArray(request.packages) ? request.packages : [])];
    const source = [request.setup || "", request.code || "", request.mode === "test" ? request.tests || "" : ""].join("\n");
    const needsSeaborn = packages.includes("seaborn") || /\b(?:import\s+seaborn|from\s+seaborn\b)/.test(source);
    const builtInPackages = packages.filter((name) => name !== "seaborn");
    if (needsSeaborn) builtInPackages.push("micropip", "numpy", "pandas", "matplotlib", "scipy");
    if (builtInPackages.length) {
      status(id, "Loading case libraries…");
      await runtime.loadPackage([...new Set(builtInPackages)]);
    }
    if (needsSeaborn && !seabornReady) {
      status(id, "Preparing Seaborn…");
      await runtime.runPythonAsync("import micropip\nawait micropip.install('seaborn==0.13.2', deps=False)");
      seabornReady = true;
    }
    await runtime.loadPackagesFromImports(source);
    // A new control dictionary and submission module are created for every run.
    const dict = runtime.globals.get("dict");
    context = dict();
    dict.destroy();
    context.set("_payload_json", JSON.stringify({
      setup: String(request.setup || ""),
      code: String(request.code || ""),
      tests: String(request.tests || ""),
      mode: request.mode === "test" ? "test" : "run"
    }));
    await runtime.runPythonAsync(HARNESS, { globals: context });
    status(id, "Running your code…");
    const json = await runtime.runPythonAsync("await _run_submission(_payload_json)", { globals: context });
    self.postMessage({ id, type: "result", ...JSON.parse(json) });
  } catch (error) {
    self.postMessage({ id, type: "result", ok: false, stdout: "", error: String(error.message || error), plots: [], testsPassed: request.mode === "test" ? false : null });
  } finally {
    if (context) context.destroy();
    busy = false;
  }
};
