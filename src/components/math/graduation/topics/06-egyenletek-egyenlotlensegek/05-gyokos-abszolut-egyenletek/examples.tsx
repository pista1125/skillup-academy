import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsDistanceNumberLine,
  AbsGraphicalSolution,
  CaseSplitNumberLine,
  DoubleSquaringSchema,
  ExtraneousRootGraph,
  RadicalEquationFourSteps,
  SqrtSquareAbsBridge,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.5 Négyzetgyökös és abszolútértékes egyenletek – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const gyokosAbszolutEgyenletekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Alap négyzetgyökös egyenlet és ellenőrzés',
    difficulty: 1,
    basedOn: 'Mi a négyzetgyökös egyenlet, és miért kötelező az ellenőrzés?',
    problem: 'Oldja meg a valós számok halmazán a $\\sqrt{2x + 5} = 3$ egyenletet!',
    steps: [
      {
        text: '**1. Kikötés (É.T.):** A gyökjel alatti kifejezés nemnegatív: $2x + 5 \\ge 0 \\iff x \\ge -2{,}5$. A jobb oldal ($3$) pozitív.',
      },
      {
        text: '**2. Négyzetre emelés:** A gyök már izolált, emeljük négyzetre mindkét oldalt: $2x + 5 = 9$.',
      },
      {
        text: '**3. Megoldás:** $2x = 4 \\implies x = 2$. (Teljesíti az $x \\ge -2{,}5$ kikötést.)',
      },
      {
        text: '**4. Kötelező ellenőrzés az eredetiben:** Bal oldal: $\\sqrt{2 \\cdot 2 + 5} = \\sqrt{9} = 3$. Jobb oldal: $3$. Egyenlő, tehát valódi gyök.',
      },
    ],
    answer: '$x = 2$.',
  },
  {
    type: 'example',
    title: 'Gyök izolálása négyzetre emelés előtt',
    difficulty: 1,
    basedOn: 'A négyzetgyökös egyenlet megoldásának 4 lépése',
    problem: 'Oldja meg a valós számok halmazán a $2\\sqrt{3x - 2} - 4 = 6$ egyenletet!',
    figure: <RadicalEquationFourSteps />,
    steps: [
      {
        text: '**1. Kikötés:** $3x - 2 \\ge 0 \\iff x \\ge \\dfrac{2}{3}$.',
      },
      {
        text: '**2. Izolálás:** Adjunk hozzá $4$-et, majd osszunk $2$-vel: $2\\sqrt{3x - 2} = 10 \\implies \\sqrt{3x - 2} = 5$.',
      },
      {
        text: '**3. Négyzetre emelés:** $3x - 2 = 25 \\implies 3x = 27 \\implies x = 9$.',
      },
      {
        text: '**4. Ellenőrzés:** Bal oldal: $2\\sqrt{3 \\cdot 9 - 2} - 4 = 2\\sqrt{25} - 4 = 2 \\cdot 5 - 4 = 6$. Jobb oldal: $6$. Igaz!',
      },
    ],
    answer: '$x = 9$.',
  },
  {
    type: 'example',
    title: 'Hamis gyök kiszűrése visszahelyettesítéssel',
    difficulty: 2,
    basedOn: 'A hamis gyök keletkezése és a g(x) ≥ 0 feltétel',
    problem: 'Oldja meg a valós számok halmazán a $\\sqrt{x + 6} = x$ egyenletet!',
    figure: <ExtraneousRootGraph />,
    steps: [
      {
        text: '**1. Kikötések:** $x + 6 \\ge 0 \\iff x \\ge -6$, valamint a jobb oldal nemnegativitása: $x \\ge 0$. Közös feltétel: $x \\ge 0$.',
      },
      {
        text: '**2. Négyzetre emelés:** $x + 6 = x^2 \\implies x^2 - x - 6 = 0$.',
      },
      {
        text: '**3. Másodfokú egyenlet megoldása:** $(x - 3)(x + 2) = 0 \\implies x_1 = 3$ és $x_2 = -2$.',
      },
      {
        text: '**4. Kötelező ellenőrzés az eredetiben:**\n- $x_1 = 3$: bal oldal $\\sqrt{3 + 6} = \\sqrt{9} = 3$, jobb oldal $3$ ✓ (valódi gyök).\n- $x_2 = -2$: bal oldal $\\sqrt{-2 + 6} = \\sqrt{4} = 2$, jobb oldal $-2 \\ne 2$ ✗ (hamis gyök, elvetjük).',
      },
    ],
    answer: '$x = 3$.',
  },
  {
    type: 'example',
    title: 'Másodfokúra visszavezethető gyökös egyenlet két valódi gyökkel',
    difficulty: 2,
    basedOn: 'Gyökös egyenletek másodfokúra visszavezetése',
    problem: 'Oldja meg a valós számok halmazán a $\\sqrt{5x - 6} = x$ egyenletet!',
    steps: [
      {
        text: '**1. Kikötések:** $5x - 6 \\ge 0 \\iff x \\ge 1{,}2$ és $x \\ge 0$, tehát $x \\ge 1{,}2$.',
      },
      {
        text: '**2. Négyzetre emelés és rendezés:** $5x - 6 = x^2 \\implies x^2 - 5x + 6 = 0$.',
      },
      {
        text: '**3. Gyökök:** $(x - 2)(x - 3) = 0 \\implies x_1 = 2$ és $x_2 = 3$.',
      },
      {
        text: '**4. Ellenőrzés:**\n- $x_1 = 2$: $\\sqrt{5 \\cdot 2 - 6} = \\sqrt{4} = 2 = 2$ ✓.\n- $x_2 = 3$: $\\sqrt{5 \\cdot 3 - 6} = \\sqrt{9} = 3 = 3$ ✓. Mindkét gyök valódi megoldás!',
      },
    ],
    answer: '$x_1 = 2$ és $x_2 = 3$.',
  },
  {
    type: 'example',
    title: 'Távolság-értelmezés: |x − 3| = 5 és |x + 4| = 0',
    difficulty: 1,
    basedOn: 'Az abszolútérték mint távolság: a |x − a| = b típus',
    problem: 'Oldja meg a valós számok halmazán az a) $|x - 3| = 5$ és a b) $|x + 4| = 0$ egyenletet!',
    figure: <AbsDistanceNumberLine />,
    steps: [
      {
        text: '**a) $|x - 3| = 5$:** A $3$-tól pontosan $5$ egység távolságra lévő számokat keressük a számegyenesen: $x_1 = 3 + 5 = 8$ és $x_2 = 3 - 5 = -2$.',
      },
      {
        text: '**Ellenőrzés (a):** $|8 - 3| = |5| = 5$ ✓; $|-2 - 3| = |-5| = 5$ ✓.',
      },
      {
        text: '**b) $|x + 4| = 0$:** Egy szám abszolútértéke pontosan akkor $0$, ha maga a szám $0$: $x + 4 = 0 \\implies x = -4$. Ellenőrzés: $|-4 + 4| = 0$ ✓.',
      },
    ],
    answer: 'a) $x_1 = -2,\\ x_2 = 8$; b) $x = -4$.',
  },
  {
    type: 'example',
    title: 'Lineáris abszolútértékes egyenlet izolálással',
    difficulty: 2,
    basedOn: 'Lineáris abszolútértékes egyenletek: |ax + b| = c',
    problem: 'Oldja meg a valós számok halmazán a $3|2x - 1| - 5 = 10$ egyenletet!',
    steps: [
      {
        text: '**1. Abszolútérték izolálása:** Adjunk hozzá $5$-öt, majd osszunk $3$-mal: $3|2x - 1| = 15 \\implies |2x - 1| = 5$.',
      },
      {
        text: '**2. Szétbontás két esetre ($5 > 0$):**\n- $2x - 1 = 5 \\implies 2x = 6 \\implies x_1 = 3$.\n- $2x - 1 = -5 \\implies 2x = -4 \\implies x_2 = -2$.',
      },
      {
        text: '**3. Ellenőrzés az eredetiben:**\n- $x_1 = 3$: $3|6 - 1| - 5 = 3 \\cdot 5 - 5 = 10$ ✓.\n- $x_2 = -2$: $3|-4 - 1| - 5 = 3 \\cdot 5 - 5 = 10$ ✓.',
      },
    ],
    answer: '$x_1 = -2$ és $x_2 = 3$.',
  },
  {
    type: 'example',
    title: 'Teljes négyzet a gyökjel alatt: √(x² − 6x + 9) = 5',
    difficulty: 2,
    basedOn: 'Összekötő híd: a √(x²) = |x| azonosság',
    problem: 'Oldja meg a valós számok halmazán a $\\sqrt{x^2 - 6x + 9} = 5$ egyenletet!',
    figure: <SqrtSquareAbsBridge />,
    steps: [
      {
        text: '**1. Teljes négyzet felismerése:** $x^2 - 6x + 9 = (x - 3)^2$, így az egyenlet $\\sqrt{(x - 3)^2} = 5$.',
      },
      {
        text: '**2. A $\\sqrt{A^2} = |A|$ azonosság alkalmazása:** $|x - 3| = 5$.',
      },
      {
        text: '**3. Megoldás:** $x - 3 = 5 \\implies x_1 = 8$, illetve $x - 3 = -5 \\implies x_2 = -2$.',
      },
      {
        text: '**4. Ellenőrzés:**\n- $x_1 = 8$: $\\sqrt{64 - 48 + 9} = \\sqrt{25} = 5$ ✓.\n- $x_2 = -2$: $\\sqrt{4 + 12 + 9} = \\sqrt{25} = 5$ ✓.',
      },
    ],
    answer: '$x_1 = -2$ és $x_2 = 8$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Két négyzetgyök szétválasztása és kétszeri négyzetre emelés',
    difficulty: 3,
    basedOn: 'Két négyzetgyököt tartalmazó egyenletek (kétszeri négyzetre emelés)',
    problem: 'Oldja meg a valós számok halmazán a $\\sqrt{x + 7} - \\sqrt{x - 1} = 2$ egyenletet!',
    figure: <DoubleSquaringSchema />,
    steps: [
      {
        text: '**1. Értelmezési tartomány:** $x + 7 \\ge 0$ ($x \\ge -7$) és $x - 1 \\ge 0$ ($x \\ge 1$), a közös feltétel $x \\ge 1$.',
      },
      {
        text: '**2. Gyökök szétválasztása:** $\\sqrt{x + 7} = 2 + \\sqrt{x - 1}$. (Mindkét oldal pozitív az $x \\ge 1$ tartományon.)',
      },
      {
        text: '**3. Első négyzetre emelés:** $x + 7 = 4 + 4\\sqrt{x - 1} + (x - 1) \\implies x + 7 = x + 3 + 4\\sqrt{x - 1}$.',
      },
      {
        text: '**4. Maradék gyök izolálása és második négyzetre emelés:** $4 = 4\\sqrt{x - 1} \\implies \\sqrt{x - 1} = 1 \\implies x - 1 = 1 \\implies x = 2$.',
      },
      {
        text: '**5. Ellenőrzés az eredetiben:** $\\sqrt{2 + 7} - \\sqrt{2 - 1} = \\sqrt{9} - \\sqrt{1} = 3 - 1 = 2$ ✓.',
      },
    ],
    answer: '$x = 2$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Gyökös egyenlet megoldása t = √x új ismeretlennel',
    difficulty: 2,
    basedOn: 'Új ismeretlen bevezetése gyökös egyenletekben',
    problem: 'Oldja meg a valós számok halmazán a $2x - 5\\sqrt{x} - 3 = 0$ egyenletet!',
    steps: [
      {
        text: '**1. Kikötés és új ismeretlen:** $x \\ge 0$. Legyen $t = \\sqrt{x} \\ge 0$, ekkor $x = t^2$.',
      },
      {
        text: '**2. Másodfokú egyenlet $t$-re:** $2t^2 - 5t - 3 = 0$. Diszkrimináns: $D = 25 - 4 \\cdot 2 \\cdot (-3) = 49$.',
      },
      {
        text: '$t_{1,2} = \\dfrac{5 \\pm 7}{4} \\implies t_1 = 3$, $t_2 = -\\dfrac{1}{2}$.',
      },
      {
        text: '**3. Visszahelyettesítés ($t \\ge 0$):** $t_2 = -\\dfrac{1}{2} < 0$ nem megoldás. $t_1 = 3 \\implies \\sqrt{x} = 3 \\implies x = 9$.',
      },
      {
        text: '**4. Ellenőrzés:** $2 \\cdot 9 - 5\\sqrt{9} - 3 = 18 - 15 - 3 = 0$ ✓.',
      },
    ],
    answer: '$x = 9$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Esetszétválasztás az |x − 2| = 2x − 7 egyenletnél',
    difficulty: 2,
    basedOn: 'Egyszerű abszolútértékes egyenletek esetszétválasztással',
    problem: 'Oldja meg a valós számok halmazán az $|x - 2| = 2x - 7$ egyenletet!',
    figure: <AbsGraphicalSolution />,
    steps: [
      {
        text: '**1. Zérushely:** $x - 2 = 0 \\implies x = 2$. Ez két tartományra bontja a számegyenest.',
      },
      {
        text: '**2. I. eset ($x \\ge 2$):** $|x - 2| = x - 2$, így $x - 2 = 2x - 7 \\implies x = 5$. Mivel $5 \\ge 2$, ez érvényes megoldás!',
      },
      {
        text: '**3. II. eset ($x < 2$):** $|x - 2| = -(x - 2) = 2 - x$, így $2 - x = 2x - 7 \\implies 3x = 9 \\implies x = 3$. Mivel $3 \\not< 2$, ez **nem tartozik a II. eset tartományába**, elvetjük!',
      },
      {
        text: '**4. Ellenőrzés az eredetiben:**\n- $x = 5$: $|5 - 2| = 3$ és $2 \\cdot 5 - 7 = 3$ ✓.\n- ($x = 3$-ra: $|1| = 1 \\ne -1$, valóban hamis.)',
      },
    ],
    answer: '$x = 5$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Két abszolútérték összege 3 tartományban',
    difficulty: 3,
    basedOn: 'Két abszolútérték összege vagy egyenlősége',
    problem: 'Oldja meg a valós számok halmazán az $|x - 1| + |x + 2| = 5$ egyenletet!',
    figure: <CaseSplitNumberLine />,
    steps: [
      {
        text: '**1. Zérushelyek:** $x - 1 = 0 \\implies x = 1$ és $x + 2 = 0 \\implies x = -2$. A 3 tartomány: $x < -2$, $-2 \\le x < 1$, $x \\ge 1$.',
      },
      {
        text: '**2. I. eset ($x < -2$):** Mindkét belső negatív: $-(x - 1) - (x + 2) = 5 \\implies -2x - 1 = 5 \\implies x = -3$. Mivel $-3 < -2$, **elfogadjuk**.',
      },
      {
        text: '**3. II. eset ($-2 \\le x < 1$):** $(x - 1) < 0$, $(x + 2) \\ge 0$: $-(x - 1) + (x + 2) = 5 \\implies 3 = 5$ (ellentmondás, nincs gyök).',
      },
      {
        text: '**4. III. eset ($x \\ge 1$):** Mindkét belső nemnegatív: $(x - 1) + (x + 2) = 5 \\implies 2x + 1 = 5 \\implies x = 2$. Mivel $2 \\ge 1$, **elfogadjuk**.',
      },
      {
        text: '**5. Ellenőrzés:** $x = -3$: $|-4| + |-1| = 5$ ✓; $x = 2$: $|1| + |4| = 5$ ✓.',
      },
    ],
    answer: '$x_1 = -3$ és $x_2 = 2$.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Az ellenőrzés elhagyása: hamis gyök marad a válaszban',
    wrong: '$\\sqrt{x + 2} = x \\implies x + 2 = x^2 \\implies x^2 - x - 2 = 0 \\implies x_1 = 2,\\ x_2 = -1$. Megoldás: $\\{-1;\\ 2\\}$.',
    why: 'A négyzetre emelés nem ekvivalens átalakítás: az $x = -1$ behelyettesítésekor $\\sqrt{-1 + 2} = \\sqrt{1} = 1$, míg a jobb oldal $-1$, vagyis $1 \\ne -1$.',
    right: 'Mindkét gyökjelöltet visszahelyettesítjük az eredeti egyenletbe: $x_1 = 2$ esetén $\\sqrt{4} = 2$ ✓, $x_2 = -1$ esetén $\\sqrt{1} = 1 \\ne -1$ ✗. A valódi megoldás csak $x = 2$.',
  },
  {
    type: 'mistake',
    title: 'Negatív jobb oldal négyzetre emelése: √A = −3',
    wrong: '$\\sqrt{x + 5} = -3 \\implies x + 5 = (-3)^2 = 9 \\implies x = 4$.',
    why: 'A valós négyzetgyök értéke definíció szerint nemnegatív ($\\sqrt{x + 5} \\ge 0$), tehát soha nem lehet egyenlő $-3$-mal. A kapott $x = 4$ hamis gyök ($\\sqrt{9} = 3 \\ne -3$).',
    right: 'Mivel $-3 < 0$, négyzetre emelés nélkül azonnal leírjuk: az egyenletnek nincs valós megoldása ($M = \\emptyset$).',
  },
  {
    type: 'mistake',
    title: 'Kétszeres szorzat elfelejtése: (√x + 1)² = x + 1',
    wrong: '$\\sqrt{x} + 1 = 4 \\implies (\\sqrt{x} + 1)^2 = 16 \\implies x + 1 = 16 \\implies x = 15$.',
    why: 'Az $(a + b)^2 = a^2 + 2ab + b^2$ azonosságból kimaradt a $+2\\sqrt{x}$ kétszeres szorzat! Emellett fölöslegesen bonyolult, mert a gyök nem volt izolálva.',
    right: 'Előbb izoláljuk a gyököt: $\\sqrt{x} = 3$, majd négyzetre emelünk: $x = 9$. Ellenőrzés: $\\sqrt{9} + 1 = 3 + 1 = 4$ ✓.',
  },
  {
    type: 'mistake',
    title: 'Negatív jobb oldalú abszolútérték felbontása: |x − 2| = −4',
    wrong: '$|x - 2| = -4 \\implies x - 2 = -4$ vagy $x - 2 = 4 \\implies x_1 = -2,\\ x_2 = 6$.',
    why: 'Az abszolútérték távolságot jelent, ezért mindig $\\ge 0$. Egyetlen valós számra sem lehet $|x - 2|$ egyenlő $-4$-gyel.',
    right: 'Mivel $-4 < 0$, az egyenletnek nincs valós megoldása ($M = \\emptyset$).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Tartományon kívüli gyök elfogadása esetszétválasztásnál',
    wrong: '$|x - 2| = 2x - 7$-nél a II. esetben ($x < 2$): $-(x - 2) = 2x - 7 \\implies 3x = 9 \\implies x = 3$. Tehát $x = 3$ is megoldás.',
    why: 'A II. eset feltevése az volt, hogy $x < 2$. A kapott $x = 3$ megsérti ezt a feltételt ($3 \\ge 2$), ezért ebben az esetben nem érvényes — visszahelyettesítve $|3 - 2| = 1 \\ne -1$.',
    right: 'Minden esetben össze kell vetni a kapott gyököt a tartomány feltételével: mivel $3 \\not< 2$, a II. eset nem ad megoldást; csak az I. eset ($x = 5$) marad.',
  },

  // ── 4 pontozott érettségi feladat ───────────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Négyzetgyökös egyenlet megoldása',
    points: 4,
    problem: 'Oldja meg a valós számok halmazán a $\\sqrt{3x + 4} = x$ egyenletet!',
    steps: [
      {
        text: '**1. Kikötések:** $3x + 4 \\ge 0 \\iff x \\ge -\\dfrac{4}{3}$, továbbá $x \\ge 0$.',
      },
      {
        text: '**2. Négyzetre emelés és 0-ra rendezés:** $3x + 4 = x^2 \\implies x^2 - 3x - 4 = 0$.',
      },
      {
        text: '**3. Megoldás:** $(x - 4)(x + 1) = 0 \\implies x_1 = 4$, $x_2 = -1$.',
      },
      {
        text: '**4. Ellenőrzés az eredetiben:**\n- $x_1 = 4$: $\\sqrt{3 \\cdot 4 + 4} = \\sqrt{16} = 4$ ✓.\n- $x_2 = -1$: $\\sqrt{3 \\cdot (-1) + 4} = \\sqrt{1} = 1 \\ne -1$ ✗ (hamis gyök).',
      },
    ],
    answer: 'Az egyenlet egyetlen valós megoldása $x = 4$.',
    scoring: [
      'Mindkét oldal négyzetre emelése és a másodfokú egyenlet rendezése ($x^2 - 3x - 4 = 0$): **1 pont**.',
      'A másodfokú egyenlet két gyökének ($4$ és $-1$) meghatározása: **1 pont**.',
      'Visszahelyettesítéses ellenőrzés (vagy az $x \\ge 0$ kikötéssel való összevetés): **1 pont**.',
      'A hamis gyök ($-1$) elvetése és a végső válasz ($x = 4$) megadása: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Abszolútértékes és gyökös egyenletek',
    points: 12,
    problem: `Oldja meg a valós számok halmazán az alábbi egyenleteket!
a) $|2x - 5| = 9$
b) $\\sqrt{x + 10} - 2 = x - 4$
c) $\\sqrt{x^2 - 12x + 36} = 4$`,
    steps: [
      {
        text: '**a) $|2x - 5| = 9$:** Két eset: $2x - 5 = 9 \\implies 2x = 14 \\implies x_1 = 7$, illetve $2x - 5 = -9 \\implies 2x = -4 \\implies x_2 = -2$. Ellenőrzés: $|14 - 5| = 9$ ✓, $|-4 - 5| = 9$ ✓.',
      },
      {
        text: '**b) Gyök izolálása:** Adjunk hozzá $2$-t mindkét oldalhoz: $\\sqrt{x + 10} = x - 2$. Kikötések: $x + 10 \\ge 0$ és $x - 2 \\ge 0 \\iff x \\ge 2$.',
      },
      {
        text: '**b) Négyzetre emelés:** $x + 10 = (x - 2)^2 = x^2 - 4x + 4 \\implies x^2 - 5x - 6 = 0 \\implies (x - 6)(x + 1) = 0 \\implies x_1 = 6,\\ x_2 = -1$.',
      },
      {
        text: '**b) Ellenőrzés az eredetiben:**\n- $x_1 = 6$: bal oldal $\\sqrt{16} - 2 = 2$, jobb oldal $6 - 4 = 2$ ✓.\n- $x_2 = -1$: bal oldal $\\sqrt{9} - 2 = 1$, jobb oldal $-1 - 4 = -5 \\ne 1$ ✗. Tehát $x = 6$.',
      },
      {
        text: '**c) Teljes négyzet:** $x^2 - 12x + 36 = (x - 6)^2$, így $\\sqrt{(x - 6)^2} = |x - 6| = 4$. Ebből $x - 6 = 4 \\implies x_1 = 10$ vagy $x - 6 = -4 \\implies x_2 = 2$. Mindkettő teljesíti az eredeti egyenletet ($\\sqrt{16} = 4$).',
      },
    ],
    answer: 'a) $x_1 = -2,\\ x_2 = 7$; b) $x = 6$; c) $x_1 = 2,\\ x_2 = 10$.',
    scoring: [
      'a) A két lineáris egyenlet felírása és megoldása ($7$ és $-2$), ellenőrzés: **3 pont**.',
      'b) A gyök izolálása ($\\sqrt{x + 10} = x - 2$): **1 pont**.',
      'b) Helyes négyzetre emelés ($(x - 2)^2 = x^2 - 4x + 4$) és a másodfokú egyenlet rendezése ($x^2 - 5x - 6 = 0$): **2 pont**.',
      'b) A gyökjelöltek ($6$ és $-1$) meghatározása, ellenőrzés és a hamis gyök ($-1$) elvetése: **3 pont**.',
      'c) A teljes négyzet felismerése, $\\sqrt{(x - 6)^2} = |x - 6| = 4$ felírása és mindkét gyök ($2$ és $10$) megadása: **3 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Két gyökös és új ismeretlenes egyenlet',
    points: 14,
    problem: `Oldja meg a valós számok halmazán az alábbi egyenleteket!
a) $\\sqrt{2x + 3} - \\sqrt{x - 2} = 2$
b) $x^2 - 4x + \\sqrt{x^2 - 4x + 11} = 9$`,
    steps: [
      {
        text: '**a) Értelmezési tartomány és szétválasztás:** $2x + 3 \\ge 0$ és $x - 2 \\ge 0 \\implies x \\ge 2$. Szétválasztva: $\\sqrt{2x + 3} = 2 + \\sqrt{x - 2}$.',
      },
      {
        text: '**a) Első négyzetre emelés:** $2x + 3 = 4 + 4\\sqrt{x - 2} + x - 2 \\implies x + 1 = 4\\sqrt{x - 2}$.',
      },
      {
        text: '**a) Második négyzetre emelés:** $(x + 1)^2 = 16(x - 2) \\implies x^2 + 2x + 1 = 16x - 32 \\implies x^2 - 14x + 33 = 0 \\implies (x - 3)(x - 11) = 0$.',
      },
      {
        text: '**a) Ellenőrzés az eredetiben:**\n- $x_1 = 3$: $\\sqrt{9} - \\sqrt{1} = 3 - 1 = 2$ ✓.\n- $x_2 = 11$: $\\sqrt{25} - \\sqrt{9} = 5 - 3 = 2$ ✓. Mindkettő valódi megoldás!',
      },
      {
        text: '**b) Új ismeretlen:** Legyen $t = \\sqrt{x^2 - 4x + 11} \\ge 0$. Ekkor $x^2 - 4x + 11 = t^2 \\implies x^2 - 4x = t^2 - 11$.',
      },
      {
        text: '**b) Másodfokú egyenlet $t$-re:** $(t^2 - 11) + t = 9 \\implies t^2 + t - 20 = 0 \\implies (t + 5)(t - 4) = 0 \\implies t_1 = 4$, $t_2 = -5$ (elvetjük, mert $t \\ge 0$).',
      },
      {
        text: '**b) Visszahelyettesítés és ellenőrzés:** $x^2 - 4x + 11 = 16 \\implies x^2 - 4x - 5 = 0 \\implies (x - 5)(x + 1) = 0 \\implies x_1 = 5,\\ x_2 = -1$. Ellenőrzés: mindkettőre $x^2 - 4x = 5$, így $5 + \\sqrt{16} = 9$ ✓.',
      },
    ],
    answer: 'a) $x_1 = 3,\\ x_2 = 11$; b) $x_1 = -1,\\ x_2 = 5$.',
    scoring: [
      'a) Értelmezési tartomány ($x \\ge 2$) és szétválasztás ($\\sqrt{2x + 3} = 2 + \\sqrt{x - 2}$): **2 pont**.',
      'a) Első négyzetre emelés és a maradék gyök izolálása ($x + 1 = 4\\sqrt{x - 2}$): **2 pont**.',
      'a) Második négyzetre emelés, másodfokú egyenlet ($x^2 - 14x + 33 = 0$) és gyökök ($3, 11$): **2 pont**.',
      'a) Mindkét gyök visszahelyettesítéses ellenőrzése: **1 pont**.',
      'b) Új ismeretlen bevezetése ($t = \\sqrt{x^2 - 4x + 11} \\ge 0$) és az egyenlet átírása ($t^2 + t - 20 = 0$): **3 pont**.',
      'b) $t = 4$ kiválasztása és $t = -5$ indokolt elvetése: **2 pont**.',
      'b) Visszahelyettesítés ($x^2 - 4x - 5 = 0$), gyökök ($-1$ és $5$) és ellenőrzés: **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Esetszétválasztás és √(A²) = |A| kapcsolat',
    points: 16,
    problem: `Oldja meg a valós számok halmazán az alábbi egyenleteket!
a) $|x - 3| + |x + 1| = 6$
b) $\\sqrt{x^2 - 4x + 4} = 2x - 7$`,
    steps: [
      {
        text: '**a) Zérushelyek és 3 tartomány:** $x = -1$ és $x = 3$. Tartományok: $x < -1$, $-1 \\le x < 3$, $x \\ge 3$.',
      },
      {
        text: '**a) I. eset ($x < -1$):** $-(x - 3) - (x + 1) = 6 \\implies -2x + 2 = 6 \\implies x = -2$ (teljesíti $x < -1$-et ✓).',
      },
      {
        text: '**a) II. eset ($-1 \\le x < 3$):** $-(x - 3) + (x + 1) = 6 \\implies 4 = 6$ (ellentmondás, nincs megoldás).',
      },
      {
        text: '**a) III. eset ($x \\ge 3$):** $(x - 3) + (x + 1) = 6 \\implies 2x - 2 = 6 \\implies x = 4$ (teljesíti $x \\ge 3$-at ✓). Ellenőrzés: $|-5| + |-1| = 6$ ✓, $|1| + |5| = 6$ ✓.',
      },
      {
        text: '**b) Teljes négyzet átírása:** $\\sqrt{(x - 2)^2} = |x - 2| = 2x - 7$.',
      },
      {
        text: '**b) Esetszétválasztás $x = 2$ szerint:**\n- I. eset ($x \\ge 2$): $x - 2 = 2x - 7 \\implies x = 5$ ($5 \\ge 2$ ✓).\n- II. eset ($x < 2$): $-(x - 2) = 2x - 7 \\implies 3x = 9 \\implies x = 3$ ($3 \\not< 2$ ✗, elvetjük).',
      },
      {
        text: '**b) Ellenőrzés az eredetiben:** $x = 5$ esetén $\\sqrt{25 - 20 + 4} = \\sqrt{9} = 3$ és $2 \\cdot 5 - 7 = 3$ ✓.',
      },
    ],
    answer: 'a) $x_1 = -2,\\ x_2 = 4$; b) $x = 5$.',
    scoring: [
      'a) Zérushelyek ($-1$ és $3$) és a három tartomány felírása: **2 pont**.',
      'a) Az I. eset felírása, megoldása ($x = -2$) és tartomány-ellenőrzése: **2 pont**.',
      'a) A II. eset ellentmondásának ($4 = 6$) kimutatása: **2 pont**.',
      'a) A III. eset felírása, megoldása ($x = 4$), ellenőrzés és összegzés: **2 pont**.',
      'b) A teljes négyzet felismerése és a $\\sqrt{(x - 2)^2} = |x - 2|$ azonosság alkalmazása: **2 pont**.',
      'b) Esetszétválasztás (vagy $2x - 7 \\ge 0$ kikötés) és a két lineáris egyenlet megoldása ($5$ és $3$): **3 pont**.',
      'b) A hamis gyök ($3$) indokolt elvetése és az $x = 5$ ellenőrzése az eredetiben: **3 pont**.',
    ],
  },
];
