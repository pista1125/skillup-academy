import type { ExamType, LessonBlock } from '../../../types';
import {
  CoordPlaneFigure,
  GridDistanceMidpointFigure,
  PointSymmetryFigure,
} from './figures';

// Szintek (a 6.2 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const koordinataRendszerExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a derékszögű koordináta-rendszerben leggyakrabban **pontok koordinátáinak leolvasása**, **negatív és feles koordinátájú pontok elhelyezése**, **tengelyeken lévő pontok felismerése**, valamint a **négy síknegyed** megkülönböztetése szerepel. Figyelj mindig a sorrendre: előbb vízszintesen ($x$), aztán függőlegesen ($y$)!`,
    typicalTasks: [
      'Olvasd le az ábráról az A, B, C, D pontok koordinátáit!',
      'Melyik síknegyedben (vagy melyik tengelyen) található a P(-3; 0) és a Q(2; -4) pont?',
      'Hová jutunk, ha a K(-2; 3) pontból 5-öt jobbra és 4-et lefelé lépünk?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbeli **5. feladatában** visszatérő elem a koordináta-rendszer: egy pont **tükrözése** az $x$-tengelyre, az $y$-tengelyre vagy az origóra, a **síknegyedek előjelszabálya** betűs feltételekkel, két pont **tengelypárhuzamos távolsága**, valamint egy **szakasz felezőpontjának** (vagy hiányzó végpontjának) meghatározása feles koordinátákkal is.`,
    typicalTasks: [
      'Add meg az A(-3; 1) pont x-tengelyre, y-tengelyre és origóra vonatkozó tükörképét!',
      'Számítsd ki az A(-3; 1) és B(3; -2) szakasz felezőpontjának koordinátáit!',
      'Ha F(1; -2) az AB szakasz felezőpontja és A(-3; 4), mik a B pont koordinátái?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Pontok koordinátáinak leolvasása az ábráról',
    difficulty: 1,
    basedOn: 'Pontok ábrázolása, leolvasása és a tengelyek pontjai',
    problem: `Olvasd le az alábbi koordináta-rendszerből az $A$, $B$, $C$ és $D$ pontok koordinátáit!`,
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        halfGrid
        points={[
          { label: 'A', x: 2, y: 3, color: 'purple', dx: 8, dy: -6 },
          { label: 'B', x: -3, y: 1, color: 'indigo', dx: -16, dy: -8 },
          { label: 'C', x: 0, y: -2, color: 'emerald', dx: 8, dy: 5 },
          { label: 'D', x: -1.5, y: -2, color: 'amber', dx: -18, dy: 15 },
        ]}
        maxWidth={410}
        ariaLabel="Koordináta-rendszer négy megjelölt ponttal: A, B, C, D"
      />
    ),
    steps: [
      {
        text: `**$A$ pont:** az origótól $2$ egységet jobbra ($x = 2$) és $3$ egységet felfelé ($y = 3$) van $\\implies \\mathbf{A(2; 3)}$.`,
      },
      {
        text: `**$B$ pont:** $3$ egységet balra ($x = -3$) és $1$ egységet felfelé ($y = 1$) $\\implies \\mathbf{B(-3; 1)}$.`,
      },
      {
        text: `**$C$ pont:** pontosan az $y$-tengelyen van ($x = 0$), és $2$-t lefelé ($y = -2$) $\\implies \\mathbf{C(0; -2)}$.`,
      },
      {
        text: `**$D$ pont:** a $-1$ és $-2$ között félúton ($x = -1{,}5$), és $2$-t lefelé ($y = -2$) $\\implies \\mathbf{D(-1{,}5; -2)}$.`,
      },
    ],
    answer: `A(2; 3), B(-3; 1), C(0; -2), D(-1,5; -2).`,
  },
  {
    type: 'example',
    title: 'Síknegyed és tengelyhelyzet meghatározása',
    difficulty: 1,
    basedOn: 'A négy síknegyed',
    problem: `Állapítsd meg, melyik síknegyedben vagy melyik tengelyen találhatók az alábbi pontok!
a) $P(-5; 2)$
b) $Q(4; -3{,}5)$
c) $R(-6; 0)$`,
    steps: [
      {
        text: `**a) $P(-5; 2)$:** az $x = -5$ negatív (balra), az $y = 2$ pozitív (felfelé), tehát a pont a **II. síknegyedben** fekszik.`,
      },
      {
        text: `**b) $Q(4; -3{,}5)$:** az $x = 4$ pozitív (jobbra), az $y = -3{,}5$ negatív (lefelé), így ez a **IV. síknegyed**.`,
      },
      {
        text: `**c) $R(-6; 0)$:** mivel $y = 0$, a pont nem lép fel vagy le az $x$-tengelyről, tehát az **$x$-tengelyen** van (egyik síknegyedhez sem tartozik!).`,
      },
    ],
    answer: `a) II. síknegyed; b) IV. síknegyed; c) az x-tengelyen.`,
  },
  {
    type: 'example',
    title: 'Pont tükrözése tengelyekre és az origóra',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Tengelyes és középpontos ponttükrözés',
    problem: `Adott a $P(-4; 3)$ pont. Add meg a koordinátáit a $P$ pont:
a) $x$-tengelyre vonatkozó tükörképének ($P_x$),
b) $y$-tengelyre vonatkozó tükörképének ($P_y$),
c) origóra vonatkozó tükörképének ($P_O$)!`,
    figure: (
      <PointSymmetryFigure
        px={-4}
        py={3}
        xMax={5}
        yMax={4}
        mode="all"
        title="A P(-4; 3) pont tükörképei"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a) Tükrözés az $x$-tengelyre:** az $x$ koordináta marad, az $y$ előjelet vált:
$$
P_x(-4; -3)
$$`,
      },
      {
        text: `**b) Tükrözés az $y$-tengelyre:** az $y$ koordináta marad, az $x$ előjelet vált ($-(-4) = +4$):
$$
P_y(4; 3)
$$`,
      },
      {
        text: `**c) Tükrözés az origóra:** **mindkét** koordináta előjelet vált:
$$
P_O(4; -3)
$$`,
      },
    ],
    answer: `a) Px(-4; -3); b) Py(4; 3); c) Po(4; -3).`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Lépkedés a koordináta-rendszerben és síknegyed-váltás',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'A derékszögű koordináta-rendszer részei',
    problem: `A $K(-3; 2)$ pontból elindulva először $7$ egységet lépünk **jobbra**, majd $5$ egységet **lefelé**.
a) Melyik $L$ pontba érkezünk meg?
b) Melyik síknegyedben található az $L$ pont?`,
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={5}
        yMin={-4}
        yMax={3}
        title="Kiindulópont K(-3; 2) és az L célpont"
        points={[
          { label: 'K', x: -3, y: 2, color: 'indigo', showCoords: true, dx: 8, dy: -8 },
          { label: 'L', x: 4, y: -3, color: 'emerald', showCoords: true, dx: -24, dy: -10 },
        ]}
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `A jobbra lépés az $x$ koordinátát növeli:
$$
x_L = -3 + 7 = 4
$$`,
      },
      {
        text: `A lefelé lépés az $y$ koordinátát csökkenti:
$$
y_L = 2 - 5 = -3
$$
Így a célpont $\\mathbf{L(4; -3)}$.`,
      },
      {
        text: `Mivel $x_L = 4 > 0$ (jobbra) és $y_L = -3 < 0$ (lefelé), az $L$ pont a **IV. síknegyedben** helyezkedik el.`,
      },
    ],
    answer: `a) L(4; -3); b) a IV. síknegyedben.`,
  },
  {
    type: 'example',
    title: 'Tengelypárhuzamos távolság és kétpont-felezés',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Pontok távolsága rácson és a szakasz felezőpontja',
    problem: `Adott az $A(-5; 3)$ és a $B(4; 3)$ pont, valamint a $C(-3; 1)$ és a $D(3; -2)$ pont.
a) Hány egység az $A$ és $B$ pont távolsága?
b) Mik a $CD$ szakasz felezőpontjának ($F$) koordinátái?`,
    figure: (
      <GridDistanceMidpointFigure
        ax={-3}
        ay={1}
        bx={3}
        by={-2}
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={2}
        showMidpoint
        title="b) A C(-3; 1) és D(3; -2) szakasz felezőpontja"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** Az $A(-5; 3)$ és $B(4; 3)$ pontok $y$ koordinátája megegyezik ($y = 3$), így a szakasz vízszintes.
A távolság:
$$
d = \\lvert 4 - (-5) \\rvert = 4 + 5 = \\mathbf{9\\text{ egység}}
$$`,
      },
      {
        text: `**b)** Alkalmazzuk a felezőpont képletét $C(-3; 1)$ és $D(3; -2)$ esetén:
$$
x_F = \\frac{-3 + 3}{2} = \\frac{0}{2} = 0, \\qquad y_F = \\frac{1 + (-2)}{2} = \\frac{-1}{2} = -0{,}5
$$
Tehát a felezőpont $\\mathbf{F(0; -0{,}5)}$.`,
      },
    ],
    answer: `a) 9 egység; b) F(0; -0,5).`,
  },
  {
    type: 'example',
    title: 'Pontok a tengelyeken és feles koordináták az állatkert térképén',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Pontok ábrázolása, leolvasása és a tengelyek pontjai',
    problem: `Egy állatkert térképén az origónál áll a főbejárat: $O(0; 0)$. A zsiráfok $Z(-2; 3)$ ponton, a pingvinek pontosan az $x$-tengelyen, a bejárattól $4$ egységre **jobbra** vannak. A játszótér pedig pontosan félúton van az origó és a $(0; -5)$ pont között. Add meg a pingvinek ($P$) és a játszótér ($J$) koordinátáit!`,
    steps: [
      {
        text: `**Pingvinek ($P$):** az $x$-tengelyen minden pont $y$ koordinátája $0$. Mivel $4$ egységre **jobbra** vannak az origótól, $x = +4$, tehát $\\mathbf{P(4; 0)}$.`,
      },
      {
        text: `**Játszótér ($J$):** az origó $(0; 0)$ és a $(0; -5)$ pont is az $y$-tengelyen fekszik ($x = 0$). A $0$ és a $-5$ közötti távolság fele $2{,}5$ egység lefelé, így $\\mathbf{J(0; -2{,}5)}$.`,
      },
    ],
    answer: `Pingvinek: P(4; 0); játszótér: J(0; -2,5).`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Elrejtett kincs nyomában: többirányú útvonal negatív koordinátákkal',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'A négy síknegyed',
    problem: `Egy kincskereső játékban a kiindulási $A$ pont az $y$-tengelyen fekszik, az origótól $3$ egységre **felfelé**. Innen elindulunk:
1. $5{,}5$ egységet **balra**,
2. $6$ egységet **lefelé**,
3. végül $2{,}5$ egységet **jobbra**.
a) Mi az érkezési $B$ pont koordinátája?
b) Melyik síknegyedbe érkeztünk?
c) Hány egységet kellene még lépnünk innen (és merre), hogy a legközelebbi tengelyre érjünk?`,
    steps: [
      {
        text: `**a)** Az origótól $3$ egységre felfelé az $y$-tengelyen az $A(0; 3)$ pont található.
Követjük a vízszintes ($x$) és a függőleges ($y$) elmozdulásokat külön-külön:
- $x_B = 0 - 5{,}5 + 2{,}5 = -3$
- $y_B = 3 - 6 = -3$
Tehát az érkezési pont $\\mathbf{B(-3; -3)}$.`,
      },
      {
        text: `**b)** Mindkét koordináta negatív ($x < 0$ és $y < 0$), ezért a **III. síknegyedben** vagyunk.`,
      },
      {
        text: `**c)** A $B(-3; -3)$ pont az $x$-tengelytől is $3$ egységre van ($3$ egységet felfelé), és az $y$-tengelytől is $3$ egységre van ($3$ egységet jobbra). Így mindkét tengely egyformán **$3$ egység** távolságra van!`,
      },
    ],
    answer: `a) B(-3; -3); b) III. síknegyed; c) 3 egységet (felfelé az x-tengelyhez vagy jobbra az y-tengelyhez).`,
  },
  {
    type: 'example',
    title: 'Visszafelé számolás felezőpontból és tükrözés összekapcsolása',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Pontok távolsága rácson és a szakasz felezőpontja',
    problem: `Az $AB$ szakasz felezőpontja az $F(1; -1)$ pont, egyik végpontja pedig az $A(-3; 4)$ pont.
a) Határozd meg a $B$ végpont koordinátáit!
b) Tükrözd a $B$ pontot az $y$-tengelyre — kapjuk a $B'$ pontot!
c) Hány egység a $B$ és a $B'$ pont távolsága?`,
    steps: [
      {
        text: `**a) A $B$ végpont meghatározása (lépésmódszerrel):**
Az $A(-3; 4)$ pontból az $F(1; -1)$ felezőpontba jutva:
- $\\Delta x = 1 - (-3) = +4$
- $\\Delta y = -1 - 4 = -5$
Lépjünk pontosan ugyanennyit tovább $F$-ből:
$$
x_B = 1 + 4 = 5, \\qquad y_B = -1 - 5 = -6
$$
Ellenőrzés a képlettel: $\\frac{-3 + 5}{2} = 1$ ✓, $\\frac{4 + (-6)}{2} = -1$ ✓. Tehát $\\mathbf{B(5; -6)}$.`,
      },
      {
        text: `**b) Tükrözés az $y$-tengelyre:**
Az $y$ koordináta változatlan marad, az $x$ koordináta előjelet vált:
$$
\\mathbf{B'(-5; -6)}
$$`,
      },
      {
        text: `**c) A $B(5; -6)$ és $B'(-5; -6)$ távolsága:**
Mindkét pont $y$ koordinátája $-6$, így a szakasz vízszintes:
$$
d = \\lvert 5 - (-5) \\rvert = 5 + 5 = \\mathbf{10\\text{ egység}}
$$`,
      },
    ],
    answer: `a) B(5; -6); b) B'(-5; -6); c) 10 egység.`,
  },
  {
    type: 'example',
    title: 'Adott távolságú pontok megkeresése a tengelyeken és rácsvonalakon',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Tengelyes és középpontos ponttükrözés',
    problem: `A $P(a; b)$ pont a **II. síknegyedben** fekszik. Ha a $P$ pontot tükrözzük az $x$-tengelyre, akkor a $Q(-2; -4)$ pontot kapjuk.
a) Mik a $P(a; b)$ pont koordinátái?
b) Mennyi a $P$ és a $Q$ pont távolsága?
c) Melyik pont van ugyanazon a függőleges egyenesen a $P$ ponttal úgy, hogy $P$-vel együtt pontosan az $( -2; 1 )$ pont legyen a felezőpontjuk?`,
    steps: [
      {
        text: `**a)** Mivel az $x$-tengelyre tükrözés oda-vissza ugyanaz (önmaga inverze), $Q(-2; -4)$ tükörképe az $x$-tengelyre éppen $P$:
$$
\\mathbf{P(-2; 4)}
$$
(Ellenőrzés: $x = -2 < 0$, $y = 4 > 0$, valóban a II. síknegyedben van! ✓)`,
      },
      {
        text: `**b)** $P(-2; 4)$ és $Q(-2; -4)$ azonos $x = -2$ egyenesen vannak, ezért távolságuk függőlegesen:
$$
d = \\lvert 4 - (-4) \\rvert = 4 + 4 = \\mathbf{8\\text{ egység}}
$$`,
      },
      {
        text: `**c)** Legyen a keresett pont $R(-2; y_R)$. A $P(-2; 4)$ és $R(-2; y_R)$ felezőpontja $(-2; 1)$, tehát:
$$
\\frac{4 + y_R}{2} = 1 \\implies 4 + y_R = 2 \\implies y_R = -2
$$
Így $\\mathbf{R(-2; -2)}$.`,
      },
    ],
    answer: `a) P(-2; 4); b) 8 egység; c) R(-2; -2).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Összekeveri az (x; 0) és a (0; y) tengelypontokat',
    wrong: `„A $(0; 5)$ pont az $x$-tengelyen van, mert az egyik koordinátája nulla.”`,
    why: `A $(0; 5)$ pontban $x = 0$ (nem lépünk jobbra vagy balra) és $y = 5$ (felfelé lépünk $5$-öt az $y$-tengelyen)! Pontosan azon a tengelyen van a pont, amelyiknek a koordinátája **nem nulla** (vagyis az $y$-tengelyen, ahol $x = 0$).`,
    right: `$(0; 5)$ az **$y$-tengelyen**, míg $(5; 0)$ az **$x$-tengelyen** fekszik.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Különböző előjelű koordináták távolságánál kivonja a két szám nagyságát',
    wrong: `„Az $A(-3; 2)$ és a $B(5; 2)$ pontok távolsága $5 - 3 = 2\\text{ egység}$.”`,
    why: `Az $A$ pont a $0$-tól **balra** $3$ egységre, a $B$ pont pedig a $0$-tól **jobbra** $5$ egységre van! A két pont között az origón keresztül $3 + 5 = 8$ egységnyi út vezet, nem $5 - 3$.`,
    right: `$d = \\lvert 5 - (-3) \\rvert = 5 + 3 = 8\\text{ egység}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors előjel-ellenőrzés a síknegyedekkel',
    body: `Ha kiszámoltál egy pontot, mindig nézd meg fejben, melyik síknegyedben kell lennie! Például ha egy feladat szerint a pont az origótól balra és alatta van, akkor **mindkét** koordinátának negatívnak kell lennie (III. síknegyed) — ha pozitív jött ki, biztosan előjelhiba csúszott a számolásba.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Pontok leolvasása, feles koordináta és lépegetés (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Az alábbi koordináta-rendszerben megadtuk az $A$, $B$ és $C$ pontot.
a) Írd le az $A$, $B$ és $C$ pontok koordinátáit!
b) Melyik síknegyedben található a $B$ pont, és melyik tengelyen fekszik a $C$ pont?
c) Az $A$ pontból indulva $4$ egységet jobbra és $3{,}5$ egységet lefelé lépünk, így a $D$ pontba jutunk. Add meg a $D$ pont koordinátáit!`,
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        halfGrid
        points={[
          { label: 'A', x: -2, y: 2, color: 'purple', dx: -16, dy: -8 },
          { label: 'B', x: 3, y: -1.5, color: 'emerald', dx: 8, dy: 4 },
          { label: 'C', x: 0, y: 2, color: 'indigo', dx: 8, dy: -6 },
        ]}
        maxWidth={400}
        ariaLabel="Felvételi gyakorló ábra az A, B és C pontokkal"
      />
    ),
    steps: [
      {
        text: `**a)** Az ábráról leolvasva:
- $\\mathbf{A(-2; 2)}$
- $\\mathbf{B(3; -1{,}5)}$
- $\\mathbf{C(0; 2)}$`,
      },
      {
        text: `**b)** A $B(3; -1{,}5)$ pontban $x > 0$ és $y < 0$, így a **IV. síknegyedben** van.
A $C(0; 2)$ pont első koordinátája $0$, ezért az **$y$-tengelyen** fekszik.`,
      },
      {
        text: `**c)** Az $A(-2; 2)$ pontból $4$-et jobbra és $3{,}5$-öt lefelé lépve:
- $x_D = -2 + 4 = 2$
- $y_D = 2 - 3{,}5 = -1{,}5$
Tehát $\\mathbf{D(2; -1{,}5)}$.`,
      },
    ],
    answer: `a) A(-2; 2), B(3; -1,5), C(0; 2); b) B a IV. síknegyedben, C az y-tengelyen; c) D(2; -1,5).`,
    scoring: [
      `a) 2 pont: 2 pont mindhárom helyes koordinátapárért (1–2 helyes pont esetén 1 pont).`,
      `b) 2 pont: 1 pont a IV. síknegyedért, 1 pont az y-tengelyért.`,
      `c) 1 pont: a pontos D(2; -1,5) koordinátapárért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Tükrözések, távolság és szakasz felezőpontja (8. osztály)',
    points: 5,
    levels: NYOLCADIK,
    problem: `Az ábrán látható koordináta-rendszerben megadtuk az $A(-3; 1)$, a $B(3; -2)$ és a $C(1; 4)$ pontot.
a) Add meg az $A$ pont $x$-tengelyre vonatkozó tükörképének ($A'$) koordinátáit!
b) Add meg a $C$ pont origóra vonatkozó tükörképének ($C'$) koordinátáit!
c) Hány egység a $C$ és a $C'$ pont közötti függőleges koordináta-különbség, illetve mekkora az $A$ és $A'$ pont távolsága?
d) Add meg az $AB$ szakasz felezőpontjának ($F$) koordinátáit!`,
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={5}
        points={[
          { label: 'A', x: -3, y: 1, color: 'purple', showCoords: true, dx: -16, dy: -8 },
          { label: 'B', x: 3, y: -2, color: 'emerald', showCoords: true, dx: 8, dy: 14 },
          { label: 'C', x: 1, y: 4, color: 'indigo', showCoords: true, dx: 8, dy: -6 },
        ]}
        maxWidth={400}
        ariaLabel="Felvételi ábra az A(-3; 1), B(3; -2) és C(1; 4) pontokkal"
      />
    ),
    steps: [
      {
        text: `**a)** Az $x$-tengelyre tükrözve az $y$ koordináta vált előjelet: $\\mathbf{A'(-3; -1)}$.`,
      },
      {
        text: `**b)** Az origóra tükrözve mindkét koordináta előjelet vált: $\\mathbf{C'(-1; -4)}$.`,
      },
      {
        text: `**c)** A $C(1; 4)$ és $C'(-1; -4)$ pontok $y$-koordinátáinak különbsége $\\lvert 4 - (-4) \\rvert = \\mathbf{8\\text{ egység}}$.
Az $A(-3; 1)$ és $A'(-3; -1)$ pontok azonos függőleges vonalon vannak, távolságuk $\\lvert 1 - (-1) \\rvert = \\mathbf{2\\text{ egység}}$.`,
      },
      {
        text: `**d)** Az $AB$ szakasz felezőpontja:
$$
F\\left(\\frac{-3 + 3}{2};\\ \\frac{1 + (-2)}{2}\\right) = \\mathbf{F(0; -0{,}5)}
$$`,
      },
    ],
    answer: `a) A'(-3; -1); b) C'(-1; -4); c) y-különbség 8 egység, AA' távolság 2 egység; d) F(0; -0,5).`,
    scoring: [
      `a) 1 pont: az x-tengelyre tükrözött A'(-3; -1) pontért.`,
      `b) 1 pont: az origóra tükrözött C'(-1; -4) pontért.`,
      `c) 1 pont: a két helyes távolság/különbség (8 és 2 egység) megadásáért.`,
      `d) 2 pont: 1 pont a helyes felezőpont-számítási elvért, 1 pont a pontos F(0; -0,5) eredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha bizonytalan vagy a tengelyek jelölésében vagy a síknegyedek sorrendjében, nézd át újra az elméleti összefoglalót!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha elakadtál a tükrözési szabályoknál vagy a felezőpont képleténél, nézd át újra az elméleti összefoglalót!`,
  },
];
