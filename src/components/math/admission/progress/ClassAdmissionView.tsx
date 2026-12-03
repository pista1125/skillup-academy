import { Fragment, useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, GraduationCap, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TeacherClass } from '@/services/teacherClassService';
import { ALL_EXAM_TYPES, EXAM_TYPE_LABEL, hasContent, isForLevel, type ExamType } from '../types';
import { admissionTopics } from '../registry';
import { fetchExamAttemptsFor, type ExamAttempt } from '../archive/examResults';
import { completedLevels, computeAdmissionXp, fetchAdmissionProgress, quizKey, type QuizRecord } from './admissionProgress';
import { AdmissionProgressPanel } from './AdmissionProgressPanel';
import type { AssignmentDraft, AssignmentItem } from '@/components/assignments/assignmentService';

/**
 * Tanári osztálynézet: a diákok felvételis eredményei (gyakorló kvízek témakörönként, próbaírások).
 * Egy diák sorára kattintva lenyílik ugyanaz a részletes kép, amit ő a profilja „Felvételi” fülén lát.
 */
const cellTone = (p: number | undefined) =>
  p === undefined ? 'bg-slate-50 text-slate-300 dark:bg-slate-900' : p >= 80 ? 'bg-emerald-500 text-white' : p >= 50 ? 'bg-amber-400 text-white' : 'bg-rose-400 text-white';

interface StudentData {
  quizzes: Record<string, QuizRecord>;
  attempts: ExamAttempt[];
}

/** Témakörönkénti átlag (a kitöltött szintek legjobb %-ainak átlaga) egy szinten. */
function topicAverages(quizzes: Record<string, QuizRecord>, level: ExamType): (number | undefined)[] {
  return admissionTopics.map((t) => {
    const vals = t.subtopics
      .filter((s) => hasContent(s) && isForLevel(s.levels, level))
      .flatMap((s) => ([1, 2, 3] as const).map((lv) => quizzes[quizKey(s.id, level, lv)]?.best))
      .filter((b): b is number => b !== undefined);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined;
  });
}

const examLevel = (k: string): ExamType | null =>
  k.startsWith('PF_m8') || k.startsWith('M8_') ? '9-osztaly' : k.startsWith('PF_m6') || k.startsWith('M6_') ? '6-osztaly' : k.startsWith('PF_m4') || k.startsWith('M4_') ? '8-osztaly' : null;

export function ClassAdmissionView({ currentClass, onAssign }: { currentClass: TeacherClass; onAssign?: (d: AssignmentDraft) => void }) {
  const students = currentClass.students ?? [];
  const [data, setData] = useState<Record<string, StudentData> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [level, setLevel] = useState<ExamType>('9-osztaly');
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(null);
    (async () => {
      try {
        const ids = students.map((s) => s.userId);
        const [progress, attempts] = await Promise.all([Promise.all(ids.map((id) => fetchAdmissionProgress(id).catch(() => null))), fetchExamAttemptsFor(ids)]);
        if (cancelled) return;
        const out: Record<string, StudentData> = {};
        ids.forEach((id, i) => (out[id] = { quizzes: progress[i]?.quizzes ?? {}, attempts: attempts[id] ?? [] }));
        setData(out);
        // Alapértelmezett szint: ahol az osztálynak a legtöbb adata van.
        const c: Record<ExamType, number> = { '9-osztaly': 0, '6-osztaly': 0, '8-osztaly': 0 };
        for (const d of Object.values(out)) {
          for (const k of Object.keys(d.quizzes)) {
            const t = k.match(/__(9-osztaly|6-osztaly|8-osztaly)__/)?.[1] as ExamType | undefined;
            if (t) c[t]++;
          }
          for (const a of d.attempts) {
            const t = examLevel(a.examKey);
            if (t) c[t]++;
          }
        }
        setLevel([...ALL_EXAM_TYPES].sort((a, b) => c[b] - c[a])[0]);
      } catch (err) {
        console.warn('Felvételi osztálynézet betöltése sikertelen:', err);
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
      const levelAttempts = d.attempts.filter((a) => examLevel(a.examKey) === level);
      const mock = levelAttempts.filter((a) => a.examKey.startsWith('PF_'));
      const oh = levelAttempts.filter((a) => !a.examKey.startsWith('PF_'));
      const last = [...Object.values(d.quizzes).map((r) => r.lastAt), ...d.attempts.map((a) => a.finishedAt)].sort().pop();
      return {
        s,
        d,
        xp: computeAdmissionXp(d.quizzes, d.attempts),
        done: completedLevels(d.quizzes),
        topics: topicAverages(d.quizzes, level),
        mockBest: mock.length ? Math.max(...mock.map((a) => a.total)) : undefined,
        ohAvg: oh.length ? Math.round(oh.reduce((t, a) => t + a.total, 0) / oh.length) : undefined,
        last,
      };
    });
  }, [data, students, level]);

  /** Van-e a témakörnek ezen a szinten kész (nem „Hamarosan”) altémája. */
  const topicReady = admissionTopics.map((t) => t.subtopics.some((s) => hasContent(s) && isForLevel(s.levels, level)));

  // Osztályszintű témakör-átlag (azokból, akik kitöltöttek valamit).
  const classTopic = admissionTopics.map((_, i) => {
    const vals = rows.map((r) => r.topics[i]).filter((v): v is number => v !== undefined);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined;
  });
  const weakest = classTopic
    .map((v, i) => ({ v, i }))
    .filter((x): x is { v: number; i: number } => x.v !== undefined && x.v < 70)
    .sort((a, b) => a.v - b.v)
    .slice(0, 3);

  /** Gyakorlás kiosztása egy gyenge témakörből: a gyengébb altémák közepes szintű kvízei, azoknak, akik ott 70% alatt vannak. */
  const assignWeak = (ti: number) => {
    if (!onAssign || !data) return;
    const topic = admissionTopics[ti];
    const weakStudents = rows.filter((r) => r.topics[ti] !== undefined && r.topics[ti]! < 70).map((r) => r.s.userId);
    const subs = topic.subtopics
      .filter((s) => hasContent(s) && isForLevel(s.levels, level))
      .map((s) => {
        const vals = weakStudents.flatMap((uid) => ([1, 2, 3] as const).map((lv) => data[uid]?.quizzes[quizKey(s.id, level, lv)]?.best)).filter((v): v is number => v !== undefined);
        return { s, avg: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : undefined };
      })
      .sort((a, b) => (a.avg ?? 101) - (b.avg ?? 101))
      .slice(0, 5);
    const items: AssignmentItem[] = subs.map(({ s }) => ({
      kind: 'admission-quiz',
      examType: level,
      subtopicId: s.id,
      level: 2,
      title: `${s.shortTitle ?? s.title} – közepes szint`,
      minPct: 80,
    }));
    onAssign({ items, studentIds: weakStudents, message: `Gyakoroljuk: ${topic.title.replace(/^\d+\.\s*/, '')}` });
  };

  if (students.length === 0) return <div className="p-6 text-sm text-slate-500">Ebben az osztályban még nincs diák.</div>;
  if (error) return <div className="p-6 text-sm text-rose-600">{error}</div>;
  if (!data)
    return (
      <div className="p-8 flex items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin" /> Felvételi eredmények betöltése…
      </div>
    );

  return (
    <div className="space-y-4 text-left">
      <div className="flex flex-wrap items-center gap-2">
        <GraduationCap className="w-5 h-5 text-purple-600" />
        <span className="text-sm font-black text-slate-800 dark:text-slate-100">Felvételi felkészülés</span>
        <div className="ml-auto flex flex-wrap gap-1.5">
          {ALL_EXAM_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setLevel(t)}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-xs font-bold',
                level === t ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 text-slate-600 hover:border-purple-300 dark:border-slate-700 dark:text-slate-300',
              )}
            >
              {EXAM_TYPE_LABEL[t]}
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
              <strong>{admissionTopics[w.i].title.replace(/^\d+\.\s*/, `${w.i + 1}. `)}</strong> ({w.v}%)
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
              <th className="px-2 py-2 font-black" title="Felvételi XP">XP</th>
              <th className="px-2 py-2 font-black" title="Teljesített szintek (≥80%)">Kész</th>
              {admissionTopics.map((t, i) => (
                <th
                  key={t.id}
                  className={cn('px-1 py-2 font-black w-10', !topicReady[i] && 'text-slate-300')}
                  title={topicReady[i] ? t.title : `${t.title} – ezen a szinten még nincs kész altéma (Hamarosan)`}
                >
                  {i + 1}.
                </th>
              ))}
              <th className="px-2 py-2 font-black" title="Próbafelvételi legjobb pontszáma">Próbafelv.</th>
              <th className="px-2 py-2 font-black" title="OH-feladatsorok próbaírásainak átlaga">OH átl.</th>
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
                  {r.topics.map((v, i) => (
                    <td key={i} className="px-0.5 py-1">
                      {topicReady[i] ? (
                        <div className={cn('rounded-md text-center py-1 font-bold', cellTone(v))} title={`${admissionTopics[i].title}: ${v ?? '–'}%`}>
                          {v ?? '–'}
                        </div>
                      ) : (
                        <div className="text-center py-1 text-slate-300" title={`${admissionTopics[i].title}: Hamarosan`}>
                          ·
                        </div>
                      )}
                    </td>
                  ))}
                  <td className="px-2 py-2 text-center font-bold">{r.mockBest !== undefined ? `${r.mockBest}/50` : '–'}</td>
                  <td className="px-2 py-2 text-center font-bold">{r.ohAvg !== undefined ? `${r.ohAvg}/50` : '–'}</td>
                  <td className="px-2 py-2 text-slate-500 whitespace-nowrap">{r.last ? new Date(r.last).toLocaleDateString('hu-HU') : '–'}</td>
                </tr>
                {open === r.s.userId && (
                  <tr className="bg-slate-50/60 dark:bg-slate-900/40">
                    <td colSpan={admissionTopics.length + 6} className="p-4">
                      <AdmissionProgressPanel quizzes={r.d.quizzes} attempts={r.d.attempts} compact />
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
            <tr className="border-t-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60">
              <td className="px-3 py-2 font-black text-slate-600">Osztályátlag</td>
              <td />
              <td />
              {classTopic.map((v, i) => (
                <td key={i} className="px-0.5 py-1">
                  <div className={cn('rounded-md text-center py-1 font-black', cellTone(v))}>{v ?? '–'}</div>
                </td>
              ))}
              <td colSpan={3} />
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500">
        A számok témakörönként a gyakorló kvízek kitöltött szintjeinek legjobb eredményei (átlag, %). Zöld: legalább 80%, sárga: 50–79%, piros: 50% alatt. Egy
        diák nevére kattintva megnyílik a részletes kép.
      </p>
    </div>
  );
}

export default ClassAdmissionView;
