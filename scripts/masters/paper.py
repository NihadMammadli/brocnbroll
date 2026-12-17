"""A repeating tile from the wallpaper photo (best vertical period, least-visible horizontal cut) and a nine-slice frame from the goat's gilded one."""
import cv2,numpy as np
O='media/masters/'
im=cv2.imread(O+'photos/wallpaper.jpg'); im=cv2.resize(im,(1200,int(im.shape[0]*1200/im.shape[1])),interpolation=cv2.INTER_AREA).astype('f4'); H,W=im.shape[:2]
g=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(0,0),4)
best=min(((np.abs(g[p:p+200,150:-150][:, :]-cv2.warpAffine(g[:200],np.float32([[1,0,dx],[0,1,0]]),(W,200))[:,150:-150]).mean(),p,dx) for p in range(900,H-200,4) for dx in range(-40,41,4)))
print('H',H,'vertical period',best); p=best[1]
def cut(a,b): # a,b same size h,w : least-error seam top to bottom, a left, b right
    e=((a-b)**2).sum(2); h,w=e.shape; c=e.copy()
    for y in range(1,h): m=np.minimum(np.minimum(np.r_[1e9,c[y-1,:-1]],c[y-1]),np.r_[c[y-1,1:],1e9]); c[y]+=m
    x=int(c[-1].argmin()); M=np.zeros((h,w),'f4')
    for y in range(h-1,-1,-1):
        M[y,x:]=1
        if y: lo=max(0,x-1); x=lo+int(c[y-1,lo:x+2].argmin())
    M=cv2.GaussianBlur(M,(0,0),2.5)[...,None]; return a*(1-M)+b*M
ov=90 # vertical
if p+ov>H: ov=H-p
t=im[:p].copy(); top=cut(np.rot90(im[p:p+ov]).copy(),np.rot90(im[:ov]).copy()) if False else None
a=im[p:p+ov].transpose(1,0,2); b=im[:ov].transpose(1,0,2); t[:ov]=cut(a,b).transpose(1,0,2)
ox=260; W2=W-ox; l=t[:,W2:]; r=t[:,:ox]; u=t[:,:W2].copy(); u[:,:ox]=cut(l,r)
cv2.imwrite(O+'textures/wallpaper-tile.png',u.astype('u1')); print('tile',u.shape)
v=np.tile(u,(1,3,1)); cv2.imwrite('.work/paper.jpg',cv2.resize(v,None,fx=.6,fy=.6).astype('u1'),[1,82])
