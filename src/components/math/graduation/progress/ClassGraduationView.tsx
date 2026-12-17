import { Fragment, useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, GraduationCap, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TeacherClass } from '@/services/teacherClassService';
import { ALL_GRAD_LEVELS, GRAD_LEVEL_LABEL, hasContent, type GradLevel, type GraduationSubtopic } from '../types';
import { graduationTopics, subtopicNumber, visibleSubtopics } from '../registry';
import { fetchGradExamAttemptsFor, type GradExamAttempt } from '../archive/examResults';
import { estimatedGrade } from '../archive/ohExams';
import { completedGradLevels, computeGraduationXp, fetchGraduationProgress, gradQuizKey, type QuizRecord } from './graduationProgress';
import { GraduationProgressPanel, gradExamLevel, gradLevelCounts } from './GraduationProgressPanel';
import type { AssignmentDraft, AssignmentItem } from '@/components/assignments/assignmentService';

/**
 * Tanári osztálynézet: a diákok érettségis eredményei (gyakorló kvízek témakörönként, próbaírások).
 * Egy diák sorára kattintva lenyílik ugyanaz a részletes kép, amit ő a profilja „Érettségi” alfülén lát.
 */
const cellTone = (p: number | undefined) =>
  p === undefined ? 'bg-slate-50 text-slate-300 dark:bg-slate-900' : p >= 80 ? 'bg-emerald-500 text-white' : p >= 50 ? 'bg-amber-400 text-white' : 'bg-rose-400 text-white';

interface StudentData {
  quizzes: Record<string, QuizRecord>;
  attempts: GradExamAttempt[];
}

const quizReady = (level: GradLevel) => (s: GraduationSubtopic) => hasContent(s) && !!s.practiceQuiz?.[level];

/** Témakörönkénti átlag (a kitöltött nehézségi szintek legjobb %-ainak átlaga) egy szinten. */
function topicAverages(quizzes: Record<string, QuizRecord>, level: GradLevel): (number | undefined)[] {
  return graduationTopics.map((t) => {
    const vals = visibleSubtopics(t, level)
      .filter(quizReady(level))
      .flatMap((s) => ([1, 2, 3] as const).map((d) => quizzes[gradQuizKey(s.id, level, d)]?.best))
      .filter((b): b is number => b !== undefined);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined;
  });
}

export function ClassGraduationView({ currentClass, onAssign }: { currentClass: TeacherClass; onAssign?: (d: AssignmentDraft) => void }) {
  const students = currentClass.students ?? [];
  const [data, setData] = useState<Record<string, StudentData> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [level, setLevel] = useState<GradLevel>('kozep');
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(null);
    (async () => {
      try {
        const ids = students.map((s) => s.userId);
        const [progress, attempts] = await Promise.all([Promise.all(ids.map((id) => fetchGraduationProgress(id).catch(() => null))), fetchGradExamAttemptsFor(ids)]);
        if (cancelled) return;
        const out: Record<string, StudentData> = {};
        ids.forEach((id, i) => (out[id] = { quizzes: progress[i]?.quizzes ?? {}, attempts: attempts[id] ?? [] }));
        setData(out);
        // Alapértelmezett szint: ahol az osztálynak több adata van.
        const c = { kozep: 0, emelt: 0 };
        for (const d of Object.values(out)) {
          const k = gradLevelCounts(d.quizzes, d.attempts);
          c.kozep += k.kozep;
          c.emelt += k.emelt;
        }
        setLevel(c.emelt > c.kozep ? 'emelt' : 'kozep');
      } catch (err) {
        console.warn('Érettségi osztálynézet betöltése sikertelen:', err);
        if (!cancelled) setError('Az eredmények betöltése nem sikerült. Lehet, hogy a tanári jogosultságod még nincs jóváhagyva.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [currentClass.id, students.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const rows = useMemo(() => {
    if (!data) return [];
    return students.map((s) => {
      const d = data[s.userId] ?? { quizzes: {}, attempts: [] };
      const full = d.attempts.filter((a) => gradExamLevel(a.examKey) === level && a.mode === 'full');
      const pcts = full.map((a) => Math.round((a.total / a.max) * 100));
      const last = [...Object.values(d.quizzes).map((r) => r.lastAt), ...d.attempts.map((a) => a.finishedAt)].sort().pop();
      return {
        s,
        d,
        xp: computeGraduationXp(d.quizzes, d.attempts),
        done: completedGradLevels(d.quizzes),
        topics: topicAverages(d.quizzes, level),
        ohBest: pcts.length ? Math.max(...pcts) : undefined,
        ohAvg: pcts.length ? Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) : undefined,
        ohCount: full.length,
        last,
      };
    });
  }, [data, students, level]);

  /** Van-e a témakörnek ezen a szinten kvízzel rendelkező altémája; és látszik-e egyáltalán a szinten. */
  const topicVisible = graduationTopics.map((t) => visibleSubtopics(t, level).length > 0);
  const topicReady = graduationTopics.map((t) => visibleSubtopics(t, level).some(quizReady(level)));

  const classTopic = graduationTopics.map((_, i) => {
    const vals = rows.map((r) => r.topics[i]).filter((v): v is number => v !== undefined);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined;
  });
  const weakest = classTopic
    .map((v, i) => ({ v, i }))
    .filter((x): x is { v: number; i: number } => x.v !== undefined && x.v < 70)
    .sort((a, b) => a.v - b.v)
    .slice(0, 3);

  /**
   * Gyakorlás kiosztása egy gyenge témakörből: a témakör leggyengébb (legfeljebb 5) altémájának közepes kvízei,
   * azoknak, akik ott 70% alatt vannak.
   */
  const assignWeak = (ti: number) => {
    if (!onAssign || !data) return;
    const topic = graduationTopics[ti];
    const weakStudents = rows.filter((r) => r.topics[ti] !== undefined && r.topics[ti]! < 70).map((r) => r.s.userId);
    const subs = visibleSubtopics(topic, level)
      .filter(quizReady(level))
      .map((s) => {
        const vals = weakStudents
          .flatMap((uid) => ([1, 2, 3] as const).map((d) => data[uid]?.quizzes[gradQuizKey(s.id, level, d)]?.best))
          .filter((v): v is number => v !== undefined);
        return { s, avg: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : undefined };
      })
      .sort((a, b) => (a.avg ?? 101) - (b.avg ?? 101))
      .slice(0, 5);
    const items: AssignmentItem[] = subs.map(({ s }) => ({
      kind: 'graduation-quiz',
      gradLevel: level,
      subtopicId: s.id,
      level: 2,
      title: `${subtopicNumber(topic, s)} ${s.shortTitle ?? s.title} – ${GRAD_LEVEL_LABEL[level].toLowerCase()}, közepes szint`,
      minPct: 80,
    }));
    onAssign({ items, studentIds: weakStudents, message: `Érettségi gyakorlás: ${topic.title.replace(/^d+.s*/, '')}` });
  };

  if (students.length === 0) return <div className="p-6 text-sm text-slate-500">Ebben az osztályban még nincs diák.</div>;
  if (error) return <div className="p-6 text-sm text-rose-600">{error}</div>;
  if (!data)
    return (
      <div className="p-8 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin" /> Érettségi eredmények betöltése…
      </div>
    );

  const cols = graduationTopics.map((t, i) => ({ t, i })).filter(({ i }) => topicVisible[i]);

  return (
    <div className="space-y-4 text-left">
      <div className="flex flex-wrap items-center gap-2">
        <GraduationCap className="w-5 h-5 text-purple-600" />
        <span className="text-sm font-black text-slate-800 dark:text-slate-100">Érettségi felkészülés</span>
        <div className="ml-auto flex flex-wrap gap-1.5">
          {ALL_GRAD_LEVELS.map((t) => (
            <button
              key={t}
              onClick={() => setLevel(t)}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-xs font-bold',
                level === t ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 text-slate-600 hover:border-purple-300 dark:border-slate-700 dark:text-slate-300',
              )}
            >
              {GRAD_LEVEL_LABEL[t]}
            </button>
          ))}
        </div>
      </div>

      {weakest.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-900 p-3 text-sm text-amber-900 dark:text-amber-200">
          Az osztály leggyengébb témakörei ezen a szinten:{' '}
          {weakest.map((w, k) => (
            <span key={w.i}>
              {k > 0 && ', '}
              <strong>{graduationTopics[w.i].title}</strong> ({w.v}%)
              {onAssign && (
                <button
                  onClick={() => assignWeak(w.i)}
                  className="ml-1.5 rounded-md bg-amber-600 hover:bg-amber-700 px-1.5 py-0.5 text-[11px] font-black text-white align-middle"
                  title="Új feladat: a témakör gyengébb altémáinak közepes kvízei, azoknak, akik itt 70% alatt vannak"
                >
                  Gyakorlás kiosztása
                </button>
              )}
            </span>
          ))}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 dark:bg-slate-900/60 text-slate-500">
            <tr>
              <th className="text-left px-3 py-2 font-black">Diák</th>
              <th className="px-2 py-2 font-black" title="Érettségi XP">XP</th>
              <th className="px-2 py-2 font-black" title="Teljesített nehézségi szintek (≥80%)">Kész</th>
              {cols.map(({ t, i }) => (
                <th
                  key={t.id}
                  className={cn('px-1 py-2 font-black w-10', !topicReady[i] && 'text-slate-300')}
                  title={topicReady[i] ? t.title : `${t.title} – ezen a szinten még nincs kész altéma (Hamarosan)`}
                >
                  {i + 1}.
                </th>
              ))}
              <th className="px-2 py-2 font-black" title="Teljes OH-feladatsorok és próbaérettségik: legjobb eredmény és tájékoztató jegy">
                Próba legjobb
              </th>
              <th className="px-2 py-2 font-black" title="Teljes OH-feladatsorok és próbaérettségik átlaga">Próba átl.</th>
              <th className="px-2 py-2 font-black text-left">Utoljára</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <Fragment key={r.s.userId}>
                <tr
                  onClick={() => setOpen(open === r.s.userId ? null : r.s.userId)}
                  className="border-t border-slate-100 dark:border-slate-800 hover:bg-purple-50/50 dark:hover:bg-slate-800/50 cursor-pointer"
                >
                  <td className="px-3 py-2 font-bold text-slate-800 dark:text-slate-100 whitespace-nowrap">
                    {open === r.s.userId ? <ChevronDown className="inline w-3.5 h-3.5 mr-1" /> : <ChevronRight className="inline w-3.5 h-3.5 mr-1" />}
                    {r.s.name}
                  </td>
                  <td className="px-2 py-2 text-center font-mono font-bold">{r.xp}</td>
                  <td className="px-2 py-2 text-center font-mono">{r.done}</td>
                  {cols.map(({ t, i }) => (
                    <td key={t.id} className="px-0.5 py-1">
                      {topicReady[i] ? (
                        <div className={cn('rounded-md text-center py-1 font-bold', cellTone(r.topics[i]))} title={`${t.title}: ${r.topics[i] ?? '–'}%`}>
                          {r.topics[i] ?? '–'}
                        </div>
                      ) : (
                        <div className="text-center py-1 text-slate-300" title={`${t.title}: Hamarosan`}>
                          ·
                        </div>
                      )}
                    </td>
                  ))}
                  <td className="px-2 py-2 text-center font-bold whitespace-nowrap" title={`${r.ohCount} teljes próbaírás`}>
                    {r.ohBest !== undefined ? `${r.ohBest}% (${estimatedGrade(level, r.ohBest).grade})` : '–'}
                  </td>
                  <td className="px-2 py-2 text-center font-bold">{r.ohAvg !== undefined ? `${r.ohAvg}%` : '–'}</td>
                  <td className="px-2 py-2 text-slate-500 whitespace-nowrap">{r.last ? new Date(r.last).toLocaleDateString('hu-HU') : '–'}</td>
                </tr>
                {open === r.s.userId && (
                  <tr className="bg-slate-50/60 dark:bg-slate-900/40">
                    <td colSpan={cols.length + 6} className="p-4">
                      <GraduationProgressPanel quizzes={r.d.quizzes} attempts={r.d.attempts} compact />
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
            <tr className="border-t-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60">
              <td className="px-3 py-2 font-black text-slate-600">Osztályátlag</td>
              <td />
              <td />
              {cols.map(({ t, i }) => (
                <td key={t.id} className="px-0.5 py-1">
                  <div className={cn('rounded-md text-center py-1 font-black', cellTone(classTopic[i]))}>{classTopic[i] ?? '–'}</div>
                </td>
              ))}
              <td colSpan={3} />
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500">
        A számok témakörönként a gyakorló kvízek kitöltött nehézségi szintjeinek legjobb eredményei (átlag, %). Zöld: legalább 80%, sárga: 50–79%, piros: 50%
        alatt. Az „Próba legjobb” oszlopban (OH-feladatsorok és próbaérettségik) zárójelben a tájékoztató jegy. Egy diák nevére kattintva megnyílik a részletes kép.
      </p>
    </div>
  );
}

export default ClassGraduationView;
