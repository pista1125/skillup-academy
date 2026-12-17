import type { ReactNode } from 'react';
import type { ExamType, Md } from '../types';

/**
 * Próbafelvételi – saját, felvételi formátumú feladatsorok (10 feladat, 50 pont, 45 perc).
 * A szerkezetet a BLUEPRINT.md írja le. Javítás: rövid válasz → gépi, „számolás menete” → önjavítás kulccsal.
 */

/** Gépi javítású válasz. */
export type MockAnswer =
  /** Szám (egész, tizedestört vesszővel, közönséges tört „3/4”, vegyes tört „2 1/2”); több elfogadott érték is lehet. */
  | { kind: 'number'; value: number | number[] }
  /** Rövid szöveg (kis-/nagybetű és szóközök mindegy). */
  | { kind: 'text'; accept: string[] }
  /** Egy választás gombokkal: A–D, Igaz/Hamis, Biztos/Lehetséges/Lehetetlen… */
  | { kind: 'choice'; options: string[]; correct: number }
  /** Koordinátás pont: „(3; −1)” vagy „3; −1” (pontosvessző választ el, a vessző tizedesvessző). */
  | { kind: 'point'; x: number; y: number }
  /**
   * Felsorolás (sorrend nem számít): minden helyes elem `perCorrect` pont (legfeljebb a tétel pontja),
   * ha van hibás elem, `penalty` pont levonás (0 alá nem mehet) – mint az OH-útmutatókban.
   * Az elemek számok vagy szövegek; a diák vesszővel/pontosvesszővel/szóközzel választja el őket.
   */
  | { kind: 'set'; values: (string | number)[]; perCorrect?: number; penalty?: number };

/** Önjavítás: a diák papíron dolgozik, majd a kulcs lépései alapján pontozza magát. */
export interface SelfGraded {
  kind: 'self';
  /** Részpontos javítókulcs (összegük = a tétel pontja). */
  rubric: { text: Md; points: number }[];
  /** Mintamegoldás (a javításkor jelenik meg). */
  solution: Md;
  /** Opcionális: a végeredmény beírható mező is (nem pontozzuk, csak összevetéshez). */
  finalHint?: string;
}

export interface MockItem {
  /** „a”, „b”, „c-d” …; üres, ha a feladat egyetlen kérdésből áll (ilyenkor nincs betűjel) */
  id: string;
  /** A kérdés szövege (a tétel előtt). */
  prompt?: Md;
  /** A beviteli mező elé (pl. „A =”) és mögé (pl. „dm³”) írt szöveg. */
  prefix?: string;
  suffix?: string;
  points: number;
  answer: MockAnswer | SelfGraded;
  /** Rövid indoklás / megoldás a javításnál (gépi tételeknél). */
  explain?: Md;
}

export interface MockTask {
  /** A feladat szövege (Markdown + KaTeX). */
  intro: Md;
  figure?: ReactNode;
  items: MockItem[];
  /** A felkészítő témaköre (1–11, lásd BLUEPRINT.md), elemzéshez. */
  topic: number;
  /** Rövid címke a feladattípusról (pl. „Szögszámítás”). */
  badge: string;
  /** A témakör altémája (AdmissionSubtopic.id), ahova a gyengeség esetén linkelünk; ha hiányzik, a registry a badge-ből pótolja. */
  subtopic?: string;
}

/** Link a tananyaghoz: témakör (1–11), opcionális altéma, fül. */
export type OpenTopic = (topic: number, subtopic: string | undefined, tab: 'lesson' | 'quiz') => void;

export interface MockExam {
  /** pl. „m8-01” */
  id: string;
  examType: ExamType;
  /** Sorszám a szinten belül (1., 2., 3. próbafelvételi). */
  index: number;
  tasks: MockTask[];
}

export const TOPIC_NAMES: Record<number, string> = {
  1: 'Gondolkodási módszerek, logika, kombinatorika',
  2: 'Törtek és tizedes törtek',
  3: 'Számelmélet és számok',
  4: 'Algebra és szöveges feladatok',
  5: 'Arányosság és százalékszámítás',
  6: 'Függvények és koordináta-rendszer',
  7: 'Geometriai alakzatok',
  8: 'Geometriai transzformációk',
  9: 'Háromszögek nevezetes vonalai',
  10: 'Mérés, terület és térfogat',
  11: 'Statisztika és valószínűség',
};

export const itemMax = (it: MockItem) => it.points;
export const taskMax = (t: MockTask) => t.items.reduce((s, it) => s + it.points, 0);
export const examMax = (e: MockExam) => e.tasks.reduce((s, t) => s + taskMax(t), 0);
export const mockKey = (e: MockExam) => `PF_${e.id}`;
