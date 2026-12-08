import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BasicDerivativesTableFigure,
  ChainRuleOnionFigure,
  ExternalPointTangentFigure,
  NonDifferentiableFigure,
  PhysicsVelocityFigure,
  ProductQuotientRuleFigure,
  SecantToTangentFigure,
  TangentEquationFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.2 A derivált és a deriválási szabályok (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const derivalasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A differenciálszámítás a 2024-től érvényes vizsgaleírás szerint **kizárólag emelt szintű** tananyag, de ott az egyik legbiztosabban előkerülő témakör: gyakorlatilag minden emelt szintű írásbelin megjelenik, önálló feladatként (deriválás, érintő egyenlete, mozgásfeladat) vagy a függvényvizsgálat és a szélsőérték-feladatok alapjaként. A szóbeli vizsgán a **differenciálhányados fogalma, geometriai és fizikai jelentése, valamint a deriválási szabályok** önálló tételként is szerepelhetnek.`,
    typicalTasks: [
      `Határozd meg az $f(x) = \\frac{2x - 1}{x^2 + 1}$ függvény első deriváltját, és add meg azokat a pontokat, ahol a grafikon érintője párhuzamos az $x$-tengellyel!`,
      `Írd fel az $f(x) = x^3 - 4x + 1$ függvény grafikonjához az $x_0 = 2$ abszcisszájú pontban húzott érintő és normális egyenletét!`,
      `Deriváld az $f(x) = x^2 \\cdot e^{3x - 1}$ és a $g(x) = \\ln(\\sin x + 2)$ összetett függvényeket a szorzat- és a láncszabály segítségével!`,
      `Határozd meg a külső $A(1; -3)$ pontból az $y = x^2$ parabolához húzható érintők egyenletét és az érintési pontok koordinátáit!`,
    ],
  },
  {
    type: 'text',
    body: `Az előző altémában megismert határérték-fogalom legfontosabb alkalmazása a **derivált** (differenciálhányados). Míg az algebra átlagos változási sebességeket tud mérni két pont között, a derivált megmondja egy függvény **pillanatnyi változási ütemét** egyetlen pontban — legyen szó egy görbe meredekségéről, egy autó pillanatnyi sebességéről vagy egy költségfüggvény határköltségéről.`,
  },

  // ── 1. Differenciahányados és a derivált definíciója ──────────
  { type: 'section', title: 'Differenciahányados és a derivált definíciója' },
  {
    type: 'definition',
    term: 'Differenciahányados',
    body: `Legyen az $f$ függvény értelmezve az $x_0$ pont egy környezetében, és legyen $h \\neq 0$ olyan valós szám, amelyre $x_0 + h \\in D_f$. A függvény $x_0$ és $x_0 + h$ közötti **differenciahányadosának** (átlagos változási sebességének) nevezzük az alábbi hányadost:

$$
\\frac{f(x_0 + h) - f(x_0)}{h} = \\frac{f(x) - f(x_0)}{x - x_0} \\qquad (x = x_0 + h).
$$

Geometriailag ez pontosan a grafikon $P\\bigl(x_0; f(x_0)\\bigr)$ és $Q\\bigl(x_0 + h; f(x_0 + h)\\bigr)$ pontján átmenő **szelő egyenes meredeksége**.`,
  },
  {
    type: 'definition',
    term: 'Differenciálhányados (derivált egy pontban)',
    body: `Az $f$ függvényt **differenciálhatónak** (deriválhatónak) nevezzük az $x_0$ pontban, ha létezik a differenciahányados véges határértéke, amikor $h \\to 0$:

$$
f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h} = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}.
$$

Ezt a véges valós számot az $f$ függvény **$x_0$ helyen vett deriváltjának** (differenciálhányadosának) nevezzük, és $f'(x_0)$ vagy $\\frac{\\mathrm{d}f}{\\mathrm{d}x}(x_0)$ módon jelöljük.`,
  },
  {
    type: 'figure',
    figure: <SecantToTangentFigure maxWidth={540} />,
    caption: `Ahogy $h \\to 0$, a $Q$ pont rágördül a görbén a $P$ pontra, a szelő pedig átfordul az érintő egyenesbe: a szelő meredekségének határértéke az érintő $m = f'(x_0)$ meredeksége.`,
  },
  {
    type: 'rule',
    title: 'Deriváltfüggvény',
    body: `Ha az $f$ függvény egy $I$ intervallum minden pontjában differenciálható, akkor minden $x \\in I$ számhoz hozzárendelhetjük az $f'(x)$ számot. Így kapjuk az $f$ **deriváltfüggvényét**, amelyet $f'$ (vagy $y'$, $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$) jelöl.

A definíció közvetlen alkalmazása (első elvű deriválás) négy lépésből áll:
1. Felírjuk $f(x_0 + h)$-t.
2. Kiszámítjuk a különbséget: $f(x_0 + h) - f(x_0)$.
3. Elosztjuk $h$-val, és **egyszerűsítünk $h$-val**, hogy eltűnjön a $\\frac{0}{0}$ határozatlan alak.
4. Vesszük a $h \\to 0$ határértéket.

**Mintalevezetés ($f(x) = x^2$):**
$$
\\frac{(x_0 + h)^2 - x_0^2}{h} = \\frac{x_0^2 + 2x_0 h + h^2 - x_0^2}{h} = \\frac{h(2x_0 + h)}{h} = 2x_0 + h \\xrightarrow{h \\to 0} 2x_0.
$$
Tehát $(x^2)' = 2x$ minden $x \\in \\mathbb{R}$ helyen.`,
  },
  {
    type: 'tip',
    title: 'Miért nem elég egyszerűen h = 0-t behelyettesíteni?',
    body: `A differenciahányadosban $h = 0$-nál mindig $\\frac{0}{0}$ alak keletkezik, ezért a határérték kiszámítása előtt algebrailag át kell alakítani a számlálót (zárójelfelbontás, kiemelés, gyöktelenítés vagy közös nevezőre hozás), hogy a nevezőbeli $h$ kiejthető legyen.`,
  },

  // ── 2. Geometriai és fizikai jelentés, differenciálhatóság ───
  { type: 'section', title: 'Geometriai és fizikai jelentés, differenciálhatóság' },
  {
    type: 'rule',
    title: 'Geometriai jelentés: az érintő meredeksége',
    body: `Ha $f$ differenciálható az $x_0$ pontban, akkor a grafikonnak a $P\\bigl(x_0; f(x_0)\\bigr)$ pontban létezik nem függőleges érintője, amelynek meredeksége:
$$
m = \\tan \\alpha = f'(x_0),
$$
ahol $\\alpha \\in \\bigl(-90^{\\circ}; 90^{\\circ}\\bigr)$ az érintő irányszöge (az $x$-tengely pozitív irányával bezárt szög).
- Ha $f'(x_0) > 0$, a grafikon $x_0$-ban **emelkedik** ($\\alpha$ hegyesszög).
- Ha $f'(x_0) < 0$, a grafikon $x_0$-ban **süllyed** ($\\alpha$ tompaszög / negatív irányszög).
- Ha $f'(x_0) = 0$, az érintő **vízszintes** (párhuzamos az $x$-tengellyel).`,
  },
  {
    type: 'rule',
    title: 'Fizikai jelentés: pillanatnyi sebesség és gyorsulás',
    body: `Ha egy egyenes vonalú mozgást végző test által $t$ idő alatt megtett utat az $s(t)$ függvény írja le, akkor:
- a $[t_0; t_0 + \\Delta t]$ időintervallumra vonatkozó **átlagsebesség**: $v_{\\text{átl}} = \\frac{s(t_0 + \\Delta t) - s(t_0)}{\\Delta t}$ (differenciahányados),
- a $t_0$ időpontbeli **pillanatnyi sebesség**: $v(t_0) = s'(t_0)$ (első derivált),
- a $t_0$ időpontbeli **pillanatnyi gyorsulás**: $a(t_0) = v'(t_0) = s''(t_0)$ (második derivált).`,
  },
  {
    type: 'figure',
    figure: <PhysicsVelocityFigure maxWidth={540} />,
    caption: `Az út–idő függvény érintőjének meredeksége adja a pillanatnyi sebességet, a sebesség–idő függvény deriváltja pedig a gyorsulást.`,
  },
  {
    type: 'rule',
    title: 'Differenciálhatóság és folytonosság kapcsolata',
    body: `**Tétel:** Ha az $f$ függvény differenciálható az $x_0$ pontban, akkor $f$ **folytonos** is az $x_0$ pontban:
$$
\\text{differenciálható } x_0\\text{-ban} \\implies \\text{folytonos } x_0\\text{-ban}.
$$

**Fontos: a megfordítás NEM igaz!** Egy folytonos függvénynek lehet:
- **töréspontja** (pl. $f(x) = |x|$ az $x_0 = 0$ helyen: a bal oldali derivált $-1$, a jobb oldali $+1$, nem egyeznek meg), vagy
- **függőleges érintője** (pl. $f(x) = \\sqrt[3]{x}$ az $x_0 = 0$ helyen: a differenciahányados $+\\infty$-hez tart).

Ellenben ha $f$ **nem folytonos** $x_0$-ban (szakadása van), akkor biztosan **nem differenciálható** ott.`,
  },
  {
    type: 'figure',
    figure: <NonDifferentiableFigure maxWidth={540} />,
    caption: `A differenciálhatóság hiányának három alapesete: töréspont (bal és jobb derivált eltér), szakadás (nem folytonos) és függőleges érintő (végtelen meredekség).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $f$ függvény grafikonjának az $x_0 = 3$ pontban húzott érintője $45^{\\circ}$-os szöget zár be az $x$-tengely pozitív irányával. Mennyi $f'(3)$?`,
        options: [`$0$`, `$1$`, `$\\frac{\\sqrt{2}}{2}$`, `$\\sqrt{3}$`],
        correct: 1,
        feedback: `Az érintő meredeksége $f'(3) = \\tan 45^{\\circ} = 1$.`,
      },
      {
        question: `Melyik állítás IGAZ minden $f$ valós függvényre egy $x_0$ pontban?`,
        options: [
          `Ha $f$ folytonos $x_0$-ban, akkor differenciálható is $x_0$-ban.`,
          `Ha $f$ differenciálható $x_0$-ban, akkor folytonos is $x_0$-ban.`,
          `Ha $f'(x_0) = 0$, akkor $f(x_0) = 0$.`,
          `Az $f(x) = |x|$ függvény minden valós pontban differenciálható.`,
        ],
        correct: 1,
        feedback: `A differenciálhatóság erősebb feltétel: mindig maga után vonja a folytonosságot, fordítva viszont nem igaz (ellenpélda: $|x|$ a $0$-ban).`,
      },
      {
        question: `Egy test mozgását az $s(t) = 5t^2$ út–idő függvény írja le ($s$ méterben, $t$ másodpercben). Melyik mennyiséget adja meg a $\\frac{s(4) - s(2)}{4 - 2}$ hányados?`,
        options: [
          `A $t = 2\\text{ s}$ pillanatbeli sebességet.`,
          `A $[2; 4]$ másodperc közötti átlagsebességet.`,
          `A test gyorsulását.`,
          `A $4$ másodperc alatt megtett utat.`,
        ],
        correct: 1,
        feedback: `A $\\frac{s(t_2) - s(t_1)}{t_2 - t_1}$ differenciahányados mindig az adott időintervallumra vonatkozó átlagsebességet adja meg (itt $30\\text{ m/s}$).`,
      },
    ],
  },

  // ── 3. Az érintő egyenlete adott pontban és adott meredekséggel ─
  { type: 'section', title: 'Az érintő egyenlete adott pontban és adott meredekséggel' },
  {
    type: 'definition',
    term: 'Érintő és normális egyenes',
    body: `Ha az $f$ függvény differenciálható az $x_0$ pontban, akkor a grafikon $P\\bigl(x_0; f(x_0)\\bigr)$ pontján átmenő, $m = f'(x_0)$ meredekségű egyenest a görbe **$P$ pontbeli érintőjének** nevezzük. A $P$ ponton átmenő, az érintőre merőleges egyenes pedig a görbe **$P$ pontbeli normálisa**.`,
  },
  {
    type: 'rule',
    title: 'Az érintő egyenlete adott érintési pontban',
    body: `Az $y = f(x)$ görbe $P\\bigl(x_0; f(x_0)\\bigr)$ pontjában húzott érintőjének egyenlete:
$$
y - f(x_0) = f'(x_0) \\cdot (x - x_0),
$$
vagy rendezve:
$$
y = f'(x_0) \\cdot x + \\bigl(f(x_0) - f'(x_0) \\cdot x_0\\bigr).
$$

**Lépéssorozat adott $x_0$-nál:**
1. Kiszámítjuk a pont $y_0 = f(x_0)$ ordinátáját.
2. Kiszámítjuk az $f'(x)$ deriváltfüggvényt, majd behelyettesítjük $x_0$-t: $m = f'(x_0)$.
3. Beírjuk $x_0$-t, $y_0$-t és a **számként kapott** $m$-et az $y - y_0 = m(x - x_0)$ egyenletbe.`,
  },
  {
    type: 'rule',
    title: 'A normális egyenes egyenlete',
    body: `A görbe $P(x_0; y_0)$ pontjában az érintőre merőleges egyenest **normálisnak** nevezzük. Ha $f'(x_0) \\neq 0$, a normális meredeksége az érintő meredekségének negatív reciproka, $m_n = -\\frac{1}{f'(x_0)}$, így egyenlete:
$$
y - f(x_0) = -\\frac{1}{f'(x_0)} \\cdot (x - x_0).
$$
Ha $f'(x_0) = 0$ (vízszintes érintő), akkor a normális a függőleges $x = x_0$ egyenes.`,
  },
  {
    type: 'figure',
    figure: <TangentEquationFigure maxWidth={540} />,
    caption: `A $P(x_0; y_0)$ érintési pontból induló $\\Delta x = 1$ lépéshez $\\Delta y = f'(x_0)$ emelkedés tartozik; a normális merőleges az érintőre.`,
  },
  {
    type: 'tip',
    title: 'Adott meredekségű érintő: visszafelé gondolkodás',
    body: `Ha a feladat nem az $x_0$ pontot adja meg, hanem azt, hogy az érintő **párhuzamos** egy $y = mx + b$ egyenessel (vagy merőleges rá, esetleg adott $\\alpha$ szögű), akkor először az $f'(x_0) = m$ egyenletet oldjuk meg $x_0$-ra! Minden megoldás egy-egy érintési pontot ad, ahonnan már a szokásos módon kiszámítjuk $y_0 = f(x_0)$-t és felírjuk az érintő egyenletét.`,
  },

  // ── 4. Alapfüggvények deriváltjai ────────────────────────────
  { type: 'section', title: 'Alapfüggvények deriváltjai' },
  {
    type: 'text',
    body: `A gyakorlatban nem számolunk minden alkalommal határértéket a definícióból: az alapfüggvények deriváltjait egyszer levezetjük, majd a deriválási szabályokkal kombináljuk őket. Az emelt érettségi függvénytáblázatában szerepelnek ugyan a képletek, de a gyors és hibátlan számoláshoz érdemes őket fejből is biztosan tudni.`,
  },
  {
    type: 'figure',
    figure: <BasicDerivativesTableFigure maxWidth={540} />,
    caption: `Az alapfüggvények deriváltjai: bal oldalon a hatvány- és gyökfüggvények, jobb oldalon az exponenciális, logaritmus- és trigonometrikus függvények.`,
  },
  {
    type: 'rule',
    title: 'Alapfüggvények derivált-táblázata és értelmezési feltételei',
    body: `| Függvény $f(x)$ | Derivált $f'(x)$ | Megjegyzés / feltétel |
| :--- | :--- | :--- |
| $c$ (konstans) | $0$ | minden $x \\in \\mathbb{R}$ |
| $x^\\alpha$ ($\\alpha \\in \\mathbb{R}$) | $\\alpha \\cdot x^{\\alpha - 1}$ | $x > 0$ (egész $\\alpha \\ge 1$-re minden $x \\in \\mathbb{R}$) |
| $\\sqrt{x} = x^{1/2}$ | $\\frac{1}{2\\sqrt{x}}$ | $x > 0$ |
| $\\frac{1}{x} = x^{-1}$ | $-\\frac{1}{x^2}$ | $x \\neq 0$ |
| $e^x$ | $e^x$ | önmaga deriváltja! |
| $a^x$ ($a > 0, a \\neq 1$) | $a^x \\cdot \\ln a$ | figyelj a $\\ln a$ szorzóra! |
| $\\ln x$ | $\\frac{1}{x}$ | $x > 0$ |
| $\\log_a x$ ($a > 0, a \\neq 1$) | $\\frac{1}{x \\cdot \\ln a}$ | $x > 0$ |
| $\\sin x$ | $\\cos x$ | radiánban! |
| $\\cos x$ | $-\\sin x$ | figyelj a mínuszjelre! |
| $\\tan x$ | $\\frac{1}{\\cos^2 x}$ | $x \\neq \\frac{\\pi}{2} + k\\pi$ |`,
  },
  {
    type: 'tip',
    title: 'Gyökök és törtek átírása hatványalakra',
    body: `A hatványfüggvény $(x^\\alpha)' = \\alpha x^{\\alpha - 1}$ szabálya nemcsak pozitív egész, hanem **tört és negatív kitevőkre** is működik! Így a gyökös és egytagú nevezőjű kifejezéseket deriválás előtt mindig írd át hatványalakra:
- $\\sqrt[3]{x^2} = x^{2/3} \\implies \\bigl(x^{2/3}\\bigr)' = \\frac{2}{3} x^{-1/3} = \\frac{2}{3\\sqrt[3]{x}}$
- $\\frac{5}{x^4} = 5x^{-4} \\implies \\bigl(5x^{-4}\\bigr)' = -20x^{-5} = -\\frac{20}{x^5}$.`,
  },

  {
    type: 'tip',
    title: 'Trigonometrikus függvények deriválása: csak radiánban!',
    body: `A $(\\sin x)' = \\cos x$ és $(\\cos x)' = -\\sin x$ képletek kizárólag akkor érvényesek, ha az $x$ változó **radiánban** van megadva! Fokmérték esetén megjelenne egy $\\frac{\\pi}{180}$ szorzótényező, amelyet a $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ nevezetes határérték radián-függése okoz. Emelt szinten ezért minden analízis-feladatban radiánban számolunk.`,
  },

  // ── 5. Összeg- és számszoros-szabály ─────────────────────────
  { type: 'section', title: 'Összeg- és számszoros-szabály' },
  {
    type: 'rule',
    title: 'A deriválás linearitása (összeg, különbség, konstansszoros)',
    body: `Ha $f$ és $g$ differenciálható függvények az $x$ helyen, és $c \\in \\mathbb{R}$ tetszőleges állandó, akkor:
$$
(f \\pm g)'(x) = f'(x) \\pm g'(x), \\qquad (c \\cdot f)'(x) = c \\cdot f'(x).
$$

**Szövegesen:**
- Összeget és különbséget **tagonként** deriválunk.
- Állandó szorzótényezőt **ki lehet emelni** a deriválás elé (az önmagában álló állandó deriváltja viszont $0$!).

Ennek köszönhetően bármely polinom egyetlen sorban deriválható:
$$
\\bigl(3x^4 - 5x^2 + 7x - 9\\bigr)' = 12x^3 - 10x + 7.
$$`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $f(x) = 2x^3 - 4\\sqrt{x} + 5$ függvény deriváltja ($x > 0$)?`,
        options: [
          `$6x^2 - \\frac{2}{\\sqrt{x}}$`,
          `$6x^2 - \\frac{4}{\\sqrt{x}} + 5$`,
          `$6x^2 - 2\\sqrt{x}$`,
          `$2x^2 - \\frac{2}{\\sqrt{x}}$`,
        ],
        correct: 0,
        feedback: `Tagonként: $(2x^3)' = 6x^2$, $(-4\\sqrt{x})' = -4 \\cdot \\frac{1}{2\\sqrt{x}} = -\\frac{2}{\\sqrt{x}}$, és $(5)' = 0$.`,
      },
      {
        question: `Mi a $g(x) = 3^x + \\cos x$ függvény deriváltja?`,
        options: [
          `$x \\cdot 3^{x-1} - \\sin x$`,
          `$3^x \\cdot \\ln 3 - \\sin x$`,
          `$3^x \\cdot \\ln 3 + \\sin x$`,
          `$3^x - \\sin x$`,
        ],
        correct: 1,
        feedback: `$(3^x)' = 3^x \\ln 3$ és $(\\cos x)' = -\\sin x$.`,
      },
      {
        question: `Mennyi a $h(x) = \\frac{4}{x^2} + 2\\ln x$ függvény deriváltja az $x = 1$ helyen?`,
        options: [`$-6$`, `$6$`, `$-2$`, `$10$`],
        correct: 0,
        feedback: `$h(x) = 4x^{-2} + 2\\ln x$, így $h'(x) = -8x^{-3} + \\frac{2}{x}$. Behelyettesítve: $h'(1) = -8 + 2 = -6$.`,
      },
    ],
  },

  // ── 6. Szorzatszabály ────────────────────────────────────────
  { type: 'section', title: 'Szorzatszabály' },
  {
    type: 'rule',
    title: 'Két függvény szorzatának deriváltja',
    body: `Ha $f$ és $g$ differenciálható függvények az $x$ helyen, akkor szorzatuk is differenciálható, és:
$$
(f \\cdot g)'(x) = f'(x) \\cdot g(x) + f(x) \\cdot g'(x).
$$

**Megjegyzés:** SOHA ne deriváld a szorzatot tényezőnként! Mindig két tag összege keletkezik: az elsőben az első tényezőt deriváljuk, a másodikban a másodikat.

Példa:
$$
\\bigl(x^2 \\cdot \\sin x\\bigr)' = (x^2)' \\cdot \\sin x + x^2 \\cdot (\\sin x)' = 2x \\sin x + x^2 \\cos x.
$$`,
  },
  {
    type: 'tip',
    title: 'Mikor NEM érdemes szorzatszabályt használni?',
    body: `Ha az egyik tényező egyszerű konstans (pl. $5 \\cdot e^x$), vagy ha két polinom szorzatát könnyű felbontani (pl. $x^2(x - 3) = x^3 - 3x^2$), gyorsabb a számszoros-szabály vagy a zárójelfelbontás. Szorzatszabályt akkor használj, ha valóban két különböző típusú $x$-es függvény szorzata áll előtted (pl. $x^2 e^x$, $x \\ln x$, $e^x \\cos x$).`,
  },

  // ── 7. Hányadosszabály ───────────────────────────────────────
  { type: 'section', title: 'Hányadosszabály' },
  {
    type: 'rule',
    title: 'Két függvény hányadosának deriváltja',
    body: `Ha $f$ és $g$ differenciálható az $x$ helyen, és $g(x) \\neq 0$, akkor hányadosuk is differenciálható, és:
$$
\\left(\\frac{f}{g}\\right)'(x) = \\frac{f'(x) \\cdot g(x) - f(x) \\cdot g'(x)}{\\bigl(g(x)\\bigr)^2}.
$$

**Kritikus részletek:**
1. A számlálóban **kivonás** van (nem összeadás!), ezért a sorrend kötött: először mindig a **számláló deriváltja** szorozva a nevezővel ($f'g$), majd mínusz a számláló szorozva a nevező deriváltjával ($fg'$).
2. A nevező az eredeti nevező **négyzete** ($g^2$), amelyet általában nem érdemes felbontani, mert úgyis pozitív és szorzatalakban könnyebb vele tovább dolgozni.`,
  },
  {
    type: 'figure',
    figure: <ProductQuotientRuleFigure maxWidth={540} />,
    caption: `A szorzat- és a hányadosszabály szerkezeti összehasonlítása: a hányadosszabály számlálójában kivonás van, a nevezőben pedig $g^2$.`,
  },
  {
    type: 'tip',
    title: 'Tört egyszerűsítése deriválás előtt',
    body: `Ha a nevező egyetlen hatványtag (pl. $\\frac{x^3 - 2x + 1}{x^2}$), bontsd szét tagonkénti osztással ($x - \\frac{2}{x} + x^{-2}$), és máris megspóroltad a hányadosszabályt! Ugyanígy ha a számláló konstans, például $\\frac{3}{x^2 + 1} = 3(x^2 + 1)^{-1}$, a láncszabály is gyakran gyorsabb.`,
  },

  // ── 8. Összetett függvény deriválása (láncszabály) ───────────
  { type: 'section', title: 'Összetett függvény deriválása (láncszabály)' },
  {
    type: 'rule',
    title: 'A láncszabály („hagyma-elv”)',
    body: `Ha $g$ differenciálható az $x$ helyen, és $f$ differenciálható az $u = g(x)$ helyen, akkor az $(f \\circ g)(x) = f\\bigl(g(x)\\bigr)$ összetett függvény is differenciálható $x$-ben, és:
$$
\\Bigl(f\\bigl(g(x)\\bigr)\\Bigr)' = f'\\bigl(g(x)\\bigr) \\cdot g'(x).
$$

**Így gondolkodj rajta (kívülről befelé):**
1. Azonosítsd a **külső függvényt** $f(u)$ és a **belső függvényt** $u = g(x)$.
2. Deriváld a külső függvényt, de a belsejébe írd vissza **változatlanul** $g(x)$-et!
3. Szorozd meg az egészet a belső függvény $g'(x)$ deriváltjával!`,
  },
  {
    type: 'figure',
    figure: <ChainRuleOnionFigure maxWidth={540} />,
    caption: `A láncszabály „hagyma-elve”: először a külső réteget deriváljuk változatlan belsővel, majd megszorozzuk a belső réteg deriváltjával.`,
  },
  {
    type: 'rule',
    title: 'A leggyakoribb láncszabály-minták',
    body: `Érdemes azonnal felismerni az emelt érettségi kedvenc összetett alakjait (ahol $u = g(x)$):

| Összetett alak | Derivált | Gyors példa |
| :--- | :--- | :--- |
| $(u)^n$ | $n \\cdot u^{n-1} \\cdot u'$ | $\\bigl((3x - 1)^4\\bigr)' = 4(3x - 1)^3 \\cdot 3 = 12(3x - 1)^3$ |
| $\\sqrt{u}$ | $\\frac{u'}{2\\sqrt{u}}$ | $\\bigl(\\sqrt{x^2 + 1}\\bigr)' = \\frac{2x}{2\\sqrt{x^2 + 1}} = \\frac{x}{\\sqrt{x^2 + 1}}$ |
| $e^u$ | $e^u \\cdot u'$ | $\\bigl(e^{-2x}\\bigr)' = -2e^{-2x}$ |
| $\\ln u$ | $\\frac{u'}{u}$ | $\\bigl(\\ln(x^2 + 3)\\bigr)' = \\frac{2x}{x^2 + 3}$ |
| $\\sin u$ / $\\cos u$ | $u' \\cos u$ / $-u' \\sin u$ | $\\bigl(\\sin(5x)\\bigr)' = 5\\cos(5x)$ |

Háromszorosan összetett függvénynél egyszerűen tovább láncoljuk a szorzást, pl. $\\bigl(\\sin^2(3x)\\bigr)' = 2\\sin(3x) \\cdot \\cos(3x) \\cdot 3 = 6\\sin(3x)\\cos(3x)$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $f(x) = x \\cdot e^x$ függvény deriváltja?`,
        options: [`$e^x$`, `$(x + 1)e^x$`, `$x e^x$`, `$x e^{x-1}$`],
        correct: 1,
        feedback: `Szorzatszabállyal: $(x)' e^x + x (e^x)' = 1 \\cdot e^x + x e^x = (x + 1)e^x$.`,
      },
      {
        question: `Mi a $g(x) = \\frac{x}{x + 1}$ ($x \\neq -1$) függvény deriváltja?`,
        options: [
          `$\\frac{1}{(x + 1)^2}$`,
          `$\\frac{2x + 1}{(x + 1)^2}$`,
          `$\\frac{-1}{(x + 1)^2}$`,
          `$1$`,
        ],
        correct: 0,
        feedback: `Hányadosszabállyal: $\\frac{1 \\cdot (x + 1) - x \\cdot 1}{(x + 1)^2} = \\frac{1}{(x + 1)^2}$.`,
      },
      {
        question: `Mi a $h(x) = \\ln(4x - 3)$ ($x > \\frac{3}{4}$) függvény deriváltja?`,
        options: [
          `$\\frac{1}{4x - 3}$`,
          `$\\frac{4}{4x - 3}$`,
          `$\\frac{4}{x}$`,
          `$4\\ln(4x - 3)$`,
        ],
        correct: 1,
        feedback: `Láncszabállyal: külső $(\\ln u)' = \\frac{1}{u}$, belső $(4x - 3)' = 4$, így $h'(x) = \\frac{4}{4x - 3}$.`,
      },
    ],
  },

  // ── 9. Magasabb rendű deriváltak és külső pontból húzott érintő ─
  { type: 'section', title: 'Magasabb rendű deriváltak és külső pontból húzott érintő' },
  {
    type: 'definition',
    term: 'Második és magasabb rendű derivált',
    body: `Ha az $f'$ deriváltfüggvény maga is differenciálható, akkor az ő deriváltját az $f$ függvény **második deriváltjának** nevezzük, és $f''(x)$ (vagy $f^{(2)}(x)$) módon jelöljük:
$$
f''(x) = \\bigl(f'(x)\\bigr)'.
$$
Hasonlóan értelmezzük a harmadik ($f'''(x)$) és általánosan az $n$-edik ($f^{(n)}(x)$) deriváltat. A második deriváltnak kiemelt szerepe lesz a következő altémában (konvexitás, inflexiós pont, szélsőérték eldöntése), valamint a fizikában ($a(t) = s''(t)$).`,
  },
  {
    type: 'rule',
    title: 'Külső pontból húzott érintő módszere',
    body: `Ha egy $A(x_1; y_1)$ pont **nem illeszkedik** az $y = f(x)$ görbére ($y_1 \\neq f(x_1)$), és ebből a pontból akarunk érintőt húzni a görbéhez, akkor $x_1$-et **NEM szabad** beírni $f'(x)$-be! Ehelyett:
1. Vegyünk fel egy ismeretlen $T\\bigl(x_0; f(x_0)\\bigr)$ érintési pontot a görbén.
2. Írjuk fel a $T$ pontbeli érintő egyenletét $x_0$-lal: $y - f(x_0) = f'(x_0)(x - x_0)$.
3. Mivel az érintő átmegy az $A(x_1; y_1)$ ponton, helyettesítsük be $x = x_1$ és $y = y_1$ értékeit:
$$
y_1 - f(x_0) = f'(x_0)(x_1 - x_0).
$$
4. Oldjuk meg ezt az egyenletet $x_0$-ra — ahány valós megoldást kapunk, annyi érintő húzható $A$-ból a görbéhez.`,
  },
  {
    type: 'figure',
    figure: <ExternalPointTangentFigure maxWidth={540} />,
    caption: `A külső $A(1; -3)$ pontból két érintő is húzható az $y = x^2$ parabolához: az ismeretlen $T(x_0; x_0^2)$ pontra kapott másodfokú egyenlet két gyöke $x_0 = -1$ és $x_0 = 3$.`,
  },
  {
    type: 'tip',
    title: 'Szóbeli tétel tipp: így építsd fel a feleletet!',
    body: `Ha a szóbeli érettségin a derivált definícióját és szabályait húzod, haladj logikus ívben:
1. **Motiváció és definíció:** szelő meredeksége (differenciahányados) → $h \\to 0$ határérték → $f'(x_0)$ derivált.
2. **Két jelentés:** geometriai (érintő meredeksége, érintő egyenlete) és fizikai (pillanatnyi sebesség, gyorsulás).
3. **Kapcsolat a folytonossággal:** differenciálható $\\implies$ folytonos, de megfordítva nem igaz (mondj ellenpéldát: $|x|$ a $0$-ban!).
4. **Levezetés definícióból:** érdemes egy egyszerű példát ($f(x) = x^2$ vagy $f(x) = \\frac{1}{x}$) fejből levezetni differenciahányadossal, majd elmondani az összeg-, szorzat-, hányados- és láncszabályt.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $f(x) = e^{2x}$ függvény második deriváltja, $f''(x)$?`,
        options: [`$2e^{2x}$`, `$4e^{2x}$`, `$e^{2x}$`, `$4e^{2x-2}$`],
        correct: 1,
        feedback: `Első derivált: $f'(x) = 2e^{2x}$; másodszor deriválva a láncszabály újabb $2$-es tényezőt hoz ki: $f''(x) = 4e^{2x}$.`,
      },
      {
        question: `Mi az $f(x) = \\cos(3x)$ függvény második deriváltja?`,
        options: [`$-9\\cos(3x)$`, `$9\\cos(3x)$`, `$-3\\sin(3x)$`, `$-9\\sin(3x)$`],
        correct: 0,
        feedback: `$f'(x) = -3\\sin(3x)$, majd $f''(x) = -3 \\cdot 3\\cos(3x) = -9\\cos(3x)$.`,
      },
      {
        question: `A külső $A(0; -1)$ pontból húzunk érintőt az $y = x^2$ parabolához. Melyik egyenlet adja meg az érintési pont $x_0$ koordinátáját?`,
        options: [
          `$-1 - x_0^2 = 2x_0(0 - x_0)$`,
          `$x_0^2 = 2 \\cdot 0 \\cdot (x_0 - 0) - 1$`,
          `$2x_0 = -1$`,
          `$x_0^2 - 1 = 0$`,
        ],
        correct: 0,
        feedback: `A $T(x_0; x_0^2)$ pontbeli érintő $y - x_0^2 = 2x_0(x - x_0)$. Ide helyettesítjük be az $A(0; -1)$ pontot: $-1 - x_0^2 = -2x_0^2 \\implies x_0^2 = 1 \\implies x_0 = \\pm 1$.`,
      },
    ],
  },

  // ── Összefoglaló ─────────────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Definíció:** $f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$ (a szelő meredekségének határértéke).`,
      `**Geometriai és fizikai jelentés:** $f'(x_0) = \\tan \\alpha$ az érintő meredeksége; $v(t) = s'(t)$ a pillanatnyi sebesség, $a(t) = s''(t)$ a gyorsulás.`,
      `**Folytonosság:** differenciálható $\\implies$ folytonos, de a megfordítás nem igaz (pl. $|x|$ az $x = 0$ helyen).`,
      `**Érintő egyenlete:** $y - f(x_0) = f'(x_0)(x - x_0)$; külső pontból húzott érintőnél $x_0$ az ismeretlen!`,
      `**Deriválási szabályok:** $(f \\pm g)' = f' \\pm g'$, $(cf)' = cf'$, $(fg)' = f'g + fg'$, $\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$, $\\bigl(f(g(x))\\bigr)' = f'(g(x)) \\cdot g'(x)$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a definíciós deriválástól a kombinált láncszabályon át a külső pontból húzott érintőkig vezető 10 példát, az 5 leggyakoribb érettségi hibát és a 3 teljes pontozású emelt feladatot!`,
  },
];
