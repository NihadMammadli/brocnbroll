import sys,re
import xml.etree.ElementTree as ET
from svgpathtools import parse_path
f=sys.argv[1]
t=ET.parse(f); r=t.getroot(); ns='{http://www.w3.org/2000/svg}'
print(r.attrib)
def mat(s):
    m=re.match(r'matrix\(([^)]+)\)',s or ''); 
    return tuple(float(x) for x in re.split(r'[ ,]+',m.group(1).strip())) if m else (1,0,0,1,0,0)
i=0
def walk(e,depth=0,indefs=False):
    global i
    tag=e.tag.replace(ns,'')
    if tag=='defs': return
    if tag=='path':
        d=e.get('d'); m=mat(e.get('transform'))
        try:
            p=parse_path(d); x0,x1,y0,y1=p.bbox()
            xs=[m[0]*x+m[2]*y+m[4] for x in(x0,x1) for y in(y0,y1)]; ys=[m[1]*x+m[3]*y+m[5] for x in(x0,x1) for y in(y0,y1)]
            print(i,'bbox %.0f %.0f %.0f %.0f'%(min(xs),min(ys),max(xs),max(ys)),'len',len(d),{k:v for k,v in e.attrib.items() if k in('fill','stroke','stroke-width','fill-opacity','transform','fill-rule','opacity')})
        except Exception as ex: print(i,'ERR',ex,d[:60])
        i+=1
    for c in e: walk(c,depth+1)
walk(r)
