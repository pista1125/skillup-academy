import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, Ban, CheckCircle2, ClipboardCheck, ExternalLink, FileText, KeyRound, Lock, Play, Send, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  EXAM_RULES,
  PART1_MAX,
  PART1_MINUTES,
  estimatedGrade,
  examDate,
  examKey,
  examParts,
  examTitle,
  pdfUrl,
  taskMaxima,
  type ExamPart,
  type GradExam,
} from './ohExams';
import type { GradLevel } from '../types';
import { newAttemptId, readGradSession, writeGradSession, type ActiveGradSession, type AttemptMode, type GradExamAttempt } from './examResults';

type Phase = 'intro' | 'writing' | 'grading' | 'result';

const fmt = (sec: number) => {
  const s = Math.max(0, Math.abs(Math.round(sec)));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h > 0 ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(s % 60).padStart(2, '0')}`;
};

export const pctTone = (p: number) => (p >= 0.8 ? 'bg-emerald-500' : p >= 0.5 ? 'bg-amber-400' : 'bg-rose-400');

/** Egy hivatalos érettségi feladatsor próbaírása: időre írás → beadás → önjavítás az útmutatóval → eredmény. */
export function GradExamSession({ exam, onExit, onSave }: { exam: GradExam; onExit: () => void; onSave: (a: GradExamAttempt) => Promise<void> }) {
  const key = examKey(exam);
  const maxima = taskMaxima(exam) ?? [];
  const allParts = examParts(exam) ?? [];
  const resumed = useMemo(() => {
    const s = readGradSession();
    return s && s.examKey === key ? s : null;
  }, [key]);

  const [mode, setMode] = useState<AttemptMode>(resumed?.mode ?? 'full');
  const [phase, setPhase] = useState<Phase>(resumed?.phase ?? 'intro');
  const [session, setSession] = useState<ActiveGradSession | null>(resumed);
  const [now, setNow] = useState(Date.now());
  const [timeUpAck, setTimeUpAck] = useState(!!resumed?.overtime);
  const [draft, setDraft] = useState<(number | null)[]>(resumed?.draft ?? maxima.map(() => null));
  const [excluded, setExcluded] = useState<number[]>(resumed?.excluded ?? []);
  const [saved, setSaved] = useState<GradExamAttempt | null>(null);
  const [saving, setSaving] = useState(false);
  const [graderDoc, setGraderDoc] = useState<'ut' | 'fl'>('ut');

  const parts = mode === 'part1' ? allParts.filter((p) => p.id === 'I') : allParts;
  const minutes = mode === 'part1' ? PART1_MINUTES : EXAM_RULES[exam.level].minutes;
  const maxPoints = mode === 'part1' ? PART1_MAX : EXAM_RULES[exam.level].maxPoints;

  const persist = (s: ActiveGradSession | null) => {
    setSession(s);
    writeGradSession(s);
  };

  useEffect(() => {
    if (phase !== 'writing') return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'grading' && session) writeGradSession({ ...session, draft, excluded });
  }, [phase, session, draft, excluded]);

  const elapsed = session ? (now - Date.parse(session.startedAt)) / 1000 : 0;
  const remaining = minutes * 60 - elapsed;
  const timeUp = phase === 'writing' && remaining <= 0;

  const start = (m: AttemptMode) => {
    setMode(m);
    persist({ examKey: key, mode: m, phase: 'writing', startedAt: new Date().toISOString() });
    setNow(Date.now());
    setPhase('writing');
  };
  const skipTimer = (m: AttemptMode) => {
    setMode(m);
    persist({ examKey: key, mode: m, phase: 'grading', startedAt: new Date().toISOString() });
    setPhase('grading');
  };
  const submit = () => {
    if (!session) return;
    persist({ ...session, phase: 'grading', submittedAt: new Date().toISOString(), overtime: remaining < 0 });
    setPhase('grading');
  };

  // A pontozandó feladatok: a választható részből a „nem választott” kimarad.
  const graded = parts.flatMap((p) => p.tasks).filter((n) => !excluded.includes(n));
  const choiceOk = parts.every((p) => p.tasks.filter((n) => !excluded.includes(n)).length === p.required);
  const total = graded.reduce((s, n) => s + (draft[n - 1] ?? 0), 0);
  const complete = choiceOk && graded.every((n) => draft[n - 1] !== null);

  const toggleExcluded = (part: ExamPart, n: number) => {
    setExcluded((ex) => {
      const others = ex.filter((x) => !part.tasks.includes(x));
      const mine = ex.filter((x) => part.tasks.includes(x));
      const next = mine.includes(n) ? mine.filter((x) => x !== n) : [...mine, n].slice(-(part.tasks.length - part.required));
      return [...others, ...next];
    });
  };

  const finish = async () => {
    if (!session || !complete) return;
    const timed = !!session.submittedAt;
    const a: GradExamAttempt = {
      id: newAttemptId(),
      examKey: key,
      mode,
      taskPoints: maxima.map((_, i) => (graded.includes(i + 1) ? draft[i] ?? 0 : null)),
      taskMax: maxima,
      total,
      max: maxPoints,
      startedAt: timed ? session.startedAt : null,
      finishedAt: new Date().toISOString(),
      durationSec: timed ? Math.round((Date.parse(session.submittedAt!) - Date.parse(session.startedAt)) / 1000) : null,
      overtime: !!session.overtime,
    };
    setSaving(true);
    await onSave(a);
    setSaving(false);
    writeGradSession(null);
    setSession(null);
    setSaved(a);
    setPhase('result');
  };

  const abandon = () => {
    if (phase !== 'intro' && phase !== 'result' && !window.confirm('Biztosan kilépsz? A megkezdett próbaírás elvész.')) return;
    if (phase !== 'result') writeGradSession(null);
    onExit();
  };

  const title = examTitle(exam) + (mode === 'part1' ? ' · I. rész' : '');
  const fl = pdfUrl(exam, 'fl');
  const ut = pdfUrl(exam, 'ut');

  return (
    <div className="space-y-4 text-left">
      <button onClick={abandon} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-purple-700">
        <ArrowLeft className="w-4 h-4" /> Vissza a feladatsorokhoz
      </button>

      {phase === 'intro' && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm max-w-3xl">
          <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Próbaírás</div>
          <h2 className="mt-1 text-xl md:text-2xl font-black text-slate-900">{examTitle(exam)}</h2>
          {examDate(exam) && <div className="text-sm text-slate-500 mt-1">Az eredeti időpont: {examDate(exam)}</div>}
          <ul className="mt-5 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3">
              <Timer className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                <strong>{EXAM_RULES[exam.level].minutes} perced</strong> lesz, mint az érettségin
                {exam.level === 'kozep' && <> (az I. részt külön, {PART1_MINUTES} percben is gyakorolhatod)</>}. Az óra akkor is jár, ha közben újratöltöd az oldalt.
              </span>
            </li>
            <li className="flex gap-3">
              <FileText className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                Készíts elő <strong>papírt, tollat, körzőt, vonalzót, szögmérőt, zsebszámológépet és függvénytáblázatot</strong> – ezeket az érettségin is
                használhatod. A legjobb, ha a feladatlapot kinyomtatod, és arra írsz.
              </span>
            </li>
            <li className="flex gap-3">
              <Lock className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                A <strong>javítási útmutató</strong> csak a beadás után nyílik meg. Utána feladatonként pontozod magad, a választható részben jelölöd, melyik
                feladatot <strong>nem</strong> választottad.
              </span>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={() => start('full')} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <Play className="w-4 h-4" /> Teljes feladatsor ({EXAM_RULES[exam.level].minutes} perc)
            </button>
            {exam.level === 'kozep' && (
              <button onClick={() => start('part1')} className="inline-flex items-center gap-2 rounded-2xl border-2 border-purple-200 hover:border-purple-400 px-5 py-3 text-sm font-black text-purple-700">
                <Play className="w-4 h-4" /> Csak az I. rész ({PART1_MINUTES} perc)
              </button>
            )}
          </div>
          <button onClick={() => skipTimer('full')} className="mt-3 text-sm font-bold text-slate-500 hover:text-purple-700 underline underline-offset-2">
            Már megírtam papíron – csak javítani szeretnék
          </button>
        </section>
      )}

      {phase === 'writing' && session && (
        <>
          <div
            className={cn(
              'sticky top-0 z-20 rounded-2xl px-4 py-3 flex flex-wrap items-center gap-3 shadow-md text-white',
              remaining <= 0 ? 'bg-rose-600' : remaining <= 600 ? 'bg-amber-600' : 'bg-slate-900',
            )}
          >
            <Timer className="w-5 h-5" />
            <span className="font-mono text-2xl font-black tabular-nums">{remaining >= 0 ? fmt(remaining) : `+${fmt(remaining)}`}</span>
            <span className="text-xs opacity-80">{remaining >= 0 ? 'van hátra' : 'időn túl'}</span>
            <span className="hidden md:inline text-sm font-bold opacity-90 ml-2">{title}</span>
            <a href={fl} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 text-xs font-bold underline underline-offset-2 opacity-90">
              Feladatlap új lapon <ExternalLink className="w-3 h-3" />
            </a>
            <button onClick={submit} className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-black hover:bg-purple-50">
              <Send className="w-4 h-4" /> Beadom
            </button>
          </div>
          {timeUp && !timeUpAck && (
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 flex flex-wrap items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span className="text-sm font-bold text-rose-900">Lejárt a {minutes} perc! Az érettségin most le kellene tenni a tollat.</span>
              <button onClick={submit} className="ml-auto rounded-xl bg-rose-600 px-4 py-2 text-sm font-black text-white">
                Beadom
              </button>
              <button onClick={() => setTimeUpAck(true)} className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-bold text-rose-700">
                Még befejezem (időn túl)
              </button>
            </div>
          )}
          <PdfFrame url={fl} label="Feladatlap" />
        </>
      )}

      {phase === 'grading' && (
        <div className="grid lg:grid-cols-[1fr_360px] gap-4 items-start">
          <div className="space-y-2">
            <div className="flex gap-2">
              {(['ut', 'fl'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setGraderDoc(d)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border',
                    graderDoc === d ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-700 border-slate-200 hover:border-purple-300',
                  )}
                >
                  {d === 'ut' ? <KeyRound className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                  {d === 'ut' ? 'Javítási útmutató' : 'Feladatlap'}
                </button>
              ))}
            </div>
            <PdfFrame url={graderDoc === 'ut' ? ut : fl} label={graderDoc === 'ut' ? 'Javítási útmutató' : 'Feladatlap'} />
          </div>

          <aside className="lg:sticky lg:top-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4 max-h-[calc(100vh-2rem)] overflow-y-auto">
            <div>
              <div className="text-[11px] font-black uppercase tracking-widest text-purple-600 flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4" /> Javítás
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Az útmutató szerint pontozz, a részpontokat is add meg; egy feladat részeinek (a, b, c…) összegét írd be.
              </p>
              {session?.submittedAt && (
                <p className="text-xs text-slate-600 mt-2">
                  Megírási idő: <strong>{fmt((Date.parse(session.submittedAt) - Date.parse(session.startedAt)) / 1000)}</strong>
                  {session.overtime && <span className="ml-1 font-bold text-rose-600">(időn túl)</span>}
                </p>
              )}
            </div>

            {parts.map((part) => {
              const choice = part.tasks.length > part.required;
              return (
                <div key={part.id} className="space-y-1.5">
                  <div className="text-xs font-black text-slate-700 border-b border-slate-100 pb-1">{part.label}</div>
                  {choice && (
                    <p className={cn('text-[11px]', choiceOk ? 'text-slate-500' : 'text-amber-700 font-bold')}>
                      Jelöld a <Ban className="inline w-3 h-3" /> gombbal azt a feladatot, amelyet nem választottál.
                    </p>
                  )}
                  {part.tasks.map((n) => {
                    const max = maxima[n - 1];
                    const off = excluded.includes(n);
                    return (
                      <div key={n} className={cn('flex items-center gap-2 text-sm', off && 'opacity-50')}>
                        <span className="w-[84px] shrink-0 whitespace-nowrap font-bold text-slate-700">{n}. feladat</span>
                        {off ? (
                          <span className="text-xs italic text-slate-500 w-[88px]">nem választott</span>
                        ) : (
                          <>
                            <PointsInput value={draft[n - 1]} max={max} onChange={(v) => setDraft((d) => d.map((x, j) => (j === n - 1 ? v : x)))} />
                            <span className="text-xs text-slate-400 w-8">/ {max}</span>
                          </>
                        )}
                        {choice && (
                          <button
                            onClick={() => toggleExcluded(part, n)}
                            title={off ? 'Mégis választottam' : 'Ezt nem választottam'}
                            className={cn('rounded-lg p-1 border', off ? 'border-slate-400 bg-slate-100' : 'border-slate-200 hover:border-rose-300')}
                          >
                            <Ban className="w-3.5 h-3.5 text-slate-500" />
                          </button>
                        )}
                        {!off && draft[n - 1] !== null && <span className={cn('ml-auto h-2 w-10 rounded-full', pctTone((draft[n - 1] ?? 0) / max))} />}
                      </div>
                    );
                  })}
                </div>
              );
            })}

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-sm font-bold text-slate-700">Összesen</span>
              <span className="text-2xl font-black text-slate-900">
                {total} <span className="text-sm text-slate-400">/ {maxPoints}</span>
              </span>
            </div>
            <button
              onClick={finish}
              disabled={!complete || saving}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 px-4 py-3 text-sm font-black text-white"
            >
              <CheckCircle2 className="w-4 h-4" />
              {saving ? 'Mentés…' : !choiceOk ? 'Jelöld a nem választott feladatot' : complete ? 'Eredmény mentése' : 'Minden feladatot pontozz'}
            </button>
          </aside>
        </div>
      )}

      {phase === 'result' && saved && <GradAttemptResult attempt={saved} level={exam.level} parts={allParts} title={title} onBack={onExit} />}
    </div>
  );
}

function PointsInput({ value, max, onChange }: { value: number | null; max: number; onChange: (v: number | null) => void }) {
  return (
    <input
      type="number"
      min={0}
      max={max}
      inputMode="numeric"
      value={value ?? ''}
      placeholder="–"
      onChange={(ev) => {
        const raw = ev.currentTarget.value.trim();
        if (raw === '') return onChange(null);
        const n = Math.round(Number(raw.replace(',', '.')));
        if (!Number.isNaN(n)) onChange(Math.max(0, Math.min(max, n)));
      }}
      className="w-16 rounded-lg border border-slate-200 px-2 py-1.5 text-sm font-bold text-slate-800 text-center focus:outline-none focus:ring-2 focus:ring-purple-300"
    />
  );
}

function PdfFrame({ url, label }: { url: string; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden">
      <iframe title={label} src={`${url}#view=FitH`} className="w-full h-[calc(100vh-180px)] min-h-[520px] bg-white" />
      <div className="px-3 py-2 text-xs text-slate-500 bg-white border-t border-slate-200 flex justify-between gap-2">
        <span>Ha a PDF nem jelenik meg (pl. telefonon), nyisd meg külön.</span>
        <a href={url} target="_blank" rel="noopener noreferrer" className="font-bold text-purple-700 inline-flex items-center gap-1">
          Megnyitás új lapon <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

/** Egy kész próbaírás eredménye: összpontszám, százalék, tájékoztató jegy, részenként és feladatonként. */
export function GradAttemptResult({
  attempt,
  level,
  parts: allParts,
  title,
  onBack,
}: {
  attempt: GradExamAttempt;
  level: GradLevel;
  parts: ExamPart[];
  title: string;
  onBack?: () => void;
}) {
  const pct = Math.round((attempt.total / attempt.max) * 100);
  const grade = estimatedGrade(level, pct);
  const parts = allParts.filter((p) => attempt.mode === 'full' || p.id === 'I');
  const lost = attempt.taskMax
    .map((m, i) => ({ n: i + 1, got: attempt.taskPoints[i], max: m }))
    .filter((x) => x.got !== null && x.got < x.max)
    .sort((a, b) => b.max - (b.got ?? 0) - (a.max - (a.got ?? 0)));
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-5 max-w-3xl">
      <div>
        <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Eredmény</div>
        <h2 className="mt-1 text-xl font-black text-slate-900">{title}</h2>
      </div>
      <div className="flex flex-wrap items-end gap-6">
        <div>
          <div className="text-5xl font-black text-slate-900">
            {attempt.total}
            <span className="text-xl text-slate-400"> / {attempt.max}</span>
          </div>
          <div className="text-sm text-slate-500">{pct}%</div>
        </div>
        {attempt.mode === 'full' && (
          <div className="rounded-2xl bg-purple-50 border border-purple-200 px-4 py-2">
            <div className="text-[10px] font-black uppercase tracking-widest text-purple-600">Tájékoztató jegy</div>
            <div className="text-lg font-black text-purple-900">
              {grade.grade} ({grade.label})
            </div>
            <div className="text-[10px] text-purple-700">csak az írásbeli alapján</div>
          </div>
        )}
        {attempt.durationSec !== null && (
          <div className="text-sm text-slate-600">
            Megírási idő: <strong>{fmt(attempt.durationSec)}</strong>
            {attempt.overtime && <span className="ml-1 font-bold text-rose-600">(időn túl)</span>}
          </div>
        )}
      </div>

      <div className="space-y-2">
        {parts.map((p) => {
          const tasks = p.tasks.filter((n) => attempt.taskPoints[n - 1] !== null);
          const got = tasks.reduce((s, n) => s + (attempt.taskPoints[n - 1] ?? 0), 0);
          const max = tasks.reduce((s, n) => s + attempt.taskMax[n - 1], 0);
          return (
            <div key={p.id}>
              <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                <span>{p.label}</span>
                <span>
                  {got} / {max}
                </span>
              </div>
              <div className="flex gap-1">
                {p.tasks.map((n) => {
                  const v = attempt.taskPoints[n - 1];
                  const m = attempt.taskMax[n - 1];
                  return (
                    <div key={n} className="flex-1 min-w-0" title={v === null ? `${n}. feladat: nem választott` : `${n}. feladat: ${v} / ${m}`}>
                      <div className="h-6 rounded bg-slate-100 relative overflow-hidden">
                        {v !== null && <div className={cn('absolute inset-y-0 left-0', pctTone(v / m))} style={{ width: `${Math.max(4, (v / m) * 100)}%` }} />}
                      </div>
                      <div className="text-[10px] text-center text-slate-500 mt-0.5">{v === null ? '–' : `${n}.`}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {lost.length > 0 ? (
        <p className="text-sm text-slate-700">
          A legtöbb pontot itt hagytad:{' '}
          {lost.slice(0, 3).map((x, i) => (
            <span key={x.n}>
              {i > 0 && ', '}
              <strong>{x.n}. feladat</strong> (−{x.max - (x.got ?? 0)})
            </span>
          ))}
          . Nézd meg ezeknél az útmutató megoldását, majd próbáld meg egyedül, lapozás nélkül megoldani!
        </p>
      ) : (
        <p className="text-sm font-bold text-emerald-700">Hibátlan – gratulálok!</p>
      )}
      {onBack && (
        <button onClick={onBack} className="rounded-xl bg-purple-600 hover:bg-purple-700 px-4 py-2 text-sm font-black text-white">
          Vissza a feladatsorokhoz
        </button>
      )}
    </section>
  );
}
