'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const linkedDocuments = extension.linkedDocuments;
  const audit = window.ATLAS_RECORD_AUDIT;
  const parish = 'Original parish register reviewed';
  const notarial = 'Original notarial contract reviewed';
  const familySearch = 'https://www.familysearch.org/ark:/61903/3:1:';
  const banq = 'https://numerique.banq.qc.ca/patrimoine/details/52327/';
  const banqCredit = 'Bibliothèque et Archives nationales du Québec';
  const vienne = 'https://archives-deux-sevres-vienne.fr/ark:/28387/';
  const vienneCredit = 'Archives départementales de la Vienne, Licence Ouverte Etalab 2.0.';
  const records = [
    {
      id: 'S377', event_id: 'marriage-1639-malleteste-audemont', kind: 'marriage',
      title: 'Charles Malleteste and Nicolle Audemont’s 1639 marriage',
      date: '9 May 1639 · Saint-Didier, Poitiers', type: parish,
      url: vienne + 'vtaa98012318667122c/daogrp/0/31',
      locator: 'Saint-Didier, collection communale 3134, view 31 of 31, manuscript p. 60, left page, second entry. FRAD086_5MI_01058_0774.JPG.',
      evaluation: 'Charles Malleteste and Nicole Audemont, both of the parish, were married after banns. The brief entry names the couple. Its preceding entry supplies the May 1639 context.',
      subjects: ['P452', 'P453']
    }, {
      id: 'S378', event_id: 'baptism-1653-andre-malleteste', kind: 'birth',
      title: 'André Malleteste’s 1653 baptism',
      date: '7 January 1653 · Saint-Didier, Poitiers', type: parish,
      url: vienne + 'vtad73fbd166cb6bc0f/daogrp/0/39',
      locator: 'Saint-Didier, collection communale 3142, view 39 of 101, manuscript p. 61, last entry on the left. FRAD086_5MI_01058_0554.JPG.',
      evaluation: 'André was baptized on 7 January 1653. The entry names Charles Malleteste, a fur merchant, and Nicole Audemont as his parents. Charles signed the entry. The baptism supplies a documented date for André in place of the previously listed 1 January birth estimate.',
      subjects: ['P450'], parents: ['P452', 'P453'], links: ['R461', 'R462'], supporting: ['S377']
    }, {
      id: 'S379', event_id: 'baptism-1679-francois-malleteste', kind: 'birth',
      title: 'François Malteste’s 1679 baptism',
      date: '4 August 1679 · Saint-Didier, Poitiers', type: parish,
      url: vienne + 'vta796c56c7a8b9c12e/daogrp/0/118',
      locator: 'Saint-Didier, collection communale 3151, view 118 of 130, right page, middle entry. FRAD086_5MI_01058_1425.JPG.',
      evaluation: 'François was baptized on 4 August 1679, a son of André Malteste, a fur merchant, and Marie Serpault. André signed the entry. The 1699 marriage names the same parents and their Saint-Didier parish.',
      subjects: ['P448'], parents: ['P450', 'P451'], links: ['R459', 'R460'], supporting: ['S380']
    }, {
      id: 'S380', event_id: 'marriage-1699-malteste-bruneau', kind: 'marriage',
      title: 'François Malteste and Marie Bruneau’s 1699 marriage',
      date: '31 October 1699 · Saint-Porchaire, Poitiers', type: parish,
      url: vienne + 'vta33826e86c41512ec/daogrp/0/36',
      additionalUrl: vienne + 'vta33826e86c41512ec/daogrp/0/37',
      locator: 'Saint-Porchaire, collection communale 3506, views 36–37 of 82, opening at the foot of the right page, signatures at the top of the next left page. FRAD086_5MI_01078_0545 and 0546.',
      evaluation: 'François Malteste, son of André Malteste and Marie Serpault of Saint-Didier, married Marie Bruneau, widow of Isaac Douin. The groom’s parents attended and signed. The following 1701 baptism identifies François and Marie as Daniel François’s parents.',
      subjects: ['P448', 'P449'], parents: ['P450', 'P451']
    }, {
      id: 'S381', event_id: 'baptism-1701-daniel-francois-malteste', kind: 'birth',
      title: 'Daniel François Malteste’s 1701 baptism',
      date: '4 March 1701 · Saint-Porchaire, Poitiers', type: parish,
      url: vienne + 'vta33826e86c41512ec/daogrp/0/65',
      locator: 'Saint-Porchaire, collection communale 3506, view 65 of 82, left page, second-last entry. FRAD086_5MI_01078_0574.JPG.',
      evaluation: 'The register records Daniel François, born 2 March and baptized 4 March 1701, son of François Malteste and Marie Bruneau. The same parents are named in François Malteste’s 1720 marriage to Marie-Françoise Rolland. Their 1723 and 1725 children’s baptisms give his name as François Daniel. The Québec marriage of their son records François Nicolas.',
      subjects: ['P71'], parents: ['P448', 'P449'], links: ['R457', 'R458'], supporting: ['S380', 'S323', 'S328', 'S329']
    }, {
      id: 'S382', event_id: 'contract-1685-rivard-trottier', kind: 'notarial',
      title: 'Pierre Rivard and Catherine Trottier’s 1685 marriage contract',
      date: '9 January 1685 · Cap-de-la-Madeleine', type: notarial,
      url: 'https://numerique.banq.qc.ca/patrimoine/details/52327/4076383',
      linkLabel: 'Open at BAnQ · first reel, images 1490–1498',
      locator: 'Jean Cusson, royal notary, BAnQ Trois-Rivières, 04T,CN401,S22, minute 324, first reel, images 1490–1498 of 1552. Parentage appears on image 1490.',
      evaluation: 'Nicolas Rivard, sieur de la Vigne, and Catherine Saint-Père act for Pierre Rivard dit Lanouette, explicitly identified as their son and a resident of Batiscan. Antoine Adhémar and Marie Sédilot act for Catherine Trottier, daughter of Julien Trottier and Marie Sédilot.',
      subjects: ['P454', 'P455'], parents: ['P456', 'P457'], links: ['R465', 'R466']
    }, {
      id: 'S383', event_id: 'baptism-1691-francois-rivard', kind: 'birth',
      title: 'François Rivard’s 1691 baptism',
      date: '20 April 1691 · Batiscan', type: parish,
      url: familySearch + '3QS7-89MB-PWPP',
      locator: 'Saint-François-Xavier de Batiscan, register 1680–1789, image 78 of 915, final full entry. BAnQ, via FamilySearch.',
      evaluation: 'François Rivard was baptized on 20 April 1691. His father is Pierre Rivard and his mother is Catherine Trottier. His 1712 marriage names the same parents. The earlier 11 April birth date is a compiled date and is separate from this documented baptism.',
      subjects: ['P385'], parents: ['P454', 'P455'], links: ['R463', 'R464'], supporting: ['S384']
    }, {
      id: 'S384', event_id: 'marriage-1712-rivard-turcot', kind: 'marriage',
      title: 'François Rivard and Marie-Madeleine Turcot’s 1712 marriage',
      date: '26 February 1712 · Batiscan', type: parish,
      url: familySearch + '3QS7-L9MB-P7GG',
      locator: 'Saint-François-Xavier de Batiscan, register 1680–1789, image 253 of 915. BAnQ, via FamilySearch.',
      scan: {
        url: banq + '4429412', files: ['04T_CE401S02_1712-1721_02.jpg'],
        locator: 'Saint-François-Xavier, Batiscan, P. Boy, priest, 04T,CE401,S2enf1712172101, viewer image 1, upper right.'
      },
      evaluation: 'François Rivard of Batiscan is explicitly called the son of Pierre Rivard and Catherine Trottier. His father attended. Marie-Madeleine Turcot is named as the daughter of the late Jacques Turcot and Anne Desfossez.',
      subjects: ['P385', 'P386'], parents: ['P454', 'P455']
    }, {
      id: 'S385', event_id: 'baptism-1724-joseph-jacques-rivard', kind: 'birth',
      title: 'Joseph-Jacques Lavigne’s 1724 baptism',
      date: '1724 · Notre-Dame-de-la-Visitation, Champlain', type: parish,
      url: familySearch + '3QS7-L99M-5ZCT',
      additionalUrl: familySearch + '3QSQ-G99Q-C46G',
      locator: 'Champlain parish register, manuscript p. 316, act B2, image 329 of 1063. Alternate filming of the same page, image 290 of 555. BAnQ, via FamilySearch.',
      scan: {
        url: banq + '4430944', files: ['04T_CE401S07_1724_1.jpg'],
        locator: 'Notre-Dame-de-la-Visitation, Champlain, André Jorian, priest, 04T,CE401,S7enf1724, viewer image 1, middle left.'
      },
      evaluation: 'The parish act names Joseph Jaque Lavigne as the son of François Lavigne and Marie Magdelaine Turcot. The baptism month appears overwritten or annotated and the birth line reads the 30th of January. Exact birth and baptism dates need reconciliation with the previously listed 30 December 1723 birth. The parent names are legible in both filmings.',
      subjects: ['P205'], parents: ['P385', 'P386'], links: ['R389', 'R390'], supporting: ['S384', 'S386', 'S387']
    }, {
      id: 'S386', event_id: 'contract-1752-rivard-richard', kind: 'notarial',
      title: 'Joseph Rivard and Marie-Josèphe Pré Richard’s 1752 marriage contract',
      date: '14 October 1752 · Trois-Rivières', type: notarial,
      url: familySearch + '3Q9M-CSTW-WS3R-D',
      locator: 'Jean Leproust, royal notary, BAnQ Trois-Rivières, CN401,S59, FamilySearch DGS 008327039, images 2267–2270 of 2590.',
      scan: {
        url: banq + '4077255',
        files: ['04T_CN401S59P_2589.jpg', '04T_CN401S59P_2590.jpg', '04T_CN401S59P_2591.jpg', '04T_CN401S59P_2592.jpg'],
        labels: ['Opening', 'Continuation', 'Signed closing', 'Docket'],
        locator: 'Jean Leproust, royal notary, Trois-Rivières, 04T,CN401,S59enf032, viewer images 2247–2250.'
      },
      evaluation: 'Joseph Rivard dit Lavigne, an adult living in Gentilly, contracts to marry Marie-Josèphe Pré Richard, daughter of Jacques Pré dit Richard and Louise Potier. The first page calls François Rivard Lavigne his brother and François Poisson his brother-in-law. Joseph’s parents are named separately in his 1724 baptism.',
      subjects: ['P205', 'P206']
    }, {
      id: 'S387', event_id: 'marriage-1741-poisson-rivard', kind: 'marriage',
      title: 'François Poisson and Marguerite Rivard’s 1741 marriage',
      date: '24 July 1741 · Champlain', type: parish,
      url: familySearch + '3QSQ-G99M-5CR7',
      locator: 'Notre-Dame-de-la-Visitation, Champlain, manuscript p. 531, image 544 of 1063. BAnQ, via FamilySearch.',
      scan: {
        url: banq + '4430948', files: ['04T_CE401S07_1730-1744_photocopies_141.jpg'],
        locator: 'Notre-Dame-de-la-Visitation, Champlain, Levasseur, priest, 04T,CE401,S7enf17301744, viewer image 146, page 531, entry M.2.'
      },
      evaluation: 'François Poisson, seigneur of Gentilly, married Marguerite Rivard dit Lavigne. The act names her parents as the late François Lavigne and the late Marie-Madeleine Turcot. Joseph’s 1752 contract independently calls François Poisson his brother-in-law.',
      subjects: [], parents: ['P385', 'P386']
    }
  ];

  const peopleById = new Map(data.people.map(person => [person.id, person]));
  const linksById = new Map(data.relationships.map(link => [link.id, link]));
  for (const record of records) {
    const {id, event_id, kind, title, date, type, url, additionalUrl, locator, evaluation, subjects, parents = [], links = [], supporting = [], scan} = record;
    const credit = url.startsWith(vienne) ? ' ' + vienneCredit : '';
    const people = [...subjects, ...parents];
    const files = scan?.files || [];
    const citation = scan ? `${banqCredit}. ${scan.locator}` : locator;
    data.sources.push({
      id, title, type, url: scan?.url || url, locator: scan ? `${citation} Alternate source: ${locator}` : locator,
      alternate_urls: scan ? [url, additionalUrl].filter(Boolean) : undefined,
      evaluation: evaluation + credit, accessed: '2026-12-12', local_files: files.map(file => `assets/${file}`).join(' · ')
    });
    if (scan) {
      for (const [index, file] of files.entries()) {
        const label = scan.labels?.[index];
        extension.records.push({
          people, date, source: id, type, file, citation, reading: evaluation,
          title: label ? `${title} · ${label}` : title,
          group: files.length > 1 ? event_id : undefined, page: index + 1
        });
      }
    } else {
      linkedDocuments.push({
        people, date, source: id, title, type, additionalUrl, summary: evaluation + ' ' + locator + credit,
        linkLabel: record.linkLabel || (credit ? 'Open the scan at the Vienne archives' : 'Open the scan at FamilySearch')
      });
    }
    for (const personId of people) peopleById.get(personId).source_ids.push(id);
    for (const linkId of links) {
      const link = linksById.get(linkId);
      link.source_ids = [...new Set([id, ...supporting, ...link.source_ids])];
      link.evidence_status = type;
      link.locator = citation;
      link.caveat = evaluation;
    }
    audit.events.push({
      event_id, kind, event_subjects: subjects, named_parents: parents, named_other: [],
      candidate_people: [], files, note: evaluation, source: id, title
    });
  }

  const updates = {
    P71: {birth_display: '2 March 1701', notes: 'Born 2 March and baptized Daniel François on 4 March 1701 at Saint-Porchaire, Poitiers. His parents François Malteste and Marie Bruneau appear in the baptism and his 1720 marriage (S381, S323). His children’s baptisms in Poitiers use François Daniel (S328–S329). The 1753 Canadian marriage records the father as François Nicolas (S318). The Combourg baptism remains an immigrant identity candidate pending inspection of the 1784 notarial acts.'},
    P448: {birth_display: 'Baptized 4 August 1679', notes: 'The original Saint-Didier baptism names him François, son of André Malteste and Marie Serpault (S379). His 1699 marriage to Marie Bruneau names both parents again and carries their signatures (S380). Their son Daniel François was baptized at Saint-Porchaire in 1701 (S381).'},
    P450: {birth_display: 'Baptized 7 January 1653', notes: 'The original Saint-Didier baptism names André as the son of Charles Malleteste, fur merchant, and Nicole Audemont (S378). André and Marie Serpault appear as parents in their son François’s baptism and 1699 marriage (S379–S380).'},
    P452: {notes: 'The 1639 marriage records Charles Malleteste and Nicole Audemont as parishioners of Saint-Didier, Poitiers (S377). André’s 1653 baptism names them as his parents, calls Charles a fur merchant, and carries his signature (S378). Charles’s own parentage is still open.'},
    P205: {birth_display: 'Baptized in 1724', birth_place: 'Champlain, New France', notes: 'Baptized as Joseph Jaque Lavigne at Champlain in 1724, son of François Lavigne and Marie Magdelaine Turcot (S385). The month is ambiguous in the register. His own 1752 contract with Marie-Josèphe Pré Richard identifies him as an adult resident of Gentilly (S386). His son François’s marriage names him Joseph Rivard dit Lavigne (S331).'},
    P385: {birth_display: 'Baptized 20 April 1691', birth_place: 'Batiscan, New France', notes: 'His Batiscan baptism and 1712 marriage name Pierre Rivard and Catherine Trottier as his parents (S383–S384). He married Marie-Madeleine Turcot in 1712. The Champlain baptism of Joseph-Jacques and the marriage of Marguerite name the same couple as parents (S385, S387).'},
    P454: {notes: 'The 9 January 1685 marriage contract names Pierre Rivard dit Lanouette as the son of Nicolas Rivard, sieur de la Vigne, and Catherine Saint-Père. He lived in Batiscan and contracted to marry Catherine Trottier at Cap-de-la-Madeleine (S382). The 1691 baptism and 1712 marriage of François name Pierre and Catherine Trottier as parents (S383–S384).'}
  };
  for (const [id, update] of Object.entries(updates)) Object.assign(peopleById.get(id), update);

  data.patrilineal_lines.find(line => line.root_person_id === 'P03').stop_note =
    'Reviewed records support all nine father links from Thomas Maltais to Charles Malleteste of Saint-Didier, Poitiers, whose marriage is recorded there in 1639. Charles’s parents remain unknown. The Canadian marriage names the immigrant’s parents, while the identification of his own Combourg baptism remains under review.';
  data.patrilineal_lines.find(line => line.root_person_id === 'P04').stop_note =
    'Reviewed records support all nine father links from Amanda Lavigne through Batiscan and Champlain to Pierre Rivard of Tourouvre, France. Nicolas’s 1617 baptism names Pierre as his father. Pierre’s own parentage and exact birth date remain unknown.';
  const rivardStory = extension.stories.P456;
  rivardStory.more = 'The dossier transcription supplies the financial terms alongside the manuscript photograph. His crossing date and ship remain unknown. The 1685 marriage contract names Nicolas and Catherine Saint-Père as Pierre Rivard’s parents.';
  rivardStory.evidence = 'Original records support the father line from Amanda Lavigne to Nicolas Rivard and his father Pierre of Tourouvre.';
  rivardStory.source_ids.push('S382', 'S383', 'S385');
  const frenchMarriage = data.research_queue.find(task => task.id === 'Q-MAL-FR1720');
  frenchMarriage.source_ids.push('S377', 'S378', 'S379', 'S380', 'S381');
  frenchMarriage.current_status = 'The Poitiers baptisms and marriages document three French father links. The 1701 baptism and 1720 marriage name the same parents for Daniel François. The family’s 1723 and 1725 baptisms compare the spouse name variants. The individual 1719 notarial contract remains a retrieval target.';
  frenchMarriage.target = 'Locate the 31 December 1719 marriage contract and compare the signatures and spouse names with the 1720 and 1723–1725 originals.';
  audit.audit_date = '2026-12-12';
  data.version = '2026-12-12-lavigne-banq-scans';
})();
