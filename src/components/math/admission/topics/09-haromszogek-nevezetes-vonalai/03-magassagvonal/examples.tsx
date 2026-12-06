import type { ExamType, LessonBlock } from '../../../types';
import {
  AltitudeAngleChasingFigure,
  AltitudeInverseSideFigure,
  AltitudeTypesComparisonFigure,
  IdentifyAltitudeQuizFigure,
  OrthocenterLocationFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 9.3 Magasságvonal, magasságpont – KIDOLGOZOTT FELADATOK.
 */
export const magassagExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a háromszög magasságával kapcsolatos feladatokban felismerést (melyik szakasz merőleges az oldal egyenesére), tompaszögű és derékszögű háromszögben a magasság helyzetének megállapítását, illetve a magasság által létrehozott derékszögű háromszögek **szögszámítását** kérik. Fontos tudni azt is, hogyan függ össze egy oldal hossza és a hozzá tartozó magasság!`,
    typicalTasks: [
      'Melyik berajzolt szakasz a megadott oldalhoz tartozó magasság?',
      'Hova esik a magasság talppontja hegyes-, derék- és tompaszögű háromszögben?',
      'Számítsd ki a magasság által kettéosztott szög részeit a derékszögű segédháromszögből!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a **magasságpont ($M$) helyzete** (hegyesszögű, derékszögű, tompaszögű háromszög), a **magasságvonalas szögszámítás** (derékszögű segédháromszögek és a $CT_bMT_a$ négyszög szögei), valamint az $a \\cdot m_a = b \\cdot m_b$ **fordított arányosság** alkalmazása a leggyakoribb kérdéstípus.`,
    typicalTasks: [
      'Hol helyezkedik el a magasságpont különböző típusú háromszögekben?',
      'Mekkora szöget zár be két magasságvonal a magasságpontnál, ha adott a szemközti szög?',
      'Mekkora a másik oldalhoz tartozó magasság, ha adott két oldal és az egyik magasság ($a \\cdot m_a = b \\cdot m_b$)?',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'A helyes magasság felismerése az ábrán',
    difficulty: 1,
    basedOn: 'A háromszög magassága és magasságvonala',
    levels: HATODIK,
    problem: `Az alábbi $ABC$ háromszögben a $C$ csúcsból három szakaszt húztunk az $AB$ oldalhoz: $CP$, $CQ$ és $CR$. Tudjuk, hogy $CQ$ felezi az $AB$ oldalt, $CP \\perp AB$, a $CR$ szakasz pedig $70^\\circ$-os szöget zár be a $CB$ oldallal.
Melyik szakasz a háromszög $AB$ oldalához tartozó **magassága**?`,
    figure: (
      <IdentifyAltitudeQuizFigure
        variant="acute"
        title="Melyik szakasz merőleges az AB oldalra?"
      />
    ),
    steps: [
      {
        text: `A háromszög egy csúcsából induló magasság **merőleges** ($90^\\circ$-os szöget zár be) a szemközti oldal egyenesével.`,
      },
      {
        text: `Mivel a feltétel szerint $CP \\perp AB$, a **$CP$ szakasz** az $AB$ oldalhoz tartozó magasság. (A $CQ$ oldalfelező szakasz itt nem merőleges $AB$-re.)`,
      },
    ],
    answer: `A **$CP$** szakasz a háromszög $AB$ oldalához tartozó magassága.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög magasságai és magasságpontja',
    difficulty: 1,
    basedOn: 'A magasságpont helye hegyes-, derék- és tompaszögű háromszögben',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ derékszögű háromszögben a derékszög a $C$ csúcsnál van, befogói $AC = 6\\text{ cm}$ és $BC = 8\\text{ cm}$, átfogója $AB = 10\\text{ cm}$.
a) Mekkora az $AC$ oldalhoz tartozó $m_b$ magasság, és mekkora a $BC$ oldalhoz tartozó $m_a$ magasság?
b) Melyik pont a háromszög **magasságpontja** ($M$)?`,
    figure: (
      <OrthocenterLocationFigure
        triangleType="right"
        title="Derékszögű háromszög magasságai"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $\\sphericalangle ACB = 90^\\circ$, a $BC$ befogó merőleges az $AC$ oldalra, ezért az $AC$ oldalhoz tartozó magasság maga a $BC$ befogó ($m_b = 8\\text{ cm}$). Ugyanígy a $BC$ oldalhoz tartozó magasság maga az $AC$ befogó ($m_a = 6\\text{ cm}$).`,
      },
      {
        text: `**b)** Mivel két magasságvonal (az $AC$ és $BC$ befogók egyenesei) a $C$ csúcsban metszi egymást, és a harmadik magasság is átmegy ezen a ponton, a magasságpont maga a **$C$ derékszögű csúcs** ($M = C$).`,
      },
    ],
    answer: `a) $m_b = \\mathbf{8\\text{ cm}}$, $m_a = \\mathbf{6\\text{ cm}}$; b) a magasságpont a **$C$ derékszögű csúcs**.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szögszámítás a háromszög magasságával',
    difficulty: 2,
    basedOn: 'Szögek és a magasság szerepe a háromszögben',
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben az $A$ csúcsnál lévő belső szög $\\alpha = 52^\\circ$, a $B$ csúcsnál lévő szög $\\beta = 64^\\circ$. Meghúzzuk a $C$ csúcsból az $AB$ oldalra bocsátott $CT_c$ magasságot ($T_c$ az $AB$ oldalon van).
a) Mekkora a $\\sphericalangle ACT_c$ szög?
b) Mekkora a $\\sphericalangle BCT_c$ szög?`,
    figure: (
      <AltitudeAngleChasingFigure
        variant="single-altitude"
        alphaLabel="52°"
        betaLabel="64°"
        askedLabel="?"
        title="A CTc magasság két részre osztja a C-nél lévő szöget"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $CT_c \\perp AB$, az $AT_cC$ háromszög derékszögű ($\\sphericalangle AT_cC = 90^\\circ$). A háromszög belső szögeinek összege $180^\\circ$, így a két hegyesszög összege $90^\\circ$:
$$\\sphericalangle ACT_c = 90^\\circ - 52^\\circ = \\mathbf{38^\\circ}.$$`,
      },
      {
        text: `**b)** Ugyanígy a $BT_cC$ derékszögű háromszögből:
$$\\sphericalangle BCT_c = 90^\\circ - 64^\\circ = \\mathbf{26^\\circ}.$$
(Ellenőrzés: az $ABC$ háromszög teljes $\\gamma$ szöge $38^\\circ + 26^\\circ = 64^\\circ$, és $52^\\circ + 64^\\circ + 64^\\circ = 180^\\circ$.)`,
      },
    ],
    answer: `a) $\\sphericalangle ACT_c = \\mathbf{38^\\circ}$; b) $\\sphericalangle BCT_c = \\mathbf{26^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Tompaszögű háromszög külső magassága',
    difficulty: 2,
    basedOn: 'A magasság megrajzolása és helyzete',
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben a $B$ csúcsnál tompaszög van: $\\sphericalangle ABC = 124^\\circ$. Meghúzzuk a $C$ csúcsból az $AB$ oldal egyenesére bocsátott $CT_c$ magasságot (így $T_c$ az $AB$ szakasz $B$-n túli meghosszabbítására esik).
Mekkora a $\\sphericalangle T_cBC$ és a $\\sphericalangle BCT_c$ szög?`,
    figure: (
      <AltitudeTypesComparisonFigure
        mode="obtuse-single"
        title="Külső magasság és az alapon keletkező mellékszög"
      />
    ),
    steps: [
      {
        text: `Az $AB$ oldal egyenesén a $B$ csúcsnál a $\\sphericalangle ABC$ belső szög és a $\\sphericalangle T_cBC$ külső szög **mellékszögek**, tehát összegük $180^\\circ$:
$$\\sphericalangle T_cBC = 180^\\circ - 124^\\circ = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `A $BT_cC$ háromszög derékszögű a $T_c$ pontnál ($\\sphericalangle BT_cC = 90^\\circ$), ezért:
$$\\sphericalangle BCT_c = 90^\\circ - 56^\\circ = \\mathbf{34^\\circ}.$$`,
      },
    ],
    answer: `$\\sphericalangle T_cBC = \\mathbf{56^\\circ}$ és $\\sphericalangle BCT_c = \\mathbf{34^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Szögszámítás a magasságpontnál',
    difficulty: 2,
    basedOn: 'Szögszámítás magasságvonalakkal és a magasságponttal',
    levels: NYOLCADIK,
    problem: `Egy hegyesszögű $ABC$ háromszögben a $C$ csúcsnál lévő belső szög $\\gamma = 64^\\circ$. Az $A$ és $B$ csúcsból induló magasságok talppontjai $T_a$ és $T_b$, a két magasság metszéspontja pedig az $M$ magasságpont.
Mekkora az $\\sphericalangle AMB$ szög?`,
    figure: (
      <AltitudeAngleChasingFigure
        variant="orthocenter-quad"
        gammaLabel="64°"
        askedLabel="?"
        title="Két magasságvonal szöge a magasságpontnál"
      />
    ),
    steps: [
      {
        text: `A $CT_bMT_a$ négyszögben két szög derékszög, hiszen $AT_a \\perp BC$ és $BT_b \\perp AC$:
$$\\sphericalangle CT_aM = 90^\\circ \\quad \\text{és} \\quad \\sphericalangle CT_bM = 90^\\circ.$$`,
      },
      {
        text: `A négyszög belső szögeinek összege $360^\\circ$, ezért:
$$\\sphericalangle T_bMT_a = 360^\\circ - 90^\\circ - 90^\\circ - 64^\\circ = \\mathbf{116^\\circ}.$$`,
      },
      {
        text: `Az $\\sphericalangle AMB$ és a $\\sphericalangle T_bMT_a$ **csúcsszögek**, tehát egyenlők:
$$\\sphericalangle AMB = \\mathbf{116^\\circ}.$$`,
      },
    ],
    answer: `$\\sphericalangle AMB = \\mathbf{116^\\circ}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Két oldal és magasság összehasonlítása (6. osztály)',
    difficulty: 3,
    basedOn: 'Szögek és a magasság szerepe a háromszögben',
    levels: HATODIK,
    problem: `Egy háromszög két oldala $a = 12\\text{ cm}$ és $b = 8\\text{ cm}$. Az $a$ oldalhoz tartozó magasság hossza $m_a = 4\\text{ cm}$.
Mekkora a $b$ oldalhoz tartozó $m_b$ magasság hossza?`,
    figure: (
      <AltitudeInverseSideFigure
        sideALabel="a = 12 cm"
        sideBLabel="b = 8 cm"
        maLabel="ma = 4 cm"
        mbLabel="mb = ?"
        title="Hogyan aránylik egymáshoz a két magasság?"
      />
    ),
    steps: [
      {
        text: `Ugyanannak a háromszögnek bármelyik oldalát megszorozva a hozzá tartozó magassággal, **ugyanazt a szorzatot** kapjuk:
$$a \\cdot m_a = b \\cdot m_b.$$`,
      },
      {
        text: `Helyettesítsük be az ismert adatokat:
$$12 \\cdot 4 = 8 \\cdot m_b \\implies 48 = 8 \\cdot m_b \\implies m_b = \\frac{48}{8} = \\mathbf{6\\text{ cm}}.$$
Ellenőrzés: a rövidebb ($8\\text{ cm}$-es) oldalhoz valóban hosszabb ($6\\text{ cm}$-es) magasság tartozik!`,
      },
    ],
    answer: `A $b$ oldalhoz tartozó magasság $m_b = \\mathbf{6\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Oldalarányok és a három magasság fordított aránya',
    difficulty: 3,
    basedOn: 'Oldalhossz és magasság fordított kapcsolata',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög két oldala $a = 10\\text{ cm}$ és $c = 12\\text{ cm}$, a $c$ oldalhoz tartozó magasság pedig $m_c = 8\\text{ cm}$. Tudjuk még, hogy a $b$ oldalhoz tartozó magasság $m_b = 9{,}6\\text{ cm}$. Mekkora az $a$ oldalhoz tartozó $m_a$ magasság és a $b$ oldal hossza?`,
    steps: [
      {
        text: `Minden oldal–magasság szorzat megegyezik ugyanabban a háromszögben:
$$a \\cdot m_a = b \\cdot m_b = c \\cdot m_c.$$
Számítsuk ki az állandó szorzatot: $c \\cdot m_c = 12 \\cdot 8 = 96$.`,
      },
      {
        text: `Ebből az $a$ oldalhoz tartozó magasság:
$$10 \\cdot m_a = 96 \\implies m_a = \\mathbf{9{,}6\\text{ cm}}.$$
A $b$ oldal hossza pedig:
$$b \\cdot 9{,}6 = 96 \\implies b = \\mathbf{10\\text{ cm}}.$$`,
      },
      {
        text: `Ellenőrzés: a $10\\text{ cm}$, $10\\text{ cm}$, $12\\text{ cm}$ oldalú egyenlő szárú háromszög létezik ($10 + 10 > 12$), az $m_c = 8\\text{ cm}$ magasság pedig a fél alappal ($6\\text{ cm}$) és a $10\\text{ cm}$-es szárral derékszögű háromszöget alkot ($6^2 + 8^2 = 10^2$).`,
      },
    ],
    answer: `$m_a = \\mathbf{9{,}6\\text{ cm}}$ és $b = \\mathbf{10\\text{ cm}}$.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Tompaszög esetén nem hosszabbítja meg az oldalt',
    levels: HATODIK,
    wrong: `„Ha a $C$ csúcsból húzott függőleges nem éri el az $AB$ szakaszt, akkor nem lehet magasságot rajzolni az $AB$ oldalhoz.”`,
    why: `A magasságvonal nemcsak az oldalszakaszra, hanem a szemközti oldal **egyenesére** bocsátott merőleges!`,
    right: `Mindig hosszabbítsd meg az oldalt szaggatott vonallal, és arra bocsáss derékszöget a csúcsból!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés magasságpontos szögszámításnál',
    levels: NYOLCADIK,
    body: `Hegyesszögű háromszögben két magasság találkozásánál ($M$) a csúcs felőli és a szemközti oldal felőli $\\sphericalangle AMB$ szög mindig **$180^\\circ - \\gamma$** (vagyis tompaszög!). Ha a háromszög tompaszögű ($\\gamma > 90^\\circ$), akkor $M$ kívülre kerül, és az $A$-ból, $B$-ből induló magasságvonalak hegyesszöget ($180^\\circ - \\gamma$) zárnak be egymással.`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Magasságvonal, külső talppont és szögszámítás (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Egy $ABC$ háromszögben $\\alpha = 46^\\circ$ és $\\beta = 112^\\circ$. A $C$ csúcsból merőlegest bocsátunk az $AB$ oldal egyenesére; a talppontot jelöljük $T$-vel.
a) A $T$ talppont az $AB$ szakaszon belülre vagy kívülre (az oldal meghosszabbítására) esik? Indokold meg egy mondattal!
b) Mekkora a $\\sphericalangle TBC$ szög?
c) Mekkora a $\\sphericalangle BCT$ és a $\\sphericalangle ACT$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $\\beta = 112^\\circ > 90^\\circ$ (tompaszög), a $C$ csúcsból az $AB$ egyenesére bocsátott merőleges $T$ talppontja az $AB$ szakaszon **kívülre**, a $B$-n túli meghosszabbítására esik.`,
      },
      {
        text: `**b)** A $B$ csúcsnál a $\\sphericalangle ABC$ ($112^\\circ$) és a $\\sphericalangle TBC$ egymás mellékszögei:
$$\\sphericalangle TBC = 180^\\circ - 112^\\circ = \\mathbf{68^\\circ}.$$`,
      },
      {
        text: `**c)** A $BTC$ derékszögű háromszögből ($\\sphericalangle BTC = 90^\\circ$):
$$\\sphericalangle BCT = 90^\\circ - 68^\\circ = \\mathbf{22^\\circ}.$$
Az $ATC$ derékszögű háromszögből pedig ($\\sphericalangle TAC = 46^\\circ$):
$$\\sphericalangle ACT = 90^\\circ - 46^\\circ = \\mathbf{44^\\circ}.$$
(Ellenőrzés: $\\gamma = 44^\\circ - 22^\\circ = 22^\\circ$, és $46^\\circ + 112^\\circ + 22^\\circ = 180^\\circ$.)`,
      },
    ],
    answer: `a) Kívülre (a $B$-n túli meghosszabbításra), mert $\\beta$ tompaszög; b) $\\sphericalangle TBC = \\mathbf{68^\\circ}$; c) $\\sphericalangle BCT = \\mathbf{22^\\circ}$ és $\\sphericalangle ACT = \\mathbf{44^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes válaszért (kívülre esik), 1 pont a tompaszögre hivatkozó indoklásért.`,
      `b) 2 pont: 1 pont a mellékszög felismeréséért ($180^\\circ - 112^\\circ$), 1 pont a $68^\\circ$-os eredményért.`,
      `c) 2 pont: 1 pont a $\\sphericalangle BCT = 22^\\circ$, 1 pont a $\\sphericalangle ACT = 44^\\circ$ helyes kiszámításáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Magasságpont és oldal–magasság kapcsolat (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy $ABC$ hegyesszögű háromszögben $\\alpha = 58^\\circ$, $\\beta = 68^\\circ$, a $C$ és $B$ csúcsból induló magasságok metszéspontja az $M$ magasságpont.
a) Mekkora a háromszög $\\gamma$ szöge, és a háromszögön belül vagy kívül van-e az $M$ magasságpont?
b) Mekkora az $\\sphericalangle AMB$ szög?
c) Egy másik háromszögben két oldal $a = 14\\text{ cm}$ és $b = 16\\text{ cm}$, a $b$ oldalhoz tartozó magasság pedig $m_b = 7\\text{ cm}$. Mekkora az $a$ oldalhoz tartozó $m_a$ magasság?`,
    steps: [
      {
        text: `**a)** A belső szögek összege $180^\\circ$:
$$\\gamma = 180^\\circ - (58^\\circ + 68^\\circ) = \\mathbf{54^\\circ}.$$
Mivel mindhárom szög hegyesszög ($58^\\circ, 68^\\circ, 54^\\circ < 90^\\circ$), az $M$ magasságpont a háromszög **belsejében** van.`,
      },
      {
        text: `**b)** Az $A$ és $B$ csúcsból induló magasságvonalak talppontjaival ($T_a, T_b$) alkotott $CT_bMT_a$ négyszögben két derékszög van, így:
$$\\sphericalangle AMB = 180^\\circ - \\gamma = 180^\\circ - 54^\\circ = \\mathbf{126^\\circ}.$$`,
      },
      {
        text: `**c)** Az $a \\cdot m_a = b \\cdot m_b$ egyenlőségből:
$$14 \\cdot m_a = 16 \\cdot 7 = 112 \\implies m_a = \\frac{112}{14} = \\mathbf{8\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $\\gamma = \\mathbf{54^\\circ}$, $M$ a háromszög **belsejében** van; b) $\\sphericalangle AMB = \\mathbf{126^\\circ}$; c) $m_a = \\mathbf{8\\text{ cm}}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $\\gamma = 54^\\circ$ kiszámításáért, 1 pont a magasságpont helyének helyes megadásáért (belül).`,
      `b) 2 pont: 1 pont a $180^\\circ - \\gamma$ összefüggés felírásáért, 1 pont a $126^\\circ$-os eredményért.`,
      `c) 2 pont: 1 pont az $a \\cdot m_a = b \\cdot m_b$ egyenlet felírásáért, 1 pont az $m_a = 8\\text{ cm}$ eredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a magasságvonal definícióját, a rajzolás lépéseit vagy a tompaszögű esetet? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a magasságpont elhelyezkedését vagy a magasságvonalakkal végzett szögszámítás szabályait? Kattints vissza a Tananyag fülre!`,
  },
];
