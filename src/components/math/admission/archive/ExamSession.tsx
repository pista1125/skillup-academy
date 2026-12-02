import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, CheckCircle2, ClipboardCheck, ExternalLink, FileText, KeyRound, Lock, Play, Send, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EXAM_MAX_POINTS, EXAM_MINUTES, examDate, examKey, pdfUrl, roundLabel, taskMaxima, type OhExam } from './ohExams';
import { newAttemptId, readSession, writeSession, type ActiveSession, type ExamAttempt } from './examResults';

type Phase = 'intro' | 'writing' | 'grading' | 'result';

interface Props {
  code: string;
  exam: OhExam;
  onExit: () => void;
  onSave: (a: ExamAttempt) => Promise<void>;
}

const fmt = (sec: number) => {
  const s = Math.max(0, Math.abs(Math.round(sec)));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export const pctTone = (p: number) => (p >= 0.8 ? 'bg-emerald-500' : p >= 0.5 ? 'bg-amber-400' : 'bg-rose-400');

/** Egy hivatalos feladatsor próbaírása: 45 perc → beadás → javítás az útmutató alapján → eredmény. */
export function ExamSession({ code, exam, onExit, onSave }: Props) {
  const key = examKey(code, exam);
  const maxima = taskMaxima(code, exam);
  const fl = pdfUrl(code, exam, 'fl');
  const ut = pdfUrl(code, exam, 'ut');

  const resumed = useMemo(() => {
    const s = readSession();
    return s && s.examKey === key ? s : null;
  }, [key]);

  const [phase, setPhase] = useState<Phase>(resumed?.phase ?? 'intro');
  const [session, setSession] = useState<ActiveSession | null>(resumed);
  const [now, setNow] = useState(Date.now());
  const [timeUpAck, setTimeUpAck] = useState(!!resumed?.overtime);
  const [draft, setDraft] = useState<(number | null)[]>(resumed?.draft ?? (maxima ? maxima.map(() => null) : []));
  const [draftTotal, setDraftTotal] = useState<number | null>(resumed?.draftTotal ?? null);
  const [saved, setSaved] = useState<ExamAttempt | null>(null);
  const [saving, setSaving] = useState(false);
  const [graderDoc, setGraderDoc] = useState<'ut' | 'fl'>('ut');

  const persist = (s: ActiveSession | null) => {
    setSession(s);
    writeSession(s);
  };

  useEffect(() => {
    if (phase !== 'writing') return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  // A javítás közbeni pontozás mentése (újratöltés ellen).
  useEffect(() => {
    if (phase === 'grading' && session) writeSession({ ...session, draft, draftTotal });
  }, [phase, session, draft, draftTotal]);

  const elapsed = session ? (now - Date.parse(session.startedAt)) / 1000 : 0;
  const remaining = EXAM_MINUTES * 60 - elapsed;
  const timeUp = phase === 'writing' && remaining <= 0;

  const start = () => {
    persist({ examKey: key, phase: 'writing', startedAt: new Date().toISOString() });
    setNow(Date.now());
    setPhase('writing');
  };

  const submit = () => {
    if (!session) return;
    persist({ ...session, phase: 'grading', submittedAt: new Date().toISOString(), overtime: remaining < 0 });
    setPhase('grading');
  };

  const skipTimer = () => {
    // Időmérés nélkül, egyből javítás (pl. papíron már megírta).
    persist({ examKey: key, phase: 'grading', startedAt: new Date().toISOString() });
    setPhase('grading');
  };

  const total = maxima ? draft.reduce<number>((t, p) => t + (p ?? 0), 0) : draftTotal ?? 0;
  const complete = maxima ? draft.every((p) => p !== null) : draftTotal !== null;

  const finish = async () => {
    if (!session || !complete) return;
    const timed = !!session.submittedAt;
    const a: ExamAttempt = {
      id: newAttemptId(),
      examKey: key,
      taskPoints: maxima ? draft.map((p) => p ?? 0) : null,
      taskMax: maxima,
      total,
      startedAt: timed ? session.startedAt : null,
      finishedAt: new Date().toISOString(),
      durationSec: timed ? Math.round((Date.parse(session.submittedAt!) - Date.parse(session.startedAt)) / 1000) : null,
      overtime: !!session.overtime,
    };
    setSaving(true);
    await onSave(a);
    setSaving(false);
    writeSession(null);
    setSession(null);
    setSaved(a);
    setPhase('result');
  };

  const abandon = () => {
    if (phase !== 'intro' && phase !== 'result' && !window.confirm('Biztosan kilépsz? A megkezdett próbaírás elvész.')) return;
    if (phase !== 'result') writeSession(null);
    onExit();
  };

  const title = `${exam.year}. évi központi írásbeli – ${roundLabel(exam.round).toLowerCase()}`;

  return (
    <div className="space-y-4 text-left">
      <button onClick={abandon} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-purple-700">
        <ArrowLeft className="w-4 h-4" /> Vissza a feladatsorokhoz
      </button>

      {phase === 'intro' && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm max-w-3xl">
          <div className="text-[11px] font-black uppercase tracking-widest text-purple-600">Próbaírás</div>
          <h2 className="mt-1 text-xl md:text-2xl font-black text-slate-900">{title}</h2>
          {examDate(code, exam) && <div className="text-sm text-slate-500 mt-1">Az eredeti időpont: {examDate(code, exam)}</div>}
          <ul className="mt-5 space-y-3 text-sm text-slate-700">
            <li className="flex gap-3">
              <Timer className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                <strong>{EXAM_MINUTES} perced</strong> lesz, mint a felvételin. Az óra az indításkor elindul, és akkor is jár, ha közben újratöltöd az oldalt.
              </span>
            </li>
            <li className="flex gap-3">
              <FileText className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                Készíts elő <strong>papírt, tollat, vonalzót, körzőt, szögmérőt</strong>. Zsebszámológépet nem használhatsz. A legjobb, ha a feladatlapot kinyomtatod, és arra írsz.
              </span>
            </li>
            <li className="flex gap-3">
              <Lock className="w-5 h-5 text-purple-600 shrink-0" />
              <span>
                A <strong>javítási útmutató</strong> csak a beadás után nyílik meg. Utána feladatonként pontozod magad, és látni fogod, hol vesztettél pontot.
              </span>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button onClick={start} className="inline-flex items-center gap-2 rounded-2xl bg-purple-600 hover:bg-purple-700 px-5 py-3 text-sm font-black text-white shadow">
              <Play className="w-4 h-4" /> Indul az óra
            </button>
            <button onClick={skipTimer} className="text-sm font-bold text-slate-500 hover:text-purple-700 underline underline-offset-2">
              Már megírtam papíron – csak javítani szeretnék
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
            <a href={fl.url} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 text-xs font-bold underline underline-offset-2 opacity-90">
              Feladatlap új lapon <ExternalLink className="w-3 h-3" />
            </a>
            <button onClick={submit} className="inline-flex items-center gap-1.5 rounded-xl bg-white text-slate-900 px-4 py-2 text-sm font-black hover:bg-purple-50">
              <Send className="w-4 h-4" /> Beadom
            </button>
          </div>

          {timeUp && !timeUpAck && (
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 flex flex-wrap items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span className="text-sm font-bold text-rose-900">Lejárt a {EXAM_MINUTES} perc! A felvételin most le kellene tenni a tollat.</span>
              <button onClick={submit} className="ml-auto rounded-xl bg-rose-600 px-4 py-2 text-sm font-black text-white">
                Beadom
              </button>
              <button onClick={() => setTimeUpAck(true)} className="rounded-xl border border-rose-300 px-4 py-2 text-sm font-bold text-rose-700">
                Még befejezem (időn túl)
              </button>
            </div>
          )}

          <PdfFrame url={fl.url} mirrored={fl.mirrored} label="Feladatlap" />
        </>
      )}

      {phase === 'grading' && (
        <div className="grid lg:grid-cols-[1fr_340px] gap-4 items-start">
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
            <PdfFrame url={graderDoc === 'ut' ? ut.url : fl.url} mirrored={graderDoc === 'ut' ? ut.mirrored : fl.mirrored} label={graderDoc === 'ut' ? 'Javítási útmutató' : 'Feladatlap'} />
          </div>

          <aside className="lg:sticky lg:top-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4">
            <div>
              <div className="text-[11px] font-black uppercase tracking-widest text-purple-600 flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4" /> Javítás
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Az útmutató szerint pontozz, a részpontokat is add meg. Ha egy feladatnak több része van (a, b, c), azok összegét írd be.
              </p>
              {session?.submittedAt && (
                <p className="text-xs text-slate-600 mt-2">
                  Megírási idő: <strong>{fmt((Date.parse(session.submittedAt) - Date.parse(session.startedAt)) / 1000)}</strong>
                  {session.overtime && <span className="ml-1 font-bold text-rose-600">(időn túl)</span>}
                </p>
              )}
            </div>

            {maxima ? (
              <div className="space-y-1.5">
                {maxima.map((max, i) => (
                  <label key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-20 font-bold text-slate-700">{i + 1}. feladat</span>
                    <PointsInput value={draft[i]} max={max} onChange={(v) => setDraft((d) => d.map((x, j) => (j === i ? v : x)))} />
                    <span className="text-xs text-slate-400">/ {max}</span>
                    {draft[i] !== null && <span className={cn('ml-auto h-2 w-12 rounded-full', pctTone((draft[i] ?? 0) / max))} />}
                  </label>
                ))}
              </div>
            ) : (
              <label className="flex items-center gap-2 text-sm">
                <span className="font-bold text-slate-700">Összpontszám</span>
                <PointsInput value={draftTotal} max={EXAM_MAX_POINTS} onChange={setDraftTotal} />
                <span className="text-xs text-slate-400">/ {EXAM_MAX_POINTS}</span>
              </label>
            )}

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-sm font-bold text-slate-700">Összesen</span>
              <span className="text-2xl font-black text-slate-900">
                {total} <span className="text-sm text-slate-400">/ {EXAM_MAX_POINTS}</span>
              </span>
            </div>
            <button
              onClick={finish}
              disabled={!complete || saving}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 px-4 py-3 text-sm font-black text-white"
            >
              <CheckCircle2 className="w-4 h-4" /> {saving ? 'Mentés…' : complete ? 'Eredmény mentése' : 'Minden feladatot pontozz'}
            </button>
          </aside>
        </div>
      )}

      {phase === 'result' && saved && <AttemptResult attempt={saved} title={title} onBack={onExit} />}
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

/** Beágyazott PDF; ha még nincs saját másolat, az oktatas.hu nem ágyazható be – akkor link. */
function PdfFrame({ url, mirrored, label }: { url: string; mirrored: boolean; label: string }) {
  if (!mirrored) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center space-y-3">
        <p className="text-sm text-slate-600">A(z) {label.toLowerCase()} az Oktatási Hivatal oldalán nyílik meg, új lapon.</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-sm font-bold text-white">
          {label} megnyitása <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }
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

/** Egy kész próbaírás eredménye feladatonként. */
export function AttemptResult({ attempt, title, onBack }: { attempt: ExamAttempt; title: string; onBack?: () => void }) {
  const pts = attempt.taskPoints;
  const max = attempt.taskMax;
  const lost = pts && max ? max.map((m, i) => ({ n: i + 1, lost: m - pts[i], max: m })).filter((x) => x.lost > 0).sort((a, b) => b.lost - a.lost) : [];
  const pct = attempt.total / EXAM_MAX_POINTS;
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
            <span className="text-xl text-slate-400"> / {EXAM_MAX_POINTS}</span>
          </div>
          <div className="text-sm text-slate-500">{Math.round(pct * 100)}%</div>
        </div>
        {attempt.durationSec !== null && (
          <div className="text-sm text-slate-600">
            Megírási idő: <strong>{fmt(attempt.durationSec)}</strong>
            {attempt.overtime && <span className="ml-1 font-bold text-rose-600">(időn túl)</span>}
          </div>
        )}
      </div>

      {pts && max && (
        <>
          <div className="flex items-end gap-1.5 h-32">
            {max.map((m, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1" title={`${i + 1}. feladat: ${pts[i]} / ${m}`}>
                <span className="text-[10px] font-bold text-slate-600">
                  {pts[i]}/{m}
                </span>
                <div className="w-full rounded-t bg-slate-100 relative" style={{ height: 80 }}>
                  <div className={cn('absolute bottom-0 inset-x-0 rounded-t', pctTone(pts[i] / m))} style={{ height: `${Math.max(4, (pts[i] / m) * 80)}px` }} />
                </div>
                <span className="text-[10px] text-slate-500">{i + 1}.</span>
              </div>
            ))}
          </div>
          {lost.length > 0 ? (
            <p className="text-sm text-slate-700">
              A legtöbb pontot itt hagytad:{' '}
              {lost.slice(0, 3).map((x, i) => (
                <span key={x.n}>
                  {i > 0 && ', '}
                  <strong>{x.n}. feladat</strong> (−{x.lost})
                </span>
              ))}
              . Nézd meg újra ezeknél az útmutató megoldását, és próbáld meg egyedül, lapozás nélkül megoldani!
            </p>
          ) : (
            <p className="text-sm font-bold text-emerald-700">Hibátlan feladatsor – gratulálok!</p>
          )}
        </>
      )}
      {onBack && (
        <button onClick={onBack} className="rounded-xl bg-purple-600 hover:bg-purple-700 px-4 py-2 text-sm font-black text-white">
          Vissza a feladatsorokhoz
        </button>
      )}
    </section>
  );
}
