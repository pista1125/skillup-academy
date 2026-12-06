import type { ExamType, LessonBlock } from '../../../types';
import {
  CircumcenterAngleRadiusFigure,
  CircumcenterByTriangleTypeFigure,
  PerpBisectorConstructionFigure,
  PerpBisectorDefinitionFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Definíció:** az $AB$ szakasz **felezőmerőlegese** az az egyenes, amely **merőleges** az $AB$ szakaszra ($f \\perp AB$), és áthalad a szakasz **$F$ felezőpontján** ($AF = FB$).`,
  `**Alaptulajdonság:** a szakaszfelező merőleges **minden egyes pontja egyenlő távolságra van** a szakasz két végpontjától ($PA = PB$).`,
  `**Szerkesztés körzővel és vonalzóval:** vegyél fel egy $AB$ felénél nagyobb körzőnyílást ($r > \\frac{AB}{2}$), rajzolj köríveket $A$-ból és $B$-ből is, majd kösd össze a két metszéspontot ($M_1M_2$).`,
  `**Szimmetriatengely:** egy szakasz egyetlen olyan szimmetriatengelye, amely felcseréli a két végpontot, a szakasz felezőmerőlegese.`,
];

const SUMMARY_NYOLCADIK = [
  `**Mértani hely (ponthalmaz):** a sík pontjai közül **pontosan azok** vannak rajta az $AB$ szakasz felezőmerőlegesén, amelyek egyenlő távolságra vannak $A$-tól és $B$-től ($P \\in f \\iff PA = PB$).`,
  `**A köré írt kör középpontja ($K$):** egy háromszög három oldalának felezőmerőlegese **egy pontban ($K$) metszi egymást**. Mivel $KA = KB = KC = R$, ez a pont a háromszög **köré írt körének középpontja**.`,
  `**A $K$ pont helye:** **hegyesszögű** háromszögben a háromszög **belsejében**, **derékszögű** háromszögben az **átfogó felezőpontjában** ($R = \\frac{c}{2}$), **tompaszögű** háromszögben a háromszögön **kívül** található.`,
  `**Szögszámítási trükk:** a $K$-t a csúcsokkal összekötő sugarak ($KA = KB = KC = R$) **egyenlő szárú háromszögeket** ($KAB$, $KBC$, $KCA$) alkotnak, így alapon fekvő szögeik egyenlők!`,
];

/**
 * 9.1 Szakaszfelező merőleges, a köré írt kör – ELMÉLET (Tananyag fül).
 * A szakaszcímekre a Kidolgozott feladatok `basedOn` mezői pontos egyezéssel hivatkoznak!
 */
export const felezoMerolegesTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha egy egyenes szakaszt pontosan félbe szeretnél vágni úgy, hogy a vágás **merőleges** is legyen rá, akkor a **szakaszfelező merőlegest** keresed. A 6. osztályos felvételin elengedhetetlen, hogy biztosan meg tudd **szerkeszteni körzővel és vonalzóval**, ismerd a legszebb tulajdonságát ($PA = PB$), és használni tudd egyszerű távolság- és szögszámításokban.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szakaszfelező merőleges már mint **ponthalmaz (mértani hely)** jelenik meg, és megmutatjuk, miért találkozik egy háromszög három oldalának felezőmerőlegese egyetlen pontban: a **köré írt kör középpontjában ($K$)**. Különösen fontos tudni, hol helyezkedik el $K$ hegyes-, derék- és tompaszögű háromszögben, illetve hogyan számolunk szögeket a kör sugarai segítségével.`,
  },

  // ── 6. OSZTÁLY: 1. Fogalom és tulajdonság ────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'A szakaszfelező merőleges fogalma és tulajdonsága',
  },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'Szakaszfelező merőleges',
    body: `Az $AB$ szakasz **felezőmerőlegese** (röviden: szakaszfelező merőleges) az az $f$ egyenes, amely:
1. áthalad az $AB$ szakasz $F$ **felezőpontján** ($AF = FB$), és
2. **merőleges** az $AB$ szakaszra ($f \\perp AB$, vagyis $90^\\circ$-os szöget zár be vele).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <PerpBisectorDefinitionFigure />,
    caption: 'Az f egyenes merőleges az AB szakaszra, felezi azt (AF = FB), és minden P pontjára teljesül, hogy PA = PB.',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'A szakaszfelező merőleges alaptulajdonsága',
    body: `- A szakaszfelező merőleges az $AB$ szakasz **szimmetriatengelye**: ha az ábrát az $f$ egyenes mentén félbehajtjuk, az $A$ és a $B$ végpont pontosan fedi egymást.
- Ebből rögtön következik a legfontosabb tulajdonság: **az $f$ egyenes minden egyes $P$ pontja egyenlő távolságra van az $A$ és a $B$ végponttól:**
$$PA = PB.$$
- Ha egy $Q$ pont nincs rajta a felezőmerőlegesen, akkor az egyik végponthoz közelebb van, mint a másikhoz ($QA \\neq QB$).`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Összekeveri a merőlegest és a felezőt',
    wrong: `„Bármelyik egyenes, amely merőleges az $AB$ szakaszra — vagy bármelyik egyenes, amely átmegy az $F$ felezőponton — szakaszfelező merőleges.”`,
    why: `Két feltételnek kell **egyszerre** teljesülnie! Egy $A$-hoz közeli merőleges nem felez, míg egy $F$-en átmenő ferde egyenes nem merőleges.`,
    right: `Mindig ellenőrizd mindkét feltételt: **felez is** ($AF = FB$) **és merőleges is** ($90^\\circ$)!`,
  },

  // ── 6. OSZTÁLY: 2. Szerkesztés ───────────────────────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'Szerkesztés körzővel és vonalzóval',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'A szerkesztés lépései (körző + vonalzó)',
    body: `Adott az $AB$ szakasz. Így szerkeszd meg a felezőmerőlegesét mérés nélkül:
1. Nyisd ki a körződet az $AB$ szakasz felénél **nagyobb** távolságra ($r > \\frac{AB}{2}$)!
2. Szúrd a körzőt az **$A$ végpontba**, és rajzolj körívet a szakasz fölé és alá!
3. **Ugyanazzal a körzőnyílással** szúrd a körzőt a **$B$ végpontba**, és rajzolj körívet úgy, hogy metszze az előző íveket két pontban ($M_1$ és $M_2$)!
4. Vonalzóval kösd össze az $M_1$ és $M_2$ pontokat — ez a meghosszabbított egyenes az $AB$ szakasz felezőmerőlegese! (Ahol metszi $AB$-t, az az $F$ felezőpont.)`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <PerpBisectorConstructionFigure />,
    caption: 'M₁ és M₂ egyenlő távol vannak A-tól és B-től, ezért az őket összekötő egyenes pontosan az AB felezőmerőlegese.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Miért fontos, hogy a körzőnyílás nagyobb legyen az AB felénél?',
    body: `Ha a körzőnyílás túl kicsi ($r \\le \\frac{AB}{2}$), a két körív **nem metszi egymást** két különböző pontban! Szabad szemmel becsülj egy kényelmes, nagyjából az $AB$ szakasz kétharmadának vagy háromnegyedének megfelelő körzőnyílást — akkor az $M_1$ és $M_2$ metszéspontok messzire esnek egymástól, így a vonalzóval húzott egyenesed is nagyon pontos lesz.`,
  },

  // ── 6. OSZTÁLY: 3. Számítások felezőmerőlegessel ─────────────────────────
  {
    type: 'section',
    levels: HATODIK,
    title: 'Számítások és egyenlő távolságok a felezőmerőlegesen',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Hogyan számolunk a felezőmerőlegessel?',
    body: `1. **Szakasz felezése:** ha $F$ a felezőmerőleges és az $AB$ szakasz metszéspontja, akkor $AF = FB = \\frac{AB}{2}$, illetve $AB = 2 \\cdot AF$.
2. **Egyenlő szárú háromszög keletkezik:** ha a felezőmerőlegesen felveszünk egy $P$ pontot ($P \\neq F$), akkor $PA = PB$, ezért a $PAB$ háromszög **egyenlő szárú**!
3. **Derékszögű rész-háromszög:** mivel $PF \\perp AB$, a $PFA$ és $PFB$ háromszögek **derékszögűek** ($90^\\circ$ az $F$ pontnál), így egy ismert hegyesszögből kiszámítható a másik hegyesszög ($90^\\circ - \\alpha$).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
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

  // ── 8. OSZTÁLY: 1. Ponthalmaz ────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A szakaszfelező merőleges mint ponthalmaz (mértani hely)',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Szakaszfelező merőleges mint mértani hely',
    body: `A síkon azon pontok **halmaza** (mértani helye), amelyek két adott $A$ és $B$ ponttól **egyenlő távolságra** vannak ($PA = PB$), pontosan az $AB$ szakasz **felezőmerőlegese**.

Fontos a **kétirányú** állítás:
- Ha $P$ rajta van az $AB$ felezőmerőlegesén $\\Rightarrow$ biztosan igaz, hogy $PA = PB$.
- Ha egy $P$ pontra igaz, hogy $PA = PB$ $\\Rightarrow$ a $P$ pont biztosan rajta van az $AB$ felezőmerőlegesén!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PerpBisectorDefinitionFigure showOffLinePointQ footer="P az f egyenesen van (PA = PB); Q nincs rajta az f egyenesen (QA ≠ QB)." />,
    caption: 'Csak a felezőmerőleges pontjai (P) vannak egyenlő távol A-tól és B-től; a kívül eső Q pontnál QA > QB.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Felvételi gondolat: miért elég csak körzővel szerkeszteni?',
    body: `A körzővel vett egyenlő sugarú körívek $M_1$ és $M_2$ metszéspontjaira igaz, hogy $M_1 A = M_1 B = r$ és $M_2 A = M_2 B = r$. A ponthalmaz-tétel megfordítása miatt mind $M_1$, mind $M_2$ rajta fekszik az $AB$ felezőmerőlegesén — két pont pedig már egyértelműen meghatározza az egyenest!`,
  },

  // ── 8. OSZTÁLY: 2. Három oldalfelező merőleges és a köré írt kör ──────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A három oldalfelező merőleges és a köré írt kör',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Tétel: a háromszög köré írt körének középpontja (K)',
    body: `Egy $ABC$ háromszög mindhárom oldalához ($a = BC$, $b = AC$, $c = AB$) megrajzoljuk az oldalfelező merőlegest ($f_a, f_b, f_c$).

**Miért metszik egymást egyetlen $K$ pontban?**
1. Vegyük az $f_c$ (az $AB$ oldal felezőmerőlegese) és $f_a$ (a $BC$ oldal felezőmerőlegese) $K$ metszéspontját!
2. Mivel $K \\in f_c$, ezért $KA = KB$.
3. Mivel $K \\in f_a$, ezért $KB = KC$.
4. A kettőből együtt: $KA = KB = KC$!
5. Mivel $KA = KC$, a ponthalmaz-tétel alapján $K$ rajta van a harmadik oldal ($AC$) felezőmerőlegesén ($f_b$) is!

Mivel a $K$ pont mindhárom csúcstól egyenlő távolságra van ($KA = KB = KC = R$), a $K$ középpontú, $R$ sugarú kör **mindhárom csúcson áthalad**: ez a háromszög **köré írt köre**!`,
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
        footer="KA = KB = KC = R: a felezőmerőlegesek K-ban metszik egymást."
      />
    ),
    caption: 'A három oldalfelező merőleges metszéspontja a köré írt kör K középpontja, távolsága mindhárom csúcstól R.',
  },

  // ── 8. OSZTÁLY: 3. K helye és szögszámítás ───────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A középpont helye a háromszög fajtájától függően',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hol van K hegyes-, derék- és tompaszögű háromszögben?',
    body: `| Háromszög fajtája | A $K$ középpont helye | Különleges összefüggés |
|---|---|---|
| **Hegyesszögű** | a háromszög **belsejében** | mindhárom oldalfelező merőleges a belsejében találkozik |
| **Derékszögű** | az **átfogó felezőpontjában** | $R = \\frac{c}{2}$ (Thalész-tétel megfordítása!) |
| **Tompaszögű** | a háromszögön **kívül** | a tompaszöggel szemközti (leghosszabb) oldalon túli félsíkban |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircumcenterByTriangleTypeFigure variant="all" />,
    caption: 'A köré írt kör középpontja hegyesszögű háromszögben belül, derékszögűben az átfogó felezőpontjában, tompaszögűben kívül van.',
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
        footer="KA = KB = R miatt ∠KBA = 35°, így ∠AKB = 110°."
      />
    ),
    caption: 'Mivel KA = KB = KC = R, a K csúcsból kiinduló sugarak három egyenlő szárú háromszöget hoznak létre.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A köré írt kör sugarát a beírt körével vagy az oldallal keveri',
    wrong: `„A köré írt kör $K$ középpontja egyenlő távolságra van a háromszög oldalaitól.”`,
    why: `A oldalfelező merőleges minden pontja a **csúcsoktól** (a szakasz végpontjaitól) van egyenlő távolságra, nem az oldalak egyeneseitől!`,
    right: `A köré írt kör $K$ középpontja a **csúcsoktól** van egyenlő távolságra ($KA = KB = KC = R$). Az oldalaktól való egyenlő távolság a belső szögfelezőkhöz tartozik.`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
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
        options: ['$4\\text{ cm}$-rel', '$6\\text{ cm}$-rel', '$8\\text{ cm}$-rel'],
        correct: 0,
        feedback: `A körzőnyílásnak nagyobbnak kell lennie az $AB$ szakasz felénél ($> 5\\text{ cm}$). $4\\text{ cm}$-es sugárral a két körív nem éri el egymást!`,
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
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szerkesztéses, távolság- és szögszámításos mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a szerkesztéses, távolságszámításos és köré írt körös mintapéldákat!`,
  },
];
