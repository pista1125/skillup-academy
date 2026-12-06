import { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { nextMathExam } from './examDates';

const DAY = 86_400_000;

function useNow(intervalMs: number) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** Hátralévő idő a következő matematika-írásbeliig. `compact`: egysoros változat az áttekintő oldalra. */
export function ExamCountdown({ compact = false, onOpen }: { compact?: boolean; onOpen?: () => void }) {
  const now = useNow(compact ? 60_000 : 1_000);
  const exam = nextMathExam(now);

  if (!exam) {
    return compact ? null : (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        A következő vizsgaidőpontot hamarosan felvesszük.
      </div>
    );
  }

  const ms = new Date(exam.iso).getTime() - now.getTime();
  const days = Math.floor(ms / DAY);
  const hours = Math.floor((ms % DAY) / 3_600_000);
  const minutes = Math.floor((ms % 3_600_000) / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  const weeks = Math.floor(days / 7);
  const urgent = days < 30;

  if (compact) {
    return (
      <button
        onClick={onOpen}
        className={cn(
          'w-full flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border px-4 py-3 text-left transition-colors',
          urgent ? 'border-rose-200 bg-rose-50 hover:bg-rose-100' : 'border-purple-200 bg-purple-50 hover:bg-purple-100',
        )}
      >
        <CalendarClock className={cn('w-5 h-5 shrink-0', urgent ? 'text-rose-600' : 'text-purple-600')} />
        <span className="text-sm text-slate-700">
          <span className={cn('text-lg font-black tabular-nums', urgent ? 'text-rose-700' : 'text-purple-700')}>{days}</span> nap van
          hátra a matek írásbeliig
        </span>
        <span className="text-xs text-slate-500">
          ({exam.confirmed ? '' : 'várhatóan '}
          {exam.label})
        </span>
      </button>
    );
  }

  const cells: [number, string][] = [
    [days, 'nap'],
    [hours, 'óra'],
    [minutes, 'perc'],
    [seconds, 'másodperc'],
  ];

  return (
    <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-5 md:p-6">
      <div className="flex items-center gap-2 mb-1">
        <CalendarClock className="w-5 h-5 text-purple-600" />
        <h3 className="font-black text-slate-800">Visszaszámláló a matek írásbeliig</h3>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        {exam.confirmed ? 'Időpont: ' : 'Várható időpont: '}
        <span className="font-bold text-slate-800">{exam.label}</span> (közép- és emelt szint egyaránt)
      </p>
      <div className="grid grid-cols-4 gap-2 max-w-md">
        {cells.map(([v, l]) => (
          <div key={l} className="rounded-xl bg-white border border-purple-100 shadow-sm py-3 text-center">
            <div className="text-2xl md:text-3xl font-black text-purple-700 tabular-nums">{v}</div>
            <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{l}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">
        Ez nagyjából <b>{weeks} hét</b>: ha hetente 3–4 altémát átveszel, a vizsga előtt marad idő a teljes feladatsorokra is.
        {!exam.confirmed && ' A pontos dátumot a tanév rendjéről szóló rendelet és az iskolád adja meg.'}
      </p>
    </div>
  );
}
