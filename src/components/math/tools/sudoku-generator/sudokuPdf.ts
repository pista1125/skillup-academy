/**
 * Sudoku-lapok vektorosan (álló A4): a feladványok oldala és a megoldókulcs.
 * Ugyanebből a rajzból készül a képernyős előnézet és a PDF.
 */
import { footerCmd, textCmd } from '@/lib/vectorPdf/blocks';
import type { Cmd, Measure, Page } from '@/lib/vectorPdf/types';
import type { SudokuDifficulty, SudokuType } from '@/lib/sudokuUtils';

export interface SudokuPuzzle {
  board: number[][];
  solution: number[][];
}

const W = 210;
const H = 297;
const M = 18;
const BLUE = '#1d4ed8';
const PINK = '#be185d';
const GRAY = '#64748b';
const GIVEN = '#000000';
const FILLED = '#4338ca';

export const TYPE_LABEL: Record<SudokuType, string> = {
  classic: 'Klasszikus 9×9',
  extreme: 'Extrém-X 9×9',
  mini6: 'Junior 6×6',
  mini4: 'Mini 4×4',
};

export const DIFFICULTY_LABEL: Record<SudokuDifficulty, string> = {
  easy: 'Könnyű',
  medium: 'Közepes',
  hard: 'Nehéz',
  expert: 'Profi',
};

/** A dobozok mérete (szélesség × magasság cellában). */
const boxOf = (type: SudokuType): [number, number] => (type === 'mini4' ? [2, 2] : type === 'mini6' ? [3, 2] : [3, 3]);

/** Rács elrendezés a darabszám szerint (oszlop × sor). */
const gridOf = (n: number): [number, number] => (n <= 1 ? [1, 1] : n === 2 ? [1, 2] : n <= 4 ? [2, 2] : [2, 3]);

function drawSudoku(p: SudokuPuzzle, type: SudokuType, x0: number, y0: number, side: number, solution: boolean, label: string): Cmd[] {
  const cmds: Cmd[] = [];
  const board = solution ? p.solution : p.board;
  const n = board.length;
  const cell = side / n;
  const [bw, bh] = boxOf(type);
  cmds.push(textCmd(x0, y0 - 2.2, label, 9.5, { bold: true, color: GRAY }));
  if (type === 'extreme') {
    for (let i = 0; i < n; i++) {
      for (const c of new Set([i, n - 1 - i])) {
        cmds.push({ k: 'rect', x: x0 + c * cell, y: y0 + i * cell, w: cell, h: cell, lw: 0, fill: '#ffe4e6' });
      }
    }
  }
  // Vékony cellavonalak, majd a vastag dobozhatárok és a keret.
  for (let i = 1; i < n; i++) {
    if (i % bw) cmds.push({ k: 'line', x1: x0 + i * cell, y1: y0, x2: x0 + i * cell, y2: y0 + side, w: 0.2, color: '#9ca3af' });
    if (i % bh) cmds.push({ k: 'line', x1: x0, y1: y0 + i * cell, x2: x0 + side, y2: y0 + i * cell, w: 0.2, color: '#9ca3af' });
  }
  for (let i = bw; i < n; i += bw) cmds.push({ k: 'line', x1: x0 + i * cell, y1: y0, x2: x0 + i * cell, y2: y0 + side, w: 0.6, color: '#000000' });
  for (let i = bh; i < n; i += bh) cmds.push({ k: 'line', x1: x0, y1: y0 + i * cell, x2: x0 + side, y2: y0 + i * cell, w: 0.6, color: '#000000' });
  cmds.push({ k: 'rect', x: x0, y: y0, w: side, h: side, lw: 0.8, stroke: '#000000' });
  // Számok: a cella közepére, a számjegy-magasság szerint függőlegesen középre.
  const size = Math.min(24, (cell / 0.3528) * 0.58);
  const capH = size * 0.3528 * 0.714;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const v = board[r][c];
      if (!v) continue;
      const given = p.board[r][c] !== 0;
      cmds.push(textCmd(x0 + (c + 0.5) * cell, y0 + (r + 0.5) * cell + capH / 2, String(v), size, {
        bold: given, color: given ? GIVEN : FILLED, align: 'center',
      }));
    }
  }
  return cmds;
}

function buildPage(puzzles: SudokuPuzzle[], type: SudokuType, difficulty: SudokuDifficulty, solution: boolean, measure: Measure): Page {
  const cmds: Cmd[] = [];
  cmds.push(textCmd(W / 2, 22, `Sudoku – ${TYPE_LABEL[type]}`, 20, { bold: true, color: BLUE, align: 'center' }));
  let y = 29;
  if (solution) {
    cmds.push(textCmd(W / 2, y, 'MEGOLDÓKULCS – TANÁRI PÉLDÁNY', 9.5, { bold: true, color: PINK, align: 'center' }));
    y += 5;
  }
  cmds.push(textCmd(W / 2, y, `Nehézség: ${DIFFICULTY_LABEL[difficulty]}`, 9, { color: GRAY, align: 'center' }));
  if (!solution) {
    y += 4.6;
    cmds.push(textCmd(W / 2, y, type === 'extreme' ? 'Írd be a hiányzó számokat: minden sorban, oszlopban, dobozban és a két átlóban mindegyik pontosan egyszer szerepeljen!' : 'Írd be a hiányzó számokat úgy, hogy minden sorban, oszlopban és dobozban mindegyik pontosan egyszer szerepeljen!', 8.5, { color: GRAY, align: 'center' }));
  }
  if (!solution) {
    y += 7;
    const nameW = measure('Név:', 9.5);
    cmds.push(textCmd(M, y, 'Név:', 9.5, { color: GRAY }));
    cmds.push({ k: 'line', x1: M + nameW + 1.5, y1: y + 0.6, x2: W - M - 40, y2: y + 0.6, w: 0.2, color: GRAY });
    const classW = measure('Osztály:', 9.5);
    cmds.push(textCmd(W - M - 34, y, 'Osztály:', 9.5, { color: GRAY }));
    cmds.push({ k: 'line', x1: W - M - 34 + classW + 1.5, y1: y + 0.6, x2: W - M, y2: y + 0.6, w: 0.2, color: GRAY });
  }
  const top = y + 10;
  const bottom = H - 16;
  const [cols, rows] = gridOf(puzzles.length);
  const cellW = (W - 2 * M) / cols;
  const cellH = (bottom - top) / rows;
  const side = Math.min(cellW - 12, cellH - 14, 150);
  puzzles.forEach((p, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x0 = M + c * cellW + (cellW - side) / 2;
    const y0 = top + r * cellH + (cellH - side) / 2 + 2;
    cmds.push(...drawSudoku(p, type, x0, y0, side, solution, puzzles.length > 1 ? `${i + 1}. feladvány` : ''));
  });
  cmds.push(footerCmd(W, H, 'Készült a DiákZóna Sudoku-generátorával'));
  return { w: W, h: H, cmds };
}

/** A feladványok oldala és a megoldókulcs oldala. */
export function buildSudokuPages(puzzles: SudokuPuzzle[], type: SudokuType, difficulty: SudokuDifficulty, measure: Measure): { task: Page; key: Page } {
  return {
    task: buildPage(puzzles, type, difficulty, false, measure),
    key: buildPage(puzzles, type, difficulty, true, measure),
  };
}
