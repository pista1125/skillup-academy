import { useMemo, useState } from 'react';
import { ClipboardList, Cloud, Play, RotateCcw, Timer, TrendingUp, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EXAM_TYPE_LABEL, type ExamType } from '../types';
import { useExamAttempts, type ExamAttempt } from '../archive/examResults';
import { pctTone } from '../archive/ExamSession';
import { mockExamsFor } from './registry';
import { MockExamRunner, MockResult, readMockSession } from './MockExamRunner';
import { TOPIC_NAMES, examMax, mockKey, taskMax, type MockExam } from './types';

/** „Próbafelvételi” menüpont: saját feladatsorok listája, eredmények, témakörönkénti összesítés. */
export function MockExams({ examType }: { examType: ExamType }) {
  const exams = mockExamsFor(examType);
  const { attempts: all, addAttempt, signedIn, synced } = useExamAttempts();
  const [running, setRunning] = useState<MockExam | null>(null);
  const [viewing, setViewing] = useState<{ exam: MockExam; attempt: ExamAttempt } | null>(null);

  const keys = new Set(exams.map(mockKey));
  const attempts = useMemo(() => all.filter((a) => keys.has(a.examKey)), [all, exams]); // eslint-disable-line react-hooks/exhaustive-deps
  const examOf = (a: ExamAttempt) => exams.find((e) => mockKey(e) === a.examKey);
  const pending = useMemo(() => {
    const s = readMockSession();
    return s ? exams.find((e) => mockKey(e) === s.key) : undefined;
  }, [exams, running]); // eslint-disable-line react-hooks/exhaustive-deps

  // Témakörönkénti összesítés az összes próbafelvételiből.
  const topicStats = useMemo(() => {
    const m = new Map<number, { got: number; max: number }>();
    for (const a of attempts) {
      const e = examOf(a);
      if (!e || !a.taskPoints) continue;
      e.tasks.forEach((t, i) => {
        const cur = m.get(t.topic) ?? { got: 0, max: 0 };
        m.set(t.topic, { got: cur.got + a.taskPoints![i], max: cur.max + taskMax(t) });
      });
    }
    return [...m.entries()].sort((x, y) => x[1].got / x[1].max - y[1].got / y[1].max);
  }, [attempts]); // eslint-disable-line react-hooks/exhaustive-deps

  if (running) return <MockExamRunner key={running.id} exam={running} onExit={() => setRunning(null)} onSave={addAttempt} />;

  return (
    <div className="space-y-6 text-left">
      <section className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-sky-800 text-white p-6 md:p-8 shadow-lg">
        <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-emerald-100">
          <ClipboardList className="w-4 h-4" /> Próbafelvételi • {EXAM_TYPE_LABEL[examType]}
        </div>
        <h2 className="mt-1 text-xl md:text-2xl font-black">Írj próbafelvételit – a gép kijavítja!</h2>
        <p className="mt-2 text-sm text-emerald-50 max-w-3xl">
          Saját feladatsorok pontosan olyan felépítésben, mint a központi írásbeli: 10 feladat, 50 pont, 45 perc. A rövid válaszokat azonnal kijavítjuk, a
          levezetéseket a javítókulcs alapján te pontozod. Az eredményből látod, melyik témakört kell még gyakorolnod.
        </p>
      </section>

      {pending && (
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 flex flex-wrap items-center gap-3">
          <Timer className="w-5 h-5 text-amber-600" />
          <span className="text-sm font-bold text-amber-900">Félbehagyott próbafelvételid van: {pending.index}. próbafelvételi.</span>
          <button onClick={() => setRunning(pending)} className="ml-auto rounded-xl bg-amber-600 px-4 py-2 text-sm font-black text-white">
            Folytatom
          </button>
        </div>
      )}

      {viewing && (
        <div className="relative">
          <button onClick={() => setViewing(null)} className="absolute right-3 top-3 z-10 rounded-full p-1.5 bg-slate-100 hover:bg-slate-200" aria-label="Bezárás">
            <X className="w-4 h-4" />
          </button>
          <MockResult exam={viewing.exam} attempt={viewing.attempt} title={`${viewing.exam.index}. próbafelvételi`} />
        </div>
      )}

      {exams.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Ehhez a szinthez a próbafelvételik hamarosan elkészülnek. Addig a „Felvételi feladatsorok” menüpontban a korábbi évek hivatalos feladatsorait
          írhatod meg.
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {exams.map((e) => {
            const mine = attempts.filter((a) => a.examKey === mockKey(e));
            const best = mine.length ? Math.max(...mine.map((a) => a.total)) : null;
            const topics = [...new Set(e.tasks.map((t) => t.topic))].length;
            return (
              <section key={e.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-slate-900">{e.index}. próbafelvételi</h3>
                  {best !== null && (
                    <span className={cn('text-[11px] font-black px-2 py-0.5 rounded-full text-white', pctTone(best / examMax(e)))}>
                      {best} / {examMax(e)}
                      {mine.length > 1 && ` (${mine.length}×)`}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500">
                  10 feladat • {examMax(e)} pont • 45 perc • {topics} témakör
                </div>
                <div className="flex flex-wrap gap-1">
                  {e.tasks.map((t, i) => (
                    <span key={i} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                      {i + 1}. {t.badge}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setViewing(null);
                    setRunning(e);
                  }}
                  className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3 py-2.5 text-sm font-black text-white"
                >
                  {best !== null ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {best !== null ? 'Újra megírom' : 'Megírom'}
                </button>
              </section>
            );
          })}
        </div>
      )}

      {attempts.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> Az eredményeid
            </span>
            <span className="ml-auto text-[11px] text-slate-400 flex items-center gap-1">
              <Cloud className="w-3.5 h-3.5" />
              {signedIn ? (synced ? 'A fiókodba mentve' : 'Szinkronizálás…') : 'Csak ezen az eszközön – lépj be, hogy megmaradjon'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {attempts.map((a) => {
              const e = examOf(a);
              if (!e) return null;
              return (
                <button
                  key={a.id}
                  onClick={() => setViewing({ exam: e, attempt: a })}
                  className="rounded-xl border border-slate-200 hover:border-emerald-300 px-3 py-2 text-xs text-left"
                >
                  <div className="font-bold text-slate-800">{e.index}. próbafelvételi</div>
                  <div className="text-slate-500">
                    {new Date(a.finishedAt).toLocaleDateString('hu-HU')} • <strong>{a.total}</strong> / {examMax(e)} pont
                  </div>
                </button>
              );
            })}
          </div>
          {topicStats.length > 0 && (
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Témakörönként, az összes próbafelvételid alapján</div>
              <div className="space-y-1.5">
                {topicStats.map(([tp, v]) => (
                  <div key={tp} className="flex items-center gap-3 text-sm">
                    <span className="w-64 shrink-0 text-slate-700">
                      {tp}. {TOPIC_NAMES[tp]}
                    </span>
                    <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div className={cn('h-full', pctTone(v.got / v.max))} style={{ width: `${(v.got / v.max) * 100}%` }} />
                    </div>
                    <span className="w-16 text-right text-xs font-bold text-slate-600">{Math.round((v.got / v.max) * 100)}%</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
