import type { ExamType, LessonBlock } from '../../../types';
import {
  CentroidTrisectionFigure,
  MedianAreaHalvingFigure,
  MedianDefinitionFigure,
  MedianVsAltitudeFigure,
  RightTriangleMedianFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Súlyvonal ($s_a, s_b, s_c$):** a háromszög egyik csúcsát a szemközti oldal **felezőpontjával** összekötő szakasz ($AF_c = F_cB = \\frac{c}{2}$).`,
  `**Súlypont ($S$):** a három súlyvonal közös metszéspontja, amely **minden háromszögben** a háromszög **belsejében** helyezkedik el.`,
  `**$2 : 1$ harmadolási arány:** a súlypont minden súlyvonalat a csúcstól számítva **$2 : 1$** arányban oszt fel ($CS = \\frac{2}{3} s_c$, $SF_c = \\frac{1}{3} s_c$, tehát $CS = 2 \\cdot SF_c$).`,
  `**Területarányok:** egy súlyvonal **két egyenlő területű** ($\\frac{1}{2}$–$\\frac{1}{2}$) részre, a három súlyvonal együtt pedig **hat egyenlő területű** ($\\frac{1}{6}$–$\\frac{1}{6}$) kis háromszögre osztja az eredeti háromszöget.`,
];

/**
 * 9.4 Súlyvonal, súlypont – ELMÉLET (Tananyag fül, 8. osztály).
 */
export const sulyvonalTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha egy egyenletes vastagságú, háromszög alakú kartonlapot szeretnél egyetlen ceruzahegyen egyensúlyban tartani, pontosan a háromszög **súlypontjában** kell alátámasztanod! A 8. osztályos felvételin a **súlyvonal** definíciója mellett a súlypont híres **$2 : 1$-es harmadolási szabályát** és a súlyvonalak **területfelező–hatodoló** tulajdonságát kérdezik leggyakrabban.`,
  },

  // ── 1. A háromszög súlyvonala ────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A háromszög súlyvonala',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Súlyvonal',
    body: `A háromszög **súlyvonala** az a szakasz, amely a háromszög egyik csúcsát összeköti a szemközti oldal **felezőpontjával**.
- Minden háromszögnek **$3$** súlyvonala van, mindegyik teljes egészében a háromszög belsejében halad.
- Jelölés: az $a, b, c$ oldalak felezőpontjai $F_a, F_b, F_c$, a hozzájuk tartozó súlyvonalak pedig $s_a = AF_a$, $s_b = BF_b$, $s_c = CF_c$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianDefinitionFigure />,
    caption: 'A CFc súlyvonal a C csúcsot köti össze az AB oldal Fc felezőpontjával, így AFc = FcB.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianVsAltitudeFigure />,
    caption: 'Fontos különbség: általános háromszögben a súlyvonal (CFc) felezi az oldalt, a magasságvonal (CTc) viszont merőleges rá.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a súlyvonalat a magasságvonallal vagy a szögfelezővel',
    wrong: `„A súlyvonal mindig merőleges a szemközti oldalra, és felezi a csúcsnál lévő szöget.”`,
    why: `Általános háromszögben a csúcsot a szemközti oldal felezőpontjával összekötő szakasz **nem merőleges** az oldalra, és **nem felezi** a belső szöget!`,
    right: `A súlyvonal definíciója kizárólag a szemközti **oldal felezése** ($AF_c = F_cB$). Csak egyenlő szárú (alaphoz tartozó) vagy szabályos háromszögben esik egybe a magassággal és a szögfelezővel.`,
  },

  // ── 2. A súlypont és a 2 : 1 harmadolási arány ───────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A súlypont és a 2 : 1 harmadolási arány',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A súlypont tulajdonságai',
    body: `Bármely háromszög három súlyvonala **egyetlen pontban**, a háromszög **súlypontjában ($S$)** metszi egymást:
1. **Mindig belül van:** hegyes-, derék- és tompaszögű háromszögben is a háromszög belsejében található!
2. **Harmadolási szabály ($2 : 1$ arány):** a súlypont minden súlyvonalat a **csúcstól számítva $2 : 1$ arányban** oszt két részre:
$$CS : SF_c = 2 : 1 \\qquad \\text{vagyis} \\qquad CS = 2 \\cdot SF_c.$$
Ebből következik, hogy:
$$CS = \\frac{2}{3} s_c \\qquad \\text{és} \\qquad SF_c = \\frac{1}{3} s_c.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CentroidTrisectionFigure />,
    caption: 'A súlyponttól a csúcsig kétszer akkora a szakasz (CS), mint a súlyponttól az oldalfelezőig (SFc).',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Három gyors kérdéstípus a 2 : 1 arányhoz',
    body: `| Mit adnak meg? | Hogyan számolsz? | Példa ($s_c = 12\\text{ cm}$) |
|---|---|---|
| A teljes $s_c$ súlyvonalat | Oszd el $3$-mal ($SF_c$), majd szorozd $2$-vel ($CS$) | $SF_c = 4\\text{ cm}$, $CS = 8\\text{ cm}$ |
| A rövidebb $SF_c$ részt | Szorozd meg $2$-vel ($CS$), vagy $3$-mal ($s_c$) | $SF_c = 4\\text{ cm} \\Rightarrow CS = 8\\text{ cm}, s_c = 12\\text{ cm}$ |
| A hosszabb $CS$ részt | Felezd meg ($SF_c$), és add össze ($s_c = 1{,}5 \\cdot CS$) | $CS = 8\\text{ cm} \\Rightarrow SF_c = 4\\text{ cm}, s_c = 12\\text{ cm}$ |`,
  },

  // ── 3. Területfelezés és területarányok ───────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Területfelezés és területarányok',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért felezi, illetve hatodolja a területet a súlyvonal?',
    body: `- **Egy súlyvonal ($1 : 1$ felezés):** a $CF_c$ súlyvonal két olyan kis háromszögre ($AF_cC$ és $F_cBC$) osztja az $ABC$ háromszöget, amelyeknek **alapja egyenlő** ($AF_c = F_cB$), és a $C$ csúcshoz tartozó $m_c$ **magasságuk is közös**. Ezért területük egyenlő: mindkettő az eredeti terület **$\\frac{1}{2}$ része**!
- **Mindhárom súlyvonal ($6$ egyenlő rész):** a három súlyvonal együtt **hat darab egyenlő területű** kis háromszögre bontja a háromszöget. Mindegyik kis háromszög területe az eredeti terület **$\\frac{1}{6}$ része**.
- **Súlyponttal határolt részek:** két-két szomszédos hatodrész együtt ($\\triangle ABS$, $\\triangle BCS$, $\\triangle CAS$) az eredeti háromszög területének **$\\frac{1}{3}$ része**!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianAreaHalvingFigure mode="half" />,
    caption: 'Az AFcC és FcBC háromszögek alapja egyenlő és magasságuk (mc) közös, ezért területük T/2 – T/2.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <MedianAreaHalvingFigure mode="sixths" />,
    caption: 'Mindhárom súlyvonallal behúzva 6 egyenlő területű (T/6) kis háromszög keletkezik az S súlypont körül.',
  },

  // ── 4. Derékszögű háromszög átfogóhoz tartozó súlyvonala ─────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Derékszögű háromszög átfogóhoz tartozó súlyvonala',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az átfogóhoz tartozó súlyvonal az átfogó fele',
    body: `Derékszögű háromszögben a derékszögű csúcsból az átfogó $F_c$ felezőpontjába húzott súlyvonal hossza **pontosan az átfogó fele**:
$$s_c = CF_c = AF_c = F_cB = \\frac{c}{2}.$$
Emiatt a súlyvonal **két egyenlő szárú háromszögre** ($AF_cC$ és $BF_cC$) bontja a derékszögű háromszöget, ami szögszámítási feladatokban rendkívül hasznos!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <RightTriangleMedianFigure
        hypotenuseLabel="c"
        medianLabel="sc = c/2"
        showMedianTicks
      />
    ),
    caption: 'Derékszögű háromszögben CFc = AFc = FcB, így az AFcC és BFcC háromszögek egyenlő szárúak.',
  },

  // ── Összefoglaló kártya ───────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszög $s_c$ súlyvonala $18\\text{ cm}$ hosszú, súlypontja $S$. Milyen hosszú a $CS$ (csúcstól a súlypontig tartó) szakasz?`,
        levels: NYOLCADIK,
        options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 2,
        feedback: `A súlypont $2 : 1$ arányban oszt a csúcstól, így $CS = \\frac{2}{3} \\cdot 18 = \\mathbf{12\\text{ cm}}$ (a másik rész pedig $6\\text{ cm}$).`,
      },
      {
        question: `Egy $ABC$ háromszögben mindhárom súlyvonalat behúzzuk, metszéspontjuk az $S$ súlypont. Az $ABC$ háromszög területének **hányadrésze** egyetlen kis hatod-háromszög (pl. $\\triangle ASF_c$) területe?`,
        levels: NYOLCADIK,
        options: ['$\\frac{1}{6}$ része', '$\\frac{1}{3}$ része', '$\\frac{1}{2}$ része'],
        correct: 0,
        feedback: `A három súlyvonal $6$ egyenlő területű kis háromszögre bontja az eredeti háromszöget, ezért egy rész területe az eredeti terület **$\\frac{1}{6}$ része**.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $14\\text{ cm}$. Mekkora az átfogóhoz tartozó súlyvonala?`,
        levels: NYOLCADIK,
        options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: `Derékszögű háromszögben az átfogóhoz tartozó súlyvonal az átfogó fele: $\\frac{14}{2} = \\mathbf{7\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a 2 : 1 harmadolással, területarányokkal és derékszögű háromszög súlyvonalával kapcsolatos mintapéldákat!`,
  },
];
