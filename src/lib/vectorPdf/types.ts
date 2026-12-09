/**
 * Vektoros PDF-készlet – közös típusok.
 *
 * Az oldal rajzutasítások (Cmd) listája milliméterben. Ugyanebből a listából készül
 * a képernyős előnézet (SvgPage) és a PDF (renderPdf), ezért a kettő nem térhet el.
 */

/** 1 pont milliméterben. */
export const PT = 0.352778;

/** Szövegszélesség-mérő: a visszaadott érték milliméter. */
export type Measure = (text: string, sizePt: number, bold?: boolean) => number;

export type Cmd =
  | { k: 'text'; x: number; y: number; s: string; size: number; bold?: boolean; color?: string; align?: 'left' | 'center' | 'right' }
  | { k: 'line'; x1: number; y1: number; x2: number; y2: number; w: number; color?: string; dash?: number[] }
  | { k: 'rect'; x: number; y: number; w: number; h: number; lw: number; stroke?: string; fill?: string; /** Lekerekítés sugara (mm). */ r?: number; dash?: number[] }
  | { k: 'circle'; cx: number; cy: number; r: number; lw: number; stroke?: string; fill?: string }
  | { k: 'poly'; pts: [number, number][]; closed?: boolean; lw: number; stroke?: string; fill?: string }
  /** Raszterkép (data: URL) a megadott téglalapba; csak a felhasználó saját képeihez. */
  | { k: 'image'; x: number; y: number; w: number; h: number; src: string };

export interface Page {
  w: number;
  h: number;
  cmds: Cmd[];
}

/** Matematikai sor egy eleme. A sima szöveg egyszerű string. */
export type MNode =
  | string
  /** Emeletes tört. */
  | { t: 'frac'; n: Inline; d: Inline }
  /** Hatvány: alap és emelt kitevő. */
  | { t: 'sup'; base: Inline; exp: Inline }
  /** Alsó index (pl. log₂, aₙ). */
  | { t: 'sub'; base: Inline; sub: Inline }
  /** Gyök (index nélkül négyzetgyök), a vonal a teljes kifejezés fölé kerül. */
  | { t: 'sqrt'; of: Inline; index?: Inline }
  /** Kitöltendő hely: vonal (w em szélesen) vagy négyzet. */
  | { t: 'blank'; w?: number; box?: boolean };

export type Inline = MNode[];

/** Egy kimért sor: a (0;0) pont a bal szél az alapvonalon, az y lefelé nő. */
export interface InlineBox {
  w: number;
  /** Az alapvonal fölötti magasság. */
  asc: number;
  /** Az alapvonal alatti mélység. */
  desc: number;
  cmds: Cmd[];
}

/** Rajzutasítások eltolása. */
export function shift(cmds: Cmd[], dx: number, dy: number): Cmd[] {
  return cmds.map((c): Cmd => {
    switch (c.k) {
      case 'text': return { ...c, x: c.x + dx, y: c.y + dy };
      case 'line': return { ...c, x1: c.x1 + dx, y1: c.y1 + dy, x2: c.x2 + dx, y2: c.y2 + dy };
      case 'rect': return { ...c, x: c.x + dx, y: c.y + dy };
      case 'circle': return { ...c, cx: c.cx + dx, cy: c.cy + dy };
      case 'poly': return { ...c, pts: c.pts.map(([x, y]) => [x + dx, y + dy] as [number, number]) };
      case 'image': return { ...c, x: c.x + dx, y: c.y + dy };
    }
  });
}
