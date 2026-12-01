const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sandbox = {window:{}};
const scripts = ['python-cases','data-cases','python-extra','analysis-extra','ml-extra',
  'python-classroom','analysis-classroom','ml-classroom'];
for (const name of scripts) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'dist',name+'.js'),'utf8'), sandbox, {filename:name});
}
const w = sandbox.window;
const cases = [...w.PYTHON_CASES,...w.DATA_CASES,...w.PYTHON_EXTRA_CASES,...w.ANALYSIS_EXTRA_CASES,...w.ML_EXTRA_CASES];
const notes = w.CLASSROOM_NOTES;
assert.deepEqual(Object.keys(notes).sort(),cases.map(c => c.id).sort(),'Every problem has exactly one teaching note');
for (const c of cases) {
  const note = notes[c.id];
  for (const field of ['heading','explain','worked','check','answer']) {
    assert(typeof note[field] === 'string' && note[field].trim(),c.id+' missing '+field);
  }
  assert(![c.hint,c.brief,c.explanation].includes(note.explain),c.id+' repeats the practice instructions');
}
const lessons = cases.map(c => [notes[c.id].heading,notes[c.id].explain,notes[c.id].worked].join('\n'));
assert.equal(new Set(lessons).size,lessons.length,'Each case has a distinct topic explanation');
const byTrack = {};
for (const c of cases) {
  byTrack[c.division] ??= {beginner:0,intermediate:0,advanced:0};
  byTrack[c.division][c.level]++;
}
console.log(JSON.stringify({topicLessons:cases.length,byTrack},null,2));
