'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const audit = window.ATLAS_RECORD_AUDIT;
  const people = new Map(data.people.map(person => [person.id, person]));
  const sources = new Map(data.sources.map(source => [source.id, source]));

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
  data.version = '2026-12-12-spouse-parent-records';
})();
