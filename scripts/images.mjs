#!/usr/bin/env node
/**
 * Cuts and resizes every picture in scripts/images.config.mjs.
 *
 *   npm run images              everything
 *   npm run images -- clock     only the pictures whose name contains "clock"
 *
 * Writes public/img/<name>-<width>.webp and content/images.json, which the
 * Photo component reads to build srcset. Nothing is ever enlarged.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { RECIPES } from './images.config.mjs';

const SRC = 'media/masters';
const OUT = 'public/img';
const MANIFEST = 'content/images.json';
const only = process.argv[2];

fs.mkdirSync(OUT, { recursive: true });
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
let total = 0;

for (const r of RECIPES) {
  if (only && !r.name.includes(only)) continue;
  const src = path.join(SRC, r.src);
  if (!fs.existsSync(src)) {
    console.error(`images: ${r.name}: the master ${src} is not there.`);
    process.exitCode = 1;
    continue;
  }
  const { width: W, height: H, hasAlpha } = await sharp(src).metadata();
  let [left, top, width, height] = [0, 0, W, H];
  if (r.crop) {
    [left, top, width, height] = r.crop.map((v, i) => Math.round(v * (i % 2 ? H : W)));
  } else if (r.aspect) {
    const [fx, fy] = r.focus ?? [0.5, 0.5];
    if (W / H > r.aspect) {
      width = Math.round(H * r.aspect);
      left = Math.round(Math.min(Math.max(fx * W - width / 2, 0), W - width));
    } else {
      height = Math.round(W / r.aspect);
      top = Math.round(Math.min(Math.max(fy * H - height / 2, 0), H - height));
    }
  }
  const widths = [...new Set(r.widths.map((w) => Math.min(w, width)))];
  for (const old of fs.readdirSync(OUT)) if (new RegExp(`^${r.name}-\\d+\\.webp$`).test(old)) fs.unlinkSync(path.join(OUT, old));

  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const cut = async () => {
    let im = sharp(src).extract({ left, top, width, height });
    if (r.grade) im = im.modulate({ saturation: 0.88 }).linear([1.02, 1, 0.965], [0, 0, 0]);
    if (r.tone) {
      const [a, b] = r.tone.map(hex);
      /* a little softer first: the weave of the paper turns into blocks when compressed */
      const { data, info } = await im.blur(1.1).greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
      const px = info.width * info.height;
      const rgb = Buffer.alloc(px * 3);
      for (let i = 0; i < px; i++) for (let c = 0; c < 3; c++) rgb[i * 3 + c] = a[c] + ((b[c] - a[c]) * data[i * info.channels]) / 255;
      im = sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } });
    }
    return im;
  };
  const sizes = [];
  for (const w of widths) {
    const file = path.join(OUT, `${r.name}-${w}.webp`);
    await (await cut()).resize({ width: w }).webp({ quality: r.quality ?? 76, alphaQuality: 88, effort: 6 })
      .withExif({ IFD0: { ImageDescription: r.origin, Copyright: "Broc'n Broll" } }).toFile(file);
    const bytes = fs.statSync(file).size;
    total += bytes;
    sizes.push(`${w}w ${Math.round(bytes / 1024)}K`);
  }
  const w = widths.at(-1);
  const blur = hasAlpha ? undefined : `data:image/webp;base64,${(await (await cut()).resize({ width: 16 }).webp({ quality: 40 }).toBuffer()).toString('base64')}`;
  manifest[r.name] = { widths, width: w, height: Math.round((w * height) / width), ...(blur && { blur }) };
  console.log(`  ✓ ${r.name.padEnd(22)} ${sizes.join(' · ')}`);
}
/* a picture that is no longer listed leaves the site too */
for (const k of Object.keys(manifest)) if (!RECIPES.some((r) => r.name === k)) delete manifest[k];
for (const f of fs.readdirSync(OUT)) if (!RECIPES.some((r) => new RegExp(`^${r.name}-\\d+\\.webp$`).test(f))) fs.unlinkSync(path.join(OUT, f));
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
console.log(`images: ✓ ${Object.keys(manifest).length} pictures, ${Math.round(total / 1024)} KB written. ${MANIFEST} updated.`);
