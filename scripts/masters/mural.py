import cv2,numpy as np
S='.work/door/'
leaf=cv2.imread(S+'leaf.png'); H,W=leaf.shape[:2]
# 1. small repairs: screws, intercom, scuff line
m=np.zeros((H,W),'u1')
for x,y,r in [(1092,1520,20),(1088,2010,20),(1085,2502,20),(257,2012,18),(250,2503,18),(258,1517,18)]: cv2.circle(m,(x,y),r,255,-1)
cv2.rectangle(m,(0,1965),(26,2165),255,-1)
cv2.line(m,(0,3822),(1410,3802),255,14)
leaf=cv2.inpaint(leaf,m,7,cv2.INPAINT_TELEA)
# 2. synthetic board field from the clean lower right
P=leaf[2650:3700,1010:1485].astype('f4'); hp=P-cv2.GaussianBlur(P,(0,0),60)
prof=hp.mean(0,keepdims=True); noise=hp-prof; noise=np.clip(noise,-14,14)
base=np.array([42,21,88],'f4')  # BGR measured below
fld=leaf[2650:3700,1150:1450].reshape(-1,3); base=np.median(fld,0).astype('f4'); print('field RGB',base[::-1])
tile=np.concatenate([noise,noise[::-1]],0)      # vertical mirror
FW=2600; FH=4000
col=np.concatenate([prof]*(FW//prof.shape[1]+2),1)[:,:FW]; n=np.concatenate([tile]*3,0)[:FH]; n=np.concatenate([n,n[:,::-1]]*4,1)[:,:FW]
field=np.clip(base+col*1.1+n*.8,0,255).astype('u1'); cv2.imwrite(S+'field.png',field)
# 3. matte of the mural
s=.4; sm=cv2.resize(leaf,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); h,w=sm.shape[:2]
poly=np.array([[0,0],[1500,0],[1500,800],[1440,790],[1380,560],[1270,690],[1260,860],[1120,1060],[930,1040],[985,1150],[1010,1430],[900,1410],[700,1480],[420,1540],[820,1520],[850,1700],[1000,1780],[1080,1990],[1085,2160],[980,2440],[760,2550],[560,2480],[640,2560],[740,2680],[700,2880],[540,3130],[690,3360],[640,3560],[580,3760],[560,4000],[0,4000]],'f4')*s
pm=np.zeros((h,w),'u1'); cv2.fillPoly(pm,[poly.astype('i4')],1); grow=cv2.dilate(pm,np.ones((25,25),'u1')); core=cv2.erode(pm,np.ones((61,61),'u1'))
lab=cv2.cvtColor(sm,cv2.COLOR_BGR2LAB).astype('f4'); b=cv2.cvtColor(np.uint8([[base]]),cv2.COLOR_BGR2LAB).astype('f4')[0,0]
dist=np.sqrt(((lab-b)**2).sum(2))
gc=np.full((h,w),cv2.GC_BGD,'u1'); gc[grow>0]=cv2.GC_PR_BGD; gc[(grow>0)&(dist>34)]=cv2.GC_PR_FGD; gc[(dist>60)&(grow>0)]=cv2.GC_FGD
gc[int(1110*s):int(1390*s),int(992*s):int(1395*s)]=cv2.GC_BGD
bg=np.zeros((1,65));fg=np.zeros((1,65)); cv2.grabCut(sm,gc,None,bg,fg,5,cv2.GC_INIT_WITH_MASK)
a=((gc==1)|(gc==3)).astype('u1')
a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((3,3),'u1')); a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((7,7),'u1'))
# fill holes smaller than a limit, drop specks
n_,l,st,_=cv2.connectedComponentsWithStats(1-a); 
for i in range(1,n_):
    if st[i,4]<26000 and not(st[i,0]+st[i,2]>=w-1): a[l==i]=1
n_,l,st,_=cv2.connectedComponentsWithStats(a)
for i in range(1,n_):
    if st[i,4]<900: a[l==i]=0
A=cv2.resize(a*255,(W,H),interpolation=cv2.INTER_CUBIC); A=cv2.GaussianBlur(A,(0,0),2.2); A=np.clip((A.astype('f4')-96)*2.2,0,255).astype('u1')
cv2.imwrite(S+'mural.png',np.dstack([leaf,A])); 
f=field[:H,:W].astype('f4'); al=(A/255.)[...,None]; comp=(leaf*al+f*(1-al)).astype('u1'); cv2.imwrite(S+'leaf_clean.png',comp)
pk=np.full_like(leaf,(154,138,229)); pk=(leaf*al+pk*(1-al)).astype('u1')
cv2.imwrite(S+'mural_t.jpg',cv2.resize(np.hstack([comp,pk]),None,fx=.36,fy=.36,interpolation=cv2.INTER_AREA),[1,88])
