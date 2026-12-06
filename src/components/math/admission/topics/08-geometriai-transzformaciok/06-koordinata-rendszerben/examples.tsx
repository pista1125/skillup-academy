import type { LessonBlock } from '../../../types';
import {
  CoordAxesReflectionFigure,
  CoordCompositionOrderFigure,
  CoordDiagonalReflectionFigure,
  CoordMirrorLineFigure,
  CoordOriginRotationsAllFigure,
  CoordPointReflectionCenterFigure,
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
    body: `A 8. osztályos központi írásbeli **5. feladata** rendszerint a derékszögű koordináta-rendszerre épül, és gyakran kér egy többcsúcsú síkidom (háromszög, téglalap, deltoid vagy paralelogramma) **tükrözését** az $x$-tengelyre, $y$-tengelyre, az origóra vagy egy tengelypárhuzamos / $y = x$ egyenesre, illetve **vektoros eltolást** vagy **$90^\\circ$-os forgatást**, majd az új csúcsok koordinátáinak és a területnek a megadását. A tiszta előjelkezeléssel és a csúcsonkénti ellenőrzéssel biztosan megszerezhető mind az 5–6 pont!`,
    typicalTasks: [
      "Tükrözd az ABC háromszöget az x-tengelyre / y-tengelyre / origóra, és írd fel az A', B', C' csúcsok koordinátáit!",
      "Határozd meg az eltolásvektort, amely az A(-2; 3) pontot az A'(4; -1) pontba viszi, majd told el vele a B pontot is!",
      'Forgasd el a P(2; -3) pontot az origó körül +90°-kal (vagy -90°-kal), és ellenőrizd a síknegyedét!',
      'Határozd meg egy pont tükörképét az x = 2, az y = -1, az y = x egyenesre vagy egy C(a; b) középpontra!',
    ],
  },

  // ── Alapfeladatok (4 db) ───────────────────────────────────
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
    title: 'Középpontos tükrözés az origóra: szakasz és felezőpont',
    difficulty: 1,
    basedOn: 'Középpontos tükrözés az origóra',
    problem: `Az $AB$ szakasz végpontjai $A(-4; 1)$ és $B(2; -3)$.
a) Tükrözd az $AB$ szakaszt az origóra! Add meg az $A'$ és $B'$ végpontok koordinátáit!
b) Melyik síknegyedbe került az $A'$ és a $B'$ pont?`,
    steps: [
      {
        text: `**a)** Origóra való középpontos tükrözésnél $(x; y) \\mapsto (-x; -y)$:
- $A(-4; 1) \\mapsto \\mathbf{A'(4; -1)}$,
- $B(2; -3) \\mapsto \\mathbf{B'(-2; 3)}$.`,
      },
      {
        text: `**b)** Az $A'(4; -1)$ pontban $x > 0, y < 0$, tehát a **IV. síknegyedben** van (az eredeti $A$ a II.-ban volt). A $B'(-2; 3)$ pontban $x < 0, y > 0$, tehát a **II. síknegyedben** van (az eredeti $B$ a IV.-ben volt).`,
      },
    ],
    answer: `a) A'(4; -1), B'(-2; 3); b) A' a IV., B' a II. síknegyedben.`,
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
  {
    type: 'example',
    title: 'Pont tükrözése az y = x egyenesre és vízszintes tengelyre',
    difficulty: 1,
    basedOn: 'Tükrözés vízszintes, függőleges és y = x tengelyekre',
    problem: `Adott a $P(4; 1)$ pont.
a) Mi a $P$ pont tükörképe az $y = x$ egyenesre ($P_1$)?
b) Mi a $P$ pont tükörképe az $y = 3$ vízszintes egyenesre ($P_2$)?`,
    figure: <CoordDiagonalReflectionFigure px={4} py={1} maxWidth={400} />,
    steps: [
      {
        text: `**a)** Az $y = x$ egyenesre tükrözve egyszerűen felcseréljük a két koordinátát: $(x; y) \\mapsto (y; x)$, így:
$$
P(4; 1) \\mapsto \\mathbf{P_1(1; 4)}
$$`,
      },
      {
        text: `**b)** Az $y = 3$ egyenes vízszintes, ezért $x = 4$ marad, és $y' = 2 \\cdot 3 - 1 = 5$:
$$
\\mathbf{P_2(4; 5)}
$$
*(Ellenőrzés: $P$ az $y = 3$ alatt $2$ egységre van, így $P_2$ felette $2$ egységre kerül.)*`,
      },
    ],
    answer: `a) P1(1; 4); b) P2(4; 5).`,
  },

  // ── Közepes feladatok (5 db) ───────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Tükrözés tengelypárhuzamos egyenesre és középpontra',
    difficulty: 2,
    basedOn: 'Tükrözés vízszintes, függőleges és y = x tengelyekre',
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
  {
    type: 'example',
    title: 'Eredeti pont visszakeresése eltolás és tükrözés után',
    difficulty: 2,
    basedOn: 'Eltolás vektorral a koordináta-rendszerben',
    problem: `a) Egy $P$ pontot a $\\vec{v}(-3; 5)$ vektorral eltolva a $P'(1; 2)$ pontot kaptuk. Melyik volt az eredeti $P$ pont?
b) Egy $Q$ pontot az $x = -1$ függőleges egyenesre tükrözve a $Q'(3; -4)$ pontot kaptuk. Melyik volt a $Q$ pont?`,
    steps: [
      {
        text: `**a)** Eltolásnál az ellentett vektorral ($-\\vec{v} = (+3; -5)$) lépünk vissza:
$$
x_P = 1 - (-3) = 4, \\qquad y_P = 2 - 5 = -3 \\implies \\mathbf{P(4; -3)}
$$
*(Ellenőrzés: $(4 - 3;\\ -3 + 5) = (1; 2)$ ✓.)*`,
      },
      {
        text: `**b)** A tükrözés saját magának az inverze! Így $Q'$-t visszatükrözve az $x = -1$ egyenesre megkapjuk $Q$-t:
$$
x_Q = 2 \\cdot (-1) - 3 = -2 - 3 = -5, \\qquad y_Q = -4 \\implies \\mathbf{Q(-5; -4)}
$$`,
      },
    ],
    answer: `a) P(4; -3); b) Q(-5; -4).`,
  },
  {
    type: 'example',
    title: 'Középpont meghatározása egy pontból és tükörképéből',
    difficulty: 2,
    basedOn: 'Középpontos tükrözés tetszőleges pontra',
    problem: `A $P(-1; 3)$ pontot egy ismeretlen $C$ középpontra tükrözve a $P'(5; -1)$ pontot kaptuk.
a) Határozd meg a $C$ középpont koordinátáit!
b) Mi lesz ugyanezen $C$ középpontra nézve a $Q(0; -2)$ pont tükörképe ($Q'$)?`,
    figure: <CoordPointReflectionCenterFigure px={-1} py={3} cx={2} cy={1} maxWidth={410} />,
    steps: [
      {
        text: `**a)** A $C$ középpont pontosan a $PP'$ szakasz felezőpontja:
$$
x_C = \\frac{-1 + 5}{2} = \\frac{4}{2} = 2, \\qquad y_C = \\frac{3 + (-1)}{2} = \\frac{2}{2} = 1 \\implies \\mathbf{C(2; 1)}
$$`,
      },
      {
        text: `**b)** Alkalmazzuk a $C(2; 1)$-re vonatkozó tükrözés képletét $Q(0; -2)$-re:
$$
x_{Q'} = 2 \\cdot 2 - 0 = 4, \\qquad y_{Q'} = 2 \\cdot 1 - (-2) = 2 + 2 = 4 \\implies \\mathbf{Q'(4; 4)}
$$`,
      },
    ],
    answer: `a) C(2; 1); b) Q'(4; 4).`,
  },
  {
    type: 'example',
    title: 'Téglalap eltolása, csúcsok leolvasása és kerület-terület ellenőrzése',
    difficulty: 2,
    basedOn: 'Sokszögek transzformálása és összetett feladatok',
    problem: `Az $ABCD$ téglalap csúcsai $A(-3; 1)$, $B(1; 1)$, $C(1; 3)$ és $D(-3; 3)$.
a) Told el a téglalapot a $\\vec{v}(4; -3)$ vektorral, és add meg az $A'$, $B'$, $C'$, $D'$ csúcsok koordinátáit!
b) Számítsd ki az $A'B'C'D'$ téglalap kerületét és területét, és ellenőrizd az eredetivel!`,
    figure: (
      <CoordTranslationFigure
        points={[
          { label: 'A', x: -3, y: 1, dx: -10, dy: 14 },
          { label: 'B', x: 1, y: 1, dx: 10, dy: 14 },
          { label: 'C', x: 1, y: 3, dx: 10, dy: -8 },
          { label: 'D', x: -3, y: 3, dx: -10, dy: -8 },
        ]}
        vx={4}
        vy={-3}
        xMin={-4}
        xMax={6}
        yMin={-3}
        yMax={4}
        title="ABCD téglalap eltolása a v(4; -3) vektorral"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Minden csúcshoz hozzáadjuk $(+4; -3)$-at:
- $A'(-3 + 4;\\ 1 - 3) = \\mathbf{A'(1; -2)}$
- $B'(1 + 4;\\ 1 - 3) = \\mathbf{B'(5; -2)}$
- $C'(1 + 4;\\ 3 - 3) = \\mathbf{C'(5; 0)}$
- $D'(-3 + 4;\\ 3 - 3) = \\mathbf{D'(1; 0)}$`,
      },
      {
        text: `**b)** Az $A'B'$ vízszintes oldal hossza $5 - 1 = 4\\text{ egység}$, a $B'C'$ függőleges oldal hossza $0 - (-2) = 2\\text{ egység}$ (pontosan annyi, mint az eredeti $AB = 1 - (-3) = 4$ és $BC = 3 - 1 = 2$!):
- $K = 2 \\cdot (4 + 2) = \\mathbf{12\\text{ egység}}$,
- $T = 4 \\cdot 2 = \\mathbf{8\\text{ területegység}}$.`,
      },
    ],
    answer: `a) A'(1; -2), B'(5; -2), C'(5; 0), D'(1; 0); b) K = 12 egység, T = 8 területegység.`,
  },

  // ── Nehéz feladatok (5 db) ─────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Két egymás utáni transzformáció és párhuzamos tengelyekre tükrözés',
    difficulty: 3,
    basedOn: 'Egymás utáni transzformációk összetétele',
    problem: `Adott a $P(-2; 3)$ pont.
a) Tükrözd a $P$ pontot előbb az $x$-tengelyre ($P_1$), majd a kapott $P_1$ pontot told el a $\\vec{v}(4; 5)$ vektorral ($P_2$)!
b) Tükrözd az $A(1; 2)$ pontot előbb az $x = 3$ egyenesre ($A_1$), majd $A_1$-et az $x = 6$ egyenesre ($A_2$)! Melyik egyetlen eltolással helyettesíthető ez a két egymás utáni tükrözés?`,
    figure: <CoordCompositionOrderFigure maxWidth={410} />,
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
  {
    type: 'example',
    title: 'Három egymás utáni transzformáció táblázattal',
    difficulty: 3,
    basedOn: 'Egymás utáni transzformációk összetétele',
    problem: `Az $M(-2; 1)$ pontra egymás után elvégezzük az alábbi három transzformációt:
1. Tükrözés az $y = x$ egyenesre ($M_1$),
2. Forgatás az origó körül $+90^\\circ$-kal ($M_2$),
3. Eltolás a $\\vec{v}(3; -2)$ vektorral ($M_3$).
Határozd meg az $M_1$, $M_2$ és $M_3$ pontok koordinátáit!`,
    steps: [
      {
        text: `Haladjunk lépésenként, táblázatszerűen:
1. **Tükrözés az $y = x$ egyenesre** $(x; y) \\mapsto (y; x)$:
   $$
   M(-2; 1) \\mapsto \\mathbf{M_1(1; -2)}
   $$`,
      },
      {
        text: `2. **Forgatás az origó körül $+90^\\circ$-kal** $(x; y) \\mapsto (-y; x)$:
   $$
   M_1(1; -2) \\mapsto (-(-2);\\ 1) = \\mathbf{M_2(2; 1)}
   $$
   *(Érdekesség: az $y = x$-re tükrözés + $+90^\\circ$-os forgatás összetétele pontosan az $y$-tengelyre tükrözést adta!)*`,
      },
      {
        text: `3. **Eltolás a $\\vec{v}(3; -2)$ vektorral** $(x; y) \\mapsto (x + 3;\\ y - 2)$:
   $$
   M_2(2; 1) \\mapsto (2 + 3;\\ 1 - 2) = \\mathbf{M_3(5; -1)}
   $$`,
      },
    ],
    answer: `M1(1; -2), M2(2; 1), M3(5; -1).`,
  },
  {
    type: 'example',
    title: 'Paralelogramma negyedik csúcsa és origóra tükrözése',
    difficulty: 3,
    basedOn: 'Sokszögek transzformálása és összetett feladatok',
    problem: `Egy $ABCD$ paralelogramma három csúcsa $A(-2; 1)$, $B(3; 1)$ és $C(5; 4)$.
a) Határozd meg a $D$ csúcs koordinátáit eltolásvektor segítségével!
b) Tükrözd az $ABCD$ paralelogrammát az origóra ($A'B'C'D'$), és számítsd ki a területét!`,
    steps: [
      {
        text: `**a)** A paralelogrammában a szemközti oldalak párhuzamosak és egyenlők, ezért a $B \\to C$ eltolásvektor megegyezik az $A \\to D$ vektorral:
$$
\\vec{BC} = (5 - 3;\\ 4 - 1) = (2; 3)
$$
Ezt $A(-2; 1)$-hez hozzáadva:
$$
D = (-2 + 2;\\ 1 + 3) = \\mathbf{D(0; 4)}
$$`,
      },
      {
        text: `**b)** Origóra tükrözve $(x; y) \\mapsto (-x; -y)$:
- $\\mathbf{A'(2; -1)}$, $\\mathbf{B'(-3; -1)}$, $\\mathbf{C'(-5; -4)}$, $\\mathbf{D'(0; -4)}$.

A terület az eredetivel egyenlő: az $AB$ alap vízszintes ($a = 3 - (-2) = 5$), a magasság pedig $m = 4 - 1 = 3$, tehát:
$$
T = a \\cdot m = 5 \\cdot 3 = \\mathbf{15\\text{ területegység}}
$$`,
      },
    ],
    answer: `a) D(0; 4); b) A'(2; -1), B'(-3; -1), C'(-5; -4), D'(0; -4); T = 15 területegység.`,
  },
  {
    type: 'example',
    title: 'Hiányzó transzformáció felismerése a képpontok alapján',
    difficulty: 3,
    basedOn: 'Összefoglaló képlettáblázat és tipikus előjel-csapdák',
    problem: `Az $A(2; 5)$ pontból négy különböző elemi transzformációval az alábbi képpontokat kaptuk. Nevezd meg pontosan mind a négy transzformációt!
a) $A_1(-5; 2)$
b) $A_2(2; -1)$ (tengelyes tükrözés)
c) $A_3(-2; -5)$
d) $A_4(6; 5)$ (tengelyes tükrözés)`,
    figure: <CoordOriginRotationsAllFigure px={3} py={1} maxWidth={400} />,
    steps: [
      {
        text: `**a)** $A(2; 5) \\mapsto A_1(-5; 2)$: a koordináták helyet cseréltek, és az első kapott mínuszjelet — ez $(x; y) \\mapsto (-y; x)$, tehát **origó körüli $+90^\\circ$-os forgatás**!`,
      },
      {
        text: `**b)** $A(2; 5) \\mapsto A_2(2; -1)$: az $x = 2$ változatlan maradt, tehát vízszintes tengelyre tükröztünk. A tengely a két $y$-koordináta átlaga: $y = \\frac{5 + (-1)}{2} = 2$, tehát **tükrözés az $y = 2$ egyenesre**.`,
      },
      {
        text: `**c)** $A(2; 5) \\mapsto A_3(-2; -5)$: mindkét koordináta ellentettjére váltott — ez **középpontos tükrözés az origóra** (vagy origó körüli $180^\\circ$-os forgatás).`,
      },
      {
        text: `**d)** $A(2; 5) \\mapsto A_4(6; 5)$: az $y = 5$ változatlan maradt, a függőleges tengely a két $x$-koordináta felezője: $x = \\frac{2 + 6}{2} = 4$, tehát **tükrözés az $x = 4$ egyenesre**.`,
      },
    ],
    answer: `a) Origó körüli +90°-os forgatás; b) Tükrözés az y = 2 egyenesre; c) Origóra való középpontos tükrözés (180°-os forgatás); d) Tükrözés az x = 4 egyenesre.`,
  },

  // ── Tipikus hibák (4 db) ───────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Összekeveri a +90°-os és a -90°-os forgatás előjelét',
    wrong: `„A $P(2; 5)$ pontot $+90^\\circ$-kal (óramutató járásával ellentétesen) elforgatva az origó körül a $(5; -2)$ pontba jutok.”`,
    why: `A $P(2; 5)$ az I. síknegyedben van. Ha óramutatóval **ellentétesen** (balra-felfelé) forgatod el $90^\\circ$-kal, a pont átlép az $y$-tengelyen a **II. síknegyedbe**, ahol $x < 0$ és $y > 0$! A $(5; -2)$ pont a IV. síknegyedben van, tehát az a $-90^\\circ$-os (óramutatóval egyező) kép!`,
    right: `$+90^\\circ$-os forgatásnál $(x; y) \\mapsto (-y; x)$, így $P(2; 5) \\mapsto \\mathbf{(-5; 2)}$.`,
  },
  {
    type: 'mistake',
    title: 'Fordítva vonja ki a koordinátákat az eltolásvektornál',
    wrong: `„Ha $A(3; -1)$ képe $A'(-2; 4)$, akkor az eltolásvektor $\\vec{v} = (3 - (-2);\\ -1 - 4) = (5; -5)$.”`,
    why: `A $(5; -5)$ pont az ellentett irányba visz ($A'$-ből $A$-ba)! Ha $A(3; -1)$-hez hozzáadod $(5; -5)$-öt, $(8; -6)$-ot kapsz, nem $(-2; 4)$-et.`,
    right: `Mindig **kép mínusz eredeti**: $\\vec{v} = (-2 - 3;\\ 4 - (-1)) = \\mathbf{(-5; 5)}$.`,
  },
  {
    type: 'mistake',
    title: 'Elrontja a kettős mínuszt a 2c - x képletben',
    wrong: `„A $P(-3; 2)$ pontot az $x = 1$ egyenesre tükrözve $x' = 2 \\cdot 1 - 3 = -1$, tehát $P'(-1; 2)$.”`,
    why: `A képlet $2c - x$, ahol $x = -3$, tehát **mínusz mínusz hármat** kell számolni! A $P(-3; 2)$ pont $4$ egységre van balra az $x = 1$-től, így a képe $4$ egységre lesz jobbra ($1 + 4 = 5$).`,
    right: `Zárójellel helyettesíts: $x' = 2 \\cdot 1 - (-3) = 2 + 3 = 5$, tehát $\\mathbf{P'(5; 2)}$.`,
  },
  {
    type: 'mistake',
    title: 'Felcseréli a tükrözés és az eltolás sorrendjét',
    wrong: `„A $P(2; 3)$-at előbb tükrözöm az $x$-tengelyre, majd eltolom $\\vec{v}(0; 4)$-gyel — ez ugyanaz, mintha eltolnám $(2; 7)$-be és utána tükrözném $(2; -7)$-be.”`,
    why: `Az első sorrendben a tükrözés még $y = 3$-ra hat ($\\to -3$), majd jön a $+4$ ($\\to +1$). A másodikban a $+4$ is tükröződik ($-4$ lesz belőle)!`,
    right: `Mindig tartsd be a sorrendet: $(2; 3) \\xrightarrow{x\\text{-teng.}} (2; -3) \\xrightarrow{+(0; 4)} \\mathbf{(2; 1)}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors egybevágósági ellenőrzés sokszögeknél',
    body: `Ha eltoltál, elforgattál vagy tükröztél egy sokszöget, számold ki fejben az eredeti egyik oldalának hosszát (vagy két csúcs vízszintes/függőleges távolságát) és a képalakzat megfelelő oldalának hosszát! Ha nem egyeznek meg, biztosan előjel- vagy számolási hiba történt valamelyik csúcsnál.`,
  },

  // ── Így jöhet a felvételin (MEGLÉVŐK VÁLTOZATLANUL!) ───────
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
