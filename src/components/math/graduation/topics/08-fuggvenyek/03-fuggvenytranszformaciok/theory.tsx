import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsOuterTransformGraph,
  AxisReflectionsGraph,
  HorizontalShiftGraph,
  HorizontalStretchSinGraph,
  ParabolaVertexFormGraph,
  TransformOrderFactoringGraph,
  VerticalShiftGraph,
  VerticalStretchGraph,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.3 Függvénytranszformációk – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const fuggvenytranszformaciokTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a függvénytranszformációk szinte minden érettségin megjelennek: az **I. részben 2–4 pontos** feladatként (grafikon és hozzárendelési szabály párosítása, parabola csúcspontjának vagy minimumának leolvasása, eltolt függvény grafikonjának vázolása), a **II. részben** pedig másodfokú, abszolútérték-, gyök- vagy exponenciális függvények jellemzése és egyenletek grafikus megoldása során. A legfontosabb készség a **három alaptranszformáció** ($f(x) + c$, $f(x + c)$, $c \\cdot f(x)$) magabiztos összekapcsolása a képlet és a grafikon között.`,
    typicalTasks: [
      'Adja meg az $f(x) = (x - 3)^2 - 4$ függvény grafikonjának csúcspontját, értékkészletét és zérushelyeit!',
      'Ábrázolja a $g(x) = |x + 2| - 1$ függvényt a $[-5; 2]$ intervallumon, és olvassa le a minimumának helyét és értékét!',
      'Milyen transzformációkkal kapható meg a $h(x) = 2\\sqrt{x - 1} + 3$ függvény grafikonja az $f(x) = \\sqrt{x}$ alapfüggvény grafikonjából?',
      'Egy $f(x) = x^2$ parabolát eltolunk $4$ egységgel balra és $2$ egységgel felfelé. Írja fel az így kapott függvény hozzárendelési szabályát!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alaptranszformációk mellett kötelező a **tengelyes tükrözések** ($-f(x)$ és $f(-x)$), a **vízszintes nyújtás/összenyomás** ($f(c \\cdot x)$, különösen trigonometrikus függvények periódusánál), a **2024-es vizsgaleírás kiemelt újdonsága, a $|f(x)|$ transzformáció** (és a kapcsolódó $f(|x|)$), valamint a **több transzformáció helyes sorrendben történő végrehajtása** (kiemelés az $f(ax + b)$ alakban!). Gyakori feladat egy paraméteres egyenlet megoldásszámának meghatározása transzformált grafikon segítségével.`,
    typicalTasks: [
      'Ábrázolja a $g(x) = |x^2 - 4x + 3|$ függvényt, és adja meg, hogy a $g(x) = k$ egyenletnek a $k$ valós paraméter függvényében hány valós megoldása van!',
      'Határozza meg a $h(x) = 3\\sin(2x - \\pi) + 1$ függvény értékkészletét, legkisebb pozitív periódusát és maximumhelyeit!',
      'Milyen transzformációk egymásutánjával kapjuk meg a $k(x) = -\\sqrt{2x - 6} + 2$ függvény grafikonját a $\\sqrt{x}$ alapfüggvényből? Adja meg az értelmezési tartományát és értékkészletét!',
      'Egy $f$ függvény grafikonja adott a koordinátarendszerben. Rajzolja meg ugyanebben a rendszerben a $-f(x)$, az $f(-x)$ és a $|f(x)|$ függvények grafikonját!',
    ],
  },
  {
    type: 'text',
    body: `Ha ismered a néhány alapfüggvény ($x^2$, $|x|$, $\\sqrt{x}$, $\\frac{1}{x}$, $2^x$, $\\log_2 x$, $\\sin x$, $\\cos x$) grafikonját, akkor **függvénytranszformációkkal** hatalmas mennyiségű új függvény grafikonját tudod másodpercek alatt felvázolni, anélkül hogy hosszú értéktáblázatot kellene készítened. Ráadásul a transzformációkból közvetlenül kiolvasható az értelmezési tartomány, az értékkészlet, a szélsőérték és a szimmetriatengely is.`,
  },

  // ── 1. Függvénytranszformáció fogalma: belső és külső műveletek ──
  { type: 'section', title: 'Függvénytranszformáció fogalma: belső és külső műveletek' },
  {
    type: 'definition',
    term: 'Függvénytranszformáció',
    body: `**Függvénytranszformációnak** nevezzük azt az eljárást, amellyel egy ismert $f$ függvény hozzárendelési szabályát egy számmal (paraméterrel) vagy művelettel megváltoztatva új $g$ függvényt hozunk létre, és megvizsgáljuk, hogyan alakul át $f$ grafikonja a koordinátarendszerben.

Minden elemi transzformáció két nagy csoport valamelyikébe tartozik:
- **Külső művelet** (az $f(x)$ függvényértéken, azaz az $y$-koordinátán hat): például $f(x) + c$, $c \\cdot f(x)$, $-f(x)$, $|f(x)|$.
- **Belső művelet** (közvetlenül az $x$ változón, a függvény zárójelén belül hat): például $f(x + c)$, $f(c \\cdot x)$, $f(-x)$, $f(|x|)$.`,
  },
  {
    type: 'rule',
    title: 'Az aranyszabály: külső = függőleges (egyenes), belső = vízszintes (fordított)',
    body: `Ez az egyetlen elv az egész témakör gerince:

1. **Külső művelet ($y$-tengely irányú):** az $x$-koordináta változatlan, az $y$-koordináta pontosan úgy változik, ahogy a képlet mutatja:
   - $+c \\implies$ felfelé $c$-vel,
   - $\\cdot c \\implies$ függőlegesen $c$-szeresére nyújtja.
2. **Belső művelet ($x$-tengely irányú):** az $y$-koordináta változatlan, az $x$-koordináta pedig a képletben látható művelet **ellentettjével / reciprokával** változik:
   - $x + c \\implies$ **balra** $c$-vel ($x \\mapsto x - c$),
   - $c \\cdot x \\implies$ vízszintesen $\\dfrac{1}{c}$-szeresére ($x \\mapsto \\dfrac{x}{c}$).`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz egyetlen kiemelt ponttal!',
    body: `Ha bármikor elbizonytalanodsz az irányban (balra vagy jobbra? nyújtás vagy összenyomás?), válassz egy **jellegzetes pontot** (parabolánál a csúcsot, gyökfüggvénynél a kezdőpontot, abszolútértéknél a töréspontot), és **helyettesíts be** a képletbe! A behelyettesítés soha nem hazudik.`,
  },

  // ── 2. Függőleges eltolás: f(x) + c ──
  { type: 'section', title: 'Függőleges eltolás: f(x) + c' },
  {
    type: 'rule',
    title: 'Függőleges eltolás szabálya',
    body: `Ha egy $f$ függvényhez hozzáadunk egy $c \\in \\mathbb{R}$ állandót, akkor a $g(x) = f(x) + c$ függvény grafikonját úgy kapjuk meg, hogy az $f$ grafikonját az **$y$-tengely irányában** eltoljuk:

$$
(x;\\ y) \\longmapsto (x;\\ y + c)
$$

- Ha $c > 0$: a grafikon **$c$ egységgel felfelé** tolódik.
- Ha $c < 0$: a grafikon **$|c|$ egységgel lefelé** tolódik.

Az értelmezési tartomány ($D_g = D_f$) **nem változik**, az értékkészlet minden eleme $c$-vel eltolódik.`,
  },
  {
    type: 'figure',
    figure: <VerticalShiftGraph />,
    caption: 'Az f(x) = x² grafikonja felfelé 2 egységgel (x² + 2) és lefelé 3 egységgel (x² − 3) tolva: minden pont x-koordinátája változatlan, csak az y-koordináta nő vagy csökken.',
  },
  {
    type: 'tip',
    title: 'Vízszintes aszimptota és szélsőérték egyetlen pillantással',
    body: `Függőleges eltoláskor minden vízszintes jellemző ugyanannyival mozdul el:
- $g(x) = 2^x - 3$ vízszintes aszimptotája az $y = 0$ helyett az **$y = -3$** egyenes, értékkészlete pedig $]-3; +\\infty[$.
- $h(x) = |x| + 4$ minimumértéke $0 + 4 = 4$ (a helye továbbra is $x = 0$).`,
  },

  // ── 3. Vízszintes eltolás: f(x + c) és f(x − u) ──
  { type: 'section', title: 'Vízszintes eltolás: f(x + c) és f(x − u)' },
  {
    type: 'rule',
    title: 'Vízszintes eltolás szabálya (ellenkező irány!)',
    body: `Ha az $f(x)$ képletben minden $x$ helyére $(x - u)$-t írunk, akkor a $g(x) = f(x - u)$ függvény grafikonját úgy kapjuk meg, hogy az $f$ grafikonját az **$x$-tengely irányában** toljuk el:

$$
(x;\\ y) \\longmapsto (x + u;\\ y)
$$

Ugyanez az $f(x + c)$ jelöléssel:
- **$f(x - 2)$** ($u = +2$): eltolás **jobbra $2$ egységgel**!
- **$f(x + 3) = f(x - (-3))$** ($u = -3$): eltolás **balra $3$ egységgel**!

**Miért pont fordítva?** Gondolj a $g(x) = (x - 2)^2$ csúcsára: a négyzet akkor lesz $0$, ha $x - 2 = 0$, vagyis $x = 2$! Tehát az eredeti $x = 0$ helyen lévő csúcs a **pozitív irányba**, $x = 2$-be került.`,
  },
  {
    type: 'figure',
    figure: <HorizontalShiftGraph />,
    caption: 'A belső eltolás mindig az előjelhez képest ellentétes irányba mozgatja a grafikont: (x − 2)² jobbra 2-vel, (x + 3)² balra 3-mal tolódik.',
  },
  {
    type: 'tip',
    title: 'A „mitől lesz nulla a zárójel?” módszer',
    body: `Vízszintes eltolásnál ne találgass az előjellel! Tedd fel mindig ezt a kérdést: **„Milyen $x$-re lesz nulla a zárójel belseje?”**
- $(x - 5)^2$: $x - 5 = 0 \\Rightarrow x = +5$ (jobbra $5$).
- $\\sqrt{x + 4}$: $x + 4 = 0 \\Rightarrow x = -4$ (balra $4$).
- $\\dfrac{1}{x - 1}$: $x - 1 = 0 \\Rightarrow x = +1$ (a függőleges aszimptota jobbra $1$-gyel tolódik az $x = 1$ egyenesre).`,
  },

  {
    type: 'check',
    questions: [
      {
        question: 'Hogyan kapjuk meg a $g(x) = (x + 4)^2 - 1$ függvény grafikonját az $f(x) = x^2$ grafikonjából?',
        options: [
          'Jobbra $4$, lefelé $1$ egységgel való eltolással',
          'Balra $4$, lefelé $1$ egységgel való eltolással',
          'Balra $4$, felfelé $1$ egységgel való eltolással',
          'Jobbra $1$, lefelé $4$ egységgel való eltolással',
        ],
        correct: 1,
        feedback: 'A zárójel belseje $x + 4 = 0 \\Rightarrow x = -4$-nél nulla (balra $4$), a külső $-1$ pedig lefelé $1$ egységgel tolja a grafikont. A csúcspont $(-4; -1)$.',
      },
      {
        question: 'Az $f(x) = \\sqrt{x}$ grafikonját eltoljuk $3$ egységgel jobbra és $2$ egységgel felfelé. Mi az új függvény képlete?',
        options: [
          '$g(x) = \\sqrt{x + 3} + 2$',
          '$g(x) = \\sqrt{x - 3} + 2$',
          '$g(x) = \\sqrt{x - 2} + 3$',
          '$g(x) = \\sqrt{x + 2} - 3$',
        ],
        correct: 1,
        feedback: 'Jobbra $3$ egység: $x$ helyére $(x - 3)$ kerül. Felfelé $2$ egység: kívül $+2$. Ellenőrzés: $g(3) = \\sqrt{3 - 3} + 2 = 2$, tehát a kezdőpont valóban $(3; 2)$.',
      },
      {
        question: 'Melyik az $f(x) = \\dfrac{1}{x + 2} + 5$ függvény két aszimptotája?',
        options: [
          '$x = 2$ és $y = 5$',
          '$x = -2$ és $y = -5$',
          '$x = -2$ és $y = 5$',
          '$x = 5$ és $y = -2$',
        ],
        correct: 2,
        feedback: 'A nevező $x = -2$-nél nulla (balra $2$ eltolás), a függőleges eltolás pedig $+5$, így a vízszintes aszimptota $y = 5$.',
      },
    ],
  },

  // ── 4. Függőleges nyújtás és összenyomás: c · f(x) ──
  { type: 'section', title: 'Függőleges nyújtás és összenyomás: c · f(x)' },
  {
    type: 'rule',
    title: 'Függőleges nyújtás és összenyomás szabálya (c > 0)',
    body: `Ha az $f(x)$ függvényértékeit megszorozzuk egy pozitív $c > 0$ számmal, a $g(x) = c \\cdot f(x)$ függvény grafikonját úgy kapjuk, hogy minden pont $y$-koordinátáját **$c$-szeresére** változtatjuk, miközben az $x$-koordináta változatlan marad:

$$
(x;\\ y) \\longmapsto (x;\\ c \\cdot y)
$$

- Ha **$c > 1$**: **függőleges nyújtás** az $x$-tengelytől távolodva ($c$-szeresére; a grafikon meredekebb, „keskenyebb” lesz).
- Ha **$0 < c < 1$**: **függőleges összenyomás** az $x$-tengely felé ($c$-szeresére; a grafikon laposabb, „szélesebb” lesz).
- **Fix pontok:** az $x$-tengelyen lévő pontok (a zérushelyek, ahol $y = 0$) **helyben maradnak**, mert $c \\cdot 0 = 0$!`,
  },
  {
    type: 'figure',
    figure: <VerticalStretchGraph />,
    caption: 'A y = c · |x| függvénynél az (0; 0) zérushely fix marad, a (2; 2) pont pedig c = 2 esetén (2; 4)-be nyúlik, c = 0,5 esetén (2; 1)-be nyomódik össze.',
  },
  {
    type: 'rule',
    title: 'Mi történik, ha c < 0 (negatív külső szorzó)?',
    body: `Ha $c < 0$ (például $g(x) = -2x^2$ vagy $g(x) = -|x|$), akkor a szorzás **két művelet együttese**:
1. az $y$-koordináták **$|c|$-szeresére** nyújtása/összenyomása, ÉS
2. **tükrözés az $x$-tengelyre** (az előjel megfordul).

Például a $g(x) = -x^2$ parabola lefelé nyílik, csúcspontja továbbra is $(0; 0)$, de ez már **maximum**, nem minimum.`,
  },

  // ── 5. Több alapszintű transzformáció együtt: a parabola csúcspontos alakja ──
  { type: 'section', title: 'Több alapszintű transzformáció együtt: a parabola csúcspontos alakja' },
  {
    type: 'definition',
    term: 'Másodfokú függvény csúcspontos (kanonikus) alakja',
    body: `Minden másodfokú függvény ($a \\ne 0$) teljes négyzetté kiegészítéssel felírható a **csúcspontos alakban**:

$$
g(x) = a(x - u)^2 + v
$$

Ebből a képletből **egyetlen pillantással** leolvasható mindhárom alapszintű transzformáció az $f(x) = x^2$ parabolához képest:
- **$a$**: nyílásiránya ($a > 0$ felfelé, $a < 0$ lefelé) és függőleges nyújtása/összenyomása ($|a|$-szorosára),
- **$u$**: vízszintes eltolás ($u > 0$ jobbra, $u < 0$ balra),
- **$v$**: függőleges eltolás ($v > 0$ felfelé, $v < 0$ lefelé).`,
  },
  {
    type: 'figure',
    figure: <ParabolaVertexFormGraph />,
    caption: 'A g(x) = 2(x − 2)² − 3 parabola csúcspontja C(2; −3), szimmetriatengelye x = 2, és a = 2 miatt 2-szeresen nyújtott az x² alapfüggvényhez képest.',
  },
  {
    type: 'rule',
    title: 'Hogyan rajzoljunk és olvassunk le a(x − u)² + v alakból?',
    body: `1. **Csúcspont:** $C(u;\\ v)$.
2. **Szimmetriatengely:** az $x = u$ függőleges egyenes.
3. **Szélsőérték:**
   - Ha $a > 0$: **minimuma** van $x = u$ helyen, értéke $v$; értékkészlete $[v; +\\infty[$.
   - Ha $a < 0$: **maximuma** van $x = u$ helyen, értéke $v$; értékkészlete $]-\\infty; v]$.
4. **Gyors pontkeresés a csúcstól lépve:** ha a csúcstól jobbra/balra lépsz $1$-et, függőlegesen $a$-t lépsz; ha $2$-t lépsz, függőlegesen $4a$-t lépsz! (Mert $1^2 = 1$, $2^2 = 4$.)`,
  },
  {
    type: 'tip',
    title: 'Általános alakból csúcspontos alakba teljes négyzetté kiegészítéssel',
    body: `Ha $g(x) = 2x^2 - 8x + 5$ alakban kapod a parabolát, **először emeld ki $a$-t** az első két tagból:
$$
2x^2 - 8x + 5 = 2(x^2 - 4x) + 5 = 2\\big((x - 2)^2 - 4\\big) + 5 = 2(x - 2)^2 - 3.
$$
Ne felejtsd el a $-4$-et megszorozni a kiemelt $2$-essel! Ellenőrzés: $g(2) = 2 \\cdot 4 - 16 + 5 = -3$. ✓`,
  },

  // ── 6. Képlet és grafikon összekapcsolása alapfüggvényeknél ──
  { type: 'section', title: 'Képlet és grafikon összekapcsolása alapfüggvényeknél' },
  {
    type: 'rule',
    title: 'Kiemelt kapaszkodópontok az egyes alapfüggvényeknél',
    body: `Ha egy grafikonról kell leolvasnod a transzformált képletet (vagy fordítva), minden alapfüggvénynek van egy „névjegykártya” pontja vagy egyenese:

- **Másodfokú** $a(x - u)^2 + v$: a **csúcspont** $(u; v)$, plusz még egy pont (pl. $x = u + 1$) megadja $a$-t: $a = g(u + 1) - v$.
- **Abszolútérték** $a|x - u| + v$: a **töréspont** $(u; v)$, és a jobb szár meredeksége éppen $a$ (ha $a > 0$ felfelé, ha $a < 0$ lefelé nyílik a „V” betű).
- **Négyzetgyök** $a\\sqrt{x - u} + v$: a **kezdőpont** $(u; v)$, és $x = u + 1$-nél a függvényérték $v + a$.
- **Fordított arányosság** $\\dfrac{a}{x - u} + v$: a **két aszimptota metszéspontja** $(u; v)$.
- **Exponenciális** $b^{x - u} + v$: a **vízszintes aszimptota** $y = v$, és $x = u$-nál $y = v + 1$.
- **Logaritmus** $\\log_b(x - u) + v$: a **függőleges aszimptota** $x = u$, és $x = u + 1$-nél $y = v$.`,
  },
  {
    type: 'tip',
    title: 'Grafikonról képlet leolvasása 3 lépésben',
    body: `1. **Azonosítsd a családot** az alak alapján (parabola, V-alak, félparabola, hiperbola, exponenciális görbe).
2. **Olvasd le az eltolást** $(u; v)$ a csúcspontból, töréspontból, kezdőpontból vagy az aszimptotákból.
3. **Határozd meg a nyújtási szorzót ($a$)** egyetlen további, rácsponthoz illeszkedő pont behelyettesítésével!`,
  },

  {
    type: 'check',
    questions: [
      {
        question: 'Egy abszolútérték-függvény grafikonjának töréspontja $(2; -3)$, és áthalad a $(3; -1)$ ponton. Mi a függvény képlete?',
        options: [
          '$g(x) = 2|x - 2| - 3$',
          '$g(x) = 2|x + 2| - 3$',
          '$g(x) = -2|x - 2| - 3$',
          '$g(x) = |x - 2| - 3$',
        ],
        correct: 0,
        feedback: 'A töréspont $(2; -3)$ miatt $g(x) = a|x - 2| - 3$. A $(3; -1)$ pontot behelyettesítve: $-1 = a|3 - 2| - 3 \\Rightarrow a = 2$.',
      },
      {
        question: 'Melyik a $g(x) = -3(x + 1)^2 + 7$ függvény értékkészlete?',
        options: [
          '$[7; +\\infty[$',
          '$]-\\infty; 7]$',
          '$[-1; +\\infty[$',
          '$]-\\infty; -1]$',
        ],
        correct: 1,
        feedback: 'A csúcspont $(-1; 7)$, és $a = -3 < 0$ miatt a parabola lefelé nyílik, tehát maximuma $7$. Az értékkészlet $]-\\infty; 7]$.',
      },
      {
        question: 'A $g(x) = 2^x - 4$ függvény grafikonjának melyik egyenes a vízszintes aszimptotája?',
        options: [
          '$y = 4$',
          '$x = -4$',
          '$y = -4$',
          '$y = 0$',
        ],
        correct: 2,
        feedback: 'A $2^x$ aszimptotája $y = 0$. A $-4$ külső eltolás ezt $4$ egységgel lefelé viszi: $y = -4$.',
      },
    ],
  },

  // ── 7. Tükrözések a tengelyekre: −f(x) és f(−x) (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Tükrözések a tengelyekre: −f(x) és f(−x)' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tükrözés az x-tengelyre (−f(x)) és az y-tengelyre (f(−x))',
    body: `A mínuszjel helye dönti el, melyik koordinátatengelyre tükrözünk:

1. **Külső mínuszjel: $g(x) = -f(x)$ — tükrözés az $x$-tengelyre:**
   $$
   (x;\\ y) \\longmapsto (x;\\ -y)
   $$
   Az $x$-koordináta marad, az $y$-koordináta ellentettjére vált. A zérushelyek fixek; a minimumból maximum lesz, a monotonitás megfordul.

2. **Belső mínuszjel: $h(x) = f(-x)$ — tükrözés az $y$-tengelyre:**
   $$
   (x;\\ y) \\longmapsto (-x;\\ y)
   $$
   Az $y$-koordináta marad, az $x$-koordináta ellentettjére vált. Az $y$-tengelymetszet $(0; f(0))$ fix; az értelmezési tartomány a $0$-ra tükröződik!

3. **Mindkettő együtt: $k(x) = -f(-x)$ — középpontos tükrözés az origóra:**
   $$
   (x;\\ y) \\longmapsto (-x;\\ -y)
   $$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AxisReflectionsGraph />,
    caption: 'Az f(x) = √x + 1 (I. negyed) görbéje az x-tengelyre tükrözve −f(x) = −√x − 1 (IV. negyed), az y-tengelyre tükrözve f(−x) = √(−x) + 1 (II. negyed).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kapcsolat a páros és páratlan függvényekkel',
    body: `A két tükrözés pontosan a paritás definíciója:
- $f$ **páros**, ha $f(-x) = f(x)$, vagyis az $y$-tengelyre tükrözve önmagát kapjuk (pl. $x^2$, $|x|$, $\\cos x$).
- $f$ **páratlan**, ha $-f(-x) = f(x)$, vagyis az origóra tükrözve önmagát kapjuk (pl. $x^3$, $\\frac{1}{x}$, $\\sin x$).
- Vigyázat: $\\sqrt{-x}$ teljesen értelmes függvény! Értelmezési tartománya $x \\le 0$ (mert ekkor $-x \\ge 0$).`,
  },

  // ── 8. Vízszintes nyújtás és összenyomás: f(c · x) (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Vízszintes nyújtás és összenyomás: f(c · x)' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Vízszintes nyújtás és összenyomás szabálya (c > 0)',
    body: `A $g(x) = f(c \\cdot x)$ ($c > 0$) belső szorzás az $x$-koordinátákat a **reciprokával** ($\\dfrac{1}{c}$-szeresére) változtatja, miközben az $y$-koordináta változatlan:

$$
(x;\\ y) \\longmapsto \\left(\\frac{x}{c};\\ y\\right)
$$

- Ha **$c > 1$** (pl. $f(2x)$): **vízszintes összenyomás** az $y$-tengely felé ($\\dfrac{1}{c}$-szeresére; a hullámok sűrűbbek lesznek!).
- Ha **$0 < c < 1$** (pl. $f(0{,}5x)$): **vízszintes nyújtás** az $y$-tengelytől távolodva ($\\dfrac{1}{c}$-szeresére; a hullámok ritkábbak lesznek!).
- **Fix pont:** az $y$-tengelymetszet $(0; f(0))$ helyben marad ($0/c = 0$).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <HorizontalStretchSinGraph />,
    caption: 'A sin(2x) kétszer sűrűbb (periódusa T = π), a sin(0,5x) kétszer ritkább (periódusa T = 4π), mint a sin(x) alapfüggvény.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Periodikus függvények periódusának változása',
    body: `Ha az $f$ függvény legkisebb pozitív periódusa $T$, akkor a $g(x) = f(c \\cdot x + d)$ ($c \\ne 0$) függvény legkisebb pozitív periódusa:

$$
T_g = \\frac{T}{|c|}
$$

- $\\sin(c x)$ és $\\cos(c x)$ periódusa: $T_g = \\dfrac{2\\pi}{|c|}$.
- $\\operatorname{tg}(c x)$ és $\\operatorname{ctg}(c x)$ periódusa: $T_g = \\dfrac{\\pi}{|c|}$.

Az értékkészletet a vízszintes nyújtás/összenyomás **nem változtatja meg**!`,
  },

  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Az $f(x) = \\sin x$ grafikonjából milyen transzformációval kapjuk a $g(x) = \\sin(3x)$ grafikonját, és mennyi $g$ legkisebb pozitív periódusa?',
        options: [
          'Vízszintes nyújtás $3$-szorosára, $T = 6\\pi$',
          'Vízszintes összenyomás $\\frac{1}{3}$-szorosára, $T = \\frac{2\\pi}{3}$',
          'Függőleges nyújtás $3$-szorosára, $T = 2\\pi$',
          'Vízszintes összenyomás $\\frac{1}{3}$-szorosára, $T = \\frac{\\pi}{3}$',
        ],
        correct: 1,
        feedback: 'Belső szorzás $c = 3 > 1$-gyel: vízszintes összenyomás az $y$-tengely felé harmadára, így $T = \\frac{2\\pi}{3}$.',
      },
      {
        question: 'Ha a $(6; -2)$ pont rajta van $f$ grafikonján, melyik pont van biztosan rajta a $g(x) = f(-2x)$ grafikonján?',
        options: [
          '$(-12; -2)$',
          '$(-3; -2)$',
          '$(3; 2)$',
          '$(6; 4)$',
        ],
        correct: 1,
        feedback: 'Azt keressük, mikor lesz $-2x = 6 \\Rightarrow x = -3$. Ekkor $g(-3) = f(6) = -2$, tehát a $(-3; -2)$ pont van rajta!',
      },
      {
        question: 'Mi a $h(x) = -2^x$ és a $k(x) = 2^{-x}$ grafikonja közötti különbség?',
        options: [
          'Mindkettő az $x$-tengelyre tükrözöttje a $2^x$-nek',
          '$h(x)$ az $x$-tengelyre, $k(x)$ az $y$-tengelyre tükrözöttje a $2^x$-nek',
          '$h(x)$ az $y$-tengelyre, $k(x)$ az $x$-tengelyre tükrözöttje a $2^x$-nek',
          'A kettő ugyanaz a függvény',
        ],
        correct: 1,
        feedback: '$h(x) = -f(x)$ külső mínuszjel ($x$-tengelyre tükrözés, $y < 0$), míg $k(x) = f(-x) = (\\frac{1}{2})^x$ belső mínuszjel ($y$-tengelyre tükrözés, $y > 0$).',
      },
    ],
  },

  // ── 9. Abszolútérték-transzformáció: |f(x)| és f(|x|) (EMELT — 2024-es újdonság!) ──
  { type: 'section', levels: EMELT, title: 'Abszolútérték-transzformáció: |f(x)| és f(|x|)' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A külső abszolútérték: y = |f(x)| (2024-es emelt vizsgaleírás!)',
    body: `A $g(x) = |f(x)|$ függvény az $f(x)$ negatív értékeinek előjelét pozitívra fordítja, a nemnegatív értékeket pedig érintetlenül hagyja:

$$
|f(x)| = \\begin{cases} f(x), & \\text{ha } f(x) \\ge 0, \\\\ -f(x), & \\text{ha } f(x) < 0. \\end{cases}
$$

**Grafikus eljárás két lépésben:**
1. Az $x$-tengely **feletti és rajta lévő** ($y \\ge 0$) részek **változatlanok maradnak**.
2. Az $x$-tengely **alatti** ($y < 0$) részeket **tükrözzük az $x$-tengelyre** („felhajtjuk”).

A zérushelyeknél jellemzően **töréspontok** (csúcsok) alakulnak ki, és az új értékkészlet mindig a $[0; +\\infty[$ részhalmaza.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AbsOuterTransformGraph />,
    caption: 'A y = |x² − 2x − 3| grafikonja: az x-tengely alatti (−1; 3) ív felhajlik, így a (1; −4) minimumból (1; 4) lokális maximum lesz, a zérushelyeken (−1 és 3) pedig töréspont keletkezik.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A belső abszolútérték: y = f(|x|)',
    body: `A $h(x) = f(|x|)$ függvény mindig **páros** ($h(-x) = f(|-x|) = f(|x|) = h(x)$):

$$
f(|x|) = \\begin{cases} f(x), & \\text{ha } x \\ge 0, \\\\ f(-x), & \\text{ha } x < 0. \\end{cases}
$$

**Grafikus eljárás két lépésben:**
1. Az $y$-tengelytől **balra** ($x < 0$) lévő részt **letöröljük** (elveszik!).
2. Az $y$-tengelytől **jobbra** ($x \\ge 0$) lévő részt megtartjuk, és **tükrözzük az $y$-tengelyre** a bal oldalra.

**Figyelj a különbségre:** $|f(x)|$-nél az $x$-tengely alatti részt hajtjuk fel (soha nem veszítünk el információt a $x < 0$ oldalról), míg $f(|x|)$-nél az $x < 0$ rész teljesen eltűnik, és az $x \\ge 0$ oldal tükörképe kerül a helyére!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Paraméteres egyenletek megoldásszáma |f(x)|-szel',
    body: `Klasszikus emelt érettségi kérdés: *„Hány megoldása van a $|x^2 - 2x - 3| = k$ egyenletnek $k$ függvényében?”*
Csak húzz vízszintes $y = k$ egyeneseket a felhajtott grafikonra (lásd a fenti ábrát!):
- $k < 0$: **$0$ megoldás** (a grafikon teljesen az $x$-tengely felett van),
- $k = 0$: **$2$ megoldás** ($x = -1$ és $x = 3$),
- $0 < k < 4$: **$4$ megoldás**,
- $k = 4$: **$3$ megoldás** (két külső ág + a felhajtott csúcs),
- $k > 4$: **$2$ megoldás**.`,
  },

  // ── 10. Több transzformáció helyes sorrendje és kiemelés (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Több transzformáció helyes sorrendje és kiemelés' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az f(c · x + d) csapdája: MINDIG emeld ki a c-t!',
    body: `Ha a zárójelen belül egyszerre van szorzás ÉS eltolás, például $g(x) = f(2x - 4)$, akkor **NEM** $4$ egységgel tolódik el a grafikon! Először **emeld ki $x$ együtthatóját**:

$$
f(cx + d) = f\\!\\left(c\\left(x + \\frac{d}{c}\\right)\\right)
$$

Példánkban $f(2x - 4) = f\\big(2(x - 2)\\big)$. Ez **két egyenértékű sorrendben** is felépíthető:
- **1. (Kiemelt alak — ez a legbiztonságosabb!):** először vízszintes összenyomás felére ($f(x) \\to f(2x)$), majd eltolás **jobbra $2$ egységgel** ($f(2x) \\to f(2(x - 2))$).
- **2. (Kiemelés nélkül):** először eltolás jobbra $4$ egységgel ($f(x) \\to f(x - 4)$), majd vízszintes összenyomás felére ($f(x - 4) \\to f(2x - 4)$ — ekkor a $4$-es pont is feleződik $2$-re!).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TransformOrderFactoringGraph />,
    caption: 'A √(2x − 4) = √(2(x − 2)) függvény kezdőpontja (2; 0), nem pedig (4; 0). A zárójelben az x együtthatóját mindig ki kell emelni!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Általános transzformációs recept: g(x) = a · f(b(x − u)) + v',
    body: `Ha külső és belső transzformációk együtt szerepelnek az $a \\cdot f\\big(b(x - u)\\big) + v$ alakban, a belső és külső lépések **egymástól függetlenek**, és pontonként pontosan követhetők:

$$
(x;\\ y) \\longmapsto \\left(\\frac{x}{b} + u;\\quad a \\cdot y + v\\right)
$$

**Ajánlott grafikus sorrend (alulról felfelé építve):**
1. **Belső nyújtás / tükrözés:** $f(x) \\to f(bx)$ ($x$-koordináta osztása $b$-vel; ha $b < 0$, tükrözés az $y$-tengelyre).
2. **Belső eltolás:** $f(bx) \\to f(b(x - u))$ (eltolás $u$-val az $x$-tengely mentén).
3. **Külső nyújtás / tükrözés:** $\\to a \\cdot f(b(x - u))$ ($y$-koordináta szorzása $a$-val; ha $a < 0$, tükrözés az $x$-tengelyre).
4. **Külső eltolás:** $\\to a \\cdot f(b(x - u)) + v$ (eltolás $v$-vel az $y$-tengely mentén).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Vigyázz a külső sorrendre is: −f(x) + 3 nem ugyanaz, mint −(f(x) + 3)!',
    body: `Külső műveleteknél a műveleti sorrend számít!
- $g(x) = -f(x) + 3$: először **tükrözés az $x$-tengelyre**, aztán **felfelé $3$**.
- $h(x) = -(f(x) + 3) = -f(x) - 3$: először **felfelé $3$**, aztán **tükrözés az $x$-tengelyre** (a végeredmény lefelé $3$!).
Ugyanez igaz $|f(x)| - 2$ (előbb felhajtás, majd lefelé $2$) és $|f(x) - 2|$ (előbb lefelé $2$, majd felhajtás) esetén is!`,
  },

  // ── 11. Értelmezési tartomány, értékkészlet és tulajdonságok változása (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Értelmezési tartomány, értékkészlet és tulajdonságok változása' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hogyan változik az értelmezési tartomány és az értékkészlet?',
    body: `Ha $f$ értelmezési tartománya $D_f = [p; q]$ és értékkészlete $R_f = [m; M]$, akkor:

- **$f(x) + c$:** $D = [p; q]$, $R = [m + c; M + c]$.
- **$f(x - u)$:** $D = [p + u; q + u]$, $R = [m; M]$.
- **$c \\cdot f(x)$ ($c > 0$):** $D = [p; q]$, $R = [c m; c M]$.
- **$-f(x)$:** $D = [p; q]$, $R = [-M; -m]$ (a minimum és maximum helyet cserél!).
- **$f(-x)$:** $D = [-q; -p]$, $R = [m; M]$ (a monotonitás megfordul!).
- **$f(cx)$ ($c > 0$):** $D = \\left[\\dfrac{p}{c}; \\dfrac{q}{c}\\right]$, $R = [m; M]$.
- **$|f(x)|$:** $D = [p; q]$; ha $m < 0 < M$, akkor $R = [0; \\max(|m|, |M|)]$; ha $M \\le 0$, akkor $R = [-M; -m]$.`,
  },

  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Az $f$ függvény értelmezési tartománya $[-2; 6]$, értékkészlete $[-3; 5]$. Mi a $g(x) = |f(x)|$ függvény értékkészlete?',
        options: [
          '$[3; 5]$',
          '$[0; 5]$',
          '$[0; 3]$',
          '$[-5; 5]$',
        ],
        correct: 1,
        feedback: 'Mivel $f$ felvesz $0$-t is (mert $[-3; 5]$ tartalmazza a $0$-t), a legkisebb érték $|0| = 0$, a legnagyobb pedig $\\max(|-3|, |5|) = 5$. Tehát $R_g = [0; 5]$.',
      },
      {
        question: 'Milyen transzformációkkal jutunk az $f(x)$ grafikonjából a $g(x) = f(3x + 6)$ grafikonjához?',
        options: [
          'Vízszintes összenyomás $\\frac{1}{3}$-szorosára, majd balra $6$ egységgel',
          'Vízszintes összenyomás $\\frac{1}{3}$-szorosára, majd balra $2$ egységgel',
          'Vízszintes nyújtás $3$-szorosára, majd balra $2$ egységgel',
          'Balra $2$ egységgel, majd vízszintes összenyomás $\\frac{1}{3}$-szorosára',
        ],
        correct: 1,
        feedback: 'Kiemeléssel: $3x + 6 = 3(x + 2)$. Ezért előbb vízszintes összenyomás $\\frac{1}{3}$-szorosára ($f(3x)$), majd eltolás balra $2$-vel ($f(3(x + 2))$). Ellenőrzés: $3(-2) + 6 = 0$. ✓',
      },
      {
        question: 'Ha $f$ értékkészlete $[-1; 4]$, mi a $h(x) = -2f(x) + 5$ függvény értékkészlete?',
        options: [
          '$[-3; 7]$',
          '$[-3; 3]$',
          '$[3; 13]$',
          '$[-8; 2]$',
        ],
        correct: 0,
        feedback: 'Előbb szorzás $-2$-vel: $[-1; 4] \\to [-8; 2]$ (az előjel miatt a végpontok sorrendje megfordul!). Majd $+5$: $[-8 + 5; 2 + 5] = [-3; 7]$.',
      },
      {
        question: 'Az $f(x) = x^2 - 4x$ grafikonjából hogyan kapjuk az $f(|x|)$ grafikonját?',
        options: [
          'Az $x$-tengely alatti részt felhajtjuk',
          'Az $y$-tengelytől balra lévő részt töröljük, és az $x \\ge 0$ részt tükrözzük az $y$-tengelyre',
          'Az egész grafikont tükrözzük az $y$-tengelyre',
          'Az $x$-tengely feletti részt tükrözzük az $x$-tengelyre',
        ],
        correct: 1,
        feedback: 'Belső abszolútértéknél ($f(|x|)$) minden $x < 0$ helyen $f(-x)$ értéket vesz fel, tehát az $x \\ge 0$ rész tükörképe kerül az $y$-tengely bal oldalára.',
      },
    ],
  },

  // ── Összefoglalás ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Külső = függőleges (egyenes), belső = vízszintes (fordított):** $f(x) + c$ felfelé/lefelé $c$-vel; $f(x - u)$ jobbra $u$-val, $f(x + u)$ balra $u$-val.',
      '**Függőleges nyújtás/összenyomás ($c \\cdot f(x)$):** $c > 1$ nyújtás, $0 < c < 1$ összenyomás, $c < 0$ esetén tükrözés az $x$-tengelyre is; a zérushelyek fixek.',
      '**Parabola csúcspontos alakja:** $a(x - u)^2 + v$ csúcspontja $C(u; v)$, szimmetriatengelye $x = u$, szélsőértéke $v$.',
      '**Képlet ↔ grafikon:** csúcspont, töréspont, kezdőpont vagy aszimptoták adják az $(u; v)$ eltolást, még egy pont pedig az $a$ szorzót.',
      '**Mindig ellenőrizz behelyettesítéssel:** egyetlen jellegzetes pont kiszámítása kizárja az előjelhibát!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Tükrözések:** $-f(x)$ az $x$-tengelyre ($(x; y) \\to (x; -y)$), $f(-x)$ az $y$-tengelyre ($(x; y) \\to (-x; y)$), $-f(-x)$ az origóra.',
      '**Vízszintes nyújtás/összenyomás ($f(cx)$):** $(x; y) \\to (x/c; y)$; $c > 1$ összenyomás, $0 < c < 1$ nyújtás; periódus $T_g = T / |c|$.',
      '**Abszolútérték-transzformációk (2024-es emelt!):** $|f(x)|$-nél az $x$-tengely alatti rész felhajlik (a pozitív marad); $f(|x|)$-nél az $x \\ge 0$ rész tükröződik az $y$-tengelyre.',
      '**Kiemelés szabálya:** $f(cx + d) = f(c(x + d/c))$ — mindig emeld ki $x$ együtthatóját, mielőtt leolvasod a vízszintes eltolást!',
      '**Általános pontleképezés:** $a \\cdot f(b(x - u)) + v$ esetén $(x; y) \\mapsto (x/b + u;\\ a y + v)$; $D_g$ és $R_g$ is pontosan így alakul át.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott példát, az 5 leggyakoribb transzformációs hibát és a pontozott érettségi mintafeladatokat!',
  },
];
