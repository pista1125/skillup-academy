import type { LessonBlock } from '../../../types';
import {
  EquilateralCentersFigure,
  EquilateralRatioScaleFigure,
  IsoscelesCoincidentLineFigure,
  IsoscelesNonCoincidentLegsFigure,
  RightTriangleCentroidAndCircumcenterFigure,
  RightTriangleSpecialLinesFigure,
  SpecialTrianglesOverviewFigure,
  TriangleTypesCentersComparisonFigure,
} from './figures';

/**
 * 9.6 Nevezetes vonalak különleges háromszögekben – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák!
 */
export const kulonlegesTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `Az általános háromszögben a négy nevezetes vonal (oldalfelező merőleges, belső szögfelező, magasságvonal, súlyvonal) és a négy nevezetes pont ($K, O, M, S$) általában különböző helyen van. A **különleges háromszögekben** — az **egyenlő szárú**, a **szabályos** és a **derékszögű** háromszögben — azonban több nevezetes vonal **egybeesik**, ami rengeteg extra egyenlőséget és villámgyors szög- és szakaszszámítási lehetőséget ad a 8. osztályos felvételin!`,
  },

  // ── 1. A négy nevezetes vonal és négy nevezetes pont összefoglalása ──
  { type: 'section', title: 'A négy nevezetes vonal és négy nevezetes pont összefoglalása' },
  {
    type: 'text',
    body: `Mielőtt a különleges háromszögeket megvizsgáljuk, idézzük fel egyetlen áttekintő táblázatban a 9.1–9.4 altémákban tanult négy nevezetes vonalat és a belőlük adódó négy nevezetes pontot ($K, O, M, S$):

| Nevezetes vonal | Meghatározás | Metszéspont (nevezetes pont) | Fő tulajdonság |
|---|---|---|---|
| **Oldalfelező merőleges** ($f_a, f_b, f_c$) | Az oldal felezőpontjában az oldalra állított merőleges egyenes | **$K$** — a **köré írt kör** középpontja | Mindhárom csúcstól egyenlő ($R$) távolságra van |
| **Belső szögfelező** ($f_\\alpha, f_\\beta, f_\\gamma$) | A belső szöget felező félegyenes | **$O$** — a **beírt kör** középpontja | Mindhárom oldaltól egyenlő ($r$) távolságra van |
| **Magasságvonal** ($m_a, m_b, m_c$) | Csúcsból a szemközti oldal egyenesére állított merőleges | **$M$** — **magasságpont** | A csúcs és a szemközti oldal egyenesének távolsága |
| **Súlyvonal** ($s_a, s_b, s_c$) | Csúcsot a szemközti oldal felezőpontjával összekötő szakasz | **$S$** — **súlypont** | A súlyvonalakat csúcstól mérve **$2 : 1$** arányban osztja |`,
  },
  {
    type: 'figure',
    figure: <SpecialTrianglesOverviewFigure />,
    caption: 'Egyetlen pillantásra: hol találhatók a K, O, M, S nevezetes pontok az egyenlő szárú, a szabályos és a derékszögű háromszögben.',
  },
  {
    type: 'tip',
    title: 'Segítő betű-emlékeztető a négy nevezetes ponthoz',
    body: `Hogy a felvételin se keverd össze a négy jelet:
- **$K$** = **K**öré írt kör középpontja (oldalfelező merőlegesek);
- **$O$** = beírt kör k**O**zéppontja (szögfelezők — mindig belül van!);
- **$M$** = **M**agasságpont (magasságvonalak);
- **$S$** = **S**úlypont (súlyvonalak — mindig belül van, és $2 : 1$-ben oszt!).`,
  },

  // ── 2. Egyenlő szárú háromszög: az alaphoz tartozó nevezetes vonalak egybeesése ──
  { type: 'section', title: 'Egyenlő szárú háromszög: az alaphoz tartozó nevezetes vonalak egybeesése' },
  {
    type: 'definition',
    term: 'Az egyenlő szárú háromszög szimmetriatengelye',
    body: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az $AB$ alap $t$ oldalfelező merőlegese a háromszög **szimmetriatengelye**. Mivel a szimmetriatengely áthalad a $C$ csúcson és merőlegesen felezi az $AB$ alapot, ez az egyetlen egyenes **mind a négy nevezetes vonal szerepét egyszerre tölti be**.`,
  },
  {
    type: 'figure',
    figure: (
      <IsoscelesCoincidentLineFigure
        showCenters={false}
        showRightAngle
        baseAngleLabel="α"
        baseAngleRightLabel="α"
        halfApexLabel="γ/2"
        title="Az alapra húzott szimmetriatengely négy szerepe"
        footer="A tengely két egybevágó derékszögű háromszögre (ATC ≅ BTC) bontja a háromszöget."
      />
    ),
    caption: 'Egyenlő szárú háromszögben az alaphoz tartozó magasság, súlyvonal, szárszögfelező és alapfelező merőleges egyetlen egyenesbe esik egybe.',
  },
  {
    type: 'rule',
    title: 'Mit jelent az egybeesés az egyenlő szárú háromszögben?',
    body: `Az $AB$ alaphoz tartozó (a $C$ csúcsból induló) szimmetriatengely **egybeesik** az alábbi négy vonallal:
1. a $C$-ből induló **magasságvonallal** ($m_c \\perp AB$);
2. a $C$-ből induló **súlyvonallal** ($T$ felezi az $AB$ alapot: $AT = TB = \\frac{c}{2}$);
3. a $\\gamma$ szárszög **belső szögfelezőjével** ($\\sphericalangle ACT = \\sphericalangle BCT = \\frac{\\gamma}{2}$);
4. az $AB$ alap **szakaszfelező merőlegesével** ($f_c$).

**Azonnali következmények:**
- A tengely két oldalán két **egybevágó derékszögű háromszög** ($\\triangle ATC \\cong \\triangle BTC$) keletkezik.
- Az alapon fekvő szögek egyenlők, és összefüggnek a szárszöggel:
$$\\alpha = \\beta = 90^\\circ - \\frac{\\gamma}{2}, \\qquad \\text{illetve} \\qquad \\gamma = 180^\\circ - 2\\alpha.$$
- **Megfordítás (felismerési szabály):** Ha egy háromszögben **akár csak kettő** is egybeesik az ugyanabból a csúcsból induló magasság, súlyvonal és szögfelező közül (pl. $m_c = s_c$ vagy $m_c = f_\\gamma$), akkor a háromszög **biztosan egyenlő szárú**!`,
  },

  // ── 3. Egyenlő szárú háromszög: a négy nevezetes pont a szimmetriatengelyen ──
  { type: 'section', title: 'Egyenlő szárú háromszög: a négy nevezetes pont a szimmetriatengelyen' },
  {
    type: 'text',
    body: `Mivel egyenlő szárú háromszögben a $t$ szimmetriatengely egyszerre tartalmazza az $AB$ oldal felezőmerőlegesét, a $\\gamma$ szögfelezőt, az $m_c$ magasságvonalat és az $s_c$ súlyvonalat, a négy nevezetes pont mindegyike rajta van ezen az egyetlen egyenesen!`,
  },
  {
    type: 'figure',
    figure: <IsoscelesCoincidentLineFigure showCenters showRightAngle />,
    caption: 'Egyenlő szárú háromszögben a K, S, O és M nevezetes pontok mind a t szimmetriatengelyen sorakoznak — egy egyenesen vannak, de általában nem esnek egybe.',
  },
  {
    type: 'rule',
    title: 'A nevezetes pontok elhelyezkedése egyenlő szárú háromszögben',
    body: `- A **$K, O, M, S$** pontok **mind a négyen a $t$ szimmetriatengelyen** (az alaphoz tartozó magasság egyenesén) fekszenek — azaz **egy egyenesre esnek**!
- Általános (nem szabályos) egyenlő szárú háromszögben ezek a pontok **különbözők** (nem olvadnak egybe egyetlen ponttá).
- A szárakhoz tartozó nevezetes vonalak **párban egyenlő hosszúak** a tengelyes szimmetria miatt:
$$m_a = m_b, \\qquad s_a = s_b, \\qquad f_\\alpha = f_\\beta,$$
  de az $A$ (illetve $B$) csúcsból induló három vonal ($m_a, s_a, f_\\alpha$) **nem esik egybe** egymással!`,
  },
  {
    type: 'figure',
    figure: <IsoscelesNonCoincidentLegsFigure />,
    caption: 'Fontos különbség: az A alapcsúcsból a BC szárra húzott magasság (ma), szögfelező (fα) és súlyvonal (sa) három KÜLÖNBÖZŐ szakasz!',
  },

  // ── 4. Szabályos háromszög: minden nevezetes vonal és pont egybeesik ──
  { type: 'section', title: 'Szabályos háromszög: minden nevezetes vonal és pont egybeesik' },
  {
    type: 'text',
    body: `A **szabályos (egyenlő oldalú) háromszög** mindhárom oldala egyenlő ($a = b = c$) és mindhárom belső szöge $60^\\circ$. Ezért bármelyik két oldalát tekintheted „szárnak” — vagyis a háromszögnek **3 szimmetriatengelye** van, és mindhárom csúcsból megtörténik a teljes egybeesés!`,
  },
  {
    type: 'figure',
    figure: <EquilateralCentersFigure />,
    caption: 'Szabályos háromszögben mindhárom csúcsból minden nevezetes vonal egybeesik, és mind a 4 nevezetes pont egyetlen közös pontban egyesül: K = O = M = S.',
  },
  {
    type: 'rule',
    title: 'A szabályos háromszög teljes egybeesése',
    body: `- **Mind a 3 csúcsból teljes egybeesés:** Mindhárom szimmetriatengely egyszerre **magasságvonal, súlyvonal, belső szögfelező és oldalfelező merőleges**:
$$m_a = m_b = m_c = s_a = s_b = s_c = f_\\alpha = f_\\beta = f_\\gamma = m.$$
- **Egyetlen közös középpont:** Mind a négy nevezetes pont **egyetlen pontban** esik egybe:
$$K = O = M = S.$$
- **Közös középpontú (koncentrikus) körök:** A szabályos háromszög köré írt és beírt körének **ugyanaz a középpontja** ($K = O$).
- **Fél-háromszögek:** Bármelyik magasság két egybevágó **$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os** derékszögű háromszögre bontja a szabályos háromszöget, amelynek rövidebb befogója $\\frac{a}{2}$.`,
  },

  // ── 5. Szabályos háromszög: a köré írt és beírt kör sugarának 2 : 1 aránya ──
  { type: 'section', title: 'Szabályos háromszög: a köré írt és beírt kör sugarának 2 : 1 aránya' },
  {
    type: 'text',
    body: `A szabályos háromszög legfontosabb felvételi számítási összefüggése a **súlypont harmadolási szabályából** adódik! Mivel a közös középpont egyben **súlypont ($S$)** is, a csúcsból induló $m$ magasságot (= súlyvonalat) pontosan **$2 : 1$ arányban** osztja fel.`,
  },
  {
    type: 'figure',
    figure: <EquilateralRatioScaleFigure />,
    caption: 'A közös középpont 2 : 1 arányban osztja a magasságot: a csúcs felőli 2 rész a köré írt kör R sugara, az oldal felőli 1 rész a beírt kör r sugara.',
  },
  {
    type: 'rule',
    title: 'A 2 : 1 : 3 szabály szabályos háromszögben',
    body: `A közös középpont ($K = O = M = S$) távolsága a csúcsoktól a **köré írt kör $R$ sugara**, távolsága az oldalaktól pedig a **beírt kör $r$ sugara**. A súlypont $2 : 1$ aránya miatt:
$$R = \\frac{2}{3} m, \\qquad r = \\frac{1}{3} m, \\qquad \\text{vagyis} \\qquad R = 2r \\quad \\text{és} \\quad m = R + r = 3r.$$

| Adott mennyiség | Beírt kör sugara ($r$) | Köré írt kör sugara ($R$) | Magasság ($m$) |
|---|---|---|---|
| **$r$ adott** | $r$ | $R = 2r$ | $m = 3r$ |
| **$R$ adott** | $r = \\frac{R}{2}$ | $R$ | $m = \\frac{3}{2} R = R + \\frac{R}{2}$ |
| **$m$ adott** | $r = \\frac{m}{3}$ | $R = \\frac{2}{3} m$ | $m$ |`,
  },
  {
    type: 'tip',
    title: 'Villámszabály szabályos háromszög magasságához',
    body: `Ha a szabályos háromszög magassága adott (pl. $m = 12\\text{ cm}$), **Pitagorasz-tétel nélkül** fejben azonnal megvan mindkét sugár: oszd el $3$-mal! Az $1$ egység a beírt kör sugara ($r = 4\\text{ cm}$), a $2$ egység a köré írt kör sugara ($R = 8\\text{ cm}$). Ha pedig a köré írt sugár $R = 9\\text{ cm}$, akkor $r = 4{,}5\\text{ cm}$ és $m = 9 + 4{,}5 = 13{,}5\\text{ cm}$!`,
  },

  // ── 6. Derékszögű háromszög nevezetes pontjai és az átfogóhoz tartozó súlyvonal ──
  { type: 'section', title: 'Derékszögű háromszög nevezetes pontjai és az átfogóhoz tartozó súlyvonal' },
  {
    type: 'text',
    body: `A **derékszögű háromszögben** ($\\sphericalangle C = 90^\\circ$, befogók $a = BC$, $b = AC$, átfogó $c = AB$) a négy nevezetes pont elhelyezkedése különösen letisztult — és a 8. osztályos felvételi egyik abszolút kedvence!`,
  },
  {
    type: 'figure',
    figure: <RightTriangleSpecialLinesFigure mode="circumcenter" medianLabel="sc = c/2" hypLabel="c" />,
    caption: 'Thalész-tétel: a derékszögű háromszög köré írt körének középpontja az átfogó Fc felezőpontja (K = Fc), így sc = R = c/2.',
  },
  {
    type: 'rule',
    title: 'A derékszögű háromszög négy kulcsszabálya',
    body: `1. **Köré írt kör középpontja ($K$) és az átfogóhoz tartozó súlyvonal ($s_c$):**
   A Thalész-tétel megfordítása szerint $K$ pontosan **az átfogó felezőpontja** ($K = F_c$). Emiatt:
   $$KA = KB = KC = R = \\frac{c}{2}, \\qquad \\text{tehát} \\qquad s_c = \\frac{c}{2}.$$
   *Szögszámítási aranybánya:* a $CK = s_c$ súlyvonal két **egyenlő szárú háromszögre** ($\\triangle ACK$ és $\\triangle BCK$) bontja a derékszögű háromszöget! Így $\\sphericalangle ACK = \\alpha$ és $\\sphericalangle BCK = \\beta$.

2. **Magasságpont ($M$):**
   Mivel $AC \\perp BC$, a két befogó maga is **magasságvonal** ($m_a = b$ és $m_b = a$). Mindhárom magasság a $C$ csúcsban találkozik, tehát:
   $$M = C \\quad (\\text{a derékszögű csúcs}).$$

3. **A súlypont ($S$) helye a $CK$ szakaszon:**
   Mivel $CK = s_c = \\frac{c}{2}$ és a súlypont $2 : 1$ arányban osztja $CK$-t ($CS : SK = 2 : 1$), az $M = C$, $S$ és $K = F_c$ pontok egy szakaszon sorakoznak:
   $$CS = \\frac{2}{3} \\cdot \\frac{c}{2} = \\frac{c}{3}, \\qquad SK = \\frac{1}{3} \\cdot \\frac{c}{2} = \\frac{c}{6}.$$

4. **Beírt kör sugara ($r$):**
   A beírt kör $O$ középpontja mindig belül van. A $C$ csúcsnál lévő érintőszakaszok $r$ hosszúak, a maradék részek $(a - r)$ és $(b - r)$, összegük pedig éppen a $c$ átfogó:
   $$(a - r) + (b - r) = c \\implies r = \\frac{a + b - c}{2}.$$`,
  },
  {
    type: 'figure',
    figure: <RightTriangleCentroidAndCircumcenterFigure hypLabel="c = AB" />,
    caption: 'Derékszögű háromszögben M = C, S és K = Fc egyetlen szakaszon fekszik: CK = c/2, CS = c/3 és SK = c/6!',
  },
  {
    type: 'figure',
    figure: <RightTriangleSpecialLinesFigure mode="orthocenter" />,
    caption: 'A két befogó merőleges egymásra, ezért maguk is magasságvonalak — így a magasságpont maga a C derékszögű csúcs (M = C).',
  },
  {
    type: 'figure',
    figure: <RightTriangleSpecialLinesFigure mode="incircle" legALabel="a" legBLabel="b" />,
    caption: 'A derékszögű háromszög beírt körének sugara az egyenlő érintőszakaszokból adódik: r = (a + b − c) / 2.',
  },

  // ── 7. Hegyesszögű, derékszögű és tompaszögű háromszög összehasonlítása ──
  { type: 'section', title: 'Hegyesszögű, derékszögű és tompaszögű háromszög összehasonlítása' },
  {
    type: 'text',
    body: `Gyakori felvételi kérdés, hogy a négy nevezetes pont ($K, O, M, S$) a háromszög **belsejében**, a **határvonalán** (csúcsban vagy oldalon), vagy a háromszögön **kívül** helyezkedik-e el. Ez kizárólag a háromszög szögeitől függ!`,
  },
  {
    type: 'figure',
    figure: <TriangleTypesCentersComparisonFigure />,
    caption: 'Összehasonlítás szögtípus szerint: O és S MINDIG belül van; K és M viszont derékszögűnél a határon, tompaszögűnél kívül!',
  },
  {
    type: 'text',
    body: `| Nevezetes pont | Hegyesszögű háromszög | Derékszögű háromszög | Tompaszögű háromszög |
|---|---|---|---|
| **Beírt kör kp. ($O$)** | **Belül** | **Belül** | **Belül** |
| **Súlypont ($S$)** | **Belül** | **Belül** | **Belül** |
| **Köré írt kör kp. ($K$)** | **Belül** | **Határvonalon** (átfogó felezőpontja) | **Kívül** (a leghosszabb oldal túloldalán) |
| **Magasságpont ($M$)** | **Belül** | **Határvonalon** (a derékszögű csúcs) | **Kívül** (a tompaszögű csúcs mögött) |`,
  },
  {
    type: 'text',
    body: `És végül az oldalak szerinti különleges háromszögek összefoglaló táblázata:

| Jellemző | Általános háromszög | Egyenlő szárú ($a = b$) | Szabályos ($a = b = c$) | Derékszögű ($\\gamma = 90^\\circ$) |
|---|---|---|---|---|
| **Szimmetriatengelyek száma** | $0$ | $1$ (az alaphoz) | $3$ (mindhárom oldalhoz) | $0$ (kivéve egyenlő szárú derékszögű: $1$) |
| **Egybeeső nevezetes vonalak** | Nincsenek | $m_c = s_c = f_\\gamma = f_c$ | Mindhárom csúcsból $m = s = f$ | Befogók = magasságok ($m_a = b$, $m_b = a$) |
| **Köré írt kör kp. ($K$)** | Oldalfelezők metszésp. | A szimmetriatengelyen | Közös középpont ($R = \\frac{2}{3}m$) | **Átfogó felezőpontja** ($R = \\frac{c}{2}$) |
| **Beírt kör kp. ($O$)** | Szögfelezők metszésp. | A szimmetriatengelyen | Közös középpont ($r = \\frac{1}{3}m$) | Belül ($r = \\frac{a + b - c}{2}$) |
| **Magasságpont ($M$)** | Hegyes: belül; Tompa: kívül | A szimmetriatengelyen | Közös középpont ($M = K = O = S$) | **Derékszögű csúcs ($M = C$)** |
| **Súlypont ($S$)** | Belül ($2 : 1$ arány) | A szimmetriatengelyen | Közös középpont ($R = 2r$) | Belül; $CS = \\frac{c}{3}$, $SK = \\frac{c}{6}$ |`,
  },

  // ── 8. Szög- és szakaszszámítás különleges háromszögek nevezetes vonalaival ──
  { type: 'section', title: 'Szög- és szakaszszámítás különleges háromszögek nevezetes vonalaival' },
  {
    type: 'text',
    body: `Az összetett felvételi feladatoknál a legfontosabb, hogy ne csak bemagold a tételeket, hanem **stratégiaként** tudd őket használni! Az alábbi négy lépés szinte minden feladatot megnyit:`,
  },
  {
    type: 'rule',
    title: 'Négylépéses felvételi megoldási módszer',
    body: `1. **Azonosítsd a háromszög típusát!** Keress rejtett egyenlő szárú vagy derékszögű háromszögeket (pl. két egyenlő sugár $KA = KB = KC$ vagy $OA = OB$ mindig egyenlő szárú háromszöget ad!).
2. **Írd be az egybeeső vonalak ajándék-adatait!**
   - Egyenlő szárú háromszögben a szimmetriatengely azonnal ad egy $90^\\circ$-os szöget, egy felezett alapot ($\\frac{c}{2}$) és egy felezett szárszöget ($\\frac{\\gamma}{2}$).
   - Derékszögű háromszögben a $CK = s_c$ súlyvonal azonnal adja az $ACK$ és $BCK$ egyenlő szárú háromszögeket ($\\sphericalangle ACK = \\alpha$, $\\sphericalangle BCK = \\beta$, és a szárszögük $\\sphericalangle AKC = 180^\\circ - 2\\alpha = 2\\beta$)!
3. **Használd az arányszámokat ($2 : 1 : 3$ és $\\frac{c}{2}, \\frac{c}{3}, \\frac{c}{6}$)!** Szabályos háromszögben egyetlen adat ($m$, $R$ vagy $r$) meghatározza a másik kettőt; derékszögűben az átfogóból azonnal megvan $R = s_c = \\frac{c}{2}$, $CS = \\frac{c}{3}$ és $SK = \\frac{c}{6}$.
4. **Ellenőrizd a végén a szögek összegét ($180^\\circ$) és a méretarányt!** (Pl. $r < R < c$, hegyesszög $< 90^\\circ$.)`,
  },
  {
    type: 'tip',
    title: 'Különleges bónusz: egyenlő szárú derékszögű háromszög (45°–45°–90°)',
    body: `Mi történik, ha egy háromszög **egyszerre egyenlő szárú ÉS derékszögű** ($a = b$, $\\gamma = 90^\\circ$, $\\alpha = \\beta = 45^\\circ$)?
- A $C$-ből az $AB$ átfogóra húzott $m_c$ magasság **egybeesik** az $s_c$ súlyvonallal és az $f_\\gamma$ szögfelezővel!
- Ezért ebben az egyetlen esetben az átfogóhoz tartozó **magasság is fele az átfogónak**:
$$m_c = s_c = R = \\frac{c}{2}!$$`,
  },

  // ── 9. Felvételi igaz-hamis állítások és tipikus csapdák ────
  { type: 'section', title: 'Felvételi igaz-hamis állítások és tipikus csapdák' },
  {
    type: 'mistake',
    title: 'A szárakhoz tartozó nevezetes vonalakat is egybeesőnek hiszi',
    wrong: `„Egy egyenlő szárú háromszögben minden csúcsból egybeesik a magasság, a súlyvonal és a szögfelező.”`,
    why: `Az általános egyenlő szárú háromszögnek csak **1** szimmetriatengelye van (az alap felezőmerőlegese). Az $A$ és $B$ alapcsúcsokból induló magasság, súlyvonal és szögfelező három különböző vonal!`,
    right: `Egyenlő szárú háromszögben **CSAK az alaphoz tartozó** (szárszögből induló) nevezetes vonalak esnek egybe; mindhárom csúcsból csak a **szabályos** háromszögben.`,
  },
  {
    type: 'mistake',
    title: 'Az egy egyenesen levést összekeveri az egybeeséssel',
    wrong: `„Egyenlő szárú háromszögben mind a négy nevezetes pont ($K, O, M, S$) egybeesik.”`,
    why: `Mind a négy pont rajta fekszik a szimmetriatengelyen, tehát **egy egyenesre esnek** (kollineárisak), de különböző pontok!`,
    right: `Egyenlő szárúban $K, O, M, S$ **egy egyenesen** vannak; **egyetlen pontban** csak a **szabályos** háromszögben esnek egybe ($K = O = M = S$).`,
  },
  {
    type: 'text',
    body: `Az alábbi **felvételi „Igaz vagy hamis?” csapdatáblázatot** érdemes vizsga előtt átfutni:

| Állítás | Igaz / Hamis? | Miért? |
|---|---|---|
| „Minden háromszögben a súlypont ($S$) és a beírt kör középpontja ($O$) a háromszög belsejében van.” | **IGAZ** | $O$ és $S$ szögtípustól függetlenül **mindig** belső pont. |
| „Minden háromszögben a magasságpont ($M$) a háromszög belsejében van.” | **HAMIS** | Derékszögűnél a derékszögű csúcs ($M = C$), tompaszögűnél **kívül** van. |
| „Derékszögű háromszögben a beírt kör középpontja az átfogó felezőpontja.” | **HAMIS** | Az átfogó felezőpontja a **köré írt kör** középpontja ($K = F_c$); $O$ belül van. |
| „Ha egy háromszög két magassága egybeesik két oldalával, akkor a háromszög derékszögű.” | **IGAZ** | Pontosan akkor esik egybe $m_a = b$ és $m_b = a$, ha $a \\perp b$, azaz $\\gamma = 90^\\circ$. |
| „Egyenlő szárú háromszögben a szárakhoz tartozó súlyvonalak egyenlő hosszúak.” | **IGAZ** | A tengelyes szimmetria miatt $s_a = s_b$ (és $m_a = m_b$, $f_\\alpha = f_\\beta$), bár nem esnek egybe. |
| „Szabályos háromszögben a köré írt kör sugara a magasság fele.” | **HAMIS** | $R = \\frac{2}{3} m$ (nem $\\frac{1}{2} m$!), és $r = \\frac{1}{3} m$, tehát $R = 2r$. |`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Négy nevezetes pont:** $K$ (köré írt kör kp.), $O$ (beírt kör kp.), $M$ (magasságpont), $S$ (súlypont). $O$ és $S$ mindig belül van; $K$ és $M$ hegyesszögűnél belül, derékszögűnél határon, tompaszögűnél kívül.`,
      `**Egyenlő szárú háromszög:** CSAK az alaphoz tartozó szimmetriatengely egybeeső ($m_c = s_c = f_\\gamma = f_c$); a $K, O, M, S$ pontok ezen az egyenesen sorakoznak, a szárakhoz tartozó vonalak párban egyenlők, de nem esnek egybe.`,
      `**Szabályos háromszög:** mindhárom csúcsból minden nevezetes vonal egybeesik, $K = O = M = S$, és a $2 : 1$ súlypont-osztás miatt $R = \\frac{2}{3}m$, $r = \\frac{1}{3}m$, azaz **$R = 2r$** és **$m = 3r$**.`,
      `**Derékszögű háromszög:** $K$ az **átfogó felezőpontja** ($s_c = R = \\frac{c}{2}$, két egyenlő szárú rész-háromszöggel), $M$ a **derékszögű csúcs** ($M = C$), $S$ a $CK$ szakaszon $CS = \\frac{c}{3}$ és $SK = \\frac{c}{6}$, a beírt kör sugara pedig $r = \\frac{a + b - c}{2}$.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik háromszögben esik egybe **mind a négy** nevezetes pont ($K = O = M = S$)?`,
        options: ['Egyenlő szárú háromszögben', 'Szabályos háromszögben', 'Derékszögű háromszögben'],
        correct: 1,
        feedback: `Egyenlő szárú háromszögben $K, O, M, S$ egy egyenesen vannak, de csak a **szabályos** (egyenlő oldalú) háromszögben esnek egybe egyetlen pontban.`,
      },
      {
        question: `Egy szabályos háromszög beírt körének sugara $r = 3{,}5\\text{ cm}$. Mekkora a magassága ($m$)?`,
        options: ['$7\\text{ cm}$', '$10{,}5\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: `Szabályos háromszögben $r = \\frac{1}{3}m$, ezért a magasság a beírt kör sugarának háromszorosa: $m = 3 \\cdot 3{,}5 = \\mathbf{10{,}5\\text{ cm}}$.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $18\\text{ cm}$. Mekkora az átfogóhoz tartozó $s_c$ súlyvonal hossza?`,
        options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 1,
        feedback: `Derékszögű háromszögben az átfogóhoz tartozó súlyvonal megegyezik a köré írt kör sugarával, vagyis az átfogó felével: $s_c = R = \\frac{18}{2} = \\mathbf{9\\text{ cm}}$.`,
      },
      {
        question: `Hol található a derékszögű háromszög **magasságpontja** ($M$)?`,
        options: ['Az átfogó felezőpontjában', 'A derékszögű csúcsban', 'A háromszög belsejében'],
        correct: 1,
        feedback: `A derékszögű háromszög két befogója merőleges egymásra, így maguk is magasságvonalak; metszéspontjuk a **derékszögű csúcs** ($M = C$).`,
      },
      {
        question: `Melyik két nevezetes pont van **MINDEN** háromszögben (még a tompaszögűben is) a háromszög **belsejében**?`,
        options: ['$K$ és $M$', '$O$ és $S$', '$K$ és $O$'],
        correct: 1,
        feedback: `A beírt kör középpontja ($O$) és a súlypont ($S$) **mindig** a háromszög belsejében van; $K$ és $M$ tompaszögű háromszögben kívülre kerül.`,
      },
      {
        question: `Egy derékszögű háromszög átfogója $c = 24\\text{ cm}$. Mekkora a távolság a háromszög $S$ súlypontja és a köré írt kör $K$ középpontja között?`,
        options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 0,
        feedback: `$CK = s_c = \\frac{24}{2} = 12\\text{ cm}$, és a súlypont $2 : 1$ arányban osztja $CK$-t, így $SK = \\frac{1}{3} CK = \\frac{24}{6} = \\mathbf{4\\text{ cm}}$.`,
      },
      {
        question: `Egy derékszögű háromszög oldalai $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$. Mekkora a beírt körének sugara ($r$)?`,
        options: ['$2\\text{ cm}$', '$3\\text{ cm}$', '$5\\text{ cm}$'],
        correct: 0,
        feedback: `A derékszögű háromszög beírt körének sugara: $r = \\frac{a + b - c}{2} = \\frac{6 + 8 - 10}{2} = \\frac{4}{2} = \\mathbf{2\\text{ cm}}$.`,
      },
      {
        question: `Igaz-e, hogy egy egyenlő szárú (de nem szabályos) háromszögben az alap egyik csúcsából induló magasság és súlyvonal egybeesik?`,
        options: ['Igaz', 'Hamis'],
        correct: 1,
        feedback: `**Hamis!** Egyenlő szárú háromszögben **csak az alaphoz tartozó** (a szárszögből induló) nevezetes vonalak esnek egybe; az alap csúcsaiból indulók külön vonalak.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a 14 lépésről lépésre megoldott egyenlő szárú, szabályos és derékszögű háromszöges felvételi mintapéldát!`,
  },
];
