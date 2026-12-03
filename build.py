from pathlib import Path
import json,re,base64,mimetypes,io
from PIL import Image
root=Path(__file__).parent;dist=root/'dist';assets=dist/'assets'
research=json.loads((root/'research.json').read_text())
# Small map geometry retains only the countries visible in this Atlantic view.
countries=[]
p=assets/'countries.json'
if p.exists():
 raw=json.loads(p.read_text());keep={'CAN','USA','MEX','FRA','GBR','IRL','ESP','PRT','DEU','BEL','NLD','ITA','CHE','AUT','LUX','DNK','POL','CZE','CUB','GRL','ISL','GTM','NOR','SWE'}
 for feature in raw['features']:
  if feature['properties'].get('ADM0_A3') in keep:countries.append(feature['geometry'])
(dist/'data.js').write_text('window.FAMILY_RESEARCH = '+json.dumps(research,ensure_ascii=False).replace('</','<\\/')+';\nwindow.ATLAS_COUNTRIES = '+json.dumps(countries,separators=(',',':'))+';\n')
# Build a single-file HTML edition with the research and locally bundled imagery.
inline={}
for p in assets.iterdir():
 if p.suffix in {'.jpg','.jpeg','.png','.woff2','.ttf','.pdf'}:
  mime=mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
  if p.suffix=='.woff2' and p.read_bytes()[:4] in [b'\x00\x01\x00\x00',b'true']:mime='font/ttf'
  raw=p.read_bytes()
  if p.suffix in {'.jpg','.jpeg','.png'}:
   image=Image.open(p)
   if image.width>1600 or len(raw)>200000:
    image=image.convert('RGB');image.thumbnail((1600,2100));buffer=io.BytesIO();image.save(buffer,format='JPEG',quality=72,optimize=True,progressive=True);raw=buffer.getvalue();mime='image/jpeg'
  inline[p.name]='data:'+mime+';base64,'+base64.b64encode(raw).decode()
fontcss=(assets/'fonts.css').read_text()
fontcss='/* Bundled font licenses\n'+'\n'.join(p.read_text() for p in sorted(assets.glob('*-OFL.txt')))+'\n*/\n'+fontcss
for name,uri in inline.items():fontcss=fontcss.replace('url('+name+')','url('+uri+')')
html=(dist/'index.html').read_text()
html=re.sub(r'((?:src|href)="[^"]+\.(?:js|css))\?[^"]*"',r'\1"',html)
html=html.replace('<link rel="stylesheet" href="assets/fonts.css">','<style>'+fontcss+'</style>')
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(dist/'style.css').read_text()+'</style>')
html=html.replace('<script src="data.js"></script>','<script>window.OFFLINE_ASSETS='+json.dumps(inline,separators=(',',':'))+';\n'+(dist/'data.js').read_text()+'</script>')
html=html.replace('<script src="archive-extra.js"></script>','<script>'+(dist/'archive-extra.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="album.js"></script>','<script>'+(dist/'album.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="maps.js"></script>','<script>'+(dist/'maps.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="census.js"></script>','<script>'+(dist/'census.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="extension.js"></script>','<script>'+(dist/'extension.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="offline.js"></script>','<script>'+(dist/'offline.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="checklist.js"></script>','<script>'+(dist/'checklist.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('<script src="app.js"></script>','<script>'+(dist/'app.js').read_text().replace('</script','<\\/script')+'</script>')
html=html.replace('href="assets/research-report.pdf" target="_blank" rel="noopener"','href="#" id="download-report" download="Maltais-Family-Research.pdf"')
html=html.replace('Read the first research report (1 December)','Download the first research report (1 December)')
html=html.replace('href="downloads/maltais-family-atlas.html" download','href="#" data-offline-copy="true"')
html=html.replace('</body>','<script>var copyLink=document.querySelector("#download-app");copyLink.href=window.location.href.split("#")[0];copyLink.download="maltais-family-atlas.html";document.querySelector("#download-report").href=window.OFFLINE_ASSETS["research-report.pdf"];</script></body>')
(root/'offline').mkdir(exist_ok=True)
(root/'offline/maltais-family-atlas.html').write_text(html)
print('Research',len(research['people']),'people;',len(research['sources']),'sources; map countries',len(countries))
print('HTML download',round(len(html.encode())/1024/1024,1),'MB')
