import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  FourMeansNumberLine,
  GraphicalParameterSweep,
  MaxAreaRectangleFigure,
  ParametricRootSignsTable,
  ThreeVariableAmGmBox,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok – KIDOLGOZOTT FELADATOK (csak emelt szint).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const kozepertekekParameterExamples: GradLessonBlock[] = [
  // ── 10 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'A négy nevezetes közép kiszámítása és átlagsebesség',
    difficulty: 1,
    basedOn: 'A négy nevezetes közép és sorrendjük',
    problem:
      'a) Számítsa ki az $a = 2$ és $b = 8$ számok harmonikus, mértani, számtani és négyzetes közepét, és ellenőrizze a $H \\le G \\le A \\le Q$ sorrendet!\nb) Egy autós az odaúton $60\\ \\text{km/h}$, a visszafelé vezető ugyanilyen hosszú úton $90\\ \\text{km/h}$ egyenletes sebességgel haladt. Mennyi volt az átlagsebessége a teljes úton?',
    figure: <FourMeansNumberLine />,
    steps: [
      {
        text: '**a) A négy közép kiszámítása ($a = 2,\\ b = 8$):**\n- Harmonikus: $H = \\dfrac{2ab}{a + b} = \\dfrac{2 \\cdot 2 \\cdot 8}{2 + 8} = \\dfrac{32}{10} = 3{,}2$.\n- Mértani: $G = \\sqrt{ab} = \\sqrt{16} = 4$.\n- Számtani: $A = \\dfrac{a + b}{2} = \\dfrac{10}{2} = 5$.\n- Négyzetes: $Q = \\sqrt{\\dfrac{a^2 + b^2}{2}} = \\sqrt{\\dfrac{4 + 64}{2}} = \\sqrt{34} \\approx 5{,}83$.',
      },
      {
        text: 'Valóban $3{,}2 < 4 < 5 < 5{,}83$, azaz $H < G < A < Q$ (szigorú, mert $a \\ne b$).',
      },
      {
        text: '**b) Átlagsebesség:** Legyen az egyik irányú út $s$. A teljes út $2s$, a teljes idő $t = \\dfrac{s}{60} + \\dfrac{s}{90}$. Így $v_{\\text{átlag}} = \\dfrac{2s}{\\frac{s}{60} + \\frac{s}{90}} = \\dfrac{2 \\cdot 60 \\cdot 90}{60 + 90} = \\dfrac{10800}{150} = 72\\ \\text{km/h}$.',
      },
      {
        text: 'Észrevehetjük, hogy ez pontosan a $60$ és $90$ **harmonikus közepe**, amely valóban kisebb a $75\\ \\text{km/h}$ számtani középnél!',
      },
    ],
    answer: 'a) $H = 3{,}2,\\ G = 4,\\ A = 5,\\ Q = \\sqrt{34} \\approx 5{,}83$; b) $72\\ \\text{km/h}$.',
  },
  {
    type: 'example',
    title: 'Algebrai egyenlőtlenség bizonyítása közepekkel',
    difficulty: 1,
    basedOn: 'A számtani–mértani egyenlőtlenség bizonyítása',
    problem:
      'Bizonyítsa be, hogy tetszőleges $a, b > 0$ pozitív valós számok esetén\n$$\n(a + b)\\left(\\frac{1}{a} + \\frac{1}{b}\\right) \\ge 4,\n$$\nés adja meg, mikor áll fenn egyenlőség!',
    steps: [
      {
        text: '**1. Szorzás elvégzése:** Bontsuk fel a zárójeleket: $(a + b)\\left(\\dfrac{1}{a} + \\dfrac{1}{b}\\right) = 1 + \\dfrac{a}{b} + \\dfrac{b}{a} + 1 = 2 + \\dfrac{a}{b} + \\dfrac{b}{a}$.',
      },
      {
        text: '**2. Számtani–mértani egyenlőtlenség alkalmazása:** Mivel $a, b > 0$, a $\\dfrac{a}{b}$ és $\\dfrac{b}{a}$ számok pozitívak, így $\\dfrac{a}{b} + \\dfrac{b}{a} \\ge 2\\sqrt{\\dfrac{a}{b} \\cdot \\dfrac{b}{a}} = 2\\sqrt{1} = 2$.',
      },
      {
        text: '**3. Következtetés:** Mindkét oldalhoz $2$-t adva: $2 + \\dfrac{a}{b} + \\dfrac{b}{a} \\ge 4$, ezzel az állítást igazoltuk.',
      },
      {
        text: '**4. Egyenlőség feltétele:** Egyenlőség pontosan akkor áll fenn, ha $\\dfrac{a}{b} = \\dfrac{b}{a} \\iff a^2 = b^2$, ami $a, b > 0$ miatt ekvivalens az **$a = b$** feltétellel.',
      },
    ],
    answer: 'Az egyenlőtlenség minden $a, b > 0$-ra igaz; egyenlőség pontosan $a = b$ esetén teljesül.',
  },
  {
    type: 'example',
    title: 'Mikor NEM a számtani–mértani korlát a valódi minimum?',
    difficulty: 2,
    basedOn: 'Az egyenlőség feltétele: miért kötelező ellenőrizni?',
    problem:
      'Határozza meg a valós számok halmazán az\n$$\nf(x) = \\frac{x^2 + 10}{\\sqrt{x^2 + 9}}\n$$\nfüggvény legkisebb értékét és a minimumhelyét!',
    steps: [
      {
        text: '**1. Átalakítás:** Írjuk fel a számlálót $x^2 + 10 = (x^2 + 9) + 1$ alakban, és bontsuk két törtre: $f(x) = \\sqrt{x^2 + 9} + \\dfrac{1}{\\sqrt{x^2 + 9}}$.',
      },
      {
        text: '**2. Új változó és értékkészlete:** Legyen $t = \\sqrt{x^2 + 9}$. Mivel $x^2 \\ge 0$, ezért **$t \\ge 3$** (minden $x \\in \\mathbb{R}$-re).',
      },
      {
        text: '**3. Egyenlőség feltételének ellenőrzése:** A számtani–mértani egyenlőtlenség szerint $t + \\dfrac{1}{t} \\ge 2$, de egyenlőség csak $t = 1$ esetén lenne! Mivel $t \\ge 3$, a $t = 1$ érték **nem valósul meg**, így a $2$ **nem** a minimum!',
      },
      {
        text: '**4. Valódi minimum:** A $g(t) = t + \\dfrac{1}{t}$ függvény a $[1;\\ +\\infty)$ intervallumon szigorúan növekvő (ha $3 \\le t_1 < t_2$, akkor $g(t_2) - g(t_1) = (t_2 - t_1)\\left(1 - \\dfrac{1}{t_1 t_2}\\right) > 0$). Ezért a legkisebb értéket a lehető legkisebb $t$-nél, vagyis $t = 3$-nál ($x = 0$-nál) veszi fel: $f(0) = 3 + \\dfrac{1}{3} = \\dfrac{10}{3}$.',
      },
    ],
    answer: 'A függvény minimuma $\\dfrac{10}{3}$, amelyet az $x = 0$ helyen vesz fel.',
  },
  {
    type: 'example',
    title: 'Állandó kerületű téglalap maximális területe',
    difficulty: 1,
    basedOn: 'Szélsőérték-feladatok számtani–mértani egyenlőtlenséggel',
    problem:
      'Egy téglalap kerülete $24\\ \\text{cm}$. Mekkorák az oldalai, ha a területe a lehető legnagyobb, és mennyi ez a maximális terület?',
    figure: <MaxAreaRectangleFigure />,
    steps: [
      {
        text: '**1. Feltétel felírása:** A téglalap oldalai $a > 0$ és $b > 0$. A kerület $2(a + b) = 24 \\implies a + b = 12$. A maximalizálandó mennyiség $T = ab$.',
      },
      {
        text: '**2. Számtani–mértani egyenlőtlenség:** Mivel $a, b > 0$, igaz, hogy $\\sqrt{ab} \\le \\dfrac{a + b}{2} = \\dfrac{12}{2} = 6$.',
      },
      {
        text: '**3. Négyzetre emelés:** Mindkét oldal nemnegatív, ezért $T = ab \\le 36$.',
      },
      {
        text: '**4. Egyenlőség ellenőrzése:** Egyenlőség pontosan $a = b$ esetén áll fenn. Ekkor $2a = 12 \\implies a = b = 6\\ \\text{cm}$ (ezek pozitívak, megvalósulnak!). A legnagyobb területű téglalap tehát a $6\\ \\text{cm}$ oldalú négyzet.',
      },
    ],
    answer: 'Az oldalak $a = b = 6\\ \\text{cm}$, a maximális terület $36\\ \\text{cm}^2$.',
  },
  {
    type: 'example',
    title: 'Háromváltozós számtani–mértani közép: adott térfogatú doboz és x² + 16/x',
    difficulty: 2,
    basedOn: 'A reciprok-összeg és többváltozós, súlyozott esetek',
    problem:
      'a) Határozza meg az $f(x) = x^2 + \\dfrac{16}{x}$ ($x > 0$) függvény minimumát és minimumhelyét!\nb) Egy $V = 64\\ \\text{dm}^3$ térfogatú, zárt téglatest alakú doboz felszíne minimális. Mekkorák az élei és a felszíne?',
    figure: <ThreeVariableAmGmBox />,
    steps: [
      {
        text: '**a) Szétszedés 3 tagra:** Ha két tagot vennénk, $x^2 \\cdot \\dfrac{16}{x} = 16x$ nem állandó. Bontsuk a $\\dfrac{16}{x}$-et két egyenlő részre: $f(x) = x^2 + \\dfrac{8}{x} + \\dfrac{8}{x}$.',
      },
      {
        text: 'Mivel $x > 0$, mindhárom tag pozitív, így a 3-változós számtani–mértani egyenlőtlenséggel: $f(x) \\ge 3\\sqrt[3]{x^2 \\cdot \\dfrac{8}{x} \\cdot \\dfrac{8}{x}} = 3\\sqrt[3]{64} = 3 \\cdot 4 = 12$. Egyenlőség: $x^2 = \\dfrac{8}{x} \\implies x^3 = 8 \\implies x = 2 > 0$.',
      },
      {
        text: '**b) Doboz felszíne:** A doboz élei $a, b, c > 0$, térfogata $abc = 64$, felszíne $A = 2(ab + bc + ca)$.',
      },
      {
        text: 'Alkalmazzuk a 3-változós egyenlőtlenséget az $ab,\\ bc,\\ ca > 0$ tagokra: $ab + bc + ca \\ge 3\\sqrt[3]{(ab)(bc)(ca)} = 3\\sqrt[3]{(abc)^2} = 3\\sqrt[3]{64^2} = 3 \\cdot 16 = 48$, így $A \\ge 96\\ \\text{dm}^2$. Egyenlőség: $ab = bc = ca \\implies a = b = c = \\sqrt[3]{64} = 4\\ \\text{dm}$ (kocka).',
      },
    ],
    answer: 'a) Minimuma $12$ az $x = 2$ helyen; b) $4\\ \\text{dm}$ élű kocka, minimális felszíne $96\\ \\text{dm}^2$.',
  },
  {
    type: 'example',
    title: 'Paraméteres elsőfokú egyenlet teljes diszkussziója',
    difficulty: 2,
    basedOn: 'Paraméteres egyenletek: a főegyüttható nullává válása',
    problem: 'Oldja meg a valós számok halmazán a $p$ valós paraméter függvényében a $(p^2 - 9)x = p - 3$ egyenletet!',
    steps: [
      {
        text: '**1. A főegyüttható nullhelyei:** Vizsgáljuk meg, mikor nulla az $x$ együtthatója: $p^2 - 9 = (p - 3)(p + 3) = 0 \\implies p = 3$ vagy $p = -3$.',
      },
      {
        text: '**2. eset ($p = 3$):** Behelyettesítve: $0 \\cdot x = 0$. Ez **azonosság**, tehát minden valós szám megoldás ($M = \\mathbb{R}$).',
      },
      {
        text: '**3. eset ($p = -3$):** Behelyettesítve: $0 \\cdot x = -6$. Ez **ellentmondás**, tehát nincs megoldás ($M = \\emptyset$).',
      },
      {
        text: '**4. eset ($p \\ne 3$ és $p \\ne -3$):** Eloszthatunk $p^2 - 9 \\ne 0$-val: $x = \\dfrac{p - 3}{(p - 3)(p + 3)} = \\dfrac{1}{p + 3}$ (egyetlen megoldás).',
      },
    ],
    answer: 'Ha $p = 3$: $M = \\mathbb{R}$; ha $p = -3$: $M = \\emptyset$; ha $p \\notin \\{-3;\\ 3\\}$: egyetlen megoldás $x = \\dfrac{1}{p + 3}$.',
  },
  {
    type: 'example',
    title: 'Paraméteres másodfokú egyenlet megoldásainak száma',
    difficulty: 2,
    basedOn: 'Paraméteres másodfokú egyenlet: gyökök száma',
    problem:
      'Határozza meg a $p$ valós paraméter értékétől függően, hány valós megoldása van a $(p - 2)x^2 + 4x + 2 = 0$ egyenletnek!',
    steps: [
      {
        text: '**1. eset: a főegyüttható nulla ($p - 2 = 0 \\implies p = 2$):** Az egyenlet elsőfokúvá válik: $4x + 2 = 0 \\implies x = -\\dfrac{1}{2}$. Tehát $p = 2$-re **pontosan 1 valós megoldás** van!',
      },
      {
        text: '**2. eset: $p \\ne 2$ (másodfokú egyenlet):** Számítsuk ki a diszkriminánst: $D = 4^2 - 4(p - 2) \\cdot 2 = 16 - 8p + 16 = 32 - 8p$.',
      },
      {
        text: '**3. A diszkrimináns előjele ($p \\ne 2$ mellett):**\n- $D > 0 \\iff 32 - 8p > 0 \\iff p < 4$ (és $p \\ne 2$): **2 különböző valós megoldás**.\n- $D = 0 \\iff p = 4$: **1 valós megoldás** ($x = -1$).\n- $D < 0 \\iff p > 4$: **nincs valós megoldás**.',
      },
      {
        text: '**4. Esetek egyesítése:** Pontosan 1 megoldás $p = 2$ és $p = 4$ esetén van; 2 különböző megoldás $p < 4,\\ p \\ne 2$ esetén; 0 megoldás $p > 4$ esetén.',
      },
    ],
    answer: 'Ha $p < 4$ és $p \\ne 2$: 2 gyök; ha $p \\in \\{2;\\ 4\\}$: 1 gyök; ha $p > 4$: 0 gyök.',
  },
  {
    type: 'example',
    title: 'Két különböző pozitív gyök feltétele Viète-formulákkal',
    difficulty: 2,
    basedOn: 'Gyökök előjele paraméterrel és Viète-formulákkal',
    problem:
      'Mely valós $m$ paraméterek esetén van az $x^2 - 2(m + 1)x + m^2 + 3 = 0$ egyenletnek két különböző pozitív valós gyöke?',
    figure: <ParametricRootSignsTable />,
    steps: [
      {
        text: '**1. Feltételrendszer ($a = 1 \\ne 0$):** Két különböző pozitív gyök pontosan akkor van, ha $D > 0$, $x_1 + x_2 > 0$ és $x_1 x_2 > 0$.',
      },
      {
        text: '**2. Diszkrimináns:** $D = 4(m + 1)^2 - 4(m^2 + 3) = 4(m^2 + 2m + 1 - m^2 - 3) = 4(2m - 2) = 8(m - 1) > 0 \\implies m > 1$.',
      },
      {
        text: '**3. Viète-formulák:**\n- Összeg: $x_1 + x_2 = 2(m + 1) > 0 \\implies m > -1$.\n- Szorzat: $x_1 x_2 = m^2 + 3 > 0$, amely minden valós $m$-re teljesül.',
      },
      {
        text: '**4. Metszet képzése:** Az $m > 1$, $m > -1$ és $m \\in \\mathbb{R}$ feltételek közös része: **$m > 1$**.',
      },
    ],
    answer: 'Az egyenletnek pontosan az $m > 1$ (azaz $m \\in (1;\\ +\\infty)$) paraméterek esetén van két különböző pozitív valós gyöke.',
  },
  {
    type: 'example',
    title: 'Minden valós x-re pozitív paraméteres kifejezés',
    difficulty: 3,
    basedOn: 'Paraméteres egyenlőtlenségek: minden valós x-re teljesül',
    problem:
      'Mely valós $p$ értékekre teljesül minden valós $x$ esetén a\n$$\n(p + 1)x^2 - 2(p + 1)x + 4 > 0\n$$\negyenlőtlenség?',
    steps: [
      {
        text: '**1. eset: főegyüttható $= 0$ ($p + 1 = 0 \\implies p = -1$):** Behelyettesítve $0 \\cdot x^2 - 0 \\cdot x + 4 > 0 \\iff 4 > 0$, ami **minden valós $x$-re igaz**! Tehát **$p = -1$ megoldás**!',
      },
      {
        text: '**2. eset: $p \\ne -1$ (másodfokú kifejezés):** Ahhoz, hogy a parabola végig az $x$-tengely fölött legyen, két feltétel kell: **$a > 0$ és $D < 0$**.',
      },
      {
        text: '**3. Feltételek megoldása:**\n- $a = p + 1 > 0 \\implies p > -1$.\n- $D = 4(p + 1)^2 - 16(p + 1) = 4(p + 1)(p + 1 - 4) = 4(p + 1)(p - 3) < 0$. Mivel $p + 1 > 0$, ez pontosan akkor negatív, ha $p - 3 < 0 \\implies p < 3$. Tehát $-1 < p < 3$.',
      },
      {
        text: '**4. Esetek egyesítése:** Az 1. esetből $p = -1$, a 2. esetből $-1 < p < 3$, egyesítve **$-1 \\le p < 3$**.',
      },
    ],
    answer: 'Az egyenlőtlenség pontosan a $p \\in [-1;\\ 3)$ értékekre teljesül minden valós $x$-re.',
  },
  {
    type: 'example',
    title: 'Grafikus paramétervizsgálat: |x² − 4| = p megoldásszáma',
    difficulty: 2,
    basedOn: 'Grafikus paramétervizsgálat: az f(x) = p módszer',
    problem:
      'Határozza meg a $p$ valós paraméter értékétől függően az $|x^2 - 4| = p$ egyenlet valós megoldásainak számát!',
    figure: <GraphicalParameterSweep />,
    steps: [
      {
        text: '**1. Függvény felírása:** A paraméter már el van különítve a jobb oldalon: $f(x) = |x^2 - 4|$ és $g(x) = p$ (vízszintes egyenes).',
      },
      {
        text: '**2. A grafikon megrajzolása:** Az $y = x^2 - 4$ parabola csúcspontja $(0;\\ -4)$, zérushelyei $x = -2$ és $x = 2$. Az abszolút érték az $x$-tengely alatti ívet feltükrözi fölé, így a lokális maximum a $(0;\\ 4)$ pontba kerül.',
      },
      {
        text: '**3. Az $y = p$ vízszintes egyenes metszéspontjai:**\n- $p < 0$: a görbe nem megy az $x$-tengely alá $\\implies$ **0 megoldás**.\n- $p = 0$: a két zérushely ($x = \\pm 2$) $\\implies$ **2 megoldás**.\n- $0 < p < 4$: mindkét külső ágat és a középső ívet is kétszer metszi $\\implies$ **4 megoldás**.\n- $p = 4$: a két külső ágat metszi ($x = \\pm 2\\sqrt{2}$), a középső ívet pedig a $(0;\\ 4)$ csúcsban érinti $\\implies$ **3 megoldás**.\n- $p > 4$: csak a két külső ágat metszi $\\implies$ **2 megoldás**.',
      },
    ],
    answer: '$p < 0$: 0; $p = 0$ vagy $p > 4$: 2; $0 < p < 4$: 4; $p = 4$: 3 valós megoldás.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Negatív számokra alkalmazott számtani–mértani közép',
    wrong: '„Mivel $x \\cdot \\dfrac{1}{x} = 1$, minden $x \\ne 0$ valós számra $x + \\dfrac{1}{x} \\ge 2$.”',
    why: 'A számtani–mértani egyenlőtlenség **csak nemnegatív** ($a, b \\ge 0$) számokra érvényes! Például $x = -1$-re $x + \\dfrac{1}{x} = -2 < 2$.',
    right: 'Először ellenőrizd a pozitivitást! $x > 0$-ra $x + \\dfrac{1}{x} \\ge 2$; $x < 0$-ra pedig $-x > 0$, ezért $(-x) + \\dfrac{1}{-x} \\ge 2 \\implies x + \\dfrac{1}{x} \\le -2$.',
  },
  {
    type: 'mistake',
    title: 'Az egyenlőség megvalósulásának ellenőrzése elmarad',
    wrong: '„$x^2 + 4 + \\dfrac{1}{x^2 + 4} \\ge 2\\sqrt{(x^2 + 4) \\cdot \\dfrac{1}{x^2 + 4}} = 2$, tehát a kifejezés minimuma $2$.”',
    why: 'A $2$ valóban alsó korlát, de egyenlőség csak $x^2 + 4 = 1 \\implies x^2 = -3$ esetén állna fenn, ami **valós $x$-re lehetetlen**!',
    right: 'Mindig oldd meg az egyenlőség egyenletét! Itt $t = x^2 + 4 \\ge 4$, a $t + \\dfrac{1}{t}$ függvény $t \\ge 1$-re növekvő, ezért a valódi minimum $t = 4$-nél ($x = 0$) van: $4 + \\dfrac{1}{4} = 4{,}25$.',
  },
  {
    type: 'mistake',
    title: 'Paraméteres egyenletnél az a(p) = 0 lineáris eset kihagyása',
    wrong: '„A $(p - 1)x^2 + 2px + p + 2 = 0$ egyenletnek akkor van pontosan egy megoldása, ha $D = 4p^2 - 4(p - 1)(p + 2) = 0 \\implies p = 2$.”',
    why: 'A diszkrimináns csak $p \\ne 1$ esetén létezik (amikor az egyenlet másodfokú). Ha $p = 1$, az egyenlet $2x + 3 = 0$, amelynek **szintén pontosan egy** valós megoldása van ($x = -1{,}5$)!',
    right: 'Mindig kezdd az $a(p) = 0$ esettel! Itt $p = 1$ és $p = 2$ is megoldás.',
  },
  {
    type: 'mistake',
    title: '„Két pozitív gyök” feltételéből D ≥ 0 elfelejtése',
    wrong: '„Az $x^2 - 2x + m = 0$ egyenletnek akkor van két pozitív gyöke, ha $x_1 + x_2 = 2 > 0$ és $x_1 x_2 = m > 0$, tehát minden $m > 0$-ra.”',
    why: 'A Viète-formulák nem biztosítják a gyökök **valós létét**! Például $m = 5$-re $x_1 + x_2 = 2 > 0$ és $x_1 x_2 = 5 > 0$, mégis $D = 4 - 20 = -16 < 0$, tehát **nincs egyetlen valós gyök sem**!',
    right: 'Két pozitív gyökhöz **három feltétel** kell: $D \\ge 0$ (különbözőknél $D > 0$), $x_1 + x_2 > 0$ és $x_1 x_2 > 0$. Itt $0 < m \\le 1$ (különbözőknél $0 < m < 1$).',
  },
  {
    type: 'mistake',
    title: '„Minden valós x-re > 0” egyenlőtlenségnél az a > 0 elfelejtése',
    wrong: '„A $px^2 + 2x + p > 0$ egyenlőtlenség akkor teljesül minden $x$-re, ha $D = 4 - 4p^2 < 0 \\implies p < -1$ vagy $p > 1$.”',
    why: 'Ha $p < -1$ (pl. $p = -2$), akkor a $-2x^2 + 2x - 2$ parabola **lefelé nyílik**, és végig **negatív** ($< 0$), nem pozitív!',
    right: 'Minden $x$-re $> 0$ pontosan akkor teljesül, ha **$a > 0$ ÉS $D < 0$** (és külön ellenőrizzük $a = 0$-t). Itt $p > 0$ és $p^2 > 1 \\implies$ csak **$p > 1$**!',
  },

  // ── 3 emelt szintű érettségi feladat pontozással ────────────
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Érettségi feladat: Szélsőértékek 2 és 3 változós számtani–mértani egyenlőtlenséggel',
    points: 13,
    problem:
      'a) Egy meglévő egyenes kőfal mellé $60\\ \\text{m}$ hosszú kerítéssel téglalap alakú zöldségeskertet szeretnénk elkeríteni (a fal mentén nem kell kerítés). Mekkorák legyenek a kert oldalai, hogy a területe a lehető legnagyobb legyen, és mennyi ez a maximális terület?\nb) Egy felül nyitott, négyzet alapú, téglatest alakú víztározó térfogata $32\\ \\text{m}^3$. A belső falait és alját vízszigetelő festékkel vonják be. Mekkorák legyenek a tározó méretei, hogy a befestendő felület a lehető legkisebb legyen, és hány $\\text{m}^2$ ez a minimális felület?',
    steps: [
      {
        text: '**a) Kert kerítése:** Jelölje $a > 0$ a fallal párhuzamos, $b > 0$ a falra merőleges oldalt! Ekkor $a + 2b = 60$, a terület $T = ab$.',
      },
      {
        text: 'Alkalmazzuk a számtani–mértani egyenlőtlenséget az $a > 0$ és $2b > 0$ számokra: $\\sqrt{a \\cdot 2b} \\le \\dfrac{a + 2b}{2} = \\dfrac{60}{2} = 30$.',
      },
      {
        text: 'Négyzetre emelve $2ab \\le 900 \\implies T = ab \\le 450\\ \\text{m}^2$. Egyenlőség pontosan $a = 2b$ esetén áll fenn: $2b + 2b = 60 \\implies b = 15\\ \\text{m},\\ a = 30\\ \\text{m}$ (mindkettő pozitív, megvalósul!).',
      },
      {
        text: '**b) Víztározó felülete:** Legyen az alapél $x > 0$ és a magasság $h > 0$. A térfogat $V = x^2 h = 32$, a befestendő felület (alap + 4 oldallap) $A = x^2 + 4xh$.',
      },
      {
        text: 'Bontsuk a $4xh$ tagot két egyenlő részre: $A = x^2 + 2xh + 2xh$. A 3-változós számtani–mértani egyenlőtlenség szerint ($x, h > 0$): $A \\ge 3\\sqrt[3]{x^2 \\cdot 2xh \\cdot 2xh} = 3\\sqrt[3]{4 x^4 h^2} = 3\\sqrt[3]{4 V^2} = 3\\sqrt[3]{4 \\cdot 32^2} = 3\\sqrt[3]{4096} = 3 \\cdot 16 = 48\\ \\text{m}^2$.',
      },
      {
        text: 'Egyenlőség pontosan akkor teljesül, ha $x^2 = 2xh \\implies x = 2h$. A térfogatba helyettesítve: $x^2 \\cdot \\dfrac{x}{2} = 32 \\implies x^3 = 64 \\implies x = 4\\ \\text{m}$, és $h = 2\\ \\text{m}$. Ellenőrzés: $V = 4^2 \\cdot 2 = 32\\ \\text{m}^3$, $A = 16 + 4 \\cdot 4 \\cdot 2 = 48\\ \\text{m}^2$.',
      },
    ],
    answer: 'a) $30\\ \\text{m} \\times 15\\ \\text{m}$, maximális terület $450\\ \\text{m}^2$; b) alapél $4\\ \\text{m}$, magasság $2\\ \\text{m}$, minimális felület $48\\ \\text{m}^2$.',
    scoring: [
      'a) Feltétel ($a + 2b = 60$) és terület ($T = ab$) helyes felírása: 1 pont.',
      'a) Számtani–mértani egyenlőtlenség alkalmazása $a$-ra és $2b$-re, $T \\le 450$ levezetése: 2 pont.',
      'a) Egyenlőség feltételének ($a = 2b$) megoldása és a méretek ($30\\ \\text{m}$, $15\\ \\text{m}$) megadása: 2 pont.',
      'b) Térfogat ($x^2 h = 32$) és nyitott felület ($A = x^2 + 4xh$) helyes felírása: 2 pont.',
      'b) $4xh = 2xh + 2xh$ szétbontás és 3-változós számtani–mértani egyenlőtlenség alkalmazása: 3 pont.',
      'b) $A \\ge 48\\ \\text{m}^2$ kiszámítása, egyenlőség ($x = 4\\ \\text{m},\\ h = 2\\ \\text{m}$) igazolása: 3 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Érettségi feladat: Teljes paraméteres másodfokú egyenlet vizsgálata',
    points: 14,
    problem:
      'Adott a valós számok halmazán a\n$$\n(p - 1)x^2 - 2px + p + 3 = 0\n$$\nparaméteres egyenlet ($p \\in \\mathbb{R}$).\na) Mely valós $p$ értékekre van az egyenletnek pontosan egy valós megoldása?\nb) Mely valós $p$ értékekre van az egyenletnek két különböző pozitív valós gyöke?\nc) Határozza meg azt a valós $p$ paramétert, amelyre az egyenletnek két különböző valós gyöke ($x_1, x_2$) van, és ezekre teljesül, hogy $x_1^2 + x_2^2 = 10$!',
    steps: [
      {
        text: '**a) Pontosan egy valós megoldás:**\n- **1. eset ($p = 1$):** $-2x + 4 = 0 \\implies x = 2$ (1 megoldás, **$p = 1$ jó!**).\n- **2. eset ($p \\ne 1$):** $D = (-2p)^2 - 4(p - 1)(p + 3) = 4p^2 - 4(p^2 + 2p - 3) = 12 - 8p$. $D = 0 \\iff p = 1{,}5$.\n- Tehát $p \\in \\{1;\\ 1{,}5\\}$.',
      },
      {
        text: '**b) Két különböző pozitív gyök ($p \\ne 1$):** Három feltétel együttesen:\n1. $D = 12 - 8p > 0 \\implies p < 1{,}5$.\n2. $x_1 + x_2 = \\dfrac{2p}{p - 1} > 0 \\implies p < 0$ vagy $p > 1$.\n3. $x_1 x_2 = \\dfrac{p + 3}{p - 1} > 0 \\implies p < -3$ vagy $p > 1$.',
      },
      {
        text: 'A három megoldáshalmaz metszete: **$p \\in (-\\infty;\\ -3) \\cup (1;\\ 1{,}5)$**.',
      },
      {
        text: '**c) $x_1^2 + x_2^2 = 10$ feltétel:** Előfeltétel a két különböző valós gyök létezéséhez: $p \\ne 1$ és $D > 0 \\implies p < 1{,}5$.',
      },
      {
        text: 'Viète-formulákkal: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = \\dfrac{4p^2}{(p - 1)^2} - \\dfrac{2(p + 3)}{p - 1} = 10$.',
      },
      {
        text: 'Szorozzunk $(p - 1)^2 > 0$-val: $4p^2 - 2(p^2 + 2p - 3) = 10(p^2 - 2p + 1) \\implies 2p^2 - 4p + 6 = 10p^2 - 20p + 10 \\implies 8p^2 - 16p + 4 = 0 \\iff 2p^2 - 4p + 1 = 0$.',
      },
      {
        text: 'Megoldóképlettel: $p_{1,2} = \\dfrac{4 \\pm \\sqrt{8}}{4} = 1 \\pm \\dfrac{\\sqrt{2}}{2}$. Ellenőrzés a $p < 1{,}5$ feltételre: $p_1 = 1 + \\dfrac{\\sqrt{2}}{2} \\approx 1{,}71 > 1{,}5$ (**nem jó**, $D < 0$!), $p_2 = 1 - \\dfrac{\\sqrt{2}}{2} \\approx 0{,}29 < 1{,}5$ (**jó**!).',
      },
    ],
    answer: 'a) $p \\in \\{1;\\ 1{,}5\\}$; b) $p \\in (-\\infty;\\ -3) \\cup (1;\\ 1{,}5)$; c) $p = 1 - \\dfrac{\\sqrt{2}}{2}$.',
    scoring: [
      'a) A $p = 1$ lineáris eset külön vizsgálata ($x = 2$, jó): 2 pont.',
      'a) Diszkrimináns helyes kiszámítása ($D = 12 - 8p$) és $D = 0 \\Rightarrow p = 1{,}5$: 3 pont.',
      'b) A három feltétel ($D > 0$, $x_1 + x_2 > 0$, $x_1 x_2 > 0$) felírása: 2 pont.',
      'b) A két törtes egyenlőtlenség megoldása és helyes metszetképzés: 3 pont.',
      'c) Az $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 10$ átírás és $2p^2 - 4p + 1 = 0$ levezetése: 2 pont.',
      'c) Megoldás és a $D > 0$ ($p < 1{,}5$) feltétel ellenőrzése, hibás gyök kizárása: 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Érettségi feladat: Paraméteres egyenlőtlenség és grafikus megoldásszám',
    points: 12,
    problem:
      'a) Határozza meg azokat a valós $m$ értékeket, amelyekre minden valós $x$ esetén teljesül az\n$$\n(m - 2)x^2 - 2(m - 2)x + 3 > 0\n$$\negyenlőtlenség!\nb) Adja meg a $p$ valós paraméter értékétől függően, hány valós megoldása van az $|x^2 - 4x| = p$ egyenletnek!',
    steps: [
      {
        text: '**a) 1. eset ($m = 2$):** A bal oldal $0 \\cdot x^2 - 0 \\cdot x + 3 = 3 > 0$, ami minden valós $x$-re teljesül. Tehát **$m = 2$ megoldás**!',
      },
      {
        text: '**a) 2. eset ($m \\ne 2$):** Másodfokú kifejezés akkor pozitív minden valós $x$-re, ha $a > 0$ és $D < 0$:\n- $a = m - 2 > 0 \\implies m > 2$.\n- $D = 4(m - 2)^2 - 12(m - 2) = 4(m - 2)(m - 5) < 0$. Mivel $m - 2 > 0$, ez pontosan akkor negatív, ha $m < 5$. Tehát $2 < m < 5$.',
      },
      {
        text: 'A két esetet egyesítve: **$m \\in [2;\\ 5)$**.',
      },
      {
        text: '**b) Az $f(x) = |x^2 - 4x|$ grafikonja:** $x^2 - 4x = (x - 2)^2 - 4$, csúcspontja $(2;\\ -4)$, zérushelyei $x = 0$ és $x = 4$. Az abszolút érték feltükrözése után a lokális maximum a $(2;\\ 4)$ pontban van, a függvény mindenhol nemnegatív.',
      },
      {
        text: '**b) Vízszintes $y = p$ egyenes metszéspontjai:**\n- $p < 0$: **0 megoldás**.\n- $p = 0$: **2 megoldás** ($x = 0,\\ x = 4$).\n- $0 < p < 4$: **4 megoldás**.\n- $p = 4$: **3 megoldás** ($x = 2$ és a két külső ág).\n- $p > 4$: **2 megoldás**.',
      },
    ],
    answer: 'a) $m \\in [2;\\ 5)$; b) $p < 0$: 0; $p = 0$ vagy $p > 4$: 2; $0 < p < 4$: 4; $p = 4$: 3 megoldás.',
    scoring: [
      'a) Az $m = 2$ konstans eset külön vizsgálata és elfogadása: 2 pont.',
      'a) A $m > 2$ ($a > 0$) és $D < 0$ feltételek felírása: 2 pont.',
      'a) A $4(m - 2)(m - 5) < 0$ megoldása és a teljes $m \\in [2;\\ 5)$ válasz: 2 pont.',
      'b) Az $f(x) = |x^2 - 4x|$ grafikonjának jellemző pontjai (zérushelyek $0, 4$; lokális maximum $(2;\\ 4)$): 2 pont.',
      'b) Mind az öt paramétertartomány ($p < 0$, $p = 0$, $0 < p < 4$, $p = 4$, $p > 4$) helyes megoldásszáma: 4 pont.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Visszanéznéd a számtani–mértani egyenlőtlenség bizonyítását vagy a paraméteres gyökelőjel-táblázatot? Kattints vissza a **Tananyag** fülre!',
  },
];
