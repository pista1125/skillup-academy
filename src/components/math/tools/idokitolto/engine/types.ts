/**
 * Időkitöltő feladatlap – a papíros feladatmotor típusai.
 *
 * A motor független a játékoktól: a feladat nem beírható válaszú szöveg, hanem
 * szedhető matematikai sor (törtekkel, kitöltendő helyekkel), opcionális ábrával.
 */
import type { Inline } from '@/lib/vectorPdf/types';

export type Rng = () => number;

/** Számegyenes: n egyenlő köz, a beosztások sorszáma 0…n. */
export interface NumberLineFigure {
  kind: 'numberline';
  n: number;
  /** Minden ennyiedik beosztás hosszabb (0 vagy hiányzik: mind egyforma). */
  major?: number;
  labels: { i: number; text: Inline }[];
  points: { i: number; name: string }[];
}

/** Téglalap vagy négyzet az oldalak feliratával. */
export interface RectFigure {
  kind: 'rect';
  /** A vízszintes és a függőleges oldal aránya (a rajz ehhez igazodik). */
  a: number;
  b: number;
  la: Inline;
  lb: Inline;
}

/**
 * Sokszög vagy nyitott töröttvonal (pl. szög). A csúcsok tetszőleges egységben
 * adhatók meg, az y felfelé nő; a rajz arányosan illeszkedik a helyre.
 */
export interface PolygonFigure {
  kind: 'polygon';
  pts: [number, number][];
  /** Alapból zárt; nyitottnál (pl. szög két szára) nincs záró oldal. */
  open?: boolean;
  /** Oldalfelirat: az i. oldal a pts[i] → pts[i+1] szakasz; kívülre kerül. */
  sides?: { i: number; text: Inline }[];
  vertices?: { i: number; name: string }[];
  /** Szögjel a csúcsnál: ív (felirattal) vagy derékszög (negyedkörív + pont). */
  angles?: { i: number; text?: Inline; right?: boolean }[];
  /** Kiegészítő szakaszok (pl. magasság, átló), alapból szaggatottan. */
  extra?: { from: [number, number]; to: [number, number]; text?: Inline; solid?: boolean }[];
  /** A rajz magassága mm-ben (alap: 20). */
  h?: number;
}

/** Kör a középponttal és egy sugárral vagy átmérővel. */
export interface CircleFigure {
  kind: 'circle';
  mode: 'r' | 'd';
  label: Inline;
}

/** Mutatós óra. */
export interface ClockFigure {
  kind: 'clock';
  h: number;
  m: number;
}

/** Pöttyök rácsban (szorzás, számlálás); `split` oszloponként tagol (pl. 5). */
export interface DotsFigure {
  kind: 'dots';
  rows: number;
  cols: number;
  split?: number;
}

/** Koordináta-rendszer négyzetráccsal, pontokkal, szakaszokkal és egyenesekkel. */
export interface CoordFigure {
  kind: 'coords';
  x: [number, number];
  y: [number, number];
  points?: { x: number; y: number; name?: string }[];
  segments?: { a: [number, number]; b: [number, number] }[];
  /** y = m·x + b egyenesek, az ablakra vágva. */
  lines?: { m: number; b: number; name?: string }[];
}

/** Sima négyzetrács tengelyek nélkül; az alakzatok a rácspontokon futó sokszögek (y lefelé nő). */
export interface GridFigure {
  kind: 'grid';
  cols: number;
  rows: number;
  shapes: [number, number][][];
}

export type Figure = NumberLineFigure | RectFigure | PolygonFigure | CircleFigure | ClockFigure | DotsFigure | CoordFigure | GridFigure;

export interface Task {
  /** Egyedi kulcs: egy lapon ugyanaz a kulcs nem szerepelhet kétszer. */
  key: string;
  body: Inline;
  answer: Inline;
  figure?: Figure;
  /** A megoldókulcsban megjelenő ábra (pl. a bejelölt pontokkal). */
  answerFigure?: Figure;
}

export interface TaskType {
  id: string;
  grade: number;
  /** Témakör a választólistában, pl. „Törtek”. */
  group: string;
  title: string;
  /** Rövid utasítás a lapon a cím mellett, pl. „Egyszerűsíts!”. */
  instruction?: string;
  gen: (rng: Rng) => Task;
}
