import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CirclePartsAreaFigure,
  CommonHeightRatioFigure,
  CompositeShapeFigure,
  QuadAreaDissectionFigure,
  RegularTriangleHexagonFigure,
  TangentialQuadAreaFigure,
  TrapezoidDiagonalsAreaFigure,
  TriangleAreaFormulasFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.7 Síkidomok kerülete és területe – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const keruletTeruletTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A síkidomok kerülete és területe a középszintű érettségi **egyik leggyakrabban vizsgált** gyakorlati témája. Az I. részben 2–4 pontos feladatok jönnek (pl. körcikk területe, trapéz vagy rombusz területe, terület-egységváltás, négyzetből kivágott körök), míg a II. részben a szöveges geometriai feladatok (telkek, burkolás, kerítés, szabásminta, udvar füvesítése) szinte mindig kerület- és területszámítással zárulnak.`,
    typicalTasks: [
      'Egy trapéz párhuzamos oldalai 14 cm és 8 cm, területe $66\\text{ cm}^2$. Mekkora a magassága?',
      'Egy 6 cm sugarú kör $120^\\circ$-os körcikkének mekkora a területe és a kerülete?',
      'Egy szabályos hatszög oldala 4 cm. Számítsd ki a területét két tizedesjegyre kerekítve!',
      'Egy $10\\text{ cm}$ oldalú négyzetből kivágjuk a beírt kört. Mekkora a maradék rész területe és kerülete?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a területképletek használatán túl **le kell tudni vezetni** az alapvető területképleteket (átdarabolással és trigonometriával – ez gyakori szóbeli tétel is!), magabiztosan kell alkalmazni a **Hérón-képletet** és a $T = r \\cdot s$ összefüggést, továbbá az írásbeli II. részben rendszeresen megjelennek a **területarányok**: közös magasságú háromszögek, súlyvonalas darabolás, hasonló háromszögek területeinek négyzetes aránya, valamint a trapéz átlóival kapott négy háromszög területe közötti összefüggések.`,
    typicalTasks: [
      'Vezesd le a paralelogramma, a háromszög, a trapéz és a deltoid területképletét átdarabolással!',
      'Egy háromszög oldalai 13 cm, 14 cm és 15 cm. Számítsd ki a területét és a beírt körének sugarát!',
      'Egy trapéz átlói négy háromszögre bontják a trapézt; az alapokon nyugvó két háromszög területe $16\\text{ cm}^2$ és $36\\text{ cm}^2$. Mekkora a trapéz területe?',
      'Egy háromszög $AB$ oldalán a $D$ pont úgy helyezkedik el, hogy $AD : DB = 2 : 3$. Milyen arányban osztja a $CD$ szakasz a háromszög területét?',
    ],
  },
  {
    type: 'text',
    body: `A síkidomok kerülete és területe két alapvetően különböző geometriai mennyiség: a **kerület** a határvonal hossza (egydimenziós, mértékegysége pl. $\\text{cm}$, $\\text{m}$), a **terület** pedig a síkidom által lefedett síkrész nagysága (kétdimenziós, mértékegysége pl. $\\text{cm}^2$, $\\text{m}^2$, $\\text{ha}$). Ha ezt a két világot fejben mindig élesen elválasztod, elkerülheted a legtöbb érettségi hibát.`,
  },

  // ── 1. Kerület és terület alapfogalmai, egységváltás ────────
  { type: 'section', title: 'Kerület és terület alapfogalmai, egységváltás' },
  {
    type: 'definition',
    term: 'Kerület és terület',
    body: `Egy zárt síkidom **kerülete ($K$)** a határvonalának teljes hossza (sokszögeknél az összes oldal hosszának összege). **Területe ($T$)** a síkidom belsejének mértéke, amely megadja, hány egységnégyzet fér el a síkidomban (átdarabolással mérve).`,
  },
  {
    type: 'rule',
    title: 'A terület három alaptulajdonsága',
    body: `1. **Nemnegativitás:** Minden síkidom területe $T > 0$ (elfajuló esetben $0$).
2. **Egybevágósági invariancia:** Két egybevágó síkidom területe egyenlő.
3. **Additivitás (darabolhatóság):** Ha egy síkidomot belső pontokban nem átfedő részekre bontunk, a teljes terület a részek területeinek összege: $T = T_1 + T_2 + \\dots + T_k$.`,
  },
  {
    type: 'rule',
    title: 'Terület-mértékegységek átváltása',
    body: `Míg a hosszmértékegységek váltószáma $10$ (kivéve $1\\text{ km} = 1000\\text{ m}$), a **terület-mértékegységek váltószáma ennek a négyzete**, azaz **$100$**:

$$
1\\text{ m}^2 = 100\\text{ dm}^2 = 10\\,000\\text{ cm}^2 = 1\\,000\\,000\\text{ mm}^2
$$

Gyakori földmérési egységek szöveges érettségi feladatokban:
- $1\\text{ ár (a)} = 100\\text{ m}^2$ (egy $10\\text{ m} \\times 10\\text{ m}$-es négyzet),
- $1\\text{ hektár (ha)} = 100\\text{ a} = 10\\,000\\text{ m}^2$ (egy $100\\text{ m} \\times 100\\text{ m}$-es négyzet),
- $1\\text{ km}^2 = 100\\text{ ha} = 1\\,000\\,000\\text{ m}^2$.`,
  },
  {
    type: 'tip',
    title: 'Egységváltás előtt mindig ellenőrizd a kitevőt!',
    body: `Ha egy feladatban a telek oldalai méterben vannak megadva, de a térképen centiméterben, vagy a terméshozam hektárban szerepel, **már az első lépésben váltsd azonos hosszegységre az adatokat**! Sokkal kisebb az esélye a $10$-es és $100$-as váltószám összekeverésének, ha hosszaknál váltasz, mint ha utólag területet váltasz át.`,
  },

  // ── 2. Háromszög kerülete és területképletei ────────────────
  { type: 'section', title: 'Háromszög kerülete és területképletei' },
  {
    type: 'rule',
    title: 'Háromszög kerülete és négy területképlete',
    body: `Az $a, b, c$ oldalú, $\\alpha, \\beta, \\gamma$ szögű háromszög kerülete $K = a + b + c$, félkerülete $s = \\dfrac{a + b + c}{2}$. Területére négy kiemelt képlet használatos:

| Ismert adatok | Területképlet | Mikor válaszd? |
| --- | --- | --- |
| Oldal és hozzá tartozó magasság | $T = \\dfrac{a \\cdot m_a}{2} = \\dfrac{b \\cdot m_b}{2} = \\dfrac{c \\cdot m_c}{2}$ | Alap + magasság, vagy magasság visszaszámítása |
| Két oldal és közbezárt szög | $T = \\dfrac{a \\cdot b \\cdot \\sin \\gamma}{2}$ | Szögfüggvényes és vektoros/trigonometriai feladatok |
| Mindhárom oldal (Hérón-képlet) | $T = \\sqrt{s(s - a)(s - b)(s - c)}$ | Csak a 3 oldal ismert, szögek nélkül |
| Félkerület és beírt kör sugara | $T = r \\cdot s$ | Beírt kör $r$ sugarának meghatározása ($r = T/s$) |

**Derékszögű háromszögben** ($a, b$ befogók, $c$ átfogó, $m_c$ az átfogóhoz tartozó magasság):

$$
T = \\frac{a \\cdot b}{2} = \\frac{c \\cdot m_c}{2} \\quad \\Longrightarrow \\quad m_c = \\frac{a \\cdot b}{c}.
$$`,
  },
  {
    type: 'figure',
    figure: <TriangleAreaFormulasFigure />,
    caption: 'A háromszög négy fő területképlete: magasságos, szinuszos, Hérón-féle és beírt körös alak.',
  },
  {
    type: 'tip',
    title: 'A kétszeres terület módszere',
    body: `Ha egy háromszögnek mindhárom oldalát ismered, vagy a két befogóját és az átfogóját, akkor a **magasságot** leggyorsabban a terület kétféle felírásával kapod meg: $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c = 2T$. Például derékszögű háromszögben $m_c = \\dfrac{ab}{c}$ egyetlen sorból kijön!`,
  },

  // ── 3. Téglalap, négyzet és paralelogramma ──────────────────
  { type: 'section', title: 'Téglalap, négyzet és paralelogramma' },
  {
    type: 'rule',
    title: 'Téglalap, négyzet és paralelogramma kerülete és területe',
    body: `- **Téglalap** ($a, b$ oldalú): $K = 2(a + b)$, $T = a \\cdot b$. Átlója: $d = \\sqrt{a^2 + b^2}$.
- **Négyzet** ($a$ oldalú, $d = a\\sqrt{2}$ átlójú): $K = 4a$, $T = a^2 = \\dfrac{d^2}{2}$.
- **Paralelogramma** ($a, b$ oldalú, $m_a, m_b$ magasságú, $\\alpha$ szögű):

$$
K = 2(a + b), \\qquad T = a \\cdot m_a = b \\cdot m_b = a \\cdot b \\cdot \\sin \\alpha.
$$

Figyeld meg a kapcsolatot a háromszög területképletével: a paralelogramma átlója két egybevágó háromszögre bontja, ezért a paralelogramma területe pontosan a háromszög területének **kétszerese**!`,
  },
  {
    type: 'figure',
    figure: <QuadAreaDissectionFigure />,
    caption: 'A paralelogramma, a trapéz és a deltoid/rombusz területképletének vizuális levezetése átdarabolással.',
  },

  // ── 4. Rombusz, deltoid és trapéz ───────────────────────────
  { type: 'section', title: 'Rombusz, deltoid és trapéz' },
  {
    type: 'rule',
    title: 'Rombusz és deltoid kerülete és területe',
    body: `Mindkét négyszög átlói **merőlegesek egymásra** ($e \\perp f$), ezért mindkettőre igaz a merőleges átlójú négyszögek területképlete:

$$
T = \\frac{e \\cdot f}{2}.
$$

- **Deltoid** ($a, b$ szomszédos oldalpárok): $K = 2(a + b)$, $T = \\dfrac{e \\cdot f}{2}$.
- **Rombusz** ($a$ oldalú, $m$ magasságú, $\\alpha$ szögű, $e, f$ átlójú – egyszerre paralelogramma és deltoid!):

$$
K = 4a, \\qquad T = a \\cdot m = a^2 \\cdot \\sin \\alpha = \\frac{e \\cdot f}{2}.
$$

Mivel a rombusz átlói merőlegesen felezik egymást, a Pitagorasz-tétel összeköti az oldalt és az átlókat: $\\left(\\dfrac{e}{2}\\right)^2 + \\left(\\dfrac{f}{2}\\right)^2 = a^2$.`,
  },
  {
    type: 'rule',
    title: 'Trapéz kerülete és területe',
    body: `Az $a$ és $c$ párhuzamos alapú, $b$ és $d$ szárú, $m$ magasságú trapéz kerülete $K = a + b + c + d$, középvonala $k = \\dfrac{a + c}{2}$, területe pedig:

$$
T = \\frac{a + c}{2} \\cdot m = k \\cdot m.
$$

**Húrtrapézban** ($b = d$) a rövidebb alap végpontjaiból bocsátott magasságok két egybevágó derékszögű háromszöget vágnak le, amelyek alsó befogója $\\dfrac{a - c}{2}$, így $m = \\sqrt{b^2 - \\left(\\dfrac{a - c}{2}\\right)^2}$.`,
  },
  {
    type: 'tip',
    title: 'Mikor elég az átlók szorzata a területhez?',
    body: `A $T = \\dfrac{e \\cdot f}{2}$ képlet **minden olyan négyszögre igaz, amelynek átlói merőlegesek egymásra** (deltoid, rombusz, négyzet – sőt bármilyen általános, merőleges átlójú négyszög is!). Általánosabb alakban, ha a konvex négyszög átlóinak hajlásszöge $\\varphi$, akkor $T = \\dfrac{e \\cdot f \\cdot \\sin \\varphi}{2}$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $2{,}5\\text{ hektár}$ négyzetméterben?',
        options: ['$250\\text{ m}^2$', '$2500\\text{ m}^2$', '$25\\,000\\text{ m}^2$', '$250\\,000\\text{ m}^2$'],
        correct: 2,
        feedback: 'Mivel $1\\text{ ha} = 10\\,000\\text{ m}^2$, ezért $2{,}5\\text{ ha} = 2{,}5 \\cdot 10\\,000 = 25\\,000\\text{ m}^2$.',
      },
      {
        question: 'Egy paralelogramma oldalai $8\\text{ cm}$ és $5\\text{ cm}$, a $8\\text{ cm}$-es oldalhoz tartozó magassága $4\\text{ cm}$. Mekkora a területe?',
        options: ['$20\\text{ cm}^2$', '$32\\text{ cm}^2$', '$40\\text{ cm}^2$', '$16\\text{ cm}^2$'],
        correct: 1,
        feedback: 'A paralelogramma területe $T = a \\cdot m_a = 8 \\cdot 4 = 32\\text{ cm}^2$. (A két oldal szorzata, $8 \\cdot 5 = 40$, csak téglalapnál igaz!)',
      },
      {
        question: 'Egy rombusz átlói $10\\text{ cm}$ és $24\\text{ cm}$ hosszúak. Mekkora a területe?',
        options: ['$240\\text{ cm}^2$', '$120\\text{ cm}^2$', '$68\\text{ cm}^2$', '$60\\text{ cm}^2$'],
        correct: 1,
        feedback: 'Rombusznál $T = \\dfrac{e \\cdot f}{2} = \\dfrac{10 \\cdot 24}{2} = 120\\text{ cm}^2$. Ne felejtsd el a kettővel való osztást!',
      },
    ],
  },

  // ── 5. Szabályos háromszög, hatszög és szabályos sokszögek ──
  { type: 'section', title: 'Szabályos háromszög, hatszög és szabályos sokszögek' },
  {
    type: 'rule',
    title: 'Szabályos háromszög és szabályos hatszög képletei',
    body: `Az $a$ oldalú **szabályos háromszögben** a magasság felezi az alapot, ezért Pitagorasz-tétellel $m = \\sqrt{a^2 - (a/2)^2} = \\dfrac{a\\sqrt{3}}{2}$, és a terület:

$$
K = 3a, \\qquad m = \\frac{a\\sqrt{3}}{2}, \\qquad T = \\frac{a^2\\sqrt{3}}{4}.
$$

Az $a$ oldalú **szabályos hatszög** a középpontjából a csúcsokba húzott sugarakkal **6 egybevágó, $a$ oldalú szabályos háromszögre** bontható:

$$
K = 6a, \\qquad T = 6 \\cdot \\frac{a^2\\sqrt{3}}{4} = \\frac{3a^2\\sqrt{3}}{2}.
$$`,
  },
  {
    type: 'figure',
    figure: <RegularTriangleHexagonFigure />,
    caption: 'A szabályos háromszög magassága és területe, valamint a szabályos hatszög felbontása hat egybevágó szabályos háromszögre.',
  },
  {
    type: 'rule',
    title: 'Általános szabályos sokszög területe',
    body: `Egy $a$ oldalú, $n$ oldalú szabályos sokszög középpontját a csúcsokkal összekötve $n$ darab egybevágó, $R$ szárú egyenlő szárú háromszöget kapunk, amelyek középponti szöge $\\varphi = \\dfrac{360^\\circ}{n}$. Ha a beírt kör sugara $\\varrho$ (a háromszögek magassága), a köré írt kör sugara $R$, akkor:

$$
K = n \\cdot a, \\qquad T = n \\cdot \\frac{a \\cdot \\varrho}{2} = \\frac{K \\cdot \\varrho}{2} = n \\cdot \\frac{R^2 \\sin(360^\\circ / n)}{2}.
$$`,
  },
  {
    type: 'tip',
    title: 'A szabályos hatszög titkos fegyvere: R = a',
    body: `Szabályos hatszögnél a köré írt kör sugara **pontosan egyenlő az oldalhosszal** ($R = a$), a beírt kör sugara pedig egy szabályos háromszög magassága ($\\varrho = \\dfrac{a\\sqrt{3}}{2}$). Ha ezt fejben tartod, a hatszög leghosszabb átlója azonnal $2a$, a rövidebb átlója pedig $a\\sqrt{3}$.`,
  },

  // ── 6. Kör, körcikk, körszelet és körgyűrű ──────────────────
  { type: 'section', title: 'Kör, körcikk, körszelet és körgyűrű' },
  {
    type: 'rule',
    title: 'Kör, körív, körcikk, körszelet és körgyűrű képletei',
    body: `Az $r$ sugarú kör ($d = 2r$ átmérővel) és $\\alpha$ középponti szögű részei:

| Alakzat | Kerület / Ívhossz | Terület |
| --- | --- | --- |
| **Kör** | $K = 2r\\pi = d\\pi$ | $T = r^2\\pi$ |
| **Körív és körcikk** ($\\alpha$ fokban) | $i = 2r\\pi \\cdot \\dfrac{\\alpha}{360^\\circ}$, $K_{\\text{cikk}} = i + 2r$ | $T_{\\text{cikk}} = r^2\\pi \\cdot \\dfrac{\\alpha}{360^\\circ} = \\dfrac{r \\cdot i}{2}$ |
| **Körszelet** ($\\alpha < 180^\\circ$) | $K_{\\text{szelet}} = i + h$ ($h$: húr) | $T_{\\text{szelet}} = T_{\\text{cikk}} - T_{\\triangle} = r^2\\pi \\cdot \\dfrac{\\alpha}{360^\\circ} - \\dfrac{r^2 \\sin \\alpha}{2}$ |
| **Körgyűrű** ($R > r$) | $K_{\\text{gyűrű}} = 2\\pi(R + r)$ | $T_{\\text{gyűrű}} = \\pi(R^2 - r^2) = \\pi(R - r)(R + r)$ |

**Radiánban** ($\\alpha_{\\text{rad}}$): a képletek különösen egyszerűek: $i = r \\cdot \\alpha_{\\text{rad}}$ és $T_{\\text{cikk}} = \\dfrac{r^2 \\cdot \\alpha_{\\text{rad}}}{2}$.`,
  },
  {
    type: 'figure',
    figure: <CirclePartsAreaFigure />,
    caption: 'Körcikk, körszelet és körgyűrű: hogyan épülnek fel a teljes kör képleteiből.',
  },
  {
    type: 'tip',
    title: 'Ne hagyd le a két sugarat a körcikk kerületénél!',
    body: `A körív hossza ($i$) **csak az ívelt rész**! Egy pizzaszelet (körcikk) **kerülete** azonban a teljes határvonal hossza, vagyis $K_{\\text{cikk}} = i + 2r$. Ugyanígy a körgyűrűt két koncentrikus kör határolja, ezért kerülete a külső ÉS a belső kör kerületének összege: $2R\\pi + 2r\\pi$.`,
  },

  // ── 7. Összetett síkidomok felbontással és kiegészítéssel ───
  { type: 'section', title: 'Összetett síkidomok felbontással és kiegészítéssel' },
  {
    type: 'rule',
    title: 'Két alapmódszer összetett síkidomokra',
    body: `1. **Felbontás (összeadás):** A síkidomot egyszerű részekre (téglalapokra, háromszögekre, trapézokra, félkörökre) daraboljuk, és összeadjuk a területeiket: $T = T_1 + T_2 + \\dots + T_k$.
2. **Kiegészítés (kivonás):** A síkidomot befoglaljuk egy egyszerű nagyobb alakzatba (pl. négyzetbe, téglalapba, körbe), és kivonjuk belőle a felesleges („kivágott”) részek területét: $T = T_{\\text{nagy}} - T_{\\text{kivágott}}$.

**Fontos szabály a kerülethez:** Bármelyik módszert is használod a területhez, a **kerületet MINDIG a végső alakzat külső (és esetleges belső lyuk) határvonalán körbehaladva** add össze – a belső elválasztó segédvonalakat SOHA ne számold bele!`,
  },
  {
    type: 'figure',
    figure: <CompositeShapeFigure />,
    caption: 'Kiegészítéses módszer: a négyzet sarkainál kivágott négy negyedkör együtt egy teljes kört alkot.',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mekkora egy $6\\text{ cm}$ oldalú szabályos háromszög területe?',
        options: ['$9\\sqrt{3}\\text{ cm}^2$', '$18\\sqrt{3}\\text{ cm}^2$', '$36\\sqrt{3}\\text{ cm}^2$', '$6\\sqrt{3}\\text{ cm}^2$'],
        correct: 0,
        feedback: '$T = \\dfrac{a^2\\sqrt{3}}{4} = \\dfrac{36\\sqrt{3}}{4} = 9\\sqrt{3}\\text{ cm}^2$.',
      },
      {
        question: 'Egy $10\\text{ cm}$ sugarú kör $90^\\circ$-os körcikkének mekkora a kerülete?',
        options: ['$5\\pi\\text{ cm}$', '$(5\\pi + 10)\\text{ cm}$', '$(5\\pi + 20)\\text{ cm}$', '$(25\\pi + 20)\\text{ cm}$'],
        correct: 2,
        feedback: 'Az ívhossz $i = 2 \\cdot 10 \\cdot \\pi \\cdot \\dfrac{90^\\circ}{360^\\circ} = 5\\pi\\text{ cm}$, a kerület pedig $K = i + 2r = (5\\pi + 20)\\text{ cm}$.',
      },
      {
        question: 'Egy körgyűrű külső sugara $R = 5\\text{ cm}$, belső sugara $r = 3\\text{ cm}$. Mekkora a területe?',
        options: ['$4\\pi\\text{ cm}^2$', '$8\\pi\\text{ cm}^2$', '$16\\pi\\text{ cm}^2$', '$34\\pi\\text{ cm}^2$'],
        correct: 2,
        feedback: '$T = \\pi(R^2 - r^2) = \\pi(25 - 9) = 16\\pi\\text{ cm}^2$. (Vigyázat: nem $\\pi(R - r)^2 = 4\\pi$!)',
      },
    ],
  },

  // ── 8. Területképletek levezetése és bizonyítása (EMELT) ────
  { type: 'section', levels: EMELT, title: 'Területképletek levezetése és bizonyítása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten a területképletek **egymásra épülő levezetése** klasszikus szóbeli és írásbeli bizonyítási téma. A kiindulópont a **téglalap területe** ($T = a \\cdot b$), amelyből átdarabolással és kiegészítéssel logikai láncban kapjuk meg az összes sokszög területképletét:`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A területképletek logikai levezetési lánca',
    body: `1. **Paralelogramma ($T = a \\cdot m_a$):** Az egyik csúcsból bocsátott magasság levág egy derékszögű háromszöget, amelyet a szemközti oldalra áttolva egy $a$ és $m_a$ oldalú téglalapot kapunk. (Ha a magasság talppontja az oldal meghosszabbítására esik, a két átlós vagy több lépéses átdarabolás, illetve egy nagy téglalapból két háromszög levágása adja ugyanezt.)
2. **Háromszög ($T = \\dfrac{a \\cdot m_a}{2}$):** A háromszöget az egyik oldala felezőpontjára tükrözve egy olyan paralelogrammát kapunk, amelynek alapja $a$, magassága $m_a$, területe pedig $2T = a \\cdot m_a$.
3. **Trigonometrikus alak ($T = \\dfrac{ab\\sin \\gamma}{2}$):** A $C$ csúcsnál hegyesszög esetén a $b$ oldalhoz tartozó $m_b$ magasság a derékszögű háromszögből $m_b = a \\sin \\gamma$. Tompaszög esetén $\\sin(180^\\circ - \\gamma) = \\sin \\gamma$, derékszög esetén $\\sin 90^\\circ = 1$, így **minden** háromszögre $T = \\dfrac{b \\cdot m_b}{2} = \\dfrac{ab\\sin \\gamma}{2}$.
4. **Trapéz ($T = \\dfrac{a + c}{2} \\cdot m$):** Az egyik átló két háromszögre bontja a trapézt, amelyek alapja $a$ és $c$, közös magasságuk $m$, így $T = \\dfrac{am}{2} + \\dfrac{cm}{2} = \\dfrac{a + c}{2} \\cdot m$.
5. **Deltoid / merőleges átlójú négyszög ($T = \\dfrac{e \\cdot f}{2}$):** Az átlókkal párhuzamos, csúcsokon átmenő egyenesek egy $e \\times f$ méretű téglalapot alkotnak, amelyet a négyszög 4 pár egybevágó derékszögű háromszögre bont; a négyszög mindegyik párból pontosan egyet tartalmaz.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp: ne feledkezz meg a tompaszögű esetről!',
    body: `Ha szóbelin a háromszög $T = \\dfrac{ab\\sin \\gamma}{2}$ képletét vagy a paralelogramma területét kell bizonyítanod, a vizsgáztató szinte biztosan rákérdez: **„Mi történik, ha $\\gamma > 90^\\circ$, vagy ha a magasság talppontja az alapon kívülre esik?”** Ilyenkor emeld ki, hogy a külső magasság hossza $m_b = a \\sin(180^\\circ - \\gamma) = a \\sin \\gamma$, tehát a képlet változtatás nélkül érvényes marad!`,
  },

  // ── 9. Hérón-képlet és a beírt körös területképlet (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Hérón-képlet és a beírt körös területképlet' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A Hérón-képlet levezetése és alkalmazása',
    body: `Kiindulva a $T = \\dfrac{1}{2}ab\\sin \\gamma$ képletből és a koszinusztételből ($\\cos \\gamma = \\dfrac{a^2 + b^2 - c^2}{2ab}$):

$$
4T^2 = a^2 b^2 \\sin^2 \\gamma = a^2 b^2 (1 - \\cos^2 \\gamma) = a^2 b^2 (1 - \\cos \\gamma)(1 + \\cos \\gamma).
$$

Behelyettesítve $\\cos \\gamma$-t, és a nevezetes szorzatot ($x^2 - y^2 = (x-y)(x+y)$) kétszer alkalmazva:

$$
16T^2 = (a + b + c)(-a + b + c)(a - b + c)(a + b - c).
$$

Mivel $a + b + c = 2s$, $-a + b + c = 2(s - a)$, $a - b + c = 2(s - b)$ és $a + b - c = 2(s - c)$, a $16$-tal való osztás után megkapjuk a **Hérón-képletet**:

$$
T = \\sqrt{s(s - a)(s - b)(s - c)}.
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Beírt körös területképlet háromszögre és érintőnégyszögre',
    body: `Minden **érintősokszög** (így minden háromszög, minden szabályos sokszög és minden érintőnégyszög) beírt körének $O$ középpontját a csúcsokkal összekötve a sokszöget olyan háromszögekre bontjuk, amelyek alapjai a sokszög oldalai, közös magasságuk pedig a beírt kör $r$ sugara (mert a sugár az érintési pontban merőleges az oldalra):

$$
T = \\frac{a_1 r}{2} + \\frac{a_2 r}{2} + \\dots + \\frac{a_n r}{2} = r \\cdot \\frac{K}{2} = r \\cdot s.
$$

**Érintőnégyszögnél** ($a + c = b + d = s$) különösen hasznos a $T = r(a + c) = r(b + d)$ alak, **érintő trapéznál** pedig a magasság pontosan a beírt kör átmérője ($m = 2r$), így $T = (a + c)r = (b + d)r$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TangentialQuadAreaFigure />,
    caption: 'Érintőnégyszög bontása négy, r magasságú háromszögre: T = r · s = r(a + c).',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy háromszög oldalai $7\\text{ cm}$, $8\\text{ cm}$ és $9\\text{ cm}$. Mennyi a félkerülete ($s$)?',
        options: ['$24\\text{ cm}$', '$12\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
        correct: 1,
        feedback: '$s = \\dfrac{7 + 8 + 9}{2} = \\dfrac{24}{2} = 12\\text{ cm}$. (A Hérón-képletben mindig $s$-sel számolj, soha ne $K$-val!)',
      },
      {
        question: 'Egy érintőnégyszög kerülete $40\\text{ cm}$, területe $60\\text{ cm}^2$. Mekkora a beírt körének sugara?',
        options: ['$1{,}5\\text{ cm}$', '$3\\text{ cm}$', '$4\\text{ cm}$', '$6\\text{ cm}$'],
        correct: 1,
        feedback: 'Félkerület $s = 40 / 2 = 20\\text{ cm}$, és $T = r \\cdot s \\Rightarrow r = \\dfrac{60}{20} = 3\\text{ cm}$.',
      },
      {
        question: 'Egy $a = 10\\text{ cm}$ és $c = 4\\text{ cm}$ alapú érintő húrtrapéz beírt körének sugara $r = 3\\text{ cm}$. Mekkora a területe?',
        options: ['$21\\text{ cm}^2$', '$42\\text{ cm}^2$', '$84\\text{ cm}^2$', '$30\\text{ cm}^2$'],
        correct: 1,
        feedback: 'Érintőnégyszögben $s = a + c = 14\\text{ cm}$, így $T = r \\cdot s = 3 \\cdot 14 = 42\\text{ cm}^2$ (vagy $m = 2r = 6$, $T = \\dfrac{10+4}{2} \\cdot 6 = 42\\text{ cm}^2$).',
      },
    ],
  },

  // ── 10. Közös magasságú és hasonló háromszögek területarányai (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Közös magasságú és hasonló háromszögek területarányai' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Közös magasságú háromszögek területaránya',
    body: `Ha két háromszögnek **egyenlő a magassága** (például egy közös csúcsuk van, a szemközti oldalaik pedig egy egyenesen fekszenek), akkor a területeik aránya megegyezik az alapjaik arányával:

$$
\\frac{T_1}{T_2} = \\frac{\\frac{1}{2} a_1 m}{\\frac{1}{2} a_2 m} = \\frac{a_1}{a_2}.
$$

Hasonlóan, ha két háromszögnek **közös egy szöge** ($\\gamma$), akkor a területeik aránya a szöget közrefogó oldalpárok szorzatának aránya:

$$
\\frac{T_1}{T_2} = \\frac{a_1 b_1}{a_2 b_2}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CommonHeightRatioFigure />,
    caption: 'Közös magasságú háromszögek területaránya az alapok aránya; a súlyvonal pontosan felezi a területet.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hasonló síkidomok kerület- és területaránya',
    body: `Ha két síkidom hasonló, és a hasonlóság aránya (azaz a megfelelő szakaszok aránya) $\\lambda > 0$, akkor:

$$
\\frac{K'}{K} = \\lambda, \\qquad \\frac{T'}{T} = \\lambda^2.
$$

**Klasszikus alkalmazás:** Ha egy háromszög oldalával párhuzamos egyenessel levágunk egy $\\lambda$ hasonlósági arányú kis háromszöget, annak területe $\\lambda^2 T$, a maradó **trapéz** területe pedig $(1 - \\lambda^2) T$. Például a középvonal ($\\lambda = \\dfrac{1}{2}$) a terület $\\dfrac{1}{4}$-ét vágja le, és $\\dfrac{3}{4}$-ét hagyja meg!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor lineáris (λ) és mikor négyzetes (λ²) a területarány?',
    body: `Mindig tedd fel a kérdést: **„Mindkét irányban (alap ÉS magasság) változott-e a méret, vagy csak az egyikben?”**
- Ha a magasság közös, és csak az alap változik: **lineáris** ($a_1 : a_2$).
- Ha a két háromszög **hasonló**, akkor az alap is és a magasság is $\\lambda$-szorosára változik: **négyzetes** ($\\lambda^2$).`,
  },

  // ── 11. Háromszögek és trapézok darabolása súlyvonallal, átlókkal (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Háromszögek és trapézok darabolása súlyvonallal, átlókkal' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Súlyvonalak és a súlypont területfelező tulajdonságai',
    body: `Egy $T$ területű $ABC$ háromszögben:
1. Bármelyik **súlyvonal** két egyenlő ($T/2$) területű háromszögre bontja a háromszöget (közös magasság, egyenlő alapok).
2. A **súlypont ($S$)** a csúcsokkal összekötve **3 egyenlő ($T/3$)** területű háromszögre bontja a háromszöget (mert az $S$-ből az oldalra bocsátott magasság a teljes magasság harmada).
3. Mindhárom súlyvonal együtt **6 egyenlő ($T/6$)** területű kis háromszögre osztja a háromszöget!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Trapéz átlói által létrehozott négy háromszög területei',
    body: `Az $a$ és $c$ alapú $ABCD$ trapéz átlói metszik egymást az $M$ pontban, és négy háromszögre bontják a trapézt: $T_1 = T_{ABM}$ (alsó), $T_2 = T_{CDM}$ (felső), $T_3 = T_{ADM}$ (bal) és $T_4 = T_{BCM}$ (jobb).

1. **A két oldalsó háromszög területe egyenlő:** $T_3 = T_4$ (mivel $T_{ABD} = T_{ABC}$ – közös $a$ alap, egyenlő $m$ magasság –, mindkettőből levonva $T_1$-et marad $T_3 = T_4$).
2. **Az alapokon nyugvó két háromszög hasonló** ($ABM \\sim CDM$, váltószögek miatt), arányuk $a : c$, ezért:
$$
\\frac{T_1}{T_2} = \\frac{a^2}{c^2}, \\qquad \\frac{AM}{MC} = \\frac{BM}{MD} = \\frac{a}{c}.
$$
3. **Mértani közép összefüggés:** Mivel $ABM$ és $BCM$ közös magasságú, $\\dfrac{T_1}{T_4} = \\dfrac{AM}{MC} = \\dfrac{T_3}{T_2}$, amiből $T_3 = T_4$ miatt:
$$
T_3 = T_4 = \\sqrt{T_1 \\cdot T_2}, \\qquad T_{\\text{trapéz}} = T_1 + T_2 + 2\\sqrt{T_1 T_2} = \\left(\\sqrt{T_1} + \\sqrt{T_2}\\right)^2.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TrapezoidDiagonalsAreaFigure />,
    caption: 'A trapéz átlói által létrehozott négy háromszög területeinek négy alapösszefüggése.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'T = (√T₁ + √T₂)² – a leggyorsabb emelt érettségi rövidítés',
    body: `Ha egy trapézban ismered az átlók által levágott két alapra illeszkedő háromszög területét (pl. $T_1 = 25$ és $T_2 = 9$), azonnal megkapod a két oldalsót: $T_3 = T_4 = \\sqrt{25 \\cdot 9} = 15$, és a teljes trapéz területét: $T = (\\sqrt{25} + \\sqrt{9})^2 = (5 + 3)^2 = 64$. Az írásbelin persze írd le a 3 soros indoklást is a teljes pontszámért!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy háromszög területe $42\\text{ cm}^2$. Mindhárom súlyvonalát berajzoljuk. Mekkora a keletkező 6 kis háromszög egyikének területe?',
        options: ['$6\\text{ cm}^2$', '$7\\text{ cm}^2$', '$14\\text{ cm}^2$', '$21\\text{ cm}^2$'],
        correct: 1,
        feedback: 'A három súlyvonal 6 egyenlő területű háromszögre bontja a háromszöget: $42 / 6 = 7\\text{ cm}^2$.',
      },
      {
        question: 'Egy háromszög $AB$ oldalán $AD : DB = 1 : 3$. Ha $T_{ABC} = 36\\text{ cm}^2$, mekkora $T_{ADC}$?',
        options: ['$9\\text{ cm}^2$', '$12\\text{ cm}^2$', '$18\\text{ cm}^2$', '$4\\text{ cm}^2$'],
        correct: 0,
        feedback: 'Közös magasság miatt $T_{ADC} : T_{DBC} = 1 : 3$, tehát $T_{ADC} = \\dfrac{1}{1 + 3} \\cdot 36 = 9\\text{ cm}^2$.',
      },
      {
        question: 'Egy háromszög egyik oldalával párhuzamos egyenes a másik két oldalt a csúcstól mérve $2 : 1$ arányban osztja. A teljes háromszög területének hányad része a levágott kis háromszög?',
        options: ['$\\dfrac{2}{3}$', '$\\dfrac{4}{9}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{9}$'],
        correct: 1,
        feedback: 'A hasonlóság aránya $\\lambda = \\dfrac{2}{2 + 1} = \\dfrac{2}{3}$, ezért a területarány $\\lambda^2 = \\dfrac{4}{9}$.',
      },
      {
        question: 'Egy trapéz átlói által létrehozott alsó és felső háromszög területe $T_1 = 16\\text{ cm}^2$ és $T_2 = 9\\text{ cm}^2$. Mekkora a teljes trapéz területe?',
        options: ['$25\\text{ cm}^2$', '$37\\text{ cm}^2$', '$49\\text{ cm}^2$', '$50\\text{ cm}^2$'],
        correct: 2,
        feedback: 'A két oldalsó háromszög területe $T_3 = T_4 = \\sqrt{16 \\cdot 9} = 12\\text{ cm}^2$, így $T = 16 + 9 + 12 + 12 = 49\\text{ cm}^2$ (vagy $(\\sqrt{16}+\\sqrt{9})^2 = 7^2 = 49$).',
      },
    ],
  },

  // ── Összefoglaló kártyák ────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Egységváltás:** Területnél a váltószám $100$ ($1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, $1\\text{ ha} = 10\\,000\\text{ m}^2$).',
      '**Háromszög:** $T = \\dfrac{a m_a}{2} = \\dfrac{ab\\sin \\gamma}{2}$; derékszögűnél $T = \\dfrac{ab}{2}$; szabályosnál $T = \\dfrac{a^2\\sqrt{3}}{4}$.',
      '**Négyszögek:** Paralelogramma $T = a m_a = ab\\sin \\alpha$; rombusz és deltoid $T = \\dfrac{ef}{2}$; trapéz $T = \\dfrac{a+c}{2}\\cdot m$.',
      '**Kör és részei:** $K = 2r\\pi$, $T = r^2\\pi$; körcikk $T = r^2\\pi \\cdot \\dfrac{\\alpha}{360^\\circ}$, $K = i + 2r$; körgyűrű $T = \\pi(R^2 - r^2)$.',
      '**Összetett síkidomok:** Területhez felbontás vagy kiegészítés; kerülethez **csak a külső (és lyuk) határvonalak** összege!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Levezetési lánc:** Téglalap $\\to$ paralelogramma $\\to$ háromszög $\\to$ trapéz / deltoid; tompaszögű esetet szóbelin is említsd!',
      '**Hérón és beírt kör:** $T = \\sqrt{s(s-a)(s-b)(s-c)}$ és $T = r \\cdot s$ (minden érintősokszögre, érintőnégyszögnél $T = r(a+c)$).',
      '**Területarányok:** Közös magasságnál lineáris ($T_1 : T_2 = a_1 : a_2$), hasonló alakzatoknál négyzetes ($T_1 : T_2 = \\lambda^2$).',
      '**Súlyvonalak:** 1 súlyvonal $\\to$ $T/2$; súlypont a csúcsokhoz $\\to$ $T/3$; mindhárom súlyvonal $\\to$ $6 \\times (T/6)$.',
      '**Trapéz átlói:** $T_3 = T_4 = \\sqrt{T_1 T_2}$, $T_1 : T_2 = a^2 : c^2$, teljes terület $T = (\\sqrt{T_1} + \\sqrt{T_2})^2$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most próbáld ki a képleteket élesben! A **Kidolgozott feladatok** fülön 11 lépésenként megoldott példát, 5 tipikus érettségi hibát és 4 teljes, pontozott érettségi feladatot találsz.',
  },
];
