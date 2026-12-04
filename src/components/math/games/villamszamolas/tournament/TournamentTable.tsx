import { Medal } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TeamTournamentRow, TournamentRow } from '../engine/tournament';
import { teamOf } from '../teams';

const MEDAL = ['text-amber-500', 'text-slate-400', 'text-orange-500'];

/** Összesített bajnoki tabella: helyezés, név, fordulónkénti helyezési pontok, összesen. */
export function TournamentTable({
  rows,
  totalRounds,
  playedRounds,
  highlightUid,
  compact,
}: {
  rows: TournamentRow[];
  totalRounds: number;
  /** Ennyi forduló van már lejátszva (a többi oszlop halvány). */
  playedRounds: number;
  highlightUid?: string | null;
  compact?: boolean;
}) {
  if (rows.length === 0) {
    return <p className="text-center text-sm text-slate-400 py-6">Az első forduló után itt jelenik meg a tabella.</p>;
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
            <th className="py-2 pl-3 pr-1 text-left w-10">#</th>
            <th className="py-2 px-2 text-left">Játékos</th>
            {Array.from({ length: totalRounds }, (_, i) => (
              <th key={i} className={cn('py-2 px-1 text-center w-10', i >= playedRounds && 'opacity-40')} title={`${i + 1}. forduló`}>
                {i + 1}.
              </th>
            ))}
            {!compact && <th className="py-2 px-2 text-right hidden sm:table-cell" title="A fordulókban szerzett pontszámok összege (holtversenynél dönt)">Össz. pont</th>}
            <th className="py-2 pl-2 pr-3 text-right">Pont</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const t = teamOf(r.team);
            return (
              <tr
                key={r.uid}
                className={cn(
                  'border-b last:border-0 border-slate-100 dark:border-slate-800/70',
                  r.uid === highlightUid && 'bg-amber-50 dark:bg-amber-950/30',
                )}
              >
                <td className="py-2 pl-3 pr-1 font-black text-slate-500">
                  {r.place <= 3 ? <Medal className={cn('w-5 h-5', MEDAL[r.place - 1])} aria-label={`${r.place}.`} /> : `${r.place}.`}
                </td>
                <td className="py-2 px-2 font-bold text-slate-800 dark:text-slate-100 max-w-[10rem] truncate">
                  {t && <span className={cn('inline-block h-2.5 w-2.5 rounded-full mr-1.5', t.dot)} title={t.name} />}
                  {r.name}
                </td>
                {r.perRound.map((p, i) => (
                  <td key={i} className="py-2 px-1 text-center tabular-nums text-slate-500" title={r.perRoundPlace[i] ? `${r.perRoundPlace[i]}. hely` : 'nem játszott'}>
                    {p ?? (i < playedRounds ? '–' : '')}
                  </td>
                ))}
                {!compact && <td className="py-2 px-2 text-right tabular-nums text-slate-500 hidden sm:table-cell">{r.totalScore}</td>}
                <td className="py-2 pl-2 pr-3 text-right text-lg font-black tabular-nums text-slate-900 dark:text-white">{r.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Csapatbajnokság tabellája. */
export function TeamTournamentTable({
  rows,
  totalRounds,
  playedRounds,
  myTeam,
}: {
  rows: TeamTournamentRow[];
  totalRounds: number;
  playedRounds: number;
  myTeam?: number | null;
}) {
  if (rows.length === 0) return null;
  const max = Math.max(1, ...rows.map((r) => r.points));
  return (
    <div className="space-y-2">
      {rows.map((r) => {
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
            <div className={cn('absolute inset-y-0 left-0 opacity-15 transition-[width] duration-500', t.bar)} style={{ width: `${(r.points / max) * 100}%` }} aria-hidden />
            <span className="relative w-6 font-black">{r.place}.</span>
            <span className={cn('relative h-3 w-3 rounded-full', t.dot)} />
            <span className="relative flex-1 font-black">
              {t.name} csapat
              {myTeam === r.team && <span className="ml-2 text-[10px] uppercase">a te csapatod</span>}
            </span>
            <span className="relative text-xs font-semibold opacity-80 hidden sm:inline tabular-nums">
              {r.perRound.slice(0, Math.max(playedRounds, 1)).map((p) => p ?? '–').join(' + ')}
              {playedRounds < totalRounds ? ' …' : ''}
            </span>
            <span className="relative text-right">
              <span className="block text-xl font-black tabular-nums leading-none">{r.points}</span>
              <span className="block text-[10px] font-bold opacity-70">pont</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Rövid szabálymagyarázat a helyezési pontokról. */
export function PointsHint() {
  return (
    <p className="text-xs text-slate-500 text-center">
      Fordulónként helyezési pont jár: 1. hely <b>10</b>, 2. <b>8</b>, 3. <b>6</b>, 4. <b>5</b>, 5. <b>4</b>, 6. <b>3</b>, 7. <b>2</b>, 8. <b>1</b>.
      Holtversenynél az összes szerzett pont, majd a pontosság dönt.
    </p>
  );
}

/** Ágrajzos végeredmény-lista: helyezés, név, cím (Bajnok, Döntős…). */
export function KnockoutRanking({
  rows,
  highlightUid,
}: {
  rows: { uid: string; name: string; place: number; badge: string; totalScore?: number }[];
  highlightUid?: string | null;
}) {
  if (rows.length === 0) return null;
  return (
    <ol className="space-y-1">
      {rows.map((r) => (
        <li
          key={r.uid}
          className={cn(
            'flex items-center gap-3 rounded-xl border px-3 py-1.5 text-sm',
            r.uid === highlightUid ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900',
          )}
        >
          <span className="w-7 font-black text-slate-500">
            {r.place <= 3 ? <Medal className={cn('w-5 h-5', MEDAL[r.place - 1])} aria-label={`${r.place}.`} /> : `${r.place}.`}
          </span>
          <span className="flex-1 min-w-0 truncate font-bold text-slate-800 dark:text-slate-100">{r.name}</span>
          <span className="text-xs font-bold text-slate-500">{r.badge}</span>
          {r.totalScore !== undefined && (
            <span className="w-10 text-right text-xs tabular-nums text-slate-400" title="Összes pont a lejátszott fordulókban">{r.totalScore}</span>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Ágrajzos szabálymagyarázat. */
export function KnockoutHint() {
  return (
    <p className="text-xs text-slate-500 text-center">
      Párosításonként a több pontot szerző jut tovább (holtversenynél a pontosabb, majd a gyorsabb). Az elődöntő két vesztese holtversenyben a 3. helyezett.
    </p>
  );
}
