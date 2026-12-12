'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const audit = window.ATLAS_RECORD_AUDIT;
  const linkedDocuments = extension.linkedDocuments ??= [];
  const parish = 'Original parish register reviewed';
  const notarial = 'Original notarial contract reviewed';
  const familySearch = 'https://www.familysearch.org/ark:/61903/3:1:';
  const records = [
    {
      id: 'S370', event_id: 'baptism-1807-joseph-cheval', kind: 'birth',
      title: 'Joseph Cheval’s baptism, naming Joseph Cheval and Geneviève Daoust',
      date: '7 June 1807 · Saint-Eustache', type: parish,
      url: familySearch + '3QSQ-G993-XSY8',
      locator: 'Saint-Eustache parish register, 1796–1808, act 93, image 555 of 613. BAnQ Montréal, via FamilySearch.',
      evaluation: 'Joseph was born and baptized on 7 June 1807. The act names his father Joseph Cheval, farmer, and his mother Geneviève Daoust. His godmother Marie Clémence Biroleau is explicitly called his grandmother and the wife of Michel Cheval.',
      subjects: ['P29'], parents: ['P73', 'P74'], namedOther: ['P131', 'P132'],
      links: ['R069', 'R070']
    }, {
      id: 'S371', event_id: 'marriage-1802-joseph-cheval-genevieve-daoust', kind: 'marriage',
      title: 'Joseph Cheval and Geneviève Daoust’s 1802 marriage',
      date: '4 October 1802 · Saint-Eustache', type: parish,
      url: familySearch + '3QS7-L993-X37F',
      locator: 'Saint-Eustache parish register, 1796–1808, act 37, image 342 of 613. BAnQ Montréal, via FamilySearch.',
      evaluation: 'The 22-year-old groom was the son of Michel Cheval, farmer, and Marie Clémence Biroleau. Geneviève Daoust was the daughter of François Daoust and Marie Françoise Lauzon. Michel, the groom’s father, and his brothers Michel and Eustache were present.',
      subjects: ['P73', 'P74'], parents: ['P131', 'P132'],
      links: ['R127', 'R128']
    }, {
      id: 'S372', event_id: 'baptism-1753-pierre-michel-cheval', kind: 'birth',
      title: 'Pierre Michel Cheval’s 1753 baptism',
      date: '30 September 1753 · Notre-Dame, Montréal', type: parish,
      url: familySearch + '3QS7-L99Q-ZPYB',
      locator: 'Notre-Dame de Montréal parish register, 1751–1761, folio 25 recto in the 1753 section, image 98 of 463. BAnQ, via FamilySearch.',
      evaluation: 'The child is named Pierre Michel and was born and baptized on 30 September 1753. His parents are recorded as Joseph Cheval, a baker, and Jeanne Nuse. The 1752 marriage identifies this couple as Pierre-Joseph Cheval and Jeanne Nus. The 1776 marriage identifies their son as Michel and gives his late mother’s name as Marie Joseph Nusse.',
      subjects: ['P131'], parents: ['P243', 'P244'],
      links: ['R241', 'R242'], supporting: ['S373', 'S374']
    }, {
      id: 'S373', event_id: 'marriage-1776-michel-cheval-clemence-biroleau', kind: 'marriage',
      title: 'Michel Cheval and Marie Clémence Biroleau’s 1776 marriage',
      date: '8 January 1776 · Saint-Eustache', type: parish,
      url: familySearch + '3QS7-8993-8XKT',
      locator: 'Saint-Eustache parish register, 1769–1795, image 72 of 574, left page. BAnQ Montréal, via FamilySearch.',
      evaluation: 'Michel Cheval, son of Joseph Cheval and the late Marie Joseph Nusse, married Marie Clémence Biroleau. Pierre Cheval signed as a witness. The baptism of 1753 calls Michel’s mother Jeanne Nuse, and the 1802 marriage and 1807 baptism identify Michel and Marie Clémence together in the next generations.',
      subjects: ['P131', 'P132'], parents: ['P243', 'P244']
    }, {
      id: 'S374', event_id: 'marriage-1752-pierre-joseph-cheval-jeanne-nus', kind: 'marriage',
      title: 'Pierre-Joseph Cheval and Jeanne Nus’s 1752 marriage',
      date: '30 October 1752 · Notre-Dame, Montréal', type: parish,
      url: familySearch + '3QS7-899Q-Z5ZL',
      locator: 'Notre-Dame de Montréal parish register, 1751–1761, image 69 of 463, left page. BAnQ, via FamilySearch.',
      evaluation: 'Pierre Joseph Cheval, age 21, is named as the son of Jacques Joseph Cheval dit St Jacques and the late Marie Renée Cousinot. The groom’s father attended. Jeanne Nus, age 18, is recorded as the daughter of Antoine Nus dit Laventure and Anne Fourneau. Pierre Joseph signed his full name.',
      subjects: ['P243', 'P244'], parents: ['P460', 'P461'],
      links: ['R469', 'R470']
    }, {
      id: 'S375', event_id: 'marriage-1725-jacques-joseph-cheval-marie-cousineau', kind: 'marriage',
      title: 'Jacques-Joseph Cheval and Marie Cousinot’s 1725 parish marriage',
      date: '3 September 1725 · Saint-Laurent, Montréal', type: parish,
      url: familySearch + '3QS7-L99S-F4B3',
      locator: 'Saint-Laurent parish register, 1720–1748, 1727–1729, image 53 of 242, left page. BAnQ Montréal, via FamilySearch.',
      evaluation: 'Jacques Joseph Cheval dit Chevalier, a 27-year-old wigmaker living in Montréal, is named as the son of Thomas Cheval, bourgeois of Tournai, and the late Gillette Nève. The bride is Marie Cousinot, daughter of Jean Cousinot and Jeanne Besnard. Jacques-Joseph signed the act.',
      subjects: ['P460', 'P461'], parents: ['P462', 'P463'],
      links: ['R471', 'R472'], supporting: ['S376']
    }, {
      id: 'S376', event_id: 'contract-1725-cheval-cousineau', kind: 'notarial',
      title: 'Jacques-Joseph Cheval and Marie Renée Cousineau’s marriage contract',
      date: '2 September 1725 · Montréal', type: notarial,
      url: 'https://numerique.banq.qc.ca/patrimoine/details/52327/4393203',
      locator: 'Jean-Baptiste Adhémar dit Saint-Martin, royal notary. Bibliothèque et Archives nationales du Québec, CN601,S3, minute 1597, images 456–459 of 479, files 06M_CN601S3P_03243 through 06M_CN601S3P_03246.',
      evaluation: 'The contract calls Jacques Joseph Cheval dit Chevalier a wigmaker born in Tournai, in Flanders, and names Thomas Cheval and the late Gillette Nève as his parents. Jean Cousineau acts for himself and his wife Jeanne Besnard for their daughter Marie Renée. The groom and notary signed the final page.',
      subjects: ['P460', 'P461'], parents: ['P462', 'P463']
    }
  ];
  const peopleById = new Map(data.people.map(person => [person.id, person]));
  const linksById = new Map(data.relationships.map(link => [link.id, link]));
  for (const record of records) {
    const {id, event_id, kind, title, date, type, url, locator, evaluation, subjects, parents, namedOther = [], links = [], supporting = []} = record;
    const people = [...subjects, ...parents, ...namedOther];
    data.sources.push({id, title, type, url, locator, evaluation, accessed: '2026-12-12', local_files: ''});
    linkedDocuments.push({
      people, date, source: id, title, type, summary: evaluation + ' ' + locator,
      linkLabel: kind === 'notarial' ? 'Open at BAnQ · images 456–459' : 'Open the scan at FamilySearch'
    });
    for (const personId of people) {
      peopleById.get(personId).source_ids.push(id);
    }
    for (const linkId of links) {
      const link = linksById.get(linkId);
      link.source_ids.unshift(id, ...supporting);
      link.evidence_status = type;
      link.locator = locator;
      link.caveat = evaluation;
    }
    audit.events.push({
      event_id, kind, event_subjects: subjects, named_parents: parents, named_other: namedOther,
      candidate_people: [], files: [], note: evaluation, source: id, title
    });
  }
  audit.audit_date = '2026-12-12';

  Object.assign(peopleById.get('P29'), {
    birth_display: '7 June 1807',
    birth_place: 'Saint-Eustache, Lower Canada',
    notes: 'Joseph Cheval was born and baptized on 7 June 1807 in Saint-Eustache (S370). His baptism names both parents and his paternal grandmother. Michel’s 1873 marriage names Joseph St-Jacques, farmer of Saint-Augustin, as his father (S339). Joseph’s death date remains a compiled report.'
  });
  Object.assign(peopleById.get('P131'), {
    birth_display: '30 September 1753',
    birth_place: 'Montréal, New France',
    notes: 'Recorded as Pierre Michel at birth and baptism on 30 September 1753 (S372), and as Michel Cheval in his own marriage (S373) and his son Joseph’s marriage (S371). His 1753 baptism names Jeanne Nuse as his mother and the 1776 marriage calls her Marie Joseph Nusse. His death date remains a compiled report.'
  });
  const notes = {
    P73: 'Joseph Cheval’s 1802 marriage to Geneviève Daoust names Michel Cheval and Marie Clémence Biroleau as his parents and records his age as 22 (S371). The couple’s son Joseph was born and baptized in 1807 (S370). The reported 1780 birth and 1844 death retain their compiled citations.',
    P74: 'The 1802 marriage to Joseph Cheval names François Daoust and Marie Françoise Lauzon as Geneviève’s parents (S371). She is named as Joseph’s mother in his 1807 baptism (S370). Her own birth and death dates retain their compiled citations.',
    P132: 'Marie Clémence Biroleau married Michel Cheval in 1776 (S373). Their son Joseph’s 1802 marriage names her as his mother (S371). Their grandson Joseph’s 1807 baptism calls her his grandmother and Michel’s wife (S370).',
    P243: 'The 1752 marriage names Pierre-Joseph’s parents, Jacques-Joseph Cheval dit St Jacques and the late Marie-Renée Cousineau (S374). He is named as Joseph Cheval, baker, in Pierre Michel’s 1753 baptism (S372). His reported 1731 baptism location remains open.',
    P244: 'Jeanne Nus, daughter of Antoine Nus dit Laventure and Anne Fourneau, married Pierre-Joseph Cheval in 1752 (S374). The 1753 baptism names her Jeanne Nuse (S372). Michel’s 1776 marriage records his late mother as Marie Joseph Nusse (S373).'
  };
  for (const [id, note] of Object.entries(notes)) peopleById.get(id).notes = note;
  peopleById.get('P460').notes += ' His 1725 parish marriage and marriage contract identify his parents and his connection to Tournai (S375–S376).';
  peopleById.get('P461').notes = 'The 1725 marriage at Saint-Laurent calls her Marie Cousinot (S375). The previous day’s contract gives Marie Renée Cousineau (S376). Her son Pierre-Joseph’s 1752 marriage names her as his late mother (S374).';
  peopleById.get('P462').notes = 'The 1725 parish marriage names Thomas Cheval, bourgeois of Tournai, as Jacques-Joseph’s father (S375). His son’s marriage contract also names him (S376). Thomas’s reported 1669 birth at Sebourg and 1693 marriage at Tournai retain their compiled citations.';
  peopleById.get('P463').notes = 'Named as Jacques-Joseph Cheval’s mother in the 1725 parish marriage and marriage contract (S375–S376). Both acts describe her as deceased by then. Her exact birth and death dates remain unknown.';

  const story = extension.stories.P460;
  story.more = story.more.replace('The connecting St. Jacques generations still need original parish checks.', 'His 1725 parish marriage and marriage contract connect him to Thomas Cheval and Gillette Nève in Tournai.');
  story.evidence = 'The 1725 parish marriage and marriage contract name his parents. Reviewed records document the direct father line from Raymond St. Jacques through Jacques-Joseph to Thomas Cheval.';
  story.source_ids.push('S375', 'S376');
  data.patrilineal_lines.find(line => line.root_person_id === 'P01').stop_note =
    'Reviewed records document all eight father links from Raymond St. Jacques through nine generations to Thomas Cheval. The 1725 marriage and contract name Thomas as Jacques-Joseph’s father. Thomas’s own parentage remains open.';
  const task = data.research_queue.find(task => task.id === 'Q-CHEVAL1752');
  task.source_ids.push('S372', 'S373', 'S374');
  task.current_status = 'The original 1752 marriage names Jacques-Joseph Cheval and Marie-Renée Cousineau as Pierre-Joseph’s parents. The 1753 baptism and 1776 marriage document Pierre Michel’s parentage and his recorded name variants.';
  task.target = 'Locate Pierre-Joseph’s reported 12 March 1731 baptism. Its parish and his birth date remain open.';
  data.version = '2026-12-12-saint-jacques-nine-generations';
})();
