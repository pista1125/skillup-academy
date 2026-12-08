import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsAndSqrtGraph,
  ExponentialFunctionsGraph,
  GraphicalEquationSolveGraph,
  InverseProportionHyperbolaGraph,
  LinearFunctionGraph,
  LogarithmFunctionsGraph,
  QuadraticParabolaGraph,
  TrigonometricFunctionsGraph,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.2 Alapfüggvények és grafikonjuk – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const alapfuggvenyekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten az alapfüggvények felismerése, ábrázolása és tulajdonságaik leolvasása **minden feladatsorban biztos pontforrás**: az I. részben gyakori a $2$–$4$ pontos grafikon-párosítás, meredekség- vagy csúcspont-leolvasás és zérushely-meghatározás, a II. részben pedig az **egyenletek grafikus megoldása**, illetve szöveges modellezés (lineáris költségfüggvény, parabolikus pálya, exponenciális növekedés/bomlás). A biztos megoldáshoz mind a $7$ középszintű alapfüggvénynél fejből kell tudni a **görbe alakját, a kitüntetett pontokat, az értelmezési tartományt és az értékkészletet**.`,
    typicalTasks: [
      'Olvassa le a megadott egyenes grafikonjáról a lineáris függvény hozzárendelési szabályát ($f(x) = mx + b$)!',
      'Adja meg az $f(x) = (x - 2)^2 - 3$ másodfokú függvény csúcspontját, értékkészletét és zérushelyeit!',
      'Ábrázolja közös koordinátarendszerben az $f(x) = 2^x$ és $g(x) = 5 - x$ függvényeket, és olvassa le a $2^x = 5 - x$ egyenlet megoldását!',
      'Párosítsa a megadott négy grafikont a hozzárendelési szabályokkal ($\\sqrt{x}$, $|x|$, $\\frac{2}{x}$, $\\log_2 x$)!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapfüggvényeken túl kiemelt szerepet kapnak a **trigonometrikus függvények** ($\\sin x$, $\\cos x$, $\\tan x$, $\\cot x$) radiánban megadott grafikonjai és periódusai, a **logaritmus- és exponenciális függvény** részletes tulajdonságai (aszimptoták, alapfüggő monotonitás, növekedési sebesség), a **köbfüggvény** ($x^3$) és a **törtlineáris függvények**, valamint az **egyenlőtlenségek grafikus megoldása** több görbe viszonyából.`,
    typicalTasks: [
      'Ábrázolja a $[0; 2\\pi]$ intervallumon a $\\sin x$ és $\\cos x$ függvényeket, és adja meg, mely $x$-ekre teljesül $\\sin x > \\cos x$!',
      'Határozza meg az $f(x) = \\frac{2x + 1}{x - 1}$ törtlineáris függvény értelmezési tartományát, aszimptotáit és értékkészletét!',
      'Oldja meg grafikusan a $\\log_2 x \\le 3 - x$ egyenlőtlenséget az értelmezési tartomány figyelembevételével!',
      'Vizsgálja meg az $f(x) = \\tan x$ függvényt: értelmezési tartomány, periódus, zérushelyek, aszimptoták és monotonitás!',
    ],
  },
  {
    type: 'text',
    body: `Az érettségi függvényfeladatainak túlnyomó többsége néhány **alapfüggvényre** épül. Ha ezek grafikonját és alapvető tulajdonságait (értelmezési tartomány, értékkészlet, fix pontok, monotonitás, aszimptoták) biztosan ismered, akkor a transzformált függvényeket és a grafikus egyenletmegoldásokat is másodpercek alatt átlátod.`,
  },

  // ── 1. Lineáris függvény ──
  { type: 'section', title: 'Lineáris függvény: meredekség és tengelymetszet' },
  {
    type: 'definition',
    term: 'Lineáris függvény',
    body: `Az $f : \\mathbb{R} \\to \\mathbb{R},\\quad f(x) = m \\cdot x + b$ ($m, b \\in \\mathbb{R}$) hozzárendelést **lineáris függvénynek** nevezzük. Grafikonja **egyenes**, amelyet két különböző pontja egyértelműen meghatároz.
- $m$ az egyenes **meredeksége** (iránytangense): megmutatja, mennyivel változik az $y$-érték, ha $x$ eggyel nő.
- $b$ az **$y$-tengelymetszet**: a grafikon a $(0; b)$ pontban metszi az $y$-tengelyt.`,
  },
  {
    type: 'rule',
    title: 'Meredekség kiszámítása két pontból és a monotonitás',
    body: `Ha az egyenes átmegy a $P_1(x_1; y_1)$ és $P_2(x_2; y_2)$ pontokon ($x_1 \\ne x_2$), akkor meredeksége:

$$
m = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}
$$

- Ha $m > 0$, a függvény **szigorúan monoton növő** (az egyenes balról jobbra emelkedik), $R_f = \\mathbb{R}$.
- Ha $m < 0$, a függvény **szigorúan monoton csökkenő** (balról jobbra süllyed), $R_f = \\mathbb{R}$.
- Ha $m = 0$, **konstans (állandó)** függvény: $f(x) = b$, grafikonja vízszintes egyenes, $R_f = \\{b\\}$.
- Ha $m \\ne 0$, az egyetlen **zérushely** ($f(x) = 0$): $x_0 = -\\dfrac{b}{m}$.`,
  },
  {
    type: 'figure',
    figure: <LinearFunctionGraph />,
    caption: 'A lineáris függvény grafikonja: a meredekséget a derékszögű lépcsőből (Δy / Δx), a b értéket az y-tengelymetszetből olvassuk le.',
  },
  {
    type: 'tip',
    title: 'Gyors leolvasás rácspontokról',
    body: `Grafikonról való képletfelírásnál először olvasd le az **$y$-tengelymetszetet** ($b = f(0)$), majd keress egy másik **pontos rácspontot** az egyenesen! Lépj jobbra $\\Delta x$-et, majd fel ($+$) vagy le ($-$) $\\Delta y$-t — vigyázz, mindig **függőleges osztva vízszintessel** ($\\Delta y / \\Delta x$)!`,
  },

  // ── 2. Abszolútérték- és négyzetgyökfüggvény ──
  { type: 'section', title: 'Abszolútérték- és négyzetgyökfüggvény' },
  {
    type: 'rule',
    title: 'Abszolútérték-függvény: f(x) = |x|',
    body: `Az abszolútérték-függvény hozzárendelése szakaszonként lineáris:

$$
f(x) = |x| = \\begin{cases} x, & \\text{ha } x \\ge 0 \\\\ -x, & \\text{ha } x < 0 \\end{cases}
$$

- **Értelmezési tartomány:** $D_f = \\mathbb{R}$.
- **Értékkészlet:** $R_f = [0; \\infty)$ (soha nem negatív).
- **Grafikon:** **V-alakú** töröttvonal, csúcspontja az origó $(0; 0)$, az $y$-tengelyre szimmetrikus (páros függvény).
- **Monotonitás és szélsőérték:** $(-\\infty; 0]$-n szigorúan csökkenő, $[0; \\infty)$-en szigorúan növő; **minimuma** $x = 0$ helyen van, értéke $0$.`,
  },
  {
    type: 'rule',
    title: 'Négyzetgyökfüggvény: g(x) = √x',
    body: `A valós számok halmazán csak nemnegatív számból vonhatunk négyzetgyököt, és a négyzetgyök értéke definíció szerint nemnegatív:

- **Értelmezési tartomány:** $D_g = [0; \\infty)$.
- **Értékkészlet:** $R_g = [0; \\infty)$.
- **Grafikon:** az origóból induló, egyre laposodó **félparabola** (az $y = x^2,\\ x \\ge 0$ görbe tükörképe az $y = x$ egyenesre).
- **Kitüntetett rácspontok:** $(0; 0)$, $(1; 1)$, $(4; 2)$, $(9; 3)$.
- **Monotonitás és szélsőérték:** teljes értelmezési tartományán **szigorúan monoton növő**; **minimuma** $x = 0$ helyen van, értéke $0$, maximuma nincs.`,
  },
  {
    type: 'figure',
    figure: <AbsAndSqrtGraph />,
    caption: 'Balra a V-alakú abszolútérték-függvény, jobbra az origóból induló négyzetgyökfüggvény grafikonja.',
  },
  {
    type: 'tip',
    title: 'Rácspontok a négyzetgyökhöz',
    body: `A $g(x) = \\sqrt{x}$ pontos ábrázolásához mindig **négyzetszámokat** ($x = 0, 1, 4, 9$) válassz! Így az $y$-koordináták pontos egész számok ($0, 1, 2, 3$) lesznek.`,
  },

  // ── 3. Másodfokú függvény ──
  { type: 'section', title: 'Másodfokú függvény és a parabola' },
  {
    type: 'definition',
    term: 'Másodfokú függvény',
    body: `Az $f : \\mathbb{R} \\to \\mathbb{R},\\quad f(x) = a x^2 + b x + c$ ($a, b, c \\in \\mathbb{R},\\ a \\ne 0$) függvényt **másodfokú függvénynek** nevezzük. Grafikonja **parabola**, amely tengelyesen szimmetrikus a csúcspontján átmenő függőleges egyenesre.`,
  },
  {
    type: 'rule',
    title: 'Csúcspont, nyílásirány, értékkészlet és zérushelyek',
    body: `Teljes négyzetté kiegészítéssel a másodfokú függvény **kanonikus (csúcsponti) alakja**:

$$
f(x) = a(x - u)^2 + v, \\qquad \\text{ahol } u = -\\frac{b}{2a}, \\quad v = f(u)
$$

- **Csúcspont:** $V(u; v)$, **szimmetriatengely:** $x = u$.
- **Nyílásirány ($a$ előjele):**
  - Ha $a > 0$: a parabola **felfelé nyílik**, $V(u; v)$ a **minimumpont**, $R_f = [v; \\infty)$.
  - Ha $a < 0$: a parabola **lefelé nyílik**, $V(u; v)$ a **maximumpont**, $R_f = (-\\infty; v]$.
- **$y$-tengelymetszet:** $(0; c)$.
- **Zérushelyek száma** a $D = b^2 - 4ac$ diszkriminánstól függ: $D > 0$ esetén $2$, $D = 0$ esetén $1$ (érinti az $x$-tengelyt), $D < 0$ esetén $0$ zérushely van.`,
  },
  {
    type: 'figure',
    figure: <QuadraticParabolaGraph />,
    caption: 'A főegyüttható (a) előjele dönti el, hogy a parabola felfelé (minimum) vagy lefelé (maximum) nyílik.',
  },
  {
    type: 'tip',
    title: 'Az 1–3–5 lépésszabály (a = 1 esetén)',
    body: `Ha $a = 1$ (pl. $f(x) = (x - u)^2 + v$), a csúcsponttól jobbra és balra $1$ egységet lépve $y$ értéke $1$-gyel, a következő $1$ egységnél $3$-mal, majd $5$-tel nő ($1^2 = 1,\\ 2^2 = 4,\\ 3^2 = 9$). Ha az együttható $a$, ezeket a függőleges lépéseket egyszerűen szorozd meg $a$-val!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik pontban metszi az $y$-tengelyt az $f(x) = -3x + 5$ lineáris függvény?',
        options: ['$(0; -3)$', '$(0; 5)$', '$(5; 0)$', '$(-3; 5)$'],
        correct: 1,
        feedback: 'Az $y$-tengelymetszetet $x = 0$ behelyettesítésével kapjuk: $f(0) = 5$, tehát $(0; 5)$.',
      },
      {
        question: 'Mi az $f(x) = -(x + 2)^2 + 7$ másodfokú függvény értékkészlete?',
        options: ['$[7; \\infty)$', '$(-\\infty; 7]$', '$[-2; \\infty)$', '$(-\\infty; -2]$'],
        correct: 1,
        feedback: 'Mivel $a = -1 < 0$, a parabola lefelé nyílik, maximuma a csúcspont $y$-koordinátája ($7$), így $R_f = (-\\infty; 7]$.',
      },
      {
        question: 'Melyik állítás igaz a $g(x) = \\sqrt{x}$ függvényre?',
        options: [
          'Értelmezési tartománya $\\mathbb{R}$.',
          'Grafikonja áthalad a $(-4; 2)$ ponton.',
          'A $[0; \\infty)$ tartományon szigorúan monoton növő.',
          'Maximuma $0$ az $x = 0$ helyen.',
        ],
        correct: 2,
        feedback: 'A $\\sqrt{x}$ csak $x \\ge 0$ esetén értelmezett, minimuma $0$, és teljes értelmezési tartományán szigorúan növő.',
      },
    ],
  },

  // ── 4. Fordított arányosság és hiperbola ──
  { type: 'section', title: 'Fordított arányosság és hiperbola' },
  {
    type: 'rule',
    title: 'A c/x függvény tulajdonságai',
    body: `Az $f(x) = \\dfrac{c}{x}$ ($c \\in \\mathbb{R},\\ c \\ne 0$) függvény a **fordított arányosság** függvénye, grafikonja kétágú **hiperbola**:

- **Értelmezési tartomány:** $D_f = \\mathbb{R} \\setminus \\{0\\}$ (nullával nem osztunk!).
- **Értékkészlet:** $R_f = \\mathbb{R} \\setminus \\{0\\}$ (tört csak akkor nulla, ha a számlálója nulla, de $c \\ne 0$).
- **Aszimptoták:** az $x = 0$ ($y$-tengely) függőleges és az $y = 0$ ($x$-tengely) vízszintes egyenes — a görbe ezekhez egyre közelebb simul, de soha nem metszi őket.
- **Síknegyedek és monotonitás:**
  - Ha $c > 0$: az I. és III. síknegyedben halad; mindkét ágon külön-külön **szigorúan csökkenő**.
  - Ha $c < 0$: a II. és IV. síknegyedben halad; mindkét ágon külön-külön **szigorúan növő**.
- **Szimmetria és zérushely:** az origóra középpontosan szimmetrikus (páratlan függvény); **zérushelye és szélsőértéke nincs**.`,
  },
  {
    type: 'figure',
    figure: <InverseProportionHyperbolaGraph />,
    caption: 'A fordított arányosság hiperbolája: mindkét koordinátatengely aszimptota, a görbe sosem metszi őket.',
  },
  {
    type: 'tip',
    title: 'Vigyázz a monotonitás megfogalmazására!',
    body: `Az $f(x) = \\dfrac{1}{x}$ függvény **nem** szigorúan csökkenő a teljes $\\mathbb{R} \\setminus \\{0\\}$ halmazon (hiszen $f(-1) = -1 < 1 = f(1)$)! Helyesen: a $(-\\infty; 0)$ és a $(0; \\infty)$ intervallumokon **külön-külön** szigorúan csökkenő.`,
  },

  // ── 5. Exponenciális függvény ──
  { type: 'section', title: 'Exponenciális függvény' },
  {
    type: 'definition',
    term: 'Exponenciális függvény',
    body: `Az $f : \\mathbb{R} \\to \\mathbb{R},\\quad f(x) = a^x$ ($a > 0,\\ a \\ne 1$) függvényt **$a$ alapú exponenciális függvénynek** nevezzük. A változó a **kitevőben** áll.`,
  },
  {
    type: 'rule',
    title: 'Az exponenciális függvény fő jellemzői',
    body: `Minden $a > 0,\\ a \\ne 1$ alapra:

- **Értelmezési tartomány:** $D_f = \\mathbb{R}$.
- **Értékkészlet:** $R_f = (0; \\infty)$ — a hatványérték **mindig szigorúan pozitív** ($a^x > 0$).
- **Közös fix pont:** minden exponenciális alapfüggvény átmegy a **$(0; 1)$** ponton, mert $a^0 = 1$.
- **Monotonitás az alaptól függően:**
  - Ha $a > 1$ (pl. $2^x,\\ 10^x,\\ e^x$): **szigorúan monoton növő**.
  - Ha $0 < a < 1$ (pl. $(1/2)^x,\\ 0{,}8^x$): **szigorúan monoton csökkenő**.
- **Aszimptota és zérushely:** az $x$-tengely ($y = 0$) vízszintes aszimptota; **zérushelye és szélsőértéke nincs**.`,
  },
  {
    type: 'figure',
    figure: <ExponentialFunctionsGraph />,
    caption: 'A 2ˣ (a > 1, növő) és a (1/2)ˣ (0 < a < 1, csökkenő) görbék közös pontja a (0; 1), és az y-tengelyre tükörképei egymásnak.',
  },
  {
    type: 'tip',
    title: 'Hogyan ne keverd össze a (0; 1) és (1; 0) fix pontokat?',
    body: `Mindig próbáld ki fejben $x = 0$-t! Az exponenciálisnál $a^0 = 1 \\Rightarrow (0; 1)$. A logaritmusnál $x = 0$ nem is megengedett, ott $x = 1$-re $\\log_a 1 = 0 \\Rightarrow (1; 0)$.`,
  },

  // ── 6. Logaritmusfüggvény ──
  { type: 'section', title: 'Logaritmusfüggvény' },
  {
    type: 'definition',
    term: 'Logaritmusfüggvény',
    body: `Az $f : (0; \\infty) \\to \\mathbb{R},\\quad f(x) = \\log_a x$ ($a > 0,\\ a \\ne 1$) függvényt **$a$ alapú logaritmusfüggvénynek** nevezzük. Ez az $a^x$ exponenciális függvény inverze: $y = \\log_a x \\iff a^y = x$.`,
  },
  {
    type: 'rule',
    title: 'A logaritmusfüggvény fő jellemzői',
    body: `Mivel az exponenciális függvény tükörképe az $y = x$ egyenesre, az értelmezési tartomány és az értékkészlet **felcserélődik**:

- **Értelmezési tartomány:** $D_f = (0; \\infty)$ (csak pozitív számnak van logaritmusa!).
- **Értékkészlet:** $R_f = \\mathbb{R}$ (bármilyen valós értéket felvesz).
- **Közös fix pont (és egyetlen zérushely):** az **$(1; 0)$** pont, mert $\\log_a 1 = 0$. Továbbá $\\log_a a = 1$, tehát az $(a; 1)$ pont is rajta van a grafikonon.
- **Monotonitás:**
  - Ha $a > 1$ (pl. $\\log_2 x,\\ \\lg x,\\ \\ln x$): **szigorúan monoton növő**.
  - Ha $0 < a < 1$ (pl. $\\log_{1/2} x$): **szigorúan monoton csökkenő**.
- **Aszimptota:** az $y$-tengely ($x = 0$) függőleges aszimptota; szélsőértéke nincs.`,
  },
  {
    type: 'figure',
    figure: <LogarithmFunctionsGraph />,
    caption: 'A log₂ x és log₁/₂ x grafikonok közös pontja az (1; 0) zérushely, függőleges aszimptotájuk az y-tengely.',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik ponton megy át MINDEN $f(x) = a^x$ ($a > 0, a \\ne 1$) exponenciális függvény grafikonja?',
        options: ['$(1; 0)$', '$(0; 1)$', '$(0; 0)$', '$(1; 1)$'],
        correct: 1,
        feedback: 'Minden nem nulla alap $0$-adik hatványa $1$: $a^0 = 1$, így a $(0; 1)$ pont minden exponenciális alapfüggvényen rajta van.',
      },
      {
        question: 'Milyen monotonitású az $f(x) = \\log_{0{,}5} x$ függvény a $(0; \\infty)$ tartományon?',
        options: ['Szigorúan növő', 'Szigorúan csökkenő', 'Konstans', 'Előbb csökken, majd nő'],
        correct: 1,
        feedback: 'Mivel az alap $0 < 0{,}5 < 1$, a logaritmusfüggvény a teljes $(0; \\infty)$ értelmezési tartományon szigorúan csökkenő.',
      },
      {
        question: 'Melyik egyenes aszimptotája az $f(x) = \\log_2 x$ függvény grafikonjának?',
        options: ['Az $x$-tengely ($y = 0$)', 'Az $y$-tengely ($x = 0$)', 'Az $x = 1$ egyenes', 'Az $y = 1$ egyenes'],
        correct: 1,
        feedback: 'Ahogy $x \\to 0^+$, úgy $\\log_2 x \\to -\\infty$, tehát az $x = 0$ ($y$-tengely) a függőleges aszimptota.',
      },
    ],
  },

  // ── 7. Grafikonról leolvasás és grafikus egyenletmegoldás ──
  { type: 'section', title: 'Grafikonról leolvasás és egyenletek grafikus megoldása' },
  {
    type: 'rule',
    title: 'Egyenlet grafikus megoldásának 3 lépése',
    body: `Az $f(x) = g(x)$ egyenlet megoldása grafikus módszerrel:

1. **Ábrázolás:** Rajzold fel az $y = f(x)$ és az $y = g(x)$ függvények grafikonját **közös koordinátarendszerben** (pontos rácspontokkal)!
2. **Metszéspontok keresése:** Olvasd le a két grafikon közös pontjait: $P_1(x_1; y_1),\\ P_2(x_2; y_2), \\dots$
3. **Megoldás kiírása és ellenőrzés:** Az egyenlet megoldásai a metszéspontok **$x$-koordinátái** ($x_1, x_2, \\dots$). Mindig **helyettesítsd vissza** az eredeti egyenletbe, hogy igazold a pontosságot!

Speciális eset: az $f(x) = c$ egyenlet megoldásait az $y = f(x)$ görbe és az $y = c$ vízszintes egyenes metszéspontjainak $x$-koordinátái adják; az $f(x) = 0$ egyenlet megoldásai a **zérushelyek** (az $x$-tengelymetszetek).`,
  },
  {
    type: 'figure',
    figure: <GraphicalEquationSolveGraph />,
    caption: 'Az x² − 2 = x egyenlet megoldásai a parabola és az egyenes metszéspontjainak x-koordinátái: x₁ = −1 és x₂ = 2.',
  },
  {
    type: 'tip',
    title: 'Mikor hasznos a grafikus megoldás érettségin?',
    body: `Vegyes típusú egyenleteknél (pl. $2^x = 5 - x$ vagy $\\log_2 x = 3 - x$) nincs egyszerű algebrai képlet. Ha az egyik függvény **szigorúan növő**, a másik **szigorúan csökkenő**, akkor legfeljebb **egy** metszéspont létezhet — így ha egy szép egész számot találsz (és behelyettesítéssel igazolod), a monotonitásra hivatkozva teljes pontot kapsz az egyértelműségre is!`,
  },

  // ── 8. Trigonometrikus függvények (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Trigonometrikus függvények grafikonja és tulajdonságai' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szinusz- és koszinuszfüggvény: sin x és cos x',
    body: `A szögelfordulást **radiánban** mérjük ($180^\\circ = \\pi$, $90^\\circ = \\frac{\\pi}{2}$, $360^\\circ = 2\\pi$):

- **Értelmezési tartomány:** mindkettőnél $D = \\mathbb{R}$.
- **Értékkészlet:** mindkettőnél $R = [-1; 1]$ (alulról $-1$, felülről $1$ korlátos).
- **Legkisebb pozitív periódus:** $T = 2\\pi$ (minden $2\\pi$ lépés után ismétlődik a hullám).
- **Paritás:** $\\sin(-x) = -\\sin x$ (**páratlan**, origóra szimmetrikus); $\\cos(-x) = \\cos x$ (**páros**, $y$-tengelyre szimmetrikus).
- **Zérushelyek ($k \\in \\mathbb{Z}$):**
  - $\\sin x = 0 \\iff x = k \\cdot \\pi$
  - $\\cos x = 0 \\iff x = \\dfrac{\\pi}{2} + k \\cdot \\pi$
- **Szélsőértékek ($k \\in \\mathbb{Z}$):** $\\sin x$ maximuma $1$ ($\\frac{\\pi}{2} + 2k\\pi$), minimuma $-1$ ($-\\frac{\\pi}{2} + 2k\\pi$); $\\cos x$ maximuma $1$ ($2k\\pi$), minimuma $-1$ ($\\pi + 2k\\pi$).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tangens- és kotangensfüggvény: tan x és cot x',
    body: `A tangens $\\tan x = \\dfrac{\\sin x}{\\cos x}$ és a kotangens $\\cot x = \\dfrac{\\cos x}{\\sin x}$ hányadosfüggvények, ezért a nevező zérushelyeinél **függőleges aszimptotájuk** van:

- **Tangens ($\\tan x$):**
  - $D = \\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$, $R = \\mathbb{R}$ (nem korlátos).
  - **Periódus:** $T = \\pi$ (vigyázat: nem $2\\pi$!).
  - **Zérushelyek:** $x = k\\pi$; minden $\\left(-\\frac{\\pi}{2} + k\\pi;\\ \\frac{\\pi}{2} + k\\pi\\right)$ ágon **szigorúan növő**, **páratlan**.
- **Kotangens ($\\cot x$):**
  - $D = \\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$, $R = \\mathbb{R}$, **periódus:** $T = \\pi$.
  - **Zérushelyek:** $x = \\dfrac{\\pi}{2} + k\\pi$; minden $(k\\pi; (k+1)\\pi)$ ágon **szigorúan csökkenő**, **páratlan**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TrigonometricFunctionsGraph />,
    caption: 'A sin x és cos x hullámok 2π periódusúak és [−1; 1] között mozognak; a tan x π periódusú, függőleges aszimptotái a π/2 + kπ helyeken vannak.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A koszinusz csak eltolt szinusz',
    body: `Mivel $\\cos x = \\sin\\left(x + \\dfrac{\\pi}{2}\\right)$, a koszinusz görbéjét megkapod, ha a szinuszgörbét $\\dfrac{\\pi}{2}$-vel **balra** tolod. Ezért $\\cos 0 = 1$, míg $\\sin 0 = 0$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mennyi az $f(x) = \\tan x$ függvény legkisebb pozitív periódusa?',
        options: ['$\\dfrac{\\pi}{2}$', '$\\pi$', '$2\\pi$', 'Nem periodikus'],
        correct: 1,
        feedback: 'A tangens és a kotangens legkisebb pozitív periódusa $\\pi$, míg a szinuszé és a koszinuszé $2\\pi$.',
      },
      {
        question: 'Melyik $x$ értékre NEM értelmezett a $\\cot x$ függvény?',
        options: ['$x = \\dfrac{\\pi}{2}$', '$x = \\dfrac{\\pi}{4}$', '$x = \\pi$', '$x = \\dfrac{3\\pi}{2}$'],
        correct: 2,
        feedback: 'Mivel $\\cot x = \\frac{\\cos x}{\\sin x}$, ott nincs értelmezve, ahol $\\sin x = 0$, azaz $x = k\\pi$ (így $x = \\pi$ is kizárt).',
      },
      {
        question: 'Melyik állítás hamis a $\\cos x$ függvényre?',
        options: [
          'Páros függvény.',
          'Értékkészlete $[-1; 1]$.',
          'Zérushelyei $x = k\\pi$ ($k \\in \\mathbb{Z}$).',
          'Periódusa $2\\pi$.',
        ],
        correct: 2,
        feedback: 'A $\\cos x$ zérushelyei $x = \\frac{\\pi}{2} + k\\pi$; a $k\\pi$ helyeken $\\cos(k\\pi) = (-1)^k = \\pm 1$.',
      },
    ],
  },

  // ── 9. Exponenciális és logaritmusfüggvény mélyebb vizsgálata (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Exponenciális és logaritmusfüggvény mélyebb vizsgálata' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Alapfüggő meredekség, konvexitás és aszimptotikus viselkedés',
    body: `Emelt szinten az alapok összehasonlítását és az eltolások hatását is magabiztosan kell kezelni:

- **Két különböző alap összehasonlítása ($a > b > 1$):**
  - Az exponenciálisnál: $x > 0$ esetén $a^x > b^x$, de $x < 0$ esetén **fordul**: $a^x < b^x$ (a $(0; 1)$ pontban metszik egymást).
  - A logaritmusnál: $x > 1$ esetén $\\log_a x < \\log_b x$ (nagyobb alap lassabban nő!), míg $0 < x < 1$ esetén $\\log_a x > \\log_b x$ (az $(1; 0)$ pontban metszik egymást).
- **Konvexitás:** $a^x$ minden $a > 0,\\ a \\ne 1$ esetén **alulról konvex**; $\\log_a x$ $a > 1$ esetén **alulról konkáv**, $0 < a < 1$ esetén **alulról konvex**.
- **Eltolt aszimptoták:**
  - $f(x) = a^{x - u} + v$ vízszintes aszimptotája $y = v$, értékkészlete $(v; \\infty)$ (ha a szorzó pozitív).
  - $g(x) = \\log_a(x - u) + v$ értelmezési tartománya $(u; \\infty)$, függőleges aszimptotája $x = u$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Természetes alap (e) és növekedési hierarchia',
    body: `Az $e \\approx 2{,}718$ alapú $e^x$ és $\\ln x = \\log_e x$ függvények pontosan ugyanúgy viselkednek, mint a $2^x$ és $\\log_2 x$, csak $2 < e < 3$ miatt $e^x$ gyorsabban nő $2^x$-nél. Nagy $x$-ekre érvényes a hierarchia: $\\log_a x \\ll x^n \\ll b^x$ ($a, b > 1,\\ n > 0$).`,
  },

  // ── 10. Köbfüggvény (x³) és törtlineáris függvények (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Köbfüggvény (x³) és törtlineáris függvények' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A köbfüggvény: f(x) = x³',
    body: `Az $f(x) = x^3$ a legegyszerűbb páratlan hatványfüggvény:

- **Értelmezési tartomány és értékkészlet:** $D_f = \\mathbb{R},\\ R_f = \\mathbb{R}$.
- **Monotonitás:** a teljes $\\mathbb{R}$-en **szigorúan monoton növő**, szélsőértéke nincs!
- **Paritás és zérushely:** **páratlan** ($f(-x) = -f(x)$), origóra szimmetrikus; egyetlen zérushelye $x = 0$, ahol az érintője vízszintes (inflexiós pont).
- **Kitüntetett pontok:** $(-2; -8),\\ (-1; -1),\\ (0; 0),\\ (1; 1),\\ (2; 8)$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Törtlineáris függvény és aszimptotái',
    body: `Az $f(x) = \\dfrac{ax + b}{cx + d}$ ($c \\ne 0,\\ ad - bc \\ne 0$) függvény grafikonja **eltolt hiperbola**. Polinomosztással (vagy átalakítással) a

$$
f(x) = \\frac{k}{x - u} + v
$$

alakra hozható, amiből azonnal leolvasható minden jellemző:
- **Értelmezési tartomány:** $D_f = \\mathbb{R} \\setminus \\{u\\}$ (ahol a nevező $0$: $u = -\\frac{d}{c}$).
- **Függőleges aszimptota:** $x = u$.
- **Vízszintes aszimptota:** $y = v$ (az eredeti alakból gyorsan: $v = \\frac{a}{c}$).
- **Értékkészlet:** $R_f = \\mathbb{R} \\setminus \\{v\\}$.
- **Szimmetriaközéppont:** $K(u; v)$.`,
  },

  // ── 11. Egyenlőtlenségek grafikus megoldása (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Egyenlőtlenségek grafikus megoldása' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Melyik görbe van feljebb?',
    body: `Az $f(x) > g(x)$ (vagy $\\ge, <, \\le$) egyenlőtlenség grafikus megoldása:

1. **Értelmezési tartomány:** Először határozd meg a közös értelmezési tartományt ($D_f \\cap D_g$)! A megoldáshalmaz csak ennek részhalmaza lehet (pl. $\\log_2 x$ esetén $x > 0$, $\\sqrt{x}$ esetén $x \\ge 0$).
2. **Határpontok:** Keresd meg az $f(x) = g(x)$ egyenlet megoldásait (metszéspontok $x$-koordinátái), valamint az esetleges szakadási helyeket (aszimptoták).
3. **Intervallumok leolvasása:** Az $f(x) > g(x)$ ott teljesül, ahol az **$f$ grafikonja az $y$-tengely irányában feljebb (fölötte)** halad, mint a $g$ grafikonja.
4. **Végpontok ellenőrzése:** Szigorú egyenlőtlenségnél ($<, >$) a metszéspontok **kimaradnak** (nyílt intervallum), megengedőnél ($\\le, \\ge$) **beletartoznak** (zárt intervallum — kivéve az értelmezési tartományból kizárt pontokat!).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Aszimptotánál mindig figyelj az előjelváltásra!',
    body: `Ha például a $\\dfrac{1}{x} < 1$ egyenlőtlenséget oldod meg grafikusan, ne felejtsd el a negatív ágat! $x < 0$ esetén $\\dfrac{1}{x}$ negatív, tehát végig az $y = 1$ egyenes alatt halad, így a megoldás $(-\\infty; 0) \\cup (1; \\infty)$, nem csak $(1; \\infty)$!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi az $f(x) = \\dfrac{3x + 1}{x - 2}$ törtlineáris függvény vízszintes aszimptotája?',
        options: ['$y = 2$', '$y = 3$', '$y = -\\dfrac{1}{2}$', '$y = 1$'],
        correct: 1,
        feedback: 'Átalakítva $f(x) = \\frac{3(x - 2) + 7}{x - 2} = 3 + \\frac{7}{x - 2}$, tehát a vízszintes aszimptota $y = 3$ (a főegyütthatók hányadosa: $3/1$).',
      },
      {
        question: 'Melyik függvény értéke nagyobb $x = 0{,}5$ helyen: $f(x) = \\log_2 x$ vagy $g(x) = \\log_3 x$?',
        options: ['$\\log_2(0{,}5)$ a nagyobb', '$\\log_3(0{,}5)$ a nagyobb', 'Egyenlőek', 'Egyik sem értelmezett'],
        correct: 1,
        feedback: '$\\log_2(0{,}5) = -1$, míg $3^{-1} = \\frac{1}{3} < 0{,}5 < 1 = 3^0$, tehát $-1 < \\log_3(0{,}5) < 0$. A $(0; 1)$ intervallumon a nagyobb alapú logaritmus van feljebb!',
      },
      {
        question: 'Mely $x \\in \\mathbb{R}$ értékekre teljesül a $\\dfrac{2}{x} \\ge 1$ egyenlőtlenség?',
        options: ['$x \\le 2$', '$0 < x \\le 2$', '$x \\ge 2$', '$(-\\infty; 0) \\cup [2; \\infty)$'],
        correct: 1,
        feedback: 'A $\\frac{2}{x}$ görbe $x < 0$ esetén negatív (tehát $< 1$), míg $x > 0$ esetén pontosan a $(0; 2]$ intervallumon van az $y = 1$ egyenes fölött vagy rajta.',
      },
      {
        question: 'Hány szélsőértéke van az $f(x) = x^3$ köbfüggvénynek a valós számok halmazán?',
        options: ['Egy (minimum az origóban)', 'Egy (maximum az origóban)', 'Kettő', 'Egy sem'],
        correct: 3,
        feedback: 'Az $x^3$ függvény a teljes $\\mathbb{R}$-en szigorúan monoton növő, ezért nincs sem helyi, sem globális szélsőértéke.',
      },
    ],
  },

  // ── Összefoglalás ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Lineáris ($mx + b$):** egyenes, meredeksége $m = \\frac{\\Delta y}{\\Delta x}$, $y$-tengelymetszete $(0; b)$, zérushelye $-\\frac{b}{m}$ ($m \\ne 0$).',
      '**Abszolútérték ($|x|$) és négyzetgyök ($\\sqrt{x}$):** $|x|$ V-alakú ($D = \\mathbb{R},\\ R = [0; \\infty)$); $\\sqrt{x}$ origóból induló növő görbe ($D = [0; \\infty),\\ R = [0; \\infty)$).',
      '**Másodfokú ($a(x-u)^2 + v$):** parabola, csúcspont $V(u; v)$, tengely $x = u$; $a > 0$ felfelé nyílik (minimum), $a < 0$ lefelé (maximum).',
      '**Fordított arányosság ($c/x$):** hiperbola, $D = R = \\mathbb{R} \\setminus \\{0\\}$, aszimptoták $x = 0$ és $y = 0$, nincs zérushelye.',
      '**Exponenciális ($a^x$) vs. logaritmus ($\\log_a x$):** $a^x$ esetén $D = \\mathbb{R},\\ R = (0; \\infty)$, fix pont $(0; 1)$, aszimptota $y = 0$; $\\log_a x$ esetén $D = (0; \\infty),\\ R = \\mathbb{R}$, fix pont $(1; 0)$, aszimptota $x = 0$. Mindkettő $a > 1$-re növő, $0 < a < 1$-re csökkenő.',
      '**Grafikus egyenletmegoldás ($f(x) = g(x)$):** a metszéspontok **$x$-koordinátái** a megoldások — mindig ellenőrizd behelyettesítéssel!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszintű alapfüggvények:** lineáris, $|x|$, $\\sqrt{x}$, parabola, $c/x$ hiperbola, $a^x$ és $\\log_a x$ teljes jellemzése és grafikus egyenletmegoldás.',
      '**Trigonometrikus függvények:** $\\sin x, \\cos x$ periódusa $2\\pi$, $R = [-1; 1]$; $\\tan x, \\cot x$ periódusa $\\pi$, $R = \\mathbb{R}$, függőleges aszimptoták $\\cos x = 0$ ill. $\\sin x = 0$ helyeken.',
      '**Exponenciális és logaritmus részletesen:** eltolt aszimptoták ($y = v$ ill. $x = u$), alapfüggő elhelyezkedés a fix pont két oldalán, konvexitás.',
      '**Köbfüggvény ($x^3$) és törtlineáris ($\\frac{ax+b}{cx+d}$):** $x^3$ szigorúan növő, páratlan, szélsőérték nélkül; a törtlineáris eltolt hiperbola $x = -d/c$ és $y = a/c$ aszimptotákkal.',
      '**Grafikus egyenlőtlenség-megoldás:** közös értelmezési tartomány + metszéspontok és aszimptoták + annak leolvasása, hol van az egyik görbe a másik fölött.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'A Kidolgozott feladatok fülön $11$ lépésről lépésre megoldott példa, $5$ tipikus érettségi hiba és $4$ pontozott vizsgafeladat mutatja meg, hogyan alkalmazd biztosan az alapfüggvényeket.',
  },
];
