// EGYSZERI átalakítás: a lapos (6. osztályos) feladatfájlokat `levels: { 6: {...} }` alakra hozza.
// Futtatás: node src/components/math/competency-matrix/tools/migrate_levels.mjs [--dry]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { loadSlots } from './taskFiles.mjs';
import { moduleSource } from './serialize.mjs';

const dry = process.argv.includes('--dry');
const slots = await loadSlots();
let changed = 0;

for (const { cell, file, path: full, obj } of slots) {
  if (obj.levels) continue; // már átalakított
  const { id, contentArea, thinkingLevel, ...rest } = obj;
  if (`${contentArea}-${thinkingLevel}` !== cell) throw new Error(`${file}: a cella (${cell}) és a besorolás (${contentArea}-${thinkingLevel}) eltér`);
  if (!file.startsWith(id)) throw new Error(`${file}: az id (${id}) nem egyezik a fájlnévvel`);
  const next = { id, contentArea, thinkingLevel, levels: { 6: rest } };
  const src = moduleSource(next);

  // Ellenőrzés: az új forrás visszaolvasva ugyanazt az objektumot adja.
  const tmp = full.replace(/\.js$/, '.__check.mjs');
  fs.writeFileSync(tmp, src, 'utf8');
  const back = (await import(pathToFileURL(tmp).href + `?t=${Date.now()}`)).default;
  fs.unlinkSync(tmp);
  const { levels, ...head } = back;
  const roundTrip = { ...head, ...levels[6] };
  if (!isDeepStrictEqual(roundTrip, obj)) throw new Error(`${file}: a visszaolvasott feladat eltér az eredetitől`);

  if (!dry) fs.writeFileSync(full, src, 'utf8');
  changed++;
}
console.log(`${dry ? '[próba] ' : ''}${changed} fájl átalakítva, ${slots.length - changed} már új alakú volt.`);
