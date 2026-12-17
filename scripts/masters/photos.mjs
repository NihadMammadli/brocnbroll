/**
 * The photographs the client sent on 16 December 2026, made into masters.
 *   node scripts/masters/photos.mjs
 * The two of the first screen get the site's grade here and not in images.mjs,
 * because room.py puts the same file behind the doors and the two must match.
 */
import sharp from 'sharp';

const TERRACE = "media/originals/photos/terrace";
const INSIDE = "media/originals/photos";
const grade = (im) => im.modulate({ saturation: 0.88 }).linear([1.02, 1, 0.965], [0, 0, 0]);

for (const [from, to, graded] of [
  [`${TERRACE}/terrace-tables-5131.jpg`, 'terrace'],
  [`${INSIDE}/lounge/lounge-fireplace-5284.jpg`, 'lounge'],
  [`${INSIDE}/interior/long-table-5278.jpg`, 'long-table'],
  [`${INSIDE}/interior/dining-room-wide-with-sofa-5264.jpg`, 'room-wide', true],
  [`${INSIDE}/interior/dining-room-tall-5271.jpg`, 'room-tall', true],
]) {
  const im = sharp(from).rotate();
  const { width, height } = await (graded ? grade(im) : im).jpeg({ quality: 95, chromaSubsampling: '4:4:4' }).toFile(`media/masters/photos/${to}.jpg`);
  console.log(`${to}.jpg ${width} × ${height}`);
}
