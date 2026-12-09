import type { ReactNode } from 'react';
import { Gamepad2, Target, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PracticeBoxesProps {
  onTools: () => void;
  onCompetency: () => void;
  onGames: () => void;
}

interface Box {
  title: string;
  text: string;
  icon: ReactNode;
  onClick: () => void;
  /** keret, fejsáv és „Megnyitás” színe */
  border: string;
  band: string;
  link: string;
  ring: string;
}

/** Főmenü: Matek eszközök, Kompetencia felkészítés, Matek játékok — keretes dobozok színes fejsávval. */
export function PracticeBoxes({ onTools, onCompetency, onGames }: PracticeBoxesProps) {
  const boxes: Box[] = [
    {
      title: 'Matek eszközök',
      text: 'Feladatlap-készítő és segédeszközök',
      icon: <Wrench className="w-5 h-5" />,
      onClick: onTools,
      border: 'border-blue-700',
      band: 'bg-blue-700',
      link: 'text-blue-700 dark:text-blue-400',
      ring: 'focus-visible:ring-blue-300',
    },
    {
      title: 'Kompetencia felkészítés',
      text: 'Felkészülés a kompetenciamérésre',
      icon: <Target className="w-5 h-5" />,
      onClick: onCompetency,
      border: 'border-emerald-700',
      band: 'bg-emerald-700',
      link: 'text-emerald-700 dark:text-emerald-400',
      ring: 'focus-visible:ring-emerald-300',
    },
    {
      title: 'Matek játékok',
      text: 'Gyakorlás játékosan, akár barátokkal',
      icon: <Gamepad2 className="w-5 h-5" />,
      onClick: onGames,
      border: 'border-amber-700',
      band: 'bg-amber-700',
      link: 'text-amber-700 dark:text-amber-400',
      ring: 'focus-visible:ring-amber-300',
    },
  ];

  return (
    <div>
      <h2 className="mb-2 text-xs font-extrabold tracking-[0.08em] uppercase text-slate-600 dark:text-zinc-400">Gyakorlás és eszközök</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {boxes.map((b) => (
          <button
            key={b.title}
            type="button"
            onClick={b.onClick}
            className={cn(
              'group text-left flex flex-col bg-white dark:bg-zinc-900 border-2 rounded-xl overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4',
              b.border,
              b.ring,
            )}
          >
            <span className={cn('flex items-center gap-2.5 px-4 py-2 text-white', b.band)}>
              {b.icon}
              <span className="font-display font-bold text-base sm:text-[17px]">{b.title}</span>
            </span>
            <span className="flex-1 flex items-center justify-between gap-3 px-4 py-2.5">
              <span className="text-sm text-slate-700 dark:text-zinc-300">{b.text}</span>
              <span className={cn('shrink-0 text-lg font-extrabold transition-transform group-hover:translate-x-0.5', b.link)} aria-hidden="true">→</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
