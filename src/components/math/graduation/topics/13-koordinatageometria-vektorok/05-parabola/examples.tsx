import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ParabolaCircleIntersectionFigure,
  ParabolaLineRelativePositionFigure,
  ParabolaLocusDefinitionFigure,
  ParabolaTangentAtPointFigure,
  ParabolicMirrorOpticalFigure,
  QuadraticToCanonicalFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.5 A parabola (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const parabolaExamples: GradLessonBlock[] = [
  // ── Ponthalmaz, kanonikus és általános alak ────────────────
  { type: 'section', title: 'Ponthalmaz, kanonikus és általános alak' },
  {
    type: 'example',
    title: 'Parabola egyenlete közvetlenül a ponthalmaz-definícióból',
    difficulty: 1,
    basedOn: 'A parabola mint ponthalmaz: fókusz, vezéregyenes és paraméter',
    problem: `Határozd meg a ponthalmaz-definíció ($PF = d(P, v)$) segítségével annak a parabolának az egyenletét, amelynek fókusza $F(2; 3)$, vezéregyenese pedig a $v: y = -1$ egyenes!`,
    figure: <ParabolaLocusDefinitionFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Távolságok felírása tetszőleges $P(x; y)$ pontra:**
$$
PF = \\sqrt{(x - 2)^2 + (y - 3)^2}, \\qquad d(P, v) = |y - (-1)| = |y + 1|.
$$`,
      },
      {
        text: `**2. Egyenlővé tétel és négyzetre emelés (mindkét oldal nemnegatív):**
$$
(x - 2)^2 + (y - 3)^2 = (y + 1)^2.
$$
Bontsuk ki az $y$-os négyzeteket:
$$
(x - 2)^2 + y^2 - 6y + 9 = y^2 + 2y + 1 \\iff (x - 2)^2 = 8y - 8 = 8(y - 1).
$$`,
      },
      {
        text: `**3. Ellenőrzés geometriailag:**
$p = d(F, v) = 3 - (-1) = 4 \\implies 2p = 8$, a tengelypont $T\\!\\left(2; \\frac{3 + (-1)}{2}\\right) = (2; 1)$, felfelé nyílik — pontosan $(x - 2)^2 = 8(y - 1)$, azaz $y = \\frac{1}{8}x^2 - \\frac{1}{2}x + \\frac{3}{2}$.`,
      },
    ],
    answer: `$(x - 2)^2 = 8(y - 1)$, általános alakban $y = \\frac{1}{8}x^2 - \\frac{1}{2}x + \\frac{3}{2}$.`,
  },
  {
    type: 'example',
    title: 'Origó tengelypontú parabola fő adatai és fókuszhúrja',
    difficulty: 1,
    basedOn: 'Origó tengelypontú parabola egyenlete',
    problem: `Adott az $x^2 = -10y$ parabola. Határozd meg a paraméterét, fókuszpontját, vezéregyenesét, valamint a fókuszponton átmenő, a tengelyre merőleges húrjának (fókuszhúrjának) hosszát!`,
    steps: [
      {
        text: `**1. Paraméter és nyílásirány:**
Az $x^2 = -2py$ kanonikus alakkal összevetve $2p = 10 \\implies p = 5$, $\\frac{p}{2} = 2{,}5$. A negatív előjel miatt a parabola **lefelé** nyílik, tengelypontja $T(0; 0)$.`,
      },
      {
        text: `**2. Fókusz és vezéregyenes:**
Lefelé nyíló parabolánál a fókusz a csúcs alatt, a vezéregyenes a csúcs felett van:
$$
F(0; -2{,}5), \\qquad v: y = 2{,}5.
$$`,
      },
      {
        text: `**3. Fókuszhúr hossza:**
Helyettesítsük be $y = -2{,}5$-öt az egyenletbe: $x^2 = -10\\cdot(-2{,}5) = 25 \\implies x = \\pm 5$. A két végpont $(-5; -2{,}5)$ és $(5; -2{,}5)$, távolságuk $5 - (-5) = 10 = 2p$.`,
      },
    ],
    answer: `$p = 5$, $F(0; -2{,}5)$, $v: y = 2{,}5$, fókuszhúr hossza $10$.`,
  },
  {
    type: 'example',
    title: 'Eltolt parabola adatainak leolvasása kanonikus alakból',
    difficulty: 1,
    basedOn: 'Eltolt, y-tengellyel párhuzamos tengelyű parabola egyenlete',
    problem: `Határozd meg az $(x + 4)^2 = -6(y - 5)$ parabola tengelypontját, szimmetriatengelyét, paraméterét, fókuszát és vezéregyenesét!`,
    steps: [
      {
        text: `**1. Tengelypont és szimmetriatengely:**
Az $(x - u)^2 = -2p(y - v)$ alakból $u = -4$, $v = 5$, tehát $T(-4; 5)$, szimmetriatengelye $x = -4$.`,
      },
      {
        text: `**2. Paraméter és nyílásirány:**
$2p = 6 \\implies p = 3$, $\\frac{p}{2} = 1{,}5$. A mínusz jel miatt a parabola **lefelé** nyílik.`,
      },
      {
        text: `**3. Fókusz és vezéregyenes:**
$$
F(-4;\\; 5 - 1{,}5) = (-4;\\; 3{,}5), \\qquad v: y = 5 + 1{,}5 = 6{,}5.
$$`,
      },
    ],
    answer: `$T(-4; 5)$, tengely: $x = -4$, $p = 3$, $F(-4; 3{,}5)$, $v: y = 6{,}5$.`,
  },
  {
    type: 'example',
    title: 'Általános másodfokú egyenlet átalakítása teljes négyzetté',
    difficulty: 2,
    basedOn: 'Általános másodfokú alak és teljes négyzetté alakítás',
    problem: `Írd fel kanonikus alakban az $y = \\frac{1}{4}x^2 - x + 2$ parabolát, majd add meg a tengelypontját, paraméterét, fókuszát és vezéregyenesét!`,
    figure: <QuadraticToCanonicalFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. A főegyüttható ($a = \\frac{1}{4}$) kiemelése az $x$-es tagokból:**
$$
y = \\frac{1}{4}(x^2 - 4x) + 2 = \\frac{1}{4}\\bigl((x - 2)^2 - 4\\bigr) + 2 = \\frac{1}{4}(x - 2)^2 - 1 + 2 = \\frac{1}{4}(x - 2)^2 + 1.
$$`,
      },
      {
        text: `**2. Átrendezés kanonikus alakra:**
$$
y - 1 = \\frac{1}{4}(x - 2)^2 \\iff (x - 2)^2 = 4(y - 1).
$$`,
      },
      {
        text: `**3. Adatok leolvasása:**
$T(2; 1)$, felfelé nyílik, $2p = 4 \\implies p = 2$, $\\frac{p}{2} = 1$.
Innen $F(2; 1 + 1) = (2; 2)$ és $v: y = 1 - 1 = 0$ (az $x$-tengely).`,
      },
    ],
    answer: `$(x - 2)^2 = 4(y - 1)$, $T(2; 1)$, $p = 2$, $F(2; 2)$, $v: y = 0$.`,
  },
  {
    type: 'example',
    title: 'Parabola egyenlete tengelypontból és egy pontból',
    difficulty: 2,
    basedOn: 'Parabola egyenletének felírása különböző adatokból',
    problem: `Egy $y$-tengellyel párhuzamos tengelyű parabola tengelypontja $T(3; -2)$, és áthalad az $A(7; 2)$ ponton. Írd fel a parabola egyenletét, és határozd meg a fókuszpontját!`,
    steps: [
      {
        text: `**1. Behelyettesítés az $y = a(x - u)^2 + v$ alakba:**
$T(3; -2)$ miatt $y = a(x - 3)^2 - 2$. Mivel $A(7; 2)$ rajta van:
$$
2 = a(7 - 3)^2 - 2 \\iff 4 = 16a \\iff a = \\frac{1}{4}.
$$`,
      },
      {
        text: `**2. Kanonikus alak és paraméter:**
$$
y + 2 = \\frac{1}{4}(x - 3)^2 \\iff (x - 3)^2 = 4(y + 2).
$$
Innen $2p = 4 \\implies p = 2$, $\\frac{p}{2} = 1$, és $a > 0$ miatt felfelé nyílik.`,
      },
      {
        text: `**3. Fókuszpont:**
$F(3; -2 + 1) = (3; -1)$.`,
      },
    ],
    answer: `$(x - 3)^2 = 4(y + 2)$ (azaz $y = \\frac{1}{4}x^2 - \\frac{3}{2}x + \\frac{1}{4}$), $F(3; -1)$.`,
  },

  // ── Egyenesek, érintők, kör és alkalmazások ────────────────
  { type: 'section', title: 'Egyenesek, érintők, kör és alkalmazások' },
  {
    type: 'example',
    title: 'Paraméteres egyenes és parabola kölcsönös helyzete',
    difficulty: 2,
    basedOn: 'Parabola és egyenes kölcsönös helyzete',
    problem: `Adott az $y = x^2 - 4x + 5$ parabola és az $e_k: y = 2x + k$ ($k \\in \\mathbb{R}$) egyenescsalád. Mely $k$ értékekre metszi, érinti, illetve nem metszi az egyenes a parabolát? Érintés esetén add meg az érintési pont koordinátáit!`,
    figure: <ParabolaLineRelativePositionFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Egyenletrendszer és másodfokú egyenlet:**
$$
x^2 - 4x + 5 = 2x + k \\iff x^2 - 6x + (5 - k) = 0.
$$`,
      },
      {
        text: `**2. Diszkrimináns vizsgálata:**
$$
D = (-6)^2 - 4\\cdot 1\\cdot(5 - k) = 36 - 20 + 4k = 16 + 4k = 4(k + 4).
$$
- **$D > 0 \\iff k > -4$:** két metszéspont (metsző egyenes).
- **$D = 0 \\iff k = -4$:** érintő egyenes.
- **$D < 0 \\iff k < -4$:** nincs közös pont.`,
      },
      {
        text: `**3. Érintési pont ($k = -4$ esetén):**
$x^2 - 6x + 9 = 0 \\iff (x - 3)^2 = 0 \\implies x_0 = 3$, $y_0 = 2\\cdot 3 - 4 = 2$. Tehát $P_0(3; 2)$.`,
      },
    ],
    answer: `$k > -4$: metsző; $k = -4$: érintő, érintési pont $P_0(3; 2)$; $k < -4$: nincs közös pont.`,
  },
  {
    type: 'example',
    title: 'Érintő egyenlete adott pontban két módszerrel',
    difficulty: 2,
    basedOn: 'A parabola érintőjének egyenlete adott pontban',
    problem: `Írd fel az $x^2 = 8y$ parabola $P_0(4; 2)$ pontjában húzott érintőjének egyenletét, majd számítsd ki az érintő és a koordinátatengelyek által bezárt háromszög területét!`,
    figure: <ParabolaTangentAtPointFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Ellenőrzés, hogy $P_0$ a parabolán van-e:**
$4^2 = 16 = 8\\cdot 2$ — igen, $P_0$ a parabola pontja.`,
      },
      {
        text: `**2. Érintő egyenlete (kanonikus képlettel és deriválttal is):**
- *Kanonikus képlet* ($2p = 8 \\implies p = 4$): $x_0 x = p(y + y_0) \\implies 4x = 4(y + 2) \\iff y = x - 2$.
- *Deriválttal*: $y = \\frac{1}{8}x^2 \\implies y'(x) = \\frac{1}{4}x$, $m = y'(4) = 1$, így $y - 2 = 1\\cdot(x - 4) \\iff y = x - 2$.`,
      },
      {
        text: `**3. Tengelymetszetek és terület:**
Az $y = x - 2$ egyenes tengelymetszetei: $A(2; 0)$ és $B(0; -2)$. A derékszögű $OAB$ háromszög területe:
$$
T = \\frac{2\\cdot 2}{2} = 2\\text{ területegység.}
$$`,
      },
    ],
    answer: `Az érintő egyenlete $y = x - 2$, a tengelyekkel bezárt háromszög területe $T = 2$.`,
  },
  {
    type: 'example',
    title: 'Külső pontból a parabolához húzott érintők',
    difficulty: 3,
    basedOn: 'A parabola érintőjének egyenlete adott pontban',
    problem: `Írd fel a $Q(1; -3)$ pontból az $y = x^2$ parabolához húzható érintők egyenletét!`,
    steps: [
      {
        text: `**1. Külső pont ellenőrzése:**
$x = 1$ esetén $y = 1^2 = 1 \\neq -3$, tehát $Q(1; -3)$ külső pont (a parabola alatt van), így két érintő létezik.`,
      },
      {
        text: `**2. A $Q$-n átmenő, $m$ meredekségű egyenesek és érintési feltétel ($D = 0$):**
$y - (-3) = m(x - 1) \\iff y = mx - m - 3$.
Helyettesítsük az $y = x^2$ egyenletbe:
$$
x^2 - mx + (m + 3) = 0.
$$
Érintéshez $D = 0$:
$$
D = m^2 - 4(m + 3) = m^2 - 4m - 12 = (m - 6)(m + 2) = 0.
$$
Innen $m_1 = 6$ és $m_2 = -2$.`,
      },
      {
        text: `**3. A két érintő egyenlete:**
- $m_1 = 6$: $y = 6x - 9$ (érintési pont: $x_1 = 3 \\implies (3; 9)$).
- $m_2 = -2$: $y = -2x - 1$ (érintési pont: $x_2 = -1 \\implies (-1; 1)$).`,
      },
    ],
    answer: `A két érintő: $y = 6x - 9$ és $y = -2x - 1$.`,
  },
  {
    type: 'example',
    title: 'Parabola és kör közös pontjai',
    difficulty: 2,
    basedOn: 'Parabola és kör, két parabola, paraméteres feladatok',
    problem: `Határozd meg az $x^2 = 2y$ parabola és az $x^2 + (y - 2)^2 = 4$ kör összes közös pontját!`,
    figure: <ParabolaCircleIntersectionFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Behelyettesítés ($x^2 = 2y$ a kör egyenletébe):**
$$
2y + (y - 2)^2 = 4 \\iff 2y + y^2 - 4y + 4 = 4 \\iff y^2 - 2y = 0 \\iff y(y - 2) = 0.
$$
Innen $y_1 = 0$ és $y_2 = 2$.`,
      },
      {
        text: `**2. Szűrés ($y \\ge 0$) és az $x$-koordináták meghatározása:**
Mindkét gyök nemnegatív:
- $y_1 = 0 \\implies x^2 = 0 \\implies x = 0 \\implies O(0; 0)$ (közös vízszintes érintőjük az $x$-tengely!).
- $y_2 = 2 \\implies x^2 = 4 \\implies x = \\pm 2 \\implies A(-2; 2)$ és $B(2; 2)$.`,
      },
    ],
    answer: `A három közös pont: $O(0; 0)$, $A(-2; 2)$ és $B(2; 2)$.`,
  },
  {
    type: 'example',
    title: 'Parabolatükör fókuszának és mélységének kiszámítása',
    difficulty: 2,
    basedOn: 'A parabola fókuszáló tulajdonsága és gyakorlati alkalmazásai',
    problem: `Egy kör alakú parabolaantenna peremének átmérője $120\\text{ cm}$, a tükör mélysége a közepén $15\\text{ cm}$. Milyen magasan van a fókuszpontban elhelyezett vevőfej a tükör legmélyebb pontja felett?`,
    figure: <ParabolicMirrorOpticalFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Koordinátarendszer felvétele:**
A tükör keresztmetszete egy felfelé nyíló parabola, tengelypontja $T(0; 0)$, egyenlete $x^2 = 2py$.
A $120\\text{ cm}$-es átmérő fele a sugár ($60\\text{ cm}$), a mélység $15\\text{ cm}$, tehát a perem egyik pontja $P(60; 15)$.`,
      },
      {
        text: `**2. A $p$ paraméter és a fókusz magassága:**
$$
60^2 = 2p\\cdot 15 \\iff 3600 = 30p \\iff p = 120\\text{ cm}.
$$
A fókuszpont $F\\!\\left(0; \\frac{p}{2}\\right) = (0; 60)$, tehát a vevőfej $60\\text{ cm}$-rel van a tükör legmélyebb pontja felett.`,
      },
    ],
    answer: `A vevőfej $60\\text{ cm}$-rel van a tükör legmélyebb pontja felett.`,
  },

  // ── Tipikus érettségi hibák ────────────────────────────────
  { type: 'section', title: 'Tipikus érettségi hibák' },
  {
    type: 'mistake',
    title: 'A p paraméter és a p/2 félparaméter összekeverése',
    wrong: `Az $x^2 = 8y$ parabolánál $2p = 8 \\implies p = 4$, ezért a fókusz $F(0; 4)$ és a vezéregyenes $y = -4$.`,
    why: `A $p = 4$ a **fókusz és a vezéregyenes közötti teljes távolság**, nem pedig a tengelyponttól mért távolság! A tengelypont felezi ezt a szakaszt.`,
    right: `$2p = 8 \\implies p = 4 \\implies \\frac{p}{2} = 2$, ezért $F(0; 2)$ és $v: y = -2$.`,
  },
  {
    type: 'mistake',
    title: 'A főegyüttható és a paraméter kapcsolatának elrontása',
    wrong: `Az $y = 2x^2$ parabolánál $2p = 2 \\implies p = 1$.`,
    why: `A $2p$ szorzó az **$y$ oldalán** áll ($x^2 = 2py$), nem az $x^2$ oldalán! $y = 2x^2$ átrendezve $x^2 = \\frac{1}{2}y$, innen $2p = \\frac{1}{2}$.`,
    right: `Mindig használd a $p = \\frac{1}{2|a|}$ képletet: $a = 2 \\implies p = \\frac{1}{4}$, $\\frac{p}{2} = \\frac{1}{8}$.`,
  },
  {
    type: 'mistake',
    title: 'Függőleges egyenes egyetlen metszéspontjának érintésnek tekintése',
    wrong: `Ha egy egyenesnek pontosan egy közös pontja van az $y = x^2$ parabolával, akkor az egyenes biztosan érinti a parabolát.`,
    why: `Minden $x = c$ függőleges egyenesnek pontosan egy közös pontja van a parabolával ($(c; c^2)$), mégis **átmetszi** azt, mert párhuzamos a parabola tengelyével.`,
    right: `Csak **nem függőleges** ($y = mx + k$) egyenesre igaz, hogy az egyetlen közös pont ($D = 0$) érintést jelent.`,
  },
  {
    type: 'mistake',
    title: 'Lefelé nyíló parabolánál a fókusz és a vezéregyenes felcserélése',
    wrong: `Az $(x - 1)^2 = -4(y - 3)$ parabolánál $p = 2$, ezért $F(1; 3 + 1) = (1; 4)$ és $v: y = 2$.`,
    why: `A mínusz előjel miatt a parabola **lefelé** nyílik, és a fókusz mindig a parabola belsejében (itt a csúcs alatt) van!`,
    right: `Lefelé nyíló parabolánál $F\\!\\left(u; v - \\frac{p}{2}\\right) = (1; 2)$ és $v: y = v + \\frac{p}{2} = 4$.`,
  },
  {
    type: 'mistake',
    title: 'Teljes négyzetté alakításnál a főegyüttható hibás kiemelése',
    wrong: `$y = 2x^2 - 8x + 5 = 2(x^2 - 4x) + 5 = 2(x - 2)^2 - 4 + 5 = 2(x - 2)^2 + 1$.`,
    why: `A zárójelen belüli $-4$-et a kiemelt $2$-essel is meg kell szorozni ($2\\cdot(-4) = -8$), amikor kihozzuk a zárójelből!`,
    right: `$y = 2\\bigl((x - 2)^2 - 4\\bigr) + 5 = 2(x - 2)^2 - 8 + 5 = 2(x - 2)^2 - 3$.`,
  },

  // ── Emelt érettségi feladatok OH-pontozással ───────────────
  { type: 'section', title: 'Így jöhet az emelt érettségin' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Parabola egyenlete, érintő és háromszögterület',
    points: 12,
    problem: `Egy $y$-tengellyel párhuzamos tengelyű parabola fókusza $F(2; 4)$, vezéregyenese pedig a $v: y = 0$ ($x$-tengely).
a) Írd fel a parabola egyenletét kanonikus és általános ($y = ax^2 + bx + c$) alakban is!
b) Határozd meg a parabola $P_0(6; 4)$ pontjában húzott érintőjének egyenletét!
c) Számítsd ki az érintő és a két koordinátatengely által bezárt háromszög területét!`,
    steps: [
      {
        text: `**a)** Mivel $F(2; 4)$ és $v: y = 0$:
- $p = 4 - 0 = 4 \\implies 2p = 8$, a parabola felfelé nyílik.
- Tengelypont: $T\\!\\left(2; \\frac{4 + 0}{2}\\right) = (2; 2)$.
- Kanonikus alak: $(x - 2)^2 = 8(y - 2)$.
- Általános alak: $y = \\frac{1}{8}(x - 2)^2 + 2 = \\frac{1}{8}x^2 - \\frac{1}{2}x + \\frac{5}{2}$.`,
      },
      {
        text: `**b)** Ellenőrzés: $(6 - 2)^2 = 16 = 8(4 - 2)$, tehát $P_0(6; 4)$ a parabolán van.
Deriválttal: $y'(x) = \\frac{1}{4}x - \\frac{1}{2} \\implies m = y'(6) = \\frac{6}{4} - \\frac{1}{2} = 1$.
Az érintő egyenlete: $y - 4 = 1\\cdot(x - 6) \\iff y = x - 2$.`,
      },
      {
        text: `**c)** Az $y = x - 2$ érintő tengelymetszetei:
- $x$-tengellyel ($y = 0$): $A(2; 0)$;
- $y$-tengellyel ($x = 0$): $B(0; -2)$.
Az $OAB$ derékszögű háromszög befogói $OA = 2$ és $OB = 2$, így területe:
$$
T_{\\triangle OAB} = \\frac{2\\cdot 2}{2} = 2\\text{ területegység.}
$$`,
      },
    ],
    answer: `a) $(x - 2)^2 = 8(y - 2)$, $y = \\frac{1}{8}x^2 - \\frac{1}{2}x + \\frac{5}{2}$; b) $y = x - 2$; c) $T = 2$ területegység.`,
    scoring: [
      'a) $T(2; 2)$ és $p = 4$ meghatározása: 2 pont; kanonikus alak $(x - 2)^2 = 8(y - 2)$: 2 pont; általános alak $y = \\frac{1}{8}x^2 - \\frac{1}{2}x + \\frac{5}{2}$: 1 pont.',
      'b) $P_0$ rajta fekvésének ellenőrzése: 1 pont; meredekség $m = 1$ meghatározása: 2 pont; érintő egyenlete $y = x - 2$: 1 pont.',
      'c) Tengelymetszetek $A(2; 0)$ és $B(0; -2)$ meghatározása: 2 pont; derékszögű háromszög területe $T = 2$: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Parabola és kör metszése, közös érintő',
    points: 14,
    problem: `Adott a $p: y = \\frac{1}{4}x^2$ parabola és a $K(0; 3)$ középpontú, $r > 0$ sugarú $k$ kör.
a) Add meg a $p$ parabola fókuszpontját és vezéregyenesét!
b) Határozd meg a közös pontok számát $r = 3$ esetén, és add meg a közös pontok koordinátáit!
c) Mely $r > 0$ sugarak esetén érinti a $k$ kör a $p$ parabolát két szimmetrikus (nem origóbeli) pontban?`,
    steps: [
      {
        text: `**a)** $x^2 = 4y \\implies 2p = 4 \\implies p = 2$, $\\frac{p}{2} = 1$.
Felfelé nyíló, $T(0; 0)$, ezért $F(0; 1)$ és $v: y = -1$.`,
      },
      {
        text: `**b)** A kör egyenlete $x^2 + (y - 3)^2 = 9$. Behelyettesítve $x^2 = 4y$-t:
$$
4y + y^2 - 6y + 9 = 9 \\iff y^2 - 2y = 0 \\iff y(y - 2) = 0.
$$
- $y_1 = 0 \\implies x = 0 \\implies O(0; 0)$.
- $y_2 = 2 \\implies x^2 = 8 \\implies x = \\pm 2\\sqrt{2} \\implies A(-2\\sqrt{2}; 2)$ és $B(2\\sqrt{2}; 2)$.
Összesen $3$ közös pont van.`,
      },
      {
        text: `**c)** Általános $r > 0$ esetén $x^2 + (y - 3)^2 = r^2$ és $x^2 = 4y$:
$$
y^2 - 2y + (9 - r^2) = 0.
$$
Két szimmetrikus, nem origóbeli pontban akkor érintik egymást, ha ez az $y$-ra vonatkozó másodfokú egyenlet **egyetlen pozitív** ($y > 0$) kettős gyököt ad, azaz $D = 0$:
$$
D = (-2)^2 - 4(9 - r^2) = 4 - 36 + 4r^2 = 4r^2 - 32 = 0 \\iff r^2 = 8 \\iff r = 2\\sqrt{2}.
$$
Ellenőrzés: ekkor $y = 1 > 0$, és $x = \\pm 2$, a két érintési pont $(-2; 1)$ és $(2; 1)$!`,
      },
    ],
    answer: `a) $F(0; 1)$, $v: y = -1$; b) $3$ közös pont: $(0; 0)$, $(-2\\sqrt{2}; 2)$, $(2\\sqrt{2}; 2)$; c) $r = 2\\sqrt{2}$.`,
    scoring: [
      'a) $p = 2$, $F(0; 1)$ és $v: y = -1$: 3 pont.',
      'b) $x^2 = 4y$ behelyettesítése, $y(y - 2) = 0$ egyenlet: 2 pont; mindhárom közös pont pontos megadása: 3 pont.',
      'c) $y^2 - 2y + (9 - r^2) = 0$ felírása: 2 pont; $D = 0$ feltétel és $r = 2\\sqrt{2}$: 3 pont; $y = 1 > 0$ ellenőrzése: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Külső pontból húzott érintők és merőlegesség a vezéregyenesen',
    points: 15,
    problem: `Tekintsük az $x^2 = 4y$ parabolát és a $Q(1{,}5; -1)$ pontot!
a) Igazold, hogy $Q$ rajta fekszik a parabola vezéregyenesén!
b) Írd fel a $Q$ pontból a parabolához húzható két érintő egyenletét, és határozd meg az $E_1$, $E_2$ érintési pontokat!
c) Igazold, hogy a két érintő merőleges egymásra, és az $E_1 E_2$ húr átmegy a parabola fókuszpontján!`,
    steps: [
      {
        text: `**a)** $x^2 = 4y \\implies 2p = 4 \\implies p = 2$, így $F(0; 1)$ és $v: y = -1$.
Mivel $Q(1{,}5; -1)$ második koordinátája $-1$, $Q$ valóban a $v$ vezéregyenesen van.`,
      },
      {
        text: `**b)** A $Q$-n átmenő $m$ meredekségű egyenes: $y + 1 = m(x - 1{,}5) \\iff y = mx - 1{,}5m - 1$.
Behelyettesítve $x^2 = 4y$-ba:
$$
x^2 - 4mx + (6m + 4) = 0.
$$
Érintéshez $D = 0$:
$$
16m^2 - 4(6m + 4) = 0 \\iff 4m^2 - 6m - 4 = 0 \\iff 2m^2 - 3m - 2 = 0.
$$
Gyökök: $m_1 = 2$ és $m_2 = -\\frac{1}{2}$.
- $m_1 = 2$: $y = 2x - 4$, érintési pont $x_1 = 2m_1 = 4 \\implies E_1(4; 4)$.
- $m_2 = -\\frac{1}{2}$: $y = -\\frac{1}{2}x - \\frac{1}{4}$, érintési pont $x_2 = 2m_2 = -1 \\implies E_2(-1; 0{,}25)$.`,
      },
      {
        text: `**c)** Merőlegesség: $m_1\\cdot m_2 = 2\\cdot\\left(-\\frac{1}{2}\\right) = -1$, tehát a két érintő valóban merőleges!
Az $E_1(4; 4)$ és $E_2(-1; 0{,}25)$ egyenes meredeksége:
$$
m_{E_1 E_2} = \\frac{4 - 0{,}25}{4 - (-1)} = \\frac{3{,}75}{5} = 0{,}75 = \\frac{3}{4}.
$$
Az egyenes egyenlete: $y - 4 = \\frac{3}{4}(x - 4) \\iff y = \\frac{3}{4}x + 1$.
Behelyettesítve $F(0; 1)$-et: $1 = \\frac{3}{4}\\cdot 0 + 1$ — igaz, tehát az $E_1 E_2$ érintőhúr átmegy a fókuszponton!`,
      },
    ],
    answer: `a) $v: y = -1$, $Q$ rajta van; b) $y = 2x - 4$ ($E_1(4; 4)$) és $y = -\\frac{1}{2}x - \\frac{1}{4}$ ($E_2(-1; 0{,}25)$); c) $m_1 m_2 = -1$ (merőlegesek), $E_1 E_2: y = \\frac{3}{4}x + 1$ átmegy $F(0; 1)$-en.`,
    scoring: [
      'a) $F(0; 1)$ és $v: y = -1$ meghatározása, $Q \\in v$ igazolása: 2 pont.',
      'b) $y = mx - 1{,}5m - 1$ behelyettesítése és $D = 0$: 3 pont; $m_1 = 2, m_2 = -\\frac{1}{2}$: 2 pont; két érintő egyenlete és $E_1(4; 4), E_2(-1; 0{,}25)$: 4 pont.',
      'c) Merőlegesség igazolása ($m_1 m_2 = -1$): 2 pont; $E_1 E_2$ egyenlete és $F(0; 1) \\in E_1 E_2$ igazolása: 2 pont.',
    ],
  },
];
