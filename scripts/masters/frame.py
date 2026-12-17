"""An empty gilded frame, standing up, from the one around the goat: its clean lower half, mirrored."""
import numpy as np
from PIL import Image
O='media/masters/'
g=np.asarray(Image.open(O+'cutouts/goat.png')).astype('f4').copy(); low=g[790:1342]; low[:396,166:1268,3]=0; low[:402,160:1290,3]*=(np.abs(low[:402,160:1290,:3]).sum(2)>150)
low[:,:,3]=np.where(low[:,:,3]>90,np.clip(low[:,:,3]*1.3,0,255),0)
f=np.concatenate([low[::-1],low],0); rgb=f[...,:3]/255; rgb=np.power(rgb,.72)*np.float32([1.22,1.06,.80]); f[...,:3]=np.clip(rgb,0,1)*255
im=Image.fromarray(f.astype('u1')).rotate(90,expand=True); im.save(O+'cutouts/frame.png'); print(im.size)
