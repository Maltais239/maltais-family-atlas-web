'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const c={window:{}};vm.createContext(c);
const scripts=['data.js','archive-extra.js','census.js','extension.js','checklist.js','poitiers-sources.js','parish-updates.js','round6-originals.js','record-status.js','round7-work.js'];
for(const f of scripts)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const clone=x=>JSON.parse(JSON.stringify(x));
const before=clone(c.window.FAMILY_RESEARCH);
vm.runInContext(fs.readFileSync('albert-baptism.js','utf8'),c,{filename:'albert-baptism.js'});
const d=c.window.FAMILY_RESEARCH;
assert.equal(d.people.length,527);assert.equal(d.relationships.length,542);assert.equal(d.sources.length,347);
const changed=d.relationships.filter(r=>JSON.stringify(r)!==JSON.stringify(before.relationships.find(b=>b.id===r.id)));
assert.deepStrictEqual(clone(changed.map(r=>r.id)).sort(),['R021','R022']);
for(const r of changed){assert.equal(r.child_id,'P11');assert(['P25','P26'].includes(r.parent_id));assert.equal(r.evidence_status,'Original baptism reviewed');assert(r.source_ids.includes('S346'));}
for(const p of d.people){const b=before.people.find(b=>b.id===p.id);for(const key of ['birth_display','death_display','display_name'])assert.deepStrictEqual(p[key],b[key],p.id+':'+key);if(!['P11','P25','P26'].includes(p.id))assert.deepStrictEqual(clone(p),b,p.id);}
for(const key of ['people','sources','relationships','claims'])assert.equal(new Set(d[key].map(x=>x.id)).size,d[key].length,key);
const sourceIds=new Set(d.sources.map(s=>s.id));
for(const p of d.people)for(const id of p.source_ids||[])assert(sourceIds.has(id),p.id+':'+id);
for(const q of d.claims)for(const id of q.source_ids||[])assert(sourceIds.has(id),q.id+':'+id);
const app=fs.readFileSync('app.js','utf8');
const builtIn=app.match(/const RECORDS = (\[[\s\S]*?\n  \]);/);
const records=[...vm.runInNewContext('('+builtIn[1]+')'),...c.window.ATLAS_ADDITIONS.records,...c.window.ATLAS_CENSUS.records,...c.window.ATLAS_EXTENSION.records];
assert.equal(records.length,132);
const assets=[...JSON.parse(fs.readFileSync('offline-manifest.json')).assets,...JSON.parse(fs.readFileSync('parish-assets.json')).assets];
for(const r of records){assert(sourceIds.has(r.source),r.source);assert(fs.existsSync('assets/'+r.file),r.file);assert(assets.includes(r.file),r.file);}
const ck=c.window.AtlasChecklist.create(d,records,[]);
assert.equal(ck.byPerson.get('P11').found.birth.filter(e=>e.source==='S346').length,1);
assert.equal(ck.byPerson.get('P11').found.birth.filter(e=>e.source==='S347').length,0);
for(const id of ['P25','P26']){assert(ck.byPerson.get(id).found.named.some(e=>e.source==='S346'));assert(!ck.byPerson.get(id).found.birth.some(e=>e.source==='S346'));}
for(const id of ['Q01','Q02'])assert(d.research_queue.find(q=>q.id===id).paused);
assert(!d.research_queue.find(q=>q.id==='Q34').completed);assert(d.research_queue.find(q=>q.id==='Q-ALB1869').completed);
assert.equal(ck.byPerson.get('P02').found.census.length,0);assert.equal(ck.byPerson.get('P02').found.candidates.length,2);
const texts=vm.runInNewContext('('+fs.readFileSync('document-texts.js','utf8').match(/const texts = (\{[\s\S]*?\n  \});/)[1]+')');
assert.equal(Object.keys(texts).length,15);const t=texts['1869-Joseph-Albert-Lavigne-Baptism.jpg'];
for(const lang of ['french','english']){assert(t[lang].includes('Uldaric Lavigne'));assert(t[lang].includes('Marguerite Dubois'));assert(t[lang].includes('Zoël Tourigny'));}
const html=fs.readFileSync('index.html','utf8');assert(html.indexOf('round7-work.js')<html.indexOf('albert-baptism.js'));assert(html.indexOf('albert-baptism.js')<html.indexOf('document-texts.js'));
for(const f of [...scripts,'albert-baptism.js','document-texts.js'])new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});
const map=JSON.parse(fs.readFileSync('research-log/2026-12-10-albert-baptism/fan-record-data.json'));
const green=map.flat().filter(x=>x.status==='record'),orange=map.flat().filter(x=>x.status==='need');assert.equal(green.length,18);assert.equal(orange.length,6);
assert.deepStrictEqual(orange.map(x=>x.id).sort(),['P07','P08','P12','P16','P27','P28']);
for(const m of JSON.parse(fs.readFileSync('research-log/2026-12-10-albert-baptism/original-manifest.json'))){assert.equal(crypto.createHash('sha256').update(fs.readFileSync('assets/'+m.file)).digest('hex'),m.sha256);}
const report={people:527,parent_links:542,sources:347,document_images:132,bilingual_records:15,changed_parent_links:changed.map(r=>r.id),supported_map_links:18,unresolved_map_links:6,original_files_preserved_unchanged:true,exact_birth_date_confirmed:true,index_not_counted_as_second_birth:true,other_parent_links_unchanged:true,other_open_questions_preserved:true,all_checks_passed:true};
fs.writeFileSync('research-log/2026-12-10-albert-baptism/validation.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
