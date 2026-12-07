import type { GradLessonBlock, GradLevel } from '../../../types';
import { BijectionDiagram, CantorDiagonalGrid, NumberLineIntervals, SubsetDecisionTree } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.2 Számhalmazok, intervallumok, számosság – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const szamhalmazokExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Számok besorolása számhalmazokba',
    difficulty: 1,
    basedOn: 'Racionális és irracionális számok',
    levels: KOZEP,
    problem: `Add meg az alábbi számok mindegyikéről, hogy az $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, $\\mathbb{Q}^*$, $\\mathbb{R}$ halmazok közül melyeknek eleme:
$$
0;\\quad -7;\\quad \\sqrt{16};\\quad 0{,}\\overline{6};\\quad \\sqrt{10};\\quad -\\frac{15}{3}.
$$`,
    steps: [
      { text: `**Egyszerűsítsünk először**, ahol lehet: $\\sqrt{16} = 4$ és $-\\frac{15}{3} = -5$.` },
      {
        text: `Most soroljuk be őket a $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$ lánc alapján:
- $0$: a magyar konvenció szerint $0 \\in \\mathbb{N}$, így $0 \\in \\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$.
- $-7$: negatív egész, ezért $-7 \\in \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ (de $-7 \\notin \\mathbb{N}$).
- $\\sqrt{16} = 4$: pozitív egész, ezért $\\sqrt{16} \\in \\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$.`,
      },
      {
        text: `- $0{,}\\overline{6} = \\frac{2}{3}$: végtelen szakaszos tizedestört, nem egész, ezért $0{,}\\overline{6} \\in \\mathbb{Q}, \\mathbb{R}$.
- $\\sqrt{10}$: a $10$ nem négyzetszám, tehát irracionális: $\\sqrt{10} \\in \\mathbb{Q}^*, \\mathbb{R}$.
- $-\\frac{15}{3} = -5$: negatív egész, ezért $-\\frac{15}{3} \\in \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$.`,
      },
    ],
    answer: `$0$ és $\\sqrt{16}$: $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$; $-7$ és $-\\frac{15}{3}$: $\\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$; $0{,}\\overline{6}$: $\\mathbb{Q}, \\mathbb{R}$; $\\sqrt{10}$: $\\mathbb{Q}^*, \\mathbb{R}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlőtlenségből intervallum és egész elemek',
    difficulty: 1,
    basedOn: 'Intervallumok jelölése és ábrázolása',
    levels: KOZEP,
    problem: `Írd fel intervallumjelöléssel a következő halmazokat, majd sorold fel a beléjük tartozó **egész** számokat!
a) $A = \\{x \\in \\mathbb{R} \\mid -2 \\le x < 3\\}$
b) $B = \\{x \\in \\mathbb{R} \\mid x > -1\\} \\cap \\{x \\in \\mathbb{R} \\mid x \\le 4\\}$`,
    steps: [
      { text: `**a)** A $-2$-nél „$\\le$” áll (zárt végpont, $[$), a $3$-nál „$<$” (nyílt végpont, $[$): tehát $A = [-2; 3[$.` },
      { text: `Az $A$-ba eső egész számok: a $-2$ benne van, a $3$ nincs benne, így $A \\cap \\mathbb{Z} = \\{-2; -1; 0; 1; 2\\}$.` },
      { text: `**b)** A két feltétel egyszerre azt jelenti, hogy $-1 < x \\le 4$, tehát $B = ]-1; 4]$.` },
      { text: `A $-1$ nincs benne, a $4$ benne van, így $B \\cap \\mathbb{Z} = \\{0; 1; 2; 3; 4\\}$.` },
    ],
    answer: `a) $A = [-2; 3[$, egészek: $\\{-2; -1; 0; 1; 2\\}$; b) $B = ]-1; 4]$, egészek: $\\{0; 1; 2; 3; 4\\}$.`,
  },
  {
    type: 'example',
    title: 'Részhalmazok száma',
    difficulty: 1,
    basedOn: 'Véges halmaz elemszáma és a részhalmazok száma',
    problem: `Legyen $H = \\{x \\in \\mathbb{N} \\mid x < 5\\}$.
a) Hány elemű a $H$ halmaz?
b) Hány részhalmaza, és hány nemüres valódi részhalmaza van $H$-nak?`,
    steps: [
      { text: `**a)** Mivel $0 \\in \\mathbb{N}$, a $5$-nél kisebb természetes számok: $H = \\{0; 1; 2; 3; 4\\}$, tehát $|H| = 5$.` },
      { text: `**b)** Egy $5$ elemű halmaz összes részhalmazának száma $2^5 = 32$.` },
      { text: `A nemüres valódi részhalmazoknál az üres halmazt ($\\emptyset$) és magát a $H$ halmazt is elhagyjuk: $32 - 2 = 30$.` },
    ],
    answer: `a) $|H| = 5$; b) összesen $32$ részhalmaza, és $30$ nemüres valódi részhalmaza van.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Két intervallum metszete, uniója és különbségei',
    difficulty: 2,
    basedOn: 'Intervallumok metszete és uniója',
    problem: `Adott az $A = ]-3; 2]$ és a $B = [-1; 5[$ intervallum. Határozd meg az $A \\cap B$, $A \\cup B$, $A \\setminus B$ és $B \\setminus A$ halmazokat!`,
    figure: (
      <NumberLineIntervals
        min={-4}
        max={6}
        tracks={[
          { label: 'A = ]−3; 2]', tone: 'purple', segments: [{ from: -3, to: 2, leftClosed: false, rightClosed: true }] },
          { label: 'B = [−1; 5[', tone: 'indigo', segments: [{ from: -1, to: 5, leftClosed: true, rightClosed: false }] },
          { label: 'A ∩ B', tone: 'rose', segments: [{ from: -1, to: 2, leftClosed: true, rightClosed: true }] },
          { label: 'A \\ B', tone: 'purple', segments: [{ from: -3, to: -1, leftClosed: false, rightClosed: false }] },
        ]}
        ariaLabel="Az A = ]−3; 2] és B = [−1; 5[ intervallumok, metszetük és A mínusz B különbségük számegyenesen"
      />
    ),
    steps: [
      { text: `**$A \\cap B$ (közös rész):** $-1$-től $2$-ig tart. Mivel $-1 \\in A$ és $-1 \\in B$ is igaz, továbbá $2 \\in A$ és $2 \\in B$ is igaz, mindkét végpont zárt: $A \\cap B = [-1; 2]$.` },
      { text: `**$A \\cup B$ (egyesítés):** $-3$-tól $5$-ig tart; $-3$ egyikben sincs benne, $5$ egyikben sincs benne: $A \\cup B = ]-3; 5[$.` },
      { text: `**$A \\setminus B$:** az $A$-ból kivonjuk $B$-t. A $-1$ benne van $B$-ben, ezért kivonáskor **kiesik**, így a jobb végpont nyílt lesz: $A \\setminus B = ]-3; -1[$.` },
      { text: `**$B \\setminus A$:** a $B$-ből kivonjuk $A$-t. A $2$ benne van $A$-ban, ezért kiesik, tehát $B \\setminus A = ]2; 5[$.` },
    ],
    answer: `$A \\cap B = [-1; 2]$, $A \\cup B = ]-3; 5[$, $A \\setminus B = ]-3; -1[$, $B \\setminus A = ]2; 5[$.`,
  },
  {
    type: 'example',
    title: 'Komplementer és metszet együtt',
    difficulty: 2,
    basedOn: 'Intervallumok különbsége és komplementere',
    problem: `Az alaphalmaz $\\mathbb{R}$. Legyen $A = ]-2; 4]$ és $B = [1; \\infty[$. Határozd meg a $\\overline{A}$, a $\\overline{B}$ és a $\\overline{A} \\cap B$ halmazokat!`,
    steps: [
      {
        text: `**Komplementerek** (minden végpont átfordul!):
- $\\overline{A} = \\mathbb{R} \\setminus ]-2; 4] = ]-\\infty; -2] \\cup ]4; \\infty[$;
- $\\overline{B} = \\mathbb{R} \\setminus [1; \\infty[ = ]-\\infty; 1[$.`,
        figure: (
          <NumberLineIntervals
            min={-4}
            max={7}
            tracks={[
              {
                label: 'Ā',
                tone: 'purple',
                segments: [
                  { from: '-inf', to: -2, rightClosed: true },
                  { from: 4, to: '+inf', leftClosed: false },
                ],
              },
              { label: 'B = [1; ∞[', tone: 'indigo', segments: [{ from: 1, to: '+inf', leftClosed: true }] },
              { label: 'Ā ∩ B', tone: 'rose', segments: [{ from: 4, to: '+inf', leftClosed: false }] },
            ]}
            ariaLabel="Az Ā és B intervallumok és metszetük, ]4; ∞[ számegyenesen"
          />
        ),
      },
      { text: `**$\\overline{A} \\cap B$:** a $]-\\infty; -2]$ ág nem metszi a $[1; \\infty[$ halmazt, a $]4; \\infty[$ ág pedig teljes egészében benne van $B$-ben. Tehát $\\overline{A} \\cap B = ]4; \\infty[$. (Megjegyzés: ez pontosan $B \\setminus A$!)` },
    ],
    answer: `$\\overline{A} = ]-\\infty; -2] \\cup ]4; \\infty[$, $\\overline{B} = ]-\\infty; 1[$, $\\overline{A} \\cap B = ]4; \\infty[$.`,
  },
  {
    type: 'example',
    title: 'Feltételes részhalmazok száma',
    difficulty: 2,
    basedOn: 'Véges halmaz elemszáma és a részhalmazok száma',
    problem: `Legyen $A = \\{1; 2; 3; 4; 5; 6; 7\\}$. Hány olyan részhalmaza van $A$-nak, amely:
a) tartalmazza az $1$-et és a $2$-t is;
b) tartalmazza az $1$-et, de **nem** tartalmazza a $7$-et;
c) legalább egy páros számot tartalmaz?`,
    steps: [
      { text: `**a)** Az $1$ és a $2$ sorsa eldőlt (mindkettő kötelezően benne van). A maradék $7 - 2 = 5$ elemről ($3, 4, 5, 6, 7$) szabadon dönthetünk: $2^5 = 32$ részhalmaz.` },
      { text: `**b)** Az $1$ kötelezően benne van, a $7$ kötelezően kimarad — ismét $2$ elem sorsa rögzített, a maradék $5$ elemről szabadon döntünk: $2^5 = 32$ részhalmaz.` },
      {
        text: `**c)** Számoljunk **komplementerrel**! Az összes részhalmaz száma $2^7 = 128$. Azok a részhalmazok, amelyekben **egyáltalán nincs** páros szám, pontosan a páratlan számok $\\{1; 3; 5; 7\\}$ halmazának részhalmazai: $2^4 = 16$ db.
Így a legalább egy páros számot tartalmazó részhalmazok száma: $128 - 16 = 112$.`,
      },
    ],
    answer: `a) $32$; b) $32$; c) $112$.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Három intervallum és két lépéses művelet',
    difficulty: 3,
    basedOn: 'Intervallumok különbsége és komplementere',
    problem: `Legyen $A = [-4; 3[$, $B = ]-1; 5]$ és $C = [2; 6]$. Határozd meg az $(A \\cup C) \\setminus B$ halmazt, és add meg a beleeső természetes számokat!`,
    steps: [
      {
        text: `Először határozzuk meg $A \\cup C$-t: mivel $A = [-4; 3[$ és $C = [2; 6]$ átfedi egymást ($2 < 3$), az uniójuk egyetlen intervallum:
$$
A \\cup C = [-4; 6].
$$`,
      },
      {
        text: `Most vonjuk ki ebből a $B = ]-1; 5]$ intervallumot! A $B$ „kiharap” egy középső részt a $[-4; 6]$-ból, így két darab marad:
- bal oldalon: $-4$-től $-1$-ig. Mivel $-1 \\notin B$, a $-1$ **benne marad**! Ez $[-4; -1]$.
- jobb oldalon: $5$-től $6$-ig. Mivel $5 \\in B$, az $5$ **kiesik**! Ez $]5; 6]$.`,
        figure: (
          <NumberLineIntervals
            min={-5}
            max={7}
            tracks={[
              { label: 'A ∪ C', tone: 'purple', segments: [{ from: -4, to: 6, leftClosed: true, rightClosed: true }] },
              { label: 'B = ]−1; 5]', tone: 'indigo', segments: [{ from: -1, to: 5, leftClosed: false, rightClosed: true }] },
              {
                label: '(A∪C) \\ B',
                tone: 'rose',
                segments: [
                  { from: -4, to: -1, leftClosed: true, rightClosed: true },
                  { from: 5, to: 6, leftClosed: false, rightClosed: true },
                ],
              },
            ]}
            ariaLabel="Az A unió C mínusz B művelet eredménye két intervallum uniójaként számegyenesen"
          />
        ),
      },
      { text: `**Természetes számok ($\\mathbb{N} = \\{0; 1; 2; \\dots\\}$):** a $[-4; -1]$ részben csak negatív számok vannak, a $]5; 6]$ részben pedig az egyetlen természetes szám a $6$ ($5$ nyílt!).` },
    ],
    answer: `$(A \\cup C) \\setminus B = [-4; -1] \\cup ]5; 6]$; a beleeső egyetlen természetes szám a $6$.`,
  },
  {
    type: 'example',
    title: 'Köztes halmazok száma (A ⊆ X ⊆ B)',
    difficulty: 3,
    basedOn: 'Véges halmaz elemszáma és a részhalmazok száma',
    problem: `Legyen $A = \\{2; 5\\}$ és $B = \\{1; 2; 3; 4; 5; 6; 7; 8\\}$. Hány olyan $X$ halmaz létezik, amelyre $A \\subseteq X \\subset B$?`,
    steps: [
      { text: `Az $A \\subseteq X \\subseteq B$ feltétel azt jelenti, hogy $X$ a $B$ halmaz olyan részhalmaza, amely **kötelezően tartalmazza** a $2$-t és az $5$-öt.` },
      { text: `A $B \\setminus A = \\{1; 3; 4; 6; 7; 8\\}$ halmaz $6$ elemű. Ezen $6$ elem mindegyikéről szabadon dönthetünk (beletesszük $X$-be vagy sem), ami $2^6 = 64$ különböző $X$ halmazt ad.` },
      { text: `**Figyelem a szigorú részhalmaz jelre ($X \\subset B$)!** Az $X = B$ eset (amikor mind a $6$ elemet beletettük) nem megengedett, tehát $1$-et le kell vonni: $64 - 1 = 63$.` },
    ],
    answer: `Összesen $63$ ilyen $X$ halmaz létezik.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Paraméteres intervallumok metszete',
    difficulty: 3,
    basedOn: 'Intervallumok metszete és uniója',
    levels: EMELT,
    problem: `Adott az $A = [1; 5[$ és a $B_a = ]a; a + 3]$ intervallum ($a \\in \\mathbb{R}$). Mely valós $a$ értékek esetén tartalmaz az $A \\cap B_a$ metszet **pontosan két** egész számot?`,
    steps: [
      { text: `Először listázzuk $A$ egész elemeit: $A \\cap \\mathbb{Z} = \\{1; 2; 3; 4\\}$ ($5$ nincs benne!).` },
      { text: `A $B_a = ]a; a + 3]$ intervallum hossza $3$, balról nyílt, jobbról zárt — ezért **bármely** valós $a$-ra pontosan **3 egymást követő egész számot** tartalmaz! (Ha $a$ egész, akkor $a+1, a+2, a+3$; ha $a$ nem egész, akkor $\\lfloor a\\rfloor + 1, \\lfloor a\\rfloor + 2, \\lfloor a\\rfloor + 3$.)` },
      {
        text: `Ahhoz, hogy $B_a$ az $\\{1; 2; 3; 4\\}$ halmazból **pontosan kettőt** tartalmazzon, két eset lehetséges:
- **1. eset (balról metsz bele):** a közös egészek $\\{1; 2\\}$, vagyis $B_a$ egész elemei $\\{0; 1; 2\\}$. Ez pontosan akkor teljesül, ha $2 \\le a + 3 < 3 \\Leftrightarrow -1 \\le a < 0$. *(Ellenőrzés: $a = -1$-re $B_{-1} = ]-1; 2]$, egészei $\\{0; 1; 2\\}$, metszet egészei $\\{1; 2\\}$ ✓; $a = 0$-ra $B_0 = ]0; 3]$, metszet egészei $\\{1; 2; 3\\}$, az már 3 db ✗.)*
- **2. eset (jobbról metsz bele):** a közös egészek $\\{3; 4\\}$, vagyis $B_a$ egész elemei $\\{3; 4; 5\\}$. Ez pontosan akkor teljesül, ha $2 \\le a < 3$. *(Ellenőrzés: $a = 2$-re $B_2 = ]2; 5]$, metszet egészei $\\{3; 4\\}$ ✓; $a = 3$-ra $B_3 = ]3; 6]$, metszet egésze csak $\\{4\\}$ ✗.)*`,
      },
    ],
    answer: `$a \\in [-1; 0[ \\cup [2; 3[$.`,
  },
  {
    type: 'example',
    title: 'Bijekció konstruálása két intervallum között',
    difficulty: 2,
    basedOn: 'Véges és végtelen halmazok, bijekció',
    levels: EMELT,
    problem: `Bizonyítsd be, hogy az $A = ]-1; 3[$ és a $B = ]2; 10[$ nyílt intervallumok **egyenlő számosságúak**! Adj meg egy konkrét bijekciót, és igazold, hogy valóban kölcsönösen egyértelmű megfeleltetés!`,
    steps: [
      {
        text: `Keressünk $f(x) = mx + b$ lineáris függvényt, amely a bal végpontot a bal végpontba ($-1 \\mapsto 2$), a jobb végpontot a jobb végpontba ($3 \\mapsto 10$) viszi:
$$
m = \\frac{10 - 2}{3 - (-1)} = \\frac{8}{4} = 2, \\qquad f(x) = 2 + 2(x + 1) = 2x + 4.
$$`,
      },
      { text: `**Értékkészlet ellenőrzése:** ha $-1 < x < 3$, akkor $-2 < 2x < 6$, tehát $2 < 2x + 4 < 10$, vagyis $f(x) \\in ]2; 10[ = B$.` },
      { text: `**Injektivitás:** ha $f(x_1) = f(x_2)$, akkor $2x_1 + 4 = 2x_2 + 4 \\Rightarrow x_1 = x_2$ (a függvény szigorúan növő).` },
      { text: `**Szürjektivitás:** bármely $y \\in ]2; 10[$ esetén az $f(x) = y$ egyenlet megoldása $x = \\frac{y - 4}{2}$. Mivel $2 < y < 10$, ezért $-2 < y - 4 < 6$, azaz $-1 < x < 3$, tehát $x \\in A$ mindig létezik. Így $f$ bijekció, ezért $|A| = |B|$. $\\blacksquare$` },
    ],
    answer: `Az $f: ]-1; 3[ \\to ]2; 10[$, $f(x) = 2x + 4$ függvény bijekció, tehát a két intervallum egyenlő számosságú.`,
  },
  {
    type: 'example',
    title: 'A Cantor-féle felsorolás első elemei és egy konkrét tört helye',
    difficulty: 2,
    basedOn: 'Megszámlálhatóan végtelen halmazok és ℚ megszámlálhatósága',
    levels: EMELT,
    problem: `A $\\mathbb{Q}^+$ pozitív racionális számokat a Cantor-féle átlós bejárással soroljuk fel (a $p/q$ rácsban a $p + q$ összeg növekvő sorrendjében, az egyszerűsíthető törteket átugorva; páros $p + q$ átlón felfelé, páratlanon lefelé haladva).
a) Mi a lista első 8 eleme?
b) Miért nem okoz gondot, hogy $\\frac{2}{2}, \\frac{2}{4}$ stb. többször is megjelennek a táblázatban?`,
    figure: <CantorDiagonalGrid />,
    steps: [
      {
        text: `**a)** Haladjunk átlónként ($s = p + q$):
- $s = 2$: $\\frac{1}{1}$ (1.)
- $s = 3$ (lefelé): $\\frac{1}{2}$ (2.), $\\frac{2}{1}$ (3.)
- $s = 4$ (felfelé): $\\frac{3}{1}$ (4.), ~~$\\frac{2}{2}$~~ (már volt = $1$), $\\frac{1}{3}$ (5.)
- $s = 5$ (lefelé): $\\frac{1}{4}$ (6.), $\\frac{2}{3}$ (7.), $\\frac{3}{2}$ (8.), $\\frac{4}{1}$ (9.).`,
      },
      { text: `**b)** Minden pozitív racionális számnak van egyetlen egyszerűsíthetetlen ($\\text{lnko}(p, q) = 1$) alakja, amely véges lépésen belül (a $p + q$-adik átlón) megjelenik. Ha az egyszerűsíthető (már szerepelt) törteket átugorjuk, minden elem **pontosan egyszer** kap sorszámot, így bijekciót kapunk $\\mathbb{Z}^+$ és $\\mathbb{Q}^+$ között.` },
    ],
    answer: `a) $\\frac{1}{1}, \\frac{1}{2}, \\frac{2}{1}, \\frac{3}{1}, \\frac{1}{3}, \\frac{1}{4}, \\frac{2}{3}, \\frac{3}{2}$; b) az egyszerűsíthető törtek kihagyásával minden pozitív racionális szám pontosan egy sorszámot kap.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A 0 kihagyása a természetes számokból',
    wrong: `„A $H = \\{x \\in \\mathbb{N} \\mid x \\le 4\\}$ halmaz elemei: $1; 2; 3; 4$, tehát $|H| = 4$ és $2^4 = 16$ részhalmaza van.”`,
    why: `A magyar középiskolai érettségin a **0 természetes szám** ($0 \\in \\mathbb{N}$). A $0$ kihagyása eggyel kisebb elemszámot és feleannyi részhalmazt ad!`,
    right: `$H = \\{0; 1; 2; 3; 4\\}$, $|H| = 5$, részhalmazainak száma $2^5 = 32$. (Ha a $0$ nincs benne, a feladat „pozitív egész számokat” vagy $\\mathbb{Z}^+$-t ír.)`,
  },
  {
    type: 'mistake',
    title: 'Minden gyökjel = irracionális szám',
    wrong: `„A $\\sqrt{9}$ és a $\\sqrt{2} \\cdot \\sqrt{8}$ számok irracionálisak, mert gyökjel van bennük.”`,
    why: `Egy szám racionális vagy irracionális volta az **értékétől**, nem a leírásmódjától függ! A $\\sqrt{9} = 3$ és a $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4$ egész (sőt természetes) számok.`,
    right: `Besorolás előtt **mindig egyszerűsíts**! Csak a nem négyzetszámok négyzetgyökei irracionálisak (pl. $\\sqrt{2}, \\sqrt{12}$).`,
  },
  {
    type: 'mistake',
    title: 'Végpontok elrontása különbségnél és komplementernél',
    levels: KOZEP,
    wrong: `„Ha $A = [-2; 5]$ és $B = [1; 7]$, akkor $A \\setminus B = [-2; 1]$.”`,
    why: `Az $1$ benne van $B$-ben ($[1; 7]$ balról zárt!), ezért amikor kivonjuk $B$-t, az $1$-et is **kivesszük**! Ha a végén $[1]$ marad, az $1$-et nem vontuk ki.`,
    right: `$A \\setminus B = [-2; 1[$. Ugyanígy komplementernél is minden végpont **átfordul**: $\\overline{[-2; 5]} = ]-\\infty; -2[ \\cup ]5; \\infty[$.`,
  },
  {
    type: 'mistake',
    title: 'Részhalmazok száma: 2ⁿ vagy n²?',
    levels: KOZEP,
    wrong: `„Egy 6 elemű halmaznak $6^2 = 36$ részhalmaza van.”`,
    why: `Összecserélődött az alap és a kitevő! Minden elemnél **2** választásunk van (benne van / nincs benne), és ezt $6$-szor ismételjük: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^6$.`,
    right: `Egy $n$ elemű halmaz részhalmazainak száma $2^n$; $n = 6$ esetén $2^6 = 64$.`,
  },
  {
    type: 'mistake',
    title: '„A racionális számokból több van, mint az egészekből”',
    levels: EMELT,
    wrong: `„Mivel $\\mathbb{Z} \\subset \\mathbb{Q}$ és bármely két egész között végtelen sok racionális szám van, $|\\mathbb{Z}| < |\\mathbb{Q}|$.”`,
    why: `Végtelen halmazoknál a valódi részhalmaz-viszony **nem** jelent kisebb számosságot! Mind $\\mathbb{Z}$, mind $\\mathbb{Q}$ bijekcióba hozható $\\mathbb{N}$-nel (Cantor-féle átlós bejárás).`,
    right: `$|\\mathbb{N}| = |\\mathbb{Z}| = |\\mathbb{Q}|$ (mind megszámlálhatóan végtelenek). Szigorúan nagyobb számosság csak a valós számoknál ($\\mathbb{R}$) és nemelfajuló intervallumoknál jelenik meg: $|\\mathbb{Q}| < |\\mathbb{R}|$.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Intervallumműveletek és egész számok (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `Adott a valós számok halmazán az $A = [-3; 2[$ és a $B = ]-1; 4]$ intervallum.
a) Add meg intervallumjelöléssel az $A \\cap B$, $A \\cup B$ és $A \\setminus B$ halmazokat! (3 pont)
b) Sorold fel az $A \\cap B$ halmazba tartozó egész számokat! (1 pont)`,
    steps: [
      { text: `**a)** Közös rész ($A \\cap B$): $-1$-től $2$-ig, egyik végpont sincs mindkettőben → $A \\cap B = ]-1; 2[$.` },
      { text: `Egyesítés ($A \\cup B$): $-3$-tól $4$-ig, mindkét szélső végpont zárt → $A \\cup B = [-3; 4]$.` },
      { text: `Különbség ($A \\setminus B$): $-3$-tól $-1$-ig; mivel $-1 \\in A$ és $-1 \\notin B$, a $-1$ benne marad → $A \\setminus B = [-3; -1]$.` },
      { text: `**b)** A $]-1; 2[$ intervallumba eső egész számok: $0$ és $1$.` },
    ],
    answer: `a) $A \\cap B = ]-1; 2[$, $A \\cup B = [-3; 4]$, $A \\setminus B = [-3; -1]$; b) $\\{0; 1\\}$.`,
    scoring: [
      `a) 1 pont: $A \\cap B = ]-1; 2[$. *Bármely végpont zárójelének elrontása esetén ez a pont nem jár.*`,
      `a) 1 pont: $A \\cup B = [-3; 4]$.`,
      `a) 1 pont: $A \\setminus B = [-3; -1]$. *Ha a vizsgázó $[-3; -1[$-et ír, a pont nem jár.*`,
      `b) 1 pont: a $0$ és $1$ megadása (halmazként vagy felsorolva). *A hibásan kapott $A \\cap B$-ből való helyes továbbszámolásért is jár.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számhalmazok, intervallumok és részhalmazok (II. rész)',
    points: 10,
    levels: KOZEP,
    problem: `Legyen az alaphalmaz $\\mathbb{R}$, és tekintsük az $A = [-2; 5[$, $B = ]1; \\infty[$ intervallumokat, valamint a $H = A \\cap \\mathbb{Z}$ halmazt.
a) Add meg a következő számokról, melyik tartozik bele $A$-ba, és melyik irracionális: $-2$; $\\sqrt{10}$; $\\sqrt{25}$; $0{,}\\overline{3}$! (3 pont)
b) Határozd meg a $\\overline{B}$ és az $A \\cap \\overline{B}$ halmazokat intervallumjelöléssel! (3 pont)
c) Sorold fel a $H = A \\cap \\mathbb{Z}$ halmaz elemeit, majd számítsd ki, hány részhalmaza és hány legalább 1 elemű valódi részhalmaza van $H$-nak! (4 pont)`,
    figure: <SubsetDecisionTree />,
    steps: [
      {
        text: `**a)** Értékeljük a számokat:
- $-2 \\in A$ (zárt bal végpont), racionális ($-2 \\in \\mathbb{Z}$).
- $\\sqrt{10} \\approx 3{,}16 \\in A$, és **irracionális** (10 nem négyzetszám).
- $\\sqrt{25} = 5 \\notin A$ (az $5$ nyílt jobb végpont!), racionális ($5 \\in \\mathbb{N}$).
- $0{,}\\overline{3} = \\frac{1}{3} \\in A$, racionális.`,
      },
      { text: `**b)** $\\overline{B} = \\mathbb{R} \\setminus ]1; \\infty[ = ]-\\infty; 1]$ (az $1$ átfordul zárttá).` },
      { text: `$A \\cap \\overline{B} = [-2; 5[ \\cap ]-\\infty; 1] = [-2; 1]$.` },
      { text: `**c)** $H = [-2; 5[ \\cap \\mathbb{Z} = \\{-2; -1; 0; 1; 2; 3; 4\\}$, tehát $|H| = 7$.` },
      { text: `Összes részhalmazainak száma: $2^7 = 128$. A legalább 1 elemű (nemüres) valódi részhalmazok száma: $128 - 2 = 126$.` },
    ],
    answer: `a) $A$-ba tartozik: $-2; \\sqrt{10}; 0{,}\\overline{3}$; irracionális csak $\\sqrt{10}$; b) $\\overline{B} = ]-\\infty; 1]$, $A \\cap \\overline{B} = [-2; 1]$; c) $|H| = 7$, $128$ részhalmaz, $126$ nemüres valódi részhalmaz.`,
    scoring: [
      `a) 2 pont a négy szám $A$-ba tartozásának helyes eldöntéséért (1 hiba: 1 pont, 2+ hiba: 0 pont); 1 pont annak helyes megállapításáért, hogy csak $\\sqrt{10}$ irracionális.`,
      `b) 1 pont $\\overline{B} = ]-\\infty; 1]$; 2 pont $A \\cap \\overline{B} = [-2; 1]$ (végpont-hiba esetén legfeljebb 1 pont).`,
      `c) 1 pont $H$ elemeinek helyes felsorolásáért ($|H| = 7$); 1 pont $2^7 = 128$-ért; 2 pont a $128 - 2 = 126$-ért (1 pont, ha csak $1$-et von le a vizsgázó).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Paraméteres intervallum és feltételes részhalmazok',
    points: 14,
    levels: EMELT,
    problem: `a) Adottak az $A = [-2; 4]$ és a $B_p = [p; 2p + 1[$ intervallumok ($p \\in \\mathbb{R}$, $p < 2p + 1$, azaz $p > -1$).
   1. Mely $p > -1$ értékek esetén üres az $A \\cap B_p$ metszet? (3 pont)
   2. Mely $p > -1$ értékek esetén igaz, hogy $B_p \\subseteq A$? (4 pont)
b) Legyen $H = \\{1; 2; 3; 4; 5; 6; 7; 8\\}$.
   1. Hány olyan részhalmaza van $H$-nak, amelynek **legalább 2** eleme van, és tartalmazza a $3$-at? (4 pont)
   2. Igazold, hogy egy $n$ elemű ($n \\ge 1$) halmaznak ugyanannyi páros elemszámú részhalmaza van, mint páratlan elemszámú! (3 pont)`,
    steps: [
      { text: `**a) 1.** $A \\cap B_p = \\emptyset$ akkor és csak akkor, ha $B_p$ teljesen $A$-tól balra ($2p + 1 \\le -2$) vagy teljesen $A$-tól jobbra ($p > 4$) helyezkedik el. Mivel $2p + 1 \\le -2 \\Leftrightarrow p \\le -1{,}5$, ami ellentmond a $p > -1$ feltételnek, csak a $p > 4$ eset marad. *(Ellenőrzés: $p = 4$-re $B_4 = [4; 9[$, ekkor $A \\cap B_4 = \\{4\\} \\neq \\emptyset$!)*` },
      { text: `**a) 2.** $B_p \\subseteq A$ akkor és csak akkor, ha a bal végpont $\\ge -2$ és a jobb végpont $\\le 4$ (mivel $B_p$ jobbról nyílt, $2p + 1 = 4$ esetén $B_p = [1{,}5; 4[ \\subset [-2; 4]$ még teljesül!). Tehát $-2 \\le p$ (ami $p > -1$-re automatikus) és $2p + 1 \\le 4 \\Leftrightarrow p \\le 1{,}5$. Így $p \\in ]-1; 1{,}5]$.` },
      { text: `**b) 1.** A $3$ kötelezően benne van; a maradék $7$ elemből összesen $2^7 = 128$ részhalmaz képezhető. Ezek közül pontosan **egy** nem legalább 2 elemű: maga a $\\{3\\}$ egyelemű halmaz (amikor a többi $7$ elemből egyet sem választunk). Tehát $128 - 1 = 127$ ilyen részhalmaz van.` },
      { text: `**b) 2.** Rögzítsünk egy tetszőleges $x \\in H$ elemet. Párosítsuk a részhalmazokat a következő bijekcióval: minden $R \\subseteq H$ halmaz párja legyen $R \\cup \\{x\\}$ (ha $x \\notin R$), illetve $R \\setminus \\{x\\}$ (ha $x \\in R$). Minden párban az egyik halmaz elemszáma eggyel nagyobb a másikénál, tehát pontosan az egyik páros, a másik páratlan elemszámú. Mivel ez bijekció a páros és a páratlan elemszámú részhalmazok között, számuk egyenlő (mindkettő $2^{n-1}$). $\\blacksquare$` },
    ],
    answer: `a) 1. $p > 4$; 2. $p \\in ]-1; 1{,}5]$; b) 1. $127$; 2. párba állítással egy rögzített elem hozzáadásával/elvételével.`,
    scoring: [
      `a) 1. (3 pont): 1 pont a két diszjunkt eset felírásáért; 1 pont a $p \\le -1{,}5$ elvetéséért ($p > -1$ miatt); 1 pont a $p > 4$ szigorú egyenlőtlenségért.`,
      `a) 2. (4 pont): 1 pont a $p \\ge -2$ feltételért; 2 pont a $2p + 1 \\le 4$ (egyenlőség megengedésének indoklása!) feltételért; 1 pont a $p \\in ]-1; 1{,}5]$ végeredményért.`,
      `b) 1. (4 pont): 2 pont a $2^7 = 128$ (3-at tartalmazó összes részhalmaz) kiszámításáért; 1 pont a $\\{3\\}$ kizárásáért; 1 pont a $127$-ért.`,
      `b) 2. (3 pont): 2 pont a helyes bijekció (vagy a $(1 - 1)^n = \\sum (-1)^k \\binom{n}{k} = 0$ binomiális tételes igazolás) felírásáért; 1 pont a következtetés pontos befejezéséért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Végtelen halmazok számossága és bijekciók',
    points: 16,
    levels: EMELT,
    problem: `a) Adj meg bijekciót $\\mathbb{N} = \\{0; 1; 2; \\dots\\}$ és a $3$-mal osztva $1$ maradékot adó pozitív egészek $M = \\{1; 4; 7; 10; \\dots\\}$ halmaza között, és igazold, hogy bijekció! (4 pont)
b) Adj meg képlettel bijekciót $\\mathbb{N}$ és $\\mathbb{Z}$ között! Mi a képe a $25$-nek, és mely természetes szám képe a $-14$? (5 pont)
c) Igaz-e, hogy a $]0; 1[$ intervallum és a $]0; 1[ \\cap \\mathbb{Q}$ halmaz egyenlő számosságú? Indokold részletesen (hivatkozz a $\\mathbb{Q}$ megszámlálhatóságára és $\\mathbb{R}$ nem megszámlálhatóságára)! (4 pont)
d) Mutasd meg, hogy a $]0; 1[$ és a $]0; \\infty[$ intervallumok egyenlő számosságúak egy konkrét függvény megadásával! (3 pont)`,
    figure: <BijectionDiagram mode="N-to-Z" />,
    steps: [
      { text: `**a)** Legyen $f: \\mathbb{N} \\to M$, $f(n) = 3n + 1$. Injektív: $3n_1 + 1 = 3n_2 + 1 \\Rightarrow n_1 = n_2$. Szürjektív: minden $m \\in M$ felírható $m = 3k + 1$ alakban valamely $k \\in \\mathbb{N}$-nel, tehát $f(k) = m$. Így $f$ bijekció, $|\\mathbb{N}| = |M|$.` },
      {
        text: `**b)** Egy klasszikus bijekció $\\mathbb{N} \\to \\mathbb{Z}$:
$$
g(n) = \\begin{cases} \\dfrac{n+1}{2}, & \\text{ha } n \\text{ páratlan,} \\\\[6pt] -\\dfrac{n}{2}, & \\text{ha } n \\text{ páros.} \\end{cases}
$$
Ellenőrzés: $g(0)=0, g(1)=1, g(2)=-1, g(3)=2, g(4)=-2, \\dots$
- $n = 25$ páratlan, így $g(25) = \\frac{25+1}{2} = 13$.
- $g(n) = -14$ negatív, tehát $n$ páros: $-\\frac{n}{2} = -14 \\Rightarrow n = 28$.`,
      },
      { text: `**c) Hamis.** A $]0; 1[ \\cap \\mathbb{Q}$ halmaz a megszámlálható $\\mathbb{Q}$ végtelen részhalmaza, ezért **megszámlálhatóan végtelen** (számossága $|\\mathbb{N}|$). Ezzel szemben a $]0; 1[$ intervallum Cantor átlós bizonyítása szerint **nem megszámlálható** (számossága $|\\mathbb{R}| > |\\mathbb{N}|$). Tehát nem egyenlő számosságúak.` },
      { text: `**d)** Például az $h(x) = \\frac{1}{x} - 1$ (vagy $h(x) = \\frac{x}{1-x}$) függvény $]0; 1[ \\to ]0; \\infty[$. Vizsgáljuk $h(x) = \\frac{1}{x} - 1$-et: szigorúan csökkenő $]0; 1[$-en (tehát injektív), és bármely $y > 0$ esetén $x = \\frac{1}{y + 1} \\in ]0; 1[$ az egyetlen őskép (szürjektív). Így $|]0; 1[| = |]0; \\infty[|$.` },
    ],
    answer: `a) $f(n) = 3n + 1$; b) $g(25) = 13$, $g(28) = -14$; c) hamis ($|\\mathbb{N}| < |\\mathbb{R}|$); d) pl. $h(x) = \\frac{1}{x} - 1$ bijekció.`,
    scoring: [
      `a) 4 pont: 2 pont az $f(n) = 3n + 1$ képletért ($n = 0$-ra $1$-et ad!); 1 pont az injektivitás, 1 pont a szürjektivitás igazolásáért.`,
      `b) 5 pont: 3 pont bármely helyes bijekció képletéért (más sorrendű párosítás is elfogadható, ekkor a két konkrét érték a választott képlet szerint ellenőrizendő); 1-1 pont $g(25)$ és $g^{-1}(-14)$ helyes kiszámításáért.`,
      `c) 4 pont: 1 pont a „hamis” válaszért; 1 pont $]0; 1[ \\cap \\mathbb{Q}$ megszámlálhatóságáért; 2 pont $]0; 1[$ nem megszámlálhatóságának helyes indoklásáért.`,
      `d) 3 pont: 2 pont bármely helyes bijekció ($\\frac{1}{x} - 1$, $\\frac{x}{1-x}$, $\\tan(\\frac{\\pi}{2}x)$ stb.) megadásáért; 1 pont a kölcsönös egyértelműség indoklásáért.`,
    ],
  },
];
