import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ArrowDiagramFigure,
  CompoundDomainNumberLineFigure,
  DomainRangeGraphFigure,
  DomainRestrictionsFigure,
  FunctionEqualityFigure,
  FunctionMachineFigure,
  RepresentationsFigure,
  VerticalLineTestFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const fuggvenyFogalmaTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A függvény fogalma és az értelmezési tartomány az érettségi **minden** függvényes feladatának alapja. Középszinten az I. részben rendszeresen kérdeznek **helyettesítési értéket**, **legbővebb értelmezési tartományt** (tört, négyzetgyök, logaritmus), valamint **grafikonról történő leolvasást** ($D_f$, $R_f$, $f(x_0)$, illetve adott $y$-hoz tartozó $x$). A II. részben szöveges összefüggésekhez kell hozzárendelési szabályt felírni, és figyelni a szövegből adódó értelmezési tartományra.`,
    typicalTasks: [
      'Add meg az $f(x) = \\sqrt{2x - 6}$ függvény legbővebb értelmezési tartományát a valós számok halmazán!',
      'Olvasd le a megadott grafikonról a függvény értelmezési tartományát, értékkészletét és az $f(-1)$ értékét!',
      'Az $f(x) = 3x^2 - 5x + 2$ függvény esetén számítsd ki $f(-2)$ értékét, és döntsd el, rajta van-e a $(1; 0)$ pont a grafikonon!',
      'Egy parkolóház díjszabását táblázat vagy grafikon adja meg: mennyi a díj 2,5 óra esetén, és legfeljebb meddig parkolhatunk 1500 Ft-ért?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten az egyszerű kikötések helyett **összetett képletek** legbővebb értelmezési tartományát kell meghatározni: egyetlen kifejezésben egyszerre jelenik meg páros gyök, tört nevező, logaritmus (akár változó alappal is) és tangens vagy kotangens. Gyakori a **paraméteres** kérdés („mely $a$ valós számok esetén értelmezett a függvény a teljes $\\mathbb{R}$-en?”), a **két függvény egyenlőségének** vizsgálata, valamint az **értékkészlet algebrai meghatározása** teljes négyzetté alakítással vagy $x$ kifejezésével.`,
    typicalTasks: [
      'Határozd meg az $f(x) = \\frac{\\sqrt{x + 2}}{\\ln(5 - x)}$ függvény legbővebb értelmezési tartományát!',
      'Add meg az $f(x) = \\log_{x-1}(6 - x) + \\operatorname{tg}(2x)$ függvény értelmezési tartományát!',
      'Mely $p$ valós paraméter esetén értelmezett a $g(x) = \\frac{1}{\\sqrt{x^2 + 2px + 9}}$ függvény minden valós számra?',
      'Határozd meg algebrai úton az $f(x) = \\frac{2x + 1}{x - 3}$ függvény értékkészletét!',
    ],
  },
  {
    type: 'text',
    body: `A mindennapi életben rengeteg mennyiség függ egy másiktól: egy autó megtett útja az eltelt időtől, egy termék ára a darabszámtól, egy kör területe a sugarától. A matematika ezt az **egyértelmű összefüggést** ragadja meg a **függvény** fogalmával. Ebben a leckében tisztázzuk, mitől függvény egy hozzárendelés, hogyan jelöljük és olvassuk le az értelmezési tartományt és az értékkészletet, és hogyan határozzuk meg biztonsággal a legbővebb értelmezési tartományt.`,
  },

  // ── 1. Mi a függvény? ──────────────────────────────────────
  { type: 'section', title: 'Mi a függvény?' },
  {
    type: 'definition',
    term: 'Függvény',
    body: `Legyen $A$ és $B$ két nem üres halmaz. **Függvénynek** (egyértelmű hozzárendelésnek) nevezünk egy olyan $f$ szabályt, amely az $A$ halmaz **minden** eleméhez a $B$ halmaz **pontosan egy** elemét rendeli hozzá. Jelölése:

$$
f\\colon A \\to B, \\qquad x \\mapsto f(x).
$$

Az $x$ elemet **változónak** (bemenetnek, helynek), a hozzá rendelt $f(x)$ elemet pedig az $x$ helyhez tartozó **függvényértéknek** (képnek, kimenetnek) nevezzük.`,
  },
  {
    type: 'text',
    body: `A definícióban két feltétel rejtőzik, és **mindkettőnek** teljesülnie kell az $A$ halmaz minden elemére:
1. **Létezés:** az $A$ halmaz minden eleméből indul nyíl (nem maradhat „árva” bemenet).
2. **Egyértelműség:** egyetlen bemenetből sem indulhat egynél több nyíl (egy $x$-hez nem tartozhat két különböző $y$).

A kimeneti oldalon viszont **megengedett**, hogy két különböző bemenet ugyanazt a kimenetet kapja (például $f(-2) = 4$ és $f(2) = 4$ az $f(x) = x^2$ függvénynél), és az is megengedett, hogy a $B$ halmazban maradjanak olyan elemek, amelyekre nem mutat nyíl.`,
  },
  {
    type: 'figure',
    figure: <ArrowDiagramFigure />,
    caption: 'Balra függvény: minden bemenetből pontosan egy nyíl indul (az nem baj, hogy −2 és 2 is a 4-re mutat). Jobbra nem függvény: a 4-ből két nyíl indul, az 1-nek pedig nincs párja.',
  },
  {
    type: 'rule',
    title: 'A függvény-ellenőrzés aranyszabálya',
    body: `- **Megengedett:** két különböző $x_1 \\neq x_2$ elemhez ugyanaz az $y$ érték tartozik (pl. $f(-3) = f(3) = 9$).
- **Megengedett:** a $B$ halmaz egyes elemeire nem mutat egyetlen nyíl sem.
- **Tilos:** egyetlen $x$ bemenethez két (vagy több) különböző $y$ kimenet tartozik.`,
  },
  {
    type: 'tip',
    title: 'Hétköznapi próba az egyértelműségre',
    body: `Gondolj egy tanulócsoportra: minden tanulóhoz hozzárendeljük a **születési hónapját** – ez **függvény**, mert mindenkinek pontosan egy születési hónapja van (akkor is, ha többen születtek májusban). Ha viszont a hónaphoz rendeljük hozzá a benne született tanulókat, az általában **nem függvény**, mert egy hónaphoz több tanuló is tartozhat, másikhoz pedig egy sem.`,
  },

  // ── 2. Értelmezési tartomány, képhalmaz, értékkészlet ──────
  { type: 'section', title: 'Értelmezési tartomány, képhalmaz, értékkészlet' },
  {
    type: 'definition',
    term: 'Értelmezési tartomány, képhalmaz és értékkészlet',
    body: `Egy $f\\colon A \\to B$ függvény esetén három halmazt különböztetünk meg:
- **Értelmezési tartomány ($D_f$):** a megengedett bemenetek halmaza, vagyis $D_f = A$.
- **Képhalmaz (érkezési halmaz):** az a $B$ halmaz, amelyből a kimenetek kerülnek ki (valós függvényeknél legtöbbször $B = \\mathbb{R}$).
- **Értékkészlet ($R_f$):** a ténylegesen felvett függvényértékek halmaza:
$$
R_f = \\{\\, f(x) \\mid x \\in D_f \\,\\} \\subseteq B.
$$`,
  },
  {
    type: 'text',
    body: `A képhalmaz és az értékkészlet közötti különbség fontos: az $f\\colon \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$ függvény képhalmaza a teljes $\\mathbb{R}$, de mivel egy valós szám négyzete soha nem negatív, a függvény ténylegesen csak a nemnegatív számokat veszi fel: $R_f = [0; +\\infty)$. Így $R_f$ mindig **részhalmaza** a képhalmaznak.`,
  },
  {
    type: 'rule',
    title: 'Intervallum- és halmazjelölések az érettségin',
    body: `Az értelmezési tartományt és az értékkészletet a leggyakrabban intervallumokkal vagy halmazműveletekkel adjuk meg:
- **Zárt intervallum:** $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$ (a végpontok benne vannak).
- **Nyílt intervallum:** $(a; b) = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$ (a végpontok nincsenek benne; a magyar jelölésben $]a; b[$ is elfogadott).
- **Félig nyílt:** $[a; b)$ vagy $(a; b]$. A $\\pm\\infty$ oldalán **mindig nyílt** a zárójel: $[0; +\\infty)$, $(-\\infty; 3)$.
- **Kizárt pontok:** $\\mathbb{R} \\setminus \\{2\\}$ vagy $(-\\infty; 2) \\cup (2; +\\infty)$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik hozzárendelés **NEM** függvény a valós számok halmazán?',
        options: [
          'Minden számhoz a négyzetét rendeljük.',
          'Minden számhoz a $5$-öt rendeljük.',
          'Minden nemnegatív számhoz azokat a számokat rendeljük, amelyeknek a négyzete ő.',
          'Minden számhoz az abszolút értékét rendeljük.',
        ],
        correct: 2,
        feedback: 'A 4-hez a $2$ és a $-2$ is tartozna, mert $2^2 = (-2)^2 = 4$. Egy bemenethez két kimenet tartozik, tehát nem függvény. Az állandó ($f(x) = 5$), a négyzet és az abszolút érték függvény!',
      },
      {
        question: 'Legyen $f\\colon \\{-2; -1; 0; 1; 2\\} \\to \\mathbb{R}$, $f(x) = x^2 + 1$. Mi az $f$ függvény **értékkészlete**?',
        options: [
          '$\\{-2; -1; 0; 1; 2\\}$',
          '$\\{1; 2; 5\\}$',
          '$[1; 5]$',
          '$[1; +\\infty)$',
        ],
        correct: 1,
        feedback: 'A bemenetek halmaza véges, csak 5 elemből áll: $f(\\pm 2) = 5$, $f(\\pm 1) = 2$, $f(0) = 1$. Így az értékkészlet is véges halmaz: $R_f = \\{1; 2; 5\\}$ (nem a teljes $[1; 5]$ intervallum!).',
      },
      {
        question: 'Igaz-e, hogy egy függvény értékkészlete mindig megegyezik a képhalmazával?',
        options: [
          'Igen, a két fogalom ugyanaz.',
          'Nem, az értékkészlet a képhalmaz részhalmaza, lehet annál szűkebb.',
          'Nem, a képhalmaz mindig az értelmezési tartomány része.',
          'Csak lineáris függvényeknél nem igaz.',
        ],
        correct: 1,
        feedback: 'A képhalmaz ($B$) a lehetséges kimenetek kerethalmaza, az értékkészlet ($R_f$) pedig a ténylegesen felvett értékek halmaza: $R_f \\subseteq B$.',
      },
    ],
  },

  // ── 3. Helyettesítési érték és hozzárendelési szabály ──────
  { type: 'section', title: 'Helyettesítési érték és hozzárendelési szabály' },
  {
    type: 'definition',
    term: 'Helyettesítési érték',
    body: `Ha az $f$ függvény adott egy képlettel, és $x_0 \\in D_f$, akkor az $x_0$ helyen felvett **helyettesítési értéket** — jele $f(x_0)$ — úgy kapjuk meg, hogy a hozzárendelési szabályban minden $x$ helyére beírjuk az $x_0$ számot, és elvégezzük a műveleteket.`,
  },
  {
    type: 'figure',
    figure: <FunctionMachineFigure />,
    caption: 'A függvény-gép: az értelmezési tartományból érkező x bemenetből a szabály egyértelműen előállítja az f(x) kimenetet.',
  },
  {
    type: 'rule',
    title: 'Két alapvető számítási irány',
    body: `1. **Előre (helyettesítési érték):** adott $x_0$, keressük $y_0 = f(x_0)$-t. *Módszer:* behelyettesítés (negatív számnál mindig tegyél zárójelet!).
2. **Visszafelé (őskép / hely keresése):** adott $y_0$, keressük az összes $x \\in D_f$-et, amelyre $f(x) = y_0$. *Módszer:* egyenletmegoldás, majd **ellenőrzés**, hogy a kapott gyök eleme-e $D_f$-nek!`,
  },
  {
    type: 'text',
    body: `Fontos a pontos fogalomhasználat: az $f(x_0)$ kifejezésben az $x_0$ a **hely** (az $x$-tengelyen), a kiszámolt $f(x_0)$ pedig az **érték** (az $y$-tengelyen). Például ha $f(x) = x^2 - 3x$, akkor:
- az $x = -2$ helyen a helyettesítési érték $f(-2) = (-2)^2 - 3 \\cdot (-2) = 4 + 6 = 10$;
- az $f(x) = 0$ egyenlet megoldásai ($x(x - 3) = 0 \\Rightarrow x_1 = 0, x_2 = 3$) azok a helyek, ahol a függvény értéke $0$ (ezek a függvény **zérushelyei**).`,
  },
  {
    type: 'tip',
    title: 'Negatív szám behelyettesítésekor zárójel!',
    body: `Az $f(x) = -x^2 + 2x$ képletbe $x = -3$-at beírva sokan hibáznak: nem $-3^2$, hanem $-(-3)^2 + 2 \\cdot (-3) = -9 - 6 = -15$. A változót képzeld egy üres doboznak: $f(\\square) = -(\\square)^2 + 2(\\square)$, és a dobozba írd a negatív számot!`,
  },

  // ── 4. A függvény megadási módjai ──────────────────────────
  { type: 'section', title: 'A függvény megadási módjai' },
  {
    type: 'text',
    body: `Egy függvényt nemcsak képlettel adhatunk meg. Az érettségin négyféle megadási móddal találkozhatsz, és sokszor éppen az a feladat, hogy **átválts** az egyikről a másikra (például táblázatból grafikonra vagy szövegből képletre).`,
  },
  {
    type: 'figure',
    figure: <RepresentationsFigure />,
    caption: 'Ugyanannak az f(x) = 2x − 1 függvénynek a négy megjelenési formája: képlet, értéktáblázat, grafikon és szöveges szabály.',
  },
  {
    type: 'rule',
    title: 'A négy megadási mód előnyei és korlátai',
    body: `- **Képlet (hozzárendelési szabály):** tömör és pontos, bármely $x \\in D_f$ értékre kiszámítható vele $f(x)$, de önmagában nem mindig látszik belőle azonnal a görbe alakja.
- **Értéktáblázat:** közvetlenül mutatja néhány konkrét pont $(x; f(x))$ párját; ha a táblázat a teljes $D_f$-et felsorolja, egyértelműen megadja a függvényt, különben csak mintát ad belőle.
- **Grafikon:** egyetlen pillantással látszik a növekedés, a maximum/minimum, $D_f$ és $R_f$, viszont a leolvasás pontossága véges.
- **Szöveges leírás (vagy esetszétválasztásos képlet):** valós életbeli helyzetekben (pl. adósávok, parkolási díj, postaköltség) természetes; a feladat gyakran ennek képletté vagy grafikonná alakítása.`,
  },
  {
    type: 'text',
    body: `Külön figyelmet érdemelnek a **szakaszosan (esetszétválasztással) megadott függvények**, ahol az értelmezési tartomány különböző részein más-más képlet érvényes, például:

$$
f(x) = \\begin{cases} 2x + 1, & \\text{ha } x < 0, \\\\ x^2 + 1, & \\text{ha } x \\ge 0. \\end{cases}
$$

Helyettesítési érték számításakor itt először mindig azt nézzük meg, **melyik feltételbe** esik a megadott $x$, és csak az ahhoz tartozó ágat használjuk! Például $f(-2) = 2 \\cdot (-2) + 1 = -3$, míg $f(0) = 0^2 + 1 = 1$.`,
  },
  {
    type: 'tip',
    title: 'Táblázatból mikor függvény?',
    body: `Ha egy táblázatban ugyanaz az $x$ érték kétszer is szerepel **eltérő** $y$ értékkel, akkor a táblázat **nem** függvényt ír le. Ha viszont ugyanaz az $y$ ismétlődik különböző $x$-eknél, az teljesen szabályos függvény.`,
  },

  // ── 5. A függvény grafikonja és a függőleges egyenes próba ─
  { type: 'section', title: 'A függvény grafikonja és a függőleges egyenes próba' },
  {
    type: 'definition',
    term: 'Függvény grafikonja',
    body: `Az $f\\colon D_f \\to \\mathbb{R}$ valós függvény **grafikonja** a derékszögű koordináta-rendszer azon $(x; y)$ pontjainak halmaza, amelyekre $x \\in D_f$ és $y = f(x)$:

$$
G_f = \\{\\, (x; f(x)) \\mid x \\in D_f \\,\\}.
$$`,
  },
  {
    type: 'rule',
    title: 'Pont illeszkedése a grafikonra',
    body: `Egy $P(x_0; y_0)$ pont **pontosan akkor** van rajta az $f$ függvény grafikonján, ha:
1. $x_0 \\in D_f$ (értelmezve van ott a függvény), **és**
2. $f(x_0) = y_0$ (a behelyettesített érték egyenlő a pont második koordinátájával).`,
  },
  {
    type: 'text',
    body: `Mivel egy függvénynél minden $x_0 \\in D_f$ helyhez **pontosan egy** $y_0 = f(x_0)$ érték tartozhat, a grafikonon nem lehet két pont pontosan egymás fölött. Ebből adódik a leggyorsabb vizuális döntési teszt:`,
  },
  {
    type: 'rule',
    title: 'Függőleges egyenes próba',
    body: `A koordináta-rendszerben megrajzolt ponthalmaz **pontosan akkor** grafikonja valamilyen $y = f(x)$ függvénynek, ha **minden** az $y$-tengellyel párhuzamos (függőleges) egyenes **legfeljebb egy** pontban metszi.
- Ha van olyan függőleges egyenes, amely **2 vagy több** pontban metszi a görbét, az **nem** függvény grafikonja (pl. kör, fekvő parabola).
- Ha egy függőleges egyenes **0** pontban metszi, az nem baj: az a szám egyszerűen nem eleme $D_f$-nek.`,
  },
  {
    type: 'figure',
    figure: <VerticalLineTestFigure />,
    caption: 'A függőleges egyenes próba: a parabolát minden függőleges egyenes legfeljebb 1 pontban metszi (függvény), a kört viszont 2 pontban is metszheti (nem függvény).',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Rajta van-e a $P(-2; 9)$ pont az $f(x) = x^2 - 2x + 1$ függvény grafikonján?',
        options: [
          'Igen, mert $f(-2) = 9$.',
          'Nem, mert $f(-2) = 1$.',
          'Nem, mert $f(-2) = -7$.',
          'Nem, mert $-2$ nincs az értelmezési tartományban.',
        ],
        correct: 0,
        feedback: '$f(-2) = (-2)^2 - 2 \\cdot (-2) + 1 = 4 + 4 + 1 = 9$, ami megegyezik a pont $y$-koordinátájával, tehát rajta van.',
      },
      {
        question: 'Melyik görbe **NEM** lehet függvény grafikonja?',
        options: [
          'Egy vízszintes egyenes ($y = 3$).',
          'Egy függőleges egyenes ($x = 3$).',
          'Egy lefelé nyíló parabola ($y = -x^2 + 4$).',
          'Egy abszolútérték-függvény V-alakú grafikonja.',
        ],
        correct: 1,
        feedback: 'Az $x = 3$ függőleges egyenest önmaga (mint függőleges egyenes) végtelen sok pontban metszi: a $3$-hoz minden valós szám hozzá lenne rendelve.',
      },
      {
        question: 'Adott az $f(x) = \\begin{cases} x + 4, & x < 1 \\\\ 2x - 3, & x \\ge 1 \\end{cases}$ függvény. Mennyi $f(1) + f(0)$?',
        options: ['$3$', '$5$', '$4$', '$1$'],
        correct: 0,
        feedback: 'Az $x = 1$ a második ágba tartozik: $f(1) = 2 \\cdot 1 - 3 = -1$. Az $x = 0$ az első ágba: $f(0) = 0 + 4 = 4$. Összegük $-1 + 4 = 3$.',
      },
    ],
  },

  // ── 6. Értelmezési tartomány és értékkészlet leolvasása grafikonról ─
  { type: 'section', title: 'Értelmezési tartomány és értékkészlet leolvasása grafikonról' },
  {
    type: 'text',
    body: `Grafikonról a $D_f$ és az $R_f$ meghatározása geometriai értelemben **merőleges vetítés** (árnyékolás) a két tengelyre:
- Képzeld el, hogy felülről és alulról rávilágítasz a grafikonra: az **$x$-tengelyre vetülő árnyék** az értelmezési tartomány ($D_f$).
- Képzeld el, hogy balról és jobbról világítasz rá: az **$y$-tengelyre vetülő árnyék** az értékkészlet ($R_f$).`,
  },
  {
    type: 'figure',
    figure: <DomainRangeGraphFigure />,
    caption: 'A grafikon merőleges vetülete az x-tengelyre az értelmezési tartomány (Df = [−3; 4)), az y-tengelyre pedig az értékkészlet (Rf = [−2; 3]).',
  },
  {
    type: 'rule',
    title: 'Teli pont és üres karika jelentése',
    body: `- **Teli pont ($\\bullet$):** a végpont **része** a grafikonnak $\\Rightarrow$ az intervallum szélén **szögletes zárójel**: $[\\dots$ vagy $\\dots]$.
- **Üres karika ($\\circ$):** a végpont **nem része** a grafikonnak $\\Rightarrow$ az intervallum szélén **kerek zárójel**: $(\\dots$ vagy $\\dots)$.
- **Figyelem az értékkészletnél!** Ha egy $y_0$ értéket az egyik helyen üres karika „kihagy”, de egy **másik** $x$-nél a görbe ténylegesen felveszi ugyanazt az $y_0$-t (mint az ábrán az $y = 1$-et!), akkor $y_0$ **eleme** $R_f$-nek!`,
  },
  {
    type: 'tip',
    title: 'Ne téveszd össze a két tengelyt!',
    body: `Az érettségi egyik leggyakoribb figyelmetlensége, hogy valaki felcseréli a két tengelyt. Használd ezt a gyors emlékeztetőt: **Értelmezési tartomány** $\\leftrightarrow$ vízszintes **$x$-tengely** (balról jobbra), **Értékkészlet** $\\leftrightarrow$ függőleges **$y$-tengely** (lentről felfelé, a legkisebb értéktől a legnagyobbig!).`,
  },
  {
    type: 'text',
    body: `**Mit jelent grafikonon az $f(x) = c$ egyenlet?** Ha egy adott $c$ számhoz keressük az összes $x$ helyet, ahol $f(x) = c$, akkor az $y = c$ magasságban húzzunk egy **vízszintes egyenest**, és olvassuk le a görbével való metszéspontok **$x$-koordinátáit**. Ha a vízszintes egyenes nem metszi a grafikont, akkor $c \\notin R_f$, tehát az $f(x) = c$ egyenletnek nincs megoldása.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy folytonos függvény grafikonja a $(-2; 5)$ teli pontból indul, a $(1; -3)$ pontban eléri a legkisebb értékét, majd a $(4; 2)$ üres karikában ér véget. Mi a függvény **értelmezési tartománya**?',
        options: [
          '$[-2; 4)$',
          '$[-3; 5]$',
          '$(-2; 4]$',
          '$[-2; 4]$',
        ],
        correct: 0,
        feedback: 'Az értelmezési tartományt az $x$-tengelyről olvassuk le balról jobbra: a legbaloldalibb pont $x = -2$ (teli pont $\\Rightarrow$ zárt), a legjobboldalibb $x = 4$ (üres karika $\\Rightarrow$ nyílt), tehát $D_f = [-2; 4)$.',
      },
      {
        question: 'Az előző feladat függvényének (teli $(-2; 5)$, minimum $(1; -3)$, üres $(4; 2)$) mi az **értékkészlete**?',
        options: [
          '$[-2; 4)$',
          '$[-3; 5]$',
          '$(-3; 5]$',
          '$[2; 5]$',
        ],
        correct: 1,
        feedback: 'Az értékkészletet az $y$-tengelyről olvassuk le lentről felfelé: a legkisebb érték $y = -3$ (a görbe felveszi), a legnagyobb $y = 5$ (teli végpont, tehát felveszi). Az $y = 2$-t a bal oldali ágon felveszi a görbe, így $R_f = [-3; 5]$.',
      },
      {
        question: 'Egy függvény grafikonjának jobb oldali végpontja a $(3; 6)$ üres karika, és a görbe minden más pontjában $y < 6$. Eleme-e a $6$ a függvény értékkészletének?',
        options: [
          'Igen, mert a görbe a $6$-hoz tetszőlegesen közel megy.',
          'Nem, mert a $6$-ot sehol sem veszi fel a függvény.',
          'Igen, mert a $3$ eleme az értelmezési tartománynak.',
          'Nem dönthető el a grafikonról.',
        ],
        correct: 1,
        feedback: 'Az értékkészlet a **ténylegesen felvett** függvényértékek halmaza. Mivel a $(3; 6)$ üres karika és máshol $y < 6$, a $6$ értéket soha nem veszi fel a függvény, tehát $6 \\notin R_f$.',
      },
    ],
  },

  // ── 7. A legbővebb értelmezési tartomány ───────────────────
  { type: 'section', title: 'A legbővebb értelmezési tartomány' },
  {
    type: 'definition',
    term: 'Legbővebb értelmezési tartomány',
    body: `Ha egy valós függvényt csak a hozzárendelési szabályával (képletével) adnak meg, és nem szabnak meg külön alaphalmazt, akkor a **legbővebb értelmezési tartomány** a valós számok azon legbővebb $D_f \\subseteq \\mathbb{R}$ részhalmaza, amelynek minden elemén a képletben szereplő műveletek elvégezhetők és valós számot adnak.`,
  },
  {
    type: 'text',
    body: `A polinomoknál (pl. $3x^2 - 5x + 1$), az abszolút értéknél ($|x - 2|$), a páratlan indexű gyöknél ($\\sqrt[3]{x + 4}$), az exponenciális függvénynél ($2^x$), valamint a szinusz- és koszinuszfüggvénynél **nincs semmilyen kikötés**: ezek minden valós számra értelmezettek ($D_f = \\mathbb{R}$). A középiskolai matematikában **négy alapművelet** szűkítheti le az értelmezési tartományt:`,
  },
  {
    type: 'figure',
    figure: <DomainRestrictionsFigure />,
    caption: 'A négy klasszikus kikötés, amelyeket minden képletben végig kell nézni a legbővebb értelmezési tartomány meghatározásakor.',
  },
  {
    type: 'rule',
    title: 'A négy fő kikötés összefoglalása',
    body: `1. **Tört nevezője nem lehet nulla:** $\\dfrac{P(x)}{Q(x)} \\implies Q(x) \\neq 0$.
2. **Páros indexű gyök alatt nem lehet negatív szám:** $\\sqrt[2k]{A(x)} \\implies A(x) \\ge 0$. *(Páratlan gyöknél, pl. $\\sqrt[3]{A(x)}$, nincs kikötés!)*
3. **Logaritmus argumentuma szigorúan pozitív:** $\\log_a A(x) \\implies A(x) > 0$ (ahol $a > 0, a \\neq 1$).
4. **Tangens és kotangens:** $\\operatorname{tg} A(x) = \\dfrac{\\sin A(x)}{\\cos A(x)} \\implies \\cos A(x) \\neq 0$, vagyis $A(x) \\neq \\dfrac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$); kotangensnél $\\sin A(x) \\neq 0$, vagyis $A(x) \\neq k\\pi$ ($k \\in \\mathbb{Z}$).`,
  },
  {
    type: 'rule',
    title: 'Nevezőben lévő négyzetgyök: a kettes szabály kombinációja',
    body: `Ha egy páros gyök **tört nevezőjében** áll, például $f(x) = \\dfrac{1}{\\sqrt{x - 3}}$, akkor **két** kikötés teljesül egyszerre:
- a gyök miatt $x - 3 \\ge 0$,
- a nevező miatt $\\sqrt{x - 3} \\neq 0 \\iff x - 3 \\neq 0$.

A kettő együtt szigorú egyenlőtlenséget ad: **$x - 3 > 0 \\iff x > 3$**, tehát $D_f = (3; +\\infty)$.`,
  },
  {
    type: 'tip',
    title: 'Mindig az eredeti képletből írd fel a kikötést!',
    body: `Soha ne egyszerűsíts törtet, és ne bonts gyököt a kikötések felírása előtt! A $\\dfrac{x^2 - 4}{x - 2}$ képlet egyszerűsítve $x + 2$, mégis $x \\neq 2$ az értelmezési tartomány kikötése, mert $x = 2$-re az eredeti tört $\\frac{0}{0}$ lenne.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi az $f(x) = \\dfrac{5}{\\sqrt{4 - x}}$ függvény legbővebb értelmezési tartománya?',
        options: [
          '$(-\\infty; 4]$',
          '$(-\\infty; 4)$',
          '$(4; +\\infty)$',
          '$\\mathbb{R} \\setminus \\{4\\}$',
        ],
        correct: 1,
        feedback: 'A négyzetgyök a nevezőben van, ezért a gyök alatti kifejezésnek szigorúan pozitívnak kell lennie: $4 - x > 0 \\iff x < 4$, vagyis $D_f = (-\\infty; 4)$.',
      },
      {
        question: 'Mi az $f(x) = \\sqrt[3]{x - 5} + \\lg(x + 2)$ függvény legbővebb értelmezési tartománya?',
        options: [
          '$[5; +\\infty)$',
          '$(-2; +\\infty)$',
          '$[-2; +\\infty)$',
          '$(-2; 5]$',
        ],
        correct: 1,
        feedback: 'A köbgyök (páratlan indexű gyök!) minden valós számra értelmezett, nem ad kikötést. A tízes alapú logaritmus miatt $x + 2 > 0 \\iff x > -2$, tehát $D_f = (-2; +\\infty)$.',
      },
      {
        question: 'Melyik függvény legbővebb értelmezési tartománya a teljes $\\mathbb{R}$?',
        options: [
          '$f(x) = \\dfrac{1}{x^2 - 4}$',
          '$g(x) = \\dfrac{1}{x^2 + 4}$',
          '$h(x) = \\sqrt{x^2 - 4}$',
          '$k(x) = \\lg(x^2)$',
        ],
        correct: 1,
        feedback: 'Mivel $x^2 \\ge 0$, ezért $x^2 + 4 \\ge 4 > 0$ minden valós $x$-re, a nevező soha nem nulla. A $k(x) = \\lg(x^2)$ esetén $x = 0$ kizárt ($\\lg 0$ nem értelmezett)!',
      },
    ],
  },

  // ── 8. Összetett képletek értelmezési tartománya (EMELT) ───
  { type: 'section', title: 'Összetett képletek értelmezési tartománya', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten egyetlen képletben gyakran **három-négy** kikötés is szerepel egyszerre (például gyök a számlálóban, logaritmus a nevezőben, másodfokú kifejezés a gyök alatt). Ilyenkor a végső értelmezési tartomány az egyes kikötések megoldáshalmazainak **metszete** (közös része): minden feltételnek **egyidejűleg** kell teljesülnie.`,
  },
  {
    type: 'rule',
    title: 'Összetett képletek vizsgálati algoritmusa',
    levels: EMELT,
    body: `1. **Listázd az összes kikötést** kívülről befelé (nevezők $\\neq 0$, páros gyökök $\\ge 0$, logaritmus-argumentumok $> 0$, logaritmus-alapok $> 0$ és $\\neq 1$, tangens/kotangens).
2. **Oldd meg külön-külön** az egyes egyenleteket és egyenlőtlenségeket (másodfokú egyenlőtlenségnél vázolj parabolát, törtes egyenlőtlenségnél készíts előjeltáblázatot!).
3. **Ábrázold közös számegyenesen** a megoldáshalmazokat (sávonként egymás fölött), és olvasd le a **metszetet**.
4. **Ellenőrizd a végpontokat** (üres vagy teli karika?) és az elszigetelt kizárt pontokat!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CompoundDomainNumberLineFigure />,
    caption: 'A közös számegyenesen azonnal látszik mindhárom kikötés és a metszetük: ne felejtsd ki a nevező nullhelyét (ln(5 − x) = 0 ⇒ x = 4)!',
  },
  {
    type: 'tip',
    title: 'A nevezőben álló logaritmus rejtett csapdája',
    levels: EMELT,
    body: `Ha $\\log_a(A(x))$ áll a **nevezőben**, két dolog kell:
1. $A(x) > 0$ (mert logaritmus argumentuma), **és**
2. $\\log_a(A(x)) \\neq 0 \\iff A(x) \\neq 1$ (mert a nevező nem lehet nulla, és $\\log_a 1 = 0$!).

Ezt a második feltételt ($A(x) \\neq 1$) felejtik el a legtöbben az emelt érettségin!`,
  },
  {
    type: 'rule',
    title: 'Paraméteres értelmezési tartomány a teljes R-en',
    levels: EMELT,
    body: `Gyakori emelt érettségi kérdés: *mely $p$ paraméter esetén értelmezett $f(x)$ minden valós számra?*
- Ha a nevező másodfokú: $\\dfrac{1}{ax^2 + bx + c}$ akkor értelmezett minden $x \\in \\mathbb{R}$-re ($a \\neq 0$), ha a nevezőnek nincs valós gyöke, vagyis **$D = b^2 - 4ac < 0$**.
- Ha gyök alatt áll: $\\sqrt{ax^2 + bx + c}$ akkor értelmezett minden $x \\in \\mathbb{R}$-re ($a \\neq 0$), ha **$a > 0$ és $D \\le 0$** (ha $a = 0$, külön meg kell vizsgálni a lineáris/konstans esetet!).
- Ha nevezőben lévő gyök vagy logaritmus alatt áll ($ax^2 + bx + c > 0$ minden $x$-re): **$a > 0$ és $D < 0$** (szigorú egyenlőtlenség!).`,
  },

  // ── 9. Trigonometrikus és összetett logaritmikus kikötések (EMELT) ─
  { type: 'section', title: 'Trigonometrikus és összetett logaritmikus kikötések', levels: EMELT },
  {
    type: 'rule',
    title: 'Változó alapú logaritmus kikötései',
    levels: EMELT,
    body: `A $\\log_{a(x)} b(x)$ kifejezés **három** egyidejű feltételhez kötött:
$$
a(x) > 0, \\qquad a(x) \\neq 1, \\qquad b(x) > 0.
$$
Például $\\log_{x - 1}(6 - x)$ esetén: $x - 1 > 0 \\iff x > 1$; $x - 1 \\neq 1 \\iff x \\neq 2$; és $6 - x > 0 \\iff x < 6$. A metszet: $D_f = (1; 2) \\cup (2; 6)$.`,
  },
  {
    type: 'rule',
    title: 'Összetett trigonometrikus kikötések',
    levels: EMELT,
    body: `Trigonometrikus függvényeknél mindig **radiánban** adjuk meg az értelmezési tartományt:
- $\\operatorname{tg}(A(x))$: $\\;A(x) \\neq \\dfrac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$). Például $\\operatorname{tg}(2x)$ esetén $2x \\neq \\dfrac{\\pi}{2} + k\\pi \\iff x \\neq \\dfrac{\\pi}{4} + k\\cdot\\dfrac{\\pi}{2}$.
- $\\operatorname{ctg}(A(x))$: $\\;A(x) \\neq k\\pi$ ($k \\in \\mathbb{Z}$).
- $\\dfrac{1}{\\sin x}$: $\\;x \\neq k\\pi$; $\\quad\\dfrac{1}{\\cos x}$: $\\;x \\neq \\dfrac{\\pi}{2} + k\\pi$; $\\quad\\dfrac{1}{2\\sin x - 1}$: $\\;\\sin x \\neq \\dfrac{1}{2} \\iff x \\neq \\dfrac{\\pi}{6} + 2k\\pi$ és $x \\neq \\dfrac{5\\pi}{6} + 2k\\pi$.
- $\\sqrt{\\sin x}$: $\\;\\sin x \\ge 0 \\iff x \\in [2k\\pi;\\; \\pi + 2k\\pi]$ ($k \\in \\mathbb{Z}$).`,
  },
  {
    type: 'tip',
    title: 'Ne feledd a k ∈ Z megjegyzést!',
    levels: EMELT,
    body: `Trigonometrikus értelmezési tartománynál az emelt érettségi javítási útmutatója külön figyeli, hogy kiírtad-e: **$k \\in \\mathbb{Z}$**. Ha egy törtben $2x$ van a tangens belsejében, az egész egyenletet (a $+k\\pi$ tagot is!) el kell osztani 2-vel.`,
  },

  // ── 10. Két függvény egyenlősége és a szűkítés (EMELT) ─────
  { type: 'section', title: 'Két függvény egyenlősége és a szűkítés', levels: EMELT },
  {
    type: 'definition',
    term: 'Két függvény egyenlősége',
    levels: EMELT,
    body: `Az $f$ és $g$ függvényt **egyenlőnek** nevezzük ($f = g$), ha **két** feltétel egyszerre teljesül:
1. Az értelmezési tartományuk megegyezik: $D_f = D_g$.
2. Az értelmezési tartomány minden eleméhez ugyanazt az értéket rendelik: $f(x) = g(x)$ minden $x \\in D_f$ esetén.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <FunctionEqualityFigure />,
    caption: 'Bár x ≠ 1 esetén (x² − 1)/(x − 1) = x + 1, a két függvény NEM egyenlő, mert az értelmezési tartományuk eltér: f grafikonján lyuk van az (1; 2) pontban.',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Ugyanezért **nem egyenlő** az $f(x) = \\lg(x^2)$ és a $g(x) = 2\\lg x$ függvény sem: bár pozitív számokra igaz a logaritmus-azonosság, $D_f = \\mathbb{R} \\setminus \\{0\\}$, míg $D_g = (0; +\\infty)$. Hasonlóan $\\sqrt{x^2} = |x|$ minden valós számra, tehát $\\sqrt{x^2}$ nem egyenlő $x$-szel (csak a $[0; +\\infty)$ halmazra **szűkítve** egyeznek meg).`,
  },
  {
    type: 'rule',
    title: 'Függvény szűkítése',
    levels: EMELT,
    body: `Ha egy $f$ függvényt az értelmezési tartományának egy $H \\subset D_f$ részhalmazán vizsgálunk csak, az eredeti függvény **$H$-ra való szűkítését** kapjuk (jele $f|_H$). A szűkítés **új függvény**: értelmezési tartománya $H$, és az értékkészlete is megváltozhat (szűkülhet).`,
  },

  // ── 11. Az értékkészlet meghatározása algebrai módszerrel (EMELT) ─
  { type: 'section', title: 'Az értékkészlet meghatározása algebrai módszerrel', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Nem minden függvény értékkészletét könnyű grafikonról leolvasni. Emelt szinten három biztos algebrai eszközzel határozhatod meg pontosan $R_f$-et:`,
  },
  {
    type: 'rule',
    title: 'Három algebrai módszer az értékkészletre',
    levels: EMELT,
    body: `1. **Teljes négyzetté alakítás (másodfokú függvény):** $f(x) = a(x - u)^2 + v$. Mivel $(x - u)^2 \\ge 0$, ha $a > 0$, akkor $R_f = [v; +\\infty)$; ha $a < 0$, akkor $R_f = (-\\infty; v]$. Korlátozott $[p; q]$ intervallumon ellenőrizd, benne van-e az $u$ csúcspont $[p; q]$-ban!
2. **Alapfüggvény értékkészletéből becslés (lánc-módszer):** indulj ki egy ismert korlátból (pl. $-1 \\le \\sin x \\le 1$, vagy $\\sqrt{x - 1} \\ge 0$, vagy $2^x > 0$), és lépésről lépésre építsd fel belőle $f(x)$-et!
3. **Kifejezés $x$-re (paraméteres egyenlet):** az $y \\in R_f$ feltétel pontosan azt jelenti, hogy az $f(x) = y$ egyenletnek **van megoldása** $D_f$-ben. Például törtfüggvénynél ($y = \\frac{ax + b}{cx + d}$) fejezd ki $x$-et $y$-nal, és nézd meg, mely $y$-okra van értelmezve (és esik $D_f$-be)!`,
  },
  {
    type: 'tip',
    title: 'Törtlineáris függvény értékkészlete egy másodperc alatt',
    levels: EMELT,
    body: `Az $f(x) = \\dfrac{ax + b}{cx + d}$ ($c \\neq 0$, $ad - bc \\neq 0$) alakú törtlineáris függvény értelmezési tartománya $D_f = \\mathbb{R} \\setminus \\left\\{-\\dfrac{d}{c}\\right\\}$, értékkészlete pedig **$R_f = \\mathbb{R} \\setminus \\left\\{\\dfrac{a}{c}\\right\\}$** (a főegyütthatók hányadosát soha nem veszi fel). Ezt a képletet mindig érdemes gyors ellenőrzésre használni!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi az $f(x) = \\dfrac{1}{\\ln(x - 2)}$ függvény legbővebb értelmezési tartománya?',
        options: [
          '$(2; +\\infty)$',
          '$(2; 3) \\cup (3; +\\infty)$',
          '$[2; 3) \\cup (3; +\\infty)$',
          '$\\mathbb{R} \\setminus \\{2; 3\\}$',
        ],
        correct: 1,
        feedback: 'Egyrészt $x - 2 > 0 \\iff x > 2$; másrészt a nevező nem lehet $0$: $\\ln(x - 2) \\neq 0 \\iff x - 2 \\neq 1 \\iff x \\neq 3$. Így $D_f = (2; 3) \\cup (3; +\\infty)$.',
      },
      {
        question: 'Mely $p$ valós számokra értelmezett $f(x) = \\sqrt{x^2 + px + 4}$ minden valós $x$-re?',
        options: [
          '$-4 < p < 4$',
          '$-4 \\le p \\le 4$',
          '$p \\le -4$ vagy $p \\ge 4$',
          '$p > 4$',
        ],
        correct: 1,
        feedback: 'A főegyüttható $1 > 0$, így pontosan akkor $x^2 + px + 4 \\ge 0$ minden $x \\in \\mathbb{R}$-re, ha a diszkrimináns nem pozitív: $p^2 - 16 \\le 0 \\iff -4 \\le p \\le 4$.',
      },
      {
        question: 'Melyik pár alkot **egyenlő** függvényeket a természetes (legbővebb) értelmezési tartományukon?',
        options: [
          '$f(x) = \\dfrac{x^2 - 9}{x - 3}$ és $g(x) = x + 3$',
          '$f(x) = \\lg(x^2)$ és $g(x) = 2\\lg x$',
          '$f(x) = \\sqrt{x^2}$ és $g(x) = |x|$',
          '$f(x) = (\\sqrt{x})^2$ és $g(x) = x$',
        ],
        correct: 2,
        feedback: 'Mindkettő értelmezési tartománya $\\mathbb{R}$, és minden valós számra $\\sqrt{x^2} = |x|$. A többi párnál eltér az értelmezési tartomány (pl. $(\\sqrt{x})^2$ csak $x \\ge 0$-ra értelmezett).',
      },
      {
        question: 'Mi az $f(x) = \\dfrac{3x - 1}{x + 2}$ függvény értékkészlete a legbővebb értelmezési tartományán?',
        options: [
          '$\\mathbb{R} \\setminus \\{-2\\}$',
          '$\\mathbb{R} \\setminus \\{3\\}$',
          '$\\mathbb{R} \\setminus \\{-\\frac{1}{2}\\}$',
          '$\\mathbb{R}$',
        ],
        correct: 1,
        feedback: '$y = \\frac{3x - 1}{x + 2} \\iff xy + 2y = 3x - 1 \\iff x(y - 3) = -2y - 1 \\iff x = \\frac{-2y - 1}{y - 3}$, ami pontosan $y \\neq 3$ esetén ad megoldást (és ez sosem lesz $-2$). Így $R_f = \\mathbb{R} \\setminus \\{3\\}$.',
      },
    ],
  },

  // ── Összefoglalók ──────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Függvény:** az értelmezési tartomány ($D_f$) **minden** eleméhez **pontosan egy** értéket rendel (két $x$-hez tartozhat ugyanaz az $y$, de egy $x$-hez nem tartozhat két $y$).',
      '**Grafikon:** a függőleges egyenes próba dönti el, hogy függvény-e (legfeljebb 1 metszéspont). $D_f$ az **$x$-tengelyre**, $R_f$ az **$y$-tengelyre** való vetület; a teli pont zárt, az üres karika nyílt intervallumvéget jelent.',
      '**Helyettesítési érték:** $f(x_0)$-t behelyettesítéssel kapjuk (negatív számnál zárójel!); az $f(x) = y_0$ egyenlet pedig megadja az adott értékhez tartozó $x$ helyeket.',
      '**Legbővebb értelmezési tartomány:** tört nevezője $\\neq 0$, páros gyök alatt $\\ge 0$ (nevezőben $> 0$), logaritmus argumentuma $> 0$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Összetett képletek:** írd fel az összes kikötést (nevező $\\neq 0$, páros gyök $\\ge 0$, logaritmus-argumentum $> 0$, logaritmus-alap $> 0$ és $\\neq 1$, tangens/kotangens), és vedd a megoldáshalmazok **metszetét** számegyenesen!',
      '**Rejtett csapda:** nevezőben álló logaritmusnál $\\log_a(A(x)) \\neq 0 \\iff A(x) \\neq 1$; paraméteres másodfokú kikötésnél $\\ge 0$-hoz $a > 0, D \\le 0$, szigorú $> 0$-hoz $a > 0, D < 0$ kell.',
      '**Függvények egyenlősége:** $f = g$ akkor és csak akkor, ha $D_f = D_g$ **és** minden $x \\in D_f$-re $f(x) = g(x)$ (a kikötést mindig egyszerűsítés előtt vizsgáld!).',
      '**Értékkészlet algebrailag:** teljes négyzetté alakítás, lánc-becslés ($\\sin x \\in [-1; 1]$, $a^x > 0$), vagy az $f(x) = y$ egyenlet megoldhatóságának vizsgálata $D_f$-ben.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott példákat, a tipikus érettségi hibákat és a pontozott vizsgafeladatokat a **Kidolgozott feladatok** fülön!`,
  },
];
