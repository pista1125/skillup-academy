import type { ExamType, LessonBlock } from '../../../types';
import {
  AnnulusAndTrackFigure,
  CircleInSquareFigure,
  CircleRadiusDiameterFigure,
  CircleScalingAndWheelFigure,
  CircleUnrolledPiFigure,
  CompositeRoundedFigure,
  SectorAnglesTableFigure,
  SemicircleQuarterFigure,
  SquareInsideCircleFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NYOLCADIK = [
  `**Alapképletek és a $\\pi$:** kör kerülete $K = 2r\\pi = d\\pi$, területe $T = r^2\\pi$ (ahol $d = 2r$, $\\pi \\approx 3{,}14$, $7$-tel osztható sugárnál néha $\\frac{22}{7}$). Fordított feladatnál $r = \\frac{K}{2\\pi}$ és $r = \\sqrt{\\frac{T}{\\pi}}$.`,
  `**Félkör és negyedkör kerülete (vigyázat!):** az ívhosszhoz ($r\\pi$, illetve $\\frac{r\\pi}{2}$) a zárt síkidom kerületénél mindig add hozzá a **két egyenes sugár** hosszát ($+2r$)!`,
  `**Körív és körcikk:** $\\alpha$ középponti szögnél a körív hossza $\\frac{\\alpha}{360^\\circ} \\cdot 2r\\pi$, a körcikk területe $\\frac{\\alpha}{360^\\circ} \\cdot r^2\\pi$.`,
  `**Körgyűrű:** két koncentrikus kör közötti sáv területe $T = (R^2 - r^2)\\pi$ (soha nem $(R - r)^2\\pi$!).`,
  `**Összetett alakzatok és skálázás:** négyzetből kivágott legnagyobb kör vagy $4$ saroknegyedkör maradéka $a^2 - \\left(\\frac{a}{2}\\right)^2\\pi$; futópályánál a két félkör **1 teljes körré** áll össze; $k$-szoros sugárnál a kerület $k$-szorosára, a terület **$k^2$-szeresére** nő; gördülő keréknél $1$ fordulat $= d\\pi$!`,
];

/**
 * 10.6 A kör kerülete és területe – ELMÉLET (csak 8. osztályosoknak: '9-osztaly').
 */
export const korKeruleteTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A kör minden pontja egyenlő távolságra van az $O$ középponttól — ez a távolság a **sugár** ($r$), a középponton átmenő húr pedig az **átmérő** ($d = 2r$). A 8. osztályos felvételin a kör kerületén és területén túl kiemelten gyakori a **félkör**, a **negyedkör**, a **körcikk**, a **körgyűrű**, a **gördülő kerék**, valamint a négyzetből és téglalapból félkörök segítségével alkotott **összetett idomok** vizsgálata.`,
  },

  // ── 1. A pí szám és pontos vs. közelítő válasz ────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A kör kerülete, területe és a pí szám',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'A pí szám, pontos és közelítő alak',
    body: `Bármely kör kerületének és átmérőjének aránya ugyanaz az állandó szám: ez a $\\pi$ (**pí**), amely végtelen, nem szakaszos tizedes tört ($\\pi = 3{,}1415926\\dots$).
- **Pontos (szimbolikus) alak:** a $\\pi$ jelölést benne hagyjuk az eredményben (pl. $K = 12\\pi\\text{ cm}$, $T = 36\\pi\\text{ cm}^2$).
- **Közelítő alak:** a feladatban megadott közelítéssel szorozzuk be — leggyakrabban $\\pi \\approx 3{,}14$, illetve ha a sugár vagy az átmérő osztható $7$-tel, gyakran $\\pi \\approx \\dfrac{22}{7}$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleRadiusDiameterFigure mode="full" />,
    caption: 'A sugár (r) a középponttól a körvonalig tart, az átmérő (d = 2r) áthalad a középponton.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleUnrolledPiFigure />,
    caption: 'A kör kerülete mindig valamivel több, mint az átmérő háromszorosa: K = d · π ≈ 3,14 · d.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Mindig számolj π-vel a legvégéig!',
    body: `Ha több körből, félkörből vagy körgyűrűből áll a feladat, ne szorozz be közben $3{,}14$-gyel! Vonj össze mindent $\\pi$-vel (pl. $25\\pi - 9\\pi = 16\\pi$), és csak az **utolsó lépésben** helyettesítsd be a $3{,}14$-et — ha egyáltalán kéri a feladat!`,
  },

  // ── 2. A kör kerülete és fordított feladatok ──────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A kör kerülete és fordított feladatok',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Kerületképlet és visszaszámítás kerületből',
    body: `A kör kerülete (a körvonal teljes hossza):
$$K = 2 \\cdot r \\cdot \\pi = d \\cdot \\pi.$$
**Fordított feladat (ha adott $K$, és keressük $d$-t vagy $r$-et):**
- Ha $K$ pontosan $\\pi$-vel van megadva (pl. $K = 18\\pi\\text{ cm}$): egyszerűsíts $\\pi$-vel! Így $d = 18\\text{ cm}$ és $r = 9\\text{ cm}$.
- Ha $K$ tizedes törtként van megadva ($\\pi \\approx 3{,}14$):
$$d = \\frac{K}{3{,}14}, \\qquad r = \\frac{K}{2 \\cdot 3{,}14} = \\frac{K}{6{,}28}.$$`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Hasznos szorzatok 3,14-gyel (érdemes felismerni őket!)',
    body: `A felvételin gyakran visszaköszönnek ezek a „szép” szorzatok:
$2 \\cdot 3{,}14 = 6{,}28$, $\\quad 3 \\cdot 3{,}14 = 9{,}42$, $\\quad 4 \\cdot 3{,}14 = 12{,}56$, $\\quad 5 \\cdot 3{,}14 = 15{,}7$, $\\quad 6 \\cdot 3{,}14 = 18{,}84$, $\\quad 8 \\cdot 3{,}14 = 25{,}12$, $\\quad 10 \\cdot 3{,}14 = 31{,}4$, $\\quad 12 \\cdot 3{,}14 = 37{,}68$. Ha látod a $37{,}68$-at, azonnal tudod, hogy $12\\pi$ (tehát $d = 12$, $r = 6$)!`,
  },

  // ── 3. A kör területe és a sugár–átmérő csapda ────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A kör területe és a sugár–átmérő csapda',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Területképlet és visszaszámítás területből',
    body: `A körlap területe a sugár négyzetének és a $\\pi$-nek a szorzata:
$$T = r^2 \\cdot \\pi = r \\cdot r \\cdot \\pi.$$
**Fordított feladat (ha adott $T$, és keressük a sugarat):**
1. Oszd el a területet $\\pi$-vel (vagy $3{,}14$-gyel), így megkapod $r^2$-et: $r^2 = \\dfrac{T}{\\pi}$.
2. Vonj négyzetgyököt: $r = \\sqrt{\\dfrac{T}{\\pi}}$ (pl. ha $T = 49\\pi\\text{ cm}^2$, akkor $r^2 = 49 \\implies r = 7\\text{ cm}$).`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a sugár kétszeresét (2r) és négyzetét (r²), vagy átmérővel számol területet',
    wrong: `„A kör átmérője $d = 10\\text{ cm}$, tehát területe $T = 10^2\\pi = 100\\pi\\text{ cm}^2$.”`,
    why: `A területképletben a **sugár** ($r = \\frac{d}{2}$) négyzete szerepel, nem az átmérőé! Ha átmérőt emelsz négyzetre, a valódi terület **négyszeresét** kapod.`,
    right: `Ha az átmérő $10\\text{ cm}$, először mindig felezd meg ($r = 5\\text{ cm}$), majd számolj területet: $T = 5^2\\pi = \\mathbf{25\\pi\\text{ cm}^2}$!`,
  },

  // ── 4. Félkör és negyedkör kerülete és területe ───────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Félkör, negyedkör és körcikk',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Félkör és negyedkör: ívhossz kontra teljes kerület',
    body: `| Alakzat | Terület ($T$) | Ívhossz (görbe rész) | Teljes **kerület** ($K$) |
|---|---|---|---|
| **Félkör** ($180^\\circ$) | $T = \\dfrac{r^2\\pi}{2}$ | $i = r\\pi = \\dfrac{d\\pi}{2}$ | $K = r\\pi + 2r = r\\pi + d$ |
| **Negyedkör** ($90^\\circ$) | $T = \\dfrac{r^2\\pi}{4}$ | $i = \\dfrac{r\\pi}{2}$ | $K = \\dfrac{r\\pi}{2} + 2r$ |

Mindig olvasd el figyelmesen, hogy a feladat csak a **görbe körív hosszát** vagy a teljes, zárt síkidom **kerületét** kérdezi! A zárt félkörlapot az átmérő ($d = 2r$), a negyedkört pedig a két merőleges sugár ($2r$) zárja le.`,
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
    figure: <SemicircleQuarterFigure mode="quarter-only" rLabel="r" />,
    caption: 'A negyedkör középponti szöge pontosan 90°, így a területe a teljes kör negyede, de a kerületéhez hozzájön +2r.',
  },

  // ── 5. Körív hossza és körcikk területe ───────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Körív hossza és körcikk területe',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A középponti szög aránya és a nevezetes szögek táblázata',
    body: `Mivel a teljes kör középponti szöge $360^\\circ$, egy $\\alpha$ középponti szögű **körcikk** (pizzaszelet) területe és a hozzá tartozó **körív** hossza pontosan a teljes kör $\\dfrac{\\alpha}{360^\\circ}$-ad része:
$$i = \\frac{\\alpha}{360^\\circ} \\cdot 2r\\pi, \\qquad T_{\\text{körcikk}} = \\frac{\\alpha}{360^\\circ} \\cdot r^2\\pi, \\qquad K_{\\text{körcikk}} = i + 2r.$$

| Középponti szög ($\\alpha$) | A teljes kör hányadrésze ($\\frac{\\alpha}{360^\\circ}$) | Körív hossza ($i$) | Körcikk területe ($T$) |
|---|---|---|---|
| $30^\\circ$ | $\\dfrac{1}{12}$ | $\\dfrac{r\\pi}{6}$ | $\\dfrac{r^2\\pi}{12}$ |
| $45^\\circ$ | $\\dfrac{1}{8}$ | $\\dfrac{r\\pi}{4}$ | $\\dfrac{r^2\\pi}{8}$ |
| $60^\\circ$ | $\\dfrac{1}{6}$ | $\\dfrac{r\\pi}{3}$ | $\\dfrac{r^2\\pi}{6}$ |
| $90^\\circ$ | $\\dfrac{1}{4}$ | $\\dfrac{r\\pi}{2}$ | $\\dfrac{r^2\\pi}{4}$ |
| $120^\\circ$ | $\\dfrac{1}{3}$ | $\\dfrac{2r\\pi}{3}$ | $\\dfrac{r^2\\pi}{3}$ |
| $180^\\circ$ | $\\dfrac{1}{2}$ | $r\\pi$ | $\\dfrac{r^2\\pi}{2}$ |
| $270^\\circ$ | $\\dfrac{3}{4}$ | $\\dfrac{3r\\pi}{2}$ | $\\dfrac{3r^2\\pi}{4}$ |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SemicircleQuarterFigure mode="sector" angleLabel="60°" rLabel="r" />,
    caption: 'A 60°-os körcikk pontosan a teljes kör egyhatoda (60° / 360° = 1/6).',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SectorAnglesTableFigure />,
    caption: 'A nevezetes szögek (90°, 120°, 60°) egyszerű törtekkel (1/4, 1/3, 1/6) villámgyorsan számolhatók.',
  },

  // ── 6. Körgyűrű területe ──────────────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Körgyűrű területe',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Koncentrikus körök közötti sáv (körgyűrű)',
    body: `Két közös középpontú (**koncentrikus**), $R$ külső és $r$ belső sugarú kör közötti sáv a **körgyűrű**. Területe a nagy körlap és a kis körlap területének különbsége:
$$T_{\\text{gyűrű}} = R^2\\pi - r^2\\pi = (R^2 - r^2)\\pi.$$
Ha a feladat a belső kör sugarát ($r$) és a gyűrű szélességét ($w$, pl. a szökőkút körüli járda szélessége) adja meg, akkor a külső sugár:
$$R = r + w.$$
*(A körgyűrű **határvonalának** teljes hossza a külső és belső kör kerületének összege: $2R\\pi + 2r\\pi = 2(R + r)\\pi$.)*`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AnnulusAndTrackFigure mode="annulus-only" outerRLabel="R" innerRLabel="r" />,
    caption: 'Körgyűrűnél érdemes először kiszámolni R² − r² értékét, és csak a végén szorozni π-vel.',
  },

  // ── 7. Összetett körös alakzatok ──────────────────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Körből és sokszögből összetett alakzatok',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A 4 leggyakoribb felvételi kombináció',
    body: `1. **Négyzetbe rajzolt legnagyobb kör:** egy $a$ oldalú négyzetbe rajzolt legnagyobb kör átmérője pontosan $d = a$, sugara $r = \\frac{a}{2}$. A négy sarokban maradó „hulladék” területe:
$$T_{\\text{hulladék}} = a^2 - \\left(\\frac{a}{2}\\right)^2\\pi.$$
2. **Négy saroknegyedkör:** ha az $a$ oldalú négyzet négy sarkából $4$ darab $\\frac{a}{2}$ sugarú negyedkört vágunk ki, ezek együtt pontosan **1 teljes kört** alkotnak, így a megmaradó rész területe ugyanúgy $a^2 - r^2\\pi$!
3. **Négyzet csúcsain átmenő kör:** ha egy $r$ sugarú körön fekszik egy négyzet négy csúcsa, akkor a négyzet **átlója** egyenlő a kör átmérőjével ($d = 2r$), ezért a négyzet területe $T_{\\text{négyzet}} = \\frac{d^2}{2} = 2r^2$, a négy körszelet együttes területe pedig $r^2\\pi - 2r^2$!
4. **Futópálya és ablakív:** téglalaphoz vagy négyzethez illesztett félköröknél az összeérő egyenes él **belülre kerül**, ezért a **kerületbe nem számít bele**! Futópályánál a két félkör együtt **1 teljes kört** alkot: $K = 2a + d\\pi$, $T = a \\cdot d + \\left(\\frac{d}{2}\\right)^2\\pi$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleInSquareFigure mode="both" sideLabel="a" />,
    caption: 'Két klasszikus felvételi ábra, amelyeknél a színezett terület pontosan ugyanannyi (négyzet mínusz 1 kör)!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SquareInsideCircleFigure rLabel="r" />,
    caption: 'Ha a négyzet csúcsai a körvonalon vannak, a négyzet átlója 2r, így területe 2r².',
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

  // ── 8. Sugár megváltoztatása és gördülő kerék ─────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Sugár megváltoztatása és gördülő kerék',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Arányos nagyítás és a kerék fordulatszáma',
    body: `| Sugár / átmérő változása | Kerület változása ($K'$) | Terület változása ($T'$) |
|---|---|---|
| $2$-szeresére nő ($2r$) | $2$-szeresére ($2K$) | **$4$-szeresére** ($2^2 T = 4T$) |
| $3$-szorosára nő ($3r$) | $3$-szorosára ($3K$) | **$9$-szeresére** ($3^2 T = 9T$) |
| **$k$-szorosára** változik ($kr$) | **$k$-szorosára** ($kK$) | **$k^2$-szeresére** ($k^2 T$) |
| Felére csökken ($\\frac{1}{2}r$) | felére ($\\frac{1}{2}K$) | **negyedére** ($\\frac{1}{4}T$) |

- **Gördülő kerék (kerékpár, autó, úthenger):** egy $d$ átmérőjű kerék **1 teljes fordulat** alatt pontosan a **kerületével** ($K = d\\pi$) megegyező utat tesz meg!
  - $n$ fordulat alatt megtett út: $s = n \\cdot d\\pi$.
  - Adott $s$ úton a fordulatok száma: $n = \\dfrac{s}{d\\pi}$ *(figyelj az azonos mértékegységre: $\\text{cm} \\leftrightarrow \\text{m} \\leftrightarrow \\text{km}$!)*.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleScalingAndWheelFigure mode="scaling" />,
    caption: 'A sugár duplázásakor a kerület 2-szeresére, a terület viszont 4-szeresére nő.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleScalingAndWheelFigure mode="wheel" />,
    caption: 'A kerék egy teljes fordulata alatt pontosan K = d·π utat gördül előre.',
  },

  // ── 9. Tipikus körös csapdák és gyors ellenőrzés ──────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Tipikus körös csapdák és gyors ellenőrzés',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A 4 leggyakoribb hiba körös feladatokban',
    body: `| Csapda | Mit rontanak el? | Helyes eljárás |
|---|---|---|
| **$2r\\pi$ és $r^2\\pi$ keverése** | Kerülethez $r^2\\pi$-t, területhez $2r\\pi$-t írnak | **Terület** = $\\text{cm}^2$ → kell a **négyzet** ($r^2\\pi$)! |
| **$d$ helyett $r$, vagy fordítva** | Átmérőt írnak be $r^2\\pi$-be | Mindig írd ki külön: $d = \\dots \\implies r = \\dots$! |
| **Félkör / negyedkör $+2r$ elhagyása** | Csak a görbe ívet adják meg kerületnek | Zárt síkidom kerületéhez hozzájön a **két sugár** ($+2r$)! |
| **Körgyűrűnél $(R - r)^2\\pi$** | Először kivonják a sugarakat, aztán négyzetre emelik | Mindig külön négyzetre emelünk: **$(R^2 - r^2)\\pi$**! |`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Gyors becslés 3-mal ellenőrzéshez!',
    body: `Mivel $\\pi \\approx 3{,}14$ kicsit nagyobb $3$-nál, fejben pillanatok alatt ellenőrizheted a nagyságrendet:
- A kör kerülete mindig kicsit több, mint **$3 \\cdot d$**.
- A kör területe mindig kicsit több, mint **$3 \\cdot r^2$** (és biztosan kisebb, mint a köré rajzolt $4r^2$ területű négyzet!).`,
  },

  // ── Összefoglaló ──────────────────────────────────────────────────────────
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (8 kérdés) ───────────────────────────────────────────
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
        question: `Egy $r = 9\\text{ cm}$ sugarú körben mekkora egy $120^\\circ$-os körcikk területe $\\pi$-vel kifejezve?`,
        levels: NYOLCADIK,
        options: ['$27\\pi\\text{ cm}^2$', '$18\\pi\\text{ cm}^2$', '$9\\pi\\text{ cm}^2$'],
        correct: 0,
        feedback: `A $120^\\circ$ a teljes kör $\\frac{120}{360} = \\frac{1}{3}$ része: $T = \\frac{9^2\\pi}{3} = \\frac{81\\pi}{3} = \\mathbf{27\\pi\\text{ cm}^2}$.`,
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
        feedback: `A négyzetbe rajzolt legnagyobb kör átmérője a négyzet oldala ($10\\text{ cm}$), tehát a sugara a fele: $r = \\mathbf{5\\text{ cm}}$.`,
      },
      {
        question: `Egy kör területe $49\\pi\\text{ cm}^2$. Mennyi a kör kerülete $\\pi$-vel kifejezve?`,
        levels: NYOLCADIK,
        options: ['$7\\pi\\text{ cm}$', '$14\\pi\\text{ cm}$', '$28\\pi\\text{ cm}$'],
        correct: 1,
        feedback: `$r^2\\pi = 49\\pi \\implies r^2 = 49 \\implies r = 7\\text{ cm}$. Így $K = 2 \\cdot 7\\pi = \\mathbf{14\\pi\\text{ cm}}$.`,
      },
      {
        question: `Ha egy kör sugarát háromszorosára növeljük, hányszorosára nő a területe?`,
        levels: NYOLCADIK,
        options: ['$3$-szorosára', '$6$-szorosára', '$9$-szeresére'],
        correct: 2,
        feedback: `A terület a sugár négyzetével arányos: $(3r)^2\\pi = 9r^2\\pi$, tehát **$9$-szeresére** nő.`,
      },
      {
        question: `Egy kerékpár kerekének átmérője $d = 0{,}5\\text{ m}$. Hány métert tesz meg a kerékpár $100$ teljes kerékfordulat alatt ($\\pi \\approx 3{,}14$)?`,
        levels: NYOLCADIK,
        options: ['$157\\text{ m}$', '$314\\text{ m}$', '$78{,}5\\text{ m}$'],
        correct: 0,
        feedback: `Egy fordulat $K = 0{,}5 \\cdot 3{,}14 = 1{,}57\\text{ m}$, így $100$ fordulat alatt $100 \\cdot 1{,}57 = \\mathbf{157\\text{ m}}$-t tesz meg.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a π-vel és 3,14-gyel való számolásról, a körcikkről, a körgyűrűről, a gördülő kerékről és a futópályáról szóló mintapéldákat!`,
  },
];
