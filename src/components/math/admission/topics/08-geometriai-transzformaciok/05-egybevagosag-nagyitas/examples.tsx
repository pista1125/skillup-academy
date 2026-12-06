import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleInvarianceScalingFigure,
  AreaScalingFigure,
  CongruentShapesGridFigure,
  GridScalingFigure,
  MapScaleFigure,
  PerimeterVsAreaComparisonFigure,
  SimilarTrianglesQuizFigure,
  TriangleCongruenceCasesFigure,
} from './figures';

// Szintek (a 8.5 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const egybevagosagExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az **egybevágó alakzatok** felismerése (gyakran elforgatott vagy megfordított helyzetben), a **négyzethálós nagyítás és kicsinyítés**, a **szögek változatlansága**, a **kerület és a lefedett kis négyzetek (terület) változása**, valamint az **egyszerű méretarányos térkép- és alaprajz-feladatok** jelennek meg.`,
    typicalTasks: [
      'Melyik két alakzat egybevágó a négyzethálón?',
      'Hány centiméterek az oldalak és hány fokosak a szögek kétszeres nagyítás vagy felére kicsinyítés után?',
      'Hány kis négyzetből áll a felnagyított vagy lekicsinyített téglalap / összetett alakzat?',
      'Hány méter a valóságban egy 1 : 100-as alaprajzon 4 cm-es fal?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az **egybevágósági alapesetek** (OOO, OSO, SOS, OOSz), a **hasonlósági arány ($k$)** segítségével számított oldalak, **kerület** ($K' = k \\cdot K$) és **terület** ($T' = k^2 \\cdot T$) a leggyakoribbak. Gyakori a százalékos oldalváltozás ($+20\\% \\Rightarrow +44\\%$ terület), a visszafelé számolás területarányból, és a méretarányos terület- vagy távolságszámítás.`,
    typicalTasks: [
      'Döntsd el az egybevágósági alapesetek (OOO, OSO, SOS, OOSz) alapján, hogy két háromszög egybevágó-e!',
      'Határozd meg a hasonlósági arányt (k), majd számítsd ki a másik háromszög oldalát vagy kerületét!',
      'Számítsd ki a terület változását k² segítségével (akár százalékos oldal-növelésnél vagy térképen is)!',
      'Határozd meg területarányból négyzetgyökvonással a kerületek arányát!',
    ],
  },

  // ── 1. Alapfeladatok (4 db: 2 HATODIK, 2 NYOLCADIK) ─────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egybevágó alakzatok felismerése négyzethálón',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'Egybevágó alakzatok felismerése',
    problem: `Az ábrán négy különböző színű alakzatot látunk a négyzethálón ($A$, $B$, $C$ és $D$).
a) Melyik két alakzat **egybevágó** egymással?
b) Miért nem egybevágó a $D$ alakzat az $A$-val, pedig ugyanannyi kis négyzetből áll?`,
    figure: (
      <CongruentShapesGridFigure
        mode="quiz-pick"
        maxWidth={430}
        ariaLabel="Négy alakzat négyzethálón: A, B, C és D"
      />
    ),
    steps: [
      {
        text: `**a)** Számoljuk meg az egyes alakzatok felépítését:
- Az **$A$** alakzat egy $3$ egység magas, $2$ egység széles „L”-alakú idom, amely $4$ kis négyzetből áll.
- A **$B$** alakzat ugyanilyen „L”-alakú idom ($3$ egység hosszú szár, mellette $1$ kis négyzet a végén), csak $90^\\circ$-kal elforgatva — ez is pontosan ugyanakkora és ugyanolyan alakú, tehát **$A$ és $B$ egybevágók**!`,
      },
      {
        text: `**b)** A $C$ alakzat $5$ kis négyzetből áll, a $D$ alakzat pedig egy $2 \\times 2$-es négyzet ($4$ kis négyzet). Bár $A$ és $D$ területe is $4$ kis négyzet, az **alakjuk eltérő**, így nem fedhetik le egymást — tehát nem egybevágók.`,
      },
    ],
    answer: `a) Az A és a B alakzat egybevágó; b) Mert eltérő az alakjuk (más a kerületük és a szögeik elrendezése is).`,
  },
  {
    type: 'example',
    title: 'Háromszög nagyítása: oldalak és szögek változása',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'A szögek változatlansága nagyításkor és kicsinyítéskor',
    problem: `Egy háromszög oldalai $4\\text{ cm}$, $5\\text{ cm}$ és $6\\text{ cm}$, belső szögei pedig $41^\\circ$, $56^\\circ$ és $83^\\circ$. A háromszöget **$3$-szorosára** nagyítjuk.
a) Hány centiméter hosszúak lesznek a nagyított háromszög oldalai, és mekkora a kerülete?
b) Hány fokosak lesznek a nagyított háromszög belső szögei?`,
    figure: <AngleInvarianceScalingFigure labelMode="hatodik" maxWidth={410} />,
    steps: [
      {
        text: `**a)** Minden oldal hosszát $3$-mal szorozzuk:
- $4 \\cdot 3 = \\mathbf{12\\text{ cm}}$, $5 \\cdot 3 = \\mathbf{15\\text{ cm}}$, $6 \\cdot 3 = \\mathbf{18\\text{ cm}}$.
- A nagyított háromszög kerülete: $K' = 12 + 15 + 18 = \\mathbf{45\\text{ cm}}$ (az eredeti $K = 4 + 5 + 6 = 15\\text{ cm}$ pontosan $3$-szorosa!).`,
      },
      {
        text: `**b)** Nagyításkor a szögek **soha nem változnak**, ezért a belső szögek továbbra is **$41^\\circ$, $56^\\circ$ és $83^\\circ$** maradnak.`,
      },
    ],
    answer: `a) 12 cm, 15 cm, 18 cm; K' = 45 cm; b) 41°, 56° és 83°.`,
  },
  {
    type: 'example',
    title: 'Egybevágó háromszögek megfelelő oldalai',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Az egybevágóság mint transzformációk egymásutánja',
    problem: `Az $ABC$ és az $A'B'C'$ derékszögű háromszögek egybevágók. Az $ABC$ háromszög befogói $AB = 6\\text{ cm}$ és $AC = 5\\text{ cm}$, a derékszög az $A$ csúcsnál van. Az ábrán $A'C' = 5\\text{ cm}$. Mekkora az $A'B'$ befogó hossza, és mi történik a körüljárási iránnyal, ha tükrözéssel és eltolással visszük át $ABC$-t az $A'B'C'$-be?`,
    figure: (
      <CongruentShapesGridFigure
        mode="quiz-triangle"
        unknownLabel="?"
        maxWidth={410}
        ariaLabel="Két egybevágó derékszögű háromszög, ahol az egyik befogó ismeretlen"
      />
    ),
    steps: [
      {
        text: `Mivel az egybevágósági transzformációk **távolságtartók**, a megfelelő oldalak hossza pontosan megegyezik. Az $A$ csúcsnál van a derékszög, az $AC$ befogónak $A'C' = 5\\text{ cm}$ felel meg, így az $AB$ befogó képe az $A'B'$ szakasz:
$$
A'B' = AB = \\mathbf{6\\text{ cm}}
$$`,
      },
      {
        text: `Az $A \\to B \\to C$ körüljárás az óramutató járásával ellentétes, míg az $A' \\to B' \\to C'$ az óramutató járásával megegyező (ellentétes körüljárású). Ez azért lehetséges, mert egyetlen tengelyes tükrözés (plusz eltolás/forgatás) megfordítja a körüljárást, miközben az egybevágóság megmarad.`,
      },
    ],
    answer: `A'B' = 6 cm; az egybevágóság fennáll, a tengelyes tükrözés miatt a körüljárás ellentétes.`,
  },
  {
    type: 'example',
    title: 'Háromszögek egybevágóságának eldöntése alapesetekkel',
    difficulty: 1,
    levels: NYOLCADIK,
    basedOn: 'Háromszögek egybevágóságának alapesetei',
    problem: `Döntsd el az alábbi háromszögpárokról, hogy a megadott adatok alapján **biztosan egybevágók-e**, és ha igen, melyik alapeset szerint!
a) Az $ABC$ háromszögben $a = 5\\text{ cm}$, $b = 7\\text{ cm}$, $\\gamma = 60^\\circ$; a $DEF$ háromszögben $d = 5\\text{ cm}$, $e = 7\\text{ cm}$, $\\varphi = 60^\\circ$ (a $d$ és $e$ oldalak közbezárt szöge).
b) Az egyik háromszög szögei $40^\\circ$, $60^\\circ$, $80^\\circ$, a másiké szintén $40^\\circ$, $60^\\circ$, $80^\\circ$.`,
    figure: <TriangleCongruenceCasesFigure maxWidth={430} />,
    steps: [
      {
        text: `**a)** Mindkét háromszögben két oldal hossza ($5\\text{ cm}$ és $7\\text{ cm}$) és az **általuk közbezárt szög** ($60^\\circ$) is megegyezik. Ez pontosan az **OSO** alapeset, tehát a két háromszög **biztosan egybevágó**!`,
      },
      {
        text: `**b)** Csak a három szög egyenlőségét ismerjük (SSS). Ebből csak a **hasonlóság** következik, az oldalhosszak eltérhetnek — tehát **nem biztos**, hogy egybevágók.`,
      },
    ],
    answer: `a) Igen, egybevágók (OSO alapeset); b) Nem biztos (a három szög egyenlősége csak hasonlóságot garantál).`,
  },

  // ── 2. Közepes feladatok (5 db: 2 HATODIK, 3 NYOLCADIK) ─────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Nagyított derékszögű háromszög hiányzó oldala és szöge',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Alakzat nagyítása és kicsinyítése négyzethálón',
    problem: `Az ábrán egy kis derékszögű háromszöget látunk a négyzethálón, amelynek befogói $2$ és $3$ egység hosszúak, a rövidebb befogóval szemközti szöge pedig $34^\\circ$. Felnagyítjuk úgy, hogy a $2$ egység hosszú befogóból $4$ egység hosszú lesz.
a) Hány egység hosszú lesz a másik befogó ($?$)?
b) Hány fokos lesz a nagyított háromszögben a $4$ egység hosszú befogóval szemközti hegyesszög?`,
    figure: (
      <GridScalingFigure
        mode="quiz-scale"
        unknownSide="?"
        maxWidth={420}
        ariaLabel="2×3-as derékszögű háromszög kétszeresére nagyítva, ahol a függőleges befogó ?"
      />
    ),
    steps: [
      {
        text: `**a)** A $2$ egység hosszú befogóból $4$ egység hosszú lett, vagyis $4 : 2 = 2$-szeres **nagyításról** van szó. Ezért a $3$ egység hosszú befogó is a kétszeresére nő:
$$
3 \\cdot 2 = \\mathbf{6\\text{ egység}}
$$`,
      },
      {
        text: `**b)** Nagyításkor a **szögek nagysága változatlan marad**! Így a megfelelő hegyesszög továbbra is **$34^\\circ$** (a derékszög $90^\\circ$, a harmadik szög pedig $90^\\circ - 34^\\circ = 56^\\circ$).`,
      },
    ],
    answer: `a) 6 egység; b) 34°.`,
  },
  {
    type: 'example',
    title: 'Szoba alaprajza és turistatérkép méretaránya',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Méretarány: térkép, alaprajz és makett',
    problem: `a) Egy $1 : 100$ méretarányú alaprajzon egy téglalap alakú szoba $4\\text{ cm}$ széles és $5{,}5\\text{ cm}$ hosszú. Hány méter széles és hány méter hosszú a szoba a valóságban?
b) Egy $1 : 50\\,000$ méretarányú turistatérképen két kilátó távolsága $6\\text{ cm}$. Hány kilométer a valóságos távolságuk?`,
    figure: <MapScaleFigure maxWidth={420} />,
    steps: [
      {
        text: `**a)** Az $1 : 100$ méretaránynál $1\\text{ cm}$ a rajzon $100\\text{ cm} = 1\\text{ m}$ a valóságban:
- Szélesség: $4 \\cdot 100\\text{ cm} = 400\\text{ cm} = \\mathbf{4\\text{ m}}$.
- Hosszúság: $5{,}5 \\cdot 100\\text{ cm} = 550\\text{ cm} = \\mathbf{5{,}5\\text{ m}}$.`,
      },
      {
        text: `**b)** Az $1 : 50\\,000$ méretaránynál $50\\,000$-rel szorzunk, majd átváltunk kilométerbe ($1\\text{ km} = 100\\,000\\text{ cm}$):
$$
6 \\cdot 50\\,000\\text{ cm} = 300\\,000\\text{ cm} = 3\\,000\\text{ m} = \\mathbf{3\\text{ km}}
$$`,
      },
    ],
    answer: `a) 4 m és 5,5 m; b) 3 km.`,
  },
  {
    type: 'example',
    title: 'Hasonlósági arány, oldal és kerület kiszámítása',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Nagyítás, kicsinyítés és a hasonlósági arány',
    problem: `Két hasonló derékszögű háromszög közül a kisebbik befogói $3\\text{ cm}$ és $4\\text{ cm}$ (átfogója $5\\text{ cm}$). A nagyobbik háromszögben a rövidebb befogó $9\\text{ cm}$ hosszú.
a) Mennyi a hasonlósági arány ($k$), ha a kisebbet nagyítjuk a nagyobbra?
b) Hány centiméter a nagyobbik háromszög hosszabbik befogója ($?$) és a kerülete?`,
    figure: (
      <SimilarTrianglesQuizFigure
        a1="3 cm"
        b1="4 cm"
        a2="9 cm"
        b2="?"
        maxWidth={410}
        ariaLabel="Két hasonló derékszögű háromszög, 3 és 4 cm, illetve 9 cm és ? befogókkal"
      />
    ),
    steps: [
      {
        text: `**a)** A kisebbik befogóból ($3\\text{ cm}$) a megfelelő $9\\text{ cm}$-es befogó keletkezett:
$$
k = \\frac{9}{3} = \\mathbf{3}
$$`,
      },
      {
        text: `**b)** Minden hosszúság és a kerület is $k = 3$-szorosára nő:
- A hosszabbik befogó: $4 \\cdot 3 = \\mathbf{12\\text{ cm}}$.
- A kisebb háromszög kerülete $K_1 = 3 + 4 + 5 = 12\\text{ cm}$, tehát a nagyobbé $K_2 = 3 \\cdot 12 = \\mathbf{36\\text{ cm}}$.`,
      },
    ],
    answer: `a) k = 3; b) a befogó 12 cm, a kerület 36 cm.`,
  },
  {
    type: 'example',
    title: 'Kicsinyítés hasonlósági aránnyal: makett és eredeti épület',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Méretarány: térkép, alaprajz és makett',
    problem: `Egy $18\\text{ m}$ magas toronyról $1 : 60$ méretarányú makettet készítenek.
a) Hány centiméter magas lesz a makett?
b) A torony téglalap alakú alapja a valóságban $36\\text{ m}^2$ területű. Hány négyzetcentiméter a makett alapjának területe?`,
    steps: [
      {
        text: `**a)** Először váltsuk át a torony magasságát centiméterbe: $18\\text{ m} = 1\\,800\\text{ cm}$. Mivel $1 : 60$ kicsinyítésről van szó ($k = \\frac{1}{60}$):
$$
h_{\\text{makett}} = \\frac{1\\,800}{60} = \\mathbf{30\\text{ cm}}
$$`,
      },
      {
        text: `**b)** A terület a hasonlósági arány **négyzetével** ($k^2 = \\frac{1}{60^2} = \\frac{1}{3\\,600}$) csökken! Váltsuk át a $36\\text{ m}^2$-t $\\text{cm}^2$-be ($1\\text{ m}^2 = 10\\,000\\text{ cm}^2$):
$$
T_{\\text{valóság}} = 36 \\cdot 10\\,000 = 360\\,000\\text{ cm}^2 \\implies T_{\\text{makett}} = \\frac{360\\,000}{3\\,600} = \\mathbf{100\\text{ cm}^2}
$$`,
      },
    ],
    answer: `a) 30 cm; b) 100 cm².`,
  },
  {
    type: 'example',
    title: 'Kerületarányból oldalhosszak meghatározása',
    difficulty: 2,
    levels: NYOLCADIK,
    basedOn: 'Kerület és oldalhosszak aránya',
    problem: `Egy háromszög oldalai $5\\text{ cm}$, $7\\text{ cm}$ és $8\\text{ cm}$. Egy hozzá hasonló háromszög kerülete $50\\text{ cm}$. Mekkora a hasonlósági arány ($k$), és hány centiméteresek a nagyobb háromszög oldalai?`,
    figure: <PerimeterVsAreaComparisonFigure maxWidth={420} />,
    steps: [
      {
        text: `Számítsuk ki először az eredeti háromszög kerületét:
$$
K_1 = 5 + 7 + 8 = 20\\text{ cm}
$$`,
      },
      {
        text: `Mivel a kerületek aránya megegyezik a hasonlósági aránnyal:
$$
k = \\frac{K_2}{K_1} = \\frac{50}{20} = \\mathbf{2{,}5}
$$`,
      },
      {
        text: `Minden oldalt $2{,}5$-tel szorzunk:
- $5 \\cdot 2{,}5 = \\mathbf{12{,}5\\text{ cm}}$,
- $7 \\cdot 2{,}5 = \\mathbf{17{,}5\\text{ cm}}$,
- $8 \\cdot 2{,}5 = \\mathbf{20\\text{ cm}}$.
*(Ellenőrzés: $12{,}5 + 17{,}5 + 20 = 50\\text{ cm}$ ✓.)*`,
      },
    ],
    answer: `k = 2,5; az oldalak 12,5 cm, 17,5 cm és 20 cm.`,
  },

  // ── 3. Nehéz feladatok (5 db: 2 HATODIK, 3 NYOLCADIK) ───────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Téglalap nagyítása és kicsinyítése: kerület és kis négyzetek száma',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'Mi változik és mi nem nagyításkor, kicsinyítéskor?',
    problem: `Egy téglalap oldalai a négyzethálón $4\\text{ egység}$ és $6\\text{ egység}$ hosszúak.
a) Mennyi ennek a téglalapnak a kerülete és hány kis négyzetből áll?
b) Először a **felére kicsinyítjük**, majd az eredeti téglalapot **kétszeresére nagyítjuk**. Hány kis négyzetből áll a kicsinyített, illetve a nagyított téglalap?`,
    steps: [
      {
        text: `**a)** Az eredeti téglalap kerülete $K = 2 \\cdot (4 + 6) = \\mathbf{20\\text{ egység}}$, a benne lévő kis négyzetek száma pedig $T = 4 \\cdot 6 = \\mathbf{24\\text{ kis négyzet}}$.`,
      },
      {
        text: `**b)** Felére kicsinyítéskor mindkét oldal feleződik ($4 : 2 = 2$ és $6 : 2 = 3$), így a kicsinyített téglalap:
$$
2 \\cdot 3 = \\mathbf{6\\text{ kis négyzet}} \\quad (\\text{az eredeti negyede: } 24 : 4 = 6).
$$
Kétszeres nagyításkor mindkét oldal duplázódik ($4 \\cdot 2 = 8$ és $6 \\cdot 2 = 12$), így a nagyított téglalap:
$$
8 \\cdot 12 = \\mathbf{96\\text{ kis négyzet}} \\quad (\\text{az eredeti négyszerese: } 24 \\cdot 4 = 96).
$$`,
      },
    ],
    answer: `a) K = 20 egység, 24 kis négyzet; b) kicsinyítve 6 kis négyzet, nagyítva 96 kis négyzet.`,
  },
  {
    type: 'example',
    title: 'Összetett alakzat 3-szoros nagyítása és kerület-terület összehasonlítás',
    difficulty: 3,
    levels: HATODIK,
    basedOn: 'Kerület és oldalhosszak aránya',
    problem: `Egy négyzethálón rajzolt „T”-alakú idom $5$ darab $1 \\times 1$-es kis négyzetből áll, és a kerülete $12\\text{ egység}$. Az alakzatot **$3$-szorosára** nagyítjuk.
a) Mennyi lesz a nagyított alakzat kerülete?
b) Hány kis négyzetből fog állni a nagyított alakzat?
c) Ha a nagyított alakzatból az eredetihez képest csak a kerületét mérjük meg, hány egységgel lett hosszabb a kerület?`,
    steps: [
      {
        text: `**a)** A kerület ugyanazzal a szorzóval ($3$-mal) nő, mint az oldalak:
$$
K' = 3 \\cdot 12 = \\mathbf{36\\text{ egység}}
$$`,
      },
      {
        text: `**b)** Minden egyes kis négyzetből $3 \\cdot 3 = 9$ kis négyzet lesz, ezért a nagyított alakzat területe:
$$
T' = 5 \\cdot 9 = \\mathbf{45\\text{ kis négyzet}}
$$`,
      },
      {
        text: `**c)** A kerület növekedése: $36 - 12 = \\mathbf{24\\text{ egység}}$.`,
      },
    ],
    answer: `a) 36 egység; b) 45 kis négyzet; c) 24 egységgel lett hosszabb.`,
  },
  {
    type: 'example',
    title: 'Területváltozás nagyításkor és visszaszámolás területarányból',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Hosszak, kerület és terület változása nagyításkor',
    problem: `a) Egy $12\\text{ cm}^2$ területű derékszögű háromszöget $k = 2{,}5$ hasonlósági aránnyal felnagyítunk. Mekkora lesz a nagyított háromszög területe?
b) Egy másik feladatban két hasonló sokszög területe $16\\text{ cm}^2$ és $36\\text{ cm}^2$. Ha a kisebbik sokszög kerülete $18\\text{ cm}$, mekkora a nagyobbik sokszög kerülete?`,
    figure: (
      <AreaScalingFigure
        mode="quiz-area"
        leftLabel="T₁ = 12 cm²"
        scaleLabel="k = 2,5"
        rightLabel="?"
        maxWidth={410}
        ariaLabel="Két hasonló háromszög, ahol a kisebb területe 12 cm², a nagyítás aránya 2,5"
      />
    ),
    steps: [
      {
        text: `**a)** A terület a hasonlósági arány **négyzetével** szorzódik ($k^2$):
$$
k^2 = 2{,}5^2 = 6{,}25 \\implies T' = 6{,}25 \\cdot 12 = \\mathbf{75\\text{ cm}^2}
$$`,
      },
      {
        text: `**b)** A területek aránya adja meg a $k^2$ értéket:
$$
k^2 = \\frac{36}{16} = \\frac{9}{4} \\implies k = \\sqrt{\\frac{9}{4}} = \\frac{3}{2} = 1{,}5
$$
Mivel a kerület $k$-szorosára változik:
$$
K_2 = 1{,}5 \\cdot 18 = \\mathbf{27\\text{ cm}}
$$`,
      },
    ],
    answer: `a) 75 cm²; b) 27 cm.`,
  },
  {
    type: 'example',
    title: 'Százalékos oldalcsökkentés és fordított területfeladat',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Tipikus csapdák és gyors ellenőrzés',
    problem: `a) Egy szabályos hatszög minden oldalát $20\\%$-kal csökkentjük. Hány százalékkal csökken a területe?
b) Egy négyzet területe $69\\%$-kal nőtt meg, amikor mindegyik oldalát ugyanannyi százalékkal növelték. Hány százalékkal növelték az oldalát?`,
    steps: [
      {
        text: `**a)** A $20\\%$-os csökkentés azt jelenti, hogy az új oldal az eredeti $80\\%$-a, tehát $k = 0{,}8$. A terület aránya:
$$
k^2 = 0{,}8^2 = 0{,}64 = 64\\%
$$
A terület tehát $100\\% - 64\\% = \\mathbf{36\\%\\text{-kal csökken}}$ (és nem $20\\%$-kal vagy $40\\%$-kal!).`,
      },
      {
        text: `**b)** A $+69\\%$-os területnövekedés azt jelenti, hogy $k^2 = 1{,}69$. Vonjunk négyzetgyököt:
$$
k = \\sqrt{1{,}69} = 1{,}3 = 130\\%
$$
Az oldalt tehát $130\\% - 100\\% = \\mathbf{30\\%\\text{-kal}}$ növelték meg!`,
      },
    ],
    answer: `a) 36%-kal csökken; b) 30%-kal növelték.`,
  },
  {
    type: 'example',
    title: 'Két egybevágó háromszög bizonyítása OSO és SOS alapesettel',
    difficulty: 3,
    levels: NYOLCADIK,
    basedOn: 'Háromszögek egybevágóságának alapesetei',
    problem: `Az $ABCD$ téglalap $AC$ átlója két háromszögre bontja a téglalapot: $ABC$ és $CDA$ háromszögekre.
a) Igazold két különböző egybevágósági alapesettel is, hogy az $ABC$ és a $CDA$ háromszög egybevágó!
b) Ha $AB = 8\\text{ cm}$ és $\\angle BAC = 32^\\circ$, mekkora a $CD$ oldal és az $\\angle ACD$ szög?`,
    steps: [
      {
        text: `**a)** A téglalap szemközti oldalai egyenlők ($AB = CD$ és $BC = DA$), minden szöge $90^\\circ$, és az $AC$ átló közös oldal:
- **OOO alapeset:** $AB = CD$, $BC = DA$ és $AC = CA$ (közös oldal) $\\Rightarrow$ mindhárom oldal megegyezik!
- **OSO alapeset:** $AB = CD$, $BC = DA$, és a közbezárt szögek $\\angle ABC = \\angle CDA = 90^\\circ$.`,
      },
      {
        text: `**b)** Az egybevágóság miatt a megfelelő oldalak és szögek egyenlők:
- $CD = AB = \\mathbf{8\\text{ cm}}$,
- $\\angle ACD = \\angle BAC = \\mathbf{32^\\circ}$ (váltószögek is a párhuzamos $AB \\parallel CD$ oldalak miatt!).`,
      },
    ],
    answer: `a) Igazolható OOO és OSO (sőt SOS) alapesettel is; b) CD = 8 cm, ∠ACD = 32°.`,
  },

  // ── 4. Tipikus hibák (4 db) ─────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Nagyításkor a szögeket is megszorozza',
    wrong: `„Egy $40^\\circ$-os hegyesszögű derékszögű háromszöget kétszeresére nagyítva a szög $80^\\circ$ lesz.”`,
    why: `A nagyítás csak az oldalhosszakat növeli meg, az alakzat formája (és minden szöge) pontosan változatlan marad!`,
    right: `A hegyesszög kétszeres nagyítás után is **$40^\\circ$** marad.`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Kétszeres nagyításnál a kis négyzetek számát csak megduplázza',
    wrong: `„Ha egy $8$ kis négyzetből álló alakzatot kétszeresére nagyítunk, $16$ kis négyzetből áll majd.”`,
    why: `A szélesség is és a magasság is megduplázódik, ezért minden egyes kis négyzetből $2 \\cdot 2 = 4$ kis négyzet lesz!`,
    right: `A nagyított alakzat $8 \\cdot 4 = \\mathbf{32}$ kis négyzetből áll.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Területarányból elfelejt négyzetgyököt vonni',
    wrong: `„Két hasonló háromszög területe $10\\text{ cm}^2$ és $40\\text{ cm}^2$, ezért a hasonlósági arány $k = 40 : 10 = 4$.”`,
    why: `A területek hányadosa nem $k$-t, hanem **$k^2$-et** adja meg! Ha $k = 4$ lenne, a terület $16$-szorosára nőtt volna.`,
    right: `$k^2 = \\frac{40}{10} = 4 \\implies k = \\sqrt{4} = \\mathbf{2}$, tehát az oldalak és a kerület $2$-szeresek.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Méretaránynál a területet is csak M-mel szorozza',
    wrong: `„Egy $1 : 100$-as alaprajzon $15\\text{ cm}^2$ a szoba területe, tehát a valóságban $15 \\cdot 100 = 1\\,500\\text{ cm}^2$.”`,
    why: `Az alaprajz mindkét irányban $100$-szor kisebb, így a valódi terület $100 \\cdot 100 = 10\\,000$-szer nagyobb ($1\\text{ m}^2 = 10\\,000\\text{ cm}^2$)!`,
    right: `$15 \\cdot 100^2\\text{ cm}^2 = 150\\,000\\text{ cm}^2 = \\mathbf{15\\text{ m}^2}$.`,
  },

  // ── 5. Így jöhet a felvételin (MEGLÉVŐK VÁLTOZATLANUL!) ────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kertterv négyzethálón – nagyítás és bekerítés',
    levels: HATODIK,
    points: 5,
    problem: `Egy téglalap alakú virágágyás a tervrajzon (négyzethálón) $3$ egység széles és $5$ egység hosszú. A kertész a valóságban egy $2$-szeresére nagyított ágyást alakít ki a mellette lévő részre, az eredetit pedig $1$-szeresként megtartja.
a) Hány egység széles és hány egység hosszú lesz a felnagyított virágágyás?
b) Mennyi a felnagyított ágyás kerülete?
c) Hányszor annyi kis négyzetet (területet) foglal el a nagyított ágyás, mint az eredeti?`,
    steps: [
      {
        text: `**a)** Minden oldal $2$-szeresére nő: szélesség $3 \\cdot 2 = \\mathbf{6\\text{ egység}}$, hosszúság $5 \\cdot 2 = \\mathbf{10\\text{ egység}}$.`,
      },
      {
        text: `**b)** A nagyított téglalap kerülete: $K = 2 \\cdot (6 + 10) = 2 \\cdot 16 = \\mathbf{32\\text{ egység}}$.`,
      },
      {
        text: `**c)** Az eredeti terület $3 \\cdot 5 = 15$ kis négyzet, a nagyított $6 \\cdot 10 = 60$ kis négyzet. Mivel $60 : 15 = 4$, a nagyított ágyás **$4$-szer annyi** területet foglal el.`,
      },
    ],
    answer: `a) 6 egység és 10 egység; b) 32 egység; c) 4-szer annyi.`,
    scoring: [
      'a) Mindkét nagyított oldal helyes kiszámítása: 2 pont',
      'b) A nagyított ágyás kerülete (32 egység): 1 pont',
      'c) A nagyított terület (60 kis négyzet) és a 4-szeres szorzó indoklása: 2 pont',
    ],
  },
  {
    type: 'exam-task',
    title: 'Százalékos oldal-növelés és területváltozás',
    levels: NYOLCADIK,
    points: 6,
    problem: `Egy $25\\text{ cm}^2$ területű háromszög minden oldalát $20\\%$-kal megnöveljük, így egy az eredetihez hasonló új háromszöget kapunk.
a) Mekkora a hasonlósági arány ($k$)?
b) Hány százalékkal nő meg a háromszög kerülete, és hány százalékkal a területe?
c) Hány négyzetcentiméter lesz az új háromszög területe?`,
    steps: [
      {
        text: `**a)** A $+20\\%$-os növelés azt jelenti, hogy minden oldal $100\\% + 20\\% = 120\\%$-a lesz az eredetinek, tehát a hasonlósági arány:
$$
k = 1{,}2
$$`,
      },
      {
        text: `**b)** A kerület ugyanakkora ($k = 1{,}2$-szeres) arányban nő, vagyis **$20\\%$-kal** növekszik. A terület viszont $k^2 = 1{,}2^2 = 1{,}44$-szeresére nő, ami **$44\\%$-os** növekedést jelent.`,
      },
      {
        text: `**c)** Az új háromszög területe:
$$
T' = 1{,}44 \\cdot 25 = \\mathbf{36\\text{ cm}^2}
$$`,
      },
    ],
    answer: `a) k = 1,2; b) kerület +20%, terület +44%; c) 36 cm².`,
    scoring: [
      'a) A hasonlósági arány (k = 1,2) helyes meghatározása: 1 pont',
      'b) A kerület (+20%) és a terület (+44%) százalékos növekedésének meghatározása: 3 pont',
      'c) Az új terület (36 cm²) helyes kiszámítása: 2 pont',
    ],
  },

  {
    type: 'tip',
    title: 'Gyors ellenőrzési fogás vizsgán',
    body: `Mindig ellenőrizd a végeredmény nagyságrendjét! Nagyításkor az oldalak, a kerület és a terület is **nagyobb** lesz (de a szögek változatlanok), kicsinyítéskor mindegyik **kisebb** lesz, és a terület mindig „négyzetesen” (erősebben) változik, mint az oldalak.`,
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha bármelyik tulajdonság bizonytalan volt, lépj vissza a **Tananyag** fülre és nézd át a táblázatokat!`,
  },
];
