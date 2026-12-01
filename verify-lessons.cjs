const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const sandbox={window:{}};
for(const f of ['python-cases','data-cases','python-extra','analysis-extra','ml-extra','python-lessons','analysis-lessons','ml-lessons'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'dist',f+'.js'),'utf8'),sandbox,{filename:f});
const w=sandbox.window,cases=[...w.PYTHON_CASES,...w.DATA_CASES,...w.PYTHON_EXTRA_CASES,...w.ANALYSIS_EXTRA_CASES,...w.ML_EXTRA_CASES],lessons=[...w.PYTHON_LESSONS,...w.ANALYSIS_LESSONS,...w.ML_LESSONS];
const ids=new Set(),titles=new Set(),assignments=new Map(),visuals=new Set();
for(const l of lessons){
  const note=l.id||'Unnamed lesson';
  assert(/^(py|da|ml)-lesson-[a-z0-9-]+$/.test(l.id),note+' ID');assert(!ids.has(l.id),note+' duplicate');ids.add(l.id);
  assert(!titles.has(l.title),note+' duplicate title');titles.add(l.title);
  assert(['python','analysis','ml'].includes(l.division),note+' division');assert(['beginner','intermediate','advanced'].includes(l.level),note+' level');
  for(const k of ['title','summary','code'])assert(typeof l[k]==='string'&&l[k].trim().length>5,note+' '+k);
  assert(l.objectives.length>=3,note+' objectives');assert(l.concepts.length>=2,note+' concepts');
  for(const [i,c] of l.concepts.entries())assert(c.title&&c.text.length>=(i<2?50:20),note+' substantial concept');
  assert(l.frames.length>=4,note+' frame count');const lines=l.code.split('\n').length;
  for(const f of l.frames){assert(f.title&&f.caption?.length>=20,note+' frame narration');for(const n of [].concat(f.focus))assert(Number.isInteger(n)&&n>=1&&n<=lines,note+' focus '+n+'/'+lines);const v=f.visual;assert(['cells','flow','table','bars','scatter'].includes(v.kind),note+' visual kind');visuals.add(v.kind);assert(v.label,note+' visual label');
    if(v.kind==='table'){assert(v.headers?.length&&v.rows?.length,note+' table');for(const row of v.rows)assert(row.length===v.headers.length,note+' rectangular table');}
    else if(v.kind==='scatter'){assert(v.points?.length,note+' points');for(const p of v.points)assert(Number.isFinite(p.x)&&Number.isFinite(p.y),note+' finite points');}
    else {assert(v.items?.length,note+' visual items');if(v.kind==='bars')for(const item of v.items)assert(Number.isFinite(Number(item.value)),note+' numeric bars');}
  }
  assert(new Set(l.frames.map(f=>JSON.stringify(f.visual))).size>=2,note+' distinct visual states');
  assert(l.quiz.question&&l.quiz.explanation?.length>=20,note+' quiz');assert(l.quiz.options.length===4,note+' quiz options');assert(Number.isInteger(l.quiz.answer)&&l.quiz.answer>=0&&l.quiz.answer<4,note+' quiz answer');
  assert(l.practiceIds?.length,note+' related practice');for(const id of l.practiceIds){assert(!assignments.has(id),id+' duplicate lesson assignment');const c=cases.find(c=>c.id===id);assert(c&&c.division===l.division,id+' valid division mapping');assignments.set(id,l.id);}
}
assert.equal(assignments.size,900,'Every case has a lesson');for(const c of cases)assert(assignments.has(c.id),c.id+' missing lesson');
console.log(JSON.stringify({lessons:lessons.length,byDivision:Object.fromEntries(['python','analysis','ml'].map(d=>[d,lessons.filter(l=>l.division===d).length])),levels:Object.fromEntries(['beginner','intermediate','advanced'].map(d=>[d,lessons.filter(l=>l.level===d).length])),frames:lessons.reduce((n,l)=>n+l.frames.length,0),linkedProblems:assignments.size,visualTypes:[...visuals]},null,2));
