import { Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BADGES, earnedBadges, type Badge, type RoundSummary } from './engine/badges';

/** Az összes kitűző: a megszerzettek színesen, a többi lakattal. */
export function BadgeGrid({ summaries, loading }: { summaries: RoundSummary[]; loading?: boolean }) {
  const got = earnedBadges(summaries);
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="text-sm font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Kitűzőim</h3>
        <span className="text-xs font-bold text-slate-400">{loading ? 'betöltés…' : `${got.size} / ${BADGES.length}`}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {BADGES.map((b) => {
          const on = got.has(b.id);
          return (
            <div
              key={b.id}
              title={b.desc}
              className={cn(
                'relative rounded-2xl border p-3 text-center',
                on
                  ? 'border-amber-200 bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/30 dark:to-slate-900 dark:border-amber-900/60'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40',
              )}
            >
              <div className={cn('text-3xl leading-none', !on && 'grayscale opacity-30')}>{b.icon}</div>
              <div className={cn('mt-1.5 text-[11px] font-black leading-tight', on ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400')}>{b.title}</div>
              {!on && <Lock className="absolute top-2 right-2 w-3 h-3 text-slate-300" />}
              <div className="mt-0.5 text-[10px] leading-tight text-slate-400 hidden sm:block">{b.desc}</div>
            </div>
          );
        })}
      </div>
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
