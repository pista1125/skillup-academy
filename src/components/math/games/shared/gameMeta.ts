// Könnyű (komponens nélküli) játéklista: útvonalak, nevek – a meghívó-értesítő és a kódos
// csatlakozás ebből tudja, melyik játék oldalára kell vinni a diákot.
import type { GameId } from '@/services/speedMathService';

export interface GameMeta {
  id: GameId;
  title: string;
  emoji: string;
  /** Útvonal a Játékok alatt (a navCatalog `id`-ja is ez a slug). */
  path: string;
  slug: string;
}

export const GAME_META: Record<GameId, GameMeta> = {
  villam: { id: 'villam', title: 'Villámszámolás', emoji: '⚡', slug: 'villamszamolas', path: '/jatekok/villamszamolas' },
  kirako: { id: 'kirako', title: 'Számkirakó', emoji: '🧩', slug: 'szamkirako', path: '/jatekok/szamkirako' },
  szamegyenes: { id: 'szamegyenes', title: 'Számegyenes-futam', emoji: '📏', slug: 'szamegyenes-futam', path: '/jatekok/szamegyenes-futam' },
  kincs: { id: 'kincs', title: 'Kincsvadászat', emoji: '🗺️', slug: 'kincsvadaszat', path: '/jatekok/kincsvadaszat' },
};

/** A session/eredmény `typeIds` mezőjében tárolt szint-azonosító, pl. „kirako-g5”. */
export const levelTypeId = (game: GameId, level: number) => `${game}-g${level}`;

export function parseLevel(typeIds: string[] | undefined, fallback = 5): number {
  const m = typeIds?.[0]?.match(/-g(\d+)$/);
  return m ? Number(m[1]) : fallback;
}

/** Napi kihívás azonosítója (a Firestore-szabály ezt a mintát várja). */
export const dailyIdFor = (game: GameId, day: string, level: number) => `${day}_${game}_g${level}`;
