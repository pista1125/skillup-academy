import type { LessonBlock } from '../../../types';
import {
  IsoscelesHeightFigure,
  PythagorasBasicFigure,
  PythagorasSquaresVisualFigure,
  RectangleDiagonalFigure,
  RhombusDiagonalsFigure,
} from './figures';

/**
 * 7.7 Pitagorasz-tétel – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const pitagoraszTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A **Pitagorasz-tétel** a geometria egyik leghíresebb és leggyakrabban használt tétele, amely a 8. osztályos központi felvételin is rendszeresen előfordul — önálló derékszögű háromszögben, téglalap és rombusz átlójánál, egyenlő szárú háromszögben vagy szöveges távolságfeladatban. Segítségével két ismert oldalhosszból ki tudod számítani a harmadikat, illetve el tudod dönteni egy háromszögről az oldalai alapján, hogy derékszögű-e.`,
  },

  // ── 1. A Pitagorasz-tétel és a derékszögű háromszög oldalai ──
  { type: 'section', title: 'A Pitagorasz-tétel és a derékszögű háromszög oldalai' },
  {
    type: 'definition',
    term: 'Befogók és átfogó',
    body: `A **derékszögű háromszögnek** egy derékszöge ($90^\\circ$) és két hegyesszöge van. Oldalainak külön neve van:
- **Befogók ($a$ és $b$):** a derékszöget közrefogó két rövidebb oldal.
- **Átfogó ($c$):** a derékszöggel **szemben** fekvő oldal — ez mindig a háromszög **leghosszabb** oldala.`,
  },
  {
    type: 'figure',
    figure: <PythagorasBasicFigure />,
    caption: 'A derékszöggel szemben lévő c oldal az átfogó, a derékszöget bezáró a és b oldalak a befogók.',
  },
  {
    type: 'rule',
    title: 'A Pitagorasz-tétel és az oldalak kiszámítása',
    body: `**Pitagorasz-tétel:** Minden derékszögű háromszögben a két befogó hosszának négyzetösszege egyenlő az átfogó hosszának négyzetével:
$$a^2 + b^2 = c^2$$

Ebből az egy összefüggésből bármelyik hiányzó oldal kiszámítható:
1. **Ha az átfogót ($c$) keressük** (két befogó ismert):
   $$c = \\sqrt{a^2 + b^2}$$
2. **Ha az egyik befogót ($a$ vagy $b$) keressük** (az átfogó és a másik befogó ismert):
   $$a = \\sqrt{c^2 - b^2} \\qquad \\text{vagy} \\qquad b = \\sqrt{c^2 - a^2}$$`,
  },
  {
    type: 'figure',
    figure: <PythagorasSquaresVisualFigure />,
    caption: 'A 3, 4 és 5 egység oldalú derékszögű háromszög oldalaira rajzolt rácsnégyzetekben pontosan 9, 16 és 25 kis négyzetecske található: 9 + 16 = 25, azaz 3² + 4² = 5².',
  },
  {
    type: 'text',
    body: `**Gyakori pitagoraszi számhármasok (érdemes fejből felismerni őket!):**
Ha egy derékszögű háromszög mindhárom oldala egész szám, akkor **pitagoraszi számhármasról** beszélünk. Ha egy ilyen hármas minden tagját megszorozzuk ugyanazzal a pozitív számmal ($k$), újra pitagoraszi számhármast kapunk!

| Alap számhármas | Többszörösei ($\\cdot 2$, $\\cdot 3$, $\\dots$) | Ellenőrzés ($a^2 + b^2 = c^2$) |
|---|---|---|
| **$3; 4; 5$** | $6; 8; 10$, $\\ 9; 12; 15$, $\\ 12; 16; 20$ | $3^2 + 4^2 = 9 + 16 = 25 = 5^2$ |
| **$5; 12; 13$** | $10; 24; 26$, $\\ 15; 36; 39$ | $5^2 + 12^2 = 25 + 144 = 169 = 13^2$ |
| **$8; 15; 17$** | $16; 30; 34$ | $8^2 + 15^2 = 64 + 225 = 289 = 17^2$ |
| **$7; 24; 25$** | $14; 48; 50$ | $7^2 + 24^2 = 49 + 576 = 625 = 25^2$ |`,
  },
  {
    type: 'mistake',
    title: 'Befogó keresésénél összeadás kivonás helyett',
    wrong: `„A derékszögű háromszög átfogója $10\\text{ cm}$, egyik befogója $6\\text{ cm}$, tehát a másik befogó $\\sqrt{10^2 + 6^2} = \\sqrt{136}\\text{ cm}$.”`,
    why: `A $10\\text{ cm}$ az **átfogó** ($c$), tehát a leghosszabb oldal! Nem lehet a másik befogó hosszabb az átfogónál.`,
    right: `Mindig ellenőrizd, hogy az ismert oldalak közül melyik a **befogó** és melyik az **átfogó**: $b = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = \\mathbf{8\\text{ cm}}$.`,
  },

  // ── 2. A Pitagorasz-tétel megfordítása ───────────────────
  { type: 'section', title: 'A Pitagorasz-tétel megfordítása' },
  {
    type: 'rule',
    title: 'Derékszögű-e a háromszög az oldalhosszak alapján?',
    body: `A Pitagorasz-tétel megfordítása is igaz! Ha egy háromszög három oldalának hossza $a$, $b$ és $c$ (ahol **$c$ a leghosszabb oldal**):
- Ha **$a^2 + b^2 = c^2$**, akkor a háromszög **derékszögű**, és a derékszög a $c$ oldallal **szemben** van.
- Ha **$a^2 + b^2 \\neq c^2$**, akkor a háromszög **nem derékszögű**.

*(Például a $9\\text{ cm}$, $12\\text{ cm}$, $15\\text{ cm}$ oldalakból szerkeszthető háromszög derékszögű, mert $9^2 + 12^2 = 81 + 144 = 225 = 15^2$. Ezzel szemben az $5\\text{ cm}$, $6\\text{ cm}$, $8\\text{ cm}$ oldalú háromszög nem derékszögű, mert $5^2 + 6^2 = 61 \\neq 64 = 8^2$.)*`,
  },
  {
    type: 'tip',
    title: 'Mindig rendezd sorba a három oldalt!',
    body: `Ha a feladat összekevert sorrendben adja meg a három oldalt (például $17\\text{ cm}$, $8\\text{ cm}$, $15\\text{ cm}$), **első lépésként keresd meg a legnagyobb számot** ($17$): csak ez lehet az átfogó! A két kisebb szám négyzetének összegét ($8^2 + 15^2 = 64 + 225 = 289$) hasonlítsd össze a legnagyobb négyzetével ($17^2 = 289$).`,
  },

  // ── 3. Alkalmazás téglalapban és rombuszban ────────────────
  { type: 'section', title: 'Alkalmazás téglalapban és rombuszban' },
  {
    type: 'rule',
    title: 'Téglalap és négyzet átlója',
    body: `A téglalap minden belső szöge derékszög, ezért egy átlója ($d$) két egyforma derékszögű háromszögre vágja, amelyek befogói a téglalap két szomszédos oldala ($a$ és $b$), átfogója pedig az átló ($d$):
$$d = \\sqrt{a^2 + b^2}$$

**Különleges eset — négyzet ($b = a$):**
$$d = \\sqrt{a^2 + a^2} = \\sqrt{2a^2} = a\\sqrt{2}$$
Ha például egy négyzet oldala $5\\text{ cm}$, akkor az átlója $5\\sqrt{2}\\text{ cm}$.`,
  },
  {
    type: 'figure',
    figure: <RectangleDiagonalFigure />,
    caption: 'A téglalap a és b oldalai derékszöget zárnak be, ezért a d átló a kiemelt derékszögű háromszög átfogója.',
  },
  {
    type: 'rule',
    title: 'Rombusz átlói és oldalhossza',
    body: `A **rombusz** minden oldala egyenlő ($a$), és az átlói ($e$ és $f$) **merőlegesen felezik egymást**. Emiatt a két átló négy egyforma derékszögű háromszögre bontja a rombuszt:
- A derékszögű háromszög két **befogója** a két **félátló**: $\\frac{e}{2}$ és $\\frac{f}{2}$.
- A derékszögű háromszög **átfogója** maga a rombusz **$a$ oldala**.

A Pitagorasz-tétel ezekre a részekre:
$$\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2$$`,
  },
  {
    type: 'figure',
    figure: <RhombusDiagonalsFigure />,
    caption: 'A rombusz átlói derékszögben metszik egymást az M pontban: a kiemelt CMD háromszög befogói e/2 és f/2, átfogója a rombusz a oldala.',
  },
  {
    type: 'mistake',
    title: 'A rombusznál a teljes átlókkal számolnak a félátlók helyett',
    wrong: `„Egy rombusz átlói $12\\text{ cm}$ és $16\\text{ cm}$, ezért az oldala $a = \\sqrt{12^2 + 16^2} = 20\\text{ cm}$.”`,
    why: `A derékszögű háromszöget a rombusz oldala nem a teljes átlókkal, hanem az átlók **felével** alkotja, mert az átlók felezik egymást!`,
    right: `Előbb felezd el az átlókat: $\\frac{12}{2} = 6\\text{ cm}$ és $\\frac{16}{2} = 8\\text{ cm}$. Ezután $a = \\sqrt{6^2 + 8^2} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
  },

  // ── 4. Alkalmazás egyenlő szárú háromszögben és egyenlő szárú trapézban ──
  { type: 'section', title: 'Alkalmazás egyenlő szárú háromszögben és egyenlő szárú trapézban' },
  {
    type: 'rule',
    title: 'Egyenlő szárú háromszög és szabályos háromszög',
    body: `Ha egy **egyenlő szárú háromszögben** a két egyenlő szár ($b$) közötti csúcsból merőleges szakaszt (magasságszakaszt, $m$) húzunk az $a$ alapra, akkor ez a szakasz **felezi az alapot**, és két egyforma derékszögű háromszögre bontja az alakzatot:
- A derékszögű háromszög egyik befogója a magasságszakasz ($m$),
- a másik befogója az alap fele ($\\frac{a}{2}$),
- az átfogója pedig a szár ($b$):
$$m^2 + \\left(\\frac{a}{2}\\right)^2 = b^2$$

**Szabályos háromszögben ($b = a$):**
$$m = \\sqrt{a^2 - \\left(\\frac{a}{2}\\right)^2} = \\sqrt{\\frac{3}{4}a^2} = \\frac{a\\sqrt{3}}{2}$$
Ugyanebből látszik, hogy egy **$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os** derékszögű háromszögben (amely a szabályos háromszög pontosan a fele) a $30^\\circ$-kal szemközti befogó az átfogó fele ($\\frac{a}{2}$), a $60^\\circ$-kal szemközti befogó pedig $\\frac{a\\sqrt{3}}{2}$.`,
  },
  {
    type: 'figure',
    figure: <IsoscelesHeightFigure variant="triangle" />,
    caption: 'Az egyenlő szárú háromszögben a C csúcsból az alapra bocsátott CT merőleges szakasz felezi az AB alapot, így m, a/2 és b derékszögű háromszöget alkot.',
  },
  {
    type: 'rule',
    title: 'Egyenlő szárú trapéz bontása',
    body: `Egy **egyenlő szárú trapézban** az alapok hossza $a$ és $c$ ($a > c$), a két szár egyenlő hosszúságú ($b$). Ha a rövidebb alap két végpontjából merőleges szakaszokat húzunk a hosszabb alapra, középen egy $c$ szélességű téglalapot, két oldalt pedig két egyforma derékszögű háromszöget kapunk:
- a függőleges befogó a trapéz magasságszakasza ($m$),
- a vízszintes befogó hossza a hosszabb alapon maradó két egyenlő darab egyike: **$\\frac{a - c}{2}$**,
- az átfogó a trapéz szára ($b$):
$$m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2$$`,
  },
  {
    type: 'figure',
    figure: <IsoscelesHeightFigure variant="trapezoid" />,
    caption: 'Az egyenlő szárú trapéz két szélén levágott derékszögű háromszög befogói m és (a − c) / 2, átfogója pedig a b szár.',
  },
  {
    type: 'tip',
    title: 'Szöveges távolságfeladatoknál először rajzolj vázlatot!',
    body: `A falnak támasztott létra, a szélben eltört fa vagy az átlós irányú rövidebb út mind ugyanarra a sémára épül:
1. Keresd meg a szövegben a **függőleges és vízszintes** irányt (fal és talaj, két merőleges utca) — ide kerül a **derékszög**!
2. A ferde szakasz (létra, letört ág, egyenes légvonal) lesz az **átfogó**.
3. Írd be a megadott számokat a vázlatra, és csak ezután alkalmazd az $a^2 + b^2 = c^2$ összefüggést.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Pitagorasz-tétel:** derékszögű háromszögben a két befogó négyzetének összege egyenlő az átfogó négyzetével: **$a^2 + b^2 = c^2$**.`,
      `**Oldalak számítása:** átfogó $c = \\sqrt{a^2 + b^2}$; befogó $a = \\sqrt{c^2 - b^2}$ (a legnagyobb oldalból vonjuk ki a másik befogó négyzetét!).`,
      `**Tétel megfordítása:** ha egy háromszögben a két rövidebb oldal négyzetének összege egyenlő a leghosszabb oldal négyzetével ($a^2 + b^2 = c^2$), akkor a háromszög **derékszögű**.`,
      `**Téglalap és négyzet átlója:** $d = \\sqrt{a^2 + b^2}$; négyzetnél $d = a\\sqrt{2}$.`,
      `**Rombusz:** az átlók merőlegesen felezik egymást, így $\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2$.`,
      `**Egyenlő szárú háromszög és trapéz:** az alapra bocsátott merőleges magasságszakasz ($m$) derékszögű háromszögekre bont: háromszögnél $m^2 + \\left(\\frac{a}{2}\\right)^2 = b^2$, trapéznál $m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2$.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy derékszögű háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$. Hány centiméter az átfogója?`,
        options: ['$10\\text{ cm}$', '$14\\text{ cm}$', '$100\\text{ cm}$'],
        correct: 0,
        feedback: `Az átfogó: $c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $13\\text{ cm}$, egyik befogója $5\\text{ cm}$. Mennyi a másik befogó?`,
        options: ['$8\\text{ cm}$', '$12\\text{ cm}$', '$\\sqrt{194}\\text{ cm}$'],
        correct: 1,
        feedback: `Mivel a $13\\text{ cm}$ az átfogó, kivonunk: $b = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = \\mathbf{12\\text{ cm}}$.`,
      },
      {
        question: `Az alábbi oldalhármasok közül melyikből lehet **derékszögű** háromszöget szerkeszteni?`,
        options: ['$4\\text{ cm},\\ 5\\text{ cm},\\ 6\\text{ cm}$', '$8\\text{ cm},\\ 15\\text{ cm},\\ 17\\text{ cm}$', '$5\\text{ cm},\\ 10\\text{ cm},\\ 12\\text{ cm}$'],
        correct: 1,
        feedback: `Ellenőrizzük: $8^2 + 15^2 = 64 + 225 = 289 = 17^2$, tehát a **$8, 15, 17$** oldalú háromszög derékszögű!`,
      },
      {
        question: `Egy rombusz két átlója $10\\text{ cm}$ és $24\\text{ cm}$. Hány centiméter a rombusz oldala?`,
        options: ['$26\\text{ cm}$', '$13\\text{ cm}$', '$17\\text{ cm}$'],
        correct: 1,
        feedback: `A félátlók $5\\text{ cm}$ és $12\\text{ cm}$, így a rombusz oldala $a = \\sqrt{5^2 + 12^2} = \\sqrt{169} = \\mathbf{13\\text{ cm}}$.`,
      },
      {
        question: `Egy egyenlő szárú háromszög alapja $12\\text{ cm}$, szára $10\\text{ cm}$. Mekkora az alaphoz tartozó magasságszakasza?`,
        options: ['$8\\text{ cm}$', '$6\\text{ cm}$', '$\\sqrt{244}\\text{ cm}$'],
        correct: 0,
        feedback: `Az alap fele $\\frac{12}{2} = 6\\text{ cm}$, a szár az átfogó ($10\\text{ cm}$): $m = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\mathbf{8\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: befogó és átfogó számítása, derékszögűség eldöntése, téglalap, rombusz, egyenlő szárú háromszög és trapéz, létrás szöveges feladatok és pontozott vizsgafeladatok.`,
  },
];
