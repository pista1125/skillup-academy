import { Hourglass } from 'lucide-react';
import type { GradLevel } from '../types';
import { ExamCountdown } from './ExamCountdown';
import { GradeCalculator } from './GradeCalculator';
import { AdmissionPointsCalculator } from './AdmissionPointsCalculator';

/** Eszköztár: visszaszámláló, jegykalkulátor, felvételipont-kalkulátor (és a később érkező segédletek). */
export function GraduationTools({ level }: { level: GradLevel }) {
  return (
    <div className="p-6 max-w-4xl mx-auto w-full space-y-6 text-left">
      <p className="text-sm text-slate-600">Hasznos segédletek a felkészüléshez és a vizsganapra.</p>
      <ExamCountdown />
      <GradeCalculator key={level} level={level} />
      <AdmissionPointsCalculator />
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 flex gap-3">
        <Hourglass className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
        <div className="text-sm text-slate-600">
          <div className="font-bold text-slate-700 mb-1">Hamarosan</div>
          Függvénytáblázat-kereső (mi van benne, és mit kell mégis fejben tudni), valamint számológép-tippek (fok/radián, statisztikai
          mód, logaritmus).
        </div>
      </div>
    </div>
  );
}
