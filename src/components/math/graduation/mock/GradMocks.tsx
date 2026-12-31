import { useMemo, useState } from 'react';
import { ChevronLeft, ClipboardList, Cloud, Lock, Play, RotateCcw, Timer, TrendingUp, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GraduationGate } from '@/components/paywall/GraduationPaywall';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { FREE_MOCK_INDEX, GRADUATION_LEVEL_ADJ, decideGraduation } from '@/lib/graduationPaywall';
import { useGradExamAttempts, type GradExamAttempt } from '../archive/examResults';
import { pctTone } from '../archive/GradExamSession';
import { EXAM_RULES, estimatedGrade } from '../archive/ohExams';
import { GRAD_LEVEL_LABEL, type GradLevel } from '../types';
import { GradMockResult, GradTopicBreakdown, gradTopicRows } from './GradMockResult';
import { GradMockRunner } from './GradMockRunner';
import { gradMocksFor } from './registry';
import { readMockSession, writeMockSession } from './session';
import { gradMockKey, gradMockParts, gradTaskMax, type GradMockExam } from './types';

const INTRO: Record<GradLevel, string> = {
  kozep: 'Az I. részben 12 rövid feladat vár (45 perc, 30 pont), a II. részben három kötelező feladat, majd háromból kettő választható (135 perc, 70 pont).',
  emelt: 'Az I. részben négy feladat vár (51 pont), a II. részben öt 16 pontos feladatból négyet kell megoldanod (64 pont). Az időd 240 perc.',
};

/** „Próbaérettségi” menüpont: a saját feladatsorok, a félbehagyott írás, az eredmények és a témakörönkénti kép. */
export function GradMocks({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic: (id: string) => void }) {
  const ent = useEntitlements();
  const accessTo = (e: GradMockExam) => decideGraduation(e.index === FREE_MOCK_INDEX, ent, level);
  const exams = gradMocksFor(level);
  const { attempts: all, save, signedIn } = useGradExamAttempts();
  const [running, setRunning] = useState<GradMockExam | null>(null);
  const [viewing, setViewing] = useState<{ exam: GradMockExam; attempt: GradExamAttempt } | null>(null);
  const [, refresh] = useState(0);

  const mine = useMemo(
    () =>
      all.flatMap((attempt) => {
        const exam = gradMocksFor(level).find((e) => gradMockKey(e) === attempt.examKey);
        return exam ? [{ exam, attempt }] : [];
      }),
    [all, level],
  );
  const rows = useMemo(() => gradTopicRows(mine), [mine]);

  if (running && (ent.graduation.loading || accessTo(running) !== 'allowed'))
    return (
      <div className="space-y-2 text-left">
        <button onClick={() => setRunning(null)} className="inline-flex items-center gap-1 text-sm font-bold text-slate-600 hover:text-slate-900">
          <ChevronLeft className="w-4 h-4" /> Vissza a próbaérettségikhez
        </button>
        <GraduationGate level={level} free={running.index === FREE_MOCK_INDEX} title={`${running.index}. próbaérettségi, ${GRAD_LEVEL_LABEL[level].toLowerCase()}`}>
          {null}
        </GraduationGate>
      </div>
    );

  if (running) return <GradMockRunner key={gradMockKey(running)} exam={running} onExit={() => setRunning(null)} onSave={save} onOpenSubtopic={onOpenSubtopic} />;

  return (
    <div className="space-y-6 text-left">
      <section className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-sky-800 text-white p-6 md:p-8 shadow-lg">
        <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-emerald-100">
          <ClipboardList className="w-4 h-4" /> Próbaérettségi • {GRAD_LEVEL_LABEL[level]}
        </div>
        <h2 className="mt-1 text-xl md:text-2xl font-black">Írj egy teljes próbaérettségit!</h2>
        <p className="mt-2 text-sm text-emerald-50 max-w-3xl">
          Saját feladatsor a valódi írásbeli szerkezetében. {INTRO[level]} A végén látod a várható jegyedet, és azt, melyik témakört kell még gyakorolnod.
        </p>
      </section>

      {viewing && (
        <div className="relative max-w-3xl">
          <button onClick={() => setViewing(null)} className="absolute right-3 top-3 z-10 rounded-full p-1.5 bg-slate-100 hover:bg-slate-200" aria-label="Bezárás">
            <X className="w-4 h-4" />
          </button>
          <GradMockResult exam={viewing.exam} attempt={viewing.attempt} onOpenSubtopic={onOpenSubtopic} />
        </div>
      )}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {exams.map((e) => {
          const key = gradMockKey(e);
          const full = mine.filter((x) => x.attempt.examKey === key && x.attempt.mode === 'full');
          const best = full.length ? Math.max(...full.map((x) => x.attempt.total)) : null;
          const pending = readMockSession(key);
          const rules = EXAM_RULES[e.level];
          const paid = !ent.graduation.loading && accessTo(e) === 'buy';
          return (
            <section key={key} className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-black text-slate-900">{e.index}. próbaérettségi</h3>
                {best !== null && (
                  <span className={cn('text-[11px] font-black px-2 py-0.5 rounded-full text-white', pctTone(best / rules.maxPoints))}>
                    legjobb: {best} / {rules.maxPoints}
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-500">
                {e.tasks.length} feladat • {rules.maxPoints} pont • {rules.minutes} perc
              </div>
              <div className="space-y-2">
                {gradMockParts(e).map((p) => (
                  <div key={p.id}>
                    <div className="text-[11px] font-bold text-slate-500 mb-1">{p.label}</div>
                    <div className="flex flex-wrap gap-1">
                      {p.tasks.map((n) => (
                        <span key={n} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                          {n}. {e.tasks[n - 1].badge} ({gradTaskMax(e.tasks[n - 1])} p)
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {pending && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 flex flex-wrap items-center gap-2">
                  <Timer className="w-4 h-4 text-amber-600" />
                  {pending.phase === 'break' ? 'Az I. feladatlap kész, a II. még hátravan.' : pending.phase === 'review' ? 'Beadtad, a javítás még hátravan.' : 'Félbehagyott próbaírásod van.'}
                  <button
                    onClick={() => {
                      if (!window.confirm('Biztosan eldobod a megkezdett próbaérettségit? A válaszaid elvesznek.')) return;
                      writeMockSession(key, null);
                      refresh((x) => x + 1);
                    }}
                    className="ml-auto underline underline-offset-2 text-amber-800"
                  >
                    Eldobom
                  </button>
                </div>
              )}
              <button
                onClick={() => {
                  setViewing(null);
                  setRunning(e);
                }}
                className={cn(
                  'mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-black text-white',
                  paid ? 'bg-purple-600 hover:bg-purple-700' : 'bg-emerald-600 hover:bg-emerald-700',
                )}
              >
                {paid ? <Lock className="w-4 h-4" /> : best !== null && !pending ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {paid ? `Megnyitom a teljes ${GRADUATION_LEVEL_ADJ[level]} felkészítővel` : pending ? 'Folytatom' : best !== null ? 'Újra megírom' : 'Megírom'}
              </button>
            </section>
          );
        })}
      </div>

      {mine.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> Az eredményeid
            </span>
            <span className="ml-auto text-[11px] text-slate-400 flex items-center gap-1">
              <Cloud className="w-3.5 h-3.5" /> {signedIn ? 'A fiókodba mentve' : 'Csak ezen az eszközön – lépj be, hogy megmaradjon'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[...mine].reverse().map(({ exam, attempt: a }) => {
              const pct = Math.round((a.total / a.max) * 100);
              return (
                <button key={a.id} onClick={() => setViewing({ exam, attempt: a })} className="rounded-xl border border-slate-200 hover:border-emerald-300 px-3 py-2 text-xs text-left">
                  <div className="font-bold text-slate-800">
                    {exam.index}. próbaérettségi{a.mode === 'part1' && ' · I. rész'}
                  </div>
                  <div className="text-slate-500">
                    {new Date(a.finishedAt).toLocaleDateString('hu-HU')} • <strong>{a.total}</strong> / {a.max} pont ({pct}%)
                    {a.mode === 'full' && ` • várható jegy: ${estimatedGrade(level, pct).grade}`}
                  </div>
                </button>
              );
            })}
          </div>
          <GradTopicBreakdown rows={rows} title="Témakörönként, az összes próbaérettségid alapján" onOpenSubtopic={onOpenSubtopic} />
        </section>
      )}
    </div>
  );
}
