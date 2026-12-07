import type { GradLessonBlock } from '../../../types';
import {
  CompareRootsFigure,
  EvenOddRootDomainFigure,
  FactorMoveFlowFigure,
  NestedRadicalFigure,
  RationalizationSchemaFigure,
  RootIdentitiesOverviewFigure,
  SqrtSquareAbsFigure,
  SquareRootGeometryFigure,
} from './figures';

const KOZEP: ('kozep' | 'emelt')[] = ['kozep'];
const EMELT: ('kozep' | 'emelt')[] = ['emelt'];

/** 4.2 Négyzetgyök és n-edik gyök – elméleti tananyag (közép + emelt). */
export const gyokokTheory: GradLessonBlock[] = [
  // ── Vizsgafókusz ─────────────────────────────────────────────
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: 'Középszinten a gyökök szinte minden feladatsorban előkerülnek — sokszor önálló rövid feladatként (2–4 pont), máskor Pitagorasz-tétel, másodfokú egyenlet vagy exponenciális/hatványos számítás részeként. A leggyakoribb pontvesztések a $\\sqrt{a^2} = |a|$ elfelejtéséből és a $\\sqrt{a+b} \\ne \\sqrt{a}+\\sqrt{b}$ téves szétbontásából adódnak.',
    typicalTasks: [
      'Négyzetgyökös és köbgyökös kifejezések egyszerűsítése kiemeléssel és összevonással',
      'Tényező bevitele a gyökjel alá (negatív tényezővel is) és gyökös számok sorba rendezése',
      'Egytagú nevező gyöktelenítése ($\\frac{c}{\\sqrt{a}}$, $\\frac{c}{\\sqrt[3]{a}}$)',
      'A $\\sqrt{a^2} = |a|$ azonosság alkalmazása konkrét számokra és egyszerű kifejezésekre',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: 'Emelt szinten a középszintű rutinon felül biztosan kell kezelned a **konjugáltas gyöktelenítést** (négyzet- és köbgyökös nevező esetén is), a **gyökazonosságok bizonyítását** a definícióra támaszkodva, az **egymásba ágyazott gyökök** ($\\sqrt{a \\pm 2\\sqrt{b}}$) egyszerűsítését és a **paraméteres, abszolútértékes** esetszétválasztást.',
    typicalTasks: [
      'Kéttagú nevező gyöktelenítése konjugálttal (pl. $\\frac{1}{\\sqrt{a}-\\sqrt{b}}$ és $\\frac{1}{\\sqrt[3]{a}-\\sqrt[3]{b}}$)',
      'Gyökazonosságok precíz bizonyítása (pl. $\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a}\\cdot\\sqrt[n]{b}$)',
      'Egymásba ágyazott gyökök és teleszkopikus gyökös összegek kiszámítása',
      'Paraméteres kifejezések ($\\sqrt{x^2-6x+9} + \\sqrt{x^2+4x+4}$) egyszerűsítése adott intervallumon',
    ],
  },

  {
    type: 'text',
    body: 'A gyökvonás a hatványozás egyik megfordítása: ha ismerjük a hatvány értékét és a kitevőt, az alapot keressük. Geometriában már az egységnégyzet átlójánál ($\\sqrt{2}$) kilépünk a racionális számok közül — a gyökök precíz kezelése az egész algebrai és geometriai érettségi alapja.',
  },

  // ── 1. szakasz: A négyzetgyök fogalma ────────────────────────
  { type: 'section', title: 'A négyzetgyök fogalma és geometriai jelentése' },
  {
    type: 'definition',
    term: 'Négyzetgyök',
    body: 'Egy $a \\ge 0$ valós szám **négyzetgyöke** (jele: $\\sqrt{a}$) az az egyetlen **nemnegatív** valós szám, amelynek a négyzete $a$:\n$$\\sqrt{a} = b \\iff b \\ge 0 \\quad \\text{és} \\quad b^2 = a.$$',
  },
  {
    type: 'text',
    body: 'Figyeld meg a két feltételt egyszerre: egyrészt a gyökjel alatt nem állhat negatív szám ($a \\ge 0$), másrészt a négyzetgyök eredménye is mindig nemnegatív ($\\sqrt{a} \\ge 0$). Ezért $\\sqrt{9} = 3$, és **soha** nem $\\pm 3$! (A $\\pm 3$ az $x^2 = 9$ egyenlet két megoldása, nem a $\\sqrt{9}$ szám értéke.)',
  },
  {
    type: 'figure',
    figure: <SquareRootGeometryFigure />,
    caption: 'A négyzetgyök geometriai jelentése: a $T$ területű négyzet oldala $\\sqrt{T}$, az egységnégyzet átlója a Pitagorasz-tétel alapján $\\sqrt{2}$.',
  },
  {
    type: 'tip',
    title: 'Két alapvető azonosság a definícióból',
    body: 'Ha $a \\ge 0$, akkor $(\\sqrt{a})^2 = a$. Például $(\\sqrt{7})^2 = 7$ és $(\\sqrt{0})^2 = 0$. Negatív $a$-ra a $\\sqrt{a}$ valós számként nem létezik, így $(\\sqrt{-5})^2$ a valós számok halmazán értelmetlen.',
  },

  // ── 2. szakasz: √(a²) = |a| ──────────────────────────────────
  { type: 'section', title: 'A √(a²) = |a| azonosság' },
  {
    type: 'text',
    body: 'Mi történik, ha **előbb** négyzetre emelünk, és **utána** vonunk négyzetgyököt? Mivel bármely valós szám négyzete nemnegatív ($a^2 \\ge 0$), a $\\sqrt{a^2}$ minden $a \\in \\mathbb{R}$-re értelmezve van. Az eredmény azonban nem lehet negatív, ezért nem $a$-t, hanem annak abszolút értékét kapjuk.',
  },
  {
    type: 'rule',
    title: 'Négyzet négyzetgyöke',
    body: 'Minden $a \\in \\mathbb{R}$ valós számra:\n$$\\sqrt{a^2} = |a| = \\begin{cases} a, & \\text{ha } a \\ge 0, \\\\ -a, & \\text{ha } a < 0. \\end{cases}$$\nPéldául $\\sqrt{(-5)^2} = \\sqrt{25} = 5 = |-5|$, és $\\sqrt{(2 - \\sqrt{5})^2} = |2 - \\sqrt{5}| = \\sqrt{5} - 2$ (mivel $\\sqrt{5} > 2$).',
  },
  {
    type: 'figure',
    figure: <SqrtSquareAbsFigure />,
    caption: 'A négyzetre emelés eltünteti az előjelet, a négyzetgyök pedig mindig a nemnegatív értéket (a nullától való távolságot) adja vissza.',
  },
  {
    type: 'tip',
    title: 'Hogyan döntsd el gyorsan |A| előjelét?',
    body: 'Ha két szám különbsége áll az abszolútértékben (pl. $|3 - \\sqrt{10}|$), emeld négyzetre mindkettőt: $3^2 = 9$ és $(\\sqrt{10})^2 = 10$. Mivel $9 < 10$, ezért $3 - \\sqrt{10} < 0$, tehát $|3 - \\sqrt{10}| = \\sqrt{10} - 3$.',
  },

  // ── 1. gyors önellenőrzés ────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $\\sqrt{16}$ pontos értéke?',
        options: ['$4$', '$\\pm 4$', '$-4$'],
        correct: 0,
        feedback: 'A négyzetgyök definíció szerint nemnegatív: $\\sqrt{16} = 4$. A $\\pm 4$ az $x^2 = 16$ egyenlet két megoldása.',
      },
      {
        question: 'Mennyi $\\sqrt{(3 - \\sqrt{11})^2}$ pontos értéke?',
        options: ['$3 - \\sqrt{11}$', '$\\sqrt{11} - 3$', '$11 - 9 = 2$'],
        correct: 1,
        feedback: '$\\sqrt{(3 - \\sqrt{11})^2} = |3 - \\sqrt{11}|$. Mivel $3 = \\sqrt{9} < \\sqrt{11}$, a belső kifejezés negatív, így az abszolút értéke $\\sqrt{11} - 3$.',
      },
      {
        question: 'Mely $x$ valós számokra értelmezett a $\\sqrt{5 - 2x}$ kifejezés?',
        options: ['$x \\ge 2{,}5$', '$x \\le 2{,}5$', 'minden $x \\in \\mathbb{R}$-re'],
        correct: 1,
        feedback: 'A gyökjel alatti kifejezésnek nemnegatívnak kell lennie: $5 - 2x \\ge 0 \\iff 5 \\ge 2x \\iff x \\le 2{,}5$.',
      },
    ],
  },

  // ── 3. szakasz: Az n-edik gyök ───────────────────────────────
  { type: 'section', title: 'Az n-edik gyök: páros és páratlan gyökkitevő' },
  {
    type: 'definition',
    term: 'Az n-edik gyök',
    body: 'Legyen $n \\ge 2$ egész szám.\n- **Páros $n$** ($n = 2, 4, 6, \\dots$) és $a \\ge 0$ esetén $\\sqrt[n]{a}$ az az egyetlen **nemnegatív** valós szám, amelynek az $n$-edik hatványa $a$.\n- **Páratlan $n$** ($n = 3, 5, 7, \\dots$) és **tetszőleges** $a \\in \\mathbb{R}$ esetén $\\sqrt[n]{a}$ az az egyetlen valós szám, amelynek az $n$-edik hatványa $a$.',
  },
  {
    type: 'text',
    body: 'A legnagyobb különbség a páros és a páratlan gyökkitevő között a negatív számok kezelése. Mivel egy negatív szám páratlan hatványa negatív (pl. $(-2)^3 = -8$), a köbgyök, ötödik gyök stb. **negatív számokra is létezik**, és megtartja az előjelet: $\\sqrt[3]{-8} = -2$, $\\sqrt[5]{-32} = -2$. Ezzel szemben negatív számnak nincs valós páros gyöke.',
  },
  {
    type: 'figure',
    figure: <EvenOddRootDomainFigure />,
    caption: 'Páros gyökkitevőnél a gyökjel alatt és az eredményben is csak nemnegatív szám állhat; páratlan kitevőnél a teljes valós számegyenes megengedett.',
  },
  {
    type: 'rule',
    title: 'Hatvány n-edik gyöke és kapcsolat a törtkitevős hatvánnyal',
    body: '- Páros $n$-re: $\\sqrt[n]{a^n} = |a|$ minden $a \\in \\mathbb{R}$ esetén.\n- Páratlan $n$-re: $\\sqrt[n]{a^n} = a$ és $\\sqrt[n]{-a} = -\\sqrt[n]{a}$ minden $a \\in \\mathbb{R}$ esetén.\n- Pozitív $a > 0$ alap esetén a gyök átírható racionális kitevőjű hatvánnyá:\n$$\\sqrt[n]{a} = a^{\\frac{1}{n}}, \\qquad \\sqrt[n]{a^m} = a^{\\frac{m}{n}}.$$',
  },
  {
    type: 'tip',
    title: 'Ne írj át negatív alapot törtkitevőre!',
    body: 'Bár $\\sqrt[3]{-8} = -2$ teljesen szabályos, a $(-8)^{1/3}$ írásmódot kerüld! Racionális kitevőjű hatványt csak **pozitív** alapra ($a > 0$) definiálunk, mert különben ellentmondásba keverednénk (pl. $(-8)^{1/3} = (-8)^{2/6} = \\sqrt[6]{64} = +2 \\ne -2$). Negatív számnál előbb hozd ki a mínuszjelet a páratlan gyök elé: $\\sqrt[3]{-8} = -\\sqrt[3]{8}$.',
  },

  // ── 4. szakasz: Gyökvonás azonosságai ────────────────────────
  { type: 'section', title: 'A gyökvonás azonosságai és a tiltott szabályok' },
  {
    type: 'text',
    body: 'A gyökvonás a szorzással, osztással és hatványozással szépen „összedolgozik”, az összeadással és kivonással viszont **nem**. Az alábbi azonosságok mindegyikét $a \\ge 0$, $b \\ge 0$ (osztásnál $b > 0$) és $n, m, k \\in \\mathbb{Z}^+$, $n, m \\ge 2$ feltételekkel használjuk.',
  },
  {
    type: 'rule',
    title: 'A gyökvonás alapvető azonosságai (a ≥ 0, b ≥ 0)',
    body: '1. **Szorzat gyöke:** $\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$\n2. **Hányados gyöke:** $\\sqrt[n]{\\dfrac{a}{b}} = \\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ ($b > 0$)\n3. **Hatvány gyöke:** $\\sqrt[n]{a^k} = (\\sqrt[n]{a})^k$\n4. **Gyök gyöke:** $\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m \\cdot n]{a}$\n5. **Gyökkitevő bővítése / egyszerűsítése:** $\\sqrt[n \\cdot k]{a^{m \\cdot k}} = \\sqrt[n]{a^m}$',
  },
  {
    type: 'figure',
    figure: <RootIdentitiesOverviewFigure />,
    caption: 'A négy legfontosabb azonosság és a leggyakoribb érettségi hiba: összeget és különbséget TILOS tagonként gyök alá/ki bontani.',
  },
  {
    type: 'rule',
    title: 'Összevonás csak egynemű gyököknél!',
    body: 'Gyökös tagokat akkor és csak akkor vonhatsz össze, ha a **gyökkitevőjük** és a **gyökjel alatti számuk is azonos** (egynemű gyökök):\n$$p\\sqrt[n]{a} + q\\sqrt[n]{a} = (p + q)\\sqrt[n]{a}.$$\nPéldául $5\\sqrt{3} - 2\\sqrt{3} = 3\\sqrt{3}$, de $\\sqrt{2} + \\sqrt{3}$ nem vonható össze tovább.',
  },

  // ── 5. szakasz: Kiemelés és bevitel ──────────────────────────
  { type: 'section', title: 'Kiemelés és bevitel a gyökjel alól' },
  {
    type: 'text',
    body: 'A szorzat gyökének azonosságát két irányban használjuk: **kiemeléskor** a gyökjel alatti számot szétbontjuk egy teljes négyzet (vagy $n$-edik hatvány) és egy maradék szorzatára; **bevitelkor** pedig a gyök előtti tényezőt emeljük az $n$-edik hatványra és visszük be a gyökjel alá.',
  },
  {
    type: 'rule',
    title: 'Kiemelés és bevitel szabálya',
    body: '- **Kiemelés** ($a \\ge 0, b \\ge 0$): $\\sqrt[n]{a^n \\cdot b} = a\\sqrt[n]{b}$.\n  *Példa:* $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$, $\\sqrt[3]{54} = \\sqrt[3]{27 \\cdot 2} = 3\\sqrt[3]{2}$.\n- **Bevitel** ($a \\ge 0, b \\ge 0$): $a\\sqrt[n]{b} = \\sqrt[n]{a^n \\cdot b}$.\n  *Példa:* $3\\sqrt{5} = \\sqrt{3^2 \\cdot 5} = \\sqrt{45}$.\n- **Negatív tényező bevitele páros gyök alá:** a mínuszjel **mindig a gyökjel előtt marad**! Ha $a < 0$, akkor $a\\sqrt{b} = -\\sqrt{a^2 b}$.\n  *Példa:* $-2\\sqrt{3} = -\\sqrt{4 \\cdot 3} = -\\sqrt{12}$.',
  },
  {
    type: 'figure',
    figure: <FactorMoveFlowFigure />,
    caption: 'A kiemelés egyszerűsítésre és összevonásra való, a bevitel pedig összehasonlításra és egyetlen gyök alá írásra.',
  },
  {
    type: 'tip',
    title: 'Keresd a legnagyobb négyzetszám-osztót!',
    body: 'Kiemelésnél a leggyorsabb, ha végignézed a négyzetszámokat ($4, 9, 16, 25, 36, 49, 64, 81, 100\\dots$): a $\\sqrt{72}$-nél a $36$ a legnagyobb négyzetszám-osztó ($72 = 36 \\cdot 2$), így egy lépésben megkapod a $6\\sqrt{2}$-t. Ha csak a $4$-et veszed észre ($2\\sqrt{18}$), ismételd meg a kiemelést ($2 \\cdot 3\\sqrt{2} = 6\\sqrt{2}$).',
  },

  // ── 2. gyors önellenőrzés ────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $\\sqrt{50} - \\sqrt{18} + \\sqrt{8}$ egyszerűsített értéke?',
        options: ['$4\\sqrt{2}$', '$\\sqrt{40}$', '$6\\sqrt{2}$'],
        correct: 0,
        feedback: 'Kiemeléssel: $\\sqrt{50}=5\\sqrt{2}$, $\\sqrt{18}=3\\sqrt{2}$, $\\sqrt{8}=2\\sqrt{2}$. Összevonva: $(5 - 3 + 2)\\sqrt{2} = 4\\sqrt{2}$.',
      },
      {
        question: 'Hogyan írható be a $-3$ tényező a gyökjel alá a $-3\\sqrt{2}$ kifejezésben?',
        options: ['$\\sqrt{18}$', '$-\\sqrt{18}$', '$\\sqrt{-18}$'],
        correct: 1,
        feedback: 'A mínuszjel kívül marad, a pozitív $3$-at visszük be négyzetre emelve: $-3\\sqrt{2} = -\\sqrt{9 \\cdot 2} = -\\sqrt{18}$.',
      },
      {
        question: 'Mennyi $\\sqrt[3]{-27} + \\sqrt[4]{16}$ értéke?',
        options: ['$-1$', '$5$', 'nem értelmezett'],
        correct: 0,
        feedback: '$\\sqrt[3]{-27} = -3$ (páratlan gyökkitevő, negatív alap megengedett) és $\\sqrt[4]{16} = 2$, összegük $-3 + 2 = -1$.',
      },
    ],
  },

  // ── 6. szakasz: Nevező gyöktelenítése (alap) ─────────────────
  { type: 'section', title: 'A nevező gyöktelenítése alapvető esetekben' },
  {
    type: 'text',
    body: 'A nevező **gyöktelenítése** (racionalizálása) azt jelenti, hogy egy tört számlálóját és nevezőjét ugyanazzal a nem nulla kifejezéssel megszorozva eltüntetjük a gyökjelet a nevezőből. Ettől a tört értéke nem változik, de könnyebb összeadni, becsülni vagy tovább egyszerűsíteni.',
  },
  {
    type: 'rule',
    title: 'Egytagú gyökös nevező gyöktelenítése',
    body: '- **Négyzetgyök a nevezőben** ($a > 0$): bővíts $\\sqrt{a}$-val!\n$$\\frac{c}{\\sqrt{a}} = \\frac{c \\cdot \\sqrt{a}}{\\sqrt{a} \\cdot \\sqrt{a}} = \\frac{c\\sqrt{a}}{a}.$$\n- **$n$-edik gyök a nevezőben** ($a > 0$, $1 \\le k < n$): bővíts $\\sqrt[n]{a^{n-k}}$-val, hogy a nevezőben $\\sqrt[n]{a^n} = a$ legyen!\n$$\\frac{c}{\\sqrt[n]{a^k}} = \\frac{c\\sqrt[n]{a^{n-k}}}{a}.$$\n*Példa:* $\\dfrac{5}{\\sqrt[3]{2}} = \\dfrac{5\\sqrt[3]{2^2}}{\\sqrt[3]{2} \\cdot \\sqrt[3]{2^2}} = \\dfrac{5\\sqrt[3]{4}}{2}$.',
  },
  {
    type: 'figure',
    figure: <RationalizationSchemaFigure />,
    caption: 'Bal oldalon a középszintű egytagú gyöktelenítés, jobb oldalon az emelt szintű konjugáltas módszer sémája.',
  },
  {
    type: 'tip',
    title: 'Előbb emelj ki a nevezőből, utána gyökteleníts!',
    body: 'A $\\dfrac{6}{\\sqrt{12}}$ törtet nem érdemes $\\sqrt{12}$-vel bővíteni. Ha előbb kiemelsz: $\\sqrt{12} = 2\\sqrt{3}$, majd egyszerűsítesz $2$-vel ($\\dfrac{3}{\\sqrt{3}}$), végül $\\sqrt{3}$-mal bővítesz, egyből $\\sqrt{3}$-at kapsz, felesleges nagy számok nélkül.',
  },

  // ── 7. szakasz: Összehasonlítás ──────────────────────────────
  { type: 'section', title: 'Gyökös számok összehasonlítása és közös gyökkitevő' },
  {
    type: 'text',
    body: 'Két pozitív szám közül az a nagyobb, amelyiknek az $n$-edik hatványa (vagy ugyanazon $n$-edik gyök alatti száma) nagyobb. Ha a gyökkitevők különbözőek, **közös gyökkitevőre** hozzuk őket a gyökkitevők legkisebb közös többszörösével.',
  },
  {
    type: 'rule',
    title: 'Összehasonlítás közös gyökkitevővel',
    body: 'Pozitív $a, b > 0$ számokra és $n \\ge 2$ egészre:\n$$a < b \\iff \\sqrt[n]{a} < \\sqrt[n]{b}.$$\nKülönböző gyökkitevők esetén használd a $\\sqrt[n]{a} = \\sqrt[n \\cdot k]{a^k}$ bővítést, ahol $n \\cdot k$ a gyökkitevők legkisebb közös többszöröse.',
  },
  {
    type: 'figure',
    figure: <CompareRootsFigure />,
    caption: 'A $\\sqrt{3}$ és a $\\sqrt[3]{5}$ összehasonlítása közös 6. gyökkitevővel: $\\sqrt[6]{27} > \\sqrt[6]{25}$.',
  },
  {
    type: 'tip',
    title: 'Negatív gyökös számoknál fordul a reláció!',
    body: 'Két negatív szám közül az a nagyobb, amelyiknek az abszolút értéke **kisebb**. Mivel $2\\sqrt{3} = \\sqrt{12} < \\sqrt{18} = 3\\sqrt{2}$, ezért $-2\\sqrt{3} > -3\\sqrt{2}$.',
  },

  // ── 3. gyors önellenőrzés ────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $\\dfrac{10}{\\sqrt{5}}$ tört gyöktelenített alakja?',
        options: ['$2\\sqrt{5}$', '$5\\sqrt{2}$', '$\\dfrac{\\sqrt{5}}{2}$'],
        correct: 0,
        feedback: '$\\dfrac{10}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}$.',
      },
      {
        question: 'Melyik a nagyobb: $\\sqrt[3]{4}$ vagy $\\sqrt{2}$?',
        options: ['$\\sqrt[3]{4}$', '$\\sqrt{2}$', 'egyenlők'],
        correct: 0,
        feedback: 'Közös 6. gyökkitevőre hozva: $\\sqrt[3]{4} = \\sqrt[6]{4^2} = \\sqrt[6]{16}$ és $\\sqrt{2} = \\sqrt[6]{2^3} = \\sqrt[6]{8}$. Mivel $16 > 8$, ezért $\\sqrt[3]{4} > \\sqrt{2}$.',
      },
      {
        question: 'Mivel kell bővíteni a $\\dfrac{1}{\\sqrt[3]{9}}$ törtet a nevező gyöktelenítéséhez?',
        options: ['$\\sqrt[3]{9}$', '$\\sqrt[3]{3}$', '$\\sqrt{3}$'],
        correct: 1,
        feedback: '$\\sqrt[3]{9} = \\sqrt[3]{3^2}$, tehát már csak egy $\\sqrt[3]{3}$ tényező hiányzik a teljes köbhöz: $\\sqrt[3]{3^2} \\cdot \\sqrt[3]{3} = \\sqrt[3]{3^3} = 3$.',
      },
    ],
  },

  // ── 8. szakasz (EMELT): Gyöktelenítés konjugálttal ───────────
  { type: 'section', levels: EMELT, title: 'Gyöktelenítés konjugálttal: négyzet- és köbgyökös nevező' },
  {
    type: 'text',
    levels: EMELT,
    body: 'Ha a nevezőben két tag összege vagy különbsége szerepel négyzetgyökkel (pl. $\\sqrt{a} - \\sqrt{b}$ vagy $c + \\sqrt{a}$), akkor az $(x - y)(x + y) = x^2 - y^2$ nevezetes azonosság segítségével tüntetjük el a gyököket. A párjának az ellentett középső előjelű kifejezést nevezzük (**konjugált**).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Konjugáltas gyöktelenítés (négyzet- és köbgyök)',
    body: '- **Négyzetgyökös kéttagú nevező** ($a, b \\ge 0$, $a \\ne b$):\n$$\\frac{1}{\\sqrt{a} - \\sqrt{b}} = \\frac{\\sqrt{a} + \\sqrt{b}}{a - b}, \\qquad \\frac{1}{\\sqrt{a} + \\sqrt{b}} = \\frac{\\sqrt{a} - \\sqrt{b}}{a - b}.$$\n- **Köbgyökös kéttagú nevező** ($x^3 \\pm y^3 = (x \\pm y)(x^2 \\mp xy + y^2)$ alapján):\n$$\\frac{1}{\\sqrt[3]{a} - \\sqrt[3]{b}} = \\frac{\\sqrt[3]{a^2} + \\sqrt[3]{ab} + \\sqrt[3]{b^2}}{a - b}, \\qquad \\frac{1}{\\sqrt[3]{a} + \\sqrt[3]{b}} = \\frac{\\sqrt[3]{a^2} - \\sqrt[3]{ab} + \\sqrt[3]{b^2}}{a + b}.$$',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Háromtagú négyzetgyökös nevező (pl. √2 + √3 − √5)',
    body: 'Háromtagú nevezőnél csoportosíts kettőt egybe: $((\\sqrt{2} + \\sqrt{3}) - \\sqrt{5})$, és szorozz a $((\\sqrt{2} + \\sqrt{3}) + \\sqrt{5})$ konjugálttal! Az első lépésben a nevező $(\\sqrt{2} + \\sqrt{3})^2 - 5 = 2 + 2\\sqrt{6} + 3 - 5 = 2\\sqrt{6}$ lesz — már csak egytagú gyök marad, amit $\\sqrt{6}$-tal eltüntethetsz.',
  },

  // ── 9. szakasz (EMELT): Azonosságok bizonyítása ──────────────
  { type: 'section', levels: EMELT, title: 'A gyökvonás azonosságainak bizonyítása' },
  {
    type: 'text',
    levels: EMELT,
    body: 'Az emelt szintű érettségin (főleg szóbelin és II. részben) gyakran kérik a gyökazonosságok bizonyítását. A bizonyítások közös receptje minden esetben ugyanaz: **az $n$-edik gyök definíciójának két feltételét** (nemnegativitás + $n$-edik hatvány egyenlősége) ellenőrizzük.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Bizonyítási séma a szorzat gyökére és a gyök gyökére',
    body: '**Állítás 1:** Ha $a \\ge 0, b \\ge 0$ és $n \\ge 2$ egész, akkor $\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b}$.\n*Bizonyítás:* Legyen $x = \\sqrt[n]{a}$ és $y = \\sqrt[n]{b}$. Definíció szerint $x \\ge 0$, $y \\ge 0$, továbbá $x^n = a$ és $y^n = b$.\n1. Nemnegativitás: $x \\cdot y \\ge 0$.\n2. $n$-edik hatvány: a szorzat hatványozása miatt $(x \\cdot y)^n = x^n \\cdot y^n = a \\cdot b$.\nMivel $a \\cdot b \\ge 0$-nak egyetlen nemnegatív $n$-edik gyöke van, $x \\cdot y = \\sqrt[n]{a \\cdot b}$. $\\blacksquare$\n\n**Állítás 2:** Ha $a \\ge 0$ és $m, n \\ge 2$ egészek, akkor $\\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m \\cdot n]{a}$.\n*Bizonyítás:* Legyen $z = \\sqrt[m]{\\sqrt[n]{a}}$. Ekkor $z \\ge 0$, és $z^m = \\sqrt[n]{a}$, majd mindkét oldalt $n$-edik hatványra emelve $(z^m)^n = z^{m \\cdot n} = a$. Definíció szerint tehát $z = \\sqrt[m \\cdot n]{a}$. $\\blacksquare$',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Miért kötelező kiírni a nemnegativitást?',
    body: 'A bizonyításnál a „$z^n = a$” önmagában **nem elég** páros $n$-re, mert $(-z)^n = a$ is teljesül! A javítási útmutató külön pontot szokott adni arra, hogy megindokold: mindkét oldal nemnegatív, ezért az egyértelműség miatt egyenlők.',
  },

  // ── 10. szakasz (EMELT): Egymásba ágyazott gyökök ────────────
  { type: 'section', levels: EMELT, title: 'Egymásba ágyazott gyökök és összetett kifejezések' },
  {
    type: 'text',
    levels: EMELT,
    body: 'Az olyan kifejezések, mint $\\sqrt{7 + 2\\sqrt{10}}$ vagy $\\sqrt{11 - 6\\sqrt{2}}$, gyakran felírhatók egy két-tagú gyökös összeg vagy különbség négyzetének gyökeként. A kulcs a teljes négyzet felismerése: $(\\sqrt{x} \\pm \\sqrt{y})^2 = (x + y) \\pm 2\\sqrt{xy}$.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A √(a ± 2√b) típus egyszerűsítése',
    body: 'Ha találunk olyan $x \\ge y > 0$ számokat, amelyekre $x + y = a$ és $x \\cdot y = b$, akkor:\n$$\\sqrt{a + 2\\sqrt{b}} = \\sqrt{x} + \\sqrt{y}, \\qquad \\sqrt{a - 2\\sqrt{b}} = |\\sqrt{x} - \\sqrt{y}| = \\sqrt{x} - \\sqrt{y}.$$\nHa a belső gyök előtt nem $2$-es áll, alakítsd át: pl. $6\\sqrt{2} = 2 \\cdot 3\\sqrt{2} = 2\\sqrt{18}$, így $a = 11$, $b = 18 \\implies x = 9, y = 2$, tehát $\\sqrt{11 - 6\\sqrt{2}} = \\sqrt{9} - \\sqrt{2} = 3 - \\sqrt{2}$.',
  },
  {
    type: 'figure',
    figure: <NestedRadicalFigure />,
    caption: 'A belső gyök előtti $2$-es szorzó teszi lehetővé az $x + y = a$, $xy = b$ rendszer közvetlen leolvasását.',
  },

  // ── 11. szakasz (EMELT): Paraméteres egyszerűsítések ─────────
  { type: 'section', levels: EMELT, title: 'Paraméteres és abszolútértékes gyökös egyszerűsítések' },
  {
    type: 'text',
    levels: EMELT,
    body: 'Emelt szinten gyakori feladat, hogy egy betűs kifejezésben a gyökjel alatt teljes négyzet rejtőzik, például $\\sqrt{x^2 - 6x + 9} = \\sqrt{(x - 3)^2} = |x - 3|$. Az abszolútérték felbontásához meg kell vizsgálni az $x$ megadott tartományát (vagy esetszétválasztást kell végezni a gyökök/zérushelyek mentén).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres gyökös kifejezés egyszerűsítésének 3 lépése',
    body: '1. **Értelmezési tartomány:** írd fel a feltételeket (páros gyök alatt $\\ge 0$, nevező $\\ne 0$).\n2. **Teljes négyzet + abszolútérték:** minden $\\sqrt{A^2}$-et írj át $|A|$-ra, SOHA ne hagyd el az abszolútérték-jelet!\n3. **Esetszétválasztás:** a zérushelyek által kijelölt intervallumokon határozd meg az egyes kifejezések előjelét, és bontsd fel az abszolútértékeket.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Próbabehelyettesítés az ellenőrzéshez',
    body: 'Ha paraméteres gyökös kifejezést egyszerűsítettél egy adott intervallumon (pl. $1 < x < 3$), válassz egy kényelmes számot az intervallumból (pl. $x = 2$), és helyettesítsd be az eredeti és az egyszerűsített alakba is! Ha az értékek megegyeznek (főleg előjelben), jó úton jársz.',
  },

  // ── 4. gyors önellenőrzés (EMELT) ────────────────────────────
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi a $\\dfrac{4}{\\sqrt{7} - \\sqrt{3}}$ tört gyöktelenített alakja?',
        options: ['$\\sqrt{7} + \\sqrt{3}$', '$\\sqrt{7} - \\sqrt{3}$', '$4(\\sqrt{7} + \\sqrt{3})$'],
        correct: 0,
        feedback: 'Bővítsünk a $(\\sqrt{7} + \\sqrt{3})$ konjugálttal: $\\dfrac{4(\\sqrt{7} + \\sqrt{3})}{7 - 3} = \\dfrac{4(\\sqrt{7} + \\sqrt{3})}{4} = \\sqrt{7} + \\sqrt{3}$.',
      },
      {
        question: 'Mennyi $\\sqrt{8 - 2\\sqrt{15}}$ egyszerűsített értéke?',
        options: ['$\\sqrt{5} - \\sqrt{3}$', '$\\sqrt{3} - \\sqrt{5}$', '$\\sqrt{5} + \\sqrt{3}$'],
        correct: 0,
        feedback: '$5 + 3 = 8$ és $5 \\cdot 3 = 15$, tehát $\\sqrt{(\\sqrt{5} - \\sqrt{3})^2} = |\\sqrt{5} - \\sqrt{3}| = \\sqrt{5} - \\sqrt{3}$ (mivel $\\sqrt{5} > \\sqrt{3}$).',
      },
      {
        question: 'Mit kapunk a $\\sqrt{x^2 - 4x + 4} + \\sqrt{x^2 + 2x + 1}$ kifejezésből, ha $-1 < x < 2$?',
        options: ['$3$', '$2x - 1$', '$1 - 2x$'],
        correct: 0,
        feedback: '$|x - 2| + |x + 1|$. Ha $-1 < x < 2$, akkor $x - 2 < 0$ és $x + 1 > 0$, tehát $(2 - x) + (x + 1) = 3$.',
      },
      {
        question: 'Mivel kell bővíteni a $\\dfrac{1}{\\sqrt[3]{2} - 1}$ törtet a nevező gyöktelenítéséhez?',
        options: ['$\\sqrt[3]{2} + 1$', '$\\sqrt[3]{4} + \\sqrt[3]{2} + 1$', '$\\sqrt[3]{4} - \\sqrt[3]{2} + 1$'],
        correct: 1,
        feedback: 'Az $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ azonosság miatt $a = \\sqrt[3]{2}$, $b = 1$ választással a hiányzó tényező $\\sqrt[3]{4} + \\sqrt[3]{2} + 1$, a nevező pedig $2 - 1 = 1$ lesz.',
      },
    ],
  },

  // ── Összefoglaló (közös + emelt) ─────────────────────────────
  {
    type: 'summary',
    items: [
      '**Négyzetgyök ($a \\ge 0$):** $\\sqrt{a} \\ge 0$ és $(\\sqrt{a})^2 = a$; minden valós $a$-ra $\\sqrt{a^2} = |a|$.',
      '**Páros vs. páratlan gyök:** páros kitevőnél $a \\ge 0$ és $\\sqrt[2k]{a} \\ge 0$; páratlan kitevőnél minden $a \\in \\mathbb{R}$ megengedett és $\\sqrt[2k+1]{-a} = -\\sqrt[2k+1]{a}$.',
      '**Azonosságok ($a, b \\ge 0$):** szorzat, hányados, hatvány és gyök gyöke bontható, **összeg/különbség NEM** ($\\sqrt{a+b} \\ne \\sqrt{a}+\\sqrt{b}$).',
      '**Kiemelés és bevitel:** $\\sqrt[n]{a^n b} = a\\sqrt[n]{b}$ ($a \\ge 0$); negatív tényező bevitelekor a mínuszjel a páros gyök **előtt marad**.',
      '**Gyöktelenítés és összehasonlítás:** $\\frac{c}{\\sqrt{a}} = \\frac{c\\sqrt{a}}{a}$; eltérő gyökkitevőjű pozitív számokat közös gyökkitevővel hasonlítunk össze.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Konjugáltas gyöktelenítés:** $\\frac{1}{\\sqrt{a} \\mp \\sqrt{b}} = \\frac{\\sqrt{a} \\pm \\sqrt{b}}{a - b}$, köbgyöknél pedig az $x^3 \\pm y^3$ azonossággal bővítünk.',
      '**Bizonyítások:** mindig ellenőrizd mindkét definíciós feltételt (nemnegativitás + $n$-edik hatvány egyenlősége).',
      '**Egymásba ágyazott gyök:** $\\sqrt{a \\pm 2\\sqrt{b}} = \\sqrt{x} \\pm \\sqrt{y}$ ($x \\ge y > 0$), ha $x + y = a$ és $xy = b$.',
      '**Paraméteres egyszerűsítés:** $\\sqrt{A^2} = |A|$, majd esetszétválasztás az értelmezési tartományon belül.',
    ],
  },

  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a lépésről lépésre levezetett példákat, a leggyakoribb érettségi hibákat és a pontozott vizsgafeladatokat!',
  },
];
