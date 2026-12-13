import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BouncingBallFigure,
  EpsilonBandFigure,
  NestedSquaresFigure,
  PartialSumsConvergenceFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.5 Sorozat határértéke, végtelen mértani sor (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const vegtelenMertaniSorExamples: GradLessonBlock[] = [
  // ── 1. Határértékek ─────────────────────────────────────────
  { type: 'section', title: 'Sorozatok határértéke: definíció, rendőrelv és számítási technikák' },
  {
    type: 'example',
    title: 'Határérték igazolása ε-küszöbindex definícióval',
    difficulty: 2,
    basedOn: 'Konvergens és divergens sorozat, a határérték definíciója',
    problem: `Adott az $a_n = \\frac{3n - 2}{n + 1}$ ($n \\in \\mathbb{N}^+$) sorozat.
a) Sejtsd meg a határértéket, majd igazold a definícióval, hogy $\\lim_{n \\to \\infty} a_n = 3$!
b) Határozd meg a legkisebb természetes $n_0$ küszöbindexet $\\varepsilon = 0{,}02$ esetén!`,
    figure: <EpsilonBandFigure maxWidth={480} />,
    steps: [
      {
        text: `**a) A $\\lvert a_n - 3 \\rvert < \\varepsilon$ egyenlőtlenség megoldása:**
$$
\\lvert a_n - 3 \\rvert = \\left\\lvert \\frac{3n - 2}{n + 1} - 3 \\right\\rvert = \\left\\lvert \\frac{3n - 2 - 3n - 3}{n + 1} \\right\\rvert = \\left\\lvert \\frac{-5}{n + 1} \\right\\rvert = \\frac{5}{n + 1}.
$$
Legyen $\\varepsilon > 0$ tetszőleges! Keressük, mely $n$ indexekre teljesül $\\frac{5}{n + 1} < \\varepsilon$:
$$
\\frac{5}{n + 1} < \\varepsilon \\iff n + 1 > \\frac{5}{\\varepsilon} \\iff n > \\frac{5}{\\varepsilon} - 1.
$$
Tehát $n_0 = \\frac{5}{\\varepsilon} - 1$ küszöbindex minden $\\varepsilon > 0$-hoz létezik, amivel a $\\lim_{n \\to \\infty} a_n = 3$ állítás be van bizonyítva.`,
      },
      {
        text: `**b) Küszöbindex $\\varepsilon = 0{,}02$-re:**
$$
n > \\frac{5}{0{,}02} - 1 = 250 - 1 = 249.
$$
Így a legkisebb megfelelő természetes küszöbindex $n_0 = 249$ (tehát $n = 250$-től kezdve minden tag a $(2{,}98; 3{,}02)$ sávba esik).`,
      },
    ],
    answer: `a) $n_0 = \\frac{5}{\\varepsilon} - 1$ esetén minden $n > n_0$-ra $\\lvert a_n - 3 \\rvert < \\varepsilon$; b) $n_0 = 249$.`,
  },
  {
    type: 'example',
    title: 'Alapvető határértékek és a rendőrelv alkalmazása',
    difficulty: 2,
    basedOn: 'Alapvető határértékek, műveleti szabályok és a rendőrelv',
    problem: `Határozd meg az alábbi sorozatok határértékét!
a) $a_n = \\frac{2n + (-1)^n \\cdot 5}{n}$
b) $b_n = \\left(1 + \\frac{3}{n}\\right)^n$`,
    steps: [
      {
        text: `**a) Felbontás és rendőrelv:**
$$
a_n = 2 + \\frac{5 \\cdot (-1)^n}{n}.
$$
Mivel $-1 \\le (-1)^n \\le 1$, minden $n \\ge 1$-re:
$$
-\\frac{5}{n} \\le \\frac{5 \\cdot (-1)^n}{n} \\le \\frac{5}{n}.
$$
Mivel $\\lim \\left(-\\frac{5}{n}\\right) = \\lim \\frac{5}{n} = 0$, a rendőrelv szerint $\\lim \\frac{5(-1)^n}{n} = 0$, így $\\lim_{n \\to \\infty} a_n = 2 + 0 = 2$.`,
      },
      {
        text: `**b) Euler-féle határérték ($e$):**
Az ismert $\\lim_{n \\to \\infty} \\left(1 + \\frac{k}{n}\\right)^n = e^k$ nevezetes határérték alapján $k = 3$-mal:
$$
\\lim_{n \\to \\infty} \\left(1 + \\frac{3}{n}\\right)^n = e^3 \\approx 20{,}0855.
$$`,
      },
    ],
    answer: `a) $\\lim a_n = 2$; b) $\\lim b_n = e^3$.`,
  },
  {
    type: 'example',
    title: 'Racionális, gyökös és exponenciális határértékek',
    difficulty: 2,
    basedOn: 'Határérték-számítási technikák: törtek, gyökök és exponenciális tagok',
    problem: `Számítsd ki a következő határértékeket!
a) $\\lim_{n \\to \\infty} \\frac{4n^2 - 7n + 1}{2n^2 + 5n - 3}$
b) $\\lim_{n \\to \\infty} \\left(\\sqrt{n^2 + 6n} - n\\right)$
c) $\\lim_{n \\to \\infty} \\frac{2 \\cdot 5^n - 3^n}{5^{n+1} + 4^n}$`,
    steps: [
      {
        text: `**a) Racionális tört — osztás $n^2$-tel:**
$$
\\frac{4n^2 - 7n + 1}{2n^2 + 5n - 3} = \\frac{4 - \\frac{7}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n} - \\frac{3}{n^2}} \\xrightarrow{n \\to \\infty} \\frac{4 - 0 + 0}{2 + 0 - 0} = 2.
$$`,
      },
      {
        text: `**b) Gyökös különbség — bővítés a $\\sqrt{n^2 + 6n} + n$ konjugálttal:**
$$
\\sqrt{n^2 + 6n} - n = \\frac{(n^2 + 6n) - n^2}{\\sqrt{n^2 + 6n} + n} = \\frac{6n}{n\\left(\\sqrt{1 + \\frac{6}{n}} + 1\\right)} = \\frac{6}{\\sqrt{1 + \\frac{6}{n}} + 1} \\xrightarrow{n \\to \\infty} \\frac{6}{\\sqrt{1} + 1} = 3.
$$`,
      },
      {
        text: `**c) Exponenciális tört — osztás a legnagyobb alap $n$-edik hatványával ($5^n$):**
Először $5^{n+1} = 5 \\cdot 5^n$, majd osztunk $5^n$-nel:
$$
\\frac{2 \\cdot 5^n - 3^n}{5 \\cdot 5^n + 4^n} = \\frac{2 - \\left(\\frac{3}{5}\\right)^n}{5 + \\left(\\frac{4}{5}\\right)^n} \\xrightarrow{n \\to \\infty} \\frac{2 - 0}{5 + 0} = \\frac{2}{5}.
$$`,
      },
    ],
    answer: `a) $2$; b) $3$; c) $\\frac{2}{5}$.`,
  },

  // ── 2. Végtelen mértani sor és szakaszos tizedes tört ───────
  { type: 'section', title: 'Végtelen mértani sor összege és szakaszos tizedes törtek' },
  {
    type: 'example',
    title: 'Konvergencia vizsgálata és végtelen mértani sor összegzése',
    difficulty: 1,
    basedOn: 'A végtelen mértani sor fogalma, konvergenciafeltétele és összegképlete',
    problem: `Döntsd el az alábbi végtelen mértani sorokról, hogy konvergensek-e, és ha igen, számítsd ki az összegüket!
a) $18 + 12 + 8 + \\frac{16}{3} + \\dots$
b) $5 + 7{,}5 + 11{,}25 + \\dots$`,
    steps: [
      {
        text: `**a) $a_1 = 18$, $q = \\frac{12}{18} = \\frac{2}{3}$:**
Mivel $\\lvert q \\rvert = \\frac{2}{3} < 1$, a sor **konvergens**, összege:
$$
S = \\frac{a_1}{1 - q} = \\frac{18}{1 - \\frac{2}{3}} = \\frac{18}{\\frac{1}{3}} = 54.
$$`,
      },
      {
        text: `**b) $a_1 = 5$, $q = \\frac{7{,}5}{5} = 1{,}5$:**
Mivel $\\lvert q \\rvert = 1{,}5 \\ge 1$, a sor **divergens** ($S_n \\to +\\infty$), tehát nincs véges összege.`,
      },
    ],
    answer: `a) Konvergens, $S = 54$; b) divergens, nincs összege.`,
  },
  {
    type: 'mistake',
    title: 'Az összegképlet alkalmazása |q| ≥ 1 esetén',
    wrong: `„Az $1 + 2 + 4 + 8 + \\dots$ mértani sorban $a_1 = 1$, $q = 2$, ezért az összege $S = \\frac{1}{1 - 2} = -1$.”`,
    why: `Az $S = \\frac{a_1}{1 - q}$ képlet levezetése azon múlik, hogy $q^n \\to 0$. Ez csak $\\lvert q \\rvert < 1$ esetén igaz; $q = 2$-nél a részletösszegek minden határon túl nőnek, a sornak nincs véges összege.`,
    right: `A $S = \\frac{a_1}{1 - q}$ képletet KIZÁRÓLAG $\\lvert q \\rvert < 1$ esetén szabad használni. Ha $\\lvert q \\rvert \\ge 1$, a sor divergens és nincs véges összege.`,
  },
  {
    type: 'example',
    title: 'Vegyesen szakaszos tizedes tört átírása végtelen mértani sorral',
    difficulty: 2,
    basedOn: 'Végtelen szakaszos tizedes törtek átírása közönséges tört alakba',
    problem: `Írd fel legegyszerűbb közönséges tört alakban a $2{,}1\\overline{36} = 2{,}1363636\\dots$ számot végtelen mértani sor segítségével!`,
    steps: [
      {
        text: `**1. Nem ismétlődő rész leválasztása:**
$$
2{,}1\\overline{36} = 2{,}1 + (0{,}036 + 0{,}00036 + 0{,}0000036 + \\dots).
$$`,
      },
      {
        text: `**2. A zárójeles végtelen mértani sor összege:**
$a_1 = 0{,}036 = \\frac{36}{1000}$, a periódus $2$ jegyű, ezért $q = 0{,}01 = \\frac{1}{100}$ ($\\lvert q \\rvert < 1$):
$$
S = \\frac{\\frac{36}{1000}}{1 - \\frac{1}{100}} = \\frac{\\frac{36}{1000}}{\\frac{99}{100}} = \\frac{36}{990} = \\frac{2}{55}.
$$`,
      },
      {
        text: `**3. Összeadás és ellenőrzés:**
$$
2{,}1\\overline{36} = \\frac{21}{10} + \\frac{2}{55} = \\frac{231 + 4}{110} = \\frac{235}{110} = \\frac{47}{22}.
$$
Ellenőrzés: $47 : 22 = 2{,}1363636\\dots$ — pontos!`,
      },
    ],
    answer: `$2{,}1\\overline{36} = \\frac{47}{22}$.`,
  },

  // ── 3. Geometriai és fizikai alkalmazások ───────────────────
  { type: 'section', title: 'Geometriai és fizikai alkalmazások végtelen mértani sorral' },
  {
    type: 'example',
    title: 'Egymásba írt négyzetek kerületének és területének összege',
    difficulty: 2,
    basedOn: 'Geometriai alkalmazások: egymásba írt síkidomok kerülete és területe',
    problem: `Egy $a_1 = 8\\text{ cm}$ oldalú négyzet oldalainak felezőpontjait összekötve újabb négyzetet kapunk, majd ebbe ugyanígy a következőt, és az eljárást minden határon túl folytatjuk.
a) Számítsd ki az összes négyzet kerületének összegét (pontos és kerekített alakban)!
b) Számítsd ki az összes négyzet területének összegét!`,
    figure: <NestedSquaresFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Hasonlósági arány ($\\lambda$) meghatározása:**
A második négyzet oldala a sarokban lévő, $4\\text{ cm}$ befogójú egyenlő szárú derékszögű háromszög átfogója:
$$
a_2 = \\sqrt{4^2 + 4^2} = 4\\sqrt{2}\\text{ cm} \\implies \\lambda = \\frac{a_2}{a_1} = \\frac{4\\sqrt{2}}{8} = \\frac{\\sqrt{2}}{2} < 1.
$$`,
      },
      {
        text: `**a) Kerületek összege ($q_K = \\lambda = \\frac{\\sqrt{2}}{2}$):**
$K_1 = 4 \\cdot 8 = 32\\text{ cm}$.
$$
K_{\\text{össz}} = \\frac{32}{1 - \\frac{\\sqrt{2}}{2}} = \\frac{64}{2 - \\sqrt{2}} = \\frac{64(2 + \\sqrt{2})}{4 - 2} = 32(2 + \\sqrt{2}) \\approx 109{,}25\\text{ cm}.
$$`,
      },
      {
        text: `**b) Területek összege ($q_T = \\lambda^2 = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}$):**
$T_1 = 8^2 = 64\\text{ cm}^2$.
$$
T_{\\text{össz}} = \\frac{64}{1 - \\frac{1}{2}} = 128\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $K_{\\text{össz}} = 32(2 + \\sqrt{2}) \\approx 109{,}25\\text{ cm}$; b) $T_{\\text{össz}} = 128\\text{ cm}^2$.`,
  },
  {
    type: 'mistake',
    title: 'Területösszegnél a λ hasonlósági arány használata λ² helyett',
    wrong: `„A négyzetek oldalai $\\frac{\\sqrt{2}}{2}$-szeresére csökkennek, ezért a területek összege $T_{\\text{össz}} = \\frac{64}{1 - \\sqrt{2}/2} = 64(2 + \\sqrt{2})\\text{ cm}^2$.”`,
    why: `A $\\frac{\\sqrt{2}}{2}$ az **oldalak** (hosszúságok) aránya. A területek nem ennyiszeresükre, hanem ennek a négyzetére csökkennek, így a mértani sor hányadosa nem $\\frac{\\sqrt{2}}{2}$.`,
    right: `Hasonló síkidomoknál a **kerületek** aránya $\\lambda$, de a **területek** aránya mindig $\\lambda^2$! Mivel $\\lambda = \\frac{\\sqrt{2}}{2}$, a területek hányadosa $q_T = \\lambda^2 = \\frac{1}{2}$, így $T_{\\text{össz}} = \\frac{64}{1 - 1/2} = 128\\text{ cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Pattogó labda teljes megtett útja',
    difficulty: 2,
    basedOn: 'Fizikai és fraktálos alkalmazások: pattogó labda, Koch-hópehely, Sierpiński-háromszög',
    problem: `Egy rugalmas labdát $h_0 = 15\\text{ m}$ magasságból ejtenek le. Minden egyes talajra érés után az előző magasság $60\\%$-ára pattan vissza. Mekkora összes utat tesz meg a labda elméletileg megállásáig?`,
    figure: <BouncingBallFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. A szakaszok szétválasztása ($q = 0{,}6$):**
- Kezdeti esés (egyszer!): $h_0 = 15\\text{ m}$.
- Az első visszapattanás magassága $h_1 = 15 \\cdot 0{,}6 = 9\\text{ m}$, a második $h_2 = 9 \\cdot 0{,}6 = 5{,}4\\text{ m}$, stb. Ezeket a labda **kétszer** (fel és le) teszi meg.`,
      },
      {
        text: `**2. Összegzés ($\\lvert 0{,}6 \\rvert < 1$):**
$$
s = h_0 + 2(h_1 + h_2 + \\dots) = 15 + 2 \\cdot \\frac{9}{1 - 0{,}6} = 15 + 2 \\cdot \\frac{9}{0{,}4} = 15 + 45 = 60\\text{ m}.
$$
Ellenőrzés a zárt képlettel: $s = 15 \\cdot \\frac{1 + 0{,}6}{1 - 0{,}6} = 15 \\cdot \\frac{1{,}6}{0{,}4} = 15 \\cdot 4 = 60\\text{ m}$.`,
      },
    ],
    answer: `A labda összesen $60\\text{ m}$ utat tesz meg.`,
  },
  {
    type: 'mistake',
    title: 'A kezdeti esés megduplázása vagy a 2-es szorzó elhagyása pattogó labdánál',
    wrong: `„A pattanási magasságok összege $\\frac{15}{1 - 0{,}6} = 37{,}5\\text{ m}$, és mivel fel-le pattog, megszorozzuk $2$-vel: $75\\text{ m}$.”`,
    why: `A kétszeres szorzó csak a pattanásokra igaz (fel, majd ugyanannyit le). A kezdeti $15\\text{ m}$-es esés előtt a labda nem ment fel, ezt az utat csak egyszer kell számolni, a megoldás viszont azt is megduplázta.`,
    right: `A labdát $15\\text{ m}$ magasságból **ejtették le**, tehát az első $15\\text{ m}$-t NEM tette meg felfelé, csak egyszer lefelé! Ezért $75 - 15 = 60\\text{ m}$ a helyes eredmény ($s = h_0 + 2\\frac{h_0 q}{1 - q}$).`,
  },

  // ── 4. Paraméteres egyenletek és alternáló sorok ────────────
  { type: 'section', title: 'Paraméteres egyenletek és alternáló végtelen mértani sorok' },
  {
    type: 'example',
    title: 'Paraméteres egyenlet végtelen mértani sorral és konvergencia-ellenőrzéssel',
    difficulty: 3,
    basedOn: 'Paraméteres egyenletek és egyenlőtlenségek végtelen mértani sorral',
    problem: `Oldd meg a valós számok halmazán a következő egyenletet!
$$
1 + (x - 1) + (x - 1)^2 + (x - 1)^3 + \\dots = \\frac{1}{x^2 - 1}
$$`,
    steps: [
      {
        text: `**1. Kikötések (értelmezési és konvergenciatartomány):**
- A jobb oldal nevezője miatt: $x^2 - 1 \\ne 0 \\implies x \\ne \\pm 1$.
- A bal oldal végtelen mértani sor $a_1 = 1$, $q(x) = x - 1$-gyel. Konvergens pontosan akkor, ha:
$$
\\lvert x - 1 \\rvert < 1 \\iff -1 < x - 1 < 1 \\iff 0 < x < 2.
$$
A két kikötés együtt: $x \\in (0; 2) \\setminus \\{1\\}$.`,
      },
      {
        text: `**2. Összegképlet behelyettesítése és megoldás:**
$$
\\frac{1}{1 - (x - 1)} = \\frac{1}{x^2 - 1} \\iff \\frac{1}{2 - x} = \\frac{1}{x^2 - 1}.
$$
Reciprokot véve:
$$
x^2 - 1 = 2 - x \\iff x^2 + x - 3 = 0.
$$
Másodfokú megoldóképlettel:
$$
x_{1,2} = \\frac{-1 \\pm \\sqrt{1 + 12}}{2} = \\frac{-1 \\pm \\sqrt{13}}{2}.
$$`,
      },
      {
        text: `**3. Konvergenciafeltétel ellenőrzése:**
- $x_1 = \\frac{-1 + \\sqrt{13}}{2} \\approx 1{,}303 \\in (0; 2) \\setminus \\{1\\}$ — **megfelelő!**
- $x_2 = \\frac{-1 - \\sqrt{13}}{2} \\approx -2{,}303 \\notin (0; 2)$ — **hamis gyök** (itt $q \\approx -3{,}303$, a sor divergens!).`,
      },
    ],
    answer: `Az egyenlet egyetlen valós megoldása $x = \\frac{\\sqrt{13} - 1}{2}$.`,
  },
  {
    type: 'mistake',
    title: 'A |q(x)| < 1 konvergenciafeltétel ellenőrzésének elhagyása',
    wrong: `„Az $x^2 + x - 3 = 0$ egyenlet két gyöke $x_1 = \\frac{-1 + \\sqrt{13}}{2}$ és $x_2 = \\frac{-1 - \\sqrt{13}}{2}$, mindkettő megoldás, mert egyik sem $\\pm 1$.”`,
    why: `Az egyenlet a sor összegképletéből született, az pedig csak $\\lvert q \\rvert < 1$ esetén érvényes. Az egyenlet gyökei közül tehát csak azok jók, amelyeknél a sor konvergens; a $q \\neq \\pm 1$ vizsgálata ehhez nem elég.`,
    right: `Az $x_2 \\approx -2{,}303$ gyökre a hányados $q = x_2 - 1 \\approx -3{,}303$, amelyre $\\lvert q \\rvert > 1$, így a bal oldali végtelen sor divergens! Paraméteres soros egyenletnél **kötelező** szűrni a $\\lvert q(x) \\rvert < 1$ tartományra.`,
  },
  {
    type: 'example',
    title: 'Alternáló sor és a tagok négyzetének összege',
    difficulty: 3,
    basedOn: 'Alternáló végtelen mértani sor és összetett emelt érettségi feladatok',
    problem: `Egy konvergens végtelen mértani sor tagjainak összege $S = 4$, a tagok négyzetének összege pedig $S^{(2)} = 48$. Határozd meg a sorozat első tagját ($a_1$) és hányadosát ($q$)!`,
    figure: <PartialSumsConvergenceFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Egyenletrendszer felírása ($\\lvert q \\rvert < 1$):**
$$
\\frac{a_1}{1 - q} = 4, \\qquad \\frac{a_1^2}{1 - q^2} = 48.
$$`,
      },
      {
        text: `**2. Az első egyenlet négyzetével való osztás:**
Az első egyenlet négyzete $\\frac{a_1^2}{(1 - q)^2} = 16$. Osszuk el a másodikat ezzel:
$$
\\frac{1 - q}{1 + q} = \\frac{48}{16} = 3 \\implies 1 - q = 3 + 3q \\implies 4q = -2 \\implies q = -\\frac{1}{2}.
$$`,
      },
      {
        text: `**3. $a_1$ meghatározása és ellenőrzés:**
Mivel $\\lvert -\\frac{1}{2} \\rvert < 1$, a $q = -\\frac{1}{2}$ megfelelő!
$$
a_1 = 4(1 - q) = 4 \\cdot \\left(1 - \\left(-\\frac{1}{2}\\right)\\right) = 4 \\cdot \\frac{3}{2} = 6.
$$
Ellenőrzés: a sor $6 - 3 + 1{,}5 - \\dots$ (összege $\\frac{6}{1{,}5} = 4$), a négyzetek sora $36 + 9 + 2{,}25 + \\dots$ (összege $\\frac{36}{1 - 1/4} = 48$).`,
      },
    ],
    answer: `$a_1 = 6$ és $q = -\\frac{1}{2}$ (alternáló végtelen mértani sor).`,
  },
  {
    type: 'mistake',
    title: 'Negatív q esetén az 1 − (−r) = 1 + r előjel elrontása',
    wrong: `„A $6 - 3 + 1{,}5 - 0{,}75 + \\dots$ sorban $a_1 = 6$, $q = -0{,}5$, ezért $S = \\frac{6}{1 - 0{,}5} = 12$.”`,
    why: `A nevezőbe $1 - q$ kerül, nem $1 - \\lvert q \\rvert$. Negatív hányadosnál a kivonás összeadássá válik; a megoldás az előjelet elhagyta, mintha $q = +0{,}5$ lenne.`,
    right: `A nevezőben $1 - q = 1 - (-0{,}5) = 1 + 0{,}5 = 1{,}5$ áll! Így $S = \\frac{6}{1{,}5} = 4$. (Gyors ellenőrzés: pozitív $a_1$-nél alternáló sor összege mindig kisebb $a_1$-nél!)`,
  },

  // ── 5. OH-pontozású emelt szintű vizsgafeladatok ────────────
  { type: 'section', title: 'OH-pontozású emelt szintű érettségi feladatok' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Határértékek, szakaszos tört és végtelen mértani sor',
    points: 12,
    problem: `a) Számítsd ki az alábbi két sorozat határértékét!
$$
a_n = \\frac{6n^2 - n + 4}{3n^2 + 2n - 1}, \\qquad b_n = \\sqrt{4n^2 + 8n} - 2n
$$
b) Írd fel legegyszerűbb közönséges tört alakban a $0{,}4\\overline{18}$ tizedes törtet végtelen mértani sor segítségével!
c) Egy konvergens végtelen mértani sor második tagja $-6$, összege $9$. Határozd meg a sorozat első tagját és hányadosát!`,
    steps: [
      {
        text: `**a) Határértékek:**
- $a_n = \\frac{6 - 1/n + 4/n^2}{3 + 2/n - 1/n^2} \\to \\frac{6}{3} = 2$.
- Konjugálttal bővítve:
$$
b_n = \\frac{(4n^2 + 8n) - 4n^2}{\\sqrt{4n^2 + 8n} + 2n} = \\frac{8n}{n(\\sqrt{4 + 8/n} + 2)} = \\frac{8}{\\sqrt{4 + 8/n} + 2} \\to \\frac{8}{2 + 2} = 2.
$$`,
      },
      {
        text: `**b) Szakaszos tizedes tört:**
$$
0{,}4\\overline{18} = 0{,}4 + (0{,}018 + 0{,}00018 + \\dots) = \\frac{4}{10} + \\frac{18/1000}{1 - 1/100} = \\frac{2}{5} + \\frac{18}{990} = \\frac{2}{5} + \\frac{1}{55} = \\frac{23}{55}.
$$`,
      },
      {
        text: `**c) Ismeretlen $a_1$ és $q$:**
$a_1 q = -6$ és $\\frac{a_1}{1 - q} = 9 \\implies a_1 = 9(1 - q)$. Behelyettesítve:
$$
9(1 - q)q = -6 \\iff 9q^2 - 9q - 6 = 0 \\iff 3q^2 - 3q - 2 = 0.
$$
Megoldóképlettel: $q_{1,2} = \\frac{3 \\pm \\sqrt{9 + 24}}{6} = \\frac{3 \\pm \\sqrt{33}}{6}$.
Ellenőrzés ($\\lvert q \\rvert < 1$):
- $q_1 = \\frac{3 + \\sqrt{33}}{6} \\approx 1{,}457 > 1$ — **nem jó** (divergens)!
- $q_2 = \\frac{3 - \\sqrt{33}}{6} \\approx -0{,}457$, $\\lvert q_2 \\rvert < 1$ — **megfelelő!**
Ekkor $a_1 = 9(1 - q_2) = 9 \\cdot \\frac{3 + \\sqrt{33}}{6} = \\frac{3(3 + \\sqrt{33})}{2} \\approx 13{,}12$.`,
      },
    ],
    answer: `a) $\\lim a_n = 2$, $\\lim b_n = 2$; b) $\\frac{23}{55}$; c) $q = \\frac{3 - \\sqrt{33}}{6}$ és $a_1 = \\frac{9 + 3\\sqrt{33}}{2}$.`,
    scoring: [
      'a) $\\lim a_n = 2$: 1 pont; konjugálttal bővítés és $\\lim b_n = 2$: 3 pont.',
      'b) Felbontás $0{,}4 +$ végtelen mértani sorra: 2 pont; összegzés és egyszerűsítés ($\\frac{23}{55}$): 2 pont.',
      'c) Másodfokú egyenlet $q$-ra ($3q^2 - 3q - 2 = 0$): 2 pont; gyökök és a $\\lvert q \\rvert < 1$ szűrés + $a_1$: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Egymásba írt szabályos háromszögek és beírt körök',
    points: 14,
    problem: `Egy $a_1 = 12\\text{ cm}$ oldalú szabályos háromszögbe beírjuk a beírt körét, majd ebbe a körbe újabb szabályos háromszöget írunk, annak is megrajzoljuk a beírt körét, és ezt az eljárást a végtelenségig folytatjuk.
a) Határozd meg az első két szabályos háromszög és az első két beírt kör hasonlósági arányát!
b) Számítsd ki az összes szabályos háromszög kerületének és területének összegét!
c) Számítsd ki az összes beírt kör kerületének és területének összegét!`,
    steps: [
      {
        text: `**a) Hasonlósági arány:**
Egy $a$ oldalú szabályos háromszög beírt körének sugara $r = \\frac{\\sqrt{3}}{6}a$, köréírt körének sugara $R = \\frac{\\sqrt{3}}{3}a = 2r$.
Mivel a $k_1$ kör az $H_1$ háromszög **beírt** köre ($r_1 = \\frac{\\sqrt{3}}{6}a_1$), ugyanakkor a $H_2$ háromszög **köréírt** köre ($R_2 = r_1$), ezért:
$$
\\frac{\\sqrt{3}}{3}a_2 = \\frac{\\sqrt{3}}{6}a_1 \\implies a_2 = \\frac{1}{2}a_1.
$$
Tehát minden lépésben a hasonlósági arány $\\lambda = \\frac{1}{2}$ (a körökre is: $r_2 = \\frac{1}{2}r_1$).`,
      },
      {
        text: `**b) Háromszögek kerület- és területösszege ($a_1 = 12\\text{ cm}$, $\\lambda = \\frac{1}{2}$):**
- $K_1 = 3 \\cdot 12 = 36\\text{ cm}$, $q_K = \\frac{1}{2} \\implies K_{\\text{össz}} = \\frac{36}{1 - 1/2} = 72\\text{ cm}$.
- $T_1 = \\frac{12^2 \\sqrt{3}}{4} = 36\\sqrt{3}\\text{ cm}^2$, $q_T = \\lambda^2 = \\frac{1}{4} \\implies T_{\\text{össz}} = \\frac{36\\sqrt{3}}{1 - 1/4} = 48\\sqrt{3} \\approx 83{,}14\\text{ cm}^2$.`,
      },
      {
        text: `**c) Beírt körök kerület- és területösszege:**
$r_1 = \\frac{\\sqrt{3}}{6} \\cdot 12 = 2\\sqrt{3}\\text{ cm}$.
- Kerületek: $k_1 = 2 r_1 \\pi = 4\\sqrt{3}\\pi\\text{ cm}$, $q_k = \\frac{1}{2} \\implies k_{\\text{össz}} = \\frac{4\\sqrt{3}\\pi}{1 - 1/2} = 8\\sqrt{3}\\pi \\approx 43{,}53\\text{ cm}$.
- Területek: $t_1 = r_1^2 \\pi = 12\\pi\\text{ cm}^2$, $q_t = \\frac{1}{4} \\implies t_{\\text{össz}} = \\frac{12\\pi}{1 - 1/4} = 16\\pi \\approx 50{,}27\\text{ cm}^2$.`,
      },
    ],
    answer: `a) $\\lambda = \\frac{1}{2}$; b) $K_{\\text{össz}} = 72\\text{ cm}$, $T_{\\text{össz}} = 48\\sqrt{3}\\text{ cm}^2$; c) $k_{\\text{össz}} = 8\\sqrt{3}\\pi\\text{ cm}$, $t_{\\text{össz}} = 16\\pi\\text{ cm}^2$.`,
    scoring: [
      'a) $r = \\frac{\\sqrt{3}}{6}a$, $R = \\frac{\\sqrt{3}}{3}a$ és $\\lambda = \\frac{1}{2}$ levezetése: 4 pont.',
      'b) Háromszögek kerületösszege ($72\\text{ cm}$): 2 pont; $q_T = \\frac{1}{4}$ és területösszeg ($48\\sqrt{3}\\text{ cm}^2$): 3 pont.',
      'c) $r_1 = 2\\sqrt{3}\\text{ cm}$: 1 pont; körök kerületösszege ($8\\sqrt{3}\\pi\\text{ cm}$): 2 pont; körök területösszege ($16\\pi\\text{ cm}^2$): 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Trigonometrikus egyenlet és egyenlőtlenség végtelen mértani sorral',
    points: 14,
    problem: `Tekintsük az $f(x) = \\cos x + \\cos^2 x + \\cos^3 x + \\dots$ végtelen mértani sort a $x \\in [0; 2\\pi]$ intervallumon!
a) Mely $x \\in [0; 2\\pi]$ értékekre konvergens a sor?
b) Oldd meg az $f(x) = 1$ egyenletet a $[0; 2\\pi]$ intervallumon!
c) Határozd meg az $x \\in [0; 2\\pi]$ intervallum azon értékeit, amelyekre $f(x) < 0$!`,
    steps: [
      {
        text: `**a) Konvergenciatartomány ($x \\in [0; 2\\pi]$):**
A sor első tagja $a_1 = \\cos x$, hányadosa $q = \\cos x$. Konvergens pontosan akkor, ha $\\lvert \\cos x \\rvert < 1$ (ha $\\cos x = 0$, minden tag $0$, így $f(x) = 0$, ami szintén konvergens!).
Mivel $\\cos x = 1 \\iff x \\in \\{0; 2\\pi\\}$ és $\\cos x = -1 \\iff x = \\pi$, a konvergenciatartomány:
$$
D = (0; \\pi) \\cup (\\pi; 2\\pi).
$$`,
      },
      {
        text: `**b) Az $f(x) = 1$ egyenlet megoldása $D$-n:**
$$
\\frac{\\cos x}{1 - \\cos x} = 1 \\iff \\cos x = 1 - \\cos x \\iff 2\\cos x = 1 \\iff \\cos x = \\frac{1}{2}.
$$
A $[0; 2\\pi]$ intervallumon: $x_1 = \\frac{\\pi}{3}$ és $x_2 = \\frac{5\\pi}{3}$. Mindkettő eleme $D$-nek!`,
      },
      {
        text: `**c) Az $f(x) < 0$ egyenlőtlenség megoldása $D$-n:**
Mivel $D$-n $\\cos x < 1$, a nevező $1 - \\cos x > 0$ mindig szigorúan pozitív! Ezért:
$$
\\frac{\\cos x}{1 - \\cos x} < 0 \\iff \\cos x < 0.
$$
A $D = (0; \\pi) \\cup (\\pi; 2\\pi)$ halmazon $\\cos x < 0$ pontosan akkor teljesül, ha:
$$
x \\in \\left(\\frac{\\pi}{2}; \\pi\\right) \\cup \\left(\\pi; \\frac{3\\pi}{2}\\right).
$$
(Ügyelj rá, hogy $x = \\pi$ ki van zárva, mert ott a sor divergens!)`,
      },
    ],
    answer: `a) $x \\in (0; \\pi) \\cup (\\pi; 2\\pi)$; b) $x_1 = \\frac{\\pi}{3}$, $x_2 = \\frac{5\\pi}{3}$; c) $x \\in \\left(\\frac{\\pi}{2}; \\pi\\right) \\cup \\left(\\pi; \\frac{3\\pi}{2}\\right)$.`,
    scoring: [
      'a) $\\lvert \\cos x \\rvert < 1$ felírása és $0, \\pi, 2\\pi$ kizárása: 3 pont.',
      'b) $\\frac{\\cos x}{1 - \\cos x} = 1 \\implies \\cos x = \\frac{1}{2}$: 3 pont; mindkét gyök ($\\frac{\\pi}{3}, \\frac{5\\pi}{3}$) és ellenőrzés: 2 pont.',
      'c) $1 - \\cos x > 0$ észrevétele és $\\cos x < 0$: 3 pont; pontos intervallum $x = \\pi$ kizárásával: 3 pont.',
    ],
  },
];
