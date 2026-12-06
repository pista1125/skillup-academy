import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositePolygonAreaFigure,
  KiteRhombusDiagonalsFigure,
  ParallelogramCutFigure,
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
    body: `A 8. osztályos felvételin a nevezetes síkidomok területképleteit ritkán kérik „szárazon”: általában **összetett síkidomot** kell felbontanod háromszögre, téglalapra, trapézra, vagy a **megadott területből visszafelé** kell kiszámítanod egy hiányzó alapot, magasságot vagy átlót. Rombusznál kedvelt feladat a két képlet ($a \\cdot m_a = \\frac{e \\cdot f}{2}$) összekapcsolása!`,
    typicalTasks: [
      'Háromszög vagy paralelogramma hiányzó magasságának kiszámítása a másik oldal és magasság segítségével',
      'Trapéz hiányzó alapjának vagy magasságának meghatározása a területből',
      'Rombusz magasságának kiszámítása az oldalából és két átlójából ($a \\cdot m_a = \\frac{e \\cdot f}{2}$)',
      'Házikó, nyíl vagy levágott sarkú téglalap területének kiszámítása darabolással',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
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

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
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
    basedOn: 'A trapéz területe és a középvonal',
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

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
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
    basedOn: 'A rombusz, a deltoid és az összetett síkidomok területe',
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

  // ── Tipikus hiba / Trükk ──────────────────────────────────────────────────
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
    type: 'tip',
    title: 'Középvonal-trükk trapézfeladatokban',
    levels: NYOLCADIK,
    body: `Ha egy trapéznak ismered a területét és a magasságát, ne kezdj rögtön egyenletbe a két alappal: oszd el a területet a magassággal ($k = T : m$), így azonnal megkapod a **középvonalat**, ami pont a két alap átlaga!`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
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
    body: `Szeretnéd átismételni a területképletek levezetését vagy az összefoglaló képlettáblázatot? Kattints vissza a Tananyag fülre!`,
  },
];
