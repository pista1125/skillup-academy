import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ExponentialFunctionsGraph,
  GraphicalEquationSolveGraph,
  LinearFunctionGraph,
  QuadraticParabolaGraph,
  TrigonometricFunctionsGraph,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.2 Alapfüggvények és grafikonjuk – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező pontosan megegyezik a `theory.tsx` egyik szakaszcímével!
 */
export const alapfuggvenyekExamples: GradLessonBlock[] = [
  // ── 1. Példa (Lineáris) ──
  {
    type: 'example',
    title: 'Lineáris függvény szabálya két pontból',
    difficulty: 1,
    basedOn: 'Lineáris függvény: meredekség és tengelymetszet',
    figure: <LinearFunctionGraph />,
    problem: `Egy lineáris függvény grafikonja áthalad az $A(-2; 5)$ és a $B(4; -7)$ pontokon. Határozza meg a függvény hozzárendelési szabályát, monotonitását és zérushelyét!`,
    steps: [
      {
        text: `Számítsuk ki az egyenes meredekségét a két pont koordinátáiból:
$$
m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{-7 - 5}{4 - (-2)} = \\frac{-12}{6} = -2
$$`,
      },
      {
        text: `Írjuk be az $m = -2$ értéket és az $A(-2; 5)$ pontot az $f(x) = mx + b$ képletbe:
$$
5 = -2 \\cdot (-2) + b \\implies 5 = 4 + b \\implies b = 1
$$
Ellenőrzés a $B(4; -7)$ ponttal: $f(4) = -2 \\cdot 4 + 1 = -7$ — stimmel!`,
      },
      {
        text: `Mivel $m = -2 < 0$, a függvény **szigorúan monoton csökkenő**. Zérushelye:
$$
-2x + 1 = 0 \\implies x = \\frac{1}{2} = 0{,}5
$$`,
      },
    ],
    answer: `$f(x) = -2x + 1$, szigorúan monoton csökkenő, zérushelye $x = 0{,}5$.`,
  },

  // ── 2. Példa (Abszolútérték és négyzetgyök) ──
  {
    type: 'example',
    title: 'Értelmezési tartomány és értékkészlet: |x| és √x',
    difficulty: 1,
    basedOn: 'Abszolútérték- és négyzetgyökfüggvény',
    problem: `Adja meg az $f(x) = |x - 3| - 2$ és a $g(x) = \\sqrt{x + 4} + 1$ függvények értelmezési tartományát, értékkészletét és minimumát!`,
    steps: [
      {
        text: `Az $f(x) = |x - 3| - 2$ függvény minden valós számra értelmezett: $D_f = \\mathbb{R}$. Mivel $|x - 3| \\ge 0$ (és $0$ pontosan $x = 3$ esetén), ezért $|x - 3| - 2 \\ge -2$.`,
      },
      {
        text: `Így $R_f = [-2; \\infty)$, és $f$ minimuma $x = 3$ helyen van, értéke $-2$.`,
      },
      {
        text: `A $g(x) = \\sqrt{x + 4} + 1$ gyökjele alatt nemnegatív szám állhat: $x + 4 \\ge 0 \\implies x \\ge -4$, tehát $D_g = [-4; \\infty)$.`,
      },
      {
        text: `Mivel $\\sqrt{x + 4} \\ge 0$ (és $0$ pontosan $x = -4$ esetén), ezért $g(x) \\ge 1$, tehát $R_g = [1; \\infty)$, minimuma $x = -4$ helyen van, értéke $1$.`,
      },
    ],
    answer: `$f$: $D_f = \\mathbb{R},\\ R_f = [-2; \\infty)$, min: $-2$ ($x = 3$). $g$: $D_g = [-4; \\infty),\\ R_g = [1; \\infty)$, min: $1$ ($x = -4$).`,
  },

  // ── 3. Példa (Másodfokú) ──
  {
    type: 'example',
    title: 'Parabola csúcspontja, értékkészlete és zérushelyei',
    difficulty: 2,
    basedOn: 'Másodfokú függvény és a parabola',
    figure: <QuadraticParabolaGraph />,
    problem: `Adja meg az $f(x) = x^2 - 4x + 1$ másodfokú függvény csúcspontját, szimmetriatengelyét, értékkészletét és zérushelyeit!`,
    steps: [
      {
        text: `Egészítsük teljes négyzetté a kifejezést:
$$
f(x) = (x^2 - 4x + 4) - 4 + 1 = (x - 2)^2 - 3
$$`,
      },
      {
        text: `Innen a csúcspont $V(2; -3)$, a szimmetriatengely az $x = 2$ egyenes. Mivel $a = 1 > 0$, a parabola felfelé nyílik, tehát minimuma $-3$, értékkészlete $R_f = [-3; \\infty)$.`,
      },
      {
        text: `A zérushelyekhez oldjuk meg az $f(x) = 0$ egyenletet a teljes négyzet alakból:
$$
(x - 2)^2 - 3 = 0 \\implies (x - 2)^2 = 3 \\implies x - 2 = \\pm\\sqrt{3}
$$
Innen $x_1 = 2 - \\sqrt{3}$ és $x_2 = 2 + \\sqrt{3}$.`,
      },
    ],
    answer: `Csúcspont: $V(2; -3)$, tengely: $x = 2$, $R_f = [-3; \\infty)$, zérushelyek: $2 - \\sqrt{3}$ és $2 + \\sqrt{3}$.`,
  },

  // ── 4. Példa (Fordított arányosság) ──
  {
    type: 'example',
    title: 'Hiperbola egyenletének meghatározása egy pontból',
    difficulty: 2,
    basedOn: 'Fordított arányosság és hiperbola',
    problem: `Egy $f(x) = \\dfrac{c}{x}$ ($c \\ne 0$) fordított arányosság grafikonja átmegy a $P(-3; 4)$ ponton. Határozza meg $c$ értékét, adja meg, mely síknegyedekben halad a grafikon, és számítsa ki $f(6)$ értékét!`,
    steps: [
      {
        text: `Helyettesítsük be a $P(-3; 4)$ pont koordinátáit a szabályba:
$$
4 = \\frac{c}{-3} \\implies c = -12
$$
Tehát $f(x) = -\\dfrac{12}{x}$.`,
      },
      {
        text: `Mivel $c = -12 < 0$, a hiperbola ágai a **II. és IV. síknegyedben** haladnak, és a $(-\\infty; 0)$, illetve $(0; \\infty)$ intervallumokon külön-külön szigorúan növő.`,
      },
      {
        text: `Helyettesítsük be az $x = 6$ értéket:
$$
f(6) = -\\frac{12}{6} = -2
$$`,
      },
    ],
    answer: `$c = -12$, a grafikon a II. és IV. síknegyedben halad, $f(6) = -2$.`,
  },

  // ── 5. Példa (Exponenciális) ──
  {
    type: 'example',
    title: 'Csökkenő exponenciális függvény értékei és egyenlete',
    difficulty: 2,
    basedOn: 'Exponenciális függvény',
    figure: <ExponentialFunctionsGraph />,
    problem: `Adott az $f(x) = \\left(\\dfrac{1}{3}\\right)^x$ függvény. Számítsa ki $f(-2)$, $f(0)$ és $f(2)$ értékét, majd oldja meg az $f(x) = 9$ egyenletet!`,
    steps: [
      {
        text: `Használjuk a negatív és nulla kitevő definícióját:
$$
f(-2) = \\left(\\frac{1}{3}\\right)^{-2} = 3^2 = 9, \\qquad f(0) = \\left(\\frac{1}{3}\\right)^0 = 1, \\qquad f(2) = \\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}
$$`,
      },
      {
        text: `Megfigyelhető, hogy növekvő $x$ mellett az értékek csökkennek, mert $0 < \\frac{1}{3} < 1$.`,
      },
      {
        text: `Az $f(x) = 9$ egyenletnél hozzuk közös alapra:
$$
\\left(\\frac{1}{3}\\right)^x = 9 = 3^2 = \\left(\\frac{1}{3}\\right)^{-2} \\implies x = -2
$$`,
      },
    ],
    answer: `$f(-2) = 9$, $f(0) = 1$, $f(2) = \\dfrac{1}{9}$; az $f(x) = 9$ egyenlet megoldása $x = -2$.`,
  },

  // ── 6. Példa (Logaritmus) ──
  {
    type: 'example',
    title: 'Logaritmusfüggvény értékei és helyettesítési feladat',
    difficulty: 2,
    basedOn: 'Logaritmusfüggvény',
    problem: `Adott az $f(x) = \\log_2 x$ függvény. Számítsa ki $f(1)$, $f(8)$ és $f\\left(\\dfrac{1}{4}\\right)$ értékét, majd határozza meg, melyik $x$ helyen veszi fel a függvény a $-3$ értéket!`,
    steps: [
      {
        text: `A logaritmus definíciója szerint $\\log_2 x$ az a kitevő, amelyre a $2$-t emelve $x$-et kapunk:
- $2^0 = 1 \\implies f(1) = 0$
- $2^3 = 8 \\implies f(8) = 3$
- $2^{-2} = \\frac{1}{4} \\implies f\\left(\\frac{1}{4}\\right) = -2$`,
      },
      {
        text: `Oldjuk meg a $\\log_2 x = -3$ egyenletet ($x > 0$):
$$
x = 2^{-3} = \\frac{1}{2^3} = \\frac{1}{8} = 0{,}125
$$`,
      },
    ],
    answer: `$f(1) = 0$, $f(8) = 3$, $f\\left(\\dfrac{1}{4}\\right) = -2$; az $f(x) = -3$ megoldása $x = \\dfrac{1}{8}$.`,
  },

  // ── 7. Példa (Grafikus egyenletmegoldás) ──
  {
    type: 'example',
    title: 'Vegyes egyenlet megoldása grafikon és monotonitás segítségével',
    difficulty: 2,
    basedOn: 'Grafikonról leolvasás és egyenletek grafikus megoldása',
    figure: <GraphicalEquationSolveGraph />,
    problem: `Oldja meg a valós számok halmazán a $2^x = 6 - x$ egyenletet, és indokolja, hogy nincs több megoldás!`,
    steps: [
      {
        text: `Tekintsük a két oldalt külön függvényként: $f(x) = 2^x$ és $g(x) = 6 - x$. Mindkettő értelmezési tartománya $\\mathbb{R}$.`,
      },
      {
        text: `Készítsünk gyors értéktáblázatot néhány egész számra:
- $x = 1$: $f(1) = 2$, $g(1) = 5$
- $x = 2$: $f(2) = 4$, $g(2) = 4$ — egyezés!
- $x = 3$: $f(3) = 8$, $g(3) = 3$`,
      },
      {
        text: `A két grafikon a $P(2; 4)$ pontban metszi egymást, tehát $x = 2$ megoldás (ellenőrzés: $2^2 = 4$ és $6 - 2 = 4$).`,
      },
      {
        text: `**Egyértelműség:** Mivel $f(x) = 2^x$ szigorúan monoton növő, míg $g(x) = 6 - x$ szigorúan monoton csökkenő $\\mathbb{R}$-en, grafikonjaik **legfeljebb egy** pontban metszhetik egymást. Tehát $x = 2$ az egyetlen megoldás.`,
      },
    ],
    answer: `Az egyenlet egyetlen valós megoldása $x = 2$.`,
  },

  // ── 8. Példa (Trigonometrikus – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Trigonometrikus egyenlet leolvasása grafikonról',
    difficulty: 2,
    basedOn: 'Trigonometrikus függvények grafikonja és tulajdonságai',
    figure: <TrigonometricFunctionsGraph />,
    problem: `A $\\sin x$ függvény grafikonja segítségével határozza meg a $\\sin x = \\dfrac{1}{2}$ egyenlet összes megoldását a $[0; 2\\pi]$ intervallumon!`,
    steps: [
      {
        text: `Képzeljük el az $y = \\sin x$ hullámot és az $y = \\frac{1}{2}$ vízszintes egyenest a $[0; 2\\pi]$ intervallumon! A szinusz $[0; \\pi]$-n pozitív, $(\\pi; 2\\pi)$-n negatív, tehát minden megoldás a $(0; \\pi)$ intervallumba esik.`,
      },
      {
        text: `Az első síknegyedből ismert alapérték: $\\sin \\dfrac{\\pi}{6} = \\dfrac{1}{2}$, így $x_1 = \\dfrac{\\pi}{6}$.`,
      },
      {
        text: `A szinuszgörbe $[0; \\pi]$-n szimmetrikus az $x = \\dfrac{\\pi}{2}$ egyenesre, ezért a második metszéspont:
$$
x_2 = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}
$$`,
      },
    ],
    answer: `A $[0; 2\\pi]$ intervallumon a két megoldás: $x_1 = \\dfrac{\\pi}{6}$ és $x_2 = \\dfrac{5\\pi}{6}$.`,
  },

  // ── 9. Példa (Exponenciális és logaritmus mélyebben – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Eltolt logaritmusfüggvény vizsgálata és alapok összehasonlítása',
    difficulty: 3,
    basedOn: 'Exponenciális és logaritmusfüggvény mélyebb vizsgálata',
    problem: `Adja meg az $f(x) = \\log_3(x - 2) + 1$ függvény értelmezési tartományát, függőleges aszimptotáját, zérushelyét és monotonitását!`,
    steps: [
      {
        text: `A logaritmus argumentuma szigorúan pozitív: $x - 2 > 0 \\implies x > 2$, tehát $D_f = (2; \\infty)$.`,
      },
      {
        text: `Ahogy $x \\to 2^+$, úgy $\\log_3(x - 2) \\to -\\infty$, ezért a függőleges aszimptota az **$x = 2$** egyenes.`,
      },
      {
        text: `Mivel az alap $a = 3 > 1$, a függvény teljes értelmezési tartományán **szigorúan monoton növő**, értékkészlete $R_f = \\mathbb{R}$.`,
      },
      {
        text: `Zérushely ($f(x) = 0$):
$$
\\log_3(x - 2) + 1 = 0 \\implies \\log_3(x - 2) = -1 \\implies x - 2 = 3^{-1} = \\frac{1}{3} \\implies x = \\frac{7}{3}
$$
Ellenőrzés: $\\frac{7}{3} > 2$, tehát benne van $D_f$-ben.`,
      },
    ],
    answer: `$D_f = (2; \\infty)$, aszimptota: $x = 2$, szigorúan növő, zérushelye $x = \\dfrac{7}{3}$.`,
  },

  // ── 10. Példa (Köbfüggvény és törtlineáris – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Törtlineáris függvény átalakítása és aszimptotái',
    difficulty: 3,
    basedOn: 'Köbfüggvény (x³) és törtlineáris függvények',
    problem: `Hozza $f(x) = v + \\dfrac{k}{x - u}$ alakra az $f(x) = \\dfrac{2x + 3}{x - 1}$ függvényt, majd adja meg értelmezési tartományát, értékkészletét, aszimptotáit és zérushelyét!`,
    steps: [
      {
        text: `Alakítsuk át a számlálót úgy, hogy megjelenjen benne a nevező $(x - 1)$ többszöröse:
$$
2x + 3 = 2(x - 1) + 5 \\implies f(x) = \\frac{2(x - 1) + 5}{x - 1} = 2 + \\frac{5}{x - 1}
$$`,
      },
      {
        text: `A nevező nem lehet nulla: $x - 1 \\ne 0 \\implies D_f = \\mathbb{R} \\setminus \\{1\\}$. A függőleges aszimptota $x = 1$.`,
      },
      {
        text: `Mivel $\\frac{5}{x - 1}$ soha nem $0$, a függvény értéke soha nem lesz $2$: $R_f = \\mathbb{R} \\setminus \\{2\\}$, a vízszintes aszimptota $y = 2$.`,
      },
      {
        text: `Zérushely ($f(x) = 0$): a tört akkor $0$, ha a számlálója $0$ (és a nevező nem $0$):
$$
2x + 3 = 0 \\implies x = -\\frac{3}{2} = -1{,}5
$$`,
      },
    ],
    answer: `$f(x) = 2 + \\dfrac{5}{x - 1}$; $D_f = \\mathbb{R} \\setminus \\{1\\}$, $R_f = \\mathbb{R} \\setminus \\{2\\}$, aszimptoták: $x = 1$ és $y = 2$, zérushely: $x = -1{,}5$.`,
  },

  // ── 11. Példa (Grafikus egyenlőtlenség – EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Logaritmusos egyenlőtlenség grafikus megoldása',
    difficulty: 3,
    basedOn: 'Egyenlőtlenségek grafikus megoldása',
    problem: `Oldja meg grafikusan (a monotonitásra hivatkozva) a $\\log_2 x \\le 3 - x$ egyenlőtlenséget a valós számok halmazán!`,
    steps: [
      {
        text: `**Értelmezési tartomány:** $\\log_2 x$ csak $x > 0$ esetén értelmezett, tehát $D = (0; \\infty)$.`,
      },
      {
        text: `**Metszéspont:** Keressük meg az $f(x) = \\log_2 x$ és a $g(x) = 3 - x$ grafikonok metszéspontját! Próbáljuk ki $x = 2$-t:
$$
f(2) = \\log_2 2 = 1, \\qquad g(2) = 3 - 2 = 1
$$
A két görbe a $P(2; 1)$ pontban metszi egymást.`,
      },
      {
        text: `**Monotonitás és reláció:** A $(0; \\infty)$ tartományon $f(x) = \\log_2 x$ szigorúan növő, $g(x) = 3 - x$ szigorúan csökkenő, ezért a metszésponttól **balra** ($0 < x < 2$) $f(x) < g(x)$, a metszésponttól **jobbra** ($x > 2$) $f(x) > g(x)$.`,
      },
      {
        text: `Mivel az egyenlőtlenség megengedő ($\\le$), $x = 2$ beletartozik a megoldásba, $x = 0$ viszont nem (mert nincs $D$-ben).`,
      },
    ],
    answer: `A megoldáshalmaz: $x \\in (0; 2]$.`,
  },

  // ── 5 Tipikus hiba ──
  {
    type: 'mistake',
    title: 'A meredekség törtjének megfordítása (Δx / Δy)',
    wrong: `Az egyenes átmegy a $(0; 1)$ és a $(4; 3)$ pontokon, ezért a meredekség $m = \\dfrac{4 - 0}{3 - 1} = 2$.`,
    why: `A meredekség az **egységnyi $x$-növekedésre jutó $y$-változás**, nem fordítva! Ha felcseréled a számlálót és a nevezőt, a valódi meredekség reciprokát kapod.`,
    right: `Mindig **függőleges osztva vízszintessel**: $m = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{3 - 1}{4 - 0} = \\dfrac{2}{4} = \\dfrac{1}{2}$.`,
  },
  {
    type: 'mistake',
    title: 'Grafikus egyenletmegoldásnál az y-koordináta megadása',
    wrong: `Az $f(x) = 2^x$ és $g(x) = 6 - x$ grafikonok a $(2; 4)$ pontban metszik egymást, tehát az egyenlet megoldásai $x_1 = 2$ és $x_2 = 4$.`,
    why: `A $(2; 4)$ egy **egyetlen pont** a síkban, ahol $x = 2$ az ismeretlen értéke, $y = 4$ pedig mindkét oldal közös függvényértéke ($2^2 = 4$ és $6 - 2 = 4$).`,
    right: `Az $f(x) = g(x)$ egyenlet megoldásai kizárólag a metszéspontok **$x$-koordinátái** — itt az egyetlen megoldás $x = 2$.`,
  },
  {
    type: 'mistake',
    title: 'Az aˣ és logₐ x fix pontjának felcserélése',
    wrong: `A $2^x$ grafikonja átmegy az $(1; 0)$ ponton, a $\\log_2 x$ pedig a $(0; 1)$ ponton.`,
    why: `Pont fordítva! $2^1 = 2 \\ne 0$, és $\\log_2 0$ nem is létezik.`,
    right: `Exponenciális: $a^0 = 1 \\implies$ **$(0; 1)$**. Logaritmus: $\\log_a 1 = 0 \\implies$ **$(1; 0)$**.`,
  },
  {
    type: 'mistake',
    title: '0 < a < 1 alapú exponenciális vagy logaritmus növőnek rajzolása',
    wrong: `Minden exponenciális függvény balról jobbra meredeken emelkedik, tehát az $f(x) = 0{,}5^x$ is szigorúan növő.`,
    why: `Ha $0 < a < 1$, akkor minden újabb szorzás $a$-val **kicsinyíti** az értéket ($0{,}5^1 = 0{,}5 > 0{,}5^2 = 0{,}25$), ugyanígy a $\\log_{0{,}5} x$ is csökkenő.`,
    right: `$a > 1$ esetén **szigorúan növő**, $0 < a < 1$ esetén **szigorúan csökkenő** mind az $a^x$, mind a $\\log_a x$ függvény.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'A tan x periódusát 2π-nek venni π helyett',
    wrong: `A $\\tan x = 1$ egyenlet általános megoldása $x = \\dfrac{\\pi}{4} + 2k\\pi$ ($k \\in \\mathbb{Z}$).`,
    why: `A szinusz és koszinusz periódusa $2\\pi$, de a tangensé és kotangensé csak $\\pi$! Így a $2k\\pi$ írásával elveszíted a megoldások felét (pl. $x = \\frac{5\\pi}{4}$-et).`,
    right: `A $\\tan x$ és $\\cot x$ periódusa $\\pi$, tehát $\\tan x = 1 \\iff x = \\dfrac{\\pi}{4} + k\\pi$ ($k \\in \\mathbb{Z}$).`,
  },

  // ── 4 Érettségi mintafeladat ──
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Lineáris függvény meghatározása',
    points: 4,
    problem: `Egy $f(x) = mx + b$ lineáris függvényről tudjuk, hogy $f(0) = -3$ és $f(4) = 5$.
a) Határozza meg $m$ és $b$ értékét!
b) Számítsa ki a függvény zérushelyét!
c) Döntse el számítással, hogy a $P(3; 3)$ pont rajta van-e a függvény grafikonján!`,
    steps: [
      {
        text: `a) Mivel $f(0) = b$, azonnal adódik: $b = -3$. A meredekség:
$$
m = \\frac{f(4) - f(0)}{4 - 0} = \\frac{5 - (-3)}{4} = \\frac{8}{4} = 2
$$
A függvény szabálya: $f(x) = 2x - 3$.`,
      },
      {
        text: `b) Zérushely ($f(x) = 0$):
$$
2x - 3 = 0 \\implies x = 1{,}5
$$`,
      },
      {
        text: `c) Helyettesítsük be $x = 3$-at: $f(3) = 2 \\cdot 3 - 3 = 3$. Mivel ez megegyezik $P$ második koordinátájával, a $P(3; 3)$ pont **rajta van** a grafikonon.`,
      },
    ],
    answer: `a) $m = 2$, $b = -3$; b) $x = 1{,}5$; c) igen, rajta van.`,
    scoring: [
      '1 pont: $b = -3$ helyes leolvasása.',
      '1 pont: $m = 2$ helyes kiszámítása.',
      '1 pont: a zérushely ($x = 1{,}5$) meghatározása.',
      '1 pont: behelyettesítés ($f(3) = 3$) és helyes válasz.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Parabola és egyenes közös vizsgálata',
    points: 11,
    problem: `Adott az $f(x) = -x^2 + 4x + 5$ és a $g(x) = x + 1$ függvény a valós számok halmazán.
a) Határozza meg az $f$ függvény csúcspontját, értékkészletét és zérushelyeit!
b) Számítsa ki az $f$ és a $g$ függvény grafikonjainak metszéspontjait!
c) Adja meg, mely valós $x$ értékekre teljesül az $f(x) > g(x)$ egyenlőtlenség!`,
    steps: [
      {
        text: `a) Teljes négyzetté kiegészítés:
$$
f(x) = -(x^2 - 4x) + 5 = -\\big((x - 2)^2 - 4\\big) + 5 = -(x - 2)^2 + 9
$$
Csúcspont: $V(2; 9)$. Mivel $a = -1 < 0$, a parabola lefelé nyílik, maximuma $9$, így $R_f = (-\\infty; 9]$.`,
      },
      {
        text: `Zérushelyek ($f(x) = 0$):
$$
-(x - 2)^2 + 9 = 0 \\implies (x - 2)^2 = 9 \\implies x - 2 = \\pm 3
$$
Innen $x_1 = -1$ és $x_2 = 5$.`,
      },
      {
        text: `b) Metszéspontokhoz oldjuk meg az $f(x) = g(x)$ egyenletet:
$$
-x^2 + 4x + 5 = x + 1 \\implies x^2 - 3x - 4 = 0 \\implies (x - 4)(x + 1) = 0
$$
Innen $x_1 = -1$ és $x_2 = 4$. A megfelelő $y$-koordináták:
- $g(-1) = -1 + 1 = 0 \\implies P_1(-1; 0)$
- $g(4) = 4 + 1 = 5 \\implies P_2(4; 5)$`,
      },
      {
        text: `c) Mivel $f$ lefelé nyíló parabola, a két metszéspont **között** halad az egyenes fölött: $f(x) > g(x) \\iff x \\in (-1; 4)$.`,
      },
    ],
    answer: `a) $V(2; 9)$, $R_f = (-\\infty; 9]$, zérushelyek: $-1$ és $5$; b) $P_1(-1; 0)$ és $P_2(4; 5)$; c) $x \\in (-1; 4)$.`,
    scoring: [
      '2 pont: teljes négyzetté kiegészítés és $V(2; 9)$ csúcspont.',
      '1 pont: $R_f = (-\\infty; 9]$ értékkészlet.',
      '2 pont: a két zérushely ($x_1 = -1,\\ x_2 = 5$).',
      '3 pont: $x^2 - 3x - 4 = 0$ felírása és megoldása ($x_1 = -1,\\ x_2 = 4$).',
      '1 pont: a metszéspontok $y$-koordinátái ($P_1(-1; 0),\\ P_2(4; 5)$).',
      '2 pont: a $(-1; 4)$ nyílt intervallum helyes megadása indoklással.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Trigonometrikus függvények és egyenletek [0; 2π]-n',
    points: 14,
    problem: `Tekintsük az $f(x) = \\sin x$ és a $g(x) = \\cos x$ függvényeket a $[0; 2\\pi]$ intervallumon!
a) Határozza meg az $f(x) = g(x)$ egyenlet összes megoldását ezen az intervallumon!
b) Grafikonvázlat alapján adja meg, mely $x \\in [0; 2\\pi]$ értékekre teljesül $f(x) > g(x)$!
c) Oldja meg a $2\\sin^2 x - \\sin x - 1 = 0$ egyenletet a $[0; 2\\pi]$ intervallumon!`,
    steps: [
      {
        text: `a) Ha $\\cos x = 0$, akkor $\\sin x = \\pm 1 \\ne 0$, tehát $\\cos x = 0$ nem megoldás; oszthatunk $\\cos x$-szel:
$$
\\tan x = 1 \\implies x = \\frac{\\pi}{4} + k\\pi \\quad (k \\in \\mathbb{Z})
$$
A $[0; 2\\pi]$ intervallumba eső megoldások: $x_1 = \\dfrac{\\pi}{4}$ és $x_2 = \\dfrac{5\\pi}{4}$.`,
      },
      {
        text: `b) A $[0; 2\\pi]$ intervallumon $x = 0$-nál $\\sin 0 = 0 < 1 = \\cos 0$, majd az első metszéspont ($\\frac{\\pi}{4}$) után a szinuszgörbe a koszinuszgörbe fölé kerül egészen a második metszéspontig ($\\frac{5\\pi}{4}$):
$$
x \\in \\left(\\frac{\\pi}{4};\\ \\frac{5\\pi}{4}\\right)
$$`,
      },
      {
        text: `c) Vezessük be a $t = \\sin x$ ($t \\in [-1; 1]$) új változót:
$$
2t^2 - t - 1 = 0 \\implies (2t + 1)(t - 1) = 0 \\implies t_1 = 1,\\quad t_2 = -\\frac{1}{2}
$$
Mindkettő beleesik a $[-1; 1]$ értékkészletbe.`,
      },
      {
        text: `Visszahelyettesítve a $[0; 2\\pi]$ intervallumon:
- $\\sin x = 1 \\implies x = \\dfrac{\\pi}{2}$
- $\\sin x = -\\dfrac{1}{2} \\implies x = \\pi + \\dfrac{\\pi}{6} = \\dfrac{7\\pi}{6}$ és $x = 2\\pi - \\dfrac{\\pi}{6} = \\dfrac{11\\pi}{6}$`,
      },
    ],
    answer: `a) $\\dfrac{\\pi}{4},\\ \\dfrac{5\\pi}{4}$; b) $\\left(\\dfrac{\\pi}{4};\\ \\dfrac{5\\pi}{4}\\right)$; c) $\\dfrac{\\pi}{2},\\ \\dfrac{7\\pi}{6},\\ \\dfrac{11\\pi}{6}$.`,
    scoring: [
      '3 pont: $\\cos x \\ne 0$ indoklása, $\\tan x = 1$ és a két gyök ($\\frac{\\pi}{4},\\ \\frac{5\\pi}{4}$).',
      '3 pont: a helyes nyílt intervallum $(\\frac{\\pi}{4};\\ \\frac{5\\pi}{4})$ grafikus indoklással.',
      '2 pont: $t = \\sin x$ helyettesítés és a $2t^2 - t - 1 = 0$ megoldása ($1$ és $-1/2$).',
      '3 pont: $\\sin x = 1 \\implies \\frac{\\pi}{2}$ megoldás.',
      '3 pont: $\\sin x = -1/2 \\implies \\frac{7\\pi}{6}$ és $\\frac{11\\pi}{6}$ megoldások.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Törtlineáris és logaritmusfüggvény vizsgálata',
    points: 15,
    problem: `Adott az $f(x) = \\dfrac{3x - 5}{x - 2}$ és a $g(x) = \\log_2(x - 1)$ függvény a lehető legbővebb valós értelmezési tartományon.
a) Írja fel $f(x)$-et $v + \\dfrac{k}{x - u}$ alakban, majd adja meg $f$ értelmezési tartományát, értékkészletét, aszimptotáit és zérushelyét!
b) Adja meg $g$ értelmezési tartományát, függőleges aszimptotáját, zérushelyét és monotonitását!
c) Oldja meg az $f(x) = 4$ és a $g(x) = 2$ egyenleteket!
d) Oldja meg az $f(x) \\ge 4$ egyenlőtlenséget $f$ értelmezési tartományán!`,
    steps: [
      {
        text: `a) Átalakítás:
$$
3x - 5 = 3(x - 2) + 1 \\implies f(x) = 3 + \\frac{1}{x - 2}
$$
Innen $D_f = \\mathbb{R} \\setminus \\{2\\}$, $R_f = \\mathbb{R} \\setminus \\{3\\}$, függőleges aszimptota $x = 2$, vízszintes aszimptota $y = 3$. Zérushely: $3x - 5 = 0 \\implies x = \\dfrac{5}{3}$.`,
      },
      {
        text: `b) A logaritmus miatt $x - 1 > 0 \\implies D_g = (1; \\infty)$, függőleges aszimptota $x = 1$. Zérushely: $\\log_2(x - 1) = 0 \\implies x - 1 = 1 \\implies x = 2$. Mivel az alap $2 > 1$, $g$ szigorúan monoton növő.`,
      },
      {
        text: `c) Egyenletek:
- $3 + \\dfrac{1}{x - 2} = 4 \\implies \\dfrac{1}{x - 2} = 1 \\implies x - 2 = 1 \\implies x = 3$ (benne van $D_f$-ben).
- $\\log_2(x - 1) = 2 \\implies x - 1 = 2^2 = 4 \\implies x = 5$ (benne van $D_g$-ben).`,
      },
      {
        text: `d) Az $f(x) \\ge 4$ egyenlőtlenség ekvivalens az $\\dfrac{1}{x - 2} \\ge 1$ egyenlőtlenséggel:
- Ha $x < 2$, akkor $x - 2 < 0$, így a bal oldal negatív, nem lehet $\\ge 1$.
- Ha $x > 2$, akkor $x - 2 > 0$, átszorozhatunk: $1 \\ge x - 2 \\implies x \\le 3$.
Így a megoldáshalmaz: $x \\in (2; 3]$.`,
      },
    ],
    answer: `a) $3 + \\frac{1}{x - 2}$, $D_f = \\mathbb{R}\\setminus\\{2\\}$, $R_f = \\mathbb{R}\\setminus\\{3\\}$, aszimptoták $x=2, y=3$, zérushely $\\frac{5}{3}$; b) $D_g = (1; \\infty)$, aszimptota $x=1$, zérushely $2$, szig. növő; c) $x=3$ és $x=5$; d) $x \\in (2; 3]$.`,
    scoring: [
      '2 pont: $f(x) = 3 + \\frac{1}{x - 2}$ átalakítás.',
      '2 pont: $D_f$, $R_f$ és a két aszimptota helyes megadása.',
      '2 pont: $f$ zérushelye ($x = 5/3$).',
      '3 pont: $g$ értelmezési tartománya, aszimptotája, zérushelye és monotonitása.',
      '2 pont: az $f(x) = 4$ ($x = 3$) és $g(x) = 2$ ($x = 5$) egyenletek megoldása.',
      '4 pont: az $f(x) \\ge 4$ egyenlőtlenség esetszétválasztása / grafikus megoldása és a $(2; 3]$ intervallum.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik alapfüggvény tulajdonságát, fix pontját vagy aszimptotáját szeretnéd újra áttekinteni, ugorj vissza a Tananyag fülre!',
  },
];
