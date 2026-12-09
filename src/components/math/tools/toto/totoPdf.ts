/**
 * Totó feladatlap vektoros tördelése (álló A4): kérdések (csoportokra vágható
 * hasábokban), totótáblázat a válaszokkal, megfejtéssáv, majd ugyanez megoldókulccsal.
 * A rajzutasításokból készül a képernyős előnézet és a PDF is.
 */
import { wrapInline } from '@/lib/vectorPdf/inline';
import { parseMathText } from '@/lib/vectorPdf/latex';
import { PT, shift, type Cmd, type InlineBox, type Measure, type Page } from '@/lib/vectorPdf/types';

export interface TotoItem {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  randomLetters: string[];
}

export interface TotoSheet {
  title: string;
  questions: TotoItem[];
  /** Megfejtés: a helyes válaszok sarkában álló betűk adják ki. Üresen a tippsor (1, 2, X) a megoldás. */
  solutionWord: string;
  isTopToBottom: boolean;
  /** Ennyi részre vágható a kérdések blokkja (1–4). */
  groupCount: number;
}

export const PAGE_W = 210;
export const PAGE_H = 297;
const M = 14;
const CW = PAGE_W - 2 * M;
const CONTENT_BOTTOM = 283;

const INK = '#000000';
const AMBER = '#c2410c';
const GRAY = '#64748b';
const RULE = '#cbd5e1';
const GRID = '#94a3b8';
const HEAD_BG = '#eef2f6';
const NUM_BG = '#f8fafc';
const GREEN = '#15803d';
const GREEN_BG = '#dcfce7';
const RED = '#dc2626';

export const optionSymbol = (i: number) => (i === 0 ? '1' : i === 1 ? '2' : 'X');

const cleanWord = (w: string) => w.replace(/\s+/g, '').toLocaleUpperCase('hu');

/** A megoldássáv adott helyére kerülő jel (megfejtés betűje vagy a tipp). */
export function solutionChar(sheet: TotoSheet, qIdx: number): string {
  const word = cleanWord(sheet.solutionWord);
  if (!word) {
    const q = sheet.questions[qIdx];
    return q ? optionSymbol(q.correctAnswerIndex) : '';
  }
  const chars = [...word];
  return (sheet.isTopToBottom ? chars[qIdx] : chars[chars.length - 1 - qIdx]) ?? '';
}

/** A kis betű egy válaszcella sarkában (csak megfejtéses totónál). */
export function cornerLetter(sheet: TotoSheet, qIdx: number, oIdx: number): string {
  if (!cleanWord(sheet.solutionWord)) return '';
  const q = sheet.questions[qIdx];
  return q.correctAnswerIndex === oIdx ? solutionChar(sheet, qIdx) : q.randomLetters[oIdx] ?? '';
}

interface Para {
  h: number;
  w: number;
  /** A bal felső sarokhoz képest; `align` szerint a megadott szélességen belül. */
  cmds: Cmd[];
  firstBaseline: number;
}

/** Sorok egymás alá szedve. */
function stack(lines: InlineBox[], size: number, width: number, align: 'left' | 'center' = 'left'): Para {
  const em = size * PT;
  const gap = 0.28 * em;
  const cmds: Cmd[] = [];
  let y = 0;
  let firstBaseline = 0;
  lines.forEach((l, i) => {
    const base = y + Math.max(l.asc, 0.74 * em);
    if (i === 0) firstBaseline = base;
    cmds.push(...shift(l.cmds, align === 'center' ? (width - l.w) / 2 : 0, base));
    y = base + Math.max(l.desc, 0.22 * em) + gap;
  });
  return { h: Math.max(0, y - gap), w: Math.max(0, ...lines.map((l) => l.w)), cmds, firstBaseline };
}

const text = (x: number, y: number, s: string, size: number, opts: Partial<Extract<Cmd, { k: 'text' }>> = {}): Cmd =>
  ({ k: 'text', x, y, s, size, color: INK, ...opts });

/** Kis olló a vágóvonal végén; `vertical`: lefelé futó vonal teteje. */
function scissors(x: number, y: number, vertical: boolean): Cmd[] {
  const p = (a: number, b: number): [number, number] => (vertical ? [x + a, y + b] : [x + b, y + a]);
  const c = (a: number, b: number): Cmd => {
    const [cx, cy] = p(a, b);
    return { k: 'circle', cx, cy, r: 0.75, lw: 0.25, stroke: GRAY };
  };
  const seg = (a1: number, b1: number, a2: number, b2: number): Cmd => {
    const [x1, y1] = p(a1, b1);
    const [x2, y2] = p(a2, b2);
    return { k: 'line', x1, y1, x2, y2, w: 0.3, color: GRAY };
  };
  return [c(-1.05, 0), c(1.05, 0), seg(-0.75, 0.7, 0.85, 4.2), seg(0.75, 0.7, -0.85, 4.2)];
}

function sectionHeading(label: string, x: number, y: number, size: number, measure: Measure): { cmds: Cmd[]; h: number } {
  const hs = size * 0.86;
  const base = y + hs * PT * 0.8;
  const w = measure(label, hs, true);
  return {
    h: hs * PT + 2.4,
    cmds: [
      text(x, base, label, hs, { bold: true }),
      { k: 'line', x1: x + w + 2, y1: base - hs * PT * 0.3, x2: x + CW, y2: base - hs * PT * 0.3, w: 0.2, color: RULE },
    ],
  };
}

function buildPage(sheet: TotoSheet, measure: Measure, key: boolean, s: number): { page: Page; bottom: number } {
  const cmds: Cmd[] = [];
  const em = s * PT;
  const qs = sheet.questions;
  const hasWord = !!cleanWord(sheet.solutionWord);
  let y = M;

  // ── Fejléc ──
  const titleSize = s * 1.7;
  const title = stack(
    wrapInline([sheet.title.trim().toLocaleUpperCase('hu') || 'TOTÓ'], titleSize, CW, measure, { bold: true, color: AMBER }),
    titleSize, CW, 'center',
  );
  cmds.push(...shift(title.cmds, M, y));
  y += title.h + 1.6;
  const sub = 'Válaszd ki a helyes megoldást a három lehetőség közül!';
  cmds.push(text(PAGE_W / 2, y + s * 0.9 * PT * 0.8, sub, s * 0.9, { align: 'center', color: '#334155' }));
  y += s * 0.9 * PT + 2.2;
  if (key) {
    const ks = s * 0.92;
    const label = 'MEGOLDÓKULCS';
    const w = measure(label, ks, true) + 8;
    cmds.push({ k: 'rect', x: (PAGE_W - w) / 2, y, w, h: ks * PT + 2.4, lw: 0.3, stroke: '#fca5a5', fill: '#fef2f2' });
    cmds.push(text(PAGE_W / 2, y + 1.2 + ks * PT * 0.78, label, ks, { bold: true, color: RED, align: 'center' }));
    y += ks * PT + 2.4 + 3;
  } else {
    const ns = s * 0.9;
    const base = y + ns * PT * 0.8 + 1;
    const nameW = measure('Név:', ns);
    const classW = measure('Osztály:', ns);
    const classX = M + CW - 34;
    cmds.push(text(M, base, 'Név:', ns, { color: GRAY }));
    cmds.push({ k: 'line', x1: M + nameW + 1.5, y1: base + 0.6, x2: classX - 6, y2: base + 0.6, w: 0.2, color: GRAY });
    cmds.push(text(classX, base, 'Osztály:', ns, { color: GRAY }));
    cmds.push({ k: 'line', x1: classX + classW + 1.5, y1: base + 0.6, x2: M + CW, y2: base + 0.6, w: 0.2, color: GRAY });
    y = base + 4.2;
  }

  // ── Kérdések ──
  const qHead = sectionHeading('KÉRDÉSEK', M, y, s, measure);
  cmds.push(...qHead.cmds);
  y += qHead.h;
  const groups = Math.min(4, Math.max(1, sheet.groupCount));
  const cols = groups === 4 ? 2 : groups;
  const rows = groups === 4 ? 2 : 1;
  const gapX = 9;
  const cellW = (CW - gapX * (cols - 1)) / cols;
  const per = Math.ceil(qs.length / groups) || 1;
  const numW = measure('15.', s, true) + 1.6;
  const qGap = 0.55 * em;
  const cutGapY = 5;
  const gridTop = y;
  for (let r = 0; r < rows; r++) {
    let rowH = 0;
    for (let c = 0; c < cols; c++) {
      const start = (r * cols + c) * per;
      const x = M + c * (cellW + gapX);
      let cy = y;
      qs.slice(start, start + per).forEach((q, k) => {
        const para = stack(wrapInline(parseMathText(q.question || '…'), s, cellW - numW, measure), s, cellW - numW);
        cmds.push(text(x + numW - 1.2, cy + para.firstBaseline, `${start + k + 1}.`, s, { bold: true, color: AMBER, align: 'right' }));
        cmds.push(...shift(para.cmds, x + numW, cy));
        cy += para.h + qGap;
      });
      rowH = Math.max(rowH, cy - y - qGap);
    }
    y += rowH;
    if (r < rows - 1) {
      const ly = y + cutGapY / 2;
      cmds.push(...scissors(M - 5.5, ly, false));
      cmds.push({ k: 'line', x1: M - 0.5, y1: ly, x2: M + CW, y2: ly, w: 0.25, color: GRID, dash: [1.6, 1.2] });
      y += cutGapY;
    }
  }
  for (let c = 1; c < cols; c++) {
    const lx = M + c * (cellW + gapX) - gapX / 2;
    cmds.push(...scissors(lx, gridTop - 5.2, true));
    cmds.push({ k: 'line', x1: lx, y1: gridTop - 0.6, x2: lx, y2: y + 1, w: 0.25, color: GRID, dash: [1.6, 1.2] });
  }
  y += 4.5;

  // ── Totótáblázat ──
  const tHead = sectionHeading('VÁLASZOK (TOTÓTÁBLÁZAT)', M, y, s, measure);
  cmds.push(...tHead.cmds);
  y += tHead.h;
  const hs = s * 0.86;
  const numColW = Math.max(14, measure('Sorszám', hs, true) + 4);
  const optW = (CW - numColW) / 3;
  const padX = 1.8;
  const letterSize = s * 0.72;
  const letterRoom = hasWord ? measure('W', letterSize, true) + 0.6 : 0;
  const tableTop = y;
  const headH = hs * PT + 3.6;
  cmds.push({ k: 'rect', x: M, y, w: CW, h: headH, lw: 0, fill: HEAD_BG });
  ['Sorszám', '1', '2', 'X'].forEach((label, i) => {
    const cx = i === 0 ? M + numColW / 2 : M + numColW + optW * (i - 0.5);
    cmds.push(text(cx, y + headH / 2 + hs * PT * 0.36, label, hs, { bold: true, align: 'center' }));
  });
  y += headH;
  const rowLines: number[] = [y];
  const highlights: Cmd[] = [];
  qs.forEach((q, qi) => {
    const paras = [0, 1, 2].map((oi) => {
      const correct = key && q.correctAnswerIndex === oi;
      const lines = wrapInline(parseMathText(q.options[oi] || '…'), s, optW - 2 * (padX + letterRoom), measure, correct ? { bold: true, color: GREEN } : {});
      return stack(lines, s, optW - 2 * (padX + letterRoom), 'center');
    });
    const contentH = Math.max(...paras.map((p) => p.h));
    const rowH = Math.max(2.5 * em, contentH + 3.4);
    cmds.push({ k: 'rect', x: M, y, w: numColW, h: rowH, lw: 0, fill: NUM_BG });
    cmds.push(text(M + numColW / 2, y + rowH / 2 + em * 0.36, `${qi + 1}.`, s, { bold: true, align: 'center' }));
    paras.forEach((p, oi) => {
      const x = M + numColW + oi * optW;
      const correct = key && q.correctAnswerIndex === oi;
      if (correct) {
        cmds.push({ k: 'rect', x, y, w: optW, h: rowH, lw: 0, fill: GREEN_BG });
        highlights.push({ k: 'rect', x: x + 0.3, y: y + 0.3, w: optW - 0.6, h: rowH - 0.6, lw: 0.6, stroke: GREEN });
      }
      cmds.push(...shift(p.cmds, x + padX + letterRoom, y + (rowH - p.h) / 2));
      const letter = cornerLetter(sheet, qi, oi);
      if (letter) {
        cmds.push(text(x + optW - 1.1, y + rowH - 1.1, letter, letterSize, { bold: true, color: correct ? GREEN : GRAY, align: 'right' }));
      }
    });
    y += rowH;
    rowLines.push(y);
  });
  for (const ly of rowLines) cmds.push({ k: 'line', x1: M, y1: ly, x2: M + CW, y2: ly, w: 0.25, color: GRID });
  [numColW, numColW + optW, numColW + 2 * optW].forEach((dx) => {
    cmds.push({ k: 'line', x1: M + dx, y1: tableTop, x2: M + dx, y2: y, w: 0.25, color: GRID });
  });
  cmds.push({ k: 'rect', x: M, y: tableTop, w: CW, h: y - tableTop, lw: 0.45, stroke: GRAY });
  cmds.push(...highlights);
  y += 5;

  // ── Megfejtés / tippsor ──
  const sHead = sectionHeading(hasWord ? 'MEGFEJTÉS – A HELYES VÁLASZOK SARKÁBAN ÁLLÓ BETŰK' : 'TIPPSOR – A HELYES VÁLASZOK JELE (1, 2 VAGY X)', M, y, s, measure);
  cmds.push(...sHead.cmds);
  y += sHead.h + 0.5;
  const n = Math.max(1, qs.length);
  const bgap = 1;
  const bw = Math.min(13, (CW - bgap * (n - 1)) / n);
  const startX = M + (CW - (bw * n + bgap * (n - 1))) / 2;
  const numH = s * 0.72 * PT + 2.2;
  const boxH = Math.max(8, 2.2 * em);
  for (let i = 0; i < n; i++) {
    const x = startX + i * (bw + bgap);
    cmds.push({ k: 'rect', x, y, w: bw, h: numH, lw: 0.25, stroke: GRID, fill: HEAD_BG });
    cmds.push(text(x + bw / 2, y + numH / 2 + s * 0.72 * PT * 0.36, String(i + 1), s * 0.72, { bold: true, align: 'center' }));
    cmds.push({ k: 'rect', x, y: y + numH, w: bw, h: boxH, lw: 0.25, stroke: GRID });
    if (key) {
      const ch = solutionChar(sheet, i);
      const cs = s * 1.15;
      if (ch) cmds.push(text(x + bw / 2, y + numH + boxH / 2 + cs * PT * 0.36, ch, cs, { bold: true, align: 'center', color: GREEN }));
    }
  }
  y += numH + boxH;

  // ── Lábléc ──
  cmds.push(text(PAGE_W / 2, PAGE_H - 7, 'Készült a DiákZóna Totó-készítőjével – diakzona.hu', 7, { color: '#94a3b8', align: 'center' }));
  return { page: { w: PAGE_W, h: PAGE_H, cmds }, bottom: y };
}

/** Betűméretek, amelyekkel próbálkozunk, hogy a lap egy oldalra férjen. */
const SIZES = [11, 10.5, 10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6];

/** A feladatlap és a megoldókulcs egy-egy oldala, közös (ráférő) betűmérettel. */
export function buildTotoPages(sheet: TotoSheet, measure: Measure): { task: Page; key: Page; size: number; overflow: boolean } {
  for (const s of SIZES) {
    const task = buildPage(sheet, measure, false, s);
    const key = buildPage(sheet, measure, true, s);
    if (Math.max(task.bottom, key.bottom) <= CONTENT_BOTTOM) return { task: task.page, key: key.page, size: s, overflow: false };
  }
  const s = SIZES[SIZES.length - 1];
  return { task: buildPage(sheet, measure, false, s).page, key: buildPage(sheet, measure, true, s).page, size: s, overflow: true };
}

