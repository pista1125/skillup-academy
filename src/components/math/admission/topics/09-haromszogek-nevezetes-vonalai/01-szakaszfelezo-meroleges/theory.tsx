import type { ExamType, LessonBlock } from '../../../types';
import {
  CircumcenterAngleRadiusFigure,
  CircumcenterByTriangleTypeFigure,
  CircumcenterObtuseAngleFigure,
  PerpBisectorConstructionFigure,
  PerpBisectorDefinitionFigure,
  PerpBisectorHalfPlanesFigure,
  PerpBisectorTriangleSideFigure,
  ThreePointsCircleConstructionFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Definíció:** az $AB$ szakasz **felezőmerőlegese** az az egyenes, amely **merőleges** az $AB$ szakaszra ($f \\perp AB$), és áthalad a szakasz **$F$ felezőpontján** ($AF = FB$).`,
  `**Alaptulajdonság:** a szakaszfelező merőleges **minden egyes pontja egyenlő távolságra van** a szakasz két végpontjától ($PA = PB$).`,
  `**Félsíkokra bontás:** az $f$ egyenes két félsíkra osztja a síkot: az $A$-oldali félsík pontjai $A$-hoz ($QA < QB$), a $B$-oldali félsík pontjai $B$-hez vannak közelebb ($RB < RA$).`,
  `**Szerkesztés körzővel és vonalzóval:** vegyél fel egy $AB$ felénél nagyobb körzőnyílást ($r > \\frac{AB}{2}$), rajzolj köríveket $A$-ból és $B$-ből is, majd kösd össze a két metszéspontot ($M_1M_2$).`,
  `**Háromszög keletkezése:** a felezőmerőleges bármely $P$ ($P \\neq F$) pontja az $A$ és $B$ végpontokkal **egyenlő szárú háromszöget** ($PA = PB$) alkot, a $PFA$ és $PFB$ rész-háromszögek pedig **derékszögűek** ($90^\\circ$ az $F$ pontnál).`,
  `**Szöveges feladatok:** ha egy adott úton vagy egyenesen keressük azt a pontot, amely egyenlő távol van két helytől ($A$ és $B$), akkor az $AB$ felezőmerőlegesét metsszük el az adott egyenessel.`,
];

const SUMMARY_NYOLCADIK = [
  `**Mértani hely (ponthalmaz):** a sík pontjai közül **pontosan azok** vannak rajta az $AB$ szakasz felezőmerőlegesén, amelyek egyenlő távolságra vannak $A$-tól és $B$-től ($P \\in f \\iff PA = PB$). A félsíkok pontjaira $QA < QB$ vagy $RB < RA$.`,
  `**Szerkesztés:** $A$-ból és $B$-ből azonos, $r > \\frac{AB}{2}$ sugárral rajzolt körívek $M_1, M_2$ metszéspontjait kötjük össze — két pont egyértelműen meghatározza az $f$ egyenest.`,
  `**A köré írt kör középpontja ($K$):** egy háromszög három oldalának felezőmerőlegese **egy pontban ($K$, gyakran $O$-val is jelölik) metszi egymást**. Mivel $KA = KB = KC = R$, ez a pont a háromszög **köré írt körének középpontja**.`,
  `**A $K$ pont helye:** **hegyesszögű** háromszögben a háromszög **belsejében**, **derékszögű** háromszögben az **átfogó felezőpontjában** ($R = \\frac{c}{2}$), **tompaszögű** háromszögben a háromszögön **kívül** található.`,
  `**Szögszámítási trükk:** a $K$-t a csúcsokkal összekötő sugarak ($KA = KB = KC = R$) **egyenlő szárú háromszögeket** ($KAB$, $KBC$, $KCA$) alkotnak, így alapon fekvő szögeik egyenlők!`,
  `**Három ponton átmenő kör:** három nem egy egyenesen fekvő ponton ($A, B, C$) **egyetlen kör** halad át; középpontját elég **két** szakaszfelező merőleges metszéspontjaként megszerkeszteni.`,
];

/**
 * 9.1 Szakaszfelező merőleges, a köré írt kör – ELMÉLET (Tananyag fül).
 * A szakaszcímekre a Kidolgozott feladatok `basedOn` mezői pontos egyezéssel hivatkoznak!
 * Látható szakaszok: 6. o. -> 6 szakasz, 8. o. -> 9 szakasz.
 */
export const felezoMerolegesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha egy egyenes szakaszt pontosan félbe szeretnél vágni úgy, hogy a vágás **merőleges** is legyen rá, akkor a **szakaszfelező merőlegest** keresed. A 6. osztályos felvételin elengedhetetlen, hogy biztosan meg tudd **szerkeszteni körzővel és vonalzóval**, ismerd a legszebb tulajdonságát ($PA = PB$), tudd eldönteni, melyik végponthoz van közelebb egy pont, és használni tudd kerület-, távolság- és szögszámításokban.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szakaszfelező merőleges először mint **ponthalmaz (mértani hely)** jelenik meg, majd ebből egyetlen lépésben jutunk el a háromszögek egyik legfontosabb nevezetes pontjához: a három oldalfelező merőleges metszéspontjához, a **köré írt kör középpontjához ($K$, sok tankönyvben $O$)**. Különösen fontos tudni, hol helyezkedik el $K$ hegyes-, derék- és tompaszögű háromszögben, hogyan számolunk a sugarakkal ($R = KA = KB = KC$), és hogyan szerkesztünk három ponton átmenő kört.`,
  },

  // ── 1. Fogalom és tulajdonság (6. o. & 8. o.) ────────────────────────────
  {
    type: 'section',
    title: 'A szakaszfelező merőleges fogalma és tulajdonsága',
  },
  {
    type: 'definition',
    term: 'Szakaszfelező merőleges',
    body: `Az $AB$ szakasz **felezőmerőlegese** (röviden: szakaszfelező merőleges) az az $f$ egyenes, amely egyszerre teljesíti a következő **két** feltételt:
1. áthalad az $AB$ szakasz $F$ **felezőpontján** ($AF = FB = \\frac{AB}{2}$), és
2. **merőleges** az $AB$ szakaszra ($f \\perp AB$, vagyis $90^\\circ$-os szöget zár be vele).`,
  },
  {
    type: 'figure',
    figure: <PerpBisectorDefinitionFigure />,
    caption: 'Az f egyenes merőleges az AB szakaszra, felezi azt (AF = FB), és minden P pontjára teljesül, hogy PA = PB.',
  },
  {
    type: 'rule',
    title: 'A szakaszfelező merőleges alaptulajdonsága',
    body: `- A szakaszfelező merőleges az $AB$ szakasz **szimmetriatengelye**: ha a lapot az $f$ egyenes mentén félbehajtjuk, az $A$ és a $B$ végpont pontosan fedi egymást.
- Ebből rögtön következik a legfontosabb tulajdonság: **az $f$ egyenes minden egyes $P$ pontja egyenlő távolságra van az $A$ és a $B$ végponttól:**
$$PA = PB.$$
- A felezőmerőleges **egyenes**, tehát mindkét irányban végtelenül továbbhalad — nem csak a szakasz fölött, hanem alatta is minden pontjára igaz, hogy $PA = PB$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a merőlegest és a felezőt',
    wrong: `„Bármelyik egyenes, amely merőleges az $AB$ szakaszra — vagy bármelyik egyenes, amely átmegy az $F$ felezőponton — szakaszfelező merőleges.”`,
    why: `Két feltételnek kell **egyszerre** teljesülnie! Egy $A$-hoz közeli merőleges nem felez ($AF \\neq FB$), míg egy $F$-en átmenő ferde egyenes nem merőleges ($\\neq 90^\\circ$).`,
    right: `Mindig ellenőrizd mindkét feltételt: **felez is** ($AF = FB$) **és merőleges is** ($90^\\circ$)!`,
  },

  // ── 2. Szerkesztés (6. o. & 8. o.) ───────────────────────────────────────
  {
    type: 'section',
    title: 'Szerkesztés körzővel és vonalzóval',
  },
  {
    type: 'rule',
    title: 'A szerkesztés 4 lépése (mérés nélkül)',
    body: `Adott az $AB$ szakasz. Így szerkeszd meg a felezőmerőlegesét pusztán **körzővel és egyenes vonalzóval** (beosztás használata nélkül):
1. Nyisd ki a körződet az $AB$ szakasz felénél **szigorúan nagyobb** távolságra ($r > \\frac{AB}{2}$)!
2. Szúrd a körzőt az **$A$ végpontba**, és rajzolj körívet a szakasz fölé és alá!
3. **Ugyanazzal az $r$ körzőnyílással** szúrd a körzőt a **$B$ végpontba**, és rajzolj körívet úgy, hogy metssze az előző íveket két különböző pontban ($M_1$ és $M_2$)!
4. Vonalzóval kösd össze az $M_1$ és $M_2$ pontokat — ez a meghosszabbított egyenes az $AB$ szakasz felezőmerőlegese! (Ahol metszi $AB$-t, az pontosan az $F$ felezőpont.)`,
  },
  {
    type: 'figure',
    figure: <PerpBisectorConstructionFigure />,
    caption: 'M₁ és M₂ egyenlő távol vannak A-tól és B-től, ezért az őket összekötő egyenes pontosan az AB felezőmerőlegese.',
  },
  {
    type: 'rule',
    title: 'Mekkora legyen az r körzőnyílás?',
    body: `| Körzőnyílás ($r$) | Mi történik a két körívvel? | Alkalmas szerkesztésre? |
|---|---|---|
| $r < \\frac{AB}{2}$ | A két körív egyáltalán nem éri el egymást | **Nem** ($0$ metszéspont) |
| $r = \\frac{AB}{2}$ | Csak az $F$ felezőpontban érintik egymást | **Nem** (csak $1$ közös pont, nem határoz meg egyenest) |
| $r > \\frac{AB}{2}$ | Két különböző pontban ($M_1, M_2$) metszik egymást | **Igen!** (Kényelmes választás: kb. $\\frac{2}{3} AB$ vagy $\\frac{3}{4} AB$) |`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Miért ne válassz túl kicsi körzőnyílást?',
    body: `Ha $r$ csak hajszálnyival nagyobb, mint $\\frac{AB}{2}$, akkor az $M_1$ és $M_2$ pontok nagyon közel kerülnek egymáshoz, és a vonalzóval húzott egyenes könnyen elferdül. Válassz bátran kb. az $AB$ szakasz kétharmadának megfelelő nyílást!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Miért működik pontosan ez a szerkesztés?',
    body: `Az $M_1$ és $M_2$ metszéspontokra az azonos körzőnyílás miatt teljesül, hogy $M_1 A = M_1 B = r$ és $M_2 A = M_2 B = r$. A ponthalmaz-tétel megfordítása miatt mindkét pont rajta van az $AB$ felezőmerőlegesén — két különböző pont pedig egyértelműen meghatározza az $f$ egyenest!`,
  },

  // ── 3. Ponthalmaz és félsíkok (6. o. & 8. o.) ────────────────────────────
  {
    type: 'section',
    title: 'A szakaszfelező merőleges mint ponthalmaz és a félsíkok',
  },
  {
    type: 'definition',
    term: 'Szakaszfelező merőleges mint ponthalmaz (mértani hely)',
    body: `A sík pontjai közül **pontosan azok** vannak egyenlő távolságra két adott $A$ és $B$ ponttól ($PA = PB$), amelyek rajta fekszenek az $AB$ szakasz **felezőmerőlegesén**.

A szabály **mindkét irányban** igaz:
- Ha $P$ rajta van az $f$ felezőmerőlegesen $\\implies$ biztosan $PA = PB$.
- Ha egy $P$ pontra igaz, hogy $PA = PB$ $\\implies$ $P$ biztosan rajta van az $f$ felezőmerőlegesen!`,
  },
  {
    type: 'rule',
    title: 'Melyik végponthoz van közelebb egy pont? (Félsíkokra bontás)',
    body: `Az $f$ felezőmerőleges a teljes síkot **három részre** bontja az $A$-tól és $B$-től mért távolság szerint:

| A pont helye a síkon | Távolságviszony | Jelentése |
|---|---|---|
| Az **$A$-t tartalmazó félsíkban** (pl. $Q$) | $QA < QB$ | A pont az **$A$ végponthoz** van közelebb |
| Pontosan az **$f$ felezőmerőlegesen** (pl. $P$) | $PA = PB$ | Egyenlő távolságra van $A$-tól és $B$-től |
| A **$B$-t tartalmazó félsíkban** (pl. $R$) | $RB < RA$ | A pont a **$B$ végponthoz** van közelebb |`,
  },
  {
    type: 'figure',
    figure: <PerpBisectorHalfPlanesFigure />,
    caption: 'A felezőmerőleges határvonal: az A-oldali félsík minden pontja A-hoz, a B-oldali félsík minden pontja B-hez van közelebb.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PerpBisectorDefinitionFigure
        showOffLinePointQ
        footer="P az f egyenesen van (PA = PB); Q a B-oldali félsíkban van (QB < QA)."
      />
    ),
    caption: 'Mértani hely: csak a felezőmerőleges pontjai (P) vannak egyenlő távol A-tól és B-től; a kívül eső Q pontnál QB < QA.',
  },

  // ── 4. Egyenlő szárú háromszögek és számítások (6. o. & 8. o.) ───────────
  {
    type: 'section',
    title: 'Számítások és egyenlő távolságok a felezőmerőlegesen',
  },
  {
    type: 'rule',
    title: 'Három azonnali következtetés számítási feladatokhoz',
    body: `1. **Szakasz felezése:** ha $F$ a felezőmerőleges és az $AB$ szakasz metszéspontja, akkor $AF = FB = \\frac{AB}{2}$, illetve $AB = 2 \\cdot AF$.
2. **Egyenlő szárú háromszög:** ha az $f$ felezőmerőlegesen felveszünk egy $P$ ($P \\neq F$) pontot, akkor $PA = PB$, tehát a $PAB$ háromszög **egyenlő szárú** ($AB$ az alapja). Emiatt alapon fekvő szögei egyenlők:
$$\\sphericalangle PAB = \\sphericalangle PBA.$$
3. **Derékszögű rész-háromszögek:** mivel $PF \\perp AB$, a $PFA$ és $PFB$ háromszögek $F$-nél **derékszögűek** ($90^\\circ$). Így bármelyik hegyesszögből azonnal megkapjuk a másikat:
$$\\sphericalangle APF = 90^\\circ - \\sphericalangle PAF, \\qquad \\sphericalangle APB = 2 \\cdot \\sphericalangle APF.$$`,
  },
  {
    type: 'figure',
    figure: (
      <PerpBisectorDefinitionFigure
        leftHalfLabel="4 cm"
        rightHalfLabel="4 cm"
        paLabel="5 cm"
        pbLabel="5 cm"
        title="Példa: a felezőmerőleges felezi AB-t és egyenlő szárakat ad"
        footer="AB = 8 cm esetén AF = FB = 4 cm; ha PA = 5 cm, akkor PB = 5 cm."
      />
    ),
    caption: 'A felezőmerőleges F pontja felezi az alapot, a P pontból húzott szakaszok pedig egyenlő szárú háromszöget adnak.',
  },
  {
    type: 'tip',
    title: 'Kedvenc felvételi trükk: az oldalfelező merőleges metszi a másik oldalt!',
    body: `Ha egy $ABC$ háromszögben az $AC$ oldal felezőmerőlegese az $E$ pontban metszi a $BC$ oldalt, akkor **azonnal húzd be az $EA$ szakaszt**!
Mivel $E$ rajta van az $AC$ felezőmerőlegesén, ezért **$EA = EC$**. Ebből két aranyat érő dolog következik:
- **Kerülettrükk:** $BE + EA = BE + EC = BC$, vagyis az $ABE$ háromszög kerülete egyszerűen $AB + BC$!
- **Szögtrükk:** az $AEC$ háromszög egyenlő szárú, tehát $\\sphericalangle EAC = \\sphericalangle C$, a külső szöge pedig $\\sphericalangle AEB = 2 \\cdot \\sphericalangle C$!`,
  },
  {
    type: 'figure',
    figure: <PerpBisectorTriangleSideFigure angleCLabel="40°" eaLabel="EA" ecLabel="EC" />,
    caption: 'Az E pont rajta van AC felezőmerőlegesén, ezért EA = EC: így az AEC háromszög egyenlő szárú, alapszögei 40°-osak.',
  },

  // ── 5. Három oldalfelező merőleges és a köré írt kör (8. o.) ─────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A három oldalfelező merőleges és a köré írt kör',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Háromszög köré írt köre',
    body: `Egy háromszög **köré írt köre** az a kör, amely áthalad a háromszög **mindhárom csúcsán** ($A$, $B$ és $C$). Középpontját $K$-val (vagy $O$-val), sugarát nagy $R$-rel jelöljük ($KA = KB = KC = R$).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tétel: a három oldalfelező merőleges egy pontban metszi egymást',
    body: `Egy $ABC$ háromszög mindhárom oldalához ($a = BC$, $b = AC$, $c = AB$) megrajzoljuk az oldalfelező merőlegest ($f_a, f_b, f_c$).

**Miért találkoznak egyetlen $K$ pontban?**
1. Vegyük az $f_c$ (az $AB$ oldal felezőmerőlegese) és $f_a$ (a $BC$ oldal felezőmerőlegese) $K$ metszéspontját! (Mivel $AB$ és $BC$ nem párhuzamosak, a merőlegeseik biztosan metszik egymást.)
2. Mivel $K \\in f_c$, ezért $KA = KB$.
3. Mivel $K \\in f_a$, ezért $KB = KC$.
4. A kettőből együtt: $KA = KB = KC$!
5. Mivel $KA = KC$, a ponthalmaz-tétel megfordítása alapján $K$ biztosan rajta van a harmadik oldal ($AC$) felezőmerőlegesén ($f_b$) is!

Mivel a $K$ pont mindhárom csúcstól egyenlő ($R$) távolságra van, a $K$ középpontú, $R$ sugarú kör mindhárom csúcson áthalad: **minden háromszögnek létezik és egyértelmű a köré írt köre**!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <CircumcenterByTriangleTypeFigure
        variant="acute"
        showCircle
        showRadii
        title="Hegyesszögű háromszög köré írt köre és K középpontja"
        footer="KA = KB = KC = R: a három oldalfelező merőleges K-ban metszi egymást."
      />
    ),
    caption: 'A három oldalfelező merőleges metszéspontja a köré írt kör K középpontja, távolsága mindhárom csúcstól R.',
  },

  // ── 6. A középpont helye a háromszög fajtájától függően (8. o.) ──────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A középpont helye a háromszög fajtájától függően',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hol található K hegyes-, derék- és tompaszögű háromszögben?',
    body: `A köré írt kör $K$ középpontja **nem mindig** esik a háromszög belsejébe! A helyzetét egyedül a háromszög **legnagyobb szöge** dönti el:

| Háromszög fajtája | A $K$ középpont helye | Különleges összefüggés |
|---|---|---|
| **Hegyesszögű** (minden szög $< 90^\\circ$) | a háromszög **belsejében** | mindhárom oldalfelező merőleges belül találkozik |
| **Derékszögű** (egyik szög $= 90^\\circ$) | az **átfogó felezőpontjában** | $R = \\frac{c}{2}$ (Thalész-tétel megfordítása!) |
| **Tompaszögű** (egyik szög $> 90^\\circ$) | a háromszögön **kívül** | a tompaszöggel szemközti (leghosszabb) oldalon túli félsíkban |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircumcenterByTriangleTypeFigure variant="all" />,
    caption: 'A köré írt kör középpontja hegyesszögű háromszögben belül, derékszögűben az átfogó felezőpontjában, tompaszögűben kívül van.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Derékszögű háromszög aranyszabálya',
    body: `Ha az $ABC$ háromszög $C$-nél derékszögű ($\\gamma = 90^\\circ$), akkor az $AB = c$ átfogó a köré írt kör **átmérője**!
- A középpont $K$ pontosan az $AB$ átfogó felezőpontja.
- A köré írt kör sugara az átfogó fele:
$$R = KA = KB = KC = \\frac{c}{2}.$$
- Mivel $KC = KA = KB$, a derékszögű csúcsot az átfogó felezőpontjával összekötő szakasz **feleakkora, mint az átfogó**, és két egyenlő szárú háromszögre ($KAC$ és $KBC$) bontja a derékszögű háromszöget!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <CircumcenterAngleRadiusFigure
        mode="right-triangle-hypotenuse"
        hypotenuseLabel="14 cm"
        radiusLabel="7 cm"
        title="Derékszögű háromszög: K az átfogó felezőpontja (R = c / 2)"
        footer="AB = 14 cm esetén R = KA = KB = KC = 7 cm."
      />
    ),
    caption: 'Derékszögű háromszögben az átfogó átmérő, így a köré írt kör sugara R = c / 2, és KC is pontosan R.',
  },

  // ── 7. Sugarak és szögszámítás (8. o.) ───────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A köré írt kör sugara és szögszámítás sugarakkal',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három egyenlő szárú háromszög a K középpont körül',
    body: `Ha a $K$ középpontot összekötjük a három csúccsal, a sugarak egyenlősége ($KA = KB = KC = R$) miatt **három egyenlő szárú háromszög** keletkezik: $KAB$, $KBC$ és $KCA$.
- A $KAB$ háromszögben: $\\sphericalangle KAB = \\sphericalangle KBA$.
- A $KBC$ háromszögben: $\\sphericalangle KBC = \\sphericalangle KCB$.
- A $KCA$ háromszögben: $\\sphericalangle KCA = \\sphericalangle KAC$.

**Hegyesszögű háromszögben ($K$ belül van):**
A belső szögek összeadódnak a csúcsoknál:
$$\\alpha = \\sphericalangle KAB + \\sphericalangle KAC, \\quad \\beta = \\sphericalangle KBA + \\sphericalangle KBC, \\quad \\gamma = \\sphericalangle KCA + \\sphericalangle KCB.$$
A három különféle alapszög összege mindig pontosan $90^\\circ$! (Mert mindegyik kétszer szerepel az $ABC$ háromszög $180^\\circ$-os szögösszegében.)`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <CircumcenterAngleRadiusFigure
        mode="isosceles-radii"
        givenAngle="35°"
        askedAngle="110°"
        title="Szögszámítás: a sugarak egyenlő szárú háromszögeket alkotnak"
        footer="KA = KB = R miatt ∠KBA = 35°, így ∠AKB = 180° − 70° = 110°."
      />
    ),
    caption: 'Mivel KA = KB = KC = R, a K csúcsból kiinduló sugarak három egyenlő szárú háromszöget hoznak létre.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mi változik tompaszögű háromszögben, amikor K kívül van?',
    body: `Ha $C$-nél tompaszög van ($\\gamma > 90^\\circ$), akkor $K$ az $AB$ oldalon **túl** helyezkedik el. Ilyenkor a $KA$ és $KB$ sugarak **kívülről** csatlakoznak az $AB$ oldalhoz, ezért:
- $\\sphericalangle KAC = \\alpha + \\sphericalangle KAB$, és $\\sphericalangle KBC = \\beta + \\sphericalangle KBA$ (nem kivonni, hanem **összeadni** kell az alapszöget!);
- ugyanakkor $C$-nél a $KC$ sugár továbbra is kettéosztja $\\gamma$-t: $\\sphericalangle KCA + \\sphericalangle KCB = \\gamma$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircumcenterObtuseAngleFigure gammaLabel="115°" akbLabel="130°" />,
    caption: 'Tompaszögű háromszögben K az AB oldalon túl van; a KA = KB = KC = R sugarakkal itt is egyenlő szárú háromszögekből számolunk.',
  },

  // ── 8. Találkozási pont és szöveges feladatok (6. o. & 8. o.) ────────────
  {
    type: 'section',
    title: 'Találkozási pont és szöveges feladatok',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Kincskereső és találkozási pont feladatok (két adott pont)',
    body: `Sok szöveges feladat így hangzik: *„Adott két falu ($A$ és $B$) és egy egyenes út ($e$). Hol építsenek buszmegállót az $e$ úton, hogy a két falutól pontosan egyenlő távolságra legyen?”*

**Megoldási recept:**
1. A két falutól ($A$-tól és $B$-től) egyenlő távolságra lévő pontok pontosan az $AB$ szakasz **$f$ felezőmerőlegesén** vannak.
2. Mivel a megállónak az $e$ úton is rajta kell lennie, a megoldás az **$f$ és az $e$ egyenes metszéspontja ($M$)**!
3. **Különleges eset:** ha az $e$ út párhuzamos az $f$ felezőmerőlegessel (vagyis $e \\perp AB$, de nem felezi $AB$-t), akkor **nincs** megoldás; ha $e$ egybeesik $f$-fel, akkor az út **minden** pontja jó!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <ThreePointsCircleConstructionFigure mode="road-meeting" />,
    caption: 'Az e úton az a pont van egyenlő távol A-tól és B-től, ahol az AB szakasz felezőmerőlegese metszi az utat.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három nem egy egyenesen fekvő ponton átmenő kör megszerkesztése',
    body: `Gyakori szöveges és szerkesztési feladat: *„Három falu ($A, B, C$) nincs egy egyenesen. Hol fúrjanak egy közös kutat, amely mindhárom falutól pontosan egyenlő távolságra van?”* (vagy: *„Szerkessz kört három adott ponton át!”*)

**Szerkesztési lépések:**
1. Kösd össze két-két pontot (pl. $AB$ és $BC$ szakaszok).
2. Szerkeszd meg az $AB$ szakasz $f_{AB}$ felezőmerőlegesét! (Ennek pontjai $A$-tól és $B$-től egyenlő távol vannak.)
3. Szerkeszd meg a $BC$ szakasz $f_{BC}$ felezőmerőlegesét! (Ennek pontjai $B$-től és $C$-től egyenlő távol vannak.)
4. A két felezőmerőleges $K$ metszéspontja a keresett középpont ($KA = KB = KC = R$). Elég **két** felezőmerőlegest megszerkeszteni — a harmadik ellenőrzésként szintén átmegy $K$-n!

**Fontos feltétel:** ha $A, B, C$ **egy egyenesre** esnek, akkor $f_{AB}$ és $f_{BC}$ **párhuzamosak**, nincs metszéspontjuk — három egy egyenesre eső ponton **nem** megy át kör!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ThreePointsCircleConstructionFigure mode="three-points" />,
    caption: 'Három nem egy egyenesen fekvő pont (A, B, C) egyértelműen meghatároz egy kört: a középpont két felezőmerőleges metszéspontja.',
  },

  // ── 9. Tipikus csapdák és gyors ellenőrzés (6. o. & 8. o.) ───────────────
  {
    type: 'section',
    title: 'Tipikus csapdák és gyors ellenőrzés',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Félreérti, mely szakaszok egyenlők a PAB háromszögben',
    wrong: `„Ha $AB = 10\\text{ cm}$ és a felezőmerőlegesen lévő $P$ pontra $PA = 7\\text{ cm}$, akkor $PB = 10\\text{ cm}$.”`,
    why: `A felezőmerőleges $P$ pontja a két végponttól ($A$-tól és $B$-től) van egyenlő távolságra, tehát a két **szár** egyenlő ($PA = PB$), nem az alap és a szár!`,
    right: `Mindig $PA = PB = 7\\text{ cm}$, és a felezőpontnál $AF = FB = \\frac{10}{2} = 5\\text{ cm}$.`,
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Gyors ellenőrzőlista 6. osztályos feladatokhoz',
    body: `- **Mindkét feltétel megvan?** Felez ($AF = FB$) **és** merőleges ($90^\\circ$)?
- **Jó-e a körzőnyílás?** Szigorúan nagyobb, mint $\\frac{AB}{2}$? (Az egyenlőség sem elég!)
- **Derékszögű rész-háromszög:** a $PFA$ háromszögben az $F$-nél lévő szög mindig $90^\\circ$, tehát a két hegyesszög összege $90^\\circ$.
- **Melyik végponthoz közelebb?** Nézd meg, melyik félsíkban (az $f$ egyenes melyik oldalán) fekszik a pont!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a köré írt kör középpontját a beírt körével',
    wrong: `„A három oldalfelező merőleges metszéspontja ($K$) egyenlő távolságra van a háromszög oldalaitól, és mindig a háromszög belsejében van.”`,
    why: `Az oldalfelező merőleges minden pontja a **csúcsoktól** (a szakasz végpontjaitól) van egyenlő távolságra, nem az oldalaktól! Ráadásul tompaszögű háromszögben $K$ **kívülre** kerül.`,
    right: `**Köré írt kör ($K$):** oldalfelező merőlegesek metszéspontja, a **csúcsoktól** van egyenlő ($R$) távolságra ($KA = KB = KC = R$). Az oldalaktól való egyenlő távolság a belső szögfelezőkhöz tartozik.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrzőlista 8. osztályos feladatokhoz',
    body: `- **Hol van $K$?** Nézd meg a háromszög legnagyobb szögét: $< 90^\\circ \\implies$ belül; $= 90^\\circ \\implies$ átfogó felezőpontja ($R = \\frac{c}{2}$); $> 90^\\circ \\implies$ kívül!
- **Sugár vagy átmérő?** Ha a kérdés átmérőt kér, ne felejtsd el megszorozni $R$-et $2$-vel ($d = 2R$); derékszögű háromszögnél maga az átfogó az átmérő ($d = c$)!
- **Egyenlő szárú háromszögek:** $KA = KB = KC = R$ miatt mindig keress egyenlő alapszögeket a $KAB, KBC, KCA$ háromszögekben!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés: 4 hatodik + 4 nyolcadik) ─────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Az $AB$ szakasz hossza $12\\text{ cm}$, felezőmerőlegese az $f$ egyenes, amely az $F$ pontban metszi $AB$-t. A $P$ pont rajta van az $f$ egyenesen, és $PA = 8\\text{ cm}$. Mekkora $AF$ és $PB$?`,
        levels: HATODIK,
        options: ['$AF = 6\\text{ cm},\\; PB = 6\\text{ cm}$', '$AF = 6\\text{ cm},\\; PB = 8\\text{ cm}$', '$AF = 8\\text{ cm},\\; PB = 12\\text{ cm}$'],
        correct: 1,
        feedback: `Mivel $F$ felezi az $AB$ szakaszt, $AF = 12 : 2 = 6\\text{ cm}$. A felezőmerőleges pontja egyenlő távol van $A$-tól és $B$-től, így $PB = PA = \\mathbf{8\\text{ cm}}$.`,
      },
      {
        question: `Egy $10\\text{ cm}$-es $AB$ szakasz felezőmerőlegesét szerkesztjük körzővel és vonalzóval. Mekkora körzőnyílással **NEM** tudjuk megszerkeszteni?`,
        levels: HATODIK,
        options: ['$5\\text{ cm}$-rel', '$6\\text{ cm}$-rel', '$8\\text{ cm}$-rel'],
        correct: 0,
        feedback: `A körzőnyílásnak **szigorúan nagyobbnak** kell lennie az $AB$ szakasz felénél ($> 5\\text{ cm}$). Pontosan $5\\text{ cm}$-es sugárral a két körív csak az $F$ pontban érinti egymást, nem ad két metszéspontot!`,
      },
      {
        question: `Az $AB$ szakasz felezőmerőlegese az $f$ egyenes. A $Q$ pont az $f$ egyenes $A$-t tartalmazó félsíkjában fekszik. Melyik állítás igaz biztosan?`,
        levels: HATODIK,
        options: ['$QA = QB$', '$QA < QB$', '$QA > QB$'],
        correct: 1,
        feedback: `Az $A$-t tartalmazó félsík minden pontja közelebb van az $A$ végponthoz, mint a $B$-hez, tehát **$QA < QB$**.`,
      },
      {
        question: `Az $AB$ szakasz felezőmerőlegesén ($F$ a felezőpont) felveszünk egy $P$ pontot úgy, hogy $\\sphericalangle PAF = 55^\\circ$. Mekkora az $\\sphericalangle APB$ szög?`,
        levels: HATODIK,
        options: ['$35^\\circ$', '$70^\\circ$', '$110^\\circ$'],
        correct: 1,
        feedback: `A $PFA$ derékszögű háromszögben $\\sphericalangle APF = 90^\\circ - 55^\\circ = 35^\\circ$. Szimmetria miatt $\\sphericalangle APB = 2 \\cdot 35^\\circ = \\mathbf{70^\\circ}$.`,
      },
      {
        question: `Milyen típusú háromszög esetén esik a köré írt kör középpontja pontosan a háromszög egyik oldalának felezőpontjára?`,
        levels: NYOLCADIK,
        options: ['Hegyesszögű háromszög', 'Derékszögű háromszög', 'Tompaszögű háromszög'],
        correct: 1,
        feedback: `**Derékszögű háromszögben** a köré írt kör középpontja pontosan az átfogó felezőpontja (Thalész-tétel), így a sugár $R = \\frac{c}{2}$.`,
      },
      {
        question: `Egy $ABC$ háromszög köré írt körének középpontja $K$. Tudjuk, hogy $\\sphericalangle KAB = 38^\\circ$. Mekkora az $\\sphericalangle AKB$ szög?`,
        levels: NYOLCADIK,
        options: ['$76^\\circ$', '$104^\\circ$', '$142^\\circ$'],
        correct: 1,
        feedback: `Mivel $KA = KB = R$, a $KAB$ háromszög egyenlő szárú, így $\\sphericalangle KBA = \\sphericalangle KAB = 38^\\circ$. Tehát $\\sphericalangle AKB = 180^\\circ - 2 \\cdot 38^\\circ = \\mathbf{104^\\circ}$.`,
      },
      {
        question: `Egy derékszögű háromszög oldalai $5\\text{ cm}$, $12\\text{ cm}$ és $13\\text{ cm}$. Mekkora a háromszög köré írt körének sugara?`,
        levels: NYOLCADIK,
        options: ['$6\\text{ cm}$', '$6{,}5\\text{ cm}$', '$13\\text{ cm}$'],
        correct: 1,
        feedback: `A leghosszabb oldal az átfogó ($c = 13\\text{ cm}$). Derékszögű háromszögben a köré írt kör sugara az átfogó fele: $R = \\frac{13}{2} = \\mathbf{6{,}5\\text{ cm}}$.`,
      },
      {
        question: `Három különböző pont ($A, B, C$) egyetlen egyenesre esik. Hány olyan kör létezik, amely mindhárom ponton áthalad?`,
        levels: NYOLCADIK,
        options: ['$0$', '$1$', 'Végtelen sok'],
        correct: 0,
        feedback: `Ha $A, B, C$ egy egyenesre esnek, az $AB$ és $BC$ szakaszok felezőmerőlegesei **párhuzamosak**, nincs közös pontjuk — tehát **$0$** ilyen kör létezik!`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szerkesztéses, távolság-, félsík- és szögszámításos mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szerkesztéses, ponthalmazos és köré írt körös mintapéldákat!`,
  },
];
