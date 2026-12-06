import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositeLShapeFigure,
  CompositeTUShapeFigure,
  EqualPerimeterRectanglesFigure,
  GridAreaPerimeterFigure,
  PackedRectanglesFigure,
  ProportionalSidesRectFigure,
  RectangleSquareBasicFigure,
  StaircasePerimeterFigure,
  TilingAndFencingFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const HATODIK_NYOLCADIK: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 10.4 Kerület és terület: téglalap, négyzet, összetett alakzatok – KIDOLGOZOTT FELADATOK.
 */
export const keruletTeruletExamples: LessonBlock[] = [
  // ── 4. osztály: fókusz ────────────────────────────────────────────────────
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin nagyon gyakori a **négyzetrácsos alakzat** kerületének és területének meghatározása, a **téglalap vagy négyzet hiányzó oldalának** kiszámítása a kerületből, valamint két-három **összetolt négyzet** kerületének kitalálása.`,
    typicalTasks: [
      'Számold meg a négyzetrácson lévő alakzat területét és kerületét!',
      'Egy négyzet vagy téglalap kerületéből határozd meg az oldalát!',
      'Hány egység lesz a kerület, ha több egyforma négyzetet összeragasztunk?',
    ],
  },
  // ── 6. osztály: fókusz ────────────────────────────────────────────────────
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a **hiányzó vagy arányos oldal kiszámítása** területből és kerületből, az **L-, T- és U-alakú összetett síkidomok** területe darabolással vagy kiegészítéssel, az **egyenlő kerületű téglalapok** összehasonlítása, illetve a **kert körüli ösvény és burkolólapozás** jelenik meg leggyakrabban.`,
    typicalTasks: [
      'Add meg a téglalap kerületét, ha adott a területe és az egyik oldala (vagy az oldalak aránya)!',
      'Számítsd ki az L-, T- vagy U-alakú síkidom kerületét és területét!',
      'Mekkora a kert körüli sétány területe, és hány járólap kell a burkolásához?',
    ],
  },
  // ── 8. osztály: fókusz ────────────────────────────────────────────────────
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a **lépcsős vagy U-bemélyedéses sokszögek** kerülete és területe, az **arányos oldalakból** való visszaszámítás, a **százalékos vagy arányos oldalváltozás** hatása a területre, az **egyenlő kerületű téglalapok legnagyobb területe**, valamint az **egybevágó téglalapokból összerakott nagy téglalap/négyzet** típusú feladatok a legfontosabbak.`,
    typicalTasks: [
      'Számítsd ki egy többszörösen kivágott, lépcsős vagy U-alakú alakzat kerületét és területét!',
      'Hány százalékkal változik a téglalap területe, ha az oldalait különböző mértékben módosítjuk?',
      'Egybevágó téglalapokból kirakott nagy négyzet vagy téglalap oldalainak meghatározása!',
    ],
  },

  // ══════════════════════════════════════════════════════════
  // 1. ALAPFELADATOK (difficulty: 1) — 4 példa
  // ══════════════════════════════════════════════════════════
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'L-alakzat kerülete és területe négyzetrácson',
    difficulty: 1,
    basedOn: 'Kerület és terület a négyzetrácson',
    levels: NEGYEDIK,
    problem: `Az alábbi ábra négyzetrácsán egy rácsnégyzet oldala $1\\text{ cm}$.
a) Hány négyzetcentiméter az L alakú alakzat területe (hány kis négyzetből áll)?
b) Hány centiméter az alakzat kerülete?`,
    figure: (
      <GridAreaPerimeterFigure
        variant="quiz-grid-l"
        title="L alakú síkidom a négyzetrácson"
        footer="Egy kis négyzet oldala 1 cm."
      />
    ),
    steps: [
      {
        text: `**a) Terület:** számoljuk meg a kék kis négyzeteket soronként felülről lefelé:
- $1.$ sor: $2$ négyzet,
- $2.$ sor: $2$ négyzet,
- $3.$ sor: $4$ négyzet,
- $4.$ sor: $4$ négyzet.
Összesen $2 + 2 + 4 + 4 = \\mathbf{12}$ kis négyzet, tehát a terület **$12\\text{ cm}^2$**.`,
      },
      {
        text: `**b) Kerület:** haladjunk körbe a külső szegélyen a bal felső sarokból az óramutató járása szerint:
- felül jobbra: $2\\text{ cm}$,
- lefelé a belső lépcsőig: $2\\text{ cm}$,
- jobbra: $2\\text{ cm}$,
- lefelé a jobb szélen: $2\\text{ cm}$,
- alul balra: $4\\text{ cm}$,
- felfelé a bal szélen: $4\\text{ cm}$.
Összesen: $2 + 2 + 2 + 2 + 4 + 4 = \\mathbf{16\\text{ cm}}$.`,
      },
    ],
    answer: `a) Terület: **$12\\text{ cm}^2$**; b) kerület: **$16\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Négyzet oldala és területe adott kerületből',
    difficulty: 1,
    basedOn: 'A téglalap és a négyzet kerülete és területe',
    levels: NEGYEDIK,
    problem: `Egy négyzet alakú díszpárna köré pontosan $36\\text{ cm}$ hosszú szalagot varrunk a szélére.
a) Hány centiméter hosszú a díszpárna egy oldala?
b) Hány $1\\text{ cm}$ oldalú kis négyzet férne el a díszpárna egyik oldalán?`,
    figure: (
      <RectangleSquareBasicFigure
        mode="square-only"
        squareLabel="a = ?"
        areaLabel="K = 36 cm"
        title="Négyzet oldala a kerületből"
      />
    ),
    steps: [
      {
        text: `**a) A négyzet oldala:** a négyzetnek $4$ egyenlő oldala van, ezért osszuk el a kerületet $4$-gyel:
$$a = 36 : 4 = \\mathbf{9\\text{ cm}}.$$`,
      },
      {
        text: `**b) Egységnégyzetek száma (terület):** egy $9\\text{ cm} \\times 9\\text{ cm}$-es négyzetben $9$ sorban van egyenként $9$ kis négyzet:
$$9 \\cdot 9 = \\mathbf{81\\text{ kis négyzet}} \\quad (81\\text{ cm}^2).$$`,
      },
    ],
    answer: `a) Egy oldal **$9\\text{ cm}$**; b) **$81$** kis négyzet fér el rajta.`,
  },
  {
    type: 'example',
    title: 'Hiányzó oldal kiszámítása területből',
    difficulty: 1,
    basedOn: 'A téglalap és a négyzet képletei, hiányzó oldal',
    levels: HATODIK_NYOLCADIK,
    problem: `Egy téglalap területe $72\\text{ cm}^2$, az egyik oldala pedig $8\\text{ cm}$.
a) Mekkora a téglalap másik oldala?
b) Mennyi a téglalap kerülete?`,
    figure: (
      <RectangleSquareBasicFigure
        mode="rect-only"
        widthLabel="8 cm"
        heightLabel="b = ?"
        areaLabel="T = 72 cm²"
        title="Hiányzó oldal kiszámítása a területből"
      />
    ),
    steps: [
      {
        text: `**a)** A téglalap területe $T = a \\cdot b$, így a hiányzó oldalt osztással kapjuk:
$$b = \\frac{72}{8} = \\mathbf{9\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Most már mindkét oldalt ismerjük ($8\\text{ cm}$ és $9\\text{ cm}$), így a kerület:
$$K = 2 \\cdot (8 + 9) = 2 \\cdot 17 = \\mathbf{34\\text{ cm}}.$$`,
      },
    ],
    answer: `a) A másik oldal **$9\\text{ cm}$**; b) a kerület **$34\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Lépcsős sokszög kerülete kivetítéssel',
    difficulty: 1,
    basedOn: 'Összetett derékszögű sokszögek területe és kerülete',
    levels: NYOLCADIK,
    problem: `Egy $12\\text{ cm} \\times 8\\text{ cm}$-es téglalap jobb felső sarkából egy háromlépcsős cikkcakkal kivágtunk egy darabot úgy, hogy minden lépcsőfok derékszögű (lásd az ábrát). Mennyi a megmaradt lépcsős alakzat kerülete?`,
    figure: (
      <StaircasePerimeterFigure
        mode="staircase"
        widthLabel="12 cm"
        heightLabel="8 cm"
        title="Mennyi a lépcsős alakzat kerülete?"
      />
    ),
    steps: [
      {
        text: `Figyeljük meg a jobb felső lépcsős szegély vízszintes és függőleges szakaszait:
- A vízszintes lépcsőfokok együtt éppen a felső $12\\text{ cm}$-es él jobb oldali hiányzó részét pótolják.
- A függőleges lépcsőfokok együtt pedig pontosan a jobb oldali $8\\text{ cm}$-es él hiányzó részét adják ki.`,
      },
      {
        text: `Ezért a lépcsős alakzat kerülete **pontosan megegyezik** a teljes $12\\text{ cm} \\times 8\\text{ cm}$-es befoglaló téglalap kerületével:
$$K = 2 \\cdot (12 + 8) = 2 \\cdot 20 = \\mathbf{40\\text{ cm}}.$$`,
      },
    ],
    answer: `A lépcsős alakzat kerülete **$40\\text{ cm}$** (nem függ az egyes lépcsőfokok méretétől!).`,
  },

  // ══════════════════════════════════════════════════════════
  // 2. KÖZEPES FELADATOK (difficulty: 2) — 5 példa
  // ══════════════════════════════════════════════════════════
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Téglalap hiányzó oldala és területe a kerületből',
    difficulty: 2,
    basedOn: 'A téglalap és a négyzet kerülete és területe',
    levels: NEGYEDIK,
    problem: `Egy téglalap alakú füzetlap kerülete $34\\text{ cm}$, a rövidebbik oldala $7\\text{ cm}$.
a) Hány centiméter a hosszabbik oldala?
b) Hány $1\\text{ cm}$-es kis négyzet fér el pontosan ezen a füzetlapon?`,
    steps: [
      {
        text: `**a)** A téglalap kerülete két hosszabb és két rövidebb oldal összege. Felezzük el a kerületet, hogy megkapjuk egy hosszú és egy rövid oldal összegét:
$$34 : 2 = 17\\text{ cm}.$$
Ebből vonjuk ki a rövidebbik oldalt:
$$17 - 7 = \\mathbf{10\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Egy $10\\text{ cm}$ hosszú és $7\\text{ cm}$ széles téglalapban $7$ sorban van egyenként $10$ kis négyzet:
$$10 \\cdot 7 = \\mathbf{70\\text{ négyzet}}.$$`,
      },
    ],
    answer: `a) A hosszabbik oldal **$10\\text{ cm}$**; b) **$70$** darab $1\\text{ cm}$-es kis négyzet fér el rajta.`,
  },
  {
    type: 'example',
    title: 'Összetett L-alakú alakzat kerülete és területe',
    difficulty: 2,
    basedOn: 'Összerakott téglalapok, kivágás és kiegészítés',
    levels: HATODIK_NYOLCADIK,
    problem: `Az alábbi L alakú sokszög minden szöge derékszög. Adott szakaszai: felül $4\\text{ cm}$, bal oldalon $8\\text{ cm}$, alul $10\\text{ cm}$, jobb oldalon $3\\text{ cm}$.
Számítsd ki az alakzat kerületét és területét!`,
    figure: (
      <CompositeLShapeFigure
        mode="l-quiz"
        topW="4 cm"
        leftH="8 cm"
        bottomW="10 cm"
        rightH="3 cm"
        title="L alakú alakzat kerülete és területe"
      />
    ),
    steps: [
      {
        text: `**1. A két hiányzó szakasz kiszámítása:**
- A belső vízszintes szakasz: $10 - 4 = 6\\text{ cm}$.
- A belső függőleges szakasz: $8 - 3 = 5\\text{ cm}$.`,
      },
      {
        text: `**2. Kerület:** akár körben összeadjuk ($4 + 5 + 6 + 3 + 10 + 8 = 36\\text{ cm}$), akár észrevesszük, hogy egy L-alakzat kerülete ugyanannyi, mint a befoglaló $10\\text{ cm} \\times 8\\text{ cm}$-es téglalapé:
$$K = 2 \\cdot (10 + 8) = \\mathbf{36\\text{ cm}}.$$`,
      },
      {
        text: `**3. Terület (kiegészítéssel):** a $10\\text{ cm} \\times 8\\text{ cm}$-es nagy téglalapból kivágjuk a jobb felső $6\\text{ cm} \\times 5\\text{ cm}$-es részt:
$$T = 10 \\cdot 8 - 6 \\cdot 5 = 80 - 30 = \\mathbf{50\\text{ cm}^2}.$$`,
      },
    ],
    answer: `Kerülete **$36\\text{ cm}$**, területe **$50\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Arányos oldalú téglalap területe a kerületből',
    difficulty: 2,
    basedOn: 'Fordított feladatok és arányos oldalak',
    levels: HATODIK_NYOLCADIK,
    problem: `Egy téglalap hosszabbik oldala pontosan háromszorosa a rövidebbiknek, kerülete pedig $64\\text{ cm}$.
a) Mekkorák a téglalap oldalai?
b) Hány négyzetcentiméter a téglalap területe?`,
    figure: (
      <ProportionalSidesRectFigure
        ratio={3}
        unitLabel="x"
        title="Arányos oldalú téglalap: a = 3x, b = x, K = 64 cm"
      />
    ),
    steps: [
      {
        text: `**a) Oldalak meghatározása:** jelölje $x$ a rövidebbik oldalt, ekkor a hosszabbik oldal $3x$. A kerület:
$$K = 2 \\cdot (3x + x) = 8x = 64\\text{ cm} \\implies x = 64 : 8 = \\mathbf{8\\text{ cm}}.$$
A hosszabbik oldal tehát $3 \\cdot 8 = \\mathbf{24\\text{ cm}}$.`,
      },
      {
        text: `**b) Terület:**
$$T = 24 \\cdot 8 = \\mathbf{192\\text{ cm}^2}.$$
(Ellenőrzés: $3$ darab $8 \\times 8$-as négyzet, vagyis $3 \\cdot 64 = 192\\text{ cm}^2$.)`,
      },
    ],
    answer: `a) Az oldalak **$24\\text{ cm}$** és **$8\\text{ cm}$**; b) a terület **$192\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Legnagyobb területű karám adott kerítéshosszból',
    difficulty: 2,
    basedOn: 'Egyenlő kerületű téglalapok területe',
    levels: HATODIK_NYOLCADIK,
    problem: `Egy gazdának $36\\text{ m}$ kerítésdrótja van, amellyel egy téglalap alakú, egész méter oldalú karámot szeretne körbekeríteni.
a) Mekkora a **legnagyobb** területű karám, amelyet ebből a drótból keríthet?
b) Mennyivel nagyobb ez a terület annál a karámnál, amelyiknek egyik oldala $4\\text{ m}$?`,
    figure: (
      <EqualPerimeterRectanglesFigure
        title="Adott kerületnél a négyzet területe a legnagyobb"
      />
    ),
    steps: [
      {
        text: `**a) Maximális terület:** a félkerület $a + b = 36 : 2 = 18\\text{ m}$. Adott kerület mellett a **négyzet** adja a legnagyobb területet, vagyis $a = b = 18 : 2 = 9\\text{ m}$:
$$T_{\\max} = 9 \\cdot 9 = \\mathbf{81\\text{ m}^2}.$$`,
      },
      {
        text: `**b) Összehasonlítás:** ha az egyik oldal $4\\text{ m}$, a másik oldal $18 - 4 = 14\\text{ m}$, így ennek területe:
$$T_2 = 14 \\cdot 4 = 56\\text{ m}^2.$$
A különbség: $81 - 56 = \\mathbf{25\\text{ m}^2}$.`,
      },
    ],
    answer: `a) A legnagyobb terület **$81\\text{ m}^2$** ($9\\text{ m} \\times 9\\text{ m}$); b) **$25\\text{ m}^2$-rel** nagyobb.`,
  },
  {
    type: 'example',
    title: 'Százalékos oldalváltozás hatása a téglalap területére',
    difficulty: 2,
    basedOn: 'A kerület és a terület változása az oldalak változásakor',
    levels: NYOLCADIK,
    problem: `Egy téglalap hosszabbik oldalát $25\\%$-kal megnöveljük, a rövidebbik oldalát pedig $20\\%$-kal csökkentjük. Hogyan és hány százalékkal változik meg a téglalap területe?`,
    steps: [
      {
        text: `Legyenek az eredeti oldalak $a$ és $b$, így az eredeti terület $T = a \\cdot b$.`,
      },
      {
        text: `A $+25\\%$-os növelés szorzója $1 + 0{,}25 = 1{,}25$, a $-20\\%$-os csökkentés szorzója $1 - 0{,}20 = 0{,}8$. Az új terület:
$$T' = (1{,}25 \\cdot a) \\cdot (0{,}8 \\cdot b) = (1{,}25 \\cdot 0{,}8) \\cdot a \\cdot b = 1{,}00 \\cdot T.$$`,
      },
      {
        text: `Mivel $1{,}25 \\cdot 0{,}8 = \\frac{5}{4} \\cdot \\frac{4}{5} = 1$, a szorzat pontosan $1$, vagyis a terület **nem változik** ($0\\%$ a változás)!`,
      },
    ],
    answer: `A téglalap területe **változatlan marad** ($0\\%$-os változás).`,
  },

  // ══════════════════════════════════════════════════════════
  // 3. HALADÓ FELADATOK (difficulty: 3) — 5 példa
  // ══════════════════════════════════════════════════════════
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Három összeragasztott négyzet kerülete',
    difficulty: 3,
    basedOn: 'Egyszerű összetett alakzatok a rácson',
    levels: NEGYEDIK,
    problem: `Három egyforma, egyenként $20\\text{ cm}$ kerületű négyzetet egymás mellé teszünk egy sorba úgy, hogy szomszédos oldalaik pontosan összeérnek, és egy hosszú téglalapot alkotnak.
Mennyi a kapott hosszú téglalap kerülete és területe?`,
    steps: [
      {
        text: `**1. Egy kis négyzet oldala:** mivel a négyzet kerülete $20\\text{ cm}$, egy oldala:
$$20 : 4 = 5\\text{ cm}.$$`,
      },
      {
        text: `**2. A nagy téglalap méretei:** ha $3$ darab $5\\text{ cm}$-es négyzetet egymás mellé teszünk egy sorba, akkor a nagy téglalap hossza $3 \\cdot 5 = 15\\text{ cm}$, a szélessége $5\\text{ cm}$.`,
      },
      {
        text: `**3. Kerület és terület:**
- $K = 2 \\cdot (15 + 5) = 2 \\cdot 20 = \\mathbf{40\\text{ cm}}$. (Ellenőrzés: a $3$ négyzet külön-külön $3 \\cdot 20 = 60\\text{ cm}$, és $2$ helyen érintkeznek, tehát $4$ darab $5\\text{ cm}$-es oldal került belülre: $60 - 4 \\cdot 5 = 40\\text{ cm}$.)
- $T = 3 \\cdot (5 \\cdot 5) = 3 \\cdot 25 = \\mathbf{75\\text{ cm}^2}$.`,
      },
    ],
    answer: `A nagy téglalap kerülete **$40\\text{ cm}$**, területe **$75\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Kert körüli sétány területe és járólapozása',
    difficulty: 3,
    basedOn: 'Keret, sétány és összeragasztott alakzatok',
    levels: HATODIK_NYOLCADIK,
    problem: `Egy $8\\text{ m}$ hosszú és $5\\text{ m}$ széles füves téglalap alakú virágágyást körben minden oldalán $1\\text{ m}$ széles járdával veszünk körül.
a) Hány négyzetméter a járda területe?
b) Hány darab $50\\text{ cm} \\times 50\\text{ cm}$-es négyzet alakú járólappal lehet kirakni ezt a járdát?`,
    figure: (
      <CompositeLShapeFigure
        mode="garden-path"
        topW="8 m"
        rightH="5 m"
        bottomW="10 m"
        leftH="7 m"
        title="Virágágyás és az 1 m széles járda"
      />
    ),
    steps: [
      {
        text: `**a) A külső téglalap méretei:** az $1\\text{ m}$ széles járda mindkét végen $1\\text{ m}$-rel növeli a hosszt és a szélességet is:
- külső hossz: $8 + 2 \\cdot 1 = 10\\text{ m}$,
- külső szélesség: $5 + 2 \\cdot 1 = 7\\text{ m}$.
A járda területe a külső és a belső téglalap területének különbsége:
$$T_{\\text{járda}} = 10 \\cdot 7 - 8 \\cdot 5 = 70 - 40 = \\mathbf{30\\text{ m}^2}.$$`,
      },
      {
        text: `**b) Járólapok száma:** váltsunk méterbe vagy négyzetcentiméterbe! Egy $50\\text{ cm} = 0{,}5\\text{ m}$ oldalú négyzet alakú járólap területe $0{,}5 \\cdot 0{,}5 = 0{,}25\\text{ m}^2$, vagyis $1\\text{ m}^2$-re pontosan $4$ darab járólap jut.
Így $30\\text{ m}^2$-re:
$$30 \\cdot 4 = \\mathbf{120\\text{ darab}}$$
járólap szükséges.`,
      },
    ],
    answer: `a) A járda területe **$30\\text{ m}^2$**; b) **$120$** darab járólap kell hozzá.`,
  },
  {
    type: 'example',
    title: 'U-alakú udvar kerülete, területe és kerítése kapuval',
    difficulty: 3,
    basedOn: 'Hétköznapi alkalmazások, tipikus csapdák és ellenőrzés',
    levels: HATODIK_NYOLCADIK,
    problem: `Egy U alakú udvar befoglaló mérete $12\\text{ m} \\times 8\\text{ m}$, a felső oldal közepén pedig egy $6\\text{ m}$ széles és $5\\text{ m}$ mély téglalap alakú beugró öböl található.
a) Hány négyzetméter az udvar területe?
b) Hány méter kerítés szükséges az udvar teljes körbekerítéséhez, ha az alsó oldalon egy $3\\text{ m}$ széles kaput hagyunk ki?`,
    figure: (
      <CompositeTUShapeFigure
        mode="u-shape"
        title="U alakú udvar méretei (12 m × 8 m, 6 m × 5 m beugró)"
        footer="Figyeld meg a két 5 m-es belső oldalfalat!"
      />
    ),
    steps: [
      {
        text: `**a) Terület kiegészítéssel:** a $12\\text{ m} \\times 8\\text{ m}$-es befoglaló téglalapból kivonjuk a $6\\text{ m} \\times 5\\text{ m}$-es öblöt:
$$T = 12 \\cdot 8 - 6 \\cdot 5 = 96 - 30 = \\mathbf{66\\text{ m}^2}.$$`,
      },
      {
        text: `**b) Kerület és kerítéshossz:** az U-alakzat teljes kerülete a befoglaló téglalap kerülete plusz a két $5\\text{ m}$-es belső fal:
$$K = 2 \\cdot (12 + 8) + 2 \\cdot 5 = 40 + 10 = 50\\text{ m}.$$
A $3\\text{ m}$-es kaput levonva a szükséges kerítés hossza:
$$50 - 3 = \\mathbf{47\\text{ m}}.$$`,
      },
    ],
    answer: `a) Az udvar területe **$66\\text{ m}^2$**; b) **$47\\text{ m}$** kerítés szükséges.`,
  },
  {
    type: 'example',
    title: 'Négy egybevágó téglalapból kirakott nagy négyzet',
    difficulty: 3,
    basedOn: 'Egybevágó téglalapokból kirakott alakzatok',
    levels: NYOLCADIK,
    problem: `Négy egybevágó téglalapból az ábra szerint összeállítottunk egy nagy négyzetet úgy, hogy középen egy kis négyzet alakú lyuk maradt. Egy kis téglalap kerülete $28\\text{ cm}$, a középső kis négyzet területe pedig $36\\text{ cm}^2$.
Mekkora a nagy négyzet területe?`,
    figure: (
      <PackedRectanglesFigure
        mode="packed-square"
        labelA="T = 36 cm²"
        labelB="b"
        outerLabel="a + b = ?"
        title="Négy egybevágó téglalap és a belső kis négyzet"
      />
    ),
    steps: [
      {
        text: `**1. A kis téglalap oldalainak összege:** mivel egy téglalap kerülete $K = 2(a + b) = 28\\text{ cm}$, a két oldal összege:
$$a + b = \\frac{28}{2} = 14\\text{ cm}.$$`,
      },
      {
        text: `**2. A nagy négyzet oldala:** nézzük meg az ábrát! A nagy négyzet egyik oldala pontosan egy hosszabb ($a$) és egy rövidebb ($b$) téglalap-oldal egymás mellé helyezésével jön létre, tehát a nagy négyzet oldala éppen $a + b = \\mathbf{14\\text{ cm}}$! (A belső $36\\text{ cm}^2$-es kis négyzet oldala pedig $a - b = 6\\text{ cm}$, amiből külön is kijönne $a = 10\\text{ cm}$, $b = 4\\text{ cm}$.)`,
      },
      {
        text: `**3. A nagy négyzet területe:**
$$T_{\\text{nagy}} = 14^2 = \\mathbf{196\\text{ cm}^2}.$$
(Ellenőrzés: $4 \\cdot (10 \\cdot 4) + 36 = 160 + 36 = 196\\text{ cm}^2$.)`,
      },
    ],
    answer: `A nagy négyzet területe **$196\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Szoba burkolása eltérő mértékegységű járólapokkal',
    difficulty: 3,
    basedOn: 'Hétköznapi alkalmazások, tipikus csapdák és ellenőrzés',
    levels: NYOLCADIK,
    problem: `Egy téglalap alakú előszoba hossza $4\\text{ m}$, szélessége $1{,}5\\text{ m}$. A padlót $50\\text{ cm} \\times 50\\text{ cm}$-es járólapokkal burkolják. Egy dobozban $5$ darab járólap van, és egy doboz ára $4800\\text{ Ft}$.
a) Hány darab járólap szükséges pontosan?
b) Hány dobozt kell vásárolni, és mennyibe kerül összesen?`,
    figure: (
      <TilingAndFencingFigure
        title="Előszoba (4 m × 1,5 m) burkolása 50 cm-es lapokkal"
      />
    ),
    steps: [
      {
        text: `**a) Átváltás centiméterbe és darabszám:**
- $4\\text{ m} = 400\\text{ cm}$, erre $400 : 50 = 8$ lap fér el egy sorban.
- $1{,}5\\text{ m} = 150\\text{ cm}$, erre $150 : 50 = 3$ sor fér el.
Mivel mindkét méret maradék nélkül osztható $50$-nel, a szükséges járólapok száma:
$$8 \\cdot 3 = \\mathbf{24\\text{ darab}}.$$`,
      },
      {
        text: `**b) Dobozok száma és költség:** mivel egy dobozban $5$ lap van, $24 : 5 = 4{,}8$ doboz kellene — csak egész dobozt lehet vásárolni, ezért **felfelé kerekítünk**: **$5$ doboz** szükséges ($5 \\cdot 5 = 25$ lap, $1$ lap tartalék marad).
Összes költség:
$$5 \\cdot 4800 = \\mathbf{24\\,000\\text{ Ft}}.$$`,
      },
    ],
    answer: `a) **$24$** járólap; b) **$5$ doboz**, összesen **$24\\,000\\text{ Ft}$**.`,
  },

  // ── Tipikus hibák / Trükkök (4 mistake blokk) ─────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Összeragasztott négyzetek kerületét egyszerűen összeadja',
    levels: NEGYEDIK,
    wrong: `„Egy négyzet kerülete $12\\text{ cm}$, akkor két egymás mellé tett négyzet kerülete $12 + 12 = 24\\text{ cm}$!”`,
    why: `A két összeérő oldal a közös határra, vagyis a téglalap **belsejébe** kerül, ezért egyik sem számít már bele a külső kerületbe!`,
    right: `Mindkét négyzetből elvész egy $3\\text{ cm}$-es él, így $24 - 2 \\cdot 3 = \\mathbf{18\\text{ cm}}$ a kerület.`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti mindkét végen hozzáadni a keret vagy ösvény szélességét',
    levels: HATODIK_NYOLCADIK,
    wrong: `„A $8\\text{ m} \\times 5\\text{ m}$-es ágyás köré $1\\text{ m}$-es ösvényt teszünk, akkor a külső téglalap $9\\text{ m} \\times 6\\text{ m}$-es lesz.”`,
    why: `Az ösvény **balra és jobbra** is, valamint **előre és hátra** is $1\\text{ m}$-rel szélesíti az ágyást, tehát mindkét mérethez $2 \\cdot 1 = 2\\text{ m}$-t kell hozzáadni!`,
    right: `Mindig **kétszer** add hozzá a szegély szélességét: $(a + 2d) \\times (b + 2d) = 10\\text{ m} \\times 7\\text{ m}$.`,
  },
  {
    type: 'mistake',
    title: 'Azt hiszi, a kétszeres oldalhossz csak kétszeres területet ad',
    levels: NYOLCADIK,
    wrong: `„Ha a négyzet oldalát megduplázzuk, akkor a területe is $2$-szeresére nő.”`,
    why: `A területben az oldal **önmagával szorzódik** ($a^2$), így mindkét irányban kétszereződik: $(2a) \\cdot (2a) = 4a^2$.`,
    right: `Mindkét oldal $k$-szorosára növelésekor a kerület $k$-szorosára, a terület mindig **$k^2$-szeresére** változik!`,
  },
  {
    type: 'mistake',
    title: 'U-bemélyedésnél elfelejti a két befelé forduló falat a kerületből',
    levels: NYOLCADIK,
    wrong: `„A téglalap oldalából kivágtunk egy $3\\text{ cm}$ mély U-öblöt, de a lépcső-szabály miatt a kerület nem változott.”`,
    why: `A lépcső-szabály csak **külső sarokkivágásra** igaz! Az U-öböl alja ugyan pótolja a kivágott felső élt, de a **két merőleges oldalfal** plusz határszakasz.`,
    right: `U-bemélyedésnél mindig adj hozzá **$2 \\cdot d$**-t a befoglaló téglalap kerületéhez!`,
  },
  {
    type: 'tip',
    title: 'U-bemélyedésnél mindig rajzold be a két plusz oldalfalat',
    levels: NYOLCADIK,
    body: `Ha egy téglalap oldalából befelé vágnak ki egy U-alakú öblöt, a szaggatott eredeti oldal helyett a bemélyedés alja lép be — eddig nincs változás —, viszont a bemélyedés **két merőleges oldalfala** vadonatúj határszakasz, ezért a kerület pontosan a mélység **kétszeresével** nő meg!`,
  },

  // ══════════════════════════════════════════════════════════
  // ÍGY JÖHET A FELVÉTELIN (exam-task — VÁLTOZATLANUL MEGŐRIZVE!)
  // ══════════════════════════════════════════════════════════
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Négyzetrácsos alakzat kerülete és területe (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Az alábbi négyzetrácson egy $1\\text{ cm}$ oldalú kis négyzetekből összerakott U alakú építmény látható.
a) Hány négyzetcentiméter az alakzat területe?
b) Hány centiméter az alakzat kerülete?
c) Hány $1\\text{ cm}$-es kis négyzetet kell még a középső üres részbe betennünk, hogy egy nagy téglalapot kapjunk?`,
    figure: (
      <GridAreaPerimeterFigure
        variant="quiz-grid-u"
        title="U alakú rácsalakzat (1 négyzet oldala = 1 cm)"
      />
    ),
    steps: [
      {
        text: `**a) Terület:** számoljuk meg a kék négyzeteket: alul $2$ sorban $5 + 5 = 10$ négyzet van, a két szárban felül pedig $2 + 2 = 4$ négyzet, összesen $10 + 4 = \\mathbf{14\\text{ cm}^2}$.`,
      },
      {
        text: `**b) Kerület:** menjünk körbe a külső peremen:
- bal oldal: $4\\text{ cm}$,
- alul: $5\\text{ cm}$,
- jobb oldal: $4\\text{ cm}$,
- jobb szár teteje: $1\\text{ cm}$,
- belső jobb fal lefelé: $2\\text{ cm}$,
- belső alj: $3\\text{ cm}$,
- belső bal fal felfelé: $2\\text{ cm}$,
- bal szár teteje: $1\\text{ cm}$.
Összesen: $4 + 5 + 4 + 1 + 2 + 3 + 2 + 1 = \\mathbf{22\\text{ cm}}$.`,
      },
      {
        text: `**c)** A nagy befoglaló téglalap $5 \\cdot 4 = 20$ kis négyzetből állna, ebből $14$ már megvan (vagy ránézéssel a középső $3 \\times 2$-es üreg hiányzik): $20 - 14 = \\mathbf{6}$ kis négyzet hiányzik.`,
      },
    ],
    answer: `a) **$14\\text{ cm}^2$**; b) **$22\\text{ cm}$**; c) **$6$** kis négyzetet.`,
    scoring: [
      `a) 1 pont a helyes területért ($14\\text{ cm}^2$).`,
      `b) 2 pont a helyes kerületért ($22\\text{ cm}$, részpont a belső U-falak beszámításáért).`,
      `c) 2 pont a hiányzó $6$ kis négyzet helyes meghatározásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett síkidom kerülete, területe és burkolása (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Egy téglalap alakú terem alaprajza úgy jött létre, hogy egy $10\\text{ m} \\times 6\\text{ m}$-es nagy téglalap egyik sarkából levágtak egy $4\\text{ m} \\times 2\\text{ m}$-es téglalapot (a megmaradt szomszédos falak merőlegesek egymásra).
a) Hány méter szegélyléc kell a terem falai mentén körben (a kerület)?
b) Hány négyzetméter a terem alapterülete?
c) Hány liter festék kell a padló lefestéséhez, ha $1$ liter festék $8\\text{ m}^2$-re elegendő?`,
    steps: [
      {
        text: `**a) Kerület:** egy téglalap sarkából kivágott kisebb téglalap nem változtatja meg a kerületet, mert a két befelé forduló fal hossza éppen pótolja a kivágott sarok két külső élét:
$$K = 2 \\cdot (10 + 6) = \\mathbf{32\\text{ m}}.$$`,
      },
      {
        text: `**b) Terület:** a nagy téglalapból kivonjuk a levágott sarkot:
$$T = 10 \\cdot 6 - 4 \\cdot 2 = 60 - 8 = \\mathbf{52\\text{ m}^2}.$$`,
      },
      {
        text: `**c) Festékigény:** osszuk el az alapterületet $8$-cal:
$$52 : 8 = \\mathbf{6{,}5\\text{ liter}}.$$`,
      },
    ],
    answer: `a) **$32\\text{ m}$** szegélyléc; b) **$52\\text{ m}^2$**; c) **$6{,}5\\text{ liter}$** festék.`,
    scoring: [
      `a) 2 pont a $32\\text{ m}$-es kerület helyes kiszámításáért.`,
      `b) 2 pont a kiegészítéses/darabolásos területért ($52\\text{ m}^2$).`,
      `c) 2 pont a festékmennyiség ($6{,}5\\text{ liter}$) helyes meghatározásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Egybevágó téglalapok és U-bemélyedés (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Négy egybevágó téglalapból az ábra szerint egy nagy téglalapot állítottunk össze (felül egy fekvő, alatta három álló téglalap). A nagy téglalap felső oldala $15\\text{ cm}$.
a) Mekkorák egy kis téglalap oldalai?
b) Mennyi a nagy téglalap kerülete és területe?
c) Ha a nagy téglalap felső oldalának közepéből kivágunk egy $3\\text{ cm}$ mély és $5\\text{ cm}$ széles téglalapot (U-alakú bemélyedést hozva létre), mennyi lesz az új alakzat kerülete?`,
    figure: (
      <PackedRectanglesFigure
        mode="packed-4-rect"
        labelA="b"
        labelB="b"
        outerLabel="15 cm"
        title="Négy egybevágó téglalapból kirakott nagy téglalap"
      />
    ),
    steps: [
      {
        text: `**a) A kis téglalap oldalai:** az ábráról leolvasható, hogy a felső téglalap hosszabbik oldala ($a = 15\\text{ cm}$) éppen $3$ darab álló téglalap rövidebbik oldalával ($3b$) egyezik meg:
$$3b = 15 \\implies b = \\mathbf{5\\text{ cm}}, \\qquad a = \\mathbf{15\\text{ cm}}.$$`,
      },
      {
        text: `**b) A nagy téglalap méretei:** szélessége $15\\text{ cm}$, magassága $a + b = 15 + 5 = 20\\text{ cm}$.
- Kerülete: $K = 2 \\cdot (15 + 20) = \\mathbf{70\\text{ cm}}$.
- Területe: $T = 15 \\cdot 20 = \\mathbf{300\\text{ cm}^2}$ (ellenőrzés: $4 \\cdot 15 \\cdot 5 = 300\\text{ cm}^2$).`,
      },
      {
        text: `**c) U-bemélyedés kerülete:** a $3\\text{ cm}$ mély bemélyedés alsó éle pótolja a kivágott $5\\text{ cm}$-es felső szakaszt, de a két $3\\text{ cm}$-es függőleges oldalfal megnöveli a kerületet:
$$K_{\\text{új}} = 70 + 2 \\cdot 3 = \\mathbf{76\\text{ cm}}.$$`,
      },
    ],
    answer: `a) **$15\\text{ cm}$** és **$5\\text{ cm}$**; b) $K = \\mathbf{70\\text{ cm}}$, $T = \\mathbf{300\\text{ cm}^2}$; c) $K_{\\text{új}} = \\mathbf{76\\text{ cm}}$.`,
    scoring: [
      `a) 2 pont a kis téglalap oldalainak ($15\\text{ cm}$ és $5\\text{ cm}$) meghatározásáért.`,
      `b) 2 pont: 1 pont a $70\\text{ cm}$ kerületért, 1 pont a $300\\text{ cm}^2$ területért.`,
      `c) 2 pont az U-bemélyedés miatt növekvő kerület ($76\\text{ cm}$) helyes kiszámításáért.`,
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'theory',
    body: `Szeretnéd átismételni a négyzetrácson való számolást vagy a négyzet-téglalap alapokat? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a darabolást, az arányos oldalakat vagy a kerti ösvény szabályát? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a lépcsős kerületet, az oldalváltozások hatását vagy a kirakós téglalapokat? Kattints vissza a Tananyag fülre!`,
  },
];
