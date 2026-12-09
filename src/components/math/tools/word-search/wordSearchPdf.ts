/**
 * Szókereső vektorosan (álló A4): betűrács, keresési irányok, keresendő szavak;
 * a megoldókulcsban a szavakat körülrajzolt „kapszula” jelöli.
 * Ugyanebből a rajzból készül a képernyős előnézet és a PDF.
 */
import { footerCmd, textCmd } from '@/lib/vectorPdf/blocks';
import { PT, type Cmd, type Measure, type Page } from '@/lib/vectorPdf/types';

export type Direction = 'RIGHT' | 'LEFT' | 'DOWN' | 'UP' | 'DIAGONAL_DR' | 'DIAGONAL_DL' | 'DIAGONAL_UR' | 'DIAGONAL_UL';

export interface PlacedWord {
  word: string;
  row: number;
  col: number;
  dir: Direction;
}

export interface WordSearchSheet {
  /** A rács betűi soronként. */
  letters: string[][];
  placed: PlacedWord[];
  /** A bekapcsolt irányok csoportjai: RIGHT, LEFT, DOWN, UP, DIAGONAL. */
  directions: string[];
  showWords: boolean;
}

export const DIR_OFFSETS: Record<Direction, [number, number]> = {
  RIGHT: [0, 1], LEFT: [0, -1], DOWN: [1, 0], UP: [-1, 0],
  DIAGONAL_DR: [1, 1], DIAGONAL_DL: [1, -1], DIAGONAL_UR: [-1, 1], DIAGONAL_UL: [-1, -1],
};

const W = 210;
const H = 297;
const M = 18;
const CW = W - 2 * M;
const INK = '#334155';
const INDIGO = '#4338ca';
const GREEN = '#16a34a';
const GRAY = '#64748b';

/** Kapszula (két félkörrel lezárt sáv) két cellaközéppont között. */
function capsule(x1: number, y1: number, x2: number, y2: number, r: number): [number, number][] {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const pts: [number, number][] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = a - Math.PI / 2 + (Math.PI * i) / steps;
    pts.push([x2 + r * Math.cos(t), y2 + r * Math.sin(t)]);
  }
  for (let i = 0; i <= steps; i++) {
    const t = a + Math.PI / 2 + (Math.PI * i) / steps;
    pts.push([x1 + r * Math.cos(t), y1 + r * Math.sin(t)]);
  }
  return pts;
}

/** Iránynyíl a megadott középponttal (dx, dy: egységirány). */
function arrow(cx: number, cy: number, dx: number, dy: number, len: number): Cmd[] {
  const n = Math.hypot(dx, dy) || 1;
  const ux = dx / n;
  const uy = dy / n;
  const x1 = cx - (ux * len) / 2;
  const y1 = cy - (uy * len) / 2;
  const x2 = cx + (ux * len) / 2;
  const y2 = cy + (uy * len) / 2;
  const h = len * 0.32;
  return [
    { k: 'line', x1, y1, x2: x2 - ux * h * 0.5, y2: y2 - uy * h * 0.5, w: 0.6, color: INDIGO },
    {
      k: 'poly', closed: true, lw: 0.1, stroke: INDIGO, fill: INDIGO,
      pts: [[x2, y2], [x2 - ux * h - uy * h * 0.55, y2 - uy * h + ux * h * 0.55], [x2 - ux * h + uy * h * 0.55, y2 - uy * h - ux * h * 0.55]],
    },
  ];
}

const ARROWS: Record<string, [number, number][]> = {
  RIGHT: [[1, 0]], LEFT: [[-1, 0]], DOWN: [[0, 1]], UP: [[0, -1]], DIAGONAL: [[1, -1], [1, 1], [-1, 1], [-1, -1]],
};
const DIR_NAMES: Record<string, string> = { RIGHT: 'jobbra', LEFT: 'balra', DOWN: 'lefelé', UP: 'felfelé', DIAGONAL: 'átlósan' };

function buildPage(sheet: WordSearchSheet, measure: Measure, key: boolean): Page {
  const cmds: Cmd[] = [];
  const rows = sheet.letters.length;
  const cols = sheet.letters[0]?.length ?? 0;
  let y = M + 6;
  cmds.push(textCmd(W / 2, y, 'Szókereső', 22, { bold: true, color: INK, align: 'center' }));
  y += 6;
  if (key) {
    cmds.push(textCmd(W / 2, y, 'MEGOLDÓKULCS – TANÁRI PÉLDÁNY', 9.5, { bold: true, color: '#be185d', align: 'center' }));
  } else {
    cmds.push(textCmd(W / 2, y, sheet.showWords ? 'Keresd meg a rácsban az alábbi szavakat, és karikázd be őket!' : 'Keresd meg a rácsban az elrejtett szavakat, és karikázd be őket!', 9.5, { color: GRAY, align: 'center' }));
    y += 7;
    const classX = M + CW - 34;
    cmds.push(textCmd(M, y, 'Név:', 9.5, { color: GRAY }));
    cmds.push({ k: 'line', x1: M + measure('Név:', 9.5) + 1.5, y1: y + 0.6, x2: classX - 6, y2: y + 0.6, w: 0.2, color: GRAY });
    cmds.push(textCmd(classX, y, 'Osztály:', 9.5, { color: GRAY }));
    cmds.push({ k: 'line', x1: classX + measure('Osztály:', 9.5) + 1.5, y1: y + 0.6, x2: M + CW, y2: y + 0.6, w: 0.2, color: GRAY });
  }
  y += 7;

  // ── Rács ──
  const wordRows = sheet.showWords || key ? Math.ceil(sheet.placed.length / 3) : 0;
  const reserved = 26 + wordRows * 7.5;
  const cell = Math.min(13, CW / Math.max(1, cols), (H - 16 - y - reserved) / Math.max(1, rows));
  const gw = cell * cols;
  const x0 = (W - gw) / 2;
  const y0 = y;
  const size = (cell / PT) * 0.58;
  for (let r = 0; r <= rows; r++) cmds.push({ k: 'line', x1: x0, y1: y0 + r * cell, x2: x0 + gw, y2: y0 + r * cell, w: 0.2, color: '#94a3b8' });
  for (let c = 0; c <= cols; c++) cmds.push({ k: 'line', x1: x0 + c * cell, y1: y0, x2: x0 + c * cell, y2: y0 + rows * cell, w: 0.2, color: '#94a3b8' });
  cmds.push({ k: 'rect', x: x0, y: y0, w: gw, h: rows * cell, lw: 0.5, stroke: INK });
  sheet.letters.forEach((row, r) => row.forEach((ch, c) => {
    cmds.push(textCmd(x0 + (c + 0.5) * cell, y0 + (r + 0.5) * cell + size * PT * 0.36, ch, size, { color: '#1e293b', align: 'center' }));
  }));
  if (key) {
    for (const p of sheet.placed) {
      const [dr, dc] = DIR_OFFSETS[p.dir];
      const n = p.word.length - 1;
      const cx1 = x0 + (p.col + 0.5) * cell;
      const cy1 = y0 + (p.row + 0.5) * cell;
      const cx2 = x0 + (p.col + dc * n + 0.5) * cell;
      const cy2 = y0 + (p.row + dr * n + 0.5) * cell;
      cmds.push({ k: 'poly', closed: true, lw: 0.55, stroke: GREEN, pts: capsule(cx1, cy1, cx2, cy2, cell * 0.4) });
    }
  }
  y = y0 + rows * cell + 9;

  // ── Irányok ──
  cmds.push(textCmd(M, y, 'Keresési irányok:', 11, { bold: true, color: INK }));
  let ax = M + measure('Keresési irányok:', 11, true) + 4;
  for (const d of sheet.directions) {
    for (const [dx, dy] of ARROWS[d] ?? []) {
      cmds.push(...arrow(ax + 3, y - 1.4, dx, dy, 5.2));
      ax += 7;
    }
    const label = DIR_NAMES[d] ?? '';
    cmds.push(textCmd(ax, y, label, 9, { color: GRAY }));
    ax += measure(label, 9) + 6;
  }
  y += 10;

  // ── Szavak ──
  if (sheet.showWords || key) {
    cmds.push(textCmd(M, y, 'Keresendő szavak:', 11, { bold: true, color: INK }));
    y += 7.5;
    const colW = CW / 3;
    const words = [...sheet.placed].map((p) => p.word).sort((a, b) => a.localeCompare(b, 'hu'));
    words.forEach((w, i) => {
      const x = M + (i % 3) * colW;
      const wy = y + Math.floor(i / 3) * 7.5;
      cmds.push({ k: 'rect', x, y: wy - 3.3, w: 3.6, h: 3.6, lw: 0.25, stroke: GRAY });
      cmds.push(textCmd(x + 5.5, wy, w, 11, { bold: true, color: '#1e293b' }));
    });
  }

  cmds.push(footerCmd(W, H, 'Készült a DiákZóna Szókereső-készítőjével'));
  return { w: W, h: H, cmds };
}

export function buildWordSearchPages(sheet: WordSearchSheet, measure: Measure): { task: Page; key: Page } {
  return { task: buildPage(sheet, measure, false), key: buildPage(sheet, measure, true) };
}
