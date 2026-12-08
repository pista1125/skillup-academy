import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ContinuityTypesFigure,
  FamousLimitsFigure,
  HorizontalAsymptoteFigure,
  InfOverInfFigure,
  LimitHoleFigure,
  OneSidedLimitFigure,
  VerticalAsymptoteFigure,
  ZeroOverZeroFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.1 Függvény határértéke, folytonosság – ELMÉLET (Tananyag fül, csak emelt szint).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hatarertekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A függvény határértéke és a folytonosság **csak emelt szinten** szerepel az érettségin, de itt kettős szerepe van: egyrészt közvetlenül is kérdezhetik (törtfüggvény vagy gyökös kifejezés határértéke, darabonként definiált függvény folytonossá tétele paraméterrel, aszimptoták meghatározása), másrészt ez az **analízis alapja** — erre épül a derivált definíciója (10.2) és a teljes függvényvizsgálat (10.3).`,
    typicalTasks: [
      'Számítsd ki a $\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - 5x + 6}$ határértéket!',
      'Határozd meg a $\\lim_{x \\to \\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$ és a $\\lim_{x \\to \\infty} (\\sqrt{x^2 + 4x} - x)$ határértékeket!',
      'Mely $a$ és $b$ valós paraméterek esetén folytonos a teljes $\\mathbb{R}$-en egy darabonként definiált függvény?',
      'Igazold, hogy az $x^3 + x - 5 = 0$ egyenletnek van valós gyöke az $[1; 2]$ intervallumon!',
    ],
  },
  {
    type: 'text',
    body: `Amikor egy függvényt egy adott pontban vizsgálunk, nem mindig az a legérdekesebb kérdés, hogy **mennyi a pontos értéke** ott — sokszor az adott helyen a függvény nincs is értelmezve (például nullával osztanánk). A határérték azt vizsgálja, **mihez tartanak a függvényértékek**, miközben $x$ tetszőlegesen közel kerül $x_0$-hoz (vagy elszáll a végtelenbe).`,
  },

  // ── 1. Függvény határértéke véges helyen ───────────────────
  { type: 'section', title: 'Függvény határértéke véges helyen' },
  {
    type: 'definition',
    term: 'Függvény határértéke véges helyen',
    body: `Az $f$ függvénynek az $x_0$ helyen **határértéke** az $A$ valós szám — jelölése

$$
\\lim_{x \\to x_0} f(x) = A
$$

— ha minden $x_0$-hoz tartó, de az $x_0$-t el nem érő $(x_n)$ sorozatra ($x_n \\to x_0$, $x_n \\ne x_0$) az $f(x_n)$ függvényértékek sorozata $A$-hoz tart.

Szemléletesen: bármilyen szűk sávot választunk $A$ körül, $x_0$ elég közeli környezetében (magát $x_0$-t kivéve) a grafikon összes pontja ebben a sávban marad.`,
  },
  {
    type: 'text',
    body: `A definíció legfontosabb üzenete a **„kivéve magát $x_0$-t”** kikötés:
- A határérték létezhet akkor is, ha $f(x_0)$ **nincs értelmezve** (a grafikonon üres karika, „lyuk” van).
- A határérték létezhet akkor is, ha $f(x_0)$ létezik, de **eltér** $A$-tól.
- Ha a függvény „szép” (folytonos) az $x_0$ helyen, akkor a határérték egyszerűen a behelyettesítési érték: $\\lim_{x \\to x_0} f(x) = f(x_0)$.`,
  },
  {
    type: 'figure',
    figure: <LimitHoleFigure />,
    caption: `Az $x_0$ helyen a függvény értéke $f(x_0) \\ne A$, mégis $\\lim_{x \\to x_0} f(x) = A$, mert $x_0$ közvetlen környezetében minden pont az $(x_0; A)$ üres karikához tart.`,
  },
  {
    type: 'rule',
    title: 'Első lépés minden határértéknél: próba-behelyettesítés',
    body: `Mielőtt bármilyen trükkhöz nyúlnál, **helyettesítsd be** $x_0$-t a kifejezésbe!
- Ha véges számot kapsz (és a nevező nem $0$, gyök alatt nincs negatív, logaritmusban pozitív áll), akkor **készen is vagy**: ez a határérték.
- Ha $\\frac{c}{0}$ alakot kapsz ($c \\ne 0$), a határérték nem véges — előjelvizsgálat kell ($+\\infty$, $-\\infty$ vagy nem létezik).
- Ha $\\frac{0}{0}$ alakot kapsz, az **határozatlan alak**: a számláló és a nevező is $0$-hoz tart, ezért algebrai átalakítással kell kideríteni, ki „győz”.`,
  },
  {
    type: 'tip',
    title: 'A határérték egyértelmű',
    body: `Egy függvénynek ugyanabban az $x_0$ pontban **legfeljebb egy** határértéke lehet. Ha találsz két különböző, $x_0$-hoz tartó sorozatot, amelyekre $f(x_n)$ két különböző számhoz tart, akkor a határérték **biztosan nem létezik**.`,
  },

  // ── 2. Bal és jobb oldali határérték ───────────────────────
  { type: 'section', title: 'Bal és jobb oldali határérték' },
  {
    type: 'definition',
    term: 'Féloldali (bal és jobb oldali) határérték',
    body: `- **Bal oldali határérték** ($\\lim_{x \\to x_0^-} f(x) = A_-$): csak az $x_0$-nál **kisebb** értékek felől ($x < x_0$) közelítünk $x_0$-hoz.
- **Jobb oldali határérték** ($\\lim_{x \\to x_0^+} f(x) = A_+$): csak az $x_0$-nál **nagyobb** értékek felől ($x > x_0$) közelítünk $x_0$-hoz.`,
  },
  {
    type: 'rule',
    title: 'Kétoldali határérték létezésének feltétele',
    body: `A kétoldali $\\lim_{x \\to x_0} f(x) = A$ határérték **akkor és csak akkor** létezik, ha mindkét féloldali határérték létezik és **egyenlő egymással**:

$$
\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = A.
$$

Ha $A_- \\ne A_+$, akkor a kétoldali határérték **nem létezik** (a grafikonon ugrás van).`,
  },
  {
    type: 'figure',
    figure: <OneSidedLimitFigure />,
    caption: `Ugrásos függvény az $x_0 = 2$ helyen: balról $1{,}5$-hez, jobbról $3{,}5$-hez tart, ezért a kétoldali határérték nem létezik.`,
  },
  {
    type: 'rule',
    title: 'Mikor kötelező külön megvizsgálni a két oldalt?',
    body: `Mindig számolj külön bal és jobb oldali határértéket, ha $x_0$ az alábbi helyek egyike:
1. **Darabonként definiált függvény** csatlakozási pontja (más képlet érvényes $x < x_0$ és $x > x_0$ esetén).
2. **Abszolútérték** nullhelye: $\\lvert x - a \\rvert = -(x - a)$, ha $x < a$, és $+(x - a)$, ha $x > a$. Klasszikus példa: $\\frac{\\lvert x \\rvert}{x}$ értéke balról $-1$, jobbról $+1$.
3. **Nulla nevező** ($\\frac{c}{0}$, $c \\ne 0$): el kell dönteni, hogy a nevező pozitív vagy negatív irányból tart $0$-hoz.
4. **Egészrész-függvény** ($[x]$) egész helyeken: minden egész $k$-nál balról $k - 1$, jobbról $k$.`,
  },
  {
    type: 'tip',
    title: 'Előjel-próba féloldali határértéknél',
    body: `Ha $x \\to 2^+$ esetén nem vagy biztos az $x - 2$ előjelében, képzelj magad elé $x = 2{,}001$-et: $x - 2 = +0{,}001 > 0$. Ha $x \\to 2^-$, gondolj $x = 1{,}999$-re: $x - 2 = -0{,}001 < 0$. Ez a két másodperces ellenőrzés rengeteg előjelhibától megvéd.`,
  },

  // ── 3. Határérték a végtelenben és aszimptoták ─────────────
  { type: 'section', title: 'Határérték a végtelenben és aszimptoták' },
  {
    type: 'definition',
    term: 'Végtelen határérték és függőleges aszimptota',
    body: `Ha $x \\to x_0$ (vagy $x \\to x_0^\\pm$) esetén az $f(x)$ értékek minden korláton túl nőnek ($+\\infty$) vagy csökkennek ($-\\infty$), akkor a függvény **végtelenhez tart**, az $x = x_0$ egyenes pedig a grafikon **függőleges aszimptotája** (pólusa).`,
  },
  {
    type: 'figure',
    figure: <VerticalAsymptoteFigure />,
    caption: `Az $f(x) = \\frac{1}{x - 2}$ függvénynél $x = 2$ függőleges aszimptota: balról $-\\infty$-be, jobbról $+\\infty$-be tart. Páros hatványnál (pl. $\\frac{1}{(x-2)^2}$) mindkét oldalról $+\\infty$-be tart.`,
  },
  {
    type: 'definition',
    term: 'Határérték a végtelenben és vízszintes aszimptota',
    body: `Az $f$ függvénynek a **$+\\infty$-ben** határértéke az $A$ valós szám ($\\lim_{x \\to +\\infty} f(x) = A$), ha kellően nagy $x$-ekre $f(x)$ tetszőlegesen közel marad $A$-hoz. Hasonlóan értelmezzük a $\\lim_{x \\to -\\infty} f(x) = B$ határértéket.

Ha $\\lim_{x \\to +\\infty} f(x) = A$ (vagy $x \\to -\\infty$ esetén), akkor az **$y = A$ egyenes** a grafikon **vízszintes aszimptotája**.`,
  },
  {
    type: 'figure',
    figure: <HorizontalAsymptoteFigure />,
    caption: `A grafikon mind $x \\to +\\infty$, mind $x \\to -\\infty$ irányban rásimul az $y = 2$ vízszintes aszimptotára. Figyeld meg: a görbe véges helyen **metszheti** a vízszintes aszimptotáját!`,
  },
  {
    type: 'rule',
    title: 'Alapfüggvények határértékei a végtelenben és 0 közelében',
    body: `| Függvény | $x \\to +\\infty$ | $x \\to -\\infty$ | $x \\to 0^+$ |
| :--- | :---: | :---: | :---: |
| $\\frac{1}{x^k}$ ($k > 0$) | $0$ | $0$ | $+\\infty$ |
| $a^x$ ($a > 1$, pl. $e^x$, $2^x$) | $+\\infty$ | $0$ | $1$ |
| $a^x$ ($0 < a < 1$, pl. $0{,}5^x$) | $0$ | $+\\infty$ | $1$ |
| $\\ln x$ (ill. $\\lg x$) | $+\\infty$ | nincs ért. | $-\\infty$ |
| $\\sin x$, $\\cos x$ | nem létezik | nem létezik | $0$, ill. $1$ |`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha $f(x) = \\frac{1}{(x - 3)^2}$, mennyi a $\\lim_{x \\to 3} f(x)$ határérték?`,
        options: ['$+\\infty$', '$-\\infty$', 'Nem létezik (eltér a két oldal)', '$0$'],
        correct: 0,
        feedback: `Mivel $(x - 3)^2 > 0$ mind $x < 3$, mind $x > 3$ esetén, a nevező mindkét oldalról pozitív $0$-hoz tart, így mindkét oldali határérték $+\\infty$.`,
      },
      {
        question: `Mi a $\\lim_{x \\to -\\infty} 2^x$ határérték értéke?`,
        options: ['$+\\infty$', '$0$', '$-\\infty$', '$1$'],
        correct: 1,
        feedback: `Negatív, nagy abszolútértékű kitevőkre $2^{-100} = \\frac{1}{2^{100}} \\approx 0$, tehát $\\lim_{x \\to -\\infty} 2^x = 0$ (az $x$-tengely vízszintes aszimptota).`,
      },
      {
        question: `Egy függvényre $\\lim_{x \\to 4^-} f(x) = 5$, $\\lim_{x \\to 4^+} f(x) = 5$, és $f(4) = 9$. Mennyi $\\lim_{x \\to 4} f(x)$?`,
        options: ['$9$', '$7$', '$5$', 'Nem létezik'],
        correct: 2,
        feedback: `A határérték nem függ az $f(4)$ függvényértéktől! Mivel a két féloldali határérték megegyezik és $5$, a határérték $5$.`,
      },
    ],
  },

  // ── 4. Határértékek műveleti szabályai ─────────────────────
  { type: 'section', title: 'Határértékek műveleti szabályai' },
  {
    type: 'rule',
    title: 'Összeg, különbség, szorzat és hányados határértéke',
    body: `Ha $\\lim_{x \\to x_0} f(x) = A$ és $\\lim_{x \\to x_0} g(x) = B$ (**véges** számok), valamint $c \\in \\mathbb{R}$, akkor:

$$
\\begin{aligned}
\\lim_{x \\to x_0} \\bigl(f(x) \\pm g(x)\\bigr) &= A \\pm B, \\\\
\\lim_{x \\to x_0} \\bigl(c \\cdot f(x)\\bigr) &= c \\cdot A, \\\\
\\lim_{x \\to x_0} \\bigl(f(x) \\cdot g(x)\\bigr) &= A \\cdot B, \\\\
\\lim_{x \\to x_0} \\frac{f(x)}{g(x)} &= \\frac{A}{B} \\quad (\\text{ha } B \\ne 0).
\\end{aligned}
$$

Ugyanezek a szabályok érvényesek $x \\to \\pm\\infty$ és féloldali határértékek esetén is.`,
  },
  {
    type: 'rule',
    title: 'Határozatlan alakok — itt NEM elég a műveleti szabály!',
    body: `A fenti szabályok csak véges határértékekre (és nem nulla nevezőre) alkalmazhatók közvetlenül. A következő **határozatlan alakoknál** előre nem látszik az eredmény — mindig átalakítás kell:

$$
\\frac{0}{0}, \\qquad \\frac{\\infty}{\\infty}, \\qquad \\infty - \\infty, \\qquad 0 \\cdot \\infty, \\qquad 1^{\\infty}.
$$

Ezzel szemben a következő alakok **határozottak** (nem igényelnek trükköt):
- $\\frac{c}{\\infty} = 0$ ($c \\in \\mathbb{R}$),
- $\\infty + \\infty = +\\infty$,
- $\\frac{\\infty}{c} = \\pm\\infty$ ($c \\ne 0$, előjel szerint).`,
  },
  {
    type: 'tip',
    title: 'Rendőrelv (közrefogási tétel) szemléletesen',
    body: `Ha $x_0$ környezetében $g(x) \\le f(x) \\le h(x)$, és a két „szélső” függvény ugyanahhoz az $A$ határértékhez tart ($\\lim g(x) = \\lim h(x) = A$), akkor a közé szorított $f(x)$ sem tud másfelé menni: $\\lim f(x) = A$. Ezzel igazolható például, hogy $\\lim_{x \\to \\infty} \\frac{\\sin x}{x} = 0$, hiszen $-\\frac{1}{x} \\le \\frac{\\sin x}{x} \\le \\frac{1}{x}$ ($x > 0$).`,
  },

  // ── 5. A 0/0 típusú határozatlanság feloldása ──────────────
  { type: 'section', title: 'A 0/0 típusú határozatlanság feloldása' },
  {
    type: 'text',
    body: `Ha $x \\to x_0$ behelyettesítésekor a számláló és a nevező is $0$, akkor (polinomok esetén) mindkettőben benne van az **$(x - x_0)$ gyöktényező**. Mivel határérték számításakor $x \\ne x_0$, a közös $(x - x_0)$ tényezővel **szabad egyszerűsíteni**!`,
  },
  {
    type: 'figure',
    figure: <ZeroOverZeroFigure />,
    caption: `Az $f(x) = \\frac{x^2 - 1}{x - 1}$ és a $g(x) = x + 1$ függvény minden $x \\ne 1$ helyen megegyezik, ezért az $x \\to 1$ határértékük is azonos: $2$.`,
  },
  {
    type: 'rule',
    title: 'Módszer 1: Szorzattá alakítás és egyszerűsítés (polinomok)',
    body: `Polinomok hányadosánál ($\\frac{0}{0}$ esetén):
1. Alakítsd szorzattá a számlálót és a nevezőt is! Használd a nevezetes azonosságokat ($a^2 - b^2$, $a^3 \\pm b^3$), kiemelést, vagy a másodfokú képletet ($ax^2 + bx + c = a(x - x_1)(x - x_2)$).
2. Egyszerűsíts a közös $(x - x_0)$ tényezővel (mivel $x \\ne x_0$).
3. Helyettesítsd be $x_0$-t a maradék kifejezésbe!

**Példa:**
$$
\\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{(x - 2)(x + 1)} = \\lim_{x \\to 2} \\frac{x + 2}{x + 1} = \\frac{4}{3}.
$$`,
  },
  {
    type: 'rule',
    title: 'Módszer 2: Bővítés konjugálttal (négyzetgyökös kifejezések)',
    body: `Ha a $\\frac{0}{0}$ kifejezésben **négyzetgyök** szerepel (pl. $\\sqrt{x + a} - b$), bővítsd a törtet a gyökös rész **konjugáltjával** ($\\sqrt{x + a} + b$), és alkalmazd az $(A - B)(A + B) = A^2 - B^2$ azonosságot!

**Példa:**
$$
\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4} = \\lim_{x \\to 4} \\frac{(\\sqrt{x} - 2)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{x} + 2)} = \\lim_{x \\to 4} \\frac{x - 4}{(x - 4)(\\sqrt{x} + 2)} = \\lim_{x \\to 4} \\frac{1}{\\sqrt{x} + 2} = \\frac{1}{4}.
$$`,
  },
  {
    type: 'tip',
    title: 'Beépített ellenőrzés szorzattá alakításnál',
    body: `Ha $x \\to x_0$ behelyettesítése $0$-t adott, akkor az $(x - x_0)$ tényezőnek **kötelezően** meg kell jelennie a számlálóban is és a nevezőben is. Ha nem jelenik meg, biztosan elszámoltál egy előjelet a szorzattá alakításnál!`,
  },

  // ── 6. Az ∞/∞ és az ∞ − ∞ határozatlanság ──────────────────
  { type: 'section', title: 'Az ∞/∞ és az ∞ − ∞ határozatlanság' },
  {
    type: 'rule',
    title: 'Racionális törtfüggvény a végtelenben (∞/∞): osztás a legnagyobb hatvánnyal',
    body: `Ha $x \\to \\pm\\infty$ esetén polinomok hányadosát vizsgáljuk, **osszuk el a számlálót és a nevezőt is a nevező legnagyobb $x$-hatványával** (vagy emeljük ki a főtagokat)! A $\\frac{c}{x^k}$ alakú tagok mind $0$-hoz tartanak.

Az eredményt egyedül a számláló ($n$) és a nevező ($m$) **fokszáma** és főegyütthatója ($a_n$, $b_m$) dönti el:
- Ha $n < m$: a határérték **$0$** (vízszintes aszimptota: $y = 0$).
- Ha $n = m$: a határérték **$\\frac{a_n}{b_m}$** (vízszintes aszimptota: $y = \\frac{a_n}{b_m}$).
- Ha $n > m$: a határérték **$+\\infty$ vagy $-\\infty$** (a főtagok hányadosának előjele szerint; nincs vízszintes aszimptota).`,
  },
  {
    type: 'figure',
    figure: <InfOverInfFigure />,
    caption: `A racionális törtfüggvények végtelenbeli határértékének három esete a fokszámok ($n$ és $m$) viszonya alapján.`,
  },
  {
    type: 'rule',
    title: 'Az ∞ − ∞ típus feloldása (gyökös különbségek)',
    body: `Ha $x \\to +\\infty$ esetén $\\sqrt{A(x)} - \\sqrt{B(x)}$ vagy $\\sqrt{A(x)} - B(x)$ alakú **$\\infty - \\infty$** határozatlanságot kapsz, bővítsd a kifejezést a **konjugálttal** (mintha a nevezője $1$ lenne):

$$
\\sqrt{A} - B = \\frac{(\\sqrt{A} - B)(\\sqrt{A} + B)}{\\sqrt{A} + B} = \\frac{A - B^2}{\\sqrt{A} + B}.
$$

Így az $\\infty - \\infty$ alak **$\\frac{\\infty}{\\infty}$ alakká** alakul, amit már a legnagyobb hatvánnyal osztva kiszámíthatsz!`,
  },
  {
    type: 'tip',
    title: 'Vigyázz a gyök alatti x² kiemelésénél, ha x → −∞!',
    body: `Mindig tartsd észben, hogy $\\sqrt{x^2} = \\lvert x \\rvert$!
- Ha $x \\to +\\infty$, akkor $x > 0$, így $\\sqrt{x^2} = x$.
- Ha $x \\to -\\infty$, akkor $x < 0$, így $\\sqrt{x^2} = -x$!

Például $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 1}}{x} = \\lim_{x \\to -\\infty} \\frac{-x\\sqrt{1 + 1/x^2}}{x} = -1$, nem $+1$!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$?`,
        options: ['$0$', '$3$', '$6$', 'Nem létezik'],
        correct: 2,
        feedback: `$\\frac{x^2 - 9}{x - 3} = \\frac{(x - 3)(x + 3)}{x - 3} = x + 3$ ($x \\ne 3$), így $x \\to 3$ esetén a határérték $3 + 3 = 6$.`,
      },
      {
        question: `Mennyi $\\lim_{x \\to +\\infty} \\frac{4x^3 - 2x + 5}{2x^3 + 7x^2}$?`,
        options: ['$0$', '$2$', '$\\frac{5}{7}$', '$+\\infty$'],
        correct: 1,
        feedback: `A számláló és a nevező is harmadfokú ($n = m = 3$), így a határérték a főegyütthatók hányadosa: $\\frac{4}{2} = 2$.`,
      },
      {
        question: `Mennyi $\\lim_{x \\to +\\infty} \\frac{5x^2 + 1}{x^3 - 4x}$?`,
        options: ['$5$', '$+\\infty$', '$0$', '$-\\frac{1}{4}$'],
        correct: 2,
        feedback: `A számláló fokszáma ($2$) kisebb a nevező fokszámánál ($3$), ezért $x^3$-nal osztva a számláló $0$-hoz, a nevező $1$-hez tart: a határérték $0$.`,
      },
    ],
  },

  // ── 7. Nevezetes határértékek ──────────────────────────────
  { type: 'section', title: 'Nevezetes határértékek' },
  {
    type: 'rule',
    title: 'A két legfontosabb nevezetes határérték',
    body: `Emelt szinten az alábbi két nevezetes határértéket (és közvetlen változataikat) kívülről kell ismerni és alkalmazni:

1. **Trigonometrikus nevezetes határérték** ($x$ **radiánban**!):
$$
\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\qquad \\text{általánosabban:} \\quad \\lim_{x \\to 0} \\frac{\\sin(kx)}{kx} = 1 \\quad (k \\ne 0).
$$

2. **Az Euler-szám ($e$) határértéke** ($1^\\infty$ típus):
$$
\\lim_{x \\to \\pm\\infty} \\left(1 + \\frac{1}{x}\\right)^x = e \\approx 2{,}71828, \\qquad \\text{általánosabban:} \\quad \\lim_{x \\to \\pm\\infty} \\left(1 + \\frac{a}{x}\\right)^x = e^a.
$$`,
  },
  {
    type: 'figure',
    figure: <FamousLimitsFigure />,
    caption: `Balra: a $\\frac{\\sin x}{x}$ görbe az origóban az $(0; 1)$ lyukhoz tart. Jobbra: az $(1 + \\frac{1}{x})^x$ görbe alulról simul az $y = e \\approx 2{,}718$ vízszintes aszimptotához.`,
  },
  {
    type: 'rule',
    title: 'Gyakori következmények a két nevezetes határértékből',
    body: `A két alapképletből közvetlenül adódnak:
- $\\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} = \\frac{a}{b}$ (bővítünk $a$-val: $\\frac{a}{b} \\cdot \\frac{\\sin(ax)}{ax} \\to \\frac{a}{b} \\cdot 1$),
- $\\lim_{x \\to 0} \\frac{\\operatorname{tg} x}{x} = \\lim_{x \\to 0} \\frac{\\sin x}{x} \\cdot \\frac{1}{\\cos x} = 1 \\cdot 1 = 1$,
- $\\lim_{x \\to 0} (1 + x)^{1/x} = e$ (a $t = \\frac{1}{x}$ helyettesítéssel).`,
  },
  {
    type: 'tip',
    title: 'Mindig a szinusz argumentumát hozd létre a nevezőben!',
    body: `A $\\sin(5x)$ belsejéhez **nem szabad** hozzányúlni (nem emelhető ki az $5$-ös!). Ehelyett a nevezőt alakítsd át:
$$
\\frac{\\sin(5x)}{2x} = \\frac{5}{2} \\cdot \\frac{\\sin(5x)}{5x} \\xrightarrow{x \\to 0} \\frac{5}{2} \\cdot 1 = \\frac{5}{2}.
$$
Ugyanígy az $e$-s alaknál is: ha belül $\\frac{a}{x}$ van, a kitevőben hozd létre a reciprokát ($\\frac{x}{a}$), és kompenzálj a külső hatványban!`,
  },

  // ── 8. Folytonosság és szakadástípusok ─────────────────────
  { type: 'section', title: 'Folytonosság és szakadástípusok' },
  {
    type: 'definition',
    term: 'Függvény folytonossága egy pontban',
    body: `Az $f$ függvény **folytonos** az $x_0$ helyen, ha egyszerre teljesül a következő **három feltétel**:
1. $f$ **értelmezve van** $x_0$-ban (létezik $f(x_0)$),
2. **létezik** a véges $\\lim_{x \\to x_0} f(x)$ határérték (azaz $A_- = A_+ \\in \\mathbb{R}$),
3. a határérték **megegyezik a függvényértékkel**:

$$
\\lim_{x \\to x_0} f(x) = f(x_0).
$$

Egy függvény egy intervallumon folytonos, ha annak minden pontjában folytonos (szemléletesen: a grafikonja a ceruza felemelése nélkül megrajzolható).`,
  },
  {
    type: 'rule',
    title: 'Elemi függvények folytonossága',
    body: `Minden **elemi függvény** — polinomok, racionális törtfüggvények, gyök-, hatvány-, exponenciális, logaritmus-, szinusz-, koszinusz- és tangensfüggvény, valamint ezek összege, szorzata, hányadosa és összetettje — **folytonos a teljes értelmezési tartományán**!

Ezért folytonossági vizsgálatkor elég megkeresni a „gyanús” helyeket: ahol a nevező $0$, vagy ahol darabonként definiált függvény képlete megváltozik.`,
  },
  {
    type: 'figure',
    figure: <ContinuityTypesFigure />,
    caption: `A folytonos pont mellett a három legfontosabb szakadástípus: megszüntethető (lyuk), ugrásos ($A_- \\ne A_+$) és végtelen szakadás (függőleges aszimptota).`,
  },
  {
    type: 'definition',
    term: 'Szakadási pontok típusai',
    body: `Ha $f$ nem folytonos $x_0$-ban, akkor $x_0$ **szakadási pont** (diszkontinuitási hely):
- **Megszüntethető szakadás (lyuk):** létezik a véges $\\lim_{x \\to x_0} f(x) = A$ határérték, de $f(x_0)$ nem létezik vagy $f(x_0) \\ne A$. Egyetlen pont átdefiniálásával ($f(x_0) := A$) folytonossá tehető!
- **Ugrásos (elsőfajú) szakadás:** létezik a véges bal és jobb oldali határérték, de $A_- \\ne A_+$.
- **Végtelen (másodfajú) szakadás:** legalább az egyik oldali határérték $\\pm\\infty$ (függőleges aszimptota) vagy egyáltalán nem létezik (pl. $\\sin\\frac{1}{x}$ a $0$-ban).`,
  },
  {
    type: 'rule',
    title: 'Darabonként definiált függvény folytonossá tétele (emelt kedvenc!)',
    body: `Ha egy darabonként definiált függvény képlete $x_0$-nál vált, és az a kérdés, hogy milyen paraméterrel folytonos $x_0$-ban, akkor a következő **hármas egyenlőséget** kell felírnod:

$$
\\lim_{x \\to x_0^-} f(x) = f(x_0) = \\lim_{x \\to x_0^+} f(x).
$$

Mindkét oldali határértéket ki kell számolni — csak akkor folytonos a függvény, ha mindhárom érték ugyanaz a véges szám!`,
  },
  {
    type: 'tip',
    title: 'Különböztesd meg a lyukat a függőleges aszimptotától!',
    body: `Racionális törtfüggvénynél ahol a nevező $0$, nem mindig van függőleges aszimptota!
- Ha a számláló is $0$ ($\\frac{0}{0}$), és egyszerűsítés után a nevező már nem $0$, akkor ott **lyuk** (megszüntethető szakadás) van.
- Ha a számláló nem $0$ ($\\frac{c}{0}$, $c \\ne 0$), akkor ott **függőleges aszimptota** (végtelen szakadás) van.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $\\lim_{x \\to 0} \\frac{\\sin(4x)}{x}$?`,
        options: ['$1$', '$\\frac{1}{4}$', '$4$', '$0$'],
        correct: 2,
        feedback: `$\\frac{\\sin(4x)}{x} = 4 \\cdot \\frac{\\sin(4x)}{4x} \\to 4 \\cdot 1 = 4$.`,
      },
      {
        question: `Mennyi $\\lim_{x \\to +\\infty} \\left(1 + \\frac{3}{x}\\right)^x$?`,
        options: ['$e$', '$3e$', '$e^3$', '$1$'],
        correct: 2,
        feedback: `Az általános nevezetes határérték szerint $\\lim_{x \\to \\infty} \\left(1 + \\frac{a}{x}\\right)^x = e^a$, itt $a = 3$, tehát $e^3$.`,
      },
      {
        question: `Milyen típusú szakadása van az $f(x) = \\frac{x^2 - 4}{x - 2}$ függvénynek az $x = 2$ helyen?`,
        options: ['Folytonos', 'Megszüntethető szakadás (lyuk)', 'Ugrásos szakadás', 'Végtelen szakadás (aszimptota)'],
        correct: 1,
        feedback: `Mivel $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} (x + 2) = 4$ (véges), csak $f(2)$ nincs értelmezve, ez megszüntethető szakadás (lyuk).`,
      },
    ],
  },

  // ── 9. A Bolzano–Darboux-tulajdonság ───────────────────────
  { type: 'section', title: 'A Bolzano–Darboux-tulajdonság' },
  {
    type: 'rule',
    title: 'Bolzano-tétel (gyöklétezés) és Darboux-tulajdonság',
    body: `Ha az $f$ függvény **folytonos** a zárt $[a; b]$ intervallumon, akkor:
- **Bolzano-tétel:** ha a két végpontban a függvényértékek **ellentétes előjelűek**, azaz $f(a) \\cdot f(b) < 0$, akkor az $(a; b)$ nyílt intervallumon **létezik legalább egy $c$ zérushely**, amelyre $f(c) = 0$.
- **Bolzano–Darboux-tulajdonság (köztesérték-tétel):** $f$ az $f(a)$ és $f(b)$ közötti **minden** $y_0$ értéket felvesz legalább egyszer az $(a; b)$ intervallumon.

Szemléletesen: ha a ceruza felemelése nélkül kötsz össze egy $x$-tengely alatti és egy $x$-tengely feletti pontot, akkor legalább egyszer át kell metszened az $x$-tengelyt!`,
  },
  {
    type: 'tip',
    title: 'Hogyan bizonyíts egyetlen gyököt az érettségin?',
    body: `A Bolzano-tétel önmagában **legalább egy** gyököt garantál. Ha az a feladat, hogy **pontosan egy** gyök van az $(a; b)$ intervallumon, két dolgot kell leírnod:
1. **Létezés:** $f$ folytonos $[a; b]$-n és $f(a) \\cdot f(b) < 0$ (Bolzano-tétel).
2. **Egyértelműség:** $f$ **szigorúan monoton** az $[a; b]$ intervallumon (pl. növekvő függvények összege, vagy később a deriváltja végig pozitív), ezért legfeljebb egyszer metszheti az $x$-tengelyt.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $f(x) = x^3 + 2x - 4$ folytonos függvényre $f(1) = -1$ és $f(2) = 8$. Mit garantál a Bolzano-tétel?`,
        options: [
          'Az $(1; 2)$ intervallumon legalább egy zérushelye van.',
          'Az $(1; 2)$ intervallumon nincs zérushelye.',
          'A zérushely pontosan $x = 1{,}5$.',
          'A függvénynek csak $1$ és $2$ között lehet zérushelye.',
        ],
        correct: 0,
        feedback: `Mivel $f$ polinomként mindenütt folytonos, és $f(1) = -1 < 0 < 8 = f(2)$, a Bolzano-tétel garantálja, hogy $(1; 2)$-ben van legalább egy $c$, amelyre $f(c) = 0$.`,
      },
      {
        question: `Miért NEM alkalmazható a Bolzano-tétel az $f(x) = \\frac{1}{x}$ függvényre a $[-1; 1]$ intervallumon, pedig $f(-1) = -1 < 0$ és $f(1) = 1 > 0$?`,
        options: [
          'Mert $f(-1) \\cdot f(1) > 0$.',
          'Mert $f$ nem folytonos a $[-1; 1]$ intervallumon ($x = 0$-ban szakadása van).',
          'Mert a végpontok túl közel vannak.',
          'Alkalmazható, csak a gyök $0$.',
        ],
        correct: 1,
        feedback: `A Bolzano-tétel elengedhetetlen feltétele a folytonosság a teljes zárt intervallumon! Az $1/x$-nek $x = 0$-ban végtelen szakadása van, és valóban nincs zérushelye.`,
      },
      {
        question: `Ha $f(x) = \\begin{cases} 2x + a, & x \\le 1 \\\\ x^2 + 3, & x > 1 \\end{cases}$, mely $a$ esetén folytonos $f$ az $x = 1$ helyen?`,
        options: ['$a = 1$', '$a = 2$', '$a = 3$', '$a = 4$'],
        correct: 1,
        feedback: `Bal oldali határérték és $f(1)$: $2 \\cdot 1 + a = 2 + a$. Jobb oldali határérték: $1^2 + 3 = 4$. A folytonossághoz $2 + a = 4 \\Rightarrow a = 2$.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Határérték véges helyen:** $\\lim_{x \\to x_0} f(x) = A$ azt írja le, mihez tart $f(x)$ az $x_0$ közvetlen környezetében — magától $f(x_0)$-tól függetlenül.`,
      `**Féloldali határértékek:** kétoldali határérték akkor és csak akkor létezik, ha $A_- = A_+$. Darabonkénti képletnél, abszolútértéknél és $\\frac{c}{0}$-nál mindig vizsgáld külön a két oldalt!`,
      `**Aszimptoták:** $\\lim_{x \\to x_0^\\pm} f(x) = \\pm\\infty$ adja a függőleges ($x = x_0$), $\\lim_{x \\to \\pm\\infty} f(x) = A$ a vízszintes ($y = A$) aszimptotát.`,
      `**$\\frac{0}{0}$ feloldása:** polinomoknál szorzattá alakítás és egyszerűsítés $(x - x_0)$-val; gyökös kifejezéseknél bővítés konjugálttal.`,
      `**$\\frac{\\infty}{\\infty}$ és $\\infty - \\infty$:** racionális törtfüggvénynél osztás a nevező legnagyobb hatványával ($n < m \\Rightarrow 0$, $n = m \\Rightarrow a_n/b_m$, $n > m \\Rightarrow \\pm\\infty$); gyökös különbségnél konjugált, majd osztás ($\\sqrt{x^2} = \\lvert x \\rvert$!).`,
      `**Nevezetes határértékek:** $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ (radiánban!) és $\\lim_{x \\to \\pm\\infty} \\left(1 + \\frac{a}{x}\\right)^x = e^a$.`,
      `**Folytonosság:** $f$ folytonos $x_0$-ban $\\iff$ létezik $f(x_0)$, létezik $\\lim_{x \\to x_0} f(x)$, és egyenlők. Szakadások: megszüntethető (lyuk), ugrásos ($A_- \\ne A_+$), végtelen (aszimptota).`,
      `**Bolzano–Darboux:** zárt $[a; b]$-n folytonos $f$ esetén $f(a) \\cdot f(b) < 0 \\Rightarrow$ létezik gyök $(a; b)$-ben; szigorú monotonitással együtt pontosan egy gyök.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a 10 lépésenként kidolgozott példát, az 5 leggyakoribb érettségi tévhitet és a 3 javítási útmutató szerint pontozott emelt szintű feladatot!`,
  },
];
