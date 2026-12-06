import type { ExamType, LessonBlock } from '../../../types';
import {
  ProbabilityScale,
  ProbabilityTree,
  SpinnerWheel,
  TwoDiceGrid,
  UrnMarbleBox,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Véletlen kísérlet és kimenetelek:** az összes lehetséges eredmény alkotja az eseményteret ($n$ eset); a vizsgált **esemény** ezek közül a kedvező kimenetelek ($k$ eset) csoportja.`,
  `**Valószínűségi skála ($0$-tól $1$-ig):** a lehetetlen esemény valószínűsége $0$ ($0\\%$), a biztos eseményé $1$ ($100\\%$), a fele-fele esélyűé $\\frac{1}{2} = 0{,}5 = 50\\%$. Minden valószínűség $0 \\le P(A) \\le 1$.`,
  `**Esélyek összehasonlítása:** nem elég a kedvező golyók darabszámát nézni — mindig az **arányt** (törtet vagy százalékot) kell összehasonlítani!`,
  `**Relatív gyakoriság:** ha egy kísérletet $N$-szer elvégzünk, és $A$ esemény $k$-szor következik be, akkor a relatív gyakoriság $\\frac{k}{N}$. Sok kísérletnél ez egyre közelebb kerül az elméleti valószínűséghez.`,
  `**Klasszikus valószínűség (egyenlő esélyű kimeneteleknél):** $P(A) = \\frac{\\text{kedvező esetek száma}}{\\text{összes eset száma}} = \\frac{k}{n}$. A törtet érdemes egyszerűsíteni, és gyakran tizedes törtként vagy százalékban is kérik.`,
  `**Ellentett esemény:** $P(\\bar{A}) = 1 - P(A)$. Ha a „nem piros” vagy a „nem $6$-os” esélyét keressük, egyszerűbb kivonni $1$-ből a piros vagy a $6$-os valószínűségét.`,
  `**Igazságos játék:** akkor igazságos egy játék, ha mindkét játékosnak **pontosan ugyanakkora** a nyerési esélye ($P(\\text{A nyer}) = P(\\text{B nyer})$).`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**„Legalább egy…” trükk:** a „legalább egy hatos” vagy „legalább egy fej” ellentettje a „**semelyik sem**” (egyáltalán nincs hatos / csupa írás). Sokszor sokkal gyorsabb: $P(\\text{legalább egy}) = 1 - P(\\text{egy sem})$.`,
  `**Két dobókocka ($36$ eset!):** a két kockát megkülönböztetjük ($6 \\times 6$-os táblázat, $36$ egyenlő esélyű pár). A dobások összege $2$-től $12$-ig $11$-féle lehet, de **nem egyenlő esélyűek** (a $7$-es $6$-féleképp, a $2$-es csak $1$-féleképp jöhet ki).`,
  `**Fadiagram szabályai:** egy útvonal mentén **szorozzuk** az éleken álló valószínűségeket, a több kedvező útvonal valószínűségét pedig **összeadjuk**.`,
  `**Visszatevéses vs. visszatevés nélküli húzás:** visszatevéskor a 2. lépésben nem változnak az arányok; visszatevés nélkül a dobozban eggyel kevesebb golyó marad ($n - 1$), és a kihúzott színből is eggyel kevesebb van!`,
  `**Összeszámlálással kombinálva:** a szorzási szabállyal (1.3-as altéma) számoljuk ki az összes esetet ($n$) és a kedvező eseteket ($k$), majd elosztjuk őket: $P(A) = \\frac{k}{n}$.`,
];

/**
 * 11.4 Valószínűség: esély, gyakoriság, klasszikus valószínűség – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const valoszinusegTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a **valószínűség** az 1.2-es altéma „biztos – lehetséges – lehetetlen” gondolatát viszi tovább számok nyelvére. Megtanulod összehasonlítani, két doboz vagy két szerencsekerék közül **melyik ad nagyobb esélyt**, hogyan függ össze a kísérleti **gyakoriság** az elméleti eséllyel, és hogyan számold ki pontosan a valószínűséget dobókockával, érmével vagy golyóhúzással.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a **klasszikus valószínűség** ($P(A) = \\frac{k}{n}$) gyakran összekapcsolódik a százalékszámítással, a relatív gyakorisággal és az **összeszámlálással**. Ebben a leckében az alapoktól eljutsz a **két dobókocka 36 esetéig**, a **fadiagramos visszatevés nélküli húzásig**, az **ellentett esemény („legalább egy…”)** trükkjéig és az **igazságos játékok** vizsgálatáig.`,
  },

  // ── 1. Véletlen kísérlet, kimenetelek és események ─────────────
  { type: 'section', title: 'Véletlen kísérlet, kimenetelek és események' },
  {
    type: 'text',
    body: `Az **1.2-es altémában** már találkoztál azzal, hogy egy állítás lehet **biztos**, **lehetséges** vagy **lehetetlen**. A valószínűségszámítás egy lépéssel tovább megy: azt méri **számmal** ($0$ és $1$ között, illetve $0\\%$ és $100\\%$ között), hogy egy lehetséges esemény mennyire valószínű.`,
  },
  {
    type: 'definition',
    term: 'Véletlen kísérlet, kimenetel, esemény',
    body: `- **Véletlen kísérlet:** olyan megismételhető folyamat, amelynek az összes lehetséges eredményét ismerjük, de előre nem tudjuk biztosan, melyik fog bekövetkezni (pl. dobókocka feldobása, golyóhúzás csukott szemmel, szerencsekerék megpörgetése).
- **Elemi kimenetel:** a kísérlet egyetlen lehetséges eredménye. Egy szabályos dobókockánál a $6$ elemi kimenetel: $\\{1; 2; 3; 4; 5; 6\\}$.
- **Esemény:** egy vagy több elemi kimenetel csoportja, amelyről eldönthető, hogy bekövetkezett-e (pl. $A$: *„páros számot dobunk”*, ennek kedvező kimenetelei a $2, 4, 6$).`,
  },
  {
    type: 'figure',
    figure: (
      <ProbabilityScale
        title="A valószínűségi skála 0-tól 1-ig"
        markers={[
          { value: 1 / 6, label: '1/6', sublabel: 'hatos dobás', color: '#d97706', side: 'top' },
          { value: 0.5, label: '1/2', sublabel: 'fej érmével', color: '#0284c7', side: 'top' },
          { value: 5 / 6, label: '5/6', sublabel: 'nem 6-os', color: '#4f46e5', side: 'top' },
        ]}
      />
    ),
    caption: 'Minden esemény valószínűsége a $[0; 1]$ szakaszon helyezkedik el: $0$ a lehetetlen, $1$ a biztos esemény.',
  },
  {
    type: 'rule',
    title: 'A biztos és a lehetetlen esemény valószínűsége',
    body: `- **Lehetetlen esemény:** egyetlen kimenetel sem kedvező neki $\\implies P = 0$ (vagy $0\\%$). Példa: szabályos kockával $7$-est dobunk.
- **Biztos esemény:** minden kimenetel kedvező neki $\\implies P = 1$ (vagy $100\\%$). Példa: szabályos kockával $7$-nél kisebb pozitív egész számot dobunk.
- **Bármely $A$ eseményre igaz:**
$$
0 \\le P(A) \\le 1 \\qquad (\\text{százalékban: } 0\\% \\le P(A) \\le 100\\%)
$$`,
  },

  // ── 2. Esélyek összehasonlítása – melyik valószínűbb? ──────────
  { type: 'section', title: 'Esélyek összehasonlítása – melyik valószínűbb?' },
  {
    type: 'text',
    body: `Gyakori felvételi kérdés — különösen 6. osztályban —, hogy két doboz vagy két szerencsekerék közül **melyikből nagyobb az esély** piros golyót húzni vagy nyerő mezőre pörgetni. Itt a legfontosabb alapelv: **nem a kedvező golyók darabszáma dönt, hanem a kedvező golyók aránya az összeshez képest!**`,
  },
  {
    type: 'figure',
    figure: (
      <UrnMarbleBox
        boxes={[
          {
            title: 'A doboz',
            marbles: [
              { color: 'piros', count: 3 },
              { color: 'kek', count: 2 },
            ],
            footer: '3/5 = 60% piros',
          },
          {
            title: 'B doboz',
            marbles: [
              { color: 'piros', count: 5 },
              { color: 'kek', count: 5 },
            ],
            footer: '5/10 = 50% piros',
          },
        ]}
      />
    ),
    caption: 'Bár a B dobozban több piros golyó van ($5 > 3$), mégis az **A dobozból** valószínűbb pirosat húzni, mert $\\frac{3}{5} = 60\\% > \\frac{5}{10} = 50\\%$.',
  },
  {
    type: 'mistake',
    title: 'Csak a kedvező esetek darabszámát hasonlítjuk össze',
    wrong: `„A B dobozban $5$ piros golyó van, az A-ban csak $3$, ezért a B dobozból biztosan nagyobb eséllyel húzok pirosat.”`,
    why: `A B dobozban az összes golyó száma is sokkal több ($10$ db az $5$ db ellenében), így a pirosak aránya csak a fele ($50\\%$), míg az A dobozban több mint a fele ($60\\%$).`,
    right: `Mindig írd fel mindkét dobozra a $\\frac{\\text{kedvező}}{\\text{összes}}$ törtet, és **közös nevezőre hozással** vagy **százalékra váltással** hasonlítsd össze őket: $\\frac{3}{5} = \\frac{6}{10} > \\frac{5}{10}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors összehasonlítási trükk 6. osztályban',
    body: `Ha két dobozban a kedvező arányt hasonlítod:
1. Nézd meg, melyikben van **több mint a fele** ($> 50\\%$) vagy **kevesebb mint a fele** ($< 50\\%$) kedvező!
2. Ha mindkettő ugyanazon az oldalon van, hozd a két törtet **közös nevezőre** (vagy számold ki a kereszt-szorzatukat: $\\frac{a}{b} > \\frac{c}{d} \\iff a \\cdot d > c \\cdot b$).`,
  },

  // ── 3. Gyakoriság, relatív gyakoriság és a nagy számok törvénye ─
  { type: 'section', title: 'Gyakoriság, relatív gyakoriság és a nagy számok törvénye' },
  {
    type: 'text',
    body: `Mi történik, ha egy szabályos pénzérmét feldobunk $10$-szer? Nem biztos, hogy pontosan $5$ fej és $5$ írás jön ki — könnyen lehet $7$ fej és $3$ írás is! De ha $1\\,000$-szer vagy $10\\,000$-szer dobjuk fel, a fejek aránya már nagyon közel lesz a $0{,}5$-höz ($50\\%$-hoz).`,
  },
  {
    type: 'definition',
    term: 'Gyakoriság és relatív gyakoriság',
    body: `Ha egy kísérletet $N$-szer elvégzünk, és egy $A$ esemény $k$-szor következik be:
- **Gyakoriság (abszolút gyakoriság):** maga a $k$ darabszám.
- **Relatív gyakoriság:** a bekövetkezések aránya az összes kísérlethez képest:
$$
g(A) = \\frac{k}{N}
$$
*Példa:* $40$ kockadobásból $8$-szor dobtunk hatost. A hatos gyakorisága $8$, relatív gyakorisága $\\frac{8}{40} = \\frac{1}{5} = 0{,}2 = 20\\%$.`,
  },
  {
    type: 'rule',
    title: 'A nagy számok törvénye (szemléletesen)',
    body: `Ha ugyanazt a véletlen kísérletet **nagyon sokszor** (függetlenül) megismételjük, akkor az $A$ esemény **relatív gyakorisága** egyre kisebb ingadozással közelít az $A$ esemény elméleti **valószínűségéhez** ($P(A)$).

*Várható darabszám:* ha ismerjük a $P(A)$ valószínűséget, és $N$-szer elvégezzük a kísérletet, akkor körülbelül $N \\cdot P(A)$ alkalommal várjuk az $A$ eseményt (pl. $600$ kockadobásból kb. $600 \\cdot \\frac{1}{6} = 100$ hatos várható).`,
  },
  {
    type: 'figure',
    figure: (
      <ProbabilityScale
        title="Érmedobás: a fej relatív gyakorisága egyre közelebb kerül az 0,5-höz"
        showBenchmarks={false}
        markers={[
          { value: 0.7, label: '10 dobás: 0,70', color: '#d97706', side: 'top' },
          { value: 0.56, label: '100 dobás: 0,56', color: '#0284c7', side: 'bottom' },
          { value: 0.504, label: '1000 dobás: 0,504', color: '#059669', side: 'top' },
        ]}
      />
    ),
    caption: 'Kevés dobásnál a relatív gyakoriság még erősen eltérhet az elméleti $0{,}5$-től, de $1\\,000$ dobásnál már szinte pontosan rááll az $50\\%$-ra.',
  },
  {
    type: 'mistake',
    title: '„A kocka emlékszik” tévhit (szerencsejátékos-tévedés)',
    wrong: `„Ötször egymás után írást dobtam az érmével, tehát hatodikra már szinte biztosan fej jön ki, hogy kiegyenlítődjön!”`,
    why: `A szabályos érme és dobókocka **nem emlékszik** a korábbi dobásokra! Minden új dobás független az előzőektől.`,
    right: `A 6. dobásnál is pontosan $\\frac{1}{2}$ ($50\\%$) a fej valószínűsége. A nagy számok törvénye nem „kárpótlással” működik, hanem azzal, hogy sok ezer dobás mellett az elején történt $5$ írás eltörpül.`,
  },

  // ── 4. A klasszikus valószínűség képlete ───────────────────────
  { type: 'section', title: 'A klasszikus valószínűség képlete' },
  {
    type: 'definition',
    term: 'Klasszikus valószínűség',
    body: `Ha egy véletlen kísérletnek véges sok ($n$ darab), **egymással egyenlő esélyű** (szimmetrikus) elemi kimenetele van, és ezek közül $k$ darab kedvező az $A$ eseménynek, akkor az $A$ esemény valószínűsége:
$$
P(A) = \\frac{k}{n} = \\frac{\\text{kedvező esetek száma}}{\\text{összes lehetséges eset száma}}
$$`,
  },
  {
    type: 'rule',
    title: 'Három egyenértékű alak: tört, tizedes tört, százalék',
    body: `A felvételin a valószínűséget kérhetik **egyszerűsített törtként**, **tizedes törtként** vagy **százalékban** is — figyelj mindig a kérdés végére!

| Esemény | Tört (egyszerűsítve) | Tizedes tört | Százalék |
| :--- | :---: | :---: | :---: |
| Szabályos érme: fej | $\\frac{1}{2}$ | $0{,}5$ | $50\\%$ |
| $20$ golyóból $5$ piros | $\\frac{5}{20} = \\frac{1}{4}$ | $0{,}25$ | $25\\%$ |
| $8$ egyenlő cikkelyből $3$ zöld | $\\frac{3}{8}$ | $0{,}375$ | $37{,}5\\%$ |
| Szabályos kocka: $4$-nél nagyobb | $\\frac{2}{6} = \\frac{1}{3}$ | $0{,}\\dot{3} \\approx 0{,}333$ | $\\approx 33{,}3\\%$ |

*Fontos:* a $\\frac{1}{3}$, $\\frac{1}{6}$, $\\frac{5}{6}$ típusú végtelen szakaszos törteket **tört alakban** a legpontosabb megadni!`,
  },
  {
    type: 'tip',
    title: 'Mikor NEM szabad a k/n képletet vakon használni?',
    body: `A klasszikus $P(A) = \\frac{k}{n}$ képlet **csak akkor érvényes**, ha az összes $n$ kimenetel **egyenlő esélyű**!
- Ha egy szerencsekerék egyik cikkelye kétszer akkora, mint a másik, akkor nem cikkelyeket számolunk, hanem a **középponti szöget** ($360^\\circ$-hoz képest) vagy a **területarányt**!
- Ha két kockával dobunk, a $2$-től $12$-ig terjedő $11$ összeg **nem egyenlő esélyű** — ezért kell a $36$ párral számolni.`,
  },

  // ── 5. Ellentett esemény és a „legalább egy” trükk ─────────────
  { type: 'section', title: 'Ellentett esemény és a „legalább egy” trükk' },
  {
    type: 'definition',
    term: 'Ellentett (komplementer) esemény',
    body: `Az $A$ esemény **ellentettje** (jele: $\\bar{A}$, kiolvasva: „nem $A$”) az az esemény, amely pontosan akkor következik be, amikor $A$ **nem** következik be.
Mivel minden kísérletben vagy $A$, vagy $\\bar{A}$ bekövetkezik (és a kettő együtt nem történhet meg), valószínűségeik összege mindig $1$:
$$
P(A) + P(\\bar{A}) = 1 \\qquad \\Longrightarrow \\qquad P(\\bar{A}) = 1 - P(A)
$$`,
  },
  {
    type: 'figure',
    figure: (
      <ProbabilityScale
        title="Esemény és ellentettje együtt mindig 1-et (100%-ot) ad"
        showBenchmarks={false}
        markers={[
          { value: 0.3, label: 'P(A) = 0,3', sublabel: 'esik az eső', color: '#4f46e5', side: 'top' },
          { value: 0.7, label: 'P(Ā) = 0,7', sublabel: 'nem esik', color: '#059669', side: 'top' },
        ]}
      />
    ),
    caption: 'Ha az eső valószínűsége $0{,}3$ ($30\\%$), akkor az ellentett eseményé („nem esik”) pontosan $1 - 0{,}3 = 0{,}7$ ($70\\%$).',
  },
  {
    type: 'rule',
    title: 'A „legalább egy…” aranytrükk',
    levels: NYOLCADIK,
    body: `Ha egy feladatban az szerepel, hogy **„legalább egy…”** (pl. *„két dobásból legalább egy hatos”*, *„három érmedobásból legalább egy fej”*), akkor szinte mindig gyorsabb az **ellentett eseményt** kiszámolni:
- A *„legalább egy fej”* ellentettje: **„egyáltalán nincs fej”** (azaz *csupa írás*).
- A *„legalább egy piros golyó”* ellentettje: **„egyik sem piros”**.
$$
P(\\text{legalább egy}) = 1 - P(\\text{egy sem})
$$`,
  },

  // ── 6. Klasszikus modellek: kocka, érme, golyóhúzás, szerencsekerék ─
  { type: 'section', title: 'Klasszikus modellek: kocka, érme, golyóhúzás, szerencsekerék' },
  {
    type: 'text',
    body: `A felvételi valószínűségi feladatai szinte mindig négy alapmodell valamelyikére épülnek. Nézzük meg, mire kell figyelni mindegyiknél!`,
  },
  {
    type: 'rule',
    title: '1. Dobókocka és 2. Pénzérme',
    body: `- **Szabályos hatoldalú dobókocka:** $n = 6$ egyenlő esélyű kimenetel: $\\{1; 2; 3; 4; 5; 6\\}$.
  - Páros szám ($2, 4, 6$): $P = \\frac{3}{6} = \\frac{1}{2}$.
  - Prímszám ($2, 3, 5$ — **vigyázat, az $1$ nem prímszám!**): $P = \\frac{3}{6} = \\frac{1}{2}$.
  - Legalább $5$ ($5, 6$): $P = \\frac{2}{6} = \\frac{1}{3}$.
  - $5$-nél nagyobb (csak a $6$!): $P = \\frac{1}{6}$.
- **Szabályos pénzérme:** $n = 2$ egyenlő esélyű kimenetel: $\\{\\text{F (fej)}; \\text{Í (írás)}\\}$, mindkettő valószínűsége $\\frac{1}{2} = 0{,}5 = 50\\%$.`,
  },
  {
    type: 'figure',
    figure: (
      <UrnMarbleBox
        title="3. Golyóhúzás dobozból (12 golyó)"
        marbles={[
          { color: 'piros', count: 5 },
          { color: 'kek', count: 4 },
          { color: 'zold', count: 3 },
        ]}
        footer="P(piros) = 5/12,  P(kék) = 4/12 = 1/3,  P(zöld) = 3/12 = 1/4"
      />
    ),
    caption: 'Golyóhúzásnál az első lépés mindig az **összes golyó** összeadása ($5 + 4 + 3 = 12$). Ellenőrzés: $\\frac{5}{12} + \\frac{4}{12} + \\frac{3}{12} = 1$.',
  },
  {
    type: 'figure',
    figure: (
      <SpinnerWheel
        title="4. Szerencsekerék (eltérő szögű cikkelyek)"
        sectors={[
          { label: '180°', color: '#3b82f6', weight: 180 },
          { label: '90°', color: '#ef4444', weight: 90 },
          { label: '60°', color: '#10b981', weight: 60 },
          { label: '30°', color: '#f59e0b', weight: 30 },
        ]}
        footer="P(kék) = 180°/360° = 1/2,  P(zöld) = 60°/360° = 1/6"
      />
    ),
    caption: 'Eltérő méretű cikkelyeknél a valószínűség a cikkely **középponti szögének** és a teljes körnek ($360^\\circ$) a hányadosa.',
  },
  {
    type: 'mistake',
    title: '„Legalább 4” és „4-nél nagyobb” összekeverése, illetve az 1-es mint prímszám',
    wrong: `„A kockán a $4$-nél nagyobb számok: $4, 5, 6$, tehát $P = \\frac{3}{6}$. A prímszámok pedig: $1, 2, 3, 5$, tehát $P = \\frac{4}{6}$.”`,
    why: `A **„$4$-nél nagyobb”** ($> 4$) szigorú: a $4$ már **nem** tartozik bele, csak az $5$ és a $6$! A **„legalább $4$”** ($\\ge 4$) tartalmazza a $4$-et is. Az $1$-nek pedig csak egy osztója van, ezért **nem prímszám**!`,
    right: `$P(> 4) = \\frac{2}{6} = \\frac{1}{3}$, $P(\\ge 4) = \\frac{3}{6} = \\frac{1}{2}$, és a kockán a prímszámok a $2, 3, 5$, tehát $P(\\text{prím}) = \\frac{3}{6} = \\frac{1}{2}$.`,
  },

  // ── 7. Kétlépéses kísérletek táblázattal: két érme és két kocka ─
  { type: 'section', title: 'Kétlépéses kísérletek táblázattal: két érme és két kocka', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha **két** érmét vagy **két** dobókockát dobunk fel (akár egyszerre, akár egymás után!), a legfontosabb szabály: **mindig különböztesd meg a két eszközt** (pl. 1. kocka és 2. kocka, vagy piros és kék kocka)! Így kapsz valóban egyenlő esélyű kimeneteleket.`,
  },
  {
    type: 'rule',
    title: 'Két pénzérme 4 egyenlő esélyű esete',
    levels: NYOLCADIK,
    body: `Az 1. és a 2. érme eredményét rendezett párként írjuk fel:
$$
(\\text{F}; \\text{F}), \\quad (\\text{F}; \\text{Í}), \\quad (\\text{Í}; \\text{F}), \\quad (\\text{Í}; \\text{Í})
$$
- Mindkettő fej: $1$ eset $\\implies P = \\frac{1}{4} = 25\\%$.
- **Egy fej és egy írás:** **2 eset** ($\\text{F;Í}$ és $\\text{Í;F}$!) $\\implies P = \\frac{2}{4} = \\frac{1}{2} = 50\\%$.
- Legalább egy fej: $3$ eset (vagy $1 - P(\\text{Í;Í}) = 1 - \\frac{1}{4} = \\frac{3}{4} = 75\\%$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ProbabilityTree
        rootLabel="2 érme"
        title="Két pénzérme 4 egyenlő esélyű kimenetele"
        branches={[
          {
            label: 'Fej',
            prob: '1/2',
            color: '#4f46e5',
            children: [
              { label: 'Fej', prob: '1/2', color: '#4f46e5', outcome: 'F–F', totalProb: '1/4' },
              { label: 'Írás', prob: '1/2', color: '#059669', outcome: 'F–Í', totalProb: '1/4', highlight: true },
            ],
          },
          {
            label: 'Írás',
            prob: '1/2',
            color: '#0284c7',
            children: [
              { label: 'Fej', prob: '1/2', color: '#4f46e5', outcome: 'Í–F', totalProb: '1/4', highlight: true },
              { label: 'Írás', prob: '1/2', color: '#0284c7', outcome: 'Í–Í', totalProb: '1/4' },
            ],
          },
        ]}
        footerText="Kiemelve: „egy fej és egy írás” → 2 útvonal → 1/4 + 1/4 = 1/2"
      />
    ),
    caption: 'Az „egy fej és egy írás” eseményhez két különböző útvonal tartozik ($\\text{F–Í}$ és $\\text{Í–F}$), ezért a valószínűsége $\\frac{2}{4} = \\frac{1}{2}$, nem pedig $\\frac{1}{3}$!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TwoDiceGrid
        mode="sum"
        title="Két dobókocka összegeinek 6×6-os táblázata (36 eset)"
        highlight={(d1, d2) => d1 + d2 === 7}
        secondaryHighlight={(d1, d2) => d1 + d2 === 2 || d1 + d2 === 12}
        footerText="Összeg = 7: 6 eset (6/36 = 1/6)  |  Összeg = 2 vagy 12: 1-1 eset (1/36)"
      />
    ),
    caption: 'A $6 \\times 6$-os táblázatban minden cella pontosan $\\frac{1}{36}$ valószínűségű. A $7$-es összeg a főátlón $6$-szor szerepel, míg a $2$-es és a $12$-es csak $1$-szer!',
  },
  {
    type: 'mistake',
    title: 'Miért NEM 11 egyenlő esélyű eset van két kocka összegénél?',
    levels: NYOLCADIK,
    wrong: `„Két dobókocka összege $2, 3, 4, 5, 6, 7, 8, 9, 10, 11$ vagy $12$ lehet. Ez $11$ lehetőség, tehát a $7$-es összeg valószínűsége $\\frac{1}{11}$.”`,
    why: `A $11$ lehetséges összeg **nem egyenlő esélyű**! A $2$-es összeg csak $(1; 1)$-ből jöhet ki ($1$ eset), míg a $7$-es összeg $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$ — összesen **$6$-féleképpen**!`,
    right: `Mindig a $6 \\cdot 6 = 36$ egyenlő esélyű számpárból indulj ki! Így $P(\\text{összeg} = 7) = \\frac{6}{36} = \\frac{1}{6}$, és $P(\\text{összeg} = 2) = \\frac{1}{36}$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <TwoDiceGrid
        mode="pair"
        title="Két dobókocka: számpárok (pl. mindkettő páros, vagy azonos szám)"
        highlight={(d1, d2) => d1 === d2}
        footerText="Azonos számok (dupla): 6 eset → P = 6/36 = 1/6"
      />
    ),
    caption: 'Ha a kérdés nem az összegre, hanem a pár tulajdonságára vonatkozik (pl. egyformák, nagyobb az első, szorzatuk páros), a $36$ pár táblázata azonnal megmutatja a kedvező cellákat.',
  },

  // ── 8. Fadiagram, visszatevéses és visszatevés nélküli húzás ───
  { type: 'section', title: 'Fadiagram, visszatevéses és visszatevés nélküli húzás', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha két egymást követő húzásnál a színek aránya nem $50\\%\\text{–}50\\%$, vagy az első húzás után **nem tesszük vissza** a golyót, akkor a **valószínűségi fadiagram** a legbiztosabb és legátláthatóbb eszköz.`,
  },
  {
    type: 'rule',
    title: 'A fadiagram két alapszabálya',
    levels: NYOLCADIK,
    body: `1. **Útvonal-szabály (ÉS):** egy ág mentén haladva (1. lépés **és** 2. lépés) a valószínűségeket **összeszorozzuk**.
2. **Összeadási szabály (VAGY):** ha több különböző útvonal is kedvező az eseményünknek, az egyes útvonalak valószínűségeit **összeadjuk**.
3. **Ellenőrzés:** minden elágazásból kiinduló élek valószínűségeinek összege $1$, és a legvégén az összes levél valószínűségének összege is pontosan $1$!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ProbabilityTree
        rootLabel="5 golyó"
        title="Visszatevéses húzás (3 piros, 2 kék — visszatesszük az 1. golyót)"
        branches={[
          {
            label: 'Piros',
            prob: '3/5',
            color: '#ef4444',
            children: [
              { label: 'Piros', prob: '3/5', color: '#ef4444', outcome: 'P–P', totalProb: '9/25', highlight: true },
              { label: 'Kék', prob: '2/5', color: '#3b82f6', outcome: 'P–K', totalProb: '6/25' },
            ],
          },
          {
            label: 'Kék',
            prob: '2/5',
            color: '#3b82f6',
            children: [
              { label: 'Piros', prob: '3/5', color: '#ef4444', outcome: 'K–P', totalProb: '6/25' },
              { label: 'Kék', prob: '2/5', color: '#3b82f6', outcome: 'K–K', totalProb: '4/25' },
            ],
          },
        ]}
        footerText="Visszatevéssel a 2. húzás esélyei változatlanok: P(P–P) = 3/5 · 3/5 = 9/25"
      />
    ),
    caption: 'Visszatevéses húzásnál a doboz állapota nem változik, így a 2. lépésben ugyanazok a valószínűségek szerepelnek az ágakon.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ProbabilityTree
        rootLabel="5 golyó"
        title="Visszatevés nélküli húzás (3 piros, 2 kék — NEM tesszük vissza!)"
        branches={[
          {
            label: 'Piros',
            prob: '3/5',
            color: '#ef4444',
            children: [
              { label: 'Piros', prob: '2/4', color: '#ef4444', outcome: 'P–P', totalProb: '6/20', highlight: true },
              { label: 'Kék', prob: '2/4', color: '#3b82f6', outcome: 'P–K', totalProb: '6/20' },
            ],
          },
          {
            label: 'Kék',
            prob: '2/5',
            color: '#3b82f6',
            children: [
              { label: 'Piros', prob: '3/4', color: '#ef4444', outcome: 'K–P', totalProb: '6/20' },
              { label: 'Kék', prob: '1/4', color: '#3b82f6', outcome: 'K–K', totalProb: '2/20' },
            ],
          },
        ]}
        footerText="Visszatevés nélkül csak 4 golyó marad: P(P–P) = 3/5 · 2/4 = 6/20 = 3/10"
      />
    ),
    caption: 'Visszatevés nélkül a 2. húzáskor a nevező $4$-re csökken, és a már kihúzott színből is $1$-gyel kevesebb marad! Figyeld meg: a négy végösszeg $\\frac{6+6+6+2}{20} = 1$.',
  },
  {
    type: 'tip',
    title: '„Egyszerre kettőt húzunk” = visszatevés nélküli húzás!',
    levels: NYOLCADIK,
    body: `Ha a feladat azt mondja, hogy **„egyszerre két golyót húzunk ki a dobozból”**, akkor ugyanazt a golyót nem húzhatjuk ki kétszer — vagyis ez pontosan megegyezik a **visszatevés nélküli** két egymást követő húzással!`,
  },

  // ── 9. Összeszámlálással kombinált valószínűség és igazságos játék ─
  { type: 'section', title: 'Összeszámlálással kombinált valószínűség és igazságos játék' },
  {
    type: 'text',
    body: `A felvételi egyik legkedveltebb feladattípusa, amikor egy **társasjáték igazságosságát** kell eldönteni, vagy az **összeszámlálás** (1.3-as altéma) segítségével kell meghatározni a kedvező ($k$) és az összes ($n$) esetet.`,
  },
  {
    type: 'definition',
    term: 'Igazságos játék',
    body: `Egy kétszemélyes szerencsejáték akkor **igazságos**, ha mindkét játékosnak **egyenlő a nyerési valószínűsége**:
$$
P(\\text{A játékos nyer}) = P(\\text{B játékos nyer})
$$
*Példa:* ha két kockával dobva Anna nyer, ha a szorzat **páros**, Béla pedig akkor, ha a szorzat **páratlan**, igazságos-e a játék?
A szorzat csak akkor páratlan, ha **mindkét** kocka páratlan ($3 \\cdot 3 = 9$ eset a $36$-ból, vagyis $P(\\text{Béla}) = \\frac{9}{36} = \\frac{1}{4}$). Anna esélye $1 - \\frac{1}{4} = \\frac{3}{4}$! A játék **nem igazságos**, Annának háromszor akkora az esélye!`,
  },
  {
    type: 'figure',
    figure: (
      <SpinnerWheel
        title="Igazságos-e a játék? (A: kék, B: piros)"
        sectors={[
          { label: 'K', color: '#3b82f6', weight: 1 },
          { label: 'P', color: '#ef4444', weight: 1 },
          { label: 'K', color: '#3b82f6', weight: 1 },
          { label: 'P', color: '#ef4444', weight: 1 },
          { label: 'K', color: '#3b82f6', weight: 1 },
          { label: 'P', color: '#ef4444', weight: 1 },
        ]}
        footer="3 kék és 3 piros egyenlő cikkely → P(A) = P(B) = 3/6 = 1/2 (igazságos!)"
      />
    ),
    caption: 'Akkor igazságos a szerencsekerék, ha a két játékoshoz tartozó cikkelyek össz-középponti szöge (és így valószínűsége) megegyezik.',
  },
  {
    type: 'rule',
    title: 'Összeszámlálás + valószínűség 3 lépésben',
    levels: NYOLCADIK,
    body: `Ha számkártyákból állítunk össze számokat, vagy diákok közül sorsolunk:
1. **Számold ki az összes egyenlő esélyű esetet ($n$)** szorzási szabállyal vagy listázással!
2. **Számold ki a kedvező eseteket ($k$)** a feltételnek megfelelően (pl. páros szám, $5$-tel osztható, $300$-nál nagyobb)!
3. **Oszd el és egyszerűsíts:** $P(A) = \\frac{k}{n}$.

*Példa:* az $1, 2, 3, 4$ számkártyákból véletlenszerűen kirakunk egy kétjegyű számot (ismétlés nélkül). Mennyi a valószínűsége, hogy páros?
- Összes eset: $n = 4 \\cdot 3 = 12$.
- Kedvező (utolsó jegy $2$ vagy $4$): $2$ választás az egyesekre, $3$ a tízesekre $\\implies k = 3 \\cdot 2 = 6$.
- $P(\\text{páros}) = \\frac{6}{12} = \\frac{1}{2} = 50\\%$.`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik szám **nem lehet** egy esemény valószínűsége?`,
        options: ['$0{,}75$', '$\\frac{4}{3}$', '$0$'],
        correct: 1,
        feedback: `Minden valószínűség $0$ és $1$ közé esik ($0 \\le P(A) \\le 1$). Mivel $\\frac{4}{3} > 1$, ez nem lehet valószínűség.`,
      },
      {
        question: `Az A dobozban $2$ piros és $3$ kék, a B dobozban $3$ piros és $5$ kék golyó van. Melyikből valószínűbb pirosat húzni?`,
        levels: HATODIK,
        options: ['Az A dobozból', 'A B dobozból', 'Egyenlő az esély'],
        correct: 0,
        feedback: `A doboz: $\\frac{2}{5} = 40\\%$. B doboz: $\\frac{3}{8} = 37{,}5\\%$. Mivel $40\\% > 37{,}5\\%$, az **A dobozból** valószínűbb.`,
      },
      {
        question: `Egy szabályos dobókockát $50$-szer dobtunk fel, és $10$-szer lett $6$-os. Mennyi a $6$-os dobás **relatív gyakorisága**?`,
        options: ['$10$', '$\\frac{1}{6}$', '$0{,}2$ (azaz $20\\%$)'],
        correct: 2,
        feedback: `A relatív gyakoriság a kísérleti arány: $\\frac{10}{50} = \\frac{1}{5} = 0{,}2 = 20\\%$. (A $10$ az abszolút gyakoriság, az $\\frac{1}{6}$ az elméleti valószínűség.)`,
      },
      {
        question: `Egy szabályos dobókockával dobva mennyi a valószínűsége, hogy **prímszámot** dobunk?`,
        options: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{3}$'],
        correct: 0,
        feedback: `A kockán a prímszámok: $2, 3, 5$ (az $1$ nem prím!). Ez $3$ kedvező eset a $6$-ból: $\\frac{3}{6} = \\frac{1}{2}$.`,
      },
      {
        question: `Annak a valószínűsége, hogy ma késik a busz, $0{,}18$. Mennyi a valószínűsége, hogy **nem** késik?`,
        options: ['$0{,}18$', '$0{,}72$', '$0{,}82$'],
        correct: 2,
        feedback: `Az ellentett esemény valószínűsége: $1 - 0{,}18 = \\mathbf{0{,}82}$.`,
      },
      {
        question: `Egy szerencsekerék négy cikkelyéből a piros $90^\\circ$-os, a zöld $120^\\circ$-os, a kék $150^\\circ$-os. Mennyi a zöld esélye?`,
        levels: HATODIK,
        options: ['$\\frac{1}{3}$', '$\\frac{1}{4}$', '$\\frac{1}{2}$'],
        correct: 0,
        feedback: `A teljes kör $360^\\circ$, ezért $P(\\text{zöld}) = \\frac{120^\\circ}{360^\\circ} = \\frac{1}{3}$.`,
      },
      {
        question: `Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy a dobott számok összege **$7$**?`,
        levels: NYOLCADIK,
        options: ['$\\frac{1}{11}$', '$\\frac{1}{6}$', '$\\frac{7}{36}$'],
        correct: 1,
        feedback: `A $36$ egyenlő esélyű számpárból $6$ esetben lesz az összeg $7$: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$. Így $P = \\frac{6}{36} = \\frac{1}{6}$.`,
      },
      {
        question: `Egy dobozban $3$ piros és $2$ kék golyó van. Két golyót húzunk **visszatevés nélkül**. Mennyi a valószínűsége, hogy mindkettő piros?`,
        levels: NYOLCADIK,
        options: ['$\\frac{9}{25}$', '$\\frac{3}{10}$', '$\\frac{2}{5}$'],
        correct: 1,
        feedback: `Az 1. húzásnál $\\frac{3}{5}$, a 2. húzásnál már csak $4$ golyóból $2$ piros marad ($\\frac{2}{4}$). A szorzat: $\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésről lépésre kidolgozott feladatok golyóhúzással, szerencsekerékkel, relatív gyakorisággal, két dobókockával, fadiagrammal és pontozott felvételi mintafeladatokkal.`,
  },
];
