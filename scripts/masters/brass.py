"""Lifts the brass (and only the brass) in finished frames. usage: brass.py in out strength"""
import sys,numpy as np
from PIL import Image,ImageFilter
def lift(im,k):
    a=np.asarray(im.convert('RGB')).astype('f4')/255; r,g,b=a[...,0],a[...,1],a[...,2]; mx=a.max(2); mn=a.min(2); d=mx-mn+1e-5
    hue=60*(g-b)/d*(mx==r); sat=d/(mx+1e-5)
    m=np.clip((hue-22)/8,0,1)*np.clip((58-hue)/10,0,1)*np.clip((sat-.42)/.16,0,1)*np.clip((mx-.07)/.10,0,1)
    m=np.asarray(Image.fromarray((m*255).astype('u1')).filter(ImageFilter.GaussianBlur(.8))).astype('f4')/255*k
    up=1-(1-a)**1.9; up=up*np.float32([1.04,1.0,.90]); out=a*(1-m[...,None])+np.clip(up,0,1)*m[...,None]
    return Image.fromarray((np.clip(out,0,1)*255+.5).astype('u1'))
if __name__=='__main__': lift(Image.open(sys.argv[1]),float(sys.argv[3])).save(sys.argv[2])
