import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ClosedIntervalAbsExtremumFigure,
  ConvexityInflectionFigure,
  DerivativeMonotonicityFigure,
  FenceOptimizationFigure,
  OpenBoxOptimizationFigure,
  ProfitOptimizationFigure,
  SignChangeExtremumFigure,
  SignTableFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.3 Függvényvizsgálat és szélsőérték-feladatok (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const fuggvenyvizsgalatTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A függvényvizsgálat és a differenciálszámítással megoldható szélsőérték-feladatok a **kizárólag emelt szintű** analízis legfontosabb és legjobban pontozható részei. A II. részben szinte minden évben szerepel egy 12–16 pontos összetett feladat: vagy egy adott függvény **teljes vizsgálata** (monotonitás, szélsőértékek, konvexitás, inflexiós pont, érintő), vagy egy **gyakorlati optimalizálási feladat** (doboz térfogata, kerítés területe, henger felszíne, költség- vagy profitoptimum). A teljes pontszám kulcsa, hogy **soha nem elég** az $f'(x) = 0$ egyenletet megoldani — a szélsőérték jellegét (maximum vagy minimum) és az értelmezési tartomány határait mindig igazolni kell!`,
    typicalTasks: [
      `Határozd meg az $f(x) = x^3 - 6x^2 + 9x + 2$ függvény monotonitási intervallumait, lokális szélsőértékeit, konvexitási intervallumait és inflexiós pontját!`,
      `Határozd meg az $f(x) = x^3 - 3x^2 - 9x + 5$ függvény abszolút maximumát és abszolút minimumát a $[-2; 4]$ zárt intervallumon!`,
      `Egy $30\\text{ cm} \\times 20\\text{ cm}$-es téglalap alakú kartonlap négy sarkából egybevágó négyzeteket vágunk ki, majd a lapokat felhajtva nyitott dobozt készítünk. Mekkora négyzeteket vágjunk ki, hogy a doboz térfogata maximális legyen?`,
      `Egy üzem napi gyártási költsége $C(x) = 0{,}5x^2 + 20x + 800$ ezer Ft, az eladási ár $p(x) = 140 - x$ ezer Ft/db. Hány darab gyártása esetén maximális a napi profit?`,
    ],
  },
  {
    type: 'text',
    body: `A derivált geometriai jelentése az érintő meredeksége. Ebből az egyetlen gondolatból meglepően sok minden következik: ha egy szakaszon az érintők felfelé mutatnak, a függvény növekszik; ahol az érintő vízszintes és a meredekség előjelet vált, ott hegycsúcs (maximum) vagy völgy (minimum) van. A második derivált pedig azt méri, hogyan változik maga a meredekség — vagyis merre görbül a grafikon.`,
  },

  // ── 1. Monotonitás és az első derivált előjele ────────────────
  { type: 'section', title: 'Monotonitás és az első derivált előjele' },
  {
    type: 'definition',
    term: 'Stacionárius (kritikus) pont',
    body: `Az $f$ differenciálható függvény értelmezési tartományának egy belső $x_0$ pontját **stacionárius pontnak** nevezzük, ha az első derivált ott nulla:

$$
f'(x_0) = 0.
$$

Geometriailag ebben a pontban a függvény grafikonjához húzott érintő **vízszintes** (meredeksége $0$).`,
  },
  {
    type: 'rule',
    title: 'A monotonitás és az f′(x) előjelének kapcsolata',
    body: `Legyen $f$ egy $(a; b)$ nyílt intervallumon differenciálható függvény:

- Ha minden $x \\in (a; b)$ esetén $f'(x) > 0$, akkor $f$ **szigorúan növekvő** az $(a; b)$ intervallumon.
- Ha minden $x \\in (a; b)$ esetén $f'(x) < 0$, akkor $f$ **szigorúan csökkenő** az $(a; b)$ intervallumon.
- Ha minden $x \\in (a; b)$ esetén $f'(x) = 0$, akkor $f$ **állandó** (konstans) az $(a; b)$ intervallumon.

Ha $f$ az $[a; b]$ zárt intervallumon folytonos és $(a; b)$-n $f'(x) > 0$, akkor a szigorú növekedés a teljes $[a; b]$ zárt intervallumra is fennáll.`,
  },
  {
    type: 'figure',
    figure: <DerivativeMonotonicityFigure maxWidth={540} />,
    caption: `Az f(x) = x³ − 3x + 1 görbe és az f′(x) = 3x² − 3 deriváltfüggvény egymás alatt: f′ előjele pontosan kijelöli a növekvő és csökkenő szakaszokat, zérushelyei pedig a vízszintes érintők helyeit.`,
  },
  {
    type: 'rule',
    title: 'Monotonitási intervallumok meghatározásának menete',
    body: `1. Határozd meg az értelmezési tartományt ($D_f$).
2. Számítsd ki az első deriváltat: $f'(x)$.
3. Oldd meg az $f'(x) = 0$ egyenletet (és keresd meg azokat a pontokat is, ahol $f'$ nem létezik).
4. Ezek a pontok részintervallumokra bontják $D_f$-et. Minden részintervallumon válassz egy próbaszámot (vagy használd az $f'$ grafikonját / szorzatalakját), és állapítsd meg $f'(x)$ előjelét!`,
  },
  {
    type: 'tip',
    title: 'A monotonitási intervallumok határpontjai',
    body: `Polinomfüggvényeknél (és minden folytonos pontban) a monotonitási intervallumokat szokás zárt végponttal is megadni (pl. $(-\\infty; -1]$ és $[-1; 1]$), de a szigorú monotonitás szempontjából az a legfontosabb, hogy **ne írj uniójelet** ($\\cup$) két különálló azonos monotonitású szakasz közé! Például az $f(x) = x^3 - 3x + 1$ függvény külön-külön szigorúan növekvő a $(-\\infty; -1]$ és az $[1; +\\infty)$ intervallumon, de a $(-\\infty; -1] \\cup [1; +\\infty)$ halmazon **nem** növekvő (hiszen $f(-1) = 3 > -1 = f(1)$)!`,
  },

  // ── 2. Lokális szélsőérték szükséges és elégséges feltétele ───
  { type: 'section', title: 'Lokális szélsőérték szükséges és elégséges feltétele' },
  {
    type: 'definition',
    term: 'Lokális maximum és lokális minimum',
    body: `Az $f$ függvénynek az $x_0 \\in D_f$ helyen **lokális maximuma** van, ha létezik $x_0$-nak olyan környezete, amelynek minden $x$ pontjára $f(x) \\le f(x_0)$.

Hasonlóan, az $x_0$ helyen **lokális minimuma** van, ha létezik olyan környezete, ahol minden $x$-re $f(x) \\ge f(x_0)$.

Fontos megkülönböztetés:
- A **szélsőérték helye** az $x_0$ szám (az $x$-tengelyen).
- A **szélsőérték (értéke)** az $y_0 = f(x_0)$ függvényérték.`,
  },
  {
    type: 'rule',
    title: 'Szükséges feltétel (Fermat-tétel) – miért nem elég?',
    body: `Ha $f$ az értelmezési tartományának egy belső $x_0$ pontjában differenciálható, és itt lokális szélsőértéke van, akkor **szükségszerűen**:

$$
f'(x_0) = 0.
$$

**Vigyázat!** Ez csak **szükséges**, de **nem elégséges** feltétel! Attól, hogy $f'(x_0) = 0$, még nem biztos, hogy $x_0$-ban szélsőérték van. A klasszikus ellenpélda:

$$
f(x) = x^3 \\implies f'(x) = 3x^2 \\implies f'(0) = 0,
$$

még sincs szélsőértéke $x = 0$-ban, mert $f'(x) = 3x^2 \\ge 0$ mindenütt, így $f$ a teljes $\\mathbb{R}$-en szigorúan növekvő ($x = 0$ csak **nyeregpont** / vízszintes érintőjű inflexiós pont).`,
  },
  {
    type: 'rule',
    title: 'Elégséges feltétel az első derivált előjelváltásával',
    body: `Legyen $f$ folytonos $x_0$-ban, differenciálható $x_0$ egy környezetében (esetleg magát $x_0$-t kivéve), és tegyük fel, hogy $f'(x_0) = 0$:

- Ha $f'(x)$ az $x_0$ helyen **pozitívból negatívba** ($+ \\to -$) vált előjelet, akkor $f$-nek $x_0$-ban **lokális maximuma** van.
- Ha $f'(x)$ az $x_0$ helyen **negatívból pozitívba** ($- \\to +$) vált előjelet, akkor $f$-nek $x_0$-ban **lokális minimuma** van.
- Ha $f'(x)$ **nem vált előjelet** ($+ \\to +$ vagy $- \\to -$), akkor $f$-nek $x_0$-ban **nincs szélsőértéke**.`,
  },
  {
    type: 'figure',
    figure: <SignChangeExtremumFigure maxWidth={540} />,
    caption: `A három lehetséges eset egy f′(x₀) = 0 stacionárius pontban: előjelváltásnál lokális maximum vagy minimum keletkezik, előjelváltás hiányában (mint f(x) = x³ esetén) nyeregpont van.`,
  },
  {
    type: 'tip',
    title: 'Gyors előjelváltás-szabály szorzatalakból',
    body: `Ha $f'(x)$-et gyöktényezős alakra tudod hozni, például $f'(x) = c \\cdot (x - x_1)^k \\cdot (x - x_2)^m$:
- **Páratlan** multiplicitású gyöknél ($k = 1, 3, \\dots$) $f'$ **előjelet vált** $\\implies$ van lokális szélsőérték.
- **Páros** multiplicitású gyöknél ($k = 2, 4, \\dots$) $f'$ **nem vált előjelet** $\\implies$ nincs lokális szélsőérték! (Például $f'(x) = 3x^2$-nél az $x = 0$ kétszeres gyök, ezért nincs szélsőérték.)`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $f$ függvény első deriváltja $f'(x) = (x - 2)(x + 4)$. Melyik intervallumon szigorúan csökkenő az $f$ függvény?`,
        options: [`$(-\\infty; -4)$`, `$(-4; 2)$`, `$(2; +\\infty)$`, `$(-2; 4)$`],
        correct: 1,
        feedback: `Az $f'(x) = (x - 2)(x + 4)$ felfelé nyíló parabola, ezért a két gyöke ($-4$ és $2$) között negatív. Ahol $f'(x) < 0$, ott $f$ szigorúan csökkenő: $(-4; 2)$.`,
      },
      {
        question: `Legyen $f'(x) = (x - 1)^2 (x - 5)$. Hány lokális szélsőértéke van az $f$ függvénynek?`,
        options: [`0`, `1`, `2`, `3`],
        correct: 1,
        feedback: `Az $x = 1$ kétszeres gyök, ott $(x - 1)^2 \\ge 0$ miatt nincs előjelváltás. Csak $x = 5$-nél vált előjelet ($- \\to +$), így pontosan $1$ lokális szélsőértéke (minimuma) van.`,
      },
      {
        question: `Ha $f'(3) = 0$, és $x < 3$ esetén $f'(x) > 0$, míg $x > 3$ esetén $f'(x) < 0$, akkor az $x = 3$ helyen az $f$ függvénynek mi van?`,
        options: [`Lokális minimuma`, `Lokális maximuma`, `Inflexiós pontja`, `Nincs szélsőértéke`],
        correct: 1,
        feedback: `Az első derivált $+ \\to -$ előjelet vált, vagyis a függvény $3$-ig növekszik, utána csökken: ez lokális maximum.`,
      },
    ],
  },

  // ── 3. A második derivált teszt szélsőértékre ─────────────────
  { type: 'section', title: 'A második derivált teszt szélsőértékre' },
  {
    type: 'text',
    body: `Ha egy függvény kétszer differenciálható (ami polinomoknál, törtfüggvényeknél, exponenciális és logaritmusos függvényeknél szinte mindig teljesül), a stacionárius pont jellegét sokszor gyorsabban eldönthetjük a **második derivált** $f''(x) = (f'(x))'$ behelyettesítésével, előjeltáblázat nélkül is.`,
  },
  {
    type: 'rule',
    title: 'Második derivált teszt lokális szélsőértékre',
    body: `Tegyük fel, hogy $f'(x_0) = 0$ és létezik $f''(x_0)$:

- Ha $f''(x_0) < 0$, akkor $f$-nek az $x_0$ helyen **lokális maximuma** van.
- Ha $f''(x_0) > 0$, akkor $f$-nek az $x_0$ helyen **lokális minimuma** van.
- Ha $f''(x_0) = 0$, akkor a második derivált teszt **nem dönt** — ilyenkor vissza kell térni az $f'(x)$ előjelváltásának vizsgálatához!`,
  },
  {
    type: 'tip',
    title: 'Hogyan ne keverd össze az f″ előjelét?',
    body: `Nagyon gyakori hiba azt hinni, hogy „pozitív $f''$ = maximum”. Gondolj a legegyszerűbb parabolára!
- $f(x) = x^2$: „mosolyog”, alul van a **minimuma**, és $f''(x) = 2 > 0$.
- $f(x) = -x^2$: „szomorú”, felül van a **maximuma**, és $f''(x) = -2 < 0$.
Ha $f''(x_0) > 0$, akkor $f'$ növekszik $x_0$ körül, tehát $0$-n áthaladva negatívból pozitívba ($- \\to +$) vált — vagyis **minimum**!`,
  },
  {
    type: 'text',
    body: `Miért nem dönt az $f''(x_0) = 0$ eset? Nézz meg három egyszerű példát $x_0 = 0$-ban, ahol mindegyiknél $f'(0) = 0$ és $f''(0) = 0$:
- $f(x) = x^4$: lokális **minimum** ($f'(x) = 4x^3$ vált $- \\to +$),
- $g(x) = -x^4$: lokális **maximum** ($g'(x) = -4x^3$ vált $+ \\to -$),
- $h(x) = x^3$: **nincs szélsőérték** ($h'(x) = 3x^2$ nem vált előjelet).`,
  },

  // ── 4. Konvexitás, konkávitás és inflexiós pont ───────────────
  { type: 'section', title: 'Konvexitás, konkávitás és inflexiós pont' },
  {
    type: 'definition',
    term: 'Konvex, konkáv függvény és inflexiós pont',
    body: `Egy $(a; b)$ intervallumon differenciálható $f$ függvény:
- **szigorúan konvex** (alulról konvex), ha a grafikon minden pontban a hozzá húzott érintő **felett** halad (a meredekség $f'$ szigorúan növekvő),
- **szigorúan konkáv** (felülről konvex), ha a grafikon minden pontban az érintő **alatt** halad (a meredekség $f'$ szigorúan csökkenő).

A grafikon egy $(x_0; f(x_0))$ pontját **inflexiós pontnak** nevezzük, ha $x_0$-ban a függvény görbületi jellege megváltozik: az egyik oldalán konvex, a másik oldalán konkáv (ekkor az érintő a pontban átmetszi a görbét).`,
  },
  {
    type: 'rule',
    title: 'Konvexitás és inflexiós pont vizsgálata f″(x) segítségével',
    body: `Legyen $f$ kétszer differenciálható az $(a; b)$ intervallumon:

- Ha $f''(x) > 0$ az $(a; b)$ intervallumon, akkor $f$ **szigorúan konvex** ($\\cup$ alakú) az $(a; b)$ intervallumon.
- Ha $f''(x) < 0$ az $(a; b)$ intervallumon, akkor $f$ **szigorúan konkáv** ($\\cap$ alakú) az $(a; b)$ intervallumon.
- **Inflexiós pont szükséges és elégséges feltétele:** ha $f''(x_0) = 0$ **és** $f''(x)$ az $x_0$ helyen **előjelet vált** ($+ \\to -$ vagy $- \\to +$), akkor a $\\bigl(x_0; f(x_0)\\bigr)$ pont **inflexiós pont**.

Csakúgy, mint az első deriváltnál: önmagában az $f''(x_0) = 0$ még **nem elég**! Például $f(x) = x^4$ esetén $f''(x) = 12x^2$, így $f''(0) = 0$, de $f''(x) \\ge 0$ mindenütt, nincs előjelváltás, ezért $(0; 0)$ **nem** inflexiós pont.`,
  },
  {
    type: 'figure',
    figure: <ConvexityInflectionFigure maxWidth={540} />,
    caption: `A görbület és a második derivált kapcsolata: bal oldalon f″(x) < 0 (konkáv), jobb oldalon f″(x) > 0 (konvex), az x = 0 inflexiós pontban pedig az érintő átmetszi a görbét.`,
  },
  {
    type: 'tip',
    title: 'Harmadfokú polinomok szimmetriája',
    body: `Minden $f(x) = ax^3 + bx^2 + cx + d$ ($a \\neq 0$) harmadfokú polinomnak **pontosan egy** inflexiós pontja van: $f''(x) = 6ax + 2b = 0 \\implies x_{\\text{infl}} = -\\frac{b}{3a}$. Sőt, a harmadfokú görbe **középpontosan szimmetrikus** az inflexiós pontjára! Ellenőrzésnek remek: ha van lokális maximuma és minimuma, az inflexiós pont $x$-koordinátája pontosan a két szélsőértékhely számtani közepe.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Tudjuk, hogy $f'(2) = 0$ és $f''(2) = -5$. Mi állítható biztosan az $f$ függvényről $x = 2$-ben?`,
        options: [
          `Lokális minimuma van`,
          `Lokális maximuma van`,
          `Inflexiós pontja van`,
          `A teszt nem dönt`,
        ],
        correct: 1,
        feedback: `Mivel $f'(2) = 0$ és $f''(2) < 0$, a görbe konkáv az $x = 2$ környezetében, tehát itt lokális maximuma van.`,
      },
      {
        question: `Hol van az $f(x) = x^3 - 6x^2 + 4x - 1$ függvény inflexiós pontjának $x$-koordinátája?`,
        options: [`$x = -2$`, `$x = 1$`, `$x = 2$`, `$x = 3$`],
        correct: 2,
        feedback: `$f'(x) = 3x^2 - 12x + 4$, $f''(x) = 6x - 12$. Az $f''(x) = 0 \\iff x = 2$, és $f''$ itt $- \\to +$ előjelet vált, így $x = 2$ az inflexiós pont helye.`,
      },
      {
        question: `Melyik állítás igaz az $f(x) = x^4$ függvényre az $x = 0$ helyen?`,
        options: [
          `Inflexiós pontja van, mert $f''(0) = 0$`,
          `Lokális maximuma van`,
          `Lokális minimuma van, és nincs inflexiós pontja`,
          `Sem szélsőértéke, sem inflexiós pontja nincs`,
        ],
        correct: 2,
        feedback: `$f'(x) = 4x^3$ a $0$-ban $- \\to +$ előjelet vált (lokális minimum), míg $f''(x) = 12x^2 \\ge 0$ nem vált előjelet, ezért nincs inflexiós pont.`,
      },
    ],
  },

  // ── 5. Abszolút szélsőérték zárt intervallumon ────────────────
  { type: 'section', title: 'Abszolút szélsőérték zárt intervallumon' },
  {
    type: 'definition',
    term: 'Abszolút (globális) maximum és minimum',
    body: `Az $f$ függvénynek egy $H \\subseteq D_f$ halmazon az $x_0 \\in H$ helyen **abszolút maximuma** van, ha a $H$ halmaz **minden** $x$ elemére $f(x) \\le f(x_0)$. Hasonlóan **abszolút minimuma** van $x_0$-ban, ha minden $x \\in H$ esetén $f(x) \\ge f(x_0)$.

A **Weierstrass-tétel** garantálja, hogy minden $[a; b]$ zárt, korlátos intervallumon folytonos függvény felveszi az abszolút maximumát és az abszolút minimumát is.`,
  },
  {
    type: 'rule',
    title: 'Abszolút szélsőérték keresése zárt [a; b] intervallumon',
    body: `Egy $[a; b]$ zárt intervallumon folytonos és $(a; b)$-n differenciálható függvény abszolút szélsőértékeit **3 biztos lépéssel** találjuk meg:

1. Keresd meg az $f'(x) = 0$ egyenlet azon $x_1, x_2, \\dots$ megoldásait, amelyek **beleesnek** az $(a; b)$ nyílt intervallumba! (Az intervallumon kívüli gyököket dobd ki!)
2. Számítsd ki az $f$ függvény értékét **minden belső kritikus pontban ÉS a két végpontban is**:
$$
f(a), \\quad f(x_1), \\quad f(x_2), \\quad \\dots, \\quad f(b).
$$
3. Ezek közül a **legnagyobb szám** az abszolút maximum, a **legkisebb szám** az abszolút minimum!`,
  },
  {
    type: 'figure',
    figure: <ClosedIntervalAbsExtremumFigure maxWidth={540} />,
    caption: `Zárt [a; b] intervallumon az abszolút szélsőérték lehet belső lokális szélsőérték is (itt x₂), de lehet a végpont is (itt b), amely magasabbra jut a belső lokális maximumnál!`,
  },
  {
    type: 'tip',
    title: 'Miért nem kell itt második derivált teszt?',
    body: `Zárt $[a; b]$ intervallumon az abszolút szélsőérték meghatározásához a belső kritikus pontok és a végpontok függvényértékeinek közvetlen összehasonlítása **teljesen elegendő** (persze ellenőrzésnek jó látni a monotonitást). Arra viszont mindig figyelj, hogy csak az $[a; b]$-be eső kritikus pontokat vedd figyelembe!`,
  },

  // ── 6. A teljes függvényvizsgálat 7 lépése ────────────────────
  { type: 'section', title: 'A teljes függvényvizsgálat 7 lépése' },
  {
    type: 'rule',
    title: 'A teljes függvényvizsgálat 7 pontos menetrendje',
    body: `Ha az érettségin teljes függvényvizsgálatot és grafikonvázolást kérnek, haladj az alábbi sorrendben:

1. **Értelmezési tartomány ($D_f$):** nevező $\\neq 0$, páros gyök alatt $\\ge 0$, logaritmus argumentuma $> 0$.
2. **Tengelymetszetek:** $y$-tengelymetszet ($x = 0$, ha $0 \\in D_f$) és zérushelyek ($f(x) = 0$, ha megoldható).
3. **Paritás (szimmetria):** páros ($f(-x) = f(x)$, $y$-tengelyre szimmetrikus) vagy páratlan ($f(-x) = -f(x)$, origóra szimmetrikus)?
4. **Határértékek, aszimptoták:** viselkedés $x \\to \\pm\\infty$ esetén és a $D_f$-ből kizárt pontoknál (függőleges/vízszintes aszimptota).
5. **Első derivált ($f'$):** stacionárius pontok ($f'(x) = 0$), monotonitási intervallumok és lokális szélsőértékek ($x_0$ ÉS $f(x_0)$!).
6. **Második derivált ($f''$):** konvex és konkáv intervallumok, inflexiós pontok ($x_0$ ÉS $f(x_0)$!).
7. **Összefoglaló előjeltáblázat és grafikonvázlat:** egyetlen táblázatba gyűjtjük az $x$, $f'(x)$, $f''(x)$, $f(x)$ sorokat, majd felrajzoljuk a pontos alakú görbét.`,
  },
  {
    type: 'figure',
    figure: <SignTableFigure maxWidth={540} />,
    caption: `A teljes függvényvizsgálat összefoglaló előjeltáblázata az f(x) = x³ − 3x + 1 függvényre: egyetlen pillantással leolvasható a monotonitás, a konvexitás, a szélsőértékek és az inflexiós pont.`,
  },
  {
    type: 'text',
    body: `Az előjeltáblázat négy alapvető görbeív-típust kombinál a grafikon felrajzolásához:

| $f'(x)$ | $f''(x)$ | Viselkedés | Görbe alakja |
| :---: | :---: | :--- | :--- |
| $+$ | $+$ | növekvő és konvex | egyre meredekebben emelkedik ($\\nearrow$ és $\\cup$) |
| $+$ | $-$ | növekvő és konkáv | egyre laposabban emelkedik ($\\nearrow$ és $\\cap$) |
| $-$ | $-$ | csökkenő és konkáv | egyre meredekebben esik ($\\searrow$ és $\\cap$) |
| $-$ | $+$ | csökkenő és konvex | egyre laposabban esik ($\\searrow$ és $\\cup$) |`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $f(x) = x^3 - 3x$ függvény abszolút maximuma a $[-2; 3]$ zárt intervallumon mennyi?`,
        options: [`$2$`, `$18$`, `$-2$`, `$0$`],
        correct: 1,
        feedback: `Belső kritikus pontok: $f'(x) = 3x^2 - 3 = 0 \\implies x = -1$ ($f(-1) = 2$) és $x = 1$ ($f(1) = -2$). Végpontok: $f(-2) = -2$, $f(3) = 27 - 9 = 18$. A legnagyobb érték $18$.`,
      },
      {
        question: `Ha egy szakaszon $f'(x) > 0$ és $f''(x) < 0$, hogyan halad a grafikon?`,
        options: [
          `Egyre meredekebben emelkedik`,
          `Egyre laposabban emelkedik (növekvő és konkáv)`,
          `Egyre meredekebben süllyed`,
          `Egyre laposabban süllyed`,
        ],
        correct: 1,
        feedback: `$f'(x) > 0$ miatt a függvény növekszik, $f''(x) < 0$ miatt pedig a meredeksége csökken (konkáv), tehát egyre laposabban emelkedik.`,
      },
      {
        question: `Mi a $g(x) = \\frac{x^2 + 4}{x}$ függvény értelmezési tartománya és paritása?`,
        options: [
          `$\\mathbb{R}$, páros`,
          `$\\mathbb{R} \\setminus \\{0\\}$, páros`,
          `$\\mathbb{R} \\setminus \\{0\\}$, páratlan`,
          `$(0; +\\infty)$, sem páros, sem páratlan`,
        ],
        correct: 2,
        feedback: `A nevező miatt $x \\neq 0$, és $g(-x) = \\frac{(-x)^2 + 4}{-x} = -g(x)$, tehát páratlan (origóra szimmetrikus).`,
      },
    ],
  },

  // ── 7. Gyakorlati optimalizálási feladatok receptje ───────────
  { type: 'section', title: 'Gyakorlati optimalizálási feladatok receptje' },
  {
    type: 'definition',
    term: 'Célfüggvény és mellékfeltétel',
    body: `A szöveges szélsőérték-feladatokban (optimalizálási feladatokban) mindig két matematikai objektumot kell felismerni:
- **Célfüggvény:** az a mennyiség, amelyet maximalizálni vagy minimalizálni kell (pl. térfogat $V$, terület $T$, felszín $A$, profit $P$, költség $C$).
- **Mellékfeltétel:** a változókat összekötő egyenlet (pl. adott kerület $2x + y = 60$, adott térfogat $r^2 \\pi m = 1000$, Pitagorasz-tétel $x^2 + y^2 = R^2$). Ezzel fejezzük ki az egyik változót a másikkal, hogy a célfüggvény **egyváltozós** legyen!`,
  },
  {
    type: 'rule',
    title: 'Az optimalizálás 6 biztos lépése',
    body: `1. **Vázlat és jelölések:** rajzolj ábrát, nevezd el az ismeretleneket (pl. $x$, $y$), ügyelj a mértékegységekre!
2. **Mellékfeltétel és egyváltozós célfüggvény:** írd fel a célfüggvényt, majd a mellékfeltétel segítségével fejezd ki egyetlen $x$ változó függvényeként ($f(x)$).
3. **Valós értelmezési tartomány:** add meg, milyen intervallumon értelmes az $x$ változó (pl. minden hossz pozitív: $x > 0$ és $a - 2x > 0 \\implies 0 < x < \\frac{a}{2}$).
4. **Deriválás és stacionárius pont:** oldd meg az $f'(x) = 0$ egyenletet, és csak a tartományba eső $x^*$ gyököt tartsd meg!
5. **Szélsőérték jellegének igazolása (KÖTELEZŐ!):** igazold, hogy $x^*$ valóban **maximum** vagy **minimum** (pl. $f'$ előjelváltásával vagy $f''(x^*)$ előjelével — ha az intervallum zárt, a végpontokat is vesd össze!).
6. **Válasz a kérdésre:** olvasd el újra a feladat kérdését! Az oldalt ($x^*$), a másik oldalt ($y^*$), vagy magát a maximális területet/térfogatot ($f(x^*)$) kérték? Mindig írj mértékegységet!`,
  },
  {
    type: 'tip',
    title: 'Trükk négyzetgyökös célfüggvényekhez',
    body: `Ha a célfüggvény egy nemnegatív mennyiség négyzetgyöke — például távolság $d(x) = \\sqrt{g(x)}$ —, akkor a $d(x)$ pontosan ugyanott veszi fel a minimumát vagy maximumát, ahol a négyzetgyök alatti $g(x) = d^2(x)$ függvény! Mivel $g(x)$ sokkal egyszerűbben deriválható, nyugodtan optimalizáld $g(x)$-et, a végén pedig ne felejts el gyököt vonni, ha magát a távolságot kérdezték.`,
  },

  // ── 8. Geometriai szélsőérték-feladatok ───────────────────────
  { type: 'section', title: 'Geometriai szélsőérték-feladatok' },
  {
    type: 'text',
    body: `Az emelt szintű érettségin a leggyakoribb optimalizálási feladatok geometriai hátterűek: kivágott sarkú doboz, fal melletti kerítés, körbe vagy háromszögbe írt téglalap, illetve adott térfogatú henger minimális felszíne.`,
  },
  {
    type: 'figure',
    figure: <OpenBoxOptimizationFigure maxWidth={540} />,
    caption: `Kivágott sarkú nyitott doboz: az a × b méretű lapból négy x × x négyzetet kivágva az alap (a − 2x) × (b − 2x), a magasság x, a térfogat V(x) = x(a − 2x)(b − 2x).`,
  },
  {
    type: 'rule',
    title: 'Klasszikus geometriai optimalizálási modellek',
    body: `- **Kivágott sarkú nyitott doboz** ($a \\times b$ lapból $x \\times x$ sarkok):
  $$V(x) = x(a - 2x)(b - 2x), \\quad 0 < x < \\min\\!\\left(\\frac{a}{2}; \\frac{b}{2}\\right).$$
  A $V'(x) = 0$ másodfokú egyenletnek általában két gyöke van, de **csak a kisebbik** esik bele a tartományba!
- **Fal melletti kerítés** ($K$ hosszúságú kerítés, 3 oldal):
  $$2x + y = K \\implies T(x) = x(K - 2x) = Kx - 2x^2, \\quad 0 < x < \\frac{K}{2}.$$
  $T'(x) = K - 4x = 0 \\implies x = \\frac{K}{4},\\ y = \\frac{K}{2}$, tehát a falhoz párhuzamos oldal éppen kétszerese a merőlegesnek.
- **Adott $V$ térfogatú, zárt körhenger minimális felszíne:**
  $$V = r^2 \\pi m \\implies m = \\frac{V}{r^2 \\pi}, \\qquad A(r) = 2r^2\\pi + 2r\\pi m = 2r^2\\pi + \\frac{2V}{r}.$$
  $A'(r) = 4r\\pi - \\frac{2V}{r^2} = 0 \\implies V = 2r^3\\pi \\implies m = 2r$ (a magasság egyenlő az átmérővel!).`,
  },
  {
    type: 'figure',
    figure: <FenceOptimizationFigure maxWidth={540} />,
    caption: `Fal melletti téglalap alakú kerítés: a fal menti y oldalra nem kell kerítés, így a 2x + y = K mellékfeltételből az optimális téglalap 1 : 2 oldalarányú lesz.`,
  },
  {
    type: 'tip',
    title: 'Egyetlen belső szélsőérték = globális szélsőérték',
    body: `Gyakorlati feladatokban a tartomány gyakran nyílt intervallum, például $(0; 10)$ vagy $(0; +\\infty)$. Ha egy folytonos függvénynek ezen a nyílt intervallumon **egyetlen** kritikus pontja van, és az előtte $f' > 0$, utána $f' < 0$ (azaz az egész bal részen növekvő, a jobb részen csökkenő), akkor ez a lokális maximum automatikusan a teljes tartomány **abszolút maximuma** is! Ezt érdemes egy fél mondattal leírni az érettségin.`,
  },

  // ── 9. Gazdasági és költség-profit optimalizálás ──────────────
  { type: 'section', title: 'Gazdasági és költség-profit optimalizálás' },
  {
    type: 'rule',
    title: 'Bevétel, költség, profit és határértékek (marginális függvények)',
    body: `Ha egy vállalat $x$ darab (vagy egység) terméket gyárt és ad el:
- **Bevétel (árbevétel):** $R(x) = x \\cdot p(x)$, ahol $p(x)$ az egységár (gyakran csökken $x$-szel).
- **Összköltség:** $C(x)$ (jellemzően fix költség + változó költség).
- **Profit (nyereség):** $P(x) = R(x) - C(x)$.
- **Átlagköltség (fajlagos költség):** $\\overline{C}(x) = \\frac{C(x)}{x}$ ($x > 0$).

A profit maximumának szükséges feltétele:
$$
P'(x) = 0 \\iff R'(x) - C'(x) = 0 \\iff R'(x) = C'(x).
$$
Közgazdasági nyelven: a profit ott maximális, ahol a **határbevétel** ($R'(x)$) megegyezik a **határköltséggel** ($C'(x)$), és $P''(x) < 0$.`,
  },
  {
    type: 'figure',
    figure: <ProfitOptimizationFigure maxWidth={540} />,
    caption: `A bevételi R(x) és a költség C(x) görbe közötti legnagyobb függőleges távolság (maximális profit) ott adódik, ahol a két érintő párhuzamos: R′(x*) = C′(x*).`,
  },
  {
    type: 'tip',
    title: 'Egész darabszám vizsgálata gazdasági feladatokban',
    body: `Ha a termék csak egész darabszámban gyártható ($x \\in \\mathbb{N}$), és a deriváltból nem egész $x^*$ adódik (pl. $x^* = 12{,}4$), akkor számítsd ki a profitot/költséget a két szomszédos egész számra is ($x = 12$ és $x = 13$), és a jobbik értéket add meg válaszként!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $24\\text{ cm} \\times 24\\text{ cm}$-es négyzet alakú lap sarkaiból $x\\text{ cm}$ oldalú négyzeteket vágunk ki nyitott dobozhoz. Mi a $V(x)$ térfogatfüggvény értelmezési tartománya?`,
        options: [`$0 < x < 24$`, `$0 < x < 12$`, `$0 < x < 6$`, `$x > 0$`],
        correct: 1,
        feedback: `Az alaplap oldala $24 - 2x > 0 \\iff x < 12$, és a magasság $x > 0$, tehát $0 < x < 12$.`,
      },
      {
        question: `$80\\text{ m}$ kerítéssel egy egyenes fal mellé a legnagyobb területű téglalapot kerítjük be (a falhoz nem kell kerítés). Mekkora ez a maximális terület?`,
        options: [`$400\\text{ m}^2$`, `$600\\text{ m}^2$`, `$800\\text{ m}^2$`, `$1600\\text{ m}^2$`],
        correct: 2,
        feedback: `$2x + y = 80 \\implies T(x) = 80x - 2x^2$, $T'(x) = 80 - 4x = 0 \\implies x = 20\\text{ m}$, $y = 40\\text{ m}$, így $T_{\\max} = 20 \\cdot 40 = 800\\text{ m}^2$.`,
      },
      {
        question: `Egy termék eladásából származó profitfüggvény $P(x) = -2x^2 + 60x - 100$ (ezer Ft). Hány darab esetén maximális a profit?`,
        options: [`$15$ db`, `$30$ db`, `$20$ db`, `$10$ db`],
        correct: 0,
        feedback: `$P'(x) = -4x + 60 = 0 \\implies x = 15$, és $P''(x) = -4 < 0$, tehát $15$ darabnál maximális a profit.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Monotonitás:** ahol $f'(x) > 0$, ott $f$ szigorúan növekvő; ahol $f'(x) < 0$, ott szigorúan csökkenő.`,
      `**Lokális szélsőérték:** az $f'(x_0) = 0$ csak szükséges feltétel! Elégséges, ha $f'$ előjelet vált ($+ \\to -$ max, $- \\to +$ min), vagy $f''(x_0) < 0$ (max), illetve $f''(x_0) > 0$ (min).`,
      `**Konvexitás és inflexió:** $f''(x) > 0$ konvex ($\\cup$), $f''(x) < 0$ konkáv ($\\cap$); inflexiós pont ott van, ahol $f''(x_0) = 0$ és $f''$ előjelet vált.`,
      `**Zárt $[a; b]$ intervallum:** az abszolút szélsőértéket a belső $f'(x) = 0$ helyek ÉS az $a, b$ végpontok függvényértékeinek összehasonlításával kapjuk.`,
      `**Optimalizálás:** vázlat $\\to$ mellékfeltételből egyváltozós célfüggvény $\\to$ értelmezési tartomány $\\to$ $f'(x) = 0$ $\\to$ max/min jelleg igazolása $\\to$ válasz mértékegységgel.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát (teljes függvényvizsgálat, zárt intervallum, doboz, kerítés, henger, profit), az 5 tipikus vizsgahibát és a 3 emelt érettségi nagyfeladatot!`,
  },
];
