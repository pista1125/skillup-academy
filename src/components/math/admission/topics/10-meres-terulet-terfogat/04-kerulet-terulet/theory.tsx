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

const SUMMARY_NEGYEDIK = [
  `**Kerület ($K$):** az alakzatot körbefogó határvonal hossza. Négyzetrácson a külső **egységszakaszokat** számoljuk össze körben.`,
  `**Terület ($T$):** az alakzat belsejét kitöltő **egységnégyzetek** száma. Ha az oldalak $a$ és $b$ egység hosszúak, a belső négyzetek száma $a \\cdot b$.`,
  `**Téglalap és négyzet:** téglalapnál $K = 2 \\cdot (a + b)$, négyzetnél $K = 4 \\cdot a$. Négyzetnél $4$ egyforma oldal van, téglalapnál a szemközti oldalak egyenlők.`,
  `**Összetett rácsalakzatok:** ha két négyzetet vagy téglalapot összetolunk, a **területük összeadódik**, de a **kerületük kisebb lesz**, mert az összeérő belső élek eltűnnek a határról!`,
];

const SUMMARY_HATODIK = [
  `**Téglalap és négyzet:** téglalapnál $K = 2 \\cdot (a + b)$, $T = a \\cdot b$; négyzetnél $K = 4a$, $T = a^2$. Hiányzó oldal területből $b = T : a$, kerületből előbb a félkerület $\\frac{K}{2} = a + b$, majd $b = \\frac{K}{2} - a$.`,
  `**Összetett alakzatok két módszere:** **darabolás** ($T = T_1 + T_2$) és **kiegészítés** ($T = T_{\\text{nagy}} - T_{\\text{kivágott}}$). Kert körüli $d$ széles ösvény külső méretei $(a + 2d) \\times (b + 2d)$.`,
  `**Arányos oldalak:** ha $a = 3b$, rajzold fel $3$ egybevágó négyzetként ($K = 8b$, $T = 3b^2$)!`,
  `**Egyenlő kerületű téglalapok:** azonos kerület mellett a **négyzet** adja a legnagyobb területet.`,
  `**Hétköznapi feladatok:** kerítésnél (kaput levonva!) és burkolásnál mindig **azonos mértékegységbe** válts számolás előtt!`,
];

const SUMMARY_NYOLCADIK = [
  `**Alapképletek és visszaszámítás:** téglalapnál $K = 2(a+b)$, $T = a \\cdot b$; négyzetnél $K = 4a$, $T = a^2$. Arányos oldalú feladatnál ($a = k \\cdot b$) írd fel $K$-t és $T$-t egyetlen $x$ egységgel!`,
  `**Darabolás és kiegészítés:** L-, T-, U-alakzatoknál válaszd a kevesebb műveletet igénylő felbontást; figyelj a hiányzó vízszintes és függőleges szakaszokra.`,
  `**Lépcsős kerület vs. U-bemélyedés:** külső sarkokból kivágott lépcsős alakzat kerülete **változatlan** ($K = 2(a+b)$). Belső $d$ mélységű U-bemélyedésnél viszont a két oldalfal többletet ad: $K = 2(a+b) + 2d$.`,
  `**Oldalak skálázása:** ha mindkét oldalt $k$-szorosára növeljük, a kerület **$k$-szorosára**, a terület **$k^2$-szeresére** változik. $+p\\%$ és $-p\\%$ együtt mindig **csökkenti** a területet!`,
  `**Szélsőérték és kirakós téglalapok:** adott kerület mellett a **négyzet** területe a legnagyobb; egybevágó téglalapokból összerakott nagy alakzatnál kétféleképpen írd fel ugyanazt az élt!`,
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
    body: `A 6. osztályos felvételin már biztosan számolunk a téglalap és a négyzet **kerület- és területképletével**, keresünk **hiányzó vagy arányos oldalt** megadott területből vagy kerületből, megoldunk L-, T-, U-alakú és kert-ösvény típusú **összetett feladatokat**, összehasonlítjuk az **egyenlő kerületű téglalapokat**, és gyakorlati **burkolási, kerítéses** problémákat oldunk meg.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a téglalapokra és négyzetekre épülő síkgeometria minden oldalról próbára tesz: az alapképleteken és az **összetett (L-, T-, U-, lépcsős) alakzatokon** túl visszafelé számolunk **arányos oldalakból**, vizsgáljuk az **oldalak nagyításának és százalékos változásának** hatását, azonos kerületnél megkeressük a **legnagyobb területet**, és **egybevágó téglalapokból kirakott** szerkezeti feladatokat oldunk meg.`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. OSZTÁLYOS TANANYAG (3 szekció — változatlanul megőrizve)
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
  // 6. ÉS 8. OSZTÁLYOS TANANYAG (6. o.: 6 szekció, 8. o.: 9 szekció)
  // ══════════════════════════════════════════════════════════

  // ── 1. szekció (6. o. + 8. o.) ────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK_NYOLCADIK,
    title: 'A téglalap és a négyzet képletei, hiányzó oldal',
  },
  {
    type: 'definition',
    levels: HATODIK_NYOLCADIK,
    term: 'Téglalap és négyzet kerülete, területe',
    body: `A **kerület** ($K$) a síkidom határvonalának teljes hossza (hosszúságegységben: $\\text{mm}, \\text{cm}, \\text{dm}, \\text{m}$), a **terület** ($T$) pedig az alakzat által lefedett síkrész nagysága (területegységben: $\\text{mm}^2, \\text{cm}^2, \\text{dm}^2, \\text{m}^2$). A négyzet a téglalap speciális esete, amelynél $a = b$.`,
  },
  {
    type: 'rule',
    levels: HATODIK_NYOLCADIK,
    title: 'Képletek és visszafelé számítás',
    body: `| Síkidom | Kerület ($K$) | Terület ($T$) | Hiányzó oldal meghatározása |
|---|---|---|---|
| **Téglalap** ($a, b$) | $K = 2 \\cdot (a + b)$ | $T = a \\cdot b$ | $b = \\dfrac{T}{a}$, illetve $b = \\dfrac{K}{2} - a$ |
| **Négyzet** ($a$) | $K = 4 \\cdot a$ | $T = a^2 = a \\cdot a$ | $a = \\dfrac{K}{4}$, illetve melyik szám négyzete $T$? |`,
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
    figure: <RectangleSquareBasicFigure mode="both" widthLabel="a = 8 cm" heightLabel="b = 5 cm" squareLabel="a = 6 cm" />,
    caption: 'Mindkét alakzat minden szöge derékszög (90°).',
  },
  {
    type: 'tip',
    levels: HATODIK_NYOLCADIK,
    title: 'Félkerület-szabály: mindig felezd először a téglalap kerületét!',
    body: `Ha a téglalap kerületéből kell az egyik oldalt kiszámolnod, ne $2a + 2b = K$-val bíbelődj: oszd el $K$-t **kettővel**! A félkerület mindig $a + b = \\frac{K}{2}$, amiből az ismert oldalt levonva azonnal megkapod a másikat.`,
  },
  {
    type: 'mistake',
    levels: HATODIK_NYOLCADIK,
    title: 'Eltérő mértékegységek összeszorzása',
    wrong: `„Egy téglalap oldalai $a = 2\\text{ dm}$ és $b = 5\\text{ cm}$, tehát $T = 2 \\cdot 5 = 10\\text{ cm}^2$.”`,
    why: `A hosszúságok különböző mértékegységben vannak! Nem szorozhatunk decimétert centiméterrel átváltás nélkül.`,
    right: `Először válts mindent azonos egységbe: $2\\text{ dm} = 20\\text{ cm}$, így $T = 20 \\cdot 5 = \\mathbf{100\\text{ cm}^2}$ (vagy $2\\text{ dm} \\cdot 0{,}5\\text{ dm} = 1\\text{ dm}^2$).`,
  },

  // ── 2. szekció (6. o. + 8. o.) ────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK_NYOLCADIK,
    title: 'Összerakott téglalapok, kivágás és kiegészítés',
  },
  {
    type: 'rule',
    levels: HATODIK_NYOLCADIK,
    title: 'Két biztos módszer L-, T- és U-alakzatokhoz',
    body: `1. **Darabolás (felosztás):** bontsd fel az alakzatot egymást nem átfedő téglalapokra (függőleges vagy vízszintes vágással). A teljes terület a részek összege:
$$T = T_1 + T_2 \\quad (\\text{vagy } T_1 + T_2 + T_3).$$
2. **Kiegészítés (kivágás):** képzeld hozzá a hiányzó sarkot vagy belső részt, hogy egy **befoglaló nagy téglalapot** kapj, majd vond ki a kivágott darabot:
$$T = T_{\\text{nagy}} - T_{\\text{kivágott}}.$$`,
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
    figure: <CompositeLShapeFigure mode="methods" />,
    caption: 'Az L-alakú síkidom területe kiszámítható két részre vágva (balra), vagy nagy téglalappá kiegészítve (jobbra).',
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
    figure: <CompositeTUShapeFigure mode="t-shape" />,
    caption: 'T-alakzatnál egyetlen vízszintes vágás két egyszerű téglalapra bontja az alakzatot.',
  },
  {
    type: 'tip',
    levels: HATODIK_NYOLCADIK,
    title: 'Hiányzó oldal kiszámítása összetett alakzaton',
    body: `Derékszögű L-, T- és U-alakzatnál a szemközti irányú szakaszok mindig összeadódnak: a **felső vízszintes** szakaszok összege egyenlő az **alsó teljes szélességgel**, a **jobb oldali függőleges** szakaszok összege pedig a **bal oldali teljes magassággal**!`,
  },

  // ── 3. szekció (6. o. + 8. o.) ────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK_NYOLCADIK,
    title: 'Keret, sétány és összeragasztott alakzatok',
  },
  {
    type: 'rule',
    levels: HATODIK_NYOLCADIK,
    title: 'Kert körüli ösvény, képkeret és összeragasztott téglalapok',
    body: `- **Körbefutó szegély / sétány:** ha egy $a \\times b$ méretű virágágyás vagy kép köré minden oldalon $d$ széles sétányt (keretet) teszünk, akkor a külső téglalap **mindkét végen** $d$-vel nő:
  - Külső hosszúság: $a + 2d$, külső szélesség: $b + 2d$.
  - A sétány területe: $T_{\\text{sétány}} = (a + 2d) \\cdot (b + 2d) - a \\cdot b$.
- **Összeragasztott négyzetek / téglalapok:** ha két alakzatot egy $h$ hosszú él mentén egymáshoz illesztünk, a területük **összeadódik**, a kerületük viszont **$2h$-val kisebb** lesz a különálló kerületek összegénél (mert mindkét alakzatból eltűnik egy $h$ szakasz a külső határról).`,
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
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

  // ── 4. szekció (csak 8. o.) ───────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Összetett derékszögű sokszögek területe és kerülete',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A lépcsős kerület elve és az U-bemélyedés többlete',
    body: `Derékszögű sokszögek (L-, T-, U-, lépcsős alakzatok) kerületénél az oldalak „kifelé tolása” (kivetítése) pillanatok alatt eredményt ad, de két esetet szigorúan el kell különíteni:
1. **Sarokkivágás / lépcsős alakzat:** ha egy téglalap sarkából vagy több sarkából úgy vágunk ki darabokat, hogy minden visszaugró szakasz kifelé „kitolható” a befoglaló téglalap szélére, akkor **a kerület változatlan marad**: $K = 2(a + b)$! (Csak a terület csökken.)
2. **Belső (U-alakú) bemélyedés:** ha az oldal közepén vágunk be $d$ mélységű öblöt, a bemélyedés alja pótolja a kivágott szakaszt, de a **két oldalfal** pluszba kerül a határra:
$$K = 2(a + b) + 2d.$$`,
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

  // ── 5. szekció (6. o. + 8. o.) ────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK_NYOLCADIK,
    title: 'Fordított feladatok és arányos oldalak',
  },
  {
    type: 'rule',
    levels: HATODIK_NYOLCADIK,
    title: 'Hogyan számolj arányos vagy különbséggel adott oldalaknál?',
    body: `A felvételin gyakran nem adják meg közvetlenül az oldalakat, csak a köztük lévő kapcsolatot:
- **Arányos oldalak (pl. $a = 3b$, vagy $a : b = 3 : 2$):** jelöld a közös egységet $x$-szel!
  - Ha $a = 3x$ és $b = x$, akkor a téglalap pontosan **$3$ egybevágó $x$ oldalú négyzetre** bontható.
  - Kerületből: $K = 2 \\cdot (3x + x) = 8x \\implies x = K : 8$.
  - Területből: $T = 3x \\cdot x = 3x^2 \\implies x^2 = T : 3$, innen keresd meg azt a számot, amelynek négyzete $T : 3$!
- **Különbséggel adott oldalak (pl. $a$ pontosan $6\\text{ cm}$-rel hosszabb $b$-nél):** írd fel a félkerületet: $a + b = \\frac{K}{2}$, és helyettesítsd be $a = b + 6$-ot:
$$(b + 6) + b = \\frac{K}{2} \\implies 2b = \\frac{K}{2} - 6.$$`,
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
    figure: <ProportionalSidesRectFigure ratio={3} unitLabel="x" />,
    caption: 'Ha az egyik oldal a másik háromszorosa, a téglalap 3 egyforma négyzetre osztható: K = 8x és T = 3x².',
  },
  {
    type: 'tip',
    levels: HATODIK_NYOLCADIK,
    title: 'Területből arányos oldalaknál először oszd el a négyzetek számával!',
    body: `Ha egy téglalap oldalainak aránya $3 : 2$, oszd fel képzeletben $3 \\cdot 2 = 6$ egybevágó kis négyzetre! Ha a teljes terület $54\\text{ cm}^2$, akkor egy kis négyzet területe $54 : 6 = 9\\text{ cm}^2$, oldala tehát $3\\text{ cm}$ — így a téglalap oldalai $3 \\cdot 3 = 9\\text{ cm}$ és $2 \\cdot 3 = 6\\text{ cm}$!`,
  },

  // ── 6. szekció (csak 8. o.) ───────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A kerület és a terület változása az oldalak változásakor',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Arányos skálázás és százalékos oldalváltozás',
    body: `| Oldalak változása | Kerület változása ($K'$) | Terület változása ($T'$) |
|---|---|---|
| Mindkét oldal **$2$-szeresére** nő | $2$-szeresére ($2K$) | **$4$-szeresére** ($2^2 \\cdot T = 4T$) |
| Mindkét oldal **$3$-szorosára** nő | $3$-szorosára ($3K$) | **$9$-szeresére** ($3^2 \\cdot T = 9T$) |
| Mindkét oldal **$k$-szorosára** változik | **$k$-szorosára** ($kK$) | **$k^2$-szeresére** ($k^2 T$) |
| Mindkét oldal **felére** csökken ($k = \\frac{1}{2}$) | felére ($\\frac{1}{2}K$) | **negyedére** ($\\frac{1}{4}T$) |
| Csak az egyik oldal nő $k$-szorosára | külön kell számolni | **$k$-szorosára** ($kT$) |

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

  // ── 7. szekció (6. o. + 8. o.) ────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK_NYOLCADIK,
    title: 'Egyenlő kerületű téglalapok területe',
  },
  {
    type: 'rule',
    levels: HATODIK_NYOLCADIK,
    title: 'Azonos kerületnél a négyzet adja a legnagyobb területet',
    body: `Ha adott egy rögzített kerület (például $K = 24\\text{ cm}$, tehát $a + b = 12\\text{ cm}$), sok különböző téglalapot rajzolhatunk ugyanezzel a kerülettel — de a területük **nem egyenlő**!

| Oldalak ($a \\times b$, ahol $a + b = 12\\text{ cm}$) | Kerület ($K$) | Terület ($T = a \\cdot b$) |
|---|---|---|
| $11\\text{ cm} \\times 1\\text{ cm}$ | $24\\text{ cm}$ | $11\\text{ cm}^2$ (legkisebb egész oldalú) |
| $10\\text{ cm} \\times 2\\text{ cm}$ | $24\\text{ cm}$ | $20\\text{ cm}^2$ |
| $8\\text{ cm} \\times 4\\text{ cm}$ | $24\\text{ cm}$ | $32\\text{ cm}^2$ |
| **$6\\text{ cm} \\times 6\\text{ cm}$ (négyzet)** | $24\\text{ cm}$ | **$36\\text{ cm}^2$ (legnagyobb!)** |

- **Alapszabály:** adott kerületű téglalapok közül minél kisebb a két oldal különbsége, annál nagyobb a terület — a maximumot mindig a **négyzet** ($a = b$) adja!
- **Fordítva is igaz:** adott területű téglalapok közül a **négyzet** kerülete a legkisebb.`,
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
    figure: <EqualPerimeterRectanglesFigure />,
    caption: 'Mindhárom alakzat kerülete 24 cm, mégis a 6 × 6-os négyzet foglalja el a legnagyobb területet (36 cm²).',
  },

  // ── 8. szekció (csak 8. o.) ───────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Egybevágó téglalapokból kirakott alakzatok',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A felvételi egyik kedvenc feladata, amikor több **egybevágó** téglalapból raknak össze egy nagy téglalapot vagy négyzetet. A kulcs mindig ugyanaz: keresd meg azt az élt, amely **kétféleképpen** is felírható a kis téglalap $a$ (hosszabb) és $b$ (rövidebb) oldalával!`,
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

  // ── 9. szekció (6. o. + 8. o.) ────────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK_NYOLCADIK,
    title: 'Hétköznapi alkalmazások, tipikus csapdák és ellenőrzés',
  },
  {
    type: 'rule',
    levels: HATODIK_NYOLCADIK,
    title: 'Kerítés, burkolás, festés — mire figyelj a szöveges feladatokban?',
    body: `- **Kerítés / szegélyléc (= kerület):** mindig ellenőrizd, kell-e **kaput** vagy **ajtót** levonni a kerületből, illetve hány sorban húzzák ki a drótot!
- **Burkolás / csempézés (= terület):** váltsd a szoba és a járólap méreteit **azonos mértékegységbe**! Ha a járólap egész számszor megvan a szoba mindkét oldalában, számold ki külön a sorok és oszlopok számát, majd szorozd össze őket (így azt is látod, kell-e vágni lapot!).
- **Festés / vetőmag (= terület):** ha $1$ liter festék $8\\text{ m}^2$-re elég, és $52\\text{ m}^2$-t kell lefesteni, akkor $52 : 8 = 6{,}5$ liter kell — ha csak egész dobozt lehet venni, **felfelé** kerekítünk ($7$ doboz)!`,
  },
  {
    type: 'figure',
    levels: HATODIK_NYOLCADIK,
    figure: <TilingAndFencingFigure />,
    caption: 'Mértékegység-egyeztetés után (4 m = 400 cm, 1,5 m = 150 cm) azonnal leolvasható a 8 × 3 = 24 járólap.',
  },
  {
    type: 'tip',
    levels: HATODIK_NYOLCADIK,
    title: '3 gyors ellenőrzési kérdés a feladat végén',
    body: `1. **Mértékegység:** kerülethez hosszúságegységet ($\\text{cm}, \\text{m}$), területhez **négyzetegységet** ($\\text{cm}^2, \\text{m}^2$) írtam?
2. **Közös élek / kapuk:** nem számoltam bele a belső, összeragasztott vonalakat a kerületbe, és levontam-e a kaput?
3. **Becslés:** az L- vagy U-alakzat területe biztosan **kisebb**, mint a befoglaló téglalap területe?`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (9 kérdés; 7 látható 8. o.-n) ────────────────────────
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
        levels: HATODIK_NYOLCADIK,
        options: ['$15\\text{ cm}$', '$30\\text{ cm}$', '$27\\text{ cm}$'],
        correct: 1,
        feedback: `A másik oldal $b = 54 : 9 = 6\\text{ cm}$. Így a kerület $K = 2 \\cdot (9 + 6) = \\mathbf{30\\text{ cm}}$.`,
      },
      {
        question: `Egy $10\\text{ cm} \\times 6\\text{ cm}$-es téglalap egyik sarkából kivágunk egy $2\\text{ cm} \\times 2\\text{ cm}$-es négyzetet. Hogyan változik a **terület** és a **kerület**?`,
        levels: HATODIK_NYOLCADIK,
        options: [
          'A terület $4\\text{ cm}^2$-rel csökken, a kerület változatlan marad.',
          'Mindkettő csökken.',
          'A terület csökken, a kerület $4\\text{ cm}$-rel nő.',
        ],
        correct: 0,
        feedback: `A terület $10 \\cdot 6 - 4 = 56\\text{ cm}^2$ lesz ($4\\text{ cm}^2$-rel kisebb), a sarokkivágás miatt viszont a két új belső szakasz pontosan pótolja a két kieső külsőt, így a kerület **változatlan** ($32\\text{ cm}$)!`,
      },
      {
        question: `Melyik $20\\text{ cm}$ kerületű téglalapnak a **legnagyobb** a területe?`,
        levels: HATODIK_NYOLCADIK,
        options: ['$9\\text{ cm} \\times 1\\text{ cm}$', '$7\\text{ cm} \\times 3\\text{ cm}$', '$5\\text{ cm} \\times 5\\text{ cm}$'],
        correct: 2,
        feedback: `Adott kerület mellett mindig a **négyzet** adja a legnagyobb területet: $5 \\cdot 5 = \\mathbf{25\\text{ cm}^2}$ (míg $7 \\cdot 3 = 21\\text{ cm}^2$, $9 \\cdot 1 = 9\\text{ cm}^2$).`,
      },
      {
        question: `Egy téglalap hosszabbik oldala kétszerese a rövidebbiknek, kerülete $42\\text{ cm}$. Mekkora a rövidebbik oldala?`,
        levels: NYOLCADIK,
        options: ['$7\\text{ cm}$', '$14\\text{ cm}$', '$6\\text{ cm}$'],
        correct: 0,
        feedback: `Ha $b = x$ és $a = 2x$, akkor $K = 2(2x + x) = 6x = 42 \\implies x = \\mathbf{7\\text{ cm}}$.`,
      },
      {
        question: `Egy $12\\text{ cm} \\times 8\\text{ cm}$-es téglalap felső oldalának közepéből kivágunk egy $4\\text{ cm}$ mély és $5\\text{ cm}$ széles U-alakú öblöt. Mennyi lesz a kerület?`,
        levels: NYOLCADIK,
        options: ['$40\\text{ cm}$', '$48\\text{ cm}$', '$50\\text{ cm}$'],
        correct: 1,
        feedback: `Az eredeti kerület $2(12+8) = 40\\text{ cm}$, a két $4\\text{ cm}$-es belső fal $+2 \\cdot 4 = 8\\text{ cm}$-t ad hozzá, így $K = \\mathbf{48\\text{ cm}}$.`,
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
    body: `Nézd meg a Kidolgozott feladatok fülön a hiányzó oldalra, az L- és T-alakú darabolásra, az arányos oldalakra és a kerti ösvényre épülő felvételi feladatokat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a lépcsős és U-alakú kerületekkel, arányos oldalakkal, százalékos oldalváltozással és kirakós téglalapokkal foglalkozó mintapéldákat!`,
  },
];
