import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Delete, Eraser } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MathText } from '../villamszamolas/MathText';
import { CountdownScreen, RoundHeader } from '../shared/RoundChrome';
import { roundResult, roundStats, useRoundClock, type ScoredItem } from '../shared/roundClock';
import { levelTypeId } from '../shared/gameMeta';
import type { RoundProps } from '../shared/types';
import { canAppend, fracEq, fracNum, fracText, parseTokens, type Op, type Token } from './engine/expr';
import { LEVEL_BY_N, MAX_EXTRA, POINTS_EXTRA, POINTS_FIRST, nearPoints, puzzleStream, type Puzzle } from './engine/puzzles';

const OPS: { op: Op; label: string; key: string[] }[] = [
  { op: '+', label: '+', key: ['+'] },
  { op: '-', label: '−', key: ['-'] },
  { op: '*', label: '·', key: ['*', 'x', 'X'] },
  { op: '/', label: ':', key: ['/', ':'] },
];
const OP_LABEL: Record<Op, string> = { '+': '+', '-': '−', '*': '·', '/': ':' };

type Feedback = { tone: 'ok' | 'bad' | 'info'; text: string } | null;

export function tokensText(tokens: Token[], p: Puzzle): string {
  return tokens
    .map((t) => (t.t === 'card' ? (p.cards[t.i].n < 0 ? `(${fracText(p.cards[t.i])})` : fracText(p.cards[t.i])) : t.t === 'op' ? OP_LABEL[t.op] : t.t))
    .join(' ');
}

export const puzzlePrompt = (p: Puzzle) => `Cél: ${fracText(p.target)} · kártyák: ${p.cards.map(fracText).join(', ')}`;

export function KirakoRound({ seed, level, durationSec, countdownSec = 3, onProgress, onFinish, onQuit, badge }: RoundProps) {
  const spec = LEVEL_BY_N[level] ?? LEVEL_BY_N[5];
  const nextPuzzle = useRef(puzzleStream(seed, level));
  const [puzzle, setPuzzle] = useState<Puzzle>(() => nextPuzzle.current());
  const [tokens, setTokens] = useState<Token[]>([]);
  const [found, setFound] = useState<{ canon: string; text: string }[]>([]);
  const [best, setBest] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [prev, setPrev] = useState<{ puzzle: Puzzle; found: string[] } | null>(null);
  const items = useRef<ScoredItem[]>([]);
  const shownAt = useRef(performance.now());
  const firstOkMs = useRef<number | null>(null);
  const state = useRef({ puzzle, found, best });
  state.current = { puzzle, found, best };

  const currentPoints = (f: { length: number }, b: number | null, p: Puzzle) =>
    f.length > 0 ? POINTS_FIRST + POINTS_EXTRA * Math.min(MAX_EXTRA, f.length - 1) : nearPoints(b, p.target);

  /** Az aktuális feladvány lezárása (pontozás); `force`: akkor is, ha nem próbálkozott. */
  const closePuzzle = useCallback((force: boolean): boolean => {
    const { puzzle: p, found: f, best: b } = state.current;
    if (!force && f.length === 0 && b === null) return false;
    const pts = currentPoints(f, b, p);
    items.current.push({
      typeId: levelTypeId('kirako', level),
      prompt: puzzlePrompt(p),
      given: f.length ? f.map((x) => x.text).join('  |  ') : b !== null ? `legközelebb: ${String(b).replace('.', ',')}` : '–',
      correct: p.solutions.slice(0, 3).join('  |  ') + (p.solutions.length > 3 ? `  (+${p.solutions.length - 3} további)` : ''),
      ok: f.length > 0,
      ms: firstOkMs.current ?? performance.now() - shownAt.current,
      skipped: f.length === 0 && b === null,
      points: pts,
    });
    return true;
  }, [level]);

  const clock = useRoundClock(durationSec, countdownSec, () => {
    closePuzzle(false);
    onFinish(roundResult(items.current, durationSec, levelTypeId('kirako', level)));
  });

  const goNext = () => {
    closePuzzle(true);
    onProgress?.(roundStats(items.current));
    setPrev({ puzzle, found: found.map((x) => x.canon) });
    const p = nextPuzzle.current();
    setPuzzle(p);
    setTokens([]);
    setFound([]);
    setBest(null);
    setFeedback(null);
    shownAt.current = performance.now();
    firstOkMs.current = null;
  };

  const push = (t: Token) => {
    if (!canAppend(tokens, t)) return;
    setTokens([...tokens, t]);
    setFeedback(null);
  };

  const check = () => {
    const r = parseTokens(tokens, puzzle.cards);
    if (!('node' in r)) {
      setFeedback({ tone: 'info', text: r.reason === 'div0' ? 'Nullával nem lehet osztani!' : 'A kifejezés még nem teljes.' });
      return;
    }
    const full = (1 << puzzle.cards.length) - 1;
    if (spec.mustUseAll && r.node.mask !== full) {
      setFeedback({ tone: 'info', text: 'Ezen a szinten minden kártyát fel kell használni!' });
      return;
    }
    const v = r.node.value;
    if (fracEq(v, puzzle.target)) {
      if (found.some((f) => f.canon === r.node.canon)) {
        setFeedback({ tone: 'info', text: 'Ezt a megoldást már megtaláltad – keress egy másikat!' });
        return;
      }
      const nf = [...found, { canon: r.node.canon, text: r.node.text }];
      if (firstOkMs.current === null) firstOkMs.current = performance.now() - shownAt.current;
      setFound(nf);
      setTokens([]);
      const extra = nf.length - 1;
      setFeedback({
        tone: 'ok',
        text:
          nf.length === 1
            ? `Pontos! +${POINTS_FIRST} pont. Ha találsz egy másik megoldást, +${POINTS_EXTRA}.`
            : extra <= MAX_EXTRA
              ? `Újabb megoldás! +${POINTS_EXTRA} pont.`
              : 'Újabb megoldás! (Feladványonként legfeljebb 2 extra jár pontért.)',
      });
      onProgress?.({ ...roundStats(items.current), score: roundStats(items.current).score + currentPoints(nf, best, puzzle) });
      return;
    }
    const num = fracNum(v);
    const diff = num - fracNum(puzzle.target);
    if (best === null || Math.abs(num - fracNum(puzzle.target)) < Math.abs(best - fracNum(puzzle.target))) setBest(num);
    const d = Math.abs(diff);
    const dText = Number.isInteger(d) ? String(d) : d.toFixed(2).replace('.', ',');
    setFeedback({ tone: 'bad', text: `Ez ${fracText(v)} – ${dText}-${d === 1 ? 'gyel' : 'vel'} ${diff > 0 ? 'több' : 'kevesebb'} a célnál.` });
  };

  // billentyűzet: 1–5 kártya, műveleti jelek, zárójel, Backspace, Esc, Enter, N
  const handlers = useRef({ push, check, goNext, setTokens, tokens });
  handlers.current = { push, check, goNext, setTokens, tokens };
  useEffect(() => {
    if (clock.phase !== 'playing') return;
    const fn = (e: KeyboardEvent) => {
      const h = handlers.current;
      const n = Number(e.key);
      if (n >= 1 && n <= 5) h.push({ t: 'card', i: n - 1 });
      else if (e.key === '(' || e.key === ')') h.push({ t: e.key });
      else if (e.key === 'Backspace') h.setTokens(h.tokens.slice(0, -1));
      else if (e.key === 'Escape') h.setTokens([]);
      else if (e.key === 'Enter') h.check();
      else if (e.key === 'n' || e.key === 'N') h.goNext();
      else {
        const op = OPS.find((o) => o.key.includes(e.key));
        if (op) h.push({ t: 'op', op: op.op });
        else return;
      }
      e.preventDefault();
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [clock.phase]);

  if (clock.phase === 'countdown') return <CountdownScreen n={clock.countdown} badge={badge} />;

  const parsed = parseTokens(tokens, puzzle.cards);
  const used = new Set(tokens.filter((t) => t.t === 'card').map((t) => (t as { i: number }).i));
  const score = roundStats(items.current).score + (found.length ? currentPoints(found, best, puzzle) : 0);

  return (
    <div className="max-w-3xl mx-auto w-full space-y-4">
      <RoundHeader remainingMs={clock.remainingMs} durationSec={durationSec} score={score} badge={badge} onQuit={onQuit} />

      {prev && (
        <details className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-3 py-2 text-sm">
          <summary className="cursor-pointer font-bold text-slate-600 dark:text-slate-300">
            Az előző feladvány ({fracText(prev.puzzle.target)}) megoldásai: {prev.puzzle.solutions.length} db
          </summary>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {prev.puzzle.solutions.slice(0, 24).map((s) => (
              <li key={s} className="rounded-lg bg-white dark:bg-slate-800 px-2 py-1 font-mono text-xs">
                <MathText text={s} />
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
        <div className="text-center">
          <p className="text-xs font-black uppercase tracking-wider text-slate-500">Rakd ki ezt a számot</p>
          <div className="text-6xl sm:text-7xl font-black text-teal-600 dark:text-teal-400 tabular-nums" aria-label="Célszám">
            <MathText text={fracText(puzzle.target)} />
          </div>
          {spec.mustUseAll && <p className="text-xs font-bold text-amber-700 dark:text-amber-400">Minden kártyát használj fel!</p>}
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {puzzle.cards.map((card, i) => (
            <button
              key={i}
              type="button"
              disabled={used.has(i)}
              onClick={() => push({ t: 'card', i })}
              aria-label={`${i + 1}. kártya: ${fracText(card)}`}
              className={cn(
                'relative h-20 w-16 sm:h-24 sm:w-20 rounded-2xl border-2 text-3xl sm:text-4xl font-black shadow-sm transition-all',
                used.has(i)
                  ? 'border-slate-200 bg-slate-100 text-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-600 scale-95'
                  : 'border-teal-300 bg-gradient-to-b from-white to-teal-50 text-slate-900 hover:-translate-y-0.5 hover:shadow-md dark:from-slate-800 dark:to-teal-950/40 dark:border-teal-700 dark:text-white',
              )}
            >
              <span className="absolute top-1 left-1.5 text-[10px] font-bold text-slate-400">{i + 1}</span>
              <MathText text={fracText(card)} />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {OPS.filter((o) => spec.ops.includes(o.op)).map((o) => (
            <button
              key={o.op}
              type="button"
              onClick={() => push({ t: 'op', op: o.op })}
              className="h-12 w-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-2xl font-black hover:border-teal-400"
              aria-label={o.op === '*' ? 'szorzás' : o.op === '/' ? 'osztás' : o.op === '+' ? 'összeadás' : 'kivonás'}
            >
              {o.label}
            </button>
          ))}
          {level >= 4 &&
            (['(', ')'] as const).map((p) => (
              <button key={p} type="button" onClick={() => push({ t: p })} className="h-12 w-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-2xl font-black hover:border-teal-400">
                {p}
              </button>
            ))}
          <button type="button" onClick={() => setTokens(tokens.slice(0, -1))} className="h-12 w-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center" aria-label="Visszalépés">
            <Delete className="w-5 h-5" />
          </button>
          <button type="button" onClick={() => setTokens([])} className="h-12 w-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center" aria-label="Törlés">
            <Eraser className="w-5 h-5" />
          </button>
        </div>

        <div className="min-h-[64px] rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-wrap items-center justify-center gap-x-3 text-2xl sm:text-3xl font-black" aria-live="polite">
          {tokens.length === 0 ? (
            <span className="text-base font-semibold text-slate-400">Koppints a kártyákra és a jelekre (billentyűzet: 1–{puzzle.cards.length}, + − * /, Enter)</span>
          ) : (
            <>
              <MathText text={tokensText(tokens, puzzle)} />
              <span className="text-slate-400">= {parsed.ok ? <MathText text={fracText(parsed.node.value)} /> : '…'}</span>
            </>
          )}
        </div>

        {feedback && (
          <p
            className={cn(
              'text-center text-sm font-bold rounded-xl px-3 py-2',
              feedback.tone === 'ok' && 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
              feedback.tone === 'bad' && 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
              feedback.tone === 'info' && 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
            )}
          >
            {feedback.text}
          </p>
        )}

        {found.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5">
            {found.map((f) => (
              <span key={f.canon} className="rounded-lg bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 px-2 py-1 text-sm font-bold">
                ✓ <MathText text={f.text} />
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={check} disabled={tokens.length === 0} className="h-12 px-8 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-black">
            <Check className="w-5 h-5 mr-2" /> Ellenőrzés
          </Button>
          <Button variant="outline" onClick={goNext} className="h-12 rounded-xl font-bold">
            {found.length ? 'Következő feladvány' : 'Kihagyom'} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
