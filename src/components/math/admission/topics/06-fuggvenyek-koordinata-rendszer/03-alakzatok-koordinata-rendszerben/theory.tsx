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

const SUMMARY_HATODIK = [
  `**Csúcsok és oldalhosszak:** a sokszög csúcsait **körüljárási sorrendben** kötjük össze; két azonos $y$-koordinátájú (vízszintes) pont távolsága $\\lvert x_2 - x_1 \\rvert$, két azonos $x$-koordinátájú (függőleges) ponté $\\lvert y_2 - y_1 \\rvert$.`,
  `**Téglalap és négyzet hiányzó csúcsa:** tengelypárhuzamos téglalapnál az $x$- és az $y$-koordináták **párban ismétlődnek** (két $x$-érték, két $y$-érték). Négyzetnél ellenőrizd, hogy a szélesség és a magasság **egyenlő**!`,
  `**Kerület és terület tengelypárhuzamosan:** téglalapnál $K = 2(a + b)$ és $T = a \\cdot b$. Összetett L- vagy U-alakzatok területét **feldarabolással** vagy a teljes nagy téglalapból való **levágással** kapod meg.`,
  `**Derékszögű háromszög a rácson:** ha a két befogó tengelypárhuzamos ($a$ és $b$ hosszú), a területe $T = \\frac{a \\cdot b}{2}$.`,
];

const SUMMARY_NYOLCADIK = [
  `**Hiányzó 4. csúcs általánosan:** az $ABCD$ paralelogrammában (és téglalapban, négyzetben, rombuszban) a szemközti oldalak párhuzamosak és egyenlők, ezért a $B \\to A$ eltolási lépés ugyanaz, mint a $C \\to D$ lépés: $D = A + C - B$. Ferde négyzetnél a $(\\Delta x; \\Delta y)$ lépést $90^\\circ$-kal elforgatjuk: $(-\\Delta y; \\Delta x)$ vagy $(\\Delta y; -\\Delta x)$.`,
  `**Átlók metszéspontja és szimmetria:** paralelogramma átlóinak felezőpontja $M\\!\\left(\\frac{x_A+x_C}{2};\\ \\frac{y_A+y_C}{2}\\right)$. Deltoidnál az $AC$ szimmetriaátlóra $D$ a $B$ csúcs tükörképe (lásd a **8.6** transzformációs leckét).`,
  `**Rácssokszög területe befoglaló téglalappal:** rajzolj a sokszög köré tengelypárhuzamos téglalapot, és vond ki belőle a sarkokban keletkező derékszögű háromszögeket: $T = T_{\\text{téglalap}} - (T_1 + T_2 + \\dots)$.`,
  `**Darabolás, levágás és adott terület:** sokszöget rácsvonal mentén darabolhatsz, rombusz/deltoid esetén $T = \\frac{e \\cdot f}{2}$. Ha egy háromszög alapja és területe adott, a magasság $m = \\frac{2T}{a}$, és az alap **mindkét oldalán** van megoldás!`,
];

/**
 * 6.3 Alakzatok a koordináta-rendszerben – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan hivatkozzák!
 */
export const alakzatokKoordTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha már biztosan ábrázolsz pontokat a derékszögű koordináta-rendszerben, a következő lépés az, hogy **síkidomokat** – háromszögeket, téglalapokat, négyzeteket és összetett L- vagy U-alakzatokat – építsünk belőlük. A 6. osztályos felvételin gyakran kérdeznek **hiányzó csúcsot**, valamint tengelypárhuzamos oldalakból álló alakzatok **kerületét és területét** egy rácsnégyzet $= 1$ egység alapon.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az 5. feladat szinte mindig a koordináta-rendszerre épül, és főszerepben állnak a **rácssokszögek**: hogyan számold ki egy ferdén álló háromszög vagy négyszög **területét befoglaló téglalappal** vagy **feldarabolással**, hogyan találd meg egy **ferde négyzet**, **paralelogramma**, **rombusz** vagy **deltoid** hiányzó csúcsát, és hogyan keress **adott területű** alakzathoz több lehetséges csúcsot. A **8. témakör** (különösen a **8.6 Transzformációk**) szimmetriái szorosan kapcsolódnak ide.`,
  },

  // ── 1. Alakzatok ábrázolása és tengelypárhuzamos oldalhosszak a rácson ──
  { type: 'section', title: 'Alakzatok ábrázolása és tengelypárhuzamos oldalhosszak a rácson' },
  {
    type: 'definition',
    term: 'Rácssokszög és körüljárási sorrend',
    body: `Ha egy sokszög minden csúcsa egész koordinátájú rácspontra esik, **rácssokszögnek** nevezzük. Az $ABCD$ jelölésben a csúcsok **sorrendje kötött**: az oldalakat mindig ebben a sorrendben húzzuk meg ($A \\to B \\to C \\to D \\to A$), így az $A$ és $C$, illetve a $B$ és $D$ szemközti csúcsok (átlók).`,
  },
  {
    type: 'rule',
    title: 'Vízszintes és függőleges szakaszok hossza',
    body: `Ha egy oldal **vízszintes** (párhuzamos az $x$-tengellyel), akkor a két végpont $y$-koordinátája **megegyezik**, a szakasz hossza pedig az $x$-koordináták különbsége:
- Például $A(-2; 3)$ és $B(4; 3)$ esetén a hossz $\\lvert 4 - (-2) \\rvert = 6\\text{ egység}$.

Ha egy oldal **függőleges** (párhuzamos az $y$-tengellyel), akkor a két végpont $x$-koordinátája **megegyezik**, a hossza pedig az $y$-koordináták különbsége:
- Például $B(4; 3)$ és $C(4; -1)$ esetén a hossz $\\lvert 3 - (-1) \\rvert = 4\\text{ egység}$.`,
  },
  {
    type: 'figure',
    figure: (
      <PolygonGridFigure
        xMin={-3}
        xMax={6}
        yMin={-2}
        yMax={5}
        points={[
          { name: 'A', x: -2, y: 3, dx: -44, dy: -8, showCoord: true },
          { name: 'B', x: 4, y: 3, dx: 7, dy: -8, showCoord: true },
          { name: 'C', x: 4, y: -1, dx: 7, dy: 14, showCoord: true },
          { name: 'D', x: -2, y: -1, dx: -48, dy: 14, showCoord: true },
        ]}
        rightAngles={[{ x: -2, y: -1, to1: [4, -1], to2: [-2, 3], size: 15 }]}
        sideLabels={[
          { x: 1, y: 3, dy: -12, text: '6 egység' },
          { x: 4, y: 1, dx: 34, text: '4 egység' },
        ]}
        ariaText="ABCD tengelypárhuzamos téglalap a koordináta-rendszerben"
      />
    ),
    caption: 'A tengelypárhuzamos oldalak hossza közvetlenül leolvasható a koordináták különbségéből (itt 6 és 4 egység).',
  },
  {
    type: 'mistake',
    title: 'A rácspontok megszámolása a négyzetközök helyett',
    wrong: `„Az $A(-2; 3)$ és $B(4; 3)$ közötti szakaszon $-2, -1, 0, 1, 2, 3, 4$ van, az $7$ szám, tehát a szakasz $7$ egység hosszú.”`,
    why: `A hosszúság nem a végpontokkal együtt megszámolt rácspontok száma, hanem a **közök (egységnyi lépések)** száma! Gondolj a vonalzóra: a $0$ és a $6$ között is $7$ vonás van, mégis $6\\text{ cm}$ hosszú.`,
    right: `Mindig a két koordináta különbségét vedd (nagyobb mínusz kisebb): $4 - (-2) = 4 + 2 = 6\\text{ egység}$.`,
  },

  // ── 2. Téglalap és négyzet hiányzó csúcsa (tengelypárhuzamos eset) ──
  { type: 'section', title: 'Téglalap és négyzet hiányzó csúcsa (tengelypárhuzamos eset)' },
  {
    type: 'rule',
    title: 'Tengelypárhuzamos téglalap és négyzet koordinátaszabálya',
    body: `Ha egy **tengelypárhuzamos oldalú téglalap** három csúcsát ismerjük, a negyedik csúcs megtalálása rendkívül gyors:
1. Egy tengelypárhuzamos téglalap négy csúcsában **mindössze két különböző $x$-koordináta** és **két különböző $y$-koordináta** szerepel, mindegyik pontosan kétszer!
2. Írd fel a három adott csúcs $x$-eit és $y$-jait külön: amelyik $x$ csak egyszer szerepel, az lesz a hiányzó csúcs $x$-e; amelyik $y$ csak egyszer szerepel, az lesz az $y$-ja!
3. **Négyzetnél** ugyanez igaz, de ellenőrizd is: a vízszintes oldalhossznak meg kell egyeznie a függőleges oldalhosszal!`,
  },
  {
    type: 'figure',
    figure: (
      <MissingVertexFigure
        xMin={-3}
        xMax={5}
        yMin={-2}
        yMax={5}
        A={{ name: 'A', x: -2, y: 1, dx: -44, dy: -7, showCoord: true }}
        B={{ name: 'B', x: 3, y: 1, dx: 7, dy: 14, showCoord: true }}
        C={{ name: 'C', x: 3, y: 4, dx: 7, dy: -7, showCoord: true }}
        D={{ name: 'D', x: -2, y: 4, dx: -44, dy: -7, showCoord: true }}
        ariaText="Tengelypárhuzamos téglalap hiányzó negyedik csúcsának meghatározása"
      />
    ),
    caption: 'Adott A(-2; 1), B(3; 1) és C(3; 4). A 3 és az 1 kétszer szerepel, a -2 és a 4 egyszer – így D(-2; 4)!',
  },
  {
    type: 'tip',
    title: 'Mi történik, ha csak két szomszédos csúcs adott egy négyzetből?',
    body: `Ha egy tengelypárhuzamos négyzetnek csak **két szomszédos** csúcsát adják meg (például $A(1; 2)$ és $B(5; 2)$, oldalhossz $a = 4$), akkor a másik két csúcs **kétféleképpen** is elhelyezkedhet: $4$ egységgel **felfelé** ($C(5; 6)$, $D(1; 6)$) vagy $4$ egységgel **lefelé** ($C'(5; -2)$, $D'(1; -2)$). Három adott csúcs viszont már egyértelműen rögzíti a negyediket!`,
  },

  // ── 3. Ferde oldalú négyzet és paralelogramma hiányzó csúcsa (vektoros / lépcsőzős módszer) ──
  {
    type: 'section',
    title: 'Ferde oldalú négyzet és paralelogramma hiányzó csúcsa (vektoros / lépcsőzős módszer)',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A lépésazonosság (vektoros eltolás) módszere paralelogrammánál',
    body: `Az $ABCD$ **paralelogrammában** (és speciális eseteiben: téglalapban, négyzetben, rombuszban) a szemközti oldalak párhuzamosak és egyenlő hosszúak. Ez a rácson azt jelenti, hogy:
- Amennyit jobbra/balra és fel/le lépünk a $B$ csúcsból az $A$ csúcsba ($\\Delta x = x_A - x_B$, $\\Delta y = y_A - y_B$), **pontosan ugyanannyit** kell lépnünk a $C$ csúcsból a $D$ csúcsba!
- Képletben:
$$
D = (x_C + x_A - x_B;\\ y_C + y_A - y_B)
$$
*(Ellenőrzés: a szemközti csúcsok koordináta-összege megegyezik, azaz $x_A + x_C = x_B + x_D$ és $y_A + y_C = y_B + y_D$.)*`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MissingVertexFigure
        xMin={-3}
        xMax={6}
        yMin={-2}
        yMax={5}
        A={{ name: 'A', x: -1, y: 1, dx: -44, dy: 14, showCoord: true }}
        B={{ name: 'B', x: 3, y: 0, dx: 6, dy: 14, showCoord: true }}
        C={{ name: 'C', x: 4, y: 3, dx: 6, dy: -6, showCoord: true }}
        D={{ name: 'D', x: 0, y: 4, dx: -38, dy: -8, showCoord: true }}
        showSteps={true}
        stepLabelBA="(-4; +1)"
        stepLabelCD="(-4; +1)"
        ariaText="ABCD paralelogramma D csúcsának meghatározása lépésazonossággal"
      />
    ),
    caption: 'B(3; 0)-ból A(-1; 1)-be 4-et balra és 1-et fel lépünk. Ugyanezt lépve C(4; 3)-ból: D(4 - 4; 3 + 1) = D(0; 4).',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Ferde oldalú négyzet csúcsai: a 90°-os lépcsőzés',
    body: `Ha egy **ferde oldalú négyzet** két szomszédos csúcsa adott (pl. $A(0; 0)$ és $B(3; 1)$), a lépés $A \\to B$ irányban $(+3; +1)$ (azaz $3$ jobbra, $1$ fel).
A $B$-ből induló merőleges oldalhoz **felcseréljük a két lépésszámot, és az egyik előjelét megfordítjuk**:
- Felfelé (óramutatóval ellentétesen) fordulva: $(-1; +3)$ ($1$ balra, $3$ fel) $\\implies C(3 - 1;\\ 1 + 3) = C(2; 4)$ és $D(0 - 1;\\ 0 + 3) = D(-1; 3)$.
- Lefelé fordulva: $(+1; -3)$ ($1$ jobbra, $3$ le) lenne a másik lehetséges négyzet!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PolygonGridFigure
        xMin={-2}
        xMax={5}
        yMin={-1}
        yMax={5}
        points={[
          { name: 'A', x: 0, y: 0, dx: -38, dy: 14, showCoord: true },
          { name: 'B', x: 3, y: 1, dx: 7, dy: 12, showCoord: true },
          { name: 'C', x: 2, y: 4, dx: 7, dy: -6, showCoord: true },
          { name: 'D', x: -1, y: 3, dx: -44, dy: -6, showCoord: true },
        ]}
        rightAngles={[{ x: 3, y: 1, to1: [0, 0], to2: [2, 4], size: 15 }]}
        sideLabels={[
          { x: 1.5, y: 0.5, dy: 14, text: '(+3; +1)', color: '#059669' },
          { x: 2.5, y: 2.5, dx: 28, text: '(-1; +3)', color: '#e11d48' },
        ]}
        ariaText="Ferde oldalú négyzet a koordináta-rendszerben 90 fokos lépcsőzéssel"
      />
    ),
    caption: 'Ferde négyzetnél a (+3; +1) oldalra merőleges, azonos hosszúságú lépés a (-1; +3): felcseréljük a számokat és egy előjelet váltunk.',
  },

  // ── 4. Tengelypárhuzamos téglalap, négyzet és derékszögű háromszög területe ──
  { type: 'section', title: 'Tengelypárhuzamos téglalap, négyzet és derékszögű háromszög területe' },
  {
    type: 'rule',
    title: 'Alapképletek a négyzetrácson (1 rácsnégyzet = 1 területegység)',
    body: `A koordináta-rendszer négyzethálója segít, hogy a tengelypárhuzamos alakzatok kerületét és területét azonnal kiszámoljuk:
- **Téglalap:** ha oldalai $a$ és $b$ egység hosszúak, akkor $K = 2 \\cdot (a + b)$ és $T = a \\cdot b$.
- **Négyzet:** ha oldala $a$ egység, akkor $K = 4 \\cdot a$ és $T = a \\cdot a = a^2$.
- **Tengelypárhuzamos befogójú derékszögű háromszög:** ha két oldala a rácsvonalakon fut ($a$ és $b$ hosszú befogók), akkor pontosan a hozzá tartozó téglalap **fele**, ezért:
$$
T = \\frac{a \\cdot b}{2}
$$`,
  },
  {
    type: 'figure',
    figure: (
      <PolygonGridFigure
        xMin={0}
        xMax={7}
        yMin={0}
        yMax={5}
        points={[
          { name: 'A', x: 1, y: 1, dx: -36, dy: 14, showCoord: true },
          { name: 'B', x: 6, y: 1, dx: 6, dy: 14, showCoord: true },
          { name: 'C', x: 1, y: 4, dx: -36, dy: -6, showCoord: true },
        ]}
        splitLines={[
          { x1: 6, y1: 1, x2: 6, y2: 4, color: '#94a3b8' },
          { x1: 1, y1: 4, x2: 6, y2: 4, color: '#94a3b8' },
        ]}
        rightAngles={[{ x: 1, y: 1, to1: [6, 1], to2: [1, 4], size: 15 }]}
        sideLabels={[
          { x: 3.5, y: 1, dy: 14, text: 'a = 5' },
          { x: 1, y: 2.5, dx: -24, text: 'b = 3' },
        ]}
        ariaText="Tengelypárhuzamos befogójú derékszögű háromszög a téglalap feleként"
      />
    ),
    caption: 'A szaggatott vonallal kiegészített 5 × 3-as téglalap területe 15, így a derékszögű háromszög területe T = (5 · 3) / 2 = 7,5 területegység.',
  },
  {
    type: 'tip',
    title: 'Általános háromszög, ha egy oldala tengelypárhuzamos',
    body: `Akkor sem kell bonyolult módszer, ha a háromszög nem derékszögű, de **egyik oldala vízszintes vagy függőleges**! Válaszd ezt az oldalt alapnak ($a$), a hozzá tartozó magasság ($m$) pedig egyszerűen a harmadik csúcs merőleges távolsága ettől a rácsvonaltól: $T = \\frac{a \\cdot m}{2}$.`,
  },

  // ── 5. Általános rács-háromszög területe: a befoglaló téglalap módszere ──
  {
    type: 'section',
    title: 'Általános rács-háromszög területe: a befoglaló téglalap módszere',
    levels: NYOLCADIK,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a háromszög vagy négyszög oldalai gyakran **mind ferdék** a négyzethálón, ezért egyik oldal hossza és magassága sem olvasható le közvetlenül. Ilyenkor a legbiztosabb és leggyorsabb eszköz a **befoglaló téglalap módszere** (kiegészítés).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A befoglaló téglalap 3 lépése',
    body: `1. Olvasd le a csúcsok legkisebb és legnagyobb $x$-, illetve $y$-koordinátáját ($x_{\\min}, x_{\\max}, y_{\\min}, y_{\\max}$).
2. Rajzold meg a sokszöget éppen körbefogó tengelypárhuzamos **befoglaló téglalapot**, és számold ki a területét: $T_{\\text{téglalap}} = (x_{\\max} - x_{\\min}) \\cdot (y_{\\max} - y_{\\min})$.
3. A téglalapon belül, a sokszögön kívül maradó részek tengelypárhuzamos befogójú **derékszögű háromszögek** (néha egy kis saroktéglalap is). Számold ki egyenként a területüket ($\\frac{a \\cdot b}{2}$), majd vond ki őket a befoglaló téglalap területéből!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <EnclosingBoxAreaFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={5}
        polygon={[
          { name: 'A', x: -3, y: 1, dx: -44, dy: -6, showCoord: true },
          { name: 'B', x: 3, y: -2, dx: 6, dy: 14, showCoord: true },
          { name: 'C', x: 1, y: 4, dx: 6, dy: -8, showCoord: true },
        ]}
        box={{ x1: -3, y1: -2, x2: 3, y2: 4 }}
        cornerTriangles={[
          { points: [[-3, 1], [-3, -2], [3, -2]], label: 'T₁ = 9', labelPos: [-1, -1], fill: 'rgba(245, 158, 11, 0.2)' },
          { points: [[3, -2], [3, 4], [1, 4]], label: 'T₂ = 6', labelPos: [2.3, 2], fill: 'rgba(225, 29, 72, 0.14)' },
          { points: [[-3, 1], [-3, 4], [1, 4]], label: 'T₃ = 6', labelPos: [-1.5, 3], fill: 'rgba(5, 150, 105, 0.16)' },
        ]}
        boxLabels={{ widthText: '6 egység', heightText: '6 egység' }}
        ariaText="ABC háromszög területe befoglaló téglalappal a koordináta-rendszerben"
      />
    ),
    caption: 'A befoglaló 6 × 6-os téglalap területe 36. A három sarokháromszög: (6·3)/2 = 9, (2·6)/2 = 6, (4·3)/2 = 6. Tehát T = 36 - (9 + 6 + 6) = 15.',
  },

  // ── 6. Összetett rácssokszögek területe (feldarabolás vs. levágás) ──
  { type: 'section', title: 'Összetett rácssokszögek területe (feldarabolás vs. levágás)' },
  {
    type: 'rule',
    title: 'Két stratégia: feldarabolás (összeadás) vagy levágás (kivonás)',
    body: `Összetett alakzatoknál (L-, T-, U-alakzatok, ötszögek, általános négyszögek) két út közül választhatsz — válaszd mindig azt, amelyik kevesebb darabot ad!
- **Feldarabolás (összeadás):** húzz egy szaggatott vízszintes vagy függőleges osztóvonalat a rácsvonalak mentén, amivel a figurát **téglalapokra** (és/vagy tengelypárhuzamos alapú háromszögekre) bontod, majd **add össze** a területeket!
- **Levágás (kivonás):** foglald az alakzatot egy nagy téglalapba, és **vond ki** belőle a hiányzó „kivágott” darabok területét! U-alakzatnál vagy kivágott sarkú téglalapnál ez sokszor egyetlen kivonás!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <CompositeRectGridFigure
        xMin={0}
        xMax={7}
        yMin={0}
        yMax={6}
        points={[
          { name: 'A', x: 1, y: 1, dx: -14, dy: 14 },
          { name: 'B', x: 6, y: 1, dx: 6, dy: 14 },
          { name: 'C', x: 6, y: 3, dx: 6, dy: -6 },
          { name: 'D', x: 3, y: 3, dx: 6, dy: -6 },
          { name: 'E', x: 3, y: 5, dx: 6, dy: -6 },
          { name: 'F', x: 1, y: 5, dx: -14, dy: -6 },
        ]}
        splitLines={[{ x1: 3, y1: 1, x2: 3, y2: 3 }]}
        regionLabels={[
          { x: 2, y: 3, text: '2·4 = 8' },
          { x: 4.5, y: 2, text: '3·2 = 6' },
        ]}
        ariaText="L-alakzat két téglalapra bontása a koordináta-rendszerben"
      />
    ),
    caption: 'Feldarabolás: az L-alakzat egy függőleges vonallal (x = 3) két téglalapra bontható: 2 · 4 = 8 és 3 · 2 = 6, összesen 14 területegység.',
  },
  {
    type: 'figure',
    figure: (
      <CompositeRectGridFigure
        xMin={0}
        xMax={7}
        yMin={0}
        yMax={6}
        points={[
          { name: 'A', x: 1, y: 1, dx: -14, dy: 14 },
          { name: 'B', x: 6, y: 1, dx: 6, dy: 14 },
          { name: 'C', x: 6, y: 5, dx: 6, dy: -6 },
          { name: 'D', x: 4, y: 5, dx: 4, dy: -6 },
          { name: 'E', x: 4, y: 3, dx: 4, dy: 12 },
          { name: 'F', x: 3, y: 3, dx: -14, dy: 12 },
          { name: 'G', x: 3, y: 5, dx: -14, dy: -6 },
          { name: 'H', x: 1, y: 5, dx: -14, dy: -6 },
        ]}
        splitLines={[{ x1: 3, y1: 5, x2: 4, y2: 5 }]}
        regionLabels={[
          { x: 3.5, y: 4, text: '− (1·2)', color: '#e11d48' },
          { x: 3.5, y: 2, text: '5·4 − 2 = 18' },
        ]}
        ariaText="U-alakzat területe levágással a befoglaló téglalapból"
      />
    ),
    caption: 'Levágás: a teljes nagy téglalap 5 × 4 = 20, ebből felül egy 1 × 2 = 2 területű téglalap hiányzik, így T = 20 - 2 = 18.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A belső vágóvonal beleszámítása a kerületbe',
    wrong: `„A két téglalap kerülete külön-külön $2 \\cdot (2+4) = 12$ és $2 \\cdot (3+2) = 10$, tehát az L-alakzat kerülete $12 + 10 = 22$ egység.”`,
    why: `A belső vágóvonal ($x = 3$, hossza $2$ egység) **belül van**, nem a külső határon! Ha összeadod a két rész kerületét, ezt a belső szakaszt kétszer is beleszámolod.`,
    right: `A **területek** összeadhatók ($8 + 6 = 14$), a **kerülethez** viszont haladj végig a külső oldalak mentén: $5 + 2 + 3 + 2 + 2 + 4 = 18\\text{ egység}$!`,
  },

  // ── 7. Átlók metszéspontja (felezőpont) és szimmetrikus alakzatok a koordináta-rendszerben ──
  {
    type: 'section',
    title: 'Átlók metszéspontja (felezőpont) és szimmetrikus alakzatok a koordináta-rendszerben',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Szakasz felezőpontja és az átlók metszéspontja',
    body: `Két pont, $A(x_A;\\ y_A)$ és $C(x_C;\\ y_C)$ **felezőpontjának** koordinátái a két végpont koordinátáinak számtani közepei:
$$
M\\!\\left(\\frac{x_A + x_C}{2};\\ \\frac{y_A + y_C}{2}\\right)
$$
- **Középpontosan szimmetrikus négyszögekben** (paralelogramma, téglalap, rombusz, négyzet) a két átló **felezi egymást**, tehát az $AC$ és $BD$ átlók felezőpontja ugyanaz az $M$ középpont!
- **Rombusz és deltoid:** a két átló merőleges egymásra, így területük az átlók hosszából közvetlenül: $T = \\frac{e \\cdot f}{2}$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PolygonGridFigure
        xMin={-3}
        xMax={5}
        yMin={-4}
        yMax={6}
        points={[
          { name: 'A', x: -2, y: 1, dx: -44, dy: -6, showCoord: true },
          { name: 'B', x: 1, y: -3, dx: 6, dy: 14, showCoord: true },
          { name: 'C', x: 4, y: 1, dx: 6, dy: -6, showCoord: true },
          { name: 'D', x: 1, y: 5, dx: 6, dy: -8, showCoord: true },
        ]}
        extraPoints={[{ name: 'M', x: 1, y: 1, dx: 7, dy: 14, showCoord: true, color: '#e11d48' }]}
        diagonals={[
          [0, 2],
          [1, 3],
        ]}
        rightAngles={[{ x: 1, y: 1, to1: [4, 1], to2: [1, 5], size: 13 }]}
        sideLabels={[
          { x: -0.5, y: 1, dy: -10, text: 'e = 6' },
          { x: 1, y: 3, dx: 24, text: 'f = 8' },
        ]}
        ariaText="ABCD rombusz merőleges átlókkal és M felezőponttal"
      />
    ),
    caption: 'A rombusz átlói merőlegesen felezik egymást M(1; 1)-ben: e = AC = 6, f = BD = 8, így T = (6 · 8) / 2 = 24.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Deltoid hiányzó csúcsa és szimmetriatengely (kapcsolat a 8. témakörrel)',
    body: `A **deltoid** tengelyesen szimmetrikus az egyik átlójára (a szimmetriaátlóra):
- Ha az **$AC$ átló a szimmetriatengely**, akkor a $D$ csúcs a $B$ csúcs **tükörképe az $AC$ egyenesre**!
  - Ha $AC$ **vízszintes** ($y = c$), akkor $x_D = x_B$ és $y_D = 2c - y_B$.
  - Ha $AC$ **függőleges** ($x = c$), akkor $y_D = y_B$ és $x_D = 2c - x_B$.
- A tengelyes és középpontos tükrözés pontos szabályait a **8. témakör (8.6 Transzformációk a koordináta-rendszerben)** leckéjében találod meg részletesen!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PolygonGridFigure
        xMin={-2}
        xMax={6}
        yMin={-2}
        yMax={6}
        points={[
          { name: 'A', x: -1, y: 2, dx: -44, dy: -6, showCoord: true },
          { name: 'B', x: 1, y: -1, dx: 6, dy: 14, showCoord: true },
          { name: 'C', x: 5, y: 2, dx: 6, dy: -6, showCoord: true },
          { name: 'D', x: 1, y: 5, dx: 6, dy: -6, showCoord: true, isUnknown: true },
        ]}
        diagonals={[
          [0, 2],
          [1, 3],
        ]}
        rightAngles={[{ x: 1, y: 2, to1: [5, 2], to2: [1, 5], size: 13 }]}
        sideLabels={[
          { x: 3.3, y: 2, dy: -10, text: 'y = 2 (tengely)', color: '#e11d48' },
        ]}
        ariaText="ABCD deltoid az AC vízszintes szimmetriaátlóval"
      />
    ),
    caption: 'A deltoidban AC az y = 2 egyenesen fekszik. B(1; -1) 3 egységgel van alatta, így tükörképe 3 egységgel felette: D(1; 5).',
  },

  // ── 8. Adott területű alakzat hiányzó csúcsának keresése (több megoldás!) ──
  {
    type: 'section',
    title: 'Adott területű alakzat hiányzó csúcsának keresése (több megoldás!)',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért van több megoldás adott területnél?',
    body: `Ha egy háromszög két csúcsa (például az $AB$ alap, hossza $a$) és a **területe ($T$)** adott, a harmadik $C$ csúcs távolsága az $AB$ egyenestől a magasság:
$$
m = \\frac{2 \\cdot T}{a}
$$
1. Az $AB$ egyenestől $m$ távolságra **két párhuzamos egyenes** is van (az alap **egyik és másik oldalán**)!
2. Ha a feladat azt is kiköti, hogy $C$ rajta van egy tengelyen (pl. az $y$-tengelyen) vagy egy adott rácsvonalon, akkor a két párhuzamos egyenes **két különböző jó pontot** metsz ki belőle!
3. Ha nincs további megkötés, akkor a párhuzamos egyenesek **bármelyik rácspontja** azonos területű háromszöget ad!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <GivenAreaSolutionsFigure
        xMin={-2}
        xMax={7}
        yMin={-5}
        yMax={5}
        baseA={{ name: 'A', x: 0, y: 0, dx: -36, dy: 14, showCoord: true }}
        baseB={{ name: 'B', x: 6, y: 0, dx: 6, dy: 14, showCoord: true }}
        candidateLinesY={[4, -4]}
        solutions={[
          { name: 'C₁', x: 2, y: 4, dx: -16, dy: -8, showCoord: true, color: '#7c3aed' },
          { name: 'C₂', x: 5, y: 4, dx: 6, dy: -8, showCoord: true, color: '#059669' },
          { name: 'C₃', x: 1, y: -4, dx: 6, dy: 14, showCoord: true, color: '#e11d48' },
        ]}
        heightLabel={{ x: 2, y1: 0, y2: 4, text: 'm = 4' }}
        ariaText="Adott területű ABC háromszög több lehetséges C csúcsa az y = 4 és y = -4 egyeneseken"
      />
    ),
    caption: 'Az AB = 6 alapú, T = 12 területű háromszög magassága m = (2·12)/6 = 4. Így C₁(2; 4), C₂(5; 4) és C₃(1; -4) mind 12 területegységű háromszöget ad!',
  },

  // ── 9. Rácssokszögek ellenőrzése és tipikus csapdák ──
  { type: 'section', title: 'Rácssokszögek ellenőrzése és tipikus csapdák' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Négyszögek felismerése koordinátákból és gyors ellenőrzés',
    body: `Mielőtt leírod a végeredményt, ellenőrizd a következőket:

| Négyszög | Miből ismered fel a koordinátákon? |
|---|---|
| **Téglalap** | Tengelypárhuzamos esetben 2-2 egyenlő $x$ és $y$; általánosan az átlók egyenlők és felezik egymást. |
| **Négyzet** | Téglalap, és minden oldala egyenlő hosszú (ferdén: $(\\Delta x; \\Delta y)$ és $(-\\Delta y; \\Delta x)$ lépések). |
| **Paralelogramma** | Szemközti oldalai azonos $(\\Delta x; \\Delta y)$ lépéssel jönnek létre, az átlók felezik egymást. |
| **Rombusz** | Paralelogramma, és mind a 4 oldal azonos lépéshosszú; átlói merőlegesek ($T = \\frac{e \\cdot f}{2}$). |
| **Deltoid** | Két-két szomszédos oldal egyenlő, a két átló merőleges, az egyik felezi a másikat. |
| **Trapéz** | Csak egy pár szemközti oldala párhuzamos (pl. két vízszintes oldal, különböző hosszúsággal). |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A csúcsok sorrendjének eltévesztése paralelogrammánál',
    wrong: `„Az $ABCD$ paralelogrammában $A(1; 1)$, $B(4; 1)$, $C(5; 3)$, ezért $D = B + C - A = (8; 3)$.”`,
    why: `Ha $D(8; 3)$ lenne, akkor az $A \\to B \\to C \\to D$ sorrendben az $AB$ és $CD$ oldalak nem szemközt lennének — ez az $ABDC$ paralelogramma, nem az $ABCD$!`,
    right: `Mindig a **szemközti** $A$ és $C$ csúcsokat add össze, és a $B$-t vond ki ($x_A + x_C = x_B + x_D$): $D = A + C - B = (2; 3)$.`,
  },
  {
    type: 'tip',
    title: 'Józanész-becslés és kapcsolat más témakörökkel',
    body: `- **Rácsnégyzet-becslés:** a kiszámolt terület soha nem lehet nagyobb, mint a köré rajzolt nagy téglalap területe! Mindig számold meg fejben körülbelül, hány egész négyzet fér az alakzatba.
- **Ferde oldalak kerülete (8. o.):** ha egy ferde oldal lépése $\\Delta x = 3$ és $\\Delta y = 4$, a hossza a **7.7 Pitagorasz-tételből** $\\sqrt{3^2 + 4^2} = 5$.
- **Tükrözések és eltolások (8. o.):** a csúcsok tengelyes és középpontos tükrözéséhez lásd a **8.6 Transzformációk a koordináta-rendszerben** altémát!`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Mekkora az $A(-3; 2)$ és $B(5; 2)$ pontok közötti szakasz hossza?`,
        options: ['$2\\text{ egység}$', '$8\\text{ egység}$', '$9\\text{ egység}$'],
        correct: 1,
        feedback: `Mindkét pont $y$-koordinátája $2$, tehát a szakasz vízszintes. Hossza: $5 - (-3) = 8\\text{ egység}$.`,
      },
      {
        question: `Egy tengelypárhuzamos téglalap három csúcsa $A(1; -2)$, $B(6; -2)$ és $C(6; 3)$. Mi a $D$ csúcs koordinátája?`,
        options: ['$(1; 3)$', '$(3; 1)$', '$(6; 1)$'],
        correct: 0,
        feedback: `A $6$ és a $-2$ kétszer szerepel; a hiányzó $x = 1$ és $y = 3$, így $D(1; 3)$.`,
      },
      {
        question: `Egy $A(0; 0)$, $B(4; 0)$, $C(4; 3)$ csúcsú derékszögű háromszög hány területegység?`,
        levels: HATODIK,
        options: ['$6$', '$7$', '$12$'],
        correct: 0,
        feedback: `Az $AB = 4$ és $BC = 3$ befogók tengelypárhuzamosak, így $T = \\frac{4 \\cdot 3}{2} = 6\\text{ területegység}$.`,
      },
      {
        question: `Az $ABCD$ paralelogramma három csúcsa $A(-2; 1)$, $B(3; 1)$ és $C(5; 4)$. Mi a $D$ csúcs koordinátája?`,
        levels: NYOLCADIK,
        options: ['$(0; 4)$', '$(10; 4)$', '$(0; 3)$'],
        correct: 0,
        feedback: `$B \\to A$ lépés $(-5; 0)$. Ugyanez $C(5; 4)$-ből: $D(5 - 5; 4 + 0) = (0; 4)$.`,
      },
      {
        question: `Az $A(0; 0)$ és $B(8; 0)$ alapú háromszög területe $12\\text{ területegység}$, a $C$ csúcs az $y$-tengelyen van. Melyek lehetnek a $C$ csúcs koordinátái?`,
        levels: NYOLCADIK,
        options: ['Csak $(0; 3)$', '$(0; 3)$ vagy $(0; -3)$', '$(0; 1{,}5)$ vagy $(0; -1{,}5)$'],
        correct: 1,
        feedback: `A magasság $m = \\frac{2 \\cdot 12}{8} = 3$. Az $x$-tengely mindkét oldalán van megoldás: $(0; 3)$ és $(0; -3)$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Kidolgozott feladatok téglalap és négyzet hiányzó csúcsáról, tengelypárhuzamos L- és U-alakzatokról és derékszögű háromszögekről.`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Kidolgozott feladatok a befoglaló téglalapos módszerről, ferde négyzetről, paralelogrammáról, felezőpontról és adott területű több megoldásos feladatokról.`,
  },
];
