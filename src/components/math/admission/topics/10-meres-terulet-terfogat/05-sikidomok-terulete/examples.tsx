import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositePolygonAreaFigure,
  GridPolygonBoundingBoxFigure,
  KiteRhombusDiagonalsFigure,
  ParallelogramCutFigure,
  PythagorasAreaFigure,
  RightTrapezoidFigure,
  TrapezoidAreaFigure,
  TriangleAreaFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 10.5 Háromszög, paralelogramma, trapéz, deltoid területe – KIDOLGOZOTT FELADATOK ('9-osztaly').
 */
export const sikidomokTeruleteExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a nevezetes síkidomok területképleteit ritkán kérik „szárazon”: általában **összetett vagy négyzetrácsos síkidomot** kell felbontanod, a **megadott területből visszafelé** kell kiszámítanod egy hiányzó alapot, magasságot vagy átlót, vagy a **Pitagorasz-tétellel** kell előbb meghatároznod a magasságot. Rombusznál kedvelt feladat a két képlet ($a \\cdot m_a = \\frac{e \\cdot f}{2}$) összekapcsolása!`,
    typicalTasks: [
      'Háromszög vagy paralelogramma hiányzó magasságának kiszámítása a másik oldal és magasság segítségével',
      'Trapéz hiányzó alapjának vagy magasságának meghatározása a területből (középvonal-trükk)',
      'Rombusz magasságának kiszámítása az oldalából és két átlójából ($a \\cdot m_a = \\frac{e \\cdot f}{2}$)',
      'Egyenlő szárú háromszög, húrtrapéz vagy rombusz területe Pitagorasz-tétel segítségével',
      'Ferde rácssokszög vagy házikó/hatszög területének kiszámítása darabolással és kivonással',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 4 példa ────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Háromszög és derékszögű háromszög területe',
    difficulty: 1,
    basedOn: 'A háromszög területe és levezetése',
    levels: NYOLCADIK,
    problem: `a) Egy háromszög egyik oldala $a = 14\\text{ cm}$, a hozzá tartozó magasság $m_a = 9\\text{ cm}$. Mennyi a háromszög területe?
b) Egy derékszögű háromszög két befogója $7\\text{ cm}$ és $12\\text{ cm}$. Mennyi a területe?`,
    figure: (
      <TriangleAreaFigure
        variant="acute-quiz"
        baseLabel="a = 14 cm"
        heightLabel="ma = 9 cm"
        heightSub=""
        title="Háromszög alappal és a hozzá tartozó magassággal"
      />
    ),
    steps: [
      {
        text: `**a)** Alkalmazzuk a háromszög területképletét:
$$T = \\frac{a \\cdot m_a}{2} = \\frac{14 \\cdot 9}{2} = 7 \\cdot 9 = \\mathbf{63\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** Derékszögű háromszögben a két befogó merőleges egymásra, így:
$$T = \\frac{7 \\cdot 12}{2} = 7 \\cdot 6 = \\mathbf{42\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) **$63\\text{ cm}^2$**; b) **$42\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Deltoid területe az átlók segítségével',
    difficulty: 1,
    basedOn: 'A rombusz, a deltoid és az összetett síkidomok területe',
    levels: NYOLCADIK,
    problem: `Egy deltoid alakú sárkány két átlója $e = 48\\text{ cm}$ és $f = 35\\text{ cm}$. Hány négyzetcentiméter vászonra van szükség a befedéséhez?`,
    figure: (
      <KiteRhombusDiagonalsFigure
        variant="kite-quiz"
        eLabel="e = 48 cm"
        fLabel="f = 35 cm"
        title="Deltoid alakú sárkány átlói"
      />
    ),
    steps: [
      {
        text: `A deltoid átlói merőlegesek egymásra, így a területe a két átló szorzatának a fele:
$$T = \\frac{e \\cdot f}{2} = \\frac{48 \\cdot 35}{2} = 24 \\cdot 35 = \\mathbf{840\\text{ cm}^2}.$$`,
      },
    ],
    answer: `A sárkány területe **$840\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Tompaszögű háromszög területe külső magassággal',
    difficulty: 1,
    basedOn: 'A háromszög területe és levezetése',
    levels: NYOLCADIK,
    problem: `Egy tompaszögű háromszög $a = 11\\text{ cm}$ hosszú oldalának meghosszabbítására bocsátott külső magasság hossza $m_a = 8\\text{ cm}$ (a magasság talppontja $5\\text{ cm}$-rel esik túl a háromszög csúcsán). Mennyi a háromszög területe?`,
    figure: (
      <TriangleAreaFigure
        variant="obtuse"
        baseLabel="a = 11 cm"
        heightLabel="ma = 8 cm"
        heightSub=""
        title="Tompaszögű háromszög külső magassággal"
      />
    ),
    steps: [
      {
        text: `Külső magasság esetén is **kizárólag a háromszög valódi alapját** ($a = 11\\text{ cm}$) szabad megszorozni a hozzá tartozó magassággal ($m_a = 8\\text{ cm}$); az $5\\text{ cm}$-es meghosszabbítás csapdaadat!`,
      },
      {
        text: `$$T = \\frac{a \\cdot m_a}{2} = \\frac{11 \\cdot 8}{2} = 11 \\cdot 4 = \\mathbf{44\\text{ cm}^2}.$$`,
      },
    ],
    answer: `A tompaszögű háromszög területe **$44\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Derékszögű trapéz területe',
    difficulty: 1,
    basedOn: 'A trapéz területe és a középvonal',
    levels: NYOLCADIK,
    problem: `Egy derékszögű trapéz két párhuzamos alapja $a = 14\\text{ cm}$ és $c = 8\\text{ cm}$, a rájuk merőleges szár hossza $8\\text{ cm}$, a ferde szár hossza pedig $10\\text{ cm}$. Mennyi a trapéz területe és középvonala?`,
    figure: (
      <RightTrapezoidFigure
        aLabel="a = 14 cm"
        cLabel="c = 8 cm"
        mLabel="m = 8 cm"
        legLabel="10 cm"
        title="Derékszögű trapéz területe"
      />
    ),
    steps: [
      {
        text: `**1. Magasság felismerése:** derékszögű trapézban az alapokra merőleges szár maga a magasság, tehát $m = 8\\text{ cm}$ (a $10\\text{ cm}$-es ferde szár a területhez nem kell).`,
      },
      {
        text: `**2. Középvonal és terület:**
$$k = \\frac{a + c}{2} = \\frac{14 + 8}{2} = \\mathbf{11\\text{ cm}},$$
$$T = k \\cdot m = 11 \\cdot 8 = \\mathbf{88\\text{ cm}^2}.$$`,
      },
    ],
    answer: `A középvonal **$11\\text{ cm}$**, a trapéz területe **$88\\text{ cm}^2$**.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 5 példa ────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Paralelogramma másik magasságának kiszámítása',
    difficulty: 2,
    basedOn: 'A paralelogramma területe átdarabolással',
    levels: NYOLCADIK,
    problem: `Egy paralelogramma két oldala $a = 15\\text{ cm}$ és $b = 10\\text{ cm}$. A hosszabbik ($a$) oldalhoz tartozó magassága $m_a = 6\\text{ cm}$.
a) Mennyi a paralelogramma területe?
b) Mekkora a rövidebbik ($b$) oldalhoz tartozó $m_b$ magasság?`,
    figure: (
      <ParallelogramCutFigure
        mode="quiz"
        baseLabel="a = 15 cm"
        heightLabel="ma = 6 cm"
        heightSub=""
        sideLabel="b = 10 cm"
        title="Paralelogramma oldalai és magassága"
      />
    ),
    steps: [
      {
        text: `**a)** A paralelogramma területe $T = a \\cdot m_a$:
$$T = 15 \\cdot 6 = \\mathbf{90\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** Ugyanez a terület a $b$ oldallal és a hozzá tartozó $m_b$ magassággal is felírható:
$$T = b \\cdot m_b \\implies 90 = 10 \\cdot m_b \\implies m_b = \\frac{90}{10} = \\mathbf{9\\text{ cm}}.$$`,
      },
    ],
    answer: `a) **$90\\text{ cm}^2$**; b) $m_b = \\mathbf{9\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Trapéz hiányzó alapjának kiszámítása területből',
    difficulty: 2,
    basedOn: 'Fordított területfeladatok',
    levels: NYOLCADIK,
    problem: `Egy trapéz területe $84\\text{ cm}^2$, magassága $m = 7\\text{ cm}$, hosszabbik párhuzamos alapja pedig $a = 15\\text{ cm}$. Mekkora a rövidebbik $c$ alapja és a trapéz középvonala?`,
    figure: (
      <TrapezoidAreaFigure
        mode="quiz"
        aLabel="a = 15 cm"
        cLabel="c = ?"
        mLabel="m = 7 cm"
        title="Hiányzó alap kiszámítása a trapéz területéből"
      />
    ),
    steps: [
      {
        text: `A trapéz területe a középvonallal felírva $T = k \\cdot m$, ahonnan a középvonal azonnal kijön:
$$k = \\frac{T}{m} = \\frac{84}{7} = \\mathbf{12\\text{ cm}}.$$`,
      },
      {
        text: `Mivel a középvonal a két alap számtani közepe ($k = \\frac{a + c}{2}$), ezért:
$$\\frac{15 + c}{2} = 12 \\implies 15 + c = 24 \\implies c = 24 - 15 = \\mathbf{9\\text{ cm}}.$$`,
      },
    ],
    answer: `A rövidebb alap $c = \\mathbf{9\\text{ cm}}$, a középvonal $k = \\mathbf{12\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög átfogóhoz tartozó magassága',
    difficulty: 2,
    basedOn: 'Fordított területfeladatok',
    levels: NYOLCADIK,
    problem: `Egy derékszögű háromszög két befogója $a = 9\\text{ cm}$ és $b = 12\\text{ cm}$, átfogója pedig $c = 15\\text{ cm}$.
a) Számítsd ki a háromszög területét!
b) Mekkora az átfogóhoz tartozó $m_c$ magasság?`,
    steps: [
      {
        text: `**a) Terület a két befogóval:**
$$T = \\frac{9 \\cdot 12}{2} = 9 \\cdot 6 = \\mathbf{54\\text{ cm}^2}.$$`,
      },
      {
        text: `**b) Átfogóhoz tartozó magasság:** írjuk fel ugyanezt a területet az átfogóval ($T = \\frac{c \\cdot m_c}{2}$), majd szorozzunk $2$-vel:
$$\\frac{15 \\cdot m_c}{2} = 54 \\implies 15 \\cdot m_c = 108 \\implies m_c = \\frac{108}{15} = \\mathbf{7{,}2\\text{ cm}}.$$`,
      },
    ],
    answer: `a) **$54\\text{ cm}^2$**; b) $m_c = \\mathbf{7{,}2\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Ferde háromszög területe négyzetrácson befoglaló téglalappal',
    difficulty: 2,
    basedOn: 'Összetett sokszögek és négyzetrácson lévő alakzatok területe',
    levels: NYOLCADIK,
    problem: `Az alábbi $1\\text{ cm}$ osztású négyzetrácson egy ferde oldalú háromszög látható, amelynek befoglaló téglalapja $5\\text{ cm} \\times 4\\text{ cm}$ méretű. A három levágott sarokháromszög befogói: $2\\text{ cm}$ és $4\\text{ cm}$; $3\\text{ cm}$ és $3\\text{ cm}$; valamint $5\\text{ cm}$ és $1\\text{ cm}$.
Számítsd ki a kék háromszög területét!`,
    figure: (
      <GridPolygonBoundingBoxFigure
        title="Ferde háromszög területe a négyzetrácson"
      />
    ),
    steps: [
      {
        text: `**1. A befoglaló téglalap területe:**
$$T_{\\text{téglalap}} = 5 \\cdot 4 = 20\\text{ cm}^2.$$`,
      },
      {
        text: `**2. A három derékszögű sarokháromszög területe:**
- $T_1 = \\dfrac{2 \\cdot 4}{2} = 4\\text{ cm}^2$,
- $T_2 = \\dfrac{3 \\cdot 3}{2} = 4{,}5\\text{ cm}^2$,
- $T_3 = \\dfrac{5 \\cdot 1}{2} = 2{,}5\\text{ cm}^2$.
Összesen levonandó: $4 + 4{,}5 + 2{,}5 = 11\\text{ cm}^2$.`,
      },
      {
        text: `**3. A keresett háromszög területe:**
$$T = 20 - 11 = \\mathbf{9\\text{ cm}^2}.$$`,
      },
    ],
    answer: `A kék háromszög területe **$9\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Síkidomok területének összehasonlítása (képlettábla)',
    difficulty: 2,
    basedOn: 'Területképletek összefoglaló nagy táblázata',
    levels: NYOLCADIK,
    problem: `Melyik síkidomnak **legnagyobb** a területe az alábbiak közül?
- **A:** egy $10\\text{ cm}$ átlójú négyzet;
- **B:** egy $12\\text{ cm}$ és $9\\text{ cm}$ átlójú deltoid;
- **C:** egy $13\\text{ cm}$ és $7\\text{ cm}$ alapú, $5\\text{ cm}$ magasságú trapéz.`,
    steps: [
      {
        text: `Számítsuk ki mindhárom síkidom területét a megfelelő képlettel:
- **A (négyzet átlóval):** $T_A = \\dfrac{d^2}{2} = \\dfrac{10^2}{2} = \\mathbf{50\\text{ cm}^2}$.
- **B (deltoid):** $T_B = \\dfrac{e \\cdot f}{2} = \\dfrac{12 \\cdot 9}{2} = \\mathbf{54\\text{ cm}^2}$.
- **C (trapéz):** $T_C = \\dfrac{13 + 7}{2} \\cdot 5 = 10 \\cdot 5 = \\mathbf{50\\text{ cm}^2}$.`,
      },
      {
        text: `Összehasonlítva: $54 > 50 = 50$, tehát a **B (deltoid)** területe a legnagyobb ($4\\text{ cm}^2$-rel nagyobb a másik kettőnél).`,
      },
    ],
    answer: `A **B (deltoid)** területe a legnagyobb (**$54\\text{ cm}^2$**).`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 5 példa ─────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Rombusz magassága az átlók és a kerület segítségével',
    difficulty: 3,
    basedOn: 'A rombusz, a deltoid és az összetett síkidomok területe',
    levels: NYOLCADIK,
    problem: `Egy rombusz kerülete $40\\text{ cm}$, két átlója pedig $e = 16\\text{ cm}$ és $f = 12\\text{ cm}$.
a) Mennyi a rombusz területe?
b) Mekkora a rombusz magassága ($m_a$)?`,
    figure: (
      <KiteRhombusDiagonalsFigure
        variant="rhombus-quiz"
        eLabel="e = 16 cm"
        fLabel="f = 12 cm"
        title="Rombusz két átlóval és egyenlő oldalakkal"
      />
    ),
    steps: [
      {
        text: `**a) Terület az átlókkal:**
$$T = \\frac{e \\cdot f}{2} = \\frac{16 \\cdot 12}{2} = 16 \\cdot 6 = \\mathbf{96\\text{ cm}^2}.$$`,
      },
      {
        text: `**b) Oldal és magasság:** a rombusz mind a négy oldala egyenlő, így $a = \\frac{40}{4} = 10\\text{ cm}$. Mivel a rombusz paralelogramma is, területe $T = a \\cdot m_a$:
$$10 \\cdot m_a = 96 \\implies m_a = \\mathbf{9{,}6\\text{ cm}}.$$`,
      },
    ],
    answer: `a) **$96\\text{ cm}^2$**; b) $m_a = \\mathbf{9{,}6\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Összetett sokszög területe felbontással',
    difficulty: 3,
    basedOn: 'Összetett sokszögek és négyzetrácson lévő alakzatok területe',
    levels: NYOLCADIK,
    problem: `Az alábbi hatszög alsó téglalap alakú része $14\\text{ cm}$ széles és $6\\text{ cm}$ magas. A tetején egy szimmetrikus trapéz ül, amelynek felső alapja $8\\text{ cm}$, a hatszög teljes magassága pedig $11\\text{ cm}$.
Számítsd ki az összetett sokszög területét!`,
    figure: (
      <CompositePolygonAreaFigure
        mode="trapezoid-rect"
        wLabel="14 cm"
        hRectLabel="6 cm"
        hTriLabel="8 cm"
        title="Téglalap és trapéz összetett területe"
      />
    ),
    steps: [
      {
        text: `**1. Az alsó téglalap területe:**
$$T_{\\text{téglalap}} = 14 \\cdot 6 = 84\\text{ cm}^2.$$`,
      },
      {
        text: `**2. A felső trapéz adatai és területe:** a trapéz alsó alapja $a = 14\\text{ cm}$, felső alapja $c = 8\\text{ cm}$, magassága pedig a teljes magasságból kivonva $m = 11 - 6 = 5\\text{ cm}$:
$$T_{\\text{trapéz}} = \\frac{14 + 8}{2} \\cdot 5 = 11 \\cdot 5 = 55\\text{ cm}^2.$$`,
      },
      {
        text: `**3. Teljes terület:**
$$T = 84 + 55 = \\mathbf{139\\text{ cm}^2}.$$`,
      },
    ],
    answer: `Az összetett sokszög területe **$139\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög területe Pitagorasz-tétellel',
    difficulty: 3,
    basedOn: 'Terület és Pitagorasz-tétel együtt',
    levels: NYOLCADIK,
    problem: `Egy egyenlő szárú háromszög alapja $a = 10\\text{ cm}$, két egyenlő szára pedig $b = 13\\text{ cm}$.
a) Számítsd ki az alaphoz tartozó magasságot!
b) Mennyi a háromszög területe?`,
    figure: (
      <PythagorasAreaFigure
        mode="isosceles-triangle"
        title="Egyenlő szárú háromszög: a = 10 cm, b = 13 cm"
      />
    ),
    steps: [
      {
        text: `**a) A magasság kiszámítása:** az alaphoz tartozó magasság felezi az alapot ($10 : 2 = 5\\text{ cm}$). A keletkező derékszögű háromszögben a Pitagorasz-tétellel:
$$m^2 + 5^2 = 13^2 \\implies m^2 + 25 = 169 \\implies m^2 = 144 \\implies m = \\mathbf{12\\text{ cm}}.$$`,
      },
      {
        text: `**b) A terület:**
$$T = \\frac{a \\cdot m}{2} = \\frac{10 \\cdot 12}{2} = \\mathbf{60\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $m = \\mathbf{12\\text{ cm}}$; b) $T = \\mathbf{60\\text{ cm}^2}$.`,
  },
  {
    type: 'example',
    title: 'Húrtrapéz területe Pitagorasz-tétellel',
    difficulty: 3,
    basedOn: 'Terület és Pitagorasz-tétel együtt',
    levels: NYOLCADIK,
    problem: `Egy szimmetrikus trapéz (húrtrapéz) két párhuzamos alapja $a = 16\\text{ cm}$ és $c = 10\\text{ cm}$, két egyenlő szára pedig $b = 5\\text{ cm}$. Számítsd ki a trapéz magasságát és területét!`,
    figure: (
      <PythagorasAreaFigure
        mode="isosceles-trapezoid"
        title="Húrtrapéz: a = 16 cm, c = 10 cm, b = 5 cm"
      />
    ),
    steps: [
      {
        text: `**1. A két oldalsó derékszögű háromszög befogója:** a felső alap végeiből bocsátott magasságok két egybevágó derékszögű háromszöget vágnak le. Mindkettő alsó befogója:
$$x = \\frac{16 - 10}{2} = 3\\text{ cm}.$$`,
      },
      {
        text: `**2. A magasság Pitagorasz-tétellel:**
$$m^2 + 3^2 = 5^2 \\implies m^2 = 25 - 9 = 16 \\implies m = \\mathbf{4\\text{ cm}}.$$`,
      },
      {
        text: `**3. A trapéz területe:**
$$T = \\frac{16 + 10}{2} \\cdot 4 = 13 \\cdot 4 = \\mathbf{52\\text{ cm}^2}.$$`,
      },
    ],
    answer: `A trapéz magassága **$4\\text{ cm}$**, területe **$52\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Rombusz területe az oldalból és az egyik átlóból',
    difficulty: 3,
    basedOn: 'Terület és Pitagorasz-tétel együtt',
    levels: NYOLCADIK,
    problem: `Egy rombusz oldala $a = 10\\text{ cm}$, az egyik átlója pedig $e = 16\\text{ cm}$.
a) Számítsd ki a másik átló ($f$) hosszát!
b) Mennyi a rombusz területe?`,
    figure: (
      <PythagorasAreaFigure
        mode="rhombus-half"
        title="Rombusz: a = 10 cm, e = 16 cm — keresd f-et!"
      />
    ),
    steps: [
      {
        text: `**a) A másik átló:** a rombusz átlói merőlegesen felezik egymást, így a félátló $\\frac{e}{2} = 8\\text{ cm}$ és a másik félátló $\\frac{f}{2}$ egy $10\\text{ cm}$ átfogójú derékszögű háromszög befogói:
$$\\left(\\frac{f}{2}\\right)^2 + 8^2 = 10^2 \\implies \\left(\\frac{f}{2}\\right)^2 = 100 - 64 = 36 \\implies \\frac{f}{2} = 6\\text{ cm}.$$
Ne felejtsd el megduplázni: $f = 2 \\cdot 6 = \\mathbf{12\\text{ cm}}$!`,
      },
      {
        text: `**b) A rombusz területe:**
$$T = \\frac{e \\cdot f}{2} = \\frac{16 \\cdot 12}{2} = \\mathbf{96\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $f = \\mathbf{12\\text{ cm}}$; b) $T = \\mathbf{96\\text{ cm}^2}$.`,
  },

  // ── Tipikus hibák / Trükkök (4 mistake blokk) ─────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Elfelejti a kettővel osztást a háromszögnél és a deltoidnál',
    levels: NYOLCADIK,
    wrong: `„A háromszög alapja $10\\text{ cm}$, magassága $6\\text{ cm}$, akkor $T = 10 \\cdot 6 = 60\\text{ cm}^2$.”`,
    why: `Az $a \\cdot m_a$ szorzat a **paralelogramma** (vagy téglalap) területe, a háromszög és a deltoid/rombusz (átlókkal) viszont mindig **feleakkora**!`,
    right: `Háromszögnél ($\\frac{a \\cdot m_a}{2}$), trapéznál ($\\frac{a+c}{2}\\cdot m$) és deltoidnál ($\\frac{e \\cdot f}{2}$) soha ne felejtsd el az osztást $2$-vel!`,
  },
  {
    type: 'mistake',
    title: 'Paralelogrammánál a két oldalt szorozza össze magasság helyett',
    levels: NYOLCADIK,
    wrong: `„A paralelogramma két oldala $12\\text{ cm}$ és $8\\text{ cm}$, akkor a területe $12 \\cdot 8 = 96\\text{ cm}^2$.”`,
    why: `A $12 \\cdot 8$ csak akkor lenne igaz, ha a két oldal merőleges lenne egymásra (téglalap)! A ferde oldal mindig hosszabb a magasságnál.`,
    right: `Mindig a választott oldalra **merőleges** magassággal szorozz: $T = a \\cdot m_a$.`,
  },
  {
    type: 'mistake',
    title: 'Rombusznál a félátlót írja be teljes átlónak a területképletbe',
    levels: NYOLCADIK,
    wrong: `„A Pitagorasz-tételből kijött a $6\\text{ cm}$, tehát $T = \\frac{16 \\cdot 6}{2} = 48\\text{ cm}^2$.”`,
    why: `A derékszögű háromszög befogója csak az átló **fele** ($\\frac{f}{2} = 6\\text{ cm}$), nem a teljes átló!`,
    right: `Mindig duplázd meg a kapott félátlót ($f = 12\\text{ cm}$), mielőtt behelyettesíted a $T = \\frac{e \\cdot f}{2}$ képletbe!`,
  },
  {
    type: 'mistake',
    title: 'Fordított feladatban elfelejti 2-vel megszorozni a területet',
    levels: NYOLCADIK,
    wrong: `„Egy deltoid területe $48\\text{ cm}^2$, egyik átlója $12\\text{ cm}$, tehát a másik átló $48 : 12 = 4\\text{ cm}$.”`,
    why: `A $T = \\frac{e \\cdot f}{2}$ képletben osztás van $2$-vel, ezért $e \\cdot f = 2T = 96$, nem $48$!`,
    right: `Háromszög- és deltoid-visszaszámításnál az első lépés mindig $2T$ kiszámítása: $f = \\frac{2 \\cdot 48}{12} = \\mathbf{8\\text{ cm}}$.`,
  },
  {
    type: 'tip',
    title: 'Középvonal-trükk trapézfeladatokban',
    levels: NYOLCADIK,
    body: `Ha egy trapéznak ismered a területét és a magasságát, ne kezdj rögtön egyenletbe a két alappal: oszd el a területet a magassággal ($k = T : m$), így azonnal megkapod a **középvonalat**, ami pont a két alap átlaga!`,
  },

  // ── Így jöhet a felvételin (VÁLTOZATLANUL MEGŐRIZVE!) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Összetett homlokzat területe és festése (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy házikó alakú fa díszlap alsó része egy $12\\text{ cm}$ széles és $8\\text{ cm}$ magas téglalap, a tetején pedig egy $12\\text{ cm}$ alapú háromszög van, amelynek magassága $5\\text{ cm}$.
a) Számítsd ki a téglalap és a háromszög területét külön-külön!
b) Mennyi a teljes díszlap területe?
c) Ha a díszlap közepéből kivágunk egy $4\\text{ cm}$ és $3\\text{ cm}$ átlójú rombusz alakú ablakot, hány négyzetcentiméter marad?`,
    figure: (
      <CompositePolygonAreaFigure
        mode="house"
        wLabel="12 cm"
        hRectLabel="8 cm"
        hTriLabel="5 cm"
        title="Házikó alakú díszlap méretei"
      />
    ),
    steps: [
      {
        text: `**a)** A téglalap területe: $T_{\\text{téglalap}} = 12 \\cdot 8 = \\mathbf{96\\text{ cm}^2}$.
A háromszög területe: $T_{\\text{háromszög}} = \\frac{12 \\cdot 5}{2} = \\mathbf{30\\text{ cm}^2}$.`,
      },
      {
        text: `**b)** A teljes díszlap területe:
$$T_{\\text{teljes}} = 96 + 30 = \\mathbf{126\\text{ cm}^2}.$$`,
      },
      {
        text: `**c)** A rombusz alakú ablak területe:
$$T_{\\text{rombusz}} = \\frac{4 \\cdot 3}{2} = 6\\text{ cm}^2.$$
A megmaradó díszlap területe: $126 - 6 = \\mathbf{120\\text{ cm}^2}$.`,
      },
    ],
    answer: `a) $96\\text{ cm}^2$ és $30\\text{ cm}^2$; b) **$126\\text{ cm}^2$**; c) **$120\\text{ cm}^2$**.`,
    scoring: [
      `a) 2 pont: 1 pont a téglalap ($96\\text{ cm}^2$), 1 pont a háromszög ($30\\text{ cm}^2$) területéért.`,
      `b) 1 pont a teljes terület ($126\\text{ cm}^2$) összegzéséért.`,
      `c) 3 pont: 2 pont a rombusz területének ($6\\text{ cm}^2$) kiszámításáért, 1 pont a helyes kivonásért ($120\\text{ cm}^2$).`,
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a területképletek levezetését, a nagy összefoglaló táblázatot vagy a Pitagorasz-tételes trükköket? Kattints vissza a Tananyag fülre!`,
  },
];
