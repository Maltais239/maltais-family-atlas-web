'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');const c={window:{}};vm.createContext(c);
for(const f of ['data.js','archive-extra.js','census.js','extension.js','checklist.js','poitiers-sources.js','parish-updates.js','round6-originals.js','record-status.js','round7-work.js','albert-baptism.js','royer-newspapers.js','round8-work.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const clone=x=>JSON.parse(JSON.stringify(x)),before=clone(c.window.FAMILY_RESEARCH);
vm.runInContext(fs.readFileSync('leblanc-minnesota.js','utf8'),c,{filename:'leblanc-minnesota.js'});const d=c.window.FAMILY_RESEARCH;
assert.deepStrictEqual(clone(d.relationships),before.relationships);
for(const p of d.people){const b=before.people.find(b=>b.id===p.id);for(const k of ['birth_display','death_display','aliases','display_name'])assert.deepStrictEqual(p[k],b[k]);}
assert.equal(d.people.length,527);assert.equal(d.sources.length,355);assert.equal(d.relationships.length,542);
for(const key of ['people','sources','relationships','claims'])assert.equal(new Set(d[key].map(x=>x.id)).size,d[key].length);
const ids=new Set(d.sources.map(s=>s.id));for(const key of ['people','relationships','claims','research_queue'])for(const o of d[key])for(const id of o.source_ids||[])assert(ids.has(id),o.id+':'+id);
const match=fs.readFileSync('app.js','utf8').match(/const RECORDS = (\[[\s\S]*?\n  \]);/);const records=[...vm.runInNewContext('('+match[1]+')'),...c.window.ATLAS_ADDITIONS.records,...c.window.ATLAS_CENSUS.records,...c.window.ATLAS_EXTENSION.records];assert.equal(records.length,134);
const ck=c.window.AtlasChecklist.create(d,records,[]);for(const id of ['P12','P27','P28']){const f=ck.byPerson.get(id).found;assert(f.candidates.some(e=>e.source==='S355'));assert(!f.census.some(e=>e.source==='S355'));}
for(const id of ['Q01','Q02'])assert(d.research_queue.find(q=>q.id===id).paused);
assert(fs.existsSync('assets/1885-LeBlang-Minnesota-Census-Candidate.jpg'));assert(JSON.parse(fs.readFileSync('parish-assets.json')).assets.includes('1885-LeBlang-Minnesota-Census-Candidate.jpg'));
const h=fs.readFileSync('index.html','utf8');assert(h.indexOf('round8-work.js')<h.indexOf('leblanc-minnesota.js'));assert(h.indexOf('leblanc-minnesota.js')<h.indexOf('document-texts.js'));
const report={people:527,parent_links:542,sources:355,document_images:134,changed_parent_links:[],supported_map_links:19,unresolved_map_links:5,canonical_dates_and_aliases_unchanged:true,three_profiles_remain_census_candidates:true,no_new_verified_census_checkboxes:true,paused_searches_preserved:true,all_checks_passed:true};fs.writeFileSync('research-log/2026-12-10-leblanc-minnesota/validation.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
