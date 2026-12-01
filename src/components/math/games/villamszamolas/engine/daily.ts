import { typesForGrade } from './generators';

/** A napi kihívás hossza (mindenkinek ugyanannyi). */
export const DAILY_DURATION_SEC = 60;

/** A helyi (magyarországi) naptári nap, pl. „2026-12-01”. */
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Egyszerű, stabil szöveg-hash (FNV-1a, 32 bit). */
export function hashString(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export interface DailyConfig {
  id: string;
  day: string;
  grade: number;
  typeIds: string[];
  durationSec: number;
  seed: number;
}

/** Az adott nap és évfolyam kihívása: az évfolyam összes feladattípusa, közös seeddel. */
export function dailyConfig(grade: number, day: string = dayKey()): DailyConfig {
  return {
    id: `${day}_g${grade}`,
    day,
    grade,
    typeIds: typesForGrade(grade).map((t) => t.id),
    durationSec: DAILY_DURATION_SEC,
    seed: hashString(`villamszamolas:${day}:${grade}`),
  };
}

/** Ranglistán megjelenő rövid név: „Orsós István” → „Orsós I.” (gyerekeknél ne legyen teljes név). */
export function shortName(full: string): string {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Diák';
  if (parts.length === 1) return parts[0].slice(0, 20);
  return `${parts[0].slice(0, 20)} ${parts[1][0].toUpperCase()}.`;
}
