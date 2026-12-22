#!/usr/bin/env node
/**
 * Validates content/site.json against content/registry.mjs.
 *
 * Runs before every build, and again inside content:update, so a workbook that
 * was filled in wrongly can never reach the site quietly. Errors stop the
 * build; warnings are printed and let it through.
 */
import fs from 'node:fs';
import { FIELDS, FILL, LANGUAGES, SHEETS, parsePrice, parseAllergens } from '../content/registry.mjs';

const file = process.argv[2] ?? 'content/site.json';
const pictures = JSON.parse(fs.readFileSync('content/images.json', 'utf8'));
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

let data;
try {
  data = JSON.parse(fs.readFileSync(file, 'utf8'));
} catch (e) {
  console.error(`content:check: ${file} cannot be read. ${e.message}`);
  process.exit(1);
}
if (data.schema !== 1) err('file', `schema is ${JSON.stringify(data.schema)}, expected 1.`);

const broken = (v) => v.includes('�');

/* ------------------------------------------------------------------- text */
for (const f of FIELDS) {
  const entry = data.text?.[f.path];
  const where = `Text › ${f.groupName} › ${f.label}`;
  if (!entry) {
    err(where, `the row "${f.path}" is missing.`);
    continue;
  }
  for (const lang of f.same ? ['all'] : LANGUAGES.map((l) => l.code)) {
    const v = String(entry[lang] ?? '').trim();
    const at = f.same ? where : `${where} (${LANGUAGES.find((l) => l.code === lang).name})`;
    if (!v) {
      if (f.required !== false) err(at, 'is empty, and this one cannot be left empty.');
      continue;
    }
    if (broken(v)) err(at, 'contains broken characters. Save the file again as an Excel workbook.');
    if ((v.match(/\*/g) ?? []).length % 2) err(at, 'has an odd number of * characters. They work in pairs: "Our *menu*".');
    for (const token of (entry.en ?? '').match(/\{\w+\}/g) ?? []) if (!v.includes(token)) err(at, `must contain ${token}, which the site fills in.`);
  }
}
for (const key of Object.keys(data.text ?? {})) if (!FIELDS.some((f) => f.path === key)) warn('Text', `"${key}" is not used by the site and is ignored.`);
for (const p of ['contact.bookingUrl', 'address.mapsUrl']) if (!/^https:\/\/\S+$/.test(data.text?.[p]?.all ?? '')) err('Text', `${p} must be a full link that starts with https://`);
if (!/^-?\d+\.\d{4,}, ?-?\d+\.\d{4,}$/.test(data.text?.['address.geo']?.all ?? '')) err('Text › Place on the map', 'must be two numbers such as 51.2207165, 4.4009742.');
for (const { code: l } of LANGUAGES) if (!/^\+\d[\d\s]{8,}$/.test(data.text?.['contact.phone']?.[l] ?? '')) err('Text › Phone number', `"${data.text?.['contact.phone']?.[l]}" must start with + and the country code, such as +32 470 00 00 00.`);

for (const [p, name] of [['contact.restaurant', 'Phone number of the restaurant']]) if (!/^\+\d[\d\s]{8,}$/.test(data.text?.[p]?.all ?? '')) err(`Text › ${name}`, 'must start with + and the country code, such as +32 470 00 00 00.');
if (!/^\+\d[\d\s]{8,}$/.test(data.text?.['contact.whatsapp']?.all ?? '')) err('Text › WhatsApp number', 'must start with + and the country code, such as +32 470 00 00 00.');

/* ------------------------------------------------------------------ lists */
const sections = new Set((data.sections ?? []).map((s) => s.en));
const numbers = new Set((data.allergens ?? []).map((a) => String(a.no)));
for (const sheet of SHEETS) {
  const rows = data[sheet.key];
  if (!Array.isArray(rows) || !rows.length) {
    err(sheet.name, 'has no rows.');
    continue;
  }
  rows.forEach((row, i) => {
    const where = `${sheet.name} › row ${i + 3}${row.en ? ` (${row.en})` : ''}`;
    for (const c of sheet.columns) {
      const v = String(row[c.key] ?? '').trim();
      if (!v) {
        if (c.required) err(where, `"${c.header}" is empty, and it cannot be.`);
        continue;
      }
      if (broken(v)) err(where, `"${c.header}" contains broken characters.`);
      /* a Russian С looks like a Latin C but breaks search; the old menu had three */
      if (/[Ѐ-ӿ]/.test(v)) err(where, `"${c.header}" contains a Cyrillic letter that only looks like a Latin one ("${v.match(/[Ѐ-ӿ]/)[0]}"). Type it again.`);
      if (c.choices && !c.choices.includes(v)) err(where, `"${c.header}" must be one of ${c.choices.join(', ')}, not "${v}".`);
      if (c.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) err(where, `"${c.header}" must be a time such as 13:00, not "${v}".`);
      if (c.section && !sections.has(v)) err(where, `there is no section "${v}". The sections are: ${[...sections].join(', ')}.`);
      if (c.price && !parsePrice(v)) err(where, `the price "${v}" cannot be read. Write 12.00, or 25cl 3.50 / 33cl 4.50.`);
      if (c.allergens) for (const n of parseAllergens(v)) if (!numbers.has(n)) err(where, `allergen "${n}" is not on the Allergens sheet.`);
      if (c.image && !/^https:\/\/\S+$/.test(v) && !pictures[v]) err(where, `there is no picture called "${v}". Use a full https:// link, or one of: ${Object.keys(pictures).join(', ')}.`);
    }
    if (sheet.key === 'faq') for (const c of sheet.columns) for (const token of String(row[c.key] ?? '').match(/\{.*?\}/g) ?? []) if (!FILL.includes(token)) err(where, `"${c.header}" contains ${token}. The site can only fill in ${FILL.join(', ')}.`);
    if (sheet.key === 'hours' && Boolean(row.open) !== Boolean(row.close)) err(where, 'has only one of its two times. Fill in both, or clear both for a closed day.');
    if (sheet.key === 'menu' && row.home && !row.picture) err(where, `is marked "${row.home}" for the home page, which needs a picture.`);
  });
}
const days = (data.hours ?? []).map((h) => h.day);
if (new Set(days).size !== 7 || days.length !== 7) err('Opening hours', 'must have each of the seven days exactly once.');
for (const s of sections) if (!(data.menu ?? []).some((m) => m.section === s)) warn('Menu sections', `"${s}" has no dishes, so it is not shown.`);
if (!(data.menu ?? []).some((m) => m.section === 'Burgers' && m.picture)) warn('Menu', 'no burger has a picture, so the burger carousel is empty.');

for (const w of warnings) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
if (errors.length) {
  console.log(`\ncontent:check: ${errors.length} problem${errors.length === 1 ? '' : 's'} to fix.`);
  process.exit(1);
}
console.log(`content:check: ✓ ${FIELDS.length} texts in ${LANGUAGES.length} languages · ${data.menu.length} dishes and drinks in ${sections.size} sections`);
