import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, Ban, Check, CheckCircle2, ClipboardCheck, PenLine, Play, Printer, Send, Timer, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LessonMarkdown } from '../../admission/lesson/LessonMarkdown';
import { parseNumber } from '../../admission/mock/check';
import { ItemHead, ItemInput, ItemReview } from '../../admission/mock/MockExamRunner';
import { printExam } from '../../admission/mock/PrintableExam';
import { pctTone } from '../archive/GradExamSession';
import { PART1_MAX, PART1_MINUTES, EXAM_RULES } from '../archive/ohExams';
import { newAttemptId, type AttemptMode, type GradExamAttempt } from '../archive/examResults';
import { GradMockResult } from './GradMockResult';
import { GradPrintable } from './GradPrintable';
import { choiceTasks, defaultExcluded, readMockSession, scoreMock, stagesOf, writeMockSession, type MockSession } from './session';
import { gradItemKey, gradMockKey, gradMockMax, gradMockParts, gradMockTitle, gradTaskMax, type FinalResult, type GradMockExam, type GradMockItem, type GradMockTask } from './types';

const fmt = (sec: number) => {
  const s = Math.max(0, Math.abs(Math.round(sec)));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h > 0 ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(s % 60).padStart(2, '0')}`;
};

/** Egy próbaérettségi végigírása: tudnivalók → írás (középszinten két szakasz) → javítás → eredmény. */
export function GradMockRunner({
  exam,
  onExit,
  onSave,
  onOpenSubtopic,
}: {
  exam: GradMockExam;
  onExit: () => void;
  onSave: (a: GradExamAttempt) => Promise<void>;
  onOpenSubtopic: (id: string) => void;
}) {
  const key = gradMockKey(exam);
  const [session, setSession] = useState<MockSession | null>(() => readMockSession(key));
  const [now, setNow] = useState(Date.now());
  const [timeUpAck, setTimeUpAck] = useState(false);
  const [saved, setSaved] = useState<GradExamAttempt | null>(null);
  const [saving, setSaving] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const mode: AttemptMode = session?.mode ?? 'full';
  const stages = useMemo(() => stagesOf(exam, mode), [exam, mode]);
  const parts = gradMockParts(exam);
  const choice = choiceTasks(exam);
  const phase = saved ? 'result' : session?.phase ?? 'intro';
  const stage = stages[session?.stage ?? 0];
  const title = gradMockTitle(exam);

  const update = (patch: Partial<MockSession>) =>
    setSession((s) => {
      if (!s) return s;
      const next = { ...s, ...patch };
      writeMockSession(key, next);
      return next;
    });

  const ticking = phase === 'writing' && !!session?.timed;
  useEffect(() => {
    if (!ticking) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [ticking]);

  // Szakaszváltáskor a lap tetejéről induljon.
  useEffect(() => {
    topRef.current?.scrollIntoView({ block: 'start' });
  }, [phase, session?.stage]);

  const start = (m: AttemptMode, timed: boolean) => {
    const t = new Date().toISOString();
    const s: MockSession = {
      mode: m,
      timed,
      phase: 'writing',
      stage: 0,
      startedAt: t,
      stageStartedAt: t,
      spentSec: 0,
      overtime: false,
      answers: {},
      finals: {},
      self: {},
      excluded: null,
    };
    writeMockSession(key, s);
    setNow(Date.now());
    setSession(s);
  };

  const elapsed = session ? (now - Date.parse(session.stageStartedAt)) / 1000 : 0;
  const remaining = stage.minutes * 60 - elapsed;
  const isLast = (session?.stage ?? 0) === stages.length - 1;

  const submitStage = () => {
    if (!session) return;
    const spent = (Date.now() - Date.parse(session.stageStartedAt)) / 1000;
    const closed = { spentSec: session.spentSec + spent, overtime: session.overtime || (session.timed && spent > stage.minutes * 60) };
    setTimeUpAck(false);
    if (!isLast) {
      if (session.timed) update({ ...closed, phase: 'break' });
      else update({ stage: session.stage + 1 });
      return;
    }
    update({ ...closed, phase: 'review', excluded: mode === 'part1' ? null : session.excluded ?? defaultExcluded(exam, session) });
  };
  const nextStage = () => {
    if (!session) return;
    setNow(Date.now());
    update({ phase: 'writing', stage: session.stage + 1, stageStartedAt: new Date().toISOString() });
  };

  const score = session ? scoreMock(exam, mode, session) : null;
  const max = gradMockMax(exam, mode);

  const finish = async () => {
    if (!session || !score) return;
    const a: GradExamAttempt = {
      id: newAttemptId(),
      examKey: key,
      mode,
      taskPoints: score.taskPoints,
      taskMax: exam.tasks.map(gradTaskMax),
      itemPoints: score.itemPoints,
      total: score.total,
      max,
      startedAt: session.timed ? session.startedAt : null,
      finishedAt: new Date().toISOString(),
      durationSec: session.timed ? Math.round(session.spentSec) : null,
      overtime: session.overtime,
    };
    setSaving(true);
    await onSave(a);
    setSaving(false);
    writeMockSession(key, null);
    setSession(null);
    setSaved(a);
  };

  const setAnswer = (k: string, v: string) => session && update({ answers: { ...session.answers, [k]: v } });
  const setFinal = (k: string, v: string) => session && update({ finals: { ...session.finals, [k]: v } });
  const toggleExcluded = (n: number) => session && update({ excluded: session.excluded === n && phase === 'writing' ? null : n });

  /** A szakasz feladatai részenként (cím + a választható résznél a szabály). */
  const renderParts = (tasks: number[], render: (n: number) => ReactNode) =>
    parts
      .filter((p) => p.tasks.some((n) => tasks.includes(n)))
      .map((p) => (
        <div key={p.id} className="space-y-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2">
            <h3 className="text-lg font-black text-slate-900">{p.label}</h3>
            {p.tasks.length > p.required && (
              <span className="text-sm text-slate-600">
                {p.tasks[0] === 5 ? 'Az' : 'A'} {p.tasks[0]}–{p.tasks[p.tasks.length - 1]}. feladatok közül {p.required === 2 ? 'kettőt' : 'négyet'} kell megoldanod. Jelöld meg azt az egyet, amelyiket nem választod!
              </span>
            )}
          </div>
          {p.tasks.map(render)}
        </div>
      ));

  return (
    <div ref={topRef} className="space-y-4 text-left">
      <GradPrintable exam={exam} />
      <button onClick={onExit} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-purple-700">
        <ArrowLeft className="w-4 h-4" /> Vissza a próbaérettségikhez
      </button>

      {phase === 'intro' && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm max-w-3xl">
          <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Próbaérettségi</div>
          <h2 className="mt-1 text-xl md:text-2xl font-black text-slate-900">{title}</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3">
              <Timer className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                <strong>
                  {EXAM_RULES[exam.level].minutes} perc, {EXAM_RULES[exam.level].maxPoints} pont
                </strong>
                , mint a valódi vizsgán.{' '}
                {exam.level === 'kozep'
                  ? `Az I. feladatlapra ${PART1_MINUTES}, a II. feladatlapra ${EXAM_RULES.kozep.minutes - PART1_MINUTES} perced van; a kettő között szünetet tarthatsz.`
                  : 'Az időt szabadon oszthatod be a két rész között.'}{' '}
                Az óra akkor is jár, ha közben bezárod az oldalt.
              </span>
            </li>
            <li className="flex gap-3">
              <PenLine className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                A rövid válaszokat <strong>ide írd be</strong>, ezeket a gép javítja. A hosszabb feladatokat <strong>papíron dolgozd ki</strong>, ide csak a végeredményt írd:
                a beadás után látod, jó-e, és a részpontos javítókulccsal te pontozod a megoldásodat.
              </span>
            </li>
            <li className="flex gap-3">
              <Check className="w-5 h-5 text-purple-600 shrink-0" />
              <span>Használhatsz függvénytáblázatot, szöveg tárolására nem alkalmas zsebszámológépet, körzőt, vonalzót és szögmérőt.</span>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={() => start('full', true)} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <Play className="w-4 h-4" /> Teljes feladatsor ({EXAM_RULES[exam.level].minutes} perc)
            </button>
            {exam.level === 'kozep' && (
              <button
                onClick={() => start('part1', true)}
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-purple-200 hover:border-purple-400 px-5 py-3 text-sm font-black text-purple-700"
              >
                <Play className="w-4 h-4" /> Csak az I. rész ({PART1_MINUTES} perc, {PART1_MAX} pont)
              </button>
            )}
            <button onClick={printExam} className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:border-purple-300">
              <Printer className="w-4 h-4" /> Nyomtatható változat
            </button>
          </div>
          <button onClick={() => start('full', false)} className="mt-3 text-sm font-bold text-slate-500 hover:text-purple-700 underline underline-offset-2">
            Már megírtam papíron – idő nélkül beírom a válaszaimat
          </button>
        </section>
      )}

      {phase === 'writing' && session && (
        <>
          <div
            className={cn(
              'sticky top-0 z-20 rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3 shadow-md text-white',
              !session.timed ? 'bg-slate-900' : remaining <= 0 ? 'bg-rose-600' : remaining <= 600 ? 'bg-amber-600' : 'bg-slate-900',
            )}
          >
            {session.timed ? (
              <>
                <Timer className="w-5 h-5" />
                <span className="font-mono text-2xl font-black tabular-nums">{remaining >= 0 ? fmt(remaining) : `+${fmt(remaining)}`}</span>
                <span className="text-xs opacity-80">{remaining >= 0 ? 'van hátra' : 'időn túl'}</span>
              </>
            ) : (
              <PenLine className="w-5 h-5" />
            )}
            <span className="hidden md:inline text-sm font-bold opacity-90 ml-2">
              {title}
              {exam.level === 'kozep' && ` · ${stage.title}`}
            </span>
            <button onClick={submitStage} className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-black hover:bg-purple-50">
              <Send className="w-4 h-4" /> {isLast ? 'Beadom' : 'Beadom az I. feladatlapot'}
            </button>
          </div>
          {session.timed && remaining <= 0 && !timeUpAck && (
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 flex flex-wrap items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span className="text-sm font-bold text-rose-900">Lejárt a {stage.minutes} perc! Az érettségin most le kellene tenni a tollat.</span>
              <button onClick={submitStage} className="ml-auto rounded-xl bg-rose-600 px-4 py-2 text-sm font-black text-white">
                Beadom
              </button>
              <button onClick={() => setTimeUpAck(true)} className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-bold text-rose-700">
                Még befejezem (időn túl)
              </button>
            </div>
          )}
          {renderParts(stage.tasks, (n) => (
            <TaskCard key={n} task={exam.tasks[n - 1]} n={n} excluded={session.excluded === n} onToggle={choice.includes(n) ? () => toggleExcluded(n) : undefined}>
              {exam.tasks[n - 1].items.map((it) => {
                const k = gradItemKey(n, it);
                return it.answer.kind === 'self' ? (
                  <SelfInput key={k} item={it} k={k} finals={session.finals} onChange={setFinal} />
                ) : (
                  <ItemInput key={k} item={it} value={session.answers[k] ?? ''} onChange={(v) => setAnswer(k, v)} />
                );
              })}
            </TaskCard>
          ))}
          <div className="flex justify-end">
            <button onClick={submitStage} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <Send className="w-4 h-4" /> {isLast ? 'Beadom' : 'Beadom az I. feladatlapot'}
            </button>
          </div>
        </>
      )}

      {phase === 'break' && session && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm max-w-3xl space-y-4">
          <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Szünet</div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900">Az I. feladatlapot beadtad.</h2>
          <p className="text-sm text-slate-700">
            Megírási idő: <strong>{fmt(session.spentSec)}</strong>. Most már nem módosíthatod, ahogy a vizsgán sem. A II. feladatlapra{' '}
            <strong>{stages[session.stage + 1].minutes} perced</strong> lesz; akkor indítsd el, ha készen állsz. Később is folytathatod.
          </p>
          <button onClick={nextStage} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
            Indul a II. feladatlap <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {phase === 'review' && session && score && (
        <>
          <section className="sticky top-0 z-20 rounded-2xl bg-slate-900 text-white px-4 py-3 flex flex-wrap items-center gap-3 shadow-md">
            <ClipboardCheck className="w-5 h-5" />
            <span className="text-sm font-bold flex-1 min-w-[220px]">
              Javítás: a rövid válaszokat a gép kijavította. A kidolgozott feladatoknál pipáld ki a kulcs azon lépéseit, amelyek a megoldásodban szerepelnek!
            </span>
            <span className="text-xl font-black">
              {score.total} <span className="text-sm opacity-70">/ {max}</span>
            </span>
            <button onClick={finish} disabled={saving} className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-black hover:bg-purple-50">
              <CheckCircle2 className="w-4 h-4" /> {saving ? 'Mentés…' : 'Eredmény mentése'}
            </button>
          </section>
          {renderParts(
            stages.flatMap((s) => s.tasks),
            (n) => {
              const off = session.excluded === n;
              return (
                <TaskCard key={n} task={exam.tasks[n - 1]} n={n} score={score.taskPoints[n - 1] ?? undefined} excluded={off} onToggle={choice.includes(n) && !off ? () => toggleExcluded(n) : undefined}>
                  {!off &&
                    exam.tasks[n - 1].items.map((it) => {
                      const k = gradItemKey(n, it);
                      const ticks = session.self[k] ?? [];
                      return (
                        <div key={k} className="space-y-2">
                          {it.finals && <FinalsCheck item={it} k={k} finals={session.finals} />}
                          <ItemReview
                            item={it}
                            value={session.answers[k]}
                            ticks={ticks}
                            onTick={(i, v) => {
                              const cur = it.answer.kind === 'self' ? it.answer.rubric.map((_, j) => !!ticks[j]) : [];
                              cur[i] = v;
                              update({ self: { ...session.self, [k]: cur } });
                            }}
                            scored={score.itemPoints[k] ?? 0}
                          />
                          {it.solutionFigure && <div className="max-w-[400px] mx-auto">{it.solutionFigure}</div>}
                        </div>
                      );
                    })}
                </TaskCard>
              );
            },
          )}
          <div className="flex justify-end">
            <button onClick={finish} disabled={saving} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <CheckCircle2 className="w-4 h-4" /> {saving ? 'Mentés…' : 'Eredmény mentése'}
            </button>
          </div>
        </>
      )}

      {phase === 'result' && saved && <GradMockResult exam={exam} attempt={saved} onOpenSubtopic={onOpenSubtopic} />}
    </div>
  );
}

function TaskCard({
  task,
  n,
  score,
  excluded,
  onToggle,
  children,
}: {
  task: GradMockTask;
  n: number;
  score?: number;
  excluded?: boolean;
  /** csak a választható feladatoknál */
  onToggle?: () => void;
  children: ReactNode;
}) {
  const m = gradTaskMax(task);
  return (
    <section className={cn('rounded-2xl border bg-white shadow-sm overflow-hidden', excluded ? 'border-dashed border-slate-300' : 'border-slate-200')}>
      <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center gap-3">
        <span className={cn('min-w-8 h-8 px-1.5 rounded-xl text-white font-black flex items-center justify-center', excluded ? 'bg-slate-400' : 'bg-purple-600')}>{n}.</span>
        <span className="text-[11px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{task.badge}</span>
        {excluded && <span className="text-xs font-bold text-slate-500">Nem választott feladat – nem értékeljük</span>}
        <span className="ml-auto flex items-center gap-3 text-xs font-black text-slate-500">
          {onToggle && (
            <button
              onClick={onToggle}
              aria-pressed={!!excluded}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:border-rose-300 px-2 py-1 text-[11px] font-bold text-slate-600"
            >
              <Ban className="w-3.5 h-3.5" /> {excluded ? 'Mégis ezt választom' : 'Ezt nem választom'}
            </button>
          )}
          {score !== undefined ? (
            <span className={cn('px-2 py-0.5 rounded-full text-white', pctTone(score / m))}>
              {score} / {m} pont
            </span>
          ) : (
            `${m} pont`
          )}
        </span>
      </div>
      <div className={cn('p-5 grid gap-5', task.figure && 'lg:grid-cols-[minmax(0,1fr)_320px]', excluded && 'opacity-50')}>
        <div className="space-y-4 min-w-0">
          <LessonMarkdown>{task.intro}</LessonMarkdown>
          <div className="space-y-3">{children}</div>
        </div>
        {task.figure && <div className="justify-self-center max-w-[360px] w-full order-first lg:order-none">{task.figure}</div>}
      </div>
    </section>
  );
}

/** Kidolgozandó tétel íráskor: papíron dolgozik, ide csak a végeredmény kerül. */
function SelfInput({ item, k, finals, onChange }: { item: GradMockItem; k: string; finals: Record<string, string>; onChange: (key: string, v: string) => void }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-3 space-y-2">
      <ItemHead item={item} />
      <div className="pl-6 text-sm text-slate-500 flex items-center gap-2">
        <PenLine className="w-4 h-4 text-purple-500 shrink-0" />
        {item.finals ? 'Papíron dolgozd ki, ide csak a végeredményt írd!' : 'Papíron dolgozd ki! A beadás után a javítókulcs alapján pontozod.'}
      </div>
      {item.finals && (
        <div className="pl-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {item.finals.map((f, i) => (
            <label key={i} className="inline-flex items-center gap-2">
              <span className="font-bold text-slate-700">{f.label}</span>
              <input
                value={finals[`${k}#${i}`] ?? ''}
                onChange={(e) => onChange(`${k}#${i}`, e.currentTarget.value)}
                inputMode="text"
                placeholder="…"
                className="w-28 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              {f.suffix && <span className="font-bold text-slate-700">{f.suffix}</span>}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

const finalOk = (f: FinalResult, raw: string) => {
  const v = parseNumber(raw);
  return v !== null && Math.abs(v - f.value) <= (f.tol ?? 0) + 1e-9;
};

/** A beírt végeredmények összevetése a helyessel (tájékoztatás, pontot nem ad). */
function FinalsCheck({ item, k, finals }: { item: GradMockItem; k: string; finals: Record<string, string> }) {
  const given = (item.finals ?? []).map((f, i) => ({ f, raw: (finals[`${k}#${i}`] ?? '').trim() })).filter((x) => x.raw !== '');
  if (given.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="font-bold text-slate-500">{item.id ? `${item.id}) beírt végeredmény:` : 'Beírt végeredmény:'}</span>
      {given.map(({ f, raw }) => {
        const ok = finalOk(f, raw);
        return (
          <span
            key={f.label}
            className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-bold', ok ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-rose-300 bg-rose-50 text-rose-800')}
          >
            {ok ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />} {f.label} {raw} {f.suffix}
          </span>
        );
      })}
    </div>
  );
}
