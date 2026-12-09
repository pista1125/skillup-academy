/**
 * Keresztrejtvény (megfejtős) vektorosan, álló A4: a válaszok kockasorai – a megfejtés
 * oszlopa kiemelve –, alatta a kérdések; a második oldal a kitöltött megoldókulcs.
 * Ugyanebből a rajzból készül a képernyős előnézet és a PDF.
 */
import { footerCmd, stackLines, textCmd } from '@/lib/vectorPdf/blocks';
import { wrapInline } from '@/lib/vectorPdf/inline';
import { parseMathText } from '@/lib/vectorPdf/latex';
import { PT, shift, type Cmd, type Measure, type Page } from '@/lib/vectorPdf/types';

export interface PuzzleRow {
  question: string;
  answer: string;
  /** Ennyi kockával beljebb kezdődik a sor (a megfejtés oszlopa miatt). */
  offset?: number;
  /** A megfejtés betűjének helye a válaszban (nincs: −1 vagy hiányzik). */
  highlightIndex?: number;
}

export interface PuzzleSheet {
  title: string;
  rows: PuzzleRow[];
}

const W = 210;
const H = 297;
const M = 15;
const CW = W - 2 * M;
const CONTENT_BOTTOM = 283;
const VIOLET = '#6d28d9';
const INDIGO = '#4338ca';
const PINK = '#be185d';
const GRAY = '#64748b';

const lettersOf = (answer: string) => [...answer.toLocaleUpperCase('hu')];

function buildPage(sheet: PuzzleSheet, measure: Measure, key: boolean, s: number): { page: Page; bottom: number } {
  const cmds: Cmd[] = [];
  const em = s * PT;
  let y = M + 2;

  // ── Fejléc ──
  const ts = s * 1.8;
  const title = stackLines(wrapInline([sheet.title.trim() || 'Rejtvény'], ts, CW, measure, { bold: true, color: VIOLET }), ts, CW, 'center');
  cmds.push(...shift(title.cmds, M, y));
  y += title.h + 1.8;
  if (key) {
    cmds.push(textCmd(W / 2, y + s * 0.9 * PT * 0.8, 'MEGOLDÓKULCS – TANÁRI PÉLDÁNY', s * 0.9, { bold: true, color: PINK, align: 'center' }));
    y += s * 0.9 * PT + 2;
  }
  const hasColumn = sheet.rows.some((r) => (r.highlightIndex ?? -1) >= 0);
  const hint = key
    ? 'A kitöltött rejtvény; a kiemelt oszlop adja a megfejtést.'
    : hasColumn
      ? 'Írd a válaszokat a kockákba (egy kockába egy betű vagy számjegy)! A kiemelt oszlopban kiolvasod a megfejtést.'
      : 'Írd a válaszokat a kockákba (egy kockába egy betű vagy számjegy)!';
  const hintLines = stackLines(wrapInline([hint], s * 0.9, CW, measure, { color: GRAY }), s * 0.9, CW, 'center');
  cmds.push(...shift(hintLines.cmds, M, y));
  y += hintLines.h + 2.5;
  if (!key) {
    const ns = s * 0.9;
    const base = y + ns * PT * 0.8 + 1;
    const classX = M + CW - 34;
    cmds.push(textCmd(M, base, 'Név:', ns, { color: GRAY }));
    cmds.push({ k: 'line', x1: M + measure('Név:', ns) + 1.5, y1: base + 0.6, x2: classX - 6, y2: base + 0.6, w: 0.2, color: GRAY });
    cmds.push(textCmd(classX, base, 'Osztály:', ns, { color: GRAY }));
    cmds.push({ k: 'line', x1: classX + measure('Osztály:', ns) + 1.5, y1: base + 0.6, x2: M + CW, y2: base + 0.6, w: 0.2, color: GRAY });
    y = base + 5;
  } else {
    y += 2;
  }

  // ── Kockasorok ──
  const numW = measure('15.', s, true) + 2;
  const widest = Math.max(1, ...sheet.rows.map((r) => (r.offset ?? 0) + lettersOf(r.answer).length));
  const gap = 0.9;
  // A kocka mérete a betűmérethez igazodik, de a leghosszabb sornak is ki kell férnie.
  const cell = Math.min(2.55 * em, 9.5, (CW - numW) / widest - gap);
  const rowGap = Math.max(1.2, 0.35 * cell);
  const letterSize = (cell / PT) * 0.56;
  sheet.rows.forEach((r, i) => {
    const top = y + i * (cell + rowGap);
    cmds.push(textCmd(M + numW - 1.5, top + cell / 2 + em * 0.36, `${i + 1}.`, s, { bold: true, color: GRAY, align: 'right' }));
    lettersOf(r.answer).forEach((ch, ci) => {
      const x = M + numW + ((r.offset ?? 0) + ci) * (cell + gap);
      if (ch === ' ') {
        cmds.push({ k: 'rect', x, y: top, w: cell, h: cell, lw: 0.3, stroke: '#475569', fill: '#475569' });
        return;
      }
      const hi = r.highlightIndex === ci;
      cmds.push({ k: 'rect', x, y: top, w: cell, h: cell, lw: hi ? 0.7 : 0.3, stroke: hi ? INDIGO : '#475569', fill: hi ? '#e0e7ff' : '#ffffff' });
      if (key) {
        cmds.push(textCmd(x + cell / 2, top + cell / 2 + letterSize * PT * 0.36, ch, letterSize, { bold: true, color: hi ? INDIGO : '#000000', align: 'center' }));
      }
    });
  });
  y += sheet.rows.length * (cell + rowGap) + 4;

  // ── Kérdések ──
  const hs = s * 1.15;
  cmds.push({ k: 'line', x1: M, y1: y, x2: M + CW, y2: y, w: 0.3, color: '#e2e8f0' });
  y += 3;
  cmds.push(textCmd(M, y + hs * PT * 0.8, 'Kérdések', hs, { bold: true, color: INDIGO }));
  y += hs * PT + 2.5;
  const qGap = 0.5 * em;
  sheet.rows.forEach((r, i) => {
    const para = stackLines(wrapInline(parseMathText(r.question || '…'), s, CW - numW, measure), s, CW - numW);
    cmds.push(textCmd(M + numW - 1.5, y + para.firstBaseline, `${i + 1}.`, s, { bold: true, align: 'right' }));
    cmds.push(...shift(para.cmds, M + numW, y));
    y += para.h + qGap;
  });

  cmds.push(footerCmd(W, H, 'Készült a DiákZóna Rejtvénykészítőjével'));
  return { page: { w: W, h: H, cmds }, bottom: y };
}

const SIZES = [11.5, 11, 10.5, 10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5];

/** A rejtvény és a megoldókulcs egy-egy oldala, közös (ráférő) betűmérettel. */
export function buildPuzzlePages(sheet: PuzzleSheet, measure: Measure): { task: Page; key: Page; overflow: boolean } {
  for (const s of SIZES) {
    const task = buildPage(sheet, measure, false, s);
    const key = buildPage(sheet, measure, true, s);
    if (Math.max(task.bottom, key.bottom) <= CONTENT_BOTTOM) return { task: task.page, key: key.page, overflow: false };
  }
  const s = SIZES[SIZES.length - 1];
  return { task: buildPage(sheet, measure, false, s).page, key: buildPage(sheet, measure, true, s).page, overflow: true };
}
