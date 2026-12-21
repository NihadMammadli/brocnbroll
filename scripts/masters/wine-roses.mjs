/**
 * The roses of the wine card, cut free from the one dark colour they lie on, so that the
 * left and the right bunch may overlap on a narrow screen.
 *   pdfimages -all media/originals/menus/wine_card.pdf /tmp/wine   → wine-000.png
 *   saved as media/masters/textures/wine-roses.png
 *   node scripts/masters/wine-roses.mjs                            → wine-roses-cut.png
 *
 * Only what is connected to the middle of the card is taken away: the shadows inside the
 * roses are nearly the same colour, and stay.
 */
import sharp from 'sharp';

const DIR = 'media/masters/textures/';
const { data: d, info } = await sharp(`${DIR}wine-roses.png`).toColourspace('srgb').removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const GROUND = [70, 20, 26];
/** How far a pixel is from the ground colour. */
const far = (i) => Math.hypot(d[i * 3] - GROUND[0], d[i * 3 + 1] - GROUND[1], d[i * 3 + 2] - GROUND[2]);

const ground = new Uint8Array(W * H);
const queue = [Math.round(H * 0.5) * W + Math.round(W * 0.5)];
ground[queue[0]] = 1;
while (queue.length) {
  const i = queue.pop();
  const x = i % W;
  for (const n of [x > 0 && i - 1, x < W - 1 && i + 1, i >= W && i - W, i < W * (H - 1) && i + W]) {
    if (n === false || ground[n] || far(n) > 13) continue;
    ground[n] = 1;
    queue.push(n);
  }
}
const out = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  let a = ground[i] ? 0 : 255;
  /* the edge of a petal is half ground: as see-through as it is ground */
  if (a) {
    const x = i % W;
    const edge = [-1, 1, -W, W, -W - 1, -W + 1, W - 1, W + 1].some((o) => ground[i + o] && Math.abs(((i + o) % W) - x) < 2);
    if (edge) a = Math.min(255, Math.round(far(i) * 4));
  }
  out.set([d[i * 3], d[i * 3 + 1], d[i * 3 + 2], a], i * 4);
}
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toFile(`${DIR}wine-roses-cut.png`);
console.log(`wine-roses-cut.png ${W}×${H}, ${Math.round((100 * ground.reduce((n, g) => n + g, 0)) / ground.length)}% taken away`);
