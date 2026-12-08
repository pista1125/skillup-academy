import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ArrowDiagramFigure,
  CompoundDomainNumberLineFigure,
  DomainRangeGraphFigure,
  FunctionEqualityFigure,
  VerticalLineTestFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const fuggvenyFogalmaExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Melyik hozzárendelés függvény?',
    difficulty: 1,
    basedOn: 'Mi a függvény?',
    problem: `Döntsd el az alábbi három hozzárendelésről, hogy **függvény-e**!
a) Rendezett párok halmaza: $R_1 = \\{(-2; 5),\\; (0; 1),\\; (2; 5),\\; (3; 10)\\}$.
b) Rendezett párok halmaza: $R_2 = \\{(1; 3),\\; (2; 4),\\; (1; -3),\\; (5; 0)\\}$.
c) Minden $x \\in \\mathbb{R}$ valós számhoz hozzárendeljük a nála nem nagyobb legnagyobb egész számot (alsó egészrész, $\\lfloor x \\rfloor$).`,
    figure: <ArrowDiagramFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Megvizsgáljuk az első koordinátákat (bemeneteket): $-2$, $0$, $2$, $3$. Mindegyik különböző, így minden bemenethez pontosan egy kimenet tartozik. Az nem baj, hogy $-2$-höz és $2$-höz is $5$ tartozik! Tehát $R_1$ **függvény** ($D = \\{-2; 0; 2; 3\\}$, $R = \\{1; 5; 10\\}$).`,
      },
      {
        text: `**b)** Az $x = 1$ bemenet kétszer is szerepel, eltérő kimenetekkel: $(1; 3)$ és $(1; -3)$. Mivel egy bemenethez két különböző kimenet tartozik, $R_2$ **nem függvény**.`,
      },
      {
        text: `**c)** Minden valós számnak egyértelműen létezik a nála nem nagyobb legnagyobb egész száma (pl. $\\lfloor 3{,}7 \\rfloor = 3$, $\\lfloor -1{,}2 \\rfloor = -2$). Ezért ez **függvény** ($D = \\mathbb{R}$, $R = \\mathbb{Z}$).`,
      },
    ],
    answer: `a) Függvény; b) nem függvény; c) függvény.`,
  },
  {
    type: 'example',
    title: 'Helyettesítési érték és fordított kérdés',
    difficulty: 1,
    basedOn: 'Helyettesítési érték és hozzárendelési szabály',
    problem: `Adott az $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2 - 4x + 3$ függvény.
a) Számítsd ki az $f(-2)$ helyettesítési értéket!
b) Mely $x$ helyeken veszi fel a függvény a $8$-as értéket?`,
    steps: [
      {
        text: `**a)** Minden $x$ helyére $(-2)$-t írunk, zárójellel:
$$
f(-2) = (-2)^2 - 4 \\cdot (-2) + 3 = 4 + 8 + 3 = 15.
$$`,
      },
      {
        text: `**b)** Az $f(x) = 8$ egyenletet oldjuk meg:
$$
x^2 - 4x + 3 = 8 \\iff x^2 - 4x - 5 = 0 \\iff (x - 5)(x + 1) = 0.
$$
Innen $x_1 = 5$ és $x_2 = -1$. Mindkettő eleme $D_f = \\mathbb{R}$-nek (ellenőrzés: $f(5) = 25 - 20 + 3 = 8$, $f(-1) = 1 + 4 + 3 = 8$).`,
      },
    ],
    answer: `a) $f(-2) = 15$; b) $x_1 = -1$ és $x_2 = 5$.`,
  },
  {
    type: 'example',
    title: 'Szakaszosan megadott függvény értékei',
    difficulty: 1,
    basedOn: 'A függvény megadási módjai',
    levels: KOZEP,
    problem: `Legyen az $f\\colon \\mathbb{R} \\to \\mathbb{R}$ függvény képlete:
$$
f(x) = \\begin{cases} 3x + 2, & \\text{ha } x < 1, \\\\ x^2 - 4, & \\text{ha } x \\ge 1. \\end{cases}
$$
a) Számítsd ki $f(-1)$, $f(1)$ és $f(3)$ értékét!
b) Mely $x$ valós számokra teljesül, hogy $f(x) = 5$?`,
    steps: [
      {
        text: `**a)** Először mindig a feltételt nézzük meg:
- $x = -1 < 1 \\Rightarrow$ első ág: $f(-1) = 3 \\cdot (-1) + 2 = -1$.
- $x = 1 \\ge 1 \\Rightarrow$ második ág: $f(1) = 1^2 - 4 = -3$.
- $x = 3 \\ge 1 \\Rightarrow$ második ág: $f(3) = 3^2 - 4 = 5$.`,
      },
      {
        text: `**b)** Mindkét ágon külön oldjuk meg az egyenletet, és ellenőrizzük a tartományfeltételt!
- Első ág ($x < 1$): $3x + 2 = 5 \\iff x = 1$. Mivel $1 \\not< 1$, ez **nem** megoldás.
- Második ág ($x \\ge 1$): $x^2 - 4 = 5 \\iff x^2 = 9 \\iff x_1 = 3$ vagy $x_2 = -3$. Csak $x = 3$ teljesíti az $x \\ge 1$ feltételt.`,
      },
    ],
    answer: `a) $f(-1) = -1$, $f(1) = -3$, $f(3) = 5$; b) $x = 3$.`,
  },
  {
    type: 'example',
    title: 'Pont illeszkedése a grafikonra',
    difficulty: 1,
    basedOn: 'A függvény grafikonja és a függőleges egyenes próba',
    levels: KOZEP,
    problem: `Adott az $f(x) = \\dfrac{2x + 3}{x - 1}$ függvény a legbővebb értelmezési tartományán.
a) Rajta van-e a grafikonon az $A(2; 7)$ és a $B(1; 5)$ pont?
b) Melyik $a$ szám esetén illeszkedik a $C(a; 3)$ pont a grafikonra?`,
    figure: <VerticalLineTestFigure maxWidth={480} />,
    steps: [
      {
        text: `A függvény legbővebb értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\{1\\}$ (a nevező nem lehet nulla).`,
      },
      {
        text: `**a)** Az $A(2; 7)$ pontnál $2 \\in D_f$ és $f(2) = \\dfrac{2 \\cdot 2 + 3}{2 - 1} = 7$, tehát **$A$ rajta van**. A $B(1; 5)$ pontnál $x = 1 \\notin D_f$, ezért **$B$ nincs rajta** a grafikonon.`,
      },
      {
        text: `**b)** Feltétel: $a \\neq 1$ és $f(a) = 3$:
$$
\\frac{2a + 3}{a - 1} = 3 \\iff 2a + 3 = 3a - 3 \\iff a = 6.
$$
Mivel $6 \\neq 1$, ez jó megoldás (ellenőrzés: $f(6) = \\frac{15}{5} = 3$).`,
      },
    ],
    answer: `a) $A$ rajta van, $B$ nincs rajta; b) $a = 6$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Értelmezési tartomány és értékkészlet leolvasása',
    difficulty: 2,
    basedOn: 'Értelmezési tartomány és értékkészlet leolvasása grafikonról',
    problem: `Olvasd le az alábbi ábráról:
a) a függvény értelmezési tartományát ($D_f$) és értékkészletét ($R_f$);
b) az $f(-3)$, $f(0)$ és $f(2)$ helyettesítési értékeket;
c) miért nem létezik $f(4)$, és miért eleme mégis az $1$ az értékkészletnek?`,
    figure: <DomainRangeGraphFigure maxWidth={440} />,
    steps: [
      {
        text: `**a)** Az $x$-tengelyre vetítve a grafikon $-3$-tól (teli pont) $4$-ig (üres karika) tart: $D_f = [-3; 4)$. Az $y$-tengelyre vetítve a legkisebb felvett érték $-2$, a legnagyobb $3$ (mindkettőt felveszi a görbe): $R_f = [-2; 3]$.`,
      },
      {
        text: `**b)** A kiemelt pontokról közvetlenül leolvasható: $f(-3) = 1$, $f(0) = -2$, $f(2) = 3$.`,
      },
      {
        text: `**c)** Az $x = 4$ helyen üres karika van, ezért $4 \\notin D_f$, tehát $f(4)$ nem értelmezett. Az $y = 1$ értéket viszont más helyeken — például $x = -3$-nál — felveszi a függvény, így $1 \\in R_f$.`,
      },
    ],
    answer: `a) $D_f = [-3; 4)$, $R_f = [-2; 3]$; b) $f(-3) = 1$, $f(0) = -2$, $f(2) = 3$; c) $4 \\notin D_f$, de $f(-3) = 1 \\in R_f$.`,
  },
  {
    type: 'example',
    title: 'Legbővebb értelmezési tartomány alapfeladatok',
    difficulty: 2,
    basedOn: 'A legbővebb értelmezési tartomány',
    problem: `Határozd meg az alábbi függvények legbővebb értelmezési tartományát a valós számok halmazán!
a) $f(x) = \\dfrac{x + 1}{x^2 - 9}$
b) $g(x) = \\sqrt{6 - 2x}$
c) $h(x) = \\dfrac{1}{\\sqrt{3x + 6}} + \\lg(5 - x)$`,
    steps: [
      {
        text: `**a)** A tört nevezője nem lehet nulla: $x^2 - 9 \\neq 0 \\iff x^2 \\neq 9 \\iff x \\neq 3$ és $x \\neq -3$. Így $D_f = \\mathbb{R} \\setminus \\{-3; 3\\}$.`,
      },
      {
        text: `**b)** Páros gyök alatt nemnegatív szám állhat: $6 - 2x \\ge 0 \\iff 6 \\ge 2x \\iff x \\le 3$. Így $D_g = (-\\infty; 3]$.`,
      },
      {
        text: `**c)** Két kikötésnek kell egyszerre teljesülnie:
1. Nevezőben lévő négyzetgyök $\\Rightarrow 3x + 6 > 0 \\iff x > -2$.
2. Logaritmus argumentuma $\\Rightarrow 5 - x > 0 \\iff x < 5$.
A két intervallum metszete: $D_h = (-2; 5)$.`,
      },
    ],
    answer: `a) $\\mathbb{R} \\setminus \\{-3; 3\\}$; b) $(-\\infty; 3]$; c) $(-2; 5)$.`,
  },
  {
    type: 'example',
    title: 'Szűkített másodfokú függvény értékkészlete',
    difficulty: 2,
    basedOn: 'Értelmezési tartomány, képhalmaz, értékkészlet',
    problem: `Határozd meg az $f\\colon [-1; 4] \\to \\mathbb{R}$, $f(x) = x^2 - 2x - 3$ függvény értékkészletét!`,
    steps: [
      {
        text: `Alakítsuk teljes négyzetté a hozzárendelési szabályt:
$$
f(x) = (x - 1)^2 - 4.
$$
A parabola felfelé nyílik, csúcspontja az $x = 1$ helyen van, értéke $f(1) = -4$.`,
      },
      {
        text: `Ellenőrizzük, beleesik-e a csúcspont az értelmezési tartományba: $1 \\in [-1; 4]$, tehát a függvény felveszi a $-4$ minimumot!`,
      },
      {
        text: `A legnagyobb értéket a csúcsponttól távolabbi végpontban veszi fel. Számoljuk ki mindkét végpontot:
- $f(-1) = (-1 - 1)^2 - 4 = 4 - 4 = 0$,
- $f(4) = (4 - 1)^2 - 4 = 9 - 4 = 5$.
Mivel a függvény folytonos a $[-1; 4]$ intervallumon, minden $-4$ és $5$ közötti értéket felvesz.`,
      },
    ],
    answer: `$R_f = [-4; 5]$.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Gyök és nevezőben álló logaritmus metszete',
    difficulty: 2,
    basedOn: 'Összetett képletek értelmezési tartománya',
    levels: EMELT,
    problem: `Határozd meg az $f(x) = \\dfrac{\\sqrt{x + 2}}{\\ln(5 - x)}$ függvény legbővebb értelmezési tartományát!`,
    figure: <CompoundDomainNumberLineFigure maxWidth={480} />,
    steps: [
      {
        text: `Írjuk fel az összes kikötést:
1. A számlálóban lévő négyzetgyök miatt: $x + 2 \\ge 0 \\iff x \\ge -2$.
2. A természetes logaritmus argumentuma miatt: $5 - x > 0 \\iff x < 5$.
3. A tört nevezője nem lehet nulla: $\\ln(5 - x) \\neq 0 \\iff 5 - x \\neq e^0 = 1 \\iff x \\neq 4$.`,
      },
      {
        text: `A három feltétel közös része (metszete) a számegyenesről leolvasható: $-2$-től $5$-ig minden szám, kivéve $4$-et és magát az $5$-öt.`,
      },
    ],
    answer: `$D_f = [-2; 4) \\cup (4; 5) = [-2; 5) \\setminus \\{4\\}$.`,
  },
  {
    type: 'example',
    title: 'Változó alapú logaritmus és tangens kikötése',
    difficulty: 3,
    basedOn: 'Trigonometrikus és összetett logaritmikus kikötések',
    levels: EMELT,
    problem: `Határozd meg az alábbi két függvény legbővebb értelmezési tartományát!
a) $f(x) = \\log_{x - 1}(7 - x)$
b) $g(x) = \\operatorname{tg}\\left(2x - \\dfrac{\\pi}{6}\\right)$`,
    steps: [
      {
        text: `**a)** A logaritmus alapjára két, az argumentumára egy kikötés vonatkozik:
- $x - 1 > 0 \\iff x > 1$,
- $x - 1 \\neq 1 \\iff x \\neq 2$,
- $7 - x > 0 \\iff x < 7$.
A három feltétel metszete: $D_f = (1; 2) \\cup (2; 7)$.`,
      },
      {
        text: `**b)** A tangens pontosan akkor értelmezett, ha az argumentuma nem egyenlő $\\dfrac{\\pi}{2} + k\\pi$-vel ($k \\in \\mathbb{Z}$):
$$
2x - \\frac{\\pi}{6} \\neq \\frac{\\pi}{2} + k\\pi \\iff 2x \\neq \\frac{2\\pi}{3} + k\\pi \\iff x \\neq \\frac{\\pi}{3} + k \\cdot \\frac{\\pi}{2} \\quad (k \\in \\mathbb{Z}).
$$`,
      },
    ],
    answer: `a) $D_f = (1; 2) \\cup (2; 7)$; b) $D_g = \\left\\{\\, x \\in \\mathbb{R} \\;\\middle|\\; x \\neq \\dfrac{\\pi}{3} + k \\cdot \\dfrac{\\pi}{2},\\; k \\in \\mathbb{Z} \\,\\right\\}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlő-e a két függvény?',
    difficulty: 2,
    basedOn: 'Két függvény egyenlősége és a szűkítés',
    levels: EMELT,
    problem: `Döntsd el, hogy az alábbi függvénypárok egyenlők-e a természetes (legbővebb) értelmezési tartományukon!
a) $f(x) = \\dfrac{x^2 - 1}{x - 1}$ és $g(x) = x + 1$
b) $h(x) = \\sqrt{x^2}$ és $k(x) = x$`,
    figure: <FunctionEqualityFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Bár $x \\neq 1$ esetén $\\dfrac{x^2 - 1}{x - 1} = \\dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$, az értelmezési tartományok eltérnek: $D_f = \\mathbb{R} \\setminus \\{1\\}$, míg $D_g = \\mathbb{R}$. Mivel $D_f \\neq D_g$, ezért **$f \\neq g$**.`,
      },
      {
        text: `**b)** Itt $D_h = D_k = \\mathbb{R}$, de $\\sqrt{x^2} = |x|$. Negatív számokra eltér a két érték, például $h(-2) = \\sqrt{4} = 2 \\neq -2 = k(-2)$. Tehát **$h \\neq k$** (csak a $[0; +\\infty)$ halmazra szűkítve lennének egyenlők).`,
      },
    ],
    answer: `a) Nem egyenlők ($D_f \\neq D_g$); b) nem egyenlők ($h(-2) \\neq k(-2)$).`,
  },
  {
    type: 'example',
    title: 'Értékkészlet algebrai módszerrel',
    difficulty: 3,
    basedOn: 'Az értékkészlet meghatározása algebrai módszerrel',
    levels: EMELT,
    problem: `Határozd meg algebrai módszerrel az alábbi függvények értékkészletét a legbővebb értelmezési tartományukon!
a) $f(x) = 5 - 3\\sin(2x)$
b) $g(x) = \\dfrac{2x + 1}{x - 3}$`,
    steps: [
      {
        text: `**a)** A szinuszfüggvény értékkészlete $[-1; 1]$, így minden $x \\in \\mathbb{R}$-re $-1 \\le \\sin(2x) \\le 1$. Szorozzunk $(-3)$-mal (az egyenlőtlenség megfordul!):
$$
3 \\ge -3\\sin(2x) \\ge -3 \\iff -3 \\le -3\\sin(2x) \\le 3.
$$
Adjunk hozzá $5$-öt: $2 \\le 5 - 3\\sin(2x) \\le 8$. Mivel $\\sin(2x)$ minden $[-1; 1]$-beli értéket felvesz, $R_f = [2; 8]$.`,
      },
      {
        text: `**b)** $D_g = \\mathbb{R} \\setminus \\{3\\}$. Keressük meg, mely $y$ számokra van megoldása az $y = \\dfrac{2x + 1}{x - 3}$ egyenletnek $D_g$-ben:
$$
y(x - 3) = 2x + 1 \\iff xy - 3y = 2x + 1 \\iff x(y - 2) = 3y + 1.
$$
Ha $y = 2$, akkor $0 = 7$ (ellentmondás, tehát $2 \\notin R_g$). Ha $y \\neq 2$, akkor $x = \\dfrac{3y + 1}{y - 2}$.`,
      },
      {
        text: `Ellenőrizzük, kieshet-e a kapott $x$ a $D_g$-ből (azaz lehet-e $x = 3$):
$$
\\frac{3y + 1}{y - 2} = 3 \\iff 3y + 1 = 3y - 6 \\iff 1 = -6 \\text{ (lehetetlen).}
$$
Tehát minden $y \\neq 2$ értékhez létezik megfelelő $x \\in D_g$, így $R_g = \\mathbb{R} \\setminus \\{2\\}$.`,
      },
    ],
    answer: `a) $R_f = [2; 8]$; b) $R_g = \\mathbb{R} \\setminus \\{2\\}$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Két x-hez azonos y tilosnak vélése',
    wrong: `„Az $f(x) = x^2$ nem függvény, mert $f(-3) = 9$ és $f(3) = 9$, vagyis két számhoz ugyanaz az érték tartozik.”`,
    why: `A függvény egyértelműsége csak azt tiltja, hogy **egy $x$-hez két különböző $y$** tartozzon. Az teljesen megengedett, hogy több bemenet ugyanarra a kimenetre mutasson.`,
    right: `Az $f(x) = x^2$ **függvény**, mert minden $x$ valós számnak pontosan egy négyzete van. (A két különböző $x \\to$ azonos $y$ csak azt jelenti, hogy a függvény nem kölcsönösen egyértelmű.)`,
  },
  {
    type: 'mistake',
    title: 'Az értelmezési tartomány és az értékkészlet felcserélése',
    wrong: `„A grafikon $y$-tengelyén $[-2; 3]$ látszik, tehát $D_f = [-2; 3]$, az $x$-tengelyen pedig $[-3; 4)$, tehát $R_f = [-3; 4)$.”`,
    why: `A két tengelyt felcserélték! A bemenetek ($x$) mindig a vízszintes tengelyen, a függvényértékek ($y = f(x)$) pedig a függőleges tengelyen találhatók.`,
    right: `Mindig **$D_f$ az $x$-tengelyről** (balról jobbra), **$R_f$ az $y$-tengelyről** (lentről felfelé) olvasandó le: $D_f = [-3; 4)$ és $R_f = [-2; 3]$.`,
  },
  {
    type: 'mistake',
    title: 'Négyzetgyök kikötésnél a nulla kizárása vagy megengedése rossz helyen',
    wrong: `„Az $f(x) = \\sqrt{x - 2}$ kikötése $x - 2 > 0$, a $g(x) = \\dfrac{1}{\\sqrt{x - 2}}$ kikötése pedig $x - 2 \\ge 0$.”`,
    why: `Pont fordítva! A $\\sqrt{0} = 0$ létezik, tehát önálló négyzetgyöknél a $0$ megengedett ($\\ge 0$). Ha viszont a négyzetgyök **nevezőben** van, a nevező nem lehet $0$, ezért szigorú $> 0$ kell.`,
    right: `$\\sqrt{x - 2}$ esetén $x - 2 \\ge 0 \\Rightarrow D_f = [2; +\\infty)$. Nevezőben, $\\dfrac{1}{\\sqrt{x - 2}}$ esetén $x - 2 > 0 \\Rightarrow D_g = (2; +\\infty)$.`,
  },
  {
    type: 'mistake',
    title: 'Egyszerűsítés előtti kikötés elhagyása',
    wrong: `„$\\dfrac{x^2 - 1}{x - 1} = \\dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$, tehát a két függvény egyenlő, és $D_f = \\mathbb{R}$.”`,
    why: `Az $(x - 1)$-gyel való egyszerűsítés csak $x \\neq 1$ mellett érvényes! Az eredeti képletben $x = 1$ esetén $0$-val osztanánk.`,
    right: `A kikötést **mindig az eredeti képletből** írjuk fel: $x \\neq 1$, tehát $D_f = \\mathbb{R} \\setminus \\{1\\}$, és $f \\neq g$.`,
  },
  {
    type: 'mistake',
    title: 'Logaritmus argumentumánál a nulla megengedése',
    wrong: `„Az $f(x) = \\lg(4 - x)$ kikötése $4 - x \\ge 0$, így $D_f = (-\\infty; 4]$.”`,
    why: `A $0$-nak **nincs logaritmusa** ($10^y = 0$-nak nincs megoldása), ezért a logaritmus argumentuma nem lehet nulla sem.`,
    right: `Logaritmusnál mindig **szigorú** egyenlőtlenség kell: $4 - x > 0 \\iff x < 4$, tehát $D_f = (-\\infty; 4)$.`,
  },

  // ── Érettségi feladatok ────────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Középszint I. rész – Értelmezési tartomány és helyettesítési érték',
    levels: KOZEP,
    points: 4,
    problem: `Adott az $f(x) = \\sqrt{3x - 12} + \\dfrac{1}{x - 6}$ valós függvény.
a) Add meg a függvény legbővebb értelmezési tartományát!
b) Számítsd ki $f(7)$ értékét!
c) Döntsd el, hogy rajta van-e a $P\\left(4; -\\dfrac{1}{2}\\right)$ pont az $f$ függvény grafikonján!`,
    steps: [
      {
        text: `**a)** Két kikötés van:
- a négyzetgyök miatt $3x - 12 \\ge 0 \\iff x \\ge 4$,
- a tört nevezője miatt $x - 6 \\neq 0 \\iff x \\neq 6$.
Így $D_f = [4; 6) \\cup (6; +\\infty)$ (vagy $[4; +\\infty) \\setminus \\{6\\}$).`,
      },
      {
        text: `**b)** $7 \\in D_f$, behelyettesítve:
$$
f(7) = \\sqrt{3 \\cdot 7 - 12} + \\frac{1}{7 - 6} = \\sqrt{9} + \\frac{1}{1} = 3 + 1 = 4.
$$`,
      },
      {
        text: `**c)** $4 \\in D_f$, és $f(4) = \\sqrt{3 \\cdot 4 - 12} + \\dfrac{1}{4 - 6} = 0 + \\dfrac{1}{-2} = -\\dfrac{1}{2}$. Mivel $f(4) = -\\dfrac{1}{2}$, a $P$ pont **rajta van** a grafikonon.`,
      },
    ],
    answer: `a) $D_f = [4; 6) \\cup (6; +\\infty)$; b) $f(7) = 4$; c) Igen, rajta van.`,
    scoring: [
      'A $3x - 12 \\ge 0$ és $x - 6 \\neq 0$ kikötések felírása és megoldása: 1 pont.',
      'A helyes értelmezési tartomány megadása ($[4; 6) \\cup (6; +\\infty)$): 1 pont.',
      '$f(7) = 4$ kiszámítása: 1 pont.',
      '$f(4) = -\\frac{1}{2}$ kiszámítása és helyes válasz (igen): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Középszint II. rész – Esővízgyűjtő medence leeresztése',
    levels: KOZEP,
    points: 12,
    problem: `Egy kerti medencében $1200$ liter víz van. A leeresztőszelep megnyitásakor a víz állandó, percenként $40$ literes sebességgel folyik ki. Jelölje $V(t)$ a medencében maradó víz térfogatát (literben) a megnyitástól számított $t$ perc elteltével!
a) Írd fel a $V(t)$ hozzárendelési szabályt, és add meg a szövegnek megfelelő értelmezési tartományt és értékkészletet!
b) Mennyi víz marad a medencében $12$ perc elteltével?
c) Hány perc múlva lesz pontosan $300$ liter víz a medencében?
d) Egy másik alkalommal a szelep megnyitása után $10$ perccel elzárják a szelepet $5$ percre, majd ezután nagyobb átfolyással, percenként $50$ literrel engedik tovább a vizet a teljes kiürülésig. Hány perc múlva ürül ki így összesen a medence, és mennyi víz van benne a $20.$ percben?`,
    steps: [
      {
        text: `**a)** Kezdetben $1200$ liter víz van, $t$ perc alatt $40t$ liter folyik ki, így:
$$
V(t) = 1200 - 40t.
$$
A víz mennyisége nem lehet negatív: $1200 - 40t = 0 \\iff t = 30$ perc. Tehát $D_V = [0; 30]$ és $R_V = [0; 1200]$.`,
      },
      {
        text: `**b)** $V(12) = 1200 - 40 \\cdot 12 = 1200 - 480 = 720$ liter.`,
      },
      {
        text: `**c)** $1200 - 40t = 300 \\iff 40t = 900 \\iff t = 22{,}5$ perc (22 perc 30 másodperc).`,
      },
      {
        text: `**d)** Az első $10$ perc után maradó víz: $V(10) = 1200 - 40 \\cdot 10 = 800$ liter. A $10.$ és $15.$ perc között ez változatlan ($800$ liter). A $15.$ perctől percenként $50$ liter folyik ki, így a maradék víz $\\dfrac{800}{50} = 16$ perc alatt ürül ki: összesen $15 + 16 = 31$ perc telik el. A $20.$ percben az újraindítás óta $20 - 15 = 5$ perc telt el, tehát $800 - 5 \\cdot 50 = 550$ liter víz van a medencében.`,
      },
    ],
    answer: `a) $V(t) = 1200 - 40t$, $D_V = [0; 30]$, $R_V = [0; 1200]$; b) $720$ liter; c) $22{,}5$ perc; d) $31$ perc alatt ürül ki, a $20.$ percben $550$ liter víz van benne.`,
    scoring: [
      'a) A $V(t) = 1200 - 40t$ képlet felírása: 2 pont.',
      'a) A kiürülési idő ($30$ perc) és $D_V = [0; 30]$ megadása: 2 pont.',
      'a) Az értékkészlet ($R_V = [0; 1200]$) megadása: 1 pont.',
      'b) $V(12) = 720$ liter kiszámítása: 2 pont.',
      'c) Az $1200 - 40t = 300$ egyenlet felírása és megoldása ($t = 22{,}5$ perc): 2 pont.',
      'd) A $10.$ percben maradó víz ($800$ liter) kiszámítása: 1 pont.',
      'd) A teljes kiürülési idő ($15 + 16 = 31$ perc) kiszámítása: 1 pont.',
      'd) A $20.$ percben maradó víz ($550$ liter) kiszámítása: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szint – Összetett képlet értelmezési tartománya és zérushelye',
    levels: EMELT,
    points: 14,
    problem: `Adott az $f(x) = \\dfrac{\\sqrt{8 - 2x}}{\\log_2(x + 3) - 1}$ valós függvény.
a) Határozd meg az $f$ függvény legbővebb értelmezési tartományát!
b) Számítsd ki $f(1)$ és $f(4)$ pontos értékét!
c) Oldd meg az $f(x) = 0$ egyenletet a függvény értelmezési tartományán!`,
    steps: [
      {
        text: `**a)** Három kikötésnek kell egyszerre teljesülnie:
1. Négyzetgyök a számlálóban: $8 - 2x \\ge 0 \\iff x \\le 4$.
2. Logaritmus argumentuma: $x + 3 > 0 \\iff x > -3$.
3. A nevező nem lehet nulla: $\\log_2(x + 3) - 1 \\neq 0 \\iff \\log_2(x + 3) \\neq 1 \\iff x + 3 \\neq 2^1 = 2 \\iff x \\neq -1$.
A három feltétel metszete: $D_f = (-3; -1) \\cup (-1; 4]$.`,
      },
      {
        text: `**b)** Mindkét hely eleme $D_f$-nek:
- $f(1) = \\dfrac{\\sqrt{8 - 2 \\cdot 1}}{\\log_2(1 + 3) - 1} = \\dfrac{\\sqrt{6}}{\\log_2 4 - 1} = \\dfrac{\\sqrt{6}}{2 - 1} = \\sqrt{6}$.
- $f(4) = \\dfrac{\\sqrt{8 - 8}}{\\log_2 7 - 1} = \\dfrac{0}{\\log_2 7 - 1} = 0$ (mivel $\\log_2 7 > 1$, a nevező nem nulla).`,
      },
      {
        text: `**c)** Egy tört pontosan akkor egyenlő nullával, ha a számlálója $0$, és a nevezője értelmezett és nem nulla (vagyis $x \\in D_f$):
$$
\\sqrt{8 - 2x} = 0 \\iff 8 - 2x = 0 \\iff x = 4.
$$
Mivel $4 \\in D_f$, az egyenlet egyetlen megoldása $x = 4$.`,
      },
    ],
    answer: `a) $D_f = (-3; -1) \\cup (-1; 4]$; b) $f(1) = \\sqrt{6}$, $f(4) = 0$; c) $x = 4$.`,
    scoring: [
      'a) $8 - 2x \\ge 0 \\iff x \\le 4$: 2 pont.',
      'a) $x + 3 > 0 \\iff x > -3$: 1 pont.',
      'a) $\\log_2(x + 3) \\neq 1 \\iff x \\neq -1$: 3 pont.',
      'a) A metszet pontos megadása: $(-3; -1) \\cup (-1; 4]$: 2 pont.',
      'b) $f(1) = \\sqrt{6}$ kiszámítása: 2 pont.',
      'b) $f(4) = 0$ kiszámítása: 1 pont.',
      'c) A számláló nullává tétele ($x = 4$) és $4 \\in D_f$ ellenőrzése: 3 pont.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szint – Paraméteres tartomány, értékkészlet és függvények egyenlősége',
    levels: EMELT,
    points: 16,
    problem: `a) Mely $p \\in \\mathbb{R}$ valós paraméterek esetén értelmezett a $g(x) = \\dfrac{1}{\\sqrt{x^2 + 2px + p + 6}}$ függvény minden valós számra?
b) Határozd meg algebrai úton a $h(x) = \\dfrac{4x - 5}{2x + 1}$ függvény értelmezési tartományát és értékkészletét!
c) Döntsd el indoklással, hogy egyenlő-e az $u(x) = \\log_3(x^2)$ és a $v(x) = 2\\log_3 x$ függvény a legbővebb értelmezési tartományukon!`,
    steps: [
      {
        text: `**a)** Mivel a négyzetgyök a nevezőben áll, pontosan akkor értelmezett $g$ minden $x \\in \\mathbb{R}$-re, ha $x^2 + 2px + p + 6 > 0$ minden valós $x$-re. A másodfokú kifejezés főegyütthatója $1 > 0$, így ez pontosan akkor teljesül, ha a diszkrimináns negatív:
$$
D = (2p)^2 - 4 \\cdot 1 \\cdot (p + 6) < 0 \\iff 4p^2 - 4p - 24 < 0 \\iff p^2 - p - 6 < 0.
$$
Szorzattá alakítva: $(p - 3)(p + 2) < 0 \\iff -2 < p < 3$, tehát $p \\in (-2; 3)$.`,
      },
      {
        text: `**b)** A nevező miatt $2x + 1 \\neq 0 \\iff x \\neq -\\dfrac{1}{2}$, tehát $D_h = \\mathbb{R} \\setminus \\left\\{-\\dfrac{1}{2}\\right\\}$.
Az értékkészlethez fejezzük ki $x$-et az $y = \\dfrac{4x - 5}{2x + 1}$ egyenletből:
$$
y(2x + 1) = 4x - 5 \\iff 2xy + y = 4x - 5 \\iff x(2y - 4) = -y - 5.
$$
Ha $y = 2$, akkor $0 = -7$ (nincs megoldás). Ha $y \\neq 2$, akkor $x = \\dfrac{-y - 5}{2y - 4}$.`,
      },
      {
        text: `Ellenőrizzük, lehet-e $x = -\\dfrac{1}{2}$:
$$
\\frac{-y - 5}{2y - 4} = -\\frac{1}{2} \\iff -2y - 10 = -2y + 4 \\iff -10 = 4 \\text{ (lehetetlen).}
$$
Így minden $y \\neq 2$ értékhez létezik $x \\in D_h$, vagyis $R_h = \\mathbb{R} \\setminus \\{2\\}$.`,
      },
      {
        text: `**c)** Határozzuk meg mindkét függvény legbővebb értelmezési tartományát:
- $u(x) = \\log_3(x^2)$: $x^2 > 0 \\iff x \\neq 0$, tehát $D_u = \\mathbb{R} \\setminus \\{0\\}$.
- $v(x) = 2\\log_3 x$: $x > 0$, tehát $D_v = (0; +\\infty)$.
Mivel $D_u \\neq D_v$, a két függvény **nem egyenlő**.`,
      },
    ],
    answer: `a) $p \\in (-2; 3)$; b) $D_h = \\mathbb{R} \\setminus \\left\\{-\\dfrac{1}{2}\\right\\}$, $R_h = \\mathbb{R} \\setminus \\{2\\}$; c) Nem egyenlők ($D_u \\neq D_v$).`,
    scoring: [
      'a) A szigorú $x^2 + 2px + p + 6 > 0$ feltétel megfogalmazása: 2 pont.',
      'a) A diszkrimináns ($D < 0$) felírása és $p^2 - p - 6 < 0$-ra hozása: 3 pont.',
      'a) A másodfokú egyenlőtlenség megoldása: $p \\in (-2; 3)$: 2 pont.',
      'b) $D_h = \\mathbb{R} \\setminus \\{-\\frac{1}{2}\\}$ megadása: 1 pont.',
      'b) Az egyenlet $x$-re való rendezése: $x(2y - 4) = -y - 5$: 2 pont.',
      'b) Az $y = 2$ eset kizárása és $x$ kifejezése $y \\neq 2$-re: 2 pont.',
      'b) $x \\neq -\\frac{1}{2}$ ellenőrzése és $R_h = \\mathbb{R} \\setminus \\{2\\}$ kimondása: 2 pont.',
      'c) $D_u = \\mathbb{R} \\setminus \\{0\\}$ és $D_v = (0; +\\infty)$ meghatározása, helyes következtetés: 2 pont.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha bizonytalan vagy egy kikötésben vagy jelölésben, ugorj vissza a **Tananyag** fülre!`,
  },
];
