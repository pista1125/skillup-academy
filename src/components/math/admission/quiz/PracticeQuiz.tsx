import { useCallback, useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Flame,
  RotateCcw,
  Trophy,
  XCircle,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PracticeQuestion, PracticeQuizSet } from '../types';
import { InlineMarkdown } from '../lesson/LessonMarkdown';

type Level = 1 | 2 | 3;

export interface PracticeQuizResult {
  level: Level;
  score: number;
  total: number;
  percentage: number;
}

interface Props {
  /** Egyedi kulcs a legjobb eredmények tárolásához (altéma + vizsgatípus). */
  storageKey: string;
  title: string;
  subtitle?: string;
  badge?: string;
  set: PracticeQuizSet;
  onComplete?: (r: PracticeQuizResult) => void;
  onOpenTheory?: () => void;
}

const LEVELS: Record<Level, { key: 'easy' | 'medium' | 'hard'; title: string; subtitle: string; focus: string; tone: string; btn: string; ring: string; num: string }> = {
  1: {
    key: 'easy',
    title: '1. Szint: Könnyű',
    subtitle: 'Alapfogalmak, egylépéses feladatok',
    focus: 'Alapok',
    tone: 'text-emerald-700',
    btn: 'bg-emerald-600 hover:bg-emerald-700',
    ring: 'border-emerald-200',
    num: 'bg-emerald-600',
  },
  2: {
    key: 'medium',
    title: '2. Szint: Közepes',
    subtitle: 'Több lépés, szöveges helyzetek',
    focus: 'Alkalmazás',
    tone: 'text-amber-700',
    btn: 'bg-amber-500 hover:bg-amber-600',
    ring: 'border-amber-200',
    num: 'bg-amber-500',
  },
  3: {
    key: 'hard',
    title: '3. Szint: Nehéz',
    subtitle: 'Felvételi szintű feladatok',
    focus: 'Felvételi szint',
    tone: 'text-purple-700',
    btn: 'bg-purple-600 hover:bg-purple-700',
    ring: 'border-purple-200',
    num: 'bg-purple-600',
  },
};

const LETTERS = ['A', 'B', 'C', 'D'];

interface Prepared {
  q: PracticeQuestion;
  /** megkevert sorrend: az eredeti opció-indexek */
  order: number[];
}

const shuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const BEST_KEY = 'diakzona_admission_quiz_best';
const readBest = (): Record<string, number> => {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) || '{}');
  } catch {
    return {};
  }
};

/** A felvételi gyakorló kvíz: szintválasztó kártyák → kétoszlopos kérdésnézet → eredmény. */
export function PracticeQuiz({ storageKey, title, subtitle, badge, set, onComplete, onOpenTheory }: Props) {
  const [level, setLevel] = useState<Level | null>(null);
  const [items, setItems] = useState<Prepared[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null); // a megjelenített (kevert) pozíció
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<Record<string, number>>(readBest);
  const [showSheet, setShowSheet] = useState(false);

  const start = useCallback(
    (lv: Level) => {
      const qs = set[LEVELS[lv].key];
      setItems(qs.map((q) => ({ q, order: shuffle(q.options.map((_, i) => i)) })));
      setLevel(lv);
      setIndex(0);
      setPicked(null);
      setAnswers([]);
      setStreak(0);
      setFinished(false);
    },
    [set],
  );

  const current = items[index];
  const isChecked = picked !== null;
  const isRight = isChecked && current && current.order[picked!] === current.q.correctAnswer;
  const score = answers.filter(Boolean).length;

  const choose = useCallback(
    (pos: number) => {
      if (!current || picked !== null) return;
      const ok = current.order[pos] === current.q.correctAnswer;
      setPicked(pos);
      setAnswers((a) => [...a, ok]);
      setStreak((s) => (ok ? s + 1 : 0));
    },
    [current, picked],
  );

  const next = useCallback(() => {
    if (!isChecked || !level) return;
    if (index + 1 < items.length) {
      setIndex((i) => i + 1);
      setPicked(null);
      return;
    }
    const total = items.length;
    const pct = Math.round((score / total) * 100);
    const k = `${storageKey}_${level}`;
    const nextBest = { ...readBest(), [k]: Math.max(readBest()[k] ?? 0, pct) };
    try {
      localStorage.setItem(BEST_KEY, JSON.stringify(nextBest));
    } catch {
      /* privát mód */
    }
    setBest(nextBest);
    setFinished(true);
    if (pct >= 90) confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    onComplete?.({ level, score, total, percentage: pct });
  }, [isChecked, level, index, items.length, score, storageKey, onComplete]);

  // Billentyűzet: 1–4 / A–D választ, Enter tovább
  useEffect(() => {
    if (!level || finished) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      const k = e.key.toUpperCase();
      const n = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : LETTERS.indexOf(k);
      if (n >= 0 && n < (current?.order.length ?? 0)) choose(n);
      else if (e.key === 'Enter') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [level, finished, current, choose, next]);

  const wrongOnes = useMemo(() => items.filter((_, i) => answers[i] === false), [items, answers]);

  // ── Segédlet panel ─────────────────────────────────────────
  const sheet = showSheet && set.cheatSheets && (
    <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4 animate-slide-up">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-black uppercase tracking-widest text-purple-800 flex items-center gap-1.5">
          <ClipboardList className="w-4 h-4" /> Segédlet
        </span>
        <button type="button" onClick={() => setShowSheet(false)} className="text-slate-400 hover:text-slate-700">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {set.cheatSheets.map((c) => (
          <div key={c.title} className="rounded-xl bg-white border border-purple-100 p-3">
            <div className="text-sm font-bold text-purple-900 mb-1.5">{c.title}</div>
            <ul className="space-y-1">
              {c.items.map((it, i) => (
                <li key={i} className="text-xs text-slate-700 flex gap-1.5">
                  <span className="text-purple-400">•</span>
                  <span className="flex-1">
                    <InlineMarkdown>{it}</InlineMarkdown>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const toolbar = (
    <div className="flex flex-wrap items-center gap-2">
      {set.cheatSheets && set.cheatSheets.length > 0 && (
        <button
          type="button"
          onClick={() => setShowSheet((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-white hover:bg-purple-50 text-purple-700 text-xs font-bold px-3 py-1.5"
        >
          <ClipboardList className="w-3.5 h-3.5" /> Segédlet
        </button>
      )}
      {onOpenTheory && (
        <button
          type="button"
          onClick={onOpenTheory}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold px-3 py-1.5"
        >
          <BookOpen className="w-3.5 h-3.5" /> Tananyag
        </button>
      )}
    </div>
  );

  // ── 1. Szintválasztó ───────────────────────────────────────
  if (!level) {
    return (
      <div className="space-y-5">
        <div className="text-center space-y-1.5">
          {badge && (
            <span className="inline-block rounded-full bg-purple-100 text-purple-800 text-[10px] font-black uppercase tracking-widest px-3 py-1">
              {badge}
            </span>
          )}
          <h2 className="text-xl md:text-2xl font-black text-slate-900">{title}</h2>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        <div className="flex justify-center">{toolbar}</div>
        {sheet}
        <div className="grid md:grid-cols-3 gap-4">
          {([1, 2, 3] as Level[]).map((lv) => {
            const L = LEVELS[lv];
            const n = set[L.key].length;
            const b = best[`${storageKey}_${lv}`];
            return (
              <div key={lv} className={cn('rounded-2xl border-2 bg-white p-5 shadow-sm flex flex-col', L.ring)}>
                <div className="flex items-center justify-between mb-3">
                  <span className={cn('w-8 h-8 rounded-full text-white font-black flex items-center justify-center', L.num)}>{lv}</span>
                  <span className={cn('text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-50 border', L.ring, L.tone)}>
                    {n} kérdés
                  </span>
                </div>
                <div className="font-black text-slate-900">{L.title}</div>
                <div className="text-xs text-slate-500 mb-4">{L.subtitle}</div>
                <div className="mt-auto space-y-1.5 text-xs border-t pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Fókusz:</span>
                    <span className={cn('font-bold', L.tone)}>{L.focus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Legjobb eredmény:</span>
                    <span className="font-bold text-slate-700">{b !== undefined ? `${b}%` : 'még nincs'}</span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={n === 0}
                  onClick={() => start(lv)}
                  className={cn('mt-4 w-full rounded-xl text-white text-sm font-bold py-2.5 inline-flex items-center justify-center gap-1.5 transition disabled:opacity-40', L.btn)}
                >
                  {b !== undefined ? 'Újra' : 'Indítás'} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const L = LEVELS[level];

  // ── 3. Eredmény ────────────────────────────────────────────
  if (finished) {
    const pct = Math.round((score / items.length) * 100);
    const msg = pct >= 90 ? 'Kiváló! Ez felvételi szint.' : pct >= 70 ? 'Szép munka! Még egy kis gyakorlás, és tökéletes.' : pct >= 50 ? 'Jó úton jársz – nézd át a hibáidat!' : 'Érdemes újra átnézni a Tananyagot, aztán próbáld újra!';
    return (
      <div className="space-y-5 max-w-3xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-purple-700 to-indigo-800 text-white p-6 md:p-8 text-center shadow-lg">
          <Trophy className="w-10 h-10 mx-auto text-amber-300 mb-2" />
          <div className="text-xs font-black uppercase tracking-widest text-purple-200">{L.title}</div>
          <div className="text-4xl font-black mt-1">
            {score} / {items.length}
          </div>
          <div className="text-purple-100 mt-1">{pct}% • {msg}</div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => start(level)} className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2 text-sm font-bold">
              <RotateCcw className="w-4 h-4" /> Újra ez a szint
            </button>
            {level < 3 && (
              <button type="button" onClick={() => start((level + 1) as Level)} className="inline-flex items-center gap-1.5 rounded-xl bg-white text-purple-800 hover:bg-purple-50 px-4 py-2 text-sm font-bold">
                Következő szint <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button type="button" onClick={() => setLevel(null)} className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2 text-sm font-bold">
              Szintválasztás
            </button>
          </div>
        </div>

        {wrongOnes.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wide">Ezeket érdemes átnézni ({wrongOnes.length})</h3>
            {wrongOnes.map(({ q }) => (
              <div key={q.id} className="rounded-2xl border border-rose-200 bg-white p-4">
                <div className="text-[10px] font-black uppercase tracking-wider text-rose-600 mb-1">{q.questionTypeBadge}</div>
                <div className="text-sm font-semibold text-slate-800">
                  <InlineMarkdown>{q.question}</InlineMarkdown>
                </div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-sm text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span className="text-[11px] font-black uppercase tracking-wide text-emerald-700">Helyes válasz</span>
                  <span className="font-bold">
                    <InlineMarkdown>{q.options[q.correctAnswer]}</InlineMarkdown>
                  </span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  <InlineMarkdown>{q.explanation}</InlineMarkdown>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── 2. Kérdésnézet: kérdés | válaszok ──────────────────────
  return (
    <div className="space-y-4">
      {/* Felső sáv */}
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLevel(null)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold px-3 py-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Szintválasztás
          </button>
          <div className="flex rounded-xl bg-slate-100 p-0.5">
            {([1, 2, 3] as Level[]).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => lv !== level && start(lv)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[11px] font-bold transition',
                  lv === level ? cn('text-white', LEVELS[lv].num) : 'text-slate-500 hover:text-slate-800',
                )}
              >
                {['Könnyű', 'Közepes', 'Nehéz'][lv - 1]}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {toolbar}
          {streak >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold px-2.5 py-1.5">
              <Flame className="w-3.5 h-3.5" /> {streak}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold px-2.5 py-1.5">
            <Trophy className="w-3.5 h-3.5" /> {score} pont
          </span>
        </div>
      </div>

      {sheet}

      {/* Haladás */}
      <div>
        <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
          <span>{L.title}</span>
          <span className="tabular-nums">
            {index + 1} / {items.length}
          </span>
        </div>
        <div className="flex gap-1">
          {items.map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1.5 flex-1 rounded-full',
                answers[i] === true ? 'bg-emerald-500' : answers[i] === false ? 'bg-rose-400' : i === index ? 'bg-purple-400' : 'bg-slate-200',
              )}
            />
          ))}
        </div>
      </div>

      {/* Két oszlop */}
      <div className="grid md:grid-cols-2 gap-4 items-start">
        {/* Bal: kérdés + magyarázat */}
        <div className="space-y-3">
        <section className="rounded-2xl border-2 border-purple-200 bg-white shadow-sm overflow-hidden">
          <div className="px-4 py-2.5 bg-purple-50 border-b border-purple-100 flex items-center gap-2">
            <span className="rounded-full bg-purple-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5">
              {index + 1}. kérdés
            </span>
            <span className="text-[11px] font-bold text-purple-800 truncate">{current.q.questionTypeBadge}</span>
          </div>
          <div className="p-5 space-y-4">
            <div className="text-[15px] md:text-base font-semibold text-slate-800 leading-relaxed">
              <InlineMarkdown>{current.q.question}</InlineMarkdown>
            </div>
            {current.q.figure && (
              <div className="flex justify-center rounded-xl bg-slate-50 border border-slate-100 p-3 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:max-h-[240px]">
                {current.q.figure}
              </div>
            )}
          </div>
        </section>

          {isChecked && (
            <div
              className={cn(
                'rounded-2xl border-2 p-4 animate-slide-up',
                isRight ? 'border-emerald-300 bg-emerald-50/70' : 'border-rose-300 bg-rose-50/70',
              )}
            >
              <div className={cn('flex items-center gap-1.5 text-sm font-black mb-1', isRight ? 'text-emerald-800' : 'text-rose-800')}>
                {isRight ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {isRight ? 'Helyes! 🎉' : 'Nem ez a jó válasz.'}
              </div>
              <div className="text-sm text-slate-700 leading-relaxed">
                <InlineMarkdown>{current.q.explanation}</InlineMarkdown>
              </div>
            </div>
          )}
        </div>

        {/* Jobb: válaszok + visszajelzés */}
        <section className="space-y-3">
          <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 px-1">Válaszd ki a helyes választ</div>
          <div className="grid gap-2.5">
            {current.order.map((orig, pos) => {
              const correct = orig === current.q.correctAnswer;
              const chosen = picked === pos;
              return (
                <button
                  key={pos}
                  type="button"
                  disabled={isChecked}
                  onClick={() => choose(pos)}
                  className={cn(
                    'w-full text-left rounded-2xl border-2 px-4 py-3 flex items-center gap-3 transition',
                    !isChecked && 'border-slate-200 bg-white hover:border-purple-400 hover:bg-purple-50/40',
                    isChecked && correct && 'border-emerald-500 bg-emerald-50',
                    isChecked && chosen && !correct && 'border-rose-400 bg-rose-50',
                    isChecked && !chosen && !correct && 'border-slate-100 bg-white opacity-50',
                  )}
                >
                  <span
                    className={cn(
                      'w-8 h-8 shrink-0 rounded-xl flex items-center justify-center text-sm font-black',
                      !isChecked && 'bg-purple-100 text-purple-700',
                      isChecked && correct && 'bg-emerald-500 text-white',
                      isChecked && chosen && !correct && 'bg-rose-500 text-white',
                      isChecked && !chosen && !correct && 'bg-slate-100 text-slate-400',
                    )}
                  >
                    {LETTERS[pos]}
                  </span>
                  <span className="flex-1 text-[15px] font-semibold text-slate-800">
                    <InlineMarkdown>{current.q.options[orig]}</InlineMarkdown>
                  </span>
                  {isChecked && correct && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {isChecked && chosen && !correct && <XCircle className="w-5 h-5 text-rose-500 shrink-0" />}
                </button>
              );
            })}
          </div>

          {isChecked ? (
            <button
              type="button"
              onClick={next}
              className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 inline-flex items-center justify-center gap-2 shadow"
            >
              {index + 1 < items.length ? 'Következő kérdés' : 'Eredmény'} <ArrowRight className="w-4 h-4" />
              <span className="text-[10px] font-semibold opacity-70">(Enter)</span>
            </button>
          ) : (
            <div className="text-[11px] text-slate-400 text-center">Billentyűzettel is válaszolhatsz: 1–4 vagy A–D</div>
          )}
        </section>
      </div>
    </div>
  );
}
