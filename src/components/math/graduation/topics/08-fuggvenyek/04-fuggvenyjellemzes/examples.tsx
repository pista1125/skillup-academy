import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BoundednessFigure,
  ConvexityChordFigure,
  ExtremaPlaceVsValueFigure,
  MonotonicityIntervalsFigure,
  ParityComparisonFigure,
  PeriodicityFigure,
  ZerosAndSignFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.4 Függvények jellemzése – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const fuggvenyjellemzesExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Értelmezési tartomány és értékkészlet leolvasása grafikonról',
    difficulty: 1,
    basedOn: 'Értelmezési tartomány és értékkészlet leolvasása',
    problem:
      'Az alábbi grafikon egy $[-4; 5]$ intervallumon értelmezett, töröttvonalból álló $f$ függvényt mutat. Olvassa le a függvény értelmezési tartományát ($D_f$), értékkészletét ($R_f$) és az $f(0)$ helyettesítési értéket!',
    figure: <MonotonicityIntervalsFigure />,
    steps: [
      {
        text: '**1. Értelmezési tartomány ($D_f$):** vetítsük a grafikont az $x$-tengelyre! A bal oldali végpont $x = -4$ (teli pont), a jobb oldali végpont $x = 5$ (teli pont), közte nincs szakadás. Tehát $D_f = [-4; 5]$.',
      },
      {
        text: '**2. Értékkészlet ($R_f$):** vetítsük a grafikont az $y$-tengelyre! A legmélyebb pont $(-4; -2)$, a legmagasabb pontok a vízszintes szakaszon $y = 3$ magasságban vannak, és a folytonosság miatt minden köztes értéket felvesz. Tehát $R_f = [-2; 3]$.',
      },
      {
        text: '**3. $f(0)$ leolvasása:** az $x = 0$ hely a $[-1; 2]$ konstans szakaszba esik, ahol minden pont $y$-koordinátája $3$, így $f(0) = 3$.',
      },
    ],
    answer: '$D_f = [-4; 5]$, $R_f = [-2; 3]$, $f(0) = 3$.',
  },
  {
    type: 'example',
    title: 'Zérushelyek, y-tengelymetszet és előjelvizsgálat',
    difficulty: 1,
    basedOn: 'Zérushely, tengelymetszet és előjelvizsgálat',
    problem:
      'Határozza meg az $f(x) = x^2 - 2x - 8$ ($x \\in \\mathbb{R}$) függvény zérushelyeit, $y$-tengelymetszetét, és adja meg, mely $x$ értékekre pozitív, illetve negatív a függvény!',
    figure: <ZerosAndSignFigure />,
    steps: [
      {
        text: '**1. Zérushelyek:** oldjuk meg az $f(x) = 0$ egyenletet! $x^2 - 2x - 8 = 0 \\Rightarrow (x - 4)(x + 2) = 0$, innen $x_1 = -2$ és $x_2 = 4$. (Mindkettő eleme $D_f = \\mathbb{R}$-nek.)',
      },
      {
        text: '**2. $y$-tengelymetszet:** helyettesítsünk $x = 0$-t: $f(0) = 0^2 - 2 \\cdot 0 - 8 = -8$. A metszéspont tehát a $(0; -8)$ pont.',
      },
      {
        text: '**3. Előjelvizsgálat:** a főegyüttható $a = 1 > 0$, így a parabola felfelé nyílik. A két zérushely **között** az $x$-tengely alatt fut, kívül pedig fölötte: $f(x) < 0$, ha $x \\in (-2; 4)$; $f(x) > 0$, ha $x \\in (-\\infty; -2) \\cup (4; +\\infty)$.',
      },
    ],
    answer: 'Zérushelyek: $x_1 = -2$, $x_2 = 4$; $y$-tengelymetszet: $(0; -8)$; $f(x) > 0$, ha $x \\in (-\\infty; -2) \\cup (4; +\\infty)$, $f(x) < 0$, ha $x \\in (-2; 4)$.',
  },
  {
    type: 'example',
    title: 'Monotonitási intervallumok meghatározása képletből',
    difficulty: 1,
    basedOn: 'Monotonitás: növekedés, csökkenés, állandóság',
    problem:
      'Határozza meg a $g(x) = -|x - 3| + 4$ ($x \\in \\mathbb{R}$) függvény monotonitási intervallumait!',
    steps: [
      {
        text: '**1. Csúcspont megkeresése:** az abszolútérték argumentuma akkor nulla, ha $x - 3 = 0 \\Rightarrow x = 3$. A grafikon csúcspontja a $(3; 4)$ pont.',
      },
      {
        text: '**2. Nyílás iránya:** az abszolútérték előtti együttható $-1 < 0$, ezért a V-alak lefelé nyílik (fordított V, mint egy háztető).',
      },
      {
        text: '**3. Monotonitási intervallumok:** balról a csúcspontig emelkedik, utána süllyed. Mivel a függvény folytonos $x = 3$-nál, a $3$-at mindkét zárt intervallumba bevehetjük: $(-\\infty; 3]$-n szigorúan növekvő, $[3; +\\infty)$-en szigorúan csökkenő.',
      },
    ],
    answer: '$(-\\infty; 3]$-n szigorúan monoton növekvő, $[3; +\\infty)$-en szigorúan monoton csökkenő.',
  },
  {
    type: 'example',
    title: 'Szélsőérték helye és értéke zárt intervallumon',
    difficulty: 2,
    basedOn: 'Szélsőérték: helye és értéke, lokális és globális',
    problem:
      'Határozza meg az $f(x) = x^2 - 6x + 5$ függvény globális minimumának és globális maximumának helyét és értékét a $D_f = [1; 7]$ zárt intervallumon!',
    figure: <ExtremaPlaceVsValueFigure />,
    steps: [
      {
        text: '**1. Teljes négyzetté alakítás:** $f(x) = (x - 3)^2 - 9 + 5 = (x - 3)^2 - 4$. A parabola tengelypontja $x = 3$, amely **beletartozik** a $[1; 7]$ intervallumba.',
      },
      {
        text: '**2. Globális minimum:** mivel $(x - 3)^2 \\ge 0$ és $3 \\in [1; 7]$, a globális minimum helye $x = 3$, értéke $f(3) = -4$.',
      },
      {
        text: '**3. Globális maximum a végpontokon:** a parabola $x = 3$-tól balra csökkenő, jobbra növekvő, így a legnagyobb értéket valamelyik végpontban veszi fel! Számoljuk ki mindkettőt: $f(1) = (1 - 3)^2 - 4 = 0$; $f(7) = (7 - 3)^2 - 4 = 16 - 4 = 12$.',
      },
      {
        text: '**4. Összehasonlítás:** mivel $12 > 0$, a globális maximum helye $x = 7$, értéke $12$.',
      },
    ],
    answer: 'Globális minimum: helye $x = 3$, értéke $-4$. Globális maximum: helye $x = 7$, értéke $12$.',
  },
  {
    type: 'example',
    title: 'Négyzetgyök- és exponenciális függvény jellemzése',
    difficulty: 2,
    basedOn: 'Alapfüggvények jellemzése középszinten',
    problem:
      'Határozza meg a) az $f(x) = \\sqrt{x + 3} - 2$ függvény értelmezési tartományát, értékkészletét, zérushelyét és szélsőértékét; b) a $g(x) = \\left(\\dfrac{1}{2}\\right)^x - 4$ függvény értékkészletét, zérushelyét és monotonitását!',
    steps: [
      {
        text: '**a) Értelmezési tartomány és értékkészlet:** $x + 3 \\ge 0 \\Rightarrow D_f = [-3; +\\infty)$. Mivel $\\sqrt{x + 3} \\ge 0$, ezért $f(x) \\ge -2$, tehát $R_f = [-2; +\\infty)$.',
      },
      {
        text: '**a) Zérushely és szélsőérték:** $\\sqrt{x + 3} - 2 = 0 \\Rightarrow \\sqrt{x + 3} = 2 \\Rightarrow x + 3 = 4 \\Rightarrow x = 1$ (benne van $D_f$-ben). Mivel a függvény szigorúan növekvő, globális minimuma a kezdőpontban ($x = -3$) van, értéke $-2$; maximuma nincs.',
      },
      {
        text: '**b) Exponenciális függvény:** $D_g = \\mathbb{R}$. Mivel $\\left(\\dfrac{1}{2}\\right)^x > 0$ minden valós $x$-re, ezért $g(x) > -4$, így $R_g = (-4; +\\infty)$.',
      },
      {
        text: '**b) Zérushely és monotonitás:** $\\left(\\dfrac{1}{2}\\right)^x - 4 = 0 \\Rightarrow 2^{-x} = 2^2 \\Rightarrow -x = 2 \\Rightarrow x = -2$. Mivel az alap $0 < \\dfrac{1}{2} < 1$, a függvény a teljes $\\mathbb{R}$-en **szigorúan monoton csökkenő**.',
      },
    ],
    answer: 'a) $D_f = [-3; +\\infty)$, $R_f = [-2; +\\infty)$, zérushely: $x = 1$, minimum helye $x = -3$, értéke $-2$. b) $R_g = (-4; +\\infty)$, zérushely: $x = -2$, $\\mathbb{R}$-en szigorúan csökkenő.',
  },
  {
    type: 'example',
    title: 'Teljes középszintű jellemzés: eltolt hiperbola',
    difficulty: 2,
    basedOn: 'Teljes függvényjellemzés lépésről lépésre',
    problem:
      'Jellemezze középszinten a 6 alaptulajdonság mentén az $f(x) = \\dfrac{2}{x - 1} + 1$ függvényt a legbővebb értelmezési tartományán!',
    steps: [
      {
        text: '**1. Értelmezési tartomány ($D_f$):** a nevező nem lehet nulla, $x - 1 \\ne 0 \\Rightarrow D_f = \\mathbb{R} \\setminus \\{1\\}$.',
      },
      {
        text: '**2. Értékkészlet ($R_f$):** mivel $\\dfrac{2}{x - 1} \\ne 0$, a függvény az $1$ értéket sosem veszi fel, minden más valós értéket igen: $R_f = \\mathbb{R} \\setminus \\{1\\}$.',
      },
      {
        text: '**3. Zérushely és $y$-tengelymetszet:** $\\dfrac{2}{x - 1} + 1 = 0 \\Rightarrow \\dfrac{2}{x - 1} = -1 \\Rightarrow x - 1 = -2 \\Rightarrow x = -1$ (benne van $D_f$-ben). $y$-tengelymetszet: $f(0) = \\dfrac{2}{-1} + 1 = -1$, azaz $(0; -1)$.',
      },
      {
        text: '**4. Előjelvizsgálat:** $\\dfrac{2 + x - 1}{x - 1} = \\dfrac{x + 1}{x - 1}$. A számláló $-1$-nél, a nevező $1$-nél vált előjelet: $f(x) > 0$, ha $x \\in (-\\infty; -1) \\cup (1; +\\infty)$; $f(x) < 0$, ha $x \\in (-1; 1)$.',
      },
      {
        text: '**5–6. Monotonitás és szélsőérték:** az $1/x$ eltolt és pozitív számmal nyújtott képe, így **külön-külön** szigorúan csökkenő a $(-\\infty; 1)$ és az $(1; +\\infty)$ intervallumon (unió nélkül!). Szélsőértéke nincs.',
      },
    ],
    answer: '$D_f = R_f = \\mathbb{R} \\setminus \\{1\\}$; zérushely $x = -1$; $y$-metszet $(0; -1)$; $f > 0$: $(-\\infty; -1) \\cup (1; +\\infty)$, $f < 0$: $(-1; 1)$; külön-külön szig. csökkenő $(-\\infty; 1)$-en és $(1; +\\infty)$-en; szélsőértéke nincs.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paritás algebrai bizonyítása és cáfolata (emelt)',
    difficulty: 2,
    basedOn: 'Paritás: páros és páratlan függvények',
    problem:
      'Vizsgálja meg paritás szempontjából az alábbi függvényeket a legbővebb értelmezési tartományukon: a) $f(x) = \\dfrac{x^3 - x}{x^2 + 4}$; b) $g(x) = \\sqrt{9 - x^2}$; c) $h(x) = \\ln(x + 2)$!',
    figure: <ParityComparisonFigure />,
    steps: [
      {
        text: '**a) $f(x) = \\dfrac{x^3 - x}{x^2 + 4}$:** mivel $x^2 + 4 > 0$, ezért $D_f = \\mathbb{R}$, ami szimmetrikus az origóra. Számoljuk ki $f(-x)$-et: $f(-x) = \\dfrac{(-x)^3 - (-x)}{(-x)^2 + 4} = \\dfrac{-x^3 + x}{x^2 + 4} = -\\dfrac{x^3 - x}{x^2 + 4} = -f(x)$. Tehát $f$ **páratlan**.',
      },
      {
        text: '**b) $g(x) = \\sqrt{9 - x^2}$:** $9 - x^2 \\ge 0 \\Rightarrow D_g = [-3; 3]$, ami szimmetrikus az origóra. $g(-x) = \\sqrt{9 - (-x)^2} = \\sqrt{9 - x^2} = g(x)$. Tehát $g$ **páros**.',
      },
      {
        text: '**c) $h(x) = \\ln(x + 2)$:** $x + 2 > 0 \\Rightarrow D_h = (-2; +\\infty)$. Ez **nem szimmetrikus** az origóra (például $5 \\in D_h$, de $-5 \\notin D_h$), így $h$ **sem nem páros, sem nem páratlan**.',
      },
    ],
    answer: 'a) páratlan; b) páros; c) sem nem páros, sem nem páratlan ($D_h$ nem szimmetrikus).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Periodikus függvény periódusa és szélsőértékhelyei (emelt)',
    difficulty: 2,
    basedOn: 'Periodicitás és legkisebb pozitív periódus',
    problem:
      'Határozza meg az $f(x) = 4\\sin\\left(2x - \\dfrac{\\pi}{3}\\right) + 1$ ($x \\in \\mathbb{R}$) függvény legkisebb pozitív periódusát, értékkészletét és összes maximumhelyét!',
    figure: <PeriodicityFigure />,
    steps: [
      {
        text: '**1. Legkisebb pozitív periódus:** a $\\sin x$ periódusa $2\\pi$, az $x$ együtthatója $c = 2$, tehát $T = \\dfrac{2\\pi}{|2|} = \\pi$.',
      },
      {
        text: '**2. Értékkészlet:** mivel $-1 \\le \\sin\\left(2x - \\dfrac{\\pi}{3}\\right) \\le 1$, ezért $-4 + 1 \\le f(x) \\le 4 + 1$, azaz $R_f = [-3; 5]$. A globális maximum értéke $5$.',
      },
      {
        text: '**3. Maximumhelyek:** $f(x) = 5 \\Leftrightarrow \\sin\\left(2x - \\dfrac{\\pi}{3}\\right) = 1 \\Leftrightarrow 2x - \\dfrac{\\pi}{3} = \\dfrac{\\pi}{2} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**4. Rendezés $x$-re:** $2x = \\dfrac{5\\pi}{6} + 2k\\pi \\Rightarrow x = \\dfrac{5\\pi}{12} + k\\pi$ ($k \\in \\mathbb{Z}$). Látható, hogy a maximumhelyek valóban $T = \\pi$ távolságra ismétlődnek!',
      },
    ],
    answer: '$T = \\pi$; $R_f = [-3; 5]$; maximum értéke $5$, helyei $x = \\dfrac{5\\pi}{12} + k\\pi$ ($k \\in \\mathbb{Z}$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Korlátosság igazolása racionális függvénynél (emelt)',
    difficulty: 3,
    basedOn: 'Korlátosság: alsó és felső korlát',
    problem:
      'Igazolja, hogy az $f(x) = \\dfrac{6}{x^2 + 3} - 1$ ($x \\in \\mathbb{R}$) függvény korlátos! Adja meg a legnagyobb alsó korlátját és a legkisebb felső korlátját, és döntse el, van-e minimuma, illetve maximuma!',
    figure: <BoundednessFigure />,
    steps: [
      {
        text: '**1. Alsó becslés a nevezőre:** minden $x \\in \\mathbb{R}$ esetén $x^2 \\ge 0$, ezért $x^2 + 3 \\ge 3 > 0$.',
      },
      {
        text: '**2. A tört becslése:** pozitív számoknál a reciprok megfordítja a relációt: $0 < \\dfrac{1}{x^2 + 3} \\le \\dfrac{1}{3}$. Szorozzuk meg $6$-tal: $0 < \\dfrac{6}{x^2 + 3} \\le 2$.',
      },
      {
        text: '**3. Kivonunk $1$-et:** $-1 < f(x) \\le 1$ minden $x \\in \\mathbb{R}$ esetén. Tehát a függvény alulról korlátos (pl. $k = -1$) és felülről is korlátos (pl. $K = 1$), vagyis **korlátos**.',
      },
      {
        text: '**4. Szélsőértékek:** az $1$ értéket felveszi $x = 0$-nál ($f(0) = 6/3 - 1 = 1$), tehát van globális **maximuma** ($1$, ez a legkisebb felső korlát). A $-1$-et sosem éri el, de $x \\to \\pm\\infty$ esetén tetszőlegesen megközelíti, így $-1$ a legnagyobb alsó korlát, de **nincs minimuma**!',
      },
    ],
    answer: 'Korlátos ($-1 < f(x) \\le 1$); legnagyobb alsó korlát: $-1$ (nincs minimum); legkisebb felső korlát: $1$ (globális maximum $x = 0$-nál).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Konvexitás vizsgálata alapfüggvények és transzformációk segítségével (emelt)',
    difficulty: 2,
    basedOn: 'Konvexitás és konkávitás',
    problem:
      'Döntse el az alábbi függvényekről, hogy a saját értelmezési tartományukon alulról konvexek vagy alulról konkávak-e, és indokolja válaszát! a) $f(x) = 3 - 2^x$; b) $g(x) = \\log_{0{,}5}(x - 2)$; c) $h(x) = -\\sqrt{x + 1}$.',
    figure: <ConvexityChordFigure />,
    steps: [
      {
        text: '**a) $f(x) = 3 - 2^x$:** a $2^x$ alapfüggvény a teljes $\\mathbb{R}$-en szigorúan **konvex**. A $-2^x$ az $x$-tengelyre tükrözöttje, így szigorúan **konkáv**. A $+3$ függőleges eltolás nem változtatja a görbületet $\\Rightarrow$ $f$ szigorúan **alulról konkáv** $\\mathbb{R}$-en.',
      },
      {
        text: '**b) $g(x) = \\log_{0{,}5}(x - 2)$:** mivel $\\log_{0{,}5} u = -\\log_2 u$, és $\\log_2 u$ szigorúan **konkáv**, a mínusz előjel ezt megfordítja! A jobbra tolás ($x - 2$) nem változtat a görbületen $\\Rightarrow$ $g$ szigorúan **alulról konvex** a $(2; +\\infty)$ tartományon.',
      },
      {
        text: '**c) $h(x) = -\\sqrt{x + 1}$:** a $\\sqrt{x}$ függvény szigorúan **konkáv**, az $x$-tengelyre tükrözés ($-\\sqrt{\\dots}$) megfordítja $\\Rightarrow$ $h$ szigorúan **alulról konvex** a $[-1; +\\infty)$ tartományon.',
      },
    ],
    answer: 'a) szigorúan konkáv ($\\mathbb{R}$); b) szigorúan konvex ($(2; +\\infty)$); c) szigorúan konvex ($[-1; +\\infty)$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Teljes indokolt jellemzés: transzformált logaritmusfüggvény (emelt)',
    difficulty: 3,
    basedOn: 'Teljes indokolt függvényjellemzés emelt szinten',
    problem:
      'Jellemezze teljeskörűen (mind a 10 szempont szerint, indoklással) az $f(x) = \\log_2(x - 1) + 2$ függvényt a legbővebb értelmezési tartományán!',
    steps: [
      {
        text: '**1–2. $D_f$ és $R_f$:** a logaritmus argumentuma pozitív kell legyen: $x - 1 > 0 \\Rightarrow D_f = (1; +\\infty)$. A $2$-es alapú logaritmus minden valós számot felvesz, a $+2$ eltolás ezen nem változtat: $R_f = \\mathbb{R}$.',
      },
      {
        text: '**3–4. Zérushely, $y$-metszet, előjel:** $\\log_2(x - 1) + 2 = 0 \\Rightarrow \\log_2(x - 1) = -2 \\Rightarrow x - 1 = 2^{-2} = \\dfrac{1}{4} \\Rightarrow x = \\dfrac{5}{4} = 1{,}25$ (eleme $D_f$-nek). Mivel $0 \\notin D_f$, nincs $y$-tengelymetszet. A szigorú növekedés miatt $f(x) < 0$, ha $x \\in (1; 1{,}25)$, és $f(x) > 0$, ha $x \\in (1{,}25; +\\infty)$.',
      },
      {
        text: '**5–6. Monotonitás és szélsőérték:** az alap $2 > 1$, az eltolások megőrzik a monotonitást, így $f$ a teljes $(1; +\\infty)$ tartományon **szigorúan monoton növekvő**. Mivel $R_f = \\mathbb{R}$, szélsőértéke nincs.',
      },
      {
        text: '**7–8. Paritás és periodicitás:** $D_f = (1; +\\infty)$ nem szimmetrikus az origóra $\\Rightarrow$ **sem nem páros, sem nem páratlan**. Mivel szigorúan monoton, **nem periodikus**.',
      },
      {
        text: '**9–10. Korlátosság és konvexitás:** mivel $R_f = \\mathbb{R}$, sem alulról, sem felülről **nem korlátos**. Mivel $\\log_2 x$ szigorúan alulról konkáv, és az eltolások ezt megőrzik, $f$ a teljes $(1; +\\infty)$ tartományon **szigorúan alulról konkáv**.',
      },
    ],
    answer: '$D_f = (1; +\\infty)$, $R_f = \\mathbb{R}$, zérushely $x = 1{,}25$, nincs $y$-metszet, szig. növő, nincs szélsőérték, nem páros/páratlan, nem periodikus, nem korlátos, szig. alulról konkáv.',
  },

  // ── 5 tipikus érettségi hiba ────────────────────────────────
  {
    type: 'mistake',
    title: 'A szélsőérték helyének és értékének felcserélése',
    wrong: 'Az $f(x) = (x - 4)^2 + 1$ függvény minimumának helye $1$, értéke $4$.',
    why: 'A minimum **helye** az az $x$-érték, ahol a legkisebb értéket felveszi ($x - 4 = 0 \\Rightarrow x = 4$), a minimum **értéke** pedig a függvényérték ($f(4) = 1$). A két szám felcserélése teljes pontvesztést okozhat!',
    right: 'A függvény globális minimumának **helye** $x = 4$ (HOL?), **értéke** $f(4) = 1$ (MENNYI?).',
  },
  {
    type: 'mistake',
    title: 'Monotonitás megadása y-intervallummal x-intervallum helyett',
    wrong: 'Az $f(x) = x^2 - 3$ függvény a $[-3; +\\infty)$ intervallumon szigorúan növekvő.',
    why: 'A $[-3; +\\infty)$ a függvény **értékkészlete** ($y$-értékek), nem a monotonitási intervallum! A növekedés az $x = 0$ csúcsponttól indul jobbra, nem $x = -3$-tól.',
    right: 'A monotonitást mindig az **$x$-tengelyről** adjuk meg: $f(x) = x^2 - 3$ a $[0; +\\infty)$ intervallumon szigorúan növekvő (és $(-\\infty; 0]$-n szigorúan csökkenő).',
  },
  {
    type: 'mistake',
    title: 'Az 1/x függvény monotonitása unióval összevonva',
    wrong: 'Az $f(x) = \\dfrac{1}{x}$ függvény szigorúan monoton csökkenő a teljes $\\mathbb{R} \\setminus \\{0\\}$ halmazon (azaz $(-\\infty; 0) \\cup (0; +\\infty)$-en).',
    why: 'A definíció szerint akkor lenne csökkenő ezen a halmazon, ha bármely $x_1 < x_2$-re $f(x_1) > f(x_2)$ lenne. De $x_1 = -1 < 1 = x_2$ esetén $f(-1) = -1 < 1 = f(1)$, tehát a reláció megfordul!',
    right: 'Az $f(x) = \\dfrac{1}{x}$ függvény **külön-külön** szigorúan monoton csökkenő a $(-\\infty; 0)$ és a $(0; +\\infty)$ intervallumon (uniójel nélkül!).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Az értelmezési tartomány szimmetriájának elfelejtése paritásnál',
    wrong: 'Az $f(x) = x^2$ ($x \\in [-2; 5]$) függvény páros, mert $f(-x) = (-x)^2 = x^2 = f(x)$.',
    why: 'A paritás **előfeltétele**, hogy az értelmezési tartomány szimmetrikus legyen az origóra! Itt $4 \\in D_f$, de $-4 \\notin D_f$, így $f(-4)$ nem is létezik.',
    right: 'Először mindig ellenőrizd $D_f$ szimmetriáját! Mivel $[-2; 5]$ nem szimmetrikus a $0$-ra, a függvény **sem nem páros, sem nem páratlan**.',
  },
  {
    type: 'mistake',
    title: 'Zérushely megadása koordinátapárként szám helyett',
    wrong: 'Az $f(x) = 3x - 12$ függvény zérushelye a $(4; 0)$ pont.',
    why: 'A $(4; 0)$ a grafikon és az $x$-tengely **metszéspontja**. A **zérushely** definíció szerint az az $x_0$ **valós szám**, amelyre $f(x_0) = 0$.',
    right: 'A függvény zérushelye: $x = 4$. (Ha a metszéspont koordinátáit kérik, akkor kell a $(4; 0)$ pontot megadni.)',
  },

  // ── 4 érettségi feladat pontozással ─────────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész: Másodfokú függvény zérushelyei és szélsőértéke',
    points: 4,
    problem:
      'Adott a valós számok halmazán értelmezett $f(x) = -x^2 + 6x - 5$ függvény.\n\na) Határozza meg a függvény zérushelyeit!\nb) Adja meg a függvény maximumának helyét és értékét!',
    steps: [
      {
        text: '**a) Zérushelyek:** $-x^2 + 6x - 5 = 0 \\Leftrightarrow x^2 - 6x + 5 = 0 \\Leftrightarrow (x - 1)(x - 5) = 0$. Innen $x_1 = 1$ és $x_2 = 5$.',
      },
      {
        text: '**b) Teljes négyzetté alakítás:** $f(x) = -(x^2 - 6x) - 5 = -((x - 3)^2 - 9) - 5 = -(x - 3)^2 + 4$.',
      },
      {
        text: '**b) Leolvasás:** mivel $-(x - 3)^2 \\le 0$, a maximum helye $x = 3$, értéke $f(3) = 4$. (Ellenőrzés: a két zérushely számtani közepe $\\dfrac{1 + 5}{2} = 3$. ✓)',
      },
    ],
    answer: 'a) $x_1 = 1$, $x_2 = 5$; b) maximum helye $x = 3$, értéke $4$.',
    scoring: [
      'A $-x^2 + 6x - 5 = 0$ egyenlet felírása és megoldása: 2 pont (1-1 pont gyökönként).',
      'Teljes négyzetté alakítás (vagy szimmetriatengely $x = 3$ meghatározása): 1 pont.',
      'A maximum helyének ($x = 3$) és értékének ($4$) egyértelmű megadása: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész: Abszolútérték-függvény ábrázolása és teljes jellemzése',
    points: 12,
    problem:
      'Tekintsük a $[-3; 5]$ zárt intervallumon értelmezett $g(x) = 2|x - 1| - 4$ függvényt!\n\na) Számítsa ki a függvény $y$-tengelymetszetét és zérushelyeit!\nb) Határozza meg a függvény értékkészletét a $[-3; 5]$ intervallumon!\nc) Adja meg a függvény monotonitási intervallumait, valamint globális minimumának és globális maximumának helyét és értékét!\nd) Mely $x \\in [-3; 5]$ értékekre teljesül, hogy $g(x) < 0$?',
    steps: [
      {
        text: '**a) $y$-tengelymetszet:** $g(0) = 2|0 - 1| - 4 = 2 - 4 = -2$, tehát a $(0; -2)$ pont.',
      },
      {
        text: '**a) Zérushelyek:** $2|x - 1| - 4 = 0 \\Rightarrow |x - 1| = 2 \\Rightarrow x - 1 = 2$ vagy $x - 1 = -2$, innen $x_1 = 3$ és $x_2 = -1$. Mindkettő eleme a $[-3; 5]$ intervallumnak!',
      },
      {
        text: '**b) Végpontok és csúcspont:** a csúcspont $(1; -4)$ benne van $[-3; 5]$-ben. A végpontok: $g(-3) = 2|-4| - 4 = 4$ és $g(5) = 2|4| - 4 = 4$. A folytonosság miatt $R_g = [-4; 4]$.',
      },
      {
        text: '**c) Monotonitás:** a $[-3; 1]$ intervallumon szigorúan csökkenő, az $[1; 5]$ intervallumon szigorúan növekvő.',
      },
      {
        text: '**c) Szélsőértékek:** globális minimum helye $x = 1$, értéke $-4$. Globális maximum értéke $4$, amelyet **két helyen** is felvesz: $x = -3$ és $x = 5$!',
      },
      {
        text: '**d) Előjel ($g(x) < 0$):** a két zérushely között van a grafikon az $x$-tengely alatt, tehát $x \\in (-1; 3)$.',
      },
    ],
    answer: 'a) $(0; -2)$, zérushelyek: $x_1 = -1, x_2 = 3$; b) $R_g = [-4; 4]$; c) $[-3; 1]$-en szig. csökkenő, $[1; 5]$-ön szig. növő; min: hely $x = 1$, érték $-4$; max: helyek $x = -3$ és $x = 5$, érték $4$; d) $x \\in (-1; 3)$.',
    scoring: [
      'a) $g(0) = -2$ kiszámítása: 1 pont; $2|x - 1| - 4 = 0$ megoldása ($x = -1$ és $x = 3$) és ellenőrzése $D_g$-ben: 2 pont.',
      'b) Csúcspont ($-4$) és végpontok ($g(-3) = 4, g(5) = 4$) kiszámítása: 2 pont; $R_g = [-4; 4]$ megadása: 1 pont.',
      'c) Két monotonitási $x$-intervallum helyes megadása: 2 pont; minimum helye és értéke: 1 pont; maximum értéke és mindkét helye ($-3$ és $5$): 2 pont.',
      'd) A $(-1; 3)$ nyílt intervallum helyes megadása: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint II. rész: Trigonometrikus függvény teljes indokolt jellemzése',
    points: 14,
    problem:
      'Adott a valós számok halmazán értelmezett $f(x) = 2\\cos\\left(3x\\right) - 1$ függvény.\n\na) Határozza meg a függvény értékkészletét, korlátosságát és legkisebb pozitív periódusát!\nb) Vizsgálja meg a függvény paritását (indoklással)!\nc) Határozza meg a függvény zérushelyeit a $[0; \\pi]$ intervallumon!\nd) Adja meg a függvény globális minimumának értékét és összes minimumhelyét a $\\mathbb{R}$ halmazon!',
    steps: [
      {
        text: '**a) Értékkészlet és korlátosság:** mivel $-1 \\le \\cos(3x) \\le 1$ minden $x \\in \\mathbb{R}$-re, szorozva $2$-vel és kivonva $1$-et: $-3 \\le f(x) \\le 1$. Tehát $R_f = [-3; 1]$, a függvény **korlátos** (alsó korlát $k = -3$, felső korlát $K = 1$).',
      },
      {
        text: '**a) Legkisebb pozitív periódus:** a $\\cos x$ periódusa $2\\pi$, így $T = \\dfrac{2\\pi}{3}$.',
      },
      {
        text: '**b) Paritás:** $D_f = \\mathbb{R}$ szimmetrikus az origóra, és minden $x \\in \\mathbb{R}$-re $f(-x) = 2\\cos(-3x) - 1 = 2\\cos(3x) - 1 = f(x)$ (mert a koszinusz páros). Tehát $f$ **páros függvény**.',
      },
      {
        text: '**c) Zérushelyek $[0; \\pi]$-n:** $2\\cos(3x) - 1 = 0 \\Leftrightarrow \\cos(3x) = \\dfrac{1}{2} \\Leftrightarrow 3x = \\pm\\dfrac{\\pi}{3} + 2k\\pi$, azaz $x = \\pm\\dfrac{\\pi}{9} + k \\cdot \\dfrac{2\\pi}{3}$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**c) Megoldások kiválasztása $[0; \\pi]$-ből:** $+\\dfrac{\\pi}{9}$-ből: $k = 0 \\to \\dfrac{\\pi}{9}$; $k = 1 \\to \\dfrac{7\\pi}{9}$. $-\\dfrac{\\pi}{9}$-ből: $k = 1 \\to \\dfrac{5\\pi}{9}$. (A következő $k = 2$-re már $> \\pi$.) Összesen $3$ zérushely: $\\dfrac{\\pi}{9},\\ \\dfrac{5\\pi}{9},\\ \\dfrac{7\\pi}{9}$.',
      },
      {
        text: '**d) Minimumérték és minimumhelyek:** a minimum értéke $-3$, akkor veszi fel, ha $\\cos(3x) = -1 \\Leftrightarrow 3x = \\pi + 2k\\pi \\Leftrightarrow x = \\dfrac{\\pi}{3} + k \\cdot \\dfrac{2\\pi}{3}$ ($k \\in \\mathbb{Z}$).',
      },
    ],
    answer: 'a) $R_f = [-3; 1]$, korlátos, $T = \\dfrac{2\\pi}{3}$; b) páros; c) $x \\in \\left\\{\\dfrac{\\pi}{9};\\ \\dfrac{5\\pi}{9};\\ \\dfrac{7\\pi}{9}\\right\\}$; d) minimum értéke $-3$, helyei $x = \\dfrac{\\pi}{3} + k \\cdot \\dfrac{2\\pi}{3}$ ($k \\in \\mathbb{Z}$).',
    scoring: [
      'a) $-1 \\le \\cos(3x) \\le 1$ alapján $R_f = [-3; 1]$ és korlátosság indoklása: 3 pont; $T = 2\\pi/3$: 1 pont.',
      'b) $D_f$ szimmetriájának említése és $f(-x) = f(x)$ igazolása: 2 pont.',
      'c) $\\cos(3x) = 1/2$ általános megoldása: 3 pont; a három $[0; \\pi]$-beli megoldás helyes kiválasztása: 2 pont.',
      'd) Minimumérték ($-3$) és $\\cos(3x) = -1$ megoldása: 3 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint II. rész: Paraméteres törtfüggvény jellemzése és bizonyítások',
    points: 16,
    problem:
      'Tekintsük a valós számok halmazán értelmezett $h(x) = \\dfrac{8}{x^2 + 4} + c$ függvényt, ahol $c \\in \\mathbb{R}$ paraméter!\n\na) Igazolja, hogy $h$ bármely $c \\in \\mathbb{R}$ esetén páros és korlátos!\nb) Határozza meg $c$ értékét úgy, hogy a függvénynek pontosan egy zérushelye legyen!\nc) Legyen $c = -1$. Határozza meg a függvény értékkészletét, zérushelyeit, monotonitási intervallumait és szélsőértékét!\nd) $c = -1$ esetén indokolja meg, miért nem periodikus a függvény!',
    steps: [
      {
        text: '**a) Paritás:** mivel $x^2 + 4 \\ge 4 > 0$, $D_h = \\mathbb{R}$ szimmetrikus az origóra, és $h(-x) = \\dfrac{8}{(-x)^2 + 4} + c = \\dfrac{8}{x^2 + 4} + c = h(x)$ $\\Rightarrow$ páros.',
      },
      {
        text: '**a) Korlátosság:** $x^2 + 4 \\ge 4 > 0 \\Rightarrow 0 < \\dfrac{8}{x^2 + 4} \\le \\dfrac{8}{4} = 2 \\Rightarrow c < h(x) \\le c + 2$. Minden $x \\in \\mathbb{R}$-re $c$ alsó korlát és $c + 2$ felső korlát, tehát $h$ korlátos.',
      },
      {
        text: '**b) Pontosan egy zérushely:** a $h(x) = 0$ egyenlet $\\dfrac{8}{x^2 + 4} = -c$, amiből $x^2 + 4 = -\\dfrac{8}{c}$. Mivel $h$ páros, ha $x_0 \\ne 0$ zérushely, akkor $-x_0$ is az! Tehát pontosan egy zérushely **csak $x = 0$-nál** lehet: $h(0) = 0 \\Leftrightarrow 2 + c = 0 \\Leftrightarrow c = -2$. Ellenőrzés: $c = -2$-re $h(x) = \\dfrac{8}{x^2 + 4} - 2 = 0 \\Leftrightarrow x^2 + 4 = 4 \\Leftrightarrow x = 0$ (egyetlen gyök!). ✓',
      },
      {
        text: '**c) $c = -1$ esetén $R_h$ és zérushelyek:** a) szerint $-1 < h(x) \\le 1$, és folytonos, tehát $R_h = (-1; 1]$. Zérushely: $\\dfrac{8}{x^2 + 4} - 1 = 0 \\Leftrightarrow x^2 + 4 = 8 \\Leftrightarrow x^2 = 4 \\Leftrightarrow x_1 = -2, x_2 = 2$.',
      },
      {
        text: '**c) Monotonitás és szélsőérték:** $x^2 + 4$ a $(-\\infty; 0]$ intervallumon szig. csökkenő, így pozitív reciproka $h(x)$ itt **szigorúan növekvő**; a $[0; +\\infty)$ intervallumon $x^2 + 4$ szig. növő, így $h(x)$ itt **szigorúan csökkenő**. Globális maximum: helye $x = 0$, értéke $1$. Minimuma nincs.',
      },
      {
        text: '**d) Nem periodikus:** a függvény az $1$ maximumértéket **egyetlen helyen** ($x = 0$) veszi fel. Ha lenne $T > 0$ periódusa, akkor $h(T) = h(0) = 1$-nek is teljesülnie kellene, ami ellentmondás!',
      },
    ],
    answer: 'a) $D_h = \\mathbb{R}$, $h(-x) = h(x)$, $c < h(x) \\le c + 2$; b) $c = -2$; c) $R_h = (-1; 1]$, zérushelyek $x = \\pm 2$, $(-\\infty; 0]$-n szig. növő, $[0; +\\infty)$-en szig. csökkenő, max helye $0$, értéke $1$, min nincs; d) az $1$ értéket csak egyszer veszi fel, így nem periodikus.',
    scoring: [
      'a) Paritás igazolása ($D_h$ szimmetriája + $h(-x) = h(x)$): 2 pont; korlátosság igazolása ($c < h(x) \\le c + 2$): 3 pont.',
      'b) Felismerés (paritás vagy $R_h$ alapján), hogy csak $x = 0$ lehet az egyetlen zérushely, $c = -2$ meghatározása és ellenőrzése: 3 pont.',
      'c) $R_h = (-1; 1]$: 1 pont; zérushelyek ($\\pm 2$): 2 pont; monotonitási intervallumok indoklással: 2 pont; maximum helye, értéke és a minimum hiánya: 1 pont.',
      'd) Helyes indoklás (pl. egyedi maximumhely, vagy csak 2 zérushely van): 2 pont.',
    ],
  },
];
