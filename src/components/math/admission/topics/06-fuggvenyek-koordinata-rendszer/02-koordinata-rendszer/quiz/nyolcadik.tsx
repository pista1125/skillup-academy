import type { PracticeQuizSet } from '../../../../types';
import {
  CoordPlaneFigure,
  GridDistanceMidpointFigure,
  PointSymmetryFigure,
} from '../figures';

/**
 * 6.2 A derékszögű koordináta-rendszer, pontok ábrázolása – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Síknegyedek előjelszabályai, tengelyekre és origóra való tükrözés, tengelypárhuzamos távolságok, szakasz felezőpontja.
 */
export const koordinataRendszerQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kr8-e-1',
      question: `Mi a $P(3; 2)$ pont **$x$-tengelyre** vonatkozó tükörképének koordinátája?`,
      options: ['$(-3; 2)$', '$(3; -2)$', '$(-3; -2)$', '$(2; 3)$'],
      correctAnswer: 1,
      explanation: `Az $x$-tengelyre tükrözéskor az $x$ koordináta változatlan marad, az $y$ előjelet vált: $\\mathbf{(3; -2)}$.`,
      questionTypeBadge: 'Tükrözés az x-tengelyre',
      figure: (
        <PointSymmetryFigure
          px={3}
          py={2}
          mode="x"
          hideReflectedCoords
          xMax={4}
          yMax={3}
          maxWidth={380}
          ariaLabel="A P(3; 2) pont és az x-tengelyre tükrözött ismeretlen képe"
        />
      ),
    },
    {
      id: 'kr8-e-2',
      question: `Mi a $Q(-4; 5)$ pont **$y$-tengelyre** vonatkozó tükörképének koordinátája?`,
      options: ['$(4; 5)$', '$(-4; -5)$', '$(4; -5)$', '$(5; -4)$'],
      correctAnswer: 0,
      explanation: `Az $y$-tengelyre tükrözéskor az $y$ koordináta változatlan marad, az $x$ előjelet vált: $\\mathbf{(4; 5)}$.`,
      questionTypeBadge: 'Tükrözés az y-tengelyre',
    },
    {
      id: 'kr8-e-3',
      question: `Mi az $A(1; 4)$ pont **origóra** vonatkozó tükörképének koordinátája?`,
      options: ['$(1; -4)$', '$(-1; 4)$', '$(-1; -4)$', '$(4; 1)$'],
      correctAnswer: 2,
      explanation: `Az origóra tükrözéskor **mindkét** koordináta előjelet vált: $\\mathbf{(-1; -4)}$.`,
      questionTypeBadge: 'Tükrözés az origóra',
    },
    {
      id: 'kr8-e-4',
      question: `Hány egység az $A(-2; 3)$ és a $B(4; 3)$ pontok távolsága a koordináta-rendszerben?`,
      options: ['$2\\text{ egység}$', '$5\\text{ egység}$', '$6\\text{ egység}$', '$7\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Mindkét pont $y = 3$ egyenesen van, távolságuk $\\lvert 4 - (-2) \\rvert = 4 + 2 = \\mathbf{6\\text{ egység}}$.`,
      questionTypeBadge: 'Vízszintes távolság',
    },
    {
      id: 'kr8-e-5',
      question: `Mennyi az $A(-2; 4)$ és $B(6; 2)$ szakasz **felezőpontjának** koordinátája?`,
      options: ['$F(2; 3)$', '$F(4; 6)$', '$F(2; 2)$', '$F(4; 3)$'],
      correctAnswer: 0,
      explanation: `A felezőpont koordinátái a végpontok számtani közepei: $F\\left(\\frac{-2+6}{2};\\ \\frac{4+2}{2}\\right) = \\mathbf{F(2; 3)}$.`,
      questionTypeBadge: 'Szakasz felezőpontja',
    },
    {
      id: 'kr8-e-6',
      question: `Ha egy $P(x; y)$ pontra igaz, hogy $x < 0$ és $y > 0$, akkor melyik síknegyedben található?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 1,
      explanation: `Negatív $x$ (balra) és pozitív $y$ (felfelé) a **II. síknegyed** előjelszabálya.`,
      questionTypeBadge: 'Síknegyed egyenlőtlenséggel',
    },
    {
      id: 'kr8-e-7',
      question: `Hány egység a $C(5; -3)$ és a $D(5; 4)$ pontok távolsága?`,
      options: ['$1\\text{ egység}$', '$5\\text{ egység}$', '$7\\text{ egység}$', '$9\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Az $x = 5$ koordináta azonos, így függőleges távolságuk $\\lvert 4 - (-3) \\rvert = 4 + 3 = \\mathbf{7\\text{ egység}}$.`,
      questionTypeBadge: 'Függőleges távolság',
    },
    {
      id: 'kr8-e-8',
      question: `Olvasd le az ábráról az $R$ pont koordinátáit!`,
      options: ['$(-2{,}5; 1{,}5)$', '$(1{,}5; -2{,}5)$', '$(-1{,}5; 2{,}5)$', '$(-2{,}5; -1{,}5)$'],
      correctAnswer: 0,
      explanation: `Az $R$ pont az $y$-tengelytől $2{,}5$ egységre balra ($x = -2{,}5$), az $x$-tengely felett $1{,}5$ egységre ($y = 1{,}5$) található.`,
      questionTypeBadge: 'Feles koordináta leolvasása',
      figure: (
        <CoordPlaneFigure
          xMin={-4}
          xMax={3}
          yMin={-2}
          yMax={3}
          halfGrid
          points={[{ label: 'R', x: -2.5, y: 1.5, color: 'purple', showCoords: false, dx: -18, dy: -8 }]}
          maxWidth={380}
          ariaLabel="Koordináta-rendszer feles segédráccsal és egy megjelölt R ponttal"
        />
      ),
    },
    {
      id: 'kr8-e-9',
      question: `Melyik pont fekszik az $x$-tengelyen az origótól balra $7$ egységre?`,
      options: ['$(0; -7)$', '$(-7; 0)$', '$(7; 0)$', '$(-7; -7)$'],
      correctAnswer: 1,
      explanation: `Az $x$-tengelyen $y = 0$, balra $7$ egység pedig $x = -7$, tehát $\\mathbf{(-7; 0)}$.`,
      questionTypeBadge: 'Pont a tengelyen',
    },
    {
      id: 'kr8-e-10',
      question: `Ha az $A(0; -5)$ pontot tükrözzük az **origóra**, melyik pontot kapjuk?`,
      options: ['$(0; 5)$', '$(0; -5)$', '$(5; 0)$', '$(-5; 0)$'],
      correctAnswer: 0,
      explanation: `Origóra tükrözéskor mindkét koordináta ellentettjét vesszük: $(-0; -(-5)) = \\mathbf{(0; 5)}$.`,
      questionTypeBadge: 'Tengelypont tükrözése',
    },
  ],
  medium: [
    {
      id: 'kr8-m-1',
      question: `Az ábrán látható $A(-3; 1)$ és $B(3; -2)$ pontok közötti $AB$ szakasz felezőpontja az $F$ pont. Mik az $F$ pont koordinátái?`,
      options: ['$(0; -1)$', '$(0; -0{,}5)$', '$(3; -0{,}5)$', '$(0; 0{,}5)$'],
      correctAnswer: 1,
      explanation: `$F\\left(\\frac{-3+3}{2};\\ \\frac{1+(-2)}{2}\\right) = F\\left(0;\\ -\\frac{1}{2}\\right) = \\mathbf{(0; -0{,}5)}$.`,
      questionTypeBadge: 'Felezőpont feles koordinátával',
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
          hideMidpointCoords
          maxWidth={380}
          ariaLabel="A(-3; 1) és B(3; -2) szakasz ismeretlen koordinátájú F felezőponttal"
        />
      ),
    },
    {
      id: 'kr8-m-2',
      question: `Az ábrán jelölt $P(-2; 3)$ pontot az origóra tükrözzük. Melyik síknegyedbe kerül a tükörképe, és mik a koordinátái?`,
      options: [
        'IV. síknegyed, $(2; -3)$',
        'I. síknegyed, $(2; 3)$',
        'III. síknegyed, $(-2; -3)$',
        'IV. síknegyed, $(-3; 2)$',
      ],
      correctAnswer: 0,
      explanation: `Origóra tükrözéskor mindkét koordináta előjelet vált: $(-(-2); -3) = (2; -3)$, ami a **IV. síknegyedben** van.`,
      questionTypeBadge: 'Tükrözés ábrával',
      figure: (
        <PointSymmetryFigure
          px={-2}
          py={3}
          mode="origin"
          hideReflectedCoords
          xMax={4}
          yMax={4}
          maxWidth={380}
          ariaLabel="A P(-2; 3) pont és origóra vonatkozó ismeretlen tükörképe"
        />
      ),
    },
    {
      id: 'kr8-m-3',
      question: `Ha egy $P(x; y)$ pontra teljesül, hogy $x \\cdot y < 0$, mely síknegyedekben helyezkedhet el $P$?`,
      options: [
        'Az I. vagy a III. síknegyedben',
        'A II. vagy a IV. síknegyedben',
        'Csak az I. vagy a II. síknegyedben',
        'Bármelyik tengelyen',
      ],
      correctAnswer: 1,
      explanation: `Két szám szorzata akkor negatív, ha **ellentétes előjelűek**. Ez a **II.** ($-; +$) és a **IV.** ($+; -$) síknegyedben teljesül.`,
      questionTypeBadge: 'Előjelszabályok',
    },
    {
      id: 'kr8-m-4',
      question: `Az ábrán az $A(-4; -1)$ és $B(3; -1)$ pontok láthatók. Hány egység a két pont távolsága?`,
      options: ['$1\\text{ egység}$', '$4\\text{ egység}$', '$7\\text{ egység}$', '$8\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Mindkét pont $y = -1$ egyenesen van, távolságuk $\\lvert 3 - (-4) \\rvert = 3 + 4 = \\mathbf{7\\text{ egység}}$.`,
      questionTypeBadge: 'Távolság ábráról',
      figure: (
        <GridDistanceMidpointFigure
          ax={-4}
          ay={-1}
          bx={3}
          by={-1}
          xMin={-5}
          xMax={4}
          yMin={-2}
          yMax={2}
          showDistance
          hideDistance
          showMidpoint={false}
          maxWidth={380}
          ariaLabel="A(-4; -1) és B(3; -1) közötti vízszintes szakasz jelölt ismeretlen távolsággal"
        />
      ),
    },
    {
      id: 'kr8-m-5',
      question: `Melyik tengelyre kell tükröznünk a $K(5; -3)$ pontot ahhoz, hogy az **I. síknegyedbe** kerüljön?`,
      options: [
        'Az $y$-tengelyre',
        'Az $x$-tengelyre',
        'Az origóra',
        'Egyikre sem kerülhet az I. síknegyedbe',
      ],
      correctAnswer: 1,
      explanation: `Az I. síknegyedben $x > 0$ és $y > 0$. A $K(5; -3)$ pontnak csak az $y$ koordinátája negatív, így az **$x$-tengelyre** tükrözve kapjuk az $(5; 3)$ pontot az I. síknegyedben.`,
      questionTypeBadge: 'Síknegyed és tükrözés',
    },
    {
      id: 'kr8-m-6',
      question: `Egy $P$ pontot előbb az $x$-tengelyre, majd a kapott képet az $y$-tengelyre tükröztük, így a $(-4; 7)$ pontot kaptuk. Mi volt az eredeti $P$ pont?`,
      options: ['$(4; -7)$', '$(-4; -7)$', '$(4; 7)$', '$(7; -4)$'],
      correctAnswer: 0,
      explanation: `Az $x$- majd $y$-tengelyre tükrözés együtt mindkét koordináta előjelét megfordítja (origóra tükrözés). Visszafelé is mindkét előjelet megfordítjuk: $\\mathbf{(4; -7)}$.`,
      questionTypeBadge: 'Összetett tükrözés',
    },
    {
      id: 'kr8-m-7',
      question: `Az $AB$ szakasz felezőpontja $F(2; 1)$, az egyik végpontja pedig $A(-2; 5)$. Mik a $B$ végpont koordinátái?`,
      options: ['$(0; 3)$', '$(6; -3)$', '$(4; -4)$', '$(-6; 9)$'],
      correctAnswer: 1,
      explanation: `Az $A(-2; 5)$-ből $F(2; 1)$-be $+4$-et lépünk jobbra és $-4$-et lefelé. Ugyanennyit továbblépve $F$-ből: $x_B = 2 + 4 = 6$, $y_B = 1 - 4 = -3$, tehát $\\mathbf{(6; -3)}$.`,
      questionTypeBadge: 'Végpont felezőpontból',
    },
    {
      id: 'kr8-m-8',
      question: `Melyik pont marad **önmaga** (helyben marad), ha az **$y$-tengelyre** tükrözzük?`,
      options: ['$(3; 0)$', '$(0; -4)$', '$(2; 2)$', '$(-1; 1)$'],
      correctAnswer: 1,
      explanation: `Az $y$-tengelyre tükrözés az $y$-tengely pontjait hagyja helyben ($x = 0$, hiszen $-0 = 0$), tehát a $\\mathbf{(0; -4)}$ pontot.`,
      questionTypeBadge: 'Fixpont tükrözésnél',
    },
    {
      id: 'kr8-m-9',
      question: `Mennyi az $A(-1{,}5; 3)$ és a $B(4{,}5; 3)$ pontok távolsága, valamint az $AB$ szakasz felezőpontja?`,
      options: [
        'Távolság: $6$, felezőpont: $(1{,}5; 3)$',
        'Távolság: $3$, felezőpont: $(1{,}5; 3)$',
        'Távolság: $6$, felezőpont: $(3; 3)$',
        'Távolság: $5$, felezőpont: $(2; 3)$',
      ],
      correctAnswer: 0,
      explanation: `Távolság: $\\lvert 4{,}5 - (-1{,}5) \\rvert = 6$. Felezőpont: $\\left(\\frac{-1{,}5 + 4{,}5}{2};\\ 3\\right) = \\mathbf{(1{,}5; 3)}$.`,
      questionTypeBadge: 'Távolság és felezőpont',
    },
    {
      id: 'kr8-m-10',
      question: `A $P(a; b)$ pont a **III. síknegyedben** van. Melyik síknegyedbe kerül a $Q(-a; b)$ pont?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 3,
      explanation: `A III. síknegyedben $a < 0$ és $b < 0$. Ekkor $-a > 0$ és $b < 0$, ami a **IV. síknegyed**!`,
      questionTypeBadge: 'Betűs koordináták',
    },
  ],
  hard: [
    {
      id: 'kr8-h-1',
      question: `Az $A(-4; 3)$ pontot tükrözzük az $x$-tengelyre (kapjuk $B$-t), majd az $A$ pontot tükrözzük az $y$-tengelyre (kapjuk $C$-t). Mennyi a $BC$ szakasz **felezőpontja**?`,
      options: ['$(0; 0)$', '$(-4; 0)$', '$(0; 3)$', '$(4; -3)$'],
      correctAnswer: 0,
      explanation: `$B(-4; -3)$ és $C(4; 3)$. Ezek egymás origóra vonatkozó tükörképei, így felezőpontjuk az origó: $F\\left(\\frac{-4+4}{2};\\ \\frac{-3+3}{2}\\right) = \\mathbf{(0; 0)}$.`,
      questionTypeBadge: 'Tükrözés + felezőpont',
    },
    {
      id: 'kr8-h-2',
      question: `Egy függőleges szakaszon lévő két pont távolsága $9$ egység, az egyik pont az $A(2; -4)$. Mi lehet a másik pont koordinátája, ha az az **I. síknegyedben** fekszik?`,
      options: ['$(2; 5)$', '$(2; -13)$', '$(11; -4)$', '$(-7; -4)$'],
      correctAnswer: 0,
      explanation: `Függőleges szakaszon az $x = 2$ közös. A $9$ egységre lévő pontok: $(2; -4 + 9) = (2; 5)$ és $(2; -4 - 9) = (2; -13)$. Az I. síknegyedben csak a $\\mathbf{(2; 5)}$ van.`,
      questionTypeBadge: 'Feltételes távolság',
    },
    {
      id: 'kr8-h-3',
      question: `A $P(2k - 6;\\ k + 1)$ pont pontosan az **$y$-tengelyen** fekszik. Mennyi a $k$ értéke, és mi a pont $y$ koordinátája?`,
      options: ['$k = 3$, és $y = 4$', '$k = -1$, és $y = -8$', '$k = 6$, és $y = 7$', '$k = 3$, és $y = 0$'],
      correctAnswer: 0,
      explanation: `Az $y$-tengelyen az $x$ koordináta nulla: $2k - 6 = 0 \\implies 2k = 6 \\implies k = 3$. Ekkor $y = 3 + 1 = 4$. Tehát $\\mathbf{k = 3,\\ y = 4}$.`,
      questionTypeBadge: 'Paraméteres tengelypont',
    },
    {
      id: 'kr8-h-4',
      question: `Az $AB$ szakasz felezőpontja $F(-1; 2{,}5)$, az $A$ pont pedig $(3; -1)$. Melyik síknegyedben van a $B$ pont, és mik a koordinátái?`,
      options: [
        'II. síknegyed, $(-5; 6)$',
        'II. síknegyed, $(-4; 6)$',
        'I. síknegyed, $(1; 0{,}75)$',
        'III. síknegyed, $(-5; -6)$',
      ],
      correctAnswer: 0,
      explanation: `$x_B = 2 \\cdot (-1) - 3 = -5$, $y_B = 2 \\cdot 2{,}5 - (-1) = 5 + 1 = 6$. A $(-5; 6)$ pont a **II. síknegyedben** van.`,
      questionTypeBadge: 'Visszafejtett végpont',
    },
    {
      id: 'kr8-h-5',
      question: `Hány egység a $P(-3; 5)$ pont és a $P$ pont **origóra** vonatkozó tükörképe közötti szakasz **felezőpontjának** távolsága az $A(4; 0)$ ponttól?`,
      options: ['$0\\text{ egység}$', '$3\\text{ egység}$', '$4\\text{ egység}$', '$5\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Egy pont és az origóra vonatkozó tükörképe közötti szakasz felezőpontja mindig az **origó** $O(0; 0)$. A $O(0; 0)$ és $A(4; 0)$ pontok távolsága az $x$-tengelyen $\\mathbf{4\\text{ egység}}$.`,
      questionTypeBadge: 'Szimmetriaközéppont',
    },
    {
      id: 'kr8-h-6',
      question: `Milyen $a$ egész szám esetén kerül a $Q(a - 2;\\ 4 - a)$ pont a **IV. síknegyedbe**?`,
      options: ['$a = 1$', '$a = 3$', '$a = 5$', '$a = 4$'],
      correctAnswer: 2,
      explanation: `A IV. síknegyedben $x > 0$ és $y < 0$: vagyis $a - 2 > 0 \\implies a > 2$ ÉS $4 - a < 0 \\implies a > 4$. A megadottak közül csak az $\\mathbf{a = 5}$ esetén teljesül ($Q(3; -1)$).`,
      questionTypeBadge: 'Paraméteres síknegyed',
    },
    {
      id: 'kr8-h-7',
      question: `Az $A(-5; 2)$ pontot tükrözzük az $x$-tengelyre ($A'$), majd $B(3; -2)$ pontot az $y$-tengelyre ($B'$). Hány egység az $A'$ és a $B'$ pont távolsága?`,
      options: ['$2\\text{ egység}$', '$4\\text{ egység}$', '$6\\text{ egység}$', '$8\\text{ egység}$'],
      correctAnswer: 0,
      explanation: `$A'(-5; -2)$ és $B'(-3; -2)$. Mindkét pont $y = -2$ egyenesen van, távolságuk $\\lvert -3 - (-5) \\rvert = \\mathbf{2\\text{ egység}}$.`,
      questionTypeBadge: 'Tükörképek távolsága',
    },
    {
      id: 'kr8-h-8',
      question: `Az $AB$ szakaszt négy egyenlő részre osztó pontok közül az $A$-hoz legközelebbi a $N(1; 1)$, az $A$ pont pedig $(-3; 5)$. Mi az $AB$ szakasz **felezőpontja**?`,
      options: ['$(5; -3)$', '$(9; -7)$', '$(-1; 3)$', '$(3; -1)$'],
      correctAnswer: 0,
      explanation: `Az $A$-tól a negyedelőpontig ($N$) tett lépés: $\\Delta x = 1 - (-3) = +4$, $\\Delta y = 1 - 5 = -4$. A felezőpont $A$-tól **kétszer** ekkora lépésre van: $F(-3 + 8;\\ 5 - 8) = \\mathbf{(5; -3)}$.`,
      questionTypeBadge: 'Szakaszosztás rácson',
    },
    {
      id: 'kr8-h-9',
      question: `Hány olyan $P(x; y)$ egész koordinátájú pont létezik, amelynél $\\lvert x \\rvert \\le 1$ és $\\lvert y \\rvert \\le 1$, de $P$ **nem** esik egyik tengelyre sem?`,
      options: ['$4$', '$5$', '$8$', '$9$'],
      correctAnswer: 0,
      explanation: `Összesen $3 \\cdot 3 = 9$ rácspontnál igaz, hogy $x, y \\in \\{-1, 0, 1\\}$. Ha egyik tengelyre sem eshet, akkor $x \\neq 0$ és $y \\neq 0$, így $x \\in \\{-1, 1\\}$ és $y \\in \\{-1, 1\\}$, ami $2 \\cdot 2 = \\mathbf{4}$ pont.`,
      questionTypeBadge: 'Rácspontok és feltételek',
    },
    {
      id: 'kr8-h-10',
      question: `Az $A(2; -3)$ és a $B(x; y)$ pont felezőpontja az $x$-tengelyen van, a $B$ pont $x$ koordinátája pedig $-6$. Mi az $AB$ szakasz felezőpontja?`,
      options: ['$(-2; 0)$', '$(-4; 0)$', '$(-2; 3)$', '$(0; -2)$'],
      correctAnswer: 0,
      explanation: `Mivel a felezőpont az $x$-tengelyen van, $y_F = 0$. Az $x$-koordinátája: $x_F = \\frac{2 + (-6)}{2} = \\frac{-4}{2} = -2$. Így a felezőpont $\\mathbf{(-2; 0)}$.`,
      questionTypeBadge: 'Felezőpont a tengelyen',
    },
  ],
  cheatSheets: [
    {
      title: 'Síknegyedek előjelszabályai',
      items: [
        'I. síknegyed: $x > 0$, $y > 0$ (jobb felső); II. síknegyed: $x < 0$, $y > 0$ (bal felső).',
        'III. síknegyed: $x < 0$, $y < 0$ (bal alsó); IV. síknegyed: $x > 0$, $y < 0$ (jobb alsó).',
        'Ha $x \\cdot y > 0$: I. vagy III. síknegyed; ha $x \\cdot y < 0$: II. vagy IV. síknegyed; ha $x \\cdot y = 0$: tengelyen!',
      ],
    },
    {
      title: 'Tengelyes és origóra való tükrözés',
      items: [
        'Tükrözés az $x$-tengelyre: $x$ marad, $y$ előjelet vált $\\rightarrow P_x(x; -y)$.',
        'Tükrözés az $y$-tengelyre: $y$ marad, $x$ előjelet vált $\\rightarrow P_y(-x; y)$.',
        'Tükrözés az origóra: MINDKÉT koordináta előjelet vált $\\rightarrow P_O(-x; -y)$.',
      ],
    },
    {
      title: 'Tengelypárhuzamos távolság',
      items: [
        'Azonos $y$ (vízszintes szakasz): $d = \\lvert x_2 - x_1 \\rvert$.',
        'Azonos $x$ (függőleges szakasz): $d = \\lvert y_2 - y_1 \\rvert$.',
        'Ellentétes előjelű koordinátáknál a két szám abszolút értéke ÖSSZEADÓDIK (pl. $-3$ és $5$ között $3 + 5 = 8$)!',
      ],
    },
    {
      title: 'Szakasz felezőpontja és végpontja',
      items: [
        'Felezőpont: $F\\left(\\frac{x_1 + x_2}{2};\\ \\frac{y_1 + y_2}{2}\\right)$ (gyakran feles koordináta jön ki, pl. $-0{,}5$!).',
        'Hiányzó $B$ végpont adott $A$-ból és $F$-ből: $x_B = 2x_F - x_A$, $y_B = 2y_F - y_A$.',
        'Lépésmódszerrel: amennyit léptél $A$-ból $F$-be, ugyanannyit lépj tovább $F$-ből $B$-be!',
      ],
    },
  ],
};
