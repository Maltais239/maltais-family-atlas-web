'use strict';
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const c = { window: {} }; vm.createContext(c);
const plain = value => JSON.parse(JSON.stringify(value));
const scripts = ['data.js', 'archive-extra.js', 'census.js', 'extension.js', 'checklist.js', 'poitiers-sources.js', 'parish-updates.js', 'round6-originals.js'];
for (const name of scripts) vm.runInContext(fs.readFileSync(name, 'utf8'), c, {filename: name});
const before = plain(c.window.FAMILY_RESEARCH);
const auditBefore = plain(c.window.ATLAS_RECORD_AUDIT.events);
vm.runInContext(fs.readFileSync('record-status.js', 'utf8'), c, {filename: 'record-status.js'});
const data = c.window.FAMILY_RESEARCH;
assert.equal(data.people.length, 527);
assert.equal(data.sources.length, 343);
assert.deepStrictEqual(plain(data.relationships), before.relationships, 'Every parent edge and evidence status must stay unchanged');
for (const person of before.people) {
  if (person.id !== 'P02') assert.deepStrictEqual(plain(data.people.find(p => p.id === person.id)), person, person.id);
}
for (const key of ['birth_display', 'death_display']) assert.equal(data.people.find(p => p.id === 'P02')[key], before.people.find(p => p.id === 'P02')[key]);
assert.deepStrictEqual(plain(c.window.ATLAS_RECORD_AUDIT.events.slice(0, auditBefore.length)), auditBefore);
for (const key of ['people', 'sources', 'relationships', 'claims']) {
  const ids = data[key].map(item => item.id);
  assert.equal(new Set(ids).size, ids.length, key + ' IDs must remain unique');
}
const sourceIds = new Set(data.sources.map(s => s.id)), people = new Set(data.people.map(p => p.id));
for (const person of data.people) for (const source of person.source_ids || []) assert(sourceIds.has(source), person.id + ':' + source);
for (const claim of data.claims) {
  for (const source of claim.source_ids || []) assert(sourceIds.has(source), claim.id + ':' + source);
  for (const person of claim.person_ids || []) assert(people.has(person), claim.id + ':' + person);
}
for (const event of c.window.ATLAS_RECORD_AUDIT.events) {
  assert(sourceIds.has(event.source), event.event_id);
  for (const field of ['event_subjects', 'named_parents', 'named_other', 'candidate_people']) for (const person of event[field]) assert(people.has(person), event.event_id + ':' + person);
}
const app = fs.readFileSync('app.js', 'utf8');
const builtIn = app.match(/const RECORDS = (\[[\s\S]*?\n  \]);/);
const records = [...vm.runInNewContext('(' + builtIn[1] + ')'), ...c.window.ATLAS_ADDITIONS.records, ...c.window.ATLAS_CENSUS.records, ...c.window.ATLAS_EXTENSION.records];
assert.equal(records.length, 129, 'No private image or new document image is bundled');
const assets = [...JSON.parse(fs.readFileSync('offline-manifest.json')).assets, ...JSON.parse(fs.readFileSync('parish-assets.json')).assets];
for (const record of records) {
  assert(sourceIds.has(record.source), record.file);
  assert(fs.existsSync('assets/' + record.file), record.file);
  assert(assets.includes(record.file), record.file);
}
const checklist = c.window.AtlasChecklist.create(data, records, []);
const anna = checklist.byPerson.get('P02');
assert.equal(anna.found.census.length, 0, 'Candidate identities do not create verified census coverage');
assert.equal(anna.found.birth.length, 0);
assert.equal(anna.found.marriage.length, 0);
assert.equal(anna.found.candidates.length, 2);
assert.deepStrictEqual(plain(anna.found.candidates.map(e => e.source)).sort(), ['S342', 'S343']);
for (const event of anna.found.candidates) {
  assert.equal(event.recordIndex, -1, 'Candidate opens the citation rather than a private local image');
  assert.equal(event.files.length, 0);
}
assert(!data.people.find(p => p.id === 'P02').aliases.includes('Mary'));
assert(data.sources.find(s => s.id === 'S343').evaluation.includes('both parents were deceased'));
assert(data.sources.find(s => s.id === 'S343').evaluation.includes('birthplaces conflict'));
assert(data.sources.find(s => s.id === 'S341').evaluation.includes('not an original recording'));
for (const source of data.sources.filter(s => ['S341', 'S342', 'S343'].includes(s.id))) assert.equal(source.local_files, '');
const reconciled = data.research_queue.filter(q => q.status_reconciled === '2026-12-10' && q.completed);
assert.equal(reconciled.length, 12);
for (const q of reconciled) { assert.equal(q.priority, 'Completed'); assert(q.completed); }
for (const id of ['Q-STJ1873', 'Q-RIV1779']) assert(data.research_queue.find(q => q.id === id).completed);
for (const id of ['Q19', 'Q34', 'Q-ROIREAU-IDENTITY', 'Q-ANNA-PARENTS']) assert(!data.research_queue.find(q => q.id === id).completed, id + ' must remain open');
for (const id of ['Q01', 'Q02']) {
  const q = data.research_queue.find(q => q.id === id);
  assert(q.paused); assert(!q.completed, 'Paused searches are unresolved, not completed');
}
assert(app.includes('!task.paused'));
assert(data.research_queue.find(q => q.id === 'Q11').current_status.includes('no-match status is superseded'));
assert(app.includes('${escape(auditDate)}'));
assert(!app.includes('compare both Baie-Saint-Paul and Grande-Baie for their 1845 marriage'));
const html = fs.readFileSync('index.html', 'utf8');
assert(html.indexOf('round6-originals.js') < html.indexOf('record-status.js'));
assert(html.indexOf('record-status.js') < html.indexOf('src="app.js'));
for (const name of [...scripts, 'record-status.js', 'app.js']) new vm.Script(fs.readFileSync(name, 'utf8'), {filename: name});
const texts = vm.runInNewContext('(' + fs.readFileSync('document-texts.js', 'utf8').match(/const texts = (\{[\s\S]*?\n  \});/)[1] + ')');
const result = {
  baseline_commit: '87416c02267241a347789a9a0c91262f341a100f',
  people: data.people.length, parent_links: data.relationships.length, sources: data.sources.length,
  document_images: records.length, bilingual_records: Object.keys(texts).length,
  stale_completed_tasks_reconciled: reconciled.length,
  paused_grandparent_registration_searches_preserved: 2,
  anna_candidate_census_references: anna.found.candidates.length,
  anna_verified_census_image_coverage: anna.found.census.length,
  all_existing_parent_edges_unchanged: true,
  no_private_scans_bundled: true,
  unresolved_parentage_and_aliases_preserved: true,
  sources_and_document_assets_resolve: true,
  all_checks_passed: true
};
fs.writeFileSync('research-log/2026-12-10-record-status/validation.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
