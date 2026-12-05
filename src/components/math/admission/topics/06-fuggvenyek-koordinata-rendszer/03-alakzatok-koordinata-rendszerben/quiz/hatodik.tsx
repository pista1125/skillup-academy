import type { PracticeQuizSet } from '../../../../types';
import {
  CompositeRectGridFigure,
  MissingVertexFigure,
  PolygonGridFigure,
} from '../figures';

/**
 * 6.3 Alakzatok a koordináta-rendszerben – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Sokszögek ábrázolása, vízszintes/függőleges oldalhosszak, téglalap és négyzet hiányzó csúcsa,
 * tengelypárhuzamos alakzatok (és L-alakzatok) területe és kerülete rácson.
 */

export const alakzatokKoordQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'kal6-e-1',
      question: `Milyen hosszú az $A(-3; 2)$ és $B(4; 2)$ pontokat összekötő szakasz a koordináta-rendszerben?`,
      options: ['$1\\text{ egység}$', '$6\\text{ egység}$', '$7\\text{ egység}$', '$8\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `A két pont $y$-koordinátája megegyezik ($2$), tehát a szakasz vízszintes. Hossza: $4 - (-3) = 4 + 3 = 7\\text{ egység}$.`,
      questionTypeBadge: 'Szakasz hossza',
    },
    {
      id: 'kal6-e-2',
      question: `Hány egység hosszú a $P(2; -4)$ és $Q(2; 5)$ pontok közötti szakasz?`,
      options: ['$1\\text{ egység}$', '$7\\text{ egység}$', '$9\\text{ egység}$', '$10\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Mindkét pont $x$-koordinátája $2$, így a szakasz függőleges. Hossza: $5 - (-4) = 5 + 4 = 9\\text{ egység}$.`,
      questionTypeBadge: 'Szakasz hossza',
    },
    {
      id: 'kal6-e-3',
      question: `Az ábrán látható $ABCD$ téglalap csúcsai $A(-2; 1)$, $B(4; 1)$, $C(4; 4)$ és $D(-2; 4)$. Hány egység a téglalap kerülete?`,
      options: ['$9\\text{ egység}$', '$18\\text{ egység}$', '$20\\text{ egység}$', '$24\\text{ egység}$'],
      correctAnswer: 1,
      explanation: `A vízszintes oldal $4 - (-2) = 6\\text{ egység}$, a függőleges oldal $4 - 1 = 3\\text{ egység}$. Kerület: $K = 2 \\cdot (6 + 3) = 18\\text{ egység}$.`,
      questionTypeBadge: 'Téglalap kerülete',
      figure: (
        <PolygonGridFigure
          xMin={-3}
          xMax={5}
          yMin={0}
          yMax={5}
          points={[
            { name: 'A', x: -2, y: 1, dx: -14, dy: 14 },
            { name: 'B', x: 4, y: 1, dx: 6, dy: 14 },
            { name: 'C', x: 4, y: 4, dx: 6, dy: -6 },
            { name: 'D', x: -2, y: 4, dx: -14, dy: -6 },
          ]}
          ariaText="ABCD téglalap a koordináta-rendszerben"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal6-e-4',
      question: `Egy tengelypárhuzamos négyzet két szomszédos csúcsa $A(1; 2)$ és $B(1; 6)$. Hány területegység a négyzet területe?`,
      options: ['$8\\text{ területegység}$', '$12\\text{ területegység}$', '$16\\text{ területegység}$', '$20\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `A négyzet oldala függőleges, hossza $6 - 2 = 4\\text{ egység}$. Területe: $T = 4 \\cdot 4 = 16\\text{ területegység}$.`,
      questionTypeBadge: 'Négyzet területe',
    },
    {
      id: 'kal6-e-5',
      question: `Az ábrán egy tengelypárhuzamos $ABCD$ téglalap három csúcsa $A(1; 1)$, $B(5; 1)$ és $C(5; 4)$. Mi a hiányzó $D$ csúcs koordinátája?`,
      options: ['$(1; 4)$', '$(4; 1)$', '$(5; 5)$', '$(1; 5)$'],
      correctAnswer: 0,
      explanation: `Tengelypárhuzamos téglalapnál az $x$-ek és $y$-ok párban szerepelnek: az $5$ és az $1$ kétszer fordul elő, míg az $1$ ($x$-ként) és a $4$ ($y$-ként) egyszer. Így $D(1; 4)$.`,
      questionTypeBadge: 'Hiányzó csúcs',
      figure: (
        <MissingVertexFigure
          xMin={0}
          xMax={6}
          yMin={0}
          yMax={5}
          A={{ name: 'A', x: 1, y: 1, dx: -14, dy: 14 }}
          B={{ name: 'B', x: 5, y: 1, dx: 6, dy: 14 }}
          C={{ name: 'C', x: 5, y: 4, dx: 6, dy: -6 }}
          hideD={true}
          ariaText="Téglalap három adott csúcsa: A, B és C"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal6-e-6',
      question: `Egy négyzet három csúcsa $A(-2; 0)$, $B(2; 0)$ és $C(2; 4)$. Melyik a $D$ csúcs?`,
      options: ['$(-2; 2)$', '$(-2; 4)$', '$(0; 4)$', '$(4; -2)$'],
      correctAnswer: 1,
      explanation: `A $D$ pont $x$-koordinátája $A$-éval egyezik meg ($-2$), $y$-koordinátája $C$-ével ($4$), tehát $D(-2; 4)$.`,
      questionTypeBadge: 'Hiányzó csúcs',
    },
    {
      id: 'kal6-e-7',
      question: `Egy tengelypárhuzamos téglalap három csúcsa $A(-3; -2)$, $B(2; -2)$ és $C(2; 3)$. Melyik síknegyedbe esik a $D$ csúcs?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 1,
      explanation: `A hiányzó csúcs $D(-3; 3)$. Mivel $x < 0$ és $y > 0$, a $D$ pont a II. síknegyedben található.`,
      questionTypeBadge: 'Síknegyed és csúcs',
    },
    {
      id: 'kal6-e-8',
      question: `Hány területegység az $A(0; 0)$, $B(5; 0)$ és $C(0; 4)$ csúcsú derékszögű háromszög területe?`,
      options: ['$9\\text{ területegység}$', '$10\\text{ területegység}$', '$18\\text{ területegység}$', '$20\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Az $AB = 5$ és $AC = 4$ befogók a tengelyekre esnek, így a terület $T = \\frac{5 \\cdot 4}{2} = 10\\text{ területegység}$.`,
      questionTypeBadge: 'Háromszög területe',
    },
    {
      id: 'kal6-e-9',
      question: `Melyik pont alkot az $A(2; -1)$ ponttal pontosan $5$ egység hosszú **vízszintes** szakaszt?`,
      options: ['$(2; 4)$', '$(7; -1)$', '$(5; -1)$', '$(-2; -1)$'],
      correctAnswer: 1,
      explanation: `A vízszintes szakaszon az $y$-koordináta marad $-1$, az $x$-koordináta $5$-tel változik: $2 + 5 = 7$, tehát $(7; -1)$.`,
      questionTypeBadge: 'Szakasz hossza',
    },
    {
      id: 'kal6-e-10',
      question: `Egy négyzet csúcsai $A(-1; -1)$, $B(2; -1)$, $C(2; 2)$ és $D(-1; 2)$. Hány egység a kerülete?`,
      options: ['$6\\text{ egység}$', '$9\\text{ egység}$', '$12\\text{ egység}$', '$16\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `A négyzet oldalhossza $2 - (-1) = 3\\text{ egység}$, így a kerülete $K = 4 \\cdot 3 = 12\\text{ egység}$.`,
      questionTypeBadge: 'Négyzet kerülete',
    },
  ],

  medium: [
    {
      id: 'kal6-m-1',
      question: `Hány területegység az $A(-4; -3)$, $B(2; -3)$, $C(2; 2)$, $D(-4; 2)$ csúcsú téglalap területe?`,
      options: ['$22\\text{ területegység}$', '$25\\text{ területegység}$', '$30\\text{ területegység}$', '$36\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `Szélessége $2 - (-4) = 6\\text{ egység}$, magassága $2 - (-3) = 5\\text{ egység}$, így $T = 6 \\cdot 5 = 30\\text{ területegység}$.`,
      questionTypeBadge: 'Téglalap területe',
    },
    {
      id: 'kal6-m-2',
      question: `Az ábrán látható tengelypárhuzamos L-alakzat csúcsai $(0; 0)$, $(5; 0)$, $(5; 2)$, $(2; 2)$, $(2; 4)$ és $(0; 4)$. Hány területegység a területe?`,
      options: ['$12\\text{ területegység}$', '$14\\text{ területegység}$', '$16\\text{ területegység}$', '$20\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Osszuk ketté az $x = 2$ függőleges vonallal: a bal oldali rész $2 \\cdot 4 = 8$, a jobb oldali rész $3 \\cdot 2 = 6$, összesen $8 + 6 = 14\\text{ területegység}$.`,
      questionTypeBadge: 'L-alakzat területe',
      figure: (
        <CompositeRectGridFigure
          xMin={-1}
          xMax={6}
          yMin={-1}
          yMax={5}
          points={[
            { name: '', x: 0, y: 0 },
            { name: '', x: 5, y: 0 },
            { name: '', x: 5, y: 2 },
            { name: '', x: 2, y: 2 },
            { name: '', x: 2, y: 4 },
            { name: '', x: 0, y: 4 },
          ]}
          hideLengths={true}
          ariaText="Tengelypárhuzamos L-alakzat a koordináta-rendszerben"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal6-m-3',
      question: `Egy tengelypárhuzamos L-alakzat csúcsai sorban $(1; 1)$, $(6; 1)$, $(6; 3)$, $(4; 3)$, $(4; 5)$ és $(1; 5)$. Hány egység a **kerülete**?`,
      options: ['$14\\text{ egység}$', '$16\\text{ egység}$', '$18\\text{ egység}$', '$20\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Haladjunk körbe az oldalakon: $5 + 2 + 2 + 2 + 3 + 4 = 18\\text{ egység}$.`,
      questionTypeBadge: 'L-alakzat kerülete',
    },
    {
      id: 'kal6-m-4',
      question: `Hány területegység az $A(-2; -1)$, $B(4; -1)$, $C(4; 3)$ csúcsú háromszög területe?`,
      options: ['$10\\text{ területegység}$', '$12\\text{ területegység}$', '$18\\text{ területegység}$', '$24\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Az $AB$ oldal vízszintes ($6\\text{ egység}$), a $BC$ oldal függőleges ($4\\text{ egység}$), tehát derékszögű háromszög: $T = \\frac{6 \\cdot 4}{2} = 12\\text{ területegység}$.`,
      questionTypeBadge: 'Háromszög területe',
    },
    {
      id: 'kal6-m-5',
      question: `Az $A(-1; 2)$, $B(5; 2)$ és $C(2; 7)$ csúcsú háromszög $AB$ alapja vízszintes. Hány területegység a háromszög?`,
      options: ['$12\\text{ területegység}$', '$15\\text{ területegység}$', '$18\\text{ területegység}$', '$30\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Az $AB$ alap hossza $5 - (-1) = 6\\text{ egység}$. A $C(2; 7)$ csúcs magassága az $y = 2$ egyenestől $7 - 2 = 5\\text{ egység}$. Így $T = \\frac{6 \\cdot 5}{2} = 15\\text{ területegység}$.`,
      questionTypeBadge: 'Háromszög területe',
    },
    {
      id: 'kal6-m-6',
      question: `Egy tengelypárhuzamos téglalap három csúcsa $P(-3; 4)$, $Q(-3; -1)$ és $R(4; -1)$. Hány területegység a téglalap területe?`,
      options: ['$24\\text{ területegység}$', '$28\\text{ területegység}$', '$35\\text{ területegység}$', '$42\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `A $PQ$ oldal függőleges: $4 - (-1) = 5\\text{ egység}$. A $QR$ oldal vízszintes: $4 - (-3) = 7\\text{ egység}$. Terület: $T = 5 \\cdot 7 = 35\\text{ területegység}$.`,
      questionTypeBadge: 'Téglalap területe',
    },
    {
      id: 'kal6-m-7',
      question: `Az ábrán látható $ABC$ derékszögű háromszög csúcsai $A(0; 0)$, $B(6; 0)$ és $C(0; 5)$. Hány területegység a területe?`,
      options: ['$11\\text{ területegység}$', '$15\\text{ területegység}$', '$20\\text{ területegység}$', '$30\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `A két befogó hossza $6$ és $5$ egység, ezért $T = \\frac{6 \\cdot 5}{2} = 15\\text{ területegység}$.`,
      questionTypeBadge: 'Háromszög területe',
      figure: (
        <PolygonGridFigure
          xMin={-1}
          xMax={7}
          yMin={-1}
          yMax={6}
          points={[
            { name: 'A', x: 0, y: 0, dx: -18, dy: -6 },
            { name: 'B', x: 6, y: 0, dx: 6, dy: 14 },
            { name: 'C', x: 0, y: 5, dx: -14, dy: -6 },
          ]}
          ariaText="Derékszögű ABC háromszög a tengelyek mentén"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal6-m-8',
      question: `Egy tengelypárhuzamos négyzet két szemközti csúcsa $A(-2; 1)$ és $C(3; 6)$. Hány területegység a négyzet területe?`,
      options: ['$16\\text{ területegység}$', '$20\\text{ területegység}$', '$25\\text{ területegység}$', '$36\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `A szemközti csúcsok $x$-különbsége $3 - (-2) = 5$, $y$-különbsége $6 - 1 = 5$, tehát a négyzet oldala $5\\text{ egység}$. Területe: $5 \\cdot 5 = 25\\text{ területegység}$.`,
      questionTypeBadge: 'Négyzet területe',
    },
    {
      id: 'kal6-m-9',
      question: `Az $A(-5; 2)$, $B(1; 2)$ és $C(1; -3)$ csúcsok egy tengelypárhuzamos téglalap három csúcsai. Mi a negyedik csúcs koordinátája?`,
      options: ['$(-5; -3)$', '$(-3; -5)$', '$(1; -5)$', '$(-5; 3)$'],
      correctAnswer: 0,
      explanation: `Az $x$-ek közül az $1$ szerepel kétszer, a $-5$ egyszer; az $y$-ok közül a $2$ kétszer, a $-3$ egyszer. Tehát $D(-5; -3)$.`,
      questionTypeBadge: 'Hiányzó csúcs',
    },
    {
      id: 'kal6-m-10',
      question: `Egy $A(1; 1)$, $B(7; 1)$, $C(7; y)$, $D(1; y)$ csúcsú téglalap területe $24$ területegység, és $y > 1$. Mennyi az $y$ értéke?`,
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 1,
      explanation: `Az $AB$ alap $7 - 1 = 6\\text{ egység}$ hosszú. A $24$ területhez a magasság $24 : 6 = 4\\text{ egység}$, így $y = 1 + 4 = 5$.`,
      questionTypeBadge: 'Hiányzó koordináta',
    },
  ],

  hard: [
    {
      id: 'kal6-h-1',
      question: `Egy tengelypárhuzamos négyzet egyik oldala $A(-3; -2)$ és $B(2; -2)$ között húzódik. Ha a négyzet az $AB$ szakasz **fölött** helyezkedik el, melyik lesz a $C$ csúcs (amely $B$-vel szomszédos)?`,
      options: ['$(2; 2)$', '$(2; 3)$', '$(3; 2)$', '$(-3; 3)$'],
      correctAnswer: 1,
      explanation: `Az $AB$ oldal hossza $2 - (-3) = 5\\text{ egység}$. Mivel a négyzet az $AB$ fölött van, $B(2; -2)$-ből $5$ egységet lépünk felfelé: $C(2; -2 + 5) = (2; 3)$.`,
      questionTypeBadge: 'Négyzet csúcsa',
    },
    {
      id: 'kal6-h-2',
      question: `Egy tengelypárhuzamos téglalap kerülete $22$ egység. Két szomszédos csúcsa $A(-2; 1)$ és $B(5; 1)$, a $C$ csúcs pedig az I. síknegyedben van ($y > 0$). Mik a $C$ csúcs koordinátái?`,
      options: ['$(5; 4)$', '$(5; 5)$', '$(5; 8)$', '$(4; 5)$'],
      correctAnswer: 1,
      explanation: `Az $AB$ oldal hossza $5 - (-2) = 7\\text{ egység}$. A félkerület $22 : 2 = 11$, ezért a másik oldal $11 - 7 = 4\\text{ egység}$. Mivel $C$ felfelé van ($y > 0$), $y_C = 1 + 4 = 5$, azaz $C(5; 5)$.`,
      questionTypeBadge: 'Kerület és csúcs',
    },
    {
      id: 'kal6-h-3',
      question: `Egy T-alakú sokszög csúcsai sorban: $(0; 0)$, $(6; 0)$, $(6; 2)$, $(4; 2)$, $(4; 5)$, $(2; 5)$, $(2; 2)$, $(0; 2)$. Hány területegység a területe?`,
      options: ['$15\\text{ területegység}$', '$16\\text{ területegység}$', '$18\\text{ területegység}$', '$20\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `Vágjuk ketté az $y = 2$ vonalnál: az alsó téglalap $6 \\cdot 2 = 12$, a felső téglalap ($x$: $2$-től $4$-ig, $y$: $2$-től $5$-ig) $2 \\cdot 3 = 6$, összesen $12 + 6 = 18\\text{ területegység}$.`,
      questionTypeBadge: 'Összetett alakzat',
    },
    {
      id: 'kal6-h-4',
      question: `Az ábrán látható lépcsőzetes sokszög csúcsai $(0; 0)$, $(5; 0)$, $(5; 2)$, $(3; 2)$, $(3; 4)$, $(1; 4)$, $(1; 2)$, $(0; 2)$. Hány egység az alakzat **kerülete**?`,
      options: ['$14\\text{ egység}$', '$16\\text{ egység}$', '$18\\text{ egység}$', '$20\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `Adjuk össze a külső oldalakat sorban: $5 + 2 + 2 + 2 + 2 + 2 + 1 + 2 = 18\\text{ egység}$.`,
      questionTypeBadge: 'Lépcsős kerület',
      figure: (
        <CompositeRectGridFigure
          xMin={-1}
          xMax={6}
          yMin={-1}
          yMax={5}
          points={[
            { name: '', x: 0, y: 0 },
            { name: '', x: 5, y: 0 },
            { name: '', x: 5, y: 2 },
            { name: '', x: 3, y: 2 },
            { name: '', x: 3, y: 4 },
            { name: '', x: 1, y: 4 },
            { name: '', x: 1, y: 2 },
            { name: '', x: 0, y: 2 },
          ]}
          hideLengths={true}
          ariaText="Lépcsőzetes tengelypárhuzamos sokszög a koordináta-rendszerben"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal6-h-5',
      question: `Egy ötszög csúcsai sorban $A(-1; 0)$, $B(5; 0)$, $C(5; 3)$, $D(2; 6)$ és $E(-1; 3)$. Hány területegység az ötszög területe?`,
      options: ['$21\\text{ területegység}$', '$24\\text{ területegység}$', '$27\\text{ területegység}$', '$30\\text{ területegység}$'],
      correctAnswer: 2,
      explanation: `Bontsuk ketté az $EC$ ($y = 3$) vonallal: az alsó $ABCE$ téglalap $6 \\cdot 3 = 18$, a felső $ECD$ háromszög alapja $6$, magassága $6 - 3 = 3$, így $\\frac{6 \\cdot 3}{2} = 9$. Összesen $18 + 9 = 27\\text{ területegység}$.`,
      questionTypeBadge: 'Összetett alakzat',
    },
    {
      id: 'kal6-h-6',
      question: `Az $A(0; 0)$, $B(6; 0)$, $C(6; 5)$, $D(0; 5)$ téglalap jobb felső sarkából kivágunk egy $2$ egység oldalú kis négyzetet. Mennyi lesz a megmaradó L-alakzat kerülete és területe?`,
      options: [
        'Kerület: $20$, terület: $26$',
        'Kerület: $22$, terület: $26$',
        'Kerület: $18$, terület: $26$',
        'Kerület: $22$, terület: $28$',
      ],
      correctAnswer: 1,
      explanation: `A terület $6 \\cdot 5 - 2 \\cdot 2 = 30 - 4 = 26\\text{ területegység}$. A sarok kivágásával a kerület nem változik (két $2$-es külső szakasz helyett két $2$-es belső szakasz lesz): $K = 2 \\cdot (6 + 5) = 22\\text{ egység}$.`,
      questionTypeBadge: 'Kivágott sarok',
    },
    {
      id: 'kal6-h-7',
      question: `Egy háromszög két csúcsa $A(-3; -1)$ és $B(5; -1)$, a harmadik csúcsa pedig a $C(2; 4)$ pont. Hány területegység az $ABC$ háromszög?`,
      options: ['$16\\text{ területegység}$', '$20\\text{ területegység}$', '$24\\text{ területegység}$', '$40\\text{ területegység}$'],
      correctAnswer: 1,
      explanation: `Az $AB$ alap vízszintes: hossza $5 - (-3) = 8\\text{ egység}$. A $C$ pont $y$-koordinátája $4$, így a magasság $4 - (-1) = 5\\text{ egység}$. Terület: $T = \\frac{8 \\cdot 5}{2} = 20\\text{ területegység}$.`,
      questionTypeBadge: 'Háromszög területe',
    },
    {
      id: 'kal6-h-8',
      question: `Az ábrán egy négyzet három csúcsa $A(-3; -2)$, $B(2; -2)$ és $C(2; 3)$. Mi a $D$ csúcs koordinátája?`,
      options: ['$(-3; 3)$', '$(-2; 3)$', '$(3; -3)$', '$(-3; 2)$'],
      correctAnswer: 0,
      explanation: `Mindkét adott oldal $5$ egység hosszú ($2 - (-3) = 5$ és $3 - (-2) = 5$). A hiányzó $D$ csúcs $x$-e $-3$, $y$-ja $3$, tehát $D(-3; 3)$.`,
      questionTypeBadge: 'Hiányzó csúcs',
      figure: (
        <MissingVertexFigure
          xMin={-4}
          xMax={3}
          yMin={-3}
          yMax={4}
          A={{ name: 'A', x: -3, y: -2, dx: -14, dy: 14 }}
          B={{ name: 'B', x: 2, y: -2, dx: 6, dy: 14 }}
          C={{ name: 'C', x: 2, y: 3, dx: 6, dy: -6 }}
          hideD={true}
          ariaText="Négyzet három adott csúcsa: A, B és C"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kal6-h-9',
      question: `Egy tengelypárhuzamos téglalap csúcsai $A(-4; 1)$, $B(x; 1)$, $C(x; 5)$ és $D(-4; 5)$, ahol $x > -4$. Ha a téglalap kerülete $20$ egység, mennyi az $x$ értéke?`,
      options: ['$1$', '$2$', '$4$', '$6$'],
      correctAnswer: 1,
      explanation: `A függőleges oldal hossza $5 - 1 = 4\\text{ egység}$. A félkerület $20 : 2 = 10$, tehát a vízszintes oldal $10 - 4 = 6\\text{ egység}$. Így $x = -4 + 6 = 2$.`,
      questionTypeBadge: 'Kerületből csúcs',
    },
    {
      id: 'kal6-h-10',
      question: `Az $A(1; 1)$, $B(7; 1)$ és $C(1; y)$ ($y > 1$) csúcsú derékszögű háromszög területe $15$ területegység. Mennyi az $y$ értéke?`,
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 2,
      explanation: `Az $AB$ befogó hossza $7 - 1 = 6\\text{ egység}$. Mivel $T = \\frac{6 \\cdot (y - 1)}{2} = 15$, ezért $3 \\cdot (y - 1) = 15 \\implies y - 1 = 5 \\implies y = 6$.`,
      questionTypeBadge: 'Területből csúcs',
    },
  ],

  cheatSheets: [
    {
      title: 'Tengelypárhuzamos szakaszok hossza',
      items: [
        '**Vízszintes** ($y_1 = y_2$): a hossz a két $x$-koordináta különbsége (nagyobb $-$ kisebb).',
        '**Függőleges** ($x_1 = x_2$): a hossz a két $y$-koordináta különbsége (nagyobb $-$ kisebb).',
        'Vigyázat: mindig a **négyzetközöket** számold, ne a rácspontokat!',
      ],
    },
    {
      title: 'Téglalap és négyzet hiányzó csúcsa',
      items: [
        'Tengelypárhuzamos téglalap 4 csúcsában csak **2 különböző $x$** és **2 különböző $y$** szerepel, mindkettő kétszer.',
        'A 3 adott csúcs közül amelyik $x$ és amelyik $y$ csak egyszer szerepel, az adja a 4. csúcsot!',
        'Négyzetnél ellenőrizd, hogy a szélesség és a magasság megegyezzen.',
      ],
    },
    {
      title: 'Kerület és terület a rácson',
      items: [
        'Téglalap: $K = 2 \\cdot (a + b)$, $T = a \\cdot b$. Derékszögű háromszög: $T = \\frac{a \\cdot b}{2}$.',
        '**L-alakzat területe:** bontsd fel két téglalapra egy vágóvonallal, és add össze a területeiket!',
        '**L-alakzat kerülete:** csak a külső határvonal oldalait add össze (a belső vágóvonalat ne)!',
      ],
    },
  ],
};
