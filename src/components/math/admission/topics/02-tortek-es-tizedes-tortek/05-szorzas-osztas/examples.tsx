import type { ExamType, LessonBlock } from '../../../types';
import { AreaMultiplyGrid, CrossCancelDiagram, ReciprocalFlip } from './figures';

// Szintek (ez az altéma csak a 6. és a 8. osztályosoknál szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/** 2.5 Törtek szorzása és osztása – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const szorzasOsztasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételi 1. feladatában szinte garantáltan szerepel törtek szorzása, osztása vagy egy **emeletes tört** – gyakran negatív előjelekkel és vegyes számokkal. A keresztben egyszerűsítés időt spórol és megelőzi a nagy számok elszámolását.`,
    typicalTasks: [
      'Számítsd ki: $\\left(-1\\frac{1}{3}\\right) \\cdot \\frac{9}{10} : \\left(-\\frac{4}{5}\\right)$!',
      'Számítsd ki az emeletes törtet: $\\frac{\\frac{3}{4} - \\frac{1}{6}}{\\frac{7}{12}}$!',
      'Melyik $x$-re igaz: $\\frac{3}{5} \\cdot x = \\frac{9}{10}$?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a szorzás és osztás megjelenik az 1. műveleti feladatban és a receptes/csomagolásos szöveges feladatokban (pl. hány $\\frac{3}{4}$ literes üveg telik meg $4\\frac{1}{2}$ liter gyümölcsléből).`,
    typicalTasks: [
      'Számítsd ki legegyszerűbb alakban: $\\frac{8}{15} \\cdot \\frac{5}{12}$ és $\\frac{3}{4} : \\frac{9}{10}$!',
      'Számítsd ki: $2\\frac{1}{4} \\cdot 1\\frac{1}{3}$!',
      'Hány $\\frac{3}{4}$ literes palack tölthető meg $4\\frac{1}{2}$ liter szörppel?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Szorzás és osztás egész számmal',
    difficulty: 1,
    basedOn: 'Tört szorzása és osztása egész számmal',
    problem: `Számítsd ki legegyszerűbb alakban!
a) $\\frac{5}{12} \\cdot 4$
b) $\\frac{6}{7} : 3$
c) $\\frac{3}{5} : 4$`,
    steps: [
      { text: `**a)** Egyszerűsítsünk 4-gyel (4 és 12): $\\frac{5 \\cdot 4}{12} = \\frac{5}{3} = 1\\frac{2}{3}$.` },
      { text: `**b)** A számláló osztható 3-mal: $\\frac{6 : 3}{7} = \\frac{2}{7}$.` },
      { text: `**c)** A 3 nem osztható 4-gyel, ezért a nevezőt szorozzuk 4-gyel: $\\frac{3}{5 \\cdot 4} = \\frac{3}{20}$.` },
    ],
    answer: `a) $\\frac{5}{3} = 1\\frac{2}{3}$; b) $\\frac{2}{7}$; c) $\\frac{3}{20}$.`,
  },
  {
    type: 'example',
    title: 'Két tört szorzása keresztben egyszerűsítéssel',
    difficulty: 1,
    basedOn: 'Két tört szorzása és keresztben egyszerűsítés',
    problem: `Számítsd ki legegyszerűbb alakban!
a) $\\frac{2}{3} \\cdot \\frac{3}{5}$
b) $\\frac{8}{15} \\cdot \\frac{5}{12}$
c) $\\frac{9}{14} \\cdot \\frac{7}{6}$`,
    figure: <CrossCancelDiagram n1={8} d1={15} n2={5} d2={12} n1New={2} d1New={3} n2New={1} d2New={3} resN={2} resD={9} />,
    steps: [
      { text: `**a)** A 3-asok keresztben kiesnek: $\\frac{2 \\cdot 1}{1 \\cdot 5} = \\frac{2}{5}$.` },
      { text: `**b)** 8 és 12 osztható 4-gyel (2 és 3); 5 és 15 osztható 5-tel (1 és 3): $\\frac{2 \\cdot 1}{3 \\cdot 3} = \\frac{2}{9}$.` },
      { text: `**c)** 9 és 6 osztható 3-mal (3 és 2); 7 és 14 osztható 7-tel (1 és 2): $\\frac{3 \\cdot 1}{2 \\cdot 2} = \\frac{3}{4}$.` },
    ],
    answer: `a) $\\frac{2}{5}$; b) $\\frac{2}{9}$; c) $\\frac{3}{4}$.`,
  },
  {
    type: 'example',
    title: 'Osztás törttel (reciprok)',
    difficulty: 1,
    basedOn: 'A reciprok és a törtek osztása',
    problem: `Számítsd ki legegyszerűbb alakban!
a) $\\frac{3}{4} : \\frac{9}{10}$
b) $6 : \\frac{3}{5}$`,
    figure: <ReciprocalFlip a={3} b={4} c={9} d={10} />,
    steps: [
      { text: `**a)** Szorzunk az osztó reciprokával: $\\frac{3}{4} \\cdot \\frac{10}{9}$. Keresztben egyszerűsítve (3-mal és 2-vel): $\\frac{1 \\cdot 5}{2 \\cdot 3} = \\frac{5}{6}$.` },
      { text: `**b)** $6 : \\frac{3}{5} = \\frac{6}{1} \\cdot \\frac{5}{3} = 2 \\cdot 5 = 10$.` },
    ],
    answer: `a) $\\frac{5}{6}$; b) $10$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Vegyes számok szorzása és osztása',
    difficulty: 2,
    basedOn: 'Vegyes számok szorzása és osztása',
    problem: `Számítsd ki legegyszerűbb alakban!
a) $2\\frac{1}{4} \\cdot 1\\frac{1}{3}$
b) $3\\frac{1}{2} : 1\\frac{3}{4}$`,
    steps: [
      { text: `**a)** Előbb áltörtbe: $\\frac{9}{4} \\cdot \\frac{4}{3}$. A 4-esek kiesnek, $9 : 3 = 3$, tehát az eredmény **3**.` },
      { text: `**b)** Áltörtbe: $\\frac{7}{2} : \\frac{7}{4} = \\frac{7}{2} \\cdot \\frac{4}{7}$. A 7-esek kiesnek, $4 : 2 = 2$, tehát az eredmény **2**.` },
    ],
    answer: `a) $3$; b) $2$.`,
  },
  {
    type: 'example',
    title: 'Szörp palackozása (szöveges osztás)',
    difficulty: 2,
    basedOn: 'A reciprok és a törtek osztása',
    problem: `Hány $\\frac{3}{4}$ literes üveget tudunk teljesen megtölteni $4\\frac{1}{2}$ liter gyümölcslével?`,
    steps: [
      { text: `Azt keressük, hányszor van meg $\\frac{3}{4}$ a $4\\frac{1}{2}$-ben, tehát **osztunk**: $4\\frac{1}{2} : \\frac{3}{4}$.` },
      { text: `Áltörtben: $\\frac{9}{2} : \\frac{3}{4} = \\frac{9}{2} \\cdot \\frac{4}{3} = 3 \\cdot 2 = 6$.` },
    ],
    answer: `6 üveget tudunk megtölteni.`,
  },
  {
    type: 'example',
    title: 'Terület és tizedes törtes szorzás',
    difficulty: 2,
    basedOn: 'Két tört szorzása és keresztben egyszerűsítés',
    problem: `Egy téglalap alakú kert oldalai $\\frac{4}{5}\\text{ km}$ és $\\frac{3}{4}\\text{ km}$.
a) Mekkora a kert területe $\\text{km}^2$-ben?
b) Mennyi $0{,}75 \\cdot \\frac{8}{9}$?`,
    figure: <AreaMultiplyGrid a={3} b={4} c={4} d={5} captionText="3/4 · 4/5 = 12/20 = 3/5" />,
    steps: [
      { text: `**a)** $T = \\frac{4}{5} \\cdot \\frac{3}{4} = \\frac{3}{5}\\text{ km}^2$ (a 4-esek kiesnek).` },
      { text: `**b)** $0{,}75 = \\frac{3}{4}$, tehát $\\frac{3}{4} \\cdot \\frac{8}{9} = \\frac{1 \\cdot 2}{1 \\cdot 3} = \\frac{2}{3}$.` },
    ],
    answer: `a) $\\frac{3}{5}\\text{ km}^2$; b) $\\frac{2}{3}$.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Többtényezős lánc és műveleti sorrend',
    difficulty: 3,
    basedOn: 'Negatív törtek és műveleti sorrend',
    levels: NYOLCADIK,
    problem: `Számítsd ki legegyszerűbb alakban:
a) $\\left(-1\\frac{1}{3}\\right) \\cdot \\frac{9}{10} : \\left(-\\frac{4}{5}\\right)$
b) $\\frac{5}{6} - \\frac{2}{3} \\cdot \\frac{3}{8}$`,
    steps: [
      { text: `**a)** Két mínuszjel → pozitív eredmény! Áltörtben és szorzássá alakítva: $\\frac{4}{3} \\cdot \\frac{9}{10} \\cdot \\frac{5}{4}$. A 4-esek kiesnek; 9 és 3 → 3; 5 és 10 → 2 lent. Eredmény: $\\frac{3}{2} = 1\\frac{1}{2}$.` },
      { text: `**b)** Előbb a szorzás: $\\frac{2}{3} \\cdot \\frac{3}{8} = \\frac{1}{4}$. Utána kivonás: $\\frac{5}{6} - \\frac{1}{4} = \\frac{10 - 3}{12} = \\frac{7}{12}$.` },
    ],
    answer: `a) $\\frac{3}{2} = 1\\frac{1}{2}$; b) $\\frac{7}{12}$.`,
  },
  {
    type: 'example',
    title: 'Összetett emeletes tört',
    difficulty: 3,
    basedOn: 'Emeletes törtek',
    levels: NYOLCADIK,
    problem: `Számítsd ki az emeletes tört értékét:
$$
\\frac{\\frac{3}{4} - \\frac{1}{6}}{\\frac{1}{2} + \\frac{1}{3}}
$$`,
    steps: [
      { text: `**1. Fő számláló:** $\\frac{3}{4} - \\frac{1}{6} = \\frac{9 - 2}{12} = \\frac{7}{12}$.` },
      { text: `**2. Fő nevező:** $\\frac{1}{2} + \\frac{1}{3} = \\frac{3 + 2}{6} = \\frac{5}{6}$.` },
      { text: `**3. Osztás:** $\\frac{7}{12} : \\frac{5}{6} = \\frac{7}{12} \\cdot \\frac{6}{5} = \\frac{7}{10}$.` },
    ],
    answer: `$\\frac{7}{10}$ (vagy $0{,}7$).`,
  },
  {
    type: 'example',
    title: 'Műveleti sorrend zárójellel (6. o. csúcsszint)',
    difficulty: 3,
    basedOn: 'Vegyes számok szorzása és osztása',
    levels: HATODIK,
    problem: `Számítsd ki: $\\left(1\\frac{1}{2} + \\frac{3}{4}\\right) : \\frac{9}{8}$!`,
    steps: [
      { text: `Előbb a zárójel: $1\\frac{2}{4} + \\frac{3}{4} = 1\\frac{5}{4} = 2\\frac{1}{4} = \\frac{9}{4}$.` },
      { text: `Osztás reciprokával: $\\frac{9}{4} : \\frac{9}{8} = \\frac{9}{4} \\cdot \\frac{8}{9} = 2$.` },
    ],
    answer: `$2$.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Az osztandót fordítja meg az osztó helyett',
    wrong: `$\\frac{2}{3} : \\frac{4}{5} = \\frac{3}{2} \\cdot \\frac{4}{5} = \\frac{6}{5}$`,
    why: `Mindig a **második** törtet (az osztót) kell reciprokára fordítani, az első változatlan marad!`,
    right: `$\\frac{2}{3} : \\frac{4}{5} = \\frac{2}{3} \\cdot \\frac{5}{4} = \\frac{5}{6}$.`,
  },
  {
    type: 'mistake',
    title: 'Összeadásnál próbál keresztben egyszerűsíteni',
    wrong: `$\\frac{3}{4} + \\frac{4}{5} = \\frac{3}{1} + \\frac{1}{5}$`,
    why: `Keresztben egyszerűsíteni **kizárólag szorzásnál** szabad!`,
    right: `Összeadásnál közös nevező kell ($\\frac{15}{20} + \\frac{16}{20} = \\frac{31}{20}$).`,
  },
  {
    type: 'tip',
    title: 'Osztás 1-nél kisebb törttel → nő az eredmény!',
    body: `Ne lepődj meg, ha $6 : \\frac{1}{2} = 12$ nagyobb lesz 6-nál! Kérdezd meg: hány fél van 6 egészben? 12 darab! Ha 0 és 1 közötti számmal osztasz, az eredmény mindig **nő**.`,
  },

  // ── Így jöhet a felvételin (exam-task, 2 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi számolás és emeletes tört',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Számítsd ki: $\\frac{4}{5} - \\frac{3}{5} \\cdot \\left(-\\frac{5}{6}\\right)$!
b) Számítsd ki az emeletes törtet: $\\frac{2 - \\frac{1}{3}}{1 + \\frac{2}{3}}$!
c) Melyik $x$-re igaz: $\\frac{3}{4} \\cdot x = -\\frac{9}{10}$?`,
    steps: [
      { text: `**a)** Előbb a szorzás: $-\\frac{3}{5} \\cdot \\left(-\\frac{5}{6}\\right) = +\\frac{1}{2}$. Utána $\\frac{4}{5} + \\frac{1}{2} = \\frac{8 + 5}{10} = \\frac{13}{10} = 1{,}3$.` },
      { text: `**b)** Számláló: $\\frac{5}{3}$, nevező: $\\frac{5}{3}$. Hányadosuk: $\\frac{5}{3} : \\frac{5}{3} = 1$!` },
      { text: `**c)** $x = -\\frac{9}{10} : \\frac{3}{4} = -\\frac{9}{10} \\cdot \\frac{4}{3} = -\\frac{6}{5} = -1{,}2$.` },
    ],
    answer: `a) $\\frac{13}{10} = 1\\frac{3}{10}$; b) $1$; c) $x = -\\frac{6}{5} = -1{,}2$.`,
    scoring: [
      `a) 2 pont: 1 pont a szorzatra ($+\\frac{1}{2}$), 1 pont a végeredményre.`,
      `b) 2 pont: 1 pont a számlálóra/nevezőre, 1 pont a végeredményre.`,
      `c) 1 pont: helyes előjellel.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Műveletek és csomagolás',
    points: 4,
    levels: HATODIK,
    problem: `a) Számítsd ki: $\\frac{9}{10} \\cdot \\frac{5}{12}$!
b) Számítsd ki: $2\\frac{2}{5} : \\frac{4}{5}$!
c) Egy cukrászdában $3\\frac{3}{4}\\text{ kg}$ süteményt $\\frac{3}{8}\\text{ kg}$-os dobozokba csomagolnak. Hány dobozra lesz szükség?`,
    steps: [
      { text: `**a)** Keresztben egyszerűsítve (3-mal és 5-tel): $\\frac{3 \\cdot 1}{2 \\cdot 4} = \\frac{3}{8}$.` },
      { text: `**b)** $\\frac{12}{5} : \\frac{4}{5} = \\frac{12}{5} \\cdot \\frac{5}{4} = 3$.` },
      { text: `**c)** $3\\frac{3}{4} : \\frac{3}{8} = \\frac{15}{4} \\cdot \\frac{8}{3} = 5 \\cdot 2 = 10$ dobozra.` },
    ],
    answer: `a) $\\frac{3}{8}$; b) $3$; c) $10$ dobozra.`,
    scoring: [`a) 1 pont.`, `b) 1 pont.`, `c) 2 pont: 1 pont az osztás felírására, 1 pont a 10 dobozra.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
