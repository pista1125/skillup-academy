import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BrokenStickTriangleFigure,
  ConcentricTargetFigure,
  DistributionBalanceFigure,
  GamePayoffTreeFigure,
  MeetingProblemSquareFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.4 Várható érték, geometriai valószínűség (CSAK EMELT SZINT) – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const varhatoErtekGeometriaiExamples: GradLessonBlock[] = [
  // ── 1. Diszkrét eloszlás és várható érték ───────────────────
  { type: 'section', title: 'Diszkrét eloszlás, várható érték és játékok' },
  {
    type: 'example',
    title: 'Eloszlástáblázat paraméterének és várható értékének meghatározása',
    difficulty: 1,
    basedOn: 'Diszkrét valószínűségi változó és eloszlástáblázat',
    problem: `Egy $X$ diszkrét valószínűségi változó eloszlástáblázata az alábbi (ahol $p \\ge 0$):

| $x_i$ | $-2$ | $0$ | $3$ | $6$ |
| --- | --- | --- | --- | --- |
| $P(X = x_i)$ | $0{,}15$ | $2p$ | $p$ | $0{,}25$ |

Határozd meg $p$ értékét, majd számítsd ki $E(X)$-et!`,
    steps: [
      {
        text: `**1. A valószínűségek összege $1$:**
$$
0{,}15 + 2p + p + 0{,}25 = 1 \\iff 3p + 0{,}40 = 1 \\iff 3p = 0{,}60 \\iff p = 0{,}2.
$$
Ellenőrzés: a valószínűségek $0{,}15;\\; 0{,}4;\\; 0{,}2;\\; 0{,}25$, mind nemnegatívak és összegük $1$.`,
      },
      {
        text: `**2. A várható érték kiszámítása:**
$$
E(X) = (-2)\\cdot 0{,}15 + 0\\cdot 0{,}4 + 3\\cdot 0{,}2 + 6\\cdot 0{,}25 = -0{,}3 + 0 + 0{,}6 + 1{,}5 = 1{,}8.
$$`,
      },
    ],
    answer: `$p = 0{,}2$ és $E(X) = 1{,}8$.`,
  },
  {
    type: 'example',
    title: 'Visszatevés nélküli húzás eloszlástáblázata és várható értéke',
    difficulty: 1,
    basedOn: 'A várható érték definíciója és szemléletes jelentése',
    problem: `Egy urnában $4$ fehér és $6$ fekete golyó van. Visszatevés nélkül kihúzunk egyszerre $3$ golyót. Jelölje $X$ a kihúzott fehér golyók számát! Állítsd fel $X$ eloszlástáblázatát, és számítsd ki $E(X)$-et definícióból és képlettel is!`,
    figure: <DistributionBalanceFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Összes eset és az egyes valószínűségek ($X \\in \\{0, 1, 2, 3\\}$):**
Az összes választás száma $\\binom{10}{3} = 120$.
- $P(X = 0) = \\frac{\\binom{4}{0}\\binom{6}{3}}{120} = \\frac{20}{120} = \\frac{1}{6}$,
- $P(X = 1) = \\frac{\\binom{4}{1}\\binom{6}{2}}{120} = \\frac{4\\cdot 15}{120} = \\frac{60}{120} = \\frac{1}{2}$,
- $P(X = 2) = \\frac{\\binom{4}{2}\\binom{6}{1}}{120} = \\frac{6\\cdot 6}{120} = \\frac{36}{120} = \\frac{3}{10}$,
- $P(X = 3) = \\frac{\\binom{4}{3}\\binom{6}{0}}{120} = \\frac{4}{120} = \\frac{1}{30}$.
Ellenőrzés: $\\frac{20 + 60 + 36 + 4}{120} = \\frac{120}{120} = 1$.`,
      },
      {
        text: `**2. Várható érték definíció szerint:**
$$
E(X) = 0\\cdot\\frac{20}{120} + 1\\cdot\\frac{60}{120} + 2\\cdot\\frac{36}{120} + 3\\cdot\\frac{4}{120} = \\frac{0 + 60 + 72 + 12}{120} = \\frac{144}{120} = 1{,}2.
$$`,
      },
      {
        text: `**3. Gyors ellenőrzés hipergeometrikus képlettel:**
$E(X) = n\\cdot\\frac{K}{N} = 3\\cdot\\frac{4}{10} = 1{,}2$ — pontosan egyezik!`,
      },
    ],
    answer: `$P(X=0)=\\frac{1}{6},\\; P(X=1)=\\frac{1}{2},\\; P(X=2)=\\frac{3}{10},\\; P(X=3)=\\frac{1}{30}$; $E(X) = 1{,}2$.`,
  },
  {
    type: 'example',
    title: 'Szerencsejáték elemzése: megéri-e játszani és mennyi az igazságos tét?',
    difficulty: 2,
    basedOn: 'Igazságos játék, tét és nettó nyeremény',
    problem: `Egy játékban $500$ Ft a tét. Két szabályos dobókockával dobunk: ha a dobott számok összege $12$, a játékos $6000$ Ft-ot kap; ha az összeg $10$ vagy $11$, akkor $1200$ Ft-ot kap; minden más esetben nem kap semmit.
a) Megéri-e hosszú távon játszani ezt a játékot?
b) Mennyi legyen a tét, hogy a játék igazságos legyen?`,
    figure: <GamePayoffTreeFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Események valószínűségei ($36$ egyenlő esélyű pár):**
- Összeg $= 12$: csak $(6; 6)$, tehát $p_1 = \\frac{1}{36}$.
- Összeg $= 10$ vagy $11$: $(4;6), (5;5), (6;4)$ ($3$ db) és $(5;6), (6;5)$ ($2$ db), összesen $5$ eset, tehát $p_2 = \\frac{5}{36}$.
- Egyéb összeg: $p_3 = 1 - \\frac{6}{36} = \\frac{30}{36}$.`,
      },
      {
        text: `**2. Várható bruttó kifizetés $E(Y)$ és nettó nyeremény $E(N)$:**
$$
E(Y) = 6000\\cdot\\frac{1}{36} + 1200\\cdot\\frac{5}{36} + 0\\cdot\\frac{30}{36} = \\frac{6000 + 6000}{36} = \\frac{12000}{36} = \\frac{1000}{3} \\approx 333{,}33\\text{ Ft}.
$$
A várható nettó nyeremény:
$$
E(N) = E(Y) - 500 = \\frac{1000}{3} - 500 = -\\frac{500}{3} \\approx -166{,}67\\text{ Ft} < 0.
$$
Tehát hosszú távon **nem éri meg** játszani.`,
      },
      {
        text: `**3. Igazságos tét:**
A játék akkor igazságos, ha $E(N) = 0 \\iff T = E(Y) = \\frac{1000}{3} \\approx 333{,}33$ Ft.`,
      },
    ],
    answer: `a) Nem éri meg ($E(N) \\approx -166{,}67$ Ft); b) az igazságos tét $\\frac{1000}{3} \\approx 333{,}33$ Ft.`,
  },
  {
    type: 'example',
    title: 'Linearitás és indikátorváltozók: várható pontszám és nevezetes eloszlás',
    difficulty: 2,
    basedOn: 'A várható érték linearitása és nevezetes eloszlások',
    problem: `Egy $20$ kérdéses feleletválasztós teszten minden kérdésnél $4$ válaszlehetőség van, amelyek közül pontosan $1$ helyes. Minden jó válasz $+4$ pontot ér, minden rossz válaszért $-1$ pont jár. Egy diák minden kérdésre véletlenszerűen tippel. Mennyi a várható összpontszáma?`,
    steps: [
      {
        text: `**1. A helyes válaszok száma ($X$) binomiális eloszlású:**
$n = 20$, $p = \\frac{1}{4} = 0{,}25$, így a várható helyes válaszok száma:
$$
E(X) = n\\cdot p = 20 \\cdot \\frac{1}{4} = 5.
$$`,
      },
      {
        text: `**2. Az összpontszám ($S$) felírása $X$ lineáris függvényeként:**
Ha $X$ jó válasz van, akkor $20 - X$ rossz válasz van, ezért:
$$
S = 4X - 1\\cdot(20 - X) = 5X - 20.
$$`,
      },
      {
        text: `**3. A linearitás alkalmazása:**
$$
E(S) = E(5X - 20) = 5\\cdot E(X) - 20 = 5\\cdot 5 - 20 = 5\\text{ pont}.
$$`,
      },
    ],
    answer: `A diák várható összpontszáma $5$ pont.`,
  },
  {
    type: 'example',
    title: 'Szórásnégyzet és szórás kiszámítása a Steiner-képlettel',
    difficulty: 2,
    basedOn: 'Szórásnégyzet és szórás valószínűségi változóra',
    problem: `Egy $X$ valószínűségi változó értékei $1, 2, 4$, valószínűségei rendre $0{,}2$, $0{,}5$ és $0{,}3$. Számítsd ki $E(X)$, $D^2(X)$ és $D(X)$ értékét, majd add meg $D(3X + 10)$-et!`,
    steps: [
      {
        text: `**1. Várható érték $E(X)$:**
$$
E(X) = 1\\cdot 0{,}2 + 2\\cdot 0{,}5 + 4\\cdot 0{,}3 = 0{,}2 + 1{,}0 + 1{,}2 = 2{,}4.
$$`,
      },
      {
        text: `**2. A négyzet várható értéke $E(X^2)$ és a szórásnégyzet:**
$$
E(X^2) = 1^2\\cdot 0{,}2 + 2^2\\cdot 0{,}5 + 4^2\\cdot 0{,}3 = 0{,}2 + 2{,}0 + 4{,}8 = 7{,}0.
$$
Steiner-képlettel:
$$
D^2(X) = E(X^2) - (E(X))^2 = 7{,}0 - 2{,}4^2 = 7{,}0 - 5{,}76 = 1{,}24.
$$
Innen a szórás $D(X) = \\sqrt{1{,}24} \\approx 1{,}114$.`,
      },
      {
        text: `**3. Lineáris transzformáció szórása:**
$$
D(3X + 10) = |3|\\cdot D(X) = 3\\sqrt{1{,}24} \\approx 3{,}341.
$$`,
      },
    ],
    answer: `$E(X) = 2{,}4$, $D^2(X) = 1{,}24$, $D(X) = \\sqrt{1{,}24} \\approx 1{,}114$, $D(3X + 10) = 3\\sqrt{1{,}24} \\approx 3{,}341$.`,
  },

  // ── 2. Geometriai valószínűség 1D és 2D ─────────────────────
  { type: 'section', title: 'Geometriai valószínűség egy és két dimenzióban' },
  {
    type: 'example',
    title: 'Egydimenziós geometriai valószínűség: másodfokú egyenlet valós gyökei',
    difficulty: 2,
    basedOn: 'Geometriai valószínűség egy dimenzióban',
    problem: `A $[-6; 6]$ intervallumból véletlenszerűen (egyenletes eloszlással) választunk egy $b$ valós számot. Mi a valószínűsége, hogy az $x^2 + bx + 4 = 0$ egyenletnek van valós gyöke?`,
    steps: [
      {
        text: `**1. A kedvező $b$ értékek feltétele ($D \\ge 0$):**
$$
D = b^2 - 4\\cdot 1\\cdot 4 = b^2 - 16 \\ge 0 \\iff |b| \\ge 4 \\iff b \\le -4 \\text{ vagy } b \\ge 4.
$$`,
      },
      {
        text: `**2. A kedvező részhalmaz hossza a $[-6; 6]$ intervallumban:**
A kedvező halmaz két szakasz uniója: $[-6; -4] \\cup [4; 6]$.
Hosszuk összege: $(-4 - (-6)) + (6 - 4) = 2 + 2 = 4$.
A teljes $[-6; 6]$ intervallum hossza: $6 - (-6) = 12$.`,
      },
      {
        text: `**3. Hosszarány:**
$$
P = \\frac{4}{12} = \\frac{1}{3}.
$$`,
      },
    ],
    answer: `$P = \\frac{1}{3}$.`,
  },
  {
    type: 'example',
    title: 'Koncentrikus céltábla találati esélyei és várható pontszám',
    difficulty: 2,
    basedOn: 'Geometriai valószínűség két dimenzióban',
    problem: `Egy $30$ cm sugarú kör alakú céltáblán a középpont körül $10$ cm és $20$ cm sugarú koncentrikus körök határolják a pontzónákat. A belső kör $50$ pontot, a középső gyűrű $20$ pontot, a külső gyűrű $5$ pontot ér. Egy véletlen (egyenletes eloszlású) dobás biztosan eltalálja a táblát.
a) Add meg az egyes zónák találati valószínűségét!
b) Mennyi egy dobás várható pontszáma?`,
    figure: <ConcentricTargetFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. Területek és területarányok:**
A sugarak $r_1 = 10$, $r_2 = 20$, $r_3 = 30$, azaz $1 : 2 : 3$ arányúak.
- Teljes tábla területe: $T = 30^2\\pi = 900\\pi$.
- Belső kör ($50$ pont): $T_1 = 10^2\\pi = 100\\pi \\implies p_1 = \\frac{100\\pi}{900\\pi} = \\frac{1}{9}$.
- Középső gyűrű ($20$ pont): $T_2 = (20^2 - 10^2)\\pi = 300\\pi \\implies p_2 = \\frac{300\\pi}{900\\pi} = \\frac{3}{9} = \\frac{1}{3}$.
- Külső gyűrű ($5$ pont): $T_3 = (30^2 - 20^2)\\pi = 500\\pi \\implies p_3 = \\frac{500\\pi}{900\\pi} = \\frac{5}{9}$.
Ellenőrzés: $\\frac{1 + 3 + 5}{9} = 1$.`,
      },
      {
        text: `**2. Várható pontszám:**
$$
E(X) = 50\\cdot\\frac{1}{9} + 20\\cdot\\frac{3}{9} + 5\\cdot\\frac{5}{9} = \\frac{50 + 60 + 25}{9} = \\frac{135}{9} = 15\\text{ pont}.
$$`,
      },
    ],
    answer: `a) $p_1 = \\frac{1}{9}$, $p_2 = \\frac{1}{3}$, $p_3 = \\frac{5}{9}$; b) $E(X) = 15$ pont.`,
  },
  {
    type: 'example',
    title: 'Aszimmetrikus találkozási feladat a koordinátasík négyzetében',
    difficulty: 3,
    basedOn: 'A klasszikus találkozási feladat',
    problem: `Anna és Béla $16{:}00$ és $17{:}00$ között egymástól függetlenül, egyenletes eloszlással érkezik egy megállóba. Anna legfeljebb $15$ percet, Béla legfeljebb $30$ percet hajlandó várni a másikra. Mi a valószínűsége, hogy találkoznak?`,
    figure: <MeetingProblemSquareFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. A 2D modell felállítása:**
Jelölje $x \\in [0; 60]$ Anna, $y \\in [0; 60]$ Béla érkezési idejét (percben, $16{:}00$-tól mérve).
A teljes eseménytér a $[0; 60] \\times [0; 60]$ négyzet, területe $T(\\Omega) = 60^2 = 3600$.`,
      },
      {
        text: `**2. A találkozás feltételei és a két kieső háromszög:**
- Ha Anna érkezik előbb ($x \\le y$), akkor $y - x \\le 15 \\iff y \\le x + 15$.
  A kieső felső háromszög ($y > x + 15$) befogói $60 - 15 = 45$ hosszúak, területe $T_1 = \\frac{45^2}{2} = 1012{,}5$.
- Ha Béla érkezik előbb ($y < x$), akkor $x - y \\le 30 \\iff y \\ge x - 30$.
  A kieső alsó háromszög ($y < x - 30$) befogói $60 - 30 = 30$ hosszúak, területe $T_2 = \\frac{30^2}{2} = 450$.`,
      },
      {
        text: `**3. A találkozás valószínűsége komplementerrel:**
$$
T(\\text{kieső}) = 1012{,}5 + 450 = 1462{,}5.
$$
$$
P(\\text{találkoznak}) = 1 - \\frac{1462{,}5}{3600} = 1 - \\frac{2925}{7200} = 1 - \\frac{13}{32} = \\frac{19}{32} = 0{,}59375.
$$`,
      },
    ],
    answer: `$P = \\frac{19}{32} \\approx 59{,}4\\%$.`,
  },
  {
    type: 'example',
    title: 'Két véletlen szám összege és különbsége az egységnégyzetben',
    difficulty: 2,
    basedOn: 'Összetett emelt érettségi feladatok: pálcatörés és kombinált modellek',
    problem: `Az $[0; 1]$ intervallumból egymástól függetlenül, egyenletesen választunk két valós számot ($x$-et és $y$-t). Mi a valószínűsége, hogy $x + y \\ge \\frac{1}{2}$ és egyszerre $|x - y| \\le \\frac{1}{2}$?`,
    steps: [
      {
        text: `**1. Az egységnégyzet és a kieső tartományok:**
A teljes $[0; 1] \\times [0; 1]$ négyzet területe $T(\\Omega) = 1$.
A két feltételt sértő három kieső tartomány **páronként diszjunkt** derékszögű háromszög:
- $x + y < \\frac{1}{2}$: csúcsai $(0;0), (0{,}5; 0), (0; 0{,}5)$, területe $T_1 = \\frac{0{,}5 \\cdot 0{,}5}{2} = \\frac{1}{8}$.
- $y - x > \\frac{1}{2}$: csúcsai $(0; 0{,}5), (0; 1), (0{,}5; 1)$, területe $T_2 = \\frac{0{,}5 \\cdot 0{,}5}{2} = \\frac{1}{8}$.
- $x - y > \\frac{1}{2}$: csúcsai $(0{,}5; 0), (1; 0), (1; 0{,}5)$, területe $T_3 = \\frac{0{,}5 \\cdot 0{,}5}{2} = \\frac{1}{8}$.`,
      },
      {
        text: `**2. Kedvező terület és valószínűség:**
Mivel a három háromszög sehol nem fedi át egymást:
$$
P = 1 - (T_1 + T_2 + T_3) = 1 - 3\\cdot\\frac{1}{8} = \\frac{5}{8} = 0{,}625.
$$`,
      },
    ],
    answer: `$P = \\frac{5}{8} = 0{,}625$.`,
  },
  {
    type: 'example',
    title: 'Pálcatörés és tompaszögűség: mikor rövidebb minden darab adott küszöbnél?',
    difficulty: 3,
    basedOn: 'Összetett emelt érettségi feladatok: pálcatörés és kombinált modellek',
    problem: `Egy $1$ méter hosszú pálcán egymástól függetlenül, egyenletesen kijelölünk két töréspontot ($x, y \\in [0; 1]$). Mi a valószínűsége, hogy a három keletkező darabból **háromszög** szerkeszthető, ÉS a két töréspont legfeljebb $0{,}25$ méterre van egymástól?`,
    figure: <BrokenStickTriangleFigure maxWidth={480} />,
    steps: [
      {
        text: `**1. A háromszög-feltétel régiója ($x < y$ eset):**
A háromszög-egyenlőtlenség ($x < 0{,}5$, $y > 0{,}5$, $y - x < 0{,}5$) az $x < y$ félsíkban az $A(0; 0{,}5)$, $B(0{,}5; 0{,}5)$, $C(0{,}5; 1)$ csúcsú derékszögű háromszöget adja, amelynek területe $\\frac{1}{8}$.`,
      },
      {
        text: `**2. A kiegészítő $|x - y| \\le 0{,}25$ feltétel metszete:**
Az $x < y$ esetben ez $y - x \\le 0{,}25$, ami az $ABC$ háromszögből a $(0{,}25; 0{,}5)$, $(0{,}5; 0{,}5)$, $(0{,}5; 0{,}75)$ csúcsú kis derékszögű háromszöget vágja ki!
Ennek befogói $0{,}25$ hosszúak, így területe:
$$
T_{\\text{kis}} = \\frac{0{,}25 \\cdot 0{,}25}{2} = \\frac{1}{32}.
$$`,
      },
      {
        text: `**3. A szimmetrikus $y < x$ eset hozzáadása:**
Szimmetria miatt az $y < x$ félsíkban pontosan ugyekkora, $\\frac{1}{32}$ területű kis háromszöget kapunk.
Így az összes kedvező terület:
$$
P = \\frac{1}{32} + \\frac{1}{32} = \\frac{1}{16} = 0{,}0625.
$$`,
      },
    ],
    answer: `$P = \\frac{1}{16} = 0{,}0625$.`,
  },

  // ── 3. Tipikus emelt érettségi hibák ────────────────────────
  { type: 'section', title: 'Öt tipikus emelt érettségi hiba' },
  {
    type: 'mistake',
    title: 'Az eloszlástáblázat valószínűségeinek összege nem 1',
    wrong: `Egy táblázatban felírják $P(X=1) = \\frac{3}{10}$, $P(X=2) = \\frac{4}{10}$, $P(X=3) = \\frac{2}{10}$, és rögtön kiszámolják $E(X)$-et, miközben az összeg csak $\\frac{9}{10}$ (kimaradt az $X = 0$ eset!).`,
    why: `Az eloszlásnak a valószínűségi változó **összes** lehetséges értékét tartalmaznia kell, ezért a valószínűségek összege pontosan $1$. Ha az összeg $\\frac{9}{10}$, valamelyik eset (itt az $X = 0$) kimaradt, és a várható érték is hibás lesz.`,
    right: `MINDIG add össze a táblázat második sorát, mielőtt $E(X)$-et számolsz! Ha $\\sum p_i \\neq 1$, azonnal látod, hogy kihagytál egy értéket vagy elszámoltál egy esetet.`,
  },
  {
    type: 'mistake',
    title: 'A bruttó és a nettó nyeremény összekeverése',
    wrong: `Egy $1000$ Ft tétű játékban $\\frac{1}{4}$ eséllyel $3000$ Ft-ot fizet a bank. Sokan azt írják: $E = 3000\\cdot\\frac{1}{4} + 0\\cdot\\frac{3}{4} = 750 > 0$, tehát „megéri játszani”.`,
    why: `A $750$ Ft a bank várható kifizetése, de a játékos minden körben befizeti az $1000$ Ft tétet. A nyereség a kifizetés és a tét különbsége; a tét levonása nélkül a számítás csak azt mutatja meg, mennyit kapunk vissza, azt nem, hogy mennyit nyerünk.`,
    right: `A $750$ Ft a **bruttó** várható kifizetés! A **nettó** várható nyeremény $E(N) = 750 - 1000 = -250$ Ft $< 0$, vagyis hosszú távon veszteséges. A tétet vagy minden ágból, vagy a végén egyszer le kell vonni!`,
  },
  {
    type: 'mistake',
    title: 'A várható értéket lehetséges értéknek hinni',
    wrong: `„A dobókocka várható értéke $3{,}5$, de $3{,}5$-öt nem lehet dobni, ezért kerekítsük $4$-re!”`,
    why: `A várható érték nem egy konkrét dobás eredménye, hanem sok dobás átlagának határértéke. Nem kell a változó lehetséges értékei közül valónak lennie, ezért a kerekítés hamis eredményt ad.`,
    right: `A várható érték hosszú távú átlag, **soha ne kerekítsd** egészre csak azért, mert a változó egész értékű! Dobókockánál a pontos válasz $E(X) = 3{,}5$.`,
  },
  {
    type: 'mistake',
    title: 'Céltáblánál sugárarány használata területarány helyett',
    wrong: `Egy $20$ cm sugarú céltábla közepén lévő $10$ cm sugarú kör eltalálásának valószínűségét $\\frac{10}{20} = \\frac{1}{2}$-nek veszik.`,
    why: `Geometriai valószínűségnél a kedvező és az összes tartomány **mértékét** kell összevetni. Síkban ez a terület, a kör területe pedig a sugár négyzetével arányos, ezért a sugarak aránya nem a keresett valószínűség.`,
    right: `Két dimenzióban a valószínűség a **területek** aránya, ami a sugarak négyzetével arányos: $P = \\frac{10^2\\pi}{20^2\\pi} = \\frac{1}{4}$!`,
  },
  {
    type: 'mistake',
    title: 'Találkozási feladatnál csak az egyik feltétel felírása',
    wrong: `Az $|x - y| \\le d$ feltétel helyett csak az $x - y \\le d$ félsíkot rajzolják be, elfelejtve, hogy $y$ is lehet nagyobb $x$-nél ($y - x \\le d$).`,
    why: `Az $\\lvert x - y \\rvert \\le d$ abszolútérték két egyenlőtlenséget jelent egyszerre: $x - y \\le d$ és $y - x \\le d$. Ha csak az egyiket rajzoljuk be, kimarad az az eset, amikor a másik fél érkezik előbb, és a kedvező tartomány hibás lesz.`,
    right: `Mindig két eset van: $x$ érkezik előbb ($y - x \\le d$) ÉS $y$ érkezik előbb ($x - y \\le d$). Így az $y = x$ átló mindkét oldalán kiesik egy-egy derékszögű háromszög!`,
  },

  // ── 4. OH-pontozású emelt érettségi feladatok ───────────────
  { type: 'section', title: 'Emelt szintű érettségi mintafeladatok OH-pontozással' },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Urnajáték, eloszlás, igazságos tét és szórás',
    points: 12,
    problem: `Egy dobozban $3$ arany, $4$ ezüst és $3$ bronz golyó van. Egy játékos $T$ Ft tét befizetése után visszatevés nélkül kihúz $2$ golyót. Ha mindkettő arany, $4500$ Ft-ot kap; ha pontosan $1$ arany van köztük, $900$ Ft-ot kap; ha egyik sem arany, nem kap semmit.
a) Add meg a játékos bruttó kifizetésének ($Y$) eloszlástáblázatát!
b) Mekkora $T$ tét esetén igazságos a játék?
c) $T = 700$ Ft tét esetén számítsd ki a játékos nettó nyereményének ($N$) várható értékét és szórását!`,
    steps: [
      {
        text: `**a)** Összesen $10$ golyóból húzunk $2$-t: $\\binom{10}{2} = 45$ egyenlő esélyű eset ($3$ arany, $7$ nem arany).
- $P(Y = 4500) = \\frac{\\binom{3}{2}}{45} = \\frac{3}{45} = \\frac{1}{15}$,
- $P(Y = 900) = \\frac{\\binom{3}{1}\\binom{7}{1}}{45} = \\frac{21}{45} = \\frac{7}{15}$,
- $P(Y = 0) = \\frac{\\binom{7}{2}}{45} = \\frac{21}{45} = \\frac{7}{15}$.
Ellenőrzés: $\\frac{1 + 7 + 7}{15} = 1$.`,
      },
      {
        text: `**b)** A várható bruttó kifizetés:
$$
E(Y) = 4500\\cdot\\frac{1}{15} + 900\\cdot\\frac{7}{15} + 0\\cdot\\frac{7}{15} = 300 + 420 = 720\\text{ Ft}.
$$
A játék akkor igazságos, ha $T = E(Y) = 720$ Ft.`,
      },
      {
        text: `**c)** $T = 700$ Ft esetén $N = Y - 700$, így:
$$
E(N) = E(Y) - 700 = 720 - 700 = +20\\text{ Ft}.
$$
A szórás az eltolástól független: $D(N) = D(Y)$. Számítsuk ki $E(Y^2)$-et:
$$
E(Y^2) = 4500^2\\cdot\\frac{1}{15} + 900^2\\cdot\\frac{7}{15} = \\frac{20\\,250\\,000}{15} + \\frac{5\\,670\\,000}{15} = 1\\,350\\,000 + 378\\,000 = 1\\,728\\,000.
$$
$$
D^2(N) = D^2(Y) = 1\\,728\\,000 - 720^2 = 1\\,728\\,000 - 518\\,400 = 1\\,209\\,600.
$$
$$
D(N) = \\sqrt{1\\,209\\,600} \\approx 1099{,}82\\text{ Ft}.
$$`,
      },
    ],
    answer: `a) $P(4500)=\\frac{1}{15},\\; P(900)=\\frac{7}{15},\\; P(0)=\\frac{7}{15}$; b) $T = 720$ Ft; c) $E(N) = 20$ Ft, $D(N) \\approx 1099{,}82$ Ft.`,
    scoring: [
      'a) Összes eset ($45$) és mindhárom valószínűség helyes kiszámítása: 4 pont.',
      'b) $E(Y) = 720$ Ft kiszámítása és az igazságos tét ($T = 720$ Ft) megállapítása: 3 pont.',
      'c) $E(N) = 20$ Ft: 1 pont; $E(Y^2) = 1\\,728\\,000$ és $D^2(N) = 1\\,209\\,600$: 3 pont; $D(N) \\approx 1099{,}82$ Ft: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Céltábla geometriai valószínűséggel és ismételt dobásokkal',
    points: 14,
    problem: `Egy $20$ cm oldalú négyzet alakú céltáblára rajzolták a beírt körét ($r = 10$ cm), valamint a körrel koncentrikus $5$ cm sugarú belső kört. Egy dartsnyíl véletlenszerűen (egyenletes eloszlással) eltalálja a négyzetet. A belső kör $10$ pontot, a beírt kör fennmaradó gyűrűje $4$ pontot, a négyzet sarkai (körön kívüli rész) $0$ pontot érnek.
a) Számítsd ki az egyes pontszámok valószínűségét (pontos alakban és két tizedesjegyre kerekítve)!
b) Mennyi egyetlen dobás várható pontszáma?
c) Ha valaki $5$-ször egymástól függetlenül dob, mennyi a várható összpontszáma, és mi a valószínűsége, hogy pontosan $2$-szer találja el a belső kört?`,
    steps: [
      {
        text: `**a)** A négyzet területe $T(\\Omega) = 20^2 = 400\\text{ cm}^2$.
- Belső kör ($10$ pont): $T_1 = 5^2\\pi = 25\\pi \\implies p_1 = \\frac{25\\pi}{400} = \\frac{\\pi}{16} \\approx 0{,}1963 \\approx 0{,}20$.
- Gyűrű ($4$ pont): $T_2 = (10^2 - 5^2)\\pi = 75\\pi \\implies p_2 = \\frac{75\\pi}{400} = \\frac{3\\pi}{16} \\approx 0{,}5890 \\approx 0{,}59$.
- Sarkok ($0$ pont): $T_3 = 400 - 100\\pi \\implies p_3 = 1 - \\frac{\\pi}{4} \\approx 0{,}2146 \\approx 0{,}21$.`,
      },
      {
        text: `**b)** Egy dobás várható pontszáma:
$$
E(X) = 10\\cdot\\frac{\\pi}{16} + 4\\cdot\\frac{3\\pi}{16} + 0\\cdot\\left(1 - \\frac{\\pi}{4}\\right) = \\frac{22\\pi}{16} = \\frac{11\\pi}{8} \\approx 4{,}32\\text{ pont}.
$$`,
      },
      {
        text: `**c)** Öt független dobás összpontszámának várható értéke (linearitás):
$$
E(S_5) = 5\\cdot E(X) = \\frac{55\\pi}{8} \\approx 21{,}60\\text{ pont}.
$$
A belső kör eltalálásainak száma binomiális eloszlású ($n = 5$, $p = \\frac{\\pi}{16} \\approx 0{,}19635$):
$$
P(K = 2) = \\binom{5}{2}\\left(\\frac{\\pi}{16}\\right)^2\\left(1 - \\frac{\\pi}{16}\\right)^3 \\approx 10 \\cdot 0{,}03855 \\cdot 0{,}51899 \\approx 0{,}2001 \\approx 20{,}0\\%.
$$`,
      },
    ],
    answer: `a) $p_1 = \\frac{\\pi}{16} \\approx 0{,}20$, $p_2 = \\frac{3\\pi}{16} \\approx 0{,}59$, $p_3 = 1 - \\frac{\\pi}{4} \\approx 0{,}21$; b) $\\frac{11\\pi}{8} \\approx 4{,}32$ pont; c) $E(S_5) \\approx 21{,}60$ pont, $P(K = 2) \\approx 0{,}200$.`,
    scoring: [
      'a) A három terület és valószínűség pontos meghatározása ($\\frac{\\pi}{16}, \\frac{3\\pi}{16}, 1 - \\frac{\\pi}{4}$): 5 pont.',
      'b) $E(X) = \\frac{11\\pi}{8} \\approx 4{,}32$ pont: 3 pont.',
      'c) Linearitással $E(S_5) = \\frac{55\\pi}{8} \\approx 21{,}60$: 2 pont; binomiális képlet felírása és helyes numerikus eredmény ($\\approx 0{,}200$): 4 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Találkozási feladat paraméteres várakozási idővel',
    points: 15,
    problem: `Két mérnök, Csaba és Dóra $8{:}00$ és $9{:}00$ között egymástól függetlenül, egyenletes eloszlással érkezik egy laboratóriumba. Mindketten $d$ percet ($0 < d < 60$) várnak a másikra, ha ők érkeztek előbb.
a) Mekkora a találkozásuk valószínűsége, ha $d = 12$ perc?
b) Legalább hány percet ($d$) várjanak egymásra, hogy a találkozásuk valószínűsége legalább $75\\%$ legyen?
c) Ha $d = 15$ perc, és négy egymástól független munkanapon is ugyanígy érkeznek, várhatóan hány napon találkoznak, és mi a valószínűsége, hogy legalább $1$ napon találkoznak?`,
    steps: [
      {
        text: `**a)** A $[0; 60] \\times [0; 60]$ négyzetben $|x - y| \\le d$ valószínűsége:
$$
P(d) = 1 - \\left(\\frac{60 - d}{60}\\right)^2.
$$
$d = 12$ esetén:
$$
P(12) = 1 - \\left(\\frac{48}{60}\\right)^2 = 1 - \\left(\\frac{4}{5}\\right)^2 = 1 - \\frac{16}{25} = \\frac{9}{25} = 0{,}36.
$$`,
      },
      {
        text: `**b)** Feltétel: $P(d) \\ge 0{,}75$:
$$
1 - \\left(\\frac{60 - d}{60}\\right)^2 \\ge \\frac{3}{4} \\iff \\left(\\frac{60 - d}{60}\\right)^2 \\le \\frac{1}{4}.
$$
Mivel $\\frac{60 - d}{60} > 0$, gyököt vonhatunk:
$$
\\frac{60 - d}{60} \\le \\frac{1}{2} \\iff 60 - d \\le 30 \\iff d \\ge 30\\text{ perc}.
$$`,
      },
      {
        text: `**c)** $d = 15$ perc esetén egy napon a találkozás valószínűsége:
$$
p = 1 - \\left(\\frac{45}{60}\\right)^2 = 1 - \\frac{9}{16} = \\frac{7}{16} = 0{,}4375.
$$
Négy független napon a találkozások száma $K \\sim B\\!\\left(4; \\frac{7}{16}\\right)$:
- Várható érték: $E(K) = 4\\cdot\\frac{7}{16} = \\frac{7}{4} = 1{,}75$ nap.
- Legalább $1$ napon találkoznak (komplementerrel):
$$
P(K \\ge 1) = 1 - P(K = 0) = 1 - \\left(\\frac{9}{16}\\right)^4 = 1 - \\frac{6561}{65536} = \\frac{58975}{65536} \\approx 0{,}8999 \\approx 90{,}0\\%.
$$`,
      },
    ],
    answer: `a) $\\frac{9}{25} = 0{,}36$; b) legalább $30$ perc; c) várhatóan $1{,}75$ nap, $P(K \\ge 1) \\approx 90{,}0\\%$.`,
    scoring: [
      'a) 2D modell felállítása és $P(12) = 1 - (48/60)^2 = 0{,}36$: 4 pont.',
      'b) $1 - ((60-d)/60)^2 \\ge 0{,}75$ egyenlőtlenség felírása és megoldása ($d \\ge 30$): 5 pont.',
      'c) $p = \\frac{7}{16}$: 2 pont; $E(K) = 1{,}75$ nap: 2 pont; $P(K \\ge 1) = 1 - (9/16)^4 \\approx 0{,}900$: 2 pont.',
    ],
  },
];
