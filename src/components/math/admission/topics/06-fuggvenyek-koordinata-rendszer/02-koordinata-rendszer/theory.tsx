import type { ExamType, LessonBlock } from '../../../types';
import {
  CoordPlaneFigure,
  DiagonalDistanceFigure,
  GridDistanceMidpointFigure,
  ParallelLinesFigure,
  PointSymmetryFigure,
} from './figures';

// Szintek (a 6.2 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Tengelyek és origó:** a vízszintes tengely az **$x$-tengely** (abszcissza), a függőleges az **$y$-tengely** (ordináta); metszéspontjuk az **origó**, koordinátája $O(0; 0)$.`,
  `**Rendezett számpár $(x; y)$:** az **első** szám ($x$) mindig a vízszintes elmozdulást (jobbra $+$ / balra $-$), a **második** szám ($y$) a függőleges elmozdulást (fel $+$ / le $-$) mutatja!`,
  `**Pontok a tengelyeken:** az $x$-tengely minden pontjának második koordinátája $0$, azaz $(a; 0)$; az $y$-tengely minden pontjának első koordinátája $0$, azaz $(0; b)$.`,
  `**Feles koordináták:** az $0{,}5$-re végződő koordináták (pl. $2{,}5$ vagy $-1{,}5$) pontosan két egész rácsvonal közötti felezőhelyre esnek.`,
  `**Négy síknegyed és tengelypárhuzamos egyenesek:** a síknegyedeket az óramutató járásával **ellentétes** irányban számozzuk ($\\text{I.}$–$\\text{IV.}$); az $x = c$ egyenes függőleges, az $y = c$ egyenes vízszintes.`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Előjelszabályok a síknegyedekben:** $\\text{I.}$ ($x > 0,\\ y > 0$), $\\text{II.}$ ($x < 0,\\ y > 0$), $\\text{III.}$ ($x < 0,\\ y < 0$), $\\text{IV.}$ ($x > 0,\\ y < 0$).`,
  `**Ponttükrözések:** $x$-tengelyre tükrözve az $y$ vált előjelet $(x; -y)$; $y$-tengelyre tükrözve az $x$ vált előjelet $(-x; y)$; az origóra tükrözve **mindkét** koordináta előjelet vált $(-x; -y)$.`,
  `**Tengelypárhuzamos és ferde távolság:** azonos $y$ esetén $d = \\lvert x_2 - x_1 \\rvert$, azonos $x$ esetén $d = \\lvert y_2 - y_1 \\rvert$; ferde szakasznál a tengelypárhuzamos derékszögű segédháromszöggel $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`,
  `**Szakasz felezőpontja és végpont visszaszámítása:** $F\\left(\\frac{x_1+x_2}{2};\\ \\frac{y_1+y_2}{2}\\right)$, illetve $x_B = 2x_F - x_A$, $y_B = 2y_F - y_A$.`,
];

/**
 * 6.2 A derékszögű koordináta-rendszer, pontok ábrázolása – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const koordinataRendszerTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A négyzethálón eddig csak jobbra és felfelé lépkedtünk, pozitív számokkal. A **derékszögű koordináta-rendszer** kiterjeszti ezt a hálót mind a négy irányba: a negatív számok segítségével már a kezdőponttól **balra** és **lefelé** eső helyeket is pontosan megadhatjuk egyetlen számpárral.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi írásbeli egyik biztos pontja az **5. feladat**, amely szinte mindig a derékszögű koordináta-rendszerben kérdez rá pontok leolvasására, **tengelyes vagy origóra vonatkozó tükrözésre**, **szakasz felezőpontjára**, valamint tengelypárhuzamos és ferde távolságokra. Ebben a leckében az alapoktól a biztos, hibamentes pontszámításig mindent átnézünk.`,
  },

  // ── 1. A derékszögű koordináta-rendszer részei ───────────────
  { type: 'section', title: 'A derékszögű koordináta-rendszer részei (tengelyek, origó, egység)' },
  {
    type: 'definition',
    term: 'Tengelyek, origó és egységköz',
    body: `A **derékszögű (Descartes-féle) koordináta-rendszert** két, egymásra merőleges számegyenes alkotja:

- A **vízszintes tengely** az **$x$-tengely** (más néven *abszcisszatengely*), nyila jobbra mutat (értékei jobbra nőnek, balra csökkennek).
- A **függőleges tengely** az **$y$-tengely** (más néven *ordinátatengely*), nyila felfelé mutat (értékei felfelé nőnek, lefelé csökkennek).
- A két tengely metszéspontja a kezdőpont, az **origó**, jele $O$, koordinátája $O(0; 0)$.
- A tengelyeken a $0$-tól az $1$-ig terjedő szakasz az **egységköz** — mindkét tengelyen egyenletesen jelöljük a számokat.`,
  },
  {
    type: 'figure',
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        title="A derékszögű koordináta-rendszer felépítése"
        stepFromOrigin={{ x: 3, y: 2, xText: '+3 (x)', yText: '+2 (y)' }}
        points={[
          { label: 'O', x: 0, y: 0, color: 'slate', showCoords: true, dx: 7, dy: 15 },
          { label: 'P', x: 3, y: 2, color: 'purple', showCoords: true, dx: 8, dy: -8, project: true },
        ]}
        ariaLabel="Derékszögű koordináta-rendszer az origóval és a P(3; 2) ponttal"
      />
    ),
    caption: 'Az origóból kiindulva az x-tengely mentén jobbra/balra, az y-tengely mentén fel/le lépünk.',
  },

  // ── 2. Pontok ábrázolása és leolvasása: az (x; y) sorrend ───
  { type: 'section', title: 'Pontok ábrázolása és leolvasása: az (x; y) sorrend' },
  {
    type: 'rule',
    title: 'A rendezett számpár (x; y) olvasási szabálya',
    body: `Minden síkbeli pont helyét egyetlen **rendezett számpár** adja meg: $P(x; y)$ (a két szám közé pontosvesszőt írunk).

1. **Első koordináta ($x$, abszcissza):** mennyit lépünk az origóból **vízszintesen** ($x > 0$ esetén jobbra, $x < 0$ esetén balra).
2. **Második koordináta ($y$, ordináta):** onnan mennyit lépünk **függőlegesen** ($y > 0$ esetén felfelé, $y < 0$ esetén lefelé).
3. **Feles (törtrészű) koordináták:** a $0{,}5$-re végződő értékek (pl. $E(2{,}5; -1{,}5)$) pontosan két szomszédos egész rácsvonal **közepén** találhatók.`,
  },
  {
    type: 'figure',
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        halfGrid
        title="Egész és feles koordinátájú pontok vetítővonalakkal"
        points={[
          { label: 'A', x: -3, y: 2, color: 'purple', showCoords: true, dx: -16, dy: -10, project: true },
          { label: 'D', x: -1.5, y: -2, color: 'indigo', showCoords: true, dx: -24, dy: 16, project: true },
          { label: 'E', x: 2.5, y: -1.5, color: 'amber', showCoords: true, dx: 8, dy: 12, project: true },
        ]}
        ariaLabel="Koordináta-rendszer egész és feles koordinátájú pontokkal"
      />
    ),
    caption: 'A szaggatott vetítővonalak megmutatják, melyik számot olvassuk le az x-tengelyről és melyiket az y-tengelyről.',
  },
  {
    type: 'mistake',
    title: 'Az x és az y koordináta felcserélése',
    wrong: `„A $(2; -3)$ ponthoz $2$-t lépek **felfelé**, majd $3$-at **balra**.”`,
    why: `Az első szám mindig a **vízszintes** ($x$) tengelyhez tartozik, a második a **függőleges** ($y$) tengelyhez! A felcserélt lépés a $(-3; 2)$ pontba vezet, ami egy teljesen másik síknegyedben van.`,
    right: `A $P(2; -3)$ ponthoz az origóból **$2$-t jobbra** ($x = 2$), majd **$3$-at lefelé** ($y = -3$) lépünk.`,
  },
  {
    type: 'tip',
    title: 'Memóriatrükk a sorrendhez: „x-ből y-ba, mint az ábécében!”',
    body: `Az ábécében is az **$x$** előzi meg az **$y$**-t, és egy létrán is előbb **odamész** a ház falához (vízszintes lépés: $x$), és csak azután **mászol fel** vagy **ereszkedsz le** (függőleges lépés: $y$).`,
  },

  // ── 3. Pontok a koordinátatengelyeken ((a; 0) és (0; b)) ────
  { type: 'section', title: 'Pontok a koordinátatengelyeken ((a; 0) és (0; b))' },
  {
    type: 'rule',
    title: 'Melyik koordináta nulla a tengelyeken?',
    body: `Ha egy pont pontosan az egyik tengelyen fekszik, akkor a **másik** tengely irányában $0$-t léptünk:
- **Pont az $x$-tengelyen:** nem lépünk sem fel, sem le, ezért **$y = 0$**, alakja **$(a; 0)$** — például $B(3; 0)$ vagy $K(-4; 0)$.
- **Pont az $y$-tengelyen:** nem lépünk sem jobbra, sem balra, ezért **$x = 0$**, alakja **$(0; b)$** — például $C(0; -2)$ vagy $M(0; 3)$.
- **Origó:** mindkét tengelyen rajta van, koordinátája **$O(0; 0)$**.

*Fontos:* a tengelyeken lévő pontok **egyik síknegyedhez sem tartoznak**!`,
  },
  {
    type: 'figure',
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        title="Pontok az x-tengelyen (y = 0) és az y-tengelyen (x = 0)"
        points={[
          { label: 'K', x: -3, y: 0, color: 'emerald', showCoords: true, dx: -22, dy: -11 },
          { label: 'B', x: 3, y: 0, color: 'emerald', showCoords: true, dx: -16, dy: -11 },
          { label: 'M', x: 0, y: 2, color: 'indigo', showCoords: true, dx: 9, dy: -4 },
          { label: 'C', x: 0, y: -2, color: 'indigo', showCoords: true, dx: 9, dy: 5 },
          { label: 'O', x: 0, y: 0, color: 'slate', showCoords: true, dx: 7, dy: 14 },
        ]}
        ariaLabel="Tengelyeken elhelyezkedő pontok: K(-3;0), B(3;0), M(0;2), C(0;-2), O(0;0)"
      />
    ),
    caption: 'Mindig azon a tengelyen fekszik a pont, amelyik koordinátája NEM nulla (kivéve az origót, amely mindkettőn rajta van).',
  },
  {
    type: 'tip',
    title: 'Egy pont távolsága a két koordinátatengelytől',
    body: `Bármely $P(x; y)$ pont esetén:
- az **$x$-tengelytől** mért távolság a második koordináta abszolút értéke: $\\lvert y \\rvert$,
- az **$y$-tengelytől** mért távolság az első koordináta abszolút értéke: $\\lvert x \\rvert$.

Például a $P(-3; 4)$ pont az $x$-tengelytől $4$, az $y$-tengelytől pedig $3$ egységre fekszik!`,
  },

  // ── 4. A négy síknegyed és előjelszabályai ──────────────────
  { type: 'section', title: 'A négy síknegyed és előjelszabályai' },
  {
    type: 'text',
    body: `A két merőleges tengely a síkot **négy tartományra**, úgynevezett **síknegyedekre** osztja. A számozás mindig a jobb felső sarokból indul, és az **óramutató járásával ellentétes** irányban halad körbe római számokkal ($\\text{I.}$, $\\text{II.}$, $\\text{III.}$, $\\text{IV.}$).`,
  },
  {
    type: 'figure',
    figure: (
      <CoordPlaneFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        showQuadrants
        showQuadrantSigns
        title="A négy síknegyed elhelyezkedése és előjelei"
        ariaLabel="A négy síknegyed római számmal és előjelpárral"
      />
    ),
    caption: 'A tengelyeken lévő pontok (ahol x = 0 vagy y = 0) egyik síknegyedhez sem tartoznak!',
  },
  {
    type: 'rule',
    title: 'Melyik előjelpár melyik síknegyedbe esik?',
    body: `| Síknegyed | Elhelyezkedés az origóhoz képest | $x$ koordináta | $y$ koordináta | Mintapont |
|---|---|---|---|---|
| **I. síknegyed** | jobbra és felfelé | pozitív ($+$) | pozitív ($+$) | $A(3; 2)$ |
| **II. síknegyed** | balra és felfelé | negatív ($-$) | pozitív ($+$) | $B(-2; 4)$ |
| **III. síknegyed** | balra és lefelé | negatív ($-$) | negatív ($-$) | $C(-3; -1)$ |
| **IV. síknegyed** | jobbra és lefelé | pozitív ($+$) | negatív ($-$) | $D(4; -2)$ |`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Egyenlőtlenségek a síknegyedekben (8. osztály)',
    body: `A 8. osztályos feladatok gyakran betűs feltétellel teszik próbára a síknegyed-ismeretet:
- Ha $x > 0$ és $y < 0$, akkor a pont a **IV. síknegyedben** van.
- Ha $x \\cdot y > 0$ (a két koordináta szorzata pozitív), akkor $x$ és $y$ **azonos előjelű**, tehát a pont az **I. vagy a III. síknegyedben** fekszik.
- Ha $x \\cdot y < 0$, akkor $x$ és $y$ **ellentétes előjelű** (**II. vagy IV. síknegyed**).
- Ha $x \\cdot y = 0$, akkor legalább az egyik koordináta $0$, vagyis a pont **valamelyik tengelyen** helyezkedik el!`,
  },

  // ── 5. Tengelypárhuzamos egyenesek (x = c és y = c) és rácstávolság ─
  { type: 'section', title: 'Tengelypárhuzamos egyenesek (x = c és y = c) és rácstávolság' },
  {
    type: 'rule',
    title: 'Függőleges (x = c) és vízszintes (y = c) egyenesek, tengelypárhuzamos távolság',
    body: `- Az **$x = c$** egyenes azoknak a pontoknak a halmaza, amelyeknek az első koordinátája állandó ($c$) — ez egy **függőleges** egyenes (párhuzamos az $y$-tengellyel!).
- Az **$y = c$** egyenes azoknak a pontoknak a halmaza, amelyeknek a második koordinátája állandó ($c$) — ez egy **vízszintes** egyenes (párhuzamos az $x$-tengellyel!).
- **Tengelypárhuzamos távolság:**
  - **Vízszintes szakaszon ($y_1 = y_2$):** $d = \\lvert x_2 - x_1 \\rvert$. Például $A(-2; 2)$ és $B(4; 2)$ távolsága $\\lvert 4 - (-2) \\rvert = 6\\text{ egység}$.
  - **Függőleges szakaszon ($x_1 = x_2$):** $d = \\lvert y_2 - y_1 \\rvert$. Például $C(1; -3)$ és $D(1; 2)$ távolsága $\\lvert 2 - (-3) \\rvert = 5\\text{ egység}$.`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelLinesFigure
        xMin={-4}
        xMax={5}
        yMin={-3}
        yMax={4}
        vLines={[{ x: 2, label: 'x = 2', color: 'indigo' }]}
        hLines={[{ y: -1, label: 'y = −1', color: 'emerald' }]}
        points={[
          { label: 'M', x: 2, y: -1, color: 'rose', showCoords: true, dx: 8, dy: -8 },
        ]}
        title="Az x = 2 függőleges és az y = −1 vízszintes egyenes metszéspontja"
        ariaLabel="Az x = 2 és y = -1 egyenesek metszéspontja az M(2; -1) pontban"
      />
    ),
    caption: 'Az x = 2 egyenes minden pontjában x = 2, az y = −1 egyenes minden pontjában y = −1; metszéspontjuk M(2; −1).',
  },
  {
    type: 'figure',
    figure: (
      <GridDistanceMidpointFigure
        ax={-2}
        ay={2}
        bx={4}
        by={2}
        xMin={-3}
        xMax={5}
        yMin={-1}
        yMax={4}
        showDistance
        showMidpoint={false}
        title="Vízszintes szakasz távolsága: |4 − (−2)| = 6 egység"
        ariaLabel="A(-2; 2) és B(4; 2) vízszintes szakasz 6 egység távolsággal"
      />
    ),
    caption: 'Ellentétes előjelű koordinátáknál a két pont az origó két oldalán van, így a távolságok összeadódnak (2 + 4 = 6).',
  },
  {
    type: 'tip',
    title: 'Hogyan jegyezd meg az x = c és az y = c irányát?',
    body: `- Az **$x = 2$** egyenesen minden pontnak $2$ az első koordinátája: $(2; 0),\\ (2; 1),\\ (2; -3)$ — ezek egymás alatt-fölött állnak, tehát az egyenes **függőleges**!
- Az **$y = -1$** egyenesen minden pontnak $-1$ a második koordinátája: $(0; -1),\\ (3; -1),\\ (-2; -1)$ — ezek egymás mellett állnak, tehát az egyenes **vízszintes**!`,
  },

  // ── 6. Tengelyes és középpontos ponttükrözés (8. osztály) ───
  { type: 'section', levels: NYOLCADIK, title: 'Tengelyes és középpontos ponttükrözés (x-re, y-ra, origóra)' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A koordináta-rendszerben gyakran kell egy pontot az **$x$-tengelyre**, az **$y$-tengelyre** vagy az **origóra** tükrözni. *(Megjegyzés: az általános egyenesekre és tetszőleges pontokra vonatkozó geometriai transzformációkkal részletesen a 8. témakör 8.6-os altémája foglalkozik.)*`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PointSymmetryFigure
        px={3}
        py={2}
        mode="all"
        title="A P(3; 2) pont tükörképei"
        ariaLabel="A P(3; 2) pont tükörképei az x-tengelyre, az y-tengelyre és az origóra"
      />
    ),
    caption: 'Figyeld meg: az x-tengelyre tükrözés függőlegesen „billenti át” a pontot, az y-tengelyre tükrözés vízszintesen, az origóra tükrözés pedig mindkét irányban.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A három alapvető tükrözés koordinátaszabálya',
    body: `Legyen a kiindulási pont $P(x; y)$:

| Tükrözés | Mi marad változatlan? | Mi vált előjelet? | Tükörkép koordinátája |
|---|---|---|---|
| **$x$-tengelyre** | az $x$ koordináta | az $y$ koordináta | $P_x(x; -y)$ |
| **$y$-tengelyre** | az $y$ koordináta | az $x$ koordináta | $P_y(-x; y)$ |
| **Origóra $(0; 0)$** | egyik sem | **mindkét** koordináta | $P_O(-x; -y)$ |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri, melyik koordináta vált előjelet',
    wrong: `„Ha a $P(3; 2)$ pontot az **$x$-tengelyre** tükrözöm, akkor az $x$ koordináta vált előjelet, tehát $(-3; 2)$ lesz.”`,
    why: `Ha az $x$-tengely a tükör, akkor a tükör **vízszintes**! A pont ugyanazon a függőleges vonalon marad (tehát $x = 3$ **nem változik**), viszont ami eddig a tengely fölött volt ($+2$), az pontosan ugyanannyival a tengely alá kerül ($-2$).`,
    right: `Az $x$-tengelyre tükrözéskor az $x$ marad, az $y$ vált előjelet: $P_x(3; -2)$. (Hasonlóan az $y$-tengelyre tükrözéskor az $y$ marad: $P_y(-3; 2)$.)`,
  },

  // ── 7. Szakasz felezőpontja és a másik végpont visszaszámítása ─
  { type: 'section', levels: NYOLCADIK, title: 'Szakasz felezőpontja és a másik végpont visszaszámítása' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A felezőpont képlete és a végpont visszaszámítása',
    body: `Egy **tetszőleges** $A(x_1; y_1)$ és $B(x_2; y_2)$ végpontú szakasz felezőpontja a két végpont koordinátáinak **számtani közepe (átlaga)**:
$$
F\\left(\\frac{x_1 + x_2}{2};\\ \\frac{y_1 + y_2}{2}\\right)
$$
Például az $A(-3; 1)$ és $B(3; -2)$ szakasz felezőpontja $F\\left(\\frac{-3+3}{2};\\ \\frac{1+(-2)}{2}\\right) = F(0; -0{,}5)$.

**Visszaszámítás felezőpontból ($A$ és $F$ adott, keressük $B$-t):**
1. **Lépésmódszerrel:** nézd meg, mennyit léptél $A$-ból $F$-be ($\\Delta x = x_F - x_A$, $\\Delta y = y_F - y_A$), és pontosan **ugyanannyit lépj tovább** $F$-ből!
2. **Képlettel:** $x_B = 2x_F - x_A$ és $y_B = 2y_F - y_A$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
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
        title="Ferde szakasz felezőpontja: A(−3; 1) és B(3; −2) → F(0; −0,5)"
        ariaLabel="A(-3; 1) és B(3; -2) szakasz felezőpontja az F(0; -0,5) pontban"
      />
    ),
    caption: 'A felezőpont képlete vízszintes, függőleges és ferde szakaszokra is ugyanúgy működik!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <GridDistanceMidpointFigure
        ax={-2}
        ay={3}
        bx={4}
        by={-1}
        xMin={-3}
        xMax={5}
        yMin={-2}
        yMax={4}
        showMidpoint
        title="Végpont visszaszámítása: A(−2; 3) → F(1; 1) (+3; −2) → B(4; −1)"
        ariaLabel="Lépésmódszer A(-2; 3) pontból F(1; 1) felezőponton át a B(4; -1) végpontba"
      />
    ),
    caption: 'A-ból F-be +3-at jobbra és −2-t lefelé léptünk; ugyanezt megismételve F-ből megkapjuk a B(4; −1) végpontot.',
  },

  // ── 8. Ferde szakaszok és távolság a koordináta-rendszerben ──
  { type: 'section', levels: NYOLCADIK, title: 'Ferde szakaszok és távolság a koordináta-rendszerben' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Távolságszámítás derékszögű segédháromszöggel (Pitagorasz-tétel)',
    body: `Ha két pont **nem** azonos vízszintes és **nem** azonos függőleges egyenesen fekszik ($x_1 \\neq x_2$ és $y_1 \\neq y_2$), akkor az $AB$ szakasz **ferde**. Hosszát nem a két különbség összege adja, hanem egy tengelypárhuzamos befogójú **derékszögű háromszög** átfogójaként számoljuk ki!

- Vízszintes befogó: $\\Delta x = \\lvert x_2 - x_1 \\rvert$
- Függőleges befogó: $\\Delta y = \\lvert y_2 - y_1 \\rvert$
- Az $AB$ szakasz hossza a Pitagorasz-tétellel:
$$
d(A, B) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}
$$
*Felvételi tipp:* nagyon gyakran szép **pitagoraszi számhármasok** jönnek ki, például $(3; 4; 5)$, $(6; 8; 10)$ vagy $(5; 12; 13)$!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <DiagonalDistanceFigure
        ax={-1}
        ay={-1}
        bx={3}
        by={2}
        xMin={-3}
        xMax={5}
        yMin={-2}
        yMax={4}
        title="Ferde szakasz hossza: Δx = 4, Δy = 3 → d = √(4² + 3²) = 5"
        ariaLabel="A(-1; -1) és B(3; 2) pontok távolsága derékszögű segédháromszöggel: 5 egység"
      />
    ),
    caption: 'A tengelypárhuzamos befogók hossza Δx = 4 és Δy = 3, így a derékszögű háromszög átfogója pontosan 5 egység.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Ferde szakasznál a két tengelykülönbséget összeadja',
    wrong: `„Az $A(-1; -1)$ és $B(3; 2)$ pontok távolsága $\\Delta x + \\Delta y = 4 + 3 = 7$ egység.”`,
    why: `A $4 + 3 = 7$ csak a **rácsvonalakon** mért úthossz (Manhattan-távolság)! A két pontot összekötő egyenes szakasz ennél rövidebb, mert a derékszögű háromszög **átfogója**.`,
    right: `Pitagorasz-tétellel $d = \\sqrt{4^2 + 3^2} = \\sqrt{25} = \\mathbf{5\\text{ egység}}$.`,
  },

  // ── 9. Koordinátás felvételi feladatok ellenőrzése ──────────
  { type: 'section', title: 'Koordinátás felvételi feladatok ellenőrzése' },
  {
    type: 'rule',
    title: '5 gyors ellenőrző lépés a biztos pontokért',
    body: `Mielőtt továbblépsz egy koordináta-rendszeres feladaton, ellenőrizd:
1. **Sorrend:** minden pontnál az első szám az $x$ (vízszintes), a második az $y$ (függőleges)?
2. **Tengelypontok:** $(a; 0)$ az $x$-tengelyen, $(0; b)$ az $y$-tengelyen van — és egyik sem tartozik síknegyedhez!
3. **Síknegyed-próba:** a kiszámolt pont előjelei egyeznek azzal a síknegyeddel, ahová az ábrán esik?
4. **Tükrözés és felezőpont (8. o.):** $x$-tengelyre tükrözve az $x$ marad; felezőpontnál ellenőrizd vissza: a két végpont átlaga tényleg $F$-et adja?
5. **Távolság előjelei:** ellentétes előjelű koordinátáknál a különbség **összeadást** jelent ($\\lvert 4 - (-2) \\rvert = 6$)!`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelLinesFigure
        xMin={-4}
        xMax={4}
        yMin={-3}
        yMax={3}
        polygon={[
          [-2, -1],
          [3, -1],
          [3, 2],
          [-2, 2],
        ]}
        points={[
          { label: 'A', x: -2, y: -1, color: 'indigo', showCoords: true, dx: -44, dy: 15 },
          { label: 'B', x: 3, y: -1, color: 'indigo', showCoords: true, dx: 6, dy: 15 },
          { label: 'C', x: 3, y: 2, color: 'emerald', showCoords: true, dx: 6, dy: -8 },
          { label: 'D', x: -2, y: 2, color: 'indigo', showCoords: true, dx: -44, dy: -8 },
        ]}
        title="Összetett ellenőrzés: tengelypárhuzamos téglalap négy síknegyedben"
        ariaLabel="Téglalap a koordináta-rendszerben: A(-2;-1), B(3;-1), C(3;2), D(-2;2)"
      />
    ),
    caption: 'Minden csúcs más-más síknegyedben van, a vízszintes oldalak hossza |3 − (−2)| = 5, a függőlegeseké |2 − (−1)| = 3.',
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik tengelyen fekszik a $P(0; -5)$ pont?`,
        options: ['Az $x$-tengelyen', 'Az $y$-tengelyen', 'A III. síknegyedben'],
        correct: 1,
        feedback: `Mivel az első koordináta $x = 0$, az origóból nem lépünk sem jobbra, sem balra, csak $5$-öt lefelé: a pont az **$y$-tengelyen** van.`,
      },
      {
        question: `Melyik síknegyedben helyezkedik el a $Q(-4; 3)$ pont?`,
        options: ['I. síknegyed', 'II. síknegyed', 'IV. síknegyed'],
        correct: 1,
        feedback: `A $Q$ pontnál $x = -4$ (balra) és $y = 3$ (felfelé), ez a **II. síknegyed**.`,
      },
      {
        question: `Hogyan jutunk el az origóból az $R(2{,}5; -1)$ pontba?`,
        options: [
          '$2{,}5$ egységet jobbra és $1$ egységet lefelé',
          '$1$ egységet balra és $2{,}5$ egységet felfelé',
          '$2{,}5$ egységet felfelé és $1$ egységet balra',
        ],
        correct: 0,
        feedback: `Az első szám ($x = 2{,}5$) jobbra lépést, a második ($y = -1$) lefelé lépést jelent.`,
      },
      {
        question: `Melyik pont fekszik az **$x = 3$** és az **$y = -2$** egyenesek metszéspontjában?`,
        options: ['$(3; -2)$', '$(-2; 3)$', '$(3; 2)$'],
        correct: 0,
        feedback: `A metszéspont mindkét feltételt teljesíti: $x = 3$ és $y = -2$, tehát **$(3; -2)$**.`,
      },
      {
        question: `Mi a $P(-3; 5)$ pont $x$-tengelyre vonatkozó tükörképének koordinátája?`,
        levels: NYOLCADIK,
        options: ['$(3; 5)$', '$(-3; -5)$', '$(3; -5)$'],
        correct: 1,
        feedback: `Az $x$-tengelyre tükrözéskor az $x$ koordináta változatlan marad, az $y$ előjelet vált: **$(-3; -5)$**.`,
      },
      {
        question: `Hány egység az $A(-4; 3)$ és a $B(5; 3)$ pontok távolsága?`,
        levels: NYOLCADIK,
        options: ['$1\\text{ egység}$', '$9\\text{ egység}$', '$12\\text{ egység}$'],
        correct: 1,
        feedback: `Mindkét pontnál $y = 3$, tehát vízszintes szakaszon vannak. Távolságuk: $\\lvert 5 - (-4) \\rvert = 5 + 4 = \\mathbf{9\\text{ egység}}$.`,
      },
      {
        question: `Mennyi az $A(-2; 4)$ és $B(6; -2)$ szakasz felezőpontja?`,
        levels: NYOLCADIK,
        options: ['$F(2; 1)$', '$F(4; 2)$', '$F(2; 3)$'],
        correct: 0,
        feedback: `$F\\left(\\frac{-2+6}{2};\\ \\frac{4+(-2)}{2}\\right) = F\\left(\\frac{4}{2};\\ \\frac{2}{2}\\right) = \\mathbf{F(2; 1)}$.`,
      },
      {
        question: `Mekkora az $A(1; 1)$ és a $B(4; 5)$ pontok távolsága a koordináta-rendszerben?`,
        levels: NYOLCADIK,
        options: ['$5\\text{ egység}$', '$7\\text{ egység}$', '$12\\text{ egység}$'],
        correct: 0,
        feedback: `$\\Delta x = 4 - 1 = 3$, $\\Delta y = 5 - 1 = 4$, így a Pitagorasz-tétellel $d = \\sqrt{3^2 + 4^2} = \\sqrt{25} = \\mathbf{5\\text{ egység}}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a lépésről lépésre kidolgozott alap-, közepes és nehéz feladatokat, a tipikus felvételi hibákat és a pontozott mintafeladatokat!`,
  },
];
