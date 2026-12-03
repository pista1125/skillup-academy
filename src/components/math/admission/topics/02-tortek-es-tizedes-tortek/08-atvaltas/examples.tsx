import type { ExamType, LessonBlock } from '../../../types';
import { ConvertFlow, RepeatingDigits } from './figures';

// Szintek (ez az altéma csak a 6. és a 8. osztályosoknál szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/** 2.8 Átváltás, véges és szakaszos tizedes törtek – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const atvaltasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin rendszeres kérdés: **melyik tört írható fel véges tizedes törtként**, mi a **szakaszos tizedes tört közönséges tört alakja**, illetve mi az **$n$-edik tizedesjegy** (pl. 2026. tizedesjegy) egy szakaszos törtben.`,
    typicalTasks: [
      'Melyik írható fel véges tizedes törtként: $\\frac{7}{12}$, $\\frac{9}{15}$, $\\frac{11}{40}$, $\\frac{5}{14}$?',
      'Írd fel legegyszerűbb közönséges törtként: $0{,}\\dot{3}\\dot{6}$ és $0{,}2\\dot{3}$!',
      'Mi a $\\frac{5}{11}$ tizedes alakjában a 100. tizedesjegy?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az átváltás főként az 1. számolási feladatban és a sorba rendezésben jön elő: tizedes tört átírása közönséges törtbe (egyszerűsítéssel!) és közönséges tört átírása tizedes törtbe (bővítéssel 10, 100, 1000-re).`,
    typicalTasks: [
      'Írd fel legegyszerűbb közönséges törtként: $0{,}45$, $1{,}25$, $0{,}08$!',
      'Írd fel tizedes törtként: $\\frac{7}{20}$, $\\frac{3}{8}$, $2\\frac{3}{5}$!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Tizedes törtből legegyszerűbb közönséges tört',
    difficulty: 1,
    basedOn: 'Tizedes tört átírása közönséges törtté',
    problem: `Írd fel legegyszerűbb közönséges törtként (vagy vegyes számként)!
a) $0{,}45$
b) $0{,}08$
c) $2{,}125$`,
    figure: <ConvertFlow step1="0,45" arrow1="2 jegy" step2="45/100" arrow2=": 5" step3="9/20" />,
    steps: [
      { text: `**a)** $0{,}45 = \\frac{45}{100} = \\frac{9}{20}$ ($:5$).` },
      { text: `**b)** $0{,}08 = \\frac{8}{100} = \\frac{2}{25}$ ($:4$).` },
      { text: `**c)** $2{,}125 = 2\\frac{125}{1000} = 2\\frac{1}{8}$ ($:125$).` },
    ],
    answer: `a) $\\frac{9}{20}$; b) $\\frac{2}{25}$; c) $2\\frac{1}{8}$.`,
  },
  {
    type: 'example',
    title: 'Közönséges törtből tizedes tört bővítéssel',
    difficulty: 1,
    basedOn: 'Közönséges tört átírása tizedes törtté',
    problem: `Írd fel tizedes törtként!
a) $\\frac{7}{20}$
b) $\\frac{13}{25}$
c) $\\frac{5}{8}$`,
    steps: [
      { text: `**a)** 5-tel bővítve 100-ra: $\\frac{35}{100} = 0{,}35$.` },
      { text: `**b)** 4-gyel bővítve 100-ra: $\\frac{52}{100} = 0{,}52$.` },
      { text: `**c)** 125-tel bővítve 1000-re (vagy $5 \\cdot 0{,}125$): $\\frac{625}{1000} = 0{,}625$.` },
    ],
    answer: `a) $0{,}35$; b) $0{,}52$; c) $0{,}625$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Véges vagy végtelen szakaszos?',
    difficulty: 2,
    basedOn: 'Véges és végtelen szakaszos tizedes törtek',
    levels: NYOLCADIK,
    problem: `Döntsd el osztás **nélkül**, melyik írható fel véges tizedes törtként: $\\frac{7}{12}$, $\\frac{18}{45}$, $\\frac{11}{40}$, $\\frac{7}{28}$!`,
    steps: [
      { text: `Előbb mindegyiket hozzuk **legegyszerűbb alakra**!` },
      { text: `$\\frac{7}{12}$: $12 = 2^2 \\cdot 3$ → van benne 3-as → **végtelen szakaszos**.` },
      { text: `$\\frac{18}{45} = \\frac{2}{5}$: a nevező csak 5 → **véges** ($0{,}4$).` },
      { text: `$\\frac{11}{40}$: $40 = 2^3 \\cdot 5$ → csak 2 és 5 → **véges** ($0{,}275$).` },
      { text: `$\\frac{7}{28} = \\frac{1}{4}$: $4 = 2^2$ → csak 2 → **véges** ($0{,}25$).` },
    ],
    answer: `Véges: $\\frac{18}{45}$, $\\frac{11}{40}$, $\\frac{7}{28}$; végtelen szakaszos: $\\frac{7}{12}$.`,
  },
  {
    type: 'example',
    title: 'Vegyes művelet tizedes és közönséges törttel',
    difficulty: 2,
    basedOn: 'Mikor melyik alakot válaszd?',
    problem: `Számítsd ki!
a) $\\frac{3}{4} + 0{,}45 - \\frac{1}{5}$
b) $\\frac{2}{3} + 0{,}25$`,
    steps: [
      { text: `**a)** Mindegyik véges tizedes: $0{,}75 + 0{,}45 - 0{,}2 = 1{,}2 - 0{,}2 = 1$.` },
      { text: `**b)** A $\\frac{2}{3}$ végtelen szakaszos, ezért közönséges törtben számolunk: $\\frac{2}{3} + \\frac{1}{4} = \\frac{8 + 3}{12} = \\frac{11}{12}$.` },
    ],
    answer: `a) $1$; b) $\\frac{11}{12}$.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Szakaszos tizedes tört átírása közönséges törtté',
    difficulty: 3,
    basedOn: 'Szakaszos tizedes tört átírása közönséges törtté',
    levels: NYOLCADIK,
    problem: `Írd fel legegyszerűbb közönséges törtként!
a) $0{,}\\dot{3}\\dot{6}$
b) $0{,}2\\dot{3}$`,
    figure: <RepeatingDigits prefix="0,2" period="3" repeats={4} caption="Vegyes szakaszos: 100x − 10x = 90x" />,
    steps: [
      { text: `**a)** Tiszta 2 jegyű szakasz → 99 a nevező: $\\frac{36}{99} = \\frac{4}{11}$ ($:9$).` },
      { text: `**b)** Legyen $x = 0{,}2333\\dots$. Ekkor $100x = 23{,}333\\dots$ és $10x = 2{,}333\\dots$. Kivonva: $90x = 21 \\Rightarrow x = \\frac{21}{90} = \\frac{7}{30}$.` },
    ],
    answer: `a) $\\frac{4}{11}$; b) $\\frac{7}{30}$.`,
  },
  {
    type: 'example',
    title: 'A 100. tizedesjegy meghatározása',
    difficulty: 3,
    basedOn: 'Véges és végtelen szakaszos tizedes törtek',
    levels: NYOLCADIK,
    problem: `Mi a $\\frac{2}{7}$ tizedes alakjában a **100. tizedesjegy**?`,
    figure: <RepeatingDigits prefix="0," period="285714" repeats={2} caption="2/7 = 0,285714 285714… (6 jegyű periódus)" />,
    steps: [
      { text: `Osztással $\\frac{2}{7} = 0{,}\\dot{2}8571\\dot{4}$, tehát a szakasz **6 számjegyből** áll: $2, 8, 5, 7, 1, 4$.` },
      { text: `Osszuk el 100-at 6-tal maradékosan: $100 = 16 \\cdot 6 + 4$ (a maradék **4**).` },
      { text: `A szakasz 4. számjegye a **7**, tehát a 100. tizedesjegy a **7**.` },
    ],
    answer: `A 100. tizedesjegy a **7**.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Kerekített tizedes alakkal számol pontos érték helyett',
    wrong: `$\\frac{1}{3} + \\frac{1}{6} \\approx 0{,}33 + 0{,}17 = 0{,}50$ (és pl. $\\frac{1}{3} \\cdot 3 = 0{,}33 \\cdot 3 = 0{,}99$)`,
    why: `A kerekítés hibát visz a számolásba, és a felvételin a pontos értéket várják.`,
    right: `Ha végtelen szakaszos tört van a feladatban, mindig **közönséges törtben** számolj!`,
  },
  {
    type: 'tip',
    title: 'A 9-esek trükkje vegyes szakaszosnál is',
    levels: NYOLCADIK,
    body: `Vegyes szakaszosnál a nevezőbe annyi **9-es** kerül, ahány jegyű a szakasz, utána annyi **0**, ahány nem ismétlődő tizedesjegy van; a számlálóba pedig az egész számból kivonjuk a nem ismétlődő részt! Pl. $0{,}2\\dot{3} = \\frac{23 - 2}{90} = \\frac{21}{90} = \\frac{7}{30}$.`,
  },

  // ── Így jöhet a felvételin (exam-task, 2 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Átváltás és szakaszos törtek',
    points: 4,
    levels: NYOLCADIK,
    problem: `a) Írd fel legegyszerűbb közönséges törtként: $0{,}\\dot{6}$ és $0{,}1\\dot{6}$!
b) Számítsd ki pontosan: $0{,}\\dot{3} + 0{,}25$!
c) Mi a $\\frac{5}{11}$ tizedes alakjában a 75. tizedesjegy?`,
    steps: [
      { text: `**a)** $0{,}\\dot{6} = \\frac{6}{9} = \\frac{2}{3}$; $0{,}1\\dot{6} = \\frac{16 - 1}{90} = \\frac{15}{90} = \\frac{1}{6}$.` },
      { text: `**b)** $\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}$.` },
      { text: `**c)** $\\frac{5}{11} = 0{,}\\dot{4}\\dot{5}$ (2 jegyű szakasz: páratlan helyen 4, páros helyen 5). A 75 páratlan, tehát **4**.` },
    ],
    answer: `a) $\\frac{2}{3}$ és $\\frac{1}{6}$; b) $\\frac{7}{12}$; c) 4.`,
    scoring: [`a) 2 pont: 1-1 pont.`, `b) 1 pont.`, `c) 1 pont.`],
  },
  {
    type: 'exam-task',
    title: 'Átváltás mindkét irányba',
    points: 4,
    levels: HATODIK,
    problem: `a) Írd fel legegyszerűbb közönséges törtként: $0{,}75$ és $0{,}16$!
b) Írd fel tizedes törtként: $\\frac{9}{20}$ és $1\\frac{3}{8}$!`,
    steps: [
      { text: `**a)** $0{,}75 = \\frac{75}{100} = \\frac{3}{4}$; $0{,}16 = \\frac{16}{100} = \\frac{4}{25}$.` },
      { text: `**b)** $\\frac{9}{20} = \\frac{45}{100} = 0{,}45$; $1\\frac{3}{8} = 1{,}375$.` },
    ],
    answer: `a) $\\frac{3}{4}$ és $\\frac{4}{25}$; b) $0{,}45$ és $1{,}375$.`,
    scoring: [`a) 2 pont.`, `b) 2 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
