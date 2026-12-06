import type { LessonBlock } from '../../../types';
import {
  AuxiliaryLineAngleFigure,
  BisectorAndAltitudeAngleFigure,
  ChainedIsoscelesFigure,
  CircleThalesAngleFigure,
  ComplexAngleQuizFigure,
  DoubleZigzagMFigure,
  ParallelZigzagFigure,
  SquareEquilateralAngleFigure,
  TriangleExteriorChainFigure,
} from './figures';

/**
 * 7.6 Szögszámítás összetett ábrákon – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const szogszamitasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi írásbeli felvételin rendszeresen a **7. feladat** foglalkozik összetett ábrás **szögszámítással** ($4$–$5$ pontért). Általában egyetlen ábra alá **3–4 egymásra épülő részkérdést** (a–d) kapsz, amelyek végigvezetnek a megoldási láncon: egyenlő szárú háromszögek, párhuzamosok, külső szögek, szögfelező, merőleges szakasz, körsugarak vagy szabályos sokszögek váltogatják egymást.`,
    typicalTasks: [
      'Láncolt egyenlő szárú háromszögek belső és külső szögeinek lépésenkénti kiszámítása',
      'Szögfelező és az alapra állított merőleges szakasz közötti szög meghatározása háromszögben',
      'Párhuzamos egyenesek és szelők (Z/F/U-alak, segédpárhuzamos), körsugarak és négyzetbe rajzolt háromszögek szögei',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Merőleges félegyenesek és mellékszögek egyenesen',
    difficulty: 1,
    basedOn: 'Az összetett szögszámítás eszköztára és lépésrendje',
    problem: `Az $A\\text{–}O\\text{–}B$ egyenes $O$ pontjából induló $OC$ és $OD$ félegyenesek **merőlegesek egymásra** ($OC \\perp OD$). Tudjuk, hogy $\\sphericalangle AOC = 38^\\circ$. (Az ábra csak tájékoztató jellegű vázlat.)
a) Hány fokos a $\\sphericalangle DOB$ szög?
b) Hány fokos az $\\sphericalangle AOD$ szög?`,
    figure: (
      <ComplexAngleQuizFigure
        mode="perp-rays"
        label1="38°"
        labelTarget="?"
        title="OC ⊥ OD és AOC∠ = 38°"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**a)** Az $A\\text{–}O\\text{–}B$ egyenesen az $O$ pontnál lévő három szög együtt egy **$180^\\circ$-os egyenesszöget** alkot. Mivel $OC \\perp OD$, a középső szög $\\sphericalangle COD = 90^\\circ$:
$$38^\\circ + 90^\\circ + \\sphericalangle DOB = 180^\\circ \\implies \\sphericalangle DOB = 180^\\circ - 128^\\circ = \\mathbf{52^\\circ}$$`,
      },
      {
        text: `**b)** Az $\\sphericalangle AOD$ szög két egymás melletti részből áll ($\\sphericalangle AOC$ és $\\sphericalangle COD$):
$$\\sphericalangle AOD = 38^\\circ + 90^\\circ = \\mathbf{128^\\circ}$$
*(Ellenőrzés: mellékszöge a $\\sphericalangle DOB = 52^\\circ$, és $128^\\circ + 52^\\circ = 180^\\circ$. ✓)*`,
      },
    ],
    answer: `a) $\\sphericalangle DOB = 52^\\circ$; b) $\\sphericalangle AOD = 128^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Külső szög és csatlakozó egyenlő szárú háromszög',
    difficulty: 1,
    basedOn: 'Láncolt egyenlő szárú háromszögek és külső szögek',
    problem: `Az $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 42^\\circ$ és $\\sphericalangle ABC = 54^\\circ$. A $BC$ oldalt $C$-n túl meghosszabbítjuk a $D$ pontig úgy, hogy $AC = CD$. Hány fokos az $\\sphericalangle ADC$ szög?`,
    figure: (
      <TriangleExteriorChainFigure
        variant="isosceles-ext"
        angleA="42°"
        angleB="54°"
        angleD="?"
        title="B–C–D egy egyenesen, AC = CD"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**1. A külső szög kiszámítása:** A $\\triangle ABC$ háromszög $C$ csúcsánál lévő $\\sphericalangle ACD$ külső szög a külső szög tétele szerint egyenlő a két nem mellette fekvő belső szög összegével:
$$\\sphericalangle ACD = 42^\\circ + 54^\\circ = \\mathbf{96^\\circ}$$`,
      },
      {
        text: `**2. Az egyenlő szárú $\\triangle ACD$ háromszög szögei:** Mivel $AC = CD$, a két egyenlő szárral szemközti alapon fekvő szög egyenlő ($\\sphericalangle CAD = \\sphericalangle ADC$):
$$\\sphericalangle ADC = \\frac{180^\\circ - 96^\\circ}{2} = \\frac{84^\\circ}{2} = \\mathbf{42^\\circ}$$`,
      },
    ],
    answer: `$\\sphericalangle ADC = 42^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Váltószög és társszög két párhuzamos egyenesnél',
    difficulty: 1,
    basedOn: 'Párhuzamos egyenesek és szelők (Z-alak, F-alak, U-alak)',
    problem: `Két párhuzamos egyenest ($e \\parallel f$) metsz egy $m$ szelő egyenes. A felső metszéspontnál az $e$ és $m$ egyenes által bezárt egyik hegyesszög $62^\\circ$.
a) Hány fokos a vele Z-alakot alkotó váltószög az $f$ egyenesnél?
b) Hány fokos a vele U-alakot alkotó belső társszög az $f$ egyenesnél?`,
    steps: [
      {
        text: `**a) Z-alak (váltószögek):** Két párhuzamos egyenes és egy szelő által bezárt váltószögek **egyenlők**, ezért:
$$\\beta = \\mathbf{62^\\circ}$$`,
      },
      {
        text: `**b) U-alak (társszögek):** A szelő azonos oldalán, a két párhuzamos között fekvő társszögek kiegészítő szögek, összegük $180^\\circ$:
$$\\gamma = 180^\\circ - 62^\\circ = \\mathbf{118^\\circ}$$`,
      },
    ],
    answer: `a) $62^\\circ$; b) $118^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Szögszámítás Thalész-körben sugár behúzásával',
    difficulty: 1,
    basedOn: 'Szögszámítás körben és Thalész-körben (sugarak = egyenlő szárak!)',
    problem: `Egy $O$ középpontú kör $AB$ átmérője fölé rajzolt félköríven fekszik a $C$ pont úgy, hogy $\\sphericalangle CAB = 58^\\circ$.
a) Hány fokos az $\\sphericalangle ABC$ szög?
b) Hány fokos a $\\sphericalangle BOC$ szög?`,
    figure: (
      <CircleThalesAngleFigure
        variant="thales"
        showRadiusOC
        labelA="58°"
        labelB="?"
        labelO="?"
        title="AB átmérő, C a körvonalon, CAB∠ = 58°"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**a) Thalész-tétel:** Mivel $AB$ a kör átmérője, a $C$ csúcsnál derékszög van ($\\sphericalangle ACB = 90^\\circ$). A derékszögű $\\triangle ABC$ másik két szöge együtt $90^\\circ$:
$$\\sphericalangle ABC = 90^\\circ - 58^\\circ = \\mathbf{32^\\circ}$$`,
      },
      {
        text: `**b) Egyenlő sugarak ($OA = OC = r$):** Az $\\triangle OAC$ egyenlő szárú, ezért $\\sphericalangle OCA = \\sphericalangle OAC = 58^\\circ$.
A $\\sphericalangle BOC$ az $\\triangle OAC$ külső szöge az $O$ csúcsnál:
$$\\sphericalangle BOC = 58^\\circ + 58^\\circ = \\mathbf{116^\\circ}$$
*(Ellenőrzés az $\\triangle OBC$ egyenlő szárú háromszögben: $180^\\circ - 2 \\cdot 32^\\circ = 116^\\circ$. ✓)*`,
      },
    ],
    answer: `a) $\\sphericalangle ABC = 32^\\circ$; b) $\\sphericalangle BOC = 116^\\circ$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Négytagú egyenlő szárú szöglánc szög szárai között',
    difficulty: 2,
    basedOn: 'Láncolt egyenlő szárú háromszögek és külső szögek',
    problem: `Egy $O$ csúcsú szög két szárán váltakozva helyezkednek el az $A, B, C, D$ pontok úgy, hogy $OA = AB = BC = CD$. Tudjuk, hogy az $O$ csúcsnál lévő szög $\\sphericalangle AOB = 18^\\circ$. Számítsd ki a $\\sphericalangle BAC$, a $\\sphericalangle CBD$ és a $\\sphericalangle BCD$ szögeket!`,
    figure: (
      <ChainedIsoscelesFigure
        variant="zigzag"
        chainCount={4}
        rayDeg={18}
        angleO="18°"
        angleCBD="?"
        title="OA = AB = BC = CD, az O-nál lévő szög 18°"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**1. Első háromszög ($\\triangle OAB$):** $OA = AB$ miatt $\\triangle OAB$ egyenlő szárú, tehát $\\sphericalangle OBA = \\sphericalangle AOB = 18^\\circ$.
A $\\triangle OAB$ külső szöge az $A$ csúcsnál:
$$\\sphericalangle BAC = 18^\\circ + 18^\\circ = \\mathbf{36^\\circ}$$`,
      },
      {
        text: `**2. Második háromszög ($\\triangle ABC$):** $AB = BC$ miatt a két egyenlő szárral szemközti szög egyenlő, tehát $\\sphericalangle BCA = \\sphericalangle BAC = 36^\\circ$.
Most nézzük a $\\triangle OBC$ háromszöget! Ennek $B$-nél lévő külső szöge éppen a $\\sphericalangle CBD$ szög, így a külső szög tételével:
$$\\sphericalangle CBD = \\sphericalangle BOC + \\sphericalangle BCO = 18^\\circ + 36^\\circ = \\mathbf{54^\\circ}$$`,
      },
      {
        text: `**3. Harmadik háromszög ($\\triangle BCD$):** Mivel $BC = CD$, ez is egyenlő szárú, így $\\sphericalangle BDC = \\sphericalangle CBD = 54^\\circ$.
A $\\triangle BCD$ szögösszegéből:
$$\\sphericalangle BCD = 180^\\circ - 2 \\cdot 54^\\circ = 180^\\circ - 108^\\circ = \\mathbf{72^\\circ}$$`,
      },
    ],
    answer: `$\\sphericalangle BAC = 36^\\circ$, $\\sphericalangle CBD = 54^\\circ$, $\\sphericalangle BCD = 72^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Párhuzamos egyenesek és szögfelező háromszögben',
    difficulty: 2,
    basedOn: 'Párhuzamos egyenesek és szelők (Z-alak, F-alak, U-alak)',
    problem: `Az $e$ és $f$ egyenesek párhuzamosak ($e \\parallel f$). Az $\\triangle ABC$ háromszög $A$ és $B$ csúcsa az $f$ egyenesen, a $C$ csúcsa pedig az $e$ egyenesen van. Az $e$ egyenes és a $CA$ oldal közötti (ábrán jelölt) váltószög $56^\\circ$, és $\\sphericalangle ABC = 74^\\circ$. Az $AD$ szakasz felezi a $\\sphericalangle BAC$ szöget, és a $BC$ oldalt a $D$ pontban metszi. Hány fokos az $\\sphericalangle ADB$ szög?`,
    figure: (
      <ParallelZigzagFigure
        variant="triangle-bisector"
        topAngle="56°"
        bottomAngle="74°"
        middleAngle="?"
        title="e ∥ f, AD szögfelező"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**1. Váltószög a párhuzamosoknál:** Mivel $e \\parallel f$, a jelölt $56^\\circ$-os szög és a $\\sphericalangle BAC$ szög váltószögek, ezért egyenlők:
$$\\sphericalangle BAC = 56^\\circ$$`,
      },
      {
        text: `**2. A szögfelező használata:** Az $AD$ szögfelező két egyenlő részre osztja a $\\sphericalangle BAC$ szöget:
$$\\sphericalangle BAD = \\frac{56^\\circ}{2} = 28^\\circ$$`,
      },
      {
        text: `**3. Az $\\triangle ABD$ háromszög szögösszege:**
$$\\sphericalangle ADB = 180^\\circ - 28^\\circ - 74^\\circ = \\mathbf{78^\\circ}$$`,
      },
    ],
    answer: `$\\sphericalangle ADB = 78^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Derékszögű háromszög szögfelezővel',
    difficulty: 2,
    basedOn: 'Szögfelezők és magasságok szögszámításban',
    problem: `Az $\\triangle ABC$ derékszögű háromszögben az $A$ csúcsnál van derékszög ($\\sphericalangle BAC = 90^\\circ$), és $\\sphericalangle ACB = 56^\\circ$. A $B$ csúcsból induló $BD$ szögfelező az $AC$ befogót a $D$ pontban metszi. Hány fokos a $\\sphericalangle BDC$ szög?`,
    figure: (
      <ComplexAngleQuizFigure
        mode="right-bisector"
        label1="56°"
        labelTarget="?"
        title="BAC∠ = 90°, ACB∠ = 56°, BD szögfelező"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**1. A teljes $B$-nél lévő szög:** A derékszögű $\\triangle ABC$-ben a két hegyesszög összege $90^\\circ$:
$$\\sphericalangle ABC = 90^\\circ - 56^\\circ = 34^\\circ$$`,
      },
      {
        text: `**2. A $BD$ szögfelező:** Megfelezi a $34^\\circ$-os szöget:
$$\\sphericalangle ABD = \\sphericalangle CBD = 34^\\circ : 2 = 17^\\circ$$`,
      },
      {
        text: `**3. A $\\sphericalangle BDC$ szög (külső szögként az $\\triangle ABD$-hez):**
$$\\sphericalangle BDC = \\sphericalangle BAD + \\sphericalangle ABD = 90^\\circ + 17^\\circ = \\mathbf{107^\\circ}$$
*(Ellenőrzés a $\\triangle BCD$-ben: $180^\\circ - 56^\\circ - 17^\\circ = 107^\\circ$. ✓)*`,
      },
    ],
    answer: `$\\sphericalangle BDC = 107^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Külső szög felezője egyenlő szárú háromszögnél',
    difficulty: 2,
    basedOn: 'Szögfelezők és magasságok szögszámításban',
    problem: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$, és $\\sphericalangle BAC = 44^\\circ$. A $BC$ oldalt $C$-n túl meghosszabbítjuk az $E$ pontig, és megrajzoljuk a $C$-nél lévő $\\sphericalangle ACE$ külső szög $CD$ felezőjét. Hány fokos az $\\sphericalangle ACD$ szög?`,
    figure: (
      <TriangleExteriorChainFigure
        variant="bisector-ext"
        equalAB_AC
        angleA="44°"
        angleACD="?"
        title="AB = AC, BAC∠ = 44°, CD külsőszög-felező"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**1. Az alapon fekvő szögek:** $AB = AC$ miatt az alapszögek egyenlők:
$$\\sphericalangle ABC = \\sphericalangle ACB = \\frac{180^\\circ - 44^\\circ}{2} = \\frac{136^\\circ}{2} = 68^\\circ$$`,
      },
      {
        text: `**2. A $C$-nél lévő külső szög:** A külső szög tétele szerint (vagy $180^\\circ - 68^\\circ$-kal):
$$\\sphericalangle ACE = 44^\\circ + 68^\\circ = 112^\\circ$$`,
      },
      {
        text: `**3. A külső szög felezése:** A $CD$ felező két egyenlő részre osztja a $112^\\circ$-ot:
$$\\sphericalangle ACD = 112^\\circ : 2 = \\mathbf{56^\\circ}$$`,
      },
    ],
    answer: `$\\sphericalangle ACD = 56^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Kettős töréspontú „M-alakú” törtvonal párhuzamosok között',
    difficulty: 2,
    basedOn: 'Segédvonalak behúzása (törtvonalak, „M-alakú” párhuzamos trükk)',
    problem: `Az $e$ és $f$ párhuzamos egyenesek ($e \\parallel f$) között fut az $A\\text{–}B\\text{–}C\\text{–}D$ törtvonal. Az ábrán jelölt szögek: az $A$ csúcsnál (jobbra nyíló) $36^\\circ$, a $B$ csúcsnál (balra nyíló) $\\sphericalangle ABC = 74^\\circ$, a $D$ csúcsnál (balra nyíló) $29^\\circ$. Hány fokos a $C$ csúcsnál lévő (jobbra nyíló) $\\sphericalangle BCD$ szög?`,
    figure: (
      <DoubleZigzagMFigure
        showAuxiliary={false}
        topAngle="36°"
        midAngle1="74°"
        midAngle2="?"
        bottomAngle="29°"
        title="e ∥ f, kettős töréspontú törtvonal"
        footer="Tipp: húzz segédpárhuzamost a B és a C ponton át is!"
      />
    ),
    steps: [
      {
        text: `**1. Segédpárhuzamos a $B$ ponton át ($g_1 \\parallel e$):**
A felső $36^\\circ$-os szög váltószöge $g_1$ fölött $36^\\circ$. Mivel a teljes $\\sphericalangle ABC = 74^\\circ$, a $g_1$ alatti rész:
$$74^\\circ - 36^\\circ = 38^\\circ$$`,
      },
      {
        text: `**2. Segédpárhuzamos a $C$ ponton át ($g_2 \\parallel f$):**
A $B$-nél kapott $38^\\circ$ váltószöge $C$-nél ($g_2$ fölött) szintén $38^\\circ$.
Alulról a $D$-nél lévő $29^\\circ$ váltószöge $C$-nél ($g_2$ alatt) $29^\\circ$.`,
      },
      {
        text: `**3. A két rész összege:**
$$\\sphericalangle BCD = 38^\\circ + 29^\\circ = \\mathbf{67^\\circ}$$
*(Gyors ellenőrzés a „balra = jobbra” szabállyal: balra $74^\\circ + 29^\\circ = 103^\\circ$, jobbra $36^\\circ + 67^\\circ = 103^\\circ$. ✓)*`,
      },
    ],
    answer: `$\\sphericalangle BCD = 67^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Két egyenlő szárú háromszög körben (sugarak egyenlősége)',
    difficulty: 2,
    basedOn: 'Szögszámítás körben és Thalész-körben (sugarak = egyenlő szárak!)',
    problem: `Az $O$ középpontú kör körvonalán fekszenek az $A$, $B$ és $C$ pontok az ábrán látható elrendezésben. Tudjuk, hogy $\\sphericalangle OAB = 42^\\circ$ és $\\sphericalangle BOC = 76^\\circ$. Hány fokos az $\\sphericalangle ABC$ szög?`,
    figure: (
      <CircleThalesAngleFigure
        variant="radii-isosceles"
        labelA="42°"
        labelO="76°"
        labelOBC="?"
        title="O a kör középpontja, OAB∠ = 42°, BOC∠ = 76°"
        footer="Az ábra csak tájékoztató jellegű vázlat."
      />
    ),
    steps: [
      {
        text: `**1. Az $\\triangle OAB$ egyenlő szárú háromszög:** Mivel $OA = OB = r$ (a kör sugarai), az alapon fekvő szögei egyenlők:
$$\\sphericalangle OBA = \\sphericalangle OAB = 42^\\circ$$`,
      },
      {
        text: `**2. Az $\\triangle OBC$ egyenlő szárú háromszög:** $OB = OC = r$ miatt itt is egyenlők az alapszögek, a szárszög pedig $76^\\circ$:
$$\\sphericalangle OBC = \\frac{180^\\circ - 76^\\circ}{2} = \\frac{104^\\circ}{2} = 52^\\circ$$`,
      },
      {
        text: `**3. A két rész összeadása:**
$$\\sphericalangle ABC = \\sphericalangle OBA + \\sphericalangle OBC = 42^\\circ + 52^\\circ = \\mathbf{94^\\circ}$$`,
      },
    ],
    answer: `$\\sphericalangle ABC = 94^\\circ$.`,
  },

  // ── Összetettebb és egyenletes feladatok (difficulty: 3) ───
  { type: 'section', title: 'Összetettebb és egyenletes feladatok' },
  {
    type: 'example',
    title: 'Szögszámítás fokérték nélkül: egyenlet felállítása',
    difficulty: 3,
    basedOn: 'Szögszámítás egyenlettel (ismeretlen x bevezetése és arányos szögek)',
    problem: `Az $\\triangle ABC$ egyenlő szárú háromszögben $AB = AC$. Az $AC$ oldal $D$ pontjára teljesül, hogy $AD = BD = BC$. Határozd meg a $\\triangle ABC$ háromszög mindhárom szögét és az $\\sphericalangle ADB$ szöget!`,
    figure: (
      <ChainedIsoscelesFigure
        variant="nested"
        apexDeg={36}
        nestedEqualMode="ad-bd-bc"
        angleA="α"
        title="AB = AC és AD = BD = BC"
        footer="Jelöld α-val (vagy x-szel) az A-nál lévő szöget!"
      />
    ),
    steps: [
      {
        text: `**1. Ismeretlen bevezetése:** Legyen $\\sphericalangle BAC = x$.
Mivel az $\\triangle ABD$ háromszögben $AD = BD$, az alapon fekvő szögei egyenlők:
$$\\sphericalangle ABD = x$$`,
      },
      {
        text: `**2. Külső szög és a következő egyenlő szárú háromszög:** Az $\\triangle ABD$ háromszög $D$-nél lévő külső szöge $\\sphericalangle BDC = x + x = 2x$.
Mivel $BD = BC$, az $\\triangle BCD$ is egyenlő szárú, tehát:
$$\\sphericalangle BCD = \\sphericalangle BDC = 2x$$`,
      },
      {
        text: `**3. A nagy $\\triangle ABC$ háromszög:** $AB = AC$ miatt $\\sphericalangle ABC = \\sphericalangle ACB = 2x$.
Írjuk fel az $\\triangle ABC$ belső szögeinek összegét:
$$x + 2x + 2x = 180^\\circ \\implies 5x = 180^\\circ \\implies x = \\mathbf{36^\\circ}$$
Így a háromszög szögei $36^\\circ$, $72^\\circ$ és $72^\\circ$, míg $\\sphericalangle ADB = 180^\\circ - 2 \\cdot 36^\\circ = \\mathbf{108^\\circ}$.`,
      },
    ],
    answer: `A $\\triangle ABC$ szögei $36^\\circ$, $72^\\circ$ és $72^\\circ$, az $\\sphericalangle ADB$ pedig $108^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Konkáv négyszög szögének kiszámítása oldalmeghosszabbítással',
    difficulty: 3,
    basedOn: 'Segédvonalak behúzása (törtvonalak, „M-alakú” párhuzamos trükk)',
    problem: `Az ábrán látható $ABCD$ konkáv négyszögben („nyílhegy”) $\\sphericalangle BAD = 42^\\circ$, $\\sphericalangle ABC = 29^\\circ$, és a $C$ csúcsnál lévő külső (lefelé néző) bemetszési szög $116^\\circ$. Hány fokos az $\\sphericalangle ADC$ szög?`,
    figure: (
      <AuxiliaryLineAngleFigure
        showAuxiliary={false}
        angleA="42°"
        angleB="29°"
        angleC="116°"
        angleD="?"
        title="Konkáv négyszög segédvonal nélkül"
        footer="Tipp: hosszabbítsd meg a BC oldalt az AD oldalig!"
      />
    ),
    steps: [
      {
        text: `**1. Segédvonal behúzása:** Hosszabbítsuk meg a $BC$ oldalt $C$-n túl úgy, hogy messe az $AD$ oldalt az $E$ pontban! Ezzel két háromszöget ($\\triangle ABE$ és $\\triangle CDE$) kapunk.`,
        figure: (
          <AuxiliaryLineAngleFigure
            showAuxiliary
            angleA="42°"
            angleB="29°"
            angleC="116°"
            angleD="?"
            title="BC meghosszabbítása az E pontig"
          />
        ),
      },
      {
        text: `**2. Külső szög az $E$ csúcsnál:** Az $\\triangle ABE$ háromszög $E$-nél lévő külső szöge a külső szög tétele alapján:
$$\\sphericalangle CED = \\sphericalangle BAE + \\sphericalangle ABE = 42^\\circ + 29^\\circ = 71^\\circ$$`,
      },
      {
        text: `**3. Külső szög a $C$ csúcsnál:** A $116^\\circ$-os bemetszési szög az $\\triangle CDE$ háromszög $C$ csúcsánál lévő külső szöge, ezért:
$$116^\\circ = \\sphericalangle CED + \\sphericalangle CDE = 71^\\circ + \\sphericalangle ADC \\implies \\sphericalangle ADC = 116^\\circ - 71^\\circ = \\mathbf{45^\\circ}$$`,
      },
    ],
    answer: `$\\sphericalangle ADC = 45^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Négyzetbe rajzolt szabályos háromszög szögei',
    difficulty: 3,
    basedOn: 'Négyszögekbe és szabályos sokszögekbe rajzolt háromszögek',
    problem: `Az $ABCD$ négyzet belsejébe az $AB$ oldal fölé megrajzoljuk az $\\triangle ABE$ szabályos háromszöget, majd az $E$ csúcsot összekötjük a $D$ és a $C$ csúccsal.
a) Hány fokos az $\\sphericalangle ADE$ szög?
b) Hány fokos a $\\sphericalangle DEC$ szög?`,
    figure: (
      <SquareEquilateralAngleFigure
        variant="square-inside"
        label2="60°"
        labelTarget="?"
        title="ABCD négyzet, belül ABE szabályos háromszög"
        footer="Figyeld meg a közös oldal miatt egyenlő szakaszokat!"
      />
    ),
    steps: [
      {
        text: `**a) Az $\\triangle ADE$ háromszög vizsgálata:**
A négyzet minden szöge $90^\\circ$, a szabályos $\\triangle ABE$ minden szöge $60^\\circ$, ezért:
$$\\sphericalangle DAE = 90^\\circ - 60^\\circ = 30^\\circ$$
Mivel a négyzet oldalai és a szabályos háromszög oldalai egyenlők ($AD = AB = AE$), az $\\triangle ADE$ **egyenlő szárú**, így:
$$\\sphericalangle ADE = \\sphericalangle AED = \\frac{180^\\circ - 30^\\circ}{2} = \\frac{150^\\circ}{2} = \\mathbf{75^\\circ}$$`,
      },
      {
        text: `**b) A $\\sphericalangle DEC$ szög kiszámítása kétféleképpen:**
*1. módszer ($\\triangle DEC$ háromszögben):* $\\sphericalangle EDC = 90^\\circ - 75^\\circ = 15^\\circ$, és ugyanígy $\\sphericalangle ECD = 15^\\circ$, ezért:
$$\\sphericalangle DEC = 180^\\circ - 2 \\cdot 15^\\circ = \\mathbf{150^\\circ}$$
*2. módszer ($E$ körüli teljes szög):* $\\sphericalangle AED = 75^\\circ$, $\\sphericalangle BEC = 75^\\circ$, $\\sphericalangle AEB = 60^\\circ$, tehát:
$$\\sphericalangle DEC = 360^\\circ - (75^\\circ + 75^\\circ + 60^\\circ) = 360^\\circ - 210^\\circ = \\mathbf{150^\\circ}$$ ✓`,
      },
    ],
    answer: `a) $\\sphericalangle ADE = 75^\\circ$; b) $\\sphericalangle DEC = 150^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Arányos háromszögszögek és külső szög egyenlettel',
    difficulty: 3,
    basedOn: 'Szögszámítás egyenlettel (ismeretlen x bevezetése és arányos szögek)',
    problem: `Egy háromszög két belső szögének aránya $2 : 5$, a harmadik csúcsnál lévő **külső szög** pedig $126^\\circ$. Határozd meg a háromszög mindhárom belső szögét!`,
    steps: [
      {
        text: `**1. Ismeretlen bevezetése az arányból:**
Legyen a két belső szög $\\alpha = 2x$ és $\\beta = 5x$.`,
      },
      {
        text: `**2. Egyenlet a külső szög tételével:**
A harmadik csúcsnál ($C$-nél) lévő külső szög egyenlő a két nem mellette fekvő belső szög összegével:
$$2x + 5x = 126^\\circ \\implies 7x = 126^\\circ \\implies x = 18^\\circ$$`,
      },
      {
        text: `**3. Mindhárom belső szög kiszámítása:**
- $\\alpha = 2 \\cdot 18^\\circ = \\mathbf{36^\\circ}$
- $\\beta = 5 \\cdot 18^\\circ = \\mathbf{90^\\circ}$ (derékszögű a háromszög!)
- $\\gamma = 180^\\circ - 126^\\circ = \\mathbf{54^\\circ}$
*(Ellenőrzés: $36^\\circ + 90^\\circ + 54^\\circ = 180^\\circ$. ✓)*`,
      },
    ],
    answer: `A háromszög belső szögei $36^\\circ$, $90^\\circ$ és $54^\\circ$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Szemmértékre vagy meg nem adott tulajdonságra hagyatkozás',
    wrong: `„Az ábrán a $CD$ szakasz úgy néz ki, mintha merőleges lenne $AB$-re, tehát $90^\\circ$-os.”`,
    why: `A központi felvételi ábrái **nem pontos méretűek**! Egy szög csak akkor $90^\\circ$-os, ha a szöveg leírja ($\\perp$), vagy az ábrán rajta van a derékszög-jelölés (negyedkörív + pont).`,
    right: `Csak azokat az egyenlőségeket és derékszögeket használd, amelyek a **szövegben** vagy a **jelöléseken** szerepelnek!`,
  },
  {
    type: 'mistake',
    title: 'A külső szöghöz rossz két belső szöget adnak össze',
    wrong: `„A $\\triangle ABC$ háromszög $C$-nél lévő külső szöge $\\sphericalangle ACB + \\sphericalangle ABC$.”`,
    why: `A külső szög tétele szerint a külső szög a **két nem mellette fekvő** belső szög összege — a közvetlenül mellette lévő $\\sphericalangle ACB$ a **mellékszöge**, nem az összeadandó tagja!`,
    right: `A $C$ csúcsnál lévő külső szög $\\sphericalangle ACD = \\sphericalangle BAC + \\sphericalangle ABC$.`,
  },
  {
    type: 'mistake',
    title: 'Körben elfelejtik, hogy minden sugár egyenlő',
    wrong: `„A feladat csak annyit mond, hogy $O$ a kör középpontja, és $\\sphericalangle OAB = 42^\\circ$ — ebből nem lehet tudni az $\\triangle OAB$ többi szögét!”`,
    why: `Mivel $A$ és $B$ is a körvonalon van, az $OA$ és $OB$ szakaszok a kör **sugarai**, tehát $OA = OB = r$! Ez minden körös feladatban rejtett, de garantált adat.`,
    right: `Körös feladatnál azonnal jelöld egyforma vonással az összes $O$-ból induló sugarat: $OA = OB \\implies \\sphericalangle OBA = 42^\\circ$ és $\\sphericalangle AOB = 96^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'Hárombetűs szögjelölésnél rossz csúcsot olvasnak le',
    wrong: `„Kiszámoltam, hogy $\\sphericalangle ABD = 30^\\circ$, és ezt írtam be az $\\sphericalangle ADB$ helyére.”`,
    why: `A hárombetűs szögjelölésben mindig a **középső betű** jelöli a szög csúcsát! Az $\\sphericalangle ABD$ a **$B$**, míg az $\\sphericalangle ADB$ a **$D$** csúcsnál lévő szög.`,
    right: `Mindig a középső betűre tedd az ujjad az ábrán, és nézd meg, melyik két szár indul ki abból a csúcsból!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés a 7. feladat végén',
    body: `Amikor végeztél egy összetett szöglánccal, ellenőrizd a végeredményt **egy másik háromszög vagy egyenesszög** segítségével! Például ha már minden részszöget kiszámoltál, nézd meg, hogy a legnagyobb háromszög három szöge tényleg $180^\\circ$-ot ad-e ki.`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'OH 8. osztályos 7. feladat minta — Szögfelező és merőleges szakasz',
    points: 4,
    problem: `Az ábrán vázolt $\\triangle ABC$ háromszögben $\\sphericalangle BAC = 58^\\circ$ és $\\sphericalangle ABC = 74^\\circ$. A $C$ csúcsból induló $CD$ szakasz a $\\sphericalangle ACB$ szög szögfelezője, a $CT$ szakasz pedig merőleges az $AB$ oldalra ($CT \\perp AB$). *(Az ábra csak tájékoztató jellegű vázlat, nem pontos méretű.)*
a) Hány fokos az $\\sphericalangle ACB$ szög?
b) Hány fokos az $\\sphericalangle ACD$ szög?
c) Hány fokos az $\\sphericalangle ADC$ szög?
d) Hány fokos a $\\sphericalangle DCT$ szög?`,
    figure: (
      <BisectorAndAltitudeAngleFigure
        alphaDeg={58}
        betaDeg={74}
        labelA="58°"
        labelB="74°"
        labelDCT="?"
        title="Felvételi 7. feladat vázlat"
      />
    ),
    steps: [
      {
        text: `**a)** A háromszög belső szögeinek összege $180^\\circ$:
$$\\sphericalangle ACB = 180^\\circ - 58^\\circ - 74^\\circ = \\mathbf{48^\\circ}$$`,
      },
      {
        text: `**b)** Mivel $CD$ az $\\sphericalangle ACB$ szög felezője, két egyenlő részre osztja:
$$\\sphericalangle ACD = 48^\\circ : 2 = \\mathbf{24^\\circ}$$`,
      },
      {
        text: `**c)** Az $\\triangle ADC$ háromszög belső szögösszegéből:
$$\\sphericalangle ADC = 180^\\circ - 58^\\circ - 24^\\circ = \\mathbf{98^\\circ}$$`,
      },
      {
        text: `**d)** Az $\\triangle ATC$ derékszögű háromszögben $\\sphericalangle ACT = 90^\\circ - 58^\\circ = 32^\\circ$.
Így a $CD$ szögfelező és a $CT$ merőleges közötti szög:
$$\\sphericalangle DCT = 32^\\circ - 24^\\circ = \\mathbf{8^\\circ}$$`,
      },
    ],
    answer: `a) $48^\\circ$; b) $24^\\circ$; c) $98^\\circ$; d) $8^\\circ$.`,
    scoring: [
      `a) 1 pont az $\\sphericalangle ACB = 48^\\circ$ helyes kiszámításáért.`,
      `b) 1 pont a szögfelező alkalmazásáért ($\\sphericalangle ACD = 24^\\circ$).`,
      `c) 1 pont az $\\sphericalangle ADC = 98^\\circ$ szög meghatározásáért.`,
      `d) 1 pont a $\\sphericalangle DCT = 8^\\circ$ helyes kiszámításáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett 8. osztályos feladat — Párhuzamosok és egyenlő szárú háromszög',
    points: 5,
    problem: `Az ábrán az $e$ és $f$ egyenesek párhuzamosak ($e \\parallel f$). Az $A$ és $B$ pontok az $f$ egyenesen, a $C$ és $D$ pontok az $e$ egyenesen helyezkednek el. Az $\\triangle ABC$ háromszög egyenlő szárú: $AC = BC$, és $\\sphericalangle CAB = 65^\\circ$. Továbbá tudjuk, hogy $\\sphericalangle CDB = 38^\\circ$. *(Az ábra csak tájékoztató jellegű vázlat.)*
a) Hány fokos az $\\sphericalangle ACB$ szög?
b) Hány fokos a $\\sphericalangle BCD$ szög?
c) Hány fokos a $\\sphericalangle CBD$ szög?`,
    figure: (
      <ComplexAngleQuizFigure
        mode="parallel-chain"
        label1="65°"
        label2="38°"
        labelTarget="?"
        title="e ∥ f, AC = BC"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $AC = BC$, az $\\triangle ABC$ egyenlő szárú háromszögben az alapon fekvő szögek egyenlők:
$$\\sphericalangle CBA = \\sphericalangle CAB = 65^\\circ$$
A háromszög szögösszegéből:
$$\\sphericalangle ACB = 180^\\circ - 2 \\cdot 65^\\circ = \\mathbf{50^\\circ}$$`,
      },
      {
        text: `**b)** Mivel $e \\parallel f$, a $\\sphericalangle BCD$ és a $\\sphericalangle CBA$ szögek váltószögek, ezért egyenlők:
$$\\sphericalangle BCD = \\sphericalangle CBA = \\mathbf{65^\\circ}$$`,
      },
      {
        text: `**c)** A $\\triangle BCD$ háromszög két szöge már ismert ($65^\\circ$ és $38^\\circ$), így a harmadik szög:
$$\\sphericalangle CBD = 180^\\circ - 65^\\circ - 38^\\circ = \\mathbf{77^\\circ}$$
*(Ellenőrzés a $B$ csúcsnál lévő egyenesszöggel: $65^\\circ + 77^\\circ + 38^\\circ = 180^\\circ$. ✓)*`,
      },
    ],
    answer: `a) $50^\\circ$; b) $65^\\circ$; c) $77^\\circ$.`,
    scoring: [
      `a) 2 pont: 1 pont az alapon fekvő szög ($65^\\circ$) felismeréséért, 1 pont az $\\sphericalangle ACB = 50^\\circ$ értékért.`,
      `b) 1 pont a váltószög ($\\sphericalangle BCD = 65^\\circ$) helyes megállapításáért.`,
      `c) 2 pont: 1 pont a $\\triangle BCD$ szögösszegének felírásáért, 1 pont a $\\sphericalangle CBD = 77^\\circ$ végeredményért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a szögszámítási eszköztárat, a Z/F/U-szögeket, a körsugaras vagy a négyzetbe rajzolt háromszöges trükköket? Térj vissza a Tananyag fülre!`,
  },
];
