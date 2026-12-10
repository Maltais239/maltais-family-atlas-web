'use strict';
// Albert's own baptism connects the previously documented Gentilly parent pair.
(() => {
  const data = window.FAMILY_RESEARCH;
  const actFile = '1869-Joseph-Albert-Lavigne-Baptism.jpg';
  const indexFile = '1869-Plessisville-Baptism-Index-Lavigne.jpg';
  const locator = 'Saint-Calixte-de-Plessisville, Baptêmes, mariages, sépultures 1856–1876, 15 September 1869, B73, folio 241 recto, right-hand page. FamilySearch collection 1321742, image 288 of 527; ark 3QSQ-G99Q-39QV-H.';
  const reading = 'On 15 September 1869, the parish priest baptized Joseph Albert, born that same day, legitimate son of Uldaric Lavigne, farmer, and Marguerite Dubois, of this parish. Godfather Zoël Tourigny, farmer; godmother Marie Dubois, wife of Olivier Provencher, farmer, also of this parish. The godfather and father signed; the godmother declared she could not sign. The earlier statement that she signed is crossed out, and the priest cancels five words. The father signs Uldaric Lavigne; the priest signs D. Matte. The act confirms Albert’s reported exact birth date and both proposed parents. It does not establish his later marriage, Hélène/Nellie’s identity or Amanda’s mother. No dit surname appears in this act, and no relationship to the godparents is stated.';
  data.sources.push(
    {id:'S346',title:'Joseph Albert Lavigne: original birth and baptism, 15 September 1869',type:'Original parish-register image reviewed',url:'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-39QV-H?wc=HC3H-DP8%3A17368101%2C17368102%2C14464901%26cc%3D1321742&cc=1321742&lang=en&i=287&groupId=1321742',locator,local_files:'assets/'+actFile,evaluation:reading,accessed:'2026-12-10'},
    {id:'S347',title:'Plessisville 1869 baptism index: Lavigne, Jos. Albert, reference 241',type:'Parish index reviewed; finding aid for S346',url:'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-3LMV?wc=HCS9-K68%3A17368101%2C17368102%2C18758601%26cc%3D1321742&cc=1321742&lang=en&i=90&groupId=1321742',locator:'Saint-Calixte-de-Plessisville, Index 1840–1876 / BMS 1840–1856, 1869 Baptêmes table, right-hand leaf, second column: Lavigne Jos. Albert, 241. FamilySearch collection 1321742, image 91 of 754; ark 3QSQ-G99Q-3LMV.',local_files:'assets/'+indexFile,evaluation:'The index supplies the child’s name and folio 241. The original act is S346, B73. The adjacent Lemieux Jos. Albert entry points to 243 and belongs to a different child. This is one birth/baptism with an index, not two events or two independent parentage proofs.',accessed:'2026-12-10'}
  );
  window.ATLAS_EXTENSION.records.push(
    {title:'Joseph Albert Lavigne’s baptism and both parents, 1869',people:['P11','P25','P26'],source:'S346',file:actFile,type:'Original parish record',date:'15 September 1869 · Saint-Calixte-de-Plessisville · B73',reading,citation:locator+' Complete downloaded register spread; the full act and signatures are on the right-hand page.'},
    {title:'Plessisville baptism index: Joseph Albert Lavigne, 1869',people:['P11'],source:'S347',file:indexFile,type:'Parish index',date:'1869 · reference 241',reading:'The right-hand leaf’s 1869 baptism table lists Lavigne, Jos. Albert, 241. The corresponding original is S346, B73, 15 September 1869. The adjacent Lemieux, Jos. Albert, 243 is a different child.',citation:'Saint-Calixte-de-Plessisville, Index 1840–1876 / BMS 1840–1856, image 91/754. Complete downloaded index spread.'}
  );
  window.ATLAS_RECORD_AUDIT.events.push(
    {event_id:'birth-1869-joseph-albert-lavigne',kind:'birth',event_subjects:['P11'],named_parents:['P25','P26'],named_other:[],candidate_people:[],files:[actFile],note:reading,source:'S346',title:'Joseph Albert Lavigne: birth and baptism, 15 September 1869'},
    {event_id:'index-birth-1869-joseph-albert-lavigne',kind:'birth_index',event_subjects:['P11'],named_parents:[],named_other:[],candidate_people:[],files:[indexFile],note:'Index finding aid for the single event S346. No second own-birth checkmark.',source:'S347',title:'Lavigne Jos. Albert, 1869 baptism index, reference 241'}
  );
  const person = id => data.people.find(p=>p.id===id);
  const albert = person('P11');
  albert.source_ids.push('S346','S347');
  albert.aliases += '; Joseph Albert Lavigne (1869 baptism)';
  albert.name_variants.push('Joseph Albert Lavigne');
  albert.name_variant_source_ids.push('S346');
  albert.name_variant_note += ' The original 1869 baptism names Joseph Albert Lavigne, with no dit surname.';
  albert.notes = albert.notes.replace('Albert’s age55 implies roughly1870/1871 and conflicts with current15September1869 date. Retain both until vital evidence is reviewed.','Albert’s age 55 in the 1926 census conflicts with the expected 56. Original baptism S346 now confirms birth on 15 September 1869; retain the census age as recorded, while preferring the contemporary birth evidence.');
  albert.notes += ' Original S346, B73, confirms Joseph Albert was born on 15 September 1869 and baptized that day at Saint-Calixte-de-Plessisville and explicitly names Uldaric Lavigne and Marguerite Dubois, residents of the parish, as his parents. The act names the baptism parish and the parents’ residence; it does not separately state the precise birthplace. Both connecting parent links are now supported by this original. The baptism does not resolve his wife’s identity or Amanda’s maternity.';
  person('P25').source_ids.push('S346');
  person('P25').name_variant_source_ids.push('S346');
  person('P25').notes = person('P25').notes.replace('Albert’s connecting birth/parentage still relies on the family history and compiled evidence.','Albert’s connecting baptism is now reviewed as S346: Joseph Albert, born and baptized 15 September 1869, son of Uldaric Lavigne and Marguerite Dubois. Uldaric signs the act. The parent pair matches the original 1852 marriage S288.');
  person('P26').source_ids.push('S346');
  person('P26').notes += ' Explicitly named Marguerite Dubois, mother of Joseph Albert, in his original 15 September 1869 birth/baptism S346, B73. This connects Albert to the parent pair documented in the 1852 marriage S288.';
  for (const id of ['R021','R022']) {
    const link = data.relationships.find(r=>r.id===id);
    link.source_ids.push('S346'); link.evidence_status='Original baptism reviewed';
    link.locator=locator;
    link.caveat='Explicitly named parent in Joseph Albert’s own original baptism, B73, 15 September 1869. This does not prove the later Albert–Hélène/Nellie marriage or Amanda’s maternal link.';
  }
  data.claims.push({id:'C085',person_ids:['P11','P25','P26'],field:'birth, baptism and both parents',value:'Joseph Albert Lavigne, born and baptized 15 September 1869, Saint-Calixte-de-Plessisville, B73; parents Uldaric Lavigne and Marguerite Dubois',source_ids:['S346','S347'],status:'Original baptism reviewed',locator,notes:'The indexed name, exact reported birth date, parish and both parents align with Albert’s family identification. The 1926 census age remains conflicting later evidence. No additional spouse, child or godparent relationship is inferred.'});
  const q = data.research_queue.find(q=>q.id==='Q34');
  q.record='Albert’s baptism confirmed; Hélène/Nellie and marriage still unresolved';
  q.target='Albert’s original 15 September 1869 B73 is complete. Continue the reported 1902 marriage, Hélène/Nellie identity and Amanda’s own maternal record.';
  q.current_status='Albert’s own original birth/baptism S346 is retrieved and reviewed: born and baptized 15 September 1869, B73, Saint-Calixte-de-Plessisville, folio 241 recto, image 288/527. Father Uldaric Lavigne and mother Marguerite Dubois are explicitly named. Index S347, image 91/754, points to 241; adjacent Lemieux Jos. Albert points to 243 and is excluded. The former no-match and access-checkpoint descriptions are superseded for Albert. The earlier reference to images 352–355 is not a valid exclusion of this child; the recovered act is at image 288 in the current viewer. Wife Nellie’s identification with Hélène LeBlanc, their reported 1902 marriage, and Amanda’s maternal link remain unresolved. Preserve the separate bounded Alberta marriage-index search in the Round 7 Work log.';
  q.source_ids=[...new Set([...(q.source_ids||[]),'S346','S347'])];
  q.partial_completed='Albert’s birth, baptism and both parent links: 2026-12-10';
  data.research_queue.push({id:'Q-ALB1869',priority:'Completed',completed:'2026-12-10',person_ids:['P11','P25','P26'],record:'Albert Lavigne’s connecting birth and baptism',target:locator,current_status:'Original B73 retrieved and reviewed; both proposed parents explicitly named. Exact birth and baptism date confirmed as 15 September 1869. Later marriage and wife’s identity remain in Q05/Q34.',source_ids:['S346','S347']});
  window.ATLAS_RECORD_AUDIT.audit_date='2026-12-10';
  data.version='2026-12-10-albert-baptism';
})();
