import type { ExamType, LessonBlock } from '../../../types';
import {
  AnnulusAndTrackFigure,
  CircleInSquareFigure,
  CircleRadiusDiameterFigure,
  CircleScalingAndWheelFigure,
  CompositeRoundedFigure,
  SemicircleQuarterFigure,
  SquareInsideCircleFigure,
} from './figures';

const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 10.6 A kör kerülete és területe – KIDOLGOZOTT FELADATOK ('9-osztaly').
 */
export const korKeruleteExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a körrel kapcsolatos feladatoknál kétféleképpen szokták kérni a végeredményt: vagy **$\\pi$-vel kifejezve** (pontos alakban, pl. $25\\pi\\text{ cm}^2$), vagy **közelítő értékkel** ($\\pi \\approx 3{,}14$, esetleg $\\frac{22}{7}$). Nagyon gyakori buktató a **félkör és negyedkör kerületénél** az egyenes szakaszok ($+2r$) elhagyása, a **sugár–átmérő** összekeverése, illetve az összetett idomoknál a **belső határok** beleszámolása!`,
    typicalTasks: [
      'A kör kerületéből a sugár, majd a terület kiszámítása (vagy fordítva, területből a kerület)',
      'Félkör, negyedkör és nevezetes szögű körcikk területe és teljes kerülete (ív + 2r)',
      'Négyzetbe rajzolt legnagyobb kör vagy 4 saroknegyedkör maradék területe (a² − r²π)',
      'Futópálya, ablakív, körgyűrű vagy gördülő kerék fordulatszámának kiszámítása',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 4 példa ────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Kör kerülete és területe átmérőből',
    difficulty: 1,
    basedOn: 'A kör kerülete, területe és a pí szám',
    levels: NYOLCADIK,
    problem: `Egy kör alakú tükör átmérője $d = 20\\text{ cm}$.
a) Számítsd ki a tükör kerületét és területét pontosan, $\\pi$-vel kifejezve!
b) Add meg ugyanezeket a közelítő értékeket $\\pi \\approx 3{,}14$-gyel számolva!`,
    figure: (
      <CircleRadiusDiameterFigure
        mode="quiz-diameter"
        dLabel="d = 20 cm"
        title="Kör alakú tükör megadott átmérővel"
      />
    ),
    steps: [
      {
        text: `**1. A sugár meghatározása:** az átmérő fele a sugár:
$$r = \\frac{d}{2} = \\frac{20}{2} = 10\\text{ cm}.$$`,
      },
      {
        text: `**a) Pontos értékek $\\pi$-vel:**
- Kerület: $K = d \\cdot \\pi = \\mathbf{20\\pi\\text{ cm}}$.
- Terület: $T = r^2 \\cdot \\pi = 10^2 \\cdot \\pi = \\mathbf{100\\pi\\text{ cm}^2}$.`,
      },
      {
        text: `**b) Közelítő értékek ($\\pi \\approx 3{,}14$):**
- Kerület: $K \\approx 20 \\cdot 3{,}14 = \\mathbf{62{,}8\\text{ cm}}$.
- Terület: $T \\approx 100 \\cdot 3{,}14 = \\mathbf{314\\text{ cm}^2}$.`,
      },
    ],
    answer: `a) $K = \\mathbf{20\\pi\\text{ cm}}$, $T = \\mathbf{100\\pi\\text{ cm}^2}$; b) $K \\approx \\mathbf{62{,}8\\text{ cm}}$, $T \\approx \\mathbf{314\\text{ cm}^2}$.`,
  },
  {
    type: 'example',
    title: 'Negyedkör területe és teljes kerülete',
    difficulty: 1,
    basedOn: 'Félkör, negyedkör és körcikk',
    levels: NYOLCADIK,
    problem: `Egy $r = 8\\text{ cm}$ sugarú körlapból kivágunk egy negyedkört. Számítsd ki a kivágott negyedkör területét és teljes kerületét ($\\pi$-vel kifejezve, majd $\\pi \\approx 3{,}14$-gyel)!`,
    figure: (
      <SemicircleQuarterFigure
        mode="quarter-only"
        rLabel="r = 8 cm"
        title="8 cm sugarú negyedkör"
      />
    ),
    steps: [
      {
        text: `**1. Terület:** a negyedkör területe a teljes kör negyede:
$$T = \\frac{r^2\\pi}{4} = \\frac{8^2\\pi}{4} = \\frac{64\\pi}{4} = \\mathbf{16\\pi\\text{ cm}^2} \\approx 16 \\cdot 3{,}14 = \\mathbf{50{,}24\\text{ cm}^2}.$$`,
      },
      {
        text: `**2. Teljes kerület:** a negyed körív hossza $\\frac{2r\\pi}{4} = \\frac{16\\pi}{4} = 4\\pi\\text{ cm}$. Ehhez hozzá kell adnunk a két egyenes $8\\text{ cm}$-es sugarat is:
$$K = 4\\pi + 2 \\cdot 8 = \\mathbf{(4\\pi + 16)\\text{ cm}} \\approx 12{,}56 + 16 = \\mathbf{28{,}56\\text{ cm}}.$$`,
      },
    ],
    answer: `Területe **$16\\pi\\text{ cm}^2$ ($\\approx 50{,}24\\text{ cm}^2$)**, kerülete **$(4\\pi + 16)\\text{ cm}$ ($\\approx 28{,}56\\text{ cm}$)**.`,
  },
  {
    type: 'example',
    title: 'Félkör alakú asztallap kerülete és területe',
    difficulty: 1,
    basedOn: 'Félkör, negyedkör és körcikk',
    levels: NYOLCADIK,
    problem: `Egy félkör alakú kisasztal átmérője $d = 12\\text{ dm}$ ($\\pi \\approx 3{,}14$).
a) Hány négyzetdeciméter az asztallap területe?
b) Hány deciméter élvédő szalag szükséges az asztal teljes peremére körben?`,
    figure: (
      <SemicircleQuarterFigure
        mode="semi-only"
        rLabel="d = 12 dm"
        title="12 dm átmérőjű félkör alakú asztallap"
      />
    ),
    steps: [
      {
        text: `**a) Terület:** az átmérő $12\\text{ dm}$, így a sugár $r = 6\\text{ dm}$. A félkör területe:
$$T = \\frac{r^2\\pi}{2} \\approx \\frac{36 \\cdot 3{,}14}{2} = 18 \\cdot 3{,}14 = \\mathbf{56{,}52\\text{ dm}^2}.$$`,
      },
      {
        text: `**b) Teljes kerület:** a fél körív hossza $r\\pi \\approx 6 \\cdot 3{,}14 = 18{,}84\\text{ dm}$, ehhez hozzájön az egyenes $12\\text{ dm}$-es átmérő is:
$$K = 18{,}84 + 12 = \\mathbf{30{,}84\\text{ dm}}.$$`,
      },
    ],
    answer: `a) **$56{,}52\\text{ dm}^2$**; b) **$30{,}84\\text{ dm}$** élvédő szalag.`,
  },
  {
    type: 'example',
    title: 'Kör kerülete és területe 22/7 közelítéssel',
    difficulty: 1,
    basedOn: 'A kör területe és a sugár–átmérő csapda',
    levels: NYOLCADIK,
    problem: `Egy kör alakú szőnyeg sugara $r = 14\\text{ dm}$. Számítsd ki a kerületét és a területét a $\\pi \\approx \\dfrac{22}{7}$ közelítéssel!`,
    figure: (
      <CircleRadiusDiameterFigure
        mode="quiz-radius"
        rLabel="r = 14 dm"
        title="14 dm sugarú szőnyeg (π ≈ 22/7)"
      />
    ),
    steps: [
      {
        text: `Mivel $14$ osztható $7$-tel, a $\\frac{22}{7}$-del való szorzásnál szépen tudunk egyszerűsíteni!`,
      },
      {
        text: `**Kerület:**
$$K = 2 \\cdot 14 \\cdot \\frac{22}{7} = 2 \\cdot 2 \\cdot 22 = \\mathbf{88\\text{ dm}}.$$`,
      },
      {
        text: `**Terület:**
$$T = 14^2 \\cdot \\frac{22}{7} = 14 \\cdot 14 \\cdot \\frac{22}{7} = 14 \\cdot 2 \\cdot 22 = 28 \\cdot 22 = \\mathbf{616\\text{ dm}^2}.$$`,
      },
    ],
    answer: `Kerülete körülbelül **$88\\text{ dm}$**, területe körülbelül **$616\\text{ dm}^2$**.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 5 példa ────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Sugár és terület kiszámítása a kerületből',
    difficulty: 2,
    basedOn: 'A kör kerülete és fordított feladatok',
    levels: NYOLCADIK,
    problem: `Egy kör alakú virágágyás kerülete $37{,}68\\text{ m}$ ($\\pi \\approx 3{,}14$).
a) Mekkora a virágágyás sugara?
b) Hány négyzetméter a virágágyás területe?`,
    steps: [
      {
        text: `**a) A sugár visszaszámítása:** a $K = 2r\\pi$ képletből:
$$2 \\cdot r \\cdot 3{,}14 = 37{,}68 \\implies 6{,}28 \\cdot r = 37{,}68 \\implies r = \\frac{37{,}68}{6{,}28} = \\mathbf{6\\text{ m}}.$$`,
      },
      {
        text: `**b) A terület:**
$$T = r^2\\pi \\approx 6^2 \\cdot 3{,}14 = 36 \\cdot 3{,}14 = \\mathbf{113{,}04\\text{ m}^2}.$$`,
      },
    ],
    answer: `a) A sugár **$6\\text{ m}$**; b) a terület körülbelül **$113{,}04\\text{ m}^2$**.`,
  },
  {
    type: 'example',
    title: 'Kör kerületének kiszámítása a területéből',
    difficulty: 2,
    basedOn: 'A kör területe és a sugár–átmérő csapda',
    levels: NYOLCADIK,
    problem: `Egy körlap területe $200{,}96\\text{ cm}^2$ ($\\pi \\approx 3{,}14$).
a) Mekkora a kör sugara és átmérője?
b) Mennyi a kör kerülete?`,
    steps: [
      {
        text: `**a) Sugár visszaszámítása:** osszuk el a területet $3{,}14$-gyel:
$$r^2 = \\frac{200{,}96}{3{,}14} = 64 \\implies r = \\sqrt{64} = \\mathbf{8\\text{ cm}}.$$
Az átmérő: $d = 2 \\cdot 8 = \\mathbf{16\\text{ cm}}$.`,
      },
      {
        text: `**b) Kerület:**
$$K = d \\cdot \\pi \\approx 16 \\cdot 3{,}14 = \\mathbf{50{,}24\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{8\\text{ cm}}$, $d = \\mathbf{16\\text{ cm}}$; b) $K \\approx \\mathbf{50{,}24\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Körcikk ívhossza, területe és kerülete (60°-os szelet)',
    difficulty: 2,
    basedOn: 'Körív hossza és körcikk területe',
    levels: NYOLCADIK,
    problem: `Egy $r = 12\\text{ cm}$ sugarú körből kivágunk egy $60^\\circ$-os középponti szögű körcikket.
a) Mekkora a körcikk területe és ívhossza pontosan, $\\pi$-vel kifejezve?
b) Mennyi a kivágott körcikk teljes kerülete $\\pi \\approx 3{,}14$-gyel?`,
    figure: (
      <SemicircleQuarterFigure
        mode="sector"
        angleLabel="60°"
        rLabel="r = 12 cm"
        title="60°-os körcikk (r = 12 cm)"
      />
    ),
    steps: [
      {
        text: `**a) Arány meghatározása:** $\\dfrac{60^\\circ}{360^\\circ} = \\dfrac{1}{6}$, vagyis a körcikk a teljes kör egyhatoda!
- Terület: $T = \\dfrac{12^2\\pi}{6} = \\dfrac{144\\pi}{6} = \\mathbf{24\\pi\\text{ cm}^2}$.
- Ívhossz: $i = \\dfrac{2 \\cdot 12\\pi}{6} = \\dfrac{24\\pi}{6} = \\mathbf{4\\pi\\text{ cm}}$.`,
      },
      {
        text: `**b) Teljes kerület:** az ívhosszhoz hozzáadjuk a két $12\\text{ cm}$-es sugarat:
$$K = 4\\pi + 2 \\cdot 12 \\approx 4 \\cdot 3{,}14 + 24 = 12{,}56 + 24 = \\mathbf{36{,}56\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $T = \\mathbf{24\\pi\\text{ cm}^2}$, $i = \\mathbf{4\\pi\\text{ cm}}$; b) $K \\approx \\mathbf{36{,}56\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Négyzetből kivágott kör (hulladék területe és határok hossza)',
    difficulty: 2,
    basedOn: 'Körből és sokszögből összetett alakzatok',
    levels: NYOLCADIK,
    problem: `Egy $12\\text{ cm}$ oldalú négyzet alakú falapból kivágják a lehető legnagyobb kört ($\\pi \\approx 3{,}14$).
a) Hány négyzetcentiméter a levágott négy sarokdarab (hulladék) együttes területe?
b) Mekkora a belső kör és a külső négyzet határának együttes kerülete?`,
    figure: (
      <CircleInSquareFigure
        mode="inscribed-quiz"
        sideLabel="a = 12 cm"
        title="12 cm oldalú négyzetből kivágott legnagyobb kör"
      />
    ),
    steps: [
      {
        text: `**a) A négyzet és a kivágott legnagyobb kör területe:**
- A négyzet területe: $T_{\\text{négyzet}} = 12^2 = 144\\text{ cm}^2$.
- A legnagyobb kör átmérője megegyezik a négyzet oldalával ($d = 12\\text{ cm}$), így sugara $r = 6\\text{ cm}$.
- A kör területe: $T_{\\text{kör}} = 6^2 \\cdot 3{,}14 = 36 \\cdot 3{,}14 = 113{,}04\\text{ cm}^2$.
- A hulladék területe: $T_{\\text{hulladék}} = 144 - 113{,}04 = \\mathbf{30{,}96\\text{ cm}^2}$.`,
      },
      {
        text: `**b) A határok hossza:** ha a sárga keret belsejéből kivágtuk a kört, a négyzet külső kerülete $4 \\cdot 12 = 48\\text{ cm}$, a belső körvonal hossza pedig $12 \\cdot 3{,}14 = 37{,}68\\text{ cm}$. Összesen: $48 + 37{,}68 = \\mathbf{85{,}68\\text{ cm}}$.`,
      },
    ],
    answer: `a) A hulladék területe **$30{,}96\\text{ cm}^2$**; b) a külső és belső határ hossza együtt **$85{,}68\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Gördülő kerékpárkerék fordulatszáma',
    difficulty: 2,
    basedOn: 'Sugár megváltoztatása és gördülő kerék',
    levels: NYOLCADIK,
    problem: `Egy kerékpár kerekének átmérője $d = 70\\text{ cm}$. Hány teljes fordulatot tesz meg a kerék, amíg a kerékpár $1{,}1\\text{ km}$ utat tesz meg? Számolj $\\pi \\approx \\dfrac{22}{7}$-tel!`,
    figure: (
      <CircleScalingAndWheelFigure
        mode="wheel"
        title="Kerékpárkerék: d = 70 cm, s = 1,1 km"
      />
    ),
    steps: [
      {
        text: `**1. Egy fordulat hossza (a kerék kerülete):**
$$K = d \\cdot \\pi \\approx 70 \\cdot \\frac{22}{7} = 10 \\cdot 22 = 220\\text{ cm} = 2{,}2\\text{ m}.$$`,
      },
      {
        text: `**2. Mértékegység-egyeztetés és osztás:** $1{,}1\\text{ km} = 1100\\text{ m}$. A teljes fordulatok száma:
$$n = \\frac{1100}{2{,}2} = \\frac{11\\,000}{22} = \\mathbf{500\\text{ fordulat}}.$$`,
      },
    ],
    answer: `A kerék pontosan **$500$** teljes fordulatot tesz meg.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 5 példa ─────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Futópálya kerülete és területe',
    difficulty: 3,
    basedOn: 'Körből és sokszögből összetett alakzatok',
    levels: NYOLCADIK,
    problem: `Egy sportpálya középső része egy $100\\text{ m}$ hosszú és $60\\text{ m}$ széles téglalap, amelynek két $60\\text{ m}$-es rövidebb oldalához kifelé egy-egy félkör csatlakozik ($\\pi \\approx 3{,}14$).
a) Hány métert fut az, aki pontosan egy kört tesz meg a pálya külső szélén?
b) Hány négyzetméter a teljes pálya területe?`,
    figure: (
      <AnnulusAndTrackFigure
        mode="track-only"
        trackLenLabel="a = 100 m"
        trackWLabel="d = 60 m"
        title="Futópálya: 100 m × 60 m téglalap + két félkör"
      />
    ),
    steps: [
      {
        text: `**a) A külső kerület:** a két $60\\text{ m}$ átmérőjű félkörív együtt pontosan **egy** $d = 60\\text{ m}$ átmérőjű teljes kör kerületét adja! Ehhez jön hozzá a két $100\\text{ m}$-es egyenes szakasz (a belső szaggatott vonalak nem tartoznak a határhoz):
$$K = 2 \\cdot 100 + 60 \\cdot 3{,}14 = 200 + 188{,}4 = \\mathbf{388{,}4\\text{ m}}.$$`,
      },
      {
        text: `**b) A teljes terület:** a két félkör együtt egy $r = 30\\text{ m}$ sugarú teljes kört alkot:
$$T_{\\text{téglalap}} = 100 \\cdot 60 = 6000\\text{ m}^2,$$
$$T_{\\text{kör}} \\approx 30^2 \\cdot 3{,}14 = 900 \\cdot 3{,}14 = 2826\\text{ m}^2.$$
Összesen: $T = 6000 + 2826 = \\mathbf{8826\\text{ m}^2}$.`,
      },
    ],
    answer: `a) Egy kör hossza **$388{,}4\\text{ m}$**; b) a pálya területe **$8826\\text{ m}^2$**.`,
  },
  {
    type: 'example',
    title: 'Körgyűrű alakú járda területe',
    difficulty: 3,
    basedOn: 'Körgyűrű területe',
    levels: NYOLCADIK,
    problem: `Egy $8\\text{ m}$ átmérőjű kör alakú szökőkút körül mindenhol $2\\text{ m}$ széles kavicsos gyalogutat alakítanak ki. Hány négyzetméter a kavicsos gyűrű területe ($\\pi$-vel kifejezve és $\\pi \\approx 3{,}14$-gyel)?`,
    figure: (
      <AnnulusAndTrackFigure
        mode="annulus-only"
        outerRLabel="R = 6 m"
        innerRLabel="r = 4 m"
        title="Szökőkút és a 2 m széles körgyűrű alakú járda"
      />
    ),
    steps: [
      {
        text: `**1. A belső és külső sugár:**
- A szökőkút átmérője $8\\text{ m}$, így belső sugara $r = \\frac{8}{2} = 4\\text{ m}$.
- A $2\\text{ m}$ széles út miatt a külső sugár $R = r + 2 = 4 + 2 = 6\\text{ m}$.`,
      },
      {
        text: `**2. A körgyűrű területe:**
$$T = (R^2 - r^2)\\pi = (6^2 - 4^2)\\pi = (36 - 16)\\pi = \\mathbf{20\\pi\\text{ m}^2}.$$
Közelítve: $20 \\cdot 3{,}14 = \\mathbf{62{,}8\\text{ m}^2}$.`,
      },
    ],
    answer: `A kavicsos járda területe **$20\\pi\\text{ m}^2$ ($\\approx 62{,}8\\text{ m}^2$)**.`,
  },
  {
    type: 'example',
    title: 'Négyzet csúcsain átmenő kör és a négy körszelet területe',
    difficulty: 3,
    basedOn: 'Körből és sokszögből összetett alakzatok',
    levels: NYOLCADIK,
    problem: `Egy $r = 10\\text{ cm}$ sugarú körvonalon fekszik egy négyzet mind a négy csúcsa ($\\pi \\approx 3{,}14$).
a) Mekkora a négyzet területe?
b) Mennyi a körlapból a négyzeten kívül eső, színezett rész területe?`,
    figure: (
      <SquareInsideCircleFigure
        rLabel="r = 10 cm"
        title="10 cm sugarú kör és a csúcsaival rajta fekvő négyzet"
      />
    ),
    steps: [
      {
        text: `**a) A négyzet területe az átlójából:** a négyzet átlója pontosan a kör átmérője, tehát $d = 2r = 20\\text{ cm}$. Mivel a négyzet átlói merőlegesek egymásra:
$$T_{\\text{négyzet}} = \\frac{d^2}{2} = \\frac{20^2}{2} = \\frac{400}{2} = \\mathbf{200\\text{ cm}^2}.$$`,
      },
      {
        text: `**b) A kör és a négyzet területének különbsége:**
$$T_{\\text{kör}} \\approx 10^2 \\cdot 3{,}14 = 314\\text{ cm}^2.$$
Így a négy körszelet együttes területe:
$$T_{\\text{maradék}} = 314 - 200 = \\mathbf{114\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) A négyzet területe **$200\\text{ cm}^2$**; b) a színezett rész területe **$114\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Két kör összehasonlítása: kerületek és területek aránya',
    difficulty: 3,
    basedOn: 'Sugár megváltoztatása és gördülő kerék',
    levels: NYOLCADIK,
    problem: `Egy pizzériában a kis pizza átmérője $24\\text{ cm}$ és $1800\\text{ Ft}$-ba kerül, a családi pizza átmérője pedig $48\\text{ cm}$ és $5400\\text{ Ft}$-ba kerül (a két pizza vastagsága azonos).
a) Hányszor nagyobb a családi pizza területe a kis pizzáénál?
b) Melyik éri meg jobban: $1$ családi pizza vagy $3$ kis pizza (ugyanannyi pénzért)?`,
    figure: (
      <CircleScalingAndWheelFigure
        mode="scaling"
        title="24 cm vs. 48 cm átmérőjű pizza területeinek aránya"
      />
    ),
    steps: [
      {
        text: `**a) Területek aránya:** a családi pizza átmérője (és sugara is) pontosan **$2$-szerese** a kis pizzáénak ($48 : 24 = 2$). Ezért a területe $2^2 = \\mathbf{4}$-szerese a kis pizzáénak!`,
      },
      {
        text: `**b) Ár-érték összehasonlítás:** $3$ kis pizza ára $3 \\cdot 1800 = 5400\\text{ Ft}$, vagyis pontosan ugyanannyiba kerül, mint $1$ családi pizza. De $3$ kis pizza területe csak $3T$, míg $1$ családi pizza területe **$4T$** — tehát a **családi pizza** sokkal jobban megéri (egy teljes kis pizzával többet kapsz ugyanazért a pénzért)!`,
      },
    ],
    answer: `a) **$4$-szer** nagyobb; b) az **$1$ családi pizza** éri meg jobban ($4T > 3T$ ugyanannyiért).`,
  },
  {
    type: 'example',
    title: 'Körgyűrű belső sugara adott területből és külső sugárból',
    difficulty: 3,
    basedOn: 'Körgyűrű területe',
    levels: NYOLCADIK,
    problem: `Egy körgyűrű területe $65\\pi\\text{ cm}^2$, külső sugara pedig $R = 9\\text{ cm}$.
a) Mekkora a körgyűrű belső sugara ($r$)?
b) Milyen széles maga a körgyűrű sávja?`,
    steps: [
      {
        text: `**a) Belső sugár meghatározása:** írjuk fel a körgyűrű területképletét, és egyszerűsítsünk $\\pi$-vel!
$$(R^2 - r^2)\\pi = 65\\pi \\implies 9^2 - r^2 = 65 \\implies 81 - r^2 = 65.$$
Innen:
$$r^2 = 81 - 65 = 16 \\implies r = \\sqrt{16} = \\mathbf{4\\text{ cm}}.$$`,
      },
      {
        text: `**b) A gyűrű szélessége:**
$$w = R - r = 9 - 4 = \\mathbf{5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) $r = \\mathbf{4\\text{ cm}}$; b) a gyűrű szélessége **$5\\text{ cm}$**.`,
  },

  // ── Tipikus hibák / Trükkök (4 mistake blokk) ─────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Körgyűrűnél a két sugár különbségének négyzetét veszi',
    levels: NYOLCADIK,
    wrong: `„Ha $R = 6\\text{ m}$ és $r = 4\\text{ m}$, akkor $T = (6 - 4)^2\\pi = 4\\pi\\text{ m}^2$.”`,
    why: `$(R - r)^2 \\neq R^2 - r^2$! A $2\\text{ m}$ sugarú kör területe csak egy kicsi belső kör, nem a külső gyűrű sávja.`,
    right: `Mindig külön emeld négyzetre a két sugarat, és utána vond ki őket egymásból: $T = (R^2 - r^2)\\pi = (36 - 16)\\pi = 20\\pi$.`,
  },
  {
    type: 'mistake',
    title: 'Félkör vagy negyedkör kerületénél csak a görbe ívet számolja ki',
    levels: NYOLCADIK,
    wrong: `„A $10\\text{ cm}$ átmérőjű félkör kerülete a teljes kör kerületének a fele: $K = 5\\pi\\text{ cm}$.”`,
    why: `Az $5\\pi\\text{ cm}$ csak a **fél körív** (a görbe rész) hossza! A zárt félkörlapot alul lezárja az egyenes átmérő is.`,
    right: `Félkör teljes kerülete: $K = r\\pi + 2r = (5\\pi + 10)\\text{ cm}$; negyedkörnél: $K = \\frac{r\\pi}{2} + 2r$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a 2rπ és az r²π képletet',
    levels: NYOLCADIK,
    wrong: `„Egy $r = 5\\text{ cm}$ sugarú kör kerülete $25\\pi\\text{ cm}$.”`,
    why: `A $25\\pi$ a sugár négyzetével ($5^2\\pi$) számolt **terület** ($\\text{cm}^2$), nem a kerület!`,
    right: `Kerület = hosszúság ($\\text{cm}$) → $2r\\pi = 10\\pi\\text{ cm}$. Terület = négyzetegység ($\\text{cm}^2$) → $r^2\\pi = 25\\pi\\text{ cm}^2$.`,
  },
  {
    type: 'mistake',
    title: 'Futópálya kerületébe beleszámolja a két belső egyenes szakaszt is',
    levels: NYOLCADIK,
    wrong: `„A futópálya kerülete a téglalap kerülete plusz a kör kerülete.”`,
    why: `A téglalap két rövidebb oldala (ahol a félkörök csatlakoznak) a pálya **belsejében** van, nem a külső szegélyen!`,
    right: `Futópálya kerülete kizárólag a két hosszú egyenes ($2a$) és a két félkörív ($d\\pi$) összege: $K = 2a + d\\pi$.`,
  },
  {
    type: 'tip',
    title: 'Számolj mindig π-vel a legvégéig!',
    levels: NYOLCADIK,
    body: `Ha egy feladatban több kör vagy körcikk szerepel, ne szorozz be minden részeredménynél $3{,}14$-gyel! Hagyd meg a $\\pi$-t jelölésként (pl. $36\\pi - 16\\pi = 20\\pi$), és csak az utolsó lépésben helyettesítsd be a $3{,}14$-et (ha a feladat kér közelítő értéket). Így sokkal kevesebb a szorzási hiba!`,
  },

  // ── Így jöhet a felvételin (VÁLTOZATLANUL MEGŐRIZVE!) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Ablakív és saroknegyedkörös lemez (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy díszes ablak alsó része egy $10\\text{ dm}$ oldalú négyzet, amelynek tetejére pontosan egy $10\\text{ dm}$ átmérőjű félkör illeszkedik (lásd az ábrát; számolj $\\pi \\approx 3{,}14$-gyel!).
a) Hány deciméter szegélyléc szükséges az ablak külső kerülete mentén körben?
b) Hány négyzetdeciméter üveg kell az ablak teljes felületéhez?
c) Ha a kör sugarát megduplázzuk ($r' = 2r$), hányszorosára nő egy kör kerülete, és hányszorosára nő a területe?`,
    figure: (
      <CompositeRoundedFigure
        sideLabel="10 dm"
        title="Ablakív: 10 dm oldalú négyzet + félkör"
      />
    ),
    steps: [
      {
        text: `**a) Külső kerület:** az ablakot alul és a két oldalán $3$ darab $10\\text{ dm}$-es négyzetoldal határolja (a felső szaggatott él belül van!), felül pedig egy $d = 10\\text{ dm}$ átmérőjű félkörív:
$$K = 3 \\cdot 10 + \\frac{10 \\cdot 3{,}14}{2} = 30 + 15{,}7 = \\mathbf{45{,}7\\text{ dm}}.$$`,
      },
      {
        text: `**b) Teljes terület:** a $10\\text{ dm}$ oldalú négyzet területe $10^2 = 100\\text{ dm}^2$, a $r = 5\\text{ dm}$ sugarú félkör területe pedig $\\frac{5^2 \\cdot 3{,}14}{2} = \\frac{78{,}5}{2} = 39{,}25\\text{ dm}^2$.
$$T = 100 + 39{,}25 = \\mathbf{139{,}25\\text{ dm}^2}.$$`,
      },
      {
        text: `**c)** Ha a sugár kétszeresére nő ($2r$), akkor a kerület $2(2r)\\pi = 2 \\cdot (2r\\pi)$ miatt **$2$-szeresére**, a terület viszont $(2r)^2\\pi = 4r^2\\pi$ miatt **$4$-szeresére** nő.`,
      },
    ],
    answer: `a) **$45{,}7\\text{ dm}$**; b) **$139{,}25\\text{ dm}^2$**; c) a kerület **$2$-szeresére**, a terület **$4$-szeresére** nő.`,
    scoring: [
      `a) 2 pont: 1 pont a $3$ egyenes oldal ($30\\text{ dm}$) + félkörív felismeréséért, 1 pont a $45{,}7\\text{ dm}$ eredményért.`,
      `b) 2 pont: 1 pont a félkör területéért ($39{,}25\\text{ dm}^2$), 1 pont az összegért ($139{,}25\\text{ dm}^2$).`,
      `c) 2 pont: 1-1 pont a kerület $2$-szeres és a terület $4$-szeres növekedéséért.`,
    ],
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a kör, a félkör, a körcikk, a körgyűrű vagy a gördülő kerék képleteit? Kattints vissza a Tananyag fülre!`,
  },
];
