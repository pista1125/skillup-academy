import { scoreAnswer } from '../../admission/mock/check';
import { PART1_MINUTES, EXAM_RULES } from '../archive/ohExams';
import type { AttemptMode } from '../archive/examResults';
import { gradItemKey, gradMockParts, type GradMockExam, type GradMockItem } from './types';

/**
 * Folyamatban lévő próbaérettségi. Középszinten két, külön mért szakasz van (I. feladatlap 45 perc, II. feladatlap
 * 135 perc), emelt szinten egy (240 perc). Feladatsoronként tároljuk, így egy másik sor elkezdése nem írja felül.
 */
export interface MockSession {
  mode: AttemptMode;
  /** Méri-e az időt (ha papíron már megírta, és csak beírja a válaszokat: nem). */
  timed: boolean;
  phase: 'writing' | 'break' | 'review';
  stage: number;
  startedAt: string;
  stageStartedAt: string;
  /** a lezárt szakaszok ideje (mp) */
  spentSec: number;
  overtime: boolean;
  answers: Record<string, string>;
  finals: Record<string, string>;
  self: Record<string, boolean[]>;
  /** a választható részben NEM választott feladat sorszáma */
  excluded: number | null;
}

export interface Stage {
  title: string;
  minutes: number;
  /** a feladatok sorszámai (1-től) */
  tasks: number[];
}

export function stagesOf(exam: GradMockExam, mode: AttemptMode): Stage[] {
  const parts = gradMockParts(exam);
  if (exam.level === 'emelt') return [{ title: 'Írásbeli', minutes: EXAM_RULES.emelt.minutes, tasks: parts.flatMap((p) => p.tasks) }];
  const first: Stage = { title: 'I. feladatlap', minutes: PART1_MINUTES, tasks: parts[0].tasks };
  if (mode === 'part1') return [first];
  return [first, { title: 'II. feladatlap', minutes: EXAM_RULES.kozep.minutes - PART1_MINUTES, tasks: parts.slice(1).flatMap((p) => p.tasks) }];
}

/** A választható rész feladatai (középszint II. B, emelt szint II.). */
export const choiceTasks = (exam: GradMockExam): number[] => gradMockParts(exam).find((p) => p.tasks.length > p.required)?.tasks ?? [];

const LS_KEY = 'diakzona_graduation_mock_sessions';
const readAll = (): Record<string, MockSession> => {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || 'null') ?? {};
  } catch {
    return {};
  }
};
export const readMockSession = (key: string): MockSession | null => readAll()[key] ?? null;
export const writeMockSession = (key: string, s: MockSession | null) => {
  try {
    const all = readAll();
    if (s) all[key] = s;
    else delete all[key];
    localStorage.setItem(LS_KEY, JSON.stringify(all));
  } catch {
    /* privát mód */
  }
};

/** Egy tétel pontja: gépi válasz vagy a kipipált javítókulcs-lépések összege. */
export function itemPoints(item: GradMockItem, key: string, answers: Record<string, string>, self: Record<string, boolean[]>): number {
  if (item.answer.kind === 'self') return item.answer.rubric.reduce((s, row, i) => s + (self[key]?.[i] ? row.points : 0), 0);
  return scoreAnswer(item.answer, answers[key], item.points).points;
}

/** Feladatonkénti (null: nem választott vagy nem írt) és tételenkénti pontok. */
export function scoreMock(
  exam: GradMockExam,
  mode: AttemptMode,
  s: Pick<MockSession, 'answers' | 'self' | 'excluded'>,
): { taskPoints: (number | null)[]; itemPoints: Record<string, number>; total: number } {
  const written = new Set(stagesOf(exam, mode).flatMap((st) => st.tasks));
  const items: Record<string, number> = {};
  const taskPoints = exam.tasks.map((t, i) => {
    const n = i + 1;
    if (!written.has(n) || n === s.excluded) return null;
    return t.items.reduce((sum, it) => {
      const k = gradItemKey(n, it);
      items[k] = itemPoints(it, k, s.answers, s.self);
      return sum + items[k];
    }, 0);
  });
  return { taskPoints, itemPoints: items, total: taskPoints.reduce<number>((a, b) => a + (b ?? 0), 0) };
}

/**
 * Beadáskor, ha a vizsgázó nem jelölt: ha pontosan egy választható feladatnál nincs semmilyen beírt válasz, azt vesszük
 * nem választottnak, különben – a vizsgaszabály szerint – a kitűzött sorrend szerinti utolsót.
 */
export function defaultExcluded(exam: GradMockExam, s: Pick<MockSession, 'answers' | 'finals'>): number | null {
  const tasks = choiceTasks(exam);
  if (tasks.length === 0) return null;
  const keys = [...Object.entries(s.answers), ...Object.entries(s.finals)].filter(([, v]) => v.trim() !== '').map(([k]) => k);
  const empty = tasks.filter((n) => !keys.some((k) => k.startsWith(`${n}.`)));
  return empty.length === 1 ? empty[0] : tasks[tasks.length - 1];
}
