import type { ExamType, LessonBlock } from '../../../types';
import {
  AreaScalingFigure,
  CongruenceCompositionFigure,
  CongruentShapesGridFigure,
  GridScalingFigure,
} from './figures';

// Szintek (a 8.5 altéma csak a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Egybevágó alakzatok:** az alakjuk és a méretük is pontosan megegyezik — minden megfelelő oldaluk és szögük egyenlő, eltolással, elforgatással vagy átfordítással fedésbe hozhatók.`,
  `**Nagyítás és kicsinyítés:** négyzethálón minden oldal hosszát (és a vízszintes/függőleges rácslépéseket) ugyanazzal a számmal szorozzuk vagy osztjuk.`,
  `**A szögek soha nem változnak:** kétszeres nagyításnál és felére kicsinyítésnél is pontosan ugyanazok maradnak a szögek (a derékszög mindig $90^\\circ$ marad).`,
  `**Kerület és terület négyzethálón:** $2$-szeres nagyításnál az oldalak és a kerület $2$-szeresére nőnek, a lefedett kis négyzetek száma (a terület) viszont $2 \\cdot 2 = 4$-szeresére nő. Felére kicsinyítésnél a terület a negyedére ($1/4$-ére) csökken.`,
];

const SUMMARY_NYOLCADIK = [
  `**Egybevágóság:** két alakzat egybevágó, ha egybevágósági transzformációk (tengelyes tükrözés, eltolás, középpontos tükrözés, forgatás) egymásutánjával egymásba vihetők; ezek távolság-, szög- és területtartók.`,
  `**Körüljárási irány:** az eltolás, a középpontos tükrözés és a forgatás megtartja, a tengelyes tükrözés megfordítja a körüljárást (de a tükörkép ettől még egybevágó az eredetivel!).`,
  `**Hasonlósági arány ($k$):** nagyításkor $k > 1$, kicsinyítéskor $0 < k < 1$, egybevágóságnál $k = 1$. A szögek nem változnak.`,
  `**Hosszak, kerület és terület:** ha az oldalak aránya $k$, akkor minden hosszúság és a kerület **$k$-szoros**, a terület viszont **$k^2$-szeres** lesz ($T' = k^2 \\cdot T$).`,
  `**Százalékos oldalváltozás:** például $+20\\%$ oldal-növelésnél $k = 1{,}2$, így a terület $1{,}2^2 = 1{,}44$-szeresére ($+44\\%$-kal) nő; $-10\\%$ esetén $k = 0{,}9$, a terület $0{,}81$-szeresre ($-19\\%$-kal) csökken.`,
];

/**
 * 8.5 Egybevágóság, nagyítás és kicsinyítés – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egybevagosagTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin gyakran szerepelnek négyzethálós feladatok, amelyekben el kell döntened, hogy két alakzat **egybevágó-e**, illetve egy adott alakzatot **kétszeresére kell nagyítani** vagy a **felére kell kicsinyíteni**. A legfontosabb kulcs, hogy pontosan tudd: mi változik meg ilyenkor, és mi marad változatlan.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az **egybevágóság** és a **nagyítás–kicsinyítés** két alapvető összefüggés köré épül: az egybevágósági transzformációk közös tulajdonságai (különösen a távolság-, szög- és területtartás), valamint a **hasonlósági arány ($k$)** hatása a hosszak, a kerület és a terület változására.`,
  },

  // ══════════════════════════════════════════════════════════════
  // 6. OSZTÁLY ('6-osztaly')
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
    caption: 'Az F és az F\' háromszög elforgatva és máshová helyezve áll, mégis egybevágók: befogóik 3 és 4 egység hosszúak, derékszögük megmaradt.',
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

  { type: 'section', levels: HATODIK, title: 'Alakzat nagyítása és kicsinyítése négyzethálón' },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Nagyítás és kicsinyítés',
    body: `- **Nagyításkor** az alakzat minden oldalának hosszát ugyanazzal a számmal **megszorozzuk** (például $2$-szeres nagyításkor minden oldal kétszer olyan hosszú lesz).
- **Kicsinyítéskor** az alakzat minden oldalának hosszát ugyanazzal a számmal **elosztjuk** (például felére kicsinyítéskor minden oldal a felére csökken).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <GridScalingFigure mode="enlarge-2x" />,
    caption: 'Kétszeres (2×) nagyítás négyzethálón: a 2 és 3 egység hosszú befogókból 4 és 6 egység hosszú befogók lesznek, a derékszög pedig megmarad.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <GridScalingFigure mode="reduce-half" />,
    caption: 'Felére (1/2) kicsinyítés: a 6×4-es téglalapból 3×2-es téglalap lesz.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Hogyan rajzolj nagyított vagy kicsinyített ferdén futó szakaszt?',
    body: `Ha egy oldal ferde a négyzethálón, ne próbáld vonalzóval megtippelni a hosszát! Számold meg a két végpont közötti **vízszintes** és **függőleges** rácslépéseket (például $2$ lépés jobbra, $3$ lépés felfelé). Kétszeres nagyításkor mindkét lépésszámot duplázd meg ($4$ jobbra, $6$ fel), felére kicsinyítéskor pedig felezd el!`,
  },

  { type: 'section', levels: HATODIK, title: 'Mi változik és mi nem nagyításkor, kicsinyítéskor?' },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Változó és változatlan tulajdonságok',
    body: `A négyzethálós nagyítás és kicsinyítés során pontosan nyomon követhetjük, melyik mennyiség hogyan alakul:

| Tulajdonság | Egybevágóság | Kétszeres ($2\\times$) nagyítás | Felére ($1/2$) kicsinyítés |
|---|---|---|---|
| Szögek (pl. $90^\\circ$) | **változatlan** | **változatlan** | **változatlan** |
| Alakzat formája | **változatlan** | **változatlan** | **változatlan** |
| Oldalak hossza | változatlan | **$2$-szeresére nő** | **a felére csökken** |
| Kerület | változatlan | **$2$-szeresére nő** | **a felére csökken** |
| Terület (kis négyzetek száma) | változatlan | **$4$-szeresére nő** ($2 \\cdot 2$) | **a negyedére csökken** |`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A szögek megszorzása nagyításkor',
    wrong: `„Ha egy $30^\\circ$-os, $60^\\circ$-os és $90^\\circ$-os szögekkel rendelkező háromszöget kétszeresére nagyítunk, akkor a szögei is megduplázódnak: $60^\\circ$, $120^\\circ$ és $180^\\circ$ lesznek.”`,
    why: `Egy háromszög belső szögeinek összege nagyítás után is $180^\\circ$ marad! A nagyítás csak a **hosszúságokat** növeli meg, a **szögek nagyságát soha nem változtatja meg**.`,
    right: `Kétszeres nagyítás után a háromszög szögei pontosan $30^\\circ$, $60^\\circ$ és $90^\\circ$ maradnak, kizárólag az oldalhosszak duplázódnak meg.`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Miért lesz négyszer annyi kis négyzet kétszeres nagyításkor?',
    body: `Képzelj el egy $1 \\times 1$-es kis négyzetet. Ha kétszeresére nagyítod, akkor $2$ egység széles és $2$ egység magas lesz, így már $2 \\cdot 2 = 4$ kis négyzet fér el benne! Ugyanígy a fenti $6 \\times 4$-es téglalap ($24$ kis négyzet) felére kicsinyítve $3 \\times 2$-es ($6$ kis négyzet) lesz — vagyis a terület $24 : 4 = 6$-ra, a negyedére csökkent.`,
  },

  // ══════════════════════════════════════════════════════════════
  // 8. OSZTÁLY ('9-osztaly')
  // ══════════════════════════════════════════════════════════════
  { type: 'section', levels: NYOLCADIK, title: 'Az egybevágóság mint transzformációk egymásutánja' },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Egybevágóság és egybevágósági transzformációk',
    body: `Két síkbeli alakzat **egybevágó**, ha van olyan **egybevágósági transzformáció** — vagyis tengelyes tükrözés, eltolás, középpontos tükrözés, forgatás, illetve ezek egymásutánja —, amely az egyik alakzatot pontosan a másikba viszi át.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CongruenceCompositionFigure />,
    caption: 'Az ABC háromszögből a t tengelyre való tükrözéssel, majd a v vektorral való eltolással kapjuk az A₂B₂C₂ háromszöget — ezért ABC és A₂B₂C₂ egybevágók.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az egybevágósági transzformációk közös tulajdonságai',
    body: `Minden egybevágósági transzformációra (és ezek egymásutánjára is) teljesül:
- **Távolságtartó:** minden szakasz hossza változatlan ($A'B' = AB$).
- **Szögtartó:** minden szög nagysága változatlan marad.
- **Terület- és kerülettartó:** a kerület és a terület is pontosan egyenlő marad.
- **Egyenes- és párhuzamosságtartó:** egyenes képe egyenes, párhuzamosoké párhuzamos, merőlegeseké merőleges.
- **Körüljárási irány:** az eltolás, a forgatás és a középpontos tükrözés **megtartja**, a tengelyes tükrözés **megfordítja** a körüljárást. (Két tengelyes tükrözés egymás után ismét megtartja az eredeti körüljárást.)`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Ellentétes körüljárás miatt kizárja az egybevágóságot',
    wrong: `„Az $ABC$ és az $A'B'C'$ háromszög tükörképei egymásnak, ezért ellentétes körüljárásúak — tehát nem egybevágók.”`,
    why: `A tengelyes tükrözés valóban ellentétes körüljárásúvá teszi az alakzatot, de ettől még az egyik legfontosabb **egybevágósági transzformáció**! Minden oldala és szöge egyenlő az eredetivel.`,
    right: `A síkon két ellentétes körüljárású, de megegyező oldalhosszúságú háromszög **egybevágó** (tengelyes tükrözéssel és esetleg eltolással vagy forgatással fedésbe hozhatók).`,
  },

  { type: 'section', levels: NYOLCADIK, title: 'Nagyítás, kicsinyítés és a hasonlósági arány' },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Hasonlóság és hasonlósági arány (k)',
    body: `Ha egy alakzatot egy adott arányban nagyítunk vagy kicsinyítünk, a kapott alakzat az eredetihez **hasonló**. A $k > 0$ számot **hasonlósági aránynak** (nagyítási aránynak) nevezzük: ha az eredeti oldal $a$, akkor a kép megfelelő oldala $a' = k \\cdot a$.
- **$k > 1$:** **nagyítás** (a kép nagyobb az eredetinél).
- **$0 < k < 1$:** **kicsinyítés** (a kép kisebb az eredetinél).
- **$k = 1$:** **egybevágóság** (minden méret változatlan marad).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <GridScalingFigure mode="enlarge-2x" />,
    caption: 'A k = 2 arányú nagyítás minden oldalt megkétszerez, a derékszöget (és minden más szöget) pedig érintetlenül hagyja.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A hasonlósági arány kiszámítása és szögtartása',
    body: `A hasonlósági arányt két egymásnak megfelelő szakasz hányadosa adja meg:

$$
k = \\frac{\\text{kép megfelelő oldala}}{\\text{eredeti oldal}} = \\frac{a'}{a}
$$

Nagyítás és kicsinyítés során a **szögek nem változnak** (az eredeti és a hasonló alakzat megfelelő szögei egyenlők), míg minden megfelelő szakasz pontosan ugyanabban a $k$ arányban változik.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Ügyelj a viszonyítási irányra!',
    body: `Ha a $4\\text{ cm}$-es oldalú háromszögből $10\\text{ cm}$-es oldalú nagyított háromszög készül, a hasonlósági arány $k = \\frac{10}{4} = 2{,}5$. Ha azonban a $10\\text{ cm}$-esből kicsinyítjük a $4\\text{ cm}$-est, akkor $k = \\frac{4}{10} = 0{,}4$. Mindig figyeld meg, melyik alakzat az eredeti és melyik a kép!`,
  },

  { type: 'section', levels: NYOLCADIK, title: 'Hosszak, kerület és terület változása nagyításkor' },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A hosszak, a kerület és a terület skálázása',
    body: `Ha egy síkidomot $k > 0$ hasonlósági aránnyal nagyítunk vagy kicsinyítünk, akkor:
- Minden **hosszúság** (oldal, átló, magasság, kör sugara) **$k$-szorosára** változik: $a' = k \\cdot a$.
- A **kerület** is **$k$-szorosára** változik: $K' = k \\cdot K$.
- A **terület** a hasonlósági arány **négyzetével**, azaz **$k^2$-szeresére** változik: $T' = k^2 \\cdot T$.
- A **szögek** változatlanok maradnak ($1\\times$).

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
    caption: 'A k = 2 nagyításban 2² = 4, a k = 3 nagyításban 3² = 9 darab eredeti kis négyzet fér el.',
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
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Visszafelé számolás: területarányból oldal- és kerületarány',
    body: `Ha két hasonló síkidom területének hányadosát ismered (például $T_2 : T_1 = 36 : 16 = \\frac{9}{4}$), akkor először vonj **négyzetgyököt**: $k = \\sqrt{\\frac{9}{4}} = \\frac{3}{2} = 1{,}5$. Ebből már rögtön adódik, hogy az oldalak és a kerület is $1{,}5$-szörösük!`,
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
        question: `Egy négyzetet a négyzethálón kétszeresére nagyítunk. Hányszor annyi kis négyzetet fed le a nagyított négyzet, mint az eredeti?`,
        levels: HATODIK,
        options: ['$2$-szer annyit', '$4$-szer annyit', '$8$-szor annyit'],
        correct: 1,
        feedback: `A szélessége is és a magassága is $2$-szeresére nő, így $2 \\cdot 2 = \\mathbf{4}$-szer annyi kis négyzetből áll.`,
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
    body: `Most nézd meg a **Kidolgozott feladatok** fülön, hogyan jelennek meg az egybevágósági és nagyítási feladatok a felvételin!`,
  },
];
