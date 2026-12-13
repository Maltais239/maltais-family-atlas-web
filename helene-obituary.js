'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const audit = window.ATLAS_RECORD_AUDIT;
  const people = new Map(data.people.map(person => [person.id, person]));
  const sources = new Map(data.sources.map(source => [source.id, source]));
  const claims = new Map(data.claims.map(claim => [claim.id, claim]));
  const tasks = new Map(data.research_queue.map(task => [task.id, task]));
  const attach = (record, ids) => {
    record.source_ids = [...new Set([...(record.source_ids || []), ...ids])];
  };
  const type = 'Original newspaper page reviewed';
  const proquest = id => `https://www.proquest.com/hnpedmontonjournal/docview/${id}?accountid=46593`;
  const notices = [
    {
      id: 'S356', title: 'Hélène Lavigne’s obituary', date: '27 August 1979', page: 26, document: '3183918925',
      subjects: ['P12'], family: ['P04', 'P11', 'P478', 'P480', 'P483'],
      summary: 'Hélène died on 25 August 1979, aged 94. The notice names her late husband Albert, daughter Amanda Maltais, brother Arthur Le Blanc and sisters Elmire Mailhot, Alice Berube and Lillian Dansereau. She spent her later years at Youville Home in St. Albert, according to the Beaumont history.'
    }, {
      id: 'S391', title: 'Edmond Vallée’s obituary', date: '10 April 1944', page: 14, document: '3183057881',
      subjects: ['P15'], family: ['P06'],
      summary: 'Edmond died at home in Beaumont on 9 April 1944, aged 75. His daughter Mrs. N. St. Jacques and sons Arthur, Eric and Wilfred are among the relatives named. His funeral and burial were at St. Vital in Beaumont.'
    }, {
      id: 'S392', title: 'Nellie St. Jacques’s obituary', date: '31 December 1952', page: 18, document: '3183250414',
      subjects: ['P06'], family: ['P05', 'P01'],
      summary: 'Nellie died on 30 December 1952, aged 60. The notice names her husband Joseph and son Raymond. It distinguishes her brother Arthur Vallée and sisters Yvonne Mercier and Délia Fauquette from half-siblings Eric and Wilfred Vallée and Mrs. Paul Rehaume. The notice leaves the parents unnamed.'
    }, {
      id: 'S393', title: 'Joseph Albert Lavigne’s obituary', date: '29 January 1959', page: 28, document: '3183279845',
      subjects: ['P11'], family: ['P12', 'P04', 'P478', 'P480'],
      summary: 'The notice gives the name Joseph Albert Lavigne and reports his death on 28 January 1959, aged 89. The sons named are René, Aimé and Léon. His funeral and burial were at St. Vital in Beaumont.'
    }, {
      id: 'S394', title: 'Joseph St. Jacques’s obituary', date: '13 August 1969', page: 60, document: '3183280655',
      subjects: ['P05'], family: ['P01'],
      summary: 'Joseph died on 12 August 1969, aged 85. His surviving son Raymond, brother Domina and sisters Beatrice and Sister Irene are named. His funeral and burial were at St. Vital in Beaumont.'
    }, {
      id: 'S395', title: 'René Lavigne’s obituary', date: '15 May 1979', page: 54, document: '3183599383',
      subjects: ['P480'], family: ['P04', 'P12', 'P478'], parents: ['P12'],
      summary: 'René died on 13 May 1979, aged 76. The notice names his mother Hélène Lavigne and sisters Alberta, Amanda Maltais and Angeline Goudreau. René’s daughter Hélène Magnan is a separate family member named in the notice.'
    }, {
      id: 'S396', title: 'Wilfrid Vital LeBlanc’s obituary', date: '20 June 1978', page: 52, document: '3183748390',
      subjects: [], family: ['P12', 'P482', 'P483'],
      repeat: { date: '21 June 1978', page: 42, document: '3184122434' },
      summary: 'Wilfrid’s notice names siblings Nellie Lavigne, Elmire Mailhot, Amédée and Arthur, among others. The Journal printed the same notice on consecutive days.'
    }, {
      id: 'S397', title: 'Amédée Joseph LeBlanc’s obituary', date: '22 July 1978', page: 75, document: '3184211850',
      subjects: ['P482'], family: ['P12', 'P483'],
      summary: 'Amédée’s notice names Nellie Lavigne and Elmire Mailhot as sisters, Arthur as a surviving brother, and Philip, Wilfrid and Leda Goulet among his deceased siblings.'
    }, {
      id: 'S398', title: 'Elmire Mailhot’s obituary', date: '14 September 1985', page: 46, document: '3184341477',
      subjects: [], family: ['P12', 'P482', 'P483'],
      summary: 'Elmire’s notice names deceased sisters Helen Lavigne and Leda Goulet and brothers Arthur, Amédée, Philip and Wilfrid. It independently connects the Helen name to the same family named in Amédée’s notice.'
    }, {
      id: 'S399', title: 'Frank Couturier’s obituary', date: '13 February 1978', page: 52, document: '3183808799',
      subjects: [], family: [], context: ['P12'],
      summary: 'The notice names Ida Pruneau, Marie Kempe, Alice Berube, Lillian Dansereau and Wilfrid LeBlanc. Their names help document the extended family appearing in the later LeBlanc notices.'
    }, {
      id: 'S400', title: 'Marie Josephine Kempe’s obituary', date: '30 May 1979', page: 38, document: '3184111297',
      subjects: [], family: [], context: ['P12'],
      summary: 'Marie’s notice names Ida Pruneau, Alice Berube and Lillian Dansereau as sisters. Their names help document the extended family appearing in the later LeBlanc notices.'
    }
  ];

  for (const notice of notices) {
    const { id, title, date, page, document, subjects, family, parents = [], context = [], summary, repeat } = notice;
    const locator = `Edmonton Journal, ${date}, p. ${page}. ProQuest Historical Newspapers document ${document}.` +
      (repeat ? ` Reprinted ${repeat.date}, p. ${repeat.page}, document ${repeat.document}.` : '');
    const source = { id, title, type, url: proquest(document), locator, evaluation: summary, accessed: '2026-12-12', local_files: '' };
    if (repeat) source.alternate_urls = [proquest(repeat.document)];
    data.sources.push(source);
    sources.set(id, source);
    const relatedPeople = [...new Set([...subjects, ...family, ...context])];
    for (const personId of relatedPeople) attach(people.get(personId), [id]);
    window.ATLAS_EXTENSION.linkedDocuments.push({
      people: relatedPeople, date: `${date} · p. ${page}`, source: id, title, type,
      summary, linkLabel: 'Open newspaper page in ProQuest', ...(repeat ? { additionalUrl: proquest(repeat.document) } : {})
    });
    audit.events.push({
      event_id: `edmonton-journal-${document}`, kind: 'newspaper', event_subjects: subjects,
      named_parents: parents, named_other: family.filter(personId => !parents.includes(personId)),
      candidate_people: [], files: [], note: summary, source: id, title
    });
  }

  const identitySources = ['S12', 'S358', 'S359', 'S356', 'S396', 'S397', 'S398'];
  const identityEvidence = 'The 1901 Beaumont census lists Nellie as Frédéric LeBlanc’s daughter alongside Philip, Amédée, Arthur, Lydia and Elmire. Albert’s wife is Nellie in the 1906 and 1911 returns. Amédée names his sister Nellie Lavigne, Elmire calls her Helen Lavigne, and Hélène’s own notice names Elmire and Arthur in return.';
  const identityLimit = 'The 1901 and 1911 returns agree on a November birth in the United States. Their reported years differ, and the original birth or baptism has still to be found.';
  const motherLimit = 'The 1885 Chatham census puts Frederick, Amanda and Minnesota-born Nellie LeBlang together in one household. The schedule leaves relationships and Amanda’s maiden surname unstated. The Beaumont account identifies Amanda Gagnon as Hélène’s mother.';
  const helene = people.get('P12');
  attach(helene, identitySources);
  attach(people.get('P27'), identitySources);
  helene.aliases = 'Helene Leblanc; Nellie LeBlanc; Hélène Lavigne; Nellie Lavigne';
  helene.death_display = '25 August 1979, Edmonton Journal obituary';
  helene.notes = `${identityEvidence} ${identityLimit} Hélène’s obituary directly names her daughter Amanda Maltais. ${motherLimit}`;
  people.get('P04').notes += ' Her mother’s complete obituary names Amanda Maltais among her surviving children. René’s obituary names Hélène as his mother and Amanda as his sister (S356, S395).';
  people.get('P15').death_display = '9 April 1944, Edmonton Journal obituary';
  people.get('P11').death_display = '28 January 1959, Edmonton Journal obituary';
  people.get('P480').death_display = '13 May 1979, Edmonton Journal obituary';
  people.get('P482').death_display = '18 July 1978, Edmonton Journal obituary';

  const links = new Map(data.relationships.map(link => [link.id, link]));
  const updateLink = (id, sourceIds, locator, caveat, status) => {
    const link = links.get(id);
    attach(link, sourceIds);
    Object.assign(link, { locator, caveat });
    if (status) link.evidence_status = status;
  };
  updateLink('R008', ['S356', 'S395', 'S359'], sources.get('S356').locator,
    'The complete obituary directly names Amanda as Hélène’s daughter. René’s notice and the 1911 household corroborate the family.', 'Original obituary reviewed; family corroborated');
  updateLink('R023', identitySources, '1901 Beaumont census, p. 4, lines 22–28 (S12), with reciprocal 1978–1985 family notices (S356, S396–S398).',
    `${identityEvidence} ${identityLimit}`, 'Original census and newspaper notices reviewed; family corroborated');
  updateLink('R024', ['S355'], 'Beaumont history, printed pp. 386–387, and Minnesota state census, Chatham, household 40 (S355).', motherLimit);
  updateLink('R011', ['S391', 'S392', 'S350'], '1901 Beaumont census, p. 5, lines 31–39 (S10), with Edmond’s and Nellie’s obituaries.',
    'The census names Nellie as Edmond’s daughter. His obituary names Mrs. N. St. Jacques as his daughter, and the two published funeral notices identify her married household.', 'Original census and newspaper notices reviewed; family corroborated');
  updateLink('R012', ['S391', 'S392', 'S350'], 'Beaumont history, printed pp. 509–511, with Edmond’s and Nellie’s obituaries (S391–S392).',
    'Nellie’s obituary distinguishes full siblings from half-siblings. Her mother’s name comes from local history. A parent-naming record is still needed.');

  const census = sources.get('S12');
  census.locator = 'North-West Territories, Alberta district 202, Beaumont G, division 1, population schedule 1, p. 4, lines 22–28. Frédéric LeBlanc is recorded as a widower and Nellie is identified as his daughter.';
  census.evaluation = `${identityEvidence} ${identityLimit}`;
  const censusEvent = audit.events.find(event => event.source === 'S12');
  Object.assign(censusEvent, { event_subjects: ['P27', 'P12', 'P482', 'P483'], named_parents: ['P27'], candidate_people: [], note: census.evaluation });
  window.ATLAS_ADDITIONS.readings['Census-1901-Leblanc.jpg'] = census.evaluation;

  const finder = sources.get('S352');
  finder.title = 'Hélène Lavigne’s obituary index entry';
  finder.type = 'Library obituary index reviewed';
  finder.locator = 'Edmonton Public Library obituary index, Helen Lavigne, 27 August 1979. Complete page identified as S356.';
  finder.evaluation = 'The index supplies the publication date. The newspaper page supplies the family names and death date.';
  audit.events.find(event => event.source === 'S352').note = finder.evaluation;
  audit.events.find(event => event.source === 'S352').title = finder.title;
  Object.assign(claims.get('C089'), { person_ids: ['P12'], source_ids: ['S352', 'S356'], status: 'Index matched to complete newspaper page', notes: finder.evaluation });
  data.claims.push(
    { id: 'C092', person_ids: ['P04', 'P12'], field: 'mother-child connection', value: 'Amanda Lavigne Maltais is Hélène Lavigne’s daughter', source_ids: ['S356', 'S395', 'S359'], status: 'Original records reviewed', locator: sources.get('S356').locator, notes: links.get('R008').caveat },
    { id: 'C093', person_ids: ['P12'], field: 'death date and reported age', value: '25 August 1979, aged 94', source_ids: ['S356'], status: type, locator: sources.get('S356').locator, notes: 'The death was announced in the issue dated 27 August 1979.' },
    { id: 'C098', person_ids: ['P12', 'P27'], field: 'father-child connection and name variants', value: 'Hélène and Nellie Lavigne are the same daughter of Frédéric LeBlanc', source_ids: identitySources, status: 'Original census and newspaper notices reviewed', locator: links.get('R023').locator, notes: `${identityEvidence} ${identityLimit}` }
  );

  const story = window.ATLAS_ADDITIONS.stories.P12;
  story.intro = `Hélène LeBlanc, also called Nellie, married Albert Lavigne and was Amanda Lavigne Maltais’s mother. ${identityEvidence}`;
  story.more = `Her own obituary reports that she died on 25 August 1979, aged 94. ${motherLimit}`;
  story.source = 'Edmonton Journal (S356, S395–S398), Beaumont history (S01) and the 1901, 1906 and 1911 censuses (S12, S358–S359).';

  const finishTask = (id, record, current_status, target, priority, sourceIds) => {
    const task = tasks.get(id);
    Object.assign(task, { record, current_status, target, priority });
    attach(task, sourceIds);
  };
  finishTask('Q-HELENE-OBIT-1979', 'Complete Hélène Lavigne obituary reviewed', sources.get('S356').evaluation,
    'The complete page is available through its ProQuest citation.', 'Completed', ['S356']);
  finishTask('Q34', 'Albert’s baptism and Hélène’s father verified', `${identityEvidence} ${motherLimit}`,
    'Seek their reported 1902 marriage or a birth or baptism record naming Hélène’s parents.', 'High', identitySources);
  finishTask('Q-LEBLANC-MINNESOTA-1885', 'Test Hélène’s Minnesota birth and maternal connection', motherLimit,
    'Look for an original birth or baptism for Nellie or Hélène LeBlanc around November 1884. The family lived in Chatham, Wright County in 1885.', 'High', ['S355', ...identitySources]);
  tasks.get('Q-AMANDA-BIRTH-1906').current_status += ' The complete Hélène obituary and René’s notice corroborate Amanda’s mother (S356, S395).';
  tasks.get('Q-NEWS-ALBERTA').current_status += ' Twelve complete Edmonton Journal pages were reviewed and eleven distinct notices are linked (S356, S391–S400). Anna Marie’s 1 February 2011 notice requires the recent newspaper archive.';
  data.version = '2026-12-12-edmonton-journal-notices';
  data.as_of = '2026-12-12';
})();
