import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CosEquationGraph,
  SinEquationGraph,
  TanFunctionGraph,
  TransformedSinGraph,
  TrigInequalityGraph,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.4 Trigonometrikus függvények és egyenletek – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const trigFuggvenyekEgyenletekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'A 2·sin x − 1 függvény értékkészlete, zérushelyei és szélsőértékei [0; 2π]-n',
    difficulty: 1,
    basedOn: 'A sin x függvény grafikonja és teljes jellemzése',
    problem:
      'Adott az $f(x) = 2\\sin x - 1$ függvény a $[0; 2\\pi]$ intervallumon. Határozza meg $f$ értékkészletét, maximumának és minimumának helyét és értékét, valamint zérushelyeit!',
    steps: [
      {
        text: '**Értékkészlet:** mivel $-1 \\le \\sin x \\le 1$, szorozva $2$-vel $-2 \\le 2\\sin x \\le 2$, levonva $1$-et pedig $-3 \\le 2\\sin x - 1 \\le 1$. Tehát $R_f = [-3; 1]$.',
      },
      {
        text: '**Maximum:** $f$ ott veszi fel az $1$ maximumát, ahol $\\sin x = 1$, azaz $x = \\dfrac{\\pi}{2}$ helyen ($f(\\frac{\\pi}{2}) = 2 \\cdot 1 - 1 = 1$).',
      },
      {
        text: '**Minimum:** $f$ ott veszi fel a $-3$ minimumát, ahol $\\sin x = -1$, azaz $x = \\dfrac{3\\pi}{2}$ helyen ($f(\\frac{3\\pi}{2}) = 2(-1) - 1 = -3$).',
      },
      {
        text: '**Zérushelyek ($f(x) = 0$):** $2\\sin x - 1 = 0 \\implies \\sin x = \\dfrac{1}{2}$. A $[0; 2\\pi]$ intervallumon $x_1 = \\dfrac{\\pi}{6}$ és $x_2 = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$. ✓',
      },
    ],
    answer: '$R_f = [-3; 1]$; max: $\\left(\\dfrac{\\pi}{2}; 1\\right)$, min: $\\left(\\dfrac{3\\pi}{2}; -3\\right)$; zérushelyek: $x_1 = \\dfrac{\\pi}{6}$, $x_2 = \\dfrac{5\\pi}{6}$.',
  },
  {
    type: 'example',
    title: 'A cos x függvény grafikonjának elemzése a [−π; 2π] intervallumon',
    difficulty: 1,
    basedOn: 'A cos x függvény grafikonja és teljes jellemzése',
    problem:
      'Tekintsük a $g(x) = \\cos x$ függvényt a $[-\\pi; 2\\pi]$ intervallumon! Adja meg a zérushelyeit, a maximum- és minimumhelyeit, valamint azt, hogy mely intervallumokon szigorúan növekvő!',
    steps: [
      {
        text: '**Zérushelyek ($\\cos x = 0$):** a $\\dfrac{\\pi}{2} + k\\pi$ sorozatból a $[-\\pi; 2\\pi]$ intervallumba eső elemek: $k = -1 \\to -\\dfrac{\\pi}{2}$, $k = 0 \\to \\dfrac{\\pi}{2}$, $k = 1 \\to \\dfrac{3\\pi}{2}$.',
      },
      {
        text: '**Maximumhelyek ($\\cos x = 1$):** $x = 0$ és $x = 2\\pi$ (maximumérték $1$).',
      },
      {
        text: '**Minimumhelyek ($\\cos x = -1$):** $x = -\\pi$ és $x = \\pi$ (minimumérték $-1$).',
      },
      {
        text: '**Szigorúan növekvő intervallumok:** a minimumtól a maximumig tartó szakaszok, vagyis $[-\\pi; 0]$ és $[\\pi; 2\\pi]$. ✓',
      },
    ],
    answer: 'Zérushelyek: $-\\dfrac{\\pi}{2},\\ \\dfrac{\\pi}{2},\\ \\dfrac{3\\pi}{2}$; max: $0,\\ 2\\pi$; min: $-\\pi,\\ \\pi$; szig. növ.: $[-\\pi; 0]$ és $[\\pi; 2\\pi]$.',
  },
  {
    type: 'example',
    title: 'Egyszerű szinuszos egyenlet megoldása fokban és radiánban',
    difficulty: 1,
    basedOn: 'Alapegyenlet: a sin x = a egyenlet megoldása',
    problem:
      'Oldja meg a $\\sqrt{2}\\sin x - 1 = 0$ egyenletet a) a $[0^\\circ; 360^\\circ]$, b) a $[0; 2\\pi]$ intervallumon!',
    figure: <SinEquationGraph />,
    steps: [
      {
        text: '**Átrendezés alapegyenletre:** $\\sqrt{2}\\sin x = 1 \\implies \\sin x = \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$. Mivel $\\left\\lvert \\dfrac{\\sqrt{2}}{2} \\right\\rvert \\le 1$, van megoldás.',
      },
      {
        text: '**a) Fokos megoldás $[0^\\circ; 360^\\circ]$-on:** az alapgyök $\\alpha = 45^\\circ$. A másik gyök szinusznál $180^\\circ - 45^\\circ = 135^\\circ$.',
      },
      {
        text: '**b) Radiános megoldás $[0; 2\\pi]$-n:** $45^\\circ = \\dfrac{\\pi}{4}$ és $135^\\circ = \\pi - \\dfrac{\\pi}{4} = \\dfrac{3\\pi}{4}$.',
      },
      {
        text: '**Ellenőrzés:** $\\sqrt{2}\\sin\\!\\left(\\dfrac{3\\pi}{4}\\right) - 1 = \\sqrt{2} \\cdot \\dfrac{\\sqrt{2}}{2} - 1 = 1 - 1 = 0$. ✓',
      },
    ],
    answer: 'a) $x_1 = 45^\\circ$, $x_2 = 135^\\circ$; b) $x_1 = \\dfrac{\\pi}{4}$, $x_2 = \\dfrac{3\\pi}{4}$.',
  },
  {
    type: 'example',
    title: 'Negatív jobb oldalú koszinuszos alapegyenlet [0; 2π]-n',
    difficulty: 2,
    basedOn: 'Alapegyenlet: a cos x = a egyenlet megoldása',
    problem:
      'Határozza meg a $2\\cos x + \\sqrt{3} = 0$ egyenlet összes megoldását a $[0; 2\\pi]$ intervallumon!',
    figure: <CosEquationGraph />,
    steps: [
      {
        text: '**Alapegyenletre hozás:** $2\\cos x = -\\sqrt{3} \\implies \\cos x = -\\dfrac{\\sqrt{3}}{2}$.',
      },
      {
        text: '**Alapgyök megkeresése $[0; \\pi]$-n:** tudjuk, hogy $\\cos\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2}$, ezért a II. síknegyedben $\\alpha = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$ ($150^\\circ$).',
      },
      {
        text: '**Második gyök $[0; 2\\pi]$-n:** koszinusznál $x_2 = 2\\pi - \\alpha = 2\\pi - \\dfrac{5\\pi}{6} = \\dfrac{7\\pi}{6}$ ($210^\\circ$, III. síknegyed).',
      },
      {
        text: '**Ellenőrzés:** $2\\cos\\!\\left(\\dfrac{7\\pi}{6}\\right) + \\sqrt{3} = 2\\!\\left(-\\dfrac{\\sqrt{3}}{2}\\right) + \\sqrt{3} = 0$. ✓',
      },
    ],
    answer: '$x_1 = \\dfrac{5\\pi}{6}$ és $x_2 = \\dfrac{7\\pi}{6}$.',
  },
  {
    type: 'example',
    title: 'Összetett argumentumú szélsőérték-egyenlet: sin(2x) = 1 a [0; 2π]-n',
    difficulty: 2,
    basedOn: 'Nevezetes és szélsőérték-egyenletek: sin x és cos x értékei 0, 1, −1',
    problem:
      'Oldja meg a $\\sin(2x) = 1$ egyenletet a $[0; 2\\pi]$ intervallumon!',
    steps: [
      {
        text: '**Az egész belső kifejezésre felírt sorozat:** a szinusz pontosan a $\\dfrac{\\pi}{2} + 2k\\pi$ helyeken $1$, tehát $2x = \\dfrac{\\pi}{2} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**Osztás $2$-vel (a periódus-tagot is!):** $x = \\dfrac{\\pi}{4} + k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**A $[0; 2\\pi]$ intervallumba eső értékek kiválasztása:**\n- $k = 0 \\implies x_1 = \\dfrac{\\pi}{4} \\in [0; 2\\pi]$;\n- $k = 1 \\implies x_2 = \\dfrac{\\pi}{4} + \\pi = \\dfrac{5\\pi}{4} \\in [0; 2\\pi]$;\n- $k = 2 \\implies \\dfrac{9\\pi}{4} > 2\\pi$ (már kívül esik).',
      },
      {
        text: '**Ellenőrzés:** $\\sin\\!\\left(2 \\cdot \\dfrac{5\\pi}{4}\\right) = \\sin\\!\\left(\\dfrac{5\\pi}{2}\\right) = \\sin\\!\\left(\\dfrac{\\pi}{2}\\right) = 1$. ✓',
      },
    ],
    answer: '$x_1 = \\dfrac{\\pi}{4}$ és $x_2 = \\dfrac{5\\pi}{4}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Eltolt tangens-egyenlet értelmezési tartománnyal',
    difficulty: 2,
    basedOn: 'A tg x függvény grafikonja, aszimptotái és a tg x = a egyenlet',
    problem:
      'Oldja meg a $\\operatorname{tg}\\!\\left(x - \\dfrac{\\pi}{6}\\right) = \\sqrt{3}$ egyenletet a) a valós számok halmazán, b) a $[0; 2\\pi]$ intervallumon!',
    figure: <TanFunctionGraph />,
    steps: [
      {
        text: '**Értelmezési tartomány:** $x - \\dfrac{\\pi}{6} \\neq \\dfrac{\\pi}{2} + k\\pi \\implies x \\neq \\dfrac{2\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**Alapgyök és megoldássorozat:** mivel $\\operatorname{tg}\\!\\left(\\dfrac{\\pi}{3}\\right) = \\sqrt{3}$, ezért $x - \\dfrac{\\pi}{6} = \\dfrac{\\pi}{3} + k\\pi$.',
      },
      {
        text: '**$x$ kifejezése:** $x = \\dfrac{\\pi}{3} + \\dfrac{\\pi}{6} + k\\pi = \\dfrac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$). Ez minden $k$-ra különbözik a kizárt $\\dfrac{2\\pi}{3} + k\\pi$ helyektől!',
      },
      {
        text: '**b) A $[0; 2\\pi]$ intervallumon ($k = 0, 1$):** $x_1 = \\dfrac{\\pi}{2}$ és $x_2 = \\dfrac{3\\pi}{2}$. Ellenőrzés: $\\operatorname{tg}\\!\\left(\\dfrac{\\pi}{2} - \\dfrac{\\pi}{6}\\right) = \\operatorname{tg}\\!\\left(\\dfrac{\\pi}{3}\\right) = \\sqrt{3}$. ✓',
      },
    ],
    answer: 'a) $x = \\dfrac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$); b) $x_1 = \\dfrac{\\pi}{2}$, $x_2 = \\dfrac{3\\pi}{2}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Transzformált szinuszfüggvény paraméterei és zérushelyei',
    difficulty: 2,
    basedOn: 'Transzformált trigonometrikus függvények: amplitúdó, periódus és eltolás',
    problem:
      'Adott az $f(x) = 2\\sin(2x) + 1$ függvény. Határozza meg az amplitúdóját, legkisebb pozitív periódusát, értékkészletét, valamint összes zérushelyét a $[0; \\pi]$ intervallumon!',
    figure: <TransformedSinGraph />,
    steps: [
      {
        text: '**Paraméterek leolvasása ($A = 2$, $\\omega = 2$, $d = 1$):** amplitúdó $\\lvert A \\rvert = 2$; periódus $T = \\dfrac{2\\pi}{2} = \\pi$; értékkészlet $R_f = [1 - 2;\\ 1 + 2] = [-1; 3]$.',
      },
      {
        text: '**Zérushelyek egyenlete:** $2\\sin(2x) + 1 = 0 \\implies \\sin(2x) = -\\dfrac{1}{2}$.',
      },
      {
        text: '**Megoldássorozatok $2x$-re:** alapgyök $-\\dfrac{\\pi}{6}$, így:\n1) $2x = -\\dfrac{\\pi}{6} + 2k\\pi \\implies x = -\\dfrac{\\pi}{12} + k\\pi$;\n2) $2x = \\pi - \\left(-\\dfrac{\\pi}{6}\\right) + 2k\\pi = \\dfrac{7\\pi}{6} + 2k\\pi \\implies x = \\dfrac{7\\pi}{12} + k\\pi$.',
      },
      {
        text: '**$[0; \\pi]$-beli megoldások:** az első sorozatból $k = 1 \\to x_1 = \\dfrac{11\\pi}{12}$; a másodikból $k = 0 \\to x_2 = \\dfrac{7\\pi}{12}$. Ellenőrzés: $2\\sin\\!\\left(\\dfrac{7\\pi}{6}\\right) + 1 = 2\\!\\left(-\\dfrac{1}{2}\\right) + 1 = 0$. ✓',
      },
    ],
    answer: 'Amplitúdó: $2$, $T = \\pi$, $R_f = [-1; 3]$; zérushelyek $[0; \\pi]$-n: $x_1 = \\dfrac{7\\pi}{12}$ és $x_2 = \\dfrac{11\\pi}{12}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Másodfokúra visszavezethető egyenlet a Pitagorasz-azonossággal',
    difficulty: 2,
    basedOn: 'Összetett egyenletek: másodfokú egyenletre visszavezethető típusok',
    problem:
      'Oldja meg a $2\\cos^2 x + \\sin x - 1 = 0$ egyenletet a valós számok halmazán!',
    steps: [
      {
        text: '**Egyneművé tétel:** helyettesítsük be $\\cos^2 x = 1 - \\sin^2 x$-et: $2(1 - \\sin^2 x) + \\sin x - 1 = 0 \\implies -2\\sin^2 x + \\sin x + 1 = 0 \\implies 2\\sin^2 x - \\sin x - 1 = 0$.',
      },
      {
        text: '**Új ismeretlen ($t = \\sin x$, $-1 \\le t \\le 1$):** $2t^2 - t - 1 = 0 \\implies (2t + 1)(t - 1) = 0$. Innen $t_1 = 1$ és $t_2 = -\\dfrac{1}{2}$ (mindkettő benne van $[-1; 1]$-ben!).',
      },
      {
        text: '**1. ág ($\\sin x = 1$):** $x = \\dfrac{\\pi}{2} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**2. ág ($\\sin x = -\\dfrac{1}{2}$):** $x = -\\dfrac{\\pi}{6} + 2k\\pi$ vagy $x = \\dfrac{7\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$). ✓',
      },
    ],
    answer: '$x = \\dfrac{\\pi}{2} + 2k\\pi$, vagy $x = -\\dfrac{\\pi}{6} + 2k\\pi$, vagy $x = \\dfrac{7\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Kétszeres szögű egyenlet megoldása szorzattá alakítással (gyökvesztés nélkül)',
    difficulty: 3,
    basedOn: 'Szorzattá alakítás és homogén lineáris egyenlet: a·sin x + b·cos x = 0',
    problem:
      'Oldja meg a $\\sin(2x) - \\cos x = 0$ egyenletet a $[0; 2\\pi]$ intervallumon!',
    steps: [
      {
        text: '**Kétszeres szög szinusza:** $\\sin(2x) = 2\\sin x\\cos x$, így az egyenlet $2\\sin x\\cos x - \\cos x = 0$.',
      },
      {
        text: '**Kiemelés (SOHA ne ossz $\\cos x$-szel!):** $\\cos x \\cdot (2\\sin x - 1) = 0$.',
      },
      {
        text: '**1. tényező ($\\cos x = 0$):** a $[0; 2\\pi]$ intervallumon $x_1 = \\dfrac{\\pi}{2}$ és $x_2 = \\dfrac{3\\pi}{2}$.',
      },
      {
        text: '**2. tényező ($2\\sin x - 1 = 0 \\implies \\sin x = \\dfrac{1}{2}$):** a $[0; 2\\pi]$ intervallumon $x_3 = \\dfrac{\\pi}{6}$ és $x_4 = \\dfrac{5\\pi}{6}$. Összesen $4$ megoldás van! ✓',
      },
    ],
    answer: '$x \\in \\left\\{\\dfrac{\\pi}{6};\\ \\dfrac{\\pi}{2};\\ \\dfrac{5\\pi}{6};\\ \\dfrac{3\\pi}{2}\\right\\}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Homogén lineáris egyenlet: √3·sin x − cos x = 0',
    difficulty: 3,
    basedOn: 'Szorzattá alakítás és homogén lineáris egyenlet: a·sin x + b·cos x = 0',
    problem:
      'Oldja meg a $\\sqrt{3}\\sin x - \\cos x = 0$ egyenletet a $[0; 2\\pi]$ intervallumon!',
    steps: [
      {
        text: '**Osztás jogosságának indoklása:** ha $\\cos x = 0$ lenne, akkor az egyenletből $\\sqrt{3}\\sin x = 0 \\implies \\sin x = 0$ következne, ami ellentmond a $\\sin^2 x + \\cos^2 x = 1$ azonosságnak. Tehát $\\cos x \\neq 0$, szabad osztani vele!',
      },
      {
        text: '**Áttérés tangensre:** $\\sqrt{3}\\operatorname{tg} x - 1 = 0 \\implies \\operatorname{tg} x = \\dfrac{1}{\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$.',
      },
      {
        text: '**Általános megoldás:** $x = \\dfrac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**$[0; 2\\pi]$-beli megoldások ($k = 0, 1$):** $x_1 = \\dfrac{\\pi}{6}$ és $x_2 = \\dfrac{7\\pi}{6}$. Ellenőrzés: $\\sqrt{3}\\left(-\\dfrac{1}{2}\\right) - \\left(-\\dfrac{\\sqrt{3}}{2}\\right) = 0$. ✓',
      },
    ],
    answer: '$x_1 = \\dfrac{\\pi}{6}$ és $x_2 = \\dfrac{7\\pi}{6}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Trigonometrikus egyenlőtlenség megoldása [0; 2π]-n és ℝ-en',
    difficulty: 3,
    basedOn: 'Trigonometrikus egyenlőtlenségek megoldása egységkörrel és grafikonnal',
    problem:
      'Oldja meg a $2\\sin x > 1$ egyenlőtlenséget a) a $[0; 2\\pi]$ intervallumon, b) a valós számok halmazán!',
    figure: <TrigInequalityGraph />,
    steps: [
      {
        text: '**Átrendezés:** osztunk $2$-vel ($2 > 0$, a relációjel marad): $\\sin x > \\dfrac{1}{2}$.',
      },
      {
        text: '**Határegyenlet ($\\sin x = \\dfrac{1}{2}$):** a $[0; 2\\pi]$ intervallumon a két határszög $x_1 = \\dfrac{\\pi}{6}$ és $x_2 = \\dfrac{5\\pi}{6}$.',
      },
      {
        text: '**a) Megoldás $[0; 2\\pi]$-n:** az egységkörön az $y = \\dfrac{1}{2}$ vízszintes egyenes feletti körív (vagy a $\\sin x$ grafikon $y = \\dfrac{1}{2}$ feletti szakasza) a szigorú $>$ miatt nyílt végpontokkal: $x \\in \\left]\\dfrac{\\pi}{6};\\ \\dfrac{5\\pi}{6}\\right[$.',
      },
      {
        text: '**b) Általános megoldás $\\mathbb{R}$-en:** hozzáadjuk a $2k\\pi$ periódust mindkét végponthoz: $\\dfrac{\\pi}{6} + 2k\\pi < x < \\dfrac{5\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$). ✓',
      },
    ],
    answer: 'a) $x \\in \\left]\\dfrac{\\pi}{6};\\ \\dfrac{5\\pi}{6}\\right[$; b) $\\dfrac{\\pi}{6} + 2k\\pi < x < \\dfrac{5\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
  },

  // ── 5 tipikus érettségi hiba ────────────────────────────────
  {
    type: 'mistake',
    title: 'Csak az egyik megoldássorozat megadása a sin x = a egyenletnél',
    wrong: 'A $\\sin x = \\dfrac{1}{2}$ egyenletre a számológép $30^\\circ$-ot ad, ezért a megoldás csak $x = 30^\\circ$ (azaz $\\dfrac{\\pi}{6}$).',
    right: 'A $[0; 2\\pi]$ intervallumon a $\\sin x = a$ ($\\lvert a \\rvert < 1$) egyenletnek **mindig két** megoldása van: $\\alpha = 30^\\circ$ és $180^\\circ - \\alpha = 150^\\circ$ (radiánban $\\dfrac{\\pi}{6}$ és $\\dfrac{5\\pi}{6}$).',
    why: 'A számológép $\\sin^{-1}$ gombja csak egyetlen értéket ad vissza a $[-90^\\circ; 90^\\circ]$ intervallumból. A második megoldást mindig a szimmetriából ($180^\\circ - \\alpha$ szinusznál, $360^\\circ - \\alpha$ koszinusznál) kell hozzászámolni!',
  },
  {
    type: 'mistake',
    title: 'Megoldás keresése, amikor a jobb oldal abszolútértéke nagyobb 1-nél',
    wrong: 'A $2\\cos x = 3$ egyenletből $\\cos x = 1{,}5$, majd a diák valamilyen közelítő szöget keres vagy elrontott átalakítással folytatja.',
    right: 'Mivel $-1 \\le \\cos x \\le 1$ minden valós $x$-re, a $\\cos x = 1{,}5$ egyenletnek **nincs valós megoldása** ($M = \\emptyset$).',
    why: 'Mindig ellenőrizd a $\\lvert a \\rvert \\le 1$ feltételt a $\\sin x = a$ és $\\cos x = a$ egyenleteknél (másodfokú helyettesítés után a $t$ gyököknél is!). Ezzel egy sorban kizárhatók a hamis ágak.',
  },
  {
    type: 'mistake',
    title: 'A periódus-tag elosztásának elfelejtése a sin(2x) = a egyenletnél',
    wrong: '$\\sin(2x) = 1 \\implies 2x = \\dfrac{\\pi}{2} + 2k\\pi \\implies x = \\dfrac{\\pi}{4} + 2k\\pi$ (így a $[0; 2\\pi]$-n csak $\\dfrac{\\pi}{4}$-et kapja meg).',
    right: '$2x = \\dfrac{\\pi}{2} + 2k\\pi$ mindkét oldalát elosztjuk $2$-vel: $x = \\dfrac{\\pi}{4} + k\\pi$, ezért a $[0; 2\\pi]$ intervallumon **két** megoldás van: $\\dfrac{\\pi}{4}$ és $\\dfrac{5\\pi}{4}$.',
    why: 'A $+2k\\pi$ az egyenlet jobb oldalának része, ezért a $2$-vel való osztás rá is vonatkozik! A $\\sin(2x)$ függvény periódusa felére ($\\pi$-re) csökken, így egy $[0; 2\\pi]$ szakaszon kétszer annyi gyöke van.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Osztás cos x-szel gyökvesztéssel',
    wrong: 'A $2\\sin x\\cos x = \\cos x$ egyenletet elosztjuk $\\cos x$-szel: $2\\sin x = 1 \\implies \\sin x = \\dfrac{1}{2}$.',
    right: 'Nullára rendezünk és **kiemelünk**: $\\cos x(2\\sin x - 1) = 0 \\implies \\cos x = 0$ vagy $\\sin x = \\dfrac{1}{2}$.',
    why: 'Ha elosztasz $\\cos x$-szel, elveszíted a $\\cos x = 0$ ($x = \\frac{\\pi}{2} + k\\pi$) teljes megoldássorozatot. Osztani $\\cos x$-szel csak akkor szabad, ha előtte megindokolod, hogy $\\cos x = 0$ nem megoldás (pl. $a\\sin x + b\\cos x = 0$, $a, b \\neq 0$).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'A tg x értelmezési tartományának elfelejtése',
    wrong: 'A $\\operatorname{tg} x \\cdot \\cos x = 1$ egyenletben $\\operatorname{tg} x = \\dfrac{\\sin x}{\\cos x}$ beírása után egyszerűsítünk: $\\sin x = 1 \\implies x = \\dfrac{\\pi}{2} + 2k\\pi$.',
    right: 'Kikötés: $\\operatorname{tg} x$ miatt $\\cos x \\neq 0$, azaz $x \\neq \\dfrac{\\pi}{2} + k\\pi$. Mivel a kapott $x = \\dfrac{\\pi}{2} + 2k\\pi$ épp a kizárt helyekre esik, az egyenletnek **nincs megoldása** ($M = \\emptyset$)!',
    why: 'Bármilyen $\\operatorname{tg}$-t tartalmazó egyenletet az értelmezési tartomány ($\\cos x \\neq 0$) felírásával kell kezdeni, és a végén ellenőrizni kell a gyököket!',
  },

  // ── 4 OH-pontozású érettségi mintafeladat (2 KOZEP + 2 EMELT) ─
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Szinuszos és koszinuszos alapegyenlet adott intervallumon',
    points: 4,
    problem:
      'Oldja meg a következő egyenleteket a $[0; 2\\pi]$ intervallumon!\n\n**a)** $2\\sin x - \\sqrt{3} = 0$\n**b)** $\\cos x = -1$',
    steps: [
      {
        text: '**a) Átrendezés:** $2\\sin x = \\sqrt{3} \\implies \\sin x = \\dfrac{\\sqrt{3}}{2}$.',
      },
      {
        text: '**a) Két gyök $[0; 2\\pi]$-n:** az alapgyök $x_1 = \\dfrac{\\pi}{3}$ ($60^\\circ$), a másik gyök $x_2 = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$ ($120^\\circ$).',
      },
      {
        text: '**b) A $\\cos x = -1$ egyenlet:** a $[0; 2\\pi]$ intervallumon a koszinusz pontosan egyetlen helyen vesz fel $-1$ értéket: $x = \\pi$ ($180^\\circ$).',
      },
      {
        text: '**Ellenőrzés:** $2\\sin\\!\\left(\\dfrac{2\\pi}{3}\\right) - \\sqrt{3} = 2 \\cdot \\dfrac{\\sqrt{3}}{2} - \\sqrt{3} = 0$ és $\\cos(\\pi) = -1$. ✓',
      },
    ],
    answer: 'a) $x_1 = \\dfrac{\\pi}{3}$, $x_2 = \\dfrac{2\\pi}{3}$; b) $x = \\pi$.',
    scoring: [
      'a) A $\\sin x = \\dfrac{\\sqrt{3}}{2}$ alakra hozás: **1 pont**.',
      'a) Mindkét megoldás ($\\dfrac{\\pi}{3}$ és $\\dfrac{2\\pi}{3}$, fokban $60^\\circ$ és $120^\\circ$) helyes megadása: **2 pont** (1-1 pont gyökönként).',
      'b) Az $x = \\pi$ (vagy $180^\\circ$) megoldás helyes megadása: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Koszinuszfüggvény jellemzése és egyenletmegoldás',
    points: 10,
    problem:
      'Adott a $[0; 2\\pi]$ intervallumon értelmezett $f(x) = 4\\cos x + 2$ függvény.\n\n**a)** Határozza meg $f$ értékkészletét, valamint maximumának és minimumának helyét és értékét a $[0; 2\\pi]$ intervallumon!\n**b)** Számítással határozza meg az $f$ függvény zérushelyeit a $[0; 2\\pi]$ intervallumon!\n**c)** Döntse el, van-e olyan $x \\in [0; 2\\pi]$, amelyre $f(x) = 7$! Válaszát indokolja!',
    steps: [
      {
        text: '**a) Értékkészlet:** mivel $-1 \\le \\cos x \\le 1$, szorozva $4$-gyel $-4 \\le 4\\cos x \\le 4$, hozzáadva $2$-t $-2 \\le 4\\cos x + 2 \\le 6$. Így $R_f = [-2; 6]$.',
      },
      {
        text: '**a) Szélsőértékek $[0; 2\\pi]$-n:**\n- **Maximuma $6$**, amelyet ott vesz fel, ahol $\\cos x = 1$, azaz **$x = 0$ és $x = 2\\pi$** helyeken.\n- **Minimuma $-2$**, amelyet ott vesz fel, ahol $\\cos x = -1$, azaz **$x = \\pi$** helyen.',
      },
      {
        text: '**b) Zérushelyek ($f(x) = 0$):** $4\\cos x + 2 = 0 \\implies \\cos x = -\\dfrac{1}{2}$. A $[0; 2\\pi]$ intervallumon az alapgyök $x_1 = \\dfrac{2\\pi}{3}$ ($120^\\circ$), a másik megoldás $x_2 = 2\\pi - \\dfrac{2\\pi}{3} = \\dfrac{4\\pi}{3}$ ($240^\\circ$).',
      },
      {
        text: '**c) Az $f(x) = 7$ egyenlet:** $4\\cos x + 2 = 7 \\implies \\cos x = \\dfrac{5}{4} = 1{,}25 > 1$ (vagy egyszerűen: $7 \\notin [-2; 6] = R_f$). Ezért **nincs** ilyen $x$. ✓',
      },
    ],
    answer: 'a) $R_f = [-2; 6]$, max. érték $6$ ($x = 0, 2\\pi$), min. érték $-2$ ($x = \\pi$); b) $x_1 = \\dfrac{2\\pi}{3}$, $x_2 = \\dfrac{4\\pi}{3}$; c) Nincs, mert $7 \\notin [-2; 6]$.',
    scoring: [
      'a) A $[-2; 6]$ értékkészlet levezetése és megadása: **2 pont**.',
      'a) A maximum ($6$, helyei $0$ és $2\\pi$) és minimum ($-2$, helye $\\pi$) helyes megadása: **3 pont**.',
      'b) A $\\cos x = -\\dfrac{1}{2}$ egyenlet felírása: **1 pont**.',
      'b) Mindkét zérushely ($\\dfrac{2\\pi}{3}$ és $\\dfrac{4\\pi}{3}$) helyes megadása: **2 pont**.',
      'c) Helyes válasz és indoklás ($\\cos x = 1{,}25 > 1$ vagy $7 \\notin R_f$): **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kétszeres szögű másodfokú trigonometrikus egyenlet',
    points: 14,
    problem:
      'Oldja meg a következő egyenletet a valós számok halmazán, majd adja meg a $[0; 2\\pi]$ intervallumba eső megoldásait is!\n\n$$\\cos(2x) + 3\\sin x = 2$$',
    steps: [
      {
        text: '**Kétszeres szög átírása $\\sin x$-re:** használjuk a $\\cos(2x) = 1 - 2\\sin^2 x$ azonosságot:\n$$1 - 2\\sin^2 x + 3\\sin x = 2 \\implies 2\\sin^2 x - 3\\sin x + 1 = 0.$$',
      },
      {
        text: '**Új ismeretlen ($t = \\sin x$, $-1 \\le t \\le 1$):** $2t^2 - 3t + 1 = 0$. Megoldóképlettel vagy szorzattá alakítva $(2t - 1)(t - 1) = 0$, ahonnan $t_1 = 1$ és $t_2 = \\dfrac{1}{2}$. Mindkettő eleme $[-1; 1]$-nek.',
      },
      {
        text: '**1. eset ($\\sin x = 1$):** $x = \\dfrac{\\pi}{2} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**2. eset ($\\sin x = \\dfrac{1}{2}$):** $x = \\dfrac{\\pi}{6} + 2k\\pi$ vagy $x = \\dfrac{5\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$).',
      },
      {
        text: '**$[0; 2\\pi]$-beli megoldások ($k = 0$):** $x_1 = \\dfrac{\\pi}{6}$, $x_2 = \\dfrac{\\pi}{2}$, $x_3 = \\dfrac{5\\pi}{6}$. Ellenőrzés $x = \\dfrac{\\pi}{6}$-ra: $\\cos\\!\\left(\\dfrac{\\pi}{3}\\right) + 3\\sin\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{1}{2} + \\dfrac{3}{2} = 2$. ✓',
      },
    ],
    answer: 'Általános megoldás: $x = \\dfrac{\\pi}{2} + 2k\\pi$, $x = \\dfrac{\\pi}{6} + 2k\\pi$, $x = \\dfrac{5\\pi}{6} + 2k\\pi$ ($k \\in \\mathbb{Z}$); $[0; 2\\pi]$-n: $\\dfrac{\\pi}{6},\\ \\dfrac{\\pi}{2},\\ \\dfrac{5\\pi}{6}$.',
    scoring: [
      'A $\\cos(2x) = 1 - 2\\sin^2 x$ azonosság felismerése és behelyettesítése: **3 pont**.',
      'A $2t^2 - 3t + 1 = 0$ másodfokú egyenlet felírása és megoldása ($t_1 = 1$, $t_2 = \\frac{1}{2}$): **3 pont**.',
      'A $\\sin x = 1$ ág általános megoldása ($\\frac{\\pi}{2} + 2k\\pi$): **2 pont**.',
      'A $\\sin x = \\frac{1}{2}$ ág mindkét általános megoldássorozata ($\\frac{\\pi}{6} + 2k\\pi$ és $\\frac{5\\pi}{6} + 2k\\pi$): **4 pont**.',
      'A $[0; 2\\pi]$ intervallumba eső 3 megoldás helyes kiválasztása: **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Transzformált koszinuszfüggvény és trigonometrikus egyenlőtlenség',
    points: 15,
    problem:
      'Adott a valós számok halmazán értelmezett $h(x) = 2\\cos\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1$ függvény.\n\n**a)** Adja meg $h$ amplitúdóját, legkisebb pozitív periódusát és értékkészletét!\n**b)** Oldja meg a $h(x) = 0$ egyenletet a $[0; \\pi]$ intervallumon!\n**c)** Oldja meg a $h(x) \\ge 2$ egyenlőtlenséget a $[0; \\pi]$ intervallumon!',
    steps: [
      {
        text: '**a) Jellemzők:** $A = 2$, $\\omega = 2$, $d = 1$. Amplitúdó: $2$; legkisebb pozitív periódus: $T = \\dfrac{2\\pi}{2} = \\pi$; értékkészlet: $R_h = [1 - 2;\\ 1 + 2] = [-1; 3]$.',
      },
      {
        text: '**b) A $h(x) = 0$ egyenlet:** $2\\cos\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1 = 0 \\implies \\cos\\!\\left(2x - \\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{2}$.\n1) $2x - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3} + 2k\\pi \\implies 2x = \\pi + 2k\\pi \\implies x = \\dfrac{\\pi}{2} + k\\pi$.\n2) $2x - \\dfrac{\\pi}{3} = -\\dfrac{2\\pi}{3} + 2k\\pi \\implies 2x = -\\dfrac{\\pi}{3} + 2k\\pi \\implies x = -\\dfrac{\\pi}{6} + k\\pi$.',
      },
      {
        text: '**b) $[0; \\pi]$-beli zérushelyek:** az első sorozatból $k = 0 \\to x_1 = \\dfrac{\\pi}{2}$; a másodikból $k = 1 \\to x_2 = \\dfrac{5\\pi}{6}$.',
      },
      {
        text: '**c) A $h(x) \\ge 2$ egyenlőtlenség:** $2\\cos\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1 \\ge 2 \\implies \\cos\\!\\left(2x - \\dfrac{\\pi}{3}\\right) \\ge \\dfrac{1}{2}$.',
      },
      {
        text: '**c) Megoldás az argumentumra:** $\\cos u \\ge \\dfrac{1}{2} \\iff -\\dfrac{\\pi}{3} + 2k\\pi \\le u \\le \\dfrac{\\pi}{3} + 2k\\pi$. Beírva $u = 2x - \\dfrac{\\pi}{3}$-at:\n$$-\\frac{\\pi}{3} + 2k\\pi \\le 2x - \\frac{\\pi}{3} \\le \\frac{\\pi}{3} + 2k\\pi \\implies 2k\\pi \\le 2x \\le \\frac{2\\pi}{3} + 2k\\pi \\implies k\\pi \\le x \\le \\frac{\\pi}{3} + k\\pi.$$',
      },
      {
        text: '**c) Metszet $[0; \\pi]$-vel:** $k = 0$ esetén $x \\in \\left[0;\\ \\dfrac{\\pi}{3}\\right]$, $k = 1$ esetén $x = \\pi$ (a jobb végpont is benne van, mert $h(\\pi) = 2\\cos(2\\pi - \\frac{\\pi}{3}) + 1 = 2 \\cdot \\frac{1}{2} + 1 = 2$!). ✓',
      },
    ],
    answer: 'a) Amplitúdó: $2$, $T = \\pi$, $R_h = [-1; 3]$; b) $x_1 = \\dfrac{\\pi}{2}$, $x_2 = \\dfrac{5\\pi}{6}$; c) $x \\in \\left[0;\\ \\dfrac{\\pi}{3}\\right] \\cup \\{\\pi\\}$.',
    scoring: [
      'a) Amplitúdó ($2$), periódus ($\\pi$) és értékkészlet ($[-1; 3]$): **3 pont** (1-1-1).',
      'b) A $\\cos(2x - \\frac{\\pi}{3}) = -\\frac{1}{2}$ egyenlet két sorozata és $x$ kifejezése: **4 pont**.',
      'b) A $[0; \\pi]$-beli zérushelyek ($\\frac{\\pi}{2}$ és $\\frac{5\\pi}{6}$) kiválasztása: **2 pont**.',
      'c) A $\\cos(2x - \\frac{\\pi}{3}) \\ge \\frac{1}{2}$ átírása és a $-\\frac{\\pi}{3} + 2k\\pi \\le 2x - \\frac{\\pi}{3} \\le \\frac{\\pi}{3} + 2k\\pi$ feltétel: **3 pont**.',
      'c) A $k\\pi \\le x \\le \\frac{\\pi}{3} + k\\pi$ alak és a $[0; \\pi]$ intervallumon a $\\left[0; \\frac{\\pi}{3}\\right] \\cup \\{\\pi\\}$ (a $x = \\pi$ végpont!) megadása: **3 pont**.',
    ],
  },
];
