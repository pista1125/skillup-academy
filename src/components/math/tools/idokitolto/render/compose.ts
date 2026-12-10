/**
 * A feladatlap összeállítása a kiválasztott típusokból: automatikus módban
 * pontosan egy oldalt tölt meg (a `counts`-ban szereplő típusok darabszáma fix, a többi
 * kitölti a maradék helyet), kézi módban minden típusból a megadott darabszámot veszi.
 * A típusok a `typeIds` sorrendjében kerülnek a lapra.
 */
import type { Measure, Page } from '@/lib/vectorPdf/types';
import { TYPE_BY_ID, taskStream, type TaskStream } from '../engine/catalog';
import type { Task, TaskType } from '../engine/types';
import { makeRng, shuffle } from '../engine/util';
import { UNITS_PER_ROW, buildKeyPages, buildTaskPages, taskSpan, type Block, type SheetStyle } from './layout';

export interface SheetConfig {
  typeIds: string[];
  /** auto: egy oldal megtöltése; manual: típusonkénti darabszám. */
  mode: 'auto' | 'manual';
  counts: Record<string, number>;
  /** Témánként csoportosítva (alcímmel) vagy összekeverve. */
  grouped: boolean;
  seed: number;
  withKey: boolean;
  style: SheetStyle;
}

export interface Sheet {
  blocks: Block[];
  total: number;
  /** Típusonként a lapra került feladatok száma. */
  perType: Record<string, number>;
  taskPages: Page[];
  keyPages: Page[];
}

export const DEFAULT_COUNT = 8;

interface Entry {
  type: TaskType;
  stream: TaskStream;
  perRow: number;
  rows: number;
  /** Automatikus módban a tanár által rögzített darabszám: ezt a típust nem bővítjük. */
  fixed?: number;
  done: boolean;
}

/** Típuson belül az ábra nélküli feladatok jönnek előbb, az ábrások utánuk (külön sorokban). */
const figureLast = (tasks: Task[]): Task[] => [...tasks.filter((t) => !t.figure), ...tasks.filter((t) => t.figure)];

const groupedBlocks = (entries: Entry[], count: (e: Entry) => number): Block[] =>
  entries.map((e) => ({ title: e.type.title, instruction: e.type.instruction, uniform: true, tasks: figureLast(e.stream.take(count(e))) }));

export function composeSheet(cfg: SheetConfig, measure: Measure): Sheet {
  const types = cfg.typeIds.map((id) => TYPE_BY_ID[id]).filter(Boolean);
  const entries: Entry[] = types.map((type) => {
    const stream = taskStream(type, cfg.seed);
    const widest = Math.max(...stream.take(6).map((t) => taskSpan(t, cfg.style.density, measure)));
    const n = cfg.counts[type.id];
    const fixed = cfg.mode === 'auto' && Number.isFinite(n) ? Math.max(1, n) : undefined;
    return { type, stream, perRow: Math.max(1, Math.floor(UNITS_PER_ROW / widest)), rows: 1, fixed, done: fixed !== undefined };
  });
  const fits = (blocks: Block[]) => buildTaskPages(blocks, cfg.style, measure).length <= 1;
  let blocks: Block[];

  if (cfg.mode === 'manual') {
    blocks = groupedBlocks(entries, (e) => Math.max(1, cfg.counts[e.type.id] ?? DEFAULT_COUNT));
  } else {
    const byRows = (e: Entry) => e.fixed ?? e.rows * e.perRow;
    // Ha típusonként egy sor sem fér egy oldalra, nincs mit bővíteni.
    if (!fits(groupedBlocks(entries, byRows))) entries.forEach((e) => { e.done = true; });
    // Körbejárva soronként bővítjük a típusokat, amíg az oldal meg nem telik.
    for (let guard = 0; guard < 400 && entries.some((e) => !e.done); guard++) {
      for (const e of entries) {
        if (e.done) continue;
        const before = e.stream.take(byRows(e)).length;
        e.rows += 1;
        const grew = e.stream.take(byRows(e)).length > before;
        if (!grew || !fits(groupedBlocks(entries, byRows))) {
          e.rows -= 1;
          e.done = true;
        }
      }
    }
    blocks = groupedBlocks(entries, byRows);
  }

  const owner = new Map<Task, string>();
  blocks.forEach((b, i) => b.tasks.forEach((t) => owner.set(t, entries[i].type.id)));

  if (!cfg.grouped && blocks.length) {
    // Keverésnél az egyforma alakú feladatok (azonos szélesség, azonos ábrafajta) kerülnek
    // egy rácsba, így a témák keverednek, a lap mégis rendezett marad.
    const all: Task[] = shuffle(makeRng(cfg.seed ^ 0x5bd1e995), blocks.flatMap((b) => b.tasks));
    const shapes = new Map<string, Task[]>();
    for (const t of all) {
      const shape = `${taskSpan(t, cfg.style.density, measure)}|${t.figure?.kind ?? ''}`;
      shapes.set(shape, [...(shapes.get(shape) ?? []), t]);
    }
    blocks = [...shapes.values()].map((tasks) => ({ uniform: true, tasks }));
    if (cfg.mode === 'auto') {
      for (let guard = 0; guard < 300 && !fits(blocks); guard++) {
        const longest = blocks.reduce((a, b) => (b.tasks.length > a.tasks.length ? b : a));
        if (longest.tasks.length <= 1) break;
        longest.tasks.pop();
      }
    }
  }

  const perType: Record<string, number> = {};
  entries.forEach((e) => { perType[e.type.id] = 0; });
  for (const b of blocks) for (const t of b.tasks) {
    const id = owner.get(t);
    if (id) perType[id] += 1;
  }

  const taskPages = buildTaskPages(blocks, cfg.style, measure);
  const keyPages = cfg.withKey ? buildKeyPages(blocks, cfg.style, measure, Math.max(1, taskPages.length)) : [];
  return { blocks, total: blocks.reduce((s, b) => s + b.tasks.length, 0), perType, taskPages, keyPages };
}

/** A teljes dokumentum oldalai: változatonként feladatlap, majd a megoldókulcsa. */
export function composeDocument(cfg: SheetConfig, variants: boolean, measure: Measure): { pages: Page[]; sheets: Sheet[] } {
  const letters = variants ? ['A', 'B'] : [undefined];
  const sheets = letters.map((variant, i) =>
    composeSheet({ ...cfg, seed: cfg.seed + i * 7919, style: { ...cfg.style, variant } }, measure));
  return { sheets, pages: sheets.flatMap((s) => [...s.taskPages, ...s.keyPages]) };
}
