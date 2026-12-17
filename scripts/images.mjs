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
    process.exit(1);
  }
  const { width: W, height: H, hasAlpha } = await sharp(src).metadata();
  let [left, top, width, height] = [0, 0, W, H];
  if (r.aspect) {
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

  const cut = () => sharp(src).extract({ left, top, width, height });
  const sizes = [];
  for (const w of widths) {
    const file = path.join(OUT, `${r.name}-${w}.webp`);
    await cut().resize({ width: w }).webp({ quality: r.quality ?? 76, alphaQuality: 88, effort: 6 })
      .withExif({ IFD0: { ImageDescription: r.origin, Copyright: "Broc'n Broll" } }).toFile(file);
    const bytes = fs.statSync(file).size;
    total += bytes;
    sizes.push(`${w}w ${Math.round(bytes / 1024)}K`);
  }
  const w = widths.at(-1);
  const blur = hasAlpha ? undefined : `data:image/webp;base64,${(await cut().resize({ width: 16 }).webp({ quality: 40 }).toBuffer()).toString('base64')}`;
  manifest[r.name] = { widths, width: w, height: Math.round((w * height) / width), ...(blur && { blur }) };
  console.log(`  ✓ ${r.name.padEnd(22)} ${sizes.join(' · ')}`);
}
for (const k of Object.keys(manifest)) if (!RECIPES.some((r) => r.name === k)) delete manifest[k];
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
console.log(`images: ✓ ${Object.keys(manifest).length} pictures, ${Math.round(total / 1024)} KB written. ${MANIFEST} updated.`);
