import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdjacentVerticalAnglesFigure,
  AngleBisectorFigure,
  AngleTypesFigure,
  CompoundLocusFigure,
  ParallelTransversalFigure,
  PerpendicularArmsFigure,
  PerpendicularBisectorFigure,
  PointLineDistanceFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.1 Alapfogalmak, szögek, ponthalmazok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan hivatkozzák – átnevezéskor ott is javítsd!
 */
export const geometriaiAlapfogalmakTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A síkgeometria alapfogalmai és a szögpárok **szinte minden érettségi feladatsorban** előkerülnek – hol önálló 2–4 pontos I. részes szögkereső feladatként, hol egy összetettebb háromszöges, négyszöges vagy körös II. részes feladat első lépéseként. A nevezetes ponthalmazokat (kör, szakaszfelező merőleges, szögfelező, párhuzamos egyenespár) gyakran **szerkesztési vagy gyakorlati szöveges környezetben** (pl. „hová építsünk kutat, adótornyot”) kérik számon.`,
    typicalTasks: [
      'Két párhuzamos egyenest metsz egy harmadik egyenes; egyik szög $64^\\circ$. Határozd meg a többi keletkező szöget!',
      'Két metsző egyenes egyik szöge $38^\\circ$-kal nagyobb a mellékszögénél. Mekkorák a szögek?',
      'Egy $AB$ szakasz hossza $10\\text{ cm}$. Mi azon pontok halmaza a síkban, amelyek $A$-tól és $B$-től is egyenlő távolságra vannak?',
      'Egy egyenes út mellett, tőle $40\\text{ m}$-re, és két épülettől egyenlő távolságra építenek lámpát. Hogyan jelölhető ki a helye?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a szögpárok és a ponthalmazok már **bizonyítási eszközként** és **diszkussziós feladatokban** jelennek meg. Tipikus emelt elvárás két vagy több geometriai feltétel **metszetének** meghatározása (pl. szakaszfelező merőleges és párhuzamos egyenespár, vagy szögfelezőpár és kör metszéspontjai), valamint a **megoldások számának vizsgálata** (0, 1, 2 vagy végtelen sok pont) az adatok függvényében. Fontos a ponthalmaz-tételek **kétirányú bizonyítása** is.`,
    typicalTasks: [
      'Add meg azon pontok halmazát a síkban, amelyek két adott metsző egyenestől egyenlő távolságra vannak, és igazold, hogy ez két egymásra merőleges egyenes!',
      'Adott az $e$ egyenes és két pont, $A$ és $B$. Hány olyan $P$ pont van a síkban, amelyre $PA = PB$ és $d(P, e) = d$? Végezz diszkussziót!',
      'Bizonyítsd be két irányban, hogy az $AB$ szakasz felezőmerőlegese pontosan az $A$-tól és $B$-től egyenlő távolságra lévő pontok halmaza!',
      'Két szög szárai páronként merőlegesek, az egyik szög háromszorosa a másiknak. Mekkorák a szögek?',
    ],
  },
  {
    type: 'text',
    body: `Minden síkgeometriai számítás és bizonyítás néhány alapvető építőelemre támaszkodik: **pontokra, egyenesekre, szögekre és távolságokra**. Ebben a leckében rendszerezzük a szögpárok pontos szabályait, a pont–egyenes távolság fogalmát, majd megismerjük a négy legfontosabb **nevezetes ponthalmazt** – emelt szinten pedig azt is, hogyan kombináljuk őket összetett feltételekké.`,
  },

  // ── 1. Alapfogalmak ──────────────────────────────────────────
  { type: 'section', title: 'Alapfogalmak: pont, egyenes, félegyenes, szakasz, sík' },
  {
    type: 'text',
    body: `A geometria három **alapfogalmát** – a **pontot**, az **egyenest** és a **síkot** – nem definiáljuk más fogalmakkal, hanem tulajdonságaikkal (axiómákkal) írjuk le. A jelölések konvenciója az érettségin is egységes:
- **Pontok:** nagy nyomtatott betűk ($A, B, P, T$).
- **Egyenesek:** kis nyomtatott betűk ($e, f, g$) vagy két pontjukkal ($AB$ egyenes).
- **Síkok:** görög kisbetűk ($\\alpha, \\beta, \\Sigma$) vagy három nem egy egyenesen fekvő pontjukkal.`,
  },
  {
    type: 'definition',
    term: 'Félegyenes, szakasz és félsík',
    body: `- **Félegyenes:** egy egyenes valamely $O$ pontja az egyenest két félegyenesre bontja; az $O$ pont a félegyenes **kezdőpontja** (tartozhat hozzá, ekkor zárt félegyenes).
- **Szakasz ($AB$):** az $A$ és $B$ pontok, valamint a közöttük lévő pontok halmaza az $AB$ egyenesen. Hossza az $AB$ (vagy $d(A, B)$) nemnegatív valós szám.
- **Félsík:** egy síkban fekvő $e$ egyenes a síkot két félsíkra (két partra) osztja; az $e$ egyenes a félsíkok **határegyenese**.`,
  },
  {
    type: 'rule',
    title: 'Két egyenes kölcsönös helyzete a síkban',
    body: `A síkban két különböző egyenes ($e$ és $f$) pontosan kétféle helyzetű lehet:
1. **Metsző egyenesek:** pontosan egy közös pontjuk van ($e \\cap f = \\{M\\}$). Speciális esete a **merőleges** helyzet ($e \\perp f$), amikor a keletkező szögek mindegyike $90^\\circ$.
2. **Párhuzamos egyenesek ($e \\parallel f$):** nincs közös pontjuk ($e \\cap f = \\emptyset$). Megállapodás szerint minden egyenes párhuzamos önmagával is.`,
  },
  {
    type: 'tip',
    title: 'Síkban nincs kitérő egyenespár',
    body: `Két egyenes a **síkban** vagy metszi egymást, vagy párhuzamos (vagy egybeesik). A **kitérő** helyzet kizárólag a térgeometriában (3D-ben) létezik – síkgeometriai diszkusszióban tehát két különböző egyenesnél csak a metsző és a párhuzamos esetet kell vizsgálnod.`,
  },

  // ── 2. Szögek és a szögek fajtái ─────────────────────────────
  { type: 'section', title: 'Szögek és a szögek fajtái' },
  {
    type: 'definition',
    term: 'Szög',
    body: `Egy síkban lévő közös kezdőpontú két félegyenes a síkot két **szögtartományra** osztja. A közös kezdőpont a szög **csúcsa**, a két félegyenes a szög **szára**. A szög nagyságát fokban ($^\\circ$) – később radiánban is – mérjük; a teljes körbefordulás $360^\\circ$.`,
  },
  {
    type: 'rule',
    title: 'A szögek osztályozása nagyságuk szerint',
    body: `| Szög fajtája | Mértéke | Megjegyzés |
|---|---|---|
| **Nullszög** | $\\alpha = 0^\\circ$ | A két szár egybeesik. |
| **Hegyesszög** | $0^\\circ < \\alpha < 90^\\circ$ | Kisebb a derékszögnél. |
| **Derékszög** | $\\alpha = 90^\\circ$ | A két szár merőleges; jelölése ív és benne pont. |
| **Tompaszög** | $90^\\circ < \\alpha < 180^\\circ$ | Nagyobb a derékszögnél, kisebb az egyenesszögnél. |
| **Egyenesszög** | $\\alpha = 180^\\circ$ | A két szár egy egyenest alkot. |
| **Homorúszög** | $180^\\circ < \\alpha < 360^\\circ$ | Nem konvex szögtartomány. |
| **Teljesszög** | $\\alpha = 360^\\circ$ | Teljes sík. |

A $0^\\circ \\le \\alpha \\le 180^\\circ$ szögeket **konvex szögeknek** nevezzük.`,
  },
  {
    type: 'figure',
    figure: <AngleTypesFigure />,
    caption: 'A szögek fő fajtái. Figyeld meg a magyar derékszög-jelölést: negyedkörív és benne egy pont!',
  },
  {
    type: 'rule',
    title: 'Kiegészítő és pótszögek',
    body: `- Két szög **kiegészítő szög** (szupplementer), ha összegük $180^\\circ$: $\\alpha + \\beta = 180^\\circ$.
- Két szög **pótszög** (komplementer), ha összegük $90^\\circ$: $\\alpha + \\beta = 90^\\circ$.
- Egy $\\alpha$ szög **teljesszögre kiegészítő** párja $360^\\circ - \\alpha$ (a két félegyenes által határolt másik szögtartomány).`,
  },
  {
    type: 'tip',
    title: 'Fok, szögperc, szögmásodperc',
    body: `Ha egy feladatban szögpercek szerepelnek: $1^\\circ = 60'$ és $1' = 60''$. Kivonásnál (pl. $180^\\circ - 52^\\circ 35'$) érdemes a $180^\\circ$-ot $179^\\circ 60'$-ként felírni, így fejben is hibátlanul adódik a $127^\\circ 25'$.`,
  },

  // ── 3. Mellékszögek és csúcsszögek ───────────────────────────
  { type: 'section', title: 'Mellékszögek és csúcsszögek' },
  {
    type: 'definition',
    term: 'Mellékszögek és csúcsszögek',
    body: `Két metsző egyenes négy konvex szöget alkot a metszéspont körül:
- **Mellékszögek:** két szomszédos szög, amelyeknek egy száruk közös, a másik két száruk pedig egymás egyenes meghosszabbítása (együtt egyenesszöget alkotnak).
- **Csúcsszögek:** két szemközti szög, amelyek szárai páronként egymás egyenes meghosszabbításai.`,
  },
  {
    type: 'figure',
    figure: <AdjacentVerticalAnglesFigure />,
    caption: 'Két metsző egyenesnél a csúcsszögek egyenlők, a mellékszögek összege pedig 180°.',
  },
  {
    type: 'rule',
    title: 'A mellékszögek és csúcsszögek tétele',
    body: `1. **Mellékszögek összege $180^\\circ$:** $\\alpha + \\beta = 180^\\circ$.
2. **Csúcsszögek egyenlők:** mindkét szemközti szög ugyanannak a $\\beta$ szögnek a mellékszöge, ezért mindkettő $180^\\circ - \\beta$, vagyis egyenlők.

Ez azt is jelenti, hogy két metsző egyenes négy szögéből **egyetlenegy ismeretében mind a négy** azonnal meghatározható.`,
  },
  {
    type: 'tip',
    title: 'Két egyenes hajlásszöge',
    body: `Két metsző egyenes négy szöge közül a **nem tompa** szöget ($0^\\circ < \\alpha \\le 90^\\circ$) nevezzük a két egyenes **szögének** (hajlásszögének). Ha tehát a számolásból $132^\\circ$ jön ki, a két egyenes bezárt szöge $180^\\circ - 132^\\circ = 48^\\circ$!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két mellékszög aránya $2 : 7$. Mekkora a kisebbik szög?`,
        options: ['$20^\\circ$', '$40^\\circ$', '$36^\\circ$', '$50^\\circ$'],
        correct: 1,
        feedback: `A mellékszögek összege $180^\\circ$, tehát $2x + 7x = 9x = 180^\\circ \\Rightarrow x = 20^\\circ$. A kisebbik szög $2x = 40^\\circ$ (a nagyobbik $140^\\circ$).`,
      },
      {
        question: `Két metsző egyenes által bezárt egyik szög $118^\\circ$. Mekkora a két egyenes hajlásszöge?`,
        options: ['$118^\\circ$', '$62^\\circ$', '$28^\\circ$', '$59^\\circ$'],
        correct: 1,
        feedback: `Két egyenes hajlásszöge a nem tompa szög ($\\le 90^\\circ$), vagyis $180^\\circ - 118^\\circ = 62^\\circ$.`,
      },
      {
        question: `Melyik állítás **hamis** a síkban?`,
        options: [
          'Két csúcsszög mindig egyenlő.',
          'Egy hegyesszög mellékszöge mindig tompaszög.',
          'Két egyenes, amelynek nincs közös pontja, kitérő.',
          'A derékszög mellékszöge is derékszög.',
        ],
        correct: 2,
        feedback: `A **síkban** két közös pont nélküli egyenes **párhuzamos** – kitérő egyenesek csak a térben léteznek.`,
      },
    ],
  },

  // ── 4. Párhuzamosokat metsző szelő ───────────────────────────
  { type: 'section', title: 'Párhuzamosokat metsző szelő: egyállású, váltó- és társszögek' },
  {
    type: 'text',
    body: `Ha két egyenest ($e$-t és $f$-et) egy harmadik, úgynevezett **szelő** egyenes ($m$) metsz, akkor a két metszéspontnál $4 + 4 = 8$ szög keletkezik. A két különböző metszéspontnál fekvő szögpároknak pontos neve van – és ha $e \\parallel f$, szigorú összefüggések teljesülnek köztük.`,
  },
  {
    type: 'figure',
    figure: <ParallelTransversalFigure />,
    caption: 'Párhuzamos egyeneseket metsző szelő: a lila szögek mind egyenlők (egyállásúak és váltószögek), egy lila és egy piros szög (társszögek) összege 180°.',
  },
  {
    type: 'rule',
    title: 'Egyállású, váltó- és társszögek párhuzamos egyeneseknél',
    body: `Ha $e \\parallel f$, és $m$ mindkettőt metszi, akkor:
- **Egyállású szögek** (a szelő ugyanazon oldalán, mindkét egyeneshez képest azonos helyzetben, pl. „jobb felső” és „jobb felső”, **F-alak**): **egyenlők** ($\\alpha_1 = \\alpha_3$).
- **Váltószögek** (a szelő ellentétes oldalán, mindkettő belül vagy mindkettő kívül, **Z-alak**): **egyenlők** ($\\alpha_2 = \\alpha_3$).
- **Társszögek** (a szelő ugyanazon oldalán, mindkettő belül vagy mindkettő kívül, **C- / U-alak**): **összegük $180^\\circ$** ($\\alpha_3 + \\beta_1 = 180^\\circ$).`,
  },
  {
    type: 'rule',
    title: 'A párhuzamosság megfordított feltétele',
    body: `A tétel **megfordítása is igaz**, és ez az érettségi bizonyítások egyik leggyakoribb eszköze:
- Ha két egyenest egy szelő úgy metsz, hogy két **egyállású** szög egyenlő, **vagy**
- két **váltószög** egyenlő, **vagy**
- két **társszög** összege $180^\\circ$,

akkor a két egyenes **párhuzamos** ($e \\parallel f$).`,
  },
  {
    type: 'tip',
    title: 'F–Z–C emlékeztető és „csak 2 érték” szabály',
    body: `Párhuzamosokat metsző szelőnél a 8 keletkező szög között **legfeljebb kétféle** mérték szerepelhet: $\\alpha$ és $180^\\circ - \\alpha$. Ha az ábrán szemmel is látod, melyik szög hegyes és melyik tompa, a két hegyes mindig egyenlő, a két tompa is egyenlő, egy hegyes és egy tompa összege pedig $180^\\circ$. (De indoklásban mindig írd le a pontos szakszót: *váltószögek*, *egyállású szögek* vagy *társszögek*!)`,
  },

  // ── 5. Párhuzamos és merőleges szárú szögek ──────────────────
  { type: 'section', title: 'Párhuzamos és merőleges szárú szögek' },
  {
    type: 'rule',
    title: 'Párhuzamos szárú szögek tétele',
    body: `Ha két konvex szög szárai páronként **párhuzamosak**, akkor a két szög:
- **egyenlő**, ha mindkét szárpár azonos irányú, vagy mindkét szárpár ellentétes irányú;
- **kiegészítő szög** (összegük $180^\\circ$), ha az egyik szárpár azonos, a másik ellentétes irányú.

Röviden: két párhuzamos szárú szög **egyenlő vagy $180^\\circ$-ra egészíti ki egymást** (ha mindkettő hegyes vagy mindkettő tompa, akkor biztosan egyenlők).`,
  },
  {
    type: 'rule',
    title: 'Merőleges szárú szögek tétele',
    body: `Ha két konvex szög szárai páronként **merőlegesek** ($a_1 \\perp a_2$ és $b_1 \\perp b_2$), akkor a két szög:
- **egyenlő** ($\\alpha = \\beta$), ha mindkettő hegyesszög (vagy mindkettő tompaszög, ill. derékszög);
- **kiegészítő szög** ($\\alpha + \\gamma = 180^\\circ$), ha az egyik hegyes, a másik tompa.

**Miért igaz?** Ha az első szöget $90^\\circ$-kal elforgatjuk, a szárai párhuzamossá válnak a második szög száraival – így visszavezettük a párhuzamos szárú szögek tételére!`,
  },
  {
    type: 'figure',
    figure: <PerpendicularArmsFigure />,
    caption: 'Merőleges szárú szögek: β = α (mindkettő hegyes), míg α + γ = 180° (hegyes és tompa).',
  },
  {
    type: 'tip',
    title: 'Hol bukkan fel a merőleges szárú szögek tétele?',
    body: `Ez a tétel aranyat ér háromszögek magasságvonalainál, kör érintőinél (érintő ⊥ sugár) és fizikában a lejtő felbontásánál! Ha két derékszögű háromszögben egy-egy szög szárai merőlegesek, azonnal megkapod a szögegyenlőséget.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $e \\parallel f$ egyeneseket metsző szelő egyik belső szöge $73^\\circ$. Mekkora a vele **társszöget** alkotó belső szög?`,
        options: ['$73^\\circ$', '$107^\\circ$', '$17^\\circ$', '$146^\\circ$'],
        correct: 1,
        feedback: `A párhuzamos egyeneseknél a társszögek összege $180^\\circ$, ezért $180^\\circ - 73^\\circ = 107^\\circ$.`,
      },
      {
        question: `Két szög szárai páronként merőlegesek. Az egyik szög $35^\\circ$, a másik szög **tompaszög**. Mekkora a másik szög?`,
        options: ['$35^\\circ$', '$55^\\circ$', '$125^\\circ$', '$145^\\circ$'],
        correct: 3,
        feedback: `Merőleges szárú szögek vagy egyenlők, vagy $180^\\circ$-ra egészítik ki egymást. Mivel a másik tompaszög, $180^\\circ - 35^\\circ = 145^\\circ$.`,
      },
      {
        question: `Két egyenest egy szelő metsz. A szelő egyik oldalán keletkező két belső szög $68^\\circ$ és $114^\\circ$. Párhuzamos-e a két egyenes?`,
        options: [
          'Igen, mert váltószögek.',
          'Igen, mert mindkettő konvex.',
          'Nem, mert a társszögek összege $182^\\circ \\neq 180^\\circ$.',
          'Nem dönthető el az adatokból.',
        ],
        correct: 2,
        feedback: `A szelő azonos oldalán fekvő két belső szög társszög. A két egyenes akkor és csak akkor párhuzamos, ha összegük $180^\\circ$; itt $68^\\circ + 114^\\circ = 182^\\circ \\neq 180^\\circ$, tehát metszik egymást.`,
      },
    ],
  },

  // ── 6. Távolság ──────────────────────────────────────────────
  { type: 'section', title: 'Távolság: pont–pont, pont–egyenes, két párhuzamos egyenes' },
  {
    type: 'definition',
    term: 'Pont és egyenes távolsága',
    body: `Egy $P$ pont és egy $e$ egyenes **távolsága** – jele $d(P, e)$ – a $P$-ből az $e$ egyenesre bocsátott **merőleges szakasz hossza** ($PT$, ahol $T \\in e$ és $PT \\perp e$). A $T$ pontot a $P$ pont **$e$-re eső merőleges vetületének** (talppontjának) nevezzük. Ha $P \\in e$, akkor $d(P, e) = 0$.`,
  },
  {
    type: 'figure',
    figure: <PointLineDistanceFigure />,
    caption: 'A P pont és az e egyenes távolsága a PT merőleges szakasz hossza; bármely más Q ∈ e pontra PQ > PT.',
  },
  {
    type: 'rule',
    title: 'A merőleges a legrövidebb, és párhuzamos egyenesek távolsága',
    body: `1. **Minimalitás:** bármely $Q \\in e$ ($Q \\neq T$) pontra $PTQ$ derékszögű háromszögben $PQ$ az átfogó és $PT$ befogó, ezért $PT < PQ$. A pont–egyenes távolság tehát a pont és az egyenes pontjai közötti **legrövidebb távolság**.
2. **Két párhuzamos egyenes távolsága ($d(e, f)$):** ha $e \\parallel f$, akkor $e$ minden pontja ugyanakkora távolságra van $f$-től. Ez az állandó merőleges távolság a két párhuzamos egyenes távolsága.`,
  },
  {
    type: 'tip',
    title: 'Két metsző egyenes távolsága 0',
    body: `Csak párhuzamos egyeneseknek van pozitív távolsága! Ha két egyenes metszi egymást, van közös pontjuk, így a köztük lévő legkisebb távolság $0$.`,
  },

  // ── 7. Nevezetes ponthalmazok: kör és párhuzamos egyenespár ──
  { type: 'section', title: 'Nevezetes ponthalmazok: kör és párhuzamos egyenespár' },
  {
    type: 'definition',
    term: 'Geometriai ponthalmaz (mértani hely)',
    body: `A sík egy adott feltételt kielégítő **összes** pontjának halmazát **ponthalmaznak** (régebbi nevén mértani helynek) nevezzük. Egy $H$ alakzat akkor és csak akkor egy adott tulajdonság ponthalmaza, ha:
1. $H$ **minden** pontja rendelkezik a tulajdonsággal;
2. **minden** pont, amely rendelkezik a tulajdonsággal, eleme $H$-nak (vagyis $H$-n kívül nincs más ilyen pont).`,
  },
  {
    type: 'rule',
    title: 'Kör, körlap és párhuzamos egyenespár',
    body: `A síkban az alábbi távolságfeltételek adják az első két alapvető ponthalmazt ($r > 0$, $d > 0$):
- **Adott $O$ ponttól adott $r$ távolságra** lévő pontok halmaza: az $O$ középpontú, $r$ sugarú **körvonal** ($k(O; r)$).
  - *Legfeljebb* $r$ távolságra ($OP \\le r$): a zárt **körlap** (belső pontok + körvonal).
  - *Legalább* $r$ távolságra ($OP \\ge r$): a körön kívüli pontok és a körvonal.
- **Adott $e$ egyenestől adott $d$ távolságra** lévő pontok halmaza: két, $e$-vel **párhuzamos egyenes** ($p_1$ és $p_2$), $e$ két különböző oldalán, tőle $d$ távolságban (**párhuzamos egyenespár**).
  - *Legfeljebb* $d$ távolságra ($d(P, e) \\le d$): a $p_1$ és $p_2$ közötti **zárt sáv** (a két határegyenessel együtt).`,
  },
  {
    type: 'rule',
    title: 'Két párhuzamos egyenestől egyenlő távolságra lévő pontok',
    body: `Ha $e \\parallel f$ két különböző párhuzamos egyenes, távolságuk $d$, akkor a tőlük egyenlő távolságra lévő pontok halmaza a **középvonaluk** (szimmetriatengelyük): az az egyetlen, velük párhuzamos egyenes, amely mindkettőtől $\\dfrac{d}{2}$ távolságra halad a két egyenes között.`,
  },
  {
    type: 'tip',
    title: 'Mindig két párhuzamos egyenes!',
    body: `A középszintű érettségi egyik leggyakoribb pontvesztése: „az $e$ egyenestől $3\\text{ cm}$-re lévő pontok halmaza” **NEM egyetlen** párhuzamos egyenes, hanem **két** párhuzamos egyenes – egy az $e$ egyik, egy pedig a másik oldalán! Csak akkor kapsz egyetlen egyenest, ha a feladat külön kiköti, hogy $e$ adott oldalán (félsíkjában) keresed a pontokat.`,
  },

  // ── 8. Szakaszfelező merőleges mint ponthalmaz ───────────────
  { type: 'section', title: 'Szakaszfelező merőleges mint ponthalmaz' },
  {
    type: 'definition',
    term: 'Szakaszfelező merőleges',
    body: `Egy $AB$ szakasz **felezőmerőlegese** (szakaszfelező merőlegese) az az $f$ egyenes, amely átmegy az $AB$ szakasz $F$ felezőpontján, és merőleges az $AB$ egyenesre ($F \\in f$, $AF = FB$ és $f \\perp AB$).`,
  },
  {
    type: 'figure',
    figure: <PerpendicularBisectorFigure />,
    caption: 'Az AB szakasz felezőmerőlegese pontosan az A-tól és B-től egyenlő távolságra lévő pontok halmaza.',
  },
  {
    type: 'rule',
    title: 'A szakaszfelező merőleges ponthalmaz-tétele',
    body: `A síkban két különböző adott ponttól ($A$-tól és $B$-től) **egyenlő távolságra** lévő pontok halmaza ($PA = PB$) az $AB$ szakasz **felezőmerőlegese**.

- Ha $PA < PB$, akkor $P$ a felezőmerőleges $A$-t tartalmazó **nyílt félsíkjában** van.
- Ha $PA > PB$, akkor $P$ a $B$-t tartalmazó **nyílt félsíkban** van.

**Szerkesztése körzővel és vonalzóval:** $A$-ból és $B$-ből is ugyanazzal a $r > \\dfrac{AB}{2}$ sugárral köríveket rajzolunk; a két metszéspontot összekötő egyenes a felezőmerőleges.`,
  },
  {
    type: 'tip',
    title: 'Három ponttól egyenlő távolságra',
    body: `Ha egy $P$ pont három nem egy egyenesen fekvő $A, B, C$ ponttól egyenlő távolságra van ($PA = PB = PC$), akkor rajta van az $AB$ és a $BC$ szakasz felezőmerőlegesén is – ez a két egyenes metszéspontja, vagyis az $ABC$ háromszög **köré írt körének középpontja**!`,
  },

  // ── 9. Szögfelező mint ponthalmaz ────────────────────────────
  { type: 'section', title: 'Szögfelező mint ponthalmaz' },
  {
    type: 'definition',
    term: 'Szögfelező félegyenes',
    body: `Egy konvex $\\angle AOB$ szög **szögfelezője** az az $O$ kezdőpontú $f$ félegyenes, amely a szögtartomány belsejében halad, és a szöget két egyenlő részre bontja ($\\angle AOf = \\angle fOB = \\dfrac{\\alpha}{2}$).`,
  },
  {
    type: 'figure',
    figure: <AngleBisectorFigure />,
    caption: 'A szögfelező minden P pontjából a szárakra bocsátott merőlegesek egyenlő hosszúak: PT₁ = PT₂.',
  },
  {
    type: 'rule',
    title: 'A szögfelező ponthalmaz-tétele',
    body: `Egy konvex szög tartományában a szög **két szárától egyenlő távolságra** lévő pontok halmaza a szög **szögfelező félegyenese**.

**Miért igaz?** A $PT_1O$ és $PT_2O$ derékszögű háromszögekben közös az $OP$ átfogó, és az $O$ csúcsnál lévő hegyesszögek egyenlők ($\\alpha/2$), tehát a két háromszög egybevágó, így $PT_1 = PT_2$. Megfordítva: ha $PT_1 = PT_2$ és $OP$ közös átfogó, a két derékszögű háromszög egybevágó (két oldal és a nagyobbikkal szemközti derékszög egyenlő), ezért $P$ rajta van a szögfelezőn.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi azon pontok halmaza a síkban, amelyek egy adott $e$ egyenestől $5\\text{ cm}$ távolságra vannak?`,
        options: [
          'Egy $e$-vel párhuzamos egyenes.',
          'Két $e$-vel párhuzamos egyenes, $e$ két oldalán $5\\text{ cm}$-re.',
          'Egy $5\\text{ cm}$ sugarú kör.',
          'Az $e$-re merőleges egyenesek halmaza.',
        ],
        correct: 1,
        feedback: `Mindkét oldalon van egy-egy $e$-vel párhuzamos egyenes $5\\text{ cm}$ távolságban, tehát **párhuzamos egyenespár**.`,
      },
      {
        question: `Két pont, $A$ és $B$ távolsága $8\\text{ cm}$. Mi azon $P$ pontok halmaza a síkban, amelyekre $PA = PB$?`,
        options: [
          'Az $AB$ szakasz felezőpontja.',
          'Az $AB$ szakasz felezőmerőlegese.',
          'Az $A$ középpontú, $4\\text{ cm}$ sugarú kör.',
          'Az $AB$ egyenessel párhuzamos egyenespár.',
        ],
        correct: 1,
        feedback: `Két adott ponttól egyenlő távolságra lévő pontok halmaza az őket összekötő szakasz **felezőmerőlegese** (egy teljes egyenes, nem csak a felezőpont!).`,
      },
      {
        question: `Az $\\angle AOB = 74^\\circ$ szög belsejében lévő $P$ pont egyenlő távolságra van az $OA$ és $OB$ száraktól. Mekkora a $\\angle POB$ szög?`,
        options: ['$74^\\circ$', '$37^\\circ$', '$16^\\circ$', '$53^\\circ$'],
        correct: 1,
        feedback: `Mivel $P$ a szög belsejében egyenlő távolságra van a két szártól, rajta van a szögfelezőn, így $\\angle POB = 74^\\circ / 2 = 37^\\circ$.`,
      },
    ],
  },

  // ── 10. EMELT: Két metsző egyenestől egyenlő távolságra ──────
  { type: 'section', title: 'Két metsző egyenestől egyenlő távolságra lévő pontok', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Nagyon fontos különbséget tenni két hasonlóan hangzó feltétel között:
- Ha egy **szög két szárától** (két félegyenestől) kérdeznek egyenlő távolságot a szögtartományon belül, a válasz **egy szögfelező félegyenes**.
- Ha azonban **két metsző egyenestől** ($e$-től és $f$-től) kérdeznek egyenlő távolságot az egész síkban, akkor a két egyenes **négy** szögtartományt (két-két csúcsszöget) alkot – és mind a négy tartományban vannak megfelelő pontok!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két metsző egyenes szögfelezőpárja',
    body: `Két metsző egyenestől ($e$-től és $f$-től) egyenlő távolságra lévő pontok halmaza a síkban a két egyenes által alkotott szögek **két szögfelező egyenese** ($s_1$ és $s_2$).

**Tétel:** Ez a két szögfelező egyenes **merőleges egymásra** ($s_1 \\perp s_2$).

**Bizonyítás:** Legyen a két egyenes által bezárt egyik szög $\\alpha$, a mellékszöge $180^\\circ - \\alpha$. A két szomszédos szögtartomány szögfelezői közötti szög:
$$
\\frac{\\alpha}{2} + \\frac{180^\\circ - \\alpha}{2} = \\frac{180^\\circ}{2} = 90^\\circ.
$$
A csúcsszögek szögfelezői pedig egymás egyenes meghosszabbításai, így valóban két egymásra merőleges teljes egyenest kapunk.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Vizsgacsapda: egyenes vs. félegyenes',
    body: `Olvasd el pontosan a szöveget! Ha „az $e$ és $f$ metsző **egyenesektől** egyenlő távolságra” szerepel, **mindkét** szögfelező egyenes megoldás. Ha csak az egyiket rajzolod meg egy összetett ponthalmaz-feladatban, a metszéspontok felét elveszíted!`,
  },

  // ── 11. EMELT: Összetett ponthalmazok, diszkusszió, bizonyítás
  { type: 'section', title: 'Összetett ponthalmaz-feladatok, diszkusszió és kétirányú bizonyítás', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségi kedvelt feladata, hogy **egyszerre két (vagy három) geometriai feltételt** kell teljesítenie a keresett $P$ pontnak. Ekkor minden feltételhez külön-külön megkeressük a nevezetes ponthalmazt ($H_1$ és $H_2$), majd a megoldás a **metszetük**: $H_1 \\cap H_2$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CompoundLocusFigure />,
    caption: 'Összetett ponthalmaz: az A és B ponttól egyenlő távolságra (f) és az e egyenestől d távolságra (p₁, p₂) lévő pontok metszete általános helyzetben 2 pont (P₁, P₂).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Diszkusszió: hány megoldás lehet?',
    body: `Egy összetett ponthalmaz-feladatnál az adatok egymáshoz viszonyított helyzetétől függően változhat a megoldások száma. Például: keressük azokat a $P$ pontokat, amelyekre $PA = PB$ (ponthalmaza az $f$ felezőmerőleges) **és** $d(P, e) = d > 0$ (ponthalmaza a $p_1, p_2$ párhuzamos egyenespár):
- **Általános eset ($AB$ nem merőleges $e$-re, vagyis $f \\nparallel e$):** az $f$ egyenes mindkét párhuzamos egyenest ($p_1$-et és $p_2$-t is) egy-egy pontban metszi → **2 megoldás** ($P_1, P_2$).
- **Különleges eset ($AB \\perp e$, vagyis $f \\parallel e$):**
  - Ha $f$ egybeesik $p_1$-gyel vagy $p_2$-vel (vagyis az $AB$ felezőpontjának távolsága $e$-től pontosan $d$) → **végtelen sok megoldás** (egy teljes egyenes).
  - Ha $f$ nem esik egybe egyikkel sem ($d(F, e) \\neq d$) → **0 megoldás** (nincs ilyen pont).

Hasonlóan, ha $H_1$ egy $f$ egyenes és $H_2$ egy $k(O; r)$ kör:
- $d(O, f) > r \\Rightarrow$ **0 megoldás**;
- $d(O, f) = r \\Rightarrow$ **1 megoldás** (érintés);
- $d(O, f) < r \\Rightarrow$ **2 megoldás** (metszés).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Ponthalmaz-tétel kétirányú bizonyítása',
    body: `Ha az érettségin azt kérik, **bizonyítsd be**, hogy egy $H$ alakzat pontosan egy adott $T$ tulajdonság ponthalmaza, **mindkét irányt** igazolni kell:
1. **Szükségesség ($P \\in H \\Rightarrow P$ teljesíti $T$-t):** ha $P$ az alakzat pontja, akkor teljesül rá a tulajdonság. (Pl. ha $P$ az $AB$ felezőmerőlegesén van, akkor $PA = PB$.)
2. **Elégségesség ($P$ teljesíti $T$-t $\\Rightarrow P \\in H$):** ha egy $P$ pont teljesíti a tulajdonságot, akkor biztosan rajta van az alakzaton. (Pl. ha $PA = PB$, akkor $P$ rajta van az $AB$ felezőmerőlegesén – külön esettel ellenőrizve, ha $P = F$.)

Ha csak az egyik irányt írod le, a bizonyítás hiányos, mert nem zárta ki, hogy $H$-n kívül is léteznek a feltételnek megfelelő pontok!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Két metsző egyenes $56^\\circ$-os szöget zár be egymással. Mekkora szöget zár be egymással a két egyenestől egyenlő távolságra lévő pontok halmazát alkotó két egyenes?`,
        options: ['$28^\\circ$', '$56^\\circ$', '$90^\\circ$', '$124^\\circ$'],
        correct: 2,
        feedback: `Két metsző egyenes szögfelező egyenesei **mindig merőlegesek egymásra**, függetlenül attól, hogy a két eredeti egyenes mekkora szöget zárt be ($28^\\circ + 62^\\circ = 90^\\circ$).`,
      },
      {
        question: `Adott az $AB$ szakasz ($AB = 10\\text{ cm}$) és egy $O$ pont, amelynek az $AB$ felezőmerőlegesétől mért távolsága $6\\text{ cm}$. Hány olyan $P$ pont van a síkban, amelyre $PA = PB$ és $OP = 6\\text{ cm}$?`,
        options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
        correct: 1,
        feedback: `A $PA = PB$ halmaz az $f$ felezőmerőleges, az $OP = 6\\text{ cm}$ halmaz az $O$ középpontú, $r = 6\\text{ cm}$ sugarú kör. Mivel $d(O, f) = 6\\text{ cm} = r$, a kör **érinti** $f$-et, tehát pontosan **1 megoldás** van.`,
      },
      {
        question: `Adott két különböző pont, $A$ és $B$, valamint egy $e$ egyenes, amelyre $AB \\perp e$. Az $AB$ szakasz $F$ felezőpontjának távolsága $e$-től $5\\text{ cm}$. Hány olyan $P$ pont van, amelyre $PA = PB$ és $d(P, e) = 3\\text{ cm}$?`,
        options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
        correct: 0,
        feedback: `Mivel $AB \\perp e$, az $AB$ felezőmerőlegese ($f$) párhuzamos $e$-vel, és tőle $5\\text{ cm}$ távolságban halad. A $d(P, e) = 3\\text{ cm}$ egyenespár két egyenese $3\\text{ cm}$-re van $e$-től, így egyik sem esik egybe $f$-fel → **0 megoldás**.`,
      },
      {
        question: `Egy ponthalmaz-tétel bizonyításánál mit kell igazolni a „ha $P \\in H$, akkor $P$ teljesíti a feltételt” irány mellett?`,
        options: [
          'Hogy $H$ tartalmaz legalább egy pontot.',
          'Hogy ha $P$ teljesíti a feltételt, akkor $P \\in H$.',
          'Hogy $H$ egyenes vagy kör.',
          'Hogy a feltétel nem tartalmaz egyenlőtlenséget.',
        ],
        correct: 1,
        feedback: `A kétirányú (ekvivalencia) bizonyításhoz mindkét implikáció kell: $P \\in H \\Rightarrow T(P)$ és $T(P) \\Rightarrow P \\in H$ (vagy ennek kontrapozíciója: $P \\notin H \\Rightarrow \\neg T(P)$).`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Szögek:** hegyes ($0^\\circ < \\alpha < 90^\\circ$), derék ($90^\\circ$), tompa ($90^\\circ < \\alpha < 180^\\circ$), egyenes ($180^\\circ$), homorú ($180^\\circ < \\alpha < 360^\\circ$).',
      '**Mellékszögek és csúcsszögek:** mellékszögek összege $180^\\circ$, csúcsszögek egyenlők; két egyenes hajlásszöge $\\le 90^\\circ$.',
      '**Párhuzamosokat metsző szelő:** egyállású szögek egyenlők, váltószögek egyenlők, társszögek összege $180^\\circ$ (és megfordítva: ezek a párhuzamosság feltételei).',
      '**Párhuzamos / merőleges szárú szögek:** egyenlők, vagy összegük $180^\\circ$.',
      '**Nevezetes ponthalmazok:** adott ponttól $r$-re → **kör**; adott egyenestől $d$-re → **párhuzamos egyenespár**; két ponttól egyenlő távolságra → **szakaszfelező merőleges**; szög két szárától egyenlő távolságra → **szögfelező félegyenes**.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Két metsző egyenestől egyenlő távolságra:** a két egyenes által bezárt szögek **két, egymásra merőleges szögfelező egyenese** ($s_1 \\perp s_2$).',
      '**Összetett ponthalmazok:** az egyes feltételek ponthalmazainak **metszetét** ($H_1 \\cap H_2$) kell meghatározni.',
      '**Diszkusszió:** mindig vizsgáld meg a speciális helyzeteket (párhuzamosság, érintés, egybeesés) – a megoldások száma lehet $0, 1, 2$ vagy végtelen sok!',
      '**Kétirányú bizonyítás:** ponthalmaz igazolásakor $P \\in H \\Rightarrow T(P)$ és $T(P) \\Rightarrow P \\in H$ egyaránt szükséges.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a **Kidolgozott feladatok** fülön, hogyan használjuk ezeket a tételeket konkrét szögkeresésekben, tipikus csapdák elkerülésében és pontozott érettségi feladatokban!`,
  },
];
