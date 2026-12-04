import { GameShell } from '../shared/GameShell';
import { GAME_META } from '../shared/gameMeta';
import type { GameDef } from '../shared/types';
import { LEVEL_DESC, SZE_LEVELS, topicsFor } from './engine/items';
import { SzamegyenesRound } from './SzamegyenesRound';
import { SzamegyenesPacedHost, SzamegyenesPacedPlayer } from './SzamegyenesPaced';

export const SZAMEGYENES_DEF: GameDef = {
  id: 'szamegyenes',
  title: GAME_META.szamegyenes.title,
  emoji: GAME_META.szamegyenes.emoji,
  path: GAME_META.szamegyenes.path,
  tagline: 'Találd el, hol van a szám a számegyenesen – 1–8. osztály',
  tone: 'from-sky-500 to-indigo-600',
  levels: SZE_LEVELS,
  defaultLevel: 5,
  levelLabel: (l) => `${l}. oszt.`,
  levelDesc: (l) => LEVEL_DESC[l] ?? '',
  topics: (l) => topicsFor(l).map(({ id, title, example }) => ({ id, title, example })),
  durations: [60, 120, 180],
  defaultDuration: 120,
  dailyDuration: 120,
  Round: SzamegyenesRound,
  paced: {
    title: 'Közös tippelés',
    desc: 'Mindenki ugyanarra a feladatra tippel, a kivetítőn pontfelhőként látszanak a tippek, te fedd fel a helyes helyet.',
    steps: 10,
    Player: SzamegyenesPacedPlayer,
    Host: SzamegyenesPacedHost,
  },
  howTo: [
    <>📏 <b>Hol van a szám?</b> Koppints vagy húzd a jelölőt a számegyenesen. Néha fordítva: a jelölt pont értékét kell beírnod.</>,
    <>⭐ <b>Minél közelebb, annál több pont:</b> a szakasz 1%-án belül 10 pont, 15%-nál már 0.</>,
    <>👀 Minden tipp után megmutatjuk a helyes helyet – így fejlődik a becslésed.</>,
    <>👩‍🏫 Tanároknak: a <b>Közös tippelés</b> módban az osztály tippjei pontfelhőként jelennek meg a táblán.</>,
  ],
  scoreBadges: [60, 120, 200],
};

export default function SzamegyenesGame({ onBack }: { onBack?: () => void }) {
  return <GameShell def={SZAMEGYENES_DEF} onBack={onBack} />;
}
