"""Second pass on the masters, after the design review: the mural's joint and lower edge, the ribs, the burgers' shadows, the depth map."""
import glob,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFilter
W='.work/'; O='media/masters/'
# --- mural: from the clean matte
m=cv2.imread(W+'door/mural.png',cv2.IMREAD_UNCHANGED); rgb=m[...,:3].astype('f4'); al=m[...,3].copy()
k=np.zeros(al.shape,'u1'); cv2.line(k,(209,1600),(209,2500),255,7); rgb=cv2.inpaint(rgb.astype('u1'),k,5,cv2.INPAINT_TELEA).astype('f4')
# the boards' vertical lines, measured just below the plate, carried up through it
ref=rgb[2600:2860]; g=ref/np.maximum(cv2.GaussianBlur(ref,(0,0),16,sigmaY=.01),1); gain=np.clip(np.median(g,0),.55,1.12); gain[640:]=gain[640:]*0+1
import itertools
prof=np.median(rgb[3000:3400,900:1480]/np.maximum(cv2.GaussianBlur(rgb[3000:3400,900:1480],(0,0),16,sigmaY=.01),1),0)
full=np.ones((1500,3),'f4'); full[:640]=gain[:640]; full[900:1480]=prof
ramp=np.zeros(4000,'f4'); ramp[1500:2560]=1; ramp[1440:1500]=np.linspace(0,1,60); ramp[2540:2580]=np.linspace(1,0,40)
inside=np.zeros(1500,'f4'); inside[214:1118]=1; inside=cv2.GaussianBlur(inside[None],(0,0),5)[0]
w=(ramp[:,None]*inside[None])[...,None]; rgb=rgb*(1-w)+rgb*full[None]*w
# the joint itself: what is above stretched down, what is below stretched up, cross-faded
def stretch(a,n): return cv2.resize(a,(a.shape[1],n),interpolation=cv2.INTER_CUBIC)
y0,y1=2450,2640; up=stretch(rgb[y0:2534],y1-y0); dn=stretch(rgb[2560:y1],y1-y0); t=np.clip((np.arange(y1-y0)-60)/70,0,1)[:,None,None]; t=t*t*(3-2*t)
keep=rgb[y0:y1].copy(); mix=up*(1-t)+dn*t; e=np.clip(np.minimum(np.arange(y1-y0),np.arange(y1-y0)[::-1])/46,0,1)[:,None,None]
rgb[y0:y1]=keep*(1-e)+mix*e
al[2525:2570]=cv2.GaussianBlur(al[2480:2620],(0,0),9)[45:90]
K=Image.new('L',(1500,4000),255); D=ImageDraw.Draw(K)
D.polygon([(1500,0),(1290,0),(1345,90),(1372,200),(1360,300),(1330,370),(1372,440),(1388,540),(1360,600),(1300,625),(1270,700),(1500,900)],fill=0)
D.polygon([(0,3582),(60,3588),(115,3592),(195,3603),(245,3648),(305,3683),(365,3688),(415,3668),(455,3673),(505,3722),(532,3746),(1500,3746),(1500,4000),(0,4000)],fill=0)
al=np.minimum(al,np.asarray(K.filter(ImageFilter.GaussianBlur(2.5))))
out=np.dstack([np.clip(rgb,0,255).astype('u1'),al]); cv2.imwrite(O+'textures/door-roses.png',out)
# --- ribs: the meat, the pan and the cups, nothing else
im=cv2.imread(W+'cut/ribs.png',cv2.IMREAD_UNCHANGED)[...,:3]; h,wd=im.shape[:2]
meat=np.array([(728,118),(760,140),(800,160),(870,140),(925,185),(1000,222),(985,262),(945,278),(938,390),(880,470),(850,512),(820,590),(770,660),(740,705),(700,800),(665,850),(655,925),(610,960),(600,1030),(560,1110),(528,1215),(490,1330),(440,1390),(432,1475),(395,1492),(300,1440),(180,1385),(100,1345),(110,1290),(165,1170),(250,1060),(300,960),(330,830),(380,760),(425,690),(435,620),(480,540),(530,455),(585,390),(620,290),(650,240),(635,180)],'i4')
gc=np.full((h,wd),cv2.GC_BGD,'u1'); a=np.zeros((h,wd),'u1'); cv2.fillPoly(a,[meat],1); gc[cv2.dilate(a,np.ones((27,27),'u1'))>0]=cv2.GC_PR_BGD; gc[a>0]=cv2.GC_PR_FGD; gc[cv2.erode(a,np.ones((61,61),'u1'))>0]=cv2.GC_FGD
cv2.grabCut(im,gc,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK); a=((gc==1)|(gc==3)).astype('u1'); a=cv2.morphologyEx(cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((9,9),'u1')),cv2.MORPH_CLOSE,np.ones((15,15),'u1'))
hs=cv2.cvtColor(im,cv2.COLOR_BGR2HSV); edge=(a>0)&(cv2.erode(a,np.ones((75,75),'u1'))==0); paper=edge&(hs[...,1]<78)&(hs[...,2]>84); paper=cv2.dilate(cv2.morphologyEx(paper.astype('u1'),cv2.MORPH_OPEN,np.ones((3,3),'u1')),np.ones((9,9),'u1')); a[paper>0]=0; a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((13,13),'u1'))
n,l,st,_=cv2.connectedComponentsWithStats(a); a=(l==1+st[1:,4].argmax()).astype('u1')*255
for c,r in (((926,784),161),((963,1112),115),((772,1246),117)): cv2.circle(a,c,r,255,-1,cv2.LINE_AA)
cv2.fillPoly(a,[np.array([(362,722),(372,700),(400,689),(440,690),(700,737),(760,722),(785,725),(785,800),(745,798),(700,778),(430,768),(385,756)],'i4')],255,cv2.LINE_AA)
a=np.clip((cv2.GaussianBlur(a,(0,0),2).astype('f4')-100)*1.9,0,255).astype('u1'); r=Image.fromarray(np.dstack([im[...,::-1],a])); r=r.crop(r.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox()); r.save(O+'cutouts/ribs.png')
# --- burgers: a baked shadow may not stop at the edge of its picture
for f in []:  # done on the first run: glob.glob(O+'burgers/*.png')
    b=np.asarray(Image.open(f)).astype('f4').copy(); H,V=b.shape[:2]; x=np.minimum(np.arange(V),np.arange(V)[::-1]); y=np.arange(H)[::-1]; d=np.minimum(x[None],y[:,None]); e=np.clip(d/90,0,1); soft=np.clip((190-b[...,3])/60,0,1); b[...,3]*=1-soft*(1-e*e*(3-2*e)); Image.fromarray(b.astype('u1')).save(f)
# --- depth: edges become slopes, so the room bends instead of tearing
d=cv2.imread(W+'room/8135-depth.png',0); d=cv2.resize(d,(960,1280),interpolation=cv2.INTER_AREA); d=cv2.dilate(d,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25))); d=cv2.GaussianBlur(d,(0,0),17); cv2.imwrite(O+'photos/flower-wall-depth.png',d)
bg=lambda p,c:(lambda i:(lambda o:(o.paste(i,(0,0),i),o)[1])(Image.new('RGB',i.size,c)))(Image.open(p))
A=bg(O+'textures/door-roses.png','#5c1525'); A.thumbnail((700,1500)); B=bg(O+'cutouts/ribs.png','#dca43a'); B.thumbnail((700,900)); C=bg(O+'burgers/chicken-avocado.png','#e58a9a'); C.thumbnail((500,500)); J=bg(O+'textures/door-roses.png','#5c1525').crop((0,2300,1100,2800)); J.thumbnail((700,500))
o=Image.new('RGB',(1980,1510)); o.paste(A,(0,0)); o.paste(B,(570,0)); o.paste(C,(1300,0)); o.paste(J,(570,950)); o.save(W+'heal.jpg',quality=87)
