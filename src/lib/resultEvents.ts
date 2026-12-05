/**
 * Eredménymentés-esemény: minden kvíz-/próbaírás-mentés után kiküldjük, a feladatkiosztás értesítései
 * (components/assignments/assignmentAlerts.ts) ebből tudják, hogy teljesült-e egy kiosztott elem.
 */
export type ResultSaved =
  | { kind: 'lesson'; lessonKey: string; pct: number }
  | { kind: 'admission-quiz'; key: string; pct: number }
  | { kind: 'graduation-quiz'; key: string; pct: number }
  | { kind: 'exam'; examKey: string; total: number }
  | { kind: 'game'; game: string; level: number; score: number };

export const RESULT_SAVED_EVENT = 'diakzona:result-saved';

export const emitResultSaved = (r: ResultSaved) => {
  try {
    window.dispatchEvent(new CustomEvent<ResultSaved>(RESULT_SAVED_EVENT, { detail: r }));
  } catch {
    /* nem böngészős környezet */
  }
};
