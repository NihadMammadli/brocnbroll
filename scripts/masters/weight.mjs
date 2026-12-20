/**
 * The weight of the cuckoo clock. The photograph ends in the middle of the pine cone and
 * of the chains, so it hung there cut off. The cone gets its lower end from its own upper
 * end, turned over, and each chain ends in a ring, as they do on such a clock.
 *   node scripts/masters/weight.mjs     clock-weight.png → clock-weight-whole.png
 */
import sharp from 'sharp';

const DIR = 'media/masters/cutouts/';
const { data: d, info } = await sharp(`${DIR}clock-weight.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const at = (x, y) => (y * W + x) * 4;
/** The left and right edge of the cone in a row. */
const edge = (y) => {
  let l = 126;
  let r = 126;
  while (l > 84 && d[at(l - 1, y) + 3] > 120) l--;
  while (r < 166 && d[at(r + 1, y) + 3] > 120) r++;
  return [l, r];
};
const JOIN = H - 10;
const [jl, jr] = edge(JOIN);
/* the row of the upper end that is as wide as the cone is at the cut */
let top = 250;
for (let y = 250; y < 330; y++) {
  const [l, r] = edge(y);
  if (r - l >= jr - jl) {
    top = y;
    break;
  }
}
const tip = 247; // where the cone begins under the pendulum
const extra = top - tip;
const out = Buffer.alloc(W * (JOIN + extra + 6) * 4);
const OH = JOIN + extra + 6;
const [tl, tr] = edge(top);
const shift = Math.round((jl + jr - tl - tr) / 2);
for (let y = 0; y < OH; y++)
  for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 4;
    const cone = x > 80 && x < 170;
    if (y < JOIN && (cone || y < 400)) d.copy(out, o, at(x, y), at(x, y) + 4);
    if (cone && y >= JOIN - 14) {
      const sy = top + 14 - (y - (JOIN - 14));
      const sx = x - shift;
      if (sy < tip || sy >= H) continue;
      const [l, r] = edge(sy);
      const s = at(sx, sy);
      const a = sx >= l && sx <= r ? d[s + 3] : 0;
      const t = Math.min(1, (y - (JOIN - 14)) / 14); // the two halves melt into each other
      for (let c = 0; c < 3; c++) out[o + c] = Math.round(out[o + c] * (1 - t) + d[s + c] * t);
      out[o + 3] = y < JOIN ? Math.max(out[o + 3], a) : a;
    }
  }
const base = await sharp(out, { raw: { width: W, height: OH, channels: 4 } }).png().toBuffer();
/* the chains hang free: fade their cut ends under a ring */
const ring = (x, y) => `<circle cx="${x}" cy="${y}" r="7.5" fill="none" stroke="#231a17" stroke-width="3.6"/><path d="M${x - 5} ${y - 5}a7 7 0 0 1 9-1" fill="none" stroke="#8d7a70" stroke-width="1.1" stroke-linecap="round"/>`;
const chainX = (from, to, y) => {
  let s = 0;
  let n = 0;
  for (let x = from; x < to; x++) if (d[at(x, y) + 3] > 120) (s += x), n++;
  return Math.round(s / n);
};
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${OH}">${ring(chainX(30, 75, 396), 405)}${ring(chainX(168, 200, 396), 405)}</svg>`;
await sharp(base).composite([{ input: Buffer.from(svg) }]).png().toFile(`${DIR}clock-weight-whole.png`);
console.log(`clock-weight-whole.png ${W} × ${OH}: joined at ${JOIN}, ${extra} px added from rows ${tip} to ${top}`);
