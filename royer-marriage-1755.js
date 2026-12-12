'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const date = '20 January 1755 · Saint-Jean, Île d’Orléans';
  const title = 'Joseph Royer and Geneviève Therrien’s 1755 marriage';
  const locator = 'Saint-Jean-Baptiste parish register, Île d’Orléans, 20 January 1755. Archives judiciaires de Québec, microfilm 1018050, FamilySearch image group 005460148, images 177–178 of 422.';
  const reading = 'Joseph Royer, son of Augustin Royer and Angélique Pépin dite Lachance, married Geneviève Terrien, daughter of Pierre Terrien and Marie-Madeleine Audet. Both families belonged to Saint-Jean parish. Augustin and Pierre are named again as the fathers present at the marriage. The entry starts at the bottom right of image 177 and continues at the top left of image 178.';
  const sources = [
    {
      id: 'S365',
      title: `${title} · original page 1 of 2`,
      type: 'Original parish register reviewed',
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G999-39Y5',
      locator,
      file: '1755-Royer-Therrien-Original-Image-177.jpg',
      evaluation: reading,
      accessed: '2026-12-12'
    },
    {
      id: 'S366',
      title: `${title} · original page 2 of 2`,
      type: 'Original parish register reviewed',
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-8999-39K6',
      locator,
      file: '1755-Royer-Therrien-Original-Image-178.jpg',
      evaluation: 'The top left of image 178 completes Angélique’s name with dite Lachance and names the bride Geneviève Terrien and her parents, Pierre Terrien and Marie-Madeleine Audet. It records the marriage ceremony and witnesses.',
      accessed: '2026-12-12'
    },
    {
      id: 'S367',
      title: `${title} · later register copy`,
      type: 'Later parish register copy',
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G999-341B',
      locator: 'Saint-Jean-Baptiste parish register copy, Île d’Orléans, 20 January 1755, p. 384. FamilySearch microfilm 1018049, image group 005460147, image 384 of 535.',
      file: '1755-Royer-Therrien-Later-Register-Copy-Image-384.jpg',
      evaluation: 'The full marriage entry appears midway down the right page. This later copy, based on Canon Cyrille Labrecque’s transcription, agrees with the original on the date, the couple and both sets of parents.',
      accessed: '2026-12-12'
    }
  ];
  const originalSources = sources.slice(0, 2);
  const originalSourceIds = originalSources.map(source => source.id);
  const sourceIds = sources.map(source => source.id);
  data.sources.push(...sources.map(({file, ...source}) => ({...source, local_files: `assets/${file}`})));

  const notes = {
    P59: 'The 1786 marriage of Clément Royer (S338) names Joseph Royer as his father. Joseph’s own 1755 marriage names his parents as Augustin Royer and Angélique Pépin dite Lachance.',
    P60: 'The 1786 marriage of Clément Royer (S338) names his late mother, Geneviève Therrien. Her 1755 marriage spells her surname Terrien and names her parents, Pierre Terrien and Marie-Madeleine Audet.',
    P61: 'Joseph Royer’s 1755 marriage names Augustin Royer as his father and records his presence.',
    P62: 'Joseph Royer’s 1755 marriage names his mother as Angélique Pépin dite Lachance.',
    P129: 'Geneviève Therrien’s 1755 marriage names her father as Pierre Terrien and records his presence.',
    P130: 'Geneviève Therrien’s 1755 marriage names her mother as Marie-Madeleine Audet.'
  };
  const people = Object.keys(notes);
  for (const person of data.people.filter(person => people.includes(person.id))) {
    person.source_ids.push(...sourceIds);
    person.notes = `${notes[person.id]} The original pages and later register copy are available under Records.`;
  }

  for (const source of sources) {
    window.ATLAS_EXTENSION.records.push({
      file: source.file, people, title: source.title, date, type: source.type,
      source: source.id, reading: source.evaluation, citation: source.locator
    });
  }

  const parentLinks = ['R057', 'R058', 'R125', 'R126'];
  for (const link of data.relationships.filter(link => parentLinks.includes(link.id))) {
    link.source_ids.push(...originalSourceIds);
    link.evidence_status = 'Original marriage reviewed';
    link.locator = locator;
    link.caveat = 'The marriage names both sets of parents and places both families in Saint-Jean parish on the marriage date.';
  }

  const audit = window.ATLAS_RECORD_AUDIT;
  audit.events.push({
    event_id: 'marriage-1755-joseph-royer-genevieve-therrien',
    kind: 'marriage',
    event_subjects: ['P59', 'P60'],
    named_parents: ['P61', 'P62', 'P129', 'P130'],
    named_other: [],
    candidate_people: [],
    files: originalSources.map(source => source.file),
    note: reading,
    source: sources[0].id,
    title
  });
  audit.audit_date = '2026-12-12';

  data.claims.push({
    id: 'C095',
    person_ids: people,
    field: 'Marriage and both sets of parents',
    value: date,
    source_ids: originalSourceIds,
    status: 'Original marriage reviewed',
    locator,
    notes: reading
  });

  const task = data.research_queue.find(task => task.id === 'Q19');
  task.source_ids.push(...sourceIds);
  task.current_status += ' Joseph and Geneviève’s original 1755 marriage (S365–S366) documents both sets of parents. The continuous Royer father line now reaches Augustin Royer. His links to Jean Royer and Catherine Dumont are the next earlier links to verify.';
  task.target = 'Seek Augustin Royer’s July 1703 baptism, his 1732 marriage with Angélique Pépin or the 1730 deed from Jean Royer and Catherine Dumont. Check the reported 1764 Clément baptism in a duplicate register when available.';
  data.version = '2026-12-12-royer-marriage-scans';
  data.as_of = '2026-12-12';
})();
