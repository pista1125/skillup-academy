import type { LessonBlock } from '../../../types';
import {
  CentralReflectionPointFigure,
  CentralReflectionTriangleFigure,
  CentralSegmentParallelogramFigure,
  CentralSymmetryShapesFigure,
  ParallelogramSymmetryFigure,
} from './figures';

/**
 * 8.3 Középpontos tükrözés, középpontos szimmetria – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kozeppontosTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A tengelyes tükrözésnél egy **egyenesre** (tengelyre) tükröztünk, most viszont egy **egyetlen pontra** — a tükrözés **középpontjára** — fogunk tükrözni. A **középpontos tükrözés** és a **középpontos szimmetria** a 8. osztályos geometria egyik kulcsfogalma: segítségével villámgyorsan megérthetők a **paralelogramma**, a **téglalap**, a **rombusz** és a **négyzet** legfontosabb tulajdonságai, és gyakran visszaköszön a koordináta-rendszeres vagy alakzatfelismerő felvételi feladatokban is.`,
  },

  // ── 1. A középpontos tükrözés fogalma és szerkesztése ─────
  { type: 'section', title: 'A középpontos tükrözés fogalma és szerkesztése' },
  {
    type: 'definition',
    term: 'Középpontos tükrözés',
    body: `Adott a síkon egy rögzített $O$ pont, a **tükrözés középpontja**. A $P$ pont $O$-ra vonatkozó középpontos tükörképe az a $P'$ pont, amelyre:
- ha $P \\ne O$, akkor az $O$ pont a $PP'$ szakasz **felezőpontja** (vagyis $P$, $O$, $P'$ egy egyenesen van, $O$ a két pont között fekszik, és $OP = OP'$);
- ha $P = O$, akkor tükörképe önmaga: $O' = O$.`,
  },
  {
    type: 'figure',
    figure: (
      <CentralReflectionPointFigure
        variant="construction"
        showCompassArc
        distLeft="d"
        distRight="d"
        title="A P pont tükrözése az O középpontra"
        footer="P, O, P' egy egyenesre esnek, és PO = OP'"
      />
    ),
    caption: 'A középpontos tükrözésnél O mindig a PP′ szakasz felezőpontja: ugyanakkora távolságra mérjük át P′-t az O pont túloldalára.',
  },
  {
    type: 'rule',
    title: 'Szerkesztés körzővel és vonalzóval, illetve négyzethálón',
    body: `**Körzővel és vonalzóval** (egy $P$ pont tükrözése $O$-ra):
1. Húzzuk meg a $P$ pontból az $O$-n áthaladó **félegyenest** (vagy egyenest)!
2. Vegyük körzőnyílásba az $OP$ távolságot, és $O$-ból mérjük fel az ellenkező irányba — a metszéspont lesz a $P'$ tükörkép!
3. Sokszög (például háromszög) tükrözéséhez elég a **csúcsokat** külön-külön tükrözni, majd a képcsúcsokat az eredeti sorrendben összekötni.

**Négyzethálón (lépésszámlálással):**
- Számold le, hány egységet lépsz $P$-ből $O$-ba (például *3-at jobbra, 2-t fel*)!
- Majd lépj **ugyanannyit ugyanabba az irányba** $O$-ból tovább (*még 3-at jobbra, 2-t fel*), így pontosan $P'$-be érkezel!`,
  },
  {
    type: 'figure',
    figure: (
      <CentralReflectionTriangleFigure
        variant="right-triangle"
        showConstruction
        showRightAngles
        title="Derékszögű háromszög középpontos tükrözése"
        footer="Az eredeti ABC és a tükrözött A′B′C′ derékszögű háromszög egybevágó, a derékszög megmarad"
      />
    ),
    caption: 'Minden csúcsot az O ponton túlra, azonos távolságra mérünk fel. A derékszög (magyar negyedkörív + pont jelöléssel) a tükörképen is pontosan 90°-os marad.',
  },
  {
    type: 'mistake',
    title: 'Az OP távolság rossz ponttól való felmérése',
    wrong: `„Lemérem az $OP$ távolságot, és a $P$ ponttól indulva mérem fel az $O$ irányába.”`,
    why: `Ha $P$-től indulva méred fel az $OP$ távolságot $O$ felé, akkor pontosan **visszaérkezel az $O$ pontba**!`,
    right: `A körző hegyét mindig az **$O$ középpontba** szúrd, és $O$-tól mérd fel az $OP$ távolságot a $PO$ félegyenes túloldalára, így lesz $O$ a $PP'$ szakasz felezőpontja.`,
  },

  // ── 2. A középpontos tükrözés tulajdonságai ───────────────
  { type: 'section', title: 'A középpontos tükrözés tulajdonságai' },
  {
    type: 'rule',
    title: 'Egybevágóság, körüljárás és a 180°-os forgatás',
    body: `A középpontos tükrözés **egybevágósági transzformáció**, ezért:
- **Távolságtartó:** bármely két pont távolsága megegyezik a képeik távolságával ($AB = A'B'$).
- **Szögtartó:** minden szög képe vele egyenlő nagyságú szög.
- **Megtartja a körüljárási irányt!** Ha az $A \\to B \\to C$ csúcsok az óramutató járásával ellentétes sorrendben követik egymást, akkor $A' \\to B' \\to C'$ is pontosan ugyanolyan körüljárású lesz *(ellentétben a tengelyes tükrözéssel, amely megfordítja a körüljárást)*.
- **Megegyezik a $180^\\circ$-os forgatással:** az $O$ középpontra való tükrözés pontosan ugyanazt a pontot adja, mintha az alakzatot $O$ körül $180^\\circ$-kal elforgatnánk (bármely irányba).`,
  },
  {
    type: 'figure',
    figure: (
      <CentralReflectionPointFigure
        variant="rotation-equiv"
        showRotationArc
        title="Középpontos tükrözés = 180°-os forgatás O körül"
        footer="Az O középpont körül 180°-kal elforgatott P pont pontosan a P′ tükörképbe jut"
      />
    ),
    caption: 'A 180°-os félkörív mutatja, miért tartja meg a középpontos tükrözés a körüljárási irányt: a síkban „elfordítjuk” az alakzatot, nem pedig „átfordítjuk” a tengely túloldalára.',
  },
  {
    type: 'rule',
    title: 'Fixpont, fix egyenesek és párhuzamos szakaszok',
    body: `1. **Egyetlen fixpont:** A középpontos tükrözésnek **pontosan 1 fixpontja** (helyben maradó pontja) van: maga az **$O$ középpont** ($O' = O$). Minden más $P \\ne O$ pont elmozdul.
2. **Fix egyenesek:** Azok az egyenesek maradnak önmagukban (az egész egyenes önmagára képződik), amelyek **átmennek az $O$ középponton**. Vigyázat: ilyenkor az egyenes mint alakzat önmagára képződik, de a rajta lévő pontok ($O$ kivételével) helyet cserélnek a másik oldalon lévő párjukkal!
3. **Egyenes és szakasz képe:** Ha egy $e$ egyenes **nem** megy át $O$-n, akkor a képe olyan $e'$ egyenes, amely **párhuzamos** $e$-vel ($e' \\parallel e$), és $O$-tól ugyanakkora távolságra van a túloldalon. Hasonlóan bármely $AB$ szakasz képe **párhuzamos és egyenlő hosszúságú** vele: $AB \\parallel A'B'$ és $AB = A'B'$.`,
  },
  {
    type: 'figure',
    figure: (
      <CentralSegmentParallelogramFigure
        showParallelogramEdges
        title="Szakasz középpontos tükörképe: AB = A′B′ és AB ∥ A′B′"
        footer="Ha O nincs az AB egyenesen, az A, B, A′, B′ pontok mindig egy paralelogramma csúcsai"
      />
    ),
    caption: 'Mivel O felezi az AA′ és BB′ szakaszokat, az AB és A′B′ szakaszok párhuzamosak és egyenlők — így az ABA′B′ négyszög paralelogramma!',
  },
  {
    type: 'text',
    body: `Hasonlítsuk össze röviden a három tanult egybevágósági transzformációt (a forgatás általános esetét a 8.4-es altémában részletezzük):

| Tulajdonság | Tengelyes tükrözés ($t$) | Eltolás ($\\vec{v} \\ne \\vec{0}$) | Középpontos tükrözés ($O$) |
|---|---|---|---|
| **Fixpontok száma** | Végtelen sok ($t$ pontjai) | Nincs ($0$ db) | **Pontosan $1$ ($O$)** |
| **Körüljárási irány** | Megváltozik (ellentétes) | Megmarad | **Megmarad** |
| **Szakasz és képe** | Egyenlő (ált. nem párhuzamos) | Párhuzamos és egyenlő | **Párhuzamos és egyenlő** |
| **Kétszer egymás után** | Eredeti alakzat | $2\\vec{v}$ eltolás | **Eredeti alakzat** |`,
  },

  // ── 3. Középpontosan szimmetrikus alakzatok ──────────────
  { type: 'section', title: 'Középpontosan szimmetrikus alakzatok' },
  {
    type: 'definition',
    term: 'Középpontosan szimmetrikus alakzat',
    body: `Egy síkidomot **középpontosan szimmetrikusnak** nevezünk, ha létezik a síkon olyan $O$ **szimmetriaközéppont**, amelyre az alakzatot tükrözve **önmagát** kapjuk vissza (vagyis minden $P$ pontjának az $O$-ra vonatkozó tükörképe is az alakzathoz tartozik).`,
  },
  {
    type: 'figure',
    figure: (
      <CentralSymmetryShapesFigure
        mode="quad-comparison"
        title="Középpontosan szimmetrikus és nem szimmetrikus síkidomok"
        footer="A téglalap, rombusz, szabályos hatszög középpontos; a szabályos háromszög NEM középpontos!"
      />
    ),
    caption: 'Fontos különbség: attól, hogy egy alakzat „nagyon szép” és tengelyesen szimmetrikus (mint a szabályos háromszög), még nem biztos, hogy középpontosan is szimmetrikus!',
  },
  {
    type: 'rule',
    title: 'Mely alakzatok középpontosan szimmetrikusak, és melyek nem?',
    body: `**Középpontosan szimmetrikus alakzatok:**
- **Kör:** a középpontja szimmetriaközéppont (emellett végtelen sok szimmetriatengelye van).
- **Paralelogramma (és minden speciális fajtája: téglalap, rombusz, négyzet):** a két átló metszéspontja a szimmetriaközéppont.
- **Szabályos páros oldalszámú sokszögek** ($4, 6, 8, 10, \\dots$ oldalúak, azaz $2k$-szögek): a középpontjukra (a szemközti csúcsokat összekötő főátlók metszéspontjára) szimmetrikusak, mert minden csúccsal pontosan szemben áll egy másik csúcs.
- **Egyéb alakzatok:** szakasz (felezőpontja), egyenes (bármely pontja!), párhuzamos egyenespár; nagybetűk közül például az **H, I, N, O, S, X, Z** betűk.

**NEM középpontosan szimmetrikusak (bár tengelyesen szimmetrikusak lehetnek!):**
- **Szabályos páratlan oldalszámú sokszögek:** szabályos háromszög ($3$), szabályos ötszög ($5$), szabályos hétszög ($7$). Egy csúccsal szemben itt oldal áll, nem csúcs!
- **Egyenlő szárú háromszög, deltoid, egyenlő szárú (húr-) trapéz:** van tengelyes szimmetriájuk, de **nincs** szimmetriaközéppontjuk.`,
  },
  {
    type: 'figure',
    figure: (
      <CentralSymmetryShapesFigure
        mode="symmetry-contrast"
        title="Tengelyes és középpontos szimmetria összevetése négyszögeknél"
        footer="Az általános paralelogramma CSAK középpontosan szimmetrikus; a deltoid CSAK tengelyesen!"
      />
    ),
    caption: 'A három leggyakoribb felvételi csapda egy ábrán: a paralelogramma (általános esetben) tengelyesen nem szimmetrikus, a deltoid pedig középpontosan nem az.',
  },
  {
    type: 'text',
    body: `Az alábbi táblázat segít gyorsan rendszerezni a nevezetes síkidomok szimmetriáit:

| Síkidom | Szimmetriatengelyek száma | Középpontosan szimmetrikus? | Hol van az $O$ középpont? |
|---|---|---|---|
| **Általános paralelogramma** | $0$ | **Igen** | Átlók metszéspontja |
| **Téglalap** (nem négyzet) | $2$ (oldalfelező merőlegesek) | **Igen** | Átlók metszéspontja |
| **Rombusz** (nem négyzet) | $2$ (átlók egyenesei) | **Igen** | Átlók metszéspontja |
| **Négyzet** | $4$ | **Igen** | Átlók metszéspontja |
| **Deltoid / Egyenlő szárú trapéz** | $1$ | **Nem** | — |
| **Szabályos háromszög / ötszög** | $3$ / $5$ | **Nem** | — |
| **Szabályos hatszög / nyolcszög** | $6$ / $8$ | **Igen** | Szemközti csúcsokat összekötő átlók metszéspontja |
| **Kör** | Végtelen sok | **Igen** | A kör középpontja |`,
  },
  {
    type: 'mistake',
    title: '„A szabályos háromszögnek és az egyenlő szárú trapéznak van középpontos szimmetriája”',
    wrong: `„Minden szabályos sokszög és minden szimmetrikus trapéz középpontosan szimmetrikus is.”`,
    why: `Ha a szabályos háromszöget (vagy az egyenlő szárú trapézt) $180^\\circ$-kal elforgatjuk, a csúcsa **lefelé** fog mutatni (a trapéz rövidebb alapja alulra kerül), vagyis **nem** fedi le önmagát!`,
    right: `Csak a **páros oldalszámú** szabályos sokszögek ($4, 6, 8, \\dots$) középpontosan szimmetrikusak. A szabályos $3$- és $5$-szög, valamint az egyenlő szárú trapéz és a deltoid **nem** középpontosan szimmetrikus.`,
  },

  // ── 4. A paralelogramma tulajdonságai a középpontos szimmetriából ──
  { type: 'section', title: 'A paralelogramma tulajdonságai a középpontos szimmetriából' },
  {
    type: 'text',
    body: `A középpontos szimmetria egyik legszebb alkalmazása, hogy **egyetlen gondolattal levezethetjük belőle a paralelogramma összes fontos tulajdonságát**! Tudjuk, hogy minden paralelogramma középpontosan szimmetrikus az átlói $O$ metszéspontjára. Mit jelent ez az $A, B, C, D$ csúcsokra?`,
  },
  {
    type: 'figure',
    figure: (
      <ParallelogramSymmetryFigure
        showDiagonals
        showSideTicks
        showDiagTicks
        angleA="α"
        angleC="α"
        angleB="β"
        angleD="β"
        title="A paralelogramma középpontos szimmetriája az O pontra"
        footer="O-ra tükrözve A ↔ C és B ↔ D, ezért az átlók felezik egymást, a szemközti oldalak és szögek egyenlők"
      />
    ),
    caption: 'Az O középpontra tükrözve A képe C, B képe D (és viszont). Ebből azonnal következik az oldalak, szögek és átlók minden alapvető tulajdonsága.',
  },
  {
    type: 'rule',
    title: 'Mit kapunk a középpontos szimmetriából a paralelogrammában?',
    body: `Mivel az $O$ pontra való tükrözés az $A$ csúcsot $C$-be, a $B$ csúcsot $D$-be viszi ($A \\leftrightarrow C$, $B \\leftrightarrow D$):
1. **Az átlók felezik egymást:** $O$ az $AC$ és a $BD$ szakasz felezőpontja is, ezért **$AO = OC$** és **$BO = OD$**.
2. **Szemközti oldalak egyenlők és párhuzamosak:** az $AB$ oldal képe a $CD$ oldal, a $BC$ oldal képe az $AD$ oldal. Mivel a középpontos tükrözés távolságtartó és egy szakasz képe párhuzamos az eredetivel: **$AB = CD$, $AB \\parallel CD$** és **$AD = BC$, $AD \\parallel BC$**.
3. **Szemközti szögek egyenlők:** a $\\sphericalangle DAB$ szög képe a $\\sphericalangle BCD$ szög, ezért **$\\alpha = \\gamma$** és **$\\beta = \\delta$**.
4. **Szomszédos szögek összege $180^\\circ$:** mivel $\\alpha + \\beta + \\alpha + \\beta = 360^\\circ$, minden két szomszédos szög összege **$\\alpha + \\beta = 180^\\circ$** (társszögek a párhuzamos oldalak között).

*Megfordítás (paralelogramma felismerése):* Ha egy négyszög átlói felezik egymást, vagy egy szemközti oldalpárja párhuzamos és egyenlő hosszúságú, akkor a négyszög biztosan középpontosan szimmetrikus — vagyis **paralelogramma**!`,
  },
  {
    type: 'tip',
    title: 'Hogyan különül el a téglalap és a rombusz az átlók alapján?',
    body: `Mind a téglalap, mind a rombusz paralelogramma, ezért mindkettőben **felezik egymást az átlók**. A többlettulajdonságuk:
- **Téglalap:** az átlók **egyenlő hosszúak** ($AC = BD$, tehát $OA = OB = OC = OD$), és minden belső szög $90^\\circ$.
- **Rombusz:** az átlók **merőlegesek egymásra** ($AC \\perp BD$), és felezik a belső szögeket.
- **Négyzet:** az átlók **egyenlők ÉS merőlegesek** is!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Definíció:** $P$ középpontos tükörképe $O$-ra az a $P'$ pont, amelyre $O$ a $PP'$ szakasz felezőpontja ($PO = OP'$); az egyetlen fixpont maga $O$.`,
      `**Tulajdonságok:** egybevágósági transzformáció (távolság- és szögtartó), **megtartja a körüljárási irányt**, és **megegyezik az $O$ körüli $180^\\circ$-os forgatással**.`,
      `**Szakasz és egyenes képe:** $AB \\parallel A'B'$ és $AB = A'B'$; minden $O$-n átmenő egyenes önmagára képződik.`,
      `**Középpontosan szimmetrikus alakzatok:** kör, paralelogramma, téglalap, rombusz, négyzet, páros oldalszámú szabályos sokszögek ($2k$-szögek). Nem középpontos a szabályos háromszög, ötszög, deltoid és az egyenlő szárú trapéz.`,
      `**Paralelogramma tulajdonságai:** a középpontos szimmetriából azonnal adódik, hogy a szemközti oldalak párhuzamosak és egyenlők, a szemközti szögek egyenlők, és az átlók felezik egymást.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Az $A$ pontot tükrözzük az $O$ középpontra, így kapjuk az $A'$ pontot. Ha $AO = 4{,}5\\text{ cm}$, mekkora az $AA'$ szakasz hossza?`,
        options: ['$2{,}25\\text{ cm}$', '$4{,}5\\text{ cm}$', '$9\\text{ cm}$'],
        correct: 2,
        feedback: `Mivel az $O$ pont az $AA'$ szakasz felezőpontja, $OA' = AO = 4{,}5\\text{ cm}$, így a teljes távolság $AA' = 2 \\cdot 4{,}5 = \\mathbf{9\\text{ cm}}$.`,
      },
      {
        question: `Melyik állítás IGAZ a középpontos tükrözésre?`,
        options: [
          'Megváltoztatja a sokszög körüljárási irányát.',
          'Megegyezik a középpont körüli $180^\\circ$-os forgatással.',
          'Végtelen sok fixpontja van.',
        ],
        correct: 1,
        feedback: `A középpontos tükrözés pontosan megegyezik az $O$ körüli $180^\\circ$-os forgatással, ezért **megtartja** a körüljárási irányt, és csak **1** fixpontja van ($O$).`,
      },
      {
        question: `Az alábbi négy síkidom közül melyiknek VAN középpontos szimmetriája, de NINCS tengelyes szimmetriája (általános esetben)?`,
        options: ['Szabályos ötszög', 'Deltoid', 'Paralelogramma', 'Egyenlő szárú trapéz'],
        correct: 2,
        feedback: `Az általános **paralelogramma** középpontosan szimmetrikus az átlók metszéspontjára, viszont nincs szimmetriatengelye. A másik három alakzatnak nincs középpontos szimmetriája.`,
      },
      {
        question: `Az $ABCD$ paralelogramma két átlójának metszéspontja $O$. Ha $AO = 6\\text{ cm}$ és $BD = 10\\text{ cm}$, mennyi az $AC + BO$ összeg?`,
        options: ['$11\\text{ cm}$', '$16\\text{ cm}$', '$17\\text{ cm}$'],
        correct: 2,
        feedback: `A középpontos szimmetria miatt az átlók felezik egymást: $AC = 2 \\cdot AO = 12\\text{ cm}$ és $BO = BD : 2 = 5\\text{ cm}$. Tehát $AC + BO = 12 + 5 = \\mathbf{17\\text{ cm}}$.`,
      },
      {
        question: `Hány közös tulajdonsága van a szabályos hatszögnek és a szabályos háromszögnek a szimmetria terén? Melyik állítás helyes?`,
        options: [
          'Mindkettő középpontosan szimmetrikus.',
          'Csak a szabályos hatszög középpontosan szimmetrikus.',
          'Egyik sem középpontosan szimmetrikus.',
        ],
        correct: 1,
        feedback: `A páros oldalszámú szabályos sokszögek (pl. szabályos hatszög) középpontosan szimmetrikusak, a páratlan oldalszámúak (pl. szabályos háromszög) nem.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott mintapéldák: pont és háromszög tükrözése, középpont megkeresése két pontból vagy szakaszból, szimmetrikus alakzatok felismerése és paralelogrammás felvételi feladatok.`,
  },
];
