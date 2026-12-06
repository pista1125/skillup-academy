import { useEffect, useState } from 'react';
import type { GradLevel } from '../types';

/**
 * Hibanapló: az elrontott kvíz- és villámteszt-kérdések, valamint az OH-próbaírások pontvesztéses feladatai.
 * Egy kérdés akkor kerül a „kijavítva” közé, ha egymás után kétszer jól oldották meg.
 * Csak helyben (localStorage) tárolódik; a kvízek utolsó hibái a felhőből is visszatöltődnek (seedFromQuizzes).
 *
 * Azonosítók:
 *   quiz:{altéma}:{kérdés-id}  – gyakorló kvíz kérdése
 *   oh:{vizsga}#{feladat}       – OH I. részes rövid kérdés (villámteszt)
 *   task:{vizsga}#{n}           – OH-próbaírás feladata, ahol pontot vesztett (önértékelés)
 */
export interface ErrorEntry {
  id: string;
  level: GradLevel;
  subtopic: string;
  addedAt: string;
  lastWrongAt: string;
  wrongCount: number;
  /** egymás utáni helyes megoldások száma a legutóbbi hiba óta */
  streak: number;
  resolvedAt?: string;
  /** a diák törölte: rejtve marad (hogy a felhős kvízadatokból ne kerüljön vissza), amíg újra el nem rontja */
  dismissed?: boolean;
}

export const RESOLVE_STREAK = 2;
const LS_KEY = 'diakzona_grad_errorlog';
const EVENT = 'diakzona-grad-errorlog';

export function readErrorLog(): Record<string, ErrorEntry> {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) ?? '{}');
  } catch {
    return {};
  }
}

function writeErrorLog(log: Record<string, ErrorEntry>) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(log));
  } catch {
    /* privát mód */
  }
  window.dispatchEvent(new Event(EVENT));
}

const entryKey = (level: GradLevel, id: string) => `${level}|${id}`;

export interface AnswerOutcome {
  id: string;
  subtopic: string;
  correct: boolean;
}

/** Megoldások rögzítése: a hibás bekerül (vagy újra nyitott lesz), a helyes a meglévő bejegyzés sorozatát növeli. */
export function logAnswers(level: GradLevel, outcomes: AnswerOutcome[]) {
  const log = readErrorLog();
  const now = new Date().toISOString();
  let changed = false;
  for (const o of outcomes) {
    const k = entryKey(level, o.id);
    const e = log[k];
    if (!o.correct) {
      log[k] = {
        id: o.id,
        level,
        subtopic: o.subtopic,
        addedAt: e?.addedAt ?? now,
        lastWrongAt: now,
        wrongCount: (e?.wrongCount ?? 0) + 1,
        streak: 0,
      };
      changed = true;
    } else if (e && !e.resolvedAt) {
      const streak = e.streak + 1;
      log[k] = { ...e, streak, ...(streak >= RESOLVE_STREAK ? { resolvedAt: now } : {}) };
      changed = true;
    }
  }
  if (changed) writeErrorLog(log);
}

/** Kézi lezárás (pl. „Megoldottam újra” egy vizsgafeladatnál) vagy törlés. */
export function resolveEntry(level: GradLevel, id: string) {
  const log = readErrorLog();
  const k = entryKey(level, id);
  if (!log[k]) return;
  log[k] = { ...log[k], resolvedAt: new Date().toISOString() };
  writeErrorLog(log);
}
export function removeEntry(level: GradLevel, id: string) {
  const log = readErrorLog();
  const k = entryKey(level, id);
  if (!log[k]) return;
  log[k] = { ...log[k], dismissed: true, resolvedAt: log[k].resolvedAt ?? new Date().toISOString() };
  writeErrorLog(log);
}

/** Hiányzó bejegyzések pótlása (pl. a felhőből érkező kvízhibák, próbaírások): a már meglévőket nem bántja. */
export function seedEntries(level: GradLevel, items: { id: string; subtopic: string; at: string }[]) {
  const log = readErrorLog();
  let changed = false;
  for (const it of items) {
    const k = entryKey(level, it.id);
    if (log[k]) continue;
    log[k] = { id: it.id, level, subtopic: it.subtopic, addedAt: it.at, lastWrongAt: it.at, wrongCount: 1, streak: 0 };
    changed = true;
  }
  if (changed) writeErrorLog(log);
}

/** Az adott szint bejegyzései, élő frissítéssel. */
export function useErrorLog(level: GradLevel): ErrorEntry[] {
  const pick = () => Object.values(readErrorLog()).filter((e) => e.level === level && !e.dismissed);
  const [entries, setEntries] = useState<ErrorEntry[]>(pick);
  useEffect(() => {
    setEntries(pick());
    const on = () => setEntries(pick());
    window.addEventListener(EVENT, on);
    window.addEventListener('storage', on);
    return () => {
      window.removeEventListener(EVENT, on);
      window.removeEventListener('storage', on);
    };
  }, [level]); // eslint-disable-line react-hooks/exhaustive-deps
  return entries;
}
