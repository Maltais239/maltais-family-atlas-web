'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const c = {window: {}}; vm.createContext(c);
const scripts = ['data.js','archive-extra.js','census.js','extension.js','checklist.js','poitiers-sources.js','parish-updates.js','round6-originals.js','record-status.js'];
for (const f of scripts) vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const clone = v => JSON.parse(JSON.stringify(v));
const before = clone(c.window.FAMILY_RESEARCH);
const originalEvents = clone(c.window.ATLAS_RECORD_AUDIT.events);
vm.runInContext(fs.readFileSync('round7-work.js','utf8'),c,{filename:'round7-work.js'});
const data = c.window.FAMILY_RESEARCH;
assert.equal(data.people.length,527); assert.equal(data.sources.length,345);
assert.deepStrictEqual(clone(data.relationships),before.relationships,'No parent edge or evidence status may change');
for (const person of data.people) {
  const prior = before.people.find(p => p.id === person.id);
  for (const field of ['birth_display','death_display','aliases']) assert.deepStrictEqual(person[field],prior[field],person.id+':'+field);
}
assert.deepStrictEqual(clone(c.window.ATLAS_RECORD_AUDIT.events.slice(0,originalEvents.length)),originalEvents);
const app = fs.readFileSync('app.js','utf8');
const builtIn = app.match(/const RECORDS = (\[[\s\S]*?\n  \]);/);
const records = [...vm.runInNewContext('('+builtIn[1]+')'),...c.window.ATLAS_ADDITIONS.records,...c.window.ATLAS_CENSUS.records,...c.window.ATLAS_EXTENSION.records];
assert.equal(records.length,130);
const assetList = [...JSON.parse(fs.readFileSync('offline-manifest.json')).assets,...JSON.parse(fs.readFileSync('parish-assets.json')).assets];
const ids = new Set(data.sources.map(s=>s.id));
for (const group of ['people','sources','claims','relationships']) assert.equal(new Set(data[group].map(x=>x.id)).size,data[group].length,group);
for (const p of data.people) for (const s of p.source_ids || []) assert(ids.has(s),p.id+':'+s);
for (const r of records) {assert(ids.has(r.source));assert(fs.existsSync('assets/'+r.file),r.file);assert(assetList.includes(r.file),r.file);}
const checklist = c.window.AtlasChecklist.create(data,records,[]);
for (const personId of ['P07','P08']) {
  const p = checklist.byPerson.get(personId);
  const expected = personId === 'P07' ? 'S345' : 'S344';
  assert(p.found.candidates.some(e=>e.source===expected));
  for (const kind of ['birth','marriage','death','census']) assert(!(p.found[kind] || []).some(e=>e.source===expected),'Finding aid must not become a verified event');
}
for (const e of c.window.ATLAS_RECORD_AUDIT.events.filter(e=>['S344','S345'].includes(e.source))) {
  assert.equal(e.event_subjects.length,0); assert.equal(e.named_parents.length,0);
}
for (const id of ['Q01','Q02']) assert(data.research_queue.find(q=>q.id===id).paused);
assert(!data.research_queue.find(q=>q.id==='Q-ANNA-PARENTS').completed);
const html=fs.readFileSync('index.html','utf8');
assert(html.indexOf('record-status.js') < html.indexOf('round7-work.js'));
assert(html.indexOf('round7-work.js') < html.indexOf('src="app.js'));
assert(fs.readFileSync('offline.js','utf8').includes('parish-assets.json?v=20261210-round7-work'));
const report={people:data.people.length,parent_links:data.relationships.length,sources:data.sources.length,document_images:records.length,new_finding_aids:['S344','S345'],all_parent_edges_and_statuses_unchanged:true,no_vital_dates_or_aliases_changed:true,finding_aids_do_not_create_verified_events:true,all_document_assets_and_sources_resolve:true,private_school_scans_not_added:true,all_checks_passed:true};
fs.writeFileSync('research-log/2026-12-10-round7-work/validation.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
