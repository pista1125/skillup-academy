// A feladatfájlok ellenőrzése (szerkezet, besorolás, válaszok, ábratípusok, évfolyamszint).
// Futtatás: node src/components/math/competency-matrix/tools/validate_tasks.mjs [--grade 4] [--cell A-A] [--quiet]
// Kilépési kód: 1, ha van HIBA (figyelmeztetés nem számít).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, GRADES, CELLS, loadSlots, gradeTaskId } from './taskFiles.mjs';

const args = process.argv.slice(2);
const argOf = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : null;
};
const onlyGrade = argOf('--grade') ? Number(argOf('--grade')) : null;
const onlyCell = argOf('--cell');
const quiet = args.includes('--quiet');

// --- Taxonómia (taxonomy.ts) és ábratípusok (visuals/Visual.tsx) kiolvasása forrásból ---
function parseTaxonomyBlocks(src, exportName) {
  const start = src.indexOf(`export const ${exportName}`);
  const end = src.indexOf('];', start);
  const block = src.slice(start, end);
  const out = {};
  for (const part of block.split(/\n  \{\n/).slice(1)) {
    const id = /id: '([A-Z])'/.exec(part)?.[1];
    if (!id) continue;
    out[id] = new Set([...part.matchAll(/'(\d+(?:\.\d+)+)':/g)].map((m) => m[1]));
  }
  return out;
}
const taxSrc = fs.readFileSync(path.join(ROOT, 'taxonomy.ts'), 'utf8').replace(/\r\n/g, '\n');
const CONTENT_SUBS = parseTaxonomyBlocks(taxSrc, 'CONTENT_AREAS');
const THINKING_SUBS = parseTaxonomyBlocks(taxSrc, 'THINKING_LEVELS');
const visSrc = fs.readFileSync(path.join(ROOT, 'visuals', 'Visual.tsx'), 'utf8').replace(/\r\n/g, '\n');
const regBlock = visSrc.slice(visSrc.indexOf('const REGISTRY'), visSrc.indexOf('};', visSrc.indexOf('const REGISTRY')));
const VISUAL_TYPES = new Set([...regBlock.matchAll(/^\s+([A-Za-z0-9]+):/gm)].map((m) => m[1]));

// --- Ellenőrzés ---
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`HIBA  ${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`FIGY. ${where}: ${msg}`);

/** 4. osztály: a 10 000-es számkörön túli számok gyanúsak (szóközös ezres tagolást is felismer). */
function bigNumbers(text) {
  const found = [];
  for (const m of String(text).matchAll(/\d{1,3}(?:[  ]\d{3})+|\d+/g)) {
    const n = Number(m[0].replace(/[  ]/g, ''));
    if (n > 10000) found.push(m[0]);
  }
  return found;
}

function textOf(level) {
  return [level.scenario, level.question, ...(level.options || []), typeof level.answer === 'string' ? level.answer : '']
    .filter(Boolean)
    .join(' ');
}

const slots = await loadSlots();
const seenIds = new Set();
const counts = {}; // grade -> cell -> n

for (const { cell, file, obj } of slots) {
  if (onlyCell && cell !== onlyCell) continue;
  const where0 = `${cell}/${file}`;
  if (!obj || typeof obj !== 'object') { err(where0, 'nincs default export'); continue; }
  if (!file.startsWith(obj.id + '.')) err(where0, `az id (${obj.id}) nem egyezik a fájlnévvel`);
  if (`${obj.contentArea}-${obj.thinkingLevel}` !== cell) err(where0, `besorolás (${obj.contentArea}-${obj.thinkingLevel}) ≠ cella`);
  const levels = obj.levels || {};
  const keys = Object.keys(levels).map(Number);
  if (keys.length === 0) err(where0, 'nincs egyetlen szint sem (levels)');
  for (const k of keys) if (!GRADES.includes(k)) err(where0, `ismeretlen szint: ${k}`);

  for (const grade of keys) {
    if (onlyGrade && grade !== onlyGrade) continue;
    const L = levels[grade];
    const where = `${where0} [${grade}. o.]`;
    const id = gradeTaskId(obj.id, grade);
    if (seenIds.has(id)) err(where, `ismétlődő azonosító: ${id}`);
    seenIds.add(id);
    ((counts[grade] ??= {})[cell] = (counts[grade][cell] || 0) + 1);

    for (const f of ['title', 'question', 'solution']) {
      if (typeof L[f] !== 'string' || !L[f].trim()) err(where, `hiányzó mező: ${f}`);
    }
    if (L.answer === undefined || L.answer === null || L.answer === '') err(where, 'hiányzó válasz (answer)');
    if (!Number.isInteger(L.difficulty) || L.difficulty < 1 || L.difficulty > 7) err(where, `nehézség 1–7 egész legyen (most: ${L.difficulty})`);
    if (!CONTENT_SUBS[obj.contentArea]?.has(L.contentSub)) err(where, `ismeretlen contentSub: ${L.contentSub}`);
    if (!THINKING_SUBS[obj.thinkingLevel]?.has(L.thinkingSub)) err(where, `ismeretlen thinkingSub: ${L.thinkingSub} (${obj.thinkingLevel} szinten)`);
    if (L.visual && !VISUAL_TYPES.has(L.visual.type)) err(where, `ismeretlen ábratípus: ${L.visual.type}`);
    if (Array.isArray(L.options)) {
      if (new Set(L.options.map(String)).size !== L.options.length) err(where, 'ismétlődő válaszlehetőség');
      if (typeof L.answer === 'string' && !L.options.includes(L.answer)) err(where, `a helyes válasz („${L.answer}”) nincs a lehetőségek között`);
      if (L.options.length < 3) warn(where, `csak ${L.options.length} válaszlehetőség`);
    }
    if (grade === 4) {
      const big = bigNumbers(textOf(L));
      if (big.length) warn(where, `10 000 feletti szám(ok) 4. osztályban: ${big.join(', ')}`);
      if (/\$[^$]*\\(frac|sqrt|cdot\s*10\^)/.test(textOf(L))) warn(where, 'LaTeX tört/gyök a 4. osztályos szövegben — ellenőrizd');
    }
  }
}

// --- Jelentés ---
if (!quiet) {
  for (const w of warnings) console.log(w);
}
for (const e of errors) console.log(e);
console.log('\nFeladatok száma évfolyamonként és cellánként:');
for (const g of GRADES) {
  if (onlyGrade && g !== onlyGrade) continue;
  const row = CELLS.map((c) => `${c}:${String(counts[g]?.[c] || 0).padStart(2)}`).join('  ');
  const total = Object.values(counts[g] || {}).reduce((a, b) => a + b, 0);
  console.log(`  ${g}. o. (${String(total).padStart(3)})  ${row}`);
}
console.log(`\n${errors.length} hiba, ${warnings.length} figyelmeztetés.`);
process.exit(errors.length ? 1 : 0);
