import type { ExamType, LessonBlock } from '../../../types';
import { CommaShiftDiagram, DecimalDivShift } from './figures';

// Szintek (ez az altéma csak a 6. és a 8. osztályosoknál szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/** 2.7 Tizedes törtek – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const tizedesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a tizedes törtek az 1. számolási feladatban (gyakran negatív előjelekkel és műveleti sorrenddel), valamint a mértékegységes, áras és százalékos szöveges feladatokban fordulnak elő. A **becslés** és a **0,5 / 0,25 / 0,125** trükkök rengeteg időt spórolnak.`,
    typicalTasks: [
      'Számítsd ki: $3{,}6 : 0{,}12 - 4{,}5 \\cdot 0{,}4$!',
      'Számítsd ki: $(-1{,}25) \\cdot (-0{,}8) + 2{,}4 : (-0{,}06)$!',
      'Becsüld meg: melyik áll legközelebb $19{,}8 \\cdot 0{,}51$-hez?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételi 1. feladatában szinte mindig szerepel legalább két tizedes törtes művelet: kivonás egész számból, 10/100/1000-rel való szorzás-osztás, és tizedes törttel való osztás.`,
    typicalTasks: [
      'Számítsd ki: $10 - 3{,}47$ és $2{,}5 \\cdot 0{,}04$!',
      'Számítsd ki: $4{,}8 : 0{,}06$!',
      'Rendezd növekvő sorrendbe: $0{,}45$, $0{,}5$, $0{,}405$, $0{,}455$!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Összehasonlítás és kivonás egészből',
    difficulty: 1,
    basedOn: 'Összeadás és kivonás',
    problem: `a) Rendezd növekvő sorrendbe: $0{,}45$, $0{,}5$, $0{,}405$, $0{,}455$!
b) Számítsd ki: $10 - 3{,}47$ és $4{,}8 + 0{,}65$!`,
    steps: [
      { text: `**a)** Töltsük fel 3 tizedesjegyre: $0{,}405 < 0{,}450 < 0{,}455 < 0{,}500$.` },
      { text: `**b)** Vesszőt vessző alá: $10{,}00 - 3{,}47 = 6{,}53$, illetve $4{,}80 + 0{,}65 = 5{,}45$.` },
    ],
    answer: `a) $0{,}405 < 0{,}45 < 0{,}455 < 0{,}5$; b) $6{,}53$ és $5{,}45$.`,
  },
  {
    type: 'example',
    title: '10-zel, 100-zal, 1000-rel és 0,1-del',
    difficulty: 1,
    basedOn: 'Szorzás és osztás 10-zel, 100-zal, 1000-rel',
    problem: `Számítsd ki!
a) $0{,}075 \\cdot 100$
b) $6{,}4 : 100$
c) $3{,}8 : 0{,}1$`,
    figure: <CommaShiftDiagram fromText="0,075" op="· 100" toText="7,5" direction="right" steps={2} />,
    steps: [
      { text: `**a)** 2 helyiérték jobbra: **$7{,}5$**.` },
      { text: `**b)** 2 helyiérték balra: **$0{,}064$**.` },
      { text: `**c)** $0{,}1$-del osztani = 10-zel szorozni: **$38$**.` },
    ],
    answer: `a) $7{,}5$; b) $0{,}064$; c) $38$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Tizedes törtek szorzása és osztása',
    difficulty: 2,
    basedOn: 'Osztás egész számmal és tizedes törttel',
    problem: `Számítsd ki!
a) $0{,}25 \\cdot 0{,}08$
b) $4{,}8 : 0{,}06$
c) $0{,}54 : 0{,}9$`,
    figure: <DecimalDivShift a="4,8" b="0,06" factor={100} aNew="480" bNew="6" result="80" />,
    steps: [
      { text: `**a)** $25 \\cdot 8 = 200$; $2 + 2 = 4$ tizedesjegy → $0{,}0200 = 0{,}02$.` },
      { text: `**b)** 100-zal bővítve: $480 : 6 = 80$.` },
      { text: `**c)** 10-zel bővítve: $5{,}4 : 9 = 0{,}6$.` },
    ],
    answer: `a) $0{,}02$; b) $80$; c) $0{,}6$.`,
  },
  {
    type: 'example',
    title: 'Bevásárlás (szöveges feladat)',
    difficulty: 2,
    basedOn: 'Szorzás tizedes törtekkel',
    problem: `Egy boltban 1 kg alma 480 Ft, 1 kg körte 640 Ft. Anya vett $1{,}5\\text{ kg}$ almát és $0{,}75\\text{ kg}$ körtét. Mennyit fizetett összesen?`,
    steps: [
      { text: `Alma: $480 \\cdot 1{,}5 = 480 + 240 = 720\\text{ Ft}$.` },
      { text: `Körte: $640 \\cdot 0{,}75 = 640 \\cdot \\frac{3}{4} = 160 \\cdot 3 = 480\\text{ Ft}$.` },
      { text: `Összesen: $720 + 480 = 1200\\text{ Ft}$.` },
    ],
    answer: `1200 Ft-ot fizetett összesen.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Műveleti sorrend tizedes törtekkel',
    difficulty: 3,
    basedOn: 'Osztás egész számmal és tizedes törttel',
    problem: `Számítsd ki: $3{,}6 : 0{,}12 - 4{,}5 \\cdot 0{,}4 + 0{,}8$!`,
    steps: [
      { text: `**1. Osztás:** $3{,}6 : 0{,}12 = 360 : 12 = 30$.` },
      { text: `**2. Szorzás:** $4{,}5 \\cdot 0{,}4 = 1{,}8$ ($45 \\cdot 4 = 180$, 2 tizedesjegy).` },
      { text: `**3. Kivonás és összeadás:** $30 - 1{,}8 + 0{,}8 = 30 - 1 = 29$.` },
    ],
    answer: `$29$.`,
  },
  {
    type: 'example',
    title: 'Negatív tizedes törtek és ügyes szorzás',
    difficulty: 3,
    basedOn: 'Becslés és gyors ellenőrzés',
    levels: NYOLCADIK,
    problem: `Számítsd ki: $(-1{,}25) \\cdot (-0{,}8) + 2{,}4 : (-0{,}06)$!`,
    steps: [
      { text: `**1. Szorzás:** $1{,}25 \\cdot 0{,}8 = 1$ (hiszen $125 \\cdot 8 = 1000$, 3 tizedesjegy!), és két mínusz → $+1$.` },
      { text: `**2. Osztás:** $2{,}4 : (-0{,}06) = -(240 : 6) = -40$.` },
      { text: `**3. Összeadás:** $1 + (-40) = -39$.` },
    ],
    answer: `$-39$.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Elfelejti a vezető nullát tizedes szorzásnál',
    wrong: `$0{,}2 \\cdot 0{,}3 = 0{,}6$`,
    why: `A két tényezőben együtt 2 tizedesjegy van, a $0{,}6$-ban viszont csak 1!`,
    right: `$0{,}2 \\cdot 0{,}3 = 0{,}06$.`,
  },
  {
    type: 'tip',
    title: 'Aranypárok tizedes szorzáshoz',
    body: `Jegyezd meg ezeket a gyors párokat: **$2 \\cdot 0{,}5 = 1$**, **$4 \\cdot 0{,}25 = 1$**, **$8 \\cdot 0{,}125 = 1$**, **$1{,}25 \\cdot 0{,}8 = 1$**! Szorzóláncban ezekkel másodpercek alatt kész vagy.`,
  },

  // ── Így jöhet a felvételin (exam-task, 2 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Tizedes számolás és becslés',
    points: 4,
    levels: NYOLCADIK,
    problem: `a) Számítsd ki: $(2{,}4 - 3{,}9) : 0{,}05$!
b) Számítsd ki: $0{,}125 \\cdot 3{,}7 \\cdot 8$!
c) Ha $34 \\cdot 27 = 918$, mennyi $0{,}34 \\cdot 2{,}7$ és $9{,}18 : 0{,}27$?`,
    steps: [
      { text: `**a)** Zárójelben $-1{,}5$. Utána $-1{,}5 : 0{,}05 = -(150 : 5) = -30$.` },
      { text: `**b)** Csoportosítva: $(0{,}125 \\cdot 8) \\cdot 3{,}7 = 1 \\cdot 3{,}7 = 3{,}7$.` },
      { text: `**c)** $0{,}34 \\cdot 2{,}7$: 3 tizedesjegy → **$0{,}918$**; $9{,}18 : 0{,}27 = 918 : 27 =$ **$34$**.` },
    ],
    answer: `a) $-30$; b) $3{,}7$; c) $0{,}918$ és $34$.`,
    scoring: [`a) 1 pont.`, `b) 1 pont.`, `c) 2 pont: 1-1 pont.`],
  },
  {
    type: 'exam-task',
    title: 'Műveletek tizedes törtekkel',
    points: 4,
    levels: HATODIK,
    problem: `a) Számítsd ki: $12 - 4{,}65$!
b) Számítsd ki: $0{,}35 \\cdot 100 - 48 : 10$!
c) Egy $3{,}6\\text{ m}$ hosszú szalagot $0{,}4\\text{ m}$-es darabokra vágunk. Hány darab lesz?`,
    steps: [
      { text: `**a)** $12{,}00 - 4{,}65 = 7{,}35$.` },
      { text: `**b)** $35 - 4{,}8 = 30{,}2$.` },
      { text: `**c)** $3{,}6 : 0{,}4 = 36 : 4 = 9$ darab.` },
    ],
    answer: `a) $7{,}35$; b) $30{,}2$; c) $9$ darab.`,
    scoring: [`a) 1 pont.`, `b) 2 pont.`, `c) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
