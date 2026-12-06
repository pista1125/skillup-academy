/**
 * A matematika írásbeli érettségi időpontjai (közép- és emelt szinten ugyanazon a napon, 9:00-tól).
 * A dátumot az adott tanév rendjéről szóló rendelet adja meg. Új tanév előtt ide kell felvenni a következőt.
 * `confirmed: false` esetén a felületen „várható időpont” jelenik meg.
 */
export interface ExamDate {
  /** Helyi idő, ISO formában (Magyarország). */
  iso: string;
  label: string;
  confirmed: boolean;
}

export const MATH_WRITTEN_EXAMS: ExamDate[] = [
  { iso: '2026-05-05T09:00:00+02:00', label: '2026. május 5., kedd, 9:00', confirmed: true },
  // A 2026/2027-es tanév rendje szerint (officina.hu, 2026); hivatalos forrásból még ellenőrizendő.
  { iso: '2027-05-04T09:00:00+02:00', label: '2027. május 4., kedd, 9:00', confirmed: false },
];

/** A következő (még el nem kezdődött) matematika-írásbeli, vagy null, ha nincs felvéve újabb. */
export function nextMathExam(now = new Date()): ExamDate | null {
  return MATH_WRITTEN_EXAMS.find((e) => new Date(e.iso).getTime() > now.getTime()) ?? null;
}
