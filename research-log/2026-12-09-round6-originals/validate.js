const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const c={window:{}};vm.createContext(c);
for(const f of ['data.js','archive-extra.js','census.js','extension.js','checklist.js','poitiers-sources.js','parish-updates.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const before=JSON.parse(JSON.stringify(c.window.FAMILY_RESEARCH));
vm.runInContext(fs.readFileSync('round6-originals.js','utf8'),c);
const d=c.window.FAMILY_RESEARCH,plain=x=>JSON.parse(JSON.stringify(x));
assert.equal(d.people.length,527);assert.equal(d.relationships.length,542);assert.equal(d.sources.length,338);
assert.equal(new Set(d.sources.map(s=>s.id)).size,338);
for(const old of before.people){
 const now=d.people.find(p=>p.id===old.id);
 if(!['P113','P205','P206','P37','P59','P60'].includes(old.id))assert.deepStrictEqual(plain(now),old,old.id);
}
for(const old of before.relationships){
 const now=d.relationships.find(r=>r.id===old.id);
 assert.equal(now.child_id,old.child_id);assert.equal(now.parent_id,old.parent_id);
 if(!['R055','R056','R203','R204'].includes(old.id))assert.deepStrictEqual(plain(now),old,old.id);
}
const builtin=fs.readFileSync('app.js','utf8').match(/const RECORDS = (\[[\s\S]*?\n  \]);/);
const records=[...vm.runInNewContext('('+builtin[1]+')'),...c.window.ATLAS_ADDITIONS.records,...c.window.ATLAS_CENSUS.records,...c.window.ATLAS_EXTENSION.records];
assert.equal(records.length,127);
const manifest=[...JSON.parse(fs.readFileSync('offline-manifest.json')).assets,...JSON.parse(fs.readFileSync('parish-assets.json')).assets];
for(const r of records){assert(d.sources.some(s=>s.id===r.source));assert(fs.existsSync('assets/'+r.file));assert(manifest.includes(r.file));for(const p of r.people)assert(d.people.some(i=>i.id===p));}
const checklist=c.window.AtlasChecklist.create(d,records,[]);
assert(checklist.byPerson.get('P113').found.birth.some(e=>e.source==='S337'));
assert(checklist.byPerson.get('P37').found.marriage.some(e=>e.source==='S338'));
for(const id of ['P205','P206']){
 assert(checklist.byPerson.get(id).found.named.some(e=>e.source==='S337'));
 assert(!checklist.byPerson.get(id).found.birth.some(e=>e.source==='S337'));
}
for(const id of ['P59','P60']){
 assert(checklist.byPerson.get(id).found.named.some(e=>e.source==='S338'));
 assert(!checklist.byPerson.get(id).found.marriage.some(e=>e.source==='S338'));
}
for(const id of ['R055','R056']){
 const r=d.relationships.find(r=>r.id===id);assert(r.evidence_status.includes('Original'));assert(r.source_ids.includes('S338'));
}
for(const id of ['P67','P69'])assert.equal(checklist.byPerson.get(id).found.birth.length,0);
assert.equal(checklist.byPerson.get('P05').found.birth.filter(e=>e.source==='S333').length,1);
assert.equal(d.research_queue.find(q=>q.id==='Q-STJ1873').priority,'High');
const source330=d.sources.find(s=>s.id==='S330');
assert(source330.evaluation.includes('[Lacroix?]'));assert(source330.evaluation.includes('former tentative Lavoie'));
assert(d.sources.find(s=>s.id==='S337').evaluation.includes('year qualifier is faint'));
const texts=vm.runInNewContext('('+fs.readFileSync('document-texts.js','utf8').match(/const texts = (\{[\s\S]*?\n  \});/)[1]+')');
assert.equal(Object.keys(texts).length,9);
assert(texts['1805-Royer-Pepin-Marriage.jpg'].french.includes('[Lacroix ?]'));
for(const item of JSON.parse(fs.readFileSync('research-log/2026-12-09-round6-originals/scan-integrity.json'))){
 const b=fs.readFileSync('assets/'+item.file);assert.equal(b.length,item.bytes);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),item.sha256);assert(texts[item.file].french.length>200);assert(texts[item.file].english.length>200);
}
const html=fs.readFileSync('index.html','utf8');assert(html.indexOf('parish-updates.js')<html.indexOf('round6-originals.js'));assert(html.indexOf('round6-originals.js')<html.indexOf('src="app.js'));
const result={people:527,parent_links:542,sources:338,document_images:127,new_originals:2,bilingual_records:9,royer_parent_links_now_original_supported:true,francois_own_baptism_reviewed:true,year_word_uncertainty_preserved:true,lacroix_reading_revision_explained:true,stjacques_marriage_not_promoted:true,unrelated_people_unchanged:true,scan_hashes_verified:true,all_checks_passed:true};
fs.writeFileSync('research-log/2026-12-09-round6-originals/validation.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
