import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompositionDomainFigure,
  DomainRestrictionFigure,
  HorizontalLineTestFigure,
  NonCommutativeFigure,
  ReflectionAxisFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.5 Összetett és inverz függvény (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const osszetettInverzExamples: GradLessonBlock[] = [
  // ── Kompozíció és értelmezési tartomány ────────────────────
  { type: 'section', title: 'Kompozíció és értelmezési tartomány' },
  {
    type: 'example',
    title: 'Kompozíció kétféle sorrendben',
    difficulty: 1,
    basedOn: 'Függvények kompozíciója és sorrendje',
    problem: `Adott az $f(x) = x^2 - 2x$ és a $g(x) = 3x + 1$ valós függvény ($D_f = D_g = \\mathbb{R}$).
a) Írd fel az $(f \\circ g)(x)$ és a $(g \\circ f)(x)$ összetett függvények egyszerűsített képletét!
b) Ellenőrizd mindkét képletet az $x = 1$ helyen!`,
    figure: <NonCommutativeFigure maxWidth={480} />,
    steps: [
      {
        text: `**a) $(f \\circ g)(x)$ meghatározása:** a belső függvény $g(x) = 3x + 1$, ezt helyettesítjük az $f$ képletének minden $x$-e helyére:
$$
(f \\circ g)(x) = f(3x + 1) = (3x + 1)^2 - 2(3x + 1) = 9x^2 + 6x + 1 - 6x - 2 = 9x^2 - 1.
$$`,
      },
      {
        text: `**$(g \\circ f)(x)$ meghatározása:** most a belső függvény $f(x) = x^2 - 2x$:
$$
(g \\circ f)(x) = g(x^2 - 2x) = 3(x^2 - 2x) + 1 = 3x^2 - 6x + 1.
$$
Jól látszik, hogy $(f \\circ g)(x) \\neq (g \\circ f)(x)$.`,
      },
      {
        text: `**b) Ellenőrzés $x = 1$-nél:**
- Lépésenként: $g(1) = 4 \\implies f(4) = 4^2 - 2 \\cdot 4 = 8$. Képletből: $9 \\cdot 1^2 - 1 = 8$. Egyezik!
- Lépésenként: $f(1) = 1 - 2 = -1 \\implies g(-1) = 3(-1) + 1 = -2$. Képletből: $3 \\cdot 1^2 - 6 \\cdot 1 + 1 = -2$. Egyezik!`,
      },
    ],
    answer: `a) $(f \\circ g)(x) = 9x^2 - 1$, $(g \\circ f)(x) = 3x^2 - 6x + 1$; b) $(f \\circ g)(1) = 8$, $(g \\circ f)(1) = -2$.`,
  },
  {
    type: 'example',
    title: 'Összetett függvény legbővebb értelmezési tartománya',
    difficulty: 2,
    basedOn: 'Összetett függvény értelmezési tartománya',
    problem: `Legyen $f(x) = \\sqrt{x - 2}$ és $g(x) = \\frac{1}{x - 1}$. Határozd meg az $(f \\circ g)(x)$ összetett függvény képletét és legbővebb értelmezési tartományát!`,
    figure: <CompositionDomainFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Képlet:** behelyettesítjük $g(x)$-et az $f$ képletébe:
$$
(f \\circ g)(x) = f\\!\\left(\\frac{1}{x - 1}\\right) = \\sqrt{\\frac{1}{x - 1} - 2}.
$$`,
      },
      {
        text: `**2. Belső kikötés ($x \\in D_g$):** a nevező nem lehet nulla, tehát $x - 1 \\neq 0 \\iff x \\neq 1$.`,
      },
      {
        text: `**3. Külső kikötés ($g(x) \\in D_f$):** a négyzetgyök alatti kifejezés nemnegatív:
$$
\\frac{1}{x - 1} - 2 \\ge 0 \\iff \\frac{1 - 2(x - 1)}{x - 1} \\ge 0 \\iff \\frac{3 - 2x}{x - 1} \\ge 0.
$$
A számláló zérushelye $x = \\frac{3}{2}$, a nevezőé $x = 1$. Előjelvizsgálattal a tört pontosan az $1 < x \\le \\frac{3}{2}$ intervallumon nemnegatív (és ez automatikusan teljesíti az $x \\neq 1$ feltételt is).`,
      },
    ],
    answer: `$(f \\circ g)(x) = \\sqrt{\\frac{1}{x - 1} - 2}$, legbővebb értelmezési tartománya $D_{f \\circ g} = \\left(1; \\frac{3}{2}\\right]$.`,
  },

  // ── Invertálhatóság és inverz függvény meghatározása ───────
  { type: 'section', title: 'Invertálhatóság és inverz függvény meghatározása' },
  {
    type: 'example',
    title: 'Kölcsönösen egyértelműség algebrai bizonyítása és cáfolata',
    difficulty: 1,
    basedOn: 'Kölcsönösen egyértelműség és vízszintes egyenes próba',
    problem: `Döntsd el indoklással, hogy az alábbi két függvény kölcsönösen egyértelmű-e a megadott értelmezési tartományon!
a) $f(x) = \\frac{3x - 2}{x + 4}$ ($D_f = \\mathbb{R} \\setminus \\{-4\\}$);
b) $g(x) = x^2 - 6x + 5$ ($D_g = \\mathbb{R}$).`,
    figure: <HorizontalLineTestFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Tegyük fel, hogy $f(x_1) = f(x_2)$ valamely $x_1, x_2 \\neq -4$ esetén:
$$
\\frac{3x_1 - 2}{x_1 + 4} = \\frac{3x_2 - 2}{x_2 + 4} \\iff (3x_1 - 2)(x_2 + 4) = (3x_2 - 2)(x_1 + 4).
$$
Bontsuk fel a zárójeleket:
$$
3x_1 x_2 + 12x_1 - 2x_2 - 8 = 3x_1 x_2 + 12x_2 - 2x_1 - 8 \\iff 14x_1 = 14x_2 \\iff x_1 = x_2.
$$
Tehát $f$ **kölcsönösen egyértelmű** (invertálható).`,
      },
      {
        text: `**b)** Cáfolathoz elég két különböző bemenet, amelyekhez ugyanaz az érték tartozik:
$$
g(0) = 5 \\qquad \\text{és} \\qquad g(6) = 36 - 36 + 5 = 5.
$$
Mivel $0 \\neq 6$, de $g(0) = g(6)$, a $g$ függvény a teljes $\\mathbb{R}$-en **nem kölcsönösen egyértelmű** (nem invertálható).`,
      },
    ],
    answer: `a) Kölcsönösen egyértelmű (invertálható); b) nem kölcsönösen egyértelmű (ellenpélda: $g(0) = g(6) = 5$).`,
  },
  {
    type: 'example',
    title: 'Inverz érték és tartományok képlet nélkül',
    difficulty: 1,
    basedOn: 'Az inverz függvény fogalma és tartományainak cseréje',
    problem: `Adott az $f(x) = 3 \\cdot 2^x - 5$ ($D_f = \\mathbb{R}$) függvény.
a) Számítsd ki az $f^{-1}(7)$ értéket az inverz képletének felírása nélkül!
b) Add meg $f^{-1}$ értelmezési tartományát és értékkészletét!`,
    steps: [
      {
        text: `**a)** Az inverz definíciója szerint $f^{-1}(7) = x \\iff f(x) = 7$:
$$
3 \\cdot 2^x - 5 = 7 \\iff 3 \\cdot 2^x = 12 \\iff 2^x = 4 \\iff x = 2.
$$
Ellenőrzés: $f(2) = 3 \\cdot 2^2 - 5 = 12 - 5 = 7$. Tehát $f^{-1}(7) = 2$.`,
      },
      {
        text: `**b)** Mivel $2^x$ minden pozitív valós értéket felvesz, $3 \\cdot 2^x \\in (0; +\\infty)$, innen $R_f = (-5; +\\infty)$. A tartománycsere szabálya miatt:
$$
D_{f^{-1}} = R_f = (-5; +\\infty), \\qquad R_{f^{-1}} = D_f = \\mathbb{R}.
$$`,
      },
    ],
    answer: `a) $f^{-1}(7) = 2$; b) $D_{f^{-1}} = (-5; +\\infty)$ és $R_{f^{-1}} = \\mathbb{R}$.`,
  },
  {
    type: 'example',
    title: 'Törtlineáris függvény inverze és ellenőrzése',
    difficulty: 2,
    basedOn: 'Az inverz függvény képletének meghatározása',
    problem: `Határozd meg az $f(x) = \\frac{4x - 5}{2x + 3}$ ($D_f = \\mathbb{R} \\setminus \\{-\\frac{3}{2}\\}$) függvény inverzét, annak értelmezési tartományát és értékkészletét, majd ellenőrizd $f\\bigl(f^{-1}(x)\\bigr) = x$ behelyettesítéssel!`,
    steps: [
      {
        text: `**1. Kifejezzük $x$-et az $y = \\frac{4x - 5}{2x + 3}$ egyenletből:**
$$
y(2x + 3) = 4x - 5 \\iff 2xy + 3y = 4x - 5 \\iff x(2y - 4) = -3y - 5.
$$
A $2y - 4 = 0 \\iff y = 2$ érték nem lehetséges (ellenkező esetben $0 = -11$ adódna), így $R_f = \\mathbb{R} \\setminus \\{2\\}$ és
$$
x = \\frac{-3y - 5}{2y - 4} = \\frac{3y + 5}{4 - 2y}.
$$`,
      },
      {
        text: `**2. Változócsere és tartományok:**
$$
f^{-1}(x) = \\frac{3x + 5}{4 - 2x}, \\qquad D_{f^{-1}} = \\mathbb{R} \\setminus \\{2\\}, \\qquad R_{f^{-1}} = \\mathbb{R} \\setminus \\left\\{-\\frac{3}{2}\\right\\}.
$$`,
      },
      {
        text: `**3. Ellenőrzés $f\\bigl(f^{-1}(x)\\bigr) = x$ próbával:**
$$
f\\bigl(f^{-1}(x)\\bigr) = \\frac{4 \\cdot \\frac{3x + 5}{4 - 2x} - 5}{2 \\cdot \\frac{3x + 5}{4 - 2x} + 3} = \\frac{4(3x + 5) - 5(4 - 2x)}{2(3x + 5) + 3(4 - 2x)} = \\frac{12x + 20 - 20 + 10x}{6x + 10 + 12 - 6x} = \\frac{22x}{22} = x.
$$`,
      },
    ],
    answer: `$f^{-1}(x) = \\frac{3x + 5}{4 - 2x}$, $D_{f^{-1}} = \\mathbb{R} \\setminus \\{2\\}$, $R_{f^{-1}} = \\mathbb{R} \\setminus \\{-\\frac{3}{2}\\}$.`,
  },
  {
    type: 'example',
    title: 'Szűkített másodfokú függvény inverze (bal ág)',
    difficulty: 2,
    basedOn: 'Szigorú monotonitás és értelmezési tartomány szűkítése',
    problem: `Adott az $f\\colon (-\\infty; 3] \\to \\mathbb{R}$, $f(x) = x^2 - 6x + 11$ függvény. Igazold, hogy létezik inverze, majd határozd meg $f^{-1}$ képletét, értelmezési tartományát és értékkészletét!`,
    figure: <DomainRestrictionFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Teljes négyzetté alakítás és monotonitás:**
$$
f(x) = (x - 3)^2 + 2.
$$
A parabola csúcspontja $(3; 2)$, ezért a $D_f = (-\\infty; 3]$ bal ágon $f$ **szigorúan csökkenő**, tehát invertálható. Értékkészlete $R_f = [2; +\\infty)$.`,
      },
      {
        text: `**2. $x$ kifejezése és a helyes előjel kiválasztása:**
$$
y = (x - 3)^2 + 2 \\iff (x - 3)^2 = y - 2 \\iff |x - 3| = \\sqrt{y - 2}.
$$
Mivel $x \\in (-\\infty; 3]$, ezért $x - 3 \\le 0$, így $|x - 3| = -(x - 3)$, ahonnan:
$$
x - 3 = -\\sqrt{y - 2} \\iff x = 3 - \\sqrt{y - 2}.
$$`,
      },
      {
        text: `**3. Változócsere és ellenőrzés:** $f^{-1}(x) = 3 - \\sqrt{x - 2}$, ahol $D_{f^{-1}} = [2; +\\infty)$ és $R_{f^{-1}} = (-\\infty; 3]$.
Ellenőrzés: $f\\bigl(f^{-1}(x)\\bigr) = \\bigl((3 - \\sqrt{x - 2}) - 3\\bigr)^2 + 2 = (-\\sqrt{x - 2})^2 + 2 = x - 2 + 2 = x$.`,
      },
    ],
    answer: `$f^{-1}(x) = 3 - \\sqrt{x - 2}$, $D_{f^{-1}} = [2; +\\infty)$, $R_{f^{-1}} = (-\\infty; 3]$.`,
  },
  {
    type: 'example',
    title: 'Logaritmusos függvény inverze',
    difficulty: 2,
    basedOn: 'Nevezetes inverz párok és ellenőrzés',
    problem: `Határozd meg az $f(x) = 2\\log_3(x + 1) - 4$ ($x > -1$) függvény inverzét, értelmezési tartományát és értékkészletét, majd ellenőrizd $f\\bigl(f^{-1}(x)\\bigr) = x$ behelyettesítéssel!`,
    steps: [
      {
        text: `**1. Invertálhatóság és tartományok:** az $x \\mapsto \\log_3(x + 1)$ függvény a $(-1; +\\infty)$ tartományon szigorúan növekvő, értékkészlete $\\mathbb{R}$. A pozitív szorzó ($2$) és az eltolás ($-4$) megőrzi a szigorú növekedést és a teljes $\\mathbb{R}$ értékkészletet: $R_f = \\mathbb{R}$.`,
      },
      {
        text: `**2. $x$ kifejezése:**
$$
y = 2\\log_3(x + 1) - 4 \\iff \\log_3(x + 1) = \\frac{y + 4}{2} \\iff x + 1 = 3^{\\frac{y + 4}{2}} \\iff x = 3^{\\frac{y + 4}{2}} - 1.
$$`,
      },
      {
        text: `**3. Változócsere és ellenőrzés:** $f^{-1}(x) = 3^{\\frac{x + 4}{2}} - 1$, $D_{f^{-1}} = \\mathbb{R}$, $R_{f^{-1}} = (-1; +\\infty)$.
Próba: $f\\bigl(f^{-1}(x)\\bigr) = 2\\log_3\\!\\left(3^{\\frac{x + 4}{2}} - 1 + 1\\right) - 4 = 2 \\cdot \\frac{x + 4}{2} - 4 = x + 4 - 4 = x$.`,
      },
    ],
    answer: `$f^{-1}(x) = 3^{\\frac{x + 4}{2}} - 1$, $D_{f^{-1}} = \\mathbb{R}$, $R_{f^{-1}} = (-1; +\\infty)$.`,
  },

  // ── Fixpontok, egyenletek és kompozíció inverze ────────────
  { type: 'section', title: 'Fixpontok, egyenletek és kompozíció inverze' },
  {
    type: 'example',
    title: 'Az f(x) = f⁻¹(x) egyenlet növekvő és öninverz függvénynél',
    difficulty: 2,
    basedOn: 'Az inverz függvény grafikonja és a fixpontok',
    problem: `Oldd meg a valós számok halmazán a következő két egyenletet!
a) $f(x) = f^{-1}(x)$, ahol $f(x) = \\sqrt{x + 6}$ ($x \\ge -6$);
b) $g(x) = g^{-1}(x)$, ahol $g(x) = \\frac{x + 3}{x - 1}$ ($x \\neq 1$).`,
    figure: <ReflectionAxisFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Mivel $f(x) = \\sqrt{x + 6}$ szigorúan növekvő, minden megoldás az $y = x$ egyenesen fekszik:
$$
f(x) = f^{-1}(x) \\iff \\sqrt{x + 6} = x.
$$
A gyök nemnegatív, ezért $x \\ge 0$ szükséges. Négyzetre emelve:
$$
x + 6 = x^2 \\iff x^2 - x - 6 = 0 \\iff (x - 3)(x + 2) = 0.
$$
Az $x = -2$ hamis gyök ($-2 < 0$), az $x = 3$ valódi gyök ($\\sqrt{9} = 3$). Az egyetlen közös pont $(3; 3)$.`,
      },
      {
        text: `**b)** Határozzuk meg $g^{-1}(x)$-et! Az $y(x - 1) = x + 3$ egyenletből $x(y - 1) = y + 3 \\iff x = \\frac{y + 3}{y - 1}$, tehát:
$$
g^{-1}(x) = \\frac{x + 3}{x - 1} = g(x) \\qquad (x \\neq 1).
$$
Mivel $g$ önmaga inverze (és az ágain szigorúan csökkenő!), a $g(x) = g^{-1}(x)$ egyenletnek **minden** $x \\in \\mathbb{R} \\setminus \\{1\\}$ megoldása — nem csak az $y = x$-en lévő $x = -1$ és $x = 3$ fixpontok!`,
      },
    ],
    answer: `a) $x = 3$; b) minden $x \\in \\mathbb{R} \\setminus \\{1\\}$.`,
  },
  {
    type: 'example',
    title: 'Kompozíció inverze kétféleképpen (zokni–cipő szabály)',
    difficulty: 3,
    basedOn: 'Összetett és inverz függvények kapcsolata',
    problem: `Legyen $f(x) = 2x - 3$ ($x \\in \\mathbb{R}$) és $g(x) = \\frac{1}{x + 1}$ ($x \\neq -1$). Határozd meg az $(f \\circ g)^{-1}(x)$ függvényt és értelmezési tartományát a $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$ szabály segítségével, majd ellenőrizd közvetlen invertálással!`,
    steps: [
      {
        text: `**1. Külön-külön invertálunk:**
- $f(x) = 2x - 3 \\implies f^{-1}(x) = \\frac{x + 3}{2}$ ($D_{f^{-1}} = \\mathbb{R}$).
- $y = \\frac{1}{x + 1} \\iff x + 1 = \\frac{1}{y} \\iff x = \\frac{1}{y} - 1 \\implies g^{-1}(x) = \\frac{1}{x} - 1$ ($D_{g^{-1}} = \\mathbb{R} \\setminus \\{0\\}$).`,
      },
      {
        text: `**2. Alkalmazzuk a zokni–cipő szabályt:**
$$
(f \\circ g)^{-1}(x) = (g^{-1} \\circ f^{-1})(x) = g^{-1}\\!\\left(\\frac{x + 3}{2}\\right) = \\frac{2}{x + 3} - 1 = \\frac{2 - (x + 3)}{x + 3} = \\frac{-x - 1}{x + 3}.
$$
Értelmezési tartomány: $f^{-1}(x) \\neq 0 \\iff \\frac{x + 3}{2} \\neq 0 \\iff x \\neq -3$, tehát $D_{(f \\circ g)^{-1}} = \\mathbb{R} \\setminus \\{-3\\}$.`,
      },
      {
        text: `**3. Ellenőrzés közvetlen invertálással:** előbb $(f \\circ g)(x) = \\frac{2}{x + 1} - 3 = \\frac{-3x - 1}{x + 1}$ ($x \\neq -1$). Innen $y(x + 1) = -3x - 1 \\iff x(y + 3) = -y - 1 \\iff x = \\frac{-y - 1}{y + 3}$ ($y \\neq -3$). Pontosan ugyanazt kaptuk!`,
      },
    ],
    answer: `$(f \\circ g)^{-1}(x) = \\frac{-x - 1}{x + 3}$, $D = \\mathbb{R} \\setminus \\{-3\\}$.`,
  },
  {
    type: 'example',
    title: 'Inverz értékek és fixpont harmadfokú függvénynél (képlet nélkül)',
    difficulty: 3,
    basedOn: 'Az inverz függvény grafikonja és a fixpontok',
    problem: `Adott az $f(x) = x^3 + 2x - 2$ ($x \\in \\mathbb{R}$) függvény.
a) Igazold, hogy $f$ invertálható a teljes $\\mathbb{R}$-en!
b) Számítsd ki az $f^{-1}(-2)$ és $f^{-1}(10)$ értékeket!
c) Oldd meg az $f(x) = f^{-1}(x)$ egyenletet a valós számok halmazán!`,
    steps: [
      {
        text: `**a)** Az $x \\mapsto x^3$ és az $x \\mapsto 2x - 2$ függvény is szigorúan növekvő $\\mathbb{R}$-en, ezért összegük, $f(x) = x^3 + 2x - 2$ is **szigorúan növekvő** $\\mathbb{R}$-en (és értékkészlete $\\mathbb{R}$). Így $f$ kölcsönösen egyértelmű, tehát invertálható.`,
      },
      {
        text: `**b)** Képlet nélkül, definícióból keressük az egyetlen megoldást (a szigorú monotonitás miatt minden értéket legfeljebb egyszer vesz fel):
- $f(0) = 0 + 0 - 2 = -2 \\implies f^{-1}(-2) = 0$.
- $f(2) = 8 + 4 - 2 = 10 \\implies f^{-1}(10) = 2$.`,
      },
      {
        text: `**c)** Mivel $f$ szigorúan növekvő, $f(x) = f^{-1}(x) \\iff f(x) = x$:
$$
x^3 + 2x - 2 = x \\iff x^3 + x - 2 = 0.
$$
Az $x = 1$ gyök ($1 + 1 - 2 = 0$), kiemelve $(x - 1)$-et:
$$
(x - 1)(x^2 + x + 2) = 0.
$$
A másodfokú tényező diszkriminánsa $D = 1^2 - 4 \\cdot 1 \\cdot 2 = -7 < 0$, így nincs több valós gyök. Az egyetlen megoldás $x = 1$.`,
      },
    ],
    answer: `a) Szigorúan növekvő $\\mathbb{R}$-en; b) $f^{-1}(-2) = 0$, $f^{-1}(10) = 2$; c) $x = 1$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus érettségi hibák' },
  {
    type: 'mistake',
    title: 'f⁻¹(x) összekeverése a reciprokkal',
    wrong: `Ha $f(x) = 3x - 6$, akkor $f^{-1}(x) = \\frac{1}{3x - 6}$.`,
    why: `A függvényeknél a felső $-1$ index **soha nem** hatványozás (reciprok), hanem az inverz hozzárendelés jele.`,
    right: `Az $y = 3x - 6$ egyenletből $x = \\frac{y + 6}{3}$, tehát $f^{-1}(x) = \\frac{x + 6}{3}$. (Ellenőrzés: $f\\!\\left(\\frac{x + 6}{3}\\right) = x$.)`,
  },
  {
    type: 'mistake',
    title: '(f ∘ g)(x) felcserélése (g ∘ f)(x)-szel',
    wrong: `Ha $f(x) = x^2$ és $g(x) = x + 3$, akkor $(f \\circ g)(x) = g(f(x)) = x^2 + 3$.`,
    why: `A kompozíciót **jobbról balra** kell olvasni: $(f \\circ g)(x) = f(g(x))$, tehát először $g$ hat, és csak utána $f$.`,
    right: `$(f \\circ g)(x) = f(g(x)) = f(x + 3) = (x + 3)^2$.`,
  },
  {
    type: 'mistake',
    title: 'Négyzetfüggvény inverzénél ±√x írása függvényként',
    wrong: `Az $f(x) = x^2 - 1$ ($x \\le 0$) függvény inverze $f^{-1}(x) = \\pm\\sqrt{x + 1}$.`,
    why: `A $\\pm$ két különböző értéket rendel egyetlen bemenethez, így **nem is függvény**! Mindig a szűkített $D_f = R_{f^{-1}}$ tartomány dönti el az egyetlen helyes előjelet.`,
    right: `Mivel $D_f = (-\\infty; 0]$, az inverz értéke nempozitív: $f^{-1}(x) = -\\sqrt{x + 1}$ ($x \\ge -1$).`,
  },
  {
    type: 'mistake',
    title: 'Az inverz értelmezési tartományának elhagyása',
    wrong: `Az $f(x) = \\sqrt{x - 2}$ ($x \\ge 2$) inverze $f^{-1}(x) = x^2 + 2$ minden valós $x$-re.`,
    why: `Az $x^2 + 2$ a teljes $\\mathbb{R}$-en nem is kölcsönösen egyértelmű! Az inverz értelmezési tartománya kötelezően $D_{f^{-1}} = R_f = [0; +\\infty)$.`,
    right: `$f^{-1}(x) = x^2 + 2$, **ahol $D_{f^{-1}} = [0; +\\infty)$** (és $R_{f^{-1}} = [2; +\\infty)$).`,
  },
  {
    type: 'mistake',
    title: 'f(x) = f⁻¹(x) leszűkítése kizárólag az f(x) = x egyenletre',
    wrong: `Az $f(x) = \\frac{4}{x}$ ($x > 0$) függvénynél $f(x) = f^{-1}(x) \\iff \\frac{4}{x} = x \\implies x = 2$ az egyetlen megoldás.`,
    why: `Az „$f(x) = f^{-1}(x) \\iff f(x) = x$” ekvivalencia **csak szigorúan növekvő** függvényre igaz! A $\\frac{4}{x}$ ($x > 0$) szigorúan **csökkenő** és önmaga inverze.`,
    right: `Mivel $f^{-1}(x) = \\frac{4}{x} = f(x)$, az $f(x) = f^{-1}(x)$ egyenletnek **minden** $x > 0$ valós szám megoldása!`,
  },

  // ── Emelt érettségi feladatok pontozással ─────────────────
  { type: 'section', title: 'Így jöhet az emelt érettségin' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Logaritmusos és másodfokú kompozíció',
    points: 12,
    problem: `Adott az $f(x) = \\log_2(x - 1)$ és a $g(x) = x^2 - 2x + 2$ függvény a legbővebb valós értelmezési tartományán.
a) Határozd meg az $(f \\circ g)(x)$ összetett függvény képletét és legbővebb értelmezési tartományát!
b) Oldd meg a valós számok halmazán az $(f \\circ g)(x) = 2$ egyenletet!
c) Határozd meg az $f^{-1}$ inverz függvény képletét, értelmezési tartományát és értékkészletét, majd oldd meg az $f^{-1}(x) = 9$ egyenletet!`,
    steps: [
      {
        text: `**a)** $D_g = \\mathbb{R}$ és $D_f = (1; +\\infty)$. A kompozíció képlete:
$$
(f \\circ g)(x) = \\log_2\\bigl((x^2 - 2x + 2) - 1\\bigr) = \\log_2(x^2 - 2x + 1) = \\log_2\\bigl((x - 1)^2\\bigr).
$$
Külső kikötés: $(x - 1)^2 > 0 \\iff x \\neq 1$. Tehát $D_{f \\circ g} = \\mathbb{R} \\setminus \\{1\\}$.`,
      },
      {
        text: `**b)** Az egyenlet a $D_{f \\circ g} = \\mathbb{R} \\setminus \\{1\\}$ halmazon:
$$
\\log_2\\bigl((x - 1)^2\\bigr) = 2 \\iff (x - 1)^2 = 2^2 = 4 \\iff |x - 1| = 2.
$$
Innen $x - 1 = 2 \\implies x_1 = 3$, illetve $x - 1 = -2 \\implies x_2 = -1$. Mindkettő eleme $D_{f \\circ g}$-nek.
Ellenőrzés: $g(3) = 5 \\implies f(5) = \\log_2 4 = 2$; $g(-1) = 5 \\implies f(5) = 2$.`,
      },
      {
        text: `**c)** Az $f(x) = \\log_2(x - 1)$ szigorúan növekvő $D_f = (1; +\\infty)$-en, $R_f = \\mathbb{R}$.
Az $y = \\log_2(x - 1)$ egyenletből $x - 1 = 2^y \\iff x = 2^y + 1$, tehát:
$$
f^{-1}(x) = 2^x + 1, \\qquad D_{f^{-1}} = \\mathbb{R}, \\qquad R_{f^{-1}} = (1; +\\infty).
$$
(Próba: $f(f^{-1}(x)) = \\log_2(2^x + 1 - 1) = \\log_2(2^x) = x$.)
Az egyenlet: $2^x + 1 = 9 \\iff 2^x = 8 \\iff x = 3$.`,
      },
    ],
    answer: `a) $(f \\circ g)(x) = \\log_2((x - 1)^2)$, $D_{f \\circ g} = \\mathbb{R} \\setminus \\{1\\}$; b) $x_1 = 3$, $x_2 = -1$; c) $f^{-1}(x) = 2^x + 1$ ($D = \\mathbb{R}$, $R = (1; +\\infty)$), $x = 3$.`,
    scoring: [
      'a) Kompozíció helyes felírása és egyszerűsítése: 1 pont; belső és külső kikötés, $D_{f \\circ g} = \\mathbb{R} \\setminus \\{1\\}$: 2 pont.',
      'b) Logaritmus definíciójának alkalmazása ($(x - 1)^2 = 4$): 2 pont; mindkét gyök ($3$ és $-1$) megtalálása: 2 pont; kikötés / ellenőrzés: 1 pont.',
      'c) $f^{-1}(x) = 2^x + 1$ levezetése: 2 pont; $D_{f^{-1}}$ és $R_{f^{-1}}$ megadása: 1 pont; $f^{-1}(x) = 9$ megoldása ($x = 3$): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Törtlineáris függvény inverze és közös pontjai',
    points: 14,
    problem: `Tekintsük az $f(x) = \\frac{2x + 4}{x - 1}$ ($x \\in \\mathbb{R} \\setminus \\{1\\}$) függvényt!
a) Igazold, hogy $f$ kölcsönösen egyértelmű, és határozd meg az értékkészletét!
b) Határozd meg az $f^{-1}$ inverz függvény képletét, értelmezési tartományát és értékkészletét, majd ellenőrizd a képletet!
c) Határozd meg $f$ és $f^{-1}$ grafikonjának összes közös pontját!`,
    steps: [
      {
        text: `**a)** Ha $f(x_1) = f(x_2)$ ($x_1, x_2 \\neq 1$), akkor $(2x_1 + 4)(x_2 - 1) = (2x_2 + 4)(x_1 - 1)$, amiből $2x_1 x_2 - 2x_1 + 4x_2 - 4 = 2x_1 x_2 - 2x_2 + 4x_1 - 4 \\iff 6x_2 = 6x_1 \\iff x_1 = x_2$. Tehát $f$ kölcsönösen egyértelmű.
Alakítsuk át: $f(x) = \\frac{2(x - 1) + 6}{x - 1} = 2 + \\frac{6}{x - 1}$. Mivel $\\frac{6}{x - 1}$ minden $0$-tól különböző valós értéket felvesz, $R_f = \\mathbb{R} \\setminus \\{2\\}$.`,
      },
      {
        text: `**b)** Az $y = \\frac{2x + 4}{x - 1}$ egyenletből:
$$
y(x - 1) = 2x + 4 \\iff x(y - 2) = y + 4 \\iff x = \\frac{y + 4}{y - 2} \\qquad (y \\neq 2).
$$
Változócsere után $f^{-1}(x) = \\frac{x + 4}{x - 2}$, $D_{f^{-1}} = \\mathbb{R} \\setminus \\{2\\}$, $R_{f^{-1}} = \\mathbb{R} \\setminus \\{1\\}$.
Ellenőrzés:
$$
f\\bigl(f^{-1}(x)\\bigr) = \\frac{2 \\cdot \\frac{x + 4}{x - 2} + 4}{\\frac{x + 4}{x - 2} - 1} = \\frac{2x + 8 + 4x - 8}{x + 4 - x + 2} = \\frac{6x}{6} = x.
$$`,
      },
      {
        text: `**c)** A közös pontok abszcisszáira $x \\in D_f \\cap D_{f^{-1}} = \\mathbb{R} \\setminus \\{1; 2\\}$ és $f(x) = f^{-1}(x)$:
$$
\\frac{2x + 4}{x - 1} = \\frac{x + 4}{x - 2} \\iff (2x + 4)(x - 2) = (x + 4)(x - 1).
$$
Rendezve:
$$
2x^2 - 8 = x^2 + 3x - 4 \\iff x^2 - 3x - 4 = 0 \\iff (x - 4)(x + 1) = 0.
$$
Innen $x_1 = 4$ ($f(4) = \\frac{12}{3} = 4$) és $x_2 = -1$ ($f(-1) = \\frac{2}{-2} = -1$). Mindkettő eleme $\\mathbb{R} \\setminus \\{1; 2\\}$-nek. A két közös pont: $(4; 4)$ és $(-1; -1)$.`,
      },
    ],
    answer: `a) Kölcsönösen egyértelmű, $R_f = \\mathbb{R} \\setminus \\{2\\}$; b) $f^{-1}(x) = \\frac{x + 4}{x - 2}$ ($D = \\mathbb{R} \\setminus \\{2\\}$, $R = \\mathbb{R} \\setminus \\{1\\}$); c) $(4; 4)$ és $(-1; -1)$.`,
    scoring: [
      'a) Kölcsönösen egyértelműség igazolása: 2 pont; értékkészlet ($\\mathbb{R} \\setminus \\{2\\}$) indoklással: 2 pont.',
      'b) $x$ kifejezése és $f^{-1}(x) = \\frac{x + 4}{x - 2}$: 3 pont; $D_{f^{-1}}$, $R_{f^{-1}}$ megadása: 1 pont; $f(f^{-1}(x)) = x$ ellenőrzés: 1 pont.',
      'c) Kikötések ($x \\neq 1, 2$) és az $f(x) = f^{-1}(x)$ egyenlet felírása: 1 pont; rendezés $x^2 - 3x - 4 = 0$ alakra: 2 pont; gyökök és a két pont koordinátáinak megadása: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Szűkített parabola, fixpontok és összetett inverz',
    points: 15,
    problem: `Legyen $f\\colon [2; +\\infty) \\to \\mathbb{R}$, $f(x) = x^2 - 4x + 6$ és $g\\colon \\mathbb{R} \\to \\mathbb{R}$, $g(x) = 2x - 1$.
a) Határozd meg $f$ értékkészletét, indokold az invertálhatóságát, és add meg $f^{-1}$ képletét, értelmezési tartományát és értékkészletét!
b) Oldd meg az $f(x) = f^{-1}(x)$ egyenletet!
c) Határozd meg a $h = g \\circ f$ összetett függvény képletét ($D_h = [2; +\\infty)$), értékkészletét és $h^{-1}(x)$ inverzét!`,
    steps: [
      {
        text: `**a)** $f(x) = (x - 2)^2 + 2$. A $[2; +\\infty)$ tartományon $f$ szigorúan növekvő, ezért invertálható, értékkészlete $R_f = [2; +\\infty)$.
Az $y = (x - 2)^2 + 2$ egyenletből $(x - 2)^2 = y - 2$. Mivel $x \\ge 2$, $x - 2 \\ge 0$, így $x = 2 + \\sqrt{y - 2}$.
Tehát $f^{-1}(x) = 2 + \\sqrt{x - 2}$, $D_{f^{-1}} = [2; +\\infty)$, $R_{f^{-1}} = [2; +\\infty)$. (Próba: $(2 + \\sqrt{x - 2} - 2)^2 + 2 = x$.)`,
      },
      {
        text: `**b)** Mivel $f$ szigorúan növekvő $[2; +\\infty)$-en, az $f(x) = f^{-1}(x)$ egyenlet ekvivalens az $f(x) = x$ egyenlettel ($x \\ge 2$):
$$
x^2 - 4x + 6 = x \\iff x^2 - 5x + 6 = 0 \\iff (x - 2)(x - 3) = 0.
$$
Mindkét gyök ($x_1 = 2$ és $x_2 = 3$) eleme a $[2; +\\infty)$ értelmezési tartománynak. (Ellenőrzés: $f(2) = 2 = f^{-1}(2)$ és $f(3) = 3 = f^{-1}(3)$.)`,
      },
      {
        text: `**c)** A kompozíció képlete:
$$
h(x) = (g \\circ f)(x) = 2(x^2 - 4x + 6) - 1 = 2(x - 2)^2 + 3 \\qquad (x \\ge 2).
$$
Mivel $(x - 2)^2 \\ge 0$, ezért $R_h = [3; +\\infty)$.
A $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$ szabállyal (ahol $g^{-1}(x) = \\frac{x + 1}{2}$):
$$
h^{-1}(x) = f^{-1}\\!\\left(\\frac{x + 1}{2}\\right) = 2 + \\sqrt{\\frac{x + 1}{2} - 2} = 2 + \\sqrt{\\frac{x - 3}{2}} \\qquad (D_{h^{-1}} = [3; +\\infty),\\; R_{h^{-1}} = [2; +\\infty)).
$$
Ellenőrzés: $h\\bigl(h^{-1}(x)\\bigr) = 2\\!\\left(2 + \\sqrt{\\frac{x - 3}{2}} - 2\\right)^2 + 3 = 2 \\cdot \\frac{x - 3}{2} + 3 = x$.`,
      },
    ],
    answer: `a) $R_f = [2; +\\infty)$, $f^{-1}(x) = 2 + \\sqrt{x - 2}$ ($D = R = [2; +\\infty)$); b) $x_1 = 2$, $x_2 = 3$; c) $h(x) = 2(x - 2)^2 + 3$, $R_h = [3; +\\infty)$, $h^{-1}(x) = 2 + \\sqrt{\\frac{x - 3}{2}}$ ($x \\ge 3$).`,
    scoring: [
      'a) Teljes négyzet és szigorú monotonitás + $R_f = [2; +\\infty)$: 2 pont; $f^{-1}(x) = 2 + \\sqrt{x - 2}$ (helyes előjel indoklással): 2 pont; $D_{f^{-1}}, R_{f^{-1}}$: 1 pont.',
      'b) Szigorú növekedés miatti $f(x) = x$ redukció indoklása: 2 pont; másodfokú egyenlet megoldása ($2$ és $3$): 2 pont; tartományba tartozás ellenőrzése: 1 pont.',
      'c) $h(x)$ képlete és $R_h = [3; +\\infty)$: 2 pont; $h^{-1}(x) = 2 + \\sqrt{\\frac{x - 3}{2}}$ levezetése: 2 pont; $D_{h^{-1}} = [3; +\\infty)$ és ellenőrzés: 1 pont.',
    ],
  },
];
