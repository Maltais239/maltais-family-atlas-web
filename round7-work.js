'use strict';
// Round 7 retrieval: finding aids remain separate from proved parentage.
(() => {
  const data = window.FAMILY_RESEARCH;
  const indexFile = '1923-Mary-Louise-Royer-Death-Index.jpg';
  const deathReading = 'The original provincial death index lists Royer, Mary Louise; place of death Beaumont; registration number 2646; year 1923. The name, place and year make this a strong candidate for Marie-Louise Lessard, wife of Alphonse Royer. The index does not state her maiden name, age, spouse, children, or exact death day. The reported 5 November date and her connection to Anna Marie are not proved by this entry. Obtain the full 1923 registration 2646 before adopting additional details.';
  const obituaryReading = 'Edmonton Public Library’s completed obituary-index search for Royer, 1955, returns David Alphonse, publication date 21 March 1955. This is a strong candidate corresponding to the separate 20 March 1955 death-index lead S269. The notice itself has not been read; its contents and any mention of Anna Marie remain unknown. The index date is publication, not death. Other Royer results in the same search are not automatically assigned to relatives.';
  data.sources.push(
    {
      id: 'S344', title: 'Mary Louise Royer, Beaumont: 1923 death-index candidate, registration 2646',
      type: 'Original provincial death index reviewed; strong identity candidate',
      url: 'https://www.provincialarchives.alberta.ca/sites/default/files/2018-11/deaths-ro-1877-1923.pdf#page=24',
      locator: 'Provincial Archives of Alberta, death index Ro (1877–1923), PDF page 24 of 24, right-hand column, Royer, Mary Louise, Beaumont, no.2646, 1923.',
      local_files: 'assets/' + indexFile, evaluation: deathReading, accessed: '2026-12-10'
    },
    {
      id: 'S345', title: 'David Alphonse Royer: EPL obituary-index entry, 21 March 1955',
      type: 'Library obituary index reviewed; newspaper notice not yet retrieved',
      url: 'https://www2.epl.ca/Obituaries/ObituariesResults.cfm?TheName=Royer&TheInitials=&TheYear=1955&TheYear2=1955&TheSort=Date&Search=Search',
      locator: 'Edmonton Public Library, Edmonton Journal obituary index, surname Royer, initial blank, from/to 1955, sorted by Date; David Alphonse, 1955 March 21.',
      local_files: '', evaluation: obituaryReading, accessed: '2026-12-10'
    }
  );
  const person = id => data.people.find(p => p.id === id);
  person('P08').source_ids.push('S344');
  person('P08').notes += ' Original death-index candidate S344 lists Mary Louise Royer, Beaumont, 1923, registration 2646. Name/place/year agree, but maiden name, spouse, children and exact date are absent; identity remains a strong candidate pending the full registration. This does not prove Anna Marie’s parentage.';
  person('P07').source_ids.push('S345');
  person('P07').notes += ' EPL’s obituary index S345 lists David Alphonse Royer, publication 21 March 1955. The newspaper notice itself is not yet read, so it supplies a precise retrieval date but no new family connection.';
  window.ATLAS_EXTENSION.records.push({
    title: 'Mary Louise Royer, Beaumont: 1923 death-index candidate',
    people: ['P08'], source: 'S344', file: indexFile,
    type: 'Original death index · identity candidate', date: '1923 · Beaumont · registration 2646',
    reading: deathReading,
    citation: 'Complete page 24 of the PAA Ro 1877–1923 death-index PDF. Right-hand column, Mary Louise Royer. This display is a JPEG rendering of the full scanned page; the complete source PDF is preserved in the research packet.'
  });
  window.ATLAS_RECORD_AUDIT.events.push(
    {event_id: 'index-death-1923-mary-louise-royer-candidate', kind: 'death_index', event_subjects: [], named_parents: [], named_other: [], candidate_people: ['P08'], files: [indexFile], note: deathReading, source: 'S344', title: 'Mary Louise Royer: 1923 death-index identity candidate'},
    {event_id: 'index-obituary-1955-david-alphonse-royer', kind: 'obituary_index', event_subjects: [], named_parents: [], named_other: [], candidate_people: ['P07'], files: [], note: obituaryReading, source: 'S345', title: 'David Alphonse Royer: obituary publication indexed 21 March 1955'}
  );
  data.claims.push(
    {id: 'C083', person_ids: ['P08'], field: 'death-index identification', value: 'Mary Louise Royer, Beaumont, 1923, registration 2646', source_ids: ['S344', 'S01'], status: 'Strong identity candidate; index only', notes: deathReading},
    {id: 'C084', person_ids: ['P07'], field: 'obituary retrieval locator', value: 'David Alphonse Royer, Edmonton Journal obituary indexed 21 March 1955', source_ids: ['S345', 'S269'], status: 'Index entry reviewed; notice unread', notes: obituaryReading}
  );
  const annaTask = data.research_queue.find(q => q.id === 'Q-ANNA-PARENTS');
  annaTask.source_ids.push('S344', 'S345');
  annaTask.current_status += ' Round 7 Work retrieved Mary Louise Royer’s Beaumont 1923 death-index candidate, registration 2646 (S344), and an EPL obituary-index entry for David Alphonse Royer dated 21 March 1955 (S345). Neither finding aid names Anna Marie. The full registration and newspaper notice remain retrieval targets.';
  const marriageSearch = 'Work visually checked the 1902 E sections in grooms La (PDF p.2), grooms Ri (p.1), brides Le (p.1) and brides La (p.2); no matching Albert Lavigne/Rivard and Hélène/Nellie LeBlanc/Lablanc entry was identified. Adjacent 1901 D and 1903 F sections on those pages were also checked; groom La D begins on p.1. This is a bounded index search, not proof of absence or proof of a different wedding year/place. Full parish/civil marriage remains unresolved.';
  for (const id of ['Q05', 'Q34']) data.research_queue.find(q => q.id === id).current_status += ' ' + marriageSearch;
  data.research_queue.find(q => q.id === 'Q34').current_status += ' The separate Saint-Calixte-de-Plessisville Index 1840–1876 / BMS 1840–1856 volume label and viewer identifier 3QSQ-G99Q-3LZC were reached after approved human-verification checks. The image viewer requires a fresh FamilySearch sign-in; its index pages are not yet read.';
  const newsTask = data.research_queue.find(q => q.id === 'Q-NEWS-ALBERTA');
  newsTask.source_ids = [...new Set([...(newsTask.source_ids || []), 'S345'])];
  newsTask.current_status += ' EPL’s actual surname/year form search now locates David Alphonse Royer, publication 21 March 1955 (S345); the notice is still unread and the licensed image route requires a library card. All 22 Internet Archive Morning bulletin issue OCR texts returned for 5–30 November 1923 were searched for Royer, Lessard and Beaumont without a matching family notice. The 10 November Royer hit concerns a musical programme; Lessard hits concern Albertine Lessard, and several substring hits are destroyer. This was an OCR search, not a page-by-page visual review; unrecognized names and a missed notice remain possible.';
  data.version = '2026-12-10-round7-work';
})();
