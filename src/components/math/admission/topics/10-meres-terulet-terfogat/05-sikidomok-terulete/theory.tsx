import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositePolygonAreaFigure,
  KiteRhombusDiagonalsFigure,
  ParallelogramCutFigure,
  TrapezoidAreaFigure,
  TriangleAreaFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Háromszög:** $T = \\dfrac{a \\cdot m_a}{2} = \\dfrac{b \\cdot m_b}{2} = \\dfrac{c \\cdot m_c}{2}$; derékszögű háromszögben a két befogóval $T = \\dfrac{a \\cdot b}{2}$.`,
  `**Paralelogramma:** $T = a \\cdot m_a = b \\cdot m_b$. Vigyázat: a területhez mindig a választott oldalra **merőleges** magasság kell, nem a ferde oldal!`,
  `**Trapéz:** $T = \\dfrac{a + c}{2} \\cdot m = k \\cdot m$, ahol $a$ és $c$ a két **párhuzamos** alap, $m$ a távolságuk, $k = \\dfrac{a + c}{2}$ pedig a középvonal.`,
  `**Rombusz és deltoid:** mivel átlóik merőlegesek ($e \\perp f$), területük $T = \\dfrac{e \\cdot f}{2}$. A rombusznál emellett a paralelogramma-képlet is igaz: $T = a \\cdot m_a$.`,
  `**Visszaszámítás és összetett síkidomok:** adott területből a hiányzó magasság vagy alap egyenlettel visszaszámolható; összetett sokszögeknél bonts háromszögekre, téglalapokra, trapézokra vagy egészíts ki befoglaló téglalappá.`,
];

/**
 * 10.5 Háromszög, paralelogramma, trapéz, deltoid területe – ELMÉLET (csak 8. osztályosoknak: '9-osztaly').
 */
export const sikidomokTeruleteTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Minden nevezetes sokszög területképlete visszavezethető a **téglalap területére** ($T = a \\cdot b$)! A 8. osztályos felvételin nemcsak a képletek pontos használatát, hanem azok **átdarabolással és kétszerezéssel történő levezetését**, a **hiányzó alap vagy magasság visszaszámítását**, valamint több síkidomból összerakott **összetett idomok területét** is kérhetik.`,
  },

  // ── 1. Háromszög ──────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A háromszög területe és levezetése',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Háromszög területe kétszerezéssel',
    body: `Ha egy háromszög mellé fordítva odaillesztünk egy vele **egybevágó** másolatot, egy paralelogrammát kapunk, amelynek az alapja $a$, a hozzá tartozó magassága $m_a$. Ennek területe $a \\cdot m_a$, így egyetlen háromszög területe pontosan a **fele**:
$$T = \\frac{a \\cdot m_a}{2} = \\frac{b \\cdot m_b}{2} = \\frac{c \\cdot m_c}{2}.$$
- **Derékszögű háromszögben** a két befogó ($a, b$) merőleges egymásra, így az egyik az alap, a másik a magasság: $T = \\dfrac{a \\cdot b}{2}$.
- **Tompaszögű háromszögben** két magasság a háromszögön **kívülre** (az oldal meghosszabbítására) esik, de a képletbe akkor is csak az **eredeti alapszakasz** hosszát írjuk be!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleAreaFigure variant="doubled" />,
    caption: 'Két egybevágó háromszög egy paralelogrammát ad, így egy háromszög területe T = (a · ma) / 2.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleAreaFigure variant="right" baseLabel="a" heightLabel="b" />,
    caption: 'Derékszögű háromszög területe a két befogó által alkotott téglalap területének fele.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleAreaFigure variant="obtuse" baseLabel="a" heightLabel="m" heightSub="a" />,
    caption: 'Külső magasságnál is csak a háromszög valódi a oldalát szorozzuk a rá merőleges ma-val.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Nem az összetartozó alapot és magasságot szorozza össze',
    wrong: `„Egy háromszög oldalai $10\\text{ cm}$ és $8\\text{ cm}$, a $10\\text{ cm}$-es oldalhoz tartozó magasság $6\\text{ cm}$, akkor a $8\\text{ cm}$-es oldalt szorzom $6$-tal!”`,
    why: `A képletben mindig **egymásra merőleges** oldal és magasság párnak kell szerepelnie!`,
    right: `Mindig ellenőrizd, melyik oldalra bocsátottuk a $90^\\circ$-os magasságot: az $a$ oldalhoz kizárólag az $m_a$ tartozik ($T = \\frac{10 \\cdot 6}{2} = 30\\text{ cm}^2$).`,
  },

  // ── 2. Paralelogramma ─────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A paralelogramma területe átdarabolással',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Paralelogramma átalakítása téglalappá',
    body: `Ha a paralelogramma egyik sarkánál levágjuk a magasságvonal mentén keletkező derékszögű háromszöget, és áttoljuk a szemközti oldalhoz, egy pontosan ugyanakkora területű **téglalapot** kapunk, amelynek oldalai $a$ és $m_a$:
$$T = a \\cdot m_a = b \\cdot m_b.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ParallelogramCutFigure mode="derivation" />,
    caption: 'A bal oldalon levágott derékszögű háromszög pontosan beillik a jobb oldalra, így a terület T = a · ma.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Kétféle magasság a paralelogrammában',
    body: `Mivel a paralelogrammának két különböző oldalhossza van ($a$ és $b$), ugyanúgy igaz rá az $a \\cdot m_a = b \\cdot m_b$ összefüggés, mint a háromszögekre! Ha ismered mindkét oldalt és az egyik magasságot, a másik magasság azonnal kijön a terület egyenlőségéből.`,
  },

  // ── 3. Trapéz ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A trapéz területe és a középvonal',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Trapéz területképlete kétféleképpen',
    body: `Illesszünk egy $a$ és $c$ párhuzamos alapú, $m$ magasságú trapéz mellé fejjel lefelé egy vele egybevágó másolatot! Egy $(a + c)$ alapú és $m$ magasságú paralelogrammát kapunk, amelynek területe $(a + c) \\cdot m$. Így egyetlen trapéz területe:
$$T = \\frac{a + c}{2} \\cdot m.$$
A trapéz két szárának felezőpontját összekötő szakasz a **középvonal** ($k$), amely párhuzamos az alapokkal, és hossza pontosan a két alap számtani közepe ($k = \\frac{a+c}{2}$). Ezért a terület középvonallal:
$$T = k \\cdot m.$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TrapezoidAreaFigure mode="doubled" />,
    caption: 'Két egybevágó trapéz egy (a + c) alapú paralelogrammát alkot.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TrapezoidAreaFigure mode="midline" />,
    caption: 'A k középvonal hossza az a és c alapok átlaga, ezért T = k · m.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A két szár hosszát helyettesíti be az alapok helyére',
    wrong: `„Egy trapéz négy oldala $10\\text{ cm}$, $5\\text{ cm}$, $6\\text{ cm}$ és $5\\text{ cm}$, magassága $4\\text{ cm}$, akkor az alapok a két szomszédos oldal…”`,
    why: `A trapéz képletében ($\\frac{a+c}{2}\\cdot m$) az $a$ és $c$ kötelezően a **két párhuzamos oldal** (alap)!`,
    right: `Először mindig azonosítsd a **párhuzamos** alappárt ($a$ és $c$), és csak azokat átlagold!`,
  },

  // ── 4. Rombusz, deltoid és összetett síkidomok ────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A rombusz, a deltoid és az összetett síkidomok területe',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Merőleges átlójú négyszögek és összefoglaló táblázat',
    body: `A **deltoid** és a **rombusz** átlói **merőlegesek** egymásra ($e \\perp f$). Ha a csúcsokon át párhuzamosokat húzunk az átlókkal, egy $e \\times f$ oldalú befoglaló téglalapot kapunk, amely pontosan a kétszerese a négyszög területének:
$$T = \\frac{e \\cdot f}{2}.$$
*(Megjegyzés: ez a képlet minden olyan négyszögre igaz, amelynek az átlói merőlegesek egymásra — például a négyzetre is! A rombusz egyben paralelogramma is, így $T = a \\cdot m_a$ is használható.)*

| Síkidom | Területképlet | Fontos feltétel |
|---|---|---|
| **Háromszög** | $T = \\dfrac{a \\cdot m_a}{2}$ | $m_a \\perp a$ |
| **Paralelogramma** | $T = a \\cdot m_a$ | $m_a \\perp a$ |
| **Trapéz** | $T = \\dfrac{a + c}{2} \\cdot m = k \\cdot m$ | $a \\parallel c$ és $m \\perp a$ |
| **Rombusz** | $T = \\dfrac{e \\cdot f}{2} = a \\cdot m_a$ | $e \\perp f$ |
| **Deltoid** | $T = \\dfrac{e \\cdot f}{2}$ | $e \\perp f$ |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <KiteRhombusDiagonalsFigure variant="kite-box" />,
    caption: 'A deltoid (és a rombusz) pontosan feleakkora területű, mint az átlói által meghatározott téglalap.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CompositePolygonAreaFigure mode="house" wLabel="10 cm" hRectLabel="6 cm" hTriLabel="4 cm" />,
    caption: 'Összetett síkidomnál válaszd szét a már ismert alakzatokra (itt téglalap + háromszög).',
  },

  // ── Összefoglaló ──────────────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszög alapja $14\\text{ cm}$, a hozzá tartozó magassága $6\\text{ cm}$. Mennyi a területe?`,
        levels: NYOLCADIK,
        options: ['$20\\text{ cm}^2$', '$42\\text{ cm}^2$', '$84\\text{ cm}^2$'],
        correct: 1,
        feedback: `$T = \\frac{14 \\cdot 6}{2} = \\mathbf{42\\text{ cm}^2}$.`,
      },
      {
        question: `Egy paralelogramma oldalai $12\\text{ cm}$ és $8\\text{ cm}$. A $12\\text{ cm}$-es oldalhoz tartozó magasság $5\\text{ cm}$. Mennyi a paralelogramma területe?`,
        levels: NYOLCADIK,
        options: ['$40\\text{ cm}^2$', '$60\\text{ cm}^2$', '$96\\text{ cm}^2$'],
        correct: 1,
        feedback: `A $12\\text{ cm}$-es oldalhoz tartozó magasság $5\\text{ cm}$, így $T = 12 \\cdot 5 = \\mathbf{60\\text{ cm}^2}$.`,
      },
      {
        question: `Egy trapéz párhuzamos alapjai $11\\text{ cm}$ és $7\\text{ cm}$, magassága $6\\text{ cm}$. Mennyi a trapéz középvonala és területe?`,
        levels: NYOLCADIK,
        options: [
          '$k = 9\\text{ cm}$, $T = 54\\text{ cm}^2$',
          '$k = 9\\text{ cm}$, $T = 108\\text{ cm}^2$',
          '$k = 18\\text{ cm}$, $T = 54\\text{ cm}^2$',
        ],
        correct: 0,
        feedback: `Középvonal: $k = \\frac{11 + 7}{2} = \\mathbf{9\\text{ cm}}$; terület: $T = k \\cdot m = 9 \\cdot 6 = \\mathbf{54\\text{ cm}^2}$.`,
      },
      {
        question: `Egy deltoid területe $48\\text{ cm}^2$, egyik átlója $12\\text{ cm}$. Mekkora a másik átlója?`,
        levels: NYOLCADIK,
        options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
        correct: 2,
        feedback: `$\\frac{12 \\cdot f}{2} = 48 \\implies 6f = 48 \\implies f = \\mathbf{8\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a hiányzó magasság kiszámítására, a trapézra, a rombuszra és az összetett síkidomokra épülő felvételi mintapéldákat!`,
  },
];
