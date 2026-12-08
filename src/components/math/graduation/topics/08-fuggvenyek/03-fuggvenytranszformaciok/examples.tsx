import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsOuterTransformGraph,
  AxisReflectionsGraph,
  HorizontalShiftGraph,
  HorizontalStretchSinGraph,
  ParabolaVertexFormGraph,
  TransformOrderFactoringGraph,
  VerticalStretchGraph,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.3 Függvénytranszformációk – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const fuggvenytranszformaciokExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Külső és belső művelet szétválasztása egy pont képén',
    difficulty: 1,
    basedOn: 'Függvénytranszformáció fogalma: belső és külső műveletek',
    problem:
      'Az $f$ függvény grafikonja áthalad a $P(3; -2)$ ponton. Melyik ponton halad át biztosan a) a $g(x) = f(x) + 5$, b) a $h(x) = f(x - 4)$ függvény grafikonja?',
    steps: [
      {
        text: '**Kiindulás:** a $P(3; -2)$ pont azt jelenti, hogy $f(3) = -2$.',
      },
      {
        text: '**a) Külső művelet ($+5$):** az $x$-koordináta marad $3$, az $y$-koordináta $5$-tel nő: $g(3) = f(3) + 5 = -2 + 5 = 3$. A kép pont: $(3; 3)$.',
      },
      {
        text: '**b) Belső művelet ($x - 4$):** olyan $x$-et keresünk, amelyre a zárójel belseje $3$: $x - 4 = 3 \\Rightarrow x = 7$. Ekkor $h(7) = f(7 - 4) = f(3) = -2$. A kép pont: $(7; -2)$.',
      },
      {
        text: '**Ellenőrzés:** belső $-4$ jobbra $4$-gyel tol ($3 + 4 = 7$), az $y$ változatlan ($-2$). ✓',
      },
    ],
    answer: 'a) $(3; 3)$; b) $(7; -2)$.',
  },
  {
    type: 'example',
    title: 'Exponenciális függvény függőleges eltolása és aszimptotája',
    difficulty: 1,
    basedOn: 'Függőleges eltolás: f(x) + c',
    problem:
      'Adja meg az $f(x) = 2^x - 4$ függvény vízszintes aszimptotáját, értékkészletét, $y$-tengelymetszetét és zérushelyét!',
    steps: [
      {
        text: '**Transzformáció azonosítása:** a $2^x$ alapfüggvényt $4$ egységgel **lefelé** toljuk ($c = -4$).',
      },
      {
        text: '**Aszimptota és értékkészlet:** $2^x > 0$ minden valós $x$-re, ezért $2^x - 4 > -4$. A vízszintes aszimptota az **$y = -4$** egyenes, az értékkészlet pedig **$]-4; +\\infty[$**.',
      },
      {
        text: '**$y$-tengelymetszet ($x = 0$):** $f(0) = 2^0 - 4 = 1 - 4 = -3$, tehát a $(0; -3)$ pont.',
      },
      {
        text: '**Zérushely ($f(x) = 0$):** $2^x - 4 = 0 \\Rightarrow 2^x = 4 = 2^2 \\Rightarrow x = 2$. Ellenőrzés: $f(2) = 2^2 - 4 = 0$. ✓',
      },
    ],
    answer: 'Aszimptota: $y = -4$; értékkészlet: $]-4; +\\infty[$; $y$-tengelymetszet: $(0; -3)$; zérushely: $x = 2$.',
  },
  {
    type: 'example',
    title: 'Eltolt négyzetgyökfüggvény kezdőpontja és értelmezési tartománya',
    difficulty: 1,
    basedOn: 'Vízszintes eltolás: f(x + c) és f(x − u)',
    problem:
      'Milyen eltolással kapjuk a $g(x) = \\sqrt{x + 3} - 2$ függvény grafikonját a $\\sqrt{x}$ alapfüggvényből? Adja meg $g$ értelmezési tartományát, értékkészletét és zérushelyét!',
    figure: <HorizontalShiftGraph />,
    steps: [
      {
        text: '**Eltolások leolvasása:** a gyökjel alatt $x + 3 = 0 \\Rightarrow x = -3$ (**balra $3$ egység**), kívül $-2$ (**lefelé $2$ egység**). Az eredeti $(0; 0)$ kezdőpont a $(-3; -2)$ pontba kerül.',
      },
      {
        text: '**Értelmezési tartomány:** $x + 3 \\ge 0 \\Rightarrow x \\ge -3$, azaz $D_g = [-3; +\\infty[$.',
      },
      {
        text: '**Értékkészlet:** mivel $\\sqrt{x + 3} \\ge 0$, ezért $g(x) \\ge -2$, azaz $R_g = [-2; +\\infty[$.',
      },
      {
        text: '**Zérushely:** $\\sqrt{x + 3} - 2 = 0 \\Rightarrow \\sqrt{x + 3} = 2 \\Rightarrow x + 3 = 4 \\Rightarrow x = 1$. Ellenőrzés: $g(1) = \\sqrt{1 + 3} - 2 = 2 - 2 = 0$. ✓',
      },
    ],
    answer: 'Balra $3$, lefelé $2$ egység eltolás; $D_g = [-3; +\\infty[$, $R_g = [-2; +\\infty[$, zérushely $x = 1$.',
  },
  {
    type: 'example',
    title: 'Függőlegesen nyújtott abszolútérték-függvény képlete és zérushelyei',
    difficulty: 2,
    basedOn: 'Függőleges nyújtás és összenyomás: c · f(x)',
    problem:
      'Az $f(x) = |x|$ függvényt függőlegesen $3$-szorosára nyújtjuk, majd $1$ egységgel jobbra és $6$ egységgel lefelé toljuk. Írja fel a kapott $g$ függvény képletét, és számítsa ki a zérushelyeit!',
    figure: <VerticalStretchGraph />,
    steps: [
      {
        text: '**Lépésenkénti képletépítés:** függőleges nyújtás $3$-szorosára: $3|x|$. Jobbra $1$ egység: $3|x - 1|$. Lefelé $6$ egység: $g(x) = 3|x - 1| - 6$.',
      },
      {
        text: '**Töréspont ellenőrzése:** $x = 1$-nél $g(1) = 3|0| - 6 = -6$, tehát a töréspont valóban $(1; -6)$.',
      },
      {
        text: '**Zérushelyek ($g(x) = 0$):** $3|x - 1| - 6 = 0 \\Rightarrow |x - 1| = 2$, ahonnan $x - 1 = 2 \\Rightarrow x_1 = 3$ vagy $x - 1 = -2 \\Rightarrow x_2 = -1$.',
      },
      {
        text: '**Ellenőrzés:** $g(3) = 3|2| - 6 = 0$ és $g(-1) = 3|-2| - 6 = 0$. ✓',
      },
    ],
    answer: '$g(x) = 3|x - 1| - 6$; zérushelyei $x_1 = -1$ és $x_2 = 3$.',
  },
  {
    type: 'example',
    title: 'Másodfokú függvény átalakítása csúcspontos alakra',
    difficulty: 2,
    basedOn: 'Több alapszintű transzformáció együtt: a parabola csúcspontos alakja',
    problem:
      'Alakítsa csúcspontos alakra az $f(x) = -2x^2 + 12x - 13$ másodfokú függvényt! Adja meg a csúcspontját, szimmetriatengelyét és értékkészletét!',
    figure: <ParabolaVertexFormGraph />,
    steps: [
      {
        text: '**1. Főegyüttható kiemelése az első két tagból:** $f(x) = -2(x^2 - 6x) - 13$.',
      },
      {
        text: '**2. Teljes négyzetté kiegészítés:** $x^2 - 6x = (x - 3)^2 - 9$. Helyettesítsük vissza: $f(x) = -2\\big((x - 3)^2 - 9\\big) - 13$.',
      },
      {
        text: '**3. Zárójelbontás:** $f(x) = -2(x - 3)^2 + 18 - 13 = -2(x - 3)^2 + 5$.',
      },
      {
        text: '**4. Tulajdonságok leolvasása:** csúcspont $C(3; 5)$, szimmetriatengely $x = 3$; mivel $a = -2 < 0$, a parabola lefelé nyílik, maximuma $5$, értékkészlete $]-\\infty; 5]$. Ellenőrzés: $f(3) = -2 \\cdot 9 + 36 - 13 = 5$. ✓',
      },
    ],
    answer: '$f(x) = -2(x - 3)^2 + 5$; csúcspont $C(3; 5)$, szimmetriatengely $x = 3$, értékkészlet $]-\\infty; 5]$.',
  },
  {
    type: 'example',
    title: 'Képlet meghatározása csúcspontból és egy pontból',
    difficulty: 2,
    basedOn: 'Képlet és grafikon összekapcsolása alapfüggvényeknél',
    problem:
      'Egy parabola csúcspontja $C(-2; 4)$, és áthalad az $A(0; -4)$ ponton. Határozza meg a függvény hozzárendelési szabályát!',
    steps: [
      {
        text: '**1. Csúcspontos alak felírása:** $C(u; v) = (-2; 4)$ miatt $f(x) = a(x - (-2))^2 + 4 = a(x + 2)^2 + 4$.',
      },
      {
        text: '**2. Az $a$ paraméter kiszámítása:** helyettesítsük be az $A(0; -4)$ pontot ($x = 0$, $y = -4$): $-4 = a(0 + 2)^2 + 4 \\Rightarrow -4 = 4a + 4 \\Rightarrow 4a = -8 \\Rightarrow a = -2$.',
      },
      {
        text: '**3. Képlet felírása és ellenőrzése:** $f(x) = -2(x + 2)^2 + 4$. Ellenőrzés: $f(-2) = 4$ (csúcs) és $f(0) = -2 \\cdot 4 + 4 = -4$. ✓',
      },
    ],
    answer: '$f(x) = -2(x + 2)^2 + 4$ (kibontva: $f(x) = -2x^2 - 8x - 4$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Tengelyes tükrözések képlete és pontképei',
    difficulty: 2,
    basedOn: 'Tükrözések a tengelyekre: −f(x) és f(−x)',
    problem:
      'Adott az $f(x) = \\log_2(x - 1) + 3$ függvény. Írja fel a) az $x$-tengelyre, b) az $y$-tengelyre tükrözött függvény képletét, és adja meg mindkettő értelmezési tartományát és aszimptotáját!',
    figure: <AxisReflectionsGraph />,
    steps: [
      {
        text: '**Kiindulás:** $f(x) = \\log_2(x - 1) + 3$ értelmezési tartománya $x > 1$, függőleges aszimptotája $x = 1$.',
      },
      {
        text: '**a) Tükrözés az $x$-tengelyre ($g(x) = -f(x)$):** a teljes képlet elé mínuszjel kerül: $g(x) = -\\big(\\log_2(x - 1) + 3\\big) = -\\log_2(x - 1) - 3$. Az értelmezési tartomány és az aszimptota **nem változik**: $D_g = ]1; +\\infty[$, aszimptota $x = 1$.',
      },
      {
        text: '**b) Tükrözés az $y$-tengelyre ($h(x) = f(-x)$):** minden $x$ helyére $(-x)$ kerül: $h(x) = \\log_2(-x - 1) + 3$. Értelmezési tartomány: $-x - 1 > 0 \\Rightarrow x < -1$, azaz $D_h = ]-\\infty; -1[$, aszimptota $x = -1$.',
      },
      {
        text: '**Ellenőrzés egy ponttal:** $f(2) = \\log_2 1 + 3 = 3$. Ekkor $g(2) = -3$ ($x$-tengelyes tükörkép), és $h(-2) = \\log_2(2 - 1) + 3 = 3$ ($y$-tengelyes tükörkép). ✓',
      },
    ],
    answer: 'a) $g(x) = -\\log_2(x - 1) - 3$, $D_g = ]1; +\\infty[$, $x = 1$; b) $h(x) = \\log_2(-x - 1) + 3$, $D_h = ]-\\infty; -1[$, $x = -1$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Trigonometrikus függvény periódusa és értékkészlete',
    difficulty: 2,
    basedOn: 'Vízszintes nyújtás és összenyomás: f(c · x)',
    problem:
      'Határozza meg a $g(x) = 3\\cos\\!\\left(\\dfrac{x}{2}\\right) - 1$ függvény legkisebb pozitív periódusát, értékkészletét, valamint egy maximum- és egy minimumhelyét!',
    figure: <HorizontalStretchSinGraph />,
    steps: [
      {
        text: '**1. Periódus:** a belső szorzó $c = \\dfrac{1}{2}$ (vízszintes nyújtás $2$-szeresére). A koszinusz alapperiódusa $2\\pi$, így $T_g = \\dfrac{2\\pi}{1/2} = 4\\pi$.',
      },
      {
        text: '**2. Értékkészlet:** mivel $-1 \\le \\cos\\!\\left(\\frac{x}{2}\\right) \\le 1$, szorozzunk $3$-mal: $-3 \\le 3\\cos\\!\\left(\\frac{x}{2}\\right) \\le 3$, majd vonjunk ki $1$-et: $-4 \\le g(x) \\le 2$. Tehát $R_g = [-4; 2]$.',
      },
      {
        text: '**3. Szélsőértékhelyek:** maximum ($y = 2$) akkor van, ha $\\cos\\!\\left(\\frac{x}{2}\\right) = 1$, például $\\frac{x}{2} = 0 \\Rightarrow x = 0$. Minimum ($y = -4$) akkor van, ha $\\cos\\!\\left(\\frac{x}{2}\\right) = -1$, például $\\frac{x}{2} = \\pi \\Rightarrow x = 2\\pi$.',
      },
      {
        text: '**Ellenőrzés:** $g(0) = 3 \\cdot 1 - 1 = 2$ és $g(2\\pi) = 3 \\cdot (-1) - 1 = -4$. ✓',
      },
    ],
    answer: '$T_g = 4\\pi$; $R_g = [-4; 2]$; maximumhely pl. $x = 0$ (értéke $2$), minimumhely pl. $x = 2\\pi$ (értéke $-4$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres egyenlet megoldásszáma |f(x)| grafikonnal',
    difficulty: 3,
    basedOn: 'Abszolútérték-transzformáció: |f(x)| és f(|x|)',
    problem:
      'A $k$ valós paraméter függvényében hány valós megoldása van a $|2^x - 4| = k$ egyenletnek?',
    figure: <AbsOuterTransformGraph />,
    steps: [
      {
        text: '**1. A belső $f(x) = 2^x - 4$ grafikonja:** szigorúan növekvő görbe, vízszintes aszimptotája $y = -4$, zérushelye $x = 2$ (mert $2^2 - 4 = 0$). Tehát $x < 2$ esetén $f(x) \\in ]-4; 0[$, és $x \\ge 2$ esetén $f(x) \\in [0; +\\infty[$.',
      },
      {
        text: '**2. A $|f(x)|$ felhajtás:** az $x \\ge 2$ ág változatlan (innen $0$-tól $+\\infty$-ig nő). Az $x < 2$ negatív ág ($]-4; 0[$) felhajlik az $x$-tengelyre: most $x \\to -\\infty$ esetén alulról tart az **$y = 4$** vízszintes aszimptotához, és $x = 2$-nél eléri a $0$-t!',
      },
      {
        text: '**3. Metszéspontok az $y = k$ vízszintes egyenessel:**\n- $k < 0$: $0$ metszéspont.\n- $k = 0$: $1$ metszéspont ($x = 2$).\n- $0 < k < 4$: $2$ metszéspont (egy a felhajtott bal ágon, egy a jobb ágon).\n- $k \\ge 4$: $1$ metszéspont (mivel a bal ág soha nem éri el a $4$-et, csak a jobb ág metszi az $y = k$ egyenest!).',
      },
      {
        text: '**Ellenőrzés $k = 4$-re:** $|2^x - 4| = 4 \\Rightarrow 2^x - 4 = 4$ ($x = 3$) vagy $2^x - 4 = -4 \\Rightarrow 2^x = 0$ (nincs megoldás). Valóban pontosan $1$ megoldás! ✓',
      },
    ],
    answer: '$k < 0$: $0$ megoldás; $k = 0$ vagy $k \\ge 4$: $1$ megoldás; $0 < k < 4$: $2$ megoldás.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Összetett transzformáció felbontása kiemeléssel',
    difficulty: 3,
    basedOn: 'Több transzformáció helyes sorrendje és kiemelés',
    problem:
      'Írja le lépésről lépésre, milyen transzformációkkal kapjuk a $g(x) = -2\\sqrt{3x - 6} + 4$ függvény grafikonját az $f(x) = \\sqrt{x}$ alapfüggvényből! Adja meg a $(4; 2)$ pont képét!',
    figure: <TransformOrderFactoringGraph />,
    steps: [
      {
        text: '**1. Kiemelés a gyökjel alatt:** $3x - 6 = 3(x - 2)$, így $g(x) = -2\\sqrt{3(x - 2)} + 4$.',
      },
      {
        text: '**2. Transzformációk sorrendje:**\n1) Vízszintes összenyomás $\\frac{1}{3}$-szorosára: $\\sqrt{x} \\to \\sqrt{3x}$.\n2) Vízszintes eltolás jobbra $2$ egységgel: $\\to \\sqrt{3(x - 2)}$.\n3) Függőleges nyújtás $2$-szeresére és tükrözés az $x$-tengelyre: $\\to -2\\sqrt{3(x - 2)}$.\n4) Függőleges eltolás felfelé $4$ egységgel: $\\to -2\\sqrt{3(x - 2)} + 4$.',
      },
      {
        text: '**3. A $(4; 2)$ pont képe a pontleképezéssel:** $(x; y) \\mapsto \\left(\\frac{x}{3} + 2;\\ -2y + 4\\right)$. Behelyettesítve: $x\' = \\frac{4}{3} + 2 = \\frac{10}{3}$, $y\' = -2 \\cdot 2 + 4 = 0$.',
      },
      {
        text: '**Ellenőrzés behelyettesítéssel:** $g\\!\\left(\\frac{10}{3}\\right) = -2\\sqrt{3 \\cdot \\frac{10}{3} - 6} + 4 = -2\\sqrt{4} + 4 = -4 + 4 = 0$. ✓',
      },
    ],
    answer: 'Összenyomás $\\frac{1}{3}$-ára ($x$-irány), jobbra $2$, nyújtás $2\\times$ és $x$-tengelyre tükrözés, felfelé $4$. A $(4; 2)$ pont képe $\\left(\\frac{10}{3};\\ 0\\right)$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Értelmezési tartomány és értékkészlet transzformált függvénynél',
    difficulty: 3,
    basedOn: 'Értelmezési tartomány, értékkészlet és tulajdonságok változása',
    problem:
      'Egy $f$ függvény értelmezési tartománya $D_f = [-4; 6]$, értékkészlete $R_f = [-2; 5]$. Határozza meg a $g(x) = 3 - 2f(2x - 2)$ függvény értelmezési tartományát és értékkészletét!',
    steps: [
      {
        text: '**1. Értelmezési tartomány ($D_g$):** a belső kifejezésnek $D_f$-be kell esnie: $-4 \\le 2x - 2 \\le 6$.',
      },
      {
        text: '**Egyenlőtlenség megoldása:** adjunk hozzá $2$-t: $-2 \\le 2x \\le 8$, majd osszunk $2$-vel: $-1 \\le x \\le 4$. Tehát $D_g = [-1; 4]$.',
      },
      {
        text: '**2. Értékkészlet ($R_g$):** tudjuk, hogy $-2 \\le f(2x - 2) \\le 5$. Szorozzunk $-2$-vel (az egyenlőtlenségi jelek megfordulnak!): $4 \\ge -2f(2x - 2) \\ge -10$, azaz $-10 \\le -2f(2x - 2) \\le 4$.',
      },
      {
        text: '**Hozzáadás ($+3$):** $-10 + 3 \\le 3 - 2f(2x - 2) \\le 4 + 3 \\Rightarrow -7 \\le g(x) \\le 7$. Tehát $R_g = [-7; 7]$. Ellenőrzés: ha $f = -2$, $g = 3 + 4 = 7$; ha $f = 5$, $g = 3 - 10 = -7$. ✓',
      },
    ],
    answer: '$D_g = [-1; 4]$, $R_g = [-7; 7]$.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Vízszintes eltolás fordított irányának eltévesztése: f(x − 3) balra tolása',
    wrong: '„Az $f(x - 3)$ képletben mínusz $3$ van, ezért a grafikont $3$ egységgel balra toljuk.”',
    why: 'A belső művelet az $x$-tengely mentén **ellenkező irányban** hat: az $(x - 3)^2$ kifejezés nem $x = -3$-nál, hanem $x = +3$-nál lesz nulla, tehát a csúcspont jobbra került!',
    right: '$f(x - 3)$ **jobbra $3$**, $f(x + 3)$ **balra $3$** egységgel tolja a grafikont. Mindig kérdezd meg: mitől lesz nulla a zárójel belseje?',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Vízszintes szorzás összekeverése: f(2x) nyújtása összenyomás helyett',
    wrong: '„A $\\sin(2x)$ függvényben $2$-vel szorzunk, ezért a grafikont vízszintesen $2$-szeresére nyújtjuk, periódusa $4\\pi$.”',
    why: 'A $2x$ belső szorzás **felére gyorsítja** az $x$ változását: a $\\sin(2x)$ már $x = \\pi$-nél megtesz egy teljes periódust ($2\\pi$-t), tehát **összenyomódik** az $y$-tengely felé!',
    right: '$f(c \\cdot x)$ esetén az $x$-koordináták **$\\dfrac{1}{c}$-szeresükre** változnak: $c > 1$ összenyomás ($T = \\frac{2\\pi}{2} = \\pi$), $0 < c < 1$ nyújtás.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'A −f(x) és az f(−x) tükrözés felcserélése',
    wrong: '„A $-f(x)$ az $y$-tengelyre, az $f(-x)$ pedig az $x$-tengelyre tükrözi a grafikont.”',
    why: 'Ha $y$-t cseréljük $-y$-ra (külső mínusz: $-f(x)$), akkor a pont függőlegesen ugrik át az **$x$-tengely** túloldalára! Ha $x$-et cseréljük $-x$-re (belső mínusz: $f(-x)$), akkor vízszintesen ugrik át az **$y$-tengely** túloldalára.',
    right: '**$-f(x)$ → $x$-tengelyre tükrözés** (külső = függőleges), **$f(-x)$ → $y$-tengelyre tükrözés** (belső = vízszintes).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Az |f(x)| transzformációnál a pozitív rész megváltoztatása',
    wrong: '„A $|f(x)|$ grafikonjánál az egész görbét tükrözzük az $x$-tengelyre, vagy a bal oldalt is töröljük.”',
    why: 'Pozitív szám abszolútértéke önmaga ($|5| = 5$), ezért ahol $f(x) \\ge 0$, ott $|f(x)| = f(x)$ — egyetlen pont sem mozdul el! A bal oldal törlése pedig az $f(|x|)$, nem a $|f(x)|$ szabálya.',
    right: '**$|f(x)|$-nél** az $x$-tengely feletti rész **érintetlenül marad**, és **csak az $x$-tengely alatti** ($y < 0$) részt hajtjuk fel tükrözéssel.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'A kiemelés elfelejtése: f(2x − 6) eltolásának 6-nak vélése 3 helyett',
    wrong: '„Az $f(2x - 6)$ grafikonját úgy kapjuk, hogy $f(x)$-et vízszintesen összenyomjuk felére, majd jobbra toljuk $6$ egységgel.”',
    why: 'Ha $f(2x)$-et jobbra tolod $6$-tal, akkor $x$ helyére $(x - 6)$ kerül, ami $f(2(x - 6)) = f(2x - 12)$-t ad, nem $f(2x - 6)$-ot!',
    right: '**Mindig emeld ki $x$ együtthatóját:** $f(2x - 6) = f\\big(2(x - 3)\\big)$. Tehát összenyomás felére, majd **jobbra $3$** egységgel! (Ellenőrzés: $2 \\cdot 3 - 6 = 0$. ✓)',
  },

  // ── 4 érettségi feladat (2 KOZEP + 2 EMELT, OH pontozással) ──
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Eltolt parabola csúcspontja és zérushelyei',
    points: 4,
    problem:
      'Adott az $f(x) = (x - 3)^2 - 4$ függvény a valós számok halmazán. a) Adja meg a függvény grafikonjának csúcspontját és a függvény értékkészletét! b) Számítsa ki az $f$ függvény zérushelyeit!',
    steps: [
      {
        text: '**a) Csúcspont és értékkészlet:** a csúcspontos alakból $u = 3$, $v = -4$, $a = 1 > 0$. A csúcspont $C(3; -4)$, és mivel a parabola felfelé nyílik, az értékkészlet $[-4; +\\infty[$.',
      },
      {
        text: '**b) Zérushelyek ($f(x) = 0$):** $(x - 3)^2 - 4 = 0 \\Rightarrow (x - 3)^2 = 4$, ahonnan $x - 3 = 2$ vagy $x - 3 = -2$.',
      },
      {
        text: '**Gyökök és ellenőrzés:** $x_1 = 5$, $x_2 = 1$. Ellenőrzés: $f(5) = 2^2 - 4 = 0$ és $f(1) = (-2)^2 - 4 = 0$. ✓',
      },
    ],
    answer: 'a) Csúcspont: $C(3; -4)$, értékkészlet: $[-4; +\\infty[$; b) zérushelyek: $x_1 = 1$ és $x_2 = 5$.',
    scoring: [
      'a) A $C(3; -4)$ csúcspont helyes megadása: **1 pont**.',
      'a) A $[-4; +\\infty[$ értékkészlet helyes megadása: **1 pont**.',
      'b) Az $(x - 3)^2 = 4$ egyenlet felírása és megoldása: **1 pont**.',
      'b) Mindkét zérushely ($x_1 = 1$, $x_2 = 5$) helyes megadása: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Transzformált abszolútérték- és másodfokú függvény',
    points: 12,
    problem:
      'Adottak a valós számok halmazán értelmezett $f(x) = -\\dfrac{1}{2}(x - 2)^2 + 3$ és $g(x) = |x - 2| - 1$ függvények.\n\n**a)** Írja le, milyen transzformációkkal kapható meg $f$ grafikonja az $x^2$ alapfüggvény grafikonjából, és adja meg $f$ maximumának helyét és értékét!\n**b)** Határozza meg $g$ zérushelyeit és értékkészletét!\n**c)** Számítással határozza meg az $f$ és $g$ függvények grafikonjainak közös pontjait!',
    steps: [
      {
        text: '**a) Transzformációk ($x^2 \\to f(x)$):** 1) jobbra tolás $2$ egységgel ($(x - 2)^2$); 2) függőleges összenyomás felére és tükrözés az $x$-tengelyre ($-\\frac{1}{2}(x - 2)^2$); 3) felfelé tolás $3$ egységgel ($+3$). Maximumhelye $x = 2$, maximumértéke $3$.',
      },
      {
        text: '**b) A $g(x) = |x - 2| - 1$ vizsgálata:** töréspontja $(2; -1)$, felfelé nyíló V-alak, ezért értékkészlete $[-1; +\\infty[$. Zérushelyei: $|x - 2| = 1 \\Rightarrow x - 2 = 1$ vagy $x - 2 = -1$, tehát $x_1 = 3$ és $x_2 = 1$.',
      },
      {
        text: '**c) Közös pontok egyenlete ($f(x) = g(x)$):** $-\\dfrac{1}{2}(x - 2)^2 + 3 = |x - 2| - 1$. Vezessük be a $t = |x - 2| \\ge 0$ új ismeretlent (ekkor $(x - 2)^2 = t^2$)!',
      },
      {
        text: '**Másodfokú egyenlet $t$-re:** $-\\dfrac{1}{2}t^2 + 3 = t - 1$. Szorozzunk $-2$-vel: $t^2 - 6 = -2t + 2 \\Rightarrow t^2 + 2t - 8 = 0 \\Rightarrow (t + 4)(t - 2) = 0$. Mivel $t \\ge 0$, csak a $t = 2$ megoldás jöhet szóba ($t = -4$ kizárva).',
      },
      {
        text: '**Visszahelyettesítés:** $|x - 2| = 2 \\Rightarrow x - 2 = 2$ vagy $x - 2 = -2$, ahonnan $x_1 = 4$ és $x_2 = 0$. Mindkét pontban $y = |x - 2| - 1 = 2 - 1 = 1$.',
      },
      {
        text: '**Ellenőrzés:** $f(4) = -\\frac{1}{2}(4 - 2)^2 + 3 = -2 + 3 = 1 = g(4)$ és $f(0) = -\\frac{1}{2}(0 - 2)^2 + 3 = 1 = g(0)$. ✓',
      },
    ],
    answer: 'a) Jobbra $2$, függőleges összenyomás felére és $x$-tengelyre tükrözés, felfelé $3$; max. hely $x = 2$, max. érték $3$; b) $R_g = [-1; +\\infty[$, zérushelyek $1$ és $3$; c) $(0; 1)$ és $(4; 1)$.',
    scoring: [
      'a) A transzformációk helyes megnevezése: **3 pont** (eltolások + nyújtás/tükrözés).',
      'a) A maximum helyének ($x = 2$) és értékének ($3$) megadása: **1 pont**.',
      'b) $g$ értékkészletének ($[-1; +\\infty[$) és két zérushelyének ($1$, $3$) meghatározása: **3 pont**.',
      'c) Az $f(x) = g(x)$ egyenlet felírása és $t = |x - 2|$ helyettesítés (vagy esetszétválasztás): **2 pont**.',
      'c) A pozitív $t = 2$ gyök kiválasztása (a negatív $t = -4$ kizárása): **1 pont**.',
      'c) Mindkét metszéspont ($(0; 1)$ és $(4; 1)$) pontos megadása: **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Az |x² − 4x + 3| függvény és paraméteres egyenlet (2024-es típus)',
    points: 15,
    problem:
      'Tekintsük a valós számok halmazán értelmezett $g(x) = |x^2 - 4x + 3|$ függvényt.\n\n**a)** Alakítsa csúcspontos alakra az $f(x) = x^2 - 4x + 3$ függvényt, határozza meg zérushelyeit, majd írja le, hogyan kapjuk meg $g$ grafikonját $f$ grafikonjából!\n**b)** Adja meg $g$ értékkészletét, monotonitási intervallumait és lokális szélsőértékeit!\n**c)** A $k$ valós paraméter függvényében adja meg, hány valós megoldása van a $g(x) = k$ egyenletnek!\n**d)** Oldja meg a $g(x) = x - 1$ egyenletet a valós számok halmazán!',
    steps: [
      {
        text: '**a) Csúcspontos alak és zérushelyek:** $f(x) = x^2 - 4x + 3 = (x - 2)^2 - 1$. Csúcspontja $(2; -1)$. Zérushelyei: $(x - 2)^2 = 1 \\Rightarrow x_1 = 1$, $x_2 = 3$. A $g(x) = |f(x)|$ grafikonját úgy kapjuk, hogy $f$ grafikonjának az $x$-tengely feletti ($x \\le 1$ és $x \\ge 3$) részeit meghagyjuk, az $x$-tengely alatti ($1 < x < 3$) részt pedig tükrözzük az $x$-tengelyre. A $(2; -1)$ csúcs a $(2; 1)$ pontba kerül.',
      },
      {
        text: '**b) Jellemzés:** értékkészlet $R_g = [0; +\\infty[$. Szigorúan csökkenő a $]-\\infty; 1]$ és a $[2; 3]$ intervallumokon; szigorúan növekvő az $[1; 2]$ és a $[3; +\\infty[$ intervallumokon. Abszolút (és lokális) minimuma $0$ az $x = 1$ és $x = 3$ helyeken; lokális maximuma $1$ az $x = 2$ helyen.',
      },
      {
        text: '**c) A $g(x) = k$ egyenlet megoldásszáma:**\n- $k < 0$: **$0$ megoldás**;\n- $k = 0$: **$2$ megoldás** ($x = 1, 3$);\n- $0 < k < 1$: **$4$ megoldás**;\n- $k = 1$: **$3$ megoldás** ($x = 2$, valamint a két külső ág);\n- $k > 1$: **$2$ megoldás**.',
      },
      {
        text: '**d) A $|x^2 - 4x + 3| = x - 1$ egyenlet:** először kikötés: mivel a bal oldal $\\ge 0$, szükséges, hogy $x - 1 \\ge 0 \\Rightarrow x \\ge 1$.\n- **1. eset ($x^2 - 4x + 3 \\ge 0$, azaz $x = 1$ vagy $x \\ge 3$):** $x^2 - 4x + 3 = x - 1 \\Rightarrow x^2 - 5x + 4 = 0 \\Rightarrow (x - 1)(x - 4) = 0$. Mindkettő ($x_1 = 1$, $x_2 = 4$) teljesíti a feltételt!\n- **2. eset ($x^2 - 4x + 3 < 0$, azaz $1 < x < 3$):** $-(x^2 - 4x + 3) = x - 1 \\Rightarrow -x^2 + 4x - 3 = x - 1 \\Rightarrow x^2 - 3x + 2 = 0 \\Rightarrow (x - 1)(x - 2) = 0$. Ebből csak $x_3 = 2$ esik az $]1; 3[$ intervallumba.',
      },
      {
        text: '**Ellenőrzés behelyettesítéssel:** $x = 1$: $|0| = 0$ ✓; $x = 2$: $|-1| = 1$ ✓; $x = 4$: $|16 - 16 + 3| = 3 = 4 - 1$ ✓.',
      },
    ],
    answer: 'a) $f(x) = (x - 2)^2 - 1$, zérushelyek $1$ és $3$; b) $R_g = [0; +\\infty[$, lok. max. $(2; 1)$, absz. min. $(1; 0)$ és $(3; 0)$; c) $k < 0$: $0$; $k = 0$ vagy $k > 1$: $2$; $0 < k < 1$: $4$; $k = 1$: $3$; d) $x \\in \\{1;\\ 2;\\ 4\\}$.',
    scoring: [
      'a) Csúcspontos alak, zérushelyek és a $|f(x)|$ felhajtás pontos leírása: **3 pont**.',
      'b) Értékkészlet, monotonitási intervallumok és lokális szélsőértékek: **4 pont**.',
      'c) Mind az 5 eset ($k < 0$, $k = 0$, $0 < k < 1$, $k = 1$, $k > 1$) helyes megoldásszáma: **3 pont**.',
      'd) Az $x \\ge 1$ feltétel és a két eset ($x^2 - 4x + 3 \\ge 0$ ill. $< 0$) szétválasztása: **2 pont**.',
      'd) Mindkét másodfokú egyenlet megoldása, feltételek ellenőrzése és a 3 gyök ($1, 2, 4$): **3 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Összetett transzformáció trigonometrikus függvényen',
    points: 14,
    problem:
      'Adott a valós számok halmazán értelmezett $h(x) = -2\\sin\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1$ függvény.\n\n**a)** Kiemeléssel írja fel a függvényt $a \\cdot \\sin(b(x - u)) + v$ alakban, és sorolja fel a $\\sin x$ grafikonjából $h$ grafikonjához vezető transzformációkat!\n**b)** Határozza meg $h$ legkisebb pozitív periódusát és értékkészletét!\n**c)** Határozza meg a $h$ függvény összes zérushelyét a $[0; \\pi]$ intervallumon!',
    steps: [
      {
        text: '**a) Kiemelés:** $2x - \\dfrac{\\pi}{3} = 2\\!\\left(x - \\dfrac{\\pi}{6}\\right)$, tehát $h(x) = -2\\sin\\!\\left(2\\left(x - \\dfrac{\\pi}{6}\\right)\\right) + 1$.',
      },
      {
        text: '**a) Transzformációk sorrendje:** 1) vízszintes összenyomás felére ($\\sin(2x)$); 2) vízszintes eltolás jobbra $\\dfrac{\\pi}{6}$-dal; 3) függőleges nyújtás $2$-szeresére és tükrözés az $x$-tengelyre ($-2\\sin(\\dots)$); 4) függőleges eltolás felfelé $1$ egységgel ($+1$).',
      },
      {
        text: '**b) Periódus és értékkészlet:** a belső szorzó $b = 2$, így a legkisebb pozitív periódus $T = \\dfrac{2\\pi}{2} = \\pi$. Mivel $-1 \\le \\sin(\\dots) \\le 1$, szorozva $-2$-vel: $-2 \\le -2\\sin(\\dots) \\le 2$, hozzáadva $1$-et: $-1 \\le h(x) \\le 3$. Az értékkészlet $R_h = [-1; 3]$.',
      },
      {
        text: '**c) Zérushelyek ($h(x) = 0$):** $-2\\sin\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1 = 0 \\Rightarrow \\sin\\!\\left(2x - \\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$.',
      },
      {
        text: '**Trigonometrikus egyenlet megoldása:**\n1) $2x - \\dfrac{\\pi}{3} = \\dfrac{\\pi}{6} + 2k\\pi \\Rightarrow 2x = \\dfrac{\\pi}{2} + 2k\\pi \\Rightarrow x = \\dfrac{\\pi}{4} + k\\pi$.\n2) $2x - \\dfrac{\\pi}{3} = \\dfrac{5\\pi}{6} + 2k\\pi \\Rightarrow 2x = \\dfrac{7\\pi}{6} + 2k\\pi \\Rightarrow x = \\dfrac{7\\pi}{12} + k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**A $[0; \\pi]$ intervallumba eső gyökök ($k = 0$):** $x_1 = \\dfrac{\\pi}{4}$ és $x_2 = \\dfrac{7\\pi}{12}$. Ellenőrzés: $h(\\frac{\\pi}{4}) = -2\\sin(\\frac{\\pi}{6}) + 1 = -1 + 1 = 0$; $h(\\frac{7\\pi}{12}) = -2\\sin(\\frac{5\\pi}{6}) + 1 = -1 + 1 = 0$. ✓',
      },
    ],
    answer: 'a) $h(x) = -2\\sin(2(x - \\frac{\\pi}{6})) + 1$; b) $T = \\pi$, $R_h = [-1; 3]$; c) $x_1 = \\dfrac{\\pi}{4}$, $x_2 = \\dfrac{7\\pi}{12}$.',
    scoring: [
      'a) Helyes kiemelés ($2(x - \\frac{\\pi}{6})$): **2 pont**.',
      'a) A négy transzformáció helyes megnevezése és sorrendje: **3 pont**.',
      'b) A $T = \\pi$ periódus meghatározása: **1 pont**.',
      'b) A $[-1; 3]$ értékkészlet levezetése: **2 pont**.',
      'c) A $\\sin(2x - \\frac{\\pi}{3}) = \\frac{1}{2}$ egyenlet felírása és mindkét gyöksorozat megadása: **4 pont**.',
      'c) A $[0; \\pi]$ intervallumba eső két megoldás ($\\frac{\\pi}{4}$ és $\\frac{7\\pi}{12}$) kiválasztása: **2 pont**.',
    ],
  },
];
