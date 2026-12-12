'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const source1906 = {
    id: 'S358',
    title: 'Albert and Nellie Lavigne in the 1906 census',
    type: 'Original census image visually reviewed',
    url: 'https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=819884&ST=SCTB',
    locator: 'Library and Archives Canada, RG31, 1906 Census of the Northwest Provinces, Alberta, Strathcona district 21, subdistrict 23, page 6, household 40, lines 32–36. Reel T-18362, image e001213761, item 819884.',
    local_files: '',
    evaluation: 'The original lists Albert Lavigne, head, 37, born Quebec, and his wife Nellie, 21, born in the United States, with 1895 entered as her immigration year. The next rows list a son Albert, a daughter Alberta, and an infant entered as Ellen, age four months. The infant’s age fits Amanda’s reported February 1906 birth, but the name differs. Ellen is not treated as a confirmed name for Amanda or as a new person. The page does not name Nellie’s parents or give a maiden surname.',
    accessed: '2026-12-11'
  };
  const source1911 = {
    id: 'S359',
    title: 'Albert, Nellie and Amanda Lavigne in the 1911 census',
    type: 'Original census image visually reviewed and compared with the archive index',
    url: 'https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=6520112&ST=SCTB',
    locator: 'Library and Archives Canada, RG31, 1911 Census of Canada, Alberta, Strathcona district 6, subdistrict 37, page 5, household 48. Reel T-20332, image e001933085. Albert item 6520112, Amanda item 6520116, wife indexed as Bellie in item 6520117.',
    local_files: '',
    evaluation: 'The original names Albert Lavigne, head, 42, and his wife Nellie. Their daughter Amanda is listed as five, born in Alberta in February 1906. The wife’s row gives November and a United States birthplace. The archive index transcribes her first name as Bellie and records age 25, a birth year of 1886, and immigration in 1895. The handwritten age and last digit of the birth year are indistinct. The index year conflicts with the 1884 birth year in the 1901 Nellie LeBlanc household, while the birth month and country agree. Neither parent nor a maiden surname appears on the wife’s row.',
    accessed: '2026-12-11'
  };
  data.sources.push(source1906, source1911);

  const people = {
    P04: ['The original 1911 census (S359) lists Amanda, age five and born in Alberta in February 1906, as a daughter in Albert and Nellie Lavigne’s household.', ['S359']],
    P11: ['The 1906 and 1911 census originals (S358–S359) list Albert as head and Nellie as wife. The 1911 census names Amanda as a daughter in their household.', ['S358', 'S359']],
    P12: ['The 1906 and 1911 originals (S358–S359) list Albert’s wife as Nellie. The 1911 November birth month and United States birthplace agree with the 1901 daughter Nellie LeBlanc (S12). The indexed birth years differ, and the two later records give no maiden surname. The identification with the 1901 child remains a strong candidate.', ['S358', 'S359']]
  };
  for (const [id, [note, sources]] of Object.entries(people)) {
    const person = data.people.find(item => item.id === id);
    person.notes += ' ' + note;
    person.source_ids.push(...sources);
  }

  for (const [source, subjects] of [[source1906, ['P11', 'P12']], [source1911, ['P11', 'P12', 'P04']]]) {
    window.ATLAS_RECORD_AUDIT.events.push({
      event_id: `census-lavigne-${source.id}`,
      kind: 'census_reference',
      event_subjects: subjects,
      named_parents: [],
      named_other: [],
      candidate_people: [],
      files: [],
      note: source.evaluation,
      source: source.id,
      title: source.title
    });
  }

  const task = data.research_queue.find(item => item.id === 'Q34');
  task.current_status += ' Original 1906 and 1911 returns (S358–S359) show Albert and Nellie married before the 1926 census. The 1911 record names Amanda and provides the same birth month and country as the 1901 daughter Nellie LeBlanc, with an indexed birth-year difference. The earlier identity and both parent links still need a connecting record.';
  task.source_ids = [...new Set([...(task.source_ids || []), 'S358', 'S359'])];
  data.version = '2026-12-11-lavigne-census';
  data.as_of = '2026-12-11';
})();
