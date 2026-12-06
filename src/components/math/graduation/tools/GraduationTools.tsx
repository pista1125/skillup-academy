import type { GradLevel } from '../types';
import { ExamCountdown } from './ExamCountdown';
import { GradeCalculator } from './GradeCalculator';
import { AdmissionPointsCalculator } from './AdmissionPointsCalculator';
import { FormulaFinder } from './FormulaFinder';

/** Eszköztár: visszaszámláló, jegykalkulátor, felvételipont-kalkulátor, függvénytáblázat-kereső, számológép-tippek. */
export function GraduationTools({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic?: (subtopicId: string) => void }) {
  return (
    <div className="p-6 max-w-4xl mx-auto w-full space-y-6 text-left">
      <p className="text-sm text-slate-600">Hasznos segédletek a felkészüléshez és a vizsganapra.</p>
      <ExamCountdown />
      <GradeCalculator key={level} level={level} />
      <AdmissionPointsCalculator />
      <FormulaFinder key={level} level={level} onOpenSubtopic={onOpenSubtopic} />
    </div>
  );
}
