import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ConeAxialSectionFigure,
  ConeNetSectorFigure,
  FrustumSimilarityFigure,
  PyramidAnglesTrigFigure,
  SquarePyramidTrianglesFigure,
  TruncatedConeSectionFigure,
  TruncatedPyramidFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 14.3 Gúla, kúp és csonka testek – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const gulaKupExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Szabályos négyzet alapú gúla magasságainak meghatározása',
    difficulty: 1,
    basedOn: 'A gúla fogalma és a szabályos gúlák jellegzetes derékszögű háromszögei',
    problem: `Egy szabályos négyzet alapú gúla alapéle $a = 12\\text{ cm}$, oldaléle $b = 10\\text{ cm}$. Számítsd ki az oldallap magasságát ($m_o$) és a gúla testmagasságát ($m$)!`,
    figure: <SquarePyramidTrianglesFigure maxWidth={480} />,
    steps: [
      {
        text: `Az oldallap egyenlő szárú háromszög, amelynek alapja $a = 12\\text{ cm}$, szárai $b = 10\\text{ cm}$. A magasság felezi az alapot ($a/2 = 6\\text{ cm}$), így a Pitagorasz-tétellel:
$$
m_o = \\sqrt{b^2 - \\left(\\frac{a}{2}\\right)^2} = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}.
$$`,
      },
      {
        text: `A testmagasságot az $OMF$ derékszögű háromszögből kapjuk ($OF = a/2 = 6\\text{ cm}$, átfogó $m_o = 8\\text{ cm}$):
$$
m = \\sqrt{m_o^2 - \\left(\\frac{a}{2}\\right)^2} = \\sqrt{8^2 - 6^2} = \\sqrt{64 - 36} = \\sqrt{28} = 2\\sqrt{7} \\approx 5{,}29\\text{ cm}.
$$`,
      },
    ],
    answer: `Az oldallap magassága $m_o = 8\\text{ cm}$, a testmagasság $m = 2\\sqrt{7}\\text{ cm} \\approx 5{,}29\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Szabályos hatszög alapú gúla felszíne és térfogata',
    difficulty: 2,
    basedOn: 'A gúla felszíne és térfogata',
    problem: `Egy szabályos hatszög alapú gúla alapéle $a = 4\\text{ cm}$, testmagassága $m = 6\\text{ cm}$. Számítsd ki a gúla felszínét és térfogatát!`,
    steps: [
      {
        text: `A szabályos hatszög 6 egybevágó, $a = 4\\text{ cm}$ oldalú szabályos háromszögből áll, ezért alapterülete és beírt körének sugara:
$$
T_a = 6 \\cdot \\frac{a^2\\sqrt{3}}{4} = 6 \\cdot \\frac{16\\sqrt{3}}{4} = 24\\sqrt{3}\\text{ cm}^2, \\qquad r_a = \\frac{a\\sqrt{3}}{2} = 2\\sqrt{3}\\text{ cm}.
$$`,
      },
      {
        text: `Az oldallap magassága az $m^2 + r_a^2 = m_o^2$ derékszögű háromszögből:
$$
m_o = \\sqrt{6^2 + (2\\sqrt{3})^2} = \\sqrt{36 + 12} = \\sqrt{48} = 4\\sqrt{3}\\text{ cm}.
$$`,
      },
      {
        text: `A palást 6 egybevágó háromszögből áll:
$$
T_p = 6 \\cdot \\frac{a \\cdot m_o}{2} = 3 \\cdot 4 \\cdot 4\\sqrt{3} = 48\\sqrt{3}\\text{ cm}^2.
$$
Innen a teljes felszín és a térfogat:
$$
A = T_a + T_p = 24\\sqrt{3} + 48\\sqrt{3} = 72\\sqrt{3} \\approx 124{,}71\\text{ cm}^2,
$$
$$
V = \\frac{1}{3} T_a \\cdot m = \\frac{1}{3} \\cdot 24\\sqrt{3} \\cdot 6 = 48\\sqrt{3} \\approx 83{,}14\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$A = 72\\sqrt{3}\\text{ cm}^2 \\approx 124{,}71\\text{ cm}^2$, $V = 48\\sqrt{3}\\text{ cm}^3 \\approx 83{,}14\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    title: 'Forgáskúp alkotója, felszíne és térfogata',
    difficulty: 1,
    basedOn: 'A forgáskúp fogalma, alkotója, felszíne és térfogata',
    problem: `Egy forgáskúp alapkörének átmérője $12\\text{ cm}$, magassága $m = 8\\text{ cm}$. Számítsd ki a kúp alkotóját, felszínét és térfogatát!`,
    figure: <ConeAxialSectionFigure maxWidth={480} />,
    steps: [
      {
        text: `Az alapkör sugara az átmérő fele: $r = \\frac{12}{2} = 6\\text{ cm}$. Az alkotó Pitagorasz-tétellel:
$$
a = \\sqrt{r^2 + m^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\text{ cm}.
$$`,
      },
      {
        text: `A felszín és a térfogat:
$$
A = r^2\\pi + r\\pi a = 36\\pi + 60\\pi = 96\\pi \\approx 301{,}59\\text{ cm}^2,
$$
$$
V = \\frac{1}{3} r^2\\pi m = \\frac{1}{3} \\cdot 36\\pi \\cdot 8 = 96\\pi \\approx 301{,}59\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$a = 10\\text{ cm}$, $A = 96\\pi\\text{ cm}^2 \\approx 301{,}59\\text{ cm}^2$, $V = 96\\pi\\text{ cm}^3 \\approx 301{,}59\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    title: 'Körcikkből hajtogatott kúp méretei és térfogata',
    difficulty: 2,
    basedOn: 'A forgáskúp palástjának kiterítése körcikké',
    problem: `Egy $15\\text{ cm}$ sugarú, $216^\\circ$-os középponti szögű körcikkből kúppalástot hajtogatunk. Számítsd ki a keletkező kúp alapkörének sugarát, magasságát és térfogatát!`,
    figure: <ConeNetSectorFigure maxWidth={500} />,
    steps: [
      {
        text: `A körcikk sugara a kúp **alkotója**, tehát $a = 15\\text{ cm}$. A körcikk ívhossza megegyezik az alapkör kerületével, ezért:
$$
r = a \\cdot \\frac{\\varphi}{360^\\circ} = 15 \\cdot \\frac{216^\\circ}{360^\\circ} = 15 \\cdot \\frac{3}{5} = 9\\text{ cm}.
$$`,
      },
      {
        text: `A kúp magassága a derékszögű háromszögből:
$$
m = \\sqrt{a^2 - r^2} = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\text{ cm}.
$$`,
      },
      {
        text: `A térfogat:
$$
V = \\frac{1}{3} r^2\\pi m = \\frac{1}{3} \\cdot 81\\pi \\cdot 12 = 324\\pi \\approx 1017{,}88\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$r = 9\\text{ cm}$, $m = 12\\text{ cm}$, $V = 324\\pi\\text{ cm}^3 \\approx 1017{,}88\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    title: 'Szabályos négyzet alapú csonka gúla felszíne és térfogata',
    difficulty: 2,
    basedOn: 'A csonka gúla fogalma, felszíne és térfogata',
    problem: `Egy szabályos négyzet alapú csonka gúla alsó alapéle $a_1 = 10\\text{ cm}$, felső alapéle $a_2 = 4\\text{ cm}$, magassága $m = 4\\text{ cm}$. Számítsd ki a csonka gúla felszínét és térfogatát!`,
    figure: <TruncatedPyramidFigure maxWidth={480} />,
    steps: [
      {
        text: `Az oldallap magassága ($m_o$) a csonka gúla jellegzetes derékszögű háromszögéből, amelynek befogói $m = 4\\text{ cm}$ és $\\frac{a_1 - a_2}{2} = \\frac{10 - 4}{2} = 3\\text{ cm}$:
$$
m_o = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = 5\\text{ cm}.
$$`,
      },
      {
        text: `A két alaplap területe $T_1 = 10^2 = 100\\text{ cm}^2$ és $T_2 = 4^2 = 16\\text{ cm}^2$. A 4 húrtrapéz oldallapból álló palást területe:
$$
T_p = 4 \\cdot \\frac{a_1 + a_2}{2} \\cdot m_o = 2(10 + 4) \\cdot 5 = 140\\text{ cm}^2.
$$
A teljes felszín: $A = 100 + 16 + 140 = 256\\text{ cm}^2$.`,
      },
      {
        text: `A térfogat ($\\sqrt{T_1 T_2} = a_1 a_2 = 40\\text{ cm}^2$):
$$
V = \\frac{m}{3}\\left(a_1^2 + a_1 a_2 + a_2^2\\right) = \\frac{4}{3}(100 + 40 + 16) = \\frac{4 \\cdot 156}{3} = 208\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$A = 256\\text{ cm}^2$, $V = 208\\text{ cm}^3$.`,
  },

  {
    type: 'example',
    title: 'Csonka kúp alakú vödör űrtartalma és anyagigénye',
    difficulty: 2,
    basedOn: 'A csonka kúp fogalma, alkotója, felszíne és térfogata',
    problem: `Egy felül nyitott, csonka kúp alakú fémvödör alsó sugara $r = 10\\text{ cm}$, felső sugara $R = 16\\text{ cm}$, magassága $m = 24\\text{ cm}$.
a) Hány liter víz fér a vödörbe (egy tizedesjegyre kerekítve)?
b) Legalább hány $\\text{dm}^2$ lemezre van szükség a vödör elkészítéséhez (a szabási veszteségtől eltekintve)?`,
    figure: <TruncatedConeSectionFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A csonka kúp térfogata ($1\\text{ liter} = 1000\\text{ cm}^3$):
$$
V = \\frac{\\pi m}{3}\\left(R^2 + Rr + r^2\\right) = \\frac{\\pi \\cdot 24}{3}(256 + 160 + 100) = 8\\pi \\cdot 516 = 4128\\pi \\approx 12968{,}5\\text{ cm}^3 \\approx 13{,}0\\text{ liter}.
$$`,
      },
      {
        text: `**b)** A felül nyitott vödör felszíne az **alsó körlapból** ($r^2\\pi$) és a **palástból** áll! Az alkotó ($R - r = 6\\text{ cm}$):
$$
a = \\sqrt{m^2 + (R - r)^2} = \\sqrt{24^2 + 6^2} = \\sqrt{576 + 36} = \\sqrt{612} = 6\\sqrt{17} \\approx 24{,}74\\text{ cm}.
$$
A szükséges lemez területe:
$$
A_{\\text{nyitott}} = r^2\\pi + \\pi(R + r)a = 100\\pi + 26\\pi \\cdot 6\\sqrt{17} \\approx 314{,}2 + 2020{,}6 = 2334{,}8\\text{ cm}^2 \\approx 23{,}3\\text{ dm}^2.
$$`,
      },
    ],
    answer: `a) Kb. $13{,}0\\text{ liter}$ víz fér bele. b) Legalább kb. $23{,}3\\text{ dm}^2$ lemez szükséges.`,
  },

  {
    type: 'example',
    title: 'Szabályos tetraéder magassága, felszíne és térfogata',
    difficulty: 1,
    basedOn: 'A gúla felszíne és térfogata',
    problem: `Egy szabályos tetraéder minden éle $a = 6\\text{ cm}$. Számítsd ki a magasságát, felszínét és térfogatát pontos alakban és két tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `Az alapháromszög köré írt kör sugara $R_a = \\frac{a\\sqrt{3}}{3} = 2\\sqrt{3}\\text{ cm}$. A magasság:
$$
m = \\sqrt{a^2 - R_a^2} = \\sqrt{36 - 12} = \\sqrt{24} = 2\\sqrt{6} \\approx 4{,}90\\text{ cm}.
$$`,
      },
      {
        text: `A felszín (4 szabályos háromszög) és a térfogat:
$$
A = a^2\\sqrt{3} = 36\\sqrt{3} \\approx 62{,}35\\text{ cm}^2,
$$
$$
V = \\frac{1}{3} \\cdot \\frac{a^2\\sqrt{3}}{4} \\cdot m = \\frac{a^3\\sqrt{2}}{12} = \\frac{216\\sqrt{2}}{12} = 18\\sqrt{2} \\approx 25{,}46\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$m = 2\\sqrt{6}\\text{ cm} \\approx 4{,}90\\text{ cm}$, $A = 36\\sqrt{3}\\text{ cm}^2 \\approx 62{,}35\\text{ cm}^2$, $V = 18\\sqrt{2}\\text{ cm}^3 \\approx 25{,}46\\text{ cm}^3$.`,
  },

  // ── 8–11. Emelt példák ───────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Csonka kúp kiegészítése teljes kúppá és palástarány',
    difficulty: 2,
    basedOn: 'A csonka gúla és a csonka kúp térfogatképletének levezetése',
    problem: `Egy csonka kúp alapkörének sugara $R = 12\\text{ cm}$, fedőkörének sugara $r = 4\\text{ cm}$, magassága $m = 10\\text{ cm}$. Egészítsük ki teljes kúppá!
a) Mekkora a levágott (felső) kis kúp és a teljes kúp magassága?
b) A teljes kúp palástjának hány százaléka a csonka kúp palástja?`,
    figure: <FrustumSimilarityFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A tengelymetszetben a kis kúp ($h, r$) és a teljes kúp ($m + h, R$) hasonló:
$$
\\frac{h}{10 + h} = \\frac{4}{12} = \\frac{1}{3} \\quad \\Longrightarrow \\quad 3h = 10 + h \\quad \\Longrightarrow \\quad h = 5\\text{ cm}.
$$
A teljes kúp magassága tehát $M = m + h = 10 + 5 = 15\\text{ cm}$.`,
      },
      {
        text: `**b)** A kis kúp és a teljes kúp hasonlósági aránya $k = \\frac{r}{R} = \\frac{1}{3}$. Mivel a palástok területeinek aránya $k^2 = \\frac{1}{9}$, a csonka kúp palástja a teljes kúp palástjának:
$$
1 - k^2 = 1 - \\frac{1}{9} = \\frac{8}{9} \\approx 88{,}89\\%\\text{-a.}
$$`,
      },
    ],
    answer: `a) $h = 5\\text{ cm}$, $M = 15\\text{ cm}$. b) A csonka kúp palástja a teljes kúp palástjának $\\frac{8}{9}$-e, azaz kb. $88{,}89\\%$-a.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Szabályos négyzet alapú gúla hajlásszögei szögfüggvényekkel',
    difficulty: 3,
    basedOn: 'Gúla és kúp szögfüggvényes feladatai: hajlásszögek és tengelymetszet',
    problem: `Egy szabályos négyzet alapú gúla alapéle $a = 8\\text{ cm}$, oldallapjai $\\alpha = 60^\\circ$-os szöget zárnak be az alapsíkkal.
a) Számítsd ki a gúla testmagasságát és térfogatát!
b) Mekkora szöget ($\\beta$) zár be egy oldalél az alapsíkkal (tizedfokra kerekítve)?
c) Mekkora két szomszédos oldallap hajlásszöge ($\\delta$)?`,
    figure: <PyramidAnglesTrigFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Az $OMF$ derékszögű háromszögben $OF = \\frac{a}{2} = 4\\text{ cm}$, így:
$$
m = OF \\cdot \\operatorname{tg} 60^\\circ = 4\\sqrt{3}\\text{ cm}, \\qquad m_o = \\frac{OF}{\\cos 60^\\circ} = 8\\text{ cm}.
$$
A térfogat: $V = \\frac{1}{3} a^2 m = \\frac{1}{3} \\cdot 64 \\cdot 4\\sqrt{3} = \\frac{256\\sqrt{3}}{3} \\approx 147{,}80\\text{ cm}^3$.`,
      },
      {
        text: `**b)** Az $OMA$ háromszögben $OA = \\frac{a\\sqrt{2}}{2} = 4\\sqrt{2}\\text{ cm}$, ezért:
$$
\\operatorname{tg}\\beta = \\frac{m}{OA} = \\frac{4\\sqrt{3}}{4\\sqrt{2}} = \\sqrt{\\frac{3}{2}} \\approx 1{,}2247 \\quad \\Longrightarrow \\quad \\beta \\approx 50{,}8^\\circ.
$$`,
      },
      {
        text: `**c)** Az oldalél hossza $b = \\sqrt{m_o^2 + (a/2)^2} = \\sqrt{64 + 16} = \\sqrt{80} = 4\\sqrt{5}\\text{ cm}$. Az oldallap $b$-hez tartozó magassága a területből:
$$
m_b = \\frac{a \\cdot m_o}{b} = \\frac{8 \\cdot 8}{4\\sqrt{5}} = \\frac{16}{\\sqrt{5}}\\text{ cm}.
$$
A két szomszédos oldallap közös $b$ élére merőleges síkmetszet egy $m_b, m_b$ szárú és $AC = 8\\sqrt{2}\\text{ cm}$ alapú egyenlő szárú háromszög. Koszinusztétellel:
$$
\\cos\\delta = \\frac{2 m_b^2 - AC^2}{2 m_b^2} = 1 - \\frac{128}{2 \\cdot \\frac{256}{5}} = 1 - \\frac{5}{4} = -\\frac{1}{4} = -0{,}25 \\quad \\Longrightarrow \\quad \\delta \\approx 104{,}5^\\circ.
$$`,
      },
    ],
    answer: `a) $m = 4\\sqrt{3}\\text{ cm}$, $V = \\frac{256\\sqrt{3}}{3}\\text{ cm}^3$. b) $\\beta \\approx 50{,}8^\\circ$. c) $\\delta \\approx 104{,}5^\\circ$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Vízszint és térfogatfelezés kúp alakú pohárban',
    difficulty: 2,
    basedOn: 'Csonka testek metszése, térfogatarányok és vízszint-feladatok',
    problem: `Egy csúcsával lefelé álló, forgáskúp alakú koktélospohár magassága $M = 12\\text{ cm}$.
a) A pohár térfogatának hány százaléka van megtöltve, ha a folyadék $9\\text{ cm}$ magasan áll benne?
b) Milyen magasra kell tölteni a poharat, hogy pontosan a térfogatának a feléig legyen tele?`,
    steps: [
      {
        text: `**a)** Mivel a kúp csúcsával lefelé áll, a benne lévő folyadék maga is a pohárhoz hasonló kis kúp, hasonlósági aránya $k = \\frac{9}{12} = \\frac{3}{4}$. A térfogatok aránya:
$$
\\frac{V_{\\text{folyadék}}}{V_{\\text{pohár}}} = k^3 = \\left(\\frac{3}{4}\\right)^3 = \\frac{27}{64} = 0{,}421875 \\approx 42{,}2\\%.
$$`,
      },
      {
        text: `**b)** Keressük azt az $x$ folyadékmagasságot, amelyre $\\left(\\frac{x}{12}\\right)^3 = \\frac{1}{2}$:
$$
\\frac{x}{12} = \\frac{1}{\\sqrt[3]{2}} \\quad \\Longrightarrow \\quad x = \\frac{12}{\\sqrt[3]{2}} = 6\\sqrt[3]{4} \\approx 9{,}52\\text{ cm}.
$$`,
      },
    ],
    answer: `a) A pohár kb. $42{,}2\\%$-a van tele. b) Kb. $9{,}52\\text{ cm}$ magasra kell tölteni.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Adott alkotójú forgáskúp maximális térfogata',
    difficulty: 3,
    basedOn: 'Összetett térgeometriai és szélsőérték-feladatok gúlával és kúppal',
    problem: `Egy forgáskúp alkotója $a = 12\\text{ cm}$. Mekkora legyen a kúp magassága és alapkörének sugara, hogy a térfogata a lehető legnagyobb legyen? Mennyi ez a maximális térfogat?`,
    steps: [
      {
        text: `A Pitagorasz-tételből $r^2 = a^2 - m^2 = 144 - m^2$ (ahol $0 < m < 12$). Behelyettesítve a térfogatképletbe:
$$
V(m) = \\frac{\\pi}{3} r^2 m = \\frac{\\pi}{3}\\left(144m - m^3\\right).
$$`,
      },
      {
        text: `A $V(m)$ függvény első deriváltját nullával tesszük egyenlővé:
$$
V'(m) = \\frac{\\pi}{3}\\left(144 - 3m^2\\right) = 0 \\implies m^2 = 48 \\implies m = \\sqrt{48} = 4\\sqrt{3} \\approx 6{,}93\\text{ cm}.
$$
Mivel $V''(m) = -2\\pi m < 0$ minden $m > 0$-ra, itt valóban **maximum** van.`,
      },
      {
        text: `A megfelelő sugár és a maximális térfogat:
$$
r = \\sqrt{144 - 48} = \\sqrt{96} = 4\\sqrt{6} \\approx 9{,}80\\text{ cm},
$$
$$
V_{\\max} = \\frac{\\pi}{3} \\cdot 96 \\cdot 4\\sqrt{3} = 128\\sqrt{3}\\pi \\approx 696{,}50\\text{ cm}^3.
$$`,
      },
    ],
    answer: `$m = 4\\sqrt{3}\\text{ cm}$, $r = 4\\sqrt{6}\\text{ cm}$, $V_{\\max} = 128\\sqrt{3}\\pi\\text{ cm}^3 \\approx 696{,}50\\text{ cm}^3$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'A testmagasság és az oldallap-magasság összekeverése gúlánál',
    wrong: `Egy $a = 10\\text{ cm}$ alapélű, $m = 12\\text{ cm}$ testmagasságú négyzet alapú gúla palástja $T_p = 4 \\cdot \\frac{10 \\cdot 12}{2} = 240\\text{ cm}^2$.`,
    why: `Az oldallap magassága **nem** a gúla $m$ testmagassága! Az $m$ a belső magasság, míg az oldallapok $m_o$ magassága ferdén fekszik, ezért mindig hosszabb: $m_o = \\sqrt{m^2 + (a/2)^2}$.`,
    right: `Először számold ki $m_o = \\sqrt{12^2 + 5^2} = 13\\text{ cm}$-t, és ezzel $T_p = 4 \\cdot \\frac{10 \\cdot 13}{2} = 260\\text{ cm}^2$.`,
  },
  {
    type: 'mistake',
    title: 'Az 1/3-os szorzó elhagyása gúla és kúp térfogatánál',
    wrong: `Az $r = 6\\text{ cm}$ sugarú, $m = 10\\text{ cm}$ magasságú kúp térfogata $V = r^2\\pi m = 360\\pi\\text{ cm}^3$.`,
    why: `Az $r^2\\pi m$ képlet a **henger** térfogata! A kúp (és a gúla) térfogata mindig az azonos alapú és magasságú henger (hasáb) térfogatának **harmada**.`,
    right: `$V = \\frac{1}{3} r^2\\pi m = \\frac{1}{3} \\cdot 36\\pi \\cdot 10 = 120\\pi\\text{ cm}^3$.`,
  },
  {
    type: 'mistake',
    title: 'Kiterített kúppalástnál az alapkör sugarát venni a körcikk sugarának',
    wrong: `Egy $r = 6\\text{ cm}$, $a = 10\\text{ cm}$ kúp palástját kiterítve $6\\text{ cm}$ sugarú körcikket kapunk.`,
    why: `A kúp csúcsától a palást pereméig minden szakasz az **alkotó ($a$)**, így a kiterített körcikk sugara az alkotó, nem az alapkör sugara!`,
    right: `A kiterített körcikk sugara $a = 10\\text{ cm}$, ívhossza $2r\\pi = 12\\pi\\text{ cm}$, középponti szöge $\\varphi = \\frac{6}{10}\\cdot 360^\\circ = 216^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'A középső mértani közép tag elhagyása csonka test térfogatánál',
    wrong: `Egy $T_1 = 36\\text{ cm}^2$, $T_2 = 16\\text{ cm}^2$, $m = 6\\text{ cm}$ csonka gúla térfogata $V = \\frac{m}{3}(T_1 + T_2) = 2(36 + 16) = 104\\text{ cm}^3$.`,
    why: `A csonka gúla képletéből kimaradt a $\\sqrt{T_1 T_2}$ (csonka kúpnál az $Rr$) középső tag — emiatt az eredmény jóval kisebb a valódi térfogatnál!`,
    right: `$V = \\frac{m}{3}\\left(T_1 + \\sqrt{T_1 T_2} + T_2\\right) = 2(36 + 24 + 16) = 152\\text{ cm}^3$.`,
  },
  {
    type: 'mistake',
    title: 'A csonka kúp alkotójánál R + r írása R − r helyett',
    wrong: `Az $R = 8\\text{ cm}$, $r = 5\\text{ cm}$, $m = 4\\text{ cm}$ csonka kúp alkotója $a = \\sqrt{4^2 + (8 + 5)^2} = \\sqrt{185}\\text{ cm}$.`,
    why: `A tengelymetszet húrtrapézának szélén levágott derékszögű háromszög vízszintes befogója a két sugár **különbsége** ($R - r$), nem az összege!`,
    right: `$a = \\sqrt{m^2 + (R - r)^2} = \\sqrt{4^2 + (8 - 5)^2} = \\sqrt{16 + 9} = 5\\text{ cm}$.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Kúp alakú sátor és kiterített ponyva',
    points: 12,
    problem: `Egy indián sátor (tipi) forgáskúp alakú, alapkörének átmérője $6\\text{ m}$, magassága $4\\text{ m}$.
a) Számítsd ki a sátor térfogatát köbméterben (egy tizedesjegyre kerekítve)!
b) Hány négyzetméter ponyvára van szükség a sátor palástjának elkészítéséhez, ha a szabási veszteség $10\\%$?
c) Mekkora a kiterített palást körcikkének középponti szöge fokban?`,
    steps: [
      {
        text: `**a)** Az alapkör sugara $r = \\frac{6}{2} = 3\\text{ m}$, magassága $m = 4\\text{ m}$. A térfogat:
$$
V = \\frac{1}{3} r^2\\pi m = \\frac{1}{3} \\cdot 9\\pi \\cdot 4 = 12\\pi \\approx 37{,}7\\text{ m}^3.
$$`,
      },
      {
        text: `**b)** A kúp alkotója: $a = \\sqrt{r^2 + m^2} = \\sqrt{3^2 + 4^2} = 5\\text{ m}$.
A palást területe: $T_p = r\\pi a = 3 \\cdot 5\\pi = 15\\pi \\approx 47{,}12\\text{ m}^2$.
A $10\\%$-os szabási veszteséggel a szükséges ponyva: $1{,}1 \\cdot 15\\pi = 16{,}5\\pi \\approx 51{,}8\\text{ m}^2$.`,
      },
      {
        text: `**c)** A kiterített körcikk középponti szöge:
$$
\\varphi = \\frac{r}{a} \\cdot 360^\\circ = \\frac{3}{5} \\cdot 360^\\circ = 216^\\circ.
$$`,
      },
    ],
    answer: `a) $37{,}7\\text{ m}^3$. b) Kb. $51{,}8\\text{ m}^2$ ponyva. c) $\\varphi = 216^\\circ$.`,
    scoring: [
      'a) $r = 3\\text{ m}$ és $V = \\frac{1}{3}\\cdot 9\\pi \\cdot 4 = 12\\pi \\approx 37{,}7\\text{ m}^3$: **3 pont**.',
      'b) $a = 5\\text{ m}$: **2 pont**; $T_p = 15\\pi \\approx 47{,}12\\text{ m}^2$: **2 pont**; $+10\\%$ veszteséggel $51{,}8\\text{ m}^2$: **2 pont**.',
      'c) $\\varphi = \\frac{r}{a}\\cdot 360^\\circ$ képlet és $\\varphi = 216^\\circ$: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Szabályos négyzet alapú csonka gúla alakú virágláda',
    points: 12,
    problem: `Egy szabadtéri virágláda belseje felül nyitott, szabályos négyzet alapú csonka gúla alakú. Az alsó négyzet oldala $30\\text{ cm}$, a felső négyzet oldala $50\\text{ cm}$, a láda belső mélysége (magassága) $24\\text{ cm}$.
a) Hány liter virágföld fér a ládába, ha színültig töltjük (egész literre kerekítve)?
b) A láda belső oldallapjait és alját vízálló fóliával bélelik ki. Hány négyzetméter fólia fedi pontosan ezt a felületet (két tizedesjegyre kerekítve)?`,
    steps: [
      {
        text: `**a)** Az adatok deciméterben: $a_1 = 5\\text{ dm}$, $a_2 = 3\\text{ dm}$, $m = 2{,}4\\text{ dm}$ ($1\\text{ dm}^3 = 1\\text{ liter}$):
$$
V = \\frac{2{,}4}{3}\\left(5^2 + 5\\cdot 3 + 3^2\\right) = 0{,}8 \\cdot (25 + 15 + 9) = 0{,}8 \\cdot 49 = 39{,}2\\text{ liter} \\approx 39\\text{ liter}.
$$`,
      },
      {
        text: `**b)** Az oldallap magassága centiméterben ($\\frac{50 - 30}{2} = 10\\text{ cm}$):
$$
m_o = \\sqrt{24^2 + 10^2} = \\sqrt{576 + 100} = \\sqrt{676} = 26\\text{ cm}.
$$
A 4 trapéz oldallap és az alsó négyzet együttes területe:
$$
A_{\\text{belső}} = 30^2 + 4 \\cdot \\frac{50 + 30}{2} \\cdot 26 = 900 + 4 \\cdot 40 \\cdot 26 = 900 + 4160 = 5060\\text{ cm}^2 = 0{,}506\\text{ m}^2 \\approx 0{,}51\\text{ m}^2.
$$`,
      },
    ],
    answer: `a) Kb. $39\\text{ liter}$ ($39{,}2\\text{ liter}$). b) Kb. $0{,}51\\text{ m}^2$ fólia.`,
    scoring: [
      'a) A csonka gúla térfogatképletének helyes alkalmazása: **3 pont**; $39{,}2\\text{ dm}^3 \\approx 39\\text{ liter}$ átváltás és kerekítés: **2 pont**.',
      'b) $m_o = \\sqrt{24^2 + 10^2} = 26\\text{ cm}$: **3 pont**; $T_p = 4160\\text{ cm}^2$: **2 pont**; alsó alap hozzáadása és átváltás $0{,}51\\text{ m}^2$-re: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Szabályos gúla szögei és párhuzamos metszése',
    points: 14,
    problem: `Egy szabályos négyzet alapú gúla oldaléle $b = 10\\text{ cm}$, és az oldalél az alapsíkkal $\\beta = 60^\\circ$-os szöget zár be.
a) Számítsd ki a gúla testmagasságát, alapélét és térfogatát pontos alakban!
b) Mekkora szöget ($\\alpha$) zárnak be az oldallapok az alapsíkkal (tizedfokra kerekítve)?
c) A gúlát az alapsíkkal párhuzamos síkkal kettévágjuk úgy, hogy a felső kis gúla és az alsó csonka gúla térfogatának aránya $1 : 7$ legyen. Milyen magasan van a metszősík az alapsíktól, és mekkora a keletkező csonka gúla palástjának területe?`,
    steps: [
      {
        text: `**a)** Az $OMA$ derékszögű háromszögben ($\\beta = 60^\\circ$, $b = 10\\text{ cm}$):
$$
m = b\\sin 60^\\circ = 5\\sqrt{3}\\text{ cm}, \\qquad OA = \\frac{a\\sqrt{2}}{2} = b\\cos 60^\\circ = 5\\text{ cm} \\implies a = 5\\sqrt{2}\\text{ cm}.
$$
A térfogat:
$$
V = \\frac{1}{3} a^2 m = \\frac{1}{3} \\cdot 50 \\cdot 5\\sqrt{3} = \\frac{250\\sqrt{3}}{3}\\text{ cm}^3.
$$`,
      },
      {
        text: `**b)** Mivel szabályos négyzet alapú gúlában $\\operatorname{tg}\\alpha = \\sqrt{2}\\cdot\\operatorname{tg}\\beta$:
$$
\\operatorname{tg}\\alpha = \\sqrt{2}\\cdot\\operatorname{tg} 60^\\circ = \\sqrt{6} \\approx 2{,}4495 \\quad \\Longrightarrow \\quad \\alpha \\approx 67{,}8^\\circ.
$$`,
      },
      {
        text: `**c)** A felső kis gúla térfogata a teljes térfogat $\\frac{1}{1 + 7} = \\frac{1}{8}$-a, így a hasonlósági arány $k = \\sqrt[3]{\\frac{1}{8}} = \\frac{1}{2}$.
A metszősík tehát a magasság felénél van, az alapsíktól mért távolsága:
$$
m_{\\text{csonka}} = \\frac{m}{2} = \\frac{5\\sqrt{3}}{2} \\approx 4{,}33\\text{ cm}.
$$
A teljes gúla oldallap-magassága: $m_o = \\sqrt{m^2 + (a/2)^2} = \\sqrt{75 + 12{,}5} = \\sqrt{87{,}5} = \\frac{5\\sqrt{14}}{2}\\text{ cm}$.
A teljes palást: $T_p = 2 a m_o = 2 \\cdot 5\\sqrt{2} \\cdot \\frac{5\\sqrt{14}}{2} = 25\\sqrt{28} = 50\\sqrt{7}\\text{ cm}^2$.
A csonka gúla palástja ennek $1 - k^2 = \\frac{3}{4}$-e:
$$
T_{p,\\text{csonka}} = \\frac{3}{4} \\cdot 50\\sqrt{7} = \\frac{75\\sqrt{7}}{2} \\approx 99{,}22\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $m = 5\\sqrt{3}\\text{ cm}$, $a = 5\\sqrt{2}\\text{ cm}$, $V = \\frac{250\\sqrt{3}}{3}\\text{ cm}^3$. b) $\\alpha \\approx 67{,}8^\\circ$. c) Az alapsíktól $\\frac{5\\sqrt{3}}{2}\\text{ cm}$-re; $T_{p,\\text{csonka}} = \\frac{75\\sqrt{7}}{2}\\text{ cm}^2 \\approx 99{,}22\\text{ cm}^2$.`,
    scoring: [
      'a) $m = 5\\sqrt{3}\\text{ cm}$ és $a = 5\\sqrt{2}\\text{ cm}$: **3 pont**; $V = \\frac{250\\sqrt{3}}{3}\\text{ cm}^3$: **2 pont**.',
      'b) $\\operatorname{tg}\\alpha = \\sqrt{6}$ és $\\alpha \\approx 67{,}8^\\circ$: **3 pont**.',
      'c) $k = \\frac{1}{2}$ és a metszősík távolsága $\\frac{5\\sqrt{3}}{2}\\text{ cm}$: **3 pont**; $m_o$, teljes palást és $T_{p,\\text{csonka}} = \\frac{75\\sqrt{7}}{2}\\text{ cm}^2$: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kúpba írt maximális térfogatú henger',
    points: 14,
    problem: `Egy forgáskúp alapkörének sugara $R = 9\\text{ cm}$, magassága $M = 12\\text{ cm}$. A kúpba olyan forgáshengert írunk, amelynek alsó alaplapja a kúp alapkörén fekszik, felső alapkörének pereme pedig érinti a kúp palástját.
a) Fejezd ki a henger $m$ magasságát és $V(r)$ térfogatát a henger $r$ sugarának függvényében!
b) Mekkora $r$ és $m$ esetén lesz a henger térfogata maximális? Igazold, hogy ez a maximális térfogat a kúp térfogatának pontosan $\\frac{4}{9}$-e!
c) Mekkora a maximális térfogatú henger felszínének és a kúp teljes felszínének aránya?`,
    steps: [
      {
        text: `**a)** A tengelymetszetben a henger fölötti kis kúp és a teljes kúp hasonló:
$$
\\frac{12 - m}{12} = \\frac{r}{9} \\quad \\Longrightarrow \\quad m = 12 - \\frac{4}{3}r \\qquad (0 < r < 9).
$$
A henger térfogata:
$$
V(r) = r^2\\pi m = \\pi\\left(12r^2 - \\frac{4}{3}r^3\\right).
$$`,
      },
      {
        text: `**b)** Deriválással:
$$
V'(r) = \\pi\\left(24r - 4r^2\\right) = 4\\pi r(6 - r) = 0.
$$
A $(0; 9)$ intervallumban $r = 6\\text{ cm}$ az egyetlen gyök; mivel $V'(r) > 0$, ha $r < 6$, és $V'(r) < 0$, ha $r > 6$, itt valóban maximum van! Ekkor $m = 12 - \\frac{4}{3}\\cdot 6 = 4\\text{ cm}$, és:
$$
V_{\\max} = 6^2\\pi \\cdot 4 = 144\\pi\\text{ cm}^3, \\qquad V_{\\text{kúp}} = \\frac{1}{3}\\cdot 9^2\\pi \\cdot 12 = 324\\pi\\text{ cm}^3.
$$
Arányuk: $\\frac{V_{\\max}}{V_{\\text{kúp}}} = \\frac{144\\pi}{324\\pi} = \\frac{4}{9}$.`,
      },
      {
        text: `**c)** A kúp alkotója $a = \\sqrt{9^2 + 12^2} = 15\\text{ cm}$, felszíne $A_{\\text{kúp}} = 81\\pi + 9\\cdot 15\\pi = 216\\pi\\text{ cm}^2$.
A henger felszíne ($r = 6$, $m = 4$): $A_{\\text{henger}} = 2r^2\\pi + 2r\\pi m = 72\\pi + 48\\pi = 120\\pi\\text{ cm}^2$.
Az arányuk: $\\frac{A_{\\text{henger}}}{A_{\\text{kúp}}} = \\frac{120\\pi}{216\\pi} = \\frac{5}{9} \\approx 55{,}6\\%$.`,
      },
    ],
    answer: `a) $m = 12 - \\frac{4}{3}r$, $V(r) = \\pi\\left(12r^2 - \\frac{4}{3}r^3\\right)$. b) $r = 6\\text{ cm}$, $m = 4\\text{ cm}$, $V_{\\max} = 144\\pi\\text{ cm}^3 = \\frac{4}{9}V_{\\text{kúp}}$. c) $\\frac{5}{9}$.`,
    scoring: [
      'a) Hasonlóságból $m = 12 - \\frac{4}{3}r$: **3 pont**; $V(r)$ felírása és értelmezési tartománya: **2 pont**.',
      `b) $V'(r) = 0$ megoldása ($r = 6$) és maximum igazolása: **4 pont**; $m = 4$, $V_{\\max} = 144\\pi$ és a $\\frac{4}{9}$ arány igazolása: **2 pont**.`,
      'c) $a = 15$, $A_{\\text{kúp}} = 216\\pi$, $A_{\\text{henger}} = 120\\pi$ és az $\\frac{5}{9}$ arány: **3 pont**.',
    ],
  },
];
