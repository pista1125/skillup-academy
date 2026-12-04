import type { ComponentType, ReactNode } from 'react';
import type { GameId, SpeedMathPlayer, SpeedMathSession } from '@/services/speedMathService';
import type { RoundResult, RoundStats } from '../villamszamolas/engine/types';

/** Egy időre menő kör (gyakorlás, napi kihívás, párbaj, osztályjáték). */
export interface RoundProps {
  seed: number;
  level: number;
  /** A kiválasztott feladattípusok (üres/hiányzó = a szint összes típusa). */
  topics?: string[];
  durationSec: number;
  countdownSec?: number;
  onProgress?: (stats: RoundStats) => void;
  onFinish: (result: RoundResult) => void;
  onQuit?: () => void;
  badge?: ReactNode;
}

/** Tanár által léptetett közös játék – diák oldal. */
export interface PacedPlayerProps {
  session: SpeedMathSession;
  playerId: string;
  me: SpeedMathPlayer | null;
}

/** Tanár által léptetett közös játék – tanári (kivetített) oldal. */
export interface PacedHostProps {
  session: SpeedMathSession;
  players: SpeedMathPlayer[];
  onFinish: () => void;
}

/** Egy szinten belül bepipálható feladattípus. */
export interface GameTopic {
  id: string;
  title: string;
  example: string;
}

export interface GameDef {
  id: Exclude<GameId, 'villam'>;
  title: string;
  emoji: string;
  path: string;
  /** Rövid alcím a fejlécben. */
  tagline: string;
  /** Tailwind színátmenet a fejléchez és a gombokhoz, pl. „from-teal-500 to-emerald-600”. */
  tone: string;
  levels: number[];
  defaultLevel: number;
  levelLabel: (level: number) => string;
  levelDesc: (level: number) => string;
  /** Szintenként bepipálható feladattípusok (ha a játék támogatja). */
  topics?: (level: number) => GameTopic[];
  durations: number[];
  defaultDuration: number;
  dailyDuration: number;
  Round: ComponentType<RoundProps>;
  /** Helyi kivetítő mód (a tanár léptet, a válasz szóban születik). */
  Projector?: ComponentType<{ level: number; onExit: () => void }>;
  /** Tanár által léptetett közös játék (pl. közös tippelés). */
  paced?: {
    title: string;
    desc: string;
    steps: number;
    Player: ComponentType<PacedPlayerProps>;
    Host: ComponentType<PacedHostProps>;
  };
  howTo: ReactNode[];
  /** Kitűzőkhöz: egy körben elért pontszám-küszöbök (bronz, ezüst, arany). */
  scoreBadges: [number, number, number];
}
