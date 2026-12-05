import type { LessonBlock } from '../../../types';
import {
  IsoscelesHeightFigure,
  LadderWallFigure,
  PythagorasBasicFigure,
  RectangleDiagonalFigure,
  RhombusDiagonalsFigure,
} from './figures';

/**
 * 7.7 Pitagorasz-tétel – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const pitagoraszExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **Pitagorasz-tétel** nemcsak egyszerű derékszögű háromszögben bukkan fel, hanem elrejtve **téglalapban, négyzetben, rombuszban, egyenlő szárú háromszögben és egyenlő szárú trapézban**, vagy egy szöveges távolságfeladatban (például falnak támasztott létra, légvonalbeli távolság). A biztos pontszerzés kulcsa, hogy felismered a derékszögű háromszöget, pontosan megkülönbözteted a befogókat az átfogótól, és két egymásra épülő lépésben is megbízhatóan számolsz.`,
    typicalTasks: [
      'Számítsd ki a derékszögű háromszög hiányzó átfogóját vagy befogóját!',
      'Döntsd el az adott oldalhosszak alapján, hogy a háromszög derékszögű-e!',
      'Határozd meg téglalap vagy négyzet átlóját, rombusz oldalát vagy átlóját, illetve egyenlő szárú háromszög vagy trapéz magasságszakaszát!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Átfogó kiszámítása adott befogókból',
    difficulty: 1,
    basedOn: 'A Pitagorasz-tétel és a derékszögű háromszög oldalai',
    problem: `Egy derékszögű háromszög két befogója $9\\text{ cm}$ és $12\\text{ cm}$. Mekkora az átfogója?`,
    figure: (
      <PythagorasBasicFigure
        title="Derékszögű háromszög adott befogókkal"
        legA="9 cm"
        legB="12 cm"
        hypC="c = ?"
        footer="Írd fel a Pitagorasz-tételt a c átfogóra!"
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `**1. A befogók és az átfogó azonosítása:**
A két adott oldal ($9\\text{ cm}$ és $12\\text{ cm}$) fogja közre a derékszöget, tehát ezek a **befogók** ($a = 9$, $b = 12$). A keresett $c$ oldal a derékszöggel szemben fekvő **átfogó**.`,
      },
      {
        text: `**2. A Pitagorasz-tétel felírása és kiszámítása:**
$$c^2 = 9^2 + 12^2 = 81 + 144 = 225$$
$$c = \\sqrt{225} = \\mathbf{15\\text{ cm}}$$`,
      },
      {
        text: `*(Gyors ellenőrzés pitagoraszi számhármassal: a $3; 4; 5$ hármast $3$-mal szorozva $9; 12; 15$-öt kapunk. ✓)*`,
      },
    ],
    answer: `A derékszögű háromszög átfogója $15\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó befogó kiszámítása az átfogóból',
    difficulty: 1,
    basedOn: 'A Pitagorasz-tétel és a derékszögű háromszög oldalai',
    problem: `Egy derékszögű háromszög leghosszabb oldala $17\\text{ cm}$, az egyik rövidebb oldala $8\\text{ cm}$. Hány centiméter a harmadik oldal?`,
    steps: [
      {
        text: `**1. Melyik oldal az átfogó?**
A leghosszabb oldal mindig az átfogó: $c = 17\\text{ cm}$. A másik adott oldal befogó: $a = 8\\text{ cm}$.`,
      },
      {
        text: `**2. A másik befogó ($b$) kiszámítása kivonással:**
$$a^2 + b^2 = c^2 \\implies 8^2 + b^2 = 17^2$$
$$b^2 = 17^2 - 8^2 = 289 - 64 = 225$$
$$b = \\sqrt{225} = \\mathbf{15\\text{ cm}}$$`,
      },
    ],
    answer: `A harmadik oldal (a másik befogó) hossza $15\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű-e a háromszög? (A tétel megfordítása)',
    difficulty: 1,
    basedOn: 'A Pitagorasz-tétel megfordítása',
    problem: `Döntsd el az alábbi oldalhármasokról, hogy derékszögű háromszöget alkotnak-e!
a) $10\\text{ cm},\\ 6\\text{ cm},\\ 8\\text{ cm}$
b) $5\\text{ cm},\\ 7\\text{ cm},\\ 9\\text{ cm}$`,
    steps: [
      {
        text: `**a)** Rendezzük növekvő sorrendbe az oldalakat: $6\\text{ cm},\\ 8\\text{ cm},\\ 10\\text{ cm}$. A leghosszabb oldal a $10\\text{ cm}$.
$$6^2 + 8^2 = 36 + 64 = 100 \\qquad \\text{és} \\qquad 10^2 = 100$$
Mivel $6^2 + 8^2 = 10^2$, a háromszög **derékszögű** (a derékszög a $10\\text{ cm}$-es oldallal szemben van).`,
      },
      {
        text: `**b)** A leghosszabb oldal $9\\text{ cm}$, a két rövidebb $5\\text{ cm}$ és $7\\text{ cm}$:
$$5^2 + 7^2 = 25 + 49 = 74 \\qquad \\text{és} \\qquad 9^2 = 81$$
Mivel $74 \\neq 81$, ez a háromszög **nem derékszögű**.`,
      },
    ],
    answer: `a) Igen, derékszögű; b) Nem, nem derékszögű.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Téglalap hiányzó oldalának kiszámítása az átlóból',
    difficulty: 2,
    basedOn: 'Alkalmazás téglalapban és rombuszban',
    problem: `Egy téglalap átlója $26\\text{ cm}$, egyik oldala $10\\text{ cm}$. Hány centiméter a téglalap másik oldala?`,
    figure: (
      <RectangleDiagonalFigure
        title="Téglalap adott átlóval és egyik oldallal"
        sideA="b = ?"
        sideB="10 cm"
        diagD="26 cm"
        footer="Az átló a téglalap két szomszédos oldalával derékszögű háromszöget alkot"
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `**1. A derékszögű háromszög felismerése:**
A téglalap két szomszédos oldala ($10\\text{ cm}$ és $b$) merőleges egymásra, az átló ($26\\text{ cm}$) pedig a derékszögű háromszög átfogója.`,
      },
      {
        text: `**2. A hiányzó befogó kiszámítása:**
$$b^2 = 26^2 - 10^2 = 676 - 100 = 576$$
$$b = \\sqrt{576} = \\mathbf{24\\text{ cm}}$$
*(Megjegyzés: az $5; 12; 13$-as számhármas kétszerese: $10; 24; 26$. ✓)*`,
      },
    ],
    answer: `A téglalap másik oldala $24\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Rombusz második átlójának meghatározása',
    difficulty: 2,
    basedOn: 'Alkalmazás téglalapban és rombuszban',
    problem: `Egy rombusz oldala $13\\text{ cm}$, egyik átlója $10\\text{ cm}$. Mekkora a rombusz másik átlója?`,
    figure: (
      <RhombusDiagonalsFigure
        title="Rombusz adott oldallal és egyik átlóval"
        sideLabel="13 cm"
        halfELabel="5 cm"
        halfFLabel="f/2 = ?"
        diagNote="e = 10 cm  ⇒  e/2 = 5 cm"
        footer="Ne feledd: előbb a félátlót kapod meg, a végén szorozz 2-vel!"
        maxWidth={390}
      />
    ),
    steps: [
      {
        text: `**1. Az ismert átló felezése:**
A rombusz átlói merőlegesen felezik egymást, így az egyik félátló hossza:
$$\\frac{e}{2} = \\frac{10}{2} = 5\\text{ cm}$$`,
      },
      {
        text: `**2. A másik félátló kiszámítása:**
A keletkező derékszögű háromszögben az átfogó a rombusz oldala ($a = 13\\text{ cm}$), az egyik befogó $5\\text{ cm}$:
$$\\left(\\frac{f}{2}\\right)^2 = 13^2 - 5^2 = 169 - 25 = 144$$
$$\\frac{f}{2} = \\sqrt{144} = 12\\text{ cm}$$`,
      },
      {
        text: `**3. A teljes másik átló:**
$$f = 2 \\cdot 12 = \\mathbf{24\\text{ cm}}$$`,
      },
    ],
    answer: `A rombusz másik átlója $24\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Falnak támasztott létra elcsúszása',
    difficulty: 2,
    basedOn: 'A Pitagorasz-tétel és a derékszögű háromszög oldalai',
    problem: `Egy $5\\text{ m}$ hosszú létrát a függőleges falnak támasztunk úgy, hogy a létra alja $3\\text{ m}$-re van a faltól.
a) Milyen magasra ér fel a létra teteje a falon?
b) Ha a létra teteje $1\\text{ m}$-rel lejjebb csúszik a falon, hány méterre kerül a létra alja a faltól?`,
    figure: (
      <LadderWallFigure
        title="Falnak támasztott 5 m-es létra"
        ladderLabel="5 m"
        groundLabel="3 m"
        wallLabel="h = ?"
        footer="A fal és a talaj derékszöget zár be, a létra az átfogó"
        maxWidth={370}
      />
    ),
    steps: [
      {
        text: `**a)** A fal, a talaj és a létra egy derékszögű háromszöget alkot, amelynek átfogója a létra ($5\\text{ m}$), egyik befogója pedig a talajon mért távolság ($3\\text{ m}$). A falon elért $h$ magasság:
$$h = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16} = \\mathbf{4\\text{ m}}$$`,
      },
      {
        text: `**b)** Ha a létra teteje $1\\text{ m}$-rel lejjebb csúszik, akkor az új magasság a falon: $4 - 1 = 3\\text{ m}$. A létra hossza továbbra is $5\\text{ m}$, így az új faltávolság ($d$):
$$d = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\mathbf{4\\text{ m}}$$`,
      },
    ],
    answer: `a) $4\\text{ m}$ magasra ér fel; b) $4\\text{ m}$-re kerül a faltól.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Egyenlő szárú és szabályos háromszög magasságszakasza',
    difficulty: 3,
    basedOn: 'Alkalmazás egyenlő szárú háromszögben és egyenlő szárú trapézban',
    problem: `a) Egy egyenlő szárú háromszög alapja $16\\text{ cm}$, a szárak közötti csúcsból az alapra húzott merőleges magasságszakasza $15\\text{ cm}$. Mekkora a háromszög szára?
b) Mennyi egy $8\\text{ cm}$ oldalú szabályos háromszög magasságszakaszának hossza? (Add meg pontos gyökös alakban!)`,
    figure: (
      <IsoscelesHeightFigure
        variant="triangle"
        title="Egyenlő szárú háromszög bontása az a) feladathoz"
        legLabel="b = ?"
        baseLabel="16 cm"
        heightLabel="15 cm"
        halfBaseLabel="8 cm"
        footer="Az alapot felezi a merőleges szakasz: 16 / 2 = 8 cm"
        maxWidth={390}
      />
    ),
    steps: [
      {
        text: `**a)** A merőleges szakasz felezi a $16\\text{ cm}$-es alapot, így a fél alap hossza $\\frac{16}{2} = 8\\text{ cm}$. A keletkező derékszögű háromszög két befogója $8\\text{ cm}$ és $15\\text{ cm}$, az átfogó pedig a szár ($b$):
$$b = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = \\mathbf{17\\text{ cm}}$$`,
      },
      {
        text: `**b)** A $8\\text{ cm}$ oldalú szabályos háromszögben a szár $8\\text{ cm}$, a fél alap $\\frac{8}{2} = 4\\text{ cm}$. Így a magasságszakasz:
$$m = \\sqrt{8^2 - 4^2} = \\sqrt{64 - 16} = \\sqrt{48} = \\sqrt{16 \\cdot 3} = \\mathbf{4\\sqrt{3}\\text{ cm}}$$`,
      },
    ],
    answer: `a) A szár $17\\text{ cm}$; b) A szabályos háromszög magasságszakasza $4\\sqrt{3}\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlő szárú trapéz szárhossza',
    difficulty: 3,
    basedOn: 'Alkalmazás egyenlő szárú háromszögben és egyenlő szárú trapézban',
    problem: `Egy egyenlő szárú trapéz két párhuzamos alapja $22\\text{ cm}$ és $10\\text{ cm}$, az alapok közötti merőleges magasságszakasz hossza $8\\text{ cm}$. Mekkora a trapéz szára?`,
    figure: (
      <IsoscelesHeightFigure
        variant="trapezoid"
        title="Egyenlő szárú trapéz adott alapokkal és magasságszakasszal"
        legLabel="b = ?"
        baseLabel="22 cm"
        topBaseLabel="10 cm"
        heightLabel="8 cm"
        halfBaseLabel="(22 − 10) / 2 = 6 cm"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**1. A két szélső derékszögű háromszög alsó befogójának kiszámítása:**
A rövidebb ($10\\text{ cm}$-es) alap két végpontjából merőlegeseket bocsátunk a hosszabb ($22\\text{ cm}$-es) alapra. A középső szakasz $10\\text{ cm}$, a maradék $22 - 10 = 12\\text{ cm}$ pedig két egyenlő részre oszlik:
$$x = \\frac{22 - 10}{2} = \\frac{12}{2} = 6\\text{ cm}$$`,
      },
      {
        text: `**2. A szár kiszámítása Pitagorasz-tétellel:**
A szélső derékszögű háromszög befogói $6\\text{ cm}$ és $8\\text{ cm}$, átfogója a trapéz szára ($b$):
$$b = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$$`,
      },
    ],
    answer: `Az egyenlő szárú trapéz szára $10\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Láncolt derékszögű háromszögek (közös oldal)',
    difficulty: 3,
    basedOn: 'A Pitagorasz-tétel és a derékszögű háromszög oldalai',
    problem: `Az $ABC$ derékszögű háromszögben a $B$ csúcsnál van derékszög, $AB = 6\\text{ cm}$ és $BC = 8\\text{ cm}$. Az $AC$ oldalra kívülről ráillesztjük az $ACD$ derékszögű háromszöget úgy, hogy a derékszög a $C$ csúcsnál van, és $CD = 24\\text{ cm}$. Hány centiméter az $AD$ szakasz?`,
    steps: [
      {
        text: `**1. Az első derékszögű háromszög ($ABC$) átfogója:**
Mivel a derékszög $B$-nél van, $AC$ az átfogó:
$$AC = \\sqrt{AB^2 + BC^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ cm}$$`,
      },
      {
        text: `**2. A második derékszögű háromszög ($ACD$) átfogója:**
Az $ACD$ háromszögben a derékszög $C$-nél van, így $AC = 10\\text{ cm}$ és $CD = 24\\text{ cm}$ befogók, a keresett $AD$ pedig átfogó:
$$AD = \\sqrt{AC^2 + CD^2} = \\sqrt{10^2 + 24^2} = \\sqrt{100 + 576} = \\sqrt{676} = \\mathbf{26\\text{ cm}}$$`,
      },
    ],
    answer: `Az $AD$ szakasz hossza $26\\text{ cm}$.`,
  },

  // ── Tipikus hibák és tippek ────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A négyzetgyökvonás elmaradása a számolás végén',
    wrong: `„A befogók $3\\text{ cm}$ és $4\\text{ cm}$, tehát $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, így az átfogó $25\\text{ cm}$.”`,
    why: `A Pitagorasz-tétel az oldalak **négyzetei** közötti összefüggést adja meg ($c^2$-et kapunk meg először, nem $c$-t)!`,
    right: `Mindig vond ki a négyzetgyököt az utolsó lépésben: $c^2 = 25 \\implies c = \\sqrt{25} = \\mathbf{5\\text{ cm}}$.`,
  },
  {
    type: 'mistake',
    title: 'A négyzet átlójának összekeverése az oldalhosszal',
    wrong: `„Ha egy négyzet átlója $10\\text{ cm}$, akkor az oldala $10\\sqrt{2}\\text{ cm}$.”`,
    why: `Az átló mindig **hosszabb** az oldalnál ($d = a\\sqrt{2}$), tehát ha az átlóból keressük az oldalt, **osztani** kell $\\sqrt{2}$-vel, nem szorozni!`,
    right: `$a^2 + a^2 = 10^2 \\implies 2a^2 = 100 \\implies a^2 = 50 \\implies a = \\sqrt{50} = \\mathbf{5\\sqrt{2}\\text{ cm}}$.`,
  },
  {
    type: 'tip',
    title: 'Egyszerűsíts pitagoraszi számhármasra nagy számoknál!',
    body: `Ha például $21\\text{ cm}$-es és $28\\text{ cm}$-es befogókkal találkozol, ne négyzetelj nagy számokkal: vedd észre, hogy mindkettő osztható $7$-tel ($21 = 7 \\cdot 3$, $28 = 7 \\cdot 4$)! A $3; 4; 5$ alap számhármasból azonnal látszik, hogy az átfogó $7 \\cdot 5 = \\mathbf{35\\text{ cm}}$.`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi mintafeladat — Téglalap és rombusz közös átlóval',
    points: 5,
    problem: `Egy $ABCD$ téglalap oldalai $AB = 15\\text{ cm}$ és $BC = 8\\text{ cm}$.
a) Hány centiméter az $AC$ átló?
b) Egy $PQRS$ rombusz két átlója $PR = 18\\text{ cm}$ és $QS = 24\\text{ cm}$. Mekkora a rombusz oldala?
c) Alkothat-e derékszögű háromszöget az $a)$ és $b)$ részben kapott két szakasz ($AC$ és a rombusz oldala), valamint a téglalap $BC = 8\\text{ cm}$-es oldala? Indokold meg a válaszodat!`,
    steps: [
      {
        text: `**a)** Az $ABC$ derékszögű háromszögben a derékszög $B$-nél van, így az $AC$ átló:
$$AC = \\sqrt{15^2 + 8^2} = \\sqrt{225 + 64} = \\sqrt{289} = \\mathbf{17\\text{ cm}}$$`,
      },
      {
        text: `**b)** A rombusz félátlói: $\\frac{18}{2} = 9\\text{ cm}$ és $\\frac{24}{2} = 12\\text{ cm}$. A rombusz oldala:
$$a = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = \\mathbf{15\\text{ cm}}$$`,
      },
      {
        text: `**c)** A három szakasz hossza: $8\\text{ cm},\\ 15\\text{ cm},\\ 17\\text{ cm}$. A leghosszabb szakasz $17\\text{ cm}$. A két rövidebb oldal négyzetösszege:
$$8^2 + 15^2 = 64 + 225 = 289 = 17^2$$
Mivel a két rövidebb oldal négyzetének összege egyenlő a leghosszabb oldal négyzetével, a Pitagorasz-tétel megfordítása alapján **igen, derékszögű háromszöget alkotnak** (a derékszög a $17\\text{ cm}$-es oldallal szemben van).`,
      },
    ],
    answer: `a) $17\\text{ cm}$; b) $15\\text{ cm}$; c) Igen, mert $8^2 + 15^2 = 17^2$.`,
    scoring: [
      `a) 2 pont: 1 pont a Pitagorasz-tétel helyes felírásáért, 1 pont a pontos eredményért ($17\\text{ cm}$).`,
      `b) 2 pont: 1 pont a félátlók ($9\\text{ cm}$ és $12\\text{ cm}$) használatáért, 1 pont a helyes oldalhosszért ($15\\text{ cm}$).`,
      `c) 1 pont a helyes döntésért és az $8^2 + 15^2 = 17^2$ egyenlőséggel adott indoklásért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Felvételi mintafeladat — Egyenlő szárú trapéz és átlója',
    points: 6,
    problem: `Az $ABCD$ egyenlő szárú trapéz párhuzamos alapjai $AB = 20\\text{ cm}$ és $CD = 8\\text{ cm}$, a két szára $AD = BC = 10\\text{ cm}$.
a) Hány centiméter a trapéz $C$ csúcsából az $AB$ alapra bocsátott $CT$ merőleges szakasz talppontjának a $B$ csúcstól mért távolsága ($TB$)?
b) Számítsd ki a trapéz magasságszakaszának ($CT$) hosszát!
c) Hány centiméter a trapéz $AC$ átlója?`,
    figure: (
      <IsoscelesHeightFigure
        variant="trapezoid"
        title="ABCD egyenlő szárú trapéz vázlata"
        legLabel="10 cm"
        baseLabel="20 cm"
        topBaseLabel="8 cm"
        heightLabel="CT = ?"
        halfBaseLabel="TB = ?"
        footer="A C csúcsból induló CT merőleges T₂ helyén segít az AC átló kiszámításában is"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** A $D$ és $C$ csúcsból az $AB$-re bocsátott merőlegesek középen egy $8\\text{ cm}$-es szakaszt fognak közre, a két szélső darab pedig egyenlő:
$$TB = \\frac{AB - CD}{2} = \\frac{20 - 8}{2} = \\frac{12}{2} = \\mathbf{6\\text{ cm}}$$`,
      },
      {
        text: `**b)** A $CTB$ derékszögű háromszögben a derékszög $T$-nél van, így $BC = 10\\text{ cm}$ az átfogó és $TB = 6\\text{ cm}$ az egyik befogó:
$$CT = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = \\mathbf{8\\text{ cm}}$$`,
      },
      {
        text: `**c)** Az $ATC$ derékszögű háromszögben a derékszög szintén $T$-nél van! Az $AT$ befogó hossza:
$$AT = AB - TB = 20 - 6 = 14\\text{ cm}$$
A $CT$ befogó $8\\text{ cm}$, így az $AC$ átló:
$$AC = \\sqrt{14^2 + 8^2} = \\sqrt{196 + 64} = \\sqrt{260} = \\sqrt{4 \\cdot 65} = \\mathbf{2\\sqrt{65}\\text{ cm}}$$`,
      },
    ],
    answer: `a) $TB = 6\\text{ cm}$; b) $CT = 8\\text{ cm}$; c) $AC = \\sqrt{260} = 2\\sqrt{65}\\text{ cm}$.`,
    scoring: [
      `a) 1 pont a helyes szakaszszámításért ($TB = 6\\text{ cm}$).`,
      `b) 2 pont: 1 pont a $CTB$ háromszögben felírt Pitagorasz-tételért, 1 pont a $CT = 8\\text{ cm}$ eredményért.`,
      `c) 3 pont: 1 pont az $AT = 14\\text{ cm}$ meghatározásáért, 1 pont az $ATC$ háromszögben felírt egyenletért, 1 pont a pontos gyökös eredményért ($2\\sqrt{65}\\text{ cm}$ vagy $\\sqrt{260}\\text{ cm}$).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha át szeretnéd ismételni a Pitagorasz-tétel képleteit, a gyakori számhármasokat vagy a négyszögekre vonatkozó összefüggéseket, térj vissza a Tananyag fülre.`,
  },
];
