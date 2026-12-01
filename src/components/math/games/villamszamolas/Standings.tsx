import { Crown, Medal, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TeamStanding } from '@/services/speedMathService';
import { teamOf } from './teams';

export interface StandingLike {
  id?: string;
  name: string;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  finished?: boolean;
  guest?: boolean;
  team?: number | null;
}

/** Csapatrangsor sávokkal. A fejenkénti átlag dönt, így a létszámkülönbség nem számít. */
export function TeamBoard({ rows, final, myTeam }: { rows: TeamStanding[]; final?: boolean; myTeam?: number | null }) {
  const max = Math.max(1, ...rows.map((r) => r.avg));
  return (
    <div className="space-y-2">
      {final && rows[0] && rows[0].members > 0 && (
        <p className="text-center text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          🏆 A(z) <span className={cn('px-2 rounded-xl', teamOf(rows[0].team)?.soft)}>{teamOf(rows[0].team)?.name}</span> csapat nyert!
        </p>
      )}
      {rows.map((r, i) => {
        const t = teamOf(r.team);
        if (!t) return null;
        return (
          <div
            key={r.team}
            className={cn(
              'relative overflow-hidden rounded-2xl border px-4 py-3 flex items-center gap-3',
              t.soft,
              myTeam === r.team && 'ring-2 ring-offset-2 ring-amber-400 dark:ring-offset-slate-950',
            )}
          >
            <div className={cn('absolute inset-y-0 left-0 opacity-15 transition-[width] duration-500', t.bar)} style={{ width: `${(r.avg / max) * 100}%` }} aria-hidden />
            <span className="relative w-6 font-black">{i + 1}.</span>
            <span className={cn('relative h-3 w-3 rounded-full', t.dot)} />
            <span className="relative flex-1 font-black">
              {t.name}
              {myTeam === r.team && <span className="ml-2 text-[10px] uppercase">a te csapatod</span>}
            </span>
            <span className="relative text-xs font-semibold opacity-80 hidden sm:inline">
              {r.members} fő · össz. {r.total}
            </span>
            <span className="relative text-right">
              <span className="block text-xl font-black tabular-nums leading-none">{r.avg.toFixed(1).replace('.', ',')}</span>
              <span className="block text-[10px] font-bold opacity-70">pont/fő</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export const accuracy =(r: { answered: number; correct: number }) =>
  r.answered ? Math.round((r.correct / r.answered) * 100) : 0;

export const secs = (ms: number) => (ms ? (ms / 1000).toFixed(1).replace('.', ',') + ' mp' : '–');

/** Dobogó az első háromnak. A sorok már rangsorolva érkeznek. */
export function Podium({ rows }: { rows: StandingLike[] }) {
  const top = rows.slice(0, 3);
  if (top.length === 0) return null;
  // megjelenítési sorrend: 2., 1., 3.
  const order = [top[1], top[0], top[2]];
  const heights = ['h-28 sm:h-36', 'h-36 sm:h-48', 'h-20 sm:h-28'];
  const colors = [
    'from-slate-300 to-slate-400 text-slate-800',
    'from-amber-300 to-amber-500 text-amber-950',
    'from-orange-300 to-orange-500 text-orange-950',
  ];
  const places = [2, 1, 3];
  return (
    <div className="flex items-end justify-center gap-2 sm:gap-4 pt-6">
      {order.map((r, i) =>
        r ? (
          <div key={r.id ?? r.name + i} className="flex flex-col items-center w-24 sm:w-36 animate-in slide-in-from-bottom-6 fade-in duration-700" style={{ animationDelay: `${[300, 700, 0][i]}ms`, animationFillMode: 'backwards' }}>
            {places[i] === 1 && <Crown className="w-8 h-8 text-amber-500 mb-1" />}
            <div className="text-sm sm:text-base font-black text-slate-800 dark:text-white text-center truncate w-full">{r.name}</div>
            <div className="text-xs font-bold text-slate-500 mb-1">{r.score} pont</div>
            <div className={cn('w-full rounded-t-2xl bg-gradient-to-b flex items-start justify-center pt-2 text-3xl sm:text-4xl font-black', heights[i], colors[i])}>
              {places[i]}
            </div>
          </div>
        ) : (
          <div key={'empty' + i} className="w-24 sm:w-36" />
        ),
      )}
    </div>
  );
}

interface LeaderboardProps {
  rows: StandingLike[];
  highlightId?: string | null;
  /** Ha meg van adva: max pontszámhoz viszonyított sáv. */
  showBars?: boolean;
  onRemove?: (id: string) => void;
  compact?: boolean;
}

export function Leaderboard({ rows, highlightId, showBars, onRemove, compact }: LeaderboardProps) {
  const max = Math.max(1, ...rows.map((r) => r.score));
  if (rows.length === 0) {
    return <p className="text-center text-sm text-slate-400 py-6">Még nincs játékos.</p>;
  }
  return (
    <ol className="space-y-1.5">
      {rows.map((r, i) => (
        <li
          key={r.id ?? r.name + i}
          className={cn(
            'relative overflow-hidden flex items-center gap-3 rounded-xl border px-3',
            compact ? 'py-1.5' : 'py-2.5',
            r.id && r.id === highlightId
              ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900',
          )}
        >
          {showBars && (
            <div
              className="absolute inset-y-0 left-0 bg-amber-100/70 dark:bg-amber-900/20 transition-[width] duration-500"
              style={{ width: `${(r.score / max) * 100}%` }}
              aria-hidden
            />
          )}
          <span className="relative w-7 text-center font-black text-slate-500">
            {i < 3 ? <Medal className={cn('w-5 h-5 mx-auto', ['text-amber-500', 'text-slate-400', 'text-orange-500'][i])} /> : `${i + 1}.`}
          </span>
          <span className="relative flex-1 min-w-0 font-bold text-slate-800 dark:text-slate-100 truncate">
            {teamOf(r.team) && <span className={cn('inline-block h-2.5 w-2.5 rounded-full mr-1.5', teamOf(r.team)?.dot)} title={teamOf(r.team)?.name} />}
            {r.name}
            {r.guest && <span className="ml-1.5 text-[10px] font-black uppercase text-slate-400">vendég</span>}
            {r.finished && <span className="ml-1.5 text-[10px] font-black uppercase text-emerald-600">kész</span>}
          </span>
          {!compact && (
            <span className="relative hidden sm:block text-xs font-semibold text-slate-500 tabular-nums w-28 text-right">
              {accuracy(r)}% · {secs(r.avgMs)}
            </span>
          )}
          <span className="relative w-12 text-right text-lg font-black tabular-nums text-slate-900 dark:text-white">{r.score}</span>
          {onRemove && r.id && (
            <button
              type="button"
              onClick={() => onRemove(r.id!)}
              className="relative h-7 w-7 rounded-lg text-slate-300 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center"
              title="Eltávolítás"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </li>
      ))}
    </ol>
  );
}
