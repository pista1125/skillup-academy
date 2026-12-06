import type { GradLevel } from '../types';
import { examTitle, type GradExam, type Session } from '../archive/ohExams';
// Generálja: scratch/erettsegi/map/build-map.mjs (az OH-feladatsorok altémák szerinti besorolása, ágensek + check.mjs).
import DATA from './ohTaskMap.json';

/**
 * Feladattérkép: a 2020–2026-os OH-érettségik (rész)feladatai altémák szerint.
 * Minden részfeladatnak 1–3 altémája van, az első a fő téma.
 */
interface RawPart {
  l: string;
  pt: number;
  st: string[];
}
interface RawTask {
  n: number;
  s: string;
  p: RawPart[];
}

/** Egy OH-feladat rövid válaszos (I. részbeli) kérdése a villámteszthez. */
export interface OhQuickItem {
  id: string;
  exam: string;
  n: number;
  label: string;
  prompt: string;
  kind: 'number' | 'choice';
  answer: string;
  unit?: string;
  tolerance?: number;
  choices?: string[];
  points: number;
  subtopic: string;
}

const EXAMS = (DATA as { exams: Record<string, RawTask[]> }).exams;
export const OH_QUICK = (DATA as unknown as { quick: OhQuickItem[] }).quick;

export const parseExamKey = (key: string): GradExam => {
  const [y, s, l] = key.split('_');
  return { year: Number(y), session: s as Session, level: l as GradLevel };
};

/** A feltérképezett feladatsorok kulcsai az adott szinten, a legújabbal kezdve. */
export const mappedExams = (level: GradLevel): string[] =>
  Object.keys(EXAMS)
    .filter((k) => k.endsWith(`_${level}`))
    .sort((a, b) => {
      const ea = parseExamKey(a);
      const eb = parseExamKey(b);
      return eb.year - ea.year || (eb.session === 'okt' ? 1 : 0) - (ea.session === 'okt' ? 1 : 0);
    });

export interface TaskHit {
  exam: string;
  n: number;
  /** részfeladat betűjele ('' ha nincs) */
  label: string;
  points: number;
  summary: string;
  /** az altéma a részfeladat fő témája-e */
  primary: boolean;
}

/** Az altémát érintő (rész)feladatok az adott szint feladatsoraiban, a legújabbal kezdve. */
export function tasksForSubtopic(subtopicId: string, level: GradLevel): TaskHit[] {
  const hits: TaskHit[] = [];
  for (const exam of mappedExams(level)) {
    for (const t of EXAMS[exam]) {
      for (const p of t.p) {
        const i = p.st.indexOf(subtopicId);
        if (i >= 0) hits.push({ exam, n: t.n, label: p.l, points: p.pt, summary: t.s, primary: i === 0 });
      }
    }
  }
  return hits;
}

export interface CellStat {
  /** fő témaként érintett részfeladatok pontjainak összege */
  primaryPoints: number;
  /** mellékes előfordulások száma */
  secondary: number;
  tasks: string[];
}

/** Altéma × feladatsor mátrix: melyik vizsgán mennyi pont jutott az altémára. */
export function subtopicExamMatrix(level: GradLevel): Map<string, Map<string, CellStat>> {
  const m = new Map<string, Map<string, CellStat>>();
  for (const exam of mappedExams(level)) {
    for (const t of EXAMS[exam]) {
      for (const p of t.p) {
        p.st.forEach((sub, i) => {
          const row = m.get(sub) ?? new Map<string, CellStat>();
          m.set(sub, row);
          const c = row.get(exam) ?? { primaryPoints: 0, secondary: 0, tasks: [] };
          row.set(exam, c);
          if (i === 0) c.primaryPoints += p.pt;
          else c.secondary += 1;
          const ref = `${t.n}.${p.l ? ` ${p.l})` : ''}`;
          if (!c.tasks.includes(ref)) c.tasks.push(ref);
        });
      }
    }
  }
  return m;
}

/** „2024. május” rövid vizsganév. */
export const examShortTitle = (key: string) => examTitle(parseExamKey(key)).replace(/ – .*$/, '');
/** „13. b)” feladathivatkozás. */
export const taskRef = (n: number, label: string) => `${n}.${label ? ` ${label})` : ''}`;

/** Egy feladat fő altémája (a legtöbb pontot érő részfeladat fő témája) és rövid leírása. */
export function taskInfo(exam: string, n: number): { subtopic: string; summary: string } | null {
  const t = EXAMS[exam]?.find((x) => x.n === n);
  if (!t) return null;
  const main = [...t.p].sort((a, b) => b.pt - a.pt)[0];
  return { subtopic: main.st[0], summary: t.s };
}
