'use strict';
// A complete local copy, built only when the visitor chooses Save HTML.
(() => {
  const link=document.querySelector('#download-app');
  if(!link)return;
  if(window.OFFLINE_ASSETS){link.href=window.location.href.split('#')[0];link.download='maltais-family-atlas.html';return;}
  let busy=false;
  const read=async url=>{const response=await fetch(url);if(!response.ok)throw new Error('Could not read '+url);return response;};
  const dataURI=blob=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});
  link.addEventListener('click',async event=>{
    event.preventDefault();if(busy)return;busy=true;link.setAttribute('aria-busy','true');
    const label=link.textContent;
    try{
      link.textContent='Preparing copy…';
      const manifest=await (await read('offline-manifest.json?v=20261211-grave-markers')).json();
      const additions=await (await read('parish-assets.json?v=20261213-turcot-desrosiers-contract')).json();
      manifest.assets=[...new Set([...manifest.assets,...additions.assets])];
      const original=await (await read('index.html?v=20261213-turcot-desrosiers-contract')).text();
      const doc=new DOMParser().parseFromString(original,'text/html');
      const assets={};let cursor=0,completed=0;
      async function worker(){while(cursor<manifest.assets.length){const name=manifest.assets[cursor++];const blob=await (await read('assets/'+name)).blob();assets[name]=await dataURI(blob);completed++;link.textContent='Saving '+completed+' / '+manifest.assets.length;}}
      await Promise.all(Array.from({length:4},worker));
      for(const sheet of [...doc.querySelectorAll('link[rel="stylesheet"]')]){
        let css=await (await read(sheet.getAttribute('href'))).text();
        if(sheet.getAttribute('href')==='assets/fonts.css'){
          const notices=await Promise.all(manifest.licenses.map(async name=>await (await read('assets/'+name)).text()));
          css='/* Bundled font licenses\n'+notices.join('\n')+'\n*/\n'+css;
          css=css.replace(/url\(["']?([^"')]+)["']?\)/g,(all,name)=>assets[name]?'url('+assets[name]+')':all);
        }
        const style=doc.createElement('style');style.textContent=css;sheet.replaceWith(style);
      }
      for(const script of [...doc.querySelectorAll('script[src]')]){
        const content=await (await read(script.getAttribute('src'))).text();
        script.removeAttribute('src');script.textContent=content.replace(/<\/script/gi,'<\\/script');
      }
      const bootstrap=doc.createElement('script');bootstrap.textContent='window.OFFLINE_ASSETS='+JSON.stringify(assets).replace(/<\//g,'<\\/')+';';
      doc.querySelector('script').before(bootstrap);
      const report=doc.querySelector('a[href="assets/research-report.pdf"]');
      if(report){report.href=assets['research-report.pdf'];report.download='Maltais-Family-Research.pdf';report.removeAttribute('target');}
      const save=doc.querySelector('#download-app');save.href='#';save.download='maltais-family-atlas.html';
      const blob=new Blob(['<!doctype html>\n'+doc.documentElement.outerHTML],{type:'text/html;charset=utf-8'});
      const url=URL.createObjectURL(blob);const download=document.createElement('a');download.href=url;download.download='maltais-family-atlas.html';download.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
    }catch(error){
      const toast=document.querySelector('#toast');if(toast){toast.textContent='The copy could not finish. Please keep this page online and try again.';toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),7000);}
      console.error('Offline copy:',error);
    }finally{busy=false;link.removeAttribute('aria-busy');link.textContent=label;}
  });
})();
