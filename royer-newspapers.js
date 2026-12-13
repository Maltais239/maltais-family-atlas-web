'use strict';
// Contemporary wedding and funeral reports connect Anna Marie to her father.
(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const weddingFile = '1937-Royer-St-Jacques-Wedding-La-Survivance.png';
  const weddingLocator = 'La Survivance, 23 June 1937, printed p.5 (PDF page 5/16), Nouvelles de Beaumont, Mariages. Published by the Association canadienne-française de l’Alberta. University of Alberta Peel collection, via Internet Archive, LSV_1937062301.';
  const funeralLocator = 'La Survivance, 30 March 1955, printed p.8 (PDF page 8/8), Beaumont column, Alphonse Royer funeral report; Internet Archive / University of Alberta Peel collection, LSV_1955033001.';
  const weddingReading = 'The original wedding report names Anna-Marie Royer and Raymond Saint-Jacques, married at Beaumont on Monday 7 June 1937. It explicitly describes Joseph Saint-Jacques as the groom’s father and Alphonse Royer as the bride’s father. It reports visits to the two fathers’ homes and a subsequent trip to Viking. Neither mother is named. This contemporary report directly supports Anna Marie’s father link, corroborating the paired 1937 government indexes S08–S09, registration 692. It is a newspaper report, not the full civil or parish marriage act.';
  const funeralReading = 'The original Beaumont report describes Alphonse Royer’s funeral there on 23 March 1955. It identifies Mrs. St-Jacques as his only daughter and later names Raymond St-Jacques’s family among those thanking supporters. The 1937 wedding report S348 identifies Anna-Marie as Raymond’s wife and Alphonse’s daughter, making the notices mutually consistent. Anna Marie’s given name and her mother are absent from the 1955 notice. Publication, funeral and death dates are separate: this notice does not independently establish the exact death day.';
  data.sources.push(
    {id:'S348', title:'Anna-Marie Royer and Raymond Saint-Jacques: original wedding report, 1937', type:'Original newspaper clipping', url:'https://archive.org/download/LSV_1937062301/LSV_1937062301.pdf#page=5', locator:weddingLocator, local_files:`assets/${weddingFile}`, evaluation:weddingReading, accessed:'2026-12-10'},
    {id:'S349', title:'Alphonse Royer’s funeral and his St-Jacques daughter, 1955', type:'Original contemporary newspaper page reviewed', url:'https://archive.org/download/LSV_1955033001/LSV_1955033001.pdf#page=8', locator:funeralLocator, local_files:'', evaluation:funeralReading, accessed:'2026-12-10'}
  );
  extension.linkedDocuments ??= [];
  extension.records.push({
    people: ['P01', 'P02', 'P05', 'P07'],
    source: 'S348',
    title: 'Anna Marie and Raymond’s wedding announcement',
    date: 'La Survivance · 23 June 1937 · page 5',
    type: 'Original newspaper clipping',
    file: weddingFile,
    citation: weddingLocator,
    reading: 'For their 7 June wedding in Beaumont, Joseph stood as witness for his son Raymond and Alphonse accompanied his daughter Anna Marie. After raising a glass at both fathers’ homes, the newlyweds went to Viking to visit the Merciers.'
  });
  const person = id => data.people.find(p=>p.id===id);
  for(const id of ['P01','P02','P07']) person(id).source_ids.push('S348','S349');
  person('P05').source_ids.push('S348');
  person('P02').notes += ' Original wedding report S348, published 23 June 1937, names Anna-Marie Royer marrying Raymond Saint-Jacques at Beaumont on 7 June and explicitly identifies Alphonse Royer as her father. Funeral report S349 corroborates the family connection in 1955. Marie-Louise Lessard is not named in either notice, so the maternal link remains unresolved.';
  person('P07').notes += ' His daughter Anna-Marie Royer is explicitly identified in original wedding report S348. The 1955 funeral report S349 describes his only daughter as Mrs. St-Jacques and names Raymond’s family. These reports support the father-child link without changing Alphonse’s disputed birth details or the exact death date.';
  person('P01').notes += ' Original wedding report S348 gives 7 June 1937 at Beaumont, with Anna-Marie Royer as bride and Joseph Saint-Jacques as the groom’s father. The full marriage registration remains a separate deferred search.';
  const fatherLink = data.relationships.find(r=>r.id==='R003');
  fatherLink.source_ids = [...new Set([...fatherLink.source_ids,'S08','S09','S348','S349'])];
  fatherLink.evidence_status = 'Original newspaper report reviewed';
  fatherLink.locator = weddingLocator;
  fatherLink.caveat = 'Anna-Marie and Alphonse are directly connected as daughter and father in the contemporary wedding report. The 1955 funeral report corroborates the connection by her married name. Neither notice names Anna Marie’s mother; the full marriage act is not obtained.';
  const story = window.ATLAS_EXTENSION.stories.P02;
  story.intro = 'Anna Marie’s father Alphonse Royer is explicitly named in her contemporary 1937 wedding report. Her proposed mother Marie-Louise Lessard remains identified through the family history; a contemporary record directly connecting mother and daughter is still needed. The family reports Anna Marie’s birth at Beaumont on 5 November 1918.';
  story.evidence = 'The 1937 wedding report names Anna-Marie Royer, husband Raymond Saint-Jacques and father Alphonse Royer. A 1955 funeral report corroborates the father link. The 1931 Anna Royer pupil row remains a strong identity candidate and the 1926 Mary Royer row remains unresolved; neither census names her parents.';
  story.source_ids.push('S348','S349');
  story.citation += '; S348 · 23 June 1937, p.5; S349 · 30 March 1955, p.8';
  story.marriage = 'Raymond St. Jacques · 7 June 1937, Beaumont';
  data.claims.push({id:'C086',person_ids:['P02','P07'],field:'father-child connection',value:'Anna-Marie Royer explicitly named as Alphonse Royer’s daughter in her 1937 wedding report',source_ids:['S348','S349','S08','S09'],status:'Original contemporary newspaper reviewed',locator:weddingLocator,notes:'Maternal parentage is not stated. The father link is supported by a contemporary original, without representing the newspaper as a marriage registration.'});
  data.claims.push({id:'C087',person_ids:['P01','P02','P05','P07'],field:'marriage date, place and named fathers',value:'Anna-Marie Royer and Raymond Saint-Jacques married 7 June 1937 at Beaumont; fathers Alphonse Royer and Joseph Saint-Jacques',source_ids:['S348','S08','S09'],status:'Contemporary wedding report reviewed',locator:weddingLocator,notes:'Both mothers are absent. Only the existing R003 father link is upgraded; Joseph’s already-supported link remains unchanged.'});
  window.ATLAS_RECORD_AUDIT.events.push(
    {event_id:'newspaper-wedding-1937-st-jacques-royer',kind:'newspaper',event_subjects:[],named_parents:['P05','P07'],named_other:['P01','P02'],candidate_people:[],files:[weddingFile],note:weddingReading+' The clipping is cropped from printed page 5.',source:'S348',title:'Anna-Marie Royer and Raymond Saint-Jacques wedding report, 1937'},
    {event_id:'newspaper-funeral-1955-alphonse-royer',kind:'newspaper',event_subjects:[],named_parents:[],named_other:['P07','P01','P02'],candidate_people:[],files:[],note:funeralReading+' External original PDF linked; Mrs. St-Jacques is identified through S348, not through a given name printed here.',source:'S349',title:'Alphonse Royer funeral report and daughter, 1955'}
  );
  const q=data.research_queue.find(q=>q.id==='Q-ANNA-PARENTS');
  q.record='Anna Marie’s father confirmed; direct maternal connection still needed';
  q.target='Retrieve an original baptism, placement/admission file, family notice or other record directly naming Anna Marie’s mother. Alphonse’s father-child connection is completed by S348–S349. The full grandparent marriage-registration search remains deferred.';
  q.current_status='Original wedding report S348 explicitly names Anna-Marie Royer with father Alphonse Royer and husband Raymond Saint-Jacques. The 1955 funeral report S349 corroborates the daughter’s married identity. R003 is upgraded; R004 remains unchanged because neither notice names Marie-Louise Lessard. No exact birth-date upgrade, school-record arrival or new marriage-registration retrieval is claimed.';
  q.partial_completed='Father-child connection: 2026-12-10';
  q.source_ids=[...new Set([...q.source_ids,'S348','S349'])];
  data.research_queue.push({id:'Q-ANNA-FATHER',priority:'Completed',completed:'2026-12-10',person_ids:['P02','P07'],record:'Anna Marie Royer’s connecting father record',target:weddingLocator,current_status:'Anna-Marie, her father Alphonse and husband Raymond directly named in the original 1937 wedding report. The mother remains a separate unresolved link.',source_ids:['S348','S349']});
  data.version='2026-12-10-royer-newspapers';
})();
