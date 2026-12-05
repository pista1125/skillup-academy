import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositeRectGridFigure,
  EnclosingBoxAreaFigure,
  MissingVertexFigure,
  PolygonGridFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Csúcsok és oldalhosszak:** a sokszög csúcsait **körüljárási sorrendben** kötjük össze; két azonos $y$-koordinátájú (vízszintes) pont távolsága $\\lvert x_2 - x_1 \\rvert$, két azonos $x$-koordinátájú (függőleges) ponté $\\lvert y_2 - y_1 \\rvert$.`,
  `**Téglalap és négyzet hiányzó csúcsa:** tengelypárhuzamos téglalapnál az $x$- és az $y$-koordináták **párban ismétlődnek** (két $x$-érték, két $y$-érték). Négyzetnél ellenőrizd, hogy a szélesség és a magasság **egyenlő**!`,
  `**Kerület és terület tengelypárhuzamosan:** téglalapnál $K = 2(a + b)$ és $T = a \\cdot b$. Összetett L-alakzatok területét úgy kapod meg, hogy **felbontod két (vagy több) téglalapra**, és összeadod a területeiket.`,
  `**Derékszögű háromszög a rácson:** ha a két befogó tengelypárhuzamos ($a$ és $b$ hosszú), a területe $T = \\frac{a \\cdot b}{2}$.`,
];

const SUMMARY_NYOLCADIK = [
  `**Hiányzó 4. csúcs általánosan:** az $ABCD$ paralelogrammában (és téglalapban, négyzetben, rombuszban) a szemközti oldalak párhuzamosak és egyenlők, ezért a $B \\to A$ eltolási lépés ugyanaz, mint a $C \\to D$ lépés: $D = A + C - B$.`,
  `**Deltoid hiányzó csúcsa:** az $AC$ szimmetriaátló felezi a $BD$ átlót és merőleges rá — tengelypárhuzamos átlók esetén $D$ egyszerűen $B$ tükörképe az $AC$ tengelyre!`,
  `**Rácssokszög területe befoglaló téglalappal (kiegészítés):** rajzolj a sokszög köré tengelypárhuzamos téglalapot, és vond ki belőle a sarkokban keletkező derékszögű háromszögeket: $T = T_{\\text{téglalap}} - (T_1 + T_2 + \\dots)$.`,
  `**Darabolás és átlós terület:** gyakran érdemes a sokszöget egy rácsvonal mentén két háromszögre (vagy trapézra) vágni. Rombusz és deltoid esetén az átlókból is számolhatsz: $T = \\frac{e \\cdot f}{2}$.`,
];

/**
 * 6.3 Alakzatok a koordináta-rendszerben – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const alakzatokKoordTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha már biztosan ábrázolsz pontokat a derékszögű koordináta-rendszerben, a következő lépés az, hogy **síkidomokat** – háromszögeket, téglalapokat, négyzeteket és összetett L-alakzatokat – építsünk belőlük. A 6. osztályos felvételin gyakran kérdeznek **hiányzó csúcsot**, valamint tengelypárhuzamos oldalakból álló alakzatok **kerületét és területét** egy rácsnégyzet $= 1$ egység alapon.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az 5. feladat szinte mindig a koordináta-rendszerre épül, és főszerepben állnak a **rácssokszögek**: hogyan számold ki egy ferdén álló háromszög vagy négyszög **területét befoglaló téglalappal (kiegészítéssel)** vagy **darabolással**, és hogyan találd meg egy téglalap, **paralelogramma**, **rombusz** vagy **deltoid** hiányzó negyedik csúcsát. Emellett a **8.6-os altémában** tanult tengelyes és középpontos tükrözések is gyakran társulnak ezekhez a feladatokhoz.`,
  },

  // ── 1. Alakzatok ábrázolása és oldalhosszak a rácson ───────
  { type: 'section', title: 'Alakzatok ábrázolása és oldalhosszak a rácson' },
  {
    type: 'definition',
    term: 'Rácssokszög és körüljárási sorrend',
    body: `Ha egy sokszög minden csúcsa egész koordinátájú rácspontra esik, **rácssokszögnek** nevezzük. Az $ABCD$ jelölésben a csúcsok **sorrendje kötött**: az oldalakat mindig ebben a sorrendben húzzuk meg ($A \\to B \\to C \\to D \\to A$), így az $A$ és $C$, illetve a $B$ és $D$ szemközti csúcsok (átlók).`,
  },
  {
    type: 'rule',
    title: 'Vízszintes és függőleges szakaszok hossza',
    body: `Ha egy oldal **vízszintes** (párhuzamos az $x$-tengellyel), akkor a két végpont $y$-koordinátája **megegyezik**, a szakasz hossza pedig az $x$-koordináták különbsége:
- Például $A(-2; 3)$ és $B(4; 3)$ esetén a hossz $4 - (-2) = 6\\text{ egység}$.

Ha egy oldal **függőleges** (párhuzamos az $y$-tengellyel), akkor a két végpont $x$-koordinátája **megegyezik**, a hossza pedig az $y$-koordináták különbsége:
- Például $B(4; 3)$ és $C(4; -1)$ esetén a hossz $3 - (-1) = 4\\text{ egység}$.`,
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

  // ── 2. Téglalap és négyzet hiányzó csúcsa ─────────────────
  { type: 'section', title: 'Téglalap és négyzet hiányzó csúcsa' },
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
    title: 'Mi történik, ha nem kötött a csúcsok sorrendje?',
    body: `Ha a feladat **ABCD téglalapot** kér, akkor $D$ helye egyértelmű, mert $A \\to B \\to C \\to D$ a körüljárási sorrend. Ha viszont a szöveg csak annyit mond, hogy *„adj meg egy negyedik pontot úgy, hogy a négy pont egy négyzet (vagy téglalap) csúcsai legyenek”*, akkor figyelj rá, hogy tengelypárhuzamos esetben csak egy pont egészíti ki téglalappá a három derékszöget bezáró csúcsot.`,
  },

  // ── 3. Tengelypárhuzamos alakzatok kerülete és területe (6. osztály) ─
  {
    type: 'section',
    title: 'Tengelypárhuzamos alakzatok kerülete és területe',
    levels: HATODIK,
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Téglalap, négyzet, L-alakzat és derékszögű háromszög',
    body: `A koordináta-rendszer négyzethálója segít, hogy minden területet és kerületet könnyedén kiszámoljunk (ha egy rácsnégyzet oldala $1$ egység, területe $1$ területegység):
- **Téglalap:** ha oldalai $a$ és $b$ egység hosszúak, akkor $K = 2 \\cdot (a + b)$ és $T = a \\cdot b$.
- **Négyzet:** ha oldala $a$ egység, akkor $K = 4 \\cdot a$ és $T = a \\cdot a$.
- **Összetett (L- vagy T-alakú) sokszög:** húzz egy szaggatott függőleges vagy vízszintes osztóvonalat, amivel a figurát **két téglalapra bontod**! Számold ki külön a két téglalap területét, és add össze őket! A **kerülethez** pedig haladj körbe az alakzat határvonalán, és add össze az összes külső oldal hosszát!
- **Tengelypárhuzamos befogójú derékszögű háromszög:** ha két oldala a rácsvonalakon fut ($a$ és $b$ hosszú befogók), akkor pontosan a hozzá tartozó téglalap **fele**, ezért $T = \\frac{a \\cdot b}{2}$.`,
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
    caption: 'Az L-alakzat egy függőleges vonallal (x = 3) két téglalapra bontható: 2 · 4 = 8 és 3 · 2 = 6, összesen 14 területegység.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A belső vágóvonal beleszámítása a kerületbe',
    wrong: `„A két téglalap kerülete külön-külön $2 \\cdot (2+4) = 12$ és $2 \\cdot (3+2) = 10$, tehát az L-alakzat kerülete $12 + 10 = 22$ egység.”`,
    why: `A belső vágóvonal ($x = 3$, hossza $2$ egység) **belül van**, nem a külső határon! Ha összeadod a két rész kerületét, ezt a belső szakaszt kétszer is beleszámolod.`,
    right: `A **területek** összeadhatók ($8 + 6 = 14$), a **kerülethez** viszont haladj végig a külső oldalak mentén: $5 + 2 + 3 + 2 + 2 + 4 = 18\\text{ egység}$!`,
  },

  // ── 4. Paralelogramma, rombusz és deltoid hiányzó csúcsa (8. osztály) ─
  {
    type: 'section',
    title: 'Paralelogramma, rombusz és deltoid hiányzó csúcsa',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A lépésazonosság (eltolás) módszere paralelogramma és rombusz esetén',
    body: `Az $ABCD$ **paralelogrammában** (és speciális eseteiben: téglalapban, négyzetben, **rombuszban**) a szemközti oldalak párhuzamosak és egyenlő hosszúak. Ez a rácson azt jelenti, hogy:
- Amennyit jobbra/balra és fel/le lépünk a $B$ csúcsból az $A$ csúcsba ($\\Delta x = x_A - x_B$, $\\Delta y = y_A - y_B$), **pontosan ugyanannyit** kell lépnünk a $C$ csúcsból a $D$ csúcsba!
- Képletben:
$$
D = (x_C + x_A - x_B;\\ y_C + y_A - y_B)
$$

*(Ellenőrzés átlók felezőpontjával: az $AC$ és a $BD$ átló felezőpontja közös, így $x_A + x_C = x_B + x_D$ és $y_A + y_C = y_B + y_D$.)*`,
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
    title: 'Deltoid hiányzó csúcsa',
    body: `A **deltoid** olyan négyszög, amelynek van két-két szomszédos egyenlő oldala, ezért tengelyesen szimmetrikus az egyik átlójára (a szimmetriaátlóra):
- Ha a feladat szerint az **$AC$ átló a szimmetriatengely**, akkor a $D$ csúcs a $B$ csúcs **tükörképe az $AC$ egyenesre**!
- Tengelypárhuzamos (vízszintes vagy függőleges) $AC$ átló esetén ez különösen egyszerű:
  - Ha $AC$ **vízszintes** ($y = c$ egyenesen fekszik), akkor $x_D = x_B$, és a távolság $y$-irányban ugyanannyi a túloldalon: $y_D = 2c - y_B$.
  - Ha $AC$ **függőleges** ($x = c$), akkor $y_D = y_B$, és $x_D = 2c - x_B$.
  - Emlékeztető: a tengelyes tükrözés részleteit a **8.6 Transzformációk a koordináta-rendszerben** altémában gyakorolhatod tovább.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A csúcsok sorrendjének eltévesztése',
    wrong: `„Az $ABCD$ paralelogrammában $A(1; 1)$, $B(4; 1)$, $C(5; 3)$, ezért $D = B + C - A = (8; 3)$.”`,
    why: `A tanuló az $AB$ és $BC$ oldalakat figyelmen kívül hagyva a $B$ csúcsot tükrözte rossz irányba! Ha $D(8; 3)$ lenne, akkor az $A \\to B \\to C \\to D$ sorrendben az $AB$ és $CD$ oldalak nem szemközt lennének, sőt az alakzat $ABDC$ paralelogramma lenne, nem $ABCD$!`,
    right: `Mindig a **szemközti** $A$ és $C$ csúcsokat add össze, és a $B$-t vond ki ($x_A + x_C = x_B + x_D$): $D = A + C - B = (1 + 5 - 4;\\ 1 + 3 - 1) = (2; 3)$.`,
  },

  // ── 5. Rácssokszög területe befoglaló téglalappal és darabolással (8. osztály) ─
  {
    type: 'section',
    title: 'Rácssokszög területe befoglaló téglalappal és darabolással',
    levels: NYOLCADIK,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a sokszög oldalai általában **ferdék** a négyzethálón, ezért egyik oldal hossza sem olvasható le közvetlenül a rácsról. Ilyenkor két biztos módszerünk van a terület kiszámítására.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: '1. módszer: Befoglaló téglalap (kiegészítés)',
    body: `1. Olvasd le a csúcsok legkisebb és legnagyobb $x$-, illetve $y$-koordinátáját ($x_{\\min}, x_{\\max}, y_{\\min}, y_{\\max}$).
2. Rajzold meg a sokszöget éppen körbefogó tengelypárhuzamos **befoglaló téglalapot**, és számold ki a területét: $T_{\\text{téglalap}} = (x_{\\max} - x_{\\min}) \\cdot (y_{\\max} - y_{\\min})$.
3. A téglalapon belül, a sokszögön kívül maradó részek tengelypárhuzamos befogójú **derékszögű háromszögek** (esetleg kisebb téglalapok). Számold ki egyenként a területüket ($\\frac{a \\cdot b}{2}$), majd vond ki őket a befoglaló téglalap területéből!`,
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
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: '2. módszer: Darabolás és átlós területképlet',
    body: `- **Darabolás:** ha a sokszög két csúcsa ugyanarra a vízszintes vagy függőleges rácsvonalra esik, vágd ketté a sokszöget e mentén! Így két olyan háromszöget kapsz, amelyeknek a közös alapja **tengelypárhuzamos**, a magassága pedig azonnal leolvasható.
- **Rombusz és deltoid átlókkal:** ha a rombusz vagy a deltoid egyik (vagy mindkét) átlója tengelypárhuzamos, merőlegesek egymásra, ezért:
$$
T = \\frac{e \\cdot f}{2}
$$`,
  },

  // ── 6. Alakzatok felismerése és tulajdonságai koordinátákból (8. osztály) ─
  {
    type: 'section',
    title: 'Alakzatok felismerése és tulajdonságai koordinátákból',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Mit árulnak el a csúcsok lépései és az átlók?',
    body: `A csúcsok koordinátáiból az alakzat pontos típusa is megállapítható:

| Négyszög | Miből ismered fel a koordinátákon? |
|---|---|
| **Téglalap** | Tengelypárhuzamos esetben 2-2 egyenlő $x$ és $y$; általánosan az átlók egyenlők és felezik egymást. |
| **Négyzet** | Téglalap, és minden oldala egyenlő hosszú (pl. ugyanakkora lépéseltolásokkal, merőlegesen). |
| **Paralelogramma** | Szemközti oldalai azonos $(\\Delta x; \\Delta y)$ lépéssel jönnek létre, az átlók felezik egymást. |
| **Rombusz** | Paralelogramma, és mind a 4 oldal ugyanakkora lépéshosszú (pl. mindegyik oldal $3$ jobbra/balra és $4$ fel/le), átlói merőlegesek. |
| **Deltoid** | Két-két szomszédos oldal egyenlő, a két átló merőleges egymásra, az egyik felezi a másikat. |
| **Trapéz** | Csak egy pár szemközti oldala párhuzamos (pl. két oldal vízszintes, $y$-juk állandó, de a másik kettő nem párhuzamos). |`,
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
        diagonals={[
          [0, 2],
          [1, 3],
        ]}
        sideLabels={[
          { x: 0.5, y: 1, dx: -24, dy: -10, text: 'e = 6' },
          { x: 1, y: 2.2, dx: 24, dy: 0, text: 'f = 8' },
        ]}
        ariaText="ABCD rombusz merőleges átlókkal a koordináta-rendszerben"
      />
    ),
    caption: 'Az ABCD rombusz átlói tengelypárhuzamosak: AC = 6 és BD = 8, így T = (6 · 8) / 2 = 24. A 7.7 Pitagorasz-tételből minden oldal 5, kerülete 20.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Kapcsolat a Pitagorasz-tétellel és a transzformációkkal',
    body: `A ferde oldalak hosszához (például ha a kerületet is kérdezik) a **7.7 Pitagorasz-tétel** segít: egy $\\Delta x = 3$ és $\\Delta y = 4$ lépésű oldal hossza $\\sqrt{3^2 + 4^2} = 5$. Ha pedig a feladat egy csúcs tengelyes vagy középpontos tükrözését, esetleg az alakzat eltolását kéri, nézd át a **8.6 Transzformációk a koordináta-rendszerben** altémát is!`,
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
        question: `Egy rombusz két átlója $e = 6$ és $f = 10$ egység hosszú. Hány területegység a rombusz?`,
        levels: NYOLCADIK,
        options: ['$16$', '$30$', '$60$'],
        correct: 1,
        feedback: `A rombusz átlói merőlegesek, ezért $T = \\frac{e \\cdot f}{2} = \\frac{6 \\cdot 10}{2} = 30\\text{ területegység}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Kidolgozott feladatok téglalap és négyzet hiányzó csúcsáról, tengelypárhuzamos L-alakzatokról és derékszögű háromszögekről.`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Kidolgozott feladatok a befoglaló téglalapos terület- és darabolásos számításokról, valamint a paralelogramma, rombusz és deltoid hiányzó csúcsairól.`,
  },
];
