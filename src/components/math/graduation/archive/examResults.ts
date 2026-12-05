import { useCallback, useState } from 'react';

/**
 * Az érettségi feladatsorok próbaírásainak eredményei – egyelőre a böngészőben (localStorage).
 * A felhős tárolás (profil, tanári nézet) a felvételi archive/examResults.ts mintájára később jön.
 */
export type AttemptMode = 'full' | 'part1';

export interface GradExamAttempt {
  id: string;
  /** pl. „2024_maj_kozep” */
  examKey: string;
  /** teljes feladatsor vagy csak a középszintű I. rész */
  mode: AttemptMode;
  /** Feladatonként elért pont; null: nem választott / nem írt feladat. */
  taskPoints: (number | null)[];
  taskMax: number[];
  total: number;
  max: number;
  startedAt: string | null;
  finishedAt: string;
  durationSec: number | null;
  overtime: boolean;
}

/** A folyamatban lévő próbaírás (újratöltés után folytatható). */
export interface ActiveGradSession {
  examKey: string;
  mode: AttemptMode;
  phase: 'writing' | 'grading';
  startedAt: string;
  submittedAt?: string;
  overtime?: boolean;
  draft?: (number | null)[];
  excluded?: number[];
}

const LS_KEY = 'diakzona_graduation_exam_attempts';
const SESSION_KEY = 'diakzona_graduation_exam_session';

const read = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, v: unknown) => {
  try {
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* privát mód */
  }
};

export const readGradSession = () => read<ActiveGradSession | null>(SESSION_KEY, null);
export const writeGradSession = (s: ActiveGradSession | null) => write(SESSION_KEY, s);
export const newAttemptId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function useGradExamAttempts() {
  const [attempts, setAttempts] = useState<GradExamAttempt[]>(() => read<GradExamAttempt[]>(LS_KEY, []));
  const save = useCallback(async (a: GradExamAttempt) => {
    const list = [...read<GradExamAttempt[]>(LS_KEY, []), a];
    write(LS_KEY, list);
    setAttempts(list);
  }, []);
  return { attempts, save };
}
