import { useEffect, useState, type ReactNode } from 'react';
import { CalendarClock } from 'lucide-react';

const DAY = 86_400_000;

/** Másodpercenként frissülő visszaszámláló kártya egy vizsgaidőpontig (érettségi és felvételi áttekintés). */
export function CountdownCard({
  iso,
  title,
  when,
  hint,
}: {
  /** a vizsga kezdete, ISO formában */
  iso: string;
  title: string;
  /** az időpont sora a cím alatt */
  when: ReactNode;
  /** tanács a hátralévő idő alapján */
  hint?: (left: { days: number; weeks: number }) => ReactNode;
}) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const ms = Math.max(0, new Date(iso).getTime() - now);
  const days = Math.floor(ms / DAY);
  const cells: [number, string][] = [
    [days, 'nap'],
    [Math.floor((ms % DAY) / 3_600_000), 'óra'],
    [Math.floor((ms % 3_600_000) / 60_000), 'perc'],
    [Math.floor((ms % 60_000) / 1000), 'másodperc'],
  ];

  return (
    <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-5 md:p-6">
      <div className="flex items-center gap-2 mb-1">
        <CalendarClock className="w-5 h-5 text-purple-600" />
        <h3 className="font-black text-slate-800">{title}</h3>
      </div>
      <p className="text-sm text-slate-600 mb-4">{when}</p>
      <div className="grid grid-cols-4 gap-2 max-w-md">
        {cells.map(([v, l]) => (
          <div key={l} className="rounded-xl bg-white border border-purple-100 shadow-sm py-3 text-center">
            <div className="text-2xl md:text-3xl font-black text-purple-700 tabular-nums">{v}</div>
            <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{l}</div>
          </div>
        ))}
      </div>
      {hint && <p className="text-xs text-slate-500 mt-4">{hint({ days, weeks: Math.floor(days / 7) })}</p>}
    </div>
  );
}
