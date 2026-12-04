import { Crown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { knockoutRoundName, type KnockoutMatch, type KnockoutState, type Slot } from '../engine/tournament';

interface Props {
  state: KnockoutState;
  /** Folyó forduló élő pontszámai (uid → pont) – a még el nem dőlt párosításokhoz. */
  live?: { round: number; scores: Map<string, number> } | null;
  highlightUid?: string | null;
}

/** Ágrajz: fordulónként egy oszlop, párosítás-kártyákkal; a győztes kiemelve. */
export function BracketView({ state, live, highlightUid }: Props) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-3 min-w-max">
        {state.rounds.map((matches, ri) => (
          <div key={ri} className="flex flex-col w-44 sm:w-48">
            <p className="text-center text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">
              {knockoutRoundName(ri + 1, state.totalRounds)}
            </p>
            <div className="flex flex-col justify-around flex-1 gap-2">
              {matches.map((m) => (
                <MatchCard key={m.index} m={m} live={live?.round === m.round ? live.scores : null} highlightUid={highlightUid} />
              ))}
            </div>
          </div>
        ))}
        <div className="flex flex-col justify-center w-36">
          <p className="text-center text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">Bajnok</p>
          <div
            className={cn(
              'rounded-2xl border-2 px-3 py-3 text-center',
              state.champion
                ? 'border-amber-400 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-950/50 dark:to-orange-950/40'
                : 'border-dashed border-slate-300 dark:border-slate-700',
            )}
          >
            <Crown className={cn('w-6 h-6 mx-auto', state.champion ? 'text-amber-500' : 'text-slate-300')} />
            <p className="font-black text-sm truncate text-slate-800 dark:text-slate-100">{state.champion?.name ?? '?'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MatchCard({ m, live, highlightUid }: { m: KnockoutMatch; live: Map<string, number> | null; highlightUid?: string | null }) {
  const score = (s: Slot, fixed: number | null) => {
    if (!s) return null;
    if (m.status === 'done') return fixed;
    return live?.get(s.uid) ?? null;
  };
  return (
    <div
      className={cn(
        'rounded-xl border bg-white dark:bg-slate-900 text-sm overflow-hidden',
        m.status === 'ready' && live ? 'border-amber-400 shadow-sm shadow-amber-500/20' : 'border-slate-200 dark:border-slate-800',
      )}
    >
      <SeatLine slot={m.a} score={score(m.a, m.aScore)} winner={m.winner} status={m.status} highlightUid={highlightUid} />
      <div className="h-px bg-slate-100 dark:bg-slate-800" />
      <SeatLine slot={m.b} score={score(m.b, m.bScore)} winner={m.winner} status={m.status} highlightUid={highlightUid} />
    </div>
  );
}

function SeatLine({
  slot,
  score,
  winner,
  status,
  highlightUid,
}: {
  slot: Slot;
  score: number | null;
  winner: KnockoutMatch['winner'];
  status: KnockoutMatch['status'];
  highlightUid?: string | null;
}) {
  const decided = status === 'done' || status === 'bye';
  const won = decided && !!slot && winner?.uid === slot.uid;
  const lost = decided && !!slot && !won;
  return (
    <div
      className={cn(
        'flex items-center gap-2 px-2.5 py-1.5',
        won && 'bg-emerald-50 dark:bg-emerald-950/30 font-black',
        lost && 'opacity-50 line-through decoration-slate-400',
        slot && slot.uid === highlightUid && 'ring-2 ring-inset ring-amber-400',
      )}
    >
      <span className="flex-1 min-w-0 truncate">
        {slot === undefined ? <span className="text-slate-300">…</span> : slot === null ? <span className="text-xs italic text-slate-400">erőnyerés</span> : slot.name}
      </span>
      {score !== null && <span className="tabular-nums font-black text-slate-700 dark:text-slate-200">{score}</span>}
    </div>
  );
}
