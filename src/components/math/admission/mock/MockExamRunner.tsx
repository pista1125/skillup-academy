import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, Check, CheckCircle2, ClipboardCheck, PenLine, Play, Printer, Send, Timer, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EXAM_TYPE_LABEL } from '../types';
import { InlineMarkdown, LessonMarkdown } from '../lesson/LessonMarkdown';
import { newAttemptId, type ExamAttempt } from '../archive/examResults';
import { pctTone } from '../archive/ExamSession';
import { answerText, scoreAnswer } from './check';
import { TOPIC_NAMES, examMax, mockKey, taskMax, type MockExam, type MockItem, type MockTask } from './types';
import { PrintableExam, printExam } from './PrintableExam';

const MINUTES = 45;
type Phase = 'intro' | 'writing' | 'review' | 'result';

interface Session {
  key: string;
  phase: 'writing' | 'review';
  startedAt: string;
  submittedAt?: string;
  answers: Record<string, string>;
  self: Record<string, boolean[]>;
}
const SESSION_KEY = 'diakzona_admission_mock_session';
export const readMockSession = (): Session | null => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
};
const writeMockSession = (s: Session | null) => {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* privát mód */
  }
};

const fmt = (sec: number) => {
  const s = Math.max(0, Math.abs(Math.round(sec)));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const ik = (ti: number, it: MockItem) => `${ti}.${it.id}`;
const isSelf = (it: MockItem) => it.answer.kind === 'self';

/** Egy tétel pontja a beírt válasz / önjavítás alapján. */
function itemScore(ti: number, it: MockItem, answers: Record<string, string>, self: Record<string, boolean[]>) {
  if (it.answer.kind === 'self') {
    const ticks = self[ik(ti, it)] ?? [];
    return { points: it.answer.rubric.reduce((s, r, i) => s + (ticks[i] ? r.points : 0), 0), correct: false };
  }
  return scoreAnswer(it.answer, answers[ik(ti, it)], it.points);
}

export function taskScores(exam: MockExam, answers: Record<string, string>, self: Record<string, boolean[]>) {
  return exam.tasks.map((t, ti) => t.items.reduce((s, it) => s + itemScore(ti, it, answers, self).points, 0));
}

export function MockExamRunner({ exam, onExit, onSave }: { exam: MockExam; onExit: () => void; onSave: (a: ExamAttempt) => Promise<void> }) {
  const key = mockKey(exam);
  const resumed = useMemo(() => {
    const s = readMockSession();
    return s && s.key === key ? s : null;
  }, [key]);
  const [phase, setPhase] = useState<Phase>(resumed?.phase ?? 'intro');
  const [session, setSession] = useState<Session | null>(resumed);
  const [now, setNow] = useState(Date.now());
  const [timeUpAck, setTimeUpAck] = useState(false);
  const [saved, setSaved] = useState<ExamAttempt | null>(null);
  const [saving, setSaving] = useState(false);

  const update = (patch: Partial<Session>) =>
    setSession((s) => {
      if (!s) return s;
      const next = { ...s, ...patch };
      writeMockSession(next);
      return next;
    });

  useEffect(() => {
    if (phase !== 'writing') return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  const remaining = session ? MINUTES * 60 - (now - Date.parse(session.startedAt)) / 1000 : MINUTES * 60;
  const answers = session?.answers ?? {};
  const self = session?.self ?? {};
  const max = examMax(exam);
  const scores = taskScores(exam, answers, self);
  const total = scores.reduce((a, b) => a + b, 0);
  const title = `${exam.index}. próbafelvételi – ${EXAM_TYPE_LABEL[exam.examType]}`;

  const start = () => {
    const s: Session = { key, phase: 'writing', startedAt: new Date().toISOString(), answers: {}, self: {} };
    writeMockSession(s);
    setSession(s);
    setNow(Date.now());
    setPhase('writing');
  };
  const submit = () => {
    update({ phase: 'review', submittedAt: new Date().toISOString() });
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const finish = async () => {
    if (!session) return;
    const dur = session.submittedAt ? Math.round((Date.parse(session.submittedAt) - Date.parse(session.startedAt)) / 1000) : null;
    const a: ExamAttempt = {
      id: newAttemptId(),
      examKey: key,
      taskPoints: scores,
      taskMax: exam.tasks.map(taskMax),
      total,
      startedAt: session.startedAt,
      finishedAt: new Date().toISOString(),
      durationSec: dur,
      overtime: dur !== null && dur > MINUTES * 60,
    };
    setSaving(true);
    await onSave(a);
    setSaving(false);
    writeMockSession(null);
    setSaved(a);
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const abandon = () => {
    if ((phase === 'writing' || phase === 'review') && !window.confirm('Biztosan kilépsz? A megkezdett próbafelvételi elvész.')) return;
    if (phase !== 'result') writeMockSession(null);
    onExit();
  };

  return (
    <div className="space-y-4 text-left">
      <PrintableExam exam={exam} />
      <button onClick={abandon} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-purple-700">
        <ArrowLeft className="w-4 h-4" /> Vissza a próbafelvételikhez
      </button>

      {phase === 'intro' && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm max-w-3xl">
          <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Próbafelvételi</div>
          <h2 className="mt-1 text-xl md:text-2xl font-black text-slate-900">{title}</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3">
              <Timer className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                <strong>{MINUTES} perc, 10 feladat, {max} pont</strong> – pont mint a központi írásbelin. Zsebszámológépet ne használj!
              </span>
            </li>
            <li className="flex gap-3">
              <PenLine className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                A rövid válaszokat <strong>ide írd be</strong>, ezeket a gép javítja. Ahol a feladat azt kéri, hogy írd le a számolás menetét, ott{' '}
                <strong>papíron dolgozz</strong>: ezeket a beadás után a javítókulcs alapján te pontozod.
              </span>
            </li>
            <li className="flex gap-3">
              <Printer className="w-5 h-5 text-purple-600 shrink-0" />
              <span>Ha inkább papíron írnád meg az egészet, nyomtasd ki; utána a válaszokat itt beírva a gép kijavítja.</span>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={start} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <Play className="w-4 h-4" /> Indul az óra
            </button>
            <button onClick={printExam} className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:border-purple-300">
              <Printer className="w-4 h-4" /> Nyomtatható változat
            </button>
          </div>
        </section>
      )}

      {phase === 'writing' && session && (
        <>
          <div
            className={cn(
              'sticky top-0 z-20 rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3 shadow-md text-white',
              remaining <= 0 ? 'bg-rose-600' : remaining <= 300 ? 'bg-amber-600' : 'bg-slate-900',
            )}
          >
            <Timer className="w-5 h-5" />
            <span className="font-mono text-2xl font-black tabular-nums">{remaining >= 0 ? fmt(remaining) : `+${fmt(remaining)}`}</span>
            <span className="text-xs opacity-80">{remaining >= 0 ? 'van hátra' : 'időn túl'}</span>
            <span className="hidden md:inline text-sm font-bold opacity-90 ml-2">{title}</span>
            <button onClick={submit} className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-black hover:bg-purple-50">
              <Send className="w-4 h-4" /> Beadom
            </button>
          </div>
          {remaining <= 0 && !timeUpAck && (
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 flex flex-wrap items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span className="text-sm font-bold text-rose-900">Lejárt a {MINUTES} perc! A felvételin most le kellene tenni a tollat.</span>
              <button onClick={submit} className="ml-auto rounded-xl bg-rose-600 px-4 py-2 text-sm font-black text-white">
                Beadom
              </button>
              <button onClick={() => setTimeUpAck(true)} className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-bold text-rose-700">
                Még befejezem (időn túl)
              </button>
            </div>
          )}
          {exam.tasks.map((t, ti) => (
            <TaskCard key={ti} task={t} n={ti + 1}>
              {t.items.map((it) => (
                <ItemInput key={it.id} item={it} value={answers[ik(ti, it)] ?? ''} onChange={(v) => update({ answers: { ...answers, [ik(ti, it)]: v } })} />
              ))}
            </TaskCard>
          ))}
          <div className="flex justify-end">
            <button onClick={submit} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <Send className="w-4 h-4" /> Beadom
            </button>
          </div>
        </>
      )}

      {phase === 'review' && session && (
        <>
          <section className="sticky top-0 z-20 rounded-2xl bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center gap-3 shadow-md">
            <ClipboardCheck className="w-5 h-5" />
            <span className="text-sm font-bold">Javítás – a rövid válaszokat a gép kijavította; a „számolás menete” tételeket pontozd a kulcs alapján.</span>
            <span className="ml-auto text-xl font-black">
              {total} <span className="text-sm opacity-70">/ {max}</span>
            </span>
            <button onClick={finish} disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-black hover:bg-purple-50">
              <CheckCircle2 className="w-4 h-4" /> {saving ? 'Mentés…' : 'Eredmény mentése'}
            </button>
          </section>
          {exam.tasks.map((t, ti) => (
            <TaskCard key={ti} task={t} n={ti + 1} score={scores[ti]}>
              {t.items.map((it) => (
                <ItemReview
                  key={it.id}
                  item={it}
                  value={answers[ik(ti, it)]}
                  ticks={self[ik(ti, it)] ?? []}
                  onTick={(i, v) => {
                    const cur = [...(self[ik(ti, it)] ?? [])];
                    cur[i] = v;
                    update({ self: { ...self, [ik(ti, it)]: cur } });
                  }}
                  scored={itemScore(ti, it, answers, self).points}
                />
              ))}
            </TaskCard>
          ))}
        </>
      )}

      {phase === 'result' && saved && <MockResult exam={exam} attempt={saved} title={title} onBack={onExit} />}
    </div>
  );
}

function TaskCard({ task, n, score, children }: { task: MockTask; n: number; score?: number; children: React.ReactNode }) {
  const m = taskMax(task);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex items-center gap-3">
        <span className="w-8 h-8 rounded-xl bg-purple-600 text-white font-black flex items-center justify-center">{n}.</span>
        <span className="text-[11px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{task.badge}</span>
        <span className="ml-auto text-xs font-black text-slate-500">
          {score !== undefined ? (
            <span className={cn('px-2 py-0.5 rounded-full text-white', pctTone(score / m))}>
              {score} / {m} pont
            </span>
          ) : (
            `${m} pont`
          )}
        </span>
      </div>
      <div className="p-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="space-y-4 min-w-0">
          <LessonMarkdown>{task.intro}</LessonMarkdown>
          <div className="space-y-3">{children}</div>
        </div>
        {task.figure && <div className="justify-self-center max-w-[480px] w-full lg:w-[360px]">{task.figure}</div>}
      </div>
    </section>
  );
}

function ItemHead({ item }: { item: MockItem }) {
  return (
    <div className="flex gap-2 text-[15px] text-slate-700">
      <span className="font-black text-purple-700 shrink-0">{item.id})</span>
      {item.prompt && (
        <div className="min-w-0">
          <InlineMarkdown>{item.prompt}</InlineMarkdown>
        </div>
      )}
      <span className="ml-auto shrink-0 text-[11px] font-bold text-slate-400">{item.points} p</span>
    </div>
  );
}

function ItemInput({ item, value, onChange }: { item: MockItem; value: string; onChange: (v: string) => void }) {
  const a = item.answer;
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 space-y-2">
      <ItemHead item={item} />
      {a.kind === 'choice' ? (
        <div className="flex flex-wrap gap-2 pl-6">
          {a.options.map((o, i) => (
            <button
              key={i}
              onClick={() => onChange(value === String(i) ? '' : String(i))}
              className={cn(
                'rounded-xl border px-3 py-1.5 text-sm font-bold transition',
                value === String(i) ? 'bg-purple-600 border-purple-600 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-purple-300',
              )}
            >
              <InlineMarkdown>{o}</InlineMarkdown>
            </button>
          ))}
        </div>
      ) : a.kind === 'self' ? (
        <div className="pl-6 text-sm text-slate-500 flex items-center gap-2">
          <PenLine className="w-4 h-4 text-purple-500" /> Papíron dolgozz, írd le a számolás menetét! Beadás után a javítókulcs alapján pontozod.
        </div>
      ) : (
        <label className="pl-6 flex flex-wrap items-center gap-2 text-sm">
          {item.prefix && <span className="font-bold text-slate-700">{item.prefix}</span>}
          <input
            value={value}
            onChange={(e) => onChange(e.currentTarget.value)}
            inputMode={a.kind === 'number' ? 'decimal' : 'text'}
            placeholder={a.kind === 'set' ? (a.values.every((v) => typeof v === 'number') ? 'pl. 12; 15; 21' : 'pl. ABC, BCA') : a.kind === 'point' ? '(x; y)' : '…'}
            className={cn(
              'rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-300',
              a.kind === 'set' ? 'w-full sm:w-96' : 'w-40',
            )}
          />
          {item.suffix && <span className="font-bold text-slate-700">{item.suffix}</span>}
          {a.kind === 'set' && <span className="w-full text-[11px] text-slate-400">Az elemeket vesszővel vagy pontosvesszővel válaszd el. Vigyázz: hibás elemért pontlevonás jár!</span>}
        </label>
      )}
    </div>
  );
}

function ItemReview({
  item,
  value,
  ticks,
  onTick,
  scored,
}: {
  item: MockItem;
  value: string | undefined;
  ticks: boolean[];
  onTick: (i: number, v: boolean) => void;
  scored: number;
}) {
  const a = item.answer;
  const full = scored === item.points;
  return (
    <div className={cn('rounded-xl border p-3 space-y-2', isSelf(item) ? 'border-purple-200 bg-purple-50/40' : full ? 'border-emerald-200 bg-emerald-50/50' : 'border-rose-200 bg-rose-50/40')}>
      <ItemHead item={item} />
      {a.kind === 'self' ? (
        <div className="pl-6 space-y-3">
          <div className="rounded-lg bg-white border border-purple-100 p-3">
            <div className="text-[11px] font-black uppercase tracking-widest text-purple-600 mb-1">Mintamegoldás</div>
            <LessonMarkdown className="text-sm">{a.solution}</LessonMarkdown>
          </div>
          <div>
            <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-1">Javítókulcs – pipáld ki, ami a megoldásodban szerepel</div>
            {a.rubric.map((r, i) => (
              <label key={i} className="flex items-start gap-2 py-1 text-sm cursor-pointer">
                <input type="checkbox" checked={!!ticks[i]} onChange={(e) => onTick(i, e.currentTarget.checked)} className="mt-1 accent-purple-600" />
                <span className="flex-1">
                  <InlineMarkdown>{r.text}</InlineMarkdown>
                </span>
                <span className="text-xs font-bold text-slate-500">{r.points} p</span>
              </label>
            ))}
          </div>
          <div className="text-xs font-bold text-purple-700">
            Erre a tételre: {scored} / {item.points} pont
          </div>
        </div>
      ) : (
        <div className="pl-6 text-sm space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {full ? <Check className="w-4 h-4 text-emerald-600" /> : <X className="w-4 h-4 text-rose-600" />}
            <span className="text-slate-500">A válaszod:</span>
            <strong className="text-slate-800">
              {value === undefined || value.trim() === '' ? '–' : a.kind === 'choice' ? <InlineMarkdown>{a.options[Number(value)] ?? '–'}</InlineMarkdown> : value}
            </strong>
            <span className="ml-auto text-xs font-bold text-slate-500">
              {scored} / {item.points} p
            </span>
          </div>
          {!full && (
            <div className="text-slate-600">
              Helyes válasz:{' '}
              <strong className="text-emerald-700">
                <InlineMarkdown>{`${item.prefix ?? ''} ${answerText(a)} ${item.suffix ?? ''}`.trim()}</InlineMarkdown>
              </strong>
            </div>
          )}
          {item.explain && (
            <div className="text-slate-600 text-[13px]">
              <InlineMarkdown>{item.explain}</InlineMarkdown>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Eredmény: összpont, feladatonként, témakörönként. */
export function MockResult({ exam, attempt, title, onBack }: { exam: MockExam; attempt: ExamAttempt; title: string; onBack?: () => void }) {
  const pts = attempt.taskPoints ?? [];
  const maxs = exam.tasks.map(taskMax);
  const byTopic = new Map<number, { got: number; max: number }>();
  exam.tasks.forEach((t, i) => {
    const cur = byTopic.get(t.topic) ?? { got: 0, max: 0 };
    byTopic.set(t.topic, { got: cur.got + (pts[i] ?? 0), max: cur.max + maxs[i] });
  });
  const topics = [...byTopic.entries()].sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max);
  const max = examMax(exam);
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-6 max-w-3xl">
      <div>
        <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Eredmény</div>
        <h2 className="mt-1 text-xl font-black text-slate-900">{title}</h2>
      </div>
      <div className="flex flex-wrap items-end gap-6">
        <div className="text-5xl font-black text-slate-900">
          {attempt.total}
          <span className="text-xl text-slate-400"> / {max}</span>
        </div>
        {attempt.durationSec !== null && (
          <div className="text-sm text-slate-600">
            Megírási idő: <strong>{fmt(attempt.durationSec)}</strong>
            {attempt.overtime && <span className="ml-1 font-bold text-rose-600">(időn túl)</span>}
          </div>
        )}
      </div>
      <div className="flex items-end gap-1.5 h-32">
        {maxs.map((m, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1" title={`${i + 1}. feladat – ${exam.tasks[i].badge}: ${pts[i]} / ${m}`}>
            <span className="text-[10px] font-bold text-slate-600">
              {pts[i]}/{m}
            </span>
            <div className="w-full rounded-t bg-slate-100 relative" style={{ height: 80 }}>
              <div className={cn('absolute bottom-0 inset-x-0 rounded-t', pctTone((pts[i] ?? 0) / m))} style={{ height: `${Math.max(4, ((pts[i] ?? 0) / m) * 80)}px` }} />
            </div>
            <span className="text-[10px] text-slate-500">{i + 1}.</span>
          </div>
        ))}
      </div>
      <div>
        <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Témakörönként (a leggyengébb elöl)</div>
        <div className="space-y-1.5">
          {topics.map(([tp, v]) => (
            <div key={tp} className="flex items-center gap-3 text-sm">
              <span className="w-64 shrink-0 text-slate-700">
                {tp}. {TOPIC_NAMES[tp]}
              </span>
              <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
                <div className={cn('h-full', pctTone(v.got / v.max))} style={{ width: `${(v.got / v.max) * 100}%` }} />
              </div>
              <span className="w-14 text-right text-xs font-bold text-slate-600">
                {v.got}/{v.max}
              </span>
            </div>
          ))}
        </div>
      </div>
      {onBack && (
        <button onClick={onBack} className="rounded-xl bg-purple-600 hover:bg-purple-700 px-4 py-2 text-sm font-black text-white">
          Vissza a próbafelvételikhez
        </button>
      )}
    </section>
  );
}
