import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdditionProofRectangleFigure,
  AuxiliaryAngleTriangleFigure,
  DoubleAngleUnitCircleFigure,
  EquationUnitCircleCheckFigure,
  SpecialAngle75Figure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.5 Addíciós tételek (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const addiciosTetelekExamples: GradLessonBlock[] = [
  // ── Addíciós tételek és nevezetes szögek ───────────────────
  { type: 'section', title: 'Addíciós tételek és nevezetes szögek' },
  {
    type: 'example',
    title: 'Két adott negyedbeli szög összegének szinusza és koszinusza',
    difficulty: 1,
    basedOn: 'A szinusz és koszinusz addíciós tétele',
    problem: `Tudjuk, hogy $\\sin\\alpha = \\frac{3}{5}$ ($\\frac{\\pi}{2} < \\alpha < \\pi$) és $\\cos\\beta = \\frac{5}{13}$ ($0 < \\beta < \\frac{\\pi}{2}$). Számítsd ki a $\\sin(\\alpha + \\beta)$ és a $\\cos(\\alpha + \\beta)$ pontos értékét!`,
    figure: <AdditionProofRectangleFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Hiányzó szögfüggvények meghatározása a negyedek alapján:**
- Mivel $\\alpha$ a II. negyedben van, $\\cos\\alpha < 0$:
$$
\\cos\\alpha = -\\sqrt{1 - \\left(\\frac{3}{5}\\right)^2} = -\\sqrt{\\frac{16}{25}} = -\\frac{4}{5}.
$$
- Mivel $\\beta$ az I. negyedben van, $\\sin\\beta > 0$:
$$
\\sin\\beta = \\sqrt{1 - \\left(\\frac{5}{13}\\right)^2} = \\sqrt{\\frac{144}{169}} = \\frac{12}{13}.
$$`,
      },
      {
        text: `**2. $\\sin(\\alpha + \\beta)$ számítása:**
$$
\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta = \\frac{3}{5}\\cdot\\frac{5}{13} + \\left(-\\frac{4}{5}\\right)\\cdot\\frac{12}{13} = \\frac{15 - 48}{65} = -\\frac{33}{65}.
$$`,
      },
      {
        text: `**3. $\\cos(\\alpha + \\beta)$ számítása (előjel fordul!):**
$$
\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = \\left(-\\frac{4}{5}\\right)\\cdot\\frac{5}{13} - \\frac{3}{5}\\cdot\\frac{12}{13} = \\frac{-20 - 36}{65} = -\\frac{56}{65}.
$$
Ellenőrzés: $(-33)^2 + (-56)^2 = 1089 + 3136 = 4225 = 65^2$, tehát $\\sin^2(\\alpha+\\beta) + \\cos^2(\\alpha+\\beta) = 1$!`,
      },
    ],
    answer: `$\\sin(\\alpha + \\beta) = -\\frac{33}{65}$, $\\cos(\\alpha + \\beta) = -\\frac{56}{65}$.`,
  },
  {
    type: 'example',
    title: 'Nevezetes szögek pontos értéke és összecsomagolás',
    difficulty: 1,
    basedOn: 'Különbség képletei és nevezetes szögek pontos értékei',
    problem: `Számítsd ki számológép nélkül, pontos (gyökös) alakban az alábbi kifejezések értékét!
a) $\\sin 75^\\circ$ és $\\cos 105^\\circ$;
b) $\\cos 80^\\circ\\cos 20^\\circ + \\sin 80^\\circ\\sin 20^\\circ$.`,
    figure: <SpecialAngle75Figure maxWidth={480} />,
    steps: [
      {
        text: `**a) $\\sin 75^\\circ$ és $\\cos 105^\\circ$ felbontása $30^\\circ$, $45^\\circ$, $60^\\circ$-ra:**
$$
\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}.
$$
$$
\\cos 105^\\circ = \\cos(60^\\circ + 45^\\circ) = \\cos 60^\\circ\\cos 45^\\circ - \\sin 60^\\circ\\sin 45^\\circ = \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2} - \\sqrt{6}}{4}.
$$`,
      },
      {
        text: `**b) Visszafelé olvasás a koszinusz különbségének képletével:**
Mivel $\\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta = \\cos(\\alpha - \\beta)$:
$$
\\cos 80^\\circ\\cos 20^\\circ + \\sin 80^\\circ\\sin 20^\\circ = \\cos(80^\\circ - 20^\\circ) = \\cos 60^\\circ = \\frac{1}{2}.
$$`,
      },
    ],
    answer: `a) $\\sin 75^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$, $\\cos 105^\\circ = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$; b) $\\frac{1}{2}$.`,
  },
  {
    type: 'example',
    title: 'A tg 15° pontos értéke és tangens addíciós alkalmazás',
    difficulty: 2,
    basedOn: 'A tangens addíciós tétele és értelmezési feltétele',
    problem: `a) Számítsd ki a $\\operatorname{tg} 15^\\circ$ pontos értékét gyöktelenített alakban!
b) Adott $\\operatorname{tg}\\alpha = \\frac{1}{3}$ és $\\operatorname{tg}\\beta = \\frac{1}{2}$ (mindkettő hegyesszög). Határozd meg $\\alpha + \\beta$ nagyságát!`,
    steps: [
      {
        text: `**a) $15^\\circ = 45^\\circ - 30^\\circ$ felbontással:**
$$
\\operatorname{tg} 15^\\circ = \\operatorname{tg}(45^\\circ - 30^\\circ) = \\frac{\\operatorname{tg} 45^\\circ - \\operatorname{tg} 30^\\circ}{1 + \\operatorname{tg} 45^\\circ\\operatorname{tg} 30^\\circ} = \\frac{1 - \\frac{\\sqrt{3}}{3}}{1 + \\frac{\\sqrt{3}}{3}} = \\frac{3 - \\sqrt{3}}{3 + \\sqrt{3}}.
$$
Bővítsük a nevező konjugáltjával ($3 - \\sqrt{3}$):
$$
\\operatorname{tg} 15^\\circ = \\frac{(3 - \\sqrt{3})^2}{9 - 3} = \\frac{9 - 6\\sqrt{3} + 3}{6} = \\frac{12 - 6\\sqrt{3}}{6} = 2 - \\sqrt{3}.
$$`,
      },
      {
        text: `**b) $\\operatorname{tg}(\\alpha + \\beta)$ kiszámítása:**
$$
\\operatorname{tg}(\\alpha + \\beta) = \\frac{\\frac{1}{3} + \\frac{1}{2}}{1 - \\frac{1}{3}\\cdot\\frac{1}{2}} = \\frac{\\frac{5}{6}}{\\frac{5}{6}} = 1.
$$
Mivel $0^\\circ < \\alpha < 45^\\circ$ és $0^\\circ < \\beta < 45^\\circ$ (hiszen mindkettő tangense kisebb $1$-nél), ezért $0^\\circ < \\alpha + \\beta < 90^\\circ$, ahonnan egyértelműen $\\alpha + \\beta = 45^\\circ = \\frac{\\pi}{4}$.`,
      },
    ],
    answer: `a) $\\operatorname{tg} 15^\\circ = 2 - \\sqrt{3}$; b) $\\alpha + \\beta = 45^\\circ$ ($\\frac{\\pi}{4}$).`,
  },

  // ── Kétszeres szög és azonosságok ──────────────────────────
  { type: 'section', title: 'Kétszeres szög és azonosságok' },
  {
    type: 'example',
    title: 'Kétszeres szög szögfüggvényei adott negyedből',
    difficulty: 1,
    basedOn: 'A kétszeres szög szinusza és tangense',
    problem: `Tudjuk, hogy $\\cos\\alpha = -\\frac{5}{13}$ és $\\pi < \\alpha < \\frac{3\\pi}{2}$ (III. negyed). Határozd meg a $\\sin 2\\alpha$, $\\cos 2\\alpha$ és $\\operatorname{tg} 2\\alpha$ pontos értékét!`,
    figure: <DoubleAngleUnitCircleFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. $\\sin\\alpha$ előjellel:** a III. negyedben $\\sin\\alpha < 0$, ezért:
$$
\\sin\\alpha = -\\sqrt{1 - \\left(-\\frac{5}{13}\\right)^2} = -\\sqrt{\\frac{144}{169}} = -\\frac{12}{13}.
$$`,
      },
      {
        text: `**2. $\\sin 2\\alpha$ és $\\cos 2\\alpha$ számítása:**
$$
\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2\\cdot\\left(-\\frac{12}{13}\\right)\\cdot\\left(-\\frac{5}{13}\\right) = \\frac{120}{169}.
$$
$$
\\cos 2\\alpha = 2\\cos^2\\alpha - 1 = 2\\cdot\\frac{25}{169} - 1 = \\frac{50 - 169}{169} = -\\frac{119}{169}.
$$`,
      },
      {
        text: `**3. $\\operatorname{tg} 2\\alpha$ meghatározása:**
Mivel $\\cos 2\\alpha \\neq 0$, egyszerűen oszthatunk:
$$
\\operatorname{tg} 2\\alpha = \\frac{\\sin 2\\alpha}{\\cos 2\\alpha} = \\frac{120/169}{-119/169} = -\\frac{120}{119}.
$$
(Ellenőrzés a tangens képlettel: $\\operatorname{tg}\\alpha = \\frac{12}{5} \\implies \\frac{2\\cdot 12/5}{1 - 144/25} = \\frac{24/5}{-119/25} = -\\frac{120}{119}$. Egyezik!)`,
      },
    ],
    answer: `$\\sin 2\\alpha = \\frac{120}{169}$, $\\cos 2\\alpha = -\\frac{119}{169}$, $\\operatorname{tg} 2\\alpha = -\\frac{120}{119}$.`,
  },
  {
    type: 'example',
    title: 'Másodfokúra vezető egyenlet cos 2x átírásával',
    difficulty: 2,
    basedOn: 'A kétszeres szög koszinuszának három alakja',
    problem: `Oldd meg a $[0; 2\\pi)$ intervallumon a következő egyenletet:
$$
\\cos 2x + 3\\sin x = 2.
$$`,
    steps: [
      {
        text: `**1. Megfelelő $\\cos 2x$ alak választása:** mivel az egyenletben $\\sin x$ szerepel, írjuk $\\cos 2x = 1 - 2\\sin^2 x$-et:
$$
(1 - 2\\sin^2 x) + 3\\sin x = 2 \\iff 2\\sin^2 x - 3\\sin x + 1 = 0.
$$`,
      },
      {
        text: `**2. Másodfokú egyenlet $u = \\sin x$ ismeretlenre ($|u| \\le 1$):**
$$
2u^2 - 3u + 1 = 0 \\iff (2u - 1)(u - 1) = 0 \\implies u_1 = \\frac{1}{2}, \\quad u_2 = 1.
$$
Mindkét érték eleme a $[-1; 1]$ intervallumnak.`,
      },
      {
        text: `**3. Visszahelyettesítés a $[0; 2\\pi)$ intervallumon:**
- $\\sin x = \\frac{1}{2} \\implies x_1 = \\frac{\\pi}{6}$, $x_2 = \\frac{5\\pi}{6}$.
- $\\sin x = 1 \\implies x_3 = \\frac{\\pi}{2}$.`,
      },
    ],
    answer: `$x \\in \\left\\{\\frac{\\pi}{6};\\; \\frac{\\pi}{2};\\; \\frac{5\\pi}{6}\\right\\}$.`,
  },
  {
    type: 'example',
    title: 'Trigonometrikus azonosság igazolása kikötésekkel',
    difficulty: 2,
    basedOn: 'Kifejezések átalakítása és azonosságok igazolása',
    problem: `Igazold, hogy minden olyan $x$ valós számra, amelyre mindkét oldal értelmezett, teljesül az alábbi azonosság (és add meg a kikötéseket is!):
$$
\\frac{\\sin 2x + \\sin x}{1 + \\cos x + \\cos 2x} = \\operatorname{tg} x.
$$`,
    steps: [
      {
        text: `**1. Kikötések:**
- A jobb oldal miatt $\\cos x \\neq 0$, azaz $x \\neq \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$).
- A bal oldal nevezője: $1 + \\cos x + \\cos 2x = \\cos x + 2\\cos^2 x = \\cos x(1 + 2\\cos x) \\neq 0$, tehát emellett $\\cos x \\neq -\\frac{1}{2}$, vagyis $x \\neq \\pm\\frac{2\\pi}{3} + 2k\\pi$ ($k \\in \\mathbb{Z}$).`,
      },
      {
        text: `**2. A bal oldal átalakítása a jobb oldal felé:**
Írjuk be $\\sin 2x = 2\\sin x\\cos x$-et és $1 + \\cos 2x = 2\\cos^2 x$-et:
$$
\\text{BO} = \\frac{2\\sin x\\cos x + \\sin x}{2\\cos^2 x + \\cos x} = \\frac{\\sin x(2\\cos x + 1)}{\\cos x(2\\cos x + 1)}.
$$`,
      },
      {
        text: `**3. Egyszerűsítés:** mivel a kikötés szerint $2\\cos x + 1 \\neq 0$ és $\\cos x \\neq 0$, egyszerűsíthetünk $(2\\cos x + 1)$-gyel:
$$
\\text{BO} = \\frac{\\sin x}{\\cos x} = \\operatorname{tg} x = \\text{JO}.
$$
Ezzel az azonosságot igazoltuk.`,
      },
    ],
    answer: `Az azonosság igaz minden $x \\in \\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi,\\; \\pm\\frac{2\\pi}{3} + 2k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$ esetén.`,
  },

  // ── Egyenletek, segédszög és szélsőérték ───────────────────
  { type: 'section', title: 'Egyenletek, segédszög és szélsőérték' },
  {
    type: 'example',
    title: 'Gyökvesztés nélküli egyenletmegoldás: sin 2x = cos x',
    difficulty: 2,
    basedOn: 'Trigonometrikus egyenletek addíciós és kétszeres szög képletekkel',
    problem: `Oldd meg a $[0; 2\\pi)$ intervallumon a $\\sin 2x = \\cos x$ egyenletet!`,
    figure: <EquationUnitCircleCheckFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Kétszeres szög felbontása és nullára rendezés:**
$$
2\\sin x\\cos x = \\cos x \\iff 2\\sin x\\cos x - \\cos x = 0 \\iff \\cos x(2\\sin x - 1) = 0.
$$
(Fontos: NE ossz $\\cos x$-szel, mert elveszíted a $\\cos x = 0$ gyököket!)`,
      },
      {
        text: `**2. Szorzat zérushelyeinek külön vizsgálata a $[0; 2\\pi)$ intervallumon:**
- **1. ág:** $\\cos x = 0 \\implies x_1 = \\frac{\\pi}{2}$, $x_2 = \\frac{3\\pi}{2}$.
- **2. ág:** $2\\sin x - 1 = 0 \\iff \\sin x = \\frac{1}{2} \\implies x_3 = \\frac{\\pi}{6}$, $x_4 = \\frac{5\\pi}{6}$.`,
      },
    ],
    answer: `$x \\in \\left\\{\\frac{\\pi}{6};\\; \\frac{\\pi}{2};\\; \\frac{5\\pi}{6};\\; \\frac{3\\pi}{2}\\right\\}$.`,
  },
  {
    type: 'example',
    title: 'Tangenses kétszeres szög egyenlet kikötésekkel',
    difficulty: 3,
    basedOn: 'Trigonometrikus egyenletek addíciós és kétszeres szög képletekkel',
    problem: `Oldd meg a valós számok halmazán a $\\operatorname{tg} 2x = 3\\operatorname{tg} x$ egyenletet!`,
    steps: [
      {
        text: `**1. Kikötések:**
- $\\operatorname{tg} x$ miatt: $x \\neq \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$);
- $\\operatorname{tg} 2x$ miatt: $2x \\neq \\frac{\\pi}{2} + m\\pi \\iff x \\neq \\frac{\\pi}{4} + \\frac{m\\pi}{2}$ ($m \\in \\mathbb{Z}$), ami egyúttal biztosítja, hogy $1 - \\operatorname{tg}^2 x \\neq 0$.`,
      },
      {
        text: `**2. Behelyettesítés és rendezés ($t = \\operatorname{tg} x$, $t \\neq \\pm 1$):**
$$
\\frac{2t}{1 - t^2} = 3t \\iff 2t = 3t(1 - t^2) \\iff 3t^3 - t = 0 \\iff t(3t^2 - 1) = 0.
$$`,
      },
      {
        text: `**3. Gyökök meghatározása és összevetése a kikötésekkel:**
- $t = 0 \\implies \\operatorname{tg} x = 0 \\implies x = k\\pi$ ($k \\in \\mathbb{Z}$).
- $3t^2 = 1 \\implies \\operatorname{tg} x = \\pm\\frac{1}{\\sqrt{3}} = \\pm\\frac{\\sqrt{3}}{3} \\implies x = \\pm\\frac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$).
Egyik megoldás sem esik egybe a tiltott $\\frac{\\pi}{2} + k\\pi$ vagy $\\frac{\\pi}{4} + \\frac{m\\pi}{2}$ értékekkel, tehát mindegyik jó!`,
      },
    ],
    answer: `$x = k\\pi$ vagy $x = \\pm\\frac{\\pi}{6} + k\\pi$ ($k \\in \\mathbb{Z}$).`,
  },
  {
    type: 'example',
    title: 'Lineáris trigonometrikus egyenlet segédszöggel',
    difficulty: 2,
    basedOn: 'Az a·sin x + b·cos x kifejezés segédszöges átalakítása',
    problem: `Adott az $f(x) = \\sqrt{3}\\sin x + \\cos x$ valós függvény.
a) Írd fel $f(x)$-et $R\\sin(x + \\varphi)$ alakban, és add meg az értékkészletét!
b) Oldd meg az $f(x) = 1$ egyenletet a $[0; 2\\pi)$ intervallumon!`,
    figure: <AuxiliaryAngleTriangleFigure maxWidth={480} />,
    steps: [
      {
        text: `**a) Segédszöges átalakítás:**
Itt $a = \\sqrt{3}$ és $b = 1$, ezért $R = \\sqrt{(\\sqrt{3})^2 + 1^2} = \\sqrt{4} = 2$. Emeljünk ki $2$-t:
$$
f(x) = 2\\left(\\frac{\\sqrt{3}}{2}\\sin x + \\frac{1}{2}\\cos x\\right) = 2\\left(\\sin x\\cos\\frac{\\pi}{6} + \\cos x\\sin\\frac{\\pi}{6}\\right) = 2\\sin\\!\\left(x + \\frac{\\pi}{6}\\right).
$$
Mivel $\\sin\\!\\left(x + \\frac{\\pi}{6}\\right) \\in [-1; 1]$, a függvény értékkészlete $R_f = [-2; 2]$.`,
      },
      {
        text: `**b) Az $f(x) = 1$ egyenlet megoldása:**
$$
2\\sin\\!\\left(x + \\frac{\\pi}{6}\\right) = 1 \\iff \\sin\\!\\left(x + \\frac{\\pi}{6}\\right) = \\frac{1}{2}.
$$
Az általános megoldás két ága:
1. $x + \\frac{\\pi}{6} = \\frac{\\pi}{6} + 2k\\pi \\iff x = 2k\\pi$;
2. $x + \\frac{\\pi}{6} = \\frac{5\\pi}{6} + 2k\\pi \\iff x = \\frac{2\\pi}{3} + 2k\\pi$.
A $[0; 2\\pi)$ intervallumba $x_1 = 0$ és $x_2 = \\frac{2\\pi}{3}$ esik.`,
      },
    ],
    answer: `a) $f(x) = 2\\sin\\!\\left(x + \\frac{\\pi}{6}\\right)$, $R_f = [-2; 2]$; b) $x_1 = 0$, $x_2 = \\frac{2\\pi}{3}$.`,
  },
  {
    type: 'example',
    title: 'Szélsőérték-meghatározás hatványcsökkentéssel',
    difficulty: 3,
    basedOn: 'Félszög-átírás és szélsőérték-feladatok',
    problem: `Határozd meg az $f(x) = 2\\cos^2 x + \\sqrt{3}\\sin 2x$ ($x \\in \\mathbb{R}$) függvény maximumát, minimumát és az összes maximumhelyét!`,
    steps: [
      {
        text: `**1. Hatványcsökkentés ($2\\cos^2 x = 1 + \\cos 2x$):**
$$
f(x) = 1 + \\cos 2x + \\sqrt{3}\\sin 2x = 1 + \\left(\\sqrt{3}\\sin 2x + \\cos 2x\\right).
$$`,
      },
      {
        text: `**2. Segédszöges összevonás a $2x$ szögre ($R = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$):**
$$
f(x) = 1 + 2\\left(\\frac{\\sqrt{3}}{2}\\sin 2x + \\frac{1}{2}\\cos 2x\\right) = 1 + 2\\sin\\!\\left(2x + \\frac{\\pi}{6}\\right).
$$`,
      },
      {
        text: `**3. Maximum, minimum és maximumhelyek:**
- Mivel $-1 \\le \\sin\\!\\left(2x + \\frac{\\pi}{6}\\right) \\le 1$, a **maximum** $1 + 2 = 3$, a **minimum** $1 - 2 = -1$.
- A maximumot ott veszi fel, ahol $\\sin\\!\\left(2x + \\frac{\\pi}{6}\\right) = 1$:
$$
2x + \\frac{\\pi}{6} = \\frac{\\pi}{2} + 2k\\pi \\iff 2x = \\frac{\\pi}{3} + 2k\\pi \\iff x = \\frac{\\pi}{6} + k\\pi \\quad (k \\in \\mathbb{Z}).
$$`,
      },
    ],
    answer: `Maximuma $3$ (az $x = \\frac{\\pi}{6} + k\\pi$, $k \\in \\mathbb{Z}$ helyeken), minimuma $-1$.`,
  },

  // ── Tipikus érettségi hibák ────────────────────────────────
  { type: 'section', title: 'Tipikus érettségi hibák' },
  {
    type: 'mistake',
    title: 'sin(α + β) felbontása sin α + sin β alakra',
    wrong: `$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ + \\sin 30^\\circ = \\frac{\\sqrt{2} + 1}{2} \\approx 1{,}21$.`,
    why: `A szinusz **nem lineáris** függvény! Ráadásul az eredmény $1$-nél nagyobb lett, ami egy szinuszértéknél azonnal jelzi a hibát.`,
    right: `$\\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4} \\approx 0{,}966$.`,
  },
  {
    type: 'mistake',
    title: 'cos(α + β) előjelének felcserélése',
    wrong: `$\\cos(60^\\circ + 45^\\circ) = \\cos 60^\\circ\\cos 45^\\circ + \\sin 60^\\circ\\sin 45^\\circ = \\frac{\\sqrt{2} + \\sqrt{6}}{4}$.`,
    why: `A koszinusz addíciós képletében az előjel **megfordul**: az összeg képletében mínusz, a különbség képletében plusz áll! Ráadásul $105^\\circ$ a II. negyedben van, tehát koszinusza negatív.`,
    right: `$\\cos(60^\\circ + 45^\\circ) = \\cos 60^\\circ\\cos 45^\\circ - \\sin 60^\\circ\\sin 45^\\circ = \\frac{\\sqrt{2} - \\sqrt{6}}{4} < 0$.`,
  },
  {
    type: 'mistake',
    title: 'sin 2α összekeverése 2·sin α-val',
    wrong: `A $\\sin 2x = \\sin x$ egyenletnél $2\\sin x = \\sin x \\implies \\sin x = 0$.`,
    why: `A $2$-es szorzó a **szög** előtt áll, nem a szinusz előtt! $\\sin 2x = 2\\sin x\\cos x$, így a $\\cos x = \\frac{1}{2}$ ág összes gyöke elveszett.`,
    right: `$2\\sin x\\cos x - \\sin x = 0 \\iff \\sin x(2\\cos x - 1) = 0 \\implies \\sin x = 0$ **vagy** $\\cos x = \\frac{1}{2}$.`,
  },
  {
    type: 'mistake',
    title: 'tg 2α nevezőjének előjele és a kikötés elhagyása',
    wrong: `$\\operatorname{tg} 2\\alpha = \\frac{2\\operatorname{tg}\\alpha}{1 + \\operatorname{tg}^2\\alpha}$, és az egyenletben nem kell vizsgálni a $\\operatorname{tg}\\alpha = \\pm 1$ esetet.`,
    why: `A nevezőben **mínusz** van ($1 - \\operatorname{tg}^2\\alpha$; a $+$ a $\\sin 2\\alpha$ univerzális helyettesítésében szerepel!). Emellett $\\operatorname{tg}\\alpha = \\pm 1$ esetén $2\\alpha = \\pm 90^\\circ + k\\cdot 180^\\circ$, ahol $\\operatorname{tg} 2\\alpha$ nem értelmezett.`,
    right: `$\\operatorname{tg} 2\\alpha = \\frac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha}$, kikötés: $\\alpha \\neq \\frac{\\pi}{2} + k\\pi$ és $\\alpha \\neq \\frac{\\pi}{4} + \\frac{m\\pi}{2}$ ($k, m \\in \\mathbb{Z}$).`,
  },
  {
    type: 'mistake',
    title: 'Gyökvesztés cos x-szel való osztásnál és rossz cos 2x alak',
    wrong: `A $\\sin 2x = \\cos x$ egyenletet elosztjuk $\\cos x$-szel: $2\\sin x = 1 \\implies \\sin x = \\frac{1}{2}$.`,
    why: `Ha olyan kifejezéssel osztasz, amely $0$ is lehet (itt $\\cos x = 0$ pont megoldás!), gyököket veszítesz. Hasonló gond, ha $\\cos 2x + 3\\sin x = 2$-ben $2\\cos^2 x - 1$-et választasz, mert akkor $\\cos^2 x$ és $\\sin x$ keveredik.`,
    right: `Mindig **rendezz nullára és emelj ki**: $\\cos x(2\\sin x - 1) = 0$; $\\cos 2x$-nél pedig mindig a másik tag függvényéhez illő alakot válaszd ($1 - 2\\sin^2 x$).`,
  },

  // ── Emelt érettségi feladatok OH-pontozással ───────────────
  { type: 'section', title: 'Így jöhet az emelt érettségin' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Kétszeres szögű egyenlet és segédszöges függvény',
    points: 12,
    problem: `a) Oldd meg a $[0; 2\\pi)$ intervallumon a $\\cos 2x - \\cos x = 0$ egyenletet!
b) Tekintsük az $f(x) = \\sin x - \\sqrt{3}\\cos x$ ($x \\in \\mathbb{R}$) függvényt! Írd fel $f(x)$-et $R\\sin(x - \\varphi)$ alakban ($R > 0$, $0 < \\varphi < \\frac{\\pi}{2}$), add meg az értékkészletét, és oldd meg az $f(x) = -\\sqrt{2}$ egyenletet a $[0; 2\\pi)$ intervallumon!`,
    steps: [
      {
        text: `**a)** Mivel $\\cos x$ szerepel a másik tagban, helyettesítsük be $\\cos 2x = 2\\cos^2 x - 1$-et:
$$
2\\cos^2 x - \\cos x - 1 = 0 \\iff (2\\cos x + 1)(\\cos x - 1) = 0.
$$
Innen két ág adódik a $[0; 2\\pi)$ intervallumon:
- $\\cos x = 1 \\implies x_1 = 0$;
- $\\cos x = -\\frac{1}{2} \\implies x_2 = \\frac{2\\pi}{3}$, $x_3 = \\frac{4\\pi}{3}$.`,
      },
      {
        text: `**b)** Itt $R = \\sqrt{1^2 + (-\\sqrt{3})^2} = 2$:
$$
f(x) = 2\\left(\\frac{1}{2}\\sin x - \\frac{\\sqrt{3}}{2}\\cos x\\right) = 2\\left(\\sin x\\cos\\frac{\\pi}{3} - \\cos x\\sin\\frac{\\pi}{3}\\right) = 2\\sin\\!\\left(x - \\frac{\\pi}{3}\\right).
$$
Értékkészlete $R_f = [-2; 2]$.
Az $f(x) = -\\sqrt{2}$ egyenlet:
$$
2\\sin\\!\\left(x - \\frac{\\pi}{3}\\right) = -\\sqrt{2} \\iff \\sin\\!\\left(x - \\frac{\\pi}{3}\\right) = -\\frac{\\sqrt{2}}{2}.
$$
A két általános ág:
- $x - \\frac{\\pi}{3} = -\\frac{\\pi}{4} + 2k\\pi \\iff x = \\frac{\\pi}{12} + 2k\\pi \\implies x_1 = \\frac{\\pi}{12}$;
- $x - \\frac{\\pi}{3} = \\frac{5\\pi}{4} + 2k\\pi \\iff x = \\frac{19\\pi}{12} + 2k\\pi \\implies x_2 = \\frac{19\\pi}{12}$.`,
      },
    ],
    answer: `a) $x \\in \\left\\{0;\\; \\frac{2\\pi}{3};\\; \\frac{4\\pi}{3}\\right\\}$; b) $f(x) = 2\\sin\\!\\left(x - \\frac{\\pi}{3}\\right)$, $R_f = [-2; 2]$, $x \\in \\left\\{\\frac{\\pi}{12};\\; \\frac{19\\pi}{12}\\right\\}$.`,
    scoring: [
      'a) $\\cos 2x = 2\\cos^2 x - 1$ helyettesítés és másodfokú egyenlet: 2 pont; $\\cos x = 1$ és $\\cos x = -\\frac{1}{2}$ gyökök: 1 pont; mindhárom megoldás ($0, \\frac{2\\pi}{3}, \\frac{4\\pi}{3}$) a $[0; 2\\pi)$-n: 2 pont.',
      'b) $R = 2$ és $\\varphi = \\frac{\\pi}{3}$ meghatározása, $2\\sin(x - \\frac{\\pi}{3})$ alak: 2 pont; értékkészlet $[-2; 2]$: 1 pont; $\\sin(x - \\frac{\\pi}{3}) = -\\frac{\\sqrt{2}}{2}$ általános megoldásának két ága: 2 pont; mindkét $[0; 2\\pi)$-beli megoldás ($\\frac{\\pi}{12}$ és $\\frac{19\\pi}{12}$): 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Addíciós tételek hegyesszögű háromszögben és egyenletben',
    points: 14,
    problem: `Egy hegyesszögű $ABC$ háromszög két szögéről tudjuk, hogy $\\operatorname{tg}\\alpha = 2$ és $\\operatorname{tg}\\beta = 3$.
a) Határozd meg a harmadik szög ($\\gamma$) pontos nagyságát!
b) Számítsd ki $\\sin 2\\alpha$ és $\\cos 2\\alpha$ pontos értékét!
c) Oldd meg a $[0; \\pi]$ intervallumon a $\\sin 2x + \\sin x\\cos x = \\cos^2 x$ egyenletet!`,
    steps: [
      {
        text: `**a)** Mivel $\\alpha + \\beta + \\gamma = 180^\\circ$, ezért $\\gamma = 180^\\circ - (\\alpha + \\beta)$, így $\\operatorname{tg}\\gamma = -\\operatorname{tg}(\\alpha + \\beta)$:
$$
\\operatorname{tg}(\\alpha + \\beta) = \\frac{\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta}{1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta} = \\frac{2 + 3}{1 - 2\\cdot 3} = \\frac{5}{-5} = -1.
$$
Tehát $\\operatorname{tg}\\gamma = -(-1) = 1$. Mivel $\\gamma$ hegyesszög ($0^\\circ < \\gamma < 90^\\circ$), egyértelműen $\\gamma = 45^\\circ$.`,
      },
      {
        text: `**b)** Mivel $\\alpha$ hegyesszög és $\\operatorname{tg}\\alpha = 2 = \\frac{2}{1}$, egy $2$ és $1$ befogójú derékszögű háromszög átfogója $\\sqrt{5}$, tehát $\\sin\\alpha = \\frac{2}{\\sqrt{5}}$ és $\\cos\\alpha = \\frac{1}{\\sqrt{5}}$.
Innen:
$$
\\sin 2\\alpha = 2\\cdot\\frac{2}{\\sqrt{5}}\\cdot\\frac{1}{\\sqrt{5}} = \\frac{4}{5},
\\qquad
\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = \\frac{1}{5} - \\frac{4}{5} = -\\frac{3}{5}.
$$`,
      },
      {
        text: `**c)** Írjuk át $\\sin 2x = 2\\sin x\\cos x$-re, és rendezzünk nullára:
$$
2\\sin x\\cos x + \\sin x\\cos x - \\cos^2 x = 0 \\iff 3\\sin x\\cos x - \\cos^2 x = 0 \\iff \\cos x(3\\sin x - \\cos x) = 0.
$$
Két ág a $[0; \\pi]$ intervallumon:
- $\\cos x = 0 \\implies x_1 = \\frac{\\pi}{2}$.
- $3\\sin x = \\cos x$: itt $\\cos x \\neq 0$ (mert ha $\\cos x = 0$, akkor $\\sin x = \\pm 1$, nem teljesül), oszthatunk $\\cos x$-szel: $\\operatorname{tg} x = \\frac{1}{3} \\implies x_2 = \\operatorname{arctg}\\!\\left(\\frac{1}{3}\\right) \\approx 0{,}322\\text{ rad}$ ($\\approx 18{,}43^\\circ$).`,
      },
    ],
    answer: `a) $\\gamma = 45^\\circ$; b) $\\sin 2\\alpha = \\frac{4}{5}$, $\\cos 2\\alpha = -\\frac{3}{5}$; c) $x_1 = \\frac{\\pi}{2}$, $x_2 = \\operatorname{arctg}\\!\\left(\\frac{1}{3}\\right) \\approx 0{,}322$.`,
    scoring: [
      'a) $\\operatorname{tg}(\\alpha + \\beta) = -1$ kiszámítása: 2 pont; $\\operatorname{tg}\\gamma = -\\operatorname{tg}(\\alpha + \\beta) = 1$ és $\\gamma = 45^\\circ$ indoklása: 2 pont.',
      'b) $\\sin\\alpha = \\frac{2}{\\sqrt{5}}, \\cos\\alpha = \\frac{1}{\\sqrt{5}}$ meghatározása: 2 pont; $\\sin 2\\alpha = \\frac{4}{5}$ és $\\cos 2\\alpha = -\\frac{3}{5}$: 2 pont.',
      'c) $\\sin 2x = 2\\sin x\\cos x$ behelyettesítése és $\\cos x(3\\sin x - \\cos x) = 0$ kiemelés: 2 pont; $\\cos x = 0 \\implies \\frac{\\pi}{2}$: 2 pont; $\\operatorname{tg} x = \\frac{1}{3}$ és $x_2 \\approx 0{,}322$: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Azonosság, egyenlet és szélsőérték egy függvényben',
    points: 15,
    problem: `Tekintsük a $g(x) = \\sin^2 x + 2\\sin x\\cos x + 3\\cos^2 x$ ($x \\in \\mathbb{R}$) függvényt!
a) Igazold, hogy minden valós $x$-re $g(x) = 2 + \\sin 2x + \\cos 2x$!
b) Határozd meg a $g$ függvény maximumát, minimumát, valamint a $[0; \\pi]$ intervallumba eső maximumhelyét!
c) Oldd meg a $[0; \\pi)$ intervallumon a $g(x) = 3$ egyenletet!`,
    steps: [
      {
        text: `**a)** Használjuk a hatványcsökkentő képleteket ($\\sin^2 x = \\frac{1 - \\cos 2x}{2}$, $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$) és $2\\sin x\\cos x = \\sin 2x$-et:
$$
g(x) = \\frac{1 - \\cos 2x}{2} + \\sin 2x + 3\\cdot\\frac{1 + \\cos 2x}{2} = \\frac{1 - \\cos 2x + 3 + 3\\cos 2x}{2} + \\sin 2x = \\frac{4 + 2\\cos 2x}{2} + \\sin 2x = 2 + \\sin 2x + \\cos 2x.
$$`,
      },
      {
        text: `**b)** Alakítsuk át a $\\sin 2x + \\cos 2x$ összeget segédszöggel ($R = \\sqrt{1^2 + 1^2} = \\sqrt{2}$):
$$
g(x) = 2 + \\sqrt{2}\\sin\\!\\left(2x + \\frac{\\pi}{4}\\right).
$$
- **Maximum:** $2 + \\sqrt{2}$; **minimum:** $2 - \\sqrt{2}$.
- **Maximumhely:** $\\sin\\!\\left(2x + \\frac{\\pi}{4}\\right) = 1 \\iff 2x + \\frac{\\pi}{4} = \\frac{\\pi}{2} + 2k\\pi \\iff x = \\frac{\\pi}{8} + k\\pi$ ($k \\in \\mathbb{Z}$).
A $[0; \\pi]$ intervallumba az egyetlen $x = \\frac{\\pi}{8}$ maximumhely esik.`,
      },
      {
        text: `**c)** A $g(x) = 3$ egyenlet az a) rész alapján:
$$
2 + \\sqrt{2}\\sin\\!\\left(2x + \\frac{\\pi}{4}\\right) = 3 \\iff \\sin\\!\\left(2x + \\frac{\\pi}{4}\\right) = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}.
$$
Két általános ág:
- $2x + \\frac{\\pi}{4} = \\frac{\\pi}{4} + 2k\\pi \\iff 2x = 2k\\pi \\iff x = k\\pi \\implies$ a $[0; \\pi)$-n: $x_1 = 0$.
- $2x + \\frac{\\pi}{4} = \\frac{3\\pi}{4} + 2k\\pi \\iff 2x = \\frac{\\pi}{2} + 2k\\pi \\iff x = \\frac{\\pi}{4} + k\\pi \\implies$ a $[0; \\pi)$-n: $x_2 = \\frac{\\pi}{4}$.
(Ellenőrzés az eredeti képletben: $g(0) = 0 + 0 + 3 = 3$; $g(\\frac{\\pi}{4}) = \\frac{1}{2} + 1 + \\frac{3}{2} = 3$. Mindkettő pontos!)`,
      },
    ],
    answer: `a) Igazolva; b) $\\max g = 2 + \\sqrt{2}$, $\\min g = 2 - \\sqrt{2}$, maximumhely $[0; \\pi]$-n: $x = \\frac{\\pi}{8}$; c) $x_1 = 0$, $x_2 = \\frac{\\pi}{4}$.`,
    scoring: [
      'a) Hatványcsökkentő képletek és $2\\sin x\\cos x = \\sin 2x$ helyettesítése: 3 pont; pontos egyszerűsítés $2 + \\sin 2x + \\cos 2x$-re: 1 pont.',
      'b) Segédszöges alak $2 + \\sqrt{2}\\sin(2x + \\frac{\\pi}{4})$: 2 pont; maximum ($2 + \\sqrt{2}$) és minimum ($2 - \\sqrt{2}$): 2 pont; $x = \\frac{\\pi}{8}$ maximumhely levezetése: 2 pont.',
      'c) $\\sin(2x + \\frac{\\pi}{4}) = \\frac{\\sqrt{2}}{2}$ egyenlet: 1 pont; mindkét általános ág ($k\\pi$ és $\\frac{\\pi}{4} + k\\pi$): 2 pont; $[0; \\pi)$-beli gyökök ($0$ és $\\frac{\\pi}{4}$) és ellenőrzés: 2 pont.',
    ],
  },
];
