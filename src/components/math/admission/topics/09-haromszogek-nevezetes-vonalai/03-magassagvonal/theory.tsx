import type { ExamType, LessonBlock } from '../../../types';
import {
  AltitudeAngleChasingFigure,
  AltitudeConstructionFigure,
  AltitudeDefinitionFigure,
  AltitudeEqualAreaStripFigure,
  AltitudeInverseSideFigure,
  AltitudeTypesComparisonFigure,
  IsoscelesAltitudeFigure,
  ObtuseAltitudeAngleFigure,
  OrthocenterLocationFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Magasságvonal és magasságszakasz:** a háromszög egy csúcsából a szemközti oldal **egyenesére** bocsátott merőleges egyenes a **magasságvonal**, a csúcs és a talppont közötti szakasz pedig a **magasságszakasz** ($m_a, m_b, m_c$).`,
  `**Hány magassága van?** Minden háromszögnek **$3$** magassága van, mindegyik oldalhoz tartozik egy-egy magasság.`,
  `**Hol van a talppont?** Hegyesszögű háromszögben az oldalon **belül**; derékszögű háromszögben a két befogó **maga is magasság**; tompaszögű háromszögben két magasság az oldal **meghosszabbítására** (kívülre) esik.`,
  `**Szögszámítás és fordított arány:** a magasság derékszögű háromszögeket hoz létre ($\\alpha + \\sphericalangle ACT_c = 90^\\circ$). Ugyanabban a háromszögben $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$, ezért a **hosszabb oldalhoz rövidebb magasság** tartozik.`,
  `**Magasság, terület és szimmetria:** azonos alaphoz és azonos magassághoz **egyenlő területű** háromszögek tartoznak; egyenlő szárú háromszögben az alaphoz tartozó magasság felezi az alapot és a csúcsszöget is.`,
];

const SUMMARY_NYOLCADIK = [
  `**Magasságvonal és magasságpont ($M$):** a háromszög három magasságvonala mindig **egyetlen pontban**, a **magasságpontban** metszi egymást.`,
  `**A magasságpont helye:** hegyesszögű háromszögben a háromszög **belsejében**, derékszögű háromszögben a **derékszögű csúcsban** ($M = C$), tompaszögű háromszögben a háromszögön **kívül** található.`,
  `**Szögszámítási összefüggések:** a talppontoknál $90^\\circ$-os szögek keletkeznek ($\\sphericalangle ACT_c = 90^\\circ - \\alpha$), a $CT_bMT_a$ négyszögből pedig hegyesszögű háromszögben $\\sphericalangle AMB = \\sphericalangle T_bMT_a = 180^\\circ - \\gamma$.`,
  `**Oldalak és magasságok fordított aránya:** ugyanabban a háromszögben $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$, vagyis $a : b = m_b : m_a$ — a **hosszabb oldalhoz rövidebb magasság** tartozik.`,
  `**Területi és szimmetria-összefüggés:** azonos alap és azonos magasság esetén a háromszögek területe egyenlő; egyenlő szárú háromszögben az alaphoz tartozó magasság szimmetriatengely, a két szárhoz tartozó magasság pedig egyenlő ($m_a = m_b$).`,
];

/**
 * 9.3 Magasságvonal, magasságpont – ELMÉLET (Tananyag fül).
 */
export const magassagTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Amikor egy hegy csúcsának a magasságát mérjük a talajszinthez képest, nem a hegyoldal lejtőjét mérjük le, hanem **függőlegesen, derékszögben** mérjük a távolságot a vízszintes talaj egyenesétől. Ugyanígy működik a háromszög magassága is! A 6. osztályos felvételin megtanuljuk felismerni, megrajzolni és megszerkeszteni a háromszög magasságait (tompaszög esetén is!), szögeket számolunk velük, és megértjük az oldal–magasság és a magasság–terület kapcsolatát.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a magasságvonalak rajzolása és szerkesztése mellett már mindhárom magasságvonalat együtt vizsgáljuk: megértjük, hol helyezkedik el a **magasságpont** ($M$) hegyes-, derék- és tompaszögű háromszögekben, használjuk a magasságvonalak által létrehozott derékszögű háromszögeket és a $CT_bMT_a$ négyszöget **szögszámításban**, valamint kihasználjuk az oldalak és a magasságok **fordított arányosságát** és a különleges háromszögek szimmetriáját.`,
  },

  // ══════════════════════════════════════════════════════════
  // 1. A HÁROMSZÖG MAGASSÁGA ÉS MAGASSÁGVONALA (6. o. & 8. o.)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'A háromszög magassága és magasságvonala',
  },
  {
    type: 'definition',
    term: 'Magasságvonal, magasságszakasz és talppont',
    body: `A háromszög egy csúcsából a szemközti oldal **egyenesére** bocsátott merőleges egyenest a háromszög **magasságvonalának** nevezzük.
- A csúcstól a szemközti oldal egyenesével való metszéspontig — vagyis a **talppontig** ($T_a, T_b, T_c$) — tartó szakasz a **magasságszakasz** (röviden **magasság**).
- A magasságszakasz hossza pontosan a csúcs és a szemközti oldal egyenesének **merőleges távolsága**.`,
  },
  {
    type: 'figure',
    figure: <AltitudeDefinitionFigure />,
    caption: 'A C csúcsból az AB (vagyis c) oldal egyenesére bocsátott merőleges szakasza az mc magasság, talppontja Tc.',
  },
  {
    type: 'tip',
    title: 'Minden háromszögnek 3 magassága van',
    body: `Mivel a háromszögnek három oldala és három szemközti csúcsa van, pontosan **három magassága** van:

| Alapnak választott oldal | Szemközti csúcs | Talppont | Magasság jele |
|---|---|---|---|
| $a = BC$ | $A$ | $T_a$ | $m_a = AT_a$ |
| $b = AC$ | $B$ | $T_b$ | $m_b = BT_b$ |
| $c = AB$ | $C$ | $T_c$ | $m_c = CT_c$ |`,
  },
  {
    type: 'mistake',
    title: 'A ferde oldalt vagy az oldalfelező szakaszt hiszi magasságnak',
    wrong: `„Elég a $C$ csúcsot összekötni az $AB$ oldal középpontjával, az máris a magasság.”`,
    why: `A csúcsot az oldal középpontjával összekötő szakasz általában **ferde** az oldalra, nem zár be vele $90^\\circ$-ot!`,
    right: `A magasság **mindig merőleges ($90^\\circ$)** a szemközti oldal egyenesére — csak szimmetrikus esetben esik a talppont az oldal közepére.`,
  },

  // ══════════════════════════════════════════════════════════
  // 2. A MAGASSÁG RAJZOLÁSA ÉS SZERKESZTÉSE (6. o. & 8. o.)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'A magasság rajzolása és szerkesztése',
  },
  {
    type: 'rule',
    title: 'Rajzolás derékszögű vonalzóval',
    body: `1. Illeszd a derékszögű vonalzó egyik befogóját (vagy merőleges segédvonalát) pontosan a kiszemelt oldal **egyenesére**!
2. Csúsztasd a vonalzót az oldal mentén addig, amíg a merőleges éle át nem halad a **szemközti csúcson**!
3. Ha a talppont az oldalszakaszon kívülre esne, előbb **hosszabbítsd meg** szaggatott vonallal az oldalt, majd húzd meg a merőlegest a csúcsból a meghosszabbított egyenesre!`,
  },
  {
    type: 'rule',
    title: 'Szerkesztés körzővel és vonalzóval (merőleges bocsátása külső pontból)',
    body: `Ha csak körzőt és egyélű vonalzót használhatsz, az $AB$ oldalhoz tartozó $CT_c$ magasságot így szerkeszted meg:
1. Szúrd a körzőt a **$C$ csúcsba**, és vegyél fel akkora körzőnyílást, amely **két pontban** ($P$ és $Q$) metszi az $AB$ egyenest (szükség esetén előbb hosszabbítsd meg az $AB$ oldalt!).
2. A **$P$** és **$Q$** pontokból azonos (a $PQ$ szakasz felénél nagyobb) körzőnyílással húzz két körívet az $AB$ egyenes másik oldalán — metszéspontjuk legyen **$R$**!
3. Kösd össze a **$C$** és **$R$** pontokat vonalzóval! A $CR$ egyenes merőleges az $AB$ egyenesre, metszéspontjuk pedig pontosan a **$T_c$ talppont**.`,
  },
  {
    type: 'figure',
    figure: <AltitudeConstructionFigure />,
    caption: 'A körzős szerkesztésnél a C csúcs és az R pont is egyenlő távol van P-től és Q-tól, ezért CR ⊥ AB.',
  },
  {
    type: 'tip',
    title: 'Miért működik biztosan a körzős szerkesztés?',
    body: `Az első körív miatt $CP = CQ$, a második két körív miatt pedig $RP = RQ$. Így mind $C$, mind $R$ a $PQ$ szakasz **szakaszfelező merőlegesén** fekszik, tehát a $CR$ egyenes garantáltan derékszögben metszi az $AB$ egyenest!`,
  },

  // ══════════════════════════════════════════════════════════
  // 3. A MAGASSÁG HELYZETE A HÁROMSZÖG FAJTÁJA SZERINT (6. o. & 8. o.)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'A magasság helyzete hegyes-, derék- és tompaszögű háromszögben',
  },
  {
    type: 'rule',
    title: 'Hol van a talppont? (Belső, oldalra eső és külső magasság)',
    body: `Egy adott $c = AB$ oldalhoz tartozó $m_c$ magasság helyzete kizárólag az **$AB$ alapon fekvő $\\alpha$ és $\\beta$ szögektől** függ:

| Az $AB$ oldalon fekvő szögek | A $T_c$ talppont helye | A $CT_c$ magasságszakasz helyzete |
|---|---|---|
| Mindkettő **hegyesszög** ($\\alpha < 90^\\circ$ és $\\beta < 90^\\circ$) | Az $AB$ oldalszakasz **belsejében** | A háromszög **belsejében** halad |
| Az egyik **derékszög** (pl. $\\alpha = 90^\\circ$) | Egybeesik a derékszögű csúccsal ($T_c = A$) | A másik **befogó** ($AC$) maga a magasság |
| Az egyik **tompaszög** (pl. $\\beta > 90^\\circ$) | Az $AB$ oldal $B$-n túli **meghosszabbításán** | A háromszögön **kívül** halad |`,
  },
  {
    type: 'figure',
    figure: <AltitudeTypesComparisonFigure mode="all" />,
    caption: 'Hegyesszög esetén a magasság belül halad, derékszög esetén a befogó maga a magasság, tompaszög esetén pedig kívülre esik.',
  },
  {
    type: 'figure',
    figure: (
      <AltitudeTypesComparisonFigure
        mode="obtuse-single"
        title="Tompaszög esetén a magasság az oldal meghosszabbítására esik"
      />
    ),
    caption: 'Tompaszögű háromszögben két magasság kívülre esik (a tompaszög melletti két oldal meghosszabbítására), a harmadik pedig belül fut.',
  },
  {
    type: 'figure',
    figure: (
      <AltitudeTypesComparisonFigure
        mode="right-single"
        title="Derékszögű háromszögben a két befogó maga is magasság"
      />
    ),
    caption: 'Derékszögű háromszögben két magasság maga a két befogó (AC és BC), a harmadik (CTc) pedig az átfogóra merőleges és belül fut.',
  },
  {
    type: 'tip',
    title: 'Derékszögű háromszög gyors trükkje',
    body: `Derékszögű háromszögben a két befogó eleve **$90^\\circ$-os szöget** zár be egymással. Ezért ha az egyik befogót választod alapnak, a **másik befogó** pontosan a hozzá tartozó magasság — nem is kell újat rajzolni!`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. A MAGASSÁGPONT HELYE (CSAK 8. OSZTÁLY!)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A magasságpont helye hegyes-, derék- és tompaszögű háromszögben',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Magasságpont (M)',
    body: `Bármely háromszög három magasságvonala **egyetlen közös pontban** metszi egymást: ezt a pontot a háromszög **magasságpontjának** nevezzük (jele általában **$M$**).
- Vigyázat: nem feltétlenül a három *magasságszakasz*, hanem a három *magasságvonal* (egyenes) metszi egymást $M$-ben — tompaszögű háromszögben a szakaszokat meg kell hosszabbítani!`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hol található a magasságpont (M)?',
    body: `| Háromszög típusa | A magasságvonalak viselkedése | A magasságpont ($M$) helye |
|---|---|---|
| **Hegyesszögű** | Mindhárom magasságszakasz belül fut | A háromszög **belsejében** |
| **Derékszögű** | A két befogó maga is magasságvonal | A **derékszögű csúcsban** ($M = C$) |
| **Tompaszögű** | Két magasság kívül fut; a 3 egyenes meghosszabbítva találkozik | A háromszögön **kívül** (a tompaszögű csúcs „mögött”) |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrthocenterLocationFigure triangleType="acute" />,
    caption: 'Hegyesszögű háromszögben mindhárom talppont az oldalakra esik, és az M magasságpont belül található.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrthocenterLocationFigure triangleType="right" />,
    caption: 'Derékszögű háromszögben az AC és BC befogók a C csúcsban metszik egymást merőlegesen, ezért M = C.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <OrthocenterLocationFigure triangleType="obtuse" />,
    caption: 'Tompaszögű háromszögben a három magasságvonal meghosszabbítva a háromszögön kívül, az M pontban metszi egymást.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a magasságpont helyét derékszögű háromszögben',
    wrong: `„Derékszögű háromszögben a magasságpont az átfogó felezőpontjában van.”`,
    why: `Az átfogó felezőpontja a **köré írt kör középpontja**, nem a magasságpont! A két befogó éppen a derékszögű csúcsban merőleges egymásra.`,
    right: `Derékszögű háromszög **magasságpontja** mindig a **derékszögű csúcs** ($M = C$)!`,
  },

  // ══════════════════════════════════════════════════════════
  // 5A. SZÖGSZÁMÍTÁS MAGASSÁGGAL (6. OSZTÁLY)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: HATODIK,
    title: 'Szögek és a magasság szerepe a háromszögben',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Derékszögű segédháromszögek belső és külső magassággal',
    body: `A magasság talppontjánál mindig **$90^\\circ$-os szög** keletkezik, ezért remekül használható szögszámításra:
1. **Belső magasság esetén:** a $CT_c$ magasság két derékszögű háromszögre ($AT_cC$ és $BT_cC$) bontja az $ABC$ háromszöget. Mivel egy derékszögű háromszögben a két hegyesszög összege mindig **$90^\\circ$**:
$$\\sphericalangle ACT_c = 90^\\circ - \\alpha \\qquad \\text{és} \\qquad \\sphericalangle BCT_c = 90^\\circ - \\beta.$$
2. **Külső magasság (tompaszög) esetén:** ha $\\beta > 90^\\circ$, először számold ki a $B$ csúcsnál lévő **mellékszöget**:
$$\\sphericalangle T_cBC = 180^\\circ - \\beta,$$
majd a $BT_cC$ derékszögű háromszögből:
$$\\sphericalangle BCT_c = 90^\\circ - \\sphericalangle T_cBC.$$`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <AltitudeAngleChasingFigure
        variant="single-altitude"
        alphaLabel="52°"
        askedLabel="?"
        title="A belső mc magasság derékszögű háromszöget hoz létre"
      />
    ),
    caption: 'Mivel CTc ⊥ AB, az ATcC háromszögben ∡ATcC = 90°, így a felső szög azonnal 90° − 52° = 38°.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <ObtuseAltitudeAngleFigure
        obtuseLabel="124°"
        exteriorLabel="56°"
        askedLabel="?"
      />
    ),
    caption: 'Külső magasságnál előbb a B-nél lévő mellékszöget (180° − 124° = 56°), majd a BTcC derékszögű háromszögből a felső szöget (90° − 56° = 34°) kapjuk.',
  },

  // ══════════════════════════════════════════════════════════
  // 5B. SZÖGSZÁMÍTÁS MAGASSÁGVONALAKKAL ÉS MAGASSÁGPONTTAL (8. OSZTÁLY)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Szögszámítás magasságvonalakkal és a magasságponttal',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Három kulcsmódszer magasságos szögszámításhoz',
    body: `1. **Belső derékszögű segédháromszögek:** a $CT_c$ magasság miatt az $AT_cC$ és $BT_cC$ háromszögek derékszögűek, így $\\sphericalangle ACT_c = 90^\\circ - \\alpha$ és $\\sphericalangle BCT_c = 90^\\circ - \\beta$.
2. **Külső magasság és mellékszög:** tompaszög ($\\beta > 90^\\circ$) esetén a $T_c$ talppont kívül van, $\\sphericalangle T_cBC = 180^\\circ - \\beta$, és a $BT_cC$ derékszögű háromszögből $\\sphericalangle BCT_c = 90^\\circ - (180^\\circ - \\beta) = \\beta - 90^\\circ$.
3. **Négyszög a magasságpontnál ($CT_bMT_a$):** ha az $AT_a$ és $BT_b$ magasságok metszéspontja $M$, akkor a $CT_bMT_a$ négyszögben két szög derékszög ($90^\\circ$), ezért a négyszög $360^\\circ$-os szögösszegéből:
$$\\sphericalangle T_bMT_a = 360^\\circ - 90^\\circ - 90^\\circ - \\gamma = 180^\\circ - \\gamma.$$
Mivel $\\sphericalangle AMB$ ennek a csúcsszöge, hegyesszögű háromszögben:
$$\\sphericalangle AMB = \\mathbf{180^\\circ - \\gamma}!$$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AltitudeAngleChasingFigure
        variant="single-altitude"
        alphaLabel="52°"
        askedLabel="?"
        title="1. módszer: derékszögű segédháromszög egy magassággal"
      />
    ),
    caption: 'Az ATcC derékszögű háromszögben a két hegyesszög összege 90°, így ∡ACTc = 90° − α.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AltitudeAngleChasingFigure
        variant="orthocenter-quad"
        gammaLabel="64°"
        askedLabel="?"
        title="2. módszer: a CTbMTa négyszög a magasságpontnál"
      />
    ),
    caption: 'A CTbMTa négyszögben a két talppontnál 90°-os szög van, ezért ∡AMB = ∡TbMTa = 180° − γ.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ObtuseAltitudeAngleFigure
        obtuseLabel="124°"
        exteriorLabel="56°"
        askedLabel="?"
        title="3. módszer: külső magasság tompaszögű háromszögben"
      />
    ),
    caption: 'Külső magasságnál a mellékszög (56°) és a BTcC derékszögű háromszög adja meg a hiányzó szöget (34°).',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mi történik tompaszögű háromszögben a két magasság bezárta szögével?',
    body: `Ha a $C$ csúcsnál tompaszög van ($\\gamma > 90^\\circ$), az $M$ magasságpont a háromszögön kívülre kerül, az $A$-ból és $B$-ből induló magasságvonalak bezárta hegyesszög pedig továbbra is **$180^\\circ - \\gamma$**! (Például $\\gamma = 120^\\circ$ esetén a két magasságvonal $60^\\circ$-os szöget zár be egymással.)`,
  },

  // ══════════════════════════════════════════════════════════
  // 6. OLDALHOSSZ ÉS MAGASSÁG FORDÍTOTT KAPCSOLATA (6. o. & 8. o.)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Oldalhossz és magasság fordított kapcsolata',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Hosszabb oldalhoz rövidebb magasság tartozik',
    body: `Ugyanabban a háromszögben bármelyik oldal hosszát megszorozva a hozzá tartozó magassággal, **mindig ugyanazt a szorzatot** kapjuk:
$$a \\cdot m_a = b \\cdot m_b = c \\cdot m_c.$$
- A **leghosszabb oldalhoz** mindig a **legrövidebb magasság** tartozik!
- A **legrövidebb oldalhoz** mindig a **leghosszabb magasság** tartozik!
- Ha két oldal egyenlő ($a = b$), akkor a hozzájuk tartozó magasságok is egyenlők ($m_a = m_b$).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Fordított arányosság: a · mₐ = b · mᵦ = c · m_c',
    body: `Mivel egy rögzített háromszögben bármelyik oldal és a hozzá tartozó magasság szorzata állandó, az oldalak és a hozzájuk tartozó magasságok **fordítottan arányosak**:
$$a \\cdot m_a = b \\cdot m_b = c \\cdot m_c \\qquad \\Longleftrightarrow \\qquad \\frac{a}{b} = \\frac{m_b}{m_a}.$$
- **A leghosszabb oldalhoz** tartozik a **legrövidebb magasság**, és fordítva.
- Ha két oldal aránya $a : b = 3 : 2$, akkor a hozzájuk tartozó magasságok aránya pontosan a fordítottja: $m_a : m_b = 2 : 3$.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <AltitudeInverseSideFigure
        sideALabel="a (hosszabb)"
        sideBLabel="b (rövidebb)"
        maLabel="ma (rövidebb)"
        mbLabel="mb (hosszabb)"
        title="Hosszabb oldalhoz rövidebb magasság tartozik"
        footer="Mivel BC > AC, az a oldalhoz tartozó ma rövidebb, mint a b oldalhoz tartozó mb."
      />
    ),
    caption: 'Ugyanazon háromszög különböző oldalaihoz különböző hosszúságú magasságok tartoznak.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <AltitudeInverseSideFigure
        sideALabel="a = 12 cm"
        sideBLabel="b = 8 cm"
        maLabel="ma = 4 cm"
        mbLabel="mb = 6 cm"
        title="Fordított arányosság: 12 · 4 = 8 · 6 = 48"
        footer="A 12 cm-es oldalhoz 4 cm, a 8 cm-es oldalhoz 6 cm magasság tartozik."
      />
    ),
    caption: 'Ha az egyik oldal másfélszer akkora (12 : 8 = 3 : 2), a hozzá tartozó magasság fordított arányú (4 : 6 = 2 : 3).',
  },
  {
    type: 'tip',
    title: 'Gyors józanész-ellenőrzés minden számítás után',
    body: `Miután kiszámoltál egy hiányzó magasságot az $a \\cdot m_a = b \\cdot m_b$ egyenletből, mindig ellenőrizd a nagyságrendet: ha $b < a$, akkor az eredménynek kötelezően **$m_b > m_a$**-nak kell lennie! Ha fordítva jött ki, valószínűleg egyenes arányossággal számoltál fordított helyett.`,
  },

  // ══════════════════════════════════════════════════════════
  // 7. MAGASSÁG ÉS TERÜLET FOGALMI KAPCSOLATA (6. o. & 8. o.)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Magasság és terület fogalmi kapcsolata',
  },
  {
    type: 'rule',
    title: 'Azonos alap + azonos magasság = egyenlő terület',
    body: `Egy háromszög területét két adat határozza meg egyértelműen: az egyik **alap** (oldal) hossza és a hozzá tartozó **magasság**.
- Ha több különböző alakú háromszögnek **ugyanakkora az alapja** (pl. közös az $AB$ oldaluk) és **ugyanakkora a hozzá tartozó magassága** (a harmadik csúcsuk az $AB$-vel párhuzamos $e$ egyenesen mozog), akkor mindegyik háromszög **területe pontosan egyenlő**!
- Akkor is egyenlő a területük, ha az egyik háromszög hegyesszögű, a másik derékszögű, a harmadik pedig nagyon „eldőlt”, tompaszögű háromszög.`,
  },
  {
    type: 'figure',
    figure: <AltitudeEqualAreaStripFigure />,
    caption: 'A C1, C2 és C3 csúcsok egy párhuzamos egyenesen fekszenek, így mindhárom háromszög alapja (AB) és magassága (mc) azonos — területük egyenlő.',
  },
  {
    type: 'tip',
    title: 'Közös magasság esetén az alapok aránya dönt',
    body: `Ha két háromszögnek **ugyanakkora a magassága** (pl. közös a csúcsuk és alapjaik egy egyenesen fekszenek), akkor a területeik pontosan úgy aránylanak egymáshoz, mint az alapjaik!
- Ha az egyik alap kétszerese a másiknak, a területe is **kétszerese**.
- Ha az alapjuk egyenlő, a területük is **egyenlő**.`,
  },

  // ══════════════════════════════════════════════════════════
  // 8. MAGASSÁGVONAL EGYENLŐ SZÁRÚ ÉS SZABÁLYOS HÁROMSZÖGBEN (6. o. & 8. o.)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Magasságvonal egyenlő szárú és szabályos háromszögben',
  },
  {
    type: 'rule',
    title: 'A szimmetria ereje a magasságoknál',
    body: `- **Egyenlő szárú háromszögben ($AC = BC$):**
  1. Az $AB$ alaphoz tartozó $CT_c$ magasság egyben a háromszög **szimmetriatengelye**: pontosan **felezi az alapot** ($AT_c = T_cB$) és **felezi a $C$-nél lévő csúcsszöget** is ($\\sphericalangle ACT_c = \\sphericalangle BCT_c = \\frac{\\gamma}{2}$).
  2. A két egyenlő szárhoz tartozó magasság **egyenlő hosszúságú** ($m_a = m_b$).
- **Szabályos (egyenlő oldalú) háromszögben ($a = b = c$):**
  - Mindhárom magasság **egyenlő hosszúságú** ($m_a = m_b = m_c$), és mindegyik felezi a szemközti oldalt és a csúcsnál lévő $60^\\circ$-os szöget ($30^\\circ$–$30^\\circ$-ra).`,
  },
  {
    type: 'figure',
    figure: <IsoscelesAltitudeFigure />,
    caption: 'Egyenlő szárú háromszögben az alaphoz tartozó magasság két egybevágó derékszögű háromszögre bontja a háromszöget.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Hol van a magasságpont egyenlő szárú és szabályos háromszögben?',
    body: `Egyenlő szárú háromszögben a **$M$ magasságpont** mindig rajta fekszik az alaphoz tartozó **szimmetriatengely egyenesén** (hegyes csúcsszögnél belül, $90^\\circ$-nál a csúcsban, tompa csúcsszögnél kívül). Szabályos háromszögben a magasságpont egybeesik a köré írt és a beírt kör középpontjával is.`,
  },

  // ══════════════════════════════════════════════════════════
  // 9. TIPIKUS CSAPDÁK ÉS GYORS ELLENŐRZÉS (6. o. & 8. o. bontva)
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    title: 'Tipikus magasságvonal-csapdák és gyors ellenőrzés',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Tompaszög esetén nem hosszabbítja meg az oldalt',
    wrong: `„Ha a $C$ csúcsból húzott merőleges nem éri el az $AB$ szakaszt, akkor az $AB$ oldalhoz nincs is magasság.”`,
    why: `A magasság nemcsak az oldalszakaszra, hanem a szemközti oldal **egyenesére** bocsátott merőleges!`,
    right: `Mindig hosszabbítsd meg az oldalt szaggatott vonallal, és arra bocsáss derékszöget a szemközti csúcsból!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Felcseréli az M magasságpont és a talppontok viselkedését tompaszögű háromszögben',
    wrong: `„Tompaszögű háromszögben mindhárom magasság a háromszögön kívülre esik.”`,
    why: `Tompaszögű háromszögben csak **egy** szög tompa, a másik kettő hegyesszög! A tompaszögű csúcsból a leghosszabb oldalra bocsátott magasság **belül** fut.`,
    right: `Tompaszögű háromszögben **két** magasságszakasz esik kívülre és **egy** belülre — a három magasságvonal közös metszéspontja ($M$) azonban **kívül** van!`,
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Gyors ellenőrzőlista a 6. osztályos felvételihez',
    body: `| Mire figyelj? | Helyes válasz / szabály |
|---|---|
| Mekkora szöget zár be a magasság az oldallal? | Mindig **$90^\\circ$** (derékszög) |
| Hány magassága van minden háromszögnek? | Mindig **$3$** |
| Mi a két befogó derékszögű háromszögben? | Egymás **magasságai** |
| Hova esik a talppont tompaszög mellett? | Az oldal **meghosszabbítására** (kívülre) |
| Melyik oldalhoz tartozik a rövidebb magasság? | A **hosszabb** oldalhoz ($a \\cdot m_a = b \\cdot m_b$) |`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Gyors ellenőrzőlista a 8. osztályos felvételihez',
    body: `| Mire figyelj? | Helyes válasz / szabály |
|---|---|
| Hol van $M$ hegyes- / derék- / tompaszögű háromszögben? | **Belül** / **derékszögű csúcsban** / **kívül** |
| Két magasság szöge hegyesszögű háromszögben ($\\sphericalangle AMB$)? | **$180^\\circ - \\gamma$** (a $CT_bMT_a$ négyszögből) |
| Hogyan aránylanak a magasságok az oldalakhoz? | **Fordítottan:** $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$ |
| Mi igaz azonos alap és azonos magasság esetén? | A háromszögek **területe egyenlő** |
| Mit felez az egyenlő szárú háromszög alaphoz tartozó magassága? | Az **alapot** és a **csúcsszöget** is |`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Milyen szöget zár be a háromszög magasságvonala a szemközti oldal egyenesével?`,
        options: ['$45^\\circ$-ot', '$60^\\circ$-ot', '$90^\\circ$-ot (derékszöget)'],
        correct: 2,
        feedback: `A magasságvonal definíció szerint **merőleges** a szemközti oldal egyenesére, tehát mindig **$90^\\circ$-os** szöget zár be vele.`,
      },
      {
        question: `Egy tompaszögű háromszögben hány magasságszakasz esik a háromszögön **kívülre** (oldalmeghosszabbításra)?`,
        options: ['Egy', 'Kettő', 'Mindhárom'],
        correct: 1,
        feedback: `A tompaszög melletti két oldal meghosszabbítására esik $2$ külső magasság, míg a tompaszögű csúcsból a leghosszabb oldalra bocsátott magasság **belül** fut.`,
      },
      {
        question: `Egy háromszögben $a = 15\\text{ cm}$ és $b = 10\\text{ cm}$. Melyik állítás igaz a hozzájuk tartozó $m_a$ és $m_b$ magasságokra?`,
        options: ['$m_a > m_b$', '$m_a = m_b$', '$m_a < m_b$'],
        correct: 2,
        feedback: `A hosszabb oldalhoz rövidebb magasság tartozik ($a \\cdot m_a = b \\cdot m_b$), ezért $15 > 10$ miatt **$m_a < m_b$**.`,
      },
      {
        question: `Két különböző háromszögnek közös az $AB$ alapja, és a $C_1$, $C_2$ csúcsaik egy $AB$-vel párhuzamos egyenesen fekszenek. Mi igaz a két háromszög területére?`,
        options: [
          'A hegyesszögűnek nagyobb a területe',
          'A két háromszög területe egyenlő',
          'A tompaszögűnek nagyobb a területe',
        ],
        correct: 1,
        feedback: `Mivel a két háromszög **alapja közös** ($AB$) és a hozzá tartozó **magassága is azonos** (a párhuzamos egyenesek távolsága), a területük pontosan **egyenlő**.`,
      },
      {
        question: `Egy egyenlő szárú $ABC$ háromszögben $AC = BC$, az $AB$ alap $10\\text{ cm}$, a $C$ csúcsból bocsátott magasság talppontja $T_c$. Mekkora az $AT_c$ szakasz?`,
        levels: HATODIK,
        options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$'],
        correct: 1,
        feedback: `Egyenlő szárú háromszögben az alaphoz tartozó magasság szimmetriatengely, ezért felezi az alapot: $AT_c = \\frac{10}{2} = \\mathbf{5\\text{ cm}}$.`,
      },
      {
        question: `Hol található egy derékszögű háromszög **magasságpontja**?`,
        levels: NYOLCADIK,
        options: [
          'Az átfogó felezőpontjában',
          'A derékszögű csúcsban',
          'A háromszög belsejében',
        ],
        correct: 1,
        feedback: `A két befogó merőleges egymásra, így mindkettő magasságvonal — ezért mindhárom magasságvonal a **derékszögű csúcsban** metszi egymást.`,
      },
      {
        question: `Hol található egy tompaszögű háromszög **magasságpontja** ($M$)?`,
        levels: NYOLCADIK,
        options: [
          'A háromszög belsejében',
          'A leghosszabb oldal felezőpontjában',
          'A háromszögön kívül',
        ],
        correct: 2,
        feedback: `Tompaszögű háromszögben a három magasságvonal meghosszabbítva a **háromszögön kívül** metszi egymást.`,
      },
      {
        question: `Egy hegyesszögű $ABC$ háromszögben $\\gamma = 70^\\circ$. Mekkora szöget zár be az $A$ és $B$ csúcsból húzott magasságvonal ($\\sphericalangle AMB$)?`,
        levels: NYOLCADIK,
        options: ['$70^\\circ$', '$110^\\circ$', '$140^\\circ$'],
        correct: 1,
        feedback: `A $CT_bMT_a$ négyszög két derékszöge miatt $\\sphericalangle AMB = 180^\\circ - \\gamma = 180^\\circ - 70^\\circ = \\mathbf{110^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a magasság felismeréséről, a külső magasságról, a szögszámításról és az oldal–magasság kapcsolatról szóló mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a magasságpont helyzetéről, a magasságpontos szögszámításról, az oldal–magasság fordított arányáról és az egyenlő szárú háromszögről szóló mintapéldákat!`,
  },
];
