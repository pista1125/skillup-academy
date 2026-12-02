import type { ExamType } from '../types';
import mirror from './ohMirror.json';

/**
 * A központi írásbeli matematika feladatsorai (Oktatási Hivatal), 2020–2026.
 *
 * A PDF-eket saját másolatból szolgáljuk ki (Firebase Storage `felveteli/oh/{év}/…`), mert az oktatas.hu
 * lassú, a sok kérést letiltja, és nem ágyazható be. Az `ohMirror.json`-t a
 * `scripts/admission/mirror-oh-exams.mjs` írja feltöltéskor: mely fájlok vannak fent, és a javítási
 * útmutatóból kiolvasott feladatonkénti maximális pontszámok. Ami nincs tükrözve, annál az eredeti OH-link marad.
 *
 * Fájlnév: {kód}_{év}_{1=fő|2=pótló|3=2. pótló}_{fl=feladatlap|ut=útmutató}.pdf
 */
export interface OhExam {
  year: number;
  /** 1 = fő, 2 = pótló, 3 = második pótló (2021–2022, járványügyi időpont) */
  round: 1 | 2 | 3;
  date?: string;
}

export interface OhMirrorEntry {
  fl?: boolean;
  ut?: boolean;
  /** Feladatonkénti maximális pontszám az útmutató szerint (összesen 50). */
  tasks?: number[];
  date?: string;
}

const MIRROR = mirror as Record<string, OhMirrorEntry>;

export const FIRST_YEAR = 2020;
export const LAST_YEAR = 2026;
export const EXAM_MINUTES = 45;
export const EXAM_MAX_POINTS = 50;

const OH_BASE = 'https://www.oktatas.hu/pub_bin/dload/kozoktatas/beiskolazas/feladatsorok';
export const OH_ARCHIVE_PAGE = 'https://www.oktatas.hu/kozneveles/kozepfoku_felveteli_eljaras/kozponti_feladatsorok';
const BUCKET = 'diakzona.firebasestorage.app';

const CODE: Record<ExamType, string> = { '8-osztaly': 'M4', '6-osztaly': 'M6', '9-osztaly': 'M8' };
export const ohCode = (e: ExamType) => CODE[e];

/** Egy feladatsor azonosítója, pl. „M8_2025_1”. */
export const examKey = (code: string, e: OhExam) => `${code}_${e.year}_${e.round}`;

const KNOWN_DATES: Record<number, [string, string]> = {
  2026: ['2026. január 24.', '2026. február 3.'],
  2025: ['2025. január 18.', '2025. január 28.'],
  2024: ['2024. január 20.', '2024. január 30.'],
  2023: ['2023. január 21.', '2023. január 31.'],
};

/** Évente fő (1) és pótló (2) feladatsor mindhárom szinten; 2021-ben és 2022-ben második pótló (3) is volt. */
const THIRD_ROUND_YEARS = [2021, 2022];
export const OH_EXAMS: OhExam[] = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => LAST_YEAR - i).flatMap((year) =>
  ((THIRD_ROUND_YEARS.includes(year) ? [1, 2, 3] : [1, 2]) as (1 | 2 | 3)[]).map((round) => ({ year, round, date: KNOWN_DATES[year]?.[round - 1] })),
);

export const mirrorOf = (code: string, e: OhExam): OhMirrorEntry => MIRROR[examKey(code, e)] ?? {};

export const storagePath = (code: string, e: OhExam, type: 'fl' | 'ut') => `felveteli/oh/${e.year}/${examKey(code, e)}_${type}.pdf`;

const ohUrl = (code: string, e: OhExam, type: 'fl' | 'ut') => `${OH_BASE}/${e.year}/${examKey(code, e)}_${type}.pdf`;

/** A PDF címe: saját tükör, ha fent van, különben az eredeti OH-link. */
export function pdfUrl(code: string, e: OhExam, type: 'fl' | 'ut'): { url: string; mirrored: boolean } {
  if (mirrorOf(code, e)[type]) {
    return {
      url: `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(storagePath(code, e, type))}?alt=media`,
      mirrored: true,
    };
  }
  return { url: ohUrl(code, e, type), mirrored: false };
}

/** Feladatonkénti maximumok, ha ismertek (különben csak összpontszámot kérünk). */
export const taskMaxima = (code: string, e: OhExam): number[] | null => {
  const t = mirrorOf(code, e).tasks;
  return t && t.length > 0 ? t : null;
};

export const examDate = (code: string, e: OhExam) => mirrorOf(code, e).date ?? e.date;
export const roundLabel = (round: 1 | 2 | 3) => (round === 1 ? 'Fő időpont' : round === 2 ? 'Pótló időpont' : '2. pótló időpont');
/** Rövid jelölés diagramokhoz: 2025, 2025P, 2021P2 */
export const shortExamLabel = (e: OhExam) => `${e.year}${e.round === 2 ? 'P' : e.round === 3 ? 'P2' : ''}`;
