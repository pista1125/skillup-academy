import type { PracticeQuizSet } from '../../../../types';
import {
  EnclosingBoxAreaFigure,
  MissingVertexFigure,
  PolygonGridFigure,
} from '../figures';

/**
 * 6.3 Alakzatok a koordináta-rendszerben – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Rácssokszög területe befoglaló téglalappal és darabolással, hiányzó csúcs
 * (téglalap, paralelogramma, rombusz, deltoid), alakzattulajdonságok és átlók.
 */

export const alakzatokKoordQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kal8-e-1',
      question: `Mekkora annak a legkisebb tengelypárhuzamos **befoglaló téglalapnak** a területe, amely magában foglalja az $A(-3; 1)$, $B(4; -2)$ és $C(1; 5)$ csúcsú háromszöget?`,
      options: ['$28\\text{ területegység}$', '$35\\text{ területegység}$', '$42\\text{ területegység}$', '$49\\text{ területegység}$'],
      correctAnswer: 3,
      explanation: `Az $x$-koordináták $-3$-tól $4$-ig ($7\\text{ egység}$), az $y$-koordináták $-2$-től $5$-ig ($7\\text{ egység}$) tartanak. A befoglaló téglalap területe $7 \\cdot 7 = 49\\text{ területegység}$.`,
      questionTypeBadge: 'Befoglaló téglalap',
    },
    {
      id: 'kal8-e-2',
      question: `Az $ABCD$ paralelogramma három csúcsa $A(0; 0)$, $B(5; 0)$ és $C(6; 3)$. Mik a $D$ csúcs koordinátái?`,
      options: ['$(1; 3)$', '$(2; 3)$', '$(11; 3)$', '$(-1; 3)$'],
      correctAnswer: 0,
      explanation: `A $B(5; 0) \\to A(0; 0)$ eltolás $(-5; 0)$. Ezt $C(6; 3)$-ból megtéve: $D(6 - 5;\\ 3 + 0) = (1; 3)$.`,
      questionTypeBadge: 'Paralelogramma csúcsa',
    },
    {
      id: 'kal8-e-3',
      question: `Az ábrán egy $ABCD$ paralelogramma három csúcsa látható: $A(-1; 1)$, $B(3; 1)$ és $C(5; 4)$. Mi a $D$ csúcs koordinátája?`,
      options: ['$(0; 4)$', '$(1; 4)$', '$(2; 4)$', '$(1; 3)$'],
      correctAnswer: 1,
      explanation: `A $B(3; 1) \\to A(-1; 1)$ lépés $4$ egység balra. Ugyanannyit balra lépve $C(5; 4)$-ből: $D(5 - 4;\\ 4) = (1; 4)$.`,
      questionTypeBadge: 'Hiányzó csúcs',
      figure: (
        <MissingVertexFigure
          xMin={-2}
          xMax={6}
          yMin={0}
          yMax={5}
          A={{ name: 'A', x: -1, y: 1, dx: -14, dy: 14 }}
          B={{ name: 'B', x: 3, y: 1, dx: 6, dy: 14 }}
          C={{ name: 'C', x: 5, y: 4, dx: 6, dy: -6 }}
          hideD={true}
          ariaText="Paralelogramma három adott csúcsa: A, B és C"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal8-e-4',
      question: `Egy rombusz két átlója tengelypárhuzamos, hosszuk $8$ és $12$ egység. Hány területegység a rombusz területe?`,
      options: ['$20\\text{ területegység}$', '$40\\text{ területegység}$', '$48\\text{ területegység}$', '$96\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `A rombusz területe az átlók szorzatának fele: $T = \\frac{e \\cdot f}{2} = \\frac{8 \\cdot 12}{2} = 48\\text{ területegység}$.`,
      questionTypeBadge: 'Rombusz területe',
    },
    {
      id: 'kal8-e-5',
      question: `Hány területegység az $A(-2; 2)$, $B(4; 2)$, $C(5; -1)$, $D(-1; -1)$ csúcsú paralelogramma területe?`,
      options: ['$12\\text{ területegység}$', '$15\\text{ területegység}$', '$18\\text{ területegység}$', '$21\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `Az $AB$ alap vízszintes: hossza $4 - (-2) = 6\\text{ egység}$. A magasság az $y = 2$ és $y = -1$ közötti távolság: $2 - (-1) = 3\\text{ egység}$. Terület: $T = 6 \\cdot 3 = 18\\text{ területegység}$.`,
      questionTypeBadge: 'Paralelogramma területe',
    },
    {
      id: 'kal8-e-6',
      question: `Az $ABCD$ deltoid $AC$ szimmetriaátlója az $y = 1$ egyenesre esik. Ha $B(3; -2)$, mik a $D$ csúcs koordinátái?`,
      options: ['$(3; 3)$', '$(3; 4)$', '$(-3; 4)$', '$(3; 2)$'],
      correctAnswer: 1,
      explanation: `A $D$ csúcs a $B(3; -2)$ pont tükörképe az $y = 1$ tengelyre. Mivel $B$ pontosan $1 - (-2) = 3$ egységgel van a tengely alatt, $D$ pontosan $3$ egységgel felette lesz: $(3; 1 + 3) = (3; 4)$.`,
      questionTypeBadge: 'Deltoid csúcsa',
    },
    {
      id: 'kal8-e-7',
      question: `Milyen négyszöget alkotnak sorban az $A(-3; 1)$, $B(1; 1)$, $C(3; 4)$ és $D(-1; 4)$ pontok?`,
      options: ['Téglalap', 'Rombusz', 'Paralelogramma', 'Deltoid'],
      correctAnswer: 2,
      explanation: `Az $AB$ és $DC$ oldalak egyaránt vízszintesek és $4$ egység hosszúak; a $BC$ és $AD$ oldalak lépése $(+2; +3)$ (nem merőleges az $AB$-re, és hosszuk $\\sqrt{13} \\neq 4$). Tehát paralelogramma.`,
      questionTypeBadge: 'Alakzat felismerése',
    },
    {
      id: 'kal8-e-8',
      question: `Egy paralelogramma két szemközti csúcsa $A(-2; 5)$ és $C(4; -1)$. Hol metszik egymást az átlói?`,
      options: ['$(1; 2)$', '$(2; 4)$', '$(3; 3)$', '$(1; 3)$'],
      correctAnswer: 0,
      explanation: `A paralelogramma átlói felezik egymást, így a metszéspont az $AC$ szakasz felezőpontja: $K\\left(\\frac{-2 + 4}{2};\\ \\frac{5 + (-1)}{2}\\right) = (1; 2)$.`,
      questionTypeBadge: 'Átlók metszéspontja',
    },
    {
      id: 'kal8-e-9',
      question: `Az ábrán látható $A(0; 0)$, $B(4; 1)$, $C(1; 4)$ csúcsú háromszög területe hány területegység?`,
      options: ['$6{,}5\\text{ területegység}$', '$7{,}5\\text{ területegység}$', '$8\\text{ területegység}$', '$8{,}5\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `A $4 \\times 4$-es befoglaló négyzet területe $16$. A három külső derékszögű háromszög: $\\frac{4 \\cdot 1}{2} = 2$, $\\frac{3 \\cdot 3}{2} = 4{,}5$ és $\\frac{1 \\cdot 4}{2} = 2$. Így $T = 16 - (2 + 4{,}5 + 2) = 7{,}5\\text{ területegység}$.`,
      questionTypeBadge: 'Háromszög területe',
      figure: (
        <EnclosingBoxAreaFigure
          xMin={-1}
          xMax={5}
          yMin={-1}
          yMax={5}
          polygon={[
            { name: 'A', x: 0, y: 0, dx: -18, dy: -6 },
            { name: 'B', x: 4, y: 1, dx: 6, dy: 14 },
            { name: 'C', x: 1, y: 4, dx: -14, dy: -6 },
          ]}
          box={{ x1: 0, y1: 0, x2: 4, y2: 4 }}
          hideSubAreas={true}
          hideDimensions={true}
          ariaText="Ferde ABC háromszög a befoglaló négyzettel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal8-e-10',
      question: `Hány területegység az $A(-3; 0)$, $B(5; 0)$, $C(3; 4)$, $D(-1; 4)$ csúcsú trapéz területe?`,
      options: ['$16\\text{ területegység}$', '$20\\text{ területegység}$', '$24\\text{ területegység}$', '$32\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `A párhuzamos alapok hossza $AB = 8$ és $CD = 4$, a magasság $4$. A trapéz területe: $T = \\frac{8 + 4}{2} \\cdot 4 = 24\\text{ területegység}$.`,
      questionTypeBadge: 'Trapéz területe',
    },
  ],

  medium: [
    {
      id: 'kal8-m-1',
      question: `Számítsd ki az $A(-3; 2)$, $B(3; -1)$ és $C(0; 5)$ csúcsú háromszög területét!`,
      options: ['$12\\text{ területegység}$', '$13{,}5\\text{ területegység}$', '$15\\text{ területegység}$', '$16{,}5\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `A befoglaló téglalap $6 \\times 6 = 36$. A három sarokháromszög: $\\frac{6 \\cdot 3}{2} = 9$, $\\frac{3 \\cdot 6}{2} = 9$ és $\\frac{3 \\cdot 3}{2} = 4{,}5$. Így $T = 36 - (9 + 9 + 4{,}5) = 13{,}5\\text{ területegység}$.`,
      questionTypeBadge: 'Rácsháromszög területe',
    },
    {
      id: 'kal8-m-2',
      question: `Az ábrán egy $ABCD$ paralelogramma három csúcsa látható: $A(-3; -1)$, $B(2; -2)$ és $C(4; 2)$. Mi a $D$ csúcs koordinátája?`,
      options: ['$(-1; 3)$', '$(-2; 3)$', '$(1; 3)$', '$(-1; 2)$'],
      correctAnswer: 0,
      explanation: `A $B(2; -2) \\to A(-3; -1)$ eltolás $(-5; +1)$. Ezt $C(4; 2)$-ből megtéve: $D(4 - 5;\\ 2 + 1) = (-1; 3)$.`,
      questionTypeBadge: 'Paralelogramma csúcsa',
      figure: (
        <MissingVertexFigure
          xMin={-4}
          xMax={5}
          yMin={-3}
          yMax={4}
          A={{ name: 'A', x: -3, y: -1, dx: -14, dy: 14 }}
          B={{ name: 'B', x: 2, y: -2, dx: 6, dy: 14 }}
          C={{ name: 'C', x: 4, y: 2, dx: 6, dy: -6 }}
          hideD={true}
          ariaText="Ferde ABCD paralelogramma három adott csúcsa: A, B és C"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal8-m-3',
      question: `Egy rombusz csúcsai $A(-4; 2)$, $B(0; -1)$, $C(4; 2)$ és $D(0; 5)$. Hány egység a rombusz kerülete?`,
      options: ['$16\\text{ egység}$', '$20\\text{ egység}$', '$24\\text{ egység}$', '$28\\text{ egység}$'],
      correctAnswer: 1,
      explanation: `Az $AB$ oldal egy $4$ és $3$ befogójú derékszögű háromszög átfogója: $AB = \\sqrt{4^2 + 3^2} = 5\\text{ egység}$. Mind a négy oldal egyenlő, tehát $K = 4 \\cdot 5 = 20\\text{ egység}$.`,
      questionTypeBadge: 'Rombusz kerülete',
    },
    {
      id: 'kal8-m-4',
      question: `Az $A(1; -2)$, $B(5; 1)$, $C(1; 5)$, $D(-3; 1)$ csúcsú deltoid területe hány területegység?`,
      options: ['$24\\text{ területegység}$', '$28\\text{ területegység}$', '$32\\text{ területegység}$', '$56\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Az $AC$ átló függőleges ($5 - (-2) = 7$), a $BD$ átló vízszintes ($5 - (-3) = 8$). Mivel merőlegesek, $T = \\frac{7 \\cdot 8}{2} = 28\\text{ területegység}$.`,
      questionTypeBadge: 'Deltoid területe',
    },
    {
      id: 'kal8-m-5',
      question: `Hány területegység az $A(-2; 0)$, $B(4; 0)$, $C(2; 4)$, $D(0; 4)$ csúcsú húrtrapéz területe?`,
      options: ['$12\\text{ területegység}$', '$14\\text{ területegység}$', '$16\\text{ területegység}$', '$20\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `Az alapok $AB = 6$ és $CD = 2$, a magasság $4$. Így $T = \\frac{6 + 2}{2} \\cdot 4 = 16\\text{ területegység}$.`,
      questionTypeBadge: 'Trapéz területe',
    },
    {
      id: 'kal8-m-6',
      question: `Az ábrán látható $A(-3; 1)$, $B(1; -2)$, $C(5; 1)$, $D(1; 4)$ csúcsú rombusz területe hány területegység?`,
      options: ['$18\\text{ területegység}$', '$20\\text{ területegység}$', '$24\\text{ területegység}$', '$48\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `Az átlók hossza $AC = 5 - (-3) = 8$ és $BD = 4 - (-2) = 6$, így $T = \\frac{8 \\cdot 6}{2} = 24\\text{ területegység}$.`,
      questionTypeBadge: 'Rombusz területe',
      figure: (
        <PolygonGridFigure
          xMin={-4}
          xMax={6}
          yMin={-3}
          yMax={5}
          points={[
            { name: 'A', x: -3, y: 1, dx: -14, dy: -4 },
            { name: 'B', x: 1, y: -2, dx: 6, dy: 14 },
            { name: 'C', x: 5, y: 1, dx: 6, dy: -4 },
            { name: 'D', x: 1, y: 4, dx: 6, dy: -6 },
          ]}
          diagonals={[
            [0, 2],
            [1, 3],
          ]}
          ariaText="ABCD rombusz a koordináta-rendszerben"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal8-m-7',
      question: `Adott három nem egy egyenesre eső pont: $A(0; 0)$, $B(3; 1)$ és $C(1; 4)$. Hány különböző $D$ pont választható úgy, hogy a négy pont (valamilyen sorrendben) **paralelogramma** csúcsai legyenek?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `Mivel nincs kikötve a csúcsok sorrendje, mindhárom oldal ($AB$, $BC$ és $AC$) lehet átló: $D_1 = A + C - B$, $D_2 = A + B - C$ és $D_3 = B + C - A$, tehát pontosan $3$ különböző pont jó.`,
      questionTypeBadge: 'Paralelogramma számlálás',
    },
    {
      id: 'kal8-m-8',
      question: `Egy $ABCD$ deltoid szimmetriatengelye az $x = -1$ függőleges egyenesen fekvő $BD$ átló. Ha az $A$ csúcs koordinátája $(-5; 2)$, mi a $C$ csúcs koordinátája?`,
      options: ['$(3; 2)$', '$(4; 2)$', '$(-5; -4)$', '$(2; 2)$'],
      correctAnswer: 0,
      explanation: `Az $A(-5; 2)$ pont $4$ egységre van balra az $x = -1$ tengelytől, ezért $C$ pontosan $4$ egységgel jobbra lesz tőle ugyanabban a magasságban: $x_C = -1 + 4 = 3$, tehát $C(3; 2)$.`,
      questionTypeBadge: 'Deltoid csúcsa',
    },
    {
      id: 'kal8-m-9',
      question: `Hány területegység az $A(-1; -2)$, $B(5; 0)$ és $C(2; 4)$ csúcsú háromszög területe?`,
      options: ['$12\\text{ területegység}$', '$15\\text{ területegység}$', '$18\\text{ területegység}$', '$21\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `A $6 \\times 6$-os befoglaló téglalap területe $36$. A külső derékszögű háromszögek: $\\frac{6 \\cdot 2}{2} = 6$, $\\frac{3 \\cdot 4}{2} = 6$ és $\\frac{3 \\cdot 6}{2} = 9$. Így $T = 36 - (6 + 6 + 9) = 15\\text{ területegység}$.`,
      questionTypeBadge: 'Rácsháromszög területe',
    },
    {
      id: 'kal8-m-10',
      question: `Az $ABCD$ rombusz három csúcsa $A(-2; -1)$, $B(3; -1)$ és $C(6; 3)$. Mi a $D$ csúcs koordinátája?`,
      options: ['$(0; 3)$', '$(1; 3)$', '$(2; 3)$', '$(1; 4)$'],
      correctAnswer: 1,
      explanation: `A rombusz paralelogramma is, így $D = A + C - B = (-2 + 6 - 3;\\ -1 + 3 - (-1)) = (1; 3)$. (Ellenőrzés: $AB = 5$, és $BC$ egy $3\\text{–}4\\text{–}5$ lépés, tehát minden oldala $5$.)`,
      questionTypeBadge: 'Rombusz csúcsa',
    },
  ],

  hard: [
    {
      id: 'kal8-h-1',
      question: `Az ábrán látható $P(-2; 1)$, $Q(2; -2)$, $R(4; 2)$, $S(0; 5)$ csúcsú négyszög területe hány területegység?`,
      options: ['$20\\text{ területegység}$', '$22\\text{ területegység}$', '$24\\text{ területegység}$', '$26\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `A befoglaló téglalap ($x$: $-2$-től $4$-ig, $y$: $-2$-től $5$-ig) $6 \\times 7 = 42$ területű. A négy sarokháromszög: $\\frac{4 \\cdot 3}{2} = 6$, $\\frac{2 \\cdot 4}{2} = 4$, $\\frac{4 \\cdot 3}{2} = 6$, $\\frac{2 \\cdot 4}{2} = 4$. Összegük $20$, így $T = 42 - 20 = 22\\text{ területegység}$.`,
      questionTypeBadge: 'Rácsnégyszög területe',
      figure: (
        <EnclosingBoxAreaFigure
          xMin={-3}
          xMax={5}
          yMin={-3}
          yMax={6}
          polygon={[
            { name: 'P', x: -2, y: 1, dx: -14, dy: -4 },
            { name: 'Q', x: 2, y: -2, dx: 6, dy: 14 },
            { name: 'R', x: 4, y: 2, dx: 6, dy: -4 },
            { name: 'S', x: 0, y: 5, dx: -14, dy: -6 },
          ]}
          box={{ x1: -2, y1: -2, x2: 4, y2: 5 }}
          hideSubAreas={true}
          hideDimensions={true}
          ariaText="Ferde PQRS négyszög a befoglaló téglalappal"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal8-h-2',
      question: `Az $ABCD$ paralelogramma három csúcsa $A(-4; 2)$, $B(1; -1)$ és $C(3; 4)$. Mi a $D$ csúcs koordinátája?`,
      options: ['$(-2; 7)$', '$(-2; 6)$', '$(-1; 7)$', '$(8; 1)$'],
      correctAnswer: 0,
      explanation: `A $B(1; -1) \\to A(-4; 2)$ lépés $(-5; +3)$. Ugyanez $C(3; 4)$-ből: $D(3 - 5;\\ 4 + 3) = (-2; 7)$.`,
      questionTypeBadge: 'Paralelogramma csúcsa',
    },
    {
      id: 'kal8-h-3',
      question: `Egy ferde helyzetű $ABCD$ négyzet három csúcsa $A(0; 1)$, $B(3; -1)$ és $C(5; 2)$. Mi a $D$ csúcs koordinátája, és hány területegység a négyzet területe?`,
      options: [
        '$D(2; 4)$, $T = 13$',
        '$D(2; 4)$, $T = 12$',
        '$D(3; 4)$, $T = 13$',
        '$D(2; 3)$, $T = 15$',
      ],
      correctAnswer: 0,
      explanation: `$D = A + C - B = (0 + 5 - 3;\\ 1 + 2 - (-1)) = (2; 4)$. Az $5 \\times 5$-ös befoglaló négyzetből négy $3 \\times 2$-es derékszögű háromszöget levonva: $T = 25 - 4 \\cdot 3 = 13\\text{ területegység}$.`,
      questionTypeBadge: 'Ferde négyzet',
    },
    {
      id: 'kal8-h-4',
      question: `Melyik a legpontosabb elnevezése az $A(-1; 0)$, $B(3; -2)$, $C(5; 2)$ és $D(1; 4)$ csúcsú négyszögnek?`,
      options: [
        'Paralelogramma (de nem rombusz)',
        'Rombusz (de nem négyzet)',
        'Négyzet',
        'Deltoid (de nem rombusz)',
      ],
      correctAnswer: 2,
      explanation: `Az oldal-eltolások: $AB = (4; -2)$, $BC = (2; 4)$, $CD = (-4; 2)$, $DA = (-2; -4)$. Mindegyik oldal egy $4$ és $2$ befogójú derékszögű háromszög átfogója (egyenlő hosszúak), és a szomszédos lépések $90°$-kal elfordítottak (derékszögek), tehát **négyzet**.`,
      questionTypeBadge: 'Alakzat azonosítása',
    },
    {
      id: 'kal8-h-5',
      question: `Az $A(-2; 1)$, $B(2; 5)$ és $C(0; y)$ ($y > 3$) csúcsú háromszög területe $12$ területegység. Mennyi az $y$ értéke?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `Az $AB$ szakasz az $x = 0$ tengelyt az $M(0; 3)$ felezőpontban metszi. Az $x = 0$ egyenes mentén két háromszögre darabolva a közös $CM = y - 3$ alap, a magasságok $2$ és $2$: $T = \\frac{(y - 3) \\cdot 2}{2} + \\frac{(y - 3) \\cdot 2}{2} = 2(y - 3) = 12 \\implies y - 3 = 6 \\implies y = 9$.`,
      questionTypeBadge: 'Darabolás és paraméter',
    },
    {
      id: 'kal8-h-6',
      question: `Hány területegység az $A(0; -3)$, $B(5; 2)$, $C(0; 1)$, $D(-5; 2)$ csúcsú konkáv deltoid területe?`,
      options: ['$15\\text{ területegység}$', '$20\\text{ területegység}$', '$25\\text{ területegység}$', '$40\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Az $x = 0$ tengely mentén vágjuk két egybevágó háromszögre ($ABC$ és $ADC$)! A közös $AC$ alap hossza $1 - (-3) = 4$, a magasságuk $5$, így egyenként $\\frac{4 \\cdot 5}{2} = 10$, együtt $T = 20\\text{ területegység}$.`,
      questionTypeBadge: 'Darabolás',
    },
    {
      id: 'kal8-h-7',
      question: `Az ábrán egy $PQRS$ deltoid három csúcsa $P(-2; 0)$, $Q(0; -3)$ és $R(4; 0)$. A deltoid szimmetriaátlója a $PR$ szakasz. Mi az $S$ csúcs koordinátája?`,
      options: ['$(0; 2)$', '$(0; 3)$', '$(1; 3)$', '$(0; 4)$'],
      correctAnswer: 1,
      explanation: `A $PR$ szimmetriaátló az $x$-tengelyen ($y = 0$) fekszik, így az $S$ csúcs a $Q(0; -3)$ pont tükörképe az $x$-tengelyre: $S(0; 3)$.`,
      questionTypeBadge: 'Deltoid csúcsa',
      figure: (
        <MissingVertexFigure
          xMin={-3}
          xMax={5}
          yMin={-4}
          yMax={4}
          A={{ name: 'P', x: -2, y: 0, dx: -14, dy: -6 }}
          B={{ name: 'Q', x: 0, y: -3, dx: 6, dy: 14 }}
          C={{ name: 'R', x: 4, y: 0, dx: 6, dy: -6 }}
          hideD={true}
          ariaText="Deltoid három adott csúcsa: P, Q és R"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal8-h-8',
      question: `Az $A(-3; 0)$, $B(1; -3)$, $C(5; 0)$, $D(1; 3)$ csúcsú rombuszt eltoljuk úgy, hogy a $B$ csúcs képe az origó legyen. Mik lesznek a $D$ csúcs képének koordinátái?`,
      options: ['$(0; 6)$', '$(2; 0)$', '$(0; -6)$', '$(2; 6)$'],
      correctAnswer: 0,
      explanation: `A $B(1; -3) \\to (0; 0)$ eltolás $(-1; +3)$. Ezt alkalmazva $D(1; 3)$-ra: $D'(1 - 1;\\ 3 + 3) = (0; 6)$.`,
      questionTypeBadge: 'Eltolás a rácson',
    },
    {
      id: 'kal8-h-9',
      question: `Számítsd ki az $A(-2; 0)$, $B(2; -2)$, $C(4; 2)$, $D(0; 5)$ és $E(-2; 3)$ csúcsú ötszög területét!`,
      options: ['$24\\text{ területegység}$', '$26\\text{ területegység}$', '$28\\text{ területegység}$', '$30\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `A befoglaló téglalap ($x$: $-2$-től $4$-ig, $y$: $-2$-től $5$-ig) $6 \\times 7 = 42$ területű. A négy sarokháromszög: $\\frac{4 \\cdot 2}{2} = 4$, $\\frac{2 \\cdot 4}{2} = 4$, $\\frac{4 \\cdot 3}{2} = 6$, $\\frac{2 \\cdot 2}{2} = 2$. Így $T = 42 - (4 + 4 + 6 + 2) = 26\\text{ területegység}$.`,
      questionTypeBadge: 'Rácsötszög területe',
    },
    {
      id: 'kal8-h-10',
      question: `Egy $ABCD$ paralelogramma csúcsai $A(1; 1)$, $B(5; 1)$ és $C(7; y)$ ($y > 1$). Ha a paralelogramma területe $24$ területegység, mennyi a $D$ csúcs $y$-koordinátája?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `Az $AB$ alap vízszintes, hossza $5 - 1 = 4\\text{ egység}$. A $24$-es területhez a magasság $24 : 4 = 6\\text{ egység}$. Mivel $y > 1$, $y_C = 1 + 6 = 7$, és a vízszintes $CD$ oldal miatt $y_D = 7$.`,
      questionTypeBadge: 'Területből koordináta',
    },
  ],

  cheatSheets: [
    {
      title: 'Rácssokszög területe (befoglaló téglalap)',
      items: [
        'Húzd meg a csúcsok $x_{\\min}, x_{\\max}$ és $y_{\\min}, y_{\\max}$ határai által adott **befoglaló téglalapot**!',
        'Vond ki belőle a sarkokban keletkező derékszögű háromszögeket: $T = T_{\\text{téglalap}} - (T_1 + T_2 + \\dots)$.',
        'Ha két csúcs egy vízszintes vagy függőleges rácsvonalon van, **darabolhatod** is az alakzatot.',
      ],
    },
    {
      title: 'Hiányzó csúcs: paralelogramma, rombusz, deltoid',
      items: [
        '**$ABCD$ paralelogramma / rombusz:** a $B \\to A$ eltolás egyenlő a $C \\to D$ eltolással, azaz $D = A + C - B$.',
        '**$ABCD$ deltoid ($AC$ szimmetriaátló):** $D$ pont a $B$ tükörképe az $AC$ egyenesre.',
        'Mindig ellenőrizd a **csúcsok körüljárási sorrendjét** ($A \\to B \\to C \\to D$)!',
      ],
    },
    {
      title: 'Alakzatok és átlós terület',
      items: [
        'Rombusz és deltoid területe merőleges átlókkal: $T = \\frac{e \\cdot f}{2}$.',
        'Paralelogramma átlói felezik egymást: $K = \\left(\\frac{x_A + x_C}{2};\\ \\frac{y_A + y_C}{2}\\right)$.',
        'Rombusznál minden oldal lépéshossza egyenlő; négyzetnél a szomszédos lépések $90°$-osak is.',
      ],
    },
  ],
};
