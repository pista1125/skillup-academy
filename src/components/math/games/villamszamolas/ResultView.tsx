import type { ReactNode } from 'react';
import { RotateCcw, Target, Timer, Trophy, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { RoundResult } from './engine/types';
import { MathText } from './MathText';
import { TYPE_BY_ID } from './engine/generators';
import { accuracy, secs } from './Standings';
import { NewBadges } from './Badges';
import type { Badge } from './engine/badges';

interface ResultViewProps {
  result: RoundResult;
  /** Korábbi saját rekord ugyanerre a beállításra (egyéni mód). */
  previousBest?: number | null;
  onRestart?: () => void;
  onRetryMistakes?: (typeIds: string[]) => void;
  onBack?: () => void;
  /** Kiegészítő tartalom (pl. osztályrangsor élő játékban). */
  children?: ReactNode;
  title?: string;
  /** Ebben a körben megszerzett kitűzők. */
  newBadges?: Badge[];
}

export function ResultView({ result, previousBest, onRestart, onRetryMistakes, onBack, children, title, newBadges = [] }: ResultViewProps) {
  const wrong = result.items.filter((i) => !i.ok);
  const wrongTypes = [...new Set(wrong.map((i) => i.typeId))];
  const newRecord = previousBest != null && result.score > previousBest;
  const perMin = result.durationSec ? (result.score / result.durationSec) * 60 : 0;

  return (
    <div className="max-w-3xl mx-auto w-full space-y-6">
      <div className="text-center">
        <p className="text-sm font-black uppercase tracking-wider text-amber-600">{title ?? 'Lejárt az idő!'}</p>
        <div className="text-7xl sm:text-8xl font-black text-slate-900 dark:text-white tabular-nums leading-tight">{result.score}</div>
        <p className="text-slate-500 font-semibold">
          pont
          {result.bonus > 0 && <span className="text-orange-600"> (ebből +{result.bonus} sorozat-bónusz)</span>}
        </p>
        {result.maxLevel != null && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950/50 dark:text-sky-300 px-3 py-1 text-sm font-black">
            🧗 Elért szint: {result.maxLevel}. osztály
          </p>
        )}
        {newRecord && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 px-3 py-1 text-sm font-black">
            <Trophy className="w-4 h-4" /> Új egyéni rekord! (eddig: {previousBest})
          </p>
        )}
        {previousBest != null && !newRecord && previousBest > 0 && (
          <p className="mt-2 text-sm text-slate-500">Eddigi rekordod ezzel a beállítással: {previousBest} pont</p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat icon={<Target className="w-4 h-4" />} label="Pontosság" value={`${accuracy(result)}%`} sub={`${result.correct} / ${result.answered}`} />
        <Stat icon={<Zap className="w-4 h-4" />} label="Pont / perc" value={perMin.toFixed(1).replace('.', ',')} />
        <Stat icon={<Timer className="w-4 h-4" />} label="Átlagos idő" value={secs(result.avgMs)} />
        <Stat icon={<Trophy className="w-4 h-4" />} label="Leggyorsabb" value={result.fastestMs ? secs(result.fastestMs) : '–'} />
      </div>

      <NewBadges badges={newBadges} />

      {children}

      {wrong.length > 0 && (
        <div className="rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-4">
          <h3 className="text-sm font-black text-rose-700 dark:text-rose-300 mb-3">Ezeket rontottad el ({wrong.length})</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {wrong.slice(0, 30).map((w, i) => (
              <li key={i} className="flex items-baseline justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 px-3 py-2 text-sm">
                <span className="font-bold text-slate-800 dark:text-slate-100 truncate"><MathText text={w.prompt} /></span>
                <span className="shrink-0">
                  <s className="text-rose-500 mr-1.5">{w.given}</s>
                  <span className="font-black text-emerald-600"><MathText text={w.correct} /></span>
                </span>
              </li>
            ))}
          </ul>
          {wrong.length > 30 && <p className="text-xs text-slate-500 mt-2">… és még {wrong.length - 30}.</p>}
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {onRestart && (
          <Button onClick={onRestart} className="h-12 px-6 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black">
            <RotateCcw className="w-4 h-4 mr-2" /> Új kör
          </Button>
        )}
        {onRetryMistakes && wrongTypes.length > 0 && (
          <Button
            variant="outline"
            onClick={() => onRetryMistakes(wrongTypes)}
            className="h-12 px-6 rounded-xl font-black border-rose-300 text-rose-700 hover:bg-rose-50"
            title={wrongTypes.map((t) => TYPE_BY_ID[t]?.title).join(', ')}
          >
            <Target className="w-4 h-4 mr-2" /> Gyakorold a hibás típusokat
          </Button>
        )}
        {onBack && (
          <Button variant="ghost" onClick={onBack} className="h-12 px-6 rounded-xl font-bold">
            Vissza
          </Button>
        )}
      </div>
    </div>
  );
}

function Stat({ icon, label, value, sub }: { icon: ReactNode; label: string; value: string; sub?: string }) {
  return (
    <div className={cn('rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 text-center')}>
      <div className="flex items-center justify-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-slate-500">
        {icon}
        {label}
      </div>
      <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums mt-1">{value}</div>
      {sub && <div className="text-xs text-slate-400">{sub}</div>}
    </div>
  );
}
