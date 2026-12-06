import type { LessonBlock } from '../../../types';
import {
  CentralAngleAlternateFigure,
  CentralFixLinesFigure,
  CentralLettersSymmetryFigure,
  CentralReflectionPointFigure,
  CentralReflectionTriangleFigure,
  CentralSegmentParallelogramFigure,
  CentralSymmetryShapesFigure,
  ParallelogramSymmetryFigure,
  TwoPerpendicularAxesFigure,
} from './figures';

/**
 * 8.3 Középpontos tükrözés, középpontos szimmetria – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kozeppontosTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A tengelyes tükrözésnél egy **egyenesre** (tengelyre) tükröztünk, most viszont egy **egyetlen pontra** — a tükrözés **középpontjára** — fogunk tükrözni. A **középpontos tükrözés** és a **középpontos szimmetria** a 8. osztályos geometria egyik kulcsfogalma: segítségével villámgyorsan megérthetők a **paralelogramma**, a **téglalap**, a **rombusz** és a **négyzet** legfontosabb tulajdonságai, és gyakran visszaköszön a négyzethálós, szögszámításos vagy alakzatfelismerő felvételi feladatokban is.`,
  },

  // ── 1. A középpontos tükrözés fogalma és szerkesztése ─────
  { type: 'section', title: 'A középpontos tükrözés fogalma és szerkesztése' },
  {
    type: 'definition',
    term: 'Középpontos tükrözés',
    body: `Adott a síkon egy rögzített $O$ pont, a **tükrözés középpontja**. A $P$ pont $O$-ra vonatkozó középpontos tükörképe az a $P'$ pont, amelyre:
- ha $P \\ne O$, akkor az $O$ pont a $PP'$ szakasz **felezőpontja** (vagyis $P$, $O$, $P'$ egy egyenesen van, $O$ a két pont között fekszik, és **$OP = OP'$**);
- ha $P = O$, akkor tükörképe önmaga: **$O' = O$**.`,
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
2. Vegyük körzőnyílásba az $OP$ távolságot, szúrjuk a körzőt az **$O$ pontba**, és mérjük fel ugyanezt a távolságot az ellenkező irányba — a metszéspont lesz a $P'$ tükörkép!
3. Sokszög (például háromszög vagy négyszög) tükrözéséhez elég a **csúcsokat** külön-külön tükrözni, majd a képcsúcsokat az eredeti sorrendben összekötni.

**Négyzethálón (lépésszámlálással):**
- Számold le, hány egységet lépsz $P$-ből $O$-ba (például *3-at jobbra, 2-t fel*)!
- Majd lépj **ugyanannyit ugyanabba az irányba** $O$-ból tovább (*még 3-at jobbra, 2-t fel*), így pontosan $P'$-be érkezel!
- *Fordítva (középpont keresése):* ha $P$ és $P'$ adott, akkor az $O$ középpont pontosan a $PP'$ szakasz **felezőpontja** — a két pont közti vízszintes és függőleges elmozdulást egyszerűen **felezd meg**!`,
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
    title: 'Egybevágóság, körüljárástartás, fixpont és fix egyenesek',
    body: `A középpontos tükrözés **egybevágósági transzformáció**, ezért a következő alaptulajdonságai vannak:
- **Távolságtartó:** bármely két pont távolsága megegyezik a képeik távolságával ($AB = A'B'$).
- **Szögtartó:** minden szög képe vele egyenlő nagyságú szög ($\\sphericalangle A'B'C' = \\sphericalangle ABC$).
- **Terület- és kerülettartó:** minden síkidom képe vele egybevágó, így a kerülete és a területe is változatlan.
- **Megtartja a körüljárási irányt!** Ha az $A \\to B \\to C$ csúcsok az óramutató járásával ellentétes sorrendben követik egymást, akkor $A' \\to B' \\to C'$ is pontosan ugyanolyan körüljárású lesz *(ellentétben a tengelyes tükrözéssel, amely megfordítja a körüljárást)*.
- **Egyetlen fixpont:** kizárólag maga az **$O$ középpont** marad helyben ($O' = O$). Minden más $P \\ne O$ pont elmozdul.
- **Fix egyenesek:** pontosan az **$O$ középponton átmenő egyenesek** képződnek önmagukra ($f' = f$). Vigyázat: ilyenkor az egyenes mint alakzat változatlan marad, de a rajta lévő pontok ($O$ kivételével) helyet cserélnek a túloldali párjukkal ($Q \\leftrightarrow Q'$)!
- **Kétszer egymás után önmaga inverze:** ha egy alakzatot kétszer egymás után tükrözünk ugyanarra az $O$ pontra, pontosan az **eredeti alakzatot** kapjuk vissza.`,
  },
  {
    type: 'figure',
    figure: (
      <CentralFixLinesFigure
        title="Fix egyenes (O-n átmegy) és párhuzamos képegyenes (O-n nem megy át)"
        footer="f = f' önmagára képződik (de Q ↔ Q'); e ∥ e' és O-tól való távolságuk egyenlő (d = d)"
      />
    ),
    caption: 'Az O középponton átmenő f egyenes fix egyenes, míg az O-n át nem menő e egyenes képe a vele párhuzamos e′ egyenes.',
  },
  {
    type: 'text',
    body: `Hasonlítsuk össze röviden a tanult egybevágósági transzformációk legfontosabb tulajdonságait:

| Tulajdonság | Tengelyes tükrözés ($t$) | Eltolás ($\\vec{v} \\ne \\vec{0}$) | Középpontos tükrözés ($O$) |
|---|---|---|---|
| **Fixpontok száma** | Végtelen sok ($t$ pontjai) | Nincs ($0$ db) | **Pontosan $1$ ($O$)** |
| **Fix egyenesek** | $t$ és a $t$-re merőlegesek | $\\vec{v}$-vel párhuzamosak | **Az $O$-n átmenő egyenesek** |
| **Körüljárási irány** | Megváltozik (ellentétes) | Megmarad | **Megmarad** |
| **Szakasz és képe** | Egyenlő (ált. nem párhuzamos) | Párhuzamos és egyenlő | **Párhuzamos és egyenlő** |
| **Kétszer egymás után** | Eredeti alakzat | $2\\vec{v}$ eltolás | **Eredeti alakzat** |`,
  },
  {
    type: 'tip',
    title: 'Miért marad meg a körüljárási irány középpontos tükrözésnél?',
    body: `A **tengelyes tükrözésnél** mintha kiemelnéd a papírlapból a háromszöget és megfordítanád a túloldalára — ezért a bal és a jobb oldal felcserélődik. A **középpontos tükrözésnél** viszont az alakzat végig a síkban marad, csak $180^\\circ$-kal elfordul $O$ körül, így az $A \\to B \\to C$ sorrend iránya **nem változik meg**.`,
  },

  // ── 3. Szakaszok és egyenesek képe: párhuzamos és egyenlő szakaszok ──
  { type: 'section', title: 'Szakaszok és egyenesek képe: párhuzamos és egyenlő szakaszok' },
  {
    type: 'rule',
    title: 'Szakasz és egyenes képe középpontos tükrözésnél',
    body: `Legyen $e$ egy tetszőleges egyenes, és $AB$ egy tetszőleges szakasz:
1. **Ha $O$ nincs rajta az $e$ egyenesen:** az $e$ egyenes képe olyan $e'$ egyenes, amely **párhuzamos** $e$-vel ($e' \\parallel e$), és az $O$ ponttól **ugyanakkora merőleges távolságra** van a túloldalon ($d(O, e) = d(O, e')$). A két párhuzamos egyenes távolsága tehát éppen $2d$.
2. **Szakasz képe:** bármely $AB$ szakasz képe vele **párhuzamos és egyenlő hosszúságú** szakasz:
   $$AB \\parallel A'B' \\qquad \\text{és} \\qquad AB = A'B'$$
   *(Az $A \\to B$ irány pontosan ellentétes az $A' \\to B'$ iránnyal.)*
3. **Paralelogramma keletkezése:** ha $O$ nincs rajta az $AB$ egyenesen, akkor az $A, B, A', B'$ pontok ebben a sorrendben mindig egy **paralelogramma** csúcsai, amelynek átlói az $AA'$ és $BB'$ szakaszok, metszéspontjuk pedig $O$.
4. **Különleges esetek:**
   - Ha $O$ pontosan az $AB$ szakasz **felezőpontja**, akkor $A' = B$ és $B' = A$, tehát a szakasz **önmagára képződik**.
   - Ha $O$ egy egyenesen van az $AB$ szakasszal, akkor $A'B'$ ugyanarra az egyenesre esik.`,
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
    type: 'tip',
    title: 'Mikor lesz az ABA′B′ négyszög téglalap, rombusz vagy négyzet?',
    body: `Az $ABA'B'$ négyszög átlói az $AA'$ és $BB'$ szakaszok, amelyek az $O$ pontban felezik egymást:
- Ha **$OA = OB$**, akkor az átlók egyenlők ($AA' = BB'$) $\\implies$ **téglalap**!
- Ha **$OA \\perp OB$**, akkor az átlók merőlegesek ($AA' \\perp BB'$) $\\implies$ **rombusz**!
- Ha **$OA = OB$ ÉS $OA \\perp OB$**, akkor az átlók egyenlők és merőlegesek is $\\implies$ **négyzet**!`,
  },

  // ── 4. Középpontosan szimmetrikus alakzatok ──────────────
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
- **Egyéb geometriai alakzatok:** szakasz (felezőpontja), egyenes (bármely pontja!), párhuzamos egyenespár (a középpárhuzamos bármely pontja).

**NEM középpontosan szimmetrikusak (egyik sem!):**
- **Egyetlen háromszög sem!** (Sem az általános, sem az egyenlő szárú, sem a derékszögű, sem a szabályos háromszög!) Miért? Mert a $3$ csúcsot nem lehet párokba rendezni: egy csúccsal szemben oldal áll, nem csúcs.
- **Szabályos páratlan oldalszámú sokszögek** ($3, 5, 7, 9, \\dots$ oldalúak): ugyanezért $180^\\circ$-kal elforgatva a csúcsok oldalak helyére kerülnek.
- **Általános és egyenlő szárú (húr-) trapéz** (ha nem paralelogramma): a két különböző hosszúságú alap helyet cserélne $180^\\circ$-os elforgatásnál.
- **Általános deltoid** (ha nem rombusz): a rövidebb és hosszabb szárak helyet cserélnének.`,
  },
  {
    type: 'tip',
    title: 'Gyors csúcs-pár próba sokszögeknél',
    body: `Ha egy sokszög középpontosan szimmetrikus, akkor minden csúcsának léteznie kell egy pontosan átellenes tükörkép-csúcsának ($A \\leftrightarrow A'$), és minden oldalának léteznie kell egy vele **párhuzamos és egyenlő hosszúságú** szemközti oldalának! Ezért egyetlen **páratlan** oldalszámú sokszög (pl. háromszög, ötszög) sem lehet középpontosan szimmetrikus.`,
  },
  {
    type: 'mistake',
    title: 'A szabályos háromszög és az egyenlő szárú trapéz téves besorolása',
    wrong: `„Minden szabályos sokszög és minden szimmetrikus trapéz középpontosan szimmetrikus is.”`,
    why: `Ha a szabályos háromszöget (vagy az egyenlő szárú trapézt) $180^\\circ$-kal elforgatjuk, a csúcsa **lefelé** fog mutatni (a trapéz rövidebb alapja alulra kerül), vagyis **nem** fedi le önmagát!`,
    right: `Csak a **páros oldalszámú** szabályos sokszögek ($4, 6, 8, \\dots$) középpontosan szimmetrikusak. Egyetlen háromszög, általános deltoid vagy nem paralelogramma trapéz **sem** középpontosan szimmetrikus.`,
  },

  // ── 5. A paralelogramma tulajdonságai középpontos szimmetriából ──
  { type: 'section', title: 'A paralelogramma tulajdonságai középpontos szimmetriából' },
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
    title: 'Hogyan különül el a téglalap, a rombusz és a négyzet az átlók alapján?',
    body: `Mind a téglalap, mind a rombusz paralelogramma, ezért mindkettőben **felezik egymást az átlók**. A többlettulajdonságuk:
- **Téglalap:** az átlók **egyenlő hosszúak** ($AC = BD$, tehát $OA = OB = OC = OD$), és minden belső szög $90^\\circ$.
- **Rombusz:** az átlók **merőlegesek egymásra** ($AC \\perp BD$), és felezik a belső szögeket.
- **Négyzet:** az átlók **egyenlők ÉS merőlegesek** is!`,
  },

  // ── 6. Középpontos és tengelyes szimmetria összehasonlítása ──
  { type: 'section', title: 'Középpontos és tengelyes szimmetria összehasonlítása' },
  {
    type: 'text',
    body: `A 8. osztályos felvételin az egyik kedvenc kérdéstípus, hogy különböző síkidomokat vagy nyomtatott nagybetűket kell **négy csoportba** sorolni aszerint, van-e **tengelyes** és/vagy **középpontos** szimmetriájuk. Ne tévesszen meg: a két szimmetria független egymástól — lehet csak az egyik, csak a másik, mindkettő, vagy egyik sem!`,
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
    type: 'figure',
    figure: (
      <CentralLettersSymmetryFigure
        title="A négy szimmetria-kategória nagybetűkkel (N, H, A, F)"
        footer="N: csak középpontos | H: mindkettő | A: csak tengelyes | F: egyik sem"
      />
    ),
    caption: 'Nyomtatott nagybetűkön is azonnal látszik a négy kategória: az N, S, Z csak középpontosan, az A, M, T, V csak tengelyesen, a H, I, O, X mindkét módon szimmetrikus.',
  },
  {
    type: 'text',
    body: `Az alábbi összefoglaló táblázat tartalmazza a felvételin leggyakrabban kérdezett síkidomokat és nagybetűket:

| Kategória | Tengelyes szimmetria? | Középpontos szimmetria? | Példák (síkidomok és nagybetűk) |
|---|---|---|---|
| **Csak tengelyes** | **Igen** ($\\ge 1$ tengely) | **Nem** | Egyenlő szárú és szabályos háromszög, szabályos ötszög, deltoid (nem rombusz), egyenlő szárú trapéz; betűk: **A, B, C, D, E, K, M, T, U, V, W, Y** |
| **Csak középpontos** | **Nem** ($0$ tengely) | **Igen** | Általános paralelogramma, négyágú szélkerék; betűk: **N, S, Z** |
| **Mindkettő** | **Igen** ($\\ge 2$ tengely) | **Igen** | Téglalap ($2$), rombusz ($2$), négyzet ($4$), szabályos $2k$-szögek ($6, 8, \\dots$), kör ($\\infty$), szakasz ($2$); betűk: **H, I, O, X** |
| **Egyik sem** | **Nem** | **Nem** | Általános háromszög, általános trapéz, általános négyszög; betűk: **F, G, J, L, P, Q, R** |`,
  },
  {
    type: 'tip',
    title: 'Szimmetriatengelyek száma és a középpontos szimmetria kapcsolata',
    body: `Hasznos ökölszabály sokszögeknél és betűknél:
- Ha egy alakzatnak **két egymásra merőleges** szimmetriatengelye van (pl. téglalap, rombusz, négyzet, **H, I, O, X**), akkor **biztosan** középpontosan is szimmetrikus a két tengely metszéspontjára!
- Ha viszont egy alakzatnak **csak egyetlen** szimmetriatengelye van (pl. deltoid, egyenlő szárú trapéz, egyenlő szárú háromszög, **A, M, T**), akkor **nem** lehet középpontosan szimmetrikus!`,
  },

  // ── 7. Szögszámítás és szakaszszámítás középpontos tükrözéssel ──
  { type: 'section', title: 'Szögszámítás és szakaszszámítás középpontos tükrözéssel' },
  {
    type: 'rule',
    title: 'Három kulcseszköz szögszámításhoz és szakaszszámításhoz',
    body: `Ha egy feladatban középpontos tükrözés (vagy paralelogramma) szerepel, az alábbi három összefüggéssel szinte minden ismeretlen szög és szakasz azonnal kiszámítható:
1. **Egybevágó háromszögek az $O$ pont körül:** Ha az $AB$ szakaszt tükrözzük az $O$ pontra $A'B'$-be, akkor $\\triangle OAB \\cong \\triangle OA'B'$, mert $OA = OA'$, $OB = OB'$ és $AB = A'B'$.
2. **Váltószögek a párhuzamos képszakaszokon:** Mivel **$AB \\parallel A'B'$**, az $AA'$ (vagy $BB'$) metsző egyenes mentén **egyenlő váltószögek** keletkeznek:
   $$\\sphericalangle OAB = \\sphericalangle OA'B' \\qquad \\text{és} \\qquad \\sphericalangle OBA = \\sphericalangle OB'A'$$
   Az $O$ pontnál pedig **csúcsszögek** keletkeznek ($\\sphericalangle AOB = \\sphericalangle A'OB'$).
3. **Kétszeres távolság (felezőpont-szabály):** Minden $P$ pontra $PP' = 2 \\cdot OP$. Ha egy feladatban $P$ pontot egymás után két különböző pontra tükrözünk, érdemes egyenes mentén felvázolni a távolságokat!`,
  },
  {
    type: 'figure',
    figure: (
      <CentralAngleAlternateFigure
        angleA="α"
        angleA1="α"
        angleB="β"
        labelAB="a"
        labelA1B1="a"
        title="Egybevágó háromszögek és váltószögek középpontos tükrözésnél"
        footer="AB ∥ A'B' miatt OAB∠ = OA'B'∠ = α (váltószögek), és △OAB ≅ △OA'B'"
      />
    ),
    caption: 'A párhuzamos AB és A′B′ szakaszokat az AA′ egyenes metszi: a váltószögek egyenlősége (α = α) és a szakaszok egyenlősége (OA = OA′, OB = OB′, AB = A′B′) közvetlenül adja a szögszámítás eredményét.',
  },
  {
    type: 'tip',
    title: 'Középpont megtalálása két szakaszból vagy két pontpárból',
    body: `Ha a feladatban adott egy $AB$ szakasz és a középpontos tükörképe, $A'B'$, de az $O$ középpont nincs berajzolva: kösd össze $A$-t $A'$-vel és $B$-t $B'$-vel! A két összekötő egyenes **metszéspontja** pontosan az $O$ középpont lesz.`,
  },

  // ── 8. Középpontos tükrözés mint 180°-os forgatás és két merőleges tengelyes tükrözés ──
  { type: 'section', title: 'Középpontos tükrözés mint 180°-os forgatás és két merőleges tengelyes tükrözés' },
  {
    type: 'rule',
    title: 'Két fontos kapcsolat más transzformációkkal',
    body: `A középpontos tükrözés két másik alapvető transzformációval is szoros kapcsolatban áll:
1. **Középpontos tükrözés = $180^\\circ$-os forgatás:** Az $O$ középpontra való tükrözés pontosan ugyanazt a $P'$ pontot adja minden $P$-re, mint az **$O$ pont körüli $180^\\circ$-os elforgatás** (mindegy, hogy pozitív $+180^\\circ$ vagy negatív $-180^\\circ$ irányba forgatunk). Ez magyarázza, miért tartja meg a körüljárási irányt!
2. **Két merőleges tengelyre való egymás utáni tükrözés:** Ha egy $P$ pontot először egy $t_1$ tengelyre tükrözünk ($P_1$), majd a kapott $P_1$ pontot egy $t_1$-re **merőleges** $t_2$ tengelyre tükrözünk ($P'$), akkor a végeredmény pontosan a két tengely **$O$ metszéspontjára vett középpontos tükrözés**!
   - A két tengelyes tükrözés sorrendje felcserélhető: mindkét sorrend ugyanabba a $P'$ pontba visz.
   - Ez egyben megmagyarázza, miért középpontosan szimmetrikus minden olyan alakzat, amelynek **két egymásra merőleges szimmetriatengelye** van (például a téglalap, a rombusz, a négyzet és a **H, I, O, X** betűk)!`,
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
    type: 'figure',
    figure: (
      <TwoPerpendicularAxesFigure
        title="Két merőleges tengelyre tükrözés = középpontos tükrözés O-ra"
        footer="t₁ ⊥ t₂ esetén P → P₁ → P' pontosan az O metszéspontra vett középpontos tükörkép"
      />
    ),
    caption: 'A függőleges t₁, majd a rá merőleges vízszintes t₂ tengelyre való tükrözés először a vízszintes, aztán a függőleges irányt fordítja meg — együtt pontosan az O metszéspontra való középpontos tükrözést adják.',
  },
  {
    type: 'tip',
    title: 'Koordinátás és négyzethálós gyors szabály az origóra',
    body: `Ha a koordináta-rendszerben az **$O(0; 0)$ origóra** tükrözöl egy $P(x; y)$ pontot, akkor az $x$- és az $y$-tengelyre való egymás utáni tükrözés miatt mindkét koordináta előjele megfordul:
$$P(x; y) \\longmapsto P'(-x; -y)$$
Például a $P(3; -2)$ pont origóra vett középpontos tükörképe $P'(-3; 2)$.`,
  },

  // ── 9. Tipikus hibák és gyors ellenőrzési lista középpontos tükrözésnél ──
  { type: 'section', title: 'Tipikus hibák és gyors ellenőrzési lista középpontos tükrözésnél' },
  {
    type: 'mistake',
    title: 'A körüljárási irány és a tengelyes tükrözés összekeverése',
    wrong: `„Mivel tükrözésről van szó, a középpontos tükrözés is megfordítja a sokszög körüljárási irányát.”`,
    why: `Csak a **tengelyes** tükrözés fordítja meg a körüljárási irányt (mintha átlapoznánk egy átlátszó fóliát). A **középpontos** tükrözés $180^\\circ$-os forgatás a síkban, ezért a csúcsok körüljárása változatlan marad.`,
    right: `A középpontos tükrözés **megtartja a körüljárási irányt** — éppúgy, mint az eltolás és minden forgatás.`,
  },
  {
    type: 'mistake',
    title: 'A fix egyenes pontjainak téves értelmezése',
    wrong: `„Ha az $f$ egyenes átmegy az $O$ középponton, akkor az $f$ egyenes minden pontja fixpont.”`,
    why: `Az $f$ egyenes **egészében** marad önmagában ($f' = f$), de a rajta lévő pontok $O$ kivételével elmozdulnak: az $O$ egyik oldaláról átkerülnek a másik oldalára ($Q \\mapsto Q'$).`,
    right: `Középpontos tükrözésnél kizárólag az **$O$ középpont** fixpont ($1$ darab). Az $O$-n átmenő egyenesek **fix egyenesek**, de nem pontonként fixek.`,
  },
  {
    type: 'tip',
    title: '5 pontos gyors ellenőrzési lista felvételi feladatokhoz',
    body: `Mielőtt leírod a végeredményt, futtasd végig ezt az 5 gyors ellenőrzést:
1. **Felezőpont-próba:** $O$ valóban pontosan félúton van minden $P$ és $P'$ pont között?
2. **Párhuzamosság és hossz:** Minden $AB$ oldal párhuzamos és egyenlő hosszú a képével ($A'B' \\parallel AB$, $A'B' = AB$)?
3. **Körüljárás:** Az $A \\to B \\to C$ és az $A' \\to B' \\to C'$ sorrend ugyanabba az irányba (pl. mindkettő óra ellenében) halad?
4. **„Fejjel lefelé” teszt szimmetriánál:** Ha $180^\\circ$-kal elforgatod a lapot, az alakzat pontosan ugyanúgy néz ki?
5. **Paralelogramma-jelzőfény:** Ha látod, hogy egy négyszög átlói felezik egymást, azonnal írd rá: *középpontosan szimmetrikus $\\implies$ paralelogramma!*`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Definíció:** $P$ középpontos tükörképe $O$-ra az a $P'$ pont, amelyre $O$ a $PP'$ szakasz felezőpontja ($PO = OP'$); az egyetlen fixpont maga $O$.`,
      `**Tulajdonságok:** egybevágósági transzformáció (távolság-, szög- és területtartó), **megtartja a körüljárási irányt**, fix egyenesei az $O$-n átmenő egyenesek.`,
      `**Szakasz és egyenes képe:** $AB \\parallel A'B'$ és $AB = A'B'$; ha $O$ nincs rajta az $AB$ egyenesen, az $ABA'B'$ négyszög paralelogramma.`,
      `**Középpontosan szimmetrikus alakzatok:** kör, paralelogramma, téglalap, rombusz, négyzet, páros oldalszámú szabályos sokszögek ($2k$-szögek). Nem középpontos egyetlen háromszög, a páratlan szabályos sokszögek, a deltoid és az egyenlő szárú trapéz.`,
      `**Paralelogramma tulajdonságai:** a középpontos szimmetriából azonnal adódik, hogy a szemközti oldalak párhuzamosak és egyenlők, a szemközti szögek egyenlők, a szomszédosak összege $180^\\circ$, és az átlók felezik egymást.`,
      `**Kapcsolat más transzformációkkal:** a középpontos tükrözés megegyezik az $O$ körüli **$180^\\circ$-os forgatással**, valamint két **$O$-ban metsző merőleges tengelyre** való egymás utáni tükrözéssel.`,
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
        question: `Egy $e$ egyenes $3{,}5\\text{ cm}$ távolságra halad el az $O$ ponttól. Milyen messze van egymástól az $e$ egyenes és az $O$-ra vett $e'$ tükörképe?`,
        options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$0\\text{ cm}$ (metszik egymást)'],
        correct: 1,
        feedback: `$e' \\parallel e$, és mindkét egyenes $3{,}5\\text{ cm}$-re van $O$-tól az ellenkező oldalon, így a távolságuk $2 \\cdot 3{,}5 = \\mathbf{7\\text{ cm}}$.`,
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
        question: `Melyik nyomtatott nagybetűpáros áll kizárólag olyan betűkből, amelyek **csak középpontosan** szimmetrikusak (tengelyesen NEM)?`,
        options: ['H és X', 'N és Z', 'A és M', 'O és I'],
        correct: 1,
        feedback: `Az **N** és a **Z** (valamint az **S**) csak középpontosan szimmetrikus, nincs szimmetriatengelyük. A H, X, O, I mindkét módon, az A és M csak tengelyesen szimmetrikus.`,
      },
      {
        question: `A $P$ pontot először a $t_1$, majd a $t_1$-re merőleges $t_2$ egyenesre tükrözzük. Melyik egyetlen transzformációval egyenértékű a két lépés?`,
        options: [
          'Eltolással',
          'A $t_1$ és $t_2$ metszéspontjára vett középpontos tükrözéssel',
          'A metszéspont körüli $90^\\circ$-os forgatással',
        ],
        correct: 1,
        feedback: `Két egymásra merőleges tengelyre való egymás utáni tükrözés mindig a metszéspontjukra vett **középpontos tükrözéssel** ($180^\\circ$-os forgatással) egyenlő.`,
      },
      {
        question: `Hány szimmetriaközéppontja van egy szabályos ötszögnek, és hány egy szabályos nyolcszögnek?`,
        options: [
          'Mindkettőnek $1$',
          'Az ötszögnek $0$, a nyolcszögnek $1$',
          'Az ötszögnek $5$, a nyolcszögnek $8$',
        ],
        correct: 1,
        feedback: `A páratlan oldalszámú szabályos ötszögnek **nincs ($0$)** szimmetriaközéppontja, a páros oldalszámú szabályos nyolcszögnek pedig pontosan **$1$** (a középpontja).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott mintapéldák: pont és háromszög tükrözése, középpont megkeresése, párhuzamos egyenesek és váltószögek, két merőleges tengelyre tükrözés, szimmetria-besorolás és paralelogrammás felvételi feladatok.`,
  },
];
