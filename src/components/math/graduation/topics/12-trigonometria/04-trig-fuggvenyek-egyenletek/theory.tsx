import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CosEquationGraph,
  CosFunctionGraph,
  SinEquationGraph,
  SinFunctionGraph,
  SpecialValuesUnitCircleGraph,
  TanFunctionGraph,
  TransformedSinGraph,
  TrigInequalityGraph,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.4 Trigonometrikus függvények és egyenletek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const trigFuggvenyekEgyenletekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a trigonometrikus függvények és egyszerű egyenletek rendszeresen előkerülnek az **I. részben (2–4 pontos)** és a **II. részben** is. A 2024-től érvényes vizsgaleírás szerint középszinten a $\\sin x$ és $\\cos x$ függvény grafikonját és alapvető tulajdonságait (értelmezési tartomány, értékkészlet, zérushelyek, szélsőértékek, periódus), valamint a $\\sin x = a$ és $\\cos x = a$ típusú alapegyenletek megoldását kell magabiztosan tudni **adott intervallumon** (leggyakrabban $[0; 2\\pi]$ vagy $[0^\\circ; 360^\\circ]$).`,
    typicalTasks: [
      'Oldja meg a $\\sin x = \\dfrac{1}{2}$ egyenletet a $[0; 2\\pi]$ intervallumon (vagy a $[0^\\circ; 360^\\circ]$ tartományon)!',
      'Adja meg az $f(x) = \\cos x$ függvény zérushelyeit, maximumhelyét és minimumhelyét a $[0; 2\\pi]$ intervallumon!',
      'Határozza meg a $2\\cos x + \\sqrt{3} = 0$ egyenlet összes megoldását a $[0; 2\\pi]$ intervallumon!',
      'Adja meg a $g(x) = 3\\sin x - 1$ függvény értékkészletét, és döntse el, van-e megoldása a $\\sin x = 1{,}4$ egyenletnek!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapokon túl kötelező a **$\\operatorname{tg} x$ függvény** grafikonja, aszimptotái és a $\\operatorname{tg} x = a$ egyenlet, a **transzformált trigonometrikus függvények** ($A\\sin(\\omega x + \\varphi) + d$ amplitúdója, periódusa, értékkészlete), az **összetett trigonometrikus egyenletek** (másodfokúra visszavezethető, szorzattá alakítható, kétszeres szögű és homogén lineáris típusok) megoldása a teljes $\\mathbb{R}$ halmazon is, továbbá a **trigonometrikus egyenlőtlenségek** megoldása egységkör vagy grafikon segítségével.`,
    typicalTasks: [
      'Határozza meg az $f(x) = 2\\sin\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1$ függvény amplitúdóját, legkisebb pozitív periódusát, értékkészletét és zérushelyeit a $[0; \\pi]$ intervallumon!',
      'Oldja meg a $2\\cos^2 x + \\sin x - 1 = 0$ egyenletet a valós számok halmazán!',
      'Oldja meg a $\\sin(2x) - \\cos x = 0$ és a $\\sqrt{3}\\sin x - \\cos x = 0$ egyenleteket!',
      'Oldja meg a $\\sin x > \\dfrac{1}{2}$ és a $\\cos x \\le -\\dfrac{1}{2}$ egyenlőtlenségeket a $[0; 2\\pi]$ intervallumon!',
    ],
  },
  {
    type: 'text',
    body: `Az előző altémákban az egységkör segítségével kiterjesztettük a szögfüggvényeket tetszőleges valós szögekre (radiánban és fokban is). Most minden valós $x$ számhoz hozzárendeljük a $\\sin x$, $\\cos x$ (emelt szinten $\\operatorname{tg} x$) értékét — így kapjuk meg a **trigonometrikus függvényeket**, amelyek a periodikus jelenségek (hullámok, rezgések, évszakok, váltóáram) legfontosabb matematikai modelljei.`,
  },

  // ── 1. A sin x függvény grafikonja és teljes jellemzése ──
  { type: 'section', title: 'A sin x függvény grafikonja és teljes jellemzése' },
  {
    type: 'definition',
    term: 'Periodikus függvény és legkisebb pozitív periódus',
    body: `Egy $f$ függvényt **periodikusnak** nevezünk, ha létezik olyan $p > 0$ szám, amelyre az értelmezési tartomány minden $x$ elemére $x \\pm p$ is az értelmezési tartományba esik, és

$$
f(x + p) = f(x).
$$

Ha létezik a pozitív periódusok között legkisebb, azt a függvény **legkisebb pozitív periódusának** (vagy alap-periódusának) nevezzük, és $T$-vel jelöljük. A $\\sin x$ és $\\cos x$ függvények alap-periódusa $T = 2\\pi$ (fokban $360^\\circ$).`,
  },
  {
    type: 'figure',
    figure: <SinFunctionGraph />,
    caption: 'Az y = sin x függvény hullámvonala: origón átmenő páratlan függvény, értékkészlete [−1; 1], legkisebb pozitív periódusa T = 2π.',
  },
  {
    type: 'rule',
    title: 'Az f(x) = sin x függvény teljes jellemzése',
    body: `| Jellemző | Érték a teljes $\\mathbb{R}$-en | A $[0; 2\\pi]$ intervallumon |
| :--- | :--- | :--- |
| **Értelmezési tartomány** | $D_f = \\mathbb{R}$ | $[0; 2\\pi]$ |
| **Értékkészlet** | $R_f = [-1; 1]$ | $[-1; 1]$ |
| **Zérushelyek** | $x = k\\pi$ ($k \\in \\mathbb{Z}$) | $0,\\ \\pi,\\ 2\\pi$ |
| **Maximum (értéke $1$)** | $x = \\dfrac{\\pi}{2} + 2k\\pi$ ($k \\in \\mathbb{Z}$) | $x = \\dfrac{\\pi}{2}$ ($90^\\circ$) |
| **Minimum (értéke $-1$)** | $x = \\dfrac{3\\pi}{2} + 2k\\pi$ ($k \\in \\mathbb{Z}$) | $x = \\dfrac{3\\pi}{2}$ ($270^\\circ$) |
| **Paritás** | **Páratlan**: $\\sin(-x) = -\\sin x$ (origóra szimmetrikus) | — |
| **Periódus** | $T = 2\\pi$ ($360^\\circ$) | $1$ teljes hullám |
| **Monotonitás** | szig. növ.: $\\left[-\\dfrac{\\pi}{2} + 2k\\pi;\\ \\dfrac{\\pi}{2} + 2k\\pi\\right]$ | szig. növ.: $\\left[0; \\dfrac{\\pi}{2}\\right]$ és $\\left[\\dfrac{3\\pi}{2}; 2\\pi\\right]$; szig. csökk.: $\\left[\\dfrac{\\pi}{2}; \\dfrac{3\\pi}{2}\\right]$ |`,
  },
  {
    type: 'tip',
    title: 'Az öt kapaszkodópont módszere a sin x vázolásához',
    body: `Egyetlen $[0; 2\\pi]$ periódus felrajzolásához elég megjegyezni a negyedperiódusonkénti ($\\frac{\\pi}{2}$-es) 5 pontot:
- $x = 0 \\to 0$ (közép),
- $x = \\frac{\\pi}{2} \\to 1$ (tető),
- $x = \\pi \\to 0$ (közép),
- $x = \\frac{3\\pi}{2} \\to -1$ (völgy),
- $x = 2\\pi \\to 0$ (közép).

Ritmusa: **„közép – fel – közép – le – közép”**.`,
  },

  // ── 2. A cos x függvény grafikonja és teljes jellemzése ──
  { type: 'section', title: 'A cos x függvény grafikonja és teljes jellemzése' },
  {
    type: 'figure',
    figure: <CosFunctionGraph />,
    caption: 'Az y = cos x grafikonja az y-tengelyre szimmetrikus (páros függvény), és pontosan π/2-vel balra eltolt sin x görbe.',
  },
  {
    type: 'rule',
    title: 'Az f(x) = cos x függvény teljes jellemzése',
    body: `| Jellemző | Érték a teljes $\\mathbb{R}$-en | A $[0; 2\\pi]$ intervallumon |
| :--- | :--- | :--- |
| **Értelmezési tartomány** | $D_f = \\mathbb{R}$ | $[0; 2\\pi]$ |
| **Értékkészlet** | $R_f = [-1; 1]$ | $[-1; 1]$ |
| **Zérushelyek** | $x = \\dfrac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$) | $\\dfrac{\\pi}{2},\\ \\dfrac{3\\pi}{2}$ |
| **Maximum (értéke $1$)** | $x = 2k\\pi$ ($k \\in \\mathbb{Z}$) | $x = 0$ és $x = 2\\pi$ |
| **Minimum (értéke $-1$)** | $x = \\pi + 2k\\pi$ ($k \\in \\mathbb{Z}$) | $x = \\pi$ ($180^\\circ$) |
| **Paritás** | **Páros**: $\\cos(-x) = \\cos x$ ($y$-tengelyre szimmetrikus) | — |
| **Periódus** | $T = 2\\pi$ ($360^\\circ$) | $1$ teljes hullám |
| **Monotonitás** | szig. csökk.: $[2k\\pi;\\ \\pi + 2k\\pi]$ | szig. csökk.: $[0; \\pi]$; szig. növ.: $[\\pi; 2\\pi]$ |`,
  },
  {
    type: 'tip',
    title: 'Szinusz és koszinusz gyors megkülönböztetése',
    body: `Mindig az **$x = 0$** helyet nézd meg először!
- $\\sin 0 = 0$ → a szinuszgörbe az **origóból indul felfelé** („közép – fel – közép – le – közép”).
- $\\cos 0 = 1$ → a koszinuszgörbe a **tetőről indul lefelé** („fel – közép – le – közép – fel”).

Ráadásul $\\cos x = \\sin\\!\\left(x + \\dfrac{\\pi}{2}\\right)$, tehát a két görbe alakja teljesen azonos, csak $\\frac{\\pi}{2}$-vel el vannak tolva egymáshoz képest.`,
  },

  {
    type: 'check',
    questions: [
      {
        question: 'Melyik a $g(x) = 3\\sin x - 2$ függvény értékkészlete?',
        options: ['$[-1; 1]$', '$[-3; 3]$', '$[-5; 1]$', '$[-1; 5]$'],
        correct: 2,
        feedback: 'Mivel $-1 \\le \\sin x \\le 1$, szorozva $3$-mal: $-3 \\le 3\\sin x \\le 3$, levonva $2$-t: $-5 \\le 3\\sin x - 2 \\le 1$. Tehát $R_g = [-5; 1]$.',
      },
      {
        question: 'Melyik intervallumon szigorúan csökkenő az $f(x) = \\cos x$ függvény a $[0; 2\\pi]$ tartományon?',
        options: [
          '$[0; \\pi]$',
          '$[\\pi; 2\\pi]$',
          '$\\left[\\dfrac{\\pi}{2}; \\dfrac{3\\pi}{2}\\right]$',
          '$\\left[0; \\dfrac{\\pi}{2}\\right]$',
        ],
        correct: 0,
        feedback: 'A $\\cos x$ függvény $x = 0$-nál $1$ (maximum), $x = \\pi$-nél $-1$ (minimum), tehát pontosan a $[0; \\pi]$ intervallumon szigorúan csökkenő.',
      },
      {
        question: 'Hány zérushelye van a $\\sin x$ függvénynek a $[0; 2\\pi]$ zárt intervallumon?',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correct: 2,
        feedback: 'A zárt $[0; 2\\pi]$ intervallumban a zérushelyek $x = 0$, $x = \\pi$ és $x = 2\\pi$ — mindkét végpont benne van, így összesen $3$ zérushely.',
      },
    ],
  },

  // ── 3. Alapegyenlet: a sin x = a egyenlet megoldása ──
  { type: 'section', title: 'Alapegyenlet: a sin x = a egyenlet megoldása' },
  {
    type: 'figure',
    figure: <SinEquationGraph />,
    caption: 'A sin x = 1/2 egyenlet megoldásai: az egységkörön az y = 1/2 vízszintes egyenes két pontban metszi a kört (α = π/6 és π − α = 5π/6).',
  },
  {
    type: 'rule',
    title: 'A sin x = a egyenlet általános megoldása',
    body: `1. **Oldhatósági feltétel:** mivel $-1 \\le \\sin x \\le 1$, a $\\sin x = a$ egyenletnek **csak akkor van valós megoldása, ha $\\lvert a \\rvert \\le 1$** (azaz $-1 \\le a \\le 1$). Ha $\\lvert a \\rvert > 1$, a megoldáshalmaz üres ($\\emptyset$).
2. **Alapgyök ($\\alpha$):** ha $-1 \\le a \\le 1$, keressük meg azt az egyetlen $\\alpha \\in \\left[-\\dfrac{\\pi}{2};\\ \\dfrac{\\pi}{2}\\right]$ (fokban $[-90^\\circ; 90^\\circ]$) szöget, amelyre $\\sin \\alpha = a$ (nevezetes táblázatból vagy számológéppel: $\\sin^{-1}(a)$).
3. **A két megoldássorozat:** az egységkör vízszintes szimmetriája miatt $\\sin(\\pi - \\alpha) = \\sin \\alpha$, ezért

$$
\\sin x = a \\quad \\Longleftrightarrow \\quad
\\begin{cases}
x_1 = \\alpha + 2k\\pi \\\\
x_2 = \\pi - \\alpha + 2k\\pi
\\end{cases}
\\quad (k \\in \\mathbb{Z})
$$

Fokban ugyanez: $x_1 = \\alpha + k \\cdot 360^\\circ$ és $x_2 = 180^\\circ - \\alpha + k \\cdot 360^\\circ$ ($k \\in \\mathbb{Z}$).`,
  },
  {
    type: 'tip',
    title: 'Negatív jobb oldal esetén: hogyan lesz belőle [0; 2π]-beli megoldás?',
    body: `Ha például $\\sin x = -\\dfrac{1}{2}$, a számológép az $\\alpha = -\\dfrac{\\pi}{6}$ ($-30^\\circ$) értéket adja.
- Az első sorozatból: $x_1 = -\\dfrac{\\pi}{6} + 2k\\pi$. A $[0; 2\\pi]$ intervallumba a **$k = 1$** érték esik: $x_1 = -\\dfrac{\\pi}{6} + 2\\pi = \\dfrac{11\\pi}{6}$ ($330^\\circ$).
- A második sorozatból: $x_2 = \\pi - \\left(-\\dfrac{\\pi}{6}\\right) + 2k\\pi = \\dfrac{7\\pi}{6} + 2k\\pi$. Itt már **$k = 0$** jó: $x_2 = \\dfrac{7\\pi}{6}$ ($210^\\circ$).

Egységkörön azonnal látszik: negatív szinusz a **III. és IV. síknegyedben** van ($180^\\circ + 30^\\circ = 210^\\circ$ és $360^\\circ - 30^\\circ = 330^\\circ$).`,
  },

  // ── 4. Alapegyenlet: a cos x = a egyenlet megoldása ──
  { type: 'section', title: 'Alapegyenlet: a cos x = a egyenlet megoldása' },
  {
    type: 'figure',
    figure: <CosEquationGraph />,
    caption: 'A cos x = 1/2 egyenlet megoldásai: az egységkörön az x = 1/2 függőleges egyenes két pontban metszi a kört (α = π/3 és −α = −π/3, azaz 5π/3).',
  },
  {
    type: 'rule',
    title: 'A cos x = a egyenlet általános megoldása',
    body: `1. **Oldhatósági feltétel:** csak akkor van valós megoldás, ha **$-1 \\le a \\le 1$**. Ha $\\lvert a \\rvert > 1$, nincs megoldás ($\\emptyset$).
2. **Alapgyök ($\\alpha$):** keressük meg azt az egyetlen $\\alpha \\in [0; \\pi]$ (fokban $[0^\\circ; 180^\\circ]$) szöget, amelyre $\\cos \\alpha = a$ (nevezetes táblázatból vagy számológéppel: $\\cos^{-1}(a)$).
3. **A két megoldássorozat:** mivel a koszinusz **páros** függvény ($\\cos(-\\alpha) = \\cos \\alpha$), a két sorozat:

$$
\\cos x = a \\quad \\Longleftrightarrow \\quad
\\begin{cases}
x_1 = \\alpha + 2k\\pi \\\\
x_2 = -\\alpha + 2k\\pi
\\end{cases}
\\quad (k \\in \\mathbb{Z})
$$

Röviden: **$x = \\pm \\alpha + 2k\\pi$** ($k \\in \\mathbb{Z}$).
A $[0; 2\\pi]$ intervallumon a két megoldás egyszerűen **$x_1 = \\alpha$** és **$x_2 = 2\\pi - \\alpha$** (fokban $\\alpha$ és $360^\\circ - \\alpha$)!`,
  },
  {
    type: 'tip',
    title: 'A két alapképletet soha ne keverd össze!',
    body: `Egyetlen vizuális szabály az egységkörből:
- **$\\sin x = a$** → $y$-koordináta (vízszintes metszés) → a két szög az $y$-tengelyre szimmetrikus → **$\\alpha$ és $\\pi - \\alpha$** ($180^\\circ - \\alpha$).
- **$\\cos x = a$** → $x$-koordináta (függőleges metszés) → a két szög az $x$-tengelyre szimmetrikus → **$\\alpha$ és $-\\alpha$** (vagy $2\\pi - \\alpha$, azaz $360^\\circ - \\alpha$).`,
  },

  // ── 5. Nevezetes és szélsőérték-egyenletek: sin x és cos x értékei 0, 1, −1 ──
  { type: 'section', title: 'Nevezetes és szélsőérték-egyenletek: sin x és cos x értékei 0, 1, −1' },
  {
    type: 'figure',
    figure: <SpecialValuesUnitCircleGraph />,
    caption: 'A 0, 1 és −1 értékekhez tartozó egyenletek az egységkör négy tengelypontjáról egyetlen pillantással leolvashatók.',
  },
  {
    type: 'rule',
    title: 'A hat nevezetes speciális egyenlet (egyetlen sorozattal!)',
    body: `Amikor $a \\in \\{0, 1, -1\\}$, a két általános sorozat **összeolvad** (szélsőértékeknél egybeesik, $0$-nál pedig fél periódusonként ismétlődik):

| Egyenlet | Általános megoldás ($k \\in \\mathbb{Z}$) | Megoldások $[0; 2\\pi]$-n |
| :--- | :--- | :--- |
| $\\sin x = 0$ | $x = k\\pi$ | $0,\\ \\pi,\\ 2\\pi$ |
| $\\sin x = 1$ | $x = \\dfrac{\\pi}{2} + 2k\\pi$ | $\\dfrac{\\pi}{2}$ |
| $\\sin x = -1$ | $x = -\\dfrac{\\pi}{2} + 2k\\pi$ (vagy $\\dfrac{3\\pi}{2} + 2k\\pi$) | $\\dfrac{3\\pi}{2}$ |
| $\\cos x = 0$ | $x = \\dfrac{\\pi}{2} + k\\pi$ | $\\dfrac{\\pi}{2},\\ \\dfrac{3\\pi}{2}$ |
| $\\cos x = 1$ | $x = 2k\\pi$ | $0,\\ 2\\pi$ |
| $\\cos x = -1$ | $x = \\pi + 2k\\pi$ | $\\pi$ |`,
  },
  {
    type: 'rule',
    title: 'Összetett argumentum: sin(bx + c) = a és cos(bx + c) = a',
    body: `Ha a szinusz vagy koszinusz belsejében nem egyszerűen $x$, hanem például $2x$ vagy $x - \\dfrac{\\pi}{4}$ áll, **mindig az egész belső kifejezésre** írd fel a megoldássorozatokat, és **csak a végén** fejezd ki belőle az $x$-et!

**Például** $\\sin(2x) = 1$:
$$
2x = \\frac{\\pi}{2} + 2k\\pi \\quad \\Longrightarrow \\quad x = \\frac{\\pi}{4} + k\\pi \\quad (k \\in \\mathbb{Z}).
$$

Figyeld meg: a $+2k\\pi$ tagot is el kell osztani $2$-vel, így $+k\\pi$ lesz belőle! Ezért a $[0; 2\\pi]$ intervallumon **két** megoldás is adódik: $x_1 = \\dfrac{\\pi}{4}$ ($k = 0$) és $x_2 = \\dfrac{5\\pi}{4}$ ($k = 1$).`,
  },

  {
    type: 'check',
    questions: [
      {
        question: 'Melyek a $\\sin x = \\dfrac{\\sqrt{3}}{2}$ egyenlet megoldásai a $[0^\\circ; 360^\\circ]$ intervallumon?',
        options: [
          '$60^\\circ$ és $300^\\circ$',
          '$60^\\circ$ és $120^\\circ$',
          '$30^\\circ$ és $150^\\circ$',
          '$120^\\circ$ és $240^\\circ$',
        ],
        correct: 1,
        feedback: 'Alapgyök $\\alpha = 60^\\circ$, a másik gyök szinusznál $180^\\circ - 60^\\circ = 120^\\circ$.',
      },
      {
        question: 'Melyek a $\\cos x = -\\dfrac{1}{2}$ egyenlet megoldásai a $[0; 2\\pi]$ intervallumon?',
        options: [
          '$\\dfrac{\\pi}{3}$ és $\\dfrac{5\\pi}{3}$',
          '$\\dfrac{2\\pi}{3}$ és $\\dfrac{4\\pi}{3}$',
          '$\\dfrac{5\\pi}{6}$ és $\\dfrac{7\\pi}{6}$',
          '$\\dfrac{2\\pi}{3}$ és $\\dfrac{5\\pi}{3}$',
        ],
        correct: 1,
        feedback: '$\\cos\\!\\left(\\dfrac{2\\pi}{3}\\right) = -\\dfrac{1}{2}$, a másik megoldás $2\\pi - \\dfrac{2\\pi}{3} = \\dfrac{4\\pi}{3}$.',
      },
      {
        question: 'Hány megoldása van a $\\cos(2x) = 1$ egyenletnek a $[0; 2\\pi]$ zárt intervallumon?',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correct: 2,
        feedback: '$2x = 2k\\pi \\Rightarrow x = k\\pi$. A $[0; 2\\pi]$ zárt intervallumba $k = 0, 1, 2$ esik: $x \\in \\{0;\\ \\pi;\\ 2\\pi\\}$, összesen $3$ megoldás.',
      },
    ],
  },

  // ── 6. A tg x függvény grafikonja, aszimptotái és a tg x = a egyenlet (EMELT) ──
  { type: 'section', levels: EMELT, title: 'A tg x függvény grafikonja, aszimptotái és a tg x = a egyenlet' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'A tangensfüggvény',
    body: `A **tangensfüggvény** definíciója:

$$
\\operatorname{tg} x = \\frac{\\sin x}{\\cos x}, \\qquad x \\neq \\frac{\\pi}{2} + k\\pi \\quad (k \\in \\mathbb{Z}).
$$

Azokon a helyeken, ahol $\\cos x = 0$ (azaz $x = \\dfrac{\\pi}{2} + k\\pi$), a függvény **nincs értelmezve**, és grafikonjának **függőleges aszimptotái** vannak.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TanFunctionGraph />,
    caption: 'Az y = tg x függvény ágai: szigorúan növekvő minden ágon, periódusa T = π, értékkészlete a teljes ℝ, és a tg x = a egyenletnek egyetlen sorozat a megoldása.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A tg x függvény jellemzése és a tg x = a egyenlet',
    body: `- **Értelmezési tartomány:** $D = \\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.
- **Értékkészlet:** $R = \\mathbb{R}$ (nincs sem maximuma, sem minimuma, nem korlátos!).
- **Zérushelyek:** $x = k\\pi$ ($k \\in \\mathbb{Z}$).
- **Paritás:** **páratlan** ($\\operatorname{tg}(-x) = -\\operatorname{tg} x$).
- **Legkisebb pozitív periódus:** **$T = \\pi$** ($180^\\circ$) — feleakkora, mint a $\\sin x$-é és $\\cos x$-é!
- **Monotonitás:** minden $\\left]-\\dfrac{\\pi}{2} + k\\pi;\\ \\dfrac{\\pi}{2} + k\\pi\\right[$ ágon **szigorúan növekvő** (de az egész $D$-n nem monoton az ugrások miatt!).

**A $\\operatorname{tg} x = a$ egyenlet megoldása:** mivel $R = \\mathbb{R}$, **minden $a \\in \\mathbb{R}$ esetén** van megoldás, és csak **egyetlen** megoldássorozat:
$$
\\operatorname{tg} x = a \\quad \\Longleftrightarrow \\quad x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z}),
$$
ahol $\\alpha \\in \\left]-\\dfrac{\\pi}{2};\\ \\dfrac{\\pi}{2}\\right[$ az egyetlen alapgyök, amelyre $\\operatorname{tg} \\alpha = a$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Nevezetes tangensértékek, amelyekből azonnal megvan az alapgyök',
    body: `Érdemes fejből tudni a három alapszöget és negatív párjaikat:
- $\\operatorname{tg} 0 = 0$,
- $\\operatorname{tg}\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{3}$, $\\quad \\operatorname{tg}\\!\\left(\\dfrac{\\pi}{4}\\right) = 1$, $\\quad \\operatorname{tg}\\!\\left(\\dfrac{\\pi}{3}\\right) = \\sqrt{3}$.

A páratlanság miatt negatív jobb oldalnál egyszerűen mínuszt teszünk elé: például $\\operatorname{tg} x = -\\sqrt{3} \\implies x = -\\dfrac{\\pi}{3} + k\\pi$.`,
  },

  // ── 7. Transzformált trigonometrikus függvények (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Transzformált trigonometrikus függvények: amplitúdó, periódus és eltolás' },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TransformedSinGraph />,
    caption: 'Az f(x) = 2·sin(2x) + 1 függvény: az y = 1 középvonal körül A = 2 amplitúdóval rezeg (R = [−1; 3]), periódusa pedig felére csökken (T = π).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az f(x) = A · sin(ωx + φ) + d (és cos) paramétereinek jelentése',
    body: `A $g(x) = A\\sin(\\omega x + \\varphi) + d$ (és hasonlóan $A\\cos(\\omega x + \\varphi) + d$, ahol $A \\neq 0$, $\\omega > 0$) függvény minden fontos jellemzője közvetlenül leolvasható:

1. **Amplitúdó:** $\\lvert A \\rvert$ (a középvonaltól mért legnagyobb kitérés; ha $A < 0$, az $x$-tengelyre is tükröződik).
2. **Középvonal (függőleges eltolás):** $y = d$.
3. **Értékkészlet:** $R_g = [d - \\lvert A \\rvert;\\ d + \\lvert A \\rvert]$; maximumérték $d + \\lvert A \\rvert$, minimumérték $d - \\lvert A \\rvert$.
4. **Legkisebb pozitív periódus:**
$$
T = \\frac{2\\pi}{\\omega} \\qquad \\left(\\text{tangensnél } T = \\frac{\\pi}{\\omega}\\right).
$$
5. **Fáziseltolás (vízszintes eltolás):** **először emeld ki $\\omega$-t!**
$$
\\omega x + \\varphi = \\omega\\!\\left(x + \\frac{\\varphi}{\\omega}\\right) \\implies \\text{eltolás } -\\frac{\\varphi}{\\omega}\\text{-val az } x\\text{-tengely mentén.}
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kiemelés nélkül elrontod a vízszintes eltolást!',
    body: `Az $f(x) = \\sin\\!\\left(2x - \\dfrac{\\pi}{3}\\right)$ függvény **NEM** $\\dfrac{\\pi}{3}$-mal van jobbra tolva!
Írd át kiemeléssel:
$$
2x - \\frac{\\pi}{3} = 2\\!\\left(x - \\frac{\\pi}{6}\\right).
$$
A helyes eltolás tehát **jobbra $\\dfrac{\\pi}{6}$** (és vízszintes összenyomás felére, így $T = \\pi$). Ellenőrzés: $x = \\dfrac{\\pi}{6}$ esetén $2 \\cdot \\dfrac{\\pi}{6} - \\dfrac{\\pi}{3} = 0$, tehát tényleg itt indul a hullám!`,
  },

  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi az $f(x) = -3\\cos\\!\\left(4x + \\dfrac{\\pi}{2}\\right) + 5$ függvény legkisebb pozitív periódusa és értékkészlete?',
        options: [
          '$T = \\dfrac{\\pi}{2}$, $R = [2; 8]$',
          '$T = 8\\pi$, $R = [2; 8]$',
          '$T = \\dfrac{\\pi}{2}$, $R = [-8; -2]$',
          '$T = \\dfrac{\\pi}{4}$, $R = [2; 8]$',
        ],
        correct: 0,
        feedback: '$\\omega = 4 \\implies T = \\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$. Az amplitúdó $\\lvert -3 \\rvert = 3$, a középvonal $d = 5$, ezért $R = [5 - 3;\\ 5 + 3] = [2; 8]$.',
      },
      {
        question: 'Melyik a $\\operatorname{tg}(2x) = 1$ egyenlet általános megoldása ($k \\in \\mathbb{Z}$)?',
        options: [
          '$x = \\dfrac{\\pi}{8} + k\\pi$',
          '$x = \\dfrac{\\pi}{8} + k\\dfrac{\\pi}{2}$',
          '$x = \\dfrac{\\pi}{4} + k\\dfrac{\\pi}{2}$',
          '$x = \\pm\\dfrac{\\pi}{8} + k\\pi$',
        ],
        correct: 1,
        feedback: '$2x = \\dfrac{\\pi}{4} + k\\pi$, majd osztunk $2$-vel (a periódus-tagot is!): $x = \\dfrac{\\pi}{8} + k\\dfrac{\\pi}{2}$.',
      },
      {
        question: 'Mely $x$ helyeken NINCS értelmezve a $g(x) = \\operatorname{tg}\\!\\left(x - \\dfrac{\\pi}{6}\\right)$ függvény?',
        options: [
          '$x = \\dfrac{\\pi}{3} + k\\pi$',
          '$x = \\dfrac{2\\pi}{3} + k\\pi$',
          '$x = \\dfrac{\\pi}{2} + k\\pi$',
          '$x = \\dfrac{\\pi}{6} + k\\pi$',
        ],
        correct: 1,
        feedback: 'Kikötés: $x - \\dfrac{\\pi}{6} \\neq \\dfrac{\\pi}{2} + k\\pi \\implies x \\neq \\dfrac{\\pi}{2} + \\dfrac{\\pi}{6} + k\\pi = \\dfrac{2\\pi}{3} + k\\pi$.',
      },
    ],
  },

  // ── 8. Összetett egyenletek: másodfokú egyenletre visszavezethető típusok (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Összetett egyenletek: másodfokú egyenletre visszavezethető típusok' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Másodfokú egyenletre visszavezetés: azonos szögfüggvény + helyettesítés',
    body: `Ha az egyenletben $\\sin^2 x$ és $\\cos x$ (vagy $\\cos^2 x$ és $\\sin x$) együtt szerepel, a **Pitagorasz-azonossággal** váltsd át a négyzetes tagot a lineáris tag szögfüggvényére:

$$
\\sin^2 x = 1 - \\cos^2 x \\qquad \\text{vagy} \\qquad \\cos^2 x = 1 - \\sin^2 x.
$$

Ezután vezess be új ismeretlent ($t = \\sin x$ vagy $t = \\cos x$), **a kikötéssel együtt**:
$$
-1 \\le t \\le 1.
$$

Oldd meg a másodfokú egyenletet $t$-re, **szűrd ki** azokat a gyököket, amelyekre $\\lvert t \\rvert > 1$, majd a megmaradt értékekre oldd meg az alapegyenletet!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kétszeres szögű koszinusz átírása másodfokú egyenlethez',
    body: `Gyakori emelt érettségi trükk, amikor $\\cos(2x)$ és $\\sin x$ (vagy $\\cos x$) szerepel együtt. Használd a $\\cos(2x)$ megfelelő alakját:
- Ha $\\sin x$ van mellette: **$\\cos(2x) = 1 - 2\\sin^2 x$**.
- Ha $\\cos x$ van mellette: **$\\cos(2x) = 2\\cos^2 x - 1$**.

Így egyetlen lépésben egynemű, másodfokú egyenletet kapsz $t = \\sin x$-re vagy $t = \\cos x$-re.`,
  },

  // ── 9. Szorzattá alakítás és homogén lineáris egyenlet (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Szorzattá alakítás és homogén lineáris egyenlet: a·sin x + b·cos x = 0' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szorzattá alakítás — soha ne ossz ismeretlent tartalmazó kifejezéssel!',
    body: `Ha az egyenlet egyik oldalát $0$-ra rendezve közös tényező emelhető ki (gyakran a $\\sin(2x) = 2\\sin x\\cos x$ azonosság után), akkor **szorzattá alakítunk**, és alkalmazzuk a szorzat nulla tételét:

$$
\\sin(2x) - \\cos x = 0 \\iff 2\\sin x\\cos x - \\cos x = 0 \\iff \\cos x \\cdot (2\\sin x - 1) = 0.
$$

Innen két külön ág adódik:
1. $\\cos x = 0 \\implies x = \\dfrac{\\pi}{2} + k\\pi$,
2. $2\\sin x - 1 = 0 \\implies \\sin x = \\dfrac{1}{2} \\implies x = \\dfrac{\\pi}{6} + 2k\\pi$ vagy $x = \\dfrac{5\\pi}{6} + 2k\\pi$.

Ha elosztottál volna $\\cos x$-szel, **elvesztetted volna a $\\cos x = 0$ teljes megoldássorozatot!**`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Homogén lineáris egyenlet: a·sin x + b·cos x = 0 (a ≠ 0, b ≠ 0)',
    body: `Itt **szabad** (és érdemes) osztani $\\cos x$-szel, de **kötelező előtte megindokolni**, miért nem veszítünk gyököt!
- Ha $\\cos x = 0$ lenne, akkor az egyenletből $a\\sin x = 0 \\implies \\sin x = 0$ következne.
- De $\\sin^2 x + \\cos^2 x = 1$ miatt **$\\sin x$ és $\\cos x$ nem lehet egyszerre $0$!**
- Ezért $\\cos x \\neq 0$ biztosan teljesül minden megoldásra, tehát gyökvesztés nélkül oszthatunk $\\cos x$-szel:

$$
a\\sin x + b\\cos x = 0 \\quad \\Longleftrightarrow \\quad a\\operatorname{tg} x + b = 0 \\quad \\Longleftrightarrow \\quad \\operatorname{tg} x = -\\frac{b}{a}.
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor szabad osztani cos x-szel, és mikor tilos?',
    body: `- **TILOS** (gyökvesztés!): ha az egyenlet minden tagjában szerepel $\\cos x$, pl. $2\\sin x\\cos x = \\cos x$. Itt $\\cos x = 0$ igenis megoldás — **emelj ki**, ne ossz!
- **SZABAD** (indoklással!): $a\\sin x + b\\cos x = 0$ ($a, b \\neq 0$) esetén, mert ha $\\cos x = 0$, akkor $\\sin x = \\pm 1$, így $a(\\pm 1) + 0 \\neq 0$, tehát $\\cos x = 0$ nem megoldás.`,
  },

  // ── 10. Trigonometrikus egyenlőtlenségek megoldása (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Trigonometrikus egyenlőtlenségek megoldása egységkörrel és grafikonnal' },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TrigInequalityGraph />,
    caption: 'A sin x > 1/2 egyenlőtlenség megoldása [0; 2π]-n: a határértékek (π/6 és 5π/6) megkeresése után az egységkör felső ívéről leolvasható a ]π/6; 5π/6[ nyílt intervallum.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Trigonometrikus egyenlőtlenségek 4 lépéses receptje',
    body: `1. **Határegyenlet:** oldd meg a megfelelő egyenlőséget (pl. $\\sin x = a$ vagy $\\cos x = a$) egy alap-perióduson ($[0; 2\\pi]$ vagy $[-\\pi; \\pi]$).
2. **Ábrázolás:** rajzold fel az **egységkört** (vagy a függvény grafikonját), és húzd be a határvonalat ($y = a$ szinusznál, $x = a$ koszinusznál).
3. **Ív kiválasztása:** színezéssel jelöld ki a feltételnek megfelelő körívet ($>$ esetén felül/jobbra, $<$ esetén alul/balra), és ügyelj a végpontokra (**szigorú** $<, >$: nyitott végpont $]\\dots[$; **megengedő** $\\le, \\ge$: zárt végpont $[\\dots]$).
4. **Általánosítás (ha $\\mathbb{R}$-en kell):** írd hozzá mindkét végponthoz a $+2k\\pi$ periódus-tagot ($k \\in \\mathbb{Z}$), és ellenőrizd, hogy a bal végpont kisebb legyen a jobb végpontnál!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne írj fordított intervallumot koszinuszos egyenlőtlenségnél!',
    body: `A $\\cos x > \\dfrac{1}{2}$ egyenlőtlenségnél a jobb oldali körív a $-\\dfrac{\\pi}{3}$ szögtől a $+\\dfrac{\\pi}{3}$ szögig tart!
- A teljes $\\mathbb{R}$-en a legegyszerűbb alak: **$-\\dfrac{\\pi}{3} + 2k\\pi < x < \\dfrac{\\pi}{3} + 2k\\pi$** ($k \\in \\mathbb{Z}$).
- A **$[0; 2\\pi]$** intervallumon viszont ez **két külön darabra** szakad: $\\left[0;\\ \\dfrac{\\pi}{3}\\right[ \\cup \\left]\\dfrac{5\\pi}{3};\\ 2\\pi\\right]$! (Az $x = 0$ és $x = 2\\pi$ végpontokban $\\cos = 1 > \\frac{1}{2}$, ezért azok zártak!)`,
  },

  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'A $2\\sin^2 x - 3\\sin x + 1 = 0$ egyenletben $t = \\sin x$ helyettesítéssel mely $t$-értékek adódnak?',
        options: [
          '$t_1 = 1$ és $t_2 = \\dfrac{1}{2}$',
          '$t_1 = 1$ és $t_2 = 2$',
          '$t_1 = -1$ és $t_2 = -\\dfrac{1}{2}$',
          '$t_1 = 2$ és $t_2 = \\dfrac{1}{2}$',
        ],
        correct: 0,
        feedback: '$2t^2 - 3t + 1 = (2t - 1)(t - 1) = 0 \\implies t_1 = 1$, $t_2 = \\dfrac{1}{2}$. Mindkettő esik a $[-1; 1]$ intervallumba!',
      },
      {
        question: 'Hogyan oldjuk meg helyesen a $\\sin x + \\cos x = 0$ egyenletet?',
        options: [
          'Osztunk $\\cos x$-szel (mert $\\cos x = 0$ nem megoldás): $\\operatorname{tg} x = -1 \\implies x = -\\dfrac{\\pi}{4} + k\\pi$',
          'Osztunk $\\cos x$-szel: $\\operatorname{tg} x = 1 \\implies x = \\dfrac{\\pi}{4} + k\\pi$',
          'Négyzetre emelünk: $\\sin^2 x + \\cos^2 x = 0$, így nincs megoldás',
          'Kiemelünk $\\cos x$-et: $\\cos x = 0$ az egyik megoldás',
        ],
        correct: 0,
        feedback: 'Ha $\\cos x = 0$, akkor $\\sin x = \\pm 1 \\neq 0$, tehát $\\cos x \\neq 0$. Osztva $\\cos x$-szel: $\\operatorname{tg} x = -1 \\implies x = -\\dfrac{\\pi}{4} + k\\pi$.',
      },
      {
        question: 'Mi a $\\cos x \\le -\\dfrac{1}{2}$ egyenlőtlenség megoldáshalmaza a $[0; 2\\pi]$ intervallumon?',
        options: [
          '$\\left[\\dfrac{\\pi}{3};\\ \\dfrac{5\\pi}{3}\\right]$',
          '$\\left[\\dfrac{2\\pi}{3};\\ \\dfrac{4\\pi}{3}\\right]$',
          '$\\left]\\dfrac{2\\pi}{3};\\ \\dfrac{4\\pi}{3}\\right[$',
          '$\\left[0;\\ \\dfrac{2\\pi}{3}\\right] \\cup \\left[\\dfrac{4\\pi}{3};\\ 2\\pi\\right]$',
        ],
        correct: 1,
        feedback: 'A $\\cos x = -\\dfrac{1}{2}$ gyökei $[0; 2\\pi]$-n $\\dfrac{2\\pi}{3}$ és $\\dfrac{4\\pi}{3}$. A $-\\dfrac{1}{2}$-től balra eső körív pontosan a zárt $\\left[\\dfrac{2\\pi}{3};\\ \\dfrac{4\\pi}{3}\\right]$ intervallum.',
      },
      {
        question: 'Hány megoldása van a $\\sin(2x) = 2\\cos x$ egyenletnek a $[0; 2\\pi[$ félig nyílt intervallumon?',
        options: ['$1$', '$2$', '$3$', '$4$'],
        correct: 1,
        feedback: '$2\\sin x\\cos x - 2\\cos x = 2\\cos x(\\sin x - 1) = 0$. Innen $\\cos x = 0 \\implies x \\in \\left\\{\\dfrac{\\pi}{2};\\ \\dfrac{3\\pi}{2}\\right\\}$, és $\\sin x = 1 \\implies x = \\dfrac{\\pi}{2}$ (már szerepel). Így összesen $2$ különböző megoldás van!',
      },
    ],
  },

  // ── Összefoglalás ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**$\\sin x$ és $\\cos x$ közös tulajdonságai:** $D = \\mathbb{R}$, $R = [-1; 1]$, alap-periódus $T = 2\\pi$ ($360^\\circ$).',
      '**Különbségük:** $\\sin x$ páratlan ($\\sin 0 = 0$, max: $\\frac{\\pi}{2}$, min: $\\frac{3\\pi}{2}$); $\\cos x$ páros ($\\cos 0 = 1$, max: $0, 2\\pi$, min: $\\pi$).',
      '**$\\sin x = a$ ($\\lvert a \\rvert \\le 1$):** $x_1 = \\alpha + 2k\\pi$, $x_2 = \\pi - \\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$). Ha $\\lvert a \\rvert > 1$, nincs megoldás!',
      '**$\\cos x = a$ ($\\lvert a \\rvert \\le 1$):** $x_{1,2} = \\pm \\alpha + 2k\\pi$ ($k \\in \\mathbb{Z}$); a $[0; 2\\pi]$ intervallumon $\\alpha$ és $2\\pi - \\alpha$.',
      '**Speciális értékek ($0, 1, -1$):** az egységkör négy tengelypontjáról azonnal leolvashatók; összetett argumentumnál ($2x$) a $+2k\\pi$-t is el kell osztani!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**$\\operatorname{tg} x$ függvény:** $D = \\mathbb{R} \\setminus \\{\\frac{\\pi}{2} + k\\pi\\}$, $R = \\mathbb{R}$, páratlan, periódus $T = \\pi$; a $\\operatorname{tg} x = a$ egyenlet megoldása $x = \\alpha + k\\pi$.',
      '**Transzformált hullám ($A\\sin(\\omega x + \\varphi) + d$):** amplitúdó $\\lvert A \\rvert$, középvonal $y = d$, értékkészlet $[d - \\lvert A \\rvert;\\ d + \\lvert A \\rvert]$, periódus $T = \\dfrac{2\\pi}{\\omega}$; fáziseltoláshoz mindig emeld ki $\\omega$-t!',
      '**Másodfokúra visszavezetés:** használd $\\sin^2 x + \\cos^2 x = 1$ (vagy $\\cos 2x$) azonosságot, vezess be $t \\in [-1; 1]$ új ismeretlent, és szűrd ki a $\\lvert t \\rvert > 1$ gyököket!',
      '**Szorzattá alakítás vs. osztás:** közös tényezőt ($\\cos x$) mindig emelj ki (soha ne ossz vele!); homogén $a\\sin x + b\\cos x = 0$ egyenletnél indoklással ($\\cos x \\neq 0$) oszthatsz $\\cos x$-szel.',
      '**Egyenlőtlenségek:** határegyenlet → egységkör/grafikon → megfelelő körív leolvasása (nyitott/zárt végpontok!) → $+2k\\pi$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott példát, az 5 leggyakoribb hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
