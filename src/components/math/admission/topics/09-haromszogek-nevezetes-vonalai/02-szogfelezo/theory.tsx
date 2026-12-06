import type { ExamType, LessonBlock } from '../../../types';
import {
  AngleBisectorConstructionFigure,
  AngleBisectorDefinitionFigure,
  AngleBisectorLocusFigure,
  BisectorAngleCalcFigure,
  IncenterTriangleFigure,
  IncircleTangentSegmentsFigure,
  IntersectingLinesBisectorsFigure,
  ParallelAndBisectorIsoscelesFigure,
  RoadEquidistantLocusFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Definíció:** egy szög **szögfelezője** az a csúcsból induló félegyenes, amely a szöget két **egyenlő nagyságú** részre osztja ($\\frac{\\alpha}{2}$ és $\\frac{\\alpha}{2}$).`,
  `**Szimmetriatengely:** a szögfelező a szög **szimmetriatengelye** (ha összehajtjuk mentén a lapot, a két szár pontosan fedi egymást).`,
  `**Szerkesztés körzővel és vonalzóval:** 1. Ív a csúcsból ($P$ és $Q$ metszéspontok a két száron); 2. Azonos sugarú ívek $P$-ből és $Q$-ból ($M$ metszéspont); 3. Az $OM$ félegyenes megrajzolása.`,
  `**Mellékszögek szögfelezői:** két mellékszög (összegük $180^\\circ$) szögfelezői mindig **merőlegesek egymásra** ($\\frac{\\alpha}{2} + \\frac{\\beta}{2} = 90^\\circ$).`,
  `**Egyenlő távolság a száraktól:** a szögfelező minden $P$ pontja egyenlő **merőleges** távolságra van a szög két szárától ($PT_1 = PT_2$).`,
  `**Párhuzamos + szögfelező trükk:** ha egy szög egyik szárával párhuzamos egyenes metszi a szögfelezőt, a váltószögek miatt **egyenlő szárú háromszög** keletkezik!`,
];

const SUMMARY_NYOLCADIK = [
  `**Ponthalmaz (mértani hely):** egy szög belső tartományának azon pontjai, amelyek **egyenlő távolságra vannak a két száregyenestől**, pontosan a szög **szögfelezőjén** helyezkednek el ($PT_1 = PT_2$, a távolságot mindig merőlegesen mérjük!). Két metsző egyenesnél **két egymásra merőleges** szögfelező egyenest kapunk.`,
  `**Párhuzamos + szögfelező:** ha egy szárral párhuzamos egyenes metszi a szögfelezőt, a váltószögek egyenlősége miatt **egyenlő szárú háromszög** alakul ki.`,
  `**A beírt kör középpontja ($O$):** egy háromszög három **belső szögfelezője** mindig **egy pontban ($O$, sok tankönyvben $I$)** metszi egymást, amely **minden háromszögben a háromszög belsejében** van.`,
  `**A beírt kör sugara ($r$) és érintőszakaszai:** $O$ mindhárom oldaltól egyenlő ($r$) távolságra van; a sugár az érintési pontban merőleges az oldalra. Egy csúcsból a beírt körhöz húzott két érintőszakasz egyenlő ($x, y, z$), és a kerület $K = 2(x + y + z)$.`,
  `**Szögszámítási képlet két belső szögfelezővel:** ha az $A$ és $B$ csúcsból húzott belső szögfelezők $O$-ban találkoznak, akkor $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$ (mindig tompaszög!).`,
];

/**
 * 9.2 Szögfelező, a beírt kör – ELMÉLET (Tananyag fül).
 * A szakaszcímekre a Kidolgozott feladatok `basedOn` mezői pontos egyezéssel hivatkoznak!
 * Látható szakaszok: 6. o. -> 6 szakasz, 8. o. -> 9 szakasz.
 */
export const szogfelezoTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ahogy a szakaszt a szakaszfelező merőleges, úgy a szöget a **szögfelező** osztja pontosan két egyenlő részre. A 6. osztályos felvételin biztosan tudnod kell, hogyan szerkesszük meg körzővel és vonalzóval, miért zárnak be derékszöget két mellékszög szögfelezői, mit jelent a száraktól mért egyenlő távolság, és hogyan keletkezik egyenlő szárú háromszög szögfelező és párhuzamos egyenes találkozásakor.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szögfelezőt **ponthalmazként (mértani helyként)** értelmezzük: pontosan azok a belső pontok vannak rajta, amelyek **egyenlő merőleges távolságra vannak a két száregyenestől**. Ebből következik a háromszög egyik legfontosabb tétele: a három belső szögfelező metszéspontja a **beírt kör középpontja ($O$, gyakran $I$-vel is jelölik)**. Emellett kiemelten fontosak az érintőszakaszok egyenlőségére és a $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$ összefüggésre épülő feladatok.`,
  },

  // ── 1. Fogalom és tulajdonság (6. o. & 8. o.) ────────────────────────────
  {
    type: 'section',
    title: 'A szögfelező fogalma és tulajdonsága',
  },
  {
    type: 'definition',
    term: 'Szögfelező',
    body: `Egy szög **szögfelezője** az a szög csúcsából kiinduló, a szög belsejében haladó $f$ félegyenes, amely a szöget két **egyenlő nagyságú** részre osztja. Ha a teljes szög $\\alpha$, akkor mindkét félszög nagysága:
$$\\frac{\\alpha}{2}.$$`,
  },
  {
    type: 'figure',
    figure: <AngleBisectorDefinitionFigure />,
    caption: 'Az f szögfelező két egyenlő részre osztja az AOB szöget; egyben a szög szimmetriatengelye is.',
  },
  {
    type: 'rule',
    title: 'Mit tudunk a szögfelezőről?',
    body: `- Ha az eredeti szög $\\alpha$, akkor a szögfelező két $\\frac{\\alpha}{2}$ nagyságú szögre bontja.
- Megfordítva: ha az egyik félszög $\\varphi$, akkor a teljes szög $2\\varphi$.
- A szögfelező a szög **szimmetriatengelye**: ha a szögfelező mentén félbehajtjuk a rajzot, a két szár pontosan fedi egymást!
- **Figyelj az alakzatra:** egy szög szögfelezője **félegyenes** (az $O$ csúcsból indul), míg két egymást metsző egyenes szögfelezői **teljes egyenesek**.`,
  },

  // ── 2. Szerkesztés (6. o. & 8. o.) ───────────────────────────────────────
  {
    type: 'section',
    title: 'A szögfelező szerkesztése körzővel és vonalzóval',
  },
  {
    type: 'rule',
    title: 'Szerkesztési lépések (3 lépés, mérés nélkül)',
    body: `Adott az $\\sphericalangle AOB$ szög. Így szerkeszd meg a szögfelezőjét pusztán körzővel és vonalzóval:
1. Szúrd a körzőt a szög **$O$ csúcsába**, és tetszőleges nyílással rajzolj körívet úgy, hogy mindkét szárat metssze! Jelöld a metszéspontokat $P$-vel és $Q$-val ($OP = OQ$).
2. Vedd fel a körzőbe a $PQ$ távolság felénél **nagyobb** nyílást, és **ugyanazzal a nyílással** rajzolj körívet $P$-ből és $Q$-ból is a szög belseje felé! A két ív metszéspontja legyen $M$.
3. Vonalzóval húzd meg az $O$ csúcsból induló, $M$-en áthaladó félegyenest — ez az $f$ **szögfelező**!`,
  },
  {
    type: 'figure',
    figure: <AngleBisectorConstructionFigure />,
    caption: 'Először O-ból metsszük el a két szárat (P és Q), majd P-ből és Q-ból azonos sugárral kapjuk az M pontot.',
  },
  {
    type: 'mistake',
    title: 'Különböző nyílással rajzol körívet P-ből és Q-ból',
    wrong: `„Miután megjelöltem a $P$ és $Q$ pontokat, $P$-ből kisebb, $Q$-ból nagyobb körzőnyílással metszem el őket.”`,
    why: `Ha a két körzőnyílás nem egyenlő, akkor $M$ közelebb lesz az egyik szárhoz, így az $OM$ félegyenes **ferde lesz**, nem felezi a szöget!`,
    right: `A $P$ és $Q$ pontból húzott második két körívhez **mindig pontosan ugyanazt a körzőnyílást** használd (és ügyelj rá, hogy nagyobb legyen $\\frac{PQ}{2}$-nél)!`,
  },

  // ── 3. Szögszámítás szögfelezővel és mellékszögekkel (6. o. & 8. o.) ─────
  {
    type: 'section',
    title: 'Szögszámítás szögfelezővel és mellékszögekkel',
  },
  {
    type: 'rule',
    title: 'Mellékszögek (külső és belső szög) szögfelezői: mindig 90 fok!',
    body: `Két mellékszög összege $180^\\circ$ ($\\alpha + \\beta = 180^\\circ$). Ha mindkettőnek megrajzoljuk a szögfelezőjét ($f_1$ és $f_2$), akkor a két szögfelező által bezárt szög független $\\alpha$ és $\\beta$ konkrét értékétől:
$$\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\frac{\\alpha + \\beta}{2} = \\frac{180^\\circ}{2} = \\mathbf{90^\\circ}.$$
Tehát **két mellékszög (például egy háromszög egyik csúcsánál lévő belső és külső szög) szögfelezője mindig merőleges egymásra** ($f_1 \\perp f_2$)!`,
  },
  {
    type: 'figure',
    figure: <AngleBisectorDefinitionFigure mode="supplementary" />,
    caption: 'Két mellékszög (α + β = 180°) szögfelezői (f₁ és f₂) mindig 90°-os szöget zárnak be egymással.',
  },
  {
    type: 'rule',
    title: 'Szögszámítás háromszög egy szögfelezőjével',
    body: `Ha az $ABC$ háromszög $A$ csúcsánál lévő $\\alpha$ szöget az $AD$ szögfelező kettéosztja (ahol $D$ a $BC$ oldalon van), akkor két kisebb háromszög keletkezik ($ABD$ és $ACD$):
- mindkettőben megjelenik a $\\frac{\\alpha}{2}$ félszög,
- a $D$ pontnál keletkező $\\sphericalangle ADB$ és $\\sphericalangle ADC$ szögek **mellékszögek**, így összegük $180^\\circ$,
- a $180^\\circ$-os szögösszeggel bármelyik hiányzó szög két lépésben kiszámítható!`,
  },
  {
    type: 'figure',
    figure: (
      <BisectorAngleCalcFigure
        alphaLabel="70°"
        gammaLabel="50°"
        askedLabel="85°"
        title="Szögfelező az ABC háromszögben"
        footer="∠CAD = 35°, így ∠ADC = 180° − 35° − 50° = 95°, mellékszöge ∠ADB = 85°."
      />
    ),
    caption: 'A szögfelező két rész-háromszögre bontja a nagy háromszöget, amelyekben a 180°-os szögösszeggel számolunk.',
  },

  // ── 4. Ponthalmaz: egyenlő távolság a száraktól (6. o. & 8. o.) ──────────
  {
    type: 'section',
    title: 'A szögfelező mint ponthalmaz (távolság a száraktól)',
  },
  {
    type: 'definition',
    term: 'Szögfelező mint ponthalmaz (mértani hely)',
    body: `Egy szög belső tartományában azon pontok **halmaza**, amelyek **egyenlő távolságra vannak a szög két szárának egyenesétől**, pontosan a szög **szögfelezője**!
- Ha $P$ rajta van az $f$ szögfelezőn, és $PT_1 \\perp OA$, $PT_2 \\perp OB$, akkor **$PT_1 = PT_2$**.
- Megfordítva: ha egy belső $P$ pont ugyanakkora **merőleges** távolságra van mindkét szártól ($PT_1 = PT_2$), akkor $P$ biztosan rajta van a szögfelezőn!`,
  },
  {
    type: 'figure',
    figure: <AngleBisectorLocusFigure />,
    caption: 'Egy pont és egy egyenes távolságát mindig merőlegesen mérjük: PT₁ ⊥ OA, PT₂ ⊥ OB, és PT₁ = PT₂ = d.',
  },
  {
    type: 'rule',
    title: 'Fontos különbség: egy szög vs. két metsző egyenes',
    body: `| Adott alakzat | Egyenlő távolságra lévő pontok halmaza | Alakja |
|---|---|---|
| Egy $\\sphericalangle AOB$ **szögtartomány** (két félegyenes) | Egyetlen szögfelező | **1 félegyenes** ($f$) |
| Két egymást metsző **teljes egyenes** ($e$ és $g$) | Mindkét pár csúcsszög szögfelezője | **2 egymásra merőleges egyenes** ($f_1 \\perp f_2$) |`,
  },
  {
    type: 'figure',
    figure: <IntersectingLinesBisectorsFigure />,
    caption: 'Két metsző teljes egyenes (e és g) esetén két, egymásra merőleges szögfelező egyenes (f₁ ⊥ f₂) adja a megoldást.',
  },

  // ── 5. Párhuzamos egyenesek és szögfelező (6. o. & 8. o.) ────────────────
  {
    type: 'section',
    title: 'Párhuzamos egyenesek és szögfelező: egyenlő szárú háromszög',
  },
  {
    type: 'rule',
    title: 'A „párhuzamos + szögfelező = egyenlő szárú háromszög” szabály',
    body: `A felvételi egyik legkedveltebb kombinált feladata, amikor egy szögfelezőt egy **párhuzamos egyenessel** metszünk el!
Nézzük az $ABC$ háromszögben az $A$ csúcsból induló $AD$ szögfelezőt, és húzzunk $D$-n át $AB$-vel párhuzamos egyenest ($DE \\parallel AB$, ahol $E$ az $AC$ oldalon van):
1. Mivel $AD$ szögfelező: $\\sphericalangle DAB = \\sphericalangle EAD = \\frac{\\alpha}{2}$.
2. Mivel $DE \\parallel AB$, a **váltószögek** egyenlők: $\\sphericalangle EDA = \\sphericalangle DAB = \\frac{\\alpha}{2}$.
3. Ezért az $AED$ háromszögben két szög egyenlő ($\\sphericalangle EAD = \\sphericalangle EDA$), tehát az $AED$ háromszög **egyenlő szárú**:
$$EA = ED!$$`,
  },
  {
    type: 'figure',
    figure: <ParallelAndBisectorIsoscelesFigure halfAngleLabel="α/2" eaLabel="EA" edLabel="ED" />,
    caption: 'Ha DE párhuzamos AB-vel és AD szögfelező, a váltószögek miatt ∠EAD = ∠EDA, ezért az AED háromszög egyenlő szárú (EA = ED).',
  },
  {
    type: 'tip',
    title: 'Hol bukkan fel még ez a trükk?',
    body: `Ugyanez történik **paralelogrammában** és **téglalapban** is: ha az egyik csúcsból induló szögfelező metszi a szemközti oldalt, a szemközti oldalak párhuzamossága miatt a váltószögek egyenlők lesznek, így azonnal egy **egyenlő szárú háromszög** válik le a sarokban!`,
  },

  // ── 6. Belső szögfelezők és beírt kör (8. o.) ────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A belső szögfelezők metszéspontja és a beírt kör',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Háromszög beírt köre',
    body: `Egy háromszög **beírt köre** az a háromszög belsejében lévő kör, amely a háromszög **mindhárom oldalát érinti** (mindegyik oldal egyenesével pontosan egy közös pontja van). Középpontját $O$-val (gyakran $I$-vel), sugarát kis $r$-rel jelöljük.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tétel: a három belső szögfelező egy pontban metszi egymást',
    body: `Egy $ABC$ háromszög mindhárom belső szögéhez megrajzoljuk a szögfelezőt ($f_\\alpha, f_\\beta, f_\\gamma$).

**Miért metszik egymást egyetlen $O$ pontban?**
1. Az $f_\\alpha$ és $f_\\beta$ szögfelezők metszéspontja legyen $O$.
2. Mivel $O \\in f_\\alpha$, az $O$ pont egyenlő távolságra van az $AB$ és $AC$ oldalaktól ($d_{AB} = d_{AC}$).
3. Mivel $O \\in f_\\beta$, az $O$ pont egyenlő távolságra van az $AB$ és $BC$ oldalaktól ($d_{AB} = d_{BC}$).
4. Tehát $d_{AB} = d_{AC} = d_{BC} = r$, vagyis $O$ mindhárom oldaltól ugyanakkora $r$ távolságra van — a ponthalmaz-tétel megfordítása miatt ezért rajta van a harmadik belső szögfelezőn ($f_\\gamma$) is!

Mivel az $O$ középpontú, $r$ sugarú kör mindhárom oldalt **érinti** (az érintési pontokban a sugár merőleges az oldalra), ez a háromszög **beírt köre**. Az $O$ pont **minden háromszögben (hegyes-, derék- és tompaszögűben is!) a háromszög belsejében** helyezkedik el.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IncenterTriangleFigure mode="incenter" />,
    caption: 'A három belső szögfelező az O pontban metszi egymást. A beírt kör mindhárom oldalt érinti, sugara az oldalakra bocsátott merőleges (r).',
  },

  // ── 7. A beírt kör érintési pontjai és érintőszakaszok (8. o.) ───────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A beírt kör érintési pontjai és érintőszakaszok egyenlősége',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Egy csúcsból húzott érintőszakaszok egyenlősége',
    body: `Jelöljük a beírt kör érintési pontjait a szemközti oldalakon $T_a$ ($BC$-n), $T_b$ ($AC$-n) és $T_c$ ($AB$-n)!
Mivel a sugár az érintési pontban merőleges az oldalra ($OT_b \\perp AC$, $OT_c \\perp AB$), az $AOT_b$ és $AOT_c$ derékszögű háromszögek **tükörképei egymásnak** az $AO$ szögfelezőre, ezért:
- $A$-ból: $AT_b = AT_c = x$,
- $B$-ből: $BT_a = BT_c = y$,
- $C$-ből: $CT_a = CT_b = z$.

**Hogyan kapcsolódnak az oldalakhoz és a kerülethez?**
$$a = y + z, \\qquad b = x + z, \\qquad c = x + y, \\qquad K = a + b + c = 2(x + y + z).$$
Ebből a félkerület $s = \\frac{a + b + c}{2} = x + y + z$, tehát minden érintőszakasz azonnal kiszámítható:
$$x = s - a, \\qquad y = s - b, \\qquad z = s - c!$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <IncircleTangentSegmentsFigure xLabel="x" yLabel="y" zLabel="z" />,
    caption: 'Mindegyik csúcsból a két érintési pontig mért szakasz egyenlő hosszú: ATb = ATc = x, BTa = BTc = y, CTa = CTb = z.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors számolás képlet bemagolása nélkül',
    body: `Ha a feladat megadja a három oldalt ($a, b, c$), ne csak a $x = s - a$ képletre hagyatkozz: írd fel, hogy $x + y + z = \\frac{a + b + c}{2}$, majd egyszerűen vond ki belőle a csúccsal **szemközti** oldalt! Például ha $a = 7$, $b = 8$, $c = 9$, akkor $s = 12$, így $x = 12 - 7 = 5$, $y = 12 - 8 = 4$, $z = 12 - 9 = 3$.`,
  },

  // ── 8. Szögszámítás háromszög szögfelezőivel (8. o.) ─────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Szögszámítás háromszög szögfelezőivel',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két belső szögfelező által bezárt szög: 90° + γ/2',
    body: `Az $ABC$ háromszögben az $A$ és $B$ csúcsból induló belső szögfelezők az $O$ pontban metszik egymást. Számoljuk ki az $\\sphericalangle AOB$ szöget $\\gamma = \\sphericalangle ACB$ segítségével!
1. Az $ABC$ háromszögben $\\alpha + \\beta + \\gamma = 180^\\circ$, tehát $\\alpha + \\beta = 180^\\circ - \\gamma$.
2. Az $AOB$ háromszögben a két alsó szög $\\frac{\\alpha}{2}$ és $\\frac{\\beta}{2}$, amelyek összege:
$$\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\frac{180^\\circ - \\gamma}{2} = 90^\\circ - \\frac{\\gamma}{2}.$$
3. Így az $O$-nál lévő szög:
$$\\sphericalangle AOB = 180^\\circ - \\left(90^\\circ - \\frac{\\gamma}{2}\\right) = \\mathbf{90^\\circ + \\frac{\\gamma}{2}}.$$

**Visszafelé is nagyon gyakori:** ha $\\sphericalangle AOB$ adott, akkor:
$$\\gamma = 2 \\cdot \\left(\\sphericalangle AOB - 90^\\circ\\right)!$$
*(Ugyanígy $\\sphericalangle BOC = 90^\\circ + \\frac{\\alpha}{2}$ és $\\sphericalangle AOC = 90^\\circ + \\frac{\\beta}{2}$.)*`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <IncenterTriangleFigure
        mode="angle-chasing"
        gammaLabel="γ = 64°"
        askedAobLabel="∠AOB = 122°"
        title="Példa: γ = 64° esetén ∠AOB = 90° + 64°/2 = 122°"
        footer="α/2 + β/2 = 58°, így ∠AOB = 180° − 58° = 122°."
      />
    ),
    caption: 'Két belső szögfelező metszéspontjánál lévő szög mindig tompaszög: ∠AOB = 90° + γ/2.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <BisectorAngleCalcFigure
        alphaLabel="80°"
        gammaLabel="44°"
        askedLabel="84°"
        askedSide="right"
        title="Egy szögfelezővel alkotott rész-háromszög szögei"
        footer="∠DAC = 40°, γ = 44° → ∠ADC = 180° − 84° = 96°; mellékszöge ∠ADB = 84°."
      />
    ),
    caption: 'Egyetlen szögfelező és a külső szög (vagy 180°-os szögösszeg) segítségével is gyorsan számolhatunk.',
  },

  // ── 9. Egyenlő távolság egyenesektől, csapdák és ellenőrzés (6. & 8. o.) ─
  {
    type: 'section',
    title: 'Egyenlő távolság egyenesektől, tipikus csapdák és ellenőrzés',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Szöveges feladat: egyenlő távolság két úttól',
    body: `Gyakori feladat: *„Két egyenes parkút ($u_1$ és $u_2$) az $O$ pontban találkozik. Egy harmadik egyenes ösvény ($e$) mindkettőt keresztezi. Hová tegyünk egy ivókutat az $e$ ösvényen, hogy mindkét parkúttól pontosan egyenlő távolságra legyen?”*

**Megoldás:**
1. A két parkúttól egyenlő merőleges távolságra lévő pontok pontosan az $u_1$ és $u_2$ által bezárt szög **$f$ szögfelezőjén** vannak.
2. Mivel az ivókútnak az $e$ ösvényen is rajta kell lennie, a megoldás az **$f$ szögfelező és az $e$ ösvény $P$ metszéspontja**!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <RoadEquidistantLocusFigure mode="two-roads" />,
    caption: 'Az u₁ és u₂ utak szögfelezője a P pontban metszi az e ösvényt: innen a két út merőleges távolsága egyenlő.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Összekeveri a szögfelezőt a szemközti oldal felezésével',
    wrong: `„Ha egy háromszögben behúzom az $A$ csúcs szögfelezőjét, az pontosan félbevágja a szemközti $BC$ oldalt is.”`,
    why: `Általános háromszögben a szögfelező **a szöget** osztja két egyenlő részre, nem a szemközti oldalt! (Csak akkor vágja ketté a szemközti oldalt is, ha az $A$ csúcsból induló két oldal egyenlő: $AB = AC$.)`,
    right: `Mindig a **szög** felezésével számolj ($\\sphericalangle BAD = \\sphericalangle CAD = \\frac{\\alpha}{2}$), ne tételezz fel egyenlő szakaszokat a szemközti oldalon!`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Szöveges feladat: egyenlő távolság három egyenes úttól',
    body: `Ha **három** páronként metsző egyenes út ($u_1, u_2, u_3$) egy háromszöget zár közre, és olyan belső pontot keresünk, amely mindhárom úttól pontosan azonos távolságra van, akkor a megoldás a háromszög **beírt körének $O$ középpontja**!
- Megszerkesztéséhez elég **két** belső szögfelezőt megszerkeszteni és megkeresni a metszéspontjukat.
- A keresett távolság ($r$) pedig az $O$ pontból bármelyik útra bocsátott **merőleges** szakasz hossza.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RoadEquidistantLocusFigure mode="three-roads" />,
    caption: 'Három egyenes út közrefogta háromszög belsejében az O pont (a beírt kör középpontja) van egyenlő távolságra mindhárom úttól.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a beírt és a köré írt kört',
    wrong: `„Tompaszögű háromszögben a beírt kör középpontja is kívülre kerülhet, és a beírt kör érinti a csúcsokat.”`,
    why: `A belső szögfelezők mindig a háromszög belsejébe mutatnak, így az $O$ metszéspontjuk **soha nem mehet ki** a háromszögből! A csúcsokra illeszkedő kör a **köré írt kör**, az oldalakat érintő kör pedig a **beírt kör**.`,
    right: `**Beírt kör ($O$):** belső szögfelezők metszéspontja, mindig **belül** van, $O$ az **oldalaktól** van egyenlő ($r$) távolságra.`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrzőlista 8. osztályos feladatokhoz',
    body: `- **Csúcsoktól vagy oldalaktól?** Oldalaktól egyenlő távolság $\\implies$ **szögfelező / beírt kör ($O$)**; csúcsoktól egyenlő távolság $\\implies$ oldalfelező merőleges / köré írt kör ($K$).
- **Merőleges távolság:** a beírt kör sugara az érintési pontban mindig **$90^\\circ$-os** szöget zár be az oldallal.
- **Tompaszög-próba:** két belső szögfelező metszéspontjánál $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$ **mindig nagyobb $90^\\circ$-nál**!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés: 4 hatodik + 4 nyolcadik) ─────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy $116^\\circ$-os szög szögfelezője két egyenlő részre osztja a szöget. Mekkora az egyik félszög?`,
        levels: HATODIK,
        options: ['$53^\\circ$', '$58^\\circ$', '$64^\\circ$'],
        correct: 1,
        feedback: `A szögfelező megfelezi a szöget: $\\frac{116^\\circ}{2} = \\mathbf{58^\\circ}$.`,
      },
      {
        question: `Két mellékszög közül az egyik $130^\\circ$, a másik $50^\\circ$. Mekkora szöget zár be egymással a két szög szögfelezője?`,
        levels: HATODIK,
        options: ['$40^\\circ$', '$65^\\circ$', '$90^\\circ$'],
        correct: 2,
        feedback: `A két félszög összege $\\frac{130^\\circ}{2} + \\frac{50^\\circ}{2} = 65^\\circ + 25^\\circ = \\mathbf{90^\\circ}$. Két mellékszög szögfelezője mindig merőleges!`,
      },
      {
        question: `Az $\\sphericalangle AOB$ szög szögfelezőjén lévő $P$ pont merőleges távolsága az $OA$ szártól $3{,}5\\text{ cm}$. Milyen messze van $P$ az $OB$ szártól?`,
        levels: HATODIK,
        options: ['$1{,}75\\text{ cm}$', '$3{,}5\\text{ cm}$', '$7\\text{ cm}$'],
        correct: 1,
        feedback: `A szögfelező minden pontja egyenlő merőleges távolságra van a szög két szárától, ezért az $OB$ szártól is **$3{,}5\\text{ cm}$-re** van.`,
      },
      {
        question: `Az $ABC$ háromszögben az $A$ csúcsból húzott $AD$ szögfelező metszi $BC$-t, és a $D$-n át húzott $DE$ szakasz párhuzamos $AB$-vel ($E$ az $AC$ oldalon van). Ha $EA = 6\\text{ cm}$, mekkora $ED$?`,
        levels: HATODIK,
        options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 1,
        feedback: `Mivel $DE \\parallel AB$, a váltószögek miatt $\\sphericalangle EDA = \\sphericalangle DAB = \\sphericalangle EAD$, így az $AED$ háromszög egyenlő szárú: $ED = EA = \\mathbf{6\\text{ cm}}$.`,
      },
      {
        question: `Mitől van egyenlő távolságra egy háromszög belső szögfelezőinek $O$ metszéspontja?`,
        levels: NYOLCADIK,
        options: [
          'A háromszög három csúcsától',
          'A háromszög három oldalának egyenesétől',
          'Csak az alap két végpontjától',
        ],
        correct: 1,
        feedback: `A belső szögfelezők metszéspontja ($O$) a beírt kör középpontja, amely a **háromszög három oldalától** van egyenlő ($r$) távolságra.`,
      },
      {
        question: `Egy $ABC$ háromszögben $\\gamma = 70^\\circ$. Az $A$ és $B$ csúcsból induló belső szögfelezők az $O$ pontban metszik egymást. Mekkora az $\\sphericalangle AOB$ szög?`,
        levels: NYOLCADIK,
        options: ['$110^\\circ$', '$125^\\circ$', '$140^\\circ$'],
        correct: 1,
        feedback: `Használjuk az összefüggést: $\\sphericalangle AOB = 90^\\circ + \\frac{70^\\circ}{2} = 90^\\circ + 35^\\circ = \\mathbf{125^\\circ}$.`,
      },
      {
        question: `Egy $ABC$ háromszög beírt körének érintési pontjai az oldalakon $x = 4\\text{ cm}$, $y = 5\\text{ cm}$ és $z = 6\\text{ cm}$ hosszú érintőszakaszokra bontják az oldalakat. Mekkora a háromszög kerülete?`,
        levels: NYOLCADIK,
        options: ['$15\\text{ cm}$', '$25\\text{ cm}$', '$30\\text{ cm}$'],
        correct: 2,
        feedback: `Minden érintőszakasz kétszer szerepel a kerületben: $K = 2(x + y + z) = 2(4 + 5 + 6) = \\mathbf{30\\text{ cm}}$.`,
      },
      {
        question: `Hol helyezkedik el egy tompaszögű háromszög beírt körének $O$ középpontja?`,
        levels: NYOLCADIK,
        options: ['Mindig a háromszög belsejében', 'A leghosszabb oldal felezőpontjában', 'A háromszögön kívül'],
        correct: 0,
        feedback: `A belső szögfelezők metszéspontja ($O$) **minden** háromszögben (tompaszögűben is!) a **háromszög belsejében** található.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szögfelezős, mellékszöges és párhuzamosos szögszámítási mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szögfelezős szögszámításokat, az érintőszakaszos és a beírt körös mintapéldákat!`,
  },
];
