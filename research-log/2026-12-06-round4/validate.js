const fs=require('fs'),vm=require('vm'),assert=require('assert'),cp=require('child_process'),crypto=require('crypto');
const baseline='e9ff22b5a112d817754a5893209075aa77b137d4';
const plain=x=>JSON.parse(JSON.stringify(x));
const gitFile=f=>cp.execFileSync('git',['show',baseline+':'+f],{maxBuffer:5e6}).toString();
const current={window:{}},prior={window:{}};vm.createContext(current);vm.createContext(prior);
for(const f of ['data.js','archive-extra.js','census.js','extension.js','checklist.js']){
  vm.runInContext(fs.readFileSync(f,'utf8'),current);vm.runInContext(gitFile(f),prior);
}
const d=current.window.FAMILY_RESEARCH,b=prior.window.FAMILY_RESEARCH;
assert.deepStrictEqual(plain(d),JSON.parse(fs.readFileSync('research.json')));
assert.equal(d.version,'2026-12-06-round4-reviewed');
assert.equal(d.people.length,527);assert.equal(d.relationships.length,542);assert.equal(d.sources.length,326);
assert.deepStrictEqual(plain(d.relationships),plain(b.relationships),'all parent links and their evidence statuses must stay unchanged');
assert.deepStrictEqual(d.people.map(p=>p.id).join('|'),b.people.map(p=>p.id).join('|'));
const permitted=new Set(['P67','P69','P71','P72']);
for(let i=0;i<d.people.length;i++){
  const p=d.people[i],old=b.people[i];
  for(const key of new Set([...Object.keys(p),...Object.keys(old)])){
    if(permitted.has(p.id)&&['notes','source_ids'].includes(key))continue;
    assert.deepStrictEqual(plain(p[key]??null),plain(old[key]??null),p.id+' changed '+key);
  }
}
assert.deepStrictEqual(d.sources.slice(321).map(s=>s.id).join('|'),'S322|S323|S324|S325|S326');
const pids=new Set(d.people.map(p=>p.id)),sids=new Set(d.sources.map(s=>s.id));
assert.equal(pids.size,527);assert.equal(sids.size,326);
for(const p of d.people)for(const s of p.source_ids)assert(sids.has(s),p.id+' missing source '+s);
for(const c of d.claims)for(const s of c.source_ids)assert(sids.has(s));
const builtin=fs.readFileSync('app.js','utf8').match(/const RECORDS = (\[[\s\S]*?\n  \]);/);assert(builtin);
const recordList=ctx=>[...vm.runInNewContext('('+builtin[1]+')'),...ctx.window.ATLAS_ADDITIONS.records,...ctx.window.ATLAS_CENSUS.records,...ctx.window.ATLAS_EXTENSION.records];
const records=recordList(current),oldRecords=recordList(prior),audit=current.window.ATLAS_RECORD_AUDIT;
assert.equal(records.length,118);assert.equal(oldRecords.length,114);assert.equal(audit.events.length,61);
const manifest=JSON.parse(fs.readFileSync('offline-manifest.json'));
for(const r of records){assert(sids.has(r.source));assert(fs.existsSync('assets/'+r.file),r.file);assert(manifest.assets.includes(r.file),r.file+' absent offline');for(const p of r.people)assert(pids.has(p));}
for(const e of audit.events){assert(sids.has(e.source));for(const key of ['event_subjects','named_parents','named_other','candidate_people'])for(const p of e[key])assert(pids.has(p));for(const f of e.files)assert(records.some(r=>r.source===e.source&&r.file===f));}
for(const sid of ['S322','S323','S325']){
  const e=audit.events.find(e=>e.source===sid);assert(e);assert(e.candidate_people.length>0);
  assert.equal(e.event_subjects.length+e.named_parents.length+e.named_other.length,0,'candidate source promoted: '+sid);
}
const candidate1756=audit.events.find(e=>e.source==='S319');assert.equal(candidate1756.event_subjects.length,0);assert(candidate1756.candidate_people.includes('P67'));
const actual=current.window.AtlasChecklist.create(d,records,[]),old=prior.window.AtlasChecklist.create(b,oldRecords,[]);
for(const r of actual.rows){const o=old.byPerson.get(r.id);assert.equal(r.ownCount,o.ownCount,r.id+' own-event promotion');assert.equal(r.primaryCount,o.primaryCount,r.id+' original-appearance promotion');}
for(const pid of ['P67','P69'])assert.equal(actual.byPerson.get(pid).found.birth.length,0,pid+' must not have a verified own birth');
for(const pid of ['P71','P72'])assert.equal(actual.byPerson.get(pid).found.marriage.length,0,pid+' must not have a verified own marriage');
const newSources=Object.fromEntries(d.sources.slice(321).map(s=>[s.id,s]));
assert(newSources.S323.evaluation.includes('Marie-Françoise'));
assert(newSources.S323.evaluation.includes('candidate associations only'));
assert(d.sources.find(s=>s.id==='S319').evaluation.includes('physical damage is not established'));
assert(!/damaged/.test(d.sources.find(s=>s.id==='S319').evaluation));
assert(d.sources.find(s=>s.id==='S316').locator.startsWith('Saint-Louis-de-l’Isle-aux-Coudres'));
assert.equal(records.filter(r=>r.source==='S325').length,2);
assert(records.filter(r=>r.source==='S325').every(r=>!/original/i.test(r.type)));
for(const item of JSON.parse(fs.readFileSync('research-log/2026-12-06-round4/scan-integrity.json'))){
  const bytes=fs.readFileSync('assets/'+item.file);assert.equal(bytes.length,item.bytes);assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),item.sha256);
  if(item.source_id==='S323')assert.equal(item.sha256,'a0a0c07c014151574d65aabfb12cd9b7939fa1aa5f0aff881fdbdd589093033a');
}
for(const f of ['index.html','offline.js']){const text=fs.readFileSync(f,'utf8');assert(text.includes('20261206-round4-reviewed'));assert(!text.includes('20261205-maltais-1753'));}
const counts={};for(const kind of ['birth','marriage','death','census'])counts[kind]=new Set(audit.events.filter(e=>e.kind===kind).flatMap(e=>e.event_subjects)).size;
const result={version:d.version,baseline,people:527,parent_links:542,sources:326,document_images:118,original_record_images:records.filter(r=>/original/i.test(r.type)).length,checklist_events:61,own_event_counts:counts,all_people_names_vital_dates_aliases_preserved:true,all_parent_links_and_statuses_preserved:true,candidate_french_records_not_promoted:true,tanguay_not_counted_as_original:true,original_poitiers_jpeg_unchanged:true,all_checks_passed:true};
assert.equal(result.original_record_images,76);assert.deepStrictEqual(counts,{birth:13,marriage:28,death:2,census:22});
fs.writeFileSync('research-log/2026-12-06-round4/validation.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
