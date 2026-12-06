import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleInvarianceScalingFigure,
  AreaScalingFigure,
  CongruenceCompositionFigure,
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

const SUMMARY_HATODIK = [
  `**Egybevágó alakzatok:** az alakjuk és a méretük is pontosan megegyezik — minden megfelelő oldaluk és szögük egyenlő, eltolással, elforgatással vagy átfordítással fedésbe hozhatók.`,
  `**Nagyítás és kicsinyítés négyzethálón:** minden oldal hosszát (és a vízszintes/függőleges rácslépéseket) ugyanazzal a nagyítási szorzóval szorozzuk vagy osztjuk.`,
  `**A szögek soha nem változnak:** kétszeres nagyításnál és felére kicsinyítésnél is pontosan ugyanazok maradnak a szögek (a derékszög mindig $90^\\circ$ marad).`,
  `**Kerület és terület:** $n$-szeres nagyításnál az oldalak és a kerület **$n$-szeresére** nőnek, a lefedett kis négyzetek száma (a terület) viszont **$n \\cdot n$-szeresére** nő ($2\\times$-nél $4$-szeres, $3\\times$-nál $9$-szeres). Felére kicsinyítésnél a terület a negyedére csökken.`,
  `**Méretarány:** az $1 : 100$ lépték azt jelenti, hogy $1\\text{ cm}$ a rajzon $100\\text{ cm} = 1\\text{ m}$ a valóságban; mindig figyelj a mértékegységek átváltására!`,
];

const SUMMARY_NYOLCADIK = [
  `**Egybevágóság:** két alakzat egybevágó, ha egybevágósági transzformációk (tengelyes tükrözés, eltolás, középpontos tükrözés, forgatás) egymásutánjával egymásba vihetők; ezek távolság-, szög-, kerület- és területtartók.`,
  `**Háromszögek egybevágóságának alapesetei:** OOO (három oldal), OSO (két oldal és a közbezárt szög), SOS (egy oldal és a rajta fekvő két szög), OOSz (két oldal és a nagyobbikkal szemközti szög).`,
  `**Hasonlósági arány ($k$ vagy $\\lambda$):** nagyításkor $k > 1$, kicsinyítéskor $0 < k < 1$, egybevágóságnál $k = 1$; a szögek **soha nem változnak**.`,
  `**Hosszak, kerület és terület:** ha az oldalak aránya $k$, akkor minden hosszúság és a kerület **$k$-szoros** ($K' = k \\cdot K$), a terület viszont **$k^2$-szeres** ($T' = k^2 \\cdot T$).`,
  `**Százalékos oldalváltozás és méretarány:** $+20\\%$ oldal-növelésnél $k = 1{,}2$, a terület $1{,}2^2 = 1{,}44$-szeres ($+44\\%$); $1 : n$ méretaránynál a hosszak $n$-szeresek, a valódi terület $n^2$-szeres.`,
];

/**
 * 8.5 Egybevágóság, nagyítás és kicsinyítés – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egybevagosagTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin gyakran szerepelnek négyzethálós és alaprajzos feladatok, amelyekben el kell döntened, hogy két alakzat **egybevágó-e**, egy alakzatot **nagyítanod vagy kicsinyítened** kell, illetve ki kell számolnod, hogyan változnak a **szögek, a kerület, a terület** és a **méretarányos távolságok**. A legfontosabb kulcs, hogy pontosan lásd: mi változik meg, és mi marad változatlan.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az **egybevágóság** és a **nagyítás–kicsinyítés** több klasszikus kérdéstípusban is visszaköszön: az egybevágósági transzformációk közös tulajdonságai, a **háromszögek egybevágóságának alapesetei**, a **hasonlósági arány ($k$ vagy $\\lambda$)** hatása a hosszak, a kerület ($K' = k \\cdot K$) és a terület ($T' = k^2 \\cdot T$) változására, valamint a **térképes és makettes méretarány-feladatok**.`,
  },

  // ══════════════════════════════════════════════════════════════
  // 1. EGYBEVÁGÓSÁG (6. osztály + 8. osztály külön szekció)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', levels: HATODIK, title: 'Egybevágó alakzatok felismerése' },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Egybevágó alakzatok',
    body: `Két síkbeli alakzat **egybevágó**, ha pontosan **azonos az alakjuk és a méretük**. Ez azt jelenti, hogy ha az egyiket képzeletben kivágnánk papírból, akkor elcsúsztatással, elforgatással vagy átfordítással (tengelyes tükrözéssel) hézagmentesen rá tudnánk fektetni a másikra.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CongruentShapesGridFigure mode="theory" />,
    caption:
      "Az F és az F' háromszög elforgatva és máshová helyezve áll, mégis egybevágók: befogóik 3 és 4 egység hosszúak, derékszögük megmaradt.",
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Az egybevágó alakzatok jellemzői',
    body: `Ha két alakzat egybevágó, akkor teljesül rájuk:
- Minden megfelelő **oldaluk egyenlő** hosszú.
- Minden megfelelő **szögük egyenlő** nagyságú (például a $90^\\circ$-os derékszög a másik alakzatban is $90^\\circ$).
- A **kerületük** és a **területük** (a lefedett kis négyzetek száma) is pontosan megegyezik.`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Eltérő helyzetű vagy azonos területű alakzatok összekeverése',
    wrong: `„Ez a két alakzat egyaránt $4$ kis négyzetből áll, ezért biztosan egybevágóak — a másik kettő viszont nem egy irányba néz, tehát nem lehetnek egybevágók.”`,
    why: `Az azonos terület önmagában nem elég: egy $1 \\times 4$-es csík és egy $2 \\times 2$-es négyzet területe egyaránt $4$ négyzetegység, mégsem fedik le egymást! Másrészt ha egy alakzatot elforgatunk vagy megfordítunk, az alakja és a mérete változatlan marad.`,
    right: `Mindig ellenőrizd egyszerre az oldalak hosszát és a szögeket (vagy képzeld el, hogy a papírlapból kivágva, elforgatva vagy átfordítva egymásra tehetők-e).`,
  },

  { type: 'section', levels: NYOLCADIK, title: 'Az egybevágóság mint transzformációk egymásutánja' },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Egybevágóság és egybevágósági transzformációk',
    body: `Két síkbeli alakzat **egybevágó** ($F \\cong F'$), ha van olyan **egybevágósági transzformáció** — vagyis tengelyes tükrözés, eltolás, középpontos tükrözés, forgatás, illetve ezek egymásutánja —, amely az egyik alakzatot pontosan a másikba viszi át.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CongruenceCompositionFigure />,
    caption:
      'Az ABC háromszögből a t tengelyre való tükrözéssel, majd a v vektorral való eltolással kapjuk az A₂B₂C₂ háromszöget — ezért ABC és A₂B₂C₂ egybevágók.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az egybevágósági transzformációk közös tulajdonságai',
    body: `Minden egybevágósági transzformációra (és ezek tetszőleges egymásutánjára is) teljesül:
- **Távolságtartó:** minden szakasz hossza változatlan ($A'B' = AB$).
- **Szögtartó:** minden szög nagysága változatlan marad.
- **Terület- és kerülettartó:** a kerület és a terület is pontosan egyenlő marad.
- **Egyenes- és párhuzamosságtartó:** egyenes képe egyenes, párhuzamosoké párhuzamos, merőlegeseké merőleges.
- **Körüljárási irány:** az eltolás, a forgatás és a középpontos tükrözés **megtartja**, a tengelyes tükrözés **megfordítja** a körüljárást. (Páros sok tengelyes tükrözés egymás után ismét megtartja az eredeti körüljárást.)

| Transzformáció | Távolság és szög | Kerület és terület | Körüljárási irány |
|---|---|---|---|
| **Tengelyes tükrözés** | változatlan | változatlan | **megfordul** |
| **Középpontos tükrözés** | változatlan | változatlan | **megmarad** |
| **Eltolás** | változatlan | változatlan | **megmarad** |
| **Forgatás** | változatlan | változatlan | **megmarad** |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Ellentétes körüljárás miatt kizárja az egybevágóságot',
    wrong: `„Az $ABC$ és az $A'B'C'$ háromszög tükörképei egymásnak, ezért ellentétes körüljárásúak — tehát nem egybevágók.”`,
    why: `A tengelyes tükrözés valóban ellentétes körüljárásúvá teszi az alakzatot, de ettől még az egyik legfontosabb **egybevágósági transzformáció**! Minden oldala és szöge egyenlő az eredetivel.`,
    right: `A síkon két ellentétes körüljárású, de megegyező oldalhosszúságú háromszög **egybevágó** (tengelyes tükrözéssel és esetleg eltolással vagy forgatással fedésbe hozhatók).`,
  },

  // ══════════════════════════════════════════════════════════════
  // 2. HÁROMSZÖGEK EGYBEVÁGÓSÁGÁNAK ALAPESETEI (8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', levels: NYOLCADIK, title: 'Háromszögek egybevágóságának alapesetei' },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Két háromszög egybevágóságának eldöntéséhez nem kell mind a hat adatukat (három oldalukat és három szögüket) összehasonlítani — elég **három megfelelő adat** egyenlőségét ellenőrizni a négy alapeset valamelyike alapján.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleCongruenceCasesFigure />,
    caption:
      'A háromszögek egybevágóságának négy alapesete: OOO, OSO, SOS és OOSz (két oldal és a nagyobbikkal szemközti szög).',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A négy egybevágósági alapeset (OOO, OSO, SOS, OOSz)',
    body: `Két háromszög biztosan **egybevágó**, ha teljesül rájuk az alábbiak valamelyike:

| Rövidítés | Megnevezés | Mit ellenőrzünk? |
|---|---|---|
| **OOO** | három oldal | Mindhárom megfelelő oldal hossza egyenlő ($a = a'$, $b = b'$, $c = c'$). |
| **OSO** | két oldal és a közbezárt szög | Két megfelelő oldal és az **általuk közbezárt szög** egyenlő. |
| **SOS** | egy oldal és két szög | Egy megfelelő oldal és a rajta fekvő két szög (vagy bármely két megfelelő szög) egyenlő. |
| **OOSz** | két oldal és a nagyobbikkal szemközti szög | Két megfelelő oldal és a **nagyobbik oldallal szemközti szög** egyenlő. |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Három szög (SSS) vagy a kisebbik oldallal szemközti szög nem elég!',
    wrong: `„Mindkét háromszög szögei $30^\\circ$, $60^\\circ$ és $90^\\circ$, tehát a két háromszög biztosan egybevágó.”`,
    why: `A három szög egyenlőségéből csak az következik, hogy a két háromszög **hasonló** (azonos alakú), de az egyik lehet kétszer vagy tízszer akkora, mint a másik! Ugyanígy két oldal és a **kisebbik** oldallal szemközti szög is két különböző háromszöget adhat.`,
    right: `Az egybevágósághoz legalább **egy oldal** egyenlősége is kell (OOO, OSO, SOS vagy OOSz a nagyobbik oldallal szemközti szöggel)!`,
  },

  // ══════════════════════════════════════════════════════════════
  // 3. NAGYÍTÁS ÉS KICSINYÍTÉS NÉGYZETHÁLÓN (6. + 8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', title: 'Alakzat nagyítása és kicsinyítése négyzethálón' },
  {
    type: 'definition',
    term: 'Nagyítás és kicsinyítés',
    body: `- **Nagyításkor** az alakzat minden oldalának hosszát ugyanazzal az $1$-nél nagyobb számmal **megszorozzuk** (például $2$-szeres nagyításkor minden oldal kétszer olyan hosszú lesz).
- **Kicsinyítéskor** az alakzat minden oldalának hosszát ugyanazzal a számmal **elosztjuk** (például felére kicsinyítéskor minden oldal a felére csökken).`,
  },
  {
    type: 'figure',
    figure: <GridScalingFigure mode="enlarge-2x" />,
    caption:
      'Kétszeres (2×) nagyítás négyzethálón: a 2 és 3 egység hosszú befogókból 4 és 6 egység hosszú befogók lesznek, a derékszög pedig megmarad.',
  },
  {
    type: 'figure',
    figure: <GridScalingFigure mode="reduce-half" />,
    caption: 'Felére (1/2) kicsinyítés: a 6×4-es téglalapból 3×2-es téglalap lesz.',
  },
  {
    type: 'tip',
    title: 'Hogyan rajzolj nagyított vagy kicsinyített ferdén futó szakaszt?',
    body: `Ha egy oldal ferde a négyzethálón, ne próbáld vonalzóval megtippelni a hosszát! Számold meg a két végpont közötti **vízszintes** és **függőleges** rácslépéseket (például $2$ lépés jobbra, $3$ lépés felfelé). Kétszeres nagyításkor mindkét lépésszámot duplázd meg ($4$ jobbra, $6$ fel), felére kicsinyítéskor pedig felezd el!`,
  },

  // ══════════════════════════════════════════════════════════════
  // 6. OSZTÁLY: ÖSSZEFOGLALÓ TÁBLÁZAT (meglévő szakaszcím megtartva!)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', levels: HATODIK, title: 'Mi változik és mi nem nagyításkor, kicsinyítéskor?' },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Változó és változatlan tulajdonságok négyzethálón',
    body: `A négyzethálós nagyítás és kicsinyítés során pontosan nyomon követhetjük, melyik mennyiség hogyan alakul:

| Tulajdonság | Egybevágóság | Kétszeres ($2\\times$) nagyítás | Háromszoros ($3\\times$) nagyítás | Felére ($1/2$) kicsinyítés |
|---|---|---|---|---|
| **Szögek** (pl. $90^\\circ$) | változatlan | **változatlan** | **változatlan** | **változatlan** |
| **Alakzat formája** | változatlan | **változatlan** | **változatlan** | **változatlan** |
| **Oldalak hossza** | változatlan | $2$-szeresére nő | $3$-szorosára nő | a felére csökken |
| **Kerület** | változatlan | $2$-szeresére nő | $3$-szorosára nő | a felére csökken |
| **Terület** (kis négyzetek száma) | változatlan | **$4$-szeresére nő** ($2 \\cdot 2$) | **$9$-szeresére nő** ($3 \\cdot 3$) | **a negyedére csökken** |`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Miért lesz négyszer annyi kis négyzet kétszeres nagyításkor?',
    body: `Képzelj el egy $1 \\times 1$-es kis négyzetet. Ha kétszeresére nagyítod, akkor $2$ egység széles és $2$ egység magas lesz, így már $2 \\cdot 2 = 4$ kis négyzet fér el benne! Háromszoros nagyításkor $3 \\cdot 3 = 9$ kis négyzet lesz belőle. Felére kicsinyítéskor pedig a $6 \\times 4$-es téglalapból ($24$ kis négyzet) $3 \\times 2$-es ($6$ kis négyzet) lesz — vagyis a terület $24 : 4 = 6$-ra, a negyedére csökkent.`,
  },

  // ══════════════════════════════════════════════════════════════
  // 4. HASONLÓSÁG ÉS HASONLÓSÁGI ARÁNY (8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', levels: NYOLCADIK, title: 'Nagyítás, kicsinyítés és a hasonlósági arány' },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Hasonlóság és hasonlósági arány (k vagy λ)',
    body: `Ha egy alakzatot egy adott arányban nagyítunk vagy kicsinyítünk (esetleg eltolunk, elforgatunk vagy tükrözünk is), a kapott alakzat az eredetihez **hasonló** ($F \\sim F'$). A $k > 0$ (gyakran $\\lambda$-val is jelölt) számot **hasonlósági aránynak** nevezzük: ha az eredeti oldal $a$, akkor a kép megfelelő oldala $a' = k \\cdot a$.
- **$k > 1$:** **nagyítás** (a kép nagyobb az eredetinél).
- **$0 < k < 1$:** **kicsinyítés** (a kép kisebb az eredetinél).
- **$k = 1$:** **egybevágóság** (minden méret változatlan marad).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SimilarTrianglesQuizFigure a1="3 cm" b1="4 cm" a2="9 cm" b2="12 cm" />,
    caption:
      'Két hasonló derékszögű háromszög k = 9/3 = 3 hasonlósági aránnyal: a másik befogó is pontosan 3-szorosára nő (4 cm → 12 cm).',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A hasonlósági arány kiszámítása',
    body: `A hasonlósági arányt két egymásnak megfelelő szakasz hányadosa adja meg:

$$
k = \\frac{\\text{kép megfelelő oldala}}{\\text{eredeti oldal}} = \\frac{a'}{a} = \\frac{b'}{b} = \\frac{c'}{c}
$$

A hasonlósági arány **minden megfelelő szakaszra** azonos: oldalakra, átlókra, magasságokra és körök sugarára is.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Ügyelj a viszonyítási irányra!',
    body: `Ha a $4\\text{ cm}$-es oldalú háromszögből $10\\text{ cm}$-es oldalú nagyított háromszög készül, a hasonlósági arány $k = \\frac{10}{4} = 2{,}5$. Ha azonban a $10\\text{ cm}$-esből kicsinyítjük a $4\\text{ cm}$-est, akkor $k = \\frac{4}{10} = 0{,}4$. Mindig figyeld meg, melyik alakzat az eredeti és melyik a kép!`,
  },

  // ══════════════════════════════════════════════════════════════
  // 5. A SZÖGEK VÁLTOZATLANSÁGA NAGYÍTÁSKOR (6. + 8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', title: 'A szögek változatlansága nagyításkor és kicsinyítéskor' },
  {
    type: 'text',
    body: `Akár kétszeresére nagyítunk, akár a harmadára kicsinyítünk egy sokszöget, az alakja megmarad — és az alakot pontosan a **belső szögek** határozzák meg. Ezért a nagyítás és a kicsinyítés **szögtartó**.`,
  },
  {
    type: 'figure',
    figure: <AngleInvarianceScalingFigure labelMode="hatodik" />,
    caption:
      'Kétszeres nagyításkor a befogók 3 cm → 6 cm és 4,3 cm → 8,6 cm arányban nőnek, de a 35°-os, 55°-os és 90°-os szögek egyetlen fokkal sem változnak.',
  },
  {
    type: 'rule',
    title: 'A szögek soha nem szorzódnak meg',
    body: `Nagyítás és kicsinyítés során **minden megfelelő szög változatlan** marad:
- Ha egy derékszögű háromszög hegyesszögei $35^\\circ$ és $55^\\circ$, akkor $2$-szeres vagy $5$-szörös nagyítás után is pontosan **$35^\\circ$, $55^\\circ$ és $90^\\circ$** maradnak.
- Egy háromszög belső szögeinek összege nagyítás után is $180^\\circ$, egy négyszögé továbbra is $360^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'A szögek megszorzása nagyításkor',
    wrong: `„Ha egy $30^\\circ$-os, $60^\\circ$-os és $90^\\circ$-os szögekkel rendelkező háromszöget kétszeresére nagyítunk, akkor a szögei is megduplázódnak: $60^\\circ$, $120^\\circ$ és $180^\\circ$ lesznek.”`,
    why: `Egy háromszög belső szögeinek összege nem lehet $360^\\circ$ — mindig $180^\\circ$ marad! A nagyítás kizárólag a **hosszúságokat** növeli, a **szögek nagyságát soha nem változtatja meg**.`,
    right: `Kétszeres nagyítás után a háromszög szögei pontosan **$30^\\circ$, $60^\\circ$ és $90^\\circ$** maradnak, csak az oldalhosszak duplázódnak meg.`,
  },

  // ══════════════════════════════════════════════════════════════
  // 6. KERÜLET ÉS OLDALHOSSZAK ARÁNYA (6. + 8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', title: 'Kerület és oldalhosszak aránya' },
  {
    type: 'text',
    body: `A kerület az oldalak hosszának összege. Ha minden oldalt ugyanazzal a számmal megszorzunk (vagy elosztunk), akkor az összegük — vagyis a **kerület** — is pontosan ugyanennyiszeresére változik.`,
  },
  {
    type: 'figure',
    figure: <PerimeterVsAreaComparisonFigure />,
    caption:
      'A 3×2-es téglalap kétszeres nagyításakor (6×4) a kerület 2-szeresére (10 → 20), a terület viszont 4-szeresére (6 → 24 kis négyzet) nő.',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Az oldalak és a kerület ugyanazzal a szorzóval változik',
    body: `Ha egy sokszöget $n$-szeresére nagyítunk (például $n = 2$ vagy $n = 3$), akkor:
- minden oldala **$n$-szeres** lesz,
- a kerülete is **$n$-szeres** lesz: $K' = n \\cdot K$.

Ha az oldalakat a felére ($\\frac{1}{2}$) vagy a harmadára ($\\frac{1}{3}$) kicsinyítjük, akkor a kerület is pontosan a felére, illetve a harmadára csökken!`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A kerület lineáris skálázása',
    body: `Ha két hasonló síkidom hasonlósági aránya $k$, akkor minden oldal $k$-szoros ($a' = k \\cdot a$, $b' = k \\cdot b$, ...), ezért a kerületük aránya is pontosan $k$:

$$
K' = a' + b' + c' + \\dots = k \\cdot (a + b + c + \\dots) = k \\cdot K
$$

Vagyis: $\\frac{K'}{K} = k$. Például ha egy sokszög minden oldalát $1{,}5$-szeresére nagyítjuk, a kerülete is pontosan $1{,}5$-szeresére nő.`,
  },

  // ══════════════════════════════════════════════════════════════
  // 7. TERÜLET NÉGYZETES ARÁNYA (8. osztály – meglévő szakaszcím!)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', levels: NYOLCADIK, title: 'Hosszak, kerület és terület változása nagyításkor' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A terület a hasonlósági arány négyzetével változik',
    body: `Ha egy síkidomot $k > 0$ hasonlósági aránnyal nagyítunk vagy kicsinyítünk, akkor a két dimenzió (pl. alap és magasság) **egyszerre** szorzódik $k$-val, ezért a terület **$k^2$-szeresére** változik:

$$
T' = k^2 \\cdot T \\qquad \\Longleftrightarrow \\qquad \\frac{T'}{T} = k^2
$$

| Átalakítás | Hasonlósági arány ($k$) | Oldalak és kerület ($k$) | Terület ($k^2$) |
|---|---|---|---|
| Kétszeres nagyítás | $k = 2$ | $2$-szeres | **$4$-szeres** ($2^2$) |
| Háromszoros nagyítás | $k = 3$ | $3$-szoros | **$9$-szeres** ($3^2$) |
| Felére kicsinyítés | $k = \\frac{1}{2}$ | $\\frac{1}{2}$-szeres | **$\\frac{1}{4}$-szeres** ($0{,}25\\times$) |
| $+20\\%$-os oldal-növelés | $k = 1{,}2$ | $+20\\%$ ($1{,}2\\times$) | **$+44\\%$** ($1{,}2^2 = 1{,}44\\times$) |
| $-10\\%$-os oldal-csökkentés | $k = 0{,}9$ | $-10\\%$ ($0{,}9\\times$) | **$-19\\%$** ($0{,}9^2 = 0{,}81\\times$) |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AreaScalingFigure mode="grid-squares" />,
    caption:
      'A k = 2 nagyításban 2² = 4, a k = 3 nagyításban 3² = 9 darab eredeti kis négyzet fér el.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AreaScalingFigure
        mode="quiz-area"
        leftLabel="T₁ = 10 cm²"
        scaleLabel="k = 3"
        rightLabel="T₂ = 90 cm²"
        ariaLabel="Két hasonló háromszög: 10 cm² területű háromszög 3-szoros nagyítása 90 cm² területű lesz"
      />
    ),
    caption: 'A k = 3 hasonlósági aránynál a terület 3² = 9-szeresére nő: 10 cm² · 9 = 90 cm².',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Visszafelé számolás: területarányból oldal- és kerületarány',
    body: `Ha két hasonló síkidom területének hányadosát ismered (például $T_2 : T_1 = 36 : 16 = \\frac{9}{4}$), akkor először vonj **négyzetgyököt**: $k = \\sqrt{\\frac{9}{4}} = \\frac{3}{2} = 1{,}5$. Ebből már rögtön adódik, hogy az oldalak és a kerület is $1{,}5$-szörösük!`,
  },

  // ══════════════════════════════════════════════════════════════
  // 8. MÉRETARÁNY: TÉRKÉP, ALAPRAJZ ÉS MAKETT (6. + 8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', title: 'Méretarány: térkép, alaprajz és makett' },
  {
    type: 'definition',
    term: 'Méretarány (1 : M)',
    body: `A térképek, alaprajzok és makettek a valóság **kicsinyített másai**. Az **$1 : M$** méretarány azt jelenti, hogy **$1$ egység a rajzon a valóságban $M$ ugyanolyan egységnek** felel meg (például $1 : 100$ esetén $1\\text{ cm}$ a tervrajzon $100\\text{ cm} = 1\\text{ m}$ a valóságban).`,
  },
  {
    type: 'figure',
    figure: <MapScaleFigure />,
    caption:
      'Az 1 : 50 000 méretarányú térképen 1 cm a valóságban 50 000 cm = 500 m, így 4 cm pontosan 2 km-nek felel meg.',
  },
  {
    type: 'rule',
    title: 'Hogyan számolj méretaránnyal? (2 alapirány)',
    body: `Az $1 : M$ méretaránynál mindig **azonos mértékegységben** számolj, majd válts át a kérdezett mértékegységre!

1. **Rajzról a valóságra (szorzás $M$-mel):**
   $$
   \\text{valóság} = \\text{rajz} \\cdot M
   $$
   *Példa:* $1 : 50\\,000$-es térképen $4\\text{ cm} \\to 4 \\cdot 50\\,000\\text{ cm} = 200\\,000\\text{ cm} = 2\\,000\\text{ m} = \\mathbf{2\\text{ km}}$.
2. **Valóságból a rajzra (osztás $M$-mel):**
   $$
   \\text{rajz} = \\frac{\\text{valóság}}{M}
   $$
   *Példa:* $1 : 100$-as alaprajzon egy $6\\text{ m} = 600\\text{ cm}$ hosszú fal $\\frac{600}{100} = \\mathbf{6\\text{ cm}}$ lesz.

| Méretarány | $1\\text{ cm}$ a rajzon a valóságban | Tipikus felhasználás |
|---|---|---|
| $1 : 100$ | $100\\text{ cm} = 1\\text{ m}$ | Lakás, szoba alaprajza |
| $1 : 1\\,000$ | $1\\,000\\text{ cm} = 10\\text{ m}$ | Utcarészlet, iskolaudvar |
| $1 : 50\\,000$ | $50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$ | Turistatérkép |
| $1 : 100\\,000$ | $100\\,000\\text{ cm} = 1\\,000\\text{ m} = 1\\text{ km}$ | Autóstérkép |`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Terület kiszámítása térképről vagy alaprajzról',
    body: `Ha $1 : 100$ méretarányú alaprajzon egy szoba területe $12\\text{ cm}^2$, a valóságban **nem** $100$-szor, hanem $100^2 = 10\\,000$-szer akkora: $12 \\cdot 10\\,000\\text{ cm}^2 = 120\\,000\\text{ cm}^2 = \\mathbf{12\\text{ m}^2}$! (Vagy előbb váltsd át az oldalakat méterbe, és úgy szorozd össze őket!)`,
  },

  // ══════════════════════════════════════════════════════════════
  // 9. TIPIKUS CSAPDÁK ÉS GYORS ELLENŐRZÉS (6. + 8. osztály)
  // ══════════════════════════════════════════════════════════════
  { type: 'section', title: 'Tipikus csapdák és gyors ellenőrzés' },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A területet is ugyanazzal a számmal szorozza, mint az oldalakat',
    wrong: `„Egy $6$ kis négyzetből álló alakzatot $3$-szorosára nagyítunk, akkor $6 \\cdot 3 = 18$ kis négyzetből fog állni.”`,
    why: `A nagyításnál az alakzat **szélessége is és magassága is** $3$-szorosára nő, ezért minden egyes kis négyzetből $3 \\cdot 3 = 9$ kis négyzet lesz!`,
    right: `A terület $3 \\cdot 3 = 9$-szeresére nő: $6 \\cdot 9 = \\mathbf{54}$ kis négyzetből áll a nagyított alakzat.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A területet is k-val szorozza, vagy a százalékos növekedést megduplázza',
    wrong: `„Ha egy négyzet vagy háromszög minden oldalát $20\\%$-kal megnöveljük, akkor a területe is $20\\%$-kal (vagy $2 \\cdot 20\\% = 40\\%$-kal) nő.”`,
    why: `A $+20\\%$ azt jelenti, hogy minden oldal $k = 1{,}2$-szeresére nő. A területnél mindkét irány (alap és magasság is) $1{,}2$-szeresére változik, ezért $T' = 1{,}2 \\cdot 1{,}2 \\cdot T = 1{,}44 \\cdot T$.`,
    right: `A terület aránya $k^2 = 1{,}2^2 = 1{,}44$, ami pontosan **$44\\%$-os területnövekedést** jelent!`,
  },
  {
    type: 'rule',
    title: '3 pontos gyors ellenőrző lista felvételi feladatokhoz',
    body: `Mielőtt leírod a végeredményt egy nagyítási, kicsinyítési vagy méretarány-feladatban, futtasd végig ezt a 3 kérdést:
1. **Szöget kérdez?** $\\to$ **Nem változik!** Soha ne szorozd és ne oszd meg a fokokat!
2. **Hosszat / kerületet vagy területet kérdez?** $\\to$ A hosszak és a kerület **egyszeresen** ($n$-szeres), a terület **négyzetesen** ($n \\cdot n$-szeres) változik!
3. **Méretaránynál jó a mértékegység?** $\\to$ $1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 1\\,000\\text{ m} = 100\\,000\\text{ cm}$ — mindig ellenőrizd a nullák számát!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy derékszögű háromszög befogói $3\\text{ cm}$ és $4\\text{ cm}$, egyik hegyesszöge $37^\\circ$. Kétszeresére nagyítjuk. Hány fokos lesz ebben a nagyított háromszögben a megfelelő hegyesszög?`,
        levels: HATODIK,
        options: ['$18{,}5^\\circ$', '$37^\\circ$', '$74^\\circ$'],
        correct: 1,
        feedback: `Nagyításkor a szögek nagysága **nem változik**, tehát a szög továbbra is **$37^\\circ$** marad.`,
      },
      {
        question: `Egy négyzetet a négyzethálón háromszorosára ($3\\times$) nagyítunk. Hányszor annyi kis négyzetet fed le a nagyított négyzet, mint az eredeti?`,
        levels: HATODIK,
        options: ['$3$-szor annyit', '$6$-szor annyit', '$9$-szer annyit'],
        correct: 2,
        feedback: `A szélessége is és a magassága is $3$-szorosára nő, így $3 \\cdot 3 = \\mathbf{9}$-szer annyi kis négyzetből áll.`,
      },
      {
        question: `Két alakzatról tudjuk, hogy egybevágók. Melyik állítás **IGAZ** rájuk?`,
        levels: HATODIK,
        options: [
          'Csak a területük egyenlő, a kerületük különböző is lehet',
          'Minden megfelelő oldaluk és szögük egyenlő, kerületük és területük is azonos',
          'Mindig pontosan ugyanabba az irányba kell állniuk a rajzon',
        ],
        correct: 1,
        feedback: `Az egybevágó alakzatok elforgatva vagy átfordítva is állhatnak, és minden oldaluk, szögük, kerületük és területük megegyezik.`,
      },
      {
        question: `Egy $1 : 100$ méretarányú szobaalaprajzon az asztal hossza $2{,}5\\text{ cm}$. Hány centiméter (illetve méter) hosszú az asztal a valóságban?`,
        options: ['$25\\text{ cm}$ ($0{,}25\\text{ m}$)', '$250\\text{ cm}$ ($2{,}5\\text{ m}$)', '$2\\,500\\text{ cm}$ ($25\\text{ m}$)'],
        correct: 1,
        feedback: `Az $1 : 100$ méretaránynál $100$-zal szorzunk: $2{,}5 \\cdot 100 = 250\\text{ cm} = \\mathbf{2{,}5\\text{ m}}$.`,
      },
      {
        question: `Két hasonló síkidom hasonlósági aránya $k = 3$. Hányszorosára nő a **területük**, illetve a **kerületük**?`,
        levels: NYOLCADIK,
        options: [
          'A kerület $3$-szorosára, a terület $9$-szeresére',
          'A kerület $9$-szeresére, a terület $3$-szorosára',
          'Mindkettő $3$-szorosára',
        ],
        correct: 0,
        feedback: `A kerület a hasonlósági aránnyal ($k = 3$), a terület pedig a négyzetével ($k^2 = 3^2 = 9$) szorzódik.`,
      },
      {
        question: `Melyik feltétel **NEM** garantálja két háromszög egybevágóságát?`,
        levels: NYOLCADIK,
        options: [
          'Mindhárom megfelelő oldaluk egyenlő (OOO)',
          'Két megfelelő oldaluk és a közbezárt szögük egyenlő (OSO)',
          'Mindhárom megfelelő szögük egyenlő (SSS)',
        ],
        correct: 2,
        feedback: `A három szög egyenlősége (SSS) csak **hasonlóságot** biztosít, egybevágóságot nem (az egyik háromszög lehet nagyobb a másiknál).`,
      },
      {
        question: `Melyik egybevágósági transzformáció fordítja meg az alakzat körüljárási irányát?`,
        levels: NYOLCADIK,
        options: ['Az eltolás', 'A forgatás', 'A tengelyes tükrözés'],
        correct: 2,
        feedback: `Az eltolás, a forgatás és a középpontos tükrözés megtartja, egyedül a **tengelyes tükrözés** fordítja meg a körüljárási irányt.`,
      },
      {
        question: `Egy téglalap oldalait $10\\%$-kal növeljük ($k = 1{,}1$). Hány százalékkal nő a területe?`,
        levels: NYOLCADIK,
        options: ['$10\\%$-kal', '$20\\%$-kal', '$21\\%$-kal'],
        correct: 2,
        feedback: `A területarány $k^2 = 1{,}1^2 = 1{,}21$, ami pontosan **$21\\%$-os** növekedést jelent.`,
      },
    ],
  },

  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön, hogyan jelennek meg az egybevágósági, nagyítási és méretarányos feladatok a felvételin!`,
  },
];
