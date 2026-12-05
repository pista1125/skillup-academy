import type { ExamType, LessonBlock } from '../../../types';
import {
  CoordPlaneFigure,
  GridDistanceMidpointFigure,
  PointSymmetryFigure,
} from './figures';

// Szintek (a 6.2 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Tengelyek és origó:** a vízszintes tengely az **$x$-tengely** (abszcissza), a függőleges az **$y$-tengely** (ordináta); metszéspontjuk az **origó**, koordinátája $O(0; 0)$.`,
  `**Rendezett számpár $(x; y)$:** az **első** szám ($x$) mindig a vízszintes elmozdulást (jobbra $+$ / balra $-$), a **második** szám ($y$) a függőleges elmozdulást (fel $+$ / le $-$) mutatja!`,
  `**Pontok a tengelyeken:** az $x$-tengely minden pontjának második koordinátája $0$, azaz $(x; 0)$; az $y$-tengely minden pontjának első koordinátája $0$, azaz $(0; y)$.`,
  `**Feles koordináták:** az $0{,}5$-re végződő koordináták (pl. $2{,}5$ vagy $-1{,}5$) pontosan két egész rácsvonal közötti felezőhelyre esnek.`,
  `**Négy síknegyed:** az óramutató járásával **ellentétes** irányban számozzuk őket római számokkal ($\\text{I.}$ jobb felső, $\\text{II.}$ bal felső, $\\text{III.}$ bal alsó, $\\text{IV.}$ jobb alsó). A tengelyek pontjai egyik síknegyedhez sem tartoznak!`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Előjelszabályok a síknegyedekben:** $\\text{I.}$ ($x > 0,\\ y > 0$), $\\text{II.}$ ($x < 0,\\ y > 0$), $\\text{III.}$ ($x < 0,\\ y < 0$), $\\text{IV.}$ ($x > 0,\\ y < 0$).`,
  `**Ponttükrözések:** $x$-tengelyre tükrözve az $y$ vált előjelet $(x; -y)$; $y$-tengelyre tükrözve az $x$ vált előjelet $(-x; y)$; az origóra tükrözve **mindkét** koordináta előjelet vált $(-x; -y)$.`,
  `**Tengelypárhuzamos távolság:** azonos $y$ esetén $d = \\lvert x_2 - x_1 \\rvert$, azonos $x$ esetén $d = \\lvert y_2 - y_1 \\rvert$ (ha ellentétes előjelűek, az abszolút értékeik összeadódnak!).`,
  `**Szakasz felezőpontja:** az $A(x_1; y_1)$ és $B(x_2; y_2)$ szakasz felezőpontja a két végpont koordinátáinak számtani közepe: $F\\left(\\frac{x_1+x_2}{2};\\ \\frac{y_1+y_2}{2}\\right)$.`,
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
    body: `A 8. osztályos központi írásbeli egyik biztos pontja az **5. feladat**, amely szinte mindig a derékszögű koordináta-rendszerben kérdez rá pontok leolvasására, **tengelyes vagy origóra vonatkozó tükrözésre**, valamint **szakasz felezőpontjára** és tengelypárhuzamos távolságokra. Ebben a leckében az alapoktól a biztos, hibamentes pontszámításig mindent átnézünk.`,
  },

  // ── 1. A derékszögű koordináta-rendszer részei ───────────────
  { type: 'section', title: 'A derékszögű koordináta-rendszer részei' },
  {
    type: 'definition',
    term: 'Tengelyek, origó és egységköz',
    body: `A **derékszögű (Descartes-féle) koordináta-rendszert** két, egymásra merőleges számegyenes alkotja:

- A **vízszintes tengely** az **$x$-tengely** (más néven *abszcisszatengely*), nyila jobbra mutat (értékei jobbra nőnek, balra csökkennek).
- A **függőleges tengely** az **$y$-tengely** (más néven *ordinátatengely*), nyila felfelé mutat (értékei felfelé nőnek, lefelé csökkennek).
- A két tengely metszéspontja a kezdőpont, az **origó**, jele $O$, koordinátája $O(0; 0)$.
- A tengelyeken az $0$-tól az $1$-ig terjedő szakasz az **egységköz** — mindkét tengelyen egyenletesen jelöljük a számokat.`,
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

  // ── 2. Pontok ábrázolása, leolvasása és a tengelyek pontjai ──
  { type: 'section', title: 'Pontok ábrázolása, leolvasása és a tengelyek pontjai' },
  {
    type: 'rule',
    title: 'A rendezett számpár (x; y) olvasási szabálya',
    body: `Minden síkbeli pont helyét egyetlen **rendezett számpár** adja meg: $P(x; y)$ (a két szám közé pontosvesszőt írunk).

1. **Első koordináta ($x$, abszcissza):** mennyit lépünk az origóból **vízszintesen** ($x > 0$ esetén jobbra, $x < 0$ esetén balra).
2. **Második koordináta ($y$, ordináta):** onnan mennyit lépünk **függőlegesen** ($y > 0$ esetén felfelé, $y < 0$ esetén lefelé).

- **Pont az $x$-tengelyen:** nem lépünk sem fel, sem le, ezért **$y = 0$**, például $A(4; 0)$ vagy $B(-3; 0)$.
- **Pont az $y$-tengelyen:** nem lépünk sem jobbra, sem balra, ezért **$x = 0$**, például $C(0; 3)$ vagy $D(0; -2)$.
- **Feles (törtrészű) koordináták:** a $0{,}5$-re végződő értékek (pl. $E(2{,}5; -1{,}5)$) pontosan két szomszédos egész rácsvonal **közepén** találhatók.`,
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
        title="Egész, tengelyen lévő és feles koordinátájú pontok"
        points={[
          { label: 'A', x: -3, y: 2, color: 'purple', showCoords: true, dx: -16, dy: -10, project: true },
          { label: 'B', x: 3, y: 0, color: 'emerald', showCoords: true, dx: -12, dy: -11 },
          { label: 'C', x: 0, y: -2, color: 'indigo', showCoords: true, dx: 9, dy: 4 },
          { label: 'E', x: 2.5, y: -1.5, color: 'amber', showCoords: true, dx: 8, dy: 12 },
        ]}
        ariaLabel="Koordináta-rendszer tengelyen lévő és feles koordinátájú pontokkal"
      />
    ),
    caption: 'Figyeld meg: B az x-tengelyen fekszik (y = 0), C az y-tengelyen (x = 0), E pedig két rácsvonal közepén.',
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

  // ── 3. A négy síknegyed ──────────────────────────────────────
  { type: 'section', title: 'A négy síknegyed' },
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
- Ha $x \\cdot y = 0$, akkor legalább az egyik koordináta $0$, vagyis a pont **valamelyik tengelyen** helyezkedik el!`,
  },

  // ── 4. Tengelyes és középpontos ponttükrözés (8. osztály) ───
  { type: 'section', levels: NYOLCADIK, title: 'Tengelyes és középpontos ponttükrözés' },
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

  // ── 5. Pontok távolsága rácson és a szakasz felezőpontja (8. o.) ─
  { type: 'section', levels: NYOLCADIK, title: 'Pontok távolsága rácson és a szakasz felezőpontja' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha két pont ugyanazon a vízszintes vagy ugyanazon a függőleges egyenesen fekszik (tengelypárhuzamos szakaszt alkotnak), a távolságukat egyszerűen a különböző koordináták különbségéből kapjuk. Egy **tetszőleges szakasz felezőpontját** pedig mindkét koordináta átlagával számoljuk ki.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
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
        showMidpoint
        title="Vízszintes szakasz távolsága és felezőpontja"
        ariaLabel="A(-2; 2) és B(4; 2) szakasz 6 egység távolsággal és F(1; 2) felezőponttal"
      />
    ),
    caption: 'A(-2; 2) és B(4; 2) távolsága: a (-2)-től 0-ig 2 egység, 0-tól 4-ig még 4 egység, összesen 6 egység; a felezőpont F(1; 2).',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Távolság tengelypárhuzamosan és a felezőpont képlete',
    body: `- **Vízszintes távolság ($y_1 = y_2$):** a két pont távolsága $d = \\lvert x_2 - x_1 \\rvert$.
  - Példa: $A(-2; 2)$ és $B(4; 2)$ esetén $d = \\lvert 4 - (-2) \\rvert = \\lvert 6 \\rvert = 6\\text{ egység}$.
- **Függőleges távolság ($x_1 = x_2$):** a két pont távolsága $d = \\lvert y_2 - y_1 \\rvert$.
  - Példa: $C(1; -3)$ és $D(1; 2)$ esetén $d = \\lvert 2 - (-3) \\rvert = 5\\text{ egység}$.
- **Szakasz felezőpontja (bármely két pontnál!):** az $A(x_1; y_1)$ és $B(x_2; y_2)$ pontok közötti szakasz felezőpontja:
  $$
  F\\left(\\frac{x_1 + x_2}{2};\\ \\frac{y_1 + y_2}{2}\\right)
  $$
  Például az $A(-3; 1)$ és $B(3; -2)$ szakasz felezőpontja $F\\left(\\frac{-3+3}{2};\\ \\frac{1+(-2)}{2}\\right) = F(0; -0{,}5)$.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Felezőpontból visszafele: hogyan találod meg a másik végpontot?',
    body: `Ha adott az egyik végpont $A(x_A; y_A)$ és a felezőpont $F(x_F; y_F)$, a másik végpont $B$-t két gyors módon is megkaphatod:
1. **Lépésmódszerrel:** nézd meg, mennyit léptél $A$-ból $F$-be ($\\Delta x = x_F - x_A$, $\\Delta y = y_F - y_A$), és pontosan **ugyanannyit lépj tovább** $F$-ből!
2. **Képlettel:** $x_B = 2x_F - x_A$ és $y_B = 2y_F - y_A$.`,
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
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a lépésről lépésre kidolgozott alap-, közepes és nehéz feladatokat, a tipikus felvételi hibákat és a pontozott mintafeladatokat!`,
  },
];
