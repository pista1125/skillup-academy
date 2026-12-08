import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsDistanceNumberLine,
  AbsGraphicalSolution,
  CaseSplitNumberLine,
  DoubleSquaringSchema,
  ExtraneousRootGraph,
  RadicalEquationFourSteps,
  RadicalTwoConditions,
  SqrtSquareAbsBridge,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.5 Négyzetgyökös és abszolútértékes egyenletek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const gyokosAbszolutEgyenletekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a négyzetgyökös és az abszolútértékes egyenletek az **I. részben 2–4 pontos** feladatként, a **II. részben pedig 5–12 pontos** algebrai vagy geometriai feladatok kulcslépéseként bukkannak fel. A két legfontosabb vizsgaszabály: négyzetgyökös egyenletnél a négyzetre emelés **nem ekvivalens átalakítás**, ezért a **visszahelyettesítéses ellenőrzés (vagy kikötések vizsgálata) külön pontot ér**; abszolútértéknél pedig a $|x - a| = b$ típust a számegyeneses távolság-értelmezéssel érdemes megoldani.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\sqrt{2x + 5} = 3$ egyenletet!',
      'Oldja meg a valós számok halmazán a $\\sqrt{x + 6} = x$ egyenletet!',
      'Határozza meg az $|x - 3| = 5$ egyenlet valós megoldásait!',
      'Oldja meg a $|2x + 1| = 7$ egyenletet a valós számok halmazán!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű típusokon túl megjelennek a **két négyzetgyököt tartalmazó egyenletek** (kétszeri négyzetre emelés), az **új ismeretlen bevezetésével másodfokúra visszavezethető gyökös egyenletek**, valamint a 2024-es vizsgaleírás szerinti **egyszerű abszolútértékes egyenletek esetszétválasztással** ($|ax + b| = cx + d$, ill. két abszolútérték összege vagy egyenlősége). A pontozás szigorúan díjazza az értelmezési tartományt, a tartományon belüli ellenőrzést és a hamis gyökök indokolt elvetését.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\sqrt{x + 7} - \\sqrt{x - 1} = 2$ egyenletet!',
      'Oldja meg a valós számok halmazán az $x - 5\\sqrt{x} + 6 = 0$ egyenletet!',
      'Határozza meg az $|x - 2| = 2x - 7$ egyenlet megoldásait esetszétválasztással!',
      'Oldja meg a valós számok halmazán az $|x - 1| + |x + 2| = 5$ egyenletet!',
    ],
  },
  {
    type: 'text',
    body: `Az eddigi algebrai egyenleteknél (elsőfokú, másodfokú) többnyire **ekvivalens átalakításokkal** dolgoztunk: minden lépés után pontosan ugyanaz maradt a megoldáshalmaz. A **négyzetgyökös** és az **abszolútértékes** egyenletekben megjelenik egy alapvető újdonság: mindkét művelet **nemnegatív eredményt** ad ($\\sqrt{A} \\ge 0$ és $|A| \\ge 0$), és eltünteti az előjelet. Emiatt két kulcsfontosságú szokást kell rutinná tenned: a **kikötések felírását** és a **kötelező ellenőrzést**.`,
  },

  // ── 1. Mi a négyzetgyökös egyenlet, és miért kötelező az ellenőrzés? ──
  { type: 'section', title: 'Mi a négyzetgyökös egyenlet, és miért kötelező az ellenőrzés?' },
  {
    type: 'definition',
    term: 'Négyzetgyökös egyenlet',
    body: `**Négyzetgyökös egyenletnek** nevezzük az olyan egyenletet, amelyben az ismeretlen (legalább egy helyen) **négyzetgyökjel alatt** szerepel — például $\\sqrt{3x - 2} = 4$ vagy $\\sqrt{x + 2} = x$.
(Az $x\\sqrt{2} = 5$ *nem* négyzetgyökös egyenlet, mert itt csak konstans áll a gyökjel alatt.)`,
  },
  {
    type: 'text',
    body: `Emlékezzünk a négyzetgyök pontos definíciójára: egy $a \\ge 0$ valós szám **négyzetgyöke** az az **egyetlen nemnegatív** valós szám, amelynek a négyzete $a$.
- Negatív számnak a valós számok halmazán **nincs négyzetgyöke** (tehát minden gyökjel alatti kifejezésre $f(x) \\ge 0$).
- A négyzetgyök értéke **soha nem lehet negatív** (tehát $\\sqrt{f(x)} \\ge 0$, például $\\sqrt{9} = 3$, és **nem** $\\pm 3$!).`,
  },
  {
    type: 'rule',
    title: 'Miért nem ekvivalens a négyzetre emelés?',
    body: `Igaz, hogy ha $A = B$, akkor $A^2 = B^2$. **Visszafelé azonban ez nem igaz!**
$$
A^2 = B^2 \\iff A = B \\quad \\text{vagy} \\quad A = -B.
$$
Például $-3 \\ne 3$, mégis $(-3)^2 = 3^2 = 9$. Amikor egy egyenlet mindkét oldalát négyzetre emeljük, az eredeti $A = B$ egyenlet megoldásai mellé **becsúszhatnak** az $A = -B$ egyenlet megoldásai is — ezeket nevezzük **hamis gyököknek**.`,
  },
  {
    type: 'tip',
    title: 'Az ellenőrzés nem formalitás — vizsgapont múlik rajta!',
    body: `Az érettségi javítási útmutatókban a négyzetgyökös egyenleteknél az ellenőrzés (vagy a teljes ekvivalencia-kikötés + összevetés) rendszerint **külön 1–2 pontot** ér. Még ha úgy is tűnik, hogy minden kapott szám jó, **mindig írd le a visszahelyettesítést az eredeti egyenlet bal és jobb oldalába**!`,
  },

  // ── 2. A négyzetgyökös egyenlet megoldásának 4 lépése ──
  { type: 'section', title: 'A négyzetgyökös egyenlet megoldásának 4 lépése' },
  {
    type: 'text',
    body: `A középszintű (és a legtöbb emelt szintű) négyzetgyökös egyenlet egyetlen, könnyen megjegyezhető négyes séma szerint oldható meg. Ha ehhez a sorrendhez ragaszkodsz, elkerülöd a felesleges számolást és a hamis gyököket is.`,
  },
  {
    type: 'figure',
    figure: <RadicalEquationFourSteps />,
    caption: 'A négyzetgyökös egyenletek megoldásának négy alapvető lépése: a 4. lépés (ellenőrzés az eredeti egyenletbe) soha nem hagyható el.',
  },
  {
    type: 'rule',
    title: 'A 4 lépéses megoldási algoritmus',
    body: `1. **Kikötés (értelmezési tartomány):** minden gyökjel alatti kifejezésre írd fel, hogy $\\ge 0$ (ha pedig már látod a $\\sqrt{f(x)} = g(x)$ alakot, akkor a $g(x) \\ge 0$ feltételt is).
2. **Izolálás:** rendezd az egyenletet úgy, hogy a **négyzetgyökös kifejezés egyedül álljon** az egyik oldalon (pl. $\\sqrt{2x - 1} + 3 = 8 \\implies \\sqrt{2x - 1} = 5$).
3. **Négyzetre emelés és megoldás:** emeld négyzetre mindkét oldalt, amivel eltűnik a gyökjel, majd oldd meg a kapott első- vagy másodfokú egyenletet.
4. **Kötelező ellenőrzés:** minden kapott gyökjelöltet helyettesíts vissza az **eredeti** egyenletbe! Csak azok a számok lesznek valódi megoldások, amelyekre a bal és a jobb oldal is értelmezett és egyenlő.`,
  },
  {
    type: 'rule',
    title: 'Azonnali felismerés: √f(x) = c konstans jobb oldallal',
    body: `Ha izolálás után a jobb oldalon egyetlen $c$ valós szám áll:
- Ha **$c < 0$** (pl. $\\sqrt{x + 4} = -2$): **azonnal állj meg!** A négyzetgyök értéke nem lehet negatív, ezért a megoldáshalmaz üres ($M = \\emptyset$). Tilos négyzetre emelni!
- Ha **$c = 0$**: $\\sqrt{f(x)} = 0 \\iff f(x) = 0$.
- Ha **$c > 0$**: $\\sqrt{f(x)} = c \\iff f(x) = c^2$ (itt az $f(x) \\ge 0$ feltétel automatikusan teljesül, mert $c^2 > 0$).`,
  },
  {
    type: 'tip',
    title: 'Mindig izolálj négyzetre emelés előtt!',
    body: `A $\\sqrt{x + 3} - 2 = 5$ egyenletet ne emeld négyzetre közvetlenül, mert a bal oldalon kétszeres szorzatként megmarad a gyök ($x + 3 - 4\\sqrt{x + 3} + 4 = 25$)! Előbb add hozzá a $2$-t mindkét oldalhoz: $\\sqrt{x + 3} = 7$, és csak ezután emelj négyzetre: $x + 3 = 49 \\implies x = 46$.`,
  },

  // ── 3. A hamis gyök keletkezése és a g(x) ≥ 0 feltétel ──
  { type: 'section', title: 'A hamis gyök keletkezése és a g(x) ≥ 0 feltétel' },
  {
    type: 'text',
    body: `Nézzük meg közelebbről, mi történik a $\\sqrt{x + 2} = x$ egyenletnél! Ha négyzetre emelünk, $x + 2 = x^2$, azaz $x^2 - x - 2 = 0$, amelynek gyökei $x_1 = 2$ és $x_2 = -1$. Mindkét szám kielégíti a gyökjel alatti $x + 2 \\ge 0$ kikötést ($2 + 2 = 4 \\ge 0$ és $-1 + 2 = 1 \\ge 0$), mégis **$x_2 = -1$ hamis gyök**, mert visszahelyettesítve $\\sqrt{-1 + 2} = \\sqrt{1} = 1 \\ne -1$. Miért?`,
  },
  {
    type: 'figure',
    figure: <ExtraneousRootGraph />,
    caption: 'A négyzetre emelés a teljes $y^2 = x + 2$ fekvő parabolát metszi az $y = x$ egyenessel: az $x = -1$ pont az alsó, $y = -\\sqrt{x + 2}$ ágra esik, ezért nem gyöke az eredeti egyenletnek.',
  },
  {
    type: 'figure',
    figure: <RadicalTwoConditions />,
    caption: 'A $\\sqrt{f(x)} = g(x)$ egyenlet két nemnegativitási feltétele: az $f(x) \\ge 0$ az értelmezhetőséget, a $g(x) \\ge 0$ pedig a hamis gyökök kizárását biztosítja.',
  },
  {
    type: 'rule',
    title: 'Ekvivalens átalakítás négyzetre emeléssel',
    body: `A $\\sqrt{f(x)} = g(x)$ egyenlet pontosan akkor ekvivalens az $f(x) = (g(x))^2$ egyenlettel, ha előírjuk a jobb oldal nemnegativitását:
$$
\\sqrt{f(x)} = g(x) \\iff \\begin{cases} g(x) \\ge 0, \\\\ f(x) = (g(x))^2. \\end{cases}
$$
Érdekesség: ha $f(x) = (g(x))^2$, akkor $f(x)$ egy valós szám négyzete, tehát az $f(x) \\ge 0$ feltétel **automatikusan** teljesül minden olyan $x$-re, amely megoldja az $f(x) = (g(x))^2$ egyenletet! A hamis gyökök kizárásáért tehát valójában a **$g(x) \\ge 0$** feltétel a felelős.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik a $\\sqrt{x + 2} = x$ egyenlet valódi megoldása?',
        options: ['$x = 2$ és $x = -1$', 'Csak $x = 2$', 'Csak $x = -1$', 'Nincs megoldása'],
        correct: 1,
        feedback: 'Négyzetre emelve $x^2 - x - 2 = 0$, gyökök $2$ és $-1$. A $g(x) = x \\ge 0$ feltétel miatt (vagy visszahelyettesítéssel: $\\sqrt{1} = 1 \\ne -1$) csak az $x = 2$ valódi megoldás.',
      },
      {
        question: 'Hány valós megoldása van a $\\sqrt{3x + 1} = -4$ egyenletnek?',
        options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
        correct: 0,
        feedback: 'A négyzetgyök értéke nem lehet negatív ($-4 < 0$), ezért négyzetre emelés nélkül is azonnal látszik, hogy nincs valós megoldás.',
      },
      {
        question: 'Mi a $\\sqrt{2x - 6} = x - 5$ egyenlet mindkét nemnegativitási kikötése összevonva?',
        options: ['$x \\ge 3$', '$x \\ge 5$', '$3 \\le x \\le 5$', '$x \\ge 0$'],
        correct: 1,
        feedback: 'A gyökjel alatti feltétel $2x - 6 \\ge 0 \\iff x \\ge 3$, a jobb oldal nemnegativitása $x - 5 \\ge 0 \\iff x \\ge 5$. A kettő közös része $x \\ge 5$.',
      },
    ],
  },

  // ── 4. Gyökös egyenletek másodfokúra visszavezetése ──
  { type: 'section', title: 'Gyökös egyenletek másodfokúra visszavezetése' },
  {
    type: 'text',
    body: `Az érettségin a leggyakoribb gyökös egyenlet-típus a $\\sqrt{ax + b} = cx + d$ alak, ahol az izolált négyzetgyök másik oldalán is szerepel $x$. Négyzetre emelés után másodfokú egyenlethez jutunk, amelynek legfeljebb két valós gyöke van: előfordulhat, hogy **mindkettő** valódi gyök, hogy **csak az egyik** az, vagy hogy **egyik sem** teljesíti az eredeti egyenletet.`,
  },
  {
    type: 'rule',
    title: 'Tökéletes négyzet a jobb oldalon!',
    body: `Amikor egy kéttagú kifejezést (például $x - 3$ vagy $2x + 1$) emelsz négyzetre, **mindig alkalmazd a nevezetes azonosságot**:
$$
(a \\pm b)^2 = a^2 \\pm 2ab + b^2.
$$
A kétszeres szorzat ($\\pm 2ab$) kifelejtése az egyik leggyakoribb pontvesztési ok!`,
  },
  {
    type: 'tip',
    title: 'Ha két gyököt kapsz a másodfokúból, mindkettőt ellenőrizd!',
    body: `Ne feltételezd automatikusan, hogy az egyik gyök mindig hamis! Például a $\\sqrt{2x + 3} = x$ egyenletből $x^2 - 2x - 3 = 0 \\implies x_1 = 3, x_2 = -1$ adódik (itt csak a $3$ jó), míg a $\\sqrt{5x - 6} = x$ egyenletből $x^2 - 5x + 6 = 0 \\implies x_1 = 2, x_2 = 3$ adódik, és **mindkettő** kielégíti az eredeti egyenletet ($\\sqrt{4} = 2$ és $\\sqrt{9} = 3$)!`,
  },

  // ── 5. Az abszolútérték mint távolság: a |x − a| = b típus ──
  { type: 'section', title: 'Az abszolútérték mint távolság: a |x − a| = b típus' },
  {
    type: 'definition',
    term: 'Valós szám abszolútértéke',
    body: `Egy $x \\in \\mathbb{R}$ szám **abszolútértéke** ($|x|$) az $x$ szám **$0$-tól való távolsága** a számegyenesen:
$$
|x| = \\begin{cases} x, & \\text{ha } x \\ge 0, \\\\ -x, & \\text{ha } x < 0. \\end{cases}
$$
Általánosabban: az $|x - a|$ kifejezés az **$x$ és az $a$ számok távolsága** a számegyenesen.`,
  },
  {
    type: 'text',
    body: `A távolság-értelmezés pillanatok alatt megoldja a középszinten elvárt $|x - a| = b$ egyenleteket: azt keressük, hogy a számegyenesen mely $x$ pontok vannak pontosan $b$ egység távolságra az $a$ ponttól.`,
  },
  {
    type: 'figure',
    figure: <AbsDistanceNumberLine />,
    caption: 'Az $|x - a| = b$ egyenlet három esete a $b$ szám előjele szerint: két gyök ($b > 0$), egyetlen gyök ($b = 0$) vagy üres megoldáshalmaz ($b < 0$).',
  },
  {
    type: 'rule',
    title: 'Az |x − a| = b egyenlet megoldása',
    body: `- Ha **$b > 0$**: két megoldás van, $x_1 = a - b$ és $x_2 = a + b$ (azaz $x - a = b$ vagy $x - a = -b$).
- Ha **$b = 0$**: egyetlen megoldás van, $x = a$.
- Ha **$b < 0$**: **nincs valós megoldás** ($M = \\emptyset$), mert a távolság nem lehet negatív.`,
  },
  {
    type: 'tip',
    title: 'Figyelj a pluszjelre: |x + 4| = |x − (−4)|!',
    body: `Ha $|x + 4| = 6$ szerepel a feladatban, írd át fejben $|x - (-4)| = 6$ alakra! A középpont tehát **$-4$** (nem $+4$!), innen lépünk $6$-ot jobbra és balra: $x_1 = -4 + 6 = 2$, $x_2 = -4 - 6 = -10$. Ellenőrzés: $|2 + 4| = 6$ és $|-10 + 4| = |-6| = 6$.`,
  },

  // ── 6. Lineáris abszolútértékes egyenletek: |ax + b| = c ──
  { type: 'section', title: 'Lineáris abszolútértékes egyenletek: |ax + b| = c' },
  {
    type: 'text',
    body: `Ha az abszolútértékjel belsejében egy $ax + b$ lineáris kifejezés áll ($a \\ne 0$), vagy az abszolútérték körül még szorzószám és összeadandó is szerepel (pl. $3|2x - 1| - 5 = 10$), pontosan ugyanúgy járunk el, mint a négyzetgyöknél: **először izoláljuk az abszolútértéket**!`,
  },
  {
    type: 'rule',
    title: 'Az |ax + b| = c egyenlet megoldása',
    body: `1. **Izolálás:** rendezd az egyenletet $|ax + b| = c$ alakra!
2. **Előjel-ellenőrzés:**
   - Ha $c < 0$: nincs megoldás ($M = \\emptyset$).
   - Ha $c = 0$: $ax + b = 0 \\implies x = -\\dfrac{b}{a}$.
   - Ha $c > 0$: bontsd két lineáris egyenletre:
$$
ax + b = c \\quad \\text{vagy} \\quad ax + b = -c.
$$
3. **Ellenőrzés:** helyettesítsd vissza mindkét kapott értéket az eredeti egyenletbe!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi az $|x + 5| = 3$ egyenlet megoldáshalmaza?',
        options: ['$\\{2;\\ 8\\}$', '$\\{-8;\\ -2\\}$', '$\\{-2;\\ 8\\}$', '$\\{-8;\\ 2\\}$'],
        correct: 1,
        feedback: 'A $-5$-től $3$ távolságra lévő számok: $-5 - 3 = -8$ és $-5 + 3 = -2$. Ellenőrzés: $|-8 + 5| = |-3| = 3$, $|-2 + 5| = |3| = 3$.',
      },
      {
        question: 'Hány valós megoldása van a $2|x - 4| + 6 = 2$ egyenletnek?',
        options: ['$0$', '$1$', '$2$', '$4$'],
        correct: 0,
        feedback: 'Izolálva: $2|x - 4| = -4 \\implies |x - 4| = -2$. Mivel az abszolútérték nem lehet negatív, nincs megoldás.',
      },
      {
        question: 'Mely számok megoldásai a $|2x - 3| = 5$ egyenletnek?',
        options: ['$x = 4$ és $x = 1$', '$x = 4$ és $x = -1$', '$x = -4$ és $x = 1$', 'Csak $x = 4$'],
        correct: 1,
        feedback: 'Két eset: $2x - 3 = 5 \\implies x = 4$, illetve $2x - 3 = -5 \\implies 2x = -2 \\implies x = -1$. Mindkettő teljesíti az egyenletet.',
      },
    ],
  },

  // ── 7. Összekötő híd: a √(x²) = |x| azonosság ──
  { type: 'section', title: 'Összekötő híd: a √(x²) = |x| azonosság' },
  {
    type: 'text',
    body: `Miért tárgyaljuk egy altémában a négyzetgyökös és az abszolútértékes egyenleteket? Mert a két fogalmat a matematika egyik legfontosabb — és az érettségin leggyakrabban tesztelt — azonossága köti össze: **minden valós $x$-re $\\sqrt{x^2} = |x|$** (és nem egyszerűen $x$!).`,
  },
  {
    type: 'figure',
    figure: <SqrtSquareAbsBridge />,
    caption: 'A $\\sqrt{x^2} = |x|$ azonosság: teljes négyzet gyöke mindig abszolútértéket ad, ami közvetlenül abszolútértékes egyenletre vezet.',
  },
  {
    type: 'rule',
    title: 'Két könnyen összekeverhető azonosság',
    body: `- **Előbb gyök, aztán négyzet:** $\\left(\\sqrt{A}\\right)^2 = A$, **feltéve, hogy $A \\ge 0$**.
- **Előbb négyzet, aztán gyök:** $\\sqrt{A^2} = |A|$, **minden valós $A$ esetén**.

Ha tehát egy gyökjel alatt teljes négyzetet veszel észre (pl. $\\sqrt{x^2 - 6x + 9} = 5$), az azonnal $\\sqrt{(x - 3)^2} = |x - 3| = 5$ alakú abszolútértékes egyenletre vezet!`,
  },
  {
    type: 'tip',
    title: 'Vigyázz a „gyök és négyzet kiüti egymást” reflexszel!',
    body: `Ha a $\\sqrt{(x - 3)^2} = 5$ egyenletből csak $x - 3 = 5 \\implies x = 8$-at írsz, **elveszíted az $x = -2$ megoldást**! Mindig írd ki az abszolútértékjelet: $|x - 3| = 5 \\implies x_1 = 8,\\ x_2 = -2$.`,
  },

  // ── 8. Két négyzetgyököt tartalmazó egyenletek (kétszeri négyzetre emelés) [EMELT] ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Két négyzetgyököt tartalmazó egyenletek (kétszeri négyzetre emelés)',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten gyakori a két különböző négyzetgyököt tartalmazó egyenlet, például $\\sqrt{x + 7} - \\sqrt{x - 1} = 2$ vagy $\\sqrt{2x + 3} + \\sqrt{x + 1} = 5$. Ha mindkét gyök ugyanazon az oldalon marad, négyzetre emeléskor a kétszeres szorzatban a két gyök **szorzata** jelenik meg, ami gyakran bonyolultabb. Sokkal tisztább, ha **szétválasztjuk** a két gyököt a két oldalra!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DoubleSquaringSchema />,
    caption: 'Két négyzetgyök esetén előbb válaszd szét őket a két oldalra, emelj négyzetre, izoláld a megmaradó egyetlen gyököt, majd emelj négyzetre még egyszer!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kétszeri négyzetre emelés lépésről lépésre',
    body: `1. **Értelmezési tartomány:** minden gyökjel alatti kifejezésre írd fel, hogy $\\ge 0$, és vedd a közös részüket.
2. **Szétválasztás:** rendezd úgy az egyenletet, hogy az egyik gyök (lehetőleg a bonyolultabb) egyedül maradjon az egyik oldalon, a másik gyök pedig a konstanssal a másik oldalon (pl. $\\sqrt{A} = c + \\sqrt{B}$, ahol ha lehet, mindkét oldal pozitív legyen).
3. **Első négyzetre emelés:** eltűnik az egyik gyök, a másik a kétszeres szorzatban marad meg: $A = c^2 + 2c\\sqrt{B} + B$.
4. **Maradék gyök izolálása és második négyzetre emelés:** rendezd $\\sqrt{B}$-t egyedül az egyik oldalra, ellenőrizd a másik oldal előjelét, majd emelj négyzetre újra.
5. **Kötelező ellenőrzés:** minden kapott jelöltet helyettesíts vissza az **eredeti** egyenletbe!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kivonásnál mindig vigyél át egy gyököt!',
    body: `A $\\sqrt{x + 7} - \\sqrt{x - 1} = 2$ egyenletet rendezd $\\sqrt{x + 7} = 2 + \\sqrt{x - 1}$ alakra! Így **mindkét oldal biztosan pozitív** az értelmezési tartományon ($x \\ge 1$), ezért az első négyzetre emelés még ekvivalens is! (A második négyzetre emelés után viszont akkor is kötelező az ellenőrzés!)`,
  },

  // ── 9. Új ismeretlen bevezetése gyökös egyenletekben [EMELT] ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Új ismeretlen bevezetése gyökös egyenletekben',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Néhány emelt szintű gyökös egyenletnél a közvetlen négyzetre emelés negyedfokú egyenlethez vezetne, viszont egy okos **új ismeretlen (helyettesítés)** bevezetésével azonnal másodfokú egyenletet kapunk. A két leggyakoribb felismerhető minta:
- $x$ és $\\sqrt{x}$ egyszerre szerepel ($a\\cdot x + b\\sqrt{x} + c = 0$, ekkor $t = \\sqrt{x} \\ge 0$ és $x = t^2$);
- egy $f(x)$ kifejezés és $\\sqrt{f(x)}$ szerepel (pl. $x^2 + 3x + \\sqrt{x^2 + 3x + 4} = 8$, ekkor $t = \\sqrt{x^2 + 3x + 4} \\ge 0$, amiből $x^2 + 3x = t^2 - 4$).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az új ismeretlen alapfeltétele: t ≥ 0!',
    body: `Amikor $t = \\sqrt{f(x)}$ új ismeretlent vezetsz be:
1. Mindig írd fel azonnal, hogy **$t \\ge 0$**!
2. Oldd meg a $t$-re kapott másodfokú egyenletet, és a **negatív $t$ gyököket rögtön vesd el**!
3. Csak a nemnegatív $t$ értékekre oldd meg vissza a $\\sqrt{f(x)} = t \\iff f(x) = t^2$ egyenletet, végül ellenőrizz az eredetiben!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Az $x - 5\\sqrt{x} + 6 = 0$ egyenletben a $t = \\sqrt{x} \\ge 0$ helyettesítéssel $t_1 = 2$ és $t_2 = 3$ adódik. Mik az eredeti egyenlet megoldásai?',
        options: ['$x = 2$ és $x = 3$', '$x = 4$ és $x = 9$', '$x = \\sqrt{2}$ és $x = \\sqrt{3}$', 'Csak $x = 9$'],
        correct: 1,
        feedback: 'Mivel $t = \\sqrt{x}$, visszahelyettesítve $\\sqrt{x} = 2 \\implies x = 4$ és $\\sqrt{x} = 3 \\implies x = 9$. Ellenőrzés: $4 - 10 + 6 = 0$ és $9 - 15 + 6 = 0$.',
      },
      {
        question: 'Az $x + 2\\sqrt{x} - 8 = 0$ egyenletnek hány valós megoldása van?',
        options: ['$0$', '$1$', '$2$', '$4$'],
        correct: 1,
        feedback: '$t = \\sqrt{x} \\ge 0$: $t^2 + 2t - 8 = 0 \\implies (t + 4)(t - 2) = 0 \\implies t_1 = -4$ (nem jó, mert $t \\ge 0$), $t_2 = 2 \\implies x = 4$. Tehát **1** megoldás van.',
      },
      {
        question: 'A $\\sqrt{x + 5} - \\sqrt{x} = 1$ egyenletben mi az értelmezési tartomány?',
        options: ['$x \\ge -5$', '$x \\ge 0$', '$-5 \\le x \\le 0$', '$x \\ge 1$'],
        correct: 1,
        feedback: 'Mindkét gyökjel alatti kifejezésnek nemnegatívnak kell lennie: $x + 5 \\ge 0$ ($x \\ge -5$) és $x \\ge 0$. A kettő metszete $x \\ge 0$.',
      },
    ],
  },

  // ── 10. Egyszerű abszolútértékes egyenletek esetszétválasztással [EMELT] ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Egyszerű abszolútértékes egyenletek esetszétválasztással',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `A 2024-től érvényes vizsgaleírás szerint **csak emelt szinten** szerepelnek azok az egyszerű abszolútértékes egyenletek, ahol az abszolútértékjelen **kívül is** megjelenik az $x$ ismeretlen — például $|x - 2| = 2x - 7$ vagy $|x - 1| = \\dfrac{1}{2}x + 1$. Itt a jobb oldal előjele nem ismert előre, ezért az abszolútérték definíciója alapján **esetszétválasztással** bontjuk fel az egyenletet.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AbsGraphicalSolution />,
    caption: 'Grafikus értelmezés: az $|x - 1| = 0{,}5x + 1$ egyenlet megoldásai a V-alakú $y = |x - 1|$ grafikon és az $y = 0{,}5x + 1$ egyenes metszéspontjainak $x$-koordinátái ($x_1 = 0$, $x_2 = 4$).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Esetszétválasztás az |ax + b| = cx + d egyenletnél',
    body: `1. **Keresd meg a töréspontot (zérushelyet):** ahol az abszolútérték belseje $0$, azaz $ax + b = 0 \\implies x_0 = -\\dfrac{b}{a}$.
2. **I. eset ($ax + b \\ge 0$):** az abszolútértékjel egyszerűen elhagyható: $ax + b = cx + d$. A kapott $x$-et **csak akkor fogadd el**, ha benne van az I. eset tartományában!
3. **II. eset ($ax + b < 0$):** az abszolútértékjel helyett $-1$-gyel szorzunk: $-(ax + b) = cx + d$. A kapott $x$-et **csak akkor fogadd el**, ha benne van a II. eset tartományában!
4. **Összegzés:** a végső megoldáshalmaz a két eset érvényes megoldásainak **uniója** (és minden gyököt érdemes az eredetiben is leellenőrizni).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Gyorsabb alternatíva: a jobb oldal ≥ 0 feltétele!',
    body: `Az $|ax + b| = cx + d$ egyenletnél egyetlen kikötéssel is célba érhetsz: mivel a bal oldal $\\ge 0$, szükségképpen **$cx + d \\ge 0$**. Ezzel a feltétellel az egyenlet egyszerűen $ax + b = cx + d$ vagy $ax + b = -(cx + d)$, és a végén csak azt kell ellenőrizned, hogy a kapott gyökökre valóban teljesül-e $cx + d \\ge 0$!`,
  },

  // ── 11. Két abszolútérték összege vagy egyenlősége [EMELT] ──
  {
    type: 'section',
    levels: EMELT,
    title: 'Két abszolútérték összege vagy egyenlősége',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha egy egyenletben **két abszolútérték** szerepel, két jól elkülönülő alaptípussal találkozhatsz emelt szinten:
1. **Két abszolútérték egyenlősége:** $|A| = |B|$ — ez különösen könnyű, nem is kell hozzá 3 tartomány!
2. **Két abszolútérték összege vagy különbsége:** például $|x - 1| + |x + 2| = 5$ — itt a két zérushely **három tartományra** osztja a számegyenest.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két abszolútérték egyenlősége: |A| = |B|',
    body: `Két valós szám abszolútértéke pontosan akkor egyenlő, ha a két szám **egyenlő vagy egymás ellentettje**:
$$
|A| = |B| \\iff A = B \\quad \\text{vagy} \\quad A = -B.
$$
Itt nincs szükség semmilyen kiegészítő kikötésre (mindkét oldal $\\ge 0$), tehát ez **ekvivalens átalakítás**!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CaseSplitNumberLine />,
    caption: 'A két zérushely ($-2$ és $1$) három tartományra osztja a számegyenest; mindegyikben egyértelmű mindkét kifejezés előjele, és a kapott gyököt mindig össze kell vetni a tartomány feltételével.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két abszolútérték összege (3 tartomány)',
    body: `1. Határozd meg mindkét abszolútérték belsejének zérushelyét ($z_1 < z_2$).
2. Oszd fel a számegyenest **3 diszjunkt tartományra**: $x < z_1$, $z_1 \\le x < z_2$, illetve $x \\ge z_2$.
3. Mindhárom tartományban állapítsd meg mindkét belső kifejezés előjelét, bontsd fel az abszolútértékeket, és oldd meg a lineáris egyenletet!
4. **Tartomány-ellenőrzés:** egy tartományból kapott gyök (vagy azonosság, ha az egész intervallum megoldás!) csak a saját tartományán belül érvényes.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Azonosság a középső tartományban = teljes intervallum!',
    body: `Az $|x - 1| + |x + 2| = 3$ egyenletnél a középső tartományban ($-2 \\le x < 1$) azt kapod, hogy $-(x - 1) + (x + 2) = 3 \\implies 3 = 3$ (azonosság!). Ez azt jelenti, hogy a **teljes $[-2;\\ 1]$ zárt intervallum** minden pontja megoldás! (Geometriailag: az $x$ pont távolságainak összege a $-2$-től és az $1$-től pontosan a két pont közti $3$ távolság, ha $x$ közöttük van.)`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Melyik az $|x - 3| = 2x - 9$ egyenlet megoldáshalmaza?',
        options: ['$\\{4;\\ 6\\}$', '$\\{6\\}$', '$\\{4\\}$', '$\\emptyset$'],
        correct: 1,
        feedback: 'Feltétel: $2x - 9 \\ge 0 \\iff x \\ge 4{,}5$. Két eset: $x - 3 = 2x - 9 \\implies x = 6$ (jó, mert $6 \\ge 4{,}5$), ill. $-(x - 3) = 2x - 9 \\implies 3x = 12 \\implies x = 4$ (hamis, mert $2\\cdot 4 - 9 = -1 < 0$).',
      },
      {
        question: 'Mi a $|2x - 1| = |x + 5|$ egyenlet megoldáshalmaza?',
        options: ['$\\{6\\}$', '$\\left\\{-\\dfrac{4}{3};\\ 6\\right\\}$', '$\\left\\{-6;\\ \\dfrac{4}{3}\\right\\}$', '$\\{4;\\ 6\\}$'],
        correct: 1,
        feedback: '$|A| = |B| \\iff A = B$ vagy $A = -B$: $2x - 1 = x + 5 \\implies x = 6$, illetve $2x - 1 = -x - 5 \\implies 3x = -4 \\implies x = -\\dfrac{4}{3}$.',
      },
      {
        question: 'Hány tartományra osztják a számegyenest az $|x + 3| + |x - 4| = 9$ egyenlet zérushelyei?',
        options: ['$2$', '$3$', '$4$', '$5$'],
        correct: 1,
        feedback: 'A két zérushely $x = -3$ és $x = 4$, amelyek 3 tartományt jelölnek ki: $x < -3$, $-3 \\le x < 4$ és $x \\ge 4$.',
      },
      {
        question: 'Mi az $|x - 2| + |x + 1| = 3$ egyenlet megoldáshalmaza?',
        options: ['$\\{-1;\\ 2\\}$', '$[-1;\\ 2]$', '$\\emptyset$', '$\\{-2;\\ 1\\}$'],
        correct: 1,
        feedback: 'A $-1$ és a $2$ távolsága pontosan $3$, ezért minden olyan $x$, amely a $[-1;\\ 2]$ szakaszon fekszik, kielégíti, hogy a két végponttól mért távolságának összege $3$.',
      },
    ],
  },

  // ── Összefoglalók ──────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Négyzetgyökös egyenlet 4 lépése:** (1) kikötés ($f(x) \\ge 0$, $g(x) \\ge 0$), (2) gyök izolálása, (3) négyzetre emelés, (4) **kötelező visszahelyettesítés az eredeti egyenletbe**!',
      '**Hamis gyök:** a négyzetre emelés nem ekvivalens átalakítás ($A = B \\Rightarrow A^2 = B^2$, de visszafelé nem); a hamis gyököt mindig az ellenőrzés szűri ki.',
      '**$\\sqrt{f(x)} = c$ konstans jobb oldallal:** ha $c < 0$, azonnal $M = \\emptyset$ (tilos négyzetre emelni!).',
      '**$|x - a| = b$ távolságként:** $b > 0 \\implies x = a \\pm b$; $b = 0 \\implies x = a$; $b < 0 \\implies M = \\emptyset$.',
      '**$|ax + b| = c$:** előbb izoláld az abszolútértéket, majd $c > 0$ esetén oldd meg az $ax + b = c$ és $ax + b = -c$ egyenleteket!',
      '**Kapcsoló azonosság:** minden valós $x$-re $\\sqrt{x^2} = |x|$ (pl. $\\sqrt{(x - 3)^2} = |x - 3|$).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszintű alapok:** 4 lépéses négyzetgyökös egyenlet + kötelező ellenőrzés; $|x - a| = b$ és $|ax + b| = c$; $\\sqrt{A^2} = |A|$.',
      '**Két négyzetgyök esetén:** válaszd szét a két gyököt a két oldalra ($\\sqrt{A} = c + \\sqrt{B}$), emelj négyzetre, izoláld a maradék gyököt, emelj négyzetre újra, majd **ellenőrizz az eredetiben**!',
      '**Új ismeretlen ($t = \\sqrt{f(x)}$):** mindig írd fel, hogy $t \\ge 0$, és a negatív $t$ gyököket azonnal vesd el!',
      '**$|ax + b| = cx + d$ (esetszétválasztás):** bontsd a zérushely szerint két tartományra (vagy írd fel a $cx + d \\ge 0$ feltételt), és csak a tartományba eső gyököket fogadd el!',
      '**Két abszolútérték:** $|A| = |B| \\iff A = B$ vagy $A = -B$; $|x - a| + |x - b| = c$ esetén a két zérushely **3 tartományra** osztja a számegyenest.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott mintapéldát, az 5 leggyakoribb vizsgahibát és a 4 pontozott érettségi feladatot!',
  },
];
