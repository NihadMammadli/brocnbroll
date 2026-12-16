"""Brass lift on every frame, fading out as the room takes over, then the film. usage: finish.py p doors-tall"""
import os,sys,subprocess
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
sys.path.insert(0,os.path.expanduser('~/.cache/broc-render')); from brass import lift
H=os.path.expanduser('~/.cache/broc-render/'); os.makedirs(H+'lit',exist_ok=True)
def one(a):
    n,f=a; k=max(0,min(1,(105-f)/45)); im=Image.open(f'{H}hd/{n}{f:03d}.png').convert('RGB'); (lift(im,k) if k else im).save(f'{H}lit/{n}{f:03d}.png',compress_level=1)
if __name__=='__main__':
    n,out=sys.argv[1:3]
    with ProcessPoolExecutor(3) as p: list(p.map(one,[(n,f) for f in range(1,156)]))
    subprocess.run(['ffmpeg','-v','error','-y','-framerate','60','-i',f'{H}lit/{n}%03d.png','-threads','4','-c:v','libx264','-profile:v','high','-level','4.2','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-crf','23.5','-preset','slow','-movflags','+faststart',f'public/film/{out}.mp4'],check=True)
