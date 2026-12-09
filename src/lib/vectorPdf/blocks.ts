/**
 * Gyakori építőelemek a vektoros oldalakhoz: szövegsor, egymás alá szedett sorok,
 * lábléc. Minden méret milliméterben, a betűméret pontban.
 */
import { PT, shift, type Cmd, type InlineBox } from './types';

export type TextCmd = Extract<Cmd, { k: 'text' }>;

/** Egyszerű szövegsor (alapvonal: y). */
export const textCmd = (x: number, y: number, s: string, size: number, opts: Partial<Omit<TextCmd, 'k'>> = {}): Cmd =>
  ({ k: 'text', x, y, s, size, color: '#000000', ...opts });

export interface Para {
  /** Teljes magasság (az első sor tetejétől az utolsó aljáig). */
  h: number;
  /** A legszélesebb sor. */
  w: number;
  /** A bal felső sarokhoz képest; `align` szerint a megadott szélességen belül igazítva. */
  cmds: Cmd[];
  /** Az első sor alapvonala a tetőhöz képest (ide kerülhet pl. a sorszám). */
  firstBaseline: number;
}

/** Kimért sorok egymás alá szedve, egységes sortávval. */
export function stackLines(lines: InlineBox[], size: number, width: number, align: 'left' | 'center' | 'right' = 'left', gapEm = 0.28): Para {
  const em = size * PT;
  const gap = gapEm * em;
  const cmds: Cmd[] = [];
  let y = 0;
  let firstBaseline = 0;
  lines.forEach((l, i) => {
    const base = y + Math.max(l.asc, 0.74 * em);
    if (i === 0) firstBaseline = base;
    const dx = align === 'center' ? (width - l.w) / 2 : align === 'right' ? width - l.w : 0;
    cmds.push(...shift(l.cmds, dx, base));
    y = base + Math.max(l.desc, 0.22 * em) + gap;
  });
  return { h: Math.max(0, y - gap), w: Math.max(0, ...lines.map((l) => l.w)), cmds, firstBaseline };
}

/** A DiákZóna lábléce az oldal alján, középen. */
export const footerCmd = (pageW: number, pageH: number, label: string): Cmd =>
  textCmd(pageW / 2, pageH - 7, `${label} – diakzona.hu`, 7, { color: '#94a3b8', align: 'center' });
