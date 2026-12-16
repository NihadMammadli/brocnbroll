"""Quiets the flowers of the wallpaper in the dining-room photograph, and leaves the
lamps, the gold frames and everything else as they are.
usage: python quiet.py room-full.jpg out.jpg"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SAT, VAL, TINT = .40, .68, np.array([1.20, .94, .80])
# the wall, then what hangs on it or stands before it, on a plan 1400 wide
WALL = [(217, 541), (480, 548), (680, 566), (1006, 582), (1003, 788), (986, 856), (900, 850), (800, 850), (706, 852), (690, 884), (342, 880), (322, 770), (216, 770)]
OVALS = [(377, 667, 29, 34), (864, 692, 39, 49), (954, 812, 26, 32)]
THINGS = [
    [(381, 714), (441, 716), (439, 789), (379, 788)], [(479, 689), (539, 691), (537, 764), (476, 761)], [(586, 594), (703, 597), (698, 758), (579, 755)],   # frames
    [(801, 840), (828, 838), (828, 817), (853, 817), (853, 838), (874, 840), (874, 860), (903, 886), (903, 931), (801, 931)],   # coffee machine
    [(694, 884), (706, 862), (740, 848), (803, 850), (803, 900), (694, 900)], [(484, 838), (524, 838), (526, 884), (480, 884)], [(915, 872), (1010, 866), (1010, 910), (915, 910)],   # mirror, brass, jars
    [(219, 769), (303, 772), (311, 812), (322, 850), (338, 878), (338, 925), (180, 925), (182, 880), (200, 840), (212, 800)], [(1004, 786), (1100, 790), (1114, 890), (979, 878)],   # lamps
]

src, out = sys.argv[1:3]
im = Image.open(src).convert('RGB'); W, H = im.size; k = W / 1400
m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
s = lambda pts: [(x * k, y * k) for x, y in pts]
d.polygon(s(WALL), fill=255)
for x, y, a, b in OVALS: d.ellipse([(x - a) * k, (y - b) * k, (x + a) * k, (y + b) * k], fill=0)
for p in THINGS: d.polygon(s(p), fill=0)
m = np.asarray(m.filter(ImageFilter.GaussianBlur(1.1 * k)), float)[..., None] / 255
a = np.asarray(im, float)
y = (a @ np.array([.2126, .7152, .0722]))[..., None]
g = (y * TINT + (a - y) * SAT) * VAL
Image.fromarray(np.clip(a + (g - a) * m, 0, 255).astype('uint8')).save(out, quality=95, subsampling=0)
