import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CyclicQuadFigure,
  KiteRhombusFigure,
  ParallelogramRectangleFigure,
  PolygonTriangulationFigure,
  QuadHierarchyFigure,
  RegularPolygonFigure,
  TangentialQuadFigure,
  TrapezoidFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.3 Négyszögek és sokszögek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const negyszogekSokszogekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A négyszögek és sokszögek a középszintű érettségi **minden évben megjelenő** alapkövei. Az I. részben 2–4 pontos rövid kérdésként jönnek: sokszög átlóinak száma, szabályos sokszög belső vagy külső szöge, igaz-hamis állítások a speciális négyszögek tulajdonságairól (pl. „Minden rombusz paralelogramma?”). A II. részben a **húrtrapéz**, a **rombusz**, a **paralelogramma** és a **szabályos hatszög** adja a geometriai számítások (Pitagorasz-tétel, szögfüggvények, terület) keretét.`,
    typicalTasks: [
      'Hány átlója van egy konvex 12-szögnek, és mennyi a belső szögeinek összege?',
      'Egy szabályos sokszög minden belső szöge $144^\\circ$. Hány oldala van?',
      'Egy rombusz átlói 12 cm és 16 cm hosszúak. Mekkora az oldala és a területe?',
      'Egy húrtrapéz alapjai 14 cm és 6 cm, szárai 5 cm hosszúak. Számítsd ki a magasságát és a szögeit!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a speciális négyszögek és sokszögek elmélete kiegészül a **húrnégyszög** és az **érintőnégyszög** tételével – mindkettő **szóbeli és írásbeli bizonyítási tétel**! Az írásbeli II. részben gyakoriak az összetett körös-négyszöges feladatok: érintő húrtrapéz (egyszerre húr- és érintőnégyszög!), köré írt körös deltoid, valamint szabályos sokszögekbe írt négyszögek szög- és oldalhossz-számításai.`,
    typicalTasks: [
      'Bizonyítsd be, hogy egy konvex négyszög pontosan akkor húrnégyszög, ha szemközti szögeinek összege $180^\\circ$!',
      'Bizonyítsd be az érintőnégyszög tételét: $a + c = b + d$ (szükséges feltétel)!',
      'Egy érintő húrtrapéz alapjai 18 cm és 8 cm. Mekkora a beírt körének sugara és a trapéz területe?',
      'Egy húrnégyszög szögeinek aránya $2 : 3 : 4 : x$. Határozd meg $x$ értékét és a négy szöget!',
    ],
  },
  {
    type: 'text',
    body: `A síkgeometria egyik legszebb rendszere a **speciális négyszögek családfája**: ha megérted, melyik alakzat melyiknek a speciális esete, nem kell külön-külön bemagolnod a tulajdonságokat, mert minden gyerek **örökli** a szülei összes tulajdonságát. Ezt bővítjük tovább tetszőleges konvex $n$-szögekre, szabályos sokszögekre, emelt szinten pedig a körbe írható és kör köré írható négyszögekre.`,
  },

  // ── 1. A négyszögek általános tulajdonságai és családfája ────
  { type: 'section', title: 'A négyszögek általános tulajdonságai és családfája' },
  {
    type: 'definition',
    term: 'Konvex négyszög',
    body: `A **négyszög** négy csúcs által meghatározott zárt töröttvonal által határolt síkidom. **Konvex**, ha bármely két pontját összekötő szakasz teljes egészében a négyszögben halad – ezzel ekvivalens, hogy minden belső szöge kisebb $180^\\circ$-nál, és mindkét átlója a négyszög belsejében fut. (Ha egy belső szöge nagyobb $180^\\circ$-nál, **konkáv** négyszögről beszélünk.)`,
  },
  {
    type: 'rule',
    title: 'Négyszög belső és külső szögeinek összege',
    body: `Minden (akár konvex, akár konkáv) négyszög belső szögeinek összege:

$$
\\alpha + \\beta + \\gamma + \\delta = 360^\\circ.
$$

Konvex négyszög külső szögeinek összege szintén $360^\\circ$. A négyszögnek mindig **2 átlója** van, amelyek egy konvex négyszögben a belsejében metszik egymást.`,
  },
  {
    type: 'figure',
    figure: <QuadHierarchyFigure />,
    caption: 'A speciális négyszögek családfája: minden nyíl „speciális esete” kapcsolatot jelent. Ami a feljebb lévő dobozra igaz, az az alatta lévőkre is automatikusan igaz.',
  },
  {
    type: 'tip',
    title: 'Igaz-hamis kérdések trükkje: halmazos gondolkodás',
    body: `Az érettségin gyakoriak a „Minden X egyben Y is” típusú állítások. Olvasd le a családfáról: **felfelé** mindig igaz, **lefelé** nem feltétlenül!
- Minden négyzet téglalap, rombusz, paralelogramma, deltoid és trapéz is (**IGAZ**).
- Minden rombusz paralelogramma és deltoid is (**IGAZ**).
- Minden trapéz paralelogramma (**HAMIS** – a trapéznak elég 1 pár párhuzamos oldal).`,
  },

  // ── 2. Trapéz és húrtrapéz ───────────────────────────────────
  { type: 'section', title: 'Trapéz és húrtrapéz' },
  {
    type: 'definition',
    term: 'Trapéz és húrtrapéz',
    body: `A **trapéz** olyan négyszög, amelynek van **legalább egy pár párhuzamos oldala**. A párhuzamos oldalakat **alapoknak** ($a, c$), a másik két oldalt **száraknak** ($b, d$), az alapok távolságát **magasságnak** ($m$) nevezzük.

A **húrtrapéz** (szimmetrikus trapéz) olyan trapéz, amely **tengelyesen szimmetrikus** az alapok közös szakaszfelező merőlegesére. (Ha egy trapéz két szára egyenlő és nem paralelogramma, akkor húrtrapéz; a téglalap és a négyzet is húrtrapéz!)`,
  },
  {
    type: 'rule',
    title: 'A trapéz szögei és középvonala',
    body: `- **Egy száron fekvő szögek összege $180^\\circ$:** $\\alpha + \\delta = 180^\\circ$ és $\\beta + \\gamma = 180^\\circ$ (mivel az alapok párhuzamosak, ezek társszögek).
- **Középvonal ($k$):** a két szár felezőpontját összekötő szakasz párhuzamos az alapokkal, és hossza az alapok számtani közepe:

$$
k = \\frac{a + c}{2}.
$$

- **Terület:** $T = \\dfrac{a + c}{2} \\cdot m = k \\cdot m$.`,
  },
  {
    type: 'rule',
    title: 'A húrtrapéz plusz tulajdonságai',
    body: `- A két szár egyenlő: $b = d$.
- Az **egy alapon fekvő szögek egyenlők**: $\\alpha = \\beta$ és $\\gamma = \\delta$ (így a szemközti szögek összege is $180^\\circ$).
- A két **átló egyenlő hosszúságú**: $e = f$.
- Ha a rövidebb alap két végpontjából magasságot bocsátunk a hosszabb alapra, két egybevágó derékszögű háromszöget kapunk, amelyek alsó befogója $\\dfrac{a - c}{2}$.`,
  },
  {
    type: 'figure',
    figure: <TrapezoidFigure />,
    caption: 'Balra általános trapéz a középvonallal és a magassággal (magyar derékszög-jelöléssel); jobbra húrtrapéz a szimmetriatengellyel, egyenlő szárakkal, alapon fekvő szögekkel és egyenlő átlókkal.',
  },
  {
    type: 'tip',
    title: 'Derékszögű háromszög levágása húrtrapézból',
    body: `Szinte minden húrtrapézos érettségi feladat kulcsa: húzd be a két magasságot a rövidebb alap végpontjaiból! A hosszabb alap $a$ három részre bomlik: $\\frac{a-c}{2}$, $c$ és $\\frac{a-c}{2}$. A szélső derékszögű háromszögben a Pitagorasz-tétel azonnal összeköti a szárat, a magasságot és az alapok különbségét:

$$
m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2.
$$`,
  },

  // ── 3. Paralelogramma és téglalap ────────────────────────────
  { type: 'section', title: 'Paralelogramma és téglalap' },
  {
    type: 'definition',
    term: 'Paralelogramma és téglalap',
    body: `A **paralelogramma** olyan négyszög, amelynek **két-két szemközti oldala párhuzamos** ($a \\parallel c$ és $b \\parallel d$).

A **téglalap** olyan paralelogramma (és egyben húrtrapéz), amelynek **minden belső szöge derékszög ($90^\\circ$)**.`,
  },
  {
    type: 'rule',
    title: 'A paralelogramma alapvető tulajdonságai',
    body: `- Szemközti oldalai egyenlők: $a = c$ és $b = d$.
- Szemközti szögei egyenlők: $\\alpha = \\gamma$ és $\\beta = \\delta$.
- Szomszédos szögeinek összege $180^\\circ$: $\\alpha + \\beta = 180^\\circ$.
- **Átlói felezik egymást** (a metszéspont a paralelogramma szimmetriaközéppontja).
- **Figyelem:** általános paralelogrammában az átlók **nem** egyenlők és **nem** merőlegesek egymásra!
- **Terület:** $T = a \\cdot m_a = b \\cdot m_b = a \\cdot b \\cdot \\sin \\alpha$.`,
  },
  {
    type: 'rule',
    title: 'A téglalap tulajdonságai',
    body: `A téglalap örökli a paralelogramma minden tulajdonságát, plusz:
- Mind a 4 szöge $90^\\circ$.
- **Átlói egyenlő hosszúságúak és felezik egymást:** $e = f = \\sqrt{a^2 + b^2}$.
- **Két szimmetriatengelye** van (az oldalfelező merőlegesek), és középpontosan is szimmetrikus.
- Köré írható kör (középpontja az átlók metszéspontja, sugara $R = \\frac{e}{2}$).`,
  },
  {
    type: 'figure',
    figure: <ParallelogramRectangleFigure />,
    caption: 'Paralelogramma (feleződő, de nem egyenlő átlók) és téglalap (egyenlő, feleződő átlók és négy derékszög).',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy paralelogramma egyik szöge $68^\\circ$. Mekkora a vele **szomszédos** szöge?',
        options: ['$68^\\circ$', '$112^\\circ$', '$22^\\circ$', '$122^\\circ$'],
        correct: 1,
        feedback: 'A paralelogramma szomszédos szögeinek összege $180^\\circ$, tehát $180^\\circ - 68^\\circ = 112^\\circ$.',
      },
      {
        question: 'Egy trapéz alapjai 9 cm és 17 cm hosszúak. Mekkora a **középvonala**?',
        options: ['$8\\text{ cm}$', '$12\\text{ cm}$', '$13\\text{ cm}$', '$26\\text{ cm}$'],
        correct: 2,
        feedback: 'A középvonal az alapok számtani közepe: $k = \\frac{9 + 17}{2} = 13\\text{ cm}$.',
      },
      {
        question: 'Melyik állítás **HAMIS** a téglalapra?',
        options: [
          'Átlói egyenlő hosszúságúak.',
          'Átlói felezik egymást.',
          'Átlói mindig merőlegesek egymásra.',
          'Minden téglalap paralelogramma is.',
        ],
        correct: 2,
        feedback: 'A téglalap átlói csak akkor merőlegesek egymásra, ha a téglalap egyben négyzet is.',
      },
    ],
  },

  // ── 4. Deltoid, rombusz és négyzet ───────────────────────────
  { type: 'section', title: 'Deltoid, rombusz és négyzet' },
  {
    type: 'definition',
    term: 'Deltoid, rombusz és négyzet',
    body: `- A **deltoid** olyan négyszög, amelynek **két-két szomszédos oldala egyenlő** (tengelyesen szimmetrikus az egyik átlójára).
- A **rombusz** olyan négyszög, amelynek **mind a négy oldala egyenlő** (egyszerre paralelogramma és deltoid!).
- A **négyzet** olyan négyszög, amelynek **mind a négy oldala egyenlő és mind a négy szöge derékszög** (egyszerre téglalap és rombusz!).`,
  },
  {
    type: 'rule',
    title: 'A deltoid és a rombusz átlói – merőlegesség!',
    body: `- **Deltoid:** az átlók **merőlegesek egymásra** ($e \\perp f$); a szimmetriatengelyként működő átló **felezi** a másik átlót és a rajta lévő két szöget. A másik két szemközti szög egyenlő.
- **Rombusz:** az átlók **merőlegesen felezik egymást**, és **mind a négy szöget felezik**. A két átló 4 egybevágó derékszögű háromszögre bontja a rombuszt, amelyekben:

$$
\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2.
$$

- **Terület (deltoidnál és rombusznál is!):** $T = \\dfrac{e \\cdot f}{2}$. (Rombusznál ezen felül $T = a \\cdot m = a^2 \\cdot \\sin \\alpha$ is igaz.)`,
  },
  {
    type: 'figure',
    figure: <KiteRhombusFigure />,
    caption: 'Deltoid és rombusz: mindkettőben merőlegesek az átlók (magyar derékszög-jelölés), a rombuszban ráadásul kölcsönösen felezik is egymást.',
  },
  {
    type: 'rule',
    title: 'A négyzet összefoglaló tulajdonságai',
    body: `A négyzet a családfa „csúcspontja” – minden speciális négyszög tulajdonságát egyesíti:
- 4 egyenlő oldal ($a$) és 4 derékszög ($90^\\circ$).
- Átlói egyenlők ($e = f = a\\sqrt{2}$), merőlegesen felezik egymást, és $45^\\circ$-ra felezik a szögeket.
- **4 szimmetriatengelye** van (két oldalfelező merőleges + két átló), és középpontosan is szimmetrikus.
- **Terület:** $T = a^2 = \\dfrac{e^2}{2}$.`,
  },
  {
    type: 'text',
    body: `**Áttekintő összehasonlító táblázat a speciális négyszögekről:**

| Alakzat | Átlók egyenlők? | Átlók felezik egymást? | Átlók merőlegesek? | Szimmetriatengelyek száma |
| :--- | :---: | :---: | :---: | :---: |
| Általános trapéz | nem | nem | nem | 0 |
| Húrtrapéz | **igen** | nem | nem | 1 |
| Paralelogramma | nem | **igen** | nem | 0 |
| Deltoid | nem | csak az egyik | **igen** | 1 |
| Téglalap | **igen** | **igen** | nem | 2 |
| Rombusz | nem | **igen** | **igen** | 2 |
| Négyzet | **igen** | **igen** | **igen** | 4 |`,
  },
  {
    type: 'tip',
    title: 'Gyors felismerés az átlókból',
    body: `Ha egy feladat csak az átlókról ad meg két tulajdonságot, azonnal azonosíthatod az alakzatot:
- felezik egymást $\\Rightarrow$ **paralelogramma**;
- felezik egymást + egyenlők $\\Rightarrow$ **téglalap**;
- felezik egymást + merőlegesek $\\Rightarrow$ **rombusz**;
- felezik egymást + egyenlők + merőlegesek $\\Rightarrow$ **négyzet**.`,
  },

  // ── 5. Konvex sokszögek belső és külső szögei ────────────────
  { type: 'section', title: 'Konvex sokszögek belső és külső szögei' },
  {
    type: 'text',
    body: `Hogyan találjuk meg egy tetszőleges konvex $n$-szög belső szögeinek összegét? Válasszunk ki egyetlen csúcsot (pl. $A_1$-et), és húzzuk be innen az összes lehetséges átlót! Mivel $A_1$-ből nem húzhatunk átlót önmagához és a két szomszédjához, pontosan $n - 3$ darab átló indul innen, amelyek a sokszöget **$n - 2$ darab háromszögre** bontják.`,
  },
  {
    type: 'figure',
    figure: <PolygonTriangulationFigure />,
    caption: 'Konvex hatszög ($n = 6$) felbontása egy csúcsból húzott $n - 3 = 3$ átlóval $n - 2 = 4$ háromszögre: a belső szögek összege $4 \\cdot 180^\\circ = 720^\\circ$.',
  },
  {
    type: 'rule',
    title: 'Konvex n-szög belső és külső szögeinek összege',
    body: `Mivel mindegyik háromszög belső szögeinek összege $180^\\circ$, egy konvex $n$-szög ($n \\ge 3$):
- **belső szögeinek összege:**

$$
S_{\\text{belső}} = (n - 2) \\cdot 180^\\circ,
$$

- **külső szögeinek összege** (minden csúcsnál egy-egy külső szöget véve) **$n$-től függetlenül mindig**:

$$
S_{\\text{külső}} = 360^\\circ.
$$`,
  },
  {
    type: 'tip',
    title: 'Miért mindig 360° a külső szögek összege?',
    body: `Képzeld el, hogy körbesétálsz a sokszög oldalain! Minden csúcsnál pontosan a külső szögnyit fordulsz el. Mire visszaérsz a kiindulási oldalra ugyanabba az irányba nézve, pontosan **egy teljes fordulatot ($360^\\circ$-ot)** tettél meg. Algebrailag is azonnal látszik: minden csúcsnál $\\text{belső} + \\text{külső} = 180^\\circ$, így $S_{\\text{külső}} = n \\cdot 180^\\circ - (n - 2) \\cdot 180^\\circ = 360^\\circ$.`,
  },

  // ── 6. Sokszögek átlóinak száma ──────────────────────────────
  { type: 'section', title: 'Sokszögek átlóinak száma' },
  {
    type: 'rule',
    title: 'Átlók száma egy csúcsból és összesen',
    body: `Egy konvex $n$-szög ($n \\ge 3$):
- **egy csúcsából** induló átlók száma: $n - 3$ (önmagához és a 2 szomszédos csúcshoz nem vezet átló);
- **összes átlójának száma:**

$$
d = \\frac{n(n - 3)}{2}.
$$

Azért kell **osztani 2-vel**, mert minden átlót két végpontjánál kétszer számoltunk meg (pl. $A_1 A_3$ és $A_3 A_1$ ugyanaz az átló).`,
  },
  {
    type: 'text',
    body: `**Gyors ellenőrző értékek, amelyeket érdemes ismerni:**
- háromszög ($n = 3$): $0$ átló;
- négyszög ($n = 4$): $\\frac{4 \\cdot 1}{2} = 2$ átló;
- ötszög ($n = 5$): $\\frac{5 \\cdot 2}{2} = 5$ átló (az egyetlen sokszög, amelynek annyi átlója van, ahány oldala!);
- hatszög ($n = 6$): $\\frac{6 \\cdot 3}{2} = 9$ átló;
- tízszög ($n = 10$): $\\frac{10 \\cdot 7}{2} = 35$ átló.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi egy konvex **nyolcszög** belső szögeinek összege?',
        options: ['$900^\\circ$', '$1080^\\circ$', '$1260^\\circ$', '$1440^\\circ$'],
        correct: 1,
        feedback: '$(8 - 2) \\cdot 180^\\circ = 6 \\cdot 180^\\circ = 1080^\\circ$.',
      },
      {
        question: 'Hány átlója van egy konvex **kilencszögnek**?',
        options: ['$18$', '$27$', '$36$', '$54$'],
        correct: 1,
        feedback: '$d = \\frac{9 \\cdot (9 - 3)}{2} = \\frac{9 \\cdot 6}{2} = 27$.',
      },
      {
        question: 'Mennyi egy konvex 15-szög **külső** szögeinek összege?',
        options: ['$360^\\circ$', '$2340^\\circ$', '$2700^\\circ$', '$24^\\circ$'],
        correct: 0,
        feedback: 'Bármely konvex sokszög külső szögeinek összege $n$-től függetlenül mindig $360^\\circ$.',
      },
    ],
  },

  // ── 7. Szabályos sokszögek ───────────────────────────────────
  { type: 'section', title: 'Szabályos sokszögek' },
  {
    type: 'definition',
    term: 'Szabályos sokszög',
    body: `A **szabályos sokszög** olyan konvex sokszög, amelynek **minden oldala egyenlő hosszúságú és minden belső szöge egyenlő nagyságú**. (Figyelem: négyszögtől felfelé egyik feltétel önmagában nem elég! A rombusznak minden oldala egyenlő, mégsem szabályos; a téglalapnak minden szöge egyenlő, mégsem szabályos.)`,
  },
  {
    type: 'rule',
    title: 'Szabályos n-szög szögei és szimmetriái',
    body: `Egy szabályos $n$-szögben:
- **Egy középponti szög** (két szomszédos csúcsot a középponttal összekötve): $\\varphi = \\dfrac{360^\\circ}{n}$.
- **Egy külső szög:** $\\beta = \\dfrac{360^\\circ}{n}$ (ugyanakkora, mint a középponti szög!).
- **Egy belső szög:**

$$
\\alpha = \\frac{(n - 2) \\cdot 180^\\circ}{n} = 180^\\circ - \\frac{360^\\circ}{n}.
$$

- **Szimmetria:** pontosan **$n$ darab szimmetriatengelye** van; páros $n$ esetén középpontosan is szimmetrikus.
- Mindig van **köré írt** ($R$) és **beírt** ($r$) köre, amelyek koncentrikusak (közös a középpontjuk).`,
  },
  {
    type: 'figure',
    figure: <RegularPolygonFigure />,
    caption: 'A szabályos hatszög 6 egybevágó szabályos háromszögre bontható: köré írt körének sugara megegyezik az oldalával ($R = a$).',
  },
  {
    type: 'tip',
    title: 'Oldalszám keresése belső szögből: menj a külső szögön át!',
    body: `Ha a feladat azt kérdezi: „Melyik szabályos sokszög belső szöge $156^\\circ$?”, **ne** a törtes $\\frac{(n-2)\\cdot 180^\\circ}{n} = 156^\\circ$ egyenletet bűvöld! Inkább számold ki 2 másodperc alatt a **külső szöget**:

$$
\\beta = 180^\\circ - 156^\\circ = 24^\\circ \\quad \\Longrightarrow \\quad n = \\frac{360^\\circ}{24^\\circ} = 15.
$$

Ez a módszer sokkal gyorsabb és gyakorlatilag hibamentes.`,
  },
  {
    type: 'rule',
    title: 'A szabályos hatszög különleges tulajdonsága',
    body: `A szabályos hatszög az érettségi kedvenc sokszöge, mert a középpontból a csúcsokhoz húzott sugarak **6 darab egybevágó, $a$ oldalú szabályos háromszögre** bontják:
- köré írt kör sugara: $R = a$;
- beírt kör sugara (a szabályos háromszög magassága): $r = \\dfrac{a\\sqrt{3}}{2}$;
- területe: $T = 6 \\cdot \\dfrac{a^2\\sqrt{3}}{4} = \\dfrac{3\\sqrt{3}}{2} a^2$;
- rövidebb átlója: $a\\sqrt{3}$, hosszabb átlója: $2a$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mekkora egy szabályos **ötszög** egy belső szöge?',
        options: ['$72^\\circ$', '$108^\\circ$', '$120^\\circ$', '$135^\\circ$'],
        correct: 1,
        feedback: 'Külső szög: $360^\\circ / 5 = 72^\\circ$, ezért a belső szög $180^\\circ - 72^\\circ = 108^\\circ$.',
      },
      {
        question: 'Egy szabályos sokszög egy belső szöge $150^\\circ$. Hány oldala van?',
        options: ['$10$', '$12$', '$15$', '$18$'],
        correct: 1,
        feedback: 'Külső szög: $180^\\circ - 150^\\circ = 30^\\circ$, tehát $n = 360^\\circ / 30^\\circ = 12$.',
      },
      {
        question: 'Egy szabályos hatszög oldala $a = 6\\text{ cm}$. Mekkora a **hosszabb** átlója?',
        options: ['$6\\text{ cm}$', '$6\\sqrt{3}\\text{ cm}$', '$12\\text{ cm}$', '$18\\text{ cm}$'],
        correct: 2,
        feedback: 'A hosszabb átló a köré írt kör átmérője: $2R = 2a = 12\\text{ cm}$.',
      },
      {
        question: 'Hány szimmetriatengelye van egy szabályos **hétszögnek**?',
        options: ['$0$', '$1$', '$7$', '$14$'],
        correct: 2,
        feedback: 'Minden szabályos $n$-szögnek pontosan $n$ szimmetriatengelye van, így a hétszögnek 7 (mindegyik egy csúcson és a szemközti oldal felezőpontján megy át).',
      },
    ],
  },

  // ── 8. Húrnégyszög tétele és bizonyítása (EMELT) ─────────────
  { type: 'section', levels: EMELT, title: 'Húrnégyszög tétele és bizonyítása' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Húrnégyszög',
    body: `A **húrnégyszög** olyan konvex négyszög, amelynek **mind a négy csúcsa egy körön fekszik** – vagyis oldalai a kör húrjai, és a négyszög köré kör írható. (Ellentétben a háromszöggel, amelynek mindig van köré írt köre, egy négyszögnek csak különleges feltétel esetén van!)`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Húrnégyszög tétele (szükséges és elégséges feltétel)',
    body: `Egy konvex négyszög **akkor és csak akkor** húrnégyszög, ha **szemközti szögeinek összege $180^\\circ$**:

$$
\\alpha + \\gamma = 180^\\circ \\quad \\Longleftrightarrow \\quad \\beta + \\delta = 180^\\circ.
$$

(Ezzel egyenértékű: bármely belső szöge egyenlő a szemközti csúcsnál lévő **külső** szöggel!)`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CyclicQuadFigure />,
    caption: 'A húrnégyszög tételének bizonyítása a kerületi és középponti szögek tételével: a $BD$ ív két kiegészítő részéhez tartozó középponti szögek $2\\alpha$ és $2\\gamma$, összegük $360^\\circ$.',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**A tétel bizonyítása (mindkét irány – emelt érettségi követelmény!):**

**1. Szükséges feltétel (ha húrnégyszög $\\Rightarrow \\alpha + \\gamma = 180^\\circ$):**
Legyen $ABCD$ húrnégyszög, a köré írt kör középpontja $O$. A $B$ és $D$ pontok két körívre osztják a kört: a $BCD$ íven nyugszik az $\\alpha = \\angle DAB$ kerületi szög, a hozzá tartozó középponti szög $2\\alpha$; a $BAD$ íven nyugszik a $\\gamma = \\angle BCD$ kerületi szög, a hozzá tartozó (kiegészítő) középponti szög $2\\gamma$. Mivel a két középponti szög együtt teljes szöget alkot:

$$
2\\alpha + 2\\gamma = 360^\\circ \\quad \\Longrightarrow \\quad \\alpha + \\gamma = 180^\\circ.
$$

**2. Elégséges feltétel (ha $\\alpha + \\gamma = 180^\\circ \\Rightarrow$ húrnégyszög):**
Írjunk kört az $ABD$ háromszög köré ($k$ kör)! Indirekt tegyük fel, hogy a $C$ csúcs **nem** esik a $k$ körre.
- *1. eset:* $C$ a körön **belül** van. Hosszabbítsuk meg a $BC$ félegyenest, messe a kört $C'$-ben! Ekkor $ABC'D$ húrnégyszög, tehát $\\angle BC'D = 180^\\circ - \\alpha = \\gamma$. Viszont a $CC'D$ háromszögben $\\angle BCD = \\gamma$ külső szög, így szigorúan nagyobb a nem mellette fekvő belső szögnél: $\\gamma > \\angle BC'D = \\gamma$, ami **ellentmondás**!
- *2. eset:* $C$ a körön **kívül** van. A $BC$ szakasz messe a kört $C'$-ben! Ekkor a $CC'D$ háromszögben $\\angle BC'D = 180^\\circ - \\alpha = \\gamma$ külső szög, így $\\angle BC'D > \\angle BCD = \\gamma$, újra **ellentmondás**!

Tehát $C$ csak a $k$ körön lehet, így $ABCD$ valóban húrnégyszög.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp: a két irány szétválasztása',
    body: `A szóbeli vizsgán gyakran külön rákérdeznek az **elégséges feltétel** (megfordítás) bizonyítására! Az indirekt bizonyításnál csak ennyit kell megjegyezned:
1. Vedd a $3$ csúcs ($A, B, D$) köré írt körét.
2. Ha $C$ belül vagy kívül van, a $BC$ egyenes metszi a kört $C'$-ben.
3. A $CC'D$ háromszög **külső szöge** nagyobb a nem mellette fekvő belső szögnél $\\Rightarrow$ ellentmondás!`,
  },

  // ── 9. Érintőnégyszög tétele és bizonyítása (EMELT) ──────────
  { type: 'section', levels: EMELT, title: 'Érintőnégyszög tétele és bizonyítása' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Érintőnégyszög',
    body: `Az **érintőnégyszög** olyan konvex négyszög, amelybe **kör írható**, vagyis létezik olyan kör, amely a négyszög **mind a négy oldalát** belülről érinti. A beírt kör középpontja a négy belső szögfelező közös metszéspontja.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Érintőnégyszög tétele (Pitot-tétel)',
    body: `Egy konvex négyszög **akkor és csak akkor** érintőnégyszög, ha **szemközti oldalainak összege egyenlő**:

$$
a + c = b + d.
$$

Ha a beírt kör sugara $r$, a négyszög félkerülete pedig $s = \\dfrac{a + b + c + d}{2} = a + c = b + d$, akkor a négyszög területe (ugyanúgy, mint a háromszögnél!):

$$
T = r \\cdot s = r \\cdot (a + c).
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TangentialQuadFigure />,
    caption: 'Az érintőnégyszög tételének bizonyítása: a csúcsokból a beírt körhöz húzott két-két érintőszakasz egyenlő ($x, y, z, w$), így $a + c = b + d = x + y + z + w$.',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**A tétel bizonyítása:**

**1. Szükséges feltétel (ha érintőnégyszög $\\Rightarrow a + c = b + d$):**
Jelöljük a beírt kör érintési pontjait rendre az $AB, BC, CD, DA$ oldalakon $E, F, G, H$-val! Egy körhöz külső pontból húzott két érintőszakasz egyenlő hosszúságú, ezért:
- $AE = AH = x$,
- $BE = BF = y$,
- $CF = CG = z$,
- $DG = DH = w$.

Ezeket összeadva a két szemközti oldalpárra:

$$
a + c = (x + y) + (z + w) = x + y + z + w, \\qquad b + d = (y + z) + (w + x) = x + y + z + w.
$$

Így valóban $a + c = b + d$.

**2. Elégséges feltétel vázlata (ha $a + c = b + d \\Rightarrow$ érintőnégyszög):**
Vegyük azt a $k$ kört, amely érinti a $DA, AB, BC$ oldalakat (létezik, mert az $A$-beli és $B$-beli belső szögfelezők metszéspontja egyenlő távol van e három oldaltól). Tegyük fel indirekt, hogy a $CD$ oldal nem érinti $k$-t! Húzzuk meg $C$-ből a körhöz a másik érintőt, amely a $DA$ egyenest a $D$-től különböző $D'$ pontban metszi! Ekkor $ABCD'$ érintőnégyszög, így $a + CD' = b + AD'$. Ezt összevetve az adott $a + CD = b + AD$ egyenlőséggel kapjuk, hogy $CD' - CD = AD' - AD = \\pm DD'$, vagyis a $CDD'$ háromszögben két oldal különbsége egyenlő lenne a harmadik oldallal – ez ellentmond a **háromszög-egyenlőtlenségnek**! Tehát $D' = D$, vagyis $CD$ is érinti $k$-t.`,
  },

  // ── 10. Mely speciális négyszögek húr- és érintőnégyszögek? (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Mely speciális négyszögek húr- és érintőnégyszögek?' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin gyakori elméleti és igaz-hamis kérdés, hogy a jól ismert speciális négyszögek közül melyek **mindig** húrnégyszögek, és melyek **mindig** érintőnégyszögek:

| Speciális négyszög | Mindig húrnégyszög? | Mindig érintőnégyszög? | Indoklás röviden |
| :--- | :---: | :---: | :--- |
| **Húrtrapéz** | **IGEN** | nem (csak ha $a+c=2b$) | $\\alpha = \\beta$ és $\\alpha + \\delta = 180^\\circ \\Rightarrow \\beta + \\delta = 180^\\circ$ |
| **Téglalap** | **IGEN** | nem (csak négyzetnél) | $90^\\circ + 90^\\circ = 180^\\circ$, de $2a = 2b$ csak ha $a = b$ |
| **Paralelogramma** | nem (csak téglalapnál) | nem (csak rombusznál) | $\\alpha = \\gamma \\Rightarrow 2\\alpha = 180^\\circ$ csak $\\alpha = 90^\\circ$-nál |
| **Deltoid** | nem (csak ha $\\beta=\\delta=90^\\circ$) | **IGEN** | $a + b = b + a$ mindig teljesül! |
| **Rombusz** | nem (csak négyzetnél) | **IGEN** | $a + a = a + a$ mindig teljesül! |
| **Négyzet** | **IGEN** | **IGEN** | Mindkét feltétel teljesül ($90^\\circ+90^\\circ$ és $2a=2a$). |`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Különleges kedvenc: az érintő húrtrapéz',
    body: `Ha egy **húrtrapéz** egyben **érintőnégyszög** is (ezt gyakran kérik az emelt II. részben!), akkor egyszerre két erős egyenletünk van:
1. $a + c = 2b \\Rightarrow b = \\dfrac{a + c}{2}$ (a szár egyenlő a középvonallal!).
2. A beírt kör átmérője a trapéz magassága: $m = 2r$.

A levágott derékszögű háromszögre felírva a Pitagorasz-tételt:

$$
(2r)^2 + \\left(\\frac{a - c}{2}\\right)^2 = \\left(\\frac{a + c}{2}\\right)^2 \\quad \\Longrightarrow \\quad 4r^2 = ac \\quad \\Longrightarrow \\quad m = 2r = \\sqrt{ac}!
$$

Vagyis érintő húrtrapézban a magasság az alapok **mértani közepe**, a szár pedig az alapok **számtani közepe**!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy húrnégyszög három szöge rendre $74^\\circ$, $105^\\circ$ és $106^\\circ$. Mekkora a negyedik szöge?',
        options: ['$74^\\circ$', '$75^\\circ$', '$85^\\circ$', '$105^\\circ$'],
        correct: 1,
        feedback: 'Mivel $74^\\circ + 106^\\circ = 180^\\circ$, ez a két szög szemközti. A $105^\\circ$-kal szemközti szög $180^\\circ - 105^\\circ = 75^\\circ$.',
      },
      {
        question: 'Egy érintőnégyszög három egymást követő oldala $5\\text{ cm}$, $8\\text{ cm}$ és $11\\text{ cm}$. Mekkora a negyedik oldala?',
        options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$14\\text{ cm}$'],
        correct: 1,
        feedback: 'Az érintőnégyszög tétele szerint $a + c = b + d$, vagyis $5 + 11 = 8 + d \\Rightarrow d = 8\\text{ cm}$.',
      },
      {
        question: 'Melyik állítás **IGAZ** minden konvex deltoidra?',
        options: [
          'Minden deltoid húrnégyszög.',
          'Minden deltoid érintőnégyszög.',
          'Minden deltoid paralelogramma.',
          'Minden deltoidnak van 2 szimmetriatengelye.',
        ],
        correct: 1,
        feedback: 'A deltoid oldalai $a, a, b, b$ sorrendben következnek, így a szemközti oldalak összege mindig $a + b = a + b$: minden konvex deltoid érintőnégyszög!',
      },
    ],
  },

  // ── 11. Összetett sokszöges és négyszöges feladatok (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Összetett sokszöges és négyszöges feladatok' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Stratégia összetett körös és sokszöges feladatokhoz',
    body: `Az emelt szintű II. részes síkgeometriai feladatok ritkán egyetlen tételre épülnek. Érdemes az alábbi sorrendben gondolkodni:
1. **Készíts nagy, tiszta ábrát**, és jelöld be a párhuzamos, egyenlő, merőleges elemeket és az egy körön lévő pontokat!
2. **Keress húrnégyszögeket** az ábrában: ha két szemközti szög összege $180^\\circ$ (gyakran két derékszög!), a négy csúcs egy körön van, és azonnal használhatod a kerületi szögek tételét.
3. **Érintőnégyszögnél** a beírt kör középpontjából húzott sugarak merőlegesek az oldalakra, a félkerület pedig $s = a + c$, így a terület $T = r(a + c)$ közvetlenül összeköti $r$-et a területtel.
4. **Szabályos sokszögbe** rajzolt négyszögek (pl. 4 csúcs kiválasztásával kapott húrtrapéz) mindig húrnégyszögek, hiszen a szabályos sokszög minden csúcsa a köré írt körön fekszik!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kettős területképlet: a beírt kör sugarának leggyorsabb útja',
    body: `Ha egy érintőnégyszög (pl. rombusz, deltoid vagy érintőtrapéz) **beírt körének sugarát ($r$)** keresed, majdnem mindig a **kettős területszámítás** a legelegánsabb: számold ki a területet kétféleképpen (pl. $T = \\frac{e \\cdot f}{2}$ vagy $T = \\frac{a+c}{2}\\cdot m$), majd tedd egyenlővé $T = r \\cdot s$-sel!`,
  },

  // ── Összefoglalók és átvezetés ───────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Családfa:** négyzet $\\subset$ téglalap és rombusz $\\subset$ paralelogramma $\\subset$ trapéz; négyzet $\\subset$ rombusz $\\subset$ deltoid.',
      '**Trapéz:** $k = \\frac{a+c}{2}$, egy száron lévő szögek összege $180^\\circ$. Húrtrapéznál $b = d$, $e = f$, alapon fekvő szögek egyenlők.',
      '**Paralelogramma:** feleződő átlók; **téglalap:** egyenlő, feleződő átlók; **deltoid / rombusz:** merőleges átlók ($T = \\frac{e\\cdot f}{2}$).',
      '**Konvex $n$-szög:** belső szögek összege $(n - 2)\\cdot 180^\\circ$, külső szögek összege mindig $360^\\circ$, átlók száma $\\frac{n(n-3)}{2}$.',
      '**Szabályos $n$-szög:** külső = középponti szög $= \\frac{360^\\circ}{n}$, belső szög $= 180^\\circ - \\frac{360^\\circ}{n}$; szabályos hatszög = 6 szabályos háromszög ($R = a$).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Speciális négyszögek és sokszögek:** családfa, átlók tulajdonságai, konvex $n$-szög belső szögei $(n-2)\\cdot 180^\\circ$, külső szögei $360^\\circ$, átlói $\\frac{n(n-3)}{2}$, szabályos $n$-szög szögei.',
      '**Húrnégyszög tétele:** konvex négyszög $\\Longleftrightarrow \\alpha + \\gamma = 180^\\circ$ (mindig húrnégyszög: húrtrapéz, téglalap, négyzet). Bizonyítás: kerületi szögek + indirekt külsőszög-tétel.',
      '**Érintőnégyszög tétele:** konvex négyszög $\\Longleftrightarrow a + c = b + d$ (mindig érintőnégyszög: deltoid, rombusz, négyzet). Terület: $T = r(a + c)$.',
      '**Érintő húrtrapéz:** $b = \\frac{a+c}{2}$ és $m = 2r = \\sqrt{ac}$ – a középszintű trapézos és az emelt szintű körös tételek közös csúcspontja.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Nézd meg a **Kidolgozott feladatok** fülön mind a 11 szakaszhoz tartozó mintapéldákat, a tipikus érettségi hibákat és a pontozott érettségi feladatokat!',
  },
];
