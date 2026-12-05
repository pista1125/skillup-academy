import { useCallback, useState } from 'react';
import type { GradLevel } from '../types';

/**
 * Az érettségi gyakorló kvízek legjobb eredményei – egyelőre csak helyben (localStorage).
 * A felhős tárolás (profil, tanári nézet, XP) a felvételi progress/ mintájára később jön.
 */
const KEY = 'diakzona_graduation_quiz_best';

export type QuizDifficulty = 1 | 2 | 3;
export const gradQuizKey = (subtopicId: string, level: GradLevel, diff: QuizDifficulty) => `${subtopicId}|${level}|${diff}`;

const load = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
};

export function useGraduationQuizBest() {
  const [best, setBest] = useState<Record<string, number>>(load);

  /** Eredmény rögzítése; visszaadja, hogy javult-e a legjobb eredmény. */
  const record = useCallback((key: string, percentage: number) => {
    const current = load();
    const improved = percentage > (current[key] ?? -1);
    if (improved) {
      current[key] = percentage;
      try {
        localStorage.setItem(KEY, JSON.stringify(current));
      } catch {
        /* a böngésző tiltja: csak a munkamenetben marad meg */
      }
    }
    setBest({ ...current });
    return improved;
  }, []);

  return { best, record };
}
