'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const documents = window.ATLAS_EXTENSION.records;
  const audit = window.ATLAS_RECORD_AUDIT;
  const people = new Map(data.people.map(person => [person.id, person]));
  const sources = new Map(data.sources.map(source => [source.id, source]));
  const reviewed = 'Original parish register reviewed';
  const archives = 'Archives départementales de la Vienne';
  const archiveUrl = 'https://archives-deux-sevres-vienne.fr/ark:/28387/';
  const burials = [
    {
      id: 'S432', eventId: 'burial-1738-francois-daniel-malteste', subject: 'P71', spouse: 'P72',
      title: 'François Daniel Malteste’s 1738 burial', date: '11 April 1738 · Béruges, Vienne',
      file: 'Beruges-1738-Malteste-burial.jpg', url: archiveUrl + 'vtaefb320f565e033aa/daogrp/0/4',
      locator: `${archives}, Béruges, Saint-Gervais-et-Saint-Protais, collection communale 376, BMS 1738–1750, view 4 of 122, folio 3 recto, fourth entry. FRAD086_5MI_01128_0082.JPG.`,
      reading: 'François Daniel Malteste, husband of Dame Marie Anne Rolland, was buried in the church at Béruges on 11 April 1738. The priest crossed out cimetière and wrote église. The entry supplies the burial date. Rolland and Allais signed.'
    },
    {
      id: 'S433', eventId: 'burial-1783-marie-francoise-rolland', subject: 'P72', spouse: 'P71',
      title: 'Marie Françoise Rolland’s 1783 burial', date: 'Died 6 August · buried 7 August 1783 · Poitiers',
      file: 'Poitiers-1783-Rolland-burial.jpg', url: archiveUrl + 'vtae6af8567b69d1483/daogrp/0/15',
      locator: `${archives}, Poitiers, Saint-Cybard, collection communale 3114, BMS 1783–1786, view 15 of 90, left page, entry 10. FRAD086_5MI_01057_0225.JPG.`,
      reading: 'Marie Françoise Rolland, widow of the late Daniel Malteste, bourgeois of Poitiers, was buried in the Saint-Cybard parish cemetery on 7 August 1783. The entry says she died the day before and gives an estimated age of about 84. Her 1700 baptism places her at 82.'
    }
  ];

  for (const {id, eventId, subject, spouse, title, date, file, url, locator, reading} of burials) {
    data.sources.push({
      id, title, type: reviewed, url, locator, evaluation: `${reading} Complete archival JPEG. ${archives}, Licence Ouverte Etalab 2.0.`,
      accessed: '2026-12-15', local_files: `assets/${file}`
    });
    documents.push({people: [subject, spouse], source: id, title, type: reviewed, date, file, citation: locator, reading});
    audit.events.push({
      event_id: eventId, kind: 'death', event_subjects: [subject], named_parents: [], named_other: [spouse],
      candidate_people: [], files: [file], source: id, title, note: reading
    });
    people.get(subject).source_ids.push(id);
    people.get(spouse).source_ids.push(id);
  }

  const baptism = sources.get('S327');
  const marriage = sources.get('S323');
  const parentIds = ['P544', 'P545'];
  const coupleEvidence = 'The 1723 baptism S328 gives the full maternal name Anne Marie Françoise Roland and names François Daniel Malteste as her husband. His 1738 burial S432 calls his wife Marie Anne Rolland. Her 1783 burial S433 identifies Marie Françoise Rolland as the late Daniel Malteste’s widow.';
  const parentEvidence = 'The 1700 baptism S327 and 1720 marriage S323 both name Nicolas Rolland and Marie Anne Vergnault (Vergnaud in the marriage). The 1723 baptism and two reciprocal burial records tie the bride to the Marie-Anne Rolland profile. The estimated burial age is two years above her age from the baptism.';
  const parentSources = ['S327', 'S323', 'S328', 'S432', 'S433'];

  data.people.push(
    {id: parentIds[0], name: 'Nicolas Rolland', branch: 'Maltais', birth_display: '', death_display: '', aliases: '', notes: 'Named as Marie Françoise Rolland’s father in her 1700 baptism and 1720 marriage in Poitiers.', source_ids: ['S327', 'S323']},
    {id: parentIds[1], name: 'Marie-Anne Vergnault', branch: 'Maltais', birth_display: '', death_display: '', aliases: 'Marie Anne Vergnaud', notes: 'Named as Marie Françoise Rolland’s mother in her 1700 baptism and 1720 marriage in Poitiers. The marriage writes her surname Vergnaud.', source_ids: ['S327', 'S323']}
  );
  data.relationships.push(
    {id: 'R559', child_id: 'P72', parent_id: parentIds[0], relationship: 'father', source_ids: parentSources, evidence_status: reviewed, locator: baptism.locator, caveat: parentEvidence},
    {id: 'R560', child_id: 'P72', parent_id: parentIds[1], relationship: 'mother', source_ids: parentSources, evidence_status: reviewed, locator: baptism.locator, caveat: parentEvidence}
  );

  Object.assign(people.get('P71'), {
    death_display: 'Buried 11 April 1738', death_place: '',
    notes: `${people.get('P71').notes} The Béruges burial (S432) names him François Daniel and identifies his wife, Marie Anne Rolland. The burial took place inside the parish church.`
  });
  Object.assign(people.get('P72'), {
    birth_display: 'Baptized 13 December 1700', birth_place: '', death_display: '6 August 1783',
    death_place: 'Poitiers, Vienne, France', aliases: 'Anne Marie Françoise Roland; Marie Françoise Rolland',
    notes: `Baptized at Notre-Dame-la-Petite, Poitiers, the daughter of Nicolas Rolland and Marie Anne Vergnault (S327). The 1720 marriage names the same parents (S323). ${coupleEvidence} She was buried on 7 August at Saint-Cybard, Poitiers. The Québec marriage S318 names her as Jean-Baptiste Malteste’s mother. The immigrant’s association with the Combourg baptism remains under review.`,
    source_ids: [...new Set([...people.get('P72').source_ids, ...parentSources, 'S329'])]
  });

  marriage.title = 'François Malteste and Marie-Françoise Rolland’s 1720 marriage';
  marriage.type = reviewed;
  marriage.evaluation = `The signed act names François Malteste, son of the late François Malteste and Marie Bruneau, and Marie-Françoise Rolland, daughter of Nicolas Rolland and Marie Anne Vergnaud. The groom is of Saint-Porchaire and the bride of Saint-Étienne. ${coupleEvidence} Certification dated 10 January 1720. Complete archival JPEG, ${archives}, Licence Ouverte Etalab 2.0.`;
  baptism.evaluation = `The entry records Marie Françoise Rolland’s baptism on 13 December 1700, daughter of Nicolas Rolland and Marie Anne Vergnault. The birth day is read as the 12th with some uncertainty. ${parentEvidence} Complete archival JPEG, ${archives}, Licence Ouverte Etalab 2.0.`;
  for (const record of documents) {
    if (record.source === 'S323') Object.assign(record, {title: marriage.title, type: reviewed, reading: marriage.evaluation, people: ['P71', 'P72', 'P448', 'P449', ...parentIds]});
    if (record.source === 'S327') Object.assign(record, {type: reviewed, reading: baptism.evaluation, people: ['P72', ...parentIds], date: 'Baptized 13 December 1700 · Poitiers'});
  }
  Object.assign(audit.events.find(event => event.source === 'S323'), {
    event_id: 'marriage-1720-poitiers-malteste-rolland', title: marriage.title,
    event_subjects: ['P71', 'P72'], named_parents: ['P448', 'P449', ...parentIds], candidate_people: [], note: marriage.evaluation
  });
  audit.events.push({
    event_id: 'baptism-1700-marie-francoise-rolland', kind: 'birth', event_subjects: ['P72'], named_parents: parentIds,
    named_other: [], candidate_people: [], files: ['1700-Rolland-Marie-Francoise-Baptism.jpg'], source: 'S327', title: baptism.title, note: baptism.evaluation
  });
  audit.audit_date = '2026-12-15';

  for (const link of data.relationships.filter(item => item.id === 'R067' || item.id === 'R068')) {
    link.source_ids.push('S328', 'S432', 'S433');
    link.caveat = `The 1753 marriage names both parents and gives Saint-Hilaire, Poitiers as a parish affiliation. ${coupleEvidence} The identification of Jean-Baptiste with the infant baptized Jean Marie in Combourg remains under review.`;
  }
  const immigrant = data.research_queue.find(task => task.id === 'Q-MAL-FR1728');
  immigrant.source_ids.push('S328', 'S432', 'S433');
  immigrant.current_status = 'The French burials and 1723 baptism corroborate the parents’ name variants. The 1728 Combourg baptism still needs the direct identity bridge to the 1753 groom. The BAnQ Numérique Panet repertory viewer displays an on-site access notice.';
  const marriageTask = data.research_queue.find(task => task.id === 'Q-MAL-FR1720');
  marriageTask.source_ids.push('S327', 'S328', 'S432', 'S433');
  marriageTask.current_status = 'The 1720 parish marriage and Rolland parents are now reviewed. The 1723 baptism and the two French burials link the given-name variants. The 31 December 1719 contract is still a separate retrieval target.';
  data.version = '2026-12-15-maltais-rolland-burials';
})();
