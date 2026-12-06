import type { ExamType, LessonBlock } from '../../../types';
import {
  CompositeLShapeFigure,
  GridAreaPerimeterFigure,
  PackedRectanglesFigure,
  RectangleSquareBasicFigure,
  StaircasePerimeterFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Kerület ($K$):** az alakzatot körbefogó határvonal hossza. Négyzetrácson a külső **egységszakaszokat** számoljuk össze körben.`,
  `**Terület ($T$):** az alakzat belsejét kitöltő **egységnégyzetek** száma. Ha az oldalak $a$ és $b$ egység hosszúak, a belső négyzetek száma $a \\cdot b$.`,
  `**Téglalap és négyzet:** téglalapnál $K = 2 \\cdot (a + b)$, négyzetnél $K = 4 \\cdot a$. Négyzetnél $4$ egyforma oldal van, téglalapnál a szemközti oldalak egyenlők.`,
  `**Összetett rácsalakzatok:** ha két négyzetet vagy téglalapot összetolunk, a **területük összeadódik**, de a **kerületük kisebb lesz**, mert az összeérő belső élek eltűnnek a határról!`,
];

const SUMMARY_HATODIK = [
  `**Téglalap:** $K = 2 \\cdot (a + b) = 2a + 2b$, $T = a \\cdot b$. Hiányzó oldal területből: $b = T : a$; kerületből: előbb a félkerület $\\frac{K}{2} = a + b$, majd $b = \\frac{K}{2} - a$.`,
  `**Négyzet:** $K = 4a$, $T = a^2 = a \\cdot a$. Kerületből az oldal $a = K : 4$, területből keresd azt a számot, amelyet önmagával szorozva megkapod a területet!`,
  `**Összetett alakzatok két módszere:** **darabolás** (több téglalapra vágjuk és összeadjuk a területeket: $T = T_1 + T_2$) és **kiegészítés** (befoglaló nagy téglalapból kivonjuk a hiányzó részt: $T = T_{\\text{nagy}} - T_{\\text{kivágott}}$).`,
  `**Mértékegységek:** kerület és terület számolása előtt mindig váltsd az összes oldalt **azonos mértékegységbe**!`,
];

const SUMMARY_NYOLCADIK = [
  `**Darabolás és kiegészítés:** összetett derékszögű sokszögeknél válaszd a kevesebb lépést igénylő felbontást; figyelj a hiányzó vízszintes és függőleges szakaszok pontos kiszámítására.`,
  `**Lépcsős kerület vs. U-bemélyedés:** külső sarkokból kivágott „lépcsős” alakzat kerülete **megegyezik** a befoglaló téglalap kerületével ($K = 2(a+b)$). Belső U-alakú bemélyedés esetén viszont a két oldalfal hossza **többletet** ad ($K = 2(a+b) + 2d$).`,
  `**Oldalak skálázása:** ha egy téglalap mindkét oldalát $k$-szorosára növeljük, a kerülete **$k$-szorosára**, a területe viszont **$k^2$-szeresére** változik. Ha az egyik oldalt $+p\\%$-kal növeljük, a másikat $-p\\%$-kal csökkentjük, a terület mindig **csökken**!`,
  `**Egybevágó téglalapokból kirakott alakzatok:** a közös határok és a befoglaló oldalegyenlőségek alapján állíts fel kapcsolatot a kis téglalap $a$ és $b$ oldala között.`,
];

/**
 * 10.4 Kerület és terület: téglalap, négyzet, összetett alakzatok – ELMÉLET (Tananyag fül).
 */
export const keruletTeruletTheory: LessonBlock[] = [
  // ── Bevezetők ─────────────────────────────────────────────────────────────
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Képzelj el egy kiskertet: ha **kerítést** akarunk építeni köré, a kert **kerületét** mérjük meg, vagyis körbejárjuk a szélét. Ha viszont **füvesíteni** szeretnénk a belsejét, azt nézzük meg, hány négyzetlapnyi helyet foglal el — ez a **terület**. A 4. osztályos felvételin négyzetrács segítségével, egyszerű szorzásokkal és ötletes összerakós feladatokkal találkozol.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már biztosan számolunk a téglalap és a négyzet **kerület- és területképletével**, keresünk **hiányzó oldalt** megadott területből vagy kerületből, és megoldunk L-alakú, U-alakú, valamint kert-ösvény típusú **összetett feladatokat** darabolással és kiegészítéssel.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a téglalapokra és négyzetekre épülő síkgeometria már mélyebb összefüggéseket vizsgál: összetett derékszögű sokszögek területét és kerületét számoljuk **kivetítéssel**, vizsgáljuk, hogyan változik a kerület és a terület az **oldalak szorzásakor vagy százalékos módosításakor**, és egybevágó téglalapokból kirakott **szerkezeti rejtvényeket** oldunk meg.`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Kerület és terület a négyzetrácson',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Kerület és terület',
    body: `- A **kerület** (jele: $K$) az alakzatot körbefogó **határvonal hossza**. A négyzetrácson az alakzat külső élén haladó **egységszakaszokat** számoljuk össze!
- A **terület** (jele: $T$) az alakzat belsejének a nagysága. A négyzetrácson az alakzatot teljesen kitöltő **egységnégyzetek számát** jelenti.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <GridAreaPerimeterFigure variant="rect-compare" />,
    caption: 'A piros külső vonal mentén 16 egységszakasz van (kerület), belül pedig 15 kék négyzet (terület).',
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'Összekeveri a négyzetek és a határszakaszok számolását',
    wrong: `„Ez a saroknégyzet a szélén van, ezért egyszerre 1-et ér a kerületben is!”`,
    why: `A sarokban lévő négyzetnek **két** éle is kint van a határon, ezért a kerülethez **2** szakasszal járul hozzá, míg egy köztes külső négyzet csak 1-gyel.`,
    right: `Mindig külön számold a **külső szakaszokat** a kerülethez (érdemes egy kis vonalkával bejelölni minden végigjárt szakaszt), és külön a **belső négyzeteket** a területhez!`,
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'A téglalap és a négyzet kerülete és területe',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Téglalap és négyzet alapvető számításai',
    body: `- **Téglalap:** két hosszabb és két rövidebb oldala van ($a$ és $b$).
  - Kerülete: $K = a + b + a + b = 2 \\cdot (a + b)$.
  - Területe négyzetrácson: $a$ darab négyzet egy sorban, és $b$ darab sor egymás alatt, vagyis $T = a \\cdot b$ egységnégyzet.
- **Négyzet:** mind a négy oldala egyforma ($a$).
  - Kerülete: $K = 4 \\cdot a$.
  - Területe: $T = a \\cdot a$ egységnégyzet.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <RectangleSquareBasicFigure mode="both" widthLabel="a = 7 cm" heightLabel="b = 4 cm" squareLabel="a = 5 cm" />,
    caption: 'A téglalapnál két-két szemközti oldal egyenlő, a négyzetnél mind a négy oldal azonos hosszúságú.',
  },
  {
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Felező trükk téglalap kerületénél',
    body: `Ha adott egy téglalap kerülete, először oszd el **2-vel**! Így megkapod egy hosszabb és egy rövidebb oldal összegét ($a + b$). Például ha $K = 24\\text{ cm}$, akkor $a + b = 12\\text{ cm}$; ha az egyik oldal $7\\text{ cm}$, a másik $12 - 7 = 5\\text{ cm}$.`,
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Egyszerű összetett alakzatok a rácson',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Mi történik, ha négyzeteket vagy téglalapokat összetolunk?',
    body: `- A **terület** egyszerűen **összeadódik** (nem vész el egyetlen egységnégyzet sem, ha nem fedik át egymást).
- A **kerület** viszont **kisebb** lesz a különálló részek kerületeinek összegénél! Minden összeragasztott él **kétszer** tűnik el a külső határról (mindkét alakzatból egy-egy szakasz kerül belülre).`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <GridAreaPerimeterFigure variant="l-shape-grid" />,
    caption: 'Ennél a rácsos L-alakzatnál 11 egységnégyzet van belül (T = 11 cm²), körbejárva pedig 18 oldalszakasz (K = 18 cm).',
  },

  // ══════════════════════════════════════════════════════════
  // 6. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: HATODIK,
    title: 'A téglalap és a négyzet képletei, hiányzó oldal',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Képletek és visszafelé számítás',
    body: `| Síkidom | Kerület ($K$) | Terület ($T$) | Hiányzó oldal meghatározása |
|---|---|---|---|
| **Téglalap** ($a, b$) | $K = 2 \\cdot (a + b)$ | $T = a \\cdot b$ | $b = \\dfrac{T}{a}$, illetve $b = \\dfrac{K}{2} - a$ |
| **Négyzet** ($a$) | $K = 4 \\cdot a$ | $T = a^2 = a \\cdot a$ | $a = \\dfrac{K}{4}$, illetve melyik szám négyzete $T$? |`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <RectangleSquareBasicFigure mode="both" widthLabel="a = 8 cm" heightLabel="b = 5 cm" squareLabel="a = 6 cm" />,
    caption: 'Mindkét alakzat minden szöge derékszög (90°).',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Eltérő mértékegységek összeszorzása',
    wrong: `„Egy téglalap oldalai $a = 2\\text{ dm}$ és $b = 5\\text{ cm}$, tehát $T = 2 \\cdot 5 = 10\\text{ cm}^2$.”`,
    why: `A hosszúságok különböző mértékegységben vannak! Nem szorozhatunk decimétert centiméterrel átváltás nélkül.`,
    right: `Először válts mindent azonos egységbe: $2\\text{ dm} = 20\\text{ cm}$, így $T = 20 \\cdot 5 = \\mathbf{100\\text{ cm}^2}$ (vagy $2\\text{ dm} \\cdot 0{,}5\\text{ dm} = 1\\text{ dm}^2$).`,
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Összerakott téglalapok, kivágás és kiegészítés',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Két biztos módszer L- és U-alakzatokhoz',
    body: `1. **Darabolás (felosztás):** bontsd fel az alakzatot egymást nem átfedő téglalapokra (függőleges vagy vízszintes vágással). A teljes terület a részek összege:
$$T = T_1 + T_2.$$
2. **Kiegészítés (kivágás):** képzeld hozzá a hiányzó sarkot vagy belső részt, hogy egy nagy téglalapot kapj, majd vond ki a kivágott darabot:
$$T = T_{\\text{nagy}} - T_{\\text{kivágott}}.$$`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CompositeLShapeFigure mode="methods" />,
    caption: 'Az L-alakú síkidom területe kiszámítható két részre vágva (balra), vagy nagy téglalappá kiegészítve (jobbra).',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Hiányzó oldal kiszámítása összetett alakzaton',
    body: `Derékszögű L-alakzatnál a szemközti irányú szakaszok mindig összeadódnak: a **felső vízszintes** szakaszok összege egyenlő az **alsó teljes szélességgel**, a **jobb oldali függőleges** szakaszok összege pedig a **bal oldali teljes magassággal**!`,
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Keret, sétány és összeragasztott alakzatok',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Kert körüli ösvény és keretfeladatok',
    body: `Ha egy $a \\times b$ méretű virágágyás köré körben $d$ széles sétányt építünk, akkor a külső téglalap **mindkét** végen $d$-vel nő, vagyis:
- A külső hosszúság: $a + 2d$, a külső szélesség: $b + 2d$.
- A sétány területe: $T_{\\text{sétány}} = (a + 2d) \\cdot (b + 2d) - a \\cdot b$.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <CompositeLShapeFigure
        mode="garden-path"
        topW="8 m"
        rightH="5 m"
        bottomW="10 m (1 m-es ösvénnyel)"
        leftH="7 m"
      />
    ),
    caption: 'A 8 m × 5 m-es ágyás körüli 1 m széles ösvény külső méretei (8 + 2·1) m × (5 + 2·1) m = 10 m × 7 m.',
  },

  // ══════════════════════════════════════════════════════════
  // 8. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Összetett derékszögű sokszögek területe és kerülete',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Darabolás, kiegészítés és a lépcsős kerület elve',
    body: `Derékszögű sokszögek (L-, T-, U-, lépcsős alakzatok) vizsgálatakor két különböző szabály érvényes a kerületre:
1. **Sarokkivágás / lépcsős alakzat:** ha egy téglalap sarkából vagy több sarkából úgy vágunk ki darabokat, hogy minden visszaugró szakasz kifelé „kivetíthető” a befoglaló téglalap szélére, akkor **a kerület változatlan marad**: $K = 2(a + b)$! (Csak a terület csökken.)
2. **Belső (U-alakú) bemélyedés:** ha az oldal közepén vágunk be $d$ mélységű öblöt, a bemélyedés alja pótolja a kivágott szakaszt, de a **két függőleges (vagy vízszintes) oldalfal** pluszba kerül a határra, így $K = 2(a + b) + 2d$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <StaircasePerimeterFigure mode="staircase" widthLabel="12 cm" heightLabel="8 cm" />,
    caption: 'A lépcsős határ vízszintes és függőleges szakaszai pontosan kiadják a 12 cm × 8 cm-es befoglaló téglalap kerületét (40 cm).',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <StaircasePerimeterFigure mode="u-indent" widthLabel="12 cm" heightLabel="8 cm" indentLabel="3 cm" />,
    caption: 'U-bemélyedésnél a két 3 cm-es piros oldalfal megnöveli a kerületet: 40 + 2 · 3 = 46 cm.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A kerület és a terület változása az oldalak változásakor',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Arányos skálázás és százalékos oldalváltozás',
    body: `- **Egységes $k$-szoros nagyítás / kicsinyítés:** ha a téglalap mindkét oldalát (vagy a négyzet oldalát) $k$-szorosára változtatjuk ($a' = k \\cdot a$, $b' = k \\cdot b$):
  - A kerület **$k$-szorosára** változik: $K' = k \\cdot K$.
  - A terület **$k^2$-szeresére** változik: $T' = k^2 \\cdot T$.
- **Százalékos változás külön-külön:** ha az $a$ oldalt $p\\%$-kal növeljük ($1 + \\frac{p}{100}$), a $b$ oldalt $q\\%$-kal csökkentjük ($1 - \\frac{q}{100}$), akkor az új terület szorzója a két tényező **szorzata**:
$$\\frac{T'}{T} = \\left(1 + \\frac{p}{100}\\right) \\cdot \\left(1 - \\frac{q}{100}\\right).$$
Speciálisan ha $p = q$ (pl. $+20\\%$ és $-20\\%$), akkor $1{,}2 \\cdot 0{,}8 = 0{,}96$, vagyis a terület **$4\\%$-kal csökken**!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PackedRectanglesFigure mode="scaling-double" />,
    caption: 'Mindkét oldal kétszerezésekor 4 darab eredeti téglalap fér el az újban: T′ = 4·T.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összeadja a százalékos változásokat szorzás helyett',
    wrong: `„Ha a téglalap hosszát $20\\%$-kal növeljük, szélességét $20\\%$-kal csökkentjük, akkor $+20\\% - 20\\% = 0\\%$, tehát a terület nem változik.”`,
    why: `A terület az oldalak **szorzata**, nem az összege! A $20\\%$-kal megnövelt oldal $20\\%$-os csökkentése már a megnövelt alaphoz képest történik.`,
    right: `Mindig szorozd össze a szorzótényezőket: $1{,}2 \\cdot 0{,}8 = 0{,}96$, vagyis a terület **$4\\%$-kal csökken**!`,
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Egybevágó téglalapokból kirakott alakzatok',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A felvételi egyik kedvenc feladata, amikor több **egybevágó** téglalapból raknak össze egy nagy téglalapot vagy négyzetet. A kulcs mindig ugyanaz: keresd meg azt az élt, amely kétféleképpen is felírható a kis téglalap $a$ (hosszabb) és $b$ (rövidebb) oldalával!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PackedRectanglesFigure
        mode="packed-4-rect"
        labelA="b"
        labelB="b"
        outerLabel="a = 3b"
      />
    ),
    caption: 'Ha a felső fekvő téglalap hossza (a) pontosan 3 álló téglalap szélességével (3b) egyezik meg, azonnal adódik az a = 3b kapcsolat.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PackedRectanglesFigure
        mode="packed-square"
        labelA="belső: a − b"
        labelB="b"
        outerLabel="külső: a + b"
      />
    ),
    caption: 'Négy egybevágó téglalapból kirakott nagy négyzet oldala a + b, a középső kis négyzet oldala pedig a − b.',
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy négyzet oldala $6\\text{ cm}$. Mennyi a kerülete?`,
        levels: NEGYEDIK,
        options: ['$12\\text{ cm}$', '$24\\text{ cm}$', '$36\\text{ cm}$'],
        correct: 1,
        feedback: `A négyzetnek $4$ egyforma oldala van: $K = 4 \\cdot 6 = \\mathbf{24\\text{ cm}}$.`,
      },
      {
        question: `Két $3\\text{ cm}$ oldalú négyzetet egymás mellé teszünk úgy, hogy egy oldaluk pontosan összeér. Mennyi a kapott téglalap kerülete?`,
        levels: NEGYEDIK,
        options: ['$18\\text{ cm}$', '$24\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 0,
        feedback: `A kapott téglalap oldalai $6\\text{ cm}$ és $3\\text{ cm}$, így kerülete $K = 2 \\cdot (6 + 3) = \\mathbf{18\\text{ cm}}$ (a két összeérő $3\\text{ cm}$-es él belülre került).`,
      },
      {
        question: `Egy téglalap területe $54\\text{ cm}^2$, egyik oldala $9\\text{ cm}$. Mennyi a téglalap **kerülete**?`,
        levels: HATODIK,
        options: ['$15\\text{ cm}$', '$30\\text{ cm}$', '$27\\text{ cm}$'],
        correct: 1,
        feedback: `A másik oldal $b = 54 : 9 = 6\\text{ cm}$. Így a kerület $K = 2 \\cdot (9 + 6) = \\mathbf{30\\text{ cm}}$.`,
      },
      {
        question: `Egy $10\\text{ cm} \\times 6\\text{ cm}$-es téglalap egyik sarkából kivágunk egy $2\\text{ cm} \\times 2\\text{ cm}$-es négyzetet. Hogyan változik a **terület** és a **kerület**?`,
        levels: HATODIK,
        options: [
          'A terület $4\\text{ cm}^2$-rel csökken, a kerület változatlan marad.',
          'Mindkettő csökken.',
          'A terület csökken, a kerület $4\\text{ cm}$-rel nő.',
        ],
        correct: 0,
        feedback: `A terület $10 \\cdot 6 - 4 = 56\\text{ cm}^2$ lesz ($4\\text{ cm}^2$-rel kisebb), a sarokkivágás miatt viszont a két új belső szakasz pontosan pótolja a két kieső külsőt, így a kerület **változatlan** ($32\\text{ cm}$)!`,
      },
      {
        question: `Ha egy négyzet oldalát háromszorosára növeljük, hányszorosára nő a **területe**?`,
        levels: NYOLCADIK,
        options: ['$3$-szorosára', '$6$-szorosára', '$9$-szeresére'],
        correct: 2,
        feedback: `Mivel $T = a^2$, ha az oldal $3a$ lesz, akkor az új terület $(3a)^2 = 9a^2$, tehát **$9$-szeresére** nő.`,
      },
      {
        question: `Egy téglalap egyik oldalát $30\\%$-kal növeljük, a másikat $30\\%$-kal csökkentjük. Hogyan változik a területe?`,
        levels: NYOLCADIK,
        options: [
          'Nem változik',
          '$9\\%$-kal csökken',
          '$9\\%$-kal nő',
        ],
        correct: 1,
        feedback: `$1{,}3 \\cdot 0{,}7 = 0{,}91$, vagyis az új terület az eredeti $91\\%$-a — tehát **$9\\%$-kal csökken**.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a rácsos kerület- és területszámolós, valamint összetett alakzatos mintapéldákat!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a hiányzó oldalra, az L-alakú darabolásra és a kerti ösvényre épülő felvételi feladatokat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lépcsős kerületekkel, százalékos oldalváltozással és kirakós téglalapokkal foglalkozó mintapéldákat!`,
  },
];
