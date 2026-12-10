'use strict';
// Historical records reviewed 9 December 2026. Loaded after the base data and audit.
(() => {
  const data = window.FAMILY_RESEARCH;
  const addSources = [
  {
    "id": "S330",
    "title": "Clément Royer and Isabelle Pépin marry, 1805",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-8993-N97T-Z?wc=HCV9-PTL%3A19341401%2C19341402%2C19183701%26cc%3D1321742&cc=1321742&lang=en&i=364&groupId=1321742",
    "locator": "Saint-Charles-de-Bellechasse, BMS 1773–1812, manuscript p.44, M7, left page below the middle. FamilySearch collection 1321742, image 365 of 437.",
    "local_files": "assets/1805-Royer-Pepin-Marriage.jpg",
    "evaluation": "Clément Royer, farmer and widower of deceased Marie-Louise [Lavoie?], marries Isabelle Pépin dite Lachance, a minor, daughter of Charles Pépin dit Lachance and Angélique Hély dite Breton, of this parish. Witnesses include three Royer brothers, the bride’s father Charles and brother Étienne Pépin. Clément’s parents are not named. The recorded short parent names support the proposed Pépin/Élie family, but the longer compiled given names remain to be checked. Isabelle in this entry is not an explicit alias bridge to Élisabeth in the son’s 1855 marriage S287. Complete register spread downloaded from FamilySearch. Uncertain transcription readings are bracketed.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S331",
    "title": "François Rivard dit Lavigne’s first marriage, 1779",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L993-XCBV?wc=HC6Q-VZ9%3A22391701%2C22391702%2C22391703%26cc%3D1321742&cc=1321742&lang=en&i=163&groupId=1321742",
    "locator": "Saint-Pierre-les-Becquets, BMS 1734–1821, 15 February 1779, complete entry on the left page. FamilySearch collection 1321742, image 164 of 640. No act number assigned here.",
    "local_files": "assets/1779-Rivard-Lavigne-Genest-Marriage.jpg",
    "evaluation": "François Rivard dit Lavigne, of Gentilly, marries Élisabeth Genest dite Labarre. His parents are Joseph Rivard dit Lavigne and Marie-Josette Richard. This directly supports the proposed parent pair, although Jacques, part of the compiled father’s name Joseph-Jacques, is not written here. The bride is the deceased first wife named in the 1783 remarriage S295; she is distinct from the second wife Élisabeth Roiroux dite Laliberté. This marriage does not establish François’s exact birth date. Complete register spread downloaded from FamilySearch. Uncertain transcription readings are bracketed.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S332",
    "title": "Marie Louise Cordélia St-Jacques’s baptism, 1878",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G999-28P4?wc=HCS9-HZ9%3A16144001%2C16144002%2C16362101%26cc%3D1321742&cc=1321742&lang=en&i=44&groupId=1321742",
    "locator": "Saint-Augustin, Deux-Montagnes (Mirabel), civil register 1878, sixteenth leaf, B45, upper right. FamilySearch collection 1321742, BMS 1877–1894, image 45 of 438. Scan provided by BAnQ.",
    "local_files": "assets/1878-St-Jacques-Louise-Cordelia-Baptism.jpg",
    "evaluation": "Marie Louise Cordélia is born and baptized on 29 October 1878, daughter of farmer Michel St-Jacques and Marie Célina Labrosse, of the parish. Godparents Ovide St-Jacques and his wife Angélique Beaulieu. The godparents and father sign. This collateral baptism corroborates the parents in Joseph’s 1883 baptism and the Cordelia child in the 1881/1891/1901 households. Cordélia has no separate person profile in the current atlas. Complete register spread downloaded from FamilySearch. Uncertain transcription readings are bracketed.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S333",
    "title": "Joseph Jérémie Émile St-Jacques’s baptism, 1883",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L999-28DB?wc=HCS9-HZ9%3A16144001%2C16144002%2C16362101%26cc%3D1321742&cc=1321742&lang=en&i=155&groupId=1321742",
    "locator": "Saint-Augustin, Deux-Montagnes (Mirabel), civil register 1883, B46, bottom left. FamilySearch collection 1321742, BMS 1877–1894, image 156 of 438. Scan provided by BAnQ.",
    "local_files": "assets/1883-St-Jacques-Joseph-Jeremie-Emile-Baptism.jpg",
    "evaluation": "Joseph Jérémie Émile is born and baptized on 2 December 1883, son of farmer Michel St-Jacques and Marie Célina Labrosse, of this parish. Godparents Jérémie St-Jacques and Rose de Lima Lefebvre, his wife. Both godparents and the father sign. The full given names, exact date, named parents and later census household support the identification with Joseph in the Beaumont history. Saint-Augustin is the baptism parish; the earlier Sainte-Scholastique baptism attribution is corrected. This record does not supply the parents’ own birth dates or prove earlier Cheval generations. Complete register spread downloaded from FamilySearch. Uncertain transcription readings are bracketed.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S334",
    "title": "Michel and Célina St-Jacques household, 1881",
    "type": "Original census image reviewed; external viewer",
    "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=22341033&ST=SCTB",
    "locator": "1881 Canada census, Deux-Montagnes 95, Saint-Augustin subdistrict D, p.13, dwelling 53, family 55, lines 13–20; C-13223, e008164740.",
    "local_files": "",
    "evaluation": "Michel St-Jacques 28, cultivator, Célina 31, Oscar 6, Edmond 5, Aimé 4, Alphonsine 3, Cordelia 2 and Raoul 1. Matching children support continuity with 1891 and 1901. Joseph, born in 1883, is not present. The mother’s maiden surname is not supplied. Original reviewed in LAC viewer; no local image copy. Use S332/S333 for Labrosse parentage.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S335",
    "title": "Joseph in Michel and Célina St-Jacques’s household, 1891",
    "type": "Original census image reviewed; external viewer",
    "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=27440151&ST=SCTB",
    "locator": "1891 Canada census, Deux-Montagnes 150, Sainte-Scholastique L, pp.12–13, family 58; Joseph p.13 line 8; T-6393, 30953_148195-00237.",
    "local_files": "",
    "evaluation": "Michel 38 and Célina 41 finish p.12. Children continue on p.13, including Joseph, son, age 8, Oscar, Edmond, Cordelia and Raoul. At the return date 13 April 1891, the independently verified 2 December 1883 birth would make Joseph seven. Preserve the reported age eight as a minor discrepancy. Original reviewed in LAC viewer; no local image copy.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S336",
    "title": "Joseph St-Jacques’s reported birth date in the 1901 census",
    "type": "Original census image reviewed; external viewer",
    "url": "https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=38663914&ST=SCTB",
    "locator": "1901 Canada census, Deux-Montagnes 151, Sainte-Scholastique L, division 2, p.1, family 3; T-6520, z000135671.",
    "local_files": "",
    "evaluation": "Michel is head, Célina wife and Joseph son, age 17, born 2 December 1883. The month is a ditto below Raoul’s December. Cordelia and Raoul also appear. This agrees with the birth date now independently read in baptism S333. Original reviewed in LAC viewer; no local image copy.",
    "accessed": "2026-12-09"
  }
];
  data.sources.push(...addSources);
  window.ATLAS_EXTENSION.records.push(...[
  {
    "title": "Clément Royer and Isabelle Pépin marry, 1805",
    "people": [
      "P37",
      "P38",
      "P89",
      "P90"
    ],
    "source": "S330",
    "file": "1805-Royer-Pepin-Marriage.jpg",
    "type": "Original parish record",
    "date": "30 July 1805 · Saint-Charles-de-Bellechasse",
    "reading": "Clément Royer, farmer and widower of deceased Marie-Louise [Lavoie?], marries Isabelle Pépin dite Lachance, a minor, daughter of Charles Pépin dit Lachance and Angélique Hély dite Breton, of this parish. Witnesses include three Royer brothers, the bride’s father Charles and brother Étienne Pépin. Clément’s parents are not named. The recorded short parent names support the proposed Pépin/Élie family, but the longer compiled given names remain to be checked. Isabelle in this entry is not an explicit alias bridge to Élisabeth in the son’s 1855 marriage S287.",
    "citation": "Saint-Charles-de-Bellechasse, BMS 1773–1812, manuscript p.44, M7, left page below the middle. FamilySearch collection 1321742, image 365 of 437."
  },
  {
    "title": "François Rivard dit Lavigne’s first marriage, 1779",
    "people": [
      "P113",
      "P205",
      "P206"
    ],
    "source": "S331",
    "file": "1779-Rivard-Lavigne-Genest-Marriage.jpg",
    "type": "Original parish record",
    "date": "15 February 1779 · Saint-Pierre-les-Becquets",
    "reading": "François Rivard dit Lavigne, of Gentilly, marries Élisabeth Genest dite Labarre. His parents are Joseph Rivard dit Lavigne and Marie-Josette Richard. This directly supports the proposed parent pair, although Jacques, part of the compiled father’s name Joseph-Jacques, is not written here. The bride is the deceased first wife named in the 1783 remarriage S295; she is distinct from the second wife Élisabeth Roiroux dite Laliberté. This marriage does not establish François’s exact birth date.",
    "citation": "Saint-Pierre-les-Becquets, BMS 1734–1821, 15 February 1779, complete entry on the left page. FamilySearch collection 1321742, image 164 of 640. No act number assigned here."
  },
  {
    "title": "Marie Louise Cordélia St-Jacques’s baptism, 1878",
    "people": [
      "P13",
      "P14"
    ],
    "source": "S332",
    "file": "1878-St-Jacques-Louise-Cordelia-Baptism.jpg",
    "type": "Original parish record",
    "date": "29 October 1878 · Saint-Augustin, Deux-Montagnes",
    "reading": "Marie Louise Cordélia is born and baptized on 29 October 1878, daughter of farmer Michel St-Jacques and Marie Célina Labrosse, of the parish. Godparents Ovide St-Jacques and his wife Angélique Beaulieu. The godparents and father sign. This collateral baptism corroborates the parents in Joseph’s 1883 baptism and the Cordelia child in the 1881/1891/1901 households. Cordélia has no separate person profile in the current atlas.",
    "citation": "Saint-Augustin, Deux-Montagnes (Mirabel), civil register 1878, sixteenth leaf, B45, upper right. FamilySearch collection 1321742, BMS 1877–1894, image 45 of 438. Scan provided by BAnQ."
  },
  {
    "title": "Joseph Jérémie Émile St-Jacques’s baptism, 1883",
    "people": [
      "P05",
      "P13",
      "P14"
    ],
    "source": "S333",
    "file": "1883-St-Jacques-Joseph-Jeremie-Emile-Baptism.jpg",
    "type": "Original parish record",
    "date": "2 December 1883 · Saint-Augustin, Deux-Montagnes",
    "reading": "Joseph Jérémie Émile is born and baptized on 2 December 1883, son of farmer Michel St-Jacques and Marie Célina Labrosse, of this parish. Godparents Jérémie St-Jacques and Rose de Lima Lefebvre, his wife. Both godparents and the father sign. The full given names, exact date, named parents and later census household support the identification with Joseph in the Beaumont history. Saint-Augustin is the baptism parish; the earlier Sainte-Scholastique baptism attribution is corrected. This record does not supply the parents’ own birth dates or prove earlier Cheval generations.",
    "citation": "Saint-Augustin, Deux-Montagnes (Mirabel), civil register 1883, B46, bottom left. FamilySearch collection 1321742, BMS 1877–1894, image 156 of 438. Scan provided by BAnQ."
  }
]);
  window.ATLAS_RECORD_AUDIT.events.push(...[
  {
    "event_id": "marriage-1805-royer-pepin",
    "kind": "marriage",
    "event_subjects": [
      "P37",
      "P38"
    ],
    "named_parents": [],
    "named_other": [],
    "candidate_people": [
      "P89",
      "P90"
    ],
    "files": [
      "1805-Royer-Pepin-Marriage.jpg"
    ],
    "note": "Clément Royer, farmer and widower of deceased Marie-Louise [Lavoie?], marries Isabelle Pépin dite Lachance, a minor, daughter of Charles Pépin dit Lachance and Angélique Hély dite Breton, of this parish. Witnesses include three Royer brothers, the bride’s father Charles and brother Étienne Pépin. Clément’s parents are not named. The recorded short parent names support the proposed Pépin/Élie family, but the longer compiled given names remain to be checked. Isabelle in this entry is not an explicit alias bridge to Élisabeth in the son’s 1855 marriage S287.",
    "source": "S330",
    "title": "Clément Royer and Isabelle Pépin marry, 1805"
  },
  {
    "event_id": "marriage-1779-rivard-genest",
    "kind": "marriage",
    "event_subjects": [
      "P113"
    ],
    "named_parents": [
      "P205",
      "P206"
    ],
    "named_other": [],
    "candidate_people": [],
    "files": [
      "1779-Rivard-Lavigne-Genest-Marriage.jpg"
    ],
    "note": "François Rivard dit Lavigne, of Gentilly, marries Élisabeth Genest dite Labarre. His parents are Joseph Rivard dit Lavigne and Marie-Josette Richard. This directly supports the proposed parent pair, although Jacques, part of the compiled father’s name Joseph-Jacques, is not written here. The bride is the deceased first wife named in the 1783 remarriage S295; she is distinct from the second wife Élisabeth Roiroux dite Laliberté. This marriage does not establish François’s exact birth date.",
    "source": "S331",
    "title": "François Rivard dit Lavigne’s first marriage, 1779"
  },
  {
    "event_id": "baptism-1878-cordelia-stjacques",
    "kind": "birth",
    "event_subjects": [],
    "named_parents": [
      "P13",
      "P14"
    ],
    "named_other": [],
    "candidate_people": [],
    "files": [
      "1878-St-Jacques-Louise-Cordelia-Baptism.jpg"
    ],
    "note": "Marie Louise Cordélia is born and baptized on 29 October 1878, daughter of farmer Michel St-Jacques and Marie Célina Labrosse, of the parish. Godparents Ovide St-Jacques and his wife Angélique Beaulieu. The godparents and father sign. This collateral baptism corroborates the parents in Joseph’s 1883 baptism and the Cordelia child in the 1881/1891/1901 households. Cordélia has no separate person profile in the current atlas.",
    "source": "S332",
    "title": "Marie Louise Cordélia St-Jacques’s baptism, 1878"
  },
  {
    "event_id": "birth-1883-joseph-stjacques",
    "kind": "birth",
    "event_subjects": [
      "P05"
    ],
    "named_parents": [
      "P13",
      "P14"
    ],
    "named_other": [],
    "candidate_people": [],
    "files": [
      "1883-St-Jacques-Joseph-Jeremie-Emile-Baptism.jpg"
    ],
    "note": "Joseph Jérémie Émile is born and baptized on 2 December 1883, son of farmer Michel St-Jacques and Marie Célina Labrosse, of this parish. Godparents Jérémie St-Jacques and Rose de Lima Lefebvre, his wife. Both godparents and the father sign. The full given names, exact date, named parents and later census household support the identification with Joseph in the Beaumont history. Saint-Augustin is the baptism parish; the earlier Sainte-Scholastique baptism attribution is corrected. This record does not supply the parents’ own birth dates or prove earlier Cheval generations.",
    "source": "S333",
    "title": "Joseph Jérémie Émile St-Jacques’s baptism, 1883"
  }
]);
  window.ATLAS_RECORD_AUDIT.audit_date = '2026-12-09';
  const person = id => data.people.find(p => p.id === id);
  const cite = (id, ...ids) => person(id).source_ids = [...new Set([...person(id).source_ids, ...ids])];
  cite('P05','S333','S335','S336');
  cite('P13','S332','S333','S334','S335','S336');
  cite('P14','S332','S333','S334','S335','S336');
  cite('P37','S330'); cite('P38','S330'); cite('P89','S330'); cite('P90','S330');
  cite('P113','S331'); cite('P205','S331'); cite('P206','S331');
  const joseph = person('P05');
  joseph.birth_display = '2 December 1883';
  joseph.notes = 'Original baptism S333, Saint-Augustin (Deux-Montagnes), B46, 2 December 1883: Joseph Jérémie Émile, born the same day, son of Michel St-Jacques and Marie Célina Labrosse. The previous Sainte-Scholastique baptism lead is superseded. The 1891 and 1901 censuses S335–S336 place Joseph with Michel and Célina; the 1901 reported birth date agrees. The 1891 age eight differs by one year. ' + joseph.notes.replace('Baptism still pending. Targeted late-1883 Sainte-Scholastique search has not produced his entry. ', '');
  joseph.aliases = joseph.aliases.replace('Joseph Jérémie Émile St. Jacques, chart','Joseph Jérémie Émile St-Jacques, baptism 1883');
  joseph.display_aliases = ['Joseph Jérémie Émile St-Jacques (baptism, 1883)','Joseph Cheval dit St. Jacques'];
  person('P13').notes = 'Named father Michel St-Jacques, farmer, in Joseph’s own 1883 baptism S333 and Cordélia’s 1878 baptism S332. Censuses S334–S336 trace the household from Saint-Augustin to Sainte-Scholastique. His own birth and the 1873 marriage remain unverified. Edmond’s 1875 baptism remains a retrieval lead.';
  person('P14').notes = 'Named mother Marie Célina Labrosse in Joseph’s 1883 baptism S333 and Cordélia’s 1878 baptism S332. Census household continuity is supported by S334–S336. Her own birth, marriage and reported Raymond dit name remain separate questions.';
  person('P37').notes += ' Original 30 July 1805 marriage S330 names him as widower of Marie-Louise [Lavoie?], not as a son with named parents. His earlier parent links are not upgraded from this act.';
  person('P38').notes += ' Original 30 July 1805 marriage S330 records Isabelle Pépin dite Lachance, a minor, daughter of Charles Pépin dit Lachance and Angélique Hély dite Breton. This supplies the earlier original, but it does not explicitly equate Isabelle with Élisabeth in 1855. Exact birth and death dates remain compiled.';
  person('P89').notes += ' S330 names bride Isabelle’s father as Charles Pépin dit Lachance; Marie/Marin is not recorded. Full-name equivalence remains provisional.';
  person('P90').notes += ' S330 names bride Isabelle’s mother as Angélique Hély dite Breton. The longer compiled given names are not recorded; full-name equivalence remains provisional.';
  person('P113').notes += ' First marriage S331, 15 February 1779 at Saint-Pierre-les-Becquets, now explicitly names father Joseph Rivard dit Lavigne and mother Marie-Josette Richard. Jacques in the compiled father’s name is not supplied by this act. First wife Élisabeth Genest dite Labarre remains distinct from the 1783 second wife.';
  person('P205').notes += ' The original 1779 marriage S331 of François names father Joseph Rivard dit Lavigne. This supports this parent link; Jacques and the father’s own exact dates remain compiled.';
  person('P206').notes += ' The original 1779 marriage S331 of François names mother Marie-Josette Richard, supporting this parent link. Her own exact dates remain compiled.';
  for (const id of ['R009','R010']) {
    const link = data.relationships.find(r => r.id === id);
    link.source_ids.push('S333');
    link.evidence_status = 'Original baptism reviewed';
    link.locator = addSources.find(s => s.id === 'S333').locator;
    link.caveat = 'Full given names, date and parents agree with the family-history subject and later census household. Earlier Cheval ancestry is not established by this baptism.';
  }
  for (const id of ['R203','R204']) {
    const link = data.relationships.find(r => r.id === id);
    link.source_ids.push('S331');
    link.evidence_status = 'Original marriage reviewed';
    link.locator = addSources.find(s => s.id === 'S331').locator;
    link.caveat = 'The groom’s parents are recorded as Joseph Rivard dit Lavigne and Marie-Josette Richard. The father’s additional compiled name Jacques and both parents’ exact vital dates are not supplied. Earlier links retain their separate status.';
  }
  for (const id of ['R085','R086']) {
    const link = data.relationships.find(r => r.id === id);
    link.source_ids.push('S330');
    link.caveat += ' The 1805 original now names Charles Pépin dit Lachance and Angélique Hély dite Breton. Full given-name equivalence and the Isabelle/Élisabeth identity still require comparison.';
  }
  const birth = data.claims.find(c => c.id === 'C015');
  Object.assign(birth,{value:'Born 2 December 1883; baptized the same day at Saint-Augustin, Deux-Montagnes',source_ids:[...birth.source_ids,'S333','S336'],status:'Original baptism reviewed',locator:addSources.find(s => s.id === 'S333').locator,notes:'B46 names Michel St-Jacques and Marie Célina Labrosse. Saint-Augustin replaces the previous Sainte-Scholastique baptism attribution; no narrower physical birthplace is asserted.'});
  data.claims.push({id:'C075',person_ids:['P113','P205','P206'],field:'first marriage and named groom’s parents',value:'15 February 1779, Saint-Pierre-les-Becquets',source_ids:['S331'],status:'Original record reviewed',locator:addSources.find(s => s.id === 'S331').locator,notes:'François Rivard dit Lavigne marries Élisabeth Genest dite Labarre. Parents Joseph Rivard dit Lavigne and Marie-Josette Richard. Not François’s own baptism.'});
  data.claims.push({id:'C076',person_ids:['P37','P38'],field:'marriage',value:'30 July 1805, Saint-Charles-de-Bellechasse',source_ids:['S330'],status:'Original record reviewed',locator:addSources.find(s => s.id === 'S330').locator,notes:'Clément is a widower. Bride Isabelle’s parents are Charles Pépin dit Lachance and Angélique Hély dite Breton. This is not an explicit Isabelle/Élisabeth name bridge.'});
  const baptismTask = data.research_queue.find(q => q.id === 'Q08');
  Object.assign(baptismTask,{priority:'Completed',completed:'2026-12-09',source_ids:[...(baptismTask.source_ids || []),'S333'],current_status:'Original B46 found at Saint-Augustin, Deux-Montagnes, 2 December 1883, image 156/438. Born the same day; full given names Joseph Jérémie Émile; parents Michel St-Jacques and Marie Célina Labrosse. Earlier Sainte-Scholastique search no longer blocks this link.'});
  const censusTask = data.research_queue.find(q => q.id === 'Q-STJ1881-TWO');
  Object.assign(censusTask,{priority:'Completed',completed:'2026-12-09',source_ids:[...censusTask.source_ids,'S332','S333','S334','S335','S336'],current_status:'Saint-Augustin 1881 household and Sainte-Scholastique 1891/1901 households reviewed. Joseph’s own 1883 baptism S333 independently names Michel and Marie Célina Labrosse. Cordélia’s 1878 baptism S332 names the same parents. Other Michel couples are not merged.'});
  const rivardTask = data.research_queue.find(q => q.id === 'Q-RIV1779');
  Object.assign(rivardTask,{priority:'Partly completed',source_ids:[...rivardTask.source_ids,'S331'],current_status:'First marriage original retrieved, image 164/640, 15 February 1779. Groom’s parents Joseph Rivard dit Lavigne and Marie-Josette Richard explicitly named. François’s own 1755 baptism and exact birth date remain unreviewed.'});
  data.version = '2026-12-09-parish-originals';
  data.as_of = '2026-12-09';
})();
