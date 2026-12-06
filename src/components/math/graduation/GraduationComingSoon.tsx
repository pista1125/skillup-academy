import { Hourglass } from 'lucide-react';
import type { ReactNode } from 'react';
import { GRAD_LEVEL_LABEL, isEmeltOnly, type GradLevel, type GraduationSubtopic } from './types';
import { GradeLinks } from './GradeLinks';
import { ExamOccurrences } from './taskMap/ExamOccurrences';

/** Tervezett („Hamarosan”) altéma helyén megjelenő előzetes: mit fog tartalmazni az adott szinten. */
export function SubtopicComingSoon({ subtopic, number, level }: { subtopic: GraduationSubtopic; number: string; level: GradLevel }) {
  const kozep = subtopic.requirementsKozep;
  const emelt = subtopic.requirementsEmelt;
  return (
    <ComingSoonCard
      title={
        <>
          <span className="text-purple-500 mr-2 tabular-nums">{number}</span>
          {subtopic.title}
          {isEmeltOnly(subtopic.levels) && <EmeltBadge className="ml-2 align-middle" />}
        </>
      }
      intro="Ennek az altémának a tananyagán, kidolgozott feladatain és gyakorló kvízén még dolgozunk."
    >
      {level === 'kozep' && kozep && <Requirement label={`Mit tanulsz majd itt? (${GRAD_LEVEL_LABEL.kozep})`} body={kozep} />}
      {level === 'emelt' && (
        <>
          {kozep && <Requirement label={GRAD_LEVEL_LABEL.kozep} body={kozep} />}
          {emelt && <Requirement label={kozep ? `${GRAD_LEVEL_LABEL.emelt} – többlet` : GRAD_LEVEL_LABEL.emelt} body={emelt} accent />}
        </>
      )}
      <ExamOccurrences subtopicId={subtopic.id} level={level} />
      <GradeLinks subtopicId={subtopic.id} />
    </ComingSoonCard>
  );
}

/** Önálló menüpont (Feladatsorok, Próbaérettségi, …) előzetese. */
export function SectionComingSoon({ title, intro, items }: { title: string; intro: string; items: string[] }) {
  return (
    <ComingSoonCard title={title} intro={intro}>
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">Mi lesz itt?</div>
        <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
          {items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </ComingSoonCard>
  );
}

export function EmeltBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center text-[10px] font-black uppercase tracking-wide text-rose-700 bg-rose-100 border border-rose-200 rounded-full px-1.5 py-0.5 ${className}`}
      title="Csak emelt szinten"
    >
      E
    </span>
  );
}

function ComingSoonCard({ title, intro, children }: { title: ReactNode; intro: string; children: ReactNode }) {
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
        <h2 className="text-xl md:text-2xl font-black text-slate-800 mb-2">{title}</h2>
        <p className="text-sm text-slate-600 mb-6">{intro}</p>
        <div className="space-y-3">{children}</div>
      </div>
    </div>
  );
}

function Requirement({ label, body, accent }: { label: string; body: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 ${accent ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200 bg-white'}`}>
      <div className={`text-[11px] font-black uppercase tracking-widest mb-1.5 ${accent ? 'text-rose-600' : 'text-slate-500'}`}>{label}</div>
      <p className="text-sm text-slate-700 leading-relaxed">{body}</p>
    </div>
  );
}
