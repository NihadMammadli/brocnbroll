"""python finish.py p                  brass lift on every frame, hd/ to lit/, fading out as the room takes over
python finish.py film p doors-tall  the frames in room/ (see room.py) to public/film/doors-tall.mp4
p is the film for phones, w the one for computers."""
import os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from brass import lift

def one(a):
    n, f = a; k = max(0, min(1, (105 - f) / 45)); im = Image.open(f'hd/{n}{f:03d}.png').convert('RGB')
    (lift(im, k) if k else im).save(f'lit/{n}{f:03d}.png', compress_level=1)

if __name__ == '__main__':
    if sys.argv[1] == 'film':
        n, out = sys.argv[2:4]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '60', '-i', f'room/{n}%03d.png', '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709', '-crf', '24', '-preset', 'slow', '-aq-mode', '3', '-movflags', '+faststart', f'public/film/{out}.mp4'], check=True)
    else:
        os.makedirs('lit', exist_ok=True)
        with ProcessPoolExecutor(3) as p: list(p.map(one, [(sys.argv[1], f) for f in range(1, 156)]))
