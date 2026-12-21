#!/usr/bin/env node
/**
 * Reads the client's workbook back into content/site.json.
 *
 *   npm run content:update -- ~/Downloads/brocnbroll-content.xlsx
 *
 * Nothing is written until the new content passes content:check, so a workbook
 * with a mistake in it leaves the site exactly as it was. On success it prints
 * what changed. Columns are found by their heading, so an older workbook with
 * fewer languages still works: what it does not have stays as it is on the site.
 */
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import ExcelJS from 'exceljs';
import { FIELDS, LANGUAGES, SHEETS } from '../content/registry.mjs';

const src = process.argv[2];
const target = 'content/site.json';
const tmp = '.content-import.json';
const stop = (...lines) => {
  console.error(`content:update: ${lines.join('\n  ')}`);
  process.exit(1);
};

if (!src) stop('which workbook?', 'npm run content:update -- path/to/brocnbroll-content.xlsx');
if (!fs.existsSync(src)) stop(`there is no file at ${src}`);
if (!/\.xlsx$/i.test(src)) stop(`${src} is not an .xlsx workbook.`, 'Ask for it again, saved as Excel Workbook (.xlsx).', 'Numbers: File → Export To → Excel. Google Sheets: File → Download → Microsoft Excel.');

const wb = new ExcelJS.Workbook();
try {
  await wb.xlsx.readFile(src);
} catch {
  stop(`${src} could not be opened.`, 'It may be damaged, or renamed to .xlsx without being converted. Ask for it again.');
}
const need = (name) => wb.getWorksheet(name) ?? stop(`the workbook has no sheet called "${name}".`, `It has: ${wb.worksheets.map((w) => w.name).join(', ')}`);

const tidy = (v) => String(v ?? '').replace(/\r\n/g, '\n').replace(/ /g, ' ').trim();
/** Whatever Excel did to the cell (rich text, a link, a number, a time), read it as text. */
function read(row, i, col = {}) {
  const v = row.getCell(i).value;
  if (v == null) return '';
  if (v instanceof Date) return v.toISOString().slice(11, 16);
  if (typeof v === 'number') {
    if (col.time) return new Date(Math.round(v * 86400) * 1000).toISOString().slice(11, 16);
    return col.price ? v.toFixed(2) : String(v);
  }
  if (typeof v === 'object') {
    if (v.richText) return tidy(v.richText.map((r) => r.text).join(''));
    if (v.hyperlink) return tidy(typeof v.text === 'object' ? v.text.richText?.map((r) => r.text).join('') : v.text);
    if ('result' in v) return tidy(v.result);
  }
  return tidy(v);
}

const prev = JSON.parse(fs.readFileSync(target, 'utf8'));
/** Where each heading is: { English: 2, Nederlands: 3, … } */
const headings = (ws, n) => {
  const at = {};
  ws.getRow(n).eachCell((c, i) => (at[tidy(c.value).replace(/ \*$/, '')] = i));
  return at;
};

const pictures = JSON.parse(fs.readFileSync('content/images.json', 'utf8'));
const text = {};
const top = headings(need('Text'), 1);
if (!top.English || !top.id) stop('the headings of the Text sheet are gone.', 'Ask for the original workbook back.');
const missing = LANGUAGES.filter((l) => !top[l.own]);
need('Text').eachRow((row, n) => {
  if (n === 1) return;
  const f = FIELDS.find((x) => x.path === read(row, top.id)) ?? FIELDS.find((x) => x.label === read(row, 1) && !text[x.path]);
  if (f) text[f.path] = f.same ? { all: read(row, top.English) } : Object.fromEntries(LANGUAGES.map((l) => [l.code, top[l.own] ? read(row, top[l.own]) : (prev.text?.[f.path]?.[l.code] ?? '')]));
});
const newer = FIELDS.filter((f) => !text[f.path] && missing.length === 0 && prev.text?.[f.path]);
if (newer.filter((f) => !f.since).length > 4) stop(`${newer.length} rows are missing from the Text sheet:`, ...newer.slice(0, 8).map((f) => `• ${f.groupName} › ${f.label}`), 'Were rows deleted? Ask for the original workbook back.');
for (const f of newer) text[f.path] = prev.text[f.path];
if (missing.length) for (const f of FIELDS) text[f.path] ??= prev.text?.[f.path];
const lost = FIELDS.filter((f) => !text[f.path]);
if (lost.length) stop(`${lost.length} row(s) are missing from the Text sheet:`, ...lost.slice(0, 8).map((f) => `• ${f.groupName} › ${f.label}`), 'Was a row deleted? Ask for the original workbook back.');

const lists = {};
/** Sheets that did not exist yet when this workbook was made. They stay as they are on the site. */
const older = [];
for (const sheet of SHEETS) {
  lists[sheet.key] = [];
  if (sheet.since && !wb.getWorksheet(sheet.name)) {
    lists[sheet.key] = prev[sheet.key];
    older.push(sheet.name);
    continue;
  }
  const at = headings(need(sheet.name), 2);
  const gone = sheet.columns.filter((c) => !at[c.header]);
  if (gone.some((c) => !LANGUAGES.some((l) => c.header.includes(l.name)))) stop(`the sheet "${sheet.name}" has lost a column: ${gone.map((c) => c.header).join(', ')}.`, 'Ask for the original workbook back.');
  need(sheet.name).eachRow((row, n) => {
    if (n <= 2) return;
    const item = Object.fromEntries(sheet.columns.map((c) => [c.key, at[c.header] ? read(row, at[c.header], c) : '']));
    if (!Object.values(item).some(Boolean)) return;
    const old = gone.length && (prev[sheet.key] ?? []).find((o) => o.en === item.en && (o.section ?? '') === (item.section ?? ''));
    if (old) {
      for (const c of gone) item[c.key] = old[c.key] ?? '';
      /* pictures that were replaced on the site since that workbook was made */
      for (const c of sheet.columns) if (c.image && !/^https:/.test(item[c.key]) && !pictures[item[c.key]]) item[c.key] = old[c.key] ?? '';
    }
    lists[sheet.key].push(item);
  });
}

/* Before the wine card (21 December 2026) the wines were one section among the drinks. */
if (older.length && !lists.sections.some((s) => s.side === 'wine')) {
  const card = prev.sections.filter((s) => s.side === 'wine');
  const wines = prev.menu.filter((m) => card.some((s) => s.en === m.section));
  const put = (list, isOld, isNext, rows) => {
    const rest = list.filter((r) => !isOld(r));
    const at = rest.findIndex(isNext);
    rest.splice(at < 0 ? rest.length : at, 0, ...rows);
    return rest;
  };
  lists.sections = put(lists.sections, (s) => s.en === 'Wine', (s) => s.side === 'drinks', card);
  const drinks = lists.sections.filter((s) => s.side === 'drinks').map((s) => s.en);
  lists.menu = put(lists.menu, (m) => m.section === 'Wine', (m) => drinks.includes(m.section), wines);
  older.push('the wine card');
}

fs.writeFileSync(tmp, JSON.stringify({ schema: 1, text, ...lists }, null, 1) + '\n');
const check = spawnSync('node', ['scripts/content-check.mjs', tmp], { encoding: 'utf8' });
process.stdout.write(check.stdout ?? '');
process.stderr.write(check.stderr ?? '');
if (check.status !== 0) {
  fs.unlinkSync(tmp);
  console.log('\ncontent:update: nothing was changed. Fix the workbook and run it again.');
  process.exit(1);
}

const notes = [];
if (older.length || newer.length) notes.push(`this workbook is older than ${[...older, ...newer.map((f) => `"${f.label}"`)].slice(0, 6).join(', ')}${older.length + newer.length > 6 ? ' and more' : ''}: those stay as they are on the site`);
if (missing.length) notes.push(`this workbook has no ${missing.map((l) => l.name).join(' or ')}: those texts stay as they were. Check them where the English changed`);
for (const f of FIELDS) for (const l of f.same ? ['all'] : LANGUAGES.map((x) => x.code)) {
  if (tidy(prev.text?.[f.path]?.[l]) !== text[f.path][l]) notes.push(`${f.groupName} › ${f.label}${f.same ? '' : ` (${l.toUpperCase()})`}`);
}
for (const s of SHEETS) {
  const key = (r) => JSON.stringify(s.columns.map((c) => tidy(r[c.key])));
  const a = (prev[s.key] ?? []).map(key);
  const b = lists[s.key].map(key);
  const add = b.filter((r) => !a.includes(r)).length;
  const gone = a.filter((r) => !b.includes(r)).length;
  if (add || gone) notes.push(`${s.name}: ${add} new or changed, ${gone} replaced or removed (${a.length} → ${b.length} rows)`);
  else if (a.join() !== b.join()) notes.push(`${s.name}: new order`);
}
fs.renameSync(tmp, target);
console.log(notes.length ? `\n${notes.map((n) => `  · ${n}`).join('\n')}` : '\n  · nothing changed, the workbook matches the site');
console.log(`\ncontent:update: ✓ ${target} written. Run "npm run dev" to look, then commit.`);
