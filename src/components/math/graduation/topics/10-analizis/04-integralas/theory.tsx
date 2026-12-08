import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BetweenCurvesFigure,
  DerivativeIntegralFamilyFigure,
  NewtonLeibnizFigure,
  RiemannSumFigure,
  SignChangeAreaFigure,
  SignedAreaFigure,
  SolidOfRevolutionFigure,
  SymmetryTrickFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 10.4 Integrálszámítás (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const integralasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Az integrálszámítás **kizárólag emelt szintű** érettségi tananyag, ugyanakkor az analízis egyik leghálásabb, szinte minden évben megjelenő feladattípusa a II. részben (gyakran a függvényvizsgálattal összevonva, 12–16 pontért). A vizsgán a **primitív függvény meghatározását** (sokszor kezdeti feltétellel), **határozott integrálok kiszámítását a Newton–Leibniz-tétellel**, **görbe alatti és két görbe közötti terület** meghatározását (előjelváltásra figyelve!), valamint **paraméteres terület- és térfogatfeladatokat** kérnek.`,
    typicalTasks: [
      `Határozd meg az $f(x) = 3x^2 - 4x + 1$ függvény azon $F$ primitív függvényét, amelynek grafikonja átmegy a $P(2; 5)$ ponton!`,
      `Számítsd ki az $f(x) = x^2 - 1$ függvény grafikonja, az $x$-tengely, valamint az $x = 0$ és $x = 2$ egyenesek által közrezárt síkidom területét!`,
      `Határozd meg az $f(x) = x^2$ parabola és a $g(x) = x + 2$ egyenes által közrezárt tartomány területét!`,
      `Mekkora a $p > 0$ paraméter értéke, ha az $f(x) = px - x^2$ parabola és az $x$-tengely által közrezárt tartomány területe $\\frac{32}{3}$ területegység?`,
    ],
  },
  {
    type: 'text',
    body: `A deriválás során egy függvényből megkaptuk annak pillanatnyi változási sebességét (az érintő meredekségét). Az **integrálszámítás** két, első látásra teljesen különböző kérdésre ad egyszerre választ: hogyan tudjuk **visszakeresni a függvényt a deriváltjából** (határozatlan integrál), és hogyan mérjük meg egy **görbe alatti tartomány pontos területét** (határozott integrál). A két világot a matematika egyik legszebb tétele, a **Newton–Leibniz-tétel** köti össze.`,
  },

  // ── 1. Primitív függvény és határozatlan integrál ────────────
  { type: 'section', title: 'Primitív függvény és határozatlan integrál' },
  {
    type: 'definition',
    term: 'Primitív függvény',
    body: `Legyen az $f$ függvény értelmezve az $I$ intervallumon. Az $F$ függvényt az $f$ függvény **primitív függvényének** nevezzük az $I$ intervallumon, ha $F$ minden $x \\in I$ pontban differenciálható, és deriváltja megegyezik $f$-fel:

$$
F'(x) = f(x) \\qquad (\\forall x \\in I).
$$

Például az $f(x) = 2x$ függvény primitív függvénye $F(x) = x^2$, hiszen $(x^2)' = 2x$. De ugyanígy primitív függvénye az $x^2 + 5$ és az $x^2 - 17$ is, mert minden konstans deriváltja $0$.`,
  },
  {
    type: 'definition',
    term: 'Határozatlan integrál',
    body: `Az $f$ függvény **összes** primitív függvényének halmazát (függvénycsaládját) az $f$ **határozatlan integráljának** nevezzük, és így jelöljük:

$$
\\int f(x)\\,dx = F(x) + C \\qquad (C \\in \\mathbb{R}),
$$

ahol $f(x)$ az **integrandus**, $dx$ az integrálási változót jelöli, $C$ pedig a tetszőleges valós **integrálási állandó** (konstans).`,
  },
  {
    type: 'figure',
    figure: <DerivativeIntegralFamilyFigure maxWidth={540} />,
    caption: `A deriválás és az integrálás egymás inverz műveletei: a +C konstans geometriailag a primitív függvény grafikonjának függőleges eltolása, amely nem változtatja meg az érintők meredekségét.`,
  },
  {
    type: 'rule',
    title: 'Két primitív függvény különbsége konstans',
    body: `Ha $F$ és $G$ is primitív függvénye az $f$ függvénynek ugyanazon az $I$ intervallumon, akkor:
$$
(F - G)'(x) = F'(x) - G'(x) = f(x) - f(x) = 0 \\implies F(x) - G(x) = C.
$$
Geometriailag tehát egy függvény összes primitív függvénye **egymás függőleges eltoltja**. Ha a feladat megad egy **kezdeti feltételt** (egy pontot, pl. $F(x_0) = y_0$), az egyértelműen kijelöli a $C$ értékét — így egyetlen konkrét primitív függvényt kapunk.`,
  },
  {
    type: 'tip',
    title: 'Beépített ellenőrzés: deriválj vissza!',
    body: `Minden határozatlan integrál eredményét **10 másodperc alatt ellenőrizheted**: deriváld vissza a kapott $F(x) + C$ kifejezést! Ha pontosan az eredeti $f(x)$ integrandust kapod vissza, a megoldásod garantáltan helyes. Ez az egyik legnagyobb ajándék az érettségin — ne hagyd ki!`,
  },

  // ── 2. Az alapintegrálok táblázata ───────────────────────────
  { type: 'section', title: 'Az alapintegrálok táblázata' },
  {
    type: 'rule',
    title: 'Az érettségin szükséges alapintegrálok',
    body: `Minden alapintegrál a megfelelő deriválási szabály „visszafelé olvasása”. A képletgyűjteményben is szerepelnek, de a gyors és biztos munkához fejből is érdemes tudni őket:

| Függvény $f(x)$ | Határozatlan integrál $\\int f(x)\\,dx$ | Kikötés / megjegyzés |
| :--- | :--- | :--- |
| $0$ | $C$ | konstans deriváltja $0$ |
| $k$ (konstans) | $kx + C$ | $k \\in \\mathbb{R}$ |
| $x^n$ | $\\dfrac{x^{n+1}}{n+1} + C$ | $n \\neq -1$ (tört és negatív $n$-re is!) |
| $\\dfrac{1}{x} = x^{-1}$ | $\\ln \\lvert x \\rvert + C$ | $x \\neq 0$ (az abszolútérték kötelező!) |
| $e^x$ | $e^x + C$ | önmaga primitív függvénye |
| $a^x$ | $\\dfrac{a^x}{\\ln a} + C$ | $a > 0,\\ a \\neq 1$ |
| $\\sin x$ | $-\\cos x + C$ | vigyázz a mínusz előjelre! |
| $\\cos x$ | $\\sin x + C$ | $(\\sin x)' = \\cos x$ |
| $\\dfrac{1}{\\cos^2 x}$ | $\\operatorname{tg} x + C$ | $\\cos x \\neq 0$ |
| $\\dfrac{1}{\\sin^2 x}$ | $-\\operatorname{ctg} x + C$ | $\\sin x \\neq 0$ |`,
  },
  {
    type: 'rule',
    title: 'Hatványfüggvény és gyökök integrálása',
    body: `A hatványszabály **minden** $n \\neq -1$ valós kitevőre működik — így a gyökökre és a nevezőben álló hatványokra is, csak előbb írd át őket hatványalakra:
- $\\int \\sqrt{x}\\,dx = \\int x^{1/2}\\,dx = \\dfrac{x^{3/2}}{3/2} + C = \\dfrac{2}{3} x\\sqrt{x} + C$ ($x > 0$),
- $\\int \\dfrac{1}{\\sqrt{x}}\\,dx = \\int x^{-1/2}\\,dx = \\dfrac{x^{1/2}}{1/2} + C = 2\\sqrt{x} + C$ ($x > 0$),
- $\\int \\dfrac{1}{x^2}\\,dx = \\int x^{-2}\\,dx = \\dfrac{x^{-1}}{-1} + C = -\\dfrac{1}{x} + C$ ($x \\neq 0$).

Ellenőrizd mindhármat visszaderiválással! Például $\\left(2\\sqrt{x}\\right)' = 2 \\cdot \\frac{1}{2\\sqrt{x}} = \\frac{1}{\\sqrt{x}}$.`,
  },
  {
    type: 'tip',
    title: 'Miért kell az abszolútérték a ln |x| képletbe?',
    body: `Ha $x > 0$, akkor $(\\ln x)' = \\frac{1}{x}$. Ha viszont $x < 0$, akkor $-x > 0$, és a láncszabály miatt $\\bigl(\\ln(-x)\\bigr)' = \\frac{1}{-x} \\cdot (-1) = \\frac{1}{x}$! Tehát mindkét félegyenesen $\\bigl(\\ln \\lvert x \\rvert\\bigr)' = \\frac{1}{x}$. Ha a feladatban negatív határokon integrálsz (pl. $[-e; -1]$-en), az abszolútérték nélkül értelmetlen $\\ln(-1)$-et kapnál!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $\\int \\left(3x^2 - \\frac{1}{x}\\right)\\,dx$ határozatlan integrál?`,
        options: [
          `$x^3 - \\ln \\lvert x \\rvert + C$`,
          `$6x + \\frac{1}{x^2} + C$`,
          `$x^3 - \\frac{x^0}{0} + C$`,
          `$3x^3 - \\ln \\lvert x \\rvert + C$`,
        ],
        correct: 0,
        feedback: `Tagról tagra integrálva: $\\int 3x^2\\,dx = 3 \\cdot \\frac{x^3}{3} = x^3$, és $\\int \\frac{1}{x}\\,dx = \\ln \\lvert x \\rvert$. Visszaderiválva: $(x^3 - \\ln \\lvert x \\rvert + C)' = 3x^2 - \\frac{1}{x}$.`,
      },
      {
        question: `Melyik függvény a primitív függvénye az $f(x) = \\sin x$ függvénynek?`,
        options: [`$\\cos x + C$`, `$-\\cos x + C$`, `$\\sin x + C$`, `$-\\sin x + C$`],
        correct: 1,
        feedback: `Mivel $(\\cos x)' = -\\sin x$, ezért $(-\\cos x)' = \\sin x$. A mínusz előjelre nagyon figyelj: deriválásnál a $\\cos x$ ad mínuszt, integrálásnál a $\\sin x$!`,
      },
      {
        question: `Mi az $\\int 2^x\\,dx$ határozatlan integrál?`,
        options: [`$2^x \\cdot \\ln 2 + C$`, `$\\frac{2^{x+1}}{x+1} + C$`, `$\\frac{2^x}{\\ln 2} + C$`, `$2^x + C$`],
        correct: 2,
        feedback: `Mivel $(2^x)' = 2^x \\cdot \\ln 2$, visszafelé osztani kell $\\ln 2$-vel: $\\left(\\frac{2^x}{\\ln 2}\\right)' = \\frac{2^x \\cdot \\ln 2}{\\ln 2} = 2^x$.`,
      },
    ],
  },

  // ── 3. Integrálási szabályok: linearitás és lineáris belső függvény ─
  { type: 'section', title: 'Integrálási szabályok: linearitás és lineáris belső függvény' },
  {
    type: 'rule',
    title: 'Az integrálás linearitása',
    body: `Az integrálás (a deriváláshoz hasonlóan) **lineáris művelet**, azaz tagonként végezhető, és a konstans szorzó kiemelhető az integráljel elé:
1. **Konstans szorzó kiemelése:**
$$
\\int c \\cdot f(x)\\,dx = c \\cdot \\int f(x)\\,dx \\qquad (c \\in \\mathbb{R}).
$$
2. **Összeg és különbség integrálja:**
$$
\\int \\bigl(f(x) \\pm g(x)\\bigr)\\,dx = \\int f(x)\\,dx \\pm \\int g(x)\\,dx.
$$

**Fontos figyelmeztetés:** szorzatra és hányadosra **NINCS** egyszerű „külön-külön integrálom” szabály! Általában $\\int f(x)g(x)\\,dx \\neq \\int f(x)\\,dx \\cdot \\int g(x)\\,dx$. Szorzatot vagy törtet előbb mindig **algebrailag bonts fel** (szorozd be, bontsd részekre a számlálót)!`,
  },
  {
    type: 'rule',
    title: 'Lineáris belső függvény integrálása (az 1/a szabály)',
    body: `Ha $F'(x) = f(x)$, és az integrandusban $x$ helyett egy $ax + b$ ($a \\neq 0$) lineáris kifejezés áll, akkor integráláskor **osztani kell a belső függvény $a$ deriváltjával**:

$$
\\int f(ax + b)\\,dx = \\frac{1}{a} F(ax + b) + C \\qquad (a \\neq 0).
$$

**Miért?** Mert a láncszabállyal visszaderiválva a külső derivált megszorzódik $a$-val, ami pontosan kiejti az $\\frac{1}{a}$-t:
$$
\\left(\\frac{1}{a} F(ax + b)\\right)' = \\frac{1}{a} \\cdot F'(ax + b) \\cdot a = f(ax + b).
$$

Gyakori példák:
- $\\int e^{3x - 1}\\,dx = \\frac{1}{3} e^{3x - 1} + C$,
- $\\int \\cos(2x)\\,dx = \\frac{1}{2} \\sin(2x) + C$,
- $\\int (2x + 5)^4\\,dx = \\frac{1}{2} \\cdot \\frac{(2x + 5)^5}{5} + C = \\frac{(2x + 5)^5}{10} + C$,
- $\\int \\frac{1}{3x - 2}\\,dx = \\frac{1}{3} \\ln \\lvert 3x - 2 \\rvert + C$.`,
  },
  {
    type: 'tip',
    title: 'Előbb alakítsd át algebrailag, csak utána integrálj!',
    body: `Ha például $\\int \\frac{x^3 - 2x + 1}{x}\\,dx$ vagy $\\int (x - 1)(x + 3)\\,dx$ szerepel, ne ijedj meg a törttől vagy a szorzattól!
- Tört szétbontása: $\\frac{x^3 - 2x + 1}{x} = x^2 - 2 + \\frac{1}{x} \\implies \\frac{x^3}{3} - 2x + \\ln \\lvert x \\rvert + C$.
- Zárójelfelbontás: $(x - 1)(x + 3) = x^2 + 2x - 3 \\implies \\frac{x^3}{3} + x^2 - 3x + C$.
Az emelt érettségin a feladatok 95%-a ilyen átalakítás után alapintegrálokra vagy lineáris belső függvényre esik szét!`,
  },

  // ── 4. A határozott integrál és a Newton–Leibniz-tétel ───────
  { type: 'section', title: 'A határozott integrál és a Newton–Leibniz-tétel' },
  {
    type: 'figure',
    figure: <RiemannSumFigure maxWidth={540} />,
    caption: `A határozott integrál szemléletes gondolata (Riemann-összeg): az [a; b] intervallumot egyre vékonyabb téglalapokra osztjuk; n → ∞ esetén a téglalapok összterülete a pontos görbe alatti területhez tart.`,
  },
  {
    type: 'definition',
    term: 'Határozott integrál',
    body: `Legyen az $f$ függvény folytonos a zárt $[a; b]$ intervallumon. Ha az $[a; b]$ intervallumot $n$ darab részintervallumra osztjuk, és a téglalapok területeinek előjeles összegét (Riemann-összeg) minden határon túl finomítjuk ($n \\to \\infty$), az így kapott egyértelmű határérték az $f$ függvény $[a; b]$ intervallumra vett **határozott integrálja**:

$$
\\int_a^b f(x)\\,dx.
$$

Itt $a$ az **alsó**, $b$ a **felső integrálási határ**. A határozatlan integrállal ellentétben a határozott integrál **nem függvény, hanem egyetlen valós szám**!`,
  },
  {
    type: 'figure',
    figure: <SignedAreaFigure maxWidth={540} />,
    caption: `A határozott integrál mindig előjeles területet ad: az x-tengely fölötti tartományok pozitív (+), az x-tengely alatti tartományok negatív (−) előjellel szerepelnek az összegben.`,
  },
  {
    type: 'rule',
    title: 'A Newton–Leibniz-tétel',
    body: `Ha az $f$ függvény folytonos az $[a; b]$ zárt intervallumon, és $F$ az $f$ **bármelyik** primitív függvénye ($F'(x) = f(x)$), akkor:

$$
\\int_a^b f(x)\\,dx = \\Bigl[F(x)\\Bigr]_a^b = F(b) - F(a).
$$

**Miért mindegy, melyik primitív függvényt választjuk?** Mert a $+C$ állandó a kivonáskor mindig kiesik:
$$
\\bigl(F(b) + C\\bigr) - \\bigl(F(a) + C\\bigr) = F(b) - F(a).
$$
Ezért határozott integrálnál **nem kell kiírni a $+C$-t**, elég a legegyszerűbb ($C = 0$) primitív függvényt használni!`,
  },
  {
    type: 'figure',
    figure: <NewtonLeibnizFigure maxWidth={540} />,
    caption: `A Newton–Leibniz-tétel lényege: az f(x) görbe alatti terület [a; b]-n pontosan megegyezik a primitív F(x) függvény [a; b] intervallumon vett F(b) − F(a) megváltozásával.`,
  },
  {
    type: 'rule',
    title: 'A határozott integrál legfontosabb tulajdonságai',
    body: `1. **Azonos határok:** $\\int_a^a f(x)\\,dx = 0$.
2. **Határok felcserélése előjelet vált:** $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$.
3. **Intervallum felbontása (additivitás):** bármely $c$ pont esetén:
$$
\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx.
$$
4. **Linearitás:** $\\int_a^b \\bigl(k \\cdot f(x) + m \\cdot g(x)\\bigr)\\,dx = k\\int_a^b f(x)\\,dx + m\\int_a^b g(x)\\,dx$.
5. **Monotonitás:** ha $f(x) \\le g(x)$ minden $x \\in [a; b]$-re, akkor $\\int_a^b f(x)\\,dx \\le \\int_a^b g(x)\\,dx$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi az $\\int_1^3 2x\\,dx$ határozott integrál értéke?`,
        options: [`$4$`, `$6$`, `$8$`, `$10$`],
        correct: 2,
        feedback: `Primitív függvény: $F(x) = x^2$. Newton–Leibniz-tétellel: $[x^2]_1^3 = 3^2 - 1^2 = 9 - 1 = 8$.`,
      },
      {
        question: `Ha $\\int_0^4 f(x)\\,dx = 10$ és $\\int_0^2 f(x)\\,dx = 3$, mennyi $\\int_2^4 f(x)\\,dx$?`,
        options: [`$13$`, `$7$`, `$-7$`, `$30$`],
        correct: 1,
        feedback: `Az additivitás miatt $\\int_0^4 f(x)\\,dx = \\int_0^2 f(x)\\,dx + \\int_2^4 f(x)\\,dx$, vagyis $10 = 3 + \\int_2^4 f(x)\\,dx \\implies \\int_2^4 f(x)\\,dx = 7$.`,
      },
      {
        question: `Mennyi $\\int_0^{\\pi} \\sin x\\,dx$?`,
        options: [`$0$`, `$1$`, `$2$`, `$-2$`],
        correct: 2,
        feedback: `$[-\\cos x]_0^{\\pi} = (-\\cos \\pi) - (-\\cos 0) = (-(-1)) - (-1) = 1 + 1 = 2$. (Egy szinusz-hullámhegy területe pontosan $2$!)`,
      },
    ],
  },

  // ── 5. Előjeles terület és valódi terület ────────────────────
  { type: 'section', title: 'Előjeles terület és valódi terület — bontás a zérushelyeknél' },
  {
    type: 'rule',
    title: 'Görbe és az x-tengely közötti valódi terület',
    body: `A geometriai **terület mindig nemnegatív** ($T \\ge 0$). Ha az $f$ függvény az $[a; b]$ intervallumon **előjelet vált**, a sima $\\int_a^b f(x)\\,dx$ integrál a pozitív és negatív darabokat kivonja egymásból, ezért **nem** a teljes területet adja meg!

A valódi (geometriai) terület képlete:
$$
T = \\int_a^b \\lvert f(x) \\rvert\\,dx.
$$

**Hogyan számoljuk ki a gyakorlatban? (3 lépéses recept):**
1. Keresd meg $f(x) = 0$ összes olyan $c_1, c_2, \\dots$ **zérushelyét**, amely az $(a; b)$ intervallumba esik!
2. Bontsd fel az $[a; b]$ intervallumot a zérushelyek mentén részintervallumokra!
3. Számítsd ki a határozott integrált az egyes részintervallumokon külön-külön, majd **vedd mindegyik abszolútértékét és add össze őket**:
$$
T = \\left\\lvert \\int_a^{c_1} f(x)\\,dx \\right\\rvert + \\left\\lvert \\int_{c_1}^{c_2} f(x)\\,dx \\right\\rvert + \\dots + \\left\\lvert \\int_{c_k}^b f(x)\\,dx \\right\\rvert.
$$`,
  },
  {
    type: 'figure',
    figure: <SignChangeAreaFigure maxWidth={540} />,
    caption: `Az f(x) = x² − 1 függvény x = 1-nél előjelet vált: az előjeles integrál 2/3, míg a valódi (geometriai) terület 2/3 + 4/3 = 2 területegység.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a zérushelyeket területfeladatnál!',
    body: `Az emelt érettségin az egyik legkedveltebb csapda, hogy a feladat **területet** kér olyan intervallumon, ahol a függvény metszi az $x$-tengelyt (pl. $f(x) = \\sin x$ a $[0; 2\\pi]$-n, vagy $f(x) = x^2 - 4$ a $[0; 3]$-on). Mielőtt integrálnál, **mindig oldd meg az $f(x) = 0$ egyenletet**, és nézd meg, esik-e gyök az $(a; b)$ belsejébe!`,
  },

  // ── 6. Két görbe közötti terület ─────────────────────────────
  { type: 'section', title: 'Két görbe közötti terület' },
  {
    type: 'rule',
    title: 'Két függvény grafikonja által közrezárt terület',
    body: `Ha az $f$ és $g$ folytonos függvényekre az $[a; b]$ intervallumon végig $g(x) \\ge f(x)$ (azaz $g$ van **felül**, $f$ pedig **alul**), akkor a két görbe által közrezárt síkidom területe:

$$
T = \\int_a^b \\bigl(\\text{felső}(x) - \\text{alsó}(x)\\bigr)\\,dx = \\int_a^b \\bigl(g(x) - f(x)\\bigr)\\,dx.
$$

**Nagyszerű tulajdonság:** ez a képlet akkor is pontosan működik, ha a görbék részben vagy teljesen az $x$-tengely **alatt** futnak! Ha ugyanis mindkét görbét felfelé tolnánk $+K$-val, a különbségük $(g(x) + K) - (f(x) + K) = g(x) - f(x)$ változatlan maradna.

**4 lépéses recept:**
1. Keresd meg a **metszéspontokat**: oldd meg az $f(x) = g(x)$ egyenletet! Ezek adják az $a$ és $b$ határokat (ha 3 metszéspont van, bonts két részintervallumra!).
2. Döntsd el egy köztes pont (pl. $\\frac{a+b}{2}$) behelyettesítésével, melyik görbe van **felül**!
3. Egyszerűsítsd a $\\text{felső}(x) - \\text{alsó}(x)$ különbséget (gyakran sok tag kiesik!).
4. Integrálj $[a; b]$-n a Newton–Leibniz-tétellel!`,
  },
  {
    type: 'figure',
    figure: <BetweenCurvesFigure maxWidth={540} />,
    caption: `Két görbe közötti területnél a függőleges szelet magassága minden x-nél (felső − alsó): itt g(x) = x + 2 van felül, f(x) = x² alul, a metszéspontok x = −1 és x = 2.`,
  },
  {
    type: 'tip',
    title: 'Parabola–egyenes gyors ellenőrző képlet (Archimédész-szabály)',
    body: `Ha egy $y = ax^2 + bx + c$ parabolát és egy egyenest (vagy két parabolát) integrálsz a két metszéspontjuk ($x_1 < x_2$) között, a különbségfüggvényük egy $A(x - x_1)(x - x_2)$ alakú másodfokú kifejezés. Ennek az integrálja mindig:
$$
T = \\frac{\\lvert A \\rvert}{6} (x_2 - x_1)^3.
$$
Például $g(x) = x + 2$ és $f(x) = x^2$ esetén $A = -1$, $x_1 = -1$, $x_2 = 2$, így $T = \\frac{1}{6}(2 - (-1))^3 = \\frac{27}{6} = \\frac{9}{2}$. Az érettségin természetesen **vezesd le integrálással**, de ezzel a képlettel 3 másodperc alatt ellenőrizheted a végeredményed!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik képlet adja meg az $f(x) = x^2 - 4$ és a $g(x) = 0$ ($x$-tengely) által közrezárt tartomány területét?`,
        options: [
          `$\\int_{-2}^{2} (x^2 - 4)\\,dx$`,
          `$\\int_{-2}^{2} (4 - x^2)\\,dx$`,
          `$\\int_{0}^{4} (x^2 - 4)\\,dx$`,
          `$\\int_{-4}^{4} (4 - x^2)\\,dx$`,
        ],
        correct: 1,
        feedback: `A metszéspontok: $x^2 - 4 = 0 \\implies x = \\pm 2$. A $[-2; 2]$ intervallumon $x^2 - 4 \\le 0$, tehát az $x$-tengely ($y = 0$) van felül, így $\\text{felső} - \\text{alsó} = 0 - (x^2 - 4) = 4 - x^2$.`,
      },
      {
        question: `Ha $f(x) = x^2$ és $g(x) = 2x$, hol metszik egymást, és melyik van felül a metszéspontok között?`,
        options: [
          `$x = 0$ és $x = 2$; felül van $f(x) = x^2$`,
          `$x = 0$ és $x = 2$; felül van $g(x) = 2x$`,
          `$x = -2$ és $x = 2$; felül van $g(x) = 2x$`,
          `$x = 0$ és $x = 4$; felül van $f(x) = x^2$`,
        ],
        correct: 1,
        feedback: `$x^2 = 2x \\iff x(x - 2) = 0 \\implies x = 0$ és $x = 2$. A köztes $x = 1$ pontban $g(1) = 2 > f(1) = 1$, tehát $g(x) = 2x$ van felül.`,
      },
      {
        question: `Ha egy két görbe közötti terület kiszámításakor $T = -\\frac{8}{3}$ jön ki, mit rontottál el nagy valószínűséggel?`,
        options: [
          `Elfelejtetted a $+C$-t`,
          `Felcserélted a felső és az alsó függvényt (vagy a határokat)`,
          `A két görbe nem is metszi egymást`,
          `A terület lehet negatív, ha az $x$-tengely alatt van`,
        ],
        correct: 1,
        feedback: `A valódi terület soha nem negatív! Negatív eredménynél szinte mindig az $(\\text{alsó} - \\text{felső})$ sorrend vagy a fordított $F(a) - F(b)$ kivonás a ludas.`,
      },
    ],
  },

  // ── 7. Forgástest térfogata és fizikai alkalmazások ──────────
  { type: 'section', title: 'Forgástest térfogata és fizikai alkalmazások' },
  {
    type: 'rule',
    title: 'Forgástest térfogata az x-tengely körül',
    body: `Ha az $[a; b]$ intervallumon folytonos $f$ függvény grafikonját megforgatjuk az $x$-tengely körül, egy **forgástestet** kapunk. Ha a testet az $x$-tengelyre merőleges, $dx$ vastagságú vékony korongokra szeleteljük, egy-egy korong sugara $r = \\lvert f(x) \\rvert$, keresztmetszeti területe $\\pi f^2(x)$, térfogata pedig $\\pi f^2(x)\\,dx$. Ezeket összegezve kapjuk a **forgástest térfogatképletét**:

$$
V = \\pi \\int_a^b f^2(x)\\,dx.
$$

**Klasszikus ellenőrzés:** ha $f(x) = \\frac{R}{m} x$ ($x \\in [0; m]$) szakaszt forgatunk meg, egy $R$ sugarú, $m$ magasságú kúpot kapunk:
$$
V = \\pi \\int_0^m \\frac{R^2}{m^2} x^2\\,dx = \\pi \\frac{R^2}{m^2} \\left[\\frac{x^3}{3}\\right]_0^m = \\frac{1}{3} R^2 \\pi m.
$$`,
  },
  {
    type: 'figure',
    figure: <SolidOfRevolutionFigure maxWidth={540} />,
    caption: `A forgástest térfogata korongszeletek összegéből adódik: minden x helyen a korong sugara r = f(x), így V = π · ∫ f²(x) dx.`,
  },
  {
    type: 'rule',
    title: 'Fizikai alkalmazás: sebességből elmozdulás és megtett út',
    body: `Mivel a pillanatnyi sebesség a helyfüggvény deriváltja ($v(t) = s'(t)$), az integrálás pontosan visszafelé működik a $[t_1; t_2]$ időintervallumon:
- **Elmozdulás (előjeles):**
$$
\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt.
$$
- **Összes megtett út (mindig nemnegatív):**
$$
s_{\\text{út}} = \\int_{t_1}^{t_2} \\lvert v(t) \\rvert\\,dt.
$$
Ha a test a mozgás közben megáll és visszafordul ($v(t)$ előjelet vált), a megtett úthoz ugyanúgy **bontani kell az integrált a $v(t) = 0$ időpontnál**, mint a görbe alatti területnél!`,
  },
  {
    type: 'tip',
    title: 'Forgástest térfogatnál két dolog marad le a leggyakrabban',
    body: `A $V = \\pi \\int_a^b f^2(x)\\,dx$ képlet alkalmazásakor a dolgozatokban két hiba ismétlődik leggyakrabban: (1) a diák **elfelejti négyzetre emelni** $f(x)$-et, vagy (2) az elejéről **lemarad a $\\pi$ szorzó** a végeredményben. Írd fel a képletet mindig az első sorba!`,
  },

  // ── 8. Szimmetria-trükkök páros és páratlan függvényeknél ────
  { type: 'section', title: 'Szimmetria-trükkök páros és páratlan függvényeknél' },
  {
    type: 'rule',
    title: 'Integrálás szimmetrikus [−a; a] intervallumon',
    body: `Ha a határok szimmetrikusak a $0$-ra ($[-a; a]$), és $f$ folytonos ezen az intervallumon, hatalmas számolást spórolhatsz meg a paritással:
1. **Páros függvény** ($f(-x) = f(x)$, pl. $x^2, x^4, \\cos x, \\lvert x \\rvert$): a grafikon tengelyesen szimmetrikus az $y$-tengelyre, így a két fél egyenlő:
$$
\\int_{-a}^{a} f(x)\\,dx = 2 \\int_{0}^{a} f(x)\\,dx.
$$
2. **Páratlan függvény** ($f(-x) = -f(x)$, pl. $x, x^3, x^5, \\sin x$): a grafikon középpontosan szimmetrikus az origóra, így a két fél előjelesen pontosan kioltja egymást:
$$
\\int_{-a}^{a} f(x)\\,dx = 0.
$$

**Tipp polinomokhoz:** szimmetrikus $[-a; a]$ intervallumon minden **páratlan kitevőjű tag** ($x, x^3, x^5, \\dots$) integrálja azonnal $0$, elég csak a páros kitevőjű (és konstans) tagokat integrálni $[0; a]$-n, majd megszorozni $2$-vel!`,
  },
  {
    type: 'figure',
    figure: <SymmetryTrickFigure maxWidth={540} />,
    caption: `Szimmetrikus [−a; a] intervallumon a páros függvény integrálja megduplázható a [0; a] feléről, míg a páratlan függvény integrálja mindig 0.`,
  },
  {
    type: 'tip',
    title: 'Figyelem: a páratlan = 0 trükk csak az előjeles integrálra igaz!',
    body: `Ha a feladat az $f(x) = x^3$ függvény $[-2; 2]$-re vett **határozott integrálját** kéri, az valóban $0$. Ha viszont a görbe és az $x$-tengely által közrezárt **területet** kéri, akkor a két fél nem kioltja, hanem **összeadja** egymást: $T = 2 \\int_0^2 x^3\\,dx = 2 \\cdot 4 = 8$! Mindig olvasd el pontosan, integrált vagy területet kér-e a feladat!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi az $\\int_{-5}^{5} (x^3 - 4x + \\sin x)\\,dx$ határozott integrál értéke?`,
        options: [`$0$`, `$25$`, `$125$`, `$-10$`],
        correct: 0,
        feedback: `Mindhárom tag ($x^3$, $-4x$, $\\sin x$) páratlan függvény, tehát összegük is páratlan. Szimmetrikus $[-5; 5]$ intervallumon minden folytonos páratlan függvény integrálja $0$.`,
      },
      {
        question: `Mekkora annak a forgástestnek a térfogata, amelyet az $f(x) = 2$ konstans függvény $[0; 3]$ szakaszának $x$-tengely körüli megforgatásával kapunk?`,
        options: [`$6\\pi$`, `$12\\pi$`, `$12$`, `$4\\pi$`],
        correct: 1,
        feedback: `$V = \\pi \\int_0^3 2^2\\,dx = \\pi [4x]_0^3 = 12\\pi$. (Geometriailag egy $r = 2$ sugarú, $m = 3$ magasságú henger: $r^2 \\pi m = 4 \\cdot 3 \\cdot \\pi = 12\\pi$.)`,
      },
      {
        question: `Mennyi az $\\int_{-1}^{1} (3x^2 + 5x^3)\\,dx$ értéke?`,
        options: [`$0$`, `$1$`, `$2$`, `$4$`],
        correct: 2,
        feedback: `Az $5x^3$ páratlan tag integrálja $[-1; 1]$-en $0$. A páros $3x^2$ tagra: $2 \\int_0^1 3x^2\\,dx = 2[x^3]_0^1 = 2 \\cdot 1 = 2$.`,
      },
    ],
  },

  // ── 9. Szóbeli érettségi tétel tipp ──────────────────────────
  { type: 'section', title: 'Szóbeli érettségi tétel — hogyan építsd fel a feleleted?' },
  {
    type: 'rule',
    title: 'Az emelt szóbeli integrálszámítás tétel váza',
    body: `Az emelt szóbeli vizsgán az integrálszámítás tétel általában a **határozott integrál fogalmát, a Newton–Leibniz-tételt és a területszámítási alkalmazásokat** kéri. Így építsd fel logikusan:
1. **Primitív függvény és határozatlan integrál:** definíció ($F'(x) = f(x)$), miért van végtelen sok primitív függvény ($+C$ függőleges eltolás), 4–5 alapintegrál fejből.
2. **A határozott integrál szemléletes bevezetése:** görbe alatti terület közelítése téglalapokkal (alsó és felső közelítő összegek / Riemann-összeg), előjeles terület jelentése.
3. **A Newton–Leibniz-tétel kimondása és szemléletes indoklása:** a $T(x) = \\int_a^x f(t)\\,dt$ területfüggvény deriváltja $T'(x) = f(x)$ (mert egy vékony $\\Delta x$ sáv területe kb. $f(x)\\Delta x$), tehát $T(x)$ primitív függvénye $f$-nek, és $T(a) = 0$ miatt $T(b) = F(b) - F(a)$.
4. **Alkalmazások:** előjelváltó görbe teljes területe (bontás a zérushelyeknél), két görbe közötti terület ($\\text{felső} - \\text{alsó}$), és egy konkrét, egyszerű példa (pl. $f(x) = x^2$ a $[0; 1]$-en $\\implies T = \\frac{1}{3}$).`,
  },
  {
    type: 'tip',
    title: 'Szemléletes rajz = biztos pluszpont a szóbelin!',
    body: `A szóbeli feleletnél a táblára rajzold fel a $T(x)$ területfüggvény kis $\\Delta x$ szélességű növekmény-sávját: $\\Delta T \\approx f(x) \\cdot \\Delta x \\implies \\frac{\\Delta T}{\\Delta x} \\approx f(x)$, amiből $\\Delta x \\to 0$ esetén azonnal látszik, hogy $T'(x) = f(x)$. Ez a 30 másodperces gondolatmenet a vizsgabizottság kedvence!`,
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Primitív függvény és határozatlan integrál:** $F'(x) = f(x)$; $\\int f(x)\\,dx = F(x) + C$. Mindig ellenőrizd visszaderiválással!`,
      `**Alapintegrálok:** $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\neq -1$), $\\int \\frac{1}{x}\\,dx = \\ln \\lvert x \\rvert + C$, $\\int e^x\\,dx = e^x + C$, $\\int \\sin x\\,dx = -\\cos x + C$, $\\int \\cos x\\,dx = \\sin x + C$.`,
      `**Linearitás és lineáris belső függvény:** tagonként integrálható, konstans kiemelhető; $\\int f(ax+b)\\,dx = \\frac{1}{a} F(ax+b) + C$. Szorzatot/törtet előbb bonts fel!`,
      `**Newton–Leibniz-tétel:** $\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)$ (mindig felső határ mínusz alsó határ, zárójelekkel!).`,
      `**Területszámítás:** előjelváltó függvénynél bonts a zérushelyeknél és vedd az abszolútértékeket; két görbe között $T = \\int_a^b (\\text{felső} - \\text{alsó})\\,dx$.`,
      `**Forgástest és szimmetria:** $V = \\pi \\int_a^b f^2(x)\\,dx$; $[-a; a]$-n páros függvény integrálja $2\\int_0^a$, páratlané $0$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát, az 5 leggyakoribb érettségi hibát és a 3 teljes pontozásos emelt szintű érettségi feladatot!`,
  },
];
