/**
 * A feladatlap tördelése: fekvő A4, két hasáb, a hasábokon belül rácsba rendezett
 * feladatcellák. Egy cella oszthatatlan: nem törik sorba, és nem csúszik szét két
 * hasáb vagy oldal közé. A szélesebb feladat szélesebb cellát kap.
 */
import { layoutInline } from '@/lib/vectorPdf/inline';
import { PT, shift, type Cmd, type Inline, type InlineBox, type Measure, type Page } from '@/lib/vectorPdf/types';
import type { Figure, Task } from '../engine/types';
import { figureMinWidth, renderFigure, type FigureBox } from './figures';

export type Density = 'laza' | 'normal' | 'suru';

export interface SheetStyle {
  title: string;
  density: Density;
  /** „A” vagy „B”, ha két változat készül. */
  variant?: string;
}

/** Egy feladatcsoport a lapon; `uniform` esetén minden cellája egyforma széles. */
export interface Block {
  title?: string;
  instruction?: string;
  tasks: Task[];
  uniform: boolean;
}

export const PAGE_W = 297;
export const PAGE_H = 210;
const MARGIN_X = 10;
const CONTENT_TOP = 22;
const CONTENT_BOTTOM = 201;
const GUTTER = 9;
const HALF_W = (PAGE_W - 2 * MARGIN_X - GUTTER) / 2;
/** A hasáb 60 egységre oszlik, így 1–6 egyenlő oszlop mind kijön. */
const UNITS = 60;
const UNIT_W = HALF_W / UNITS;
const GRAY = '#6b6b6b';

interface FlowStyle {
  size: number;
  rowGap: number;
  blockGap: number;
  colGap: number;
  spans: number[];
  headers: boolean;
}

const TASK_STYLES: Record<Density, FlowStyle> = {
  laza: { size: 12.5, rowGap: 5.4, blockGap: 2.6, colGap: 2.6, spans: [10, 12, 15, 20, 30, 60], headers: true },
  normal: { size: 11.5, rowGap: 4.1, blockGap: 2.2, colGap: 2.6, spans: [10, 12, 15, 20, 30, 60], headers: true },
  suru: { size: 10.5, rowGap: 2.9, blockGap: 1.6, colGap: 2.3, spans: [10, 12, 15, 20, 30, 60], headers: true },
};

const keyStyle = (size: number): FlowStyle => ({
  size, rowGap: size * 0.17, blockGap: 0.6, colGap: 2, spans: [5, 6, 10, 12, 15, 20, 30, 60], headers: false,
});

interface CellIn {
  num: number;
  inline: Inline;
  fig?: Figure;
}

interface FlowBlock {
  title?: string;
  instruction?: string;
  cells: CellIn[];
  uniform: boolean;
}

interface Cell extends CellIn {
  box: InlineBox;
  span: number;
}

interface PlacedCell extends Cell {
  figBox?: FigureBox;
  /** Az ábra magassága a szöveg előtti térközzel együtt. */
  figH: number;
}

interface Row {
  cells: PlacedCell[];
  figH: number;
  asc: number;
  desc: number;
  h: number;
}

/** A sorszám oszlopa két számjegyre van méretezve; a háromjegyű a cellaközbe lóg. */
function numberWidth(style: FlowStyle, measure: Measure): number {
  return measure('88.', style.size * 0.74, false) + 1.3;
}

function measureCells(block: FlowBlock, style: FlowStyle, numW: number, measure: Measure): Cell[] {
  const cells = block.cells.map((c): Cell => {
    const box = layoutInline(c.inline, style.size, measure);
    const figW = c.fig ? figureMinWidth(c.fig, style.size, measure) : 0;
    const need = numW + Math.max(box.w, figW) + style.colGap;
    const span = style.spans.find((s) => s * UNIT_W >= need) ?? UNITS;
    return { ...c, box, span };
  });
  if (block.uniform) {
    const max = Math.max(...cells.map((c) => c.span));
    cells.forEach((c) => { c.span = max; });
  }
  return cells;
}

function buildRows(cells: Cell[], style: FlowStyle, numW: number, measure: Measure): Row[] {
  const em = style.size * PT;
  const rows: Row[] = [];
  let current: Cell[] = [];
  let used = 0;
  const flush = () => {
    if (!current.length) return;
    const placed = current.map((c): PlacedCell => {
      if (!c.fig) return { ...c, figH: 0 };
      const figBox = renderFigure(c.fig, c.span * UNIT_W - numW - style.colGap, style.size, measure);
      return { ...c, figBox, figH: figBox.h + (c.box.w > 0 ? 1.3 : 0) };
    });
    const hasText = placed.some((c) => c.box.w > 0);
    const figH = Math.max(...placed.map((c) => c.figH));
    const asc = hasText ? Math.max(0.72 * em, ...placed.map((c) => c.box.asc)) : 0;
    const desc = hasText ? Math.max(0.16 * em, ...placed.map((c) => c.box.desc)) : 0;
    rows.push({ cells: placed, figH, asc, desc, h: figH + asc + desc });
    current = [];
    used = 0;
  };
  for (const c of cells) {
    // Ábrás és ábra nélküli feladat nem kerül egy sorba.
    if (used + c.span > UNITS || (current.length > 0 && !!current[0].fig !== !!c.fig)) flush();
    current.push(c);
    used += c.span;
  }
  flush();
  return rows;
}

function flow(blocks: FlowBlock[], style: FlowStyle, measure: Measure, chrome: () => Cmd[]): Page[] {
  const total = blocks.reduce((s, b) => s + b.cells.length, 0);
  if (!total) return [];
  const numSize = style.size * 0.74;
  const numW = numberWidth(style, measure);
  const pages: Page[] = [];
  let half = -1;
  let x0 = 0;
  let y = 0;
  let cmds: Cmd[] = [];
  const nextHalf = () => {
    half += 1;
    if (half % 2 === 0) {
      cmds = chrome();
      pages.push({ w: PAGE_W, h: PAGE_H, cmds });
    }
    x0 = MARGIN_X + (half % 2) * (HALF_W + GUTTER);
    y = CONTENT_TOP;
  };
  nextHalf();

  for (const block of blocks) {
    if (!block.cells.length) continue;
    const rows = buildRows(measureCells(block, style, numW, measure), style, numW, measure);
    const hasHeader = style.headers && !!block.title;
    const headSize = style.size * 0.8;
    const headH = hasHeader ? headSize * PT * 0.95 + 2.3 : 0;
    if (y > CONTENT_TOP && y + headH + rows[0].h > CONTENT_BOTTOM) nextHalf();

    if (hasHeader) {
      const base = y + headSize * PT * 0.78;
      // A matematikai szedőn át, hogy a rajzolt jelek (−, ≈, ≤ …) itt is megjelenjenek.
      const title = layoutInline([block.title!], headSize, measure, { bold: true });
      cmds.push(...shift(title.cmds, x0, base));
      let end = x0 + title.w;
      if (block.instruction) {
        const ins = layoutInline([block.instruction], headSize * 0.92, measure, { color: GRAY });
        if (end + 2.2 + ins.w <= x0 + HALF_W) {
          cmds.push(...shift(ins.cmds, end + 2.2, base));
          end += 2.2 + ins.w;
        }
      }
      if (end + 3 < x0 + HALF_W) {
        cmds.push({ k: 'line', x1: end + 1.8, y1: base - headSize * PT * 0.3, x2: x0 + HALF_W, y2: base - headSize * PT * 0.3, w: 0.15, color: '#bdbdbd' });
      }
      y += headH;
    }

    for (const row of rows) {
      if (y > CONTENT_TOP && y + row.h > CONTENT_BOTTOM) nextHalf();
      const baseline = y + row.figH + row.asc;
      let x = x0;
      for (const cell of row.cells) {
        const label = `${cell.num}.`;
        if (cell.figBox) {
          const figTop = y + row.figH - cell.figH;
          cmds.push({ k: 'text', x: x + numW - 1.1, y: figTop + numSize * PT * 0.78 + 0.5, s: label, size: numSize, color: GRAY, align: 'right' });
          cmds.push(...shift(cell.figBox.cmds, x + numW, figTop));
        } else {
          cmds.push({ k: 'text', x: x + numW - 1.1, y: baseline, s: label, size: numSize, color: GRAY, align: 'right' });
        }
        cmds.push(...shift(cell.box.cmds, x + numW, baseline));
        x += cell.span * UNIT_W;
      }
      y += row.h + style.rowGap;
    }
    y += style.blockGap;
  }
  return pages;
}

function chromeFor(style: SheetStyle, key: boolean, measure: Measure): () => Cmd[] {
  return () => {
    const right = PAGE_W - MARGIN_X;
    const cmds: Cmd[] = [];
    const title = key ? `Megoldókulcs – ${style.title}` : style.title;
    cmds.push({ k: 'text', x: MARGIN_X, y: 15.2, s: title, size: 13, bold: true });
    let x = right;
    if (style.variant) {
      cmds.push({ k: 'rect', x: right - 7, y: 9.6, w: 7, h: 7, lw: 0.3, stroke: '#111111' });
      cmds.push({ k: 'text', x: right - 3.5, y: 15.1, s: style.variant, size: 12, bold: true, align: 'center' });
      x = right - 11;
    }
    if (!key) {
      const field = (label: string, lineW: number) => {
        cmds.push({ k: 'line', x1: x - lineW, y1: 15.8, x2: x, y2: 15.8, w: 0.2, color: '#333333' });
        x -= lineW + 1.5;
        cmds.push({ k: 'text', x, y: 15.2, s: label, size: 10, align: 'right' });
        x -= measure(label, 10, false) + 5;
      };
      field('Osztály:', 16);
      field('Név:', 58);
    }
    cmds.push({ k: 'line', x1: MARGIN_X, y1: 18.4, x2: right, y2: 18.4, w: 0.35, color: '#111111' });
    cmds.push({ k: 'line', x1: PAGE_W / 2, y1: CONTENT_TOP - 1, x2: PAGE_W / 2, y2: CONTENT_BOTTOM, w: 0.15, color: '#c8c8c8' });
    cmds.push({
      k: 'text', x: PAGE_W / 2, y: 206, size: 7, color: '#9a9a9a', align: 'center',
      s: 'Készült a DiákZóna Időkitöltő feladatlap-készítőjével – diakzona.hu',
    });
    return cmds;
  };
}

function toFlow(blocks: Block[], cell: (t: Task, num: number) => CellIn): FlowBlock[] {
  let num = 0;
  return blocks.map((b) => ({
    title: b.title, instruction: b.instruction, uniform: b.uniform,
    cells: b.tasks.map((t) => cell(t, ++num)),
  }));
}

/** A feladatok oldalai (az előoldal). */
export function buildTaskPages(blocks: Block[], style: SheetStyle, measure: Measure): Page[] {
  const cells = toFlow(blocks, (t, num) => ({ num, inline: t.body, fig: t.figure }));
  return flow(cells, TASK_STYLES[style.density], measure, chromeFor(style, false, measure));
}

/** A megoldókulcs oldalai; a betűméret addig csökken, amíg `maxPages` oldalra ráfér. */
export function buildKeyPages(blocks: Block[], style: SheetStyle, measure: Measure, maxPages = 1): Page[] {
  const cells = toFlow(blocks, (t, num) => ({ num, inline: t.answer, fig: t.answerFigure }));
  let pages: Page[] = [];
  for (const size of [10, 9, 8, 7.2]) {
    pages = flow(cells, keyStyle(size), measure, chromeFor(style, true, measure));
    if (pages.length <= maxPages) break;
  }
  return pages;
}

/** Egy feladat cellaszélessége rácsegységben (a hasáb 60 egység). */
export function taskSpan(task: Task, density: Density, measure: Measure): number {
  const style = TASK_STYLES[density];
  const cell = { num: 1, inline: task.body, fig: task.figure };
  return measureCells({ uniform: false, cells: [cell] }, style, numberWidth(style, measure), measure)[0].span;
}

export const UNITS_PER_ROW = UNITS;
