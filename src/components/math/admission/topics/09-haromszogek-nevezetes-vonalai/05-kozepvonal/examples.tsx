import type { LessonBlock } from '../../../types';
import {
  MedialTriangleFourPartsFigure,
  MidsegmentConverseFigure,
  MidsegmentRightTriangleFigure,
  MidsegmentTheoremFigure,
  MidsegmentWithAltitudeAndMedianFigure,
  TrapezoidMidsegmentFigure,
  VarignonParallelogramFigure,
} from './figures';

/**
 * 9.5 Középvonal – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mező karakterre pontosan megegyezik a `theory.tsx` egyik szakaszcímével!
 */
export const kozepvonalExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **középvonal** feladatok több kedvelt formában is megjelenhetnek: az **oldal és a középvonal közötti kétszeres/fele arány** ($k = c/2$, $c = 2k$), a **középháromszög kerülete** ($K/2$) és a **négy egybevágó negyedrész aránya**, a **párhuzamosságra ($k \\parallel c$)** épülő **szögszámítás**, a **középvonal-tétel megfordítása**, a **trapéz középvonala** ($k = (a+c)/2$) és a **négyszögek oldalfelező pontjai (Varignon-tétel)**.`,
    typicalTasks: [
      'A középvonal vagy a vele párhuzamos harmadik oldal hosszának kiszámítása ($k = c/2$, illetve $c = 2k$)',
      'A középháromszög kerületének és oldalainak meghatározása az eredeti háromszögből (és fordítva)',
      'Egyállású szögek, társszögek és háromszög-szögösszeg együttes alkalmazása a párhuzamosság miatt',
      'Területi arányok ($1/4$, $3/4$, $1/2$) meghatározása a négy egybevágó kis háromszögből',
      'A trapéz középvonalának és ismeretlen alapjának kiszámítása ($k = (a + c)/2$)',
      'A középvonal-tétel megfordítása, a Varignon-tétel, valamint a magasság- és súlyvonal felezése',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Középvonalból a harmadik oldal — és fordítva',
    difficulty: 1,
    basedOn: 'A középvonal-tétel: párhuzamosság és felező hossz',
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
    title: 'Középvonalak felismerése és párosítása az oldalakkal',
    difficulty: 1,
    basedOn: 'A háromszög középvonalának fogalma',
    problem: `Az $ABC$ háromszög oldalai $BC = 10\\text{ cm}$, $AC = 14\\text{ cm}$ és $AB = 18\\text{ cm}$. Az oldalak felezőpontjai rendre $F_a \\in BC$, $F_b \\in AC$ és $F_c \\in AB$.
a) Melyik oldallal párhuzamos az $F_bF_c$ középvonal, és mekkora a hossza?
b) Melyik oldallal párhuzamos az $F_aF_c$ középvonal, és mekkora a hossza?`,
    steps: [
      {
        text: `**a)** Az $F_bF_c$ szakasz az $AC$ és az $AB$ oldalak felezőpontját köti össze, tehát a harmadik (érintetlen) oldallal, a **$BC$** oldallal párhuzamos:
$$F_bF_c = \\frac{BC}{2} = \\frac{10}{2} = \\mathbf{5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Az $F_aF_c$ szakasz a $BC$ és az $AB$ oldalak felezőpontját köti össze, tehát a harmadik oldallal, az **$AC$** oldallal párhuzamos:
$$F_aF_c = \\frac{AC}{2} = \\frac{14}{2} = \\mathbf{7\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $F_bF_c \\parallel BC$ és $F_bF_c = \\mathbf{5\\text{ cm}}$; b) $F_aF_c \\parallel AC$ és $F_aF_c = \\mathbf{7\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Középháromszög kerülete adott oldalakból',
    difficulty: 1,
    basedOn: 'A középháromszög és a négy egybevágó kis háromszög',
    problem: `Egy háromszög három oldala $a = 8\\text{ cm}$, $b = 11\\text{ cm}$ és $c = 13\\text{ cm}$. Mekkora a három középvonala által alkotott kis háromszög kerülete?`,
    figure: (
      <MedialTriangleFourPartsFigure
        showAreaFractions={false}
        sideLabels={{ a: '8 cm', b: '11 cm', c: '13 cm' }}
        midLabels={{ ka: '?', kb: '?', kc: '?' }}
        title="Mennyi a belső középháromszög kerülete?"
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
    answer: `A középháromszög kerülete **$16\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Trapéz középvonala a két alapból',
    difficulty: 1,
    basedOn: 'A trapéz középvonala',
    problem: `Egy trapéz két párhuzamos alapjának hossza $a = 17\\text{ cm}$ és $c = 9\\text{ cm}$.
a) Mekkora a trapéz középvonalának hossza?
b) Egy másik trapéz rövidebb alapja $6\\text{ cm}$, középvonala pedig $10{,}5\\text{ cm}$. Mekkora a hosszabb alapja?`,
    figure: (
      <TrapezoidMidsegmentFigure
        mode="general"
        topLabel="c = 9 cm"
        bottomLabel="a = 17 cm"
        midLabel="k = ?"
        title="Trapéz középvonalának kiszámítása"
        footer="A középvonal a két alap számtani közepe: k = (a + c) / 2."
      />
    ),
    steps: [
      {
        text: `**a)** A trapéz középvonal-tétele szerint a középvonal a két alap átlaga:
$$k = \\frac{a + c}{2} = \\frac{17 + 9}{2} = \\frac{26}{2} = \\mathbf{13\\text{ cm}}.$$
*(Gyors ellenőrzés: $9 < 13 < 17$, rendben!)*`,
      },
      {
        text: `**b)** Használjuk az $a + c = 2k$ összefüggést:
$$a + 6 = 2 \\cdot 10{,}5 = 21 \\implies a = 21 - 6 = \\mathbf{15\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $k = \\mathbf{13\\text{ cm}}$; b) $a = \\mathbf{15\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'A középvonal-tétel megfordítása szakaszszámítással',
    difficulty: 1,
    basedOn: 'A középvonal-tétel megfordítása',
    problem: `Az $ABC$ háromszögben az $AC$ oldal felezőpontja $F_b$. Az $F_b$ ponton át párhuzamost húzunk az $AB$ oldallal, amely a $BC$ oldalt a $P$ pontban metszi. Tudjuk, hogy $CP = 6{,}5\\text{ cm}$ és $AB = 16\\text{ cm}$.
a) Mekkora a $BC$ oldal teljes hossza?
b) Mekkora az $F_bP$ szakasz hossza?`,
    figure: (
      <MidsegmentConverseFigure
        baseLabel="AB = 16 cm"
        midLabel="FbP = ?"
        sideRightLabel="CP = 6,5 cm"
        title="Megfordítás: Fb felezi AC-t és e ∥ AB"
        footer="Az e egyenes a BC oldalt is pontosan felezi!"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $F_b$ az $AC$ felezőpontja és az $F_bP$ egyenes párhuzamos az $AB$ oldallal, a középvonal-tétel megfordítása miatt $P$ pontosan a $BC$ oldal felezőpontja ($BP = CP$). Így:
$$BC = 2 \\cdot CP = 2 \\cdot 6{,}5 = \\mathbf{13\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel $P$ is felezőpont, az $F_bP$ szakasz maga a középvonal, hossza az $AB$ fele:
$$F_bP = \\frac{AB}{2} = \\frac{16}{2} = \\mathbf{8\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $BC = \\mathbf{13\\text{ cm}}$; b) $F_bP = \\mathbf{8\\text{ cm}}$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szögszámítás a középvonal párhuzamosságával',
    difficulty: 2,
    basedOn: 'Szögszámítás középvonallal',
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
    basedOn: 'Szögszámítás középvonallal',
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
  {
    type: 'example',
    title: 'Négyszög oldalfelező pontjai és a Varignon-paralelogramma kerülete',
    difficulty: 2,
    basedOn: 'Középvonal és négyszögek oldalfelező pontjai (Varignon-tétel)',
    problem: `Egy $ABCD$ négyszög két átlójának hossza $AC = 14\\text{ cm}$ és $BD = 18\\text{ cm}$. Az oldalak felezőpontjait sorban összekötve megkapjuk az $EFGH$ négyszöget.
a) Mekkorák az $EFGH$ négyszög oldalai, és milyen négyszög az $EFGH$?
b) Mennyi az $EFGH$ négyszög kerülete?`,
    figure: (
      <VarignonParallelogramFigure
        diagACLabel="AC = 14 cm"
        diagBDLabel="BD = 18 cm"
        title="Varignon-paralelogramma: AC = 14 cm, BD = 18 cm"
        footer="Az EFGH oldalai az átlók feleivel egyenlők."
      />
    ),
    steps: [
      {
        text: `**a)** Az $AC$ átló mentén az $ABC$ és $ADC$ háromszögekben $EF$ és $HG$ középvonalak, ezért $EF \\parallel AC \\parallel HG$ és:
$$EF = HG = \\frac{AC}{2} = \\frac{14}{2} = \\mathbf{7\\text{ cm}}.$$
Hasonlóan a $BD$ átlóval $FG \\parallel BD \\parallel EH$ és:
$$FG = EH = \\frac{BD}{2} = \\frac{18}{2} = \\mathbf{9\\text{ cm}}.$$
Mivel a szemközti oldalak párhuzamosak és egyenlők, $EFGH$ biztosan **paralelogramma**.`,
      },
      {
        text: `**b)** A kerülete:
$$K_{EFGH} = 2 \\cdot (7 + 9) = 2 \\cdot 16 = \\mathbf{32\\text{ cm}}.$$
*(Gyors ellenőrzés: $AC + BD = 14 + 18 = 32\\text{ cm}$!)*`,
      },
    ],
    answer: `a) $EFGH$ **paralelogramma**, oldalai **$7\\text{ cm}$** és **$9\\text{ cm}$**; b) kerülete **$32\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Középvonal, magasságvonal és súlyvonal egy háromszögben',
    difficulty: 2,
    basedOn: 'Középvonal, magasságvonal és súlyvonal összekapcsolása',
    problem: `Az $ABC$ háromszögben az $AB$ oldalhoz tartozó magasság hossza $m_c = 12\\text{ cm}$, a $C$ csúcsból induló súlyvonal hossza pedig $s_c = 15\\text{ cm}$. Az $F_aF_b$ középvonal az $m_c$ magasságot a $P$, az $s_c$ súlyvonalat pedig a $Q$ pontban metszi.
a) Mekkora a $CP$ szakasz, és hány fokos a $\\sphericalangle CPF_a$ szög?
b) Mekkora a $CQ$ szakasz, és mekkora távolságra van a $Q$ ponttól a háromszög $S$ súlypontja?`,
    figure: (
      <MidsegmentWithAltitudeAndMedianFigure
        altLabel="mc = 12 cm"
        medianLabel="sc = 15 cm"
        title="Középvonal a magassággal és a súlyvonallal"
        footer="Az FaFb középvonal mind az mc magasságot, mind az sc súlyvonalat felezi!"
      />
    ),
    steps: [
      {
        text: `**a)** Az $F_aF_b$ középvonal párhuzamos az $AB$ oldallal, ezért **merőlegesen felezi** az $m_c$ magasságvonalat:
$$CP = \\frac{m_c}{2} = \\frac{12}{2} = \\mathbf{6\\text{ cm}}, \\qquad \\sphericalangle CPF_a = \\mathbf{90^\\circ}.$$`,
      },
      {
        text: `**b)** A középvonal az $s_c = CF_c$ súlyvonalat is felezi, tehát:
$$CQ = \\frac{s_c}{2} = \\frac{15}{2} = \\mathbf{7{,}5\\text{ cm}}.$$
Az $S$ súlypont a $C$ csúcstól a súlyvonal kétharmadánál van:
$$CS = \\frac{2}{3} s_c = \\frac{2}{3} \\cdot 15 = 10\\text{ cm}.$$
Mivel $C, Q, S, F_c$ ebben a sorrendben egy szakaszon fekszenek:
$$QS = CS - CQ = 10 - 7{,}5 = \\mathbf{2{,}5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $CP = \\mathbf{6\\text{ cm}}$, $\\sphericalangle CPF_a = \\mathbf{90^\\circ}$; b) $CQ = \\mathbf{7{,}5\\text{ cm}}$, $QS = \\mathbf{2{,}5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Trapéz alapjainak meghatározása arányból és középvonalból',
    difficulty: 2,
    basedOn: 'A trapéz középvonala',
    problem: `Egy trapéz középvonalának hossza $k = 15\\text{ cm}$, két párhuzamos alapjának aránya pedig $a : c = 3 : 2$. Mekkorák a trapéz alapjai?`,
    steps: [
      {
        text: `**1. Az alapok összege:** A trapéz középvonal-tételéből:
$$a + c = 2k = 2 \\cdot 15 = 30\\text{ cm}.$$`,
      },
      {
        text: `**2. Arányos osztás:** Legyen $a = 3x$ és $c = 2x$. Összegük $3x + 2x = 5x = 30\\text{ cm}$, amiből $x = 6\\text{ cm}$.
Ebből a két alap:
$$a = 3 \\cdot 6 = \\mathbf{18\\text{ cm}}, \\qquad c = 2 \\cdot 6 = \\mathbf{12\\text{ cm}}.$$
*(Ellenőrzés: $\\frac{18 + 12}{2} = 15\\text{ cm}$ és $18 : 12 = 3 : 2$.)*`,
      },
    ],
    answer: `A trapéz két alapja **$a = 18\\text{ cm}$** és **$c = 12\\text{ cm}$**.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ─────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Területi arányok és belső paralelogramma középvonalakkal',
    difficulty: 3,
    basedOn: 'A középháromszög és a négy egybevágó kis háromszög',
    problem: `Az $ABC$ háromszög teljes területe $T$, a három oldal felezőpontja pedig $F_a, F_b, F_c$ (ahol $F_a \\in BC$, $F_b \\in AC$, $F_c \\in AB$).
a) Az eredeti $ABC$ háromszög területének hányad része (és hány százaléka) az $AF_cF_aF_b$ paralelogramma?
b) Hányad része az $F_cF_aF_b$ középháromszög a megmaradó $ABF_aF_b$ négyszögnek?`,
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
        text: `**b)** Az $ABF_aF_b$ négyszög (az $F_aF_b$ középvonal alatti rész) pontosan **$3$** kis háromszögből áll ($\\triangle AF_cF_b$, $\\triangle F_cBF_a$ és $\\triangle F_cF_aF_b$), a középháromszög pedig **$1$** kis háromszögből.
Tehát az arányuk pontosan:
$$\\mathbf{\\frac{1}{3}} \\text{ része} \\qquad (1 : 3 \\text{ arány}).$$`,
      },
    ],
    answer: `a) Az eredeti háromszög **$\\frac{1}{2}$** része (**$50\\%$**); b) pontosan az **$\\frac{1}{3}$** része ($1 : 3$).`,
  },
  {
    type: 'example',
    title: 'Középháromszög oldalai és az eredeti oldalak visszafejtése',
    difficulty: 3,
    basedOn: 'A középvonal-tétel: párhuzamosság és felező hossz',
    problem: `Egy $ABC$ háromszög középvonalai egy olyan háromszöget alkotnak, amelynek két oldala $4\\text{ cm}$ és $6{,}5\\text{ cm}$, a kerülete pedig $15{,}5\\text{ cm}$.
a) Mekkorák az eredeti $ABC$ háromszög oldalai?
b) Mennyi a különbség az eredeti háromszög leghosszabb és legrövidebb oldala között?`,
    steps: [
      {
        text: `**a)** Először határozzuk meg a középháromszög harmadik oldalát a kerületéből:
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
  {
    type: 'example',
    title: 'Trapéz középvonalát metsző átlók: a középső szakasz hossza',
    difficulty: 3,
    basedOn: 'A trapéz középvonala',
    problem: `Egy $ABCD$ trapéz két párhuzamos alapja $AB = 20\\text{ cm}$ és $CD = 8\\text{ cm}$. Az $EF$ középvonalat ($E \\in AD$, $F \\in BC$) az $AC$ átló a $P$, a $BD$ átló pedig a $Q$ pontban metszi.
a) Mekkora az $EP$ és a $QF$ szakasz hossza?
b) Mekkora a két átló közötti $PQ$ szakasz hossza?`,
    figure: (
      <TrapezoidMidsegmentFigure
        mode="general"
        topLabel="CD = 8 cm"
        bottomLabel="AB = 20 cm"
        showDiagonal
        title="Trapéz középvonala és átlója"
        footer="Az ACD háromszögben EP középvonal, az ABC háromszögben PF középvonal!"
      />
    ),
    steps: [
      {
        text: `**a)** A trapéz $EF$ középvonala párhuzamos $CD$-vel és $AB$-vel.
- Az $ACD$ háromszögben $E$ az $AD$ felezőpontja és $EP \\parallel CD$, így a középvonal-tétel megfordítása miatt $EP$ középvonal:
$$EP = \\frac{CD}{2} = \\frac{8}{2} = \\mathbf{4\\text{ cm}}.$$
- Ugyanígy a $BCD$ háromszögben $QF$ középvonal a $CD$ alaphoz:
$$QF = \\frac{CD}{2} = \\frac{8}{2} = \\mathbf{4\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A teljes $EF$ középvonal hossza:
$$EF = \\frac{20 + 8}{2} = 14\\text{ cm}.$$
Mivel az $E, P, Q, F$ pontok ebben a sorrendben fekszenek a középvonalon (hiszen $EP = 4 < 14 - 4 = 10$):
$$PQ = EF - EP - QF = 14 - 4 - 4 = \\mathbf{6\\text{ cm}}.$$
*(Érdekesség: $PQ = \\frac{a - c}{2} = \\frac{20 - 8}{2} = 6\\text{ cm}$ — pont ez a szakasz egyenlő a két alap különbségének felével, nem maga a középvonal!)*`,
      },
    ],
    answer: `a) $EP = QF = \\mathbf{4\\text{ cm}}$; b) $PQ = \\mathbf{6\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Különleges négyszögek oldalfelező pontjai (igaz-hamis elemzés)',
    difficulty: 3,
    basedOn: 'Tipikus középvonal-csapdák és gyors ellenőrzés',
    problem: `Döntsd el az alábbi három állításról, hogy **igaz** vagy **hamis**, és röviden indokold a középvonal-tétellel!
a) Egy téglalap oldalfelező pontjait sorban összekötve mindig **rombuszt** kapunk.
b) Egy rombusz oldalfelező pontjait sorban összekötve mindig **rombuszt** kapunk.
c) Ha egy háromszög középháromszögének kerülete $12\\text{ cm}$, majd ennek a középháromszögnek is behúzzuk a három középvonalát, akkor a legbelső kis háromszög kerülete $6\\text{ cm}$, az eredeti háromszögnek pedig $\\frac{1}{16}$ része.`,
    steps: [
      {
        text: `**a) IGAZ!** A téglalap két átlója egyenlő hosszú ($e = f$). A Varignon-tétel szerint az oldalfelező-paralelogramma oldalai $\\frac{e}{2}$ és $\\frac{f}{2}$, tehát mind a négy oldala egyenlő: **rombusz**!`,
      },
      {
        text: `**b) HAMIS!** A rombusz két átlója **merőleges** egymásra ($e \\perp f$), de általában **nem** egyenlő hosszú! Ezért az oldalfelező-paralelogramma szomszédos oldalai merőlegesek egymásra, vagyis **téglalap** keletkezik (csak négyzet esetén lesz egyben rombusz, azaz négyzet is).`,
      },
      {
        text: `**c) IGAZ!** A második középháromszög kerülete az első középháromszög kerületének fele: $\\frac{12}{2} = 6\\text{ cm}$. Mivel minden lépésben negyedelődik a területi arány, a legbelső háromszög az első középháromszög $\\frac{1}{4}$-e, az eredetinek pedig $\\frac{1}{4} \\cdot \\frac{1}{4} = \\frac{1}{16}$ része!`,
      },
    ],
    answer: `a) **Igaz**; b) **Hamis** (téglalap keletkezik); c) **Igaz**.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A középvonal fölötti kis háromszöget az eredeti felének hiszi',
    wrong: `„Mivel a középvonal az oldal fele, a csúcsnál levágott kis háromszög területe az eredeti háromszög felével egyenlő.”`,
    why: `Nemcsak az alap feleződik, hanem a csúcstól mért magasság (és mindhárom oldal) is feleződik! Ezért a kis háromszögből pontosan **4 darab** fér el az eredetiben, nem 2!`,
    right: `A kerület feleződik ($K/2$), a terület viszont **negyedelődik** ($T/4$)!`,
  },
  {
    type: 'mistake',
    title: 'A trapéz középvonalát kivonással számolja',
    wrong: `„Ha a trapéz alapjai $18\\text{ cm}$ és $10\\text{ cm}$, a középvonal $\\frac{18 - 10}{2} = 4\\text{ cm}$.”`,
    why: `A $\\frac{a - c}{2}$ a két átló közötti belső szakasz hossza, nem a középvonal! A középvonal mindig hosszabb a rövidebb alapnál.`,
    right: `A trapéz középvonala a két alap **átlaga**: $k = \\frac{a + c}{2} = \\frac{18 + 10}{2} = 14\\text{ cm}$.`,
  },
  {
    type: 'mistake',
    title: 'A középvonal és a súlyvonal összekeverése',
    wrong: `„A $C$-ből induló és az $AB$ felezőpontjába érkező szakasz a $c$ oldalhoz tartozó középvonal.”`,
    why: `Ez a szakasz csúcsból indul és szemközti oldal felezőpontjába érkezik — ez a **súlyvonal** ($s_c$), nem a középvonal!`,
    right: `Középvonal = **felezőpont – felezőpont** ($F_aF_b \\parallel AB$); súlyvonal = **csúcs – felezőpont** ($CF_c$).`,
  },
  {
    type: 'mistake',
    title: 'Párhuzamos szakaszt automatikusan középvonalnak vesz',
    wrong: `„Ha $PQ \\parallel AB$, akkor biztosan $PQ = \\frac{AB}{2}$.”`,
    why: `A párhuzamosság önmagában nem garantálja, hogy $P$ és $Q$ felezőpontok! A $PQ$ szakasz bármilyen magasságban húzódhat.`,
    right: `Csak akkor használhatod a $PQ = \\frac{AB}{2}$ szabályt, ha **mindkét** végpont felezőpont, VAGY ha **legalább az egyik** végpont felezőpont ÉS $PQ \\parallel AB$ (megfordítás).`,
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
    body: `Szeretnéd átismételni a középvonal-tételt, a megfordítását, a trapéz középvonalát vagy a Varignon-tételt? Kattints vissza a Tananyag fülre!`,
  },
];
