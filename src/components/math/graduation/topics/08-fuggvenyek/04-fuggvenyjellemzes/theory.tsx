import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BoundednessFigure,
  CharacterizationChecklistFigure,
  ConvexityChordFigure,
  ExtremaPlaceVsValueFigure,
  MonotonicityIntervalsFigure,
  ParityComparisonFigure,
  PeriodicityFigure,
  ZerosAndSignFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.4 Függvények jellemzése – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const fuggvenyjellemzesTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a függvényjellemzés az egyik leggyakoribb és legjobban pontozható feladatcsoport: az **I. részben 2–4 pontos** gyors leolvasási vagy alapfüggvényes kérdésként (zérushely, minimum helye és értéke, értékkészlet), a **II. részben pedig 8–12 pontos** összetett feladat részeként jelenik meg (grafikon ábrázolása és jellemzése, másodfokú vagy abszolútérték-függvény szélsőértéke). A pontvesztés leggyakoribb oka a **szélsőérték helyének és értékének felcserélése**, illetve a **monotonitás $y$-intervallummal történő megadása**.`,
    typicalTasks: [
      'Olvassa le a megadott grafikonról a függvény értelmezési tartományát, értékkészletét, zérushelyeit és maximumának helyét, értékét!',
      'Határozza meg az $f(x) = (x - 3)^2 - 4$ függvény zérushelyeit, minimumának helyét és értékét, valamint monotonitási intervallumait!',
      'Adja meg a $g(x) = -|x + 2| + 5$ függvény értékkészletét, $y$-tengelymetszetét és a szélsőértékét!',
      'Mely $x$ értékek esetén veszi fel az $h(x) = 2x^2 - 8x + 6$ függvény a legkisebb értékét, és mennyi ez az érték?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű 6 tulajdonság mellett vizsgálni és **indokolni** kell a **paritást** (az értelmezési tartomány szimmetriájával együtt!), a **periodicitást** (legkisebb pozitív periódus $T$), a **korlátosságot** (alsó/felső korlát, minimum/maximum nélkül is!) és a **konvexitást**. A szóbeli és az írásbeli II. részben is gyakori a **teljes indokolt függvényjellemzés**, valamint a paraméteres vagy összetett függvények tulajdonságainak algebrai bizonyítása.`,
    typicalTasks: [
      'Vizsgálja meg paritás szempontjából az $f(x) = x^3 - 4x$, $g(x) = \\dfrac{x^2 + 1}{|x|}$ és $h(x) = x^2$ ($x \\in [-1; 3]$) függvényeket!',
      'Határozza meg az $f(x) = 3\\sin(2x) - 1$ függvény értékkészletét, korlátosságát, legkisebb pozitív periódusát és maximumhelyeit!',
      'Igazolja, hogy a $g(x) = \\dfrac{4}{x^2 + 2}$ függvény korlátos a valós számok halmazán, és adja meg a legkisebb felső és legnagyobb alsó korlátját!',
      'Jellemezze teljeskörűen az $f(x) = \\log_2(x - 1) + 2$ függvényt (értelmezési tartomány, értékkészlet, zérushely, monotonitás, korlátosság, konvexitás)!',
    ],
  },
  {
    type: 'text',
    body: `Egy függvény **jellemzése** azt jelenti, hogy rendszerezetten összefoglaljuk a legfontosabb tulajdonságait: hol értelmezett, milyen értékeket vesz fel, hol metszi a tengelyeket, merre növekszik vagy csökken, hol vannak a csúcspontjai — emelt szinten pedig a szimmetriáját, ismétlődését, korlátait és görbületét is.`,
  },

  // ── 1. Értelmezési tartomány és értékkészlet leolvasása ──
  { type: 'section', title: 'Értelmezési tartomány és értékkészlet leolvasása' },
  {
    type: 'definition',
    term: 'Értelmezési tartomány és értékkészlet',
    body: `Egy $f$ valós függvény **értelmezési tartománya ($D_f$)** azon $x \\in \\mathbb{R}$ számok halmaza, amelyekhez a függvény értéket rendel. **Értékkészlete ($R_f$)** a ténylegesen felvett $y = f(x)$ függvényértékek halmaza:

$$
D_f = \\{x \\in \\mathbb{R} : f(x) \\text{ létezik}\\}, \\qquad R_f = \\{f(x) : x \\in D_f\\}
$$`,
  },
  {
    type: 'rule',
    title: 'Grafikonról történő leolvasás (vetítés a tengelyekre)',
    body: `Ha a függvény grafikonját látod a koordinátarendszerben:

- **$D_f$ (értelmezési tartomány):** vetítsd a teljes grafikont merőlegesen az **$x$-tengelyre**! Balról jobbra olvasd le az intervallumokat.
- **$R_f$ (értékkészlet):** vetítsd a teljes grafikont merőlegesen az **$y$-tengelyre**! Alulról felfelé olvasd le az intervallumokat.
- **Végpontok:** a **teli karika ($\\bullet$)** azt jelenti, hogy a végpont **beletartozik** (zárt szögletes zárójel: $[\\dots]$); az **üres karika ($\\circ$)** azt jelenti, hogy **nem tartozik bele** (nyílt zárójel: $]\\dots[$ vagy $(\\dots)$).`,
  },
  {
    type: 'tip',
    title: 'Mindig balról jobbra és alulról felfelé írd az intervallumot!',
    body: `Az intervallum bal oldali végpontja **mindig a kisebb**, a jobb oldali a nagyobb szám! Tehát $[-3; 5]$ helyes, de $[5; -3]$ hibás. Ha a grafikon a kép szélén nyíl nélkül, folytonosan kifut (pl. egy teljes parabola), akkor $\\pm\\infty$ felé nyílt intervallumot használunk: $(-\\infty; +\\infty) = \\mathbb{R}$.`,
  },

  // ── 2. Zérushely, tengelymetszet és előjelvizsgálat ──
  { type: 'section', title: 'Zérushely, tengelymetszet és előjelvizsgálat' },
  {
    type: 'definition',
    term: 'Zérushely és y-tengelymetszet',
    body: `Az $f$ függvény **zérushelye** az az $x_0 \\in D_f$ **szám**, amelyre $f(x_0) = 0$. Grafikusan a zérushelyek a grafikon és az $x$-tengely metszéspontjainak az **$x$-koordinátái**.

A grafikon **$y$-tengelymetszete** (ha $0 \\in D_f$) a $(0; f(0))$ **pont** (értéke az $f(0)$ szám). Egy függvénynek **legfeljebb egy** $y$-tengelymetszete lehet, zérushelye viszont lehet nulla, egy, több vagy akár végtelen sok is.`,
  },
  {
    type: 'rule',
    title: 'Zérushely, y-tengelymetszet és előjel meghatározása',
    body: `1. **Zérushely:** oldd meg az $f(x) = 0$ egyenletet a $D_f$ halmazon! Minden megoldásnál ellenőrizd, hogy $x_0 \\in D_f$.
2. **$y$-tengelymetszet:** helyettesíts $x = 0$-t a képletbe (ha $0 \\in D_f$), és add meg az $f(0)$ értéket, ill. a $(0; f(0))$ pontot.
3. **Előjelvizsgálat:** keresd meg, mely $x$-ekre $f(x) > 0$ (a grafikon az $x$-tengely **fölött** van) és mely $x$-ekre $f(x) < 0$ (a grafikon az $x$-tengely **alatt** van). Folytonos függvény csak zérushelyben válthat előjelet (szakadási helyen, pl. $1/x$-nél $x = 0$-nál is válthat!).`,
  },
  {
    type: 'figure',
    figure: <ZerosAndSignFigure />,
    caption: 'A zérushelyek az x-tengelyen leolvasott x-értékek (x = −2, 1, 3), közöttük a függvény előjele állandó; az y-tengelymetszet a (0; 2) pont.',
  },
  {
    type: 'tip',
    title: 'Zérushely = SZÁM, nem pont!',
    body: `Az érettségin gyakran külön pont jár a pontos megfogalmazásért: a zérushely $x = 3$ (szám), míg az $x$-tengellyel való metszéspont a $(3; 0)$ pont. Ha csak a zérushelyet kérik, ne $(3; 0)$-t írj, hanem $x = 3$-at!`,
  },

  // ── 3. Monotonitás: növekedés, csökkenés, állandóság ──
  { type: 'section', title: 'Monotonitás: növekedés, csökkenés, állandóság' },
  {
    type: 'definition',
    term: 'Szigorúan monoton és monoton függvény',
    body: `Legyen $I \\subseteq D_f$ egy intervallum. Az $f$ függvény az $I$ intervallumon:

- **szigorúan monoton növekvő**, ha bármely $x_1, x_2 \\in I$, $x_1 < x_2$ esetén $f(x_1) < f(x_2)$;
- **monoton növekvő**, ha bármely $x_1 < x_2$ esetén $f(x_1) \\le f(x_2)$ (lehet vízszintes szakasza is);
- **szigorúan monoton csökkenő**, ha bármely $x_1 < x_2$ esetén $f(x_1) > f(x_2)$;
- **monoton csökkenő**, ha bármely $x_1 < x_2$ esetén $f(x_1) \\ge f(x_2)$;
- **konstans (állandó)**, ha minden $x_1, x_2 \\in I$ esetén $f(x_1) = f(x_2)$.`,
  },
  {
    type: 'figure',
    figure: <MonotonicityIntervalsFigure />,
    caption: 'A monotonitást mindig az x-tengelyről leolvasott intervallumokon adjuk meg, balról jobbra haladva.',
  },
  {
    type: 'rule',
    title: 'Két kulcsszabály a monotonitás megadásához',
    body: `1. **Mindig $x$-intervallumot adj meg!** Nem azt írjuk le, hogy honnan hová megy az $y$, hanem hogy **mely $x$-ek esetén** növekszik vagy csökken a függvény.
2. **Különálló ágakat SOHA ne vonj össze unióval!** Például az $f(x) = \\dfrac{1}{x}$ függvény **külön-külön** szigorúan csökkenő a $(-\\infty; 0)$ és a $(0; +\\infty)$ intervallumon, de **NEM** csökkenő a $(-\\infty; 0) \\cup (0; +\\infty)$ halmazon, mert például $x_1 = -1 < 1 = x_2$, mégis $f(-1) = -1 < 1 = f(1)$!
3. **Végpontok bevétele:** ha a függvény folytonos egy szélsőértékhelyen (pl. $f(x) = x^2$ a $0$-ban), akkor a $0$-t nyugodtan belevehetjük mindkét szomszédos zárt intervallumba: $(-\\infty; 0]$-n szigorúan csökkenő, $[0; +\\infty)$-en szigorúan növekvő.`,
  },
  {
    type: 'tip',
    title: 'Az unió-csapda: pontosvesszőt vagy „és” szót használj!',
    body: `Ha egy függvény két külön intervallumon is szigorúan csökkenő (mint $1/x$ vagy $\\operatorname{ctg} x$), akkor így írd le: „szigorúan csökkenő a $(-\\infty; 0)$ intervallumon **és** a $(0; +\\infty)$ intervallumon” — **soha** ne írj $\\cup$ jelet közéjük!`,
  },

  // ── 1. Gyors önellenőrzés (közös, 3 kérdés) ──
  {
    type: 'check',
    questions: [
      {
        question: 'Mi az $f(x) = 2x - 6$ függvény zérushelye és $y$-tengelymetszete?',
        options: [
          'Zérushely: $x = 3$; $y$-tengelymetszet: $(0; -6)$',
          'Zérushely: $x = -6$; $y$-tengelymetszet: $(3; 0)$',
          'Zérushely: $x = -3$; $y$-tengelymetszet: $(0; 6)$',
          'Zérushely: $(3; 0)$; $y$-tengelymetszet: $y = 3$',
        ],
        correct: 0,
        feedback: 'Zérushely: $2x - 6 = 0 \\Rightarrow x = 3$. $y$-tengelymetszet: $f(0) = 2 \\cdot 0 - 6 = -6$, tehát a $(0; -6)$ pont.',
      },
      {
        question: 'Az $f(x) = \\dfrac{1}{x}$ függvény monotonitásáról melyik állítás **IGAZ**?',
        options: [
          'Szigorúan csökkenő a teljes $\\mathbb{R} \\setminus \\{0\\}$ halmazon.',
          'Külön-külön szigorúan csökkenő a $(-\\infty; 0)$ és a $(0; +\\infty)$ intervallumon.',
          'A $(-\\infty; 0)$ intervallumon növekvő, a $(0; +\\infty)$ intervallumon csökkenő.',
          'Mindenhol monoton növekvő, mert $f(-1) < f(1)$.',
        ],
        correct: 1,
        feedback: 'Mivel $-1 < 1$, de $f(-1) = -1 < 1 = f(1)$, az egész $\\mathbb{R} \\setminus \\{0\\}$-n nem csökkenő — csak külön-külön a két ágon!',
      },
      {
        question: 'Egy függvény grafikonja a $[-2; 4]$ intervallumon az $(-2; 5)$ pontból egyenesen a $(4; -1)$ pontba halad. Mely intervallumon szigorúan csökkenő?',
        options: [
          '$[-1; 5]$',
          '$[5; -1]$',
          '$[-2; 4]$',
          '$[-2; 5]$',
        ],
        correct: 2,
        feedback: 'A monotonitást mindig az $x$-intervallumon adjuk meg: az $x$ értékek $-2$-től $4$-ig futnak, tehát $[-2; 4]$.',
      },
    ],
  },

  // ── 4. Szélsőérték: helye és értéke, lokális és globális ──
  { type: 'section', title: 'Szélsőérték: helye és értéke, lokális és globális' },
  {
    type: 'definition',
    term: 'Globális és lokális szélsőérték',
    body: `Egy $f$ függvénynek az $x_0 \\in D_f$ helyen:

- **globális (abszolút) maximuma** van, ha minden $x \\in D_f$ esetén $f(x) \\le f(x_0)$;
- **globális (abszolút) minimuma** van, ha minden $x \\in D_f$ esetén $f(x) \\ge f(x_0)$;
- **lokális (helyi) maximuma / minimuma** van, ha létezik $x_0$-nak olyan kis környezete, amelyen belül $f(x_0)$ a legnagyobb / legkisebb függvényérték.

Mindkét esetben **$x_0$ a szélsőérték helye**, és **$f(x_0)$ a szélsőérték értéke**!`,
  },
  {
    type: 'figure',
    figure: <ExtremaPlaceVsValueFigure />,
    caption: 'A szélsőérték helye az x-tengelyen (x₀), az értéke az y-tengelyen (f(x₀)) olvasható le. Zárt végponton is lehet globális szélsőérték!',
  },
  {
    type: 'rule',
    title: 'Szélsőérték-keresés képletből (középszintű eszközök)',
    body: `Középszinten a leggyakoribb függvények szélsőértékét **teljes négyzetté alakítással** vagy az **abszolútérték / négyzetgyök nemnegativitásával** határozzuk meg:

- **Másodfokú függvény:** $f(x) = a(x - u)^2 + v$.
  - Ha $a > 0$: globális **minimum**, helye $x = u$, értéke $v$.
  - Ha $a < 0$: globális **maximum**, helye $x = u$, értéke $v$.
- **Abszolútérték-függvény:** $f(x) = a|x - u| + v$ — ugyanúgy a csúcspontban ($x = u$) van a szélsőérték, értéke $v$.
- **Négyzetgyök-függvény:** $f(x) = \\sqrt{x - u} + v$ — mivel $\\sqrt{x - u} \\ge 0$, globális minimuma a kezdőpontban ($x = u$) van, értéke $v$.
- **Nincs szélsőértéke** a teljes $\\mathbb{R}$-en (ill. saját $D_f$-jén): $mx + b$ ($m \\ne 0$), $x^3$, $\\dfrac{1}{x}$, $a^x$, $\\log_a x$.`,
  },
  {
    type: 'tip',
    title: 'Hogyan ne keverd össze a helyet és az értéket?',
    body: `Emlékezz a két kérdőszóra: **HOL?** $\\to$ **hely** ($x$-koordináta, merre van a tengelyen); **MENNYI?** $\\to$ **érték** ($y$-koordináta, milyen magasra ér a görbe). A legbiztosabb, ha az érettségin mindig két külön sorban vagy pontos megnevezéssel írod ki: „minimumának helye $x = 3$, értéke $-4$”.`,
  },

  // ── 5. Alapfüggvények jellemzése középszinten ──
  { type: 'section', title: 'Alapfüggvények jellemzése középszinten' },
  {
    type: 'rule',
    title: 'Alapfüggvények gyors áttekintése',
    body: `Az alábbi 6 alapfüggvény tulajdonságait érdemes fejből tudni, mert a transzformált függvények jellemzése ezekre épül:

| Függvény | $D_f$ | $R_f$ | Zérushely | Monotonitás | Szélsőérték |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $f(x) = mx + b$ ($m > 0$) | $\\mathbb{R}$ | $\\mathbb{R}$ | $x = -\\frac{b}{m}$ | szig. növő ($\\mathbb{R}$) | nincs |
| $f(x) = x^2$ | $\\mathbb{R}$ | $[0; +\\infty)$ | $x = 0$ | $(-\\infty; 0]$ ↘, $[0; +\\infty)$ ↗ | min: hely $0$, érték $0$ |
| $f(x) = \\lvert x \\rvert$ | $\\mathbb{R}$ | $[0; +\\infty)$ | $x = 0$ | $(-\\infty; 0]$ ↘, $[0; +\\infty)$ ↗ | min: hely $0$, érték $0$ |
| $f(x) = \\sqrt{x}$ | $[0; +\\infty)$ | $[0; +\\infty)$ | $x = 0$ | szig. növő ($[0; +\\infty)$) | min: hely $0$, érték $0$ |
| $f(x) = \\dfrac{1}{x}$ | $\\mathbb{R} \\setminus \\{0\\}$ | $\\mathbb{R} \\setminus \\{0\\}$ | nincs | $(-\\infty; 0)$ ↘ és $(0; +\\infty)$ ↘ | nincs |
| $f(x) = 2^x$ | $\\mathbb{R}$ | $(0; +\\infty)$ | nincs | szig. növő ($\\mathbb{R}$) | nincs |
| $f(x) = \\log_2 x$ | $(0; +\\infty)$ | $\\mathbb{R}$ | $x = 1$ | szig. növő ($(0; +\\infty)$) | nincs |`,
  },
  {
    type: 'text',
    body: `Figyeld meg a **csökkenő bázisú** exponenciális és logaritmusfüggvényeket is: ha $0 < a < 1$ (pl. $f(x) = \\left(\\dfrac{1}{2}\\right)^x$ vagy $g(x) = \\log_{0{,}5} x$), akkor az értelmezési tartomány és az értékkészlet változatlan marad, de a függvény **szigorúan monoton csökkenő** lesz!`,
  },

  // ── 6. Teljes függvényjellemzés lépésről lépésre ──
  { type: 'section', title: 'Teljes függvényjellemzés lépésről lépésre' },
  {
    type: 'figure',
    figure: <CharacterizationChecklistFigure />,
    caption: 'A függvényjellemzés 6 középszintű alaptulajdonsága és a 4 emelt szintű kiegészítés.',
  },
  {
    type: 'rule',
    title: 'A 6 lépéses jellemzési recept (középszint)',
    body: `Bármely függvény jellemzésekor haladj ebben a fix sorrendben — így egyetlen pontot érő tulajdonság sem marad ki:

1. **Értelmezési tartomány ($D_f$):** nevező $\\ne 0$, négyzetgyök alatt $\\ge 0$, logaritmus argumentuma $> 0$, vagy a feladatban megadott korlátozás.
2. **Értékkészlet ($R_f$):** grafikonról vagy a szélsőérték + viselkedés alapján.
3. **Zérushely és $y$-tengelymetszet:** $f(x) = 0$ megoldása ($D_f$-ben!) és $f(0)$ kiszámítása.
4. **Előjelvizsgálat:** hol $f(x) > 0$ és hol $f(x) < 0$?
5. **Monotonitás:** növekvő / csökkenő / konstans $x$-intervallumok (külön ágaknál unió nélkül!).
6. **Szélsőérték:** van-e minimum / maximum; ha igen, pontosan **hol** ($x_0$) és **mennyi** ($f(x_0)$)?`,
  },

  // ── 2. Gyors önellenőrzés (közös, 3 kérdés) ──
  {
    type: 'check',
    questions: [
      {
        question: 'Mi az $f(x) = -2(x + 1)^2 + 7$ függvény szélsőértékének típusa, helye és értéke?',
        options: [
          'Minimum, helye $x = -1$, értéke $7$',
          'Maximum, helye $x = 1$, értéke $7$',
          'Maximum, helye $x = -1$, értéke $7$',
          'Maximum, helye $x = 7$, értéke $-1$',
        ],
        correct: 2,
        feedback: 'Mivel $-2(x + 1)^2 \\le 0$, a függvénynek globális **maximuma** van ott, ahol $x + 1 = 0 \\Rightarrow x = -1$, és a maximum értéke $f(-1) = 7$.',
      },
      {
        question: 'Melyik függvénynek van globális minimuma a teljes értelmezési tartományán?',
        options: [
          '$f(x) = 3^x$',
          '$g(x) = \\log_3 x$',
          '$h(x) = \\sqrt{x - 4} + 2$',
          '$k(x) = -|x| + 5$',
        ],
        correct: 2,
        feedback: 'A $h(x) = \\sqrt{x - 4} + 2$ függvény $D_h = [4; +\\infty)$ halmazon $\\ge 2$, minimuma $x = 4$-nél van, értéke $2$. A $3^x$-nek nincs minimuma (a $0$-t sosem éri el!), $-|x|+5$-nek maximuma van.',
      },
      {
        question: 'Mi a $g(x) = |x - 5| - 3$ függvény értékkészlete?',
        options: [
          '$[-3; +\\infty)$',
          '$[5; +\\infty)$',
          '$[-5; +\\infty)$',
          '$(-\\infty; -3]$',
        ],
        correct: 0,
        feedback: 'Mivel $|x - 5| \\ge 0$, ezért $|x - 5| - 3 \\ge -3$, és minden $-3$-nál nem kisebb értéket felvesz: $R_g = [-3; +\\infty)$.',
      },
    ],
  },

  // ── 7. EMELT: Paritás: páros és páratlan függvények ──
  { type: 'section', levels: EMELT, title: 'Paritás: páros és páratlan függvények' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Páros és páratlan függvény',
    body: `Az $f$ függvény:

- **páros**, ha értelmezési tartománya **szimmetrikus az origóra** (vagyis minden $x \\in D_f$-re $-x \\in D_f$ is teljesül), **ÉS** minden $x \\in D_f$ esetén:
$$
f(-x) = f(x)
$$
- **páratlan**, ha értelmezési tartománya **szimmetrikus az origóra**, **ÉS** minden $x \\in D_f$ esetén:
$$
f(-x) = -f(x)
$$

Grafikusan a páros függvény grafikonja az **$y$-tengelyre**, a páratlan függvény grafikonja az **origóra** szimmetrikus.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ParityComparisonFigure />,
    caption: 'Páros függvény y-tengelyre, páratlan függvény origóra szimmetrikus. Nem szimmetrikus értelmezési tartomány esetén egyik sem!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paritásvizsgálat 3 lépésben (emelt szintű bizonyítás)',
    body: `1. **Szimmetria-ellenőrzés ($D_f$):** először MINDIG vizsgáld meg, hogy $x \\in D_f \\Rightarrow -x \\in D_f$ teljesül-e! Ha nem (pl. $D_f = [-1; 2]$ vagy $D_f = [0; +\\infty)$), a függvény **sem nem páros, sem nem páratlan** — további számolás nem is kell!
2. **$f(-x)$ kiszámítása:** helyettesíts $-x$-et minden $x$ helyére, és egyszerűsíts!
   - Ha $f(-x) = f(x)$ minden $x \\in D_f$-re $\\to$ **páros**.
   - Ha $f(-x) = -f(x)$ minden $x \\in D_f$-re $\\to$ **páratlan**.
3. **Cáfolat ellenpéldával:** ha se nem páros, se nem páratlan, a legegyszerűbb **egy konkrét számpárral** ($x$ és $-x$) cáfolni (pl. $f(1)$ és $f(-1)$ összehasonlításával)!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A 0 hely és a különleges zérusfüggvény',
    body: `Ha egy **páratlan** függvény értelmezve van a $0$-ban ($0 \\in D_f$), akkor kötelezően $f(0) = 0$ (mert $f(-0) = -f(0) \\Rightarrow 2f(0) = 0$). A konstans nulla függvény ($f(x) = 0$ szimmetrikus $D_f$-en) az **egyetlen** olyan függvény, amely egyszerre páros és páratlan is!`,
  },

  // ── 8. EMELT: Periodicitás és legkisebb pozitív periódus ──
  { type: 'section', levels: EMELT, title: 'Periodicitás és legkisebb pozitív periódus' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Periodikus függvény és periódus',
    body: `Az $f$ függvény **periodikus**, ha létezik olyan $T > 0$ valós szám (a függvény egy **periódusa**), amelyre minden $x \\in D_f$ esetén $x \\pm T \\in D_f$ és:

$$
f(x + T) = f(x)
$$

Ha a pozitív periódusok között van **legkisebb**, azt **legkisebb pozitív periódusnak** (vagy alap-periódusnak) nevezzük.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PeriodicityFigure />,
    caption: 'A sin x függvény legkisebb pozitív periódusa T = 2π. Minden k · 2π (k ∈ ℤ⁺) szintén periódusa.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Alapvető periodikus függvények és az f(cx) szabály',
    body: `- $\\sin x$ és $\\cos x$: legkisebb pozitív periódusuk $T = 2\\pi$.
- $\\operatorname{tg} x$ és $\\operatorname{ctg} x$: legkisebb pozitív periódusuk $T = \\pi$.
- **Törtrész-függvény** ($\\{x\\} = x - \\lfloor x \\rfloor$): legkisebb pozitív periódusa $T = 1$.
- **Konstans függvény** ($f(x) = c$): periodikus (minden $T > 0$ periódusa), de **nincs legkisebb pozitív periódusa**!
- **Skálázás szabálya:** ha $f$ legkisebb pozitív periódusa $T$, akkor a $g(x) = A \\cdot f(c \\cdot x + d) + e$ ($A, c \\ne 0$) függvény legkisebb pozitív periódusa:

$$
T_g = \\frac{T}{|c|}
$$

Például $\\sin(3x)$ periódusa $\\dfrac{2\\pi}{3}$, $\\operatorname{tg}\\left(\\dfrac{x}{2}\\right)$ periódusa $\\dfrac{\\pi}{1/2} = 2\\pi$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Abszolútérték és négyzet megfelezheti a periódusát!',
    body: `Vigyázz a $|\\sin x|$ és $\\sin^2 x$ típusú függvényekkel! Mivel $\\sin(x + \\pi) = -\\sin x$, ezért $|\\sin(x + \\pi)| = |-\\sin x| = |\\sin x|$, így $|\\sin x|$ és $\\sin^2 x$ legkisebb pozitív periódusa nem $2\\pi$, hanem csak **$\\pi$**!`,
  },

  // ── 3. Gyors önellenőrzés (emelt, 3 kérdés) ──
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Melyik állítás igaz az $f(x) = x^2$ függvényre, ha értelmezési tartománya $D_f = [-2; 3]$?',
        options: [
          'Páros függvény, mert $(-x)^2 = x^2$.',
          'Páratlan függvény.',
          'Sem nem páros, sem nem páratlan, mert $D_f$ nem szimmetrikus az origóra.',
          'Csak a $[-2; 2]$ szakaszon nem páros.',
        ],
        correct: 2,
        feedback: 'Mivel $3 \\in D_f$, de $-3 \\notin D_f$, az értelmezési tartomány nem szimmetrikus az origóra, így a függvény sem nem páros, sem nem páratlan.',
      },
      {
        question: 'Mi a $g(x) = 5\\cos(4x - 1) + 2$ függvény legkisebb pozitív periódusa?',
        options: [
          '$2\\pi$',
          '$\\dfrac{\\pi}{2}$',
          '$8\\pi$',
          '$\\dfrac{\\pi}{4}$',
        ],
        correct: 1,
        feedback: 'A $\\cos x$ periódusa $2\\pi$, a $c = 4$ szorzó ezt elosztja $4$-gyel: $T = \\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$. A függőleges nyújtás ($5$) és eltolások ($-1, +2$) nem változtatják a periódust.',
      },
      {
        question: 'Az alábbiak közül melyik függvény **páratlan** a saját legbővebb értelmezési tartományán?',
        options: [
          '$f(x) = x^3 + 1$',
          '$g(x) = \\dfrac{\\sin x}{x}$',
          '$h(x) = x \\cdot |x|$',
          '$k(x) = \\cos x$',
        ],
        correct: 2,
        feedback: '$h(-x) = (-x) \\cdot |-x| = -x|x| = -h(x)$ és $D_h = \\mathbb{R}$ szimmetrikus, tehát páratlan. ($g$ páros, $k$ páros, $f$ egyik sem, mert $f(0) = 1 \\ne 0$.)',
      },
    ],
  },

  // ── 9. EMELT: Korlátosság: alsó és felső korlát ──
  { type: 'section', levels: EMELT, title: 'Korlátosság: alsó és felső korlát' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Alulról korlátos, felülről korlátos és korlátos függvény',
    body: `Az $f$ függvény:

- **alulról korlátos**, ha létezik olyan $k \\in \\mathbb{R}$ szám (alsó korlát), hogy minden $x \\in D_f$ esetén $f(x) \\ge k$;
- **felülről korlátos**, ha létezik olyan $K \\in \\mathbb{R}$ szám (felső korlát), hogy minden $x \\in D_f$ esetén $f(x) \\le K$;
- **korlátos**, ha alulról **és** felülről is korlátos (egyenértékűen: létezik $M \\ge 0$, amelyre $|f(x)| \\le M$ minden $x \\in D_f$-re).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BoundednessFigure />,
    caption: 'Balra: alulról korlátos parabola (nincs felső korlát). Jobbra: két oldalról korlátos függvény (k = 0 alsó korlát, bár 0-t sosem veszi fel!).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Korlátosság és szélsőérték kapcsolata',
    body: `- Ha egy függvénynek van globális **minimuma**, akkor biztosan **alulról korlátos** (a minimumérték a **legnagyobb alsó korlát**, azaz $\\inf f$).
- **Fordítva NEM mindig igaz!** Egy függvény lehet alulról korlátos úgy is, hogy **nincs minimuma** — tipikus példák: $f(x) = 2^x$ ($2^x > 0$, tehát $k = 0$ alsó korlát, de minimum nincs), illetve $g(x) = \\dfrac{2}{1 + x^2}$ ($0 < g(x) \\le 2$: korlátos, maximuma $2$, de minimuma nincs!).
- Ha $k$ alsó korlát, akkor minden $k$-nál **kisebb** szám is alsó korlát. Ha $K$ felső korlát, akkor minden $K$-nál **nagyobb** szám is felső korlát.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Hogyan igazold gyorsan a korlátosságot?',
    body: `Használj ismert egyenlőtlenségeket: $x^2 \\ge 0$, $|x| \\ge 0$, $-1 \\le \\sin x \\le 1$, $a^x > 0$! Például $\\dfrac{4}{x^2 + 2}$-nél: mivel $x^2 \\ge 0$, ezért $x^2 + 2 \\ge 2 > 0$, amiből $0 < \\dfrac{4}{x^2 + 2} \\le \\dfrac{4}{2} = 2$. Egyetlen sorból megvan mindkét korlát!`,
  },

  // ── 10. EMELT: Konvexitás és konkávitás ──
  { type: 'section', levels: EMELT, title: 'Konvexitás és konkávitás' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Alulról konvex és alulról konkáv függvény',
    body: `Az $f$ függvény az $I \\subseteq D_f$ intervallumon:

- **alulról konvex** (röviden: konvex), ha grafikonjának bármely két pontját összekötő **húr a görbe fölött** (vagy azon) halad — szemléletesen „felfelé nyitott, mosolyog” ($\\cup$);
- **alulról konkáv** (röviden: konkáv), ha bármely két pontját összekötő **húr a görbe alatt** (vagy azon) halad — szemléletesen „lefelé nyitott, szomorú” ($\\cap$).

Szigorú konvexitás esetén a húr belső pontjai szigorúan a görbe fölött (konkávnál alatta) vannak.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ConvexityChordFigure />,
    caption: 'Konvex függvénynél a húr a görbe fölött, konkáv függvénynél a görbe alatt halad.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Alapfüggvények konvexitása és a transzformációk hatása',
    body: `- **Konvex ($\\cup$):** $x^2$, $|x|$, $a^x$ ($a > 0, a \\ne 1$), $\\dfrac{1}{x}$ a $(0; +\\infty)$ ágon, $x^3$ a $[0; +\\infty)$ ágon.
- **Konkáv ($\\cap$):** $-x^2$, $-|x|$, $\\sqrt{x}$, $\\log_a x$ ($a > 1$), $\\dfrac{1}{x}$ a $(-\\infty; 0)$ ágon, $x^3$ a $(-\\infty; 0]$ ágon.
- **Lineáris függvény ($mx + b$):** egyszerre konvex és konkáv is (de egyik sem szigorúan), mert a húr egybeesik a grafikonnal.
- **Tükrözés az $x$-tengelyre ($-f(x)$):** megfordítja a konvexitást (konvexből konkáv lesz, és fordítva). Eltolás és pozitív számmal való szorzás nem változtatja meg!
- **Inflexiós pont:** az a pont, ahol a függvény konvexitása átvált (pl. $x^3$-nál és $\\sin x$-nél az origó).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kapcsolat a deriválttal (Analízis előretekintés)',
    body: `Ha már tanultad a deriválást (10. témakör): kétszer differenciálható függvénynél $f''(x) > 0 \\Rightarrow$ szigorúan konvex, $f''(x) < 0 \\Rightarrow$ szigorúan konkáv. Emelt érettségin azonban az alapfüggvényeknél a transzformációkra hivatkozva deriválás nélkül is elfogadott az indoklás!`,
  },

  // ── 11. EMELT: Teljes indokolt függvényjellemzés emelt szinten ──
  { type: 'section', levels: EMELT, title: 'Teljes indokolt függvényjellemzés emelt szinten' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Mit jelent az „indoklással” elvárás az emelt érettségin?',
    body: `Emelt szinten egy puszta kijelentés (pl. „páratlan” vagy „alulról korlátos”) gyakran csak fél pontot ér; a teljes pontszámhoz **rövid, pontos indoklás** kell:

- **Értelmezési tartomány:** írd fel a feltételeket (pl. $x - 1 > 0 \\Rightarrow x > 1$).
- **Zérushely:** oldd meg az $f(x) = 0$ egyenletet lépésenként.
- **Monotonitás:** hivatkozz az alapfüggvényre és a transzformációkra (vagy két $x_1 < x_2$ értékre, ill. az első derivált előjelére).
- **Paritás:** először $D_f$ szimmetriája, majd $f(-x)$ kiszámítása (vagy ellenpélda!).
- **Periodicitás:** $T = T_{\\text{alap}} / |c|$ megadása, vagy annak indoklása, miért nem periodikus (pl. szigorúan monoton függvény **soha** nem lehet periodikus!).
- **Korlátosság:** írj fel egy konkrét egyenlőtlenséget ($k \\le f(x) \\le K$), vagy hivatkozz $R_f$-re!
- **Konvexitás:** hivatkozz az alapfüggvény konvexitására és az előjelre/tükrözésre (vagy $f''$-re).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szigorúan monoton függvény SOHA nem periodikus!',
    body: `Ez az egyik leggyorsabb, 100%-osan elfogadott emelt szintű indoklás: ha egy függvény szigorúan monoton (pl. $2^x$, $\\log_2 x$, $x^3 + x$), akkor nem vehet fel kétszer ugyanakkora értéket, tehát biztosan **nem periodikus**!`,
  },

  // ── 4. Gyors önellenőrzés (emelt, 4 kérdés) ──
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Melyik állítás igaz az $f(x) = 3 - 2^{-x}$ függvény korlátosságára a $\\mathbb{R}$ halmazon?',
        options: [
          'Korlátos, mert $0 < 2^{-x} < 3$.',
          'Felülről korlátos (pl. $K = 3$), alulról nem korlátos.',
          'Alulról korlátos ($k = 3$), felülről nem korlátos.',
          'Sem alulról, sem felülről nem korlátos.',
        ],
        correct: 1,
        feedback: 'Mivel $2^{-x} > 0$, ezért $-2^{-x} < 0$, így $3 - 2^{-x} < 3$. Felső korlát $K = 3$ (de nincs maximuma!), és $x \\to -\\infty$ esetén $f(x) \\to -\\infty$, tehát alulról nem korlátos.',
      },
      {
        question: 'Melyik függvény szigorúan **konkáv** ($\\cap$) a teljes értelmezési tartományán?',
        options: [
          '$f(x) = 2^x$',
          '$g(x) = |x - 3|$',
          '$h(x) = \\log_2(x + 1)$',
          '$k(x) = \\log_{0{,}5}(x + 1)$',
        ],
        correct: 2,
        feedback: 'Az $a > 1$ alapú logaritmusfüggvény ($\\log_2(x + 1)$) a teljes $(-1; +\\infty)$ értelmezési tartományán szigorúan alulról konkáv. (A $0 < a < 1$ alapú $\\log_{0{,}5}$ konvex!)',
      },
      {
        question: 'Miért igaz, hogy az $f(x) = \\dfrac{5}{x^2 + 1}$ függvény korlátos, de nincs minimuma?',
        options: [
          'Mert $0 < f(x) \\le 5$, a $0$ alsó korlátot sosem éri el, de tetszőlegesen megközelíti.',
          'Mert $x = 0$-ban nincs értelmezve.',
          'Mert negatív értékeket is felvesz.',
          'Mert páratlan függvény.',
        ],
        correct: 0,
        feedback: '$x^2 + 1 \\ge 1 > 0 \\Rightarrow 0 < \\dfrac{5}{x^2 + 1} \\le 5$. Maximuma van ($5$, az $x = 0$ helyen), alulról korlátos ($k = 0$), de pozitív marad és $x \\to \\pm\\infty$-re $0$-hoz tart, így nincs minimuma.',
      },
      {
        question: 'Melyik függvény **egyszerre** páros, periodikus és korlátos a $\\mathbb{R}$ halmazon?',
        options: [
          '$f(x) = \\sin x$',
          '$g(x) = \\cos(2x) + 1$',
          '$h(x) = \\operatorname{tg} x$',
          '$k(x) = x^2$',
        ],
        correct: 1,
        feedback: '$g(-x) = \\cos(-2x) + 1 = \\cos(2x) + 1 = g(x)$ (páros), periódusa $T = \\pi$ (periodikus), és $0 \\le g(x) \\le 2$ (korlátos).',
      },
    ],
  },

  // ── Összefoglaló kártyák ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Értelmezési tartomány ($D_f$) és értékkészlet ($R_f$):** $D_f$-et az $x$-tengelyre, $R_f$-et az $y$-tengelyre vetítve olvassuk le; teli pont $\\to$ zárt $[\\dots]$, üres pont $\\to$ nyílt $(\\dots)$.',
      '**Zérushely vs. $y$-tengelymetszet:** a zérushely az $f(x) = 0$ megoldása (**szám!**), az $y$-tengelymetszet a $(0; f(0))$ **pont**.',
      '**Előjelvizsgálat:** $f(x) > 0$ az $x$-tengely fölött, $f(x) < 0$ az $x$-tengely alatt.',
      '**Monotonitás:** mindig **$x$-intervallumon** adjuk meg, balról jobbra nézve! Különálló ágakat (pl. $1/x$) **soha** ne vonj össze unióval!',
      '**Szélsőérték:** a **hely** az $x_0$ koordináta (HOL?), az **érték** az $f(x_0)$ koordináta (MENNYI?). Zárt intervallum végpontján is lehet globális szélsőérték!',
      '**Teljes négyzet és abszolútérték:** $a(x - u)^2 + v$ és $a|x - u| + v$ szélsőértéke $x = u$ helyen van, értéke $v$ ($a > 0$: min, $a < 0$: max).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint 6 tulajdonsága + 4 emelt tulajdonság** — mindegyiket röviden, szabatosan indokolva!',
      '**Paritás:** először ellenőrizd, hogy $D_f$ szimmetrikus-e az origóra! Utána $f(-x) = f(x)$ (páros, $y$-tengelyre szimmetrikus) vagy $f(-x) = -f(x)$ (páratlan, origóra szimmetrikus); cáfolathoz elég egy ellenpélda.',
      '**Periodicitás:** $f(x + T) = f(x)$; skálázáskor $T_{f(cx)} = T / |c|$. Szigorúan monoton függvény soha nem periodikus.',
      '**Korlátosság:** $k \\le f(x) \\le K$ minden $x \\in D_f$-re. Korlátosság nem követeli meg, hogy a korlátot fel is vegye (pl. $2^x > 0$ alulról korlátos, de nincs minimuma).',
      '**Konvexitás:** alulról konvex ($\\cup$, húr a görbe fölött: $x^2, |x|, a^x$) vs. alulról konkáv ($\\cap$, húr a görbe alatt: $-x^2, \\sqrt{x}, \\log_2 x$). Az $x$-tengelyre tükrözés ($-f(x)$) megfordítja!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott mintapéldát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi feladatot!',
  },
];
