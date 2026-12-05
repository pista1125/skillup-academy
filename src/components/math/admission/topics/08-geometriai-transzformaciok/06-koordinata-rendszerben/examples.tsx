import type { LessonBlock } from '../../../types';
import {
  CoordAxesReflectionFigure,
  CoordMirrorLineFigure,
  CoordPolygonTransformFigure,
  CoordRotationFigure,
  CoordTranslationFigure,
} from './figures';

/**
 * 8.6 Transzformációk a koordináta-rendszerben – KIDOLGOZOTT FELADATOK (8. osztály / '9-osztaly').
 */
export const koordinataTranszfExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi írásbeli **5. feladata** rendszerint a derékszögű koordináta-rendszerre épül, és gyakran kér egy többcsúcsú síkidom (háromszög, téglalap, deltoid vagy paralelogramma) **tükrözését** az $x$-tengelyre, $y$-tengelyre, az origóra vagy egy rácsegyenesre, illetve **eltolást** vagy **$90^\\circ$-os forgatást**, majd az új csúcsok koordinátáinak és a területnek a megadását. A tiszta előjelkezeléssel és a csúcsonkénti ellenőrzéssel biztosan megszerezhető mind az 5–6 pont!`,
    typicalTasks: [
      'Tükrözd az ABC háromszöget az x-tengelyre / y-tengelyre / origóra, és írd fel az A\', B\', C\' csúcsok koordinátáit!',
      'Határozd meg az eltolásvektort, amely az A(-2; 3) pontot az A\'(4; -1) pontba viszi, majd told el vele a B pontot is!',
      'Forgasd el a P(2; -3) pontot az origó körül +90°-kal (vagy -90°-kal), és ellenőrizd a síknegyedét!',
      'Határozd meg egy pont tükörképét az x = 2 vagy y = -1 tengelypárhuzamos egyenesre!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Pont tükrözése tengelyekre és az origóra',
    difficulty: 1,
    basedOn: 'Tengelyes és origóra vonatkozó tükrözés',
    problem: `Adott a $P(-3; 2)$ pont. Határozd meg a $P$ pont:
a) $x$-tengelyre vonatkozó tükörképének ($P_x$),
b) $y$-tengelyre vonatkozó tükörképének ($P_y$),
c) origóra vonatkozó tükörképének ($P_O$) koordinátáit!`,
    figure: (
      <CoordAxesReflectionFigure
        px={-3}
        py={2}
        mode="all"
        xMax={4}
        yMax={3}
        title="A P(-3; 2) pont tükörképei"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a) Tükrözés az $x$-tengelyre:** az $x$-koordináta marad, az $y$ előjelet vált:
$$
P_x(-3; -2)
$$`,
      },
      {
        text: `**b) Tükrözés az $y$-tengelyre:** az $y$-koordináta marad, az $x$ előjelet vált ($-(-3) = +3$):
$$
P_y(3; 2)
$$`,
      },
      {
        text: `**c) Tükrözés az origóra:** **mindkét** koordináta előjelet vált:
$$
P_O(3; -2)
$$`,
      },
    ],
    answer: `a) Px(-3; -2); b) Py(3; 2); c) Po(3; -2).`,
  },
  {
    type: 'example',
    title: 'Eltolás adott vektorral és vektor leolvasása',
    difficulty: 1,
    basedOn: 'Eltolás vektorral a koordináta-rendszerben',
    problem: `a) Told el a $K(-2; 4)$ pontot a $\\vec{v}(5; -3)$ vektorral! Mi lesz a kapott $K'$ pont koordinátája?
b) Melyik $\\vec{u}$ eltolásvektor viszi az $A(1; -2)$ pontot az $A'(-3; 3)$ pontba?`,
    steps: [
      {
        text: `**a)** Az eltolás szabálya $(x; y) \\mapsto (x + v_x;\\ y + v_y)$:
$$
x_{K'} = -2 + 5 = 3, \\qquad y_{K'} = 4 + (-3) = 1
$$
Tehát $\\mathbf{K'(3; 1)}$.`,
      },
      {
        text: `**b)** A vektor koordinátái a **kép mínusz eredeti** különbségek:
$$
u_x = -3 - 1 = -4, \\qquad u_y = 3 - (-2) = 3 + 2 = 5
$$
Tehát $\\mathbf{\\vec{u}(-4; 5)}$ ($4$ egység balra, $5$ egység felfelé).`,
      },
    ],
    answer: `a) K'(3; 1); b) u(-4; 5).`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Tükrözés tengelypárhuzamos egyenesre és középpontra',
    difficulty: 2,
    basedOn: 'Tengelyes és origóra vonatkozó tükrözés',
    problem: `Adott az $A(-1; 3)$ pont.
a) Tükrözd az $A$ pontot a $t: x = 2$ függőleges egyenesre ($A'$)!
b) Tükrözd az $A$ pontot a $C(1; 1)$ pontra mint középpontra ($A''$)!`,
    figure: (
      <CoordMirrorLineFigure
        px={-1}
        py={3}
        mirrorKind="vertical"
        mirrorValue={2}
        xMin={-3}
        xMax={6}
        yMin={-1}
        yMax={4}
        title="a) Tükrözés a t: x = 2 egyenesre"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a) Tengelyes tükrözés az $x = 2$ egyenesre:**
A tükörtengely függőleges, így az $y = 3$ koordináta **nem változik**. Az $A(-1; 3)$ pont $x = 2$-től balra $2 - (-1) = 3$ egységre van, ezért a tükörkép jobbra $3$ egységre kerül:
$$
x_{A'} = 2 + 3 = 5 \\quad (\\text{képlettel: } 2 \\cdot 2 - (-1) = 5)
$$
Tehát $\\mathbf{A'(5; 3)}$.`,
      },
      {
        text: `**b) Középpontos tükrözés a $C(1; 1)$ pontra:**
A $C$ pont az $AA''$ szakasz felezőpontja, így $x_{A''} = 2x_C - x_A$ és $y_{A''} = 2y_C - y_A$:
$$
x_{A''} = 2 \\cdot 1 - (-1) = 3, \\qquad y_{A''} = 2 \\cdot 1 - 3 = -1
$$
Ellenőrzés lépéssel: $A(-1; 3) \\to C(1; 1)$ közben $(+2; -2)$-t lépünk; ugyanennyit továbblépve $C$-ből $(1+2;\\ 1-2) = \\mathbf{A''(3; -1)}$.`,
      },
    ],
    answer: `a) A'(5; 3); b) A''(3; -1).`,
  },
  {
    type: 'example',
    title: 'Háromszög forgatása az origó körül 90°-kal',
    difficulty: 2,
    basedOn: '90°-os és 180°-os forgatás az origó körül',
    problem: `Az $ABC$ háromszög csúcsai $A(1; 1)$, $B(4; 1)$ és $C(3; 3)$.
a) Forgasd el a háromszöget az origó körül $+90^\\circ$-kal (óramutató járásával ellentétesen)! Add meg az $A'$, $B'$, $C'$ csúcsok koordinátáit!
b) Mi lenne a $B$ pont képe, ha az origó körül $-90^\\circ$-kal (óramutatóval megegyezően) forgatnánk el ($B''$)?`,
    figure: (
      <CoordRotationFigure
        px={4}
        py={1}
        cx={0}
        cy={0}
        angleDeg={90}
        xMax={4}
        yMax={4}
        title="A B(4; 1) csúcs +90°-os forgatása az origó körül"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** A $+90^\\circ$-os origó körüli forgatás szabálya $(x; y) \\mapsto (-y; x)$:
- $A(1; 1) \\mapsto \\mathbf{A'(-1; 1)}$
- $B(4; 1) \\mapsto \\mathbf{B'(-1; 4)}$
- $C(3; 3) \\mapsto \\mathbf{C'(-3; 3)}$
*(Ellenőrzés: az $ABC$ csúcsok az I. síknegyedben voltak, így $+90^\\circ$ után mindhárom kép a II. síknegyedbe került, ahol $x < 0$ és $y > 0$!)*`,
      },
      {
        text: `**b)** A $-90^\\circ$-os forgatás szabálya $(x; y) \\mapsto (y; -x)$:
$$
B(4; 1) \\mapsto \\mathbf{B''(1; -4)}
$$
*(A IV. síknegyedben, ahol $x > 0, y < 0$.)*`,
      },
    ],
    answer: `a) A'(-1; 1), B'(-1; 4), C'(-3; 3); b) B''(1; -4).`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Két egymás utáni transzformáció és párhuzamos tengelyekre tükrözés',
    difficulty: 3,
    basedOn: 'Sokszögek transzformálása és összetett feladatok',
    problem: `Adott a $P(-2; 3)$ pont.
a) Tükrözd a $P$ pontot előbb az $x$-tengelyre ($P_1$), majd a kapott $P_1$ pontot told el a $\\vec{v}(4; 5)$ vektorral ($P_2$)!
b) Tükrözd az $A(1; 2)$ pontot előbb az $x = 3$ egyenesre ($A_1$), majd $A_1$-et az $x = 6$ egyenesre ($A_2$)! Melyik egyetlen eltolással helyettesíthető ez a két egymás utáni tükrözés?`,
    steps: [
      {
        text: `**a)** Végezzük el pontosan a megadott sorrendben:
1. $x$-tengelyre tükrözés: $P(-2; 3) \\mapsto P_1(-2; -3)$.
2. Eltolás a $\\vec{v}(4; 5)$ vektorral: $P_2(-2 + 4;\\ -3 + 5) = \\mathbf{P_2(2; 2)}$.`,
      },
      {
        text: `**b)** Számoljuk ki lépésről lépésre $A_1$-et és $A_2$-t:
1. Tükrözés az $x = 3$ egyenesre: $x_{A_1} = 2 \\cdot 3 - 1 = 5$, tehát $A_1(5; 2)$.
2. Tükrözés az $x = 6$ egyenesre: $x_{A_2} = 2 \\cdot 6 - 5 = 7$, tehát $\\mathbf{A_2(7; 2)}$.

Az $A(1; 2) \\to A_2(7; 2)$ elmozdulás $\\vec{u}(7 - 1;\\ 2 - 2) = \\mathbf{\\vec{u}(6; 0)}$.
*(Szabály: két párhuzamos, egymástól $d = 6 - 3 = 3$ egység távolságra lévő tengelyre való egymás utáni tükrözés a tengelyekre merőleges irányú, $2d = 6$ egységnyi eltolással egyenértékű!)*`,
      },
    ],
    answer: `a) P2(2; 2); b) A2(7; 2), az u(6; 0) vektorral való eltolással helyettesíthető.`,
  },
  {
    type: 'example',
    title: '90°-os forgatás nem az origó, hanem adott C(a; b) pont körül',
    difficulty: 3,
    basedOn: '90°-os és 180°-os forgatás az origó körül',
    problem: `Forgasd el a $P(4; 3)$ pontot a $C(1; 2)$ pont körül $+90^\\circ$-kal (óramutató járásával ellentétes irányban)! Határozd meg a $P'$ kép koordinátáit!`,
    figure: (
      <CoordRotationFigure
        px={4}
        py={3}
        cx={1}
        cy={2}
        angleDeg={90}
        xMax={5}
        yMax={6}
        title="Forgatás a C(1; 2) középpont körül +90°-kal"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**1. lépés (relatív vektor $C$-ből $P$-be):**
Nézzük meg, mennyit kell lépni a $C(1; 2)$ forgatási középpontból a $P(4; 3)$ pontba:
$$
\\vec{CP} = (4 - 1;\\ 3 - 2) = (3; 1)
$$
*(3 egység jobbra, 1 egység felfelé.)*`,
      },
      {
        text: `**2. lépés (a vektor $+90^\\circ$-os elforgatása):**
Használjuk a $(v_x; v_y) \\mapsto (-v_y; v_x)$ szabályt a relatív vektorra:
$$
\\vec{CP'} = (-1; 3)
$$
*(1 egység balra, 3 egység felfelé.)*`,
      },
      {
        text: `**3. lépés (hozzáadás a $C$ középpont koordinátáihoz):**
$$
P' = (1 + (-1);\\ 2 + 3) = \\mathbf{P'(0; 5)}
$$
Ellenőrzés: $CP^2 = 3^2 + 1^2 = 10$ és $CP'^2 = (-1)^2 + 3^2 = 10$ (egyenlő távolságok ✓).`,
      },
    ],
    answer: `P'(0; 5).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Összekeveri a +90°-os és a -90°-os forgatás előjelét',
    wrong: `„A $P(2; 5)$ pontot $+90^\\circ$-kal (óramutató járásával ellentétesen) elforgatva az origó körül a $(5; -2)$ pontba jutok.”`,
    why: `A $P(2; 5)$ az I. síknegyedben van. Ha óramutatóval **ellentétesen** (balra-felfelé) forgatod el $90^\\circ$-kal, a pont átlép az $y$-tengelyen a **II. síknegyedbe**, ahol $x < 0$ és $y > 0$! A $(5; -2)$ pont a IV. síknegyedben van, tehát az a $-90^\\circ$-os (óramutatóval egyező) kép!`,
    right: `$+90^\\circ$-os forgatásnál $(x; y) \\mapsto (-y; x)$, így $P(2; 5) \\mapsto \\mathbf{(-5; 2)}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors egybevágósági ellenőrzés sokszögeknél',
    body: `Ha eltoltál vagy tükröztél egy sokszöget, számold ki fejben az eredeti egyik oldalának hosszát (vagy két csúcs vízszintes/függőleges távolságát) és a képalakzat megfelelő oldalának hosszát! Ha nem egyeznek meg, biztosan előjel- vagy számolási hiba történt valamelyik csúcsnál.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Háromszög tükrözése, eltolása és területe (OH 5. feladat típus)',
    points: 6,
    problem: `A derékszögű koordináta-rendszerben adott az $ABC$ háromszög: $A(1; 1)$, $B(5; 1)$, $C(3; 4)$.
a) Tükrözd az $ABC$ háromszöget az **$x$-tengelyre**, és írd fel a kapott $A'B'C'$ háromszög csúcsainak koordinátáit!
b) Told el az $A'B'C'$ háromszöget a $\\vec{v}(-4; 2)$ vektorral! Add meg az így kapott $A''B''C''$ háromszög csúcsainak koordinátáit!
c) Hány területegység az $A''B''C''$ háromszög területe?`,
    figure: (
      <CoordPolygonTransformFigure
        vertices={[
          { label: 'A', x: 1, y: 1, dx: -12, dy: -8 },
          { label: 'B', x: 5, y: 1, dx: 12, dy: -8 },
          { label: 'C', x: 3, y: 4, dx: 0, dy: -10 },
        ]}
        transform="x-axis"
        xMin={-1}
        xMax={6}
        yMin={-5}
        yMax={5}
        title="Az ABC háromszög és x-tengelyre tükrözött A'B'C' képe"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a) Tükrözés az $x$-tengelyre $(x; y) \\mapsto (x; -y)$:**
- $\\mathbf{A'(1; -1)}$
- $\\mathbf{B'(5; -1)}$
- $\\mathbf{C'(3; -4)}$`,
      },
      {
        text: `**b) Eltolás a $\\vec{v}(-4; 2)$ vektorral $(x; y) \\mapsto (x - 4;\\ y + 2)$:**
- $A''(1 - 4;\\ -1 + 2) = \\mathbf{A''(-3; 1)}$
- $B''(5 - 4;\\ -1 + 2) = \\mathbf{B''(1; 1)}$
- $C''(3 - 4;\\ -4 + 2) = \\mathbf{C''(-1; -2)}$`,
      },
      {
        text: `**c) Az $A''B''C''$ háromszög területe:**
Mivel mindkét transzformáció egybevágósági transzformáció, az $A''B''C''$ területe megegyezik az eredeti $ABC$ háromszög területével:
- Az $AB$ alap vízszintes: $a = 5 - 1 = 4\\text{ egység}$.
- A $C$ csúcs távolsága az $AB$ egyenestől (magasság): $m = 4 - 1 = 3\\text{ egység}$.
$$
T = \\frac{a \\cdot m}{2} = \\frac{4 \\cdot 3}{2} = \\mathbf{6\\text{ területegység}}
$$`,
      },
    ],
    answer: `a) A'(1; -1), B'(5; -1), C'(3; -4); b) A''(-3; 1), B''(1; 1), C''(-1; -2); c) 6 területegység.`,
    scoring: [
      `a) 2 pont: mindhárom tükörkép-csúcs pontos koordinátájáért (1–2 jó csúcs esetén 1 pont).`,
      `b) 2 pont: mindhárom eltolt csúcs pontos koordinátájáért (1–2 jó csúcs esetén 1 pont).`,
      `c) 2 pont: 1 pont a helyes alap és magasság (vagy egybevágóság) felismeréséért, 1 pont a 6 területegység eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Hiányzó paraméter és forgatás a koordináta-rendszerben',
    points: 5,
    problem: `A $P(3; -2)$ pontból kiindulva két egymást követő feladatot oldunk meg:
a) Határozd meg a $P$ pont $y$-tengelyre vonatkozó $P_1$ tükörképét, majd az $P_1$ pont origó körüli $+90^\\circ$-os elforgatottját ($P_2$)!
b) Milyen $\\vec{w}$ eltolásvektorral kell eltolni a $P(3; -2)$ pontot ahhoz, hogy közvetlenül a $P_2$ pontba jussunk?
c) Melyik $t$ egyenesre való tükrözés viszi a $P(3; -2)$ pontot a $Q(3; 6)$ pontba?`,
    steps: [
      {
        text: `**a)**
1. $y$-tengelyre tükrözés $(-x; y)$: $P(3; -2) \\mapsto \\mathbf{P_1(-3; -2)}$.
2. $+90^\\circ$-os forgatás az origó körül $(-y; x)$: $P_1(-3; -2) \\mapsto \\mathbf{P_2(2; -3)}$.`,
      },
      {
        text: `**b)** A $\\vec{w}$ eltolásvektor $P(3; -2)$-ből $P_2(2; -3)$-ba:
$$
w_x = 2 - 3 = -1, \\qquad w_y = -3 - (-2) = -1 \\implies \\mathbf{\\vec{w}(-1; -1)}
$$`,
      },
      {
        text: `**c)** A $P(3; -2)$ és $Q(3; 6)$ pontok $x$-koordinátája megegyezik ($x = 3$), így a szakasz függőleges. A tükörtengely a $PQ$ szakasz felezőpontján átmenő **vízszintes** egyenes:
$$
y = \\frac{-2 + 6}{2} = 2 \\implies \\mathbf{y = 2}
$$`,
      },
    ],
    answer: `a) P1(-3; -2), P2(2; -3); b) w(-1; -1); c) az y = 2 egyenesre.`,
    scoring: [
      `a) 2 pont: 1 pont a P1(-3; -2) tükörképért, 1 pont a P2(2; -3) elforgatott pontért.`,
      `b) 1 pont: a w(-1; -1) vektor pontos megadásáért.`,
      `c) 2 pont: 1 pont a felezőponti elv/vízszintes tengely felismeréséért, 1 pont az y = 2 egyenesért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha át szeretnéd ismételni a tükrözési, eltolási és forgatási koordinátaszabályokat, ugorj vissza az elméleti összefoglalóhoz!`,
  },
];
