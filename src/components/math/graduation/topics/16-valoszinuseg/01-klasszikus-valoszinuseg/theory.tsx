import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AxiomsAdditionVennFigure,
  CoinTreeDiagramFigure,
  DistinguishableDiceTrapFigure,
  ProbabilityScaleFigure,
  RelativeFrequencyConvergenceFigure,
  SampleSpaceVennFigure,
  TwoDiceTableFigure,
  UrnModelFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.1 Klasszikus valószínűség – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const klasszikusValoszinusegTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **klasszikus valószínűségszámítás** a középszintű matematika érettségi egyik legstabilabb, minden évben visszatérő témaköre: az I. részben szinte garantált egy $2$–$3$ pontos feladat (kockadobás, pénzérme, golyóhúzás, számjegyekből alkotott számok), a II. részben pedig rendszeresen szerepel egy $10$–$17$ pontos kombinált **kombinatorika–valószínűségszámítás** feladatsor. A siker kulcsa az **egyenlő esélyű eseménytér** pontos felírása, a **kedvező / összes** arány helyes összeszámlálása (táblázattal, fa-diagrammal vagy kombinatorikával), valamint a **komplementer esemény** okos használata.`,
    typicalTasks: [
      'Két szabályos dobókockával dobunk. Mennyi a valószínűsége, hogy a dobott számok összege $7$, illetve hogy legalább $10$?',
      'Egy dobozban $5$ piros és $3$ kék golyó van. Egyszerre kihúzunk kettőt. Mennyi a valószínűsége, hogy különböző színűeket húztunk?',
      'Az $1, 2, 3, 4, 5$ számjegyekből ismétlés nélkül véletlenszerűen alkotunk egy ötjegyű számot. Mennyi a valószínűsége, hogy páros (vagy $5$-tel osztható)?',
      'Egy iskolai tombola $40$ sorsjegye között $6$ nyerő van. Mennyi a valószínűsége, hogy $2$ sorsjegy vásárlásakor legalább egy nyer?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű kombinatorikus valószínűségi modellek készségszintű alkalmazása mellett megjelenik a **valószínűség axiomatikus felépítése** (Kolmogorov-axiómák és következményeik: komplementer, monotonitás, összeadási tétel, De Morgan-szabályok, szita-formula), valamint az **összetett kombinatorikus valószínűségi modellek** kezelése (ismétléses kombináció, körasztalos és szomszédsági elrendezések, kártya- és lottómodellek, illetve **szimmetria-érvelés**). Gyakori emelt érettségi buktató az **egyenlő esélyűség feltételének** megsértése megkülönböztethetetlennek tűnő objektumoknál.`,
    typicalTasks: [
      'Bizonyítsd vagy alkalmazd a valószínűségi axiómák következményeit (pl. $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, $P(A \\setminus B)$, három esemény szita-formulája)!',
      'Határozd meg egy $6$ fős társaság kerek asztal körüli véletlenszerű leültetésénél annak valószínűségét, hogy két kijelölt barát egymás mellé (vagy szembe) ül!',
      'Számítsd ki a valószínűségét annak, hogy egy $52$ lapos francia kártyából húzott $5$ lap között pontosan egy pár, illetve hogy minden színből legalább egy lap van!',
      'Alkalmazz szimmetria-érvelést vagy pontosan definiált rendezett eseményteret sorsolási sorrendről, illetve azonos tárgyak kiosztásáról szóló feladatokban!',
    ],
  },
  {
    type: 'text',
    body: `A mindennapi életben gyakran mondjuk: „jó eséllyel esni fog az eső”, „kicsi az esélye, hogy megnyerem az ötös lottót”, vagy „ötven-ötven százalék, hogy fej lesz”. A **valószínűségszámítás** ezeket a megérzéseket teszi matematikailag pontossá: minden véletlen eseményhez egy $0$ és $1$ közötti számot rendel, amely megméri az esemény bekövetkezésének esélyét. Ebben az altémában az alapfogalmaktól és a tapasztalati relatív gyakoriságtól eljutunk a klasszikus kombinatorikus valószínűségi modellekig, emelt szinten pedig a valószínűség axiómáiig és az összetett kombinatorikus módszerekig.`,
  },

  // ── 1. Véletlen kísérlet, elemi esemény és eseménytér ────────
  { type: 'section', title: 'Véletlen kísérlet, elemi esemény és eseménytér' },
  {
    type: 'definition',
    term: 'Véletlen kísérlet, elemi esemény és eseménytér',
    body: `- **Véletlen kísérlet:** olyan megfigyelés vagy eljárás, amely azonos feltételek mellett tetszőlegesen sokszor megismételhető, összes lehetséges kimenetele előre ismert, de az egyes végrehajtások pontos eredménye előre nem jósolható meg (pl. dobókocka dobása, sorsjegyhúzás, pénzfeldobás).
- **Elemi esemény ($\\omega$):** a véletlen kísérlet egyetlen, tovább már nem bontható kimenetele (pl. dobókockával $4$-est dobunk).
- **Eseménytér ($\\Omega$, nagy ómega):** az összes lehetséges elemi esemény halmaza. Egy szabályos dobókocka dobásánál $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$, elemszáma $|\\Omega| = 6$.
- **Esemény ($A, B, \\dots$):** az eseménytér egy részhalmaza ($A \\subseteq \\Omega$). Akkor mondjuk, hogy az $A$ esemény bekövetkezik, ha a kísérlet eredménye az $A$ halmaz valamelyik eleme.`,
  },
  {
    type: 'rule',
    title: 'Különleges események és alapvető eseményműveletek',
    body: `Mivel az események az $\\Omega$ halmaz részhalmazai, a halmazműveletek közvetlenül átültethetők eseményekre:

| Jelölés | Elnevezés | Jelentés (mikor következik be?) | Példa kockadobásnál |
| :---: | :--- | :--- | :--- |
| $\\Omega$ | **Biztos esemény** | Minden kimenetelnél bekövetkezik | $1$ és $6$ közötti számot dobunk |
| $\\emptyset$ | **Lehetetlen esemény** | Egyetlen kimenetelnél sem következik be | $7$-est dobunk egy kockával |
| $\\overline{A}$ | **Komplementer (ellentétes) esemény** | Akkor következik be, ha $A$ **nem** következik be | $A = \\{2,4,6\\} \\implies \\overline{A} = \\{1,3,5\\}$ |
| $A \\cup B$ | **Összeg (unió) esemény** | $A$ **vagy** $B$ (legalább az egyik) bekövetkezik | páros vagy $3$-mal osztható: $\\{2,3,4,6\\}$ |
| $A \\cap B$ | **Szorzat (metszet) esemény** | $A$ **és** $B$ egyszerre bekövetkezik | páros és $3$-mal osztható: $\\{6\\}$ |
| $A \\setminus B$ | **Különbség esemény** | $A$ bekövetkezik, de $B$ **nem** | páros, de nem $3$-mal osztható: $\\{2,4\\}$ |
| $A \\cap B = \\emptyset$ | **Egymást kizáró (diszjunkt) események** | Egyszerre nem következhetnek be | páros ($\\{2,4,6\\}$) és páratlan ($\\{1,3,5\\}$) |`,
  },
  {
    type: 'text',
    body: `A szöveges érettségi feladatokban a magyar kötőszavak pontosan megfelelnek a halmazműveleteknek: a **„vagy”** (megengedő értelemben: legalább az egyik) az **unió** ($A \\cup B$), az **„és” / „mindkettő”** a **metszet** ($A \\cap B$), az **„egyik sem”** az unió komplementere ($\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$), a **„pontosan az egyik”** pedig a $(A \\setminus B) \\cup (B \\setminus A)$ esemény.`,
  },
  {
    type: 'figure',
    figure: <SampleSpaceVennFigure />,
    caption: 'Az eseménytér (Ω) és a kedvező esemény (A: páros dobás) ábrázolása Venn-diagramon: |A| = 3, |Ω| = 6.',
  },
  {
    type: 'tip',
    title: 'A legalább egy kulcsszó mindig a komplementerre utal!',
    body: `Ha egy feladatban a **„legalább egy”**, **„nem mindegyik”** vagy **„legalább kettő”** kifejezést látod, szinte mindig gyorsabb és kevesebb hibalehetőséggel jár a **komplementer esemény** kiszámítása:
$$
P(A) = 1 - P(\\overline{A}).
$$
Például a „legalább egy hatost dobunk” ellentéte az, hogy **egyetlen hatost sem dobunk** — ezt egyetlen szorzattal ki lehet számítani, míg a közvetlen út külön-külön esetekre bontást igényelne (pontosan $1$, pontosan $2$, pontosan $3$, ... hatos).`,
  },

  // ── 2. Relatív gyakoriság és statisztikai valószínűség ───────
  { type: 'section', title: 'Relatív gyakoriság és statisztikai valószínűség' },
  {
    type: 'definition',
    term: 'Gyakoriság és relatív gyakoriság a kísérletsorozatban',
    body: `Ha egy véletlen kísérletet azonos körülmények között $n$-szer elvégzünk, és az $A$ esemény ezalatt $k$-szor következik be, akkor:
- $k$ az $A$ esemény **gyakorisága** ($0 \\le k \\le n$, egész szám),
- a $g_n(A) = \\dfrac{k}{n}$ hányados az $A$ esemény **relatív gyakorisága** ($0 \\le g_n(A) \\le 1$).`,
  },
  {
    type: 'rule',
    title: 'A relatív gyakoriság stabilizálódása (a nagy számok törvénye szemléletesen)',
    body: `Kevés kísérletnél (pl. $n = 10$ pénzfeldobásnál) a relatív gyakoriság erősen ingadozhat (könnyen kijöhet $7$ fej, azaz $0{,}7$). Ha azonban a kísérletek számát ($n$) nagyon nagyra növeljük, az $A$ esemény relatív gyakorisága egy meghatározott $p \\in [0; 1]$ szám körül **stabilizálódik** (egyre kisebb kilengésekkel ingadozik körülötte).
- Ezt a jelenséget nevezzük szemléletesen a **nagy számok törvényének**.
- Ezt a $p$ értéket nevezzük az $A$ esemény **statisztikai (tapasztalati) valószínűségének**.
- Olyan kísérleteknél, ahol nincs tökéletes szimmetria (pl. rajzszög heggyel felfelé esése, egy gyártósor selejtaránya, egy kosárlabdázó büntetődobásának pontossága), nagy mintán mért relatív gyakorisággal becsüljük a valószínűséget:
$$
P(A) \\approx g_n(A) = \\frac{k}{n}.
$$`,
  },
  {
    type: 'text',
    body: `Fontos különbség a **relatív gyakoriság** és az **elméleti valószínűség** között: a relatív gyakoriság egy *konkrét kísérletsorozatból* mért adat, amely kísérletről kísérletre kissé változhat, míg a valószínűség az eseményhez tartozó *állandó elméleti szám*. Ha $n$ elég nagy, a két érték várhatóan nagyon közel áll egymáshoz — és fordítva: ha $P(A) = p$ ismert, akkor $n$ független kísérletből az $A$ esemény várhatóan körülbelül $n \\cdot p$-szer fog bekövetkezni.`,
  },
  {
    type: 'figure',
    figure: <RelativeFrequencyConvergenceFigure />,
    caption: 'A „fej” relatív gyakoriságának alakulása növekvő dobásszámnál: nagy n esetén a görbe a p = 0,5 elméleti értékhez simul.',
  },
  {
    type: 'tip',
    title: 'A szerencsejátékos tévhit elkerülése',
    body: `A nagy számok törvénye **NEM** jelenti azt, hogy ha egy szabályos pénzérmével ötször egymás után fejet dobtunk, akkor a 6. dobásnál „már nagyobb eséllyel jön az írás, hogy kiegyenlítődjön”! Az érmének és a dobókockának **nincs memóriája**: a 6. dobásnál az írás valószínűsége továbbra is pontosan $\\frac{1}{2}$. A stabilizálódás úgy történik, hogy a hosszú sorozatban az elején szerzett $5$-ös eltérés elenyészik a több ezer dobáshoz képest.`,
  },

  // ── 3. A klasszikus valószínűségi modell ─────────────────────
  { type: 'section', title: 'A klasszikus valószínűségi modell' },
  {
    type: 'definition',
    term: 'Klasszikus valószínűségi modell (Laplace-formula)',
    body: `Ha egy véletlen kísérletnek **véges sok** ($|\\Omega| < \\infty$) és **egyenlő esélyű** elemi eseménye van, akkor bármely $A \\subseteq \\Omega$ esemény valószínűsége a kedvező és az összes elemi esemény számának hányadosa:
$$
P(A) = \\frac{|A|}{|\\Omega|} = \\frac{\\text{kedvező esetek száma}}{\\text{összes esetek száma}}.
$$`,
  },
  {
    type: 'rule',
    title: 'A klasszikus modell alapvető tulajdonságai és értékkészlete',
    body: `Mivel minden $A \\subseteq \\Omega$ esetén $0 \\le |A| \\le |\\Omega|$, közvetlenül adódnak az alábbi alaptulajdonságok:
1. **Korlátosság:** $0 \\le P(A) \\le 1$ (százalékban $0\\% \\le P(A) \\le 100\\%$).
2. **Lehetetlen esemény:** $P(\\emptyset) = \\frac{0}{|\\Omega|} = 0$.
3. **Biztos esemény:** $P(\\Omega) = \\frac{|\\Omega|}{|\\Omega|} = 1$.
4. **Komplementer szabály:** $P(\\overline{A}) = 1 - P(A)$, mivel $|\\overline{A}| = |\\Omega| - |A|$.
5. **Felírási módok:** az érettségin a valószínűség megadható egyszerűsített közönséges törtként (pl. $\\frac{3}{8}$), tizedes törtként ($0{,}375$) vagy százalékban ($37{,}5\\%$). Ha kerekíteni kell, általában $2$–$4$ tizedesjegy pontosságot kérnek.`,
  },
  {
    type: 'figure',
    figure: <ProbabilityScaleFigure />,
    caption: 'A valószínűség mindig a [0; 1] zárt intervallumba esik: 0 a lehetetlen, 1 a biztos esemény.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy szabályos $6$ oldalú dobókockával dobunk. Mennyi a valószínűsége, hogy prímszámot dobunk?`,
        options: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{6}$'],
        correct: 1,
        feedback: `A $6$ lehetséges dobás közül a prímszámok: $2, 3, 5$ (figyelem: az $1$ nem prím!). Így $|A| = 3$, $P(A) = \\frac{3}{6} = \\frac{1}{2}$.`,
      },
      {
        question: `Egy cinkelt pénzérmét $200$-szor dobtak fel, és $124$-szer lett fej. Mekkora a „fej” relatív gyakorisága?`,
        options: ['$0{,}38$', '$0{,}50$', '$0{,}62$', '$1{,}24$'],
        correct: 2,
        feedback: `$g = \\frac{124}{200} = \\frac{62}{100} = 0{,}62$ (azaz $62\\%$).`,
      },
      {
        question: `Egy kísérletben $P(A) = 0{,}35$. Mennyi az $A$ esemény ellentettjének, $\\overline{A}$-nak a valószínűsége?`,
        options: ['$0{,}35$', '$0{,}65$', '$-0{,}35$', '$1{,}35$'],
        correct: 1,
        feedback: `A komplementer szabály szerint $P(\\overline{A}) = 1 - P(A) = 1 - 0{,}35 = 0{,}65$.`,
      },
    ],
  },

  // ── 4. Táblázatos és fa-diagramos összeszámlálás ─────────────
  { type: 'section', title: 'Táblázatos és fa-diagramos összeszámlálás' },
  {
    type: 'rule',
    title: 'Mikor használj táblázatot, és mikor fa-diagramot?',
    body: `Két- vagy többlépéses kísérleteknél a legbiztonságosabb, ha vizuálisan rendezzük az elemi eseményeket:
- **Táblázat ($m \\times n$-es rács):** akkor ideális, ha **két** összetevőből áll a kísérlet (pl. két dobókocka, egy kocka + egy pénzérme, két egymást követő húzás). Minden cella egy egyenlő esélyű rendezett pár!
  - Két szabályos dobókockánál $|\\Omega| = 6 \\cdot 6 = 36$.
  - Egy kocka és egy pénzérme esetén $|\\Omega| = 6 \\cdot 2 = 12$.
- **Fa-diagram:** akkor a legjobb, ha **három vagy több** rövid lépés követi egymást (pl. $3$ vagy $4$ pénzérme feldobása, sorozatos eldöntendő választások). A fa **levelei** adják az elemi eseményeket: $k$ szabályos pénzérme feldobásánál $|\\Omega| = 2^k$.`,
  },
  {
    type: 'rule',
    title: 'Gyakori érettségi kísérletek eseményterének mérete',
    body: `Az alábbi szabványos kísérletek eseményterét érdemes első ránézésre felismerni:

| Kísérlet | Elemi események jellege | Eseménytér mérete ($\\lvert \\Omega \\rvert$) |
| :--- | :--- | :---: |
| $1$ dobókocka | $1, 2, 3, 4, 5, 6$ | $6$ |
| $2$ dobókocka | rendezett számpárok $(a; b)$ | $6^2 = 36$ |
| $3$ dobókocka | rendezett számhármasok $(a; b; c)$ | $6^3 = 216$ |
| $k$ pénzérme | $k$ hosszú F/Í sorozatok | $2^k$ ($k=3$: $8$; $k=4$: $16$) |
| Magyar kártya ($1$ lap) | $4$ szín $\\times 8$ érték | $32$ |
| Francia kártya ($1$ lap) | $4$ szín $\\times 13$ érték | $52$ |`,
  },
  {
    type: 'figure',
    figure: <TwoDiceTableFigure />,
    caption: 'Két dobókocka 6 × 6-os összegtáblázata: 36 egyenlő esélyű pár. A 7-es összeg az átlón 6-szor, a legalább 10-es összeg 6-szor szerepel.',
  },
  {
    type: 'figure',
    figure: <CoinTreeDiagramFigure />,
    caption: 'Három pénzérme feldobásának fa-diagramja: 8 egyenlő esélyű ágból 3-ban szerepel pontosan 2 fej (FFÍ, FÍF, ÍFF).',
  },
  {
    type: 'tip',
    title: 'Két dobókocka összegének gyors szabálya (háromszögszimmetria)',
    body: `A két kockán dobott számok összegének gyakoriságát nem kell minden alkalommal újraszámolni — szimmetrikusan növekszik $2$-től $7$-ig, majd csökken $12$-ig:

| Összeg | $2$ | $3$ | $4$ | $5$ | $6$ | **$7$** | $8$ | $9$ | $10$ | $11$ | $12$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Esetek száma** | $1$ | $2$ | $3$ | $4$ | $5$ | **$6$** | $5$ | $4$ | $3$ | $2$ | $1$ |

Ellenőrzés: $1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36$. Két összeg szimmetrikus párja mindig $14 - s$ (pl. az $5$ és a $9$ egyaránt $4$-szer fordul elő).`,
  },

  // ── 5. Klasszikus valószínűség kombinatorikával és urnamodell ─
  { type: 'section', title: 'Klasszikus valószínűség kombinatorikával és urnamodell' },
  {
    type: 'definition',
    term: 'Visszatevéses és visszatevés nélküli mintavétel',
    body: `Ha egy $N$ elemű halmazból (pl. $N$ golyót tartalmazó urnából) $n$ elemet választunk ki, két alapvetően eltérő kísérleti módot különböztetünk meg:
- **Visszatevés nélküli (vagy egyszerre történő) húzás:** a kihúzott elemet nem tesszük vissza, így minden elem legfeljebb egyszer szerepelhet. Ha a sorrend nem számít, az összes eset $\\binom{N}{n}$; ha a sorrend számít, $N(N-1)\\cdots(N-n+1) = \\frac{N!}{(N-n)!}$.
- **Visszatevéses húzás:** minden húzás után visszatesszük az elemet és összekeverjük, így bármelyik elem többször is kihúzható. Ilyenkor a rendezett sorozatok egyenlő esélyűek, ezért az összes eset $N^n$.`,
  },
  {
    type: 'rule',
    title: 'Kombinatorikai összeszámlálás: sorrend és ismétlés összhangja',
    body: `Nagy elemszámú eseménytereknél nem tudjuk egyesével felsorolni a kimeneteleket — itt a **kombinatorika** adja meg $|\\Omega|$-t és $|A|$-t.
- **Aranyszabály:** a számlálóban ($|A|$) és a nevezőben ($|\\Omega|$) **UGYANAZZAL a modellel** kell számolnod! Ha a nevezőben **nem számít a sorrend** (kombináció), akkor a számlálóban sem számíthat; ha a nevezőben **számít a sorrend** (variáció / permutáció), akkor a számlálóban is figyelembe kell venni!
- **Urnamodell (hipergeometrikus felépítés):** egy urnában $N$ golyó van, ebből $K$ piros és $N - K$ kék. Ha egyszerre (visszatevés nélkül) kihúzunk $n$ golyót, annak valószínűsége, hogy pontosan $k$ piros és $n - k$ kék lesz köztük:
$$
P(\\text{pontosan } k \\text{ piros}) = \\frac{\\binom{K}{k} \\cdot \\binom{N - K}{n - k}}{\\binom{N}{n}}.
$$
- **Fontos ellenőrzés:** a számláló két binomiális együtthatójának felső számai kiadják $N$-et ($K + (N - K) = N$), alsó számai pedig $n$-et ($k + (n - k) = n$)!`,
  },
  {
    type: 'figure',
    figure: <UrnModelFigure />,
    caption: 'Urnamodell 5 piros és 3 kék golyóval: 2 golyó egyidejű kihúzásakor az összes eset C(8; 2) = 28.',
  },
  {
    type: 'rule',
    title: 'Lottó- és kártyamodellek az urnamodell alkalmazásaként',
    body: `Az érettségin rendkívül gyakori **lottó-**, **tombola-** és **kártyafeladatok** mind az urnamodell speciális esetei:
- **Ötöslottó ($90$ számból $5$):** $N = 90$, a megjátszott számaink $K = 5$, kihúznak $n = 5$-öt. Pontosan $k$ találat valószínűsége:
$$
P(k \\text{ találat}) = \\frac{\\binom{5}{k} \\cdot \\binom{85}{5 - k}}{\\binom{90}{5}} \\qquad (k = 0, 1, 2, 3, 4, 5).
$$
- **Hatoslottó ($45$ számból $6$):** ugyanez $N = 45$, $K = 6$, $n = 6$ paraméterekkel.
- **Magyar kártya ($32$ lap):** $4$ szín (piros, tök, zöld, makk), színenként $8$ lap (VII, VIII, IX, X, alsó, felső, király, ász).
- **Francia kártya ($52$ lap):** $4$ szín (kőr, káró, treff, pikk), színenként $13$ lap ($2$–$10$, J, Q, K, A).`,
  },
  {
    type: 'tip',
    title: 'Visszatevéssel vagy visszatevés nélkül? Keresd a kulcsszavakat!',
    body: `- **„Egyszerre húzunk”**, **„kiválasztunk $3$ diákot”**, **„visszatevés nélkül”** → kombináció ($\\binom{N}{n}$) vagy ismétlés nélküli variáció.
- **„Visszatesszük a golyót, összekeverjük, majd újra húzunk”**, **„egymás után dobunk”** → ismétléses variáció ($N^n$), itt a sorrendet **kötelező** figyelembe venni, mert a visszatevéses húzásoknál a rendezett sorozatok egyenlő esélyűek!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két szabályos dobókockával dobunk. Mennyi a valószínűsége, hogy a két dobott szám **egyenlő** (dupla)?`,
        options: ['$\\frac{1}{36}$', '$\\frac{1}{6}$', '$\\frac{1}{12}$', '$\\frac{1}{3}$'],
        correct: 1,
        feedback: `A $36$ egyenlő esélyű pár közül $6$ dupla van: $(1;1), (2;2), (3;3), (4;4), (5;5), (6;6)$. Így $P = \\frac{6}{36} = \\frac{1}{6}$.`,
      },
      {
        question: `Egy dobozban $4$ fehér és $6$ fekete golyó van. Egyszerre kihúzunk $2$ golyót. Mennyi a valószínűsége, hogy **mindkettő fehér**?`,
        options: ['$\\frac{4}{10}$', '$\\frac{16}{100}$', '$\\frac{6}{45} = \\frac{2}{15}$', '$\\frac{4}{45}$'],
        correct: 2,
        feedback: `Összes eset: $\\binom{10}{2} = 45$. Kedvező (2 fehér): $\\binom{4}{2} = 6$. Tehát $P = \\frac{6}{45} = \\frac{2}{15}$.`,
      },
      {
        question: `Három szabályos pénzérmét feldobunk. Mennyi a valószínűsége, hogy **legalább egy** fej lesz?`,
        options: ['$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{7}{8}$', '$\\frac{5}{8}$'],
        correct: 2,
        feedback: `A komplementer esemény a „0 fej” (azaz ÍÍÍ), amelynek valószínűsége $\\frac{1}{8}$. Így $P(\\text{legalább 1 fej}) = 1 - \\frac{1}{8} = \\frac{7}{8}$.`,
      },
    ],
  },

  // ── 6. Számjegyekből képzett számok és sorba állításos valószínűségek
  { type: 'section', title: 'Számjegyekből képzett számok és sorba állításos valószínűségek' },
  {
    type: 'rule',
    title: 'Számjegyes és permutációs valószínűségi feladatok technikái',
    body: `Az érettségin két klasszikus típus szerepel rendszeresen:
1. **Számjegyekből alkotott számok:**
   - Mindig tisztázd: **ismétléssel** vagy **ismétlés nélkül** képezzük a számot, és szerepel-e a **$0$** a számjegyek között!
   - A $0$ **nem állhat** egy többjegyű szám első helyén!
   - **Oszthatósági feltételek:**
     - **Páros ($2$-vel osztható):** az utolsó számjegy $0, 2, 4, 6$ vagy $8$. (Ha $0$ is van a készletben és nincs ismétlés, mindig **két esetre bonts**: $0$-ra végződik, illetve nem $0$-ra végződő párosra végződik!)
     - **$5$-tel osztható:** az utolsó számjegy $0$ vagy $5$.
     - **$4$-gyel osztható:** az utolsó két számjegyből álló szám osztható $4$-gyel.
     - **$3$-mal / $9$-cel osztható:** a számjegyek összege osztható $3$-mal, illetve $9$-cel.
2. **Sorba állítás (permutációk):**
   - $n$ különböző személy vagy tárgy sorba állítása: $|\\Omega| = n!$.
   - **Összekötési trükk (blokk-módszer):** ha $k$ kijelölt elemnek **egymás mellett** kell állnia, kössük össze őket egyetlen „nagy elemmé”! Így $(n - k + 1)$ elem sorba állítása $(n - k + 1)!$, a blokkon belüli sorrend pedig $k!$, tehát a kedvező esetek száma $(n - k + 1)! \\cdot k!$.
   - **Nem állhatnak egymás mellett:** $2$ kijelölt elemnél a legegyszerűbb a komplementer: $n! - (n-1)! \\cdot 2!$. Három vagy több kijelölt elemnél előbb a többi $(n - k)$ elemet állítjuk sorba $(n - k)!$-féleképpen, majd a köztük és a két szélén lévő $(n - k + 1)$ helyre szúrjuk be a $k$ elemet.`,
  },
  {
    type: 'tip',
    title: 'Blokk-módszernél ne felejtsd el a belső sorrendet!',
    body: `Ha $6$ könyv közül a $2$ matekkönyvnek egymás mellett kell állnia, a két könyvet egy blokkba kötve $5$ elemünk van ($5! = 120$), **ÉS** a két matekkönyv egymás között $2! = 2$-féleképpen cserélhet helyet! Így a kedvező esetek száma $5! \\cdot 2! = 240$, a valószínűség pedig $\\frac{5! \\cdot 2!}{6!} = \\frac{2}{6} = \\frac{1}{3}$. Ha $3$ könyvet kötsz össze, akkor $3! = 6$-tal kell szorozni!`,
  },

  // ── 7. Az egyenlő esélyűség csapdája ─────────────────────────
  { type: 'section', title: 'Az egyenlő esélyűség csapdája' },
  {
    type: 'rule',
    title: 'Megkülönböztethető vs. nem megkülönböztethető objektumok',
    body: `A klasszikus $P(A) = \\frac{|A|}{|\\Omega|}$ képlet **CSAK AKKOR** érvényes, ha az $\\Omega$ minden elemi eseménye **egyenlő esélyű**!
- Két **egyforma** (külsőre megkülönböztethetetlen) pénzérme feldobásakor a lehetséges eredmények külsőre: „2 fej”, „1 fej és 1 írás”, „2 írás” — de ez a $3$ eset **NEM** egyenlő esélyű ($\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{4}$)!
- Két **egyforma** dobókockánál a lehetséges összegek ($2, 3, \\dots, 12$, összesen $11$ érték) **NEM** egyenlő esélyűek, és a rendezetlen számpárok ($\\{1,1\\}, \\{1,2\\}, \\dots, \\{6,6\\}$, összesen $21$ pár) **SEM** egyenlő esélyűek (mert az $\\{1,2\\}$ kétszer olyan valószínű, mint az $\\{1,1\\}$)!
- **Aranyszabály:** valószínűségszámításban az azonosnak látszó érméket, kockákat, golyókat is **képzeletben mindig megkülönböztetjük** (megszámozzuk vagy kiszínezzük: 1. piros kocka, 2. kék kocka), mert a fizikai valóságban minden egyes tárgy külön-külön, egymástól függetlenül esik le!`,
  },
  {
    type: 'figure',
    figure: <DistinguishableDiceTrapFigure />,
    caption: 'Miért nem 1/3 az „1 fej, 1 írás” valószínűsége? Képzeletben színezd meg a két érmét: a 4 rendezett pár egyenlő esélyű!',
  },
  {
    type: 'tip',
    title: 'Ellenőrizd az egyenlő esélyűséget a fizikai kísérlettel!',
    body: `Ha bizonytalan vagy, hogy egy általad felírt eseménytér egyenlő esélyű-e, kérdezd meg: *„Ha megjelölném a tárgyakat filctollal, mindegyik felírt esetem ugyanannyi megjelölt kimenetelből állna?”* Ha nem (pl. az „1 fej, 1 írás” kettőből, a „2 fej” csak egyből), akkor az eseménytered **nem** egyenlő esélyű, és a klasszikus képlet hibás eredményt adna rajta!`,
  },

  // ── 8. Szimmetria-érvelés a valószínűségszámításban ──────────
  { type: 'section', title: 'Szimmetria-érvelés a valószínűségszámításban' },
  {
    type: 'rule',
    title: 'Sorsolási sorrend függetlensége és szimmetria-elvek',
    body: `Sok bonyolultnak tűnő valószínűségszámítási feladat egyetlen sorban megoldható **szimmetria-érveléssel**, ha észrevesszük, hogy az összes pozíció vagy elem szerepe teljesen azonos:
1. **Sorsolási sorrend függetlensége (húzás visszatevés nélkül):** egy kalapban $N$ sorsjegy van, ebből $K$ nyerő. Ha $N$ ember sorban egymás után húz egyet-egyet (visszatevés nélkül), **mindenki pontosan $\\frac{K}{N}$ valószínűséggel** húz nyerőt — teljesen mindegy, hogy elsőnek, harmadiknak vagy utolsónak húz! *(Mert a sorsjegyek mind a $N!$ sorrendje egyenlő esélyű, így bármely kijelölt helyre $\\frac{K}{N}$ eséllyel kerül nyerő sorsjegy.)*
2. **Két szereplő összehasonlítása:** ha $n$ embert véletlenszerűen sorba állítunk, pontosan $\\frac{1}{2}$ a valószínűsége, hogy Anna előrébb áll, mint Béla (minden sorrendnek van egy tükörpárja, ahol Anna és Béla helyet cserél). Hasonlóan $3$ kijelölt személy ($A, B, C$) $3! = 6$ relatív sorrendje egyenlő esélyű, tehát $P(A \\text{ előtt } B \\text{ előtt } C) = \\frac{1}{6}$.
3. **Kártyapakli / lottó szimmetriája:** egy alaposan megkevert $52$ lapos pakliban a legalsó lap ugyanolyan eséllyel ($\\frac{4}{52} = \\frac{1}{13}$) ász, mint a legfelső lap.`,
  },
  {
    type: 'tip',
    title: 'Teszteld a szimmetria-érvelést kis számokkal!',
    body: `Ha bizonytalan vagy egy szimmetria-érvelésben, próbáld ki $n = 3$ elemmel! Például $3$ sorsjegyből ($1$ nyerő, $2$ üres) a $3! = 6$ sorrendből pontosan $2$-ben van az $1.$, $2$-ben a $2.$ és $2$-ben a $3.$ helyen a nyerő — tehát mindenkinek pontosan $\\frac{2}{6} = \\frac{1}{3}$ az esélye.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $1, 2, 3, 4$ számjegyekből ismétlés nélkül véletlenszerűen alkotunk egy négyjegyű számot. Mennyi a valószínűsége, hogy a szám **páros**?`,
        options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$'],
        correct: 1,
        feedback: `Szimmetria-érveléssel: az utolsó helyre mind a $4$ számjegy egyenlő eséllyel kerül, közülük $2$ páros ($2$ és $4$), így $P = \\frac{2}{4} = \\frac{1}{2}$.`,
      },
      {
        question: `Egy dobozban $10$ cédula van, ebből $3$ nyerő. Öten sorban egymás után húznak egyet-egyet visszatevés nélkül (nem nézik meg előre, ki mit húzott). Mennyi a valószínűsége, hogy a **negyedik** húzó nyer?`,
        options: ['$\\frac{3}{10}$', '$\\frac{3}{7}$', '$\\frac{1}{5}$', '$\\frac{3}{6}$'],
        correct: 0,
        feedback: `A sorsolási sorrend nem befolyásolja az esélyeket: a $4.$ helyre is pontosan $\\frac{3}{10}$ valószínűséggel kerül nyerő cédula.`,
      },
      {
        question: `Öt barát véletlenszerűen sorba áll egy fotóhoz. Mennyi a valószínűsége, hogy Kata és Marci **egymás mellett** áll?`,
        options: ['$\\frac{1}{5}$', '$\\frac{2}{5}$', '$\\frac{1}{10}$', '$\\frac{3}{5}$'],
        correct: 1,
        feedback: `Összes sorrend: $5! = 120$. Katát és Marcit összekötve: $4! \\cdot 2! = 48$. Így $P = \\frac{48}{120} = \\frac{2}{5}$.`,
      },
    ],
  },

  // ── 9. A valószínűség axiómái és alapvető következményeik (EMELT) ─
  { type: 'section', levels: EMELT, title: 'A valószínűség axiómái és alapvető következményeik' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'A Kolmogorov-féle valószínűségi axiómák',
    body: `A valószínűségszámítás modern, általános (végtelen eseményterekre is érvényes) alapjait Andrej Kolmogorov fektette le $1933$-ban. Az $\\Omega$ eseménytér eseményeihez rendelt $P$ függvényt **valószínűségnek** nevezzük, ha teljesíti az alábbi három axiómát:
1. **Nemnegativitás:** minden $A$ eseményre $P(A) \\ge 0$.
2. **Normáltság (biztos esemény):** $P(\\Omega) = 1$.
3. **Additivitás (egymást kizáró eseményekre):** ha $A$ és $B$ egymást kizáró események ($A \\cap B = \\emptyset$), akkor
$$
P(A \\cup B) = P(A) + P(B).
$$
*(Végtelen sok, páronként egymást kizáró $A_1, A_2, \\dots$ eseményre teljesül a $\\sigma$-additivitás: $P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right) = \\sum_{i=1}^{\\infty} P(A_i)$.)*`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A valószínűségi axiómák legfontosabb következményei',
    body: `A három axiómából tisztán logikai úton levezethető az összes alapvető valószínűségszámítási szabály:
1. **Lehetetlen esemény:** $P(\\emptyset) = 0$ *(mivel $\\Omega \\cup \\emptyset = \\Omega$ és $\\Omega \\cap \\emptyset = \\emptyset$, így $1 = P(\\Omega) + P(\\emptyset)$)*.
2. **Komplementer esemény:** $P(\\overline{A}) = 1 - P(A)$ *(mivel $A \\cup \\overline{A} = \\Omega$ és $A \\cap \\overline{A} = \\emptyset$)*.
3. **Korlátosság:** $0 \\le P(A) \\le 1$ *(mivel $P(\\overline{A}) \\ge 0$, így $P(A) = 1 - P(\\overline{A}) \\le 1$)*.
4. **Különbség esemény:** ha $B \\subseteq A$, akkor $P(A \\setminus B) = P(A) - P(B)$; általánosan $P(A \\setminus B) = P(A) - P(A \\cap B)$.
5. **Monotonitás:** ha $B \\subseteq A$ (vagyis $B$ bekövetkezése maga után vonja $A$ bekövetkezését), akkor $P(B) \\le P(A)$.
6. **Összeadási tétel (két tetszőleges eseményre):**
$$
P(A \\cup B) = P(A) + P(B) - P(A \\cap B).
$$
7. **Boole-egyenlőtlenség (szubadditivitás):** tetszőleges $A, B$ eseményekre $P(A \\cup B) \\le P(A) + P(B)$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'De Morgan-azonosságok és összetett események valószínűsége',
    body: `Két tetszőleges $A$ és $B$ esemény esetén a leggyakrabban kérdezett összetett események valószínűségei:

| Szöveges leírás | Halmazkifejezés | Képlet |
| :--- | :---: | :--- |
| **Egyik sem** következik be | $\\overline{A} \\cap \\overline{B} = \\overline{A \\cup B}$ | $1 - P(A \\cup B)$ |
| **Nem következik be mindkettő** | $\\overline{A} \\cup \\overline{B} = \\overline{A \\cap B}$ | $1 - P(A \\cap B)$ |
| **Csak $A$** következik be | $A \\setminus B = A \\cap \\overline{B}$ | $P(A) - P(A \\cap B)$ |
| **Pontosan az egyik** következik be | $(A \\setminus B) \\cup (B \\setminus A)$ | $P(A) + P(B) - 2 P(A \\cap B)$ |`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AxiomsAdditionVennFigure />,
    caption: 'Az összeadási tétel Venn-diagramja: P(A) + P(B) kétszer számolja a metszetet, ezért egyszer le kell vonni P(A ∩ B)-t.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Venn-diagram + axiómák: a leggyorsabb emelt I. részes módszer',
    body: `Ha egy feladatban $P(A)$, $P(B)$ és $P(A \\cup B)$ (vagy $P(\\overline{A} \\cap \\overline{B})$) adott, azonnal rajzolj egy kis **2 körös Venn-diagramot**, és írd be a $4$ diszjunkt tartomány valószínűségét ($A \\cap B$, $A \\setminus B$, $B \\setminus A$ és a külső rész)! A négy szám összege mindig pontosan $1$, és minden kérdés egyetlen összeadással vagy kivonással leolvasható róla.`,
  },

  // ── 10. Összetett kombinatorikus valószínűségi modellek (EMELT)
  { type: 'section', levels: EMELT, title: 'Összetett kombinatorikus valószínűségi modellek' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Többesetek, ismétléses modellek és az azonos tárgyak csapdája',
    body: `Emelt szinten gyakran találkozunk több feltételt kombináló összeszámlálással:
1. **Több kategóriás urnamodell (multihipergeometrikus):** ha az urnában $K_1, K_2, K_3$ különböző színű golyó van ($K_1 + K_2 + K_3 = N$), és $n$ golyót húzunk egyszerre, akkor annak valószínűsége, hogy pontosan $k_1, k_2, k_3$ darab lesz az egyes színekből ($k_1 + k_2 + k_3 = n$):
$$
P = \\frac{\\binom{K_1}{k_1} \\cdot \\binom{K_2}{k_2} \\cdot \\binom{K_3}{k_3}}{\\binom{N}{n}}.
$$
2. **Szétosztás dobozokba (golyók rekeszekbe):** ha $n$ **különböző** golyót véletlenszerűen bedobunk $k$ dobozba (minden golyó egyenlő eséllyel bármelyikbe kerülhet), az egyenlő esélyű eseménytér mérete $|\\Omega| = k^n$!
   - **Vigyázat!** Az **ismétléses kombináció** $\\binom{n + k - 1}{n}$ ugyan megadja, hányféleképpen osztható szét $n$ egyforma golyó $k$ dobozba, de a fizikai dobálásnál ezek az eloszlások **NEM** egyenlő esélyűek! (Csak akkor használhatunk ismétléses kombinációt a nevezőben, ha a feladat szövege kifejezetten úgy szól, hogy az összes lehetséges kiosztás közül egyenlő eséllyel választunk ki egyet!)`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Klasszikus emelt szintű alkalmazás az ún. **születésnap-probléma** is: ha $n$ ember véletlenszerűen választ egyet a $365$ nap közül, akkor $|\\Omega| = 365^n$, a „mindenkinek különböző a születésnapja” esemény kedvező eseteinek száma pedig $365 \\cdot 364 \\cdots (365 - n + 1)$. Így a „legalább ketten azonos napon születtek” esemény valószínűsége komplementerrel $1 - \\frac{365 \\cdot 364 \\cdots (365 - n + 1)}{365^n}$, ami már $n = 23$ főnél meghaladja az $50\\%$-ot!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kártyakombinációknál vigyázz a többszörös számlálásra!',
    body: `Ha $52$ lapos francia kártyából $5$ lapot húzunk, és a **két pár** eseteit számoljuk: előbb a $13$ értékből **egyszerre** válasszunk ki $2$-t a két párhoz ($\\binom{13}{2}$, és NEM $13 \\cdot 12$!), majd mindkét párhoz $\\binom{4}{2}$-féleképpen színeket, végül a maradék $44$ lapból $1$ ötödik lapot:
$$
|A| = \\binom{13}{2} \\cdot \\binom{4}{2}^2 \\cdot 44.
$$
Ha $13 \\cdot 12$-vel számolnál, a „két király + két ász” esetet kétszer számolnád! Ezzel szemben **full house** (egy hármas + egy pár) esetén a két érték szerepe *különböző*, ezért ott helyes a $13 \\cdot 12$ szorzat!`,
  },

  // ── 11. Szita-formula és körasztalos, szomszédsági valószínűségek (EMELT)
  { type: 'section', levels: EMELT, title: 'Szita-formula és körasztalos, szomszédsági valószínűségek' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A szita-formula (logikai szita) valószínűségre',
    body: `Három tetszőleges $A, B, C$ esemény uniójának valószínűsége:
$$
P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(A \\cap C) - P(B \\cap C) + P(A \\cap B \\cap C).
$$
Tipikus emelt érettségi alkalmazásai:
- **Legalább egy szín kimarad** húzáskor, vagy **minden színből legyen legalább egy** (komplementer + szita-formula!).
- **Fixpontmentes permutáció (levél–boríték probléma):** $n$ megszámozott levelet véletlenszerűen teszünk $n$ borítékba. Annak valószínűsége, hogy legalább egy jó helyre kerül ($A_i$: az $i$-edik jó helyre kerül):
$$
P(A_1 \\cup \\dots \\cup A_n) = 1 - \\frac{1}{2!} + \\frac{1}{3!} - \\dots + (-1)^{n-1} \\frac{1}{n!},
$$
így annak valószínűsége, hogy **egyik sem** kerül jó helyre, $n \\ge 4$ esetén már nagyon közel van $\\frac{1}{e} \\approx 0{,}368$-hoz!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Körasztalos (ciklikus) elrendezések és szomszédsági feltételek',
    body: `Ha $n$ személyt egy **kerek asztal** körüli $n$ számozatlan székre ültetünk le véletlenszerűen:
- Az elforgatással egymásba vihető ültetéseket azonosnak tekintve az összes ciklikus elrendezés száma $(n - 1)!$.
- *(Ha a székeket számozottnak tekintjük, akkor $|\\Omega| = n!$, de a valószínűség természetesen **ugyanaz** lesz, mert az $n$-es faktor kiesik a számlálóból és a nevezőből!)*
- **Két kijelölt barát egymás mellé ül ($n \\ge 3$):**
  - *Gyors szimmetria-érvelés:* ültessük le először az első barátot bárhová! A maradék $n - 1$ szék közül pontosan **$2$** van mellette (balra és jobbra), tehát:
$$
P(\\text{egymás mellett}) = \\frac{2}{n - 1}.
$$
  - *Képlettel:* a két barátot összekötve $(n - 1)$ blokk van, ezek körbe ültetése $(n - 2)!$, a két barát belső sorrendje $2!$, így $P = \\frac{(n - 2)! \\cdot 2!}{(n - 1)!} = \\frac{2}{n - 1}$.
- **Szemben ülnek (páros $n$ esetén):** az első barát leülése után a maradék $n - 1$ szék közül pontosan **$1$** van vele szemben, tehát $P(\\text{szemben}) = \\frac{1}{n - 1}$.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Két eseményre $P(A) = 0{,}6$, $P(B) = 0{,}5$ és $P(A \\cap B) = 0{,}2$. Mennyi $P(A \\cup B)$?`,
        options: ['$0{,}8$', '$0{,}9$', '$1{,}1$', '$0{,}7$'],
        correct: 1,
        feedback: `Az összeadási tétel szerint $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0{,}6 + 0{,}5 - 0{,}2 = 0{,}9$.`,
      },
      {
        question: `Ha $P(A) = 0{,}7$ és $P(B) = 0{,}6$, mennyi lehet $P(A \\cap B)$ **legkisebb** lehetséges értéke?`,
        options: ['$0$', '$0{,}1$', '$0{,}3$', '$0{,}6$'],
        correct: 2,
        feedback: `Mivel $P(A \\cup B) \\le 1$, ezért $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) \\ge 0{,}7 + 0{,}6 - 1 = 0{,}3$.`,
      },
      {
        question: `Nyolc barát véletlenszerűen leül egy $8$ személyes kerek asztalhoz. Mennyi a valószínűsége, hogy Anna és Béla **egymás mellé** ül?`,
        options: ['$\\frac{1}{7}$', '$\\frac{2}{7}$', '$\\frac{1}{4}$', '$\\frac{2}{8}$'],
        correct: 1,
        feedback: `Anna leülése után a maradék $7$ helyből pontosan $2$ van mellette, így $P = \\frac{2}{7}$.`,
      },
      {
        question: `Egy $3$ elemű permutáció ($1, 2, 3$) véletlenszerű kiválasztásakor mennyi a valószínűsége, hogy **egyetlen szám sem** kerül a saját helyére (fixpontmentes)?`,
        options: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$'],
        correct: 1,
        feedback: `A $3! = 6$ permutációból csak $2$ fixpontmentes: $(2,3,1)$ és $(3,1,2)$, így $P = \\frac{2}{6} = \\frac{1}{3}$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Alapfogalmak:** véletlen kísérlet, elemi esemény ($\\omega$), eseménytér ($\\Omega$), biztos esemény ($P(\\Omega) = 1$), lehetetlen esemény ($P(\\emptyset) = 0$), komplementer ($P(\\overline{A}) = 1 - P(A)$).',
      '**Relatív gyakoriság:** $g_n(A) = \\frac{k}{n}$; nagy $n$ esetén a valószínűség körül stabilizálódik (nagy számok törvénye).',
      '**Klasszikus valószínűség:** $P(A) = \\frac{|A|}{|\\Omega|}$ — **csak egyenlő esélyű** elemi eseményeknél érvényes! Az azonos tárgyakat is képzeletben megkülönböztetjük.',
      '**Összeszámlálási eszközök:** $6 \\times 6$-os táblázat (két kocka: $36$ pár), fa-diagram ($k$ érme: $2^k$ ág), kombinatorika (urnamodell: $\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$; blokk-módszer sorba állításnál).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** eseménytér, relatív gyakoriság, klasszikus modell, táblázat/fa-diagram, urnamodell, számjegyes és sorba állításos feladatok, egyenlő esélyűség csapdája, szimmetria-érvelés.',
      '**Kolmogorov-axiómák és következmények:** $P(A) \\ge 0$, $P(\\Omega) = 1$, diszjunkt additivitás $\\implies 0 \\le P(A) \\le 1$, $P(\\emptyset) = 0$, monotonitás, összeadási tétel $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ és De Morgan-szabályok.',
      '**Összetett kombinatorika és szita-formula:** többkategóriás urnamodell, kártyakombinációk (többszörös számlálás elkerülése), $3$ eseményes szita-formula, fixpontmentes permutációk.',
      '**Körasztalos elrendezések:** $n$ fő körbe ültetése $(n - 1)!$-féleképpen; két kijelölt fő egymás mellett ülésének valószínűsége $\\frac{2}{n - 1}$, szemben ülésüké (páros $n$-re) $\\frac{1}{n - 1}$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 OH-pontozású érettségi mintafeladatot!',
  },
];
