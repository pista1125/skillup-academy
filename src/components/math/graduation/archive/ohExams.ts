import type { GradLevel } from '../types';
import mirror from './ohMirror.json';

/**
 * Az Oktatási Hivatal matematika-érettségi feladatsorai, 2020–2026 (májusi és októberi vizsgaidőszak).
 *
 * A PDF-eket saját másolatból szolgáljuk ki (Firebase Storage `erettsegi/oh/{év}/…`), mert az OH letöltőszervere
 * a gépi kéréseket tiltja, és nem ágyazható be. Az `ohMirror.json`-t a `scripts/graduation/mirror-oh-exams.mjs`
 * írja (mely fájlok vannak fent), a feladatonkénti maximális pontszámokat és a dátumot pedig a
 * `scripts/graduation/parse-oh-tasks.mjs` olvassa ki a javítási útmutatókból (összegellenőrzéssel).
 *
 * Fájlnév: {k|e}_mat_{éé}{maj|okt}_{fl=feladatlap|ut=útmutató}.pdf
 */
export type Session = 'maj' | 'okt';

export interface GradExam {
  year: number;
  session: Session;
  level: GradLevel;
}

export interface MirrorEntry {
  fl?: boolean;
  ut?: boolean;
  /** Feladatonkénti maximális pontszám az útmutató szerint. */
  tasks?: number[];
  date?: string;
}

const MIRROR = mirror as Record<string, MirrorEntry>;
const BUCKET = 'diakzona.firebasestorage.app';
export const OH_ARCHIVE_PAGE = 'https://www.oktatas.hu/kozneveles/erettsegi/feladatsorok';

export const FIRST_YEAR = 2020;
export const LAST_YEAR = 2026;

/** Írásbeli időtartam és maximális pontszám szintenként; középszinten az I. rész külön is gyakorolható. */
export const EXAM_RULES: Record<GradLevel, { minutes: number; maxPoints: number }> = {
  kozep: { minutes: 180, maxPoints: 100 },
  emelt: { minutes: 240, maxPoints: 115 },
};
export const PART1_MINUTES = 45;
export const PART1_MAX = 30;

export const SESSION_LABEL: Record<Session, string> = { maj: 'május', okt: 'október' };

/** Egy feladatsor azonosítója, pl. „2024_maj_kozep”. */
export const examKey = (e: GradExam) => `${e.year}_${e.session}_${e.level}`;
export const fileBase = (e: GradExam) => `${e.level === 'kozep' ? 'k' : 'e'}_mat_${String(e.year).slice(2)}${e.session}`;

/** Minden feladatsor a megadott szinten, a legújabbal kezdve (ami nincs tükrözve, az is listában marad, jelölve). */
export const examsFor = (level: GradLevel): GradExam[] =>
  Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => LAST_YEAR - i).flatMap((year) =>
    (['okt', 'maj'] as const).map((session) => ({ year, session, level })),
  );

export const mirrorOf = (e: GradExam): MirrorEntry => MIRROR[examKey(e)] ?? {};
export const isAvailable = (e: GradExam) => !!mirrorOf(e).fl;

export const pdfUrl = (e: GradExam, type: 'fl' | 'ut') =>
  `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(`erettsegi/oh/${e.year}/${fileBase(e)}_${type}.pdf`)}?alt=media`;

export const examTitle = (e: GradExam) => `${e.year}. ${SESSION_LABEL[e.session]} – ${e.level === 'kozep' ? 'középszint' : 'emelt szint'}`;
export const examDate = (e: GradExam) => mirrorOf(e).date;

// ─────────────────────────────────────────────────────────────
// A feladatsor részei
// ─────────────────────────────────────────────────────────────

export interface ExamPart {
  id: 'I' | 'IIA' | 'IIB' | 'II';
  label: string;
  /** a részhez tartozó feladatok sorszámai (1-től) */
  tasks: number[];
  /** ennyit kell megoldani a részből (ha kevesebb, mint a feladatok száma: választható) */
  required: number;
}

/** Egy n feladatból álló sor részei: középszint I. / II. A / II. B (3-ból 2), emelt I. / II. (5-ből 4). */
export function partsFor(level: GradLevel, n: number): ExamPart[] {
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (level === 'kozep') {
    return [
      { id: 'I', label: 'I. rész', tasks: range(1, n - 6), required: n - 6 },
      { id: 'IIA', label: 'II. A rész', tasks: range(n - 5, n - 3), required: 3 },
      { id: 'IIB', label: 'II. B rész (3-ból 2)', tasks: range(n - 2, n), required: 2 },
    ];
  }
  return [
    { id: 'I', label: 'I. rész', tasks: range(1, 4), required: 4 },
    { id: 'II', label: 'II. rész (5-ből 4)', tasks: range(5, 9), required: 4 },
  ];
}

/** A hivatalos feladatsor részei (null, ha a feladatonkénti pontok nem ismertek). */
export function examParts(e: GradExam): ExamPart[] | null {
  const t = mirrorOf(e).tasks;
  return t ? partsFor(e.level, t.length) : null;
}

export const taskMaxima = (e: GradExam): number[] | null => mirrorOf(e).tasks ?? null;

/**
 * Tájékoztató érdemjegy az írásbeli százalékából, a szokásos érettségi ponthatárokkal
 * (középszint: 25 / 40 / 60 / 80 %, emelt: 20 / 33 / 47 / 60 %). A végső jegybe a szóbeli is beszámít.
 */
export const GRADE_LIMITS: Record<GradLevel, number[]> = {
  kozep: [25, 40, 60, 80],
  emelt: [20, 33, 47, 60],
};

export function estimatedGrade(level: GradLevel, pct: number): { grade: 1 | 2 | 3 | 4 | 5; label: string } {
  const lim = GRADE_LIMITS[level];
  const g = (1 + lim.filter((l) => pct >= l).length) as 1 | 2 | 3 | 4 | 5;
  return { grade: g, label: ['elégtelen', 'elégséges', 'közepes', 'jó', 'jeles'][g - 1] };
}
