import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompletingSquareProof,
  DiscriminantParabolas,
  FactoredFormDiagram,
  IncompleteQuadraticPaths,
  ParametricAnalysisDiagram,
  QuadraticFormulaAnatomy,
  SubstitutionFlow,
  VieteMap,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.3 Másodfokú egyenlet, Viète-formulák – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const masodfokuEgyenletTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a másodfokú egyenlet az **egyik legfontosabb alapeszköz**: szinte minden érettségi feladatsorban előfordul az I. részben 2–4 pontos rövid feladatként, és a II. részben szöveges, geometriai, függvényes vagy egyenletrendszeres feladat részeként (gyakran 10–12 pont értékben). A **Négyjegyű függvénytáblázatban** benne van a megoldóképlet és a Viète-formulák is, de a biztos pontszerzéshez elengedhetetlen az **előjelek pontos kezelése**, a **diszkrimináns** helyes értelmezése, a **gyöktényezős alak** főegyütthatójának kiírása és a **szöveges feladatban kapott gyökök ellenőrzése**.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $2x^2 - 5x - 3 = 0$ egyenletet!',
      'Mely valós $c$ paraméter esetén van az $x^2 - 6x + c = 0$ egyenletnek pontosan egy valós megoldása?',
      'A $3x^2 - 12x + 9 = 0$ egyenlet gyökei $x_1$ és $x_2$. Adja meg $x_1 + x_2$ és $x_1 \\cdot x_2$ értékét, és írja fel a kifejezés gyöktényezős alakját!',
      'Egy téglalap egyik oldala $4\\ \\text{cm}$-rel hosszabb a másiknál, területe $60\\ \\text{cm}^2$. Számítsa ki a téglalap oldalait és kerületét!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű ismereteken túl **önálló bizonyítási (szóbeli) tétel** a másodfokú megoldóképlet levezetése teljes négyzetté alakítással és a Viète-formulák igazolása. Az írásbeliben visszatérő feladattípusok a **másodfokúra visszavezethető egyenletek** (bikvadratikus, törtes, speciális helyettesítéses egyenletek), a **szimmetrikus kifejezések** kiszámítása Viète-formulákkal, valamint a **paraméteres másodfokú egyenletek** vizsgálata — különösen a főegyüttható nullává válása ($a(p) = 0$), a gyökök száma és a gyökök előjelének megállapítása.`,
    typicalTasks: [
      'Vezesse le a másodfokú egyenlet megoldóképletét teljes négyzetté alakítással, és igazolja a Viète-formulákat!',
      'Oldja meg a valós számok halmazán az $x^4 - 5x^2 + 4 = 0$ és a $\\left(x + \\dfrac{1}{x}\\right)^2 - 5\\left(x + \\dfrac{1}{x}\\right) + 6 = 0$ egyenleteket!',
      'Mely valós $p$ paraméterek esetén van a $(p - 1)x^2 + 2px + p + 2 = 0$ egyenletnek pontosan egy valós megoldása?',
      'Határozza meg azokat a valós $m$ értékeket, amelyekre az $x^2 - 2(m - 1)x + m^2 - 3 = 0$ egyenletnek két különböző, pozitív valós gyöke van!',
    ],
  },
  {
    type: 'text',
    body: `Amikor egy összefüggésben az ismeretlen a második hatványon (négyzeten) jelenik meg — például egy téglalap területénél, Pitagorasz-tételnél, hajítás pályájánál vagy két egymást követő egész szám szorzatánál —, **másodfokú egyenlethez** jutunk. Az elsőfokú egyenletektől eltérően itt nem mindig egy megoldás van: lehet **kettő, egy, vagy akár nulla** valós gyök is.`,
  },

  // ── 1. A másodfokú egyenlet alakja és együtthatói ──
  { type: 'section', title: 'A másodfokú egyenlet alakja és együtthatói' },
  {
    type: 'definition',
    term: 'Másodfokú egyenlet általános (normál) alakja',
    body: `**Másodfokú egyenletnek** nevezzük az

$$
ax^2 + bx + c = 0
$$

alakra rendezhető egyenletet, ahol $a, b, c \\in \\mathbb{R}$ adott valós számok (az **együtthatók**), és a főegyüttható nem nulla: **$a \\ne 0$**.

- $a$: a négyzetes tag együtthatója (**főegyüttható**),
- $b$: az elsőfokú (lineáris) tag együtthatója,
- $c$: a konstans (szabad) tag.`,
  },
  {
    type: 'rule',
    title: 'Mindig rendezd 0-ra, mielőtt leolvasod a, b, c értékét!',
    body: `A megoldóképlet és a Viète-formulák **csak akkor** alkalmazhatók helyesen, ha az egyenlet egyik oldalán $0$ áll, a másik oldalon pedig csökkenő hatványrendben szerepelnek a tagok:

$$
ax^2 + bx + c = 0.
$$

Az együtthatókat mindig a **saját előjelükkel együtt** olvasd le! Például a $3x^2 - 7x = 2$ egyenlet rendezve $3x^2 - 7x - 2 = 0$, így $a = 3$, $b = -7$, $c = -2$.`,
  },
  {
    type: 'tip',
    title: 'Egyszerűsíts, ha lehet!',
    body: `Mielőtt a megoldóképletbe helyettesítenél, nézd meg, hogy osztható-e az egész egyenlet egy közös számmal, vagy negatív-e az $a$ főegyüttható! Például a $-2x^2 + 6x - 4 = 0$ egyenletet $-2$-vel elosztva az $x^2 - 3x + 2 = 0$ egyenletet kapod — ugyanazokkal a gyökökkel, de sokkal kisebb számokkal és kevesebb előjelhibával.`,
  },

  // ── 2. Hiányos másodfokú egyenletek: gyors és biztos utak ──
  { type: 'section', title: 'Hiányos másodfokú egyenletek: gyors és biztos utak' },
  {
    type: 'text',
    body: `Ha a $b$ vagy a $c$ együttható (vagy mindkettő) egyenlő nullával, az egyenletet **hiányos másodfokú egyenletnek** nevezzük. Ezeket a megoldóképlettel is meg lehet oldani, de sokkal gyorsabb és biztonságosabb a két közvetlen módszer.`,
  },
  {
    type: 'rule',
    title: 'A hiányos másodfokú egyenletek két esete',
    body: `1. **Ha $b = 0$**, vagyis $ax^2 + c = 0$: fejezd ki $x^2$-et ($x^2 = -\\dfrac{c}{a}$), majd vonj négyzetgyököt!
   - Ha $-\\dfrac{c}{a} > 0$, akkor **két ellentett gyök** van: $x_{1,2} = \\pm\\sqrt{-\\dfrac{c}{a}}$.
   - Ha $-\\dfrac{c}{a} = 0$, akkor $x = 0$.
   - Ha $-\\dfrac{c}{a} < 0$, akkor **nincs valós gyök** (valós szám négyzete nem lehet negatív).
2. **Ha $c = 0$**, vagyis $ax^2 + bx = 0$: **emelj ki $x$-et**!
   $$
   x(ax + b) = 0 \\implies x_1 = 0 \\quad \\text{vagy} \\quad ax + b = 0 \\Rightarrow x_2 = -\\frac{b}{a}.
   $$`,
  },
  {
    type: 'figure',
    figure: <IncompleteQuadraticPaths />,
    caption: 'A két hiányos típus: $b = 0$ esetén négyzetgyökvonás ($\\pm$), $c = 0$ esetén kiemelés (a $0$ mindig gyök!).',
  },
  {
    type: 'tip',
    title: 'Soha ne ossz ismeretlennel!',
    body: `Az $x^2 = 5x$ egyenletnél nagy a kísértés, hogy elosszuk mindkét oldalt $x$-szel, és csak az $x = 5$ megoldást kapjuk meg. Ezzel azonban **elveszítjük az $x = 0$ gyököt**! Mindig rendezz $0$-ra ($x^2 - 5x = 0$) és emelj ki: $x(x - 5) = 0$.`,
  },

  // ── 3. A másodfokú egyenlet megoldóképlete ──
  { type: 'section', title: 'A másodfokú egyenlet megoldóképlete' },
  {
    type: 'rule',
    title: 'A másodfokú egyenlet megoldóképlete',
    body: `Az $ax^2 + bx + c = 0$ ($a \\ne 0$) másodfokú egyenlet valós gyökeit (ha léteznek) a **megoldóképlet** adja meg:

$$
x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.
$$

A gyökjel alatti kifejezést **diszkriminánsnak** nevezzük, jele $D$:

$$
D = b^2 - 4ac.
$$`,
  },
  {
    type: 'figure',
    figure: <QuadraticFormulaAnatomy />,
    caption: 'A megoldóképlet három kritikus pontja: $-b$ a $b$ ellentettje, $b^2$ zárójellel mindig nemnegatív, a $2a$ pedig az egész számlálót osztja.',
  },
  {
    type: 'tip',
    title: 'A zárójelek életet mentenek negatív b vagy c esetén',
    body: `Ha $b = -5$, akkor $-b = -(-5) = +5$, és $b^2 = (-5)^2 = +25$ (nem $-25$!). Ha pedig $a$ és $c$ ellentétes előjelűek (pl. $a = 2, c = -3$), akkor $-4ac = -4 \\cdot 2 \\cdot (-3) = +24$, vagyis a gyökjel alatt **összeadás** lesz — ilyenkor a diszkrimináns garantáltan pozitív!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi az $a, b, c$ értéke a $2x^2 - 7x = 5$ egyenletben (a normál alakban)?',
        options: [
          '$a = 2,\\ b = -7,\\ c = 5$',
          '$a = 2,\\ b = -7,\\ c = -5$',
          '$a = 2,\\ b = 7,\\ c = -5$',
          '$a = -2,\\ b = -7,\\ c = 5$',
        ],
        correct: 1,
        feedback: 'Először $0$-ra rendezzük: $2x^2 - 7x - 5 = 0$. Így $a = 2$, $b = -7$, $c = -5$.',
      },
      {
        question: 'Mik az $x^2 - 6x = 0$ egyenlet valós megoldásai?',
        options: ['Csak $x = 6$', '$x_1 = 0$ és $x_2 = -6$', '$x_1 = 0$ és $x_2 = 6$', '$x_1 = -6$ és $x_2 = 6$'],
        correct: 2,
        feedback: 'Kiemeléssel: $x(x - 6) = 0$, tehát $x_1 = 0$ és $x_2 = 6$.',
      },
      {
        question: 'Mennyi a $3x^2 - 4x - 2 = 0$ egyenlet diszkriminánsa ($D = b^2 - 4ac$)?',
        options: ['$-8$', '$40$', '$8$', '$-40$'],
        correct: 1,
        feedback: '$a = 3, b = -4, c = -2$, így $D = (-4)^2 - 4 \\cdot 3 \\cdot (-2) = 16 + 24 = 40$.',
      },
    ],
  },

  // ── 4. A diszkrimináns és a valós megoldások száma ──
  { type: 'section', title: 'A diszkrimináns és a valós megoldások száma' },
  {
    type: 'text',
    body: `A megoldóképletben szereplő $\\sqrt{D}$ kifejezés értéke dönti el, hány valós gyöke van a másodfokú egyenletnek. Geometriailag az $ax^2 + bx + c = 0$ egyenlet megoldásai az $f(x) = ax^2 + bx + c$ **parabola $x$-tengellyel való metszéspontjainak** első koordinátái (zérushelyei).`,
  },
  {
    type: 'rule',
    title: 'A diszkrimináns három esete',
    body: `Az $ax^2 + bx + c = 0$ ($a \\ne 0$) egyenletnél $D = b^2 - 4ac$ előjele alapján:

- **$D > 0$**: **két különböző valós gyök** van: $x_{1,2} = \\dfrac{-b \\pm \\sqrt{D}}{2a}$. A parabola két pontban metszi az $x$-tengelyt.
- **$D = 0$**: **egy valós (kétszeres / egybeeső) gyök** van: $x_1 = x_2 = -\\dfrac{b}{2a}$. A parabola csúcsa érinti az $x$-tengelyt.
- **$D < 0$**: **nincs valós gyök** (a megoldáshalmaz üres: $M = \\emptyset$). A parabola nem metszi és nem is érinti az $x$-tengelyt.`,
  },
  {
    type: 'figure',
    figure: <DiscriminantParabolas />,
    caption: 'A diszkrimináns előjele és az $f(x) = ax^2 + bx + c$ parabola helyzete az $x$-tengelyhez képest ($a > 0$ esetén; $a < 0$-nál a parabola lefelé nyílik, de a metszéspontok száma ugyanaz).',
  },
  {
    type: 'tip',
    title: 'Középszintű kedvenc: „pontosan egy valós megoldás”',
    body: `Ha egy középszintű feladat azt kérdezi, hogy egy adott főegyütthatójú másodfokú egyenletnek (pl. $x^2 - 6x + c = 0$) mikor van **pontosan egy valós megoldása**, akkor egyszerűen a $D = 0$ egyenletet kell felírnod és megoldanod! (Figyelem: emelt szinten, ha $a$ is tartalmaz paramétert, akkor az $a = 0$ esetet is külön meg kell vizsgálni!)`,
  },

  // ── 5. Gyöktényezős alak: az a főegyüttható szerepe ──
  { type: 'section', title: 'Gyöktényezős alak: az a főegyüttható szerepe' },
  {
    type: 'definition',
    term: 'Gyöktényezős alak',
    body: `Ha az $ax^2 + bx + c = 0$ ($a \\ne 0$) másodfokú egyenletnek léteznek $x_1$ és $x_2$ valós gyökei ($D \\ge 0$), akkor az $ax^2 + bx + c$ másodfokú polinom felírható **gyöktényezős (szorzat) alakban**:

$$
ax^2 + bx + c = a(x - x_1)(x - x_2).
$$

Ha $D = 0$, akkor $x_1 = x_2$, így a gyöktényezős alak teljes négyzet:

$$
ax^2 + bx + c = a(x - x_1)^2.
$$`,
  },
  {
    type: 'figure',
    figure: <FactoredFormDiagram />,
    caption: 'A gyöktényezős alakból a legkönnyebb kifelejteni az $a$ főegyütthatót. Visszaszorzással 2 másodperc alatt ellenőrizheted: a főtagnak $ax^2$-nek kell lennie!',
  },
  {
    type: 'rule',
    title: 'Mire használjuk a gyöktényezős alakot az érettségin?',
    body: `1. **Algebrai törtek egyszerűsítésére:** ha a számláló vagy a nevező másodfokú (pl. $\\dfrac{2x^2 - 5x - 3}{x - 3}$), megkeressük a gyökeit ($x_1 = 3,\\ x_2 = -\\frac{1}{2}$), és gyöktényezős alakba írva egyszerűsítünk: $\\dfrac{2(x - 3)(x + \\frac{1}{2})}{x - 3} = 2x + 1$.
2. **Másodfokú egyenlet felírására adott gyökökből:** ha tudjuk, hogy a gyökök $x_1$ és $x_2$, akkor bármely $a \\ne 0$-ra az $a(x - x_1)(x - x_2) = 0$ egyenlet gyökei pontosan $x_1$ és $x_2$.
3. **Negatív gyök előjele:** ha $x_1 = -4$, akkor a tényező $(x - (-4)) = (x + 4)$ lesz!`,
  },

  // ── 6. Viète-formulák: gyökök összege és szorzata ──
  { type: 'section', title: 'Viète-formulák: gyökök összege és szorzata' },
  {
    type: 'rule',
    title: 'A Viète-formulák (gyökök és együtthatók összefüggései)',
    body: `Ha az $ax^2 + bx + c = 0$ ($a \\ne 0$) másodfokú egyenletnek léteznek $x_1, x_2$ valós gyökei ($D \\ge 0$), akkor a gyökök összege és szorzata közvetlenül kifejezhető az együtthatókkal:

$$
x_1 + x_2 = -\\frac{b}{a}, \\qquad x_1 \\cdot x_2 = \\frac{c}{a}.
$$

Speciálisan, ha $a = 1$ (vagyis $x^2 + px + q = 0$), akkor:

$$
x_1 + x_2 = -p, \\qquad x_1 \\cdot x_2 = q.
$$`,
  },
  {
    type: 'figure',
    figure: <VieteMap />,
    caption: 'A Viète-formulák segítségével a gyökök kiszámítása nélkül is meghatározhatod $x_1 + x_2$, $x_1 x_2$, $x_1^2 + x_2^2$ és $\\frac{1}{x_1} + \\frac{1}{x_2}$ értékét.',
  },
  {
    type: 'rule',
    title: 'Gyakori szimmetrikus kifejezések átírása Viète-formulákra',
    body: `Az alábbi azonosságokkal gyökkeresés nélkül, csupán $S = x_1 + x_2$ és $P = x_1 x_2$ segítségével számolhatsz:

- **Négyzetek összege:** $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P$
- **Reciprokok összege ($x_1, x_2 \\ne 0$):** $\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1 + x_2}{x_1 x_2} = \\dfrac{S}{P}$
- **Különbség négyzete:** $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = S^2 - 4P$
- **Köbök összege (emelt):** $x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1 x_2 (x_1 + x_2) = S^3 - 3PS$`,
  },
  {
    type: 'tip',
    title: 'Fejszámolás és villámgyors ellenőrzés Viète-vel',
    body: `Ha $a = 1$, sok egyenlet gyökei fejben is megtalálhatók: az $x^2 - 7x + 12 = 0$ egyenletnél olyan két számot keresünk, amelyek **szorzata $+12$**, **összege $+7$** (nem $-7$!) — ez azonnal a $3$ és a $4$. Megoldóképlet után is érdemes ránézni: a kapott két gyök összege tényleg $-b/a$, szorzata tényleg $c/a$? Ha igen, 100%, hogy jól számoltál!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $2x^2 - 10x + 7 = 0$ egyenlet gyökeinek összege és szorzata? (A diszkrimináns pozitív.)',
        options: [
          '$x_1 + x_2 = -5,\\quad x_1 x_2 = \\dfrac{7}{2}$',
          '$x_1 + x_2 = 5,\\quad x_1 x_2 = \\dfrac{7}{2}$',
          '$x_1 + x_2 = 10,\\quad x_1 x_2 = 7$',
          '$x_1 + x_2 = 5,\\quad x_1 x_2 = -\\dfrac{7}{2}$',
        ],
        correct: 1,
        feedback: '$x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{-10}{2} = 5$, és $x_1 x_2 = \\dfrac{c}{a} = \\dfrac{7}{2}$.',
      },
      {
        question: 'Mi a $3x^2 - 3x - 6$ kifejezés gyöktényezős alakja (a gyökök $x_1 = -1$ és $x_2 = 2$)?',
        options: [
          '$(x + 1)(x - 2)$',
          '$3(x - 1)(x + 2)$',
          '$3(x + 1)(x - 2)$',
          '$3(x - 1)(x - 2)$',
        ],
        correct: 2,
        feedback: 'A főegyüttható $a = 3$, a gyökök $-1$ és $2$, tehát $3(x - (-1))(x - 2) = 3(x + 1)(x - 2)$.',
      },
      {
        question: 'Ha $x_1 + x_2 = 6$ és $x_1 x_2 = 5$, akkor mennyi $x_1^2 + x_2^2$?',
        options: ['$31$', '$26$', '$46$', '$36$'],
        correct: 1,
        feedback: '$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 6^2 - 2 \\cdot 5 = 36 - 10 = 26$.',
      },
    ],
  },

  // ── 7. Szöveges feladatok másodfokú egyenlettel ──
  { type: 'section', title: 'Szöveges feladatok másodfokú egyenlettel' },
  {
    type: 'rule',
    title: 'A szöveges feladatok 4 kötelező lépése',
    body: `1. **Ismeretlen megválasztása és feltételei:** írd le egyértelműen, mit jelöl $x$ (pl. a rövidebb oldal hossza cm-ben, $x > 0$, vagy a résztvevők száma, $x \\in \\mathbb{N}^+$).
2. **Egyenlet felírása és rendezése:** fordítsd le a szöveg összefüggését egyenletre, majd rendezd $ax^2 + bx + c = 0$ alakra.
3. **Megoldás és szöveg szerinti szűrés:** a másodfokú egyenlet gyakran két gyököt ad, de a negatív hossz, negatív létszám, nem egész darabszám vagy a feladat korlátain kívüli érték **nem megoldása a szöveges feladatnak** — ezt **expliciten írd le** („nem felel meg a feladat feltételeinek, mert oldalhossz nem lehet negatív”).
4. **Ellenőrzés a szövegbe és válasz:** mindig az eredeti szöveg feltételeivel ellenőrizz, és arra válaszolj, amit a feladat kérdezett (pl. kerületre, nem csak $x$-re)!`,
  },
  {
    type: 'tip',
    title: 'Tipikus középszintű szöveges sémák',
    body: `A leggyakoribb érettségi modellek: **téglalap területe/kerülete** ($x(x + d) = T$), **derékszögű háromszög** Pitagorasz-tétellel ($x^2 + (x + d)^2 = c^2$), **közös költség megosztása** ($\\frac{K}{x} - \\frac{K}{x + k} = \\Delta$, ahol $k$ fővel többen mennek, és így olcsóbb), valamint **egymást követő egész számok** ($n(n + 1) = S$).`,
  },

  // ── 8. A megoldóképlet és a Viète-formulák bizonyítása (EMELT) ──
  { type: 'section', levels: EMELT, title: 'A megoldóképlet és a Viète-formulák bizonyítása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten mind az írásbeli, mind a **szóbeli érettségi** alaptétele a másodfokú egyenlet megoldóképletének levezetése és a Viète-formulák bizonyítása. A kulcsgondolat a **teljes négyzetté alakítás**, amellyel az ismeretlent egyetlen helyre (egy négyzet belsejébe) vonjuk össze.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A megoldóképlet levezetése (teljes négyzetté alakítással)',
    body: `Induljunk ki az $ax^2 + bx + c = 0$ egyenletből, ahol $a \\ne 0$:

1. **Osszunk $a$-val** (megengedett, mert $a \\ne 0$):
   $$
   x^2 + \\frac{b}{a}x + \\frac{c}{a} = 0.
   $$
2. **Alakítsuk teljes négyzetté** az első két tagot: mivel $\\left(x + \\dfrac{b}{2a}\\right)^2 = x^2 + \\dfrac{b}{a}x + \\dfrac{b^2}{4a^2}$, ezért:
   $$
   \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2} + \\frac{c}{a} = 0.
   $$
3. **Rendezzük át és hozzuk közös nevezőre** a jobb oldalt:
   $$
   \\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2 - 4ac}{4a^2}.
   $$
4. **Diszkusszió a diszkrimináns ($D = b^2 - 4ac$) előjele szerint** (a nevező $4a^2 > 0$):
   - Ha $D < 0$, a jobb oldal negatív, a bal oldal nemnegatív $\\implies$ **nincs valós megoldás**.
   - Ha $D \\ge 0$, mindkét oldalból négyzetgyököt vonhatunk (mivel $\\sqrt{4a^2} = 2|a|$, a $\\pm$ előjel miatt $2|a|$ helyett $2a$ írható):
     $$
     x + \\frac{b}{2a} = \\pm\\frac{\\sqrt{b^2 - 4ac}}{2a} \\implies x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}.
     $$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CompletingSquareProof />,
    caption: 'A levezetés öt lépése. A szóbeli vizsgán külön dicséretet ér, ha megemlíted, miért szabad $a$-val osztani ($a \\ne 0$) és miért váltható ki $\\sqrt{4a^2} = 2|a|$ a $\\pm$ miatt $2a$-ra!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A Viète-formulák bizonyítása (két módszerrel)',
    body: `**1. módszer (a megoldóképletből közvetlenül, $D \\ge 0$ esetén):**
- Összeg:
  $$
  x_1 + x_2 = \\frac{-b + \\sqrt{D}}{2a} + \\frac{-b - \\sqrt{D}}{2a} = \\frac{-2b}{2a} = -\\frac{b}{a}.
  $$
- Szorzat (két tag összegének és különbségének szorzata):
  $$
  x_1 \\cdot x_2 = \\frac{(-b)^2 - (\\sqrt{D})^2}{4a^2} = \\frac{b^2 - (b^2 - 4ac)}{4a^2} = \\frac{4ac}{4a^2} = \\frac{c}{a}.
  $$

**2. módszer (gyöktényezős alakból együtthatók összehasonlításával):**
$$
ax^2 + bx + c = a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + a x_1 x_2.
$$
A megfelelő hatványok együtthatóit összehasonlítva: $b = -a(x_1 + x_2) \\Rightarrow x_1 + x_2 = -\\dfrac{b}{a}$, illetve $c = a x_1 x_2 \\Rightarrow x_1 x_2 = \\dfrac{c}{a}$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp: ne felejtsd el a megfordítást!',
    body: `A szóbelin gyakran rákérdeznek a **Viète-formulák megfordítására** is: ha két valós számra $u + v = -\\dfrac{b}{a}$ és $u \\cdot v = \\dfrac{c}{a}$, akkor $u$ és $v$ pontosan az $ax^2 + bx + c = 0$ egyenlet gyökei (hiszen $a(x - u)(x - v) = ax^2 - a(u + v)x + auv = ax^2 + bx + c$). Ezért tudunk adott összegből és szorzatból egyenletet felírni!`,
  },

  // ── 9. Másodfokúra visszavezethető egyenletek: új ismeretlen bevezetése (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Másodfokúra visszavezethető egyenletek: új ismeretlen bevezetése' },
  {
    type: 'text',
    levels: EMELT,
    body: `Sok magasabb fokú vagy törtes egyenletben ugyanaz az $x$-től függő kifejezés (blokk) jelenik meg egyszer első, egyszer pedig második hatványon. Ha ezt a blokkot **új ismeretlennel** ($u$ vagy $y$) jelöljük, az egyenlet egyszerű másodfokúvá szelídül.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A 3 leggyakoribb másodfokúra visszavezethető típus',
    body: `1. **Bikvadratikus egyenlet:** $ax^4 + bx^2 + c = 0$.
   - Helyettesítés: $u = x^2$, kikötés: **$u \\ge 0$**.
   - Az $au^2 + bu + c = 0$ egyenlet csak a nemnegatív $u$ gyökeiből ad valós $x$-et ($x = \\pm\\sqrt{u}$).
2. **Ismétlődő kifejezés (blokk) helyettesítése:** pl. $(x^2 - 2x)^2 - 5(x^2 - 2x) + 6 = 0$ vagy $\\left(\\dfrac{x}{x + 1}\\right)^2 - 3\\dfrac{x}{x + 1} + 2 = 0$.
   - Helyettesítés: $u = x^2 - 2x$ (ill. $u = \\dfrac{x}{x + 1}$, ahol előbb kikötjük: $x \\ne -1$).
3. **Reciprok (szimmetrikus) kifejezések:** pl. $x^2 + \\dfrac{1}{x^2} - 3\\left(x + \\dfrac{1}{x}\\right) + 2 = 0$ ($x \\ne 0$).
   - Helyettesítés: $u = x + \\dfrac{1}{x}$, ekkor $x^2 + \\dfrac{1}{x^2} = u^2 - 2$! (És ha $u = x - \\dfrac{1}{x}$, akkor $x^2 + \\dfrac{1}{x^2} = u^2 + 2$.)`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SubstitutionFlow />,
    caption: 'Bikvadratikus egyenlet megoldása új ismeretlennel: a negatív $u$ gyököt el kell vetni, minden pozitív $u$ gyök viszont **két** ($\\pm$) valós $x$-et ad!',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Hány valós gyöke van az $x^4 - 3x^2 - 4 = 0$ bikvadratikus egyenletnek?',
        options: ['$4$', '$2$', '$1$', '$0$'],
        correct: 1,
        feedback: 'Legyen $u = x^2 \\ge 0$: $u^2 - 3u - 4 = 0 \\Rightarrow (u - 4)(u + 1) = 0$, így $u_1 = 4$ és $u_2 = -1$. A negatív $u_2 = -1$ nem ad valós gyököt, az $u_1 = 4$ viszont kettőt: $x = 2$ és $x = -2$.',
      },
      {
        question: 'Ha $u = x + \\dfrac{1}{x}$ ($x \\ne 0$), hogyan fejezhető ki $x^2 + \\dfrac{1}{x^2}$ az $u$ segítségével?',
        options: ['$u^2$', '$u^2 + 2$', '$u^2 - 2$', '$u^2 - 1$'],
        correct: 2,
        feedback: '$u^2 = \\left(x + \\dfrac{1}{x}\\right)^2 = x^2 + 2 \\cdot x \\cdot \\dfrac{1}{x} + \\dfrac{1}{x^2} = x^2 + \\dfrac{1}{x^2} + 2$, tehát $x^2 + \\dfrac{1}{x^2} = u^2 - 2$.',
      },
      {
        question: 'A megoldóképlet levezetésénél miért írhatunk $\\sqrt{4a^2} = 2|a|$ helyett egyszerűen $2a$-t?',
        options: [
          'Mert a másodfokú egyenletben $a$ mindig pozitív.',
          'Mert a $\\pm$ előjel mindkét előjelet (+ és −) előállítja, akár pozitív, akár negatív $a$.',
          'Mert $4a^2$ négyzetgyöke definíció szerint $2a$.',
          'Mert $a$-val már az elején osztottunk.',
        ],
        correct: 1,
        feedback: 'Mivel $\\pm\\dfrac{\\sqrt{D}}{2|a|}$ ugyanazt a két számot adja meg, mint $\\pm\\dfrac{\\sqrt{D}}{2a}$ (ha $a < 0$, csak a két ág felcserélődik), a $\\pm$ miatt elhagyható az abszolútérték.',
      },
    ],
  },

  // ── 10. Paraméteres másodfokú egyenletek: főegyüttható és diszkrimináns (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Paraméteres másodfokú egyenletek: főegyüttható és diszkrimináns' },
  {
    type: 'text',
    levels: EMELT,
    body: `Paraméteres egyenletben az $x$ ismeretlen mellett egy (általában $p, m$ vagy $k$ betűvel jelölt) **valós paraméter** is szerepel az együtthatókban. Az emelt érettségin a legfontosabb szabály, hogy a kérdés megfogalmazásától függően vizsgáld meg, **lehet-e a főegyüttható $0$**!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A paraméteres vizsgálat kötelező első lépése: a(p) = 0',
    body: `Az $a(p)x^2 + b(p)x + c(p) = 0$ egyenletnél:

1. **Ha a feladat csak annyit mond, hogy „az egyenletnek”** (nem írja oda, hogy „másodfokú egyenletnek”) van pontosan egy megoldása, akkor **KÖTELEZŐ** külön megvizsgálni az $a(p) = 0$ esetet!
   - Helyettesítsd be az $a(p) = 0$-ból kapott $p$ értéket az eredeti egyenletbe!
   - A kapott elsőfokú $b(p)x + c(p) = 0$ egyenletnek pontosan egy megoldása van, ha $b(p) \\ne 0$ (ha $b(p) = 0$ és $c(p) = 0$, akkor minden valós szám megoldás; ha $b(p) = 0$ és $c(p) \\ne 0$, akkor nincs megoldás).
2. **Ha $a(p) \\ne 0$**, az egyenlet valóban másodfokú, és a gyökök számát a **$D(p) = b(p)^2 - 4a(p)c(p)$** diszkrimináns előjele dönti el:
   - $D(p) > 0 \\iff$ 2 különböző valós gyök,
   - $D(p) = 0 \\iff$ 1 (kétszeres) valós gyök,
   - $D(p) < 0 \\iff$ nincs valós gyök.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ParametricAnalysisDiagram />,
    caption: 'A paraméteres vizsgálat teljes döntési fája: mindig a főegyüttható ($a(p) = 0$) ellenőrzésével kezdj, utána jön a diszkrimináns és a Viète-előjelek!',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szövegértési csapda: „másodfokú egyenlet” vs. „egyenlet”',
    body: `Ha a feladat szövege **„az egyenletnek pontosan egy valós megoldása van”**, akkor az $a(p) = 0$ lineáris eset is jó megoldást adhat! Ha viszont azt írja, hogy **„két valós gyöke van”** vagy **„a másodfokú egyenletnek”**, akkor az $a(p) \\ne 0$ feltételt ki kell kötni, és a végén ellenőrizni kell, hogy a kapott $p$-intervallumból nem kell-e kizárni az $a(p) = 0$ pontot.`,
  },

  // ── 11. Gyökök előjelének vizsgálata paraméteres egyenletekben (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Gyökök előjelének vizsgálata paraméteres egyenletekben' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Gyökelőjelek feltételrendszere (a ≠ 0 esetén)',
    body: `A Viète-formulák és a diszkrimináns együttes alkalmazásával a gyökök kiszámítása nélkül megállapítható az előjelük:

- **Két különböző pozitív gyök ($x_1 > 0,\\ x_2 > 0,\\ x_1 \\ne x_2$):**
  $$
  D > 0, \\qquad x_1 x_2 = \\frac{c}{a} > 0, \\qquad x_1 + x_2 = -\\frac{b}{a} > 0.
  $$
- **Két különböző negatív gyök ($x_1 < 0,\\ x_2 < 0,\\ x_1 \\ne x_2$):**
  $$
  D > 0, \\qquad x_1 x_2 = \\frac{c}{a} > 0, \\qquad x_1 + x_2 = -\\frac{b}{a} < 0.
  $$
- **Két ellentétes előjelű gyök ($x_1 < 0 < x_2$):**
  $$
  x_1 x_2 = \\frac{c}{a} < 0.
  $$
  *(Itt a $D > 0$ feltétel automatikusan teljesül! Hiszen $\\frac{c}{a} < 0 \\implies ac < 0 \\implies -4ac > 0 \\implies D = b^2 - 4ac > 0$.)*
- **Ha egyenlő gyökök is megengedettek** („két pozitív gyök”, nem feltétlenül különböző): $D \\ge 0$ kell $D > 0$ helyett.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne felejtsd el a D ≥ 0 feltételt azonos előjelű gyököknél!',
    body: `Sokan csak az $x_1 x_2 > 0$ és $x_1 + x_2 > 0$ egyenlőtlenségeket írják fel két pozitív gyökhöz — ez **súlyos hiba**! Például az $x^2 - 2x + 5 = 0$ egyenletnél $-b/a = 2 > 0$ és $c/a = 5 > 0$, még sincs egyetlen valós gyöke sem, mert $D = 4 - 20 = -16 < 0$. A $D > 0$ (vagy $D \\ge 0$) feltétel **csak** az ellentétes előjelű ($x_1 x_2 < 0$) esetben következik automatikusan!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mely valós $p$ értékekre van a $(p - 2)x^2 + 4x + 1 = 0$ egyenletnek pontosan egy valós megoldása?',
        options: ['Csak $p = 6$', 'Csak $p = 2$', '$p = 2$ vagy $p = 6$', '$p = -2$ vagy $p = 6$'],
        correct: 2,
        feedback: '1. Ha $p - 2 = 0 \\Rightarrow p = 2$: az egyenlet $4x + 1 = 0$, amelynek pontosan 1 megoldása van ($x = -\\frac{1}{4}$). 2. Ha $p \\ne 2$: $D = 16 - 4(p - 2) = 24 - 4p = 0 \\Rightarrow p = 6$. Így mindkét érték ($p = 2$ és $p = 6$) megoldás!',
      },
      {
        question: 'Mely $k$ valós számokra van az $x^2 - 4x + k = 0$ egyenletnek két különböző, pozitív valós gyöke?',
        options: ['$k < 4$', '$0 < k < 4$', '$0 < k \\le 4$', '$k > 0$'],
        correct: 1,
        feedback: 'Három feltétel: $D = 16 - 4k > 0 \\Rightarrow k < 4$; $x_1 x_2 = k > 0$; $x_1 + x_2 = 4 > 0$ (mindig igaz). Közös megoldás: $0 < k < 4$.',
      },
      {
        question: 'Melyik feltétel elegendő önmagában ahhoz, hogy az $x^2 + bx + c = 0$ egyenletnek két ellentétes előjelű valós gyöke legyen?',
        options: ['$b < 0$', '$c < 0$', '$b^2 - 4c > 0$', '$c > 0$ és $b < 0$'],
        correct: 1,
        feedback: 'Mivel $a = 1 > 0$, a gyökök szorzata $x_1 x_2 = c$. Ha $c < 0$, akkor $D = b^2 - 4c > 0$ automatikusan teljesül, és a két gyök ellentétes előjelű.',
      },
      {
        question: 'Ha $x^2 - 2mx + m^2 - 9 = 0$, mennyi a diszkrimináns értéke $m$-től függően?',
        options: ['$D = 36$ (mindig pozitív)', '$D = -36$', '$D = 4m^2 - 36$', '$D = 9$'],
        correct: 0,
        feedback: '$D = (-2m)^2 - 4 \\cdot 1 \\cdot (m^2 - 9) = 4m^2 - 4m^2 + 36 = 36 > 0$, tehát minden valós $m$-re két különböző valós gyöke van!',
      },
    ],
  },

  // ── Összefoglaló (KOZEP + EMELT) és átvezetés ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      'A másodfokú egyenlet általános alakja $ax^2 + bx + c = 0$ ($a \\ne 0$). Mindig $0$-ra rendezve, előjellel együtt olvasd le $a, b, c$ értékét!',
      'Hiányos egyenletek: $b = 0 \\implies$ gyökvonás ($\\pm$); $c = 0 \\implies$ $x$ kiemelése (soha ne ossz $x$-szel, a $0$ mindig gyök!).',
      'Megoldóképlet: $x_{1,2} = \\dfrac{-b \\pm \\sqrt{D}}{2a}$, ahol $D = b^2 - 4ac$. Ha $D > 0$: 2 gyök; $D = 0$: 1 (kétszeres) gyök; $D < 0$: nincs valós gyök.',
      'Gyöktényezős alak ($D \\ge 0$): $ax^2 + bx + c = a(x - x_1)(x - x_2)$ — az $a$ főegyütthatót tilos kihagyni!',
      'Viète-formulák ($D \\ge 0$): $x_1 + x_2 = -\\dfrac{b}{a}$ és $x_1 x_2 = \\dfrac{c}{a}$. Szöveges feladatban mindig ellenőrizd, hogy a kapott gyökök megfelelnek-e a szöveg feltételeinek!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      'A megoldóképlet teljes négyzetté alakítással vezethető le ($a$-val való osztás után), a Viète-formulák pedig közvetlenül a megoldóképletből vagy a gyöktényezős alakból igazolhatók (szóbeli tétel!).',
      'Szimmetrikus kifejezések Viète-vel: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$ és $\\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1 + x_2}{x_1 x_2}$.',
      'Másodfokúra visszavezethető egyenleteknél vezess be új ismeretlent (bikvadratikusnál $u = x^2 \\ge 0$, reciprok típusnál $u = x + \\frac{1}{x}$ és $x^2 + \\frac{1}{x^2} = u^2 - 2$), majd szűrd az értelmezési tartomány és az $u$-ra vonatkozó korlátok szerint!',
      'Paraméteres egyenletnél **először** vizsgáld meg az $a(p) = 0$ lineáris esetet, és csak utána alkalmazd a $D(p)$ diszkriminánst!',
      'Gyökelőjelek ($a \\ne 0$): két különböző pozitív gyök $\\iff D > 0,\\ x_1 x_2 > 0,\\ x_1 + x_2 > 0$; két ellentétes előjelű gyök $\\iff x_1 x_2 < 0$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Nézd meg a lépésről lépésre kidolgozott példákat, az 5 leggyakoribb érettségi hibát és a pontozott érettségi feladatokat a **Kidolgozott feladatok** fülön!',
  },
];
