import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BaseChangeDiagram,
  DomainIntersectionLine,
  ExtraneousRootTrap,
  LogDefinitionRewrite,
  LogGoldenFourSteps,
  LogInequalityMonotonicity,
  LogSubstitutionBox,
  SameBaseEquality,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.7 Logaritmusos egyenletek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const logaritmusosEgyenletekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a logaritmusos egyenlet az **I. részben 2–4 pontos** önálló feladatként, illetve a **II. részben 10–12 pontos** összetett (gyakran szöveges: hangintenzitás/decibel, Richter-skála, pH, exponenciális növekedés/csökkenés) feladatok kulcslépéseként szerepel. A középszintű feladatok zöme közvetlenül a **logaritmus definíciójára** vagy **azonos alapú logaritmusok egyenlőségére** épül — de a pontok jelentős része az **értelmezési tartomány (kikötés)** felírásán és a **visszahelyettesítéses ellenőrzésen** múlik!`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\log_3(2x - 1) = 2$ egyenletet!',
      'Oldja meg a $\\lg(3x + 4) = -1$ egyenletet, és ellenőrizze a megoldást!',
      'Oldja meg a $\\log_2(x^2 - 3x) = \\log_2(4x - 10)$ egyenletet a valós számok halmazán!',
      'A hangintenzitás szintje $L = 10 \\cdot \\lg\\dfrac{I}{I_0}$ dB. Mekkora az $I$ hangintenzitás $80\\ \\text{dB}$ esetén?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a logaritmusos egyenletek és egyenlőtlenségek a **II. rész 14–16 pontos** feladatainak rendszeres visszatérő elemei. Itt a definíción túl **logaritmus-azonosságokkal történő összevonásra** (amelyek gyakran **hamis gyököt** termelnek!), **új ismeretlen bevezetésére** ($u = \\log_a x$), **alapváltásra** (pl. $\\log_2 x$ és $\\log_4 x$ együtt), **ismeretlent az alapban tartalmazó egyenletekre** és **logaritmusos egyenlőtlenségekre** ($a > 1$ vs. $0 < a < 1$) kell felkészülnöd. A leggyakoribb pontvesztés oka a $0 < a < 1$ alapnál elmaradó **irányfordítás**, illetve a **$> 0$ kikötés** kifelejtése az egyenlőtlenség végén.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\lg x + \\lg(x - 3) = 1$ egyenletet!',
      'Oldja meg a $\\log_2^2 x - 3\\log_2 x - 4 = 0$ egyenletet!',
      'Oldja meg a $\\log_2 x + \\log_4 x + \\log_8 x = 11$ egyenletet!',
      'Oldja meg a valós számok halmazán a $\\log_{1/3}(2x - 1) \\ge -2$ egyenlőtlenséget!',
    ],
  },
  {
    type: 'text',
    body: `A **logaritmusos egyenletekben** az ismeretlen egy vagy több logaritmus argumentumában (ritkábban alapjában) szerepel. Míg a lineáris vagy exponenciális egyenletek általában minden valós számra értelmezettek, a logaritmus **szigorú értelmezési tartománnyal** rendelkezik: nem létezik sem nulla, sem negatív szám logaritmusa a valós számok halmazán. Ezért a logaritmusos egyenletek megoldása során az algebrai számolás mellett **mindig** figyelned kell a kikötésekre és az ellenőrzésre.`,
  },

  // ── 1. A logaritmusos egyenlet és az értelmezési tartomány ──
  { type: 'section', title: 'A logaritmusos egyenlet és az értelmezési tartomány' },
  {
    type: 'definition',
    term: 'Logaritmusos egyenlet és értelmezési tartomány',
    body: `**Logaritmusos egyenletnek** nevezzük az olyan egyenletet, amelyben az ismeretlen a logaritmus argumentumában (és/vagy alapjában) szerepel.

A $\\log_{g(x)} f(x)$ kifejezés pontosan akkor értelmezett a valós számok halmazán, ha egyszerre teljesül:
$$
f(x) > 0, \\qquad g(x) > 0 \\qquad \\text{és} \\qquad g(x) \\ne 1.
$$
Ha az alap egy ismert, rögzített szám ($a > 0, a \\ne 1$, például $2, 3, 10, e$), akkor az értelmezési tartomány feltétele egyszerűen annyi, hogy **minden egyes logaritmus argumentuma szigorúan pozitív ($> 0$)** legyen.`,
  },
  {
    type: 'figure',
    figure: <LogGoldenFourSteps />,
    caption: 'A logaritmusos egyenletek megoldásának négy biztos lépése: ha ezt a sorrendet betartod, egyetlen hamis gyök sem csúszik át.',
  },
  {
    type: 'rule',
    title: 'A logaritmusos egyenletek megoldásának 4 arany lépése',
    body: `1. **Értelmezési tartomány (kikötés):** Az **eredeti egyenlet** minden logaritmusára írd fel, hogy az argumentuma $> 0$ (és ha az alapban is van $x$, akkor az alap $> 0$ és $\\ne 1$).
2. **Átalakítás és megoldás:** Alkalmazd a definíciót, az azonos alap elhagyását vagy (emelt szinten) a logaritmus-azonosságokat, hogy egyszerűbb (első- vagy másodfokú) egyenlethez juss.
3. **Kikötés és ellenőrzés:** Vizsgáld meg, mely gyökök esnek bele az 1. lépésben felírt értelmezési tartományba, **és helyettesíts vissza az eredeti egyenletbe**!
4. **Hamis gyök elvetése:** Azokat a gyököket, amelyek bármelyik eredeti logaritmus argumentumát $\\le 0$-vá tennék, egyértelműen zárd ki (írd le: „nem megoldás, mert nem eleme az értelmezési tartománynak”).`,
  },
  {
    type: 'tip',
    title: 'Kikötés mindig az eredeti egyenletből!',
    body: `Az érettségi javítási útmutatókban a kikötés felírása és/vagy a visszahelyettesítéses ellenőrzés **önálló pontot ér** (gyakran 1–2 pontot). Akkor is érdemes felírni, ha az összes kapott gyök végül jónak bizonyul — mert ha nem ellenőrzöl, az érettségin pontot veszíthetsz!`,
  },

  // ── 2. Definícióra épülő logaritmusos egyenletek ────────────
  { type: 'section', title: 'Definícióra épülő logaritmusos egyenletek' },
  {
    type: 'text',
    body: `A legegyszerűbb és leggyakoribb érettségi típus, amikor az egyenletben egyetlen logaritmus szerepel, a másik oldalon pedig egy konstans szám áll (vagy egyszerű rendezéssel erre hozható, például $3\\log_2(x - 1) - 6 = 0 \\Rightarrow \\log_2(x - 1) = 2$).`,
  },
  {
    type: 'figure',
    figure: <LogDefinitionRewrite />,
    caption: 'A definíció-alapú átírás lényege: a logaritmus alapja (a) felemelkedik a jobb oldali kitevőre (c), és ez adja meg az argumentumot (f(x)).',
  },
  {
    type: 'rule',
    title: 'Definíció-alapú átírás',
    body: `Ha $a > 0$, $a \\ne 1$ és $c \\in \\mathbb{R}$ tetszőleges valós szám, akkor:
$$
\\log_a f(x) = c \\iff f(x) = a^c.
$$
**Fontos észrevétel:** Mivel minden $a > 0$ és $c \\in \\mathbb{R}$ esetén $a^c > 0$, az $f(x) = a^c$ egyenlet **minden gyöke automatikusan kielégíti az $f(x) > 0$ kikötést**! Ennek ellenére az érettségin érdemes kiírni a kikötést és röviden ellenőrizni.`,
  },
  {
    type: 'rule',
    title: 'Különleges jelölések: lg x és ln x',
    body: `A feladatokban gyakran nem írják ki az alapot, hanem rövidített jelölést használnak:
- **Tízes alapú (Briggs-féle) logaritmus:** $\\lg x = \\log_{10} x$. Tehát $\\lg f(x) = c \\iff f(x) = 10^c$.
- **Természetes alapú logaritmus:** $\\ln x = \\log_e x$ (ahol $e \\approx 2{,}71828$). Tehát $\\ln f(x) = c \\iff f(x) = e^c$.

**Ne feledd:** $\\lg 1 = 0$, $\\lg 10 = 1$, $\\lg 0{,}1 = -1$, $\\ln 1 = 0$, $\\ln e = 1$.`,
  },
  {
    type: 'tip',
    title: 'A logaritmus értéke lehet negatív vagy nulla is!',
    body: `Nagyon gyakori tévhit, hogy a $\\lg(2x - 1) = -2$ egyenletnek „nincs megoldása, mert a jobb oldal negatív”. **Ez hamis!** Az **argumentumnak** ($2x - 1$) kell pozitívnak lennie, magának a logaritmusnak az **értéke bármely valós szám lehet** ($\\mathbb{R}$)! Itt $2x - 1 = 10^{-2} = 0{,}01 > 0$, amiből $x = 0{,}505$ teljesen érvényes megoldás.`,
  },

  // ── 3. Azonos alapú logaritmusok egyenlősége ────────────────
  { type: 'section', title: 'Azonos alapú logaritmusok egyenlősége' },
  {
    type: 'text',
    body: `Ha az egyenlet mindkét oldalán **egyetlen-egyetlen, azonos alapú** logaritmus áll, akkor a logaritmusfüggvény szigorú monotonitása (kölcsönösen egyértelműsége) miatt a logaritmus jele elhagyható — feltéve, hogy a kikötéseket megtartjuk!`,
  },
  {
    type: 'figure',
    figure: <SameBaseEquality />,
    caption: 'A logₐ x függvény szigorúan monoton, ezért két azonos alapú logaritmus csak akkor lehet egyenlő, ha az argumentumaik megegyeznek.',
  },
  {
    type: 'rule',
    title: 'Azonos alapú logaritmusok egyenlősége',
    body: `Ha $a > 0$ és $a \\ne 1$, akkor az értelmezési tartományon ($f(x) > 0$ és $g(x) > 0$):
$$
\\log_a f(x) = \\log_a g(x) \\iff f(x) = g(x).
$$
**Vigyázat!** Itt az $f(x) = g(x)$ egyenletnek lehet olyan gyöke is, amelyre mindkét oldal egyszerre **negatív vagy nulla** lesz (például $f(x) = g(x) = -2$). Ez **hamis gyök**, mert $\\log_a(-2)$ nem létezik! Ezért ennél a típusnál a kikötés ellenőrzése **elengedhetetlen**.`,
  },
  {
    type: 'rule',
    title: 'Konstans átírása logaritmus alakba',
    body: `Bármely $c \\in \\mathbb{R}$ valós szám átírható tetszőleges $a$ alapú ($a > 0, a \\ne 1$) logaritmus alakjára:
$$
c = \\log_a (a^c).
$$
Például: $0 = \\log_a 1$, $1 = \\log_a a$, $2 = \\log_3 9 = \\lg 100$, $-1 = \\log_2 \\dfrac{1}{2}$. Ez különösen hasznos, ha a jobb oldalon álló számot össze akarjuk vonni egy logaritmussal, vagy azonos alapra akarjuk hozni a két oldalt.`,
  },
  {
    type: 'tip',
    title: 'Csak 1-1 tiszta logaritmus esetén hagyhatod el a log-ot!',
    body: `A $\\log_2 x + \\log_2(x - 1) = \\log_2 6$ egyenletből **TILOS** azt írni, hogy „$x + (x - 1) = 6$”! A logaritmust csak akkor hagyhatod el, ha a bal és a jobb oldalon is **egyetlen tiszta** (1-es együtthatójú) logaritmus áll. Először össze kell vonni a bal oldalt: $\\log_2(x(x - 1)) = \\log_2 6$, és csak ezután jöhet az $x(x - 1) = 6$!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $\\log_3(x - 4) = 2$ egyenlet megoldása?',
        options: ['$x = 10$', '$x = 12$', '$x = 13$', '$x = 15$'],
        correct: 2,
        feedback: 'Definíció szerint $x - 4 = 3^2 = 9 \\implies x = 13$. Ellenőrzés: $13 - 4 = 9 > 0$ és $\\log_3 9 = 2$.',
      },
      {
        question: 'Hány valós megoldása van a $\\lg(x + 5) = -2$ egyenletnek?',
        options: [
          'Egy sincs, mert a jobb oldal negatív.',
          'Egy megoldása van: $x = -4{,}99$.',
          'Egy megoldása van: $x = -25$.',
          'Két megoldása van.',
        ],
        correct: 1,
        feedback: 'A logaritmus értéke lehet negatív! Definícióval $x + 5 = 10^{-2} = 0{,}01 \\implies x = -4{,}99$. Ellenőrzés: $-4{,}99 + 5 = 0{,}01 > 0$, $\\lg 0{,}01 = -2$.',
      },
      {
        question: 'A $\\log_2(x^2 - 4) = \\log_2(3x)$ egyenletnél az $x^2 - 4 = 3x$ egyenlet gyökei $x_1 = 4$ és $x_2 = -1$. Melyik a helyes megoldáshalmaz?',
        options: ['$\\{-1;\\ 4\\}$', '$\\{4\\}$', '$\\{-1\\}$', '$\\emptyset$'],
        correct: 1,
        feedback: 'Kikötés: $3x > 0 \\Rightarrow x > 0$ és $x^2 - 4 > 0$. Az $x_2 = -1$ esetén $3x = -3 < 0$, így hamis gyök! Az $x_1 = 4$-re $16 - 4 = 12 > 0$ és $3 \\cdot 4 = 12 > 0$, tehát csak $x = 4$ megoldás.',
      },
    ],
  },

  // ── 4. Az értelmezési tartomány metszete és a hamis gyökök ──
  { type: 'section', title: 'Az értelmezési tartomány metszete és a hamis gyökök' },
  {
    type: 'text',
    body: `Ha egy egyenletben **több logaritmus** is szerepel, akkor mindegyiknek egyszerre kell értelmezettnek lennie. Ez azt jelenti, hogy az egyes kikötések megoldáshalmazainak **metszetét** (közös részét) kell venni — tehát minden feltételnek szimultán teljesülnie kell.`,
  },
  {
    type: 'figure',
    figure: <DomainIntersectionLine />,
    caption: 'Két kikötés közös része a számegyenesen: mindkét feltétel csak a szigorúbb (nagyobb) alsó korláttól jobbra teljesül egyszerre.',
  },
  {
    type: 'rule',
    title: 'Több kikötés együttes teljesülése: metszetképzés',
    body: `Ha az eredeti egyenletben $f_1(x), f_2(x), \\dots, f_k(x)$ szerepelnek logaritmusok argumentumaiként, akkor az egyenlet értelmezési tartománya:
$$
D = \\{ x \\in \\mathbb{R} \\mid f_1(x) > 0 \\text{ és } f_2(x) > 0 \\text{ és } \\dots \\text{ és } f_k(x) > 0 \\}.
$$
- Két „$x > a$” és „$x > b$” típusú kikötés metszete mindig a **nagyobbiktól** indul: $x > \\max(a, b)$.
- Ha az egyik kikötés $x > a$, a másik $x < b$ (és $a < b$), akkor a metszet a $]a;\\ b[$ nyílt intervallum.
- Ha a kikötések metszete **üres halmaz** (pl. $x > 5$ és $x < 2$), akkor az egyenletnek már az átalakítás előtt biztosan **nincs megoldása**!`,
  },
  {
    type: 'tip',
    title: 'Visszahelyettesítés az eredeti egyenletbe = 100%-os biztosíték',
    body: `Ha bonyolultabb másodfokú kifejezés áll a logaritmusban (pl. $\\log_3(x^2 - 5x + 6)$), nem mindig szükséges az elején külön megoldani a másodfokú egyenlőtlenséget! Elég **rögzíteni a feltételt** ($x^2 - 5x + 6 > 0$), megoldani az egyenletet, és a végén a kapott 1–2 gyököt **közvetlenül behelyettesíteni** a feltételbe és az eredeti egyenletbe. Egyenlőtlenségnél viszont az értelmezési tartományt mindig pontosan ki kell számolni!`,
  },

  // ── 5. Logaritmusos egyenletek alkalmazása szöveges feladatokban ─
  { type: 'section', title: 'Logaritmusos egyenletek alkalmazása szöveges feladatokban' },
  {
    type: 'text',
    body: `A középszintű érettségi II. részében és az emelt szintű feladatokban is gyakoriak a **természettudományos vagy gazdasági logaritmikus modellek**. Ilyenkor a képletet mindig megadják a feladatban — a te dolgod a helyes behelyettesítés, a logaritmusos egyenlet rendezése és a definíció alkalmazása.`,
  },
  {
    type: 'rule',
    title: 'Logaritmikus skálák: decibel, Richter-skála, pH',
    body: `Három klasszikus érettségi képlet, amelyekkel gyakran találkozhatsz:
- **Hangintenzitás-szint (decibel):** $L = 10 \\cdot \\lg\\dfrac{I}{I_0}$, ahol $I_0 = 10^{-12}\\ \\text{W/m}^2$ a hallásküszöb. Ha $L$ adott, először ossz $10$-zel, majd alkalmazd a definíciót: $\\dfrac{I}{I_0} = 10^{L/10}$.
- **Földrengés magnitúdója (Richter-skála):** $M = \\lg\\dfrac{A}{A_0}$. Egy $1$ egységgel nagyobb magnitúdó **$10$-szeres** amplitúdót jelent!
- **Oldatok kémhatása (pH):** $\\text{pH} = -\\lg[\\text{H}^+]$. Ha $\\text{pH}$ adott, akkor $\\lg[\\text{H}^+] = -\\text{pH} \\implies [\\text{H}^+] = 10^{-\\text{pH}}$.`,
  },
  {
    type: 'tip',
    title: 'Exponenciális modellből logaritmusos egyenlet',
    body: `Amikor egy exponenciális képletben (pl. kamatos kamat $K_n = K_0 \\cdot q^n$ vagy radioaktív bomlás $m(t) = m_0 \\cdot 2^{-t/T}$) a kitevőt keresed, logaritmálással jutsz el a megoldáshoz. Fordítva, ha a képlet eleve logaritmusos (decibel, pH), akkor hatványozással (a definícióval) fejezed ki a keresett fizikai mennyiséget — és mindig ellenőrizd a mértékegységet!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $\\log_2(x + 3) + \\log_2(5 - x) = 4$ egyenlet értelmezési tartománya?',
        options: ['$]-3;\\ 5[$', '$[-3;\\ 5]$', '$]-\\infty;\\ -3[\\ \\cup\\ ]5;\\ +\\infty[$', '$]5;\\ +\\infty[$'],
        correct: 0,
        feedback: 'Mindkét argumentum pozitív kell legyen: $x + 3 > 0 \\Rightarrow x > -3$ és $5 - x > 0 \\Rightarrow x < 5$. A kettő metszete a $]-3;\\ 5[$ nyílt intervallum.',
      },
      {
        question: 'Egy oldat pH-ja $4$ (ahol $\\text{pH} = -\\lg[\\text{H}^+]$). Mennyi a $[\\text{H}^+]$ hidrogénion-koncentráció?',
        options: ['$40$', '$10^4$', '$10^{-4}$', '$-10^4$'],
        correct: 2,
        feedback: '$-\\lg[\\text{H}^+] = 4 \\implies \\lg[\\text{H}^+] = -4 \\implies [\\text{H}^+] = 10^{-4}$.',
      },
      {
        question: 'Hányszorosára nő a hangintenzitás ($I$), ha a hangintenzitás-szint $L = 10 \\cdot \\lg(I/I_0)$ értéke $20\\ \\text{dB}$-lel növekszik?',
        options: ['$2$-szeresére', '$20$-szorosára', '$100$-szorosára', '$1000$-szeresére'],
        correct: 2,
        feedback: 'Ha $L$ nő $20$-szal, akkor $\\lg(I/I_0)$ nő $20 / 10 = 2$-vel, tehát $I/I_0$ a $10^2 = 100$-szorosára nő.',
      },
    ],
  },

  // ── 6. Logaritmus-azonosságok alkalmazása egyenletekben (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Logaritmus-azonosságok alkalmazása egyenletekben' },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten az egyenletben gyakran **több azonos alapú logaritmus összege, különbsége vagy konstansszorosa** szerepel. A cél ilyenkor az, hogy a logaritmus-azonosságokkal **egyetlen logaritmussá vonjuk össze** az egyik (vagy mindkét) oldalt — de közben rendkívül óvatosnak kell lenni az értelmezési tartomány megváltozásával!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összeg, különbség és hatvány logaritmusa egyenletekben',
    body: `Az értelmezési tartományon ($a > 0, a \\ne 1$, és $u > 0, v > 0$):
$$
\\log_a u + \\log_a v = \\log_a(u \\cdot v)
$$
$$
\\log_a u - \\log_a v = \\log_a\\left(\\frac{u}{v}\\right)
$$
$$
k \\cdot \\log_a u = \\log_a(u^k) \\qquad (k \\in \\mathbb{R})
$$
**Stratégia:** Először a szorzótényezőket ($k$) vidd be kitevőbe, majd az összegeket szorzattá, a különbségeket hányadossá vond össze, végül alkalmazd a definíciót vagy az azonos alap elhagyását!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ExtraneousRootTrap />,
    caption: 'A szorzatba való összevonás bővíti az értelmezési tartományt: két negatív tényező szorzata pozitív, így hamis gyök jelenhet meg!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Miért keletkeznek hamis gyökök összevonáskor?',
    body: `Az alábbi átalakítások **nem ekvivalensek** a teljes $\\mathbb{R}$-en, mert **bővítik az értelmezési tartományt**:
- $\\log_a f(x) + \\log_a g(x) \\longrightarrow \\log_a(f(x) \\cdot g(x))$: az eredetiben $f(x) > 0$ ÉS $g(x) > 0$ kell, az összevontban viszont $f(x) < 0$ ÉS $g(x) < 0$ esetén is pozitív a szorzat!
- $\\log_a f(x) - \\log_a g(x) \\longrightarrow \\log_a\\dfrac{f(x)}{g(x)}$: ugyanez igaz a hányadosra is!
- $2\\log_a f(x) \\longrightarrow \\log_a(f(x)^2)$: az eredetiben $f(x) > 0$, az újban $f(x) \\ne 0$ (negatív is lehetne!).

**Következmény:** Az összevonás csak **következményegyenletet** ad — ezért **kötelező** az eredeti egyenlet kikötéseivel szűrni a gyököket!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Páros kitevő kiemelése: vigyázz az abszolút értékre!',
    body: `Fordított irányban éppen az ellenkező veszély leselkedik: a $\\log_2(x^2) = 4$ egyenlet értelmezési tartománya $x \\ne 0$ (mert negatív szám négyzete is pozitív!). Ha meggondolatlanul $2\\log_2 x = 4$-et írsz, akkor **elveszíted az $x = -4$ gyököt**! A pontos azonosság páros kitevőre:
$$
\\log_a(x^2) = 2\\log_a |x| \\qquad (x \\ne 0).
$$
Még egyszerűbb, ha a $\\log_2(x^2) = 4$ egyenletet rögtön definícióval oldod meg: $x^2 = 2^4 = 16 \\implies x_1 = 4, x_2 = -4$.`,
  },

  // ── 7. Másodfokúra vezető egyenletek: új ismeretlen bevezetése (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Másodfokúra vezető egyenletek: új ismeretlen bevezetése' },
  {
    type: 'text',
    levels: EMELT,
    body: `Gyakori emelt szintű típus, amikor az egyenletben ugyanannak a $\\log_a x$ kifejezésnek a **négyzete** (vagy reciproka, pl. $\\dfrac{1}{\\log_a x}$) és maga a $\\log_a x$ szerepel. Jelölésbeli megállapodás: $\\log_a^2 x = (\\log_a x)^2$ — ez **nem** azonos a $\\log_a(x^2) = 2\\log_a x$ kifejezéssel!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LogSubstitutionBox />,
    caption: 'Új ismeretlen (u = logₐ x) bevezetése: a negatív u gyök is érvényes, mert aᵘ minden valós u-ra pozitív!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Új ismeretlen bevezetése: u = logₐ x',
    body: `Az $A \\cdot \\log_a^2 x + B \\cdot \\log_a x + C = 0$ (vagy $\\log_a x + \\dfrac{B}{\\log_a x} = C$) típusú egyenleteknél:
1. Kikötés: $x > 0$ (ha $\\log_a x$ nevezőben is áll, akkor $\\log_a x \\ne 0 \\implies x \\ne 1$ is!).
2. Vezesd be az $u = \\log_a x$ új ismeretlent ($u \\in \\mathbb{R}$, **nincs előjelkikötés $u$-ra!**).
3. Oldd meg az $Au^2 + Bu + C = 0$ másodfokú egyenletet: megkapod $u_1$-et és $u_2$-t.
4. Írj vissza: $\\log_a x = u_1 \\implies x_1 = a^{u_1}$ és $\\log_a x = u_2 \\implies x_2 = a^{u_2}$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne dobd ki a negatív u gyököt!',
    body: `Az exponenciális egyenleteknél megszoktad, hogy $u = 2^x > 0$, ezért a negatív $u$ gyököt ki kell dobni. **Logaritmusos egyenletnél NE ess bele ebbe a reflexbe!** Ha $u = \\log_2 x = -1$, abból $x = 2^{-1} = \\dfrac{1}{2} > 0$, ami tökéletesen érvényes, pozitív gyök!`,
  },

  // ── 8. Különböző alapú logaritmusok: alapváltás (EMELT) ─────
  { type: 'section', levels: EMELT, title: 'Különböző alapú logaritmusok: alapváltás' },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha az egyenletben különböző alapú logaritmusok szerepelnek (például $\\log_2 x$ és $\\log_4 x$, vagy $\\log_3 x$ és $\\log_9 x$, esetleg $\\log_2 x$ és $\\log_x 2$), akkor az azonosságok csak **közös alapra hozás** után alkalmazhatók.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BaseChangeDiagram />,
    caption: 'Alapváltás hatványalapnál: a 4-es alapú logaritmus a 2-es alapú logaritmus fele, így a tagok egyszerűen összevonhatók.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Alapváltási képlet és hatványalap szabálya',
    body: `Tetszőleges $a, b > 0$ ($a, b \\ne 1$) és $x > 0$ esetén:
$$
\\log_b x = \\frac{\\log_a x}{\\log_a b}.
$$
Két rendkívül hasznos speciális eset:
- **Hatványalap:** $\\log_{a^k} x = \\dfrac{1}{k} \\cdot \\log_a x$ (pl. $\\log_4 x = \\dfrac{1}{2}\\log_2 x$, $\\log_{1/2} x = -\\log_2 x$, $\\log_{\\sqrt{3}} x = 2\\log_3 x$).
- **Reciprok alap–argumentum csere:** $\\log_x a = \\dfrac{1}{\\log_a x}$ ($x > 0, x \\ne 1, a > 0, a \\ne 1$).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Melyik alapot válaszd közös alapnak?',
    body: `Mindig a **legkisebb prímszám-alapot** érdemes választani (pl. $2, 4, 8, \\dfrac{1}{2}$ esetén a **$2$-est**; $3, 9, 27, \\sqrt{3}$ esetén a **$3$-ast**). Így minden nevező egész szám vagy egyszerű tört lesz, és nem jelennek meg négyzetgyökök az együtthatókban.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mennyi $\\log_9 x$ kifejezve $\\log_3 x$-szel ($x > 0$)?',
        options: ['$2\\log_3 x$', '$\\dfrac{1}{2}\\log_3 x$', '$\\dfrac{1}{3}\\log_3 x$', '$\\log_3 x - 2$'],
        correct: 1,
        feedback: 'Mivel $9 = 3^2$, a hatványalap szabálya szerint $\\log_9 x = \\dfrac{\\log_3 x}{\\log_3 9} = \\dfrac{1}{2}\\log_3 x$.',
      },
      {
        question: 'Mi a $\\log_2 x + \\log_4 x = 6$ egyenlet megoldása?',
        options: ['$x = 4$', '$x = 8$', '$x = 16$', '$x = 64$'],
        correct: 2,
        feedback: 'Kikötés: $x > 0$. Átírva: $\\log_2 x + \\dfrac{1}{2}\\log_2 x = 6 \\implies \\dfrac{3}{2}\\log_2 x = 6 \\implies \\log_2 x = 4 \\implies x = 2^4 = 16$. Ellenőrzés: $4 + 2 = 6$.',
      },
      {
        question: 'Hány valós megoldása van a $\\log_3^2 x - \\log_3 x - 6 = 0$ egyenletnek?',
        options: ['Egy megoldása ($x = 27$).', 'Két megoldása ($x = 27$ és $x = \\dfrac{1}{9}$).', 'Nincs megoldása.', 'Két megoldása ($x = 3$ és $x = -2$).'],
        correct: 1,
        feedback: '$u = \\log_3 x \\implies u^2 - u - 6 = 0 \\implies u_1 = 3, u_2 = -2$. Mindkettő érvényes: $x_1 = 3^3 = 27$ és $x_2 = 3^{-2} = \\dfrac{1}{9}$.',
      },
    ],
  },

  // ── 9. Logaritmusos egyenlőtlenségek: növekvő és csökkenő eset (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Logaritmusos egyenlőtlenségek: növekvő és csökkenő eset' },
  {
    type: 'text',
    levels: EMELT,
    body: `A logaritmusos egyenlőtlenségek megoldása pontosan két pilléren áll: a logaritmusfüggvény **monotonitásán** (marad vagy megfordul a relációjel?) és az **értelmezési tartománnyal való kötelező metszetképzésen**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LogInequalityMonotonicity />,
    caption: 'Az a > 1 alapú logaritmus szigorúan növekvő (a relációjel marad), míg a 0 < a < 1 alapú szigorúan csökkenő (a relációjel megfordul!).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Logaritmusos egyenlőtlenségek megoldása: a > 1 vs 0 < a < 1',
    body: `Legyen $c \\in \\mathbb{R}$, és az értelmezési tartomány $f(x) > 0$ (ill. $g(x) > 0$):
- **Ha $a > 1$ (szigorúan növekvő — a relációjel MARAD):**
  $$
  \\log_a f(x) < \\log_a g(x) \\iff 0 < f(x) < g(x), \\qquad \\log_a f(x) < c \\iff 0 < f(x) < a^c.
  $$
- **Ha $0 < a < 1$ (szigorúan csökkenő — a relációjel MEGFORDUL!):**
  $$
  \\log_a f(x) < \\log_a g(x) \\iff f(x) > g(x) > 0, \\qquad \\log_a f(x) < c \\iff f(x) > a^c.
  $$
Ugyanez igaz $\\le, >, \\ge$ relációjelekre is (a szigorú $> 0$ kikötés azonban $\\le$ és $\\ge$ esetén is **szigorú marad**, soha nem lehet $\\ge 0$!).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A kötelező alsó korlát: ne felejtsd el a > 0 kikötést!',
    body: `Amikor az egyenlőtlenség megoldása egy **felső korlátot** ad az argumentumra (például $f(x) < a^c$ vagy $f(x) \\le a^c$), az argumentum önmagában lemehetne $0$-ba vagy negatívba is! Ezért a végleges megoldáshalmaz **mindig az egyenlőtlenség és az értelmezési tartomány metszete**:
- $\\log_2 x < 3 \\iff 0 < x < 8$, vagyis $x \\in ]0;\\ 8[$ (NEM $]-\\infty;\\ 8[$!).
- $\\log_{1/2}(x - 1) \\ge -2 \\iff 0 < x - 1 \\le 4 \\iff 1 < x \\le 5$, vagyis $x \\in ]1;\\ 5]$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Írd le a kikötést rögtön az egyenlőtlenség mellé!',
    body: `A legbiztosabb módszer, ha a megoldás végén **számegyenesen** ábrázolod az értelmezési tartományt és a kapott rész-megoldáshalmazt, és a közös részt olvasod le. Végül tegyél próbát két számmal: eggyel a megoldáshalmaz belsejéből, eggyel pedig azon kívülről (pl. a kikötés határán túl)!`,
  },

  // ── 10. Ismeretlen a logaritmus alapjában (EMELT) ───────────
  { type: 'section', levels: EMELT, title: 'Ismeretlen a logaritmus alapjában' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin előfordulhat, hogy az ismeretlen a **logaritmus alapjában** szerepel, például $\\log_x(2x + 3) = 2$ vagy $\\log_2 x + \\log_x 2 = 2{,}5$. Ilyenkor az alapra vonatkozó **kettős kikötés** életmentő!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az alapra vonatkozó kettős kikötés: g(x) > 0 és g(x) ≠ 1',
    body: `A $\\log_{g(x)} f(x) = c$ egyenlet értelmezési tartománya három egyidejű feltételből áll:
$$
g(x) > 0, \\qquad g(x) \\ne 1 \\qquad \\text{és} \\qquad f(x) > 0.
$$
Ezen a halmazon a definíció ugyanúgy érvényes:
$$
\\log_{g(x)} f(x) = c \\iff (g(x))^c = f(x).
$$
**Vigyázat!** Ha a megoldás során olyan gyököt kapsz, amelyre $g(x) = 1$, azt **ki kell zárni** (mert $1$-es alapú logaritmus nem létezik)!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Alapváltás vagy definíció, ha az alapban van az x?',
    body: `- Ha egyetlen logaritmus áll az egyenletben (pl. $\\log_{x-1}(x + 5) = 2$), használd közvetlenül a **definíciót**: $(x - 1)^2 = x + 5$.
- Ha az $x$ egyszerre szerepel **alapban és argumentumban** is (pl. $\\log_2 x + 2\\log_x 2 = 3$), használd a **reciprok szabályt** ($\\log_x 2 = \\dfrac{1}{\\log_2 x}$), majd vezess be $u = \\log_2 x$ új ismeretlent ($x > 0, x \\ne 1$)!`,
  },

  // ── 11. Vegyes és paraméteres logaritmusos feladatok (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Vegyes és paraméteres logaritmusos feladatok' },
  {
    type: 'text',
    levels: EMELT,
    body: `A legnehezebb emelt szintű feladatokban az ismeretlen egyszerre szerepelhet **alapban és logaritmusos kitevőben** is (pl. $x^{\\lg x} = 100x$), vagy egy **paraméter** ($p, m$) befolyásolja a gyökök számát.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Logaritmálás mindkét oldalon: logaritmus a kitevőben',
    body: `Az $x^{\\log_a x} = b \\cdot x^k$ alakú egyenleteknél ($x > 0$):
1. Mivel mindkét oldal szigorúan pozitív, vegyük mindkét oldal **$a$ alapú logaritmusát**!
2. A hatvány logaritmusa szabállyal a kitevő előrehozható:
$$
\\log_a\\!\\left(x^{\\log_a x}\\right) = (\\log_a x) \\cdot (\\log_a x) = \\log_a^2 x.
$$
3. Így az egyenlet $u = \\log_a x$-re nézve **másodfokú egyenletté** alakul!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi a $\\log_2(x - 1) < 3$ egyenlőtlenség megoldáshalmaza?',
        options: ['$]-\\infty;\\ 9[$', '$]1;\\ 9[$', '$]1;\\ 7[$', '$]0;\\ 9[$'],
        correct: 1,
        feedback: 'Kikötés: $x - 1 > 0 \\Rightarrow x > 1$. Mivel $a = 2 > 1$, a relációjel marad: $x - 1 < 2^3 = 8 \\Rightarrow x < 9$. Metszet: $]1;\\ 9[$.',
      },
      {
        question: 'Mi a $\\log_{1/2}(x + 2) \\ge -1$ egyenlőtlenség megoldáshalmaza?',
        options: ['$[0;\\ +\\infty[$', '$]-2;\\ 0]$', '$]-2;\\ 0[$', '$]-\\infty;\\ 0]$'],
        correct: 1,
        feedback: 'Kikötés: $x + 2 > 0 \\Rightarrow x > -2$. Mivel $0 < \\dfrac{1}{2} < 1$, a jel **megfordul**: $x + 2 \\le \\left(\\dfrac{1}{2}\\right)^{-1} = 2 \\Rightarrow x \\le 0$. Metszet: $]-2;\\ 0]$.',
      },
      {
        question: 'Mi a $\\log_x 16 = 2$ egyenlet megoldáshalmaza?',
        options: ['$\\{-4;\\ 4\\}$', '$\\{4\\}$', '$\\{8\\}$', '$\\{256\\}$'],
        correct: 1,
        feedback: 'Kikötés az alapra: $x > 0$ és $x \\ne 1$. Definícióval $x^2 = 16 \\implies x = 4$ vagy $x = -4$. A $-4$ nem eleme az értelmezési tartománynak, így csak $x = 4$ megoldás.',
      },
      {
        question: 'Hány valós megoldása van a $\\log_2(x^2) = 6$ egyenletnek?',
        options: ['Egy ($x = 8$).', 'Kettő ($x = 8$ és $x = -8$).', 'Egy ($x = 3$).', 'Kettő ($x = 3$ és $x = -3$).'],
        correct: 1,
        feedback: 'Kikötés: $x^2 > 0 \\iff x \\ne 0$. Definícióval $x^2 = 2^6 = 64 \\implies x_1 = 8, x_2 = -8$. Mindkettő jó, mert $(-8)^2 = 64 > 0$!',
      },
    ],
  },

  // ── Összefoglalók + átvezetés ───────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Értelmezési tartomány (kikötés):** minden logaritmus argumentuma szigorúan pozitív ($> 0$); a kikötést mindig az **eredeti egyenletből** írd fel!',
      '**Definíció:** $\\log_a f(x) = c \\iff f(x) = a^c$ ($a > 0, a \\ne 1$). A jobb oldal ($c$) lehet **negatív vagy nulla is**!',
      '**Jelölések:** $\\lg x = \\log_{10} x$, $\\ln x = \\log_e x$.',
      '**Azonos alap:** $\\log_a f(x) = \\log_a g(x) \\iff f(x) = g(x)$ az értelmezési tartományon — itt **hamis gyök** is adódhat, ezért mindig ellenőrizz visszahelyettesítéssel!',
      'Szöveges feladatokban (decibel, pH, Richter-skála) rendezd a logaritmust egyedül az egyik oldalra, majd alkalmazd a definíciót.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      'Mindig a **4 arany lépést** kövesd: 1. Értelmezési tartomány (eredetiből!), 2. Megoldás, 3. Ellenőrzés, 4. Hamis gyök elvetése.',
      '**Azonosságokkal összevonás** ($\\log u + \\log v = \\log(uv)$) **bővíti az ÉT-t**, ezért hamis gyök keletkezhet; **páros kitevő kiemelése** ($\\log(x^2) = 2\\log|x|$) gyökvesztést okozhat, ha lehagyod az abszolút értéket!',
      '**Új ismeretlen ($u = \\log_a x$):** $u \\in \\mathbb{R}$, a negatív $u$ is érvényes pozitív $x = a^u$ gyököt ad! **Alapváltás:** $\\log_{a^k} x = \\dfrac{1}{k}\\log_a x$, $\\log_x a = \\dfrac{1}{\\log_a x}$.',
      '**Logaritmusos egyenlőtlenség:** $a > 1$ esetén a **relációjel marad**, $0 < a < 1$ esetén **megfordul** — és **mindig vedd a metszetet az értelmezési tartománnyal ($> 0$)**!',
      '**Ismeretlen az alapban:** hármas kikötés ($g(x) > 0, g(x) \\ne 1, f(x) > 0$). **$x^{\\log_a x}$ típus:** logaritmáld mindkét oldalt $a$ alapon!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 leggyakoribb érettségi hibát és a pontozott érettségi mintafeladatokat!',
  },
];
