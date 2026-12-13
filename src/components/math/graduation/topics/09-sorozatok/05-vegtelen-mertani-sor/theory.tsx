import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BouncingBallFigure,
  EpsilonBandFigure,
  GeometricPowerLimitFigure,
  NestedSquaresFigure,
  NestedTrianglesCirclesFigure,
  PartialSumsConvergenceFigure,
  RepeatingDecimalFigure,
  UnitSquareSeriesFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.5 Sorozat határértéke, végtelen mértani sor (CSAK EMELT SZINT) – ELMÉLET.
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák PONTOSAN!
 */
export const vegtelenMertaniSorTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A **sorozat határértéke** és a **végtelen mértani sor** a magyar matematika érettségin **kizárólag emelt szintű** tananyag. Az emelt vizsga I. részében rendszeresen szerepel racionális, gyökös vagy exponenciális határérték-számítás, illetve szakaszos tizedes tört átírása; a II. részben pedig az egyik legklasszikusabb 12–16 pontos feladattípus az egymásba írt síkidomok (négyzetek, háromszögek, körök) kerület- és területösszege, a pattogó labda, valamint a paraméteres egyenlet végtelen mértani sorral. A legtöbb pontot két tipikus hiba viszi el: a $\\lvert q \\rvert < 1$ konvergenciafeltétel elmaradása, illetve a területösszegnél a $\\lambda$ hasonlósági arány használata $\\lambda^2$ helyett.`,
    typicalTasks: [
      'Határozd meg racionális törtek, gyökös különbségek vagy exponenciális kifejezések határértékét, illetve igazold a határértéket az $\\varepsilon$-küszöbindex definícióval!',
      'Írj át tisztán és vegyesen szakaszos végtelen tizedes törteket közönséges tört alakba végtelen mértani sor összegével!',
      'Számítsd ki egymásba írt síkidomok (négyzetek, szabályos háromszögek, körök) végtelen sorozatának kerület- és területösszegét!',
      'Oldj meg valós (fizikai, fraktálos) feladatot végtelen mértani sorral — például pattogó labda teljes megtett útja, Koch-hópehely, Sierpiński-háromszög!',
      'Oldj meg paraméteres egyenletet vagy egyenlőtlenséget végtelen mértani sorral, szigorúan ellenőrizve a $\\lvert q(x) \\rvert < 1$ konvergenciatartományt!',
    ],
  },
  {
    type: 'text',
    body: `A véges összegek és az $n$-edik tag képlete után az emelt szinten belépünk a **végtelen folyamatok** világába: megvizsgáljuk, milyen értékhez tart egy $(a_n)$ számsorozat, ha $n$ minden határon túl nő ($n \\to \\infty$), és mikor adható meg pontos, véges számmal egy végtelen sok tagból álló mértani sor összege.`,
  },

  // ── 1. Konvergens és divergens sorozat ──────────────────────
  { type: 'section', title: 'Konvergens és divergens sorozat, a határérték definíciója' },
  {
    type: 'text',
    body: `Szemléletesen akkor mondjuk, hogy az $(a_n)$ sorozat határértéke az $A \\in \\mathbb{R}$ szám, ha az $a_n$ tagok $n$ növekedésével **tetszőlegesen közel** kerülnek $A$-hoz, és ott is maradnak. Például $a_n = \\frac{1}{n}$ esetén a tagok ($1; 0{,}5; 0{,}333\\dots; 0{,}001; \\dots$) egyre közelebb simulnak a $0$-hoz, ezért $\\lim_{n \\to \\infty} \\frac{1}{n} = 0$. A pontos matematikai megfogalmazást az úgynevezett **$\\varepsilon$-küszöbindex definíció** adja meg.`,
  },
  {
    type: 'definition',
    term: 'Sorozat határértéke (konvergens sorozat)',
    body: `Az $(a_n)$ valós számsorozat **határértéke** az $A \\in \\mathbb{R}$ szám — jelölése $\\lim_{n \\to \\infty} a_n = A$ vagy $a_n \\to A$ —, ha **minden** $\\varepsilon > 0$ valós számhoz létezik olyan $n_0$ küszöbindex, amelyre minden $n > n_0$ index esetén teljesül, hogy
$$
\\lvert a_n - A \\rvert < \\varepsilon.
$$
Röviden:
$$
\\forall \\varepsilon > 0 \\; \\exists n_0 \\in \\mathbb{R} \\; \\forall n > n_0 : \\; \\lvert a_n - A \\rvert < \\varepsilon.
$$
Ha egy sorozatnak létezik (véges) valós határértéke, akkor a sorozatot **konvergensnek** nevezzük.`,
  },
  {
    type: 'figure',
    figure: <EpsilonBandFigure maxWidth={540} />,
    caption: 'Az A körüli (A − ε; A + ε) sávon kívül legfeljebb véges sok tag maradhat; az n₀ küszöbindex után az összes tag a sávon belül van.',
  },
  {
    type: 'definition',
    term: 'Divergens sorozat és végtelen határérték',
    body: `Ha az $(a_n)$ sorozatnak **nincs véges valós határértéke**, akkor **divergensnek** nevezzük. Két tipikus esete van:
- **Végtelenbe tartó sorozat:** $\\lim_{n \\to \\infty} a_n = +\\infty$ (ha minden $K > 0$ korláthoz van $n_0$, amelytől kezdve $a_n > K$; pl. $a_n = n^2$), illetve $\\lim_{n \\to \\infty} a_n = -\\infty$ (pl. $a_n = -3n$).
- **Oszcilláló (ingadozó) sorozat:** nincs sem véges, sem végtelen határértéke (pl. $a_n = (-1)^n$, amely $-1$ és $+1$ között ugrál).`,
  },
  {
    type: 'rule',
    title: 'Konvergens sorozatok alaptulajdonságai',
    body: `1. **Egyértelműség:** egy sorozatnak legfeljebb **egy** határértéke lehet.
2. **Korlátosság:** minden konvergens sorozat **korlátos** (van olyan $M > 0$, hogy $\\lvert a_n \\rvert \\le M$ minden $n$-re). Fordítva viszont **nem** igaz: a $(-1)^n$ korlátos, mégis divergens!
3. **Monotonitási tétel:** minden **monoton és korlátos** sorozat konvergens (monoton növekvő és felülről korlátos $\\implies$ konvergens; monoton csökkenő és alulról korlátos $\\implies$ konvergens).
4. **Véges sok tag nem számít:** ha egy sorozat elején véges sok tagot megváltoztatunk vagy elhagyunk, a konvergencia és a határérték **nem változik**.`,
  },
  {
    type: 'tip',
    title: 'Hogyan keress n₀ küszöbindexet érettségi feladatban?',
    body: `Ha egy feladat adott $\\varepsilon$-hoz (pl. $\\varepsilon = 0{,}01$) kérdezi a küszöbindexet, oldd meg a $\\lvert a_n - A \\rvert < \\varepsilon$ egyenlőtlenséget $n$-re! Például $a_n = \\frac{2n + 1}{n} = 2 + \\frac{1}{n}$ esetén $\\left\\lvert a_n - 2 \\right\\rvert = \\frac{1}{n} < 0{,}01 \\iff n > 100$, tehát $n_0 = 100$ megfelelő (a $101$-edik tagtól minden tag bent van a sávban).`,
  },

  // ── 2. Alapvető határértékek, műveleti szabályok, rendőrelv ─
  { type: 'section', title: 'Alapvető határértékek, műveleti szabályok és a rendőrelv' },
  {
    type: 'rule',
    title: 'Alapvető (nevezetes) határértékek',
    body: `Az emelt szintű feladatok mindegyike ezekre az alaphatárértékekre vezethető vissza ($c \\in \\mathbb{R}$ konstans):
- **Konstans sorozat:** $\\lim_{n \\to \\infty} c = c$.
- **Reciprok hatványok:** $\\lim_{n \\to \\infty} \\frac{1}{n} = 0$, és általában $\\lim_{n \\to \\infty} \\frac{c}{n^k} = 0$ minden $k > 0$ kitevőre.
- **Konstans $n$-edik gyöke:** $\\lim_{n \\to \\infty} \\sqrt[n]{c} = 1$ minden $c > 0$ esetén, és $\\lim_{n \\to \\infty} \\sqrt[n]{n} = 1$.
- **Euler-féle szám ($e$):** $\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2{,}71828$, és általánosabban $\\lim_{n \\to \\infty} \\left(1 + \\frac{k}{n}\\right)^n = e^k$.`,
  },
  {
    type: 'rule',
    title: 'A qⁿ mértani sorozat határértéke (teljes esetszétválasztás)',
    body: `A $q^n$ sorozat viselkedése kizárólag a $q$ alap értékétől függ — ezt a táblázatot kívülről kell tudni:

| A $q$ értéke | Viselkedés | $\\lim_{n \\to \\infty} q^n$ |
| --- | --- | --- |
| $q > 1$ | Monoton nő, felülről nem korlátos | $+\\infty$ (divergens) |
| $q = 1$ | Konstans $1$ | $1$ (konvergens) |
| $\\lvert q \\rvert < 1$ (azaz $-1 < q < 1$) | Nullához tart (negatív $q$-nál alternálva) | $0$ (konvergens) |
| $q = -1$ | $-1$ és $+1$ között ugrál | nem létezik (divergens) |
| $q < -1$ | Előjelet váltva korlátlanul nő | nem létezik (divergens) |`,
  },
  {
    type: 'figure',
    figure: <GeometricPowerLimitFigure maxWidth={540} />,
    caption: 'A qⁿ sorozat öt jellegzetes esete. Konvergens pontosan akkor, ha −1 < q ≤ 1, és nullához tart pontosan akkor, ha |q| < 1.',
  },
  {
    type: 'rule',
    title: 'Műveleti szabályok konvergens sorozatokkal és a rendőrelv',
    body: `Ha $\\lim_{n \\to \\infty} a_n = A$ és $\\lim_{n \\to \\infty} b_n = B$ (mindkettő **véges**!), akkor:
1. **Összeg és különbség:** $\\lim (a_n \\pm b_n) = A \\pm B$.
2. **Szorzat és konstans szorzó:** $\\lim (c \\cdot a_n) = c \\cdot A$, illetve $\\lim (a_n \\cdot b_n) = A \\cdot B$.
3. **Hányados:** ha $B \\ne 0$ (és $b_n \\ne 0$), akkor $\\lim \\frac{a_n}{b_n} = \\frac{A}{B}$.
4. **Rendőrelv (közrefogási tétel):** ha egy küszöbindex után $b_n \\le a_n \\le c_n$ teljesül, és $\\lim_{n \\to \\infty} b_n = \\lim_{n \\to \\infty} c_n = A$, akkor a közrefogott sorozat is konvergens, és $\\lim_{n \\to \\infty} a_n = A$.`,
  },
  {
    type: 'tip',
    title: 'Mikor a rendőrelv a leggyorsabb fegyver?',
    body: `Ha a sorozatban korlátos tényező szerepel — például $\\sin n$, $\\cos n$ vagy $(-1)^n$ —, osztva egy végtelenbe tartó taggal (pl. $\\frac{\\sin n}{n}$), a műveleti szabály közvetlenül nem alkalmazható, mert $\\sin n$ divergens. A rendőrelvvel viszont egy sor: $-\\frac{1}{n} \\le \\frac{\\sin n}{n} \\le \\frac{1}{n}$, és mivel mindkét szélső sorozat $0$-hoz tart, $\\lim \\frac{\\sin n}{n} = 0$!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás igaz az $a_n = (-1)^n$ sorozatra?`,
        options: [
          `Konvergens, határértéke $0$`,
          `Korlátos, de divergens`,
          `Végtelenbe tartó divergens sorozat`,
          `Monoton csökkenő és korlátos`,
        ],
        correct: 1,
        feedback: `Minden tagra $\\lvert (-1)^n \\rvert = 1$, tehát korlátos, de $-1$ és $+1$ között oszcillál, ezért nincs határértéke (divergens).`,
      },
      {
        question: `Mely $q \\in \\mathbb{R}$ értékekre igaz, hogy $\\lim_{n \\to \\infty} q^n = 0$?`,
        options: [`$0 < q < 1$`, `$-1 < q \\le 1$`, `$-1 < q < 1$`, `$q < 1$`],
        correct: 2,
        feedback: `Pontosan $\\lvert q \\rvert < 1$, azaz $-1 < q < 1$ esetén tart $0$-hoz ($q = 1$-nél a határérték $1$, $q \\le -1$-nél pedig divergens).`,
      },
      {
        question: `Mennyi $\\lim_{n \\to \\infty} \\frac{\\cos(3n)}{n^2 + 1}$ határértéke?`,
        options: [`$1$`, `$3$`, `Nem létezik`, `$0$`],
        correct: 3,
        feedback: `Mivel $-1 \\le \\cos(3n) \\le 1$, ezért $-\\frac{1}{n^2 + 1} \\le \\frac{\\cos(3n)}{n^2 + 1} \\le \\frac{1}{n^2 + 1}$, és mindkét szélső sorozat $0$-hoz tart, így a rendőrelv szerint a határérték $0$.`,
      },
    ],
  },

  // ── 3. Határérték-számítási technikák ───────────────────────
  { type: 'section', title: 'Határérték-számítási technikák: törtek, gyökök és exponenciális tagok' },
  {
    type: 'text',
    body: `A határérték-számítás során gyakran **határozatlan alakokkal** találkozunk: $\\frac{\\infty}{\\infty}$, $\\infty - \\infty$ vagy $1^\\infty$. Ezekből nem lehet közvetlenül következtetni a végeredményre — először algebrai átalakítással fel kell oldani a határozatlanságot!`,
  },
  {
    type: 'rule',
    title: 'Három kötelező érettségi technika',
    body: `1. **Racionális törtek ($\\frac{\\infty}{\\infty}$):** emeld ki (vagy oszd el a számlálót és a nevezőt) a **nevező legmagasabb $n$-hatványával**!
   - Ha a számláló és nevező fokszáma **egyenlő**: a határérték a **főegyütthatók hányadosa**.
   - Ha a nevező fokszáma **nagyobb**: a határérték **$0$**.
   - Ha a számláló fokszáma **nagyobb**: a sorozat **divergens** ($\\pm\\infty$).
2. **Gyökös különbségek ($\\infty - \\infty$):** bővíts a **konjugált kifejezéssel** a $(a - b)(a + b) = a^2 - b^2$ azonosság alapján! Például $\\sqrt{n^2 + 3n} - n = \\frac{(n^2 + 3n) - n^2}{\\sqrt{n^2 + 3n} + n} = \\frac{3n}{n(\\sqrt{1 + 3/n} + 1)} \\to \\frac{3}{2}$.
3. **Exponenciális törtek ($\\frac{\\infty}{\\infty}$):** oszd el a számlálót és a nevezőt a **legnagyobb abszolút értékű alap $n$-edik hatványával**! Például $\\frac{3^n + 2^n}{5 \\cdot 3^n - 1} = \\frac{1 + (2/3)^n}{5 - (1/3)^n} \\to \\frac{1 + 0}{5 - 0} = \\frac{1}{5}$.`,
  },
  {
    type: 'tip',
    title: 'Növekedési sorrend a végtelenben (ellenőrző skála)',
    body: `Ha különböző típusú tagok versenyeznek egy törtben $n \\to \\infty$ mellett, mindig a **gyorsabban növekvő** dominál:
$$
\\ln n \\;\\ll\\; n^k \\; (k > 0) \\;\\ll\\; a^n \\; (a > 1) \\;\\ll\\; n! \\;\\ll\\; n^n.
$$
Például $\\lim_{n \\to \\infty} \\frac{n^{10}}{2^n} = 0$, mert bármely exponenciális függvény ($2^n$) végül legyőzi a hatványfüggvényt ($n^{10}$).`,
  },

  // ── 4. A végtelen mértani sor ───────────────────────────────
  { type: 'section', title: 'A végtelen mértani sor fogalma, konvergenciafeltétele és összegképlete' },
  {
    type: 'text',
    body: `Adott egy $(a_n)$ mértani sorozat: $a_1, a_1 q, a_1 q^2, \\dots, a_1 q^{n-1}, \\dots$. Ha a tagokat egymás után összeadjuk, megkapjuk az **$n$-edik részletösszeget** ($q \\ne 1$ esetén):
$$
S_n = a_1 + a_1 q + a_1 q^2 + \\dots + a_1 q^{n-1} = a_1 \\cdot \\frac{1 - q^n}{1 - q}.
$$
Végtelen sok számot közvetlenül nem tudunk összeadni — ezért a **végtelen sor összegét a részletösszegek $(S_n)$ sorozatának határértékeként** definiáljuk!`,
  },
  {
    type: 'definition',
    term: 'Végtelen mértani sor és összege',
    body: `Az $(a_n)$ mértani sorozatból képezett $a_1 + a_1 q + a_1 q^2 + \\dots = \\sum_{k=0}^{\\infty} a_1 q^k$ végtelen összeget **végtelen mértani sornak** nevezzük.
A sor **konvergens**, ha az $S_n = \\sum_{k=0}^{n-1} a_1 q^k$ részletösszegek sorozata konvergens; ekkor az $S = \\lim_{n \\to \\infty} S_n$ határértéket a végtelen mértani sor **összegének** nevezzük.`,
  },
  {
    type: 'rule',
    title: 'Konvergenciafeltétel és az összegképlet levezetése',
    body: `Tekintsük $a_1 \\ne 0$ esetén a részletösszeg-képlet határértékét!
- Ha **$\\lvert q \\rvert < 1$** (azaz $-1 < q < 1$), akkor $\\lim_{n \\to \\infty} q^n = 0$, ezért:
$$
S = \\lim_{n \\to \\infty} S_n = \\lim_{n \\to \\infty} a_1 \\cdot \\frac{1 - q^n}{1 - q} = a_1 \\cdot \\frac{1 - 0}{1 - q} = \\frac{a_1}{1 - q}.
$$
- Ha **$\\lvert q \\rvert \\ge 1$** (azaz $q \\le -1$ vagy $q \\ge 1$), akkor $q^n$ nem tart $0$-hoz (és $q = 1$-nél $S_n = n \\cdot a_1 \\to \\pm\\infty$), így a végtelen mértani sor **divergens**, és **NINCS összege**!

**Fontos figyelmeztetés:** a $S = \\frac{a_1}{1 - q}$ képletet KIZÁRÓLAG $\\lvert q \\rvert < 1$ esetén szabad használni!`,
  },
  {
    type: 'figure',
    figure: <UnitSquareSeriesFigure maxWidth={520} />,
    caption: 'A klasszikus 1/2 + 1/4 + 1/8 + 1/16 + … = 1 végtelen mértani sor szemléltetése egy 1×1-es egységnégyzet maradéktalan kitöltésével.',
  },
  {
    type: 'figure',
    figure: <PartialSumsConvergenceFigure maxWidth={560} />,
    caption: 'A részletösszegek Sₙ → S közeledése: pozitív q esetén alulról monoton nőve, negatív q esetén S körül felváltva felülről és alulról közeledve.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik végtelen mértani sor konvergens?`,
        options: [
          `$3 + 3 + 3 + 3 + \\dots$`,
          `$4 - 6 + 9 - 13{,}5 + \\dots$`,
          `$5 - 4 + 3{,}2 - 2{,}56 + \\dots$`,
          `$1 - 1 + 1 - 1 + \\dots$`,
        ],
        correct: 2,
        feedback: `A sorok hányadosai rendre $q = 1$, $q = -1{,}5$, $q = -0{,}8$ és $q = -1$. Csak a harmadikban teljesül a $\\lvert q \\rvert < 1$ feltétel ($\\lvert -0{,}8 \\rvert = 0{,}8 < 1$).`,
      },
      {
        question: `Mennyi a $12 + 4 + \\frac{4}{3} + \\frac{4}{9} + \\dots$ végtelen mértani sor összege?`,
        options: [`$16$`, `$18$`, `$24$`, `$36$`],
        correct: 1,
        feedback: `$a_1 = 12$, $q = \\frac{4}{12} = \\frac{1}{3}$, $\\lvert q \\rvert < 1$. Így $S = \\frac{12}{1 - 1/3} = \\frac{12}{2/3} = 18$.`,
      },
      {
        question: `Egy konvergens végtelen mértani sor első tagja $a_1 = 6$, összege $S = 4$. Mennyi a sorozat $q$ hányadosa?`,
        options: [`$q = \\frac{1}{2}$`, `$q = -\\frac{1}{2}$`, `$q = -\\frac{1}{3}$`, `$q = \\frac{2}{3}$`],
        correct: 1,
        feedback: `$4 = \\frac{6}{1 - q} \\implies 1 - q = \\frac{6}{4} = 1{,}5 \\implies q = -0{,}5 = -\\frac{1}{2}$ (és $\\lvert -0{,}5 \\rvert < 1$, teljesül!).`,
      },
    ],
  },

  // ── 5. Végtelen szakaszos tizedes törtek ────────────────────
  { type: 'section', title: 'Végtelen szakaszos tizedes törtek átírása közönséges tört alakba' },
  {
    type: 'text',
    body: `Minden végtelen szakaszos tizedes tört **racionális szám**, és pontosan azért írható fel $\\frac{p}{q}$ közönséges tört alakban, mert az ismétlődő blokkok egy **konvergens végtelen mértani sort** alkotnak! Az érettségin az átírást kifejezetten a végtelen mértani sor képletével szokás indokolni.`,
  },
  {
    type: 'rule',
    title: 'Tisztán és vegyesen szakaszos tizedes törtek átírása',
    body: `1. **Tisztán szakaszos tizedes tört** (pl. $0{,}\\overline{36} = 0{,}363636\\dots$):
   - A $k$ jegyű periódus alkotja az $a_1$ első tagot, és a hányados mindig $q = 10^{-k} = \\frac{1}{10^k}$.
   - Példa: $0{,}\\overline{36} = 0{,}36 + 0{,}0036 + \\dots \\implies a_1 = \\frac{36}{100}$, $q = \\frac{1}{100}$, tehát $S = \\frac{36/100}{1 - 1/100} = \\frac{36}{99} = \\frac{4}{11}$.
2. **Vegyesen szakaszos tizedes tört** (pl. $0{,}2\\overline{45} = 0{,}2454545\\dots$):
   - Válaszd le az elején álló **nem ismétlődő részt** (előperiódust), és csak a maradékra alkalmazd a végtelen mértani sort!
   - Példa: $0{,}2\\overline{45} = 0{,}2 + (0{,}045 + 0{,}00045 + \\dots) = \\frac{2}{10} + \\frac{45/1000}{1 - 1/100} = \\frac{1}{5} + \\frac{45}{990} = \\frac{1}{5} + \\frac{1}{22} = \\frac{27}{110}$.
3. **Különleges eset:** $0{,}\\overline{9} = 0{,}9 + 0{,}09 + 0{,}009 + \\dots = \\frac{0{,}9}{1 - 0{,}1} = \\frac{0{,}9}{0{,}9} = 1$ — pontos egyenlőség, nem közelítés!`,
  },
  {
    type: 'figure',
    figure: <RepeatingDecimalFigure maxWidth={550} />,
    caption: 'A tisztán és a vegyesen szakaszos tizedes tört felbontása végtelen mértani sorra: a hányados a periódus hosszától függ (k jegyű periódusnál q = 10⁻ᵏ).',
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés a vizsgán',
    body: `Miután megkaptad a közönséges törtet (pl. $\\frac{27}{110}$), mindig oszd el a számológépen a számlálót a nevezővel ($27 : 110 = 0{,}2454545\\dots$)! Ezzel 3 másodperc alatt 100%-osan ellenőrizheted a számításodat.`,
  },

  // ── 6. Geometriai alkalmazások 1: beírt síkidomok ───────────
  { type: 'section', title: 'Geometriai alkalmazások: egymásba írt síkidomok kerülete és területe' },
  {
    type: 'text',
    body: `Az emelt szintű érettségi egyik kedvenc feladattípusa, amikor egy síkidomba (négyzetbe, szabályos háromszögbe, körbe) az oldalfelező pontok összekötésével vagy beírt körökkel **végtelen sorozatban** írunk be egymáshoz **hasonló** síkidomokat, majd a kerületek és a területek végtelen összegét kérdezik.`,
  },
  {
    type: 'rule',
    title: 'Hasonlósági arány (λ) vs. területarány (λ²) — az aranyszabály',
    body: `Ha egy síkidom-sorozatban minden egyes alakzat hasonló az előzőhöz $\\lambda$ ($0 < \\lambda < 1$) hasonlósági aránnyal:
- **1D mennyiségek** (oldalhosszak, átlók, sugarak, **kerületek**): a mértani sor hányadosa **$q_K = \\lambda$**, így
$$
K_{\\text{össz}} = \\frac{K_1}{1 - \\lambda}.
$$
- **2D mennyiségek** (**területek**): a hasonlóság miatt a területek aránya a hasonlósági arány **négyzete**, azaz **$q_T = \\lambda^2$**, így
$$
T_{\\text{össz}} = \\frac{T_1}{1 - \\lambda^2}.
$$
- **3D mennyiségek** (pl. egymásba írt kockák/gömbök **térfogatai**): a hányados **$q_V = \\lambda^3$**!`,
  },
  {
    type: 'figure',
    figure: <NestedSquaresFigure maxWidth={520} />,
    caption: 'Egymásba írt négyzetek: a sarokban lévő egyenlő szárú derékszögű háromszögből λ = √2 / 2, így a kerületek hányadosa √2 / 2, a területeké pedig (√2 / 2)² = 1/2.',
  },
  {
    type: 'figure',
    figure: <NestedTrianglesCirclesFigure maxWidth={540} />,
    caption: 'Egymásba írt szabályos háromszögek (középvonal-háromszögek) és beírt körök: λ = 1/2, ezért a kerületek összege 2·K₁, a területek összege (4/3)·T₁.',
  },
  {
    type: 'tip',
    title: 'Nevező gyöktelenítése geometriai feladatoknál',
    body: `Egymásba írt négyzeteknél a kerületek összegében megjelenik az $\\frac{1}{1 - \\frac{\\sqrt{2}}{2}} = \\frac{2}{2 - \\sqrt{2}}$ tört. Gyökteleníts a konjugálttal ($2 + \\sqrt{2}$): $\\frac{2(2 + \\sqrt{2})}{4 - 2} = 2 + \\sqrt{2}$! Így a kerületösszeg elegánsan $K_{\\text{össz}} = 4a(2 + \\sqrt{2})$.`,
  },

  // ── 7. Fizikai és fraktálos alkalmazások ────────────────────
  { type: 'section', title: 'Fizikai és fraktálos alkalmazások: pattogó labda, Koch-hópehely, Sierpiński-háromszög' },
  {
    type: 'rule',
    title: 'Pattogó labda teljes megtett útja',
    body: `Ha egy labdát $h_0$ magasságból ejtünk le, és minden talajra érés után az előző magasság $q$-szorosára ($0 < q < 1$) pattan vissza ($h_1 = q h_0$, $h_2 = q^2 h_0$, $\\dots$), akkor:
- az első $h_0$ esés **csak egyszer** (lefelé) történik;
- minden további $h_k$ ($k \\ge 1$) magasságot a labda **kétszer** tesz meg (egyszer **felfelé**, egyszer **lefelé**)!

Ezért a teljes megtett út:
$$
s = h_0 + 2(h_1 + h_2 + h_3 + \\dots) = h_0 + 2 \\cdot \\frac{h_0 q}{1 - q} = h_0 \\cdot \\frac{1 + q}{1 - q}.
$$`,
  },
  {
    type: 'figure',
    figure: <BouncingBallFigure maxWidth={550} />,
    caption: 'A pattogó labda útja: a kezdeti h₀ esés (piros) egyszer, minden későbbi pattanási magasság kétszer (fel + le) számít bele az összegbe.',
  },
  {
    type: 'rule',
    title: 'Híres fraktálok végtelen mértani sorral',
    body: `A fraktálok önhasonló geometriai alakzatok, amelyeknél a kerület és a terület meglepő módon viselkedhet:
1. **Sierpiński-háromszög:** egy $T_0$ területű szabályos háromszögből kivágjuk a középső negyedet ($\\frac{1}{4} T_0$), majd a megmaradó $3$ háromszög mindegyikéből a középső negyedet ($3 \\cdot \\frac{1}{16} T_0$), és így tovább. A kivágott területek összege:
$$
T_{\\text{kivágott}} = \\frac{1}{4} T_0 + \\frac{3}{16} T_0 + \\frac{9}{64} T_0 + \\dots = \\frac{\\frac{1}{4} T_0}{1 - \\frac{3}{4}} = T_0!
$$
Vagyis a megmaradó fraktál területe **$0$** lesz!
2. **Koch-hópehely:** egy $T_0$ területű, $a$ oldalú szabályos háromszög minden oldalának középső harmadára kifelé új kis szabályos háromszöget ragasztunk.
   - **Kerület:** minden lépésben $K_n = \\left(\\frac{4}{3}\\right)^n K_0 \\to +\\infty$ (**végtelen kerület!**).
   - **Terület:** $T = T_0 + 3 \\cdot \\frac{1}{9} T_0 + 12 \\cdot \\frac{1}{81} T_0 + \\dots = T_0 + \\frac{\\frac{1}{3} T_0}{1 - \\frac{4}{9}} = T_0 + \\frac{3}{5} T_0 = \\frac{8}{5} T_0$ (**véges terület!**).`,
  },
  {
    type: 'tip',
    title: 'Mikor véges és mikor végtelen egy fraktál mértéke?',
    body: `Mindig figyeld külön az **elemszám** ($N_n$) és az **egységelem-méret** ($m_n$) szorzatát! A Koch-hópehelynél minden lépésben $4$-szer annyi szakasz lesz, de mindegyik $\\frac{1}{3}$-szorosa az előzőnek, ezért $q_K = \\frac{4}{3} > 1$ (divergens, végtelen kerület). A hozzáadott kis háromszögek száma $4$-szeresére nő, míg egy-egy új háromszög területe $\\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$-edére csökken, így $q_T = \\frac{4}{9} < 1$ (konvergens, véges terület)!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $a = 10\\text{ cm}$ oldalú négyzetbe oldalfelező pontjai összekötésével újabb négyzetet írunk, és az eljárást a végtelenségig folytatjuk. Mennyi az összes négyzet területének összege?`,
        options: [`$100\\text{ cm}^2$`, `$150\\text{ cm}^2$`, `$200\\text{ cm}^2$`, `$100(2 + \\sqrt{2})\\text{ cm}^2$`],
        correct: 2,
        feedback: `Az első négyzet területe $T_1 = 100\\text{ cm}^2$, a területek hányadosa $q_T = \\lambda^2 = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}$, így $T_{\\text{össz}} = \\frac{100}{1 - 1/2} = 200\\text{ cm}^2$.`,
      },
      {
        question: `Egy labdát $6\\text{ m}$ magasságból ejtünk le, és minden pattanásnál az előző magasság $\\frac{1}{2}$-ére pattan vissza. Mennyi utat tesz meg a labda megállásáig?`,
        options: [`$12\\text{ m}$`, `$18\\text{ m}$`, `$24\\text{ m}$`, `$9\\text{ m}$`],
        correct: 1,
        feedback: `$s = h_0 \\cdot \\frac{1 + q}{1 - q} = 6 \\cdot \\frac{1 + 0{,}5}{1 - 0{,}5} = 6 \\cdot 3 = 18\\text{ m}$ (az első $6\\text{ m}$ egyszer, utána $2 \\cdot (3 + 1{,}5 + \\dots) = 12\\text{ m}$).`,
      },
      {
        question: `Mennyi a $0{,}\\overline{7} = 0{,}777\\dots$ tizedes tört közönséges tört alakja?`,
        options: [`$\\frac{7}{10}$`, `$\\frac{7}{9}$`, `$\\frac{7}{99}$`, `$\\frac{77}{99}$`],
        correct: 1,
        feedback: `$a_1 = 0{,}7$, $q = 0{,}1$, tehát $S = \\frac{0{,}7}{1 - 0{,}1} = \\frac{0{,}7}{0{,}9} = \\frac{7}{9}$ (megjegyzés: $\\frac{77}{99}$ is $\\frac{7}{9}$, a legegyszerűbb alak $\\frac{7}{9}$).`,
      },
    ],
  },

  // ── 8. Paraméteres egyenletek és egyenlőtlenségek ───────────
  { type: 'section', title: 'Paraméteres egyenletek és egyenlőtlenségek végtelen mértani sorral' },
  {
    type: 'text',
    body: `Az emelt érettségi egyik legjellemzőbb algebrai feladata, amikor egy egyenlet vagy egyenlőtlenség egyik oldala **ismeretlent ($x$-et) tartalmazó végtelen mértani sor**, például:
$$
1 + x + x^2 + x^3 + \\dots = 3 \\qquad \\text{vagy} \\qquad x + x^3 + x^5 + \\dots = \\frac{3}{4}.
$$
Itt a $S = \\frac{a_1}{1 - q}$ behelyettesítés **csak akkor ekvivalens átalakítás**, ha a kapott gyök(ök) kielégítik a **konvergenciafeltételt**!`,
  },
  {
    type: 'rule',
    title: 'Paraméteres végtelen mértani soros egyenletek 4 lépéses protokollja',
    body: `1. **Azonosítsd $a_1(x)$-et és $q(x)$-et!** (Figyelj rá, ha páros/páratlan hatványok vannak: $x + x^3 + x^5 + \\dots$-ban $q = x^2$!)
2. **Írd fel a konvergenciatartományt** (kikötés): $\\lvert q(x) \\rvert < 1$ (vagy ha $a_1(x) = 0$, akkor az egész sor $0$, külön vizsgálandó!).
3. **Helyettesíts az összegképletbe** ($\\frac{a_1(x)}{1 - q(x)} = \\text{jobb oldal}$), és oldd meg az így kapott algebrai / trigonometrikus / logaritmusos egyenletet!
4. **Szűrd ki a hamis gyököket:** KIZÁRÓLAG azok az $x$ értékek megoldások, amelyekre $\\lvert q(x) \\rvert < 1$ ténylegesen teljesül!`,
  },
  {
    type: 'tip',
    title: 'Trigonometrikus és exponenciális hányadosok csapdája',
    body: `Ha $q(x) = \\sin x$ vagy $q(x) = \\cos x$, a $\\lvert q(x) \\rvert < 1$ kikötés pontosan a $\\pm 1$ csúcsértékeket zárja ki (pl. $\\sin x \\ne \\pm 1$, azaz $x \\ne \\frac{\\pi}{2} + k\\pi$). Ha $q(x) = 2^{-x}$, akkor $2^{-x} < 1 \\iff x > 0$ a konvergenciatartomány!`,
  },

  // ── 9. Alternáló sorok és összetett emelt feladatok ─────────
  { type: 'section', title: 'Alternáló végtelen mértani sor és összetett emelt érettségi feladatok' },
  {
    type: 'rule',
    title: 'Alternáló (váltakozó előjelű) végtelen mértani sor',
    body: `Ha $-1 < q < 0$, a tagok előjele váltakozik ($+$, $-$, $+$, $-$, $\\dots$). A képlet **változatlanul** $S = \\frac{a_1}{1 - q}$, de a nevezőben a két mínuszból **plusz** lesz!
- Ha $q = -r$ (ahol $0 < r < 1$), akkor:
$$
a_1 - a_1 r + a_1 r^2 - a_1 r^3 + \\dots = \\frac{a_1}{1 - (-r)} = \\frac{a_1}{1 + r}.
$$
- **Hasznos azonosság két sor kombinálásakor:** a páratlan és páros indexű tagok külön-külön is mértani sorok, $q^2$ hányadossal!
  - Páratlan indexűek ($a_1 + a_3 + a_5 + \\dots$): $S_{\\text{ptl}} = \\frac{a_1}{1 - q^2}$.
  - Páros indexűek ($a_2 + a_4 + a_6 + \\dots$): $S_{\\text{pár}} = \\frac{a_1 q}{1 - q^2} = q \\cdot S_{\\text{ptl}}$.
  - Négyzetek összege ($a_1^2 + a_2^2 + a_3^2 + \\dots$): $S^{(2)} = \\frac{a_1^2}{1 - q^2}$.`,
  },
  {
    type: 'rule',
    title: 'Összetett emelt feladatok: összeg és négyzetösszeg rendszere',
    body: `Gyakori emelt szintű kérdés: adva van a sor összege ($S = \\frac{a_1}{1 - q}$) és a tagok négyzetének összege ($S^{(2)} = \\frac{a_1^2}{1 - q^2}$). Hogyan határozzuk meg $a_1$-et és $q$-t?
Oszd el a négyzetösszeget $S^2$-tel, és használd az $1 - q^2 = (1 - q)(1 + q)$ azonosságot:
$$
\\frac{S^{(2)}}{S^2} = \\frac{\\frac{a_1^2}{(1 - q)(1 + q)}}{\\frac{a_1^2}{(1 - q)^2}} = \\frac{1 - q}{1 + q}!
$$
Ebből $a_1$ rögtön kiesik, és $q$-ra egyszerű elsőfokú egyenletet kapsz!`,
  },
  {
    type: 'tip',
    title: 'Kettős ellenőrzés minden emelt feladat végén',
    body: `1. **Teljesül-e $\\lvert q \\rvert < 1$?** Ha a kapott $q$-ra $\\lvert q \\rvert \\ge 1$, akkor az a gyök hamis!
2. **Előjel-ellenőrzés:** ha $a_1 > 0$ és $0 < q < 1$, akkor $S > a_1$; ha $a_1 > 0$ és $-1 < q < 0$, akkor $\\frac{a_1}{2} < S < a_1$! Ez egyetlen pillantással kiszűri az $1 - (-q)$ előjelhibát.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a $10 - 6 + 3{,}6 - 2{,}16 + \\dots$ alternáló végtelen mértani sor összege?`,
        options: [`$25$`, `$6{,}25$`, `$4$`, `$16$`],
        correct: 1,
        feedback: `$a_1 = 10$, $q = -0{,}6$, tehát $S = \\frac{10}{1 - (-0{,}6)} = \\frac{10}{1{,}6} = 6{,}25$. Ellenőrzés: $5 < 6{,}25 < 10$.`,
      },
      {
        question: `Mely $x \\in \\mathbb{R}$ számokra konvergens az $1 + (2x - 1) + (2x - 1)^2 + \\dots$ végtelen mértani sor?`,
        options: [`$-1 < x < 1$`, `$0 < x < 1$`, `$0 \\le x \\le 1$`, `$x < 1$`],
        correct: 1,
        feedback: `A hányados $q(x) = 2x - 1$. A $\\lvert 2x - 1 \\rvert < 1 \\iff -1 < 2x - 1 < 1 \\iff 0 < 2x < 2 \\iff 0 < x < 1$ nyílt intervallumon konvergens.`,
      },
      {
        question: `Egy konvergens végtelen mértani sorban a tagok összege $S = 6$, a páros indexű tagok ($a_2 + a_4 + \\dots$) összege $2$. Mennyi a sorozat $q$ hányadosa?`,
        options: [`$q = \\frac{1}{3}$`, `$q = \\frac{1}{2}$`, `$q = \\frac{2}{3}$`, `$q = \\frac{1}{4}$`],
        correct: 1,
        feedback: `A páratlan indexű tagok összege $S_{\\text{ptl}} = 6 - 2 = 4$. Mivel $S_{\\text{pár}} = q \\cdot S_{\\text{ptl}}$, innen $q = \\frac{2}{4} = \\frac{1}{2}$.`,
      },
      {
        question: `Mi a hiba a következő „levezetésben”: $1 + 2 + 4 + 8 + \\dots = \\frac{1}{1 - 2} = -1$?`,
        options: [
          `Az $a_1$ nem $1$, hanem $2$`,
          `A $q = 2$ nem elégíti ki a $\\lvert q \\rvert < 1$ konvergenciafeltételt, így a sor divergens`,
          `A nevezőben $1 + q$ kellene legyen`,
          `A képlet csak negatív $a_1$-re működik`,
        ],
        correct: 1,
        feedback: `A $S = \\frac{a_1}{1 - q}$ képlet kizárólag $\\lvert q \\rvert < 1$ esetén érvényes. $q = 2$-re $S_n = 2^n - 1 \\to +\\infty$, a sor divergens.`,
      },
    ],
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'text',
    body: `**Gyors döntési útmutató az emelt vizsgára — mit használj?**

| Feladat típusa | Kulcsfeltétel / módszer | Alapképlet | Tipikus buktató |
| --- | --- | --- | --- |
| Racionális / exponenciális határérték | Legmagasabb hatvány kiemelése | $\\lim \\frac{1}{n^k} = 0$, $\\lim q^n = 0$ ($\\lvert q \\rvert < 1$) | Határozatlan alakok ($\\frac{\\infty}{\\infty}$) elhamarkodott kezelése |
| Gyökös különbség ($\\infty - \\infty$) | Konjugálttal bővítés | $(a - b)(a + b) = a^2 - b^2$ | Előjelhiba a nevezőben vagy gyök alatti $n^2$ kiemelése |
| Végtelen mértani sor összege | $\\lvert q \\rvert < 1$ | $S = \\dfrac{a_1}{1 - q}$ | Képlet használata $\\lvert q \\rvert \\ge 1$-re; $1 - (-r) = 1 + r$ |
| Beírt hasonló síkidomok | Hasonlósági arány $\\lambda$ | $q_K = \\lambda$, $q_T = \\lambda^2$ | Területnél $\\lambda$ használata $\\lambda^2$ helyett |
| Pattogó labda teljes útja | Első esés $1\\times$, többi $2\\times$ | $s = h_0 \\cdot \\dfrac{1 + q}{1 - q}$ | $h_0$ megduplázása vagy a $2$-es szorzó elhagyása |
| Paraméteres soros egyenlet | Kikötés: $\\lvert q(x) \\rvert < 1$ | $\\dfrac{a_1(x)}{1 - q(x)} = C$ | Hamis gyökök bent hagyása ellenőrzés nélkül |`,
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Határérték definíciója:** $\\lim_{n \\to \\infty} a_n = A \\iff \\forall \\varepsilon > 0 \\; \\exists n_0 \\; \\forall n > n_0 : \\lvert a_n - A \\rvert < \\varepsilon$. Minden konvergens sorozat korlátos; minden monoton és korlátos sorozat konvergens.',
      '**Alaphatárértékek és technikák:** $\\frac{1}{n^k} \\to 0$, $q^n \\to 0$ ($\\lvert q \\rvert < 1$), $\\sqrt[n]{c} \\to 1$, $(1 + 1/n)^n \\to e$; törteknél legmagasabb hatvány kiemelése, gyökös különbségnél konjugálttal bővítés, korlátos tényezőknél rendőrelv.',
      '**Végtelen mértani sor:** $\\sum_{k=0}^{\\infty} a_1 q^k$ pontosan akkor konvergens ($a_1 \\ne 0$), ha $\\lvert q \\rvert < 1$, és ekkor összege $S = \\frac{a_1}{1 - q}$. Alternáló sornál ($q = -r < 0$): $S = \\frac{a_1}{1 + r}$.',
      '**Alkalmazások:** szakaszos tizedes törteknél $k$ jegyű periódushoz $q = 10^{-k}$; egymásba írt hasonló síkidomoknál kerülethez $q_K = \\lambda$, területhez $q_T = \\lambda^2$; pattogó labdánál $s = h_0 + 2\\frac{h_0 q}{1 - q} = h_0\\frac{1 + q}{1 - q}$.',
      '**Paraméteres egyenletek:** $S = \\frac{a_1(x)}{1 - q(x)}$ megoldása után **mindig kötelező ellenőrizni** a $\\lvert q(x) \\rvert < 1$ konvergenciafeltételt!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 9 lépésenként megoldott példát, az 5 leggyakoribb emelt érettségi hibát és a 3 teljes OH-pontozású vizsgafeladatot!`,
  },
];
