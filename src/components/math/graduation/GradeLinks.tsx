import { GradeLinksPanel, type GradeLessonLink } from '../shared/prep/GradeLinks';
// Generálja: scratch/erettsegi/links/build-links.mjs; egyezését a src/test/graduationGradeLinks.test.ts ellenőrzi.
import GRADE_LINKS from './gradeLinks.json';

const LINKS = GRADE_LINKS as Record<string, GradeLessonLink[]>;

/** „Hol tanultad?” sáv: az altéma anyagát feldolgozó 9–12. évfolyamos leckék. */
export function GradeLinks({ subtopicId }: { subtopicId: string }) {
  return (
    <GradeLinksPanel
      links={LINKS[subtopicId] ?? []}
      intro="Ha valami nem világos, nézd meg a középiskolai leckéket, ahol ezt részletesen vettük."
    />
  );
}
