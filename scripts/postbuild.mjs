#!/usr/bin/env node
/**
 * After `next build`: audits what search engines will read, and fails the build
 * if a page lost its title, description, canonical, share card, language or
 * single <h1>.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LANGUAGES } from '../content/registry.mjs';

const OUT = 'out';
fs.writeFileSync(path.join(OUT, '.nojekyll'), ''); /* GitHub Pages would hide _next/ */
const need = {
  title: /<title>[^<]{10,70}<\/title>/,
  description: /<meta name="description" content="[^"]{50,200}"/,
  canonical: /<link rel="canonical" href="https?:\/\/[^"]+"/,
  'share card': /<meta property="og:image" content="[^"]+"/,
};
const problems = [];
const pages = LANGUAGES.flatMap((l) => ['', 'menu/'].map((p) => ({ page: `${l.root.slice(1)}${p}index.html`, locale: l.locale })));
for (const { page, locale } of pages) {
  const html = fs.readFileSync(path.join(OUT, page), 'utf8').replace(/&amp;/g, '&').replace(/&#x27;/g, "'");
  for (const [what, re] of Object.entries(need)) if (!re.test(html)) problems.push(`${page}: ${what}`);
  if (!html.includes(` lang="${locale}"`)) problems.push(`${page}: is not marked as ${locale}`);
  for (const l of LANGUAGES) if (!new RegExp(`<link rel="alternate" hrefLang="${l.locale}"`, 'i').test(html)) problems.push(`${page}: does not point to its ${l.name} version`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${page}: ${h1} h1 headings instead of one`);
}
if (!fs.existsSync(path.join(OUT, 'og.jpg'))) problems.push('og.jpg is missing');
if (problems.length) {
  console.error(`postbuild: ✗ ${problems.join('\n             ')}`);
  process.exit(1);
}
console.log(`postbuild: ✓ ${pages.length} pages, each with a title, description, canonical, share card and one h1`);
