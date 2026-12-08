import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CommonBaseConversion,
  DifferentBasesLogFlow,
  ExpGrowthDecayGraph,
  ExpInequalityDirection,
  ExpMonotonicityPositivity,
  FactoringMethodDiagram,
  LogarithmSolutionFlow,
  SubstitutionMethodFlow,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.6 Exponenciális egyenletek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const exponencialisEgyenletekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten az exponenciális egyenletek szinte **minden érettségi feladatsorban** szerepelnek: az I. részben 2–4 pontos egyenletként, a II. részben pedig **szöveges folyamatok** (kamatos kamat, népességnövekedés, baktériumszaporodás, radioaktív bomlás, értékcsökkenés) kulcslépéseként 8–12 pontért. A három középszintű alapmódszer: **közös alapra hozás**, **kiemelés** és a **logaritmussal (számológéppel) való megoldás** az $a^x = b$ alakra.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $4^{x-1} = 8^x$ egyenletet!',
      'Határozza meg a $2^{x+2} + 2^x = 20$ egyenlet valós megoldását!',
      'Oldja meg a $3^x = 15$ egyenletet, az eredményt két tizedesjegyre kerekítve!',
      'Egy 500 000 Ft-os betét évi $6\\%$ kamatos kamattal hány év alatt nő legalább $800\\,000$ Ft-ra?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű módszerek csak a kiindulópontot jelentik: a feladatsorok rendszeresen kérnek **új ismeretlen bevezetésével ($u = a^x > 0$) másodfokúra visszavezethető exponenciális egyenleteket**, **két különböző alapú egyenletek logaritmálását**, **exponenciális egyenlőtlenségeket** (különös figyelemmel a $0 < a < 1$ alapnál bekövetkező relációjel-fordulásra!), valamint **paraméteres exponenciális egyenletek** megoldásszámának vizsgálatát. Ezek 4–8 pontos részfeladatként vagy 14–16 pontos feladat gerinceként is előfordulnak.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $9^x - 4 \\cdot 3^x + 3 = 0$ egyenletet!',
      'Határozza meg a $2^{x+1} = 3^{2x-1}$ egyenlet pontos és közelítő megoldását!',
      'Oldja meg a $\\left(\\dfrac{1}{2}\\right)^{x^2 - 3x} \\ge \\dfrac{1}{4}$ exponenciális egyenlőtlenséget!',
      'Mely valós $p$ paraméterek esetén van a $4^x - 2^{x+1} + p = 0$ egyenletnek pontosan két különböző valós megoldása?',
    ],
  },
  {
    type: 'text',
    body: `Az első- és másodfokú egyenletekben az ismeretlen mindig a hatvány **alapjában** szerepelt (pl. $x^2 = 9$). Az **exponenciális egyenletekben** viszont az ismeretlen a **kitevőben** bújik meg (pl. $2^x = 9$). Emiatt nem elég a négy alapművelet vagy a gyökvonás: a megoldáshoz a **hatványazonosságokra**, az exponenciális függvény **szigorú monotonitására** és a **logaritmusra** lesz szükségünk.`,
  },

  // ── 1. Mi az exponenciális egyenlet? Alaptulajdonságok ──────
  { type: 'section', title: 'Mi az exponenciális egyenlet? Alaptulajdonságok' },
  {
    type: 'definition',
    term: 'Exponenciális egyenlet',
    body: `**Exponenciális egyenletnek** nevezzük az olyan egyenletet, amelyben az ismeretlen ($x$) legalább egy pozitív, $1$-től különböző alapú hatvány **kitevőjében** szerepel. A legegyszerűbb (alap) alak:
$$
a^x = b \\qquad (a > 0,\\ a \\ne 1).
$$`,
  },
  {
    type: 'text',
    body: `Az exponenciális egyenletek megoldása az $f(x) = a^x$ ($a > 0, a \\ne 1$) exponenciális függvény két alapvető tulajdonságán nyugszik:
- **Pozitivitás:** minden valós $x$ esetén $a^x > 0$. Az exponenciális kifejezés **soha nem lehet nulla és soha nem lehet negatív**!
- **Szigorú monotonitás:** ha $a > 1$, a függvény szigorúan növekvő; ha $0 < a < 1$, akkor szigorúan csökkenő. Ezért a függvény **kölcsönösen egyértelmű** (injektív): egyetlen pozitív $y = b$ értéket is pontosan egyetlen $x$ helyen vesz fel.`,
  },
  {
    type: 'figure',
    figure: <ExpMonotonicityPositivity />,
    caption: 'Az $f(x) = a^x$ grafikonja mindig az $x$-tengely fölött halad ($a^x > 0$), és minden $b > 0$ vízszintes egyenest pontosan egy pontban metsz.',
  },
  {
    type: 'rule',
    title: 'A kitevők egyenlőségének elve',
    body: `Ha $a > 0$ és $a \\ne 1$, akkor az exponenciális függvény szigorú monotonitása miatt:
$$
a^u = a^v \\iff u = v.
$$
Vagyis ha mindkét oldalon **ugyanaz az alap** áll (egy-egy hatványként, szorzó és összeadás nélkül), akkor az alapok „elhagyhatók”, és egyszerűen egyenlővé tesszük a két kitevőt. Az alap $a > 0, a \\ne 1$ feltétele elengedhetetlen (hiszen például $1^3 = 1^7$, mégsem $3 = 7$).`,
  },
  {
    type: 'rule',
    title: 'Mikor nincs megoldása az aˣ = b egyenletnek?',
    body: `Mivel $a^x > 0$ minden valós $x$-re, az $a^x = b$ egyenletnek:
- ha **$b > 0$**, akkor **pontosan egy** valós megoldása van;
- ha **$b \\le 0$** (azaz $b = 0$ vagy $b < 0$), akkor **nincs valós megoldása** ($M = \\emptyset$).

Például a $2^x = -8$, a $5^{2x-1} = 0$ vagy a $3^x + 4 = 0$ egyenleteknek azonnal látszik, hogy nincs valós gyökük.`,
  },
  {
    type: 'tip',
    title: 'Ne téveszd össze a −aˣ és a (−a)ˣ alakot!',
    body: `A $-2^x = -8$ egyenletnek **van** megoldása! Itt a mínuszjel a hatvány **előtt** áll, vagyis $-(2^x) = -8 \\iff 2^x = 8 \\implies x = 3$. Ezzel szemben a $2^x = -8$ egyenletnek valóban nincs megoldása, mert a bal oldal mindig pozitív.`,
  },

  // ── 2. Közös alapra hozás: a leggyakoribb módszer ───────────
  { type: 'section', title: 'Közös alapra hozás: a leggyakoribb módszer' },
  {
    type: 'text',
    body: `Az érettségi exponenciális egyenleteinek jelentős részében a szereplő számok **ugyanannak a kis prímszámnak** (legtöbbször $2, 3, 5, 6, 7$ vagy $10$) a hatványai. Ilyenkor a célunk az, hogy minden hatványt erre a közös alapra írjunk át, és a két oldalt $a^u = a^v$ alakra hozzuk.`,
  },
  {
    type: 'figure',
    figure: <CommonBaseConversion />,
    caption: 'A leggyakoribb átírások 2-es alapra: a hatványozás és a gyökvonás szabályaival minden tag $2^k$ alakú lesz.',
  },
  {
    type: 'rule',
    title: 'Hatványazonosságok a közös alapra hozáshoz',
    body: `Az alapok átírásához ezt az öt azonosságot kell álmodból felkeltve is tudni ($a > 0$):
- **Hatvány hatványozása:** $(a^m)^n = a^{m \\cdot n}$ — vigyázz a zárójelre: $(2^3)^{x-1} = 2^{3(x-1)} = 2^{3x-3}$!
- **Azonos alapú hatványok szorzása és osztása:** $a^m \\cdot a^n = a^{m+n}$ és $\\dfrac{a^m}{a^n} = a^{m-n}$.
- **Nulladik hatvány:** $a^0 = 1$ (ezzel az $1$-et **bármely** pozitív alap nulladik hatványává írhatod!).
- **Negatív kitevő (reciprok):** $a^{-n} = \\dfrac{1}{a^n}$ és $\\left(\\dfrac{1}{a}\\right)^x = a^{-x}$.
- **Törtkitevő (gyök):** $\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$, speciálisan $\\sqrt{a} = a^{\\frac{1}{2}}$.`,
  },
  {
    type: 'tip',
    title: 'Ismerd fel ránézésre a kis hatványokat!',
    body: `Rengeteg időt spórolsz, ha kapásból látod a gyakori hatványokat:
- **2 hatványai:** $2, 4, 8, 16, 32, 64, 128, 256, 512, 1024$ ($2^1$-től $2^{10}$-ig).
- **3 hatványai:** $3, 9, 27, 81, 243, 729$ ($3^1$-től $3^6$-ig).
- **5 hatványai:** $5, 25, 125, 625$ ($5^1$-től $5^4$-ig).
- **Törtek:** $0{,}5 = 2^{-1}$, $0{,}25 = 2^{-2}$, $0{,}125 = 2^{-3}$, $0{,}2 = 5^{-1}$, $0{,}04 = 5^{-2}$.`,
  },

  // ── 3. Hatványazonosságok és a kiemeléses módszer ───────────
  { type: 'section', title: 'Hatványazonosságok és a kiemeléses módszer' },
  {
    type: 'text',
    body: `Mi történik, ha az egyenletben azonos alapú hatványok **összege vagy különbsége** szerepel — például $2^{x+2} + 2^x = 20$ vagy $3^{x+1} - 3^{x-1} = 24$? Ilyenkor **nem lehet** közvetlenül elhagyni az alapot, mert $a^u + a^v$ nem egyetlen hatvány! A megoldás kulcsa a **kitevők szétbontása** és a közös exponenciális tényező **kiemelése**.`,
  },
  {
    type: 'figure',
    figure: <FactoringMethodDiagram />,
    caption: 'A kiemeléses módszer: a $2^{x+2}$ tagot $2^x \\cdot 2^2$-re bontjuk, kiemeljük a $2^x$-et, majd elosztunk a zárójel értékével.',
  },
  {
    type: 'rule',
    title: 'A kiemeléses módszer 4 lépése',
    body: `1. **Bontsd szét** az eltolt kitevőjű hatványokat szorzattá: $a^{x+k} = a^x \\cdot a^k$, illetve $a^{x-k} = a^x \\cdot a^{-k} = \\dfrac{a^x}{a^k}$.
2. **Emeld ki** a közös $a^x$ tényezőt (vagy a legkisebb kitevőjű $a^{x-k}$ tagot, ha így elkerülöd a törteket!).
3. **Számold ki a zárójelbeli állandót**, és oszd el vele az egyenlet mindkét oldalát.
4. A kapott $a^x = c$ alapegyenletet oldd meg közös alapra hozással vagy logaritmussal!`,
  },
  {
    type: 'tip',
    title: 'Emeld ki a legkisebb kitevőjű tagot!',
    body: `A $3^{x+1} - 3^{x-1} = 24$ egyenletben ha $3^x$-et emelsz ki, törtet kapsz: $3^x\\left(3 - \\frac{1}{3}\\right) = 24$. Ha viszont a **legkisebb kitevőjű** $3^{x-1}$-et emeled ki, csak egészekkel számolsz: $3^{x-1}(3^2 - 1) = 24 \\iff 3^{x-1} \\cdot 8 = 24 \\iff 3^{x-1} = 3^1 \\implies x = 2$. Sokkal gyorsabb és kevesebb a számolási hiba!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $8^{x-1} = 4^x$ egyenlet valós megoldása?',
        options: ['$x = 1$', '$x = 2$', '$x = 3$', '$x = -3$'],
        correct: 2,
        feedback: 'Közös alap a $2$: $(2^3)^{x-1} = (2^2)^x \\iff 2^{3x-3} = 2^{2x} \\implies 3x - 3 = 2x \\implies x = 3$. Ellenőrzés: $8^2 = 64$ és $4^3 = 64$.',
      },
      {
        question: 'Hány valós megoldása van a $5^{2x+1} + 3 = 0$ egyenletnek?',
        options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
        correct: 0,
        feedback: 'Rendezve $5^{2x+1} = -3$. Mivel $5^u > 0$ minden valós $u$-ra, az egyenletnek nincs valós megoldása ($0$ db).',
      },
      {
        question: 'Mi a $2^{x+1} + 2^x = 24$ egyenlet megoldása?',
        options: ['$x = 2$', '$x = 3$', '$x = 4$', '$x = 8$'],
        correct: 1,
        feedback: 'Kiemeléssel: $2^x(2 + 1) = 24 \\iff 3 \\cdot 2^x = 24 \\iff 2^x = 8 = 2^3 \\implies x = 3$.',
      },
    ],
  },

  // ── 4. Amikor nincs közös alap: megoldás logaritmussal ──────
  { type: 'section', title: 'Amikor nincs közös alap: megoldás logaritmussal' },
  {
    type: 'text',
    body: `Gyakran előfordul, hogy az $a^x = b$ ($b > 0$) egyenletben $b$ **nem** írható fel $a$ egyszerű racionális hatványaként — például $3^x = 10$ vagy $1{,}06^x = 1{,}6$. Ilyenkor a **logaritmus definíciója** adja meg a pontos megoldást, a számológépen pedig a $10$-es alapú ($\\lg$, sok gépen $\\log$) vagy a természetes ($\\ln$) logaritmussal számoljuk ki a közelítő értéket.`,
  },
  {
    type: 'figure',
    figure: <LogarithmSolutionFlow />,
    caption: 'Az $a^x = b$ egyenlet megoldása tetszőleges $b > 0$ esetén a 10-es alapú logaritmus segítségével.',
  },
  {
    type: 'rule',
    title: 'Az aˣ = b egyenlet megoldása logaritmussal',
    body: `Ha $a > 0, a \\ne 1$ és $b > 0$, akkor:
$$
a^x = b \\iff x = \\log_a b = \\frac{\\lg b}{\\lg a} = \\frac{\\ln b}{\\ln a}.
$$
**Miért működik?** Ha mindkét oldal $10$-es alapú logaritmusát vesszük, a hatvány logaritmusának szabálya ($\\lg(a^x) = x \\cdot \\lg a$) „lehozza” a kitevőből az $x$-et:
$$
\\lg(a^x) = \\lg b \\iff x \\cdot \\lg a = \\lg b \\iff x = \\frac{\\lg b}{\\lg a}.
$$`,
  },
  {
    type: 'tip',
    title: 'Figyelj a kerekítésre és a zárójelre a számológépen!',
    body: `A számológépbe **ne** $\\lg(b/a)$-t üss be, hanem $(\\lg b) / (\\lg a)$-t — a két érték teljesen más! Továbbá ha a feladat „két tizedesjegyre kerekítve” kéri a választ, a részeredményeket (pl. $\\lg 10$ és $\\lg 3$) ne kerekítsd le túl korán, hanem számold ki egy lépésben a hányadost, és csak a legvégén kerekíts!`,
  },

  // ── 5. Szöveges feladatok: növekedés, kamatos kamat és bomlás ─
  { type: 'section', title: 'Szöveges feladatok: növekedés, kamatos kamat és bomlás' },
  {
    type: 'text',
    body: `A középszintű érettségi II. részének kedvenc feladattípusa az **exponenciális folyamat**: amikor egy mennyiség egyenlő időközönként mindig **ugyanazzal a szorzóval** (vagy ugyanakkora százalékkal) változik. Ha az időt ($n$ vagy $t$) kérdezik, akkor az ismeretlen a kitevőbe kerül — vagyis exponenciális egyenletet kell megoldanunk!`,
  },
  {
    type: 'figure',
    figure: <ExpGrowthDecayGraph />,
    caption: 'Exponenciális növekedés ($q > 1$, pl. kamatos kamat) és exponenciális bomlás (felezési idő $T$ esetén a szorzó $1/2$).',
  },
  {
    type: 'rule',
    title: 'A három legfontosabb exponenciális folyamat képlete',
    body: `- **Százalékos növekedés / kamatos kamat ($p\\%$ időszakonként):**
$$
K_n = K_0 \\cdot \\left(1 + \\frac{p}{100}\\right)^n.
$$
- **Százalékos csökkenés / értékcsökkenés ($p\\%$ időszakonként):**
$$
K_n = K_0 \\cdot \\left(1 - \\frac{p}{100}\\right)^n.
$$
- **Felezési idejű bomlás (felezési idő $T$) és duplázódás (duplázódási idő $T$):**
$$
m(t) = m_0 \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}, \\qquad N(t) = N_0 \\cdot 2^{\\frac{t}{T}}.
$$
Ha a keresett idő $n$ vagy $t$, először **oszd el** az egyenletet a kezdeti értékkel ($K_0, m_0, N_0$), majd alkalmazd a logaritmust!`,
  },
  {
    type: 'tip',
    title: 'Egész évek száma: mikor kerekíts felfelé?',
    body: `Ha egy kamatos kamatos feladat azt kérdezi: *„legalább hány egész év elteltével haladja meg a betét a 800 000 Ft-ot?”*, és a pontos megoldás $n \\approx 8{,}07$ év, akkor **9 egész év** kell (mert 8 év után még kevesebb a pénz, mint 800 000 Ft)! Mindig olvasd el pontosan, hogy egész időszakot vagy tört időt kér-e a feladat.`,
  },

  // ── 6. Törtes és gyökös kitevők, negatív kitevők az egyenletben ─
  { type: 'section', title: 'Törtes és gyökös kitevők, negatív kitevők az egyenletben' },
  {
    type: 'text',
    body: `Sok feladatban a hatványok gyökjel alatt, nevezőben vagy két különböző szorzatban szerepelnek — például $\\sqrt{2}^{x+1} = \\dfrac{1}{8}$ vagy $3^x \\cdot 9^{x-1} = 27$. Ezek valójában mind visszavezethetők a közös alapra hozásra, csak előbb rendet kell tenni a kitevőkben.`,
  },
  {
    type: 'rule',
    title: 'Gyökök, törtek és szorzatok összevonása egyetlen hatvánnyá',
    body: `Mielőtt a kitevőket egyenlővé tennéd, **mindkét oldalon egyetlen hatvány** álljon:
1. A gyököket írd át törtkitevőre: $\\sqrt{a} = a^{\\frac{1}{2}}$, $\\sqrt[3]{a^2} = a^{\\frac{2}{3}}$.
2. A nevezőben álló hatványt hozd fel negatív kitevővel: $\\dfrac{1}{a^k} = a^{-k}$.
3. Az azonos alapú szorzatokat vond össze a kitevők összeadásával: $a^u \\cdot a^v = a^{u+v}$.
4. Az azonos kitevőjű különböző alapokat szükség esetén összevonhatod: $a^x \\cdot b^x = (a \\cdot b)^x$ és $\\dfrac{a^x}{b^x} = \\left(\\dfrac{a}{b}\\right)^x$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Hogyan fejezhető ki pontosan a $5^x = 12$ egyenlet megoldása?',
        options: [
          '$x = \\lg\\left(\\dfrac{12}{5}\\right)$',
          '$x = \\dfrac{\\lg 12}{\\lg 5}$',
          '$x = \\dfrac{\\lg 5}{\\lg 12}$',
          '$x = \\lg 12 - \\lg 5$',
        ],
        correct: 1,
        feedback: 'Mindkét oldal $10$-es alapú logaritmusát véve $x \\cdot \\lg 5 = \\lg 12 \\implies x = \\dfrac{\\lg 12}{\\lg 5}$. (A $\\lg(12/5) = \\lg 12 - \\lg 5$ téves!)',
      },
      {
        question: 'Egy radioaktív anyag felezési ideje $4$ nap. Hány nap alatt csökken a tömege az eredeti $\\dfrac{1}{8}$ részére?',
        options: ['$8$ nap', '$12$ nap', '$16$ nap', '$32$ nap'],
        correct: 1,
        feedback: '$\\left(\\dfrac{1}{2}\\right)^{t/4} = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3 \\implies \\dfrac{t}{4} = 3 \\implies t = 12$ nap (három felezési idő).',
      },
      {
        question: 'Mi a $\\sqrt{3}^x = \\dfrac{1}{9}$ egyenlet megoldása?',
        options: ['$x = -4$', '$x = -1$', '$x = 4$', '$x = -2$'],
        correct: 0,
        feedback: '$3^{x/2} = 3^{-2} \\implies \\dfrac{x}{2} = -2 \\implies x = -4$. Ellenőrzés: $(\\sqrt{3})^{-4} = 3^{-2} = \\dfrac{1}{9}$.',
      },
    ],
  },

  // ── 7. EMELT: Új ismeretlen bevezetése ──────────────────────
  { type: 'section', levels: EMELT, title: 'Új ismeretlen bevezetése: másodfokúra visszavezethető egyenletek' },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten az egyik leggyakoribb feladattípus, amikor az egyenletben egy $a^x$ hatvány és annak **négyzete**, azaz $(a^x)^2 = a^{2x} = (a^2)^x$ is szerepel — például $4^x - 2^x - 6 = 0$ vagy $9^x - 4 \\cdot 3^x + 3 = 0$. Mivel $4^x = (2^2)^x = (2^x)^2$, az $u = 2^x$ helyettesítéssel az exponenciális egyenlet egyszerű **másodfokú egyenletté** alakul!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SubstitutionMethodFlow />,
    caption: 'Másodfokúra visszavezethető exponenciális egyenlet megoldása $u = 2^x > 0$ bevezetésével: a negatív gyököt kötelező elvetni!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Helyettesítéses módszer (u = aˣ > 0) 5 lépése',
    body: `1. **Alakítsd át** az egyenletet úgy, hogy csak $a^x$ és $(a^x)^2$ (vagy $\\dfrac{1}{a^x}$) szerepeljen benne! (Pl. $4^{x+1} = 4 \\cdot (2^x)^2$, $2^{-x} = \\dfrac{1}{2^x}$.)
2. **Vezesd be az új ismeretlent a pozitivitási kikötéssel:** $u = a^x$, ahol **$u > 0$**!
3. **Oldd meg** az $u$-ra kapott másodfokú egyenletet ($Au^2 + Bu + C = 0$).
4. **Szűrd ki a nem pozitív gyököket:** ha $u_i \\le 0$, azt **el kell vetni**, mert $a^x > 0$ minden valós $x$-re!
5. **Helyettesíts vissza** minden pozitív $u_i > 0$ gyököt az $a^x = u_i$ egyenletbe, és számold ki $x$-et (közös alappal vagy logaritmussal).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Reciprokos és homogén exponenciális egyenletek',
    body: `Két rokon emelt szintű alak is ugyanerre a trükkre vezethető vissza:
- **Reciprokos alak ($a^x + k \\cdot a^{-x} = c$):** mivel $a^{-x} = \\dfrac{1}{a^x} = \\dfrac{1}{u}$, az $u = a^x > 0$ bevezetése és $u$-val való szorzás után $u^2 - cu + k = 0$ másodfokú egyenletet kapsz.
- **Homogén alak ($A \\cdot a^{2x} + B \\cdot (ab)^x + C \\cdot b^{2x} = 0$):** oszd el az egész egyenletet $b^{2x}$-nel (ez mindig megengedett, mert $b^{2x} > 0$!), és vezess be $u = \\left(\\dfrac{a}{b}\\right)^x > 0$ új ismeretlent!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Vigyázz az eltolt kitevőkre helyettesítés előtt!',
    body: `A $9^x - 3^{x+1} - 4 = 0$ egyenletben a középső tag **nem** $3^x$, hanem $3^{x+1} = 3 \\cdot 3^x$! Ezért $u = 3^x > 0$ mellett az egyenlet $u^2 - 3u - 4 = 0$ lesz. Ugyanígy a $4^{x+0{,}5} = 4^{0{,}5} \\cdot 4^x = 2 \\cdot (2^x)^2 = 2u^2$. Mindig először bontsd le a konstans eltolásokat!`,
  },

  // ── 8. EMELT: Két különböző alapú egyenlet logaritmálása ────
  { type: 'section', levels: EMELT, title: 'Két különböző alapú exponenciális egyenlet logaritmálása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha az egyenlet két oldalán **különböző alapú** hatványok állnak, amelyeknek nincs közös prímhatvány-alapja — például $2^{x+1} = 3^x$ vagy $5^{2x-1} = 2^{x+3}$ —, akkor mindkét oldal szigorúan pozitív, ezért **vehetjük mindkét oldal $10$-es alapú logaritmusát** ($\\lg$). Ezzel a kitevők „lejönnek” szorzótényezőnek, és egy egyszerű elsőfokú egyenletet kapunk $x$-re!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DifferentBasesLogFlow />,
    caption: 'A $2^{x+1} = 3^x$ egyenlet megoldása mindkét oldal logaritmálásával (és az alternatív, $2^x$-nel való osztásos úttal).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Különböző alapú egyenlet megoldása logaritmálással',
    body: `Az $a^{f(x)} = b^{g(x)}$ ($a, b > 0$) egyenletet úgy oldjuk meg, hogy mindkét oldal $10$-es alapú (vagy természetes) logaritmusát vesszük:
$$
a^{f(x)} = b^{g(x)} \\iff f(x) \\cdot \\lg a = g(x) \\cdot \\lg b.
$$
Ezután a szokásos módon $x$-es tagokat egy oldalra rendezzük, **kiemeljük $x$-et**, és elosztunk az $x$ együtthatójával. (Vigyázz: ha szorzat is van az egyik oldalon, pl. $5 \\cdot 2^x = 3^{x+1}$, akkor $\\lg(5 \\cdot 2^x) = \\lg 5 + x \\cdot \\lg 2$!)`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Hány valós megoldása van a $4^x - 3 \\cdot 2^x - 4 = 0$ egyenletnek?',
        options: ['$0$', '$1$', '$2$', '$3$'],
        correct: 1,
        feedback: '$u = 2^x > 0$ bevezetésével $u^2 - 3u - 4 = 0 \\iff (u - 4)(u + 1) = 0$. Az $u_1 = 4 > 0$ adja az $x = 2$ gyököt, az $u_2 = -1 \\le 0$ elvetendő. Összesen **1** valós megoldás van.',
      },
      {
        question: 'Melyik másodfokú egyenletet kapjuk a $2^x + 6 \\cdot 2^{-x} = 5$ egyenletből az $u = 2^x > 0$ helyettesítéssel?',
        options: [
          '$u^2 + 5u + 6 = 0$',
          '$u^2 - 5u + 6 = 0$',
          '$u^2 - 5u - 6 = 0$',
          '$6u^2 - 5u + 1 = 0$',
        ],
        correct: 1,
        feedback: '$u + \\dfrac{6}{u} = 5$, megszorozva $u > 0$-val: $u^2 + 6 = 5u \\iff u^2 - 5u + 6 = 0$ (gyökei $u = 2$ és $u = 3$, tehát $x = 1$ és $x = \\log_2 3$).',
      },
      {
        question: 'Mi a $2^x = 5^{x-1}$ egyenlet pontos megoldása?',
        options: [
          '$x = \\dfrac{\\lg 5}{\\lg 5 - \\lg 2}$',
          '$x = \\dfrac{\\lg 2}{\\lg 5 - \\lg 2}$',
          '$x = \\dfrac{\\lg 5}{\\lg 5 + \\lg 2}$',
          '$x = \\dfrac{\\lg 5}{\\lg 2 - \\lg 5}$',
        ],
        correct: 0,
        feedback: 'Logaritmálva: $x \\lg 2 = (x - 1)\\lg 5 = x \\lg 5 - \\lg 5 \\implies \\lg 5 = x(\\lg 5 - \\lg 2) \\implies x = \\dfrac{\\lg 5}{\\lg 5 - \\lg 2}$.',
      },
    ],
  },

  // ── 9. EMELT: Exponenciális egyenlőtlenségek ────────────────
  { type: 'section', levels: EMELT, title: 'Exponenciális egyenlőtlenségek: mikor fordul meg a relációjel?' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Exponenciális egyenlőtlenség',
    body: `**Exponenciális egyenlőtlenségnek** nevezzük az olyan egyenlőtlenséget, amelyben az ismeretlen pozitív, $1$-től különböző alapú hatvány kitevőjében szerepel (pl. $a^{f(x)} < a^{g(x)}$ vagy $a^{f(x)} \\ge b$).`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Az exponenciális egyenlőtlenségek megoldása majdnem ugyanolyan, mint az egyenleteké — **egyetlen, életbevágó különbséggel**: amikor elhagyjuk a közös alapot, a relációjel iránya attól függ, hogy az alap **$1$-nél nagyobb** vagy **$0$ és $1$ közé esik**!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ExpInequalityDirection />,
    caption: 'Az alap nagysága dönti el a relációjelet: $a > 1$ esetén marad az irány, $0 < a < 1$ esetén megfordul!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A relációjel szabálya exponenciális egyenlőtlenségnél',
    body: `- **Ha $a > 1$** ($f(x) = a^x$ szigorúan növekvő), a relációjel **MARAD**:
$$
a^u < a^v \\iff u < v, \\qquad a^u \\ge a^v \\iff u \\ge v.
$$
- **Ha $0 < a < 1$** ($f(x) = a^x$ szigorúan csökkenő), a relációjel **MEGFORDUL**:
$$
a^u < a^v \\iff u > v, \\qquad a^u \\ge a^v \\iff u \\le v.
$$
- **Különleges esetek ($b \\le 0$):** mivel $a^u > 0$ mindig, ezért $a^u > -5$ minden valós $x$-re igaz ($x \\in \\mathbb{R}$), míg $a^u \\le 0$ vagy $a^u < -2$ megoldáshalmaza üres ($M = \\emptyset$).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ha utálod a relációjel-fordítást, írd át 1-nél nagyobb alapra!',
    body: `A $\\left(\\dfrac{1}{2}\\right)^{x+1} \\ge \\dfrac{1}{8}$ egyenlőtlenséget átírhatod $2$-es alapra is: $2^{-(x+1)} \\ge 2^{-3}$. Mivel $2 > 1$, a relációjel **marad**: $-x - 1 \\ge -3 \\iff -x \\ge -2 \\iff x \\le 2$. A végén ugyanúgy a $-1$-gyel való osztás fordítja meg, de így lehetetlen elnézni a tört alapot!`,
  },

  // ── 10. EMELT: Másodfokúra visszavezethető egyenlőtlenségek ─
  { type: 'section', levels: EMELT, title: 'Másodfokúra visszavezethető exponenciális egyenlőtlenségek' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az új ismeretlen ($u = a^x > 0$) bevezetése exponenciális **egyenlőtlenségeknél** is működik! Ilyenkor először $u$-ra oldunk meg egy másodfokú egyenlőtlenséget (parabolamódszerrel), majd a kapott $u$-intervallumot **metszük az $u > 0$ feltétellel**, és csak ezután térünk vissza $x$-re.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Másodfokú exponenciális egyenlőtlenség megoldási menete',
    body: `1. Vezesd be az $u = a^x > 0$ új ismeretlent, és oldd meg az $Au^2 + Bu + C < 0$ (ill. $\\le, >, \\ge$) másodfokú egyenlőtlenséget $u$-ra!
2. Vedd figyelembe, hogy $u > 0$ mindig teljesül: pl. ha $u \\in ]-1;\\ 4[$, akkor az $u > 0$ feltétellel metszve $0 < 2^x < 4$, amelyből a $0 < 2^x$ automatikusan igaz, tehát csak $2^x < 4 \\iff x < 2$ marad!
3. Ha a parabola-megoldás két tartományt ad (pl. $u < -2$ vagy $u > 8$), akkor az $u < -2$ résznek nincs megoldása ($2^x > 0$), így csak $2^x > 8 \\iff x > 3$ marad!`,
  },

  // ── 11. EMELT: Paraméteres exponenciális egyenletek ─────────
  { type: 'section', levels: EMELT, title: 'Paraméteres exponenciális egyenletek megoldásszáma' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt érettségi egyik kedvelt 14–16 pontos kérdése: *„Mely valós $p$ paraméterek esetén van az $a^{2x} + b \\cdot a^x + p = 0$ egyenletnek pontosan $0$, $1$ vagy $2$ különböző valós megoldása?”* A csapda itt az, hogy $x$-ből **csak a pozitív $u$-gyökök** adnak megoldást — egy negatív vagy nulla $u$-gyök nem ad $x$-et!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Pozitív gyökök feltétele (diszkrimináns + Viète-formulák)',
    body: `Az $u = a^x > 0$ helyettesítéssel kapott $Au^2 + Bu + C = 0$ ($A > 0$) egyenlethez tartozó **eredeti exponenciális egyenletnek**:
- **Pontosan 2 különböző valós $x$-megoldása** akkor és csak akkor van, ha az $u$-s egyenletnek **2 különböző pozitív gyöke** van:
$$
D > 0, \\qquad u_1 + u_2 = -\\frac{B}{A} > 0, \\qquad u_1 \\cdot u_2 = \\frac{C}{A} > 0.
$$
- **Pontosan 1 valós $x$-megoldása** kétféleképpen lehet:
  1. $D = 0$ (kettős gyök) **és** ez a kettős gyök pozitív ($u_0 = -\\dfrac{B}{2A} > 0$); **VAGY**
  2. $D > 0$, és az egyik gyök pozitív, a másik **negatív vagy nulla**: $u_1 \\cdot u_2 = \\dfrac{C}{A} < 0$, vagy ($C = 0$ és $-\\dfrac{B}{A} > 0$).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ellenőrizd grafikusan is az u = 0 helyettesítéssel!',
    body: `Ha $f(u) = u^2 + Bu + C$ felfelé nyíló parabola, akkor $f(0) = C$. Ha $C < 0$, a parabola az $u = 0$ helyen az $u$-tengely **alatt** van, így garantáltan van pontosan egy negatív és pontosan egy pozitív $u$-gyöke (anélkül is, hogy külön $D > 0$-t kellene számolnod)!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi a $\\left(\\dfrac{1}{3}\\right)^x > 9$ egyenlőtlenség megoldáshalmaza?',
        options: ['$x > -2$', '$x < -2$', '$x > 2$', '$x < 2$'],
        correct: 1,
        feedback: '$9 = \\left(\\dfrac{1}{3}\\right)^{-2}$. Mivel az alap $0 < \\dfrac{1}{3} < 1$, a relációjel **megfordul**: $x < -2$. Próba $x = -3$: $(1/3)^{-3} = 27 > 9$ igaz!',
      },
      {
        question: 'Mi a $4^x - 5 \\cdot 2^x + 4 < 0$ egyenlőtlenség megoldáshalmaza?',
        options: ['$x \\in ]1;\\ 4[$', '$x \\in ]0;\\ 2[$', '$x \\in ]0;\\ 4[$', '$x \\in ]-\\infty;\\ 2[$'],
        correct: 1,
        feedback: '$u = 2^x > 0$: $u^2 - 5u + 4 < 0 \\iff (u - 1)(u - 4) < 0 \\iff 1 < 2^x < 4 \\iff 2^0 < 2^x < 2^2 \\iff 0 < x < 2$.',
      },
      {
        question: 'Mi a $3^{x^2 - 2x} \\le 1$ egyenlőtlenség megoldáshalmaza?',
        options: ['$[0;\\ 2]$', '$]-\\infty;\\ 0]\\ \\cup\\ [2;\\ +\\infty[$', '$]0;\\ 2[$', '$M = \\emptyset$'],
        correct: 0,
        feedback: '$1 = 3^0$, és mivel $3 > 1$, a relációjel marad: $x^2 - 2x \\le 0 \\iff x(x - 2) \\le 0 \\implies x \\in [0;\\ 2]$.',
      },
      {
        question: 'Mely valós $p$ értékekre van a $4^x - 2 \\cdot 2^x + p = 0$ egyenletnek pontosan két különböző valós megoldása?',
        options: ['$p < 1$', '$0 < p < 1$', '$p \\le 1$', '$p > 0$'],
        correct: 1,
        feedback: '$u = 2^x > 0$: $u^2 - 2u + p = 0$. Két különböző pozitív gyök feltétele: $D = 4 - 4p > 0 \\iff p < 1$, $u_1 + u_2 = 2 > 0$ (teljesül), és $u_1 u_2 = p > 0$. Együtt: $0 < p < 1$.',
      },
    ],
  },

  // ── Összefoglalók ───────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Alaptulajdonság:** $a^x > 0$ mindig ($a > 0, a \\ne 1$), ezért $a^x = b$ egyenletnek $b \\le 0$ esetén **nincs valós megoldása**.',
      '**Közös alapra hozás:** ha $a^u = a^v$, akkor $u = v$. Használd a hatványazonosságokat: $(a^m)^n = a^{mn}$, $a^{-n} = \\frac{1}{a^n}$, $\\sqrt{a} = a^{1/2}$, $a^0 = 1$.',
      '**Kiemelés:** összeg/különbség esetén bontsd szét a kitevőket ($a^{x+k} = a^x \\cdot a^k$), emeld ki a közös $a^x$ (vagy a legkisebb kitevőjű) tényezőt, majd ossz el a zárójel értékével.',
      '**Megoldás logaritmussal:** ha $b > 0$ és nincs közös alap, akkor $a^x = b \\iff x = \\dfrac{\\lg b}{\\lg a}$ (ne téveszd össze $\\lg(b/a)$-val!).',
      '**Szöveges folyamatok:** kamatos kamat $K_n = K_0(1 + p/100)^n$, csökkenés $K_n = K_0(1 - p/100)^n$, felezési idő $m(t) = m_0(1/2)^{t/T}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszintű alapok:** közös alapra hozás ($a^u = a^v \\iff u = v$), kiemelés, $a^x = b \\iff x = \\frac{\\lg b}{\\lg a}$ ($b > 0$), exponenciális folyamatok.',
      '**Új ismeretlen ($u = a^x > 0$):** másodfokúra visszavezethető ($a^{2x}, a^x$), reciprokos ($a^x, a^{-x}$) és homogén egyenleteknél kötelező az $u > 0$ kikötés — a nem pozitív $u$ gyököt **el kell vetni**!',
      '**Különböző alapok:** $a^{f(x)} = b^{g(x)}$ megoldása mindkét oldal $10$-es alapú logaritmálásával: $f(x) \\cdot \\lg a = g(x) \\cdot \\lg b$.',
      '**Exponenciális egyenlőtlenség:** közös alap elhagyásakor $a > 1$ esetén a relációjel **marad**, míg $0 < a < 1$ esetén **megfordul**!',
      '**Paraméteres megoldásszám:** két különböző valós $x$-megoldás feltétele az $u$-s másodfokú egyenletnél $D > 0$, $u_1 + u_2 > 0$ és $u_1 u_2 > 0$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön mind a 11 szakaszcímhez tartozó lépésről lépésre levezetett példát, az 5 leggyakoribb érettségi csapdát és a 4 pontozott érettségi mintafeladatot!',
  },
];
