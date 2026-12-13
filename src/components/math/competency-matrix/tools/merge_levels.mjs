// Egy évfolyam feladatainak beolvasztása a feladatfájlokba (levels[grade]).
// Bemenet: egy .mjs modul, amely default exportként { 'A-A-01': {...szint...}, ... } objektumot ad.
// Futtatás: node src/components/math/competency-matrix/tools/merge_levels.mjs <grade> <bemenet.mjs> [--force]
//   --force: a már meglévő levels[grade] felülírása (enélkül hiba).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GRADES, loadSlots } from './taskFiles.mjs';
import { moduleSource } from './serialize.mjs';

const [gradeArg, input] = process.argv.slice(2);
const force = process.argv.includes('--force');
const grade = Number(gradeArg);
if (!GRADES.includes(grade) || grade === 6 || !input) {
  console.error('Használat: merge_levels.mjs <4|8> <bemenet.mjs> [--force]');
  process.exit(1);
}

const data = (await import(pathToFileURL(path.resolve(input)).href + `?t=${Date.now()}`)).default;
const slots = new Map((await loadSlots()).map((s) => [s.obj.id, s]));
let written = 0;
for (const [id, level] of Object.entries(data)) {
  const slot = slots.get(id);
  if (!slot) throw new Error(`Nincs ilyen feladatfájl: ${id}`);
  if (slot.obj.levels?.[grade] && !force) throw new Error(`${id}: már van ${grade}. évfolyamos szint (--force a felülíráshoz)`);
  const levels = { ...slot.obj.levels, [grade]: level };
  // Rögzített sorrend: 4, 6, 8
  const ordered = Object.fromEntries(GRADES.filter((g) => levels[g]).map((g) => [g, levels[g]]));
  fs.writeFileSync(slot.path, moduleSource({ ...slot.obj, levels: ordered }), 'utf8');
  written++;
}
console.log(`${written} feladat beírva (${grade}. évfolyam).`);
