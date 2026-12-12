'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const credit = 'Photograph by Darren Maltais, shared with permission.';
  const type = 'Grave marker photograph';
  const markers = [
    {
      id: 'S360',
      file: 'Albert-Lavigne-Grave-Marker.webp',
      people: ['P11', 'P12'],
      title: 'Albert Lavigne’s grave marker',
      date: 'Albert Lavigne · 1869–1959',
      reading: 'The marker names Albert Lavigne, 1869–1959, and calls him the husband of Hélène Le Blanc.',
      evaluation: 'The inscription gives the spelling Le Blanc for Albert’s wife. Albert’s baptism (S346) independently records his birth in 1869.'
    },
    {
      id: 'S361',
      file: 'Marguerite-Dubois-Grave-Marker.webp',
      people: ['P26', 'P25'],
      title: 'Marguerite Dubois’s grave marker',
      date: 'Died 23 October 1904',
      reading: 'Marguerite Dubois, wife of the late Uldoric Lavigne, died on 23 October 1904, aged 76 years and 8 months. Darren clarified the worn day digit.',
      evaluation: 'The 1852 marriage (S288) identifies the same couple, with the groom’s name written Uldaric. The marker records that he died before Marguerite.'
    },
    {
      id: 'S362',
      file: 'St-Jacques-Family-Grave-Marker.webp',
      people: ['P509', 'P06', 'P05'],
      title: 'Émile, Nellie and Joseph St. Jacques’s grave marker',
      date: 'Émile 1913–1934 · Nellie 1892–1952 · Joseph 1883–1969',
      reading: 'The shared St. Jacques memorial lists Émile (1913–1934), Nellie (1892–1952), and Joseph (1883–1969).',
      evaluation: 'Nellie’s birth year on the marker is 1892. The 1901 census (S10) gives 1891. Joseph’s 1883 birth year agrees with his baptism (S333).'
    },
    {
      id: 'S363',
      file: 'Thomas-Amanda-Maltais-Grave-Marker.webp',
      people: ['P03', 'P04'],
      title: 'Thomas and Amanda Maltais’s grave marker',
      date: 'Thomas E. 1899–1975 · Amanda H. 1906–1998',
      reading: 'The Maltais memorial lists Thomas E. (1899–1975) and Amanda H. (1906–1998).',
      evaluation: 'Thomas’s birth year agrees with his baptism (S03). The engraved death year, 1975, differs from the 1976 date also recorded in the atlas.'
    },
    {
      id: 'S364',
      file: 'Adelard-Alice-Maltais-Grave-Marker.webp',
      people: ['P09', 'P10'],
      title: 'Adélard and Alice Maltais’s grave marker',
      date: 'Adélard 1864–1934 · Alice 1875–1961',
      reading: 'The marker gives Adélard’s dates as 25 October 1864 and 21 December 1934, and Alice’s as 30 October 1875 and 27 November 1961.',
      evaluation: 'Adélard’s baptism (S284) says he was born on the morning of 26 October 1864. That is the working birth date in the atlas.'
    }
  ];

  for (const {id, file, people, title, date, reading, evaluation} of markers) {
    data.sources.push({
      id, title, type, url: '', locator: `${credit} ${date}`,
      local_files: `assets/${file}`, evaluation,
      accessed: '2026-12-11', rights: credit
    });
    window.ATLAS_EXTENSION.records.push({
      file, people, title, date, type, reading, source: id, citation: credit
    });
    for (const personId of people) {
      data.people.find(person => person.id === personId).source_ids.push(id);
    }
  }
})();
