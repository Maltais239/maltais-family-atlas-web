'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const deed = {
    id: 'S368',
    title: 'Jean Royer and Catherine Dumont’s land deed to Augustin',
    date: '20 March 1730 · Saint-Jean, Île d’Orléans',
    type: 'Contemporary notarial registration reviewed',
    url: 'https://numerique.banq.qc.ca/patrimoine/details/52327/3334849',
    locator: 'Louis Pichet, notary. Bibliothèque et Archives nationales du Québec (BAnQ), CR301,P1357, vol. 5, pp. 444–446, images M65_2_00383 through M65_2_00385.',
    evaluation: 'Page 444 names Jean Royer and Catherine Dumont and calls Augustin Royer “leur fils” (their son). On page 445, Augustin agrees to support and care for his parents. All three pages of the contemporary registered copy were reviewed.',
    subjects: ['P61'],
    parents: ['P63', 'P64']
  };
  const contract = {
    id: 'S369',
    title: 'Jean Royer and Catherine Dumont’s marriage contract',
    date: '19 October 1694 · Québec',
    type: 'Original notarial contract reviewed',
    url: 'https://numerique.banq.qc.ca/patrimoine/details/52327/4083814',
    locator: 'François Genaple de Bellefonds, notary. Bibliothèque et Archives nationales du Québec (BAnQ), CN301,S114, images 532–534 of 1,180, files 03Q_CN301S114P_3717 through 03Q_CN301S114P_3719.',
    evaluation: 'Image 532 names the groom as the son of the late Jean Royer and Marie Targer. A note in the margin gives his age as 23, consistent with the younger Jean baptized in 1671. Marie’s husband Robert Tourneroche represents her and the groom. The final page calls Robert the groom’s stepfather and bears Genaple’s signature.',
    subjects: ['P63', 'P64'],
    parents: ['P65', 'P66']
  };
  const linkedDocuments = extension.linkedDocuments ??= [];

  for (const {subjects, parents, date, ...source} of [deed, contract]) {
    const people = [...subjects, ...parents];
    data.sources.push({...source, accessed: '2026-12-12', local_files: ''});
    for (const person of data.people.filter(person => people.includes(person.id))) {
      person.source_ids.push(source.id);
    }
    linkedDocuments.push({
      people, date, source: source.id, title: source.title, type: source.type,
      summary: source.evaluation + ' ' + source.locator, linkLabel: 'Open at BAnQ'
    });
    window.ATLAS_RECORD_AUDIT.events.push({
      event_id: source.id === deed.id ? 'deed-1730-royer-dumont' : 'contract-1694-royer-dumont',
      kind: 'notarial', event_subjects: subjects, named_parents: parents, named_other: [],
      candidate_people: [], files: [], note: source.evaluation, source: source.id, title: source.title
    });
  }

  const links = {R059: deed, R060: deed, R061: contract, R062: contract};
  for (const link of data.relationships.filter(link => links[link.id])) {
    const source = links[link.id];
    link.source_ids.unshift(source.id);
    link.evidence_status = source.type;
    link.locator = source.locator;
    link.caveat = source.evaluation;
  }

  const notes = {
    P61: 'The 20 March 1730 deed names Augustin as the son of Jean Royer and Catherine Dumont (S368). His own baptism date is still based on compiled sources.',
    P63: 'The 1694 marriage contract names his parents, the late Jean Royer and Marie Targer (S369). It records his age as 23. He and Catherine Dumont name Augustin as their son in their 1730 land deed (S368).',
    P64: 'Catherine and Jean Royer contracted to marry on 19 October 1694 (S369). Their 1730 land deed names Augustin as their son (S368).'
  };
  for (const person of data.people) {
    if (person.id === 'P61') person.notes += ' ' + notes.P61;
    if (['P63', 'P64'].includes(person.id)) person.notes = notes[person.id];
    if (['P65', 'P66'].includes(person.id)) {
      person.notes = person.notes.replace('Connecting generations remain provisional.', 'Their son Jean is named in his original 1694 marriage contract (S369).');
    }
  }
  const story = extension.stories.P66;
  story.evidence = 'Her son Jean’s 1694 marriage contract names her as his mother and the widow of the elder Jean Royer.';
  story.source_ids.push(contract.id);

  data.claims.push({
    id: 'C096', person_ids: [...deed.subjects, ...deed.parents], field: 'Augustin Royer’s parents',
    value: 'Jean Royer and Catherine Dumont', source_ids: [deed.id], status: deed.type,
    locator: deed.locator, notes: deed.evaluation
  }, {
    id: 'C097', person_ids: [...contract.subjects, ...contract.parents], field: 'Jean Royer’s parents',
    value: 'Jean Royer and Marie Targer', source_ids: [contract.id], status: contract.type,
    locator: contract.locator, notes: contract.evaluation
  });

  data.patrilineal_lines.find(line => line.root_person_id === 'P02').stop_note =
    'Reviewed records connect nine generations, from Anna Marie Royer to Jehan Royer in France. The 1634 baptism names Jehan as the immigrant Jean’s father. Jehan’s own parents remain unknown.';
  const task = data.research_queue.find(task => task.id === 'Q19');
  task.source_ids.push(deed.id, contract.id);
  task.current_status = 'The direct Royer father line is documented through Jehan Royer in France. The 1755 marriage identifies Joseph’s parents. The 1730 deed identifies Augustin’s parents. The 1694 contract identifies the younger Jean’s parents. The 1634 baptism names the immigrant Jean’s parents.';
  task.target = 'Separate parish targets include the baptisms of Clément (reported February 1764), Augustin (July 1703) and Jean Royer (November 1671), and the Isabelle/Élisabeth Pépin name question.';
  data.version = '2026-12-12-royer-nine-generations';
})();
