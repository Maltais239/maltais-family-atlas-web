'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const sourceId = 'S428';
  const archiveRecord = 'https://recherche-collection-search.bac-lac.gc.ca/eng/Home/Record?app=census&IdNumber=';
  const fatherUrl = `${archiveRecord}62925711&ST=SCTB`;
  const householdUrl = `${archiveRecord}62925705&ST=SCTB`;
  const title = 'Edmond and François Vallée in the original 1921 census';
  const locator = 'Library and Archives Canada, RG31, 1921 Census, Alberta, Strathcona district 11, subdistrict 22, household 40, Black Mud, section 27, township 50, range 24, W4. Page 4, line 46, item 62925705, image e002864827. Page 5, line 2, item 62925711, image e002864828. Reel T-25761.';
  const reading = 'The schedule lists Edmond Valley as head with wife Eugénie and their family. A note continues the Valley household onto page 5, where François Valley, 87 and widowed, is explicitly listed as Father. It directly supports François Vallée as Edmond’s father. Edmond’s baptism and Angèle Arcand’s maternity remain separate research questions.';

  data.sources.push({
    id: sourceId,
    title,
    type: 'Original census reviewed; official archive images linked',
    url: fatherUrl,
    locator,
    local_files: '',
    evaluation: reading,
    accessed: '2026-12-14'
  });

  for (const id of ['P15', 'P33']) {
    const person = data.people.find(item => item.id === id);
    person.source_ids.push(sourceId);
    person.notes += ' The original 1921 Black Mud census explicitly records François Vallée as the father of household head Edmond Vallée (S428).';
  }

  const fatherLink = data.relationships.find(link => link.id === 'R029');
  fatherLink.source_ids = [sourceId, ...fatherLink.source_ids];
  fatherLink.evidence_status = 'Original census reviewed';
  fatherLink.locator = locator;
  fatherLink.caveat = 'The census spells the surname Valley. François appears as Father in the continuation of Edmond’s household.';

  window.ATLAS_EXTENSION.linkedDocuments.push({
    people: ['P15', 'P33'],
    source: sourceId,
    title,
    type: 'Original census · archive images',
    date: '1921 census · Black Mud, Alberta · pages 4–5',
    summary: reading,
    linkLabel: 'Open page 5 with François’s father entry',
    additionalUrl: householdUrl
  });

  window.ATLAS_RECORD_AUDIT.events.push({
    event_id: 'census-1921-vallee-household40',
    kind: 'census_reference',
    event_subjects: ['P15'],
    named_parents: ['P33'],
    named_other: [],
    candidate_people: [],
    files: [],
    note: reading,
    source: sourceId,
    title
  });

  data.version = '2026-12-14-vallee-census1921';
  data.as_of = '2026-12-14';
  window.ATLAS_RECORD_AUDIT.audit_date = '2026-12-14';
})();
