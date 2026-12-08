import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ChainRuleOnionFigure,
  ExternalPointTangentFigure,
  PhysicsVelocityFigure,
  ProductQuotientRuleFigure,
  TangentEquationFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.2 A derivált és a deriválási szabályok (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * 10 példa + 5 tipikus hiba + 3 teljes pontozású emelt érettségi feladat.
 */
export const derivalasExamples: GradLessonBlock[] = [
  {
    type: 'text',
    body: `Az alábbi 10 kidolgozott példa végigvezet a definíciós deriválástól és a fizikai alkalmazástól az érintő egyenletén át a szorzat-, hányados- és láncszabályig, valamint a külső pontból húzott érintőkig. A példák után összegyűjtöttük az 5 leggyakoribb érettségi hibát, majd 3 teljes, OH-stílusú pontozással ellátott emelt szintű érettségi feladat következik.`,
  },

  // ── 1. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Derivált kiszámítása definícióval (differenciahányadossal)',
    difficulty: 1,
    basedOn: 'Differenciahányados és a derivált definíciója',
    problem: `Számítsd ki a definíció (a differenciahányados határértéke) segítségével az $f(x) = x^2 - 3x$ függvény deriváltját az $x_0 = 2$ helyen!`,
    steps: [
      {
        text: `Számítsuk ki a függvényértéket az $x_0 = 2$ és az $x_0 + h = 2 + h$ helyen:
$$
f(2) = 2^2 - 3 \\cdot 2 = 4 - 6 = -2,
$$
$$
f(2 + h) = (2 + h)^2 - 3(2 + h) = 4 + 4h + h^2 - 6 - 3h = h^2 + h - 2.
$$`,
      },
      {
        text: `Képezzük a differenciahányadost, majd egyszerűsítsünk $h$-val ($h \\neq 0$):
$$
\\frac{f(2 + h) - f(2)}{h} = \\frac{(h^2 + h - 2) - (-2)}{h} = \\frac{h^2 + h}{h} = \\frac{h(h + 1)}{h} = h + 1.
$$`,
      },
      {
        text: `Vegyük a $h \\to 0$ határértéket:
$$
f'(2) = \\lim_{h \\to 0} (h + 1) = 1.
$$
*(Ellenőrzés a deriválási szabállyal: $f'(x) = 2x - 3 \\implies f'(2) = 2 \\cdot 2 - 3 = 1$.)*`,
      },
    ],
    answer: `$f'(2) = 1$.`,
  },

  // ── 2. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Pillanatnyi sebesség és gyorsulás meghatározása',
    difficulty: 1,
    basedOn: 'Geometriai és fizikai jelentés, differenciálhatóság',
    problem: `Egy egyenes vonalú mozgást végző test által $t$ másodperc alatt megtett utat az $s(t) = 2t^3 - 6t^2 + 5t$ ($t \\ge 0$, $s$ méterben) függvény írja le. Határozd meg a test pillanatnyi sebességét és gyorsulását a $t = 2\\text{ s}$ időpontban, valamint azt, hogy mikor egyenlő a pillanatnyi sebesség $5\\text{ m/s}$-mal!`,
    figure: <PhysicsVelocityFigure maxWidth={480} />,
    steps: [
      {
        text: `A pillanatnyi sebesség az út–idő függvény első deriváltja:
$$
v(t) = s'(t) = 6t^2 - 12t + 5.
$$
A $t = 2\\text{ s}$ időpontban:
$$
v(2) = 6 \\cdot 2^2 - 12 \\cdot 2 + 5 = 24 - 24 + 5 = 5\\text{ m/s}.
$$`,
      },
      {
        text: `A pillanatnyi gyorsulás a sebesség deriváltja (az út második deriváltja):
$$
a(t) = v'(t) = s''(t) = 12t - 12.
$$
A $t = 2\\text{ s}$ időpontban:
$$
a(2) = 12 \\cdot 2 - 12 = 12\\text{ m/s}^2.
$$`,
      },
      {
        text: `Oldjuk meg a $v(t) = 5$ egyenletet a $t \\ge 0$ tartományon:
$$
6t^2 - 12t + 5 = 5 \\iff 6t^2 - 12t = 0 \\iff 6t(t - 2) = 0 \\implies t_1 = 0\\text{ s}, \\quad t_2 = 2\\text{ s}.
$$`,
      },
    ],
    answer: `$v(2) = 5\\text{ m/s}$, $a(2) = 12\\text{ m/s}^2$; a pillanatnyi sebesség $t = 0\\text{ s}$ és $t = 2\\text{ s}$ időpontokban $5\\text{ m/s}$.`,
  },

  // ── 3. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Érintő és normális egyenlete adott pontban',
    difficulty: 1,
    basedOn: 'Az érintő egyenlete adott pontban és adott meredekséggel',
    problem: `Írd fel az $f(x) = x^3 - 4x + 1$ függvény grafikonjához az $x_0 = 2$ abszcisszájú pontban húzott érintő és normális egyenletét!`,
    figure: <TangentEquationFigure maxWidth={480} />,
    steps: [
      {
        text: `Határozzuk meg az érintési pont $y_0$ koordinátáját:
$$
y_0 = f(2) = 2^3 - 4 \\cdot 2 + 1 = 8 - 8 + 1 = 1 \\implies P(2; 1).
$$`,
      },
      {
        text: `Deriváljuk a függvényt, és számítsuk ki az érintő meredekségét az $x_0 = 2$ helyen:
$$
f'(x) = 3x^2 - 4 \\implies m = f'(2) = 3 \\cdot 2^2 - 4 = 8.
$$`,
      },
      {
        text: `Írjuk fel az érintő egyenletét az $y - y_0 = m(x - x_0)$ képlettel:
$$
y - 1 = 8(x - 2) \\implies y = 8x - 15.
$$`,
      },
      {
        text: `A normális meredeksége $m_n = -\\frac{1}{m} = -\\frac{1}{8}$, így a normális egyenlete:
$$
y - 1 = -\\frac{1}{8}(x - 2) \\implies y = -\\frac{1}{8}x + \\frac{5}{4}.
$$`,
      },
    ],
    answer: `Az érintő egyenlete $y = 8x - 15$, a normális egyenlete $y = -\\frac{1}{8}x + \\frac{5}{4}$.`,
  },

  // ── 4. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Adott meredekségű érintő meghatározása',
    difficulty: 2,
    basedOn: 'Az érintő egyenlete adott pontban és adott meredekséggel',
    problem: `Határozd meg az $f(x) = 2\\ln x + \\frac{1}{2}x^2$ ($x > 0$) függvény grafikonjának minden olyan érintőjét, amely párhuzamos az $y = 3x - 4$ egyenessel!`,
    steps: [
      {
        text: `Két párhuzamos egyenes meredeksége megegyezik, ezért azokat az $x_0 > 0$ pontokat keressük, ahol $f'(x_0) = 3$. Deriváljuk $f$-et:
$$
f'(x) = \\frac{2}{x} + x.
$$`,
      },
      {
        text: `Oldjuk meg a $\\frac{2}{x_0} + x_0 = 3$ egyenletet ($x_0 > 0$):
$$
2 + x_0^2 = 3x_0 \\iff x_0^2 - 3x_0 + 2 = 0 \\iff (x_0 - 1)(x_0 - 2) = 0.
$$
Mindkét gyök pozitív: $x_1 = 1$ és $x_2 = 2$.`,
      },
      {
        text: `Számítsuk ki mindkét érintési pontot és érintőegyenletet:
- $x_1 = 1$: $y_1 = 2\\ln 1 + \\frac{1}{2} \\cdot 1^2 = \\frac{1}{2}$, érintő: $y - \\frac{1}{2} = 3(x - 1) \\implies y = 3x - \\frac{5}{2}$.
- $x_2 = 2$: $y_2 = 2\\ln 2 + \\frac{1}{2} \\cdot 2^2 = 2\\ln 2 + 2$, érintő: $y - (2\\ln 2 + 2) = 3(x - 2) \\implies y = 3x + 2\\ln 2 - 4$.`,
      },
    ],
    answer: `Két megfelelő érintő van: $y = 3x - \\frac{5}{2}$ (az $x_1 = 1$ helyen) és $y = 3x + 2\\ln 2 - 4$ (az $x_2 = 2$ helyen).`,
  },

  // ── 5. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Gyökök és törtek deriválása hatványalakban',
    difficulty: 1,
    basedOn: 'Összeg- és számszoros-szabály',
    problem: `Határozd meg az $f(x) = 4x^3 - 6\\sqrt{x} + \\frac{5}{x^2} - 7$ ($x > 0$) függvény első deriváltját!`,
    steps: [
      {
        text: `Írjuk át a gyökös és a törtes tagot hatványalakra:
$$
f(x) = 4x^3 - 6x^{1/2} + 5x^{-2} - 7.
$$`,
      },
      {
        text: `Alkalmazzuk tagonként a hatvány- és a konstansszoros-szabályt:
$$
f'(x) = 4 \\cdot 3x^2 - 6 \\cdot \\frac{1}{2}x^{-1/2} + 5 \\cdot (-2)x^{-3} - 0 = 12x^2 - 3x^{-1/2} - 10x^{-3}.
$$`,
      },
      {
        text: `Írjuk vissza gyökös és törtes alakba:
$$
f'(x) = 12x^2 - \\frac{3}{\\sqrt{x}} - \\frac{10}{x^3}.
$$`,
      },
    ],
    answer: `$f'(x) = 12x^2 - \\frac{3}{\\sqrt{x}} - \\frac{10}{x^3}$ ($x > 0$).`,
  },

  // ── 6. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Szorzatszabály exponenciális és logaritmusos függvénynél',
    difficulty: 2,
    basedOn: 'Szorzatszabály',
    problem: `Deriváld az alábbi két függvényt a szorzatszabály segítségével:
a) $f(x) = (x^2 + 3x) \\cdot e^x$ ($x \\in \\mathbb{R}$),
b) $g(x) = x^2 \\ln x$ ($x > 0$).`,
    figure: <ProductQuotientRuleFigure maxWidth={480} />,
    steps: [
      {
        text: `**a) rész:** Legyen $u(x) = x^2 + 3x$ ($u'(x) = 2x + 3$) és $v(x) = e^x$ ($v'(x) = e^x$). A $(uv)' = u'v + uv'$ szabály szerint:
$$
f'(x) = (2x + 3)e^x + (x^2 + 3x)e^x = (x^2 + 5x + 3)e^x.
$$`,
      },
      {
        text: `**b) rész:** Legyen $u(x) = x^2$ ($u'(x) = 2x$) és $v(x) = \\ln x$ ($v'(x) = \\frac{1}{x}$). Ekkor:
$$
g'(x) = 2x \\cdot \\ln x + x^2 \\cdot \\frac{1}{x} = 2x \\ln x + x = x(2\\ln x + 1).
$$`,
      },
    ],
    answer: `a) $f'(x) = (x^2 + 5x + 3)e^x$; b) $g'(x) = x(2\\ln x + 1)$.`,
  },

  // ── 7. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Hányadosszabály és vízszintes érintők keresése',
    difficulty: 2,
    basedOn: 'Hányadosszabály',
    problem: `Adott az $f(x) = \\frac{2x}{x^2 + 4}$ ($x \\in \\mathbb{R}$) függvény. Határozd meg $f'(x)$-et, majd add meg a grafikon azon pontjait, amelyekben az érintő vízszintes!`,
    steps: [
      {
        text: `A nevező $x^2 + 4 > 0$ minden valós $x$-re. Alkalmazzuk a hányadosszabályt $u(x) = 2x$ ($u'(x) = 2$) és $v(x) = x^2 + 4$ ($v'(x) = 2x$) tényezőkkel:
$$
f'(x) = \\frac{2(x^2 + 4) - 2x \\cdot 2x}{(x^2 + 4)^2} = \\frac{2x^2 + 8 - 4x^2}{(x^2 + 4)^2} = \\frac{8 - 2x^2}{(x^2 + 4)^2}.
$$`,
      },
      {
        text: `A vízszintes érintő feltétele $f'(x) = 0$. Mivel a nevező mindenhol pozitív, egy tört pontosan akkor $0$, ha a számlálója $0$:
$$
8 - 2x^2 = 0 \\iff x^2 = 4 \\iff x_1 = -2, \\quad x_2 = 2.
$$`,
      },
      {
        text: `Számítsuk ki a hozzájuk tartozó függvényértékeket:
$$
f(-2) = \\frac{-4}{4 + 4} = -\\frac{1}{2}, \\qquad f(2) = \\frac{4}{4 + 4} = \\frac{1}{2}.
$$`,
      },
    ],
    answer: `$f'(x) = \\frac{8 - 2x^2}{(x^2 + 4)^2}$; a vízszintes érintőjű pontok: $P_1\\left(-2; -\\frac{1}{2}\\right)$ és $P_2\\left(2; \\frac{1}{2}\\right)$.`,
  },

  // ── 8. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Láncszabály lépésről lépésre három összetett függvénynél',
    difficulty: 2,
    basedOn: 'Összetett függvény deriválása (láncszabály)',
    problem: `Határozd meg az alábbi összetett függvények deriváltját:
a) $f(x) = \\sin(3x^2 - 1)$,
b) $g(x) = \\ln(x^2 + 4x + 5)$,
c) $h(x) = \\sqrt{5 - 2x}$ ($x < \\frac{5}{2}$).`,
    figure: <ChainRuleOnionFigure maxWidth={480} />,
    steps: [
      {
        text: `**a) rész:** Külső függvény $\\sin u \\to \\cos u$, belső $u = 3x^2 - 1 \\to u' = 6x$:
$$
f'(x) = \\cos(3x^2 - 1) \\cdot 6x = 6x\\cos(3x^2 - 1).
$$`,
      },
      {
        text: `**b) rész:** Mivel $x^2 + 4x + 5 = (x + 2)^2 + 1 > 0$, a függvény minden $x \\in \\mathbb{R}$-re értelmezett. Külső $\\ln u \\to \\frac{1}{u}$, belső $u' = 2x + 4$:
$$
g'(x) = \\frac{2x + 4}{x^2 + 4x + 5}.
$$`,
      },
      {
        text: `**c) rész:** Külső $\\sqrt{u} \\to \\frac{1}{2\\sqrt{u}}$, belső $u = 5 - 2x \\to u' = -2$:
$$
h'(x) = \\frac{1}{2\\sqrt{5 - 2x}} \\cdot (-2) = -\\frac{1}{\\sqrt{5 - 2x}}.
$$`,
      },
    ],
    answer: `a) $f'(x) = 6x\\cos(3x^2 - 1)$; b) $g'(x) = \\frac{2x + 4}{x^2 + 4x + 5}$; c) $h'(x) = -\\frac{1}{\\sqrt{5 - 2x}}$.`,
  },

  // ── 9. példa ──────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Kombinált szorzat- és láncszabály, második derivált',
    difficulty: 3,
    basedOn: 'Összetett függvény deriválása (láncszabály)',
    problem: `a) Deriváld az $f(x) = x \\cdot \\sqrt{1 - x^2}$ ($|x| < 1$) függvényt, és hozd közös nevezőre!
b) Határozd meg a $g(x) = e^{2x} \\cos x$ függvény első és második deriváltját!`,
    steps: [
      {
        text: `**a) rész:** Először a szorzatszabályt alkalmazzuk, a második tényező deriválásánál pedig a láncszabályt:
$$
f'(x) = 1 \\cdot \\sqrt{1 - x^2} + x \\cdot \\frac{-2x}{2\\sqrt{1 - x^2}} = \\sqrt{1 - x^2} - \\frac{x^2}{\\sqrt{1 - x^2}}.
$$
Közös nevezőre hozva:
$$
f'(x) = \\frac{(1 - x^2) - x^2}{\\sqrt{1 - x^2}} = \\frac{1 - 2x^2}{\\sqrt{1 - x^2}}.
$$`,
      },
      {
        text: `**b) rész – első derivált:** Szorzatszabály + láncszabály ($(e^{2x})' = 2e^{2x}$):
$$
g'(x) = 2e^{2x}\\cos x + e^{2x}(-\\sin x) = e^{2x}(2\\cos x - \\sin x).
$$`,
      },
      {
        text: `**b) rész – második derivált:** A $g'(x) = e^{2x}(2\\cos x - \\sin x)$ szorzatot újra deriváljuk:
$$
g''(x) = 2e^{2x}(2\\cos x - \\sin x) + e^{2x}(-2\\sin x - \\cos x) = e^{2x}(4\\cos x - 2\\sin x - 2\\sin x - \\cos x) = e^{2x}(3\\cos x - 4\\sin x).
$$`,
      },
    ],
    answer: `a) $f'(x) = \\frac{1 - 2x^2}{\\sqrt{1 - x^2}}$; b) $g'(x) = e^{2x}(2\\cos x - \\sin x)$, $g''(x) = e^{2x}(3\\cos x - 4\\sin x)$.`,
  },

  // ── 10. példa ─────────────────────────────────────────────────
  {
    type: 'example',
    title: 'Külső pontból húzott érintők meghatározása',
    difficulty: 3,
    basedOn: 'Magasabb rendű deriváltak és külső pontból húzott érintő',
    problem: `Határozd meg a külső $A(1; -3)$ pontból az $f(x) = x^2$ parabolához húzható érintők egyenletét és az érintési pontok koordinátáit!`,
    figure: <ExternalPointTangentFigure maxWidth={480} />,
    steps: [
      {
        text: `Ellenőrizzük, hogy $A(1; -3)$ valóban külső pont: $f(1) = 1^2 = 1 \\neq -3$, tehát $A$ nincs rajta a parabolán. Jelöljük az ismeretlen érintési pontot $T(x_0; x_0^2)$-tel!`,
      },
      {
        text: `Mivel $f'(x) = 2x$, a $T$ pontbeli érintő meredeksége $m = 2x_0$, egyenlete pedig:
$$
y - x_0^2 = 2x_0(x - x_0) \\implies y = 2x_0 x - x_0^2.
$$`,
      },
      {
        text: `Az érintő átmegy az $A(1; -3)$ ponton, ezért $x = 1$ és $y = -3$ kielégíti az egyenletét:
$$
-3 = 2x_0 \\cdot 1 - x_0^2 \\iff x_0^2 - 2x_0 - 3 = 0 \\iff (x_0 - 3)(x_0 + 1) = 0.
$$
Innen $x_1 = -1$ és $x_2 = 3$.`,
      },
      {
        text: `Visszahelyettesítve megkapjuk a két érintési pontot és a két érintő egyenletét:
- $x_1 = -1$: $T_1(-1; 1)$, $e_1: y = -2x - 1$.
- $x_2 = 3$: $T_2(3; 9)$, $e_2: y = 6x - 9$.`,
      },
    ],
    answer: `A két érintési pont $T_1(-1; 1)$ és $T_2(3; 9)$, az érintők egyenletei $y = -2x - 1$ és $y = 6x - 9$.`,
  },

  // ── 5 Tipikus hiba ────────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Szorzat tényezőnkénti deriválása a szorzatszabály helyett',
    wrong: `$(x^2 \\cdot e^x)' = (x^2)' \\cdot (e^x)' = 2x \\cdot e^x$.`,
    why: `A szorzat deriváltja **NEM** a deriváltak szorzata! Ez csak az összegre és a különbségre igaz; szorzatnál mindkét tényező megváltozása külön tagot ad.`,
    right: `A szorzatszabály szerint $(x^2 \\cdot e^x)' = (x^2)'e^x + x^2(e^x)' = 2xe^x + x^2e^x = (x^2 + 2x)e^x$.`,
  },
  {
    type: 'mistake',
    title: 'Hányadosszabályban felcserélt sorrend vagy pluszjel a számlálóban',
    wrong: `$\\left(\\frac{x}{x + 1}\\right)' = \\frac{x \\cdot 1 - 1 \\cdot (x + 1)}{(x + 1)^2} = \\frac{-1}{(x + 1)^2}$ vagy $\\frac{1 \\cdot (x + 1) + x \\cdot 1}{(x + 1)^2}$.`,
    why: `A hányadosszabály számlálójában **kivonás** szerepel, és mindig a számláló deriváltjával kell kezdeni ($f'g - fg'$). Ha felcseréled a két tagot, ellentétes előjelű eredményt kapsz; ha összeadod őket, teljesen hibás lesz a számláló.`,
    right: `$\\left(\\frac{x}{x + 1}\\right)' = \\frac{1 \\cdot (x + 1) - x \\cdot 1}{(x + 1)^2} = \\frac{1}{(x + 1)^2}$.`,
  },
  {
    type: 'mistake',
    title: 'A belső derivált elfelejtése a láncszabályban',
    wrong: `$\\bigl(\\sin(2x)\\bigr)' = \\cos(2x)$ vagy $\\bigl(e^{-x}\\bigr)' = e^{-x}$.`,
    why: `Összetett függvénynél a külső függvény deriváltját **kötelező** megszorozni a belső függvény deriváltjával! Enélkül egy állandó (vagy $x$-től függő) tényező hiányzik.`,
    right: `$\\bigl(\\sin(2x)\\bigr)' = \\cos(2x) \\cdot 2 = 2\\cos(2x)$ és $\\bigl(e^{-x}\\bigr)' = e^{-x} \\cdot (-1) = -e^{-x}$.`,
  },
  {
    type: 'mistake',
    title: 'A hatvány- és az exponenciális szabály összekeverése',
    wrong: `$(2^x)' = x \\cdot 2^{x - 1}$.`,
    why: `A $(x^n)' = n x^{n-1}$ szabály csak akkor érvényes, ha a **kitevő** állandó és az **alap** a változó! A $2^x$ exponenciális függvény, ahol a változó a kitevőben áll.`,
    right: `Exponenciális függvény deriváltja: $(a^x)' = a^x \\ln a$, tehát $(2^x)' = 2^x \\ln 2$.`,
  },
  {
    type: 'mistake',
    title: 'Deriváltfüggvény beírása az érintő egyenletébe a meredekség száma helyett',
    wrong: `Az $f(x) = x^2$ görbe $x_0 = 3$ pontbeli érintője: $y - 9 = 2x(x - 3)$.`,
    why: `Az érintő egy **egyenes**, ezért a meredeksége egyetlen konkrét **szám**, mégpedig $m = f'(x_0)$. Ha $f'(x)$-et (itt $2x$-et) írsz be, másodfokú parabolát kapsz egyenes helyett!`,
    right: `Először behelyettesítjük $x_0 = 3$-at: $m = f'(3) = 2 \\cdot 3 = 6$, majd ezután írjuk fel az egyenest: $y - 9 = 6(x - 3) \\implies y = 6x - 9$.`,
  },

  // ── 3 Emelt szintű érettségi feladat ──────────────────────────
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt érettségi feladat: paraméteres polinom és merőleges érintő',
    points: 12,
    problem: `Adott az $f(x) = x^3 + ax^2 + bx + 4$ ($x \\in \\mathbb{R}$) harmadfokú függvény, ahol $a, b \\in \\mathbb{R}$ valós paraméterek.

a) Határozd meg az $a$ és $b$ értékét úgy, hogy a függvény grafikonja áthaladjon a $P(1; 2)$ ponton, és a $P$ pontban húzott érintő egyenlete $y = -2x + 4$ legyen! *(6 pont)*

b) A kapott $a = -2$, $b = -1$ értékekkel határozd meg azokat az $x_0$ helyeket, ahol az $f$ grafikonjának érintője merőleges az $y = -\\frac{1}{3}x + 1$ egyenesre, majd írd fel a pozitív abszcisszájú pontban húzott érintő egyenletét! *(6 pont)*`,
    steps: [
      {
        text: `**a) rész:** A $P(1; 2)$ pont rajta van a grafikonon, ezért $f(1) = 2$:
$$
1^3 + a \\cdot 1^2 + b \\cdot 1 + 4 = 2 \\implies a + b = -3.
$$`,
      },
      {
        text: `Deriváljuk a függvényt: $f'(x) = 3x^2 + 2ax + b$. A $P$ pontbeli érintő meredeksége $-2$, tehát $f'(1) = -2$:
$$
3 + 2a + b = -2 \\implies 2a + b = -5.
$$
A két egyenlet különbségéből: $a = -2$, innen $b = -3 - (-2) = -1$.`,
      },
      {
        text: `**b) rész:** Az $f(x) = x^3 - 2x^2 - x + 4$ deriváltja $f'(x) = 3x^2 - 4x - 1$. Az $y = -\\frac{1}{3}x + 1$ egyenesre merőleges egyenes meredeksége $m = 3$, így az $f'(x_0) = 3$ egyenletet oldjuk meg:
$$
3x_0^2 - 4x_0 - 1 = 3 \\iff 3x_0^2 - 4x_0 - 4 = 0.
$$
A megoldóképlettel: $x_0 = \\frac{4 \\pm \\sqrt{16 + 48}}{6} = \\frac{4 \\pm 8}{6}$, ahonnan $x_1 = -\\frac{2}{3}$ és $x_2 = 2$.`,
      },
      {
        text: `A pozitív abszcisszájú érintési pont $x_2 = 2$, függvényértéke:
$$
f(2) = 2^3 - 2 \\cdot 2^2 - 2 + 4 = 2.
$$
A $(2; 2)$ pontbeli $m = 3$ meredekségű érintő egyenlete:
$$
y - 2 = 3(x - 2) \\implies y = 3x - 4.
$$`,
      },
    ],
    answer: `a) $a = -2$, $b = -1$; b) $x_1 = -\\frac{2}{3}$ és $x_2 = 2$, a keresett érintő egyenlete $y = 3x - 4$.`,
    scoring: [
      `a) Az $f(1) = 2$ feltétel felírása ($a + b = -3$): **1 pont**`,
      `a) $f'(x) = 3x^2 + 2ax + b$ helyes kiszámítása: **2 pont**`,
      `a) Az $f'(1) = -2$ feltétel felírása és az egyenletrendszer megoldása ($a = -2, b = -1$): **3 pont**`,
      `b) A merőleges érintő $m = 3$ meredekségének felismerése: **1 pont**`,
      `b) A $3x_0^2 - 4x_0 - 4 = 0$ egyenlet felírása és mindkét gyök meghatározása: **3 pont**`,
      `b) $f(2) = 2$ és az érintő $y = 3x - 4$ egyenletének felírása: **2 pont**`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt érettségi feladat: exponenciális függvény érintője és háromszög területe',
    points: 14,
    problem: `Tekintsük az $f(x) = (2x - 1)e^{-x}$ ($x \\in \\mathbb{R}$) függvényt!

a) Határozd meg $f'(x)$-et és $f''(x)$-et egyszerűsített, szorzatalakú formában! *(5 pont)*

b) Írd fel a grafikon $x_0 = 0$ helyen húzott érintőjének egyenletét! *(4 pont)*

c) Számítsd ki a b) részben kapott érintő és a két koordinátatengely által közrezárt derékszögű háromszög területét! *(5 pont)*`,
    steps: [
      {
        text: `**a) rész:** Szorzat- és láncszabállyal ($(e^{-x})' = -e^{-x}$):
$$
f'(x) = 2e^{-x} + (2x - 1)(-e^{-x}) = (2 - 2x + 1)e^{-x} = (3 - 2x)e^{-x}.
$$
Újra deriválva:
$$
f''(x) = -2e^{-x} + (3 - 2x)(-e^{-x}) = (-2 - 3 + 2x)e^{-x} = (2x - 5)e^{-x}.
$$`,
      },
      {
        text: `**b) rész:** Számítsuk ki a függvényértéket és a meredekséget $x_0 = 0$-ban:
$$
f(0) = (-1)e^0 = -1, \\qquad f'(0) = 3e^0 = 3.
$$
Az érintő egyenlete:
$$
y - (-1) = 3(x - 0) \\implies y = 3x - 1.
$$`,
      },
      {
        text: `**c) rész:** Keressük meg az $y = 3x - 1$ egyenes tengelymetszeteit:
- $y$-tengelymetszet ($x = 0$): $y = -1 \\implies B(0; -1)$, hossza $1$ egység.
- $x$-tengelymetszet ($y = 0$): $3x - 1 = 0 \\implies x = \\frac{1}{3} \\implies A\\left(\\frac{1}{3}; 0\\right)$, hossza $\\frac{1}{3}$ egység.

A derékszögű háromszög területe:
$$
T = \\frac{1}{2} \\cdot \\frac{1}{3} \\cdot 1 = \\frac{1}{6}\\text{ területegység.}
$$`,
      },
    ],
    answer: `a) $f'(x) = (3 - 2x)e^{-x}$, $f''(x) = (2x - 5)e^{-x}$; b) $y = 3x - 1$; c) $T = \\frac{1}{6}$ területegység.`,
    scoring: [
      `a) $f'(x)$ helyes kiszámítása szorzat- és láncszabállyal, egyszerűsítve: **3 pont**`,
      `a) $f''(x)$ helyes kiszámítása és egyszerűsítése: **2 pont**`,
      `b) $f(0) = -1$ és $f'(0) = 3$ kiszámítása: **2 pont**`,
      `b) Az érintő $y = 3x - 1$ egyenletének felírása: **2 pont**`,
      `c) Mindkét tengelymetszet pontos meghatározása ($x = \\frac{1}{3}$, $y = -1$): **3 pont**`,
      `c) A háromszög területének helyes kiszámítása ($T = \\frac{1}{6}$): **2 pont**`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt érettségi feladat: mozgásegyenlet és differenciálhatóság feltétele',
    points: 16,
    problem: `a) Egy egyenes pályán mozgó test elmozdulás–idő függvénye $s(t) = t^3 - 9t^2 + 24t$ ($0 \\le t \\le 6$, $t$ másodpercben, $s$ méterben). Add meg a $v(t)$ sebesség- és az $a(t)$ gyorsulásfüggvényt, határozd meg azokat az időpontokat, amikor a test pillanatnyilag megáll ($v(t) = 0$), és számítsd ki ezekben az időpontokban a test gyorsulását! *(8 pont)*

b) Adott a
$$
g(x) = \\begin{cases} a x^2 + 2x + 1, & \\text{ha } x \\le 1, \\\\ bx + 4, & \\text{ha } x > 1 \\end{cases}
$$
valós függvény. Határozd meg az $a$ és $b$ valós paramétereket úgy, hogy $g$ az $x_0 = 1$ helyen differenciálható legyen! *(8 pont)*`,
    steps: [
      {
        text: `**a) rész:** Deriváljuk az $s(t)$ függvényt egyszer és kétszer:
$$
v(t) = s'(t) = 3t^2 - 18t + 24, \\qquad a(t) = v'(t) = 6t - 18.
$$
A pillanatnyi megállás feltétele $v(t) = 0$:
$$
3(t^2 - 6t + 8) = 0 \\iff 3(t - 2)(t - 4) = 0 \\implies t_1 = 2\\text{ s}, \\quad t_2 = 4\\text{ s}.
$$
Mindkettő a $[0; 6]$ intervallumba esik. A gyorsulások ebben a két pillanatban:
$$
a(2) = 6 \\cdot 2 - 18 = -6\\text{ m/s}^2, \\qquad a(4) = 6 \\cdot 4 - 18 = 6\\text{ m/s}^2.
$$`,
      },
      {
        text: `**b) rész – 1. feltétel (folytonosság):** Mivel a differenciálhatóság szükséges feltétele a folytonosság, az $x_0 = 1$ helyen a bal és a jobb oldali határértéknek egyeznie kell:
$$
g(1) = \\lim_{x \\to 1^-} g(x) = a \\cdot 1^2 + 2 \\cdot 1 + 1 = a + 3, \\qquad \\lim_{x \\to 1^+} g(x) = b \\cdot 1 + 4 = b + 4.
$$
Innen: $a + 3 = b + 4 \\implies a - b = 1$.`,
      },
      {
        text: `**b) rész – 2. feltétel (egyoldali deriváltak egyezése):** A két ág deriváltja $x < 1$-re $2ax + 2$, $x > 1$-re $b$. A $x_0 = 1$ helyen a bal és jobb oldali derivált egyezése:
$$
g'_-(1) = 2a + 2 = b = g'_+(1) \\implies 2a - b = -2.
$$`,
      },
      {
        text: `Oldjuk meg a kétismeretlenes egyenletrendszert:
$(2a - b) - (a - b) = -2 - 1 \\implies a = -3$, majd $b = a - 1 = -4$.
*(Ellenőrzés: $x \\le 1$-re $-3x^2 + 2x + 1$, értéke $1$-ben $0$, deriváltja $-6x + 2$, értéke $1$-ben $-4$; $x > 1$-re $-4x + 4$, határértéke $1$-ben $0$, deriváltja $-4$.)*`,
      },
    ],
    answer: `a) $v(t) = 3t^2 - 18t + 24$, $a(t) = 6t - 18$; megáll: $t_1 = 2\\text{ s}$ ($a = -6\\text{ m/s}^2$) és $t_2 = 4\\text{ s}$ ($a = 6\\text{ m/s}^2$); b) $a = -3$, $b = -4$.`,
    scoring: [
      `a) $v(t)$ és $a(t)$ helyes kiszámítása: **2 pont**`,
      `a) A $v(t) = 0$ egyenlet megoldása ($t_1 = 2\\text{ s}$, $t_2 = 4\\text{ s}$): **3 pont**`,
      `a) A két gyorsulás kiszámítása ($a(2) = -6\\text{ m/s}^2$, $a(4) = 6\\text{ m/s}^2$): **3 pont**`,
      `b) A folytonossági feltétel felismerése és felírása ($a - b = 1$): **3 pont**`,
      `b) A bal és jobb oldali deriváltak egyenlőségének felírása ($2a + 2 = b$): **3 pont**`,
      `b) Az egyenletrendszer megoldása és az $a = -3$, $b = -4$ értékek megadása: **2 pont**`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni az alapfüggvények derivált-táblázatát vagy a láncszabály „hagyma-elvét”? Ugorj vissza a Tananyag fülre!`,
  },
];
