from pathlib import Path
import json,math,textwrap
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Wedge,Circle
import sys
repo=Path(__file__).resolve().parents[2];root=Path(sys.argv[1]) if len(sys.argv)>1 else Path.cwd();data=json.loads(Path(__file__).with_name('fan-record-data.json').read_text())
cream='#f8f5ed';ink='#153f35';muted='#626b62';green='#25854e';orange='#b96508';neutral='#e7e4da'
fig=plt.figure(figsize=(32,25.5),dpi=100,facecolor=cream)
fig.text(.045,.95,'THE MALTAIS FAMILY ATLAS',color=muted,fontsize=23,fontweight='bold')
fig.text(.045,.90,'Where we have connecting records',color=ink,fontsize=49,fontfamily='DejaVu Serif')
fig.text(.045,.865,'Four ancestor generations · reviewed 11 December 2026',color=muted,fontsize=23)
fig.text(.05,.815,'✓  Original supports the link',color=green,fontsize=24,fontweight='bold')
fig.text(.385,.815,'?  Connecting record needed',color=orange,fontsize=24,fontweight='bold')
fig.text(.745,.815,'F  Family identified',color='#8e8a7e',fontsize=24,fontweight='bold')
ax=fig.add_axes([.035,.185,.93,.595]);ax.set_aspect('equal');ax.set_xlim(-4.5,4.5);ax.set_ylim(-.65,4.4);ax.axis('off')
radii={1:(.56,1.25),2:(1.25,2.05),3:(2.05,3.05),4:(3.05,4.25)}
display={'P03':'Thomas Maltais','P05':'Joseph St. Jacques','P13':'Michel St. Jacques','P20':'Henriette Paré','P25':'Uldoric Lavigne','P12':'Hélène LeBlanc'}
for gen in range(1,5):
 lo,hi=radii[gen];n=len(data[gen])
 for i,p in enumerate(data[gen]):
  a1=180-(i+1)*180/n;a2=180-i*180/n;theta=(a1+a2)/2;t=math.radians(theta);status=p['status'];edge=green if status=='record' else orange if status=='need' else '#afa99a';face='#d7eadb' if status=='record' else '#ffe2b8' if status=='need' else neutral
  ax.add_patch(Wedge((0,0),hi,a1,a2,width=hi-lo,facecolor=face,edgecolor=edge,linewidth=2.9 if status!='family' else 1.5))
  name=display.get(p['id'],p['name']);words=name.replace('St. Jacques','St. Jacques').split();lines=[]
  if gen<=2:lines=textwrap.wrap(name,width=12)
  else:
   for w in words:
    if w=='St.':lines.append('St. Jacques');continue
    if w=='Jacques':continue
    lines.append(w)
  if p['id']=='P12':lines+=['N 1979*']
  rr=(lo+hi)/2+.05
  ax.text(rr*math.cos(t),rr*math.sin(t),'\n'.join(lines),ha='center',va='center',rotation=theta-90 if gen>=3 else 0,fontsize={1:19,2:19,3:16,4:14}[gen],fontfamily='DejaVu Serif',color=ink,linespacing=1.05)
  if status in ('record','need'):
   cr=lo+.095;cx=cr*math.cos(t);cy=cr*math.sin(t);col=green if status=='record' else orange
   ax.add_patch(Circle((cx,cy),.062,facecolor=col,edgecolor=cream,linewidth=1.5,zorder=5))
   ax.text(cx,cy,'✓' if status=='record' else '?',ha='center',va='center',fontsize=13,color='white',fontweight='bold',zorder=6)
ax.add_patch(Circle((0,0),.55,facecolor='#fffdf6',edgecolor='#afa99a',linewidth=2.2,zorder=10))
ax.text(0,-.01,'Darren\nMaltais',ha='center',va='center',fontsize=29,fontfamily='DejaVu Serif',color=ink,zorder=11)
fig.text(.5,.165,'20 links supported by originals  ·  4 links still need connecting records',ha='center',color=ink,fontsize=30,fontweight='bold')
fig.text(.5,.127,'NEW: Amanda → Hélène, supported by the 1979 obituary excerpts and the Beaumont family account.',ha='center',color=ink,fontsize=21)
fig.text(.5,.096,'* N = newspaper. The daughter’s surname is partly clipped; its completion comes from the book.',ha='center',color=muted,fontsize=18)
fig.text(.5,.067,'Still orange: Anna Marie’s mother · Nellie Vallée’s mother · Hélène’s father and mother',ha='center',color=orange,fontsize=21)
fig.text(.5,.038,'Marks refer to the parent–child connection toward the centre, not to proof of every birth date.',ha='center',color=muted,fontsize=18)
fig.savefig(root/'Family-Record-Map-20-Green-2026-12-11.png',facecolor=cream);plt.close(fig)
