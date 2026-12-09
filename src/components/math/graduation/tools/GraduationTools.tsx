import type { GradLevel } from '../types';
import { GradeCalculator } from './GradeCalculator';
import { AdmissionPointsCalculator } from './AdmissionPointsCalculator';

/** Jegykalkulátor: várható érettségi jegy és felvételipont-kalkulátor. (A visszaszámláló az áttekintésen, a függvénytábla-kereső külön fülön van.) */
export function GraduationTools({ level }: { level: GradLevel }) {
  return (
    <div className="p-6 max-w-4xl mx-auto w-full space-y-6 text-left">
      <p className="text-sm text-slate-600">Számold ki a várható érettségi jegyedet és a felvételi pontszámodat.</p>
      <GradeCalculator key={level} level={level} />
      <AdmissionPointsCalculator />
    </div>
  );
}
