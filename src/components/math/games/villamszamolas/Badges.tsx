import { useState } from 'react';
import { ChevronDown, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BADGES, earnedBadges, type Badge, type RoundSummary, type TrophySummary } from './engine/badges';

const STRIP_OPEN_KEY = 'villamszamolas_badges_open';

/** Összecsukható kitűzősáv a menühöz: csukva a megszerzett ikonok, nyitva a teljes (tömör) rács. */
export function BadgeStrip({ summaries, trophies, loading }: { summaries: RoundSummary[]; trophies?: TrophySummary[]; loading?: boolean }) {
  const got = earnedBadges(summaries, trophies);
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(STRIP_OPEN_KEY) === '1';
    } catch {
      return false;
    }
  });
  const toggle = () => {
    const next = !open;
    setOpen(next);
    try {
      localStorage.setItem(STRIP_OPEN_KEY, next ? '1' : '0');
    } catch {
      /* nincs tárhely */
    }
  };
  const earned = BADGES.filter((b) => got.has(b.id));

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <button type="button" onClick={toggle} aria-expanded={open} className="w-full flex items-center gap-3 px-4 py-2.5 text-left">
        <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">Kitűzőim</span>
        <span className="flex-1 min-w-0 flex items-center gap-1 overflow-hidden text-xl leading-none">
          {loading ? (
            <span className="text-xs font-bold text-slate-400">betöltés…</span>
          ) : earned.length === 0 ? (
            <span className="text-xs font-semibold text-slate-400 truncate">Még nincs – játssz egy kört az elsőért!</span>
          ) : (
            earned.map((b) => (
              <span key={b.id} title={b.title}>
                {b.icon}
              </span>
            ))
          )}
        </span>
        <span className="text-xs font-bold text-slate-400 shrink-0">
          {got.size} / {BADGES.length}
        </span>
        <ChevronDown className={cn('w-4 h-4 text-slate-400 shrink-0 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 px-3 pb-3">
          {BADGES.map((b) => {
            const on = got.has(b.id);
            return (
              <div
                key={b.id}
                title={`${b.title} – ${b.desc}`}
                className={cn(
                  'relative rounded-xl border p-2 text-center',
                  on
                    ? 'border-amber-200 bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/30 dark:to-slate-900 dark:border-amber-900/60'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40',
                )}
              >
                <div className={cn('text-2xl leading-none', !on && 'grayscale opacity-30')}>{b.icon}</div>
                <div className={cn('mt-1 text-[10px] font-black leading-tight', on ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400')}>{b.title}</div>
                {!on && <Lock className="absolute top-1.5 right-1.5 w-2.5 h-2.5 text-slate-300" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Az épp megszerzett kitűzők az eredményképernyőn. */
export function NewBadges({ badges }: { badges: Badge[] }) {
  if (badges.length === 0) return null;
  return (
    <div className="rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 dark:border-amber-800 p-4 text-center">
      <p className="text-sm font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
        Új kitűző{badges.length > 1 ? 'k' : ''}!
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {badges.map((b) => (
          <div key={b.id} className="w-28 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900 p-3 shadow-sm">
            <div className="text-4xl leading-none">{b.icon}</div>
            <div className="mt-1.5 text-xs font-black text-slate-800 dark:text-slate-100">{b.title}</div>
            <div className="text-[10px] text-slate-500">{b.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
