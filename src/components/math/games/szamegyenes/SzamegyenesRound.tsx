import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { MathText } from '../villamszamolas/MathText';
import { CountdownScreen, RoundHeader } from '../shared/RoundChrome';
import { roundResult, roundStats, useRoundClock, type ScoredItem } from '../shared/roundClock';
import { levelTypeId } from '../shared/gameMeta';
import type { RoundProps } from '../shared/types';
import { fmtAt, isGood, itemStream, parseNumberInput, pointsFor, posOf, relError, valueAt, type NLItem } from './engine/items';
import { ItemPrompt, NumberLineTrack } from './NumberLineTrack';

const FEEDBACK_MS = 1600;

export function SzamegyenesRound({ seed, level, topics, durationSec, countdownSec = 3, onProgress, onFinish, onQuit, badge }: RoundProps) {
  const next = useRef(itemStream(seed, level, false, topics));
  const [item, setItem] = useState<NLItem>(() => next.current());
  const [marker, setMarker] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<{ points: number; err: number; answerPos: number; text: string } | null>(null);
  const items = useRef<ScoredItem[]>([]);
  const shownAt = useRef(performance.now());
  const advanceTimer = useRef<number | null>(null);

  const clock = useRoundClock(durationSec, countdownSec, () => {
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    onFinish(roundResult(items.current, durationSec, levelTypeId('szamegyenes', level)));
  });

  useEffect(() => () => {
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
  }, []);

  const advance = () => {
    if (advanceTimer.current !== null) window.clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
    setItem(next.current());
    setMarker(null);
    setTyped('');
    setResult(null);
    shownAt.current = performance.now();
  };

  const submit = () => {
    if (result || clock.phase !== 'playing') return;
    let answer: number | null;
    if (item.kind === 'place') answer = marker === null ? null : valueAt(item, marker);
    else answer = parseNumberInput(typed);
    if (answer === null) return;
    const err = relError(item, answer);
    const points = pointsFor(err);
    const given = item.kind === 'place' ? fmtAt(item, answer) : typed.trim();
    items.current.push({
      typeId: levelTypeId('szamegyenes', level),
      prompt: item.kind === 'place' ? `Hol van a(z) ${item.label}? (${item.minLabel} … ${item.maxLabel})` : `Mennyi a jelölt szám? (${item.minLabel} … ${item.maxLabel})`,
      given,
      correct: item.label,
      ok: isGood(err),
      ms: performance.now() - shownAt.current,
      points,
    });
    onProgress?.(roundStats(items.current));
    const pct = Math.round(err * 1000) / 10;
    setResult({
      points,
      err,
      answerPos: posOf(item, answer),
      text: err < 0.002 ? 'Telitalálat!' : `${String(pct).replace('.', ',')}%-kal mellé`,
    });
    advanceTimer.current = window.setTimeout(advance, FEEDBACK_MS);
  };

  // billentyűzet: nyilak a jelölőhöz, Enter
  const ref = useRef({ submit, advance, item, marker, result });
  ref.current = { submit, advance, item, marker, result };
  useEffect(() => {
    if (clock.phase !== 'playing') return;
    const fn = (e: KeyboardEvent) => {
      const h = ref.current;
      if (e.key === 'Enter') {
        if (h.result) h.advance();
        else h.submit();
        e.preventDefault();
      } else if (h.item.kind === 'place' && !h.result && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const step = (e.shiftKey ? 0.05 : 0.005) * (e.key === 'ArrowLeft' ? -1 : 1);
        setMarker(Math.max(0, Math.min(1, (h.marker ?? 0.5) + step)));
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [clock.phase]);

  if (clock.phase === 'countdown') return <CountdownScreen n={clock.countdown} badge={badge} />;

  const score = roundStats(items.current).score;
  const truthPos = posOf(item, item.value);

  return (
    <div className="max-w-4xl mx-auto w-full space-y-4">
      <RoundHeader remainingMs={clock.remainingMs} durationSec={durationSec} score={score} badge={badge} onQuit={onQuit} />
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4 text-center">
        <ItemPrompt item={item} />
        <NumberLineTrack
          item={item}
          marker={item.kind === 'place' ? (result ? result.answerPos : marker) : result ? result.answerPos : null}
          truth={item.kind === 'read' || result ? truthPos : null}
          truthLabel={result ? item.label : null}
          onPick={item.kind === 'place' && !result ? setMarker : undefined}
        />
        {item.kind === 'read' && !result && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex justify-center gap-2"
          >
            <Input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoFocus
              inputMode="decimal"
              placeholder="pl. 35 vagy 2,4 vagy 3/4"
              aria-label="A jelölt szám"
              className="h-12 max-w-[220px] text-center text-xl font-black rounded-xl"
            />
          </form>
        )}
        {result ? (
          <div className={cn('rounded-2xl px-4 py-3 font-black', result.points >= 7 ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : result.points > 0 ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300')}>
            +{result.points} pont · {result.text} · a helyes érték: <MathText text={item.label} />
            <Button variant="ghost" size="sm" onClick={advance} className="ml-2 rounded-xl font-bold">
              Tovább <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={submit}
              disabled={item.kind === 'place' ? marker === null : parseNumberInput(typed) === null}
              className="h-12 px-10 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-black"
            >
              <Check className="w-5 h-5 mr-2" /> {item.kind === 'place' ? 'Itt van!' : 'Kész'}
            </Button>
            <p className="text-xs text-slate-400">
              {item.kind === 'place' ? 'Koppints vagy húzd a jelölőt a számegyenesen (billentyűzet: ← →, Shift = nagy lépés, Enter).' : 'Írd be a becslésedet, majd Enter.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
