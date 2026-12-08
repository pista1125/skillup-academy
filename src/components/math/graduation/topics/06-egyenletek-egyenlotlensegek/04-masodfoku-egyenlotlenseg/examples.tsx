import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DoubleRootFourCases,
  InequalitySystemIntersection,
  ParabolaDirectionSign,
  ParametricAlwaysPositive,
  RationalSignTable,
  TwoRootsIntervalLine,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.4 Másodfokú egyenlőtlenségek – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const masodfokuEgyenlotlensegExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Alap másodfokú egyenlőtlenség parabolával',
    difficulty: 1,
    basedOn: 'Mi a másodfokú egyenlőtlenség, és hogyan segít a parabola?',
    problem: 'Oldja meg a valós számok halmazán az $x^2 - 5x + 6 < 0$ egyenlőtlenséget!',
    steps: [
      {
        text: '**1. Nullára rendezés:** Az egyenlőtlenség már 0-ra van rendezve, főegyütthatója $a = 1 > 0$ (felfelé nyíló parabola).',
      },
      {
        text: '**2. Gyökök meghatározása:** Oldjuk meg az $x^2 - 5x + 6 = 0$ egyenletet! Szorzattá alakítva $(x - 2)(x - 3) = 0$, így a zérushelyek $x_1 = 2$ és $x_2 = 3$.',
      },
      {
        text: '**3. Parabola leolvasása:** A felfelé nyíló parabola a két gyök között halad az $x$-tengely alatt ($< 0$). Szigorú relációjel miatt a végpontok nem tartoznak bele.',
      },
      {
        text: '**Ellenőrzés ($x = 2{,}5$):** $2{,}5^2 - 5 \\cdot 2{,}5 + 6 = 6{,}25 - 12{,}5 + 6 = -0{,}25 < 0$ (igaz). $x = 0$: $6 < 0$ (hamis).',
      },
    ],
    answer: '$x \\in ]2;\\ 3[$ (vagyis $2 < x < 3$).',
  },
  {
    type: 'example',
    title: 'Negatív főegyüttható: szorzás −1-gyel',
    difficulty: 1,
    basedOn: 'Nullára rendezés és a főegyüttható előjele',
    problem: 'Adja meg a $-x^2 + 4x + 5 \\ge 0$ egyenlőtlenség megoldáshalmazát!',
    figure: <ParabolaDirectionSign />,
    steps: [
      {
        text: '**1. Főegyüttható pozitívvá tétele:** Szorozzuk meg mindkét oldalt $-1$-gyel, és **fordítsuk meg a relációjelet**: $x^2 - 4x - 5 \\le 0$.',
      },
      {
        text: '**2. Gyökök:** $x^2 - 4x - 5 = (x - 5)(x + 1) = 0 \\implies x_1 = -1$ és $x_2 = 5$.',
      },
      {
        text: '**3. Leolvasás:** Felfelé nyíló parabola, $\\le 0$ a két gyök között, a végpontokkal együtt (zárt intervallum).',
      },
      {
        text: '**Ellenőrzés ($x = 0$ az eredetiben):** $-0^2 + 4 \\cdot 0 + 5 = 5 \\ge 0$ (igaz, a $0$ valóban benne van $[-1;\\ 5]$-ben).',
      },
    ],
    answer: '$x \\in [-1;\\ 5]$ (vagyis $-1 \\le x \\le 5$).',
  },
  {
    type: 'example',
    title: 'Két gyökön kívüli tartomány (a ≠ 1)',
    difficulty: 2,
    basedOn: 'Két különböző gyök (D > 0): közöttük vagy kívülük?',
    problem: 'Oldja meg a $2x^2 - 3x - 2 > 0$ egyenlőtlenséget a valós számok halmazán!',
    figure: <TwoRootsIntervalLine x1={-0.5} x2={2} from={-3} to={4} title="A 2x² − 3x − 2 kifejezés gyökei: −0,5 és 2" />,
    steps: [
      {
        text: '**1. Gyökök a megoldóképlettel:** $a = 2, b = -3, c = -2$. Diszkrimináns: $D = (-3)^2 - 4 \\cdot 2 \\cdot (-2) = 9 + 16 = 25$.',
      },
      {
        text: '$x_{1,2} = \\dfrac{3 \\pm \\sqrt{25}}{4} = \\dfrac{3 \\pm 5}{4} \\implies x_1 = -\\dfrac{1}{2}$ és $x_2 = 2$.',
      },
      {
        text: '**2. Parabola nyílásiránya:** $a = 2 > 0$ (felfelé nyílik), és $> 0$-t keresünk, tehát a két gyökön **kívüli** nyílt félegyenesek uniója a megoldás.',
      },
      {
        text: '**Ellenőrzés ($x = 0$):** $-2 > 0$ hamis, tehát a belső szakasz valóban nem megoldás; $x = 3$: $18 - 9 - 2 = 7 > 0$ igaz.',
      },
    ],
    answer: '$x \\in \\left]-\\infty;\\ -\\dfrac{1}{2}\\right[\\ \\cup\\ ]2;\\ +\\infty[$.',
  },
  {
    type: 'example',
    title: 'Egész szám megoldások összeszámlálása',
    difficulty: 2,
    basedOn: 'Intervallumjelölés és a megoldáshalmaz leírása',
    problem: 'Hány egész szám megoldása van az $x^2 + 3x \\le 10$ egyenlőtlenségnek?',
    steps: [
      {
        text: '**1. Nullára rendezés:** $x^2 + 3x - 10 \\le 0$.',
      },
      {
        text: '**2. Szorzattá alakítás:** Olyan két számot keresünk, amelyek szorzata $-10$, összege $3$: $(x + 5)(x - 2) \\le 0$. Gyökök: $x_1 = -5$ és $x_2 = 2$.',
      },
      {
        text: '**3. Intervallum:** $a = 1 > 0$ és $\\le 0$ miatt zárt intervallum a gyökök között: $x \\in [-5;\\ 2]$ (növekvő sorrendben!).',
      },
      {
        text: '**4. Egész számok:** A $[-5;\\ 2]$ zárt intervallumban lévő egészek: $-5, -4, -3, -2, -1, 0, 1, 2$ — ez összesen $2 - (-5) + 1 = 8$ darab egész szám.',
      },
    ],
    answer: 'A megoldáshalmaz $[-5;\\ 2]$, amelyben **8** egész szám van.',
  },
  {
    type: 'example',
    title: 'Kettős gyök esete: szigorú és megengedő reláció',
    difficulty: 2,
    basedOn: 'Kettős gyök (D = 0): amikor a parabola érinti a tengelyt',
    problem: 'Oldja meg a valós számok halmazán: a) $4x^2 - 12x + 9 > 0$;  b) $4x^2 - 12x + 9 \\le 0$!',
    figure: <DoubleRootFourCases />,
    steps: [
      {
        text: '**1. Teljes négyzet felismerése:** $4x^2 - 12x + 9 = (2x - 3)^2$. (Ugyanezt adja a diszkrimináns is: $D = 144 - 144 = 0$, kettős gyök $x_0 = \\dfrac{3}{2}$.)',
      },
      {
        text: '**a) $(2x - 3)^2 > 0$:** Egy négyzet minden valós számra nemnegatív, és csak akkor $0$, ha $2x - 3 = 0$, azaz $x = \\dfrac{3}{2}$. Ezt az egyetlen pontot kell kizárni.',
      },
      {
        text: '**b) $(2x - 3)^2 \\le 0$:** Negatív soha nem lehet, $0$ pedig pontosan $x = \\dfrac{3}{2}$ esetén lesz. Tehát **egyetlen** megoldás van!',
      },
    ],
    answer: 'a) $x \\in \\mathbb{R} \\setminus \\left\\{\\dfrac{3}{2}\\right\\}$;  b) $x = \\dfrac{3}{2}$ (azaz $M = \\left\\{\\dfrac{3}{2}\\right\\}$).',
  },
  {
    type: 'example',
    title: 'Negatív diszkrimináns: minden valós szám vagy üres halmaz',
    difficulty: 2,
    basedOn: 'Nincs valós gyök (D < 0): minden valós szám vagy üres halmaz',
    problem: 'Oldja meg a valós számok halmazán: a) $x^2 - 4x + 7 > 0$;  b) $-2x^2 + 4x - 5 \\ge 0$!',
    steps: [
      {
        text: '**a) $x^2 - 4x + 7 > 0$:** Diszkrimináns $D = (-4)^2 - 4 \\cdot 1 \\cdot 7 = 16 - 28 = -12 < 0$. Mivel $a = 1 > 0$, a parabola végig az $x$-tengely **fölött** halad (teljes négyzetként: $(x - 2)^2 + 3 \\ge 3 > 0$). Minden valós szám megoldás.',
      },
      {
        text: '**b) $-2x^2 + 4x - 5 \\ge 0$:** Szorozzuk meg $-1$-gyel: $2x^2 - 4x + 5 \\le 0$. Diszkrimináns: $D = 16 - 40 = -24 < 0$. Mivel $a = 2 > 0$, a bal oldal mindig szigorúan pozitív, soha nem lehet $\\le 0$.',
      },
    ],
    answer: 'a) $x \\in \\mathbb{R}$;  b) $M = \\emptyset$ (nincs valós megoldás).',
  },
  {
    type: 'example',
    title: 'Hiányos egyenlőtlenség: négyzetgyökös függvény értelmezési tartománya',
    difficulty: 2,
    basedOn: 'Hiányos másodfokú egyenlőtlenségek és gyakorlati feladatok',
    problem: 'Határozza meg az $f(x) = \\sqrt{x^2 - 4x}$ függvény értelmezési tartományát a valós számok halmazán!',
    steps: [
      {
        text: '**1. Értelmezési feltétel:** A négyzetgyök alatti kifejezés nemnegatív kell legyen: $x^2 - 4x \\ge 0$.',
      },
      {
        text: '**2. Kiemelés (ne ossz $x$-szel!):** $x(x - 4) \\ge 0$. A gyökök $x_1 = 0$ és $x_2 = 4$.',
      },
      {
        text: '**3. Parabola:** $a = 1 > 0$ (felfelé nyílik), $\\ge 0$ a két gyökön kívül, a végpontokkal együtt.',
      },
      {
        text: '**Ellenőrzés:** $x = 2 \\Rightarrow \\sqrt{-4}$ nem értelmezett; $x = -1 \\Rightarrow \\sqrt{5}$ és $x = 4 \\Rightarrow \\sqrt{0} = 0$ értelmezett.',
      },
    ],
    answer: '$D_f = ]-\\infty;\\ 0]\\ \\cup\\ [4;\\ +\\infty[$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Törtes egyenlőtlenség: nullára rendezés és előjeltáblázat',
    difficulty: 2,
    basedOn: 'Törtes (hányados alakú) egyenlőtlenségek',
    problem: 'Oldja meg a valós számok halmazán a $\\dfrac{2x + 1}{x - 3} \\le 1$ egyenlőtlenséget!',
    figure: <RationalSignTable />,
    steps: [
      {
        text: '**1. Kikötés:** A nevező nem lehet nulla: $x - 3 \\ne 0 \\implies x \\ne 3$. (**Tilos** beszorozni $(x - 3)$-mal!)',
      },
      {
        text: '**2. Nullára rendezés és közös nevező:**\n$$\n\\frac{2x + 1}{x - 3} - 1 \\le 0 \\iff \\frac{2x + 1 - (x - 3)}{x - 3} \\le 0 \\iff \\frac{x + 4}{x - 3} \\le 0.\n$$',
      },
      {
        text: '**3. Előjelvizsgálat:** A számláló zérushelye $x = -4$ (beletartozik, mert $\\le 0$), a nevezőé $x = 3$ (**kizárt**, üres karika!).\n- $x < -4$: $(-)/(-) = +$\n- $-4 < x < 3$: $(+)/(-) = -$ (próba $x = 0$: $\\frac{4}{-3} < 0$ igaz!)\n- $x > 3$: $(+)/(+) = +$',
      },
    ],
    answer: '$x \\in [-4;\\ 3[$ (a $-4$ zárt, a $3$ nyílt végpont!).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Magasabb fokú szorzatalakú egyenlőtlenség páros kitevővel',
    difficulty: 3,
    basedOn: 'Magasabb fokú, szorzatalakú egyenlőtlenségek',
    problem: 'Oldja meg a valós számok halmazán az $(x + 2)(x - 1)^2(x - 4) \\le 0$ egyenlőtlenséget!',
    steps: [
      {
        text: '**1. Zérushelyek és multiplicitások:** $x = -2$ (egyszeres, páratlan), $x = 1$ (**kétszeres, páros**), $x = 4$ (egyszeres, páratlan). A főegyüttható pozitív ($+1$).',
      },
      {
        text: '**2. Előjelvizsgálat jobbról balra:**\n- $x > 4$: $+$ (pl. $x = 5$: $7 \\cdot 16 \\cdot 1 > 0$)\n- $1 < x < 4$: $-$ (előjelváltás $4$-nél; pl. $x = 2$: $4 \\cdot 1 \\cdot (-2) = -8 < 0$)\n- $-2 < x < 1$: $-$ (**nincs előjelváltás** $1$-nél, mert $(x - 1)^2$ páros kitevőjű; pl. $x = 0$: $2 \\cdot 1 \\cdot (-4) = -8 < 0$)\n- $x < -2$: $+$ (előjelváltás $-2$-nél; pl. $x = -3$: $(-1) \\cdot 16 \\cdot (-7) > 0$)',
      },
      {
        text: '**3. Végpontok:** Mivel $\\le 0$ szerepel, a $-2$, az $1$ és a $4$ mind beletartozik, így a két szomszédos intervallum és az $x = 1$ egybefüggő zárt intervallumot alkot.',
      },
    ],
    answer: '$x \\in [-2;\\ 4]$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Másodfokú egyenlőtlenségrendszer metszettel',
    difficulty: 3,
    basedOn: 'Egyenlőtlenségrendszerek megoldása',
    problem: 'Oldja meg a valós számok halmazán a következő egyenlőtlenségrendszert:\n$$\n\\begin{cases} x^2 - 2x - 8 \\le 0 \\\\ x^2 - 4x + 3 > 0 \\end{cases}\n$$',
    figure: <InequalitySystemIntersection />,
    steps: [
      {
        text: '**1. Első egyenlőtlenség:** $x^2 - 2x - 8 = (x - 4)(x + 2) \\le 0$. Felfelé nyíló parabola, gyökök $-2$ és $4$, tehát $M_1 = [-2;\\ 4]$.',
      },
      {
        text: '**2. Második egyenlőtlenség:** $x^2 - 4x + 3 = (x - 1)(x - 3) > 0$. Felfelé nyíló parabola, gyökök $1$ és $3$, gyökökön kívül: $M_2 = ]-\\infty;\\ 1[\\ \\cup\\ ]3;\\ +\\infty[$.',
      },
      {
        text: '**3. Metszetképzés ($M_1 \\cap M_2$):** A két halmaz közös része a $-2$-től $1$-ig tartó és a $3$-tól $4$-ig tartó szakasz. A $-2$ és a $4$ mindkettőben benne van (zárt), az $1$ és a $3$ nincs benne $M_2$-ben (nyílt).',
      },
      {
        text: '**Ellenőrzés ($x = 0$):** $-8 \\le 0$ és $3 > 0$ (mindkettő igaz!). $x = 2$: $-8 \\le 0$, de $-1 > 0$ hamis.',
      },
    ],
    answer: '$x \\in [-2;\\ 1[\\ \\cup\\ ]3;\\ 4]$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres feladat: minden valós x-re pozitív (a = 0 esettel!)',
    difficulty: 3,
    basedOn: 'Paraméteres másodfokú egyenlőtlenségek',
    problem: 'Mely $p$ valós paraméterek esetén teljesül **minden valós $x$-re**, hogy $(p - 1)x^2 + 2(p - 1)x + 3 > 0$?',
    figure: <ParametricAlwaysPositive />,
    steps: [
      {
        text: '**1. Az $a = 0$ elfajuló eset ($p = 1$):** Helyettesítsük be $p = 1$-et az egyenlőtlenségbe! $0 \\cdot x^2 + 0 \\cdot x + 3 > 0 \\implies 3 > 0$, ami **minden valós $x$-re igaz**! Tehát $p = 1$ megoldás.',
      },
      {
        text: '**2. A másodfokú eset ($p \\ne 1$):** Ahhoz, hogy a parabola végig az $x$-tengely fölött legyen, két feltétel kell egyszerre:\n- Felfelé nyílik: $a = p - 1 > 0 \\implies p > 1$.\n- Nincs valós gyöke: $D < 0$.',
      },
      {
        text: '**3. A diszkrimináns kiszámítása:**\n$$\nD = \\big(2(p - 1)\\big)^2 - 4(p - 1) \\cdot 3 = 4(p - 1)^2 - 12(p - 1) = 4(p - 1)(p - 4) < 0.\n$$\nEz egy felfelé nyíló parabola $p$-ben (gyökök: $1$ és $4$), tehát $1 < p < 4$. Ez automatikusan teljesíti a $p > 1$ feltételt is.',
      },
      {
        text: '**4. Egyesítés az 1. esettel:** $p = 1$ vagy $1 < p < 4$, azaz $p \\in [1;\\ 4[$. (Próba $p = 4$: $3x^2 + 6x + 3 = 3(x + 1)^2$, ami $x = -1$-nél $0$, nem $> 0$, tehát $4$ valóban nem jó!)',
      },
    ],
    answer: '$p \\in [1;\\ 4[$ (vagyis $1 \\le p < 4$).',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Gyökvonás egyenlőtlenségben: x² < 9 ⇒ x < 3',
    wrong: '$x^2 < 9 \\implies x < 3$ (vagy $x < \\pm 3$).',
    why: 'A negatív számok (pl. $x = -10$) is teljesítik az $x < 3$ feltételt, pedig $(-10)^2 = 100 < 9$ **hamis**! Az $x < \\pm 3$ jelölés pedig matematikailag értelmetlen.',
    right: 'Rendezz 0-ra és bonts szorzattá: $x^2 - 9 < 0 \\iff (x - 3)(x + 3) < 0 \\implies -3 < x < 3$, vagyis $x \\in ]-3;\\ 3[$.',
  },
  {
    type: 'mistake',
    title: 'Negatív főegyütthatónál a nyílásirány vagy relációjel eltévesztése',
    wrong: '$-x^2 + 2x + 3 > 0$: gyökök $-1$ és $3$, mivel $> 0$, ezért $x < -1$ vagy $x > 3$.',
    why: 'Itt $a = -1 < 0$, tehát a parabola **lefelé** nyílik! A „$> 0 \\Rightarrow$ gyökökön kívül” ökölszabály **csak $a > 0$ esetén** érvényes. Próba $x = 0$: $3 > 0$ igaz, mégis kimaradt!',
    right: 'Szorozz $-1$-gyel és fordítsd meg a jelet: $x^2 - 2x - 3 < 0 \\implies x \\in ]-1;\\ 3[$.',
  },
  {
    type: 'mistake',
    title: 'Kettős gyöknél (D = 0) az érintési pont elnézése',
    wrong: '$(x - 5)^2 \\le 0 \\implies$ nincs megoldás; illetve $(x - 5)^2 > 0 \\implies x \\in \\mathbb{R}$.',
    why: 'Mindkettő pont az $x = 5$ érintési pontnál hibázik! $x = 5$-re $(5 - 5)^2 = 0$, ezért $0 \\le 0$ **igaz** (van egyetlen megoldás), $0 > 0$ viszont **hamis** (az $5$-öt ki kell zárni).',
    right: '$(x - 5)^2 \\le 0 \\implies M = \\{5\\}$; illetve $(x - 5)^2 > 0 \\implies x \\in \\mathbb{R} \\setminus \\{5\\}$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Törtes egyenlőtlenségnél beszorzás a nevezővel',
    wrong: '$\\dfrac{x + 2}{x - 1} > 2 \\implies x + 2 > 2(x - 1) \\implies x < 4$.',
    why: 'Ha $x < 1$, akkor $x - 1$ **negatív**, ezért a szorzás megfordítaná a relációjelet! Például $x = 0 < 4$, mégis $\\frac{2}{-1} = -2 > 2$ hamis.',
    right: 'Rendezz 0-ra és hozz közös nevezőre: $\\dfrac{x + 2 - 2(x - 1)}{x - 1} > 0 \\iff \\dfrac{4 - x}{x - 1} > 0 \\implies x \\in ]1;\\ 4[$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'A nevező gyökének belevétele ≥ vagy ≤ esetén',
    wrong: '$\\dfrac{x - 3}{x + 1} \\ge 0 \\implies x \\in ]-\\infty;\\ -1]\\ \\cup\\ [3;\\ +\\infty[$.',
    why: 'A $-1$ a **nevező** gyöke: behelyettesítve $\\frac{-4}{0}$ adódna, ami nem létezik! A $\\ge$ jel csak a számláló zérushelyét engedi meg.',
    right: 'A nevező gyöke mindig nyílt végpont (üres karika): $x \\in ]-\\infty;\\ -1[\\ \\cup\\ [3;\\ +\\infty[$.',
  },

  // ── 4 érettségi mintafeladat (2 KOZEP + 2 EMELT) ────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. részes feladat: egész megoldások száma',
    points: 4,
    problem: 'Oldja meg a valós számok halmazán a $3x^2 - 11x - 4 \\le 0$ egyenlőtlenséget, majd adja meg, hány egész szám eleme a megoldáshalmaznak!',
    steps: [
      {
        text: 'Keressük meg a $3x^2 - 11x - 4 = 0$ egyenlet gyökeit! $D = (-11)^2 - 4 \\cdot 3 \\cdot (-4) = 121 + 48 = 169$, $\\sqrt{D} = 13$.',
      },
      {
        text: '$x_{1,2} = \\dfrac{11 \\pm 13}{6} \\implies x_1 = -\\dfrac{2}{6} = -\\dfrac{1}{3}$ és $x_2 = \\dfrac{24}{6} = 4$.',
      },
      {
        text: 'Mivel $a = 3 > 0$ (felfelé nyíló parabola) és $\\le 0$ a reláció, a megoldás a két gyök közötti zárt intervallum: $x \\in \\left[-\\dfrac{1}{3};\\ 4\\right]$.',
      },
      {
        text: 'Az intervallumba eső egész számok: $0, 1, 2, 3, 4$, ez összesen $5$ darab egész szám.',
      },
    ],
    answer: 'Megoldáshalmaz: $x \\in \\left[-\\dfrac{1}{3};\\ 4\\right]$; a megoldások között **5** egész szám van.',
    scoring: [
      'A diszkrimináns és a két gyök ($-\\frac{1}{3}$ és $4$) helyes kiszámítása: **2 pont**.',
      'A megoldáshalmaz helyes megadása intervallummal (zárt végpontokkal): **1 pont**.',
      'Az egész megoldások számának ($5$) helyes megadása: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. részes feladat: felfelé dobott kő magassága',
    points: 12,
    problem: `Egy $25\\text{ m}$ magas torony tetejéről függőlegesen felfelé dobunk egy követ. A kő talajtól mért magasságát (méterben) az eldobástól eltelt $t$ idő (másodperc, $t \\ge 0$) függvényében a $h(t) = -5t^2 + 20t + 25$ képlet adja meg mindaddig, amíg a kő a talajra nem esik.
a) Mennyi ideig van a kő legalább $40\\text{ m}$ magasan a talaj felett?
b) Az eldobás után hány másodperccel csapódik a kő a talajba?
c) Mely időintervallumban van a kő $25\\text{ m}$-nél alacsonyabban, amíg el nem éri a talajt?`,
    steps: [
      {
        text: '**a) Legalább $40\\text{ m}$ magasan:** $-5t^2 + 20t + 25 \\ge 40 \\iff -5t^2 + 20t - 15 \\ge 0$. Osszuk el $-5$-tel (a relációjel megfordul!): $t^2 - 4t + 3 \\le 0$.',
      },
      {
        text: 'Szorzattá alakítva $(t - 1)(t - 3) \\le 0 \\implies t \\in [1;\\ 3]$. A kő $t = 1\\text{ s}$-tól $t = 3\\text{ s}$-ig, vagyis $3 - 1 = 2$ másodpercig van legalább $40\\text{ m}$ magasan.',
      },
      {
        text: '**b) Talajba csapódás ($h(t) = 0$):** $-5t^2 + 20t + 25 = 0 \\iff t^2 - 4t - 5 = 0 \\iff (t - 5)(t + 1) = 0$. Mivel $t \\ge 0$, az egyetlen fizikailag értelmes gyök $t = 5\\text{ s}$.',
      },
      {
        text: '**c) $25\\text{ m}$-nél alacsonyabban ($0 \\le t \\le 5$):** $-5t^2 + 20t + 25 < 25 \\iff -5t^2 + 20t < 0 \\iff t^2 - 4t > 0 \\iff t(t - 4) > 0$.',
      },
      {
        text: 'Az algebrai megoldás $t < 0$ vagy $t > 4$. Mivel a kő a $0 \\le t \\le 5$ időintervallumban mozog, a kettő metszete: $t \\in ]4;\\ 5]$ (a $4\\text{ s}$-nál pontosan $25\\text{ m}$ magasan van, $5\\text{ s}$-nál ér földet).',
      },
    ],
    answer: 'a) $2$ másodpercig ($t \\in [1;\\ 3]$); b) $5$ másodperc múlva; c) $t \\in ]4;\\ 5]$ másodperc között.',
    scoring: [
      'a) Az egyenlőtlenség felírása és 0-ra rendezése ($t^2 - 4t + 3 \\le 0$): **2 pont**.',
      'a) A $[1;\\ 3]$ intervallum és a $2$ másodperc időtartam megadása: **2 pont**.',
      'b) A $h(t) = 0$ egyenlet felírása, megoldása ($t_1 = 5, t_2 = -1$) és a negatív gyök kizárása: **4 pont**.',
      'c) A $-5t^2 + 20t < 0$ egyenlőtlenség megoldása ($t < 0$ vagy $t > 4$): **2 pont**.',
      'c) A $0 \\le t \\le 5$ időtartamra való korlátozás ($]4;\\ 5]$): **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű feladat: törtes egyenlőtlenség és egyenlőtlenségrendszer',
    points: 14,
    problem: `Oldja meg a valós számok halmazán az alábbi egyenlőtlenségeket!
a) $\\dfrac{x^2 - x - 6}{x - 1} \\ge 0$
b) $x^2 - 6x + 5 < 0$
c) Adja meg azon valós $x$ számok halmazát, amelyekre az a) és a b) egyenlőtlenség **egyszerre** teljesül!`,
    steps: [
      {
        text: '**a) Kikötés és szorzattá alakítás:** Nevező $\\ne 0 \\implies x \\ne 1$. A számláló: $x^2 - x - 6 = (x - 3)(x + 2)$. Így $\\dfrac{(x - 3)(x + 2)}{x - 1} \\ge 0$.',
      },
      {
        text: '**a) Előjelvizsgálat** a $-2, 1, 3$ kritikus pontok mentén:\n- $x < -2$: $(-)(-)/(-) = -$ (pl. $x = -3$: $-1{,}5$)\n- $-2 < x < 1$: $(-)(+)/(-) = +$ (pl. $x = 0$: $+6$)\n- $1 < x < 3$: $(-)(+)/(+) = -$ (pl. $x = 2$: $-4$)\n- $x > 3$: $(+)(+)/(+) = +$ (pl. $x = 4$: $+2$)\nA számláló gyökei ($-2$ és $3$) beletartoznak, a nevező gyöke ($1$) kizárt: $M_1 = [-2;\\ 1[\\ \\cup\\ [3;\\ +\\infty[$.',
      },
      {
        text: '**b) Másodfokú egyenlőtlenség:** $x^2 - 6x + 5 = (x - 1)(x - 5) < 0$. Felfelé nyíló parabola, gyökök $1$ és $5$, tehát $M_2 = ]1;\\ 5[$.',
      },
      {
        text: '**c) Metszet ($M_1 \\cap M_2$):** A $[-2;\\ 1[$ résznek nincs közös eleme $]1;\\ 5[$-tel (még az $1$ sem közös). A $[3;\\ +\\infty[$ és $]1;\\ 5[$ metszete pedig $[3;\\ 5[$.',
      },
    ],
    answer: 'a) $M_1 = [-2;\\ 1[\\ \\cup\\ [3;\\ +\\infty[$; b) $M_2 = ]1;\\ 5[$; c) $M = [3;\\ 5[$.',
    scoring: [
      'a) Kikötés ($x \\ne 1$) és a számláló szorzattá alakítása: **2 pont**.',
      'a) Helyes előjelvizsgálat mind a 4 intervallumon: **4 pont**.',
      'a) A végpontok helyes kezelése ($-2, 3$ zárt, $1$ nyílt): **2 pont**.',
      'b) Gyökök ($1$ és $5$) és a $]1;\\ 5[$ intervallum megadása: **3 pont**.',
      'c) A metszet helyes megadása ($[3;\\ 5[$), végpontok pontos jelölésével: **3 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű feladat: paraméteres másodfokú kifejezés vizsgálata',
    points: 16,
    problem: `Legyen $g_m(x) = mx^2 - 2(m + 1)x + m + 5$, ahol $m \\in \\mathbb{R}$ paraméter.
a) Oldja meg $m = 1$ esetén a $g_1(x) \\le 11$ egyenlőtlenséget!
b) Mely $m$ valós számokra teljesül **minden valós $x$-re**, hogy $g_m(x) > 0$?
c) Mely $m$ valós számokra van a $g_m(x) = 0$ egyenletnek két különböző, **pozitív** valós gyöke?`,
    steps: [
      {
        text: '**a) $m = 1$ behelyettesítése:** $g_1(x) = x^2 - 4x + 6 \\le 11 \\iff x^2 - 4x - 5 \\le 0 \\iff (x - 5)(x + 1) \\le 0$. Felfelé nyíló parabola, tehát $x \\in [-1;\\ 5]$.',
      },
      {
        text: '**b) $m = 0$ eset ellenőrzése:** $g_0(x) = -2x + 5$. Ez nem pozitív minden $x$-re (pl. $x = 3$-ra $-1 < 0$), tehát $m = 0$ nem megoldás.',
      },
      {
        text: '**b) $m \\ne 0$ eset:** Szükséges és elégséges, hogy $m > 0$ ÉS $D < 0$:\n$$\nD = 4(m + 1)^2 - 4m(m + 5) = 4(m^2 + 2m + 1 - m^2 - 5m) = 4(1 - 3m) < 0 \\iff m > \\frac{1}{3}.\n$$\nMivel $m > \\frac{1}{3}$ esetén $m > 0$ is teljesül, a válasz $m \\in \\left]\\dfrac{1}{3};\\ +\\infty\\right[$.',
      },
      {
        text: '**c) Két különböző pozitív gyök ($m \\ne 0$):** Három feltételnek kell egyszerre teljesülnie:\n1. $D > 0 \\iff 4(1 - 3m) > 0 \\iff m < \\dfrac{1}{3}$.\n2. $x_1 + x_2 = \\dfrac{2(m + 1)}{m} > 0 \\iff m \\in ]-\\infty;\\ -1[\\ \\cup\\ ]0;\\ +\\infty[$.\n3. $x_1 x_2 = \\dfrac{m + 5}{m} > 0 \\iff m \\in ]-\\infty;\\ -5[\\ \\cup\\ ]0;\\ +\\infty[$.',
      },
      {
        text: '**c) A három feltétel metszete:** Negatív tartományban $m < -5$ (hiszen $-5 < -1 < \\frac{1}{3}$), pozitív tartományban $0 < m < \\dfrac{1}{3}$. Így $m \\in ]-\\infty;\\ -5[\\ \\cup\\ \\left]0;\\ \\dfrac{1}{3}\\right[$.',
      },
    ],
    answer: 'a) $x \\in [-1;\\ 5]$; b) $m \\in \\left]\\dfrac{1}{3};\\ +\\infty\\right[$; c) $m \\in ]-\\infty;\\ -5[\\ \\cup\\ \\left]0;\\ \\dfrac{1}{3}\\right[$.',
    scoring: [
      'a) $g_1(x)$ felírása, 0-ra rendezése és a $[-1;\\ 5]$ megoldás megadása: **4 pont**.',
      'b) Az $m = 0$ elfajuló eset külön vizsgálata és kizárása: **2 pont**.',
      'b) Az $m > 0$ és $D < 0$ feltételek felírása, diszkrimináns egyszerűsítése ($4(1 - 3m)$) és $m > \\frac{1}{3}$ megadása: **4 pont**.',
      'c) A három feltétel ($D > 0$, $x_1 + x_2 > 0$, $x_1 x_2 > 0$) helyes felírása Viète-formulákkal: **2 pont**.',
      'c) A két törtes egyenlőtlenség megoldása előjelvizsgálattal: **2 pont**.',
      'c) A három feltétel metszetének helyes megadása: **2 pont**.',
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés (például a $D = 0$ különleges esetei vagy a törtes előjeltáblázat) nem volt tiszta, nézd át újra a **Tananyag** fülön!',
  },
];
