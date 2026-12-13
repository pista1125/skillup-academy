import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DoubleRightTriangleFigure,
  ElevationDepressionFigure,
  SpatialInclinationFigure,
  SpecialAnglesFigure,
  SymmetricDecompFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.1 Hegyesszögek szögfüggvényei, derékszögű háromszög – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const derekszoguHaromszogExamples: GradLessonBlock[] = [
  // ── 1–8. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Oldalarányok és szögfüggvények megadott oldalú háromszögben',
    difficulty: 1,
    basedOn: 'Szinusz, koszinusz és tangens definíciója',
    problem: `Az $ABC$ derékszögű háromszögben $\\gamma = 90^\\circ$, a befogók $a = 9\\text{ cm}$ és $b = 12\\text{ cm}$. Számítsd ki az átfogót, majd add meg az $\\alpha$ és $\\beta$ hegyesszögek szinuszát, koszinuszát és tangensét pontos tört alakban!`,
    steps: [
      {
        text: `Először Pitagorasz-tétellel meghatározzuk a $c$ átfogót:
$$
c = \\sqrt{a^2 + b^2} = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15\\text{ cm}.
$$`,
      },
      {
        text: `Az $\\alpha$ szöghöz képest a szemközti befogó $a = 9$, a szomszédos befogó $b = 12$, az átfogó $c = 15$:
$$
\\sin\\alpha = \\frac{9}{15} = \\frac{3}{5}, \\qquad
\\cos\\alpha = \\frac{12}{15} = \\frac{4}{5}, \\qquad
\\operatorname{tg}\\alpha = \\frac{9}{12} = \\frac{3}{4}.
$$`,
      },
      {
        text: `A $\\beta$ szöghöz képest a szemközti és szomszédos befogó szerepet cserél:
$$
\\sin\\beta = \\frac{12}{15} = \\frac{4}{5}, \\qquad
\\cos\\beta = \\frac{9}{15} = \\frac{3}{5}, \\qquad
\\operatorname{tg}\\beta = \\frac{12}{9} = \\frac{4}{3}.
$$`,
      },
    ],
    answer: `$c = 15\\text{ cm}$; $\\sin\\alpha = \\cos\\beta = \\frac{3}{5}$, $\\cos\\alpha = \\sin\\beta = \\frac{4}{5}$, $\\operatorname{tg}\\alpha = \\frac{3}{4}$, $\\operatorname{tg}\\beta = \\frac{4}{3}$.`,
  },

  {
    type: 'example',
    title: 'Nevezetes szögek pontos oldalhosszai',
    difficulty: 1,
    basedOn: 'Nevezetes hegyesszögek pontos szögfüggvény-értékei',
    problem: `Egy derékszögű háromszög egyik hegyesszöge $\\alpha = 60^\\circ$, a vele szemközti befogó $a = 9\\text{ cm}$. Számítsd ki a másik befogó ($b$) és az átfogó ($c$) **pontos** (gyökös) hosszát, valamint a háromszög területét!`,
    figure: <SpecialAnglesFigure maxWidth={480} />,
    steps: [
      {
        text: `A szemközti és szomszédos befogót a tangens köti össze:
$$
\\operatorname{tg} 60^\\circ = \\frac{a}{b} \\quad \\Longrightarrow \\quad \\sqrt{3} = \\frac{9}{b} \\quad \\Longrightarrow \\quad b = \\frac{9}{\\sqrt{3}} = \\frac{9\\sqrt{3}}{3} = 3\\sqrt{3}\\text{ cm}.
$$`,
      },
      {
        text: `A szemközti befogót és az átfogót a szinusz köti össze:
$$
\\sin 60^\\circ = \\frac{a}{c} \\quad \\Longrightarrow \\quad \\frac{\\sqrt{3}}{2} = \\frac{9}{c} \\quad \\Longrightarrow \\quad c = \\frac{18}{\\sqrt{3}} = 6\\sqrt{3}\\text{ cm}.
$$
*(Ellenőrzés: a $30^\\circ$-kal szemközti $b = 3\\sqrt{3}$ valóban fele a $c = 6\\sqrt{3}$ átfogónak!)*`,
      },
      {
        text: `A derékszögű háromszög területe:
$$
T = \\frac{a \\cdot b}{2} = \\frac{9 \\cdot 3\\sqrt{3}}{2} = \\frac{27\\sqrt{3}}{2}\\text{ cm}^2 \\approx 23{,}38\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$b = 3\\sqrt{3}\\text{ cm}$, $c = 6\\sqrt{3}\\text{ cm}$, $T = \\frac{27\\sqrt{3}}{2}\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Szögfüggvény-értékek átszámítása az alappárral',
    difficulty: 2,
    basedOn: 'Pótszögek és a szögfüggvények közötti alapösszefüggések',
    problem: `Egy $\\alpha$ hegyesszögről tudjuk, hogy $\\sin\\alpha = \\frac{7}{25}$. Számítsd ki számológép nélkül $\\cos\\alpha$, $\\operatorname{tg}\\alpha$, valamint $\\cos(90^\\circ - \\alpha)$ pontos értékét!`,
    steps: [
      {
        text: `A $\\sin^2\\alpha + \\cos^2\\alpha = 1$ azonosságból (mivel $\\alpha$ hegyesszög, $\\cos\\alpha > 0$):
$$
\\cos\\alpha = \\sqrt{1 - \\sin^2\\alpha} = \\sqrt{1 - \\left(\\frac{7}{25}\\right)^2} = \\sqrt{1 - \\frac{49}{625}} = \\sqrt{\\frac{576}{625}} = \\frac{24}{25}.
$$`,
      },
      {
        text: `A tangens a szinusz és a koszinusz hányadosa:
$$
\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{7/25}{24/25} = \\frac{7}{24}.
$$`,
      },
      {
        text: `A pótszögek összefüggése szerint:
$$
\\cos(90^\\circ - \\alpha) = \\sin\\alpha = \\frac{7}{25}.
$$`,
      },
    ],
    answer: `$\\cos\\alpha = \\frac{24}{25}$, $\\operatorname{tg}\\alpha = \\frac{7}{24}$, $\\cos(90^\\circ - \\alpha) = \\frac{7}{25}$.`,
  },

  {
    type: 'example',
    title: 'Ismeretlen oldalak kiszámítása adott szögből és oldalból',
    difficulty: 1,
    basedOn: 'Oldalak kiszámítása szögfüggvényekkel',
    problem: `Egy derékszögű háromszög egyik hegyesszöge $\\alpha = 38^\\circ$, a mellette fekvő (szomszédos) befogója $b = 14\\text{ cm}$. Számítsd ki a másik befogót ($a$) és az átfogót ($c$) két tizedesjegyre kerekítve!`,
    steps: [
      {
        text: `A szemközti $a$ befogót és a szomszédos $b = 14\\text{ cm}$ befogót a tangens köti össze:
$$
\\operatorname{tg} 38^\\circ = \\frac{a}{14} \\quad \\Longrightarrow \\quad a = 14 \\cdot \\operatorname{tg} 38^\\circ \\approx 14 \\cdot 0{,}7813 \\approx 10{,}94\\text{ cm}.
$$`,
      },
      {
        text: `A szomszédos $b = 14\\text{ cm}$ befogót és a $c$ átfogót a koszinusz köti össze:
$$
\\cos 38^\\circ = \\frac{14}{c} \\quad \\Longrightarrow \\quad c = \\frac{14}{\\cos 38^\\circ} \\approx \\frac{14}{0{,}7880} \\approx 17{,}77\\text{ cm}.
$$
Ellenőrzés: $c \\approx 17{,}77 > b = 14 > a \\approx 10{,}94$, és $10{,}94^2 + 14^2 \\approx 315{,}68 \\approx 17{,}77^2$.`,
      },
    ],
    answer: `$a \\approx 10{,}94\\text{ cm}$ és $c \\approx 17{,}77\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Hegyesszögek meghatározása számológéppel',
    difficulty: 1,
    basedOn: 'Szögek meghatározása számológéppel',
    problem: `Egy $6{,}5\\text{ m}$ hosszú létra teteje egy függőleges falon $5{,}8\\text{ m}$ magasságig ér fel. Mekkora szöget zár be a létra a vízszintes talajjal? Add meg a választ tizedfokra, majd fok–perc pontossággal is!`,
    steps: [
      {
        text: `A létra az átfogó ($c = 6{,}5\\text{ m}$), a falon elért magasság a talajjal bezárt $\\alpha$ szöggel szemközti befogó ($a = 5{,}8\\text{ m}$). Felírjuk a szinuszt:
$$
\\sin\\alpha = \\frac{5{,}8}{6{,}5} \\approx 0{,}8923.
$$`,
      },
      {
        text: `DEG módba állított számológépen alkalmazzuk az inverz szinuszt:
$$
\\alpha = \\sin^{-1}\\left(\\frac{5{,}8}{6{,}5}\\right) \\approx 63{,}17^\\circ \\approx 63{,}2^\\circ.
$$`,
      },
      {
        text: `Fok–perc alakban a tizedesrész: $0{,}17 \\cdot 60' \\approx 10'$, tehát $\\alpha \\approx 63^\\circ 10'$.`,
      },
    ],
    answer: `A létra körülbelül $63{,}2^\\circ$-os (azaz $63^\\circ 10'$-es) szöget zár be a talajjal.`,
  },

  {
    type: 'example',
    title: 'Emelkedési szög és hegyi út meredeksége',
    difficulty: 2,
    basedOn: 'Emelkedési szög, lejtési szög és lejtő meredeksége',
    problem: `a) Egy $1{,}7\\text{ m}$ szemmagasságú megfigyelő egy torony talpától $45\\text{ m}$ távolságban áll, és a torony csúcsát $34^\\circ$-os emelkedési szögben látja. Milyen magas a torony?
b) Egy egyenes hegyi út $12\\%$-os emelkedésű, és $2\\text{ km}$ hosszan (az út mentén mérve) halad felfelé. Mekkora szintkülönbséget küzd le egy kerékpáros?`,
    figure: <ElevationDepressionFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A megfigyelő szemmagassága fölötti magasság ($h_1$) a $45\\text{ m}$-es vízszintes befogóhoz tartozó szemközti befogó:
$$
\\operatorname{tg} 34^\\circ = \\frac{h_1}{45} \\quad \\Longrightarrow \\quad h_1 = 45 \\cdot \\operatorname{tg} 34^\\circ \\approx 30{,}35\\text{ m}.
$$
A torony teljes magasságához hozzáadjuk a szemmagasságot:
$$
h = h_1 + 1{,}7 \\approx 30{,}35 + 1{,}7 = 32{,}05\\text{ m}.
$$`,
      },
      {
        text: `**b)** A $12\\%$-os meredekség jelentése $\\operatorname{tg}\\alpha = 0{,}12$, ahonnan az emelkedés szöge:
$$
\\alpha = \\operatorname{tg}^{-1}(0{,}12) \\approx 6{,}843^\\circ.
$$`,
      },
      {
        text: `Az út mentén megtett $2000\\text{ m}$ a derékszögű háromszög **átfogója**, a szintkülönbség ($\\Delta h$) pedig a szemközti befogó:
$$
\\Delta h = 2000 \\cdot \\sin(6{,}843^\\circ) \\approx 238{,}3\\text{ m}.
$$`,
      },
    ],
    answer: `a) A torony körülbelül $32{,}1\\text{ m}$ magas. b) A kerékpáros kb. $238\\text{ m}$ szintkülönbséget küzd le.`,
  },

  {
    type: 'example',
    title: 'Kör húrja és húrtrapéz alapjai',
    difficulty: 2,
    basedOn: 'Síkidomok felbontása derékszögű háromszögekre',
    problem: `a) Egy $15\\text{ cm}$ sugarú körben egy húrhoz $104^\\circ$-os középponti szög tartozik. Számítsd ki a húr hosszát és a középponttól való távolságát!
b) Egy húrtrapéz rövidebb alapja $c = 8\\text{ cm}$, szárai $b = 10\\text{ cm}$, a hosszabb alapon fekvő szögei $62^\\circ$-osak. Mekkora a hosszabb alap ($a$) és a trapéz magassága ($m$)?`,
    figure: <SymmetricDecompFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A középpontból a húrra bocsátott merőleges felezi a $104^\\circ$-os szöget ($52^\\circ$) és a $h$ húrt ($h/2$):
$$
\\frac{h}{2} = 15 \\cdot \\sin 52^\\circ \\approx 11{,}82\\text{ cm} \\quad \\Longrightarrow \\quad h \\approx 23{,}64\\text{ cm}.
$$
A húr középponttól mért távolsága:
$$
d = 15 \\cdot \\cos 52^\\circ \\approx 9{,}23\\text{ cm}.
$$`,
      },
      {
        text: `**b)** A húrtrapéz két magassága két egybevágó derékszögű háromszöget vág le, amelyek átfogója $b = 10\\text{ cm}$, egyik hegyesszöge $62^\\circ$:
$$
m = 10 \\cdot \\sin 62^\\circ \\approx 8{,}83\\text{ cm}, \\qquad
x = 10 \\cdot \\cos 62^\\circ \\approx 4{,}695\\text{ cm}.
$$`,
      },
      {
        text: `A hosszabb alap:
$$
a = c + 2x \\approx 8 + 2 \\cdot 4{,}695 = 17{,}39\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $h \\approx 23{,}64\\text{ cm}$, $d \\approx 9{,}23\\text{ cm}$. b) $a \\approx 17{,}39\\text{ cm}$, $m \\approx 8{,}83\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Rombusz átlói és szögei',
    difficulty: 2,
    basedOn: 'Síkidomok felbontása derékszögű háromszögekre',
    problem: `Egy rombusz két átlója $e = 18\\text{ cm}$ és $f = 10\\text{ cm}$. Számítsd ki a rombusz oldalát, belső szögeit és magasságát!`,
    steps: [
      {
        text: `A rombusz átlói merőlegesen felezik egymást, így $4$ egybevágó derékszögű háromszöget kapunk, amelyek befogói $\\frac{e}{2} = 9\\text{ cm}$ és $\\frac{f}{2} = 5\\text{ cm}$. Az oldal Pitagorasz-tétellel:
$$
a = \\sqrt{9^2 + 5^2} = \\sqrt{81 + 25} = \\sqrt{106} \\approx 10{,}30\\text{ cm}.
$$`,
      },
      {
        text: `Az átlók felezik a rombusz szögeit. A kisebbik $\\alpha$ szög felére:
$$
\\operatorname{tg}\\frac{\\alpha}{2} = \\frac{5}{9} \\quad \\Longrightarrow \\quad \\frac{\\alpha}{2} \\approx 29{,}05^\\circ \\quad \\Longrightarrow \\quad \\alpha \\approx 58{,}11^\\circ.
$$
A nagyobbik szög $\\beta = 180^\\circ - \\alpha \\approx 121{,}89^\\circ$.`,
      },
      {
        text: `A rombusz területe $T = \\frac{e \\cdot f}{2} = \\frac{18 \\cdot 10}{2} = 90\\text{ cm}^2$, innen a magasság:
$$
m = \\frac{T}{a} = \\frac{90}{\\sqrt{106}} \\approx 8{,}74\\text{ cm}.
$$
*(Ellenőrzés: $m = a \\cdot \\sin\\alpha \\approx 10{,}30 \\cdot \\sin 58{,}11^\\circ \\approx 8{,}74\\text{ cm}$.)*`,
      },
    ],
    answer: `$a = \\sqrt{106} \\approx 10{,}30\\text{ cm}$, szögei kb. $58{,}1^\\circ$ és $121{,}9^\\circ$, magassága $m \\approx 8{,}74\\text{ cm}$.`,
  },

  // ── 9–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Torony magasságának meghatározása két mérőpontból',
    difficulty: 3,
    basedOn: 'Közvetett mérések és összetett síkbeli alkalmazások',
    problem: `Egy vízszintes síkságon egy torony felé vezető egyenes út két, egymástól $d = 60\\text{ m}$ távolságban lévő $A$ és $B$ pontjából a torony csúcsát $26^\\circ$-os, illetve $41^\\circ$-os emelkedési szögben látjuk (a megfigyelő szemmagasságától eltekintünk). Milyen magas a torony, és milyen messze van a $B$ pont a torony talpától?`,
    figure: <DoubleRightTriangleFigure maxWidth={480} />,
    steps: [
      {
        text: `Jelöljük a torony magasságát $h$-val, a $B$ pont és a torony $T$ talppontja közötti távolságot $x$-szel! A két derékszögű háromszögben ($BTC$ és $ATC$):
$$
\\operatorname{tg} 41^\\circ = \\frac{h}{x} \\implies x = \\frac{h}{\\operatorname{tg} 41^\\circ}, \\qquad
\\operatorname{tg} 26^\\circ = \\frac{h}{60 + x} \\implies 60 + x = \\frac{h}{\\operatorname{tg} 26^\\circ}.
$$`,
      },
      {
        text: `Behelyettesítjük $x$-et a második egyenletbe, és szimbolikusan kifejezzük $h$-t:
$$
60 = h\\left(\\frac{1}{\\operatorname{tg} 26^\\circ} - \\frac{1}{\\operatorname{tg} 41^\\circ}\\right)
\\quad \\Longrightarrow \\quad
h = \\frac{60}{\\dfrac{1}{\\operatorname{tg} 26^\\circ} - \\dfrac{1}{\\operatorname{tg} 41^\\circ}}.
$$`,
      },
      {
        text: `Most egyetlen lépésben kiszámoljuk $h$-t, majd $x$-et:
$$
h \\approx \\frac{60}{2{,}0503 - 1{,}1504} = \\frac{60}{0{,}8999} \\approx 66{,}67\\text{ m}, \\qquad
x = \\frac{h}{\\operatorname{tg} 41^\\circ} \\approx 76{,}70\\text{ m}.
$$`,
      },
    ],
    answer: `A torony magassága kb. $66{,}7\\text{ m}$, a $B$ pont távolsága a torony talpától kb. $76{,}7\\text{ m}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Szabályos négyoldalú gúla oldalélének és oldallapjának hajlásszöge',
    difficulty: 3,
    basedOn: 'Térbeli hajlásszögek és derékszögű háromszögek a térben',
    problem: `Egy szabályos négyoldalú gúla alapéle $a = 12\\text{ cm}$, magassága $m = 10\\text{ cm}$. Számítsd ki:
a) az oldalél és az alaplap hajlásszögét ($\\alpha$),
b) az oldallap és az alaplap hajlásszögét ($\\beta$),
c) az oldallapok csúcsszögét (két szomszédos oldalél szögét)!`,
    figure: <SpatialInclinationFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Az oldalél hajlásszögét a $\\triangle SOA$ derékszögű háromszögben számoljuk, ahol $SO = m = 10\\text{ cm}$, $OA$ pedig az alap négyzet félátlója:
$$
OA = \\frac{a\\sqrt{2}}{2} = 6\\sqrt{2}\\text{ cm}.
$$
Innen:
$$
\\operatorname{tg}\\alpha = \\frac{10}{6\\sqrt{2}} = \\frac{5\\sqrt{2}}{6} \\approx 1{,}1785 \\quad \\Longrightarrow \\quad \\alpha \\approx 49{,}68^\\circ.
$$`,
      },
      {
        text: `**b)** Az oldallap hajlásszögét a $\\triangle SOF$ derékszögű háromszögben számoljuk, ahol $OF = \\frac{a}{2} = 6\\text{ cm}$:
$$
\\operatorname{tg}\\beta = \\frac{10}{6} = \\frac{5}{3} \\approx 1{,}6667 \\quad \\Longrightarrow \\quad \\beta \\approx 59{,}04^\\circ.
$$
*(Ellenőrzés: valóban $\\alpha < \\beta$!)*`,
      },
      {
        text: `**c)** Az oldallap magassága a $\\triangle SOF$-ból: $m_o = \\sqrt{10^2 + 6^2} = \\sqrt{136}\\text{ cm}$. Az oldallap egy egyenlő szárú háromszög $a = 12\\text{ cm}$ alappal és $m_o = \\sqrt{136}\\text{ cm}$ magassággal. A csúcsszög ($\\varphi$) felére:
$$
\\operatorname{tg}\\frac{\\varphi}{2} = \\frac{a/2}{m_o} = \\frac{6}{\\sqrt{136}} \\approx 0{,}5145 \\quad \\Longrightarrow \\quad \\frac{\\varphi}{2} \\approx 27{,}23^\\circ \\quad \\Longrightarrow \\quad \\varphi \\approx 54{,}45^\\circ.
$$`,
      },
    ],
    answer: `a) $\\alpha \\approx 49{,}7^\\circ$; b) $\\beta \\approx 59{,}0^\\circ$; c) az oldallap csúcsszöge kb. $54{,}5^\\circ$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Téglatest testátlójának hajlásszöge az alaplaphoz és oldallaphoz',
    difficulty: 3,
    basedOn: 'Térbeli hajlásszögek és derékszögű háromszögek a térben',
    problem: `Egy téglatest élei $a = 6\\text{ cm}$, $b = 8\\text{ cm}$ és $c = 12\\text{ cm}$. Mekkora szöget zár be a testátló az $a \\times b$ alaplappal ($\\gamma$), illetve a $b \\times c$ oldallappal ($\\delta$)?`,
    steps: [
      {
        text: `Az $a \\times b$ alaplap átlója:
$$
d_{ab} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}.
$$
A testátló és az $a \\times b$ alaplap hajlásszögét a $c = 12\\text{ cm}$ és $d_{ab} = 10\\text{ cm}$ befogójú derékszögű háromszög adja:
$$
\\operatorname{tg}\\gamma = \\frac{c}{d_{ab}} = \\frac{12}{10} = 1{,}2 \\quad \\Longrightarrow \\quad \\gamma \\approx 50{,}19^\\circ.
$$`,
      },
      {
        text: `A testátló hossza: $D = \\sqrt{6^2 + 8^2 + 12^2} = \\sqrt{244}\\text{ cm}$. A $b \\times c$ oldallapra merőleges él éppen $a = 6\\text{ cm}$ (ez a szemközti befogó $\\delta$-hoz képest!), ezért:
$$
\\sin\\delta = \\frac{a}{D} = \\frac{6}{\\sqrt{244}} \\approx 0{,}3841 \\quad \\Longrightarrow \\quad \\delta \\approx 22{,}59^\\circ.
$$`,
      },
    ],
    answer: `Az alaplappal bezárt szög $\\gamma \\approx 50{,}2^\\circ$, a $b \\times c$ oldallappal bezárt szög $\\delta \\approx 22{,}6^\\circ$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Szemközti és szomszédos befogó felcserélése',
    wrong: `Ha az $\\alpha$ szög melletti befogó $b = 8\\text{ cm}$ és az átfogó $c = 10\\text{ cm}$, akkor $\\sin\\alpha = \\frac{8}{10} = 0{,}8$.`,
    why: `A szinusz a **szemközti** befogó és az átfogó hányadosa, nem a szomszédosé! A $b = 8\\text{ cm}$ az $\\alpha$ mellett fekszik, tehát a koszinuszba kerül.`,
    right: `$\\cos\\alpha = \\frac{8}{10} = 0{,}8$, míg $\\sin\\alpha = \\frac{a}{c} = \\frac{6}{10} = 0{,}6$.`,
  },
  {
    type: 'mistake',
    title: 'Számológép radián (RAD) módban marad',
    wrong: `A számológépbe beütöm, hogy $10 \\cdot \\sin 30$, és $-9{,}88$-at kapok eredményül.`,
    why: `A gép **RAD** (radián) módban van, ezért $30$ radián szinuszát számolta ki $30^\\circ$ helyett! Derékszögű háromszögben a hegyesszög szinusza soha nem lehet negatív.`,
    right: `Állítsd a számológépet **DEG** (D) módba, ellenőrizd $\\sin 30 = 0{,}5$-tel, ekkor $10 \\cdot \\sin 30^\\circ = 5$.`,
  },
  {
    type: 'mistake',
    title: 'Emelkedési és lejtési szög a függőlegeshez mérve',
    wrong: `Egy $30\\text{ m}$ magas torony tetejéről $25^\\circ$-os lejtési szögben látunk egy autót, ezért a torony fala és a látósugár $25^\\circ$-os szöget zár be.`,
    why: `A lejtési szöget (ahogy az emelkedési szöget is) **mindig a vízszinteshez** mérjük, soha nem a függőleges falhoz! A fal és a látósugár közötti szög $90^\\circ - 25^\\circ = 65^\\circ$.`,
    right: `A vízszintestől lefelé mért $25^\\circ$ váltószöge az autónál lévő $25^\\circ$-os emelkedési szög, így $\\operatorname{tg} 25^\\circ = \\frac{30}{d} \\implies d = \\frac{30}{\\operatorname{tg} 25^\\circ} \\approx 64{,}3\\text{ m}$.`,
  },
  {
    type: 'mistake',
    title: 'Túl korai (köztes) kerekítés többlépéses számításban',
    wrong: `$\\operatorname{tg} 26^\\circ \\approx 0{,}5$ és $\\operatorname{tg} 41^\\circ \\approx 0{,}9$, ezért $h \\approx \\frac{60}{1/0{,}5 - 1/0{,}9} = 67{,}5\\text{ m}$.`,
    why: `Az egy tizedesjegyre kerekített köztes értékek különbsége a nevezőben felnagyítja a hibát (a pontos érték $66{,}67\\text{ m}$, több mint $0{,}8\\text{ m}$ eltérés!).`,
    right: `Tartsd meg a pontos szimbolikus képletet a legutolsó lépésig, és egyben számolj a számológép memóriájával (vagy legalább 4 értékes jegyre kerekíts közben)!`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Térbeli hajlásszög rossz háromszögben (oldalél vs. oldallap)',
    wrong: `Szabályos négyoldalú gúlában az oldalél hajlásszöge az alaplaphoz $\\operatorname{tg}\\alpha = \\frac{m}{a/2}$.`,
    why: `Az $\\frac{a}{2}$ távolság az alap középpontja és az oldal **felezőpontja** között van — ez az **oldallap** hajlásszögéhez ($\\beta$) tartozik! Az oldalél az alap **csúcsába** fut, amelynek távolsága a középponttól a félátló ($\\frac{a\\sqrt{2}}{2}$).`,
    right: `Oldalél hajlásszöge: $\\operatorname{tg}\\alpha = \\frac{m}{a\\sqrt{2}/2}$; oldallap hajlásszöge: $\\operatorname{tg}\\beta = \\frac{m}{a/2}$.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat (2 KOZEP + 2 EMELT) ─
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Hegyesszög szögfüggvényei és létra dőlésszöge',
    points: 4,
    problem: `a) Egy derékszögű háromszög befogói $a = 5\\text{ cm}$ és $b = 12\\text{ cm}$. Add meg a kisebbik hegyesszög koszinuszának pontos értékét!
b) Egy $4{,}2\\text{ m}$ hosszú létra $70^\\circ$-os szöget zár be a vízszintes talajjal. Milyen magasra ér fel a függőleges falon? Válaszodat centiméterre kerekítve add meg!`,
    steps: [
      {
        text: `**a)** Az átfogó Pitagorasz-tétellel: $c = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ cm}$. A kisebbik hegyesszög a rövidebb ($5\\text{ cm}$-es) befogóval szemben van, így a szomszédos befogója $12\\text{ cm}$:
$$
\\cos\\alpha = \\frac{12}{13}.
$$`,
      },
      {
        text: `**b)** A falon elért $h$ magasság a $70^\\circ$-os szöggel szemközti befogó:
$$
h = 4{,}2 \\cdot \\sin 70^\\circ \\approx 4{,}2 \\cdot 0{,}9397 \\approx 3{,}947\\text{ m} \\approx 395\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $\\cos\\alpha = \\frac{12}{13}$. b) A létra $395\\text{ cm}$ (kb. $3{,}95\\text{ m}$) magasra ér fel.`,
    scoring: [
      'a) Az átfogó ($13\\text{ cm}$) kiszámítása: **1 pont**; a kisebbik szög koszinuszának ($\\frac{12}{13}$) megadása: **1 pont**.',
      'b) A helyes összefüggés ($h = 4{,}2 \\cdot \\sin 70^\\circ$) felírása: **1 pont**; a kerekített eredmény ($395\\text{ cm}$ vagy $3{,}95\\text{ m}$): **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Húrtrapéz alaprajzú telek és nyeregtető',
    points: 12,
    problem: `Egy épület keresztmetszetének tetőrésze egyenlő szárú háromszög, amelynek alapja (a ház szélessége) $10\\text{ m}$, a tető hajlásszöge a vízszinteshez képest $35^\\circ$.
a) Számítsd ki a tető gerincmagasságát ($m$) és egy szarufa hosszát ($s$, a túlnyúlástól eltekintve) két tizedesjegyre kerekítve!
b) A tető alatti padlástérben $2{,}2\\text{ m}$ magasságban vízszintes mennyezetet alakítanak ki, így a lakható keresztmetszet egy húrtrapéz lesz. Mekkora ennek a húrtrapéznak a felső alapja ($c$) és a területe?
c) A tető egyik oldalára napelemeket szerelnek. Ha a tető $14\\text{ m}$ hosszú, mekkora a két tetősík együttes felülete?`,
    steps: [
      {
        text: `**a)** A gerincmagasság felezi a $10\\text{ m}$-es alapot ($5\\text{ m}$). A keletkező derékszögű háromszögben:
$$
m = 5 \\cdot \\operatorname{tg} 35^\\circ \\approx 5 \\cdot 0{,}7002 \\approx 3{,}50\\text{ m},
$$
$$
s = \\frac{5}{\\cos 35^\\circ} \\approx \\frac{5}{0{,}8192} \\approx 6{,}10\\text{ m}.
$$`,
      },
      {
        text: `**b)** A húrtrapéz két oldalán levágott derékszögű háromszögek magassága $2{,}2\\text{ m}$, alapon fekvő szöge $35^\\circ$. A vízszintes befogójuk:
$$
x = \\frac{2{,}2}{\\operatorname{tg} 35^\\circ} \\approx 3{,}142\\text{ m}.
$$
A felső alap hossza:
$$
c = 10 - 2x \\approx 10 - 6{,}284 = 3{,}72\\text{ m}.
$$
A húrtrapéz területe:
$$
T = \\frac{10 + 3{,}716}{2} \\cdot 2{,}2 \\approx 15{,}09\\text{ m}^2.
$$`,
      },
      {
        text: `**c)** Egy tetősík téglalap, méretei $s \\approx 6{,}104\\text{ m}$ és $14\\text{ m}$. A két tetősík együttes felülete:
$$
A = 2 \\cdot 6{,}104 \\cdot 14 \\approx 170{,}9\\text{ m}^2.
$$`,
      },
    ],
    answer: `a) $m \\approx 3{,}50\\text{ m}$, $s \\approx 6{,}10\\text{ m}$. b) $c \\approx 3{,}72\\text{ m}$, $T \\approx 15{,}09\\text{ m}^2$. c) $A \\approx 170{,}9\\text{ m}^2$.`,
    scoring: [
      'a) A gerincmagasság ($m \\approx 3{,}50\\text{ m}$): **2 pont**; a szarufa hossza ($s \\approx 6{,}10\\text{ m}$): **2 pont**.',
      'b) $x \\approx 3{,}14\\text{ m}$ kiszámítása: **2 pont**; $c \\approx 3{,}72\\text{ m}$: **2 pont**; a trapéz területe ($\\approx 15{,}09\\text{ m}^2$): **2 pont**.',
      'c) A két tetősík együttes felülete ($2 \\cdot s \\cdot 14 \\approx 170{,}9\\text{ m}^2$): **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kilátótorony magasságának közvetett mérése',
    points: 14,
    problem: `Egy sík terepen álló kilátótorony csúcsát egy egyenes ösvény $A$ pontjából $28^\\circ$-os emelkedési szögben látjuk. Ha az ösvényen a torony irányába $40\\text{ m}$-t sétálunk a $B$ pontig, a torony csúcsa már $43^\\circ$-os emelkedési szögben látszik (a mérőműszer $1{,}5\\text{ m}$ magasan van a talajtól).
a) Számítsd ki a kilátótorony teljes magasságát a talajtól mérve!
b) Milyen messze van az $A$ pont a torony talppontjától?
c) Ha a torony tetején egy $6\\text{ m}$ magas antenna is áll, mekkora szögben (látószögben) látszik maga az antenna a $B$ pontban lévő mérőműszerből?`,
    steps: [
      {
        text: `**a)** Jelöljük a műszer magassága fölötti részt $h_1$-gyel, a $B$ pont távolságát a toronytól $x$-szel!
$$
x = \\frac{h_1}{\\operatorname{tg} 43^\\circ}, \\qquad 40 + x = \\frac{h_1}{\\operatorname{tg} 28^\\circ}.
$$
Innen:
$$
h_1 = \\frac{40}{\\dfrac{1}{\\operatorname{tg} 28^\\circ} - \\dfrac{1}{\\operatorname{tg} 43^\\circ}} \\approx \\frac{40}{1{,}8807 - 1{,}0724} = \\frac{40}{0{,}8083} \\approx 49{,}49\\text{ m}.
$$
A torony teljes magassága: $h = h_1 + 1{,}5 \\approx 50{,}99\\text{ m} \\approx 51{,}0\\text{ m}$.`,
      },
      {
        text: `**b)** A $B$ pont távolsága $x = \\frac{49{,}49}{\\operatorname{tg} 43^\\circ} \\approx 53{,}07\\text{ m}$, így az $A$ pont távolsága:
$$
AT = 40 + x \\approx 93{,}07\\text{ m}.
$$`,
      },
      {
        text: `**c)** Az antenna csúcsa a műszer szintje fölött $h_1 + 6 \\approx 55{,}49\\text{ m}$ magasan van. Az antenna csúcsának emelkedési szöge $B$-ből ($\\gamma$):
$$
\\operatorname{tg}\\gamma = \\frac{55{,}49}{53{,}07} \\approx 1{,}0456 \\quad \\Longrightarrow \\quad \\gamma \\approx 46{,}28^\\circ.
$$
Az antenna látószöge a két emelkedési szög különbsége:
$$
\\Delta = \\gamma - 43^\\circ \\approx 3{,}28^\\circ \\approx 3^\\circ 17'.
$$`,
      },
    ],
    answer: `a) $h \\approx 51{,}0\\text{ m}$. b) $AT \\approx 93{,}1\\text{ m}$. c) Az antenna látószöge kb. $3{,}3^\\circ$ ($3^\\circ 17'$).`,
    scoring: [
      'a) A két tangensegyenlet felírása: **3 pont**; $h_1 \\approx 49{,}49\\text{ m}$ kiszámítása: **3 pont**; szemmagasság hozzáadása ($51{,}0\\text{ m}$): **1 pont**.',
      'b) $x \\approx 53{,}07\\text{ m}$ és $AT \\approx 93{,}1\\text{ m}$: **3 pont**.',
      'c) Az antenna csúcsának emelkedési szöge ($\\gamma \\approx 46{,}28^\\circ$): **2 pont**; a látószög ($\\gamma - 43^\\circ \\approx 3{,}3^\\circ$): **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Szabályos négyoldalú gúla hajlásszögei és térfogata',
    points: 15,
    problem: `Egy szabályos négyoldalú gúla oldaléle $b = 15\\text{ cm}$, és az oldalél $54^\\circ$-os szöget zár be az alaplappal.
a) Számítsd ki a gúla magasságát ($m$) és alapélét ($a$)!
b) Határozd meg az oldallapok alaplappal bezárt hajlásszögét ($\\beta$)!
c) Számítsd ki a gúla felszínét és térfogatát!`,
    steps: [
      {
        text: `**a)** A $\\triangle SOA$ derékszögű háromszögben az átfogó $b = 15\\text{ cm}$, a szög $\\alpha = 54^\\circ$:
$$
m = 15 \\cdot \\sin 54^\\circ \\approx 12{,}135\\text{ cm}, \\qquad
OA = 15 \\cdot \\cos 54^\\circ \\approx 8{,}817\\text{ cm}.
$$
Mivel $OA$ a négyzet félátlója ($OA = \\frac{a\\sqrt{2}}{2}$), az alapél:
$$
a = OA \\cdot \\sqrt{2} \\approx 8{,}817 \\cdot \\sqrt{2} \\approx 12{,}469\\text{ cm} \\approx 12{,}47\\text{ cm}.
$$`,
      },
      {
        text: `**b)** A $\\triangle SOF$ derékszögű háromszögben $OF = \\frac{a}{2} \\approx 6{,}234\\text{ cm}$, így:
$$
\\operatorname{tg}\\beta = \\frac{m}{a/2} = \\frac{15\\sin 54^\\circ}{15\\cos 54^\\circ / \\sqrt{2}} = \\sqrt{2} \\cdot \\operatorname{tg} 54^\\circ \\approx 1{,}9464 \\quad \\Longrightarrow \\quad \\beta \\approx 62{,}81^\\circ.
$$`,
      },
      {
        text: `**c)** Az oldallap magassága:
$$
m_o = \\frac{m}{\\sin\\beta} \\approx \\frac{12{,}135}{\\sin 62{,}81^\\circ} \\approx 13{,}64\\text{ cm}.
$$
*(Ellenőrzés: $\\sqrt{m^2 + (a/2)^2} \\approx \\sqrt{147{,}26 + 38{,}87} = \\sqrt{186{,}13} \\approx 13{,}64\\text{ cm}$.)*
A felszín és a térfogat:
$$
A = a^2 + 2 a m_o \\approx 12{,}469^2 + 2 \\cdot 12{,}469 \\cdot 13{,}643 \\approx 155{,}48 + 340{,}23 \\approx 495{,}7\\text{ cm}^2,
$$
$$
V = \\frac{a^2 \\cdot m}{3} \\approx \\frac{155{,}48 \\cdot 12{,}135}{3} \\approx 628{,}9\\text{ cm}^3.
$$`,
      },
    ],
    answer: `a) $m \\approx 12{,}14\\text{ cm}$, $a \\approx 12{,}47\\text{ cm}$. b) $\\beta \\approx 62{,}8^\\circ$. c) $A \\approx 495{,}7\\text{ cm}^2$, $V \\approx 628{,}9\\text{ cm}^3$.`,
    scoring: [
      'a) $m \\approx 12{,}14\\text{ cm}$: **2 pont**; $OA \\approx 8{,}82\\text{ cm}$ és $a = OA\\sqrt{2} \\approx 12{,}47\\text{ cm}$: **3 pont**.',
      'b) A $\\triangle SOF$ azonosítása és $\\operatorname{tg}\\beta = \\frac{m}{a/2}$: **2 pont**; $\\beta \\approx 62{,}8^\\circ$: **2 pont**.',
      'c) $m_o \\approx 13{,}64\\text{ cm}$: **2 pont**; felszín ($\\approx 495{,}7\\text{ cm}^2$): **2 pont**; térfogat ($\\approx 628{,}9\\text{ cm}^3$): **2 pont**.',
    ],
  },
];
