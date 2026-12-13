import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  PeriodicityComplementaryFigure,
  PythagoreanIdentityFigure,
  QuadrantSignsFigure,
  RadianDefinitionFigure,
  SpecialAnglesCircleFigure,
  SupplementarySymmetryFigure,
  TangentAxisFigure,
  UnitCircleCoordsFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.2 A szögfüggvények általánosítása, egységkör – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egysegkorTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Az egységkör és az ívmérték a trigonometria **legfontosabb alapja** a középszintű érettségin. Az I. részben rendszeresen megjelennek 2–3 pontos rövid kérdések: fok és radián átváltása, tompaszögek ($120^\\circ, 135^\\circ, 150^\\circ$) pontos szinusza vagy koszinusza, illetve a $\\sin^2\\alpha + \\cos^2\\alpha = 1$ összefüggés alkalmazása. A II. részben a tompaszögek szögfüggvényeire a koszinusztételnél, a területképletnél és a geometriai számításoknál is folyamatosan szükséged lesz. A **2024-től érvényes vizsgaleírás** szerint középszinten a $[0^\\circ; 360^\\circ]$ (azaz $[0; 2\\pi]$) tartományban mozgunk, negatív szögekre épülő feladatok nem fordulnak elő.`,
    typicalTasks: [
      'Váltsd át radiánba a $150^\\circ$-os szöget, és fokba a $\\frac{3\\pi}{4}$ radiánt!',
      'Add meg a $\\sin 120^\\circ$, $\\cos 135^\\circ$ és $\\operatorname{tg} 150^\\circ$ pontos értékét!',
      'Tudjuk, hogy $\\alpha$ tompaszög ($90^\\circ < \\alpha < 180^\\circ$) és $\\sin\\alpha = \\frac{3}{5}$. Számítsd ki $\\cos\\alpha$ és $\\operatorname{tg}\\alpha$ értékét!',
      'Melyik síknegyedbe esik az $\\alpha \\in [0^\\circ; 360^\\circ]$ szög, ha $\\sin\\alpha < 0$ és $\\cos\\alpha > 0$?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszint teljes anyaga mellett a **tetszőleges (akár negatív vagy $360^\\circ$-nál nagyobb) forgásszögek**, a **periodicitás** ($360^\\circ \\cdot k$, illetve $2k\\pi$), a **$90^\\circ + \\alpha$ és $270^\\circ \\pm \\alpha$ redukciós képletek**, valamint az **összetett trigonometrikus kifejezések egyszerűsítése és azonosságok igazolása** kap kiemelt szerepet. Az $1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ összefüggés és az előjelszabályok biztos ismerete nélkülözhetetlen a trigonometrikus egyenletekhez és az analízis témakörhöz is.`,
    typicalTasks: [
      'Add meg a $\\sin 780^\\circ$, $\\cos(-210^\\circ)$ és $\\operatorname{tg}\\left(\\frac{11\\pi}{6}\\right)$ pontos értékét!',
      'Egyszerűsítsd a $\\frac{\\sin(90^\\circ + \\alpha) \\cdot \\cos(180^\\circ - \\alpha)}{\\cos(270^\\circ - \\alpha)}$ kifejezést!',
      'Tudjuk, hogy $\\operatorname{tg}\\alpha = -2$ és $\\alpha \\in \\left(\\frac{3\\pi}{2}; 2\\pi\\right)$. Számítsd ki $\\sin\\alpha$ és $\\cos\\alpha$ pontos értékét!',
      'Igazold a $\\frac{1}{1 + \\operatorname{tg}^2\\alpha} + \\sin^2\\alpha = 1$ azonosságot az értelmezési tartományán!',
    ],
  },
  {
    type: 'text',
    body: `Derékszögű háromszögben eddig csak **hegyesszögek** ($0^\\circ < \\alpha < 90^\\circ$) szinuszát, koszinuszát és tangensét tudtuk értelmezni. A geometriában és a fizikában azonban gyakran találkozunk tompaszögekkel ($120^\\circ$), egyenesszöggel ($180^\\circ$), homorúszögekkel ($240^\\circ$) vagy akár több teljes fordulattal is. Az **egységkör** elegáns hidat épít: minden hegyesszögre pontosan ugyanazt adja, mint a derékszögű háromszög, de közben természetesen kiterjeszti a szögfüggvényeket **minden valós szögre**.`,
  },

  // ── 1. Forgásszög az egységkörön ────────────────────────────
  { type: 'section', title: 'Forgásszög az egységkörön' },
  {
    type: 'definition',
    term: 'Egységkör és forgásszög',
    body: `Az **egységkör** a derékszögű koordináta-rendszer origó ($O(0; 0)$) középpontú, $r = 1$ sugarú köre. A **forgásszöget** úgy kapjuk, hogy a pozitív $x$-tengely $OA$ egységvektorát ($A(1; 0)$) az origó körül elforgatjuk:
- **pozitív irány** az óramutató járásával **ellentétes** forgás (felfelé, az I. síknegyed felé),
- **negatív irány** az óramutató járásával **megegyező** forgás (lefelé, a IV. síknegyed felé).`,
  },
  {
    type: 'rule',
    title: 'A négy síknegyed szögtartományai',
    body: `Egy $[0^\\circ; 360^\\circ)$ tartományba eső forgásszög az $OA$ sugarat az egységkör egyetlen $P$ pontjába forgatja. A tengelyek a síkot négy **síknegyedre** osztják:
- **I. síknegyed:** $0^\\circ < \\alpha < 90^\\circ$ (hegyesszögek),
- **II. síknegyed:** $90^\\circ < \\alpha < 180^\\circ$ (tompaszögek),
- **III. síknegyed:** $180^\\circ < \\alpha < 270^\\circ$,
- **IV. síknegyed:** $270^\\circ < \\alpha < 360^\\circ$.

A $0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ, 360^\\circ$ szögek a koordinátatengelyekre esnek (**tengelyszögek**), nem tartoznak egyik nyílt síknegyedhez sem.`,
  },
  {
    type: 'tip',
    title: 'Hogyan jegyezd meg a forgásirányt?',
    body: `A pozitív forgásirány mindig az I. $\\to$ II. $\\to$ III. $\\to$ IV. síknegyedek sorrendjét követi: $0^\\circ$ jobbra, $90^\\circ$ felfelé, $180^\\circ$ balra, $270^\\circ$ lefelé, $360^\\circ$ újra jobbra.`,
  },

  // ── 2. Ívmérték (radián) és átváltás fokból radiánba ───────
  { type: 'section', title: 'Ívmérték (radián) és átváltás fokból radiánba' },
  {
    type: 'definition',
    term: 'Ívmérték (radián)',
    body: `Egy középponti szög **ívmértéke (radiánban mért értéke)** az egységkörön ($r = 1$) a szöghöz tartozó körív hossza. Általános $r$ sugarú körben a szög radiánban mért nagysága a körív hosszának ($i$) és a sugárnak ($r$) a hányadosa:
$$
\\alpha_{\\text{rad}} = \\frac{i}{r}.
$$
Az **1 radián** az a középponti szög, amelyhez a sugárral egyenlő hosszúságú körív ($i = r$) tartozik ($1\\text{ rad} \\approx 57{,}3^\\circ$).`,
  },
  {
    type: 'figure',
    figure: <RadianDefinitionFigure />,
    caption: '1 radiánnál az ívhossz megegyezik a sugárral (i = r); a félkör ívhossza r·π, ezért 180° = π radián.',
  },
  {
    type: 'rule',
    title: 'Átváltás fok és radián között',
    body: `Mivel a teljes kör kerülete $2r\\pi$, a teljes szög $360^\\circ = 2\\pi\\text{ rad}$, az egyenesszög pedig:
$$
180^\\circ = \\pi\\text{ rad}.
$$
Innen a két átváltási képlet:
- **Fokból radiánba:** szorozzuk $\\dfrac{\\pi}{180^\\circ}$-kal:
$$
\\alpha_{\\text{rad}} = \\alpha_{\\text{fok}} \\cdot \\frac{\\pi}{180^\\circ}.
$$
- **Radiánból fokba:** cseréljük le $\\pi$-t $180^\\circ$-ra (azaz szorozzunk $\\dfrac{180^\\circ}{\\pi}$-vel):
$$
\\alpha_{\\text{fok}} = \\alpha_{\\text{rad}} \\cdot \\frac{180^\\circ}{\\pi}.
$$`,
  },
  {
    type: 'tip',
    title: 'Villámgyors átváltás fejben',
    body: `Radiánból fokba a leggyorsabb trükk, hogy egyszerűen beírod $\\pi = 180^\\circ$! Például $\\dfrac{5\\pi}{6} = \\dfrac{5 \\cdot 180^\\circ}{6} = 5 \\cdot 30^\\circ = 150^\\circ$. Fokból radiánba pedig egyszerűsítsd a $\\dfrac{\\text{fok}}{180}$ törtet, és írd mellé a $\\pi$-t: $135^\\circ \\to \\dfrac{135}{180}\\pi = \\dfrac{3\\pi}{4}$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $120^\\circ$ ívmértékben (radiánban)?`,
        options: ['$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$'],
        correct: 1,
        feedback: `$120^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{120}{180}\\pi = \\frac{2\\pi}{3}$.`,
      },
      {
        question: `Hány fok a $\\frac{5\\pi}{4}$ radián?`,
        options: ['$135^\\circ$', '$210^\\circ$', '$225^\\circ$', '$240^\\circ$'],
        correct: 2,
        feedback: `Helyettesítsük be $\\pi = 180^\\circ$-ot: $\\frac{5 \\cdot 180^\\circ}{4} = 5 \\cdot 45^\\circ = 225^\\circ$.`,
      },
      {
        question: `Melyik síknegyedbe esik a $250^\\circ$-os forgásszög?`,
        options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
        correct: 2,
        feedback: `Mivel $180^\\circ < 250^\\circ < 270^\\circ$, a $250^\\circ$ a III. síknegyedbe esik.`,
      },
    ],
  },

  // ── 3. A szinusz és a koszinusz értelmezése az egységkörön ─
  { type: 'section', title: 'A szinusz és a koszinusz értelmezése az egységkörön' },
  {
    type: 'definition',
    term: 'Szinusz és koszinusz az egységkörön',
    body: `Forgassuk el az $A(1; 0)$ pontot az origó körül $\\alpha$ szöggel az egységkör $P(x; y)$ pontjába! Ekkor:
- az $\\alpha$ szög **koszinusza** a $P$ pont **első ($x$) koordinátája**: $\\cos\\alpha = x$,
- az $\\alpha$ szög **szinusza** a $P$ pont **második ($y$) koordinátája**: $\\sin\\alpha = y$.

Röviden: az egységkörön minden forgásszöghöz tartozó pont koordinátái:
$$
P(\\cos\\alpha; \\sin\\alpha).
$$`,
  },
  {
    type: 'figure',
    figure: <UnitCircleCoordsFigure />,
    caption: 'Az egységkörön a P pont x-koordinátája a koszinusz (cos α), y-koordinátája a szinusz (sin α).',
  },
  {
    type: 'rule',
    title: 'Értelmezési tartomány és értékkészlet',
    body: `Mivel az egységkör minden pontjára $-1 \\le x \\le 1$ és $-1 \\le y \\le 1$, ezért **minden valós $\\alpha$ szögre**:
$$
-1 \\le \\sin\\alpha \\le 1 \\qquad \\text{és} \\qquad -1 \\le \\cos\\alpha \\le 1.
$$
A $\\sin\\alpha$ és a $\\cos\\alpha$ tehát **minden valós számra értelmezett**, és értékük soha nem lehet $1$-nél nagyobb vagy $-1$-nél kisebb.`,
  },
  {
    type: 'tip',
    title: 'Soha ne cseréld fel: x = cos, y = sin!',
    body: `Könnyű megjegyezni ábécérendben is: **(c, s)** mint **(x, y)**! Vagy ellenőrizd $0^\\circ$-nál: az $A(1; 0)$ pontnál $x = 1 = \\cos 0^\\circ$ és $y = 0 = \\sin 0^\\circ$.`,
  },

  // ── 4. A tangens értelmezése és értelmezési tartománya ─────
  { type: 'section', title: 'A tangens értelmezése és értelmezési tartománya' },
  {
    type: 'rule',
    title: 'A tangens definíciója és értelmezési tartománya',
    body: `Egy $\\alpha$ szög **tangensét** a szinusz és a koszinusz hányadosaként értelmezzük, amennyiben $\\cos\\alpha \\ne 0$:
$$
\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} \\qquad (\\cos\\alpha \\ne 0).
$$
Mivel a $0$-val való osztás nem értelmezett, $\\operatorname{tg}\\alpha$ **nem létezik**, ha $\\cos\\alpha = 0$, azaz:
- $[0^\\circ; 360^\\circ]$-on: $\\alpha = 90^\\circ$ és $\\alpha = 270^\\circ$ (radiánban $\\dfrac{\\pi}{2}$ és $\\dfrac{3\\pi}{2}$),
- általánosan (emelt szinten): $\\alpha \\ne 90^\\circ + k \\cdot 180^\\circ$, azaz $\\alpha \\ne \\dfrac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$).

A tangens értékkészlete a teljes valós számhalmaz ($\\mathbb{R}$): a tangens tehát $1$-nél nagyobb is lehet (pl. $\\operatorname{tg} 60^\\circ = \\sqrt{3} \\approx 1{,}73$).`,
  },
  {
    type: 'figure',
    figure: <TangentAxisFigure />,
    caption: 'A tangens geometriai képe: az OP egyenes az x = 1 érintőt (tangens-tengely) a T(1; tg α) pontban metszi. 90°-nál az OP függőleges, párhuzamos az érintővel, ezért nincs metszéspont.',
  },

  // ── 5. Nevezetes szögek szögfüggvényei 0°-tól 360°-ig ──────
  { type: 'section', title: 'Nevezetes szögek szögfüggvényei 0°-tól 360°-ig' },
  {
    type: 'rule',
    title: 'Nevezetes szögek értéktáblázata',
    body: `Az alábbi táblázat foglalja össze az érettségin leggyakrabban előforduló szögek pontos szögfüggvény-értékeit:

| Fok | Radián | $\\sin\\alpha$ | $\\cos\\alpha$ | $\\operatorname{tg}\\alpha$ |
| :---: | :---: | :---: | :---: | :---: |
| $0^\\circ$ | $0$ | $0$ | $1$ | $0$ |
| $30^\\circ$ | $\\frac{\\pi}{6}$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{3}}{3}$ |
| $45^\\circ$ | $\\frac{\\pi}{4}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $1$ |
| $60^\\circ$ | $\\frac{\\pi}{3}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{2}$ | $\\sqrt{3}$ |
| $90^\\circ$ | $\\frac{\\pi}{2}$ | $1$ | $0$ | nincs |
| $120^\\circ$ | $\\frac{2\\pi}{3}$ | $\\frac{\\sqrt{3}}{2}$ | $-\\frac{1}{2}$ | $-\\sqrt{3}$ |
| $135^\\circ$ | $\\frac{3\\pi}{4}$ | $\\frac{\\sqrt{2}}{2}$ | $-\\frac{\\sqrt{2}}{2}$ | $-1$ |
| $150^\\circ$ | $\\frac{5\\pi}{6}$ | $\\frac{1}{2}$ | $-\\frac{\\sqrt{3}}{2}$ | $-\\frac{\\sqrt{3}}{3}$ |
| $180^\\circ$ | $\\pi$ | $0$ | $-1$ | $0$ |
| $270^\\circ$ | $\\frac{3\\pi}{2}$ | $-1$ | $0$ | nincs |
| $360^\\circ$ | $2\\pi$ | $0$ | $1$ | $0$ |`,
  },
  {
    type: 'figure',
    figure: <SpecialAnglesCircleFigure />,
    caption: 'A nevezetes szögek elhelyezkedése az egységkörön fokban és radiánban — azonos színű szögek szimmetrikusak az y-tengelyre.',
  },
  {
    type: 'tip',
    title: 'A 0, 1, 2, 3, 4 gyökös trükk',
    body: `A $0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$ szinusza egyszerűen $\\dfrac{\\sqrt{0}}{2}, \\dfrac{\\sqrt{1}}{2}, \\dfrac{\\sqrt{2}}{2}, \\dfrac{\\sqrt{3}}{2}, \\dfrac{\\sqrt{4}}{2}$ — a koszinusz ugyanez visszafelé! A tompaszögeket pedig nem kell külön magolni: $180^\\circ - \\alpha$ kiegészítéssel pillanatok alatt leolvashatod.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az egységkörön egy forgásszöghöz tartozó pont koordinátái $P\\left(-\\frac{1}{2}; \\frac{\\sqrt{3}}{2}\\right)$. Mennyi $\\cos\\alpha$ és $\\sin\\alpha$?`,
        options: [
          '$\\cos\\alpha = \\frac{\\sqrt{3}}{2},\\ \\sin\\alpha = -\\frac{1}{2}$',
          '$\\cos\\alpha = -\\frac{1}{2},\\ \\sin\\alpha = \\frac{\\sqrt{3}}{2}$',
          '$\\cos\\alpha = \\frac{1}{2},\\ \\sin\\alpha = \\frac{\\sqrt{3}}{2}$',
          '$\\cos\\alpha = -\\frac{\\sqrt{3}}{2},\\ \\sin\\alpha = \\frac{1}{2}$',
        ],
        correct: 1,
        feedback: `Mindig $P(\\cos\\alpha; \\sin\\alpha)$, tehát az első koordináta a koszinusz ($-\\frac{1}{2}$), a második a szinusz ($\\frac{\\sqrt{3}}{2}$).`,
      },
      {
        question: `Melyik szög esetén **nem értelmezett** a $\\operatorname{tg}\\alpha$ függvény a $[0^\\circ; 360^\\circ]$ intervallumon?`,
        options: ['$0^\\circ$ és $180^\\circ$', '$45^\\circ$ és $225^\\circ$', '$90^\\circ$ és $270^\\circ$', '$180^\\circ$ és $360^\\circ$'],
        correct: 2,
        feedback: `$\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$, amely akkor nincs értelmezve, ha $\\cos\\alpha = 0$, vagyis $\\alpha = 90^\\circ$ és $\\alpha = 270^\\circ$ esetén.`,
      },
      {
        question: `Mennyi a $\\cos 180^\\circ + \\sin 270^\\circ$ kifejezés értéke?`,
        options: ['$0$', '$-2$', '$2$', '$-1$'],
        correct: 1,
        feedback: `A $180^\\circ$ pontja $(-1; 0)$, tehát $\\cos 180^\\circ = -1$. A $270^\\circ$ pontja $(0; -1)$, tehát $\\sin 270^\\circ = -1$. Összegük $-1 + (-1) = -2$.`,
      },
    ],
  },

  // ── 6. Síknegyedek és a szögfüggvények előjelei ────────────
  { type: 'section', title: 'Síknegyedek és a szögfüggvények előjelei' },
  {
    type: 'rule',
    title: 'A szögfüggvények előjelei a négy síknegyedben',
    body: `Mivel $\\cos\\alpha = x$, $\\sin\\alpha = y$ és $\\operatorname{tg}\\alpha = \\dfrac{y}{x}$, az előjeleket közvetlenül a koordináták előjele adja meg:

| Síknegyed | Tartomány | $\\sin\\alpha$ ($y$) | $\\cos\\alpha$ ($x$) | $\\operatorname{tg}\\alpha$ ($y/x$) |
| :---: | :---: | :---: | :---: | :---: |
| **I.** | $(0^\\circ; 90^\\circ)$ | $+$ | $+$ | $+$ |
| **II.** | $(90^\\circ; 180^\\circ)$ | $+$ | $-$ | $-$ |
| **III.** | $(180^\\circ; 270^\\circ)$ | $-$ | $-$ | $+$ |
| **IV.** | $(270^\\circ; 360^\\circ)$ | $-$ | $+$ | $-$ |`,
  },
  {
    type: 'figure',
    figure: <QuadrantSignsFigure />,
    caption: 'A szinusz a felső félsíkon (I–II.), a koszinusz a jobb félsíkon (I, IV.), a tangens pedig az I. és III. síknegyedben pozitív.',
  },
  {
    type: 'tip',
    title: 'Ne magold a táblázatot — rajzolj fejben egy keresztet!',
    body: `A **szinusz = magasság ($y$)**: fent pozitív, lent negatív. A **koszinusz = vízszintes ($x$)**: jobbra pozitív, balra negatív. A **tangens** pedig akkor pozitív, ha a kettő előjele megegyezik (I. és III. negyed), és akkor negatív, ha különböző (II. és IV. negyed).`,
  },

  // ── 7. Alapösszefüggések: sin²α + cos²α = 1 és tg α ───────
  { type: 'section', title: 'Alapösszefüggések: sin²α + cos²α = 1 és tg α' },
  {
    type: 'rule',
    title: 'A trigonometria Pitagorasz-tétele',
    body: `Az egységkör bármely $P(\\cos\\alpha; \\sin\\alpha)$ pontjának az origótól mért távolsága $1$, ezért a Pitagorasz-tétel alapján **minden valós $\\alpha$ szögre**:
$$
\\sin^2\\alpha + \\cos^2\\alpha = 1.
$$
Fontos jelölési konvenció: $\\sin^2\\alpha = (\\sin\\alpha)^2$ (tehát a szinusz értékét emeljük négyzetre, nem a szöget!).

Innen kifejezhető:
$$
\\sin^2\\alpha = 1 - \\cos^2\\alpha \\qquad \\text{és} \\qquad \\cos^2\\alpha = 1 - \\sin^2\\alpha.
$$`,
  },
  {
    type: 'figure',
    figure: <PythagoreanIdentityFigure />,
    caption: 'A P(cos α; sin α) pont vetületeivel kapott derékszögű háromszög átfogója 1, befogói |cos α| és |sin α|, innen adódik a sin²α + cos²α = 1 azonosság.',
  },
  {
    type: 'rule',
    title: 'A két alapképlet kapcsolata',
    body: `Középszinten gyakorlatilag minden szögfüggvények közötti átalakítás két képletre épül:
1. $\\sin^2\\alpha + \\cos^2\\alpha = 1$,
2. $\\operatorname{tg}\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$ ($\\cos\\alpha \\ne 0$).

(Emelt szinten hasznos a kotangens is: $\\operatorname{ctg}\\alpha = \\dfrac{\\cos\\alpha}{\\sin\\alpha} = \\dfrac{1}{\\operatorname{tg}\\alpha}$, ahol $\\sin\\alpha \\ne 0$.)`,
  },

  // ── 8. Kiegészítő és kerek szögek redukciója ───────────────
  { type: 'section', title: 'Kiegészítő és kerek szögek redukciója' },
  {
    type: 'rule',
    title: 'Kiegészítő szögek és tengelyszimmetriák (180° − α, 180° + α, 360° − α)',
    body: `Az egységkör szimmetriái miatt bármely síknegyed szögét visszavezethetjük egy $\\alpha$ hegyesszögre. A **függvény neve nem változik**, csak az előjelet kell a síknegyed alapján beállítani:

- **II. síknegyed ($180^\\circ - \\alpha$, kiegészítő szögek — $y$-tengelyes tükörkép):**
$$
\\sin(180^\\circ - \\alpha) = \\sin\\alpha, \\qquad \\cos(180^\\circ - \\alpha) = -\\cos\\alpha, \\qquad \\operatorname{tg}(180^\\circ - \\alpha) = -\\operatorname{tg}\\alpha.
$$
- **III. síknegyed ($180^\\circ + \\alpha$ — középpontos tükörkép):**
$$
\\sin(180^\\circ + \\alpha) = -\\sin\\alpha, \\qquad \\cos(180^\\circ + \\alpha) = -\\cos\\alpha, \\qquad \\operatorname{tg}(180^\\circ + \\alpha) = \\operatorname{tg}\\alpha.
$$
- **IV. síknegyed ($360^\\circ - \\alpha$ — $x$-tengelyes tükörkép):**
$$
\\sin(360^\\circ - \\alpha) = -\\sin\\alpha, \\qquad \\cos(360^\\circ - \\alpha) = \\cos\\alpha, \\qquad \\operatorname{tg}(360^\\circ - \\alpha) = -\\operatorname{tg}\\alpha.
$$`,
  },
  {
    type: 'figure',
    figure: <SupplementarySymmetryFigure />,
    caption: 'A négy szimmetrikus pont (α, 180° − α, 180° + α, 360° − α) az egységkörön téglalapot alkot: a koordináták abszolútértéke azonos, csak az előjelük változik.',
  },
  {
    type: 'rule',
    title: 'Pótszögek összefüggése (90° − α)',
    body: `Két olyan hegyesszög, amelyek összege $90^\\circ$ (**pótszögek**), a koordináta-rendszerben az $y = x$ egyenesre szimmetrikus, ezért az $x$- és $y$-koordinátájuk **felcserélődik**:
$$
\\sin(90^\\circ - \\alpha) = \\cos\\alpha, \\qquad \\cos(90^\\circ - \\alpha) = \\sin\\alpha.
$$
(Például $\\sin 30^\\circ = \\cos 60^\\circ = \\dfrac{1}{2}$, vagy $\\sin 20^\\circ = \\cos 70^\\circ$.)`,
  },
  {
    type: 'tip',
    title: 'A kétlépéses redukciós módszer',
    body: `Ha pl. $\\cos 210^\\circ$-ot kell kiszámítanod, ne keress táblázatot!
1. Írd fel a $180^\\circ$-hoz vagy $360^\\circ$-hoz képest: $210^\\circ = 180^\\circ + 30^\\circ$.
2. Nézd meg a síknegyedet: $210^\\circ$ a III. negyedben van, ahol a koszinusz **negatív**. Tehát $\\cos 210^\\circ = -\\cos 30^\\circ = -\\dfrac{\\sqrt{3}}{2}$.`,
  },

  // ── 9. Egy szögfüggvényből a többi meghatározása ───────────
  { type: 'section', title: 'Egy szögfüggvényből a többi meghatározása' },
  {
    type: 'rule',
    title: 'Lépésről lépésre: adott egy szögfüggvény és a síknegyed',
    body: `Az érettségi egyik leggyakoribb feladattípusa: megadják pl. $\\sin\\alpha$ értékét és az $\\alpha$ szögtartományát (pl. $90^\\circ < \\alpha < 180^\\circ$), és kérik $\\cos\\alpha$-t és $\\operatorname{tg}\\alpha$-t.

1. **Alapösszefüggés:** számítsd ki a másik négyzetét: $\\cos^2\\alpha = 1 - \\sin^2\\alpha$.
2. **Gyökvonás előjellel:** $\\cos\\alpha = \\pm\\sqrt{1 - \\sin^2\\alpha}$. **A síknegyed dönti el**, hogy a $+$ vagy a $-$ előjelet választjuk!
3. **Tangens:** $\\operatorname{tg}\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$ (a már előjeles értékekkel!).`,
  },
  {
    type: 'tip',
    title: 'A Pitagorasz-hármasok rengeteg időt spórolnak!',
    body: `Az érettségi feladatok előszeretettel használnak szép racionális törtet adó Pitagorasz-hármasokat: $(3; 4; 5)$, $(5; 12; 13)$, $(8; 15; 17)$. Ha pl. $\\sin\\alpha = \\dfrac{5}{13}$, akkor $\\lvert\\cos\\alpha\\rvert$ azonnal $\\dfrac{12}{13}$ — csak a síknegyed szerinti előjelre kell figyelned!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $\\cos 120^\\circ$ pontos értéke?`,
        options: ['$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{3}}{2}$'],
        correct: 1,
        feedback: `$120^\\circ = 180^\\circ - 60^\\circ$ (II. síknegyed, ahol a koszinusz negatív), ezért $\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$.`,
      },
      {
        question: `Mennyi $\\sin 225^\\circ$ pontos értéke?`,
        options: ['$\\frac{\\sqrt{2}}{2}$', '$-\\frac{\\sqrt{2}}{2}$', '$-\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$'],
        correct: 1,
        feedback: `$225^\\circ = 180^\\circ + 45^\\circ$ (III. síknegyed, a szinusz negatív), így $\\sin 225^\\circ = -\\sin 45^\\circ = -\\frac{\\sqrt{2}}{2}$.`,
      },
      {
        question: `Tudjuk, hogy $90^\\circ < \\alpha < 180^\\circ$ és $\\sin\\alpha = \\frac{4}{5}$. Mennyi $\\cos\\alpha$?`,
        options: ['$\\frac{3}{5}$', '$-\\frac{3}{5}$', '$-\\frac{1}{5}$', '$-\\frac{4}{3}$'],
        correct: 1,
        feedback: `$\\cos^2\\alpha = 1 - \\frac{16}{25} = \\frac{9}{25}$, tehát $\\lvert\\cos\\alpha\\rvert = \\frac{3}{5}$. Mivel $\\alpha$ a II. síknegyedben van, $\\cos\\alpha < 0$, így $\\cos\\alpha = -\\frac{3}{5}$.`,
      },
      {
        question: `Az alábbiak közül melyik egyenlő $\\sin 25^\\circ$-kal?`,
        options: ['$\\cos 25^\\circ$', '$\\cos 65^\\circ$', '$\\cos 155^\\circ$', '$\\sin 65^\\circ$'],
        correct: 1,
        feedback: `A pótszögek összefüggése miatt $\\sin 25^\\circ = \\cos(90^\\circ - 25^\\circ) = \\cos 65^\\circ$.`,
      },
    ],
  },

  // ── 10. EMELT: Periodicitás és tetszőleges forgásszögek redukciója ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Periodicitás és tetszőleges forgásszögek redukciója',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Periodicitás és negatív szögek',
    body: `Ha az $\\alpha$ szöghöz $360^\\circ$ ($2\\pi$) egész számú többszörösét adjuk hozzá, az egységkörön pontosan **ugyanabba a $P$ pontba** érkezünk vissza. Ezért minden $k \\in \\mathbb{Z}$ egész számra:
$$
\\sin(\\alpha + k \\cdot 360^\\circ) = \\sin\\alpha, \\qquad \\cos(\\alpha + k \\cdot 360^\\circ) = \\cos\\alpha.
$$
A tangens periódusa feleakkora, mert $180^\\circ$ ($\\pi$) elforgatásnál mindkét koordináta előjelet vált, így a hányadosuk változatlan marad:
$$
\\operatorname{tg}(\\alpha + k \\cdot 180^\\circ) = \\operatorname{tg}\\alpha \\qquad (\\text{radiánban: } \\operatorname{tg}(\\alpha + k\\pi) = \\operatorname{tg}\\alpha).
$$
**Negatív szögek** ($-\\alpha$, $x$-tengelyes tükörkép — párosság/páratlanság):
$$
\\sin(-\\alpha) = -\\sin\\alpha \\quad (\\text{páratlan}), \\qquad \\cos(-\\alpha) = \\cos\\alpha \\quad (\\text{páros}), \\qquad \\operatorname{tg}(-\\alpha) = -\\operatorname{tg}\\alpha \\quad (\\text{páratlan}).
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Redukció a 90° és 270° tengelyszögekre (névváltás!)',
    body: `Ha egy szöget **$90^\\circ$-hoz vagy $270^\\circ$-hoz** (páratlan sokszorosaihoz a $\\frac{\\pi}{2}$-nek) képest írunk fel, a koordináták szerepe felcserélődik, ezért **a szögfüggvény neve megváltozik** ($\\sin \\leftrightarrow \\cos$, $\\operatorname{tg} \\leftrightarrow \\operatorname{ctg}$), az előjelet pedig az **eredeti** függvény síknegyedbeli előjele adja meg (tegyük fel, hogy $\\alpha$ hegyesszög):

- **$90^\\circ + \\alpha$ (II. síknegyed):**
$$
\\sin(90^\\circ + \\alpha) = \\cos\\alpha, \\qquad \\cos(90^\\circ + \\alpha) = -\\sin\\alpha.
$$
- **$270^\\circ - \\alpha$ (III. síknegyed):**
$$
\\sin(270^\\circ - \\alpha) = -\\cos\\alpha, \\qquad \\cos(270^\\circ - \\alpha) = -\\sin\\alpha.
$$
- **$270^\\circ + \\alpha$ (IV. síknegyed):**
$$
\\sin(270^\\circ + \\alpha) = -\\cos\\alpha, \\qquad \\cos(270^\\circ + \\alpha) = \\sin\\alpha.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PeriodicityComplementaryFigure />,
    caption: 'Balra: a 90° − α pótszög az y = x tengelyre tükröz (sin ↔ cos). Jobbra: α és α + 360° az egységkör ugyanazon P pontjába mutat (periodicitás).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A „bólogató” szabály a redukcióhoz',
    body: `Hogy mikor változik a szögfüggvény neve és mikor nem?
- **$180^\\circ \\pm \\alpha$ és $360^\\circ \\pm \\alpha$** a vízszintes tengelyen vannak (jobbra–balra „nem”-et intesz a fejeddel): **NEM változik a név!**
- **$90^\\circ \\pm \\alpha$ és $270^\\circ \\pm \\alpha$** a függőleges tengelyen vannak (fel–le „igen”-t bólintasz): **IGEN, változik a név** ($\\sin \\leftrightarrow \\cos$)!
Az előjelet mindig az **eredeti** (bal oldali) kifejezés előjeléből olvasd le, mintha $\\alpha$ hegyesszög lenne!`,
  },

  // ── 11. EMELT: Összetett trigonometrikus azonosságok és átalakítások ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Összetett trigonometrikus azonosságok és átalakítások',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A tangens és a koszinusz négyzetes összefüggése',
    body: `Osszuk el a $\\sin^2\\alpha + \\cos^2\\alpha = 1$ egyenlet mindkét oldalát $\\cos^2\\alpha$-val ($\\cos\\alpha \\ne 0$):
$$
\\frac{\\sin^2\\alpha}{\\cos^2\\alpha} + 1 = \\frac{1}{\\cos^2\\alpha} \\implies 1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}.
$$
Hasonlóan, $\\sin^2\\alpha$-val osztva ($\\sin\\alpha \\ne 0$):
$$
1 + \\operatorname{ctg}^2\\alpha = \\frac{1}{\\sin^2\\alpha}.
$$
Ez a képlet akkor aranyat ér, ha **csak $\\operatorname{tg}\\alpha$ van megadva**, és $\\cos\\alpha$-t vagy $\\sin\\alpha$-t kell kiszámítani!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Stratégia trigonometrikus kifejezések egyszerűsítéséhez',
    body: `Ha egy bonyolult trigonometrikus törtet kell egyszerűsítened vagy azonosságot igazolnod:
1. Először **redukáld** az összes $(90^\\circ \\pm \\alpha)$, $(180^\\circ \\pm \\alpha)$, $(-\\alpha)$ szöget sima $\\alpha$-ra!
2. Írj át minden $\\operatorname{tg}\\alpha$-t és $\\operatorname{ctg}\\alpha$-t **$\\sin\\alpha$-ra és $\\cos\\alpha$-ra**!
3. Keress közös nevezőt, nevezetes azonosságot ($a^2 - b^2$), és cseréld le $\\sin^2\\alpha + \\cos^2\\alpha$-t $1$-re!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mennyi $\\sin 750^\\circ$ pontos értéke?`,
        options: ['$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$'],
        correct: 0,
        feedback: `Vonjunk ki $2 \\cdot 360^\\circ = 720^\\circ$-ot: $\\sin 750^\\circ = \\sin(750^\\circ - 720^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$.`,
      },
      {
        question: `Melyik kifejezéssel egyenlő $\\cos(90^\\circ + \\alpha)$ minden valós $\\alpha$-ra?`,
        options: ['$\\sin\\alpha$', '$-\\sin\\alpha$', '$\\cos\\alpha$', '$-\\cos\\alpha$'],
        correct: 1,
        feedback: `$90^\\circ + \\alpha$-nál névváltás történik ($\\cos \\to \\sin$), és hegyesszögű $\\alpha$-ra $90^\\circ + \\alpha$ a II. síknegyedben van, ahol a koszinusz negatív, tehát $\\cos(90^\\circ + \\alpha) = -\\sin\\alpha$.`,
      },
      {
        question: `Ha $\\operatorname{tg}\\alpha = 3$ és $\\alpha$ a III. síknegyedben van, mennyi $\\cos\\alpha$ pontos értéke?`,
        options: ['$\\frac{1}{\\sqrt{10}}$', '$-\\frac{1}{\\sqrt{10}}$', '$-\\frac{3}{\\sqrt{10}}$', '$-\\frac{1}{10}$'],
        correct: 1,
        feedback: `$\\frac{1}{\\cos^2\\alpha} = 1 + \\operatorname{tg}^2\\alpha = 1 + 9 = 10 \\implies \\cos^2\\alpha = \\frac{1}{10}$. A III. síknegyedben $\\cos\\alpha < 0$, így $\\cos\\alpha = -\\frac{1}{\\sqrt{10}}$.`,
      },
    ],
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Egységkör:** a pozitív forgásszöghöz tartozó pont koordinátái $P(\\cos\\alpha; \\sin\\alpha)$; $-1 \\le \\sin\\alpha \\le 1$, $-1 \\le \\cos\\alpha \\le 1$; $\\operatorname{tg}\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$ ($90^\\circ$-nál és $270^\\circ$-nál nincs értelmezve).',
      '**Ívmérték (radián):** $180^\\circ = \\pi\\text{ rad}$, $360^\\circ = 2\\pi\\text{ rad}$; fok $\\to$ radián: $\\cdot \\frac{\\pi}{180^\\circ}$, radián $\\to$ fok: $\\pi = 180^\\circ$ behelyettesítése.',
      '**Síknegyedek előjelei:** $\\sin$ a felső (I–II.), $\\cos$ a jobb (I, IV.), $\\operatorname{tg}$ az I. és III. síknegyedben pozitív.',
      '**Alapösszefüggés és redukció:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; kiegészítő szögek ($180^\\circ - \\alpha$): $\\sin$ marad, $\\cos$ és $\\operatorname{tg}$ előjelet vált; pótszögek ($90^\\circ - \\alpha$): $\\sin \\leftrightarrow \\cos$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Periodicitás és paritás:** $\\sin$ és $\\cos$ periódusa $360^\\circ$ ($2\\pi$), $\\operatorname{tg}$ periódusa $180^\\circ$ ($\\pi$); $\\cos(-\\alpha) = \\cos\\alpha$ páros, $\\sin(-\\alpha) = -\\sin\\alpha$ és $\\operatorname{tg}(-\\alpha) = -\\operatorname{tg}\\alpha$ páratlan.',
      '**Redukciós szabály:** $180^\\circ \\pm \\alpha$ és $360^\\circ \\pm \\alpha$ esetén a név marad; $90^\\circ \\pm \\alpha$ és $270^\\circ \\pm \\alpha$ esetén névváltás ($\\sin \\leftrightarrow \\cos$); az előjelet mindig az eredeti függvény síknegyede adja.',
      '**Tangens–koszinusz összefüggés:** $1 + \\operatorname{tg}^2\\alpha = \\frac{1}{\\cos^2\\alpha}$ ($\\cos\\alpha \\ne 0$) és $1 + \\operatorname{ctg}^2\\alpha = \\frac{1}{\\sin^2\\alpha}$ ($\\sin\\alpha \\ne 0$).',
      '**Átalakítási stratégia:** előbb redukálj $\\alpha$-ra, majd válts $\\sin$-ra és $\\cos$-ra, használd a $\\sin^2\\alpha + \\cos^2\\alpha = 1$ azonosságot, és mindig figyelj az értelmezési tartományra!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Jöjjenek a **Kidolgozott feladatok**: 11 lépésenként megoldott példa, 5 tipikus érettségi hiba és 4 pontozott vizsgafeladat (2 közép + 2 emelt)!',
  },
];
