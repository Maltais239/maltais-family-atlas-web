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
    }, {
      id: 'S412', eventId: 'marriage-1869-lessard-pare', kind: 'marriage',
      title: 'David Lessard and Marie-Henriette Paré’s 1869 marriage',
      date: '27 July 1869 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-SJZ7?i=176',
      locator: 'Saint-Joachim parish register, 1857–1876, marriage M.3, FamilySearch film 005470759, image 177 of 293, lower right. The entry continues on image 178 (S413).',
      evaluation: 'David Lessart, an adult farmer of Saint-Joachim, was the son of the late François Lessart and Angélique Filion. Marie-Henriette Paré, also an adult of Saint-Joachim, was the daughter of Joseph Paré and Désaline Poulin. The witnesses included Roger Lessart, the groom’s brother, and Joseph Paré, the bride’s father. The priest records a dispensation for consanguinity in the second to third degree. The 1813 and 1821 marriages (S422 and S414) show that David’s father François and Henriette’s maternal grandmother Marie-Josephte Lessard had the same parents. That makes David and Henriette first cousins once removed.',
      subjects: ['P19', 'P20'], linkLabel: 'Open image 177 at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S414', eventId: 'marriage-1821-lessard-filion', kind: 'marriage',
      title: 'François Lessard and Marie-Angélique Filion’s 1821 marriage',
      date: '8 September 1821 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L99Q-SSZG?i=135',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 136 of 610, bottom left and top right.',
      evaluation: 'François Lessar, a farmer, was the adult son of François Lessar and Marie-Josephte Paré. Marie-Angélique Fillion was the adult daughter of Pierre Fillion, a farmer, and Marie Lessar. Both fathers witnessed the marriage. Angélique’s baptism calls her mother Geneviève Lessart (S417), and the burial of Pierre’s wife calls her Marie Lessard (S418).',
      subjects: ['P41', 'P42'], linkLabel: 'Open the 1821 register spread at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S415', eventId: 'marriage-1840-pare-poulin', kind: 'marriage',
      title: 'Joseph Paré and Désaline Poulin’s 1840 marriage',
      date: '17 November 1840 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-SSBS?i=362',
      locator: 'Saint-Joachim parish register, 1796–1857, marriage M.11, FamilySearch film 005470758, image 363 of 610, left page.',
      evaluation: 'Joseph Paré was the adult son of Joseph Paré, a day labourer, and Suzanne Simard. Désaline Poulin dite Laflèche was the adult daughter of Louis Poulin dit Laflèche, a militia captain, and Josephte Lessard. Both fathers witnessed the marriage. Désaline’s signature is visible at the foot of the act.',
      subjects: ['P43', 'P44'], linkLabel: 'Open the signed 1840 marriage at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S416', eventId: 'marriage-1798-filion-lessard', kind: 'marriage',
      title: 'Pierre Filion and Geneviève Lessard’s 1798 marriage',
      date: '25 September 1798 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-S3RP?i=18',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 19 of 610, second entry on the left.',
      evaluation: 'Pierre Filion was the adult son of Antoine Filion and Victoire Girard. Geneviève Lessart was the adult daughter of Antoine Lessart and a woman the priest names Marie-Josèphe Gagnon. Geneviève’s 1777 baptism names her mother as Marie-Angélique Gagnon (S427).',
      subjects: ['P97', 'P98'], linkLabel: 'Open the 1798 marriage at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S417', eventId: 'baptism-1799-angelique-filion', kind: 'birth',
      title: 'Marie-Angélique Filion’s 1799 baptism',
      date: '13 August 1799 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-S3JK?i=23',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 24 of 610, third entry on the right.',
      evaluation: 'Marie-Angélique was born and baptized on 13 August 1799. The priest names Pierre Filion and Geneviève Lessart as her parents. The godfather, Antoine Filion, was her grandfather. The godmother, Catherine Gagnon, wife of Louis Poulin, was her great-aunt.',
      subjects: ['P42'], linkLabel: 'Open the 1799 baptism at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S418', eventId: 'burial-1839-marie-genevieve-lessard', kind: 'death',
      title: 'Marie Lessard, wife of Pierre Filion, buried in 1839',
      date: '7 August 1839 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-S3SX?i=349',
      locator: 'Saint-Joachim parish register, 1796–1857, burial S.8, FamilySearch film 005470758, image 350 of 610, left page.',
      evaluation: 'Marie Lessard, wife of Pierre Filion, died on 6 August and was buried the next day. The priest estimated her age at 56. The 1798 marriage and 1799 baptism of their daughter use Geneviève Lessart, while the daughter’s 1821 marriage and this burial use Marie Lessard.',
      subjects: ['P98'], linkLabel: 'Open the 1839 burial at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S421', eventId: 'burial-1833-antoine-lessard', kind: 'death',
      title: 'Antoine Lessard’s 1833 burial',
      date: '14 June 1833 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-S39G?i=264',
      locator: 'Saint-Joachim parish register, 1796–1857, burial S.9, FamilySearch film 005470758, image 265 of 610, right page.',
      evaluation: 'Antoine Lessard, a farmer of Saint-Joachim, was buried on 14 June. He died the preceding day and was recorded as 80 years old. The priest calls him the widower of Marie-Anne Gagnon.',
      subjects: ['P177'], linkLabel: 'Open Antoine’s 1833 burial at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S422', eventId: 'marriage-1813-poulin-lessard', kind: 'marriage',
      title: 'Louis Poulin and Marie-Josephte Lessard’s 1813 marriage',
      date: '16 February 1813 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-S3V5?i=94',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 95 of 610, second entry on the left.',
      evaluation: 'Louis Poulin, a farmer of Saint-Joachim, was the adult son of Louis Poulin and Catherine Gagnon. Marie-Josephte Lessar was the adult daughter of François Lessar, a farmer, and Marie-Josephte Paré. Both fathers witnessed the marriage. The same parents are named for Marie-Josephte’s brother François in his 1821 marriage (S414).',
      subjects: ['P101', 'P102'], linkLabel: 'Open the 1813 marriage at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S423', eventId: 'burial-1812-antoine-filion', kind: 'death',
      title: 'Antoine Filion’s 1812 burial',
      date: '7 October 1812 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-S36C?i=93',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 94 of 610, left page.',
      evaluation: 'Antoine Fillion, husband of Victoire Girard, was buried on 7 October. He died two days earlier near Cap Tourmente. The priest estimated his age at 57, which differs from the age implied by his compiled birth date.',
      subjects: ['P175'], linkLabel: 'Open Antoine Filion’s burial at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S424', eventId: 'burial-1856-francois-lessard', kind: 'death',
      title: 'François Lessard’s 1856 burial',
      date: '30 April 1856 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QSQ-G99Q-SSHP?i=570',
      locator: 'Saint-Joachim parish register, 1796–1857, burial S.6, FamilySearch film 005470758, image 571 of 610, upper left.',
      evaluation: 'François Lessard, a farmer and Angélique Filion’s husband, was buried on 30 April. The priest says he died two days earlier.',
      subjects: ['P41'], linkLabel: 'Open François Lessard’s burial at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S425', eventId: 'burial-1856-joseph-pare', kind: 'death',
      title: 'Joseph Paré’s 1856 burial',
      date: '16 June 1856 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-SS97?i=571',
      locator: 'Saint-Joachim parish register, 1796–1857, burial S.10, FamilySearch film 005470758, image 572 of 610, right page.',
      evaluation: 'Joseph Paré, husband of Suzanne Simard, died in the parish on 15 June and was buried on 16 June. His reported age was 70.',
      subjects: ['P99'], linkLabel: 'Open Joseph Paré’s burial at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S426', eventId: 'marriage-1812-pare-simard', kind: 'marriage',
      title: 'Joseph Paré and Marie-Suzanne Simard’s 1812 marriage',
      date: '26 August 1812 · Sainte-Anne-de-Beaupré, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-STDG?i=299',
      locator: 'Sainte-Anne-de-Beaupré parish register, 1786–1844, FamilySearch film 005470651, image 300 of 645, lower left.',
      evaluation: 'Joseph Paré was the adult son of Charles Paré and Monique Gagnon of Saint-Ferréol. Marie-Suzanne Simar was the adult daughter of the late Augustin Simard, a farmer, and Marie-Thérèse Paré of Sainte-Anne-de-Beaupré. The groom’s father and the bride’s uncle Joseph Simard witnessed the marriage. The act records a dispensation for consanguinity in the third to fourth degree.',
      subjects: ['P99', 'P100'], linkLabel: 'Open the 1812 marriage at FamilySearch', accessed: '2026-12-13'
    }, {
      id: 'S427', eventId: 'baptism-1777-genevieve-lessard', kind: 'birth',
      title: 'Marie-Geneviève Lessard’s 1777 baptism',
      date: '27 October 1777 · Saint-Joachim, Montmorency, Québec', type: parish,
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-3Z35?i=170',
      locator: 'Saint-Joachim parish register, 1725–1795, baptism B.17, p. 331, FamilySearch film 005470948, image 171 of 292, lower right. The entry continues on p. 332.',
      evaluation: 'Marie-Geneviève was born on 26 October and baptized conditionally the following day after an emergency baptism at home. The priest names her parents as Antoine Lessart and Marie-Angélique Gagnon. The 1798 marriage uses Marie-Josèphe Gagnon for her mother (S416).',
      subjects: ['P98'], linkLabel: 'Open the 1777 baptism at FamilySearch', accessed: '2026-12-13'
    }
  ];
  const solersImage = page => 'https://archives-en-ligne.seine-et-marne.fr/mdr/index.php/docnumserv/getImageVisualiseur/DEC/VEC/@@s_z@solers@5mi@frad077_5mi0533@frad077_5mi0533_' + page + '.jpg/N/T17/90/187145/Y';
  const saintBenoitCopy = 'Parish register transcript · supporting evidence';
  const supportingRecords = [
    {
      id: 'S405', title: 'Abraham Labrosse and Adélaïde Sabourin’s 1844 marriage transcript',
      date: '14 October 1844 · Saint-Benoît, Deux-Montagnes', type: saintBenoitCopy,
      url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c2908/816',
      locator: 'Library and Archives Canada, MG8-G28, volume 12, C-2908, typescript p. 4310, image 816, second entry.',
      evaluation: 'The parent clauses name Amable Labrosse dit Raymond and Josephte Fortier for Abraham, and Amable Sabourin and the late Madeleine Sauvé dit Laplante for Adélaïde. The witness list also calls Charles Fortier the bride’s father, which conflicts with the parent clause. Compare the original register and the two baptism transcripts.',
      subjects: ['P31', 'P32', 'P77', 'P78', 'P79', 'P80'], linkLabel: 'Open the filmed marriage transcript'
    }, {
      id: 'S406', title: 'Abraham Labrosse’s 1824 baptism transcript',
      date: '31 March 1824 · Saint-Benoît, Deux-Montagnes', type: saintBenoitCopy,
      url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c2907/146',
      locator: 'Library and Archives Canada, MG8-G28, volume 6, C-2907, typescript p. 2266, image 146.',
      evaluation: 'The transcript names Amable Labrosse and Josephte Fortier as Abraham’s parents and Josephte Massy as a grandmother. It says Abraham was born the previous day, suggesting 30 March rather than the compiled birth date of 31 March.',
      subjects: ['P31', 'P77', 'P78'], linkLabel: 'Open the filmed baptism transcript'
    }, {
      id: 'S407', title: 'Adélaïde Sabourin’s 1825 baptism transcript',
      date: '20 February 1825 · Saint-Benoît, Deux-Montagnes', type: saintBenoitCopy,
      url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c2907/289',
      locator: 'Library and Archives Canada, MG8-G28, volume 7, C-2907, typescript p. 2404, image 289.',
      evaluation: 'The transcript states that Adélaïde was born two days earlier. It names Amable Sabourin and Marie Sauvé as her parents and Euphrosine Sabourin as her sister and godmother. In the 1844 marriage transcript, her mother is called Madeleine Sauvé dit Laplante. Compare the original spellings before resolving the name variant.',
      subjects: ['P32', 'P79', 'P80'], linkLabel: 'Open the filmed baptism transcript'
    }, {
      id: 'S408', title: 'Jean Cousineau and Jeanne Besnard’s 1690 marriage transcript',
      date: '2 January 1690 · Notre-Dame de Montréal', type: 'Parish register transcript · supporting evidence',
      url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c2901/658',
      locator: 'Library and Archives Canada, MG8-G19, volume 5, C-2901, handwritten copy p. 229, image 658.',
      evaluation: 'This later copy names Guy Cousineau and Marie Pepuchon for Jean, and the late Mathurin Besnard and Marguerite Viarde for Jeanne. The 1689 marriage contract and contemporary parish record remain the priority for checking those links.',
      subjects: ['P530', 'P531'], linkLabel: 'Open the filmed marriage transcript'
    }, {
      id: 'S409', title: 'Marguerite Viard’s 1653 baptism in Solers',
      date: '7 April 1653 · Solers, Seine-et-Marne, France', type: 'Parish manuscript · related research',
      url: solersImage('032'),
      locator: 'Archives départementales de Seine-et-Marne, Solers parish register, 5MI533, image 32 of 121, lower right.',
      evaluation: 'The original baptism names the late Pierre Viard and Crespine Le Conte. The link to Jeanne Besnard’s mother in Québec remains under review.',
      subjects: ['P531'], linkLabel: 'Open the baptism scan at the archive'
    }, {
      id: 'S410', title: 'Pierre Viard and Crespine Le Conte’s 1643 marriage in Solers',
      date: '23 November 1643 · Solers, Seine-et-Marne, France', type: 'Parish manuscript · related research',
      url: solersImage('068'),
      locator: 'Archives départementales de Seine-et-Marne, Solers parish register, 5MI533, image 68 of 121, left page.',
      evaluation: 'The original marriage names Pierre Viar and Crespine Le Conte, both of the parish. This independently supports the reading of Crespine’s name on the 1653 baptism.',
      subjects: ['P531'], linkLabel: 'Open the marriage scan at the archive'
    }, {
      id: 'S411', title: '1831 burial transcript for Catherine Sauvé, wife of Amable Sabourin',
      date: '21 September 1831 · Saint-Benoît, Deux-Montagnes', type: saintBenoitCopy,
      url: 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c2907/1078',
      locator: 'Library and Archives Canada, MG8-G28, C-2907, typescript p. 3180, image 1078.',
      evaluation: 'The buried woman is named Catherine Sauvé, the wife of farmer Amable Sabourin. She died two days earlier, aged 50. The shared spouse, surname and parish support the identification with Madeleine Sauvé. The burial, baptism and marriage transcripts give different first names, and the original records need comparison.',
      subjects: ['P79', 'P80'], linkLabel: 'Open the filmed burial transcript'
    }, {
      id: 'S413', title: 'David Lessard and Marie-Henriette Paré’s marriage, continued',
      date: '27 July 1869 · Saint-Joachim, Montmorency, Québec', type: 'Parish register · continuation',
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-SJHS?i=177',
      locator: 'Saint-Joachim parish register, 1857–1876, marriage M.3, FamilySearch film 005470759, image 178 of 293, top left.',
      evaluation: 'The continuation finishes the witness and signature clause. Both sets of parents appear on the preceding image (S412).',
      subjects: ['P19', 'P20'], linkLabel: 'Open image 178 at FamilySearch'
    }, {
      id: 'S419', title: 'Marie-Louise Lessard’s 1809 marriage names Marie Gagnon',
      date: '14 November 1809 · Saint-Joachim, Montmorency, Québec', type: 'Parish register · supporting evidence',
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L99Q-S3M4?i=83',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 84 of 610, bottom left and top right.',
      evaluation: 'Marie-Louise Lessart married Jean Bolduc. Her parents are named as Antoine Lessart, a farmer, and Marie Gagnon. Pierre Filion is named as her brother-in-law. This places the Filion and Lessard households together independently of Geneviève’s 1798 marriage.',
      subjects: ['P97', 'P98', 'P177', 'P178'], linkLabel: 'Open the 1809 marriage at FamilySearch'
    }, {
      id: 'S420', title: 'Marie Gagnon, wife of Antoine Lessard, buried in 1810',
      date: '6 February 1810 · Saint-Joachim, Montmorency, Québec', type: 'Parish register · supporting evidence',
      url: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-S36V?i=84',
      locator: 'Saint-Joachim parish register, 1796–1857, FamilySearch film 005470758, image 85 of 610, second entry on the left.',
      evaluation: 'The priest calls her Marie Gagnon, wife of Saint-Joachim farmer Antoine Lessart, and estimates her age at 62. He first says she died the previous day, then explicitly corrects the death date to 4 February. The burial was on 6 February.',
      subjects: ['P177', 'P178'], linkLabel: 'Open Marie Gagnon’s 1810 burial at FamilySearch'
    }
  ];
  for (const record of [...originalRecords, ...supportingRecords]) {
    const { id, eventId, kind, title, date, type, url, locator, evaluation, subjects, linkLabel, accessed = kind ? '2026-12-12' : '2026-12-13' } = record;
    const source = { id, title, type, url, locator, evaluation, accessed, local_files: '' };
    data.sources.push(source);
    sources.set(id, source);
    extension.linkedDocuments.push({ people: [...subjects], date, source: id, title, type, summary: evaluation + ' ' + locator, linkLabel });
    if (kind) {
      audit.events.push({
        event_id: eventId, kind, event_subjects: subjects, named_parents: [], named_other: [],
        candidate_people: [], files: [], note: evaluation, source: id, title
      });
    }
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
    }, {
      child: 'P19', sourceIds: ['S412'], parents: [
        { id: 'P41', link: 'R037', notes: 'David’s 1869 Saint-Joachim marriage names his father as the late François Lessart.' },
        { id: 'P42', link: 'R038', notes: 'David’s 1869 Saint-Joachim marriage names his mother as Angélique Filion.' }
      ]
    }, {
      child: 'P20', sourceIds: ['S412'], parents: [
        { id: 'P43', link: 'R039', notes: 'Henriette’s 1869 Saint-Joachim marriage names Joseph Paré as her father and lists him as a witness.' },
        { id: 'P44', link: 'R040', notes: 'Henriette’s 1869 Saint-Joachim marriage names her mother as Désaline Poulin.' }
      ]
    }, {
      child: 'P41', sourceIds: ['S414'], parents: [
        { id: 'P95', link: 'R091', alias: 'François Lessard', notes: 'Identified as the groom’s father and a witness in the 1821 marriage. The priest gives his name as François Lessar.' },
        { id: 'P96', link: 'R092', notes: 'Named as François Lessard’s mother in his 1821 marriage.' }
      ]
    }, {
      child: 'P42', sourceIds: ['S417', 'S414'], parents: [
        { id: 'P97', link: 'R093', notes: 'Named as Marie-Angélique Filion’s father in her 1799 baptism and 1821 marriage. He witnessed the marriage.' },
        { id: 'P98', link: 'R094', alias: 'Marie Lessard', notes: 'Named as Geneviève Lessart in her 1798 marriage and Angélique’s 1799 baptism, and as Marie Lessard in Angélique’s 1821 marriage and the 1839 burial of Pierre Filion’s wife.' }
      ]
    }, {
      child: 'P43', sourceIds: ['S415'], parents: [
        { id: 'P99', link: 'R095', notes: 'Named as Joseph Paré’s father in the 1840 marriage. He was a day labourer and attended as a witness.' },
        { id: 'P100', link: 'R096', notes: 'Named as Joseph Paré’s mother in his 1840 marriage.' }
      ]
    }, {
      child: 'P44', sourceIds: ['S415'], parents: [
        { id: 'P101', link: 'R097', alias: 'Louis Poulin dit Laflèche', notes: 'Named as Désaline Poulin’s father in her 1840 marriage. He was a militia captain and attended as a witness.' },
        { id: 'P102', link: 'R098', notes: 'Named as Josephte Lessard, mother of Désaline Poulin, in the 1840 marriage.' }
      ]
    }, {
      child: 'P97', sourceIds: ['S416'], parents: [
        { id: 'P175', link: 'R171', notes: 'Named as Pierre Filion’s father in the 1798 marriage and as grandfather in Angélique’s 1799 baptism.' },
        { id: 'P176', link: 'R172', notes: 'Named as Victoire Girard, Pierre Filion’s mother, in the 1798 marriage.' }
      ]
    }, {
      child: 'P98', sourceIds: ['S416'], parents: [
        { id: 'P177', link: 'R173', notes: 'Named as Geneviève Lessart’s father and a witness in the 1798 marriage.' }
      ]
    }, {
      child: 'P98', sourceIds: ['S427'], parents: [
        { id: 'P177', link: 'R173', notes: 'Named as Marie-Geneviève’s father in her 1777 baptism and as her father and a witness in her 1798 marriage.' },
        { id: 'P178', link: 'R174', notes: 'Named as Marie-Angélique Gagnon, Marie-Geneviève Lessard’s mother, in the 1777 baptism.' }
      ]
    }, {
      child: 'P99', sourceIds: ['S426'], parents: [
        { id: 'P179', link: 'R175', notes: 'Named as Joseph Paré’s father in his 1812 marriage. He attended as a witness.' },
        { id: 'P180', link: 'R176', notes: 'Named as Joseph Paré’s mother in his 1812 marriage.' }
      ]
    }, {
      child: 'P100', sourceIds: ['S426'], parents: [
        { id: 'P181', link: 'R177', notes: 'Named as the bride’s father in the 1812 marriage. He was a farmer and died before the marriage.' },
        { id: 'P182', link: 'R178', alias: 'Marie-Thérèse Paré', notes: 'Named as Marie-Thérèse Paré, the bride’s mother, in the 1812 marriage.' }
      ]
    }, {
      child: 'P101', sourceIds: ['S422'], parents: [
        { id: 'P183', link: 'R179', notes: 'Named as the groom’s father in the 1813 marriage. He was present as a witness.' },
        { id: 'P184', link: 'R180', notes: 'Named as Louis Poulin’s mother in his 1813 marriage.' }
      ]
    }, {
      child: 'P102', sourceIds: ['S422'], parents: [
        { id: 'P95', link: 'R181', notes: 'The 1813 and 1821 marriages name François Lessar as the father of both Marie-Josephte Lessard and François Lessard. The atlas retains the compiled François-Xavier name and the register’s François variant.' },
        { id: 'P96', link: 'R182', notes: 'The 1813 and 1821 marriages name Marie-Josephte Paré as the mother of both Marie-Josephte Lessard and François Lessard.' }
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
  people.get('P19').notes += ' His 1869 Saint-Joachim marriage names François Lessart and Angélique Filion as his parents (S412).';
  people.get('P20').notes += ' Her 1869 Saint-Joachim marriage names Joseph Paré and Désaline Poulin as her parents (S412).';
  people.get('P44').aliases = [people.get('P44').aliases, 'Désaline Poulin dite Laflèche'].filter(Boolean).join('; ');
  people.get('P44').notes += ' Désaline signed her 1840 marriage register (S415).';
  const genevieve = people.get('P98');
  genevieve.birth_display = '26 October 1777';
  genevieve.aliases = [genevieve.aliases, 'Marie-Geneviève Lessart'].filter(Boolean).join('; ');
  genevieve.notes += ' Baptized Marie-Geneviève on 27 October 1777, the day after her birth (S427).';
  genevieve.source_ids.push('S418');
  const suzanne = people.get('P100');
  suzanne.aliases = [suzanne.aliases, 'Marie-Suzanne Simard'].filter(Boolean).join('; ');
  for (const [personId, sourceId, death] of [
    ['P175', 'S423', '5 October 1812 · near Cap Tourmente'],
    ['P41', 'S424', '28 April 1856'],
    ['P99', 'S425', '15 June 1856']
  ]) {
    const person = people.get(personId);
    person.death_display = death;
    person.source_ids.push(sourceId);
  }
  const antoineLessard = people.get('P177');
  antoineLessard.death_display = '13 June 1833';
  antoineLessard.notes += ' His burial took place on 14 June 1833 at Saint-Joachim, where the priest called him a widower of Marie-Anne Gagnon (S421).';
  antoineLessard.source_ids.push('S421');
  people.get('P178').notes += ' The 1809 marriage of Marie-Louise Lessard and the 1810 burial of Antoine Lessard’s wife both use Marie Gagnon. The burial act corrects her death date to 4 February. Antoine’s 1833 burial calls his wife Marie-Anne Gagnon.';
  people.get('P178').source_ids.push('S421');
  const gagnonLink = data.relationships.find(link => link.id === 'R174');
  gagnonLink.source_ids = [...new Set([...gagnonLink.source_ids, 'S416', 'S419', 'S420', 'S421'])];
  gagnonLink.caveat += ' The 1798 marriage uses Marie-Josèphe Gagnon. Records for Antoine Lessard’s wife use Marie Gagnon in 1809 and 1810 and Marie-Anne Gagnon in 1833.';
  for (const { id, subjects } of supportingRecords) {
    for (const personId of subjects) people.get(personId).source_ids.push(id);
  }
  const transcriptLinks = [
    { id: 'R073', baptism: 'S406', note: 'Amable Labrosse is named in Abraham’s baptism and marriage transcripts.' },
    { id: 'R074', baptism: 'S406', note: 'Josephte Fortier is named in Abraham’s baptism and marriage transcripts.' },
    { id: 'R075', baptism: 'S407', note: 'Amable Sabourin is named in both parent clauses. The 1844 witness list gives a conflicting description of Charles Fortier.' },
    { id: 'R076', baptism: 'S407', additionalSources: ['S411'], note: 'Adélaïde’s baptism transcript gives Marie Sauvé. Her marriage transcript gives the late Madeleine Sauvé dit Laplante, while a burial transcript names Catherine Sauvé as Amable Sabourin’s wife.' }
  ];
  for (const { id, baptism, additionalSources = [], note } of transcriptLinks) {
    const link = data.relationships.find(relationship => relationship.id === id);
    link.source_ids.push('S405', baptism, ...additionalSources);
    link.evidence_status = 'Provisional lead · parish transcripts';
    link.locator = sources.get('S405').locator;
    link.caveat = note + ' Verify against the contemporary parish register.';
  }
  data.version = '2026-12-13-pare-simard-lessard-baptism';
})();
