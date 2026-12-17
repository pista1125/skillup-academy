import type { GradeLessonLink } from '../shared/prep/GradeLinks';
import type { ExamType } from './types';
// Generálja: scratch/felv-map/build-links.mjs; egyezését a src/test/admissionTools.test.ts ellenőrzi.
import GRADE_LINKS from './gradeLinks.json';

export const ADMISSION_GRADE_LINKS = GRADE_LINKS as Record<string, GradeLessonLink[]>;

/** Szintenként: hányadikos a diák, és melyik évfolyamtól ajánlunk leckét (ha ott nincs, akkor korábbról is). */
const RANGE: Record<ExamType, { from: number; to: number }> = {
  '8-osztaly': { from: 1, to: 4 },
  '6-osztaly': { from: 4, to: 6 },
  '9-osztaly': { from: 5, to: 8 },
};

/** Az altéma leckéi a szintnek megfelelő évfolyamokról; magasabb évfolyam leckéje sosem kerül be. */
export function admissionGradeLinks(subtopicId: string, level: ExamType): GradeLessonLink[] {
  const { from, to } = RANGE[level];
  const known = (ADMISSION_GRADE_LINKS[subtopicId] ?? []).filter((l) => l.grade <= to);
  const near = known.filter((l) => l.grade >= from);
  return near.length ? near : known;
}
