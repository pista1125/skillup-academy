import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { fmtClock } from './roundClock';

/** Nagy visszaszámlálás a kör előtt. */
export function CountdownScreen({ n, badge }: { n: number; badge?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-3">
      {badge && <div className="text-sm font-bold text-slate-500">{badge}</div>}
      <div key={n} className="text-8xl sm:text-9xl font-black text-slate-900 dark:text-white animate-in zoom-in-50 fade-in duration-300">
        {n}
      </div>
      <p className="text-slate-500 font-semibold">Készülj…</p>
    </div>
  );
}

/** A kör fejléce: hátralévő idő (sávval), pontszám, jelvény, kilépés. */
export function RoundHeader({
  remainingMs,
  durationSec,
  score,
  badge,
  onQuit,
  extra,
}: {
  remainingMs: number;
  durationSec: number;
  score: number;
  badge?: ReactNode;
  onQuit?: () => void;
  extra?: ReactNode;
}) {
  const pct = durationSec ? Math.max(0, Math.min(100, (remainingMs / (durationSec * 1000)) * 100)) : 0;
  const low = remainingMs <= 10_000;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        {onQuit && (
          <button
            type="button"
            onClick={onQuit}
            className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 flex items-center justify-center"
            aria-label="Kilépés"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <div className="min-w-0 flex-1 text-sm font-bold text-slate-500 truncate">{badge}</div>
        {extra}
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 px-3 py-1.5 font-black tabular-nums" aria-label="Pontszám">
          ⭐ {score}
        </div>
        <div
          className={cn('rounded-xl px-3 py-1.5 font-black tabular-nums', low ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300' : 'bg-slate-100 dark:bg-slate-800')}
          aria-label="Hátralévő idő"
        >
          ⏱ {fmtClock(remainingMs)}
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div className={cn('h-full transition-[width] duration-200', low ? 'bg-rose-500' : 'bg-emerald-500')} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
