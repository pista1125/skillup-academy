import type { LessonBlock } from '../../../types';
import {
  MedialTriangleFourPartsFigure,
  MidsegmentRightTriangleFigure,
  MidsegmentTheoremFigure,
} from './figures';

/**
 * 9.5 Középvonal – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mező karakterre pontosan megegyezik a `theory.tsx` egyik szakaszcímével!
 */
export const kozepvonalExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **középvonal** feladatok jellemzően három típusban fordulnak elő: az **oldal és a középvonal közötti kétszeres/fele arány** használata, a **középvonal-háromszög kerületének** vagy az **egybevágó negyedrészek arányának** meghatározása, valamint a **párhuzamosságra ($k \\parallel c$)** épülő **szögszámítás**.`,
    typicalTasks: [
      'A középvonal vagy a vele párhuzamos harmadik oldal hosszának kiszámítása ($k = c/2$, illetve $c = 2k$)',
      'A középvonal-háromszög kerületének meghatározása az eredeti háromszög oldalaiból vagy fordítva',
      'Az egyállású szögek és háromszög-szögösszeg együttes alkalmazása a középvonal párhuzamossága miatt',
      'Területi arányok ($1/4$, $3/4$, $1/2$) meghatározása a három középvonal által létrehozott négy egybevágó részből',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Középvonalból a harmadik oldal — és fordítva',
    difficulty: 1,
    basedOn: 'A középvonal fogalma és a középvonal-tétel',
    problem: `Az $ABC$ háromszögben az $F_a$ a $BC$ oldal, az $F_b$ pedig az $AC$ oldal felezőpontja.
a) Ha $AB = 15\\text{ cm}$, mekkora az $F_aF_b$ középvonal hossza?
b) Egy másik háromszögben a két oldalfelezőt összekötő középvonal hossza $4{,}8\\text{ cm}$. Mekkora a vele párhuzamos harmadik oldal?`,
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="k = ?"
        baseLabel="c = 15 cm"
        title="Az FaFb középvonal és az AB oldal"
        footer="Használd a k = c/2 és c = 2k összefüggéseket!"
      />
    ),
    steps: [
      {
        text: `**a)** A középvonal-tétel szerint az $F_aF_b$ középvonal hossza az $AB$ oldal hosszának pontosan a **fele**:
$$F_aF_b = \\frac{AB}{2} = \\frac{15}{2} = \\mathbf{7{,}5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Itt a középvonal ismert ($k = 4{,}8\\text{ cm}$), így a vele párhuzamos harmadik oldal ennek a **kétszerese**:
$$c = 2 \\cdot 4{,}8 = \\mathbf{9{,}6\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $F_aF_b = \\mathbf{7{,}5\\text{ cm}}$; b) $c = \\mathbf{9{,}6\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Középvonal-háromszög kerülete adott oldalakból',
    difficulty: 1,
    basedOn: 'A középvonal-háromszög, kerület és négy egybevágó rész',
    problem: `Egy háromszög három oldala $a = 8\\text{ cm}$, $b = 11\\text{ cm}$ és $c = 13\\text{ cm}$. Mekkora a három középvonala által alkotott kis háromszög kerülete?`,
    figure: (
      <MedialTriangleFourPartsFigure
        showAreaFractions={false}
        sideLabels={{ a: '8 cm', b: '11 cm', c: '13 cm' }}
        midLabels={{ ka: '?', kb: '?', kc: '?' }}
        title="Mennyi a belső középvonal-háromszög kerülete?"
        footer="Mindegyik középvonal a vele párhuzamos oldal fele."
      />
    ),
    steps: [
      {
        text: `**1. módszer (középvonalanként):** Számoljuk ki külön-külön a három középvonal hosszát:
$$k_a = \\frac{8}{2} = 4\\text{ cm}, \\qquad k_b = \\frac{11}{2} = 5{,}5\\text{ cm}, \\qquad k_c = \\frac{13}{2} = 6{,}5\\text{ cm}.$$
Összeadva: $K_{\\text{közép}} = 4 + 5{,}5 + 6{,}5 = \\mathbf{16\\text{ cm}}$.`,
      },
      {
        text: `**2. módszer (gyorsabb):** Először az eredeti kerületet számoljuk ki, majd felezzük:
$$K = 8 + 11 + 13 = 32\\text{ cm} \\implies K_{\\text{közép}} = \\frac{32}{2} = \\mathbf{16\\text{ cm}}.$$`,
      },
    ],
    answer: `A középvonal-háromszög kerülete **$16\\text{ cm}$**.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szögszámítás a középvonal párhuzamosságával',
    difficulty: 2,
    basedOn: 'Párhuzamos szögkapcsolatok és derékszögű háromszög középvonala',
    problem: `Az $ABC$ háromszögben $\\sphericalangle CAB = 54^\\circ$ és $\\sphericalangle ACB = 48^\\circ$. Az $F_a$ a $BC$, az $F_b$ pedig az $AC$ oldal felezőpontja. Számítsd ki a $\\sphericalangle CF_aF_b$ és a $\\sphericalangle BF_aF_b$ szögeket!`,
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="FaFb"
        baseLabel="AB"
        angleAtA="54°"
        angleAtFa="?"
        title="Szögszámítás középvonallal"
        footer="Használd a belső szögek összegét és az FaFb ∥ AB párhuzamosságot!"
      />
    ),
    steps: [
      {
        text: `**1. A háromszög harmadik szöge:** Az $ABC$ háromszög belső szögeinek összege $180^\\circ$, ezért a $B$ csúcsnál lévő szög:
$$\\beta = 180^\\circ - (54^\\circ + 48^\\circ) = 180^\\circ - 102^\\circ = 78^\\circ.$$`,
      },
      {
        text: `**2. Az egyállású szög ($\\sphericalangle CF_aF_b$):** Mivel az $F_aF_b$ középvonal párhuzamos az $AB$ oldallal ($F_aF_b \\parallel AB$), a $BC$ szelő által bezárt $\\sphericalangle CF_aF_b$ és $\\sphericalangle CBA$ egyállású szögek, tehát egyenlők:
$$\\sphericalangle CF_aF_b = \\beta = \\mathbf{78^\\circ}.$$`,
      },
      {
        text: `**3. A mellékszög ($\\sphericalangle BF_aF_b$):** A $B$, $F_a$, $C$ pontok egy egyenesen fekszenek, így a két szomszédos szög egyenesszöget alkot ($180^\\circ$):
$$\\sphericalangle BF_aF_b = 180^\\circ - 78^\\circ = \\mathbf{102^\\circ}.$$`,
      },
    ],
    answer: `$\\sphericalangle CF_aF_b = \\mathbf{78^\\circ}$ és $\\sphericalangle BF_aF_b = \\mathbf{102^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög középvonala',
    difficulty: 2,
    basedOn: 'Párhuzamos szögkapcsolatok és derékszögű háromszög középvonala',
    problem: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, a két befogó hossza $BC = 6\\text{ cm}$ és $AC = 8\\text{ cm}$. Az $AC$ oldal felezőpontja $F_b$, az $AB$ átfogó felezőpontja $F_c$.
a) Mekkora az $F_bF_c$ középvonal hossza?
b) Hány fokos az $\\sphericalangle AF_bF_c$ szög, és mekkora a $CF_b$ szakasz?`,
    figure: (
      <MidsegmentRightTriangleFigure
        legA="6 cm"
        legB="8 cm"
        midLabel="?"
        showRightAngleAtC
        showRightAngleAtMid={false}
        title="Derékszögű háromszög középvonala"
        footer="Figyeld meg az FbFc középvonal és a BC befogó helyzetét!"
      />
    ),
    steps: [
      {
        text: `**a) A középvonal hossza:** Az $F_bF_c$ szakasz az $AC$ és az $AB$ oldalak felezőpontját köti össze, tehát a harmadik oldallal, a $BC$ befogóval párhuzamos középvonal. Hossza annak fele:
$$F_bF_c = \\frac{BC}{2} = \\frac{6}{2} = \\mathbf{3\\text{ cm}}.$$`,
      },
      {
        text: `**b) A szög és a felezett befogó:** Mivel $F_bF_c \\parallel BC$ és $BC \\perp AC$, a középvonal is **merőleges** az $AC$ befogóra, így:
$$\\sphericalangle AF_bF_c = \\mathbf{90^\\circ}.$$
Mivel $F_b$ az $AC$ oldal felezőpontja, $CF_b = \\frac{AC}{2} = \\frac{8}{2} = \\mathbf{4\\text{ cm}}$.`,
      },
    ],
    answer: `a) $F_bF_c = \\mathbf{3\\text{ cm}}$; b) $\\sphericalangle AF_bF_c = \\mathbf{90^\\circ}$ és $CF_b = \\mathbf{4\\text{ cm}}$.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ─────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Területi arányok és belső paralelogramma középvonalakkal',
    difficulty: 3,
    basedOn: 'A középvonal-háromszög, kerület és négy egybevágó rész',
    problem: `Az $ABC$ háromszög teljes területe $T$, a három oldal felezőpontja pedig $F_a, F_b, F_c$ (ahol $F_a \\in BC$, $F_b \\in AC$, $F_c \\in AB$).
a) Az eredeti $ABC$ háromszög területének hányad része (és hány százaléka) az $AF_cF_aF_b$ paralelogramma?
b) Hányad része az $F_cF_aF_b$ középvonal-háromszög a megmaradó $ABF_aF_b$ négyszögnek?`,
    figure: (
      <MedialTriangleFourPartsFigure
        showAreaFractions={false}
        highlightParallelogram
        title="Négy egybevágó rész és a belőlük képzett alakzatok"
        footer="Számold meg, hány kis háromszögből áll egy-egy rész!"
      />
    ),
    steps: [
      {
        text: `**a)** A három középvonal $4$ egybevágó kis háromszögre osztja az $ABC$ háromszöget, ezért egy kis háromszög az eredeti $\\frac{1}{4}$ része ($\\frac{1}{4} T$).
Az $AF_cF_aF_b$ paralelogramma pontosan **$2$** ilyen kis háromszögből áll ($\\triangle AF_cF_b$ és $\\triangle F_cF_aF_b$), így az eredeti háromszögnek:
$$\\frac{2}{4} = \\mathbf{\\frac{1}{2}} \\text{ része (vagyis } \\mathbf{50\\%}\\text{-a)}.$$`,
      },
      {
        text: `**b)** Az $ABF_aF_b$ négyszög (az $F_aF_b$ középvonal alatti rész) pontosan **$3$** kis háromszögből áll ($\\triangle AF_cF_b$, $\\triangle F_cBF_a$ és $\\triangle F_cF_aF_b$), a középvonal-háromszög pedig **$1$** kis háromszögből.
Tehát az arányuk pontosan:
$$\\mathbf{\\frac{1}{3}} \\text{ része} \\qquad (1 : 3 \\text{ arány}).$$`,
      },
    ],
    answer: `a) Az eredeti háromszög **$\\frac{1}{2}$** része (**$50\\%$**); b) pontosan az **$\\frac{1}{3}$** része ($1 : 3$).`,
  },
  {
    type: 'example',
    title: 'Középvonal-háromszög oldalai és az eredeti oldalak visszafejtése',
    difficulty: 3,
    basedOn: 'A középvonal fogalma és a középvonal-tétel',
    problem: `Egy $ABC$ háromszög középvonalai egy olyan háromszöget alkotnak, amelynek két oldala $4\\text{ cm}$ és $6{,}5\\text{ cm}$, a kerülete pedig $15{,}5\\text{ cm}$.
a) Mekkorák az eredeti $ABC$ háromszög oldalai?
b) Mennyi a különbség az eredeti háromszög leghosszabb és legrövidebb oldala között?`,
    steps: [
      {
        text: `**a)** Először határozzuk meg a középvonal-háromszög harmadik oldalát a kerületéből:
$$k_3 = 15{,}5 - (4 + 6{,}5) = 15{,}5 - 10{,}5 = 5\\text{ cm}.$$
A középvonal-tétel alapján az eredeti háromszög minden oldala a megfelelő középvonal **kétszerese**:
$$a = 2 \\cdot 4 = \\mathbf{8\\text{ cm}}, \\qquad b = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}, \\qquad c = 2 \\cdot 6{,}5 = \\mathbf{13\\text{ cm}}.$$
*(Ellenőrzés: teljesül a háromszög-egyenlőtlenség: $8 + 10 = 18 > 13$, és $K = 8 + 10 + 13 = 31 = 2 \\cdot 15{,}5$.)*`,
      },
      {
        text: `**b)** A leghosszabb oldal $13\\text{ cm}$, a legrövidebb $8\\text{ cm}$, különbségük:
$$13 - 8 = \\mathbf{5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) Az eredeti háromszög oldalai **$8\\text{ cm}$, $10\\text{ cm}$ és $13\\text{ cm}$**; b) a különbség **$5\\text{ cm}$**.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A középvonal fölötti kis háromszöget az eredeti felének hiszi',
    wrong: `„Mivel a középvonal az oldal fele, a csúcsnál levágott kis háromszög területe az eredeti háromszög felével egyenlő.”`,
    why: `Nemcsak az alap feleződik, hanem a csúcstól mért magasság (és mindhárom oldal) is feleződik! Ezért a kis háromszögből pontosan **4 darab** fér el az eredetiben, nem 2!`,
    right: `Mind a kerület feleződik ($K/2$), a terület viszont **negyedelődik** ($T/4$)!`,
  },
  {
    type: 'tip',
    title: 'Trapéz marad elhagyáskor — gyors arányszámítás',
    body: `Ha egy háromszögből az egyik középvonal mentén levágjuk a csúcsnál lévő kis háromszöget, a megmaradó négyszög (**trapéz**, mert $k \\parallel c$) mindig **$3$** egybevágó kis háromszögből áll, így a teljes háromszög **$\\frac{3}{4}$** része!`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi minta — Középvonalas háromszög oldala, kerülete és szöge',
    points: 6,
    problem: `Az $ABC$ háromszögben $AB = 14\\text{ cm}$ és $\\sphericalangle BAC = 62^\\circ$. Az $F_a$ a $BC$, az $F_b$ pedig az $AC$ oldal felezőpontja.
a) Mekkora az $F_aF_b$ középvonal hossza?
b) Hány fokos a $\\sphericalangle CF_bF_a$ szög?
c) Egy másik háromszög oldalai $10\\text{ cm}$, $12\\text{ cm}$ és $14\\text{ cm}$. Ha behúzzuk mindhárom középvonalát, mekkora lesz a három középvonal által alkotott kis háromszög kerülete?`,
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="?"
        baseLabel="14 cm"
        angleAtA="62°"
        angleAtFb="?"
        title="Felvételi feladat: középvonal hossza és szöge"
        footer="AB = 14 cm, ∢BAC = 62°; Fa a BC, Fb az AC felezőpontja."
      />
    ),
    steps: [
      {
        text: `**a)** Az $F_aF_b$ középvonal az $AB$ oldallal párhuzamos, és hossza annak a fele:
$$F_aF_b = \\frac{14}{2} = \\mathbf{7\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel $F_aF_b \\parallel AB$, az $AC$ szelő által bezárt $\\sphericalangle CF_bF_a$ és $\\sphericalangle CAB$ egyállású szögek, tehát egyenlők:
$$\\sphericalangle CF_bF_a = \\mathbf{62^\\circ}.$$`,
      },
      {
        text: `**c)** A második háromszög kerülete:
$$K = 10 + 12 + 14 = 36\\text{ cm}.$$
A középvonal-háromszög kerülete ennek pontosan a fele:
$$K_{\\text{közép}} = \\frac{36}{2} = \\mathbf{18\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $F_aF_b = \\mathbf{7\\text{ cm}}$; b) $\\sphericalangle CF_bF_a = \\mathbf{62^\\circ}$; c) $K_{\\text{közép}} = \\mathbf{18\\text{ cm}}$.`,
    scoring: [
      `a) 2 pont: 1 pont a felezési szabály ($k = c/2$) alkalmazásáért, 1 pont a helyes eredményért ($7\\text{ cm}$).`,
      `b) 2 pont: 1 pont a párhuzamosságból ($F_aF_b \\parallel AB$) adódó egyállású szög felismeréséért, 1 pont a helyes értékért ($62^\\circ$).`,
      `c) 2 pont: 1 pont az eredeti kerület ($36\\text{ cm}$) kiszámításáért, 1 pont a felezésért ($18\\text{ cm}$).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a középvonal-tételt, a négy egybevágó kis háromszög tulajdonságait vagy a súlyvonallal való különbségeket? Kattints vissza a Tananyag fülre!`,
  },
];
