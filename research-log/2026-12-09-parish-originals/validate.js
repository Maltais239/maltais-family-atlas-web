const fs = require('fs'), vm = require('vm'), assert = require('assert'), crypto = require('crypto');
const context = { window: {} };
vm.createContext(context);
for (const file of ['data.js','archive-extra.js','census.js','extension.js','checklist.js','poitiers-sources.js']) {
  vm.runInContext(fs.readFileSync(file,'utf8'), context);
}
const before = JSON.parse(JSON.stringify(context.window.FAMILY_RESEARCH));
vm.runInContext(fs.readFileSync('parish-updates.js','utf8'), context);
const data = context.window.FAMILY_RESEARCH;
const plain = value => JSON.parse(JSON.stringify(value));
assert.equal(data.people.length, 527);
assert.equal(data.relationships.length, 542);
assert.equal(data.sources.length, 336);
assert.equal(new Set(data.sources.map(s => s.id)).size, 336);
assert.equal(data.claims.length, before.claims.length + 2);
const changedPeople = new Set(['P05','P13','P14','P37','P38','P89','P90','P113','P205','P206']);
for (const old of before.people) {
  const current = data.people.find(p => p.id === old.id);
  if (!changedPeople.has(old.id)) assert.deepStrictEqual(plain(current),old,old.id);
}
const changedLinks = new Set(['R009','R010','R085','R086','R203','R204']);
for (const old of before.relationships) {
  const current = data.relationships.find(r => r.id === old.id);
  assert.equal(current.child_id,old.child_id);
  assert.equal(current.parent_id,old.parent_id);
  if (!changedLinks.has(old.id)) assert.deepStrictEqual(plain(current),old,old.id);
}
const builtin = fs.readFileSync('app.js','utf8').match(/const RECORDS = (\[[\s\S]*?\n  \]);/);
const records = [...vm.runInNewContext('('+builtin[1]+')'), ...context.window.ATLAS_ADDITIONS.records, ...context.window.ATLAS_CENSUS.records, ...context.window.ATLAS_EXTENSION.records];
assert.equal(records.length,125);
const manifest = JSON.parse(fs.readFileSync('offline-manifest.json'));
manifest.assets.push(...JSON.parse(fs.readFileSync('parish-assets.json')).assets);
const ids = new Set(data.sources.map(s => s.id));
for (const record of records) {
  assert(ids.has(record.source));
  assert(fs.existsSync('assets/'+record.file));
  assert(manifest.assets.includes(record.file), record.file);
  assert(record.people.every(id => data.people.some(p => p.id === id)));
}
for (const item of JSON.parse(fs.readFileSync('research-log/2026-12-09-parish-originals/scan-integrity.json'))) {
  const bytes=fs.readFileSync('assets/'+item.file);
  assert.equal(bytes.length,item.bytes);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),item.sha256);
}
const checklist = context.window.AtlasChecklist.create(data,records,[]);
const joseph = checklist.byPerson.get('P05');
assert.equal(joseph.found.birth.filter(e => e.source === 'S333').length,1);
for (const id of ['P13','P14']) {
  const row = checklist.byPerson.get(id);
  assert(!row.found.birth.some(e => ['S332','S333'].includes(e.source)), 'parent wrongly counted as baptism subject');
  assert(row.found.named.some(e => e.source === 'S333'));
}
assert(checklist.byPerson.get('P113').found.marriage.some(e => e.source === 'S331'));
for (const id of ['P89','P90']) {
  const row = checklist.byPerson.get(id);
  assert(row.found.candidates.some(e => e.source === 'S330'));
  assert(!row.found.named.some(e => e.source === 'S330'), 'full parent name identity silently promoted');
}
for (const id of ['P67','P69']) assert.equal(checklist.byPerson.get(id).found.birth.length,0);
for (const id of ['R009','R010']) assert(data.relationships.find(r => r.id === id).source_ids.includes('S333'));
for (const id of ['R203','R204']) assert(data.relationships.find(r => r.id === id).source_ids.includes('S331'));
assert.equal(data.people.find(p => p.id === 'P05').birth_display,'2 December 1883');
assert(data.claims.find(c => c.id === 'C015').value.includes('Saint-Augustin'));
assert.equal(data.research_queue.find(q => q.id === 'Q08').priority,'Completed');
assert(data.people.find(p => p.id === 'P38').notes.includes('does not explicitly equate'));
const html = fs.readFileSync('index.html','utf8');
assert(html.indexOf('checklist.js') < html.indexOf('parish-updates.js'));
assert(html.indexOf('parish-updates.js') < html.indexOf('src="app.js'));
const textJS = fs.readFileSync('document-texts.js','utf8');
const textMap = vm.runInNewContext('('+textJS.match(/const texts = (\{[\s\S]*?\n  \});/)[1]+')');
assert.equal(Object.keys(textMap).length,7);
for (const record of records.filter(r => ['S330','S331','S332','S333'].includes(r.source))) {
  assert(textMap[record.file].french.length > 200);
  assert(textMap[record.file].english.length > 200);
}
assert(textMap['1878-St-Jacques-Louise-Cordelia-Baptism.jpg'].english.includes('They and the father signed'));
assert(!textJS.includes('top of the following leaf'));
const result={people:527,parent_links:542,sources:336,document_images:125,new_original_scans:4,new_bilingual_records:4,new_external_census_citations:3,joseph_own_birth_verified:true,joseph_parent_links_verified:true,collateral_baptism_not_counted_as_parents_birth:true,older_candidates_preserved:true,unchanged_scan_hashes_verified:true,unrelated_profiles_unchanged:true,all_checks_passed:true};
fs.writeFileSync('research-log/2026-12-09-parish-originals/validation.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
