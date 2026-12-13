'use strict';

(() => {
  const data = window.FAMILY_RESEARCH;
  const extension = window.ATLAS_EXTENSION;
  const events = window.ATLAS_RECORD_AUDIT.events;
  const lac = 'Library and Archives Canada, MG8-G29, through Héritage';
  const heritage = 'https://heritage.canadiana.ca/view/oocihm.lac_reel_c';
  const transcripts = {
    S370: {
      id: 'S401', url: heritage + '2910/641',
      locator: `${lac}, reel C-2910, image 641, transcript p. 2310, last entry.`,
      files: ['C-2910-image-641.jpg']
    },
    S371: {
      id: 'S402', url: heritage + '2910/173',
      locator: `${lac}, reel C-2910, images 173–174, transcript pp. 1848–1849. The act starts at the bottom of p. 1848 and continues at the top of p. 1849.`,
      files: ['C-2910-image-173.jpg', 'C-2910-image-174.jpg'],
      pageUrls: [heritage + '2910/173', heritage + '2910/174']
    },
    S373: {
      id: 'S403', url: heritage + '2908/1416',
      locator: `${lac}, reel C-2908, image 1416, transcript p. 20 of the 1776 section.`,
      files: ['1776-Saint-Eustache-Cheval-Biroleau-Transcript.jpg'],
      note: ' The typescript reads the bride’s mother’s surname as Monet. Compare that reading against the parish manuscript before relying on it.'
    }
  };
  const scannedRecords = {
    S376: [
      '06M_CN601S3P_03243.jpg', '06M_CN601S3P_03244.jpg',
      '06M_CN601S3P_03245.jpg', '06M_CN601S3P_03246.jpg'
    ],
    S388: ['03Q_CN301S6P_01720.jpg', '03Q_CN301S6P_01721.jpg'],
    S404: [
      '04T_CN401S55P_428.jpg', '04T_CN401S55P_429.jpg',
      '04T_CN401S55P_430.jpg', '04T_CN401S55P_431.jpg'
    ],
    S409: ['Solers-5MI533-032-Marguerite-Viard-Baptism.jpg'],
    S410: ['Solers-5MI533-068-Viard-Le-Conte-Marriage.jpg']
  };
  const related = {
    S375: { source: 'S376', label: 'Read the 1725 marriage contract' },
    S383: { source: 'S384', label: 'Read François Rivard’s 1712 marriage' },
    S389: { source: 'S388', label: 'Read the 1660 marriage contract' },
    S390: { source: 'S388', label: 'Read Marie Sédilot’s 1660 marriage contract' }
  };
  const sources = new Map(data.sources.map(source => [source.id, source]));
  const people = new Map(data.people.map(person => [person.id, person]));

  extension.linkedDocuments = extension.linkedDocuments.filter(document => {
    const original = sources.get(document.source);
    const transcript = transcripts[document.source];
    const files = transcript?.files || scannedRecords[document.source];
    if (!files) {
      if (original.url.startsWith('https://www.familysearch.org/')) {
        document.linkLabel = 'Open FamilySearch citation';
        document.relatedDocument = related[document.source];
      }
      return true;
    }

    const localFiles = files.map(file => `assets/${file}`).join(' · ');
    const event = events.find(item => item.source === document.source);
    let source = original;
    if (transcript) {
      const { id, url, locator, pageUrls, note = '' } = transcript;
      source = {
        id, url, locator, title: `${original.title} · archive transcript`,
        type: 'Scanned archival typescript',
        evaluation: `These pages reproduce the archive’s typed transcription of the parish act. The handwritten parish register is cited separately (${original.id}).${note}`,
        accessed: '2026-12-12', local_files: localFiles,
        alternate_urls: [original.url, ...(pageUrls?.slice(1) || [])]
      };
      data.sources.push(source);
      for (const id of document.people) people.get(id).source_ids.push(source.id);
    } else {
      source.local_files = localFiles;
      if (event) event.files = [...files];
    }

    for (const [index, file] of files.entries()) {
      extension.records.push({
        people: document.people, date: document.date, source: source.id, type: source.type, file,
        citation: source.locator, reading: original.evaluation,
        title: files.length > 1 ? `${source.title} · page ${index + 1}` : source.title,
        group: files.length > 1 ? event.event_id : undefined, page: index + 1,
        original_url: transcript?.pageUrls?.[index]
      });
    }
    return false;
  });
  data.version = '2026-12-13-solers-scans';
})();
