/**
 * The photographs the client sent on 16 December 2026, made into masters.
 *   node scripts/masters/photos.mjs
 * The two of the first screen get the site's grade here and not in images.mjs,
 * because room.py puts the same file behind the doors and the two must match.
 */
import sharp from 'sharp';

const TERRACE = "Broc'n Broll/WhatsApp Unknown 2026-12-16 at 09.19.47";
const INSIDE = "Broc'n Broll/photos interior 28.10";
const grade = (im) => im.modulate({ saturation: 0.88 }).linear([1.02, 1, 0.965], [0, 0, 0]);

for (const [from, to, graded] of [
  [`${TERRACE}/IMG_5131.JPG.jpeg`, 'terrace'],
  [`${INSIDE}/IMG_5284.JPG`, 'lounge'],
  [`${INSIDE}/IMG_5278.JPG`, 'long-table'],
  [`${INSIDE}/IMG_5264.jpg`, 'room-wide', true],
  [`${INSIDE}/IMG_5271.jpg`, 'room-tall', true],
]) {
  const im = sharp(from).rotate();
  const { width, height } = await (graded ? grade(im) : im).jpeg({ quality: 95, chromaSubsampling: '4:4:4' }).toFile(`media-src/photos/${to}.jpg`);
  console.log(`${to}.jpg ${width} × ${height}`);
}
