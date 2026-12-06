import type { ExamType, LessonBlock } from '../../../types';
import {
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

export const szogfelezoExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a szögfelezővel kapcsolatos feladatok leginkább **szögszámítások** formájában jönnek elő: egy szöget vagy annak mellékszögét felezzük meg, egy háromszög egyik csúcsából húzunk szögfelezőt, vagy párhuzamos egyenessel együtt keresünk egyenlő szárú háromszöget. Emellett fontos a körzővel-vonalzóval történő szerkesztés és a száraktól mért egyenlő merőleges távolság ismerete is.`,
    typicalTasks: [
      'Számítsd ki a félszöget vagy a teljes szöget a szögfelező alapján!',
      'Számítsd ki két mellékszög egyik szárával vagy a két szögfelezővel bezárt szöget!',
      'Határozd meg a háromszög szögfelezője által létrehozott rész-háromszögek szögeit!',
      'Használd a párhuzamos + szögfelező szabályt egyenlő szárú háromszög felismerésére!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a szögfelező **ponthalmaz-tulajdonsága** (egyenlő merőleges távolság a száraktól), a **beírt kör $O$ középpontja** (mindig a háromszög belsejében van, minden oldaltól $r$ távolságra), az **érintőszakaszok egyenlősége** ($x, y, z$), valamint az összetett **szögfelezős szögszámítások** ($\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$, egyenletek két vagy három belső szögfelezővel) a leggyakoribbak.`,
    typicalTasks: [
      'Használd a szögfelező ponthalmaz-tulajdonságát a száraktól mért távolság kiszámításához!',
      'Számítsd ki a két belső szögfelező metszéspontjánál lévő ∠AOB szöget, vagy fordítva: ∠AOB-ből a γ szöget!',
      'Határozd meg a beírt kör érintési pontjai által levágott érintőszakaszok hosszát az oldalakból!',
      'Alkalmazd, hogy a beírt kör sugara merőleges az érintett oldalra!',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 2 hatodik + 2 nyolcadik ───────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Szögfelező és mellékszög egyszerre',
    difficulty: 1,
    basedOn: 'A szögfelező fogalma és tulajdonsága',
    levels: HATODIK,
    problem: `Az $\\sphericalangle AOB$ szög nagysága $136^\\circ$, és az $f$ félegyenes a szögfelezője.
a) Mekkora szöget zár be az $f$ szögfelező az $OA$ szárral?
b) Ha meghosszabbítjuk az $OA$ szárat az $O$ ponton túl egy egyenessé, mekkora az $\\sphericalangle AOB$ mellékszögének a fele?`,
    figure: (
      <AngleBisectorDefinitionFigure
        topLabel="?"
        bottomLabel="?"
        title="Adott: ∠AOB = 136°, f szögfelező"
        footer="Mekkora az egyik félszög?"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az $f$ félegyenes felezi a $136^\\circ$-os $\\sphericalangle AOB$ szöget:
$$\\sphericalangle AOf = \\frac{136^\\circ}{2} = \\mathbf{68^\\circ}.$$`,
      },
      {
        text: `**b)** Az $\\sphericalangle AOB$ mellékszöge $180^\\circ - 136^\\circ = 44^\\circ$. Ennek a fele:
$$\\frac{44^\\circ}{2} = \\mathbf{22^\\circ}.$$
*(Ellenőrzés: a két félszög összege $68^\\circ + 22^\\circ = 90^\\circ$!)*`,
      },
    ],
    answer: `a) $\\mathbf{68^\\circ}$; b) $\\mathbf{22^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Két metsző egyenes és merőleges távolság a száraktól',
    difficulty: 1,
    basedOn: 'A szögfelező mint ponthalmaz (távolság a száraktól)',
    levels: HATODIK,
    problem: `Az $e$ és $g$ egyenesek az $O$ pontban metszik egymást, és hegyesszögük $56^\\circ$. A hegyesszög szögfelezője az $f_1$, a tompaszögé az $f_2$ egyenes. Az $f_1$ szögfelezőn fekvő $P$ pont merőleges távolsága az $e$ egyenestől $2{,}8\\text{ cm}$.
a) Milyen messze van a $P$ pont a $g$ egyenestől?
b) Mekkora szöget zár be egymással az $f_1$ és az $f_2$ szögfelező?`,
    figure: <IntersectingLinesBisectorsFigure />,
    steps: [
      {
        text: `**a)** Mivel $P$ rajta van az $e$ és $g$ egyenesek által bezárt szög szögfelezőjén, mindkét egyenestől azonos merőleges távolságra van, tehát a $g$ egyenestől is **$2{,}8\\text{ cm}$-re** van.`,
      },
      {
        text: `**b)** A hegyesszög ($56^\\circ$) és a tompaszög ($124^\\circ$) mellékszögek, összegük $180^\\circ$. A szögfelezőik közötti szög:
$$\\frac{56^\\circ}{2} + \\frac{124^\\circ}{2} = 28^\\circ + 62^\\circ = \\mathbf{90^\\circ}.$$`,
      },
    ],
    answer: `a) **$2{,}8\\text{ cm}$-re**; b) **$90^\\circ$** ($f_1 \\perp f_2$).`,
  },
  {
    type: 'example',
    title: 'Egyenlő távolság a szög száraitól',
    difficulty: 1,
    basedOn: 'A szögfelező mint ponthalmaz (távolság a száraktól)',
    levels: NYOLCADIK,
    problem: `Az $\\sphericalangle AOB$ szög szögfelezőjén fekszik egy $P$ pont. A $P$ pontból merőlegest állítunk az $OA$ szárra ($T_1$ talppont) és az $OB$ szárra ($T_2$ talppont). Tudjuk, hogy $PT_1 = 4{,}6\\text{ cm}$ és $\\sphericalangle AOP = 28^\\circ$.
a) Milyen messze van a $P$ pont az $OB$ szártól?
b) Mekkora az $\\sphericalangle T_1PT_2$ szög?`,
    figure: (
      <AngleBisectorLocusFigure
        d1Label="4,6 cm"
        d2Label="?"
        title="P az AOB szög szögfelezőjén"
        footer="Adott: PT₁ = 4,6 cm és ∠AOP = 28°. Keresett: PT₂ és ∠T₁PT₂."
      />
    ),
    steps: [
      {
        text: `**a)** A szögfelező mint ponthalmaz minden pontja egyenlő távolságra van a két szártól, ezért:
$$PT_2 = PT_1 = \\mathbf{4{,}6\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel az $OP$ szögfelező felezi a szöget, $\\sphericalangle AOB = 2 \\cdot 28^\\circ = 56^\\circ$.
Az $OT_1PT_2$ négyszögben két szög derékszög ($90^\\circ$ a $T_1$ és $T_2$ pontoknál), így a negyedik szög:
$$\\sphericalangle T_1PT_2 = 360^\\circ - 90^\\circ - 90^\\circ - 56^\\circ = 180^\\circ - 56^\\circ = \\mathbf{124^\\circ}.$$`,
      },
    ],
    answer: `a) $PT_2 = \\mathbf{4{,}6\\text{ cm}}$; b) $\\sphericalangle T_1PT_2 = \\mathbf{124^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Háromszög kerülete a beírt kör érintőszakaszaiból',
    difficulty: 1,
    basedOn: 'A beírt kör érintési pontjai és érintőszakaszok egyenlősége',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög beírt köre a $BC$, $AC$ és $AB$ oldalakat rendre a $T_a$, $T_b$ és $T_c$ pontokban érinti. Tudjuk, hogy $AT_c = 4\\text{ cm}$, $BT_a = 6\\text{ cm}$ és $CT_b = 5\\text{ cm}$.
a) Mekkora a háromszög három oldala ($a, b, c$)?
b) Mekkora az $ABC$ háromszög kerülete?`,
    figure: (
      <IncircleTangentSegmentsFigure
        xLabel="4 cm"
        yLabel="6 cm"
        zLabel="5 cm"
        title="Érintőszakaszok: x = 4 cm, y = 6 cm, z = 5 cm"
        footer="Egy csúcsból a két érintési pontig mért szakasz egyenlő hosszú."
      />
    ),
    steps: [
      {
        text: `**a)** Egy csúcsból a beírt körhöz húzott két érintőszakasz egyenlő hosszú, ezért:
- $x = AT_b = AT_c = 4\\text{ cm}$,
- $y = BT_a = BT_c = 6\\text{ cm}$,
- $z = CT_a = CT_b = 5\\text{ cm}$.

Ebből a három oldal:
$$a = BC = y + z = 6 + 5 = \\mathbf{11\\text{ cm}},$$
$$b = AC = x + z = 4 + 5 = \\mathbf{9\\text{ cm}},$$
$$c = AB = x + y = 4 + 6 = \\mathbf{10\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A kerület:
$$K = a + b + c = 11 + 9 + 10 = \\mathbf{30\\text{ cm}} \\quad (\\text{ellenőrzés: } 2(4 + 6 + 5) = 30\\text{ cm}).$$`,
      },
    ],
    answer: `a) $a = \\mathbf{11\\text{ cm}}$, $b = \\mathbf{9\\text{ cm}}$, $c = \\mathbf{10\\text{ cm}}$; b) $K = \\mathbf{30\\text{ cm}}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 3 hatodik + 3 nyolcadik ───────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Háromszög szögeinek számítása egy szögfelező segítségével',
    difficulty: 2,
    basedOn: 'Szögszámítás szögfelezővel és mellékszögekkel',
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben $\\alpha = \\sphericalangle CAB = 74^\\circ$ és $\\gamma = \\sphericalangle ACB = 46^\\circ$. Az $A$ csúcsból húzott szögfelező a $D$ pontban metszi a $BC$ oldalt.
a) Mekkora a $\\beta = \\sphericalangle ABC$ szög?
b) Mekkora az $\\sphericalangle ADB$ és az $\\sphericalangle ADC$ szög?`,
    figure: (
      <BisectorAngleCalcFigure
        alphaLabel="74°"
        gammaLabel="46°"
        askedLabel="?"
        title="ABC háromszögben AD szögfelező"
        footer="Adott: α = 74°, γ = 46°. Számítsd ki az ∠ADB szöget!"
      />
    ),
    steps: [
      {
        text: `**a)** Az $ABC$ háromszög belső szögeinek összege $180^\\circ$:
$$\\beta = 180^\\circ - (74^\\circ + 46^\\circ) = 180^\\circ - 120^\\circ = \\mathbf{60^\\circ}.$$`,
      },
      {
        text: `**b)** Mivel $AD$ felezi a $74^\\circ$-os $\\alpha$ szöget:
$$\\sphericalangle DAB = \\sphericalangle DAC = \\frac{74^\\circ}{2} = 37^\\circ.$$
Az $ABD$ háromszögben:
$$\\sphericalangle ADB = 180^\\circ - (37^\\circ + 60^\\circ) = \\mathbf{83^\\circ}.$$
Mellékszöge (vagy az $ACD$ háromszögből):
$$\\sphericalangle ADC = 180^\\circ - 83^\\circ = \\mathbf{97^\\circ}.$$`,
      },
    ],
    answer: `a) $\\beta = \\mathbf{60^\\circ}$; b) $\\sphericalangle ADB = \\mathbf{83^\\circ}$ és $\\sphericalangle ADC = \\mathbf{97^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Párhuzamos egyenes és szögfelező: egyenlő szárú háromszög',
    difficulty: 2,
    basedOn: 'Párhuzamos egyenesek és szögfelező: egyenlő szárú háromszög',
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben $\\alpha = 68^\\circ$. Az $A$ csúcsból húzott szögfelező a $D$ pontban metszi a $BC$ oldalt, a $D$-n át $AB$-vel párhuzamosan húzott egyenes pedig az $E$ pontban metszi az $AC$ oldalt. Tudjuk, hogy $AE = 5{,}5\\text{ cm}$ és $EC = 3{,}5\\text{ cm}$.
a) Mekkora az $\\sphericalangle EDA$ és az $\\sphericalangle AED$ szög?
b) Mekkora a $DE$ szakasz és az $AC$ oldal hossza?`,
    figure: (
      <ParallelAndBisectorIsoscelesFigure
        halfAngleLabel="34°"
        eaLabel="5,5 cm"
        edLabel="?"
        title="DE ∥ AB és AD szögfelező (α = 68°)"
        footer="Adott: α = 68°, AE = 5,5 cm, EC = 3,5 cm. Keresett: ∠EDA, ∠AED és DE."
      />
    ),
    steps: [
      {
        text: `**a)** Az $AD$ szögfelező megfelezi $\\alpha$-t:
$$\\sphericalangle DAB = \\sphericalangle EAD = \\frac{68^\\circ}{2} = 34^\\circ.$$
Mivel $DE \\parallel AB$, a váltószögek egyenlők:
$$\\sphericalangle EDA = \\sphericalangle DAB = \\mathbf{34^\\circ}.$$
Az $AED$ háromszög belső szögeinek összege $180^\\circ$, így:
$$\\sphericalangle AED = 180^\\circ - 34^\\circ - 34^\\circ = \\mathbf{112^\\circ}.$$`,
      },
      {
        text: `**b)** Mivel $\\sphericalangle EAD = \\sphericalangle EDA = 34^\\circ$, az $AED$ háromszög egyenlő szárú, tehát:
$$DE = AE = \\mathbf{5{,}5\\text{ cm}}.$$
Az $AC$ oldal hossza pedig:
$$AC = AE + EC = 5{,}5 + 3{,}5 = \\mathbf{9\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $\\sphericalangle EDA = \\mathbf{34^\\circ}$, $\\sphericalangle AED = \\mathbf{112^\\circ}$; b) $DE = \\mathbf{5{,}5\\text{ cm}}$, $AC = \\mathbf{9\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Ivókút elhelyezése két parkút között (szöveges feladat)',
    difficulty: 2,
    basedOn: 'Egyenlő távolság egyenesektől, tipikus csapdák és ellenőrzés',
    levels: HATODIK,
    problem: `Két egyenes parkút ($u_1$ és $u_2$) az $O$ pontban találkozik, és $48^\\circ$-os szöget zár be egymással. Egy egyenes gyalogösvény ($e$) merőleges az $u_1$ útra, és metszi $u_2$-t is. Az $e$ ösvényen kijelöljük a $P$ pontot úgy, hogy mindkét parkúttól pontosan azonos távolságra legyen.
a) Hogyan szerkesztjük meg a $P$ pont helyét?
b) Ha $P$ távolsága az $u_1$ úttól $18\\text{ m}$, milyen messze van $P$ az $u_2$ úttól, és mekkora az $\\sphericalangle OPe$ hegyesszög (a $PT_1O$ háromszög $P$-nél lévő szöge)?`,
    figure: <RoadEquidistantLocusFigure mode="two-roads" />,
    steps: [
      {
        text: `**a)** A két parkúttól ($u_1$-től és $u_2$-től) egyenlő távolságra lévő pontok az $u_1$ és $u_2$ közti szög **$f$ szögfelezőjén** vannak. A $P$ pont az **$f$ szögfelező és az $e$ ösvény metszéspontja**.`,
      },
      {
        text: `**b)** Mivel $P$ a szögfelezőn fekszik, az $u_2$ úttól is pontosan **$18\\text{ m}$-re** van!
Mivel $f$ felezi a $48^\\circ$-os szöget, $\\sphericalangle POT_1 = \\frac{48^\\circ}{2} = 24^\\circ$. Az $e$ ösvény merőleges $u_1$-re ($90^\\circ$ a $T_1$ pontnál), így a $PT_1O$ derékszögű háromszögben:
$$\\sphericalangle OPT_1 = 90^\\circ - 24^\\circ = \\mathbf{66^\\circ}.$$`,
      },
    ],
    answer: `a) Az $u_1, u_2$ szögfelezője és az $e$ ösvény metszéspontja; b) **$18\\text{ m}$-re**, és $\\sphericalangle OPT_1 = \\mathbf{66^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Két belső szögfelező metszéspontja (beírt kör középpontja)',
    difficulty: 2,
    basedOn: 'Szögszámítás háromszög szögfelezőivel',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög belső szögfelezői az $O$ pontban metszik egymást, és tudjuk, hogy $\\sphericalangle AOB = 124^\\circ$.
a) Mekkora a $\\frac{\\alpha}{2} + \\frac{\\beta}{2}$ összeg?
b) Mekkora a háromszög $C$ csúcsánál lévő $\\gamma$ szöge?`,
    figure: (
      <IncenterTriangleFigure
        mode="angle-chasing"
        gammaLabel="γ = ?"
        askedAobLabel="∠AOB = 124°"
        title="Visszafelé számítás: ∠AOB = 124° → mekkora γ?"
        footer="Az A és B csúcsok belső szögfelezői az O pontban találkoznak."
      />
    ),
    steps: [
      {
        text: `**a)** Az $AOB$ háromszögben a három belső szög összege $180^\\circ$:
$$\\frac{\\alpha}{2} + \\frac{\\beta}{2} = 180^\\circ - \\sphericalangle AOB = 180^\\circ - 124^\\circ = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `**b)** Szorozzuk meg az előző összeget $2$-vel, hogy megkapjuk $\\alpha + \\beta$-t:
$$\\alpha + \\beta = 2 \\cdot 56^\\circ = 112^\\circ.$$
Az $ABC$ háromszög szögösszegéből:
$$\\gamma = 180^\\circ - 112^\\circ = \\mathbf{68^\\circ}.$$
*(Ellenőrzés a képlettel: $90^\\circ + \\frac{68^\\circ}{2} = 90^\\circ + 34^\\circ = 124^\\circ$.)*`,
      },
    ],
    answer: `a) $\\frac{\\alpha}{2} + \\frac{\\beta}{2} = \\mathbf{56^\\circ}$; b) $\\gamma = \\mathbf{68^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Érintőszakaszok kiszámítása a háromszög oldalhosszaiból',
    difficulty: 2,
    basedOn: 'A beírt kör érintési pontjai és érintőszakaszok egyenlősége',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög oldalai $a = BC = 13\\text{ cm}$, $b = AC = 11\\text{ cm}$ és $c = AB = 12\\text{ cm}$. A beírt kör a $BC, AC, AB$ oldalakat rendre a $T_a, T_b, T_c$ pontokban érinti.
a) Mekkora a háromszög $s$ félkerülete?
b) Mekkora az $AT_c$, $BT_c$ és $CT_a$ érintőszakaszok hossza?`,
    steps: [
      {
        text: `**a)** A háromszög kerülete $K = 13 + 11 + 12 = 36\\text{ cm}$, ezért a félkerület:
$$s = \\frac{36}{2} = \\mathbf{18\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Jelöljük $AT_b = AT_c = x$, $BT_a = BT_c = y$, $CT_a = CT_b = z$. Mivel $x + y + z = s = 18\\text{ cm}$:
- $x = s - a = 18 - 13 = \\mathbf{5\\text{ cm}}$ ($AT_c = 5\\text{ cm}$),
- $y = s - b = 18 - 11 = \\mathbf{7\\text{ cm}}$ ($BT_c = 7\\text{ cm}$),
- $z = s - c = 18 - 12 = \\mathbf{6\\text{ cm}}$ ($CT_a = 6\\text{ cm}$).
*(Ellenőrzés: $x + y = 5 + 7 = 12 = c$, $y + z = 7 + 6 = 13 = a$, $x + z = 5 + 6 = 11 = b$!)*`,
      },
    ],
    answer: `a) $s = \\mathbf{18\\text{ cm}}$; b) $AT_c = \\mathbf{5\\text{ cm}}$, $BT_c = \\mathbf{7\\text{ cm}}$, $CT_a = \\mathbf{6\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Három egyenes út közrefogta park: távolság és belső szögek',
    difficulty: 2,
    basedOn: 'Egyenlő távolság egyenesektől, tipikus csapdák és ellenőrzés',
    levels: NYOLCADIK,
    problem: `Három egyenes út egy $ABC$ háromszög alakú parkot fog közre, ahol $\\alpha = 56^\\circ$ és $\\gamma = 72^\\circ$. A park belsejében egy $O$ szökőkutat építenek mindhárom úttól pontosan egyenlő, $15\\text{ m}$-es távolságra.
a) Milyen nevezetes pontja az $O$ pont az $ABC$ háromszögnek, és mekkora a $\\beta$ szög?
b) Mekkora az $\\sphericalangle AOB$ és az $\\sphericalangle BOC$ szög?`,
    figure: <RoadEquidistantLocusFigure mode="three-roads" />,
    steps: [
      {
        text: `**a)** Mivel $O$ a háromszög mindhárom oldalától (útjától) egyenlő távolságra van, $O$ a háromszög **belső szögfelezőinek metszéspontja** (a **beírt kör középpontja**).
A hiányzó belső szög:
$$\\beta = 180^\\circ - (56^\\circ + 72^\\circ) = \\mathbf{52^\\circ}.$$`,
      },
      {
        text: `**b)** A belső szögfelezők metszéspontjánál lévő szögek:
$$\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2} = 90^\\circ + \\frac{72^\\circ}{2} = 90^\\circ + 36^\\circ = \\mathbf{126^\\circ},$$
$$\\sphericalangle BOC = 90^\\circ + \\frac{\\alpha}{2} = 90^\\circ + \\frac{56^\\circ}{2} = 90^\\circ + 28^\\circ = \\mathbf{118^\\circ}.$$`,
      },
    ],
    answer: `a) A **beírt kör középpontja**, $\\beta = \\mathbf{52^\\circ}$; b) $\\sphericalangle AOB = \\mathbf{126^\\circ}$, $\\sphericalangle BOC = \\mathbf{118^\\circ}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 2 hatodik + 2 nyolcadik ────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Szögfelező, szerkesztési feltétel és szögegyenlet',
    difficulty: 3,
    basedOn: 'A szögfelező szerkesztése körzővel és vonalzóval',
    levels: HATODIK,
    problem: `Két mellékszög ($\\alpha$ és $\\beta$) közül $\\alpha$ akkora, mint a mellette lévő $\\beta$ szög háromszorosa ($\\alpha = 3\\beta$).
a) Mekkora az $\\alpha$ és a $\\beta$ szög?
b) A $\\beta$ szöghöz szögfelezőt szerkesztünk körzővel és vonalzóval ($f_\\beta$), majd a mellette lévő $\\alpha$ szöghöz is ($f_\\alpha$). Mekkora szöget zár be az $f_\\beta$ szögfelező az $\\alpha$ és $\\beta$ közös szárával, és mekkora szöget zár be $f_\\alpha$ és $f_\\beta$?`,
    steps: [
      {
        text: `**a)** Mivel mellékszögek, összegük $180^\\circ$:
$$3\\beta + \\beta = 180^\\circ \\implies 4\\beta = 180^\\circ \\implies \\beta = \\mathbf{45^\\circ}, \\quad \\alpha = 3 \\cdot 45^\\circ = \\mathbf{135^\\circ}.$$`,
      },
      {
        text: `**b)** Az $f_\\beta$ szögfelező megfelezi a $\\beta = 45^\\circ$-os szöget, így a közös szárral bezárt szöge:
$$\\frac{45^\\circ}{2} = \\mathbf{22{,}5^\\circ}.$$
Az $f_\\alpha$ és $f_\\beta$ szögfelezők közti szög pedig:
$$\\frac{135^\\circ}{2} + \\frac{45^\\circ}{2} = 67{,}5^\\circ + 22{,}5^\\circ = \\mathbf{90^\\circ}.$$`,
      },
    ],
    answer: `a) $\\alpha = \\mathbf{135^\\circ}$, $\\beta = \\mathbf{45^\\circ}$; b) $f_\\beta$ és a közös szár szöge $\\mathbf{22{,}5^\\circ}$, a két szögfelező közötti szög $\\mathbf{90^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Paralelogramma belső szögfelezője és kerületszámítás',
    difficulty: 3,
    basedOn: 'Párhuzamos egyenesek és szögfelező: egyenlő szárú háromszög',
    levels: HATODIK,
    problem: `Az $ABCD$ paralelogrammában az $A$ csúcsnál lévő szög $64^\\circ$, és az $A$-ból induló szögfelező a $CD$ oldalt az $E$ pontban metszi úgy, hogy $DE = 7\\text{ cm}$ és $EC = 4\\text{ cm}$.
a) Mekkora az $\\sphericalangle AED$ szög, és miért egyenlő szárú az $ADE$ háromszög?
b) Mekkora az $ABCD$ paralelogramma kerülete?`,
    steps: [
      {
        text: `**a)** Az $AE$ szögfelező megfelezi a $64^\\circ$-os szöget: $\\sphericalangle DAE = \\sphericalangle BAE = 32^\\circ$.
Mivel paralelogrammában $AB \\parallel CD$, a váltószögek egyenlők:
$$\\sphericalangle AED = \\sphericalangle BAE = \\mathbf{32^\\circ}.$$
Mivel az $ADE$ háromszögben $\\sphericalangle DAE = \\sphericalangle AED = 32^\\circ$, a háromszög **egyenlő szárú**, így $AD = DE = 7\\text{ cm}$.`,
      },
      {
        text: `**b)** A paralelogramma két szomszédos oldala:
- $AD = BC = 7\\text{ cm}$,
- $CD = AB = DE + EC = 7 + 4 = 11\\text{ cm}$.

A kerület tehát:
$$K = 2 \\cdot (7 + 11) = 2 \\cdot 18 = \\mathbf{36\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $\\sphericalangle AED = \\mathbf{32^\\circ}$ (váltószögek miatt $AD = DE$); b) $K = \\mathbf{36\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Beírt kör középpontja és szögegyenlet szögfelezőkkel',
    difficulty: 3,
    basedOn: 'A belső szögfelezők metszéspontja és a beírt kör',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszög beírt körének középpontja $O$. Tudjuk, hogy $\\sphericalangle OAB = 25^\\circ$, és $\\sphericalangle AOB$ kétszerese az $\\sphericalangle ACB = \\gamma$ szögnek ($\\sphericalangle AOB = 2\\gamma$).
a) Mekkora az $\\alpha = \\sphericalangle CAB$ szög?
b) Mekkora a $\\gamma$ és a $\\beta$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $O$ a három belső szögfelező metszéspontja, az $AO$ szakasz felezi az $\\alpha$ szöget:
$$\\alpha = 2 \\cdot \\sphericalangle OAB = 2 \\cdot 25^\\circ = \\mathbf{50^\\circ}.$$`,
      },
      {
        text: `**b)** Tudjuk, hogy két belső szögfelező metszéspontjánál $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$. Mivel a feladat szerint $\\sphericalangle AOB = 2\\gamma$:
$$2\\gamma = 90^\\circ + \\frac{\\gamma}{2} \\implies \\frac{3}{2}\\gamma = 90^\\circ \\implies \\gamma = \\mathbf{60^\\circ}.$$
Ebből a harmadik belső szög:
$$\\beta = 180^\\circ - (\\alpha + \\gamma) = 180^\\circ - (50^\\circ + 60^\\circ) = \\mathbf{70^\\circ}.$$`,
      },
    ],
    answer: `a) $\\alpha = \\mathbf{50^\\circ}$; b) $\\gamma = \\mathbf{60^\\circ}$ és $\\beta = \\mathbf{70^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Beírt körön átmenő párhuzamos és a levágott háromszög kerülete',
    difficulty: 3,
    basedOn: 'Párhuzamos egyenesek és szögfelező: egyenlő szárú háromszög',
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszögben $AC = 10\\text{ cm}$ és $BC = 12\\text{ cm}$. A beírt kör $O$ középpontján át húzunk egy $AB$-vel párhuzamos egyenest, amely az $AC$ oldalt $D$-ben, a $BC$ oldalt pedig $E$-ben metszi ($DE \\parallel AB$).
a) Miért egyenlő hosszú $DO$ és $DA$, valamint $EO$ és $EB$?
b) Mekkora a $CDE$ háromszög kerülete?`,
    steps: [
      {
        text: `**a)** Mivel $O$ a belső szögfelezők metszéspontja, $AO$ felezi $\\alpha$-t ($\\sphericalangle DAO = \\sphericalangle BAO$).
Mivel $DE \\parallel AB$, a váltószögek egyenlők: $\\sphericalangle DOA = \\sphericalangle BAO = \\sphericalangle DAO$. Tehát a $DAO$ háromszög egyenlő szárú: **$DO = DA$**.
Teljesen ugyanígy a $BO$ szögfelező és $DE \\parallel AB$ miatt az $EBO$ háromszög is egyenlő szárú: **$EO = EB$**.`,
      },
      {
        text: `**b)** A $CDE$ háromszög kerületében cseréljük le $DO$-t $DA$-ra, $EO$-t pedig $EB$-re:
$$K_{CDE} = CD + DE + CE = CD + (DO + EO) + CE = (CD + DA) + (CE + EB) = AC + BC.$$
Tehát:
$$K_{CDE} = 10 + 12 = \\mathbf{22\\text{ cm}}!$$
*(Észreveheted, hogy az eredmény független az $AB$ oldal hosszától!)*`,
      },
    ],
    answer: `a) A váltószögek és szögfelezők miatt $DAO$ és $EBO$ egyenlő szárú; b) $K_{CDE} = \\mathbf{22\\text{ cm}}$.`,
  },

  // ── Tipikus hibák és trükkök (4 mistake blokk: 2 hatodik + 2 nyolcadik) ──
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A szögfelezőt összekeveri az oldalfelezővel',
    levels: HATODIK,
    wrong: `„Ha a szögfelezőt behúzom az $ABC$ háromszögben, akkor a szemközti $BC$ oldalt is pontosan félbevágja ($BD = DC$).”`,
    why: `Általános háromszögben a belső szögfelező **a szöget** felezi, nem a szemközti oldalt! (Csak akkor felezi a szemközti oldalt is, ha a csúcsból induló két oldal egyenlő hosszú.)`,
    right: `Mindig tartsd észben: a szögfelező **a szöget** osztja két egyenlő részre ($\\frac{\\alpha}{2}$ és $\\frac{\\alpha}{2}$)!`,
  },
  {
    type: 'mistake',
    title: 'Nem merőlegesen méri a pont és a szár távolságát',
    levels: HATODIK,
    wrong: `„A szögfelezőn lévő $P$ pontot ferde vonallal kötöm össze a két szárral, és ezek a szakaszok mindig egyenlők.”`,
    why: `Egy pont és egy egyenes távolságát **mindig merőlegesen** ($90^\\circ$-ban) mérjük! Két tetszőleges ferde szakasz a $P$-ből a szárakra nem feltétlenül egyenlő.`,
    right: `Csak a szárakra bocsátott **merőleges** távolságokra ($PT_1 \\perp OA$, $PT_2 \\perp OB$) igaz biztosan, hogy $PT_1 = PT_2$!`,
  },
  {
    type: 'mistake',
    title: 'Kifelejti a 90°-ot vagy a kettes osztást a képletből',
    levels: NYOLCADIK,
    wrong: `„Ha $\\gamma = 60^\\circ$, akkor a két belső szögfelező metszéspontjánál $\\sphericalangle AOB = 180^\\circ - 60^\\circ = 120^\\circ$ vagy $90^\\circ + 60^\\circ = 150^\\circ$.”`,
    why: `Az $AOB$ háromszögben a két alsó szög a $\\frac{\\alpha}{2}$ és $\\frac{\\beta}{2}$ **félszögek**, ezért $\\gamma$-nak is csak a **felét** adjuk hozzá $90^\\circ$-hoz!`,
    right: `A helyes összefüggés mindig $\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2}$, tehát $\\gamma = 60^\\circ$ esetén $90^\\circ + 30^\\circ = \\mathbf{120^\\circ}$ — de például $\\gamma = 80^\\circ$ esetén $90^\\circ + 40^\\circ = \\mathbf{130^\\circ}$ (nem $100^\\circ$!).`,
  },
  {
    type: 'mistake',
    title: 'Az érintési pontot összekeveri az oldal felezőpontjával',
    levels: NYOLCADIK,
    wrong: `„A beírt kör az $AB$ oldalt pontosan a felezőpontjában érinti, tehát $AT_c = BT_c$.”`,
    why: `Egy csúcsból induló két érintőszakasz egyenlő ($AT_b = AT_c$), nem pedig ugyanazon oldal két darabja! Általános háromszögben $AT_c = s - a$ és $BT_c = s - b$, amelyek csak akkor egyenlők, ha $a = b$.`,
    right: `Mindig **csúcs szerint** párosítsd az egyenlő érintőszakaszokat: $AT_b = AT_c = x$, $BT_a = BT_c = y$, $CT_a = CT_b = z$!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés a beírt kör középpontjával (O)',
    levels: NYOLCADIK,
    body: `Ha két belső szögfelező metszéspontjánál ($\\sphericalangle AOB$) számolsz:
- $\\sphericalangle AOB$ mindig **tompaszög** (szigorúan $90^\\circ$ és $180^\\circ$ között van, hiszen $90^\\circ + \\frac{\\gamma}{2} > 90^\\circ$)!
- Ha eredményül hegyesszöget kapnál $\\sphericalangle AOB$-re, biztosan elszámoltad a kivonást vagy megfeledkeztél a $\\frac{\\gamma}{2}$ osztásról.`,
  },

  // ── Így jöhet a felvételin (eredeti exam-task blokkok érintetlenül!) ─────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Szögfelezők és mellékszögek szögszámítása (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Az $ABC$ háromszögben az $A$ csúcsnál lévő szög $\\alpha = 64^\\circ$, a $C$ csúcsnál lévő szög $\\gamma = 52^\\circ$. A $B$ csúcsból húzzuk be a $\\beta$ szög szögfelezőjét, amely az $AC$ oldalt a $D$ pontban metszi!
a) Mekkora a háromszög $\\beta$ szöge?
b) Mekkora szögekre osztja a $BD$ szögfelező a $\\beta$ szöget?
c) Mekkora az $\\sphericalangle ADB$ és az $\\sphericalangle BDC$ szög?`,
    steps: [
      {
        text: `**a)** A háromszög belső szögeinek összege $180^\\circ$:
$$\\beta = 180^\\circ - (64^\\circ + 52^\\circ) = 180^\\circ - 116^\\circ = \\mathbf{64^\\circ}.$$`,
      },
      {
        text: `**b)** A $BD$ szögfelező megfelezi a $\\beta$ szöget:
$$\\sphericalangle ABD = \\sphericalangle CBD = \\frac{64^\\circ}{2} = \\mathbf{32^\\circ}.$$`,
      },
      {
        text: `**c)** Az $ABD$ háromszög szögösszegéből:
$$\\sphericalangle ADB = 180^\\circ - (64^\\circ + 32^\\circ) = \\mathbf{84^\\circ}.$$
Mellékszöge az $AC$ egyenesen:
$$\\sphericalangle BDC = 180^\\circ - 84^\\circ = \\mathbf{96^\\circ}.$$`,
      },
    ],
    answer: `a) $\\beta = \\mathbf{64^\\circ}$; b) $\\mathbf{32^\\circ}$-os szögekre; c) $\\sphericalangle ADB = \\mathbf{84^\\circ}$, $\\sphericalangle BDC = \\mathbf{96^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a 180°-os szögösszeg felírásáért, 1 pont a β = 64° eredményért.`,
      `b) 1 pont: a félszög (32°) megadásáért.`,
      `c) 3 pont: 2 pont az ∠ADB = 84° kiszámításáért, 1 pont az ∠BDC = 96° mellékszög megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Beírt kör középpontja és szögszámítás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az $ABC$ háromszögben $\\alpha = 52^\\circ$ és $\\beta = 68^\\circ$. A háromszög beírt körének középpontja $O$, amely a háromszög $AB$ oldalától $3{,}2\\text{ cm}$ távolságra van.
a) Milyen messze van az $O$ pont a $BC$ és az $AC$ oldaltól? Indokold röviden!
b) Mekkora a $\\gamma = \\sphericalangle ACB$ szög?
c) Mekkora az $\\sphericalangle AOB$ és az $\\sphericalangle AOC$ szög?`,
    steps: [
      {
        text: `**a)** Mivel $O$ a három belső szögfelező metszéspontja (a beírt kör középpontja), mindhárom oldaltól azonos ($r$) távolságra van, tehát a $BC$ és az $AC$ oldaltól is pontosan **$3{,}2\\text{ cm}$-re** van.`,
      },
      {
        text: `**b)** A háromszög szögösszegéből:
$$\\gamma = 180^\\circ - (52^\\circ + 68^\\circ) = \\mathbf{60^\\circ}.$$`,
      },
      {
        text: `**c)** Mivel $AO, BO, CO$ szögfelezők:
$$\\sphericalangle AOB = 90^\\circ + \\frac{\\gamma}{2} = 90^\\circ + \\frac{60^\\circ}{2} = \\mathbf{120^\\circ},$$
$$\\sphericalangle AOC = 90^\\circ + \\frac{\\beta}{2} = 90^\\circ + \\frac{68^\\circ}{2} = \\mathbf{124^\\circ}.$$`,
      },
    ],
    answer: `a) Mindkét oldaltól **$3{,}2\\text{ cm}$-re**; b) $\\gamma = \\mathbf{60^\\circ}$; c) $\\sphericalangle AOB = \\mathbf{120^\\circ}$, $\\sphericalangle AOC = \\mathbf{124^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a 3,2 cm-es távolságért, 1 pont a helyes indoklásért (beírt kör sugara / szögfelező ponthalmaz).`,
      `b) 1 pont: a γ = 60° kiszámításáért.`,
      `c) 3 pont: 1 pont a szögfelezés használatáért (félszögek), 1 pont az ∠AOB = 120° eredményért, 1 pont az ∠AOC = 124° eredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a szögfelező szerkesztését, a mellékszögek szögfelezőinek szabályát vagy a párhuzamos trükköt? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a szögfelező ponthalmaz-tulajdonságát, az érintőszakaszokat vagy a beírt kör középpontjának szabályait? Kattints vissza a Tananyag fülre!`,
  },
];
