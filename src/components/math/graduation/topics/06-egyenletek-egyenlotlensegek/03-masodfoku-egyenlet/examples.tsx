import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DiscriminantParabolas,
  FactoredFormDiagram,
  IncompleteQuadraticPaths,
  ParametricAnalysisDiagram,
  SubstitutionFlow,
  VieteMap,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.3 Másodfokú egyenlet, Viète-formulák – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const masodfokuEgyenletExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Hiányos másodfokú egyenletek megoldása',
    difficulty: 1,
    basedOn: 'Hiányos másodfokú egyenletek: gyors és biztos utak',
    problem: 'Oldja meg a valós számok halmazán az alábbi két egyenletet:\na) $3x^2 - 12x = 0$\nb) $2x^2 - 18 = 0$',
    figure: <IncompleteQuadraticPaths />,
    steps: [
      {
        text: '**a) eset ($c = 0$):** Ne osszunk $x$-szel, hanem emeljünk ki $3x$-et! $3x(x - 4) = 0$.',
      },
      {
        text: 'Egy szorzat akkor $0$, ha valamelyik tényezője $0$: $3x = 0 \\Rightarrow x_1 = 0$, vagy $x - 4 = 0 \\Rightarrow x_2 = 4$. Ellenőrzés: $3 \\cdot 0^2 - 12 \\cdot 0 = 0$ és $3 \\cdot 4^2 - 12 \\cdot 4 = 48 - 48 = 0$.',
      },
      {
        text: '**b) eset ($b = 0$):** Rendezzük $x^2$-re: $2x^2 = 18 \\Rightarrow x^2 = 9$.',
      },
      {
        text: 'Gyökvonásnál mindkét előjelet figyelembe vesszük: $x_1 = 3$ és $x_2 = -3$. Ellenőrzés: $2 \\cdot 3^2 - 18 = 0$ és $2 \\cdot (-3)^2 - 18 = 0$.',
      },
    ],
    answer: 'a) $x_1 = 0,\\ x_2 = 4$; b) $x_1 = 3,\\ x_2 = -3$.',
  },
  {
    type: 'example',
    title: 'Teljes másodfokú egyenlet megoldóképlettel',
    difficulty: 1,
    basedOn: 'A másodfokú egyenlet megoldóképlete',
    problem: 'Oldja meg a valós számok halmazán a $2x^2 - 5x = 3$ egyenletet!',
    steps: [
      {
        text: '**1. Rendezés $0$-ra:** $2x^2 - 5x - 3 = 0$. Az együtthatók előjellel együtt: $a = 2,\\ b = -5,\\ c = -3$.',
      },
      {
        text: '**2. Diszkrimináns:** $D = b^2 - 4ac = (-5)^2 - 4 \\cdot 2 \\cdot (-3) = 25 + 24 = 49 > 0$. Mivel $D > 0$, két különböző valós gyök van, és $\\sqrt{D} = 7$.',
      },
      {
        text: '**3. Megoldóképlet:** $x_{1,2} = \\dfrac{-(-5) \\pm 7}{2 \\cdot 2} = \\dfrac{5 \\pm 7}{4}$, innen $x_1 = \\dfrac{12}{4} = 3$ és $x_2 = \\dfrac{-2}{4} = -\\dfrac{1}{2}$.',
      },
      {
        text: '**4. Ellenőrzés az eredeti egyenletbe:** $x = 3$-ra $2 \\cdot 9 - 5 \\cdot 3 = 18 - 15 = 3$; $x = -\\dfrac{1}{2}$-re $2 \\cdot \\dfrac{1}{4} - 5 \\cdot \\left(-\\dfrac{1}{2}\\right) = \\dfrac{1}{2} + \\dfrac{5}{2} = 3$. Mindkettő igaz!',
      },
    ],
    answer: '$x_1 = 3$ és $x_2 = -\\dfrac{1}{2}$.',
  },
  {
    type: 'example',
    title: 'A megoldások száma a diszkrimináns alapján',
    difficulty: 1,
    basedOn: 'A diszkrimináns és a valós megoldások száma',
    problem: 'Állapítsa meg a diszkrimináns segítségével, hány valós megoldása van az alábbi egyenleteknek, és adja meg a megoldásokat!\na) $x^2 - 6x + 9 = 0$\nb) $x^2 + 2x + 5 = 0$',
    figure: <DiscriminantParabolas />,
    steps: [
      {
        text: '**a) egyenlet:** $a = 1,\\ b = -6,\\ c = 9$. $D = (-6)^2 - 4 \\cdot 1 \\cdot 9 = 36 - 36 = 0$.',
      },
      {
        text: 'Mivel $D = 0$, **pontosan egy (kétszeres) valós gyök** van: $x = \\dfrac{6}{2} = 3$. (Észrevehető az is, hogy $(x - 3)^2 = 0$.) Ellenőrzés: $3^2 - 6 \\cdot 3 + 9 = 0$.',
      },
      {
        text: '**b) egyenlet:** $a = 1,\\ b = 2,\\ c = 5$. $D = 2^2 - 4 \\cdot 1 \\cdot 5 = 4 - 20 = -16 < 0$.',
      },
      {
        text: 'Mivel $D < 0$, a valós számok halmazán **nincs megoldás** ($M = \\emptyset$).',
      },
    ],
    answer: 'a) 1 valós megoldás: $x = 3$; b) nincs valós megoldás ($M = \\emptyset$).',
  },
  {
    type: 'example',
    title: 'Gyöktényezős alak és algebrai tört egyszerűsítése',
    difficulty: 2,
    basedOn: 'Gyöktényezős alak: az a főegyüttható szerepe',
    problem: 'Írja fel a $3x^2 - 3x - 6$ polinom gyöktényezős alakját, majd egyszerűsítse a $\\dfrac{3x^2 - 3x - 6}{x - 2}$ törtet ($x \\ne 2$)!',
    figure: <FactoredFormDiagram />,
    steps: [
      {
        text: '**1. Gyökök megkeresése:** $3x^2 - 3x - 6 = 0$. Osszunk $3$-mal: $x^2 - x - 2 = 0$. $D = (-1)^2 - 4 \\cdot 1 \\cdot (-2) = 9$, így $x_{1,2} = \\dfrac{1 \\pm 3}{2} \\Rightarrow x_1 = 2,\\ x_2 = -1$.',
      },
      {
        text: '**2. Gyöktényezős alak:** Az eredeti polinom főegyütthatója $a = 3$ (nem szabad lehagyni!), tehát $3x^2 - 3x - 6 = 3(x - 2)(x + 1)$.',
      },
      {
        text: '**3. Egyszerűsítés ($x \\ne 2$):** $\\dfrac{3(x - 2)(x + 1)}{x - 2} = 3(x + 1) = 3x + 3$.',
      },
    ],
    answer: 'Gyöktényezős alak: $3(x - 2)(x + 1)$; egyszerűsített tört: $3x + 3$ ($x \\ne 2$).',
  },
  {
    type: 'example',
    title: 'Szimmetrikus kifejezések Viète-formulákkal',
    difficulty: 2,
    basedOn: 'Viète-formulák: gyökök összege és szorzata',
    problem: 'A $2x^2 - 6x + 3 = 0$ egyenlet gyökei $x_1$ és $x_2$. A gyökök kiszámítása nélkül határozza meg az $x_1^2 + x_2^2$ és a $\\dfrac{1}{x_1} + \\dfrac{1}{x_2}$ kifejezések értékét!',
    figure: <VieteMap />,
    steps: [
      {
        text: '**1. Léteznek-e valós gyökök?** $D = (-6)^2 - 4 \\cdot 2 \\cdot 3 = 36 - 24 = 12 > 0$, tehát két különböző valós gyök van, és mivel $c = 3 \\ne 0$, egyik gyök sem $0$.',
      },
      {
        text: '**2. Viète-formulák:** $x_1 + x_2 = -\\dfrac{-6}{2} = 3$ és $x_1 x_2 = \\dfrac{3}{2}$.',
      },
      {
        text: '**3. Négyzetek összege:** $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 3^2 - 2 \\cdot \\dfrac{3}{2} = 9 - 3 = 6$.',
      },
      {
        text: '**4. Reciprokok összege:** $\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1 + x_2}{x_1 x_2} = \\dfrac{3}{\\frac{3}{2}} = 2$.',
      },
    ],
    answer: '$x_1^2 + x_2^2 = 6$ és $\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = 2$.',
  },
  {
    type: 'example',
    title: 'Másodfokú egyenlet felírása adott gyökökből',
    difficulty: 2,
    basedOn: 'Viète-formulák: gyökök összege és szorzata',
    problem: 'Írjon fel olyan egész együtthatós másodfokú egyenletet, amelynek gyökei $x_1 = -\\dfrac{2}{3}$ és $x_2 = 4$!',
    steps: [
      {
        text: '**1. Gyökök összege és szorzata:** $x_1 + x_2 = -\\dfrac{2}{3} + 4 = \\dfrac{10}{3}$, illetve $x_1 x_2 = -\\dfrac{2}{3} \\cdot 4 = -\\dfrac{8}{3}$.',
      },
      {
        text: '**2. Normált egyenlet ($a = 1$):** $x^2 - (x_1 + x_2)x + x_1 x_2 = 0 \\implies x^2 - \\dfrac{10}{3}x - \\dfrac{8}{3} = 0$.',
      },
      {
        text: '**3. Egész együtthatók:** Szorozzuk meg mindkét oldalt $3$-mal: $3x^2 - 10x - 8 = 0$.',
      },
      {
        text: '**4. Ellenőrzés:** $x = 4$-re $3 \\cdot 16 - 40 - 8 = 0$; $x = -\\dfrac{2}{3}$-ra $3 \\cdot \\dfrac{4}{9} + \\dfrac{20}{3} - 8 = \\dfrac{24}{3} - 8 = 0$.',
      },
    ],
    answer: 'Egy megfelelő egész együtthatós egyenlet: $3x^2 - 10x - 8 = 0$.',
  },
  {
    type: 'example',
    title: 'Szöveges feladat: téglalap oldalai és kerülete',
    difficulty: 2,
    basedOn: 'Szöveges feladatok másodfokú egyenlettel',
    problem: 'Egy téglalap egyik oldala $4\\ \\text{cm}$-rel hosszabb a másiknál, területe pedig $60\\ \\text{cm}^2$. Számítsa ki a téglalap oldalainak hosszát és kerületét!',
    steps: [
      {
        text: '**1. Ismeretlen és feltétel:** Legyen a rövidebb oldal $x\\ \\text{cm}$ ($x > 0$), ekkor a hosszabb oldal $(x + 4)\\ \\text{cm}$.',
      },
      {
        text: '**2. Egyenlet és rendezés:** A terület $x(x + 4) = 60 \\implies x^2 + 4x - 60 = 0$.',
      },
      {
        text: '**3. Megoldás:** $D = 4^2 - 4 \\cdot 1 \\cdot (-60) = 16 + 240 = 256$, $\\sqrt{D} = 16$. Innen $x_1 = \\dfrac{-4 + 16}{2} = 6$, $x_2 = \\dfrac{-4 - 16}{2} = -10$.',
      },
      {
        text: '**4. Szűrés és ellenőrzés:** Az $x_2 = -10$ nem megoldás, mert oldalhossz nem lehet negatív. Így a rövidebb oldal $6\\ \\text{cm}$, a hosszabb $6 + 4 = 10\\ \\text{cm}$. Ellenőrzés: $6 \\cdot 10 = 60\\ \\text{cm}^2$. A kerület: $K = 2(6 + 10) = 32\\ \\text{cm}$.',
      },
    ],
    answer: 'A téglalap oldalai $6\\ \\text{cm}$ és $10\\ \\text{cm}$, kerülete $32\\ \\text{cm}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Megoldás teljes négyzetté alakítással (a bizonyítás mintájára)',
    difficulty: 2,
    basedOn: 'A megoldóképlet és a Viète-formulák bizonyítása',
    problem: 'Oldja meg a $2x^2 + 8x - 10 = 0$ egyenletet a megoldóképlet használata nélkül, **teljes négyzetté alakítással**!',
    steps: [
      {
        text: '**1. Osztás a főegyütthatóval ($a = 2$):** $x^2 + 4x - 5 = 0$.',
      },
      {
        text: '**2. Teljes négyzetté alakítás:** $x^2 + 4x = (x + 2)^2 - 4$, ezért $(x + 2)^2 - 4 - 5 = 0 \\implies (x + 2)^2 = 9$.',
      },
      {
        text: '**3. Gyökvonás:** $x + 2 = 3$ vagy $x + 2 = -3$, innen $x_1 = 1$ és $x_2 = -5$.',
      },
      {
        text: '**4. Ellenőrzés:** $2 \\cdot 1^2 + 8 \\cdot 1 - 10 = 0$ és $2 \\cdot (-5)^2 + 8 \\cdot (-5) - 10 = 50 - 40 - 10 = 0$.',
      },
    ],
    answer: '$x_1 = 1$ és $x_2 = -5$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Másodfokúra visszavezethető egyenlet blokkhelyettesítéssel',
    difficulty: 2,
    basedOn: 'Másodfokúra visszavezethető egyenletek: új ismeretlen bevezetése',
    problem: 'Oldja meg a valós számok halmazán az $(x^2 - 2x)^2 - 2(x^2 - 2x) - 3 = 0$ egyenletet!',
    figure: <SubstitutionFlow />,
    steps: [
      {
        text: '**1. Új ismeretlen bevezetése:** Legyen $u = x^2 - 2x$. Ekkor az egyenlet: $u^2 - 2u - 3 = 0$.',
      },
      {
        text: '**2. Megoldás $u$-ra:** $(u - 3)(u + 1) = 0 \\implies u_1 = 3$ és $u_2 = -1$.',
      },
      {
        text: '**3. Visszahelyettesítés ($u_1 = 3$):** $x^2 - 2x = 3 \\implies x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0 \\implies x_1 = 3,\\ x_2 = -1$.',
      },
      {
        text: '**4. Visszahelyettesítés ($u_2 = -1$):** $x^2 - 2x = -1 \\implies x^2 - 2x + 1 = 0 \\implies (x - 1)^2 = 0 \\implies x_3 = 1$. Mindhárom gyök ellenőrzéssel igaz az eredeti egyenletbe.',
      },
    ],
    answer: 'A megoldáshalmaz: $M = \\{-1;\\ 1;\\ 3\\}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres egyenlet: pontosan egy valós megoldás',
    difficulty: 3,
    basedOn: 'Paraméteres másodfokú egyenletek: főegyüttható és diszkrimináns',
    problem: 'Mely valós $p$ paraméterek esetén van a $(p - 1)x^2 + 2px + p + 2 = 0$ egyenletnek pontosan egy valós megoldása?',
    figure: <ParametricAnalysisDiagram />,
    steps: [
      {
        text: '**1. eset: $a(p) = 0$ (lineáris eset):** $p - 1 = 0 \\Rightarrow p = 1$. Helyettesítsük be az egyenletbe: $0 \\cdot x^2 + 2x + 3 = 0 \\Rightarrow x = -\\dfrac{3}{2}$. Ez **pontosan egy** valós megoldás, tehát $p = 1$ jó!',
      },
      {
        text: '**2. eset: $p \\ne 1$ (valóban másodfokú):** Pontosan egy valós gyök akkor van, ha $D = 0$.',
      },
      {
        text: '$D = (2p)^2 - 4(p - 1)(p + 2) = 4p^2 - 4(p^2 + p - 2) = -4p + 8$.',
      },
      {
        text: '$D = 0 \\iff -4p + 8 = 0 \\iff p = 2$. Mivel $2 \\ne 1$, ez is megoldás! (Ellenőrzés $p = 2$-re: $x^2 + 4x + 4 = (x + 2)^2 = 0 \\Rightarrow x = -2$.)',
      },
    ],
    answer: '$p = 1$ vagy $p = 2$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres egyenlet: két különböző pozitív gyök',
    difficulty: 3,
    basedOn: 'Gyökök előjelének vizsgálata paraméteres egyenletekben',
    problem: 'Határozza meg azokat a valós $m$ értékeket, amelyekre az $x^2 - 2(m - 1)x + m^2 - 3 = 0$ egyenletnek két különböző, pozitív valós gyöke van!',
    steps: [
      {
        text: 'Mivel $a = 1 \\ne 0$, az egyenlet mindig másodfokú. Két különböző, pozitív gyökhöz **három feltételnek** kell egyszerre teljesülnie: $D > 0$, $x_1 x_2 > 0$ és $x_1 + x_2 > 0$.',
      },
      {
        text: '**1. $D > 0$:** $[-2(m - 1)]^2 - 4 \\cdot 1 \\cdot (m^2 - 3) > 0 \\implies 4(m^2 - 2m + 1) - 4m^2 + 12 > 0 \\implies -8m + 16 > 0 \\implies m < 2$.',
      },
      {
        text: '**2. $x_1 x_2 > 0$:** $m^2 - 3 > 0 \\implies m < -\\sqrt{3}$ vagy $m > \\sqrt{3}$.',
      },
      {
        text: '**3. $x_1 + x_2 > 0$:** $2(m - 1) > 0 \\implies m > 1$. A három feltétel metszete: $\\sqrt{3} < m < 2$.',
      },
    ],
    answer: '$m \\in \\left(\\sqrt{3};\\ 2\\right)$ (vagyis $\\sqrt{3} < m < 2$).',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Hiányos egyenlet osztása x-szel: elveszik az x = 0 gyök',
    wrong: '„$x^2 = 5x$, elosztom mindkét oldalt $x$-szel, így a megoldás $x = 5$.”',
    why: 'Ismeretlennel csak akkor szabad osztani, ha biztosan nem $0$! Ha $x = 0$, akkor nullával osztottál, és közben elveszítetted az $x = 0$ valódi gyököt ($0^2 = 5 \\cdot 0$).',
    right: 'Rendezd $0$-ra és emelj ki: $x^2 - 5x = 0 \\implies x(x - 5) = 0 \\implies x_1 = 0,\\ x_2 = 5$.',
  },
  {
    type: 'mistake',
    title: 'A b előjelének elrontása −b-nél a megoldóképletben',
    wrong: '„$x^2 - 5x + 6 = 0$-nál $b = -5$, ezért $x_{1,2} = \\dfrac{-5 \\pm \\sqrt{25 - 24}}{2} = -2$ és $-3$.”',
    why: 'A megoldóképlet elején **$-b$** áll, vagyis a $b$ ellentettje! Ha $b = -5$, akkor $-b = -(-5) = +5$, nem pedig $-5$.',
    right: '$x_{1,2} = \\dfrac{-(-5) \\pm \\sqrt{(-5)^2 - 4 \\cdot 1 \\cdot 6}}{2} = \\dfrac{5 \\pm 1}{2}$, vagyis $x_1 = 3$ és $x_2 = 2$.',
  },
  {
    type: 'mistake',
    title: 'A főegyüttható (a) kihagyása a gyöktényezős alakból',
    wrong: '„A $2x^2 - 10x + 12 = 0$ gyökei $2$ és $3$, tehát $2x^2 - 10x + 12 = (x - 2)(x - 3)$.”',
    why: 'Ha visszaszorzod a jobb oldalt, csak $x^2 - 5x + 6$-ot kapsz, ami a fele az eredeti kifejezésnek!',
    right: 'Mindig írd ki elé a főegyütthatót: $2x^2 - 10x + 12 = 2(x - 2)(x - 3)$.',
  },
  {
    type: 'mistake',
    title: 'Viète-formulánál mínuszjel elhagyása a gyökök összegénél',
    wrong: '„Az $x^2 - 7x + 10 = 0$ egyenlet gyökeinek összege $x_1 + x_2 = \\dfrac{b}{a} = -7$.”',
    why: 'A gyökök összege **$-\\dfrac{b}{a}$** (mínusszal!), míg a szorzata $+\\dfrac{c}{a}$. A mínusz elhagyása minden tovább számolt eredményt elront.',
    right: '$x_1 + x_2 = -\\dfrac{-7}{1} = 7$ és $x_1 x_2 = \\dfrac{10}{1} = 10$ (a gyökök $2$ és $5$, összegük tényleg $7$).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Paraméteres egyenletnél az a = 0 eset figyelmen kívül hagyása',
    wrong: '„A $(p - 2)x^2 + 4x + 1 = 0$ egyenletnek akkor van egy megoldása, ha $D = 16 - 4(p - 2) = 0 \\Rightarrow p = 6$.”',
    why: 'Ha $p = 2$, a főegyüttható $0$ lesz, az egyenlet elsőfokúvá válik ($4x + 1 = 0$), amelynek szintén **pontosan egy** valós megoldása van ($x = -\\frac{1}{4}$)!',
    right: 'Először mindig vizsgáld az $a(p) = 0$ esetet ($p = 2$ jó), majd $p \\ne 2$ esetén oldd meg a $D = 0$ egyenletet ($p = 6$ is jó).',
  },

  // ── 4 érettségi feladat pontozással ─────────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Másodfokú egyenlet paramétere és másik gyöke',
    points: 4,
    problem: 'Az $x^2 + bx - 12 = 0$ másodfokú egyenlet egyik gyöke $x_1 = 4$. Határozza meg a $b$ valós paraméter értékét és az egyenlet másik gyökét!',
    steps: [
      {
        text: 'Mivel $x_1 = 4$ gyöke az egyenletnek, behelyettesítve igaz egyenlőséget kapunk: $4^2 + 4b - 12 = 0$.',
      },
      {
        text: 'Innen $16 + 4b - 12 = 0 \\implies 4b + 4 = 0 \\implies b = -1$.',
      },
      {
        text: 'A Viète-formula szerint a gyökök szorzata $x_1 x_2 = -12$, így $4 \\cdot x_2 = -12 \\implies x_2 = -3$. (Ugyanezt kapjuk az $x^2 - x - 12 = 0$ egyenlet megoldóképletével is.)',
      },
      {
        text: 'Ellenőrzés: $(-3)^2 - (-3) - 12 = 9 + 3 - 12 = 0$, és $x_1 + x_2 = 4 + (-3) = 1 = -b$.',
      },
    ],
    answer: '$b = -1$, a másik gyök $x_2 = -3$.',
    scoring: [
      'Az $x_1 = 4$ behelyettesítése az egyenletbe (vagy a Viète-formulák felírása): 1 pont.',
      'A $b = -1$ paraméter kiszámítása: 1 pont.',
      'A másik gyök meghatározásának helyes elve (Viète vagy megoldóképlet): 1 pont.',
      'A másik gyök helyes értéke ($x_2 = -3$): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Közös buszbérlés (szöveges feladat)',
    points: 12,
    problem: 'Egy baráti társaság $120\\ 000\\ \\text{Ft}$-ért bérel kisbuszt egy egynapos kirándulásra, a bérleti díjat egyenlően osztják szét maguk között. Az indulás előtt $2$ fő még csatlakozik a csoporthoz, így az egy főre jutó költség $3000\\ \\text{Ft}$-tal csökken. Hányan tervezték eredetileg a kirándulást, és mennyit fizet így egy fő?',
    steps: [
      {
        text: 'Legyen az eredetileg tervezett létszám $x$ fő ($x \\in \\mathbb{N}^+$). Ekkor egy főre $\\dfrac{120\\ 000}{x}\\ \\text{Ft}$ jutott volna.',
      },
      {
        text: 'A csatlakozás után $(x + 2)$ fő utazik, így az egy főre jutó költség $\\dfrac{120\\ 000}{x + 2}\\ \\text{Ft}$.',
      },
      {
        text: 'A feladat szerint a különbség $3000\\ \\text{Ft}$: $\\dfrac{120\\ 000}{x} - \\dfrac{120\\ 000}{x + 2} = 3000$.',
      },
      {
        text: 'Osszuk el mindkét oldalt $3000$-rel: $\\dfrac{40}{x} - \\dfrac{40}{x + 2} = 1$. Szorozzunk $x(x + 2)$-vel ($x > 0$): $40(x + 2) - 40x = x(x + 2) \\implies 80 = x^2 + 2x \\implies x^2 + 2x - 80 = 0$.',
      },
      {
        text: 'Megoldóképlettel: $D = 2^2 - 4 \\cdot 1 \\cdot (-80) = 324$, $\\sqrt{D} = 18$, így $x_1 = \\dfrac{-2 + 18}{2} = 8$ és $x_2 = \\dfrac{-2 - 18}{2} = -10$.',
      },
      {
        text: 'A negatív gyök ($x_2 = -10$) nem felel meg a szöveg feltételeinek. Így eredetileg $8$-an tervezték az utat, végül $10$-en utaztak, és egy fő $\\dfrac{120\\ 000}{10} = 12\\ 000\\ \\text{Ft}$-ot fizet. Ellenőrzés: $8$ főnél $15\\ 000\\ \\text{Ft}$ lett volna, $15\\ 000 - 12\\ 000 = 3000\\ \\text{Ft}$.',
      },
    ],
    answer: 'Eredetileg $8$ fő tervezte a kirándulást, a csatlakozás után egy fő $12\\ 000\\ \\text{Ft}$-ot fizet.',
    scoring: [
      'Ismeretlen felvétele és az eredeti, illetve csökkentett fejpénz felírása: 2 pont.',
      'A szövegnek megfelelő egyenlet felírása: 2 pont.',
      'Rendezés másodfokú egyenletté ($x^2 + 2x - 80 = 0$): 2 pont.',
      'A másodfokú egyenlet helyes megoldása ($x_1 = 8,\\ x_2 = -10$): 2 pont.',
      'A negatív gyök elvetésének indoklása: 2 pont.',
      'A végső egy főre jutó költség kiszámítása ($12\\ 000\\ \\text{Ft}$): 1 pont.',
      'Ellenőrzés a szöveg feltételeibe és szöveges válasz: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Reciprok másodfokú egyenlet és Viète-alkalmazás',
    points: 14,
    problem: 'a) Oldja meg a valós számok halmazán a $2\\left(x^2 + \\dfrac{1}{x^2}\\right) - 9\\left(x + \\dfrac{1}{x}\\right) + 14 = 0$ egyenletet! (8 pont)\nb) A $3x^2 - 12x + 5 = 0$ egyenlet gyökei $x_1$ és $x_2$. A gyökök kiszámítása nélkül határozza meg az $x_1^2 + x_2^2$ és az $(x_1 - x_2)^2$ értékét! (6 pont)',
    steps: [
      {
        text: '**a) Kikötés és helyettesítés:** $x \\ne 0$. Legyen $u = x + \\dfrac{1}{x}$, ekkor $x^2 + \\dfrac{1}{x^2} = u^2 - 2$.',
      },
      {
        text: 'Behelyettesítve: $2(u^2 - 2) - 9u + 14 = 0 \\implies 2u^2 - 9u + 10 = 0$. $D_u = 81 - 80 = 1$, így $u_1 = \\dfrac{9 + 1}{4} = \\dfrac{5}{2}$ és $u_2 = \\dfrac{9 - 1}{4} = 2$.',
      },
      {
        text: '**Visszahelyettesítés ($u_1 = \\frac{5}{2}$):** $x + \\dfrac{1}{x} = \\dfrac{5}{2} \\implies 2x^2 - 5x + 2 = 0$. $D = 25 - 16 = 9$, így $x_1 = 2$ és $x_2 = \\dfrac{1}{2}$.',
      },
      {
        text: '**Visszahelyettesítés ($u_2 = 2$):** $x + \\dfrac{1}{x} = 2 \\implies x^2 - 2x + 1 = 0 \\implies (x - 1)^2 = 0 \\implies x_3 = 1$. Mindhárom gyök ($\\frac{1}{2};\\ 1;\\ 2$) eleget tesz az $x \\ne 0$ kikötésnek és visszahelyettesítéssel is igaz.',
      },
      {
        text: '**b) Valós gyökök és Viète:** $D = (-12)^2 - 4 \\cdot 3 \\cdot 5 = 144 - 60 = 84 > 0$, tehát a két gyök valós. $x_1 + x_2 = \\dfrac{12}{3} = 4$ és $x_1 x_2 = \\dfrac{5}{3}$.',
      },
      {
        text: '$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 16 - \\dfrac{10}{3} = \\dfrac{38}{3}$, és $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = 16 - \\dfrac{20}{3} = \\dfrac{28}{3}$.',
      },
    ],
    answer: 'a) $M = \\left\\{\\dfrac{1}{2};\\ 1;\\ 2\\right\\}$; b) $x_1^2 + x_2^2 = \\dfrac{38}{3}$ és $(x_1 - x_2)^2 = \\dfrac{28}{3}$.',
    scoring: [
      'a) Az $x \\ne 0$ kikötés és az $u = x + \\frac{1}{x}$ helyettesítés, $x^2 + \\frac{1}{x^2} = u^2 - 2$ felismerése: 2 pont.',
      'a) A $2u^2 - 9u + 10 = 0$ egyenlet felírása és megoldása ($u_1 = \\frac{5}{2},\\ u_2 = 2$): 2 pont.',
      'a) Az $u_1 = \\frac{5}{2}$ visszahelyettesítése és megoldása ($x_1 = 2,\\ x_2 = \\frac{1}{2}$): 2 pont.',
      'a) Az $u_2 = 2$ visszahelyettesítése ($x_3 = 1$) és ellenőrzés: 2 pont.',
      'b) $D > 0$ ellenőrzése és a Viète-formulák helyes felírása ($S = 4,\\ P = \\frac{5}{3}$): 2 pont.',
      'b) Az $x_1^2 + x_2^2 = \\frac{38}{3}$ helyes kiszámítása: 2 pont.',
      'b) Az $(x_1 - x_2)^2 = \\frac{28}{3}$ helyes kiszámítása: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Paraméteres másodfokú egyenlet teljes vizsgálata',
    points: 16,
    problem: 'Adott a $(p - 2)x^2 - 2px + p + 3 = 0$ egyenlet, ahol $p \\in \\mathbb{R}$ paraméter.\na) Mely valós $p$ értékek esetén van az egyenletnek pontosan egy valós megoldása? (6 pont)\nb) Mely valós $p$ értékekre van az egyenletnek két különböző, pozitív valós gyöke? (6 pont)\nc) Mely valós $p$ értékek esetén van az egyenletnek két különböző valós gyöke úgy, hogy négyzetösszegük $x_1^2 + x_2^2 = 9$? (4 pont)',
    steps: [
      {
        text: '**a) 1. eset ($a = 0$, azaz $p = 2$):** Ekkor $-4x + 5 = 0 \\Rightarrow x = \\dfrac{5}{4}$, tehát pontosan 1 valós megoldás van ($p = 2$ jó!).',
      },
      {
        text: '**a) 2. eset ($p \\ne 2$):** A diszkrimináns $D = (-2p)^2 - 4(p - 2)(p + 3) = 4p^2 - 4(p^2 + p - 6) = -4p + 24$. Pontosan 1 gyök $\\iff D = 0 \\iff p = 6$.',
      },
      {
        text: '**b) Két különböző pozitív gyök ($p \\ne 2$):** Három feltétel:\n1. $D > 0 \\iff -4p + 24 > 0 \\iff p < 6$.\n2. $x_1 x_2 = \\dfrac{p + 3}{p - 2} > 0 \\iff p < -3$ vagy $p > 2$.\n3. $x_1 + x_2 = \\dfrac{2p}{p - 2} > 0 \\iff p < 0$ vagy $p > 2$.\nA három feltétel metszete: $p \\in (-\\infty;\\ -3) \\cup (2;\\ 6)$.',
      },
      {
        text: '**c) Négyzetösszeg = 9 ($p < 6,\\ p \\ne 2$):** $x_1^2 + x_2^2 = \\left(\\dfrac{2p}{p - 2}\\right)^2 - 2 \\cdot \\dfrac{p + 3}{p - 2} = 9$.',
      },
      {
        text: 'Szorozva $(p - 2)^2$-tel: $4p^2 - 2(p + 3)(p - 2) = 9(p - 2)^2 \\implies 2p^2 - 2p + 12 = 9p^2 - 36p + 36 \\implies 7p^2 - 34p + 24 = 0$.',
      },
      {
        text: 'Megoldóképlettel: $D_p = 34^2 - 4 \\cdot 7 \\cdot 24 = 1156 - 672 = 484 = 22^2$, így $p_1 = \\dfrac{34 + 22}{14} = 4$ és $p_2 = \\dfrac{34 - 22}{14} = \\dfrac{6}{7}$. Mindkettő kisebb $6$-nál és nem egyenlő $2$-vel, tehát mindkettő megoldás!',
      },
    ],
    answer: 'a) $p = 2$ vagy $p = 6$; b) $p \\in (-\\infty;\\ -3) \\cup (2;\\ 6)$; c) $p = 4$ vagy $p = \\dfrac{6}{7}$.',
    scoring: [
      'a) A $p = 2$ lineáris eset felismerése és vizsgálata: 2 pont.',
      'a) A diszkrimináns ($D = -4p + 24$) helyes kiszámítása: 2 pont.',
      'a) $D = 0 \\Rightarrow p = 6$ és a két érték együttes megadása: 2 pont.',
      'b) A három feltétel ($D > 0$, $x_1 x_2 > 0$, $x_1 + x_2 > 0$) felírása: 2 pont.',
      'b) A törtes egyenlőtlenségek megoldása: 2 pont.',
      'b) A közös megoldáshalmaz ($p < -3$ vagy $2 < p < 6$) megadása: 2 pont.',
      'c) Az $x_1^2 + x_2^2 = 9$ egyenlet felírása és rendezése ($7p^2 - 34p + 24 = 0$): 2 pont.',
      'c) A gyökök ($p = 4$ és $p = \\frac{6}{7}$) kiszámítása és ellenőrzése a $D > 0,\\ p \\ne 2$ feltételre: 2 pont.',
    ],
  },
];
