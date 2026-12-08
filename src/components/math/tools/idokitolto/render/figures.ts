/**
 * A feladatok ábrái rajzutasításokként. Az origó az ábra bal felső sarka,
 * a szélességet a cella adja, a magasságot az ábra számolja ki.
 */
import { layoutInline } from '@/lib/vectorPdf/inline';
import { PT, shift, type Cmd, type Measure } from '@/lib/vectorPdf/types';
import type { Figure, NumberLineFigure, RectFigure } from '../engine/types';

export interface FigureBox {
  h: number;
  cmds: Cmd[];
}

const INK = '#111111';
const LINE_LEFT = 3.5;
const LINE_RIGHT = 5.5;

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
  for (const label of fig.labels) {
    const box = layoutInline(label.text, labelSize, measure);
    const base = y + 1.7 + 0.9 + box.asc;
    cmds.push(...shift(box.cmds, x(label.i) - box.w / 2, base));
    bottom = Math.max(bottom, base + box.desc);
  }
  for (const p of fig.points) {
    cmds.push({ k: 'circle', cx: x(p.i), cy: y, r: 0.85, lw: 0.1, fill: INK, stroke: INK });
    cmds.push({ k: 'text', x: x(p.i), y: y - 2.3, s: p.name, size: labelSize, bold: true, align: 'center', color: INK });
  }
  return { h: bottom + 0.6, cmds };
}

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

/** Az ábra legkisebb szélessége, amelyen még jól olvasható. */
export function figureMinWidth(fig: Figure, size: number, measure: Measure): number {
  if (fig.kind === 'numberline') return Math.max(50, fig.n * 2.4 + LINE_LEFT + LINE_RIGHT);
  return 27 + layoutInline(fig.lb, size * 0.8, measure).w + 3.5;
}

export function renderFigure(fig: Figure, width: number, size: number, measure: Measure): FigureBox {
  return fig.kind === 'numberline' ? numberLine(fig, width, size, measure) : rect(fig, width, size, measure);
}
