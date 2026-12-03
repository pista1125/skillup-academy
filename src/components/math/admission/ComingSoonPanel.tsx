import { Hourglass } from 'lucide-react';
import { EXAM_TYPE_LABEL, type AdmissionSubtopicContent, type ExamType } from './types';

/** Tervezett („Hamarosan”) altéma helyén megjelenő előzetes: mit fog tartalmazni az adott szinten. */
export function ComingSoonPanel({ subtopic, number, examType }: { subtopic: AdmissionSubtopicContent; number?: string; examType: ExamType }) {
  const req =
    examType === '9-osztaly' ? subtopic.requirements9th : examType === '6-osztaly' ? subtopic.requirements6th : subtopic.requirements8th;

  return (
    <div className="p-6 max-w-3xl mx-auto w-full">
      <div className="animate-slide-up rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white shadow-sm p-6 md:p-10 text-left">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
            <Hourglass className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-black uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-1 rounded-full">
            Hamarosan
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-2">
          {number && <span className="text-purple-500 mr-2 tabular-nums">{number}</span>}
          {subtopic.title}
        </h2>
        <p className="text-sm text-slate-600 mb-6">
          Ennek az altémának a tananyagán, kidolgozott feladatain és gyakorló kvízén még dolgozunk. Addig is a többi altémát már
          használhatod.
        </p>
        {req && (
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-1.5">
              Mit tanulsz majd itt? ({EXAM_TYPE_LABEL[examType]})
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{req}</p>
          </div>
        )}
      </div>
    </div>
  );
}
