/**
 * Az algebra-felhős feladatlapok (zárójelfelbontás, kiemelés, összevonás) vektoros oldalai,
 * a korábbi (HTML-es) feladatlap kinézetével: lekerekített kártyák és felhők, színes címkék.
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

/** A régi feladatlap színei (Tailwind-árnyalatok). */
interface Theme {
  card: string; cardFill: string; head: string;
  givenFill: string; givenBorder: string; pkgBorder: string;
  chipFill: string; chipBorder: string; chipText: string; chipNum: string;
  workDash: string; workFill: string;
  eqFill: string; eqBorder: string; eqHint: string; boxDash: string;
}
const THEMES: Record<WsSheet['theme'], Theme> = {
  // zárójelfelbontás: lila
  purple: {
    card: '#d8b4fe', cardFill: '#fdfbff', head: '#7e22ce',
    givenFill: '#faf5ff', givenBorder: '#e9d5ff', pkgBorder: '#d8b4fe',
    chipFill: '#faf5ff', chipBorder: '#e9d5ff', chipText: '#581c87', chipNum: '#7e22ce',
    workDash: '#7dd3fc', workFill: '#f7fcff',
    eqFill: '#faf5ff', eqBorder: '#e9d5ff', eqHint: '#7e22ce', boxDash: '#c084fc',
  },
  // kiemelés: égszínkék, zöld felírással
  sky: {
    card: '#7dd3fc', cardFill: '#fbfdff', head: '#4338ca',
    givenFill: '#f0f9ff', givenBorder: '#bae6fd', pkgBorder: '#7dd3fc',
    chipFill: '#eef2ff', chipBorder: '#c7d2fe', chipText: '#312e81', chipNum: '#4338ca',
    workDash: '#7dd3fc', workFill: '#ffffff',
    eqFill: '#ecfdf5', eqBorder: '#a7f3d0', eqHint: '#047857', boxDash: '#818cf8',
  },
  // összevonás: indigó
  indigo: {
    card: '#a5b4fc', cardFill: '#fbfcff', head: '#4338ca',
    givenFill: '#f0f9ff', givenBorder: '#bae6fd', pkgBorder: '#a5b4fc',
    chipFill: '#eef2ff', chipBorder: '#c7d2fe', chipText: '#312e81', chipNum: '#4338ca',
    workDash: '#a5b4fc', workFill: '#fafbff',
    eqFill: '#eef2ff', eqBorder: '#c7d2fe', eqHint: '#4338ca', boxDash: '#818cf8',
  },
};
const BW: Theme = {
  card: '#1e293b', cardFill: '#ffffff', head: INK,
  givenFill: '#f8fafc', givenBorder: '#cbd5e1', pkgBorder: '#64748b',
  chipFill: '#ffffff', chipBorder: '#94a3b8', chipText: INK, chipNum: INK,
  workDash: '#64748b', workFill: '#ffffff',
  eqFill: '#f8fafc', eqBorder: '#cbd5e1', eqHint: INK, boxDash: '#475569',
};

export const MODE_LABEL: Record<string, string> = {
  concrete: '🍎 Egyenként', 'concrete-fused': '🔢 Csoportos', bridge: '🌉 Áthidaló', abstract: '📐 Algebrai',
};

/** A kötőjeles előjelek helyett nagykötőjel (a betűkészletben van, a − nincs). */
const nice = (s: string) => s.replace(/(^|[\s(])-/g, '$1–');

interface Box { w: number; h: number; cmds: Cmd[] }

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
  /** Szóközöknél tördelt több soros szöveg; (0;0) a bal felső sarok. */
  const richWrap = (s: string, size: number, maxW: number, opts: { bold?: boolean; color?: string } = {}, align: 'left' | 'center' = 'left'): Box => {
    const em = size * PT;
    const lineH = em * 1.32;
    const words = s.trim().split(/\s+/);
    const lines: Box[] = [];
    let cur = '';
    for (const wd of words) {
      const t = cur ? `${cur} ${wd}` : wd;
      if (cur && rich(t, size, opts).w > maxW) { lines.push(rich(cur, size, opts)); cur = wd; } else cur = t;
    }
    if (cur) lines.push(rich(cur, size, opts));
    const cmds: Cmd[] = [];
    lines.forEach((l, i) => cmds.push(...shift(l.cmds, align === 'center' ? (maxW - l.w) / 2 : 0, em * 0.9 + i * lineH)));
    return { w: Math.max(0, ...lines.map((l) => l.w)), h: lines.length ? em * 1.15 + (lines.length - 1) * lineH : 0, cmds };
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

  /** Egy ikon körben (konkrét ábrázolás), mint a régi lapon: kerek, színes szegély. */
  const icon = (it: WsItem, s: number): Box => {
    const neg = it.coeff < 0;
    const cmds: Cmd[] = [{
      k: 'circle', cx: s / 2, cy: s / 2, r: s / 2 - 0.3, lw: 0.55,
      stroke: sheet.color ? (neg ? '#fda4af' : T.pkgBorder) : '#64748b', fill: sheet.color && neg ? '#fff1f2' : '#ffffff',
    }];
    const ch = it.emoji || (it.symbol === '1' ? '🪙' : '');
    if (ch) {
      const src = emoji(ch);
      const d = s * 0.64;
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

  /** Lekerekített „címke” (csoportos és áthidaló ábrázolás), kis szürke felirattal. */
  const chip = (main: Box, size: number, sub?: string): Box => {
    const em = size * PT;
    const padX = em * 0.6;
    const subSize = size * 0.62;
    const subB = sub ? rich(sub, subSize, { color: MUTED }) : null;
    const inner = main.w + (subB ? em * 0.35 + subB.w : 0);
    const h = em * 1.85;
    const w = inner + 2 * padX;
    const cmds: Cmd[] = [
      { k: 'rect', x: 0, y: 0, w, h, lw: 0.5, stroke: T.chipBorder, fill: T.chipFill, r: Math.min(2.4, h / 2) },
      ...shift(main.cmds, padX, h / 2 + em * 0.36),
    ];
    if (subB) cmds.push(...shift(subB.cmds, padX + main.w + em * 0.35, h / 2 + em * 0.36));
    return { w, h, cmds };
  };
  const fusedChip = (it: WsItem, size: number): Box => {
    const ch = it.emoji || it.symbol;
    const e = rich(ch, size * 1.25);
    const num = rich(` ${it.coeff} db`, size, { bold: true, color: T.chipText });
    return chip({ w: e.w + num.w, h: num.h, cmds: [...shift(e.cmds, 0, size * PT * 0.12), ...shift(num.cmds, e.w, 0)] }, size, it.label ? `(${it.label})` : undefined);
  };
  const coeffText = (it: WsItem) => {
    const sym = it.symbol === '1' ? '' : it.symbol;
    const n = Math.abs(it.coeff);
    return `${it.coeff < 0 ? '–' : ''}${n === 1 && sym ? '' : n}${sym}`;
  };
  const bridgeChip = (it: WsItem, size: number): Box => {
    const num = rich(coeffText(it), size, { bold: true, color: T.chipNum });
    const e = it.emoji ? rich(` ${it.emoji}`, size * 1.1) : null;
    const cmds = [...num.cmds, ...(e ? shift(e.cmds, num.w, 0) : [])];
    return chip({ w: num.w + (e?.w ?? 0), h: num.h, cmds }, size, it.label ? `(${it.label})` : undefined);
  };

  /** Egy csoport tartalma a megadott szélességben, legfeljebb maxH magasan. */
  const groupContent = (g: WsGroup, mode: RepresentationMode, w: number, maxH: number, iconMax: number, many: boolean): Box => {
    if (mode === 'concrete') {
      const units = g.items.flatMap((it) => Array.from({ length: Math.min(Math.abs(it.coeff), 30) }, () => it));
      let s = iconMax;
      let b = flow(units.map((it) => icon(it, s)), w, s * 0.2);
      while (b.h > maxH && s > 3.2) { s -= 0.4; b = flow(units.map((it) => icon(it, s)), w, s * 0.2); }
      return b;
    }
    if (mode === 'abstract') {
      const t = richFit(g.text, compact ? 10 : 12, w, { bold: true, color: INK });
      return { w, h: t.h * 1.3, cmds: shift(t.cmds, (w - t.w) / 2, t.h) };
    }
    // a csomagokban (több kis felhő) nincs hely a „(Alma)” feliratnak
    const make = (size: number): Box => flow(g.items.map((it) => (mode === 'concrete-fused'
      ? fusedChip(many ? { ...it, label: undefined } : it, size)
      : bridgeChip(many ? { ...it, label: undefined } : it, size))), w, 2);
    let size = compact ? 9.5 : 11;
    let b = make(size);
    while ((b.h > maxH || b.cmds.some((c) => c.k === 'rect' && (c.x < -0.01 || c.x + c.w > w + 0.01))) && size > 6) { size -= 0.5; b = make(size); }
    return b;
  };

  // ── Egy feladatkártya ──
  const card = (task: WsTask, num: number, x: number, y: number, w: number, h: number): Cmd[] => {
    const cmds: Cmd[] = [];
    const pad = compact ? 3 : 3.5;
    const iw = w - 2 * pad;
    cmds.push({ k: 'rect', x, y, w, h, lw: 0.7, stroke: T.card, fill: T.cardFill, r: 4 });

    // fejléc: „1. Feladat: kifejezés” + jobbra a megjegyzés
    const ty = y + pad + 4;
    const label = `${num}. Feladat: `;
    const lsz = compact ? 10 : 11;
    const lw = measure(label, lsz, true);
    const side = task.sideNote;
    const ssz = compact ? 7 : 8;
    const sw = measure(side, ssz, true);
    cmds.push(textCmd(x + pad, ty, label, lsz, { bold: true, color: INK }));
    const head = richFit(task.headline, lsz, iw - lw - sw - 3, { bold: true, color: T.head });
    cmds.push(...shift(head.cmds, x + pad + lw, ty));
    cmds.push(textCmd(x + w - pad, ty, side, ssz, { bold: true, color: '#64748b', align: 'right' }));
    cmds.push({ k: 'line', x1: x + pad, y1: ty + 2.2, x2: x + w - pad, y2: ty + 2.2, w: 0.25, color: '#e2e8f0' });

    // kiinduló készlet: lekerekített, halvány hátterű doboz
    const gy = ty + 4.2;
    const modeLabel = MODE_LABEL[task.mode] ?? '';
    const mB = rich(modeLabel, 6.5, { bold: true, color: MUTED });
    const gLabel = richWrap(`☁️ ${task.givenLabel}`, compact ? 7.2 : 7.8, iw - 4 - mB.w - 3, { bold: true, color: '#1e293b' });
    const many = task.groups.length > 1;
    const perRow = Math.min(task.groups.length, compact ? 3 : 5);
    const gGap = 2;
    const gw = many ? (iw - 4 - gGap * (perRow - 1)) / perRow : iw - 4;
    const maxH = many ? (compact ? 18 : 22) : (compact ? 30 : 34);
    const iconMax = many ? (compact ? 6.5 : 8.5) : (compact ? 8.5 : 10.5);
    const contents = task.groups.map((g) => groupContent(g, task.mode, gw - (many ? 3 : 0), maxH, iconMax, many));
    const gRows = Math.ceil(task.groups.length / perRow);
    const subTitleH = many ? 4 : 0;
    const rowH = Math.max(...contents.map((c) => c.h)) + subTitleH + (many ? 3.5 : 2);
    const labelH = Math.max(gLabel.h, 3) + 3;
    const givenH = labelH + gRows * rowH + (gRows - 1) * gGap + 2.5;
    cmds.push({ k: 'rect', x: x + pad, y: gy, w: iw, h: givenH, lw: 0.35, stroke: T.givenBorder, fill: T.givenFill, r: 3 });
    cmds.push(...shift(gLabel.cmds, x + pad + 2, gy + 1.6));
    cmds.push(...shift(mB.cmds, x + w - pad - 2 - mB.w, gy + 1.6 + 6.5 * PT * 0.9));
    task.groups.forEach((g, i) => {
      const r = Math.floor(i / perRow);
      const c = i % perRow;
      const inRow = Math.min(perRow, task.groups.length - r * perRow);
      const rowW = inRow * gw + (inRow - 1) * gGap;
      const bx = x + pad + 2 + (iw - 4 - rowW) / 2 + c * (gw + gGap);
      const by = gy + labelH + r * (rowH + gGap);
      const ct = contents[i];
      if (many) {
        cmds.push({ k: 'rect', x: bx, y: by, w: gw, h: rowH, lw: 0.55, stroke: T.pkgBorder, fill: '#ffffff', r: 2 });
        cmds.push(textCmd(bx + gw / 2, by + 3, g.title ?? '', 6, { bold: true, color: MUTED, align: 'center' }));
        cmds.push(...shift(ct.cmds, bx + 1.5, by + subTitleH + (rowH - subTitleH - ct.h) / 2));
      } else {
        cmds.push(...shift(ct.cmds, bx, by + (rowH - ct.h) / 2));
      }
    });

    // matematikai felírás (alul)
    const eqSize = compact ? 10 : 11.5;
    const hintSize = compact ? 6.5 : 7;
    const hintW = measure(task.eqHint, hintSize, true);
    const eqLabel = richWrap(task.eqLabel.toUpperCase(), compact ? 6.5 : 7, iw - 4 - hintW - 3, { bold: true, color: '#64748b' });
    const eqH = eqLabel.h + 13;
    const ey = y + h - pad - eqH;
    cmds.push({ k: 'rect', x: x + pad, y: ey, w: iw, h: eqH, lw: 0.35, stroke: T.eqBorder, fill: T.eqFill, r: 3 });
    cmds.push(...shift(eqLabel.cmds, x + pad + 2.5, ey + 1.8));
    cmds.push(textCmd(x + w - pad - 2.5, ey + 1.8 + hintSize * PT * 0.9, task.eqHint, hintSize, { bold: true, color: T.eqHint, align: 'right' }));
    const eqBase = ey + eqH - 3.6;
    const bh = 6.6;
    const btop = eqBase - bh + 1.9;
    const reserve = task.eqKind === 'factor' ? (compact ? 40 : 58) : (compact ? 30 : 48);
    const left = richFit(task.eqLeft, eqSize, iw - 5 - reserve - measure(' = ', eqSize, true) - 4, { bold: true, color: INK });
    // a kifejezés fehér, keretes „kártyán”, mint a régi lapon
    const lx = x + pad + 2.5;
    cmds.push({ k: 'rect', x: lx, y: btop, w: left.w + 4, h: bh, lw: 0.3, stroke: '#e2e8f0', fill: '#ffffff', r: 1.2 });
    cmds.push(...shift(left.cmds, lx + 2, eqBase));
    let bx = lx + left.w + 4 + 1.5;
    cmds.push(textCmd(bx, eqBase, '=', eqSize, { bold: true, color: SUB }));
    bx += measure('=', eqSize, true) + 1.5;
    const room = x + w - pad - 2.5 - bx;
    const box = (bx0: number, bw: number): Cmd => ({ k: 'rect', x: bx0, y: btop, w: bw, h: bh, lw: 0.55, stroke: T.boxDash, fill: '#ffffff', r: 1.2, dash: [1.4, 0.9] });
    if (task.eqKind === 'factor') {
      const fw = compact ? 7.5 : 9;
      cmds.push(box(bx, fw));
      bx += fw + 1.2;
      cmds.push(textCmd(bx, eqBase, '· (', eqSize, { bold: true, color: SUB }));
      bx += measure('· (', eqSize, true) + 0.8;
      const cw = Math.max(18, room - fw - 1.2 - measure('· (', eqSize, true) - 0.8 - measure(')', eqSize, true) - 2.5);
      cmds.push(box(bx, cw));
      cmds.push(textCmd(bx + cw + 0.8, eqBase, ')', eqSize, { bold: true, color: SUB }));
    } else {
      cmds.push(box(bx, Math.max(20, room)));
    }

    // rajzolóhely a kettő között: szaggatott, lekerekített felhők
    const wy = gy + givenH + 2.5;
    const wLabel = richWrap(`✍️ ${task.workLabel}`, compact ? 7.2 : 7.8, iw, { bold: true, color: '#64748b' });
    cmds.push(...shift(wLabel.cmds, x + pad, wy));
    const by0 = wy + wLabel.h + 1.8;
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
      cmds.push({
        k: 'rect', x: x + pad + off + c * (cwW + cg), y: by0 + r * (chW + cg), w: cwW, h: chW,
        lw: 0.6, stroke: T.workDash, fill: T.workFill, r: n === 1 ? 4 : 3, dash: [1.8, 1.2],
      });
    }
    if (n === 1 && task.workHint) {
      const hint = richWrap(`☁️ ${task.workHint}`, 7.5, iw - 8, { bold: true, color: '#cbd5e1' }, 'center');
      cmds.push(...shift(hint.cmds, x + pad + 4, by0 + (bhW - hint.h) / 2));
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
    const bw = measure(badge, 6.5, true) + 5;
    cmds.push({ k: 'rect', x: W - M - bw, y: M, w: bw, h: 5, lw: 0.3, stroke: '#cbd5e1', fill: '#f1f5f9', r: 2.5 });
    cmds.push(textCmd(W - M - bw / 2, M + 3.4, badge, 6.5, { bold: true, color: SUB, align: 'center' }));
    const title = richFit(sheet.title, 15, CW - bw - 4, { bold: true });
    cmds.push(...shift(title.cmds, M, M + 5));
    let y = M + 7.5;
    if (sheet.instructions.trim()) {
      const ins = richWrap(sheet.instructions, 8.5, CW, { color: SUB });
      cmds.push(...shift(ins.cmds, M, y));
      y += ins.h + 1;
    }
    if (sheet.showHeader) {
      y += 5;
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
      cmds.push({ k: 'rect', x: M, y, w: CW, h: hNeed - 2.5, lw: 0.3, stroke: sheet.color ? '#a7f3d0' : '#cbd5e1', fill: sheet.color ? '#f0fdf4' : '#ffffff', r: 2.5 });
      const num = `${i + 1}.`;
      cmds.push(textCmd(M + 3, y + 6.3, num, 10.5, { bold: true, color: sheet.color ? '#047857' : INK }));
      const lw0 = measure(num, 10.5, true) + 3;
      const left = rich(`${t.eqLeft} = `, 10.5, { bold: true, color: SUB });
      const sol = rich(t.solution, 10.5, { bold: true, color: sheet.color ? '#065f46' : INK });
      if (left.w + sol.w > CW - 6 - lw0) {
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
