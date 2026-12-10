'use strict';
// Reconcile reviewed records with the current research queue. No private scans are bundled.
(() => {
  const data = window.FAMILY_RESEARCH;
  const sources = [
    {
      id: 'S341',
      title: 'Anna Marie Royer: her account of attending Youville, relayed by Darren',
      type: 'Family oral testimony',
      url: '',
      locator: 'Family information supplied by Darren Maltais, 10 December 2026.',
      local_files: '',
      evaluation: 'Darren reports that Anna Marie personally told him she attended Youville in St. Albert. He confirms that she went by Marie and tentatively recalls approximately 1923–1932. This records her own account as relayed by her grandson, not an original recording or a verbatim quotation from Anna Marie. The book describes eight years; exact admission and departure dates remain unverified. This testimony does not establish her parents, admission/funding category, treaty status or ancestry.',
      accessed: '2026-12-10'
    },
    {
      id: 'S342',
      title: 'Anna Royer, pupil: original 1931 St. Albert census, identity candidate',
      type: 'Original census reviewed; strong identity candidate; external reference',
      url: 'https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=85032075&ST=SCTB',
      locator: 'Library and Archives Canada, RG31, Census of Canada 1931, Alberta, district 219 Edmonton West, subdistrict 28 St. Albert Town, p.16, line 44, family 132; image e011751699; item 85032075.',
      local_files: '',
      evaluation: 'The reviewed original lists Anna Royer, female, single, age 12, pupil, born Alberta, with both parents born Quebec. Name, age, place and family testimony strongly support identification with Anna Marie, but the row does not name her parents or establish exact school admission/departure dates. Her own account of attendance is recorded separately in S341. Identity remains a strong candidate. The downloaded research copy is kept in the private research packet; no census image is bundled with this public reference.',
      accessed: '2026-12-10'
    },
    {
      id: 'S343',
      title: 'Mary Royer: original 1926 St. Albert census, unresolved identity candidate',
      type: 'Original census reviewed; unresolved identity candidate; external reference',
      url: 'https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=73058132&ST=SCTB',
      locator: 'Library and Archives Canada, RG31, Census of the Prairie Provinces 1926, Alberta, district 47 Edmonton West, subdistrict 21 St. Albert Town, p.13, line 37, family 124; reel T-27425; image e011260258; item 73058132. Sister Gosselin, superior, begins the continuing institutional household on p.12, line 33.',
      local_files: '',
      evaluation: 'The reviewed original lists Mary Royer, female, single, age 8, classified Orphan, born Alberta; both parents are recorded born Alberta. Mary may be an English rendering of Marie, but this is an inference, not an established alias. The age differs from the expected 7 at 1 June 1926 using the family-reported 5 November 1918 birth, and parental birthplaces conflict with the Quebec births documented for the family-identified parents. Identity remains unresolved. The Orphan label does not prove both parents were deceased. The row does not name her parents or establish ancestry or funding category. The downloaded research copy is kept private; no census image is bundled with this public reference.',
      accessed: '2026-12-10'
    }
  ];
  data.sources.push(...sources);
  const anna = data.people.find(person => person.id === 'P02');
  anna.source_ids.push('S341', 'S342', 'S343');
  anna.aliases += '; Marie (familiar name, family testimony)';
  anna.notes += ' Anna Marie personally told Darren that she attended Youville; he tentatively recalls approximately 1923–1932 and confirms that she went by Marie (S341). The 1931 Anna Royer pupil entry S342 is a strong corroborating identity candidate; 1926 Mary Royer S343 remains unresolved because of age and parental-birthplace conflicts. Neither row names her parents. Her direct parentage record and exact admission/departure dates remain outstanding.';
  Object.assign(window.ATLAS_EXTENSION.stories, {
    P02: {
      intro: 'The family history reports Anna Marie’s birth in Beaumont on 5 November 1918 and identifies her parents as Alphonse Royer and Marie-Louise Lessard. Her parents’ own baptisms are reviewed, but an original record directly naming Anna Marie with them is still needed.',
      more: 'Anna Marie personally told her grandson Darren that she attended Youville in St. Albert. He tentatively recalls approximately 1923–1932; the book describes eight years. Exact admission and departure dates remain unknown. The family history says she later lived with Achille and Zélia Royer and attended Charest School.',
      evidence: 'The 1931 census lists Anna Royer, 12, pupil: a strong corroborating identity candidate. A 1926 Mary Royer entry is unresolved: age 8 differs from expected 7, and both parents are recorded born Alberta, conflicting with the Quebec births of the family-identified parents. Mary is not adopted as a proved alias. Neither census row names her parents; the personal pupil file is still outstanding.',
      source: 'S01 · printed pp.470,485–486; S341 · family testimony; S342–S343 · census references',
      source_ids: ['S01', 'S341', 'S342', 'S343'],
      place: 'Beaumont, Alberta',
      marriage: 'Raymond St. Jacques · 1937',
      spouse: 'P01'
    }
  });
  for (const [year, source] of [[1931, 'S342'], [1926, 'S343']]) {
    window.ATLAS_RECORD_AUDIT.events.push({
      event_id: `census-${year}-anna-royer-candidate`,
      kind: 'census',
      event_subjects: [],
      named_parents: [],
      named_other: [],
      candidate_people: ['P02'],
      files: [],
      note: sources.find(item => item.id === source).evaluation,
      source,
      title: sources.find(item => item.id === source).title
    });
  }
  data.claims.push({
    id: 'C080', person_ids: ['P02'], field: 'school attendance and familiar name',
    value: 'Attended Youville, St. Albert; familiar name Marie; approximately 1923–1932, tentative recollection',
    source_ids: ['S341', 'S01'], status: 'Family testimony relaying Anna Marie’s own account',
    notes: 'No original recording is supplied. The book describes eight years. Exact admission/departure dates and direct parentage remain unverified.'
  });
  data.claims.push({
    id: 'C081', person_ids: ['P02'], field: '1931 census identification',
    value: 'Anna Royer, 12, pupil, St. Albert, p.16 line 44', source_ids: ['S342', 'S341'],
    status: 'Strong identity candidate', locator: sources[1].locator,
    notes: 'The original row is reviewed; identity remains a candidate. Parents are not named. No own-event or parent-link upgrade.'
  });
  data.claims.push({
    id: 'C082', person_ids: ['P02'], field: '1926 census identification',
    value: 'Mary Royer, 8, St. Albert, p.13 line 37', source_ids: ['S343', 'S341'],
    status: 'Unresolved identity candidate with conflicting details', locator: sources[2].locator,
    notes: 'Age and parental birthplaces conflict. Mary as Marie remains an inference; no own-event or parent-link upgrade.'
  });
  const censusTask = data.research_queue.find(task => task.id === 'Q11');
  Object.assign(censusTask, {
    record: 'Anna Marie’s childhood records and census identity',
    target: 'Review the 1931 Anna Royer and 1926 Mary Royer identifications against admission/placement records; continue the separate 1921 and Achille/Zélia household questions.',
    source_ids: [...new Set([...(censusTask.source_ids || []), 'S341', 'S342', 'S343'])],
    current_status: 'The earlier 1931 no-match status is superseded: Anna Royer, 12, pupil, is located at St. Albert as S342, a strong identity candidate. The 1926 Mary Royer entry S343 remains unresolved because of age and parental-birthplace conflicts. Attendance itself is supported by her own account relayed by Darren (S341). Neither census names her parents. Exact admission/departure dates and her personal pupil file remain outstanding. Alphonse’s separate 1926 household and the Zoria/recorded Zoé qualification remain unchanged.'
  });
  data.research_queue.push({
    id: 'Q-ANNA-PARENTS', priority: 'Highest', person_ids: ['P02', 'P07', 'P08'],
    record: 'A direct record naming Anna Marie with her parents',
    target: 'Seek a contemporary birth/baptism, family notice, or other direct family record naming Anna Marie with Alphonse Royer and Marie-Louise Lessard. Keep the paused full grandparent marriage-registration searches deferred.',
    source_ids: ['S01', 'S14', 'S05', 'S297'],
    current_status: 'Her parents’ own baptism originals are already reviewed. The direct Anna Marie-to-parent connection still rests on the family history and compiled account. School testimony and candidate census rows do not prove this link.'
  });
  const completed = {
    'Q-MAL1881': ['2026-12-03', []],
    Q04: ['2026-12-04', ['S297']], Q06: ['2026-12-03', ['S284', 'S285']],
    Q09: ['2026-12-03', []], Q10: ['2026-12-03', []],
    Q13: ['2026-12-03', ['S284']], Q15: ['2026-12-04', ['S288']],
    Q17: ['2026-12-04', ['S287']], Q031: ['2026-12-04', ['S292']],
    Q032: ['2026-12-03', ['S286']],
    'Q-LAV1821': ['2026-12-04', ['S292']], 'Q-LAV1826': ['2026-12-04', ['S293']]
  };
  for (const [id, [date, citations]] of Object.entries(completed)) {
    const task = data.research_queue.find(item => item.id === id);
    Object.assign(task, {
      priority: 'Completed', completed: date, status_reconciled: '2026-12-10',
      source_ids: [...new Set([...(task.source_ids || []), ...citations])]
    });
  }
  for (const id of ['Q01', 'Q02']) {
    const task = data.research_queue.find(item => item.id === id);
    Object.assign(task, {
      paused: true, priority: 'Deferred', status_reconciled: '2026-12-10',
      pause_reason: 'Darren previously paused the grandparents’ full marriage-registration searches. They remain unresolved and should not be reassigned automatically.'
    });
  }
  window.ATLAS_RECORD_AUDIT.audit_date = '2026-12-10';
  data.version = '2026-12-10-record-status';
  data.as_of = '2026-12-10';
})();
