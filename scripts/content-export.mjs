#!/usr/bin/env node
/**
 * Builds the client's workbook from content/site.json.
 *
 *   npm run content:export              → media/client/brocnbroll-content.xlsx
 *   npm run content:export -- out.xlsx
 *
 * The workbook always holds the words that are on the site now, so the client
 * edits real text instead of filling in a blank form. What they must not
 * change is locked.
 */
import fs from 'node:fs';
import ExcelJS from 'exceljs';
import { TEXT, FIELDS, LANGUAGES, SHEETS } from '../content/registry.mjs';

const out = process.argv[2] ?? 'media/client/brocnbroll-content.xlsx';
const data = JSON.parse(fs.readFileSync('content/site.json', 'utf8'));
const pictures = Object.keys(JSON.parse(fs.readFileSync('content/images.json', 'utf8')));

const OX = 'FF4B1213';
const PEACH = 'FFFEECDC';
const ROSE = 'FFA3243B';
const SOFT = 'FFFFF6EE';
const GREY = 'FF6B5A55';
const fill = (argb) => ({ type: 'pattern', pattern: 'solid', fgColor: { argb } });
const line = { style: 'thin', color: { argb: 'FFE7CFC0' } };
const box = { top: line, left: line, bottom: line, right: line };
const PROTECT = { selectLockedCells: true, selectUnlockedCells: true, formatCells: true, formatColumns: true, formatRows: true };
const tall = (text, chars) => String(text ?? '').split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / chars)), 0) * 15 + 6;

const wb = new ExcelJS.Workbook();
wb.creator = "Broc'n Broll";

function header(ws, cells) {
  const row = ws.addRow(cells);
  row.height = 26;
  row.eachCell((c) => {
    c.font = { bold: true, size: 11, color: { argb: PEACH } };
    c.fill = fill(OX);
    c.alignment = { vertical: 'middle', wrapText: true };
    c.border = box;
  });
  return row;
}
function open(cell, value, wrap) {
  cell.value = value;
  cell.protection = { locked: false };
  cell.alignment = { vertical: 'top', wrapText: wrap };
  cell.border = box;
  cell.font = { size: 11 };
}

/* ---------------------------------------------------------- Read me first */
{
  const ws = wb.addWorksheet('Read me first', { properties: { tabColor: { argb: ROSE } } });
  ws.getColumn(1).width = 112;
  const lines = [
    ['h', "How to change the Broc'n Broll website"],
    ['p', `Every word on the website is in this file, in ${LANGUAGES.map((l) => l.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Change what you want, save the file and send it back. That is all.`],
    ['t', 'Five things to know'],
    ['p', '1.  Type only in the white cells. The coloured ones are labels and are locked.'],
    ['p', '2.  Do not rename the tabs or change the columns. Adding and removing rows is fine.'],
    ['p', '3.  To leave something out, empty the cell. The website leaves that part out and never shows a gap.'],
    ['p', '4.  Words between *stars* in a heading appear in the curly handwriting of your logo: Our *menu*'],
    ['p', '5.  For a new line inside a cell, hold Alt and press Enter.'],
    ['p', 'When you change a text in one language, change it in the others too. They are side by side.'],
    ['t', 'The menu'],
    ['p', 'One row is one dish or drink. The first column says which section it belongs to. New sections go on the "Menu sections" tab.'],
    ['p', 'Prices: just the number, 12.00. For different sizes: 25cl 3.50 / 33cl 4.50. Do not type the € sign.'],
    ['p', 'Allergens: the numbers from your printed menu, with commas. Guests with an allergy rely on them, so copy them from the kitchen and never guess.'],
    ['t', 'Opening hours'],
    ['p', 'One row per day. The website uses them to say "Open now", and Google reads them too.'],
    ['t', 'Photographs'],
    ['p', 'Columns called "Picture" hold the name of a picture that is already on the site, or the full link (https://…) of a new one. If you have only the file, send it along and say where it should go.'],
    ['p', 'Photos that stand up (taller than wide) fit the frames best. Only use photos in which people have agreed to appear.'],
    ['p', `The pictures you can use by name: ${pictures.join(', ')}.`],
    ['t', 'Before you send it back'],
    ['p', 'Save as an Excel file (.xlsx). In Google Sheets: File → Download → Microsoft Excel.'],
    ['p', 'You cannot break the website with this file. Everything is checked before it goes live, and the old version can always come back.'],
  ];
  for (const [kind, text] of lines) {
    const cell = ws.addRow([text]).getCell(1);
    cell.alignment = { wrapText: true, vertical: 'middle' };
    cell.font = kind === 'h' ? { bold: true, size: 18, color: { argb: OX } } : kind === 't' ? { bold: true, size: 12, color: { argb: ROSE } } : { size: 11 };
    ws.lastRow.height = kind === 'h' ? 36 : kind === 't' ? 30 : tall(text, 108);
  }
  await ws.protect('', PROTECT);
}

/* ------------------------------------------------------------------- Text */
{
  const ws = wb.addWorksheet('Text', { properties: { tabColor: { argb: OX } }, views: [{ state: 'frozen', ySplit: 1, xSplit: 1 }] });
  const N = LANGUAGES.length;
  ws.columns = [{ width: 32 }, ...LANGUAGES.map(() => ({ width: 52 })), { width: 52 }, { width: 24, hidden: true }];
  header(ws, ['What to change', ...LANGUAGES.map((l) => l.own), 'Notes', 'id']);
  for (const f of TEXT) {
    if (f.group) {
      const row = ws.addRow([f.group]);
      ws.mergeCells(row.number, 1, row.number, N + 2);
      row.height = 24;
      row.getCell(1).font = { bold: true, size: 11, color: { argb: ROSE } };
      row.getCell(1).fill = fill(PEACH);
      row.getCell(1).alignment = { vertical: 'middle' };
      continue;
    }
    const v = data.text[f.path] ?? {};
    const notes = [f.help, f.same ? 'Same in every language.' : '', f.required === false ? 'May be left empty.' : ''].filter(Boolean).join(' ');
    const row = ws.addRow([f.label, ...LANGUAGES.map(() => ''), notes, f.path]);
    row.getCell(1).font = { bold: true, size: 11, color: { argb: OX } };
    row.getCell(N + 2).font = { italic: true, size: 10, color: { argb: GREY } };
    for (const i of [1, N + 2]) row.getCell(i).alignment = { vertical: 'top', wrapText: true };
    LANGUAGES.forEach((l, i) => {
      if (f.same && i) row.getCell(i + 2).fill = fill(SOFT);
      else open(row.getCell(i + 2), (f.same ? v.all : v[l.code]) ?? '', true);
    });
    row.height = Math.max(20, ...LANGUAGES.map((l) => tall(f.same ? v.all : v[l.code], 48)), tall(notes, 50));
  }
  await ws.protect('', PROTECT);
}

/* ------------------------------------------------------------ the lists */
for (const sheet of SHEETS) {
  const ws = wb.addWorksheet(sheet.name, { properties: { tabColor: { argb: OX } }, views: [{ state: 'frozen', ySplit: 2, xSplit: sheet.freeze ?? 0 }] });
  ws.columns = sheet.columns.map((c) => ({ width: c.width ?? 24 }));
  const intro = ws.addRow([sheet.intro]);
  ws.mergeCells(1, 1, 1, Math.min(sheet.columns.length, 6));
  intro.height = tall(sheet.intro, 120) + 12;
  intro.getCell(1).font = { italic: true, size: 10, color: { argb: GREY } };
  intro.getCell(1).fill = fill(SOFT);
  intro.getCell(1).alignment = { wrapText: true, vertical: 'middle' };
  header(ws, sheet.columns.map((c) => (c.required ? `${c.header} *` : c.header))).eachCell((cell, i) => {
    const c = sheet.columns[i - 1];
    const note = [c.help, c.required ? 'Must be filled in.' : ''].filter(Boolean).join(' ');
    if (note) cell.note = note;
  });
  const rows = data[sheet.key] ?? [];
  const last = 2 + rows.length + (sheet.spare ?? 10);
  for (let r = 3; r <= last; r++) {
    const item = rows[r - 3] ?? {};
    const row = ws.getRow(r);
    sheet.columns.forEach((c, i) => {
      const cell = row.getCell(i + 1);
      open(cell, item[c.key] ?? '', Boolean(c.wrap));
      cell.numFmt = '@'; /* text, so Excel does not turn 13:00 or 1, 3 into something else */
      const list = c.choices ? `"${c.choices.join(',')}"` : c.section ? `'Menu sections'!$A$3:$A$${2 + data.sections.length + 6}` : null;
      if (list) cell.dataValidation = { type: 'list', allowBlank: !c.required, formulae: [list], showErrorMessage: true, errorTitle: 'Pick from the list', error: 'Please choose one of the values in the list.' };
    });
    row.height = Math.max(18, ...sheet.columns.map((c) => (c.wrap ? tall(item[c.key], (c.width ?? 24) - 2) : 18)));
  }
  await ws.protect('', { ...PROTECT, insertRows: true, deleteRows: true, sort: true });
}

await wb.xlsx.writeFile(out);
console.log(`content:export: ✓ ${out} (${Math.round(fs.statSync(out).size / 1024)} KB), ${wb.worksheets.length} sheets, ${FIELDS.length} texts, ${data.menu.length} dishes and drinks`);
