/**
 * Matematikai sor szedése: törtek, hatványok, gyökök és kitöltendő helyek
 * kimérése és rajzutasításokká alakítása. Sortörés nincs: egy sor egy doboz.
 */
import { PT, shift, type Cmd, type Inline, type InlineBox, type Measure } from './types';

/** A számjegyek magassága em-ben (NotoSans). */
const CAP = 0.714;
/** A műveleti jelek és a törtvonal magassága az alapvonal fölött em-ben. */
const AXIS = 0.357;
/** Jelek, amelyek a beágyazott betűkészletből hiányoznak: ezeket megrajzoljuk. */
const DRAWN = /([−≈≤≥→])/;
const DESCENDERS = /[gjpqyQ,;()[\]|]/;

export interface InlineStyle {
  bold?: boolean;
  color?: string;
}

interface Ctx extends InlineStyle {
  measure: Measure;
  /** A legkülső betűméret em-je mm-ben: a kitöltendő helyek ehhez igazodnak, nem zsugorodnak. */
  rootEm: number;
}

/** Egy megrajzolt matematikai jel; a szélessége a „+” jelével egyezik (a nyílé 1 em). */
function drawnSymbol(ch: string, size: number, ctx: Ctx): InlineBox {
  const em = size * PT;
  const color = ctx.color ?? '#000000';
  const th = (ctx.bold ? 0.115 : 0.076) * em;
  const w = ch === '→' ? em : ctx.measure('+', size, ctx.bold);
  const x1 = 0.1 * w;
  const x2 = 0.9 * w;
  const axis = -AXIS * em;
  const bar = (y: number): Cmd => ({ k: 'rect', x: x1, y: y - th / 2, w: x2 - x1, h: th, lw: 0, fill: color });
  let cmds: Cmd[];
  if (ch === '−') {
    cmds = [bar(axis)];
  } else if (ch === '≈') {
    const wave = (y: number): Cmd => ({
      k: 'poly', lw: th * 0.9, stroke: color,
      pts: Array.from({ length: 17 }, (_, i) => [x1 + ((x2 - x1) * i) / 16, y - 0.055 * em * Math.sin((2 * Math.PI * i) / 16)] as [number, number]),
    });
    cmds = [wave(axis - 0.11 * em), wave(axis + 0.11 * em)];
  } else if (ch === '→') {
    cmds = [
      { k: 'line', x1, y1: axis, x2, y2: axis, w: th, color },
      { k: 'poly', lw: th, stroke: color, pts: [[x2 - 0.2 * em, axis - 0.14 * em], [x2, axis], [x2 - 0.2 * em, axis + 0.14 * em]] },
    ];
  } else {
    const [tip, open] = ch === '≤' ? [x1, x2] : [x2, x1];
    const mid = axis - 0.08 * em;
    cmds = [
      { k: 'poly', lw: th * 0.95, stroke: color, pts: [[open, mid - 0.2 * em], [tip, mid], [open, mid + 0.2 * em]] },
      bar(axis + 0.3 * em),
    ];
  }
  return { w, asc: CAP * em, desc: 0, cmds };
}

function layoutNodes(nodes: Inline, size: number, ctx: Ctx): InlineBox {
  const em = size * PT;
  const cmds: Cmd[] = [];
  let x = 0;
  let asc = 0;
  let desc = 0;
  const add = (b: InlineBox, lead = 0, trail = 0) => {
    x += lead;
    cmds.push(...shift(b.cmds, x, 0));
    x += b.w + trail;
    asc = Math.max(asc, b.asc);
    desc = Math.max(desc, b.desc);
  };

  for (const node of nodes) {
    if (typeof node === 'string') {
      for (const part of node.split(DRAWN)) {
        if (!part) continue;
        if (DRAWN.test(part)) {
          add(drawnSymbol(part, size, ctx));
          continue;
        }
        // A szöveg eleji, végi és a többszörös szóközöket nem bízzuk a megjelenítőre
        // (az SVG összevonná őket): helyettük a rajzolási pozíció lép tovább.
        for (const piece of part.split(/(^ +| +$| {2,})/)) {
          if (!piece) continue;
          const w = ctx.measure(piece, size, ctx.bold);
          add({
            w,
            asc: CAP * em,
            desc: DESCENDERS.test(piece) ? 0.2 * em : 0,
            cmds: piece.trim() ? [{ k: 'text', x: 0, y: 0, s: piece, size, bold: ctx.bold, color: ctx.color }] : [],
          });
        }
      }
    } else if (node.t === 'frac') {
      const childSize = Math.max(size * 0.86, 6);
      const n = layoutNodes(node.n, childSize, ctx);
      const d = layoutNodes(node.d, childSize, ctx);
      const gap = 0.13 * em;
      const pad = 0.14 * em;
      const w = Math.max(n.w, d.w) + 2 * pad;
      const axis = AXIS * em;
      const out: Cmd[] = [
        { k: 'line', x1: 0, y1: -axis, x2: w, y2: -axis, w: Math.max(0.06 * em, 0.18), color: ctx.color },
        ...shift(n.cmds, (w - n.w) / 2, -axis - gap - n.desc),
        ...shift(d.cmds, (w - d.w) / 2, -axis + gap + d.asc),
      ];
      add({ w, asc: axis + gap + n.asc + n.desc, desc: gap + d.asc + d.desc - axis, cmds: out }, 0.07 * em, 0.07 * em);
    } else if (node.t === 'sup') {
      const base = layoutNodes(node.base, size, ctx);
      const exp = layoutNodes(node.exp, size * 0.66, ctx);
      const rise = 0.4 * em;
      add({
        w: base.w + exp.w + 0.03 * em,
        asc: Math.max(base.asc, rise + exp.asc),
        desc: base.desc,
        cmds: [...base.cmds, ...shift(exp.cmds, base.w + 0.03 * em, -rise)],
      });
    } else if (node.t === 'sub') {
      const base = layoutNodes(node.base, size, ctx);
      const sub = layoutNodes(node.sub, size * 0.66, ctx);
      const drop = 0.2 * em;
      add({
        w: base.w + sub.w + 0.03 * em,
        asc: base.asc,
        desc: Math.max(base.desc, drop + sub.desc),
        cmds: [...base.cmds, ...shift(sub.cmds, base.w + 0.03 * em, drop)],
      });
    } else if (node.t === 'sqrt') {
      const inner = layoutNodes(node.of, size, ctx);
      const top = -(inner.asc + 0.14 * em);
      const bottom = inner.desc + 0.03 * em;
      const mid = bottom - 0.42 * (bottom - top);
      const lead = 0.52 * em;
      const w = lead + inner.w + 0.1 * em;
      add({
        w,
        asc: -top + 0.04 * em,
        desc: bottom,
        cmds: [
          {
            k: 'poly', lw: Math.max(0.055 * em, 0.18), stroke: ctx.color,
            pts: [[0, mid], [0.1 * em, mid - 0.05 * em], [0.27 * em, bottom], [0.48 * em, top], [w, top]],
          },
          ...shift(inner.cmds, lead, 0),
        ],
      }, 0.04 * em, 0.06 * em);
    } else if (node.t === 'blank') {
      const r = ctx.rootEm;
      if (node.box) {
        const side = Math.max(1.3 * r, 5.2);
        const below = 0.24 * side;
        add({
          w: side, asc: side - below, desc: below,
          cmds: [{ k: 'rect', x: 0, y: -(side - below), w: side, h: side, lw: 0.2, stroke: '#333333' }],
        }, 0.08 * r, 0.08 * r);
      } else {
        const w = (node.w ?? 2.2) * r;
        const y = 0.14 * r;
        add({
          w, asc: CAP * r, desc: y,
          cmds: [{ k: 'line', x1: 0, y1: y, x2: w, y2: y, w: 0.2, color: '#333333' }],
        });
      }
    }
  }
  return { w: x, asc, desc, cmds };
}

/** Egy matematikai sor kimérése; az eredmény a bal alapvonalponthoz képest értendő. */
export function layoutInline(nodes: Inline, sizePt: number, measure: Measure, style: InlineStyle = {}): InlineBox {
  return layoutNodes(nodes, sizePt, { ...style, measure, rootEm: sizePt * PT });
}

/** A sor szövege egyszerű karakterláncként (kereséshez, teszthez, aria-címkéhez). */
export function inlineToText(nodes: Inline): string {
  return nodes.map((n) => {
    if (typeof n === 'string') return n;
    if (n.t === 'frac') return `${inlineToText(n.n)}/${inlineToText(n.d)}`;
    if (n.t === 'sup') return `${inlineToText(n.base)}^${inlineToText(n.exp)}`;
    if (n.t === 'sub') return `${inlineToText(n.base)}_${inlineToText(n.sub)}`;
    if (n.t === 'sqrt') return `√(${inlineToText(n.of)})`;
    return n.box ? '▢' : '___';
  }).join('');
}
