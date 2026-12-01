/**
 * „Szintlépő” mód: a feladatok évfolyama a teljesítményhez igazodik.
 * 5 jó válasz egymás után → egy évfolyammal feljebb; 2 rossz egymás után → egyel lejjebb.
 */
export const LEVEL_UP_RUN = 5;
export const LEVEL_DOWN_RUN = 2;
export const MIN_LEVEL = 1;
export const MAX_LEVEL = 8;

export interface AdaptiveState {
  level: number;
  okRun: number;
  badRun: number;
  maxLevel: number;
}

export function initAdaptive(startLevel: number): AdaptiveState {
  const level = Math.min(MAX_LEVEL, Math.max(MIN_LEVEL, startLevel));
  return { level, okRun: 0, badRun: 0, maxLevel: level };
}

export function stepAdaptive(s: AdaptiveState, ok: boolean): AdaptiveState {
  if (ok) {
    const okRun = s.okRun + 1;
    if (okRun >= LEVEL_UP_RUN && s.level < MAX_LEVEL) {
      const level = s.level + 1;
      return { level, okRun: 0, badRun: 0, maxLevel: Math.max(s.maxLevel, level) };
    }
    return { ...s, okRun, badRun: 0 };
  }
  const badRun = s.badRun + 1;
  if (badRun >= LEVEL_DOWN_RUN && s.level > MIN_LEVEL) {
    return { ...s, level: s.level - 1, okRun: 0, badRun: 0 };
  }
  return { ...s, okRun: 0, badRun };
}
