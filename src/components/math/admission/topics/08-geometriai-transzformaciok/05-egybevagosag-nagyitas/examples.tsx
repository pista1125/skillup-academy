import type { ExamType, LessonBlock } from '../../../types';
import {
  AreaScalingFigure,
  CongruentShapesGridFigure,
  GridScalingFigure,
  SimilarTrianglesQuizFigure,
} from './figures';

// Szintek (a 8.5 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const egybevagosagExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az **egybevágó alakzatok** felismerése (gyakran elforgatott vagy megfordított helyzetben), a **négyzethálós nagyítás és kicsinyítés**, valamint a **kerület és a lefedett kis négyzetek (terület) változása** jelenik meg. Mindig ellenőrizd külön a hosszúságokat, a szögeket és a területet!`,
    typicalTasks: [
      'Melyik két alakzat egybevágó a négyzethálón?',
      'Hány centiméterek az oldalak és hány fokosak a szögek kétszeres nagyítás vagy felére kicsinyítés után?',
      'Hány kis négyzetből áll a felnagyított vagy lekicsinyített téglalap / összetett alakzat?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a **hasonlósági arány ($k$)** segítségével kell kiszámítanod a hiányzó oldalakat, a **kerületet** és főleg a **területet** ($T' = k^2 \\cdot T$). Gyakori a százalékos oldalváltozás ($+20\\% \\Rightarrow +44\\%$ terület) és a visszafelé számolás területarányból, valamint az egybevágósági transzformációk tulajdonságaira rákérdező igaz-hamis feladat.`,
    typicalTasks: [
      'Határozd meg a hasonlósági arányt (k), majd számítsd ki a másik háromszög oldalát vagy kerületét!',
      'Számítsd ki a terület változását k² segítségével (akár százalékos oldal-növelésnél is)!',
      'Döntsd el, igazak-e az egybevágósági transzformációk (tükrözés, eltolás, forgatás) tulajdonságairól szóló állítások!',
    ],
  },

  // ── 1. Alapfeladatok ────────────────────────────────────────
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

  // ── 2. Közepes feladatok ────────────────────────────────────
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

  // ── 3. Nehéz feladatok ──────────────────────────────────────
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

  // ── 4. Így jöhet a felvételin ───────────────────────────────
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
