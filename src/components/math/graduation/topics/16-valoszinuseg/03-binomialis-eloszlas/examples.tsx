import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BernoulliTreeFigure,
  BinomialComplementFigure,
  HypergeometricUrnFigure,
  MulticategoryLotteryFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.3 Visszatevéses és visszatevés nélküli mintavétel (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const binomialisEloszlasExamples: GradLessonBlock[] = [
  // ── Binomiális eloszlás és komplementer ────────────────────
  { type: 'section', title: 'Binomiális eloszlás: képlet, komplementer, várható érték és módusz' },
  {
    type: 'example',
    title: 'Íjászat mint Bernoulli-kísérletsorozat',
    difficulty: 1,
    basedOn: 'Bernoulli-kísérletsorozat és a visszatevéses mintavétel modellje',
    problem: `Egy íjász minden egyes lövése egymástól függetlenül $0{,}8$ valószínűséggel talál a céltábla közepébe. A versenyen $4$ lövést ad le. Mekkora a valószínűsége annak, hogy pontosan $3$-szor talál a közepébe?`,
    figure: <BernoulliTreeFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. A Bernoulli-modell feltételeinek ellenőrzése:**
Rögzített a lövések száma ($n = 4$), minden lövésnek két kimenetele van (találat / nem találat), a lövések függetlenek és a találati valószínűség állandó ($p = 0{,}8$, $1 - p = 0{,}2$). Tehát a találatok $X$ száma binomiális eloszlású: $X \\sim B(4; 0{,}8)$.`,
      },
      {
        text: `**2. Binomiális képlet alkalmazása $k = 3$-ra:**
$$
P(X = 3) = \\binom{4}{3} \\cdot 0{,}8^3 \\cdot 0{,}2^{4 - 3} = 4 \\cdot 0{,}512 \\cdot 0{,}2 = 0{,}4096.
$$`,
      },
    ],
    answer: `$P(X = 3) = 0{,}4096$ ($40{,}96\\%$).`,
  },
  {
    type: 'example',
    title: 'Rögzített sorrend vs. tetszőleges sorrend kockadobásnál',
    difficulty: 1,
    basedOn: 'A binomiális eloszlás képlete és a binomiális együttható szerepe',
    problem: `Egy szabályos dobókockával $6$-szor dobunk egymás után.
a) Mekkora a valószínűsége, hogy pontosan $2$-szer dobunk hatost?
b) Mekkora a valószínűsége, hogy pontosan az első két dobás lesz hatos, a többi négy pedig nem hatos?`,
    steps: [
      {
        text: `**a) Tetszőleges sorrend ($X \\sim B\\!\\left(6; \\frac{1}{6}\\right)$):**
A $2$ hatos a $6$ dobás között $\\binom{6}{2} = 15$-féleképpen helyezkedhet el:
$$
P(X = 2) = \\binom{6}{2}\\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^4 = 15 \\cdot \\frac{625}{46\\,656} = \\frac{9375}{46\\,656} \\approx 0{,}2009.
$$`,
      },
      {
        text: `**b) Rögzített sorrend (HHNNNN):**
Itt pontosan $1$ kedvező sorrend van, ezért NEM szorzunk $\\binom{6}{2}$-vel:
$$
P(\\text{első kettő hatos, többi nem}) = \\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^4 = \\frac{625}{46\\,656} \\approx 0{,}0134.
$$`,
      },
    ],
    answer: `a) $\\frac{9375}{46\\,656} \\approx 0{,}2009$; b) $\\frac{625}{46\\,656} \\approx 0{,}0134$ (pontosan $15$-ször kisebb).`,
  },
  {
    type: 'mistake',
    title: 'A binomiális együttható (sorrend-szorzó) elhagyása',
    wrong: `„$6$ dobásból $2$ hatos és $4$ nem hatos, tehát $P = \\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^4 \\approx 0{,}0134$.”`,
    why: `A $\\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^4$ egyetlen rögzített sorrend (pl. HHNNNN) valószínűsége. A „pontosan $2$ hatos” esemény viszont az összes olyan sorrendet tartalmazza, ahol a két hatos bármely két helyen áll.`,
    right: `Mivel a $2$ hatos bárhol állhat a $6$ dobás között, kötelező megszorozni $\\binom{6}{2} = 15$-tel: $P(X = 2) = 15 \\cdot \\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^4 \\approx 0{,}2009$.`,
  },
  {
    type: 'example',
    title: '„Legalább 2 selejt” kiszámítása komplementerrel',
    difficulty: 2,
    basedOn: 'Legalább k, legfeljebb k és a komplementer esemény használata',
    problem: `Egy elektronikai gyárban az alkatrészek $15\\%$-a hibás. A gyártósorról egymástól függetlenül kiválasztunk $8$ alkatrészt. Mekkora a valószínűsége annak, hogy legalább $2$ hibás alkatrész lesz közöttük?`,
    figure: <BinomialComplementFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Modell és komplementer felírása:**
$X \\sim B(8; 0{,}15)$. A „legalább $2$ hibás” ($X \\ge 2$) komplementere a „legfeljebb $1$ hibás” ($X \\le 1$), ami $k = 0$ és $k = 1$ esetből áll:
$$
P(X \\ge 2) = 1 - P(X = 0) - P(X = 1).
$$`,
      },
      {
        text: `**2. A két tag kiszámítása:**
$$
P(X = 0) = \\binom{8}{0} 0{,}15^0 \\cdot 0{,}85^8 = 0{,}85^8 \\approx 0{,}27249,
$$
$$
P(X = 1) = \\binom{8}{1} 0{,}15^1 \\cdot 0{,}85^7 = 8 \\cdot 0{,}15 \\cdot 0{,}85^7 = 1{,}2 \\cdot 0{,}32058 \\approx 0{,}38469.
$$`,
      },
      {
        text: `**3. Kivonás $1$-ből:**
$$
P(X \\ge 2) = 1 - (0{,}27249 + 0{,}38469) = 1 - 0{,}65718 = 0{,}34282 \\approx 0{,}3428.
$$`,
      },
    ],
    answer: `$P(X \\ge 2) \\approx 0{,}3428$ ($34{,}28\\%$).`,
  },
  {
    type: 'mistake',
    title: 'A k = 1 eset kihagyása a „legalább 2” komplementeréből',
    wrong: `„Legalább $2$ selejt komplementere a $0$ selejt, ezért $P(X \\ge 2) = 1 - P(X = 0) = 1 - 0{,}85^8 \\approx 0{,}7275$.”`,
    why: `A komplementer azoknak az eseteknek az összessége, amelyek NEM tartoznak az eseménybe. A „legalább $2$ selejt” alól nemcsak a $0$, hanem az $1$ selejt is kimarad, így azt is le kell vonni.`,
    right: `A $1 - P(X = 0)$ a „legalább **1**” esemény valószínűsége! A „legalább $2$” ellentettje a „legfeljebb $1$”, amelybe a $k = 0$ ÉS a $k = 1$ eset is beletartozik: $P(X \\ge 2) = 1 - P(X = 0) - P(X = 1)$.`,
  },
  {
    type: 'example',
    title: 'Várható érték, szórás és legvalószínűbb érték (módusz)',
    difficulty: 2,
    basedOn: 'A binomiális eloszlás legvalószínűbb értéke, várható értéke és szórása',
    problem: `Egy $X \\sim B(15; 0{,}4)$ eloszlású valószínűségi változó esetén határozd meg az $E(X)$ várható értéket, a $D(X)$ szórást és a legvalószínűbb értéket (móduszt)! Mi változna a móduszban, ha $n = 14$ lenne ($p = 0{,}4$ mellett)?`,
    steps: [
      {
        text: `**1. Várható érték és szórás ($n = 15, p = 0{,}4$):**
$$
E(X) = np = 15 \\cdot 0{,}4 = 6,
$$
$$
D^2(X) = np(1 - p) = 15 \\cdot 0{,}4 \\cdot 0{,}6 = 3{,}6 \\implies D(X) = \\sqrt{3{,}6} \\approx 1{,}897.
$$`,
      },
      {
        text: `**2. Módusz meghatározása $n = 15$-re:**
Számítsuk ki $(n + 1)p$-t:
$$
(15 + 1) \\cdot 0{,}4 = 16 \\cdot 0{,}4 = 6{,}4.
$$
Mivel $6{,}4$ nem egész szám, **egyetlen** legvalószínűbb érték van: $m = \\lfloor 6{,}4 \\rfloor = 6$.`,
      },
      {
        text: `**3. Összehasonlítás $n = 14$-gyel:**
Itt $(14 + 1) \\cdot 0{,}4 = 15 \\cdot 0{,}4 = 6$, ami **egész szám**! Ezért $n = 14$ esetén **két** egyformán legvalószínűbb érték létezik: $m_1 = 6 - 1 = 5$ és $m_2 = 6$ (valóban: $P(X = 5) = P(X = 6) \\approx 0{,}2066$).`,
      },
    ],
    answer: `$E(X) = 6$, $D(X) = \\sqrt{3{,}6} \\approx 1{,}897$, módusz $m = 6$; míg $n = 14$-nél két módusz van: $5$ és $6$.`,
  },

  // ── Hipergeometrikus és többkategóriás mintavétel ──────────
  { type: 'section', title: 'Hipergeometrikus eloszlás, összehasonlítás és többkategóriás húzások' },
  {
    type: 'example',
    title: 'Visszatevés nélküli minőségellenőrzés hipergeometrikus képlettel',
    difficulty: 1,
    basedOn: 'Visszatevés nélküli mintavétel: a hipergeometrikus eloszlás',
    problem: `Egy dobozban $15$ csavar van, köztük $4$ hibás és $11$ jó. Visszatevés nélkül kiveszünk $5$ csavart.
a) Mi a valószínűsége, hogy pontosan $2$ hibás csavar kerül a mintába?
b) Mi a valószínűsége, hogy legalább $1$ hibás csavar kerül a mintába?`,
    figure: <HypergeometricUrnFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Paraméterek és összes eset:**
$N = 15$, $K = 4$ (hibás), $N - K = 11$ (jó), $n = 5$. Az összes lehetséges $5$-ös minta száma:
$$
\\binom{15}{5} = \\frac{15 \\cdot 14 \\cdot 13 \\cdot 12 \\cdot 11}{120} = 3003.
$$`,
      },
      {
        text: `**a) Pontosan $k = 2$ hibás (és $n - k = 3$ jó):**
$$
P(X = 2) = \\frac{\\binom{4}{2}\\binom{11}{3}}{\\binom{15}{5}} = \\frac{6 \\cdot 165}{3003} = \\frac{990}{3003} = \\frac{30}{91} \\approx 0{,}3297.
$$
Ellenőrzés: $4 + 11 = 15$ és $2 + 3 = 5$.`,
      },
      {
        text: `**b) Legalább $1$ hibás (komplementerrel: $0$ hibás = mind az $5$ jó):**
$$
P(X \\ge 1) = 1 - P(X = 0) = 1 - \\frac{\\binom{4}{0}\\binom{11}{5}}{\\binom{15}{5}} = 1 - \\frac{1 \\cdot 462}{3003} = 1 - \\frac{2}{13} = \\frac{11}{13} \\approx 0{,}8462.
$$`,
      },
    ],
    answer: `a) $\\frac{30}{91} \\approx 0{,}3297$; b) $\\frac{11}{13} \\approx 0{,}8462$.`,
  },
  {
    type: 'mistake',
    title: 'A hipergeometrikus képlet két csoportjának elrontása',
    wrong: `„$15$ csavarból $4$ hibás, $5$-öt húzunk, pontosan $2$ hibás: $\\dfrac{\\binom{4}{2}\\binom{15}{3}}{\\binom{15}{5}}$.”`,
    why: `A számláló két tényezője két külön csoportból választ: a hibásak közül és a jók közül. A második tényezőnek a jó csavarok számából ($15 - 4$) kell választania, nem mind a $15$-ből, különben a hibásakat kétszer is beszámolnánk.`,
    right: `A második tényező felső száma nem $N = 15$, hanem $N - K = 11$ (a jó csavarok száma)! Mindig ellenőrizd: a számláló felső számainak összege pontosan $N$ kell legyen ($4 + 11 = 15$), nem $4 + 15 = 19$!`,
  },
  {
    type: 'example',
    title: 'Ugyanaz az urna visszatevéssel és visszatevés nélkül',
    difficulty: 2,
    basedOn: 'Visszatevéses és visszatevés nélküli modell összehasonlítása',
    problem: `Egy urnában $4$ piros és $6$ kék golyó van. Kihúzunk $3$ golyót. Hasonlítsd össze annak valószínűségét, hogy pontosan $2$ piros golyót húzunk:
a) visszatevéssel;
b) visszatevés nélkül!`,
    steps: [
      {
        text: `**a) Visszatevéssel (binomiális modell):**
Minden húzásnál $p = \\frac{4}{10} = 0{,}4$, $n = 3$, $k = 2$:
$$
P_{\\text{bin}}(X = 2) = \\binom{3}{2} \\cdot 0{,}4^2 \\cdot 0{,}6^1 = 3 \\cdot 0{,}16 \\cdot 0{,}6 = 0{,}288.
$$`,
      },
      {
        text: `**b) Visszatevés nélkül (hipergeometrikus modell):**
$N = 10$, $K = 4$, $N - K = 6$, $n = 3$, $k = 2$:
$$
P_{\\text{hip}}(X = 2) = \\frac{\\binom{4}{2}\\binom{6}{1}}{\\binom{10}{3}} = \\frac{6 \\cdot 6}{120} = \\frac{36}{120} = 0{,}300.
$$`,
      },
      {
        text: `**3. Értelmezés:**
Mivel a mintavételi arány $\\frac{n}{N} = \\frac{3}{10} = 30\\%$ (nagy!), a két eredmény érezhetően eltér ($0{,}288$ vs. $0{,}300$). Ha $1000$ golyóból húznánk $3$-at ugyanezzel a $40\\%$-os aránnyal, a különbség már $0{,}001$ alatt lenne.`,
      },
    ],
    answer: `a) $0{,}288$; b) $0{,}300$.`,
  },
  {
    type: 'mistake',
    title: 'Visszatevéses és visszatevés nélküli modell felcserélése',
    wrong: `„Egy $10$ fős csapatból (4 fiú, 6 lány) 3 főt választunk, a 2 fiú valószínűsége $\\binom{3}{2} 0{,}4^2 \\cdot 0{,}6 = 0{,}288$.”`,
    why: `A binomiális modell független, azonos valószínűségű kísérleteket feltételez (visszatevéses húzás). Három különböző ember kiválasztásánál viszont minden választás után változik a fiúk aránya, így a valószínűség nem marad végig $0{,}4$.`,
    right: `Embereket nem lehet „visszatenni” (ugyanazt a diákot kétszer kiválasztani), és $N = 10$ kis sokaság, ezért kizárólag a **hipergeometrikus** képlet helyes: $\\frac{\\binom{4}{2}\\binom{6}{1}}{\\binom{10}{3}} = 0{,}300$.`,
  },
  {
    type: 'example',
    title: 'Háromszínű húzás és „mindhárom színből legalább egy”',
    difficulty: 2,
    basedOn: 'Többkategóriás visszatevés nélküli húzások és lottófeladatok',
    problem: `Egy dobozban $5$ piros, $4$ kék és $3$ zöld golyó van. Egyszerre (visszatevés nélkül) kihúzunk $4$ golyót.
a) Mi a valószínűsége, hogy $2$ piros, $1$ kék és $1$ zöld golyót húzunk?
b) Mi a valószínűsége, hogy mindhárom színből kerül legalább egy a kihúzott $4$ golyó közé?`,
    figure: <MulticategoryLotteryFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Összes eset:**
$N = 5 + 4 + 3 = 12$, $n = 4$, így $\\binom{12}{4} = \\frac{12 \\cdot 11 \\cdot 10 \\cdot 9}{24} = 495$.`,
      },
      {
        text: `**a) Pontosan $(2; 1; 1)$ eloszlás:**
$$
P(2; 1; 1) = \\frac{\\binom{5}{2}\\binom{4}{1}\\binom{3}{1}}{\\binom{12}{4}} = \\frac{10 \\cdot 4 \\cdot 3}{495} = \\frac{120}{495} = \\frac{8}{33} \\approx 0{,}2424.
$$`,
      },
      {
        text: `**b) Mindhárom színből legalább $1$:**
Mivel $4$ golyót húzunk $3$ színből, az egyik színből pontosan $2$, a másik kettőből $1$-et és $1$-et kell húzni. A három diszjunkt eset:
- $(2; 1; 1)$: $\\binom{5}{2}\\binom{4}{1}\\binom{3}{1} = 10 \\cdot 4 \\cdot 3 = 120$;
- $(1; 2; 1)$: $\\binom{5}{1}\\binom{4}{2}\\binom{3}{1} = 5 \\cdot 6 \\cdot 3 = 90$;
- $(1; 1; 2)$: $\\binom{5}{1}\\binom{4}{1}\\binom{3}{2} = 5 \\cdot 4 \\cdot 3 = 60$.
Összeadva:
$$
P = \\frac{120 + 90 + 60}{495} = \\frac{270}{495} = \\frac{6}{11} \\approx 0{,}5455.
$$`,
      },
    ],
    answer: `a) $\\frac{8}{33} \\approx 0{,}2424$; b) $\\frac{6}{11} \\approx 0{,}5455$.`,
  },
  {
    type: 'mistake',
    title: 'Többszínű húzásnál rossz nevező vagy hiányzó kategória',
    wrong: `„$5$ piros, $4$ kék, $3$ zöld golyóból $2$ piros és $1$ kék húzásának valószínűsége $4$ húzásnál $\\dfrac{\\binom{5}{2}\\binom{4}{1}}{\\binom{9}{3}}$.”`,
    why: `A számláló csak $3$ golyót választ ki a $4$-ből (a zöld kimaradt), a nevező pedig csak a pirosakból és kékekből ($9$ golyó) $3$-at. Így egyik sem a valódi kísérletet, a $12$ golyóból történő $4$ húzást írja le.`,
    right: `Mind a $4$ kihúzott golyónak szerepelnie kell a számlálóban (a zöld $\\binom{3}{1}$ is!), a nevezőben pedig mindig az ÖSSZES golyó és az ÖSSZES húzás szerepel: $\\binom{12}{4}$. Ellenőrzés: $5+4+3=12$ és $2+1+1=4$.`,
  },

  // ── Logaritmusos n és szöveges modellezés ──────────────────
  { type: 'section', title: 'Ismeretlen n meghatározása és szöveges modellezés' },
  {
    type: 'example',
    title: 'Legalább hány dobás kell 99%-os valószínűséghez?',
    difficulty: 2,
    basedOn: 'Ismeretlen mintanagyság vagy sikervalószínűség meghatározása',
    problem: `Legalább hányszor kell feldobni egy szabályos dobókockát ahhoz, hogy legalább $99\\%$ valószínűséggel legyen a dobások között legalább egy hatos?`,
    steps: [
      {
        text: `**1. Egyenlőtlenség felírása komplementerrel:**
$n$ dobásnál $p = \\frac{1}{6}$, $1 - p = \\frac{5}{6}$. Annak valószínűsége, hogy van legalább egy hatos:
$$
P(X \\ge 1) = 1 - \\left(\\frac{5}{6}\\right)^n \\ge 0{,}99 \\iff \\left(\\frac{5}{6}\\right)^n \\le 0{,}01.
$$`,
      },
      {
        text: `**2. Logaritmizálás és előjelváltás:**
Vegyük mindkét oldal természetes logaritmusát! Mivel $\\ln\\!\\left(\\frac{5}{6}\\right) \\approx -0{,}18232 < 0$, az osztásnál az **egyenlőtlenségi jel megfordul**:
$$
n \\cdot \\ln\\!\\left(\\frac{5}{6}\\right) \\le \\ln(0{,}01) \\iff n \\ge \\frac{\\ln(0{,}01)}{\\ln(5/6)} \\approx \\frac{-4{,}60517}{-0{,}18232} \\approx 25{,}26.
$$`,
      },
      {
        text: `**3. Felfelé kerekítés és ellenőrzés:**
Mivel $n$ egész szám, a legkisebb megfelelő érték $n = 26$.
Ellenőrzés: $1 - (5/6)^{25} \\approx 0{,}9895 < 0{,}99$, míg $1 - (5/6)^{26} \\approx 0{,}9913 \\ge 0{,}99$.`,
      },
    ],
    answer: `Legalább $n = 26$ dobás szükséges.`,
  },
  {
    type: 'example',
    title: 'Feleletválasztós teszt tippeléssel',
    difficulty: 2,
    basedOn: 'Szöveges emelt érettségi modellezés',
    problem: `Egy $6$ kérdésből álló feleletválasztós teszt minden kérdésénél $4$ válaszlehetőség van, ezek közül pontosan $1$ helyes. Egy diák felkészületlenül érkezik, és minden kérdésre véletlenszerűen tippel. A teszt akkor sikeres, ha legalább $4$ választ eltalál. Mekkora a valószínűsége, hogy sikerül a tesztje?`,
    steps: [
      {
        text: `**1. Modell azonosítása:**
A $6$ tipp egymástól független, minden kérdésnél $p = \\frac{1}{4} = 0{,}25$ a helyes tipp valószínűsége, így $X \\sim B\\!\\left(6; \\frac{1}{4}\\right)$. A keresett esemény: $X \\ge 4$, azaz $k \\in \\{4, 5, 6\\}$.`,
      },
      {
        text: `**2. A három valószínűség összeadása:**
$$
P(X \\ge 4) = \\binom{6}{4}\\left(\\frac{1}{4}\\right)^4\\left(\\frac{3}{4}\\right)^2 + \\binom{6}{5}\\left(\\frac{1}{4}\\right)^5\\left(\\frac{3}{4}\\right)^1 + \\binom{6}{6}\\left(\\frac{1}{4}\\right)^6.
$$
Közös nevezővel ($4^6 = 4096$):
$$
P(X \\ge 4) = \\frac{15 \\cdot 9 + 6 \\cdot 3 + 1}{4096} = \\frac{135 + 18 + 1}{4096} = \\frac{154}{4096} = \\frac{77}{2048} \\approx 0{,}0376.
$$`,
      },
    ],
    answer: `$P(X \\ge 4) = \\frac{77}{2048} \\approx 0{,}0376$ (mindössze $3{,}76\\%$).`,
  },

  // ── OH-pontozású emelt érettségi feladatok ─────────────────
  { type: 'section', title: 'Emelt érettségi mintafeladatok OH-pontozással' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Minőségellenőrzés: láda és gyártósor',
    points: 14,
    problem: `Egy üzemben elektronikai alkatrészeket gyártanak.
a) Egy $20$ darabos szállítóládában $3$ hibás alkatrész van. A minőségellenőr visszatevés nélkül kivesz $4$ alkatrészt. Mekkora a valószínűsége, hogy pontosan $1$ hibásat talál, illetve hogy legalább $1$ hibásat talál?
b) A teljes üzem folyamatos gyártásában az alkatrészek $5\\%$-a hibás. Ha a gyártósorról egymástól függetlenül $10$ alkatrészt vizsgálnak meg, mekkora a valószínűsége, hogy legfeljebb $1$ hibás lesz köztük?
c) Legalább hány független alkatrészt kell megvizsgálni a gyártósorról ($p = 0{,}05$) ahhoz, hogy legalább $95\\%$ valószínűséggel találjanak legalább egy hibásat?`,
    steps: [
      {
        text: `**a) Hipergeometrikus modell ($N = 20$, $K = 3$, $N - K = 17$, $n = 4$):**
Az összes eset száma $\\binom{20}{4} = 4845$.
- Pontosan $1$ hibás:
$$
P(X = 1) = \\frac{\\binom{3}{1}\\binom{17}{3}}{\\binom{20}{4}} = \\frac{3 \\cdot 680}{4845} = \\frac{2040}{4845} = \\frac{8}{19} \\approx 0{,}4211.
$$
- Legalább $1$ hibás (komplementerrel):
$$
P(X \\ge 1) = 1 - \\frac{\\binom{17}{4}}{\\binom{20}{4}} = 1 - \\frac{2380}{4845} = 1 - \\frac{28}{57} = \\frac{29}{57} \\approx 0{,}5088.
$$`,
      },
      {
        text: `**b) Binomiális modell ($Y \\sim B(10; 0{,}05)$):**
Legfeljebb $1$ hibás: $k = 0$ vagy $k = 1$:
$$
P(Y \\le 1) = 0{,}95^{10} + \\binom{10}{1} \\cdot 0{,}05 \\cdot 0{,}95^9 = 0{,}95^9 (0{,}95 + 0{,}5) = 1{,}45 \\cdot 0{,}95^9 \\approx 0{,}9139.
$$`,
      },
      {
        text: `**c) Logaritmusos egyenlőtlenség:**
$$
1 - 0{,}95^n \\ge 0{,}95 \\iff 0{,}95^n \\le 0{,}05 \\iff n \\ge \\frac{\\ln(0{,}05)}{\\ln(0{,}95)} \\approx \\frac{-2{,}99573}{-0{,}05129} \\approx 58{,}40.
$$
Tehát legalább $n = 59$ alkatrészt kell megvizsgálni.`,
      },
    ],
    answer: `a) $P(X = 1) = \\frac{8}{19} \\approx 0{,}4211$, $P(X \\ge 1) = \\frac{29}{57} \\approx 0{,}5088$; b) $\\approx 0{,}9139$; c) legalább $59$ alkatrész.`,
    scoring: [
      'a) Hipergeometrikus modell felismerése és $P(X = 1) = \\frac{8}{19} \\approx 0{,}4211$: 3 pont; komplementerrel $P(X \\ge 1) = \\frac{29}{57} \\approx 0{,}5088$: 3 pont.',
      'b) Binomiális modell és $P(Y = 0) + P(Y = 1)$ felírása: 2 pont; helyes számítás ($0{,}9139$): 2 pont.',
      'c) $1 - 0{,}95^n \\ge 0{,}95$ felírása: 1 pont; logaritmizálás helyes irányú egyenlőtlenséggel ($n \\ge 58{,}40$): 2 pont; felfelé kerekítés ($n = 59$): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Hatos lottó, magyar kártya és módusz',
    points: 13,
    problem: `a) A hatos lottón $45$ számból húznak ki $6$ nyerőszámot. Mekkora a valószínűsége, hogy egy kitöltött szelvényen pontosan $4$ találatunk lesz?
b) Egy $32$ lapos magyar kártyapakliból ($4$ szín, mindegyikből $8$ lap) visszatevés nélkül $4$ lapot húzunk. Mekkora a valószínűsége, hogy mind a $4$ szín előfordul a kihúzott lapok között?
c) Egy játékos $20$ héten át minden héten játszik egy sorsjeggyel, amely minden héten egymástól függetlenül $p = 0{,}02$ valószínűséggel nyer. Határozd meg a nyerő hetek számának várható értékét, szórását és legvalószínűbb értékét!`,
    steps: [
      {
        text: `**a) Hatos lottó ($N = 45, K = 6, n = 6, k = 4$):**
$$
P(X = 4) = \\frac{\\binom{6}{4}\\binom{39}{2}}{\\binom{45}{6}} = \\frac{15 \\cdot 741}{8\\,145\\,060} = \\frac{11\\,115}{8\\,145\\,060} \\approx 0{,}001365 \\; (0{,}136\\%).
$$`,
      },
      {
        text: `**b) Négykategóriás húzás ($N = 32$, $K_1 = K_2 = K_3 = K_4 = 8$, $n = 4$):**
Mind a $4$ színből pontosan $1$ lapot kell húzni:
$$
P = \\frac{\\binom{8}{1}\\binom{8}{1}\\binom{8}{1}\\binom{8}{1}}{\\binom{32}{4}} = \\frac{8^4}{35\\,960} = \\frac{4096}{35\\,960} = \\frac{512}{4495} \\approx 0{,}1139.
$$`,
      },
      {
        text: `**c) Binomiális eloszlás ($Z \\sim B(20; 0{,}02)$):**
- Várható érték: $E(Z) = 20 \\cdot 0{,}02 = 0{,}4$.
- Szórás: $D(Z) = \\sqrt{20 \\cdot 0{,}02 \\cdot 0{,}98} = \\sqrt{0{,}392} \\approx 0{,}626$.
- Módusz: $(n + 1)p = 21 \\cdot 0{,}02 = 0{,}42$ nem egész, tehát az egyetlen legvalószínűbb érték $m = \\lfloor 0{,}42 \\rfloor = 0$ (legvalószínűbb, hogy egyszer sem nyer).`,
      },
    ],
    answer: `a) $\\frac{11\\,115}{8\\,145\\,060} \\approx 0{,}001365$; b) $\\frac{512}{4495} \\approx 0{,}1139$; c) $E(Z) = 0{,}4$, $D(Z) \\approx 0{,}626$, módusz $m = 0$.`,
    scoring: [
      'a) Képlet helyes felírása ($\\binom{6}{4}\\binom{39}{2}/\\binom{45}{6}$): 2 pont; kiszámítás ($\\approx 0{,}001365$): 2 pont.',
      'b) $\\binom{32}{4} = 35\\,960$ és számláló $8^4 = 4096$: 3 pont; végeredmény ($\\frac{512}{4495} \\approx 0{,}1139$): 1 pont.',
      'c) $E(Z) = 0{,}4$: 1 pont; $D(Z) = \\sqrt{0{,}392} \\approx 0{,}626$: 2 pont; módusz $(20+1)\\cdot 0{,}02 = 0{,}42 \\implies m = 0$: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Ismeretlen sikervalószínűség, sorsolás és logaritmusos n',
    points: 15,
    problem: `a) Egy $n = 6$ hosszúságú Bernoulli-kísérletsorozatban ($0 < p < 1$) a pontosan $2$ és a pontosan $3$ siker valószínűsége egyenlő: $P(X = 2) = P(X = 3)$. Határozd meg a $p$ sikervalószínűséget!
b) Egy $10$ fős vizsgacsoportban $4$ kiválóan és $6$ közepesen felkészült diák van. Visszatevés nélkül $3$ diákot sorsolnak ki. Mekkora a valószínűsége, hogy legalább $2$ kiválóan felkészült diák kerül a kisorsoltak közé?
c) Az a) részben kapott $p = \\frac{3}{7}$ sikervalószínűségű kísérletet hányszor kell legalább elvégezni ahhoz, hogy legalább $98\\%$ valószínűséggel legyen legalább $1$ siker?`,
    steps: [
      {
        text: `**a) Egyenlet $p$-re:**
$$
\\binom{6}{2} p^2 (1 - p)^4 = \\binom{6}{3} p^3 (1 - p)^3.
$$
Mivel $0 < p < 1$, oszthatunk $p^2 (1 - p)^3 > 0$-val:
$$
15(1 - p) = 20p \\iff 15 = 35p \\iff p = \\frac{15}{35} = \\frac{3}{7}.
$$`,
      },
      {
        text: `**b) Hipergeometrikus eloszlás ($N = 10, K = 4, N - K = 6, n = 3$):**
Legalább $2$ kiváló diák: $k = 2$ vagy $k = 3$. Összes eset: $\\binom{10}{3} = 120$.
- $k = 2$: $\\binom{4}{2}\\binom{6}{1} = 6 \\cdot 6 = 36$;
- $k = 3$: $\\binom{4}{3}\\binom{6}{0} = 4 \\cdot 1 = 4$.
$$
P(Y \\ge 2) = \\frac{36 + 4}{120} = \\frac{40}{120} = \\frac{1}{3} \\approx 0{,}3333.
$$`,
      },
      {
        text: `**c) Legkisebb $n$ meghatározása ($1 - p = \\frac{4}{7}$):**
$$
1 - \\left(\\frac{4}{7}\\right)^n \\ge 0{,}98 \\iff \\left(\\frac{4}{7}\\right)^n \\le 0{,}02.
$$
Logaritmizálva ($\\ln(4/7) \\approx -0{,}55962 < 0$, előjelváltás!):
$$
n \\ge \\frac{\\ln(0{,}02)}{\\ln(4/7)} \\approx \\frac{-3{,}91202}{-0{,}55962} \\approx 6{,}9905 \\implies n_{\\min} = 7.
$$
Ellenőrzés: $(4/7)^6 \\approx 0{,}0348 > 0{,}02$, $(4/7)^7 \\approx 0{,}0199 \\le 0{,}02$.`,
      },
    ],
    answer: `a) $p = \\frac{3}{7}$; b) $P(Y \\ge 2) = \\frac{1}{3}$; c) legalább $n = 7$ kísérlet.`,
    scoring: [
      'a) $\\binom{6}{2}p^2(1-p)^4 = \\binom{6}{3}p^3(1-p)^3$ felírása: 2 pont; egyszerűsítés és $p = \\frac{3}{7}$: 3 pont.',
      'b) Hipergeometrikus esetek ($k = 2$ és $k = 3$) felírása: 3 pont; végeredmény $\\frac{40}{120} = \\frac{1}{3}$: 2 pont.',
      'c) $1 - (4/7)^n \\ge 0{,}98$ felírása: 1 pont; logaritmizálás és $n \\ge 6{,}9905$: 3 pont; $n = 7$ megadása: 1 pont.',
    ],
  },
];
