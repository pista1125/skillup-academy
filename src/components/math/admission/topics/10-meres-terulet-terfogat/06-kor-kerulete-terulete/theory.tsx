import type { ExamType, LessonBlock } from '../../../types';
import {
  AnnulusAndTrackFigure,
  CircleInSquareFigure,
  CircleRadiusDiameterFigure,
  CompositeRoundedFigure,
  SemicircleQuarterFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Alapképletek:** kör kerülete $K = 2r\\pi = d\\pi$, területe $T = r^2\\pi$ (ahol $d = 2r$ az átmérő, $\\pi \\approx 3{,}14$, néha $\\frac{22}{7}$).`,
  `**Félkör és negyedkör kerülete (vigyázat!):** az ívhosszhoz ($\\frac{2r\\pi}{2} = r\\pi$, illetve $\\frac{r\\pi}{2}$) a zárt síkidom kerületénél mindig hozzá kell adni a **két egyenes sugár** hosszát ($+2r$)!`,
  `**Körcikk:** $\\alpha$ középponti szögnél az ívhossz $\\frac{\\alpha}{360^\\circ} \\cdot 2r\\pi$, a terület $\\frac{\\alpha}{360^\\circ} \\cdot r^2\\pi$.`,
  `**Körgyűrű:** két koncentrikus kör közötti sáv területe $T = (R^2 - r^2)\\pi$.`,
  `**Összetett körös alakzatok:** négyzetből kivágott beírt kör vagy $4$ saroknegyedkör maradéka egyaránt $a^2 - \\left(\\frac{a}{2}\\right)^2\\pi$; futópályánál a két végén lévő félkör **egy teljes körré** áll össze!`,
];

/**
 * 10.6 A kör kerülete és területe – ELMÉLET (csak 8. osztályosoknak: '9-osztaly').
 */
export const korKeruleteTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A kör minden pontja egyenlő távolságra van az $O$ középponttól — ez a távolság a **sugár** ($r$), a középponton átmenő húr pedig az **átmérő** ($d = 2r$). A 8. osztályos felvételin a kör kerületén és területén túl kiemelten gyakori a **félkör**, a **negyedkör**, a **körgyűrű**, valamint a négyzetből és téglalapból félkörök segítségével alkotott **összetett idomok** vizsgálata.`,
  },

  // ── 1. Alapképletek ───────────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A kör kerülete, területe és a pí szám',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'A pí szám, kerület és terület',
    body: `Bármely kör kerületének és átmérőjének aránya állandó szám: ez a $\\pi$ (**pí**).
- Közelítő értéke: $\\pi \\approx 3{,}14$ (ha $r$ vagy $d$ osztható $7$-tel, néha a $\\pi \\approx \\frac{22}{7}$ közelítést adják meg, illetve sok felvételi feladat kéri, hogy a választ **$\\pi$-vel kifejezve**, pontos alakban add meg!).
- **Kör kerülete:** $K = 2 \\cdot r \\cdot \\pi = d \\cdot \\pi$.
- **Kör területe:** $T = r^2 \\cdot \\pi = r \\cdot r \\cdot \\pi$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleRadiusDiameterFigure mode="full" />,
    caption: 'A sugár (r) a középponttól a körvonalig tart, az átmérő (d = 2r) áthalad a középponton.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a sugár kétszeresét (2r) és négyzetét (r²), vagy átmérővel számol területet',
    wrong: `„A kör átmérője $d = 10\\text{ cm}$, tehát területe $T = 10^2\\pi = 100\\pi\\text{ cm}^2$.”`,
    why: `A területképletben a **sugár** ($r = \\frac{d}{2}$) négyzete szerepel, nem az átmérőé!`,
    right: `Ha az átmérő $10\\text{ cm}$, akkor a sugár $r = 5\\text{ cm}$, tehát a terület $T = 5^2\\pi = \\mathbf{25\\pi\\text{ cm}^2}$!`,
  },

  // ── 2. Félkör, negyedkör, körcikk ─────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Félkör, negyedkör és körcikk',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Ívhossz kontra teljes kerület',
    body: `| Alakzat | Terület ($T$) | Ívhossz (görbe rész) | Teljes **kerület** ($K$) |
|---|---|---|---|
| **Félkör** | $T = \\dfrac{r^2\\pi}{2}$ | $i = r\\pi$ | $K = r\\pi + 2r$ |
| **Negyedkör** ($90^\\circ$) | $T = \\dfrac{r^2\\pi}{4}$ | $i = \\dfrac{r\\pi}{2}$ | $K = \\dfrac{r\\pi}{2} + 2r$ |
| **Körcikk** ($\\alpha^\\circ$) | $T = \\dfrac{\\alpha}{360^\\circ} \\cdot r^2\\pi$ | $i = \\dfrac{\\alpha}{360^\\circ} \\cdot 2r\\pi$ | $K = i + 2r$ |

Mindig olvasd el figyelmesen, hogy a feladat csak a **körív hosszát** vagy a teljes síkidom **kerületét** kérdezi!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SemicircleQuarterFigure mode="both" />,
    caption: 'A félkörlapnál az átmérő (2r), a negyedkörnél a két merőleges sugár (2r) zárja le a síkidomot.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SemicircleQuarterFigure mode="sector" angleLabel="60°" rLabel="r" />,
    caption: 'A 60°-os körcikk pontosan a teljes kör egyhatoda (60° / 360° = 1/6).',
  },

  // ── 3. Körgyűrű és négyzetbe írt kör ──────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Körgyűrű és négyzetbe írt kör',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Körgyűrű és sarokkivágás',
    body: `- **Körgyűrű:** két közös középpontú (koncentrikus), $R$ és $r$ sugarú kör közötti gyűrű területe a két körlap területének különbsége:
$$T_{\\text{gyűrű}} = R^2\\pi - r^2\\pi = (R^2 - r^2)\\pi.$$
- **Négyzetbe írt kör:** egy $a$ oldalú négyzetbe rajzolt legnagyobb kör átmérője pontosan $d = a$, vagyis sugara $r = \\frac{a}{2}$. A négy sarokban maradó „hulladék” területe:
$$T_{\\text{hulladék}} = a^2 - \\left(\\frac{a}{2}\\right)^2\\pi.$$
- **Négy saroknegyedkör:** ha az $a$ oldalú négyzet sarkaiból $4$ darab $\\frac{a}{2}$ sugarú negyedkört vágunk ki, ezek együtt pontosan **1 teljes kört** alkotnak, így a megmaradó rész területe ugyanúgy $a^2 - r^2\\pi$!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleInSquareFigure mode="both" sideLabel="a" />,
    caption: 'Két klasszikus felvételi ábra, amelyeknél a színezett terület pontosan ugyanannyi!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AnnulusAndTrackFigure mode="annulus-only" outerRLabel="R" innerRLabel="r" />,
    caption: 'Körgyűrűnél érdemes először kiszámolni R² − r² értékét, és csak a végén szorozni π-vel.',
  },

  // ── 4. Összetett alakzatok ────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Körből és sokszögből összetett alakzatok',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Ne számold bele a belső szaggatott vonalat a kerületbe!',
    body: `Amikor egy téglalaphoz vagy négyzethez félköröket illesztünk (például **futópálya** vagy **ablakív**), az összeragasztott élek az alakzat **belsejébe** kerülnek:
- A **területhez** egyszerűen add össze (vagy vond ki) az alapelemek területeit.
- A **kerülethez** viszont kizárólag a **külső határvonal** szakaszait és íveit add össze!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AnnulusAndTrackFigure mode="track-only" trackLenLabel="a" trackWLabel="d" />,
    caption: 'A futópálya két végén lévő félkör 1 teljes körré áll össze: K = 2a + dπ, T = a·d + (d/2)²π.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CompositeRoundedFigure sideLabel="a" />,
    caption: 'Az ablakív kerülete 3 egyenes négyzetoldalból és 1 félkörívből áll: K = 3a + (a/2)π.',
  },

  // ── Összefoglaló ──────────────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy kör sugara $r = 6\\text{ cm}$. Mennyi a kör **kerülete** és **területe** $\\pi$-vel kifejezve?`,
        levels: NYOLCADIK,
        options: [
          '$K = 6\\pi\\text{ cm}$, $T = 36\\pi\\text{ cm}^2$',
          '$K = 12\\pi\\text{ cm}$, $T = 36\\pi\\text{ cm}^2$',
          '$K = 12\\pi\\text{ cm}$, $T = 12\\pi\\text{ cm}^2$',
        ],
        correct: 1,
        feedback: `$K = 2 \\cdot 6\\pi = \\mathbf{12\\pi\\text{ cm}}$, $T = 6^2\\pi = \\mathbf{36\\pi\\text{ cm}^2}$.`,
      },
      {
        question: `Egy félkörlap átmérője $d = 10\\text{ cm}$. Mennyi a **teljes kerülete** $\\pi$-vel kifejezve?`,
        levels: NYOLCADIK,
        options: ['$5\\pi\\text{ cm}$', '$(5\\pi + 10)\\text{ cm}$', '$(10\\pi + 10)\\text{ cm}$'],
        correct: 1,
        feedback: `A sugár $r = 5\\text{ cm}$. A fél körív hossza $r\\pi = 5\\pi\\text{ cm}$, ehhez hozzáadjuk az egyenes átmérőt ($10\\text{ cm}$): $\\mathbf{(5\\pi + 10)\\text{ cm}}$.`,
      },
      {
        question: `Egy körgyűrű külső sugara $R = 5\\text{ cm}$, belső sugara $r = 3\\text{ cm}$. Mennyi a területe $\\pi$-vel kifejezve?`,
        levels: NYOLCADIK,
        options: ['$2\\pi\\text{ cm}^2$', '$4\\pi\\text{ cm}^2$', '$16\\pi\\text{ cm}^2$'],
        correct: 2,
        feedback: `$T = (R^2 - r^2)\\pi = (25 - 9)\\pi = \\mathbf{16\\pi\\text{ cm}^2}$.`,
      },
      {
        question: `Egy $10\\text{ cm}$ oldalú négyzetből kivágjuk a bele rajzolható legnagyobb kört. Mennyi a kivágott kör sugara?`,
        levels: NYOLCADIK,
        options: ['$5\\text{ cm}$', '$10\\text{ cm}$', '$20\\text{ cm}$'],
        correct: 0,
        feedback: `A négyzetbe írt legnagyobb kör átmérője a négyzet oldala ($10\\text{ cm}$), tehát a sugara a fele: $r = \\mathbf{5\\text{ cm}}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a π-vel és 3,14-gyel való számolásról, a negyedkörről, a körgyűrűről és a futópályáról szóló mintapéldákat!`,
  },
];
