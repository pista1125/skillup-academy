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

export type Figure = NumberLineFigure | RectFigure;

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
