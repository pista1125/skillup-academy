import { Clock, FileText, Lock, Target } from 'lucide-react';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { graduationUnlocked, isFreeGraduationTopic } from '@/lib/graduationPaywall';
import { EXAM_FORMAT } from './examFormat';
import { graduationBlocks, graduationTopics, visibleSubtopics } from './registry';
import { GRAD_LEVEL_LABEL, hasContent, type GradLevel } from './types';
import { ExamCountdown } from './tools/ExamCountdown';

/** Kezdőlap: a vizsga szerkezete az adott szinten és a témakörök áttekintése a vizsgaleírás öt nagy témaköre szerint. */
export function GraduationOverview({
  level,
  onOpenTopic,
  onOpenSection,
}: {
  level: GradLevel;
  onOpenTopic: (topicId: string) => void;
  onOpenSection: (section: 'papers' | 'mock' | 'tools') => void;
}) {
  const format = EXAM_FORMAT[level];
  const ent = useEntitlements();
  const showLocks = !ent.graduation.loading && !graduationUnlocked(ent, level);

  return (
    <div className="p-6 max-w-5xl mx-auto w-full space-y-8 text-left">
      <ExamCountdown />
      {/* A vizsga szerkezete */}
      <section>
        <h2 className="text-lg font-black text-slate-800 mb-3 flex items-center gap-2">
          <FileText className="w-5 h-5 text-purple-600" />
          Így néz ki az írásbeli – {GRAD_LEVEL_LABEL[level]}
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-3 bg-slate-50 border-b border-slate-200 text-sm font-bold text-slate-700">
            <Clock className="w-4 h-4 text-purple-500" />
            {format.totalMinutes} perc
          </div>
          <div className="divide-y divide-slate-100">
            {format.parts.map((p) => (
              <div key={p.name} className="px-5 py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <div className="sm:w-56 shrink-0 font-bold text-slate-800 text-sm">
                  {p.name}
                  {p.minutes && <span className="ml-2 text-xs font-semibold text-slate-500">{p.minutes} perc</span>}
                </div>
                <div className="text-sm text-slate-600">{p.description}</div>
              </div>
            ))}
          </div>
          <ul className="px-5 py-3 bg-purple-50/50 border-t border-slate-200 text-xs text-slate-600 space-y-1 list-disc pl-9">
            {format.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => onOpenSection('papers')}
            className="text-xs font-bold px-3 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
          >
            📝 Érettségi feladatsorok 2020–2026
          </button>
          <button
            onClick={() => onOpenSection('mock')}
            className="text-xs font-bold px-3 py-2 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          >
            🎯 Próbaérettségi
          </button>
        </div>
      </section>

      {/* Témakörök a vizsgaleírás öt nagy témaköre szerint */}
      <section>
        <h2 className="text-lg font-black text-slate-800 mb-1 flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-600" />
          Témakörök
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          A sáv azt mutatja, hogy a vizsgaleírás szerint a feladatsor pontjainak nagyjából mekkora része jön az adott nagy témakörből.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {graduationBlocks.map((block) => {
            const topics = graduationTopics.filter((t) => t.block === block.id && visibleSubtopics(t, level).length > 0);
            const w = block.weight[level];
            return (
              <div key={block.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-black text-slate-800 text-sm">{block.title}</h3>
                  <span className="text-xs font-black text-purple-700 tabular-nums">~{w}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 mb-3 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500" style={{ width: `${w * 4}%` }} />
                </div>
                <div className="space-y-1">
                  {topics.map((t) => {
                    const subs = visibleSubtopics(t, level);
                    const done = subs.filter(hasContent).length;
                    return (
                      <button
                        key={t.id}
                        onClick={() => onOpenTopic(t.id)}
                        className="w-full flex items-center justify-between gap-2 text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-50 text-sm text-slate-700"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="w-5 text-center shrink-0">{t.icon}</span>
                          <span className="truncate font-semibold">{t.title}</span>
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500 shrink-0 tabular-nums">
                          {showLocks && (isFreeGraduationTopic(t.id) ? <span className="text-emerald-700">Ingyenes ·</span> : <Lock className="w-3 h-3" aria-label="Fizetős témakör" />)}
                          {done > 0 ? `${done}/${subs.length} kész` : `${subs.length} altéma`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
