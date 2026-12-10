'use strict';
// Original records obtained after the Round 6 research handoff.
(() => {
  const data=window.FAMILY_RESEARCH;
  const sources=[
  {
    "id": "S337",
    "title": "François Lavigne’s conditional baptism, 1755",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-L993-XCRD?cc=1321742&wc=HC6Q-VZ9%3A22391701%2C22391702%2C22391703&lang=en&i=60&groupId=1321742",
    "locator": "Saint-Pierre-les-Becquets, BMS 1734–1821, 30 March 1755, right page, middle, heading Baptiste de françois lavigne de gentilly. FamilySearch collection 1321742, image 61 of 640. Complete entry on this spread; no act/folio number assigned here.",
    "local_files": "assets/1755-Francois-Lavigne-Conditional-Baptism.jpg",
    "evaluation": "François Lavigne is conditionally baptized on 30 March 1755 after an earlier emergency baptism by a passing stranger. The act gives birth on 18 February of the [present] year; the year qualifier is faint. Parents Joseph Lavigne and Marie-Joseph Richard, his lawful wife. Godfather François Rivard dit Lavigne is a separate person; godmother Élisabeth Maillot, wife of Antoine Paris. The parties are described as of Champlain parish, Gentilly seigneury. The register parish is not an explicit physical birthplace. The earlier emergency baptism date and reason for the later ceremony are not specified. Names, Gentilly association and parent pair agree with the 1779 marriage S331; the father is not called Jacques in either act. Complete, unchanged register spread downloaded through FamilySearch. Uncertain or unreadable wording is marked in the transcription.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S338",
    "title": "Clément Royer and Louise Lacroix marry, 1786",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G993-N9QY-N?cc=1321742&wc=HCV9-PTL%3A19341401%2C19341402%2C19183701&lang=en&i=114&groupId=1321742",
    "locator": "Saint-Charles-de-Bellechasse, BMS 1773–1812, 24 October 1786, manuscript p.201, upper right. FamilySearch collection 1321742, image 115 of 437. Complete marriage on this page; no act number assigned here.",
    "local_files": "assets/1786-Clement-Royer-Louise-Lacroix-Marriage.jpg",
    "evaluation": "Clément, son of Joseph Royer and deceased Geneviève Therrien, marries Louise, daughter of Pierre Lacroix and Geneviève Bélanger. The bride and groom are of this parish. The groom’s father’s consent is stated. The bride’s father Pierre Lacroix is among the witnesses. This establishes Clément’s parent pair in an original and supplies the clear first-wife surname Lacroix. The less distinct surname in the 1805 remarriage S330 is now transcribed [Lacroix?], with the revision explained. It does not establish Clément’s exact birth date or the earlier Royer generations. Complete, unchanged register spread downloaded through FamilySearch. Uncertain or unreadable wording is marked in the transcription.",
    "accessed": "2026-12-09"
  }
];
  data.sources.push(...sources);
  window.ATLAS_EXTENSION.records.push(...[
  {
    "title": "François Lavigne’s conditional baptism, 1755",
    "people": [
      "P113",
      "P205",
      "P206"
    ],
    "source": "S337",
    "file": "1755-Francois-Lavigne-Conditional-Baptism.jpg",
    "type": "Original parish record",
    "date": "30 March 1755 · Saint-Pierre-les-Becquets",
    "reading": "François Lavigne is conditionally baptized on 30 March 1755 after an earlier emergency baptism by a passing stranger. The act gives birth on 18 February of the [present] year; the year qualifier is faint. Parents Joseph Lavigne and Marie-Joseph Richard, his lawful wife. Godfather François Rivard dit Lavigne is a separate person; godmother Élisabeth Maillot, wife of Antoine Paris. The parties are described as of Champlain parish, Gentilly seigneury. The register parish is not an explicit physical birthplace. The earlier emergency baptism date and reason for the later ceremony are not specified. Names, Gentilly association and parent pair agree with the 1779 marriage S331; the father is not called Jacques in either act.",
    "citation": "Saint-Pierre-les-Becquets, BMS 1734–1821, 30 March 1755, right page, middle, heading Baptiste de françois lavigne de gentilly. FamilySearch collection 1321742, image 61 of 640. Complete entry on this spread; no act/folio number assigned here."
  },
  {
    "title": "Clément Royer and Louise Lacroix marry, 1786",
    "people": [
      "P37",
      "P59",
      "P60"
    ],
    "source": "S338",
    "file": "1786-Clement-Royer-Louise-Lacroix-Marriage.jpg",
    "type": "Original parish record",
    "date": "24 October 1786 · Saint-Charles-de-Bellechasse",
    "reading": "Clément, son of Joseph Royer and deceased Geneviève Therrien, marries Louise, daughter of Pierre Lacroix and Geneviève Bélanger. The bride and groom are of this parish. The groom’s father’s consent is stated. The bride’s father Pierre Lacroix is among the witnesses. This establishes Clément’s parent pair in an original and supplies the clear first-wife surname Lacroix. The less distinct surname in the 1805 remarriage S330 is now transcribed [Lacroix?], with the revision explained. It does not establish Clément’s exact birth date or the earlier Royer generations.",
    "citation": "Saint-Charles-de-Bellechasse, BMS 1773–1812, 24 October 1786, manuscript p.201, upper right. FamilySearch collection 1321742, image 115 of 437. Complete marriage on this page; no act number assigned here."
  }
]);
  window.ATLAS_RECORD_AUDIT.events.push(...[
  {
    "event_id": "baptism-1755-francois-lavigne",
    "kind": "birth",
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
      "1755-Francois-Lavigne-Conditional-Baptism.jpg"
    ],
    "note": "François Lavigne is conditionally baptized on 30 March 1755 after an earlier emergency baptism by a passing stranger. The act gives birth on 18 February of the [present] year; the year qualifier is faint. Parents Joseph Lavigne and Marie-Joseph Richard, his lawful wife. Godfather François Rivard dit Lavigne is a separate person; godmother Élisabeth Maillot, wife of Antoine Paris. The parties are described as of Champlain parish, Gentilly seigneury. The register parish is not an explicit physical birthplace. The earlier emergency baptism date and reason for the later ceremony are not specified. Names, Gentilly association and parent pair agree with the 1779 marriage S331; the father is not called Jacques in either act.",
    "source": "S337",
    "title": "François Lavigne’s conditional baptism, 1755"
  },
  {
    "event_id": "marriage-1786-clement-royer",
    "kind": "marriage",
    "event_subjects": [
      "P37"
    ],
    "named_parents": [
      "P59",
      "P60"
    ],
    "named_other": [],
    "candidate_people": [],
    "files": [
      "1786-Clement-Royer-Louise-Lacroix-Marriage.jpg"
    ],
    "note": "Clément, son of Joseph Royer and deceased Geneviève Therrien, marries Louise, daughter of Pierre Lacroix and Geneviève Bélanger. The bride and groom are of this parish. The groom’s father’s consent is stated. The bride’s father Pierre Lacroix is among the witnesses. This establishes Clément’s parent pair in an original and supplies the clear first-wife surname Lacroix. The less distinct surname in the 1805 remarriage S330 is now transcribed [Lacroix?], with the revision explained. It does not establish Clément’s exact birth date or the earlier Royer generations.",
    "source": "S338",
    "title": "Clément Royer and Louise Lacroix marry, 1786"
  }
]);
  const person=id=>data.people.find(p=>p.id===id);
  const cite=(id,sid)=>person(id).source_ids=[...new Set([...person(id).source_ids,sid])];
  for(const id of ['P113','P205','P206']) cite(id,'S337');
  for(const id of ['P37','P59','P60']) cite(id,'S338');
  const francois=person('P113');
  francois.birth_display='18 February 1755';
  francois.notes=francois.notes.replace('His own exact birth/death dates and earlier parent links retain compiled status.','His death date and earlier ancestry retain their separate compiled status.');
  francois.notes+=' Own original baptism S337, 30 March 1755, records a prior emergency baptism by a passing stranger, followed by conditional baptism with church ceremonies. Birth is given as 18 February of the [present] year; that qualifier is faint. Parents Joseph Lavigne / Marie-Joseph Richard agree with S331. No date or cause is supplied for the earlier emergency baptism. Neither father’s additional name Jacques nor a precise physical birthplace is established.';
  person('P37').notes+=' Original first marriage S338, 24 October 1786, explicitly names his father Joseph Royer and deceased mother Geneviève Therrien. Bride Louise is daughter of Pierre Lacroix / Geneviève Bélanger. His own exact birth date remains compiled.';
  person('P59').notes='Named father Joseph Royer, whose consent is recorded, in Clément’s 24 October 1786 marriage S338. His own exact dates and earlier parent links remain separately qualified.';
  person('P60').notes='Named deceased mother Geneviève Therrien in Clément’s 24 October 1786 marriage S338. This establishes death before that marriage, not the compiled exact death year or her own birth date.';
  for(const id of ['R055','R056']) {
    const link=data.relationships.find(r=>r.id===id);
    link.source_ids.push('S338'); link.evidence_status='Original marriage reviewed';
    link.locator=sources[1].locator;
    link.caveat='The groom’s father Joseph Royer and deceased mother Geneviève Therrien are explicitly named. This does not establish their own vital dates or earlier ancestry.';
  }
  for(const id of ['R203','R204']) data.relationships.find(r=>r.id===id).source_ids.push('S337');
  const changeReading=text=>text.replace('Marie-Louise [Lavoie?]','Marie-Louise [Lacroix?]');
  const oldSource=data.sources.find(s=>s.id==='S330');
  oldSource.evaluation=changeReading(oldSource.evaluation)+' Reading revised after the original 1786 first marriage S338 clearly names bride Louise Lacroix. The 1805 surname itself remains less distinct and bracketed; the former tentative Lavoie reading is superseded.';
  for(const record of window.ATLAS_EXTENSION.records.filter(r=>r.source==='S330')) record.reading=changeReading(record.reading)+' The first-wife surname is supported by S338; the 1805 handwriting remains bracketed.';
  for(const event of window.ATLAS_RECORD_AUDIT.events.filter(e=>e.source==='S330')) event.note=changeReading(event.note);
  person('P37').notes=changeReading(person('P37').notes);
  data.claims.push({id:'C077',person_ids:['P113','P205','P206'],field:'birth and conditional baptism',value:'Born 18 February 1755; conditionally baptized 30 March 1755, Saint-Pierre-les-Becquets',source_ids:['S337','S331'],status:'Original baptism reviewed',locator:sources[0].locator,notes:'Earlier emergency baptism by a passing stranger is stated but not dated. The qualifier [present] in the birth-year phrase is faint. Father Joseph Lavigne and godfather François Rivard dit Lavigne are distinct people. Champlain/Gentilly association is not an explicit physical birthplace.'});
  data.claims.push({id:'C078',person_ids:['P37','P59','P60'],field:'first marriage and groom’s parents',value:'24 October 1786, Saint-Charles-de-Bellechasse; bride Louise Lacroix',source_ids:['S338'],status:'Original marriage reviewed',locator:sources[1].locator,notes:'Joseph Royer and deceased Geneviève Therrien are named as Clément’s parents. Bride’s parents Pierre Lacroix / Geneviève Bélanger. No new person profile is created for the first wife.'});
  const rivardTask=data.research_queue.find(q=>q.id==='Q-RIV1779');
  Object.assign(rivardTask,{priority:'Completed',completed:'2026-12-09',source_ids:[...rivardTask.source_ids,'S337'],current_status:'1779 marriage S331 and 1755 conditional baptism S337 both retrieved. Born 18 February of the [present] year; conditional baptism 30 March 1755. Earlier emergency baptism stated but not dated. Additional father name Jacques is not supplied.'});
  const royerTask=data.research_queue.find(q=>q.id==='Q19');
  royerTask.source_ids.push('S338');
  royerTask.current_status+=' Original first marriage 24 October 1786 now retrieved as S338, explicitly naming Clément’s parents Joseph Royer / deceased Geneviève Therrien. Remarriage S330 already reviewed. His 1764 baptism, earlier Royer links and Isabelle/Élisabeth identity remain open.';
  data.version='2026-12-09-round6-originals';
})();

// Saint-Benoît M12, 1873: the indexed original, including its complete continuation.
(() => {
  const data=window.FAMILY_RESEARCH;
  const sources=[
  {
    "id": "S339",
    "title": "Michel St-Jacques and Marie Célina Labrosse marry, 1873",
    "type": "Original parish register reviewed",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-MWNY?wc=HCGB-K68%3A16144001%2C17487201%2C13625703%26cc%3D1321742&cc=1321742&lang=en&i=292&groupId=1321742",
    "locator": "Saint-Benoît, Deux-Montagnes (Mirabel), BMS 1860–1876, 8 September 1873, M12. Entry begins at the foot of the left page and continues on the right page headed Quatre vingtième feuillet (80); annual index refers to 79. FamilySearch collection 1321742, image 293 of 383. Complete act and signatures on one spread.",
    "local_files": "assets/1873-Michel-St-Jacques-Celina-Labrosse-Marriage.jpg",
    "evaluation": "On 8 September 1873, Michel St-Jacques, an adult farmer of Saint-Augustin, son of Joseph St-Jacques, farmer, and deceased Victoire Charbonneau, marries Marie Célina Labrosse dite Raymond, an adult of Saint-Benoît, daughter of Abraham Labrosse dit Raymond, farmer, and deceased Adélaïde Sabourin. This original supports all four proposed parent links. It records a dispensation from two marriage banns dated 5 September and publication of the third bann in both parishes; no kinship dispensation is stated. Jérémie St-Jacques and Basile Labrosse dit Raymond are named witnesses; the act does not state their relationship to the couple. Both spouses sign. Their ages and birth dates are not supplied. Exact parent vital dates and older ancestry remain separately qualified. Complete unchanged register spread downloaded using FamilySearch’s normal Download control.",
    "accessed": "2026-12-09"
  },
  {
    "id": "S340",
    "title": "Saint-Benoît annual marriage index, Michel St-Jacques and Célina Labrosse, 1873",
    "type": "Parish index reviewed; finding aid",
    "url": "https://www.familysearch.org/ark:/61903/3:1:3QS7-8993-X9ZS?wc=HCLG-2NL%3A16144001%2C17487201%2C19845801%26cc%3D1321742&cc=1321742&lang=en&i=504&groupId=1321742",
    "locator": "Saint-Benoît, Index 1799–1876 / BMS 1799–1805, 1873 annual marriage table, M12, Michel St-Jacques / Marie Célina Labrosse (Raymond), reference 79. FamilySearch collection 1321742, image 505 of 707, left page.",
    "local_files": "assets/1873-St-Benoit-Marriage-Index-St-Jacques-Labrosse.jpg",
    "evaluation": "The 1873 table lists marriage M12, Michel St-Jacques and Marie Célina Labrosse (Raymond), reference 79. This index led to the original S339; it is not a second marriage or independent proof of the parents. Complete unchanged index spread downloaded through FamilySearch.",
    "accessed": "2026-12-09"
  }
];
  data.sources.push(...sources);
  window.ATLAS_EXTENSION.records.push(...[
  {
    "title": "Michel St-Jacques and Marie Célina Labrosse marry, 1873",
    "people": [
      "P13",
      "P14",
      "P29",
      "P30",
      "P31",
      "P32"
    ],
    "source": "S339",
    "file": "1873-Michel-St-Jacques-Celina-Labrosse-Marriage.jpg",
    "type": "Original parish record",
    "date": "8 September 1873 · Saint-Benoît",
    "reading": "On 8 September 1873, Michel St-Jacques, an adult farmer of Saint-Augustin, son of Joseph St-Jacques, farmer, and deceased Victoire Charbonneau, marries Marie Célina Labrosse dite Raymond, an adult of Saint-Benoît, daughter of Abraham Labrosse dit Raymond, farmer, and deceased Adélaïde Sabourin. This original supports all four proposed parent links. It records a dispensation from two marriage banns dated 5 September and publication of the third bann in both parishes; no kinship dispensation is stated. Jérémie St-Jacques and Basile Labrosse dit Raymond are named witnesses; the act does not state their relationship to the couple. Both spouses sign. Their ages and birth dates are not supplied. Exact parent vital dates and older ancestry remain separately qualified.",
    "citation": "Saint-Benoît, Deux-Montagnes (Mirabel), BMS 1860–1876, 8 September 1873, M12. Entry begins at the foot of the left page and continues on the right page headed Quatre vingtième feuillet (80); annual index refers to 79. FamilySearch collection 1321742, image 293 of 383. Complete act and signatures on one spread."
  },
  {
    "title": "Saint-Benoît annual marriage index, Michel St-Jacques and Célina Labrosse, 1873",
    "people": [
      "P13",
      "P14"
    ],
    "source": "S340",
    "file": "1873-St-Benoit-Marriage-Index-St-Jacques-Labrosse.jpg",
    "type": "Parish index",
    "date": "1873 · Saint-Benoît",
    "reading": "The 1873 table lists marriage M12, Michel St-Jacques and Marie Célina Labrosse (Raymond), reference 79. This index led to the original S339; it is not a second marriage or independent proof of the parents. Complete unchanged index spread downloaded through FamilySearch.",
    "citation": "Saint-Benoît, Index 1799–1876 / BMS 1799–1805, 1873 annual marriage table, M12, Michel St-Jacques / Marie Célina Labrosse (Raymond), reference 79. FamilySearch collection 1321742, image 505 of 707, left page."
  }
]);
  window.ATLAS_RECORD_AUDIT.events.push(...[
  {
    "event_id": "marriage-1873-michel-celina-st-jacques",
    "kind": "marriage",
    "event_subjects": [
      "P13",
      "P14"
    ],
    "named_parents": [
      "P29",
      "P30",
      "P31",
      "P32"
    ],
    "named_other": [],
    "candidate_people": [],
    "files": [
      "1873-Michel-St-Jacques-Celina-Labrosse-Marriage.jpg"
    ],
    "note": "On 8 September 1873, Michel St-Jacques, an adult farmer of Saint-Augustin, son of Joseph St-Jacques, farmer, and deceased Victoire Charbonneau, marries Marie Célina Labrosse dite Raymond, an adult of Saint-Benoît, daughter of Abraham Labrosse dit Raymond, farmer, and deceased Adélaïde Sabourin. This original supports all four proposed parent links. It records a dispensation from two marriage banns dated 5 September and publication of the third bann in both parishes; no kinship dispensation is stated. Jérémie St-Jacques and Basile Labrosse dit Raymond are named witnesses; the act does not state their relationship to the couple. Both spouses sign. Their ages and birth dates are not supplied. Exact parent vital dates and older ancestry remain separately qualified.",
    "source": "S339",
    "title": "Michel St-Jacques and Marie Célina Labrosse marry, 1873"
  },
  {
    "event_id": "index-1873-michel-celina-st-jacques",
    "kind": "marriage_index",
    "event_subjects": [
      "P13",
      "P14"
    ],
    "named_parents": [],
    "named_other": [],
    "candidate_people": [],
    "files": [
      "1873-St-Benoit-Marriage-Index-St-Jacques-Labrosse.jpg"
    ],
    "note": "Annual index finding aid for the single marriage documented by S339; no additional original-event checkmark.",
    "source": "S340",
    "title": "Saint-Benoît annual marriage index, Michel St-Jacques and Célina Labrosse, 1873"
  }
]);
  const person=id=>data.people.find(p=>p.id===id);
  for(const id of ['P13','P14','P29','P30','P31','P32']) person(id).source_ids.push('S339');
  for(const id of ['P13','P14']) person(id).source_ids.push('S340');
  person('P13').notes=person('P13').notes.replace('His own birth and the 1873 marriage remain unverified.', 'His own marriage is verified by S339, Saint-Benoît M12, 8 September 1873. An adult farmer of Saint-Augustin, he is explicitly son of Joseph St-Jacques and deceased Victoire Charbonneau. He signs the act. His own birth remains unverified.');
  person('P14').notes=person('P14').notes.replace('Her own birth, marriage and reported Raymond dit name remain separate questions.', 'Own original marriage S339, Saint-Benoît M12, 8 September 1873, names her Marie Célina Labrosse dite Raymond, adult daughter of Abraham Labrosse dit Raymond and deceased Adélaïde Sabourin, of this parish. She signs Célina Labrosse. Her exact birth date remains unverified.');
  person('P14').aliases+='; Marie Célina Labrosse dite Raymond (1873 marriage)';
  person('P29').notes='Named father Joseph St-Jacques, farmer of Saint-Augustin, in Michel’s original 8 September 1873 marriage S339. His own exact dates and earlier parent links retain their separate qualifications.';
  person('P30').notes='Named deceased mother Victoire Charbonneau in Michel’s original 8 September 1873 marriage S339. Death before that date is established; the exact community-sourced death date and her earlier ancestry remain separately qualified.';
  person('P31').notes='Named father Abraham Labrosse dit Raymond, farmer of Saint-Benoît, in Marie Célina’s original 8 September 1873 marriage S339. His own exact dates and earlier parent links remain separately qualified.';
  person('P31').aliases='Abraham Labrosse dit Raymond (1873 marriage)';
  person('P32').notes='Named deceased mother Adélaïde Sabourin in Marie Célina’s original 8 September 1873 marriage S339. Death before that date is established; her exact community-sourced dates and earlier ancestry remain separately qualified.';
  for(const [child,parent] of [['P13','P29'],['P13','P30'],['P14','P31'],['P14','P32']]) {
    const link=data.relationships.find(r=>r.child_id===child&&r.parent_id===parent);
    link.source_ids.push('S339');
    link.evidence_status='Original marriage reviewed';
    link.locator=sources[0].locator;
    link.caveat='The parent is explicitly named in the child’s 1873 marriage. The mothers are stated deceased. Exact parent vital dates and older generations are not established by this act.';
  }
  data.claims.push({id:'C079',person_ids:['P13','P14','P29','P30','P31','P32'],field:'marriage and both spouses’ parents',value:'8 September 1873, Saint-Benoît, M12; Michel St-Jacques and Marie Célina Labrosse dite Raymond',source_ids:['S339','S340'],status:'Original marriage reviewed',locator:sources[0].locator,notes:'All four parents explicitly named, both mothers deceased. Both spouses adults, no exact ages. Dispensation is from two marriage banns, not a stated kinship dispensation. Witnesses Jérémie and Basile are not automatically mapped to family profiles.'});
  Object.assign(data.research_queue.find(q=>q.id==='Q-STJ1873'), {priority:'Completed',completed:'2026-12-09',target:'Saint-Benoît, 8 September 1873, M12, FamilySearch image 293/383; annual index image 505/707.',current_status:'Original S339 and index S340 retrieved and reviewed. All four proposed parent links supported; Labrosse dit Raymond is explicitly recorded. Complete entry and signatures are on the saved spread. The earlier image 324 remains unrelated and excluded. Exact births and earlier ancestry require separate records.',source_ids:['S313','S339','S340']});
  data.research_queue.find(q=>q.id==='Q19').current_status='Clément’s original first marriage S338 (24 October 1786) explicitly names Joseph Royer and deceased Geneviève Therrien; remarriage S330 (30 July 1805) is also reviewed. The reported 12 February 1764 birth/baptism remains unresolved after inspecting the 9–17 February entries on manuscript p.193, image 107/160 of the 1749–1773 Saint-Charles volume. This is a bounded search, not proof of absence. Check a duplicate register or the date/parish attribution next. Earlier Royer links and the Isabelle/Élisabeth Pépin question remain open.';
  data.version='2026-12-09-st-jacques-marriage';
})();
