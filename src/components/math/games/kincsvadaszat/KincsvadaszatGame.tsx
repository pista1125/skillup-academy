import { useRef, useState } from 'react';
import { ArrowRight, Eye, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { randomSeed } from '../villamszamolas/engine/rng';
import { GameShell } from '../shared/GameShell';
import { GAME_META } from '../shared/gameMeta';
import type { GameDef } from '../shared/types';
import { CoordinatePlane } from './CoordinatePlane';
import { allPoints, huntStream, KINCS_LEVELS, LEVEL_DESC, pt, remaining, type Hunt } from './engine/clues';
import { KincsRound } from './KincsRound';

/** Kivetítő: a nyomokat a tanár egyenként fedi fel, az osztály közösen keresi a kincset. */
function KincsProjector({ level, onExit }: { level: number; onExit: () => void }) {
  const lvl0 = KINCS_LEVELS.includes(level) ? level : 5;
  const [lvl, setLvl] = useState(lvl0);
  const next = useRef(huntStream(randomSeed(), lvl0));
  const [hunt, setHunt] = useState<Hunt>(() => next.current());
  const [shown, setShown] = useState(1);
  const [reveal, setReveal] = useState(false);
  const [cand, setCand] = useState(false);
  const [n, setN] = useState(1);

  const reset = (h: Hunt) => {
    setHunt(h);
    setShown(1);
    setReveal(false);
    setCand(false);
  };
  const changeLevel = (l: number) => {
    setLvl(l);
    next.current = huntStream(randomSeed(), l);
    reset(next.current());
    setN(1);
  };

  const visible = hunt.clues.slice(0, shown);
  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {KINCS_LEVELS.map((l) => (
            <button key={l} type="button" onClick={() => changeLevel(l)} className={`h-9 px-3 rounded-full text-sm font-bold border ${l === lvl ? 'bg-amber-500 text-white border-amber-500' : 'border-slate-200 dark:border-slate-700'}`}>
              {l}. oszt.
            </button>
          ))}
        </div>
        <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold">Kilépés</Button>
      </div>
      <div className="grid lg:grid-cols-[1fr_420px] gap-5 items-start">
        <div className="rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
          <CoordinatePlane
            range={hunt.range}
            highlight={cand && !reveal ? remaining(allPoints(hunt.range), visible) : []}
            marks={reveal ? [{ p: hunt.treasure, kind: 'treasure' }] : []}
          />
        </div>
        <div className="space-y-3">
          <p className="text-sm font-black uppercase tracking-wider text-slate-500">{n}. kincs</p>
          <ol className="space-y-2">
            {visible.map((c, i) => (
              <li key={c.id} className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-4 py-3 text-xl font-bold">
                <span className="text-amber-600 mr-1">{i + 1}.</span> {c.text}
              </li>
            ))}
          </ol>
          <label className="flex items-center gap-3 text-sm font-bold">
            <Switch checked={cand} onCheckedChange={setCand} /> Lehetséges helyek mutatása
          </label>
          {reveal && <p className="text-2xl font-black text-emerald-700 dark:text-emerald-400">💰 A kincs: {pt(hunt.treasure.x, hunt.treasure.y)}</p>}
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setShown(Math.min(hunt.clues.length, shown + 1))} disabled={shown >= hunt.clues.length} className="h-12 rounded-xl font-bold">
              <Lightbulb className="w-4 h-4 mr-2" /> Következő nyom
            </Button>
            <Button variant="outline" onClick={() => setReveal(true)} className="h-12 rounded-xl font-bold">
              <Eye className="w-4 h-4 mr-2" /> Felfedés
            </Button>
            <Button
              onClick={() => {
                reset(next.current());
                setN(n + 1);
              }}
              className="h-12 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black"
            >
              Következő kincs <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export const KINCS_DEF: GameDef = {
  id: 'kincs',
  title: GAME_META.kincs.title,
  emoji: GAME_META.kincs.emoji,
  path: GAME_META.kincs.path,
  tagline: 'Keresd meg a kincset a koordináta-rendszerben a nyomok alapján – 5–9. osztály',
  tone: 'from-amber-500 to-orange-600',
  levels: KINCS_LEVELS,
  defaultLevel: 5,
  levelLabel: (l) => `${l}. oszt.`,
  levelDesc: (l) => LEVEL_DESC[l] ?? '',
  durations: [120, 180, 300],
  defaultDuration: 180,
  dailyDuration: 180,
  Round: KincsRound,
  Projector: KincsProjector,
  howTo: [
    <>🗺️ <b>A kincs egy rácsponton van.</b> Az első nyom már látszik – koppints arra a pontra, ahol szerinted a kincs van.</>,
    <>💡 <b>Kevesebb nyom = több pont:</b> egy nyomból 10 pont, minden további nyom −2. A rossz tipp −3, és megmutatjuk, melyik nyomnak nem felel meg.</>,
    <>👀 Az 5–6. osztályos szinten a „Lehetséges helyek” segítség ingyenes, utána 2 pontba kerül.</>,
    <>🧭 A pontokat magyarul így írjuk: A(2; −3) – előbb az x, aztán az y.</>,
  ],
  scoreBadges: [30, 60, 100],
};

export default function KincsvadaszatGame({ onBack }: { onBack?: () => void }) {
  return <GameShell def={KINCS_DEF} onBack={onBack} />;
}
