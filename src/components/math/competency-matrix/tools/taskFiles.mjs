// A tasks/<cella>/<cella>-NN.js feladatfájlok beolvasása és évfolyamonkénti kibontása.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const TASKS_DIR = path.join(ROOT, 'tasks');
export const GRADES = [4, 6, 8];
export const CELLS = ['M-T', 'M-A', 'M-K', 'H-T', 'H-A', 'H-K', 'A-T', 'A-A', 'A-K', 'S-T', 'S-A', 'S-K'];

/** A g. évfolyamos feladat azonosítója: a 6. osztályé változatlan (régi beküldések!), a többi G4-/G8- előtagot kap. */
export function gradeTaskId(slotId, grade) {
  return grade === 6 ? slotId : `G${grade}-${slotId}`;
}

/** Az összes feladatfájl (rés) beolvasása cellánként, fájlnév szerint rendezve. */
export async function loadSlots() {
  const slots = [];
  const stamp = Date.now();
  // Ábécérend (A-A, A-K, A-T, H-A, …): a felület ebben a sorrendben listázza a feladatokat.
  for (const cell of [...CELLS].sort()) {
    const dir = path.join(TASKS_DIR, cell);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.js') && f !== 'index.js').sort();
    for (const file of files) {
      const full = path.join(dir, file);
      const mod = await import(pathToFileURL(full).href + `?t=${stamp}`);
      slots.push({ cell, file, path: full, obj: mod.default });
    }
  }
  return slots;
}

/** Egy rés adott évfolyamú feladata lapos (a felület által várt) alakban, vagy null. */
export function flattenLevel(slot, grade) {
  const lvl = slot.levels?.[grade];
  if (!lvl) return null;
  return {
    id: gradeTaskId(slot.id, grade),
    slotId: slot.id,
    grade,
    contentArea: slot.contentArea,
    thinkingLevel: slot.thinkingLevel,
    ...lvl,
  };
}
