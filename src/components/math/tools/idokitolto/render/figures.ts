/**
 * A feladatok ábrái rajzutasításokként. Az origó az ábra bal felső sarka,
 * a szélességet a cella adja, a magasságot az ábra számolja ki.
 */
import { layoutInline } from '@/lib/vectorPdf/inline';
import { PT, shift, type Cmd, type InlineBox, type Measure } from '@/lib/vectorPdf/types';
import type {
  CircleFigure, ClockFigure, CoordFigure, DotsFigure, Figure, GridFigure, NumberLineFigure, PolygonFigure, RectFigure,
} from '../engine/types';

export interface FigureBox {
  h: number;
  cmds: Cmd[];
}

const INK = '#111111';
const LINE_LEFT = 3.5;
const LINE_RIGHT = 5.5;

type Vec = [number, number];
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Vec, k: number): Vec => [a[0] * k, a[1] * k];
const len = (a: Vec) => Math.hypot(a[0], a[1]) || 1;
const unit = (a: Vec): Vec => mul(a, 1 / len(a));

/** Felirat középre igazítva egy pont köré (a dobozt is figyelembe véve). */
function labelAt(box: InlineBox, center: Vec): Cmd[] {
  return shift(box.cmds, center[0] - box.w / 2, center[1] + (box.asc - box.desc) / 2);
}

/** Felirat egy pont mellé, a megadott irányba eltolva úgy, hogy ne érjen a ponthoz. */
function labelBeside(box: InlineBox, at: Vec, dir: Vec, gap: number): Cmd[] {
  const d = unit(dir);
  const reach = Math.abs(d[0]) * (box.w / 2) + Math.abs(d[1]) * ((box.asc + box.desc) / 2);
  return labelAt(box, add(at, mul(d, gap + reach)));
}

function arcPoints(c: Vec, r: number, a1: number, a2: number, steps = 14): Vec[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = a1 + ((a2 - a1) * i) / steps;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Vec;
  });
}

// ─── Számegyenes ──────────────────────────────────────────────────────────
function numberLine(fig: NumberLineFigure, width: number, size: number, measure: Measure): FigureBox {
  const labelSize = size * 0.78;
  const y = fig.points.length ? labelSize * PT * 0.9 + 2.8 : 2.2;
  const x = (i: number) => LINE_LEFT + (i * (width - LINE_LEFT - LINE_RIGHT)) / fig.n;
  const labelled = new Set(fig.labels.map((l) => l.i));
  const cmds: Cmd[] = [
    { k: 'line', x1: 0.8, y1: y, x2: width - 1.6, y2: y, w: 0.3, color: INK },
    { k: 'poly', closed: true, lw: 0.1, fill: INK, stroke: INK, pts: [[width - 0.2, y], [width - 2.6, y - 0.95], [width - 2.6, y + 0.95]] },
  ];
  for (let i = 0; i <= fig.n; i++) {
    const long = labelled.has(i) || (!!fig.major && i % fig.major === 0);
    const t = long ? 1.7 : 1.0;
    cmds.push({ k: 'line', x1: x(i), y1: y - t, x2: x(i), y2: y + t, w: long ? 0.3 : 0.22, color: INK });
  }
  let bottom = y + 1.7;
  // A szomszédos feliratok ne érjenek össze: az ütközőket szétnyomjuk.
  const placed = [...fig.labels].sort((p, q) => p.i - q.i).map((label) => {
    const box = layoutInline(label.text, labelSize, measure);
    return { box, left: x(label.i) - box.w / 2 };
  });
  for (let k = 1; k < placed.length; k++) {
    const prev = placed[k - 1];
    const cur = placed[k];
    const overlap = prev.left + prev.box.w + 1.0 - cur.left;
    if (overlap > 0) {
      prev.left -= overlap / 2;
      cur.left += overlap / 2;
    }
  }
  for (const { box, left } of placed) {
    const base = y + 1.7 + 0.9 + box.asc;
    cmds.push(...shift(box.cmds, left, base));
    bottom = Math.max(bottom, base + box.desc);
  }
  for (const p of fig.points) {
    cmds.push({ k: 'circle', cx: x(p.i), cy: y, r: 0.85, lw: 0.1, fill: INK, stroke: INK });
    cmds.push({ k: 'text', x: x(p.i), y: y - 2.3, s: p.name, size: labelSize, bold: true, align: 'center', color: INK });
  }
  return { h: bottom + 0.6, cmds };
}

// ─── Téglalap ─────────────────────────────────────────────────────────────
function rect(fig: RectFigure, width: number, size: number, measure: Measure): FigureBox {
  const labelSize = size * 0.8;
  const la = layoutInline(fig.la, labelSize, measure);
  const lb = layoutInline(fig.lb, labelSize, measure);
  const ratio = Math.min(2.4, Math.max(1, fig.a / fig.b));
  let w = Math.max(8, Math.min(width - lb.w - 3, 27));
  let h = w / ratio;
  if (h > 11.5) {
    h = 11.5;
    w = h * ratio;
  }
  const x0 = 0.4;
  const y0 = 0.4;
  const baseA = y0 + h + 1.6 + la.asc;
  return {
    h: baseA + la.desc + 0.5,
    cmds: [
      { k: 'rect', x: x0, y: y0, w, h, lw: 0.35, stroke: INK },
      ...shift(la.cmds, x0 + (w - la.w) / 2, baseA),
      ...shift(lb.cmds, x0 + w + 1.4, y0 + h / 2 + lb.asc / 2),
    ],
  };
}

// ─── Sokszög, szög ────────────────────────────────────────────────────────
/** A sokszög rajzának méretei: függőleges és vízszintes hely a feliratoknak. */
function polygonFrame(fig: PolygonFigure, size: number, measure: Measure) {
  const labelSize = size * 0.78;
  // Szögfeliratos ábrának több hely kell, különben a feliratok összeérnek.
  const H = Math.max(fig.h ?? 26, fig.angles?.some((a) => a.text) ? 30 : 0);
  const margin = labelSize * PT * 1.25 + 1.2;
  const all: Vec[] = [...fig.pts, ...(fig.extra ?? []).flatMap((e) => [e.from, e.to])];
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const bw = Math.max(maxX - minX, 1e-6);
  const bh = Math.max(maxY - minY, 1e-6);
  const labels = [...(fig.sides ?? []).map((x) => x.text), ...(fig.extra ?? []).flatMap((e) => (e.text ? [e.text] : []))];
  const sideRoom = Math.max(0, ...labels.map((t) => layoutInline(t, labelSize, measure).w)) + 1.5;
  const offX = Math.max(margin, Math.min(sideRoom, 13));
  const kH = (H - 2 * margin) / bh;
  return { labelSize, H, margin, minX, maxY, bw, bh, offX, kH, natural: bw * kH + 2 * offX };
}

function polygon(fig: PolygonFigure, width: number, size: number, measure: Measure): FigureBox {
  const { labelSize, H, margin, minX, maxY, bw, offX, kH } = polygonFrame(fig, size, measure);
  const k = Math.min(Math.max(4, width - 2 * offX) / bw, kH);
  const map = (p: Vec): Vec => [offX + (p[0] - minX) * k, margin + (maxY - p[1]) * k];
  const pts = fig.pts.map(map);
  const n = pts.length;
  const centroid: Vec = mul(pts.reduce((a, b) => add(a, b), [0, 0] as Vec), 1 / n);
  const cmds: Cmd[] = [{ k: 'poly', pts, closed: !fig.open, lw: 0.35, stroke: INK }];

  for (const e of fig.extra ?? []) {
    const a = map(e.from);
    const b = map(e.to);
    cmds.push({ k: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], w: 0.25, color: INK, dash: e.solid ? undefined : [1, 0.8] });
    if (e.text) {
      const box = layoutInline(e.text, labelSize, measure);
      const mid = mul(add(a, b), 0.5);
      const d = sub(b, a);
      cmds.push(...labelBeside(box, mid, [d[1], -d[0]], 0.9));
    }
  }

  for (const s of fig.sides ?? []) {
    const a = pts[s.i % n];
    const b = pts[(s.i + 1) % n];
    const mid = mul(add(a, b), 0.5);
    const d = sub(b, a);
    let normal: Vec = [d[1], -d[0]];
    if ((mid[0] - centroid[0]) * normal[0] + (mid[1] - centroid[1]) * normal[1] < 0) normal = mul(normal, -1);
    cmds.push(...labelBeside(layoutInline(s.text, labelSize, measure), mid, normal, 1.0));
  }

  for (const a of fig.angles ?? []) {
    const v = pts[a.i];
    const prev = pts[(a.i - 1 + n) % n];
    const next = pts[(a.i + 1) % n];
    const u1 = unit(sub(prev, v));
    const u2 = unit(sub(next, v));
    let a1 = Math.atan2(u1[1], u1[0]);
    let a2 = Math.atan2(u2[1], u2[0]);
    if (a2 - a1 > Math.PI) a1 += 2 * Math.PI;
    else if (a1 - a2 > Math.PI) a2 += 2 * Math.PI;
    const bis = unit(add(u1, u2));
    const shortest = Math.min(len(sub(prev, v)), len(sub(next, v)));
    if (a.right) {
      // Magyar jelölés: negyedkörív, benne egy pont.
      const r = Math.min(3.2, shortest * 0.3);
      cmds.push({ k: 'poly', pts: arcPoints(v, r, a1, a2, 10), lw: 0.25, stroke: INK });
      const dot = add(v, mul(bis, r * 0.55));
      cmds.push({ k: 'circle', cx: dot[0], cy: dot[1], r: 0.32, lw: 0.05, fill: INK, stroke: INK });
    } else {
      const r = Math.max(2.4, Math.min(4.2, shortest * 0.26));
      cmds.push({ k: 'poly', pts: arcPoints(v, r, a1, a2), lw: 0.25, stroke: INK });
      if (a.text) {
        // Szűk szögnél a felirat beljebb kerül, hogy elférjen a két szár között.
        const box = layoutInline(a.text, labelSize * 0.92, measure);
        const half = Math.abs(a2 - a1) / 2;
        const reach = Math.max(box.w, box.asc) / 2;
        const dist = Math.max(r + 0.6 + reach, (reach + 0.4) / Math.max(Math.sin(half), 0.2));
        cmds.push(...labelAt(box, add(v, mul(bis, dist))));
      }
    }
  }

  for (const vx of fig.vertices ?? []) {
    const p = pts[vx.i];
    let dir = sub(p, centroid);
    if (fig.open && n === 3 && vx.i === 1) dir = mul(unit(add(unit(sub(pts[0], p)), unit(sub(pts[2], p)))), -1);
    const box = layoutInline([vx.name], labelSize, measure, { bold: true });
    cmds.push(...labelBeside(box, p, dir, 0.9));
  }
  return { h: H, cmds };
}

// ─── Kör ──────────────────────────────────────────────────────────────────
const CIRCLE_R = 8;
function circle(fig: CircleFigure, _width: number, size: number, measure: Measure): FigureBox {
  const r = CIRCLE_R;
  const c: Vec = [r + 0.6, r + 0.6];
  const box = layoutInline(fig.label, size * 0.78, measure);
  // A sugár jobbra fölfelé mutat, az átmérő átlósan megy át; a felirat a körön kívülre kerül.
  const dir: Vec = [Math.cos(Math.PI / 6), -Math.sin(Math.PI / 6)];
  const end = add(c, mul(dir, r));
  const from = fig.mode === 'd' ? sub(c, mul(dir, r)) : c;
  return {
    h: 2 * r + 1.2,
    cmds: [
      { k: 'circle', cx: c[0], cy: c[1], r, lw: 0.35, stroke: INK },
      { k: 'circle', cx: c[0], cy: c[1], r: 0.45, lw: 0.05, fill: INK, stroke: INK },
      { k: 'line', x1: from[0], y1: from[1], x2: end[0], y2: end[1], w: 0.3, color: INK },
      ...shift(box.cmds, end[0] + 1.2, end[1] - 0.6),
    ],
  };
}

// ─── Óra ──────────────────────────────────────────────────────────────────
function clock(fig: ClockFigure, _width: number, size: number): FigureBox {
  const r = 10;
  const c: Vec = [r + 0.6, r + 0.6];
  const cmds: Cmd[] = [{ k: 'circle', cx: c[0], cy: c[1], r, lw: 0.4, stroke: INK }];
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30;
    const t = i % 5 === 0 ? 1.4 : 0.6;
    const p1: Vec = [c[0] + Math.sin(a) * r, c[1] - Math.cos(a) * r];
    const p2: Vec = [c[0] + Math.sin(a) * (r - t), c[1] - Math.cos(a) * (r - t)];
    cmds.push({ k: 'line', x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], w: i % 5 === 0 ? 0.3 : 0.15, color: INK });
  }
  const numSize = Math.max(6, size * 0.55);
  for (let h = 1; h <= 12; h++) {
    const a = (h * Math.PI) / 6;
    const p: Vec = [c[0] + Math.sin(a) * (r - 2.75), c[1] - Math.cos(a) * (r - 2.75)];
    cmds.push({ k: 'text', x: p[0], y: p[1] + numSize * PT * 0.36, s: String(h), size: numSize, align: 'center', color: INK });
  }
  const hand = (angle: number, length: number, w: number) => {
    const p: Vec = [c[0] + Math.sin(angle) * length, c[1] - Math.cos(angle) * length];
    cmds.push({ k: 'line', x1: c[0], y1: c[1], x2: p[0], y2: p[1], w, color: INK });
  };
  hand((((fig.h % 12) + fig.m / 60) * Math.PI) / 6, r * 0.42, 0.75);
  // A nagymutató a számok előtt véget ér, hogy ne takarja őket.
  hand((fig.m * Math.PI) / 30, r * 0.6, 0.45);
  cmds.push({ k: 'circle', cx: c[0], cy: c[1], r: 0.6, lw: 0.05, fill: INK, stroke: INK });
  return { h: 2 * r + 1.2, cmds };
}

// ─── Pöttyök ──────────────────────────────────────────────────────────────
const DOT_STEP = 3.1;
function dots(fig: DotsFigure): FigureBox {
  const cmds: Cmd[] = [];
  const gapAfter = (col: number) => (fig.split ? Math.floor(col / fig.split) * 1.4 : 0);
  for (let r = 0; r < fig.rows; r++) {
    for (let c = 0; c < fig.cols; c++) {
      cmds.push({ k: 'circle', cx: 1.5 + c * DOT_STEP + gapAfter(c), cy: 1.5 + r * DOT_STEP, r: 1.0, lw: 0.05, fill: INK, stroke: INK });
    }
  }
  return { h: fig.rows * DOT_STEP + 0.4, cmds };
}

// ─── Koordináta-rendszer ──────────────────────────────────────────────────
const GRID = 3.4;
function coords(fig: CoordFigure, _width: number, size: number, measure: Measure): FigureBox {
  const [x0, x1] = fig.x;
  const [y0, y1] = fig.y;
  const left = 1.5;
  const top = 2.5;
  const X = (x: number) => left + (x - x0) * GRID;
  const Y = (y: number) => top + (y1 - y) * GRID;
  const cmds: Cmd[] = [];
  for (let x = x0; x <= x1; x++) cmds.push({ k: 'line', x1: X(x), y1: Y(y0), x2: X(x), y2: Y(y1), w: 0.1, color: '#c4c4c4' });
  for (let y = y0; y <= y1; y++) cmds.push({ k: 'line', x1: X(x0), y1: Y(y), x2: X(x1), y2: Y(y), w: 0.1, color: '#c4c4c4' });
  const ax = Math.min(Math.max(0, x0), x1);
  const ay = Math.min(Math.max(0, y0), y1);
  cmds.push({ k: 'line', x1: X(x0), y1: Y(ay), x2: X(x1) + 1.6, y2: Y(ay), w: 0.3, color: INK });
  cmds.push({ k: 'poly', closed: true, lw: 0.1, fill: INK, stroke: INK, pts: [[X(x1) + 2.2, Y(ay)], [X(x1) + 0.4, Y(ay) - 0.8], [X(x1) + 0.4, Y(ay) + 0.8]] });
  cmds.push({ k: 'line', x1: X(ax), y1: Y(y0), x2: X(ax), y2: Y(y1) - 1.6, w: 0.3, color: INK });
  cmds.push({ k: 'poly', closed: true, lw: 0.1, fill: INK, stroke: INK, pts: [[X(ax), Y(y1) - 2.2], [X(ax) - 0.8, Y(y1) - 0.4], [X(ax) + 0.8, Y(y1) - 0.4]] });
  const small = size * 0.62;
  cmds.push({ k: 'text', x: X(x1) + 1.2, y: Y(ay) + 3.0, s: 'x', size: small, color: INK });
  cmds.push({ k: 'text', x: X(ax) + 1.1, y: Y(y1) - 0.6, s: 'y', size: small, color: INK });
  if (x0 <= 0 && x1 >= 1) cmds.push({ k: 'text', x: X(1), y: Y(ay) + 2.6, s: '1', size: small, align: 'center', color: INK });
  if (y0 <= 0 && y1 >= 1) cmds.push({ k: 'text', x: X(ax) - 0.8, y: Y(1) + small * PT * 0.35, s: '1', size: small, align: 'right', color: INK });
  if (x0 <= 0 && y0 <= 0) cmds.push({ k: 'text', x: X(0) - 0.7, y: Y(0) + 2.6, s: '0', size: small, align: 'right', color: INK });

  for (const s of fig.segments ?? []) {
    cmds.push({ k: 'line', x1: X(s.a[0]), y1: Y(s.a[1]), x2: X(s.b[0]), y2: Y(s.b[1]), w: 0.35, color: INK });
  }
  for (const l of fig.lines ?? []) {
    let lo = x0;
    let hi = x1;
    if (l.m !== 0) {
      const ya = (y0 - l.b) / l.m;
      const yb = (y1 - l.b) / l.m;
      lo = Math.max(lo, Math.min(ya, yb));
      hi = Math.min(hi, Math.max(ya, yb));
    } else if (l.b < y0 || l.b > y1) continue;
    if (hi <= lo) continue;
    cmds.push({ k: 'line', x1: X(lo), y1: Y(l.m * lo + l.b), x2: X(hi), y2: Y(l.m * hi + l.b), w: 0.4, color: INK });
    if (l.name) {
      const box = layoutInline([l.name], small, measure, { bold: true });
      cmds.push(...labelBeside(box, [X(hi), Y(l.m * hi + l.b)], [0.6, l.m >= 0 ? 0.4 : -0.4], 0.5));
    }
  }
  for (const p of fig.points ?? []) {
    cmds.push({ k: 'circle', cx: X(p.x), cy: Y(p.y), r: 0.75, lw: 0.05, fill: INK, stroke: INK });
    if (p.name) cmds.push({ k: 'text', x: X(p.x) + 1.0, y: Y(p.y) - 1.0, s: p.name, size: small * 1.1, bold: true, color: INK });
  }
  return { h: top + (y1 - y0) * GRID + 3.4, cmds };
}

// ─── Négyzetrács ──────────────────────────────────────────────────────────
function grid(fig: GridFigure): FigureBox {
  const o = 0.5;
  const cmds: Cmd[] = [];
  for (const shape of fig.shapes) {
    cmds.push({ k: 'poly', closed: true, lw: 0, fill: '#e6e6e6', pts: shape.map(([x, y]) => [o + x * GRID, o + y * GRID] as Vec) });
  }
  for (let x = 0; x <= fig.cols; x++) cmds.push({ k: 'line', x1: o + x * GRID, y1: o, x2: o + x * GRID, y2: o + fig.rows * GRID, w: 0.12, color: '#a8a8a8' });
  for (let y = 0; y <= fig.rows; y++) cmds.push({ k: 'line', x1: o, y1: o + y * GRID, x2: o + fig.cols * GRID, y2: o + y * GRID, w: 0.12, color: '#a8a8a8' });
  for (const shape of fig.shapes) {
    cmds.push({ k: 'poly', closed: true, lw: 0.45, stroke: INK, pts: shape.map(([x, y]) => [o + x * GRID, o + y * GRID] as Vec) });
  }
  return { h: fig.rows * GRID + 1.2, cmds };
}

/** Az ábra legkisebb szélessége, amelyen még jól olvasható. */
export function figureMinWidth(fig: Figure, size: number, measure: Measure): number {
  switch (fig.kind) {
    case 'numberline': return Math.max(50, fig.n * 2.4 + LINE_LEFT + LINE_RIGHT);
    case 'rect': return 27 + layoutInline(fig.lb, size * 0.8, measure).w + 3.5;
    case 'polygon': return Math.min(64, Math.max(24, polygonFrame(fig, size, measure).natural));
    case 'circle': return 2 * CIRCLE_R + 2.4 + layoutInline(fig.label, size * 0.78, measure).w;
    case 'clock': return 21.5;
    case 'dots': return fig.cols * DOT_STEP + (fig.split ? Math.floor((fig.cols - 1) / fig.split) * 1.4 : 0) + 1;
    case 'coords': return 1.5 + (fig.x[1] - fig.x[0]) * GRID + 5;
    case 'grid': return fig.cols * GRID + 1.5;
  }
}

export function renderFigure(fig: Figure, width: number, size: number, measure: Measure): FigureBox {
  switch (fig.kind) {
    case 'numberline': return numberLine(fig, width, size, measure);
    case 'rect': return rect(fig, width, size, measure);
    case 'polygon': return polygon(fig, width, size, measure);
    case 'circle': return circle(fig, width, size, measure);
    case 'clock': return clock(fig, width, size);
    case 'dots': return dots(fig);
    case 'coords': return coords(fig, width, size, measure);
    case 'grid': return grid(fig);
  }
}

