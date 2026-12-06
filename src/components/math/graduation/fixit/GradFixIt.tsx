import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, SearchCheck, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import { findSubtopic, graduationTopics, subtopicNumber } from '../registry';
import type { GradLevel } from '../types';
// Generálja: scratch/erettsegi/fixit/build-fixit.mjs (ágensek + check.mjs).
import ITEMS from './fixitItems.json';

/** „Javítsd ki!”: egy kitalált diák lépésenkénti megoldása, benne pontosan egy hibás lépéssel. */
export interface FixItItem {
  id: string;
  subtopic: string;
  levels: GradLevel[];
  title: string;
  errorType: string;
  problem: string;
  steps: string[];
  wrongStep: number;
  options: string[];
  correctOption: number;
  explanation: string;
}

export const FIXIT_ITEMS = ITEMS as FixItItem[];
export const fixItCount = (subtopicId: string, level: GradLevel) =>
  FIXIT_ITEMS.filter((i) => i.subtopic === subtopicId && i.levels.includes(level)).length;

const DONE_KEY = 'diakzona_grad_fixit_done';
const readDone = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(DONE_KEY) ?? '[]');
  } catch {
    return [];
  }
};
const markDone = (id: string) => {
  try {
    localStorage.setItem(DONE_KEY, JSON.stringify([...new Set([...readDone(), id])]));
  } catch {
    /* privát mód */
  }
};

const shuffle = <T,>(a: T[]): T[] => [...a].sort(() => Math.random() - 0.5);
const MAX_GUESSES = 2;

export function GradFixIt({
  level,
  initialSubtopic,
  onOpenSubtopic,
}: {
  level: GradLevel;
  initialSubtopic?: string;
  onOpenSubtopic: (subtopicId: string) => void;
}) {
  const [topicFilter, setTopicFilter] = useState<string>(() => (initialSubtopic ? findSubtopic(initialSubtopic)?.topic.id ?? 'all' : 'all'));
  const [subFilter, setSubFilter] = useState<string | undefined>(initialSubtopic);
  const [done, setDone] = useState<string[]>(readDone);

  const pool = useMemo(
    () =>
      FIXIT_ITEMS.filter((i) => {
        if (!i.levels.includes(level)) return false;
        if (subFilter) return i.subtopic === subFilter;
        if (topicFilter === 'all') return true;
        return findSubtopic(i.subtopic)?.topic.id === topicFilter;
      }),
    [level, topicFilter, subFilter],
  );

  const pickNext = (exclude?: string) => {
    const fresh = pool.filter((i) => !done.includes(i.id) && i.id !== exclude);
    const from = fresh.length ? fresh : pool.filter((i) => i.id !== exclude);
    return from.length ? from[Math.floor(Math.random() * from.length)] : pool[0];
  };

  const [current, setCurrent] = useState<FixItItem | undefined>(() => pickNext());
  const [guesses, setGuesses] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [order, setOrder] = useState<number[]>(() => shuffle([0, 1, 2]));

  const load = (it: FixItItem | undefined) => {
    setCurrent(it);
    setGuesses([]);
    setFound(false);
    setPicked(null);
    setOrder(shuffle([0, 1, 2]));
  };

  // szűrőváltáskor új feladat
  const changeFilter = (topic: string) => {
    setTopicFilter(topic);
    setSubFilter(undefined);
    const next = FIXIT_ITEMS.filter((i) => i.levels.includes(level) && (topic === 'all' || findSubtopic(i.subtopic)?.topic.id === topic));
    load(next[Math.floor(Math.random() * next.length)]);
  };

  const topics = graduationTopics.filter((t) => FIXIT_ITEMS.some((i) => i.levels.includes(level) && findSubtopic(i.subtopic)?.topic.id === t.id));
  const doneInPool = pool.filter((i) => done.includes(i.id)).length;

  const clickStep = (i: number) => {
    if (!current || found || guesses.includes(i)) return;
    if (i === current.wrongStep) setFound(true);
    else {
      const g = [...guesses, i];
      setGuesses(g);
      if (g.length >= MAX_GUESSES) setFound(true);
    }
  };

  const choose = (opt: number) => {
    if (!current || picked !== null) return;
    setPicked(opt);
    if (opt === current.correctOption && guesses.length === 0) {
      markDone(current.id);
      setDone(readDone());
    }
  };

  const sub = current ? findSubtopic(current.subtopic) : undefined;

  return (
    <div className="p-6 max-w-3xl mx-auto w-full space-y-5 text-left">
      <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-5 md:p-6">
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
          <SearchCheck className="w-5 h-5 text-sky-600" /> Javítsd ki!
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Egy diák megoldásában pontosan egy lépés hibás. Bökj rá a hibás lépésre, aztán válaszd ki, hogyan lett volna helyes!
          A tipikus hibák felismerése a saját dolgozatodban is pontot ment.
        </p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <select
            value={subFilter ? `sub:${subFilter}` : topicFilter}
            onChange={(e) => changeFilter(e.target.value.startsWith('sub:') ? topicFilter : e.target.value)}
            className="rounded-lg border border-slate-300 px-2 py-1.5 font-bold text-slate-700 bg-white"
          >
            <option value="all">Minden témakör</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
            {subFilter && sub && <option value={`sub:${subFilter}`}>Csak: {sub.subtopic.shortTitle ?? sub.subtopic.title}</option>}
          </select>
          <span className="text-xs font-bold text-slate-500">
            Elsőre megtalálva: {doneInPool} / {pool.length}
          </span>
        </div>
      </div>

      {!current ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
          Ehhez a szűréshez még nincs feladat.
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {sub && (
              <button onClick={() => onOpenSubtopic(current.subtopic)} className="text-xs font-bold text-purple-700 hover:underline">
                {subtopicNumber(sub.topic, sub.subtopic)} {sub.subtopic.shortTitle ?? sub.subtopic.title}
              </button>
            )}
            {found && <span className="text-[11px] font-black uppercase tracking-wide text-sky-700 bg-sky-100 rounded-full px-2 py-0.5">{current.errorType}</span>}
          </div>
          <h3 className="font-black text-slate-800">{current.title}</h3>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-800">
            <InlineMarkdown>{current.problem}</InlineMarkdown>
          </div>

          <div>
            <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">
              {found ? 'A hibás lépés:' : `Melyik lépés hibás? ${guesses.length ? `(még ${MAX_GUESSES - guesses.length} tipped van)` : ''}`}
            </div>
            <ol className="space-y-2">
              {current.steps.map((s, i) => {
                const isWrong = found && i === current.wrongStep;
                const missedGuess = guesses.includes(i);
                return (
                  <li key={i}>
                    <button
                      onClick={() => clickStep(i)}
                      disabled={found || missedGuess}
                      className={cn(
                        'w-full flex gap-3 items-start rounded-xl border px-3 py-2.5 text-left text-sm transition-colors',
                        isWrong
                          ? 'border-rose-300 bg-rose-50'
                          : missedGuess
                            ? 'border-emerald-200 bg-emerald-50/50 text-slate-500'
                            : found
                              ? 'border-slate-100 text-slate-500'
                              : 'border-slate-200 hover:border-sky-300 hover:bg-sky-50',
                      )}
                    >
                      <span
                        className={cn(
                          'w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0',
                          isWrong ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-600',
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="flex-1">
                        <InlineMarkdown>{s}</InlineMarkdown>
                        {missedGuess && <span className="block text-xs text-emerald-700 mt-0.5">Ez a lépés helyes.</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            {found && guesses.length >= MAX_GUESSES && !guesses.includes(current.wrongStep) && (
              <p className="text-xs text-rose-600 mt-2">Most nem találtad meg – a hibás lépést pirossal jelöltük.</p>
            )}
          </div>

          {found && (
            <div>
              <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">Hogyan lett volna helyes a {current.wrongStep + 1}. lépés?</div>
              <div className="grid gap-2">
                {order.map((o) => {
                  const right = o === current.correctOption;
                  return (
                    <button
                      key={o}
                      onClick={() => choose(o)}
                      disabled={picked !== null}
                      className={cn(
                        'rounded-xl border px-4 py-2.5 text-left text-sm transition-colors',
                        picked === null
                          ? 'border-slate-200 hover:border-sky-300 hover:bg-sky-50'
                          : right
                            ? 'border-emerald-300 bg-emerald-50'
                            : picked === o
                              ? 'border-rose-300 bg-rose-50'
                              : 'border-slate-100 text-slate-400',
                      )}
                    >
                      <InlineMarkdown>{current.options[o]}</InlineMarkdown>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {picked !== null && (
            <div className={cn('rounded-xl border p-4 text-sm', picked === current.correctOption ? 'border-emerald-200 bg-emerald-50' : 'border-rose-200 bg-rose-50')}>
              <div className="flex items-center gap-2 font-black mb-1">
                {picked === current.correctOption ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Helyes javítás!
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600" /> Nem ez a jó javítás.
                  </>
                )}
              </div>
              <div className="text-slate-700">
                <InlineMarkdown>{current.explanation}</InlineMarkdown>
              </div>
            </div>
          )}

          {picked !== null && (
            <div className="flex justify-end">
              <button
                onClick={() => load(pickNext(current.id))}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold flex items-center gap-2"
              >
                Következő feladat <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
