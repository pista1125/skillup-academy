import type { LessonBlock } from '../../../types';
import {
  MedialTriangleFourPartsFigure,
  MidsegmentContrastAndProofFigure,
  MidsegmentConverseFigure,
  MidsegmentRightTriangleFigure,
  MidsegmentTheoremFigure,
  MidsegmentWithAltitudeAndMedianFigure,
  TrapezoidMidsegmentFigure,
  VarignonParallelogramFigure,
} from './figures';

/**
 * 9.5 Középvonal – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői karakterre pontosan hivatkozzák!
 */
export const kozepvonalTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A háromszög csúcsból induló nevezetes vonalai (magasság, szögfelező, súlyvonal) után nézzünk egy olyan szakaszt, amely **nem csúcsból indul**, hanem **két oldal felezőpontját** köti össze! Ez a **középvonal**. A 8. osztályos felvételin és a középiskolai geometriában is azért nagyon hasznos, mert azonnal **párhuzamosságot**, **feleakkora hosszt**, **egyenlő szögpárokat** és **négy egybevágó kis háromszöget** ad — sőt, a trapézok és az általános négyszögek világába is hidat épít.`,
  },

  // ── 1. A háromszög középvonalának fogalma ──────────────────
  { type: 'section', title: 'A háromszög középvonalának fogalma' },
  {
    type: 'definition',
    term: 'A háromszög középvonala',
    body: `A háromszög **középvonala** az a szakasz, amely a háromszög **két oldalának felezőpontját** köti össze. Mivel egy háromszögnek három oldala van, három különböző középvonala rajzolható be ($k_a, k_b, k_c$).`,
  },
  {
    type: 'text',
    body: `A jelölésnél mindig a **harmadik** (érintetlenül maradt) oldal betűjét írjuk alsó indexbe:
- ha $F_a$ a $BC$ ($a$) oldal, $F_b$ az $AC$ ($b$) oldal és $F_c$ az $AB$ ($c$) oldal felezőpontja, akkor:
  - $k_c = F_aF_b$ a $c$ ($AB$) oldalhoz tartozó középvonal;
  - $k_a = F_bF_c$ az $a$ ($BC$) oldalhoz tartozó középvonal;
  - $k_b = F_aF_c$ a $b$ ($AC$) oldalhoz tartozó középvonal.`,
  },
  {
    type: 'figure',
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="kc = FaFb"
        baseLabel="c = AB"
        title="A háromszög egyik középvonala (FaFb ∥ AB)"
      />
    ),
    caption: 'Az Fa a BC, az Fb az AC oldal felezőpontja. Az FaFb szakasz a c = AB oldalhoz tartozó középvonal — egyik végpontja sem csúcs!',
  },
  {
    type: 'tip',
    title: 'Hogyan ismerd fel villámgyorsan az ábrán?',
    body: `Ha egy feladat szövegében vagy ábráján **két különböző oldal felezőpontja** szerepel (pl. „$E$ felezi $AC$-t, $F$ felezi $BC$-t”, vagy egyenlőségjelölő vonások látszanak két oldalon is), azonnal gondolj a **középvonalra**! Még akkor is, ha a szó maga nem szerepel a szövegben.`,
  },

  // ── 2. A középvonal-tétel: párhuzamosság és felező hossz ───
  { type: 'section', title: 'A középvonal-tétel: párhuzamosság és felező hossz' },
  {
    type: 'rule',
    title: 'A háromszög középvonal-tétele',
    body: `A háromszög bármely középvonala:
1. **párhuzamos** a harmadik (érintetlenül maradt) oldallal:
$$F_aF_b \\parallel AB \\quad (k_c \\parallel c);$$
2. **hossza pontosan a fele** a vele párhuzamos harmadik oldal hosszának:
$$k_c = \\frac{c}{2}, \\qquad \\text{vagyis} \\qquad c = 2 \\cdot k_c.$$

Hasonlóan a másik két oldalra is: $k_a = \\frac{a}{2}$ ($k_a \\parallel a$), valamint $k_b = \\frac{b}{2}$ ($k_b \\parallel b$).`,
  },
  {
    type: 'text',
    body: `**Miért igaz ez minden háromszögben?** Ha az $F_bF_a$ középvonalat az $F_a$ ponton túlra megduplázzuk egy $D$ pontba (tehát $F_aD = F_bF_a$), akkor a $C F_a F_b$ és a $B F_a D$ háromszögek középpontos tükrözéssel ($180^\\circ$-os forgatással $F_a$ körül) egymásba mennek át. Emiatt $BD = CF_b = AF_b$ és $BD \\parallel AC$, így az $ABDF_b$ négyszög **paralelogramma**! Egy paralelogramma szemközti oldalai párhuzamosak és egyenlők, tehát $F_bD \\parallel AB$ és $2k_c = F_bD = AB = c$, amiből $k_c = \\frac{c}{2}$.`,
  },
  {
    type: 'figure',
    figure: <MidsegmentContrastAndProofFigure mode="proof" />,
    caption: 'A középvonal-tétel bizonyításának ötlete: az FbFa szakaszt Fa körül 180°-kal elforgatva megkapjuk az ABDFb paralelogrammát, amelyben FbD = AB = c.',
  },
  {
    type: 'text',
    body: `| Mit keresünk? | Adott | Képlet | Példa |
|---|---|---|---|
| **Középvonal hossza** | Harmadik oldal ($c$) | $k_c = \\frac{c}{2}$ | $c = 15\\text{ cm} \\implies k_c = 7{,}5\\text{ cm}$ |
| **Harmadik oldal hossza** | Középvonal ($k_c$) | $c = 2 \\cdot k_c$ | $k_c = 4{,}8\\text{ cm} \\implies c = 9{,}6\\text{ cm}$ |
| **Irány (szögkapcsolat)** | $F_a, F_b$ felezőpontok | $F_aF_b \\parallel AB$ | Egyállású és váltószögek egyenlők |`,
  },

  // ── 3. A középháromszög és a négy egybevágó kis háromszög ──
  { type: 'section', title: 'A középháromszög és a négy egybevágó kis háromszög' },
  {
    type: 'text',
    body: `Ha a háromszög mindhárom oldalfelező pontját ($F_a, F_b, F_c$) összekötjük, megkapjuk mind a **három középvonalat**, amelyek egy belső háromszöget — a **középháromszöget** (középvonal-háromszöget, $\\triangle F_aF_bF_c$) — zárják közre.`,
  },
  {
    type: 'figure',
    figure: (
      <MedialTriangleFourPartsFigure
        sideLabels={{ a: 'a', b: 'b', c: 'c' }}
        midLabels={{ ka: 'a/2', kb: 'b/2', kc: 'c/2' }}
        highlightParallelogram
      />
    ),
    caption: 'A három középvonal négy egybevágó kis háromszögre bontja az ABC háromszöget; bármely két szomszédos kis háromszög együtt paralelogrammát (pl. AFcFaFb) alkot.',
  },
  {
    type: 'rule',
    title: 'A középháromszög négy kulcstulajdonsága',
    body: `1. **Négy egybevágó kis háromszög:** A három középvonal az eredeti $ABC$ háromszöget **4 darab egymással egybevágó** kis háromszögre bontja (mindegyiknek az oldalai $\\frac{a}{2}$, $\\frac{b}{2}$ és $\\frac{c}{2}$, így oldal-oldal-oldal alapon egybevágók).
2. **Kerületi arány ($1 : 2$):** A középháromszög kerülete az eredeti háromszög kerületének pontosan a **fele**:
$$K_{\\text{közép}} = \\frac{a}{2} + \\frac{b}{2} + \\frac{c}{2} = \\frac{a + b + c}{2} = \\frac{K}{2}.$$
3. **Területi arány ($1 : 4$):** Mivel a $4$ kis háromszög egybevágó, egy-egy kis háromszög területe az eredeti háromszög területének pontosan a **negyede** ($\\frac{1}{4}$-e, azaz $25\\%$-a):
$$T_{\\text{kis}} = \\frac{1}{4} T_{ABC}.$$
   - Egy csúcsnál levágott kis háromszög ($\\triangle CF_bF_a$) = az eredeti **$\\frac{1}{4}$** része.
   - A megmaradó alul lévő trapéz ($ABF_aF_b$) = **$3$** kis háromszög = az eredeti **$\\frac{3}{4}$** része ($75\\%$).
4. **Belső paralelogrammák:** Két tetszőleges szomszédos kis háromszög (pl. $\\triangle AF_cF_b$ és $\\triangle F_cF_aF_b$) együtt egy **paralelogrammát** ($AF_cF_aF_b$) alkot, amely az eredeti háromszög **fele** ($\\frac{2}{4} = \\frac{1}{2}$, azaz $50\\%$).`,
  },
  {
    type: 'tip',
    title: 'Gyors kerületszámítás az egyes oldalak ismerete nélkül is',
    body: `Ha egy feladatban csak az eredeti háromszög **kerülete** adott (pl. $K = 34\\text{ cm}$), az oldalak külön-külön ismerete nélkül is azonnal tudod a középháromszög kerületét: $K_{\\text{közép}} = \\frac{34}{2} = 17\\text{ cm}$! Fordítva is: ha a középháromszög kerülete $13\\text{ cm}$, az eredeti kerület $2 \\cdot 13 = 26\\text{ cm}$. Sőt, ha a középháromszög középvonalait is behúzod, annak kerülete $\\frac{K}{4}$ lesz!`,
  },

  // ── 4. Szögszámítás középvonallal ──────────────────────────
  { type: 'section', title: 'Szögszámítás középvonallal' },
  {
    type: 'text',
    body: `A középvonal-tétel első fele — **a párhuzamosság ($F_aF_b \\parallel AB$)** — a felvételi szögszámítások egyik leghasznosabb eszköze! Két párhuzamos egyenest ($F_aF_b$ és $AB$) az $AC$ vagy a $BC$ oldalegyenessel elmetszve ugyanis rögtön **egyállású szögek**, **váltószögek** és **társszögek** jelennek meg.`,
  },
  {
    type: 'figure',
    figure: (
      <MidsegmentTheoremFigure
        midsegmentLabel="FaFb"
        baseLabel="AB"
        angleAtA="α"
        angleAtFb="α"
        angleAtB="β"
        angleAtFa="β"
        title="Egyállású szögek a középvonalnál (FaFb ∥ AB)"
        footer="Mivel FaFb ∥ AB, az egyállású szögek egyenlők: ∢CFbFa = α és ∢CFaFb = β."
      />
    ),
    caption: 'A csúcsnál levágott CFbFa kis háromszög szögei pontosan megegyeznek az eredeti ABC háromszög megfelelő szögeivel.',
  },
  {
    type: 'rule',
    title: 'Szögkapcsolatok a középvonalnál',
    body: `Ha $F_a \\in BC$ és $F_b \\in AC$ felezőpontok, akkor $F_aF_b \\parallel AB$ miatt:
1. **Egyállású szögek (egyenlők):**
$$\\sphericalangle CF_bF_a = \\sphericalangle CAB = \\alpha, \\qquad \\sphericalangle CF_aF_b = \\sphericalangle CBA = \\beta.$$
2. **Társszögek / mellékszögek (összegük $180^\\circ$):**
$$\\sphericalangle AF_bF_a = 180^\\circ - \\alpha, \\qquad \\sphericalangle BF_aF_b = 180^\\circ - \\beta.$$
3. **Középháromszög szögei (váltószögekkel):** A belső $\\triangle F_aF_bF_c$ középháromszög szögei is pontosan $\\alpha$, $\\beta$ és $\\gamma$, csak „fejjel lefelé” fordulva:
$$\\sphericalangle F_bF_aF_c = \\alpha, \\qquad \\sphericalangle F_aF_bF_c = \\beta, \\qquad \\sphericalangle F_aF_cF_b = \\gamma.$$`,
  },
  {
    type: 'figure',
    figure: (
      <MidsegmentRightTriangleFigure
        legA="a"
        legB="b"
        midLabel="a/2"
        title="Derékszögű háromszög középvonala (FbFc ∥ BC)"
        footer="Mivel BC ⊥ AC és FbFc ∥ BC, az Fb pontnál is 90°-os szög keletkezik!"
      />
    ),
    caption: 'Derékszögű háromszögben a befogóval párhuzamos középvonal merőleges a másik befogóra (magyar negyedkörív + pont jelöléssel).',
  },
  {
    type: 'tip',
    title: 'Derékszögű háromszögben a középvonal merőleges!',
    body: `Ha egy derékszögű háromszögben ($\\sphericalangle C = 90^\\circ$) behúzod a $BC$ befogóval párhuzamos $F_bF_c$ középvonalat, akkor $BC \\perp AC$ és $F_bF_c \\parallel BC$ miatt automatikusan **$F_bF_c \\perp AC$** is igaz! Vagyis az $F_b$ felezőpontnál **derékszög** keletkezik, így az $AF_bF_c$ kis háromszög is derékszögű.`,
  },

  // ── 5. A középvonal-tétel megfordítása ─────────────────────
  { type: 'section', title: 'A középvonal-tétel megfordítása' },
  {
    type: 'text',
    body: `Sok felvételi és bizonyításos feladatban **csak az egyik** oldal felezőpontja adott, a másikról nem mondják ki, hogy felezőpont — helyette viszont megadják a **párhuzamosságot**! Ilyenkor a középvonal-tétel **megfordítása** adja meg a kulcsot.`,
  },
  {
    type: 'rule',
    title: 'A középvonal-tétel megfordítása',
    body: `Ha egy háromszög **egyik oldalának felezőpontján** át **párhuzamost** húzunk a háromszög egy másik oldalával, akkor ez az egyenes a harmadik oldalt **pontosan a felezőpontjában metszi** (vagyis a háromszögbe eső szakasza maga a középvonal!).

Jelöléssel: ha $F_b$ az $AC$ oldal felezőpontja, és az $F_b$-n át $AB$-vel párhuzamosan húzott $e$ egyenes a $BC$ oldalt a $P$ pontban metszi, akkor:
$$BP = PC \\quad (\\text{azaz } P = F_a), \\qquad \\text{és} \\qquad F_bP = \\frac{AB}{2}.$$`,
  },
  {
    type: 'figure',
    figure: <MidsegmentConverseFigure />,
    caption: 'Csak Fb felezőpontsága és az e ∥ AB párhuzamosság adott — ebből már biztosan következik, hogy e a BC oldalt is felezi (Fa)!',
  },
  {
    type: 'mistake',
    title: 'A megfordítás feltételeinek hiányos ellenőrzése',
    wrong: `„Ha egy szakasz párhuzamos az $AB$ oldallal, akkor az biztosan középvonal, és felezi mindkét másik oldalt.”`,
    why: `Egy $AB$-vel párhuzamos egyenes bárhol metszheti az $AC$ és $BC$ oldalakat (pl. harmadolhatja vagy negyedelheti is őket). A puszta párhuzamosság önmagában **nem** elég!`,
    right: `A megfordításhoz **két feltétel egyszerre** kell: (1) az egyenes áthalad az egyik oldal **felezőpontján**, ÉS (2) **párhuzamos** a háromszög egy másik oldalával.`,
  },

  // ── 6. A trapéz középvonala ────────────────────────────────
  { type: 'section', title: 'A trapéz középvonala' },
  {
    type: 'definition',
    term: 'A trapéz középvonala',
    body: `A **trapéz középvonala** az a szakasz, amely a trapéz **két szárának felezőpontját** köti össze ($E \\in AD$, $F \\in BC$).`,
  },
  {
    type: 'figure',
    figure: (
      <TrapezoidMidsegmentFigure
        mode="general"
        topLabel="c (felső alap)"
        bottomLabel="a (alsó alap)"
        midLabel="k = (a + c)/2"
      />
    ),
    caption: 'A trapéz középvonala párhuzamos a két alappal, hossza pedig a két alap számtani közepe (átlaga).',
  },
  {
    type: 'rule',
    title: 'A trapéz középvonal-tétele',
    body: `Bármely trapéz (általános, húrtrapéz és derékszögű trapéz) középvonala:
1. **párhuzamos** a két alappal: $EF \\parallel AB \\parallel CD$ ($k \\parallel a \\parallel c$);
2. **hossza a két alap számtani közepe (átlaga):**
$$k = \\frac{a + c}{2}, \\qquad \\text{amiből} \\qquad a + c = 2k, \\quad a = 2k - c, \\quad c = 2k - a.$$`,
  },
  {
    type: 'text',
    body: `**Miért éppen $\\frac{a + c}{2}$?** Ha behúzzuk a trapéz $AC$ átlóját, az két háromszögre ($\\triangle ABC$ és $\\triangle ACD$) bontja a trapézt! Az $EF$ középvonal párhuzamos az alapokkal, így a középvonal-tétel megfordítása miatt az $AC$ átlót is felezi ($M$-ben). Így:
- az $ACD$ háromszögben $EM$ középvonal, tehát $EM = \\frac{c}{2}$;
- az $ABC$ háromszögben $MF$ középvonal, tehát $MF = \\frac{a}{2}$.
A kettőt összeadva: $EF = EM + MF = \\frac{c}{2} + \\frac{a}{2} = \\frac{a + c}{2}$!`,
  },
  {
    type: 'figure',
    figure: (
      <TrapezoidMidsegmentFigure
        mode="general"
        topLabel="c"
        bottomLabel="a"
        showDiagonal
        title="Bizonyítás az AC átlóval: k = c/2 + a/2"
        footer="Az AC átló két háromszögre bontja a trapézt, mindkettőben megjelenik egy-egy középvonal!"
      />
    ),
    caption: 'Az AC átlóval a trapéz középvonala két háromszög-középvonal összegére esik szét: c/2 + a/2 = (a + c)/2.',
  },
  {
    type: 'figure',
    figure: (
      <TrapezoidMidsegmentFigure
        mode="right"
        topLabel="c"
        bottomLabel="a"
        midLabel="k = (a + c)/2"
        title="Derékszögű trapéz középvonala"
        footer="A merőleges száron (AD) a középvonal is derékszöget zár be (EF ⊥ AD)."
      />
    ),
    caption: 'Derékszögű trapézban a középvonal merőleges a derékszögű szárra, és felezi azt; húrtrapézban pedig a szimmetriatengely merőlegesen felezi a középvonalat.',
  },
  {
    type: 'tip',
    title: 'A háromszög a trapéz „nulla felső alapú” esete!',
    body: `Figyeld meg a gyönyörű kapcsolatot: ha egy trapéz $c$ felső alapját $0$-ra zsugorítod, háromszöget kapsz, és a trapéz középvonalának képlete pontosan a háromszög középvonalának képletébe megy át:
$$k = \\frac{a + 0}{2} = \\frac{a}{2}!$$`,
  },

  // ── 7. Középvonal és négyszögek oldalfelező pontjai (Varignon-tétel) ──
  { type: 'section', title: 'Középvonal és négyszögek oldalfelező pontjai (Varignon-tétel)' },
  {
    type: 'text',
    body: `Mi történik, ha egy **teljesen tetszőleges** (akár teljesen szabálytalan) $ABCD$ négyszög mind a négy oldalának megkeressük a felezőpontját ($E, F, G, H$), és sorban összekötjük őket? A válasz elsőre meglepő, de a háromszög középvonal-tételével **két sorban** igazolható!`,
  },
  {
    type: 'figure',
    figure: <VarignonParallelogramFigure />,
    caption: 'Varignon-tétel: bármely ABCD négyszög oldalfelező pontjai (E, F, G, H) mindig paralelogrammát alkotnak!',
  },
  {
    type: 'rule',
    title: 'Varignon-tétel (oldalfelező pontok négyszöge)',
    body: `Bármely $ABCD$ négyszög oldalfelező pontjait ($E, F, G, H$) sorban összekötve **mindig paralelogrammát** kapunk!

**Miért?** Húzzuk be az $AC = e$ és a $BD = f$ átlókat:
- az $ABC$ háromszögben $EF$ középvonal, ezért $EF \\parallel AC$ és $EF = \\frac{e}{2}$;
- az $ADC$ háromszögben $HG$ középvonal, ezért $HG \\parallel AC$ és $HG = \\frac{e}{2}$;
- tehát $EF \\parallel HG$ és $EF = HG = \\frac{e}{2}$, hasonlóan $FG \\parallel EH$ és $FG = EH = \\frac{f}{2}$!

**Gyors kerületszabály:** Az $EFGH$ paralelogramma kerülete pontosan a két átló összegével egyenlő:
$$K_{EFGH} = 2 \\cdot \\frac{e}{2} + 2 \\cdot \\frac{f}{2} = e + f = AC + BD.$$`,
  },
  {
    type: 'text',
    body: `Ha az eredeti négyszög átlóinak különleges tulajdonsága van, az $EFGH$ paralelogramma is különleges lesz:

| Eredeti négyszög átlói | Példa négyszögre | Milyen az $EFGH$ oldalfelező-négyszög? |
|---|---|---|
| Általános ($e \\neq f$, nem $\\perp$) | Általános négyszög, paralelogramma | **Paralelogramma** |
| Egyenlő átlók ($e = f$) | Téglalap, húrtrapéz | **Rombusz** (mert $\\frac{e}{2} = \\frac{f}{2}$) |
| Merőleges átlók ($e \\perp f$) | Rombusz, deltoid | **Téglalap** (mert $EF \\perp FG$) |
| Egyenlő ÉS merőleges átlók ($e = f$, $e \\perp f$) | Négyzet | **Négyzet** |`,
  },

  // ── 8. Középvonal, magasságvonal és súlyvonal összekapcsolása ──
  { type: 'section', title: 'Középvonal, magasságvonal és súlyvonal összekapcsolása' },
  {
    type: 'text',
    body: `A nevezetes vonalak együtt igazán erősek! Ha egy háromszögben a $c = AB$ oldalhoz tartozó $k_c = F_aF_b$ középvonal mellett behúzzuk a $C$ csúcsból induló $m_c$ **magasságvonalat** vagy $s_c$ **súlyvonalat**, a középvonal-tétel megfordítása miatt mindkettőt **pontosan felezi** a középvonal.`,
  },
  {
    type: 'figure',
    figure: <MidsegmentWithAltitudeAndMedianFigure />,
    caption: 'Az FaFb középvonal merőlegesen felezi az mc magasságvonalat (CP = PT = mc/2), és felezi az sc súlyvonalat is (CQ = QFc = sc/2).',
  },
  {
    type: 'rule',
    title: 'Középvonal a magasságvonallal és a súlyvonallal',
    body: `1. **Magasságvonal felezése:** Mivel $F_aF_b \\parallel AB$ és $CT \\perp AB$, a középvonal **merőleges** a magasságvonalra ($F_aF_b \\perp CT$), és a $\\triangle ACT$ háromszögben alkalmazott megfordítás miatt pontosan **felezi** azt:
$$CP = PT = \\frac{m_c}{2}.$$
   Ezért a $C$ csúcs és az $AB$ alap távolságának pontosan a felénél fut a középvonal!
2. **Súlyvonal felezése:** A $\\triangle ACF_c$ háromszögben $F_b$ az $AC$ felezőpontja és $F_bQ \\parallel AF_c$, így a középvonal a $CF_c = s_c$ súlyvonalat is pontosan **felezi**:
$$CQ = QF_c = \\frac{s_c}{2}.$$
3. **Közös súlypont:** Mivel az eredeti háromszög és a középháromszög közötti súlyvonalak ugyanazon az egyenesen futnak és arányosan osztódnak, a **középháromszög súlypontja egybeesik az eredeti háromszög súlypontjával** ($S_{\\text{közép}} = S$)!`,
  },
  {
    type: 'tip',
    title: 'Súlypont és középvonal egy szakaszon!',
    body: `Ha az $s_c = CF_c$ súlyvonal hossza pl. $12\\text{ cm}$, akkor az $F_aF_b$ középvonal a **$6\\text{ cm}$-es** felezőpontban ($Q$) metszi, míg az $S$ súlypont a $C$-től **$8\\text{ cm}$-re** ($\\frac{2}{3} s_c$) van! Így a $Q$ és $S$ pontok távolsága pontosan $\\frac{2}{3} s_c - \\frac{1}{2} s_c = \\frac{1}{6} s_c = 2\\text{ cm}$.`,
  },

  // ── 9. Tipikus középvonal-csapdák és gyors ellenőrzés ──────
  { type: 'section', title: 'Tipikus középvonal-csapdák és gyors ellenőrzés' },
  {
    type: 'mistake',
    title: 'A középvonal és a súlyvonal összekeverése',
    wrong: `„A középvonal a csúcstól a szemközti oldal felezőpontjáig tart.”`,
    why: `A csúcsot a szemközti oldal felezőpontjával összekötő szakasz a **súlyvonal**! A középvonal egyik végpontja sem csúcs: **két oldal felezőpontja** között húzódik.`,
    right: `Mindig figyeld a végpontokat: **csúcs – felezőpont** = súlyvonal; **felezőpont – felezőpont** = középvonal!`,
  },
  {
    type: 'figure',
    figure: <MidsegmentContrastAndProofFigure mode="contrast" />,
    caption: 'Két gyakran összekevert szakasz: a középvonal oldalfelezőktől oldalfelezőkig tart, a súlyvonal csúcstól oldalfelezőig.',
  },
  {
    type: 'mistake',
    title: 'Trapéz középvonalánál kivonás az átlag helyett',
    wrong: `„Egy trapéz alapjai $a = 14\\text{ cm}$ és $c = 6\\text{ cm}$, akkor a középvonala $\\frac{14 - 6}{2} = 4\\text{ cm}$.”`,
    why: `A trapéz középvonala a két alap között, azokkal párhuzamosan helyezkedik el, ezért **hosszabb a rövidebb alapnál és rövidebb a hosszabbnál**! A $4\\text{ cm}$ még a $6\\text{ cm}$-es felső alapnál is rövidebb lenne — azonnal látszik, hogy nem lehet jó.`,
    right: `A trapéz középvonala a két alap **számtani közepe (átlaga)**, tehát **összeadni** kell: $k = \\frac{14 + 6}{2} = 10\\text{ cm}$ (valóban $6 < 10 < 14$).`,
  },
  {
    type: 'text',
    body: `Összehasonlító ellenőrző táblázat a **középvonal** és a **súlyvonal** megkülönböztetéséhez:

| Tulajdonság | Középvonal ($k_c$) | Súlyvonal ($s_c$) |
|---|---|---|
| **Végpontjai** | Két oldal felezőpontja ($F_a$ és $F_b$) | Csúcs és szemközti oldal felezőpontja ($C$ és $F_c$) |
| **Helyzete a $c$ oldalhoz képest** | Párhuzamos a $c$ oldallal ($k_c \\parallel c$) | Metszi a $c$ oldalt annak $F_c$ felezőpontjában |
| **Hossz- vagy osztási szabály** | $k_c = \\frac{c}{2}$ | A súlypont $2 : 1$ arányban osztja ($CS : SF_c = 2 : 1$) |
| **Mindhárom behúzása után** | $4$ egybevágó kis háromszög (mind $\\frac{1}{4}$ rész) | $6$ egyenlő területű kis háromszög (mind $\\frac{1}{6}$ rész) |`,
  },
  {
    type: 'tip',
    title: 'Háromlépéses gyors ellenőrzés felvételin',
    body: `Mielőtt beírod a végeredményt, futtasd le fejben ezt a 3 gyors próbát:
1. **Méretpróba:** A háromszög középvonala mindig **kisebb** a harmadik oldalnál (pontosan fele); a trapéz középvonala mindig a **két alap közé** esik ($c < k < a$).
2. **Kerület vs. területarány:** A középháromszög **kerülete** feleződik ($\\frac{1}{2}$), a **területe** viszont **negyedelődik** ($\\frac{1}{4}$)!
3. **Szögek:** Ha $k \\parallel c$, az egyállású szögek egyenlők, a szár belső oldalán lévő társszögek összege $180^\\circ$.`,
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Definíció:** a háromszög középvonala két oldal felezőpontját összekötő szakasz ($k_a, k_b, k_c$).`,
      `**Középvonal-tétel és megfordítása:** $k_c \\parallel c$ és $k_c = \\frac{c}{2}$; megfordítva: egy oldal felezőpontján át a másikkal párhuzamosan húzott egyenes felezi a harmadik oldalt.`,
      `**Középháromszög:** a $3$ középvonal $4$ egybevágó kis háromszögre bont (mind $\\frac{1}{4}$ rész); $K_{\\text{közép}} = \\frac{K}{2}$, két szomszédos kis háromszög paralelogramma ($\\frac{1}{2}$ rész).`,
      `**Szögek és derékszög:** a párhuzamosság miatt egyállású szögek egyenlők; derékszögű háromszögben a befogóval párhuzamos középvonal merőleges a másik befogóra.`,
      `**Trapéz és négyszögek:** trapéz középvonala $k = \\frac{a + c}{2}$ ($k \\parallel a \\parallel c$); bármely négyszög oldalfelező pontjai paralelogrammát alkotnak (Varignon-tétel, $K_{EFGH} = e + f$).`,
      `**Kapcsolat más vonalakkal:** a középvonal merőlegesen felezi a hozzá tartozó magasságot ($\\frac{m_c}{2}$) és felezi a súlyvonalat ($\\frac{s_c}{2}$) is.`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszög oldalai $7\\text{ cm}$, $9\\text{ cm}$ és $12\\text{ cm}$. Mekkora a leghosszabb oldalhoz tartozó középvonal hossza?`,
        options: ['$3{,}5\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$'],
        correct: 2,
        feedback: `A leghosszabb oldal $12\\text{ cm}$, a vele párhuzamos középvonal ennek a fele: $\\frac{12}{2} = \\mathbf{6\\text{ cm}}$.`,
      },
      {
        question: `Egy háromszög három középvonala által bezárt középháromszög kerülete $14\\text{ cm}$. Mennyi az eredeti háromszög kerülete?`,
        options: ['$7\\text{ cm}$', '$28\\text{ cm}$', '$56\\text{ cm}$'],
        correct: 1,
        feedback: `A középháromszög kerülete az eredeti fele, ezért az eredeti kerület a kétszerese: $2 \\cdot 14 = \\mathbf{28\\text{ cm}}$.`,
      },
      {
        question: `Hányad része az egyik középvonal által levágott csúcs melletti kis háromszög területe az eredeti háromszög területének?`,
        options: ['$\\frac{1}{2}$-e', '$\\frac{1}{3}$-a', '$\\frac{1}{4}$-e'],
        correct: 2,
        feedback: `A három középvonal $4$ egybevágó kis háromszögre osztja az eredetit, így mindegyik (a csúcsoknál lévő három is és a középső is) pontosan az eredeti $\\mathbf{\\frac{1}{4}}$ része.`,
      },
      {
        question: `Az $ABC$ háromszögben $\\sphericalangle A = 52^\\circ$ és $\\sphericalangle B = 68^\\circ$. Az $F_aF_b$ középvonal párhuzamos az $AB$ oldallal ($F_a \\in BC$, $F_b \\in AC$). Mekkora a $\\sphericalangle CF_bF_a$ szög?`,
        options: ['$52^\\circ$', '$60^\\circ$', '$68^\\circ$'],
        correct: 0,
        feedback: `Mivel $F_aF_b \\parallel AB$, az $\\sphericalangle CF_bF_a$ és a $\\sphericalangle CAB$ egyállású szögek, ezért $\\sphericalangle CF_bF_a = \\mathbf{52^\\circ}$.`,
      },
      {
        question: `Az $ABC$ háromszögben az $AC$ oldal felezőpontján ($F_b$) át párhuzamost húzunk az $AB$ oldallal, amely a $BC$ oldalt a $P$ pontban metszi. Ha $BC = 15\\text{ cm}$, mekkora a $BP$ szakasz?`,
        options: ['$5\\text{ cm}$', '$7{,}5\\text{ cm}$', '$10\\text{ cm}$'],
        correct: 1,
        feedback: `A középvonal-tétel megfordítása miatt a párhuzamos egyenes felezi a $BC$ oldalt, így $BP = \\frac{15}{2} = \\mathbf{7{,}5\\text{ cm}}$.`,
      },
      {
        question: `Egy trapéz két alapja $a = 16\\text{ cm}$ és $c = 10\\text{ cm}$. Mekkora a trapéz középvonala?`,
        options: ['$3\\text{ cm}$', '$13\\text{ cm}$', '$26\\text{ cm}$'],
        correct: 1,
        feedback: `A trapéz középvonala a két alap számtani közepe: $k = \\frac{16 + 10}{2} = \\frac{26}{2} = \\mathbf{13\\text{ cm}}$.`,
      },
      {
        question: `Egy tetszőleges $ABCD$ négyszög átlói $AC = 11\\text{ cm}$ és $BD = 9\\text{ cm}$. Mekkora a négyszög oldalfelező pontjai által alkotott paralelogramma kerülete?`,
        options: ['$10\\text{ cm}$', '$20\\text{ cm}$', '$40\\text{ cm}$'],
        correct: 1,
        feedback: `A Varignon-tétel szerint a paralelogramma két-két oldala $\\frac{11}{2}$ és $\\frac{9}{2}$, így a kerülete pontosan az átlók összege: $11 + 9 = \\mathbf{20\\text{ cm}}$.`,
      },
      {
        question: `Egy háromszög $c$ oldalához tartozó magassága $m_c = 14\\text{ cm}$. Mekkora távolságra van a $C$ csúcstól a $c$ oldallal párhuzamos középvonal?`,
        options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: `A középvonal merőlegesen felezi a $c$ oldalhoz tartozó magasságot, így a $C$-től mért távolsága $\\frac{14}{2} = \\mathbf{7\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a 14 lépésről lépésre megoldott középvonalas, trapézos és Varignon-tételes felvételi mintapéldát!`,
  },
];
