import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, XCircle, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import type { PracticeQuestion } from '../../admission/types';
import { findSubtopic, graduationTopics, subtopicNumber, visibleSubtopics } from '../registry';
import type { GradLevel } from '../types';
import { pdfUrl } from '../archive/ohExams';
import { logAnswers } from '../errorLog/errorLog';
import { OH_QUICK, examShortTitle, parseExamKey, taskRef, type OhQuickItem } from '../taskMap/ohTaskMap';

/**
 * Villámteszt: időre menő, vegyes rövid feladatsor.
 * Források: a középszintű OH-feladatsorok I. részének gépileg ellenőrizhető kérdései, valamint
 * a kész altémák gyakorló kvízeinek könnyű és közepes kérdései. Az eredmény a végén derül ki (vizsgaszerűen).
 */
export type QuickItem =
  | { kind: 'oh'; id: string; subtopic: string; seconds: number; item: OhQuickItem }
  | { kind: 'mc'; id: string; subtopic: string; seconds: number; q: PracticeQuestion; order: number[] };

type Source = 'oh' | 'quiz' | 'mixed';
type Answer = string | number | null;

export interface QuickTestResult {
  at: string;
  level: GradLevel;
  source: Source;
  score: number;
  total: number;
  /** elrontott vagy kihagyott kérdések azonosítói */
  missed: string[];
}

const HISTORY_KEY = 'diakzona_grad_quicktest_history';
const readHistory = (): QuickTestResult[] => {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) ?? '[]');
  } catch {
    return [];
  }
};
const pushHistory = (r: QuickTestResult) => {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify([...readHistory(), r].slice(-20)));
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

/** Számválasz értelmezése: tizedesvessző, szóköz, mértékegység és p/q tört megengedett. */
export function parseNumber(raw: string): number | null {
  const s = raw.trim().replace(/\s+/g, '').replace(',', '.').replace(/[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ°%²³]+$/u, '');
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
const huNum = (v: string) => {
  const [i, d] = v.split('.');
  const int = i.replace('-', '').length > 4 ? i.replace(/B(?=(d{3})+(?!d))/g, ' ') : i;
  return d ? `${int},${d}` : int;
};

const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

function buildPools(level: GradLevel) {
  const oh: QuickItem[] =
    level === 'kozep'
      ? OH_QUICK.map((item) => ({ kind: 'oh' as const, id: `oh:${item.id}`, subtopic: item.subtopic, seconds: Math.max(60, item.points * 75), item }))
      : [];
  const quiz: QuickItem[] = graduationTopics.flatMap((t) =>
    visibleSubtopics(t, level).flatMap((s) => {
      const set = s.practiceQuiz?.[level];
      if (!set) return [];
      return [...set.easy, ...set.medium].map((q) => ({
        kind: 'mc' as const,
        id: `quiz:${s.id}:${q.id}`,
        subtopic: s.id,
        seconds: 60,
        q,
        order: shuffle(q.options.map((_, i) => i)),
      }));
    }),
  );
  return { oh, quiz };
}

/** Egy kérdés visszakeresése az azonosítójából (hibanapló): „oh:…” vagy „quiz:{altéma}:{kérdés}”. */
export function resolveQuickItem(id: string, level: GradLevel): QuickItem | null {
  if (id.startsWith('oh:')) {
    const item = OH_QUICK.find((q) => `oh:${q.id}` === id);
    return item ? { kind: 'oh', id, subtopic: item.subtopic, seconds: Math.max(60, item.points * 75), item } : null;
  }
  if (id.startsWith('quiz:')) {
    const [, subId, qId] = id.split(':');
    const set = findSubtopic(subId)?.subtopic.practiceQuiz?.[level];
    const q = set && [...set.easy, ...set.medium, ...set.hard].find((x) => x.id === qId);
    return q ? { kind: 'mc', id, subtopic: subId, seconds: 60, q, order: shuffle(q.options.map((_, i) => i)) } : null;
  }
  return null;
}

function SubtopicLabel({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  const f = findSubtopic(id);
  if (!f) return null;
  return (
    <button onClick={() => onOpen(id)} className="text-xs font-bold text-purple-700 hover:underline text-left">
      {subtopicNumber(f.topic, f.subtopic)} {f.subtopic.shortTitle ?? f.subtopic.title}
    </button>
  );
}

export function QuickTest({
  level,
  onOpenSubtopic,
  onFinish,
  fixedItems,
  onClose,
}: {
  level: GradLevel;
  onOpenSubtopic: (subtopicId: string) => void;
  onFinish?: (r: QuickTestResult, items: QuickItem[], answers: Answer[]) => void;
  /** Rögzített kérdéssor (pl. „Hibáim gyakorlása”): beállítás nélkül indul, és nem kerül az előzmények közé. */
  fixedItems?: QuickItem[];
  onClose?: () => void;
}) {
  const pools = useMemo(() => buildPools(level), [level]);
  const defaultSource: Source = pools.oh.length >= 10 ? 'oh' : 'quiz';
  const [source, setSource] = useState<Source>(defaultSource);
  const [count, setCount] = useState(10);
  const [phase, setPhase] = useState<'setup' | 'run' | 'done'>('setup');
  const [items, setItems] = useState<QuickItem[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(0);
  const [history, setHistory] = useState<QuickTestResult[]>(readHistory);

  const pool = source === 'oh' ? pools.oh : source === 'quiz' ? pools.quiz : [...pools.oh, ...pools.quiz];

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
      pushHistory(r);
      setHistory(readHistory());
    }
    logAnswers(level, items.map((it, i) => ({ id: it.id, subtopic: it.subtopic, correct: isCorrect(it, answers[i]) })));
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
    const sources: { id: Source; label: string; desc: string; n: number }[] = [
      { id: 'oh', label: 'Érettségi I. rész', desc: 'Valódi OH-feladatok 2020–2026-ból, számmal felelsz.', n: pools.oh.length },
      { id: 'quiz', label: 'Gyakorló kvízek', desc: 'Feleletválasztós kérdések a kész altémákból.', n: pools.quiz.length },
      { id: 'mixed', label: 'Vegyes', desc: 'A kettő együtt.', n: pools.oh.length + pools.quiz.length },
    ];
    const last = history.filter((h) => h.level === level).slice(-5).reverse();
    return (
      <div className="p-6 max-w-3xl mx-auto w-full space-y-5 text-left">
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 md:p-6">
          <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
            <Zap className="w-5 h-5 text-amber-500" /> Villámteszt
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            Rövid, időre menő vegyes feladatsor, mint az írásbeli első része. A feladatok vegyesen jönnek a témakörökből, és csak a végén
            derül ki, melyik lett jó.
          </p>
          <div className="grid gap-2 sm:grid-cols-3 mb-4">
            {sources
              .filter((s) => s.id !== 'oh' || level === 'kozep')
              .filter((s) => s.id !== 'mixed' || level === 'kozep')
              .map((s) => (
                <button
                  key={s.id}
                  disabled={s.n === 0}
                  onClick={() => setSource(s.id)}
                  className={cn(
                    'rounded-xl border p-3 text-left transition-colors disabled:opacity-40',
                    source === s.id ? 'border-amber-400 bg-amber-100' : 'border-slate-200 bg-white hover:border-amber-300',
                  )}
                >
                  <div className="text-sm font-black text-slate-800">{s.label}</div>
                  <div className="text-xs text-slate-600">{s.desc}</div>
                  <div className="text-[11px] font-bold text-slate-400 mt-1">{s.n} kérdés</div>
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
          {level === 'emelt' && (
            <p className="text-xs text-slate-500 mt-3">Emelt szinten nincs rövid válaszos rész, ezért itt a gyakorló kvízek kérdései jönnek.</p>
          )}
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
                    <SubtopicLabel id={it.subtopic} onOpen={onOpenSubtopic} />
                    {it.kind === 'oh' && (
                      <a
                        href={pdfUrl(parseExamKey(it.item.exam), 'ut')}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-slate-500 hover:text-amber-700 hover:underline"
                      >
                        OH {examShortTitle(it.item.exam)}, {taskRef(it.item.n, '')} feladat – útmutató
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
        <div className="text-base text-slate-800 mb-4 leading-relaxed">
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
                    'rounded-xl border px-4 py-2.5 text-left text-sm transition-colors',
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
