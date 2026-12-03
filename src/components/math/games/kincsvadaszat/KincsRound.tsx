import { useEffect, useRef, useState } from 'react';
import { Eye, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { CountdownScreen, RoundHeader } from '../shared/RoundChrome';
import { roundResult, roundStats, useRoundClock, type ScoredItem } from '../shared/roundClock';
import { levelTypeId } from '../shared/gameMeta';
import type { RoundProps } from '../shared/types';
import { CoordinatePlane, type PlaneMark } from './CoordinatePlane';
import { allPoints, failingClue, huntPoints, huntStream, MAX_WRONG, pt, remaining, type Hunt, type Pt } from './engine/clues';

const NEXT_MS = 1500;

export function KincsRound({ seed, level, durationSec, countdownSec = 3, onProgress, onFinish, onQuit, badge }: RoundProps) {
  const next = useRef(huntStream(seed, level));
  const [hunt, setHunt] = useState<Hunt>(() => next.current());
  const [shown, setShown] = useState(1);
  const [wrong, setWrong] = useState<Pt[]>([]);
  const freeHelp = level <= 6;
  const [helpOn, setHelpOn] = useState(freeHelp);
  const [helped, setHelped] = useState(false);
  const [outcome, setOutcome] = useState<{ found: boolean; points: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const items = useRef<ScoredItem[]>([]);
  const shownAt = useRef(performance.now());
  const timer = useRef<number | null>(null);
  const live = useRef({ hunt, shown, wrong, helped, outcome });
  live.current = { hunt, shown, wrong, helped, outcome };

  const record = (found: boolean, points: number) => {
    const { hunt: h, shown: s, wrong: w } = live.current;
    items.current.push({
      typeId: levelTypeId('kincs', level),
      prompt: h.clues.slice(0, s).map((c) => c.text).join(' '),
      given: found ? `megtaláltad ${s} nyommal${w.length ? `, ${w.length} rossz tippel` : ''}` : w.map((p) => pt(p.x, p.y)).join(', ') || '–',
      correct: `A kincs helye: ${pt(h.treasure.x, h.treasure.y)}`,
      ok: found,
      ms: performance.now() - shownAt.current,
      skipped: !found && w.length === 0,
      points,
    });
    onProgress?.(roundStats(items.current));
  };

  const clock = useRoundClock(durationSec, countdownSec, () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    // a megkezdett, de be nem fejezett kincs csak akkor számít, ha volt rá tipp
    if (!live.current.outcome && live.current.wrong.length > 0) record(false, 0);
    onFinish(roundResult(items.current, durationSec, levelTypeId('kincs', level)));
  });

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const advance = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setHunt(next.current());
    setShown(1);
    setWrong([]);
    setHelped(false);
    setHelpOn(freeHelp);
    setOutcome(null);
    setMessage(null);
    shownAt.current = performance.now();
  };

  const finishHunt = (found: boolean) => {
    const pts = found ? huntPoints(shown, wrong.length, helped) : 0;
    record(found, pts);
    setOutcome({ found, points: pts });
    timer.current = window.setTimeout(advance, NEXT_MS + (found ? 0 : 900));
  };

  const guess = (p: Pt) => {
    if (outcome || clock.phase !== 'playing') return;
    if (p.x === hunt.treasure.x && p.y === hunt.treasure.y) {
      setMessage(null);
      finishHunt(true);
      return;
    }
    if (wrong.some((w) => w.x === p.x && w.y === p.y)) return;
    const w = [...wrong, p];
    setWrong(w);
    const bad = failingClue(hunt.clues.slice(0, shown), p);
    setMessage(
      bad
        ? `A ${pt(p.x, p.y)} pont nem jó: nem teljesül, hogy „${bad.text}”`
        : `A ${pt(p.x, p.y)} pont minden eddigi nyomnak megfelel, de nem itt a kincs – kérj még egy nyomot!`,
    );
    if (w.length >= MAX_WRONG) {
      live.current.wrong = w;
      finishHunt(false);
    }
  };

  const toggleHelp = (on: boolean) => {
    setHelpOn(on);
    if (on && !freeHelp) setHelped(true);
  };

  if (clock.phase === 'countdown') return <CountdownScreen n={clock.countdown} badge={badge} />;

  const visible = hunt.clues.slice(0, shown);
  const cand = helpOn && !outcome ? remaining(allPoints(hunt.range), visible) : [];
  const marks: PlaneMark[] = wrong.map((p) => ({ p, kind: 'wrong' as const }));
  if (outcome) marks.push({ p: hunt.treasure, kind: outcome.found ? 'treasure' : 'lost' });
  const potential = huntPoints(shown, wrong.length, helped);

  return (
    <div className="max-w-5xl mx-auto w-full space-y-4">
      <RoundHeader remainingMs={clock.remainingMs} durationSec={durationSec} score={roundStats(items.current).score} badge={badge} onQuit={onQuit} />
      <div className="grid lg:grid-cols-[1fr_340px] gap-4 items-start">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 sm:p-4">
          <CoordinatePlane range={hunt.range} highlight={cand} marks={marks} onPick={outcome ? undefined : guess} />
        </div>
        <div className="space-y-3">
          <div className="rounded-3xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-4 space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">Nyomok ({shown} / {hunt.clues.length})</h3>
            <ol className="space-y-2">
              {visible.map((c, i) => (
                <li key={c.id} className="rounded-xl bg-white dark:bg-slate-900 border border-amber-100 dark:border-amber-900/50 px-3 py-2 text-sm font-bold text-slate-800 dark:text-slate-100 animate-in fade-in slide-in-from-top-1">
                  <span className="text-amber-600 mr-1">{i + 1}.</span> {c.text}
                </li>
              ))}
            </ol>
            <Button
              variant="outline"
              onClick={() => setShown(Math.min(hunt.clues.length, shown + 1))}
              disabled={shown >= hunt.clues.length || !!outcome}
              className="w-full h-11 rounded-xl font-bold border-amber-300"
            >
              <Lightbulb className="w-4 h-4 mr-2" /> Következő nyom (−2 pont)
            </Button>
          </div>
          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm font-bold cursor-pointer">
            <Switch checked={helpOn} onCheckedChange={toggleHelp} disabled={!!outcome} />
            <Eye className="w-4 h-4 text-amber-500" />
            Lehetséges helyek mutatása {freeHelp ? '' : '(−2 pont)'}
          </label>
          <p className="text-sm text-slate-500">
            Ha most megtalálod: <b className="text-slate-800 dark:text-slate-100">+{potential} pont</b>. Rossz tipp: −3 (legfeljebb {MAX_WRONG}).
          </p>
          {message && !outcome && <p className="rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 px-3 py-2 text-sm font-bold">{message}</p>}
          {outcome && (
            <div className={cn('rounded-2xl px-4 py-3 font-black', outcome.found ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800')}>
              {outcome.found ? `💰 Megtaláltad! +${outcome.points} pont` : `Ez most nem sikerült – a kincs itt volt: ${pt(hunt.treasure.x, hunt.treasure.y)}`}
              <Button variant="ghost" size="sm" onClick={advance} className="ml-2 rounded-xl font-bold">
                Tovább
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
