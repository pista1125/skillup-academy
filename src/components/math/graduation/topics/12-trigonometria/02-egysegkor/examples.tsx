import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  PeriodicityComplementaryFigure,
  PythagoreanIdentityFigure,
  QuadrantSignsFigure,
  SupplementarySymmetryFigure,
  TangentAxisFigure,
  UnitCircleCoordsFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.2 A szögfüggvények általánosítása, egységkör – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan egyezik a `theory.tsx` egyik szakaszcímével!
 */
export const egysegkorExamples: GradLessonBlock[] = [
  {
    type: 'section',
    title: 'Kidolgozott példák',
  },

  // ── 1. példa (Ívmérték) ────────────────────────────────────
  {
    type: 'example',
    title: 'Fok és radián átváltása oda-vissza',
    difficulty: 1,
    basedOn: 'Ívmérték (radián) és átváltás fokból radiánba',
    problem: `a) Váltsd át radiánba a $150^\\circ$-os és a $240^\\circ$-os szöget!
b) Váltsd át fokba a $\\dfrac{7\\pi}{6}$ és a $\\dfrac{5\\pi}{3}$ radián szögeket!`,
    steps: [
      {
        text: `**a)** Fokból radiánba $\\dfrac{\\pi}{180^\\circ}$-kal szorzunk, majd egyszerűsítjük a törtet:
$$
150^\\circ = 150^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{15}{18}\\pi = \\frac{5\\pi}{6}, \\qquad 240^\\circ = 240^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{24}{18}\\pi = \\frac{4\\pi}{3}.
$$`,
      },
      {
        text: `**b)** Radiánból fokba egyszerűen $\\pi = 180^\\circ$-ot helyettesítünk be:
$$
\\frac{7\\pi}{6} = \\frac{7 \\cdot 180^\\circ}{6} = 7 \\cdot 30^\\circ = 210^\\circ, \\qquad \\frac{5\\pi}{3} = \\frac{5 \\cdot 180^\\circ}{3} = 5 \\cdot 60^\\circ = 300^\\circ.
$$`,
      },
    ],
    answer: `a) $\\dfrac{5\\pi}{6}$ és $\\dfrac{4\\pi}{3}$; b) $210^\\circ$ és $300^\\circ$.`,
  },

  // ── 2. példa (Szinusz és koszinusz az egységkörön) ─────────
  {
    type: 'example',
    title: 'Szögfüggvények leolvasása az egységkör egy pontjából',
    difficulty: 1,
    basedOn: 'A szinusz és a koszinusz értelmezése az egységkörön',
    problem: `Az egységkörön az $\\alpha$ forgásszöghöz tartozó pont koordinátái $P\\left(-\\dfrac{5}{13}; \\dfrac{12}{13}\\right)$.
a) Ellenőrizd, hogy $P$ valóban rajta van az egységkörön!
b) Add meg $\\cos\\alpha$, $\\sin\\alpha$ és $\\operatorname{tg}\\alpha$ pontos értékét!`,
    figure: <UnitCircleCoordsFigure maxWidth={380} />,
    steps: [
      {
        text: `**a)** Egy pont akkor van az egységkörön, ha $x^2 + y^2 = 1$:
$$
\\left(-\\frac{5}{13}\\right)^2 + \\left(\\frac{12}{13}\\right)^2 = \\frac{25}{169} + \\frac{144}{169} = \\frac{169}{169} = 1.
$$
A pont tehát valóban az egységkörön fekszik.`,
      },
      {
        text: `**b)** Az egységkörön $P(\\cos\\alpha; \\sin\\alpha)$, ezért:
$$
\\cos\\alpha = -\\frac{5}{13}, \\qquad \\sin\\alpha = \\frac{12}{13}.
$$
A tangens a kettő hányadosa:
$$
\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{12/13}{-5/13} = -\\frac{12}{5} = -2{,}4.
$$`,
      },
    ],
    answer: `$\\cos\\alpha = -\\dfrac{5}{13}$, $\\sin\\alpha = \\dfrac{12}{13}$, $\\operatorname{tg}\\alpha = -\\dfrac{12}{5}$.`,
  },

  // ── 3. példa (Tangens értelmezése) ─────────────────────────
  {
    type: 'example',
    title: 'Tangens kiszámítása és értelmezési tartomány vizsgálata',
    difficulty: 1,
    basedOn: 'A tangens értelmezése és értelmezési tartománya',
    problem: `Számítsd ki a következő kifejezés pontos értékét, és indokold, hogy a nevező nem nulla:
$$
A = \\operatorname{tg} 45^\\circ + \\operatorname{tg} 180^\\circ - \\sqrt{3} \\cdot \\operatorname{tg} 30^\\circ.
$$
Miért nem szerepelhetne egy ilyen kifejezésben a $\\operatorname{tg} 90^\\circ$ tag?`,
    figure: <TangentAxisFigure maxWidth={380} />,
    steps: [
      {
        text: `Helyettesítsük be a nevezetes szögek pontos tangensértékeit: $\\operatorname{tg} 45^\\circ = 1$, $\\operatorname{tg} 180^\\circ = \\dfrac{\\sin 180^\\circ}{\\cos 180^\\circ} = \\dfrac{0}{-1} = 0$, $\\operatorname{tg} 30^\\circ = \\dfrac{\\sqrt{3}}{3}$.`,
      },
      {
        text: `Végezzük el a műveleteket:
$$
A = 1 + 0 - \\sqrt{3} \\cdot \\frac{\\sqrt{3}}{3} = 1 - \\frac{3}{3} = 1 - 1 = 0.
$$`,
      },
      {
        text: `A $\\operatorname{tg} 90^\\circ = \\dfrac{\\sin 90^\\circ}{\\cos 90^\\circ} = \\dfrac{1}{0}$ kifejezés **nincs értelmezve**, mert nullával nem oszthatunk (geometriailag az $y$-tengely párhuzamos az $x = 1$ tangens-tengellyel).`,
      },
    ],
    answer: `$A = 0$; a $\\operatorname{tg} 90^\\circ$ azért nem értelmezett, mert $\\cos 90^\\circ = 0$.`,
  },

  // ── 4. példa (Síknegyedek előjelei) ────────────────────────
  {
    type: 'example',
    title: 'Síknegyed és kifejezés előjelének meghatározása',
    difficulty: 1,
    basedOn: 'Síknegyedek és a szögfüggvények előjelei',
    problem: `a) Melyik síknegyedbe esik a $\\beta \\in [0^\\circ; 360^\\circ]$ szög, ha $\\cos\\beta < 0$ és $\\operatorname{tg}\\beta > 0$?
b) Határozd meg a $K = \\sin 140^\\circ \\cdot \\cos 230^\\circ \\cdot \\operatorname{tg} 310^\\circ$ szorzat előjelét számológép nélkül!`,
    figure: <QuadrantSignsFigure maxWidth={380} />,
    steps: [
      {
        text: `**a)** A $\\cos\\beta < 0$ feltétel a II. és III. síknegyedben teljesül. Ezek közül a $\\operatorname{tg}\\beta > 0$ feltétel csak a **III. síknegyedben** ($180^\\circ < \\beta < 270^\\circ$) igaz, mert ott $\\sin\\beta$ és $\\cos\\beta$ is negatív.`,
      },
      {
        text: `**b)** Vizsgáljuk külön-külön a tényezők síknegyedét és előjelét:
- $140^\\circ$ a II. síknegyedben van $\\implies \\sin 140^\\circ > 0$ ($+$),
- $230^\\circ$ a III. síknegyedben van $\\implies \\cos 230^\\circ < 0$ ($-$),
- $310^\\circ$ a IV. síknegyedben van $\\implies \\operatorname{tg} 310^\\circ < 0$ ($-$).`,
      },
      {
        text: `A három tényező előjelének szorzata: $(+) \\cdot (-) \\cdot (-) = (+)$, tehát $K > 0$.`,
      },
    ],
    answer: `a) III. síknegyed; b) $K$ pozitív ($K > 0$).`,
  },

  // ── 5. példa (Kiegészítő és kerek szögek redukciója) ───────
  {
    type: 'example',
    title: 'Tompaszögek és homorúszögek pontos értéke redukcióval',
    difficulty: 2,
    basedOn: 'Kiegészítő és kerek szögek redukciója',
    problem: `Számítsd ki pontosan, számológép nélkül:
$$
B = \\sin 150^\\circ + \\cos 240^\\circ - \\operatorname{tg} 315^\\circ.
$$`,
    figure: <SupplementarySymmetryFigure maxWidth={380} />,
    steps: [
      {
        text: `Írjuk fel mindhárom szöget $180^\\circ$-hoz vagy $360^\\circ$-hoz képest, és határozzuk meg az előjelet a síknegyed alapján:
- $\\sin 150^\\circ = \\sin(180^\\circ - 30^\\circ) = +\\sin 30^\\circ = \\dfrac{1}{2}$ (II. negyed, $\\sin > 0$),
- $\\cos 240^\\circ = \\cos(180^\\circ + 60^\\circ) = -\\cos 60^\\circ = -\\dfrac{1}{2}$ (III. negyed, $\\cos < 0$),
- $\\operatorname{tg} 315^\\circ = \\operatorname{tg}(360^\\circ - 45^\\circ) = -\\operatorname{tg} 45^\\circ = -1$ (IV. negyed, $\\operatorname{tg} < 0$).`,
      },
      {
        text: `Helyettesítsük vissza az eredményeket (vigyázz a kettős mínuszra!):
$$
B = \\frac{1}{2} + \\left(-\\frac{1}{2}\\right) - (-1) = 0 + 1 = 1.
$$`,
      },
    ],
    answer: `$B = 1$.`,
  },

  // ── 6. példa (Alapösszefüggés I. síknegyedben) ─────────────
  {
    type: 'example',
    title: 'Alapösszefüggés: sin α és tg α kiszámítása cos α-ból',
    difficulty: 2,
    basedOn: 'Alapösszefüggések: sin²α + cos²α = 1 és tg α',
    problem: `Egy hegyesszög ($0^\\circ < \\alpha < 90^\\circ$) koszinusza $\\cos\\alpha = \\dfrac{8}{17}$. Számítsd ki $\\sin\\alpha$ és $\\operatorname{tg}\\alpha$ pontos értékét!`,
    figure: <PythagoreanIdentityFigure maxWidth={380} />,
    steps: [
      {
        text: `A $\\sin^2\\alpha + \\cos^2\\alpha = 1$ alapösszefüggésből:
$$
\\sin^2\\alpha = 1 - \\left(\\frac{8}{17}\\right)^2 = 1 - \\frac{64}{289} = \\frac{225}{289}.
$$`,
      },
      {
        text: `Gyökvonás után $\\sin\\alpha = \\pm\\dfrac{15}{17}$. Mivel $\\alpha$ hegyesszög (I. síknegyed), $\\sin\\alpha > 0$, tehát $\\sin\\alpha = \\dfrac{15}{17}$.`,
      },
      {
        text: `A tangens:
$$
\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{15/17}{8/17} = \\frac{15}{8} = 1{,}875.
$$`,
      },
    ],
    answer: `$\\sin\\alpha = \\dfrac{15}{17}$, $\\operatorname{tg}\\alpha = \\dfrac{15}{8}$.`,
  },

  // ── 7. példa (Egy szögfüggvényből a többi — tompaszög) ─────
  {
    type: 'example',
    title: 'Tompaszög koszinusza és tangense a szinuszából',
    difficulty: 2,
    basedOn: 'Egy szögfüggvényből a többi meghatározása',
    problem: `Tudjuk, hogy $\\alpha$ tompaszög ($90^\\circ < \\alpha < 180^\\circ$) és $\\sin\\alpha = \\dfrac{3}{5}$. Határozd meg $\\cos\\alpha$ és $\\operatorname{tg}\\alpha$ pontos értékét!`,
    steps: [
      {
        text: `Az alapösszefüggésből:
$$
\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}.
$$`,
      },
      {
        text: `Gyökvonással $\\cos\\alpha = \\pm\\dfrac{4}{5}$. Mivel $\\alpha$ **tompaszög** (II. síknegyed), a koszinusz **negatív**, tehát:
$$
\\cos\\alpha = -\\frac{4}{5}.
$$`,
      },
      {
        text: `A tangens a két előjeles érték hányadosa:
$$
\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{3/5}{-4/5} = -\\frac{3}{4} = -0{,}75.
$$`,
      },
    ],
    answer: `$\\cos\\alpha = -\\dfrac{4}{5}$, $\\operatorname{tg}\\alpha = -\\dfrac{3}{4}$.`,
  },

  // ── 8. példa (Nevezetes szögek vegyes kifejezésben) ────────
  {
    type: 'example',
    title: 'Nevezetes szögek radiánban megadott kifejezésben',
    difficulty: 2,
    basedOn: 'Nevezetes szögek szögfüggvényei 0°-tól 360°-ig',
    problem: `Számítsd ki pontosan a következő kifejezés értékét:
$$
C = 2\\sin\\frac{\\pi}{3} \\cdot \\cos\\frac{5\\pi}{6} + \\sin^2\\frac{3\\pi}{4}.
$$`,
    steps: [
      {
        text: `Váltsuk át fejben fokba a radiánokat (vagy olvassuk le közvetlenül): $\\dfrac{\\pi}{3} = 60^\\circ$, $\\dfrac{5\\pi}{6} = 150^\\circ$, $\\dfrac{3\\pi}{4} = 135^\\circ$.`,
      },
      {
        text: `Olvassuk ki a pontos értékeket:
$$
\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}, \\qquad \\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}, \\qquad \\sin 135^\\circ = \\frac{\\sqrt{2}}{2}.
$$`,
      },
      {
        text: `Helyettesítsük be és egyszerűsítsünk:
$$
C = 2 \\cdot \\frac{\\sqrt{3}}{2} \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = -\\frac{3}{2} + \\frac{2}{4} = -\\frac{3}{2} + \\frac{1}{2} = -1.
$$`,
      },
    ],
    answer: `$C = -1$.`,
  },

  // ── 9. példa (EMELT: Periodicitás és negatív szögek) ───────
  {
    type: 'example',
    levels: EMELT,
    title: 'Nagy és negatív szögek redukciója periodicitással',
    difficulty: 2,
    basedOn: 'Periodicitás és tetszőleges forgásszögek redukciója',
    problem: `Számítsd ki pontosan:
$$
D = \\sin 780^\\circ + \\cos(-210^\\circ) - \\operatorname{tg}\\left(\\frac{13\\pi}{4}\\right).
$$`,
    figure: <PeriodicityComplementaryFigure maxWidth={400} />,
    steps: [
      {
        text: `Redukáljuk az egyes tagokat a periodicitás és a paritás segítségével:
- $\\sin 780^\\circ = \\sin(780^\\circ - 2 \\cdot 360^\\circ) = \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$.
- A koszinusz páros függvény: $\\cos(-210^\\circ) = \\cos 210^\\circ = \\cos(180^\\circ + 30^\\circ) = -\\cos 30^\\circ = -\\dfrac{\\sqrt{3}}{2}$.
- A tangens periódusa $\\pi$: $\\operatorname{tg}\\left(\\dfrac{13\\pi}{4}\\right) = \\operatorname{tg}\\left(3\\pi + \\dfrac{\\pi}{4}\\right) = \\operatorname{tg}\\dfrac{\\pi}{4} = 1$.`,
      },
      {
        text: `Összevonva:
$$
D = \\frac{\\sqrt{3}}{2} + \\left(-\\frac{\\sqrt{3}}{2}\\right) - 1 = -1.
$$`,
      },
    ],
    answer: `$D = -1$.`,
  },

  // ── 10. példa (EMELT: 90° + α és 270° − α redukció) ────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Kifejezés egyszerűsítése 90° és 270° redukciókkal',
    difficulty: 3,
    basedOn: 'Periodicitás és tetszőleges forgásszögek redukciója',
    problem: `Egyszerűsítsd a következő kifejezést az értelmezési tartományán:
$$
E(\\alpha) = \\frac{\\sin(90^\\circ + \\alpha) \\cdot \\cos(180^\\circ - \\alpha)}{\\sin(360^\\circ - \\alpha) \\cdot \\cos(270^\\circ - \\alpha)}.
$$`,
    steps: [
      {
        text: `Redukáljuk mind a négy tényezőt a „bólogató” szabály segítségével (mintha $\\alpha$ hegyesszög lenne):
- $\\sin(90^\\circ + \\alpha) = +\\cos\\alpha$ (névváltás; II. negyedben $\\sin > 0$),
- $\\cos(180^\\circ - \\alpha) = -\\cos\\alpha$ (név marad; II. negyedben $\\cos < 0$),
- $\\sin(360^\\circ - \\alpha) = -\\sin\\alpha$ (név marad; IV. negyedben $\\sin < 0$),
- $\\cos(270^\\circ - \\alpha) = -\\sin\\alpha$ (névváltás; III. negyedben $\\cos < 0$).`,
      },
      {
        text: `Helyettesítsük be a kapott kifejezéseket:
$$
E(\\alpha) = \\frac{(\\cos\\alpha) \\cdot (-\\cos\\alpha)}{(-\\sin\\alpha) \\cdot (-\\sin\\alpha)} = \\frac{-\\cos^2\\alpha}{\\sin^2\\alpha} = -\\operatorname{ctg}^2\\alpha = -\\frac{1}{\\operatorname{tg}^2\\alpha}.
$$
(Értelmezve minden $\\alpha \\ne k \\cdot 180^\\circ$, $k \\in \\mathbb{Z}$ esetén.)`,
      },
    ],
    answer: `$E(\\alpha) = -\\dfrac{\\cos^2\\alpha}{\\sin^2\\alpha} = -\\operatorname{ctg}^2\\alpha$ ($\\sin\\alpha \\ne 0$).`,
  },

  // ── 11. példa (EMELT: Azonosság + tg α-ból érték) ──────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Szögfüggvények kiszámítása tg α-ból és kifejezés értéke',
    difficulty: 3,
    basedOn: 'Összetett trigonometrikus azonosságok és átalakítások',
    problem: `Tudjuk, hogy $\\operatorname{tg}\\alpha = -2$ és $\\dfrac{3\\pi}{2} < \\alpha < 2\\pi$.
a) Számítsd ki $\\cos\\alpha$ és $\\sin\\alpha$ pontos értékét!
b) Számítsd ki a $K = \\dfrac{2\\sin\\alpha + 3\\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}$ kifejezés pontos értékét!`,
    steps: [
      {
        text: `**a)** Használjuk az $1 + \\operatorname{tg}^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$ összefüggést:
$$
\\frac{1}{\\cos^2\\alpha} = 1 + (-2)^2 = 5 \\implies \\cos^2\\alpha = \\frac{1}{5} \\implies \\cos\\alpha = \\pm\\frac{1}{\\sqrt{5}}.
$$
Mivel $\\alpha \\in \\left(\\dfrac{3\\pi}{2}; 2\\pi\\right)$ (IV. síknegyed), $\\cos\\alpha > 0$, így $\\cos\\alpha = \\dfrac{1}{\\sqrt{5}} = \\dfrac{\\sqrt{5}}{5}$.`,
      },
      {
        text: `A szinusz a $\\sin\\alpha = \\operatorname{tg}\\alpha \\cdot \\cos\\alpha$ képlettel azonnal megvan (előjelhelyesen!):
$$
\\sin\\alpha = (-2) \\cdot \\frac{1}{\\sqrt{5}} = -\\frac{2}{\\sqrt{5}} = -\\frac{2\\sqrt{5}}{5}.
$$`,
      },
      {
        text: `**b)** Elegáns trükk: osszuk el $K$ számlálóját és nevezőjét $\\cos\\alpha$-val ($\\cos\\alpha \\ne 0$)! Így gyökökkel sem kell számolnunk:
$$
K = \\frac{2\\operatorname{tg}\\alpha + 3}{\\operatorname{tg}\\alpha - 1} = \\frac{2 \\cdot (-2) + 3}{-2 - 1} = \\frac{-1}{-3} = \\frac{1}{3}.
$$`,
      },
    ],
    answer: `a) $\\cos\\alpha = \\dfrac{\\sqrt{5}}{5}$, $\\sin\\alpha = -\\dfrac{2\\sqrt{5}}{5}$; b) $K = \\dfrac{1}{3}$.`,
  },

  // ─────────────────────────────────────────────────────────────
  // Tipikus hibák (5 db)
  // ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    title: 'Tipikus érettségi hibák',
  },
  {
    type: 'mistake',
    title: 'Előjel elfelejtése gyökvonásnál (síknegyed figyelmen kívül hagyása)',
    wrong: `Tudjuk, hogy $\\alpha$ tompaszög és $\\sin\\alpha = 0{,}6$, ezért $\\cos\\alpha = \\sqrt{1 - 0{,}36} = 0{,}8$.`,
    why: `A négyzetgyök mindig nemnegatív, de az egyenlet $\\cos^2\\alpha = 0{,}64$, amelynek **két** megoldása van: $+0{,}8$ és $-0{,}8$. Tompaszögnél ($90^\\circ < \\alpha < 180^\\circ$) a koszinusz **negatív**!`,
    right: `Mivel $\\alpha$ a II. síknegyedben van, $\\cos\\alpha < 0$, tehát $\\cos\\alpha = -\\sqrt{1 - 0{,}36} = -0{,}8$.`,
  },
  {
    type: 'mistake',
    title: 'Fok és radián összekeverése számológépen és képletekben',
    wrong: `Beütöttem a számológépbe, hogy $\\sin 30$, és $-0{,}988$-at kaptam — biztos hibás a gép!`,
    why: `A számológép **RAD** (radián) módban volt, ezért $30$ radián (kb. $1719^\\circ$) szinuszát számolta ki $30^\\circ$ helyett!`,
    right: `Mindig ellenőrizd a kijelzőn a **DEG** / **RAD** jelzést! Fokos feladatnál DEG módban $\\sin 30^\\circ = 0{,}5$; radiánosnál $\\sin\\frac{\\pi}{6} = 0{,}5$.`,
  },
  {
    type: 'mistake',
    title: 'A tg 90° értékének 0-nak vagy 1-nek vélése',
    wrong: `Mivel $\\sin 90^\\circ = 1$ és $\\cos 90^\\circ = 0$, ezért $\\operatorname{tg} 90^\\circ = 0$.`,
    why: `A $\\operatorname{tg} 90^\\circ = \\dfrac{\\sin 90^\\circ}{\\cos 90^\\circ} = \\dfrac{1}{0}$ hányadosban a **nevező** nulla! Nullával való osztás nincs értelmezve (nem nulla és nem egy).`,
    right: `A $\\operatorname{tg} 90^\\circ$ (és $\\operatorname{tg} 270^\\circ$) **nem értelmezett**. A $0$ érték $\\operatorname{tg} 0^\\circ$-nál és $\\operatorname{tg} 180^\\circ$-nál fordul elő.`,
  },
  {
    type: 'mistake',
    title: 'A szinusz és a koszinusz tengelyének felcserélése',
    wrong: `Az egységkörön a $P\\left(\\frac{1}{2}; -\\frac{\\sqrt{3}}{2}\\right)$ ponthoz $\\sin\\alpha = \\frac{1}{2}$ és $\\cos\\alpha = -\\frac{\\sqrt{3}}{2}$ tartozik.`,
    why: `Az egységkörön az első ($x$) koordináta mindig a **koszinusz**, a második ($y$) koordináta a **szinusz** — nem fordítva!`,
    right: `$P(\\cos\\alpha; \\sin\\alpha)$, tehát $\\cos\\alpha = \\dfrac{1}{2}$ és $\\sin\\alpha = -\\dfrac{\\sqrt{3}}{2}$.`,
  },
  {
    type: 'mistake',
    title: 'Redukciós előjelhiba: cos(180° − α) = cos α tévhit',
    wrong: `Mivel $\\sin 120^\\circ = \\sin 60^\\circ$, ezért $\\cos 120^\\circ = \\cos 60^\\circ = \\frac{1}{2}$.`,
    why: `Kiegészítő szögeknél ($180^\\circ - \\alpha$) a két pont az $y$-tengelyre szimmetrikus: a magasságuk ($\\sin$) azonos, de az $x$-koordinátájuk ($\\cos$) **ellentett előjelű**!`,
    right: `$\\cos 120^\\circ = \\cos(180^\\circ - 60^\\circ) = -\\cos 60^\\circ = -\\dfrac{1}{2}$.`,
  },

  // ─────────────────────────────────────────────────────────────
  // Érettségi feladatok OH-stílusú pontozással (2 KOZEP + 2 EMELT)
  // ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    title: 'Így jöhet az érettségin',
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Radián és tompaszög szögfüggvényei',
    points: 4,
    problem: `a) Váltsd át fokba a $\\dfrac{2\\pi}{3}$ radián szöget!
b) Számítsd ki a $\\sin 120^\\circ \\cdot \\cos 150^\\circ$ szorzat pontos értékét!`,
    steps: [
      {
        text: `**a)** $\\pi = 180^\\circ$ behelyettesítésével:
$$
\\frac{2\\pi}{3} = \\frac{2 \\cdot 180^\\circ}{3} = 120^\\circ.
$$`,
      },
      {
        text: `**b)** Kiegészítő szögekkel:
$$
\\sin 120^\\circ = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}, \\qquad \\cos 150^\\circ = -\\cos 30^\\circ = -\\frac{\\sqrt{3}}{2}.
$$
A szorzatuk:
$$
\\frac{\\sqrt{3}}{2} \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) = -\\frac{3}{4}.
$$`,
      },
    ],
    answer: `a) $120^\\circ$; b) $-\\dfrac{3}{4}$.`,
    scoring: [
      'a) A helyes átváltás ($120^\\circ$): 1 pont.',
      'b) $\\sin 120^\\circ = \\frac{\\sqrt{3}}{2}$ pontos értéke: 1 pont.',
      'b) $\\cos 150^\\circ = -\\frac{\\sqrt{3}}{2}$ pontos értéke (előjellel): 1 pont.',
      'b) A szorzat pontos értéke ($-\\frac{3}{4}$): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Szögfüggvények adott síknegyedben és körív',
    points: 10,
    problem: `Egy $\\alpha$ szögről tudjuk, hogy $180^\\circ < \\alpha < 270^\\circ$ és $\\cos\\alpha = -\\dfrac{5}{13}$.
a) Határozd meg $\\sin\\alpha$ és $\\operatorname{tg}\\alpha$ pontos értékét!
b) Számítsd ki az $\\alpha$ szög nagyságát fokban, egy tizedesjegyre kerekítve!
c) Egy $r = 12\\text{ cm}$ sugarú körben mekkora a $\\dfrac{5\\pi}{6}$ radián középponti szöghöz tartozó körív hossza, illetve hány fok ez a szög?`,
    steps: [
      {
        text: `**a)** Az alapösszefüggésből:
$$
\\sin^2\\alpha = 1 - \\left(-\\frac{5}{13}\\right)^2 = 1 - \\frac{25}{169} = \\frac{144}{169} \\implies \\sin\\alpha = \\pm\\frac{12}{13}.
$$
Mivel $\\alpha$ a III. síknegyedben van, $\\sin\\alpha < 0$, tehát $\\sin\\alpha = -\\dfrac{12}{13}$.
Innen $\\operatorname{tg}\\alpha = \\dfrac{-12/13}{-5/13} = \\dfrac{12}{5} = 2{,}4$.`,
      },
      {
        text: `**b)** Keressük meg a hozzá tartozó $\\alpha_0$ hegyesszöget: $\\cos\\alpha_0 = \\dfrac{5}{13} \\implies \\alpha_0 \\approx 67{,}4^\\circ$. Mivel $\\alpha$ a III. síknegyedben van:
$$
\\alpha = 180^\\circ + \\alpha_0 \\approx 180^\\circ + 67{,}4^\\circ = 247{,}4^\\circ.
$$`,
      },
      {
        text: `**c)** A szög fokban: $\\dfrac{5\\pi}{6} = \\dfrac{5 \\cdot 180^\\circ}{6} = 150^\\circ$. A körív hossza az $i = r \\cdot \\alpha_{\\text{rad}}$ képlettel:
$$
i = 12 \\cdot \\frac{5\\pi}{6} = 10\\pi \\approx 31{,}4\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $\\sin\\alpha = -\\dfrac{12}{13}$, $\\operatorname{tg}\\alpha = \\dfrac{12}{5}$; b) $\\alpha \\approx 247{,}4^\\circ$; c) $150^\\circ$, $i = 10\\pi \\approx 31{,}4\\text{ cm}$.`,
    scoring: [
      'a) $\\sin^2\\alpha = \\frac{144}{169}$ felírása az alapösszefüggésből: 1 pont.',
      'a) A III. síknegyed miatti negatív előjel kiválasztása ($\\sin\\alpha = -\\frac{12}{13}$): 2 pont.',
      'a) $\\operatorname{tg}\\alpha = \\frac{12}{5}$ kiszámítása: 1 pont.',
      'b) A segéd-hegyesszög ($\\approx 67{,}4^\\circ$) és a $180^\\circ + \\alpha_0 \\approx 247{,}4^\\circ$ szög meghatározása: 1 + 2 pont.',
      'c) Az átváltás ($150^\\circ$) és az ívhossz kiszámítása ($10\\pi \\approx 31{,}4\\text{ cm}$): 1 + 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Redukciós képletek és kifejezés egyszerűsítése',
    points: 12,
    problem: `Adott a következő trigonometrikus kifejezés:
$$
F(x) = \\frac{\\sin(180^\\circ + x) \\cdot \\cos(90^\\circ - x)}{\\cos(180^\\circ - x)} + \\sin(270^\\circ + x).
$$
a) Határozd meg $F(x)$ értelmezési tartományát a $[0^\\circ; 360^\\circ]$ intervallumon!
b) Hozd $F(x)$-et a lehető legegyszerűbb alakra!
c) Számítsd ki $F(x)$ pontos értékét, ha $x \\in (90^\\circ; 180^\\circ)$ és $\\sin x = \\dfrac{2}{3}$!`,
    steps: [
      {
        text: `**a)** A nevező nem lehet nulla: $\\cos(180^\\circ - x) = -\\cos x \\ne 0 \\iff \\cos x \\ne 0$. A $[0^\\circ; 360^\\circ]$ intervallumon tehát $x \\ne 90^\\circ$ és $x \\ne 270^\\circ$.`,
      },
      {
        text: `**b)** Redukáljuk az egyes tényezőket:
- $\\sin(180^\\circ + x) = -\\sin x$,
- $\\cos(90^\\circ - x) = \\sin x$,
- $\\cos(180^\\circ - x) = -\\cos x$,
- $\\sin(270^\\circ + x) = -\\cos x$.

Helyettesítsük be és hozzuk közös nevezőre:
$$
F(x) = \\frac{(-\\sin x) \\cdot \\sin x}{-\\cos x} - \\cos x = \\frac{\\sin^2 x}{\\cos x} - \\cos x = \\frac{\\sin^2 x - \\cos^2 x}{\\cos x}.
$$
(Ez az alak tovább egyszerűsíthető $\\frac{2\\sin^2 x - 1}{\\cos x}$ vagy $\\frac{1 - 2\\cos^2 x}{\\cos x}$ formára is.)`,
      },
      {
        text: `**c)** Mivel $\\sin x = \\dfrac{2}{3}$ és $x \\in (90^\\circ; 180^\\circ)$ (II. síknegyed, $\\cos x < 0$):
$$
\\cos^2 x = 1 - \\frac{4}{9} = \\frac{5}{9} \\implies \\cos x = -\\frac{\\sqrt{5}}{3}.
$$
Helyettesítsük be $F(x) = \\dfrac{\\sin^2 x - \\cos^2 x}{\\cos x}$-be:
$$
F(x) = \\frac{\\frac{4}{9} - \\frac{5}{9}}{-\\frac{\\sqrt{5}}{3}} = \\frac{-\\frac{1}{9}}{-\\frac{\\sqrt{5}}{3}} = \\frac{1}{3\\sqrt{5}} = \\frac{\\sqrt{5}}{15}.
$$`,
      },
    ],
    answer: `a) $x \\in [0^\\circ; 360^\\circ] \\setminus \\{90^\\circ; 270^\\circ\\}$; b) $F(x) = \\dfrac{\\sin^2 x - \\cos^2 x}{\\cos x}$; c) $F(x) = \\dfrac{\\sqrt{5}}{15}$.`,
    scoring: [
      'a) A nevező vizsgálata és a két kizárt szög ($90^\\circ, 270^\\circ$) megadása: 2 pont.',
      'b) A négy redukciós képlet helyes felírása: 4 pont (1–1 pont).',
      'b) Az összevonás és közös nevezőre hozás: 2 pont.',
      'c) $\\cos x = -\\frac{\\sqrt{5}}{3}$ meghatározása a II. síknegyed figyelembevételével: 2 pont.',
      'c) A helyettesítés és gyöktelenített pontos végeredmény ($\\frac{\\sqrt{5}}{15}$): 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Trigonometrikus azonosság igazolása és alkalmazása',
    points: 14,
    problem: `a) Igazold, hogy minden olyan $\\alpha$ szögre, amelyre a kifejezés értelmezett, teljesül az alábbi azonosság:
$$
\\frac{1 - \\sin^2\\alpha}{1 + \\operatorname{tg}^2\\alpha} + \\sin^2\\alpha \\cdot (1 + \\cos^2\\alpha) = 1.
$$
b) Tudjuk, hogy $\\operatorname{tg}\\beta = -\\dfrac{3}{4}$ és $\\beta \\in \\left(\\dfrac{\\pi}{2}; \\pi\\right)$. Számítsd ki $\\sin\\beta$, $\\cos\\beta$, valamint a $\\dfrac{\\sin(\\pi - \\beta) + 2\\cos(-\\beta)}{\\cos\\left(\\frac{\\pi}{2} - \\beta\\right)}$ kifejezés pontos értékét!`,
    steps: [
      {
        text: `**a)** Alakítsuk át a bal oldalt! Használjuk a $1 - \\sin^2\\alpha = \\cos^2\\alpha$ és a $1 + \\operatorname{tg}^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$ azonosságokat:
$$
\\text{Bal oldal} = \\frac{\\cos^2\\alpha}{\\frac{1}{\\cos^2\\alpha}} + \\sin^2\\alpha + \\sin^2\\alpha\\cos^2\\alpha = \\cos^4\\alpha + \\sin^2\\alpha + \\sin^2\\alpha\\cos^2\\alpha.
$$`,
      },
      {
        text: `Emeljünk ki $\\cos^2\\alpha$-t az első és a harmadik tagból:
$$
\\cos^2\\alpha(\\cos^2\\alpha + \\sin^2\\alpha) + \\sin^2\\alpha = \\cos^2\\alpha \\cdot 1 + \\sin^2\\alpha = 1 = \\text{Jobb oldal}.
$$
Az azonosság tehát minden $\\cos\\alpha \\ne 0$ esetén igaz.`,
      },
      {
        text: `**b)** Mivel $\\operatorname{tg}\\beta = -\\dfrac{3}{4}$ és $\\beta$ a II. síknegyedben van ($\\cos\\beta < 0$, $\\sin\\beta > 0$):
$$
\\frac{1}{\\cos^2\\beta} = 1 + \\frac{9}{16} = \\frac{25}{16} \\implies \\cos^2\\beta = \\frac{16}{25} \\implies \\cos\\beta = -\\frac{4}{5}.
$$
Innen $\\sin\\beta = \\operatorname{tg}\\beta \\cdot \\cos\\beta = \\left(-\\dfrac{3}{4}\\right) \\cdot \\left(-\\dfrac{4}{5}\\right) = \\dfrac{3}{5}$.`,
      },
      {
        text: `Redukáljuk a kért kifejezést: $\\sin(\\pi - \\beta) = \\sin\\beta$, $\\cos(-\\beta) = \\cos\\beta$, $\\cos\\left(\\dfrac{\\pi}{2} - \\beta\\right) = \\sin\\beta$:
$$
\\frac{\\sin\\beta + 2\\cos\\beta}{\\sin\\beta} = 1 + 2 \\cdot \\frac{\\cos\\beta}{\\sin\\beta} = 1 + \\frac{2}{\\operatorname{tg}\\beta} = 1 + \\frac{2}{-3/4} = 1 - \\frac{8}{3} = -\\frac{5}{3}.
$$`,
      },
    ],
    answer: `a) Igazoltuk ($\\cos\\alpha \\ne 0$); b) $\\cos\\beta = -\\dfrac{4}{5}$, $\\sin\\beta = \\dfrac{3}{5}$, a kifejezés értéke $-\\dfrac{5}{3}$.`,
    scoring: [
      'a) Az értelmezési tartomány ($\\cos\\alpha \\ne 0$) megjegyzése: 1 pont.',
      'a) A $1 - \\sin^2\\alpha = \\cos^2\\alpha$ és $1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ behelyettesítése: 3 pont.',
      'a) A kiemelés és a $\\sin^2\\alpha + \\cos^2\\alpha = 1$ alkalmazása az $1$ eredményig: 3 pont.',
      'b) $\\cos\\beta = -\\frac{4}{5}$ és $\\sin\\beta = \\frac{3}{5}$ pontos kiszámítása: 2 + 1 pont.',
      'b) A három redukciós képlet alkalmazása és a pontos végeredmény ($-\\frac{5}{3}$): 2 + 2 pont.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik képletet vagy redukciós szabályt felelevenítenéd, ugorj vissza a **Tananyag** fülre!',
  },
];
