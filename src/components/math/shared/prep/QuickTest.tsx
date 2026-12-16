import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import type { PracticeQuestion } from '../../admission/types';
import type { ErrorLogStore } from './errorLogStore';

/** Egy OH-feladat rövid válaszos kérdése. */
export interface OhQuickItem {
  id: string;
  exam: string;
  n: number;
  label: string;
  prompt: string;
  kind: 'number' | 'choice';
  answer: string;
  unit?: string;
  tolerance?: number;
  choices?: string[];
  points: number;
  subtopic: string;
}

/**
 * Villámteszt: időre menő, vegyes rövid feladatsor.
 * A kérdésforrásokat (OH rövid kérdések, gyakorló kvízek) a felkészítő adja a QuickTestConfig-ban.
 * Az eredmény a végén derül ki (vizsgaszerűen).
 */
export type QuickItem =
  | { kind: 'oh'; id: string; subtopic: string; seconds: number; item: OhQuickItem }
  | { kind: 'mc'; id: string; subtopic: string; seconds: number; q: PracticeQuestion; order: number[] };

type Answer = string | number | null;

export interface QuickSource {
  id: string;
  label: string;
  desc: string;
  items: QuickItem[];
}

/** Egy felkészítő (érettségi, felvételi) beállításai a villámteszthez és a hibanaplóhoz. */
export interface QuickTestConfig<L extends string> {
  historyKey: string;
  intro: string;
  /** a szint kérdésforrásai; az első legalább 10 kérdéses az alapértelmezett */
  sources: (level: L) => QuickSource[];
  /** egy kérdés visszakeresése az azonosítójából (hibanapló) */
  resolve: (id: string, level: L) => QuickItem | null;
  /** „6.2 Másodfokú egyenletek”, vagy null, ha nincs ilyen altéma */
  subtopicLabel: (id: string) => string | null;
  /** az altémák azonosítói témakör-sorrendben */
  subtopicOrder: () => string[];
  ohLink?: (item: OhQuickItem) => { href: string; label: string };
  note?: (level: L) => string | undefined;
  /** nagyobb betűk és gombok (4. osztályosok) */
  large?: (level: L) => boolean;
  log: ErrorLogStore<L>;
}

export interface QuickTestResult {
  at: string;
  level: string;
  source: string;
  score: number;
  total: number;
  /** elrontott vagy kihagyott kérdések azonosítói */
  missed: string[];
}

const readHistory = (key: string): QuickTestResult[] => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '[]');
  } catch {
    return [];
  }
};
const pushHistory = (key: string, r: QuickTestResult) => {
  try {
    localStorage.setItem(key, JSON.stringify([...readHistory(key), r].slice(-20)));
  } catch {
    /* privát mód */
  }
};

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/** Számválasz értelmezése: tizedesvessző, szóköz, mértékegység, p/q tört és vegyes szám („2 1/2”) megengedett. */
export function parseNumber(raw: string): number | null {
  const mixed = raw.trim().match(/^([-−]?)(\d+)\s+(\d+)\s*\/\s*(\d+)(?!\d)/);
  if (mixed && Number(mixed[4]) !== 0) return (mixed[1] ? -1 : 1) * (Number(mixed[2]) + Number(mixed[3]) / Number(mixed[4]));
  const s = raw.trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.').replace(/[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ°%²³]+$/u, '');
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (frac) return Number(frac[2]) === 0 ? null : Number(frac[1]) / Number(frac[2]);
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null;
}

export function isCorrect(it: QuickItem, a: Answer): boolean {
  if (a === null || a === '') return false;
  if (it.kind === 'mc') return it.order[a as number] === it.q.correctAnswer;
  if (it.item.kind === 'choice') return a === it.item.answer;
  let x = parseNumber(String(a));
  // valószínűség százalékban is megadható („33%” = 0,33), ha a válasz maga nem százalék
  if (x !== null && String(a).trim().endsWith('%') && it.item.unit !== '%') x /= 100;
  return x !== null && Math.abs(x - Number(it.item.answer)) <= (it.item.tolerance ?? 1e-9);
}

/** Szám magyar alakban: tizedesvessző, 10 000 fölött ezres tagolás. */
export const huNum = (v: string) => {
  const [i, d] = v.split('.');
  const int = i.replace('-', '').length > 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : i;
  return d ? `${int},${d}` : int;
};

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

/** Feleletválasztós kvízkérdésből villámteszt-kérdés. */
export const mcItem = (subtopic: string, q: PracticeQuestion, seconds = 60): QuickItem => ({
  kind: 'mc',
  id: `quiz:${subtopic}:${q.id}`,
  subtopic,
  seconds,
  q,
  order: shuffle(q.options.map((_, i) => i)),
});

function SubtopicLabel({ id, label, onOpen }: { id: string; label: string | null; onOpen: (id: string) => void }) {
  if (!label) return null;
  return (
    <button onClick={() => onOpen(id)} className="text-xs font-bold text-purple-700 hover:underline text-left">
      {label}
    </button>
  );
}

export function QuickTest<L extends string>({
  config,
  level,
  onOpenSubtopic,
  onFinish,
  fixedItems,
  onClose,
}: {
  config: QuickTestConfig<L>;
  level: L;
  onOpenSubtopic: (subtopicId: string) => void;
  onFinish?: (r: QuickTestResult, items: QuickItem[], answers: Answer[]) => void;
  /** Rögzített kérdéssor (pl. „Hibáim gyakorlása”): beállítás nélkül indul, és nem kerül az előzmények közé. */
  fixedItems?: QuickItem[];
  onClose?: () => void;
}) {
  const sources = useMemo(() => config.sources(level), [config, level]);
  const [source, setSource] = useState<string>(() => (sources.find((s) => s.items.length >= 10) ?? sources[0]).id);
  const [count, setCount] = useState(10);
  const [phase, setPhase] = useState<'setup' | 'run' | 'done'>('setup');
  const [items, setItems] = useState<QuickItem[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(0);
  const [history, setHistory] = useState<QuickTestResult[]>(() => readHistory(config.historyKey));

  const pool = sources.find((s) => s.id === source)?.items ?? [];
  const large = config.large?.(level) ?? false;

  const run = (picked: QuickItem[]) => {
    setItems(picked);
    setAnswers(picked.map(() => null));
    setIdx(0);
    setLeft(picked.reduce((s, it) => s + it.seconds, 0));
    setPhase('run');
  };

  // rögzített kérdéssor: azonnal indul
  useEffect(() => {
    if (fixedItems?.length) run(shuffle(fixedItems).map((it) => (it.kind === 'mc' ? { ...it, order: shuffle(it.order) } : it)));
  }, [fixedItems]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    // altémánként legfeljebb 2 kérdés, hogy vegyes legyen
    const perSub = new Map<string, number>();
    const usedTasks = new Set<string>();
    const picked: QuickItem[] = [];
    for (const it of shuffle(pool)) {
      if (picked.length >= count) break;
      const task = it.kind === 'oh' ? `${it.item.exam}#${it.item.n}` : it.id;
      if (usedTasks.has(task)) continue;
      usedTasks.add(task);
      const c = perSub.get(it.subtopic) ?? 0;
      if (c >= 2 && pool.length > count * 2) continue;
      perSub.set(it.subtopic, c + 1);
      picked.push(it.kind === 'mc' ? { ...it, order: shuffle(it.order) } : it);
    }
    run(picked);
  };

  const finish = () => {
    const missed = items.filter((it, i) => !isCorrect(it, answers[i])).map((it) => it.id);
    const r: QuickTestResult = { at: new Date().toISOString(), level, source, score: items.length - missed.length, total: items.length, missed };
    if (!fixedItems) {
      pushHistory(config.historyKey, r);
      setHistory(readHistory(config.historyKey));
    }
    config.log.logAnswers(level, items.map((it, i) => ({ id: it.id, subtopic: it.subtopic, correct: isCorrect(it, answers[i]) })));
    onFinish?.(r, items, answers);
    setPhase('done');
  };

  useEffect(() => {
    if (phase !== 'run') return;
    if (left <= 0) {
      finish();
      return;
    }
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, left]); // eslint-disable-line react-hooks/exhaustive-deps

  const setAnswer = (a: Answer) => setAnswers((arr) => arr.map((x, i) => (i === idx ? a : x)));

  // ── Beállítás ──
  if (phase === 'setup' && fixedItems) return null;
  if (phase === 'setup') {
    const last = history.filter((h) => h.level === level).slice(-5).reverse();
    return (
      <div className="p-6 max-w-3xl mx-auto w-full space-y-5 text-left">
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 md:p-6">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
            <Zap className="w-5 h-5 text-amber-500" /> Villámteszt
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            {config.intro}
          </p>
          <div className="grid gap-2 sm:grid-cols-3 mb-4">
            {sources.map((s) => (
                <button
                  key={s.id}
                  disabled={s.items.length === 0}
                  onClick={() => setSource(s.id)}
                  className={cn(
                    'rounded-xl border p-3 text-left transition-colors disabled:opacity-40',
                    source === s.id ? 'border-amber-400 bg-amber-100' : 'border-slate-200 bg-white hover:border-amber-300',
                  )}
                >
                  <div className="text-sm font-black text-slate-800">{s.label}</div>
                  <div className="text-xs text-slate-600">{s.desc}</div>
                  <div className="text-[11px] font-bold text-slate-400 mt-1">{s.items.length} kérdés</div>
                </button>
              ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 mb-5 text-sm">
            <span className="font-bold text-slate-600">Kérdések száma:</span>
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                disabled={n > pool.length}
                onClick={() => setCount(n)}
                className={cn(
                  'w-10 py-1 rounded-lg border font-black disabled:opacity-30',
                  count === n ? 'bg-amber-500 text-white border-amber-500' : 'bg-white border-slate-200 text-slate-700',
                )}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            onClick={start}
            disabled={pool.length === 0}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black shadow disabled:opacity-40"
          >
            Indulhat! ⚡
          </button>
          {config.note?.(level) && <p className="text-xs text-slate-500 mt-3">{config.note(level)}</p>}
          {pool.length < 20 && (
            <p className="text-xs text-slate-500 mt-2">A kérdésbank folyamatosan bővül, ahogy újabb altémák készülnek el.</p>
          )}
        </div>
        {last.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">Legutóbbi eredményeid</div>
            <ul className="text-sm space-y-1">
              {last.map((h) => (
                <li key={h.at} className="flex justify-between text-slate-700">
                  <span>{new Date(h.at).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="font-bold tabular-nums">
                    {h.score}/{h.total} ({Math.round((h.score / h.total) * 100)}%)
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  // ── Eredmény ──
  if (phase === 'done') {
    const score = items.filter((it, i) => isCorrect(it, answers[i])).length;
    const pct = Math.round((score / items.length) * 100);
    return (
      <div className="p-6 max-w-3xl mx-auto w-full space-y-5 text-left">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex flex-wrap items-center gap-4">
          <div className="text-4xl font-black text-amber-600 tabular-nums">
            {score}/{items.length}
          </div>
          <div className="flex-1 min-w-[180px]">
            <div className="font-black text-slate-800">{pct >= 80 ? 'Kiváló!' : pct >= 60 ? 'Szép munka!' : pct >= 40 ? 'Jó úton jársz!' : 'Gyakorolj még!'}</div>
            <div className="text-sm text-slate-600">Nézd át a hibás feladatokat, és nyisd meg a hozzájuk tartozó altémát!</div>
          </div>
          <button
            onClick={() => (onClose ? onClose() : setPhase('setup'))}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> {onClose ? 'Vissza a hibanaplóhoz' : 'Új villámteszt'}
          </button>
        </div>
        <ol className="space-y-3">
          {items.map((it, i) => {
            const ok = isCorrect(it, answers[i]);
            const a = answers[i];
            const given = a === null || a === '' ? '–' : it.kind === 'mc' ? it.q.options[it.order[a as number]] : String(a);
            const right = it.kind === 'mc' ? it.q.options[it.q.correctAnswer] : `${it.item.kind === 'number' ? huNum(it.item.answer) : it.item.answer}${it.item.unit ? ` ${it.item.unit}` : ''}`;
            return (
              <li key={it.id} className={cn('rounded-xl border p-4 bg-white', ok ? 'border-emerald-200' : 'border-rose-200')}>
                <div className="flex items-start gap-2 mb-1">
                  {ok ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : <XCircle className="w-5 h-5 text-rose-500 shrink-0" />}
                  <div className="text-sm text-slate-800 flex-1">
                    <InlineMarkdown>{it.kind === 'mc' ? it.q.question : it.item.prompt}</InlineMarkdown>
                  </div>
                </div>
                <div className="pl-7 text-sm space-y-1">
                  {it.kind === 'mc' && !ok && it.q.figure && <div className="py-2 flex justify-center">{it.q.figure}</div>}
                  {!ok && (
                    <div className="text-rose-700 flex flex-wrap items-baseline gap-1">
                      Válaszod: <InlineMarkdown>{given}</InlineMarkdown>
                    </div>
                  )}
                  <div className="text-emerald-700 flex flex-wrap items-baseline gap-1">
                    Helyes válasz:{' '}
                    <b>
                      <InlineMarkdown>{right}</InlineMarkdown>
                    </b>
                  </div>
                  {it.kind === 'mc' && !ok && (
                    <div className="text-slate-600 text-xs">
                      <InlineMarkdown>{it.q.explanation}</InlineMarkdown>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                    <SubtopicLabel id={it.subtopic} label={config.subtopicLabel(it.subtopic)} onOpen={onOpenSubtopic} />
                    {it.kind === 'oh' && config.ohLink && (
                      <a
                        href={config.ohLink(it.item).href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-slate-500 hover:text-amber-700 hover:underline"
                      >
                        {config.ohLink(it.item).label}
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  // ── Futás ──
  const it = items[idx];
  const a = answers[idx];
  const answered = answers.filter((x) => x !== null && x !== '').length;
  return (
    <div className="p-6 max-w-3xl mx-auto w-full text-left">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="text-sm font-bold text-slate-600">
          {idx + 1}. / {items.length} feladat
        </div>
        <div className={cn('flex items-center gap-1.5 font-black tabular-nums', left < 60 ? 'text-rose-600' : 'text-slate-700')}>
          <Clock className="w-4 h-4" /> {fmt(left)}
        </div>
      </div>
      <div className="flex gap-1 mb-4">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={cn(
              'h-2 flex-1 rounded-full',
              i === idx ? 'bg-amber-500' : answers[i] !== null && answers[i] !== '' ? 'bg-amber-200' : 'bg-slate-200',
            )}
            aria-label={`${i + 1}. feladat`}
          />
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6">
        <div className={cn('text-slate-800 mb-4 leading-relaxed', large ? 'text-lg' : 'text-base')}>
          <InlineMarkdown>{it.kind === 'mc' ? it.q.question : it.item.prompt}</InlineMarkdown>
        </div>
        {it.kind === 'mc' && it.q.figure && <div className="mb-4 flex justify-center">{it.q.figure}</div>}

        {it.kind === 'mc' || it.item.kind === 'choice' ? (
          <div className="grid gap-2">
            {(it.kind === 'mc' ? it.order.map((o) => it.q.options[o]) : it.item.choices ?? []).map((opt, i) => {
              const val = it.kind === 'mc' ? i : opt;
              return (
                <button
                  key={i}
                  onClick={() => setAnswer(val)}
                  className={cn(
                    'rounded-xl border px-4 text-left transition-colors',
                    large ? 'py-4 text-base' : 'py-2.5 text-sm',
                    a === val ? 'border-amber-400 bg-amber-50 font-bold' : 'border-slate-200 hover:border-amber-300',
                  )}
                >
                  <InlineMarkdown>{opt}</InlineMarkdown>
                </button>
              );
            })}
          </div>
        ) : (
          <label className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-600">Válasz:</span>
            <input
              autoFocus
              key={it.id}
              value={(a as string) ?? ''}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && idx < items.length - 1 && setIdx(idx + 1)}
              inputMode="decimal"
              className="w-40 rounded-xl border border-slate-300 px-3 py-2 text-base font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            {it.item.unit && <span className="text-sm text-slate-600">{it.item.unit}</span>}
          </label>
        )}
        {it.kind === 'oh' && it.item.kind === 'number' && (
          <p className="text-xs text-slate-400 mt-2">Tizedesvesszővel vagy törtként (pl. 3/4) is megadhatod.</p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 mt-4">
        <button
          onClick={() => setIdx(Math.max(0, idx - 1))}
          disabled={idx === 0}
          className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-600 disabled:opacity-40"
        >
          Előző
        </button>
        {idx < items.length - 1 ? (
          <button onClick={() => setIdx(idx + 1)} className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold">
            {a === null || a === '' ? 'Kihagyom' : 'Következő'}
          </button>
        ) : (
          <button
            onClick={() => {
              if (answered < items.length && !window.confirm(`${items.length - answered} feladatra nem válaszoltál. Befejezed?`)) return;
              finish();
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
          >
            Befejezés és értékelés
          </button>
        )}
      </div>
    </div>
  );
}
