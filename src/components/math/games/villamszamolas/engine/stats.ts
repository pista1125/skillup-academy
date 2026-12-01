import type { AnsweredItem, RoundStats } from './types';

/** Ennyi egymást követő jó válasz után jár +1 bónuszpont (ha a sorozat-bónusz be van kapcsolva). */
export const STREAK_STEP = 5;

export function computeStats(items: AnsweredItem[], streakBonus = false): RoundStats {
  let correct = 0;
  let bonus = 0;
  let run = 0;
  let skipped = 0;
  let totalMs = 0;
  let fastest: number | null = null;
  for (const it of items) {
    totalMs += it.ms;
    if (it.skipped) skipped++;
    if (it.ok) {
      correct++;
      run++;
      if (streakBonus && run % STREAK_STEP === 0) bonus++;
      if (fastest === null || it.ms < fastest) fastest = it.ms;
    } else run = 0;
  }
  return {
    score: correct + bonus,
    answered: items.length,
    correct,
    bonus,
    skipped,
    avgMs: items.length ? totalMs / items.length : 0,
    fastestMs: fastest,
  };
}

/** Az aktuális (lezáratlan) jó-sorozat hossza. */
export function currentStreak(items: AnsweredItem[]): number {
  let n = 0;
  for (let i = items.length - 1; i >= 0 && items[i].ok; i--) n++;
  return n;
}
