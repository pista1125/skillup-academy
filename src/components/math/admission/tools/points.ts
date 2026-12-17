import type { ExamType } from '../types';

/**
 * Középiskolai felvételi pontszám. Országos képlet nincs: a pontszámítást az iskola dönti el, és a felvételi tájékoztatójában
 * közli. Közös szabály: ahol kérik a központi írásbelit, ott az írásbeli adja az összpontszám legalább felét; a magyar és a matek
 * súlyáról az iskola dönt (akár csak az egyik is számíthat). Forrás: eduline.hu, 2026. 08. 26., „Középiskolai felvételi 2027”.
 */
export const PARTS = ['hungarian', 'math', 'grades', 'oral'] as const;
export type Part = (typeof PARTS)[number];

/** Részenként: hány pontot ér az adott iskolában (0 = nem számít). */
export type Weights = Record<Part, number>;

export const WRITTEN_MAX = 50;

export const WEIGHT_PRESETS: { id: string; label: string; weights: Weights }[] = [
  { id: 'equal', label: 'Egyenlő súlyok', weights: { hungarian: 50, math: 50, grades: 50, oral: 0 } },
  { id: 'half', label: 'Fele írásbeli, fele jegyek', weights: { hungarian: 50, math: 50, grades: 100, oral: 0 } },
  { id: 'math', label: 'Dupla matek', weights: { hungarian: 50, math: 100, grades: 50, oral: 0 } },
  { id: 'oral', label: 'Szóbelivel', weights: { hungarian: 50, math: 50, grades: 50, oral: 50 } },
];

/** A jegyekhez kiinduló félévek és tárgyak; a tárgyakat a diák átírhatja. */
export const GRADE_SETUP: Record<ExamType, { terms: [string, string]; subjects: string[] }> = {
  '8-osztaly': { terms: ['3. év vége', '4. félév'], subjects: ['Magyar nyelv', 'Irodalom', 'Matematika'] },
  '6-osztaly': { terms: ['5. év vége', '6. félév'], subjects: ['Magyar nyelv', 'Irodalom', 'Matematika', 'Történelem', 'Idegen nyelv'] },
  '9-osztaly': { terms: ['7. év vége', '8. félév'], subjects: ['Magyar nyelv', 'Irodalom', 'Matematika', 'Történelem', 'Idegen nyelv'] },
};

/** A jegyek összege az elérhető legtöbbhöz képest (0–1); üres lista esetén 0. */
export const gradeRatio = (grades: number[]): number => (grades.length ? grades.reduce((s, g) => s + g, 0) / (grades.length * 5) : 0);

export interface PointsResult {
  /** részenként a súlyozott pont */
  parts: Record<Part, number>;
  total: number;
  max: number;
  /** az írásbeli aránya az összpontszámban (0–1) */
  writtenShare: number;
  /** kérik az írásbelit, de kevesebbet ér a pontok felénél: így nem számíthat az iskola */
  writtenTooLow: boolean;
}

/** ratios: részenként az elért arány (0–1). */
export function admissionPoints(ratios: Record<Part, number>, weights: Weights): PointsResult {
  const parts = Object.fromEntries(PARTS.map((p) => [p, ratios[p] * weights[p]])) as Record<Part, number>;
  const total = PARTS.reduce((s, p) => s + parts[p], 0);
  const max = PARTS.reduce((s, p) => s + weights[p], 0);
  const written = weights.hungarian + weights.math;
  const writtenShare = max ? written / max : 0;
  return { parts, total, max, writtenShare, writtenTooLow: written > 0 && writtenShare < 0.5 };
}

/**
 * Hány pont kell a matek írásbelin (0–50, felfelé kerekítve) a célhoz, ha a többi rész nem változik?
 * 'done': a cél matek nélkül is megvan; 'impossible': 50 ponttal sem érhető el; null: a matek nem számít.
 */
export function mathNeeded(target: number, ratios: Record<Part, number>, weights: Weights): number | 'done' | 'impossible' | null {
  if (!weights.math) return null;
  const others = admissionPoints({ ...ratios, math: 0 }, weights).total;
  // az 1e-9 a lebegőpontos maradékok miatt kell, hogy pontosan elért célnál ne kérjen eggyel több pontot
  const need = Math.ceil(((target - others) / weights.math) * WRITTEN_MAX - 1e-9);
  if (need <= 0) return 'done';
  return need > WRITTEN_MAX ? 'impossible' : need;
}
