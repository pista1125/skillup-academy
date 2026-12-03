import { useRef, useState } from 'react';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MathText } from '../villamszamolas/MathText';
import { randomSeed } from '../villamszamolas/engine/rng';
import { GameShell } from '../shared/GameShell';
import { GAME_META } from '../shared/gameMeta';
import type { GameDef } from '../shared/types';
import { fracText } from './engine/expr';
import { KIRAKO_LEVELS, LEVEL_BY_N, puzzleStream, type Puzzle } from './engine/puzzles';
import { KirakoRound } from './KirakoRound';

/** Kivetítő: a feladvány a táblán, az osztály közösen keresi a megoldásokat, a tanár felfedi őket. */
function KirakoProjector({ level, onExit }: { level: number; onExit: () => void }) {
  const [lvl, setLvl] = useState(level);
  const next = useRef(puzzleStream(randomSeed(), lvl));
  const [p, setP] = useState<Puzzle>(() => next.current());
  const [show, setShow] = useState(false);
  const [n, setN] = useState(1);

  const changeLevel = (l: number) => {
    setLvl(l);
    next.current = puzzleStream(randomSeed(), l);
    setP(next.current());
    setShow(false);
    setN(1);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {KIRAKO_LEVELS.map((l) => (
            <button key={l} type="button" onClick={() => changeLevel(l)} className={`h-9 px-3 rounded-full text-sm font-bold border ${l === lvl ? 'bg-teal-600 text-white border-teal-600' : 'border-slate-200 dark:border-slate-700'}`}>
              {l}. oszt.
            </button>
          ))}
        </div>
        <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold">Kilépés</Button>
      </div>
      <div className="rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 text-center space-y-8">
        <p className="text-sm font-black uppercase tracking-wider text-slate-500">{n}. feladvány · {LEVEL_BY_N[lvl].mustUseAll ? 'minden kártyát használjatok fel' : 'nem kell minden kártya'}</p>
        <div className="text-8xl sm:text-9xl font-black text-teal-600 dark:text-teal-400">
          <MathText text={fracText(p.target)} />
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {p.cards.map((c, i) => (
            <div key={i} className="h-28 w-24 sm:h-36 sm:w-28 rounded-3xl border-4 border-teal-300 dark:border-teal-700 flex items-center justify-center text-5xl sm:text-6xl font-black">
              <MathText text={fracText(c)} />
            </div>
          ))}
        </div>
        {show && (
          <div className="flex flex-wrap justify-center gap-2">
            {p.solutions.slice(0, 30).map((s) => (
              <span key={s} className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xl font-bold">
                <MathText text={s} />
              </span>
            ))}
            {p.solutions.length > 30 && <span className="text-slate-500">… és még {p.solutions.length - 30}</span>}
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="outline" onClick={() => setShow(!show)} className="h-12 rounded-xl font-bold">
            {show ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />} {show ? 'Megoldások elrejtése' : `Megoldások mutatása (${p.solutions.length})`}
          </Button>
          <Button
            onClick={() => {
              setP(next.current());
              setShow(false);
              setN(n + 1);
            }}
            className="h-12 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-black"
          >
            Következő feladvány <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export const KIRAKO_DEF: GameDef = {
  id: 'kirako',
  title: GAME_META.kirako.title,
  emoji: GAME_META.kirako.emoji,
  path: GAME_META.kirako.path,
  tagline: 'Rakd ki a célszámot a kártyákból és a műveletekből – 2–8. osztály',
  tone: 'from-teal-500 to-emerald-600',
  levels: KIRAKO_LEVELS,
  defaultLevel: 4,
  levelLabel: (l) => `${l}. oszt.`,
  levelDesc: (l) => LEVEL_BY_N[l]?.desc ?? '',
  durations: [120, 180, 300],
  defaultDuration: 180,
  dailyDuration: 180,
  Round: KirakoRound,
  Projector: KirakoProjector,
  howTo: [
    <>🧩 <b>Rakd ki a célszámot</b> a kártyákból, a műveleti jelekből és zárójelekből. Egy kártyát csak egyszer használhatsz.</>,
    <>⭐ <b>Pontos találat: 10 pont</b>, minden további, valóban más megoldás +5 (feladványonként legfeljebb 2).</>,
    <>🎯 Ha nem sikerül pontosan, a <b>legközelebbi</b> eredményedért részpont jár.</>,
    <>💡 A következő feladványnál megnézheted az előző összes megoldását.</>,
  ],
  scoreBadges: [30, 60, 100],
};

export default function SzamkirakoGame({ onBack }: { onBack?: () => void }) {
  return <GameShell def={KIRAKO_DEF} onBack={onBack} />;
}
