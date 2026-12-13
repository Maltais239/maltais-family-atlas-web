'use strict';
(() => {
  const DATA = window.FAMILY_RESEARCH;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const people = new Map(DATA.people.map(person => [person.id, {...person,recorded_name:person.name,name:person.display_name || person.name}]));
  const sources = new Map(DATA.sources.map(source => [source.id, source]));
  const parentLinks = new Map();
  DATA.relationships.forEach(link => {
    if (!parentLinks.has(link.child_id)) parentLinks.set(link.child_id, {});
    parentLinks.get(link.child_id)[link.relationship] = link;
  });
  const extraPeople = [
    {id:'ROOT',name:'Darren Maltais',branch:'All families',birth_display:'',death_display:'',notes:'The family archive begins with the four grandparents you identified.',source_ids:[]},
    {id:'MOTHER',name:'Mother',branch:'Maternal family',birth_display:'',death_display:'',notes:'Name awaiting confirmation. Raymond St. Jacques and Anna Marie Royer are the grandparents identified on this side.',source_ids:[]},
    {id:'FATHER',name:'Father',branch:'Paternal family',birth_display:'',death_display:'',notes:'Name awaiting confirmation. Thomas Edmond Maltais and Amanda Lavigne are the grandparents identified on this side.',source_ids:[]}
  ];
  extraPeople.forEach(person => people.set(person.id, person));
  function familyLink(parentId) {
    return {parent_id:parentId,evidence_status:'Family identified',source_ids:[],caveat:''};
  }
  parentLinks.set('ROOT',{father:familyLink('FATHER'),mother:familyLink('MOTHER')});
  parentLinks.set('MOTHER',{father:familyLink('P01'),mother:familyLink('P02')});
  parentLinks.set('FATHER',{father:familyLink('P03'),mother:familyLink('P04')});

  const BRANCHES = {
    'St. Jacques':{fill:'#dfae97',swatch:'jacques',label:'St. Jacques / Cheval'},
    'Royer':{fill:'#a9b28f',swatch:'royer'},
    'Maltais':{fill:'#e3c58f',swatch:'maltais'},
    'Lavigne':{fill:'#a6b3c5',swatch:'lavigne',label:'Lavigne / Rivard'}
  };
  const SHORT_NAMES = {P03:'Thomas Maltais',P20:'Henriette Paré',P24:'Mathilde Lachance',P40:'Marie-Angèle Baucher',P51:'Alexis Rivard',P62:'Angélique Pépin',P69:'Jean-Baptiste Maltais',P71:'François Nicolas Malteste'};
  const PHOTOS = {
    P03:{file:'thomas-family.jpg',caption:'Thomas Maltais family, 1937 · Beaumont book, p.435',portrait:false},
    P04:{file:'thomas-family.jpg',caption:'Thomas and Amanda’s family, 1937 · Beaumont book, p.435',portrait:false},
    P01:{file:'raymond-anna.jpg',caption:'Raymond and Anna Marie, 1937 · Beaumont book, p.485',portrait:true},
    P02:{file:'raymond-anna.jpg',caption:'Raymond and Anna Marie, 1937 · Beaumont book, p.485',portrait:true},
    P07:{file:'alphonse.jpg',caption:'Alphonse Royer · Beaumont book, p.470',portrait:true},
    P08:{file:'marie-louise.jpg',caption:'Marie-Louise Lessard · Beaumont book, p.470',portrait:true}
  };
  const STORIES = {
    P03:{intro:'Thomas Edmond Maltais grew up in the family that came west from Bagotville, Québec. His original baptism records his birth on 20 November 1899 and names Adélard Maltais and Alice Gobeil as his parents.',more:'Thomas and Amanda Lavigne married in Beaumont in 1929. Amanda’s account describes their log house near the Black Mud and a later farm purchased from Mrs. Clutton. Their family included two sets of twins.',source:'S01 · printed p.435; S03 · baptism B64',place:'Bagotville, Québec',marriage:'Amanda Lavigne · 1929',spouse:'P04'},
    P04:{intro:'Amanda was born in Beaumont on 28 February 1906, according to the French account in the history book. Her parents were Albert Lavigne and Hélène LeBlanc.',more:'She attended Beaumont School, the Lac la Biche Mission and Morinville Convent. Her account of life with Thomas records the family’s homes, farm work and two sets of twins.',source:'S01 · printed p.435',place:'Beaumont, Alberta',marriage:'Thomas Edmond Maltais · 1929',spouse:'P03'},
    P01:{intro:'Raymond was born in Beaumont on 20 June 1916, the son of Joseph St. Jacques and Nellie Vallée. He and Anna Marie Royer married on 7 June 1937, according to the Beaumont history.',more:'Their wedding trip took them by pickup to Viking. They later lived on the Royer homestead before returning to Beaumont in 1947. The history describes Raymond’s work delivering telegrams until his retirement in 1973.',source:'S01 · printed pp.484–486; S08–S09 · marriage indexes',place:'Beaumont, Alberta',marriage:'Anna Marie Royer · 1937',spouse:'P02'},
    P02:{intro:'Anna Marie was born in Beaumont on 5 November 1918, the daughter of Alphonse Royer and Marie-Louise Lessard. Her mother died on Anna Marie’s fifth birthday, according to the family account.',more:'She spent eight years at Youville Convent in St. Albert. Her cousins Achille and Zélia Royer then welcomed her into their home, and she continued school at Charest. The book preserves her life with Raymond and their seven children.',source:'S01 · printed pp.470,485–486',place:'Beaumont, Alberta',marriage:'Raymond St. Jacques · 1937',spouse:'P01'},
    P07:{intro:'Alphonse came west with his mother Zoria (recorded as Zoé) and his brother Pierre to join family in the Beaumont district. The 1901 census records him in a household with his mother.',more:'He married Marie-Louise Lessard in 1917. Their daughter Anna Marie was born the following year. The family account describes farm work, other jobs and the care Anna Marie later gave her father. His original Saint-Charles baptism establishes birth on 30 July 1871 and baptism the following day, naming Jean Royer and Zoé Brochu. Earlier conflicting book and census reports are retained with their sources.',source:'S01 · printed pp.469–470; S11 · 1901 census; S297 · original baptism',source_ids:['S01','S11','S297'],place:'Saint-Charles-de-Bellechasse, Québec',marriage:'Marie-Louise Lessard · 1917',spouse:'P08'},
    P08:{intro:'Marie-Louise’s baptism at Saint-Joachim on 14 August 1881 states she was born the preceding day. It names her parents David Lessard and Marie-Henriette Paré.',more:'The Beaumont history describes her journey west with her sister Célestine’s family, her marriage to Alphonse in 1917, and the birth of Anna Marie in 1918. It records her death on 5 November 1923.',source:'S05 · baptism B25; S01 · printed p.470',place:'Saint-Joachim, Québec',marriage:'Alphonse Royer · 1917',spouse:'P07'},
    P06:{intro:'Nellie is recorded as Edmond Vallée’s daughter in the original 1901 Beaumont census. Her entry gives 15 September 1891 as her birth date and the United States as her birthplace.',more:'She married Joseph St. Jacques in Beaumont in 1910. The history remembers her work with the Dames de Ste-Anne and community gatherings. Her Wisconsin birth record is a research target for independently naming her mother.',source:'S10 · census p.5, line34; S01 · printed pp.484–485',place:'Wisconsin, United States',marriage:'Joseph St. Jacques · 1910',spouse:'P05'},
    P05:{intro:'The Beaumont history places Joseph’s origins in Sainte-Scholastique, Québec, and his journey west in 1905. He married Nellie Vallée in Beaumont in November 1910.',more:'Their home, built in 1912, remained central to the family’s story. The proposed link to Michel St. Jacques and Célina Labrosse comes from the family chart and community genealogy. Joseph’s baptism or full marriage registration is still needed.',source:'S01 · printed pp.484–485; S13 · working parent link',place:'Sainte-Scholastique, Québec',marriage:'Nellie Vallée · 1910',spouse:'P06'}
  };
  const RECORDS = [
    {people:['P03','P09','P10'],source:'S03',title:'Thomas’s baptism',date:'20 November 1899 · Bagotville',file:'Thomas-Maltais-Baptism-1899.jpg',type:'Original parish record'},
    {people:['P09','P10','P21','P22','P23','P24'],source:'S04',title:'Adélard and Alice’s marriage',date:'2 July 1895 · Bagotville · first page',file:'Adelard-Alice-Marriage-1895-1.jpg',type:'Original parish record'},
    {people:['P09','P10','P21','P22','P23','P24'],source:'S04',title:'Marriage record continued',date:'2 July 1895 · signatures and witnesses',file:'Adelard-Alice-Marriage-1895-2.jpg',type:'Original parish record'},
    {people:['P08','P19','P20'],source:'S05',title:'Marie-Louise’s baptism',date:'14 August 1881 · Saint-Joachim',file:'Marie-Louise-Lessard-Baptism-1881.jpg',type:'Original parish record'},
    {people:['P03','P04'],source:'S06',title:'Amanda’s marriage index',date:'1929 · Beaumont · No.163',file:'Amanda-Marriage-Index-1929.jpg',type:'Original government index'},
    {people:['P03','P04'],source:'S07',title:'Thomas’s marriage index',date:'1929 · Beaumont · No.163',file:'Thomas-Marriage-Index-1929.jpg',type:'Original government index'},
    {people:['P01','P02'],source:'S08',title:'Anna Marie’s marriage index',date:'1937 · Beaumont · No.692',file:'Anna-Marie-Marriage-Index-1937.jpg',type:'Original government index'},
    {people:['P01','P02'],source:'S09',title:'Raymond’s marriage index',date:'1937 · Beaumont · No.692',file:'Raymond-Marriage-Index-1937.jpg',type:'Original government index'},
    {people:['P06','P15'],source:'S10',title:'Vallée household',date:'1901 census · Beaumont · page5',file:'Census-1901-Vallee.jpg',type:'Original census page'},
    {people:['P07','P18'],source:'S11',title:'Alphonse and Zoria (Zoé)’s household',date:'1901 census · Beaumont · page7',file:'Census-1901-Royer.jpg',type:'Original census page'},
    {people:['P12','P27','P482','P483'],source:'S12',title:'LeBlanc household',date:'1901 census · Beaumont · page 4',file:'Census-1901-Leblanc.jpg',type:'Original census page'},
    {people:['P03','P04'],source:'S01',title:'Thomas and Amanda’s family account',date:'Beaumont history · printed p.435',file:'book-439.jpg',type:'Family history'},
    {people:['P01','P02','P05','P06'],source:'S01',title:'Raymond and Anna Marie’s family account',date:'Beaumont history · printed p.485',file:'book-489.jpg',type:'Family history'},
    {people:['P07','P08'],source:'S01',title:'Alphonse and Marie-Louise’s account',date:'Beaumont history · printed p.470',file:'book-474.jpg',type:'Family history'},
    {people:['P11','P12','P25','P26'],source:'S01',title:'Albert Lavigne’s family account',date:'Beaumont history · printed p.379',file:'book-383.jpg',type:'Family history'},
    {people:['P09','P10'],source:'S01',title:'Adélard Maltais’s family account',date:'Beaumont history · printed p.431',file:'book-435.jpg',type:'Family history'},
    {people:['P15','P16','P33','P34'],source:'S01',title:'Vallée family account',date:'Beaumont history · printed p.509',file:'book-513.jpg',type:'Family history'},
    {people:['P27','P28'],source:'S01',title:'Frédéric LeBlanc’s family account',date:'Beaumont history · printed p.386',file:'book-390.jpg',type:'Family history'},
    {people:['P01','P02','P05','P06','P07','P08'],source:'S02',title:'Robert’s ancestral fan chart',date:'Uploaded family photograph · maternal family',file:'robert-chart.jpg',type:'Family chart · includes provisional links'}
  ];
  Object.assign(PHOTOS, window.ATLAS_ADDITIONS?.photos || {});
  Object.assign(STORIES, window.ATLAS_ADDITIONS?.stories || {});
  RECORDS.push(...(window.ATLAS_ADDITIONS?.records || []));
  RECORDS.push(...(window.ATLAS_CENSUS?.records || []));
  const ALBUM=window.ATLAS_ALBUM || [];
  RECORDS.push(...(window.ATLAS_EXTENSION?.records || []));
  const LINKED_DOCUMENTS = window.ATLAS_EXTENSION?.linkedDocuments || [];
  Object.assign(PHOTOS, window.ATLAS_EXTENSION?.photos || {});
  Object.assign(STORIES, window.ATLAS_EXTENSION?.stories || {});
  const pageGroups=[
    ['royer-journey',['book-473.jpg','book-474.jpg']],
    ['adelard-marriage',['Adelard-Alice-Marriage-1895-1.jpg','Adelard-Alice-Marriage-1895-2.jpg']]
  ];
  pageGroups.forEach(([group,files])=>files.forEach((file,page)=>{
    const record=RECORDS.find(r=>r.file===file);
    if(record)Object.assign(record,{group,page:page+1,pageCount:files.length});
  }));
  const royerFirst=RECORDS.find(r=>r.file==='book-473.jpg');
  const royerNext=RECORDS.find(r=>r.file==='book-474.jpg');
  Object.assign(royerFirst,{people:['P07','P08','P18'],title:'The Royer family journey west · page 1 of 2',reading:'Printed page 469 begins Alphonse Royer’s account in the lower right column. It describes his journey west with his mother Zoé and brother Pierre to join Jean. The French account on the next page calls Jean his brother; this reference alone does not identify his father. The English paragraph ends mid-sentence. Select Next for printed page 470, which continues the same account. Arrival and homestead dates need contemporary-record checks.'});
  Object.assign(royerNext,{title:'The Royer family journey west · page 2 of 2',date:'Beaumont history · printed p.470 · PDF p.474',reading:'Printed page 470 continues the unfinished English sentence from page 469 in the left column. It describes the log house, cleared acres, livestock, winter work, Alphonse’s 1917 marriage to Marie-Louise Lessard and their daughter Anna Marie. Their portraits appear above. The French account continues at the top of the right column before the separate André Royer entry. Select Previous to return to page 469.'});
  RECORDS.forEach(record=>{record.reading ||= window.ATLAS_ADDITIONS?.readings?.[record.file] || sources.get(record.source)?.evaluation || '';});
  const SOURCE_CHECKLIST=window.AtlasChecklist.create(DATA,RECORDS,ALBUM);
  const CHECKLIST_DEPTH=new Map([['ROOT',0]]),checklistQueue=['ROOT'];
  while(checklistQueue.length){const id=checklistQueue.shift();orderedParents(id).forEach(link=>{if(link&&!CHECKLIST_DEPTH.has(link.parent_id)){CHECKLIST_DEPTH.set(link.parent_id,CHECKLIST_DEPTH.get(id)+1);checklistQueue.push(link.parent_id);}});}
  const EVENTS = [
    {year:1634,id:'P65',title:'Jean Royer’s baptism',detail:'29 March · Saint-Cosme-en-Vairais, France',review:true},
    {year:1663,id:'P65',title:'Jean Royer and Marie Targer marry',detail:'22 November · Château-Richer · Fichier Origine',review:true},
    {year:1728,id:'P69',title:'Jean-Marie Malteste’s French baptism',detail:'Born 18 January · baptized 20 January · Combourg · immigrant identity under review',review:true},
    {year:1753,id:'P69',title:'Jean-Baptiste and Marie-Josephte marry',detail:'13 November · Les Éboulements',review:true},
    {year:1881,id:'P08',title:'Marie-Louise Lessard is born',detail:'13 August · Saint-Joachim · original baptism'},
    {year:1894,id:'P15',title:'The Vallée family arrives in Beaumont',detail:'Journey described in the Beaumont history'},
    {year:1898,id:'P11',title:'Albert Lavigne travels west',detail:'With his mother and two sisters · Beaumont history'},
    {year:1899,id:'P03',title:'Thomas Edmond Maltais is born',detail:'20 November · Bagotville · original baptism'},
    {year:1906,id:'P04',title:'Amanda Lavigne is born',detail:'28 February · Beaumont history'},
    {year:1910,id:'P05',title:'Joseph and Nellie marry',detail:'7 November · Beaumont history'},
    {year:1916,id:'P01',title:'Raymond St. Jacques is born',detail:'20 June · Beaumont history'},
    {year:1917,id:'P07',title:'Alphonse and Marie-Louise marry',detail:'Beaumont · year reported in the local history'},
    {year:1918,id:'P02',title:'Anna Marie Royer is born',detail:'5 November · Beaumont history and obituary index'},
    {year:1929,id:'P03',title:'Thomas and Amanda marry',detail:'Beaumont · matching registration 163'},
    {year:1937,id:'P01',title:'Raymond and Anna Marie marry',detail:'Beaumont · matching registration 692'},
    {year:1947,id:'P01',title:'Raymond and Anna Marie return to Beaumont',detail:'Family account in the Beaumont history'}
  ];
  const PLACES = [
    {id:'beaumont',name:'Beaumont',region:'Alberta',lon:-113.416,lat:53.35,marker:'Alberta',people:['P01','P02','P03','P04','P05','P06','P07','P08','P09','P10','P11','P12'],text:'The four grandparent branches meet in the Beaumont history. Family accounts preserve the farms, community life and photographs behind this archive.'},
    {id:'quebec',name:'Bagotville',region:'Québec',lon:-70.885,lat:48.344,marker:'Québec',people:['P03','P09','P10','P21','P22','P23','P24'],text:'Thomas’s 1899 baptism and Adélard and Alice’s 1895 marriage were found in the Saint-Alphonse-de-Liguori parish registers.'},
    {id:'joachim',name:'Saint-Joachim',region:'Québec',lon:-70.86,lat:47.055,people:['P08','P19','P20'],text:'Marie-Louise Lessard’s original baptism names David Lessard and Marie-Henriette Paré and states her birth on 13 August 1881.'},
    {id:'wisconsin',name:'New Richmond',region:'Wisconsin',lon:-92.535,lat:45.123,marker:'Wisconsin',people:['P06','P15','P16'],text:'Nellie’s census entry records an American birthplace. New Richmond is a specific Wisconsin lead from the community genealogy. Her birth and her parents’ marriage records remain research targets.',review:true},
    {id:'combourg',name:'Combourg',region:'France',lon:-1.752,lat:48.408,marker:'France',people:['P69','P70','P71','P72'],text:'The original Combourg baptism names Jean-Marie Malteste, born18January and baptized20January1728. Its connection to the Canadian Jean-Baptiste awaits the original1784notarial name-change evidence.',review:true},
    {id:'rochelle',name:'La Rochelle',region:'France',lon:-1.15,lat:46.16,people:['P66'],text:'Fichier Origine identifies Marie Targer’s birth at La Rochelle in 1642. Her connecting Royer generations remain provisional.',review:true},
    {id:'cosme',name:'Saint-Cosme-en-Vairais',region:'France',lon:.46,lat:48.273,people:['P65'],text:'Fichier Origine records Jean Royer’s 1634 baptism here. Each intervening Royer generation still needs its parish-record check.',review:true}
  ];

  const MAP_PLACES=window.ATLAS_MAP_PLACES || [];
  const mapAliases=new Map();
  MAP_PLACES.filter(place=>place.auto_link!==false).forEach(place=>[place.label,...(place.aliases || [])].forEach(label=>mapAliases.set(label.toLocaleLowerCase(),place)));
  const mapPattern=[...mapAliases.keys()].sort((a,b)=>b.length-a.length).map(label=>label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
  const mapMatcher=mapPattern?new RegExp('(?<![\\p{L}\\p{N}’\'\\-])(?:'+mapPattern+')(?![\\p{L}\\p{N}’\'\\-])','giu'):null;
  function googleMapURL(query){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);}
  function linkPlaces(root) {
    if(!root||!mapMatcher)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];let node;
    while((node=walker.nextNode())){
      const parent=node.parentElement;
      if(parent?.closest('p,dd')&&!parent.closest('a,button,select,textarea,input,svg,script,style'))nodes.push(node);
    }
    nodes.forEach(textNode=>{
      const text=textNode.textContent;mapMatcher.lastIndex=0;
      const matches=[...text.matchAll(mapMatcher)];if(!matches.length)return;
      const fragment=document.createDocumentFragment();let end=0;
      matches.forEach(match=>{
        fragment.append(document.createTextNode(text.slice(end,match.index)));
        const place=mapAliases.get(match[0].toLocaleLowerCase());
        const link=document.createElement('a');link.className='place-link';link.textContent=match[0];
        link.href=googleMapURL(place.query);link.target='_blank';link.rel='noopener noreferrer';
        link.title='Open '+place.label+' in Google Maps'+(place.context_note?' · '+place.context_note:'');
        fragment.append(link);end=match.index+match[0].length;
      });
      fragment.append(document.createTextNode(text.slice(end)));textNode.replaceWith(fragment);
    });
  }

  const storedNotes = () => {
    try {
      const value = JSON.parse(localStorage.getItem('maltais-atlas-notes-v1') || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  };
  const compactStart=window.matchMedia('(max-width:650px)').matches;
  const MAX_GENERATIONS=12, MAX_ZOOM=64;
  function initialGenerations(){
    try{
      const requested=Number(new URLSearchParams(window.location.search).get('generations'));
      if(Number.isInteger(requested)&&requested>=2&&requested<=MAX_GENERATIONS)return requested;
      const saved=Number(localStorage.getItem('maltais-atlas-fan-generations'));
      if(Number.isInteger(saved)&&saved>=2&&saved<=MAX_GENERATIONS)return saved;
    }catch{}
    return compactStart?2:8;
  }
  const startingGenerations=initialGenerations();
  const initialView=new URLSearchParams(window.location.search).get('view');
  const startsOnGraveMarkers=initialView==='grave-markers';
  const state = {page:startsOnGraveMarkers||initialView==='documents'?'documents':initialView==='checklist'?'sources':'generations',view:'fan',root:'ROOT',selected:'P03',generations:startingGenerations,fanGenerations:startingGenerations,pedigreeGenerations:Math.min(startingGenerations,8),detail:'records',zoom:1,panX:0,panY:0,history:[],place:'beaumont',sourceMode:'checklist',checklist:{query:'',scope:'ancestors',branch:'all',status:'all',page:0,person:null},sourceQuery:'',sourceFilter:'all',sourceFocus:null,documentQuery:'',documentType:startsOnGraveMarkers?'grave-marker':'all',documentBranch:'all',documentYear:'all',albumQuery:'',albumBranch:'all',albumKind:'all',albumScope:'all',albumSource:'all',notes:storedNotes()};
  let visibleSlots = [];
  let toastTimer;
  let lastImageFocus;
  let readerZoom=1;
  let activeRecord=-1;
  let readerSequence=[];

  function asset(file) { return window.OFFLINE_ASSETS?.[file] || `assets/${file}`; }
  function branch(person) { return BRANCHES[person?.branch] || {fill:'#e9e3d6',swatch:'maltais'}; }
  function shortName(person) { return person.display_name || SHORT_NAMES[person.id] || person.name; }
  function familyName(name) { return BRANCHES[name]?.label || name; }
  function orderedParents(id) {
    const links = parentLinks.get(id) || {};
    return id === 'ROOT' ? [links.mother,links.father] : [links.father,links.mother];
  }
  function isWorking(link) { return !!link && /lead|abstract|compiled/i.test(link.evidence_status); }
  function ancestry(root, generations) {
    const slots = [{id:root,depth:0,index:0,link:null}];
    for (let depth=1; depth<=generations; depth++) {
      slots.filter(slot=>slot.depth===depth-1).forEach(slot=>{
        const pair = slot.id ? orderedParents(slot.id) : [null,null];
        pair.forEach((link,index)=>slots.push({id:link?.parent_id || null,depth,index:slot.index*2+index,link:link || null}));
      });
    }
    return slots;
  }
  function ancestorsOf(id) {
    const ids = new Set([id]);
    const queue = [id];
    while (queue.length) {
      orderedParents(queue.shift()).forEach(link=>{
        if (link && !ids.has(link.parent_id)) { ids.add(link.parent_id); queue.push(link.parent_id); }
      });
    }
    return ids;
  }
  function toast(message) {
    $('#toast').textContent = message;
    $('#toast').classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>$('#toast').classList.remove('visible'),2800);
  }
  function chooseRoot(id, remember=true) {
    if (!people.has(id)) return;
    if (remember && id !== state.root) state.history.push(state.root);
    state.root=id;state.zoom=1;state.panX=0;state.panY=0;
    renderMain();
  }
  function selectPerson(id, options={}) {
    if (!people.has(id)) return;
    state.selected=id;
    if (options.search) {
      state.page='generations';
      const visible=visibleSlots.some(slot=>slot.id===id);
      if (!visible) chooseRoot(id);
    }
    renderPanel();
    if (state.page==='generations') renderChart();
    if (window.matchMedia('(max-width:850px)').matches) {
      $('#person-panel').classList.add('open');
      $('#person-panel').scrollTop=0;
      $('#person-panel .panel-close')?.focus({preventScroll:true});
    }
    if (options.search) renderMain();
  }
  function setPage(page) {
    state.page=page;
    if(page==='sources')state.sourceMode='checklist';
    state.sourceFocus=null;
    $('#person-panel').classList.remove('open');
    renderMain();
    window.scrollTo({top:0,behavior:'instant'});
  }

  function renderMain() {
    const labels={generations:['THE MALTAIS FAMILY ATLAS','Our family, through the generations'],stories:['IN THEIR OWN WORDS','Family stories'],album:['FACES, FAMILIES & THE PLACES THEY CALLED HOME','The family photo album'],places:['THE PLACES IN THE RECORDS','Across places and time'],documents:['THE FAMILY DOCUMENT COLLECTION','The paper trail'],sources:['THE RESEARCH COLLECTION','The source archive']};
    $('#page-kicker').textContent=labels[state.page][0];
    $('#page-title').textContent=labels[state.page][1];
    $$('.nav-button').forEach(button=>{
      const active=button.dataset.page===state.page;
      button.classList.toggle('active',active);
      if (active) button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    });
    const family=state.page==='generations';
    $('#main-layout').dataset.page=state.page;
    $('#generation-summary').hidden=!family || state.view!=='fan';
    $('#family-tools').hidden=!family;
    $('#root-line').hidden=!family || state.view==='patrilines';
    $('#family-footer').hidden=!family || state.view==='patrilines';
    $('.generation-control').hidden=['timeline','patrilines'].includes(state.view);
    const generationLimit=state.view==='pedigree'?8:MAX_GENERATIONS;
    $('#generation-count').innerHTML=Array.from({length:generationLimit-1},(_,i)=>`<option value="${i+2}">${i+2}</option>`).join('');
    $('#generation-count').value=String(state.generations);
    $('#root-name').textContent=state.root==='ROOT' ? 'All four branches' : people.get(state.root).name;
    $('#root-back').hidden=!state.history.length;
    $$('.view-switch button').forEach(button=>{
      const active=button.dataset.view===state.view;
      button.classList.toggle('selected',active);button.setAttribute('aria-pressed',String(active));
    });
    $$('.branch-filters button').forEach(button=>button.classList.toggle('current',button.dataset.branch===state.root));
    if (family) renderChart();
    else if (state.page==='stories') renderStories();
    else if (state.page==='album') renderAlbum();
    else if (state.page==='places') renderPlaces();
    else if (state.page==='documents') renderDocuments();
    else renderSources();
    linkPlaces($('#main'));
  }

  function svgElement(tag,attrs={},text) {
    const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
    Object.entries(attrs).forEach(([key,value])=>el.setAttribute(key,String(value)));
    if (text!==undefined) el.textContent=text;
    return el;
  }
  function polar(radius,angle,cx=560,cy=580) {
    const a=angle*Math.PI/180;
    return [cx-radius*Math.cos(a),cy-radius*Math.sin(a)];
  }
  function wedge(inner,outer,start,end) {
    const a=polar(outer,start),b=polar(outer,end),c=polar(inner,end),d=polar(inner,start);
    const large=end-start>180?1:0;
    return `M${a[0]},${a[1]} A${outer},${outer} 0 ${large} 1 ${b[0]},${b[1]} L${c[0]},${c[1]} A${inner},${inner} 0 ${large} 0 ${d[0]},${d[1]} Z`;
  }
  function wrappedName(name,maxChars) {
    const words=name.split(/\s+/);const lines=[];let line='';
    words.forEach(word=>{
      if (line && line.length+word.length+1>maxChars) {lines.push(line);line=word;}else line+=(line?' ':'')+word;
    });
    if (line) lines.push(line);
    return lines;
  }
  function renderChart() {
    if (state.page!=='generations') return;
    if (state.view==='patrilines') {renderPatrilines();return;}
    visibleSlots=ancestry(state.root,state.generations);
    if (state.view==='timeline') {renderTimeline();return;}
    if (state.view==='pedigree') {renderPedigree();return;}
    const target=$('#content-view');
    target.innerHTML='<div class="chart-viewer"><img class="homestead-background" src="'+asset('joseph-farm.jpg')+'" alt="" aria-hidden="true"><svg id="fan-svg" viewBox="0 0 1120 690" role="group" aria-label="Interactive ancestral fan chart. Select a person to open their details."></svg><div class="chart-controls"><button id="zoom-out" aria-label="Zoom out">−</button><span id="zoom-level" class="zoom-level">100%</span><button id="zoom-in" aria-label="Zoom in">+</button><button id="zoom-reset" class="reset-control" aria-label="Reset zoom and position">⌖</button><button id="chart-fullscreen" aria-label="Expand chart">⛶</button></div></div>';
    const svg=$('#fan-svg');
    const group=svgElement('g',{id:'fan-transform'});
    svg.appendChild(group);
    svg.classList.toggle('deep-fan',state.generations>8);
    const radii=[77];
    const deepWeights=[72,94,65,56,51,46,42,37,34,31,28,25].slice(0,state.generations);
    const deepTotal=deepWeights.reduce((total,width)=>total+width,0);
    const widths=state.generations===2?[150,313]:state.generations===3?[105,158,200]:state.generations===4?[86,126,128,123]:state.generations===5?[65,89,104,104,101]:state.generations===6?[78,92,80,74,72,67]:state.generations===7?[72,94,75,65,57,52,48]:state.generations===8?[72,94,65,56,51,46,42,37]:deepWeights.map(width=>width*463/deepTotal);
    widths.forEach(width=>radii.push(radii.at(-1)+width));
    // Join adjacent unknown positions in the deep view; every known position stays separate.
    const fanSlots=[];
    visibleSlots.filter(slot=>slot.depth>0).forEach(slot=>{
      const last=fanSlots.at(-1);
      if(state.generations>8&&!slot.id&&last&&!last.id&&last.depth===slot.depth&&(last.endIndex??last.index)+1===slot.index){last.endIndex=slot.index;return;}
      fanSlots.push({...slot});
    });
    fanSlots.forEach(slot=>{
      const person=people.get(slot.id);
      const count=2**slot.depth;
      const start=180*slot.index/count,end=180*((slot.endIndex??slot.index)+1)/count;
      const angle=(start+end)/2;
      const inner=radii[slot.depth-1],outer=radii[slot.depth];
      const selected=slot.id===state.selected;
      const node=svgElement('g',{'class':person?'person-segment':'unknown-segment','data-person':slot.id || '',tabindex:person?0:-1,role:person?'button':'img','aria-label':person?`${person.name}. ${person.birth_display || ''}. ${slot.link?.evidence_status || ''}`:`${(slot.endIndex??slot.index)-slot.index+1} ancestor positions awaiting research`});
      const shape=svgElement('path',{d:wedge(inner,outer,start,end),'class':`segment-shape${isWorking(slot.link)?' working-shape':''}${selected?' selected-shape':''}`,fill:person?branch(person).fill:'#eeece3','fill-opacity':slot.depth===1?.72:slot.depth===2?.78:.63});
      if (selected) shape.setAttribute('fill-opacity','1');
      node.appendChild(shape);
      if (person) node.appendChild(svgElement('title',{},`${person.name}\n${person.birth_display}\n${slot.link?.evidence_status || 'Family identified'}`));
      const shouldLabel=!!person;
      if (shouldLabel && (person || slot.depth<4)) {
        const pos=polar((inner+outer)/2,angle);
        const radial=slot.depth>=3;
        const compact=window.matchMedia('(max-width:650px)').matches;
        let fontSize=compact&&state.generations<=3?(slot.depth===1?34:slot.depth===2?32:27):state.generations<=4?(slot.depth===1?25:slot.depth===2?28:26):slot.depth===1?20:slot.depth===2?20:slot.depth===3?23:slot.depth===4?20:slot.depth===5?17:15;
        if(slot.depth===2&&person.display_name)fontSize*=.88;
        const limit=radial?Math.max(9,Math.floor((outer-inner-12)/(fontSize*.48))):slot.depth===1?12:15;
        const nameLines={P01:['Raymond','St. Jacques'],P02:['Anna Marie','Royer'],P03:['Thomas','Maltais'],P04:['Amanda','Lavigne']};
        let displayName=person?shortName(person):'Research pending';
        if(slot.depth>=5){const parts=displayName.split(/\s+dit(?:e)?\s+/i)[0].split(' ');const surname=parts.at(-2)==='St.'?parts.slice(-2).join(' '):parts.at(-1);displayName=parts.length>1?parts[0].charAt(0)+'. '+surname:displayName;}
        let lines=person && slot.depth===2 && nameLines[person.id] ? nameLines[person.id] : wrappedName(displayName,slot.depth===2?11:limit);
        if(radial&&slot.depth<=4){
          const dit=person.name.match(/^(.*?)\s+(dit|dite)\s+(.+)$/i);
          if(dit){
            const base=dit[1].split(/\s+/);const surname=base.at(-2)==='St.'?base.splice(-2).join(' '):base.pop();
            lines=[base.join(' '),surname,dit[2]+' '+dit[3]].filter(Boolean);
          }
        }
        if(slot.depth>=5)lines=[displayName];
        const longest=Math.max(...lines.map(line=>line.length));
        const arcLength=(inner+outer)/2*(end-start)*Math.PI/180;
        const arcSpace=Math.max(.1,arcLength-Math.min(5,arcLength*.16));
        const fitFont=radial?Math.min(fontSize,(outer-inner-14)/Math.max(1,longest*.59),arcSpace/(lines.length*1.13+.3)):fontSize;
        const rotation=radial?(angle<=90?angle:angle-180):0;
        const text=svgElement('text',{x:0,y:0,'text-anchor':'middle','class':`segment-label${selected?' selected-label':''}${!person?' unknown-label':''}`,'font-size':fitFont,transform:`translate(${pos[0]},${pos[1]}) rotate(${rotation})`});
        lines.forEach((line,index)=>text.appendChild(svgElement('tspan',{x:0,y:(index-(lines.length-1)/2)*fitFont*1.13+fitFont*.33},line)));
        node.appendChild(text);
      }
      group.appendChild(node);
    });
    const root=people.get(state.root);
    const rootNode=svgElement('g',{class:'person-segment',tabindex:0,role:'button','data-person':root.id,'aria-label':root.name});
    rootNode.appendChild(svgElement('circle',{cx:560,cy:580,r:77,fill:'#fffaf0',stroke:'#cbbdaa','stroke-width':1.5}));
    const rootLines=wrappedName(shortName(root),10);
    const rootFont=window.matchMedia('(max-width:650px)').matches?43:31;
    rootLines.forEach((line,index)=>rootNode.appendChild(svgElement('text',{x:560,y:580+(index-(rootLines.length-1)/2)*rootFont*1.05+rootFont*.32,'text-anchor':'middle',class:'root-label','font-size':rootFont},line)));
    group.appendChild(rootNode);
    bindChartNodes(svg);
    const known=visibleSlots.filter(slot=>slot.depth>0&&slot.id).length;
    const working=visibleSlots.filter(slot=>slot.depth>0&&slot.id&&isWorking(slot.link)).length;
    $('#generation-summary').innerHTML=`<span><strong>${state.generations} ancestor generations</strong>${state.root==='ROOT'?` · ${state.generations+1} including you`:''} · ${known} named positions · ${working} provisional links</span><span class="generation-actions">${state.generations<MAX_GENERATIONS?'<button id="show-more-generations">Show two more generations</button>':''}${state.generations<MAX_GENERATIONS-1?'<button id="show-all-generations">Show all 12</button>':''}</span>`;
    $('#show-more-generations')?.addEventListener('click',()=>setGenerations(state.generations+2));
    $('#show-all-generations')?.addEventListener('click',()=>setGenerations(MAX_GENERATIONS));
    applyTransform();
    bindPanZoom(svg);
    $('#zoom-in').onclick=()=>zoomBy(1.25);
    $('#zoom-out').onclick=()=>zoomBy(.8);
    $('#zoom-reset').onclick=()=>{state.zoom=1;state.panX=0;state.panY=0;applyTransform();};
    $('#chart-fullscreen').onclick=async()=>{
      try {if(document.fullscreenElement)await document.exitFullscreen();else await $('.chart-viewer').requestFullscreen();}
      catch {toast('Use the zoom controls to enlarge the chart.');}
    };
    $('#chart-hint').textContent=state.generations>8?'The outer rings are tiny: point there and zoom, or drag to explore. Select a segment for its full name and records. Pale gaps are ancestors still to research.':state.generations>4?'Outer names are abbreviated. Zoom or select a person for the full name. Dashed edges mark provisional links.':'Select a name to open its records. Dashed edges mark working parent links.';
  }
  let suppressClick=false;
  function bindChartNodes(svg) {
    $$('[data-person]',svg).forEach(node=>{
      if (!node.dataset.person) return;
      node.addEventListener('click',()=>{if(!suppressClick)selectPerson(node.dataset.person);});
      node.addEventListener('keydown',event=>{
        if(event.key==='Enter'||event.key===' '){event.preventDefault();selectPerson(node.dataset.person);}
      });
    });
  }
  function applyTransform() {
    const group=$('#fan-transform');
    if(group)group.setAttribute('transform',`translate(${state.panX},${state.panY}) translate(560,580) scale(${state.zoom}) translate(-560,-580)`);
    if($('#zoom-level'))$('#zoom-level').textContent=`${Math.round(state.zoom*100)}%`;
  }
  function zoomBy(factor,anchor={x:560,y:345}) {
    const prior=state.zoom;
    state.zoom=Math.max(.7,Math.min(MAX_ZOOM,state.zoom*factor));
    const ratio=state.zoom/prior;
    state.panX=anchor.x-560-(anchor.x-560-state.panX)*ratio;
    state.panY=anchor.y-580-(anchor.y-580-state.panY)*ratio;
    if((prior<1.5&&state.zoom>=1.5)||(prior>=1.5&&state.zoom<1.5))renderChart();else applyTransform();
  }
  function bindPanZoom(svg) {
    const pointers=new Map();let initial=null;
    const position=event=>{
      const point=svg.createSVGPoint();point.x=event.clientX;point.y=event.clientY;
      return point.matrixTransform(svg.getScreenCTM().inverse());
    };
    const begin=()=>{
      const values=[...pointers.values()];
      initial={points:values.map(p=>({x:p.x,y:p.y})),panX:state.panX,panY:state.panY,zoom:state.zoom};
    };
    svg.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;
      pointers.set(event.pointerId,position(event));begin();suppressClick=false;
      // Pointer capture begins with a drag so a tap retains its person target.
    });
    svg.addEventListener('pointermove',event=>{
      if(!pointers.has(event.pointerId)||!initial)return;
      pointers.set(event.pointerId,position(event));
      const values=[...pointers.values()];
      if(values.length===1){
        const dx=values[0].x-initial.points[0].x,dy=values[0].y-initial.points[0].y;
        if(Math.abs(dx)+Math.abs(dy)>6){suppressClick=true;svg.classList.add('dragging');if(!svg.hasPointerCapture(event.pointerId))svg.setPointerCapture(event.pointerId);}
        state.panX=initial.panX+dx;state.panY=initial.panY+dy;
      } else if(values.length===2 && initial.points.length===2){
        suppressClick=true;
        const distance=Math.hypot(values[0].x-values[1].x,values[0].y-values[1].y);
        const oldDistance=Math.hypot(initial.points[0].x-initial.points[1].x,initial.points[0].y-initial.points[1].y);
        state.zoom=Math.max(.7,Math.min(MAX_ZOOM,initial.zoom*distance/Math.max(1,oldDistance)));
        const ratio=state.zoom/initial.zoom;
        const oldMid={x:(initial.points[0].x+initial.points[1].x)/2,y:(initial.points[0].y+initial.points[1].y)/2};
        const newMid={x:(values[0].x+values[1].x)/2,y:(values[0].y+values[1].y)/2};
        state.panX=newMid.x-560-(oldMid.x-560-initial.panX)*ratio;
        state.panY=newMid.y-580-(oldMid.y-580-initial.panY)*ratio;
      }
      applyTransform();
    });
    function end(event){pointers.delete(event.pointerId);svg.classList.remove('dragging');if(pointers.size)begin();else initial=null;setTimeout(()=>{suppressClick=false;},0);}
    svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
    svg.addEventListener('wheel',event=>{event.preventDefault();zoomBy(event.deltaY<0?1.08:1/1.08,position(event));},{passive:false});
  }

  function renderPatrilines() {
    const starts=['P03','P10','P01','P02','P04'];
    const lines=starts.map(id=>{
      const chain=[];const seen=new Set();let current=id;
      while(current && people.has(current) && !seen.has(current) && chain.length<30){
        seen.add(current);const link=parentLinks.get(current)?.father;
        chain.push({person:people.get(current),link});current=link?.parent_id;
      }
      return {root:people.get(id),chain,note:(DATA.patrilineal_lines || []).find(line=>line.root_person_id===id)};
    });
    $('#content-view').innerHTML=`<div class="patriline-intro"><p class="page-intro">Follow the Maltais, Gobeil, St. Jacques, Royer and Lavigne father-to-father lines, from Beaumont to the oldest person supported by the research. Select a name to see its story, documents and evidence.</p><p class="small-note">These are family-name lines. A source can document an early ancestor while the generations connecting us to that ancestor still need verification. Dashed joins mark provisional parent links.</p></div><div class="patriline-grid">${lines.map(({root,chain,note})=>`<article class="patriline-card"><div class="patriline-photo"><img src="${asset(PHOTOS[root.id].file)}" alt="${escape(PHOTOS[root.id].caption)}"><span class="patriline-family">${escape(root.id==='P10'?'Gobeil':familyName(root.branch))}</span></div><div class="patriline-heading"><h2>${escape(root.name.split(' ')[0])}’s paternal line</h2><p>${chain.length} named people · ${chain.length-1} father links</p></div><ol class="patriline-chain">${chain.map(({person,link},i)=>`<li class="${i>0&&isWorking(chain[i-1].link)?'working-join':''} ${person.added_in==='patrilineal-2026-12-02'?'new-line-person':''}"><button data-line-person="${person.id}" class="${state.selected===person.id?'selected':''}" aria-pressed="${state.selected===person.id}"><strong>${escape(person.name)}</strong>${lifeYears(person)?`<span>${escape(lifeYears(person))}</span>`:''}${person.added_in==='patrilineal-2026-12-02'?'<small>Newly added</small>':''}</button></li>`).join('')}</ol><div class="patriline-end"><p>${escape(note?.stop_note || 'The line stops where the reviewed sources stop. Earlier parentage remains open research.')}</p><button class="outline-button" data-line-fan="${root.id}">Explore this branch in the fan chart</button></div></article>`).join('')}</div>`;
    $$('[data-line-person]').forEach(button=>button.onclick=()=>{state.detail='story';selectPerson(button.dataset.linePerson);});
    $$('[data-line-fan]').forEach(button=>button.onclick=()=>{state.view='fan';state.generations=state.fanGenerations;chooseRoot(button.dataset.lineFan);});
    linkPlaces($('#content-view'));
  }

  function renderPedigree() {
    const depth=state.generations;
    const slots=ancestry(state.root,depth);
    const height=Math.max(480,2**depth*68);
    const width=(depth+1)*210;
    $('#content-view').innerHTML=`<div class="pedigree-viewer"><svg id="pedigree-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="group" aria-label="Ancestral pedigree diagram"></svg></div>`;
    const svg=$('#pedigree-svg');
    const positions=new Map();
    slots.forEach(slot=>positions.set(`${slot.depth}-${slot.index}`,{x:slot.depth*210+10,y:(slot.index+.5)*height/(2**slot.depth)}));
    slots.filter(slot=>slot.depth>0).forEach(slot=>{
      const parent=positions.get(`${slot.depth}-${slot.index}`),child=positions.get(`${slot.depth-1}-${Math.floor(slot.index/2)}`);
      svg.appendChild(svgElement('path',{d:`M${child.x+182},${child.y} H${child.x+195} V${parent.y} H${parent.x}`,class:'pedigree-line','stroke-dasharray':isWorking(slot.link)?'4 4':'none'}));
    });
    slots.forEach(slot=>{
      const p=people.get(slot.id);const point=positions.get(`${slot.depth}-${slot.index}`);
      const group=svgElement('g',{class:`pedigree-node${state.selected===slot.id?' selected':''}`,'data-person':slot.id || '',tabindex:p?0:-1,role:p?'button':'img','aria-label':p?p.name:'Parent awaiting research'});
      group.appendChild(svgElement('rect',{x:point.x,y:point.y-27,width:182,height:54,rx:3}));
      group.appendChild(svgElement('rect',{x:point.x,y:point.y-27,width:4,height:54,fill:p?branch(p).fill:'#ddd',stroke:'none'}));
      const lines=wrappedName(p?shortName(p):'Research pending',22);
      lines.slice(0,2).forEach((line,i)=>group.appendChild(svgElement('text',{x:point.x+15,y:point.y+(i-(lines.length-1)/2)*18+5},line)));
      svg.appendChild(group);
    });
    bindChartNodes(svg);
    $('#chart-hint').textContent='Scroll across the pedigree to follow parents. Dashed lines mark working links.';
  }
  function renderTimeline() {
    const ids=ancestorsOf(state.root);
    const events=EVENTS.filter(event=>ids.has(event.id));
    $('#content-view').innerHTML=`<p class="page-intro">Events recorded along the displayed family branches. Earlier candidate ancestors retain their research status.</p><div class="timeline">${events.map(event=>`<div class="timeline-item"><span class="timeline-year">${event.year}</span><button class="timeline-event" data-event-person="${event.id}"><strong>${escape(event.title)}</strong><small>${escape(event.detail)}</small>${event.review?'<span class="event-review">Connecting family line under review</span>':''}</button></div>`).join('')}</div>${events.length?'':'<p class="empty-message">Event details for this branch are still being gathered. Open a person’s records to see the current evidence.</p>'}`;
    $$('[data-event-person]').forEach(button=>button.onclick=()=>selectPerson(button.dataset.eventPerson));
    $('#chart-hint').textContent='Select an event to open its person and source records.';
  }

  function personEvidence(person) {
    if(person.id==='ROOT'||person.id==='MOTHER'||person.id==='FATHER')return {label:person.id==='ROOT'?'Family starting point':'Name awaiting confirmation',review:false};
    if(['P03','P08','P09','P10'].includes(person.id))return {label:'Original parish record linked',review:false};
    if(['P06','P07'].includes(person.id))return {label:person.id==='P07'?'Birth date under review':'Original census linked',review:person.id==='P07'};
    if(['P33','P34'].includes(person.id))return {label:'Census household candidate linked',review:true};
    if(person.id!=='P12'&&RECORDS.some(r=>r.people.includes(person.id)&&r.type==='Original census page'))return {label:'Original census linked',review:false};
    if(['P01','P02','P04','P11','P12','P15','P16','P25','P26','P27','P28','P33','P34'].includes(person.id))return {label:person.id==='P12'?'Birth and identity under review':'Beaumont history linked',review:person.id==='P12'};
    if(person.family_scope==='Wider family')return {label:'Wider family · Beaumont history',review:false};
    if(RECORDS.some(r=>r.people.includes(person.id)&&r.type==='Original parish record'))return {label:'Original parish record linked',review:false};
    return {label:'Provisional ancestral link',review:true};
  }
  function lifeYears(person) {
    const dates={P01:'1916 – 1991',P02:'1918 – 2011',P03:'1899 – 1975/76',P04:'1906 – 1998',P08:'1881 – 1923',P09:'1864 – 1934',P10:'1875 – 1961',P11:'1869 – 1959',P06:'1891 – 1952'};
    if(dates[person.id])return dates[person.id];
    const reportedYears=[...new Set(person.birth_display.match(/\b(1[0-9]\d{2}|20\d{2})\b/g)||[])];
    if(reportedYears.length>1)return 'Birth '+reportedYears.join(' / ')+' · under review';
    const year=person.birth_display.match(/\b(1[0-9]\d{2}|20\d{2})\b/);
    const died=person.death_display.match(/\b(1[0-9]\d{2}|20\d{2})\b/);
    return year?`${year[0]}${died?' – '+died[0]:''} · reported dates`:died?`Died ${died[0]} · reported date`:'';
  }
  function renderPanel() {
    const person=people.get(state.selected);const photo=PHOTOS[person.id];const color=branch(person);const evidence=personEvidence(person);
    let label=person.id==='P03'?'<span class="evidence-label review">Death date under review</span>':`<span class="evidence-label ${evidence.review?'review':''}">${escape(evidence.label)}</span>`;
    const panel=$('#person-panel');const open=panel.classList.contains('open');
    panel.innerHTML=`<button class="panel-close circle-button" type="button" aria-label="Close person details">×</button>${photo?`<button class="photo-button" data-photo-person="${person.id}" aria-label="Enlarge photograph of ${escape(person.name)}"><img class="person-photo ${photo.portrait?'portrait':''}" src="${asset(photo.file)}" alt="${escape(photo.caption)}"></button><p class="photo-caption">${escape(photo.caption)}</p>`:`<div class="person-placeholder" aria-hidden="true">${escape(person.name.charAt(0))}<span>Maltais family archive</span></div>`}<p class="person-branch"><i class="swatch ${color.swatch}" aria-hidden="true"></i>${escape(familyName(person.branch))}</p><h2 class="person-name">${escape(person.name)}</h2>${person.aliases?`<div class="name-variants"><p class="section-label">Also known as</p><p>${escape((person.display_aliases || [person.aliases]).join(' · '))}</p>${person.display_name&&person.recorded_name!==person.name?`<p class="recorded-name">Recorded name: ${escape(person.recorded_name)}</p>`:''}${person.name_variant_note?`<details><summary>About these names</summary><p>${escape(person.name_variant_note)}</p></details>`:''}</div>`:''}${lifeYears(person)?`<p class="person-years">${escape(lifeYears(person))}</p>`:''}${label}<div class="person-actions"><button id="explore-person" class="outline-button">Explore ancestors</button><button id="person-records" class="outline-button">View documents</button></div>${SOURCE_CHECKLIST.byPerson.has(person.id)?`<button class="person-checklist-link text-link" id="person-checklist">Check source coverage</button>`:''}<div class="detail-tabs" role="group" aria-label="Person details"><button data-detail="story" class="${state.detail==='story'?'active':''}" aria-pressed="${state.detail==='story'}">Story</button><button data-detail="records" class="${state.detail==='records'?'active':''}" aria-pressed="${state.detail==='records'}">Records</button><button data-detail="notes" class="${state.detail==='notes'?'active':''}" aria-pressed="${state.detail==='notes'}">My notes</button></div><div id="detail-content" class="detail-content"></div>`;
    if(open)panel.classList.add('open');
    $('.panel-close',panel).onclick=()=>panel.classList.remove('open');
    if(photo)$('[data-photo-person]',panel).onclick=()=>{const albumPhoto=ALBUM.find(item=>item.file===photo.file);if(albumPhoto)showAlbumPhoto(albumPhoto.id);else showImage(photo.file,person.name,photo.caption,photo.source_id || 'S01');};
    if($('#person-checklist'))$('#person-checklist').onclick=()=>openChecklist(person.id);
    $('#explore-person').onclick=()=>{
      state.page='generations';if(state.view==='patrilines'){state.view='fan';state.generations=state.fanGenerations;}chooseRoot(person.id);
      panel.classList.remove('open');
      $('#main').focus({preventScroll:true});
    };
    $('#person-records').onclick=()=>{state.detail='records';renderPanel();};
    $$('[data-detail]',panel).forEach(button=>button.onclick=()=>{state.detail=button.dataset.detail;renderPanel();});
    renderDetail(person);
    linkPlaces(panel);
  }
  function renderDetail(person) {
    const target=$('#detail-content');
    if(state.detail==='notes') {
      target.innerHTML=`<label class="notes-label" for="person-notes">Your notes about ${escape(person.name)}</label><textarea id="person-notes" class="notes-input" placeholder="Add a memory, a question, or a detail to check…"></textarea><p id="notes-status" class="notes-status">Saved in this browser. Export research to keep a copy.</p>`;
      const input=$('#person-notes');input.value=typeof state.notes[person.id]==='string'?state.notes[person.id]:'';
      input.addEventListener('input',()=>{
        state.notes[person.id]=input.value;
        try{localStorage.setItem('maltais-atlas-notes-v1',JSON.stringify(state.notes));$('#notes-status').textContent='Saved in this browser.';}
        catch{$('#notes-status').textContent='Browser storage is unavailable. Export research to keep these notes.';}
      });return;
    }
    if(state.detail==='records') {
      const records=RECORDS.filter(record=>record.people.includes(person.id));
      const linked=LINKED_DOCUMENTS.filter(record=>record.people.includes(person.id));
      const related=(person.source_ids || []).map(id=>sources.get(id)).filter(Boolean);
      target.innerHTML=`${linked.map(linkedDocumentCard).join('')}${records.map(record=>`<button class="record-card" data-record="${RECORDS.indexOf(record)}"><img loading="lazy" src="${asset(record.file)}" alt="Preview of ${escape(record.title)}"><span><strong>${escape(record.title)}</strong><small>${escape(record.date)}</small><span class="record-type">${escape(record.type)}</span></span></button>`).join('')}${records.length||linked.length?'':'<p class="small-note">Original images for this person are a research target. The linked references below show the current evidence.</p>'}${related.length?'<p class="section-label">Linked references</p><div class="source-list-compact">'+related.map(source=>`<button data-source-id="${source.id}">${escape(source.title)}<small>${source.id} · ${escape(source.type)}</small></button>`).join('')+'</div>':''}`;
      bindRecordButtons(target);bindSourceButtons(target);return;
    }
    const story=STORIES[person.id];
    const links=orderedParents(person.id).filter(Boolean);
    const claims=DATA.claims.filter(claim=>claim.person_ids.includes(person.id) && /conflict|candidate|contradicted/i.test(claim.status));
    target.innerHTML=`${story?`<p>${escape(story.intro)}</p><p>${escape(story.more)}</p><span class="source-inline">${escape(story.source)}</span>${story.evidence?`<p class="small-note story-evidence">${escape(story.evidence)}</p>`:""}${story.source_ids?.length?`<div class="story-source-links">${story.source_ids.map(id=>`<button class="text-link" data-source-id="${escape(id)}">${escape(id)}: ${escape(sources.get(id)?.title || id)}</button>`).join("<br>")}</div>`:""}`:`<p>${escape(person.notes)}</p>`}<p class="section-label">In the record</p><dl class="person-facts">${person.birth_display?`<div><dt>Birth</dt><dd>${escape(person.birth_display)}</dd></div>`:''}${person.death_display?`<div><dt>Death</dt><dd>${escape(person.death_display)}</dd></div>`:''}${person.birth_place?`<div><dt>Birthplace</dt><dd>${escape(person.birth_place)}</dd></div>`:''}${person.death_place?`<div><dt>Place of death</dt><dd>${escape(person.death_place)}</dd></div>`:''}${person.occupation?`<div><dt>Occupation</dt><dd>${escape(person.occupation)}</dd></div>`:''}${story?.place?`<div><dt>Place</dt><dd>${escape(story.place)}</dd></div>`:''}${story?.spouse?`<div><dt>Marriage</dt><dd><button class="text-link" data-related="${story.spouse}">${escape(story.marriage)}</button></dd></div>`:''}${links.length?`<div><dt>Parents in this research</dt><dd class="parent-links">${links.map(link=>`<button class="text-link" data-related="${link.parent_id}">${escape(people.get(link.parent_id)?.name || '')}</button>`).join('')}</dd></div>`:''}</dl>${links.some(isWorking)?'<p class="small-note" style="margin-top:14px">The parent relationship is provisional. Open Records for its source and caveats.</p>':''}${claims.length?`<p class="section-label">${person.id==='P07'?'Evidence note':'Research question'}</p><p class="small-note">${person.id==='P03'?'The book records June 1976 for Thomas’s death. A cemetery-index candidate gives 1975. The original death notice or inscription is still needed.':person.id==='P06'?'The online tree gives 1881. The original 1901 census and Robert’s chart give 1891.':person.id==='P07'?'The original Saint-Charles baptism S297 establishes 30 July 1871 as Alphonse’s birth date. Earlier conflicting book and census reports remain documented; they are superseded by the original for this date.':person.id==='P12'?'Hélène’s estimated year differs across sources. Nellie LeBlanc in the 1901 household is a candidate identity.':escape(claims[0].notes || claims[0].value)}</p>`:''}`;
    if(links.length){
      const evidence=document.createElement('details');evidence.className='link-evidence';
      evidence.innerHTML='<summary>Evidence for these parent links</summary>'+links.map(link=>`<p><strong>${escape(people.get(link.parent_id)?.name)}</strong><br>${escape(link.evidence_status)}${link.locator?'<br>'+escape(link.locator):''}${link.caveat?'<br>'+escape(link.caveat):''}</p><div>${(link.source_ids||[]).map(id=>`<button class="text-link" data-source-id="${id}">${id}: ${escape(sources.get(id)?.title || '')}</button>`).join('<br>')}</div>`).join('');
      target.appendChild(evidence);bindSourceButtons(evidence);
    }
    bindSourceButtons(target);
    $('[data-related]',target).forEach(button=>button.onclick=()=>selectPerson(button.dataset.related));
  }
  function bindRecordButtons(root=document) {
    const sequence=[...new Set($$('[data-record]',root).map(button=>Number(button.dataset.record)))];
    $$('[data-record]',root).forEach(button=>button.onclick=()=>{
      const record=RECORDS[Number(button.dataset.record)];
      showRecord(Number(button.dataset.record),sequence);
    });
  }
  function bindSourceButtons(root=document) {
    $$('[data-source-id]',root).forEach(button=>button.onclick=()=>openSource(button.dataset.sourceId));
  }
  function showRecord(index, sequence) {
    const record=RECORDS[index];if(!record)return;
    readerSequence=record.group?RECORDS.map((r,i)=>({r,i})).filter(({r})=>r.group===record.group).sort((a,b)=>a.r.page-b.r.page).map(({i})=>i):sequence || (readerSequence.includes(index)?readerSequence:RECORDS.map((_,i)=>i));
    activeRecord=index;
    showImage(record.file,record.title,record.date,record.source,record);
  }
  function readerScale() {
    $('#dialog-image').style.width=`${readerZoom*100}%`;
    $('#document-zoom-level').textContent=`${Math.round(readerZoom*100)}%`;
  }
  function showImage(file,title,caption,sourceId,record=null) {
    const source=sources.get(sourceId);
    const dialog=$('#image-dialog');
    if(!dialog.open)lastImageFocus=document.activeElement;
    if(!record){activeRecord=-1;readerSequence=[];}
    readerZoom=1;
    $('#image-dialog-title').textContent=title;$('#image-dialog-caption').textContent=caption;
    $('.dialog-top .eyebrow').textContent=record?.photo?'THE PHOTO ALBUM':'THE DOCUMENT READER';
    $('#dialog-image').src=asset(file);$('#dialog-image').alt=title;
    readerScale();
    $('.image-stage').scrollTop=0;$('.image-stage').scrollLeft=0;
    $('#image-credit').textContent=source?`${source.id} · ${source.type}`:'';
    const originalUrl=record?.original_url || source?.url;
    $('#original-link').href=originalUrl || '#';$('#original-link').hidden=!originalUrl;
    $('#image-download').href=asset(file);$('#image-download').download=file;
    const names=(record?.people || []).map(id=>people.get(id)).filter(Boolean);
    const reading=record?.reading || (sourceId==='S01'?'Photograph cropped from the uploaded Beaumont history. The caption identifies the people or setting; the complete page is available in Documents.':source?.evaluation || '');
    $('#record-context').innerHTML=`<h3>${record?.photo?'About this photograph':'Reading this document'}</h3>${record?.identity_note?`<p class="identity-notice"><strong>Conflicting identification</strong><br>${escape(record.identity_note)}</p>`:''}<p>${escape(reading)}</p>${record?.comparison_file?`<button class="outline-button" id="photo-comparison">Compare the Beaumont portraits</button>`:''}${record?.photo?'<p class="reader-transcription-note">'+escape(record.rights)+'</p>':'<p class="reader-transcription-note">This note summarizes the source. It is not a complete transcription.</p>'}${record?.fullPage?`<button class="outline-button" id="photo-source-page">Read the full book page</button>`:''}${names.length?`<p class="reader-section-label">${record?.photo?'People pictured':'People connected'}</p><div class="document-person-list">${names.map(person=>`<button data-reader-person="${person.id}">${escape(person.name)}</button>`).join('')}</div>`:''}${record?.connected_people?.length?`<p class="reader-section-label">Connected through</p><div class="document-person-list">${record.connected_people.map(id=>`<button data-reader-person="${id}">${escape(people.get(id)?.name || '')}</button>`).join('')}</div>`:''}${source?`<p class="reader-section-label">Citation</p><p class="source-identifier">${escape(source.id)} · ${escape(source.title)}</p><p>${escape(record?.citation || source.locator)}</p><p class="reader-section-label">Evidence limits</p><p>${escape(source.evaluation)}</p>`:''}`;
    $('#record-context').scrollTop=0;
    $('#photo-comparison')?.addEventListener('click',()=>showImage(record.comparison_file,record.comparison_title,record.comparison_caption,record.comparison_source,{reading:'The printed caption names the woman as Marie-Louise Royer and the man as Alphonse Royer. The woman’s portrait is also preserved as PAA A8397 under a conflicting Célestine label. The family identification follows this caption; the archival discrepancy remains documented.',people:['P08','P07'],citation:'Beaumont history, printed p.470; PDF p.474.',fullPage:'book-474.jpg'}));
    $('#photo-source-page')?.addEventListener('click',()=>showRecord(RECORDS.findIndex(r=>r.file===record.fullPage)));
    $$('[data-reader-person]').forEach(button=>button.onclick=()=>{dialog.close();state.detail='records';selectPerson(button.dataset.readerPerson);});
    const position=readerSequence.indexOf(activeRecord);
    $('.reader-pages').hidden=activeRecord<0;
    $('#document-position').textContent=`${position+1} / ${readerSequence.length}`;
    $('#document-previous').disabled=position<=0;$('#document-next').disabled=position>=readerSequence.length-1;
    $('#document-previous').onclick=()=>showRecord(readerSequence[position-1]);
    $('#document-next').onclick=()=>showRecord(readerSequence[position+1]);
    if(!dialog.open){dialog.showModal();$('#close-image').focus();}
    linkPlaces(dialog);
  }
  $('#document-zoom-in').onclick=()=>{readerZoom=Math.min(4,readerZoom+.25);readerScale();};
  $('#document-zoom-out').onclick=()=>{readerZoom=Math.max(.5,readerZoom-.25);readerScale();};
  $('#document-fit').onclick=()=>{readerZoom=1;readerScale();$('.image-stage').scrollTop=0;$('.image-stage').scrollLeft=0;};
  function openSource(id) {
    state.page='sources';state.sourceMode='archive';state.sourceFocus=id;state.sourceQuery='';state.sourceFilter='all';
    $('#person-panel').classList.remove('open');renderMain();
    // renderMain retains this explicit reference selection.
    requestAnimationFrame(()=>$('#source-'+id)?.scrollIntoView({behavior:'smooth',block:'center'}));
  }

  function renderStories() {
    const cards=[
      {"id":"P45","photo":"Joseph-Maltais-Luce-Gauthier-Marriage-1845.jpg","eyebrow":"MALTAIS · SAGUENAY MILLS","title":"The mill-building family","text":"François and Joseph: mill history alongside an original-record family connection.","document":true,"alt":"Joseph Maltais’s 1845 marriage, naming François as father","image_note":"Document: Joseph’s 1845 marriage."},
      {"id":"P460","photo":"Jacques-Cheval-burial-1757-source-page1.jpg","eyebrow":"ST. JACQUES · MONTRÉAL","title":"A wigmaker at the harbour","text":"Jacques-Joseph Cheval’s career in Montréal and the marriage records that connect him to Tournai.","document":true,"alt":"Published reproduction of Jacques Cheval’s 1757 burial","image_note":"Document: published burial reproduction."},
      {"id":"P456","photo":"rivard-1648-engagement.jpg","eyebrow":"LAVIGNE / RIVARD · 1648","title":"Three years in New France","text":"Nicolas Rivard’s surviving service agreement gives a concrete starting point for a migration story.","document":true,"alt":"Nicolas Rivard’s 1648 service contract copy","image_note":"Document: contract copy; ship unknown."},
      {"id":"P66","photo":"Marie-Targer-Baptism-1642.jpg","eyebrow":"ROYER · LA ROCHELLE","title":"Marie Targer’s Atlantic beginning","text":"A Protestant baptism, royal-sponsored migration and a marriage contract to retrieve.","document":true,"alt":"Marie Targer’s baptism excerpt supplied by Fichier Origine","image_note":"Document: baptism excerpt; full leaf not supplied."},
      {id:'P05',photo:'joseph-nellie.jpg',eyebrow:'GREAT-GRANDPARENTS · 1910',title:'Joseph & Nellie',text:'A wedding photograph, a 1912 home and a family account written by Raymond and Anna Marie.'},
      {id:'P09',photo:'adelard-family.jpg',eyebrow:'BAGOTVILLE TO BEAUMONT · 1907',title:'Adélard & Alice',text:'Their family portrait and the shared journey west with the Villeneuve family.'},
      {id:'P11',photo:'albert-family.jpg',eyebrow:'THE LAVIGNE FAMILY · BEAUMONT',title:'Albert & Hélène',text:'A piano brought west, winter market journeys and a household built on teamwork.'},
      {id:'P27',photo:'frederic-family.jpg',eyebrow:'MINNESOTA TO BEAUMONT · 1894',title:'Frédéric & Amanda',text:'The family photograph that includes their daughter Hélène.'},
      {id:'P33',photo:'francois-angele.jpg',eyebrow:'THREE-TIMES-GREAT-GRANDPARENTS',title:'François & Angèle',text:'A portrait of the older Vallée generation and the history of the family farm.'},
      {id:'P03',photo:'thomas-family.jpg',eyebrow:'BEAUMONT · 1937',title:'Thomas & Amanda',text:'A log house near the Black Mud, two sets of twins, and a family account told through the Beaumont history.',wide:true},
      {id:'P01',photo:'raymond-anna.jpg',eyebrow:'BEAUMONT · 1937',title:'Raymond & Anna Marie',text:'A wedding trip to Viking and the story of a family rooted in Beaumont.'},
      {id:'P08',photo:'marie-louise.jpg',eyebrow:'SAINT-JOACHIM & BEAUMONT',title:'Marie-Louise Lessard',text:'An original baptism connects a Québec childhood to Anna Marie’s family story.'},
      {id:'P07',photo:'alphonse.jpg',eyebrow:'THE ROYER HOMESTEAD',title:'Alphonse Royer',text:'Farming, family care and a birth date still being reconciled.'},
      {id:'P04',photo:'thomas-farm.jpg',eyebrow:'THE FAMILY FARM · 1942',title:'Home on the farm',text:'Amanda’s account preserves the homes and work behind the family photographs.'}
    ];
    $('#content-view').innerHTML=`<p class="page-intro">Family stories from the Beaumont book, historical research and surviving records. Each story explains its evidence and any unverified ancestry links.</p><div class="story-grid">${cards.map(card=>`<button class="story-tile ${card.wide?'wide':''} ${card.document?'document':''}" data-story-person="${card.id}"><img src="${asset(card.photo)}" alt="${escape(card.alt || (card.title+' from the Beaumont history'))}"><div><small>${escape(card.eyebrow)}</small><h3>${escape(card.title)}</h3><p>${escape(card.text)}</p>${card.image_note?`<small class="story-image-note">${escape(card.image_note)}</small>`:""}</div></button>`).join('')}</div><p class="story-research-note">Beaumont photographs credit the 1985 history. Document images retain their archive credits. A documented historical person does not establish every intervening ancestry link; open each story for its sources and limits.</p>`;
    $$('[data-story-person]').forEach(button=>button.onclick=()=>{state.detail='story';selectPerson(button.dataset.storyPerson);});
  }
  function renderAlbum() {
    const namedPeople=new Set(ALBUM.flatMap(photo=>photo.person_ids));
    $('#content-view').innerHTML=`<div class="album-intro"><p class="page-intro">A place for the faces behind the family tree: ancestors, cousins and the wider family. Photographs from the Beaumont history and the Provincial Archives of Alberta, with their original descriptions, credits and family connections.</p><p class="album-tally"><strong>${ALBUM.length} photographs</strong><span>${namedPeople.size} linked family members</span><span>Homes, weddings & family gatherings</span></p></div><div class="document-filters album-filters"><label class="sr-only" for="album-search">Search photographs</label><input id="album-search" type="search" placeholder="Find a person, a family or a home" value="${escape(state.albumQuery)}"><label class="sr-only" for="album-branch">Photograph family branch</label><select id="album-branch"><option value="all">All families</option>${Object.keys(BRANCHES).map(name=>`<option value="${escape(name)}">${escape(familyName(name))}</option>`).join('')}</select><label class="sr-only" for="album-kind">Photograph subject</label><select id="album-kind"><option value="all">All photographs</option><option>People & families</option><option>Homes & farms</option></select><label class="sr-only" for="album-scope">Family connection</label><select id="album-scope"><option value="all">All family connections</option><option value="Ancestors">Ancestor photographs</option><option value="Wider family">Cousins & wider family</option></select><label class="sr-only" for="album-source">Photograph source</label><select id="album-source"><option value="all">All photo sources</option><option value="Beaumont">Beaumont history</option><option value="PAA">Provincial Archives of Alberta</option></select></div><p id="album-count" class="document-count" aria-live="polite"></p><div id="album-grid" class="album-grid"></div><p class="story-research-note">Each photograph is saved as a standalone image. Open a photograph to enlarge it or download a copy. Captions identify people from the cited descriptions. Conflicting identifications are flagged beside the image. Book photographs credit the Beaumont History Book Committee; archival copies retain their PAA reference numbers. PAA copies preserve the available online reference image, which may be smaller than an archival master.</p>`;
    $('#album-branch').value=state.albumBranch;$('#album-kind').value=state.albumKind;$('#album-scope').value=state.albumScope;$('#album-source').value=state.albumSource;
    $('#album-source').onchange=event=>{state.albumSource=event.target.value;renderAlbumCards();};
    $('#album-scope').onchange=event=>{state.albumScope=event.target.value;renderAlbumCards();};
    $('#album-search').oninput=event=>{state.albumQuery=event.target.value;renderAlbumCards();};
    $('#album-branch').onchange=event=>{state.albumBranch=event.target.value;renderAlbumCards();};
    $('#album-kind').onchange=event=>{state.albumKind=event.target.value;renderAlbumCards();};
    renderAlbumCards();
  }
  function renderAlbumCards() {
    const query=normalize(state.albumQuery);
    const photos=ALBUM.filter(photo=>
      (!query||normalize([photo.title,photo.caption_note,photo.relationship_note,photo.caption_transcription,photo.archive_label,photo.archive_reference,photo.identity_note,...(photo.described_people || []),...(photo.related_existing_person_ids || []).map(id=>people.get(id)?.name),...photo.person_ids.map(id=>people.get(id)?.name)].join(' ')).includes(query))&&
      (state.albumBranch==='all'||photo.branch===state.albumBranch||[...photo.person_ids,...(photo.related_existing_person_ids || [])].some(id=>people.get(id)?.branch===state.albumBranch))&&
      (state.albumKind==='all'||photo.kind===state.albumKind)&&
      (state.albumScope==='all'||(photo.scope || 'Ancestors')===state.albumScope)&&
      (state.albumSource==='all'||(photo.source_group || 'Beaumont')===state.albumSource));
    $('#album-count').textContent=`${photos.length} ${photos.length===1?'photograph':'photographs'} in this selection`;
    $('#album-grid').innerHTML=photos.map(photo=>`<article class="album-card"><button class="album-photo" data-album-photo="${photo.id}" aria-label="Enlarge ${escape(photo.title)}"><img loading="lazy" src="${asset(photo.file)}" alt="${escape(photo.title)} — ${escape(photo.archive_label || 'Beaumont history')}"></button><div class="album-card-body"><p class="album-caption-line">${escape(photo.branch)} family · ${escape(photo.source_locator || 'Beaumont, p.'+photo.printed_page)}</p><span class="album-connection">${escape(photo.scope==='Wider family'?'Cousins & wider family':'Ancestor photograph')}</span><h2><button data-album-photo="${photo.id}">${escape(photo.title)}</button></h2>${photo.identity_status?`<p class="identity-notice"><strong>${escape(photo.identity_status)}</strong><br>${escape(photo.identity_note)}</p>`:''}<p class="album-caption">${escape(photo.caption_note)}</p>${photo.relationship_note?`<p class="album-relationship">${escape(photo.relationship_note)}</p>`:''}<div class="document-person-list">${photo.person_ids.map(id=>`<button data-album-person="${id}">${escape(shortName(people.get(id)))}</button>`).join('')}</div>${photo.related_existing_person_ids?.length?`<p class="album-connected-label">Connected through</p><div class="document-person-list">${photo.related_existing_person_ids.map(id=>`<button data-album-person="${id}">${escape(shortName(people.get(id)))}</button>`).join('')}</div>`:''}<div class="album-actions"><button data-album-photo="${photo.id}">Open photograph</button>${photo.pdf_page?`<button data-album-page="${photo.pdf_page}">Full book page</button>`:`<a class="album-source-link" href="${escape(sources.get(photo.source_id)?.url || '#')}" target="_blank" rel="noopener noreferrer">Archive description</a>`}</div></div></article>`).join('') || '<p class="no-documents">No photographs match these filters. Try another name or family.</p>';
    $$('[data-album-photo]',$('#album-grid')).forEach(button=>button.onclick=()=>showAlbumPhoto(button.dataset.albumPhoto));
    $$('[data-album-person]',$('#album-grid')).forEach(button=>button.onclick=()=>{state.detail='story';selectPerson(button.dataset.albumPerson);});
    $$('[data-album-page]',$('#album-grid')).forEach(button=>button.onclick=()=>showRecord(RECORDS.findIndex(r=>r.file===`book-${button.dataset.albumPage}.jpg`)));
    linkPlaces($('#album-grid'));
  }
  function showAlbumPhoto(id) {
    const photo=ALBUM.find(p=>p.id===id);if(!photo)return;
    activeRecord=-1;readerSequence=[];
    showImage(photo.file,photo.title,photo.source_locator || `Beaumont history · printed p.${photo.printed_page} · PDF p.${photo.pdf_page}`,photo.source_id || 'S01',{
      photo:true,people:photo.person_ids,connected_people:photo.related_existing_person_ids || [],
      reading:[photo.caption_note,photo.relationship_note,photo.caption_transcription?(photo.archive_label?'Catalogue description: ':'Caption: ')+photo.caption_transcription:''].filter(Boolean).join(' '),rights:photo.rights,
      identity_note:photo.identity_note,comparison_file:photo.comparison_file,comparison_title:photo.comparison_title,
      comparison_source:photo.comparison_source,comparison_caption:photo.comparison_caption,
      fullPage:photo.full_page || (photo.pdf_page?`book-${photo.pdf_page}.jpg`:null),
      citation:photo.citation || `Beaumont History Book Committee, Beaumont: History of Beaumont and district, 1885–1960 (1985), printed p.${photo.printed_page}; uploaded PDF p.${photo.pdf_page}.`
    });
  }
  function mapPoint(lon,lat){return [(lon+145)/165*1000,(67-lat)/47*520];}
  function polygonPath(coordinates){return coordinates.map(ring=>ring.map((coord,index)=>{const p=mapPoint(coord[0],coord[1]);return `${index?'L':'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`;}).join(' ')+'Z').join(' ');}
  function renderPlaces() {
    const place=PLACES.find(p=>p.id===state.place) || PLACES[0];
    $('#content-view').innerHTML=`<p class="page-intro">Follow the places named in the records. French pioneer connections retain their provisional family links.</p><div class="place-map"><svg id="places-svg" viewBox="0 0 1000 520" role="group" aria-label="Map of family record locations in Canada, Wisconsin and France"></svg></div><p class="place-note">Dashed routes show research connections between places. Underlined place names open Google Maps.</p><div class="place-list" role="group" aria-label="Choose a place">${PLACES.map(p=>`<button class="${p.id===place.id?'active':''}" data-place="${p.id}">${escape(p.name)}</button>`).join('')}</div><div class="place-detail"><p class="eyebrow">${escape(place.region)}</p><h3>${escape(place.name)}</h3><p>${escape(place.text)}</p><div class="place-people">${place.people.map(id=>`<button data-place-person="${id}">${escape(shortName(people.get(id)))}</button>`).join('')}</div><a class="google-map-button" href="${googleMapURL(place.name+', '+place.region)}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></div>`;
    const svg=$('#places-svg');
    (window.ATLAS_COUNTRIES || []).forEach(geometry=>{
      const polygons=geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates;
      polygons.forEach(polygon=>svg.appendChild(svgElement('path',{d:polygonPath(polygon),class:'map-land'})));
    });
    [['Canada',-108,59],['United States',-109,39],['Atlantic Ocean',-43,39],['France',3,43]].forEach(([name,lon,lat])=>{const p=mapPoint(lon,lat);svg.appendChild(svgElement('text',{x:p[0],y:p[1],class:'map-label'},name));});
    const alberta=mapPoint(-113.416,53.35),quebec=mapPoint(-70.885,48.344),france=mapPoint(-1.752,48.408),wisconsin=mapPoint(-92.535,45.123);
    [ [alberta,quebec], [quebec,france], [wisconsin,alberta] ].forEach(([a,b])=>svg.appendChild(svgElement('path',{d:`M${a[0]},${a[1]} Q${(a[0]+b[0])/2},${Math.min(a[1],b[1])-65} ${b[0]},${b[1]}`,class:'map-route'})));
    PLACES.filter(p=>p.marker).forEach(p=>{
      const point=mapPoint(p.lon,p.lat);const active=p.id===place.id || (['rochelle','cosme'].includes(place.id)&&p.id==='combourg') || (place.id==='joachim'&&p.id==='quebec');
      const g=svgElement('g',{class:'map-marker'+(active?' active':''),tabindex:0,role:'button','aria-label':p.marker});
      g.appendChild(svgElement('circle',{cx:point[0],cy:point[1],r:7}));
      g.appendChild(svgElement('text',{x:point[0]+13,y:point[1]-10},p.marker));
      g.onclick=()=>{state.place=p.id;renderPlaces();};
      g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();state.place=p.id;renderPlaces();}};svg.appendChild(g);
    });
    $$('[data-place]').forEach(button=>button.onclick=()=>{state.place=button.dataset.place;renderPlaces();});
    $$('[data-place-person]').forEach(button=>button.onclick=()=>selectPerson(button.dataset.placePerson));
    $('#content-view').insertAdjacentHTML('beforeend',`<details class="place-index"><summary>All places in the research (${MAP_PLACES.length})</summary><div>${MAP_PLACES.map(p=>`<a href="${googleMapURL(p.query)}" target="_blank" rel="noopener noreferrer" title="${escape(p.context_note || p.query)}">${escape(p.label)}</a>`).join('')}</div></details><p class="small-note">Maps show present-day place searches. Historical parishes, institutions and farms may not have an exact modern address.</p>`);
    linkPlaces($('#content-view'));
  }
  function sourceCategory(source){if(/(?:Original|Contemporary).*reviewed/i.test(source.type))return 'original';if(/history|chart|family information/i.test(source.type))return 'family';return 'leads';}
  function openChecklist(personId=null) {
    state.page='sources';state.sourceMode='checklist';state.sourceFocus=null;
    if(personId){state.checklist={...state.checklist,scope:'all',query:people.get(personId)?.name || '',person:personId,page:0,status:'all',branch:'all'};}
    $('#person-panel').classList.remove('open');renderMain();
  }
  function renderSources() {
    const checklist=state.sourceMode==='checklist';
    $('#page-kicker').textContent=checklist?'THE EVIDENCE, PERSON BY PERSON':'THE RESEARCH COLLECTION';
    $('#page-title').textContent=checklist?'Our source checklist':'The source archive';
    $('#content-view').innerHTML=`<div class="source-view-switch" role="group" aria-label="Research view"><button id="show-checklist" aria-pressed="${checklist}">Research checklist</button><button id="show-source-archive" aria-pressed="${!checklist}">Source archive</button></div><div id="source-mode-content"></div>`;
    $('#show-checklist').onclick=()=>{state.sourceMode='checklist';renderSources();};
    $('#show-source-archive').onclick=()=>{state.sourceMode='archive';renderSources();};
    if(checklist)renderChecklist();else renderSourceArchive();
  }
  function checklistRows() {
    const options=state.checklist,query=normalize(options.query),ancestorIds=ancestorsOf('ROOT');
    return SOURCE_CHECKLIST.rows.filter(row=>{
      const person=people.get(row.id);
      if(options.person&&row.id!==options.person)return false;
      if(options.scope==='ancestors'&&!ancestorIds.has(row.id))return false;
      if(options.scope==='close'&&(!CHECKLIST_DEPTH.has(row.id)||CHECKLIST_DEPTH.get(row.id)>3))return false;
      if(options.scope==='older'&&(!CHECKLIST_DEPTH.has(row.id)||CHECKLIST_DEPTH.get(row.id)<4))return false;
      if(options.branch!=='all'&&person.branch!==options.branch)return false;
      if(query&&!normalize(`${person.name} ${person.aliases || ''} ${row.id}`).includes(query))return false;
      if(options.status==='primary'&&!row.primaryCount)return false;
      if(options.status==='no-primary'&&row.primaryCount)return false;
      if(options.status==='candidates'&&!row.hasCandidates)return false;
      if(options.status==='index'&&!row.found.indexes.length)return false;
      return true;
    }).sort((a,b)=>(CHECKLIST_DEPTH.get(a.id) ?? 100)-(CHECKLIST_DEPTH.get(b.id) ?? 100)||Number(a.id.slice(1))-Number(b.id.slice(1)));
  }
  function checklistButton(event,label) {
    return event.recordIndex>=0?`<button class="checklist-record" data-checklist-record="${event.recordIndex}" title="${escape(event.title)}">${escape(label)}</button>`:`<button class="checklist-record" data-checklist-source="${event.source}">${escape(label)}</button>`;
  }
  function checklistYear(event) {
    const record=RECORDS[event.recordIndex];
    return record?.census_year || (record?.date.match(/\b(?:16|17|18|19)\d{2}\b/) || event.title.match(/\b(?:16|17|18|19)\d{2}\b/) || [''])[0];
  }
  function checklistVital(row,kind) {
    const found=row.found[kind];
    if(found.length)return found.map(event=>`<span class="coverage-saved"><span aria-hidden="true">✓</span> ${checklistButton(event,checklistYear(event)||'Record image')}</span>`).join('');
    const indexes=row.found.indexes.filter(event=>event.kind===kind+'_index');
    if(indexes.length)return indexes.map(event=>`<span class="coverage-partial"><span aria-hidden="true">□</span> ${checklistButton(event,event.role==='Candidate identity'?'Candidate index':'Index only')}</span>`).join('');
    return '<span class="coverage-missing"><span aria-hidden="true">□</span> Not saved</span>';
  }
  function checklistCensus(row) {
    const originals=row.found.census.map(event=>`<span class="coverage-saved"><span aria-hidden="true">✓</span> ${checklistButton(event,checklistYear(event))}</span>`);
    const candidates=row.found.candidates.filter(event=>event.kind==='census').map(event=>`<span class="coverage-partial">? ${checklistButton(event,checklistYear(event)+' candidate')}</span>`);
    const transcripts=row.found.transcripts.map(event=>`<span class="coverage-partial">${checklistButton(event,checklistYear(event)+(event.role==='Candidate identity'?' candidate copy':' transcript'))}</span>`);
    return [...originals,...candidates,...transcripts].join('') || '<span class="coverage-missing"><span aria-hidden="true">□</span> Not saved</span>';
  }
  function checklistNext(row) {
    const queued=DATA.research_queue.filter(task=>!task.completed&&!task.paused&&!['Q09','Q10'].includes(task.id)&&(task.person_ids || []).includes(row.id)).sort((a,b)=>(a.priority==='Highest'?0:1)-(b.priority==='Highest'?0:1));
    if(queued.length)return queued.slice(0,2).map(task=>task.record);
    const tasks=[];
    if(!row.found.birth.length)tasks.push('Own birth or baptism image');
    if(!row.found.marriage.length)tasks.push(row.found.indexes.some(event=>event.kind==='marriage_index')?'Full marriage registration':'Own marriage image');
    if(!row.found.death.length)tasks.push('Death or burial image');
    return tasks.length?tasks.slice(0,2):['Check the remaining connecting generations'];
  }
  function renderChecklist() {
    const values=SOURCE_CHECKLIST.rows,scope=values.filter(row=>ancestorsOf('ROOT').has(row.id));
    const auditISO=window.ATLAS_RECORD_AUDIT.audit_date;
    const auditDate=Number(auditISO.slice(8))+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][Number(auditISO.slice(5,7))-1]+' '+auditISO.slice(0,4);
    const stats=[['birth','own birth / baptism'],['marriage','own marriage'],['death','own death / burial'],['census','census appearance']];
    $('#source-mode-content').innerHTML=`<p class="page-intro">See whose records are already included, open the evidence, and choose what to find next. Each box points to a reviewed record for that person’s own event.</p><div class="checklist-tallies">${stats.map(([kind,label])=>`<div><strong>${scope.filter(row=>row.found[kind].length).length}</strong><span>${scope.filter(row=>row.found[kind].length).length===1?'ancestor':'ancestors'} with ${label} images</span></div>`).join('')}</div><div class="checklist-key"><p><strong>✓ Record image saved</strong> · <strong>□ Not saved yet</strong> · <strong class="coverage-partial">Index, candidate or later copy</strong></p><p>A census appearance does not check the birth box. A person named as a parent appears under Other records. Photographs and family accounts are separate. Even a saved record for an early ancestor leaves the intervening family connections to check.</p></div><details class="checklist-old-targets"><summary>Next steps into the older generations</summary><ol><li>Alexandre Gobeil and Mathilde Lachance: inspect their 1855 marriage to check the four parents and resolve the Geneviève / Marguerite Bouchard conflict.</li><li>Adélaïde Otis: retrieve the reported September 1795 Baie-Saint-Paul baptism and compare her parents with the reviewed 1815 marriage. Joseph and Luce’s 1845 marriage is already reviewed.</li><li>Eucher Gobeil and Geneviève Bouchard: inspect their 1827 marriage before relying on the next generation.</li></ol><p>These are the next links to verify. Published abstracts and community trees remain research leads until the acts are checked.</p></details><div class="checklist-tools"><label><span>Find a person</span><input id="checklist-search" type="search" placeholder="Name or person ID" value="${escape(state.checklist.query)}"></label><label><span>People</span><select id="checklist-scope"><option value="ancestors">All ancestors</option><option value="close">Grandparents & their parents</option><option value="older">Earlier ancestors</option><option value="all">Everyone, including cousins</option></select></label><label><span>Family group</span><select id="checklist-branch"><option value="all">All families</option>${Object.keys(BRANCHES).map(name=>`<option>${escape(name)}</option>`).join('')}</select></label><label><span>Coverage</span><select id="checklist-status"><option value="all">All coverage</option><option value="primary">Has a record image</option><option value="no-primary">No main record image yet</option><option value="candidates">Has an identity to check</option><option value="index">Has an index to follow up</option></select></label></div><div class="checklist-actions"><p id="checklist-count" role="status"></p><button id="checklist-export" class="outline-button">Download checklist CSV</button></div><div class="checklist-table-wrap" tabindex="0" role="region" aria-label="Source coverage checklist. Scroll horizontally to see all columns."><table class="checklist-table"><caption class="sr-only">Source images included for each person, audited ${escape(auditDate)}</caption><thead><tr><th scope="col">Person</th><th scope="col">Own birth / baptism</th><th scope="col">Own marriage</th><th scope="col">Own death / burial</th><th scope="col">Census</th><th scope="col">Other records</th><th scope="col">Find next</th></tr></thead><tbody id="checklist-body"></tbody></table></div><div id="checklist-pages" class="checklist-pages"></div><p class="checklist-footnote">Audited ${escape(auditDate)}. Counts refer to people, not pages or crops. “Not saved” means no reviewed image is included here; it does not mean the record does not exist. Some children visible on household pages still need matching to their individual profiles. Filters and exports include only the current selection.</p>`;
    $('#checklist-scope').value=state.checklist.scope;$('#checklist-branch').value=state.checklist.branch;$('#checklist-status').value=state.checklist.status;
    $('#checklist-search').oninput=event=>{state.checklist.query=event.target.value;state.checklist.person=null;state.checklist.page=0;renderChecklistRows();};
    for(const [id,key] of [['scope','scope'],['branch','branch'],['status','status']])$('#checklist-'+id).onchange=event=>{state.checklist[key]=event.target.value;state.checklist.person=null;state.checklist.page=0;renderChecklistRows();};
    $('#checklist-export').onclick=exportChecklist;
    renderChecklistRows();
  }
  function renderChecklistRows() {
    const rows=checklistRows(),size=50,totalPages=Math.max(1,Math.ceil(rows.length/size));state.checklist.page=Math.min(state.checklist.page,totalPages-1);
    const start=state.checklist.page*size,page=rows.slice(start,start+size);
    $('#checklist-count').textContent=`${rows.length} ${rows.length===1?'person':'people'} in this selection · ${rows.filter(row=>row.primaryCount).length} with a record image${rows.length?' · showing '+(start+1)+'–'+(start+page.length):''}`;
    $('#checklist-body').innerHTML=page.map(row=>{
      const person=people.get(row.id),other=[...row.found.named.map(event=>`<span>${checklistButton(event,'Named parent · '+event.source)}</span>`),...row.found.notarial.map(event=>`<span>${checklistButton(event,'Notarial · '+checklistYear(event))}</span>`)];
      const photoText=row.photos.length?`${row.photos.length} album ${row.photos.length===1?'image':'images'}`:'';
      return `<tr><th scope="row"><button class="checklist-person" data-checklist-person="${row.id}">${escape(person.name)}</button><small>${escape(person.branch)} · ${row.id}</small>${photoText?`<small>${photoText}${row.photos.some(photo=>photo.identity_status)?' · identity note included':''}</small>`:''}</th><td>${checklistVital(row,'birth')}</td><td>${checklistVital(row,'marriage')}</td><td>${checklistVital(row,'death')}</td><td>${checklistCensus(row)}</td><td>${other.join('')||'<span class="coverage-missing">None linked</span>'}</td><td><ul>${checklistNext(row).map(text=>`<li>${escape(text)}</li>`).join('')}</ul></td></tr>`;
    }).join('') || '<tr><td colspan="7" class="checklist-empty">No people match these filters.</td></tr>';
    $('#checklist-pages').innerHTML=`<button id="checklist-previous" class="outline-button" ${state.checklist.page===0?'disabled':''}>Previous people</button><span>Page ${state.checklist.page+1} of ${totalPages}</span><button id="checklist-next" class="outline-button" ${state.checklist.page>=totalPages-1?'disabled':''}>Next people</button>`;
    $('#checklist-previous').onclick=()=>{state.checklist.page--;renderChecklistRows();};$('#checklist-next').onclick=()=>{state.checklist.page++;renderChecklistRows();};
    $$('[data-checklist-record]',$('#checklist-body')).forEach(button=>button.onclick=()=>showRecord(Number(button.dataset.checklistRecord)));
    $$('[data-checklist-source]',$('#checklist-body')).forEach(button=>button.onclick=()=>openSource(button.dataset.checklistSource));
    $$('[data-checklist-person]',$('#checklist-body')).forEach(button=>button.onclick=()=>{state.detail='records';selectPerson(button.dataset.checklistPerson,{search:true});});
  }
  function exportChecklist() {
    const describe=(entries)=>[...new Set(entries.map(event=>(event.role==='Candidate identity'?'CANDIDATE: ':'')+event.source+' '+event.title))].join(' | ');
    const rows=[['Person ID','Name','Family group','Own birth/baptism image','Own marriage image','Own death/burial image','Original census appearances','Named in other original records','Indexes only','Later census transcripts','Candidate identities','Album images','Next records']];
    checklistRows().forEach(row=>rows.push([row.id,people.get(row.id).name,people.get(row.id).branch,describe(row.found.birth),describe(row.found.marriage),describe(row.found.death),describe(row.found.census),describe([...row.found.named,...row.found.notarial]),describe(row.found.indexes),describe(row.found.transcripts),describe(row.found.candidates),String(row.photos.length),checklistNext(row).join(' | ')]));
    const csv='\ufeff'+rows.map(row=>row.map(value=>'"'+String(value).replace(/"/g,'""')+'"').join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='Maltais-primary-source-checklist.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function renderSourceArchive() {
    $('#source-mode-content').innerHTML=`<p class="page-intro">Original records, family accounts and research leads. Each source preserves its citation and the limits of its evidence.</p><div class="source-tools"><label class="sr-only" for="source-search">Search sources</label><input type="search" id="source-search" placeholder="Search a name, place or source" value="${escape(state.sourceQuery)}"><label class="sr-only" for="source-filter">Source type</label><select id="source-filter"><option value="all">All sources</option><option value="original">Original records</option><option value="family">Family accounts</option><option value="leads">Research leads</option></select></div><div id="source-rows"></div>`;
    $('#source-filter').value=state.sourceFilter;renderSourceRows();
    $('#source-search').oninput=event=>{state.sourceQuery=event.target.value;state.sourceFocus=null;renderSourceRows();};
    $('#source-filter').onchange=event=>{state.sourceFilter=event.target.value;state.sourceFocus=null;renderSourceRows();};
  }
  function renderSourceRows() {
    const query=normalize(state.sourceQuery);
    const list=DATA.sources.filter(source=>
      (!query||normalize([source.title,source.locator,source.evaluation,source.id].join(' ')).includes(query))&&
      (state.sourceFilter==='all'||sourceCategory(source)===state.sourceFilter)&&
      (!state.sourceFocus||source.id===state.sourceFocus)
    );
    $('#source-rows').innerHTML=`${state.sourceFocus?'<button id="all-sources" class="quiet-button" style="margin-bottom:14px">Show all sources</button>':''}<p class="source-count">${list.length} ${list.length===1?'source':'sources'}</p>${list.map(source=>{
      const image=RECORDS.find(record=>record.source===source.id);
      const alternateLinks=(source.alternate_urls || []).map((url,index)=>`<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${index ? 'Open the additional archive image' : 'Open the alternate archive image'}</a>`).join('');
      return `<article class="source-row" id="source-${source.id}"><span class="source-ref">${source.id}</span><span class="source-type">${escape(source.type)}</span><h3>${escape(source.title)}</h3><p>${escape(source.locator)}</p><p>${escape(source.evaluation)}</p><div class="source-actions">${image?`<button data-record="${RECORDS.indexOf(image)}">View record image</button>`:''}${source.url?`<a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">Open source</a>`:''}${alternateLinks}</div></article>`;
    }).join('')}${list.length?'':'<p class="source-empty">No sources match this search.</p>'}`;
    if($('#all-sources'))$('#all-sources').onclick=()=>{state.sourceFocus=null;renderSourceRows();};
    bindRecordButtons($('#source-rows'));
    linkPlaces($('#source-rows'));
  }

  function documentCategory(record) {
    if(/grave marker/i.test(record.type))return 'grave-marker';
    if(/newspaper/i.test(record.type))return 'newspaper';
    if(/census/i.test(record.type))return 'census';
    if(/history/i.test(record.type))return 'book';
    if(/chart/i.test(record.type))return 'chart';
    if(/notarial|contract/i.test(record.type+' '+record.title))return 'notarial';
    if(/article|dossier|heritage|research|context/i.test(record.type))return 'research';
    if(/baptism/i.test(record.title))return 'baptism';
    if(/burial|death/i.test(record.title+' '+record.type))return 'burial';
    return 'marriage';
  }
  function censusYear(record) {
    return documentCategory(record)==='census' ? String(record.census_year || (record.date.match(/\b(?:16|17|18|19)\d{2}\b/) || [])[0] || '') : '';
  }
  function filteredDocuments() {
    const query=normalize(state.documentQuery);
    const branchIds=state.documentBranch==='all'?null:ancestorsOf(state.documentBranch);
    const entries=[...LINKED_DOCUMENTS.map(record=>({record,index:null})),...RECORDS.map((record,index)=>({record,index}))];
    return entries.filter(({record})=>{
      const text=[record.title,record.date,record.type,record.summary,...record.people.map(id=>people.get(id)?.name || '')].join(' ');
      return (state.documentYear==='all'||censusYear(record)===state.documentYear)&&(!query||normalize(text).includes(query))&&(state.documentType==='all'||documentCategory(record)===state.documentType)&&(!branchIds||record.people.some(id=>branchIds.has(id)||people.get(id)?.branch===people.get(state.documentBranch)?.branch));
    });
  }
  function linkedDocumentCard(record) {
    const source=sources.get(record.source);
    const relatedIndex=record.relatedDocument ? RECORDS.findIndex(image=>image.source===record.relatedDocument.source) : -1;
    const related=relatedIndex>=0 ? `<button class="document-open" data-record="${relatedIndex}">${escape(record.relatedDocument.label)}</button> ` : '';
    return `<article class="document-card linked-document-card"><div class="document-card-body"><p class="document-kind">${escape(record.type)}</p><h3>${escape(record.title)}</h3><p class="document-date">${escape(record.date)}</p><p class="linked-document-summary">${escape(record.summary)}</p>${related}<a class="document-open" href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(record.linkLabel || 'Read the original notice')}</a>${record.additionalUrl?` <a class="document-open" href="${escape(record.additionalUrl)}" target="_blank" rel="noopener noreferrer">Open the additional archive image</a>`:''}</div></article>`;
  }
  function renderDocuments() {
    const originals=RECORDS.filter(record=>/Original/.test(record.type)).length;
    const censusYears=[...new Set(RECORDS.map(censusYear).filter(Boolean))].sort((a,b)=>parseInt(a)-parseInt(b));
    $('#content-view').innerHTML=`<div class="document-hero"><p class="page-intro">Open the actual pages behind the family story. Read a baptism, compare a census household, or return to a Beaumont family account. Each document keeps its citation and research limits.</p><div class="document-stats"><span><strong>${RECORDS.length}</strong> document images</span><span><strong>${originals}</strong> original record images</span><span>4 family branches</span></div></div><div class="document-filters census-doc-filters"><label class="sr-only" for="document-search">Search documents</label><input id="document-search" type="search" placeholder="Search a person, place or document" value="${escape(state.documentQuery)}"><label class="sr-only" for="document-type">Document type</label><select id="document-type"><option value="all">All documents</option><option value="baptism">Birth & baptism</option><option value="marriage">Marriage & indexes</option><option value="newspaper">Newspapers</option><option value="burial">Death & burial</option><option value="grave-marker">Grave markers</option><option value="census">Census pages</option><option value="book">Beaumont book</option><option value="chart">Family chart</option><option value="notarial">Migration & notarial</option><option value="research">Research & dossiers</option></select><label class="sr-only" for="document-branch">Family branch</label><select id="document-branch"><option value="all">All families</option><option value="P01">St. Jacques</option><option value="P02">Royer</option><option value="P03">Maltais</option><option value="P04">Lavigne</option></select><label class="sr-only" for="document-year">Census year</label><select id="document-year"><option value="all">All census years</option>${censusYears.map(year=>`<option value="${escape(year)}">${escape(year)} census</option>`).join('')}</select></div><p id="document-count" class="document-count" aria-live="polite"></p><div id="document-grid" class="document-grid"></div><p class="story-research-note">The expanded family lines include research leads and selected archival images. Each document explains what it supports; the remaining connecting generations still need original-record checks. Book pages are family recollections; an index entry is a finding aid to a full registration.</p>`;
    $('#document-type').value=state.documentType;$('#document-branch').value=state.documentBranch;$('#document-year').value=state.documentYear;
    $('#document-search').oninput=event=>{state.documentQuery=event.target.value;renderDocumentCards();};
    $('#document-type').onchange=event=>{state.documentType=event.target.value;renderDocumentCards();};
    $('#document-branch').onchange=event=>{state.documentBranch=event.target.value;renderDocumentCards();};
    $('#document-year').onchange=event=>{state.documentYear=event.target.value;renderDocumentCards();};
    renderDocumentCards();
  }
  function renderDocumentCards() {
    const docs=filteredDocuments();
    $('#document-count').textContent=`${docs.length} ${docs.length===1?'document':'documents'} in this selection`;
    $('#document-grid').innerHTML=docs.map(({record,index})=>index===null?linkedDocumentCard(record):`<article class="document-card"><button class="document-preview${documentCategory(record)==='grave-marker'?' grave-marker-preview':''}" data-record="${index}" aria-label="Read ${escape(record.title)}"><img loading="lazy" src="${asset(record.file)}" alt="${escape(record.title)}"></button><div class="document-card-body"><p class="document-kind">${escape(record.type)}</p><h3>${escape(record.title)}</h3><p class="document-date">${escape(record.date)}</p><div class="document-person-list">${record.people.slice(0,3).map(id=>`<button data-document-person="${id}">${escape(shortName(people.get(id)))}</button>`).join('')}</div><button class="document-open" data-record="${index}">Read document</button></div></article>`).join('') || '<p class="no-documents">No documents match these filters. Choose another family or document type.</p>';
    const sequence=docs.map(({index})=>index).filter(index=>index!==null);
    $$('[data-record]',$('#document-grid')).forEach(button=>button.onclick=()=>{
      const index=Number(button.dataset.record);
      showRecord(index,sequence.includes(index)?sequence:[index]);
    });
    $$('[data-document-person]',$('#document-grid')).forEach(button=>button.onclick=()=>{state.detail='records';selectPerson(button.dataset.documentPerson);});
    linkPlaces($('#document-grid'));
  }

  function searchPeople() {
    const input=$('#person-search'),target=$('#search-results');
    const nameQuery=value=>normalize(value).replace(/[.\-]/g,' ').replace(/\bdite\b/g,'dit').replace(/\s+/g,' ').trim();
    const query=nameQuery(input.value);
    if(!query){target.hidden=true;input.setAttribute('aria-expanded','false');return;}
    const matches=[...people.values()].filter(person=>nameQuery(`${person.name} ${person.recorded_name || ''} ${person.aliases || ''} ${(person.name_variants || []).join(' ')} ${person.branch}`).includes(query)).slice(0,12);
    target.innerHTML=matches.length?matches.map(person=>`<button role="option" aria-selected="false" class="search-result" data-search-person="${person.id}"><strong>${escape(person.name)}</strong><small>${escape(person.branch)}${person.birth_display?' · '+escape(person.birth_display):''}</small></button>`).join(''):'<p class="empty-message">No family member matches this name.</p>';
    target.hidden=false;input.setAttribute('aria-expanded','true');
    $$('[data-search-person]',target).forEach(button=>button.onclick=()=>{
      input.value='';target.hidden=true;input.setAttribute('aria-expanded','false');
      state.detail='story';selectPerson(button.dataset.searchPerson,{search:true});
    });
  }
  $('#person-search').addEventListener('input',searchPeople);
  $('#person-search').addEventListener('keydown',event=>{
    if(event.key==='Escape'){$('#search-results').hidden=true;event.target.setAttribute('aria-expanded','false');}
    if(event.key==='ArrowDown'){event.preventDefault();$('.search-result')?.focus();}
    if(event.key==='Enter'){$('.search-result')?.click();}
  });
  $('#search-results').addEventListener('keydown',event=>{
    const results=$$('.search-result');const index=results.indexOf(document.activeElement);
    if(event.key==='ArrowDown'){event.preventDefault();results[(index+1)%results.length]?.focus();}
    if(event.key==='ArrowUp'){event.preventDefault();if(index<=0)$('#person-search').focus();else results[index-1]?.focus();}
    if(event.key==='Escape'){$('#search-results').hidden=true;$('#person-search').setAttribute('aria-expanded','false');$('#person-search').focus();}
  });
  document.addEventListener('click',event=>{if(!event.target.closest('.search-wrap')){$('#search-results').hidden=true;$('#person-search').setAttribute('aria-expanded','false');}});
  $$('.nav-button').forEach(button=>button.onclick=()=>setPage(button.dataset.page));
  function setGenerations(value){
    const limit=state.view==='pedigree'?8:MAX_GENERATIONS;
    state.generations=Math.max(2,Math.min(limit,Number(value)||2));
    if(state.view==='fan'){
      state.fanGenerations=state.generations;
      try{localStorage.setItem('maltais-atlas-fan-generations',String(state.generations));}catch{}
      try{const url=new URL(window.location.href);url.searchParams.set('generations',String(state.generations));history.replaceState(null,'',url);}catch{}
    }else state.pedigreeGenerations=state.generations;
    $('#generation-count').value=String(state.generations);state.zoom=1;state.panX=0;state.panY=0;renderChart();
  }
  $$('.view-switch button').forEach(button=>button.onclick=()=>{
    state.view=button.dataset.view;
    if(state.view==='fan')state.generations=state.fanGenerations;
    if(state.view==='pedigree')state.generations=state.pedigreeGenerations;
    state.zoom=1;state.panX=0;state.panY=0;renderMain();
  });
  $('#generation-count').onchange=event=>setGenerations(event.target.value);
  $$('.branch-filters button').forEach(button=>button.onclick=()=>{state.page='generations';chooseRoot(button.dataset.branch);state.selected=button.dataset.branch;renderPanel();renderChart();});
  $('#home-root').onclick=()=>chooseRoot('ROOT');
  $('#root-back').onclick=()=>{const id=state.history.pop();if(id)chooseRoot(id,false);};
  $('.brand').onclick=event=>{event.preventDefault();state.page='generations';chooseRoot('ROOT');};
  $('#print-button').onclick=()=>{$('.archive-menu').open=false;window.print();};
  $('#research-download').onclick=()=>{
    $('.archive-menu').open=false;
    const data={...DATA,photo_catalogue:ALBUM,personal_notes:{...state.notes},exported_at:new Date().toISOString()};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Maltais-Family-Research-with-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Research and notes exported.');
  };
  $('#about-research').onclick=()=>$('#about-dialog').showModal();
  $('#close-about').onclick=()=>$('#about-dialog').close();
  $('#close-image').onclick=()=>$('#image-dialog').close();
  $('#image-dialog').addEventListener('close',()=>lastImageFocus?.isConnected && lastImageFocus.focus({preventScroll:true}));
  [$('#about-dialog'),$('#image-dialog')].forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}}));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!document.querySelector('dialog[open]'))$('#person-panel').classList.remove('open');
  });
  $('#generation-count').value=String(state.generations);
  renderPanel();renderMain();
})();
