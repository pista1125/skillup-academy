import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdditionRuleVennFigure,
  BayesMedicalTestFigure,
  ComplementVennFigure,
  ConditionalRestrictionFigure,
  DisjointVsOverlapFigure,
  IndependentTreeFigure,
  SeriesParallelSystemFigure,
  TotalProbabilityTreeFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.2 Események, komplementer, függetlenség – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const esemenyekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Az **eseményalgebra, a komplementer esemény és a független események** a középszintű érettségi valószínűségszámítási feladatainak legfontosabb eszközei. Szinte minden évben megjelenik a **„legalább egy”** típusú feladat (amelyet az ellentett eseményen keresztül egyetlen sorban meg lehet oldani), valamint az **egymást kizáró** és **független események** felismerése és valószínűségének kiszámítása fa-diagrammal vagy szorzási szabállyal.`,
    typicalTasks: [
      'Háromszor dobunk szabályos dobókockával. Mennyi a valószínűsége, hogy legalább egyszer dobunk hatost?',
      'Két játékos egymástól függetlenül dob kosárra $0{,}7$ és $0{,}6$ találati valószínűséggel. Mennyi az esélye, hogy mindkettő talál, illetve hogy pontosan egyikük?',
      'Egy dobozban $4$ piros, $3$ kék és $5$ zöld golyó van. Mennyi a valószínűsége, hogy egy véletlenszerűen kihúzott golyó piros vagy kék?',
      'Egy riasztórendszer két egymástól független érzékelőből áll ($0{,}9$ és $0{,}8$ megbízhatósággal). Mennyi a valószínűsége, hogy a rendszer legalább egyik érzékelője jelez?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű eszközökön túl kiemelt hangsúlyt kap az **események összege és szorzata** (beleértve a három eseményre vonatkozó szitaformulát), a **feltételes valószínűség** definíciója és a **szorzási tétel** ($P(A \\cap B) = P(B) \\cdot P(A \\mid B)$), a **teljes valószínűség tétele**, valamint a **Bayes-tétel** (gyártósoros selejt, orvosi szűrőtesztek, visszakövetkeztetés). Az emelt II. részben a függetlenség pontos igazolása és a kizárástól való megkülönböztetése is rendszeres elvárás.`,
    typicalTasks: [
      'Adott $P(A) = 0{,}6$, $P(B) = 0{,}5$ és $P(A \\cup B) = 0{,}8$. Számítsd ki $P(A \\cap B)$, $P(A \\mid B)$ értékét, és döntsd el, függetlenek-e az események!',
      'Két gép termel egy üzemben ($60\\%$ és $40\\%$ arányban), selejtarányuk $2\\%$ és $5\\%$. Ha egy véletlenül kiválasztott termék selejtes, mennyi a valószínűsége, hogy a második gép gyártotta?',
      'Egy visszatevés nélküli húzásnál számítsd ki a feltételes valószínűségeket, és állítsd fel a többlépcsős fa-diagramot!',
      'Egy ritka betegség ($2\\%$ előfordulás) szűrőtesztjének érzékenysége $95\\%$, álpozitív aránya $5\\%$. Ha a teszt pozitív, mennyi a valószínűsége, hogy a páciens valóban beteg?',
    ],
  },
  {
    type: 'text',
    body: `A valószínűségszámításban az egyes kísérletek lehetséges kimeneteleit a **halmazelmélet** nyelvén írjuk le: a teljes eseménytér ($\\Omega$) az alaphalmaz, az **események** pedig ennek részhalmazai ($A, B \\subseteq \\Omega$). Emiatt a halmazműveletek — komplementer, unió, metszet, különbség — közvetlenül lefordíthatók a mindennapi „nem”, „vagy”, „és” logikai kapcsolatokra.`,
  },

  // ── 1. Eseményalgebra és műveletek eseményekkel ──────────────
  { type: 'section', title: 'Eseményalgebra és műveletek eseményekkel' },
  {
    type: 'definition',
    term: 'Eseményalgebrai alapműveletek',
    body: `Legyen $\\Omega$ egy véletlen kísérlet eseménytere, és $A, B \\subseteq \\Omega$ két tetszőleges esemény.
- **Ellentett (komplementer) esemény ($\\overline{A}$):** akkor következik be, ha $A$ **nem** következik be ($\\overline{A} = \\Omega \\setminus A$).
- **Események összege / uniója ($A \\cup B$ vagy $A + B$):** akkor következik be, ha $A$ **vagy** $B$ (vagy mindkettő, azaz **legalább az egyik**) bekövetkezik.
- **Események szorzata / metszete ($A \\cap B$ vagy $AB$):** akkor következik be, ha $A$ **és** $B$ **egyszerre** bekövetkezik.
- **Események különbsége ($A \\setminus B = A \\cap \\overline{B}$):** akkor következik be, ha $A$ bekövetkezik, de $B$ **nem**.
- **Biztos esemény ($\\Omega$):** mindig bekövetkezik, $P(\\Omega) = 1$. **Lehetetlen esemény ($\\emptyset$):** soha nem következik be, $P(\\emptyset) = 0$.`,
  },
  {
    type: 'rule',
    title: 'Szótár a magyar szövegből eseményalgebrába',
    body: `A szöveges érettségi feladatok kulcskifejezéseit így fordíthatod le pontosan halmazműveletekre:

| Magyar megfogalmazás | Eseményalgebrai jelölés | Jelentés |
| :--- | :---: | :--- |
| $A$ nem következik be | $\\overline{A}$ | Komplementer |
| $A$ és $B$ is bekövetkezik (mindkettő) | $A \\cap B$ | Metszet (szorzat) |
| Legalább egyikük bekövetkezik ($A$ vagy $B$) | $A \\cup B$ | Unió (összeg) |
| Csak $A$ következik be ($B$ nem) | $A \\setminus B = A \\cap \\overline{B}$ | Különbség |
| Pontosan az egyik következik be | $(A \\cap \\overline{B}) \\cup (\\overline{A} \\cap B)$ | Szimmetrikus differencia |
| Egyik sem következik be | $\\overline{A} \\cap \\overline{B} = \\overline{A \\cup B}$ | De Morgan-azonosság |`,
  },
  {
    type: 'tip',
    title: 'De Morgan-törvények a valószínűségszámításban',
    body: `Két nagyon hasznos azonosság, amely rengeteg feladatot lerövidít:
- **Egyik sem következik be:** $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ (a „legalább egy” ellentettje az „egyik sem”).
- **Nem mindkettő következik be:** $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$ (a „mindkettő” ellentettje a „legalább az egyik nem”).`,
  },

  // ── 2. Ellentett esemény és „legalább egy” típusú feladatok ──
  { type: 'section', title: 'Ellentett esemény és „legalább egy” típusú feladatok' },
  {
    type: 'rule',
    title: 'Az ellentett (komplementer) esemény valószínűsége',
    body: `Bármely $A$ esemény és ellentettje ($\\overline{A}$) egymást kizárja és együtt kiadja a teljes eseményteret, ezért valószínűségeik összege mindig $1$:
$$
P(A) + P(\\overline{A}) = 1 \\quad \\Longleftrightarrow \\quad P(\\overline{A}) = 1 - P(A) \\quad \\text{és} \\quad P(A) = 1 - P(\\overline{A}).
$$
**Mikor alkalmazd?** Ha $A$ sok esetből áll (pl. „legalább egy”, „legfeljebb $4$”, „nem mind azonos”), míg az ellentettje $\\overline{A}$ egyetlen egyszerű eset!`,
  },
  {
    type: 'figure',
    figure: <ComplementVennFigure maxWidth={480} />,
    caption: 'Az A esemény és komplementere (Ā) együtt kitölti a teljes Ω eseményteret; a „legalább egy” ellentettje mindig az „egy sem”.',
  },
  {
    type: 'rule',
    title: 'A „legalább egy” típusú feladatok megoldási receptje',
    body: `Ha $n$ független kísérletet végzünk, és mindegyikben $p$ a siker valószínűsége (így $1 - p$ a sikertelenségé), akkor:
$$
P(\\text{legalább egy siker}) = 1 - P(\\text{egy siker sem}) = 1 - (1 - p)^n.
$$
**Klasszikus példa:** $3$ kockadobásból legalább egy hatos:
$$
P(\\text{legalább egy hatos}) = 1 - P(\\text{egy hatos sem}) = 1 - \\left(\\frac{5}{6}\\right)^3 = 1 - \\frac{125}{216} = \\frac{91}{216} \\approx 42{,}1\\%.
$$`,
  },
  {
    type: 'tip',
    title: 'Vigyázz a „legalább egy” ellentettjére!',
    body: `A **„legalább egy”** ($\\ge 1$) ellentettje **SOHA NEM** a „legfeljebb egy” ($\\le 1$), hanem szigorúan a **„nulla darab” (egy sem)**! Hasonlóan:
- „legalább kettő” ($\\ge 2$) ellentettje: **„nulla vagy egy”** (legfeljebb egy, $\\le 1$);
- „mindenki eltalálja” ellentettje: **„legalább egyvalaki elhibázza”** (nem pedig „senki sem találja el”).`,
  },

  // ── 3. Egymást kizáró események és teljes eseményrendszer ─────
  { type: 'section', title: 'Egymást kizáró események és teljes eseményrendszer' },
  {
    type: 'definition',
    term: 'Egymást kizáró (diszjunkt) események és teljes eseményrendszer',
    body: `- Két eseményt **egymást kizárónak (diszjunktnak)** nevezünk, ha egyszerre nem következhetnek be, vagyis metszetük a lehetetlen esemény: $A \\cap B = \\emptyset$.
- A $B_1, B_2, \\dots, B_n$ események **teljes eseményrendszert** alkotnak, ha **páronként kizárják egymást** ($B_i \\cap B_j = \\emptyset$, ha $i \\ne j$), és **uniójuk a biztos esemény** ($B_1 \\cup B_2 \\cup \\dots \\cup B_n = \\Omega$).`,
  },
  {
    type: 'rule',
    title: 'Összeadási szabály egymást kizáró eseményekre',
    body: `Ha $A$ és $B$ egymást kizáró események ($A \\cap B = \\emptyset$), akkor összegük valószínűsége egyszerűen a valószínűségek összege:
$$
P(A \\cup B) = P(A) + P(B).
$$
Általánosabban, ha $B_1, B_2, \\dots, B_n$ páronként egymást kizáró események, akkor:
$$
P(B_1 \\cup B_2 \\cup \\dots \\cup B_n) = P(B_1) + P(B_2) + \\dots + P(B_n).
$$
Teljes eseményrendszer esetén ez az összeg pontosan **$1$**: $\\sum_{i=1}^{n} P(B_i) = 1$.`,
  },
  {
    type: 'figure',
    figure: <DisjointVsOverlapFigure maxWidth={480} />,
    caption: 'Balra: egymást kizáró eseményeknél nincs közös rész, így P(A ∪ B) = P(A) + P(B). Jobbra: átfedésnél a metszetet egyszer le kell vonni.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy szabályos dobókockával dobunk kétszer. Mennyi a valószínűsége, hogy **legalább egyszer** dobunk $6$-ost?`,
        options: ['$\\frac{1}{3}$', '$\\frac{11}{36}$', '$\\frac{25}{36}$', '$\\frac{1}{36}$'],
        correct: 1,
        feedback: `Komplementerrel: $P(\\text{legalább egy } 6) = 1 - \\left(\\frac{5}{6}\\right)^2 = 1 - \\frac{25}{36} = \\frac{11}{36}$.`,
      },
      {
        question: `Egy dobozban $5$ piros, $3$ kék és $2$ zöld golyó van. Egyet húzunk. Mennyi a valószínűsége, hogy piros **vagy** zöld golyót húzunk?`,
        options: ['$0{,}5$', '$0{,}6$', '$0{,}7$', '$0{,}1$'],
        correct: 2,
        feedback: `A „piros” és a „zöld” események kizárják egymást, ezért $P(\\text{piros} \\cup \\text{zöld}) = \\frac{5}{10} + \\frac{2}{10} = \\frac{7}{10} = 0{,}7$.`,
      },
      {
        question: `Mi a „három lövésből **legalább kettő** talál” esemény ellentettje?`,
        options: [
          'Egy lövés sem talál',
          'Legfeljebb egy lövés talál (azaz $0$ vagy $1$ találat)',
          'Pontosan egy lövés talál',
          'Mindhárom lövés elhibázza',
        ],
        correct: 1,
        feedback: `A $\\ge 2$ tagadása a $< 2$, egész számokra tehát $\\le 1$ ($0$ vagy $1$ találat).`,
      },
    ],
  },

  // ── 4. Független események és szorzási szabályuk ─────────────
  { type: 'section', title: 'Független események és szorzási szabályuk' },
  {
    type: 'definition',
    term: 'Független események',
    body: `Két eseményt, $A$-t és $B$-t **(sztochasztikusan) függetlennek** nevezünk, ha egyszerre való bekövetkezésük valószínűsége megegyezik valószínűségeik szorzatával:
$$
P(A \\cap B) = P(A) \\cdot P(B).
$$
Szemléletesen: az egyik esemény bekövetkezése (vagy elmaradása) **nem befolyásolja** a másik esemény bekövetkezésének valószínűségét.`,
  },
  {
    type: 'rule',
    title: 'Független események szorzási szabálya és fa-diagramja',
    body: `Ha $A$ és $B$ függetlenek, akkor a komplementereikkel képzett párok ($A$ és $\\overline{B}$, $\\overline{A}$ és $B$, valamint $\\overline{A}$ és $\\overline{B}$) szintén függetlenek!
- Mindkettő bekövetkezik: $P(A \\cap B) = P(A) \\cdot P(B)$.
- Csak $A$ következik be: $P(A \\cap \\overline{B}) = P(A) \\cdot (1 - P(B))$.
- Egyik sem következik be: $P(\\overline{A} \\cap \\overline{B}) = (1 - P(A)) \\cdot (1 - P(B))$.
- **Többlépéses fa-diagram szabálya:** egy adott útvonal valószínűségét az **ágakon lévő számok szorzatával** kapjuk, több kedvező útvonal együttes valószínűségét pedig ezek **összegével**.`,
  },
  {
    type: 'figure',
    figure: <IndependentTreeFigure maxWidth={480} />,
    caption: 'Két független lövés fa-diagramja: a második szint ágvalószínűségei (0,6 és 0,4) nem függnek az első lövés kimenetelétől.',
  },
  {
    type: 'tip',
    title: 'Mikor feltételezhetsz függetlenséget érettségin?',
    body: `Fizikailag elválasztott kísérleteknél (pl. két különböző dobókocka dobása, pénzérme egymást követő feldobásai, **visszatevéses** húzás, különálló gépek vagy játékosok teljesítménye) a függetlenség természetes. **Visszatevés nélküli** húzásnál viszont az események **nem függetlenek**, mert az első húzás megváltoztatja a maradék összetételét!`,
  },

  // ── 5. Sorba és párhuzamosan kapcsolt rendszerek megbízhatósága
  { type: 'section', title: 'Sorba és párhuzamosan kapcsolt rendszerek megbízhatósága' },
  {
    type: 'rule',
    title: 'Soros és párhuzamos rendszerek valószínűsége',
    body: `Tegyük fel, hogy egy rendszer alkatrészei egymástól **függetlenül** működnek $p_1, p_2, \\dots, p_n$ valószínűséggel (és $q_i = 1 - p_i$ valószínűséggel hibásodnak meg):
1. **Soros kapcsolás:** a rendszer akkor működik, ha **minden** alkatrész működik ($A_1 \\cap A_2 \\cap \\dots \\cap A_n$):
$$
P(\\text{soros rendszer működik}) = p_1 \\cdot p_2 \\cdot \\dots \\cdot p_n.
$$
2. **Párhuzamos (tartalékolt) kapcsolás:** a rendszer akkor működik, ha **legalább egy** alkatrész működik ($A_1 \\cup A_2 \\cup \\dots \\cup A_n$). A komplementer elvvel:
$$
P(\\text{párhuzamos rendszer működik}) = 1 - (1 - p_1)(1 - p_2)\\cdots(1 - p_n).
$$`,
  },
  {
    type: 'figure',
    figure: <SeriesParallelSystemFigure maxWidth={480} />,
    caption: 'Soros kapcsolásnál a megbízhatóság csökken (szorzat), párhuzamos tartalékolásnál nő (1 mínusz az együttes hiba valószínűsége).',
  },
  {
    type: 'tip',
    title: 'Összetett kapcsolások bontása blokkokra',
    body: `Ha egy kapcsolásban soros és párhuzamos ágak keverednek, haladj **belülről kifelé**: számítsd ki először egy-egy párhuzamos (vagy soros) részblokk megbízhatóságát, helyettesítsd be egyetlen „szuperalkatrész” valószínűségével, majd kapcsold össze a többi blokkal!`,
  },

  // ── 6. Az általános összeadási tétel ─────────────────────────
  { type: 'section', title: 'Az általános összeadási tétel' },
  {
    type: 'rule',
    title: 'Két tetszőleges esemény összegének valószínűsége',
    body: `Ha $A$ és $B$ **nem feltétlenül** zárják ki egymást, akkor $P(A) + P(B)$ a közös $A \\cap B$ részt kétszer számolja bele, ezért egyszer le kell vonnunk:
$$
P(A \\cup B) = P(A) + P(B) - P(A \\cap B).
$$
Ebből átrendezéssel azonnal megkapjuk a metszet valószínűségét is:
$$
P(A \\cap B) = P(A) + P(B) - P(A \\cup B).
$$
További hasznos összefüggések a Venn-diagram négy diszjunkt részéhez:
- Csak $A$: $P(A \\setminus B) = P(A) - P(A \\cap B)$,
- Csak $B$: $P(B \\setminus A) = P(B) - P(A \\cap B)$,
- Egyik sem: $P(\\overline{A} \\cap \\overline{B}) = 1 - P(A \\cup B)$.`,
  },
  {
    type: 'figure',
    figure: <AdditionRuleVennFigure maxWidth={480} />,
    caption: 'Az általános összeadási tétel: P(A ∪ B) = 0,50 + 0,40 − 0,15 = 0,75. A négy diszjunkt tartomány összege pontosan 1.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két független esemény valószínűsége $P(A) = 0{,}5$ és $P(B) = 0{,}4$. Mennyi $P(A \\cup B)$?`,
        options: ['$0{,}9$', '$0{,}7$', '$0{,}2$', '$0{,}8$'],
        correct: 1,
        feedback: `Függetlenség miatt $P(A \\cap B) = 0{,}5 \\cdot 0{,}4 = 0{,}2$, így $P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7$.`,
      },
      {
        question: `Két független, egymással **párhuzamosan** kapcsolt biztonsági szenzor $0{,}9$ és $0{,}8$ valószínűséggel működik. Mennyi a valószínűsége, hogy a rendszer működik (legalább egyik jelez)?`,
        options: ['$0{,}72$', '$0{,}85$', '$0{,}98$', '$0{,}92$'],
        correct: 2,
        feedback: `A rendszer csak akkor hibásodik meg, ha mindkettő elromlik: $0{,}1 \\cdot 0{,}2 = 0{,}02$, így $P(\\text{működik}) = 1 - 0{,}02 = 0{,}98$.`,
      },
      {
        question: `Tudjuk, hogy $P(A) = 0{,}6$, $P(B) = 0{,}5$ és $P(A \\cup B) = 0{,}85$. Mennyi a valószínűsége, hogy **csak $A$** következik be ($B$ nem)?`,
        options: ['$0{,}25$', '$0{,}35$', '$0{,}15$', '$0{,}50$'],
        correct: 1,
        feedback: `Először $P(A \\cap B) = 0{,}6 + 0{,}5 - 0{,}85 = 0{,}25$, majd $P(A \\setminus B) = P(A) - P(A \\cap B) = 0{,}6 - 0{,}25 = 0{,}35$.`,
      },
    ],
  },

  // ── 7. Feltételes valószínűség definíciója és a szorzási tétel (EMELT)
  { type: 'section', levels: EMELT, title: 'Feltételes valószínűség definíciója és a szorzási tétel' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Feltételes valószínűség',
    body: `Legyen $A$ és $B$ két esemény, ahol $P(B) > 0$. Az $A$ esemény **$B$-re vonatkozó feltételes valószínűségét** (vagyis annak valószínűségét, hogy $A$ bekövetkezik, feltéve, hogy $B$ már bekövetkezett) a következő hányados definiálja:
$$
P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}.
$$
Szemléletesen: a $B$ feltétel ismerete **leszűkíti az eseményteret** $\\Omega$-ról $B$-re, és azt vizsgáljuk, hogy $B$-nek mekkora részét teszi ki az $A \\cap B$ metszet.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ConditionalRestrictionFigure maxWidth={480} />,
    caption: 'A B feltétel bekövetkezése leszűkíti az eseményteret B-re; a nevezőbe mindig a feltétel valószínűsége, P(B) kerül.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A valószínűségek szorzási tétele',
    body: `A feltételes valószínűség definícióját átszorozva kapjuk a **szorzási tételt**, amely tetszőleges (nem feltétlenül független!) $A$ és $B$ eseményekre érvényes:
$$
P(A \\cap B) = P(B) \\cdot P(A \\mid B) = P(A) \\cdot P(B \\mid A).
$$
Három eseményre kiterjesztve (láncolt szorzás):
$$
P(A \\cap B \\cap C) = P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A \\cap B).
$$
Ez adja a **visszatevés nélküli** húzások és a többlépcsős fa-diagramok matematikai alapját!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne keverd össze P(A | B)-t és P(B | A)-t!',
    body: `A függőleges vonal **jobb oldalán** mindig az **ismert feltétel** áll (amivel osztunk), a **bal oldalán** pedig a **kérdezett esemény**!
Például: „ha a kihúzott lap piros, mennyi a valószínűsége, hogy ász?” → $P(\\text{ász} \\mid \\text{piros})$, míg „ha ász, mennyi az esélye, hogy piros?” → $P(\\text{piros} \\mid \\text{ász})$. A kettő általában teljesen eltérő!`,
  },

  // ── 8. Függetlenség és kizárás megkülönböztetése (EMELT) ──────
  { type: 'section', levels: EMELT, title: 'Függetlenség és kizárás megkülönböztetése' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Függetlenség ellenőrzése és viszonya a kizáráshoz',
    body: `Pozitív valószínűségű $A$ és $B$ események ($P(A) > 0, P(B) > 0$) esetén a függetlenség három ekvivalens módon ellenőrizhető:
$$
P(A \\cap B) = P(A) \\cdot P(B) \\iff P(A \\mid B) = P(A) \\iff P(B \\mid A) = P(B).
$$
**Fontos ellentét a kizárással:**

| Tulajdonság | Egymást kizáró ($A \\cap B = \\emptyset$) | Független ($P(A \\cap B) = P(A)P(B)$) |
| :--- | :--- | :--- |
| Metszet valószínűsége | $P(A \\cap B) = 0$ | $P(A \\cap B) = P(A) \\cdot P(B) > 0$ |
| Feltételes valószínűség | $P(A \\mid B) = 0$ (ha $B$ teljesül, $A$ biztosan nem!) | $P(A \\mid B) = P(A)$ ($B$ nem változtat $A$ esélyén) |
| Lehetnek egyszerre? | **Nem**, hacsak valamelyik valószínűsége nem $0$! | Pozitív valószínűségű kizáró események **erősen függenek** egymástól! |`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Páronkénti és teljes függetlenség három eseménynél',
    body: `Három esemény ($A, B, C$) akkor **teljesen független**, ha nemcsak páronként teljesül $P(A \\cap B) = P(A)P(B)$, $P(A \\cap C) = P(A)P(C)$, $P(B \\cap C) = P(B)P(C)$, hanem a hármas metszetre is igaz:
$$
P(A \\cap B \\cap C) = P(A) \\cdot P(B) \\cdot P(C).
$$
A páronkénti függetlenség önmagában még nem garantálja a teljes függetlenséget!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Ha $P(A) = 0{,}4$, $P(B) = 0{,}5$ és $P(A \\cap B) = 0{,}15$, mennyi $P(A \\mid B)$?`,
        options: ['$0{,}30$', '$0{,}375$', '$0{,}20$', '$0{,}75$'],
        correct: 0,
        feedback: `$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}15}{0{,}5} = 0{,}30$.`,
      },
      {
        question: `Két esemény valószínűsége $P(A) = 0{,}3$ és $P(B) = 0{,}4$, és tudjuk, hogy egymást **kizáró** események. Függetlenek-e?`,
        options: [
          'Igen, mert nincs közös elemük',
          'Nem, mert $P(A \\cap B) = 0 \\ne 0{,}3 \\cdot 0{,}4 = 0{,}12$',
          'Csak akkor, ha $P(A \\cup B) = 1$',
          'Az adatokból nem dönthető el',
        ],
        correct: 1,
        feedback: `Pozitív valószínűségű egymást kizáró események sosem függetlenek: $0 \\ne 0{,}12$.`,
      },
      {
        question: `Egy dobozban $4$ fehér és $6$ fekete golyó van. Visszatevés nélkül húzunk kettőt. Mennyi a valószínűsége, hogy mindkettő fehér?`,
        options: ['$\\frac{4}{25}$', '$\\frac{2}{15}$', '$\\frac{1}{5}$', '$\\frac{16}{90}$'],
        correct: 1,
        feedback: `Szorzási tétellel: $P(F_1 \\cap F_2) = P(F_1) \\cdot P(F_2 \\mid F_1) = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$.`,
      },
    ],
  },

  // ── 9. A teljes valószínűség tétele (EMELT) ──────────────────
  { type: 'section', levels: EMELT, title: 'A teljes valószínűség tétele' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A teljes valószínűség tétele',
    body: `Legyen $B_1, B_2, \\dots, B_n$ egy **teljes eseményrendszer** (páronként kizáró események, amelyek uniója $\\Omega$, és $P(B_i) > 0$). Ekkor bármely $A$ esemény valószínűsége kiszámítható a feltételes valószínűségek súlyozott összegeként:
$$
P(A) = P(B_1) \\cdot P(A \\mid B_1) + P(B_2) \\cdot P(A \\mid B_2) + \\dots + P(B_n) \\cdot P(A \\mid B_n) = \\sum_{i=1}^{n} P(B_i) \\cdot P(A \\mid B_i).
$$
Fa-diagramon ez egyszerűen annyit jelent, hogy **összeadjuk az összes $A$-hoz vezető ág valószínűségét**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TotalProbabilityTreeFigure maxWidth={480} />,
    caption: 'A teljes valószínűség tétele fa-diagramon: az S (selejt) eseményhez vezető két ág valószínűségét összeadjuk (0,012 + 0,020 = 0,032).',
  },

  // ── 10. Bayes-tétel és diagnosztikai tesztek elemzése (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Bayes-tétel és diagnosztikai tesztek elemzése' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Bayes-tétel (visszakövetkeztetés az okra)',
    body: `Ha a $B_1, B_2, \\dots, B_n$ teljes eseményrendszer mellett megfigyeltük az $A$ esemény bekövetkezését ($P(A) > 0$), akkor annak a valószínűsége, hogy az $A$ eredmény a $B_k$ „okból” származott:
$$
P(B_k \\mid A) = \\frac{P(B_k \\cap A)}{P(A)} = \\frac{P(B_k) \\cdot P(A \\mid B_k)}{\\sum_{i=1}^{n} P(B_i) \\cdot P(A \\mid B_i)}.
$$
**Szemléletesen:** a kedvező ($B_k$-n át $A$-ba vezető) ág valószínűségét elosztjuk az **összes** $A$-ba vezető ág valószínűségének összegével!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BayesMedicalTestFigure maxWidth={480} />,
    caption: 'Orvosi szűrés 1000 főn: a 68 pozitív tesztből csak 19 valóban beteg, így P(Beteg | Pozitív) = 19/68 ≈ 27,9%.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Az „1000 fős minta” módszer Bayes-feladatokhoz',
    body: `Ha nem szereted a hosszú törteket, képzelj el egy **$1000$** (vagy $10\\,000$) fős mintát, és töltsd ki a $2 \\times 2$-es **kontingenciatáblázatot** egész darabszámokkal! Ezután a Bayes-valószínűség egyszerűen egyetlen osztás a megfelelő oszlopból — és az érettségin is teljes értékű, átlátható megoldás!`,
  },

  // ── 11. Három esemény összeadási tétele és összetett eseményalgebra (EMELT)
  { type: 'section', levels: EMELT, title: 'Három esemény összeadási tétele és összetett eseményalgebra' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szitaformula három eseményre',
    body: `Három tetszőleges $A, B, C$ esemény uniójának valószínűsége:
$$
P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(A \\cap C) - P(B \\cap C) + P(A \\cap B \\cap C).
$$
Az előjelek váltakoznak: egyesével **hozzáadjuk**, kettesével **levonjuk**, a hármas metszetet pedig újra **hozzáadjuk** (különben az utolsót háromszor adtuk volna hozzá és háromszor vontuk volna le).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Összetett eseményalgebrai egyenletek megoldása',
    body: `Ha $P(A)$, $P(B)$, $P(A \\cup B)$, $P(A \\cap B)$ és feltételes valószínűségek keverednek egy feladatban, rajzolj **Venn-diagramot** a négy diszjunkt mezővel ($x = P(A \\cap B)$, $a = P(A \\setminus B)$, $b = P(B \\setminus A)$, $c = P(\\overline{A \\cup B})$)! Így minden kérdés egyszerű egyenletrendszerré válik, és azonnal látod az összes összefüggést.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Két doboz közül véletlenszerűen ($\\frac{1}{2}$–$\\frac{1}{2}$ eséllyel) választunk egyet, majd húzunk belőle egy golyót. Az elsőben $3$ piros és $1$ fehér, a másodikban $1$ piros és $3$ fehér golyó van. Mennyi a valószínűsége, hogy pirosat húzunk?`,
        options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$\\frac{3}{8}$'],
        correct: 1,
        feedback: `Teljes valószínűség: $P(\\text{piros}) = \\frac{1}{2} \\cdot \\frac{3}{4} + \\frac{1}{2} \\cdot \\frac{1}{4} = \\frac{3}{8} + \\frac{1}{8} = \\frac{1}{2}$.`,
      },
      {
        question: `Az előző feladatban **piros** golyót húztunk. Mennyi a valószínűsége, hogy az **első** dobozból húztuk?`,
        options: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$', '$\\frac{3}{8}$'],
        correct: 2,
        feedback: `Bayes-tétellel: $P(D_1 \\mid \\text{piros}) = \\frac{\\frac{1}{2} \\cdot \\frac{3}{4}}{\\frac{1}{2}} = \\frac{3/8}{4/8} = \\frac{3}{4}$.`,
      },
      {
        question: `Három eseményre $P(A) = P(B) = P(C) = 0{,}4$, páronkénti metszeteik egyaránt $0{,}15$, hármas metszetük $0{,}05$. Mennyi $P(A \\cup B \\cup C)$?`,
        options: ['$0{,}75$', '$0{,}80$', '$0{,}85$', '$0{,}90$'],
        correct: 1,
        feedback: `Szitaformulával: $3 \\cdot 0{,}4 - 3 \\cdot 0{,}15 + 0{,}05 = 1{,}2 - 0{,}45 + 0{,}05 = 0{,}80$.`,
      },
      {
        question: `Tudjuk, hogy $P(A \\mid B) = 0{,}6$, $P(B) = 0{,}5$ és $P(A) = 0{,}4$. Mennyi $P(B \\mid A)$?`,
        options: ['$0{,}30$', '$0{,}48$', '$0{,}75$', '$0{,}60$'],
        correct: 2,
        feedback: `Először $P(A \\cap B) = P(B) \\cdot P(A \\mid B) = 0{,}5 \\cdot 0{,}6 = 0{,}30$, majd $P(B \\mid A) = \\frac{0{,}30}{0{,}4} = 0{,}75$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Komplementer esemény:** $P(\\overline{A}) = 1 - P(A)$. A „legalább egy” típusú feladatoknál mindig az ellentettet („egy sem”) számítsd ki: $P(\\ge 1) = 1 - P(= 0)$.',
      '**Egymást kizáró (diszjunkt) események:** $A \\cap B = \\emptyset \\implies P(A \\cup B) = P(A) + P(B)$. Átfedő eseményeknél: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
      '**Független események:** $P(A \\cap B) = P(A) \\cdot P(B)$; fa-diagramon az ágak mentén szorzunk, a kedvező útvonalakat összeadjuk.',
      '**Rendszerek megbízhatósága:** soros kapcsolásnál $p_1 \\cdot p_2$, párhuzamos kapcsolásnál $1 - (1 - p_1)(1 - p_2)$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Eseményalgebra és szitaformula:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$; három eseményre $P(A \\cup B \\cup C) = \\sum P(A_i) - \\sum P(A_i \\cap A_j) + P(A \\cap B \\cap C)$; De Morgan: $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$.',
      '**Feltételes valószínűség és szorzási tétel:** $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$), innen $P(A \\cap B) = P(B) \\cdot P(A \\mid B)$.',
      '**Függetlenség vs. kizárás:** függetlenség $\\iff P(A \\cap B) = P(A)P(B) \\iff P(A \\mid B) = P(A)$. Pozitív valószínűségű egymást kizáró események soha nem függetlenek!',
      '**Teljes valószínűség és Bayes-tétel:** $P(A) = \\sum P(B_i) P(A \\mid B_i)$, valamint $P(B_k \\mid A) = \\frac{P(B_k) P(A \\mid B_k)}{P(A)}$. Kontingenciatáblázattal ($1000$ fős minta) villámgyorsan ellenőrizhető!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
