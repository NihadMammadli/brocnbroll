import sys,numpy as np,onnxruntime as ort
from PIL import Image,ImageOps
import pillow_heif; pillow_heif.register_heif_opener()
src,out=sys.argv[1:3]
im=ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((2400,3200),Image.LANCZOS); im.save(out+'.png')
W,H=im.size; h=14*52; w=int(round(h*W/H/14))*14
a=np.asarray(im.resize((w,h),Image.BICUBIC)).astype('f4')/255
a=((a-np.float32([.485,.456,.406]))/np.float32([.229,.224,.225])).transpose(2,0,1)[None].astype('f4')
o=ort.SessionOptions(); o.intra_op_num_threads=6; o.enable_cpu_mem_arena=False
s=ort.InferenceSession('.work/models/depth.onnx',o,providers=['CPUExecutionProvider'])
d=s.run(None,{s.get_inputs()[0].name:a})[0]; d=d.reshape(d.shape[-2:]); lo,hi=np.percentile(d,[.5,99.5]); d=np.clip((d-lo)/(hi-lo),0,1)
Image.fromarray((d*255).astype('u1')).resize((W,H),Image.BICUBIC).save(out+'-depth.png'); print(W,H)
