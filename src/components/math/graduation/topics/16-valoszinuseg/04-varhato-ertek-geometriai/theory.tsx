import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BrokenStickTriangleFigure,
  ConcentricTargetFigure,
  DistributionBalanceFigure,
  GamePayoffTreeFigure,
  Geometric1DIntervalFigure,
  LinearityShiftScaleFigure,
  MeetingProblemSquareFigure,
  SquareInscribedCircleFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.4 Várható érték, geometriai valószínűség (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const varhatoErtekGeometriaiTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A **valószínűségi változó**, az **eloszlástáblázat**, a **várható érték** (különösen szerencsejátékoknál a „megéri-e játszani?” és az „igazságos tét” kérdések), valamint a **geometriai valószínűség** (hossz- és területarányok, találkozási feladat) **kizárólag emelt szintű** érettségi tananyag. A vizsgán szinte minden évben megjelenik vagy egy rövid számításos feladatban (I. rész), vagy egy összetett II. részbeli valószínűségszámítási feladat egyik alpontjaként, kombinatorikával vagy nevezetes eloszlásokkal összekapcsolva.`,
    typicalTasks: [
      'Állítsd fel egy diszkrét valószínűségi változó (pl. húzott golyók száma, dobások összege, játék nyereménye) eloszlástáblázatát, ellenőrizd a $\\sum p_i = 1$ feltételt, és számítsd ki a várható értéket!',
      'Döntsd el egy szerencsejátékról, hogy hosszú távon megéri-e a játékosnak, illetve határozd meg az igazságos tétet vagy az igazságossá tevő nyereményösszeget!',
      'Alkalmazd a várható érték linearitását ($E(aX+b) = aE(X)+b$, $E(X+Y) = E(X)+E(Y)$) és a nevezetes eloszlások (binomiális, hipergeometrikus, geometriai) várható érték képletét!',
      'Számíts geometriai valószínűséget egydimenziós hosszarányokkal (várakozási idő, intervallum) vagy kétdimenziós területarányokkal (koncentrikus céltábla, körbe/négyzetbe eső pont)!',
      'Modellezd és oldd meg a klasszikus találkozási feladatot ($|x - y| \\le d$ az $[0; T] \\times [0; T]$ négyzetben) vagy egy pálcatöréses geometriai feladatot!',
    ],
  },
  {
    type: 'text',
    body: `Az eddigi valószínűségszámítási feladatokban egy-egy esemény bekövetkezési esélyét ($P(A)$) kerestük. Gyakran azonban nem egyetlen igen/nem esemény érdekel minket, hanem egy véletlen kísérlethez rendelt **számérték** — például hány forintot nyerünk, hány sikeres kísérlet történik, vagy mekkora lesz a dobott számok összege. Ezt írja le a **valószínűségi változó** és annak **várható értéke**. A tananyag második felében pedig túllépünk a véges eseménytereken: amikor végtelen sok, folytonos kimenetel van (időpontok, síkbeli pontok), a darabszámok hányadosát a **hossz- és területarányok** veszik át.`,
  },

  // ── 1. Diszkrét valószínűségi változó és eloszlástáblázat ───
  { type: 'section', title: 'Diszkrét valószínűségi változó és eloszlástáblázat' },
  {
    type: 'definition',
    term: 'Diszkrét valószínűségi változó és eloszlása',
    body: `**Valószínűségi változónak** (jele általában nagybetű: $X, Y, \\xi, \\eta$) nevezünk egy olyan függvényt, amely egy véletlen kísérlet minden elemi kimeneteléhez egy valós számot rendel.

Ha a változó csak véges sok (vagy megszámlálhatóan végtelen sok) különböző $x_1, x_2, \\dots, x_n$ értéket vehet fel, akkor **diszkrét valószínűségi változóról** beszélünk. Az egyes értékekhez tartozó $p_i = P(X = x_i)$ valószínűségek rendszere a változó **eloszlása**, amelyet leggyakrabban **eloszlástáblázatban** adunk meg:

| $x_i$ | $x_1$ | $x_2$ | $\\dots$ | $x_n$ |
| --- | --- | --- | --- | --- |
| $p_i = P(X = x_i)$ | $p_1$ | $p_2$ | $\\dots$ | $p_n$ |`,
  },
  {
    type: 'rule',
    title: 'Az eloszlás két alapfeltétele',
    body: `Egy táblázat pontosan akkor ír le érvényes valószínűségi eloszlást, ha:
1. Minden valószínűség nemnegatív: $p_i \\ge 0$ minden $i$-re (és így $0 \\le p_i \\le 1$).
2. A valószínűségek összege pontosan $1$:
$$
\\sum_{i=1}^{n} p_i = p_1 + p_2 + \\dots + p_n = 1.
$$
Ez a $100\\%$-os feltétel az érettségin két dologra is kiváló: egyrészt **ellenőrzésre** (ha az összeg nem $1$, biztosan kihagytál egy esetet vagy elszámoltál egy valószínűséget), másrészt **ismeretlen paraméter** ($p$ vagy $k$) kiszámítására.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a lehetséges értékek teljes listáját',
    body: `Mielőtt számolni kezdesz, sorold fel az összes elméletileg lehetséges $x_i$ értéket (a $0$-t is, ha a „nem történik meg” is előfordulhat!). Például ha egy dobozból, amelyben $3$ piros és $5$ kék golyó van, visszatevés nélkül kihúzunk $2$ golyót, és $X$ a piros golyók száma, akkor $X \\in \\{0, 1, 2\\}$, és
$$
P(X=0) = \\frac{\\binom{5}{2}}{\\binom{8}{2}} = \\frac{10}{28}, \\quad P(X=1) = \\frac{\\binom{3}{1}\\binom{5}{1}}{\\binom{8}{2}} = \\frac{15}{28}, \\quad P(X=2) = \\frac{\\binom{3}{2}}{\\binom{8}{2}} = \\frac{3}{28}.
$$
Ellenőrzés: $\\frac{10 + 15 + 3}{28} = \\frac{28}{28} = 1$.`,
  },

  // ── 2. A várható érték definíciója és szemléletes jelentése ──
  { type: 'section', title: 'A várható érték definíciója és szemléletes jelentése' },
  {
    type: 'definition',
    term: 'Diszkrét valószínűségi változó várható értéke',
    body: `Ha az $X$ diszkrét valószínűségi változó az $x_1, x_2, \\dots, x_n$ értékeket rendre $p_1, p_2, \\dots, p_n$ valószínűséggel veszi fel, akkor $X$ **várható értéke** (jele $E(X)$ vagy $M(X)$):
$$
E(X) = \\sum_{i=1}^{n} x_i \\cdot p_i = x_1 p_1 + x_2 p_2 + \\dots + x_n p_n.
$$
Tehát az értékek **valószínűségekkel súlyozott átlaga**.`,
  },
  {
    type: 'rule',
    title: 'A várható érték két szemléletes jelentése',
    body: `1. **Hosszú távú átlag (nagy számok törvénye):** ha a véletlen kísérletet nagyon sokszor ($N$-szer) egymástól függetlenül megismételjük, akkor a kapott eredmények számtani közepe nagy valószínűséggel közel lesz $E(X)$-hez.
2. **Tömegközéppont (egyensúlypont):** ha a számegyenes $x_i$ pontjaiba $p_i$ nagyságú súlyokat helyezünk (össztömegük $1$), akkor a rúd pontosan az $E(X)$ pontban alátámasztva marad vízszintes egyensúlyban.

Fontos következmény: $E(X)$ **nem feltétlenül eleme** a lehetséges $x_i$ értékeknek! Egy szabályos dobókocka dobásának várható értéke például
$$
E(X) = 1\\cdot\\frac{1}{6} + 2\\cdot\\frac{1}{6} + \\dots + 6\\cdot\\frac{1}{6} = \\frac{21}{6} = 3{,}5,
$$
pedig $3{,}5$-öt soha nem tudunk dobni.`,
  },
  {
    type: 'figure',
    figure: <DistributionBalanceFigure maxWidth={540} />,
    caption: 'A diszkrét eloszlás oszlopdiagramja: a várható érték E(X) = 3,15 pontosan az a pont, ahol az eloszlás „súlyai” egyensúlyban vannak.',
  },
  {
    type: 'tip',
    title: 'Szimmetrikus eloszlás várható értéke azonnal leolvasható',
    body: `Ha egy eloszlás szimmetrikus egy $c$ középpontra — vagyis $P(X = c - d) = P(X = c + d)$ minden $d$-re —, akkor a tömegközéppont szemléletből azonnal következik, hogy $E(X) = c$. Például két szabályos dobókocka összegének eloszlása szimmetrikus a $7$-re ($2$ és $12$, $3$ és $11$, $\\dots$ azonos valószínűségűek), ezért számolás nélkül is $E(X) = 7$.`,
  },

  // ── 3. Igazságos játék, tét és nettó nyeremény ──────────────
  { type: 'section', title: 'Igazságos játék, tét és nettó nyeremény' },
  {
    type: 'text',
    body: `Az emelt érettségi egyik legkedveltebb típusfeladata egy szerencsejáték vagy biztosítás elemzése: **„Megéri-e játszani?”** vagy **„Mennyi legyen a tét, hogy a játék igazságos legyen?”** Itt a legfontosabb a **bruttó kifizetés** és a **nettó nyeremény** kristálytiszta szétválasztása.`,
  },
  {
    type: 'rule',
    title: 'Bruttó kifizetés, nettó nyeremény és igazságos játék',
    body: `Tegyük fel, hogy egy játékba való belépés díja (tétje) $T$ Ft, és a játék végén a játékos $Y$ Ft **bruttó kifizetést** kap (amely lehet $0$ is). Ekkor a játékos **nettó nyereménye** (vagyonváltozása):
$$
N = Y - T.
$$
A várható érték tulajdonsága alapján a várható nettó nyeremény:
$$
E(N) = E(Y) - T.
$$
Ennek előjele dönti el a játék jellegét:
- **$E(N) > 0$ (azaz $E(Y) > T$):** a játék hosszú távon **a játékosnak kedvező** (megéri játszani).
- **$E(N) = 0$ (azaz $E(Y) = T$):** a játék **igazságos** (sem a játékos, sem a szervező nem nyer hosszú távon).
- **$E(N) < 0$ (azaz $E(Y) < T$):** a játék **a játékosnak hátrányos** (a szervező/kaszinó nyer hosszú távon).`,
  },
  {
    type: 'figure',
    figure: <GamePayoffTreeFigure maxWidth={540} />,
    caption: 'A tétet (1000 Ft) mindkét ágból le kell vonni a nettó nyereményhez — vagy egyszerűbben: kiszámítjuk E(bruttó)-t, és a végén egyszer levonjuk belőle a tétet.',
  },
  {
    type: 'tip',
    title: 'Olvasd el pontosan: „visszakapja-e a tétet”?',
    body: `A szöveges feladatokban kétféle megfogalmazással találkozhatsz:
- **„$3000$ Ft-ot nyer (kifizetésként kap)”:** a tétet ($1000$ Ft) előre befizette, így a tényleges vagyonváltozása $3000 - 1000 = +2000$ Ft.
- **„Visszakapja a tétjét és még $3000$ Ft-ot nyer”:** ekkor a bruttó kifizetés $4000$ Ft, a nettó nyereség pedig $+3000$ Ft.
Mindig tisztázd egy mondatban a dolgozatban, hogy $X$ a **bruttó kifizetést** vagy a **nettó nyereményt** jelöli!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $X$ valószínűségi változó értékei $0, 2, 5$, valószínűségei rendre $0{,}3$, $p$ és $0{,}2$. Mennyi $p$ és mennyi $E(X)$?`,
        options: [
          '$p = 0{,}5$, $E(X) = 2$',
          '$p = 0{,}5$, $E(X) = 2{,}3$',
          '$p = 0{,}4$, $E(X) = 1{,}8$',
          '$p = 0{,}5$, $E(X) = 3{,}5$',
        ],
        correct: 0,
        feedback: `A valószínűségek összege $1$: $0{,}3 + p + 0{,}2 = 1 \\implies p = 0{,}5$. Így $E(X) = 0\\cdot 0{,}3 + 2\\cdot 0{,}5 + 5\\cdot 0{,}2 = 0 + 1 + 1 = 2$.`,
      },
      {
        question: `Egy tombola sorsjegye $500$ Ft. A $100$ darab sorsjegyből $1$ db $20\\,000$ Ft-ot, $5$ db pedig $4000$ Ft-ot ér, a többi nem nyer. Mennyi egy sorsjegy várható nettó nyereménye?`,
        options: ['$-100$ Ft', '$0$ Ft', '$+100$ Ft', '$+400$ Ft'],
        correct: 0,
        feedback: `Bruttó várható kifizetés: $E(Y) = 20000\\cdot\\frac{1}{100} + 4000\\cdot\\frac{5}{100} = 200 + 200 = 400$ Ft. Nettó várható nyeremény: $400 - 500 = -100$ Ft.`,
      },
      {
        question: `Mekkora tét esetén igazságos az a játék, amelyben egy szabályos kockával dobva $6$-os esetén $1800$ Ft-ot, páros nem $6$-os ($2$ vagy $4$) esetén $600$ Ft-ot fizet a bank, páratlan esetén semmit?`,
        options: ['$400$ Ft', '$500$ Ft', '$600$ Ft', '$800$ Ft'],
        correct: 1,
        feedback: `Az igazságos tét egyenlő a várható bruttó kifizetéssel: $T = E(Y) = 1800\\cdot\\frac{1}{6} + 600\\cdot\\frac{2}{6} + 0\\cdot\\frac{3}{6} = 300 + 200 = 500$ Ft.`,
      },
    ],
  },

  // ── 4. A várható érték linearitása és nevezetes eloszlások ──
  { type: 'section', title: 'A várható érték linearitása és nevezetes eloszlások' },
  {
    type: 'rule',
    title: 'A várható érték linearitása',
    body: `Bármely $X, Y$ valószínűségi változóra és $a, b \\in \\mathbb{R}$ konstansokra teljesül:
1. **Konstans várható értéke:** $E(b) = b$.
2. **Lineáris transzformáció:**
$$
E(aX + b) = a\\cdot E(X) + b.
$$
3. **Additivitás (összeg várható értéke):**
$$
E(X + Y) = E(X) + E(Y),
$$
és általánosan $E(X_1 + X_2 + \\dots + X_n) = E(X_1) + E(X_2) + \\dots + E(X_n)$.

**Kiemelten fontos:** az $E(X + Y) = E(X) + E(Y)$ azonosság **akkor is igaz, ha $X$ és $Y$ NEM függetlenek!** (Ezzel szemben a szorzatra vonatkozó $E(X\\cdot Y) = E(X)\\cdot E(Y)$ csak független változókra garantált.)`,
  },
  {
    type: 'figure',
    figure: <LinearityShiftScaleFigure maxWidth={540} />,
    caption: 'Lineáris transzformáció (Y = 2X + 1) esetén a várható érték pontosan ugyanazzal a szorzással és eltolással változik: E(2X + 1) = 2E(X) + 1.',
  },
  {
    type: 'rule',
    title: 'Nevezetes diszkrét eloszlások várható értéke',
    body: `Az emelt szintű érettségin négy nevezetes diszkrét eloszlás várható értékét kell készségszinten tudni (és a linearitás segítségével azonnal meg is érthetők):

| Eloszlás | Kísérlet röviden | Paraméterek | Várható érték $E(X)$ |
| --- | --- | --- | --- |
| **Indikátor (Bernoulli)** | Egy kísérlet: siker ($1$) vagy kudarc ($0$) | $p$ | $p$ |
| **Binomiális** | $n$ független kísérlet (visszatevéses húzás), sikerek száma | $n, p$ | $n \\cdot p$ |
| **Hipergeometrikus** | $N$ elemből ($K$ jó) visszatevés nélkül $n$-et húzunk, jók száma | $N, K, n$ | $n \\cdot \\frac{K}{N}$ |
| **Geometriai** | Az első sikerig végzett független kísérletek száma | $p > 0$ | $\\frac{1}{p}$ |

Figyeld meg a csodát: a binomiális ($n \\cdot p$) és a hipergeometrikus ($n \\cdot \\frac{K}{N}$) eloszlás várható értéke **ugyanaz a képlet** ($p = \\frac{K}{N}$-nel)! Ennek oka éppen az additivitás: ha $X_i$ az $i$-edik húzás indikátora ($1$, ha jó, $0$, ha nem), akkor szimmetria miatt minden $i$-re $P(X_i = 1) = \\frac{K}{N}$, még visszatevés nélkül is! Így $E(X) = \\sum_{i=1}^n E(X_i) = n\\cdot\\frac{K}{N}$.`,
  },
  {
    type: 'tip',
    title: 'Indikátor-trükk bonyolult feladatokra',
    body: `Ha egy feladatban azt kérdezik, várhatóan hány elem teljesít egy feltételt (pl. „$10$ dobókockával dobva várhatóan hány $6$-os lesz?”, vagy „$52$ lapból $5$-öt húzva várhatóan hány ász lesz?”, vagy „$n$ vendég véletlenül kapja vissza a kalapját, várhatóan hányan kapják a sajátjukat?”), **NE állítsd fel a teljes eloszlástáblázatot!** Bontsd fel indikátorváltozók összegére ($X = X_1 + \\dots + X_n$), és add össze a várható értékeket! A kalapos feladatnál $E(X) = n \\cdot \\frac{1}{n} = 1$, függetlenül $n$-től!`,
  },

  // ── 5. Szórásnégyzet és szórás valószínűségi változóra ──────
  { type: 'section', title: 'Szórásnégyzet és szórás valószínűségi változóra' },
  {
    type: 'definition',
    term: 'Valószínűségi változó szórásnégyzete és szórása',
    body: `A várható érték megmondja az eloszlás „közepét”, de nem mutatja meg, mennyire ingadoznak az értékek e körül. Ezt méri a **szórásnégyzet (variancia)**, jele $D^2(X)$ vagy $\\text{Var}(X)$:
$$
D^2(X) = E\\!\\bigl((X - E(X))^2\\bigr) = \\sum_{i=1}^{n} (x_i - E(X))^2 \\cdot p_i.
$$
A **szórás** a szórásnégyzet négyzetgyöke:
$$
D(X) = \\sqrt{D^2(X)} \\ge 0.
$$`,
  },
  {
    type: 'rule',
    title: 'A szórásnégyzet számítási képlete és lineáris transzformációja',
    body: `A gyakorlatban (különösen ha $E(X)$ tört) sokkal gyorsabb a **Steiner-féle (kibontott) képlet**:
$$
D^2(X) = E(X^2) - \\bigl(E(X)\\bigr)^2, \\qquad \\text{ahol } E(X^2) = \\sum_{i=1}^{n} x_i^2 \\cdot p_i.
$$
**Lineáris transzformáció hatása a szórásra:**
$$
D^2(aX + b) = a^2 \\cdot D^2(X), \\qquad D(aX + b) = |a| \\cdot D(X).
$$
Eltolás ($+b$) tehát **nem változtatja meg** a szórást, csak a skálázás ($a$-val szorzás)!

**Binomiális eloszlás szórása:** ha $X \\sim B(n; p)$, akkor $D^2(X) = np(1 - p)$ és $D(X) = \\sqrt{np(1 - p)}$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $X$ valószínűségi változóra $E(X) = 4$ és $D(X) = 3$. Mennyi $E(2X - 5)$ és $D(2X - 5)$?`,
        options: [
          '$E = 3$, $D = 6$',
          '$E = 3$, $D = 1$',
          '$E = 8$, $D = 6$',
          '$E = 3$, $D = 12$',
        ],
        correct: 0,
        feedback: `$E(2X - 5) = 2\\cdot 4 - 5 = 3$. A szórásnál az eltolás ($-5$) kiesik: $D(2X - 5) = |2|\\cdot D(X) = 2\\cdot 3 = 6$.`,
      },
      {
        question: `Egy $20$ elemű dobozban $5$ hibás alkatrész van. Visszatevés nélkül kihúzunk $4$-et. Várhatóan hány hibás alkatrész lesz köztük?`,
        options: ['$0{,}5$', '$1$', '$1{,}25$', '$2$'],
        correct: 1,
        feedback: `Hipergeometrikus eloszlás: $E(X) = n\\cdot\\frac{K}{N} = 4\\cdot\\frac{5}{20} = 1$.`,
      },
      {
        question: `Egy szabályos pénzérmét addig dobunk fel, amíg először fejet nem kapunk. Várhatóan hány dobásra van szükség?`,
        options: ['$1$', '$1{,}5$', '$2$', '$4$'],
        correct: 2,
        feedback: `Geometriai eloszlás $p = \\frac{1}{2}$ sikervalószínűséggel: $E(X) = \\frac{1}{p} = \\frac{1}{1/2} = 2$.`,
      },
    ],
  },

  // ── 6. Geometriai valószínűség egy dimenzióban ──────────────
  { type: 'section', title: 'Geometriai valószínűség egy dimenzióban' },
  {
    type: 'text',
    body: `A klasszikus valószínűségi modell ($P(A) = \\frac{\\text{kedvező}}{\\text{összes}}$) véges sok, egyenlő esélyű kimenetelre működik. De mi történik, ha egy szakaszról választunk véletlenszerűen egy pontot, vagy egy $12$ perces időközön belül véletlen pillanatban érkezünk a buszmegállóba? Ilyenkor **végtelen sok** kimenetel van, és bármely **egyetlen rögzített pont** eltalálásának valószínűsége $0$. Ekkor lép színre a **geometriai valószínűség**.`,
  },
  {
    type: 'definition',
    term: 'Geometriai valószínűség',
    body: `Ha egy kísérlet elemi eseményei egy $\\Omega$ geometriai alakzat (szakasz, síkidom vagy test) pontjainak felelnek meg, és a pont kiválasztása **egyenletes** (a valószínűség csak a részhalmaz mértékétől függ, helyzetétől nem), akkor egy $A \\subseteq \\Omega$ esemény valószínűsége:
$$
P(A) = \\frac{\\mu(A)}{\\mu(\\Omega)},
$$
ahol $\\mu$ egydimenziós esetben **hosszúság** (vagy időtartam), kétdimenziós esetben **terület**, háromdimenziós esetben **térfogat**.`,
  },
  {
    type: 'rule',
    title: 'Egydimenziós geometriai valószínűség (hosszarány)',
    body: `Ha egy $[a; b]$ intervallumból (hossza $b - a > 0$) egyenletesen választunk egy $x$ valós számot, akkor annak valószínűsége, hogy $x$ egy $[c; d] \\subseteq [a; b]$ részintervallumba esik:
$$
P(c \\le x \\le d) = \\frac{d - c}{b - a}.
$$
**Fontos megjegyzés:** egyetlen pont mértéke $0$, ezért folytonos (geometriai) valószínűségnél **mindegy, hogy $<$ vagy $\\le$** szerepel a feltételben:
$$
P(c < x < d) = P(c \\le x \\le d) = \\frac{d - c}{b - a}.
$$`,
  },
  {
    type: 'figure',
    figure: <Geometric1DIntervalFigure maxWidth={540} />,
    caption: 'Ha egy busz pontosan 12 percenként jár, és véletlen időpontban érkezünk, a legfeljebb 3 perces várakozás esélye a hosszarány: 3 / 12 = 1 / 4.',
  },
  {
    type: 'tip',
    title: 'Folytonos egyenletes eloszlás várható értéke',
    body: `Ha egy $X$ mennyiség egyenletesen oszlik el az $[a; b]$ intervallumon (például a $12$ percenként járó buszra való várakozási idő a $[0; 12]$ intervallumon), akkor szimmetria miatt a várható értéke egyszerűen az intervallum felezőpontja:
$$
E(X) = \\frac{a + b}{2}.
$$
A $12$ percenként járó buszra tehát átlagosan $\\frac{0 + 12}{2} = 6$ percet várunk.`,
  },

  // ── 7. Geometriai valószínűség két dimenzióban ──────────────
  { type: 'section', title: 'Geometriai valószínűség két dimenzióban' },
  {
    type: 'rule',
    title: 'Kétdimenziós geometriai valószínűség (területarány)',
    body: `Ha egy $T(\\Omega) > 0$ területű síkidomon belül egyenletesen (véletlenszerűen) választunk egy pontot, akkor annak valószínűsége, hogy a pont egy $A \\subseteq \\Omega$ rész-síkidomba esik:
$$
P(A) = \\frac{T(A)}{T(\\Omega)}.
$$
**Gyakori arányok, amelyekre figyelj:**
- Hasonló síkidomok területei a hasonlósági arány **négyzetével** arányosak: ha a sugár (vagy oldalhossz) $k$-szoros, a terület $k^2$-szeres!
- $r, 2r, 3r$ sugarú koncentrikus köröknél a körlapok területei $1 : 4 : 9$ arányúak, így a **körgyűrűk területei** $1 : (4 - 1) : (9 - 4) = 1 : 3 : 5$ arányúak!`,
  },
  {
    type: 'figure',
    figure: <ConcentricTargetFigure maxWidth={540} />,
    caption: 'Koncentrikus céltáblánál a körök sugarai 1 : 2 : 3 arányúak, de a mezők területei (és így a találati valószínűségek) 1 : 3 : 5 arányban állnak!',
  },
  {
    type: 'figure',
    figure: <SquareInscribedCircleFigure maxWidth={520} />,
    caption: 'A 2r oldalú négyzetbe írt r sugarú körbe esés valószínűsége r-től függetlenül π / 4 ≈ 78,54%. (Ezen alapul a π Monte-Carlo-féle becslése is.)',
  },
  {
    type: 'tip',
    title: 'Geometriai valószínűség + várható érték céltáblán',
    body: `Az emelt érettségi kedveli a kettős feladatokat: először számítsd ki területaránnyal, mekkora valószínűséggel talál el egy véletlen dobás a céltábla egyes mezőit ($p_1, p_2, p_3$), majd ezekkel a valószínűségekkel számítsd ki a **várható pontszámot**: $E(X) = x_1 p_1 + x_2 p_2 + x_3 p_3$. Ilyenkor a két témakör közvetlenül összekapcsolódik!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $10$ cm sugarú körlapon belül véletlenszerűen választunk egy pontot. Mi a valószínűsége, hogy a pont közelebb van a középponttól $5$ cm-nél?`,
        options: ['$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{3}{4}$', '$\\frac{1}{5}$'],
        correct: 1,
        feedback: `A kedvező tartomány egy $r = 5$ cm sugarú körlap, a teljes tartomány $R = 10$ cm sugarú. A területarány $\\frac{5^2\\pi}{10^2\\pi} = \\frac{25}{100} = \\frac{1}{4}$ (NEM $\\frac{1}{2}$!).`,
      },
      {
        question: `Egy $20$ cm hosszú pálcából véletlenszerűen kiválasztunk egy pontot. Mi a valószínűsége, hogy a pont mindkét végponttól legalább $4$ cm-re van?`,
        options: ['$0{,}2$', '$0{,}4$', '$0{,}6$', '$0{,}8$'],
        correct: 2,
        feedback: `A pontnak a $[4; 16]$ intervallumba kell esnie, amelynek hossza $16 - 4 = 12$ cm. Így $P = \\frac{12}{20} = 0{,}6$.`,
      },
      {
        question: `Egy $a$ oldalú négyzetbe véletlenszerűen pontot szúrunk. Mi a valószínűsége, hogy a pont a négyzet egyik átlója által levágott, vagy a négyzet oldalfelező pontjait összekötő beírt négyzetbe esik? (A beírt négyzet oldalfelezők összekötésével jön létre.)`,
        options: ['$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$'],
        correct: 2,
        feedback: `Az oldalfelező pontok összekötésével kapott négyzet oldalhossza $\\frac{a\\sqrt{2}}{2}$, területe $\\frac{a^2}{2}$, tehát a területarány pontosan $\\frac{1}{2}$.`,
      },
    ],
  },

  // ── 8. A klasszikus találkozási feladat ─────────────────────
  { type: 'section', title: 'A klasszikus találkozási feladat' },
  {
    type: 'text',
    body: `Mi történik, ha **két független, folytonos** mennyiséget választunk egyenletesen — például két barát egymástól függetlenül érkezik egy kávézóba $14{:}00$ és $15{:}00$ között? Az első érkezési idejét jelölje $x \\in [0; T]$, a másodikét $y \\in [0; T]$. Ekkor a kísérlet összes lehetséges kimenetele az $[0; T] \\times [0; T]$ **négyzet** egy-egy $(x; y)$ pontja, amelynek területe $T^2$!`,
  },
  {
    type: 'rule',
    title: 'Találkozási feladat megoldási receptje',
    body: `Ha két személy egymástól függetlenül, egyenletesen érkezik a $[0; T]$ időközben, és az előbb érkező legfeljebb $d$ ideig ($0 \\le d \\le T$) vár a másikra, akkor pontosan akkor találkoznak, ha érkezési idejük különbsége legfeljebb $d$:
$$
|x - y| \\le d \\quad \\Longleftrightarrow \\quad x - d \\le y \\le x + d.
$$
Ez a négyzetben az $y = x$ átló körüli hatszög alakú sáv. A területét **komplementerrel** (a két kieső derékszögű háromszög levonásával) a legegyszerűbb kiszámítani:
- Mindkét kieső háromszög egyenlő szárú derékszögű háromszög, befogóik hossza $T - d$.
- A két háromszög együttes területe: $2 \\cdot \\frac{(T - d)^2}{2} = (T - d)^2$.
- A találkozás valószínűsége:
$$
P(\\text{találkoznak}) = \\frac{T^2 - (T - d)^2}{T^2} = 1 - \\left(\\frac{T - d}{T}\\right)^2 = 1 - \\left(1 - \\frac{d}{T}\\right)^2.
$$`,
  },
  {
    type: 'figure',
    figure: <MeetingProblemSquareFigure maxWidth={540} />,
    caption: 'A találkozási feladat [0; T] × [0; T] négyzete: a zöld sáv (|x − y| ≤ d) területe a teljes négyzetből a két piros, (T − d) befogójú derékszögű háromszög kivonásával adódik.',
  },
  {
    type: 'tip',
    title: 'Ne magold a képletet — rajzold fel a négyzetet!',
    body: `Az érettségin gyakran módosítják a találkozási feladatot: például **Anna $10$ percet vár, de Béla $20$ percet vár**! Ekkor a két kieső háromszög **nem egybevágó**:
- ha Anna érkezik előbb ($x < y$), akkor $y - x \\le 10$ (a felső kieső háromszög befogója $T - 10$),
- ha Béla érkezik előbb ($y < x$), akkor $x - y \\le 20$ (az alsó kieső háromszög befogója $T - 20$).
Ha mindig felrajzolod az $[0; T] \\times [0; T]$ négyzetet és a két határegyenest, az aszimmetrikus változatot is $30$ másodperc alatt hibátlanul megoldod!`,
  },

  // ── 9. Összetett emelt érettségi feladatok: pálcatörés és kombinált modellek ──
  { type: 'section', title: 'Összetett emelt érettségi feladatok: pálcatörés és kombinált modellek' },
  {
    type: 'rule',
    title: 'Kétváltozós 2D geometriai modellek (pálcatörés és egyenlőtlenségek)',
    body: `Minden olyan feladat, ahol két független számot ($x, y$) választunk egyenletesen az $[a; b]$ intervallumból, visszavezethető az $[a; b] \\times [a; b]$ négyzetben egy **egyenlőtlenségrendszer** által kijelölt síkrész területére.

**Klasszikus példa — a pálcatörési feladat:**
Egy $1$ egység hosszú pálcán egymástól függetlenül, egyenletesen kijelölünk két töréspontot ($x, y \\in [0; 1]$). Mi a valószínűsége, hogy a három darabból háromszög szerkeszthető?
- A háromszög-egyenlőtlenség ekvivalens azzal, hogy **mindhárom darab rövidebb $\\frac{1}{2}$-nél** (hiszen összegük $1$).
- Ha $x < y$, a darabok $x$, $y - x$, $1 - y$. A feltételek: $x < \\frac{1}{2}$, $y > \\frac{1}{2}$ és $y - x < \\frac{1}{2}$. Ez az egységnégyzetben egy $\\frac{1}{2}$ befogójú derékszögű háromszög, területe $\\frac{1}{8}$.
- Ha $y < x$, szimmetrikusan egy másik $\\frac{1}{8}$ területű háromszöget kapunk.
- Így $P(\\text{háromszög}) = \\frac{1}{8} + \\frac{1}{8} = \\frac{1}{4} = 0{,}25$.`,
  },
  {
    type: 'figure',
    figure: <BrokenStickTriangleFigure maxWidth={540} />,
    caption: 'A pálcatörési feladat 2D modellje: a három darab pontosan a két zöld, 1/8 területű derékszögű háromszögben teljesíti a háromszög-egyenlőtlenséget.',
  },
  {
    type: 'rule',
    title: 'Stratégia összetett emelt érettségi feladatokhoz',
    body: `Ha egy II. részbeli feladatban több valószínűségszámítási fogalom találkozik, kövesd ezt a négy lépést:
1. **Azonosítsd a modellt:** diszkrét (kombinatorika, binomiális, hipergeometrikus, geometriai) vagy folytonos (1D hosszarány, 2D területarány)?
2. **Definiáld tisztán a valószínűségi változót:** írd le egy mondatban, mit jelöl $X$ (különösen bruttó vs. nettó nyereménynél!).
3. **Ellenőrizd a valószínűségeket:** diszkrét eloszlásnál $\\sum p_i = 1$; geometriai modellnél $0 \\le T(A) \\le T(\\Omega)$.
4. **Használd a gyorsító eszközöket:** szimmetria, komplementer terület, linearitás ($E(aX+b)$, $E(X+Y)$) — ezekkel nemcsak időt spórolsz, hanem a számolási hibák esélyét is drasztikusan csökkented.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két barát egymástól függetlenül érkezik $12{:}00$ és $13{:}00$ között, és mindketten $20$ percet várnak a másikra. Mi a valószínűsége, hogy találkoznak?`,
        options: ['$\\frac{1}{3}$', '$\\frac{4}{9}$', '$\\frac{5}{9}$', '$\\frac{2}{3}$'],
        correct: 2,
        feedback: `$T = 60$, $d = 20$, így $T - d = 40$. A találkozás valószínűsége $1 - \\left(\\frac{40}{60}\\right)^2 = 1 - \\left(\\frac{2}{3}\\right)^2 = 1 - \\frac{4}{9} = \\frac{5}{9}$.`,
      },
      {
        question: `Ha $x$ és $y$ két egymástól függetlenül, egyenletesen választott szám a $[0; 2]$ intervallumból, mi a valószínűsége, hogy $x + y \\le 2$?`,
        options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$\\frac{1}{3}$'],
        correct: 1,
        feedback: `A $[0; 2] \\times [0; 2]$ négyzet területe $4$. Az $x + y \\le 2$ feltétel az $(0;0), (2;0), (0;2)$ csúcsú derékszögű háromszöget adja, amelynek területe $\\frac{2\\cdot 2}{2} = 2$. Így $P = \\frac{2}{4} = \\frac{1}{2}$.`,
      },
      {
        question: `Egy pálcán véletlenszerűen kijelölünk két töréspontot. Mi a valószínűsége, hogy a három darabból NEM szerkeszthető háromszög?`,
        options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$'],
        correct: 3,
        feedback: `A háromszög szerkeszthetőségének valószínűsége $\\frac{1}{4}$, tehát a komplementer eseményé $1 - \\frac{1}{4} = \\frac{3}{4}$.`,
      },
      {
        question: `Egy $30$ cm sugarú céltáblán a középső $10$ cm sugarú kör $90$ pontot, a többi rész $0$ pontot ér. Mennyi egy véletlen (a céltáblát biztosan eltaláló) dobás várható pontszáma?`,
        options: ['$10$ pont', '$15$ pont', '$30$ pont', '$45$ pont'],
        correct: 0,
        feedback: `A belső kör találati valószínűsége a területarány: $p = \\frac{10^2\\pi}{30^2\\pi} = \\frac{1}{9}$. Így a várható pontszám $E(X) = 90\\cdot\\frac{1}{9} + 0\\cdot\\frac{8}{9} = 10$ pont.`,
      },
    ],
  },

  {
    type: 'text',
    body: `**Áttekintő táblázat a legfontosabb képletekről:**

| Fogalom / Modell | Képlet | Mikor használd? |
| --- | --- | --- |
| Eloszlás feltétele | $p_i \\ge 0$, $\\sum p_i = 1$ | Eloszlástáblázat ellenőrzése, ismeretlen $p$ meghatározása |
| Várható érték | $E(X) = \\sum x_i p_i$ | Hosszú távú átlag, nyeremény, tömegközéppont |
| Nettó nyeremény | $E(N) = E(Y) - T$ | „Megéri-e játszani?”, igazságos tét ($E(N) = 0$) |
| Linearitás | $E(aX+b) = aE(X)+b$, $E(X+Y) = E(X)+E(Y)$ | Skálázás, eltolás, összeg (függő változóknál is!) |
| Szórásnégyzet | $D^2(X) = E(X^2) - (E(X))^2$ | Eloszlás szóródása; $D(aX+b) = \\lvert a \\rvert D(X)$ |
| Nevezetes $E(X)$ | Binom: $np$; Hipergeom: $n\\frac{K}{N}$; Geom: $\\frac{1}{p}$ | Visszatevéses / visszatevés nélküli / első sikerig |
| Geometriai valószínűség | $P(A) = \\frac{\\mu(A)}{\\mu(\\Omega)}$ | Hosszarány (1D), területarány (2D), térfogatarány (3D) |
| Találkozási feladat | $P(\\lvert x - y \\rvert \\le d) = 1 - \\left(\\frac{T-d}{T}\\right)^2$ | Két független időpont $[0; T]$-ben, egyenlő $d$ várakozással |`,
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Diszkrét eloszlás és várható érték:** minden $p_i \\ge 0$ és $\\sum p_i = 1$; a várható érték $E(X) = \\sum x_i p_i$ a hosszú távú átlag és az eloszlás tömegközéppontja (nem feltétlenül lehetséges érték!).',
      '**Szerencsejátékok:** a nettó nyeremény várható értéke $E(N) = E(\\text{bruttó}) - \\text{tét}$. A játék pontosan akkor igazságos, ha $E(N) = 0$, azaz $\\text{tét} = E(\\text{bruttó})$.',
      '**Linearitás és nevezetes eloszlások:** $E(aX+b) = aE(X)+b$ és $E(X+Y) = E(X)+E(Y)$ (függetlenség nélkül is!). Binomiális: $np$, hipergeometrikus: $n\\frac{K}{N}$, geometriai: $\\frac{1}{p}$. Szórásnégyzet: $D^2(X) = E(X^2) - (E(X))^2$.',
      '**Geometriai valószínűség:** folytonos, egyenletes választásnál $P(A) = \\frac{\\text{kedvező mérték}}{\\text{teljes mérték}}$ (1D: hossz, 2D: terület). Hasonló síkidomoknál a területarány a hasonlósági arány négyzete ($r^2$)!',
      '**Kétváltozós 2D modellek:** találkozási feladatnál ($|x - y| \\le d$ az $[0; T]^2$ négyzetben) és pálcatörésnél rajzold fel a négyzetet, és számolj komplementer háromszögekkel!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát, az 5 leggyakoribb emelt érettségi hibát és a 3 teljes OH-pontozású vizsgafeladatot!`,
  },
];
