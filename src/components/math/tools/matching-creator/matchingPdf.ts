/**
 * Párosító feladatlap vektorosan (álló A4): koordinátás rács az elemekkel, „Keresd a párját!”
 * kitöltő sorok, betűkulcs a megfejtéshez, és ugyanez megoldókulccsal.
 * Ugyanebből a rajzból készül a képernyős előnézet és a PDF.
 */
import { footerCmd, stackLines, textCmd } from '@/lib/vectorPdf/blocks';
import type { ImageAsset } from '@/lib/vectorPdf/images';
import { wrapInline } from '@/lib/vectorPdf/inline';
import { parseMathText } from '@/lib/vectorPdf/latex';
import { PT, shift, type Cmd, type Inline, type Measure, type Page } from '@/lib/vectorPdf/types';

export type MatchingItemType = 'text' | 'math' | 'image';

export interface MatchingItem {
  /** Rácshely, pl. „B3”. */
  pos: string;
  content: string;
  type: MatchingItemType;
  groupId: string;
  /** 0: a csoport fő eleme (ehhez keresik a párokat). */
  elementIndex: number;
}

export interface MatchingSheet {
  title: string;
  groupSize: number;
  /** Megfejtés: csoportonként egy betű (üresen nincs betűkulcs). */
  solution: string;
  /** A rács elemei a rácsbeli sorrendben (soronként A–D). */
  items: MatchingItem[];
  /** A képelemek betöltve (forrás → kép); ami hiányzik vagy null, helyette felirat. */
  images: Record<string, ImageAsset | null | undefined>;
}

export const COLS = 4;
export const COL_LABELS = ['A', 'B', 'C', 'D'];

const W = 210;
const H = 297;
const M = 14;
const CW = W - 2 * M;
const CONTENT_BOTTOM = 283;
const BLUE = '#1d4ed8';
const RED = '#dc2626';
const GRAY = '#64748b';
const GRID = '#334155';
const HEAD_BG = '#eef2f6';
const GROUP_COLORS = ['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed', '#0891b2', '#dc2626', '#65a30d', '#c026d3', '#0d9488', '#ea580c', '#4f46e5'];

/** Rácshely a sorszámból (soronként A–D). */
export const posOf = (idx: number) => `${COL_LABELS[idx % COLS]}${Math.floor(idx / COLS) + 1}`;

/** Rácshelyek sorrendje: oszlop, majd sor szerint (A1, A2, …, A10, B1, …). */
export const comparePos = (a: string, b: string) => a.charCodeAt(0) - b.charCodeAt(0) || Number(a.slice(1)) - Number(b.slice(1));

/** A fő elemek a rács sorrendjében. */
export const mainItemsOf = (items: MatchingItem[]) => items.filter((it) => it.elementIndex === 0);

/** Csoport → megfejtésbetű (a fő elemek rácsbeli sorrendje szerint). */
export function letterMap(items: MatchingItem[], solution: string): Map<string, string> {
  const map = new Map<string, string>();
  const word = [...solution.replace(/\s+/g, '').toLocaleUpperCase('hu')];
  if (!word.length) return map;
  mainItemsOf(items).forEach((it, i) => map.set(it.groupId, word[i % word.length] ?? ''));
  return map;
}

/** A csoport többi elemének helye, az elemek sorrendjében. */
export const partnersOf = (items: MatchingItem[], groupId: string): string[] =>
  items.filter((it) => it.groupId === groupId && it.elementIndex !== 0).sort((a, b) => a.elementIndex - b.elementIndex).map((it) => it.pos);

/** Egy elem szövege a szedőnek: a „math” típus egésze képlet, a „text”-ben $…$ lehet. */
function inlineOf(it: MatchingItem): Inline {
  if (it.type === 'math') return parseMathText(it.content.includes('$') ? it.content : `$${it.content}$`);
  return parseMathText(it.content);
}

function heading(label: string, x: number, y: number, size: number, measure: Measure): { cmds: Cmd[]; h: number } {
  const base = y + size * PT * 0.8;
  const w = measure(label, size, true);
  return {
    h: size * PT + 2.4,
    cmds: [
      textCmd(x, base, label, size, { bold: true }),
      { k: 'line', x1: x + w + 2, y1: base - size * PT * 0.3, x2: x + CW, y2: base - size * PT * 0.3, w: 0.2, color: '#cbd5e1' },
    ],
  };
}

function buildPage(sheet: MatchingSheet, measure: Measure, key: boolean, s: number): { page: Page; bottom: number } {
  const cmds: Cmd[] = [];
  const em = s * PT;
  const { items, groupSize } = sheet;
  const letters = letterMap(items, sheet.solution);
  const hasWord = letters.size > 0;
  const mains = mainItemsOf(items);
  const groupNo = new Map(mains.map((it, i) => [it.groupId, i]));
  let y = M;

  // ── Fejléc ──
  const ts = s * 1.7;
  const title = stackLines(wrapInline([sheet.title.trim() || 'Párosító'], ts, CW, measure, { bold: true, color: BLUE }), ts, CW, 'center');
  cmds.push(...shift(title.cmds, M, y));
  y += title.h + 1.6;
  const sub = groupSize === 2
    ? 'Párosítsd össze az összetartozó elemeket!'
    : `Keresd meg az összetartozó elemeket: mindegyik csoportban ${groupSize} elem van!`;
  cmds.push(textCmd(W / 2, y + s * 0.9 * PT * 0.8, sub, s * 0.9, { align: 'center', color: '#334155' }));
  y += s * 0.9 * PT + 2.4;
  if (key) {
    const ks = s * 0.92;
    const label = 'MEGOLDÓKULCS';
    const w = measure(label, ks, true) + 8;
    cmds.push({ k: 'rect', x: (W - w) / 2, y, w, h: ks * PT + 2.4, lw: 0.3, stroke: '#fca5a5', fill: '#fef2f2' });
    cmds.push(textCmd(W / 2, y + 1.2 + ks * PT * 0.78, label, ks, { bold: true, color: RED, align: 'center' }));
    y += ks * PT + 5.4;
  } else {
    const ns = s * 0.9;
    const base = y + ns * PT * 0.8 + 1;
    const classX = M + CW - 34;
    cmds.push(textCmd(M, base, 'Név:', ns, { color: GRAY }));
    cmds.push({ k: 'line', x1: M + measure('Név:', ns) + 1.5, y1: base + 0.6, x2: classX - 6, y2: base + 0.6, w: 0.2, color: GRAY });
    cmds.push(textCmd(classX, base, 'Osztály:', ns, { color: GRAY }));
    cmds.push({ k: 'line', x1: classX + measure('Osztály:', ns) + 1.5, y1: base + 0.6, x2: M + CW, y2: base + 0.6, w: 0.2, color: GRAY });
    y = base + 4.6;
  }

  // ── Rács ──
  const labelW = 10;
  const colW = (CW - labelW) / COLS;
  const headH = s * 0.9 * PT + 3.6;
  const gridTop = y;
  cmds.push({ k: 'rect', x: M, y, w: CW, h: headH, lw: 0, fill: HEAD_BG });
  COL_LABELS.forEach((l, c) => cmds.push(textCmd(M + labelW + (c + 0.5) * colW, y + headH / 2 + s * 0.9 * PT * 0.36, l, s * 0.95, { bold: true, align: 'center' })));
  y += headH;
  const rowLines = [gridTop, y];
  const cs = s * 1.08;
  const pad = 2;
  // A megoldókulcs sarokszámának helye mindkét oldalon kimarad, így a két lap tördelése azonos.
  const corner = measure('12.', s * 0.7, true) + 0.6;
  const textW = colW - 2 * pad - 2 * corner;
  const imgMaxH = Math.max(12, 2.6 * s);
  const rows = Math.ceil(items.length / COLS);
  for (let r = 0; r < rows; r++) {
    const cells = items.slice(r * COLS, r * COLS + COLS).map((it) => {
      if (it.type === 'image') {
        const img = sheet.images[it.content];
        if (img) {
          const k = Math.min(textW / img.w, imgMaxH / img.h);
          return { kind: 'image' as const, w: img.w * k, h: img.h * k, src: img.dataUrl };
        }
        const lines = wrapInline(['[a kép nem tölthető be]'], s * 0.75, textW, measure, { color: GRAY });
        return { kind: 'text' as const, para: stackLines(lines, s * 0.75, textW, 'center') };
      }
      const lines = wrapInline(inlineOf(it), cs, textW, measure);
      return { kind: 'text' as const, para: stackLines(lines, cs, textW, 'center') };
    });
    const contentH = Math.max(0, ...cells.map((c) => (c.kind === 'image' ? c.h : c.para.h)));
    const rowH = Math.max(3.2 * em, contentH + 2 * pad + 1.6);
    cmds.push({ k: 'rect', x: M, y, w: labelW, h: rowH, lw: 0, fill: HEAD_BG });
    cmds.push(textCmd(M + labelW / 2, y + rowH / 2 + em * 0.36, `${r + 1}.`, s * 0.95, { bold: true, align: 'center' }));
    cells.forEach((c, i) => {
      const x = M + labelW + i * colW;
      if (c.kind === 'image') {
        cmds.push({ k: 'image', x: x + (colW - c.w) / 2, y: y + (rowH - c.h) / 2, w: c.w, h: c.h, src: c.src });
      } else {
        cmds.push(...shift(c.para.cmds, x + pad + corner, y + (rowH - c.para.h) / 2));
      }
      if (key) {
        // A megoldókulcsban minden elem sarkában a csoportja sorszáma, csoportonként más színnel.
        const it = items[r * COLS + i];
        const g = groupNo.get(it.groupId) ?? 0;
        cmds.push(textCmd(x + colW - 1.2, y + s * 0.7 * PT + 1, `${g + 1}.`, s * 0.7, { bold: true, color: GROUP_COLORS[g % GROUP_COLORS.length], align: 'right' }));
      }
    });
    y += rowH;
    rowLines.push(y);
  }
  for (const ly of rowLines) cmds.push({ k: 'line', x1: M, y1: ly, x2: M + CW, y2: ly, w: 0.3, color: GRID });
  for (let c = 0; c <= COLS; c++) {
    const lx = M + labelW + c * colW;
    cmds.push({ k: 'line', x1: lx, y1: gridTop, x2: lx, y2: y, w: 0.3, color: GRID });
  }
  cmds.push({ k: 'rect', x: M, y: gridTop, w: CW, h: y - gridTop, lw: 0.6, stroke: GRID });
  y += 6;

  // ── Keresd a párját! ──
  const hd = heading('KERESD A PÁRJÁT!', M, y, s * 0.9, measure);
  cmds.push(...hd.cmds);
  y += hd.h;
  const hint = hasWord
    ? 'Írd a vonalakra a párok helyét (pl. B3), a négyzetbe pedig a betűjüket a betűkulcsból!'
    : 'Írd a vonalakra az összetartozó elemek helyét (pl. B3)!';
  cmds.push(textCmd(M, y + s * 0.82 * PT * 0.8, hint, s * 0.82, { color: GRAY }));
  y += s * 0.82 * PT + 3.2;
  const ls = s;
  const labelBoxW = measure('D10 –', ls, true) + 1.5;
  const blankW = Math.max(12, measure('D10', ls, true) + 6);
  const boxSide = Math.max(5.5, 1.9 * em);
  const entryW = labelBoxW + (groupSize - 1) * (blankW + 2) + (hasWord ? boxSide + 3 : 0);
  const entryCols = Math.max(1, Math.min(3, Math.floor((CW + 8) / (entryW + 8))));
  const entryColW = CW / entryCols;
  const entryH = Math.max(8, 2.6 * em);
  const perCol = Math.ceil(mains.length / entryCols);
  mains.forEach((it, i) => {
    const col = Math.floor(i / perCol);
    const row = i % perCol;
    const x = M + col * entryColW;
    const base = y + row * entryH + entryH * 0.62;
    cmds.push(textCmd(x, base, `${it.pos} –`, ls, { bold: true }));
    const partners = partnersOf(items, it.groupId);
    for (let d = 0; d < groupSize - 1; d++) {
      const bx = x + labelBoxW + d * (blankW + 2);
      cmds.push({ k: 'line', x1: bx, y1: base + 0.8, x2: bx + blankW, y2: base + 0.8, w: 0.25, color: '#94a3b8', dash: [0.9, 0.9] });
      if (key && partners[d]) cmds.push(textCmd(bx + blankW / 2, base, partners[d], ls, { bold: true, color: RED, align: 'center' }));
    }
    if (hasWord) {
      const bx = x + labelBoxW + (groupSize - 1) * (blankW + 2) + 2;
      cmds.push({ k: 'rect', x: bx, y: base - boxSide + 1.3, w: boxSide, h: boxSide, lw: 0.3, stroke: '#64748b' });
      if (key) cmds.push(textCmd(bx + boxSide / 2, base - boxSide / 2 + 1.3 + em * 0.36, letters.get(it.groupId) ?? '', ls, { bold: true, color: RED, align: 'center' }));
    }
  });
  y += perCol * entryH + 4;

  // ── Betűkulcs (megfejtéshez) ──
  if (hasWord) {
    const bk = heading('BETŰKULCS', M, y, s * 0.9, measure);
    cmds.push(...bk.cmds);
    y += bk.h + 0.5;
    const others = items.filter((it) => it.elementIndex !== 0).sort((a, b) => comparePos(a.pos, b.pos));
    const cw = Math.max(10, measure('D10', s * 0.8, true) + 4);
    const perRow = Math.max(1, Math.floor((CW + 1) / (cw + 1)));
    const topH = s * 0.8 * PT + 2.2;
    const botH = Math.max(6, 2 * em);
    others.forEach((it, i) => {
      const x = M + (i % perRow) * (cw + 1);
      const ty = y + Math.floor(i / perRow) * (topH + botH + 1.5);
      cmds.push({ k: 'rect', x, y: ty, w: cw, h: topH, lw: 0.25, stroke: '#94a3b8', fill: HEAD_BG });
      cmds.push(textCmd(x + cw / 2, ty + topH / 2 + s * 0.8 * PT * 0.36, it.pos, s * 0.8, { bold: true, align: 'center' }));
      cmds.push({ k: 'rect', x, y: ty + topH, w: cw, h: botH, lw: 0.25, stroke: '#94a3b8' });
      cmds.push(textCmd(x + cw / 2, ty + topH + botH / 2 + em * 0.36, letters.get(it.groupId) ?? '', s, { bold: true, color: BLUE, align: 'center' }));
    });
    y += Math.ceil(others.length / perRow) * (topH + botH + 1.5);
  }

  cmds.push(footerCmd(W, H, 'Készült a DiákZóna Párosító-készítőjével'));
  return { page: { w: W, h: H, cmds }, bottom: y };
}

const SIZES = [11, 10.5, 10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6];

/** A feladatlap és a megoldókulcs egy-egy oldala, közös (ráférő) betűmérettel. */
export function buildMatchingPages(sheet: MatchingSheet, measure: Measure): { task: Page; key: Page; overflow: boolean } {
  for (const s of SIZES) {
    const task = buildPage(sheet, measure, false, s);
    const key = buildPage(sheet, measure, true, s);
    if (Math.max(task.bottom, key.bottom) <= CONTENT_BOTTOM) return { task: task.page, key: key.page, overflow: false };
  }
  const s = SIZES[SIZES.length - 1];
  return { task: buildPage(sheet, measure, false, s).page, key: buildPage(sheet, measure, true, s).page, overflow: true };
}
