import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ContinuityTypesFigure,
  FamousLimitsFigure,
  HorizontalAsymptoteFigure,
  InfOverInfFigure,
  OneSidedLimitFigure,
  VerticalAsymptoteFigure,
  ZeroOverZeroFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.1 Függvény határértéke, folytonosság – KIDOLGOZOTT FELADATOK (csak emelt szint).
 * Minden `basedOn` pontosan egyezik a theory.tsx egy szakaszcímével.
 */
export const hatarertekExamples: GradLessonBlock[] = [
  // ── 10 kidolgozott példa ───────────────────────────────────
  {
    type: 'example',
    title: 'Határérték egy lyukas függvénynél',
    difficulty: 1,
    basedOn: 'Függvény határértéke véges helyen',
    problem: `Legyen $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2}, & \\text{ha } x \\ne 2, \\\\ 1, & \\text{ha } x = 2. \\end{cases}$ Határozd meg a $\\lim_{x \\to 2} f(x)$ határértéket, és döntsd el, egyenlő-e $f(2)$-vel!`,
    figure: <ZeroOverZeroFigure />,
    steps: [
      {
        text: `Határérték számításakor $x \\ne 2$, ezért a függvény első képletét használjuk: $\\frac{x^2 - 4}{x - 2}$.`,
      },
      {
        text: `Behelyettesítéssel $\\frac{0}{0}$ adódik, ezért szorzattá alakítjuk a számlálót és egyszerűsítünk $(x - 2)$-vel:
$$
\\frac{x^2 - 4}{x - 2} = \\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \\quad (x \\ne 2).
$$`,
      },
      {
        text: `Most már behelyettesíthetünk: $\\lim_{x \\to 2} (x + 2) = 2 + 2 = 4$. Ez **eltér** az $f(2) = 1$ értéktől (a grafikonon az $(2; 4)$ pontban lyuk van).`,
      },
    ],
    answer: `$\\lim_{x \\to 2} f(x) = 4$, ami nem egyenlő $f(2) = 1$-gyel.`,
  },
  {
    type: 'example',
    title: 'Abszolútértékes törtfüggvény két oldali határértéke',
    difficulty: 2,
    basedOn: 'Bal és jobb oldali határérték',
    problem: `Vizsgáld meg, létezik-e a $\\lim_{x \\to 3} \\frac{\\lvert x - 3 \\rvert}{x^2 - 9}$ határérték!`,
    figure: <OneSidedLimitFigure />,
    steps: [
      {
        text: `Az $x = 3$ az abszolútérték nullhelye, ezért külön kell vizsgálni a jobb és a bal oldali határértéket.`,
      },
      {
        text: `**Jobb oldali határérték ($x \\to 3^+$):** itt $x > 3$, tehát $\\lvert x - 3 \\rvert = x - 3$:
$$
\\lim_{x \\to 3^+} \\frac{x - 3}{(x - 3)(x + 3)} = \\lim_{x \\to 3^+} \\frac{1}{x + 3} = \\frac{1}{6}.
$$`,
      },
      {
        text: `**Bal oldali határérték ($x \\to 3^-$):** itt $x < 3$, tehát $\\lvert x - 3 \\rvert = -(x - 3)$:
$$
\\lim_{x \\to 3^-} \\frac{-(x - 3)}{(x - 3)(x + 3)} = \\lim_{x \\to 3^-} \\frac{-1}{x + 3} = -\\frac{1}{6}.
$$`,
      },
      {
        text: `Mivel $A_- = -\\frac{1}{6} \\ne \\frac{1}{6} = A_+$, a kétoldali határérték **nem létezik**.`,
      },
    ],
    answer: `A bal oldali határérték $-\\frac{1}{6}$, a jobb oldali $\\frac{1}{6}$, így a kétoldali határérték **nem létezik**.`,
  },
  {
    type: 'example',
    title: 'Függőleges és vízszintes aszimptota meghatározása',
    difficulty: 1,
    basedOn: 'Határérték a végtelenben és aszimptoták',
    problem: `Add meg az $f(x) = \\frac{2x + 1}{x - 3}$ függvény függőleges és vízszintes aszimptotájának egyenletét!`,
    figure: <VerticalAsymptoteFigure />,
    steps: [
      {
        text: `**Függőleges aszimptota:** a nevező $x = 3$-nál nulla, a számláló ekkor $2 \\cdot 3 + 1 = 7 > 0$.
- Ha $x \\to 3^+$, akkor $x - 3 \\to 0^+$, így $\\lim_{x \\to 3^+} \\frac{2x + 1}{x - 3} = +\\infty$.
- Ha $x \\to 3^-$, akkor $x - 3 \\to 0^-$, így $\\lim_{x \\to 3^-} \\frac{2x + 1}{x - 3} = -\\infty$.

Tehát az **$x = 3$** egyenes függőleges aszimptota.`,
      },
      {
        text: `**Vízszintes aszimptota:** $x$-szel osztva a számlálót és a nevezőt:
$$
\\lim_{x \\to \\pm\\infty} \\frac{2 + \\frac{1}{x}}{1 - \\frac{3}{x}} = \\frac{2 + 0}{1 - 0} = 2.
$$
Tehát az **$y = 2$** egyenes vízszintes aszimptota.`,
      },
    ],
    answer: `Függőleges aszimptota: $x = 3$; vízszintes aszimptota: $y = 2$.`,
  },
  {
    type: 'example',
    title: 'Harmadfokú 0/0 határozatlanság szorzattá alakítással',
    difficulty: 2,
    basedOn: 'A 0/0 típusú határozatlanság feloldása',
    problem: `Számítsd ki a $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 3x + 2}$ határértéket!`,
    steps: [
      {
        text: `Behelyettesítés: $\\frac{2^3 - 8}{2^2 - 6 + 2} = \\frac{0}{0}$ — határozatlan alak, mindkét polinom osztható $(x - 2)$-vel.`,
      },
      {
        text: `Szorzattá alakítás:
- $x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$,
- $x^2 - 3x + 2 = (x - 2)(x - 1)$.`,
      },
      {
        text: `Egyszerűsítünk $(x - 2)$-vel ($x \\ne 2$), majd behelyettesítjük $x = 2$-t:
$$
\\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x - 1} = \\frac{4 + 4 + 4}{2 - 1} = 12.
$$`,
      },
    ],
    answer: `$12$`,
  },
  {
    type: 'example',
    title: 'Gyökös 0/0 határozatlanság konjugálttal',
    difficulty: 2,
    basedOn: 'A 0/0 típusú határozatlanság feloldása',
    problem: `Számítsd ki a $\\lim_{x \\to 5} \\frac{\\sqrt{x + 4} - 3}{x - 5}$ határértéket!`,
    steps: [
      {
        text: `Próba-behelyettesítés: $\\frac{\\sqrt{9} - 3}{5 - 5} = \\frac{0}{0}$. Bővítsük a törtet a számláló konjugáltjával ($\\sqrt{x + 4} + 3$)!`,
      },
      {
        text: `Alkalmazzuk az $(A - B)(A + B) = A^2 - B^2$ azonosságot:
$$
\\frac{(\\sqrt{x + 4} - 3)(\\sqrt{x + 4} + 3)}{(x - 5)(\\sqrt{x + 4} + 3)} = \\frac{(x + 4) - 9}{(x - 5)(\\sqrt{x + 4} + 3)} = \\frac{x - 5}{(x - 5)(\\sqrt{x + 4} + 3)}.
$$`,
      },
      {
        text: `Egyszerűsítünk $(x - 5)$-tel ($x \\ne 5$), majd behelyettesítünk:
$$
\\lim_{x \\to 5} \\frac{1}{\\sqrt{x + 4} + 3} = \\frac{1}{\\sqrt{9} + 3} = \\frac{1}{6}.
$$`,
      },
    ],
    answer: `$\\frac{1}{6}$`,
  },
  {
    type: 'example',
    title: 'Racionális törtfüggvény határértéke a végtelenben',
    difficulty: 1,
    basedOn: 'Az ∞/∞ és az ∞ − ∞ határozatlanság',
    problem: `Számítsd ki a $\\lim_{x \\to +\\infty} \\frac{6x^2 - 5x + 1}{2x^2 + 3x - 4}$ határértéket!`,
    figure: <InfOverInfFigure />,
    steps: [
      {
        text: `Az $x \\to +\\infty$ határátmenet $\\frac{\\infty}{\\infty}$ határozatlan alakot ad. Osszuk el a számlálót és a nevezőt is a nevező legnagyobb hatványával ($x^2$-tel)!`,
      },
      {
        text: `$$
\\lim_{x \\to +\\infty} \\frac{6 - \\frac{5}{x} + \\frac{1}{x^2}}{2 + \\frac{3}{x} - \\frac{4}{x^2}} = \\frac{6 - 0 + 0}{2 + 0 - 0} = \\frac{6}{2} = 3.
$$`,
      },
    ],
    answer: `$3$`,
  },
  {
    type: 'example',
    title: 'Gyökös ∞ − ∞ határozatlanság feloldása',
    difficulty: 3,
    basedOn: 'Az ∞/∞ és az ∞ − ∞ határozatlanság',
    problem: `Számítsd ki a $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 6x} - x\\right)$ határértéket!`,
    steps: [
      {
        text: `Ha $x \\to +\\infty$, mindkét tag $+\\infty$-be tart, tehát $\\infty - \\infty$ határozatlanságunk van. Bővítsük a kifejezést a konjugáltjával ($\\sqrt{x^2 + 6x} + x$)!`,
      },
      {
        text: `$$
\\sqrt{x^2 + 6x} - x = \\frac{(x^2 + 6x) - x^2}{\\sqrt{x^2 + 6x} + x} = \\frac{6x}{\\sqrt{x^2 + 6x} + x}.
$$`,
      },
      {
        text: `Most már $\\frac{\\infty}{\\infty}$ alakot kaptunk. Mivel $x \\to +\\infty$, $x > 0$, így $\\sqrt{x^2} = x$. Emeljünk ki $x$-et a gyök alól, majd osszunk $x$-szel:
$$
\\lim_{x \\to +\\infty} \\frac{6x}{x\\sqrt{1 + \\frac{6}{x}} + x} = \\lim_{x \\to +\\infty} \\frac{6}{\\sqrt{1 + \\frac{6}{x}} + 1} = \\frac{6}{\\sqrt{1 + 0} + 1} = \\frac{6}{2} = 3.
$$`,
      },
    ],
    answer: `$3$`,
  },
  {
    type: 'example',
    title: 'Nevezetes határértékek alkalmazása (sin x / x és e)',
    difficulty: 2,
    basedOn: 'Nevezetes határértékek',
    problem: `Számítsd ki az alábbi két határértéket:
a) $\\lim_{x \\to 0} \\frac{\\sin(6x)}{2x}$
b) $\\lim_{x \\to +\\infty} \\left(1 - \\frac{2}{x}\\right)^{3x}$`,
    figure: <FamousLimitsFigure />,
    steps: [
      {
        text: `**a)** A szinusz argumentuma $6x$, ezért a nevezőben is $6x$-et hozunk létre ($2x = \\frac{1}{3} \\cdot 6x$):
$$
\\lim_{x \\to 0} \\frac{\\sin(6x)}{2x} = \\lim_{x \\to 0} \\left(3 \\cdot \\frac{\\sin(6x)}{6x}\\right) = 3 \\cdot 1 = 3.
$$`,
      },
      {
        text: `**b)** Használjuk a $\\lim_{x \\to +\\infty} \\left(1 + \\frac{a}{x}\\right)^x = e^a$ nevezetes határértéket $a = -2$-vel:
$$
\\lim_{x \\to +\\infty} \\left(1 + \\frac{-2}{x}\\right)^{3x} = \\lim_{x \\to +\\infty} \\left[\\left(1 + \\frac{-2}{x}\\right)^x\\right]^3 = \\left(e^{-2}\\right)^3 = e^{-6} = \\frac{1}{e^6}.
$$`,
      },
    ],
    answer: `a) $3$; b) $e^{-6} = \\frac{1}{e^6}$.`,
  },
  {
    type: 'example',
    title: 'Darabonként definiált függvény folytonossá tétele',
    difficulty: 2,
    basedOn: 'Folytonosság és szakadástípusok',
    problem: `Mely $a$ és $b$ valós számok esetén folytonos az $x = 2$ helyen az alábbi függvény?
$$
f(x) = \\begin{cases} ax + 3, & \\text{ha } x < 2, \\\\ 5, & \\text{ha } x = 2, \\\\ x^2 + b, & \\text{ha } x > 2. \\end{cases}
$$`,
    figure: <ContinuityTypesFigure />,
    steps: [
      {
        text: `A folytonossághoz $\\lim_{x \\to 2^-} f(x) = f(2) = \\lim_{x \\to 2^+} f(x)$ szükséges. Tudjuk, hogy $f(2) = 5$.`,
      },
      {
        text: `**Bal oldali határérték:** $\\lim_{x \\to 2^-} (ax + 3) = 2a + 3$. Ennek $5$-tel kell egyenlőnek lennie:
$$
2a + 3 = 5 \\implies a = 1.
$$`,
      },
      {
        text: `**Jobb oldali határérték:** $\\lim_{x \\to 2^+} (x^2 + b) = 4 + b$. Ennek is $5$-tel kell egyenlőnek lennie:
$$
4 + b = 5 \\implies b = 1.
$$`,
      },
    ],
    answer: `$a = 1$ és $b = 1$ esetén folytonos az $x = 2$ helyen (és így a teljes $\\mathbb{R}$-en).`,
  },
  {
    type: 'example',
    title: 'Gyöklétezés és egyértelműség a Bolzano-tétellel',
    difficulty: 2,
    basedOn: 'A Bolzano–Darboux-tulajdonság',
    problem: `Igazold, hogy az $x^3 + 2x - 5 = 0$ egyenletnek **pontosan egy** valós megoldása van az $(1; 2)$ intervallumon!`,
    steps: [
      {
        text: `Legyen $f(x) = x^3 + 2x - 5$. Mivel $f$ polinomfüggvény, a teljes $\\mathbb{R}$-en, így az $[1; 2]$ zárt intervallumon is **folytonos**.`,
      },
      {
        text: `Számítsuk ki a függvényértékeket a végpontokban:
- $f(1) = 1^3 + 2 \\cdot 1 - 5 = -2 < 0$,
- $f(2) = 2^3 + 2 \\cdot 2 - 5 = 7 > 0$.

Mivel $f(1) \\cdot f(2) < 0$, a **Bolzano-tétel** szerint létezik legalább egy $c \\in (1; 2)$, amelyre $f(c) = 0$.`,
      },
      {
        text: `**Egyértelműség:** az $x \\mapsto x^3$ és az $x \\mapsto 2x$ függvény is szigorúan növekvő a teljes $\\mathbb{R}$-en, így összegük ($x^3 + 2x - 5$) is **szigorúan növekvő**. Egy szigorúan monoton függvény legfeljebb egyszer veheti fel a $0$ értéket, tehát pontosan egy megoldás van.`,
      },
    ],
    answer: `A folytonosság, az $f(1) < 0 < f(2)$ előjelváltás és a szigorú növekedés miatt pontosan egy valós gyök van az $(1; 2)$ intervallumon.`,
  },

  // ── 5 tipikus hiba ─────────────────────────────────────────
  {
    type: 'mistake',
    title: 'A 0/0 = 1 vagy „nincs határérték” tévhit',
    wrong: `„Behelyettesítettem $x = 2$-t a $\\frac{x^2 - 4}{x - 2}$ törtbe, $\\frac{0}{0}$-t kaptam, tehát a határérték $1$ (vagy nem létezik).”`,
    why: `A $\\frac{0}{0}$ **határozatlan alak** — lehet $0$, lehet bármilyen véges szám (itt $4$), de lehet $\\pm\\infty$ is. Önmagában semmit sem árul el, amíg nem egyszerűsítesz!`,
    right: `Mindig alakítsd szorzattá a számlálót és a nevezőt (vagy bővíts konjugálttal), egyszerűsíts a közös $(x - x_0)$ tényezővel, és csak utána helyettesíts be.`,
  },
  {
    type: 'mistake',
    title: 'Az 1/0 felírása előjelvizsgálat nélkül',
    wrong: `„$\\lim_{x \\to 2} \\frac{1}{x - 2} = \\frac{1}{0} = +\\infty$.”`,
    why: `A nevező balról ($x < 2$) negatív, jobbról ($x > 2$) pozitív! Így balról $-\\infty$, jobbról $+\\infty$ adódik, tehát a **kétoldali** határérték nem $+\\infty$, hanem nem létezik.`,
    right: `Ha a nevező $0$ és a számláló nem $0$, **mindig** vizsgáld meg külön az $x \\to x_0^-$ és $x \\to x_0^+$ előjelét! Csak akkor írhatsz kétoldali $+\\infty$-t (vagy $-\\infty$-t), ha mindkét oldal azonos előjelű (pl. $\\frac{1}{(x-2)^2} \\to +\\infty$).`,
  },
  {
    type: 'mistake',
    title: 'Az ∞ − ∞ = 0 tévhit',
    wrong: `„$\\lim_{x \\to +\\infty} (\\sqrt{x^2 + 6x} - x) = \\infty - \\infty = 0$.”`,
    why: `A végtelen nem egy szám, amit ki lehet vonni önmagából! A $\\sqrt{x^2 + 6x}$ és az $x$ különbsége nagy $x$-ekre nem $0$-hoz, hanem $3$-hoz tart (hiszen $\\sqrt{x^2 + 6x} \\approx x + 3$).`,
    right: `Az $\\infty - \\infty$ határozatlan alak: gyökös különbségnél bővíts a konjugálttal, hogy $\\frac{\\infty}{\\infty}$ alakra juss!`,
  },
  {
    type: 'mistake',
    title: 'Darabonként definiált függvénynél csak az egyik oldal vizsgálata',
    wrong: `„Az $x \\le 2$ ágból kijött, hogy $f(2) = 5$, a bal oldali határérték is $5$, tehát a függvény folytonos.”`,
    why: `Az $x \\le 2$ ág csak a függvényértéket és a bal oldali határértéket adja meg. Ha a jobb oldali ($x > 2$) ág határértéke nem $5$, akkor $x = 2$-nél ugrásos szakadás van!`,
    right: `Csatlakozási pontban mindig **mindhárom** mennyiséget írd fel és tedd egyenlővé: $\\lim_{x \\to x_0^-} f(x) = f(x_0) = \\lim_{x \\to x_0^+} f(x)$.`,
  },
  {
    type: 'mistake',
    title: 'A sin(3x)/x határértéke 1 a 3 helyett',
    wrong: `„Tudjuk, hogy $\\frac{\\sin x}{x} \\to 1$, tehát $\\lim_{x \\to 0} \\frac{\\sin(3x)}{x} = 1$.”`,
    why: `A nevezetes határérték csak akkor $1$, ha a szinusz argumentuma és a nevező **pontosan megegyezik** (és együtt tart $0$-hoz). Itt a szinuszban $3x$ van, a nevezőben csak $x$.`,
    right: `Bővítsd a törtet $3$-mal: $\\frac{\\sin(3x)}{x} = 3 \\cdot \\frac{\\sin(3x)}{3x} \\to 3 \\cdot 1 = 3$.`,
  },

  // ── 3 emelt érettségi feladat pontozással ──────────────────
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Racionális törtfüggvény szakadásai és aszimptotái',
    points: 12,
    problem: `Tekintsük az $f(x) = \\frac{2x^2 - 2x - 4}{x^2 - 4}$ függvényt!
a) Add meg a függvény értelmezési tartományát!
b) Határozd meg a függvény határértékét (vagy féloldali határértékeit) a kimaradó helyeken, és nevezd meg a szakadások típusát!
c) Add meg a grafikon összes függőleges és vízszintes aszimptotájának egyenletét!`,
    figure: <HorizontalAsymptoteFigure />,
    steps: [
      {
        text: `**a) Értelmezési tartomány:** a nevező nem lehet $0$:
$$
x^2 - 4 \\ne 0 \\iff x \\ne -2 \\text{ és } x \\ne 2.
$$
Tehát $D_f = \\mathbb{R} \\setminus \\{-2; 2\\}$.`,
      },
      {
        text: `**b) Határérték az $x = 2$ helyen:** behelyettesítéssel $\\frac{8 - 4 - 4}{4 - 4} = \\frac{0}{0}$. Alakítsuk szorzattá a számlálót és a nevezőt:
$$
f(x) = \\frac{2(x^2 - x - 2)}{(x - 2)(x + 2)} = \\frac{2(x - 2)(x + 1)}{(x - 2)(x + 2)} = \\frac{2(x + 1)}{x + 2} \\quad (x \\ne 2).
$$
Ebből $\\lim_{x \\to 2} f(x) = \\frac{2(2 + 1)}{2 + 2} = \\frac{6}{4} = \\frac{3}{2}$. Mivel a határérték véges, az $x = 2$ helyen **megszüntethető szakadás (lyuk)** van.`,
      },
      {
        text: `**Határérték az $x = -2$ helyen:** az egyszerűsített $\\frac{2(x + 1)}{x + 2}$ alakban a számláló $x \\to -2$ esetén $2(-2 + 1) = -2 < 0$-hoz tart, a nevező pedig $0$-hoz:
- $x \\to -2^+$ esetén $x + 2 \\to 0^+$, így $\\lim_{x \\to -2^+} f(x) = -\\infty$.
- $x \\to -2^-$ esetén $x + 2 \\to 0^-$, így $\\lim_{x \\to -2^-} f(x) = +\\infty$.

Az $x = -2$ helyen **végtelen szakadás** van.`,
      },
      {
        text: `**c) Aszimptoták:**
- **Függőleges aszimptota:** csak az **$x = -2$** egyenes (az $x = 2$-nél lyuk van, nem aszimptota!).
- **Vízszintes aszimptota:**
$$
\\lim_{x \\to \\pm\\infty} \\frac{2x^2 - 2x - 4}{x^2 - 4} = \\lim_{x \\to \\pm\\infty} \\frac{2 - \\frac{2}{x} - \\frac{4}{x^2}}{1 - \\frac{4}{x^2}} = 2,
$$
tehát az **$y = 2$** egyenes vízszintes aszimptota.`,
      },
    ],
    answer: `a) $D_f = \\mathbb{R} \\setminus \\{-2; 2\\}$; b) $x = 2$-nél határérték $\\frac{3}{2}$ (megszüntethető szakadás), $x = -2$-nél balról $+\\infty$, jobbról $-\\infty$ (végtelen szakadás); c) függőleges: $x = -2$, vízszintes: $y = 2$.`,
    scoring: [
      'Értelmezési tartomány helyes megadása ($x \\ne \\pm 2$): 2 pont',
      'Szorzattá alakítás és egyszerűsítés: 2 pont',
      '$\\lim_{x \\to 2} f(x) = \\frac{3}{2}$ és megszüntethető szakadás megnevezése: 2 pont',
      'Féloldali határértékek $x = -2$-nél ($+\\infty$ és $-\\infty$) és végtelen szakadás: 3 pont',
      'Függőleges ($x = -2$) és vízszintes ($y = 2$) aszimptota helyes megadása: 3 pont',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Kétparaméteres függvény folytonossága a teljes ℝ-en',
    points: 14,
    problem: `Határozd meg az $a$ és $b$ valós paraméterek értékét úgy, hogy az alábbi $f : \\mathbb{R} \\to \\mathbb{R}$ függvény a teljes valós számegyenesen folytonos legyen!
$$
f(x) = \\begin{cases} \\dfrac{x^2 - 1}{x - 1}, & \\text{ha } x < 1, \\\\[6pt] ax + b, & \\text{ha } 1 \\le x \\le 3, \\\\[6pt] 6 \\cdot \\dfrac{\\sqrt{x + 6} - 3}{x - 3} + 5, & \\text{ha } x > 3. \\end{cases}
$$`,
    steps: [
      {
        text: `A három nyílt tartományon ($x < 1$, $1 < x < 3$, $x > 3$) a függvény elemi függvényekből áll az értelmezési tartományán belül (hiszen $x < 1$-nél $x - 1 \\ne 0$, $x > 3$-nál $x + 6 > 9 > 0$ és $x - 3 \\ne 0$), ezért ezeken mindenütt folytonos. Csak a két csatlakozási pontban ($x = 1$ és $x = 3$) kell vizsgálni a folytonosságot.`,
      },
      {
        text: `**Folytonosság $x = 1$-ben:**
$$
\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^-} \\frac{(x - 1)(x + 1)}{x - 1} = \\lim_{x \\to 1^-} (x + 1) = 2.
$$
Mivel $f(1) = \\lim_{x \\to 1^+} f(x) = a \\cdot 1 + b = a + b$, az első feltétel:
$$
a + b = 2.
$$`,
      },
      {
        text: `**Folytonosság $x = 3$-ban:** a jobb oldali határértéknél bővítsük a törtet konjugálttal:
$$
\\lim_{x \\to 3^+} \\left(6 \\cdot \\frac{\\sqrt{x + 6} - 3}{x - 3} + 5\\right) = 6 \\cdot \\lim_{x \\to 3^+} \\frac{(x + 6) - 9}{(x - 3)(\\sqrt{x + 6} + 3)} + 5 = 6 \\cdot \\lim_{x \\to 3^+} \\frac{1}{\\sqrt{x + 6} + 3} + 5 = 6 \\cdot \\frac{1}{6} + 5 = 6.
$$
Mivel $f(3) = \\lim_{x \\to 3^-} f(x) = 3a + b$, a második feltétel:
$$
3a + b = 6.
$$`,
      },
      {
        text: `**Egyenletrendszer megoldása:** vonjuk ki az első egyenletet a másodikból:
$$
(3a + b) - (a + b) = 6 - 2 \\implies 2a = 4 \\implies a = 2.
$$
Visszahelyettesítve: $2 + b = 2 \\implies b = 0$. Ellenőrzés: $f(1) = 2$, $f(3) = 6$, mindkét csatlakozás pontos.`,
      },
    ],
    answer: `$a = 2$ és $b = 0$ esetén folytonos a függvény a teljes $\\mathbb{R}$-en.`,
    scoring: [
      'Indoklás, hogy a nyílt részeken elemi függvényként folytonos, csak $x = 1$ és $x = 3$ vizsgálandó: 2 pont',
      'Bal oldali határérték $x = 1$-nél ($2$) és az $a + b = 2$ egyenlet felírása: 3 pont',
      'Konjugálttal bővítés $x = 3$-nál és a jobb oldali határérték ($6$) kiszámítása: 4 pont',
      'A $3a + b = 6$ egyenlet felírása és az egyenletrendszer megoldása ($a = 2$, $b = 0$): 3 pont',
      'Visszaellenőrzés és végső válasz megfogalmazása: 2 pont',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Vegyes határérték-számítás és gyöklétezés igazolása',
    points: 15,
    problem: `Számítsd ki az alábbi három határértéket, majd válaszolj a d) kérdésre!
a) $\\lim_{x \\to 0} \\frac{\\sin(5x)}{\\operatorname{tg}(2x)}$
b) $\\lim_{x \\to +\\infty} \\left(\\sqrt{4x^2 + 12x} - 2x\\right)$
c) $\\lim_{x \\to +\\infty} \\left(\\frac{x + 4}{x + 1}\\right)^{2x}$
d) Igazold, hogy a $2^x + 3x = 10$ egyenletnek pontosan egy valós megoldása van az $(1; 3)$ intervallumon!`,
    steps: [
      {
        text: `**a)** Írjuk fel $\\operatorname{tg}(2x) = \\frac{\\sin(2x)}{\\cos(2x)}$, és rendezzük át a nevezetes határérték alakjára:
$$
\\lim_{x \\to 0} \\frac{\\sin(5x)}{\\operatorname{tg}(2x)} = \\lim_{x \\to 0} \\left(\\frac{5}{2} \\cdot \\frac{\\sin(5x)}{5x} \\cdot \\frac{2x}{\\sin(2x)} \\cdot \\cos(2x)\\right) = \\frac{5}{2} \\cdot 1 \\cdot 1 \\cdot 1 = \\frac{5}{2}.
$$`,
      },
      {
        text: `**b)** Bővítsük a konjugálttal ($\\sqrt{4x^2 + 12x} + 2x$):
$$
\\lim_{x \\to +\\infty} \\frac{(4x^2 + 12x) - 4x^2}{\\sqrt{4x^2 + 12x} + 2x} = \\lim_{x \\to +\\infty} \\frac{12x}{x\\sqrt{4 + \\frac{12}{x}} + 2x} = \\lim_{x \\to +\\infty} \\frac{12}{\\sqrt{4 + \\frac{12}{x}} + 2} = \\frac{12}{2 + 2} = 3.
$$`,
      },
      {
        text: `**c)** Alakítsuk át az alapot $1 + \\frac{3}{x + 1}$ alakra, és vezessük be a $t = x + 1$ új változót ($t \\to +\\infty$, $x = t - 1$):
$$
\\lim_{x \\to +\\infty} \\left(1 + \\frac{3}{x + 1}\\right)^{2x} = \\lim_{t \\to +\\infty} \\left(1 + \\frac{3}{t}\\right)^{2t - 2} = \\lim_{t \\to +\\infty} \\left[\\left(1 + \\frac{3}{t}\\right)^t\\right]^2 \\cdot \\left(1 + \\frac{3}{t}\\right)^{-2} = \\left(e^3\\right)^2 \\cdot 1 = e^6.
$$`,
      },
      {
        text: `**d)** Legyen $g(x) = 2^x + 3x - 10$. Mivel $g$ elemi függvények összege, a teljes $\\mathbb{R}$-en folytonos.
- $g(1) = 2^1 + 3 \\cdot 1 - 10 = -5 < 0$,
- $g(3) = 2^3 + 3 \\cdot 3 - 10 = 7 > 0$.

A Bolzano-tétel miatt az $(1; 3)$ intervallumon van legalább egy gyök. Mivel mind a $2^x$, mind a $3x$ szigorúan növekvő a teljes $\\mathbb{R}$-en, $g$ is szigorúan növekvő, tehát legfeljebb egy gyöke lehet — így **pontosan egy** megoldás létezik az $(1; 3)$ intervallumon.`,
      },
    ],
    answer: `a) $\\frac{5}{2}$; b) $3$; c) $e^6$; d) a folytonosság, az előjelváltás ($g(1) = -5 < 0 < 7 = g(3)$) és a szigorú növekedés igazolja az egyetlen gyök létezését.`,
    scoring: [
      'a) Tangens felírása, nevezetes határérték alkalmazása, $\\frac{5}{2}$ eredmény: 4 pont',
      'b) Konjugálttal bővítés (2 pont), $x$-szel osztás és $3$ eredmény (2 pont): 4 pont',
      'c) $1 + \\frac{3}{x+1}$ alak (1 pont), kitevő átalakítása és $e^6$ eredmény (3 pont): 4 pont',
      'd) Folytonosság + végpontok előjele (Bolzano-tétel, 2 pont) + szigorú monotonitás az egyértelműséghez (1 pont): 3 pont',
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: `Elakadtál egy határozatlan alaknál vagy szakadástípusnál? Nézd át újra az elméleti összefoglalót és a módszertáblázatokat a Tananyag fülön!`,
  },
];
