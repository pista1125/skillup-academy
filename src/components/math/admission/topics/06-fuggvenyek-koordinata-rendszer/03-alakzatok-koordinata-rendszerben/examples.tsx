import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositeRectGridFigure,
  EnclosingBoxAreaFigure,
  GivenAreaSolutionsFigure,
  MissingVertexFigure,
  PolygonGridFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const alakzatokKoordExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az alakzatok koordináta-rendszerbeli feladataiban a **téglalap és négyzet hiányzó negyedik csúcsát**, a **vízszintes és függőleges oldalhosszakat**, valamint az egyszerű **tengelypárhuzamos sokszögek (L-alakzatok, kivágott sarkú téglalapok, derékszögű háromszögek) kerületét és területét** kérdezik.`,
    typicalTasks: [
      'Adott egy téglalap három csúcsa: $A(-2; 1)$, $B(4; 1)$, $C(4; 5)$. Határozd meg a $D$ csúcs koordinátáit, majd számítsd ki a kerületét és a területét!',
      'Számítsd ki az ábrán látható tengelypárhuzamos L- vagy U-alakzat területét és kerületét!',
      'Hány területegység az $A(1; 1)$, $B(7; 1)$, $C(1; 5)$ csúcsú derékszögű háromszög?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbelin az 5. feladat klasszikus elemei közé tartozik a **rácssokszög területének kiszámítása** (befoglaló téglalappal vagy darabolással), a **ferde négyzet, paralelogramma, rombusz vagy deltoid hiányzó csúcsának meghatározása**, az **átlók metszéspontja**, valamint az **adott területű alakzat több lehetséges csúcsának** megtalálása.`,
    typicalTasks: [
      'Számítsd ki az $A(-3; 1)$, $B(3; -2)$, $C(1; 4)$ csúcsú háromszög területét befoglaló téglalap segítségével!',
      'Add meg a $D$ pont koordinátáit úgy, hogy az $ABCD$ négyszög paralelogramma, ferde négyzet vagy deltoid legyen!',
      'Adott az $A(-2; 1)$ és $B(4; 1)$ alap. Keresd meg az $y$-tengelyen az összes olyan $C$ pontot, amelyre $T_{ABC} = 15$!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Tengelypárhuzamos oldalhosszak és kerület negatív koordinátákkal',
    difficulty: 1,
    basedOn: 'Alakzatok ábrázolása és tengelypárhuzamos oldalhosszak a rácson',
    problem: `Egy téglalap csúcsai $A(-4; -2)$, $B(3; -2)$, $C(3; 2)$ és $D(-4; 2)$.
a) Számítsd ki az $AB$ és $BC$ oldalak hosszát!
b) Hány egység a téglalap kerülete?`,
    steps: [
      {
        text: `**a)** Az $A(-4; -2)$ és $B(3; -2)$ pontok $y$-koordinátája azonos ($-2$), tehát $AB$ vízszintes. Hossza a két $x$-koordináta különbsége:
$$AB = 3 - (-4) = 3 + 4 = 7\\text{ egység}$$`,
      },
      {
        text: `A $B(3; -2)$ és $C(3; 2)$ pontok $x$-koordinátája azonos ($3$), tehát $BC$ függőleges. Hossza a két $y$-koordináta különbsége:
$$BC = 2 - (-2) = 2 + 2 = 4\\text{ egység}$$`,
      },
      {
        text: `**b)** A téglalap kerülete: $K = 2 \\cdot (7 + 4) = 2 \\cdot 11 = 22\\text{ egység}$.`,
      },
    ],
    answer: `a) $AB = 7\\text{ egység}$, $BC = 4\\text{ egység}$; b) $K = 22\\text{ egység}$.`,
  },
  {
    type: 'example',
    title: 'Téglalap hiányzó csúcsa, kerülete és területe',
    difficulty: 1,
    basedOn: 'Téglalap és négyzet hiányzó csúcsa (tengelypárhuzamos eset)',
    problem: `Egy tengelypárhuzamos $ABCD$ téglalap három csúcsa $A(-3; -1)$, $B(3; -1)$ és $C(3; 3)$.
a) Határozd meg a $D$ csúcs koordinátáit!
b) Hány egység a téglalap kerülete, és hány területegység a területe?`,
    steps: [
      {
        text: `**a)** Keressük meg az ismétlődő és az egyszer szereplő koordinátákat! Az $x$-ek között a $3$ kétszer szerepel ($B$-ben és $C$-ben), a $-3$ csak egyszer ($A$-ban). Az $y$-ok között a $-1$ kétszer szerepel ($A$-ban és $B$-ben), a $3$ csak egyszer ($C$-ben). Tehát $D(-3; 3)$.`,
        figure: (
          <MissingVertexFigure
            xMin={-4}
            xMax={4}
            yMin={-2}
            yMax={4}
            A={{ name: 'A', x: -3, y: -1, dx: -44, dy: 14, showCoord: true }}
            B={{ name: 'B', x: 3, y: -1, dx: 6, dy: 14, showCoord: true }}
            C={{ name: 'C', x: 3, y: 3, dx: 6, dy: -6, showCoord: true }}
            hideD={true}
            ariaText="Három adott csúcs: A, B, C a téglalaphoz"
          />
        ),
      },
      {
        text: `**b)** A vízszintes $AB$ oldal hossza: $3 - (-3) = 6\\text{ egység}$. A függőleges $BC$ oldal hossza: $3 - (-1) = 4\\text{ egység}$.`,
      },
      {
        text: `Kerület: $K = 2 \\cdot (6 + 4) = 20\\text{ egység}$. Terület: $T = 6 \\cdot 4 = 24\\text{ területegység}$.`,
      },
    ],
    answer: `a) $D(-3; 3)$; b) $K = 20\\text{ egység}$, $T = 24\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög területe tengelypárhuzamos befogókkal',
    difficulty: 1,
    basedOn: 'Tengelypárhuzamos téglalap, négyzet és derékszögű háromszög területe',
    levels: HATODIK,
    problem: `Az $ABC$ háromszög csúcsai $A(-1; 1)$, $B(5; 1)$ és $C(-1; 5)$. Hány területegység a háromszög területe?`,
    steps: [
      {
        text: `Figyeljük meg a koordinátákat: $A$ és $B$ $y$-ja egyaránt $1$ (vízszintes oldal), míg $A$ és $C$ $x$-e egyaránt $-1$ (függőleges oldal). Tehát az $A$ csúcsnál **derékszög** van!`,
        figure: (
          <PolygonGridFigure
            xMin={-2}
            xMax={6}
            yMin={0}
            yMax={6}
            points={[
              { name: 'A', x: -1, y: 1, dx: -44, dy: 14, showCoord: true },
              { name: 'B', x: 5, y: 1, dx: 6, dy: 14, showCoord: true },
              { name: 'C', x: -1, y: 5, dx: -44, dy: -6, showCoord: true },
            ]}
            rightAngles={[{ x: -1, y: 1, to1: [5, 1], to2: [-1, 5], size: 15 }]}
            sideLabels={[
              { x: 2, y: 1, dy: 14, text: '6 egység' },
              { x: -1, y: 3, dx: -30, text: '4 egység' },
            ]}
            ariaText="Tengelypárhuzamos befogójú derékszögű háromszög"
          />
        ),
      },
      {
        text: `A két befogó hossza: $AB = 5 - (-1) = 6\\text{ egység}$ és $AC = 5 - 1 = 4\\text{ egység}$.`,
      },
      {
        text: `A háromszög területe a $6 \\times 4$-es téglalap fele: $T = \\frac{6 \\cdot 4}{2} = 12\\text{ területegység}$.`,
      },
    ],
    answer: `$12\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Ferde háromszög területe befoglaló téglalappal',
    difficulty: 1,
    basedOn: 'Általános rács-háromszög területe: a befoglaló téglalap módszere',
    levels: NYOLCADIK,
    problem: `Határozd meg az $A(-2; 0)$, $B(3; 1)$ és $C(0; 4)$ csúcsú háromszög területét a koordináta-rendszerben!`,
    steps: [
      {
        text: `Olvassuk le a csúcsok szélső értékeit: $x$ értékei $-2$-től $3$-ig tartanak ($5\\text{ egység}$ széles), $y$ értékei $0$-tól $4$-ig ($4\\text{ egység}$ magas). A befoglaló téglalap területe: $T_{\\text{téglalap}} = 5 \\cdot 4 = 20\\text{ területegység}$.`,
        figure: (
          <EnclosingBoxAreaFigure
            xMin={-3}
            xMax={4}
            yMin={-1}
            yMax={5}
            polygon={[
              { name: 'A', x: -2, y: 0, dx: -42, dy: 14, showCoord: true },
              { name: 'B', x: 3, y: 1, dx: 6, dy: 14, showCoord: true },
              { name: 'C', x: 0, y: 4, dx: 6, dy: -6, showCoord: true },
            ]}
            box={{ x1: -2, y1: 0, x2: 3, y2: 4 }}
            cornerTriangles={[
              { points: [[-2, 0], [3, 0], [3, 1]], label: 'T₁', labelPos: [2.2, 0.3], fill: 'rgba(245, 158, 11, 0.22)' },
              { points: [[3, 1], [3, 4], [0, 4]], label: 'T₂', labelPos: [2.1, 3.1], fill: 'rgba(225, 29, 72, 0.14)' },
              { points: [[-2, 0], [-2, 4], [0, 4]], label: 'T₃', labelPos: [-1.3, 3.1], fill: 'rgba(5, 150, 105, 0.16)' },
            ]}
            boxLabels={{ widthText: '5 egység', heightText: '4 egység' }}
            ariaText="Ferde ABC háromszög befoglaló téglalappal"
          />
        ),
      },
      {
        text: `Számoljuk ki a három sarok-derékszögű háromszög területét:
- $T_1 = \\frac{5 \\cdot 1}{2} = 2{,}5$ (jobb alul)
- $T_2 = \\frac{3 \\cdot 3}{2} = 4{,}5$ (jobb felül)
- $T_3 = \\frac{2 \\cdot 4}{2} = 4$ (bal felül)`,
      },
      {
        text: `Vonjuk ki őket a befoglaló téglalapból: $T = 20 - (2{,}5 + 4{,}5 + 4) = 20 - 11 = 9\\text{ területegység}$.`,
      },
    ],
    answer: `$9\\text{ területegység}$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'L-alakzat felbontása és kerületének kiszámítása',
    difficulty: 2,
    basedOn: 'Összetett rácssokszögek területe (feldarabolás vs. levágás)',
    levels: HATODIK,
    problem: `Egy sokszög csúcsai sorban: $A(-2; 0)$, $B(4; 0)$, $C(4; 2)$, $D(1; 2)$, $E(1; 5)$, $F(-2; 5)$.
a) Számítsd ki a sokszög területét két téglalapra bontással!
b) Hány egység a sokszög kerülete?`,
    steps: [
      {
        text: `**a)** Rajzoljuk be az $x = 1$ függőleges osztóvonalat $D(1; 2)$-től a $(1; 0)$ pontig! Így két téglalapot kapunk:
- Bal oldali téglalap ($x$: $-2$-től $1$-ig, $y$: $0$-tól $5$-ig): szélessége $1 - (-2) = 3$, magassága $5 - 0 = 5$, területe $T_1 = 3 \\cdot 5 = 15$.
- Jobb oldali téglalap ($x$: $1$-től $4$-ig, $y$: $0$-tól $2$-ig): szélessége $4 - 1 = 3$, magassága $2 - 0 = 2$, területe $T_2 = 3 \\cdot 2 = 6$.`,
        figure: (
          <CompositeRectGridFigure
            xMin={-3}
            xMax={5}
            yMin={-1}
            yMax={6}
            points={[
              { name: 'A', x: -2, y: 0, dx: -14, dy: 14 },
              { name: 'B', x: 4, y: 0, dx: 6, dy: 14 },
              { name: 'C', x: 4, y: 2, dx: 6, dy: -6 },
              { name: 'D', x: 1, y: 2, dx: 6, dy: -6 },
              { name: 'E', x: 1, y: 5, dx: 6, dy: -6 },
              { name: 'F', x: -2, y: 5, dx: -14, dy: -6 },
            ]}
            splitLines={[{ x1: 1, y1: 0, x2: 1, y2: 2 }]}
            regionLabels={[
              { x: -0.5, y: 2.5, text: '3·5 = 15' },
              { x: 2.5, y: 1, text: '3·2 = 6' },
            ]}
            ariaText="L-alakzat két téglalapra bontva"
          />
        ),
      },
      {
        text: `A teljes terület a két rész összege: $T = 15 + 6 = 21\\text{ területegység}$.`,
      },
      {
        text: `**b)** Haladjunk körbe a külső oldalakon: $AB = 6$, $BC = 2$, $CD = 3$, $DE = 3$, $EF = 3$, $FA = 5$. Összegezve: $K = 6 + 2 + 3 + 3 + 3 + 5 = 22\\text{ egység}$.`,
      },
    ],
    answer: `a) $21\\text{ területegység}$; b) $22\\text{ egység}$.`,
  },
  {
    type: 'example',
    title: 'Négyzet hiányzó csúcsa és oldalhossz-ellenőrzés',
    difficulty: 2,
    basedOn: 'Téglalap és négyzet hiányzó csúcsa (tengelypárhuzamos eset)',
    levels: HATODIK,
    problem: `Az $A(-4; -2)$, $B(1; -2)$ és $C(1; 3)$ pontok egy négyzet három csúcsai.
a) Add meg a negyedik csúcs ($D$) koordinátáit!
b) Ellenőrizd az oldalhosszakat, majd számítsd ki a négyzet kerületét és területét!`,
    steps: [
      {
        text: `**a)** A tengelypárhuzamos szabály alapján: az $x$-ek között az $1$ kétszer, a $-4$ egyszer szerepel; az $y$-ok között a $-2$ kétszer, a $3$ egyszer szerepel. Tehát $D(-4; 3)$.`,
      },
      {
        text: `**b)** Az $AB$ oldal hossza $1 - (-4) = 5\\text{ egység}$, a $BC$ oldal hossza $3 - (-2) = 5\\text{ egység}$. Mindkettő $5$, tehát valóban négyzet!`,
      },
      {
        text: `Kerület: $K = 4 \\cdot 5 = 20\\text{ egység}$. Terület: $T = 5 \\cdot 5 = 25\\text{ területegység}$.`,
      },
    ],
    answer: `a) $D(-4; 3)$; b) $K = 20\\text{ egység}$, $T = 25\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Paralelogramma hiányzó csúcsa és területe',
    difficulty: 2,
    basedOn: 'Ferde oldalú négyzet és paralelogramma hiányzó csúcsa (vektoros / lépcsőzős módszer)',
    levels: NYOLCADIK,
    problem: `Az $ABCD$ paralelogramma három adott csúcsa $A(-2; -1)$, $B(3; -1)$ és $C(5; 3)$.
a) Határozd meg a $D$ csúcs koordinátáit!
b) Hány területegység az $ABCD$ paralelogramma területe?`,
    steps: [
      {
        text: `**a)** A $B(3; -1)$ pontból $A(-2; -1)$-be az eltolás: $5$ egység balra, $0$ egység fel/le. Ugyanezt a lépést megtéve $C(5; 3)$-ból: $D(5 - 5;\\ 3 + 0) = D(0; 3)$. (Képlettel: $D = A + C - B = (-2 + 5 - 3;\\ -1 + 3 - (-1)) = (0; 3)$.)`,
        figure: (
          <MissingVertexFigure
            xMin={-3}
            xMax={6}
            yMin={-2}
            yMax={4}
            A={{ name: 'A', x: -2, y: -1, dx: -44, dy: 14, showCoord: true }}
            B={{ name: 'B', x: 3, y: -1, dx: 6, dy: 14, showCoord: true }}
            C={{ name: 'C', x: 5, y: 3, dx: 6, dy: -6, showCoord: true }}
            D={{ name: 'D', x: 0, y: 3, dx: -38, dy: -8, showCoord: true }}
            showSteps={true}
            stepLabelBA="(-5; 0)"
            stepLabelCD="(-5; 0)"
            ariaText="ABCD paralelogramma D csúcsa lépésazonossággal"
          />
        ),
      },
      {
        text: `**b)** Az $AB$ alap vízszintes: hossza $a = 3 - (-2) = 5\\text{ egység}$. A $CD$ oldal az $y = 3$ egyenesen fekszik, az $AB$ az $y = -1$ egyenesen, így a magasság $m = 3 - (-1) = 4\\text{ egység}$.`,
      },
      {
        text: `A paralelogramma területe: $T = a \\cdot m = 5 \\cdot 4 = 20\\text{ területegység}$.`,
      },
    ],
    answer: `a) $D(0; 3)$; b) $20\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Ferde oldalú négyzet hiányzó csúcsai lépcsőzéssel',
    difficulty: 2,
    basedOn: 'Ferde oldalú négyzet és paralelogramma hiányzó csúcsa (vektoros / lépcsőzős módszer)',
    levels: NYOLCADIK,
    problem: `Az $ABCD$ ferde oldalú négyzet két szomszédos csúcsa $A(1; 0)$ és $B(4; 2)$, a $C$ és $D$ csúcsok pedig az $AB$ szakasz fölött (pozitív $y$-irányban) helyezkednek el.
a) Add meg a $C$ és $D$ csúcsok koordinátáit!
b) Hány területegység a négyzet területe?`,
    steps: [
      {
        text: `**a)** Az $A(1; 0) \\to B(4; 2)$ eltolás: $3$ jobbra és $2$ fel, azaz $(+3; +2)$. A felfelé merőleges, ugyanakkora oldal lépéséhez cseréljük fel a számokat és tegyünk mínuszt az első elé: $(-2; +3)$ ($2$ balra, $3$ fel)!`,
        figure: (
          <PolygonGridFigure
            xMin={-2}
            xMax={5}
            yMin={-1}
            yMax={6}
            points={[
              { name: 'A', x: 1, y: 0, dx: 6, dy: 14, showCoord: true },
              { name: 'B', x: 4, y: 2, dx: 6, dy: 10, showCoord: true },
              { name: 'C', x: 2, y: 5, dx: 6, dy: -6, showCoord: true, isUnknown: true },
              { name: 'D', x: -1, y: 3, dx: -44, dy: -6, showCoord: true, isUnknown: true },
            ]}
            rightAngles={[{ x: 4, y: 2, to1: [1, 0], to2: [2, 5], size: 15 }]}
            ariaText="Ferde ABCD négyzet C és D csúcsa lépcsőzéssel"
          />
        ),
      },
      {
        text: `Lépjünk $(-2; +3)$-at $B$-ből és $A$-ból is:
- $C(4 - 2;\\ 2 + 3) = C(2; 5)$,
- $D(1 - 2;\\ 0 + 3) = D(-1; 3)$.`,
      },
      {
        text: `**b)** Befoglaló téglalappal: a $5 \\times 5$-ös négyzet ($T = 25$) sarkaiból négy egybevágó, $3 \\times 2$-es derékszögű háromszöget vágunk le: $T = 25 - 4 \\cdot \\frac{3 \\cdot 2}{2} = 25 - 12 = 13\\text{ területegység}$. *(Pitagorasz-tétellel is: $a^2 = 3^2 + 2^2 = 13$.)*`,
      },
    ],
    answer: `a) $C(2; 5)$ és $D(-1; 3)$; b) $13\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Ferde négyszög területe befoglaló téglalappal',
    difficulty: 2,
    basedOn: 'Általános rács-háromszög területe: a befoglaló téglalap módszere',
    levels: NYOLCADIK,
    problem: `Egy négyszög csúcsai $P(-1; 0)$, $Q(2; -2)$, $R(4; 2)$ és $S(0; 4)$. Számítsd ki a $PQRS$ négyszög területét!`,
    steps: [
      {
        text: `Vegyük fel a befoglaló téglalapot: $x$ értékei $-1$-től $4$-ig ($5\\text{ egység}$), $y$ értékei $-2$-től $4$-ig ($6\\text{ egység}$). A téglalap területe: $T_{\\text{téglalap}} = 5 \\cdot 6 = 30\\text{ területegység}$.`,
        figure: (
          <EnclosingBoxAreaFigure
            xMin={-2}
            xMax={5}
            yMin={-3}
            yMax={5}
            polygon={[
              { name: 'P', x: -1, y: 0, dx: -40, dy: 4, showCoord: true },
              { name: 'Q', x: 2, y: -2, dx: 6, dy: 14, showCoord: true },
              { name: 'R', x: 4, y: 2, dx: 6, dy: -4, showCoord: true },
              { name: 'S', x: 0, y: 4, dx: -14, dy: -8, showCoord: true },
            ]}
            box={{ x1: -1, y1: -2, x2: 4, y2: 4 }}
            cornerTriangles={[
              { points: [[-1, 0], [-1, -2], [2, -2]], label: 'T₁ = 3', labelPos: [-0.1, -1.4], fill: 'rgba(245, 158, 11, 0.22)' },
              { points: [[2, -2], [4, -2], [4, 2]], label: 'T₂ = 4', labelPos: [3.4, -0.8], fill: 'rgba(225, 29, 72, 0.14)' },
              { points: [[4, 2], [4, 4], [0, 4]], label: 'T₃ = 4', labelPos: [2.8, 3.3], fill: 'rgba(5, 150, 105, 0.16)' },
              { points: [[-1, 0], [-1, 4], [0, 4]], label: 'T₄ = 2', labelPos: [-0.6, 2.8], fill: 'rgba(79, 70, 229, 0.14)' },
            ]}
            boxLabels={{ widthText: '5 egység', heightText: '6 egység' }}
            ariaText="PQRS négyszög területe befoglaló téglalappal"
          />
        ),
      },
      {
        text: `Számoljuk ki a négy sarokban lévő derékszögű háromszög területét:
- $T_1 = \\frac{3 \\cdot 2}{2} = 3$ (bal alul)
- $T_2 = \\frac{2 \\cdot 4}{2} = 4$ (jobb alul)
- $T_3 = \\frac{4 \\cdot 2}{2} = 4$ (jobb felül)
- $T_4 = \\frac{1 \\cdot 4}{2} = 2$ (bal felül)`,
      },
      {
        text: `A négy levonandó háromszög összege: $3 + 4 + 4 + 2 = 13$. Tehát a négyszög területe: $T = 30 - 13 = 17\\text{ területegység}$.`,
      },
    ],
    answer: `$17\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'Átlók metszéspontja (felezőpont) és középpontosan szimmetrikus téglalap',
    difficulty: 2,
    basedOn: 'Átlók metszéspontja (felezőpont) és szimmetrikus alakzatok a koordináta-rendszerben',
    levels: NYOLCADIK,
    problem: `Egy $ABCD$ téglalap két csúcsa $A(-3; -1)$ és $B(5; -1)$, átlóinak metszéspontja pedig $M(1; 2)$.
a) Határozd meg a $C$ és $D$ csúcsok koordinátáit!
b) Ellenőrizd, hogy $M$ valóban felezőpontja-e mindkét átlónak!`,
    steps: [
      {
        text: `**a)** Mivel a téglalap középpontosan szimmetrikus az $M(1; 2)$ pontra, $C$ az $A$ csúcs tükörképe $M$-re (azaz $M$ az $AC$ felezőpontja):
- $A(-3; -1) \\to M(1; 2)$ eltolás: $(+4; +3)$.
- Ugyanezt továbblépve $M$-ből: $C(1 + 4;\\ 2 + 3) = C(5; 5)$.`,
      },
      {
        text: `Hasonlóan $D$ a $B(5; -1)$ pont tükörképe $M(1; 2)$-re:
- $B(5; -1) \\to M(1; 2)$ eltolás: $(-4; +3)$.
- Továbblépve $M$-ből: $D(1 - 4;\\ 2 + 3) = D(-3; 5)$.`,
      },
      {
        text: `**b) Ellenőrzés felezőpont-képlettel:**
- $AC$ felezőpontja: $\\left(\\frac{-3 + 5}{2};\\ \\frac{-1 + 5}{2}\\right) = (1; 2) = M$ ✓
- $BD$ felezőpontja: $\\left(\\frac{5 + (-3)}{2};\\ \\frac{-1 + 5}{2}\\right) = (1; 2) = M$ ✓`,
      },
    ],
    answer: `a) $C(5; 5)$ és $D(-3; 5)$; b) mindkét átló felezőpontja $(1; 2) = M$.`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Összetett sokszög területe téglalapok és derékszögű háromszög felbontásával',
    difficulty: 3,
    basedOn: 'Összetett rácssokszögek területe (feldarabolás vs. levágás)',
    levels: HATODIK,
    problem: `Egy öt csúcsú alakzat (házikó) csúcsai sorban: $A(0; 0)$, $B(6; 0)$, $C(6; 3)$, $D(3; 5)$, $E(0; 3)$. Hány területegység az alakzat területe?`,
    steps: [
      {
        text: `Vágjuk ketté az alakzatot a vízszintes $EC$ szakasz mentén ($y = 3$)! Így alul egy téglalapot ($ABCE$), felül pedig egy háromszöget ($ECD$) kapunk.`,
        figure: (
          <PolygonGridFigure
            xMin={-1}
            xMax={7}
            yMin={-1}
            yMax={6}
            points={[
              { name: 'A', x: 0, y: 0, dx: -18, dy: -6 },
              { name: 'B', x: 6, y: 0, dx: 6, dy: 14 },
              { name: 'C', x: 6, y: 3, dx: 6, dy: -4 },
              { name: 'D', x: 3, y: 5, dx: 6, dy: -6 },
              { name: 'E', x: 0, y: 3, dx: -14, dy: -4 },
            ]}
            splitLines={[
              { x1: 0, y1: 3, x2: 6, y2: 3 },
              { x1: 3, y1: 3, x2: 3, y2: 5, color: '#4f46e5' },
            ]}
            rightAngles={[{ x: 3, y: 3, to1: [6, 3], to2: [3, 5], size: 12 }]}
            sideLabels={[
              { x: 3, y: 1.5, text: '6 · 3 = 18' },
              { x: 3, y: 4, dx: 26, text: 'm = 2' },
            ]}
            ariaText="Ötszög felbontása téglalapra és két derékszögű háromszögre"
          />
        ),
      },
      {
        text: `Az alsó $ABCE$ téglalap mérete $6 \\times 3$, területe $T_1 = 6 \\cdot 3 = 18\\text{ területegység}$.`,
      },
      {
        text: `A felső $ECD$ háromszöget a $D(3; 5)$-ből húzott függőleges magasság ($x = 3$, $m = 5 - 3 = 2$) két egybevágó, $3$ és $2$ befogójú derékszögű háromszögre osztja! Egyenként a területük $\\frac{3 \\cdot 2}{2} = 3$, együtt tehát $T_2 = 3 + 3 = 6\\text{ területegység}$.`,
      },
      {
        text: `Összesen: $T = 18 + 6 = 24\\text{ területegység}$.`,
      },
    ],
    answer: `$24\\text{ területegység}$.`,
  },
  {
    type: 'example',
    title: 'U-alakzat területe levágással és a kerület vizsgálata',
    difficulty: 3,
    basedOn: 'Összetett rácssokszögek területe (feldarabolás vs. levágás)',
    levels: HATODIK,
    problem: `Egy U-alakú sokszög csúcsai sorban: $A(0; 0)$, $B(6; 0)$, $C(6; 4)$, $D(4; 4)$, $E(4; 2)$, $F(2; 2)$, $G(2; 4)$, $H(0; 4)$.
a) Számítsd ki a területét a teljes nagy téglalapból való **levágással**!
b) Mennyivel nagyobb az U-alakzat kerülete, mint a teljes $6 \\times 4$-es téglalap kerülete?`,
    steps: [
      {
        text: `**a)** A teljes nagy téglalap szélessége $6 - 0 = 6$, magassága $4 - 0 = 4$, tehát $T_{\\text{téglalap}} = 6 \\cdot 4 = 24\\text{ területegység}$.`,
      },
      {
        text: `A felső szélén középen hiányzó (kivágott) téglalap szélessége $4 - 2 = 2$, mélysége $4 - 2 = 2$, területe $2 \\cdot 2 = 4\\text{ területegység}$. Így az U-alakzat területe: $T = 24 - 4 = 20\\text{ területegység}$.`,
      },
      {
        text: `**b)** A teljes téglalap kerülete $2 \\cdot (6 + 4) = 20\\text{ egység}$. Az U-alakzat oldalai körbe: $AB = 6$, $BC = 4$, $CD = 2$, $DE = 2$, $EF = 2$, $FG = 2$, $GH = 2$, $HA = 4$. Összesen $K = 24\\text{ egység}$, ami pontosan **$4$ egységgel nagyobb** (a két $2$-es mélységű függőleges belső fal miatt)!`,
      },
    ],
    answer: `a) $20\\text{ területegység}$; b) $4\\text{ egységgel nagyobb}$ ($24$ vs. $20$).`,
  },
  {
    type: 'example',
    title: 'Rombusz és deltoid: hiányzó csúcs, átlók és terület',
    difficulty: 3,
    basedOn: 'Átlók metszéspontja (felezőpont) és szimmetrikus alakzatok a koordináta-rendszerben',
    levels: NYOLCADIK,
    problem: `Adott a koordináta-rendszerben három pont: $A(-1; 2)$, $B(2; -2)$ és $C(5; 2)$.
a) Add meg a $D$ pont koordinátáit úgy, hogy az $ABCD$ négyszög **rombusz** legyen!
b) Add meg a $D'$ pont koordinátáit úgy, hogy az $ABCD'$ négyszög olyan **deltoid** legyen, amelynek $AC$ a szimmetriaátlója, és $D'$-nek $y = 5$ a második koordinátája! *(Vagy lehetséges-e ez? Indokold!)*`,
    steps: [
      {
        text: `**a)** Mivel a rombusz egyben paralelogramma is, a $D$ csúcs helyzete egyértelmű:
$D = A + C - B = (-1 + 5 - 2;\\ 2 + 2 - (-2)) = (2; 6)$.
Ellenőrizzük, valóban rombusz-e: az $AC$ átló az $y = 2$ egyenesen vízszintes ($AC = 6$), a $BD$ átló az $x = 2$ egyenesen függőleges ($BD = 8$). Merőlegesen felezik egymást a $(2; 2)$ pontban, és mind a négy oldal $3$ és $4$ lépésből áll (hossza $5$), tehát valóban rombusz!`,
        figure: (
          <PolygonGridFigure
            xMin={-2}
            xMax={6}
            yMin={-3}
            yMax={7}
            points={[
              { name: 'A', x: -1, y: 2, dx: -44, dy: -6, showCoord: true },
              { name: 'B', x: 2, y: -2, dx: 6, dy: 14, showCoord: true },
              { name: 'C', x: 5, y: 2, dx: 6, dy: -6, showCoord: true },
              { name: 'D', x: 2, y: 6, dx: 6, dy: -8, showCoord: true },
            ]}
            diagonals={[
              [0, 2],
              [1, 3],
            ]}
            rightAngles={[{ x: 2, y: 2, to1: [5, 2], to2: [2, 6], size: 13 }]}
            ariaText="ABCD rombusz az A, B, C, D csúcsokkal és átlóival"
          />
        ),
      },
      {
        text: `**b)** Ha az $AC$ átló ($y = 2$) a szimmetriatengelye az $ABCD'$ deltoidnak, akkor a $D'$ csúcsnak pontosan $B(2; -2)$ **tükörképének** kell lennie az $y = 2$ egyenesre!`,
      },
      {
        text: `A $B(2; -2)$ pont távolsága az $y = 2$ tengelytől $2 - (-2) = 4\\text{ egység}$ lefelé, ezért a tükörképe $4\\text{ egységgel feljebb}$ van: $y = 2 + 4 = 6$, vagyis $D'(2; 6)$ (ami ebben a különleges esetben egybeesik a rombusszal). Tehát $y = 5$-tel **nem** lenne szimmetrikus az $AC$ tengelyre, csak $y = 6$-tal!`,
      },
    ],
    answer: `a) $D(2; 6)$; b) Nem lehetséges $y = 5$-tel, mert az $AC$ ($y = 2$) szimmetriatengely miatt $D'$ csak $B$ tükörképe, azaz $(2; 6)$ lehet.`,
  },
  {
    type: 'example',
    title: 'Adott területű háromszög hiányzó csúcsa az y-tengelyen (több megoldás!)',
    difficulty: 3,
    basedOn: 'Adott területű alakzat hiányzó csúcsának keresése (több megoldás!)',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög két csúcsa $A(-2; 1)$ és $B(4; 1)$, a harmadik $C$ csúcs pedig az **$y$-tengelyen** fekszik. Határozd meg az összes olyan $C$ pont koordinátáját, amelyre az $ABC$ háromszög területe pontosan $15\\text{ területegység}$!`,
    steps: [
      {
        text: `Az $A(-2; 1)$ és $B(4; 1)$ pontok az $y = 1$ vízszintes egyenesen fekszenek, így az alap hossza: $a = AB = 4 - (-2) = 6\\text{ egység}$.`,
        figure: (
          <GivenAreaSolutionsFigure
            xMin={-3}
            xMax={5}
            yMin={-5}
            yMax={7}
            baseA={{ name: 'A', x: -2, y: 1, dx: -44, dy: 14, showCoord: true }}
            baseB={{ name: 'B', x: 4, y: 1, dx: 6, dy: 14, showCoord: true }}
            candidateLinesY={[6, -4]}
            solutions={[
              { name: 'C₁', x: 0, y: 6, dx: 8, dy: -6, showCoord: true, color: '#7c3aed' },
              { name: 'C₂', x: 0, y: -4, dx: 8, dy: 14, showCoord: true, color: '#e11d48' },
            ]}
            heightLabel={{ x: 0, y1: 1, y2: 6, text: 'm = 5' }}
            ariaText="Adott területű ABC háromszög két megoldása az y-tengelyen"
          />
        ),
      },
      {
        text: `A területképletből számoljuk ki a szükséges magasságot:
$$T = \\frac{a \\cdot m}{2} \\implies 15 = \\frac{6 \\cdot m}{2} = 3m \\implies m = 5\\text{ egység}$$`,
      },
      {
        text: `A $C$ pont az $y$-tengelyen van ($x = 0$), és az $y = 1$ egyenestől pontosan $5$ egység távolságra kell lennie **felfelé vagy lefelé**:
- Felfelé: $y = 1 + 5 = 6 \\implies C_1(0; 6)$,
- Lefelé: $y = 1 - 5 = -4 \\implies C_2(0; -4)$.`,
      },
    ],
    answer: `Két megoldás van: $C_1(0; 6)$ és $C_2(0; -4)$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A körüljárási sorrend felcserélése a csúcsok összekötésekor',
    wrong: `„Ha a feladat az $ABCD$ négyszögről szól, és megadta $A$-t, $B$-t és $C$-t, akkor a hiányzó csúcs bárhol lehet, ha a négy pont összekötve kiadja az alakzatot.”`,
    why: `Az $ABCD$ név **rögzíti az oldalak sorrendjét**: $AB$, $BC$, $CD$, $DA$ az oldalak, és $AC$, $BD$ az átlók! Különösen fontos ez három adott pontnál: más negyedik pontot kapsz, ha az $AB$ átló, és mást, ha az $AC$ átló!`,
    right: `Mindig ellenőrizd a betűsorrendet: az $A$ és a $C$, illetve a $B$ és a $D$ áll **szemben** egymással!`,
  },
  {
    type: 'mistake',
    title: 'A kivágott sarok miatt csökkenőnek hitt kerület',
    levels: HATODIK,
    wrong: `„A $5 \\times 5$-ös négyzet sarkából kivágtunk egy $2 \\times 2$-es kis négyzetet, ezért a kerület csökkent $4$-gyel.”`,
    why: `A sarok kivágásakor eltűnő két külső ($2$ egységes) szakasz helyett pontosan két ugyanakkora belső szakasz jelenik meg, tehát a kerület **nem csökken**, változatlan marad! (Ha pedig középen vágunk ki U-alakban, a kerület még **nő** is!)`,
    right: `Kivágott sarkú alakzatnál a terület csökken ($25 - 4 = 21$), de a kerület változatlanul $20$ egység! Mindig haladj körbe a külső határvonalon!`,
  },
  {
    type: 'mistake',
    title: 'A befoglaló téglalapból csak egy vagy két sarokháromszög levonása',
    levels: NYOLCADIK,
    wrong: `„A befoglaló téglalap területe $24$, a háromszög körül két háromszög látszik a sarkokban, így $24 - (6 + 4) = 14$.”`,
    why: `Ha a háromszög egyik csúcsa sem esik a téglalap oldalára vagy sarkába úgy, ahogy gondoltuk, könnyen kihagyunk egy vékony sarokháromszöget vagy tévesen mérjük le a befogókat!`,
    right: `Mindig színezd vagy számozd be **mind a négy sarkot** ($T_1, T_2, T_3 \\dots$), és ellenőrizd a rácsról, hogy az egész téglalap hézagmentesen le van-e fedve a belső sokszöggel és a levont derékszögű háromszögekkel!`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik megoldás megadása adott területű feladatnál',
    levels: NYOLCADIK,
    wrong: `„Az $AB = 6$ alap az $y = 1$ egyenesen van, a magasság $m = 5$, tehát a $C$ csúcs az $y$-tengelyen csak a $(0; 6)$ pont lehet.”`,
    why: `Az $y = 1$ egyenestől nemcsak **felfelé**, hanem **lefelé** is lehet $5$ egységre lépni! A felvételin a „határozd meg az összes lehetséges pontot” kérdésnél a második megoldás lehagyása pontvesztéssel jár.`,
    right: `Mindig nézd meg az alap egyenesének **mindkét oldalát**: $1 + 5 = 6$ és $1 - 5 = -4$, tehát $(0; 6)$ és $(0; -4)$ is jó megoldás!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés rácsnégyzet-számolással',
    body: `Kisebb koordinátájú feladatoknál mindig végezz józanész-becslést: számold meg fejben, körülbelül hány egész rácsnégyzet fér bele az alakzatba! Ha egy $4 \\times 5$-ös téglalapon belüli háromszögre $22$ jön ki eredménynek, azonnal tudod, hogy elszámoltad, hiszen még a teljes téglalap területe is csak $20$.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Téglalap, hiányzó csúcs és L-alakzat (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Az ábrán látható koordináta-rendszerben egy tengelypárhuzamos téglalap három csúcsa $A(-2; -1)$, $B(3; -1)$ és $C(3; 4)$.
a) Add meg a $D$ csúcs koordinátáit úgy, hogy $ABCD$ téglalap legyen!
b) Különleges téglalapról van szó: igazolva az oldalhosszakat, mondd meg, milyen síkidom az $ABCD$, és számítsd ki a területét!
c) Ha ebből a négyzetből kivágjuk a jobb felső sarokban lévő, $(1; 2)$, $(3; 2)$, $(3; 4)$, $(1; 4)$ csúcsú kisebb négyzetet, hány egység lesz a megmaradó L-alakzat **kerülete** és hány területegység a **területe**?`,
    steps: [
      {
        text: `**a)** Az $x$-ek közül a $3$ kétszer, a $-2$ egyszer szerepel; az $y$-ok közül a $-1$ kétszer, a $4$ egyszer szerepel. Tehát $D(-2; 4)$.`,
        figure: (
          <MissingVertexFigure
            xMin={-3}
            xMax={4}
            yMin={-2}
            yMax={5}
            A={{ name: 'A', x: -2, y: -1, dx: -44, dy: 14, showCoord: true }}
            B={{ name: 'B', x: 3, y: -1, dx: 6, dy: 14, showCoord: true }}
            C={{ name: 'C', x: 3, y: 4, dx: 6, dy: -6, showCoord: true }}
            hideD={true}
            ariaText="Három adott csúcs: A, B, C a felvételi feladathoz"
          />
        ),
      },
      {
        text: `**b)** Az oldalak hossza: $AB = 3 - (-2) = 5\\text{ egység}$, $BC = 4 - (-1) = 5\\text{ egység}$. Mivel mindkét oldal $5$ egység hosszú és a szögei derékszögek, az $ABCD$ egy **négyzet**! Területe: $T = 5 \\cdot 5 = 25\\text{ területegység}$.`,
      },
      {
        text: `**c)** A kivágott kis négyzet oldala $3 - 1 = 2\\text{ egység}$, területe $2 \\cdot 2 = 4\\text{ területegység}$.
- A megmaradó L-alakzat **területe**: $25 - 4 = 21\\text{ területegység}$.
- A **kerülete**: az eredeti négyzet sarkából kivágott két $2$-es szakasz helyett pontosan két ugyanakkora ($2$-es) belső szakasz jelenik meg, tehát a kerület változatlanul $4 \\cdot 5 = 20\\text{ egység}$! (Ellenőrzés: $5 + 3 + 2 + 2 + 3 + 5 = 20$.)`,
      },
    ],
    answer: `a) $D(-2; 4)$; b) négyzet, $T = 25\\text{ területegység}$; c) $T_{\\text{maradék}} = 21\\text{ területegység}$, $K_{\\text{maradék}} = 20\\text{ egység}$.`,
    scoring: [
      `a) 1 pont: a helyes $D(-2; 4)$ koordinátákért.`,
      `b) 2 pont: 1 pont a négyzet felismeréséért az $5$ és $5$ oldalhosszból, 1 pont a $25$ területegységért.`,
      `c) 2 pont: 1 pont a $21$ területegység területért, 1 pont a $20$ egység kerületért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Rácssokszög területe, paralelogramma és deltoid (8. osztály, 5. feladat stílus)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az ábrán látható koordináta-rendszerben megadtuk az $A(-3; 1)$, $B(3; -1)$ és $C(1; 5)$ pontokat.
a) Hány területegység az $ABC$ háromszög területe? (Írd le a számolás menetét!)
b) Add meg a $D$ pont koordinátáit úgy, hogy az $ABCD$ négyszög **paralelogramma** legyen, és számítsd ki a paralelogramma területét!
c) Egy másik feladatban a $P(-1; 2)$, $Q(1; -1)$ és $R(5; 2)$ csúcsokat adottnak tekintjük. Add meg az $S$ pont koordinátáit úgy, hogy a $PQRS$ négyszög olyan **deltoid** legyen, amelynek $PR$ a szimmetriaátlója, majd számítsd ki a deltoid területét!`,
    steps: [
      {
        text: `**a)** Vegyük fel a befoglaló téglalapot: $x$ értékei $-3$-tól $3$-ig ($6\\text{ egység}$), $y$ értékei $-1$-től $5$-ig ($6\\text{ egység}$) tartanak, így $T_{\\text{téglalap}} = 6 \\cdot 6 = 36\\text{ területegység}$.`,
        figure: (
          <EnclosingBoxAreaFigure
            xMin={-4}
            xMax={4}
            yMin={-2}
            yMax={6}
            polygon={[
              { name: 'A', x: -3, y: 1, dx: -44, dy: -4, showCoord: true },
              { name: 'B', x: 3, y: -1, dx: 6, dy: 14, showCoord: true },
              { name: 'C', x: 1, y: 5, dx: 6, dy: -6, showCoord: true },
            ]}
            box={{ x1: -3, y1: -1, x2: 3, y2: 5 }}
            hideSubAreas={true}
            hideDimensions={true}
            ariaText="ABC háromszög a befoglaló téglalapban"
          />
        ),
      },
      {
        text: `A három sarokháromszög területe:
- bal alul ($6 \\times 2$): $T_1 = \\frac{6 \\cdot 2}{2} = 6$,
- jobb felül ($2 \\times 6$): $T_2 = \\frac{2 \\cdot 6}{2} = 6$,
- bal felül ($4 \\times 4$): $T_3 = \\frac{4 \\cdot 4}{2} = 8$.
Így $T_{ABC} = 36 - (6 + 6 + 8) = 36 - 20 = 16\\text{ területegység}$.`,
      },
      {
        text: `**b)** Az $ABCD$ paralelogrammában a $B(3; -1) \\to A(-3; 1)$ eltolás $(-6; +2)$. Ugyanezt a lépést megtéve $C(1; 5)$-ből: $D(1 - 6;\\ 5 + 2) = D(-5; 7)$. Mivel az $AC$ átló két egybevágó háromszögre vágja a paralelogrammát, területe $T_{ABCD} = 2 \\cdot 16 = 32\\text{ területegység}$.`,
      },
      {
        text: `**c)** A $P(-1; 2)$ és $R(5; 2)$ pontok ugyanazon a vízszintes ($y = 2$) egyenesen fekszenek, hossza $PR = 5 - (-1) = 6\\text{ egység}$. A $Q(1; -1)$ csúcs $3$ egységgel van $y = 2$ alatt, ezért a szimmetriatengelyre tükrözött $S$ csúcs $3$ egységgel felette lesz: $S(1; 2 + 3) = S(1; 5)$. A merőleges átlók $e = PR = 6$ és $f = QS = 5 - (-1) = 6$, így a deltoid területe $T_{PQRS} = \\frac{6 \\cdot 6}{2} = 18\\text{ területegység}$.`,
      },
    ],
    answer: `a) $16\\text{ területegység}$; b) $D(-5; 7)$, $T = 32\\text{ területegység}$; c) $S(1; 5)$, $T = 18\\text{ területegység}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $36$-os befoglaló téglalapért és a sarokháromszögek felírásáért, 1 pont a helyes $16$ területegység eredményért.`,
      `b) 2 pont: 1 pont a helyes $D(-5; 7)$ koordinátákért, 1 pont a $32$ területegység területért.`,
      `c) 2 pont: 1 pont a helyes $S(1; 5)$ koordinátákért, 1 pont a $18$ területegység területért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha a tengelypárhuzamos oldalhosszakat, a téglalap/négyzet hiányzó csúcsát vagy az L- és U-alakzatok felbontását át szeretnéd ismételni, lépj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha a befoglaló téglalapos módszert, a ferde négyzet lépcsőzését, a felezőpontot vagy az adott területű több megoldásos módszert át szeretnéd nézni, lépj vissza a Tananyag fülre!`,
  },
];
