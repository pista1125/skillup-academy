import type { ExamType, LessonBlock } from '../../../types';
import {
  BasicShapesGridFigure,
  PolygonDiagonalsFigure,
  QuadAnglePuzzleFigure,
  RegularPolygonAnglesFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const negyszogekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a sokszöges feladatok általában **négyzethálón** vagy **állítások eldöntésével** jelennek meg: meg kell számolnod egy alakzat oldalait, csúcsait, derékszögeit és átlóit, vagy ki kell egészítened egy megkezdett négyzetet, téglalapot.`,
    typicalTasks: [
      'Hány oldala, csúcsa és derékszöge van a négyzethálóra rajzolt sokszögnek?',
      'Egy téglalap két szomszédos oldala 4 cm és 7 cm hosszú. Milyen hosszú a másik két oldala?',
      'Hány átlót lehet húzni az ábrázolt négyszögben vagy ötszögben?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már megjelenik mind a **hat nevezetes négyszög** (trapéz, paralelogramma, rombusz, deltoid, téglalap, négyzet) oldal-, szög- és átlótulajdonsága, valamint a **négyszögek $360^\\circ$-os belső szögösszegére** épülő szögszámítás.`,
    typicalTasks: [
      'Melyik négyszög átlói felezik egymást merőlegesen, de nem feltétlenül egyenlő hosszúak?',
      'Egy trapéz három szöge ismert; számítsd ki a negyedik szögét!',
      'Egy paralelogramma egyik szöge 36°-kal nagyobb a mellette lévőnél. Mekkorák a szögei?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a négyszögek **halmazkapcsolatai („családfája”)**, a konvex $n$-szögek **belső szögösszege** és **átlóinak száma**, valamint a **szabályos sokszögek** belső és külső szögei alkotják a fő feladattípusokat.`,
    typicalTasks: [
      'Döntsd el igaz–hamis állításokkal, melyik négyszög melyik másiknak a speciális esete!',
      'Hány átlója van egy 9 oldalú konvex sokszögnek, és mennyi a belső szögeinek összege?',
      'Egy szabályos sokszög egy belső szöge 150°. Hány oldala van a sokszögnek?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ───────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Sokszög oldalai, csúcsai és átlói négyzethálón',
    difficulty: 1,
    basedOn: 'Sokszögek alapjai: oldalak, csúcsok, átlók',
    levels: NEGYEDIK,
    problem: `Nézd meg a négyzethálón látható zöld sokszöget!
a) Hány oldala és hány csúcsa van ennek a sokszögnek, és mi a neve?
b) Hány átlója van, ha a piros csúcsból az összes többi nem szomszédos csúcsba húzunk átlót?`,
    figure: (
      <BasicShapesGridFigure
        cols={7}
        rows={5}
        title="Sokszög a négyzethálón"
        highlightVertex={4}
        shapes={[
          {
            vertices: [
              [1, 3],
              [2, 1],
              [5, 1],
              [6, 3],
              [3.5, 4.3],
            ],
            fill: 'rgba(5, 150, 105, 0.14)',
            stroke: '#059669',
          },
        ]}
        maxWidth={360}
      />
    ),
    steps: [
      {
        text: `**a)** Haladjunk körbe az alakzat mentén: **$5$ egyenes oldal** határolja, és ezek **$5$ csúcsban** találkoznak. Az $5$ oldalú sokszög neve **ötszög**.`,
      },
      {
        text: `**b)** Válasszunk ki egy csúcsot! Az $5$ csúcsból $1$ önmaga, és $2$ közvetlen szomszédja (oda oldalak vezetnek).
Marad $5 - 1 - 2 = \\mathbf{2}$ nem szomszédos csúcs, tehát egy csúcsból pontosan **$2$ átló** húzható!`,
      },
    ],
    answer: `a) $5$ oldala és $5$ csúcsa van, neve **ötszög**; b) egy csúcsból **$2$ átló** húzható.`,
  },
  {
    type: 'example',
    title: 'Négyszög felismerése a tulajdonságai alapján',
    difficulty: 1,
    basedOn: 'A speciális négyszögek fajtái és tulajdonságai',
    levels: HATODIK,
    problem: `Melyik nevezetes négyszögre igazak együtt az alábbi tulajdonságok?
1. Mind a négy oldala egyenlő hosszú.
2. Átlói merőlegesek egymásra és felezik egymást.
3. Nem minden szöge derékszög (szögei például $60^\\circ$ és $120^\\circ$).`,
    steps: [
      {
        text: `Az $1$. feltétel szerint mind a négy oldal egyenlő: ez csak a **rombuszra** és a **négyzetre** igaz.`,
      },
      {
        text: `A $3$. feltétel kizárja a négyzetet (mert a négyzet minden szöge $90^\\circ$-os derékszög). A **rombusz** átlói valóban merőlegesen felezik egymást, és a szemközti szögei lehetnek $60^\\circ$ és $120^\\circ$-osak.`,
      },
    ],
    answer: `A keresett négyszög a **rombusz**.`,
  },
  {
    type: 'example',
    title: 'Halmazkapcsolatok a négyszögek családfájában',
    difficulty: 1,
    basedOn: 'A négyszögek családfája és halmazkapcsolatai',
    levels: NYOLCADIK,
    problem: `Döntsd el az alábbi három állításról, hogy **igaz** vagy **hamis**!
a) Minden rombusz egyben deltoid is.
b) Minden paralelogramma egyben téglalap is.
c) Van olyan trapéz, amelynek minden szöge derékszög.`,
    steps: [
      {
        text: `**a) Igaz:** a deltoid definíciója szerint van $2$-$2$ egyenlő szomszédos oldala. A rombusz mind a $4$ oldala egyenlő, így szomszédos oldalai is egyenlők.`,
      },
      {
        text: `**b) Hamis:** a téglalap minden szöge derékszög, míg egy általános paralelogrammának lehetnek hegyes- és tompaszögei is.`,
      },
      {
        text: `**c) Igaz:** a **téglalap** és a **négyzet** is rendelkezik párhuzamos oldalpárral (tehát trapézok!), és minden szögük derékszög.`,
      },
    ],
    answer: `a) Igaz; b) Hamis; c) Igaz.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Téglalap és négyzet hiányzó oldalai és derékszögei',
    difficulty: 2,
    basedOn: 'Négyzet, téglalap és derékszögek',
    levels: NEGYEDIK,
    problem: `Egy téglalap két szomszédos oldalának hossza $5$ cm és $9$ cm.
a) Milyen hosszú a téglalap másik két oldala?
b) Hány derékszöge és hány átlója van ennek a téglalapnak?
c) Ha az $5$ cm-es oldalakat megtartjuk, milyen hosszúra kell rövidíteni a $9$ cm-es oldalakat, hogy **négyzetet** kapjunk?`,
    steps: [
      {
        text: `**a)** A téglalap **szemközti oldalai egyenlő hosszúak**, ezért az egyik $5$ cm-es oldallal szemben is **$5$ cm**, a $9$ cm-essel szemben pedig **$9$ cm** hosszú oldal van.`,
      },
      {
        text: `**b)** A téglalapnak minden szöge derékszög, tehát **$4$ derékszöge** van, és két nem szomszédos csúcspárját összekötve **$2$ átlója** van.`,
      },
      {
        text: `**c)** A négyzetnek **mind a négy oldala egyenlő**, ezért a hosszabb oldalakat **$5$ cm**-re kell rövidíteni.`,
      },
    ],
    answer: `a) $5$ cm és $9$ cm; b) $4$ derékszög és $2$ átló; c) $5$ cm-re kell rövidíteni.`,
  },
  {
    type: 'example',
    title: 'Hiányzó szögek trapézban és deltoidban',
    difficulty: 2,
    basedOn: 'A négyszög belső szögeinek összege és szögszámítás',
    levels: HATODIK,
    problem: `a) Az ábrán látható $ABCD$ trapéz $AB$ és $CD$ oldala párhuzamos. Számítsd ki a hiányzó $\\delta$ és $\\gamma$ szögeket, ha $\\alpha = 65^\\circ$ és $\\beta = 80^\\circ$!
b) Egy deltoid két különböző hosszú oldal által közrefogott két szemközti szöge egyaránt $105^\\circ$, a harmadik szöge $110^\\circ$. Hány fokos a negyedik szöge?`,
    figure: (
      <QuadAnglePuzzleFigure
        vertices={[
          { name: 'A', x: 55, y: 180, label: '65°' },
          { name: 'B', x: 275, y: 180, label: '80°' },
          { name: 'C', x: 245, y: 65, label: 'γ', isUnknown: true },
          { name: 'D', x: 100, y: 65, label: 'δ', isUnknown: true },
        ]}
        parallelEdges={[
          { a: 0, b: 1, count: 1 },
          { a: 3, b: 2, count: 1 },
        ]}
        ariaText="ABCD trapéz az A és B csúcsnál 65° és 80°-kal, a C és D csúcsnál ismeretlen szögekkel"
      />
    ),
    steps: [
      {
        text: `**a)** A trapézban az egy száron fekvő két szög összege $180^\\circ$:
- Az $AD$ száron: $\\delta = 180^\\circ - 65^\\circ = \\mathbf{115^\\circ}$.
- A $BC$ száron: $\\gamma = 180^\\circ - 80^\\circ = \\mathbf{100^\\circ}$.
*(Ellenőrzés: $65^\\circ + 80^\\circ + 100^\\circ + 115^\\circ = 360^\\circ$.)*`,
      },
      {
        text: `**b)** A deltoid belső szögeinek összege $360^\\circ$. Három szöge $105^\\circ$, $105^\\circ$ és $110^\\circ$:
$$
360^\\circ - (105^\\circ + 105^\\circ + 110^\\circ) = 360^\\circ - 320^\\circ = \\mathbf{40^\\circ}.
$$`,
      },
    ],
    answer: `a) $\\delta = 115^\\circ$, $\\gamma = 100^\\circ$; b) $40^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Szabályos sokszög belső és külső szöge, valamint átlói',
    difficulty: 2,
    basedOn: 'Konvex sokszögek belső szögei, átlói és szabályos sokszögek',
    levels: NYOLCADIK,
    problem: `Az ábrán egy **szabályos nyolcszög** látható egy csúcsánál a belső ($\\alpha$) és a külső ($\\beta$) szögével.
a) Hány fokos a $\\beta$ külső és az $\\alpha$ belső szög?
b) Hány átlója van összesen a nyolcszögnek?`,
    figure: (
      <RegularPolygonAnglesFigure
        n={8}
        interiorLabel="α"
        exteriorLabel="β"
        ariaText="Szabályos nyolcszög ismeretlen α belső és β külső szögével"
      />
    ),
    steps: [
      {
        text: `**a)** A szabályos $n$-szög ($n = 8$) külső szögei egyenlők, és összegük $360^\\circ$:
$$
\\beta = \\frac{360^\\circ}{8} = \\mathbf{45^\\circ}.
$$
A belső szög a külső szög kiegészítő szöge:
$$
\\alpha = 180^\\circ - 45^\\circ = \\mathbf{135^\\circ}.
$$`,
      },
      {
        text: `**b)** A konvex $n$-szög összes átlóinak száma:
$$
d = \\frac{n(n - 3)}{2} = \\frac{8 \\cdot (8 - 3)}{2} = \\frac{8 \\cdot 5}{2} = \\mathbf{20\\text{ átló}}.
$$`,
      },
    ],
    answer: `a) $\\beta = 45^\\circ$, $\\alpha = 135^\\circ$; b) $20$ átló.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ─────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Lépcsős sokszög vizsgálata négyzethálón',
    difficulty: 3,
    basedOn: 'Alakzatok négyzethálón és átlók',
    levels: NEGYEDIK,
    problem: `Nézd meg a négyzethálóra rajzolt lila „lépcsős” sokszöget!
a) Hány **oldala** és hány **csúcsa** van ennek az alakzatnak?
b) Hány **derékszöge** van belül (ahol a belső sarok pont olyan, mint a négyzet sarka)?
c) Hány csúcsnál „horpad be” az alakzat (ott nagyobb a belső sarok, mint a derékszög)?`,
    figure: (
      <BasicShapesGridFigure
        cols={8}
        rows={6}
        showRightAngles={false}
        title="Lépcsős sokszög a négyzethálón"
        shapes={[
          {
            vertices: [
              [1, 5],
              [7, 5],
              [7, 3],
              [5, 3],
              [5, 2],
              [3, 2],
              [3, 1],
              [1, 1],
            ],
            fill: 'rgba(124, 58, 237, 0.14)',
            stroke: '#7c3aed',
          },
        ]}
        maxWidth={380}
      />
    ),
    steps: [
      {
        text: `**a)** Induljunk el a bal alsó sarokból az óramutató járásával ellentétesen, és számoljuk a szakaszokat:
$1.$ alul ($6$ egység jobbra), $2.$ jobbra fel ($2$ egység), $3.$ balra ($2$ egység), $4.$ fel ($1$ egység), $5.$ balra ($2$ egység), $6.$ fel ($1$ egység), $7.$ balra ($2$ egység), $8.$ le ($4$ egység).
Összesen **$8$ oldala** és **$8$ csúcsa** van (ez egy **nyolcszög**).`,
      },
      {
        text: `**b)–c)** Vizsgáljuk meg mind a $8$ csúcsot!
- A $6$ kiálló külső sarok mindegyikénél egy vízszintes és egy függőleges rácsvonal találkozik belül: ez **$6$ derékszög**.
- A $2$ befelé ugró „lépcsőhajlatban” a belső szög sokkal nagyobb a derékszögnél (ott $3$ negyedfordulatnyi hely van belül): ez **$2$ behorpadó sarok**.`,
      },
    ],
    answer: `a) $8$ oldala és $8$ csúcsa van; b) $6$ derékszöge van; c) $2$ csúcsnál horpad be.`,
  },
  {
    type: 'example',
    title: 'Paralelogramma szögeinek meghatározása szögaránnyal',
    difficulty: 3,
    basedOn: 'A négyszög belső szögeinek összege és szögszámítás',
    levels: HATODIK,
    problem: `Egy paralelogramma egyik szöge $36^\\circ$-kal nagyobb a mellette lévő szögénél. Mekkorák a paralelogramma szögei?`,
    steps: [
      {
        text: `A paralelogrammában két szomszédos szög összege mindig **$180^\\circ$**.
Ha mindkét szög akkora lenne, mint a kisebbik, akkor az összegük $180^\\circ - 36^\\circ = 144^\\circ$ lenne.`,
      },
      {
        text: `Így a kisebbik szög:
$$
\\alpha = \\frac{144^\\circ}{2} = \\mathbf{72^\\circ}.
$$
A nagyobbik szomszédos szög $36^\\circ$-kal nagyobb:
$$
\\beta = 72^\\circ + 36^\\circ = \\mathbf{108^\\circ}.
$$`,
      },
      {
        text: `A paralelogramma szemközti szögei egyenlők, tehát a négy belső szög: $72^\\circ$, $108^\\circ$, $72^\\circ$, $108^\\circ$. *(Ellenőrzés: $72^\\circ + 108^\\circ + 72^\\circ + 108^\\circ = 360^\\circ$.)*`,
      },
    ],
    answer: `A paralelogramma szögei **$72^\\circ, 108^\\circ, 72^\\circ, 108^\\circ$**.`,
  },
  {
    type: 'example',
    title: 'Sokszög oldalszámának meghatározása átlók számából',
    difficulty: 3,
    basedOn: 'Konvex sokszögek belső szögei, átlói és szabályos sokszögek',
    levels: NYOLCADIK,
    problem: `Egy konvex sokszögnek összesen **$27$ átlója** van.
a) Hány oldala van ennek a sokszögnek?
b) Mennyi a belső szögeinek összege?
c) Ha ez a sokszög **szabályos** volna, mekkora lenne egy belső szöge?`,
    steps: [
      {
        text: `**a)** Írjuk fel az összes átló számát megadó összefüggést:
$$
\\frac{n(n - 3)}{2} = 27 \\implies n(n - 3) = 54.
$$
Keressünk két olyan pozitív egész számot, amelyek különbsége $3$, szorzatuk pedig $54$:
$9 \\cdot 6 = 54$, tehát **$n = 9$** (kilencszög).`,
      },
      {
        text: `**b)** A kilencszög belső szögeinek összege:
$$
(9 - 2) \\cdot 180^\\circ = 7 \\cdot 180^\\circ = \\mathbf{1260^\\circ}.
$$`,
      },
      {
        text: `**c)** Szabályos kilencszögben egy külső szög $\\dfrac{360^\\circ}{9} = 40^\\circ$, ezért egy belső szög $180^\\circ - 40^\\circ = \\mathbf{140^\\circ}$ (ellenőrzésként: $1260^\\circ : 9 = 140^\\circ$).`,
      },
    ],
    answer: `a) $9$ oldala van; b) belső szögeinek összege $1260^\\circ$; c) szabályos esetben egy belső szöge $140^\\circ$.`,
  },

  // ── Tipikus hibák ───────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A sokszög oldalait is beleszámolja az átlók közé',
    levels: NEGYEDIK,
    wrong: `„Egy hatszög egy csúcsából $5$ átló húzható, mert $5$ másik csúcs van rajta kívül.”`,
    why: `A két közvetlen szomszédos csúcsba a hatszög **oldalai** vezetnek, nem átlók!`,
    right: `Mindig vond le a kiválasztott csúcsot **és a két szomszédját** is: $6 - 3 = \\mathbf{3}$ átló indul egy csúcsból.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a rombusz és a téglalap átlóit',
    levels: FELSO,
    wrong: `„A rombusz átlói mindig egyenlő hosszúak, mert az oldalai is egyenlők.”`,
    why: `Egy elnyújtott („lapos”) rombusznál az egyik átló sokkal hosszabb, mint a másik! Az átlók **egyenlő hosszúsága** a téglalapra (és a húrtrapézra, négyzetre) jellemző, a rombusz átlói **merőlegesen felezik** egymást.`,
    right: `Rombusz: egyenlő oldalak, **merőlegesen felező** átlók. Téglalap: derékszögek, **egyenlő hosszú**, felező átlók.`,
  },
  {
    type: 'tip',
    levels: NEGYEDIK,
    title: 'Ellenőrzés négyzetráccsal és hajtogatással',
    body: `Ha nem vagy biztos benne, hogy egy sarok **derékszög-e**, illeszd hozzá a vonalzód vagy egy füzetlap sarkát! Ha pontosan ráfekszik mindkét oldalára, akkor az a szög derékszög.`,
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Négyszög–sokszög gyorsellenőrző séta',
    body: `Ha kételkednél egy állításban (például: *„minden deltoid paralelogramma?”*), rajzolj magadnak egy nagyon elnyújtott vagy hegyes csúcsú **ellenpéldát**! Egy lapos deltoidnál azonnal látszik, hogy szemközti oldalai nem párhuzamosak.`,
  },

  // ── Így jöhet a felvételin ──────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Sokszögek tulajdonságai és kiegészítése négyzethálón (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Egy négyzethálóra egy **ötszöget** és egy **téglalapot** rajzoltak.
a) Írd le, hány oldala, hány csúcsa és hány átlója van összesen az **ötszögnek** (összesen hány átlót húzhatunk be az összes csúcsából)!
b) Egy téglalap rövidebb oldala $4$ cm, a hosszabb oldala kétszer akkora. Milyen hosszú a másik két oldala?
c) Milyen hosszúak annak a **négyzetnek** az oldalai, amelynek az átlói derékszöget zárnak be, és az egyik oldala $6$ cm?`,
    figure: (
      <PolygonDiagonalsFigure
        n={5}
        mode="clean"
        showLabels={false}
        ariaText="Ötszög csúcsaival és oldalaival"
        maxWidth={270}
      />
    ),
    steps: [
      {
        text: `**a)** Az ötszögnek **$5$ oldala** és **$5$ csúcsa** van. Ha mind az $5$ csúcsból behúzzuk az összes nem szomszédos csúcsba vezető szakaszt, egy „ötágú csillagot” kapunk: összesen **$5$ átlója** van.`,
      },
      {
        text: `**b)** A hosszabb oldal kétszerese a rövidebbnek: $2 \\cdot 4 = 8$ cm. A téglalap szemközti oldalai egyenlők, ezért a másik két oldal **$4$ cm** és **$8$ cm**.`,
      },
      {
        text: `**c)** A négyzet mind a négy oldala egyenlő hosszú, tehát mindegyik oldala **$6$ cm**.`,
      },
    ],
    answer: `a) $5$ oldal, $5$ csúcs, $5$ átló; b) $4$ cm és $8$ cm; c) mindegyik oldala $6$ cm.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes oldal- és csúcsszámért (5 és 5), 1 pont az ötszög összes átlójának számáért (5).`,
      `b) 2 pont: 1 pont a hosszabb oldal kiszámításáért (8 cm), 1 pont a szemközti oldalak megadásáért (4 cm és 8 cm).`,
      `c) 1 pont: a négyzet egyenlő oldalainak felismeréséért (6 cm).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Négyszögek azonosítása és szögszámítás (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `a) Az ábrán egy **derékszögű trapéz** látható: $A$-nál és $D$-nél derékszög van, $B$-nél pedig $58^\\circ$-os szög található. Hány fokos a $C$ csúcsnál lévő $\\gamma$ szög?
b) Egy másik négyszög átlói egyenlő hosszúak és felezik egymást, de **nem merőlegesek** egymásra. Nevezd meg ezt a négyszöget!
c) Egy **húrtrapéz** egyik alapon fekvő szöge $74^\\circ$. Mekkorák a húrtrapéz további szögei?`,
    figure: (
      <QuadAnglePuzzleFigure
        vertices={[
          { name: 'A', x: 70, y: 180, isRightAngle: true },
          { name: 'B', x: 270, y: 180, label: '58°' },
          { name: 'C', x: 215, y: 65, label: 'γ', isUnknown: true },
          { name: 'D', x: 70, y: 65, isRightAngle: true },
        ]}
        parallelEdges={[
          { a: 0, b: 1, count: 1 },
          { a: 3, b: 2, count: 1 },
        ]}
        ariaText="Derékszögű trapéz 58°-os és ismeretlen γ szöggel"
      />
    ),
    steps: [
      {
        text: `**a)** A derékszögű trapézban $A$ és $D$ szöge egyaránt $90^\\circ$, a $BC$ száron fekvő $B$ és $C$ szög összege pedig $180^\\circ$:
$$
\\gamma = 180^\\circ - 58^\\circ = \\mathbf{122^\\circ}.
$$
*(Ellenőrzés: $90^\\circ + 90^\\circ + 58^\\circ + 122^\\circ = 360^\\circ$.)*`,
      },
      {
        text: `**b)** Egyenlő hosszú, egymást felező átlója a **téglalapnak** és a négyzetnek van. Mivel **nem merőlegesek** egymásra, ez kizárja a négyzetet, tehát a keresett négyszög a **téglalap**.`,
      },
      {
        text: `**c)** A húrtrapézban az ugyanazon az alapon fekvő két szög egyenlő, tehát a másik alsó szög is **$74^\\circ$**. Az egy száron lévő két felső szög: $180^\\circ - 74^\\circ = \\mathbf{106^\\circ}$ és **$106^\\circ$**.`,
      },
    ],
    answer: `a) $\\gamma = 122^\\circ$; b) téglalap; c) $74^\\circ, 106^\\circ, 106^\\circ$.`,
    scoring: [
      `a) 2 pont: 1 pont a száron lévő szögek 180°-os összegének felírásáért, 1 pont a végeredményért (122°).`,
      `b) 2 pont: 1 pont az egyenlő, felező átlók alapján való szűkítésért, 1 pont a helyes válaszért (téglalap).`,
      `c) 2 pont: 1 pont a másik alsó szögért (74°), 1 pont a két felső szögért (106° és 106°).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Sokszög átlói, szabályos sokszög és halmazkapcsolatok (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Egy konvex sokszög belső szögeinek összege $1620^\\circ$. Hány oldala van a sokszögnek, és hány átlója van összesen?
b) Egy szabályos sokszög egyik belső szöge $150^\\circ$. Hány oldalú ez a szabályos sokszög?
c) Melyik az a négyszög, amelyre egyszerre igaz, hogy **trapéz, paralelogramma, téglalap, rombusz és deltoid** is?`,
    steps: [
      {
        text: `**a)** A belső szögek összege $(n - 2) \\cdot 180^\\circ = 1620^\\circ$:
$$
n - 2 = \\frac{1620^\\circ}{180^\\circ} = 9 \\implies n = \\mathbf{11}.
$$
A $11$-szög összes átlójának száma:
$$
d = \\frac{11 \\cdot (11 - 3)}{2} = \\frac{11 \\cdot 8}{2} = \\mathbf{44\\text{ átló}}.
$$`,
      },
      {
        text: `**b)** A külső szög $180^\\circ - 150^\\circ = 30^\\circ$. Mivel a külső szögek összege $360^\\circ$:
$$
n = \\frac{360^\\circ}{30^\\circ} = \\mathbf{12\\text{ oldalú}} \\text{ (szabályos tizenkétszög)}.
$$`,
      },
      {
        text: `**c)** A négyzet mind a négy oldala egyenlő és mind a négy szöge derékszög, így a „családfa” minden felsorolt halmazába beletartozik: a **négyzet**.`,
      },
    ],
    answer: `a) $11$ oldala és $44$ átlója van; b) $12$ oldalú; c) a **négyzet**.`,
    scoring: [
      `a) 3 pont: 1 pont az oldalszámért (11), 1 pont az átlóképlet felírásáért, 1 pont az átlók számáért (44).`,
      `b) 2 pont: 1 pont a külső szögért (30°), 1 pont az oldalszámért (12).`,
      `c) 1 pont: a helyes négyszög (négyzet) megnevezéséért.`,
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: `Ha szeretnéd átismételni a négyszögek tulajdonságait, a családfát vagy a sokszögek képleteit, térj vissza a Tananyag fülre!`,
  },
];
