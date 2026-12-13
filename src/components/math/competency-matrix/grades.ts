// Kompetencia-felkészítő évfolyamszintjei (4., 6., 8.) és az azonosítók közti kapcsolat.
// A 6. osztályos azonosítók (A-A-01, PM-01) a régi beküldések miatt változatlanok;
// a 4. és 8. osztályé előtagot kap (G4-A-A-01, PM4-01).

export type CompetencyGrade = 4 | 6 | 8;
export const COMPETENCY_GRADES: CompetencyGrade[] = [4, 6, 8];
export const DEFAULT_COMPETENCY_GRADE: CompetencyGrade = 6;
const STORAGE_KEY = 'competency_grade';

export function isCompetencyGrade(v: unknown): v is CompetencyGrade {
  return v === 4 || v === 6 || v === 8;
}

export function parseCompetencyGrade(v: string | null | undefined): CompetencyGrade | null {
  const n = Number(v);
  return isCompetencyGrade(n) ? n : null;
}

/** A feladat-azonosítóból kiolvasott évfolyam (G4-… → 4, G8-… → 8, egyébként 6). */
export function gradeOfTaskId(id: string): CompetencyGrade {
  const m = /^G(\d+)-/.exec(id);
  return (m && parseCompetencyGrade(m[1])) || 6;
}

export function practiceTestId(grade: CompetencyGrade, n: number): string {
  const nn = String(n).padStart(2, '0');
  return grade === 6 ? `PM-${nn}` : `PM${grade}-${nn}`;
}

export function practiceTestTitle(grade: CompetencyGrade, n: number): string {
  return grade === 6
    ? `${n}. Országos Kompetenciamérés Próbateszt`
    : `${n}. Kompetenciamérés Próbateszt (${grade}. évfolyam)`;
}

/** A próbamérés-azonosítóból kiolvasott évfolyam (PM4-… → 4, PM8-… → 8, PM-… → 6). */
export function gradeOfTestId(id: string | undefined | null): CompetencyGrade {
  const m = /^PM(\d+)-/.exec(id || '');
  return (m && parseCompetencyGrade(m[1])) || 6;
}

/** Beküldés évfolyama: a `grade` mező, ennek hiányában (régi beküldések) a mérés azonosítója alapján. */
export function gradeOfSubmission(sub: { grade?: number; testId?: string }): CompetencyGrade {
  return isCompetencyGrade(sub.grade) ? sub.grade : gradeOfTestId(sub.testId);
}

export function loadStoredGrade(): CompetencyGrade | null {
  try {
    return parseCompetencyGrade(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function storeGrade(grade: CompetencyGrade) {
  try {
    localStorage.setItem(STORAGE_KEY, String(grade));
  } catch {
    /* privát mód: nem baj */
  }
}
