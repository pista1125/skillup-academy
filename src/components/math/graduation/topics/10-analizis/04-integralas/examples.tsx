import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BetweenCurvesFigure,
  DerivativeIntegralFamilyFigure,
  SignChangeAreaFigure,
  SolidOfRevolutionFigure,
  SymmetryTrickFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.4 Integrálszámítás (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const integralasExamples: GradLessonBlock[] = [
  // ── Határozatlan integrál és primitív függvény ──────────────
  { type: 'section', title: 'Határozatlan integrál és primitív függvény' },
  {
    type: 'example',
    title: 'Primitív függvény meghatározása kezdeti feltétellel',
    difficulty: 1,
    basedOn: 'Primitív függvény és határozatlan integrál',
    problem: `Határozd meg az $f(x) = 3x^2 - 4x + 1$ függvény azon $F$ primitív függvényét, amelynek grafikonja átmegy a $P(2; 5)$ ponton!`,
    figure: <DerivativeIntegralFamilyFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Határozatlan integrál (összes primitív függvény):** tagonként integrálunk:
$$
F(x) = \\int (3x^2 - 4x + 1)\\,dx = 3 \\cdot \\frac{x^3}{3} - 4 \\cdot \\frac{x^2}{2} + x + C = x^3 - 2x^2 + x + C.
$$
Ellenőrzés visszaderiválással: $F'(x) = 3x^2 - 4x + 1 = f(x)$.`,
      },
      {
        text: `**2. A $C$ állandó meghatározása a $P(2; 5)$ pontból:** mivel $F(2) = 5$:
$$
2^3 - 2 \\cdot 2^2 + 2 + C = 5 \\implies 8 - 8 + 2 + C = 5 \\implies C = 3.
$$`,
      },
    ],
    answer: `A keresett primitív függvény: $F(x) = x^3 - 2x^2 + x + 3$.`,
  },
  {
    type: 'example',
    title: 'Hatványok, gyökök és törtek határozatlan integrálja',
    difficulty: 1,
    basedOn: 'Az alapintegrálok táblázata',
    problem: `Számítsd ki az alábbi határozatlan integrálokat a megadott tartományokon!
a) $\\int \\left(4x^3 - 6\\sqrt{x} + \\frac{5}{x}\\right)\\,dx$ ($x > 0$);
b) $\\int \\frac{x^2 + 3x - 2}{x^2}\\,dx$ ($x \\neq 0$).`,
    steps: [
      {
        text: `**a) Átírás hatványalakra és tagonkénti integrálás:** $\\sqrt{x} = x^{1/2}$, így:
$$
\\int \\left(4x^3 - 6x^{1/2} + \\frac{5}{x}\\right)\\,dx = 4 \\cdot \\frac{x^4}{4} - 6 \\cdot \\frac{x^{3/2}}{3/2} + 5\\ln x + C = x^4 - 4x\\sqrt{x} + 5\\ln x + C.
$$
(Mivel $x > 0$, $\\lvert x \\rvert = x$.) Visszaderiválva: $4x^3 - 4 \\cdot \\frac{3}{2} x^{1/2} + \\frac{5}{x} = 4x^3 - 6\\sqrt{x} + \\frac{5}{x}$.`,
      },
      {
        text: `**b) Tört szétbontása integrálás előtt:** osztunk tagonként $x^2$-tel:
$$
\\frac{x^2 + 3x - 2}{x^2} = 1 + \\frac{3}{x} - 2x^{-2}.
$$
Most integrálunk:
$$
\\int \\left(1 + \\frac{3}{x} - 2x^{-2}\\right)\\,dx = x + 3\\ln \\lvert x \\rvert - 2 \\cdot \\frac{x^{-1}}{-1} + C = x + 3\\ln \\lvert x \\rvert + \\frac{2}{x} + C.
$$
Visszaderiválva: $1 + \\frac{3}{x} - \\frac{2}{x^2} = \\frac{x^2 + 3x - 2}{x^2}$.`,
      },
    ],
    answer: `a) $x^4 - 4x\\sqrt{x} + 5\\ln x + C$; b) $x + 3\\ln \\lvert x \\rvert + \\frac{2}{x} + C$.`,
  },
  {
    type: 'example',
    title: 'Lineáris belső függvény integrálása (az 1/a szabály)',
    difficulty: 2,
    basedOn: 'Integrálási szabályok: linearitás és lineáris belső függvény',
    problem: `Határozd meg az alábbi határozatlan integrálokat!
a) $\\int \\bigl(e^{3x - 1} + 4\\cos(2x)\\bigr)\\,dx$;
b) $\\int (2x + 1)^4\\,dx$.`,
    steps: [
      {
        text: `**a) Lineáris belső függvény exponenciálisnál és koszinusznál:**
- Az $e^{3x - 1}$ belső deriváltja $3$, ezért osztunk $3$-mal: $\\int e^{3x - 1}\\,dx = \\frac{1}{3} e^{3x - 1} + C_1$.
- A $\\cos(2x)$ belső deriváltja $2$, ezért osztunk $2$-vel: $\\int 4\\cos(2x)\\,dx = 4 \\cdot \\frac{1}{2}\\sin(2x) + C_2 = 2\\sin(2x) + C_2$.
Összevonva: $\\frac{1}{3} e^{3x - 1} + 2\\sin(2x) + C$.`,
      },
      {
        text: `**b) Hatványozás lineáris belső függvénnyel:** a $2x + 1$ belső deriváltja $2$, a hatványszabály szerint pedig a kitevő $4 + 1 = 5$ lesz:
$$
\\int (2x + 1)^4\\,dx = \\frac{1}{2} \\cdot \\frac{(2x + 1)^5}{5} + C = \\frac{(2x + 1)^5}{10} + C.
$$
Ellenőrzés láncszabállyal: $\\left(\\frac{(2x+1)^5}{10}\\right)' = \\frac{5(2x+1)^4 \\cdot 2}{10} = (2x+1)^4$.`,
      },
    ],
    answer: `a) $\\frac{1}{3} e^{3x - 1} + 2\\sin(2x) + C$; b) $\\frac{(2x + 1)^5}{10} + C$.`,
  },

  // ── Határozott integrál és területszámítás ──────────────────
  { type: 'section', title: 'Határozott integrál és területszámítás' },
  {
    type: 'example',
    title: 'Határozott integrál kiszámítása a Newton–Leibniz-tétellel',
    difficulty: 1,
    basedOn: 'A határozott integrál és a Newton–Leibniz-tétel',
    problem: `Számítsd ki az alábbi határozott integrálokat!
a) $\\int_1^3 (3x^2 - 2x + 4)\\,dx$;
b) $\\int_0^{\\pi/2} (2\\cos x + \\sin x)\\,dx$.`,
    steps: [
      {
        text: `**a) Polinom integrálása:** primitív függvény $F(x) = x^3 - x^2 + 4x$ (mert $F'(x) = 3x^2 - 2x + 4$).
$$
\\int_1^3 (3x^2 - 2x + 4)\\,dx = \\Bigl[x^3 - x^2 + 4x\\Bigr]_1^3 = (27 - 9 + 12) - (1 - 1 + 4) = 30 - 4 = 26.
$$`,
      },
      {
        text: `**b) Trigonometrikus integrál:** primitív függvény $G(x) = 2\\sin x - \\cos x$ (mert $G'(x) = 2\\cos x + \\sin x$).
$$
\\int_0^{\\pi/2} (2\\cos x + \\sin x)\\,dx = \\Bigl[2\\sin x - \\cos x\\Bigr]_0^{\\pi/2} = \\left(2 \\cdot 1 - 0\\right) - \\left(2 \\cdot 0 - 1\\right) = 2 - (-1) = 3.
$$`,
      },
    ],
    answer: `a) $26$; b) $3$.`,
  },
  {
    type: 'example',
    title: 'Előjelváltó függvény teljes területe — bontás a zérushelynél',
    difficulty: 2,
    basedOn: 'Előjeles terület és valódi terület — bontás a zérushelyeknél',
    problem: `Számítsd ki az $f(x) = x^2 - 1$ függvény grafikonja, az $x$-tengely, valamint az $x = 0$ és $x = 2$ egyenesek által közrezárt síkidom területét!`,
    figure: <SignChangeAreaFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Zérushelyek keresése a $[0; 2]$ intervallumon:**
$$
x^2 - 1 = 0 \\implies x_1 = -1,\\quad x_2 = 1.
$$
A $[0; 2]$ intervallum belsejébe az $x = 1$ zérushely esik, ezért **bontanunk kell** $[0; 1]$-re és $[1; 2]$-re!`,
      },
      {
        text: `**2. Primitív függvény és részintegrálok:** $F(x) = \\frac{x^3}{3} - x$ (ellenőrzés: $F'(x) = x^2 - 1$).
- A $[0; 1]$ intervallumon (itt $f(x) \\le 0$):
$$
\\int_0^1 (x^2 - 1)\\,dx = \\left[\\frac{x^3}{3} - x\\right]_0^1 = \\left(\\frac{1}{3} - 1\\right) - 0 = -\\frac{2}{3} \\implies T_1 = \\frac{2}{3}.
$$
- Az $[1; 2]$ intervallumon (itt $f(x) \\ge 0$):
$$
\\int_1^2 (x^2 - 1)\\,dx = \\left[\\frac{x^3}{3} - x\\right]_1^2 = \\left(\\frac{8}{3} - 2\\right) - \\left(\\frac{1}{3} - 1\\right) = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3} \\implies T_2 = \\frac{4}{3}.
$$`,
      },
      {
        text: `**3. Teljes terület:**
$$
T = T_1 + T_2 = \\frac{2}{3} + \\frac{4}{3} = 2.
$$`,
      },
    ],
    answer: `A síkidom területe $T = 2$ területegység.`,
  },
  {
    type: 'example',
    title: 'Parabola és egyenes által közrezárt terület',
    difficulty: 2,
    basedOn: 'Két görbe közötti terület',
    problem: `Határozd meg az $f(x) = x^2$ parabola és a $g(x) = x + 2$ egyenes által közrezárt tartomány területét!`,
    figure: <BetweenCurvesFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Metszéspontok meghatározása:**
$$
x^2 = x + 2 \\iff x^2 - x - 2 = 0 \\iff (x - 2)(x + 1) = 0 \\implies x_1 = -1,\\quad x_2 = 2.
$$`,
      },
      {
        text: `**2. Melyik van felül?** A köztes $x = 0$ pontban $g(0) = 2 > f(0) = 0$, tehát végig $g(x) = x + 2$ a felső görbe.`,
      },
      {
        text: `**3. Integrálás (felső − alsó):**
$$
T = \\int_{-1}^{2} \\bigl((x + 2) - x^2\\bigr)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^{2}
$$
Behelyettesítéssel:
$$
T = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) = \\frac{10}{3} - \\left(-\\frac{7}{6}\\right) = \\frac{20 + 7}{6} = \\frac{27}{6} = \\frac{9}{2}.
$$
Ellenőrzés az Archimédész-szabállyal: $\\frac{1}{6}(2 - (-1))^3 = \\frac{27}{6} = \\frac{9}{2}$.`,
      },
    ],
    answer: `A közrezárt terület $T = \\frac{9}{2} = 4{,}5$ területegység.`,
  },
  {
    type: 'example',
    title: 'Két parabola által közrezárt terület',
    difficulty: 2,
    basedOn: 'Két görbe közötti terület',
    problem: `Számítsd ki az $f(x) = 4 - x^2$ és a $g(x) = x^2 - 4$ parabolák által közrezárt síkidom területét!`,
    steps: [
      {
        text: `**1. Metszéspontok:**
$$
4 - x^2 = x^2 - 4 \\iff 2x^2 = 8 \\iff x^2 = 4 \\implies x_1 = -2,\\quad x_2 = 2.
$$`,
      },
      {
        text: `**2. Felső és alsó függvény:** az $x = 0$ helyen $f(0) = 4 > g(0) = -4$, tehát $f$ van felül. A különbségük:
$$
f(x) - g(x) = (4 - x^2) - (x^2 - 4) = 8 - 2x^2.
$$`,
      },
      {
        text: `**3. Integrálás (a szimmetria kihasználásával):** mivel $8 - 2x^2$ páros függvény és a határok szimmetrikusak:
$$
T = \\int_{-2}^{2} (8 - 2x^2)\\,dx = 2 \\int_0^2 (8 - 2x^2)\\,dx = 2\\left[8x - \\frac{2}{3}x^3\\right]_0^2 = 2\\left(16 - \\frac{16}{3}\\right) = \\frac{64}{3}.
$$`,
      },
    ],
    answer: `A két parabola közötti terület $T = \\frac{64}{3}$ területegység.`,
  },

  // ── Térfogat, fizika és szimmetria ──────────────────────────
  { type: 'section', title: 'Forgástest, fizikai alkalmazás és szimmetria' },
  {
    type: 'example',
    title: 'Forgástest térfogata (forgásparaboloid)',
    difficulty: 2,
    basedOn: 'Forgástest térfogata és fizikai alkalmazások',
    problem: `Az $f(x) = \\sqrt{x}$ függvény $[0; 4]$ intervallumon felvett ívét megforgatjuk az $x$-tengely körül. Számítsd ki a keletkező forgástest térfogatát!`,
    figure: <SolidOfRevolutionFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. A térfogatképlet felírása:**
$$
V = \\pi \\int_0^4 f^2(x)\\,dx = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx.
$$`,
      },
      {
        text: `**2. Határozott integrál kiszámítása:**
$$
V = \\pi \\left[\\frac{x^2}{2}\\right]_0^4 = \\pi \\left(\\frac{16}{2} - 0\\right) = 8\\pi.
$$`,
      },
    ],
    answer: `A forgástest térfogata $V = 8\\pi \\approx 25{,}13$ térfogategység.`,
  },
  {
    type: 'example',
    title: 'Elmozdulás és megtett út sebesség–idő függvényből',
    difficulty: 2,
    basedOn: 'Forgástest térfogata és fizikai alkalmazások',
    problem: `Egy egyenes vonalban mozgó test sebessége a $t \\in [0; 4]$ másodperc intervallumon $v(t) = 6 - 2t$ (m/s).
a) Mekkora a test elmozdulása a $[0; 4]$ időintervallumon?
b) Mekkora a test által összesen megtett út ugyanezen idő alatt?`,
    steps: [
      {
        text: `**a) Elmozdulás (előjeles integrál):**
$$
\\Delta s = \\int_0^4 (6 - 2t)\\,dt = \\Bigl[6t - t^2\\Bigr]_0^4 = (24 - 16) - 0 = 8\\text{ m}.
$$`,
      },
      {
        text: `**b) Megtett út (bontás a megállás pillanatánál):** $v(t) = 6 - 2t = 0 \\implies t = 3\\text{ s}$ (ekkor a test megáll és visszafordul!).
- $[0; 3]$-on ($v \\ge 0$): $s_1 = \\int_0^3 (6 - 2t)\\,dt = [6t - t^2]_0^3 = 18 - 9 = 9\\text{ m}$.
- $[3; 4]$-en ($v \\le 0$): $\\int_3^4 (6 - 2t)\\,dt = [6t - t^2]_3^4 = 8 - 9 = -1\\text{ m} \\implies s_2 = 1\\text{ m}$.
Összes megtett út: $s_{\\text{út}} = s_1 + s_2 = 9 + 1 = 10\\text{ m}$.`,
      },
    ],
    answer: `a) Az elmozdulás $8\\text{ m}$; b) az összes megtett út $10\\text{ m}$.`,
  },
  {
    type: 'example',
    title: 'Szimmetria-trükk használata polinomon',
    difficulty: 1,
    basedOn: 'Szimmetria-trükkök páros és páratlan függvényeknél',
    problem: `Számítsd ki a szimmetria segítségével az $\\int_{-2}^{2} (x^5 - 3x^3 + 3x^2 + 1)\\,dx$ határozott integrált!`,
    figure: <SymmetryTrickFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Páratlan és páros tagok szétválasztása:** a $[-2; 2]$ intervallum szimmetrikus a $0$-ra.
- A $p(x) = x^5 - 3x^3$ függvény **páratlan**, ezért $\\int_{-2}^{2} (x^5 - 3x^3)\\,dx = 0$.
- A $q(x) = 3x^2 + 1$ függvény **páros**, ezért integrálja megduplázható a $[0; 2]$ intervallumról.`,
      },
      {
        text: `**2. Kiszámítás $[0; 2]$-n:**
$$
\\int_{-2}^{2} (3x^2 + 1)\\,dx = 2 \\int_0^2 (3x^2 + 1)\\,dx = 2\\Bigl[x^3 + x\\Bigr]_0^2 = 2(8 + 2 - 0) = 20.
$$`,
      },
    ],
    answer: `A határozott integrál értéke $20$.`,
  },

  // ── 5 leggyakoribb érettségi hiba ───────────────────────────
  { type: 'section', title: 'Az 5 leggyakoribb érettségi hiba' },
  {
    type: 'mistake',
    title: 'Határozatlan integrálnál a +C konstans elhagyása',
    wrong: `$\\int (2x + 3)\\,dx = x^2 + 3x$`,
    why: `A határozatlan integrál nem egyetlen függvény, hanem az **összes** primitív függvény családja. Az érettségin a $+C$ ($C \\in \\mathbb{R}$) elhagyása pontlevonással jár.`,
    right: `$\\int (2x + 3)\\,dx = x^2 + 3x + C$ ($C \\in \\mathbb{R}$).`,
  },
  {
    type: 'mistake',
    title: 'Az 1/x integráljánál az abszolútérték elfelejtése vagy a hatványszabály használata',
    wrong: `$\\int \\frac{1}{x}\\,dx = \\int x^{-1}\\,dx = \\frac{x^0}{0} + C$, vagy $\\int_{-e}^{-1} \\frac{1}{x}\\,dx = [\\ln x]_{-e}^{-1}$`,
    why: `A hatványszabály $n = -1$ esetén **nem érvényes** (nullával osztanánk). Negatív tartományon pedig a $\\ln x$ értelmetlen — az abszolútérték nélkül elakad a számolás.`,
    right: `$\\int \\frac{1}{x}\\,dx = \\ln \\lvert x \\rvert + C$, így $\\int_{-e}^{-1} \\frac{1}{x}\\,dx = [\\ln \\lvert x \\rvert]_{-e}^{-1} = \\ln 1 - \\ln e = 0 - 1 = -1$.`,
  },
  {
    type: 'mistake',
    title: 'Előjelváltó függvénynél sima integrál számítása valódi terület helyett',
    wrong: `Az $f(x) = \\sin x$ és az $x$-tengely közötti terület $[0; 2\\pi]$-n: $T = \\int_0^{2\\pi} \\sin x\\,dx = [-\\cos x]_0^{2\\pi} = -1 - (-1) = 0$.`,
    why: `A $\\sin x$ az $x = \\pi$ helyen előjelet vált: a $[0; \\pi]$-n lévő $+2$ és a $[\\pi; 2\\pi]$-n lévő $-2$ a sima integrálban kioltja egymást.`,
    right: `Bontás $x = \\pi$-nél: $T = \\int_0^{\\pi} \\sin x\\,dx + \\left\\lvert \\int_{\\pi}^{2\\pi} \\sin x\\,dx \\right\\rvert = 2 + \\lvert -2 \\rvert = 4$.`,
  },
  {
    type: 'mistake',
    title: 'Newton–Leibniz-tételnél fordított sorrend vagy zárójel nélküli kivonás',
    wrong: `$\\int_1^2 (2x - 1)\\,dx = [x^2 - x]_1^2 = 4 - 2 - 1^2 - 1 = 0$`,
    why: `Két hiba is leselkedik: sokan $F(a) - F(b)$-t számolnak, vagy nem teszik zárójelbe $F(a)$-t, így a második tag előjele elromlik.`,
    right: `Mindig felső mínusz alsó, teljes zárójelezéssel: $[x^2 - x]_1^2 = (4 - 2) - (1 - 1) = 2 - 0 = 2$.`,
  },
  {
    type: 'mistake',
    title: 'Két görbe közötti területnél alsó − felső kivonása',
    wrong: `Az $f(x) = x^2$ és $g(x) = x + 2$ közötti terület: $T = \\int_{-1}^2 (x^2 - x - 2)\\,dx = -\\frac{9}{2}$.`,
    why: `A $[-1; 2]$ intervallumon $x^2 < x + 2$, tehát az alsó függvényből vontuk ki a felsőt — ezért negatív szám jött ki, ami nem lehet terület.`,
    right: `Mindig ellenőrizd egy köztes pontban, melyik a felső: $T = \\int_{-1}^2 \\bigl((x + 2) - x^2\\bigr)\\,dx = \\frac{9}{2}$.`,
  },

  // ── 3 teljes emelt szintű érettségi feladat ─────────────────
  { type: 'section', title: 'Így jöhet az emelt érettségin (OH-pontozással)' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Paraméteres parabola területe és kezdeti feltételes primitív függvény',
    points: 12,
    problem: `Adott az $f(x) = px - x^2$ ($x \\in \\mathbb{R}$) másodfokú függvény, ahol $p > 0$ valós paraméter.
a) Határozd meg az $f$ függvény zérushelyeit $p$ függvényében, majd számítsd ki az $f$ grafikonja és az $x$-tengely által közrezárt tartomány $T(p)$ területét!
b) Melyik $p > 0$ értékre lesz $T(p) = \\frac{32}{3}$ területegység?
c) Az így kapott $p$ érték mellett határozd meg $f$ azon $F$ primitív függvényét, amelyre $F(3) = 10$!`,
    steps: [
      {
        text: `**a) Zérushelyek és $T(p)$ terület:**
$$
px - x^2 = 0 \\iff x(p - x) = 0 \\implies x_1 = 0,\\quad x_2 = p.
$$
Mivel $p > 0$ és a parabola lefelé nyílik, a $[0; p]$ intervallumon végig $f(x) \\ge 0$, így:
$$
T(p) = \\int_0^p (px - x^2)\\,dx = \\left[\\frac{p}{2}x^2 - \\frac{x^3}{3}\\right]_0^p = \\frac{p^3}{2} - \\frac{p^3}{3} = \\frac{p^3}{6}.
$$`,
      },
      {
        text: `**b) A $p$ paraméter kiszámítása:**
$$
\\frac{p^3}{6} = \\frac{32}{3} \\iff p^3 = 64 \\implies p = 4.
$$`,
      },
      {
        text: `**c) Primitív függvény kezdeti feltétellel ($p = 4$):**
$f(x) = 4x - x^2$, tehát az összes primitív függvény:
$$
F(x) = \\int (4x - x^2)\\,dx = 2x^2 - \\frac{x^3}{3} + C.
$$
Az $F(3) = 10$ feltételből:
$$
2 \\cdot 9 - \\frac{27}{3} + C = 10 \\implies 18 - 9 + C = 10 \\implies C = 1.
$$
Ellenőrzés: $F'(x) = 4x - x^2$ és $F(3) = 18 - 9 + 1 = 10$.`,
      },
    ],
    answer: `a) $x_1 = 0$, $x_2 = p$, $T(p) = \\frac{p^3}{6}$; b) $p = 4$; c) $F(x) = -\\frac{x^3}{3} + 2x^2 + 1$.`,
    scoring: [
      `a) Zérushelyek meghatározása ($x_1 = 0$, $x_2 = p$) és $f(x) \\ge 0$ indoklása: 2 pont`,
      `a) Helyes primitív függvény és Newton–Leibniz behelyettesítés ($T(p) = \\frac{p^3}{6}$): 4 pont`,
      `b) A $\\frac{p^3}{6} = \\frac{32}{3}$ egyenlet felírása és megoldása ($p = 4$): 2 pont`,
      `c) Határozatlan integrál $+C$-vel ($2x^2 - \\frac{x^3}{3} + C$): 2 pont`,
      `c) A $C = 1$ meghatározása és a keresett primitív függvény felírása: 2 pont`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Parabola érintője és vízszintes egyenessel levágott terület',
    points: 14,
    problem: `Adott az $f(x) = 4 - x^2$ ($x \\in \\mathbb{R}$) parabola.
a) Írd fel a parabola $P(1; 3)$ pontjába húzott $e$ érintő egyenletét!
b) Számítsd ki az $f$ parabola, az $e$ érintő és az $y$-tengely által közrezárt tartomány területét!
c) Milyen $k < 4$ valós szám esetén lesz az $f$ parabola és az $y = k$ vízszintes egyenes által közrezárt tartomány területe pontosan $\\frac{4}{3}$ területegység?`,
    steps: [
      {
        text: `**a) Az érintő egyenlete:** $f'(x) = -2x$, így a $P(1; 3)$ pontban a meredekség $m = f'(1) = -2$.
Az érintő egyenlete:
$$
y - 3 = -2(x - 1) \\implies y = -2x + 5.
$$`,
      },
      {
        text: `**b) A parabola, az érintő és az $y$-tengely közötti terület:**
A tartomány az $x = 0$ ($y$-tengely) és az $x = 1$ (érintési pont) között van. Mivel a parabola lefelé nyílik (konkáv), az érintő végig a parabola fölött halad:
$$
e(x) - f(x) = (-2x + 5) - (4 - x^2) = x^2 - 2x + 1.
$$
Integrálva $[0; 1]$-en:
$$
T = \\int_0^1 (x^2 - 2x + 1)\\,dx = \\left[\\frac{x^3}{3} - x^2 + x\\right]_0^1 = \\frac{1}{3} - 1 + 1 = \\frac{1}{3}.
$$`,
      },
      {
        text: `**c) A $k < 4$ paraméter meghatározása:**
Metszéspontok: $4 - x^2 = k \\iff x^2 = 4 - k \\implies x = \\pm\\sqrt{4 - k}$. Legyen $a = \\sqrt{4 - k} > 0$, ekkor $4 - k = a^2$.
A szimmetria miatt:
$$
T_k = \\int_{-a}^{a} \\bigl((4 - x^2) - k\\bigr)\\,dx = 2 \\int_0^a (a^2 - x^2)\\,dx = 2\\left[a^2 x - \\frac{x^3}{3}\\right]_0^a = 2\\left(a^3 - \\frac{a^3}{3}\\right) = \\frac{4}{3} a^3.
$$
A feltétel szerint $\\frac{4}{3} a^3 = \\frac{4}{3} \\implies a^3 = 1 \\implies a = 1$.
Ebből $\\sqrt{4 - k} = 1 \\implies 4 - k = 1 \\implies k = 3$.`,
      },
    ],
    answer: `a) $y = -2x + 5$; b) $T = \\frac{1}{3}$; c) $k = 3$.`,
    scoring: [
      `a) $f'(x) = -2x$, meredekség $m = -2$ és az $y = -2x + 5$ egyenlet felírása: 3 pont`,
      `b) Határok ($0$ és $1$) és a felső − alsó különbség ($x^2 - 2x + 1$) felírása: 2 pont`,
      `b) Primitív függvény és helyes terület ($T = \\frac{1}{3}$): 3 pont`,
      `c) Metszéspontok ($\\pm\\sqrt{4 - k}$) és az integrál felírása: 2 pont`,
      `c) A $T_k = \\frac{4}{3}(4 - k)^{3/2}$ kiszámítása és a $k = 3$ megoldás: 4 pont`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Komplex harmadfokú függvény: szélsőérték, előjelváltó és két görbe közötti terület',
    points: 16,
    problem: `Adott az $f(x) = x^3 - 3x^2$ ($x \\in \\mathbb{R}$) függvény.
a) Határozd meg az $f$ függvény zérushelyeit és lokális szélsőértékeit!
b) Számítsd ki az $f$ grafikonja, az $x$-tengely, valamint az $x = 0$ és $x = 4$ egyenesek által közrezárt tartomány teljes területét!
c) Határozd meg az $f$ függvény és a $g(x) = -2x$ egyenes által közrezárt tartomány teljes területét!`,
    steps: [
      {
        text: `**a) Zérushelyek és lokális szélsőértékek:**
- Zérushelyek: $x^3 - 3x^2 = x^2(x - 3) = 0 \\implies x_1 = 0$ (érinti az $x$-tengelyt), $x_2 = 3$.
- Első derivált: $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \\implies x = 0$ és $x = 2$.
- $f'$ előjele: $(-\\infty; 0)$-n $+$, $(0; 2)$-n $-$, $(2; +\\infty)$-n $+$.
Így $x = 0$-ban **lokális maximum** van ($f(0) = 0$), $x = 2$-ben **lokális minimum** van ($f(2) = -4$).`,
      },
      {
        text: `**b) Előjelváltó terület a $[0; 4]$ intervallumon:**
A $[0; 4]$ belsejében $x = 3$-nál van zérushely, tehát bontunk $[0; 3]$-ra és $[3; 4]$-re!
Primitív függvény: $F(x) = \\frac{x^4}{4} - x^3$ (ellenőrzés: $F'(x) = x^3 - 3x^2$).
- $[0; 3]$-on ($f \\le 0$): $F(3) - F(0) = \\left(\\frac{81}{4} - 27\\right) - 0 = -\\frac{27}{4} \\implies T_1 = \\frac{27}{4}$.
- $[3; 4]$-en ($f \\ge 0$): $F(4) - F(3) = (64 - 64) - \\left(-\\frac{27}{4}\\right) = \\frac{27}{4} \\implies T_2 = \\frac{27}{4}$.
Teljes terület: $T = \\frac{27}{4} + \\frac{27}{4} = \\frac{27}{2} = 13{,}5$.`,
      },
      {
        text: `**c) Az $f(x) = x^3 - 3x^2$ és $g(x) = -2x$ közötti terület:**
Metszéspontok:
$$
x^3 - 3x^2 = -2x \\iff x^3 - 3x^2 + 2x = 0 \\iff x(x - 1)(x - 2) = 0 \\implies x = 0,\\ 1,\\ 2.
$$
Három metszéspont van, ezért **két részintervallumra** ($[0; 1]$ és $[1; 2]$) bontunk!
A különbségfüggvény primitív függvénye: $H(x) = \\int (x^3 - 3x^2 + 2x)\\,dx = \\frac{x^4}{4} - x^3 + x^2$.
- $[0; 1]$-en ($f \\ge g$): $H(1) - H(0) = \\left(\\frac{1}{4} - 1 + 1\\right) - 0 = \\frac{1}{4}$.
- $[1; 2]$-n ($f \\le g$): $H(2) - H(1) = (4 - 8 + 4) - \\frac{1}{4} = -\\frac{1}{4} \\implies \\left\\lvert -\\frac{1}{4} \\right\\rvert = \\frac{1}{4}$.
Teljes közrezárt terület: $T = \\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.`,
      },
    ],
    answer: `a) Zérushelyek: $0, 3$; lok. max: $(0; 0)$, lok. min: $(2; -4)$; b) $T = \\frac{27}{2}$; c) $T = \\frac{1}{2}$.`,
    scoring: [
      `a) Zérushelyek ($0, 3$), $f'(x) = 3x(x - 2)$ és a lokális szélsőértékek indoklással: 5 pont`,
      `b) Bontás felismerése $x = 3$-nál és a helyes primitív függvény ($\\frac{x^4}{4} - x^3$): 2 pont`,
      `b) A két részterület ($\\frac{27}{4}$ és $\\frac{27}{4}$) és a teljes terület ($\\frac{27}{2}$): 3 pont`,
      `c) A három metszéspont ($0, 1, 2$) meghatározása és bontás két intervallumra: 3 pont`,
      `c) Mindkét részterület ($\\frac{1}{4}$ és $\\frac{1}{4}$) és a végeredmény ($\\frac{1}{2}$): 3 pont`,
    ],
  },
];
