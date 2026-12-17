"""Turns the client's bar card (PDF to SVG) into lib/art.ts: the wordmark, the monogram, the frame corner, the star and the drink drawings."""
import re,json,xml.etree.ElementTree as ET
from svgpathtools import parse_path
S='.work/art/'; ns='{http://www.w3.org/2000/svg}'
def load(f):
    out=[]
    def walk(e):
        if e.tag==ns+'defs': return
        if e.tag==ns+'path':
            m=re.match(r'matrix\(([^)]+)\)',e.get('transform') or ''); m=tuple(float(x) for x in re.split(r'[ ,]+',m.group(1))) if m else (1,0,0,1,0,0); out.append((e.get('d'),m,e.attrib))
        for c in e: walk(c)
    walk(ET.parse(S+f).getroot()); return out
def tf(d,m,o,k):
    toks=re.findall(r'[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?',d); r=[];i=0;cmd=''
    while i<len(toks):
        if toks[i].isalpha(): cmd=toks[i]; r.append(cmd); i+=1; continue
        x,y=float(toks[i]),float(toks[i+1]); i+=2; X=m[0]*x+m[2]*y+m[4]; Y=m[1]*x+m[3]*y+m[5]; r.append('%g %g'%(round((X-o[0])*k,2),round((Y-o[1])*k,2)))
    return re.sub(r' ?([A-Z]) ?',r'\1',' '.join(r)).replace(' -','-')
def bbox(items):
    bs=[]
    for d,m,_ in items:
        p=parse_path(d); a,b,c,e=p.bbox(); xs=[m[0]*x+m[2]*y+m[4] for x in(a,b) for y in(c,e)]; ys=[m[1]*x+m[3]*y+m[5] for x in(a,b) for y in(c,e)]; bs.append((min(xs),min(ys),max(xs),max(ys)))
    return min(b[0] for b in bs),min(b[1] for b in bs),max(b[2] for b in bs),max(b[3] for b in bs)
def dark(c): 
    v=[float(x) for x in re.findall(r'[\d.]+',c or '')]; return len(v)==3 and sum(v)<150
def pack(items,k,pad=1.2):
    b=bbox(items); o=(b[0]-pad,b[1]-pad); w=(b[2]-b[0]+2*pad)*k; h=(b[3]-b[1]+2*pad)*k; ps=[]
    for d,m,a in items:
        f=a.get('fill'); s=a.get('stroke'); e={'d':tf(d,m,o,k)}
        if f and f!='none': e['f']=0 if dark(f) else 1
        if s: e['s']=0 if dark(s) else 1; e['w']=round(float(a.get('stroke-width','1'))*k,2)
        ps.append(e)
    return {'w':round(w,1),'h':round(h,1),'p':ps}
b1,b2=load('bar1.svg'),load('bar2.svg')
g=lambda b,*r:[b[i] for a in r for i in (a if isinstance(a,range) else [a])]
word=[b2[i] for i in (78,80,82,84,86,88,89,90,91,92,93)]
A={'wordmark':pack(word,10,.4),'monogram':pack(g(b1,range(66,74)),4),'corner':pack(g(b1,20,21,22),1,0),'star':pack(g(b1,19),4),
'cocktails':pack(g(b1,range(39,42)),4),'mocktails':pack(g(b1,range(57,60),range(62,66)),4),'cider':pack(g(b1,range(42,46)),4),'digestif':pack(g(b1,range(46,57)),4),'wine':pack(g(b1,60,61),4),
'draft':pack(g(b2,range(52,68)),4),'bottled':pack(g(b2,range(39,52)),4),'hot':pack(g(b2,range(68,71)),4),'soft':pack(g(b2,range(71,78)),4),'spirits':pack(g(b2,range(94,100)),4)}
t="/**\n * The client's own drawings, taken from their printed bar card (menu-bar-2026-12.pdf)\n * with scripts/masters/art.py. Do not redraw them by hand.\n *\n * d path · f fill (1 ink, 0 ground) · s stroke (1 ink, 0 ground) · w stroke width\n */\nexport type ArtPath = { d: string; f?: number; s?: number; w?: number };\nexport type Art = { w: number; h: number; p: ArtPath[] };\n\nexport const ART = "+json.dumps(A,separators=(',',':'))+" as const satisfies Record<string, Art>;\n\nexport type ArtName = keyof typeof ART;\n"
open('lib/art.ts','w').write(t); print(len(t)//1024,'KB',{k:(v['w'],v['h'],len(v['p'])) for k,v in A.items()})
h='<body style="background:#4b1213;margin:20px;display:flex;flex-wrap:wrap;gap:24px;align-items:center">'
for k,v in A.items():
    sc=900/v['w'] if k=='wordmark' else 150/v['h']
    h+=f'<svg viewBox="0 0 {v["w"]} {v["h"]}" width="{v["w"]*sc}" height="{v["h"]*sc}">'+''.join(f'<path d="{p["d"]}" fill="{"none" if "f" not in p else ("#feecdc" if p["f"] else "#4b1213")}" '+(f'stroke="{"#feecdc" if p["s"] else "#4b1213"}" stroke-width="{p["w"]}"' if 's' in p else '')+'/>' for p in v['p'])+'</svg>'
open(S+'art.html','w').write(h)
