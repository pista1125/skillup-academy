import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ClosedIntervalAbsExtremumFigure,
  ConvexityInflectionFigure,
  DerivativeMonotonicityFigure,
  FenceOptimizationFigure,
  OpenBoxOptimizationFigure,
  ProfitOptimizationFigure,
  SignChangeExtremumFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.3 Függvényvizsgálat és szélsőérték-feladatok (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const fuggvenyvizsgalatExamples: GradLessonBlock[] = [
  // ── Monotonitás, szélsőértékek, konvexitás ────────────────────
  { type: 'section', title: 'Monotonitás, szélsőértékek és konvexitás' },
  {
    type: 'example',
    title: 'Harmadfokú polinom monotonitása és lokális szélsőértékei',
    difficulty: 1,
    basedOn: 'Monotonitás és az első derivált előjele',
    problem: `Határozd meg az $f(x) = x^3 - 6x^2 + 9x + 2$ ($x \\in \\mathbb{R}$) függvény monotonitási intervallumait és lokális szélsőértékeit!`,
    figure: <DerivativeMonotonicityFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Első derivált és stacionárius pontok:**
$$
f'(x) = 3x^2 - 12x + 9 = 3(x^2 - 4x + 3) = 3(x - 1)(x - 3).
$$
Az $f'(x) = 0$ egyenlet gyökei: $x_1 = 1$ és $x_2 = 3$.`,
      },
      {
        text: `**2. Előjelvizsgálat és monotonitás:** az $f'(x) = 3(x - 1)(x - 3)$ felfelé nyíló parabola, ezért a két gyöke között negatív, kívül pozitív:
- $x \\in (-\\infty; 1)$ esetén $f'(x) > 0 \\implies f$ szigorúan növekvő a $(-\\infty; 1]$ intervallumon;
- $x \\in (1; 3)$ esetén $f'(x) < 0 \\implies f$ szigorúan csökkenő az $[1; 3]$ intervallumon;
- $x \\in (3; +\\infty)$ esetén $f'(x) > 0 \\implies f$ szigorúan növekvő a $[3; +\\infty)$ intervallumon.`,
      },
      {
        text: `**3. Lokális szélsőértékek helye és értéke:**
- Az $x = 1$ helyen $f'$ előjele $+ \\to -$ irányban vált $\\implies$ **lokális maximum**, értéke $f(1) = 1 - 6 + 9 + 2 = 6$.
- Az $x = 3$ helyen $f'$ előjele $- \\to +$ irányban vált $\\implies$ **lokális minimum**, értéke $f(3) = 27 - 54 + 27 + 2 = 2$.`,
      },
    ],
    answer: `Szigorúan növekvő: $(-\\infty; 1]$ és $[3; +\\infty)$; szigorúan csökkenő: $[1; 3]$. Lokális maximum: $f(1) = 6$; lokális minimum: $f(3) = 2$.`,
  },
  {
    type: 'example',
    title: 'Nyeregpont és lokális szélsőérték megkülönböztetése',
    difficulty: 2,
    basedOn: 'Lokális szélsőérték szükséges és elégséges feltétele',
    problem: `Vizsgáld meg az $f(x) = x^4 - 4x^3 + 2$ ($x \\in \\mathbb{R}$) függvény stacionárius pontjait! Melyikben van lokális szélsőérték, és melyik nyeregpont?`,
    figure: <SignChangeExtremumFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Deriválás és gyöktényezős alak:**
$$
f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3).
$$
A stacionárius pontok ($f'(x) = 0$): $x_1 = 0$ (kétszeres gyök) és $x_2 = 3$ (egyszeres gyök).`,
      },
      {
        text: `**2. Előjelvizsgálat:** mivel $4x^2 > 0$ minden $x \\neq 0$ esetén, $f'(x)$ előjelét kizárólag az $(x - 3)$ tényező dönti el:
- $x < 0$ esetén $f'(x) < 0$;
- $0 < x < 3$ esetén $f'(x) < 0$;
- $x > 3$ esetén $f'(x) > 0$.`,
      },
      {
        text: `**3. Következtetés:**
- Az $x = 0$ helyen $f'(x)$ **nem vált előjelet** ($- \\to -$), ezért itt **nincs szélsőérték** (nyeregpont, vízszintes érintőjű inflexiós pont).
- Az $x = 3$ helyen $f'(x)$ előjelet vált ($- \\to +$), ezért itt **lokális (egyben abszolút) minimum** van, értéke $f(3) = 81 - 108 + 2 = -25$.`,
      },
    ],
    answer: `Az $x = 0$ helyen nincs szélsőérték (nyeregpont); az $x = 3$ helyen lokális minimum van, értéke $f(3) = -25$.`,
  },
  {
    type: 'example',
    title: 'Törtfüggvény szélsőértékei a második derivált teszttel',
    difficulty: 2,
    basedOn: 'A második derivált teszt szélsőértékre',
    problem: `Határozd meg az $f(x) = x + \\frac{9}{x}$ ($x \\neq 0$) függvény lokális szélsőértékeit a második derivált teszt segítségével!`,
    steps: [
      {
        text: `**1. Első derivált és stacionárius pontok:** írjuk fel hatványalakban: $f(x) = x + 9x^{-1}$.
$$
f'(x) = 1 - \\frac{9}{x^2} = 0 \\iff x^2 = 9 \\iff x_1 = -3, \\quad x_2 = 3.
$$
Mindkét szám eleme a $D_f = \\mathbb{R} \\setminus \\{0\\}$ értelmezési tartománynak.`,
      },
      {
        text: `**2. Második derivált kiszámítása:**
$$
f''(x) = \\bigl(1 - 9x^{-2}\\bigr)' = 18x^{-3} = \\frac{18}{x^3}.
$$`,
      },
      {
        text: `**3. Behelyettesítés a második deriváltba:**
- $f''(-3) = \\frac{18}{-27} = -\\frac{2}{3} < 0 \\implies$ az $x = -3$ helyen **lokális maximum** van, értéke $f(-3) = -3 + \\frac{9}{-3} = -6$.
- $f''(3) = \\frac{18}{27} = \\frac{2}{3} > 0 \\implies$ az $x = 3$ helyen **lokális minimum** van, értéke $f(3) = 3 + \\frac{9}{3} = 6$.`,
      },
    ],
    answer: `Lokális maximum: $f(-3) = -6$; lokális minimum: $f(3) = 6$. (Érdekesség: a lokális maximum itt kisebb a lokális minimumnál, mert $x = 0$-nál szakadása van a függvénynek!)`,
  },
  {
    type: 'example',
    title: 'Konvexitás, inflexiós pont és inflexiós érintő',
    difficulty: 2,
    basedOn: 'Konvexitás, konkávitás és inflexiós pont',
    problem: `Határozd meg az $f(x) = x^3 - 3x^2 - 9x + 5$ függvény konvex és konkáv intervallumait, inflexiós pontját, valamint az inflexiós pontban húzott érintő egyenletét!`,
    figure: <ConvexityInflectionFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Első és második derivált:**
$$
f'(x) = 3x^2 - 6x - 9, \\qquad f''(x) = 6x - 6 = 6(x - 1).
$$`,
      },
      {
        text: `**2. Konvexitás és inflexiós pont:** $f''(x) = 0 \\iff x = 1$.
- $x < 1$ esetén $f''(x) < 0 \\implies f$ szigorúan **konkáv** a $(-\\infty; 1]$ intervallumon.
- $x > 1$ esetén $f''(x) > 0 \\implies f$ szigorúan **konvex** az $[1; +\\infty)$ intervallumon.
Mivel $f''$ az $x = 1$ helyen előjelet vált ($- \\to +$), az inflexiós pont:
$$
f(1) = 1 - 3 - 9 + 5 = -6 \\implies I(1; -6).
$$`,
      },
      {
        text: `**3. Az inflexiós érintő egyenlete:** a meredekség $m = f'(1) = 3 \\cdot 1^2 - 6 \\cdot 1 - 9 = -12$.
$$
y - (-6) = -12(x - 1) \\iff y + 6 = -12x + 12 \\iff y = -12x + 6.
$$`,
      },
    ],
    answer: `Konkáv: $(-\\infty; 1]$, konvex: $[1; +\\infty)$; inflexiós pont: $I(1; -6)$; inflexiós érintő: $y = -12x + 6$.`,
  },

  // ── Zárt intervallum és teljes függvényvizsgálat ──────────────
  { type: 'section', title: 'Zárt intervallum és teljes függvényvizsgálat' },
  {
    type: 'example',
    title: 'Abszolút szélsőérték zárt intervallumon',
    difficulty: 2,
    basedOn: 'Abszolút szélsőérték zárt intervallumon',
    problem: `Határozd meg az $f(x) = x^3 - 3x^2 - 9x + 5$ függvény abszolút maximumát és abszolút minimumát a $[-2; 6]$ zárt intervallumon!`,
    figure: <ClosedIntervalAbsExtremumFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Belső kritikus pontok keresése:**
$$
f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3) = 0 \\iff x_1 = -1, \\quad x_2 = 3.
$$
Mindkét pont beleesik a $(-2; 6)$ nyílt intervallumba.`,
      },
      {
        text: `**2. Függvényértékek a belső kritikus pontokban ÉS a végpontokban:**
- Bal végpont: $f(-2) = (-2)^3 - 3(-2)^2 - 9(-2) + 5 = -8 - 12 + 18 + 5 = 3$.
- Belső pont: $f(-1) = (-1)^3 - 3(-1)^2 - 9(-1) + 5 = -1 - 3 + 9 + 5 = 10$.
- Belső pont: $f(3) = 3^3 - 3 \\cdot 3^2 - 9 \\cdot 3 + 5 = 27 - 27 - 27 + 5 = -22$.
- Jobb végpont: $f(6) = 6^3 - 3 \\cdot 6^2 - 9 \\cdot 6 + 5 = 216 - 108 - 54 + 5 = 59$.`,
      },
      {
        text: `**3. Összehasonlítás:** a négy jelölt érték $\\{3;\\ 10;\\ -22;\\ 59\\}$. A legnagyobb az $59$ (a jobb végpontban!), a legkisebb a $-22$ (a belső $x = 3$ pontban).`,
      },
    ],
    answer: `Abszolút maximum: $f(6) = 59$ (a jobb végpontban); abszolút minimum: $f(3) = -22$ (belső pontban).`,
  },
  {
    type: 'example',
    title: 'Teljes függvényvizsgálat exponenciális tényezővel',
    difficulty: 3,
    basedOn: 'A teljes függvényvizsgálat 7 lépése',
    problem: `Végezd el az $f(x) = x \\cdot e^{-x}$ ($x \\in \\mathbb{R}$) függvény teljes vizsgálatát (tengelymetszet, határértékek, monotonitás, szélsőérték, konvexitás, inflexió)!`,
    steps: [
      {
        text: `**1. Tartomány, tengelymetszet, határértékek:** $D_f = \\mathbb{R}$. Egyetlen zérushely és $y$-tengelymetszet: $(0; 0)$.
- $\\lim_{x \\to -\\infty} x e^{-x} = -\\infty$ (negatív szorozva $+\\infty$-nel).
- $\\lim_{x \\to +\\infty} \\frac{x}{e^x} = 0$ (az exponenciális gyorsabban nő a polinomnál $\\implies$ vízszintes aszimptota: $y = 0$).`,
      },
      {
        text: `**2. Első derivált (szorzatszabály + láncszabály):**
$$
f'(x) = 1 \\cdot e^{-x} + x \\cdot (-e^{-x}) = (1 - x)e^{-x}.
$$
Mivel $e^{-x} > 0$ minden $x$-re, $f'(x) = 0 \\iff x = 1$.
- $x < 1$: $f'(x) > 0$ (szigorúan növekvő);
- $x > 1$: $f'(x) < 0$ (szigorúan csökkenő).
Így $x = 1$-ben **lokális és egyben abszolút maximum** van: $f(1) = \\frac{1}{e} \\approx 0{,}37$.`,
      },
      {
        text: `**3. Második derivált és inflexiós pont:**
$$
f''(x) = (-1) \\cdot e^{-x} + (1 - x)(-e^{-x}) = (x - 2)e^{-x}.
$$
$f''(x) = 0 \\iff x = 2$.
- $x < 2$: $f''(x) < 0$ (konkáv);
- $x > 2$: $f''(x) > 0$ (konvex).
Előjelváltás miatt $x = 2$-ben **inflexiós pont** van: $I\\!\\left(2;\\ \\frac{2}{e^2}\\right)$.`,
      },
    ],
    answer: `Zérushely: $(0; 0)$; vízszintes aszimptota ($+\\infty$-ben): $y = 0$; növekvő $(-\\infty; 1]$, csökkenő $[1; +\\infty)$; abszolút max: $f(1) = \\frac{1}{e}$; konkáv $(-\\infty; 2]$, konvex $[2; +\\infty)$; inflexió: $\\left(2; \\frac{2}{e^2}\\right)$.`,
  },

  // ── Gyakorlati optimalizálási feladatok ───────────────────────
  { type: 'section', title: 'Gyakorlati optimalizálási feladatok' },
  {
    type: 'example',
    title: 'Parabola legközelebbi pontja adott ponthoz',
    difficulty: 2,
    basedOn: 'Gyakorlati optimalizálási feladatok receptje',
    problem: `Az $y = x^2$ parabola mely pontjai vannak legközelebb a $P(0; 2{,}5)$ ponthoz, és mekkora ez a minimális távolság?`,
    steps: [
      {
        text: `**1. Célfüggvény (távolság négyzete):** a parabola egy tetszőleges pontja $Q(x; x^2)$ ($x \\in \\mathbb{R}$). A $P(0; 2{,}5)$ ponttól mért távolság négyzete:
$$
g(x) = d^2(x) = (x - 0)^2 + (x^2 - 2{,}5)^2 = x^2 + x^4 - 5x^2 + 6{,}25 = x^4 - 4x^2 + 6{,}25.
$$
Mivel $d(x) \\ge 0$, a távolság pontosan ott minimális, ahol $g(x)$ minimális.`,
      },
      {
        text: `**2. Deriválás és kritikus pontok:**
$$
g'(x) = 4x^3 - 8x = 4x(x^2 - 2) = 0 \\iff x_1 = 0, \\quad x_2 = -\\sqrt{2}, \\quad x_3 = \\sqrt{2}.
$$`,
      },
      {
        text: `**3. Minimum igazolása és távolság:** $g''(x) = 12x^2 - 8$.
- $g''(0) = -8 < 0$ (lokális maximum, nem jó);
- $g''(\\pm\\sqrt{2}) = 12 \\cdot 2 - 8 = 16 > 0$ (lokális, és mivel $\\lim_{x \\to \\pm\\infty} g(x) = +\\infty$, abszolút minimum!).
A minimális távolság négyzete: $g(\\pm\\sqrt{2}) = 4 - 8 + 6{,}25 = 2{,}25$, tehát $d_{\\min} = \\sqrt{2{,}25} = 1{,}5$.`,
      },
    ],
    answer: `A két legközelebbi pont $Q_1(-\\sqrt{2}; 2)$ és $Q_2(\\sqrt{2}; 2)$, a minimális távolság $1{,}5$ egység.`,
  },
  {
    type: 'example',
    title: 'Kivágott sarkú nyitott doboz maximális térfogata',
    difficulty: 2,
    basedOn: 'Geometriai szélsőérték-feladatok',
    problem: `Egy $24\\text{ cm} \\times 15\\text{ cm}$-es téglalap alakú kartonlap négy sarkából egybevágó $x\\text{ cm}$ oldalú négyzeteket vágunk ki, majd az oldalakat felhajtva nyitott dobozt készítünk. Mekkora $x$ esetén maximális a doboz térfogata, és mennyi ez a térfogat?`,
    figure: <OpenBoxOptimizationFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Célfüggvény és értelmezési tartomány:** a felhajtott doboz alapja $(24 - 2x) \\times (15 - 2x)$, magassága $x$. Mindhárom él pozitív, ezért $0 < x < 7{,}5$:
$$
V(x) = x(24 - 2x)(15 - 2x) = x(360 - 78x + 4x^2) = 4x^3 - 78x^2 + 360x.
$$`,
      },
      {
        text: `**2. Deriválás és $V'(x) = 0$:**
$$
V'(x) = 12x^2 - 156x + 360 = 12(x^2 - 13x + 30) = 12(x - 3)(x - 10) = 0.
$$
A gyökök $x_1 = 3$ és $x_2 = 10$. Mivel $0 < x < 7{,}5$, csak az $x = 3\\text{ cm}$ megoldás jöhet szóba!`,
      },
      {
        text: `**3. Maximum igazolása és maximális térfogat:**
$$
V''(x) = 24x - 156 \\implies V''(3) = 72 - 156 = -84 < 0.
$$
Mivel a $(0; 7{,}5)$ intervallumon $x = 3$ az egyetlen stacionárius pont (előtte $V' > 0$, utána $V' < 0$), itt abszolút maximuma van:
$$
V(3) = 3 \\cdot (24 - 6) \\cdot (15 - 6) = 3 \\cdot 18 \\cdot 9 = 486\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$x = 3\\text{ cm}$-es négyzeteket kell kivágni; a maximális térfogat $486\\text{ cm}^3$.`,
  },
  {
    type: 'example',
    title: 'Fal melletti, válaszfallal megosztott kerítés',
    difficulty: 2,
    basedOn: 'Geometriai szélsőérték-feladatok',
    problem: `Egy egyenes kőfal mellé $120\\text{ m}$ hosszú kerítéssel téglalap alakú karámot kerítünk be, és a falra merőlegesen egy középső válaszfallal két egyforma rekeszre osztjuk (a kőfal mentén nem kell kerítés). Mekkora a legnagyobb bekeríthető összterület?`,
    figure: <FenceOptimizationFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Mellékfeltétel és célfüggvény:** legyen a falra merőleges oldal (és a válaszfal) hossza $x$, a fallal párhuzamos teljes hossz $y$. Összesen három $x$ és egy $y$ szakasz készül kerítésből:
$$
3x + y = 120 \\implies y = 120 - 3x, \\qquad 0 < x < 40.
$$
Az összterület:
$$
T(x) = x \\cdot y = x(120 - 3x) = 120x - 3x^2.
$$`,
      },
      {
        text: `**2. Deriválás és maximum igazolása:**
$$
T'(x) = 120 - 6x = 0 \\iff x = 20\\text{ m} \\in (0; 40).
$$
Mivel $T''(x) = -6 < 0$ mindenütt, $x = 20\\text{ m}$ abszolút maximumhely.`,
      },
      {
        text: `**3. Másik oldal és maximális terület:** $y = 120 - 3 \\cdot 20 = 60\\text{ m}$, így $T_{\\max} = 20 \\cdot 60 = 1200\\text{ m}^2$.`,
      },
    ],
    answer: `A karám méretei $20\\text{ m} \\times 60\\text{ m}$, a maximális összterület $1200\\text{ m}^2$.`,
  },
  {
    type: 'example',
    title: 'Napi profit maximalizálása',
    difficulty: 2,
    basedOn: 'Gazdasági és költség-profit optimalizálás',
    problem: `Egy üzem napi gyártási költsége $x$ darab termék esetén $C(x) = 0{,}5x^2 + 20x + 800$ (ezer Ft), az eladási ár pedig $p(x) = 140 - x$ (ezer Ft/db), ahol $0 \\le x \\le 140$. Hány darab gyártása esetén maximális a napi profit, és mekkora ez a profit?`,
    figure: <ProfitOptimizationFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Bevétel és profitfüggvény:**
$$
R(x) = x \\cdot p(x) = 140x - x^2,
$$
$$
P(x) = R(x) - C(x) = (140x - x^2) - (0{,}5x^2 + 20x + 800) = -1{,}5x^2 + 120x - 800.
$$`,
      },
      {
        text: `**2. Deriválás (határbevétel = határköltség):**
$$
P'(x) = -3x + 120 = 0 \\iff x = 40\\text{ db}.
$$
Ellenőrzés: $P''(x) = -3 < 0$, tehát $x = 40$ abszolút maximumhely (egyben egész szám és benne van a $[0; 140]$ tartományban).`,
      },
      {
        text: `**3. Maximális profit:**
$$
P(40) = -1{,}5 \\cdot 1600 + 120 \\cdot 40 - 800 = -2400 + 4800 - 800 = 1600\\text{ ezer Ft} = 1{,}6\\text{ millió Ft}.
$$`,
      },
    ],
    answer: `Napi $40$ darab gyártása esetén maximális a profit, értéke $1{,}6\\text{ millió Ft}$.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák az érettségin' },
  {
    type: 'mistake',
    title: 'Szélsőérték kijelentése f′(x₀) = 0-ból előjelvizsgálat nélkül',
    wrong: `„$f(x) = x^3$ esetén $f'(x) = 3x^2 = 0 \\implies x = 0$, tehát $x = 0$-ban lokális szélsőértéke van.”`,
    why: `Az $f'(x_0) = 0$ csak szükséges feltétel! Ha $f'(x)$ nem vált előjelet (pl. páros multiplicitású gyöknél), akkor nincs szélsőérték.`,
    right: `Mindig ellenőrizd $f'$ előjelváltását (vagy $f''(x_0) \\neq 0$ teljesülését): $3x^2 \\ge 0$ nem vált előjelet $0$-ban, tehát $x = 0$ nyeregpont, nincs szélsőérték.`,
  },
  {
    type: 'mistake',
    title: 'A végpontok ellenőrzésének elmaradása zárt intervallumon',
    wrong: `„Az $f(x) = x^3 - 3x^2 - 9x + 5$ függvény lokális maximuma $f(-1) = 10$, tehát a $[-2; 6]$ intervallumon az abszolút maximum $10$.”`,
    why: `Zárt $[a; b]$ intervallumon a függvény a végpontokban magasabbra emelkedhet vagy mélyebbre süllyedhet, mint a belső lokális szélsőértékekben.`,
    right: `Mindig számítsd ki $f(a)$-t és $f(b)$-t is: itt $f(6) = 59 > 10$, így az abszolút maximum $59$ a jobb végpontban.`,
  },
  {
    type: 'mistake',
    title: 'A szélsőérték helye és értéke felcserélése',
    wrong: `„Az $f(x) = x^3 - 6x^2 + 9x + 2$ lokális maximuma $1$, mert $f'(1) = 0$.”`,
    why: `Az $x = 1$ a szélsőérték **helye** (az $x$-tengelyen), nem pedig a szélsőérték **értéke** ($y$-koordináta).`,
    right: `Írd le pontosan mindkettőt: a lokális maximum **helye** $x = 1$, a lokális maximum **értéke** pedig $f(1) = 6$.`,
  },
  {
    type: 'mistake',
    title: 'Optimalizálásnál a max/min jelleg igazolásának elhagyása',
    wrong: `„$V'(x) = 0 \\implies x = 3$, tehát $x = 3\\text{ cm}$-nél maximális a térfogat.”`,
    why: `Az emelt érettségi javítási útmutatója külön 2–3 pontot ad annak igazolására, hogy a kapott stacionárius pont valóban maximum (és nem minimum vagy nyeregpont).`,
    right: `Igazold röviden $V'$ előjelváltásával ($+ \\to -$) vagy a második deriválttal ($V''(3) < 0$), és hivatkozz arra is, hogy ez az egyetlen kritikus pont a tartományban!`,
  },
  {
    type: 'mistake',
    title: 'Második derivált előjelének felcserélése (f″ > 0 ≠ max)',
    wrong: `„$f'(3) = 0$ és $f''(3) = 6 > 0$, mivel pozitív, ezért $x = 3$-ban lokális maximum van.”`,
    why: `Ha $f''(x_0) > 0$, akkor a görbe alulról konvex ($\\cup$ alakú, mint $y = x^2$), tehát a völgy alján **minimum** van, nem maximum!`,
    right: `Jegyezd meg az $y = x^2$ ($f'' > 0 \\implies$ min) és $y = -x^2$ ($f'' < 0 \\implies$ max) mintát: $f''(3) > 0$ esetén **lokális minimum** van.`,
  },

  // ── Emelt érettségi feladatok pontozással ─────────────────────
  { type: 'section', title: 'Emelt érettségi feladatok pontozással' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Teljes függvényvizsgálat és inflexiós érintő',
    points: 14,
    problem: `Adott az $f(x) = \\frac{1}{3}x^3 - 2x^2 + 3x + 1$ ($x \\in \\mathbb{R}$) függvény.
a) Határozd meg az $f$ függvény monotonitási intervallumait és lokális szélsőértékeit (helyét és értékét)!
b) Határozd meg a függvény konvex és konkáv intervallumait, valamint inflexiós pontjának koordinátáit!
c) Írd fel az $f$ grafikonjához az inflexiós pontban húzott érintő egyenletét!`,
    steps: [
      {
        text: `**a) Első derivált, monotonitás és szélsőértékek:**
$$
f'(x) = x^2 - 4x + 3 = (x - 1)(x - 3) = 0 \\iff x_1 = 1, \\quad x_2 = 3.
$$
- $x < 1$: $f'(x) > 0$ (szigorúan növekvő $(-\\infty; 1]$-en);
- $1 < x < 3$: $f'(x) < 0$ (szigorúan csökkenő $[1; 3]$-on);
- $x > 3$: $f'(x) > 0$ (szigorúan növekvő $[3; +\\infty)$-n).
Lokális maximum: $x = 1$ helyen, értéke $f(1) = \\frac{1}{3} - 2 + 3 + 1 = \\frac{7}{3}$.
Lokális minimum: $x = 3$ helyen, értéke $f(3) = 9 - 18 + 9 + 1 = 1$.`,
      },
      {
        text: `**b) Második derivált, konvexitás és inflexiós pont:**
$$
f''(x) = 2x - 4 = 0 \\iff x = 2.
$$
- $x < 2$: $f''(x) < 0 \\implies$ konkáv $(-\\infty; 2]$-n;
- $x > 2$: $f''(x) > 0 \\implies$ konvex $[2; +\\infty)$-n.
Mivel $f''$ az $x = 2$ helyen előjelet vált, itt inflexiós pont van:
$$
f(2) = \\frac{8}{3} - 8 + 6 + 1 = \\frac{5}{3} \\implies I\\!\\left(2;\\ \\frac{5}{3}\\right).
$$`,
      },
      {
        text: `**c) Az inflexiós érintő egyenlete:** meredeksége $m = f'(2) = 2^2 - 4 \\cdot 2 + 3 = -1$.
$$
y - \\frac{5}{3} = -1(x - 2) \\iff y = -x + \\frac{11}{3}.
$$`,
      },
    ],
    answer: `a) Növekvő $(-\\infty; 1]$ és $[3; +\\infty)$, csökkenő $[1; 3]$; lok. max: $f(1) = \\frac{7}{3}$, lok. min: $f(3) = 1$; b) konkáv $(-\\infty; 2]$, konvex $[2; +\\infty)$, inflexió: $\\left(2; \\frac{5}{3}\\right)$; c) $y = -x + \\frac{11}{3}$.`,
    scoring: [
      `Az $f'(x) = x^2 - 4x + 3$ derivált és a gyökök ($1$ és $3$) meghatározása: **2 pont**`,
      `Monotonitási intervallumok helyes megadása: **2 pont**`,
      `Lokális maximum és minimum helyének és értékének igazolása: **3 pont**`,
      `Az $f''(x) = 2x - 4$ kiszámítása, konvex/konkáv intervallumok: **2 pont**`,
      `Inflexiós pont igazolása (előjelváltás!) és koordinátái: **2 pont**`,
      `Érintő meredeksége ($f'(2) = -1$) és egyenlete ($y = -x + \\frac{11}{3}$): **3 pont**`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Zárt körhenger alakú tartály minimális felszíne',
    points: 13,
    problem: `Egy mindkét végén zárt, egyenes körhenger alakú konzervdoboz térfogata pontosan $250\\pi\\text{ cm}^3$.
a) Fejezd ki a henger $A(r)$ felszínét az alapkör $r$ sugarának függvényeként, és add meg az értelmezési tartományt!
b) Mekkora $r$ sugár és $m$ magasság esetén minimális a doboz készítéséhez szükséges lemezterület (felszín)? Igazold, hogy valóban abszolút minimumot kaptál, és számítsd ki a minimális felszínt!`,
    steps: [
      {
        text: `**a) Mellékfeltétel és célfüggvény:** a térfogat $V = r^2 \\pi m = 250\\pi$, amiből $m = \\frac{250}{r^2}$ ($r > 0$).
A zárt henger felszíne:
$$
A(r) = 2r^2\\pi + 2r\\pi m = 2r^2\\pi + 2r\\pi \\cdot \\frac{250}{r^2} = 2\\pi\\left(r^2 + \\frac{250}{r}\\right), \\qquad r \\in (0; +\\infty).
$$`,
      },
      {
        text: `**b) Deriválás és kritikus pont:**
$$
A'(r) = 2\\pi\\left(2r - \\frac{250}{r^2}\\right) = 0 \\iff 2r = \\frac{250}{r^2} \\iff r^3 = 125 \\iff r = 5\\text{ cm}.
$$`,
      },
      {
        text: `**Abszolút minimum igazolása és eredmények:**
$$
A''(r) = 2\\pi\\left(2 + \\frac{500}{r^3}\\right) > 0 \\quad \\text{minden } r > 0 \\text{ esetén.}
$$
Mivel $A(r)$ a teljes $(0; +\\infty)$ tartományon szigorúan konvex (vagy mert $r < 5$-re $A'(r) < 0$, $r > 5$-re $A'(r) > 0$), az $r = 5\\text{ cm}$ helyen **abszolút minimuma** van!
A magasság: $m = \\frac{250}{5^2} = 10\\text{ cm}$ (pontosan az átmérővel egyenlő).
A minimális felszín: $A(5) = 2\\pi\\left(25 + \\frac{250}{5}\\right) = 150\\pi\\text{ cm}^2 \\approx 471{,}2\\text{ cm}^2$.`,
      },
    ],
    answer: `a) $A(r) = 2\\pi\\left(r^2 + \\frac{250}{r}\\right)$, $r > 0$; b) $r = 5\\text{ cm}$, $m = 10\\text{ cm}$, $A_{\\min} = 150\\pi\\text{ cm}^2 \\approx 471{,}2\\text{ cm}^2$.`,
    scoring: [
      `Mellékfeltétel ($m = \\frac{250}{r^2}$) és értelmezési tartomány ($r > 0$): **2 pont**`,
      `Az $A(r)$ célfüggvény helyes felírása: **2 pont**`,
      `Deriválás és $A'(r) = 0$ megoldása ($r = 5\\text{ cm}$): **4 pont**`,
      `Abszolút minimum jellegének igazolása ($A''(r) > 0$ vagy előjelváltás): **3 pont**`,
      `A magasság ($m = 10\\text{ cm}$) és a minimális felszín ($150\\pi\\text{ cm}^2$) kiszámítása: **2 pont**`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Paraméteres harmadfokú függvény és abszolút szélsőérték',
    points: 15,
    problem: `Az $f(x) = x^3 + ax^2 + bx + 4$ ($x \\in \\mathbb{R}$) függvénynek az $x = -1$ helyen lokális maximuma, az $x = 1$ helyen pedig inflexiós pontja van.
a) Határozd meg az $a$ és $b$ valós paraméterek értékét, és igazold, hogy a kapott függvénynek valóban lokális maximuma van $x = -1$-ben és inflexiós pontja $x = 1$-ben!
b) Határozd meg a kapott $f$ függvény abszolút maximumát és abszolút minimumát a $[-2; 4]$ zárt intervallumon!`,
    steps: [
      {
        text: `**a) Deriváltak és egyenletrendszer:**
$$
f'(x) = 3x^2 + 2ax + b, \\qquad f''(x) = 6x + 2a.
$$
- Inflexiós pont $x = 1$-ben: $f''(1) = 6 + 2a = 0 \\implies a = -3$.
- Lokális szélsőérték $x = -1$-ben: $f'(-1) = 3(-1)^2 + 2(-3)(-1) + b = 3 + 6 + b = 0 \\implies b = -9$.`,
      },
      {
        text: `**Feltételek visszaellenőrzése (kötelező!):** $f(x) = x^3 - 3x^2 - 9x + 4$, így $f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$ és $f''(x) = 6x - 6$.
- $f''(-1) = -12 < 0$, tehát $x = -1$-ben valóban **lokális maximum** van.
- $f''(x) = 6(x - 1)$ az $x = 1$ helyen $- \\to +$ előjelet vált, tehát itt valóban **inflexiós pont** van.`,
      },
      {
        text: `**b) Abszolút szélsőérték a $[-2; 4]$ intervallumon:**
A belső kritikus pontok ($f'(x) = 0$) $x = -1$ és $x = 3$, mindkettő eleme a $(-2; 4)$ intervallumnak.
Értékek a kritikus pontokban és a végpontokban:
- $f(-2) = -8 - 12 + 18 + 4 = 2$,
- $f(-1) = -1 - 3 + 9 + 4 = 9$,
- $f(3) = 27 - 27 - 27 + 4 = -23$,
- $f(4) = 64 - 48 - 36 + 4 = -16$.
Összehasonlítva: a legnagyobb érték $9$ ($x = -1$-ben), a legkisebb érték $-23$ ($x = 3$-ban).`,
      },
    ],
    answer: `a) $a = -3$, $b = -9$; b) abszolút maximum: $f(-1) = 9$, abszolút minimum: $f(3) = -23$.`,
    scoring: [
      `Az $f'(x)$ és $f''(x)$ helyes kiszámítása: **2 pont**`,
      `Az $f''(1) = 0$ és $f'(-1) = 0$ feltételek felírása, $a = -3$ és $b = -9$ meghatározása: **4 pont**`,
      `Visszaellenőrzés ($f''(-1) < 0$ és $f''$ előjelváltása $x = 1$-ben): **3 pont**`,
      `Belső kritikus pontok ($-1$ és $3$) és a két végpont ($-2$ és $4$) értékének kiszámítása: **4 pont**`,
      `Abszolút maximum ($9$) és abszolút minimum ($-23$) helyes kiválasztása: **2 pont**`,
    ],
  },
];
