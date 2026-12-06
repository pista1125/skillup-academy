import type { ExamType, LessonBlock } from '../../../types';
import {
  BasicShapesGridFigure,
  CyclicTangentialQuadFigure,
  PolygonDiagonalsFigure,
  QuadAnglePuzzleFigure,
  QuadDiagonalsCompareFigure,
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
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <BasicShapesGridFigure
        cols={11}
        rows={5}
        title="Négyzet (3×3) és téglalap (4×2) összehasonlítása"
        shapes={[
          {
            vertices: [
              [1, 1],
              [4, 1],
              [4, 4],
              [1, 4],
            ],
            label: 'Négyzet (4 egyenlő oldal)',
            labelPos: [2.5, 4.7],
            fill: 'rgba(79, 70, 229, 0.14)',
            stroke: '#4f46e5',
            rightAngles: [0, 1, 2, 3],
          },
          {
            vertices: [
              [6, 1.5],
              [10, 1.5],
              [10, 3.5],
              [6, 3.5],
            ],
            label: 'Téglalap (szemköztiek egyenlők)',
            labelPos: [8, 4.7],
            fill: 'rgba(124, 58, 237, 0.14)',
            stroke: '#7c3aed',
            rightAngles: [0, 1, 2, 3],
          },
        ]}
      />
    ),
    caption: 'Mind a négyzetnek, mind a téglalapnak 4 derékszöge van, de a négyzetnek mind a 4 oldala egyenlő hosszú.',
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

  // ── 5 (6–8. o.). Átlók tulajdonságai a nevezetes négyszögekben ──
  {
    type: 'section',
    title: 'Átlók tulajdonságai a nevezetes négyszögekben',
    levels: FELSO,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `A felvételi egyik leggyakoribb felismerési feladata, hogy **csak az átlók tulajdonságaiból** kell kitalálnod, melyik négyszögről van szó! Az alábbi ábra és összehasonlító táblázat egy helyen mutatja a legfontosabb különbségeket.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <QuadDiagonalsCompareFigure />,
    caption: 'A paralelogrammában felezik egymást az átlók; a téglalapban ráadásul egyenlők is; a rombuszban merőlegesen felezik egymást; a deltoidban merőlegesek, de csak az egyik felezi a másikat.',
  },
  {
    type: 'rule',
    title: 'Átlók összehasonlító táblázata (igen / nem)',
    levels: FELSO,
    body: `| Négyszög | Egyenlő hosszúak? | Felezik egymást? | Merőlegesek? | Felezik a belső szögeket? |
|---|---|---|---|---|
| **Húrtrapéz** | **Igen** | Nem (általában) | Nem (általában) | Nem |
| **Paralelogramma** | Nem (általában) | **Igen** | Nem (általában) | Nem |
| **Téglalap** | **Igen** | **Igen** | Nem (általában) | Nem |
| **Rombusz** | Nem (általában) | **Igen** | **Igen** | **Igen** (mindkettő) |
| **Deltoid** | Nem (általában) | Csak az egyik a másikat | **Igen** | Csak az egyik átló |
| **Négyzet** | **Igen** | **Igen** | **Igen** | **Igen** (mindkettő) |`,
  },
  {
    type: 'tip',
    title: 'Három gyors azonosító szabály az átlók alapján',
    levels: FELSO,
    body: `- Ha az átlók **felezik egymást**, a négyszög biztosan **paralelogramma** (vagy annak speciális esete).
- Ha az átlók **egyenlők és felezik egymást**, akkor **téglalap** (vagy négyzet).
- Ha az átlók **merőlegesen felezik egymást**, akkor **rombusz** (vagy négyzet).`,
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

  // ── 6b (6–8. o.). Négyszögek szögarányai és felismerése ──────
  {
    type: 'section',
    title: 'Négyszögek szögarányai és felismerése tulajdonságok alapján',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Szögarányok és „Melyik négyszög vagyok?” azonosítás',
    levels: FELSO,
    body: `1. **Szögarányok általános négyszögben:** ha a négy belső szög aránya $p : q : r : s$, akkor:
   $$
   (p + q + r + s)x = 360^\\circ \\quad \\Longrightarrow \\quad x = \\frac{360^\\circ}{p + q + r + s}.
   $$
   Például $2 : 3 : 4 : 3$ aránynál $12x = 360^\\circ \\Rightarrow x = 30^\\circ$, tehát a szögek $60^\\circ, 90^\\circ, 120^\\circ, 90^\\circ$.
2. **Szomszédos szögek aránya paralelogrammában és rombuszban:** mivel két szomszédos szög összege $180^\\circ$, például $2 : 7$ arány esetén elég felírni: $2x + 7x = 180^\\circ \\Rightarrow x = 20^\\circ$, így a szögek $40^\\circ$ és $140^\\circ$.

| Felvételi nyomravezető leírás | A keresett négyszög |
|---|---|
| Minden oldala egyenlő, de nincs derékszöge | **Rombusz** (nem négyzet) |
| Átlói egyenlők és felezik egymást, de nem merőlegesek | **Téglalap** (nem négyzet) |
| Átlói merőlegesek, de csak az egyik felezi a másikat | **Deltoid** (nem rombusz) |
| Pontosan egy pár párhuzamos oldala van, és átlói egyenlők | **Húrtrapéz** |
| Mindkét szemközti oldalpárja párhuzamos, szomszédos szögei $70^\\circ$ és $110^\\circ$ | **Paralelogramma** (vagy rombusz) |`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a trapéz egy száron fekvő szögeit a szemközti szögekkel',
    levels: FELSO,
    wrong: `„Egy trapéz egyik szöge $65^\\circ$, tehát a vele szemközti szöge $180^\\circ - 65^\\circ = 115^\\circ$.”`,
    why: `Általános trapézban nem a szemközti, hanem az **egy száron fekvő** (a két párhuzamos alap között elhelyezkedő) két szög összege $180^\\circ$! (A szemközti szögek összege csak a húrtrapézban $180^\\circ$.)`,
    right: `Mindig nézd meg, melyik két oldal a **párhuzamos alap** ($a \\parallel c$): az őket összekötő **egy-egy szár** két végén lévő szög összege $180^\\circ$!`,
  },
  {
    type: 'tip',
    title: 'Paralelogrammában felezd meg a számolást!',
    levels: FELSO,
    body: `Paralelogramma vagy rombusz szögarányos feladatánál nem kell mind a négy szöget összeadni $360^\\circ$-ra! Elég a **két különböző szomszédos szöget** összeadni $180^\\circ$-ra — kisebb számokkal számolsz, így kevesebb a számolási hiba.`,
  },

  // ── 7 (8. o.). A négyszögek családfája és „Igaz vagy hamis?” állítások ──
  {
    type: 'section',
    title: 'A négyszögek családfája és „Igaz vagy hamis?” állítások',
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
    title: 'A legfontosabb „minden … egyben …” igazságok és tipikus csapdák',
    levels: NYOLCADIK,
    body: `- **Minden paralelogramma trapéz is** (mert ha két pár oldala párhuzamos, akkor legalább egy pár is biztosan párhuzamos). *Fordítva nem igaz!*
- **Minden téglalap és minden rombusz paralelogramma is** (ezért egyben trapéz is).
- **Minden rombusz deltoid is** (mert ha mind a $4$ oldala egyenlő, akkor $2$-$2$ szomszédos oldala is egyenlő).
- **A négyzet egyszerre téglalap és rombusz** (a „családfa” legbelső, legszigorúbb tagja: minden speciális négyszög tulajdonságát örökli!).

| Gyakori felvételi állítás | Igaz / Hamis | Indoklás vagy ellenpélda |
|---|---|---|
| „Minden téglalap húrtrapéz is.” | **Igaz** | Van párhuzamos oldalpárja, és a szárai egyenlő hosszúak. |
| „Minden deltoidnak van párhuzamos oldalpárja.” | **Hamis** | Ellenpélda: egy általános, hegyes csúcsú deltoid. |
| „Van olyan rombusz, amelynek az átlói egyenlők.” | **Igaz** | A **négyzet** olyan rombusz, amelynek az átlói is egyenlők. |
| „Ha egy négyszög átlói merőlegesek, akkor rombusz.” | **Hamis** | A deltoid (vagy bármely merőleges átlójú általános négyszög) átlói is merőlegesek! |`,
  },
  {
    type: 'mistake',
    title: 'Megfordítja a halmazkapcsolatot („minden paralelogramma téglalap”)',
    levels: NYOLCADIK,
    wrong: `„Mivel a téglalap paralelogramma, ezért minden paralelogramma téglalap, vagyis az átlói egyenlők.”`,
    why: `A halmazkapcsolat **egyirányú**! A téglalap egy speciális paralelogramma (amelynek a szögei derékszögek), de egy ferde paralelogramma szögei nem derékszögek, és az átlói sem egyenlő hosszúak.`,
    right: `Mindig a **szűkebb (speciálisabb)** alakzat tartalmazza a **bővebb** tulajdonságait: minden téglalap paralelogramma, de nem minden paralelogramma téglalap.`,
  },

  // ── 8 (8. o.). Konvex sokszögek belső szögei és átlói ──────────
  {
    type: 'section',
    title: 'Konvex sokszögek belső szögei és átlói',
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
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PolygonDiagonalsFigure n={5} mode="all" />,
    caption: 'Az ötszög az egyetlen sokszög, amelynek pontosan annyi átlója van, ahány oldala: d = 5 · (5 − 3) / 2 = 5.',
  },

  // ── 9 (8. o.). Szabályos sokszögek, húr- és érintőnégyszögek ───
  {
    type: 'section',
    title: 'Szabályos sokszögek, húr- és érintőnégyszögek',
    levels: NYOLCADIK,
  },
  {
    type: 'definition',
    term: 'Szabályos sokszög',
    levels: NYOLCADIK,
    body: `A **szabályos sokszög** olyan konvex sokszög, amelynek **minden oldala egyenlő hosszúságú** és **minden belső szöge egyenlő**.
Általánosan, egy szabályos $n$-szögben:
$$
\\text{egy külső szög} = \\frac{360^\\circ}{n}, \\qquad \\text{egy belső szög} = 180^\\circ - \\frac{360^\\circ}{n} = \\frac{(n - 2) \\cdot 180^\\circ}{n}.
$$

| Oldalszám ($n$) | Neve | Egy külső szög | Egy belső szög | Összes átló ($d$) |
|---|---|---|---|---|
| $3$ | Szabályos háromszög | $120^\\circ$ | $60^\\circ$ | $0$ |
| $4$ | Négyzet | $90^\\circ$ | $90^\\circ$ | $2$ |
| $5$ | Szabályos ötszög | $72^\\circ$ | $108^\\circ$ | $5$ |
| $6$ | Szabályos hatszög | $60^\\circ$ | $120^\\circ$ | $9$ |
| $8$ | Szabályos nyolcszög | $45^\\circ$ | $135^\\circ$ | $20$ |
| $10$ | Szabályos tízszög | $36^\\circ$ | $144^\\circ$ | $35$ |`,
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
  {
    type: 'rule',
    title: 'Húrnégyszögek és érintőnégyszögek alaptulajdonságai',
    levels: NYOLCADIK,
    body: `Két különleges négyszögcsoport a körhöz kapcsolódik:
- **Húrnégyszög** (minden csúcsa egy közös körön fekszik): pontosan akkor létezik köré írható kör, ha **szemközti szögeinek összege $180^\\circ$** ($\\alpha + \\gamma = \\beta + \\delta = 180^\\circ$). Mindig húrnégyszög a **négyzet**, a **téglalap** és a **húrtrapéz**.
- **Érintőnégyszög** (mind a négy oldala érint egy belső kört): pontosan akkor létezik beleírható kör, ha **szemközti oldalainak összege egyenlő** ($a + c = b + d$). Mindig érintőnégyszög a **négyzet**, a **rombusz** és a **deltoid**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CyclicTangentialQuadFigure />,
    caption: 'Húrnégyszögben a szemközti szögek összege 180°, érintőnégyszögben a szemközti oldalak összege egyenlő.',
  },

  // ── 9b (6–8. o.). Sokszöges felvételi feladatok ellenőrzése és csapdák ──
  {
    type: 'section',
    title: 'Sokszöges felvételi feladatok ellenőrzése és csapdák',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Három gyors ellenőrzési pont minden négyszöges feladat végén',
    levels: HATODIK,
    body: `Mielőtt leírod a választ, ellenőrizd ezt a három pontot:
1. **Szögösszeg = $360^\\circ$?** Add össze a négyszög mind a négy belső szögét — pontosan $360^\\circ$-nak kell kijönnie!
2. **Trapéz kontra paralelogramma:** trapéznál csak az *egy száron* fekvő szögek összege $180^\\circ$; paralelogrammánál a szemközti szögek egyenlők, a szomszédosak összege $180^\\circ$.
3. **Átlók ellenőrzése:** a téglalap átlói egyenlők, a rombusz átlói merőlegesek — és csak a négyzetnél teljesül mindkettő egyszerre!`,
  },
  {
    type: 'rule',
    title: 'Öt gyors ellenőrzési pont minden sokszöges feladat végén',
    levels: NYOLCADIK,
    body: `Mielőtt leírod a végeredményt, fuss végig ezen az öt ponton:
1. **Ne keverd az $(n - 2)$-t és az $(n - 3)$-at!** Egy csúcsból $n - 3$ **átló** indul, és ezek $n - 2$ **háromszögre** bontják a sokszöget (ezért a belső szögösszeg $(n - 2) \\cdot 180^\\circ$).
2. **Osztottál $2$-vel az összes átlónál?** A képlet $d = \\dfrac{n(n - 3)}{2}$ — a $2$-vel való osztás nélkül minden átlót kétszer számolsz!
3. **Belső vagy külső szöget kérdeztek?** Szabályos $n$-szögnél a külső szög $\\dfrac{360^\\circ}{n}$, a belső szög $180^\\circ - \\dfrac{360^\\circ}{n}$ (nagyobb $n$-nél a belső szög nő, a külső csökken).
4. **Családfa iránya:** a szűkebb (speciálisabb) alakzat mindig eleme a tágabbnak (pl. minden négyzet rombusz és téglalap, de fordítva hamis).
5. **Húr- kontra érintőnégyszög:** húrnégyszög = szemközti *szögek* összege $180^\\circ$; érintőnégyszög = szemközti *oldalak* összege egyenlő.`,
  },
  {
    type: 'tip',
    title: 'Képlet-ellenőrző próba kis oldalszámmal (n = 3 és n = 4)',
    levels: FELSO,
    body: `Ha a vizsgán bizonytalan vagy egy sokszögképletben, **helyettesítsd be az $n = 3$ (háromszög) és az $n = 4$ (négyszög) értékeket**!
- Háromszögnél ($n = 3$) a belső szögösszeg $180^\\circ$, az átlók száma $0$.
- Négyszögnél ($n = 4$) a belső szögösszeg $360^\\circ$, az átlók száma $2$.
Ha a képleted mindkét esetre a helyes számot adja, akkor biztosan jól emlékeztél rá!`,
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
