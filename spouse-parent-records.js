'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const audit = window.ATLAS_RECORD_AUDIT;
  const people = new Map(data.people.map(person => [person.id, person]));
  const sources = new Map(data.sources.map(source => [source.id, source]));

  const parish = 'Original parish register reviewed';
  const originalRecords = [
    {
      id: 'S388', eventId: 'contract-1660-trottier-sedilot', kind: 'notarial',
      title: 'Julien Trottier and Marie Sédilot’s 1660 marriage contract',
      date: '12 August 1660 · Côte Sainte-Geneviève, Québec',
      type: 'Original notarial contract reviewed',
      url: 'https://numerique.banq.qc.ca/patrimoine/details/52327/5045810',
      locator: 'Guillaume Audouart dit Saint-Germain, Bibliothèque et Archives nationales du Québec, CN301,S6, reel M116, images 1720–1721 of 2136 (03Q_CN301S6P_01720.jpg and 03Q_CN301S6P_01721.jpg).',
      evaluation: 'The contract names Julien’s parents as Gilles Trottier and Catherine Loiseau, and Marie’s parents as Louis Sédilot and Marie Grimout. The parties met at Louis’s house on the Côte Sainte-Geneviève. Marie signed her name, and Julien declared he could neither write nor sign.',
      subjects: ['P532', 'P533'], linkLabel: 'Open the contract reel at BAnQ'
    }, {
      id: 'S389', eventId: 'marriage-1660-trottier-sedilot', kind: 'marriage',
      title: 'Julien Trottier and Marie Sédilot’s 1660 parish marriage',
      date: '16 August 1660 · Notre-Dame-de-Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G993-F9SW-3?i=163',
      locator: 'Notre-Dame-de-Québec, Jean Torcapel, priest, folio 134 verso, left page near the top, image 164 of 512. Parish register via FamilySearch.',
      evaluation: 'The priest names Julien as the son of the late Gilles Trottier and the late Catherine Loyseau, of Igé in Perche. Marie is the daughter of Louis Sédilot and Marie Grimoult of the parish. The witnesses include Julien’s brother Antoine and Marie’s father Louis and brother Adrien.',
      subjects: ['P532', 'P533'], linkLabel: 'Open the marriage scan at FamilySearch'
    }, {
      id: 'S390', eventId: 'baptism-1644-marie-sedilot', kind: 'birth',
      title: 'Marie Sédilot’s 1644 baptism',
      date: '21 October 1644 · Notre-Dame-de-Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L993-F9S4-Y?i=37',
      locator: 'Notre-Dame-de-Québec, Joseph Poncet, Jesuit, top of the left page, image 38 of 512. Parish register via FamilySearch.',
      evaluation: 'The Latin baptism entry names Louis Sédilot and Marie Grimault as her parents. Sébastien Le Grand and Marie Crevé, wife of Robert Caron, were her godparents. The entry describes Marie as recently born.',
      subjects: ['P533'], linkLabel: 'Open the baptism scan at FamilySearch'
    }, {
      id: 'S404', eventId: 'contract-1674-turcot-desrosiers', kind: 'notarial',
      title: 'Jacques Turcot and Anne Desrosiers’s 1674 marriage contract',
      date: '4 April 1674 · Champlain, Québec', type: 'Original notarial contract reviewed',
      url: 'https://numerique.banq.qc.ca/patrimoine/details/52327/4065129',
      locator: 'Guillaume de La Rue, notary. Bibliothèque et Archives nationales du Québec, Archives nationales à Trois-Rivières, 04T,CN401,S55, act 96, images 428–431 of 631. Both sets of parents are named on image 428.',
      evaluation: 'The contract names Jacques Turcot as the son of the late Jean Turcot and Françoise Capelle. It names Anne Desrosiers as the daughter of Antoine Desrosiers and his wife Anne du Hérisson. Both families are described as residing in Batiscan.',
      subjects: ['P534', 'P535'], linkLabel: 'Open the contract reel at BAnQ', accessed: '2026-12-13'
    }
  ];
  for (const record of originalRecords) {
    const { id, eventId, kind, title, date, type, url, locator, evaluation, subjects, linkLabel, accessed = '2026-12-12' } = record;
    const source = { id, title, type, url, locator, evaluation, accessed, local_files: '' };
    data.sources.push(source);
    sources.set(id, source);
    extension.linkedDocuments.push({ people: [...subjects], date, source: id, title, type, summary: evaluation + ' ' + locator, linkLabel });
    audit.events.push({
      event_id: eventId, kind, event_subjects: subjects, named_parents: [], named_other: [],
      candidate_people: [], files: [], note: evaluation, source: id, title
    });
  }

  const families = [
    {
      child: 'P74', sourceIds: ['S371'], parents: [
        { id: 'P133', link: 'R129', notes: 'The 1802 marriage names him as François Daoust, a farmer and Geneviève Daoust’s father. The family chart gives the variant François-Amable. His own birth date remains a compiled report.' },
        { id: 'P134', link: 'R130', notes: 'Geneviève Daoust’s 1802 marriage names Marie-Françoise Lauzon as her mother. Marie-Françoise’s own birth date remains a compiled report.' }
      ]
    }, {
      child: 'P206', sourceIds: ['S386'], parents: [
        { id: 'P387', link: 'R391', alias: 'Jacques Pré dit Richard', notes: 'The 1752 Leproust contract calls him Jacques Pré dit Richard, resident of Trois-Rivières, and identifies him as Marie-Josephte’s father. His own vital dates remain compiled reports.' },
        { id: 'P388', link: 'R392', alias: 'Louise Potier', notes: 'The 1752 Leproust contract names Louise Potier as the wife of Jacques Pré dit Richard and the mother of Marie-Josephte. Her own vital dates remain compiled reports.' }
      ]
    }, {
      child: 'P244', sourceIds: ['S374'], parents: [
        { id: 'P528', link: 'R543', name: 'Antoine Nus dit Laventure', notes: 'Named as Jeanne Nus’s father in her 1752 marriage at Notre-Dame de Montréal.' },
        { id: 'P529', link: 'R544', name: 'Anne Fourneau', notes: 'Named as Jeanne Nus’s mother in her 1752 marriage at Notre-Dame de Montréal.' }
      ]
    }, {
      child: 'P461', sourceIds: ['S375', 'S376'], parents: [
        { id: 'P530', link: 'R545', name: 'Jean Cousineau', alias: 'Jean Cousinot', notes: 'Named as Marie-Renée’s father in her 1725 marriage and marriage contract. He acts for himself and his wife in the contract.' },
        { id: 'P531', link: 'R546', name: 'Jeanne Besnard', notes: 'Named as Marie-Renée’s mother and Jean Cousineau’s wife in the bride’s 1725 marriage and marriage contract.' }
      ]
    }, {
      child: 'P455', sourceIds: ['S382'], parents: [
        { id: 'P532', link: 'R547', name: 'Julien Trottier', notes: 'Catherine’s 1685 marriage contract names her as the daughter of the late Julien Trottier. The contract also identifies Marie Sédilot as his former wife.' },
        { id: 'P533', link: 'R548', name: 'Marie Sédilot', alias: 'Marie Sédillot', notes: 'Named as Catherine Trottier’s mother in Catherine’s 1685 marriage contract. She was then Antoine Adhémar’s wife and had previously been married to Julien Trottier.' }
      ]
    }, {
      child: 'P386', sourceIds: ['S384'], parents: [
        { id: 'P534', link: 'R549', name: 'Jacques Turcot', alias: 'Jacques Turcotte', notes: 'The 1712 Batiscan marriage names him as Marie-Madeleine Turcot’s father and describes him as deceased by then.' },
        { id: 'P535', link: 'R550', name: 'Anne Desrosiers', notes: 'Named as Marie-Madeleine Turcot’s mother in both reviewed copies of the 1712 Batiscan marriage.' }
      ]
    }, {
      child: 'P532', sourceIds: ['S389', 'S388'], parents: [
        { id: 'P536', link: 'R551', name: 'Gilles Trottier', alias: 'Jules Trottier', notes: 'Both 1660 originals name him as Julien Trottier’s father and describe him as deceased. Compiled sources also use the given name Jules.' },
        { id: 'P537', link: 'R552', name: 'Catherine Loiseau', alias: 'Catherine Loyseau', notes: 'Both 1660 originals name her as Julien Trottier’s mother. The priest spells her surname Loyseau and describes her as deceased.' }
      ]
    }, {
      child: 'P533', sourceIds: ['S390', 'S389', 'S388'], parents: [
        { id: 'P538', link: 'R553', name: 'Louis Sédilot', notes: 'Marie’s 1644 baptism and both 1660 originals name him as her father. The marriage contract was signed at his house on the Côte Sainte-Geneviève.' },
        { id: 'P539', link: 'R554', name: 'Marie Grimoult', alias: 'Marie Grimault; Marie Grimout', notes: 'Marie’s 1644 baptism and both 1660 originals name her as her mother. The Latin baptism uses Grimault.' }
      ]
    }, {
      child: 'P534', sourceIds: ['S404'], parents: [
        { id: 'P540', link: 'R555', name: 'Jean Turcot', notes: 'Jacques’s 1674 marriage contract names Jean as his father and records that he was already deceased.' },
        { id: 'P541', link: 'R556', name: 'Françoise Capelle', alias: 'Françoise Capel', notes: 'Jacques’s 1674 marriage contract names Françoise Capelle as his mother. She was present.' }
      ]
    }, {
      child: 'P535', sourceIds: ['S404'], parents: [
        { id: 'P542', link: 'R557', name: 'Antoine Desrosiers', notes: 'Anne’s 1674 marriage contract names Antoine as her father. He was present.' },
        { id: 'P543', link: 'R558', name: 'Anne du Hérisson', notes: 'Anne Desrosiers’s 1674 marriage contract names Anne du Hérisson as her mother and Antoine Desrosiers’s wife. She was present.' }
      ]
    }
  ];

  const turcot = sources.get('S384');
  turcot.evaluation = turcot.evaluation.replace('Anne Desfossez', 'Anne Desrosiers');
  Object.assign(people.get('P386'), {
    notes: 'The 1712 Batiscan marriage names her as the daughter of the late Jacques Turcot and Anne Desrosiers (S384). The priest’s register and the civil copy agree on her mother’s surname. The 1724 Champlain baptism names her as Joseph-Jacques Rivard’s mother (S385). Her own birth and death dates remain compiled reports.'
  });
  people.get('P455').notes += ' Her 1685 contract names Julien Trottier and Marie Sédilot as her parents (S382).';
  people.get('P206').notes = 'The 1752 marriage contract with Joseph Rivard dit Lavigne calls her Marie-Josèphe Pré and names Jacques Pré dit Richard and Louise Potier as her parents (S386). Her son François’s 1779 marriage names her Marie-Josette Richard (S331). Her own exact dates remain compiled.';

  for (const { child, sourceIds, parents } of families) {
    const person = people.get(child);
    const source = sources.get(sourceIds[0]);
    person.source_ids = [...new Set([...sourceIds, ...person.source_ids])];
    for (const [index, parent] of parents.entries()) {
      const relationship = index === 0 ? 'father' : 'mother';
      let ancestor = people.get(parent.id);
      if (!ancestor) {
        ancestor = { id: parent.id, name: parent.name, branch: person.branch, birth_display: '', death_display: '',
          aliases: parent.alias || '', notes: parent.notes, source_ids: [], external_ids: [], added_in: 'spouse-parent-records-2026-12-12' };
        data.people.push(ancestor);
        people.set(ancestor.id, ancestor);
      } else {
        ancestor.notes = parent.notes;
        if (parent.alias) ancestor.aliases = [ancestor.aliases, parent.alias].filter(Boolean).join('; ');
      }
      ancestor.source_ids = [...new Set([...sourceIds, ...ancestor.source_ids])];
      let link = data.relationships.find(link => link.child_id === child && link.relationship === relationship);
      if (!link) {
        link = { id: parent.link, child_id: child, parent_id: parent.id, relationship, source_ids: [] };
        data.relationships.push(link);
      }
      link.source_ids = [...new Set([...sourceIds, ...link.source_ids])];
      link.evidence_status = source.type;
      link.locator = source.locator;
      link.caveat = parent.notes;
    }
    const parentIds = parents.map(parent => parent.id);
    for (const sourceId of sourceIds) {
      const event = audit.events.find(event => event.source === sourceId);
      event.named_parents = [...new Set([...event.named_parents, ...parentIds])];
      if (sourceId === 'S384') event.note = turcot.evaluation;
      for (const record of [...extension.records, ...extension.linkedDocuments].filter(record => record.source === sourceId)) {
        record.people = [...new Set([...record.people, ...parentIds])];
        if (sourceId === 'S384' && record.reading) record.reading = turcot.evaluation;
      }
    }
  }
  const julien = people.get('P532');
  julien.notes += ' His 1660 parish marriage identifies him as the son of Gilles Trottier and Catherine Loyseau of Igé, Perche (S389).';
  const marie = people.get('P533');
  marie.birth_display = 'Baptized 21 October 1644';
  marie.notes += ' Her Québec baptism and both 1660 marriage records name Louis Sédilot and Marie Grimoult as her parents (S388–S390). Her signature survives on her 1660 marriage contract.';
  people.get('P534').notes += ' His 1674 marriage contract names Jean Turcot and Françoise Capelle as his parents (S404).';
  people.get('P535').notes += ' Her 1674 marriage contract names Antoine Desrosiers and Anne du Hérisson as her parents (S404).';
  data.version = '2026-12-12-trottier-sedilot-records';
})();
