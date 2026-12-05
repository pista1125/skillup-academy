import type { ExamType, LessonBlock } from '../../../types';
import {
  BasicShapesGridFigure,
  PolygonDiagonalsFigure,
  QuadAnglePuzzleFigure,
  QuadFamilyTreeFigure,
  QuadrilateralGalleryFigure,
  RegularPolygonAnglesFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Sokszögek elnevezése:** a sokszög nevét az **oldalai** (vagy **csúcsai**) száma adja meg: $3$ oldal = háromszög, $4$ oldal = négyszög, $5$ oldal = ötszög, $6$ oldal = hatszög.`,
  `**Átló:** olyan szakasz, amely a sokszög két **nem szomszédos** csúcsát köti össze (a négyzetnek és a téglalapnak $2$ átlója van).`,
  `**Téglalap:** olyan négyszög, amelynek mind a $4$ szöge **derékszög**, és a szemközti oldalai egyenlő hosszúságúak.`,
  `**Négyzet:** olyan téglalap, amelynek mind a $4$ oldala **egyenlő hosszúságú**, és mind a $4$ szöge derékszög.`,
];

const SUMMARY_HATODIK = [
  `**Négyszög szögeinek összege:** bármely négyszög négy belső szögének összege mindig **$360^\\circ$**.`,
  `**Trapéz:** van legalább egy párhuzamos oldalpárja; az egy száron fekvő két szög összege $180^\\circ$.`,
  `**Paralelogramma:** mindkét szemközti oldalpárja párhuzamos és egyenlő; szemközti szögei egyenlők, szomszédos szögei összege $180^\\circ$, átlói felezik egymást.`,
  `**Rombusz, deltoid, téglalap, négyzet:** a rombusz $4$ oldala egyenlő (átlói merőlegesen felezik egymást); a deltoidnak $2$-$2$ szomszédos oldala egyenlő (átlói merőlegesek); a téglalap $4$ szöge derékszög (átlói egyenlők és felezik egymást); a négyzet mindezen tulajdonságokat egyszerre teljesíti.`,
];

const SUMMARY_NYOLCADIK = [
  `**Négyszögek családfája:** minden négyzet egyben téglalap, rombusz, paralelogramma, deltoid és trapéz is; minden paralelogramma trapéz; minden rombusz paralelogramma és deltoid is.`,
  `**Konvex $n$-szög belső szögösszege:** $(n - 2) \\cdot 180^\\circ$ (egy csúcsból $n - 3$ átlóval $n - 2$ háromszögre bontható). Külső szögeinek összege mindig $360^\\circ$.`,
  `**Konvex $n$-szög összes átlója:** $\\dfrac{n(n - 3)}{2}$ darab.`,
  `**Szabályos $n$-szög:** minden oldala és minden belső szöge egyenlő. Egy külső szöge $\\dfrac{360^\\circ}{n}$, egy belső szöge $180^\\circ - \\dfrac{360^\\circ}{n} = \\dfrac{(n - 2) \\cdot 180^\\circ}{n}$.`,
];

/**
 * 7.4 Négyszögek és sokszögek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket az examples.tsx `basedOn` mezői hivatkozzák – átnevezéskor ott is frissítsd!
 */
export const negyszogekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin sokszor találkozol **négyzetekkel, téglalapokkal és más sokszögekkel** (ötszögekkel, hatszögekkel) akár szöveges kérdésben, akár **négyzethálón**. Fontos, hogy biztosan meg tudd számolni egy alakzat **oldalait**, **csúcsait**, **derékszögeit** és **átlóit**, és tudd, miben különbözik a négyzet és a téglalap más síkidomoktól.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin megismered a hat legfontosabb négyszöget: a **trapézt, paralelogrammát, rombuszt, deltoidot, téglalapot és négyzetet**. Tudnod kell összehasonlítani az oldalaikat, szögeiket és átlóikat, valamint alkalmazni kell a **négyszög belső szögeinek összege ($360^\\circ$)** szabályt hiányzó szögek kiszámításához.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a négyszögek **halmazkapcsolatai („családfája”)** állnak a középpontban (melyik alakzat melyiknek a speciális esete), valamint a tetszőleges **konvex sokszögek** belső szögösszege, átlószáma és a **szabályos sokszögek** belső és külső szögeinek kiszámítása.`,
  },

  // ── 1. Sokszögek alapjai: oldalak, csúcsok, átlók (Minden szint) ──
  { type: 'section', title: 'Sokszögek alapjai: oldalak, csúcsok, átlók' },
  {
    type: 'definition',
    term: 'Sokszög, oldal, csúcs',
    body: `A **sokszög** olyan zárt síkbeli alakzat, amelyet kizárólag egyenes **szakaszok** (a sokszög **oldalai**) határolnak. Ahol két szomszédos oldal találkozik, ott van a sokszög egy **csúcsa**.
- Minden sokszögnek **pontosan ugyanannyi oldala és csúcsa van**:
  - $3$ oldal, $3$ csúcs: **háromszög**
  - $4$ oldal, $4$ csúcs: **négyszög**
  - $5$ oldal, $5$ csúcs: **ötszög**
  - $6$ oldal, $6$ csúcs: **hatszög**`,
  },
  {
    type: 'definition',
    term: 'Átló',
    body: `A sokszög **átlója** olyan szakasz, amely a sokszög két **nem szomszédos** csúcsát köti össze.
- A háromszögben minden csúcs szomszédos a másik kettővel, ezért a háromszögnek **$0$ átlója** van.
- A négyszögnek **$2$ átlója** van.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <BasicShapesGridFigure
        title="Sokszögek négyzethálón (négyzet, téglalap, ötszög, hatszög)"
      />
    ),
    caption: 'A négyzet és a téglalap minden szöge derékszög (negyedkörív és pont jelöli); az ötszögnek 5, a hatszögnek 6 oldala és csúcsa van.',
  },
  {
    type: 'definition',
    term: 'Konvex és konkáv sokszög',
    levels: FELSO,
    body: `Egy sokszög **konvex**, ha bármely két pontját összekötő szakasz teljes egészében a sokszögön belül (vagy a határán) marad — másképpen: **minden belső szöge $180^\\circ$-nál kisebb**.
Ha van legalább egy $180^\\circ$-nál nagyobb (homorú) belső szöge, akkor a sokszög **konkáv** (behorpadó).`,
  },
  {
    type: 'tip',
    title: 'Átlók és oldalak nem keverendők össze!',
    body: `Ha egy csúcsból átlókat húzol, a **saját magához** és a **két közvetlen szomszédjához** vezető szakasz **nem átló** (a szomszédokhoz a sokszög oldalai vezetnek). Így egy hatszög egyik csúcsából $6 - 3 = 3$ átló indul.`,
  },

  // ── 2. Négyzet, téglalap és derékszögek (4. osztály) ──────────
  {
    type: 'section',
    title: 'Négyzet, téglalap és derékszögek',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    title: 'A téglalap és a négyzet legfontosabb tulajdonságai',
    levels: NEGYEDIK,
    body: `Mindkét alakzat **négyszög** ($4$ oldala, $4$ csúcsa és $2$ átlója van), és mindkettőnek **mind a $4$ szöge derékszög**:

| Tulajdonság | Téglalap | Négyzet |
|---|---|---|
| Oldalak száma | $4$ | $4$ |
| Csúcsok száma | $4$ | $4$ |
| Derékszögek száma | $4$ (minden szög derékszög) | $4$ (minden szög derékszög) |
| Oldalak hossza | A **szemközti oldalak** egyenlő hosszúak | **Mind a $4$ oldal** egyenlő hosszú |
| Átlók | $2$ egyenlő hosszú átló, felezik egymást | $2$ egyenlő hosszú átló, **merőlegesen** felezik egymást |`,
  },
  {
    type: 'mistake',
    title: 'Összetéveszti az átlót az oldallal vagy azt hiszi, a négyzet nem téglalap',
    levels: NEGYEDIK,
    wrong: `„A négyzet nem téglalap, mert a négyzetnek minden oldala egyenlő, a téglalapnak meg csak kettő-kettő.”`,
    why: `A téglalaphoz csak az kell, hogy a **szemközti oldalak egyenlőek** és mind a $4$ szöge **derékszög** legyen. A négyzetnél a szemközti oldalak is egyenlőek, és minden szöge derékszög — csak még ráadásul mind a négy oldala is egyenlő!`,
    right: `Minden **négyzet** egy különleges (egyenlő oldalú) **téglalap** is egyben, de nem minden téglalap négyzet.`,
  },

  // ── 3. Alakzatok négyzethálón és átlók (4. osztály) ───────────
  {
    type: 'section',
    title: 'Alakzatok négyzethálón és átlók',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    title: 'Hogyan vizsgáljuk a sokszögeket négyzethálón?',
    levels: NEGYEDIK,
    body: `A négyzetháló vonalai segítenek gyorsan ellenőrizni a tulajdonságokat:
1. **Derékszög felismerése:** ahol egy vízszintes (oldalirányú) és egy függőleges (felfelé/lefelé mutató) rácsvonal találkozik, ott mindig **derékszög** van.
2. **Oldalak és csúcsok számlálása:** indulj el az egyik csúcsból egy körüljárási irányban, és számold meg a szakaszokat, amíg vissza nem érsz! Vigyázz: egy behorpadó „L-alakú” sokszögnek **belső** és **külső** sarkai is vannak — minden irányváltás egy csúcs!
3. **Átlók keresése:** köss össze két **nem szomszédos** csúcsot! Ha az alakzat „behorpad”, előfordul, hogy egy átló kívül fut, de a négyszögeknél (négyzet, téglalap) mindig belül van mindkét átló.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <BasicShapesGridFigure
        cols={12}
        rows={6}
        title="Átlók a téglalapban és derékszögek L-alakú hatszögön"
        shapes={[
          {
            vertices: [
              [1, 1],
              [5, 1],
              [5, 4],
              [1, 4],
            ],
            label: 'Téglalap (2 átló)',
            labelPos: [3, 5.1],
            fill: 'rgba(124, 58, 237, 0.14)',
            stroke: '#7c3aed',
            rightAngles: [0, 1, 2, 3],
            diagonals: [
              [0, 2],
              [1, 3],
            ],
          },
          {
            vertices: [
              [7, 1],
              [11, 1],
              [11, 2.5],
              [9, 2.5],
              [9, 4.5],
              [7, 4.5],
            ],
            label: 'L-alakú hatszög (5 derékszög)',
            labelPos: [9, 5.4],
            fill: 'rgba(5, 150, 105, 0.14)',
            stroke: '#059669',
            rightAngles: [0, 1, 2, 4, 5],
          },
        ]}
      />
    ),
    caption: 'A bal oldali téglalap két átlója felezi egymást; a jobb oldali L-alakú sokszögnek 6 oldala és 6 csúcsa van (5 derékszög + 1 behorpadó szög).',
  },

  // ── 2 (6–8. o.). A speciális négyszögek fajtái és tulajdonságai ──
  {
    type: 'section',
    title: 'A speciális négyszögek fajtái és tulajdonságai',
    levels: FELSO,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <QuadrilateralGalleryFigure />,
    caption: 'A hat nevezetes négyszög: a nyilak a párhuzamos oldalakat, a rovátkák az egyenlő oldalakat, a negyedkörívek a derékszögeket jelölik.',
  },
  {
    type: 'rule',
    title: 'A hat nevezetes négyszög tulajdonság-táblázata',
    levels: FELSO,
    body: `| Négyszög | Oldalak | Szögek | Átlók |
|---|---|---|---|
| **Trapéz** | Legalább egy pár szemközti oldal **párhuzamos** ($a \\parallel c$) | Egy száron fekvő két szög összege $180^\\circ$ | Általában nem felezik egymást; húrtrapézban egyenlők |
| **Paralelogramma** | Mindkét szemközti oldalpár **párhuzamos és egyenlő** | Szemközti szögek egyenlők, szomszédosak összege $180^\\circ$ | **Felezik egymást** |
| **Rombusz** | **Mind a 4 oldal egyenlő**, szemköztiek párhuzamosak | Szemközti szögek egyenlők, szomszédosak összege $180^\\circ$ | **Merőlegesen felezik** egymást |
| **Deltoid** | **2–2 szomszédos oldal** egyenlő | A két különböző szomszédos oldal közötti szemközti szög egyenlő | **Merőlegesek** egymásra, az egyik felezi a másikat |
| **Téglalap** | Szemközti oldalak párhuzamosak és egyenlők | Mind a **4 szög derékszög** ($90^\\circ$) | **Egyenlő hosszúak** és **felezik egymást** |
| **Négyzet** | Mind a **4 oldal egyenlő** és szemköztiek párhuzamosak | Mind a **4 szög derékszög** ($90^\\circ$) | **Egyenlők** és **merőlegesen felezik** egymást |`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Különleges trapézok:**
- **Derékszögű trapéz:** egyik szára merőleges az alapokra, így két szomszédos szöge $90^\\circ$-os.
- **Húrtrapéz (egyenlő szárú trapéz):** két szára egyenlő hosszú, az egy alapon fekvő szögei egyenlők, és a két átlója is egyenlő hosszú.`,
  },

  // ── 3 (6–8. o.). A négyszög belső szögeinek összege és szögszámítás ──
  {
    type: 'section',
    title: 'A négyszög belső szögeinek összege és szögszámítás',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'A négyszög belső szögeinek összege 360°',
    levels: FELSO,
    body: `Bármely négyszöget egyetlen átlóval **két háromszögre** vághatunk szét. Mivel mindkét háromszög belső szögeinek összege $180^\\circ$, ezért minden négyszög négy belső szögének összege pontosan:
$$
\\alpha + \\beta + \\gamma + \\delta = 2 \\cdot 180^\\circ = 360^\\circ.
$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <QuadAnglePuzzleFigure
        vertices={[
          { name: 'A', x: 65, y: 182, label: '68°' },
          { name: 'B', x: 270, y: 182, label: '76°' },
          { name: 'C', x: 242, y: 55, label: '112°' },
          { name: 'D', x: 98, y: 65, label: 'δ', isUnknown: true },
        ]}
        diagonals={[[0, 2]]}
        ariaText="Négyszög két háromszögre bontva egy átlóval és ismert szögekkel"
      />
    ),
    caption: 'Az AC átló a négyszöget két háromszögre osztja, így a négy belső szög összege 360°.',
  },
  {
    type: 'tip',
    title: 'Gyors szögszámítási fogások négyszögekben',
    levels: FELSO,
    body: `- **Paralelogrammában és rombuszban:** ha ismersz **egyetlen** szöget ($\\alpha$), azonnal tudod mind a négyet: a szemközti is $\\alpha$, a két szomszédos pedig $180^\\circ - \\alpha$!
- **Trapézban:** az ugyanazon a száron fekvő két szög kiegészítő szög, vagyis összegük $180^\\circ$.
- **Deltoidban:** a két „oldalsó” szög (a különböző szomszédos oldalak találkozásánál) mindig egyenlő, így a négy szög összege $\\alpha + \\gamma + 2\\beta = 360^\\circ$.`,
  },

  // ── 4 (8. o.). A négyszögek családfája és halmazkapcsolatai ────
  {
    type: 'section',
    title: 'A négyszögek családfája és halmazkapcsolatai',
    levels: NYOLCADIK,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin szinte minden évben van „Melyik állítás igaz? / Melyik halmaz része a másiknak?” típusú kérdés a négyszögekről. A kulcs a **pontos definíció**: ha egy alakzat minden feltételét teljesíti egy bővebb csoportnak, akkor **beletartozik** abba a csoportba!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <QuadFamilyTreeFigure />,
    caption: 'A nyilak a halmazba tartozást mutatják: ami lejjebb van, az örökli a felette lévők minden tulajdonságát.',
  },
  {
    type: 'rule',
    title: 'A legfontosabb „minden … egyben …” igazságok',
    levels: NYOLCADIK,
    body: `- **Minden paralelogramma trapéz is** (mert ha két pár oldala párhuzamos, akkor legalább egy pár is biztosan párhuzamos). *Fordítva nem igaz!*
- **Minden téglalap és minden rombusz paralelogramma is** (ezért egyben trapéz is).
- **Minden rombusz deltoid is** (mert ha mind a $4$ oldala egyenlő, akkor $2$-$2$ szomszédos oldala is egyenlő).
- **A négyzet egyszerre téglalap és rombusz** (a „családfa” legbelső, legszigorúbb tagja: minden speciális négyszög tulajdonságát örökli!).`,
  },
  {
    type: 'mistake',
    title: 'Megfordítja a halmazkapcsolatot („minden paralelogramma téglalap”)',
    levels: NYOLCADIK,
    wrong: `„Mivel a téglalap paralelogramma, ezért minden paralelogramma téglalap, vagyis az átlói egyenlők.”`,
    why: `A halmazkapcsolat **egyirányú**! A téglalap egy speciális paralelogramma (amelynek a szögei derékszögek), de egy ferde paralelogramma szögei nem derékszögek, és az átlói sem egyenlő hosszúak.`,
    right: `Mindig a **szűkebb (speciálisabb)** alakzat tartalmazza a **bővebb** tulajdonságait: minden téglalap paralelogramma, de nem minden paralelogramma téglalap.`,
  },

  // ── 5 (8. o.). Konvex sokszögek belső szögei, átlói és szabályos sokszögek ──
  {
    type: 'section',
    title: 'Konvex sokszögek belső szögei, átlói és szabályos sokszögek',
    levels: NYOLCADIK,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PolygonDiagonalsFigure n={6} mode="one-vertex" />,
    caption: 'Egy konvex n-szög egyik csúcsából n − 3 átló húzható, amelyek a sokszöget n − 2 háromszögre bontják.',
  },
  {
    type: 'rule',
    title: 'Konvex n-szög alapösszefüggései',
    levels: NYOLCADIK,
    body: `Legyen a konvex sokszög oldalainak (csúcsainak) száma $n$ ($n \\ge 3$):
1. **Egy csúcsból húzható átlók száma:** $n - 3$ (a csúcs saját magával és két szomszédjával nem alkot átlót).
2. **Egy csúcsból húzott átlókkal kapott háromszögek száma:** $n - 2$.
3. **Belső szögek összege:**
   $$
   S_{\\text{belső}} = (n - 2) \\cdot 180^\\circ.
   $$
4. **Összes átló száma:** mind az $n$ csúcsból $n - 3$ átló indul, de így minden átlót kétszer számoltunk (mindkét végpontjából), ezért elosztjuk $2$-vel:
   $$
   d = \\frac{n(n - 3)}{2}.
   $$
5. **Külső szögek összege:** minden konvex sokszögben (oldalszámtól függetlenül!) mindig **$360^\\circ$**.`,
  },
  {
    type: 'definition',
    term: 'Szabályos sokszög',
    levels: NYOLCADIK,
    body: `A **szabályos sokszög** olyan konvex sokszög, amelynek **minden oldala egyenlő hosszúságú** és **minden belső szöge egyenlő**.
- Szabályos háromszög ($n = 3$): belső szög $60^\\circ$, külső szög $120^\\circ$.
- Szabályos négyszög ($n = 4$, négyzet): belső szög $90^\\circ$, külső szög $90^\\circ$.
- Általánosan, egy szabályos $n$-szögben:
  $$
  \\text{egy külső szög} = \\frac{360^\\circ}{n}, \\qquad \\text{egy belső szög} = 180^\\circ - \\frac{360^\\circ}{n} = \\frac{(n - 2) \\cdot 180^\\circ}{n}.
  $$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <RegularPolygonAnglesFigure n={6} interiorLabel="120°" exteriorLabel="60°" />,
    caption: 'Szabályos hatszögben egy külső szög 360° / 6 = 60°, ezért egy belső szög 180° − 60° = 120°.',
  },
  {
    type: 'tip',
    title: 'Külső szöggel sokkal gyorsabb számolni!',
    levels: NYOLCADIK,
    body: `Ha a kérdés: *„Hány oldalú az a szabályos sokszög, amelynek egy belső szöge $144^\\circ$?”*, ne bonyolult egyenletet írj fel a belső szögre!
1. Számold ki a **külső szöget**: $180^\\circ - 144^\\circ = 36^\\circ$.
2. Oszd el a $360^\\circ$-ot a külső szöggel: $n = \\dfrac{360^\\circ}{36^\\circ} = \\mathbf{10}$ (tízszög).`,
  },

  // ── Összefoglaló kártyák ────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Hány átlója van egy **téglalapnak**?`,
        levels: NEGYEDIK,
        options: ['$1$', '$2$', '$4$'],
        correct: 1,
        feedback: `Minden négyszögnek (így a téglalapnak is) két nem szomszédos csúcspárja van, tehát **$2$ átlója** van.`,
      },
      {
        question: `Melyik állítás **IGAZ** a négyzetre?`,
        levels: NEGYEDIK,
        options: [
          'Csak a két hosszabb oldala egyenlő',
          'Minden oldala egyenlő és minden szöge derékszög',
          'Összesen $5$ csúcsa van',
        ],
        correct: 1,
        feedback: `A négyzetnek $4$ csúcsa, $4$ egyenlő hosszúságú oldala és $4$ derékszöge van.`,
      },
      {
        question: `Egy négyszög három belső szöge $80^\\circ$, $110^\\circ$ és $95^\\circ$. Hány fokos a negyedik szöge?`,
        levels: FELSO,
        options: ['$65^\\circ$', '$75^\\circ$', '$85^\\circ$'],
        correct: 1,
        feedback: `A négyszög belső szögeinek összege $360^\\circ$: $360^\\circ - (80^\\circ + 110^\\circ + 95^\\circ) = 360^\\circ - 285^\\circ = \\mathbf{75^\\circ}$.`,
      },
      {
        question: `Melyik négyszögnek **merőlegesek** az átlói egymásra?`,
        levels: HATODIK,
        options: ['Téglalap', 'Rombusz és deltoid', 'Általános paralelogramma'],
        correct: 1,
        feedback: `A **rombusz** és a **deltoid** (valamint a négyzet) átlói mindig derékszöget zárnak be egymással.`,
      },
      {
        question: `Hány átlója van egy konvex **hatszögnek** összesen?`,
        levels: NYOLCADIK,
        options: ['$6$', '$9$', '$12$'],
        correct: 1,
        feedback: `$d = \\dfrac{6 \\cdot (6 - 3)}{2} = \\dfrac{6 \\cdot 3}{2} = \\mathbf{9}$ átló.`,
      },
      {
        question: `Hány fokos a **szabályos nyolcszög** egy belső szöge?`,
        levels: NYOLCADIK,
        options: ['$120^\\circ$', '$135^\\circ$', '$144^\\circ$'],
        correct: 1,
        feedback: `Egy külső szög $\\dfrac{360^\\circ}{8} = 45^\\circ$, tehát egy belső szög $180^\\circ - 45^\\circ = \\mathbf{135^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a Kidolgozott feladatok fülön a lépésről lépésre megoldott sokszöges és felvételi feladatokat!`,
  },
];
