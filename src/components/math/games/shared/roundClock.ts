import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnsweredItem, RoundResult, RoundStats } from '../villamszamolas/engine/types';

/** Egy lejátszott feladat a pontjával (a játékokban egy feladat 0–20 pontot ér). */
export interface ScoredItem extends AnsweredItem {
  points: number;
}

/** Kör-statisztika pontozott feladatokból. */
export function roundStats(items: ScoredItem[]): RoundStats {
  const times = items.filter((i) => i.ok).map((i) => i.ms);
  return {
    score: items.reduce((s, i) => s + i.points, 0),
    answered: items.length,
    correct: items.filter((i) => i.ok).length,
    bonus: 0,
    skipped: items.filter((i) => i.skipped).length,
    avgMs: items.length ? items.reduce((s, i) => s + i.ms, 0) / items.length : 0,
    fastestMs: times.length ? Math.min(...times) : null,
  };
}

export function roundResult(items: ScoredItem[], durationSec: number, typeId: string): RoundResult {
  return {
    ...roundStats(items),
    // a tárolt eredményben nincs szükség a pontokra (a `score` összesíti)
    items: items.map(({ points: _p, ...it }) => it),
    durationSec,
    typeIds: [typeId],
  };
}

export type ClockPhase = 'countdown' | 'playing' | 'done';

/**
 * Visszaszámlálás + játékidő. Lejáratkor egyszer meghívja az `onTimeUp`-ot.
 * A `finish` kézzel is lezárja (pl. kilépéskor vagy ha elfogytak a feladatok).
 */
export function useRoundClock(durationSec: number, countdownSec: number, onTimeUp: () => void) {
  const [phase, setPhase] = useState<ClockPhase>(countdownSec > 0 ? 'countdown' : 'playing');
  const [countdown, setCountdown] = useState(countdownSec);
  const [remainingMs, setRemainingMs] = useState(durationSec * 1000);
  const endAt = useRef(0);
  const cb = useRef(onTimeUp);
  cb.current = onTimeUp;
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setPhase('done');
    cb.current();
  }, []);

  useEffect(() => {
    if (phase !== 'countdown') return;
    const start = performance.now();
    const id = window.setInterval(() => {
      const left = countdownSec - Math.floor((performance.now() - start) / 1000);
      if (left <= 0) {
        window.clearInterval(id);
        setPhase('playing');
      } else setCountdown(left);
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, countdownSec]);

  useEffect(() => {
    if (phase !== 'playing') return;
    endAt.current = performance.now() + durationSec * 1000;
    const id = window.setInterval(() => {
      const left = endAt.current - performance.now();
      setRemainingMs(Math.max(0, left));
      if (left <= 0) {
        window.clearInterval(id);
        finish();
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, durationSec, finish]);

  return { phase, countdown, remainingMs, finish };
}

export const fmtClock = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
