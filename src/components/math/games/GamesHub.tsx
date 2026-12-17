import { GAMES, type GameConfig } from '@/data/navCatalog';
import { ActivityPlaceholder } from '@/components/math/shared/ActivityPlaceholder';
import { SectionHeader } from '@/components/math/shared/SectionHeader';
import { gameFigure } from './GameFigures';

const SECTIONS: { group: GameConfig['group']; title: string; subtitle: string; color: string }[] = [
  { group: 'szamolas', title: 'Számolós játékok', subtitle: 'Fejszámolás, műveletek és számegyenes játékosan.', color: 'amber' },
  { group: 'logika', title: 'Logika és stratégia', subtitle: 'Tervezés, következtetés és koordináták.', color: 'indigo' },
  { group: 'memoria', title: 'Memória', subtitle: 'Megfigyelés és emlékezet.', color: 'rose' },
];

/** A Matek játékok oldala: az Eszköztár indítókártyáival, oldalmenü nélkül. */
export function GamesHub({ onSelectGame }: { onSelectGame: (gameId: string) => void }) {
  return (
    <div className="animate-slide-up max-w-6xl mx-auto space-y-6 text-left">
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">🎮</span>
          <h1 className="font-display text-xl md:text-2xl font-black text-slate-800 dark:text-slate-100">Matek játékok</h1>
          <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300 tabular-nums">
            {GAMES.length} játék
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Fejleszd a logikád, gyakorold a számolást, és játssz önállóan vagy a barátaiddal!</p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col gap-10">
        {SECTIONS.map((s, i) => (
          <section key={s.group}>
            <SectionHeader number={i + 1} title={s.title} subtitle={s.subtitle} color={s.color} />
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
              {GAMES.filter((g) => g.group === s.group).map((g) => (
                <ActivityPlaceholder
                  key={g.id}
                  title={g.title}
                  subtitle={g.desc}
                  subtitleLines={2}
                  icon={g.icon}
                  figure={gameFigure(g.id)}
                  color={g.cardColor}
                  tag={g.grades ? `${g.grades} o.` : 'Mindenki'}
                  onClick={() => onSelectGame(g.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
