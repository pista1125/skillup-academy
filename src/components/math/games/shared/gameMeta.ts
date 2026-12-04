// Könnyű (komponens nélküli) játéklista: útvonalak, nevek – a meghívó-értesítő és a kódos
// csatlakozás ebből tudja, melyik játék oldalára kell vinni a diákot.
import type { GameId } from '@/services/speedMathService';
import type { LevelValue } from './LevelSetup';
import type { GameDef } from './types';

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

/** Szint + a kiválasztott feladattípusok a session `typeIds` mezőjébe (a szint mindig az első). */
export const setupTypeIds = (game: GameId, level: number, topics?: string[]) => [levelTypeId(game, level), ...(topics ?? [])];

/** A session `typeIds` mezőjéből a kiválasztott feladattípusok (a szint utáni elemek). */
export const parseTopics = (typeIds: string[] | undefined): string[] => typeIds?.slice(1) ?? [];

export function parseLevel(typeIds: string[] | undefined, fallback = 5): number {
  const m = typeIds?.[0]?.match(/-g(\d+)$/);
  return m ? Number(m[1]) : fallback;
}

/** Napi kihívás azonosítója (a Firestore-szabály ezt a mintát várja). */
export const dailyIdFor = (game: GameId, day: string, level: number) => `${day}_${game}_g${level}`;

/** Melyik évfolyam feladattípusa ez az azonosító. */
export function topicLevel(def: GameDef, id: string): number | undefined {
  return def.levels.find((l) => def.topics?.(l).some((t) => t.id === id));
}

/** A ténylegesen kiválasztott feladattípusok (akár több évfolyamról); ha nincs érvényes választás, a `level` összes típusa. */
export function selectedTopics(def: GameDef, value: LevelValue): string[] {
  const valid = new Set(def.levels.flatMap((l) => (def.topics?.(l) ?? []).map((t) => t.id)));
  const chosen = (value.topics ?? []).filter((id) => valid.has(id));
  return chosen.length ? chosen : (def.topics?.(value.level) ?? []).map((t) => t.id);
}

/** A session-be kerülő típuslista: üres, ha pontosan a `level` összes típusa van kiválasztva (= nincs szűrés). */
export function activeTopics(def: GameDef, value: LevelValue): string[] {
  const sel = selectedTopics(def, value);
  const own = (def.topics?.(value.level) ?? []).map((t) => t.id);
  return sel.length === own.length && own.every((id) => sel.includes(id)) ? [] : sel;
}
