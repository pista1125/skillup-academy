import type { ExamType, LessonBlock } from '../../../types';
import { AddSubBar, BorrowOneBar, CommonDenomAdd } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/** 2.4 Törtek összeadása és kivonása – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const osszeadasKivonasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételi 1. feladatában szinte minden évben van többtagú, zárójeles, negatív előjeles vagy tizedes törtet is tartalmazó törtszámolás. A leggyakoribb pontvesztés a **negatív vegyes számok** hibás bontása és a **zárójel előtti mínuszjel** elrontása.`,
    typicalTasks: [
      'Számítsd ki: $\\frac{5}{6} - \\left(\\frac{3}{4} - \\frac{1}{3}\\right)$!',
      'Számítsd ki: $-2\\frac{1}{4} + 1{,}5 - \\left(-\\frac{5}{6}\\right)$!',
      'Melyik $x$ számra igaz, hogy $\\frac{5}{6} - x = \\frac{7}{15}$?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a törtek összeadása és kivonása megjelenik az 1. műveleti feladatban (gyakran vegyes számokkal, egészből kivonással) és a szöveges feladatokban is (pl. egy út vagy torta részeinek összeadása, maradék kiszámítása).`,
    typicalTasks: [
      'Számítsd ki legegyszerűbb alakban: $\\frac{5}{6} + \\frac{3}{8}$ és $\\frac{7}{12} - \\frac{1}{4}$!',
      'Számítsd ki: $4 - 1\\frac{3}{5}$ és $3\\frac{1}{4} - 1\\frac{5}{6}$!',
      'Egy túra első napján az út $\\frac{2}{5}$-ét, másnap $\\frac{1}{3}$-át tették meg. Hányad része maradt?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosoknál az összeadás és kivonás **egyenlő nevezőjű** törtekkel, rajzokkal és hétköznapi történetekkel jelenik meg: hányad része fogyott el együtt, mennyi maradt az egészből, mennyivel több az egyik a másiknál.`,
    typicalTasks: [
      'Mennyi $\\frac{3}{8} + \\frac{4}{8}$ és $\\frac{7}{10} - \\frac{2}{10}$?',
      'A torta $\\frac{5}{12}$ részét megették, majd még $\\frac{4}{12}$ részét. Hányad része maradt?',
      'Mennyi hiányzik a $\\frac{4}{9}$-hez, hogy 1 egész legyen?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Közös pizzázás',
    difficulty: 1,
    basedOn: 'Egyenlő nevezőjű törtek összeadása',
    levels: NEGYEDIK,
    problem: `Egy 8 egyenlő szeletre vágott pizzából Peti $\\frac{2}{8}$ részt, húga $\\frac{3}{8}$ részt evett meg.
a) A pizza hányad részét ették meg összesen?
b) A pizza hányad része maradt meg?`,
    figure: <AddSubBar parts={8} a={2} b={3} mode="add" />,
    steps: [
      { text: `**a)** Egyenlő nevezőjű törteket adunk össze: $\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$ pizza fogyott el.` },
      { text: `**b)** Az egész pizza $\\frac{8}{8}$. Kivonással: $\\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$ pizza maradt meg.` },
    ],
    answer: `a) $\\frac{5}{8}$; b) $\\frac{3}{8}$.`,
  },
  {
    type: 'example',
    title: 'Mennyi maradt a szalagból?',
    difficulty: 1,
    basedOn: 'Egyenlő nevezőjű törtek kivonása és az egész',
    levels: NEGYEDIK,
    problem: `Egy 10 egyenlő részre osztott szalagból $\\frac{9}{10}$ rész színes volt, majd levágtak belőle $\\frac{4}{10}$ részt.
a) A szalag hányad része maradt színes?
b) Írd fel az eredményt egyszerűbb törtként is!`,
    figure: <AddSubBar parts={10} a={9} b={4} mode="sub" />,
    steps: [
      { text: `**a)** Egyenlő nevezők: $\\frac{9}{10} - \\frac{4}{10} = \\frac{5}{10}$.` },
      { text: `**b)** 5-tel egyszerűsítve: $\\frac{5 : 5}{10 : 5} = \\frac{1}{2}$ (pontosan fél szalag).` },
    ],
    answer: `a) $\\frac{5}{10}$; b) $\\frac{1}{2}$.`,
  },
  {
    type: 'example',
    title: 'Kiegészítés 1 egészre',
    difficulty: 1,
    basedOn: 'Egyenlő nevezőjű törtek kivonása és az egész',
    levels: NEGYEDIK,
    problem: `Pótold a hiányzó törteket!
a) $\\frac{4}{9} + ? = 1$
b) $1 - \\frac{5}{12} = ?$
c) $\\frac{3}{7} + \\frac{2}{7} + ? = 1$`,
    steps: [
      { text: `**a)** $1 = \\frac{9}{9}$, és $9 - 4 = 5$, tehát **$\\frac{5}{9}$** hiányzik.` },
      { text: `**b)** $1 - \\frac{5}{12} = \\frac{12}{12} - \\frac{5}{12} = \\frac{7}{12}$.` },
      { text: `**c)** Előbb összeadjuk az ismert részeket: $\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}$. Innen $1 - \\frac{5}{7} = \\frac{2}{7}$.` },
    ],
    answer: `a) $\\frac{5}{9}$; b) $\\frac{7}{12}$; c) $\\frac{2}{7}$.`,
  },
  {
    type: 'example',
    title: 'Összeadás és kivonás közös nevezővel',
    difficulty: 1,
    basedOn: 'Különböző nevezőjű törtek: közös nevező',
    levels: FELSO,
    problem: `Számítsd ki legegyszerűbb alakban!
a) $\\frac{3}{4} + \\frac{1}{6}$
b) $\\frac{5}{6} - \\frac{3}{8}$
c) $\\frac{7}{12} - \\frac{1}{4}$`,
    figure: <CommonDenomAdd a={3} b={4} c={1} d={6} common={12} showResult={false} />,
    steps: [
      { text: `**a)** Közös nevező 12: $\\frac{9}{12} + \\frac{2}{12} = \\frac{11}{12}$.` },
      { text: `**b)** Közös nevező 24: $\\frac{20}{24} - \\frac{9}{24} = \\frac{11}{24}$.` },
      { text: `**c)** A 12 többszöröse a 4-nek, elég a második törtet bővíteni: $\\frac{7}{12} - \\frac{3}{12} = \\frac{4}{12} = \\frac{1}{3}$ (ne felejts el egyszerűsíteni!).` },
    ],
    answer: `a) $\\frac{11}{12}$; b) $\\frac{11}{24}$; c) $\\frac{1}{3}$.`,
  },
  {
    type: 'example',
    title: 'Egészből való kivonás',
    difficulty: 1,
    basedOn: 'Egész szám és tört összeadása, kivonása',
    levels: FELSO,
    problem: `Számítsd ki!
a) $3 - \\frac{4}{7}$
b) $5 - 2\\frac{3}{8}$`,
    figure: <BorrowOneBar wholes={3} parts={7} take={4} />,
    steps: [
      { text: `**a)** Bontsunk fel 1 egészet hetedekre: $3 - \\frac{4}{7} = 2\\frac{7}{7} - \\frac{4}{7} = 2\\frac{3}{7}$.` },
      { text: `**b)** Előbb vegyük el a 2 egészet ($5 - 2 = 3$), majd a $\\frac{3}{8}$-ot: $3 - \\frac{3}{8} = 2\\frac{8}{8} - \\frac{3}{8} = 2\\frac{5}{8}$.` },
    ],
    answer: `a) $2\\frac{3}{7}$; b) $2\\frac{5}{8}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Több lépés egy tortával',
    difficulty: 2,
    basedOn: 'Egyenlő nevezőjű törtek összeadása',
    levels: NEGYEDIK,
    problem: `Egy 12 szeletes tortából reggel megettünk $\\frac{3}{12}$-et, ebédre $\\frac{4}{12}$-et, uzsonnára $\\frac{2}{12}$-et.
a) A torta hányad része fogyott el összesen?
b) Írd fel az elfogyott részt egyszerűbb törtként!
c) Hányad része maradt estére (egyszerűsítve)?`,
    steps: [
      { text: `**a)** $\\frac{3}{12} + \\frac{4}{12} + \\frac{2}{12} = \\frac{9}{12}$.` },
      { text: `**b)** 3-mal egyszerűsítve: $\\frac{9 : 3}{12 : 3} = \\frac{3}{4}$.` },
      { text: `**c)** $1 - \\frac{3}{4} = \\frac{1}{4}$ (vagy $\\frac{12}{12} - \\frac{9}{12} = \\frac{3}{12} = \\frac{1}{4}$).` },
    ],
    answer: `a) $\\frac{9}{12}$; b) $\\frac{3}{4}$; c) $\\frac{1}{4}$.`,
  },
  {
    type: 'example',
    title: 'Vegyes számok átlépéssel és kölcsönzéssel',
    difficulty: 2,
    basedOn: 'Vegyes számok összeadása és kivonása',
    levels: FELSO,
    problem: `Számítsd ki legegyszerűbb vegyes számként!
a) $2\\frac{5}{6} + 1\\frac{3}{4}$
b) $4\\frac{1}{3} - 1\\frac{3}{4}$`,
    steps: [
      { text: `**a)** Közös nevező 12: $2\\frac{10}{12} + 1\\frac{9}{12} = 3\\frac{19}{12}$. A $\\frac{19}{12} = 1\\frac{7}{12}$, így összesen **$4\\frac{7}{12}$**.` },
      { text: `**b)** Közös nevező 12: $4\\frac{4}{12} - 1\\frac{9}{12}$. Mivel $4 < 9$, kölcsönzünk 1 egészet: $3\\frac{16}{12} - 1\\frac{9}{12} = 2\\frac{7}{12}$.` },
    ],
    answer: `a) $4\\frac{7}{12}$; b) $2\\frac{7}{12}$.`,
  },
  {
    type: 'example',
    title: 'Ügyes csoportosítás több tagnál',
    difficulty: 2,
    basedOn: 'Több tag, zárójelek és ügyes csoportosítás',
    levels: FELSO,
    problem: `Számítsd ki ügyesen (nagy közös nevező nélkül)!
a) $\\frac{3}{8} + \\frac{4}{9} + \\frac{5}{8} + \\frac{5}{9}$
b) $6\\frac{2}{5} - \\left(2\\frac{1}{4} + 1\\frac{2}{5}\\right)$`,
    steps: [
      { text: `**a)** Csoportosítsuk az egyenlő nevezőjűeket: $\\left(\\frac{3}{8} + \\frac{5}{8}\\right) + \\left(\\frac{4}{9} + \\frac{5}{9}\\right) = 1 + 1 = 2$.` },
      { text: `**b)** Bontsuk fel a zárójelet (mindkét tagot kivonjuk!): $6\\frac{2}{5} - 1\\frac{2}{5} - 2\\frac{1}{4} = 5 - 2\\frac{1}{4} = 2\\frac{3}{4}$.` },
    ],
    answer: `a) $2$; b) $2\\frac{3}{4}$.`,
  },
  {
    type: 'example',
    title: 'Háromnapos túra',
    difficulty: 2,
    basedOn: 'Különböző nevezőjű törtek: közös nevező',
    levels: FELSO,
    problem: `Egy háromnapos kerékpártúrán az első napon az út $\\frac{2}{5}$ részét, a második napon a teljes út $\\frac{1}{3}$ részét tették meg.
a) A teljes út hányad részét tették meg az első két napon együtt?
b) A teljes út hányad része maradt a harmadik napra?`,
    steps: [
      { text: `**a)** Közös nevező 15: $\\frac{2}{5} + \\frac{1}{3} = \\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$.` },
      { text: `**b)** A maradék: $1 - \\frac{11}{15} = \\frac{15}{15} - \\frac{11}{15} = \\frac{4}{15}$.` },
    ],
    answer: `a) $\\frac{11}{15}$; b) $\\frac{4}{15}$.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Zárójeles törtszámolás',
    difficulty: 3,
    basedOn: 'Több tag, zárójelek és ügyes csoportosítás',
    levels: FELSO,
    problem: `Számítsd ki legegyszerűbb alakban: $3\\frac{1}{6} - \\left(1\\frac{3}{4} - \\frac{5}{12}\\right)$!`,
    steps: [
      { text: `Előbb számoljuk ki a zárójelet (közös nevező 12): $1\\frac{9}{12} - \\frac{5}{12} = 1\\frac{4}{12} = 1\\frac{1}{3}$.` },
      { text: `Most vonjuk ki $3\\frac{1}{6}$-ból (közös nevező 6): $3\\frac{1}{6} - 1\\frac{2}{6} = 2\\frac{7}{6} - 1\\frac{2}{6} = 1\\frac{5}{6}$.` },
    ],
    answer: `$1\\frac{5}{6}$ (vagy $\\frac{11}{6}$).`,
  },
  {
    type: 'example',
    title: 'Negatív törtek és tizedes törtek vegyesen',
    difficulty: 3,
    basedOn: 'Negatív törtek összeadása és kivonása',
    levels: NYOLCADIK,
    problem: `Számítsd ki legegyszerűbb alakban: $-2\\frac{1}{4} + 1{,}5 - \\left(-\\frac{5}{6}\\right)$!`,
    steps: [
      { text: `Mivel van benne hatod, váltsuk a $1{,}5$-öt közönséges törtre ($\\frac{3}{2}$), a negatív vegyes számot pedig áltörtbe ($-\\frac{9}{4}$), és rendezzük a dupla mínuszt: $-\\frac{9}{4} + \\frac{3}{2} + \\frac{5}{6}$.` },
      { text: `Közös nevező 12: $\\frac{-27}{12} + \\frac{18}{12} + \\frac{10}{12} = \\frac{-27 + 28}{12} = \\frac{1}{12}$.` },
    ],
    answer: `$\\frac{1}{12}$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó tört meghatározása',
    difficulty: 3,
    basedOn: 'Törtek és tizedes törtek vegyesen, hiányzó tagok',
    levels: NYOLCADIK,
    problem: `Határozd meg az $x$ számot!
a) $\\frac{5}{6} - x = \\frac{7}{15}$
b) $x - 1\\frac{2}{3} = -0{,}75$`,
    steps: [
      { text: `**a)** $x = \\frac{5}{6} - \\frac{7}{15}$. Közös nevező 30: $x = \\frac{25 - 14}{30} = \\frac{11}{30}$.` },
      { text: `**b)** $x = -\\frac{3}{4} + 1\\frac{2}{3} = -\\frac{3}{4} + \\frac{5}{3} = \\frac{-9 + 20}{12} = \\frac{11}{12}$.` },
    ],
    answer: `a) $x = \\frac{11}{30}$; b) $x = \\frac{11}{12}$.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Összeadja vagy kivonja a nevezőket',
    wrong: `$\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$`,
    why: `A nevezők a darabok méretét mutatják – soha nem adjuk össze őket! (Ráadásul $\\frac{2}{5} < \\frac{1}{2}$, pedig két pozitív szám összege nagyobb kell legyen mindkettőnél!)`,
    right: `Mindig hozz közös nevezőre: $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`,
  },
  {
    type: 'mistake',
    title: 'Bővítéskor elfelejti a számlálót megszorozni',
    levels: FELSO,
    wrong: `$\\frac{2}{3} + \\frac{1}{6} = \\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6}$`,
    why: `A 3-as nevezőt 2-vel szorozta, de a 2-es számlálót változatlanul hagyta.`,
    right: `Mindkét tagot szorozd 2-vel: $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$.`,
  },
  {
    type: 'mistake',
    title: 'Kivonásnál a kisebből vonja ki a nagyobbat helyettük felcserélve',
    levels: FELSO,
    wrong: `$4\\frac{1}{5} - 1\\frac{3}{5} = 3\\frac{2}{5}$`,
    why: `Az egészeket jól kivonta ($4 - 1 = 3$), de a törteknél fordítva vont ki ($3 - 1 = 2$).`,
    right: `Kölcsönözz 1 egészet: $3\\frac{6}{5} - 1\\frac{3}{5} = 2\\frac{3}{5}$.`,
  },
  {
    type: 'tip',
    title: 'Becsülj előre!',
    body: `Számolás végén mindig becsüld meg nagyságrendileg az eredményt: pl. $\\frac{5}{6} + \\frac{3}{4}$ biztosan több 1-nél (mert mindkettő több $\\frac{1}{2}$-nél), és kevesebb 2-nél. Ezzel azonnal kiszűröd a durva nevezőhibákat!`,
  },
  {
    type: 'tip',
    title: 'Előbb egyszerűsíts, ha tudsz!',
    levels: FELSO,
    body: `Ha a feladatban $\\frac{6}{9} + \\frac{10}{15}$ szerepel, ne 45-ös nevezővel számolj! Egyszerűsítve $\\frac{2}{3} + \\frac{2}{3} = \\frac{4}{3} = 1\\frac{1}{3}$ – két másodperc!`,
  },

  // ── Így jöhet a felvételin (exam-task, 3 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi számolási feladat törtekkel',
    points: 5,
    levels: NYOLCADIK,
    problem: `Számítsd ki legegyszerűbb alakban!
a) $\\frac{5}{8} + \\frac{7}{12} - \\frac{1}{4}$
b) $2\\frac{1}{3} - \\left(3\\frac{1}{2} - 1{,}25\\right)$
c) Melyik $x$ számra teljesül, hogy $-\\frac{3}{5} + x = \\frac{7}{10}$?`,
    steps: [
      { text: `**a)** Közös nevező 24: $\\frac{15 + 14 - 6}{24} = \\frac{23}{24}$.` },
      { text: `**b)** Zárójelben: $3{,}5 - 1{,}25 = 2{,}25 = 2\\frac{1}{4}$. Utána: $2\\frac{1}{3} - 2\\frac{1}{4} = \\frac{1}{3} - \\frac{1}{4} = \\frac{4 - 3}{12} = \\frac{1}{12}$.` },
      { text: `**c)** $x = \\frac{7}{10} - \\left(-\\frac{3}{5}\\right) = \\frac{7}{10} + \\frac{6}{10} = \\frac{13}{10} = 1\\frac{3}{10}$ (vagy $1{,}3$).` },
    ],
    answer: `a) $\\frac{23}{24}$; b) $\\frac{1}{12}$; c) $x = \\frac{13}{10} = 1\\frac{3}{10}$.`,
    scoring: [
      `a) 1 pont: helyes közös nevező és végeredmény.`,
      `b) 2 pont: 1 pont a zárójel értékére ($2\\frac{1}{4}$), 1 pont a végeredményre ($\\frac{1}{12}$).`,
      `c) 2 pont: 1 pont az előjel helyes rendezésére, 1 pont a végeredményre.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Műveletek és szöveges feladat',
    points: 4,
    levels: HATODIK,
    problem: `a) Számítsd ki: $\\frac{5}{6} + \\frac{3}{4} - \\frac{1}{2}$!
b) Számítsd ki: $5 - 2\\frac{4}{7}$!
c) Egy könyv $\\frac{1}{4}$ részét szombaton, $\\frac{2}{5}$ részét vasárnap olvasta el Zsófi. A könyv hányad része maradt még hátra?`,
    steps: [
      { text: `**a)** Közös nevező 12: $\\frac{10 + 9 - 6}{12} = \\frac{13}{12} = 1\\frac{1}{12}$.` },
      { text: `**b)** $5 - 2 = 3$, majd $3 - \\frac{4}{7} = 2\\frac{7}{7} - \\frac{4}{7} = 2\\frac{3}{7}$.` },
      { text: `**c)** Elolvasott rész: $\\frac{1}{4} + \\frac{2}{5} = \\frac{5}{20} + \\frac{8}{20} = \\frac{13}{20}$. Hátramaradt: $1 - \\frac{13}{20} = \\frac{7}{20}$.` },
    ],
    answer: `a) $1\\frac{1}{12}$; b) $2\\frac{3}{7}$; c) $\\frac{7}{20}$.`,
    scoring: [`a) 1 pont.`, `b) 1 pont.`, `c) 2 pont: 1 pont az elolvasott részre, 1 pont a maradékra.`],
  },
  {
    type: 'exam-task',
    title: 'Csokoládé és kancsó',
    points: 4,
    levels: NEGYEDIK,
    problem: `a) Mennyi $\\frac{4}{9} + \\frac{3}{9}$?
b) Mennyi $\\frac{9}{10} - \\frac{3}{10}$ (egyszerűbb törtként is)?
c) Egy 8 szeletes tortából Dávid $\\frac{2}{8}$-ot, Eszter $\\frac{3}{8}$-ot evett meg. A torta hányad része maradt meg?`,
    steps: [
      { text: `**a)** $\\frac{4 + 3}{9} = \\frac{7}{9}$.` },
      { text: `**b)** $\\frac{9 - 3}{10} = \\frac{6}{10} = \\frac{3}{5}$.` },
      { text: `**c)** Együtt ettek $\\frac{2}{8} + \\frac{3}{8} = \\frac{5}{8}$-ot. Maradt $\\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$.` },
    ],
    answer: `a) $\\frac{7}{9}$; b) $\\frac{6}{10} = \\frac{3}{5}$; c) $\\frac{3}{8}$.`,
    scoring: [`a) 1 pont.`, `b) 1 pont (a $\\frac{6}{10}$ is elfogadható, a $\\frac{3}{5}$ még szebb).`, `c) 2 pont: 1 pont az összegre, 1 pont a maradékra.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
