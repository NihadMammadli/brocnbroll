"""Puts the dining room straight behind the doors in the finished frames of doors.py,
without rendering anything again. In the render the room was a photograph at the end of a
dark hall, and its edges showed. Here it stands further back and is larger, so it fills
the doorway from the first gap to the last frame. The positions of the doors and of the
camera are worked out from the numbers in doors.py: change them there and here together.
usage: python room.py p|w room-tall.jpg|room-wide.jpg frames-in frames-out [frame,frame]"""
import math, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw

K, LW, LH, T = 2.5, 1.0, 2.72, .055
#        camera y from, to, z from, to | how far back the room stands | the part of the photograph in the last frame
SHOT = {'p': (-2.75, .62, 1.40, 1.50, 24.0, (.225, .16, .60, .80)),
        'w': (-3.95, .55, 1.47, 1.50, 12.0, (.065, .16, .87, .7341))}
PAD = 1500
ease = lambda t: 0 if t < 0 else 1 if t > 1 else t * t * t * (t * (6 * t - 15) + 10)

def hull(pts):
    pts = sorted(set(pts)); cross = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    def half(ps):
        h = []
        for p in ps:
            while len(h) > 1 and cross(h[-2], h[-1], p) <= 0: h.pop()
            h.append(p)
        return h[:-1]
    return half(pts) + half(pts[::-1])

def frame(job):
    shot, f, src, dst = job
    y0, y1, z0, z1, far, (px, py, pw, ph) = SHOT[shot]
    im = Image.open(f'{src}/{shot}{f:03d}.png').convert('RGB'); W, H = im.size; F = W * 40 / 36; SS = 3
    c = ease((f / K - 10) / 52); cy, cz = y0 + (y1 - y0) * c, z0 + (z1 - z0) * c
    see = lambda x, y, z: (SS * (W / 2 + F * x / (y - cy)), SS * (H / 2 - F * (z - cz) / (y - cy)))
    mask = Image.new('L', (W * SS, H * SS), 0); d = ImageDraw.Draw(mask)
    if .12 - cy > .05:
        (a, b), (e, g) = see(-1.004, .12, 2.724), see(1.004, .12, -.004); d.rectangle([a, b, e, g], fill=255)
    else: d.rectangle([0, 0, W * SS, H * SS], fill=255)
    turn = math.radians(86 * ease((f / K - 4) / 41))
    for s in (1, -1):
        def solid(x0, x1, ya, yb, za, zb):
            pts = []
            for lx in (x0, x1):
                for ly in (ya, yb):
                    x = -LW + lx * math.cos(turn) - ly * math.sin(turn); y = lx * math.sin(turn) + ly * math.cos(turn)
                    if y - cy < .04: y = cy + .04
                    pts += [see(s * x, y, z) for z in (za, zb)]
            d.polygon(hull(pts), fill=0)
        def ball(r, z):
            lx, ly = LW - .062, -T / 2 - .058
            x = -LW + lx * math.cos(turn) - ly * math.sin(turn); y = lx * math.sin(turn) + ly * math.cos(turn)
            if y - cy > .04: (u, v), q = see(s * x, y, z), SS * F * r / (y - cy); return [(u + q * math.cos(i * math.pi / 8), v + q * math.sin(i * math.pi / 8)) for i in range(16)]
            return []
        solid(0, LW - .003, -T / 2 + .001, T / 2 - .001, 0, LH)          # the leaf, its panels, the rail with the name
        for za, zb in ((.24, .86), (.975, 1.335), (1.715, LH - .13)): solid(.12, LW - .12, -T / 2 - .012, 0, za, zb)
        solid(0, LW - .003, -T / 2 - .005, 0, 1.336, 1.714)
        if s < 0: solid(LW - .02, LW + .017, -T / 2 - .015, -T / 2, 0, LH)
        for pts in (ball(.0112, .55) + ball(.0112, 1.20), ball(.0165, .55), ball(.0165, 1.20)):   # the long pull
            if pts: d.polygon(hull(pts), fill=0)
        h = LW - .062
        for z in (.62, 1.13): solid(h - .0075, h + .0075, -T / 2 - .055, -T / 2, z - .0075, z + .0075); solid(h - .015, h + .015, -T / 2 - .0075, -T / 2, z - .02, z + .02)
        solid(*((LW - .76, LW - .046) if s > 0 else (LW - .867, LW - .053)), -T / 2 - .012, -T / 2, 1.43, 1.63)
    m = np.asarray(mask.resize((W, H), Image.BOX), np.float32)[..., None] / 255
    if not m.any(): im.save(f'{dst}/{shot}{f:03d}.png', compress_level=1); return
    k = (far - cy) / (far - y1); w, h = pw * ROOM.width0 * k, ph * ROOM.height0 * k
    mx = (px + pw / 2) * ROOM.width0; my = (py + ph / 2) * ROOM.height0 - (cz - z1) * pw * ROOM.width0 / (.9 * (far - y1))
    room = ROOM.im.resize((W, H), Image.LANCZOS, box=(PAD + mx - w / 2, PAD + my - h / 2, PAD + mx + w / 2, PAD + my + h / 2))
    light = .55 + .45 * ease((f / K - 5) / 36)
    out = np.asarray(im, np.float32) * (1 - m) + np.asarray(room, np.float32) * light * m
    Image.fromarray(np.clip(out + .5, 0, 255).astype('u1')).save(f'{dst}/{shot}{f:03d}.png', compress_level=1)

class ROOM: im = None
def load(photo):
    a = Image.open(photo).convert('RGB'); ROOM.width0, ROOM.height0 = a.size
    ROOM.im = Image.fromarray(np.pad(np.asarray(a), ((PAD, PAD), (PAD, PAD), (0, 0)), mode='edge'))

if __name__ == '__main__':
    shot, photo, src, dst = sys.argv[1:5]; os.makedirs(dst, exist_ok=True)
    todo = [int(x) for x in sys.argv[5].split(',')] if len(sys.argv) > 5 else range(1, 156)
    with ProcessPoolExecutor(5, initializer=load, initargs=(photo,)) as pool: list(pool.map(frame, [(shot, f, src, dst) for f in todo]))
