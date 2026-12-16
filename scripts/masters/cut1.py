import sys,numpy as np,onnxruntime as ort
from PIL import Image,ImageOps
import pillow_heif; pillow_heif.register_heif_opener()
out,src=sys.argv[1:3]; b=list(map(float,sys.argv[3:7])); side=int(sys.argv[7])
im=ImageOps.exif_transpose(Image.open(src)).convert('RGB'); w,h=im.size
im=im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h))); im.thumbnail((side,side),Image.LANCZOS)
o=ort.SessionOptions(); o.intra_op_num_threads=6; o.enable_cpu_mem_arena=False; o.enable_mem_pattern=False
s=ort.InferenceSession('.work/models/isnet.onnx',o,providers=['CPUExecutionProvider'])
a=np.asarray(im.resize((1024,1024),Image.LANCZOS)).astype('f4')/255
a=(a-np.float32(.5)).transpose(2,0,1)[None].astype('f4')
y=s.run(None,{s.get_inputs()[0].name:a})[0][0,0]; y=(y-y.min())/(y.max()-y.min()+1e-6)
m=Image.fromarray((np.clip(y,0,1)*255).astype('u1')).resize(im.size,Image.LANCZOS); im.putalpha(m); im.save(out); print(out.split('/')[-1],im.size)
