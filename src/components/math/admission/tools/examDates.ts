/**
 * A központi írásbeli felvételi időpontjai (mindhárom szinten ugyanaz).
 * Forrás: 1/2026. (VII. 31.) OGYM rendelet a 2026/2027. tanév rendjéről, 1. melléklet.
 * Új tanév előtt ide kell felvenni a következő időpontokat.
 */
export interface AdmissionExamDate {
  /** Helyi idő, ISO formában (Magyarország). */
  iso: string;
  label: string;
  kind: 'fo' | 'potlo';
}

export const ADMISSION_EXAMS: AdmissionExamDate[] = [
  { iso: '2027-01-23T10:00:00+01:00', label: '2027. január 23., szombat, 10:00', kind: 'fo' },
  { iso: '2027-02-03T14:00:00+01:00', label: '2027. február 3., szerda, 14:00', kind: 'potlo' },
];

/** A következő (még el nem kezdődött) írásbeli, vagy null, ha nincs felvéve újabb. */
export const nextAdmissionExam = (now = new Date()): AdmissionExamDate | null =>
  ADMISSION_EXAMS.find((e) => new Date(e.iso).getTime() > now.getTime()) ?? null;
