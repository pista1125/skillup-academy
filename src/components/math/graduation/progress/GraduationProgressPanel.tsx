import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardList, GraduationCap, ListChecks, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ALL_GRAD_LEVELS, GRAD_LEVEL_LABEL, hasContent, type GradLevel } from '../types';
import { graduationTopics, subtopicNumber, visibleSubtopics } from '../registry';
import type { GradExamAttempt } from '../archive/examResults';
import { SESSION_LABEL, estimatedGrade, type Session } from '../archive/ohExams';
import { completedGradLevels, computeGraduationXp, gradQuizKey, type QuizRecord } from './graduationProgress';

const SoonPill = () => (
  <span className="text-[9.5px] font-black uppercase tracking-wide text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full px-2 py-0.5">
    Hamarosan
  </span>
);

const tone = (p: number | undefined) =>
  p === undefined ? 'bg-slate-50 text-slate-300' : p >= 80 ? 'bg-emerald-500 text-white' : p >= 50 ? 'bg-amber-400 text-white' : 'bg-rose-400 text-white';

/** „2024_maj_kozep” → szint */
export const gradExamLevel = (examKey: string): GradLevel | null => {
  const l = examKey.split('_')[2];
  return l === 'kozep' || l === 'emelt' ? l : null;
};

export function gradAttemptLabel(a: Pick<GradExamAttempt, 'examKey' | 'mode'>): string {
  const [y, s] = a.examKey.split('_');
  const base = y === 'proba' ? `${s}. próbaérettségi` : `OH ${y}. ${SESSION_LABEL[s as Session] ?? s}`;
  return a.mode === 'part1' ? `${base} (I. rész)` : base;
}

/** Szintenkénti adatszám (alapértelmezett szint választásához). */
export function gradLevelCounts(quizzes: Record<string, QuizRecord>, attempts: GradExamAttempt[]): Record<GradLevel, number> {
  const c: Record<GradLevel, number> = { kozep: 0, emelt: 0 };
  for (const k of Object.keys(quizzes)) {
    const t = k.match(/__(kozep|emelt)__/)?.[1] as GradLevel | undefined;
    if (t) c[t]++;
  }
  for (const a of attempts) {
    const t = gradExamLevel(a.examKey);
    if (t) c[t]++;
  }
  return c;
}

/**
 * A diák érettségis eredményei: összesítő, OH-próbaírások, témakör/altéma × nehézség táblázat.
 * A diák saját profiljában és a tanár osztálynézetében is ez jelenik meg (az adatot a hívó adja).
 */
export function GraduationProgressPanel({
  quizzes,
  attempts,
  compact = false,
}: {
  quizzes: Record<string, QuizRecord>;
  attempts: GradExamAttempt[];
  /** tanári lenyílóban: kisebb fejléc, csukott témakörök */
  compact?: boolean;
}) {
  const counts = useMemo(() => gradLevelCounts(quizzes, attempts), [quizzes, attempts]);
  const [level, setLevel] = useState<GradLevel>(() => (counts.emelt > counts.kozep ? 'emelt' : 'kozep'));

  const xp = computeGraduationXp(quizzes, attempts);
  const done = completedGradLevels(quizzes);
  const fills = Object.values(quizzes).reduce((s, r) => s + r.attempts, 0);
  const lastAt = [...Object.values(quizzes).map((r) => r.lastAt), ...attempts.map((a) => a.finishedAt)].sort().pop();
  const levelAttempts = attempts.filter((a) => gradExamLevel(a.examKey) === level).slice().reverse();

  const topics = graduationTopics
    .map((t) => {
      const rows = visibleSubtopics(t, level).map((s) => ({
        s,
        num: subtopicNumber(t, s),
        soon: !hasContent(s) || !s.practiceQuiz?.[level],
        best: ([1, 2, 3] as const).map((d) => quizzes[gradQuizKey(s.id, level, d)]?.best),
      }));
      const vals = rows.flatMap((r) => r.best.filter((b): b is number => b !== undefined));
      const ready = rows.filter((r) => !r.soon).length;
      return { t, rows, ready, avg: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined, tried: vals.length };
    })
    .filter((x) => x.rows.length > 0);

  const empty = Object.keys(quizzes).length === 0 && attempts.length === 0;

  return (
    <div className="space-y-5 text-left">
      <div className={cn('grid gap-3', compact ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 lg:grid-cols-4')}>
        {[
          { icon: <Award className="w-4 h-4 text-amber-500" />, label: 'Érettségi XP', value: xp },
          { icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />, label: 'Teljesített szintek (≥80%)', value: done },
          { icon: <ListChecks className="w-4 h-4 text-purple-600" />, label: 'Kvízkitöltések', value: fills },
          { icon: <ClipboardList className="w-4 h-4 text-sky-600" />, label: 'Próbaírások', value: attempts.length },
        ].map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-slate-50 dark:bg-slate-900/40 dark:border-slate-800 p-3">
            <div className="flex items-center gap-1.5 text-[10.5px] font-black uppercase tracking-wider text-slate-500">
              {c.icon} {c.label}
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-1">{c.value}</div>
          </div>
        ))}
      </div>
      {lastAt && <div className="text-xs text-slate-500 -mt-2">Utolsó aktivitás: {new Date(lastAt).toLocaleString('hu-HU')}</div>}

      {empty ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Még nincs érettségis eredmény. Az Érettségi felkészítőben a gyakorló kvízek, az OH-feladatsorok és a próbaérettségik eredménye ide kerül.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {ALL_GRAD_LEVELS.map((t) => (
              <button
                key={t}
                onClick={() => setLevel(t)}
                className={cn(
                  'rounded-xl border px-3 py-1.5 text-xs font-bold',
                  level === t ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 text-slate-600 hover:border-purple-300',
                )}
              >
                {GRAD_LEVEL_LABEL[t]} {counts[t] > 0 && <span className="opacity-70">({counts[t]})</span>}
              </button>
            ))}
          </div>

          {/* Próbaírások */}
          <section>
            <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
              <Timer className="w-4 h-4" /> Érettségi feladatsorok – próbaírások
            </div>
            {levelAttempts.length === 0 ? (
              <div className="text-sm text-slate-400">Ezen a szinten még nincs.</div>
            ) : (
              <div className="space-y-1.5">
                {levelAttempts.map((a) => {
                  const pct = Math.round((a.total / a.max) * 100);
                  return (
                    <div key={a.id} className="flex items-center gap-3 text-sm">
                      <span className="w-44 shrink-0 text-slate-700 dark:text-slate-300 truncate">{gradAttemptLabel(a)}</span>
                      <span className="w-24 shrink-0 text-xs text-slate-400">{new Date(a.finishedAt).toLocaleDateString('hu-HU')}</span>
                      <div className="flex-1 h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className={cn('h-full', tone(pct))} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-16 text-right text-xs font-black text-slate-700 dark:text-slate-200">
                        {a.total}/{a.max}
                      </span>
                      <span className="w-14 text-right text-[11px] text-slate-500" title="Tájékoztató jegy">
                        {a.mode === 'full' ? `jegy: ${estimatedGrade(level, pct).grade}` : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Gyakorló kvízek témakörönként */}
          <section className="space-y-3">
            <div className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Gyakorló kvízek – legjobb eredmény nehézségenként (könnyű / közepes / érettségi szint)
            </div>
            {topics.map(({ t, rows, ready, avg, tried }) => (
              <details key={t.id} open={!compact && tried > 0} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40">
                <summary className="cursor-pointer px-3 py-2 flex items-center gap-3 text-sm">
                  <span className={cn('font-bold flex-1', ready ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400')}>{t.title}</span>
                  {ready === 0 ? (
                    <SoonPill />
                  ) : (
                    <>
                      <span className="text-[11px] text-slate-400">
                        {tried}/{ready * 3} szint
                      </span>
                      <span className={cn('text-[11px] font-black px-2 py-0.5 rounded-full', tone(avg))}>{avg !== undefined ? `${avg}%` : '–'}</span>
                    </>
                  )}
                </summary>
                <div className="px-3 pb-3 space-y-1">
                  {rows.map(({ s, num, soon, best }) => (
                    <div key={s.id} className="flex items-center gap-2 text-xs">
                      <span className={cn('flex-1 min-w-0 truncate', soon ? 'text-slate-400' : 'text-slate-600 dark:text-slate-300')}>
                        {num} {s.shortTitle ?? s.title}
                      </span>
                      {soon ? (
                        <span className="w-[10rem] text-center">
                          <SoonPill />
                        </span>
                      ) : (
                        best.map((b, li) => (
                          <span key={li} className={cn('w-12 text-center rounded-md py-0.5 font-bold', tone(b))}>
                            {b !== undefined ? `${b}%` : '–'}
                          </span>
                        ))
                      )}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
