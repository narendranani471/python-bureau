const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={window:{}};vm.createContext(context);
for(const f of ['python-cases','data-cases','python-extra','analysis-extra','ml-extra'])vm.runInContext(fs.readFileSync(__dirname+'/dist/'+f+'.js','utf8'),context,{filename:f+'.js'});
const w=context.window,all=[...w.PYTHON_CASES,...w.DATA_CASES,...w.PYTHON_EXTRA_CASES,...w.ANALYSIS_EXTRA_CASES,...w.ML_EXTRA_CASES];
assert.strictEqual(all.length,900);assert.strictEqual(new Set(all.map(c=>c.id)).size,900);
for(const d of ['python','analysis','ml']){const list=all.filter(c=>c.division===d);assert.strictEqual(list.length,300,d);for(const l of ['beginner','intermediate','advanced'])assert.strictEqual(list.filter(c=>c.level===l).length,100,d+' '+l);}
const duplicateTitles=all.filter((c,i)=>all.findIndex(x=>x.title.toLowerCase()===c.title.toLowerCase())!==i).map(c=>c.id+': '+c.title);
assert.strictEqual(duplicateTitles.length,0,'Duplicate titles: '+duplicateTitles.join(', '));
for(const c of all){for(const key of ['id','division','level','topic','title','description','brief','starter','solution','tests','hint','example','explanation'])assert(typeof c[key]==='string'&&c[key].trim(),c.id+' missing '+key);assert(Array.isArray(c.tags)&&Array.isArray(c.packages),c.id+' arrays');assert(c.minutes>0&&c.xp>0,c.id+' positive metadata');assert(/assert|raise/.test(c.tests),c.id+' assertions');assert(c.starter!==c.solution,c.id+' identical starter');assert(typeof c.setup==='string',c.id+' setup');}
const libraries=Object.fromEntries(['SQL','Pandas','NumPy','Matplotlib','Seaborn'].map(t=>[t,all.filter(c=>c.division==='analysis'&&c.topic===t).length]));
console.log(JSON.stringify({total:all.length,byDivision:{python:300,analysis:300,ml:300},eachLevel:100,analysisLibraries:libraries,uniqueTitles:900},null,2));
if(process.argv.includes('--export'))fs.writeFileSync(__dirname+'/../all-cases.json',JSON.stringify(all));
