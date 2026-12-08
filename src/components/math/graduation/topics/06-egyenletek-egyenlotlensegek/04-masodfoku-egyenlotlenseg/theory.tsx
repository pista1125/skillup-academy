import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DoubleRootFourCases,
  InequalitySystemIntersection,
  NoRealRootsCases,
  ParabolaDirectionSign,
  ParametricAlwaysPositive,
  RationalSignTable,
  TwoRootsIntervalLine,
  ZeroRearrangeTrap,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.4 Másodfokú egyenlőtlenségek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const masodfokuEgyenlotlensegTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a másodfokú egyenlőtlenség az **I. részben 2–4 pontos** feladatként, illetve a **II. részben függvények, értelmezési tartomány (négyzetgyök, logaritmus) és szöveges feladatok** kulcslépéseként jelenik meg. A megoldás hivatalos és legbiztosabb eszköze a **parabola vázolása**: megkeresed a gyököket, megnézed a főegyüttható ($a$) előjelét (nyílásirány), és leolvasod az $x$-tengely fölötti vagy alatti tartományt **intervallummal**.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán az $x^2 - 5x + 6 < 0$ egyenlőtlenséget!',
      'Adja meg az $-x^2 + 4x + 5 \\ge 0$ egyenlőtlenség megoldáshalmazát intervallummal!',
      'Mely valós $x$ értékekre értelmezett az $f(x) = \\sqrt{x^2 - 9}$ függvény?',
      'Hány egész szám megoldása van a $2x^2 - 7x - 4 \\le 0$ egyenlőtlenségnek?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a másodfokú egyenlőtlenség önmagában ritkán elég: szinte mindig **törtes (hányados alakú) egyenlőtlenségek**, **magasabb fokú szorzatalakú egyenlőtlenségek**, **egyenlőtlenségrendszerek** vagy **paraméteres feladatok** (pl. „mely $p$ valós számokra pozitív minden valós $x$-re?”) részeként jelenik meg — gyakran 4–8 pontos részfeladatként vagy 14–16 pontos feladat gerinceként. A két legfontosabb emelt szintű szabály: törtes egyenlőtlenségnél **tilos beszorozni az ismeretlent tartalmazó nevezővel**, és a nevező gyöke **$\\ge$ vagy $\\le$ esetén is mindig kizárt (üres karika)**.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\dfrac{x^2 - 4}{x - 1} \\ge 0$ egyenlőtlenséget!',
      'Határozza meg a $\\dfrac{2x + 1}{x - 3} < 1$ egyenlőtlenség megoldáshalmazát!',
      'Oldja meg az $x^2 - 2x - 8 \\le 0$ és $x^2 - 4x + 3 > 0$ egyenlőtlenségrendszert!',
      'Mely valós $m$ paraméterek esetén teljesül minden valós $x$-re, hogy $x^2 + (m - 1)x + m + 2 > 0$?',
    ],
  },
  {
    type: 'text',
    body: `Az elsőfokú egyenlőtlenségeket egyszerű mérlegelvvel (rendezéssel, osztással) oldottuk meg, mert a grafikonjuk egy egyenes. A **másodfokú egyenlőtlenségeknél** azonban a grafikon egy **parabola**, amely megfordul, ezért nem elég „kifejezni $x$-et” — sőt az olyan reflexek, mint az $x^2 < 9 \\Rightarrow x < 3$, súlyos hibához vezetnek. A megoldás kulcsa a **0-ra rendezés** és a **parabola elhelyezkedésének leolvasása**.`,
  },

  // ── 1. Mi a másodfokú egyenlőtlenség, és hogyan segít a parabola? ──
  { type: 'section', title: 'Mi a másodfokú egyenlőtlenség, és hogyan segít a parabola?' },
  {
    type: 'definition',
    term: 'Másodfokú egyenlőtlenség',
    body: `**Másodfokú egyenlőtlenségnek** nevezzük a valós számok halmazán az
$$
ax^2 + bx + c > 0, \\quad ax^2 + bx + c \\ge 0, \\quad ax^2 + bx + c < 0 \\quad \\text{vagy} \\quad ax^2 + bx + c \\le 0
$$
alakú (vagy ekvivalens átalakításokkal erre hozható) egyenlőtlenségeket, ahol $a, b, c \\in \\mathbb{R}$ és $a \\ne 0$.`,
  },
  {
    type: 'text',
    body: `Tekintsük az $f(x) = ax^2 + bx + c$ másodfokú függvényt! Grafikonja egy **parabola**, amelynek az $x$-tengellyel való metszéspontjai (zérushelyei) pontosan az $ax^2 + bx + c = 0$ másodfokú egyenlet valós gyökei.
- Ahol a parabola az **$x$-tengely fölött** halad, ott $f(x) > 0$ (pozitív).
- Ahol a parabola az **$x$-tengely alatt** halad, ott $f(x) < 0$ (negatív).
- Ahol a parabola **metszi vagy érinti** az $x$-tengelyt, ott $f(x) = 0$.`,
  },
  {
    type: 'figure',
    figure: <ParabolaDirectionSign />,
    caption: 'A parabola nyílásirányát kizárólag az $a$ főegyüttható előjele dönti el: $a > 0$ esetén felfelé („mosolygó”), $a < 0$ esetén lefelé („szomorú”) nyílik.',
  },
  {
    type: 'rule',
    title: 'A parabolamódszer 4 lépése',
    body: `1. **Rendezd 0-ra** az egyenlőtlenséget: $ax^2 + bx + c > 0$ (ill. $\\ge, <, \\le 0$). (Ha $a < 0$, szorozhatod $-1$-gyel, de akkor a **relációjel megfordul**!)
2. **Keresd meg a zérushelyeket:** oldd meg az $ax^2 + bx + c = 0$ másodfokú egyenletet (megoldóképlettel, szorzattá alakítással vagy Viète-formulákkal).
3. **Vázold fel fejben vagy papíron a parabolát:** rajzold meg az $x$-tengelyt, jelöld be a gyököket, és húzd meg a parabolát a nyílásirány ($a > 0$ felfelé, $a < 0$ lefelé) szerint.
4. **Olvasd le a megoldáshalmazt** a relációjel alapján, ügyelve arra, hogy a gyökök beletartoznak-e ($\\le, \\ge$ esetén igen; $<, >$ esetén nem).`,
  },
  {
    type: 'tip',
    title: 'Tegyél próbát egyetlen számmal!',
    body: `Ha bizonytalan vagy, hogy a gyökök közötti vagy a gyökökön kívüli rész a jó, helyettesíts be egyetlen kényelmes számot — leggyakrabban az **$x = 0$**-t (ha a $0$ nem gyök)! Ha $x = 0$-ra igaz az eredeti egyenlőtlenség, akkor a $0$-t tartalmazó tartomány része a megoldáshalmaznak; ha hamis, akkor a másik tartomány a megoldás.`,
  },

  // ── 2. Nullára rendezés és a főegyüttható előjele ───────────
  { type: 'section', title: 'Nullára rendezés és a főegyüttható előjele' },
  {
    type: 'text',
    body: `A parabolamódszer csak akkor működik, ha az egyenlőtlenség egyik oldalán **$0$** áll — hiszen pontosan a $0$-hoz képest vizsgáljuk, hogy a görbe az $x$-tengely fölött vagy alatt van-e. Ha az egyenlőtlenség mindkét oldalán szerepelnek tagok (például $x^2 < 4$ vagy $2x^2 - 3x > x + 6$), **első lépésként mindig hozz át mindent egy oldalra**!`,
  },
  {
    type: 'figure',
    figure: <ZeroRearrangeTrap />,
    caption: 'A leggyakoribb érettségi csapda: az $x^2 < 4$ egyenlőtlenségből nem szabad „gyököt vonva” $x < 2$-t írni, mert a negatív számok (pl. $x = -5$) négyzete is nagy pozitív szám!',
  },
  {
    type: 'rule',
    title: 'Negatív főegyüttható (a < 0) kezelése',
    body: `Ha a 0-ra rendezés után $a < 0$ (például $-x^2 + 3x + 4 > 0$), két teljesen egyenértékű utat választhatsz:
- **A) Szorzás $-1$-gyel:** megszorzod mindkét oldalt $-1$-gyel, **és megfordítod a relációjelet**:
$$
-x^2 + 3x + 4 > 0 \\iff x^2 - 3x - 4 < 0.
$$
  Így mindig felfelé nyíló parabolával ($a > 0$) dolgozol.
- **B) Marad $a < 0$:** lefelé nyíló parabolát vázolsz, amely a **gyökök között pozitív** ($> 0$) és a **gyökökön kívül negatív** ($< 0$).

A legtöbb diák az **A) utat** választja, mert a felfelé nyíló parabola könnyebben megjegyezhető — csak **soha ne felejtsd el megfordítani a relációjelet**!`,
  },
  {
    type: 'tip',
    title: 'Tilos ismeretlennel osztani!',
    body: `Az $x^2 > 3x$ egyenlőtlenséget **TILOS** elosztani $x$-szel, mert nem tudjuk, hogy $x$ pozitív, negatív vagy éppen $0$! Ehelyett rendezd 0-ra és emelj ki: $x^2 - 3x > 0 \\Rightarrow x(x - 3) > 0$, ahonnan a gyökök $0$ és $3$, a megoldás pedig $x < 0$ vagy $x > 3$. (Próba: $x = -1 \\Rightarrow 1 > -3$ igaz!)`,
  },

  // ── 3. Két különböző gyök (D > 0): közöttük vagy kívülük? ───
  { type: 'section', title: 'Két különböző gyök (D > 0): közöttük vagy kívülük?' },
  {
    type: 'text',
    body: `Ha az $ax^2 + bx + c = 0$ egyenlet diszkriminánsa pozitív ($D = b^2 - 4ac > 0$), akkor a parabolának **két különböző valós zérushelye** van: $x_1 < x_2$. Ez a két pont három részre osztja a számegyenest: $x < x_1$, $x_1 < x < x_2$ és $x > x_2$. A parabola minden zérushelynél átmetszi a tengelyt, ezért előjelet vált.`,
  },
  {
    type: 'figure',
    figure: <TwoRootsIntervalLine x1={-2} x2={3} from={-5} to={6} />,
    caption: 'Az $x^2 - x - 6 = (x + 2)(x - 3)$ felfelé nyíló parabola gyökei $x_1 = -2$ és $x_2 = 3$. A $< 0$ egyenlőtlenség megoldása a két gyök **közötti** nyílt szakasz, a $\\ge 0$ megoldása pedig a gyökökön **kívüli** két zárt félegyenes uniója.',
  },
  {
    type: 'rule',
    title: 'Ökölszabály a > 0 és D > 0 esetén (x₁ < x₂)',
    body: `Ha a főegyüttható pozitív ($a > 0$) és a két gyök $x_1 < x_2$:
- **$ax^2 + bx + c < 0$** (kisebb): a gyökök **között**, nyílt intervallum: $x \\in ]x_1;\\ x_2[$ (vagyis $x_1 < x < x_2$).
- **$ax^2 + bx + c \\le 0$**: a gyökök **között**, zárt intervallum: $x \\in [x_1;\\ x_2]$ (vagyis $x_1 \\le x \\le x_2$).
- **$ax^2 + bx + c > 0$** (nagyobb): a gyökökön **kívül**, nyílt félegyenesek uniója: $x \\in ]-\\infty;\\ x_1[\\ \\cup\\ ]x_2;\\ +\\infty[$ (vagyis $x < x_1$ vagy $x > x_2$).
- **$ax^2 + bx + c \\ge 0$**: a gyökökön **kívül**, zárt félegyenesek uniója: $x \\in ]-\\infty;\\ x_1]\\ \\cup\\ [x_2;\\ +\\infty[$ (vagyis $x \\le x_1$ vagy $x \\ge x_2$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi az $(x + 1)(x - 4) < 0$ egyenlőtlenség megoldáshalmaza?',
        options: [
          '$]-1;\\ 4[$',
          '$[-1;\\ 4]$',
          '$]-\\infty;\\ -1[\\ \\cup\\ ]4;\\ +\\infty[$',
          '$]-4;\\ 1[$',
        ],
        correct: 0,
        feedback: 'A főegyüttható $a = 1 > 0$, a gyökök $-1$ és $4$. Szigorúan kisebb ($< 0$) esetén a két gyök közötti nyílt intervallum a megoldás: $]-1;\\ 4[$. Próba $x = 0$: $(1)(-4) = -4 < 0$ igaz!',
      },
      {
        question: 'Mi a $-x^2 + 9 \\ge 0$ egyenlőtlenség megoldáshalmaza?',
        options: [
          '$]-\\infty;\\ -3]\\ \\cup\\ [3;\\ +\\infty[$',
          '$[-3;\\ 3]$',
          '$]-3;\\ 3[$',
          '$[3;\\ +\\infty[$',
        ],
        correct: 1,
        feedback: 'Szorozzuk meg $-1$-gyel (a relációjel megfordul!): $x^2 - 9 \\le 0 \\Rightarrow (x - 3)(x + 3) \\le 0$, tehát $[-3;\\ 3]$. Próba $x = 0$: $0 + 9 = 9 \\ge 0$ igaz!',
      },
      {
        question: 'Hány egész szám megoldása van az $x^2 - 5x + 4 < 0$ egyenlőtlenségnek?',
        options: ['$2$', '$3$', '$4$', 'Végtelen sok'],
        correct: 0,
        feedback: 'Tényezőkre bontva $(x - 1)(x - 4) < 0$, így $1 < x < 4$. A nyílt intervallumba eső egész számok csak a $2$ és a $3$, vagyis **2** darab.',
      },
    ],
  },

  // ── 4. Intervallumjelölés és a megoldáshalmaz leírása ───────
  { type: 'section', title: 'Intervallumjelölés és a megoldáshalmaz leírása' },
  {
    type: 'definition',
    term: 'Intervallumjelölés a magyar érettségin',
    body: `A magyar matematikaoktatásban és érettségi javítási útmutatókban a nyílt végpontot **kifelé forduló szögletes zárójellel** (vagy kerek zárójellel), a zárt végpontot **befelé forduló szögletes zárójellel** jelöljük:
- **Nyílt intervallum ($a < x < b$):** $]a;\\ b[$ (vagy $(a;\\ b)$) — a végpontok **nem** tartoznak bele (üres karika).
- **Zárt intervallum ($a \\le x \\le b$):** $[a;\\ b]$ — a végpontok **beletartoznak** (teli karika).
- **Félig nyílt intervallum ($a \\le x < b$):** $[a;\\ b[$ — az $a$ benne van, a $b$ nincs.
- **Végtelen végpont:** a $-\\infty$ és $+\\infty$ felől az intervallum **MINDIG nyílt**: $]-\\infty;\\ 3]$, $[5;\\ +\\infty[$.`,
  },
  {
    type: 'rule',
    title: 'Különálló intervallumok összekapcsolása',
    body: `Ha a megoldáshalmaz két (vagy több) különálló részből áll, **uniójellel** ($\\cup$) kapcsoljuk össze őket — **soha ne metszetjellel** ($\\cap$) és ne írj hibásan „$x < -2$ és $x > 3$”-at (egy szám nem lehet egyszerre kisebb $-2$-nél ÉS nagyobb $3$-nál)!
- Helyes: $x \\in ]-\\infty;\\ -2[\\ \\cup\\ ]3;\\ +\\infty[$ vagy szövegesen: $x < -2$ **vagy** $x > 3$.
- Helyes egypontos megoldás: $x = 2$ vagy $M = \\{2\\}$.
- Helyes kizárt pontos megoldás: $x \\in \\mathbb{R} \\setminus \\{2\\}$ vagy $x \\ne 2$.`,
  },
  {
    type: 'tip',
    title: 'A végpontok sorrendje mindig növekvő!',
    body: `Az intervallumban **mindig a kisebb szám áll balra és a nagyobb jobbra**: például $[-3;\\ 2]$, soha ne $[2;\\ -3]$! Különösen két negatív gyöknél vigyázz: a $-5$ kisebb, mint a $-1$, ezért $]-5;\\ -1[$ a helyes sorrend.`,
  },

  // ── 5. Kettős gyök (D = 0): amikor a parabola érinti a tengelyt ──
  { type: 'section', title: 'Kettős gyök (D = 0): amikor a parabola érinti a tengelyt' },
  {
    type: 'text',
    body: `Ha a diszkrimináns nulla ($D = b^2 - 4ac = 0$), akkor a másodfokú kifejezés **teljes négyzet** alakú: $a(x - x_0)^2$. A parabola egyetlen pontban, a csúcspontjában **érinti** az $x$-tengelyt, de **nem lép át a másik oldalra**! Ilyenkor a négy relációjel négy teljesen különböző típusú megoldáshalmazt ad — itt rontanak a legtöbben az érettségin.`,
  },
  {
    type: 'figure',
    figure: <DoubleRootFourCases />,
    caption: 'Amikor $D = 0$ és $a > 0$, a kifejezés mindenhol pozitív, kivéve az $x_0$ érintési pontot, ahol $0$. Figyeld meg a 4 különböző megoldáshalmazt!',
  },
  {
    type: 'rule',
    title: 'A négy eset D = 0 és a > 0 esetén: a(x − x₀)²',
    body: `Mivel minden valós $x$-re $(x - x_0)^2 \\ge 0$, és egyenlőség pontosan $x = x_0$ esetén áll fenn:
1. **$a(x - x_0)^2 > 0$** $\\implies$ $x \\in \\mathbb{R} \\setminus \\{x_0\\}$ (minden valós szám, **kivéve** $x_0$).
2. **$a(x - x_0)^2 \\ge 0$** $\\implies$ $x \\in \\mathbb{R}$ (minden valós szám).
3. **$a(x - x_0)^2 < 0$** $\\implies$ $M = \\emptyset$ (nincs valós megoldás).
4. **$a(x - x_0)^2 \\le 0$** $\\implies$ $x = x_0$, azaz $M = \\{x_0\\}$ (**egyetlen** megoldás!).`,
  },
  {
    type: 'tip',
    title: 'Figyelj az egyetlen pontos és a lyukas megoldásra!',
    body: `Amikor egy másodfokú egyenlőtlenségnél $D = 0$ jön ki, **állj meg egy másodpercre** és ellenőrizd magát az $x_0$ pontot behelyettesítéssel! Ha $x = x_0$-ra $0 \\le 0$ (igaz), akkor $x_0$ az egyetlen megoldás; ha $0 > 0$ (hamis), akkor pont $x_0$-t kell kizárni $\\mathbb{R}$-ből.`,
  },

  // ── 6. Nincs valós gyök (D < 0): minden valós szám vagy üres halmaz ──
  { type: 'section', title: 'Nincs valós gyök (D < 0): minden valós szám vagy üres halmaz' },
  {
    type: 'text',
    body: `Ha a diszkrimináns negatív ($D = b^2 - 4ac < 0$), akkor az $ax^2 + bx + c = 0$ egyenletnek **nincs valós gyöke**. Ez azonban **NEM jelenti azt**, hogy az egyenlőtlenségnek sincs megoldása! A parabola ilyenkor nem metszi és nem is érinti az $x$-tengelyt, tehát **végig az $x$-tengely fölött** ($a > 0$) vagy **végig alatta** ($a < 0$) halad.`,
  },
  {
    type: 'figure',
    figure: <NoRealRootsCases />,
    caption: 'Negatív diszkrimináns ($D < 0$) esetén a kifejezés előjele minden valós $x$-re állandó, és megegyezik $a$ előjelével. A megoldás tehát mindig vagy $\\mathbb{R}$, vagy $\\emptyset$.',
  },
  {
    type: 'rule',
    title: 'Döntési szabály D < 0 esetén',
    body: `- Ha **$a > 0$** és **$D < 0$**, akkor $ax^2 + bx + c$ **minden valós $x$-re szigorúan pozitív**:
  - $> 0$ vagy $\\ge 0$ esetén a megoldás **$x \\in \\mathbb{R}$** (minden valós szám).
  - $< 0$ vagy $\\le 0$ esetén a megoldás **$M = \\emptyset$** (nincs megoldás).
- Ha **$a < 0$** és **$D < 0$**, akkor $ax^2 + bx + c$ **minden valós $x$-re szigorúan negatív**:
  - $< 0$ vagy $\\le 0$ esetén a megoldás **$x \\in \\mathbb{R}$**.
  - $> 0$ vagy $\\ge 0$ esetén a megoldás **$M = \\emptyset$**.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi az $x^2 - 6x + 9 \\le 0$ egyenlőtlenség megoldáshalmaza?',
        options: ['$M = \\emptyset$', '$x = 3$', '$x \\in \\mathbb{R}$', '$x \\in \\mathbb{R} \\setminus \\{3\\}$'],
        correct: 1,
        feedback: '$x^2 - 6x + 9 = (x - 3)^2$. Egy négyzet soha nem negatív, de $0$ lehet: pontosan akkor, ha $x = 3$. Így a megoldáshalmaz egyetlen elem: $M = \\{3\\}$.',
      },
      {
        question: 'Mi az $x^2 + 2x + 5 > 0$ egyenlőtlenség megoldáshalmaza?',
        options: ['$M = \\emptyset$', '$]-5;\\ 1[$', '$x \\in \\mathbb{R}$', '$x \\in \\mathbb{R} \\setminus \\{-1\\}$'],
        correct: 2,
        feedback: '$D = 2^2 - 4 \\cdot 1 \\cdot 5 = -16 < 0$ és $a = 1 > 0$ (vagy teljes négyzetté alakítva: $(x + 1)^2 + 4 > 0$). A parabola végig az $x$-tengely fölött van, így **minden valós szám** megoldás.',
      },
      {
        question: 'Mi a $-x^2 + 4x - 4 < 0$ egyenlőtlenség megoldáshalmaza?',
        options: ['$x \\in \\mathbb{R} \\setminus \\{2\\}$', '$x \\in \\mathbb{R}$', '$x = 2$', '$M = \\emptyset$'],
        correct: 0,
        feedback: 'Szorozzuk meg $-1$-gyel: $x^2 - 4x + 4 > 0 \\iff (x - 2)^2 > 0$. Ez minden valós számra igaz, **kivéve** $x = 2$-t, ahol $0$ lesz. Tehát $x \\in \\mathbb{R} \\setminus \\{2\\}$.',
      },
    ],
  },

  // ── 7. Hiányos másodfokú egyenlőtlenségek és gyakorlati feladatok ──
  { type: 'section', title: 'Hiányos másodfokú egyenlőtlenségek és gyakorlati feladatok' },
  {
    type: 'text',
    body: `Az érettségin nagyon gyakoriak a **hiányos másodfokú egyenlőtlenségek**, ahol $b = 0$ vagy $c = 0$. Ezekhez felesleges a hosszú megoldóképlet — sokkal gyorsabb és hibamentesebb a **szorzattá alakítás**!`,
  },
  {
    type: 'rule',
    title: 'Két gyors módszer hiányos alakokra',
    body: `- **$c = 0$ (nincs konstans tag):** $ax^2 + bx > 0$ (ill. $\\ge, <, \\le 0$) $\\longrightarrow$ **emelj ki $x$-et**!
  Például $3x^2 - 12x \\le 0 \\iff 3x(x - 4) \\le 0$. Gyökök: $0$ és $4$, $a = 3 > 0$, így $x \\in [0;\\ 4]$.
- **$b = 0$ (nincs elsőfokú tag):** $x^2 - k > 0$ (ill. $\\ge, <, \\le 0$, ahol $k > 0$) $\\longrightarrow$ **négyzetek különbsége** vagy abszolútérték:
  - $x^2 < k \\iff x^2 - k < 0 \\iff -\\sqrt{k} < x < \\sqrt{k}$ (gyökök között).
  - $x^2 > k \\iff x^2 - k > 0 \\iff x < -\\sqrt{k}$ vagy $x > \\sqrt{k}$ (gyökökön kívül).
  - Ha $k < 0$ (pl. $x^2 + 5 > 0$), akkor $x^2 \\ge 0$ miatt azonnal látható, hogy $\\mathbb{R}$ vagy $\\emptyset$.`,
  },
  {
    type: 'rule',
    title: 'Tipikus érettségi alkalmazások',
    body: `1. **Értelmezési tartomány meghatározása:**
   - $\\sqrt{ax^2 + bx + c}$ esetén a gyök alatti kifejezés nemnegatív: $ax^2 + bx + c \\ge 0$.
   - $\\log_a(ax^2 + bx + c)$ esetén a logaritmus argumentuma szigorúan pozitív: $ax^2 + bx + c > 0$.
2. **Szöveges és geometriai feladatok:** téglalap területe, dobott test magassága ($h(t) = -5t^2 + v_0 t + h_0$), gazdasági nyereség ($N(x) > 0$). Ilyenkor az algebrai megoldást **mindig vágd össze a valóságos feltételekkel** (pl. oldalhossz $> 0$, idő $t \\ge 0$, darabszám $\\in \\mathbb{N}$)!`,
  },
  {
    type: 'tip',
    title: 'Szöveges feladatnál ellenőrizd a kikötéseket!',
    body: `Ha egy téglalap oldalai $x$ és $x - 3$, és a területre felírt egyenlőtlenség megoldása $]-2;\\ 5[$, a végső válasz **nem** $]-2;\\ 5[$, mert $x > 0$ és $x - 3 > 0$ (vagyis $x > 3$) is szükséges! A helyes tartomány tehát $]3;\\ 5[$.`,
  },

  // ── 8. Törtes (hányados alakú) egyenlőtlenségek (EMELT) ─────
  { type: 'section', title: 'Törtes (hányados alakú) egyenlőtlenségek', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten az egyik leggyakoribb feladat a **törtes (racionális) egyenlőtlenség**, amelyben az ismeretlen a nevezőben is megjelenik, például $\\dfrac{x - 3}{x + 1} \\ge 0$ vagy $\\dfrac{2x + 1}{x - 2} < 3$. Itt van egy vörös vonal, amelyet **soha nem szabad átlépni**:`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Miért TILOS beszorozni a nevezővel?',
    body: `Egy egyenlőtlenség mindkét oldalát csak **ismert előjelű, nem nulla** számmal szabad megszorozni: pozitívval változatlan marad, negatívval megfordul a relációjel. Az ismeretlent tartalmazó nevező (pl. $x - 2$) előjele azonban **$x$-től függően változik** (ha $x > 2$, pozitív; ha $x < 2$, negatív; ha $x = 2$, nulla)!

Ezért **SOHA ne szorozz be a nevezővel** (kivéve, ha biztosan tudod, hogy minden $x$-re pozitív, pl. $x^2 + 1 > 0$). Ehelyett:
1. **Kikötés:** írd fel, hol $0$ a nevező ($Q(x) \\ne 0$).
2. **Nullára rendezés és közös nevező:** hozz mindent egy oldalra, hogy $\\dfrac{P(x)}{Q(x)} > 0$ (ill. $\\ge, <, \\le 0$) alakot kapj!
3. **Szorzattá alakítás:** bontsd elsőfokú (vagy állandó előjelű) tényezőkre a számlálót és a nevezőt is.
4. **Előjelvizsgálat (előjeltáblázat):** keresd meg minden tényező zérushelyét, és határozd meg a hányados előjelét az egyes intervallumokon!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <RationalSignTable />,
    caption: 'A $\\dfrac{x - 3}{x + 1} \\ge 0$ egyenlőtlenség előjeltáblázata. A nevező zérushelyénél ($x = -1$) a tört **nem értelmezett (n.é.)**, ezért ott $\\ge 0$ esetén is **üres karika** van!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A nevező gyöke MINDIG kizárt!',
    body: `A $\\dfrac{P(x)}{Q(x)} \\ge 0$ (vagy $\\le 0$) típusú egyenlőtlenségeknél:
- A **számláló gyökei** ($P(x) = 0$, ahol $Q(x) \\ne 0$) **beletartoznak** a megoldáshalmazba (teli karika, zárt zárójel), mert $\\frac{0}{\\text{nem } 0} = 0$.
- A **nevező gyökei** ($Q(x) = 0$) **SOHA nem tartoznak bele** (üres karika, nyílt zárójel), mert nullával nem oszthatunk!
- Ha ugyanaz a tényező a számlálóban és a nevezőben is megjelenik, egyszerűsítés előtt **írd fel a kikötést**, és a végén is zárd ki azt a pontot!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Páros kitevőjű tényező trükkje',
    body: `Ha a számlálóban vagy a nevezőben teljes négyzet áll — például $\\dfrac{(x - 1)^2(x + 2)}{x - 3} \\le 0$ —, az $(x - 1)^2$ **nem vált előjelet** az $x = 1$ helyen! De **ne dobd el meggondolatlanul**:
- $\\le 0$ vagy $\\ge 0$ esetén a számláló páros kitevőjű gyöke ($x = 1$) **izolált megoldás** lehet, akkor is, ha körülötte más az előjel!
- $< 0$ vagy $> 0$ esetén viszont az $x = 1$-et **ki kell zárni**, mert ott a kifejezés $0$!`,
  },

  // ── 9. Magasabb fokú, szorzatalakú egyenlőtlenségek (EMELT) ──
  { type: 'section', title: 'Magasabb fokú, szorzatalakú egyenlőtlenségek', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az előjeltáblázat (vagy az úgynevezett **intervallum-módszer**) nemcsak törteknél, hanem bármilyen **szorzattá alakítható harmad-, negyed- vagy magasabb fokú egyenlőtlenségnél** is működik. Mivel egy hányados $\\dfrac{P(x)}{Q(x)}$ pontosan ott pozitív (ill. negatív), ahol a $P(x) \\cdot Q(x)$ szorzat pozitív (ill. negatív) — a $Q(x) = 0$ pontokat kivéve —, a módszer teljesen egységes.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Előjelváltás szabálya szorzatalaknál',
    body: `Legyen $P(x) = a(x - r_1)^{k_1}(x - r_2)^{k_2}\\cdots(x - r_m)^{k_m}$ (ahol $r_1 < r_2 < \\dots < r_m$):
1. A legnagyobb gyöktől ($r_m$) jobbra a kifejezés előjele megegyezik a főegyüttható ($a$) előjelével.
2. Jobbról balra haladva minden egyes $r_i$ gyöknél:
   - Ha a gyök **multiplicitása (kitevője) páratlan** ($k_i = 1, 3, \\dots$), a kifejezés **előjelet vált**.
   - Ha a gyök **multiplicitása páros** ($k_i = 2, 4, \\dots$), a kifejezés **NEM vált előjelet** (lepattan a tengelyről).
3. Végül ellenőrizd a gyökök beletartozását ($\\le, \\ge$ vs $<, >$)!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi a $\\dfrac{x - 2}{x + 3} \\le 0$ egyenlőtlenség megoldáshalmaza?',
        options: ['$[-3;\\ 2]$', '$]-3;\\ 2]$', '$[-3;\\ 2[$', '$]-3;\\ 2[$'],
        correct: 1,
        feedback: 'A zérushelyek $-3$ (nevező) és $2$ (számláló). Közöttük (pl. $x = 0$: $-\\frac{2}{3} \\le 0$) negatív a tört. A $2$ beletartozik ($\\frac{0}{5} = 0$), a $-3$ viszont a nevező gyöke, ezért kizárt: $]-3;\\ 2]$.',
      },
      {
        question: 'Miért hibás a $\\dfrac{3}{x} > 1 \\Rightarrow 3 > x$ lépés?',
        options: [
          'Mert az $x = 3$ is megoldás.',
          'Mert $x < 0$ esetén a szorzás megfordítja a relációjelet, így a negatív számok hamis megoldásként bekerülnek.',
          'Mert az $x = 0$ is megoldás.',
          'Nem hibás, minden $x < 3$ megoldás.',
        ],
        correct: 1,
        feedback: 'Ha $x = -1$, akkor $\\frac{3}{-1} = -3 > 1$ hamis, pedig $-1 < 3$! Helyesen: $\\frac{3 - x}{x} > 0 \\implies 0 < x < 3$.',
      },
      {
        question: 'Mi az $(x - 1)^2(x - 4) \\ge 0$ egyenlőtlenség megoldáshalmaza?',
        options: ['$[4;\\ +\\infty[$', '$[1;\\ 4]$', '$[4;\\ +\\infty[\\ \\cup\\ \\{1\\}$', '$]-\\infty;\\ 1]\\ \\cup\\ [4;\\ +\\infty[$'],
        correct: 2,
        feedback: 'Mivel $(x - 1)^2 \\ge 0$ mindig, a szorzat akkor pozitív, ha $x > 4$, és akkor $0$, ha $x = 4$ **vagy** $x = 1$. Az $x = 1$ izolált megoldást nem szabad elfelejteni!',
      },
    ],
  },

  // ── 10. Egyenlőtlenségrendszerek megoldása (EMELT) ──────────
  { type: 'section', title: 'Egyenlőtlenségrendszerek megoldása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `**Egyenlőtlenségrendszerben** két vagy több egyenlőtlenségnek kell **egyszerre (ÉS kapcsolatban)** teljesülnie. Ugyanez a helyzet minden **kettős egyenlőtlenségnél** (pl. $-2 < x^2 - 3x \\le 4$), amely valójában két egyenlőtlenség rendszere: $x^2 - 3x > -2$ **ÉS** $x^2 - 3x \\le 4$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <InequalitySystemIntersection />,
    caption: 'Egyenlőtlenségrendszer megoldásakor mindig rajzold egymás alá az egyes megoldáshalmazokat ugyanazon a skálán, és olvasd le a **közös részt (metszetet)**!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Egyenlőtlenségrendszer 3 lépése',
    body: `1. Oldd meg **külön-külön** az egyes egyenlőtlenségeket: kapod az $M_1, M_2, \\dots$ megoldáshalmazokat.
2. Ábrázold őket **egymás alatt, közös számegyenes-skálán** (ügyelve a teli és üres karikákra!).
3. Vedd a halmazok **metszetét**: $M = M_1 \\cap M_2 \\cap \\dots$. Egy végpont pontosan akkor tartozik bele a metszetbe, ha **minden** egyenlőtlenség megoldáshalmazában benne van!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Üres vs teli karika a metszetben',
    body: `Ha egy végpont (pl. $x = 1$) az első megoldáshalmazban **benne van** (teli), a másodikban viszont **nincs benne** (üres), akkor a metszetben **üres karika** (nyílt végpont) lesz, mert a metszetbe csak az kerül, ami mindkettőben szerepel!`,
  },

  // ── 11. Paraméteres másodfokú egyenlőtlenségek (EMELT) ──────
  { type: 'section', title: 'Paraméteres másodfokú egyenlőtlenségek', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségi egyik kedvenc feladattípusa: *„Mely $p$ valós paraméterek esetén teljesül **minden valós $x$-re**, hogy $ax^2 + bx + c > 0$?”* (vagy $\\ge 0$, $< 0$, $\\le 0$). A kulcs a 6. szakaszban látott grafikus jelentés megfordítása.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ParametricAlwaysPositive />,
    caption: 'Ahhoz, hogy egy másodfokú kifejezés minden valós $x$-re pozitív legyen, a parabolának **felfelé** kell nyílnia ($a > 0$) ÉS **nem metszheti** az $x$-tengelyt ($D < 0$).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Minden valós x-re fennálló feltételek (a ≠ 0)',
    body: `- **$ax^2 + bx + c > 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ $a > 0$ **ÉS** $D < 0$.
- **$ax^2 + bx + c \\ge 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ $a > 0$ **ÉS** $D \\le 0$.
- **$ax^2 + bx + c < 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ $a < 0$ **ÉS** $D < 0$.
- **$ax^2 + bx + c \\le 0$ minden $x \\in \\mathbb{R}$-re** $\\iff$ $a < 0$ **ÉS** $D \\le 0$.

**FONTOS CSAPDA:** Ha a főegyüttható is tartalmazza a paramétert (pl. $(p - 1)x^2 + 2(p - 1)x + 3 > 0$), **KÜLÖN meg kell vizsgálni az $a = 0$ esetet** ($p = 1$)! Ekkor az egyenlőtlenség elfajul ($3 > 0$), ami **igaz** minden $x$-re, tehát $p = 1$ is megoldás!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne felejtsd el az a = 0 elfajuló esetet!',
    body: `Ha a feladatban a paraméter az $x^2$ együtthatójában is szerepel, a javítási útmutatóban **külön 1–2 pont** jár azért, hogy megvizsgálod az $a = 0$ értéket (helyettesítsd be az eredeti egyenlőtlenségbe, és nézd meg, hogy az így kapott elsőfokú vagy konstans egyenlőtlenség igaz-e minden valós $x$-re)!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mely $c$ valós számokra teljesül minden $x \\in \\mathbb{R}$ esetén, hogy $x^2 - 4x + c > 0$?',
        options: ['$c > 4$', '$c \\ge 4$', '$c < 4$', '$c > 16$'],
        correct: 0,
        feedback: 'Mivel $a = 1 > 0$, pontosan akkor pozitív minden $x$-re, ha $D < 0$: $(-4)^2 - 4 \\cdot 1 \\cdot c < 0 \\Rightarrow 16 - 4c < 0 \\Rightarrow c > 4$. (Ellenőrzés: $c = 4$-re $(x - 2)^2 = 0$ lesz $x = 2$-nél, az nem $> 0$!)',
      },
      {
        question: 'Mely $m$ valós számokra teljesül minden $x \\in \\mathbb{R}$ esetén, hogy $-x^2 + mx - 9 \\le 0$?',
        options: ['$m \\in ]-6;\\ 6[$', '$m \\in [-6;\\ 6]$', '$m \\in ]-\\infty;\\ -6]\\ \\cup\\ [6;\\ +\\infty[$', 'Nincs ilyen $m$'],
        correct: 1,
        feedback: 'Mivel $a = -1 < 0$, pontosan akkor $\\le 0$ minden $x$-re, ha $D \\le 0$: $m^2 - 4(-1)(-9) \\le 0 \\Rightarrow m^2 - 36 \\le 0 \\Rightarrow m \\in [-6;\\ 6]$.',
      },
      {
        question: 'Az $M_1 = [-3;\\ 5]$ és $M_2 = ]1;\\ 7[$ halmazok metszete (egyenlőtlenségrendszer megoldása):',
        options: ['$[-3;\\ 7[$', '$[1;\\ 5]$', '$]1;\\ 5]$', '$]1;\\ 5[$'],
        correct: 2,
        feedback: 'A közös rész az $1$ és $5$ közé esik. Az $1$ nincs benne $M_2$-ben (nyílt), az $5$ viszont mindkettőben benne van (zárt), tehát $M_1 \\cap M_2 = ]1;\\ 5]$.',
      },
      {
        question: 'Igaz-e, hogy a $px^2 + 2px + 5 > 0$ egyenlőtlenség $p = 0$ esetén minden valós $x$-re teljesül?',
        options: [
          'Igen, mert $0 + 0 + 5 > 0$ igaz minden $x$-re.',
          'Nem, mert $p = 0$-ra nem másodfokú.',
          'Nem, mert $D = 0$ lesz.',
          'Csak $x > 0$ esetén.',
        ],
        correct: 0,
        feedback: 'Behelyettesítve $p = 0$-t az eredeti egyenlőtlenségbe: $5 > 0$, ami minden valós $x$-re igaz! A feladat nem követelte meg, hogy másodfokú maradjon, ezért $p = 0$ is jó paraméterérték.',
      },
    ],
  },

  // ── Összefoglalók + átvezetés ───────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      'A másodfokú egyenlőtlenséget **mindig 0-ra rendezzük** ($ax^2 + bx + c > 0$, ill. $\\ge, <, \\le 0$). Ha $-1$-gyel szorzol, a **relációjel megfordul**!',
      'Keresd meg a gyököket ($D = b^2 - 4ac$), és vázold fel a parabolát ($a > 0$ felfelé, $a < 0$ lefelé).',
      '$a > 0, D > 0$ esetén: **$< 0$ → gyökök között** ($]x_1;\\ x_2[$), **$> 0$ → gyökökön kívül** ($]-\\infty;\\ x_1[\\ \\cup\\ ]x_2;\\ +\\infty[$).',
      'Különleges esetek: **$D = 0$** (érintés: $\\mathbb{R}$, $\\mathbb{R}\\setminus\\{x_0\\}$, $\\{x_0\\}$ vagy $\\emptyset$) és **$D < 0$** (nem metszi: mindig $\\mathbb{R}$ vagy $\\emptyset$).',
      'Mindig ellenőrizz egy **próbaszámmal** (pl. $x = 0$), és szöveges feladatnál vedd figyelembe a valóságos kikötéseket!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      'Másodfokú egyenlőtlenség alapja: 0-ra rendezés, gyökök, parabola nyílásiránya ($a > 0$ vs $a < 0$), $D = 0$ és $D < 0$ különleges esetei.',
      '**Törtes egyenlőtlenségnél TILOS beszorozni az ismeretlent tartalmazó nevezővel!** Hozz mindent egy oldalra, közös nevező, tényezőkre bontás, **előjeltáblázat**.',
      'A **nevező gyöke MINDIG kizárt** (üres karika, nyílt zárójel), még $\\ge 0$ vagy $\\le 0$ esetén is!',
      'Páros multiplicitású gyöknél a kifejezés **nem vált előjelet**, de $\\le, \\ge$ esetén **izolált megoldás** lehet.',
      '**Egyenlőtlenségrendszer** = a rész-megoldáshalmazok **metszete**; **paraméteres** „minden $x \\in \\mathbb{R}$-re $> 0$” $\\iff a > 0$ és $D < 0$ (plusz az $a = 0$ elfajuló eset külön vizsgálata!).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a lépésről lépésre megoldott példákat, a 5 leggyakoribb érettségi hibát és a pontozott érettségi mintafeladatokat!',
  },
];
