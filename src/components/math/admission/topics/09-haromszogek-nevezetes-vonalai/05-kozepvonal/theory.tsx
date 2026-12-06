import type { LessonBlock } from '../../../types';
import {
  MedialTriangleFourPartsFigure,
  MidsegmentContrastAndProofFigure,
  MidsegmentRightTriangleFigure,
  MidsegmentTheoremFigure,
} from './figures';

/**
 * 9.5 Középvonal – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák!
 */
export const kozepvonalTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A háromszög csúcsból induló nevezetes vonalai (magasság, szögfelező, súlyvonal) után nézzünk egy olyan szakaszt, amely **nem csúcsból indul**, hanem **két oldal felezőpontját** köti össze! Ez a **középvonal**. A 8. osztályos felvételin és a középiskolai geometriában is azért nagyon hasznos, mert azonnal **párhuzamosságot**, **feleakkora hosszt**, **egyenlő szögű csúcsokat** és **négy egybevágó kis háromszöget** ad.`,
  },

  // ── 1. A középvonal fogalma és a középvonal-tétel ───────────
  { type: 'section', title: 'A középvonal fogalma és a középvonal-tétel' },
  {
    type: 'definition',
    term: 'A háromszög középvonala',
    body: `A háromszög **középvonala** az a szakasz, amely a háromszög **két oldalának felezőpontját** köti össze. Mivel egy háromszögnek három oldala van, három különböző középvonala rajzolható be ($k_a, k_b, k_c$).`,
  },
  {
    type: 'figure',
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="k = c/2"
        baseLabel="c"
        title="A háromszög egyik középvonala (FaFb ∥ AB)"
      />
    ),
    caption: 'Az Fa a BC, az Fb az AC oldal felezőpontja. Az FaFb szakasz a c = AB oldalhoz tartozó középvonal.',
  },
  {
    type: 'rule',
    title: 'A középvonal-tétel',
    body: `A háromszög bármely középvonala:
1. **párhuzamos** a harmadik (érintetlenül maradt) oldallal: $F_aF_b \\parallel AB$;
2. **hossza pontosan a fele** a vele párhuzamos harmadik oldal hosszának:
$$k_c = \\frac{c}{2}, \\qquad \\text{vagyis} \\qquad c = 2 \\cdot k_c.$$

Hasonlóan a másik két oldalra is: $k_a = \\frac{a}{2}$ (és $k_a \\parallel a$), valamint $k_b = \\frac{b}{2}$ (és $k_b \\parallel b$).`,
  },
  {
    type: 'figure',
    figure: <MidsegmentContrastAndProofFigure mode="proof" />,
    caption: 'Miért igaz? Ha az FbFa szakaszt megduplázzuk az Fa ponton túlra (D-be), az ABDFb négyszög két szemközti csúcsnál 180°-os forgatással paralelogrammát ad: FbD ∥ AB és FbD = AB = c.',
  },
  {
    type: 'mistake',
    title: 'A középvonal és a súlyvonal összekeverése',
    wrong: `„A középvonal a csúcstól a szemközti oldal felezőpontjáig tart.”`,
    why: `A csúcsot a szemközti oldal felezőpontjával összekötő szakasz a **súlyvonal**! A középvonal egyik végpontja sem csúcs: **két oldal felezőpontja** között húzódik.`,
    right: `Mindig figyeld a végpontokat: **csúcs – felezőpont** = súlyvonal; **felezőpont – felezőpont** = középvonal!`,
  },
  {
    type: 'figure',
    figure: <MidsegmentContrastAndProofFigure mode="contrast" />,
    caption: 'Két gyakran összekevert szakasz: a középvonal oldalfelezőktől oldalfelezőkig tart, a súlyvonal csúcstól oldalfelezőig.',
  },

  // ── 2. A középvonal-háromszög, kerület és négy egybevágó rész ──
  { type: 'section', title: 'A középvonal-háromszög, kerület és négy egybevágó rész' },
  {
    type: 'text',
    body: `Ha a háromszög mindhárom oldalfelező pontját ($F_a, F_b, F_c$) összekötjük, megkapjuk mind a **három középvonalat**, amelyek egy belső háromszöget — a **középvonal-háromszöget** ($F_aF_bF_c$) — zárják közre.`,
  },
  {
    type: 'figure',
    figure: (
      <MedialTriangleFourPartsFigure
        sideLabels={{ a: 'a', b: 'b', c: 'c' }}
        midLabels={{ ka: 'a/2', kb: 'b/2', kc: 'c/2' }}
        highlightParallelogram
      />
    ),
    caption: 'A három középvonal négy egybevágó kis háromszögre bontja az ABC háromszöget, két szomszédos kis háromszög pedig egy-egy paralelogrammát (pl. AFcFaFb) alkot.',
  },
  {
    type: 'rule',
    title: 'A három középvonal három legfontosabb következménye',
    body: `1. **Négy egybevágó háromszög:** A három középvonal az eredeti $ABC$ háromszöget **4 darab egymással egybevágó** kis háromszögre bontja (mindegyiknek az oldalai $\\frac{a}{2}$, $\\frac{b}{2}$ és $\\frac{c}{2}$).
2. **Területi arány ($1 : 4$):** Mivel a négy kis háromszög egybevágó, mindegyiknek a területe az eredeti háromszög területének **negyede** ($\\frac{1}{4}$-e):
$$T_{\\text{kis}} = \\frac{T_{ABC}}{4}.$$
*(A két „csúcsnál maradó” és a középső kis háromszög együtt sem teszi ki az egészet — mind a négy pontosan egyforma nagyságú!)*
3. **Kerületek aránya ($1 : 2$):** A középvonal-háromszög kerülete az eredeti háromszög kerületének pontosan a **fele**:
$$K_{\\text{közép}} = \\frac{a}{2} + \\frac{b}{2} + \\frac{c}{2} = \\frac{a + b + c}{2} = \\frac{K}{2}.$$
4. **Paralelogrammák a belsejében:** Két tetszőleges szomszédos kis háromszög (például $\\triangle AF_cF_b$ és $\\triangle F_cF_aF_b$) együtt egy **paralelogrammát** ($AF_cF_aF_b$) alkot, amelynek területe a teljes háromszög **fele** ($\\frac{2}{4} = \\frac{1}{2}$).`,
  },
  {
    type: 'tip',
    title: 'Gyors kerületszámítás az oldalak nélkül is',
    body: `Ha egy feladatban csak az eredeti háromszög **kerülete** adott (pl. $K = 34\\text{ cm}$), az egyes oldalak hossza nélkül is azonnal tudod a középvonal-háromszög kerületét: $K_{\\text{közép}} = \\frac{34}{2} = 17\\text{ cm}$! Fordítva is igaz: ha a középvonal-háromszög kerülete $13\\text{ cm}$, akkor az eredeti kerület $2 \\cdot 13 = 26\\text{ cm}$.`,
  },

  // ── 3. Párhuzamos szögkapcsolatok és derékszögű háromszög középvonala ──
  { type: 'section', title: 'Párhuzamos szögkapcsolatok és derékszögű háromszög középvonala' },
  {
    type: 'text',
    body: `A középvonal-tétel első fele — **a párhuzamosság ($F_aF_b \\parallel AB$)** — ugyanolyan fontos, mint a felező hosszszabály! Párhuzamos egyeneseket szelővel elmetszve ugyanis **egyenlő egyállású szögek** és **váltószögek** jelennek meg.`,
  },
  {
    type: 'figure',
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="FaFb"
        baseLabel="AB"
        angleAtA="α"
        angleAtFb="α"
        angleAtB="β"
        angleAtFa="β"
        title="Egyállású szögek a középvonalnál (FaFb ∥ AB)"
        footer="Mivel FaFb ∥ AB, az egyállású szögek egyenlők: ∢CFbFa = α és ∢CFaFb = β."
      />
    ),
    caption: 'A csúcsnál levágott kis háromszög szögei pontosan megegyeznek az eredeti háromszög megfelelő szögeivel.',
  },
  {
    type: 'rule',
    title: 'Mit jelent a középvonal derékszögű háromszögben?',
    body: `Ha egy derékszögű háromszögben ($\\sphericalangle C = 90^\\circ$) behúzzuk a valamelyik **befogóval** párhuzamos középvonalat (például az $AC$ és az $AB$ átfogó felezőpontját összekötő $F_bF_c$ középvonalat):
- $F_bF_c \\parallel BC$ és $F_bF_c = \\frac{BC}{2}$;
- mivel $BC \\perp AC$, a vele párhuzamos középvonal is **merőleges** az $AC$ befogóra ($F_bF_c \\perp AC$, vagyis $\\sphericalangle AF_bF_c = \\sphericalangle CF_bF_c = 90^\\circ$);
- így az $AF_bF_c$ kis háromszög is **derékszögű**, és az átfogó $F_c$ felezőpontja pontosan merőlegesen vetül az $AC$ befogó $F_b$ felezőpontjára!`,
  },
  {
    type: 'figure',
    figure: (
      <MidsegmentRightTriangleFigure
        legA="a"
        legB="b"
        midLabel="a/2"
        title="Derékszögű háromszög középvonala (FbFc ∥ BC)"
        footer="Mivel BC ⊥ AC és FbFc ∥ BC, az Fb pontnál is derékszög keletkezik!"
      />
    ),
    caption: 'Derékszögű háromszögben a befogóval párhuzamos középvonal merőleges a másik befogóra (magyar negyedkörív + pont jelöléssel).',
  },
  {
    type: 'text',
    body: `Foglaljuk össze egy áttekintő táblázatban a **középvonal** és a korábban tanult **súlyvonal** közötti különbségeket:

| Tulajdonság | Középvonal ($k_c$) | Súlyvonal ($s_c$) |
|---|---|---|
| **Végpontjai** | Két oldal felezőpontja ($F_a$ és $F_b$) | Csúcs és szemközti oldal felezőpontja ($C$ és $F_c$) |
| **Helyzete a harmadik oldalhoz képest** | Párhuzamos a $c$ oldallal ($k_c \\parallel c$) | Metszi a $c$ oldalt annak $F_c$ felezőpontjában |
| **Hossz- vagy osztási szabály** | $k_c = \\frac{c}{2}$ | A súlypont $2 : 1$ arányban osztja ($CS : SF_c = 2 : 1$) |
| **Mindhárom behúzása után** | $4$ egybevágó kis háromszög (mind $\\frac{1}{4}$ rész) | $6$ egyenlő területű kis háromszög (mind $\\frac{1}{6}$ rész) |`,
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Definíció:** a középvonal a háromszög két oldalának felezőpontját összekötő szakasz.`,
      `**Középvonal-tétel:** a középvonal párhuzamos a harmadik oldallal ($k_c \\parallel c$), és hossza annak a fele ($k_c = \\frac{c}{2}$).`,
      `**Három középvonal és kerület:** a 3 középvonal $4$ egybevágó háromszögre osztja a háromszöget (mindegyik az eredeti $\\frac{1}{4}$ része); a középvonal-háromszög kerülete $\\frac{K}{2}$.`,
      `**Párhuzamosság és derékszög:** a $k \\parallel c$ miatt az egyállású szögek egyenlők, derékszögű háromszögben pedig a befogóval párhuzamos középvonal merőleges a másik befogóra.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszög oldalai $7\\text{ cm}$, $9\\text{ cm}$ és $12\\text{ cm}$. Mekkora a leghosszabb oldalhoz tartozó középvonal hossza?`,
        options: ['$3{,}5\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$'],
        correct: 2,
        feedback: `A leghosszabb oldal $12\\text{ cm}$, a vele párhuzamos középvonal ennek a fele: $\\frac{12}{2} = \\mathbf{6\\text{ cm}}$.`,
      },
      {
        question: `Egy háromszög három középvonala által bezárt középső háromszög kerülete $14\\text{ cm}$. Mennyi az eredeti háromszög kerülete?`,
        options: ['$7\\text{ cm}$', '$28\\text{ cm}$', '$56\\text{ cm}$'],
        correct: 1,
        feedback: `A középvonal-háromszög kerülete az eredeti fele, ezért az eredeti kerület a kétszerese: $2 \\cdot 14 = \\mathbf{28\\text{ cm}}$.`,
      },
      {
        question: `Hányad része az egyik középvonal által levágott csúcs melletti kis háromszög területe az eredeti háromszög területének?`,
        options: ['$\\frac{1}{2}$-e', '$\\frac{1}{3}$-a', '$\\frac{1}{4}$-e'],
        correct: 2,
        feedback: `A három középvonal $4$ egybevágó kis háromszögre osztja az eredetit, így mindegyik (a csúcsoknál lévő három is és a középső is) pontosan az eredeti $\\mathbf{\\frac{1}{4}}$ része.`,
      },
      {
        question: `Az $ABC$ háromszögben $\\sphericalangle A = 52^\\circ$ és $\\sphericalangle B = 68^\\circ$. Az $F_aF_b$ középvonal párhuzamos az $AB$ oldallal ($F_a \\in BC$, $F_b \\in AC$). Mekkora a $\\sphericalangle CF_bF_a$ szög?`,
        options: ['$52^\\circ$', '$60^\\circ$', '$68^\\circ$'],
        correct: 0,
        feedback: `Mivel $F_aF_b \\parallel AB$, az $\\sphericalangle CF_bF_a$ és a $\\sphericalangle CAB$ egyállású szögek, ezért $\\sphericalangle CF_bF_a = 52^\\circ$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a hossz-, kerület-, területarány- és szögszámításos középvonalas mintapéldákat!`,
  },
];
