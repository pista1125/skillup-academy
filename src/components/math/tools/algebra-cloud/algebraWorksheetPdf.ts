/**
 * Az algebra-felhős feladatlapok (zárójelfelbontás, kiemelés, összevonás) vektoros oldalai.
 * Egy feladatkártya: cím + kiinduló készlet (ikonok / csoportok / algebrai tagok),
 * rajzolóhely (üres felhők), és a matematikai felírás kitöltendő dobozokkal.
 * Az emojik kis PNG-képként kerülnek a lapra (emoji-függvény), minden más vektoros.
 */
import { footerCmd, textCmd } from '@/lib/vectorPdf/blocks';
import { splitEmoji } from '@/lib/vectorPdf/images';
import { PT, shift, type Cmd, type Measure, type Page } from '@/lib/vectorPdf/types';
import type { RepresentationMode } from './types';

export interface WsItem { symbol: string; emoji?: string; label?: string; coeff: number }
export interface WsGroup {
  /** Pl. „1. csomag”; egyetlen csoportnál üres. */
  title?: string;
  items: WsItem[];
  /** A csoport algebrai alakja (az „Algebrai” ábrázoláshoz). */
  text: string;
}
export interface WsTask {
  headline: string;
  sideNote: string;
  mode: RepresentationMode;
  givenLabel: string;
  groups: WsGroup[];
  workLabel: string;
  /** Üres felhők száma a rajzolóhelyen. */
  workBoxes: number;
  workHint?: string;
  eqLabel: string;
  eqHint: string;
  eqLeft: string;
  /** answer: bal = [ ]; factor: bal = [ ] · ( [ ] ) */
  eqKind: 'answer' | 'factor';
  /** A teljes jobb oldal a megoldókulcsba. */
  solution: string;
  solutionNote?: string;
}
export interface WsSheet {
  title: string;
  instructions: string;
  showHeader: boolean;
  perPage: 2 | 4;
  color: boolean;
  includeSolutions: boolean;
  theme: 'purple' | 'sky' | 'indigo';
  footerLabel: string;
  tasks: WsTask[];
}
export type EmojiFn = (ch: string) => string | null;

const W = 210;
const H = 297;
const M = 12;
const CW = W - 2 * M;
const INK = '#0f172a';
const SUB = '#475569';
const MUTED = '#94a3b8';

interface Theme { accent: string; border: string; light: string; eqAccent: string; eqBorder: string; eqFill: string; dash: string }
const THEMES: Record<WsSheet['theme'], Theme> = {
  purple: { accent: '#6d28d9', border: '#c4b5fd', light: '#f5f3ff', eqAccent: '#6d28d9', eqBorder: '#ddd6fe', eqFill: '#faf5ff', dash: '#7dd3fc' },
  sky: { accent: '#0369a1', border: '#7dd3fc', light: '#f0f9ff', eqAccent: '#047857', eqBorder: '#a7f3d0', eqFill: '#ecfdf5', dash: '#7dd3fc' },
  indigo: { accent: '#4338ca', border: '#a5b4fc', light: '#eef2ff', eqAccent: '#4338ca', eqBorder: '#c7d2fe', eqFill: '#eef2ff', dash: '#a5b4fc' },
};
const BW: Theme = { accent: INK, border: '#475569', light: '#f8fafc', eqAccent: INK, eqBorder: '#cbd5e1', eqFill: '#f8fafc', dash: '#64748b' };

export const MODE_LABEL: Record<string, string> = {
  concrete: 'Egyenként', 'concrete-fused': 'Csoportos', bridge: 'Áthidaló', abstract: 'Algebrai',
};

/** A kötőjeles előjelek helyett valódi mínuszjel. */
const nice = (s: string) => s.replace(/(^|[\s(])-/g, '$1–');

interface Box { w: number; h: number; cmds: Cmd[] }

function dashedRect(x: number, y: number, w: number, h: number, color: string, lw = 0.4): Cmd[] {
  const d = [1.6, 1.1];
  return [
    { k: 'line', x1: x, y1: y, x2: x + w, y2: y, w: lw, color, dash: d },
    { k: 'line', x1: x + w, y1: y, x2: x + w, y2: y + h, w: lw, color, dash: d },
    { k: 'line', x1: x + w, y1: y + h, x2: x, y2: y + h, w: lw, color, dash: d },
    { k: 'line', x1: x, y1: y + h, x2: x, y2: y, w: lw, color, dash: d },
  ];
}

export function buildAlgebraWorksheetPages(sheet: WsSheet, measure: Measure, emoji: EmojiFn): Page[] {
  const T = sheet.color ? THEMES[sheet.theme] : BW;
  const compact = sheet.perPage === 4;

  /** Szöveg + emoji egy sorban; (0;0) a bal szél az alapvonalon. */
  const rich = (s: string, size: number, opts: { bold?: boolean; color?: string } = {}): Box => {
    const em = size * PT;
    const cmds: Cmd[] = [];
    let x = 0;
    for (const p of splitEmoji(nice(s))) {
      if (p.emoji) {
        const d = em * 1.12;
        const src = emoji(p.text);
        if (src) cmds.push({ k: 'image', x: x + em * 0.04, y: -em * 0.88, w: d, h: d, src });
        else cmds.push({ k: 'circle', cx: x + d / 2, cy: -em * 0.32, r: d * 0.36, lw: 0.3, stroke: MUTED });
        x += d + em * 0.1;
      } else {
        cmds.push(textCmd(x, 0, p.text, size, { color: INK, ...opts }));
        x += measure(p.text, size, opts.bold);
      }
    }
    return { w: x, h: em, cmds };
  };
  /** Mint rich, de ha nem fér el, kisebb betűvel. */
  const richFit = (s: string, size: number, maxW: number, opts: { bold?: boolean; color?: string } = {}): Box & { size: number } => {
    let sz = size;
    let b = rich(s, sz, opts);
    while (b.w > maxW && sz > size * 0.55) {
      sz -= 0.5;
      b = rich(s, sz, opts);
    }
    return { ...b, size: sz };
  };

  /** Elemek sorokba tördelve, középre igazítva. */
  const flow = (tokens: Box[], maxW: number, gap: number): Box => {
    const rows: Box[][] = [];
    let row: Box[] = [];
    let rw = 0;
    for (const t of tokens) {
      if (row.length && rw + gap + t.w > maxW) { rows.push(row); row = []; rw = 0; }
      rw += (row.length ? gap : 0) + t.w;
      row.push(t);
    }
    if (row.length) rows.push(row);
    const cmds: Cmd[] = [];
    let y = 0;
    for (const r of rows) {
      const w = r.reduce((s, t) => s + t.w, 0) + gap * (r.length - 1);
      const rh = Math.max(...r.map((t) => t.h));
      let x = (maxW - w) / 2;
      for (const t of r) { cmds.push(...shift(t.cmds, x, y + (rh - t.h) / 2)); x += t.w + gap; }
      y += rh + gap;
    }
    return { w: maxW, h: Math.max(0, y - gap), cmds };
  };

  /** Egy ikon körben (konkrét ábrázolás). */
  const icon = (it: WsItem, s: number): Box => {
    const neg = it.coeff < 0;
    const cmds: Cmd[] = [{
      k: 'circle', cx: s / 2, cy: s / 2, r: s / 2 - 0.2, lw: 0.35,
      stroke: sheet.color ? (neg ? '#fda4af' : T.border) : '#64748b', fill: sheet.color && neg ? '#fff1f2' : '#ffffff',
    }];
    const ch = it.emoji || (it.symbol === '1' ? '🪙' : '');
    if (ch) {
      const src = emoji(ch);
      const d = s * 0.66;
      if (src) cmds.push({ k: 'image', x: (s - d) / 2, y: (s - d) / 2, w: d, h: d, src });
    } else {
      const size = (s / PT) * 0.55;
      cmds.push(textCmd(s / 2, s / 2 + size * PT * 0.35, it.symbol, size, { bold: true, color: INK, align: 'center' }));
    }
    if (neg) {
      cmds.push({ k: 'circle', cx: s - s * 0.12, cy: s * 0.12, r: s * 0.16, lw: 0, fill: '#f43f5e' });
      cmds.push({ k: 'line', x1: s - s * 0.2, y1: s * 0.12, x2: s - s * 0.04, y2: s * 0.12, w: 0.35, color: '#ffffff' });
    }
    return { w: s, h: s, cmds };
  };

  /** Keretes „címke” (csoportos és áthidaló ábrázolás). */
  const chip = (s: string, size: number): Box => {
    const b = rich(s, size, { bold: true, color: sheet.color ? '#312e81' : INK });
    const em = size * PT;
    const padX = em * 0.55;
    const h = em * 1.75;
    return {
      w: b.w + 2 * padX, h,
      cmds: [
        { k: 'rect', x: 0, y: 0, w: b.w + 2 * padX, h, lw: 0.3, stroke: sheet.color ? T.border : '#64748b', fill: sheet.color ? T.light : '#ffffff' },
        ...shift(b.cmds, padX, h / 2 + em * 0.36),
      ],
    };
  };

  const coeffText = (it: WsItem) => {
    const sym = it.symbol === '1' ? '' : it.symbol;
    const n = Math.abs(it.coeff);
    return `${it.coeff < 0 ? '–' : ''}${n === 1 && sym ? '' : n}${sym}`;
  };

  /** Egy csoport tartalma a megadott szélességben, legfeljebb maxH magasan. */
  const groupContent = (g: WsGroup, mode: RepresentationMode, w: number, maxH: number, iconMax: number): Box => {
    if (mode === 'concrete') {
      const units = g.items.flatMap((it) => Array.from({ length: Math.min(Math.abs(it.coeff), 30) }, () => it));
      let s = iconMax;
      let b = flow(units.map((it) => icon(it, s)), w, s * 0.18);
      while (b.h > maxH && s > 3.2) { s -= 0.4; b = flow(units.map((it) => icon(it, s)), w, s * 0.18); }
      return b;
    }
    if (mode === 'abstract') {
      const t = richFit(g.text, compact ? 10 : 12, w, { bold: true });
      return { w, h: t.h * 1.3, cmds: shift(t.cmds, (w - t.w) / 2, t.h) };
    }
    const make = (size: number): Box => mode === 'concrete-fused'
      ? flow(g.items.map((it) => chip(`${it.emoji || it.symbol} ${it.coeff} db`, size)), w, 2)
      : flow(g.items.map((it) => chip(`${coeffText(it)}${it.emoji ? ` ${it.emoji}` : ''}`, size)), w, 2);
    let size = compact ? 9.5 : 11;
    let b = make(size);
    while ((b.h > maxH || b.cmds.some((c) => (c.k === 'rect' && c.x < -0.01))) && size > 6) { size -= 0.5; b = make(size); }
    return b;
  };

  // ── Egy feladatkártya ──
  const card = (task: WsTask, num: number, x: number, y: number, w: number, h: number): Cmd[] => {
    const cmds: Cmd[] = [];
    const pad = 3;
    const iw = w - 2 * pad;
    cmds.push({ k: 'rect', x, y, w, h, lw: 0.6, stroke: sheet.color ? T.border : INK });

    // fejléc
    const ty = y + pad + 3.8;
    const label = `${num}. feladat: `;
    const lsz = compact ? 9.5 : 10.5;
    const lw = measure(label, lsz, true);
    const side = task.sideNote;
    const sw = measure(side, 7.5);
    cmds.push(textCmd(x + pad, ty, label, lsz, { bold: true, color: INK }));
    const head = richFit(task.headline, lsz, iw - lw - sw - 3, { bold: true, color: T.accent });
    cmds.push(...shift(head.cmds, x + pad + lw, ty));
    cmds.push(textCmd(x + w - pad, ty, side, 7.5, { color: SUB, align: 'right' }));
    cmds.push({ k: 'line', x1: x + pad, y1: ty + 2.2, x2: x + w - pad, y2: ty + 2.2, w: 0.25, color: '#e2e8f0' });

    // kiinduló készlet
    const gy = ty + 4.2;
    const many = task.groups.length > 1;
    const perRow = Math.min(task.groups.length, compact ? 3 : 5);
    const gGap = 2;
    const gw = many ? (iw - 4 - gGap * (perRow - 1)) / perRow : iw - 4;
    const maxH = many ? (compact ? 18 : 22) : (compact ? 30 : 34);
    const iconMax = many ? (compact ? 6.5 : 8.5) : (compact ? 8.5 : 10);
    const contents = task.groups.map((g) => groupContent(g, task.mode, gw - (many ? 3 : 0), maxH, iconMax));
    const gRows = Math.ceil(task.groups.length / perRow);
    const subTitleH = many ? 4 : 0;
    const rowH = Math.max(...contents.map((c) => c.h)) + subTitleH + (many ? 3 : 0);
    const givenH = 6 + gRows * rowH + (gRows - 1) * gGap + 2.5;
    cmds.push({ k: 'rect', x: x + pad, y: gy, w: iw, h: givenH, lw: 0.3, stroke: sheet.color ? T.border : '#cbd5e1', fill: T.light });
    cmds.push(textCmd(x + pad + 2, gy + 4, task.givenLabel, 7.5, { bold: true, color: INK }));
    cmds.push(textCmd(x + w - pad - 2, gy + 4, MODE_LABEL[task.mode] ?? '', 6.5, { color: MUTED, align: 'right' }));
    task.groups.forEach((g, i) => {
      const r = Math.floor(i / perRow);
      const c = i % perRow;
      const inRow = Math.min(perRow, task.groups.length - r * perRow);
      const rowW = inRow * gw + (inRow - 1) * gGap;
      const bx = x + pad + 2 + (iw - 4 - rowW) / 2 + c * (gw + gGap);
      const by = gy + 6 + r * (rowH + gGap);
      if (many) {
        cmds.push({ k: 'rect', x: bx, y: by, w: gw, h: rowH, lw: 0.4, stroke: sheet.color ? T.border : '#64748b', fill: '#ffffff' });
        cmds.push(textCmd(bx + gw / 2, by + 3, g.title ?? '', 6, { bold: true, color: MUTED, align: 'center' }));
        const ct = contents[i];
        cmds.push(...shift(ct.cmds, bx + 1.5, by + subTitleH + (rowH - subTitleH - ct.h) / 2));
      } else {
        const ct = contents[i];
        cmds.push(...shift(ct.cmds, bx, by + (rowH - ct.h) / 2));
      }
    });

    // matematikai felírás (alul)
    const eqH = 15;
    const ey = y + h - pad - eqH;
    cmds.push({ k: 'rect', x: x + pad, y: ey, w: iw, h: eqH, lw: 0.3, stroke: T.eqBorder, fill: T.eqFill });
    cmds.push(textCmd(x + pad + 2, ey + 4, task.eqLabel.toUpperCase(), 6.5, { bold: true, color: SUB }));
    cmds.push(textCmd(x + w - pad - 2, ey + 4, task.eqHint, 6.5, { bold: true, color: T.eqAccent, align: 'right' }));
    const eqBase = ey + 11.2;
    const eqSize = compact ? 10 : 11.5;
    const reserve = task.eqKind === 'factor' ? (compact ? 42 : 60) : (compact ? 32 : 50);
    const left = richFit(`${task.eqLeft} =`, eqSize, iw - 4 - reserve, { bold: true });
    cmds.push(...shift(left.cmds, x + pad + 2, eqBase));
    let bx = x + pad + 2 + left.w + 2;
    const bh = 6.4;
    const btop = eqBase - bh + 1.6;
    const room = x + w - pad - 2 - bx;
    if (task.eqKind === 'factor') {
      const fw = compact ? 7 : 9;
      cmds.push(...dashedRect(bx, btop, fw, bh, T.eqAccent));
      bx += fw + 1.2;
      cmds.push(textCmd(bx, eqBase, '· (', eqSize, { bold: true, color: SUB }));
      bx += measure('· (', eqSize, true) + 0.8;
      const cw = Math.max(18, room - fw - 1.2 - measure('· (', eqSize, true) - 0.8 - measure(')', eqSize, true) - 2.5);
      cmds.push(...dashedRect(bx, btop, cw, bh, T.eqAccent));
      cmds.push(textCmd(bx + cw + 0.8, eqBase, ')', eqSize, { bold: true, color: SUB }));
    } else {
      cmds.push(...dashedRect(bx, btop, Math.max(20, room), bh, T.eqAccent));
    }

    // rajzolóhely a kettő között
    const wy = gy + givenH + 2.5;
    cmds.push(textCmd(x + pad, wy + 3, task.workLabel, 7.5, { bold: true, color: SUB }));
    const by0 = wy + 5;
    const bhW = Math.max(10, ey - 2.5 - by0);
    const n = Math.max(1, task.workBoxes);
    const cols = compact ? Math.min(n, 3) : Math.min(n, 5);
    const rows = Math.ceil(n / cols);
    const cg = 2;
    const cwW = (iw - cg * (cols - 1)) / cols;
    const chW = (bhW - cg * (rows - 1)) / rows;
    for (let i = 0; i < n; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const inRow = Math.min(cols, n - r * cols);
      const off = (iw - (inRow * cwW + (inRow - 1) * cg)) / 2;
      cmds.push(...dashedRect(x + pad + off + c * (cwW + cg), by0 + r * (chW + cg), cwW, chW, sheet.color ? T.dash : '#64748b', 0.45));
    }
    if (n === 1 && task.workHint) {
      cmds.push(textCmd(x + w / 2, by0 + bhW / 2 + 1, task.workHint, 7.5, { color: '#cbd5e1', align: 'center' }));
    }
    return cmds;
  };

  // ── Oldalak ──
  const pages: Page[] = [];
  const header = (first: boolean, pageNo: number): { cmds: Cmd[]; bottom: number } => {
    const cmds: Cmd[] = [];
    if (!first) {
      cmds.push(textCmd(M, M + 3, sheet.title, 9, { bold: true, color: SUB }));
      cmds.push(textCmd(W - M, M + 3, `${pageNo}. oldal`, 9, { color: MUTED, align: 'right' }));
      cmds.push({ k: 'line', x1: M, y1: M + 5.5, x2: W - M, y2: M + 5.5, w: 0.3, color: '#cbd5e1' });
      return { cmds, bottom: M + 9 };
    }
    const badge = 'SNI ÉS GYAKORLÓ FELADATLAP';
    const bw = measure(badge, 6.5, true) + 4;
    cmds.push({ k: 'rect', x: W - M - bw, y: M, w: bw, h: 5, lw: 0.3, stroke: '#cbd5e1', fill: '#f1f5f9' });
    cmds.push(textCmd(W - M - bw / 2, M + 3.4, badge, 6.5, { bold: true, color: SUB, align: 'center' }));
    const title = richFit(sheet.title, 15, CW - bw - 4, { bold: true });
    cmds.push(...shift(title.cmds, M, M + 5));
    let y = M + 10.5;
    if (sheet.instructions.trim()) {
      // egyszerű sortörés szóközöknél
      const words = sheet.instructions.trim().split(/\s+/);
      let line = '';
      const lines: string[] = [];
      for (const wd of words) {
        const t = line ? `${line} ${wd}` : wd;
        if (measure(t, 8.5) > CW && line) { lines.push(line); line = wd; } else line = t;
      }
      if (line) lines.push(line);
      lines.forEach((l) => { cmds.push(...shift(rich(l, 8.5, { color: SUB }).cmds, M, y)); y += 4; });
    }
    if (sheet.showHeader) {
      y += 3;
      const fields = ['Név:', 'Osztály:', 'Dátum:', 'Pontszám:      /'];
      const fw = (CW - 3 * 4) / 4;
      fields.forEach((f, i) => {
        const fx = M + i * (fw + 4);
        cmds.push(textCmd(fx, y, f, 8.5, { bold: true, color: '#334155' }));
        cmds.push({ k: 'line', x1: fx, y1: y + 1.2, x2: fx + fw, y2: y + 1.2, w: 0.25, color: MUTED, dash: [0.5, 0.8] });
      });
      y += 2;
    }
    y += 2;
    cmds.push({ k: 'line', x1: M, y1: y, x2: W - M, y2: y, w: 0.7, color: INK });
    return { cmds, bottom: y + 4 };
  };

  const per = sheet.perPage;
  for (let p = 0; p * per < Math.max(1, sheet.tasks.length); p++) {
    const hd = header(p === 0, p + 1);
    const cmds = [...hd.cmds];
    const top = hd.bottom;
    const bottom = H - 13;
    const gap = 5;
    const chunk = sheet.tasks.slice(p * per, p * per + per);
    if (per === 2) {
      const ch = (bottom - top - gap) / 2;
      chunk.forEach((t, i) => cmds.push(...card(t, p * per + i + 1, M, top + i * (ch + gap), CW, ch)));
    } else {
      const cw = (CW - gap) / 2;
      const ch = (bottom - top - gap) / 2;
      chunk.forEach((t, i) => cmds.push(...card(t, p * per + i + 1, M + (i % 2) * (cw + gap), top + Math.floor(i / 2) * (ch + gap), cw, ch)));
    }
    pages.push({ w: W, h: H, cmds });
  }

  // ── Megoldókulcs ──
  if (sheet.includeSolutions) {
    let cmds: Cmd[] = [];
    let y = 0;
    const startKey = (first: boolean) => {
      cmds = [];
      pages.push({ w: W, h: H, cmds });
      cmds.push(textCmd(M, M + 5, first ? 'Megoldókulcs' : 'Megoldókulcs (folytatás)', 15, { bold: true, color: sheet.color ? '#047857' : INK }));
      const t = richFit(sheet.title, 9, CW, { color: SUB });
      cmds.push(...shift(t.cmds, M, M + 10.5));
      cmds.push({ k: 'line', x1: M, y1: M + 13, x2: W - M, y2: M + 13, w: 0.7, color: sheet.color ? '#059669' : INK });
      y = M + 19;
    };
    startKey(true);
    sheet.tasks.forEach((t, i) => {
      const hNeed = t.solutionNote ? 17 : 12;
      if (y + hNeed > H - 14) startKey(false);
      cmds.push({ k: 'rect', x: M, y, w: CW, h: hNeed - 2.5, lw: 0.3, stroke: sheet.color ? '#a7f3d0' : '#cbd5e1', fill: sheet.color ? '#f0fdf4' : '#ffffff' });
      const num = `${i + 1}.`;
      cmds.push(textCmd(M + 3, y + 6.3, num, 10.5, { bold: true, color: sheet.color ? '#047857' : INK }));
      const lw0 = measure(num, 10.5, true) + 3;
      const left = rich(`${t.eqLeft} = `, 10.5, { bold: true, color: SUB });
      const sol = rich(t.solution, 10.5, { bold: true, color: sheet.color ? '#065f46' : INK });
      const total = left.w + sol.w;
      const k = Math.min(1, (CW - 6 - lw0) / total);
      if (k < 1) {
        const l2 = richFit(`${t.eqLeft} = ${t.solution}`, 10.5, CW - 6 - lw0, { bold: true, color: INK });
        cmds.push(...shift(l2.cmds, M + 3 + lw0, y + 6.3));
      } else {
        cmds.push(...shift(left.cmds, M + 3 + lw0, y + 6.3));
        cmds.push(...shift(sol.cmds, M + 3 + lw0 + left.w, y + 6.3));
      }
      if (t.solutionNote) {
        const note = richFit(t.solutionNote, 8.5, CW - 6 - lw0, { color: SUB });
        cmds.push(...shift(note.cmds, M + 3 + lw0, y + 11.6));
      }
      y += hNeed;
    });
  }

  pages.forEach((pg, i) => {
    pg.cmds.push(footerCmd(W, H, sheet.footerLabel));
    pg.cmds.push(textCmd(W - M, H - 7, `${i + 1} / ${pages.length}. oldal`, 7, { color: MUTED, align: 'right' }));
  });
  return pages;
}
