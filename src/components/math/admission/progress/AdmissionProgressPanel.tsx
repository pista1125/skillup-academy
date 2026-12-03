import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardList, GraduationCap, History, ListChecks, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ALL_EXAM_TYPES, EXAM_TYPE_LABEL, hasContent, isForLevel, type ExamType } from '../types';
import { admissionTopics } from '../registry';
import type { ExamAttempt } from '../archive/examResults';
import { OH_EXAMS, ohCode, roundLabel } from '../archive/ohExams';
import { MOCK_EXAMS } from '../mock/registry';
import { mockKey } from '../mock/types';
import { completedLevels, computeAdmissionXp, parseQuizKey, quizKey, type QuizRecord } from './admissionProgress';
import { subtopicAvailable, subtopicLabel } from '../subtopicIndex';

const SoonPill = () => (
  <span className="text-[9.5px] font-black uppercase tracking-wide text-slate-400 border border-slate-200 dark:border-slate-700 rounded-full px-2 py-0.5">
    Hamarosan
  </span>
);

/**
 * A diák felvételis eredményei: összesítő, témakör/altéma × szint táblázat, próbaírások.
 * A diák saját profiljában és a tanár osztálynézetében is ez jelenik meg (az adatot a hívó adja).
 */
const tone = (p: number | undefined) =>
  p === undefined ? 'bg-slate-50 text-slate-300' : p >= 80 ? 'bg-emerald-500 text-white' : p >= 50 ? 'bg-amber-400 text-white' : 'bg-rose-400 text-white';

const examTypeOfKey = (k: string): ExamType | null => {
  if (k.startsWith('PF_')) return MOCK_EXAMS.find((e) => mockKey(e) === k)?.examType ?? null;
  const code = k.split('_')[0];
  return ALL_EXAM_TYPES.find((t) => ohCode(t) === code) ?? null;
};

export function attemptLabel(k: string): string {
  if (k.startsWith('PF_')) {
    const e = MOCK_EXAMS.find((x) => mockKey(x) === k);
    return e ? `${e.index}. próbafelvételi` : 'Próbafelvételi';
  }
  const [, y, r] = k.split('_');
  const e = OH_EXAMS.find((x) => x.year === Number(y) && x.round === Number(r));
  return e ? `OH ${e.year}, ${roundLabel(e.round).toLowerCase()}` : k;
}

export function AdmissionProgressPanel({
  quizzes,
  attempts,
  compact = false,
}: {
  quizzes: Record<string, QuizRecord>;
  attempts: ExamAttempt[];
  /** tanári lenyílóban: kisebb fejléc */
  compact?: boolean;
}) {
  // Alapértelmezett szint: ahol a legtöbb adat van.
  const counts = useMemo(() => {
    const c: Record<ExamType, number> = { '9-osztaly': 0, '6-osztaly': 0, '8-osztaly': 0 };
    for (const k of Object.keys(quizzes)) {
      const t = k.match(/__(9-osztaly|6-osztaly|8-osztaly)__/)?.[1] as ExamType | undefined;
      if (t) c[t]++;
    }
    for (const a of attempts) {
      const t = examTypeOfKey(a.examKey);
      if (t) c[t]++;
    }
    return c;
  }, [quizzes, attempts]);
  const [level, setLevel] = useState<ExamType>(() => [...ALL_EXAM_TYPES].sort((a, b) => counts[b] - counts[a])[0]);

  const xp = computeAdmissionXp(quizzes, attempts);
  const done = completedLevels(quizzes);
  const fills = Object.values(quizzes).reduce((s, r) => s + r.attempts, 0);
  const lastAt = [...Object.values(quizzes).map((r) => r.lastAt), ...attempts.map((a) => a.finishedAt)].sort().pop();
  const levelAttempts = attempts.filter((a) => examTypeOfKey(a.examKey) === level);

  // Minden témakör és altéma látszik (a szinten); a még tartalom nélküliek „Hamarosan” jelzéssel.
  const topics = admissionTopics
    .map((t, ti) => {
      const subs = t.subtopics.filter((s) => isForLevel(s.levels, level));
      const rows = subs.map((s) => ({
        s,
        soon: !hasContent(s),
        best: hasContent(s) ? ([1, 2, 3] as const).map((lv) => quizzes[quizKey(s.id, level, lv)]?.best) : [],
      }));
      const vals = rows.flatMap((r) => r.best.filter((b): b is number => b !== undefined));
      const ready = rows.filter((r) => !r.soon).length;
      return { t, n: ti + 1, rows, ready, avg: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : undefined, tried: vals.length };
    })
    .filter((x) => x.rows.length > 0);

  // Korábbi eredmények: a régi (azóta átdolgozás alatt álló vagy megszűnt) leckék kvízeiből, ezen a szinten.
  // Az XP-ben és a teljesített szintekben benne vannak, ezért itt is látszaniuk kell.
  const legacy = useMemo(() => {
    const m = new Map<string, (number | undefined)[]>();
    for (const [k, r] of Object.entries(quizzes)) {
      const p = parseQuizKey(k);
      if (!p || p.examType !== level || subtopicAvailable(p.subtopicId)) continue;
      const row = m.get(p.subtopicId) ?? [undefined, undefined, undefined];
      row[p.level - 1] = r.best;
      m.set(p.subtopicId, row);
    }
    return [...m.entries()].map(([id, best]) => ({ id, label: subtopicLabel(id), best })).sort((a, b) => a.label.localeCompare(b.label, 'hu', { numeric: true }));
  }, [quizzes, level]);

  const empty = Object.keys(quizzes).length === 0 && attempts.length === 0;

  return (
    <div className="space-y-5 text-left">
      <div className={cn('grid gap-3', compact ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-2 lg:grid-cols-4')}>
        {[
          { icon: <Award className="w-4 h-4 text-amber-500" />, label: 'Felvételi XP', value: xp },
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
          Még nincs felvételis eredmény. A Felvételi felkészítőben a gyakorló kvízek, a próbaírások és a próbafelvételik eredménye ide kerül.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {ALL_EXAM_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setLevel(t)}
                className={cn(
                  'rounded-xl border px-3 py-1.5 text-xs font-bold',
                  level === t ? 'bg-purple-600 border-purple-600 text-white' : 'border-slate-200 text-slate-600 hover:border-purple-300',
                )}
              >
                {EXAM_TYPE_LABEL[t]} {counts[t] > 0 && <span className="opacity-70">({counts[t]})</span>}
              </button>
            ))}
          </div>

          {/* Próbaírások */}
          <section>
            <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2 flex items-center gap-1.5">
              <Timer className="w-4 h-4" /> Próbaírások és próbafelvételik
            </div>
            {levelAttempts.length === 0 ? (
              <div className="text-sm text-slate-400">Ezen a szinten még nincs.</div>
            ) : (
              <div className="space-y-1.5">
                {levelAttempts.map((a) => (
                  <div key={a.id} className="flex items-center gap-3 text-sm">
                    <span className="w-44 shrink-0 text-slate-700 dark:text-slate-300 truncate">{attemptLabel(a.examKey)}</span>
                    <span className="w-24 shrink-0 text-xs text-slate-400">{new Date(a.finishedAt).toLocaleDateString('hu-HU')}</span>
                    <div className="flex-1 h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div className={cn('h-full', tone((a.total / 50) * 100))} style={{ width: `${(a.total / 50) * 100}%` }} />
                    </div>
                    <span className="w-14 text-right text-xs font-black text-slate-700 dark:text-slate-200">{a.total}/50</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Gyakorló kvízek témakörönként */}
          <section className="space-y-3">
            <div className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4" /> Gyakorló kvízek – legjobb eredmény szintenként (könnyű / közepes / nehéz)
            </div>
            {topics.map(({ t, n, rows, ready, avg, tried }) => (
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
                  {rows.map(({ s, soon, best }) => (
                    <div key={s.id} className="flex items-center gap-2 text-xs">
                      <span className={cn('flex-1 min-w-0 truncate', soon ? 'text-slate-400' : 'text-slate-600 dark:text-slate-300')}>
                        {n}.{t.subtopics.indexOf(s) + 1} {s.shortTitle ?? s.title}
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

          {legacy.length > 0 && (
            <details className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
              <summary className="cursor-pointer px-3 py-2 flex items-center gap-3 text-sm">
                <History className="w-4 h-4 text-slate-400" />
                <span className="font-bold text-slate-600 dark:text-slate-300 flex-1">Korábbi eredmények (régi tananyag)</span>
                <span className="text-[11px] text-slate-400">{legacy.length} altéma</span>
              </summary>
              <div className="px-3 pb-3 space-y-1">
                <p className="text-[11px] text-slate-500 mb-2">
                  Ezek a felkészítő régi, azóta átdolgozás alatt álló leckéinek kvízeiből származnak. Az XP-be és a teljesített szintekbe beszámítanak.
                </p>
                {legacy.map(({ id, label, best }) => (
                  <div key={id} className="flex items-center gap-2 text-xs">
                    <span className="flex-1 min-w-0 truncate text-slate-500">{label}</span>
                    {best.map((b, li) => (
                      <span key={li} className={cn('w-12 text-center rounded-md py-0.5 font-bold', tone(b))}>
                        {b !== undefined ? `${b}%` : '–'}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}
