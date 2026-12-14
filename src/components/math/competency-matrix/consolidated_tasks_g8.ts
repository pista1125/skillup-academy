// GENERÁLT FÁJL — ne szerkeszd kézzel! Forrás: tasks/<cella>/*.js (levels[8]).
// Újragenerálás: node src/components/math/competency-matrix/consolidate_local.mjs
export const COMPETENCY_TASKS: any[] = [
{
  id: 'G8-A-A-01',
  slotId: 'A-A-01',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'L alakú medence',
  difficulty: 5,
  scenario: 'Egy kerti medence alaprajza L alakú (a méretek a rajzon). A medence mindenhol **1,4 m** mély, függőleges falú.',
  question: 'Hány m³ víz fér a medencébe, ha színültig töltik?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 12,
      h: 8
    },
    cut: {
      w: 5,
      h: 3
    },
    unit: 'm'
  },
  options: ['81 m³', '113,4 m³', '121,5 m³', '134,4 m³'],
  answer: '113,4 m³',
  keywords: ['hasáb', 'térfogat', 'L alakú alaprajz'],
  solution: `**Alaplap (L alak):** a $12 \\times 8$-as téglalapból hiányzik egy $5 \\times 3$-as:
$T = 12 \\cdot 8 - 5 \\cdot 3 = 96 - 15 = 81$ m².

**Térfogat (hasáb):** $V = T \\cdot m = 81 \\cdot 1{,}4 = \\mathbf{113{,}4}$ m³.

*A 134,4 m³ akkor jönne ki, ha elfelejtenénk levonni a hiányzó sarkot.*`
},
{
  id: 'G8-A-A-02',
  slotId: 'A-A-02',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'A paralelogramma negyedik csúcsa',
  difficulty: 5,
  scenario: 'Az $ABCD$ paralelogramma három csúcsa: $A(-3; -1)$, $B(2; -1)$, $C(4; 3)$. A csúcsok betűzése körbe halad.',
  question: 'Mik a $D$ csúcs koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 6,
    yMin: -3,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: -3,
        y: -1
      },
      {
        label: 'B',
        x: 2,
        y: -1
      },
      {
        label: 'C',
        x: 4,
        y: 3
      }
    ],
    lines: [
      {
        x1: -3,
        y1: -1,
        x2: 2,
        y2: -1
      },
      {
        x1: 2,
        y1: -1,
        x2: 4,
        y2: 3
      }
    ]
  },
  options: ['(−1; 3)', '(1; 3)', '(−5; 3)', '(9; 3)'],
  answer: '(−1; 3)',
  keywords: ['koordináta-rendszer', 'paralelogramma', 'eltolás'],
  solution: `A paralelogrammában $\\overrightarrow{AD} = \\overrightarrow{BC}$.

$B \\to C$: $x$-ben $+2$, $y$-ban $+4$.

Ugyanígy $A$-ból: $D = (-3 + 2;\\ -1 + 4) = \\mathbf{(-1; 3)}$.

*A (9; 3) a B + C − A pont: az is paralelogrammát ad, de ott a csúcsok sorrendje A, B, D, C lenne.*`
},
{
  id: 'G8-A-A-03',
  slotId: 'A-A-03',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.2',
  thinkingSub: '2.4',
  title: 'Kockák a szállítódobozban',
  difficulty: 5,
  scenario: 'Egy szállítódoboz belső méretei **30 cm × 20 cm × 12 cm**. **4 cm** élű fakockákat pakolunk bele, szabályosan, a doboz éleivel párhuzamosan.',
  question: 'Legfeljebb hány fakocka fér a dobozba?',
  visual: {
    type: 'box3d',
    box: {
      l: 30,
      w: 20,
      h: 12
    },
    cubeEdge: 4,
    unit: 'cm'
  },
  options: ['90', '105', '112', '120'],
  answer: '105',
  keywords: ['befoglaló test', 'egészrész', 'kocka'],
  solution: `Irányonként csak **egész** számú kocka fér el:

- hosszában: $30 : 4 = 7{,}5 \\to 7$ kocka,
- szélességben: $20 : 4 = 5$ kocka,
- magasságban: $12 : 4 = 3$ kocka.

Összesen $7 \\cdot 5 \\cdot 3 = \\mathbf{105}$ kocka.

*A 112 a térfogatok hányadosa ($7200 : 64 = 112{,}5$) — de a fél kockányi rések nem tölthetők ki.*`
},
{
  id: 'G8-A-A-04',
  slotId: 'A-A-04',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Forgatás az origó körül',
  difficulty: 5,
  scenario: 'A $P(3; 1)$ pontot az origó körül **90°-kal pozitív irányba** (az óramutató járásával ellentétesen) elforgatjuk.',
  question: 'Mik a $P\'$ képpont koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    points: [
      {
        label: 'P',
        x: 3,
        y: 1
      },
      {
        label: 'O',
        x: 0,
        y: 0,
        color: '#0f172a'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 0,
        x2: 3,
        y2: 1,
        dashed: true
      }
    ]
  },
  options: ['(−1; 3)', '(1; −3)', '(−3; −1)', '(3; −1)'],
  answer: '(−1; 3)',
  keywords: ['elforgatás', 'koordináta-rendszer'],
  solution: `90°-os pozitív forgatásnál $(x; y) \\to (-y; x)$.

Ellenőrzés rajzzal: az $OP$ szakasz „3 jobbra, 1 fel”. Negyed fordulat balra után ebből „3 fel, 1 balra” lesz.

$P' = \\mathbf{(-1; 3)}$.

*Az (1; −3) a negatív irányú (óramutató járása szerinti) forgatás eredménye.*`
},
{
  id: 'G8-A-A-05',
  slotId: 'A-A-05',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.3',
  title: 'Átlós ösvény a kertben',
  difficulty: 4,
  scenario: 'Egy téglalap alakú park **24 m** hosszú és **10 m** széles. Az egyik sarkától a szemközti sarkáig egyenes ösvényt építenek.',
  question: 'Milyen hosszú lesz az ösvény?',
  visual: {
    type: 'figure',
    width: 12,
    height: 5.6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.5],
          [11.5, 0.5],
          [11.5, 5.1],
          [0.5, 5.1]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'line',
        from: [0.5, 0.5],
        to: [11.5, 5.1],
        color: '#92400e',
        dashed: true,
        width: 2.5
      },
      {
        kind: 'rightAngle',
        at: [11.5, 0.5],
        d1: [-1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [0.5, 0.5],
        to: [11.5, 0.5],
        text: '24 m',
        offset: -0.4
      },
      {
        kind: 'dim',
        from: [11.5, 0.5],
        to: [11.5, 5.1],
        text: '10 m',
        offset: -0.6
      }
    ]
  },
  options: ['22 m', '26 m', '30 m', '34 m'],
  answer: '26 m',
  keywords: ['Pitagorasz-tétel', 'átló', 'téglalap'],
  solution: `Az ösvény egy derékszögű háromszög átfogója, a befogók 24 m és 10 m.

$c = \\sqrt{24^2 + 10^2} = \\sqrt{576 + 100} = \\sqrt{676} = \\mathbf{26}$ m.

*A 34 m a két oldal összege — a kerülő út a park szélén.*`
},
{
  id: 'G8-A-A-06',
  slotId: 'A-A-06',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'Festék a szobához',
  difficulty: 7,
  scenario: 'Egy szoba alapja **5 m × 4 m**, belmagassága **2,6 m**. A négy falat két rétegben festik (a mennyezetet nem). Az ajtó és az ablak együtt **4,2 m²**, ezeket nem festik. **1 liter** festék **8 m²**-re elég, a festéket **2,5 literes** dobozokban árulják.',
  question: 'Legalább hány doboz festéket kell venni?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 4,
      h: 2.6
    },
    cubeEdge: null,
    unit: 'm'
  },
  options: ['3 doboz', '4 doboz', '5 doboz', '7 doboz'],
  answer: '5 doboz',
  keywords: ['felszín', 'téglatest', 'felfelé kerekítés'],
  solution: `**Falak:** a négy fal együtt egy téglalap, amelynek hossza a szoba kerülete:
$2 \\cdot (5 + 4) \\cdot 2{,}6 = 18 \\cdot 2{,}6 = 46{,}8$ m².

**Festendő:** $46{,}8 - 4{,}2 = 42{,}6$ m², két rétegben $85{,}2$ m².

**Festék:** $85{,}2 : 8 = 10{,}65$ liter.

**Dobozok:** $10{,}65 : 2{,}5 = 4{,}26$ — a 4 doboz nem elég, ezért **5 doboz** kell.

*3 doboz jönne ki egy réteggel, 7 a mennyezettel együtt.*`
},
{
  id: 'G8-A-A-07',
  slotId: 'A-A-07',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'Légvonalban a kincsig',
  difficulty: 5,
  scenario: 'A térkép rácsán egy egység a valóságban **50 m**. A hajó a $H(1; 1)$, a kincs a $K(7; 9)$ pontban van.',
  question: 'Milyen messze van légvonalban a kincs a hajótól?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 10,
    points: [
      {
        label: 'H',
        x: 1,
        y: 1
      },
      {
        label: 'K',
        x: 7,
        y: 9,
        color: '#16a34a'
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 1,
        x2: 7,
        y2: 9,
        dashed: true
      }
    ]
  },
  options: ['350 m', '500 m', '700 m', '1000 m'],
  answer: '500 m',
  keywords: ['Pitagorasz-tétel', 'koordináták', 'távolság'],
  solution: `A két pont közti eltérés: $x$-ben $7 - 1 = 6$, $y$-ban $9 - 1 = 8$ egység.

Légvonalban (Pitagorasz-tétel): $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ egység.

$10 \\cdot 50 = \\mathbf{500}$ m.

*A 700 m a rácsvonalak mentén mért út ($6 + 8 = 14$ egység).*`
},
{
  id: 'G8-A-A-08',
  slotId: 'A-A-08',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'Teniszlabdás henger',
  difficulty: 6,
  scenario: 'Három teniszlabdát egy henger alakú dobozban árulnak, egymás fölött. Egy labda átmérője **6,5 cm**, és a labdák pontosan kitöltik a doboz szélességét és magasságát.',
  question: 'Mekkora a doboz térfogata? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'cylinder',
    dLabel: 'd = 6,5 cm',
    hLabel: 'm = ?'
  },
  options: ['≈ 398 cm³', '≈ 647 cm³', '≈ 1294 cm³', '≈ 2587 cm³'],
  answer: '≈ 647 cm³',
  keywords: ['henger', 'térfogat', 'átmérő és sugár'],
  solution: `**Méretek:** $r = 6{,}5 : 2 = 3{,}25$ cm, $m = 3 \\cdot 6{,}5 = 19{,}5$ cm.

**Térfogat:** $V = r^2 \\pi \\cdot m \\approx 3{,}25^2 \\cdot 3{,}14 \\cdot 19{,}5 \\approx 10{,}56 \\cdot 3{,}14 \\cdot 19{,}5 \\approx \\mathbf{647}$ cm³.

*A 2587 cm³ akkor jön ki, ha a sugár helyett az átmérővel számolunk; a 398 cm³ a palást területe (nem térfogat).*`
},
{
  id: 'G8-A-A-09',
  slotId: 'A-A-09',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Két tükrözés egymás után',
  difficulty: 4,
  scenario: 'Az $A(2; 5)$ pontot először az $x$ tengelyre, majd a kapott pontot az $y$ tengelyre tükrözzük.',
  question: 'Hol lesz a végső képpont?',
  visual: {
    type: 'coordinateGrid',
    xMin: -6,
    xMax: 6,
    yMin: -6,
    yMax: 6,
    points: [
      {
        label: 'A',
        x: 2,
        y: 5
      }
    ]
  },
  options: ['(2; −5)', '(−2; 5)', '(−2; −5)', '(5; 2)'],
  answer: '(−2; −5)',
  keywords: ['tengelyes tükrözés', 'koordináta-rendszer'],
  solution: `1. $x$ tengelyre: az $y$ előjele változik → $(2; -5)$.
2. $y$ tengelyre: az $x$ előjele változik → $\\mathbf{(-2; -5)}$.

Érdekesség: a két tükrözés együtt egy **origóra vonatkozó középpontos tükrözés**.`
},
{
  id: 'G8-A-A-10',
  slotId: 'A-A-10',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Csempe a fürdőszobába',
  difficulty: 6,
  scenario: 'A fürdőszoba egyik falának **2,4 m × 1,8 m**-es részét csempézik **30 cm × 20 cm**-es csempékkel. A törések és vágások miatt **10%**-kal több csempét vesznek a szükségesnél. A csempét **15 darabos** dobozokban árulják.',
  question: 'Hány dobozzal kell venni?',
  visual: {
    type: 'rectangle',
    widthM: 2.4,
    heightM: 1.8,
    label: 'csempézendő falrész',
    fill: '#e0f2fe'
  },
  options: ['5 doboz', '6 doboz', '7 doboz', '8 doboz'],
  answer: '6 doboz',
  keywords: ['lefedés', 'százalék', 'felfelé kerekítés'],
  solution: `**Csempék száma:** $240 : 30 = 8$ oszlop, $180 : 20 = 9$ sor → $8 \\cdot 9 = 72$ csempe.
(Ellenőrzés területtel: $43\\,200 : 600 = 72$.)

**+10%:** $72 \\cdot 1{,}1 = 79{,}2$ → **80** csempe.

**Dobozok:** $80 : 15 = 5{,}33$ → **6 doboz**.

*5 doboz (75 csempe) a ráhagyás nélkül még elég lenne, de 10%-kal már nem.*`
},
{
  id: 'G8-A-A-11',
  slotId: 'A-A-11',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.2',
  thinkingSub: '2.4',
  title: 'Mennyi a levegő a dobozban?',
  difficulty: 7,
  scenario: 'Egy henger alakú gyertya átmérője **8 cm**, magassága **20 cm**. A legkisebb olyan téglatest alakú dobozba csomagolják, amelybe belefér.',
  question: 'A doboz térfogatának hány százalékát tölti ki a **levegő**? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'cylinder',
    dLabel: '8 cm',
    hLabel: '20 cm'
  },
  options: ['≈ 21,5%', '≈ 27,4%', '≈ 50%', '≈ 78,5%'],
  answer: '≈ 21,5%',
  keywords: ['befoglaló test', 'henger', 'százalékos arány'],
  solution: `**Doboz:** $8 \\times 8 \\times 20$ cm → $V_d = 1280$ cm³.

**Gyertya:** $V_h = 4^2 \\cdot 3{,}14 \\cdot 20 = 1004{,}8$ cm³.

**Levegő:** $1280 - 1004{,}8 = 275{,}2$ cm³.

**Arány:** $275{,}2 : 1280 \\approx 0{,}215$ → **≈ 21,5%**.

*A 78,5% a gyertya aránya; a 27,4% akkor jön ki, ha a levegőt a gyertya térfogatához viszonyítjuk.*`
},
{
  id: 'G8-A-A-12',
  slotId: 'A-A-12',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.3',
  title: 'A nyeregtető szára',
  difficulty: 4,
  scenario: 'Egy ház **8 m** széles, a nyeregtető gerince **3 m**-rel van a padlásfödém fölött, pontosan középen. A tető két oldala egyforma hosszú (egyenlő szárú háromszög).',
  question: 'Milyen hosszú a tető egyik ferde oldala (szára)?',
  visual: {
    type: 'figure',
    width: 10,
    height: 4.6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.6],
          [9, 0.6],
          [5, 3.6]
        ],
        fill: '#fecaca',
        stroke: '#991b1b'
      },
      {
        kind: 'line',
        from: [5, 3.6],
        to: [5, 0.6],
        color: '#334155',
        dashed: true
      },
      {
        kind: 'rightAngle',
        at: [5, 0.6],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1, 0.6],
        to: [9, 0.6],
        text: '8 m',
        offset: -0.4
      },
      {
        kind: 'dim',
        from: [5, 0.6],
        to: [5, 3.6],
        text: '3 m',
        offset: 0.55
      },
      {
        kind: 'dim',
        from: [5, 3.6],
        to: [9, 0.6],
        text: '?',
        offset: 0.45
      }
    ]
  },
  options: ['4 m', '5 m', '7 m', '≈ 8,5 m'],
  answer: '5 m',
  keywords: ['Pitagorasz-tétel', 'egyenlő szárú háromszög', 'magasság'],
  solution: `A magasság az alapot felezi: a derékszögű háromszög befogói $8 : 2 = 4$ m és $3$ m.

$a = \\sqrt{4^2 + 3^2} = \\sqrt{25} = \\mathbf{5}$ m.

*A ≈ 8,5 m ($\\sqrt{8^2 + 3^2}$) akkor jön ki, ha elfelejtjük felezni az alapot.*`
},
{
  id: 'G8-A-A-13',
  slotId: 'A-A-13',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'Forgó hatszög',
  difficulty: 4,
  scenario: 'Egy szabályos hatszög alakú csavaranyát a középpontja körül forgatunk.',
  question: 'Legalább hány fokos elforgatás után kerül először fedésbe önmagával (a 0°-ot nem számítva)?',
  visual: {
    type: 'figure',
    width: 8,
    height: 7,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [7, 3.5],
          [5.5, 6.098],
          [2.5, 6.098],
          [1, 3.5],
          [2.5, 0.902],
          [5.5, 0.902]
        ],
        fill: '#e2e8f0',
        stroke: '#334155'
      },
      {
        kind: 'circle',
        c: [4, 3.5],
        r: 1.2,
        fill: '#ffffff',
        stroke: '#334155'
      },
      {
        kind: 'point',
        at: [4, 3.5],
        color: '#0f172a'
      }
    ]
  },
  options: ['30°', '60°', '90°', '120°'],
  answer: '60°',
  keywords: ['forgásszimmetria', 'szabályos sokszög'],
  solution: `A szabályos hatszög 6 egyforma részre osztja a teljes kört:
$360° : 6 = \\mathbf{60°}$.

Ennyi forgatás után minden csúcs a szomszédja helyére kerül.`
},
{
  id: 'G8-A-A-14',
  slotId: 'A-A-14',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'Kerékpárút a térképen',
  difficulty: 5,
  scenario: 'Egy kerékpárút a koordináta-rendszerben az $A(-4; -3)$ pontból a $B(2; -3)$ pontba, onnan egyenesen a $C(5; 1)$ pontba vezet. Egy egység a valóságban **200 m**.',
  question: 'Milyen hosszú a kerékpárút?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 6,
    yMin: -4,
    yMax: 2,
    points: [
      {
        label: 'A',
        x: -4,
        y: -3
      },
      {
        label: 'B',
        x: 2,
        y: -3
      },
      {
        label: 'C',
        x: 5,
        y: 1
      }
    ],
    lines: [
      {
        x1: -4,
        y1: -3,
        x2: 2,
        y2: -3
      },
      {
        x1: 2,
        y1: -3,
        x2: 5,
        y2: 1
      }
    ]
  },
  options: ['1,8 km', '2 km', '2,2 km', '2,6 km'],
  answer: '2,2 km',
  keywords: ['koordináták', 'távolság', 'Pitagorasz-tétel'],
  solution: `- $AB$: vízszintes, $2 - (-4) = 6$ egység.
- $BC$: $x$-ben 3, $y$-ban 4 az eltérés → $\\sqrt{3^2 + 4^2} = 5$ egység.

Összesen $11$ egység: $11 \\cdot 200 = 2200$ m = **2,2 km**.

*A 2,6 km akkor jönne ki, ha a ferde szakaszt „lépcsőzve” ($3 + 4$) mérnénk.*`
},
{
  id: 'G8-A-A-15',
  slotId: 'A-A-15',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Laminált padló csomagban',
  difficulty: 4,
  scenario: 'A nappali padlója **4,2 m × 3,5 m**-es téglalap. A laminált padlót csomagban árulják, egy csomag **2,2 m²**-t fed le.',
  question: 'Legalább hány csomagot kell venni?',
  visual: {
    type: 'rectangle',
    widthM: 4.2,
    heightM: 3.5,
    label: 'nappali',
    fill: '#fde68a'
  },
  options: ['6', '7', '8', '15'],
  answer: '7',
  keywords: ['terület', 'felfelé kerekítés'],
  solution: `**Terület:** $4{,}2 \\cdot 3{,}5 = 14{,}7$ m².

**Csomagok:** $14{,}7 : 2{,}2 \\approx 6{,}68$ → 6 csomag kevés, **7** kell.`
},
{
  id: 'G8-A-A-16',
  slotId: 'A-A-16',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.3',
  title: 'Víz az akváriumban',
  difficulty: 4,
  scenario: 'Egy akvárium belső méretei: **60 cm** hosszú, **30 cm** széles, **40 cm** magas. A vizet úgy töltik bele, hogy a vízszint **5 cm**-rel a perem alatt maradjon.',
  question: 'Hány liter víz van az akváriumban?',
  visual: {
    type: 'box3d',
    box: {
      l: 60,
      w: 30,
      h: 40
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['54 liter', '63 liter', '72 liter', '630 liter'],
  answer: '63 liter',
  keywords: ['térfogat', 'téglatest', 'mértékegység-átváltás'],
  solution: `A víz magassága: $40 - 5 = 35$ cm.

$V = 60 \\cdot 30 \\cdot 35 = 63\\,000$ cm³ $= 63$ dm³ $= \\mathbf{63}$ liter.

*A 72 liter a teljes akvárium térfogata.*`
},
{
  id: 'G8-A-A-17',
  slotId: 'A-A-17',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.4',
  title: 'Tükrözés, majd eltolás',
  difficulty: 5,
  scenario: 'Az $ABC$ háromszög csúcsai: $A(1; 2)$, $B(4; 2)$, $C(4; 6)$. A háromszöget először az $y$ tengelyre tükrözzük, majd a képet a $\\vec{v}(2; -3)$ vektorral eltoljuk.',
  question: 'Hová kerül végül a $C$ csúcs?',
  visual: {
    type: 'coordinateGrid',
    xMin: -6,
    xMax: 6,
    yMin: -1,
    yMax: 7,
    points: [
      {
        label: 'A',
        x: 1,
        y: 2
      },
      {
        label: 'B',
        x: 4,
        y: 2
      },
      {
        label: 'C',
        x: 4,
        y: 6
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 2,
        x2: 4,
        y2: 2
      },
      {
        x1: 4,
        y1: 2,
        x2: 4,
        y2: 6
      },
      {
        x1: 4,
        y1: 6,
        x2: 1,
        y2: 2
      }
    ]
  },
  options: ['(−2; 3)', '(6; 3)', '(−6; 9)', '(2; 3)'],
  answer: '(−2; 3)',
  keywords: ['tengelyes tükrözés', 'eltolás', 'transzformációk egymás után'],
  solution: `1. Tükrözés az $y$ tengelyre: $C(4; 6) \\to (-4; 6)$.
2. Eltolás $(2; -3)$-mal: $(-4 + 2;\\ 6 - 3) = \\mathbf{(-2; 3)}$.

*A (6; 3) a tükrözés kihagyásával jönne ki.*`
},
{
  id: 'G8-A-A-18',
  slotId: 'A-A-18',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.3',
  title: 'Hányszög a kerti pavilon?',
  difficulty: 5,
  scenario: 'Egy kerti pavilon alaprajza konvex sokszög. A tervező kiszámolta, hogy a sokszög belső szögeinek összege **1440°**.',
  question: 'Hány oldalú a sokszög?',
  options: ['8', '9', '10', '12'],
  answer: '10',
  keywords: ['sokszög', 'belső szögek összege'],
  solution: `Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180°$.

$(n - 2) \\cdot 180 = 1440 \\Rightarrow n - 2 = 8 \\Rightarrow n = \\mathbf{10}$.`
},
{
  id: 'G8-A-A-19',
  slotId: 'A-A-19',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.1',
  thinkingSub: '2.4',
  title: 'Elölnézet az alaprajzból',
  difficulty: 6,
  scenario: 'Egy kockákból épített test alaprajzán minden mezőben az látható, hány kocka áll ott egymáson. Egy kocka éle **2 cm**.',
  question: 'Mekkora a test **elölnézetének** területe?',
  visual: {
    type: 'figure',
    width: 5,
    height: 4.6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1.2],
          [2, 1.2],
          [2, 2.2],
          [1, 2.2]
        ],
        fill: 'none'
      },
      {
        kind: 'polygon',
        points: [
          [2, 1.2],
          [3, 1.2],
          [3, 2.2],
          [2, 2.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [3, 1.2],
          [4, 1.2],
          [4, 2.2],
          [3, 2.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [1, 2.2],
          [2, 2.2],
          [2, 3.2],
          [1, 3.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [2, 2.2],
          [3, 2.2],
          [3, 3.2],
          [2, 3.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [3, 2.2],
          [4, 2.2],
          [4, 3.2],
          [3, 3.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [1, 3.2],
          [2, 3.2],
          [2, 4.2],
          [1, 4.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [2, 3.2],
          [3, 3.2],
          [3, 4.2],
          [2, 4.2]
        ],
        fill: '#dbeafe'
      },
      {
        kind: 'polygon',
        points: [
          [3, 3.2],
          [4, 3.2],
          [4, 4.2],
          [3, 4.2]
        ],
        fill: 'none'
      },
      {
        kind: 'text',
        at: [2.5, 1.7],
        text: '1'
      },
      {
        kind: 'text',
        at: [3.5, 1.7],
        text: '2'
      },
      {
        kind: 'text',
        at: [1.5, 2.7],
        text: '3'
      },
      {
        kind: 'text',
        at: [2.5, 2.7],
        text: '1'
      },
      {
        kind: 'text',
        at: [3.5, 2.7],
        text: '1'
      },
      {
        kind: 'text',
        at: [1.5, 3.7],
        text: '1'
      },
      {
        kind: 'text',
        at: [2.5, 3.7],
        text: '2'
      },
      {
        kind: 'text',
        at: [2.5, 0.5],
        text: '▲ ELÖL',
        size: 12,
        color: '#475569'
      }
    ]
  },
  options: ['14 cm²', '28 cm²', '36 cm²', '44 cm²'],
  answer: '28 cm²',
  keywords: ['nézet', 'alaprajz', 'test ábrázolása'],
  solution: `Elölről minden **oszlopban** (balról jobbra) a legmagasabb kockarakás látszik:

- bal oszlop: $\\max(1; 3; 0) = 3$,
- középső: $\\max(2; 1; 1) = 2$,
- jobb: $\\max(0; 1; 2) = 2$.

Az elölnézet $3 + 2 + 2 = 7$ négyzet. Egy négyzet $2 \\cdot 2 = 4$ cm², így $7 \\cdot 4 = \\mathbf{28}$ cm².

*A 44 cm² az összes kocka (11 db) egy-egy lapja lenne.*`
},
{
  id: 'G8-A-A-20',
  slotId: 'A-A-20',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.4',
  title: 'A telek átlója',
  difficulty: 6,
  scenario: 'Egy téglalap alakú telek területe **600 m²**, rövidebb oldala **20 m**. A két szemközti sarok közé locsolócsövet fektetnek.',
  question: 'Legalább milyen hosszú cső kell?',
  options: ['30 m', '≈ 36,1 m', '40 m', '50 m'],
  answer: '≈ 36,1 m',
  keywords: ['Pitagorasz-tétel', 'terület', 'átló'],
  solution: `**Hosszabb oldal:** $600 : 20 = 30$ m.

**Átló:** $\\sqrt{30^2 + 20^2} = \\sqrt{900 + 400} = \\sqrt{1300} \\approx \\mathbf{36{,}1}$ m.

*A 30 m csak a hosszabb oldal, az 50 m a két oldal összege (a kerülő út a telek szélén). Az átló ennél rövidebb, de bármelyik oldalnál hosszabb.*`
},
{
  id: 'G8-A-A-21',
  slotId: 'A-A-21',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.4',
  title: 'Vitorlás két szakaszban',
  difficulty: 6,
  scenario: 'Egy vitorlás a kikötőből **8 km**-t halad **északkeletre**, majd **6 km**-t **délkeletre**.',
  question: 'Milyen messze van légvonalban a kikötőtől?',
  visual: {
    type: 'figure',
    width: 6.4,
    height: 4,
    shapes: [
      {
        kind: 'line',
        from: [0.5, 0.5],
        to: [3.33, 3.33],
        color: '#2563eb',
        width: 2.5,
        arrow: true
      },
      {
        kind: 'line',
        from: [3.33, 3.33],
        to: [5.45, 1.21],
        color: '#2563eb',
        width: 2.5,
        arrow: true
      },
      {
        kind: 'line',
        from: [0.5, 0.5],
        to: [5.45, 1.21],
        color: '#94a3b8',
        dashed: true
      },
      {
        kind: 'rightAngle',
        at: [3.33, 3.33],
        d1: [-1, -1],
        d2: [1, -1]
      },
      {
        kind: 'point',
        at: [0.5, 0.5],
        label: 'kikötő',
        color: '#0f172a'
      },
      {
        kind: 'dim',
        from: [0.5, 0.5],
        to: [3.33, 3.33],
        text: '8 km',
        offset: 0.4
      },
      {
        kind: 'dim',
        from: [3.33, 3.33],
        to: [5.45, 1.21],
        text: '6 km',
        offset: 0.4
      },
      {
        kind: 'text',
        at: [6, 3.6],
        text: 'É ↑',
        color: '#ef4444'
      }
    ]
  },
  options: ['2 km', '10 km', '≈ 12 km', '14 km'],
  answer: '10 km',
  keywords: ['égtájak', 'Pitagorasz-tétel', 'derékszög'],
  solution: `Az északkelet és a délkelet iránya **90°**-ot zár be (45° + 45°), ezért a két szakasz egy derékszögű háromszög két befogója.

$d = \\sqrt{8^2 + 6^2} = \\sqrt{100} = \\mathbf{10}$ km.

*A 14 km a megtett út, nem a távolság.*`
},
{
  id: 'G8-A-A-22',
  slotId: 'A-A-22',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Ötszög alakú homlokzat',
  difficulty: 4,
  scenario: 'Egy csűr homlokzata egy **8 m** széles, **5 m** magas téglalapból és a tetején egy **8 m** alapú, **3 m** magas háromszögből áll.',
  question: 'Mekkora a homlokzat területe?',
  visual: {
    type: 'figure',
    width: 10,
    height: 9.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.6],
          [9, 0.6],
          [9, 5.6],
          [5, 8.6],
          [1, 5.6]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'line',
        from: [1, 5.6],
        to: [9, 5.6],
        color: '#9a3412',
        dashed: true
      },
      {
        kind: 'line',
        from: [5, 8.6],
        to: [5, 5.6],
        color: '#334155',
        dashed: true
      },
      {
        kind: 'dim',
        from: [1, 0.6],
        to: [9, 0.6],
        text: '8 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [9, 0.6],
        to: [9, 5.6],
        text: '5 m',
        offset: -0.6
      },
      {
        kind: 'dim',
        from: [5, 5.6],
        to: [5, 8.6],
        text: '3 m',
        offset: 0.55
      }
    ]
  },
  options: ['46 m²', '52 m²', '58 m²', '64 m²'],
  answer: '52 m²',
  keywords: ['terület', 'összetett alakzat', 'háromszög'],
  solution: `- téglalap: $8 \\cdot 5 = 40$ m²,
- háromszög: $\\dfrac{8 \\cdot 3}{2} = 12$ m².

Összesen $40 + 12 = \\mathbf{52}$ m².

*A 64 m² a háromszög felezése nélkül jönne ki.*`
},
{
  id: 'G8-A-A-23',
  slotId: 'A-A-23',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Szegély a háromszög alakú ágyás körül',
  difficulty: 5,
  scenario: 'Egy derékszögű háromszög alakú virágágyás két rövidebb oldala (befogója) **9 m** és **12 m**. Körbe szegélykövet raknak.',
  question: 'Milyen hosszú lesz a szegély?',
  visual: {
    type: 'figure',
    width: 9,
    height: 7,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7.75, 1],
          [1, 6]
        ],
        fill: '#bbf7d0',
        stroke: '#166534'
      },
      {
        kind: 'rightAngle',
        at: [1, 1],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [7.75, 1],
        text: '12 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 6],
        text: '9 m',
        offset: 0.6
      }
    ]
  },
  options: ['21 m', '36 m', '42 m', '54 m'],
  answer: '36 m',
  keywords: ['Pitagorasz-tétel', 'kerület', 'derékszögű háromszög'],
  solution: `**Átfogó:** $c = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15$ m.

**Kerület:** $9 + 12 + 15 = \\mathbf{36}$ m.

*Az 54 a terület ($9 \\cdot 12 : 2 = 54$ m²) — az nem a szegély hossza.*`
},
{
  id: 'G8-A-A-24',
  slotId: 'A-A-24',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.3',
  title: 'Fordulás iránytűvel',
  difficulty: 3,
  scenario: 'Egy túrázó **észak** felé néz, majd az óramutató járásával megegyezően **135°**-ot fordul.',
  question: 'Milyen irányba néz most?',
  visual: {
    type: 'compass',
    points: []
  },
  options: ['északkelet', 'kelet', 'délkelet', 'dél'],
  answer: 'délkelet',
  keywords: ['égtájak', 'szög', 'irány'],
  solution: `Az óramutató járása szerint: észak 0°, északkelet 45°, kelet 90°, **délkelet 135°**, dél 180°.

Tehát **délkelet** felé néz.`
},
{
  id: 'G8-A-A-25',
  slotId: 'A-A-25',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'Sodródó léggömb',
  difficulty: 4,
  scenario: 'Egy léggömb a $(-3; 2)$ pontból indul. A szél először **4** egységgel keletre (pozitív $x$), aztán **5** egységgel délre, végül **2** egységgel nyugatra sodorja.',
  question: 'Melyik pontban köt ki a léggömb?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    points: [
      {
        label: 'S',
        x: -3,
        y: 2
      }
    ]
  },
  options: ['(−1; −3)', '(1; −3)', '(−1; 7)', '(3; −3)'],
  answer: '(−1; −3)',
  keywords: ['koordináták', 'eltolás', 'égtájak'],
  solution: `- keletre 4: $x = -3 + 4 = 1$,
- délre 5: $y = 2 - 5 = -3$,
- nyugatra 2: $x = 1 - 2 = -1$.

Végpont: $\\mathbf{(-1; -3)}$.`
},
{
  id: 'G8-A-A-26',
  slotId: 'A-A-26',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.2',
  title: 'Pontosan két szimmetriatengely',
  difficulty: 4,
  scenario: 'A négyszögek egy részének pontosan **két** szimmetriatengelye van (a négyzetnek például négy van).',
  question: 'Melyik két négyszögnek van **pontosan két** szimmetriatengelye?',
  options: [
    'a téglalapnak és a rombusznak',
    'a négyzetnek és a téglalapnak',
    'a paralelogrammának és a rombusznak',
    'a deltoidnak és a téglalapnak'
  ],
  answer: 'a téglalapnak és a rombusznak',
  keywords: ['szimmetriatengely', 'négyszögek'],
  solution: `- **téglalap** (nem négyzet): a két oldalfelező merőleges → 2 tengely,
- **rombusz** (nem négyzet): a két átló → 2 tengely,
- négyzet: 4; deltoid: 1; általános paralelogramma: 0.

Tehát a **téglalapnak és a rombusznak**.`
},
{
  id: 'G8-A-A-27',
  slotId: 'A-A-27',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Székek a kerek asztal körül',
  difficulty: 5,
  scenario: 'Egy kerek asztal átmérője **1,2 m**. Minden székhez az asztal szélén legalább **50 cm** hely kell.',
  question: 'Legfeljebb hány szék fér az asztal köré? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'circle',
        c: [3, 3],
        r: 2.4,
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'line',
        from: [0.6, 3],
        to: [5.4, 3],
        color: '#92400e',
        dashed: true
      },
      {
        kind: 'text',
        at: [3, 3.4],
        text: '1,2 m'
      }
    ]
  },
  options: ['6', '7', '8', '15'],
  answer: '7',
  keywords: ['kör kerülete', 'lefelé kerekítés'],
  solution: `**Kerület:** $K = d \\cdot \\pi \\approx 1{,}2 \\cdot 3{,}14 = 3{,}768$ m $= 376{,}8$ cm.

**Székek:** $376{,}8 : 50 \\approx 7{,}5$ → legfeljebb **7** szék (fél szék nem fér el).

*A 8 felfelé kerekítés lenne — de akkor egy széknek kevesebb mint 50 cm jutna.*`
},
{
  id: 'G8-A-A-28',
  slotId: 'A-A-28',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Fakeret területe',
  difficulty: 4,
  scenario: 'Egy képkeret külső méretei **40 cm × 30 cm**, a fa rész mindenhol **5 cm** széles.',
  question: 'Mekkora a fa rész (csak a keret) területe?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [8, 0],
          [8, 6],
          [0, 6]
        ],
        fill: '#d6b48c',
        stroke: '#78350f'
      },
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7, 1],
          [7, 5],
          [1, 5]
        ],
        fill: '#ffffff',
        stroke: '#78350f'
      },
      {
        kind: 'text',
        at: [4, 6.4],
        text: '40 cm'
      },
      {
        kind: 'text',
        at: [8.15, 3],
        text: '30 cm',
        anchor: 'start'
      },
      {
        kind: 'text',
        at: [4, 0.5],
        text: '5 cm',
        size: 11
      }
    ]
  },
  options: ['500 cm²', '600 cm²', '700 cm²', '1200 cm²'],
  answer: '600 cm²',
  keywords: ['terület', 'kivonás', 'keret'],
  solution: `**Belső (kép) méretei:** $40 - 2 \\cdot 5 = 30$ cm és $30 - 2 \\cdot 5 = 20$ cm.

**Keret:** $40 \\cdot 30 - 30 \\cdot 20 = 1200 - 600 = \\mathbf{600}$ cm².

*A 700 cm² úgy jön ki, ha a kerületet (140 cm) szorozzuk 5-tel — ekkor a sarkokat kétszer számoljuk.*`
},
{
  id: 'G8-A-A-29',
  slotId: 'A-A-29',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Tükrözés egy vízszintes egyenesre',
  difficulty: 5,
  scenario: 'A $P(3; 5)$ pontot az $y = 2$ egyenletű (vízszintes) egyenesre tükrözzük.',
  question: 'Mik a $P\'$ képpont koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -1,
    xMax: 6,
    yMin: -2,
    yMax: 6,
    points: [
      {
        label: 'P',
        x: 3,
        y: 5
      }
    ],
    lines: [
      {
        x1: -1,
        y1: 2,
        x2: 6,
        y2: 2,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['(3; −5)', '(3; −1)', '(3; −3)', '(1; 5)'],
  answer: '(3; −1)',
  keywords: ['tengelyes tükrözés', 'koordináták'],
  solution: `A $P$ pont $5 - 2 = 3$ egységgel van a tengely fölött. A képe ugyanennyivel lesz **alatta**:
$y' = 2 - 3 = -1$. Az $x$ nem változik.

$P' = \\mathbf{(3; -1)}$.

*A (3; −5) az $x$ tengelyre vett tükörkép lenne.*`
},
{
  id: 'G8-A-A-30',
  slotId: 'A-A-30',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.3',
  title: 'A víztorony palástja',
  difficulty: 5,
  scenario: 'Egy henger alakú víztartály átmérője **4 m**, magassága **10 m**. Csak az oldalfalát (a palástot) festik újra.',
  question: 'Mekkora felületet festenek? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'cylinder',
    dLabel: '4 m',
    hLabel: '10 m'
  },
  options: ['62,8 m²', '125,6 m²', '138,16 m²', '251,2 m²'],
  answer: '125,6 m²',
  keywords: ['henger', 'palást', 'kör kerülete'],
  solution: `A palást kiterítve téglalap: egyik oldala a kör kerülete, a másik a magasság.

$P = d \\cdot \\pi \\cdot m \\approx 4 \\cdot 3{,}14 \\cdot 10 = \\mathbf{125{,}6}$ m².

*A 251,2 m² akkor jön ki, ha a 4 m-t sugárnak vesszük; a 138,16 m² már az egyik alaplapot is tartalmazza.*`
},
{
  id: 'G8-A-A-31',
  slotId: 'A-A-31',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.3',
  title: 'Szabályos háromszög magassága',
  difficulty: 6,
  scenario: 'Egy szabályos háromszög alakú figyelmeztető tábla oldala **10 cm**-es minta alapján készül.',
  question: 'Milyen magas a háromszög (egy csúcsból a szemközti oldalra bocsátott merőleges)?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6.2,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.6],
          [6, 0.6],
          [3.5, 4.93]
        ],
        fill: '#fef08a',
        stroke: '#a16207'
      },
      {
        kind: 'line',
        from: [3.5, 4.93],
        to: [3.5, 0.6],
        color: '#b91c1c',
        dashed: true
      },
      {
        kind: 'rightAngle',
        at: [3.5, 0.6],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1, 0.6],
        to: [6, 0.6],
        text: '10 cm',
        offset: -0.4
      },
      {
        kind: 'text',
        at: [3.85, 2.6],
        text: 'm',
        color: '#b91c1c',
        anchor: 'start'
      }
    ]
  },
  options: ['5 cm', '≈ 7,5 cm', '≈ 8,66 cm', '10 cm'],
  answer: '≈ 8,66 cm',
  keywords: ['Pitagorasz-tétel', 'szabályos háromszög', 'magasság'],
  solution: `A magasság a háromszöget két derékszögű háromszögre vágja: átfogó 10 cm, egyik befogó $10 : 2 = 5$ cm.

$m = \\sqrt{10^2 - 5^2} = \\sqrt{75} \\approx \\mathbf{8{,}66}$ cm.`
},
{
  id: 'G8-A-A-32',
  slotId: 'A-A-32',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'A nagymutató útja',
  difficulty: 5,
  scenario: 'Egy óra nagymutatója 14:00-tól 16:40-ig forog.',
  question: 'Hány fokot fordul el ezalatt?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'kezdet',
        h: 14,
        m: 0
      },
      {
        label: 'vége',
        h: 16,
        m: 40
      }
    ]
  },
  options: ['240°', '800°', '960°', '1000°'],
  answer: '960°',
  keywords: ['elforgatás', 'szög', 'óra'],
  solution: `A nagymutató 1 óra alatt $360°$-ot, 1 perc alatt $6°$-ot fordul.

2 óra 40 perc: $2 \\cdot 360° + 40 \\cdot 6° = 720° + 240° = \\mathbf{960°}$.

*A 240° csak a 40 percnyi rész.*`
},
{
  id: 'G8-A-A-33',
  slotId: 'A-A-33',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'Csomagolópapír ráhagyással',
  difficulty: 5,
  scenario: 'Egy téglatest alakú doboz élei **30 cm**, **20 cm** és **10 cm**. A becsomagoláshoz a doboz felszínénél **15%**-kal több papír kell.',
  question: 'Mennyi csomagolópapírra van szükség?',
  visual: {
    type: 'box3d',
    box: {
      l: 30,
      w: 20,
      h: 10
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['1265 cm²', '2200 cm²', '2530 cm²', '6900 cm²'],
  answer: '2530 cm²',
  keywords: ['felszín', 'téglatest', 'százalék'],
  solution: `**Felszín:** $A = 2 \\cdot (30 \\cdot 20 + 30 \\cdot 10 + 20 \\cdot 10) = 2 \\cdot 1100 = 2200$ cm².

**+15%:** $2200 \\cdot 1{,}15 = \\mathbf{2530}$ cm².

*A 6900 a térfogat ($6000$ cm³) 15%-kal megnövelve — az nem felület.*`
},
{
  id: 'G8-A-A-34',
  slotId: 'A-A-34',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'Két pont távolsága',
  difficulty: 4,
  scenario: 'Egy játéktérképen a két kincsesláda helye $A(-2; 1)$ és $B(4; 9)$.',
  question: 'Milyen messze vannak egymástól (egységben)?',
  visual: {
    type: 'coordinateGrid',
    xMin: -3,
    xMax: 5,
    yMin: 0,
    yMax: 10,
    points: [
      {
        label: 'A',
        x: -2,
        y: 1
      },
      {
        label: 'B',
        x: 4,
        y: 9
      }
    ],
    lines: [
      {
        x1: -2,
        y1: 1,
        x2: 4,
        y2: 9,
        dashed: true
      }
    ]
  },
  options: ['8', '10', '≈ 12', '14'],
  answer: '10',
  keywords: ['távolság', 'koordináták', 'Pitagorasz-tétel'],
  solution: `Eltérés: $x$-ben $4 - (-2) = 6$, $y$-ban $9 - 1 = 8$.

$AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = \\mathbf{10}$.`
},
{
  id: 'G8-A-A-35',
  slotId: 'A-A-35',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'Trapéz a koordináta-rendszerben',
  difficulty: 5,
  scenario: 'Egy virágágyás sarkai a koordináta-rendszerben: $A(-4; -2)$, $B(4; -2)$, $C(2; 3)$, $D(-2; 3)$. Egy egység 1 m.',
  question: 'Mekkora a virágágyás területe?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 5,
    yMin: -3,
    yMax: 4,
    points: [
      {
        label: 'A',
        x: -4,
        y: -2
      },
      {
        label: 'B',
        x: 4,
        y: -2
      },
      {
        label: 'C',
        x: 2,
        y: 3
      },
      {
        label: 'D',
        x: -2,
        y: 3
      }
    ],
    lines: [
      {
        x1: -4,
        y1: -2,
        x2: 4,
        y2: -2
      },
      {
        x1: 4,
        y1: -2,
        x2: 2,
        y2: 3
      },
      {
        x1: 2,
        y1: 3,
        x2: -2,
        y2: 3
      },
      {
        x1: -2,
        y1: 3,
        x2: -4,
        y2: -2
      }
    ]
  },
  options: ['24 m²', '30 m²', '40 m²', '60 m²'],
  answer: '30 m²',
  keywords: ['trapéz', 'terület', 'koordináták'],
  solution: `Az $AB$ és $DC$ oldal párhuzamos (vízszintes), tehát trapéz.

- $AB = 8$, $DC = 4$, a magasság $3 - (-2) = 5$.

$T = \\dfrac{8 + 4}{2} \\cdot 5 = \\mathbf{30}$ m².

*A 60 a 2-vel való osztás elhagyásával jönne ki.*`
},
{
  id: 'G8-A-A-36',
  slotId: 'A-A-36',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.3',
  title: 'Létra a falnak támasztva',
  difficulty: 5,
  scenario: 'Egy **5 m** hosszú létrát a függőleges falnak támasztunk úgy, hogy az alja **1,4 m**-re van a faltól.',
  question: 'Milyen magasan ér a létra teteje a falhoz?',
  visual: {
    type: 'figure',
    width: 4,
    height: 6,
    shapes: [
      {
        kind: 'line',
        from: [3, 0.4],
        to: [3, 5.8],
        color: '#475569',
        width: 4
      },
      {
        kind: 'line',
        from: [0.2, 0.4],
        to: [3.8, 0.4],
        color: '#475569',
        width: 3
      },
      {
        kind: 'line',
        from: [1.6, 0.4],
        to: [3, 5.2],
        color: '#a16207',
        width: 3
      },
      {
        kind: 'rightAngle',
        at: [3, 0.4],
        d1: [-1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1.6, 0.4],
        to: [3, 0.4],
        text: '1,4 m',
        offset: -0.4
      },
      {
        kind: 'dim',
        from: [1.6, 0.4],
        to: [3, 5.2],
        text: '5 m',
        offset: 0.5
      },
      {
        kind: 'text',
        at: [3.5, 2.8],
        text: '?',
        anchor: 'start'
      }
    ]
  },
  options: ['3,6 m', '4,8 m', '≈ 5,2 m', '6,4 m'],
  answer: '4,8 m',
  keywords: ['Pitagorasz-tétel', 'befogó'],
  solution: `A létra az átfogó (5 m), a faltól mért távolság az egyik befogó (1,4 m).

$m = \\sqrt{5^2 - 1{,}4^2} = \\sqrt{25 - 1{,}96} = \\sqrt{23{,}04} = \\mathbf{4{,}8}$ m.

*A ≈ 5,2 m a négyzetek **összeadásával** jönne ki — de a létra a leghosszabb oldal, a magasság csak kisebb lehet nála.*`
},
{
  id: 'G8-A-A-37',
  slotId: 'A-A-37',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Középpontos tükrözés egy pontra',
  difficulty: 5,
  scenario: 'Az $A(-1; 2)$ pontot a $K(2; 0)$ pontra tükrözzük (középpontos tükrözés).',
  question: 'Mik az $A\'$ képpont koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -2,
    xMax: 6,
    yMin: -3,
    yMax: 3,
    points: [
      {
        label: 'A',
        x: -1,
        y: 2
      },
      {
        label: 'K',
        x: 2,
        y: 0,
        color: '#0f172a'
      }
    ],
    lines: [
      {
        x1: -1,
        y1: 2,
        x2: 2,
        y2: 0,
        dashed: true
      }
    ]
  },
  options: ['(1; −2)', '(3; 2)', '(5; −2)', '(−4; 4)'],
  answer: '(5; −2)',
  keywords: ['középpontos tükrözés', 'koordináták'],
  solution: `A $K$ az $AA'$ szakasz felezőpontja. $A$-ból $K$-ba: $x$-ben $+3$, $y$-ban $-2$.

Ugyanennyit lépünk tovább $K$-ból: $A' = (2 + 3;\\ 0 - 2) = \\mathbf{(5; -2)}$.

*Az (1; −2) az origóra vett tükörkép lenne.*`
},
{
  id: 'G8-A-A-38',
  slotId: 'A-A-38',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'A nyolcszög tengelyei',
  difficulty: 3,
  scenario: 'Egy szabályos nyolcszög alakú díszburkolat-elemet tervezünk.',
  question: 'Hány szimmetriatengelye van a szabályos nyolcszögnek?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2.09, 0.8],
          [3.91, 0.8],
          [5.2, 2.09],
          [5.2, 3.91],
          [3.91, 5.2],
          [2.09, 5.2],
          [0.8, 3.91],
          [0.8, 2.09]
        ],
        fill: '#ddd6fe',
        stroke: '#5b21b6'
      }
    ]
  },
  options: ['4', '6', '8', '16'],
  answer: '8',
  keywords: ['szimmetriatengely', 'szabályos sokszög'],
  solution: `A szabályos $n$-szögnek $n$ szimmetriatengelye van:

- 4 tengely megy át szemközti **csúcsokon**,
- 4 tengely szemközti **oldalak felezőpontjain**.

Összesen **8**.`
},
{
  id: 'G8-A-A-39',
  slotId: 'A-A-39',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.3',
  title: 'A kocka felszínéből a térfogat',
  difficulty: 5,
  scenario: 'Egy kocka alakú díszdoboz bevonásához pontosan **150 cm²** anyag kellett (a teljes felszín).',
  question: 'Mekkora a doboz térfogata?',
  options: ['25 cm³', '125 cm³', '150 cm³', '750 cm³'],
  answer: '125 cm³',
  keywords: ['kocka', 'felszín', 'térfogat'],
  solution: `A kocka 6 egybevágó négyzetlapból áll: egy lap $150 : 6 = 25$ cm², így az él $a = 5$ cm.

$V = a^3 = 5^3 = \\mathbf{125}$ cm³.

*A 25 egy lap területe (cm²-ben), nem térfogat; a 750 a felszín és az él szorzata, aminek nincs értelme.*`
},
{
  id: 'G8-A-A-40',
  slotId: 'A-A-40',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.4',
  title: 'Hol van a tájékozódási futó?',
  difficulty: 6,
  scenario: 'Egy tájfutó a rajttól **3 km**-t fut **északra**, aztán **7 km**-t **keletre**, végül **9 km**-t **délre**.',
  question: 'Milyen messze van légvonalban a rajttól?',
  options: ['≈ 7,6 km', '≈ 9,2 km', '13 km', '19 km'],
  answer: '≈ 9,2 km',
  keywords: ['égtájak', 'Pitagorasz-tétel', 'elmozdulás'],
  solution: `Vegyük a rajtot origónak (kelet: $+x$, észak: $+y$).

- 3 km észak: $(0; 3)$,
- 7 km kelet: $(7; 3)$,
- 9 km dél: $(7; -6)$.

Távolság: $\\sqrt{7^2 + 6^2} = \\sqrt{85} \\approx \\mathbf{9{,}2}$ km.

*A 19 km a lefutott út; a 13 km a „kelet + dél” ($7 + 6$) összeg.*`
},
{
  id: 'G8-A-A-41',
  slotId: 'A-A-41',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Alaprajz méretaránnyal',
  difficulty: 6,
  scenario: 'Egy lakás alaprajza **1 : 50** méretarányú. A rajzon a kamra területe **6 cm²**.',
  question: 'Mekkora a kamra valódi területe?',
  options: ['300 cm²', '1,5 m²', '3 m²', '15 m²'],
  answer: '1,5 m²',
  keywords: ['méretarány', 'hasonlóság', 'terület'],
  solution: `A hosszúságok 50-szeresek, ezért a terület $50 \\cdot 50 = 2500$-szoros.

$6 \\cdot 2500 = 15\\,000$ cm² $= \\mathbf{1{,}5}$ m² (mert $1$ m² $= 10\\,000$ cm²).

*A 300 cm² a gyakori hiba: csak 50-nel szoroztunk.*`
},
{
  id: 'G8-A-A-42',
  slotId: 'A-A-42',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'A tilalmi tábla piros szegélye',
  difficulty: 6,
  scenario: 'Egy kör alakú tilalmi tábla átmérője **60 cm**. A szélén **6 cm** széles piros gyűrű fut körbe.',
  question: 'Mekkora a piros gyűrű területe? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'circle',
        c: [3, 3],
        r: 2.6,
        fill: '#dc2626',
        stroke: '#7f1d1d'
      },
      {
        kind: 'circle',
        c: [3, 3],
        r: 2.08,
        fill: '#ffffff',
        stroke: '#7f1d1d'
      },
      {
        kind: 'line',
        from: [0.4, 3],
        to: [5.6, 3],
        color: '#334155',
        dashed: true
      },
      {
        kind: 'text',
        at: [3, 3.45],
        text: '60 cm'
      }
    ]
  },
  options: ['≈ 113 cm²', '≈ 1017 cm²', '≈ 1130 cm²', '≈ 2826 cm²'],
  answer: '≈ 1017 cm²',
  keywords: ['kör területe', 'körgyűrű'],
  solution: `Külső sugár $R = 30$ cm, belső sugár $r = 30 - 6 = 24$ cm.

$T = (R^2 - r^2) \\cdot \\pi \\approx (900 - 576) \\cdot 3{,}14 = 324 \\cdot 3{,}14 \\approx \\mathbf{1017}$ cm².

*A ≈ 2826 cm² az egész tábla, a ≈ 113 cm² egy 6 cm sugarú kör.*`
},
{
  id: 'G8-A-A-43',
  slotId: 'A-A-43',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'A híd közepe',
  difficulty: 3,
  scenario: 'Egy híd két pillére a térképen az $A(-3; 4)$ és a $B(5; -2)$ pontban van. A híd közepére lámpát tesznek.',
  question: 'Mik a lámpa helyének koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 6,
    yMin: -3,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: -3,
        y: 4
      },
      {
        label: 'B',
        x: 5,
        y: -2
      }
    ],
    lines: [
      {
        x1: -3,
        y1: 4,
        x2: 5,
        y2: -2
      }
    ]
  },
  options: ['(1; 1)', '(4; −3)', '(2; 2)', '(1; 3)'],
  answer: '(1; 1)',
  keywords: ['felezőpont', 'koordináták'],
  solution: `A felezőpont koordinátái a végpontok koordinátáinak átlagai:

$F = \\left(\\dfrac{-3 + 5}{2};\\ \\dfrac{4 + (-2)}{2}\\right) = \\mathbf{(1; 1)}$.

*A (4; −3) a különbségek fele — az a felezőpont **eltolása** A-hoz képest, nem a helye.*`
},
{
  id: 'G8-A-A-44',
  slotId: 'A-A-44',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Ferde háromszög a rácson',
  difficulty: 6,
  scenario: 'Egy háromszög alakú telek csúcsai a rácson: $(0; 0)$, $(6; 2)$ és $(2; 5)$. Egy egység **10 m**.',
  question: 'Mekkora a telek területe?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.5],
          [6.5, 2.5],
          [2.5, 5.5]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      }
    ]
  },
  options: ['1300 m²', '1500 m²', '1700 m²', '3000 m²'],
  answer: '1300 m²',
  keywords: ['terület', 'kiegészítés téglalappá', 'rács'],
  solution: `Foglaljuk téglalapba: $6 \\times 5 = 30$ egység². Vonjuk le a három derékszögű „sarok” háromszöget:

- $\\dfrac{6 \\cdot 2}{2} = 6$,
- $\\dfrac{4 \\cdot 3}{2} = 6$,
- $\\dfrac{2 \\cdot 5}{2} = 5$.

$T = 30 - 17 = 13$ egység². Egy egység² $= 10 \\cdot 10 = 100$ m², így $\\mathbf{1300}$ m².

*A 1700 m² a levágott részek összege, nem a telek.*`
},
{
  id: 'G8-A-A-45',
  slotId: 'A-A-45',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.4',
  title: 'Nyolcszögek és négyzetek a járdán',
  difficulty: 5,
  scenario: 'Egy járdát szabályos nyolcszög alakú lapokkal és köztük kis négyzetekkel burkolnak, hézag nélkül. Minden csúcsban **két nyolcszög és egy négyzet** találkozik.',
  question: 'Mekkora szög marad szabadon egy csúcsnál a két nyolcszög mellett (ezt tölti ki a négyzet)?',
  options: ['45°', '60°', '90°', '135°'],
  answer: '90°',
  keywords: ['szabályos sokszög', 'belső szög', 'parkettázás'],
  solution: `A szabályos nyolcszög egy belső szöge: $\\dfrac{(8 - 2) \\cdot 180°}{8} = 135°$.

Egy csúcs körül $360°$ van: $360° - 2 \\cdot 135° = \\mathbf{90°}$ — pont egy négyzet derékszöge.`
},
{
  id: 'G8-A-A-46',
  slotId: 'A-A-46',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'Felfújható medence',
  difficulty: 5,
  scenario: 'Egy henger alakú felfújható medence belső átmérője **3,6 m**. **0,8 m** magasan töltik fel vízzel.',
  question: 'Körülbelül hány liter víz van benne? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'cylinder',
    dLabel: '3,6 m',
    hLabel: '0,8 m'
  },
  options: ['≈ 814 liter', '≈ 8139 liter', '≈ 9043 liter', '≈ 32 556 liter'],
  answer: '≈ 8139 liter',
  keywords: ['henger', 'térfogat', 'liter'],
  solution: `$r = 1{,}8$ m.

$V = r^2 \\pi \\cdot m \\approx 1{,}8^2 \\cdot 3{,}14 \\cdot 0{,}8 = 3{,}24 \\cdot 3{,}14 \\cdot 0{,}8 \\approx 8{,}139$ m³.

$1$ m³ $= 1000$ liter → **≈ 8139 liter**.

*A ≈ 32 556 liter a sugár helyett az átmérővel számolva jön ki.*`
},
{
  id: 'G8-A-A-47',
  slotId: 'A-A-47',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Eltolt háromszög',
  difficulty: 4,
  scenario: 'Egy háromszöget eltoltunk. Az eltolás az $A(-4; 1)$ csúcsot az $A\'(1; -2)$ pontba vitte.',
  question: 'Hová kerül ugyanennél az eltolásnál a $B(-1; 3)$ csúcs?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 5,
    yMin: -3,
    yMax: 4,
    points: [
      {
        label: 'A',
        x: -4,
        y: 1
      },
      {
        label: 'A\'',
        x: 1,
        y: -2,
        color: '#2563eb'
      },
      {
        label: 'B',
        x: -1,
        y: 3
      }
    ],
    lines: [
      {
        x1: -4,
        y1: 1,
        x2: 1,
        y2: -2,
        dashed: true
      }
    ]
  },
  options: ['(2; 4)', '(4; 0)', '(4; 6)', '(−6; 6)'],
  answer: '(4; 0)',
  keywords: ['eltolás', 'vektor', 'koordináták'],
  solution: `Az eltolás vektora: $\\vec{v} = (1 - (-4);\\ -2 - 1) = (5; -3)$.

$B' = (-1 + 5;\\ 3 - 3) = \\mathbf{(4; 0)}$.

*A (−6; 6) az ellenkező irányú eltolás eredménye.*`
},
{
  id: 'G8-A-A-48',
  slotId: 'A-A-48',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'Túraútvonal a turistatérképen',
  difficulty: 4,
  scenario: 'Egy **1 : 50 000** méretarányú turistatérképen a túraútvonal három egyenes szakaszból áll: **4,2 cm**, **3,6 cm** és **5,2 cm**.',
  question: 'Milyen hosszú a túraútvonal a valóságban?',
  options: ['0,65 km', '6,5 km', '13 km', '65 km'],
  answer: '6,5 km',
  keywords: ['méretarány', 'térkép', 'mértékegység-átváltás'],
  solution: `A térképen: $4{,}2 + 3{,}6 + 5{,}2 = 13$ cm.

Valóságban: $13 \\cdot 50\\,000 = 650\\,000$ cm $= 6500$ m $= \\mathbf{6{,}5}$ km.`
},
{
  id: 'G8-A-A-49',
  slotId: 'A-A-49',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.2',
  thinkingSub: '2.3',
  title: 'A legnagyobb henger a kockában',
  difficulty: 5,
  scenario: 'Egy **20 cm** élű kocka alakú dobozba a lehető legnagyobb henger alakú tortát tesszük (a torta talpa a doboz alján fekszik).',
  question: 'Mekkora lehet legfeljebb a torta térfogata? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [5, 1],
          [5, 5],
          [1, 5]
        ],
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'circle',
        c: [3, 3],
        r: 2,
        fill: '#fbcfe8',
        stroke: '#9d174d'
      },
      {
        kind: 'text',
        at: [3, 5.5],
        text: 'felülnézet — 20 cm',
        size: 12
      }
    ]
  },
  options: ['1570 cm³', '6280 cm³', '8000 cm³', '25 120 cm³'],
  answer: '6280 cm³',
  keywords: ['befoglaló test', 'henger', 'kocka'],
  solution: `A legnagyobb henger átmérője és magassága is a kocka éle: $d = 20$ cm, $r = 10$ cm, $m = 20$ cm.

$V = r^2 \\pi \\cdot m \\approx 100 \\cdot 3{,}14 \\cdot 20 = \\mathbf{6280}$ cm³.

*A 8000 cm³ maga a kocka; a 25 120 cm³ a 20 cm-t sugárnak véve jön ki.*`
},
{
  id: 'G8-A-A-50',
  slotId: 'A-A-50',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Sétány a szökőkút körül',
  difficulty: 6,
  scenario: 'Egy kör alakú szökőkút sugara **3 m**. Körülötte **2 m** széles, körgyűrű alakú sétányt építenek.',
  question: 'Mekkora a sétány területe? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'circle',
        c: [3, 3],
        r: 2.5,
        fill: '#d6d3d1',
        stroke: '#44403c'
      },
      {
        kind: 'circle',
        c: [3, 3],
        r: 1.5,
        fill: '#bae6fd',
        stroke: '#0369a1'
      },
      {
        kind: 'line',
        from: [3, 3],
        to: [4.5, 3],
        color: '#0369a1'
      },
      {
        kind: 'line',
        from: [4.5, 3],
        to: [5.5, 3],
        color: '#44403c'
      },
      {
        kind: 'text',
        at: [3.75, 3.35],
        text: '3 m',
        size: 12
      },
      {
        kind: 'text',
        at: [5, 3.35],
        text: '2 m',
        size: 12
      }
    ]
  },
  options: ['≈ 12,56 m²', '≈ 31,4 m²', '≈ 50,24 m²', '≈ 78,5 m²'],
  answer: '≈ 50,24 m²',
  keywords: ['kör területe', 'körgyűrű'],
  solution: `Külső sugár: $R = 3 + 2 = 5$ m.

$T = (R^2 - r^2) \\cdot \\pi \\approx (25 - 9) \\cdot 3{,}14 = 16 \\cdot 3{,}14 = \\mathbf{50{,}24}$ m².

*A ≈ 78,5 m² a szökőkúttal együtt mért teljes kör; a ≈ 12,56 m² egy 2 m sugarú kör lenne.*`
},
{
  id: 'G8-A-K-01',
  slotId: 'A-K-01',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.2',
  title: 'Szigettúra légvonalbeli visszaúttal',
  difficulty: 6,
  scenario: 'Egy balatoni vitorláskirándulás térképén **1 rácsegység = 250 m**. A hajó az $A(1; 2)$ kikötőből indul, először a $B(5; 2)$ bólyához, majd a $C(5; 5)$ szigethez vitorlázik, végül **légvonalban** egyenesen visszatér az $A$ kikötőbe. A hajó átlagsebessége **6 km/h**, és a $B$, illetve a $C$ pontnál **10–10 percet** pihennek.',
  question: 'Összesen hány perc alatt ér vissza a hajó az $A$ kikötőbe?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 7,
    yMin: 0,
    yMax: 7,
    points: [
      {
        label: 'A',
        x: 1,
        y: 2,
        color: '#16a34a'
      },
      {
        label: 'B',
        x: 5,
        y: 2,
        color: '#2563eb'
      },
      {
        label: 'C',
        x: 5,
        y: 5,
        color: '#ef4444'
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 2,
        x2: 5,
        y2: 2,
        color: '#2563eb'
      },
      {
        x1: 5,
        y1: 2,
        x2: 5,
        y2: 5,
        color: '#2563eb'
      },
      {
        x1: 5,
        y1: 5,
        x2: 1,
        y2: 2,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['30 perc', '40 perc', '50 perc', '55 perc'],
  answer: '50 perc',
  keywords: ['koordináta-rendszer', 'Pitagorasz-tétel', 'méretarány', 'időszámítás'],
  solution: `**Szakaszok hossza rácsegységben:**
- $AB = 5 - 1 = 4$ egység,
- $BC = 5 - 2 = 3$ egység,
- $CA$ (Pitagorasz-tétel): $\\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = 5$ egység.

**Teljes út:** $(4 + 3 + 5) \\cdot 250\\text{ m} = 12 \\cdot 250 = 3000\\text{ m} = 3\\text{ km}$.

**Menetidő:** $\\dfrac{3}{6} = 0{,}5\\text{ óra} = 30\\text{ perc}$.

**Két pihenővel együtt:** $30 + 2 \\cdot 10 = \\mathbf{50\\text{ perc}}$.

*A 30 perc a két pihenő nélküli menetidő, az 55 perc pedig akkor jön ki, ha a visszaútra is $4 + 3 = 7$ egységet számolunk légvonal helyett.*`
},
{
  id: 'G8-A-K-02',
  slotId: 'A-K-02',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Iskolaudvari pihenőkert füvesítése',
  difficulty: 6,
  scenario: 'Egy iskolaudvar pihenőkertje egy **12 m × 8 m**-es téglalapból és a jobb oldali 8 m-es oldalához csatlakozó **félkörből** áll. A téglalap közepén egy **4 m átmérőjű** kör alakú kavicsos pihenőhely található, amelyet nem füvesítenek; a többi részre fűmagot vetnek. **1 doboz** fűmag **30 m²**-re elegendő. ($\\pi \\approx 3{,}14$)',
  question: 'Legalább hány doboz fűmagot kell vásárolni?',
  visual: {
    type: 'figure',
    width: 11,
    height: 6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7, 1],
          [7, 5],
          [1, 5]
        ],
        fill: '#bbf7d0',
        stroke: '#166534'
      },
      {
        kind: 'sector',
        c: [7, 3],
        r: 2,
        start: -90,
        end: 90,
        fill: '#bbf7d0',
        stroke: '#166534'
      },
      {
        kind: 'circle',
        c: [4, 3],
        r: 1,
        fill: '#e2e8f0',
        stroke: '#475569'
      },
      {
        kind: 'line',
        from: [3, 3],
        to: [5, 3],
        color: '#b91c1c',
        width: 1.8
      },
      {
        kind: 'text',
        at: [4, 3.45],
        text: 'd = 4 m',
        size: 12,
        color: '#b91c1c'
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [7, 1],
        text: '12 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 5],
        text: '8 m',
        offset: 0.6
      }
    ]
  },
  options: ['3 doboz', '4 doboz', '5 doboz', '6 doboz'],
  answer: '4 doboz',
  keywords: ['összetett síkidom', 'kör területe', 'felfelé kerekítés'],
  solution: `**Téglalap területe:** $12 \\cdot 8 = 96\\text{ m}^2$.

**Félkör területe** ($d = 8\\text{ m} \\Rightarrow r = 4\\text{ m}$):
$\\dfrac{4^2 \\cdot 3{,}14}{2} = 8 \\cdot 3{,}14 = 25{,}12\\text{ m}^2$.

**Kavicsos kör területe** ($d = 4\\text{ m} \\Rightarrow r = 2\\text{ m}$):
$2^2 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$.

**Füvesítendő terület:** $96 + 25{,}12 - 12{,}56 = 108{,}56\\text{ m}^2$.

**Dobozok száma:** $108{,}56 : 30 \\approx 3{,}62$ — a 3 doboz kevés, ezért **4 doboz** kell.

*Az 5 doboz akkor jön ki, ha elfelejtjük kivonni a kavicsos kört ($121{,}12 : 30 \\approx 4{,}04 \\to 5$), a 3 doboz pedig a hibás lefelé kerekítés eredménye.*`
},
{
  id: 'G8-A-K-03',
  slotId: 'A-K-03',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.5',
  title: 'Festett 5 × 5 × 5-ös kocka — ki téved?',
  difficulty: 6,
  scenario: `Egy **5 × 5 × 5**-ös nagy kockát kívülről teljesen pirosra festenek, majd szétszedik 125 darab egyforma kis kockára. Négy tanuló állítást fogalmaz meg a kis kockákról:

- **Anna:** „Pontosan 27 darab teljesen festetlen kis kocka van.”
- **Bence:** „A pontosan 1 lapon festett kis kockákból kevesebb van, mint a 2 lapon festettekből.”
- **Csilla:** „A pontosan 2 lapon festett kis kockák száma 36.”
- **Dávid:** „A legalább 2 lapon festett kis kockák száma 44.”`,
  question: 'Melyik tanuló állítása **HAMIS**?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 5,
      h: 5
    },
    cubeEdge: 1,
    unit: 'cm'
  },
  options: ['Anna', 'Bence', 'Csilla', 'Dávid'],
  answer: 'Bence',
  keywords: ['festett kocka', 'állítások értékelése', 'térlátás'],
  solution: `Vizsgáljuk meg a kis kockák csoportjait az $5 \\times 5 \\times 5$-ös kockában:
- **0 lapon festett (belső mag):** $(5 - 2)^3 = 3^3 = 27$ db → **Anna igaz**.
- **1 lapon festett (lapközepek):** $6 \\cdot (5 - 2)^2 = 6 \\cdot 9 = 54$ db.
- **2 lapon festett (élközepek):** $12 \\cdot (5 - 2) = 12 \\cdot 3 = 36$ db → **Csilla igaz**.
- **3 lapon festett (csúcsok):** $8$ db.

Ellenőrzés: $27 + 54 + 36 + 8 = 125$ db.

- **Dávid:** legalább 2 lapon festett = $36 + 8 = 44$ db → **igaz**.
- **Bence:** 1 lapon festett ($54$) kevesebb lenne, mint 2 lapon festett ($36$)? Nem, $54 > 36$, tehát **Bence állítása hamis**.

*Gyakori tévedés a $3 \\times 3 \\times 3$-as kockából általánosítani, ahol valóban kevesebb az 1 lapon festett (6), mint a 2 lapon festett (12) — de $n \\ge 5$ esetén ez már megfordul.*`
},
{
  id: 'G8-A-K-04',
  slotId: 'A-K-04',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'L alakú terasz térkövezése',
  difficulty: 6,
  scenario: 'Egy L alakú kerti terasz külső befoglaló mérete **10 m × 7 m**, a kivágott sarok mérete **4 m × 3 m**. A teraszt **50 cm × 50 cm**-es térkőlapokkal burkolják. A lapokat **12 darabos** csomagokban árulják (csomag nem bontható), egy csomag ára **7200 Ft**.',
  question: 'Mennyibe kerülnek a burkoláshoz szükséges térkőcsomagok?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 10,
      h: 7
    },
    cut: {
      w: 4,
      h: 3
    },
    unit: 'm'
  },
  options: ['136 800 Ft', '139 200 Ft', '144 000 Ft', '172 800 Ft'],
  answer: '144 000 Ft',
  keywords: ['L alakú terület', 'lefedés', 'felfelé kerekítés', 'költségszámítás'],
  solution: `**Terasz területe:** $10 \\cdot 7 - 4 \\cdot 3 = 70 - 12 = 58\\text{ m}^2$.

**Egy térkőlap területe:** $0{,}5 \\cdot 0{,}5 = 0{,}25\\text{ m}^2$, vagyis $1\\text{ m}^2$-re $4$ lap kell.

**Szükséges lapok:** $58 \\cdot 4 = 232\\text{ db}$.

**Csomagok száma:** $232 : 12 = 19{,}33\\ldots$ — mivel csomag nem bontható, **20 csomagot** kell venni.

**Költség:** $20 \\cdot 7200 = \\mathbf{144\\,000\\text{ Ft}}$.

*A 136 800 Ft a lefelé kerekített 19 csomag ára, a 139 200 Ft törtcsomaggal számol, a 172 800 Ft pedig a kivágott sarok levonása nélkül (24 csomag) adódik.*`
},
{
  id: 'G8-A-K-05',
  slotId: 'A-K-05',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.2',
  title: 'Drónbázis és félúti jeladó',
  difficulty: 5,
  scenario: 'Egy térképi koordináta-rendszerben **1 egység = 100 m**. Egy drón az $A(-4; -1)$ bázisról egyenes vonalban a $B(8; 4)$ átjátszóállomásra repül. Pontosan az $AB$ szakasz **felezőpontjában** egy jeladót telepítenek.',
  question: 'Mik a jeladó koordinátái, és milyen messze van a jeladó az $A$ bázistól?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 9,
    yMin: -2,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: -4,
        y: -1,
        color: '#2563eb'
      },
      {
        label: 'B',
        x: 8,
        y: 4,
        color: '#ef4444'
      }
    ],
    lines: [
      {
        x1: -4,
        y1: -1,
        x2: 8,
        y2: 4,
        color: '#2563eb',
        dashed: true
      }
    ]
  },
  options: [
    '(2; 1,5), távolság 650 m',
    '(2; 1,5), távolság 1300 m',
    '(6; 2,5), távolság 650 m',
    '(2; 2,5), távolság 850 m'
  ],
  answer: '(2; 1,5), távolság 650 m',
  keywords: ['felezőpont', 'Pitagorasz-tétel', 'koordináta-rendszer'],
  solution: `**Felezőpont koordinátái:**
$F = \\left(\\dfrac{-4 + 8}{2};\\ \\dfrac{-1 + 4}{2}\\right) = (2;\\ 1{,}5)$.

**$AB$ távolsága** (Pitagorasz-tétel):
$\\Delta x = 8 - (-4) = 12$, $\\Delta y = 4 - (-1) = 5$.
$AB = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ egység $= 1300\\text{ m}$.

**A jeladó távolsága $A$-tól:** $1300 : 2 = \\mathbf{650\\text{ m}}$.

*Az 1300 m a teljes $AB$ szakasz hossza; a (6; 2,5) pedig a különbségek fele a koordináták átlaga helyett.*`
},
{
  id: 'G8-A-K-06',
  slotId: 'A-K-06',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Díszkockák az akváriumban',
  difficulty: 6,
  scenario: 'Egy **60 cm** hosszú, **30 cm** széles és **40 cm** magas, felül nyitott akváriumban **30 cm** magasan áll a víz. Óvatosan beleengednek **két egyforma**, **15 cm** élű tömör díszkockát, amelyek teljesen elmerülnek.',
  question: 'Hány centiméterrel emelkedik meg a vízszint, és kifolyik-e a víz az akváriumból?',
  visual: {
    type: 'box3d',
    box: {
      l: 60,
      w: 30,
      h: 40
    },
    cubeEdge: 15,
    unit: 'cm'
  },
  options: [
    '1,875 cm-rel emelkedik, nem folyik ki',
    '3,75 cm-rel emelkedik, nem folyik ki',
    '5,625 cm-rel emelkedik, nem folyik ki',
    '11,25 cm-rel emelkedik, kifolyik a víz'
  ],
  answer: '3,75 cm-rel emelkedik, nem folyik ki',
  keywords: ['téglatest', 'térfogat', 'vízszint-emelkedés'],
  solution: `**Az akvárium alapterülete:** $T = 60 \\cdot 30 = 1800\\text{ cm}^2$.

**A két díszkocka össztérfogata:** $V = 2 \\cdot 15^3 = 2 \\cdot 3375 = 6750\\text{ cm}^3$.

**Vízszint-emelkedés:** $\\Delta h = \\dfrac{V}{T} = \\dfrac{6750}{1800} = \\mathbf{3{,}75\\text{ cm}}$.

**Új vízszint:** $30 + 3{,}75 = 33{,}75\\text{ cm} < 40\\text{ cm}$, tehát **nem folyik ki**.

*Az 1,875 cm csak egyetlen kockával számol; az 5,625 cm akkor adódik, ha az alapterület helyett a $30 \\times 40$-es oldallappal osztunk.*`
},
{
  id: 'G8-A-K-07',
  slotId: 'A-K-07',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.2',
  title: 'Tükrözés eltolt tengelyre',
  difficulty: 5,
  scenario: 'A koordináta-rendszerben adott az $A(-1; 1)$ és a $B(2; 5)$ pont. Az $A$ pontot tükrözzük a piros szaggatott **$x = 2$** egyenesre, így kapjuk a $C$ pontot.',
  question: 'Mik a $C$ pont koordinátái, és mekkora az $ABC$ háromszög területe?',
  visual: {
    type: 'coordinateGrid',
    xMin: -2,
    xMax: 6,
    yMin: 0,
    yMax: 6,
    points: [
      {
        label: 'A',
        x: -1,
        y: 1,
        color: '#2563eb'
      },
      {
        label: 'B',
        x: 2,
        y: 5,
        color: '#16a34a'
      }
    ],
    lines: [
      {
        x1: 2,
        y1: 0,
        x2: 2,
        y2: 6,
        color: '#ef4444',
        dashed: true
      },
      {
        x1: -1,
        y1: 1,
        x2: 2,
        y2: 5,
        color: '#2563eb'
      }
    ]
  },
  options: ['C(1; 1), T = 4', 'C(5; 1), T = 12', 'C(5; 1), T = 24', 'C(4; 1), T = 10'],
  answer: 'C(5; 1), T = 12',
  keywords: ['tengelyes tükrözés', 'háromszög területe', 'koordináta-rendszer'],
  solution: `**Tükrözés az $x = 2$ egyenesre:**
Az $A(-1; 1)$ pont $2 - (-1) = 3$ egységre van balra a tengelytől, így a $C$ tükörkép 3 egységre lesz jobbra, azonos $y$-koordinátával:
$C = (2 + 3;\\ 1) = \\mathbf{(5; 1)}$.

**Háromszög területe:**
- Alap: $AC = 5 - (-1) = 6$ egység,
- Magasság ($B$ távolsága az $y = 1$ egyenestől): $m = 5 - 1 = 4$ egység.
$T = \\dfrac{6 \\cdot 4}{2} = \\mathbf{12}$ területegység.

*A C(1; 1) az $y$-tengelyre való tükrözés hibája; a T = 24 pedig elhagyja a 2-vel való osztást.*`
},
{
  id: 'G8-A-K-08',
  slotId: 'A-K-08',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.2',
  title: 'Kockatorony kiegészítése téglatestté',
  difficulty: 6,
  scenario: 'Az ábrán látható építményt **2 cm** élű fakockákból ragasztották össze (a rejtett alsó helyeken minden oszlop végig tömör). Az építményt további 2 cm-es fakockákkal szeretnék kiegészíteni a **legkisebb befoglaló téglatestté**.',
  question: 'Hány $\\text{cm}^3$ a kiegészítéshez szükséges (hiányzó) kockák össztérfogata?',
  visual: {
    type: 'cubeStack',
    heights: [
      [3, 2, 1],
      [2, 1, 1],
      [1, 1, 0]
    ],
    front: true,
    label: '1 kis kocka éle: 2 cm'
  },
  options: ['15 cm³', '30 cm³', '96 cm³', '120 cm³'],
  answer: '120 cm³',
  keywords: ['befoglaló test', 'kockaépítmény', 'térfogat'],
  solution: `**Meglévő kockák száma** soronként (hátulról előre):
- hátsó sor: $3 + 2 + 1 = 6$ db,
- középső sor: $2 + 1 + 1 = 4$ db,
- első sor: $1 + 1 + 0 = 2$ db.
Összesen $6 + 4 + 2 = 12$ db kocka.

**Legkisebb befoglaló téglatest:** $3 \\times 3 \\times 3 = 27$ db kocka.

**Hiányzó kockák:** $27 - 12 = 15$ db.

**Egy kis kocka térfogata:** $2^3 = 8\\text{ cm}^3$.

**Hiányzó térfogat:** $15 \\cdot 8 = \\mathbf{120\\text{ cm}^3}$.

*A 15 cm³ a darabszámot tekinti térfogatnak, a 30 cm³ csak 2-vel szoroz 8 helyett, a 96 cm³ pedig a meglévő 12 kocka térfogata.*`
},
{
  id: 'G8-A-K-09',
  slotId: 'A-K-09',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.2',
  title: 'Tájfutópálya légvonalban',
  difficulty: 5,
  scenario: `Egy tájfutó a rajtpontból indulva az iránytű szerint az alábbi három egyenes szakaszt futja le:

1. **800 m** északra,
2. **1200 m** keletre,
3. **300 m** délre.`,
  question: 'Milyen messze van légvonalban a célpont a rajtponttól?',
  visual: {
    type: 'compass',
    center: 'Rajt',
    points: [
      {
        direction: 'N',
        label: 'É'
      },
      {
        direction: 'E',
        label: 'K'
      },
      {
        direction: 'S',
        label: 'D'
      }
    ]
  },
  options: ['1300 m', '1630 m', '1700 m', '2300 m'],
  answer: '1300 m',
  keywords: ['égtájak', 'Pitagorasz-tétel', 'elmozdulás'],
  solution: `**Eredő elmozdulás irányonként:**
- Észak–dél: $800 - 300 = 500\\text{ m}$ északra,
- Kelet–nyugat: $1200\\text{ m}$ keletre.

A két irány merőleges egymásra, így a légvonalbeli távolság (Pitagorasz-tétel):
$d = \\sqrt{500^2 + 1200^2} = \\sqrt{250\\,000 + 1\\,440\\,000} = \\sqrt{1\\,690\\,000} = \\mathbf{1300\\text{ m}}$.

*Az 1700 m az eredő szakaszok összege ($500 + 1200$), a 2300 m a teljes lefutott út, az 1630 m pedig akkor jön ki, ha a 300 m-t kivonás helyett hozzáadjuk a 800 m-hez.*`
},
{
  id: 'G8-A-K-10',
  slotId: 'A-K-10',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.2',
  title: 'Raktári robot körútja',
  difficulty: 6,
  scenario: `Egy raktári robot a $(0; 0)$ töltőállomásról indul, és a következő parancsokat hajtja végre (1 egység = 1 m):

1. **9 m** keletre, 2. **4 m** északra, 3. **1 m** nyugatra, 4. **2 m** északra.

A $P$ célpontból a robot egyenesen, **légvonalban** tér vissza a $(0; 0)$ töltőállomásra. A robot végig **0,5 m/s** egyenletes sebességgel halad.`,
  question: 'Hány másodpercig tart a teljes körút?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 7,
    points: [
      {
        label: 'Start',
        x: 0,
        y: 0,
        color: '#16a34a'
      },
      {
        label: 'P',
        x: 8,
        y: 6,
        color: '#ef4444'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 0,
        x2: 9,
        y2: 0,
        color: '#2563eb'
      },
      {
        x1: 9,
        y1: 0,
        x2: 9,
        y2: 4,
        color: '#2563eb'
      },
      {
        x1: 9,
        y1: 4,
        x2: 8,
        y2: 4,
        color: '#2563eb'
      },
      {
        x1: 8,
        y1: 4,
        x2: 8,
        y2: 6,
        color: '#2563eb'
      },
      {
        x1: 8,
        y1: 6,
        x2: 0,
        y2: 0,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['13 s', '20 s', '52 s', '60 s'],
  answer: '52 s',
  keywords: ['koordináta-rendszer', 'Pitagorasz-tétel', 'sebesség'],
  solution: `**A $P$ célpont koordinátái:**
$x = 9 - 1 = 8$, $y = 4 + 2 = 6$, tehát $P(8; 6)$.

**Odaút hossza:** $9 + 4 + 1 + 2 = 16\\text{ m}$.

**Visszaút légvonalban:** $\\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\text{ m}$.

**Teljes út:** $16 + 10 = 26\\text{ m}$.

**Idő:** $t = \\dfrac{26}{0{,}5} = \\mathbf{52\\text{ s}}$.

*A 13 s a 0,5-del való szorzás (osztás helyett), a 20 s csak a visszaút ideje, a 60 s pedig légvonal helyett $8 + 6 = 14\\text{ m}$-es visszaúttal számol.*`
},
{
  id: 'G8-A-K-11',
  slotId: 'A-K-11',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Víztartály rozsdavédő festése',
  difficulty: 6,
  scenario: 'Egy gazdaságban egy **2 m átmérőjű** és **3 m magas**, felül **nyitott** henger alakú fém víztartály **külső palástját és külső alját** rozsdavédő festékkel kenik le. **1 doboz** festék **6 m²** felületre elegendő. ($\\pi \\approx 3{,}14$)',
  question: 'Legalább hány doboz festéket kell megvásárolni?',
  visual: {
    type: 'cylinder',
    dLabel: 'd = 2 m',
    hLabel: 'm = 3 m',
    label: 'felül nyitott tartály'
  },
  options: ['3 doboz', '4 doboz', '5 doboz', '9 doboz'],
  answer: '4 doboz',
  keywords: ['henger felszíne', 'nyitott henger', 'felfelé kerekítés'],
  solution: `**Sugár:** $r = d : 2 = 2 : 2 = 1\\text{ m}$.

**Alap területe (csak az alja):** $T_{\\text{alap}} = r^2 \\pi \\approx 1^2 \\cdot 3{,}14 = 3{,}14\\text{ m}^2$.

**Palást területe:** $T_{\\text{palást}} = 2 r \\pi m \\approx 2 \\cdot 1 \\cdot 3{,}14 \\cdot 3 = 18{,}84\\text{ m}^2$.

**Összes festendő felület:** $3{,}14 + 18{,}84 = 21{,}98\\text{ m}^2$.

**Dobozok száma:** $21{,}98 : 6 \\approx 3{,}66$ — ezért legalább **4 doboz** festék kell.

*Az 5 doboz zárt hengerrel számol (tetejével együtt: $25{,}12 : 6 \\approx 4{,}19 \\to 5$), a 9 doboz sugár helyett átmérővel számol, a 3 doboz pedig hibás lefelé kerekítés.*`
},
{
  id: 'G8-A-K-12',
  slotId: 'A-K-12',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.2',
  thinkingSub: '3.1',
  title: 'Biztonsági kamera a múzeumudvaron',
  difficulty: 6,
  scenario: 'Egy múzeum udvarán a $K(1; 1)$ pontban elhelyezett biztonsági kamera minden irányba lát, kivéve azokat a területeket, amelyeket az $F_1(3; 2)$ és $F_2(3; 4)$ pontok között húzódó tömör kőfal kitakar. Az udvaron négy szobor áll: $S_1(5; 2)$, $S_2(5; 4)$, $S_3(7; 5)$ és $S_4(5; 6)$.',
  question: 'Melyik szobrot **LÁTJA** a kamera?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 7,
    points: [
      {
        label: 'K',
        x: 1,
        y: 1,
        color: '#2563eb'
      },
      {
        label: 'S₁',
        x: 5,
        y: 2,
        color: '#ef4444'
      },
      {
        label: 'S₂',
        x: 5,
        y: 4,
        color: '#ef4444'
      },
      {
        label: 'S₃',
        x: 7,
        y: 5,
        color: '#ef4444'
      },
      {
        label: 'S₄',
        x: 5,
        y: 6,
        color: '#ef4444'
      }
    ],
    lines: [
      {
        x1: 3,
        y1: 2,
        x2: 3,
        y2: 4,
        color: '#0f172a'
      }
    ]
  },
  options: ['S₁(5; 2)', 'S₂(5; 4)', 'S₃(7; 5)', 'S₄(5; 6)'],
  answer: 'S₁(5; 2)',
  keywords: ['látószög', 'takarás', 'koordináta-rendszer'],
  solution: `Húzzuk meg a $K(1; 1)$-ből a fal két végpontján áthaladó határsugarakat!

- **Alsó határsugár** ($K \\to F_1$): $\\Delta x = 2$-re $\\Delta y = 1$, tehát $x = 5$-nél $y = 1 + 2 = 3$, $x = 7$-nél $y = 1 + 3 = 4$.
- **Felső határsugár** ($K \\to F_2$): $\\Delta x = 2$-re $\\Delta y = 3$, tehát $x = 5$-nél $y = 1 + 6 = 7$, $x = 7$-nél $y = 1 + 9 = 10$.

A fal $x > 3$-ra a két határsugár közötti sávot takarja ki:
- $S_1(5; 2)$: $y = 2 < 3$ → az alsó határsugár **alatt** van, tehát **LÁTHATÓ**!
- $S_2(5; 4)$ és $S_4(5; 6)$: $3 \\le y \\le 7$ → takarásban vannak.
- $S_3(7; 5)$: $4 \\le 5 \\le 10$ → takarásban van.

*Sokan csak a fal $y \\in [2; 4]$ sávját nézik párhuzamosan, pedig a kamera pontszerű forrás, így az árnyék tölcsérszerűen kiszélesedik.*`
},
{
  id: 'G8-A-K-13',
  slotId: 'A-K-13',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.5',
  title: 'Logótervek szimmetriája',
  difficulty: 5,
  scenario: 'Egy grafikus négy különböző síkidomból tervez logót: **szabályos ötszög**, **rombusz** (nem négyzet), **téglalap** (nem négyzet) és **egyenlő szárú trapéz** (nem téglalap). A szimmetriájukról négy állítás hangzik el.',
  question: 'Melyik állítás **IGAZ**?',
  visual: {
    type: 'figure',
    width: 12,
    height: 3.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.5, 2.7],
          [2.45, 2],
          [2.1, 0.9],
          [0.9, 0.9],
          [0.55, 2]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [1.5, 0.35],
        text: 'szab. ötszög',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [4.5, 2.7],
          [5.4, 1.8],
          [4.5, 0.9],
          [3.6, 1.8]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'text',
        at: [4.5, 0.35],
        text: 'rombusz',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [6.5, 1],
          [8.5, 1],
          [8.5, 2.6],
          [6.5, 2.6]
        ],
        fill: '#fef3c7',
        stroke: '#b45309'
      },
      {
        kind: 'text',
        at: [7.5, 0.35],
        text: 'téglalap',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [9.4, 1],
          [11.6, 1],
          [11.1, 2.6],
          [9.9, 2.6]
        ],
        fill: '#fce7f3',
        stroke: '#9d174d'
      },
      {
        kind: 'text',
        at: [10.5, 0.35],
        text: 'egyenlő sz. trapéz',
        size: 11
      }
    ]
  },
  options: [
    'A szabályos ötszög középpontosan szimmetrikus.',
    'A téglalapnak és a rombusznak is pontosan 2 szimmetriatengelye van, és mindkettő középpontosan szimmetrikus.',
    'Az egyenlő szárú trapéz középpontosan szimmetrikus, de nincs szimmetriatengelye.',
    'Mind a négy síkidom középpontosan szimmetrikus.'
  ],
  answer: 'A téglalapnak és a rombusznak is pontosan 2 szimmetriatengelye van, és mindkettő középpontosan szimmetrikus.',
  keywords: ['tengelyes szimmetria', 'középpontos szimmetria', 'állítások értékelése'],
  solution: `Vizsgáljuk meg sorban a négy alakzatot:
- **Szabályos ötszög:** 5 szimmetriatengelye van, de **nem** középpontosan szimmetrikus (páratlan oldalszámú szabályos sokszög 180°-os elforgatáskor nem fed önmagára).
- **Rombusz (nem négyzet):** **2** szimmetriatengely (a két átló) és középpontosan szimmetrikus.
- **Téglalap (nem négyzet):** **2** szimmetriatengely (a két oldalfelező merőleges) és középpontosan szimmetrikus.
- **Egyenlő szárú trapéz (nem téglalap):** **1** szimmetriatengelye van, de **nem** középpontosan szimmetrikus.

Ezért kizárólag a második állítás **igaz**.`
},
{
  id: 'G8-A-K-14',
  slotId: 'A-K-14',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.5',
  title: 'Befér-e a fémrúd a szerszámosládába?',
  difficulty: 7,
  scenario: 'Egy téglatest alakú szerszámosláda belső méretei **60 cm × 45 cm × 40 cm**. Szeretnének beletenni egy **82 cm** hosszú, vékony fémrudat úgy, hogy a láda tetejét teljesen le lehessen csukni.',
  question: 'Befér-e a 82 cm-es rúd a ládába, és mekkora a láda leghosszabb belső (test)átlója?',
  visual: {
    type: 'box3d',
    box: {
      l: 60,
      w: 45,
      h: 40
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: [
    'Nem fér be, mert a leghosszabb él csak 60 cm.',
    'Nem fér be, mert az alaplap átlója csak 75 cm.',
    'Befér, mert a testátló pontosan 85 cm.',
    'Befér, mert a testátló pontosan 100 cm.'
  ],
  answer: 'Befér, mert a testátló pontosan 85 cm.',
  keywords: ['térbeli Pitagorasz-tétel', 'testátló', 'befoglaló test'],
  solution: `Egy téglatestben a leghosszabb egyenes szakasz a **testátló**, amelyet két Pitagorasz-tétellel kapunk meg:

1. **Alaplap átlója:**
$d = \\sqrt{60^2 + 45^2} = \\sqrt{3600 + 2025} = \\sqrt{5625} = 75\\text{ cm}$.

2. **Testátló** (az alaplap átlója és a magasság derékszöget zár be):
$D = \\sqrt{75^2 + 40^2} = \\sqrt{5625 + 1600} = \\sqrt{7225} = \\mathbf{85\\text{ cm}}$.

Mivel $82\\text{ cm} < 85\\text{ cm}$, a fémrúd **befér** átlósan a ládába.

*Gyakori csapda, hogy csak az alaplap 75 cm-es átlóját vizsgáljuk, és elfelejtjük kihasználni a doboz 40 cm-es magasságát.*`
},
{
  id: 'G8-A-K-15',
  slotId: 'A-K-15',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Fesztiválsátor ponyvaigénye',
  difficulty: 6,
  scenario: 'Egy fesztiválsátor háromszög alapú hasáb alakú: alapja egyenlő szárú háromszög, amelynek alapéle **3 m**, magassága **2 m**, a sátor hossza pedig **4 m**. A sátor két ferde tetőoldalát és két háromszög alakú homlokzatát vízhatlan ponyvából varrják (az alját nem). A ponyva ára **2500 Ft/m²**.',
  question: 'Mennyibe kerül a sátorhoz szükséges ponyva?',
  visual: {
    type: 'triPrism',
    baseLabel: '3 m',
    heightLabel: '2 m',
    lengthLabel: '4 m',
    sideLabel: 's = ?'
  },
  options: ['50 000 Ft', '55 000 Ft', '65 000 Ft', '95 000 Ft'],
  answer: '65 000 Ft',
  keywords: ['háromszög alapú hasáb', 'Pitagorasz-tétel', 'felszín'],
  solution: `**A ferde tetőszár ($s$) hossza** Pitagorasz-tétellel (a fél alap $3 : 2 = 1{,}5\\text{ m}$):
$s = \\sqrt{1{,}5^2 + 2^2} = \\sqrt{2{,}25 + 4} = \\sqrt{6{,}25} = 2{,}5\\text{ m}$.

**Ponyvafelület:**
- két háromszög homlokzat: $2 \\cdot \\dfrac{3 \\cdot 2}{2} = 6\\text{ m}^2$,
- két ferde tetőoldal: $2 \\cdot (2{,}5 \\cdot 4) = 20\\text{ m}^2$.
Összesen $6 + 20 = 26\\text{ m}^2$.

**Költség:** $26 \\cdot 2500 = \\mathbf{65\\,000\\text{ Ft}}$.

*Az 50 000 Ft lehagyja a két háromszög homlokzatot, az 55 000 Ft a ferde szár helyett a 2 m-es magassággal számol, a 95 000 Ft pedig az alját ($12\\text{ m}^2$) is beleszámolja.*`
},
{
  id: 'G8-A-K-16',
  slotId: 'A-K-16',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.2',
  title: 'Drón és kerékpáros a kilátók között',
  difficulty: 6,
  scenario: 'Egy **1 : 50 000** méretarányú turistatérképen két kilátó közötti légvonalbeli távolság **6 cm**, a kanyargós kerékpárút hossza pedig **9 cm**. Péter és a drónja egyszerre indul el az első kilátótól a táblázatban megadott sebességekkel.',
  question: 'Hány perccel hamarabb ér oda a drón a második kilátóhoz, mint Péter?',
  visual: {
    type: 'table',
    caption: 'Adatok az 1 : 50 000 méretarányú térképről',
    headers: ['Útvonal', 'Térképi hossz', 'Átlagsebesség'],
    rows: [
      ['Légvonal (drón)', '6 cm', '30 km/h'],
      ['Kerékpárút (Péter)', '9 cm', '15 km/h']
    ]
  },
  options: ['6 perc', '12 perc', '18 perc', '24 perc'],
  answer: '12 perc',
  keywords: ['méretarány', 'térkép', 'sebesség', 'időkülönbség'],
  solution: `**Méretarány átváltása:**
$1\\text{ cm}$ a térképen $50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$ a valóságban.

**Valódi távolságok és menetidők:**
- **Drón:** $6 \\cdot 0{,}5 = 3\\text{ km} \\Rightarrow t_1 = \\dfrac{3}{30} = 0{,}1\\text{ óra} = 6\\text{ perc}$.
- **Péter:** $9 \\cdot 0{,}5 = 4{,}5\\text{ km} \\Rightarrow t_2 = \\dfrac{4{,}5}{15} = 0{,}3\\text{ óra} = 18\\text{ perc}$.

**Időkülönbség:** $18 - 6 = \\mathbf{12\\text{ perc}}$.

*A 6 perc a drón, a 18 perc Péter menetideje; a 24 perc a két idő összege.*`
},
{
  id: 'G8-A-K-17',
  slotId: 'A-K-17',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.2',
  title: 'Három transzformáció egymás után',
  difficulty: 6,
  scenario: `A $P(3; -2)$ ponton egymás után három síkbeli transzformációt hajtunk végre:

1. Elforgatjuk az origó körül **90°-kal pozitív irányba** (az óramutató járásával ellentétesen).
2. A kapott pontot tükrözzük az **$y$-tengelyre**.
3. Végül eltoljuk a **$(+4; -5)$** vektorral.`,
  question: 'Mik a végső $P\'\'\'$ képpont koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 6,
    yMin: -5,
    yMax: 5,
    points: [
      {
        label: 'P',
        x: 3,
        y: -2,
        color: '#ef4444'
      },
      {
        label: 'O',
        x: 0,
        y: 0,
        color: '#0f172a'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 0,
        x2: 3,
        y2: -2,
        color: '#64748b',
        dashed: true
      }
    ]
  },
  options: ['(2; −2)', '(6; −2)', '(6; −8)', '(2; 8)'],
  answer: '(2; −2)',
  keywords: ['elforgatás', 'tengelyes tükrözés', 'eltolás', 'koordináta-rendszer'],
  solution: `Kövesd lépésről lépésre a $P(3; -2)$ pontot:

1. **+90°-os forgatás az origó körül:** $(x; y) \\to (-y; x)$, tehát
$P(3; -2) \\to P'(2; 3)$.
2. **Tükrözés az $y$-tengelyre:** az $x$-koordináta előjele változik,
$P'(2; 3) \\to P''(-2; 3)$.
3. **Eltolás $(+4; -5)$ vektorral:**
$P''' = (-2 + 4;\\ 3 - 5) = \\mathbf{(2; -2)}$.

*A (6; −8) negatív irányú forgatással vagy $x$-tengelyes tükrözéssel adódik; a (6; −2) kihagyja a tükrözést.*`
},
{
  id: 'G8-A-K-18',
  slotId: 'A-K-18',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.2',
  title: 'Dísztér átlós kőösvényei',
  difficulty: 6,
  scenario: 'Egy szabályos sokszög alakú park minden **belső szöge 150°**. A tervezők minden csúcsot egyenes kőösvénnyel kötnek össze az összes nem szomszédos csúccsal, vagyis megépítik a sokszög **összes átlóját**.',
  question: 'Hány átlója van ennek a szabályos sokszögnek?',
  visual: {
    type: 'formula',
    formula: 'Külső szög = 180° − 150°',
    variables: [
      {
        name: 'n',
        desc: 'a szabályos sokszög oldalainak száma'
      },
      {
        name: 'átlók száma',
        desc: 'n · (n − 3) / 2'
      }
    ]
  },
  options: ['12', '54', '66', '108'],
  answer: '54',
  keywords: ['szabályos sokszög', 'belső szög', 'átlók száma'],
  solution: `**Oldalszám meghatározása külső szöggel:**
Egy külső szög $180^\\circ - 150^\\circ = 30^\\circ$.
Mivel a külső szögek összege mindig $360^\\circ$, a sokszög oldalszáma:
$n = \\dfrac{360^\\circ}{30^\\circ} = 12$ (szabályos tizenkétszög).

**Átlók száma:**
$\\dfrac{n(n - 3)}{2} = \\dfrac{12 \\cdot 9}{2} = \\mathbf{54}$.

*A 12 csak az oldalszám; a 66 az oldalakat is beleszámolja ($12 \\cdot 11 / 2$); a 108 pedig minden átlót kétszer számol.*`
},
{
  id: 'G8-A-K-19',
  slotId: 'A-K-19',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.6',
  title: 'Festett 6 × 5 × 4-es téglatest',
  difficulty: 7,
  scenario: 'Egy **6 × 5 × 4**-es téglatestet 120 darab 1 cm élű kis kockából raknak össze. A téglatestet kívülről minden lapján kékre festik, majd szétszedik a kis kockákra.',
  question: 'Hány olyan kis kocka lesz, amelynek **pontosan 1 lapja** kék?',
  visual: {
    type: 'box3d',
    box: {
      l: 6,
      w: 5,
      h: 4
    },
    cubeEdge: 1,
    unit: 'cm'
  },
  options: ['24', '36', '52', '96'],
  answer: '52',
  keywords: ['festett téglatest', 'térlátás', 'összeszámlálás'],
  solution: `Az 1 lapon festett kis kockák a téglatest 6 lapjának **belsejében** helyezkednek el (az éleket minden irányból 1–1 sorral levágjuk):

- Két $6 \\times 5$-ös lapon: $2 \\cdot (6 - 2)(5 - 2) = 2 \\cdot 4 \\cdot 3 = 24$ db,
- Két $6 \\times 4$-es lapon: $2 \\cdot (6 - 2)(4 - 2) = 2 \\cdot 4 \\cdot 2 = 16$ db,
- Két $5 \\times 4$-es lapon: $2 \\cdot (5 - 2)(4 - 2) = 2 \\cdot 3 \\cdot 2 = 12$ db.

**Összesen:** $24 + 16 + 12 = \\mathbf{52}$ db.

*Ellenőrzés: 0 festett $4 \\cdot 3 \\cdot 2 = 24$, 2 festett $4 \\cdot (4 + 3 + 2) = 36$, 3 festett $8$; $24 + 52 + 36 + 8 = 120$. A 24, 36 és 96 a belső, élkocka, illetve összes külső kocka száma.*`
},
{
  id: 'G8-A-K-20',
  slotId: 'A-K-20',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Trapéz alakú telek kerítése',
  difficulty: 5,
  scenario: 'Egy derékszögű trapéz alakú telek két párhuzamos oldala **26 m** és **18 m**, a hozzájuk merőleges oldal pedig **15 m**. A telek teljes kerületét kerítéssel kerítik be, kivéve egy **4 m** széles kapunyílást. A kerítés ára **8500 Ft/m**.',
  question: 'Mennyibe kerül a kerítés?',
  visual: {
    type: 'figure',
    width: 11,
    height: 6.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.2, 1],
          [9.8, 1],
          [7.2, 5.4],
          [1.2, 5.4]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'line',
        from: [7.2, 5.4],
        to: [7.2, 1],
        color: '#475569',
        dashed: true,
        width: 1.5
      },
      {
        kind: 'rightAngle',
        at: [1.2, 1],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'rightAngle',
        at: [1.2, 5.4],
        d1: [1, 0],
        d2: [0, -1]
      },
      {
        kind: 'dim',
        from: [1.2, 1],
        to: [9.8, 1],
        text: '26 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [1.2, 5.4],
        to: [7.2, 5.4],
        text: '18 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [1.2, 1],
        to: [1.2, 5.4],
        text: '15 m',
        offset: 0.6
      },
      {
        kind: 'dim',
        from: [7.2, 5.4],
        to: [9.8, 1],
        text: '?',
        offset: 0.45
      }
    ]
  },
  options: ['595 000 Ft', '612 000 Ft', '646 000 Ft', '663 000 Ft'],
  answer: '612 000 Ft',
  keywords: ['derékszögű trapéz', 'Pitagorasz-tétel', 'kerület'],
  solution: `**A ferde oldal hossza:**
A szaggatott magasság levág egy derékszögű háromszöget, amelynek befogói $26 - 18 = 8\\text{ m}$ és $15\\text{ m}$:
$c = \\sqrt{8^2 + 15^2} = \\sqrt{64 + 225} = \\sqrt{289} = 17\\text{ m}$.

**Kerület:** $K = 26 + 18 + 15 + 17 = 76\\text{ m}$.

**Kerítés hossza (kapu nélkül):** $76 - 4 = 72\\text{ m}$.

**Ár:** $72 \\cdot 8500 = \\mathbf{612\\,000\\text{ Ft}}$.

*A 646 000 Ft nem vonja le a 4 m-es kaput; az 595 000 Ft a ferde oldalt is 15 m-nek veszi; a 663 000 Ft pedig $8 + 15 = 23\\text{ m}$-t számol ferde oldalnak.*`
},
{
  id: 'G8-A-K-21',
  slotId: 'A-K-21',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.6',
  title: 'Tükrözés két párhuzamos egyenesre',
  difficulty: 7,
  scenario: 'Az $A(-2; 3)$ pontot először az **$x = 1$** (piros) egyenesre tükrözzük ($A_1$), majd az $A_1$ pontot az **$x = 5$** (kék) egyenesre tükrözzük ($A_2$). Ezután bármely más $B(x; y)$ ponttal is elvégezzük ugyanezt a két tükrözést ebben a sorrendben.',
  question: 'Mik $A_2$ koordinátái, és milyen egyetlen transzformációval helyettesíthető ez a két tükrözés?',
  visual: {
    type: 'coordinateGrid',
    xMin: -3,
    xMax: 7,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: -2,
        y: 3,
        color: '#16a34a'
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 0,
        x2: 1,
        y2: 5,
        color: '#ef4444',
        dashed: true
      },
      {
        x1: 5,
        y1: 0,
        x2: 5,
        y2: 5,
        color: '#2563eb',
        dashed: true
      }
    ]
  },
  options: [
    'A₂(6; 3), eltolás 8 egységgel jobbra',
    'A₂(2; 3), eltolás 4 egységgel jobbra',
    'A₂(6; 3), tükrözés az x = 3 egyenesre',
    'A₂(−10; 3), eltolás 8 egységgel balra'
  ],
  answer: 'A₂(6; 3), eltolás 8 egységgel jobbra',
  keywords: ['kettős tükrözés', 'párhuzamos tengelyek', 'eltolás'],
  solution: `**Kövesd az $A(-2; 3)$ pontot:**
1. $x = 1$-re tükrözve (távolság $1 - (-2) = 3$): $A_1 = (1 + 3;\\ 3) = (4; 3)$.
2. $x = 5$-re tükrözve (távolság $5 - 4 = 1$): $A_2 = (5 + 1;\\ 3) = \\mathbf{(6; 3)}$.

**Általánosan bármely $(x; y)$ pontra:**
$(x; y) \\to (2 - x; y) \\to (10 - (2 - x); y) = (x + 8; y)$.

Két párhuzamos tengelyre való egymás utáni tükrözés mindig **eltolás**, amelynek nagysága a két tengely távolságának ($5 - 1 = 4$) a **kétszerese**, vagyis **8 egység jobbra**.

*A (−10; 3) a fordított sorrendű tükrözés eredménye; a 4 egység elfelejti megkétszerezni a tengelyek távolságát.*`
},
{
  id: 'G8-A-K-22',
  slotId: 'A-K-22',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.2',
  title: 'Háromszög szögei egyenlettel',
  difficulty: 5,
  scenario: 'Egy háromszög belső szögei között az alábbi összefüggések érvényesek: a $\\beta$ szög **kétszerese** az $\\alpha$ szögnek, a $\\gamma$ szög pedig **15°-kal nagyobb** a $\\beta$ szögnél.',
  question: 'Mekkora a háromszög legnagyobb belső szöge, és milyen típusú a háromszög a szögei alapján?',
  visual: {
    type: 'figure',
    width: 9,
    height: 5.2,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [8, 1],
          [5.8, 4.5]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [2.2, 1.35],
        text: 'α',
        size: 14,
        color: '#1e40af'
      },
      {
        kind: 'text',
        at: [7, 1.35],
        text: '2α',
        size: 13,
        color: '#1e40af'
      },
      {
        kind: 'text',
        at: [5.5, 3.7],
        text: '2α + 15°',
        size: 12,
        color: '#b91c1c'
      }
    ]
  },
  options: ['66°, hegyesszögű', '81°, hegyesszögű', '90°, derékszögű', '93°, tompaszögű'],
  answer: '81°, hegyesszögű',
  keywords: ['háromszög szögösszege', 'egyenlet', 'háromszögek osztályozása'],
  solution: `A háromszög belső szögeinek összege $180^\\circ$:
$\\alpha + 2\\alpha + (2\\alpha + 15^\\circ) = 180^\\circ$
$5\\alpha + 15^\\circ = 180^\\circ$
$5\\alpha = 165^\\circ \\Rightarrow \\alpha = 33^\\circ$.

A másik két szög:
- $\\beta = 2 \\cdot 33^\\circ = 66^\\circ$,
- $\\gamma = 66^\\circ + 15^\\circ = \\mathbf{81^\\circ}$.

Mivel a legnagyobb szög $81^\\circ < 90^\\circ$, a háromszög **hegyesszögű**.

*A 93° akkor jön ki, ha a 15°-ot kivonás helyett hozzáadjuk a 180°-hoz ($5\\alpha = 195^\\circ \\Rightarrow \\alpha = 39^\\circ$).*`
},
{
  id: 'G8-A-K-23',
  slotId: 'A-K-23',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Kerti oszlop betonelemei raklapon',
  difficulty: 6,
  scenario: 'Egy kertben **3,6 m** magas díszoszlopot építenek egyforma, **12 cm** magas betonelemekből. Az oszlop minden egyes sorába **4 darab** elem kerül. A tüzépen csak teljes raklapot adnak el: egy raklapon **45 darab** elem van. (A habarcs vastagságát elhanyagoljuk.)',
  question: 'Legalább hány raklap betonelemet kell rendelni, és hány elem marad meg az építés után?',
  visual: {
    type: 'box3d',
    box: {
      l: 25,
      w: 12,
      h: 12
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: [
    '1 raklap, és 15 db marad meg',
    '2 raklap, és 30 db hiányzik',
    '3 raklap, és 15 db marad meg',
    '3 raklap, és 30 db marad meg'
  ],
  answer: '3 raklap, és 15 db marad meg',
  keywords: ['mértékegység-átváltás', 'felfelé kerekítés', 'maradék'],
  solution: `**Sorok száma:** $3{,}6\\text{ m} = 360\\text{ cm}$, így $360 : 12 = 30$ sor kell.

**Szükséges elemek:** $30 \\cdot 4 = 120\\text{ db}$.

**Raklapok száma:** $120 : 45 = 2{,}66\\ldots$ — mivel raklap nem bontható, **3 raklapot** kell rendelni.

**Megmaradó elemek:** $3 \\cdot 45 - 120 = 135 - 120 = \\mathbf{15\\text{ db}}$.

*Az 1 raklap elfelejti, hogy soronként 4 elem kell (csak 30 db-bal számol); a 2 raklap hibás lefelé kerekítés.*`
},
{
  id: 'G8-A-K-24',
  slotId: 'A-K-24',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Kavicsos sétaút a virágágyás körül',
  difficulty: 6,
  scenario: 'Egy parkban egy **4 m sugarú** kör alakú virágágyást egy **2 m széles**, körgyűrű alakú kavicsos sétaút vesz körül. A sétaútra **5 cm** vastagságban terítenek díszkavicsot. A kavicsot **0,5 m³**-es zsákokban szállítják (egy zsák nem bontható meg). ($\\pi \\approx 3{,}14$)',
  question: 'Legalább hány zsák díszkavicsot kell rendelni?',
  visual: {
    type: 'figure',
    width: 8,
    height: 8,
    shapes: [
      {
        kind: 'circle',
        c: [4, 4],
        r: 3,
        fill: '#e2e8f0',
        stroke: '#475569'
      },
      {
        kind: 'circle',
        c: [4, 4],
        r: 2,
        fill: '#bbf7d0',
        stroke: '#166534'
      },
      {
        kind: 'line',
        from: [4, 4],
        to: [6, 4],
        color: '#166534',
        width: 2
      },
      {
        kind: 'line',
        from: [6, 4],
        to: [7, 4],
        color: '#b91c1c',
        width: 2
      },
      {
        kind: 'text',
        at: [5, 4.45],
        text: '4 m',
        size: 12,
        color: '#166534'
      },
      {
        kind: 'text',
        at: [6.5, 4.45],
        text: '2 m',
        size: 12,
        color: '#b91c1c'
      },
      {
        kind: 'point',
        at: [4, 4],
        color: '#0f172a'
      }
    ]
  },
  options: ['2 zsák', '6 zsák', '7 zsák', '12 zsák'],
  answer: '7 zsák',
  keywords: ['körgyűrű', 'térfogat', 'mértékegység-átváltás', 'felfelé kerekítés'],
  solution: `**Külső sugár:** $R = 4 + 2 = 6\\text{ m}$, belső sugár $r = 4\\text{ m}$.

**Körgyűrű (sétaút) területe:**
$T = (R^2 - r^2)\\pi \\approx (6^2 - 4^2) \\cdot 3{,}14 = (36 - 16) \\cdot 3{,}14 = 20 \\cdot 3{,}14 = 62{,}8\\text{ m}^2$.

**Kavics térfogata** ($5\\text{ cm} = 0{,}05\\text{ m}$):
$V = 62{,}8 \\cdot 0{,}05 = 3{,}14\\text{ m}^3$.

**Zsákok száma:** $3{,}14 : 0{,}5 = 6{,}28$ — ezért legalább **7 zsák** kavics kell.

*A 2 zsák a 2 m szélességet tekinti sugárnak ($2^2 \\cdot 3{,}14 \\cdot 0{,}05$); a 12 zsák a teljes 6 m-es körrel számol a virágágyás kivonása nélkül; a 6 zsák pedig lefelé kerekít.*`
},
{
  id: 'G8-A-K-25',
  slotId: 'A-K-25',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.2',
  title: 'Rádiókapcsolat két kerékpáros között',
  difficulty: 7,
  scenario: 'Gábor és Hanna egyszerre indul el ugyanabból a kereszteződésből. **Gábor** egyenesen **észak felé** teker **18 km/h**, **Hanna** pedig egyenesen **kelet felé** teker **24 km/h** egyenletes sebességgel. A rádiós adóvevőik **legfeljebb 12 km** légvonalbeli távolságig működnek.',
  question: 'Az indulástól számítva hány perc múlva szakad meg közöttük a rádiókapcsolat?',
  visual: {
    type: 'compass',
    center: 'Start',
    points: [
      {
        direction: 'N',
        label: 'G'
      },
      {
        direction: 'E',
        label: 'H'
      }
    ]
  },
  options: ['17 perc', '24 perc', '30 perc', '40 perc'],
  answer: '24 perc',
  keywords: ['égtájak', 'Pitagorasz-tétel', 'sebesség', 'mozgás'],
  solution: `Az északi és keleti irány merőleges egymásra, így $t$ óra múlva a kereszteződéssel derékszögű háromszöget alkotnak:
- Gábor távolsága: $18t\\text{ km}$,
- Hanna távolsága: $24t\\text{ km}$.

**Légvonalbeli távolságuk $t$ óra múlva (Pitagorasz-tétel):**
$d = \\sqrt{(18t)^2 + (24t)^2} = t \\cdot \\sqrt{324 + 576} = t \\cdot \\sqrt{900} = 30t\\text{ km}$.

A kapcsolat $d = 12\\text{ km}$-nél szakad meg:
$30t = 12 \\Rightarrow t = \\dfrac{12}{30} = 0{,}4\\text{ óra} = 0{,}4 \\cdot 60 = \\mathbf{24\\text{ perc}}$.

*A 17 perc a sebességek puszta összeadásából adódik ($12 / 42\\text{ óra}$), ami csak ellentétes irányú haladásnál lenne igaz; a 30 és 40 perc csak egyikük sebességével számol.*`
},
{
  id: 'G8-A-K-26',
  slotId: 'A-K-26',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.5',
  title: 'Forgásszimmetrikus csempeminta',
  difficulty: 5,
  scenario: 'Egy múzeum padlójára szabályos 12-szög alakú díszcsempét terveznek. A csempe peremén minden **harmadik** csúcsot sötétkékre festenek (összesen 4 csúcsot, egymástól egyenlő távolságra), a közepébe pedig egy szabályos **6-ágú** csillagot rajzolnak.',
  question: 'Melyik állítás **igaz** a kész díszcsempe forgásszimmetriájára?',
  visual: {
    type: 'figure',
    width: 8,
    height: 8,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [7, 4],
          [6.6, 5.5],
          [5.5, 6.6],
          [4, 7],
          [2.5, 6.6],
          [1.4, 5.5],
          [1, 4],
          [1.4, 2.5],
          [2.5, 1.4],
          [4, 1],
          [5.5, 1.4],
          [6.6, 2.5]
        ],
        fill: '#f8fafc',
        stroke: '#334155'
      },
      {
        kind: 'line',
        from: [4, 2],
        to: [4, 6],
        color: '#d97706',
        width: 2.2
      },
      {
        kind: 'line',
        from: [2.27, 3],
        to: [5.73, 5],
        color: '#d97706',
        width: 2.2
      },
      {
        kind: 'line',
        from: [2.27, 5],
        to: [5.73, 3],
        color: '#d97706',
        width: 2.2
      },
      {
        kind: 'point',
        at: [7, 4],
        color: '#1d4ed8'
      },
      {
        kind: 'point',
        at: [4, 7],
        color: '#1d4ed8'
      },
      {
        kind: 'point',
        at: [1, 4],
        color: '#1d4ed8'
      },
      {
        kind: 'point',
        at: [4, 1],
        color: '#1d4ed8'
      },
      {
        kind: 'text',
        at: [4, 0.3],
        text: '4 kék csúcs + 6-ágú csillag',
        size: 12,
        color: '#475569'
      }
    ]
  },
  options: [
    'A legkisebb (0°-nál nagyobb) forgatási szög 180°, amellyel önmagába vihető.',
    'A legkisebb (0°-nál nagyobb) forgatási szög 30°, mert mindkét részlet a 12-szögön alapul.',
    'A legkisebb (0°-nál nagyobb) forgatási szög 60°, mert a csillag 6-ágú.',
    'A mintának egyáltalán nincs 360°-nál kisebb forgásszimmetriája.'
  ],
  answer: 'A legkisebb (0°-nál nagyobb) forgatási szög 180°, amellyel önmagába vihető.',
  keywords: ['forgásszimmetria', 'lkkt', 'állítások értékelése'],
  solution: `Vizsgáljuk külön-külön a két részlet legkisebb forgásszimmetria-szögét:

- A **4 festett csúcs** $360^\\circ : 4 = 90^\\circ$-onként kerül önmagára ($90^\\circ, 180^\\circ, 270^\\circ, 360^\\circ$).
- A **6-ágú csillag** $360^\\circ : 6 = 60^\\circ$-onként kerül önmagára ($60^\\circ, 120^\\circ, 180^\\circ, 240^\\circ, 300^\\circ, 360^\\circ$).

A teljes csempe akkor kerül pontosan önmagára, ha **mindkét** részlet egyszerre fedi önmagát: ez a két szög legkisebb közös többszöröse, $\\text{lkkt}(90^\\circ;\\ 60^\\circ) = \\mathbf{180^\\circ}$.

*$30^\\circ$-nál és $60^\\circ$-nál a kék csúcsok nem kerülnek kék csúcsokra; $90^\\circ$-nál pedig a 6-ágú csillag nem fedi önmagát.*`
},
{
  id: 'G8-A-K-27',
  slotId: 'A-K-27',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Horgásztó területe méretarányos rácson',
  difficulty: 5,
  scenario: 'Egy **1 : 5000** méretarányú térképen **1 cm × 1 cm**-es rácshálót fektetnek egy horgásztóra. A zölddel satírozott **17** négyzet teljesen a tavon belül van, a partvonal pedig további **14** négyzetet részben érint (ezeket fél négyzetnek számoljuk).',
  question: 'Mekkora a horgásztó becsült területe **hektárban**? ($1\\text{ ha} = 10\\,000\\text{ m}^2$)',
  visual: {
    type: 'grid',
    w: 8,
    h: 6,
    shadedCells: [
      [2, 1],
      [3, 1],
      [4, 1],
      [1, 2],
      [2, 2],
      [3, 2],
      [4, 2],
      [5, 2],
      [1, 3],
      [2, 3],
      [3, 3],
      [4, 3],
      [5, 3],
      [6, 3],
      [2, 4],
      [3, 4],
      [4, 4]
    ]
  },
  options: ['4,25 ha', '6 ha', '7,75 ha', '60 ha'],
  answer: '6 ha',
  keywords: ['területbecslés', 'méretarány', 'hektár'],
  solution: `**1. Becsült négyzetek száma:** $17 + 14 : 2 = 17 + 7 = 24$ négyzet.

**2. Egy rácsnégyzet valódi területe:** $1\\text{ cm}$ a térképen $5000\\text{ cm} = 50\\text{ m}$ a valóságban.
Egy négyzet területe: $50 \\cdot 50 = 2500\\text{ m}^2 = 0{,}25\\text{ ha}$.

**3. A tó területe:** $24 \\cdot 2500 = 60\\,000\\text{ m}^2 = \\mathbf{6\\text{ ha}}$.

*A 4,25 ha a peremnégyzetek nélkül, a 7,75 ha a peremnégyzeteket egésznek számolva, a 60 ha pedig $1000$-es váltószámmal adódna.*`
},
{
  id: 'G8-A-K-28',
  slotId: 'A-K-28',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.1',
  title: 'Dobókocka hálójának kitöltése',
  difficulty: 6,
  scenario: 'Egy szabályos dobókocka kiterített hálóján a szemközti lapokon lévő számok összege mindig **7**. A rajzon látható kereszt alakú hálón három lap értékét már beírtuk (1, 5 és 3).',
  question: 'Melyik szám kerül az **$X$**, és melyik az **$Y$** jelű lapra?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2.5, 4.5],
          [3.5, 4.5],
          [3.5, 5.5],
          [2.5, 5.5]
        ],
        fill: '#fef3c7',
        stroke: '#92400e',
        label: '1'
      },
      {
        kind: 'polygon',
        points: [
          [1.5, 3.5],
          [2.5, 3.5],
          [2.5, 4.5],
          [1.5, 4.5]
        ],
        fill: '#fef3c7',
        stroke: '#92400e',
        label: '5'
      },
      {
        kind: 'polygon',
        points: [
          [2.5, 3.5],
          [3.5, 3.5],
          [3.5, 4.5],
          [2.5, 4.5]
        ],
        fill: '#fde68a',
        stroke: '#92400e',
        label: '3'
      },
      {
        kind: 'polygon',
        points: [
          [3.5, 3.5],
          [4.5, 3.5],
          [4.5, 4.5],
          [3.5, 4.5]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [2.5, 2.5],
          [3.5, 2.5],
          [3.5, 3.5],
          [2.5, 3.5]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: 'X'
      },
      {
        kind: 'polygon',
        points: [
          [2.5, 1.5],
          [3.5, 1.5],
          [3.5, 2.5],
          [2.5, 2.5]
        ],
        fill: '#dcfce7',
        stroke: '#166534',
        label: 'Y'
      }
    ]
  },
  options: ['X = 6, Y = 4', 'X = 4, Y = 6', 'X = 2, Y = 4', 'X = 6, Y = 2'],
  answer: 'X = 6, Y = 4',
  keywords: ['kockaháló', 'térbeli tájékozódás', 'szemközti lapok'],
  solution: `Tegyük a **3**-as lapot a kocka aljára, és hajtsuk fel a szomszédos lapokat:

- A **3** feletti **1**-es lesz a hátsó oldallap, a tőle lefelé lévő **$X$** pedig az elülső oldallap. Ezek szemközt vannak: $X = 7 - 1 = \\mathbf{6}$.
- Az **$Y$** lap az $X$-hez csatlakozik, és felhajtva a kocka **tetejére** kerül, vagyis a **3**-as lappal szemben lesz: $Y = 7 - 3 = \\mathbf{4}$.

(Ellenőrzés: a 3-astól jobbra lévő üres lap az 5-össel szemközti, így ott a 2 áll.)

*A leggyakoribb hiba felcserélni, hogy az alappal (3) szemben a szomszédos $X$ vagy a tőle kettővel arrébb lévő $Y$ kerül.*`
},
{
  id: 'G8-A-K-29',
  slotId: 'A-K-29',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Fa képkeret lakkozása',
  difficulty: 6,
  scenario: 'Egy **50 cm × 40 cm** külső méretű fa képkeret minden oldalon egyenletesen **5 cm** széles (a közepe üres téglalap). A keret **elejét és hátulját** is **két rétegben** lakkozzák. **1 dl** lakk **0,25 m²** felületre elegendő.',
  question: 'Hány **deciliter** lakk fogy el pontosan?',
  visual: {
    type: 'figure',
    width: 10,
    height: 7.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [9, 1],
          [9, 6.6],
          [1, 6.6]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [1.8, 1.8],
          [8.2, 1.8],
          [8.2, 5.8],
          [1.8, 5.8]
        ],
        fill: '#ffffff',
        stroke: '#92400e'
      },
      {
        kind: 'dim',
        from: [1, 6.6],
        to: [9, 6.6],
        text: '50 cm',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 6.6],
        text: '40 cm',
        offset: 0.65
      },
      {
        kind: 'line',
        from: [8.2, 3.8],
        to: [9, 3.8],
        color: '#b91c1c',
        width: 2
      },
      {
        kind: 'text',
        at: [9.5, 3.8],
        text: '5 cm',
        size: 12,
        color: '#b91c1c'
      }
    ]
  },
  options: ['0,64 dl', '1,28 dl', '1,92 dl', '3,2 dl'],
  answer: '1,28 dl',
  keywords: ['téglalap', 'keretterület', 'mértékegység-átváltás'],
  solution: `**1. A belső nyílás méretei:** mindkét oldalból **kétszer** $5\\text{ cm}$-t kell levonni:
$(50 - 10) \\times (40 - 10) = 40\\text{ cm} \\times 30\\text{ cm}$.

**2. Egy oldal keretterülete:**
$T_1 = 50 \\cdot 40 - 40 \\cdot 30 = 2000 - 1200 = 800\\text{ cm}^2$.

**3. Eleje + hátulja, két rétegben:**
$T_{\\text{össz}} = 800 \\cdot 2 \\cdot 2 = 3200\\text{ cm}^2 = 0{,}32\\text{ m}^2$.

**4. Szükséges lakk:** $0{,}32 : 0{,}25 = \\mathbf{1{,}28\\text{ dl}}$.

*A 0,64 dl csak egy oldalra (vagy egy rétegre) elég, a 3,2 dl a teljes külső téglalapra számol, az 1,92 dl pedig a belső nyílás területével jön ki.*`
},
{
  id: 'G8-A-K-30',
  slotId: 'A-K-30',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.2',
  title: 'Mezőgazdasági drón hazatérése',
  difficulty: 6,
  scenario: 'Egy mezőgazdasági drón a $(0; 0)$ bázisról felszállva **600 m-t** repül keletre, majd **400 m-t** északra, ezután **300 m-t** keletre, végül **800 m-t** északra. A célponttól **egyenesen, légvonalban** tér vissza a bázisra. A drón sebessége **15 m/s**.',
  question: 'Mennyi idő alatt ér vissza a célponttól a bázisra?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 13,
    points: [
      {
        label: 'Bázis',
        x: 0,
        y: 0,
        color: '#0f172a'
      },
      {
        label: 'Cél',
        x: 9,
        y: 12,
        color: '#16a34a'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 0,
        x2: 6,
        y2: 0
      },
      {
        x1: 6,
        y1: 0,
        x2: 6,
        y2: 4
      },
      {
        x1: 6,
        y1: 4,
        x2: 9,
        y2: 4
      },
      {
        x1: 9,
        y1: 4,
        x2: 9,
        y2: 12
      },
      {
        x1: 9,
        y1: 12,
        x2: 0,
        y2: 0,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['1 perc 20 másodperc', '1 perc 40 másodperc', '2 perc 20 másodperc', '4 perc'],
  answer: '1 perc 40 másodperc',
  keywords: ['égtájak', 'Pitagorasz-tétel', 'sebesség és idő'],
  solution: `**1. Összes elmozdulás irányonként:**
- Keletre: $600 + 300 = 900\\text{ m}$.
- Északra: $400 + 800 = 1200\\text{ m}$.

**2. Visszaút légvonalban (Pitagorasz-tétel):**
$d = \\sqrt{900^2 + 1200^2} = \\sqrt{810\\,000 + 1\\,440\\,000} = \\sqrt{2\\,250\\,000} = 1500\\text{ m}$.

**3. A visszaút ideje:**
$t = 1500 : 15 = 100\\text{ s} = \\mathbf{1\\text{ perc } 40\\text{ másodperc}}$.

*A 2 perc 20 másodperc ($140\\text{ s}$) az odaút hosszával ($2100\\text{ m}$) számolt idő, a 4 perc pedig a teljes oda-vissza út ideje.*`
},
{
  id: 'G8-A-K-31',
  slotId: 'A-K-31',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Esővízgyűjtő tartályok összehasonlítása',
  difficulty: 6,
  scenario: 'Kétféle esővízgyűjtő tartály közül választanak. Az **A tartály** henger alakú, belső átmérője **80 cm**, magassága **120 cm**. A **B tartály** négyzet alapú hasáb, belső alapéle **70 cm**, magassága **120 cm**. ($\\pi \\approx 3{,}14$)',
  question: 'Melyik tartályba fér több víz, és **körülbelül hány literrel** több?',
  visual: {
    type: 'cylinder',
    dLabel: 'd = 80 cm',
    hLabel: 'm = 120 cm',
    label: 'A tartály (henger) — B tartály: 70 × 70 × 120 cm'
  },
  options: [
    'Az A tartályba, kb. 15 literrel több',
    'A B tartályba, kb. 15 literrel több',
    'Az A tartályba, kb. 1824 literrel több',
    'A B tartályba, kb. 287 literrel több'
  ],
  answer: 'Az A tartályba, kb. 15 literrel több',
  keywords: ['henger', 'hasáb', 'térfogat', 'liter'],
  solution: `Váltsuk a méreteket deciméterre ($1\\text{ dm}^3 = 1\\text{ liter}$):

- **A tartály (henger):** $r = 40\\text{ cm} = 4\\text{ dm}$, $m = 12\\text{ dm}$.
  $V_A = r^2 \\pi m \\approx 4^2 \\cdot 3{,}14 \\cdot 12 = 192 \\cdot 3{,}14 = 602{,}88\\text{ liter}$.
- **B tartály (hasáb):** $a = 7\\text{ dm}$, $m = 12\\text{ dm}$.
  $V_B = 7^2 \\cdot 12 = 49 \\cdot 12 = 588\\text{ liter}$.

**Különbség:** $602{,}88 - 588 = 14{,}88 \\approx \\mathbf{15\\text{ literrel}}$ több fér az **A tartályba**.

*Az 1824 literes hiba akkor adódik, ha a henger térfogatánál sugár helyett az $8\\text{ dm}$-es átmérővel számolunk.*`
},
{
  id: 'G8-A-K-32',
  slotId: 'A-K-32',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.2',
  title: 'Rombusz a koordináta-rendszerben',
  difficulty: 6,
  scenario: 'A koordináta-rendszerben az $A(-4; 1)$, $B(0; 4)$, $C(4; 1)$ és $D(0; -2)$ pontokat összekötjük ebben a sorrendben. A tengelyeken 1 egység **1 cm**.',
  question: 'Mekkora az $ABCD$ négyszög **kerülete** és **területe**?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 5,
    yMin: -3,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: -4,
        y: 1
      },
      {
        label: 'B',
        x: 0,
        y: 4
      },
      {
        label: 'C',
        x: 4,
        y: 1
      },
      {
        label: 'D',
        x: 0,
        y: -2
      }
    ],
    lines: [
      {
        x1: -4,
        y1: 1,
        x2: 0,
        y2: 4
      },
      {
        x1: 0,
        y1: 4,
        x2: 4,
        y2: 1
      },
      {
        x1: 4,
        y1: 1,
        x2: 0,
        y2: -2
      },
      {
        x1: 0,
        y1: -2,
        x2: -4,
        y2: 1
      }
    ]
  },
  options: [
    'K = 20 cm, T = 24 cm²',
    'K = 20 cm, T = 48 cm²',
    'K = 28 cm, T = 24 cm²',
    'K = 20 cm, T = 25 cm²'
  ],
  answer: 'K = 20 cm, T = 24 cm²',
  keywords: ['koordináta-rendszer', 'rombusz', 'Pitagorasz-tétel'],
  solution: `**1. Az átlók hossza:**
- $AC$ vízszintes ($y = 1$): $e = 4 - (-4) = 8\\text{ cm}$.
- $BD$ függőleges ($x = 0$): $f = 4 - (-2) = 6\\text{ cm}$.
A két átló merőlegesen felezi egymást a $(0; 1)$ pontban, tehát az alakzat **rombusz**.

**2. Oldalhossz és kerület (Pitagorasz-tétel a félátlókkal):**
$a = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5\\text{ cm} \\implies K = 4 \\cdot 5 = \\mathbf{20\\text{ cm}}$.

**3. Terület:**
$T = \\frac{e \\cdot f}{2} = \\frac{8 \\cdot 6}{2} = \\mathbf{24\\text{ cm}^2}$.

*A 48 cm² a 2-vel való osztás elhagyása, a 25 cm² pedig akkor jön ki, ha négyzetnek ($5^2$) gondoljuk a rombuszt.*`
},
{
  id: 'G8-A-K-33',
  slotId: 'A-K-33',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.5',
  title: 'Háromszög alapú díszdoboz hálója',
  difficulty: 5,
  scenario: 'Egy egyenlő szárú háromszög alapú egyenes hasáb (sátor alakú díszdoboz) alapéle **12 cm**, a háromszög szárai **10 cm**-esek, a hasáb hossza **20 cm**. Négy tanuló tett egy-egy állítást a doboz kiterített hálójáról.',
  question: 'Melyik állítás **hamis**?',
  visual: {
    type: 'triPrism',
    baseLabel: '12 cm',
    sideLabel: '10 cm',
    lengthLabel: '20 cm',
    label: 'Egyenlő szárú háromszög alapú hasáb'
  },
  options: [
    'A háló összesen 5 sokszögből áll: két háromszögből és három téglalapból.',
    'A három téglalap közül kettő egybevágó, a harmadik szélesebb náluk.',
    'A háló teljes területe 736 cm².',
    'A hálóban lévő két háromszög összterülete 120 cm².'
  ],
  answer: 'A hálóban lévő két háromszög összterülete 120 cm².',
  keywords: ['háromszög-hasáb', 'felszín', 'Pitagorasz-tétel', 'állítások értékelése'],
  solution: `Számoljuk ki a háromszög alaplap magasságát Pitagorasz-tétellel (a fél alap $12 : 2 = 6\\text{ cm}$):

$m = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}$.

- Egy háromszög területe: $T_\\triangle = \\frac{12 \\cdot 8}{2} = 48\\text{ cm}^2$, így a **két háromszög összterülete** $2 \\cdot 48 = 96\\text{ cm}^2$ (nem $120\\text{ cm}^2$ — ezért ez az állítás **hamis**).
- A palást három téglalapja: két $10 \\times 20 = 200\\text{ cm}^2$-es és egy $12 \\times 20 = 240\\text{ cm}^2$-es lap, összesen $640\\text{ cm}^2$.
- Teljes felszín: $96 + 640 = 736\\text{ cm}^2$ (igaz).

*A 120 cm² tipikus csapda: akkor jön ki, ha a 10 cm-es szárat használjuk magasságként.*`
},
{
  id: 'G8-A-K-34',
  slotId: 'A-K-34',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.5',
  title: 'Négyszögek szimmetriái',
  difficulty: 5,
  scenario: 'Öt különböző négyszöget vizsgálunk: **négyzet**, **nem négyzet téglalap**, **nem négyzet rombusz**, **általános paralelogramma**, valamint **nem téglalap húrtrapéz**.',
  question: 'Az öt alakzat közül hánynak van **pontosan 2** szimmetriatengelye, és hány **középpontosan szimmetrikus**?',
  visual: {
    type: 'table',
    caption: 'A vizsgált öt négyszög',
    headers: ['Alakzat', 'Oldalak / szögek jellemzője'],
    rows: [
      ['Négyzet', '4 egyenlő oldal, 4 derékszög'],
      ['Téglalap (nem négyzet)', 'szemközti oldalak egyenlők, 4 derékszög'],
      ['Rombusz (nem négyzet)', '4 egyenlő oldal, szögei nem 90°-osak'],
      ['Általános paralelogramma', 'szemközti oldalak párhuzamosak'],
      ['Húrtrapéz (nem téglalap)', 'egy pár párhuzamos oldal, egyenlő szárak']
    ]
  },
  options: [
    '2 alakzatnak van pontosan 2 tengelye, és 4 középpontosan szimmetrikus.',
    '3 alakzatnak van pontosan 2 tengelye, és 4 középpontosan szimmetrikus.',
    '2 alakzatnak van pontosan 2 tengelye, és 3 középpontosan szimmetrikus.',
    '3 alakzatnak van pontosan 2 tengelye, és 3 középpontosan szimmetrikus.'
  ],
  answer: '2 alakzatnak van pontosan 2 tengelye, és 4 középpontosan szimmetrikus.',
  keywords: ['tengelyes szimmetria', 'középpontos szimmetria', 'négyszögek'],
  solution: `Vizsgáljuk meg egyesével mind az öt négyszöget:

- **Négyzet:** 4 szimmetriatengely, középpontosan szimmetrikus ✓
- **Téglalap (nem négyzet):** **2** szimmetriatengely ✓, középpontosan szimmetrikus ✓
- **Rombusz (nem négyzet):** **2** szimmetriatengely ✓, középpontosan szimmetrikus ✓
- **Általános paralelogramma:** 0 szimmetriatengely, középpontosan szimmetrikus ✓
- **Húrtrapéz (nem téglalap):** 1 szimmetriatengely, nem középpontosan szimmetrikus.

Tehát **2** alakzatnak van pontosan 2 szimmetriatengelye, és **4** alakzat középpontosan szimmetrikus.

*Gyakori hiba azt hinni, hogy az általános paralelogramma (mivel nincs szimmetriatengelye) középpontosan sem szimmetrikus.*`
},
{
  id: 'G8-A-K-35',
  slotId: 'A-K-35',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.6',
  title: 'Kívül festett 5 × 5 × 5-ös kocka',
  difficulty: 7,
  scenario: 'Egy **5 × 5 × 5**-ös nagy fakockát kívülről minden oldalán pirosra festenek, majd szétvágják $1 \\times 1 \\times 1$-es kis kockákra.',
  question: 'Hány kis kockának lesz **pontosan 1** festett oldala, és hánynak marad **egyik oldala sem** festett?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 5,
      h: 5
    },
    cubeEdge: 1,
    unit: 'egység'
  },
  options: [
    '54 egyoldalas és 27 festetlen',
    '36 egyoldalas és 27 festetlen',
    '54 egyoldalas és 64 festetlen',
    '96 egyoldalas és 27 festetlen'
  ],
  answer: '54 egyoldalas és 27 festetlen',
  keywords: ['kocka', 'térbeli gondolkodás', 'összeszámlálás'],
  solution: `A nagy kocka külső rétegét levéve belül egy $(5 - 2) \\times (5 - 2) \\times (5 - 2) = 3 \\times 3 \\times 3$-as **festetlen mag** marad:
- **0 oldal festett:** $3^3 = \\mathbf{27}$ kis kocka.

A **pontosan 1 oldalán** festett kockák a 6 lap belsejében (a szélek nélkül) helyezkednek el; mindegyik lapon egy $3 \\times 3$-as négyzetben:
- **1 oldal festett:** $6 \\cdot 3^2 = 6 \\cdot 9 = \\mathbf{54}$ kis kocka.

*Ellenőrzés az összes $5^3 = 125$ kockára:* 8 sarok (3 oldal) + $12 \\cdot 3 = 36$ él (2 oldal) + 54 lapbelső (1 oldal) + 27 belső (0 oldal) $= 125$.`
},
{
  id: 'G8-A-K-36',
  slotId: 'A-K-36',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.6',
  title: 'Ferde háromszög területe koordinátákból',
  difficulty: 6,
  scenario: 'Egy koordináta-rendszerben az $A(1; 1)$, $B(7; 3)$ és $C(3; 7)$ csúcsú háromszöget ábrázoltuk. A tengelyeken 1 egység **1 cm**.',
  question: 'Mekkora az $ABC$ háromszög területe?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 8,
    points: [
      {
        label: 'A',
        x: 1,
        y: 1
      },
      {
        label: 'B',
        x: 7,
        y: 3
      },
      {
        label: 'C',
        x: 3,
        y: 7
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 1,
        x2: 7,
        y2: 3
      },
      {
        x1: 7,
        y1: 3,
        x2: 3,
        y2: 7
      },
      {
        x1: 3,
        y1: 7,
        x2: 1,
        y2: 1
      }
    ]
  },
  options: ['14 cm²', '16 cm²', '18 cm²', '20 cm²'],
  answer: '16 cm²',
  keywords: ['háromszög területe', 'befoglaló téglalap', 'koordináta-rendszer'],
  solution: `Mivel egyik oldal sem párhuzamos a tengelyekkel, rajzoljunk a háromszög köré egy **befoglaló négyzetet** $x \\in [1; 7]$, $y \\in [1; 7]$ határokkal:

- A befoglaló négyzet területe: $6 \\cdot 6 = 36\\text{ cm}^2$.
- A három felesleges sarok-derékszögű háromszög területe:
  - $AB$ alatt: $\\frac{6 \\cdot 2}{2} = 6\\text{ cm}^2$,
  - $BC$ felett jobbra: $\\frac{4 \\cdot 4}{2} = 8\\text{ cm}^2$,
  - $AC$ mellett balra: $\\frac{2 \\cdot 6}{2} = 6\\text{ cm}^2$.

**Az $ABC$ háromszög területe:** $36 - (6 + 8 + 6) = 36 - 20 = \\mathbf{16\\text{ cm}^2}$.

*A 20 cm² a három levágott háromszög összterülete, nem a bent maradó részé.*`
},
{
  id: 'G8-A-K-37',
  slotId: 'A-K-37',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.2',
  thinkingSub: '3.1',
  title: 'Biztonsági kamera holttere',
  difficulty: 5,
  scenario: 'Egy raktárudvar alaprajzán a $K(0; 0)$ sarokban egy biztonsági kamera működik. A kamera látóterét egy egyenes fal takarja ki, amely a $(2; 4)$ és $(6; 4)$ pontok között húzódik. Négy raklap helyét jelöltük be: $P(3; 7)$, $Q(5; 6)$, $R(8; 5)$ és $S(3; 3)$.',
  question: 'Melyik raklapot **nem látja** a kamera (melyik van a fal takarásában)?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 9,
    yMin: 0,
    yMax: 8,
    points: [
      {
        label: 'K',
        x: 0,
        y: 0,
        color: '#0f172a'
      },
      {
        label: 'P',
        x: 3,
        y: 7,
        color: '#2563eb'
      },
      {
        label: 'Q',
        x: 5,
        y: 6,
        color: '#2563eb'
      },
      {
        label: 'R',
        x: 8,
        y: 5,
        color: '#2563eb'
      },
      {
        label: 'S',
        x: 3,
        y: 3,
        color: '#2563eb'
      }
    ],
    lines: [
      {
        x1: 2,
        y1: 4,
        x2: 6,
        y2: 4,
        color: '#b91c1c'
      }
    ]
  },
  options: ['P(3; 7)', 'Q(5; 6)', 'R(8; 5)', 'S(3; 3)'],
  answer: 'Q(5; 6)',
  keywords: ['látószög', 'takarás', 'koordináta-rendszer'],
  solution: `Húzzunk két határsugarat a $K(0; 0)$ kamerából a fal két széléhez:

- **Bal határsugár** a $(2; 4)$ ponton át: meredeksége $4 : 2 = 2$, egyenlete $y = 2x$.
- **Jobb határsugár** a $(6; 4)$ ponton át: meredeksége $4 : 6 = \\frac{2}{3}$, egyenlete $y = \\frac{2}{3}x$.

Egy pont akkor van takarásban, ha a fal **mögött** van ($y > 4$), ÉS a két sugár közé esik ($\\frac{2}{3}x < y < 2x$):

- $S(3; 3)$: $y = 3 < 4$, tehát a fal **előtt** áll → látható.
- $P(3; 7)$: $7 > 2 \\cdot 3 = 6$ → a bal sugártól balra van → látható.
- $R(8; 5)$: $5 < \\frac{2}{3} \\cdot 8 \\approx 5{,}33$ → a jobb sugártól jobbra van → látható.
- **$Q(5; 6)$:** $y = 6 > 4$, és $\\frac{10}{3} \\approx 3{,}33 < 6 < 10$ → **takarásban van**!

*Az $S(3; 3)$ a legtipikusabb csapda: irányban a két sugár között van, de a fal előtt helyezkedik el.*`
},
{
  id: 'G8-A-K-38',
  slotId: 'A-K-38',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.4',
  title: 'Tájfutó visszatérése a rajthoz',
  difficulty: 5,
  scenario: 'Egy tájfutó a koordináta-rendszer $R(0; 0)$ rajtpontjából indulva három szakaszon az alábbi elmozdulás-vektorokkal halad (1 egység = **100 m**): 1. szakasz $(+5; +2)$, 2. szakasz $(-2; +6)$, 3. szakasz $(+1; -5)$. A 3. pontból egyenesen visszafut a rajtba.',
  question: 'Milyen elmozdulás-vektorral és milyen hosszú úton tér vissza a rajtba?',
  visual: {
    type: 'coordinateGrid',
    xMin: -1,
    xMax: 7,
    yMin: -1,
    yMax: 9,
    points: [
      {
        label: 'R',
        x: 0,
        y: 0,
        color: '#0f172a'
      },
      {
        label: '1',
        x: 5,
        y: 2
      },
      {
        label: '2',
        x: 3,
        y: 8
      },
      {
        label: '3',
        x: 4,
        y: 3,
        color: '#16a34a'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 0,
        x2: 5,
        y2: 2
      },
      {
        x1: 5,
        y1: 2,
        x2: 3,
        y2: 8
      },
      {
        x1: 3,
        y1: 8,
        x2: 4,
        y2: 3
      }
    ]
  },
  options: [
    'vektor: (−4; −3), távolság: 500 m',
    'vektor: (4; 3), távolság: 500 m',
    'vektor: (−4; −3), távolság: 700 m',
    'vektor: (−8; −3), távolság: 854 m'
  ],
  answer: 'vektor: (−4; −3), távolság: 500 m',
  keywords: ['vektorösszeg', 'Pitagorasz-tétel', 'koordináta-rendszer'],
  solution: `**1. A 3. pont koordinátái:**
$x = 5 - 2 + 1 = 4$, $y = 2 + 6 - 5 = 3 \\implies (4; 3)$.

**2. A visszatérés vektora** a $(4; 3)$ pontból a $(0; 0)$-ba:
$(0 - 4;\\ 0 - 3) = \\mathbf{(-4; -3)}$.

**3. A visszaút hossza (Pitagorasz-tétel):**
$d = \\sqrt{(-4)^2 + (-3)^2} = \\sqrt{16 + 9} = 5$ egység $= \\mathbf{500\\text{ m}}$.

*A $(4; 3)$ az odaút eredője, nem a visszaúté; a 700 m pedig a rácsvonalak menti távolság ($4 + 3 = 7$ egység).*`
},
{
  id: 'G8-A-K-39',
  slotId: 'A-K-39',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Úszómedence csempézése',
  difficulty: 6,
  scenario: 'Egy **8 m × 5 m** alapterületű, **1,6 m** mély téglatest alakú medence alját és négy oldalfalát **20 cm × 20 cm**-es mozaiklapokkal burkolják. A lapokat **25 darabos** dobozokban árulják, és a kiszámolt dobozszámon felül **2 tartalék dobozt** is vesznek a vágások miatt.',
  question: 'Hány doboz mozaiklapot vásárolnak összesen?',
  visual: {
    type: 'box3d',
    box: {
      l: 8,
      w: 5,
      h: 1.6
    },
    cubeEdge: null,
    unit: 'm'
  },
  options: ['82 doboz', '83 doboz', '84 doboz', '124 doboz'],
  answer: '84 doboz',
  keywords: ['téglatest', 'felszín', 'lefedés', 'felfelé kerekítés'],
  solution: `**1. Burkolandó felület (alj + 4 oldalfal, tető nélkül):**
- Alj: $8 \\cdot 5 = 40\\text{ m}^2$.
- Négy oldalfal: $2 \\cdot (8 + 5) \\cdot 1{,}6 = 26 \\cdot 1{,}6 = 41{,}6\\text{ m}^2$.
- Összesen: $40 + 41{,}6 = 81{,}6\\text{ m}^2$.

**2. Egy doboz területe:**
Egy lap $0{,}2 \\cdot 0{,}2 = 0{,}04\\text{ m}^2$, így 1 doboz (25 lap) pontosan $25 \\cdot 0{,}04 = 1\\text{ m}^2$.

**3. Dobozok száma:**
$81{,}6\\text{ m}^2$-hez felfelé kerekítve **82 doboz** kell, plusz 2 tartalék doboz: $82 + 2 = \\mathbf{84\\text{ doboz}}$.

*A 83 doboz lefelé kerekítéssel, a 124 doboz a medence „tetejének” beleszámításával jön ki.*`
},
{
  id: 'G8-A-K-40',
  slotId: 'A-K-40',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.2',
  title: 'Hány oldalú a szabályos pavilon?',
  difficulty: 6,
  scenario: 'Egy kerti pavilon alaprajza szabályos sokszög. A kivitelező megmérte, hogy két szomszédos oldalfal egymással **150°**-os belső szöget zár be. A pavilon minden oldala **2,5 m** hosszú, és a tető alá körben LED-szalagot szerelnek.',
  question: 'Hány méter LED-szalag kell a pavilon teljes kerületére?',
  visual: {
    type: 'figure',
    width: 9,
    height: 5.5,
    shapes: [
      {
        kind: 'line',
        from: [1.5, 2],
        to: [4.5, 3.8],
        color: '#1e40af',
        width: 3
      },
      {
        kind: 'line',
        from: [4.5, 3.8],
        to: [7.5, 2],
        color: '#1e40af',
        width: 3
      },
      {
        kind: 'line',
        from: [1.5, 2],
        to: [0.8, 0.8],
        color: '#94a3b8',
        dashed: true,
        width: 2
      },
      {
        kind: 'line',
        from: [7.5, 2],
        to: [8.2, 0.8],
        color: '#94a3b8',
        dashed: true,
        width: 2
      },
      {
        kind: 'sector',
        c: [4.5, 3.8],
        r: 1.1,
        start: 211,
        end: 329,
        fill: '#fef08a',
        stroke: '#ca8a04'
      },
      {
        kind: 'text',
        at: [4.5, 2.3],
        text: '150°',
        size: 14,
        color: '#854d0e'
      },
      {
        kind: 'dim',
        from: [1.5, 2],
        to: [4.5, 3.8],
        text: '2,5 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [4.5, 3.8],
        to: [7.5, 2],
        text: '2,5 m',
        offset: 0.45
      }
    ]
  },
  options: ['25 m', '30 m', '35 m', '37,5 m'],
  answer: '30 m',
  keywords: ['szabályos sokszög', 'szögösszeg', 'külső szög'],
  solution: `**1. Az oldalszám meghatározása külső szöggel:**
Egy belső szög $150^\\circ$, ezért a mellette lévő **külső szög** $180^\\circ - 150^\\circ = 30^\\circ$.
Minden konvex sokszög külső szögeinek összege $360^\\circ$, így az oldalak száma:
$n = 360^\\circ : 30^\\circ = 12$ (szabályos 12-szög).

*(Ellenőrzés a belső szögösszeggel: $(12 - 2) \\cdot 180^\\circ : 12 = 1800^\\circ : 12 = 150^\\circ$.)*

**2. A pavilon kerülete:**
$K = 12 \\cdot 2{,}5 = \\mathbf{30\\text{ m}}$.

*A 37,5 m akkor adódna, ha 15 oldalúnak gondolnánk a 150°-os szögből.*`
},
{
  id: 'G8-A-K-41',
  slotId: 'A-K-41',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.2',
  title: 'Kéménytéglák raklapon',
  difficulty: 7,
  scenario: 'Egy kerti kemence kéményét **25 cm × 12 cm × 6,5 cm** méretű téglákból építik. Minden sorba pontosan **4 tégla** kerül (vízszintesen fektetve, így egy sor **6,5 cm** magas; a habarcs vastagságát elhanyagoljuk). A kéményt **3,9 m** magasra tervezik. A téglákat csak bontatlan, **90 darabos** raklapokon lehet megvenni.',
  question: 'Hány **raklap** téglát kell megvásárolni?',
  visual: {
    type: 'box3d',
    box: {
      l: 25,
      w: 12,
      h: 6.5
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['1 raklap', '2 raklap', '3 raklap', '4 raklap'],
  answer: '3 raklap',
  keywords: ['felfelé kerekítés', 'mértékegység-átváltás', 'valós helyzet'],
  solution: `**1. A kémény magassága cm-ben:** $3{,}9\\text{ m} = 390\\text{ cm}$.

**2. Hány sor tégla kell?**
$390 : 6{,}5 = 60$ sor.

**3. Összes szükséges tégla:**
$60 \\cdot 4 = 240$ tégla.

**4. Raklapok száma:**
$240 : 90 = 2{,}66\\dots$ — mivel a raklap nem bontható meg, 2 raklap ($180$ tégla) kevés lenne, ezért **3 raklapot** kell venni.

*Az 1 raklap a soronkénti 4 tégla elfelejtésével ($60 : 90$), a 2 raklap pedig lefelé kerekítéssel adódik.*`
},
{
  id: 'G8-A-K-42',
  slotId: 'A-K-42',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.2',
  title: 'Megcsúszó létra a fal mellett',
  difficulty: 6,
  scenario: 'Egy **5 m** hosszú létrát egy függőleges házfalnak támasztanak úgy, hogy a létra alja **1,4 m**-re van a faltól. Munka közben a létra teteje **0,8 m**-rel lejjebb csúszik a falon.',
  question: 'Hány méterrel csúszik **távolabb** a létra alja a faltól?',
  visual: {
    type: 'figure',
    width: 9,
    height: 6.5,
    shapes: [
      {
        kind: 'line',
        from: [1.5, 1],
        to: [1.5, 6],
        color: '#334155',
        width: 3
      },
      {
        kind: 'line',
        from: [1.5, 1],
        to: [8, 1],
        color: '#334155',
        width: 3
      },
      {
        kind: 'rightAngle',
        at: [1.5, 1],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'line',
        from: [1.5, 5.8],
        to: [2.9, 1],
        color: '#1e40af',
        width: 2.8
      },
      {
        kind: 'line',
        from: [1.5, 5],
        to: [4.5, 1],
        color: '#ef4444',
        dashed: true,
        width: 2.4
      },
      {
        kind: 'dim',
        from: [1.5, 1],
        to: [2.9, 1],
        text: '1,4 m',
        offset: -0.45
      },
      {
        kind: 'text',
        at: [2.7, 3.8],
        text: '5 m',
        size: 13,
        color: '#1e40af'
      },
      {
        kind: 'text',
        at: [0.85, 5.4],
        text: '0,8 m',
        size: 12,
        color: '#b91c1c'
      },
      {
        kind: 'dim',
        from: [2.9, 1],
        to: [4.5, 1],
        text: '? m',
        offset: -0.45
      }
    ]
  },
  options: ['0,8 m', '1,6 m', '2,2 m', '3,0 m'],
  answer: '1,6 m',
  keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'kétlépéses feladat'],
  solution: `**1. A létra tetejének eredeti magassága (Pitagorasz-tétel):**
$h_1 = \\sqrt{5^2 - 1{,}4^2} = \\sqrt{25 - 1{,}96} = \\sqrt{23{,}04} = 4{,}8\\text{ m}$.

**2. Az új magasság a megcsúszás után:**
$h_2 = 4{,}8 - 0{,}8 = 4{,}0\\text{ m}$.

**3. A létra aljának új távolsága a faltól:**
$d_2 = \\sqrt{5^2 - 4^2} = \\sqrt{25 - 16} = \\sqrt{9} = 3{,}0\\text{ m}$.

**4. A távolság növekedése:**
$3{,}0 - 1{,}4 = \\mathbf{1{,}6\\text{ m}}$.

*Sokan ösztönösen 0,8 m-t tippelnek (azt gondolva, hogy a két vég ugyanannyit mozdul), a 3,0 m pedig az új távolság, nem a változás.*`
},
{
  id: 'G8-A-K-43',
  slotId: 'A-K-43',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Kockahálóból térfogat',
  difficulty: 4,
  scenario: 'Egy kartonlapból kivágták egy zárt kocka teljes kiterített hálóját, amelynek területe **294 cm²**. A hálóból összehajtott, vízhatlan kockát színültig töltik vízzel.',
  question: 'Hány **milliliter** víz fér a kockába? ($1\\text{ cm}^3 = 1\\text{ ml}$)',
  visual: {
    type: 'figure',
    width: 7,
    height: 5.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2.5, 4],
          [3.5, 4],
          [3.5, 5],
          [2.5, 5]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [1.5, 3],
          [2.5, 3],
          [2.5, 4],
          [1.5, 4]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [2.5, 3],
          [3.5, 3],
          [3.5, 4],
          [2.5, 4]
        ],
        fill: '#bfdbfe',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [3.5, 3],
          [4.5, 3],
          [4.5, 4],
          [3.5, 4]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [2.5, 2],
          [3.5, 2],
          [3.5, 3],
          [2.5, 3]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [2.5, 1],
          [3.5, 1],
          [3.5, 2],
          [2.5, 2]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [3.5, 0.4],
        text: 'Teljes háló területe: A = 294 cm²',
        size: 12,
        color: '#334155'
      }
    ]
  },
  options: ['34,3 ml', '49 ml', '294 ml', '343 ml'],
  answer: '343 ml',
  keywords: ['kocka', 'felszín', 'térfogat', 'háló'],
  solution: `**1. Egy lap területe:** a kocka hálója 6 egybevágó négyzetből áll:
$a^2 = 294 : 6 = 49\\text{ cm}^2$.

**2. A kocka élhossza:**
$a = \\sqrt{49} = 7\\text{ cm}$.

**3. A kocka térfogata (űrtartalma):**
$V = a^3 = 7^3 = 343\\text{ cm}^3 = \\mathbf{343\\text{ ml}}$.

*A 49 ml csak egyetlen lap területe, a 34,3 ml pedig 10-es váltószám-tévesztésből származik.*`
},
{
  id: 'G8-A-K-44',
  slotId: 'A-K-44',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.2',
  title: 'Téglalap kétlépéses transzformációja',
  difficulty: 6,
  scenario: 'Az $ABCD$ téglalap csúcsai: $A(1; 2)$, $B(5; 2)$, $C(5; 4)$, $D(1; 4)$. A téglalapot először **tükrözzük az $y$ tengelyre**, majd a kapott képet **eltoljuk a $(+3; -5)$ vektorral**.',
  question: 'Mik lesznek a végső $C\'\'$ csúcs koordinátái, és melyik síknegyedbe esik?',
  visual: {
    type: 'coordinateGrid',
    xMin: -6,
    xMax: 6,
    yMin: -4,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: 1,
        y: 2
      },
      {
        label: 'B',
        x: 5,
        y: 2
      },
      {
        label: 'C',
        x: 5,
        y: 4,
        color: '#16a34a'
      },
      {
        label: 'D',
        x: 1,
        y: 4
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 2,
        x2: 5,
        y2: 2
      },
      {
        x1: 5,
        y1: 2,
        x2: 5,
        y2: 4
      },
      {
        x1: 5,
        y1: 4,
        x2: 1,
        y2: 4
      },
      {
        x1: 1,
        y1: 4,
        x2: 1,
        y2: 2
      }
    ]
  },
  options: [
    '(−2; −1), III. síknegyed',
    '(−8; −1), III. síknegyed',
    '(8; −9), IV. síknegyed',
    '(−2; 9), II. síknegyed'
  ],
  answer: '(−2; −1), III. síknegyed',
  keywords: ['tükrözés', 'eltolás', 'síknegyed', 'transzformációk sorrendje'],
  solution: `Végezzük el a két transzformációt a megadott **sorrendben** a $C(5; 4)$ ponton:

1. **Tükrözés az $y$ tengelyre** (az $x$ koordináta előjele vált):
   $C(5; 4) \\to C'(-5; 4)$.
2. **Eltolás a $(+3; -5)$ vektorral:**
   $C'' = (-5 + 3;\\ 4 - 5) = \\mathbf{(-2; -1)}$.

Mivel mindkét koordináta negatív ($x < 0$ és $y < 0$), a pont a **III. síknegyedbe** esik.

*A $(-8; -1)$ akkor jön ki, ha felcseréljük a két lépés sorrendjét; a $(8; -9)$ pedig $x$ tengelyre való tükrözés eredménye.*`
},
{
  id: 'G8-A-K-45',
  slotId: 'A-K-45',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Kavicsos sétaút a szökőkút körül',
  difficulty: 6,
  scenario: 'Egy kör alakú szökőkút sugara **3 m**. Körülötte egyenletesen **2 m** széles, körgyűrű alakú kavicsos sétaút fut körbe. **1 m²** sétaút kavicsfeltöltése **4500 Ft**-ba kerül. ($\\pi \\approx 3{,}14$)',
  question: 'Mennyibe kerül a sétaút kavicsfeltöltése?',
  visual: {
    type: 'figure',
    width: 8,
    height: 8,
    shapes: [
      {
        kind: 'circle',
        c: [4, 4],
        r: 3.2,
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'circle',
        c: [4, 4],
        r: 1.92,
        fill: '#bae6fd',
        stroke: '#0284c7'
      },
      {
        kind: 'line',
        from: [4, 4],
        to: [5.92, 4],
        color: '#0369a1',
        width: 2
      },
      {
        kind: 'text',
        at: [4.96, 4.35],
        text: '3 m',
        size: 12,
        color: '#0369a1'
      },
      {
        kind: 'line',
        from: [5.92, 4],
        to: [7.2, 4],
        color: '#b91c1c',
        width: 2.2
      },
      {
        kind: 'text',
        at: [6.56, 3.55],
        text: '2 m',
        size: 12,
        color: '#b91c1c'
      },
      {
        kind: 'point',
        at: [4, 4],
        color: '#0f172a'
      }
    ]
  },
  options: ['56 520 Ft', '113 040 Ft', '226 080 Ft', '353 250 Ft'],
  answer: '226 080 Ft',
  keywords: ['körgyűrű', 'kör területe', 'költségszámítás'],
  solution: `**1. Sugarai:** belső sugár $r = 3\\text{ m}$, külső sugár $R = 3 + 2 = 5\\text{ m}$.

**2. A körgyűrű területe:**
$T = R^2 \\pi - r^2 \\pi = (5^2 - 3^2) \\cdot 3{,}14 = (25 - 9) \\cdot 3{,}14 = 16 \\cdot 3{,}14 = 50{,}24\\text{ m}^2$.

**3. Költség:**
$50{,}24 \\cdot 4500 = \\mathbf{226\\,080\\text{ Ft}}$.

*Az 56 520 Ft nagyon gyakori hiba: $(R - r)^2 \\pi = 2^2 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$-rel számol; a 353 250 Ft a szökőkút területét sem vonja le.*`
},
{
  id: 'G8-A-K-46',
  slotId: 'A-K-46',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Hengeres medence feltöltése',
  difficulty: 7,
  scenario: 'Egy kerti, henger alakú medence belső átmérője **4 m**, magassága **1,2 m**. A medencét a pereme alatt **20 cm**-rel állítják le (tehát csak **1 m** magasan töltik fel). A kerti csap percenként **40 liter** vizet ad. ($\\pi \\approx 3{,}14$)',
  question: 'Körülbelül mennyi idő alatt telik meg a medence a kívánt szintig?',
  visual: {
    type: 'cylinder',
    dLabel: 'd = 4 m',
    hLabel: 'm = 1,2 m',
    label: 'Töltési magasság: 1,0 m (40 L/perc)'
  },
  options: ['3 óra 14 perc', '5 óra 14 perc', '6 óra 17 perc', '20 óra 56 perc'],
  answer: '5 óra 14 perc',
  keywords: ['henger', 'térfogat', 'időszámítás', 'átmérő'],
  solution: `**1. Méretek:** $r = 4 : 2 = 2\\text{ m}$, a víz magassága $m = 1{,}2 - 0{,}2 = 1{,}0\\text{ m}$.

**2. A víz térfogata:**
$V = r^2 \\pi m \\approx 2^2 \\cdot 3{,}14 \\cdot 1{,}0 = 12{,}56\\text{ m}^3 = 12\\,560\\text{ liter}$.

**3. Töltési idő:**
$t = 12\\,560 : 40 = 314\\text{ perc}$.
Órára váltva ($314 = 5 \\cdot 60 + 14$): **5 óra 14 perc**.

*A 3 óra 14 perc a 314 perc téves (100-as) átváltása; a 6 óra 17 perc színültig ($1{,}2\\text{ m}$) számol; a 20 óra 56 perc sugár helyett átmérővel számol.*`
},
{
  id: 'G8-A-K-47',
  slotId: 'A-K-47',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.6',
  title: 'Emelkedő vízszint az akváriumban',
  difficulty: 7,
  scenario: 'Egy **60 cm** hosszú, **40 cm** széles és **50 cm** magas téglatest alakú akváriumban **30 cm** magasan áll a víz. Beletesznek egy **20 cm** élű tömör díszkockát, amely teljesen elmerül a vízben.',
  question: 'Hány centiméter magasan fog állni a víz a kocka behelyezése után? (Egy tizedesjegyre kerekítve.)',
  visual: {
    type: 'box3d',
    box: {
      l: 60,
      w: 40,
      h: 50
    },
    cubeEdge: 20,
    unit: 'cm'
  },
  options: ['3,3 cm', '32,7 cm', '33,3 cm', '50,0 cm'],
  answer: '33,3 cm',
  keywords: ['térfogat', 'kiszorított víz', 'téglatest', 'kocka'],
  solution: `**1. Az akvárium alapterülete:**
$T = 60 \\cdot 40 = 2400\\text{ cm}^2$.

**2. A díszkocka térfogata (ennyi vizet szorít ki):**
$V_k = 20^3 = 8000\\text{ cm}^3$.

**3. A vízszint emelkedése:**
$\\Delta h = \\frac{V_k}{T} = \\frac{8000}{2400} = \\frac{10}{3} \\approx 3{,}33\\text{ cm}$.

**4. Az új vízszint:**
$30 + 3{,}33 \\approx \\mathbf{33{,}3\\text{ cm}}$ (mivel $33{,}3 > 20$ és $33{,}3 < 50$, a kocka valóban teljesen elmerül, és a víz nem folyik ki).

*A 3,3 cm csak az emelkedés; a 32,7 cm az oldallap ($60 \\cdot 50$) területével osztva jön ki; az 50,0 cm pedig egyszerűen hozzáadja a kocka élhosszát.*`
},
{
  id: 'G8-A-K-48',
  slotId: 'A-K-48',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Selyemszalag henger alakú dobozra',
  difficulty: 4,
  scenario: 'Egy henger alakú ajándékdoboz átmérője **30 cm**, magassága **20 cm**. Két, egymásra merőleges selyemszalaggal kötik át (mindkettő végigmegy a doboz tetején, alján és két szemközti oldalán), a tetején lévő masnihoz pedig még **45 cm** szalagot hagynak rá.',
  question: 'Összesen hány centiméter szalag szükséges a doboz átkötéséhez?',
  visual: {
    type: 'cylinder',
    dLabel: 'd = 30 cm',
    hLabel: 'm = 20 cm',
    label: 'Két merőleges szalag + 45 cm masni'
  },
  options: ['145 cm', '185 cm', '200 cm', '245 cm'],
  answer: '245 cm',
  keywords: ['henger', 'átmérő', 'kerületi gondolkodás'],
  solution: `**1. Egy szalag hossza (egy teljes kör a dobozon):**
A tetőn és az alján egy-egy átmérő ($2 \\cdot 30\\text{ cm}$), a két szemközti oldalon egy-egy magasság ($2 \\cdot 20\\text{ cm}$):
$2 \\cdot 30 + 2 \\cdot 20 = 60 + 40 = 100\\text{ cm}$.

**2. Két egymásra merőleges szalag + masni:**
$2 \\cdot 100 + 45 = \\mathbf{245\\text{ cm}}$.

*A 145 cm csak egyetlen szalaggal számol, a 200 cm kihagyja a masnit, a 185 cm pedig átmérő helyett sugárral ($15\\text{ cm}$) számol.*`
},
{
  id: 'G8-A-K-49',
  slotId: 'A-K-49',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Öntözőfej által locsolt gyep',
  difficulty: 6,
  scenario: 'Egy kerti automata öntözőfej a gyep sarkából **120°**-os szögben, legfeljebb **6 m** távolságra szórja a vizet (körcikk alakban). A locsolt rész teljes szegélyét (a két egyenes sugarat és a körívet is) műanyag gyepszegéllyel veszik körül. ($\\pi \\approx 3{,}14$)',
  question: 'Mekkora a locsolt **terület**, és milyen hosszú **gyepszegély** szükséges?',
  visual: {
    type: 'figure',
    width: 9,
    height: 6,
    shapes: [
      {
        kind: 'sector',
        c: [4.5, 1.2],
        r: 3.8,
        start: 30,
        end: 150,
        fill: '#bbf7d0',
        stroke: '#15803d'
      },
      {
        kind: 'point',
        at: [4.5, 1.2],
        color: '#0284c7'
      },
      {
        kind: 'text',
        at: [4.5, 2.3],
        text: '120°',
        size: 14,
        color: '#166534'
      },
      {
        kind: 'dim',
        from: [4.5, 1.2],
        to: [7.79, 3.1],
        text: 'r = 6 m',
        offset: -0.45
      }
    ]
  },
  options: [
    'T = 37,68 m², szegély = 24,56 m',
    'T = 37,68 m², szegély = 12,56 m',
    'T = 113,04 m², szegély = 37,68 m',
    'T = 18,84 m², szegély = 18,56 m'
  ],
  answer: 'T = 37,68 m², szegély = 24,56 m',
  keywords: ['körcikk', 'körív', 'terület', 'kerület'],
  solution: `A $120^\\circ$-os körcikk pontosan a teljes kör $\\frac{120^\\circ}{360^\\circ} = \\frac{1}{3}$ része.

**1. A locsolt terület:**
$T = \\frac{1}{3} \\cdot r^2 \\pi \\approx \\frac{1}{3} \\cdot 6^2 \\cdot 3{,}14 = 12 \\cdot 3{,}14 = \\mathbf{37{,}68\\text{ m}^2}$.

**2. A körív hossza:**
$i = \\frac{1}{3} \\cdot 2 r \\pi \\approx \\frac{1}{3} \\cdot 12 \\cdot 3{,}14 = 4 \\cdot 3{,}14 = 12{,}56\\text{ m}$.

**3. Teljes gyepszegély (körív + két sugár):**
$K = 12{,}56 + 6 + 6 = \\mathbf{24{,}56\\text{ m}}$.

*A leggyakoribb csapda a 12,56 m: az csak a körív hossza, a két 6 m-es egyenes oldal nélkül.*`
},
{
  id: 'G8-A-K-50',
  slotId: 'A-K-50',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.5',
  title: 'Kockaépítmény nézetei és felszíne',
  difficulty: 7,
  scenario: 'Az ábrán látható építményt **1 cm** élű egységkockákból ragasztották össze (a hátsó oszlopokban nincs rejtett üreg, minden kocka alá van támasztva).',
  question: 'Melyik állítás **hamis** az építményről?',
  visual: {
    type: 'cubeStack',
    heights: [
      [3, 2, 1],
      [2, 1, 0]
    ],
    front: true,
    label: '1 kis kocka éle: 1 cm'
  },
  options: [
    'Az építmény pontosan 9 egységkockából áll.',
    'A legkisebb befoglaló téglatest kitöltéséhez még 9 kockára van szükség.',
    'Az építmény teljes felszíne (az alját is beleértve) 32 cm².',
    'Az elölnézeti és a felülnézeti képe azonos területű.'
  ],
  answer: 'Az elölnézeti és a felülnézeti képe azonos területű.',
  keywords: ['kockaépítmény', 'nézetek', 'felszín', 'befoglaló test'],
  solution: `Olvassuk le az oszlopok magasságát (hátsó sor: 3, 2, 1; első sor: 2, 1, 0):

- **Kockák száma:** $3 + 2 + 1 + 2 + 1 + 0 = 9$ db (igaz).
- **Befoglaló téglatest:** $3 \\times 2 \\times 3 = 18$ kocka, így még $18 - 9 = 9$ kocka hiányzik (igaz).
- **Nézetek területe:**
  - Felülnézet: 5 négyzet ($5\\text{ cm}^2$).
  - Elölnézet: oszloponként a legmagasabbak: $3 + 2 + 1 = 6$ négyzet ($6\\text{ cm}^2$).
  - Oldalnézet: soronként a legmagasabbak: $3 + 2 = 5$ négyzet ($5\\text{ cm}^2$).
- **Teljes felszín:** mivel minden sorban és oszlopban lépcsőzetesen csökken a magasság (nincs belső völgy), a felszín a három nézet összegének kétszerese: $2 \\cdot (5 + 6 + 5) = 32\\text{ cm}^2$ (igaz).

Az elölnézet ($6\\text{ cm}^2$) és a felülnézet ($5\\text{ cm}^2$) tehát **nem** azonos területű — ez az állítás **hamis**.`
},
{
  id: 'G8-A-T-01',
  slotId: 'A-T-01',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Középpontos tükrözés az origóra',
  difficulty: 2,
  scenario: 'A koordináta-rendszerben felvettük a $P(3; -2)$ pontot. Ezt a pontot tükrözzük az **origóra** ($O(0; 0)$).',
  question: 'Mik a $P\'$ tükörkép koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    points: [
      {
        label: 'P',
        x: 3,
        y: -2
      },
      {
        label: 'O',
        x: 0,
        y: 0,
        color: '#0f172a'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 0,
        x2: 3,
        y2: -2,
        dashed: true
      }
    ]
  },
  options: ['(−3; 2)', '(−3; −2)', '(3; 2)', '(−2; 3)'],
  answer: '(−3; 2)',
  keywords: ['középpontos tükrözés', 'origó', 'koordináta-rendszer'],
  solution: `Az origóra való középpontos tükrözésnél **mindkét koordináta ellentettjére változik**:
$(x; y) \\to (-x; -y)$.

A $P(3; -2)$ pont képe:
$P' = (-3; -(-2)) = \\mathbf{(-3; 2)}$.

*A $(3; 2)$ az $x$ tengelyre, a $(-3; -2)$ pedig az $y$ tengelyre vonatkozó tükörkép.*`
},
{
  id: 'G8-A-T-02',
  slotId: 'A-T-02',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.3',
  title: 'Irányváltás tájfutáson',
  difficulty: 2,
  scenario: 'Egy tájfutó a kilátótól ($K$) **északkelet (ÉK)** felé indul el. Az első útelágazásnál **135°-kal jobbra** (az óramutató járásával megegyező irányba) fordul.',
  question: 'Melyik égtáj irányába halad tovább?',
  visual: {
    type: 'compass',
    center: 'K',
    points: [
      {
        direction: 'NE',
        label: '1'
      }
    ]
  },
  options: ['Kelet (K)', 'Délkelet (DK)', 'Dél (D)', 'Délnyugat (DNy)'],
  answer: 'Dél (D)',
  keywords: ['égtájak', 'iránytű', 'elforgatás'],
  solution: `Az égtájak egymástól **45°-onként** következnek az óramutató járása szerint:
É (0°) $\\to$ ÉK (45°) $\\to$ K (90°) $\\to$ DK (135°) $\\to$ D (180°).

Északkeletről **135°-kal jobbra** fordulva (3 darab 45°-os lépés):
$45^\\circ + 135^\\circ = 180^\\circ$, vagyis **Dél (D)** irányába halad tovább.`
},
{
  id: 'G8-A-T-03',
  slotId: 'A-T-03',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Létra a ház falánál',
  difficulty: 3,
  scenario: 'Egy **10 m** hosszú létrát egy függőleges falnak támasztanak a vízszintes talajon. A létra alja **6 m**-re van a faltól.',
  question: 'Milyen magasan éri el a létra teteje a falat?',
  visual: {
    type: 'figure',
    width: 9,
    height: 6.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.5, 0.8],
          [5.7, 0.8],
          [1.5, 5.8]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'rightAngle',
        at: [1.5, 0.8],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1.5, 0.8],
        to: [5.7, 0.8],
        text: '6 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [1.5, 5.8],
        to: [1.5, 0.8],
        text: '?',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [5.7, 0.8],
        to: [1.5, 5.8],
        text: '10 m',
        offset: -0.55
      }
    ]
  },
  options: ['4 m', '7 m', '8 m', '9 m'],
  answer: '8 m',
  keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'befogó'],
  solution: `A fal, a talaj és a létra derékszögű háromszöget alkot: az átfogó $10$ m, az egyik befogó $6$ m.

Pitagorasz-tétellel a másik befogó ($m$):
$m = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = \\mathbf{8}$ m.

*A 4 m a két hossz egyszerű különbsége ($10 - 6$), ami nem adja meg a derékszögű háromszög hiányzó oldalát.*`
},
{
  id: 'G8-A-T-04',
  slotId: 'A-T-04',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Szemközti lapok a kockahálón',
  difficulty: 3,
  scenario: 'Az ábrán egy számozott kocka kiterített hálója látható. A hálóból összehajtogatjuk a kockát.',
  question: 'Melyik szám kerül az **1-essel szemközti** lapra?',
  visual: {
    type: 'figure',
    width: 5,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 3.5],
          [3, 3.5],
          [3, 4.5],
          [2, 4.5]
        ],
        fill: '#fef3c7',
        stroke: '#854d0e',
        label: '1'
      },
      {
        kind: 'polygon',
        points: [
          [1, 2.5],
          [2, 2.5],
          [2, 3.5],
          [1, 3.5]
        ],
        fill: '#fef3c7',
        stroke: '#854d0e',
        label: '2'
      },
      {
        kind: 'polygon',
        points: [
          [2, 2.5],
          [3, 2.5],
          [3, 3.5],
          [2, 3.5]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: '3'
      },
      {
        kind: 'polygon',
        points: [
          [3, 2.5],
          [4, 2.5],
          [4, 3.5],
          [3, 3.5]
        ],
        fill: '#fef3c7',
        stroke: '#854d0e',
        label: '4'
      },
      {
        kind: 'polygon',
        points: [
          [2, 1.5],
          [3, 1.5],
          [3, 2.5],
          [2, 2.5]
        ],
        fill: '#fef3c7',
        stroke: '#854d0e',
        label: '5'
      },
      {
        kind: 'polygon',
        points: [
          [2, 0.5],
          [3, 0.5],
          [3, 1.5],
          [2, 1.5]
        ],
        fill: '#fef3c7',
        stroke: '#854d0e',
        label: '6'
      }
    ]
  },
  options: ['3', '4', '5', '6'],
  answer: '5',
  keywords: ['kocka hálója', 'szemközti lapok', 'térlátás'],
  solution: `Tegyük le a **3-as** lapot alulra! Ha felhajtjuk a szomszédos lapokat:
- az **1-es** lesz a hátsó oldallap,
- az **5-ös** lesz az elülső oldallap,
- a **2-es** a bal, a **4-es** a jobb oldallap,
- a **6-os** pedig felülre, a 3-assal szembe hajlik be.

Így az **1-essel szemben az 5-ös** lap áll.

*Egy egyenes sorban minden második lap kerül szembe egymással (1–5 és 3–6).*`
},
{
  id: 'G8-A-T-05',
  slotId: 'A-T-05',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kerékpárkerék kerülete',
  difficulty: 2,
  scenario: 'Egy kerékpár kerekének sugara **30 cm**. Számolj $\\pi \\approx 3{,}14$ közelítő értékkel!',
  question: 'Mekkora utat tesz meg a kerékpár egyetlen teljes kerékfordulat alatt?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5.4,
    shapes: [
      {
        kind: 'circle',
        c: [3, 2.7],
        r: 2.1,
        fill: '#f8fafc',
        stroke: '#1e40af'
      },
      {
        kind: 'point',
        at: [3, 2.7],
        color: '#0f172a'
      },
      {
        kind: 'line',
        from: [3, 2.7],
        to: [5.1, 2.7],
        color: '#ef4444',
        width: 2.2
      },
      {
        kind: 'dim',
        from: [3, 2.7],
        to: [5.1, 2.7],
        text: 'r = 30 cm',
        offset: 0.4
      }
    ]
  },
  options: ['94,2 cm', '188,4 cm', '376,8 cm', '2826 cm'],
  answer: '188,4 cm',
  keywords: ['kör kerülete', 'sugár', 'pi'],
  solution: `Egy teljes fordulat alatt megtett út a kör kerületével egyenlő:
$K = 2 \\cdot r \\cdot \\pi = 2 \\cdot 30 \\cdot 3{,}14 = 60 \\cdot 3{,}14 = \\mathbf{188{,}4}$ cm.

*A 94,2 cm a $r \\cdot \\pi$ (a 2-es szorzó kimaradt), a 2826 pedig a kör területe cm²-ben.*`
},
{
  id: 'G8-A-T-06',
  slotId: 'A-T-06',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kerek pizza területe',
  difficulty: 3,
  scenario: 'Egy kerek pizza **átmérője 20 cm**. Számolj $\\pi \\approx 3{,}14$ közelítő értékkel!',
  question: 'Mekkora a pizza területe?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5.4,
    shapes: [
      {
        kind: 'circle',
        c: [3, 2.7],
        r: 2.1,
        fill: '#fef3c7',
        stroke: '#b45309'
      },
      {
        kind: 'line',
        from: [0.9, 2.7],
        to: [5.1, 2.7],
        color: '#dc2626',
        width: 2.2
      },
      {
        kind: 'point',
        at: [3, 2.7],
        color: '#0f172a'
      },
      {
        kind: 'dim',
        from: [0.9, 2.7],
        to: [5.1, 2.7],
        text: 'd = 20 cm',
        offset: 0.45
      }
    ]
  },
  options: ['62,8 cm²', '314 cm²', '628 cm²', '1256 cm²'],
  answer: '314 cm²',
  keywords: ['kör területe', 'átmérő', 'sugár'],
  solution: `Először megkeressük a sugarat: $r = d : 2 = 20 : 2 = 10$ cm.

A kör területe:
$T = r^2 \\cdot \\pi = 10^2 \\cdot 3{,}14 = 100 \\cdot 3{,}14 = \\mathbf{314}$ cm².

*Az 1256 cm² akkor jön ki, ha a sugár helyett az átmérőt ($20^2$) helyettesítjük be; a 62,8 pedig a kerület cm-ben.*`
},
{
  id: 'G8-A-T-07',
  slotId: 'A-T-07',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.6',
  title: 'Menedékház — iránytű',
  difficulty: 1,
  scenario: 'A turistatérképen a menedékházból ($M$) négy nevezetesség irányát jelölték be az iránytűn.',
  question: 'Melyik égtáj felé kell elindulni a **B** jelű barlanghoz?',
  visual: {
    type: 'compass',
    center: 'M',
    points: [
      {
        direction: 'NW',
        label: 'A'
      },
      {
        direction: 'SW',
        label: 'B'
      },
      {
        direction: 'SE',
        label: 'C'
      },
      {
        direction: 'NE',
        label: 'D'
      }
    ]
  },
  options: ['Északnyugat (ÉNy)', 'Délnyugat (DNy)', 'Délkelet (DK)', 'Északkelet (ÉK)'],
  answer: 'Délnyugat (DNy)',
  keywords: ['égtájak', 'mellékégtáj', 'iránytű'],
  solution: 'A **B** pont Dél (D) és Nyugat (Ny) között félúton található, vagyis **délnyugat (DNy)** irányban van a menedékháztól.'
},
{
  id: 'G8-A-T-08',
  slotId: 'A-T-08',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Egyenlő szárú háromszög szögei',
  difficulty: 2,
  scenario: 'Egy egyenlő szárú háromszög szárszöge (a két egyenlő szár közötti szög) **40°**.',
  question: 'Mekkora a háromszög egyik alapon fekvő szöge?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.5, 0.8],
          [5.5, 0.8],
          [3.5, 5.2]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [3.5, 4.3],
        text: '40°',
        color: '#b91c1c'
      },
      {
        kind: 'text',
        at: [2.25, 1.25],
        text: '?',
        color: '#1e40af'
      },
      {
        kind: 'text',
        at: [4.75, 1.25],
        text: '?',
        color: '#1e40af'
      }
    ]
  },
  options: ['40°', '70°', '100°', '140°'],
  answer: '70°',
  keywords: ['egyenlő szárú háromszög', 'belső szögek összege'],
  solution: `A háromszög belső szögeinek összege $180^\\circ$, az egyenlő szárú háromszög két alapon fekvő szöge pedig egyenlő.

A két alapon fekvő szög összege: $180^\\circ - 40^\\circ = 140^\\circ$.

Egy alapon fekvő szög: $140^\\circ : 2 = \\mathbf{70^\\circ}$.`
},
{
  id: 'G8-A-T-09',
  slotId: 'A-T-09',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Drónok a koordináta-rendszerben',
  difficulty: 2,
  scenario: 'Négy drón ($A, B, C, D$) pillanatnyi helyzetét mutatja a koordináta-rendszer.',
  question: 'Melyik drón található a **(−3; −2)** pontban?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    points: [
      {
        label: 'A',
        x: -2,
        y: -3
      },
      {
        label: 'B',
        x: -3,
        y: -2
      },
      {
        label: 'C',
        x: 3,
        y: -2
      },
      {
        label: 'D',
        x: -3,
        y: 2
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['koordináta-rendszer', 'síknegyed', 'leolvasás'],
  solution: `Az első szám az **$x$-koordináta** (vízszintes): $-3$ jelentése 3 egység balra az origótól.
A második szám az **$y$-koordináta** (függőleges): $-2$ jelentése 2 egység lefelé.

A $(-3; -2)$ pontban a **B** drón található.

*Az A pont koordinátái $(-2; -3)$ — itt felcserélődött a két koordináta.*`
},
{
  id: 'G8-A-T-10',
  slotId: 'A-T-10',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Tükrözés az y tengelyre',
  difficulty: 2,
  scenario: 'A koordináta-rendszerben adott az $A(-4; 3)$ pont. Ezt a pontot tükrözzük az **$y$ tengelyre**.',
  question: 'Mik az $A\'$ tükörkép koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 5,
    yMin: -4,
    yMax: 4,
    points: [
      {
        label: 'A',
        x: -4,
        y: 3
      }
    ],
    lines: [
      {
        x1: 0,
        y1: -4,
        x2: 0,
        y2: 4,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['(4; 3)', '(−4; −3)', '(4; −3)', '(3; −4)'],
  answer: '(4; 3)',
  keywords: ['tengelyes tükrözés', 'y tengely', 'koordináta-rendszer'],
  solution: `Az $y$ tengelyre való tükrözéskor a pont a tengely túloldalára, ugyanolyan magasságba kerül: az **$x$-koordináta előjelet vált**, az **$y$-koordináta változatlan**.

$A(-4; 3) \\to A' = \\mathbf{(4; 3)}$.

*A $(-4; -3)$ az $x$ tengelyre, a $(4; -3)$ pedig az origóra vonatkozó tükörkép.*`
},
{
  id: 'G8-A-T-11',
  slotId: 'A-T-11',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Egységkockákból épített test',
  difficulty: 3,
  scenario: 'Az ábrán látható testet azonos méretű egységkockákból ragasztották össze. Minden feljebb lévő kocka alatt van kocka (nincs rejtett üreg).',
  question: 'Összesen hány egységkockából áll az építmény?',
  visual: {
    type: 'cubeStack',
    heights: [
      [3, 2, 1],
      [1, 2, 0]
    ],
    front: true
  },
  options: ['7', '8', '9', '10'],
  answer: '9',
  keywords: ['kockaépítmény', 'térlátás', 'összeszámlálás'],
  solution: `Számoljuk össze a kockákat oszloponként (hátulról előre):
- **hátsó sor:** $3 + 2 + 1 = 6$ kocka,
- **első sor:** $1 + 2 + 0 = 3$ kocka.

Összesen: $6 + 3 = \\mathbf{9}$ egységkocka.`
},
{
  id: 'G8-A-T-12',
  slotId: 'A-T-12',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Konzervdoboz térfogata',
  difficulty: 3,
  scenario: 'Egy egyenes körhenger alakú konzervdoboz alapkörének sugara **5 cm**, magassága **10 cm**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
  question: 'Mekkora a konzervdoboz térfogata?',
  visual: {
    type: 'cylinder',
    rLabel: 'r = 5 cm',
    hLabel: 'm = 10 cm'
  },
  options: ['314 cm³', '785 cm³', '1570 cm³', '3140 cm³'],
  answer: '785 cm³',
  keywords: ['henger térfogata', 'alapkör', 'pi'],
  solution: `A henger térfogata az alapkör területének és a magasságnak a szorzata:
$V = r^2 \\cdot \\pi \\cdot m = 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785}$ cm³.

*A 314 cm³ a $2 \\cdot r \\cdot \\pi \\cdot m$ (palást felszíne cm²-ben), a 3140 cm³ pedig az átmérővel számolt téves eredmény.*`
},
{
  id: 'G8-A-T-13',
  slotId: 'A-T-13',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.5',
  title: 'Konyhapult területe dm²-ben',
  difficulty: 2,
  scenario: 'Egy téglalap alakú konyhapult felülete **2,4 m²**.',
  question: 'Hány **dm²** a konyhapult területe?',
  visual: {
    type: 'rectangle',
    widthM: 3,
    heightM: 0.8,
    unit: 'm',
    label: 'Konyhapult (2,4 m²)'
  },
  options: ['24 dm²', '240 dm²', '2400 dm²', '24 000 dm²'],
  answer: '240 dm²',
  keywords: ['mértékegység-átváltás', 'terület', 'négyzetdeciméter'],
  solution: `A hosszúság váltószáma $1\\text{ m} = 10\\text{ dm}$, ezért a terület váltószáma ennek a négyzete:
$1\\text{ m}^2 = 10^2\\text{ dm}^2 = 100\\text{ dm}^2$.

Így: $2{,}4\\text{ m}^2 = 2{,}4 \\cdot 100 = \\mathbf{240}$ dm².

*A 24 dm²-nél csak 10-zel szoroztunk (hosszúság-váltószám), a 2400-nál pedig 1000-rel (térfogat-váltószám).*`
},
{
  id: 'G8-A-T-14',
  slotId: 'A-T-14',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Konvex ötszög szögeinek összege',
  difficulty: 3,
  scenario: 'Az ábrán egy konvex ötszög látható. Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180^\\circ$.',
  question: 'Mennyi egy konvex ötszög belső szögeinek összege?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [3, 4.9],
          [5.1, 3.3],
          [4.3, 0.8],
          [1.7, 0.8],
          [0.9, 3.3]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      }
    ]
  },
  options: ['360°', '450°', '540°', '720°'],
  answer: '540°',
  keywords: ['sokszög', 'ötszög', 'belső szögek összege'],
  solution: `Az ötszög egyik csúcsából 2 átló húzható, ezek **3 háromszögre** bontják a sokszöget.

A belső szögek összege:
$(5 - 2) \\cdot 180^\\circ = 3 \\cdot 180^\\circ = \\mathbf{540^\\circ}$.

*A 360° a négyszög, a 720° pedig a hatszög belső szögeinek összege.*`
},
{
  id: 'G8-A-T-15',
  slotId: 'A-T-15',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.2',
  title: 'Középpontosan szimmetrikus betű',
  difficulty: 2,
  scenario: 'Az ábrán négy nagy nyomtatott betű látható: **A, H, Z, M**.',
  question: 'Melyik betű **középpontosan szimmetrikus**, de **nincs** szimmetriatengelye?',
  visual: {
    type: 'figure',
    width: 10,
    height: 3,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.5],
          [2.3, 0.5],
          [2.3, 2.5],
          [0.5, 2.5]
        ],
        fill: '#ffffff',
        stroke: '#cbd5e1'
      },
      {
        kind: 'text',
        at: [1.4, 1.5],
        text: 'A',
        size: 28,
        color: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [2.9, 0.5],
          [4.7, 0.5],
          [4.7, 2.5],
          [2.9, 2.5]
        ],
        fill: '#ffffff',
        stroke: '#cbd5e1'
      },
      {
        kind: 'text',
        at: [3.8, 1.5],
        text: 'H',
        size: 28,
        color: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [5.3, 0.5],
          [7.1, 0.5],
          [7.1, 2.5],
          [5.3, 2.5]
        ],
        fill: '#ffffff',
        stroke: '#cbd5e1'
      },
      {
        kind: 'text',
        at: [6.2, 1.5],
        text: 'Z',
        size: 28,
        color: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [7.7, 0.5],
          [9.5, 0.5],
          [9.5, 2.5],
          [7.7, 2.5]
        ],
        fill: '#ffffff',
        stroke: '#cbd5e1'
      },
      {
        kind: 'text',
        at: [8.6, 1.5],
        text: 'M',
        size: 28,
        color: '#1e40af'
      }
    ]
  },
  options: ['A', 'H', 'Z', 'M'],
  answer: 'Z',
  keywords: ['középpontos szimmetria', 'tengelyes szimmetria'],
  solution: `Vizsgáljuk meg mind a négy betűt:
- **A** és **M**: van függőleges szimmetriatengelyük, de 180°-kal elforgatva megváltoznak (nem középpontosan szimmetrikusak).
- **H**: középpontosan is szimmetrikus, **és** két szimmetriatengelye is van.
- **Z**: 180°-kal elforgatva önmagát adja (középpontosan szimmetrikus), de **nincs** szimmetriatengelye.

A helyes válasz: **Z**.`
},
{
  id: 'G8-A-T-16',
  slotId: 'A-T-16',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Mérőpontok koordinátái',
  difficulty: 2,
  scenario: 'Egy meteorológiai térképen négy mérőpontot ($P, Q, R, S$) jelöltek meg a koordináta-rendszerben.',
  question: 'Melyik mérőpontnak a **legkisebb** az $x$-koordinátája?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 4,
    yMin: -5,
    yMax: 3,
    points: [
      {
        label: 'P',
        x: -4,
        y: 1
      },
      {
        label: 'Q',
        x: -2,
        y: -4
      },
      {
        label: 'R',
        x: 1,
        y: -3
      },
      {
        label: 'S',
        x: 3,
        y: 2
      }
    ]
  },
  options: ['P', 'Q', 'R', 'S'],
  answer: 'P',
  keywords: ['koordináta-rendszer', 'negatív számok', 'x-koordináta'],
  solution: `Olvassuk le a pontok $x$-koordinátáit (az első számot):
- $P(-4; 1) \\Rightarrow x = -4$,
- $Q(-2; -4) \\Rightarrow x = -2$,
- $R(1; -3) \\Rightarrow x = 1$,
- $S(3; 2) \\Rightarrow x = 3$.

A legkisebb $x$-koordináta a $-4$ (a legbalrább lévő pont), tehát a **P** mérőpont.

*A Q pontnak az $y$-koordinátája a legkisebb ($-4$), de a kérdés az $x$-koordinátára vonatkozott.*`
},
{
  id: 'G8-A-T-17',
  slotId: 'A-T-17',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Koordináta leolvasása a IV. síknegyedben',
  difficulty: 1,
  scenario: 'A koordináta-rendszerben megjelöltük a $K$ pontot.',
  question: 'Mik a **$K$ pont** koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 5,
    yMin: -5,
    yMax: 5,
    points: [
      {
        label: 'K',
        x: 3,
        y: -4
      }
    ]
  },
  options: ['(3; −4)', '(−4; 3)', '(−3; 4)', '(3; 4)'],
  answer: '(3; −4)',
  keywords: ['koordináta-rendszer', 'leolvasás', 'negyedik síknegyed'],
  solution: `Az origóból **3 egységet jobbra** ($x = 3$) és **4 egységet lefelé** ($y = -4$) kell lépni a $K$ ponthoz.

A $K$ pont koordinátái: **$(3; -4)$**.

*A $(-4; 3)$ akkor jönne ki, ha felcserélnénk az $x$- és az $y$-koordinátát.*`
},
{
  id: 'G8-A-T-18',
  slotId: 'A-T-18',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.1',
  title: 'Rombusz szimmetriatengelyei',
  difficulty: 2,
  scenario: 'Az ábrán egy olyan **rombusz** látható, amely nem négyzet (szögei nem derékszögek).',
  question: 'Hány szimmetriatengelye van ennek a rombusznak?',
  visual: {
    type: 'figure',
    width: 9,
    height: 5.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [4.5, 0.5],
          [8, 2.75],
          [4.5, 5],
          [1, 2.75]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      }
    ]
  },
  options: ['0', '1', '2', '4'],
  answer: '2',
  keywords: ['rombusz', 'tengelyes szimmetria', 'átló'],
  solution: `A rombusz **két átlójának egyenese** egy-egy szimmetriatengely, mert az átlók merőlegesen felezik egymást és felezik a szögeket.

Oldalfelező merőlegesei csak a négyzetnek lennének szimmetriatengelyei, így a nem négyzet rombusznak pontosan **2** szimmetriatengelye van.`
},
{
  id: 'G8-A-T-19',
  slotId: 'A-T-19',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.5',
  title: 'Akvárium űrtartalma literben',
  difficulty: 3,
  scenario: 'Egy téglatest alakú akvárium belső méretei **50 cm × 30 cm × 40 cm**. Tudjuk, hogy $1\\text{ liter} = 1\\text{ dm}^3$.',
  question: 'Hány **liter** víz fér az akváriumba színültig töltve?',
  visual: {
    type: 'box3d',
    box: {
      l: 50,
      w: 30,
      h: 40
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['6 liter', '60 liter', '600 liter', '6000 liter'],
  answer: '60 liter',
  keywords: ['téglatest térfogata', 'űrtartalom', 'liter'],
  solution: `Váltsuk át a méreteket deciméterbe ($10\\text{ cm} = 1\\text{ dm}$):
$50\\text{ cm} = 5\\text{ dm}$, $30\\text{ cm} = 3\\text{ dm}$, $40\\text{ cm} = 4\\text{ dm}$.

Az akvárium térfogata:
$V = 5 \\cdot 3 \\cdot 4 = 60\\text{ dm}^3 = \\mathbf{60}$ liter.

*(Ugyanez cm³-ből: $50 \\cdot 30 \\cdot 40 = 60\\,000\\text{ cm}^3$; mivel $1\\text{ dm}^3 = 1000\\text{ cm}^3$, osztunk 1000-rel.)*`
},
{
  id: 'G8-A-T-20',
  slotId: 'A-T-20',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Derékszögű vitorla átfogója',
  difficulty: 3,
  scenario: 'Egy vitorlás hajó derékszögű háromszög alakú vitorlájának két befogója **5 m** és **12 m**.',
  question: 'Milyen hosszú a vitorla leghosszabb éle (az átfogója)?',
  visual: {
    type: 'figure',
    width: 9,
    height: 6.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.5, 0.8],
          [7.5, 0.8],
          [1.5, 5.8]
        ],
        fill: '#e0f2fe',
        stroke: '#0369a1'
      },
      {
        kind: 'rightAngle',
        at: [1.5, 0.8],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1.5, 0.8],
        to: [7.5, 0.8],
        text: '12 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [1.5, 5.8],
        to: [1.5, 0.8],
        text: '5 m',
        offset: -0.5
      },
      {
        kind: 'dim',
        from: [7.5, 0.8],
        to: [1.5, 5.8],
        text: '?',
        offset: -0.5
      }
    ]
  },
  options: ['13 m', '15 m', '17 m', '30 m'],
  answer: '13 m',
  keywords: ['Pitagorasz-tétel', 'átfogó', 'derékszögű háromszög'],
  solution: `Pitagorasz-tétellel az átfogó ($c$):
$c = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = \\mathbf{13}$ m.

*A 17 m a két befogó összege ($5 + 12$), a 30 pedig a vitorla területe m²-ben.*`
},
{
  id: 'G8-A-T-21',
  slotId: 'A-T-21',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Paralelogramma alakú virágágyás',
  difficulty: 3,
  scenario: 'Egy paralelogramma alakú virágágyás egyik oldala **8 m**, a hozzá tartozó magasság **4,5 m**, a másik oldala **6 m**.',
  question: 'Mekkora a virágágyás területe?',
  visual: {
    type: 'figure',
    width: 10.5,
    height: 5.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.8],
          [7.5, 0.8],
          [9.3, 4.5],
          [2.8, 4.5]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'line',
        from: [2.8, 4.5],
        to: [2.8, 0.8],
        color: '#dc2626',
        dashed: true,
        width: 2
      },
      {
        kind: 'rightAngle',
        at: [2.8, 0.8],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [1, 0.8],
        to: [7.5, 0.8],
        text: '8 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [2.8, 0.8],
        to: [2.8, 4.5],
        text: '4,5 m',
        offset: -0.65
      },
      {
        kind: 'dim',
        from: [7.5, 0.8],
        to: [9.3, 4.5],
        text: '6 m',
        offset: -0.55
      }
    ]
  },
  options: ['27 m²', '28 m²', '36 m²', '48 m²'],
  answer: '36 m²',
  keywords: ['paralelogramma területe', 'magasság'],
  solution: `A paralelogramma területe az oldal és a **hozzá tartozó magasság** szorzata:
$T = a \\cdot m_a = 8 \\cdot 4{,}5 = \\mathbf{36}$ m².

*A 48 m² a két oldal szorzata ($8 \\cdot 6$), a 28 m pedig a kerülete — a 6 m-es oldalra a területhez nincs szükség.*`
},
{
  id: 'G8-A-T-22',
  slotId: 'A-T-22',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.2',
  thinkingSub: '1.1',
  title: 'Biztonsági kamera holttere',
  difficulty: 3,
  scenario: 'Egy udvar felülnézeti rajzán a $K$ pontban biztonsági kamera működik. Az udvar közepén egy magas, átlátszatlan téglafal (szürke téglalap) áll.',
  question: 'A négy jelölt pont közül melyik van a kamera **holtterében** (melyiket nem látja a kamera)?',
  visual: {
    type: 'figure',
    width: 10,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [4, 2],
          [6, 2],
          [6, 3.5],
          [4, 3.5]
        ],
        fill: '#94a3b8',
        stroke: '#334155',
        label: 'Fal'
      },
      {
        kind: 'point',
        at: [1, 1],
        label: 'K',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [2, 5],
        label: 'A',
        color: '#dc2626'
      },
      {
        kind: 'point',
        at: [8, 1],
        label: 'B',
        color: '#dc2626'
      },
      {
        kind: 'point',
        at: [8, 4],
        label: 'C',
        color: '#dc2626'
      },
      {
        kind: 'point',
        at: [5, 5],
        label: 'D',
        color: '#dc2626'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['látószög', 'holttér', 'egyenes látóvonal'],
  solution: `A kamera azt a pontot látja, amelyhez a $K$ pontból húzott egyenes látóvonal nem ütközik bele a falba.

Ha a $K$ pontot egyenes szakasszal összekötjük a pontokkal:
- az $A$, $B$ és $D$ pontokhoz vezető egyenes elkerüli a falat,
- a **$C$ ponthoz** vezető szakasz áthalad a szürke falon.

Tehát a **C** pont van a kamera holtterében.`
},
{
  id: 'G8-A-T-23',
  slotId: 'A-T-23',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Háromszög alapú sátor térfogata',
  difficulty: 4,
  scenario: 'Egy háromszög alapú hasáb alakú sátor elülső háromszögének alapja **4 m**, magassága **2,5 m**. A sátor hossza **3 m**.',
  question: 'Mekkora a sátor belső térfogata?',
  visual: {
    type: 'triPrism',
    baseLabel: '4 m',
    heightLabel: '2,5 m',
    lengthLabel: '3 m'
  },
  options: ['12 m³', '15 m³', '20 m³', '30 m³'],
  answer: '15 m³',
  keywords: ['háromszög alapú hasáb', 'térfogat'],
  solution: `Először kiszámítjuk a háromszög alaplap területét:
$T_{\\text{alap}} = \\dfrac{4 \\cdot 2{,}5}{2} = \\dfrac{10}{2} = 5$ m².

A hasáb térfogata:
$V = T_{\\text{alap}} \\cdot h = 5 \\cdot 3 = \\mathbf{15}$ m³.

*A 30 m³ akkor jön ki, ha a háromszög területénél elfelejtjük a 2-vel való osztást.*`
},
{
  id: 'G8-A-T-24',
  slotId: 'A-T-24',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Szimmetrikus trapéz szögei',
  difficulty: 2,
  scenario: 'Egy szimmetrikus (egyenlő szárú) trapéz egyik hegyesszöge **65°**.',
  question: 'Mekkora a szárán fekvő másik (tompa) szöge?',
  visual: {
    type: 'figure',
    width: 9,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.8],
          [8, 0.8],
          [6.4, 4.2],
          [2.6, 4.2]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [2.05, 1.3],
        text: '65°',
        color: '#b91c1c'
      },
      {
        kind: 'text',
        at: [3.15, 3.65],
        text: '?',
        color: '#1e40af'
      }
    ]
  },
  options: ['65°', '105°', '115°', '125°'],
  answer: '115°',
  keywords: ['trapéz', 'belső szögek', 'párhuzamos oldalak'],
  solution: `Minden trapézban az **egy szárán fekvő két szög összege $180^\\circ$** (mert a két alap párhuzamos).

Ezért a keresett tompaszög:
$180^\\circ - 65^\\circ = \\mathbf{115^\\circ}$.`
},
{
  id: 'G8-A-T-25',
  slotId: 'A-T-25',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Fakocka felszíne',
  difficulty: 4,
  scenario: 'Egy **5 cm** élű tömör fakocka minden lapját lefestik.',
  question: 'Mekkora felületet (felszínt) festenek be összesen?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 5,
      h: 5
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['25 cm²', '100 cm²', '125 cm²', '150 cm²'],
  answer: '150 cm²',
  keywords: ['kocka felszíne', 'négyzet területe'],
  solution: `A kockának **6 egybevágó négyzetlapja** van.

Egy lap területe: $5 \\cdot 5 = 25$ cm².

A teljes felszín:
$A = 6 \\cdot 25 = \\mathbf{150}$ cm².

*A 125 a kocka térfogata cm³-ben ($5^3$), a 100 cm² pedig csak 4 oldallap területe.*`
},
{
  id: 'G8-A-T-26',
  slotId: 'A-T-26',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'L alakú terasz kerülete',
  difficulty: 3,
  scenario: 'Egy kertes házhoz L alakú teraszt építenek, amelynek méreteit az ábra mutatja. A terasz teljes külső szélét szegélykővel akarják körberakni.',
  question: 'Hány méter szegélykőre van szükség a terasz körbekerítéséhez?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 14,
      h: 9
    },
    cut: {
      w: 6,
      h: 4
    },
    unit: 'm'
  },
  options: ['36 m', '42 m', '46 m', '56 m'],
  answer: '46 m',
  keywords: ['kerület', 'L alak', 'összetett síkidom'],
  solution: `A hiányzó sarok két befelé ugró oldala eltolható a külső téglalap oldalaira, ezért az L alak kerülete megegyezik a befoglaló téglalap kerületével:

$K = 2 \\cdot (14 + 9) = 2 \\cdot 23 = \\mathbf{46}$ m.

*Ellenőrzés oldalanként:* $14 + 9 + 8 + 4 + 6 + 5 = 46$ m.

*A 42 m akkor jönne ki, ha az egyik rövidebb oldalt (4 m) kifelejtenénk az összegből.*`
},
{
  id: 'G8-A-T-27',
  slotId: 'A-T-27',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Pont leolvasása a koordináta-rendszerből',
  difficulty: 1,
  scenario: 'A koordináta-rendszerben bejelöltük a $P$ pontot.',
  question: 'Mik a $P$ pont koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -5,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    points: [
      {
        label: 'P',
        x: -4,
        y: -2
      }
    ]
  },
  options: ['(−4; −2)', '(−2; −4)', '(4; −2)', '(−4; 2)'],
  answer: '(−4; −2)',
  keywords: ['koordináta-rendszer', 'leolvasás', 'negatív koordináta'],
  solution: `Először az $x$ tengelyről (vízszintesen) olvassuk le az első koordinátát: $x = -4$.

Utána az $y$ tengelyről (függőlegesen) a másodikat: $y = -2$.

Tehát $P\\mathbf{(-4;\\ -2)}$.

*A (−2; −4) a két koordináta felcseréléséből adódó tipikus hiba.*`
},
{
  id: 'G8-A-T-28',
  slotId: 'A-T-28',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kerek szökőkút kerülete',
  difficulty: 2,
  scenario: 'Egy park közepén lévő kör alakú szökőkút sugara **5 m**. A szökőkút peremét körben díszkővel szegélyezik.',
  question: 'Milyen hosszú a szökőkút kerülete? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    shapes: [
      {
        kind: 'circle',
        c: [4, 3],
        r: 2.3,
        fill: '#bae6fd',
        stroke: '#0284c7'
      },
      {
        kind: 'point',
        at: [4, 3],
        color: '#0f172a'
      },
      {
        kind: 'line',
        from: [4, 3],
        to: [6.3, 3],
        color: '#dc2626',
        width: 2.5
      },
      {
        kind: 'dim',
        from: [4, 3],
        to: [6.3, 3],
        text: 'r = 5 m',
        offset: 0.45
      }
    ]
  },
  options: ['15,7 m', '31,4 m', '62,8 m', '78,5 m'],
  answer: '31,4 m',
  keywords: ['kör', 'kerület', 'sugár'],
  solution: `A kör kerülete: $K = 2 \\cdot r \\cdot \\pi$.

Behelyettesítve ($r = 5$ m, $\\pi \\approx 3{,}14$):

$K \\approx 2 \\cdot 5 \\cdot 3{,}14 = 10 \\cdot 3{,}14 = \\mathbf{31{,}4}$ m.

*A 15,7 m-nél elmaradt a 2-vel való szorzás, a 78,5 m² pedig a kör területe lenne.*`
},
{
  id: 'G8-A-T-29',
  slotId: 'A-T-29',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.5',
  title: 'Előszobaszőnyeg területe négyzetméterben',
  difficulty: 3,
  scenario: 'Egy téglalap alakú előszobaszőnyeg **300 cm** hosszú és **150 cm** széles.',
  question: 'Hány **m²** a szőnyeg területe?',
  visual: {
    type: 'rectangle',
    widthM: 300,
    heightM: 150,
    unit: 'cm',
    label: 'Előszobaszőnyeg',
    fill: '#fde68a'
  },
  options: ['0,45 m²', '4,5 m²', '45 m²', '450 m²'],
  answer: '4,5 m²',
  keywords: ['terület', 'mértékegység-váltás', 'téglalap'],
  solution: `Érdemes először méterre átváltani az oldalakat ($1\\text{ m} = 100\\text{ cm}$):

$300\\text{ cm} = 3\\text{ m}$ és $150\\text{ cm} = 1{,}5\\text{ m}$.

Így a terület: $T = 3 \\cdot 1{,}5 = \\mathbf{4{,}5}$ m².

*Másik út:* $300 \\cdot 150 = 45\\,000\\text{ cm}^2$, és mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, ezért $45\\,000 : 10\\,000 = 4{,}5\\text{ m}^2$. A 450 m² hibásan 100-as váltószámmal számol.`
},
{
  id: 'G8-A-T-30',
  slotId: 'A-T-30',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.3',
  title: 'Vitorlás irányváltása',
  difficulty: 2,
  scenario: 'Egy vitorlás hajó a Balatonon **északkeleti (ÉK)** irányba halad. A kormányos ezután **135°-kal az óramutató járásával megegyező irányba** (jobbra) fordítja a hajót.',
  question: 'Melyik égtáj felé halad a vitorlás a fordulás után?',
  visual: {
    type: 'compass',
    center: 'Hajó',
    points: [
      {
        direction: 'NE',
        label: 'ÉK'
      }
    ]
  },
  options: ['Dél (D)', 'Délkelet (DK)', 'Délnyugat (DNy)', 'Nyugat (Ny)'],
  answer: 'Dél (D)',
  keywords: ['égtájak', 'elfordulás', 'iránytű'],
  solution: `A nyolc fő- és mellékégtáj között egy-egy lépés $360^\\circ : 8 = 45^\\circ$.

$135^\\circ = 3 \\cdot 45^\\circ$, tehát **3 lépést** fordulunk az óramutató járásával megegyezően:

$\\text{ÉK} \\xrightarrow{+45^\\circ} \\text{K} \\xrightarrow{+45^\\circ} \\text{DK} \\xrightarrow{+45^\\circ} \\mathbf{\\text{D}}$.

A hajó **Dél (D)** felé halad tovább.`
},
{
  id: 'G8-A-T-31',
  slotId: 'A-T-31',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Tükrözés az y tengelyre',
  difficulty: 2,
  scenario: 'Az $A(3; -2)$ pontot tükrözzük az **$y$ tengelyre** (a piros szaggatott egyenesre).',
  question: 'Mik az $A\'$ tükörkép koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 4,
    yMin: -4,
    yMax: 3,
    points: [
      {
        label: 'A',
        x: 3,
        y: -2
      }
    ],
    lines: [
      {
        x1: 0,
        y1: -4,
        x2: 0,
        y2: 3,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['(−3; −2)', '(3; 2)', '(−3; 2)', '(−2; 3)'],
  answer: '(−3; −2)',
  keywords: ['tengelyes tükrözés', 'koordináta-rendszer'],
  solution: `Az $y$ tengelyre való tükrözéskor a pont magassága ($y$ koordinátája) változatlan marad, az $x$ koordinátája pedig az ellentettjére vált:

$(x;\\ y) \\to (-x;\\ y)$.

Ezért $A(3;\\ -2) \\to A'\\mathbf{(-3;\\ -2)}$.

*A (3; 2) az $x$ tengelyre vett tükörkép, a (−3; 2) pedig az origóra vett középpontos tükörkép.*`
},
{
  id: 'G8-A-T-32',
  slotId: 'A-T-32',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Középpontos tükrözés az origóra',
  difficulty: 3,
  scenario: 'A $K(-2; 4)$ pontot **középpontosan tükrözzük** az $O(0; 0)$ origóra.',
  question: 'Mik a $K\'$ képpont koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 4,
    yMin: -5,
    yMax: 5,
    points: [
      {
        label: 'K',
        x: -2,
        y: 4
      },
      {
        label: 'O',
        x: 0,
        y: 0,
        color: '#0f172a'
      }
    ],
    lines: [
      {
        x1: -2,
        y1: 4,
        x2: 0,
        y2: 0,
        dashed: true
      }
    ]
  },
  options: ['(2; −4)', '(2; 4)', '(−2; −4)', '(4; −2)'],
  answer: '(2; −4)',
  keywords: ['középpontos tükrözés', 'origó', 'koordináta-rendszer'],
  solution: `Az origóra történő középpontos tükrözéskor **mindkét koordináta** az ellentettjére változik:

$(x;\\ y) \\to (-x;\\ -y)$.

Tehát $K(-2;\\ 4) \\to K'\\mathbf{(2;\\ -4)}$.

*A (2; 4) és a (−2; −4) csak az egyik tengelyre való tükrözés eredménye.*`
},
{
  id: 'G8-A-T-33',
  slotId: 'A-T-33',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Kocka alakú ajándékdoboz felszíne',
  difficulty: 2,
  scenario: 'Egy szabályos kocka alakú ajándékdoboz éle **12 cm**. A doboz minden oldalát színes papírral vonják be (átfedés nélkül).',
  question: 'Mekkora a doboz felszíne?',
  visual: {
    type: 'box3d',
    box: {
      l: 12,
      w: 12,
      h: 12
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['144 cm²', '576 cm²', '864 cm²', '1728 cm²'],
  answer: '864 cm²',
  keywords: ['kocka', 'felszín', 'testek'],
  solution: `A kockának 6 egybevágó négyzetlapja van, így a felszíne:

$A = 6 \\cdot a^2 = 6 \\cdot 12^2 = 6 \\cdot 144 = \\mathbf{864}$ cm².

*A 144 cm² csak egyetlen lap területe, az 1728 cm³ pedig a kocka térfogata ($12^3$).*`
},
{
  id: 'G8-A-T-34',
  slotId: 'A-T-34',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.2',
  title: 'Középpontosan szimmetrikus síkidom',
  difficulty: 2,
  scenario: 'Az ábrán négy jól ismert síkidom látható: egy egyenlő szárú háromszög, egy deltoid, egy paralelogramma és egy szabályos ötszög.',
  question: 'Melyik síkidom **középpontosan szimmetrikus** a négy közül?',
  visual: {
    type: 'figure',
    width: 12,
    height: 3.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.8],
          [2.5, 0.8],
          [1.5, 2.7]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [1.5, 0.3],
        text: 'Háromszög',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [4.5, 2.8],
          [5.4, 1.9],
          [4.5, 0.7],
          [3.6, 1.9]
        ],
        fill: '#fef3c7',
        stroke: '#b45309'
      },
      {
        kind: 'text',
        at: [4.5, 0.3],
        text: 'Deltoid',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [6.4, 0.9],
          [8.3, 0.9],
          [8.9, 2.6],
          [7, 2.6]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'text',
        at: [7.6, 0.3],
        text: 'Paralelogramma',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [10.6, 2.8],
          [11.6, 2.05],
          [11.2, 0.9],
          [10, 0.9],
          [9.6, 2.05]
        ],
        fill: '#fce7f3',
        stroke: '#be185d'
      },
      {
        kind: 'text',
        at: [10.6, 0.3],
        text: 'Szab. ötszög',
        size: 11
      }
    ]
  },
  options: ['Paralelogramma', 'Egyenlő szárú háromszög', 'Deltoid', 'Szabályos ötszög'],
  answer: 'Paralelogramma',
  keywords: ['középpontos szimmetria', 'paralelogramma', 'síkidomok'],
  solution: `Egy síkidom akkor középpontosan szimmetrikus, ha $180^\\circ$-os elforgatással önmagába vihető.

- A **paralelogramma** az átlói metszéspontjára középpontosan szimmetrikus (180°-kal elforgatva fedi önmagát).
- A háromszögnek és a szabályos ötszögnek páratlan oldalszáma van, ezért nem középpontosan szimmetrikusak.
- Az általános deltoidnak csak tengelyes szimmetriája van (a 180°-os elforgatás „fejre állítja”).`
},
{
  id: 'G8-A-T-35',
  slotId: 'A-T-35',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.1',
  title: 'Melyik síknegyedben van a pont?',
  difficulty: 1,
  scenario: 'A derékszögű koordináta-rendszerben az $M$ pont koordinátái: $M(5; -3)$.',
  question: 'Melyik síknegyedben helyezkedik el az $M$ pont?',
  visual: {
    type: 'coordinateGrid',
    xMin: -4,
    xMax: 4,
    yMin: -4,
    yMax: 4,
    points: []
  },
  options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
  answer: 'IV. síknegyed',
  keywords: ['síknegyed', 'koordináta-rendszer'],
  solution: `A síknegyedek előjelei (az óramutató járásával ellentétesen haladva):

- **I.:** $(+; +)$
- **II.:** $(-; +)$
- **III.:** $(-; -)$
- **IV.:** $(+; -)$

Mivel $x = 5 > 0$ és $y = -3 < 0$, az $M(5;\\ -3)$ pont a **IV. síknegyedben** található.`
},
{
  id: 'G8-A-T-36',
  slotId: 'A-T-36',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Hatszög belső szögeinek összege',
  difficulty: 3,
  scenario: 'Egy pavilon alaprajza konvex **hatszög** alakú.',
  question: 'Mennyi egy hatszög belső szögeinek összege?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5.2,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2.8, 0.8],
          [5.2, 0.8],
          [6.4, 2.6],
          [5.2, 4.4],
          [2.8, 4.4],
          [1.6, 2.6]
        ],
        fill: '#e0e7ff',
        stroke: '#3730a3'
      }
    ]
  },
  options: ['360°', '540°', '720°', '1080°'],
  answer: '720°',
  keywords: ['sokszög', 'belső szögek összege', 'hatszög'],
  solution: `Egy $n$ oldalú konvex sokszög belső szögeinek összege $(n - 2) \\cdot 180^\\circ$.

Hatszögnél $n = 6$:

$(6 - 2) \\cdot 180^\\circ = 4 \\cdot 180^\\circ = \\mathbf{720^\\circ}$.

*Az 540° az ötszög belső szögeinek összege, a 360° pedig a négyszögé (és bármely konvex sokszög külső szögeinek összege).*`
},
{
  id: 'G8-A-T-37',
  slotId: 'A-T-37',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Várostérkép keresőhálója',
  difficulty: 1,
  scenario: 'Egy városközpont térképét keresőhálóval osztották fel: az oszlopokat betűk (**A–E**), a sorokat számok (**1–4**) jelölik.',
  question: 'Melyik mezőben található a **Sportcsarnok**?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.8, 0.4],
          [5.8, 0.4],
          [5.8, 4.4],
          [0.8, 4.4]
        ],
        fill: '#f8fafc',
        stroke: '#64748b'
      },
      {
        kind: 'line',
        from: [1.8, 0.4],
        to: [1.8, 4.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'line',
        from: [2.8, 0.4],
        to: [2.8, 4.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'line',
        from: [3.8, 0.4],
        to: [3.8, 4.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'line',
        from: [4.8, 0.4],
        to: [4.8, 4.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'line',
        from: [0.8, 1.4],
        to: [5.8, 1.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'line',
        from: [0.8, 2.4],
        to: [5.8, 2.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'line',
        from: [0.8, 3.4],
        to: [5.8, 3.4],
        color: '#cbd5e1',
        width: 1
      },
      {
        kind: 'text',
        at: [1.3, 4.7],
        text: 'A',
        size: 13
      },
      {
        kind: 'text',
        at: [2.3, 4.7],
        text: 'B',
        size: 13
      },
      {
        kind: 'text',
        at: [3.3, 4.7],
        text: 'C',
        size: 13
      },
      {
        kind: 'text',
        at: [4.3, 4.7],
        text: 'D',
        size: 13
      },
      {
        kind: 'text',
        at: [5.3, 4.7],
        text: 'E',
        size: 13
      },
      {
        kind: 'text',
        at: [0.4, 3.9],
        text: '1',
        size: 13
      },
      {
        kind: 'text',
        at: [0.4, 2.9],
        text: '2',
        size: 13
      },
      {
        kind: 'text',
        at: [0.4, 1.9],
        text: '3',
        size: 13
      },
      {
        kind: 'text',
        at: [0.4, 0.9],
        text: '4',
        size: 13
      },
      {
        kind: 'point',
        at: [2.3, 3.8],
        color: '#2563eb'
      },
      {
        kind: 'text',
        at: [2.3, 3.55],
        text: 'Könyvtár',
        size: 10
      },
      {
        kind: 'point',
        at: [4.3, 2.8],
        color: '#dc2626'
      },
      {
        kind: 'text',
        at: [4.3, 2.55],
        text: 'Sportcsarnok',
        size: 10
      },
      {
        kind: 'point',
        at: [3.3, 1.8],
        color: '#16a34a'
      },
      {
        kind: 'text',
        at: [3.3, 1.55],
        text: 'Posta',
        size: 10
      },
      {
        kind: 'point',
        at: [1.3, 0.8],
        color: '#9333ea'
      },
      {
        kind: 'text',
        at: [1.3, 0.55],
        text: 'Múzeum',
        size: 10
      }
    ]
  },
  options: ['B2', 'C3', 'D2', 'D3'],
  answer: 'D2',
  keywords: ['térkép', 'keresőháló', 'helymeghatározás'],
  solution: `A **Sportcsarnok** piros pontja a **D** oszlopban és a **2.** sorban fekszik, tehát a **D2** mezőben található.

*(A C3 mezőben a Posta van, a B1-ben a Könyvtár, az A4-ben pedig a Múzeum.)*`
},
{
  id: 'G8-A-T-38',
  slotId: 'A-T-38',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Kockaépítmény elölnézete',
  difficulty: 3,
  scenario: 'Az ábrán látható építményt egyforma egységkockákból rakták össze. A nyíl (**▲ ELÖL**) jelzi, melyik irányból nézzük az építményt.',
  question: 'Ha pontosan **elölről** nézzük az építményt, balról jobbra milyen magas oszlopokat látunk?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 3, 1],
      [1, 2, 1]
    ],
    front: true
  },
  options: ['1, 2, 1', '2, 3, 1', '3, 5, 2', '1, 3, 2'],
  answer: '2, 3, 1',
  keywords: ['elölnézet', 'kockaépítmény', 'testek ábrázolása'],
  solution: `Elölnézetben minden oszlopnál az adott oszlopban lévő **legmagasabb** torony magasságát látjuk (a magasabb hátsó kockák kilátszanak az elülsők mögül):

- Bal oszlop: elöl 1, hátul 2 $\\to$ látható magasság: **2**.
- Középső oszlop: elöl 2, hátul 3 $\\to$ látható magasság: **3**.
- Jobb oszlop: elöl 1, hátul 1 $\\to$ látható magasság: **1**.

Tehát balról jobbra **2, 3, 1** magas oszlopokat látunk.

*Az 1, 2, 1 csak az elülső sort veszi figyelembe, a 3, 5, 2 pedig összeadja a két sor magasságát.*`
},
{
  id: 'G8-A-T-39',
  slotId: 'A-T-39',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.5',
  title: 'Akvárium űrtartalma literben',
  difficulty: 3,
  scenario: 'Egy téglatest alakú akvárium belső méretei **60 cm × 30 cm × 40 cm**.',
  question: 'Hány **liter** víz fér az akváriumba, ha színültig töltik?',
  visual: {
    type: 'box3d',
    box: {
      l: 60,
      w: 30,
      h: 40
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['7,2 liter', '72 liter', '130 liter', '720 liter'],
  answer: '72 liter',
  keywords: ['téglatest', 'térfogat', 'űrtartalom', 'mértékegység-váltás'],
  solution: `Mivel $1\\text{ liter} = 1\\text{ dm}^3$, érdemes a méreteket deciméterre váltani:

$60\\text{ cm} = 6\\text{ dm}$, $30\\text{ cm} = 3\\text{ dm}$, $40\\text{ cm} = 4\\text{ dm}$.

$V = 6 \\cdot 3 \\cdot 4 = 72\\text{ dm}^3 = \\mathbf{72}$ liter.

*Másik út:* $60 \\cdot 30 \\cdot 40 = 72\\,000\\text{ cm}^3$, és $72\\,000 : 1000 = 72$ liter.`
},
{
  id: 'G8-A-T-40',
  slotId: 'A-T-40',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Hengeres konzervdoboz térfogata',
  difficulty: 4,
  scenario: 'Egy henger alakú konzervdoboz alapkörének sugara **5 cm**, magassága **10 cm**.',
  question: 'Mekkora a konzervdoboz térfogata? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'cylinder',
    rLabel: 'r = 5 cm',
    hLabel: 'm = 10 cm'
  },
  options: ['157 cm³', '314 cm³', '785 cm³', '3140 cm³'],
  answer: '785 cm³',
  keywords: ['henger', 'térfogat', 'képlet'],
  solution: `A henger térfogata az alapkör területe szorozva a magassággal:

$V = r^2 \\cdot \\pi \\cdot m$.

Behelyettesítve ($r = 5$ cm, $m = 10$ cm, $\\pi \\approx 3{,}14$):

$V \\approx 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785}$ cm³.

*A 314 cm³ a palást területe ($2 \\cdot 5 \\cdot 3{,}14 \\cdot 10$), a 3140 cm³ pedig akkor jönne ki, ha az átmérő négyzetével számolnánk.*`
},
{
  id: 'G8-A-T-41',
  slotId: 'A-T-41',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.3',
  title: 'Régi és mai térkép összevetése',
  difficulty: 4,
  scenario: 'Egy természetvédelmi területről két térkép készült: a bal oldali régi térképen az **Észak (É)** jobbra mutat, a jobb oldali mai térképen pedig felfelé. A két térképen a tó alakja változatlan, a régi térképen **X** jelöli az egykori kilátó helyét.',
  question: 'A mai térképen melyik pont jelzi az egykori kilátó helyét?',
  visual: {
    type: 'figure',
    width: 12,
    height: 5.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.3, 0.5],
          [5.5, 0.5],
          [5.5, 4.9],
          [0.3, 4.9]
        ],
        fill: '#fefce8',
        stroke: '#a16207'
      },
      {
        kind: 'text',
        at: [2.9, 5.2],
        text: 'Régi térkép',
        size: 13
      },
      {
        kind: 'line',
        from: [4.2, 4.4],
        to: [5.1, 4.4],
        color: '#dc2626',
        arrow: true,
        width: 2
      },
      {
        kind: 'text',
        at: [4.65, 4.7],
        text: 'É',
        size: 12,
        color: '#dc2626'
      },
      {
        kind: 'circle',
        c: [2.9, 2.5],
        r: 0.75,
        fill: '#bae6fd',
        stroke: '#0284c7'
      },
      {
        kind: 'text',
        at: [2.9, 2.5],
        text: 'TÓ',
        size: 11,
        color: '#0369a1'
      },
      {
        kind: 'point',
        at: [2.9, 4],
        label: 'X',
        color: '#dc2626'
      },
      {
        kind: 'polygon',
        points: [
          [6.5, 0.5],
          [11.7, 0.5],
          [11.7, 4.9],
          [6.5, 4.9]
        ],
        fill: '#f0fdf4',
        stroke: '#15803d'
      },
      {
        kind: 'text',
        at: [9.1, 5.2],
        text: 'Mai térkép',
        size: 13
      },
      {
        kind: 'line',
        from: [11.1, 3.7],
        to: [11.1, 4.6],
        color: '#dc2626',
        arrow: true,
        width: 2
      },
      {
        kind: 'text',
        at: [10.75, 4.35],
        text: 'É',
        size: 12,
        color: '#dc2626'
      },
      {
        kind: 'circle',
        c: [9.1, 2.7],
        r: 0.75,
        fill: '#bae6fd',
        stroke: '#0284c7'
      },
      {
        kind: 'text',
        at: [9.1, 2.7],
        text: 'TÓ',
        size: 11,
        color: '#0369a1'
      },
      {
        kind: 'point',
        at: [9.1, 4.2],
        label: 'A',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [10.6, 2.7],
        label: 'B',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [9.1, 1.2],
        label: 'C',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [7.6, 2.7],
        label: 'D',
        color: '#2563eb'
      }
    ]
  },
  options: ['A pont', 'B pont', 'C pont', 'D pont'],
  answer: 'D pont',
  keywords: ['térkép', 'forgatás', 'égtájak', 'tájékozódás'],
  solution: `A régi térképen az **É** nyíl jobbra mutat. Ha a lapot $90^\\circ$-kal **balra** (az óramutatóval ellentétesen) elforgatjuk, akkor az **É** nyíl felfelé fog mutatni — éppúgy, mint a mai térképen.

Ezzel a $90^\\circ$-os balra forgatással a tótól felfelé lévő **X** pont a tótól **balra** kerül, vagyis a **D pont** helyére.

*Égtájakkal ellenőrizve:* ha jobbra van Észak, akkor felfelé van **Nyugat**. A mai térképen (ahol felfelé van Észak) Nyugat a tótól balra található — ez a **D pont**.`
},
{
  id: 'G8-A-T-42',
  slotId: 'A-T-42',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Sátor alakú üvegház térfogata',
  difficulty: 3,
  scenario: 'Egy háromszög alapú hasáb (sátor) alakú üvegház méreteit az ábra mutatja: a háromszög alapja **4 m**, magassága **3 m**, az üvegház hossza **5 m**.',
  question: 'Hány m³ levegő van az üvegházban?',
  visual: {
    type: 'triPrism',
    baseLabel: '4 m',
    heightLabel: '3 m',
    lengthLabel: '5 m'
  },
  options: ['12 m³', '24 m³', '30 m³', '60 m³'],
  answer: '30 m³',
  keywords: ['hasáb', 'háromszög alapú hasáb', 'térfogat'],
  solution: `Először kiszámítjuk a háromszög alaplap területét:

$T_{\\text{alap}} = \\dfrac{a \\cdot m_a}{2} = \\dfrac{4 \\cdot 3}{2} = 6$ m².

A hasáb térfogata az alaplap területe szorozva a hasáb hosszával (magasságával):

$V = T_{\\text{alap}} \\cdot h = 6 \\cdot 5 = \\mathbf{30}$ m³.

*A 60 m³ akkor jönne ki, ha a háromszög területénél elfelejtenénk kettővel osztani.*`
},
{
  id: 'G8-A-T-43',
  slotId: 'A-T-43',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Zászlórúd rögzítőkábele',
  difficulty: 3,
  scenario: 'Egy függőleges, **8 m** magas zászlórúd tetejétől egyenes acélkábelt feszítenek ki a vízszintes talajon lévő rögzítési pontig, amely a rúd aljától **6 m** távolságra van.',
  question: 'Milyen hosszú az acélkábel?',
  visual: {
    type: 'figure',
    width: 9,
    height: 6.5,
    shapes: [
      {
        kind: 'line',
        from: [2, 1],
        to: [2, 5.8],
        color: '#334155',
        width: 3
      },
      {
        kind: 'line',
        from: [2, 1],
        to: [6.8, 1],
        color: '#15803d',
        width: 2.5
      },
      {
        kind: 'line',
        from: [2, 5.8],
        to: [6.8, 1],
        color: '#2563eb',
        dashed: true,
        width: 2.5
      },
      {
        kind: 'rightAngle',
        at: [2, 1],
        d1: [1, 0],
        d2: [0, 1]
      },
      {
        kind: 'dim',
        from: [2, 1],
        to: [2, 5.8],
        text: '8 m',
        offset: 0.6
      },
      {
        kind: 'dim',
        from: [2, 1],
        to: [6.8, 1],
        text: '6 m',
        offset: -0.5
      },
      {
        kind: 'dim',
        from: [2, 5.8],
        to: [6.8, 1],
        text: '?',
        offset: 0.45
      }
    ]
  },
  options: ['7 m', '10 m', '14 m', '100 m'],
  answer: '10 m',
  keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'átfogó'],
  solution: `A rúd, a talaj és a kábel derékszögű háromszöget alkot, ahol a kábel az átfogó.

A Pitagorasz-tétellel:

$c^2 = 6^2 + 8^2 = 36 + 64 = 100$.

$c = \\sqrt{100} = \\mathbf{10}$ m.

*A 100 m-nél elmaradt a négyzetgyökvonás, a 14 m pedig egyszerűen a két befogó összege.*`
},
{
  id: 'G8-A-T-44',
  slotId: 'A-T-44',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.1',
  title: 'Szabályos nyolcszög szimmetriatengelyei',
  difficulty: 2,
  scenario: 'A közlekedési STOP tábla szabályos nyolcszög alakú.',
  question: 'Hány szimmetriatengelye van egy szabályos nyolcszögnek?',
  visual: {
    type: 'figure',
    width: 7,
    height: 5.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2.7, 0.7],
          [4.3, 0.7],
          [5.4, 1.8],
          [5.4, 3.4],
          [4.3, 4.5],
          [2.7, 4.5],
          [1.6, 3.4],
          [1.6, 1.8]
        ],
        fill: '#fecaca',
        stroke: '#b91c1c'
      }
    ]
  },
  options: ['4', '6', '8', '16'],
  answer: '8',
  keywords: ['tengelyes szimmetria', 'szabályos sokszög', 'nyolcszög'],
  solution: `Minden $n$ oldalú szabályos sokszögnek pontosan **$n$ darab** szimmetriatengelye van.

A szabályos nyolcszögnél ez **8** szimmetriatengely:
- 4 tengely a szemközti csúcsokat köti össze,
- 4 tengely pedig a szemközti oldalak felezőpontjain halad át.`
},
{
  id: 'G8-A-T-45',
  slotId: 'A-T-45',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.1',
  title: 'Egyenes körhenger hálója',
  difficulty: 1,
  scenario: 'Egy zárt, egyenes körhenger alakú papírdobozt az élei és egy alkotója mentén felvágunk, majd síkba kiterítünk.',
  question: 'Milyen síkidomokból áll a henger kiterített hálója?',
  visual: {
    type: 'cylinder',
    rLabel: 'r',
    hLabel: 'm'
  },
  options: [
    '2 egybevágó kör és 1 téglalap',
    '1 kör és 1 háromszög',
    '2 egybevágó kör és 2 téglalap',
    '1 kör és 1 körcikk'
  ],
  answer: '2 egybevágó kör és 1 téglalap',
  keywords: ['henger', 'testháló', 'testek alkotóelemei'],
  solution: `A zárt egyenes körhengernek két egybevágó körlapja (alaplap és fedőlap) van, a palástja pedig kiterítve egy **téglalap** (amelynek oldalai a kör kerülete és a henger magassága).

Tehát a háló **2 egybevágó körből és 1 téglalapból** áll.

*(Az 1 kör és 1 körcikk a kúp hálója lenne.)*`
},
{
  id: 'G8-A-T-46',
  slotId: 'A-T-46',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kör alakú virágágyás területe',
  difficulty: 4,
  scenario: 'Egy közparkban kör alakú virágágyást létesítenek, amelynek sugara **4 m**.',
  question: 'Mekkora a virágágyás területe? ($\\pi \\approx 3{,}14$)',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    shapes: [
      {
        kind: 'circle',
        c: [4, 3],
        r: 2.3,
        fill: '#bbf7d0',
        stroke: '#15803d'
      },
      {
        kind: 'point',
        at: [4, 3],
        color: '#0f172a'
      },
      {
        kind: 'line',
        from: [4, 3],
        to: [6.3, 3],
        color: '#dc2626',
        width: 2.5
      },
      {
        kind: 'dim',
        from: [4, 3],
        to: [6.3, 3],
        text: 'r = 4 m',
        offset: 0.45
      }
    ]
  },
  options: ['12,56 m²', '25,12 m²', '50,24 m²', '200,96 m²'],
  answer: '50,24 m²',
  keywords: ['kör', 'terület', 'sugár'],
  solution: `A kör területe: $T = r^2 \\cdot \\pi$.

Behelyettesítve ($r = 4$ m, $\\pi \\approx 3{,}14$):

$T \\approx 4^2 \\cdot 3{,}14 = 16 \\cdot 3{,}14 = \\mathbf{50{,}24}$ m².

*A 25,12 m a kör kerülete ($2 \\cdot 4 \\cdot 3{,}14$), a 200,96 m² pedig a $d = 8$ m-rel számolt téves érték ($8^2 \\cdot 3{,}14$).*`
},
{
  id: 'G8-A-T-47',
  slotId: 'A-T-47',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Egyenlő szárú háromszög alapon fekvő szöge',
  difficulty: 2,
  scenario: 'Egy egyenlő szárú háromszög szárszöge (a két egyenlő szár által bezárt csúcsszög) **50°**.',
  question: 'Mekkora a háromszög egyik alapon fekvő szöge?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 0.8],
          [6, 0.8],
          [4, 4.7]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [4, 3.85],
        text: '50°',
        size: 13
      },
      {
        kind: 'text',
        at: [2.6, 1.2],
        text: '?',
        size: 14,
        color: '#dc2626'
      }
    ]
  },
  options: ['50°', '65°', '80°', '130°'],
  answer: '65°',
  keywords: ['háromszög', 'egyenlő szárú háromszög', 'belső szögek'],
  solution: `A háromszög belső szögeinek összege $180^\\circ$, és az egyenlő szárú háromszögben a két alapon fekvő szög egyenlő.

A két alapon fekvő szög összege: $180^\\circ - 50^\\circ = 130^\\circ$.

Egy alapon fekvő szög: $130^\\circ : 2 = \\mathbf{65^\\circ}$.

*A 130° a két alapon fekvő szög összege, a 80° pedig akkor jönne ki, ha az 50°-ot vennénk alapon fekvő szögnek.*`
},
{
  id: 'G8-A-T-48',
  slotId: 'A-T-48',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.2',
  title: 'Paralelogramma szomszédos szögei',
  difficulty: 2,
  scenario: 'Egy paralelogramma egyik belső szöge **68°**.',
  question: 'Mekkora a mellette lévő (szomszédos) belső szöge?',
  visual: {
    type: 'figure',
    width: 9,
    height: 4.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.2, 0.8],
          [6.2, 0.8],
          [7.6, 3.6],
          [2.6, 3.6]
        ],
        fill: '#e0f2fe',
        stroke: '#0369a1'
      },
      {
        kind: 'text',
        at: [2.1, 1.25],
        text: '68°',
        size: 13
      },
      {
        kind: 'text',
        at: [5.7, 1.25],
        text: '?',
        size: 14,
        color: '#dc2626'
      }
    ]
  },
  options: ['22°', '68°', '112°', '136°'],
  answer: '112°',
  keywords: ['paralelogramma', 'szomszédos szögek', 'négyszög'],
  solution: `A paralelogrammában bármely két szomszédos belső szög összege **$180^\\circ$** (mivel egyoldali belső szögek párhuzamos egyenesek között).

Ezért a keresett szög:

$180^\\circ - 68^\\circ = \\mathbf{112^\\circ}$.

*A 68° a szemközti szög, a 22° pedig a $90^\\circ - 68^\\circ$ pótszög lenne.*`
},
{
  id: 'G8-A-T-49',
  slotId: 'A-T-49',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.2',
  thinkingSub: '1.2',
  title: 'Takarásban az udvaron',
  difficulty: 3,
  scenario: 'Bújócska közben Márk az **M** pontban áll az udvaron, ahol egy magas, átlátszatlan fészer is található. A négy jelölt pontban egy-egy barátja áll.',
  question: 'Melyik pontban álló barátját **nem látja** Márk a fészer takarása miatt?',
  visual: {
    type: 'figure',
    width: 10,
    height: 6.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.3, 0.3],
          [9.7, 0.3],
          [9.7, 6.2],
          [0.3, 6.2]
        ],
        fill: '#f8fafc',
        stroke: '#94a3b8'
      },
      {
        kind: 'polygon',
        points: [
          [4, 2.5],
          [6, 2.5],
          [6, 4.5],
          [4, 4.5]
        ],
        fill: '#cbd5e1',
        stroke: '#334155',
        label: 'Fészer'
      },
      {
        kind: 'point',
        at: [1, 1],
        label: 'M',
        color: '#dc2626'
      },
      {
        kind: 'point',
        at: [2.8, 5.2],
        label: 'A',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [8.5, 5],
        label: 'B',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [8.5, 1.5],
        label: 'C',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [5, 1.2],
        label: 'D',
        color: '#2563eb'
      }
    ]
  },
  options: ['A pont', 'B pont', 'C pont', 'D pont'],
  answer: 'B pont',
  keywords: ['látószög', 'belátható terület', 'takarás'],
  solution: `A fény egyenes vonalban terjed: Márk pontosan azokat a pontokat látja, amelyekhez az **M** pontból húzott egyenes szakasz nem metszi a fészert.

- Az **A**, **C** és **D** pontokhoz húzott egyenes szakasz elkerüli a fészert, tehát Márk látja őket.
- Az **M** pontot a **B** ponttal összekötő egyenes áthalad a fészeren, ezért a **B pont** takarásban van.`
},
{
  id: 'G8-A-T-50',
  slotId: 'A-T-50',
  grade: 8,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.4',
  title: 'Tájfutó légvonalbeli távolsága',
  difficulty: 4,
  scenario: 'Egy tájfutó a rajtponttól pontosan **500 m**-t fut egyenesen keletre, majd derékszögben északra fordul, és további **1200 m**-t tesz meg.',
  question: 'Milyen messze van ekkor a rajtponttól **légvonalban**?',
  visual: {
    type: 'figure',
    width: 9,
    height: 6.5,
    shapes: [
      {
        kind: 'line',
        from: [1.5, 1],
        to: [4.5, 1],
        color: '#2563eb',
        arrow: true,
        width: 2.5
      },
      {
        kind: 'line',
        from: [4.5, 1],
        to: [4.5, 5.6],
        color: '#2563eb',
        arrow: true,
        width: 2.5
      },
      {
        kind: 'line',
        from: [1.5, 1],
        to: [4.5, 5.6],
        color: '#dc2626',
        dashed: true,
        width: 2.2
      },
      {
        kind: 'rightAngle',
        at: [4.5, 1],
        d1: [-1, 0],
        d2: [0, 1]
      },
      {
        kind: 'point',
        at: [1.5, 1],
        label: 'Rajt',
        color: '#16a34a'
      },
      {
        kind: 'dim',
        from: [1.5, 1],
        to: [4.5, 1],
        text: '500 m',
        offset: -0.5
      },
      {
        kind: 'dim',
        from: [4.5, 1],
        to: [4.5, 5.6],
        text: '1200 m',
        offset: -0.85
      },
      {
        kind: 'dim',
        from: [1.5, 1],
        to: [4.5, 5.6],
        text: '?',
        offset: 0.45
      }
    ]
  },
  options: ['700 m', '1300 m', '1500 m', '1700 m'],
  answer: '1300 m',
  keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'légvonal'],
  solution: `A keleti és északi szakasz derékszöget zár be, a légvonalbeli távolság pedig a derékszögű háromszög átfogója.

A Pitagorasz-tétellel (százasokban számolva: 5 és 12):

$c = \\sqrt{500^2 + 1200^2} = \\sqrt{250\\,000 + 1\\,440\\,000} = \\sqrt{1\\,690\\,000} = \\mathbf{1300}$ m.

*Az 1700 m a megtett teljes úthossz ($500 + 1200$), a 700 m pedig a két szakasz különbsége.*`
},
{
  id: 'G8-H-A-01',
  slotId: 'H-A-01',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Zabpalacsinta recept — arányosítás',
  difficulty: 3,
  scenario: 'A kártyán látható zabpalacsinta-recept **6 adagra** szól. Eszter **15 adagot** szeretne sütni a családi összejövetelre, és a kamrában egy bontatlan, **300 g-os** mézesüveg van.',
  question: 'Hány gramm méz marad az üvegben a 15 adag tészta bekeverése után?',
  visual: {
    type: 'recipe',
    servingsOriginal: 6,
    servingsTarget: 15,
    ingredients: [
      {
        name: 'Zabpehely',
        amount: 240,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 450,
        unit: 'ml'
      },
      {
        name: 'Méz',
        amount: 90,
        unit: 'g'
      }
    ],
    highlight: 'Méz'
  },
  options: ['75 g', '120 g', '210 g', '225 g'],
  answer: '75 g',
  keywords: ['arányszámítás', 'recept', 'egyenes arányosság'],
  solution: `A céladag aránya az eredetihez: $\\dfrac{15}{6} = 2{,}5$.

A 15 adaghoz szükséges méz mennyisége:
$$90 \\cdot 2{,}5 = 225\\text{ g}.$$

Az üvegben maradó méz:
$$300 - 225 = \\mathbf{75}\\text{ g}.$$

*A 225 g a felhasznált méz mennyisége — a kérdés azonban a maradékra vonatkozott.*`
},
{
  id: 'G8-H-A-02',
  slotId: 'H-A-02',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Sportnapi szavazás — százalékalap',
  difficulty: 4,
  scenario: 'Egy iskola felső tagozatosai a sportnapi főverseny sportágáról szavaztak (mindenki pontosan egy sportágat jelölt meg). A kördiagram a szavazatok megoszlását mutatja. A **kosárlabdára** és a **tollaslabdára** összesen **54 diák** szavazott.',
  question: 'Hány diák szavazott a futásra?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Futás',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Kosárlabda',
        value: 25,
        color: '#f59e0b'
      },
      {
        label: 'Röplabda',
        value: 20,
        color: '#16a34a'
      },
      {
        label: 'Tollaslabda',
        value: 20,
        color: '#ec4899'
      }
    ]
  },
  options: ['35 fő', '42 fő', '48 fő', '120 fő'],
  answer: '42 fő',
  keywords: ['százalékalap', 'százalékérték', 'kördiagram'],
  solution: `A kosárlabda és a tollaslabda együtt $25\\% + 20\\% = 45\\%$, ami 54 diáknak felel meg.

Az összes szavazó (100%):
$$54 : 0{,}45 = 120\\text{ fő}.$$

A futásra szavazók száma (35%):
$$120 \\cdot 0{,}35 = \\mathbf{42}\\text{ fő}.$$

*A 120 fő az összes szavazó száma, a 35 fő pedig csak a százalékérték száma a 120-szoros arányosítás nélkül.*`
},
{
  id: 'G8-H-A-03',
  slotId: 'H-A-03',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Mozaikburkolat — hanyadik sor?',
  difficulty: 5,
  scenario: 'Egy díszfalat négyzetes mozaikcsempékkel raknak ki lentről felfelé haladva. Az első négy sor csempeszáma az ábrán látható, és a szabály ugyanígy folytatódik tovább.',
  question: 'Hányadik sorba kerül pontosan **49 db** csempe?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 4
      },
      {
        label: '2. sor',
        count: 7
      },
      {
        label: '3. sor',
        count: 10
      },
      {
        label: '4. sor',
        count: 13
      }
    ]
  },
  options: ['15. sor', '16. sor', '17. sor', '18. sor'],
  answer: '16. sor',
  keywords: ['számtani sorozat', 'elem sorszáma', 'szabálykövetés'],
  solution: `Minden sorban 3 csempével több van az előzőnél, az 1. sorban 4 db, így az $n$-edik sor képlete:
$$a_n = 4 + (n - 1) \\cdot 3 = 3n + 1.$$

Keressük azt az $n$-et, amelyre $3n + 1 = 49$:
$$3n = 48 \\implies n = \\mathbf{16}.$$

*A 15. sor akkor jön ki, ha a $(49 - 4) : 3 = 15$ osztás után elfelejtjük hozzáadni az 1. sort.*`
},
{
  id: 'G8-H-A-04',
  slotId: 'H-A-04',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Mobilnet díjcsomag — visszaszámolás',
  difficulty: 5,
  scenario: 'Egy mobilnet-csomag havi alapdíja **2 800 Ft**, amely **4 GB** adatforgalmat tartalmaz. Ha az ügyfél ennél többet használ, minden további egész GB díja **450 Ft**. Gergő áprilisi számlája pontosan **5 950 Ft** lett.',
  question: 'Hány GB adatforgalmat használt fel Gergő áprilisban?',
  visual: {
    type: 'formula',
    formula: 'D(x) = 2 800 + 450 · (x − 4),  ha x ≥ 4',
    variables: [
      {
        name: 'D(x)',
        desc: 'havi számlaösszeg (Ft)'
      },
      {
        name: 'x',
        desc: 'felhasznált adatforgalom (GB)'
      }
    ]
  },
  options: ['7 GB', '9 GB', '11 GB', '13 GB'],
  answer: '11 GB',
  keywords: ['hozzárendelési szabály', 'lineáris összefüggés', 'egyenlet'],
  solution: `Írjuk fel az egyenletet a $D(x) = 5950$ feltételre:
$$2800 + 450 \\cdot (x - 4) = 5950$$
$$450 \\cdot (x - 4) = 5950 - 2800 = 3150$$
$$x - 4 = 3150 : 450 = 7 \\implies x = 7 + 4 = \\mathbf{11}\\text{ GB}.$$

*A 7 GB csak a 4 GB-os kereten felüli többletforgalom; nem szabad elfelejteni hozzáadni az alapdíjban foglalt 4 GB-ot.*`
},
{
  id: 'G8-H-A-05',
  slotId: 'H-A-05',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Mikroszkópos felvétel — nagyítás váltása',
  difficulty: 5,
  scenario: 'Biológiaórán egy egysejtűről **24 000 : 1** nagyítású mikroszkópos felvétel készült, amelyen a sejt hossza **7,2 cm**. A tanulóknak a füzetükbe ugyanezt a sejtet **15 000 : 1** nagyításban kell lerajzolniuk.',
  question: 'Milyen hosszú lesz a sejt a tanulók rajzán?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Mikroszkópos felvétel',
        formula: 'nagyítás: 24 000 : 1',
        result: '7,2 cm'
      },
      {
        label: 'Füzetrajz',
        formula: 'nagyítás: 15 000 : 1',
        result: '? cm'
      }
    ]
  },
  options: ['4,2 cm', '4,5 cm', '5,4 cm', '11,52 cm'],
  answer: '4,5 cm',
  keywords: ['méretarány', 'nagyítás', 'arányszámítás'],
  solution: `A füzetrajz nagyítása kisebb a felvételénél, méghozzá a két nagyítás hányadosa:
$$\\frac{15\\,000}{24\\,000} = \\frac{15}{24} = \\frac{5}{8} = 0{,}625.$$

A rajzon a sejt hossza:
$$7{,}2 \\cdot \\frac{5}{8} = 0{,}9 \\cdot 5 = \\mathbf{4{,}5}\\text{ cm}.$$

*A 11,52 cm akkor adódna, ha fordítva osztanánk ($24\\,000 : 15\\,000 = 1{,}6$), pedig kisebb nagyításhoz kisebb rajz tartozik.*`
},
{
  id: 'G8-H-A-06',
  slotId: 'H-A-06',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Télikabát — kétlépéses kedvezmény',
  difficulty: 5,
  scenario: 'Egy télikabát eredeti árát a szezonvégi leárazáson **20%-kal csökkentették**. Eszter a pénztárnál törzsvásárlói kártyával az akciós árból további **10% kedvezményt** kapott, így végül **18 000 Ft**-ot fizetett.',
  question: 'Mennyibe került a télikabát eredetileg?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Eredeti ár',
        price: '? Ft'
      },
      {
        label: 'Szezonvégi leárazás',
        price: '−20%'
      },
      {
        label: 'Törzsvásárlói kedvezmény',
        price: '−10%'
      },
      {
        label: 'Fizetett összeg',
        price: '18 000 Ft'
      }
    ]
  },
  options: ['23 400 Ft', '25 000 Ft', '25 714 Ft', '26 000 Ft'],
  answer: '25 000 Ft',
  keywords: ['százalékalap', 'egymás utáni százalék', 'kedvezmény'],
  solution: `A 20%-os engedmény után az eredeti ár $80\\%$-át ($0{,}8$-szorosát), majd a további 10%-os kedvezménnyel ennek $90\\%$-át ($0{,}9$-szeresét) kell fizetni:
$$0{,}8 \\cdot 0{,}9 = 0{,}72 \\quad (72\\%).$$

Tehát $18\\,000\\text{ Ft}$ az eredeti ár $72\\%$-a:
$$\\text{Eredeti ár} = 18\\,000 : 0{,}72 = \\mathbf{25\\,000}\\text{ Ft}.$$

*A 25 714 Ft akkor jönne ki, ha a két kedvezményt összeadnánk (30%, vagyis $18\\,000 : 0{,}7$), de a második kedvezmény már a csökkentett árból vonódik le.*`
},
{
  id: 'G8-H-A-07',
  slotId: 'H-A-07',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Két taxitársaság összehasonlítása',
  difficulty: 5,
  scenario: 'Egy városban két taxitársaság működik, eltérő alapdíjjal és kilométerdíjjal (lásd a táblán). Mindkét cégnél a teljes viteldíj az alapdíj és a megtett távolsággal arányos díj összege.',
  question: 'Hány kilométeres út esetén fizetünk **pontosan ugyanannyit** mindkét társaságnál?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Villám Taxi',
        formula: '900 Ft + 380 Ft/km'
      },
      {
        label: 'Korona Taxi',
        formula: '1 500 Ft + 320 Ft/km'
      }
    ]
  },
  options: ['8 km', '10 km', '12 km', '15 km'],
  answer: '10 km',
  keywords: ['lineáris függvény', 'egyenlet', 'összehasonlítás'],
  solution: `Legyen a megtett út $x$ km. A két viteldíj egyenlősége:
$$900 + 380x = 1500 + 320x$$
$$380x - 320x = 1500 - 900$$
$$60x = 600 \\implies x = \\mathbf{10}\\text{ km}.$$

Ellenőrzés: $900 + 3800 = 4700$ Ft és $1500 + 3200 = 4700$ Ft.

*A 15 km akkor jön ki, ha a két alapdíj különbségét (600 Ft) hibásan 40-nel osztjuk, vagy a kilométerdíjak különbségét elnézzük.*`
},
{
  id: 'G8-H-A-08',
  slotId: 'H-A-08',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Gyümölcsturmix — tápértéktáblázat',
  difficulty: 3,
  scenario: 'Egy mangós gyümölcsturmix palackján a tápértékadatok **100 ml** italra vonatkoznak. A palack nettó űrtartalma **360 ml**.',
  question: 'Hány gramm szénhidrátot tartalmaz egy teljes palack gyümölcsturmix?',
  visual: {
    type: 'table',
    caption: 'Tápérték 100 ml termékben',
    headers: ['Tápanyag', 'Mennyiség / 100 ml'],
    rows: [
      ['Energia', '56 kcal'],
      ['Szénhidrát', '11,5 g'],
      ['Fehérje', '1,8 g'],
      ['Rost', '0,9 g']
    ]
  },
  options: ['34,5 g', '40,2 g', '41,4 g', '46,0 g'],
  answer: '41,4 g',
  keywords: ['arányszámítás', 'táblázat', 'egyenes arányosság'],
  solution: `A 360 ml a 100 ml-nek $\\dfrac{360}{100} = 3{,}6$-szorosa.

A szénhidráttartalom egy teljes palackban:
$$11{,}5 \\cdot 3{,}6 = 11{,}5 \\cdot 3 + 11{,}5 \\cdot 0{,}6 = 34{,}5 + 6{,}9 = \\mathbf{41{,}4}\\text{ g}.$$

*A 34,5 g csak 300 ml-re vonatkozik — lemaradt a maradék 60 ml szénhidráttartalma.*`
},
{
  id: 'G8-H-A-09',
  slotId: 'H-A-09',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.4',
  thinkingSub: '2.2',
  title: 'Átlagsebesség és menetidő',
  difficulty: 4,
  scenario: 'A táblázat azt mutatja, hogy két város közötti útvonalat különböző állandó átlagsebességekkel mennyi idő alatt tesz meg egy jármű.',
  question: 'Mekkora átlagsebességgel kell haladni ahhoz, hogy az út pontosan **2,5 óra** alatt meglegyen?',
  visual: {
    type: 'table',
    caption: 'Menetidő a sebesség függvényében',
    headers: ['Átlagsebesség (km/h)', '40', '60', '90', '?'],
    rows: [
      ['Menetidő (óra)', '4,5', '3', '2', '2,5']
    ]
  },
  options: ['70 km/h', '72 km/h', '75 km/h', '80 km/h'],
  answer: '72 km/h',
  keywords: ['fordított arányosság', 'sebesség', 'változók közötti kapcsolat'],
  solution: `A sebesség és a menetidő **fordítottan arányos**, szorzatuk állandó (a megtett út hossza):
$$s = 40 \\cdot 4{,}5 = 60 \\cdot 3 = 90 \\cdot 2 = 180\\text{ km}.$$

2,5 órás menetidőhöz szükséges átlagsebesség:
$$v = \\frac{180}{2{,}5} = \\frac{360}{5} = \\mathbf{72}\\text{ km/h}.$$

*A 75 km/h a 60 és 90 km/h számtani közepe — fordított arányosságnál azonban nem vehető egyszerű átlag, a szorzatnak kell állandónak maradnia.*`
},
{
  id: 'G8-H-A-10',
  slotId: 'H-A-10',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.1',
  thinkingSub: '2.2',
  title: 'Élesztőtenyészet — növekedési szabály',
  difficulty: 4,
  scenario: 'Egy laboratóriumban óránként feljegyzik egy élesztőtenyészet sejtszámát. A sejtszám minden órában **megkétszereződik**, majd az óra végén **100 sejtet** kivesznek vizsgálatra. Az első négy mérés eredménye látható az ábrán.',
  question: 'Mennyi lesz a következő (5.) mérés eredménye?',
  visual: {
    type: 'sequence',
    elements: [300, 500, 900, 1700, '?']
  },
  options: ['2500', '3300', '3400', '3500'],
  answer: '3300',
  keywords: ['sorozat', 'rekurzív szabály', 'szabálykövetés'],
  solution: `A képzési szabály: minden következő elem $a_{n+1} = 2 \\cdot a_n - 100$.

Ellenőrzés: $2 \\cdot 300 - 100 = 500$, $2 \\cdot 500 - 100 = 900$, $2 \\cdot 900 - 100 = 1700$.

Az 5. elem:
$$a_5 = 2 \\cdot 1700 - 100 = 3400 - 100 = \\mathbf{3300}.$$

*A 3400-nál elfelejtettük levonni a 100 kivett sejtet; a 2500 pedig akkor jön ki, ha az előző növekményt (+800) adjuk hozzá megduplázás helyett.*`
},
{
  id: 'G8-H-A-11',
  slotId: 'H-A-11',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.3',
  title: 'Gondoltam egy számot — egyenlet',
  difficulty: 4,
  scenario: 'Dávid gondolt egy számra. A szám háromszorosából levont 7-et, majd az eredményt elosztotta 2-vel. Így pontosan ugyanannyit kapott, mintha az eredeti számhoz 4-et adott volna.',
  question: 'Melyik számra gondolt Dávid?',
  visual: {
    type: 'formula',
    formula: '(3x − 7) : 2 = x + 4',
    variables: [
      {
        name: 'x',
        desc: 'a gondolt szám'
      }
    ]
  },
  options: ['11', '15', '17', '19'],
  answer: '15',
  keywords: ['elsőfokú egyenlet', 'egyenletmegoldás'],
  solution: `Szorozzuk meg az egyenlet mindkét oldalát 2-vel:
$$3x - 7 = 2 \\cdot (x + 4)$$
$$3x - 7 = 2x + 8$$
$$x = 8 + 7 = \\mathbf{15}.$$

Ellenőrzés: $(3 \\cdot 15 - 7) : 2 = 38 : 2 = 19$, és $15 + 4 = 19$.

*A 11 akkor jön ki, ha a jobb oldalon csak az $x$-et szorozzuk 2-vel ($2x + 4$), a 4-et pedig elfelejtjük megszorozni.*`
},
{
  id: 'G8-H-A-12',
  slotId: 'H-A-12',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.1',
  title: 'Csillagvizsgáló napórája — időeltérés',
  difficulty: 5,
  scenario: 'Egy csillagvizsgáló udvarán álló napóra által mutatott idő az év során eltér a hivatalos pontos időtől. A vonaldiagram megmutatja, hogy az egyes hónapok közepén hány perccel mutat többet (+) vagy kevesebbet (−) a napóra a pontos időnél.',
  question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
  visual: {
    type: 'lineChart',
    xLabel: 'Hónap',
    yLabel: 'Eltérés (perc)',
    yMin: -15,
    yMax: 20,
    series: [
      {
        name: 'Eltérés',
        color: '#0891b2',
        points: [
          {
            x: 'jan.',
            y: -8
          },
          {
            x: 'febr.',
            y: -14
          },
          {
            x: 'márc.',
            y: -9
          },
          {
            x: 'ápr.',
            y: 0
          },
          {
            x: 'máj.',
            y: 4
          },
          {
            x: 'jún.',
            y: 0
          },
          {
            x: 'júl.',
            y: -5
          },
          {
            x: 'aug.',
            y: -4
          },
          {
            x: 'szept.',
            y: 5
          },
          {
            x: 'okt.',
            y: 14
          },
          {
            x: 'nov.',
            y: 15
          },
          {
            x: 'dec.',
            y: 4
          }
        ]
      }
    ]
  },
  options: [
    'A napóra az év során egyszer sem mutatja a pontos időt.',
    'Februárban tér el a legkisebb mértékben a pontos időtől.',
    'Novemberben 15 perccel többet mutat a pontos időnél, és ekkor a legnagyobb az eltérés.',
    'Júliusban és augusztusban többet mutat a pontos időnél.'
  ],
  answer: 'Novemberben 15 perccel többet mutat a pontos időnél, és ekkor a legnagyobb az eltérés.',
  keywords: ['vonaldiagram', 'adatértelmezés', 'negatív számok'],
  solution: `Vizsgáljuk meg az egyes állításokat a grafikonról:
- Áprilisban és júniusban az eltérés $0$ perc, tehát mutatja a pontos időt (az 1. állítás hamis).
- Februárban az eltérés $-14$ perc, ami nagy eltérés, nem a legkisebb — a legkisebb érték és a legkisebb eltérés nem ugyanaz! (A 2. állítás hamis.)
- Júliusban ($-5$ perc) és augusztusban ($-4$ perc) a görbe a $0$ alatt van, tehát kevesebbet mutat (a 4. állítás hamis).
- **Novemberben** az eltérés $+15$ perc, amelynek abszolút értéke ($15$) nagyobb a februári $|-14| = 14$-nél is, így **ez az állítás igaz**.`
},
{
  id: 'G8-H-A-13',
  slotId: 'H-A-13',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.2',
  title: 'Egyenes egyenlete a grafikonról',
  difficulty: 5,
  scenario: 'Az ábrán egy lineáris függvény grafikonja látható. Az egyenes pontosan áthalad az $A(0; 5)$ és a $B(4; -1)$ rácspontokon.',
  question: 'Melyik hozzárendelési szabály tartozik ehhez a grafikonhoz?',
  visual: {
    type: 'coordinateGrid',
    xMin: -2,
    xMax: 6,
    yMin: -3,
    yMax: 6,
    points: [
      {
        label: 'A',
        x: 0,
        y: 5,
        color: '#2563eb'
      },
      {
        label: 'B',
        x: 4,
        y: -1,
        color: '#2563eb'
      }
    ],
    lines: [
      {
        x1: -1,
        y1: 6.5,
        x2: 5.5,
        y2: -3.25,
        color: '#2563eb'
      }
    ]
  },
  options: ['y = −1,5x + 5', 'y = 1,5x + 5', 'y = −2x + 5', 'y = −1,5x − 1'],
  answer: 'y = −1,5x + 5',
  keywords: ['lineáris függvény', 'meredekség', 'tengelymetszet'],
  solution: `Az $y = ax + b$ egyenletben $b$ az $y$-tengelymetszet: mivel az egyenes átmegy az $A(0; 5)$ ponton, $b = 5$.

A meredekség a két pontból:
$$a = \\frac{y_B - y_A}{x_B - x_A} = \\frac{-1 - 5}{4 - 0} = \\frac{-6}{4} = -1{,}5.$$

Így a hozzárendelési szabály: **$y = -1{,}5x + 5$**.

*A $+1{,}5$ meredekség emelkedő egyenest adna, pedig a grafikon jobbra haladva csökken.*`
},
{
  id: 'G8-H-A-14',
  slotId: 'H-A-14',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Könyvesbolt forgalma — százalékláb',
  difficulty: 4,
  scenario: 'Az oszlopdiagram egy kis könyvesbolt négy őszi-téli hónapban eladott könyveinek darabszámát mutatja.',
  question: 'Hány százalékkal nőtt az eladott könyvek száma **októberről decemberre**?',
  visual: {
    type: 'barChart',
    xLabel: 'Hónap',
    yLabel: 'Eladott könyvek (db)',
    yMin: 0,
    yMax: 260,
    bars: [
      {
        label: 'Szept.',
        value: 120,
        color: '#94a3b8'
      },
      {
        label: 'Okt.',
        value: 150,
        color: '#2563eb'
      },
      {
        label: 'Nov.',
        value: 180,
        color: '#94a3b8'
      },
      {
        label: 'Dec.',
        value: 240,
        color: '#16a34a'
      }
    ]
  },
  options: ['37,5%', '60%', '90%', '160%'],
  answer: '60%',
  keywords: ['százalékláb', 'százalékos növekedés', 'oszlopdiagram'],
  solution: `Az októberi eladás $150$ db (ez a $100\\%$, az alap), a decemberi $240$ db.

A növekedés: $240 - 150 = 90$ db.

Százalékban az októberi alapra vetítve:
$$\\frac{90}{150} \\cdot 100\\% = 0{,}6 \\cdot 100\\% = \\mathbf{60\\%}.$$

*A 37,5% akkor jön ki, ha a 90-et a decemberi 240-hez viszonyítjuk ($90 : 240$); a 160% pedig azt jelenti, hány százaléka a decemberi az októberinek (nem a növekedés).*`
},
{
  id: 'G8-H-A-15',
  slotId: 'H-A-15',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.1',
  thinkingSub: '2.3',
  title: 'Trapéz alakú telek — képlet átrendezése',
  difficulty: 5,
  scenario: 'Egy trapéz alakú építési telek területe **168 m²**, a két párhuzamos oldala közötti távolság (magassága) **12 m**, az egyik párhuzamos oldala pedig **11 m** hosszú.',
  question: 'Milyen hosszú a telek másik párhuzamos oldala ($c$)?',
  visual: {
    type: 'formula',
    formula: 'T = (a + c) · m / 2',
    variables: [
      {
        name: 'T',
        desc: 'terület = 168 m²'
      },
      {
        name: 'a',
        desc: 'egyik alap = 11 m'
      },
      {
        name: 'm',
        desc: 'magasság = 12 m'
      }
    ]
  },
  options: ['3 m', '17 m', '25 m', '28 m'],
  answer: '17 m',
  keywords: ['képlet átrendezése', 'trapéz területe', 'egyenlet'],
  solution: `Rendezzük át a területképletet $c$-re:
$$2T = (a + c) \\cdot m \\implies a + c = \\frac{2T}{m} \\implies c = \\frac{2T}{m} - a.$$

Behelyettesítve:
$$c = \\frac{2 \\cdot 168}{12} - 11 = \\frac{336}{12} - 11 = 28 - 11 = \\mathbf{17}\\text{ m}.$$

*A 3 m akkor jön ki, ha elfelejtjük 2-vel megszorozni a területet ($168 : 12 - 11 = 3$); a 28 m pedig a két párhuzamos oldal összege.*`
},
{
  id: 'G8-H-A-16',
  slotId: 'H-A-16',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.4',
  title: 'Áremelés, majd akció — nettó változás',
  difficulty: 5,
  scenario: 'Egy sportboltban egy kerékpár árát tavasszal **20%-kal megemelték**, majd ősszel a megemelt árat **25%-kal csökkentették**.',
  question: 'Hogyan változott a kerékpár őszi ára az eredeti (tavaszi emelés előtti) árához képest?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Tavaszi változás',
        formula: 'eredeti ár · 1,20',
        result: '+20%'
      },
      {
        label: 'Őszi változás',
        formula: 'új ár · 0,75',
        result: '−25%'
      }
    ]
  },
  options: ['10%-kal csökkent', '5%-kal csökkent', 'Változatlan maradt', '5%-kal nőtt'],
  answer: '10%-kal csökkent',
  keywords: ['százalékos változás', 'egymás utáni százalék'],
  solution: `Legyen az eredeti ár $A$. A tavaszi 20%-os emelés után az ár $1{,}2 \\cdot A$.

Az őszi 25%-os csökkentés után ennek $75\\%$-a marad:
$$1{,}2 \\cdot A \\cdot 0{,}75 = 0{,}9 \\cdot A.$$

Mivel az új ár az eredeti $90\\%$-a, a végső ár **10%-kal csökkent**.

*Az 5%-os csökkenés tipikus csapda ($+20\\% - 25\\% = -5\\%$), mert a két százalékszámításnak más az alapja.*`
},
{
  id: 'G8-H-A-17',
  slotId: 'H-A-17',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Takarékszámla — kamatos kamat',
  difficulty: 5,
  scenario: 'Bálint **200 000 Ft**-ot helyez el egy takarékszámlán **évi 5%-os kamatos kamatra** (a kamatot minden év végén hozzáírják a tőkéhez, és a következő évben már az is kamatozik).',
  question: 'Mennyi pénz lesz Bálint számláján pontosan **2 év** múlva?',
  visual: {
    type: 'formula',
    formula: 'Tₙ = T₀ · (1 + p/100)ⁿ',
    variables: [
      {
        name: 'T₀',
        desc: 'kezdőtőke = 200 000 Ft'
      },
      {
        name: 'p',
        desc: 'éves kamatláb = 5%'
      },
      {
        name: 'n',
        desc: 'futamidő = 2 év'
      }
    ]
  },
  options: ['210 000 Ft', '220 000 Ft', '220 500 Ft', '225 000 Ft'],
  answer: '220 500 Ft',
  keywords: ['kamatos kamat', 'százalékszámítás', 'hatványozás'],
  solution: `1. év végén: $200\\,000 \\cdot 1{,}05 = 210\\,000$ Ft.

2. év végén a megnövelt összeg kamatozik tovább 5%-kal:
$$T_2 = 200\\,000 \\cdot 1{,}05^2 = 210\\,000 \\cdot 1{,}05 = \\mathbf{220\\,500}\\text{ Ft}.$$

*A 220 000 Ft egyszerű kamatozással jönne ki (mindkét évben csak az eredeti 200 000 Ft után számolt 10 000 Ft kamat), a 220 500 Ft-ban a +500 Ft a kamat kamata.*`
},
{
  id: 'G8-H-A-18',
  slotId: 'H-A-18',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.1',
  thinkingSub: '2.4',
  title: 'Fahrenheit és Celsius — téli fagy',
  difficulty: 6,
  scenario: 'A hőmérséklet Fahrenheit- ($F$) és Celsius-fok ($C$) közötti átváltását az $F = 1{,}8 \\cdot C + 32$ képlet adja meg. Egy kanadai meteorológiai állomáson télen **−4 °F**-ot mértek.',
  question: 'Hány Celsius-foknak felel meg a **−4 °F**?',
  visual: {
    type: 'formula',
    formula: 'F = 1,8 · C + 32',
    variables: [
      {
        name: 'F',
        desc: 'hőmérséklet Fahrenheit-fokban (−4 °F)'
      },
      {
        name: 'C',
        desc: 'hőmérséklet Celsius-fokban'
      }
    ]
  },
  options: ['−20 °C', '−15,6 °C', '15,6 °C', '−36 °C'],
  answer: '−20 °C',
  keywords: ['képlet átrendezése', 'negatív számok', 'egyenlet'],
  solution: `Helyettesítsük be az $F = -4$ értéket és rendezzük $C$-re:
$$-4 = 1{,}8 \\cdot C + 32$$
$$-4 - 32 = 1{,}8 \\cdot C$$
$$-36 = 1{,}8 \\cdot C \\implies C = \\frac{-36}{1{,}8} = \\mathbf{-20}\\,^\\circ\\text{C}.$$

*A −15,6 °C akkor jön ki, ha a 32-ből kivonjuk a 4-et ($28 : 1{,}8$) ahelyett, hogy $-4 - 32 = -36$-ot számolnánk.*`
},
{
  id: 'G8-H-A-19',
  slotId: 'H-A-19',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Laptop ára — mennyi az ÁFA?',
  difficulty: 5,
  scenario: 'Egy laptop bruttó (27% ÁFÁ-t tartalmazó) eladási ára **254 000 Ft**. A bruttó árat úgy kapjuk, hogy a nettó árat megnöveljük a 27%-ával.',
  question: 'Hány forint **ÁFA-t** tartalmaz a laptop ára?',
  visual: {
    type: 'formula',
    formula: 'Bruttó ár = Nettó ár · 1,27',
    variables: [
      {
        name: 'Bruttó ár',
        desc: '254 000 Ft (127%)'
      },
      {
        name: 'ÁFA',
        desc: 'Bruttó ár − Nettó ár'
      }
    ]
  },
  options: ['54 000 Ft', '68 580 Ft', '185 420 Ft', '200 000 Ft'],
  answer: '54 000 Ft',
  keywords: ['százalékalap', 'ÁFA', 'bruttó és nettó ár'],
  solution: `A bruttó ár a nettó ár $127\\%$-a, így a nettó ár:
$$\\text{Nettó ár} = 254\\,000 : 1{,}27 = 200\\,000\\text{ Ft}.$$

Az ÁFA összege a bruttó és a nettó ár különbsége:
$$\\text{ÁFA} = 254\\,000 - 200\\,000 = \\mathbf{54\\,000}\\text{ Ft}.$$

*A 68 580 Ft a legtipikusabb hiba: a bruttó ár 27%-át ($254\\,000 \\cdot 0{,}27$) számolja ki, holott a 27% a nettó árra vetül. A 200 000 Ft maga a nettó ár.*`
},
{
  id: 'G8-H-A-20',
  slotId: 'H-A-20',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.4',
  title: 'Nyereség arányos szétosztása',
  difficulty: 6,
  scenario: 'Három barát — Bence, Csaba és Dóra — egy kis grafikai projektbe **2 : 3 : 5** arányban fektetett munkát, ezért a nyereséget is ebben az arányban osztják el. Az elszámoláskor kiderült, hogy **Dóra 180 000 Ft-tal többet kapott, mint Bence**.',
  question: 'Mennyi volt a teljes szétosztott nyereség?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Bence (2 rész)',
        value: 2,
        color: '#2563eb'
      },
      {
        label: 'Csaba (3 rész)',
        value: 3,
        color: '#f59e0b'
      },
      {
        label: 'Dóra (5 rész)',
        value: 5,
        color: '#16a34a'
      }
    ]
  },
  options: ['360 000 Ft', '540 000 Ft', '600 000 Ft', '900 000 Ft'],
  answer: '600 000 Ft',
  keywords: ['arányos osztás', 'arányszámítás', 'különbség'],
  solution: `Dóra 5 részt, Bence 2 részt kapott, a különbségük $5 - 2 = 3$ rész.

Ez a 3 rész felel meg $180\\,000$ Ft-nak, így 1 rész értéke:
$$180\\,000 : 3 = 60\\,000\\text{ Ft}.$$

Az összes nyereség $2 + 3 + 5 = 10$ rész:
$$10 \\cdot 60\\,000 = \\mathbf{600\\,000}\\text{ Ft}.$$

*A 360 000 Ft akkor jön ki, ha a 180 000 Ft-ot Dóra teljes részének (5 rész = 50%) hisszük, nem a különbségnek.*`
},
{
  id: 'G8-H-A-21',
  slotId: 'H-A-21',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Festékkeverés — teljes mennyiség',
  difficulty: 3,
  scenario: 'Egy szobafestő világoskék falfestéket kever úgy, hogy **3 rész kék** festékhez **5 rész fehér** festéket önt. A munkához **4,2 liter** kék festéket használ fel.',
  question: 'Hány liter **világoskék** festéket kap összesen?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék festék',
        formula: '3 rész',
        result: '4,2 L'
      },
      {
        label: 'Fehér festék',
        formula: '5 rész',
        result: '? L'
      }
    ]
  },
  options: ['7 liter', '8,4 liter', '11,2 liter', '12,6 liter'],
  answer: '11,2 liter',
  keywords: ['arányszámítás', 'keverési arány'],
  solution: `A 3 rész kék festék $4{,}2$ liter, tehát 1 rész:
$$4{,}2 : 3 = 1{,}4\\text{ liter}.$$

A kész világoskék festék összesen $3 + 5 = 8$ részből áll:
$$8 \\cdot 1{,}4 = \\mathbf{11{,}2}\\text{ liter}.$$

*A 7 liter csak a hozzáöntött fehér festék mennyisége ($5 \\cdot 1{,}4 = 7$ L), de a kérdés a teljes keverék mennyiségére irányult.*`
},
{
  id: 'G8-H-A-22',
  slotId: 'H-A-22',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Két turistatérkép méretaránya',
  difficulty: 4,
  scenario: 'Egy **1 : 25 000** méretarányú turistatérképen két kilátó távolsága légvonalban **12 cm**. Ugyanezt a területet egy **1 : 60 000** méretarányú, áttekintőbb térképen is megnézzük.',
  question: 'Hány centiméterre van egymástól a két kilátó az **1 : 60 000** méretarányú térképen?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Részletes térkép',
        formula: '1 : 25 000',
        result: '12 cm'
      },
      {
        label: 'Áttekintő térkép',
        formula: '1 : 60 000',
        result: '? cm'
      }
    ]
  },
  options: ['4,8 cm', '5 cm', '6 cm', '28,8 cm'],
  answer: '5 cm',
  keywords: ['méretarány', 'fordított arányosság', 'térkép'],
  solution: `Először számoljuk ki a két kilátó valódi távolságát:
$$12 \\cdot 25\\,000 = 300\\,000\\text{ cm} = 3\\text{ km}.$$

Az $1 : 60\\,000$-es térképen ez:
$$300\\,000 : 60\\,000 = \\mathbf{5}\\text{ cm}.$$

*A 28,8 cm akkor jön ki, ha egyenes arányossággal számolunk ($12 \\cdot 60\\,000 : 25\\,000$), pedig a nagyobb nevezőjű méretarány kisebb rajzot jelent.*`
},
{
  id: 'G8-H-A-23',
  slotId: 'H-A-23',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.4',
  title: 'Uszodabérlet vagy napijegy?',
  difficulty: 6,
  scenario: 'Egy uszodában a napijegy **1 800 Ft**, amely tartalmazza az öltözőszekrény használatát is. A havi bérlet **13 500 Ft**-ba kerül, viszont bérlettel minden belépéskor **350 Ft** szekrénydíjat külön kell fizetni.',
  question: 'Legalább hány alkalommal kell uszodába menni egy hónapban ahhoz, hogy a bérlet **olcsóbb** legyen a napijegyeknél?',
  visual: {
    type: 'table',
    caption: 'Uszodai díjszabás',
    headers: ['Jegy típusa', 'Havi alapdíj', 'Belépésenkénti díj'],
    rows: [
      ['Napijegy', '0 Ft', '1 800 Ft'],
      ['Havi bérlet', '13 500 Ft', '350 Ft (szekrény)']
    ]
  },
  options: ['8 alkalom', '9 alkalom', '10 alkalom', '11 alkalom'],
  answer: '10 alkalom',
  keywords: ['egyenlőtlenség', 'felfelé kerekítés', 'lineáris összefüggés'],
  solution: `Legyen a havi látogatások száma $n$. A bérlet akkor olcsóbb, ha:
$$13\\,500 + 350n < 1800n$$
$$13\\,500 < 1450n$$
$$n > \\frac{13\\,500}{1450} \\approx 9{,}31.$$

Mivel $n$ csak egész szám lehet, legalább **10 alkalommal** kell menni (9 alkalomnál a bérlet $16\\,650$ Ft, a napijegyek $16\\,200$ Ft; 10 alkalomnál a bérlet $17\\,000$ Ft, a napijegyek $18\\,000$ Ft).

*A 8 alkalom akkor jön ki, ha elfelejtjük a 350 Ft-os szekrénydíjat ($13\\,500 : 1800 = 7{,}5 \\to 8$).*`
},
{
  id: 'G8-H-A-24',
  slotId: 'H-A-24',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Szabadtéri színház — nézőtér férőhelye',
  difficulty: 6,
  scenario: 'Egy szabadtéri színház nézőterén **12 sor** található. Az 1. sorban **14 szék** áll, és minden következő sorban **2 székkel több**, mint az előzőben (14, 16, 18, ...).',
  question: 'Hány néző fér el összesen a 12 soros nézőtéren?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 14
      },
      {
        label: '2. sor',
        count: 16
      },
      {
        label: '3. sor',
        count: 18
      }
    ]
  },
  options: ['288 fő', '300 fő', '312 fő', '324 fő'],
  answer: '300 fő',
  keywords: ['sorozat összege', 'számtani sorozat', 'Gauss-módszer'],
  solution: `A 12. (utolsó) sorban lévő székek száma:
$$a_{12} = 14 + 11 \\cdot 2 = 36\\text{ szék}.$$

A sorok párba állíthatók (1. és 12., 2. és 11., ...): minden párban $14 + 36 = 50$ szék van, és összesen $12 : 2 = 6$ pár van:
$$S_{12} = \\frac{14 + 36}{2} \\cdot 12 = 25 \\cdot 12 = \\mathbf{300}\\text{ fő}.$$

*A 312 fő akkor jön ki, ha a 12. sort tévesen $14 + 12 \\cdot 2 = 38$-nak számoljuk ($11$ lépés helyett $12$-t adunk hozzá).*`
},
{
  id: 'G8-H-A-25',
  slotId: 'H-A-25',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.2',
  thinkingSub: '2.4',
  title: 'Két gyertya égése — mikor lesznek egyformák?',
  difficulty: 7,
  scenario: 'Két különböző gyertyát egyszerre gyújtanak meg. A vonaldiagram az első 3 óra során mutatja a magasságuk csökkenését; mindkét gyertya egyenletesen ég tovább a teljes elégésig.',
  question: 'Hány óra elteltével lesz a két gyertya **pontosan egyforma magas**, és milyen magasak lesznek ekkor?',
  visual: {
    type: 'lineChart',
    xLabel: 'Eltelt idő (óra)',
    yLabel: 'Magasság (cm)',
    yMin: 0,
    yMax: 25,
    series: [
      {
        name: 'A gyertya',
        color: '#2563eb',
        points: [
          {
            x: '0 ó',
            y: 24
          },
          {
            x: '1 ó',
            y: 21
          },
          {
            x: '2 ó',
            y: 18
          },
          {
            x: '3 ó',
            y: 15
          }
        ]
      },
      {
        name: 'B gyertya',
        color: '#f59e0b',
        points: [
          {
            x: '0 ó',
            y: 18
          },
          {
            x: '1 ó',
            y: 16.5
          },
          {
            x: '2 ó',
            y: 15
          },
          {
            x: '3 ó',
            y: 13.5
          }
        ]
      }
    ]
  },
  options: [
    '4 óra múlva, 12 cm magasan',
    '4 óra múlva, 10 cm magasan',
    '5 óra múlva, 9 cm magasan',
    '3,5 óra múlva, 13,5 cm magasan'
  ],
  answer: '4 óra múlva, 12 cm magasan',
  keywords: ['lineáris függvény', 'metszéspont', 'grafikon folytatása', 'egyenlet'],
  solution: `Olvassuk le a grafikonról a két gyertya kezdőmagasságát és óránkénti fogyását:
- **A gyertya:** $24$ cm-ről indul, óránként $3$ cm-t fogy $\\implies h_A(t) = 24 - 3t$.
- **B gyertya:** $18$ cm-ről indul, 2 óra alatt $3$ cm-t, tehát óránként $1{,}5$ cm-t fogy $\\implies h_B(t) = 18 - 1{,}5t$.

Egyenlőségük feltétele:
$$24 - 3t = 18 - 1{,}5t$$
$$6 = 1{,}5t \\implies t = \\mathbf{4}\\text{ óra}.$$

Ekkor a közös magasság:
$$h_A(4) = 24 - 3 \\cdot 4 = \\mathbf{12}\\text{ cm} \\quad (h_B(4) = 18 - 6 = 12\\text{ cm}).$$

*Az 5 óra / 9 cm akkor jön ki, ha a B gyertya fogyását 2 cm/órának olvassuk le.*`
},
{
  id: 'G8-H-A-26',
  slotId: 'H-A-26',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Futóedzés heti távja',
  difficulty: 4,
  scenario: 'Márk félmaratonra készül. Az **1. héten 12 km**-t fut, majd minden következő héten pontosan **2,5 km-rel többet**, mint az előző héten.',
  question: 'Hányadik héten fut először pontosan **42 km**-t?',
  visual: {
    type: 'table',
    caption: 'Márk edzésterve',
    headers: ['Hét', '1. hét', '2. hét', '3. hét', '…', 'n. hét'],
    rows: [
      ['Táv (km)', '12', '14,5', '17', '…', '42']
    ]
  },
  options: ['12. héten', '13. héten', '14. héten', '17. héten'],
  answer: '13. héten',
  keywords: ['számtani sorozat', 'elem sorszáma', 'egyenlet'],
  solution: `A heti távok számtani sorozatot alkotnak: $a_1 = 12$ és $d = 2{,}5$.

Az $n$-edik hét távja:
$$a_n = 12 + (n - 1) \\cdot 2{,}5 = 42$$

Rendezzük az egyenletet:
$$(n - 1) \\cdot 2{,}5 = 42 - 12 = 30$$
$$n - 1 = 30 : 2{,}5 = 12 \\implies n = \\mathbf{13}.$$

*A „12. héten” a leggyakoribb csapda: a 30 : 2,5 = 12 csak az emelések száma, ehhez hozzá kell adni az 1. hetet is.*`
},
{
  id: 'G8-H-A-27',
  slotId: 'H-A-27',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Kerti lépcső díszkövei',
  difficulty: 5,
  scenario: 'Egy teraszhoz **12 fokú** kerti lépcső készül. A legfelső (1.) lépcsőfokhoz **6 db** díszkő kell, és minden lejjebb lévő fokhoz **4 db-bal több**, mint a felette lévőhöz.',
  question: 'Összesen hány díszkőre van szükség a 12 lépcsőfokhoz?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. fok',
        count: 6
      },
      {
        label: '2. fok',
        count: 10
      },
      {
        label: '3. fok',
        count: 14
      }
    ]
  },
  options: ['50 db', '312 db', '336 db', '360 db'],
  answer: '336 db',
  keywords: ['számtani sorozat', 'sorozat összege', 'Gauss-módszer'],
  solution: `Az első elem $a_1 = 6$, a különbség $d = 4$, a fokok száma $n = 12$.

Először számoljuk ki a 12. fokhoz szükséges díszkövek számát:
$$a_{12} = 6 + 11 \\cdot 4 = 6 + 44 = 50\\text{ db}.$$

A 12 fok összes díszköve (párosítással / összegképlettel):
$$S_{12} = \\frac{(a_1 + a_{12}) \\cdot 12}{2} = \\frac{(6 + 50) \\cdot 12}{2} = 56 \\cdot 6 = \\mathbf{336}\\text{ db}.$$

*Az 50 db csak az utolsó lépcsőfok darabszáma, a 360 db pedig akkor jön ki, ha az utolsó fokot tévesen $6 + 12 \\cdot 4 = 54$-nek számoljuk.*`
},
{
  id: 'G8-H-A-28',
  slotId: 'H-A-28',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.1',
  thinkingSub: '2.2',
  title: 'Pattogó gumilabda',
  difficulty: 4,
  scenario: 'Egy gumilabdát **250 cm** magasságból ejtenek le. A labda minden pattanás után pontosan az előző magasság **60%-ára** pattan vissza.',
  question: 'Milyen magasra pattan a labda a **3. pattanás** után?',
  visual: {
    type: 'table',
    caption: 'A labda pattanási magasságai',
    headers: ['Pattanás', 'Kezdeti', '1. pattanás', '2. pattanás', '3. pattanás'],
    rows: [
      ['Magasság (cm)', '250', '150', '90', '?']
    ]
  },
  options: ['30 cm', '54 cm', '60 cm', '90 cm'],
  answer: '54 cm',
  keywords: ['mértani sorozat', 'szabálykövetés', 'százalék'],
  solution: `Minden pattanásnál $0{,}6$-tal szorozzuk az előző magasságot:
- 1. pattanás után: $250 \\cdot 0{,}6 = 150\\text{ cm}$,
- 2. pattanás után: $150 \\cdot 0{,}6 = 90\\text{ cm}$,
- 3. pattanás után: $90 \\cdot 0{,}6 = \\mathbf{54}\\text{ cm}$.

*A 30 cm akkor adódna, ha a 2. pattanás különbségét ($150 - 90 = 60$) vonnánk ki újra a 90-ből — de itt nem állandó a különbség, hanem az arány.*`
},
{
  id: 'G8-H-A-29',
  slotId: 'H-A-29',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Két mobil díjcsomag összehasonlítása',
  difficulty: 5,
  scenario: 'Egy mobilszolgáltató két havi díjcsomagot kínál: az **Alap** csomag havi alapdíja **2400 Ft**, a hívásdíj **18 Ft/perc**; a **Prémium** csomag havi alapdíja **3900 Ft**, a hívásdíj pedig **12 Ft/perc**.',
  question: 'Hány perc beszélgetés esetén kerül pontosan ugyanannyiba a két díjcsomag egy hónapban?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Alap csomag',
        formula: '2400 + 18 · p'
      },
      {
        label: 'Prémium csomag',
        formula: '3900 + 12 · p'
      }
    ]
  },
  options: ['150 perc', '200 perc', '250 perc', '300 perc'],
  answer: '250 perc',
  keywords: ['lineáris függvény', 'metszéspont', 'egyenlet'],
  solution: `Jelölje $p$ a lebeszélt percek számát! A két csomag költsége akkor egyenlő, ha:
$$2400 + 18 \\cdot p = 3900 + 12 \\cdot p$$

Rendezzük az egyenletet:
$$18p - 12p = 3900 - 2400$$
$$6p = 1500 \\implies p = 1500 : 6 = \\mathbf{250}\\text{ perc}.$$

Ellenőrzés: $2400 + 18 \\cdot 250 = 6900$ Ft, és $3900 + 12 \\cdot 250 = 6900$ Ft.

*A 200 perc vagy 300 perc becslésből eredő hiba; az alapdíjak különbségét (1500 Ft) kell elosztani a percdíjak különbségével (6 Ft/perc).*`
},
{
  id: 'G8-H-A-30',
  slotId: 'H-A-30',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.3',
  title: 'Késedelmi pótlék képlettel',
  difficulty: 7,
  scenario: 'Egy vízszolgáltató szerződése szerint késedelmes befizetés esetén a számla **$S$** összegére **2,4%** adminisztrációs díjat, továbbá a számla összegének **5,5%**-át késedelmi pótlékként is felszámítják.',
  question: 'Melyik műveletsorral számítható ki a két pluszdíj **együttes** összege?',
  visual: {
    type: 'table',
    caption: 'Késedelmes fizetés díjai',
    headers: ['Tétel', 'Mérték'],
    rows: [
      ['Számla eredeti összege', 'S'],
      ['Adminisztrációs díj', '2,4%'],
      ['Késedelmi pótlék', '5,5%']
    ]
  },
  options: [
    'S · (2,4 + 5,5) : 100',
    '(S · 2,4 · 5,5) : 100',
    'S : (2,4 + 5,5) · 100',
    'S · (100 + 2,4 + 5,5) : 100'
  ],
  answer: 'S · (2,4 + 5,5) : 100',
  keywords: ['hozzárendelési szabály', 'százalékérték', 'kifejezés felírása'],
  solution: `Mindkét pluszdíj alapja a számla $S$ összege:
- adminisztrációs díj: $S \\cdot \\dfrac{2{,}4}{100}$,
- késedelmi pótlék: $S \\cdot \\dfrac{5{,}5}{100}$.

A kettő összege közös tényező kiemelésével:
$$S \\cdot \\frac{2{,}4}{100} + S \\cdot \\frac{5{,}5}{100} = S \\cdot \\frac{2{,}4 + 5{,}5}{100} = \\mathbf{S \\cdot (2{,}4 + 5{,}5) : 100}.$$

*A „S · (100 + 2,4 + 5,5) : 100” a teljes fizetendő számlát adná meg (az eredeti S összeggel együtt), a szorzat pedig tévesen összeszoroztatná a két százaléklábat.*`
},
{
  id: 'G8-H-A-31',
  slotId: 'H-A-31',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.2',
  title: 'Biciklis és robogós találkozása',
  difficulty: 5,
  scenario: 'Egy kerékpáros állandó **15 km/h** sebességgel indul el egy egyenes úton. Fél órával később ugyaninnen egy robogós indul utána állandó **25 km/h** sebességgel. A grafikon a megtett távolságot mutatja az indulástól eltelt idő függvényében.',
  question: 'A rajttól hány kilométerre éri utol a robogós a kerékpárost?',
  visual: {
    type: 'lineChart',
    xLabel: 'Idő (óra)',
    yLabel: 'Távolság (km)',
    yMin: 0,
    yMax: 40,
    series: [
      {
        name: 'Kerékpáros',
        color: '#2563eb',
        points: [
          {
            x: '0',
            y: 0
          },
          {
            x: '0,5',
            y: 7.5
          },
          {
            x: '1',
            y: 15
          },
          {
            x: '1,5',
            y: 22.5
          },
          {
            x: '2',
            y: 30
          }
        ]
      },
      {
        name: 'Robogós',
        color: '#ef4444',
        points: [
          {
            x: '0',
            y: 0
          },
          {
            x: '0,5',
            y: 0
          },
          {
            x: '1',
            y: 12.5
          },
          {
            x: '1,5',
            y: 25
          },
          {
            x: '2',
            y: 37.5
          }
        ]
      }
    ]
  },
  options: ['15 km', '18,75 km', '20 km', '22,5 km'],
  answer: '18,75 km',
  keywords: ['grafikon', 'metszéspont', 'egyenletes mozgás'],
  solution: `A grafikonról látszik, hogy a két vonal **1 és 1,5 óra között** metszi egymást.

Számoljuk ki pontosan a találkozás $t$ időpontját (a kerékpáros indulásától mérve):
$$15 \\cdot t = 25 \\cdot (t - 0{,}5)$$
$$15t = 25t - 12{,}5 \\implies 10t = 12{,}5 \\implies t = 1{,}25\\text{ óra}.$$

A megtett távolság ekkor:
$$s = 15 \\cdot 1{,}25 = \\mathbf{18{,}75}\\text{ km}.$$

*A 20 km csak szemmértékkel becsült érték, a 15 km és a 22,5 km pedig az 1 és 1,5 órai értékek a kerékpáros görbéjén.*`
},
{
  id: 'G8-H-A-32',
  slotId: 'H-A-32',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.1',
  title: 'Gyümölcslevek árának összetétele',
  difficulty: 5,
  scenario: 'A diagram egy-egy liter narancslé és almalé bolti árának százalékos összetételét mutatja. Egy liter narancslé bolti ára **650 Ft**, egy liter almalé bolti ára **550 Ft**.',
  question: 'Mennyivel nagyobb forintban a narancslé **Adók és haszon** része, mint az almaléé?',
  visual: {
    type: 'groupedBar',
    yLabel: 'Arány (%)',
    yMax: 60,
    categories: ['Gyümölcs + gyártás', 'Csomagolás', 'Adók és haszon'],
    series: [
      {
        name: 'Narancslé (650 Ft)',
        color: '#f59e0b',
        values: [46, 18, 36]
      },
      {
        name: 'Almalé (550 Ft)',
        color: '#16a34a',
        values: [38, 22, 40]
      }
    ]
  },
  options: ['14 Ft', '24 Ft', '36 Ft', '100 Ft'],
  answer: '14 Ft',
  keywords: ['diagram leolvasása', 'százalékérték', 'összehasonlítás'],
  solution: `Olvassuk le az „Adók és haszon” oszlopokat: a narancslénél **36%**, az almalénél **40%**.

Számoljuk ki a forintértékeket:
- Narancslé: $650 \\cdot 0{,}36 = 234\\text{ Ft}$,
- Almalé: $550 \\cdot 0{,}40 = 220\\text{ Ft}$.

A különbség:
$$234 - 220 = \\mathbf{14}\\text{ Ft}.$$

*Sokan azért tévednek, mert látják, hogy az almalénél 40% > 36%, de a két százaléknak eltérő az alapja (650 Ft és 550 Ft). A 100 Ft a teljes bolti árak különbsége.*`
},
{
  id: 'G8-H-A-33',
  slotId: 'H-A-33',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Kosárlabda büntetődobások',
  difficulty: 4,
  scenario: 'Egy kosárlabdázó a bajnokságban a büntetődobásainak **75%**-át értékesítette, ami pontosan **54** sikeres dobást jelentett.',
  question: 'Hány büntetődobást **hibázott el** összesen a bajnokságban?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Sikeres (54 db)',
        value: 75,
        color: '#16a34a'
      },
      {
        label: 'Hibázott',
        value: 25,
        color: '#ef4444'
      }
    ]
  },
  options: ['14 db', '18 db', '24 db', '72 db'],
  answer: '18 db',
  keywords: ['százalékalap', 'arány', 'kördiagram'],
  solution: `A 75% felel meg 54 dobásnak. Először számoljuk ki az összes dobás számát (százalékalap):
$$\\text{Összes dobás} = 54 : 0{,}75 = 72\\text{ db}.$$

A hibázott dobások száma a maradék 25%:
$$72 - 54 = \\mathbf{18}\\text{ db}$$
(vagy egyszerűen: a 25% pontosan a 75% harmada, tehát $54 : 3 = 18$).

*A 72 db az összes dobás száma, a 14 db pedig akkor jönne ki, ha 54-nek vennénk a 25%-át ($13{,}5 \\approx 14$).*`
},
{
  id: 'G8-H-A-34',
  slotId: 'H-A-34',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.4',
  title: 'Fotószakkör létszáma',
  difficulty: 5,
  scenario: 'Egy **24 fős** fotószakkörben jelenleg **15 fiú** és **9 lány** vesz részt. A következő héten újabb lányok csatlakoznak (fiúk nem lépnek be és nem lépnek ki).',
  question: 'Hány lánynak kell csatlakoznia, hogy a lányok aránya pontosan **50%** legyen a szakkörben?',
  visual: {
    type: 'table',
    caption: 'Jelenlegi létszám',
    headers: ['Csoport', 'Létszám'],
    rows: [
      ['Fiúk', '15 fő'],
      ['Lányok', '9 fő'],
      ['Összesen', '24 fő']
    ]
  },
  options: ['3 fő', '4 fő', '6 fő', '12 fő'],
  answer: '6 fő',
  keywords: ['egyenlet', 'százalékos arány', 'összlétszám változása'],
  solution: `Ha $x$ lány csatlakozik, akkor a lányok száma $9 + x$, az összlétszám pedig $24 + x$ lesz:
$$\\frac{9 + x}{24 + x} = 0{,}5$$

Szorozzunk $(24 + x)$-szel:
$$9 + x = 12 + 0{,}5x \\implies 0{,}5x = 3 \\implies x = \\mathbf{6}\\text{ fő}.$$

Még gyorsabb gondolatmenet: 50%-os aránynál ugyanannyi lány van, mint fiú (15 fő), tehát $15 - 9 = 6$ lány kell még.

*A „3 fő” a klasszikus csapda: 24-nek a fele 12, és $12 - 9 = 3$, de ekkor az összlétszám már 27 lenne ($12/27 \\approx 44{,}4\\% \\ne 50\\%$).*`
},
{
  id: 'G8-H-A-35',
  slotId: 'H-A-35',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.4',
  title: 'Webshop látogatottsága',
  difficulty: 5,
  scenario: 'Egy új webshopnak az első hónapban átlagosan napi **800** látogatója volt. A második hónapban ez **25%-kal** nőtt, a harmadik hónapban pedig a második hónaphoz képest további **20%-kal** emelkedett.',
  question: 'Hány százalékkal lett nagyobb a harmadik hónap látogatószáma az első hónapénál?',
  visual: {
    type: 'table',
    caption: 'Havi látogatottsági adatok',
    headers: ['Hónap', '1. hónap', '2. hónap', '3. hónap'],
    rows: [
      ['Látogatószám / változás', '800 fő', '+25% (az 1.-höz képest)', '+20% (a 2.-hoz képest)']
    ]
  },
  options: ['45%', '48%', '50%', '55%'],
  answer: '50%',
  keywords: ['egymást követő százalékos változás', 'százalékláb'],
  solution: `Számoljuk ki hónapról hónapra a napi látogatószámot:
- 2. hónap: $800 \\cdot 1{,}25 = 1000$ fő,
- 3. hónap: $1000 \\cdot 1{,}20 = 1200$ fő.

A teljes növekedés az első hónaphoz képest:
$$\\frac{1200 - 800}{800} = \\frac{400}{800} = 0{,}5 = \\mathbf{50\\%}.$$

Szorzótényezőkkel még gyorsabban: $1{,}25 \\cdot 1{,}20 = 1{,}50 \\to +50\\%$.

*A 45% a leggyakoribb tévedés ($25\\% + 20\\%$), mert a második emelés már a megnövelt (1000 fős) alapra vonatkozik.*`
},
{
  id: 'G8-H-A-36',
  slotId: 'H-A-36',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Külső SSD tárhelye',
  difficulty: 3,
  scenario: 'Egy **250 GB**-os külső SSD meghajtón jelenleg **85 GB** szabad hely maradt.',
  question: 'Hány százaléka **foglalt** a meghajtónak?',
  visual: {
    type: 'scale',
    min: 0,
    max: 250,
    step: 50,
    value: 85,
    unit: 'GB',
    label: 'Szabad tárhely (összesen 250 GB)'
  },
  options: ['34%', '64%', '66%', '75%'],
  answer: '66%',
  keywords: ['százalékláb', 'arány', 'skála'],
  solution: `Először számoljuk ki a foglalt terület nagyságát:
$$250 - 85 = 165\\text{ GB}.$$

A foglalt tárhely aránya:
$$\\frac{165}{250} = 0{,}66 = \\mathbf{66\\%}.$$

*A 34% a szabad hely aránya ($85 : 250 = 0{,}34$), nem a foglalt részé.*`
},
{
  id: 'G8-H-A-37',
  slotId: 'H-A-37',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Takarékbetét kamatos kamattal',
  difficulty: 5,
  scenario: 'Bence **120 000 Ft**-ot helyez el egy bankbetétbe, amely évi **5% kamatos kamatot** fizet (az első év végén jóváírt kamat is kamatozik a második évben).',
  question: 'Mennyi pénze lesz a betétben pontosan **2 év** múlva?',
  visual: {
    type: 'formula',
    formula: 'Tₙ = T₀ · (1 + p/100)ⁿ',
    variables: [
      {
        name: 'T₀',
        desc: 'kezdőtőke (120 000 Ft)'
      },
      {
        name: 'p',
        desc: 'éves kamatláb (5%)'
      },
      {
        name: 'n',
        desc: 'évek száma (2)'
      }
    ]
  },
  options: ['126 000 Ft', '132 000 Ft', '132 300 Ft', '135 000 Ft'],
  answer: '132 300 Ft',
  keywords: ['kamatos kamat', 'képlet alkalmazása', 'százalék'],
  solution: `Helyettesítsünk a kamatos kamat képletébe:
$$T_2 = 120\\,000 \\cdot \\left(1 + \\frac{5}{100}\\right)^2 = 120\\,000 \\cdot 1{,}05^2$$

Lépésenként:
- 1. év végén: $120\\,000 \\cdot 1{,}05 = 126\\,000\\text{ Ft}$,
- 2. év végén: $126\\,000 \\cdot 1{,}05 = \\mathbf{132\\,300}\\text{ Ft}$.

*A 132 000 Ft egyszerű kamattal jön ki ($120\\,000 + 2 \\cdot 6000$), figyelmen kívül hagyva a 6000 Ft kamatának kamatát (300 Ft).*`
},
{
  id: 'G8-H-A-38',
  slotId: 'H-A-38',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.3',
  title: 'Leárazott kerékpár eredeti ára',
  difficulty: 4,
  scenario: 'Egy sportboltban egy kerékpár árát **15%-kal csökkentették**, így az akciós ára **68 000 Ft** lett.',
  question: 'Mennyi volt a kerékpár **eredeti ára** a leárazás előtt?',
  visual: {
    type: 'table',
    caption: 'Kerékpár árcímke',
    headers: ['Adat', 'Érték'],
    rows: [
      ['Kedvezmény mértéke', '−15%'],
      ['Akciós ár', '68 000 Ft'],
      ['Eredeti ár', '?']
    ]
  },
  options: ['78 200 Ft', '79 000 Ft', '80 000 Ft', '83 000 Ft'],
  answer: '80 000 Ft',
  keywords: ['százalékalap', 'leárazás', 'egyenlet'],
  solution: `A 15%-os árcsökkentés után az akciós ár az eredeti ár $100\\% - 15\\% = 85\\%$-a.

Jelölje $x$ az eredeti árat:
$$0{,}85 \\cdot x = 68\\,000$$
$$x = 68\\,000 : 0{,}85 = \\mathbf{80\\,000}\\text{ Ft}.$$

*A 78 200 Ft a tipikus hiba: $68\\,000 \\cdot 1{,}15 = 78\\,200$, de a 15%-ot az eredeti, nagyobb árból vonták le, nem az akciósból.*`
},
{
  id: 'G8-H-A-39',
  slotId: 'H-A-39',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.3',
  thinkingSub: '2.4',
  title: 'Vissza az eredeti árra',
  difficulty: 6,
  scenario: 'Egy téli kabát árát a szezon kezdetén **25%-kal megemelték**.',
  question: 'Hány százalékkal kell csökkenteni az **új árat**, hogy pontosan visszaálljon az eredeti ár?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. lépés (áremelés)',
        formula: 'Eredeti ár → +25%'
      },
      {
        label: '2. lépés (leárazás)',
        formula: 'Új ár → −?% = Eredeti ár'
      }
    ]
  },
  options: ['15%', '20%', '25%', '30%'],
  answer: '20%',
  keywords: ['százalékláb', 'százalékalap változása', 'áremelés'],
  solution: `Válasszunk egy kényelmes eredeti árat, például **100 zed**-et (az eredmény független az eredeti ártól):
- 25%-os emelés után az új ár: $100 \\cdot 1{,}25 = 125$ zed.
- Ahhoz, hogy visszajussunk 100 zedre, **25 zeddel** kell csökkenteni a 125 zedes árat.

Ennek aránya az új árhoz képest:
$$\\frac{25}{125} = \\frac{1}{5} = 0{,}20 = \\mathbf{20\\%}.$$

*A 25% a leggyakoribb csapda: ha a 125-ből vonnánk le 25%-ot, akkor $125 \\cdot 0{,}75 = 93{,}75$-öt kapnánk, ami már kevesebb az eredeti árnál.*`
},
{
  id: 'G8-H-A-40',
  slotId: 'H-A-40',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.1',
  thinkingSub: '2.3',
  title: 'Fahrenheit átváltása Celsius-fokra',
  difficulty: 4,
  scenario: 'A Fahrenheit ($F$) és a Celsius ($C$) hőmérsékleti skála közötti összefüggést az **$F = 1{,}8 \\cdot C + 32$** képlet írja le. Egy amerikai időjárás-jelentés **68 °F**-ot mutat.',
  question: 'Hány °C-nak felel meg a 68 °F?',
  visual: {
    type: 'formula',
    formula: 'F = 1,8 · C + 32',
    variables: [
      {
        name: 'F',
        desc: 'hőmérséklet Fahrenheitben (68 °F)'
      },
      {
        name: 'C',
        desc: 'hőmérséklet Celsius-fokban (?)'
      }
    ]
  },
  options: ['18 °C', '20 °C', '36 °C', '55,6 °C'],
  answer: '20 °C',
  keywords: ['képlet átrendezése', 'egyenlet', 'hőmérséklet'],
  solution: `Helyettesítsük be $F = 68$-at a képletbe, és fejezzük ki $C$-t:
$$68 = 1{,}8 \\cdot C + 32$$

Vonjunk ki mindkét oldalból 32-t:
$$36 = 1{,}8 \\cdot C$$

Osszunk $1{,}8$-del:
$$C = 36 : 1{,}8 = \\mathbf{20}\\text{ °C}.$$

*A 36 °C esetén elmaradt az $1{,}8$-del való osztás, az 55,6 °C pedig akkor jön ki, ha kivonás helyett hozzáadtuk a 32-t ($100 : 1{,}8$).*`
},
{
  id: 'G8-H-A-41',
  slotId: 'H-A-41',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Két turistatérkép méretaránya',
  difficulty: 5,
  scenario: 'Egy **1 : 50 000** méretarányú turistatérképen két kilátó közötti távolság **12 cm**.',
  question: 'Hány centiméterre lesz ugyanaz a két kilátó egy **1 : 75 000** méretarányú térképen?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. térkép',
        formula: '1 : 50 000',
        result: '12 cm'
      },
      {
        label: '2. térkép',
        formula: '1 : 75 000',
        result: '? cm'
      }
    ]
  },
  options: ['6 cm', '8 cm', '9 cm', '18 cm'],
  answer: '8 cm',
  keywords: ['méretarány', 'fordított arányosság', 'térkép'],
  solution: `Először számoljuk ki a két kilátó valós távolságát:
$$12 \\cdot 50\\,000 = 600\\,000\\text{ cm}\\ (= 6\\text{ km}).$$

Ezután osszuk el a második térkép méretarányszámával:
$$600\\,000 : 75\\,000 = \\mathbf{8}\\text{ cm}.$$

*A 18 cm a tipikus hiba: $12 \\cdot 75\\,000 : 50\\,000 = 18$, pedig a nagyobb nevezőjű (1 : 75 000) térkép jobban kicsinyít, ezért a távolságnak rövidebbnek kell lennie.*`
},
{
  id: 'G8-H-A-42',
  slotId: 'H-A-42',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Fékút vizes és száraz aszfalton',
  difficulty: 5,
  scenario: 'Egy autóteszten vizes aszfalton egy személyautó fékútja **1,6-szor olyan hosszú**, mint száraz aszfalton. Egy méretarányos rajzon a vizes aszfalton mért fékutat egy **12 cm** hosszú szakasz jelöli.',
  question: 'Hány centiméter hosszú szakasz jelöli ugyanazon a rajzon a **száraz** aszfalton mért fékutat?',
  visual: {
    type: 'figure',
    width: 14,
    height: 4,
    shapes: [
      {
        kind: 'text',
        at: [7, 3.3],
        text: 'Vizes aszfalt (1,6-szoros fékút): 12 cm',
        size: 12,
        color: '#1e40af'
      },
      {
        kind: 'line',
        from: [1, 2.7],
        to: [13, 2.7],
        color: '#2563eb',
        width: 4
      },
      {
        kind: 'point',
        at: [1, 2.7],
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [13, 2.7],
        color: '#1e40af'
      },
      {
        kind: 'text',
        at: [4.75, 1.4],
        text: 'Száraz aszfalt: ? cm',
        size: 12,
        color: '#dc2626'
      },
      {
        kind: 'line',
        from: [1, 0.8],
        to: [8.5, 0.8],
        color: '#ef4444',
        width: 4,
        dashed: true
      },
      {
        kind: 'point',
        at: [1, 0.8],
        color: '#dc2626'
      }
    ]
  },
  options: ['6,4 cm', '7,5 cm', '10,4 cm', '19,2 cm'],
  answer: '7,5 cm',
  keywords: ['méretarány nem 1-hez', 'arányosság', 'szakasz hossza'],
  solution: `A vizes aszfalt fékútja a száraz aszfalt fékútjának $1{,}6$-szorosa, ezért a rajzon is ugyanilyen arányban állnak egymással:
$$1{,}6 \\cdot x = 12$$
$$x = 12 : 1{,}6 = 120 : 16 = \\mathbf{7{,}5}\\text{ cm}.$$

*A 19,2 cm a leggyakoribb csapda ($12 \\cdot 1{,}6$ — szorzás osztás helyett), a 10,4 cm pedig téves kivonás ($12 - 1{,}6$).*`
},
{
  id: 'G8-H-A-43',
  slotId: 'H-A-43',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Festékkeverés adott arányban',
  difficulty: 4,
  scenario: 'Egy különleges zöld árnyalat kikeveréséhez sárga és kék alapszínt **3 : 5** arányban kevernek össze.',
  question: 'Hány deciliter **kék** festékre van szükség ahhoz, hogy összesen **4 liter** (40 dl) zöld festéket kapjanak?',
  visual: {
    type: 'table',
    caption: 'Festékkeverési recept',
    headers: ['Alapszín', 'Arányrész'],
    rows: [
      ['Sárga', '3 rész'],
      ['Kék', '5 rész'],
      ['Kész zöld festék', '40 dl']
    ]
  },
  options: ['15 dl', '24 dl', '25 dl', '28 dl'],
  answer: '25 dl',
  keywords: ['arányos osztás', 'arány nem 1-hez', 'keverék'],
  solution: `A teljes keverék $3 + 5 = 8$ egyenlő részből áll.

Egy rész mennyisége:
$$40 : 8 = 5\\text{ dl}.$$

A kék festék 5 rész, tehát:
$$5 \\cdot 5 = \\mathbf{25}\\text{ dl}.$$

*A 15 dl a sárga festék mennyisége ($3 \\cdot 5$), a 24 dl pedig akkor adódna, ha tévesen a $3/5$ arányt vennénk a 40 dl-nek.*`
},
{
  id: 'G8-H-A-44',
  slotId: 'H-A-44',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.4',
  thinkingSub: '2.2',
  title: 'Tározó töltése szivattyúkkal',
  difficulty: 3,
  scenario: 'Egy mezőgazdasági víztározót **3 egyforma teljesítményű szivattyú** egyszerre működtetve **10 óra** alatt tölt meg.',
  question: 'Hány óra alatt tölti meg ugyanazt a tározót **5 ilyen szivattyú** egyszerre működtetve?',
  visual: {
    type: 'table',
    caption: 'Szivattyúk száma és töltési idő',
    headers: ['Szivattyúk száma', 'Töltési idő'],
    rows: [
      ['3 db', '10 óra'],
      ['5 db', '? óra']
    ]
  },
  options: ['5 óra', '6 óra', '8 óra', '16,7 óra'],
  answer: '6 óra',
  keywords: ['fordított arányosság', 'változók közötti kapcsolat'],
  solution: `Több szivattyúval arányosan **kevesebb** idő alatt telik meg a tározó (fordított arányosság).

A szükséges összes munka:
$$3 \\cdot 10 = 30\\text{ szivattyúóra}.$$

5 szivattyú esetén az idő:
$$30 : 5 = \\mathbf{6}\\text{ óra}.$$

*A 16,7 óra egyenes arányossággal ($10 \\cdot 5 : 3$) jönne ki, ami ellentmond a józan észnek (több szivattyú nem dolgozhat lassabban).*`
},
{
  id: 'G8-H-A-45',
  slotId: 'H-A-45',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.4',
  title: 'Két testvér megtakarítása',
  difficulty: 5,
  scenario: 'Lilinek jelenleg **14 000 Ft** megtakarítása van, és minden héten **1500 Ft**-ot tesz félre. Bátyjának, Máténak **26 000 Ft**-ja van, ő pedig hetente **900 Ft**-ot tesz félre.',
  question: 'Hány hét múlva lesz pontosan ugyanannyi pénzük?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Lili megtakarítása',
        formula: '14 000 + 1500 · h'
      },
      {
        label: 'Máté megtakarítása',
        formula: '26 000 + 900 · h'
      }
    ]
  },
  options: ['12 hét', '15 hét', '20 hét', '25 hét'],
  answer: '20 hét',
  keywords: ['elsőfokú egyenlet', 'lineáris összefüggés', 'megtakarítás'],
  solution: `Jelölje $h$ az eltelt hetek számát! Egyenlőség akkor áll fenn, ha:
$$14\\,000 + 1500h = 26\\,000 + 900h$$

Rendezzük az egyenletet:
$$1500h - 900h = 26\\,000 - 14\\,000$$
$$600h = 12\\,000 \\implies h = 12\\,000 : 600 = \\mathbf{20}\\text{ hét}.$$

Ellenőrzés: mindkettőjüknek $14\\,000 + 30\\,000 = 44\\,000$ Ft-ja lesz.

*Másképp: Máté előnye 12 000 Ft, Lili hetente $1500 - 900 = 600$ Ft-tal dolgozza le ezt, így $12\\,000 : 600 = 20$ hét kell.*`
},
{
  id: 'G8-H-A-46',
  slotId: 'H-A-46',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Szabadtéri színház nézőtere',
  difficulty: 6,
  scenario: 'Egy szabadtéri színház nézőterének **1. sorában 20 szék** van, és minden hátrébb lévő sorban **3-mal több szék** található, mint az előtte lévőben.',
  question: 'Hány szék van összesen az első **15 sorban**?',
  visual: {
    type: 'table',
    caption: 'Székek száma soronként',
    headers: ['Sor', '1. sor', '2. sor', '3. sor', '…', '15. sor'],
    rows: [
      ['Székek száma', '20', '23', '26', '…', '?']
    ]
  },
  options: ['62 db', '592 db', '615 db', '638 db'],
  answer: '615 db',
  keywords: ['számtani sorozat', 'sorozat összege', 'nézőtér'],
  solution: `A sorokban lévő székek száma számtani sorozat: $a_1 = 20$, $d = 3$, $n = 15$.

A 15. sorban lévő székek száma:
$$a_{15} = 20 + 14 \\cdot 3 = 20 + 42 = 62\\text{ db}.$$

Az első 15 sor összes széke:
$$S_{15} = \\frac{(a_1 + a_{15}) \\cdot 15}{2} = \\frac{(20 + 62) \\cdot 15}{2} = 41 \\cdot 15 = \\mathbf{615}\\text{ db}.$$

*A 62 db csak a 15. sor székeinek száma, a 638 db pedig akkor jönne ki kerekítve, ha a 15. sorba tévesen $20 + 15 \\cdot 3 = 65$ széket számolnánk.*`
},
{
  id: 'G8-H-A-47',
  slotId: 'H-A-47',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.3',
  title: 'Osztálykirándulás költségkerete',
  difficulty: 4,
  scenario: 'Egy osztálykirándulásra a közös kasszában **95 000 Ft** áll rendelkezésre. A busz bérlése fix **48 000 Ft**, a múzeumi belépő pedig **1600 Ft/fő**.',
  question: 'Legfeljebb hány diák vehet részt a kiránduláson ebből a keretből?',
  visual: {
    type: 'table',
    caption: 'Kirándulás költségterve',
    headers: ['Tétel', 'Összeg'],
    rows: [
      ['Buszbérlés (fix)', '48 000 Ft'],
      ['Múzeumi belépő', '1600 Ft / fő'],
      ['Rendelkezésre álló keret', '95 000 Ft']
    ]
  },
  options: ['28 fő', '29 fő', '30 fő', '59 fő'],
  answer: '29 fő',
  keywords: ['egyenlőtlenség', 'lefelé kerekítés', 'költségvetés'],
  solution: `Jelölje $n$ a résztvevő diákok számát! A teljes költség nem haladhatja meg a 95 000 Ft-ot:
$$48\\,000 + 1600 \\cdot n \\le 95\\,000$$
$$1600 \\cdot n \\le 47\\,000$$
$$n \\le 47\\,000 : 1600 = 29{,}375.$$

Mivel csak egész számú diák mehet, és 30 fő már túllépné a keretet ($48\\,000 + 48\\,000 = 96\\,000 > 95\\,000$), legfeljebb **29 fő** vehet részt.

*A 30 fő hibás felfelé kerekítés, az 59 fő pedig akkor jön ki, ha elfelejtjük levonni a buszbérlés díját.*`
},
{
  id: 'G8-H-A-48',
  slotId: 'H-A-48',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.2',
  thinkingSub: '2.2',
  title: 'Egyenes hozzárendelési szabálya',
  difficulty: 3,
  scenario: 'A koordináta-rendszerben ábrázolt egyenes áthalad az **$A(0; -2)$** és a **$B(2; 4)$** pontokon.',
  question: 'Melyik hozzárendelési szabály tartozik ehhez az egyeneshez?',
  visual: {
    type: 'coordinateGrid',
    xMin: -3,
    xMax: 4,
    yMin: -5,
    yMax: 7,
    points: [
      {
        label: 'A',
        x: 0,
        y: -2,
        color: '#ef4444'
      },
      {
        label: 'B',
        x: 2,
        y: 4,
        color: '#ef4444'
      }
    ],
    lines: [
      {
        x1: -1,
        y1: -5,
        x2: 3,
        y2: 7,
        color: '#2563eb'
      }
    ]
  },
  options: ['y = 3x − 2', 'y = 2x − 2', 'y = 3x + 2', 'y = −3x − 2'],
  answer: 'y = 3x − 2',
  keywords: ['lineáris függvény', 'grafikon', 'meredekség'],
  solution: `A lineáris függvény alakja $y = m \\cdot x + b$.

1. Az $A(0; -2)$ pont megadja az $y$-tengelymetszetet: $b = -2$.
2. A meredekség az $A(0; -2)$ és $B(2; 4)$ pontokból:
$$m = \\frac{4 - (-2)}{2 - 0} = \\frac{6}{2} = 3.$$

Tehát a szabály: $\\mathbf{y = 3x - 2}$.

Ellenőrzés: $x = 2$-re $y = 3 \\cdot 2 - 2 = 4$ ✓.

*A „y = 2x − 2” akkor adódik, ha a $4 - (-2)$ helyett $4 - 2$-vel számolunk, a „y = 3x + 2” pedig előjelhiba a tengelymetszetnél.*`
},
{
  id: 'G8-H-A-49',
  slotId: 'H-A-49',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.1',
  thinkingSub: '2.4',
  title: 'Futárcég csomagküldési díja',
  difficulty: 5,
  scenario: 'Egy futárcég a csomagküldés díját a **$D = 850 + 180 \\cdot m + 25 \\cdot k$** képlet alapján számolja, ahol $m$ a csomag tömege (kg), $k$ pedig a szállítási távolság (km). Anna egy **4 kg**-os csomagot adott fel, és összesen **2170 Ft**-ot fizetett.',
  question: 'Hány kilométer távolságra küldte Anna a csomagot?',
  visual: {
    type: 'formula',
    formula: 'D = 850 + 180 · m + 25 · k',
    variables: [
      {
        name: 'D',
        desc: 'teljes szállítási díj (2170 Ft)'
      },
      {
        name: 'm',
        desc: 'csomag tömege (4 kg)'
      },
      {
        name: 'k',
        desc: 'távolság (km)'
      }
    ]
  },
  options: ['20 km', '24 km', '32 km', '52,8 km'],
  answer: '24 km',
  keywords: ['képlet átrendezése', 'behelyettesítés', 'egyenlet'],
  solution: `Helyettesítsük be $D = 2170$-et és $m = 4$-et a képletbe:
$$2170 = 850 + 180 \\cdot 4 + 25 \\cdot k$$
$$2170 = 850 + 720 + 25k$$
$$2170 = 1570 + 25k$$

Vonjunk ki 1570-et, majd osszunk 25-tel:
$$25k = 2170 - 1570 = 600$$
$$k = 600 : 25 = \\mathbf{24}\\text{ km}.$$

*Az 52,8 km akkor adódna, ha elfelejtenénk levonni a tömegdíjat ($180 \\cdot 4 = 720$ Ft), csak a 850 Ft alapdíjat vonnánk le.*`
},
{
  id: 'G8-H-A-50',
  slotId: 'H-A-50',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.4',
  title: 'Uszodabérlet vagy napijegy?',
  difficulty: 6,
  scenario: 'Egy uszodában a napi belépő **1800 Ft**. A havi **Klubkártya** egyszeri **6500 Ft**-ba kerül, de ezzel minden belépés csak **1100 Ft**.',
  question: 'Legalább hány alkalommal kell egy hónapban uszodába menni ahhoz, hogy a Klubkártya **olcsóbb** legyen, mint a napijegyek vásárlása?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napijegy',
        formula: '1800 · n'
      },
      {
        label: 'Klubkártya',
        formula: '6500 + 1100 · n'
      }
    ]
  },
  options: ['8 alkalommal', '9 alkalommal', '10 alkalommal', '11 alkalommal'],
  answer: '10 alkalommal',
  keywords: ['egyenlőtlenség', 'díjcsomag', 'felfelé kerekítés'],
  solution: `Jelölje $n$ a havi alkalmak számát! A Klubkártya akkor olcsóbb, ha:
$$6500 + 1100 \\cdot n < 1800 \\cdot n$$
$$6500 < 700 \\cdot n$$
$$n > 6500 : 700 \\approx 9{,}29.$$

Mivel az alkalmak száma egész, **legalább 10 alkalommal** kell menni.

Ellenőrzés:
- 9 alkalomnál: napijegy $16\\,200$ Ft, Klubkártya $6500 + 9900 = 16\\,400$ Ft (még drágább!).
- 10 alkalomnál: napijegy $18\\,000$ Ft, Klubkártya $6500 + 11\\,000 = 17\\,500$ Ft (már olcsóbb!).

*A „9 alkalommal” a klasszikus lefelé kerekítési hiba.*`
},
{
  id: 'G8-H-K-01',
  slotId: 'H-K-01',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.1',
  title: 'Edzésterhelés és nyugalmi pulzus',
  difficulty: 6,
  scenario: 'Egy sportorvos 8 amatőr futó heti edzésidejét (óra) és nyugalmi pulzusát (ütés/perc) ábrázolta pontdiagramon. A mérésekre illesztett közelítő egyenes szabálya: $p = 74 - 2{,}5 \\cdot h$, ahol $h$ a heti edzésidő órában, $p$ pedig a várható nyugalmi pulzus. Egy 9. futó heti **6 órát** edz, de a mért nyugalmi pulzusa **65 ütés/perc**.',
  question: 'Mennyivel tér el a 9. futó mért pulzusa a modell által jósolt értéktől?',
  visual: {
    type: 'scatterPlot',
    points: [
      {
        x: 2,
        y: 69
      },
      {
        x: 3,
        y: 66
      },
      {
        x: 4,
        y: 65
      },
      {
        x: 5,
        y: 61
      },
      {
        x: 6,
        y: 59
      },
      {
        x: 7,
        y: 57
      },
      {
        x: 8,
        y: 54
      },
      {
        x: 9,
        y: 51
      }
    ],
    xMin: 0,
    xMax: 10,
    yMin: 45,
    yMax: 75,
    xLabel: 'Heti edzésidő (óra)',
    yLabel: 'Nyugalmi pulzus (ütés/perc)'
  },
  options: ['6 ütés/perccel több', '6 ütés/perccel kevesebb', '4 ütés/perccel több', '9 ütés/perccel több'],
  answer: '6 ütés/perccel több',
  keywords: ['pontdiagram', 'lineáris modell', 'eltérés', 'behelyettesítés'],
  solution: `**1. A modell által jósolt pulzus $h = 6$ órára:**
$$p = 74 - 2{,}5 \\cdot 6 = 74 - 15 = 59\\text{ ütés/perc}.$$

**2. A mért és a jósolt érték összehasonlítása:**
$$65 - 59 = \\mathbf{6}\\text{ ütés/perc}.$$

A 9. futó mért pulzusa **6 ütés/perccel több** a várhatónál.

*A „9 ütés/perccel több” akkor jön ki, ha a kezdőértékből ($74$) vonjuk ki a $65$-öt, a „6 ütés/perccel kevesebb” pedig felcserélt kivonás eredménye.*`
},
{
  id: 'G8-H-K-02',
  slotId: 'H-K-02',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Testvérek életkora 5 év múlva',
  difficulty: 5,
  scenario: 'Bence most pontosan **háromszor** annyi idős, mint a húga, Dóra. **5 év múlva** Bence már csak **kétszer** lesz idősebb Dóránál.',
  question: 'Hány éves lesz Bence 5 év múlva?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Most',
        formula: 'Dóra: x   |   Bence: 3·x'
      },
      {
        label: '5 év múlva',
        formula: 'Dóra: x + 5   |   Bence: 3·x + 5'
      }
    ]
  },
  options: ['10 éves', '15 éves', '20 éves', '25 éves'],
  answer: '20 éves',
  keywords: ['elsőfokú egyenlet', 'szöveges feladat', 'életkor'],
  solution: `Legyen Dóra mostani életkora $x$ év, ekkor Bence most $3x$ éves.

**Egyenlet az 5 év múlva fennálló arányra:**
$$3x + 5 = 2(x + 5)$$
$$3x + 5 = 2x + 10$$
$$x = 5$$

Dóra most $5$ éves, Bence most $3 \\cdot 5 = 15$ éves.

**Bence életkora 5 év múlva:** $15 + 5 = \\mathbf{20}$ éves.

*A 15 éves válasz Bence jelenlegi életkora, a 10 éves pedig Dóra 5 év múlva esedékes kora — érdemes mindig visszaolvasni a kérdést.*`
},
{
  id: 'G8-H-K-03',
  slotId: 'H-K-03',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Fokozatos megtakarítás táborra',
  difficulty: 6,
  scenario: 'Lili egy **45 000 Ft**-os nyári táborra gyűjt. Az 1. héten **1 500 Ft**-ot tesz félre, majd minden következő héten **500 Ft-tal többet**, mint az előző héten (a 2. héten 2 000 Ft-ot, a 3. héten 2 500 Ft-ot és így tovább).',
  question: 'Hányadik hét végén gyűlik össze először a legalább 45 000 Ft?',
  visual: {
    type: 'table',
    caption: 'Lili heti befizetései (Ft)',
    headers: ['Hét', '1.', '2.', '3.', '4.', '…'],
    rows: [
      ['Heti összeg (Ft)', '1 500', '2 000', '2 500', '3 000', '…'],
      ['Összesen (Ft)', '1 500', '3 500', '6 000', '9 000', '…']
    ]
  },
  options: ['10. hét', '11. hét', '12. hét', '13. hét'],
  answer: '12. hét',
  keywords: ['számtani sorozat', 'sorozat összege', 'egyenlőtlenség'],
  solution: `Az $n$-edik héten félretett összeg: $a_n = 1500 + (n - 1) \\cdot 500 = 1000 + 500n$.

Az első $n$ hét teljes megtakarítása:
$$S_n = \\frac{n \\cdot (a_1 + a_n)}{2} = \\frac{n \\cdot (2500 + 500n)}{2} = 250n^2 + 1250n.$$

Ellenőrizzük a határ közelében:
- $n = 10$: $S_{10} = 25\\,000 + 12\\,500 = 37\\,500\\text{ Ft}$,
- $n = 11$: $a_{11} = 6\\,500\\text{ Ft} \\Rightarrow S_{11} = 37\\,500 + 6\\,500 = 44\\,000\\text{ Ft}$ (még kevés!),
- $n = 12$: $a_{12} = 7\\,000\\text{ Ft} \\Rightarrow S_{12} = 44\\,000 + 7\\,000 = 51\\,000\\text{ Ft} \\ge 45\\,000\\text{ Ft}$.

Tehát a **12. hét** végén gyűlik össze a szükséges összeg.

*A 11. hét csapda: ekkor 44 000 Ft van meg, ami még 1 000 Ft-tal kevesebb a tábor díjánál.*`
},
{
  id: 'G8-H-K-04',
  slotId: 'H-K-04',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Festékkeverés dobozokkal',
  difficulty: 6,
  scenario: 'Egy különleges türkiz falfestéket fehér, kék és zöld alapfestékből **5 : 3 : 2** tömegarányban kevernek ki. A festőnek otthon van **4,5 kg** kék festéke, és az egészet fel akarja használni. Fehér és zöld festékből csak **2 kg-os**, nem megbontható dobozokat árulnak a boltban (otthon ezekből nincs).',
  question: 'Legalább hány doboz fehér és zöld festéket kell összesen vásárolnia?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Keverési arány',
        formula: 'fehér : kék : zöld = 5 : 3 : 2'
      },
      {
        label: 'Adott mennyiség',
        formula: 'kék = 4,5 kg   |   1 doboz = 2 kg'
      }
    ]
  },
  options: ['5 doboz', '6 doboz', '7 doboz', '8 doboz'],
  answer: '6 doboz',
  keywords: ['arány', 'felfelé kerekítés', 'valós feltétel'],
  solution: `**1. Egy arányrész tömege:**
A kék festék 3 rész, ami $4{,}5\\text{ kg}$, tehát 1 rész:
$$4{,}5 : 3 = 1{,}5\\text{ kg}.$$

**2. A szükséges fehér és zöld festék tömege:**
- Fehér ($5$ rész): $5 \\cdot 1{,}5 = 7{,}5\\text{ kg}$,
- Zöld ($2$ rész): $2 \\cdot 1{,}5 = 3{,}0\\text{ kg}$.

**3. Dobozok száma színenként (felfelé kerekítve):**
- Fehérből: $7{,}5 : 2 = 3{,}75 \\to \\mathbf{4}$ doboz,
- Zöldből: $3{,}0 : 2 = 1{,}5 \\to \\mathbf{2}$ doboz.

Összesen $4 + 2 = \\mathbf{6}$ dobozt kell vennie.

*Az 5 doboz akkor jön ki, ha a fehér dobozszámot lefelé kerekítjük ($3 + 2$), pedig két különböző színű festékből külön-külön kell megvenni a megkezdett dobozokat.*`
},
{
  id: 'G8-H-K-05',
  slotId: 'H-K-05',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.1',
  title: 'Két kerékpáros találkozása',
  difficulty: 6,
  scenario: 'Két település, A és B **38 km**-re van egymástól. Marci **8:00-kor** indul A-ból B felé állandó **16 km/h** sebességgel. Nándi **8:30-kor** indul B-ből A felé állandó **24 km/h** sebességgel. A grafikon az A településtől mért távolságukat mutatja.',
  question: 'Hány órakor találkoznak az úton?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Marci',
        color: '#2563eb',
        points: [
          {
            x: '8:00',
            y: 0
          },
          {
            x: '8:30',
            y: 8
          },
          {
            x: '9:00',
            y: 16
          },
          {
            x: '9:30',
            y: 24
          },
          {
            x: '10:00',
            y: 32
          }
        ]
      },
      {
        name: 'Nándi',
        color: '#ef4444',
        points: [
          {
            x: '8:00',
            y: 38
          },
          {
            x: '8:30',
            y: 38
          },
          {
            x: '9:00',
            y: 26
          },
          {
            x: '9:30',
            y: 14
          },
          {
            x: '10:00',
            y: 2
          }
        ]
      }
    ],
    xLabel: 'Időpont',
    yLabel: 'Távolság A-tól (km)',
    yMin: 0,
    yMax: 40
  },
  options: ['8:57', '9:15', '9:20', '9:30'],
  answer: '9:15',
  keywords: ['mozgásgrafikon', 'lineáris összefüggés', 'találkozás'],
  solution: `**1. Marci előnye 8:30-ig:**
Fél óra ($0{,}5\\text{ h}$) alatt Marci $0{,}5 \\cdot 16 = 8\\text{ km}$-t tesz meg.

**2. Hátralévő távolság 8:30-kor:**
$$38 - 8 = 30\\text{ km}.$$

**3. Közeledési sebesség és találkozási idő:**
Egymással szemben haladva a sebességek összeadódnak: $16 + 24 = 40\\text{ km/h}$.
$$t = \\frac{30}{40} = 0{,}75\\text{ óra} = 45\\text{ perc}.$$

8:30-hoz 45 percet adva pontosan **9:15-kor** találkoznak (20 km-re A-tól).

*A 8:57 ($38 : 40 = 0{,}95\\text{ h} = 57\\text{ perc}$) akkor adódik, ha elfelejtjük, hogy Nándi fél órával később indult.*`
},
{
  id: 'G8-H-K-06',
  slotId: 'H-K-06',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Mozibérlet vagy alkalmi jegy?',
  difficulty: 5,
  scenario: `Egy moziban kétféle díjszabás közül lehet választani egy hónapra:
- **Alkalmi jegy:** 2 400 Ft minden vetítésre.
- **Havi bérlet:** 5 600 Ft alapdíj, és ezen felül 1 000 Ft minden vetítésre.`,
  question: 'Legalább hány film megnézése esetén lesz a havi bérlet **olcsóbb**, mint az alkalmi jegy?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Alkalmi jegy',
        formula: '2 400 · x Ft'
      },
      {
        label: 'Havi bérlet',
        formula: '5 600 + 1 000 · x Ft'
      }
    ]
  },
  options: ['3 film', '4 film', '5 film', '6 film'],
  answer: '5 film',
  keywords: ['egyenlőtlenség', 'tarifa-összehasonlítás', 'lineáris függvény'],
  solution: `Jelölje $x$ a megnézett filmek számát. A bérlet akkor olcsóbb, ha:
$$5600 + 1000x < 2400x$$
$$5600 < 1400x$$
$$4 < x$$

Mivel $x$ egész szám, legalább **5 film** megnézése esetén lesz olcsóbb a bérlet (5 filmnél: bérlet $10\\,600\\text{ Ft}$, alkalmi $12\\,000\\text{ Ft}$).

*A 4 film a leggyakoribb csapda: 4 filmnél pontosan egyenlő a két összeg ($9\\,600\\text{ Ft}$), a bérlet még nem olcsóbb.*`
},
{
  id: 'G8-H-K-07',
  slotId: 'H-K-07',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.5',
  title: 'Nappali és éjszakai áramfogyasztás',
  difficulty: 6,
  scenario: 'Egy háztartás januári és júliusi villamosenergia-fogyasztását három tarifazóna (nappali, éjszakai, csúcsidős) szerint ábrázolták az alábbi csoportosított oszlopdiagramon.',
  question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
  visual: {
    type: 'groupedBar',
    categories: ['Január', 'Július'],
    series: [
      {
        name: 'Nappali',
        color: '#2563eb',
        values: [180, 140]
      },
      {
        name: 'Éjszakai',
        color: '#0891b2',
        values: [120, 60]
      },
      {
        name: 'Csúcsidős',
        color: '#f59e0b',
        values: [60, 50]
      }
    ],
    yMax: 200,
    yLabel: 'Fogyasztás (kWh)'
  },
  options: [
    'Júliusban az éjszakai fogyasztás nagyobb arányt tett ki a havi fogyasztásból, mint januárban.',
    'Januárban a nappali fogyasztás pontosan a teljes havi fogyasztás 50%-a volt.',
    'Júliusban a csúcsidős fogyasztás kisebb arányt tett ki a havi fogyasztásból, mint januárban.',
    'A két hónap teljes fogyasztásának különbsége 90 kWh.'
  ],
  answer: 'Januárban a nappali fogyasztás pontosan a teljes havi fogyasztás 50%-a volt.',
  keywords: ['csoportosított oszlopdiagram', 'arány', 'állítások értékelése'],
  solution: `**Havi összfogyasztások:**
- Január: $180 + 120 + 60 = 360\\text{ kWh}$.
- Július: $140 + 60 + 50 = 250\\text{ kWh}$.

**Állítások ellenőrzése:**
- **Nappali arány januárban:** $\\frac{180}{360} = 0{,}5 = \\mathbf{50\\%}$ → **IGAZ**.
- Éjszakai arány: januárban $\\frac{120}{360} \\approx 33{,}3\\%$, júliusban $\\frac{60}{250} = 24\\%$ (kisebb, tehát hamis).
- Csúcsidős arány: januárban $\\frac{60}{360} \\approx 16{,}7\\%$, júliusban $\\frac{50}{250} = 20\\%$ (nagyobb, tehát hamis).
- Különbség: $360 - 250 = 110\\text{ kWh} \\ne 90\\text{ kWh}$ (hamis).

*A csúcsidős állítás tipikus csapda: júliusban kWh-ban kevesebb ($50 < 60$), de a kisebb összfogyasztás miatt arányában nagyobb ($20\\% > 16{,}7\\%$) volt.*`
},
{
  id: 'G8-H-K-08',
  slotId: 'H-K-08',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Szabadtéri színpad bevétele',
  difficulty: 6,
  scenario: 'Egy szabadtéri színpad nézőterén **12 sor** van. Az 1. sorban **14 szék** áll, és minden hátrébb lévő sorban **3-mal több** szék van, mint az előtte lévőben. Az első 4 sorba **4 000 Ft**, a hátsó 8 sorba **2 500 Ft** a belépőjegy.',
  question: 'Mennyi a maximális jegybevétel telt ház esetén?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 14
      },
      {
        label: '2. sor',
        count: 17
      },
      {
        label: '3. sor',
        count: 20
      },
      {
        label: '4. sor',
        count: 23
      }
    ]
  },
  options: ['915 000 Ft', '996 000 Ft', '1 026 000 Ft', '1 116 000 Ft'],
  answer: '1 026 000 Ft',
  keywords: ['számtani sorozat', 'összeg', 'többlépéses számítás'],
  solution: `**1. Első 4 sor székei és bevétele:**
$14 + 17 + 20 + 23 = 74$ szék.
Bevétel: $74 \\cdot 4000 = 296\\,000\\text{ Ft}$.

**2. Összes szék a 12 sorban:**
A 12. sorban: $a_{12} = 14 + 11 \\cdot 3 = 47$ szék.
$$S_{12} = \\frac{12 \\cdot (14 + 47)}{2} = 6 \\cdot 61 = 366\\text{ szék}.$$

**3. Hátsó 8 sor székei és bevétele:**
$366 - 74 = 292$ szék.
Bevétel: $292 \\cdot 2500 = 730\\,000\\text{ Ft}$.

**4. Teljes bevétel:**
$$296\\,000 + 730\\,000 = \\mathbf{1\\,026\\,000\\text{ Ft}}.$$

*A 915 000 Ft akkor adódik, ha az összes 366 székre az olcsóbb, 2 500 Ft-os jegyárral számolunk.*`
},
{
  id: 'G8-H-K-09',
  slotId: 'H-K-09',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.3',
  thinkingSub: '3.2',
  title: 'Áremelés, leárazás és kupon',
  difficulty: 7,
  scenario: 'Egy kerékpár árát tavasszal **25%-kal megemelték**, majd ősszel a megemelt árat **20%-kal csökkentették**. Végül egy vásárló a csökkentett árból még **10%** kuponkedvezményt kapott, így **81 000 Ft**-ot fizetett.',
  question: 'Mennyi volt a kerékpár eredeti (tavaszi emelés előtti) ára?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. lépés',
        formula: '+25% emelés'
      },
      {
        label: '2. lépés',
        formula: '−20% akció'
      },
      {
        label: '3. lépés',
        formula: '−10% kupon → 81 000 Ft'
      }
    ]
  },
  options: ['85 263 Ft', '89 100 Ft', '90 000 Ft', '95 000 Ft'],
  answer: '90 000 Ft',
  keywords: ['százalékalap', 'többlépcsős százalék', 'láncolt szorzó'],
  solution: `Jelölje $x$ az eredeti árat. Az egymást követő százalékos változások szorzói:
- $+25\\%$ emelés: $\\cdot 1{,}25$,
- $-20\\%$ csökkentés: $\\cdot 0{,}8$,
- $-10\\%$ kupon: $\\cdot 0{,}9$.

Az együttes szorzó:
$$1{,}25 \\cdot 0{,}8 \\cdot 0{,}9 = 1 \\cdot 0{,}9 = 0{,}9.$$

Tehát a végső ár az eredeti ár $90\\%$-a:
$$0{,}9 \\cdot x = 81\\,000 \\Rightarrow x = \\frac{81\\,000}{0{,}9} = \\mathbf{90\\,000\\text{ Ft}}.$$

*A 85 263 Ft a százalékok puszta összeadásából ($+25 - 20 - 10 = -5\\%$), a 89 100 Ft pedig a hibás $81\\,000 \\cdot 1{,}1$ szorzásból adódik.*`
},
{
  id: 'G8-H-K-10',
  slotId: 'H-K-10',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.1',
  title: 'Ételfutár délelőtti kiszállításai',
  difficulty: 7,
  scenario: 'Egy kerékpáros ételfutár négy délelőtti kiszállításának adatait rögzítette a rendszer az alábbi táblázatban. Az átlagsebességet a tényleges kiszállítási idő (indulástól érkezésig) alapján számolják.',
  question: 'Melyik állítás **HAMIS** a táblázat adatai alapján?',
  visual: {
    type: 'table',
    caption: 'Délelőtti kiszállítások adatai',
    headers: ['Fuvar', 'Rendelés', 'Indulás', 'Érkezés', 'Távolság (km)'],
    rows: [
      ['I.', '10:05', '10:12', '10:27', '4,5'],
      ['II.', '10:35', '10:40', '10:52', '3,0'],
      ['III.', '11:02', '11:10', '11:30', '6,4'],
      ['IV.', '11:38', '11:44', '11:56', '3,6']
    ]
  },
  options: [
    'A II. fuvarnál volt a legkisebb a futár átlagsebessége.',
    'A leghosszabb távolságú fuvarnál telt el a legtöbb idő a rendelés és az indulás között.',
    'A futár összesen 17,5 km-t tett meg a négy kiszállítás alatt.',
    'A IV. fuvar átlagsebessége nagyobb volt, mint az I. fuvaré.'
  ],
  answer: 'A IV. fuvar átlagsebessége nagyobb volt, mint az I. fuvaré.',
  keywords: ['táblázat', 'időszámítás', 'átlagsebesség', 'állítások értékelése'],
  solution: `Számítsuk ki fuvaronként a várakozási időt, a menetidőt és az átlagsebességet:
- **I. fuvar:** várakozás $7$ perc; menetidő $15\\text{ perc} = 0{,}25\\text{ h}$; $v = \\frac{4{,}5}{0{,}25} = 18\\text{ km/h}$.
- **II. fuvar:** várakozás $5$ perc; menetidő $12\\text{ perc} = 0{,}2\\text{ h}$; $v = \\frac{3{,}0}{0{,}2} = 15\\text{ km/h}$.
- **III. fuvar:** várakozás $8$ perc; menetidő $20\\text{ perc} = \\frac{1}{3}\\text{ h}$; $v = \\frac{6{,}4}{1/3} = 19{,}2\\text{ km/h}$.
- **IV. fuvar:** várakozás $6$ perc; menetidő $12\\text{ perc} = 0{,}2\\text{ h}$; $v = \\frac{3{,}6}{0{,}2} = 18\\text{ km/h}$.

Összes megtett út: $4{,}5 + 3{,}0 + 6{,}4 + 3{,}6 = 17{,}5\\text{ km}$.

Az I. és a IV. fuvar átlagsebessége **egyenlő** ($18\\text{ km/h}$), ezért a negyedik állítás **HAMIS**.

*Sokan azért hiszik gyorsabbnak a IV. fuvart, mert kevesebb percig tartott ($12 < 15$), de a megtett út is arányosan rövidebb volt.*`
},
{
  id: 'G8-H-K-11',
  slotId: 'H-K-11',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.3',
  thinkingSub: '3.2',
  title: 'Két taxitársaság reptéri tarifája',
  difficulty: 6,
  scenario: 'Gábor oda-vissza taxival megy a reptérre, ugyanazzal a társasággal. A **Villám Taxi** mindkét útra felszámolja a **900 Ft** alapdíjat, a kilométerdíja **450 Ft/km**. A **Zöld Taxi** egy órán belüli visszaút esetén csak egyszer számol fel **3 000 Ft** oda-vissza alapdíjat, a kilométerdíja pedig **400 Ft/km**.',
  question: 'Hány kilométeres egyirányú reptéri távolság esetén kerül pontosan ugyanannyiba az oda-vissza út a két társaságnál?',
  visual: {
    type: 'table',
    caption: 'Taxitarifák oda-vissza útra',
    headers: ['Társaság', 'Alapdíj (oda-vissza)', 'Km-díj'],
    rows: [
      ['Villám Taxi', '2 · 900 Ft = 1 800 Ft', '450 Ft/km'],
      ['Zöld Taxi', '3 000 Ft (egyszeri)', '400 Ft/km']
    ]
  },
  options: ['12 km', '15 km', '24 km', '42 km'],
  answer: '12 km',
  keywords: ['lineáris függvény', 'metszéspont', 'tarifa', 'egyenlet'],
  solution: `Jelölje $x$ az **egyirányú** távolságot (km). Az oda-vissza út hossza $2x\\text{ km}$.

- **Villám Taxi teljes ára:** $2 \\cdot 900 + 450 \\cdot 2x = 1800 + 900x$.
- **Zöld Taxi teljes ára:** $3000 + 400 \\cdot 2x = 3000 + 800x$.

**Egyenlőség:**
$$1800 + 900x = 3000 + 800x$$
$$100x = 1200 \\Rightarrow x = \\mathbf{12\\text{ km}}.$$

*A 24 km az oda-vissza megtett teljes táv (ha elfelejtjük elosztani 2-vel), a 42 km pedig akkor jön ki, ha a Villám Taxinál csak egyetlen 900 Ft-os alapdíjjal számolunk.*`
},
{
  id: 'G8-H-K-12',
  slotId: 'H-K-12',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Napelemek dőlésszöge és termelése',
  difficulty: 4,
  scenario: 'Egy kísérletben különböző dőlésszögű napelemek napi energiatermelését (kWh) mérték azonos napsütéses napon, és az eredményeket pontdiagramon ábrázolták.',
  question: 'Melyik állítás írja le helyesen a pontdiagramon látható összefüggést?',
  visual: {
    type: 'scatterPlot',
    points: [
      {
        x: 10,
        y: 14
      },
      {
        x: 20,
        y: 18
      },
      {
        x: 30,
        y: 21
      },
      {
        x: 35,
        y: 22
      },
      {
        x: 45,
        y: 21
      },
      {
        x: 60,
        y: 17
      },
      {
        x: 70,
        y: 13
      }
    ],
    xMin: 0,
    xMax: 80,
    yMin: 10,
    yMax: 25,
    xLabel: 'Dőlésszög (fok)',
    yLabel: 'Napi termelés (kWh)'
  },
  options: [
    'A termelés a dőlésszög növelésével végig egyenletesen nő.',
    'A termelés egy optimális dőlésszögig nő, majd meredekebb szögnél csökken.',
    'A dőlésszög és a termelés fordítottan arányos egymással.',
    'Nincs felismerhető összefüggés a dőlésszög és a termelés között.'
  ],
  answer: 'A termelés egy optimális dőlésszögig nő, majd meredekebb szögnél csökken.',
  keywords: ['pontdiagram', 'nemlineáris összefüggés', 'maximum'],
  solution: `A pontok $10^\\circ$-tól $35^\\circ$-ig emelkednek ($14\\text{ kWh} \\to 22\\text{ kWh}$), majd $35^\\circ$ fölött ismét csökkennek ($22\\text{ kWh} \\to 13\\text{ kWh}$).

Ez egy **maximumhellyel rendelkező** (nemlineáris) összefüggés: körülbelül $35^\\circ$-nál a legnagyobb a napi energiatermelés.

*Sokan a „nincs összefüggés” választ jelölik, mert a pontok nem egyetlen egyenesre illeszkednek — pedig az ívelt alakzat nagyon is határozott szabályszerűséget mutat.*`
},
{
  id: 'G8-H-K-13',
  slotId: 'H-K-13',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Három barát közös ajándéka',
  difficulty: 5,
  scenario: 'Ákos, Bori és Csaba együtt vesznek egy **26 000 Ft**-os társasjátékot. Bori **1,5-szer** annyit ad bele, mint Ákos. Csaba **2 000 Ft-tal kevesebbet** ad, mint Bori.',
  question: 'Mennyit fizetett Csaba?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Ákos',
        formula: 'x Ft'
      },
      {
        label: 'Bori',
        formula: '1,5 · x Ft'
      },
      {
        label: 'Csaba',
        formula: '1,5 · x − 2 000 Ft'
      }
    ]
  },
  options: ['7 000 Ft', '8 500 Ft', '9 500 Ft', '10 500 Ft'],
  answer: '8 500 Ft',
  keywords: ['elsőfokú egyenlet', 'szöveges feladat', 'több ismeretlen'],
  solution: `Legyen Ákos része $x$ Ft. Ekkor Bori $1{,}5x$ Ft-ot, Csaba pedig $1{,}5x - 2000$ Ft-ot fizet.

**Egyenlet a teljes összegre:**
$$x + 1{,}5x + (1{,}5x - 2000) = 26\\,000$$
$$4x - 2000 = 26\\,000$$
$$4x = 28\\,000 \\Rightarrow x = 7\\,000\\text{ Ft}.$$

Bori összege: $1{,}5 \\cdot 7000 = 10\\,500\\text{ Ft}$.
**Csaba összege:** $10\\,500 - 2000 = \\mathbf{8\\,500\\text{ Ft}}$.

*A 7 000 Ft Ákos, a 10 500 Ft Bori része; a 9 500 Ft előjelhiba ($+2000$ helyett $-2000$ átrendezésnél).*`
},
{
  id: 'G8-H-K-14',
  slotId: 'H-K-14',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.1',
  thinkingSub: '3.2',
  title: 'Megállási távolság képlete',
  difficulty: 6,
  scenario: 'Száraz aszfalton egy autó teljes megállási távolságát (méterben) az $s = 0{,}3 \\cdot v + \\frac{v^2}{150}$ képlet közelíti, ahol $v$ a sebesség km/h-ban. Az első tag a reakcióút, a második tag ($\\frac{v^2}{150}$) pedig a fékút. Egy fékezési tesztnél a fékút pontosan **24 méter** volt.',
  question: 'Mennyi volt az autó teljes megállási távolsága ($s$)?',
  visual: {
    type: 'formula',
    formula: 's = 0,3 · v + v² / 150',
    variables: [
      {
        name: 's',
        desc: 'teljes megállási távolság (m)'
      },
      {
        name: 'v',
        desc: 'haladási sebesség (km/h)'
      },
      {
        name: 'v² / 150',
        desc: 'fékút = 24 m'
      }
    ]
  },
  options: ['36 m', '42 m', '48 m', '60 m'],
  answer: '42 m',
  keywords: ['képletátrendezés', 'négyzetgyök', 'behelyettesítés'],
  solution: `**1. A sebesség meghatározása a fékútból:**
$$\\frac{v^2}{150} = 24$$
$$v^2 = 24 \\cdot 150 = 3600 \\Rightarrow v = 60\\text{ km/h}.$$

**2. A reakcióút kiszámítása:**
$$0{,}3 \\cdot 60 = 18\\text{ m}.$$

**3. Teljes megállási távolság:**
$$s = 18 + 24 = \\mathbf{42\\text{ m}}.$$

*A 60 m csapda: ez a kiszámított sebesség számértéke (km/h), még nem a megállási távolság.*`
},
{
  id: 'G8-H-K-15',
  slotId: 'H-K-15',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.1',
  thinkingSub: '3.2',
  title: 'Celsius és Fahrenheit találkozása',
  difficulty: 5,
  scenario: 'A Celsius ($C$) és a Fahrenheit ($F$) hőmérsékleti skála közötti átszámítási képlet: $F = 1{,}8 \\cdot C + 32$. Van egyetlen olyan különleges hőmérséklet, amelynél a két hőmérő pontosan ugyanazt a számot mutatja ($F = C$).',
  question: 'Melyik hőmérsékletnél egyezik meg a két skála számértéke?',
  visual: {
    type: 'formula',
    formula: 'F = 1,8 · C + 32',
    variables: [
      {
        name: 'C',
        desc: 'hőmérséklet Celsius-fokban'
      },
      {
        name: 'F',
        desc: 'hőmérséklet Fahrenheit-fokban'
      }
    ],
    example: {
      C: 0,
      F: 32
    }
  },
  options: ['−40 foknál', '−32 foknál', '−18 foknál', '0 foknál'],
  answer: '−40 foknál',
  keywords: ['képletátrendezés', 'egyenlet', 'negatív számok'],
  solution: `A feltétel szerint $F = C$, ezért helyettesítsünk $F$ helyére $C$-t:
$$C = 1{,}8 \\cdot C + 32$$
$$C - 1{,}8 \\cdot C = 32$$
$$-0{,}8 \\cdot C = 32$$
$$C = \\frac{32}{-0{,}8} = \\mathbf{-40}.$$

Ellenőrzés: $1{,}8 \\cdot (-40) + 32 = -72 + 32 = -40$.

*A −32 fok azért gyakori tévesztés, mert sokan a $+32$ ellentettjét veszik az $1{,}8$-cal való szorzás figyelembevétele nélkül.*`
},
{
  id: 'G8-H-K-16',
  slotId: 'H-K-16',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.2',
  title: 'Gyufaszál-háromszögek egy dobozból',
  difficulty: 6,
  scenario: 'Gyufaszálakból egymáshoz csatlakozó szabályos háromszögek sorát építjük: 1 háromszöghöz **3**, 2 háromszöghöz **5**, 3 háromszöghöz **7**, 4 háromszöghöz **9** gyufaszál szükséges. Egy dobozban pontosan **86 gyufaszál** van.',
  question: 'Legfeljebb hány teljes háromszögből álló sort tudunk kirakni, és hány gyufaszál marad ki?',
  visual: {
    type: 'sequence',
    elements: ['3', '5', '7', '9', '…', '≤ 86']
  },
  options: [
    '28 háromszög, 2 szál marad',
    '41 háromszög, 3 szál marad',
    '42 háromszög, 1 szál marad',
    '43 háromszög, 0 szál marad'
  ],
  answer: '42 háromszög, 1 szál marad',
  keywords: ['szabálykövetés', 'általános tag', 'egyenlőtlenség', 'maradék'],
  solution: `Az első háromszöghöz $3$ szál kell, majd minden újabb háromszöghöz csak $2$ további szál. Így $n$ háromszöghöz:
$$a_n = 2n + 1\\text{ gyufaszál szükséges.}$$

**Feltétel:**
$$2n + 1 \\le 86$$
$$2n \\le 85 \\Rightarrow n \\le 42{,}5.$$

Legfeljebb **42 teljes háromszög** rakható ki, ehhez $2 \\cdot 42 + 1 = 85$ gyufaszál kell, tehát **1 szál marad** ki.

*A 43 háromszög ($86 : 2$) elfelejti a kezdő $+1$ szálat; a 28 háromszög ($86 : 3$) pedig különálló háromszögekkel számol a közös oldalak nélkül.*`
},
{
  id: 'G8-H-K-17',
  slotId: 'H-K-17',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.6',
  title: 'Tíznapos olvasási kihívás',
  difficulty: 7,
  scenario: 'Peti egy **365 oldalas** regényt pontosan **10 nap** alatt olvas el. Az 1. napon elolvas valamennyi oldalt, majd minden következő napon pontosan **5 oldallal többet**, mint az előző napon.',
  question: 'Hány oldalt olvasott el Peti az **utolsó (10.) napon**?',
  visual: {
    type: 'table',
    caption: 'Olvasási terv (10 nap, összesen 365 oldal)',
    headers: ['Nap', '1.', '2.', '3.', '…', '10.'],
    rows: [
      ['Oldalszám', 'x', 'x + 5', 'x + 10', '…', 'x + 45']
    ]
  },
  options: ['14 oldal', '54 oldal', '59 oldal', '64 oldal'],
  answer: '59 oldal',
  keywords: ['számtani sorozat', 'sorozat összege', 'egyenlet'],
  solution: `Legyen az 1. napon olvasott oldalszám $x$. A 10. napon $x + 9 \\cdot 5 = x + 45$ oldalt olvas.

**A 10 nap összegének képlete:**
$$S_{10} = \\frac{10 \\cdot (x + x + 45)}{2} = 5 \\cdot (2x + 45) = 10x + 225.$$

**Egyenlet:**
$$10x + 225 = 365$$
$$10x = 140 \\Rightarrow x = 14\\text{ oldal (1. nap)}.$$

**A 10. nap oldalszáma:** $14 + 45 = \\mathbf{59\\text{ oldal}}$.

*A 14 oldal az 1. nap eredménye, a 64 oldal pedig tipikus hiba, ha a 10. napra $x + 10 \\cdot 5$-öt írunk $x + 9 \\cdot 5$ helyett.*`
},
{
  id: 'G8-H-K-18',
  slotId: 'H-K-18',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.1',
  thinkingSub: '3.6',
  title: 'Fehér csempék szürke keretben',
  difficulty: 7,
  scenario: 'Négyzet alakú fehér csempékből $n \\times n$-es belső négyzetet rakunk ki, majd egyetlen sor szürke csempével körbekeretezzük. Az 1. mintában ($1 \\times 1$ fehér) 8 szürke, a 2. mintában ($2 \\times 2$ fehér) 12 szürke, a 3. mintában ($3 \\times 3$ fehér) 16 szürke csempe alkotja a keretet.',
  question: 'Hány **fehér** csempe van abban a mintában, amelyben a szürke kerethez pontosan **60 csempét** használtak fel?',
  visual: {
    type: 'figure',
    width: 14,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 1],
          [3, 1],
          [3, 4],
          [0, 4]
        ],
        fill: '#cbd5e1',
        stroke: '#475569'
      },
      {
        kind: 'polygon',
        points: [
          [1, 2],
          [2, 2],
          [2, 3],
          [1, 3]
        ],
        fill: '#ffffff',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [1.5, 0.4],
        text: 'n = 1 (8 szürke)',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [4, 0.5],
          [8, 0.5],
          [8, 4.5],
          [4, 4.5]
        ],
        fill: '#cbd5e1',
        stroke: '#475569'
      },
      {
        kind: 'polygon',
        points: [
          [5, 1.5],
          [7, 1.5],
          [7, 3.5],
          [5, 3.5]
        ],
        fill: '#ffffff',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [6, 0],
        text: 'n = 2 (12 szürke)',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [9, 0],
          [14, 0],
          [14, 5],
          [9, 5]
        ],
        fill: '#cbd5e1',
        stroke: '#475569'
      },
      {
        kind: 'polygon',
        points: [
          [10, 1],
          [13, 1],
          [13, 4],
          [10, 4]
        ],
        fill: '#ffffff',
        stroke: '#1e40af'
      },
      {
        kind: 'text',
        at: [11.5, -0.5],
        text: 'n = 3 (16 szürke)',
        size: 11
      }
    ]
  },
  options: ['169 db', '196 db', '225 db', '256 db'],
  answer: '196 db',
  keywords: ['mintázat', 'általános szabály', 'négyzetszám'],
  solution: `**1. A szürke keret szabálya:**
A belső négyzet 4 oldala mentén $4 \\cdot n$ szürke csempe van, plusz a 4 sarokban 4 darab:
$$\\text{szürke} = 4n + 4.$$

**2. A belső négyzet oldalhossza ($n$):**
$$4n + 4 = 60 \\Rightarrow 4n = 56 \\Rightarrow n = 14.$$

**3. A fehér csempék száma:**
$$n^2 = 14^2 = \\mathbf{196\\text{ db}}.$$

*A 225 ($15^2$) akkor adódik, ha megfeledkezünk a 4 sarokcsempéről ($60 : 4 = 15$); a 256 ($16^2$) a teljes, kerettel együtt mért $(n + 2)^2$ csempeszám.*`
},
{
  id: 'G8-H-K-19',
  slotId: 'H-K-19',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.2',
  thinkingSub: '3.2',
  title: 'Két térkép méretaránya',
  difficulty: 5,
  scenario: 'Egy erdei tanösvény hossza az **A térképen**, amelynek méretaránya **1 : 25 000**, pontosan **12 cm**. Ugyanez a tanösvény egy másik, **B jelű** térképen **7,5 cm** hosszú.',
  question: 'Mekkora a **B térkép** méretaránya?',
  visual: {
    type: 'table',
    caption: 'Ugyanazon tanösvény hossza két térképen',
    headers: ['Térkép', 'Méretarány', 'Térképi hossz'],
    rows: [
      ['A térkép', '1 : 25 000', '12 cm'],
      ['B térkép', '1 : ?', '7,5 cm']
    ]
  },
  options: ['1 : 15 625', '1 : 32 500', '1 : 40 000', '1 : 50 000'],
  answer: '1 : 40 000',
  keywords: ['méretarány', 'fordított arányosság', 'átváltás'],
  solution: `**1. A tanösvény valódi hossza az A térképből:**
$$12\\text{ cm} \\cdot 25\\,000 = 300\\,000\\text{ cm}\\ (= 3\\text{ km}).$$

**2. A B térkép méretaránya:**
Ha $7{,}5\\text{ cm}$ felel meg $300\\,000\\text{ cm}$-nek, akkor $1\\text{ cm}$ a valóságban:
$$\\frac{300\\,000}{7{,}5} = 40\\,000\\text{ cm}.$$

A B térkép méretaránya tehát **1 : 40 000**.

*Az 1 : 15 625 ($25\\,000 \\cdot 7{,}5 : 12$) egyenes arányossággal számolt hiba — pedig ha a rajzon rövidebb az út, a térkép jobban kicsinyít, tehát a nevező nagyobb.*`
},
{
  id: 'G8-H-K-20',
  slotId: 'H-K-20',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.2',
  thinkingSub: '3.4',
  title: 'Két lineáris függvény metszéspontja',
  difficulty: 6,
  scenario: 'A koordináta-rendszerben két egyenes egy-egy szakaszát rajzoltuk meg. Az $f$ egyenes átmegy az $A(0; -1)$ és $B(2; 3)$ pontokon, a $g$ egyenes pedig a $C(0; 8)$ és $D(4; 4)$ pontokon.',
  question: 'Mik az $f$ és a $g$ egyenes metszéspontjának koordinátái?',
  visual: {
    type: 'coordinateGrid',
    xMin: -1,
    xMax: 6,
    yMin: -2,
    yMax: 9,
    points: [
      {
        label: 'A',
        x: 0,
        y: -1,
        color: '#2563eb'
      },
      {
        label: 'B',
        x: 2,
        y: 3,
        color: '#2563eb'
      },
      {
        label: 'C',
        x: 0,
        y: 8,
        color: '#ef4444'
      },
      {
        label: 'D',
        x: 4,
        y: 4,
        color: '#ef4444'
      }
    ],
    lines: [
      {
        x1: 0,
        y1: -1,
        x2: 2,
        y2: 3,
        color: '#2563eb'
      },
      {
        x1: 0,
        y1: 8,
        x2: 4,
        y2: 4,
        color: '#ef4444'
      }
    ]
  },
  options: ['(2; 6)', '(3; 4)', '(3; 5)', '(4; 7)'],
  answer: '(3; 5)',
  keywords: ['lineáris függvény', 'meredekség', 'metszéspont', 'koordináta-rendszer'],
  solution: `**1. Az $f$ egyenes egyenlete:**
Meredekség: $m_f = \\frac{3 - (-1)}{2 - 0} = 2$, $y$-tengelymetszet: $-1$.
$$f(x) = 2x - 1.$$

**2. A $g$ egyenes egyenlete:**
Meredekség: $m_g = \\frac{4 - 8}{4 - 0} = -1$, $y$-tengelymetszet: $8$.
$$g(x) = -x + 8.$$

**3. Metszéspont:**
$$2x - 1 = -x + 8 \\Rightarrow 3x = 9 \\Rightarrow x = 3.$$
$$y = 2 \\cdot 3 - 1 = 5.$$

A metszéspont koordinátái: **$(3; 5)$**.

*A $(2; 6)$ csak a $g$ egyenesre, a $(4; 7)$ csak az $f$ egyenesre illeszkedik — a metszéspontnak mindkét szabályt egyszerre kell kielégítenie.*`
},
{
  id: 'G8-H-K-21',
  slotId: 'H-K-21',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.3',
  thinkingSub: '3.2',
  title: 'Nettó ár és kétféle áfakulcs',
  difficulty: 6,
  scenario: 'Egy fülhallgató **27% ÁFÁ-val** növelt (bruttó) ára itthon **31 750 Ft**. Egy másik országban ugyanerre a nettó árra csak **18% ÁFA** rakódik.',
  question: 'Mennyivel lenne olcsóbb a fülhallgató a 18%-os ÁFÁ-val?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Bruttó ár (27% ÁFA)',
        price: '31 750 Ft'
      },
      {
        label: 'Másik ország (18% ÁFA)',
        price: '? Ft'
      }
    ]
  },
  options: ['1 950 Ft', '2 250 Ft', '2 500 Ft', '2 858 Ft'],
  answer: '2 250 Ft',
  keywords: ['százalékalap', 'ÁFA', 'nettó ár', 'különbség'],
  solution: `**1. A nettó ár (100%) kiszámítása:**
A $31\\,750\\text{ Ft}$ a nettó ár $127\\%$-a:
$$\\text{nettó} = \\frac{31\\,750}{1{,}27} = 25\\,000\\text{ Ft}.$$

**2. A 18%-os bruttó ár és a különbség:**
$$25\\,000 \\cdot 1{,}18 = 29\\,500\\text{ Ft}.$$
$$31\\,750 - 29\\,500 = \\mathbf{2\\,250\\text{ Ft}}$$
(vagy közvetlenül: a nettó ár $27\\% - 18\\% = 9\\%$-a, azaz $25\\,000 \\cdot 0{,}09 = 2\\,250\\text{ Ft}$).

*A 2 858 Ft tipikus hiba: a bruttó árból ($31\\,750\\text{ Ft}$) számol $9\\%$-ot, holott az ÁFA mindig a nettó árra vetül.*`
},
{
  id: 'G8-H-K-22',
  slotId: 'H-K-22',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Sebesség és üzemanyag-költség',
  difficulty: 5,
  scenario: 'Egy személyautó 100 km-re vetített üzemanyag-fogyasztását (liter) mérték különböző állandó sebességeknél (lásd a grafikont). Az autóval egy **250 km**-es utat tesznek meg, az üzemanyag ára **600 Ft/liter**.',
  question: 'Mennyivel kerül többe az üzemanyag, ha 130 km/h-val haladnak, mintha 90 km/h-val mennének?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Fogyasztás (L / 100 km)',
        color: '#2563eb',
        points: [
          {
            x: '50',
            y: 6
          },
          {
            x: '70',
            y: 5.2
          },
          {
            x: '90',
            y: 5.5
          },
          {
            x: '110',
            y: 6.6
          },
          {
            x: '130',
            y: 8.2
          }
        ]
      }
    ],
    xLabel: 'Sebesség (km/h)',
    yLabel: 'Fogyasztás (L / 100 km)',
    yMin: 0,
    yMax: 10
  },
  options: ['1 620 Ft', '3 240 Ft', '4 050 Ft', '4 500 Ft'],
  answer: '4 050 Ft',
  keywords: ['grafikon leolvasása', 'fogyasztás', 'költségszámítás'],
  solution: `**1. Leolvasás a grafikonról (100 km-re):**
- $90\\text{ km/h}$-nál: $5{,}5\\text{ L}$,
- $130\\text{ km/h}$-nál: $8{,}2\\text{ L}$.

A különbség 100 km-en: $8{,}2 - 5{,}5 = 2{,}7\\text{ L}$.

**2. Különbség 250 km-en:**
$$2{,}7 \\cdot 2{,}5 = 6{,}75\\text{ L}.$$

**3. Költségkülönbség:**
$$6{,}75 \\cdot 600 = \\mathbf{4\\,050\\text{ Ft}}.$$

*Az 1 620 Ft csak 100 km-re számolt többletköltség ($2{,}7 \\cdot 600$), a 3 240 Ft pedig 200 km-re vonatkozik.*`
},
{
  id: 'G8-H-K-23',
  slotId: 'H-K-23',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Utolérés az autópályán',
  difficulty: 7,
  scenario: 'Egy teherautó állandó **80 km/h** sebességgel elindul egy autópálya-pihenőhelyről. **45 perccel később** ugyaninnen, ugyanabba az irányba elindul egy személyautó állandó **110 km/h** sebességgel.',
  question: 'A személyautó indulásától számítva hány óra múlva éri utol a teherautót, és milyen messze a pihenőhelytől?',
  visual: {
    type: 'formula',
    formula: 's = v · t',
    variables: [
      {
        name: 'Teherautó',
        desc: 'v₁ = 80 km/h, előny: 45 perc (0,75 óra)'
      },
      {
        name: 'Személyautó',
        desc: 'v₂ = 110 km/h, utolérés ideje: t'
      }
    ]
  },
  options: [
    '1,5 óra múlva, 165 km-re',
    '2 óra múlva, 160 km-re',
    '2 óra múlva, 220 km-re',
    '2,75 óra múlva, 220 km-re'
  ],
  answer: '2 óra múlva, 220 km-re',
  keywords: ['utolérés', 'elsőfokú egyenlet', 'sebesség'],
  solution: `Jelölje $t$ (órában) a személyautó indulásától az utolérésig eltelt időt. Ekkor a teherautó már $t + 0{,}75$ órája halad.

**Egyenlet a megtett utak egyenlőségére:**
$$110 \\cdot t = 80 \\cdot (t + 0{,}75)$$
$$110t = 80t + 60$$
$$30t = 60 \\Rightarrow t = \\mathbf{2\\text{ óra}}.$$

**Távolság a pihenőhelytől:**
$$s = 110 \\cdot 2 = \\mathbf{220\\text{ km}}.$$

*A „2 óra, 160 km” a teherautó 2 óra alatti útja (az előny nélkül); a „2,75 óra” pedig a teherautó indulásától mért idő, nem a személyautóétól.*`
},
{
  id: 'G8-H-K-24',
  slotId: 'H-K-24',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Medence töltése nyitott lefolyóval',
  difficulty: 7,
  scenario: 'Egy üres, **18 m³**-es medencébe a vastag csapból percenként **60 liter**, a vékonyabb csapból percenként **40 liter** víz folyik. A nyitva felejtett lefolyón percenként **25 liter** víz távozik. Mindkét csapot egyszerre nyitják meg, majd pontosan **2 óra múlva** észreveszik és elzárják a lefolyót.',
  question: 'A lefolyó elzárásától számítva még hány percig kell tölteni a medencét, hogy színültig megteljen?',
  visual: {
    type: 'pool',
    volumeM3: 18,
    flowLmin: 100
  },
  options: ['60 perc', '90 perc', '120 perc', '180 perc'],
  answer: '90 perc',
  keywords: ['térfogat-átváltás', 'töltési sebesség', 'többlépéses folyamat'],
  solution: `**1. Térfogat literben:**
$$18\\text{ m}^3 = 18\\,000\\text{ liter}.$$

**2. Vízmennyiség az első 2 óra (120 perc) után:**
Nyitott lefolyóval a nettó töltés $60 + 40 - 25 = 75\\text{ L/perc}$.
$$120 \\cdot 75 = 9\\,000\\text{ liter}.$$

**3. Hátralévő térfogat és idő zárt lefolyóval:**
Hátravan: $18\\,000 - 9\\,000 = 9\\,000\\text{ liter}$.
Zárt lefolyóval a töltés $60 + 40 = 100\\text{ L/perc}$:
$$\\frac{9\\,000}{100} = \\mathbf{90\\text{ perc}}.$$

*A 120 perc akkor adódik, ha a második szakaszban is $75\\text{ L/perc}$-cel számolunk; a 60 perc pedig akkor, ha az első 2 órában megfeledkezünk a lefolyó veszteségéről.*`
},
{
  id: 'G8-H-K-25',
  slotId: 'H-K-25',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.6',
  title: 'Gyümölcslé-keverék töménysége',
  difficulty: 7,
  scenario: 'Egy üdítőüzemben **12 liter 20%-os** gyümölcstartalmú almaléhez **50%-os** gyümölcstartalmú almasűrítményt kevernek úgy, hogy a kapott ital pontosan **32%-os** gyümölcstartalmú legyen.',
  question: 'Hány liter 50%-os sűrítményt kell hozzákeverni?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kiinduló almalé',
        formula: '12 L · 20%'
      },
      {
        label: 'Sűrítmény',
        formula: 'x L · 50%'
      },
      {
        label: 'Kész keverék',
        formula: '(12 + x) L · 32%'
      }
    ]
  },
  options: ['6 liter', '8 liter', '10 liter', '12 liter'],
  answer: '8 liter',
  keywords: ['keverési egyenlet', 'százalék', 'elsőfokú egyenlet'],
  solution: `Jelölje $x$ a hozzákevert 50%-os sűrítmény mennyiségét literben. A tiszta gyümölcstartalom megmarad:

$$12 \\cdot 0{,}20 + x \\cdot 0{,}50 = (12 + x) \\cdot 0{,}32$$
$$2{,}4 + 0{,}5x = 3{,}84 + 0{,}32x$$
$$0{,}18x = 1{,}44$$
$$x = \\frac{1{,}44}{0{,}18} = \\mathbf{8\\text{ liter}}.$$

Ellenőrzés: $2{,}4 + 4{,}0 = 6{,}4\\text{ L}$ gyümölcs $12 + 8 = 20\\text{ L}$ italban, és $\\frac{6{,}4}{20} = 0{,}32 = 32\\%$.

*A 12 liter akkor lenne jó, ha a két töménység számtani közepét ($35\\%$-ot) szeretnénk elérni — de a $32\\%$ közelebb van a $20\\%$-hoz, ezért kevesebb sűrítmény kell.*`
},
{
  id: 'G8-H-K-26',
  slotId: 'H-K-26',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Hattal osztható számok összege',
  difficulty: 5,
  scenario: 'Egy ellenőrző algoritmus az összes **18-tól 96-ig** terjedő, **6-tal osztható** egész számot összeadja (a 18-at és a 96-ot is beleértve).',
  question: 'Mennyi lesz a program által kiszámított összeg?',
  visual: {
    type: 'sequence',
    elements: ['18', '24', '30', '…', '90', '96']
  },
  options: ['702', '741', '798', '1596'],
  answer: '798',
  keywords: ['számtani sorozat', 'összegképlet', 'oszthatóság'],
  solution: `A számok egy számtani sorozatot alkotnak, ahol $a_1 = 18$, $a_n = 96$, a különbség $d = 6$.

**Tagok száma:** $18 = 6 \\cdot 3$ és $96 = 6 \\cdot 16$, tehát $n = 16 - 3 + 1 = 14$ darab szám van.

**Összeg (Gauss-módszerrel):**
$$S = \\frac{(a_1 + a_n) \\cdot n}{2} = \\frac{(18 + 96) \\cdot 14}{2} = 114 \\cdot 7 = \\mathbf{798}.$$

*A 741 akkor adódik, ha a tagszámot hibásan $16 - 3 = 13$-nak vesszük; az 1596 pedig a 2-vel való osztás elmaradásából jön.*`
},
{
  id: 'G8-H-K-27',
  slotId: 'H-K-27',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Koncertterem ülőhelyei és bevétele',
  difficulty: 6,
  scenario: 'Egy új koncertteremben **12 sor** van. Az 1. sorban **16 szék** áll, és minden további sorban **2 székkel több**, mint az előzőben. Az első **4 sorba** a kiemelt jegy **6 000 Ft**, az 5–12. sorba a normál jegy **4 000 Ft**.',
  question: 'Mennyi a teljes jegybevétel teltház esetén?',
  visual: {
    type: 'table',
    caption: 'Koncertterem nézőtéri adatai',
    headers: ['Zóna', 'Sorok', 'Székek az 1. sorában', 'Jegyár'],
    rows: [
      ['Kiemelt', '1–4. sor', '16 db (+2 / sor)', '6 000 Ft'],
      ['Normál', '5–12. sor', '24 db (+2 / sor)', '4 000 Ft']
    ]
  },
  options: ['1 296 000 Ft', '1 448 000 Ft', '1 520 000 Ft', '1 620 000 Ft'],
  answer: '1 448 000 Ft',
  keywords: ['számtani sorozat', 'összeg', 'bevétel'],
  solution: `**1. Kiemelt zóna (1–4. sor):** a székek száma $16, 18, 20, 22$.
$$S_4 = \\frac{(16 + 22) \\cdot 4}{2} = 38 \\cdot 2 = 76\\text{ szék}.$$

**2. Összes szék (1–12. sor):** a 12. sorban $a_{12} = 16 + 11 \\cdot 2 = 38$ szék van.
$$S_{12} = \\frac{(16 + 38) \\cdot 12}{2} = 54 \\cdot 6 = 324\\text{ szék}.$$

**3. Normál zóna (5–12. sor):** $324 - 76 = 248$ szék.

**4. Teljes bevétel:**
$$76 \\cdot 6000 + 248 \\cdot 4000 = 456\\,000 + 992\\,000 = \\mathbf{1\\,448\\,000\\text{ Ft}}.$$

*Az 1 620 000 Ft az 5 000 Ft-os átlagár hibás alkalmazása ($324 \\cdot 5000$), pedig a két zónában nem azonos a székek száma.*`
},
{
  id: 'G8-H-K-28',
  slotId: 'H-K-28',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.6',
  title: 'Kilátó lépcsőfokai — hányadik pihenő?',
  difficulty: 6,
  scenario: 'Egy hegyi kilátóhoz vezető lépcsősoron a pihenők közötti szakaszok egyre hosszabbak: az 1. szakasz **12 fok**, a 2. szakasz **16 fok**, a 3. szakasz **20 fok**, és minden további szakasz **4 fokkal hosszabb** az előzőnél. Máté a kiindulóponttól indulva eddig pontosan **252 lépcsőfokot** mászott meg, és éppen egy pihenőnél áll.',
  question: 'Hányadik pihenőnél áll Máté?',
  visual: {
    type: 'sequence',
    elements: ['12', '16', '20', '24', '…', '?']
  },
  options: ['7. pihenőnél', '8. pihenőnél', '9. pihenőnél', '10. pihenőnél'],
  answer: '9. pihenőnél',
  keywords: ['számtani sorozat', 'sorszám', 'összeg'],
  solution: `A $k$-adik szakasz hossza $a_k = 12 + (k - 1) \\cdot 4 = 4k + 8$.

Az első $n$ szakasz összes lépcsőfoka:
$$S_n = \\frac{(12 + 4n + 8) \\cdot n}{2} = (2n + 10) \\cdot n = 2n^2 + 10n.$$

Keressük azt az $n$-et, amelyre $2n^2 + 10n = 252$, azaz $n(n + 5) = 126$:
- $n = 8$: $8 \\cdot 13 = 104$ ($S_8 = 208$ fok — még kevés),
- $n = 9$: $9 \\cdot 14 = 126$ ($S_9 = 252$ fok — pontosan ennyi!).

Máté tehát a **9. pihenőnél** áll.

*Az 8. pihenőnél még csak 208 fokot tett meg; a 10. pihenőig már $252 + 48 = 300$ fok lenne.*`
},
{
  id: 'G8-H-K-29',
  slotId: 'H-K-29',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.2',
  thinkingSub: '3.1',
  title: 'Teljesítménytúra — szintmetszet és érkezés',
  difficulty: 7,
  scenario: 'Balázs és Nelli egy **30 km-es** körtúrán indulnak **8:00-kor**. Az útvonal vázlatán a **4. ellenőrző pont** (Vörös-szikla) a teljes táv pontosan **3/5 részénél** található, az **5. ellenőrző pont** (Bükk-nyereg) pedig a Vörös-sziklától a célig hátralévő szakasz **felénél**. Átlagos haladási sebességük **4,5 km/h**, és a 3. ellenőrző ponton **20 percet** pihennek.',
  question: 'Mikor érnek el várhatóan az 5. ellenőrző ponthoz (Bükk-nyereghez)?',
  visual: {
    type: 'figure',
    width: 11,
    height: 4.5,
    grid: false,
    shapes: [
      {
        kind: 'line',
        from: [0.5, 0.8],
        to: [10.5, 0.8],
        color: '#64748b',
        width: 1.5,
        arrow: true
      },
      {
        kind: 'line',
        from: [0.5, 0.8],
        to: [2.5, 2.2],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [2.5, 2.2],
        to: [4.5, 1.8],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [4.5, 1.8],
        to: [6.5, 3.4],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [6.5, 3.4],
        to: [8.5, 2.7],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [8.5, 2.7],
        to: [10.5, 0.8],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'point',
        at: [0.5, 0.8],
        label: 'Rajt (0 km)',
        color: '#16a34a'
      },
      {
        kind: 'point',
        at: [6.5, 3.4],
        label: '4. pont (3/5)',
        color: '#0891b2'
      },
      {
        kind: 'point',
        at: [8.5, 2.7],
        label: '5. pont (?)',
        color: '#ef4444'
      },
      {
        kind: 'point',
        at: [10.5, 0.8],
        label: 'Cél (30 km)',
        color: '#16a34a'
      },
      {
        kind: 'text',
        at: [5.5, 0.3],
        text: 'Teljes táv: 30 km  |  Átlagsebesség: 4,5 km/h  |  Pihenő: 20 perc',
        size: 11,
        color: '#475569'
      }
    ]
  },
  options: ['12:20', '13:20', '13:40', '14:00'],
  answer: '13:40',
  keywords: ['méretarány', 'arányos osztás', 'sebesség', 'időszámítás'],
  solution: `**1. Az ellenőrző pontok távolsága a rajttól:**
- 4. pont: $\\frac{3}{5} \\cdot 30 = 18$ km.
- A 4. ponttól a célig hátralévő út: $30 - 18 = 12$ km, ennek fele $6$ km.
- 5. pont távolsága a rajttól: $18 + 6 = 24$ km.

**2. Menetidő 24 km-re $4{,}5$ km/h sebességgel:**
$$t = \\frac{24}{4{,}5} = \\frac{48}{9} = \\frac{16}{3}\\text{ óra} = 5\\text{ óra }20\\text{ perc}.$$

**3. Érkezés a 20 perces pihenővel együtt:**
$$8{:}00 + 5\\text{ óra }20\\text{ perc} + 20\\text{ perc} = \\mathbf{13{:}40}.$$

*A 13:20 a 20 perces pihenő elfelejtéséből adódik; a 12:20 a 4. pont (18 km) érkezési ideje.*`
},
{
  id: 'G8-H-K-30',
  slotId: 'H-K-30',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.1',
  title: 'Edzésidő és nyugalmi pulzus',
  difficulty: 5,
  scenario: 'Egy sportorvosi vizsgálaton 10 nyolcadikos tanuló heti edzésóráit és nyugalmi pulzusát (ütés/perc) ábrázolták az alábbi pontdiagramon.',
  question: 'Melyik állítás **IGAZ** a pontdiagramon látható összefüggésre?',
  visual: {
    type: 'scatterPlot',
    xMin: 0,
    xMax: 10,
    yMin: 55,
    yMax: 85,
    xLabel: 'Heti edzésidő (óra)',
    yLabel: 'Nyugalmi pulzus (ütés/perc)',
    points: [
      {
        x: 1,
        y: 82
      },
      {
        x: 2,
        y: 79
      },
      {
        x: 3,
        y: 76
      },
      {
        x: 4,
        y: 74
      },
      {
        x: 5,
        y: 71
      },
      {
        x: 6,
        y: 69
      },
      {
        x: 7,
        y: 66
      },
      {
        x: 8,
        y: 64
      },
      {
        x: 9,
        y: 62
      },
      {
        x: 10,
        y: 59
      }
    ]
  },
  options: [
    'A két mennyiség fordítottan arányos, mert a szorzatuk állandó.',
    'A heti edzésidő 2 órás növekedése átlagosan kb. 5 ütés/perccel alacsonyabb pulzussal jár.',
    'Minél többet edz egy tanuló, annál magasabb a nyugalmi pulzusa.',
    'Az adatok alapján 0 óra edzésnél kb. 60 ütés/perc nyugalmi pulzus várható.'
  ],
  answer: 'A heti edzésidő 2 órás növekedése átlagosan kb. 5 ütés/perccel alacsonyabb pulzussal jár.',
  keywords: ['pontdiagram', 'lineáris trend', 'meredekség', 'értékelés'],
  solution: `A pontok közel egy csökkenő egyenesre illeszkednek:
- $x = 1$ óránál $y = 82$, $x = 10$ óránál $y = 59$.
- Az átlagos változás 9 óra alatt $59 - 82 = -23$ ütés/perc, azaz óránként kb. $-2{,}5$ ütés/perc.
- Így **2 órás** növekedés kb. $2 \\cdot (-2{,}5) = \\mathbf{-5}$ ütés/perc változást jelent.

**Miért hamis a többi?**
- Nem fordított arányosság, mert $1 \\cdot 82 = 82 \\neq 10 \\cdot 59 = 590$.
- A trend csökkenő (negatív), nem növekvő.
- $0$ órára visszavezetve kb. $84$–$85$ ütés/perc adódik, nem $60$.`
},
{
  id: 'G8-H-K-31',
  slotId: 'H-K-31',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Képernyőidő és reakcióidő — modellválasztás',
  difficulty: 6,
  scenario: 'Egy kísérletben 8 diák esti képernyőidejét ($x$, órában) és másnapi átlagos reakcióidejét ($y$, századmásodpercben) rögzítették. A pontdiagram egy lineáris összefüggést sejtet.',
  question: 'Melyik képlet illeszkedik legjobban a pontokra, és mennyi lenne ez alapján a várható reakcióidő **5 óra** képernyőidőnél?',
  visual: {
    type: 'scatterPlot',
    xMin: 0,
    xMax: 5,
    yMin: 15,
    yMax: 40,
    xLabel: 'Esti képernyőidő (óra)',
    yLabel: 'Reakcióidő (századmásodperc)',
    points: [
      {
        x: 0.5,
        y: 22
      },
      {
        x: 1,
        y: 25
      },
      {
        x: 1.5,
        y: 26
      },
      {
        x: 2,
        y: 27
      },
      {
        x: 2.5,
        y: 31
      },
      {
        x: 3,
        y: 32
      },
      {
        x: 3.5,
        y: 33
      },
      {
        x: 4,
        y: 36
      }
    ]
  },
  options: [
    'y = 2x + 20, így 5 óránál 30 századmásodperc',
    'y = 4x + 16, így 5 óránál 36 századmásodperc',
    'y = 4x + 20, így 5 óránál 40 századmásodperc',
    'y = 5x + 18, így 5 óránál 43 századmásodperc'
  ],
  answer: 'y = 4x + 20, így 5 óránál 40 századmásodperc',
  keywords: ['lineáris modell', 'pontdiagram', 'becslés', 'függvény'],
  solution: `Olvassuk le a trend elejét és végét:
- $x = 0{,}5$ óránál $y = 22$,
- $x = 4$ óránál $y = 36$.

**Meredekség:**
$$m = \\frac{36 - 22}{4 - 0{,}5} = \\frac{14}{3{,}5} = 4.$$

**Tengelymetszet ($b$):** $22 = 4 \\cdot 0{,}5 + b \\implies b = 20$.
A legjobban illeszkedő képlet tehát $y = 4x + 20$ (ellenőrzés: $x = 3$-nál $4 \\cdot 3 + 20 = 32$, pontosan ott van a pont!).

**Előrejelzés $x = 5$-re:** $y = 4 \\cdot 5 + 20 = \\mathbf{40}$ századmásodperc.

*A $4x + 16$ minden pontnál 4 egységgel a mért értékek alatt haladna.*`
},
{
  id: 'G8-H-K-32',
  slotId: 'H-K-32',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.2',
  title: 'Két elektromos roller merülése',
  difficulty: 6,
  scenario: 'Két elektromos roller (A és B típus) akkumulátorának töltöttségét (%) figyelték a megtett távolság függvényében. Az A típus teljesen feltöltve (100%), a B típus 80%-os töltöttséggel indult, és mindkettő egyenletesen merül.',
  question: 'Hány kilométer megtétele után lesz pontosan **azonos** a két roller töltöttsége, és hány százalékon?',
  visual: {
    type: 'lineChart',
    xLabel: 'Megtett út (km)',
    yLabel: 'Töltöttség (%)',
    yMin: 0,
    yMax: 100,
    series: [
      {
        name: 'A típus',
        color: '#2563eb',
        points: [
          {
            x: '0',
            y: 100
          },
          {
            x: '10',
            y: 80
          },
          {
            x: '20',
            y: 60
          },
          {
            x: '30',
            y: 40
          },
          {
            x: '40',
            y: 20
          },
          {
            x: '50',
            y: 0
          }
        ]
      },
      {
        name: 'B típus',
        color: '#ef4444',
        points: [
          {
            x: '0',
            y: 80
          },
          {
            x: '10',
            y: 68
          },
          {
            x: '20',
            y: 56
          },
          {
            x: '30',
            y: 44
          },
          {
            x: '40',
            y: 32
          },
          {
            x: '50',
            y: 20
          }
        ]
      }
    ]
  },
  options: ['20 km után, 60%-nál', '24 km után, 52%-nál', '25 km után, 50%-nál', '30 km után, 42%-nál'],
  answer: '25 km után, 50%-nál',
  keywords: ['vonaldiagram', 'lineáris függvény', 'metszéspont'],
  solution: `Írjuk fel mindkét roller töltöttségét a megtett út ($x$, km) függvényében:
- **A típus:** 10 km alatt $20\\%$-ot merül ($2\\%$/km) $\\implies y_A = 100 - 2x$.
- **B típus:** 10 km alatt $12\\%$-ot merül ($1{,}2\\%$/km) $\\implies y_B = 80 - 1{,}2x$.

**Metszéspont ($y_A = y_B$):**
$$100 - 2x = 80 - 1{,}2x \\implies 20 = 0{,}8x \\implies x = \\frac{20}{0{,}8} = \\mathbf{25\\text{ km}}.$$

**Közös töltöttség:** $y = 100 - 2 \\cdot 25 = \\mathbf{50\\%}$.

*A grafikonon is látszik: 20 km-nél még A van feljebb (60% vs. 56%), 30 km-nél már B (44% vs. 40%), pontosan félúton metszik egymást.*`
},
{
  id: 'G8-H-K-33',
  slotId: 'H-K-33',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.3',
  thinkingSub: '3.2',
  title: 'Tavasz–őszi árváltozás visszafelé',
  difficulty: 6,
  scenario: 'Egy kerékpár árát tavasszal **20%-kal megemelték**, majd ősszel a megemelt árból **25% kedvezményt** adtak. Így az őszi akciós ár **108 000 Ft** lett.',
  question: 'Mennyi volt a kerékpár eredeti (emelés előtti) ára, és hogyan viszonyul ehhez a végső ár?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. lépés (tavasz)',
        formula: 'eredeti ár · 1,20',
        result: '+20%'
      },
      {
        label: '2. lépés (ősz)',
        formula: 'új ár · 0,75',
        result: '108 000 Ft'
      }
    ]
  },
  options: [
    '113 400 Ft (5%-kal alacsonyabb a végső ár)',
    '113 684 Ft (5%-kal alacsonyabb a végső ár)',
    '118 800 Ft (10%-kal magasabb a végső ár)',
    '120 000 Ft (10%-kal alacsonyabb a végső ár)'
  ],
  answer: '120 000 Ft (10%-kal alacsonyabb a végső ár)',
  keywords: ['százalékszámítás', 'százalékalap', 'egymást követő változás'],
  solution: `Jelölje $x$ az eredeti árat! A két változás szorzótényezőinek szorzata:
$$1{,}20 \\cdot 0{,}75 = 0{,}90.$$

Tehát a végső ár az eredeti ár **$90\\%$-a**, azaz **10%-kal alacsonyabb** az eredetinél!

**Eredeti ár kiszámítása:**
$$0{,}90 \\cdot x = 108\\,000 \\implies x = \\frac{108\\,000}{0{,}90} = \\mathbf{120\\,000\\text{ Ft}}.$$

*Tipikus hiba összeadni a százalékokat ($+20\\% - 25\\% = -5\\%$), mert a 25%-os csökkentés már a megemelt, nagyobb alapra vonatkozik.*`
},
{
  id: 'G8-H-K-34',
  slotId: 'H-K-34',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Anya és lánya — két időpontban',
  difficulty: 5,
  scenario: 'Dóra édesanyja jelenleg **3-szor olyan idős**, mint Dóra. **6 év múlva** az édesanya már csak **2,5-szer** lesz idősebb Dóránál.',
  question: 'Hány éves lesz Dóra **6 év múlva**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Most',
        formula: 'Anya = 3 · Dóra',
        result: 'x és 3x'
      },
      {
        label: '6 év múlva',
        formula: 'Anya + 6 = 2,5 · (Dóra + 6)',
        result: 'x + 6 = ?'
      }
    ]
  },
  options: ['12 éves', '18 éves', '24 éves', '30 éves'],
  answer: '24 éves',
  keywords: ['egyenlet', 'életkoros feladat', 'szöveges feladat'],
  solution: `Legyen Dóra jelenlegi életkora $x$, ekkor az édesanyja most $3x$ éves.

**6 év múlva:** Dóra $x + 6$, az édesanyja $3x + 6$ éves lesz.
$$3x + 6 = 2{,}5 \\cdot (x + 6)$$
$$3x + 6 = 2{,}5x + 15$$
$$0{,}5x = 9 \\implies x = 18.$$

Dóra most 18 éves, így **6 év múlva** $18 + 6 = \\mathbf{24}$ éves lesz (édesanyja pedig $54 + 6 = 60$ éves, és valóban $60 : 24 = 2{,}5$).

*A 18 éves csapda: ez Dóra jelenlegi kora, de a kérdés a 6 év múlvai életkorára vonatkozik.*`
},
{
  id: 'G8-H-K-35',
  slotId: 'H-K-35',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.1',
  thinkingSub: '3.2',
  title: 'Sportpálya kerítése és oszlopai',
  difficulty: 7,
  scenario: 'Egy téglalap alakú sportpályát körbekerítenek, de az egyik hosszabb oldalon kihagynak egy **4 m** széles kapunyílást (a kapu két szélén is áll egy-egy oszlop). A kerítés hossza $L = 2a + 2b - 4$, az oszlopok közötti távolság mindenhol pontosan **2 m**. A pálya szélessége $b = 18\\text{ m}$, és összesen **55 darab** oszlopot használtak fel.',
  question: 'Mekkora a sportpálya $a$ hossza?',
  visual: {
    type: 'formula',
    formula: 'L = 2a + 2b − 4   és   N = L : 2 + 1',
    variables: [
      {
        name: 'a, b',
        desc: 'a pálya hossza és szélessége (m)'
      },
      {
        name: 'L',
        desc: 'a kerítés tényleges hossza a kapu nélkül (m)'
      },
      {
        name: 'N',
        desc: 'az oszlopok száma (nyitott töröttvonal: 55 db)'
      }
    ]
  },
  options: ['34 m', '38 m', '39 m', '40 m'],
  answer: '38 m',
  keywords: ['képletátrendezés', 'oszlopköz', 'kerület'],
  solution: `A 4 m-es kapunyílás miatt a kerítés egy **nyitott** töröttvonal, amelynek két végén áll a kapu két oszlopa. Ezért az oszlopok száma 1-gyel több, mint a 2 méteres közök száma:
$$N = \\frac{L}{2} + 1 \\implies 55 = \\frac{L}{2} + 1 \\implies \\frac{L}{2} = 54 \\implies L = 108\\text{ m}.$$

Helyettesítsük be $L = 108$-at és $b = 18$-at a kerítés hosszának képletébe:
$$2a + 2 \\cdot 18 - 4 = 108$$
$$2a + 32 = 108 \\implies 2a = 76 \\implies a = \\mathbf{38\\text{ m}}.$$

*A 39 m akkor jön ki, ha zárt kerítésként $L = 55 \\cdot 2 = 110$-zel számolunk; a 34 m pedig a kapu téves hozzáadásából ($2a + 36 + 4 = 108$).*`
},
{
  id: 'G8-H-K-36',
  slotId: 'H-K-36',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Félmaraton-edzésterv össztávja',
  difficulty: 4,
  scenario: 'Réka egy **8 hetes** futóedzéstervet követ. Az 1. héten **12,5 km-t** fut, majd minden következő héten **2,5 km-rel többet**, mint az előző héten.',
  question: 'Összesen hány kilométert fut Réka a 8 hét alatt?',
  visual: {
    type: 'sequence',
    elements: ['12,5', '15', '17,5', '20', '…', '8. hét']
  },
  options: ['140 km', '160 km', '170 km', '180 km'],
  answer: '170 km',
  keywords: ['számtani sorozat', 'összeg', 'tizedes törtek'],
  solution: `A heti távok számtani sorozatot alkotnak: $a_1 = 12{,}5$, $d = 2{,}5$, $n = 8$.

**A 8. hét távja:**
$$a_8 = 12{,}5 + 7 \\cdot 2{,}5 = 12{,}5 + 17{,}5 = 30\\text{ km}.$$

**A 8 hét össztávja:**
$$S_8 = \\frac{(a_1 + a_8) \\cdot 8}{2} = (12{,}5 + 30) \\cdot 4 = 42{,}5 \\cdot 4 = \\mathbf{170\\text{ km}}.$$

*A 180 km abból a tipikus hibából adódik, hogy a 8. hétre 7 helyett 8 lépést adunk hozzá ($12{,}5 + 8 \\cdot 2{,}5 = 32{,}5$).*`
},
{
  id: 'G8-H-K-37',
  slotId: 'H-K-37',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.6',
  title: 'Sakkverseny — új nevezők és többletmeccsek',
  difficulty: 7,
  scenario: 'Egy körmérkőzéses sakkversenyen minden résztvevő pontosan egyszer játszik mindenkivel, így $n$ játékos esetén a játszmák száma $J = \\frac{n(n - 1)}{2}$. Az eredeti nevezési listával pontosan **45 játszmát** kellett volna lejátszani, de kezdés előtt még **3 új játékos** jelentkezett.',
  question: 'Hány játszmával kell **többet** lejátszani a 3 új jelentkező miatt?',
  visual: {
    type: 'formula',
    formula: 'J = n · (n − 1) : 2',
    variables: [
      {
        name: 'n',
        desc: 'a versenyzők száma'
      },
      {
        name: 'J',
        desc: 'az összes játszma száma (eredetileg 45)'
      }
    ]
  },
  options: ['30 játszmával', '33 játszmával', '36 játszmával', '78 játszmával'],
  answer: '33 játszmával',
  keywords: ['kombinatorika', 'másodfokú összefüggés', 'sorozat'],
  solution: `**1. Eredeti létszám meghatározása:**
$$\\frac{n(n - 1)}{2} = 45 \\implies n(n - 1) = 90.$$
Két szomszédos pozitív egész szorzata 90, tehát $n = 10$ eredeti játékos volt ($10 \\cdot 9 = 90$).

**2. Új játszmaszám $10 + 3 = 13$ játékossal:**
$$J_{\\text{új}} = \\frac{13 \\cdot 12}{2} = 78\\text{ játszma}.$$

**3. Többletjátszmák száma:**
$$78 - 45 = \\mathbf{33\\text{ játszma}}.$$

*(Ellenőrzés: a 3 új játékos a 10 régivel $3 \\cdot 10 = 30$, egymással pedig $3$ meccset játszik, összesen $33$-at. A 30 ebből az egymás elleni 3 meccset felejti ki, a 78 pedig az új összmennyiség.)*`
},
{
  id: 'G8-H-K-38',
  slotId: 'H-K-38',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.2',
  title: 'Angol szavak — ismétlőnapokkal',
  difficulty: 5,
  scenario: 'Bence angol szavakat tanul: az 1. napon **10 új szót**, majd minden tanulónapon **2 szóval többet**, mint az előző tanulónapon. Minden **5. napon** azonban csak ismétel (0 új szót tanul), a következő napon pedig onnan folytatja a növelést, ahol abbahagyta (tehát a 6. napon 18 új szót tanul).',
  question: 'Hányadik napon lépi át a megtanult új szavak összszáma először a **150-et**?',
  visual: {
    type: 'sequence',
    elements: ['10', '12', '14', '16', '0', '18']
  },
  options: ['9. napon', '10. napon', '11. napon', '12. napon'],
  answer: '11. napon',
  keywords: ['szabálykövetés', 'összegzés', 'ismétlődő ciklus'],
  solution: `Követjük az új szavak napi mennyiségét és az eddigi összeget:
- **1–4. nap:** $10 + 12 + 14 + 16 = 52$ szó.
- **5. nap (ismétlés):** $+0 \\implies$ összesen $52$ szó.
- **6–9. nap:** $18 + 20 + 22 + 24 = 84$ szó $\\implies$ összesen $52 + 84 = 136$ szó.
- **10. nap (ismétlés):** $+0 \\implies$ összesen $136$ szó.
- **11. nap:** $+26$ szó $\\implies$ összesen $136 + 26 = 162 > 150$.

Bence tehát a **11. napon** lépi át először a 150 szót.

*A 9. nap az ismétlőnapok kihagyásából, a 10. nap pedig a második ismétlőnap elfelejtéséből adódik.*`
},
{
  id: 'G8-H-K-39',
  slotId: 'H-K-39',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Baktériumtenyészet — mikor éri el a határt?',
  difficulty: 6,
  scenario: 'Egy laboratóriumi mintában a baktériumok száma minden **30 percben megkétszereződik**. Délelőtt **9:00-kor** pontosan **250** baktérium van a mintában.',
  question: 'Hány órakor éri el a baktériumok száma a **32 000-et**?',
  visual: {
    type: 'sequence',
    elements: ['250', '500', '1000', '2000', '…', '32 000']
  },
  options: ['12:00', '12:30', '13:00', '16:00'],
  answer: '12:30',
  keywords: ['mértani sorozat', 'hatványozás', 'időszámítás'],
  solution: `Legyen $k$ a 30 perces időközök száma! Ekkor:
$$250 \\cdot 2^k = 32\\,000$$
$$2^k = \\frac{32\\,000}{250} = 128.$$

Mivel $2^7 = 128$, pontosan **$k = 7$ félóra** telik el, ami $7 \\cdot 30 = 210\\text{ perc} = 3\\text{ óra }30\\text{ perc}$.

**Időpont:**
$$9{:}00 + 3\\text{ óra }30\\text{ perc} = \\mathbf{12{:}30}.$$

*A 16:00 akkor jön ki, ha a 7 lépést tévesen 7 órának vesszük 7 félóra helyett.*`
},
{
  id: 'G8-H-K-40',
  slotId: 'H-K-40',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.3',
  thinkingSub: '3.2',
  title: 'Hőmérséklet és fagylaltbevétel',
  difficulty: 5,
  scenario: 'Egy cukrászda adatai szerint $16\\,^\\circ\\text{C}$ és $32\\,^\\circ\\text{C}$ között a napi eladott fagylaltgombócok száma lineárisan függ a déli hőmérséklettől: $16\\,^\\circ\\text{C}$-on **120**, $24\\,^\\circ\\text{C}$-on **280**, $32\\,^\\circ\\text{C}$-on **440** gombóc fogy. Egy gombóc ára **550 Ft**.',
  question: 'Mennyi napi bevételre számíthat a cukrászda e szabály alapján egy **29 °C-os** napon?',
  visual: {
    type: 'scatterPlot',
    xMin: 14,
    xMax: 34,
    yMin: 100,
    yMax: 460,
    xLabel: 'Déli hőmérséklet (°C)',
    yLabel: 'Eladott gombócok (db)',
    points: [
      {
        x: 16,
        y: 120
      },
      {
        x: 20,
        y: 200
      },
      {
        x: 24,
        y: 280
      },
      {
        x: 28,
        y: 360
      },
      {
        x: 32,
        y: 440
      }
    ]
  },
  options: ['198 000 Ft', '203 500 Ft', '209 000 Ft', '214 500 Ft'],
  answer: '209 000 Ft',
  keywords: ['lineáris függvény', 'meredekség', 'bevétel'],
  solution: `**1. Növekedési ütem (meredekség):**
$$\\frac{280 - 120}{24 - 16} = \\frac{160}{8} = 20\\text{ gombóc / }^\\circ\\text{C}.$$

**2. Eladott gombócok száma $29\\,^\\circ\\text{C}$-on:**
$24\\,^\\circ\\text{C}$-hoz képest $+5\\,^\\circ\\text{C}$ a különbség:
$$280 + 5 \\cdot 20 = 380\\text{ gombóc}.$$

**3. Napi bevétel:**
$$380 \\cdot 550 = \\mathbf{209\\,000\\text{ Ft}}.$$

*A 198 000 Ft a 28 °C-os érték (360 gombóc), a 214 500 Ft pedig 390 gombóc bevétele.*`
},
{
  id: 'G8-H-K-41',
  slotId: 'H-K-41',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.1',
  thinkingSub: '3.2',
  title: 'Fékút és sebesség — négyzetes képlet',
  difficulty: 6,
  scenario: 'Száraz aszfalton egy személyautó fékútját (méterben) jó közelítéssel a $d = \\frac{v^2}{160}$ képlet adja meg, ahol $v$ a fékezés előtti sebesség km/h-ban. Egy vészfékezésnél az első autó fékútja **40 méter**, egy másiké pedig **22,5 méter** volt.',
  question: 'Mennyivel haladt gyorsabban az első autó a másiknál a fékezés pillanatában?',
  visual: {
    type: 'formula',
    formula: 'd = v² : 160',
    variables: [
      {
        name: 'd',
        desc: 'fékút hossza (m)'
      },
      {
        name: 'v',
        desc: 'az autó sebessége (km/h)'
      }
    ]
  },
  options: ['17,5 km/h-val', '20 km/h-val', '40 km/h-val', '52,9 km/h-val'],
  answer: '20 km/h-val',
  keywords: ['képletátrendezés', 'négyzetgyök', 'négyzetes összefüggés'],
  solution: `Rendezzük át a képletet $v$-re: $v^2 = 160 \\cdot d \\implies v = \\sqrt{160 \\cdot d}$.

**1. Első autó sebessége ($d_1 = 40\\text{ m}$):**
$$v_1 = \\sqrt{160 \\cdot 40} = \\sqrt{6400} = 80\\text{ km/h}.$$

**2. Második autó sebessége ($d_2 = 22{,}5\\text{ m}$):**
$$v_2 = \\sqrt{160 \\cdot 22{,}5} = \\sqrt{3600} = 60\\text{ km/h}.$$

**3. Sebességkülönbség:**
$$80 - 60 = \\mathbf{20\\text{ km/h}}.$$

*A 52,9 km/h akkor jön ki, ha előbb kivonjuk a fékutakat ($40 - 22{,}5 = 17{,}5$), és abból számolunk sebességet ($\\sqrt{2800} \\approx 52{,}9$) — a gyökvonás azonban nem cserélhető fel a kivonással!*`
},
{
  id: 'G8-H-K-42',
  slotId: 'H-K-42',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Eső hatása a kerékpáros forgalomra',
  difficulty: 5,
  scenario: 'A diagram két kerékpárút (Duna-part és Belváros) napi átlagos forgalmát mutatja száraz és esős napokon.',
  question: 'Melyik útvonalon nagyobb a forgalom **százalékos** visszaesése esős időben, és hány **százalékponttal** nagyobb a másikénál?',
  visual: {
    type: 'groupedBar',
    yMax: 900,
    yLabel: 'Napi forgalom (kerékpáros)',
    categories: ['Duna-part', 'Belváros'],
    series: [
      {
        name: 'Száraz nap',
        color: '#2563eb',
        values: [800, 600]
      },
      {
        name: 'Esős nap',
        color: '#0891b2',
        values: [280, 330]
      }
    ]
  },
  options: [
    'A Duna-parton, 15 százalékponttal',
    'A Duna-parton, 20 százalékponttal',
    'A Belvárosban, 20 százalékponttal',
    'A két útvonalon azonos a százalékos visszaesés'
  ],
  answer: 'A Duna-parton, 20 százalékponttal',
  keywords: ['százalékos változás', 'százalékpont', 'oszlopdiagram'],
  solution: `Számítsuk ki a forgalom visszaesésének arányát a száraz napi forgalomhoz képest!

**1. Duna-part:**
- Csökkenés: $800 - 280 = 520$ fő.
- Százalékos visszaesés: $\\frac{520}{800} = 0{,}65 = 65\\%$.

**2. Belváros:**
- Csökkenés: $600 - 330 = 270$ fő.
- Százalékos visszaesés: $\\frac{270}{600} = 0{,}45 = 45\\%$.

**Különbség:** $65\\% - 45\\% = \\mathbf{20\\text{ százalékponttal}}$ nagyobb a visszaesés a **Duna-parton** (valószínűleg ott több a szabadidős kerékpáros, míg a Belvárosban munkába/iskolába járnak).`
},
{
  id: 'G8-H-K-43',
  slotId: 'H-K-43',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Hegyikerékpár-túra átlagsebessége',
  difficulty: 7,
  scenario: 'Gergő kerékpárral teker fel egy **18 km** hosszú hegyi úton **12 km/h** átlagsebességgel, majd pihenő nélkül, ugyanazon az úton lefelé **36 km/h** átlagsebességgel gurul vissza a kiindulópontra.',
  question: 'Mennyi Gergő átlagsebessége a teljes oda-vissza útra?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Felfelé (18 km)',
        formula: 'v₁ = 12 km/h',
        result: 't₁ = ?'
      },
      {
        label: 'Lefelé (18 km)',
        formula: 'v₂ = 36 km/h',
        result: 't₂ = ?'
      }
    ]
  },
  options: ['18 km/h', '20 km/h', '21,6 km/h', '24 km/h'],
  answer: '18 km/h',
  keywords: ['átlagsebesség', 'mozgás', 'harmonikus közép'],
  solution: `Az átlagsebesség mindig az **összes út** és az **összes idő** hányadosa (nem a sebességek számtani közepe!).

**1. Felfelé eltelt idő:** $t_1 = \\frac{18}{12} = 1{,}5$ óra.

**2. Lefelé eltelt idő:** $t_2 = \\frac{18}{36} = 0{,}5$ óra.

**3. Teljes út és teljes idő:**
$$s_{\\text{össz}} = 18 + 18 = 36\\text{ km}, \\qquad t_{\\text{össz}} = 1{,}5 + 0{,}5 = 2\\text{ óra}.$$

**4. Átlagsebesség:**
$$v_{\\text{átlag}} = \\frac{36}{2} = \\mathbf{18\\text{ km/h}}.$$

*A 24 km/h a két sebesség számtani közepe ($(12 + 36) : 2$), de Gergő 3-szor annyi időt töltött a lassú hegymenettel, mint a gyors lejtmenettel.*`
},
{
  id: 'G8-H-K-44',
  slotId: 'H-K-44',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Színházlátogatás — hány felnőtt kísérő?',
  difficulty: 5,
  scenario: 'Egy iskolai színházlátogatásra összesen **32 fő** (diákok és kísérő felnőttek) ment együtt. A diákjegy **2 400 Ft**, a felnőttjegy **3 900 Ft**, és összesen **87 300 Ft-ot** fizettek a jegyekért.',
  question: 'Hány felnőtt kísérő volt a csoportban?',
  visual: {
    type: 'table',
    caption: 'Színházjegy-adatok',
    headers: ['Jegytípus', 'Egységár', 'Darabszám'],
    rows: [
      ['Diákjegy', '2 400 Ft', '32 − x'],
      ['Felnőttjegy', '3 900 Ft', 'x'],
      ['Összesen', '87 300 Ft', '32 fő']
    ]
  },
  options: ['6 felnőtt', '7 felnőtt', '8 felnőtt', '25 felnőtt'],
  answer: '7 felnőtt',
  keywords: ['egyenlet', 'szöveges feladat', 'kétismeretlenes'],
  solution: `Legyen a felnőtt kísérők száma $x$, ekkor a diákok száma $32 - x$.

**Egyenlet a teljes összegre:**
$$3900x + 2400(32 - x) = 87\\,300$$
$$3900x + 76\\,800 - 2400x = 87\\,300$$
$$1500x = 10\\,500 \\implies x = \\mathbf{7}.$$

Ellenőrzés: $7 \\cdot 3900 + 25 \\cdot 2400 = 27\\,300 + 60\\,000 = 87\\,300$ Ft.

*A 25 felnőtt csapda: 25 a diákok száma, nem a felnőtteké!*`
},
{
  id: 'G8-H-K-45',
  slotId: 'H-K-45',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.3',
  thinkingSub: '3.2',
  title: 'Kamatos kamat vagy magasabb egyszerű kamat?',
  difficulty: 6,
  scenario: 'Anna **200 000 Ft-ot** helyez el bankban **2 évre**, évi **10%-os kamatos kamattal** (a kamat az 1. év végén hozzáadódik a tőkéhez). Bence ugyanennyi pénzt **2 évre** évi **10,2%-os egyszerű kamattal** (nem tőkésedő kamattal) köt le.',
  question: 'Kinek lesz több pénze a 2 év végén, és pontosan mennyivel?',
  visual: {
    type: 'formula',
    formula: 'Kamatos: T · (1 + p/100)²   |   Egyszerű: T · (1 + 2 · p/100)',
    variables: [
      {
        name: 'T',
        desc: 'kezdőtőke (200 000 Ft)'
      },
      {
        name: 'p',
        desc: 'éves kamatláb (10% ill. 10,2%)'
      }
    ]
  },
  options: [
    'Bencének 800 Ft-tal több',
    'Pontosan ugyanannyi pénzük lesz',
    'Annának 1 200 Ft-tal több',
    'Annának 2 000 Ft-tal több'
  ],
  answer: 'Annának 1 200 Ft-tal több',
  keywords: ['kamatos kamat', 'egyszerű kamat', 'százalékszámítás'],
  solution: `**1. Anna megtakarítása (2 év, 10% kamatos kamat):**
$$200\\,000 \\cdot 1{,}1^2 = 200\\,000 \\cdot 1{,}21 = 242\\,000\\text{ Ft}.$$

**2. Bence megtakarítása (2 év, 10,2% egyszerű kamat):**
Évente $200\\,000 \\cdot 0{,}102 = 20\\,400$ Ft kamatot kap, 2 év alatt $40\\,800$ Ft-ot:
$$200\\,000 + 40\\,800 = 240\\,800\\text{ Ft}.$$

**3. Összehasonlítás:**
$$242\\,000 - 240\\,800 = \\mathbf{1\\,200\\text{ Ft}}$$
előnye van **Annának**!

*A „Bencének 800 Ft-tal több” akkor jönne ki, ha Anna kamatát is tévesen egyszerű kamatként számolnánk ($240\\,000$ Ft).*`
},
{
  id: 'G8-H-K-46',
  slotId: 'H-K-46',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.6',
  title: 'Díszfal téglapiramisa — hány teljes sor?',
  difficulty: 6,
  scenario: 'Egy kerti díszfalhoz trapéz alakban raknak ki téglákat: a legfelső sorban **5 tégla** van, a 2. sorban **7**, a 3. sorban **9**, és minden lejjebb lévő sorban **2 téglával több**, mint a felette lévőben. Összesen **115 darab** tégla áll rendelkezésre.',
  question: 'Legfeljebb hány teljes sort tudnak kirakni, és hány tégla marad ki?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 5
      },
      {
        label: '2. sor',
        count: 7
      },
      {
        label: '3. sor',
        count: 9
      },
      {
        label: '4. sor',
        count: 11
      }
    ]
  },
  options: [
    '7 teljes sor, 38 tégla marad',
    '8 teljes sor, 17 tégla marad',
    '8 teljes sor, 19 tégla marad',
    '9 teljes sor, 2 tégla marad'
  ],
  answer: '8 teljes sor, 19 tégla marad',
  keywords: ['számtani sorozat', 'összeg', 'maradék'],
  solution: `A sorok téglaszáma: $a_k = 5 + 2(k - 1) = 2k + 3$.

Az első $n$ sorhoz szükséges téglák száma:
$$S_n = \\frac{(5 + 2n + 3) \\cdot n}{2} = n(n + 4).$$

Próbáljuk ki a sorok számát:
- $n = 7$: $7 \\cdot 11 = 77$ tégla,
- $n = 8$: $8 \\cdot 12 = 96$ tégla ($\\le 115$),
- $n = 9$: $9 \\cdot 13 = 117$ tégla ($> 115$, a 9. sorhoz 2 tégla hiányzik!).

Így legfeljebb **8 teljes sor** rakható ki, és $115 - 96 = \\mathbf{19}$ tégla marad ki.

*A 9. sor nem fejezhető be, mert a 117-hez 2 tégla hiányzik — nem marad ki 2 tégla!*`
},
{
  id: 'G8-H-K-47',
  slotId: 'H-K-47',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.2',
  title: 'Csökkenő sorozat első negatív tagja',
  difficulty: 5,
  scenario: 'Egy számtani sorozat első tagja $a_1 = 43$, különbsége $d = -4$, tehát a tagok négyesével csökkennek.',
  question: 'Hányadik tag az **első negatív** szám a sorozatban, és mennyi az értéke?',
  visual: {
    type: 'sequence',
    elements: ['43', '39', '35', '31', '…', '?']
  },
  options: ['11. tag, értéke −1', '12. tag, értéke −1', '12. tag, értéke −5', '13. tag, értéke −5'],
  answer: '12. tag, értéke −1',
  keywords: ['számtani sorozat', 'egyenlőtlenség', 'negatív számok'],
  solution: `A sorozat $n$-edik tagja:
$$a_n = 43 - 4(n - 1) = 47 - 4n.$$

Keressük a legkisebb olyan $n$ egész számot, amelyre $a_n < 0$:
$$47 - 4n < 0 \\implies 4n > 47 \\implies n > 11{,}75.$$

A legkisebb ilyen egész $n = \\mathbf{12}$.
Ekkor a tag értéke:
$$a_{12} = 47 - 4 \\cdot 12 = 47 - 48 = \\mathbf{-1}.$$

*(Ellenőrzés: $a_{11} = 3$, tehát a 11. tag még pozitív. A „11. tag, értéke −1” az $n - 1$ helyett $n$ használatából eredő tipikus hiba.)*`
},
{
  id: 'G8-H-K-48',
  slotId: 'H-K-48',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.1',
  thinkingSub: '3.2',
  title: 'Forró tea hűlése — exponenciális csökkenés',
  difficulty: 7,
  scenario: 'Egy **20 °C-os** szobában egy csésze **80 °C-os** forró tea hőmérséklet-többlete a szobához képest kezdetben **60 °C**. Ez a hőmérséklet-többlet minden **5 percben 20%-kal csökken** (azaz az előző érték $0{,}8$-szorosára).',
  question: 'Hány fokos lesz a tea **15 perc** elteltével?',
  visual: {
    type: 'table',
    caption: 'A tea hűlésének modellje (szoba: 20 °C)',
    headers: ['Eltelt idő', '0 perc', '5 perc', '10 perc', '15 perc'],
    rows: [
      ['Többlet (ΔT)', '60 °C', '48 °C', '?', '?'],
      ['Tea hőmérséklete', '80 °C', '68 °C', '?', '?']
    ]
  },
  options: ['30,72 °C', '40,96 °C', '44 °C', '50,72 °C'],
  answer: '50,72 °C',
  keywords: ['mértani sorozat', 'százalékos csökkenés', 'hűlés'],
  solution: `15 perc alatt pontosan **3 db** 5 perces időköz telik el. A hőmérséklet-többlet minden lépésben $0{,}8$-szorosára csökken:
- 5 perc után: $60 \\cdot 0{,}8 = 48\\,^\\circ\\text{C}$,
- 10 perc után: $48 \\cdot 0{,}8 = 38{,}4\\,^\\circ\\text{C}$,
- 15 perc után: $38{,}4 \\cdot 0{,}8 = 30{,}72\\,^\\circ\\text{C}$.

A tea hőmérséklete a szobahőmérséklet és a maradék többlet összege:
$$20 + 30{,}72 = \\mathbf{50{,}72\\,^\\circ\\text{C}}.$$

*Tipikus hibák: 30,72 °C (lemaradt a 20 °C szobahőmérséklet), 44 °C (3×20% = 60% egyszeri levonása), 40,96 °C ($80 \\cdot 0{,}8^3$, a teljes hőmérséklet csökkentése a többlet helyett).*`
},
{
  id: 'G8-H-K-49',
  slotId: 'H-K-49',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.6',
  title: 'Páratlan számok összege 21-től 59-ig',
  difficulty: 6,
  scenario: 'Ismert összefüggés, hogy az első $n$ pozitív páratlan szám összege pontosan $n^2$ (például $1 + 3 + 5 = 3^2 = 9$).',
  question: 'Mennyi a **21-től 59-ig** terjedő összes páratlan szám összege ($21 + 23 + \\dots + 59$)?',
  visual: {
    type: 'sequence',
    elements: ['21', '23', '25', '…', '57', '59']
  },
  options: ['760', '779', '800', '840'],
  answer: '800',
  keywords: ['páratlan számok', 'négyzetszám', 'sorozat összege'],
  solution: `Használjuk a négyzetszámos összefüggést két összeg különbségeként!

**1. Az 1-től 59-ig lévő páratlan számok:**
Számuk $\\frac{59 + 1}{2} = 30$, így összegük $30^2 = 900$.

**2. A hiányzó 1-től 19-ig lévő páratlan számok:**
Számuk $\\frac{19 + 1}{2} = 10$, így összegük $10^2 = 100$.

**3. A keresett összeg:**
$$900 - 100 = \\mathbf{800}.$$

*(Ellenőrzés: 20 tag van, átlaguk $\\frac{21 + 59}{2} = 40$, és $20 \\cdot 40 = 800$. A 779 a $30^2 - 11^2$ hiba: ott a 21-et is kivontuk.)*`
},
{
  id: 'G8-H-K-50',
  slotId: 'H-K-50',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.2',
  title: 'Raktárleltár — munkaidő és bérköltség',
  difficulty: 6,
  scenario: 'Egy raktár leltározását **6 dolgozó** egyenletes tempóban **10 óra** alatt végezné el. A raktár azonban legfeljebb **8 órára** zárható be. Minden beosztott dolgozó **3 000 Ft/óra** órabért és ezen felül egy egyszeri **2 500 Ft** étkezési hozzájárulást kap. Csak egész számú dolgozót lehet beosztani.',
  question: 'Ha a **legkevesebb** szükséges dolgozót osztják be úgy, hogy beleférjenek a 8 órába, mennyi idő alatt végeznek, és mennyi lesz a teljes költség?',
  visual: {
    type: 'table',
    caption: 'Leltározás költség- és időadatai',
    headers: ['Tényező', 'Érték'],
    rows: [
      ['Teljes munkamennyiség', '6 fő · 10 óra'],
      ['Maximális zárvatartás', '8 óra'],
      ['Órabér', '3 000 Ft / óra / fő'],
      ['Fix hozzájárulás', '2 500 Ft / fő']
    ]
  },
  options: [
    '7 óra 30 perc; 180 000 Ft',
    '7 óra 30 perc; 197 500 Ft',
    '7 óra 30 perc; 200 000 Ft',
    '8 óra; 212 000 Ft'
  ],
  answer: '7 óra 30 perc; 200 000 Ft',
  keywords: ['fordított arányosság', 'felfelé kerekítés', 'költségszámítás'],
  solution: `**1. Teljes munkamennyiség:** $6 \\cdot 10 = 60$ munkaóra.

**2. Szükséges létszám 8 órán belüli befejezéshez (fordított arányosság):**
$$n \\ge \\frac{60}{8} = 7{,}5 \\implies \\text{legalább } \\mathbf{8\\text{ dolgozó}}\\text{ kell!}$$
(7 dolgozóval $60 : 7 \\approx 8{,}57$ óra lenne, ami túllépi a 8 órát.)

**3. Tényleges munkaidő 8 dolgozóval:**
$$\\frac{60}{8} = 7{,}5\\text{ óra} = \\mathbf{7\\text{ óra }30\\text{ perc}}.$$

**4. Teljes költség:**
- Órabérek ($8 \\cdot 7{,}5 = 60$ munkaóra): $60 \\cdot 3000 = 180\\,000$ Ft.
- Fix hozzájárulások: $8 \\cdot 2500 = 20\\,000$ Ft.
- Összesen: $180\\,000 + 20\\,000 = \\mathbf{200\\,000\\text{ Ft}}$.

*A 180 000 Ft a fix hozzájárulást hagyja ki; a 212 000 Ft pedig 8 teljes órával számol 7,5 óra helyett.*`
},
{
  id: 'G8-H-T-01',
  slotId: 'H-T-01',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Siklóernyős magasságprofilja',
  difficulty: 2,
  scenario: 'Egy siklóernyős GPS-rögzítőjéről letöltötték a repülés adatait. A vonaldiagram a megtett vízszintes táv függvényében mutatja a tengerszint feletti magasságot. A mérési pontok között a siklóernyős egyenletesen ereszkedett vagy tartotta a magasságát.',
  question: 'Milyen magasan repült a siklóernyős, amikor a megtett táv **2250 m** volt?',
  visual: {
    type: 'lineChart',
    xLabel: 'Megtett táv (m)',
    yLabel: 'Magasság (m)',
    yMin: 200,
    yMax: 260,
    series: [
      {
        name: 'Magasság',
        color: '#2563eb',
        points: [
          {
            x: '0',
            y: 250
          },
          {
            x: '500',
            y: 240
          },
          {
            x: '1000',
            y: 230
          },
          {
            x: '1500',
            y: 230
          },
          {
            x: '2000',
            y: 220
          },
          {
            x: '2500',
            y: 210
          }
        ]
      }
    ]
  },
  options: ['210 m', '215 m', '220 m', '225 m'],
  answer: '215 m',
  keywords: ['vonaldiagram', 'adatleolvasás', 'lineáris interpoláció'],
  solution: `A **2250 m** pontosan félúton van a 2000 m és a 2500 m között.

A grafikonról leolvasható:
- $2000\\text{ m}$-nél a magasság $220\\text{ m}$,
- $2500\\text{ m}$-nél a magasság $210\\text{ m}$.

Egyenletes ereszkedésnél a felezőpont magassága a két érték átlaga:
$$\\frac{220 + 210}{2} = \\mathbf{215\\text{ m}}$$

*A 220 m a 2000 m-hez, a 210 m pedig a 2500 m-hez tartozó leolvasás.*`
},
{
  id: 'G8-H-T-02',
  slotId: 'H-T-02',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.2',
  title: 'Csomagküldés díjtáblázata',
  difficulty: 2,
  scenario: 'Egy futárszolgálat a csomagok szállítási díját ($y$, Ft) a csomag tömege ($x$, kg) alapján lineáris képlettel számolja. A táblázat négy csomag adatát mutatja.',
  question: 'Melyik hozzárendelési szabály adja meg a szállítási díjat ($y$) a tömeg ($x$) függvényében?',
  visual: {
    type: 'table',
    caption: 'Szállítási díjak',
    headers: ['Tömeg, x (kg)', '1', '2', '3', '5'],
    rows: [
      ['Díj, y (Ft)', '1200', '1500', '1800', '2400']
    ]
  },
  options: ['y = 300 · x + 900', 'y = 600 · x + 600', 'y = 900 · x + 300', 'y = 1200 · x'],
  answer: 'y = 300 · x + 900',
  keywords: ['hozzárendelési szabály', 'lineáris függvény', 'táblázat'],
  solution: `Minden $+1\\text{ kg}$ tömegnövekedéshez $+300\\text{ Ft}$ díjnövekedés tartozik ($1500 - 1200 = 300$, $1800 - 1500 = 300$), tehát $a = 300$.

Az alapdíj ($b$) az $x = 1$ sorból:
$$300 \\cdot 1 + b = 1200 \\implies b = 900$$

Ellenőrzés $x = 5$-re: $300 \\cdot 5 + 900 = 1500 + 900 = 2400\\text{ Ft}$. A szabály: $\\mathbf{y = 300 \\cdot x + 900}$.

*Az $y = 1200 \\cdot x$ csak az első oszlopra teljesül, $x = 2$-re már 2400-at adna.*`
},
{
  id: 'G8-H-T-03',
  slotId: 'H-T-03',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Előjelváltó mértani sorozat',
  difficulty: 2,
  scenario: 'A következő mértani sorozatban minden elemet ugyanazzal a negatív számmal szorozva kapjuk meg a következő elemet.',
  question: 'Melyik szám kerül a kérdőjel helyére?',
  visual: {
    type: 'sequence',
    elements: ['−2', 6, '−18', 54, '?']
  },
  options: ['−162', '−108', '108', '162'],
  answer: '−162',
  keywords: ['mértani sorozat', 'negatív számok', 'szabálykövetés'],
  solution: `Az egymást követő tagok hányadosa (kvóciense):
$$q = \\frac{6}{-2} = -3$$

Ellenőrzés: $6 \\cdot (-3) = -18$, majd $(-18) \\cdot (-3) = 54$.

A következő elem:
$$54 \\cdot (-3) = \\mathbf{-162}$$

*A 162 az előjelváltás elfelejtéséből adódik.*`
},
{
  id: 'G8-H-T-04',
  slotId: 'H-T-04',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Mályvaszínű falfesték keverése',
  difficulty: 3,
  scenario: 'Egy festékboltban mályvaszínű falfestéket kevernek ki fehér, bordó és szürke alapfestékből **5 : 2 : 3** tömegarányban. A keverőgépbe **1,5 kg** szürke festéket öntenek.',
  question: 'Hány kilogramm **fehér** festéket kell hozzáadni ehhez az adaghoz?',
  visual: {
    type: 'table',
    caption: 'Mályva festék keverési aránya',
    headers: ['Alapfesték', 'Fehér', 'Bordó', 'Szürke'],
    rows: [
      ['Arányrész', '5', '2', '3']
    ]
  },
  options: ['1,0 kg', '2,0 kg', '2,5 kg', '3,0 kg'],
  answer: '2,5 kg',
  keywords: ['arány', 'arányos osztás', 'keverés'],
  solution: `A szürke festék **3 arányrésznek** felel meg, és ez $1{,}5\\text{ kg}$.

1 arányrész tömege:
$$1{,}5 : 3 = 0{,}5\\text{ kg}$$

A fehér festék **5 arányrész**, ezért:
$$5 \\cdot 0{,}5 = \\mathbf{2{,}5\\text{ kg}}$$

*Az 1,0 kg a bordó festék mennyisége lenne ($2 \\cdot 0{,}5$), nem a fehéré.*`
},
{
  id: 'G8-H-T-05',
  slotId: 'H-T-05',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Elektromos roller haladása',
  difficulty: 2,
  scenario: 'A vonaldiagram egy egyenletes sebességgel haladó elektromos roller megtett útját mutatja az idő függvényében.',
  question: 'Hány kilométert tesz meg a roller **1 óra** (60 perc) alatt, ha végig ugyanebben a tempóban halad?',
  visual: {
    type: 'lineChart',
    xLabel: 'Idő (perc)',
    yLabel: 'Megtett út (km)',
    yMin: 0,
    yMax: 20,
    series: [
      {
        name: 'Megtett út',
        color: '#0891b2',
        points: [
          {
            x: '0',
            y: 0
          },
          {
            x: '15',
            y: 5
          },
          {
            x: '30',
            y: 10
          },
          {
            x: '45',
            y: 15
          }
        ]
      }
    ]
  },
  options: ['18 km', '20 km', '25 km', '30 km'],
  answer: '20 km',
  keywords: ['vonaldiagram', 'egyenes arányosság', 'sebesség'],
  solution: `A grafikonról leolvasható, hogy **15 perc** alatt **5 km**-t tesz meg a roller (30 perc alatt 10 km-t).

Egy óra $60\\text{ perc} = 4 \\cdot 15\\text{ perc}$, ezért:
$$4 \\cdot 5 = \\mathbf{20\\text{ km}}$$

*A 15 km csak a 45 perc alatti út, a 30 km pedig a 30 perc összekeveréséből adódhat.*`
},
{
  id: 'G8-H-T-06',
  slotId: 'H-T-06',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Csökkenő számtani sorozat',
  difficulty: 1,
  scenario: 'Az alábbi számtani sorozatban minden szám ugyanannyival kisebb az előzőnél.',
  question: 'Melyik szám kerül a kérdőjel helyére?',
  visual: {
    type: 'sequence',
    elements: [11, 7, 3, '−1', '−5', '?']
  },
  options: ['−1', '−7', '−9', '−11'],
  answer: '−9',
  keywords: ['számtani sorozat', 'negatív számok', 'különbség'],
  solution: `A sorozat különbsége (differenciája):
$$d = 7 - 11 = -4$$

A $-5$ utáni elem:
$$-5 - 4 = \\mathbf{-9}$$

*A −1 akkor adódna, ha −5-höz hozzáadnánk 4-et a kivonás helyett.*`
},
{
  id: 'G8-H-T-07',
  slotId: 'H-T-07',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.3',
  thinkingSub: '1.4',
  title: 'Szakkörök összlétszáma',
  difficulty: 3,
  scenario: 'Egy iskola nyolcadikosai mindannyian pontosan egy szakkört választottak, a megoszlást a kördiagram mutatja. A **robotika** szakkörre **18 tanuló** jelentkezett.',
  question: 'Hány nyolcadikos tanuló választott szakkört összesen?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Robotika',
        value: 25,
        color: '#2563eb'
      },
      {
        label: 'Fotózás',
        value: 35,
        color: '#16a34a'
      },
      {
        label: 'Dráma',
        value: 20,
        color: '#f59e0b'
      },
      {
        label: 'Sakk',
        value: 20,
        color: '#8b5cf6'
      }
    ]
  },
  options: ['54 fő', '64 fő', '72 fő', '90 fő'],
  answer: '72 fő',
  keywords: ['százalékalap', 'kördiagram', 'százalékszámítás'],
  solution: `A kördiagramról leolvasható, hogy a robotika szakkör a tanulók **25%-át** teszi ki.

Ha a 100%-nak a negyede ($25\\%$) 18 fő, akkor az egész (100%):
$$18 \\cdot 4 = \\mathbf{72\\text{ fő}}$$

*Az 54 fő csak a fennmaradó 75% létszáma ($72 - 18$), nem az összlétszám.*`
},
{
  id: 'G8-H-T-08',
  slotId: 'H-T-08',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.1',
  thinkingSub: '1.4',
  title: 'Celsiusból Fahrenheitbe',
  difficulty: 2,
  scenario: 'A hőmérsékletet Celsius-fokról ($C$) Fahrenheit-fokra ($F$) az ábrán látható képlettel válthatjuk át.',
  question: 'Hány °F felel meg **25 °C**-nak?',
  visual: {
    type: 'formula',
    formula: 'F = 1,8 · C + 32',
    variables: [
      {
        name: 'C',
        desc: 'hőmérséklet Celsius-fokban (°C)'
      },
      {
        name: 'F',
        desc: 'hőmérséklet Fahrenheit-fokban (°F)'
      }
    ]
  },
  options: ['57 °F', '68 °F', '77 °F', '102,6 °F'],
  answer: '77 °F',
  keywords: ['képlet', 'behelyettesítés', 'műveleti sorrend'],
  solution: `Helyettesítsük be a $C = 25$ értéket a képletbe:
$$F = 1{,}8 \\cdot 25 + 32 = 45 + 32 = \\mathbf{77\\text{ °F}}$$

*A 102,6 °F akkor jön ki, ha tévesen összeadjuk a $25 + 32$-t és azt szorozzuk $1{,}8$-cal ($1{,}8 \\cdot 57 = 102{,}6$).*`
},
{
  id: 'G8-H-T-09',
  slotId: 'H-T-09',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Lineáris függvény értéke',
  difficulty: 1,
  scenario: 'A koordináta-rendszerben egy lineáris függvény grafikonját látod, rajta két megjelölt ponttal: $A(0; 1)$ és $B(2; 5)$.',
  question: 'Mennyi a függvény értéke ($y$) az $x = -1$ helyen?',
  visual: {
    type: 'coordinateGrid',
    xMin: -3,
    xMax: 4,
    yMin: -3,
    yMax: 5,
    lines: [
      {
        x1: -2,
        y1: -3,
        x2: 2,
        y2: 5,
        color: '#2563eb'
      }
    ],
    points: [
      {
        label: 'A',
        x: 0,
        y: 1,
        color: '#ef4444'
      },
      {
        label: 'B',
        x: 2,
        y: 5,
        color: '#ef4444'
      }
    ]
  },
  options: ['−2', '−1', '0', '1'],
  answer: '−1',
  keywords: ['lineáris függvény', 'grafikon', 'leolvasás'],
  solution: `Keressük meg az $x$-tengelyen a $-1$-et, majd haladjunk függőlegesen az egyenesig: a metszéspont $y$-koordinátája **−1**.

Képlettel is ellenőrizhető: az egyenes egyenlete $y = 2x + 1$, így $x = -1$-re:
$$y = 2 \\cdot (-1) + 1 = \\mathbf{-1}$$

*Az 1 az $x = 0$ helyhez tartozó függvényérték (az $y$-tengelymetszet).*`
},
{
  id: 'G8-H-T-10',
  slotId: 'H-T-10',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Elsőfokú egyenlet megoldása',
  difficulty: 1,
  scenario: 'Oldd meg az ábrán látható elsőfokú egyenletet a valós számok halmazán!',
  question: 'Mennyi $x$ értéke?',
  visual: {
    type: 'formula',
    formula: '4 · x − 6 = 18'
  },
  options: ['3', '6', '8', '24'],
  answer: '6',
  keywords: ['elsőfokú egyenlet', 'egyenletmegoldás'],
  solution: `Adjunk hozzá mindkét oldalhoz 6-ot:
$$4x = 18 + 6 = 24$$

Osszuk el mindkét oldalt 4-gyel:
$$x = 24 : 4 = \\mathbf{6}$$

Ellenőrzés: $4 \\cdot 6 - 6 = 24 - 6 = 18$.

*A 3 akkor jön ki, ha 6-ot tévesen kivonjuk 18-ból ($12 : 4 = 3$).*`
},
{
  id: 'G8-H-T-11',
  slotId: 'H-T-11',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.4',
  title: 'A sorozat 10. eleme',
  difficulty: 2,
  scenario: 'Egy számtani sorozat első öt eleme látható az ábrán. A sorozat $n$-edik elemét az $a_n = 4n + 1$ képlet adja meg.',
  question: 'Melyik szám a sorozat **10. eleme** ($a_{10}$)?',
  visual: {
    type: 'sequence',
    elements: [5, 9, 13, 17, 21]
  },
  options: ['37', '40', '41', '45'],
  answer: '41',
  keywords: ['sorozat', 'adott sorszámú elem', 'számtani sorozat'],
  solution: `Helyettesítsük be $n = 10$-et a képletbe:
$$a_{10} = 4 \\cdot 10 + 1 = 40 + 1 = \\mathbf{41}$$

*A 37 a 9. elem, a 45 pedig a 11. elem lenne.*`
},
{
  id: 'G8-H-T-12',
  slotId: 'H-T-12',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.3',
  thinkingSub: '1.4',
  title: 'Sikeres büntetődobások',
  difficulty: 2,
  scenario: 'Bence kosárlabdaedzésen **40** büntetődobást hajtott végre, és ezek közül **34** ment be a kosárba.',
  question: 'A dobásai hány százaléka volt sikeres?',
  visual: {
    type: 'table',
    caption: 'Bence dobásstatisztikája',
    headers: ['Összes dobás', 'Sikeres dobás', 'Kihagyott dobás'],
    rows: [
      ['40 db', '34 db', '6 db']
    ]
  },
  options: ['75%', '80%', '85%', '90%'],
  answer: '85%',
  keywords: ['százalékláb', 'százalékszámítás', 'arány'],
  solution: `A százalékláb a sikeres és az összes dobás hányadosa 100%-kal szorozva:
$$\\frac{34}{40} \\cdot 100\\% = \\frac{17}{20} \\cdot 100\\% = 17 \\cdot 5\\% = \\mathbf{85\\%}$$

*Ha csak $34$-ből vonjuk ki a $6$-ot, nem a helyes arányt kapjuk; mindig az összes dobáshoz (40) kell viszonyítani.*`
},
{
  id: 'G8-H-T-13',
  slotId: 'H-T-13',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Téli hőmérséklet-változás',
  difficulty: 2,
  scenario: 'A vonaldiagram egy januári napon mért hőmérsékletet mutatja 6:00-tól 21:00-ig.',
  question: 'Hány °C-kal volt melegebb **15:00-kor**, mint **6:00-kor**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Időpont',
    yLabel: 'Hőmérséklet (°C)',
    yMin: -6,
    yMax: 4,
    series: [
      {
        name: 'Hőmérséklet',
        color: '#2563eb',
        points: [
          {
            x: '6:00',
            y: -6
          },
          {
            x: '9:00',
            y: -3
          },
          {
            x: '12:00',
            y: 2
          },
          {
            x: '15:00',
            y: 4
          },
          {
            x: '18:00',
            y: 0
          },
          {
            x: '21:00',
            y: -4
          }
        ]
      }
    ]
  },
  options: ['2 °C', '6 °C', '10 °C', '12 °C'],
  answer: '10 °C',
  keywords: ['vonaldiagram', 'negatív számok', 'különbség'],
  solution: `A grafikonról leolvasható értékek:
- 6:00-kor: $-6\\text{ °C}$,
- 15:00-kor: $+4\\text{ °C}$.

A hőmérséklet-különbség:
$$4 - (-6) = 4 + 6 = \\mathbf{10\\text{ °C}}$$

*A 2 °C akkor adódna, ha a két szám abszolút értékét kivonnánk egymásból ($6 - 4 = 2$).*`
},
{
  id: 'G8-H-T-14',
  slotId: 'H-T-14',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.1',
  title: 'Egyenes meredeksége',
  difficulty: 3,
  scenario: 'A koordináta-rendszerben ábrázolt egyenes átmegy a $P(0; 3)$ és a $Q(1; 1)$ pontokon.',
  question: 'Mennyi ennek az egyenesnek a meredeksége?',
  visual: {
    type: 'coordinateGrid',
    xMin: -2,
    xMax: 4,
    yMin: -2,
    yMax: 5,
    lines: [
      {
        x1: -1,
        y1: 5,
        x2: 2,
        y2: -1,
        color: '#2563eb'
      }
    ],
    points: [
      {
        label: 'P',
        x: 0,
        y: 3,
        color: '#ef4444'
      },
      {
        label: 'Q',
        x: 1,
        y: 1,
        color: '#ef4444'
      }
    ]
  },
  options: ['−2', '−0,5', '2', '3'],
  answer: '−2',
  keywords: ['meredekség', 'lineáris függvény', 'koordináta-rendszer'],
  solution: `A meredekség megmutatja, mennyit változik $y$, ha $x$ értéke $1$-gyel nő.

A $P(0; 3)$ pontból a $Q(1; 1)$ pontba jutva $x$ növekedése $+1$, miközben $y$ változása $1 - 3 = -2$:
$$m = \\frac{y_Q - y_P}{x_Q - x_P} = \\frac{1 - 3}{1 - 0} = \\mathbf{-2}$$

*A 3 az $y$-tengelymetszet, a $+2$ pedig az előjel elhagyásából adódik (a grafikon jobbra lefelé tart, így a meredekség negatív).*`
},
{
  id: 'G8-H-T-15',
  slotId: 'H-T-15',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'A Tisza vízállásának áradása',
  difficulty: 2,
  scenario: 'A vonaldiagram a Tisza vízállását mutatja egy áradás idején hétfőtől szombatig (cm-ben).',
  question: 'Melyik két egymást követő nap között emelkedett a **legnagyobb mértékben** a vízállás?',
  visual: {
    type: 'lineChart',
    xLabel: 'Nap',
    yLabel: 'Vízállás (cm)',
    yMin: 300,
    yMax: 400,
    series: [
      {
        name: 'Vízállás',
        color: '#0891b2',
        points: [
          {
            x: 'H',
            y: 310
          },
          {
            x: 'K',
            y: 330
          },
          {
            x: 'Sze',
            y: 340
          },
          {
            x: 'Cs',
            y: 380
          },
          {
            x: 'P',
            y: 390
          },
          {
            x: 'Szo',
            y: 370
          }
        ]
      }
    ]
  },
  options: ['Hétfőről keddre', 'Keddről szerdára', 'Szerdáról csütörtökre', 'Csütörtökről péntekre'],
  answer: 'Szerdáról csütörtökre',
  keywords: ['vonaldiagram', 'meredekség', 'változás'],
  solution: `Számoljuk ki a napi emelkedéseket a grafikonról:
- H → K: $330 - 310 = +20\\text{ cm}$,
- K → Sze: $340 - 330 = +10\\text{ cm}$,
- **Sze → Cs**: $380 - 340 = \\mathbf{+40\\text{ cm}}$,
- Cs → P: $390 - 380 = +10\\text{ cm}$.

A legmeredekebben emelkedő szakasz **szerdáról csütörtökre** esik.

*Csütörtökről péntekre érte el a csúcsot (390 cm), de ott már csak 10 cm-t emelkedett.*`
},
{
  id: 'G8-H-T-16',
  slotId: 'H-T-16',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.1',
  thinkingSub: '1.4',
  title: 'Ohm törvényének alkalmazása',
  difficulty: 3,
  scenario: 'Egy egyszerű áramkörben a feszültség $U = 12\\text{ V}$, az áramerősség pedig $I = 0{,}5\\text{ A}$. A mennyiségek közötti összefüggést Ohm törvénye ($U = I \\cdot R$) adja meg.',
  question: 'Mekkora a fogyasztó $R$ ellenállása?',
  visual: {
    type: 'formula',
    formula: 'U = I · R',
    variables: [
      {
        name: 'U',
        desc: 'feszültség (V)'
      },
      {
        name: 'I',
        desc: 'áramerősség (A)'
      },
      {
        name: 'R',
        desc: 'ellenállás (Ω)'
      }
    ]
  },
  options: ['6 Ω', '12,5 Ω', '24 Ω', '60 Ω'],
  answer: '24 Ω',
  keywords: ['képlet átrendezése', 'Ohm törvénye', 'tizedes tört'],
  solution: `Rendezzük át az $U = I \\cdot R$ képletet $R$-re:
$$R = \\frac{U}{I} = \\frac{12}{0{,}5} = \\mathbf{24\\text{ Ω}}$$

*A 6 Ω akkor jön ki, ha osztás helyett összeszorozzuk a két számot ($12 \\cdot 0{,}5 = 6$).*`
},
{
  id: 'G8-H-T-17',
  slotId: 'H-T-17',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Elsőfokú egyenlőtlenség',
  difficulty: 3,
  scenario: 'Oldd meg az ábrán látható elsőfokú egyenlőtlenséget a valós számok halmazán!',
  question: 'Melyik állítás írja le pontosan az egyenlőtlenség megoldáshalmazát?',
  visual: {
    type: 'formula',
    formula: '2 · x + 3 > 11'
  },
  options: ['x > 4', 'x > 7', 'x < 4', 'x ≥ 4'],
  answer: 'x > 4',
  keywords: ['egyenlőtlenség', 'elsőfokú egyenlőtlenség'],
  solution: `Vonjunk ki mindkét oldalból 3-at:
$$2x > 11 - 3$$
$$2x > 8$$

Osszuk el mindkét oldalt 2-vel (pozitív számmal osztva a relációs jel nem fordul meg):
$$\\mathbf{x > 4}$$

*A $x \\ge 4$ azért hibás, mert az eredeti egyenlőtlenség szigorú ($>$), így $x = 4$-re $2 \\cdot 4 + 3 = 11$, ami nem nagyobb 11-nél.*`
},
{
  id: 'G8-H-T-18',
  slotId: 'H-T-18',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.4',
  thinkingSub: '1.1',
  title: 'Homlokzatfestés ideje',
  difficulty: 3,
  scenario: 'Egy épület homlokzatának lefestéséhez szükséges időt a dolgozó festők számának függvényében a táblázat mutatja. Minden festő azonos tempóban dolgozik.',
  question: 'Hány óra alatt végez **8 festő** ugyanezzel a munkával?',
  visual: {
    type: 'table',
    caption: 'Festők száma és a munkaidő',
    headers: ['Festők száma (fő)', '2', '3', '4', '6'],
    rows: [
      ['Munkaidő (óra)', '12', '8', '6', '4']
    ]
  },
  options: ['2 óra', '3 óra', '3,5 óra', '4 óra'],
  answer: '3 óra',
  keywords: ['fordított arányosság', 'változók közötti kapcsolat', 'táblázat'],
  solution: `A festők száma és a munkaidő **fordítottan arányos**: szorzatuk minden oszlopban állandó:
$$2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 6 \\cdot 4 = 24\\text{ munkaóra}$$

8 festő esetén:
$$24 : 8 = \\mathbf{3\\text{ óra}}$$

*A 2 óra akkor adódna, ha tévesen lineáris csökkenést feltételeznénk ($6 \\to 4$ óra, tehát $8 \\to 2$ óra).*`
},
{
  id: 'G8-H-T-19',
  slotId: 'H-T-19',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.3',
  thinkingSub: '1.4',
  title: 'Eredeti ár leárazás után',
  difficulty: 4,
  scenario: 'Egy túrahátizsák árát **20%-kal** csökkentették, így most **12 000 Ft**-ba kerül.',
  question: 'Mennyi volt a hátizsák **eredeti ára** a leárazás előtt?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Kedvezmény',
        price: '−20%'
      },
      {
        label: 'Akciós ár',
        price: '12 000 Ft'
      }
    ]
  },
  options: ['14 400 Ft', '15 000 Ft', '16 000 Ft', '18 000 Ft'],
  answer: '15 000 Ft',
  keywords: ['százalékalap', 'leárazás', 'százalékszámítás'],
  solution: `A 20%-os leárazás után az akciós ár az eredeti ár **$100\\% - 20\\% = 80\\%$-a**.

Tehát az eredeti ár ($100\\%$):
$$\\frac{12\\,000}{0{,}8} = \\mathbf{15\\,000\\text{ Ft}}$$

Ellenőrzés: $15\\,000 \\cdot 0{,}2 = 3000\\text{ Ft}$ kedvezmény, $15\\,000 - 3000 = 12\\,000\\text{ Ft}$.

*A 14 400 Ft gyakori csapda: az akciós ár 20%-át adja hozzá ($12\\,000 \\cdot 1{,}2$), pedig a 20% az eredeti árból jött le.*`
},
{
  id: 'G8-H-T-20',
  slotId: 'H-T-20',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Betonkeverési arány',
  difficulty: 2,
  scenario: 'Egy kerti járda betonozásához a cementet, a homokot és a kavicsot **1 : 2 : 4** térfogatarányban keverik. A keverőbe **18 liter homokot** lapátolnak.',
  question: 'Hány liter **kavicsot** kell hozzáadni ehhez az adaghoz?',
  visual: {
    type: 'table',
    caption: 'Betonkeverék arányai',
    headers: ['Összetevő', 'Cement', 'Homok', 'Kavics'],
    rows: [
      ['Arányrész', '1', '2', '4']
    ]
  },
  options: ['9 liter', '27 liter', '36 liter', '72 liter'],
  answer: '36 liter',
  keywords: ['arány', 'arányos osztás', 'térfogatarány'],
  solution: `A homok **2 arányrész**, a kavics **4 arányrész**, vagyis kavicsból pontosan **kétszer annyi** kell, mint homokból:
$$18 \\cdot 2 = \\mathbf{36\\text{ liter}}$$

Egységre számolva is: $1\\text{ rész} = 18 : 2 = 9\\text{ liter}$, így $4\\text{ rész} = 4 \\cdot 9 = 36\\text{ liter}$.

*A 72 liter akkor jönne ki, ha a 18 litert 1 résznek vennénk ($18 \\cdot 4$).*`
},
{
  id: 'G8-H-T-21',
  slotId: 'H-T-21',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.2',
  thinkingSub: '1.5',
  title: 'Fogaskerék műszaki rajza',
  difficulty: 3,
  scenario: 'Egy apró fogaskerék műszaki rajza **5 : 2** méretarányban készült (vagyis a rajzon lévő 5 cm a valóságban 2 cm-nek felel meg). A fogaskerék átmérője a rajzon **15 cm**.',
  question: 'Mekkora a fogaskerék valódi átmérője?',
  visual: {
    type: 'table',
    caption: 'Méretarány: 5 : 2',
    headers: ['Mérés helye', 'Rajzon', 'Valóságban'],
    rows: [
      ['Arány', '5 rész', '2 rész'],
      ['Átmérő', '15 cm', '?']
    ]
  },
  options: ['3 cm', '6 cm', '7,5 cm', '37,5 cm'],
  answer: '6 cm',
  keywords: ['méretarány', 'nagyítás', 'arányosság'],
  solution: `Az $5 : 2$ arány azt jelenti, hogy a rajzon lévő méret 5 rész, a valódi méret pedig 2 rész.

1 rész nagysága:
$$15 : 5 = 3\\text{ cm}$$

A valódi átmérő (2 rész):
$$2 \\cdot 3 = \\mathbf{6\\text{ cm}}$$

*A 37,5 cm a fordított irányú számítás ($15 \\cdot 5 : 2$), ami még nagyobb lenne a nagyított rajznál.*`
},
{
  id: 'G8-H-T-22',
  slotId: 'H-T-22',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.2',
  thinkingSub: '1.2',
  title: 'Pont a függvény grafikonján',
  difficulty: 2,
  scenario: 'Adott az $f(x) = -3x + 5$ lineáris függvény.',
  question: 'Az alábbi pontok közül melyik **van rajta** az $f$ függvény grafikonján?',
  visual: {
    type: 'formula',
    formula: 'f(x) = −3 · x + 5'
  },
  options: ['(2; −1)', '(2; 11)', '(−1; 2)', '(0; −5)'],
  answer: '(2; −1)',
  keywords: ['lineáris függvény', 'grafikon', 'behelyettesítés'],
  solution: `Egy $(x; y)$ pont akkor van rajta a grafikonon, ha $f(x) = y$.

Ellenőrizzük a $(2; -1)$ pontot:
$$f(2) = -3 \\cdot 2 + 5 = -6 + 5 = \\mathbf{-1}$$

A többi pont nem illeszkedik: $f(-1) = -3 \\cdot (-1) + 5 = 8 \\neq 2$, és $f(0) = 5 \\neq -5$.

*A (2; 11) előjelhibából adódik ($3 \\cdot 2 + 5 = 11$).*`
},
{
  id: 'G8-H-T-23',
  slotId: 'H-T-23',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.3',
  thinkingSub: '1.4',
  title: 'Ötnapos futóedzés össztávja',
  difficulty: 4,
  scenario: 'Dóra ötnapos futóprogramot követ: az első napon 2,5 km-t fut, majd minden további napon 0,5 km-rel többet, a táblázat szerint.',
  question: 'Hány kilométert fut Dóra összesen az **öt nap** alatt?',
  visual: {
    type: 'table',
    caption: 'Napi futótávok',
    headers: ['Nap', '1.', '2.', '3.', '4.', '5.'],
    rows: [
      ['Táv (km)', '2,5', '3,0', '3,5', '4,0', '4,5']
    ]
  },
  options: ['15 km', '17 km', '17,5 km', '20 km'],
  answer: '17,5 km',
  keywords: ['sorozat összege', 'számtani sorozat', 'tizedes törtek'],
  solution: `Adjuk össze az öt nap távját (párba állítva az elsőt és az utolsót):
$$(2{,}5 + 4{,}5) + (3{,}0 + 4{,}0) + 3{,}5 = 7 + 7 + 3{,}5 = \\mathbf{17{,}5\\text{ km}}$$

Számtani sorozat összegképletével is: $S_5 = \\frac{2{,}5 + 4{,}5}{2} \\cdot 5 = 3{,}5 \\cdot 5 = 17{,}5\\text{ km}$.

*A 17 km a tizedesrész (0,5) elhagyásából adódó számolási hiba.*`
},
{
  id: 'G8-H-T-24',
  slotId: 'H-T-24',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Növekvő lépésközű sorozat',
  difficulty: 3,
  scenario: 'Figyeld meg, hogyan változik az egymást követő elemek közötti különbség a következő számsorozatban!',
  question: 'Melyik szám kerül a kérdőjel helyére?',
  visual: {
    type: 'sequence',
    elements: [2, 5, 10, 17, 26, '?']
  },
  options: ['35', '36', '37', '39'],
  answer: '37',
  keywords: ['sorozat', 'szabályfelismerés', 'négyzetszámok'],
  solution: `Az egymást követő elemek különbségei sorban a páratlan számok:
- $5 - 2 = +3$
- $10 - 5 = +5$
- $17 - 10 = +7$
- $26 - 17 = +9$

A következő lépés $+11$:
$$26 + 11 = \\mathbf{37}$$

(Másik szabály: $a_n = n^2 + 1$, így $a_6 = 6^2 + 1 = 37$.)

*A 35 akkor adódna, ha az utolsó különbséget (+9) ismételnénk meg.*`
},
{
  id: 'G8-H-T-25',
  slotId: 'H-T-25',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.4',
  title: 'Hányadik elem a 64?',
  difficulty: 4,
  scenario: 'Egy számtani sorozat első eleme **4**, és minden következő eleme **3-mal** nagyobb az előzőnél. Az $n$-edik elem képlete: $a_n = 3n + 1$.',
  question: 'Hányadik eleme a sorozatnak a **64**?',
  visual: {
    type: 'sequence',
    elements: [4, 7, 10, 13, '…', 64]
  },
  options: ['20.', '21.', '22.', '24.'],
  answer: '21.',
  keywords: ['számtani sorozat', 'elem sorszáma', 'elsőfokú egyenlet'],
  solution: `Keressük azt az $n$ sorszámot, amelyre $a_n = 64$:
$$3n + 1 = 64$$
$$3n = 63$$
$$n = 63 : 3 = \\mathbf{21}$$

Tehát a 64 a sorozat **21.** eleme.

*A 20. válasz gyakori hiba: $64 - 4 = 60$, $60 : 3 = 20$ — ez a lépések száma, de az első elemet is bele kell számolni ($20 + 1 = 21$).*`
},
{
  id: 'G8-H-T-26',
  slotId: 'H-T-26',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Csökkenő számsorozat',
  difficulty: 1,
  scenario: 'Egy számsorozat tagjai egyenletesen csökkennek:',
  question: 'Melyik szám áll a kérdőjel helyén?',
  visual: {
    type: 'sequence',
    elements: [7, 3, '−1', '−5', '−9', '?']
  },
  options: ['−11', '−12', '−13', '−14'],
  answer: '−13',
  keywords: ['sorozat', 'számtani sorozat', 'negatív számok'],
  solution: `A szomszédos elemek különbsége állandóan $-4$:
$7 - 4 = 3$, $3 - 4 = -1$, $-1 - 4 = -5$, $-5 - 4 = -9$.

A következő elem: $-9 - 4 = \\mathbf{-13}$.

*Csapda: ha negatív számnál elrontjuk az irányt és $-9 + 4 = -5$-öt számolunk, visszafelé lépnénk.*`
},
{
  id: 'G8-H-T-27',
  slotId: 'H-T-27',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Váltakozó előjelű sorozat',
  difficulty: 2,
  scenario: 'Egy számsorozat minden tagját úgy kapjuk, hogy az előzőt ugyanazzal a negatív számmal szorozzuk meg:',
  question: 'Mi a sorozat következő eleme?',
  visual: {
    type: 'sequence',
    elements: [2, '−6', 18, '−54', '?']
  },
  options: ['−162', '−108', '108', '162'],
  answer: '162',
  keywords: ['sorozat', 'mértani sorozat', 'előjelszabály'],
  solution: `A hányados minden lépésben $-3$:
$2 \\cdot (-3) = -6$, $(-6) \\cdot (-3) = 18$, $18 \\cdot (-3) = -54$.

A következő tag: $(-54) \\cdot (-3) = \\mathbf{162}$.

*A $-162$ akkor jönne ki, ha elfelejtenénk, hogy két negatív szám szorzata pozitív.*`
},
{
  id: 'G8-H-T-28',
  slotId: 'H-T-28',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Növekvő különbségek',
  difficulty: 3,
  scenario: 'Egy számsorozat szomszédos tagjainak különbsége szabályosan változik:',
  question: 'Melyik szám következik a sorozatban?',
  visual: {
    type: 'sequence',
    elements: [2, 5, 10, 17, 26, '?']
  },
  options: ['35', '36', '37', '39'],
  answer: '37',
  keywords: ['sorozat', 'különbségsorozat', 'szabálykövetés'],
  solution: `Vizsgáljuk a szomszédos elemek különbségeit:
$5 - 2 = 3$, $10 - 5 = 5$, $17 - 10 = 7$, $26 - 17 = 9$.

A különbségek a páratlan számok ($+3, +5, +7, +9$), tehát a következő növekedés $+11$:
$26 + 11 = \\mathbf{37}$ (a szabály egyébként $a_n = n^2 + 1$, így $6^2 + 1 = 37$).

*A 35 akkor adódna, ha az előző $+9$ különbséget ismételnénk meg.*`
},
{
  id: 'G8-H-T-29',
  slotId: 'H-T-29',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.4',
  title: 'Számtani sorozat tizedik tagja',
  difficulty: 2,
  scenario: 'Egy számtani sorozat 1. eleme **5**, és minden további eleme **4**-gyel nagyobb az előzőnél.',
  question: 'Mennyi a sorozat **10. tagja**?',
  visual: {
    type: 'sequence',
    elements: [5, 9, 13, 17, '…']
  },
  options: ['37', '41', '45', '49'],
  answer: '41',
  keywords: ['számtani sorozat', 'adott sorszámú elem'],
  solution: `Az 1. elemtől a 10. elemig $10 - 1 = 9$ lépést teszünk:
$a_{10} = 5 + 9 \\cdot 4 = 5 + 36 = \\mathbf{41}$.

*A 45 tipikus hiba: $5 + 10 \\cdot 4$ valójában a 11. tagot adja meg.*`
},
{
  id: 'G8-H-T-30',
  slotId: 'H-T-30',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.4',
  title: 'Hányadik elem a 74?',
  difficulty: 3,
  scenario: 'Egy számsorozat 1. eleme **14**, és minden következő eleme **6**-tal nagyobb az előzőnél.',
  question: 'Hányadik eleme a sorozatnak a **74**?',
  visual: {
    type: 'sequence',
    elements: [14, 20, 26, 32, '…']
  },
  options: ['10.', '11.', '12.', '13.'],
  answer: '11.',
  keywords: ['számtani sorozat', 'elem sorszáma'],
  solution: `A különbség az 1. elemtől: $74 - 14 = 60$.
Ehhez $60 : 6 = 10$ lépés szükséges.

Mivel az 1. elemből indultunk, a sorszám: $1 + 10 = \\mathbf{11.}$

*A 10. a lépések száma, nem a sorszám.*`
},
{
  id: 'G8-H-T-31',
  slotId: 'H-T-31',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.3',
  thinkingSub: '1.4',
  title: 'Edzésterv — sorozat összege',
  difficulty: 3,
  scenario: 'Bence edzésterve szerint az 1. héten **10** percet fut egy edzésen, majd minden következő héten **5** perccel növeli az időtartamot, összesen **6** héten át.',
  question: 'Mennyi a sorozat első hat tagjának összege?',
  visual: {
    type: 'sequence',
    elements: [10, 15, 20, 25, 30, 35]
  },
  options: ['105 perc', '125 perc', '135 perc', '150 perc'],
  answer: '135 perc',
  keywords: ['sorozat összege', 'számtani sorozat'],
  solution: `Az első hat tagot párba állíthatjuk a végektől indulva:
$(10 + 35) + (15 + 30) + (20 + 25) = 3 \\cdot 45 = \\mathbf{135}$ perc.

Képlettel: $S_6 = \\dfrac{(10 + 35) \\cdot 6}{2} = \\mathbf{135}$ perc.

*A 105 perc csak az első öt tag összege lenne.*`
},
{
  id: 'G8-H-T-32',
  slotId: 'H-T-32',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.2',
  thinkingSub: '1.2',
  title: 'Pont illeszkedése egyenesre',
  difficulty: 2,
  scenario: 'A koordináta-rendszerben az $y = 2x - 1$ hozzárendelés grafikonját ábrázoltuk, rajta az $A(0; -1)$ és a $B(2; 3)$ ponttal.',
  question: 'Az alábbi pontok közül melyik illeszkedik erre az egyenesre?',
  visual: {
    type: 'coordinateGrid',
    xMin: -2,
    xMax: 4,
    yMin: -3,
    yMax: 6,
    points: [
      {
        label: 'A',
        x: 0,
        y: -1,
        color: '#2563eb'
      },
      {
        label: 'B',
        x: 2,
        y: 3,
        color: '#2563eb'
      }
    ],
    lines: [
      {
        x1: -1,
        y1: -3,
        x2: 3.5,
        y2: 6,
        color: '#2563eb'
      }
    ]
  },
  options: ['(1; 2)', '(3; 5)', '(3; 6)', '(−1; 1)'],
  answer: '(3; 5)',
  keywords: ['lineáris függvény', 'grafikon', 'koordináta-rendszer'],
  solution: `Helyettesítsük be a pontok $x$ koordinátáját az $y = 2x - 1$ szabályba:
- $x = 3$ esetén: $y = 2 \\cdot 3 - 1 = 5 \\implies \\mathbf{(3; 5)}$ illeszkedik az egyenesre.
- Ellenőrzésként: $(1; 2)$-nél $2 \\cdot 1 - 1 = 1 \\ne 2$, $(-1; 1)$-nél $2 \\cdot (-1) - 1 = -3 \\ne 1$.

*A (3; 6) akkor jönne ki, ha elfelejtenénk levonni az 1-et.*`
},
{
  id: 'G8-H-T-33',
  slotId: 'H-T-33',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.3',
  thinkingSub: '1.4',
  title: 'Diákönkormányzati szavazás',
  difficulty: 1,
  scenario: 'Az iskola diákönkormányzati választásán **80** nyolcadikos szavazott négy jelöltre. Az eredményeket az oszlopdiagram mutatja.',
  question: 'A szavazatok hány százalékát kapta Gábor?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Anna',
        value: 28,
        color: '#2563eb'
      },
      {
        label: 'Gábor',
        value: 20,
        color: '#0891b2'
      },
      {
        label: 'Lili',
        value: 18,
        color: '#10b981'
      },
      {
        label: 'Márk',
        value: 14,
        color: '#f59e0b'
      }
    ],
    xLabel: 'Jelölt',
    yLabel: 'Szavazatok (db)',
    yMax: 30
  },
  options: ['20%', '22,5%', '25%', '28%'],
  answer: '25%',
  keywords: ['százalékláb', 'oszlopdiagram', 'arány'],
  solution: `Gábor **20** szavazatot kapott a **80**-ból.
A százalékláb:
$$p = \\frac{20}{80} \\cdot 100\\% = \\frac{1}{4} \\cdot 100\\% = \\mathbf{25\\%}.$$

*A 20% téves, mert a szavazatszámot közvetlenül százaléknak veszi (ez csak 100 szavazónál lenne igaz).*`
},
{
  id: 'G8-H-T-34',
  slotId: 'H-T-34',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Használt e-kerékpár választása',
  difficulty: 4,
  scenario: `Dóra apukája használt elektromos kerékpárt szeretne venni. Négy hirdetés adatait táblázatba gyűjtötte, és az alábbi három szempont szerint választ:
- legfeljebb **320 000 Ft**-ba kerüljön,
- **2021-es** vagy újabb évjáratú legyen,
- a futott távolsága ne haladja meg a **2 500 km**-t.`,
  question: 'Melyik kerékpár felel meg mindhárom feltételnek?',
  visual: {
    type: 'table',
    caption: 'Használt e-kerékpár ajánlatok',
    headers: ['Jellemző', 'Alba', 'Bora', 'Ciro', 'Duna'],
    rows: [
      ['Évjárat', '2022', '2020', '2021', '2023'],
      ['Ár (Ft)', '335 000', '295 000', '315 000', '318 000'],
      ['Futott km', '1 800', '2 100', '2 400', '2 850'],
      ['Akkumulátor', '500 Wh', '400 Wh', '500 Wh', '625 Wh']
    ]
  },
  options: ['Alba', 'Bora', 'Ciro', 'Duna'],
  answer: 'Ciro',
  keywords: ['adatleolvasás', 'táblázat', 'feltételek ellenőrzése'],
  solution: `Ellenőrizzük a négy ajánlatot sorban a három feltételre:
- **Alba:** az ára $335\\,000 > 320\\,000$ Ft — kiesik.
- **Bora:** az évjárata $2020 < 2021$ — kiesik.
- **Ciro:** évjárat $2021 \\ge 2021$, ár $315\\,000 \\le 320\\,000$ Ft, futott táv $2400 \\le 2500$ km — **megfelel**.
- **Duna:** a futott táv $2850 > 2500$ km — kiesik.

*A „2021-es vagy újabb” feltételbe a 2021-es évjárat még beletartozik.*`
},
{
  id: 'G8-H-T-35',
  slotId: 'H-T-35',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Napelem délelőtti termelése',
  difficulty: 1,
  scenario: 'A vonaldiagram egy családi ház napelemének óránkénti energiatermelését (kWh) mutatja egy nyári délelőttön.',
  question: 'Melyik egyórás időszakban nőtt a legnagyobb mértékben a termelés?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Termelés',
        color: '#f59e0b',
        points: [
          {
            x: '7:00',
            y: 1
          },
          {
            x: '8:00',
            y: 3
          },
          {
            x: '9:00',
            y: 6
          },
          {
            x: '10:00',
            y: 8
          },
          {
            x: '11:00',
            y: 9
          },
          {
            x: '12:00',
            y: 10
          }
        ]
      }
    ],
    xLabel: 'Időpont',
    yLabel: 'Termelés (kWh)',
    yMin: 0,
    yMax: 10
  },
  options: ['7:00–8:00', '8:00–9:00', '9:00–10:00', '11:00–12:00'],
  answer: '8:00–9:00',
  keywords: ['vonaldiagram', 'meredekség', 'adatleolvasás'],
  solution: `Számoljuk ki az óránkénti növekedéseket (a grafikon meredekségét):
- 7:00–8:00: $3 - 1 = 2$ kWh,
- **8:00–9:00:** $6 - 3 = \\mathbf{3}$ kWh,
- 9:00–10:00: $8 - 6 = 2$ kWh,
- 11:00–12:00: $10 - 9 = 1$ kWh.

A szakasz 8:00 és 9:00 között a legmeredekebb.

*A 11:00–12:00 időszakban a legmagasabb a termelés értéke, de a növekedés ott a legkisebb.*`
},
{
  id: 'G8-H-T-36',
  slotId: 'H-T-36',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.4',
  title: 'Bajnokság pontrendszere',
  difficulty: 2,
  scenario: 'Egy iskolai kosárlabda-bajnokságban a győzelem **3**, a döntetlen **1**, a vereség **0** pontot ér, így a csapat összpontszáma $P = 3g + d$. A táblázat a 8.b osztály mérlegét mutatja.',
  question: 'Hány pontot szerzett a 8.b osztály csapata?',
  visual: {
    type: 'table',
    caption: 'A 8.b osztály mérlege',
    headers: ['Győzelem (g)', 'Döntetlen (d)', 'Vereség (v)'],
    rows: [
      ['7', '4', '3']
    ]
  },
  options: ['21 pont', '25 pont', '28 pont', '30 pont'],
  answer: '25 pont',
  keywords: ['hozzárendelési szabály', 'behelyettesítés', 'táblázat'],
  solution: `Helyettesítsük be a táblázat értékeit ($g = 7$, $d = 4$) a szabályba:
$$P = 3 \\cdot 7 + 4 = 21 + 4 = \\mathbf{25}\\text{ pont.}$$

*A 28 pont akkor jönne ki, ha a 3 vereséget is hozzáadnánk (1-1 ponttal).*`
},
{
  id: 'G8-H-T-37',
  slotId: 'H-T-37',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.4',
  thinkingSub: '1.4',
  title: 'Osztálykirándulás — buszköltség',
  difficulty: 3,
  scenario: 'Egy különjáratú busz bérleti díja rögzített összeg, ezért az egy diákra jutó költség **fordítottan arányos** a résztvevők számával.',
  question: 'Mennyit fizet egy diák, ha **24** helyett **30** fő utazik a busszal?',
  visual: {
    type: 'table',
    caption: 'Buszbérlés költségmegosztása',
    headers: ['Résztvevők száma (fő)', 'Egy főre jutó díj (Ft)'],
    rows: [
      ['24', '5 000'],
      ['30', '?']
    ]
  },
  options: ['3 600 Ft', '4 000 Ft', '4 400 Ft', '6 250 Ft'],
  answer: '4 000 Ft',
  keywords: ['fordított arányosság', 'szorzat állandósága'],
  solution: `Fordított arányosságnál a két mennyiség szorzata (a busz teljes bérleti díja) állandó:
$$24 \\cdot 5000 = 120\\,000\\text{ Ft.}$$

30 diák esetén egy főre jut:
$$120\\,000 : 30 = \\mathbf{4000}\\text{ Ft.}$$

*A 6 250 Ft tévesen egyenes arányossággal számolt ($5000 \\cdot 30 : 24$), pedig több utasnál kevesebbet fizet egy fő.*`
},
{
  id: 'G8-H-T-38',
  slotId: 'H-T-38',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Csíkos takaró fonala',
  difficulty: 4,
  scenario: 'Nóra szürke és bordó fonalból horgol egy takarót. A szürke csíkok a teljes takaró **20%**-át teszik ki, és ehhez pontosan **3 gombolyag** szürke fonalra van szüksége.',
  question: 'Hány gombolyag **bordó** fonal kell a takaróhoz?',
  visual: {
    type: 'figure',
    width: 10,
    height: 3,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0.7],
          [2, 0.7],
          [2, 2.5],
          [0, 2.5]
        ],
        fill: '#94a3b8',
        stroke: '#334155',
        label: '20%'
      },
      {
        kind: 'polygon',
        points: [
          [2, 0.7],
          [10, 0.7],
          [10, 2.5],
          [2, 2.5]
        ],
        fill: '#fda4af',
        stroke: '#9f1239',
        label: '80%'
      },
      {
        kind: 'dim',
        from: [0, 0.7],
        to: [2, 0.7],
        text: '3 gombolyag',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [2, 0.7],
        to: [10, 0.7],
        text: '? gombolyag',
        offset: -0.45
      }
    ]
  },
  options: ['9 gombolyag', '12 gombolyag', '15 gombolyag', '16 gombolyag'],
  answer: '12 gombolyag',
  keywords: ['arány nem 1-hez', 'százalék–tört megfeleltetés'],
  solution: `A bordó rész a takaró $100\\% - 20\\% = 80\\%$-a.
Mivel a $80\\%$ pontosan $4$-szerese a $20\\%$-nak ($80 : 20 = 4$), bordó fonalból is $4$-szer annyi kell:
$$4 \\cdot 3 = \\mathbf{12}\\text{ gombolyag.}$$

*A 15 gombolyag az egész takaróhoz szükséges összes fonal ($3 + 12$), nem csak a bordó.*`
},
{
  id: 'G8-H-T-39',
  slotId: 'H-T-39',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Hőmérséklet a hegycsúcson',
  difficulty: 2,
  scenario: 'A vonaldiagram egy téli napon a levegő hőmérsékletét (°C) mutatja a tengerszint feletti magasság függvényében.',
  question: 'Hány fokkal csökken a hőmérséklet **500 m** emelkedésenként a diagram szerint?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Hőmérséklet',
        color: '#0891b2',
        points: [
          {
            x: '0 m',
            y: 4
          },
          {
            x: '500 m',
            y: 1
          },
          {
            x: '1000 m',
            y: -2
          },
          {
            x: '1500 m',
            y: -5
          },
          {
            x: '2000 m',
            y: -8
          }
        ]
      }
    ],
    xLabel: 'Magasság',
    yLabel: 'Hőmérséklet (°C)',
    yMin: -8,
    yMax: 4
  },
  options: ['2 °C-kal', '3 °C-kal', '4 °C-kal', '6 °C-kal'],
  answer: '3 °C-kal',
  keywords: ['grafikon leolvasása', 'lineáris összefüggés', 'negatív számok'],
  solution: `Olvassuk le két szomszédos pont értékét (pl. 0 m-en $4\\,^\\circ\\text{C}$, 500 m-en $1\\,^\\circ\\text{C}$, 1000 m-en $-2\\,^\\circ\\text{C}$):
$$4 - 1 = 3, \\qquad 1 - (-2) = 3.$$

Tehát 500 m emelkedésenként **3 °C-kal** csökken a hőmérséklet.

*A 6 °C az 1000 m-re jutó csökkenés.*`
},
{
  id: 'G8-H-T-40',
  slotId: 'H-T-40',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.4',
  title: 'Taxidíj kiszámítása',
  difficulty: 2,
  scenario: 'Egy városi taxitársaság az alapdíjból és a kilométerdíjból az alábbi képlettel számítja a viteldíjat:',
  question: 'Mennyibe kerül egy **7 km**-es taxiút?',
  visual: {
    type: 'formula',
    formula: 'D = 1100 + 440 · x',
    variables: [
      {
        name: 'D',
        desc: 'fizetendő viteldíj (Ft)'
      },
      {
        name: 'x',
        desc: 'megtett távolság (km)'
      }
    ]
  },
  options: ['3 080 Ft', '4 180 Ft', '4 540 Ft', '10 780 Ft'],
  answer: '4 180 Ft',
  keywords: ['hozzárendelési szabály', 'lineáris függvény', 'behelyettesítés'],
  solution: `Helyettesítsük be az $x = 7$ értéket a képletbe (előbb szorzás, majd összeadás):
$$D = 1100 + 440 \\cdot 7 = 1100 + 3080 = \\mathbf{4180}\\text{ Ft.}$$

*A 3 080 Ft-ból hiányzik az alapdíj; a 10 780 Ft pedig a hibás $(1100 + 440) \\cdot 7$ sorrend eredménye.*`
},
{
  id: 'G8-H-T-41',
  slotId: 'H-T-41',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.2',
  title: 'Egyenlőtlenség megoldása',
  difficulty: 3,
  scenario: 'Oldd meg a $2x - 3 \\le 5$ egyenlőtlenséget a valós számok halmazán!',
  question: 'Melyik állítás adja meg a helyes megoldáshalmazt?',
  visual: {
    type: 'numberLine',
    min: -2,
    max: 8,
    divisions: 10,
    points: [
      {
        x: 4,
        label: '4'
      }
    ],
    labelEvery: 2
  },
  options: ['x ≤ 4', 'x < 4', 'x ≥ 4', 'x ≤ 1'],
  answer: 'x ≤ 4',
  keywords: ['egyenlőtlenség', 'elsőfokú', 'megoldáshalmaz'],
  solution: `Adjunk mindkét oldalhoz 3-at, majd osszunk 2-vel:
$$2x - 3 \\le 5 \\implies 2x \\le 8 \\implies \\mathbf{x \\le 4}.$$

Mivel pozitív számmal (2-vel) osztottunk, a relációjel iránya nem változik, és a $\\le$ miatt a 4 is megoldás.

*Az $x \\le 1$ akkor adódna, ha 3 hozzáadása helyett kivonnánk 3-at az 5-ből.*`
},
{
  id: 'G8-H-T-42',
  slotId: 'H-T-42',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Mobilnet-csomag választása',
  difficulty: 4,
  scenario: `Kristóf új mobil-előfizetést választ a táblázat négy csomagja közül. Mindhárom alábbi feltételének teljesülnie kell:
- a havidíj legfeljebb **4 500 Ft** legyen,
- legalább **15 GB** adatforgalmat tartalmazzon,
- a lebeszélhető idő legalább **100 perc** legyen.`,
  question: 'Melyik díjcsomag felel meg Kristóf mindhárom feltételének?',
  visual: {
    type: 'table',
    caption: 'Mobil-előfizetési csomagok',
    headers: ['Jellemző', 'Start', 'Plusz', 'NetMax', 'Komfort'],
    rows: [
      ['Havidíj (Ft)', '3 900', '4 800', '4 300', '4 400'],
      ['Adatforgalom', '12 GB', '20 GB', '25 GB', '18 GB'],
      ['Beszédidő', '150 perc', '120 perc', '80 perc', '100 perc'],
      ['SMS', '50 db', '100 db', '20 db', '40 db']
    ]
  },
  options: ['Start', 'Plusz', 'NetMax', 'Komfort'],
  answer: 'Komfort',
  keywords: ['táblázat', 'adatleolvasás', 'több feltétel'],
  solution: `Ellenőrizzük sorban a csomagokat:
- **Start:** adatforgalma $12 < 15$ GB — kiesik.
- **Plusz:** havidíja $4800 > 4500$ Ft — kiesik.
- **NetMax:** beszédideje $80 < 100$ perc — kiesik.
- **Komfort:** $4400 \\le 4500$ Ft, $18 \\ge 15$ GB, $100 \\ge 100$ perc — **mindhárom feltétel teljesül**.

*A „legalább 100 perc” feltételnek a pontosan 100 perc is megfelel.*`
},
{
  id: 'G8-H-T-43',
  slotId: 'H-T-43',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.3',
  thinkingSub: '1.4',
  title: 'Kördiagram — összes válaszadó',
  difficulty: 2,
  scenario: 'Egy iskolai felmérésben megkérdezték a diákokat, mivel járnak iskolába. A kördiagram a megoszlást mutatja. A **kerékpárral** érkezők száma pontosan **27 fő**.',
  question: 'Összesen hány diák vett részt a felmérésben?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Busz',
        value: 40,
        color: '#2563eb'
      },
      {
        label: 'Gyalog',
        value: 30,
        color: '#10b981'
      },
      {
        label: 'Kerékpár',
        value: 15,
        color: '#f59e0b'
      },
      {
        label: 'Autó',
        value: 15,
        color: '#ef4444'
      }
    ]
  },
  options: ['120 fő', '150 fő', '180 fő', '200 fő'],
  answer: '180 fő',
  keywords: ['százalékalap', 'kördiagram'],
  solution: `A kördiagramról leolvasható, hogy a kerékpárral érkezők aránya **15%**, ez felel meg **27 főnek**.
$$1\\% = \\frac{27}{15} = 1{,}8\\text{ fő} \\implies 100\\% = 1{,}8 \\cdot 100 = \\mathbf{180}\\text{ fő.}$$

*Ellenőrzés: $180 \\cdot 0{,}15 = 27$ fő.*`
},
{
  id: 'G8-H-T-44',
  slotId: 'H-T-44',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Palacsintatészta arányosítása',
  difficulty: 2,
  scenario: 'Egy palacsintarecept **4 főre** adja meg a hozzávalókat. Az osztályfőnöki órára **10 főre** szeretnének sütni ugyanilyen arányban.',
  question: 'Hány gramm lisztre lesz szükség **10 főre**?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 10,
    ingredients: [
      {
        name: 'Liszt',
        amount: 240,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 300,
        unit: 'ml'
      },
      {
        name: 'Tojás',
        amount: 2,
        unit: 'db'
      }
    ],
    highlight: 'Liszt'
  },
  options: ['480 g', '540 g', '600 g', '720 g'],
  answer: '600 g',
  keywords: ['arány nem 1-hez', 'egyenes arányosság', 'recept'],
  solution: `A létszámok aránya $\\dfrac{10}{4} = 2{,}5$, vagyis minden hozzávalóból $2{,}5$-szeres mennyiség kell:
$$240 \\cdot 2{,}5 = \\mathbf{600}\\text{ g liszt.}$$

(Másik út: 1 főre $240 : 4 = 60$ g, 10 főre $10 \\cdot 60 = 600$ g.)

*A 480 g csak 8 főre (kétszeres adagra) lenne elég.*`
},
{
  id: 'G8-H-T-45',
  slotId: 'H-T-45',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.1',
  thinkingSub: '1.4',
  title: 'Területképlet átrendezése',
  difficulty: 3,
  scenario: 'A háromszög területét az alábbi képlettel számítjuk ki:',
  question: 'Melyik képlet fejezi ki helyesen az $m$ magasságot?',
  visual: {
    type: 'formula',
    formula: 'T = (a · m) / 2',
    variables: [
      {
        name: 'T',
        desc: 'terület'
      },
      {
        name: 'a',
        desc: 'oldal hossza'
      },
      {
        name: 'm',
        desc: 'az oldalhoz tartozó magasság'
      }
    ]
  },
  options: ['m = (2 · T) / a', 'm = T / (2 · a)', 'm = (2 · a) / T', 'm = 2 · T · a'],
  answer: 'm = (2 · T) / a',
  keywords: ['képlet átrendezése', 'algebrai művelet'],
  solution: `Szorozzuk meg mindkét oldalt 2-vel, majd osszuk el $a$-val:
$$T = \\frac{a \\cdot m}{2} \\implies 2 \\cdot T = a \\cdot m \\implies m = \\mathbf{\\frac{2 \\cdot T}{a}}.$$

*A $T / (2 \\cdot a)$ hiba akkor adódik, ha a 2-vel szorzás helyett elosztjuk a $T$-t 2-vel.*`
},
{
  id: 'G8-H-T-46',
  slotId: 'H-T-46',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.2',
  thinkingSub: '1.4',
  title: 'Alkatrész nagyítása 2 : 5 arányban',
  difficulty: 3,
  scenario: 'Egy tervező **2 : 5** arányban készít nagyított modellt egy alkatrész tervrajzáról (a tervrajzon lévő **2 cm** a modellen **5 cm**-nek felel meg).',
  question: 'Hány centiméter hosszú a modellen az a rész, amelyik a tervrajzon **6,4 cm**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 3.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 1.1],
          [2.5, 1.1],
          [2.5, 2.5],
          [0.5, 2.5]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: 'Rajz'
      },
      {
        kind: 'line',
        from: [3, 1.8],
        to: [4.3, 1.8],
        arrow: true,
        color: '#0f172a',
        width: 2
      },
      {
        kind: 'text',
        at: [3.65, 2.3],
        text: '2 : 5',
        size: 13
      },
      {
        kind: 'polygon',
        points: [
          [4.7, 0.8],
          [9.5, 0.8],
          [9.5, 2.8],
          [4.7, 2.8]
        ],
        fill: '#fef3c7',
        stroke: '#b45309',
        label: 'Modell'
      },
      {
        kind: 'dim',
        from: [0.5, 1.1],
        to: [2.5, 1.1],
        text: '6,4 cm',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [4.7, 0.8],
        to: [9.5, 0.8],
        text: '? cm',
        offset: -0.45
      }
    ]
  },
  options: ['12,8 cm', '15 cm', '16 cm', '32 cm'],
  answer: '16 cm',
  keywords: ['méretarány nem 1-hez', 'nagyítás'],
  solution: `A $2 : 5$ arány azt jelenti, hogy a modellen minden méret $\\dfrac{5}{2} = 2{,}5$-szerese a rajzénak:
$$6{,}4 \\cdot \\frac{5}{2} = 3{,}2 \\cdot 5 = \\mathbf{16}\\text{ cm.}$$

*A 32 cm akkor jönne ki, ha csak 5-tel szoroznánk, és elfelejtenénk 2-vel osztani.*`
},
{
  id: 'G8-H-T-47',
  slotId: 'H-T-47',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.4',
  title: 'Lépcsős díszfal',
  difficulty: 2,
  scenario: 'Egy kertben díszkockákból lépcsős falat raknak: az 1. sorban **3**, a 2. sorban **5**, a 3. sorban **7**, a 4. sorban **9** kocka van, és minden további sorban 2-vel több.',
  question: 'Hány díszkocka kerül a **12. sorba**?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 3
      },
      {
        label: '2. sor',
        count: 5
      },
      {
        label: '3. sor',
        count: 7
      },
      {
        label: '4. sor',
        count: 9
      }
    ]
  },
  options: ['23 db', '25 db', '27 db', '29 db'],
  answer: '25 db',
  keywords: ['számtani sorozat', 'adott sorszámú elem', 'szabálykövetés'],
  solution: `Az $n$-edik sorban $2n + 1$ kocka van (ellenőrzés: $n=1 \\to 3$, $n=4 \\to 9$).
A 12. sorban:
$$2 \\cdot 12 + 1 = \\mathbf{25}\\text{ db.}$$

*A 27 db akkor adódna, ha $3 + 12 \\cdot 2$-vel számolnánk (12 lépést 11 helyett).*`
},
{
  id: 'G8-H-T-48',
  slotId: 'H-T-48',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.4',
  thinkingSub: '1.1',
  title: 'Fordított arányosság felismerése',
  difficulty: 1,
  scenario: 'Az alábbiakban négy hétköznapi mennyiségpárt soroltunk fel.',
  question: 'Melyik két mennyiség között áll fenn **fordított arányosság**?',
  visual: null,
  options: [
    'A vásárolt alma tömege és a fizetendő összeg',
    'Egy állandó hosszúságú út megtételéhez szükséges idő és az átlagsebesség',
    'Egy négyzet oldalának hossza és a kerülete',
    'A ledolgozott órák száma és a fix órabérért kapott fizetés'
  ],
  answer: 'Egy állandó hosszúságú út megtételéhez szükséges idő és az átlagsebesség',
  keywords: ['fordított arányosság', 'egyenes arányosság', 'változók kapcsolata'],
  solution: `Fordított arányosságnál ha az egyik mennyiség $k$-szorosára nő, a másik $k$-ad részére csökken (szorzatuk állandó).

Állandó $s$ úthossz esetén $v \\cdot t = s$: kétszer akkora átlagsebességgel feleannyi idő alatt tesszük meg ugyanazt az utat.

*A másik három esetben a mennyiségek együtt, ugyanakkora arányban nőnek (egyenes arányosság).*`
},
{
  id: 'G8-H-T-49',
  slotId: 'H-T-49',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.3',
  thinkingSub: '1.4',
  title: 'Kávézó — bögrepiramis',
  difficulty: 3,
  scenario: 'Egy kávézó kirakatában bögrékből építenek tornyot: a legfelső (1.) sorban **2**, alatta **4**, a 3. sorban **6**, a 4. sorban **8** bögre áll, és így tovább, soronként 2-vel több, összesen **7 sorban**.',
  question: 'Összesen hány bögre alkotja a **7 soros** tornyot?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 2
      },
      {
        label: '2. sor',
        count: 4
      },
      {
        label: '3. sor',
        count: 6
      },
      {
        label: '4. sor',
        count: 8
      }
    ]
  },
  options: ['42 db', '49 db', '56 db', '64 db'],
  answer: '56 db',
  keywords: ['sorozat összege', 'számtani sorozat'],
  solution: `A 7 sor bögreszámai: $2, 4, 6, 8, 10, 12, 14$.
Összegük:
$$S_7 = \\frac{(2 + 14) \\cdot 7}{2} = 8 \\cdot 7 = \\mathbf{56}\\text{ db.}$$

*A 42 db csak 6 sor összege lenne ($2 + 4 + 6 + 8 + 10 + 12 = 42$).*`
},
{
  id: 'G8-H-T-50',
  slotId: 'H-T-50',
  grade: 8,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Nagymama és unoka kora',
  difficulty: 4,
  scenario: 'Anna nagymamája pontosan **5-ször** annyi idős, mint Anna. A két életkor összege **78 év**.',
  question: 'Hány éves Anna nagymamája?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Anna kora',
        formula: 'x év'
      },
      {
        label: 'Nagymama kora',
        formula: '5 · x év'
      },
      {
        label: 'Összesen',
        formula: 'x + 5x = 78'
      }
    ]
  },
  options: ['13 éves', '60 éves', '65 éves', '68 éves'],
  answer: '65 éves',
  keywords: ['elsőfokú egyenlet', 'szöveges feladat'],
  solution: `Jelölje Anna korát $x$, ekkor a nagymama $5x$ éves. Az egyenlet:
$$x + 5x = 78 \\implies 6x = 78 \\implies x = 13.$$

Anna 13 éves, a nagymamája pedig $5 \\cdot 13 = \\mathbf{65}$ éves.

*Csapda: a 13 éves Anna kora, de a kérdés a nagymama életkorára vonatkozik.*`
},
{
  id: 'G8-M-A-01',
  slotId: 'M-A-01',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.4',
  title: 'Kettős akció a sportboltban',
  difficulty: 5,
  scenario: 'Egy télikabát eredeti ára **32 000 Ft**. A szezon végi kiárusításon először **25%-kal** leárazták, majd a maradék készletre további **10%** kedvezményt adtak a már csökkentett árból.',
  question: 'Mennyibe kerül most a kabát?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Eredeti ár',
        price: '32 000 Ft'
      },
      {
        label: '1. leárazás',
        price: '−25%'
      },
      {
        label: '2. leárazás (további)',
        price: '−10%'
      }
    ]
  },
  options: ['20 800 Ft', '21 600 Ft', '22 400 Ft', '24 000 Ft'],
  answer: '21 600 Ft',
  keywords: ['százalékérték', 'egymást követő kedvezmény', 'árváltozás'],
  solution: `**1. leárazás (−25%):** az eredeti ár 75%-a marad:
$32\\,000 \\cdot 0{,}75 = 24\\,000$ Ft.

**2. leárazás (−10% a csökkentett árból):** ennek a 90%-át kell kifizetni:
$24\\,000 \\cdot 0{,}9 = \\mathbf{21\\,600}$ Ft.

*A 20 800 Ft akkor jönne ki, ha a két százalékot egyszerűen összeadnánk (−35%) — de a második kedvezmény már a kisebb alapból (24 000 Ft-ból) számítódik.*`
},
{
  id: 'G8-M-A-02',
  slotId: 'M-A-02',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.4',
  title: 'Éjszakai repülőjárat időzónán át',
  difficulty: 5,
  scenario: 'Egy közvetlen járat Bécsből **22:35**-kor indul, és helyi idő szerint másnap **06:20**-kor száll le Dubajban. Dubajban az időeltolódás miatt **3 órával többet** mutat az óra, mint Bécsben.',
  question: 'Mennyi a tényleges repülési idő?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '22:35',
        label: 'Indulás (bécsi idő)',
        color: '#2563eb'
      },
      {
        t: '+3 óra',
        label: 'Időeltolódás (Dubaj előrébb jár)',
        color: '#64748b'
      },
      {
        t: '06:20',
        label: 'Érkezés másnap (dubaji helyi idő)',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['4 óra 45 perc', '5 óra 15 perc', '7 óra 45 perc', '10 óra 45 perc'],
  answer: '4 óra 45 perc',
  keywords: ['időzóna', 'időtartam', 'repülőjárat'],
  solution: `Először váltsuk át az érkezési időt bécsi időre (3 órával vissza):
$06{:}20 - 3\\text{ óra} = 03{:}20$ (másnap).

Ezután számoljuk ki a $22{:}35$-től $03{:}20$-ig eltelt időt:
- éjfélig ($22{:}35 \\to 24{:}00$): $1\\text{ óra } 25\\text{ perc}$,
- éjféltől ($00{:}00 \\to 03{:}20$): $3\\text{ óra } 20\\text{ perc}$.

Összesen: $\\mathbf{4\\text{ óra } 45\\text{ perc}}$.

*A 7 óra 45 perc az időeltolódás figyelmen kívül hagyása, a 10 óra 45 perc pedig a +3 óra fordított irányú elszámolása.*`
},
{
  id: 'G8-M-A-03',
  slotId: 'M-A-03',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Öntözőtartály feltöltése',
  difficulty: 4,
  scenario: 'Egy kerti öntözőtartály térfogata **6 m³**, és jelenleg **25%-ig** van tele vízzel. Egy szivattyúval **30 liter/perc** sebességgel töltik tovább egészen a teljes megtelésig.',
  question: 'Hány percig kell működnie a szivattyúnak?',
  visual: {
    type: 'pool',
    volumeM3: 6,
    flowLmin: 30
  },
  options: ['50 perc', '150 perc', '180 perc', '200 perc'],
  answer: '150 perc',
  keywords: ['mértékegység-átváltás', 'köbméter', 'liter', 'százalék'],
  solution: `**Átváltás literre:** $1\\text{ m}^3 = 1\\,000\\text{ liter}$, tehát a tartály teljes térfogata $6 \\cdot 1\\,000 = 6\\,000\\text{ liter}$.

**Hiányzó vízmennyiség:** a tartály 25%-a már tele van, így $75\\%$-át kell még feltölteni:
$6\\,000 \\cdot 0{,}75 = 4\\,500\\text{ liter}$.

**Feltöltési idő:** $4\\,500 : 30 = \\mathbf{150}$ perc.

*Az 50 perc a már benne lévő 25% feltöltési ideje, a 200 perc pedig a teljesen üres tartályé lenne.*`
},
{
  id: 'G8-M-A-04',
  slotId: 'M-A-04',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'Hengeres fémtartály festése',
  difficulty: 6,
  scenario: 'Egy mezőgazdasági telepen egy **2 m sugarú**, **5 m magas** függőleges henger alakú fémtartály **palástját és felső lapját** festik le rozsdagátló festékkel ($\\pi \\approx 3{,}14$). Egy doboz festék **12 m²** felületre elegendő, és egy doboz ára **6 800 Ft**.',
  question: 'Mennyibe kerül a szükséges festék, ha csak egész dobozokat lehet vásárolni?',
  visual: {
    type: 'cylinder',
    rLabel: 'r = 2 m',
    hLabel: 'm = 5 m',
    label: 'Fémtartály (palást + felső lap)'
  },
  options: ['40 800 Ft', '42 704 Ft', '47 600 Ft', '54 400 Ft'],
  answer: '47 600 Ft',
  keywords: ['henger', 'palást', 'felszín', 'felfelé kerekítés'],
  solution: `**Festendő felület:**
- Palást: $A_p = 2 \\cdot r \\cdot \\pi \\cdot m = 2 \\cdot 2 \\cdot 3{,}14 \\cdot 5 = 62{,}8\\text{ m}^2$.
- Felső körlap: $A_t = r^2 \\cdot \\pi = 2^2 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$.
- Összesen: $62{,}8 + 12{,}56 = 75{,}36\\text{ m}^2$.

**Dobozok száma:** $75{,}36 : 12 = 6{,}28 \\to \\mathbf{7\\text{ doboz}}$ (felfelé kell kerekíteni, mert 6 doboz nem elég).

**Költség:** $7 \\cdot 6\\,800 = \\mathbf{47\\,600}$ Ft.

*A 40 800 Ft (6 doboz) lefelé kerekítésből vagy a tető elhagyásából adódik, az 54 400 Ft (8 doboz) pedig akkor, ha az alsó lapot is lefestenénk.*`
},
{
  id: 'G8-M-A-05',
  slotId: 'M-A-05',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.3',
  title: 'Ajándékcsomagok összeállítása',
  difficulty: 4,
  scenario: 'Egy iskolai jótékonysági vásárra **84** csokoládét, **126** müzliszeletet és **168** gyümölcslevet szeretnének szétosztani egyforma ajándékcsomagokba úgy, hogy mindenből ugyanannyi kerüljön minden csomagba, és semmi ne maradjon ki. A lehető **legtöbb** csomagot akarják elkészíteni.',
  question: 'Hány darab termék kerül összesen egyetlen csomagba?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Csokoládé',
        count: 84,
        unit: 'db',
        color: '#fef3c7'
      },
      {
        label: 'Müzliszelet',
        count: 126,
        unit: 'db',
        color: '#dcfce7'
      },
      {
        label: 'Gyümölcslé',
        count: 168,
        unit: 'db',
        color: '#dbeafe'
      }
    ]
  },
  options: ['6 db', '9 db', '18 db', '42 db'],
  answer: '9 db',
  keywords: ['legnagyobb közös osztó', 'lnko', 'szétosztás'],
  solution: `A csomagok legnagyobb lehetséges száma a három mennyiség legnagyobb közös osztója:
$84 = 2^2 \\cdot 3 \\cdot 7$, $126 = 2 \\cdot 3^2 \\cdot 7$, $168 = 2^3 \\cdot 3 \\cdot 7$.
$\\text{lnko}(84; 126; 168) = 2 \\cdot 3 \\cdot 7 = 42$ csomag.

Egy csomagba kerül:
- $84 : 42 = 2$ csokoládé,
- $126 : 42 = 3$ müzliszelet,
- $168 : 42 = 4$ gyümölcslé.

Összesen $2 + 3 + 4 = \\mathbf{9}$ db termék.

*A 42 db a csomagok száma, nem az egy csomagba kerülő termékek száma!*`
},
{
  id: 'G8-M-A-06',
  slotId: 'M-A-06',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Szörphígítási arányok',
  difficulty: 5,
  scenario: 'Egy málnaszörp flakonján az ajánlott hígítási arány **1 : 6** (1 rész szörphöz 6 rész víz). Bence négy különböző kancsóban próbálta ki a keverést a táblázat szerint.',
  question: 'Melyik kancsóban lett az ital **édesebb** (töményebb), mint az ajánlott 1 : 6 arányú keverék?',
  visual: {
    type: 'table',
    caption: 'Keverési próbák (szörp és víz)',
    headers: ['Kancsó', 'Szörp', 'Víz'],
    rows: [
      ['A', '2 dl', '14 dl'],
      ['B', '3 dl', '18 dl'],
      ['C', '2,5 dl', '14 dl'],
      ['D', '1,5 dl', '10 dl']
    ]
  },
  options: ['A kancsó', 'B kancsó', 'C kancsó', 'D kancsó'],
  answer: 'C kancsó',
  keywords: ['arányszámítás', '1-hez viszonyított arány', 'hígítás'],
  solution: `Számítsuk ki minden kancsónál, hogy **1 dl szörpre** hány dl víz jut (minél kevesebb víz, annál édesebb):

- **A:** $14 : 2 = 7$ dl víz ($1 : 7$, hígabb)
- **B:** $18 : 3 = 6$ dl víz ($1 : 6$, pontosan olyan)
- **C:** $14 : 2{,}5 = 5{,}6$ dl víz ($1 : 5{,}6$, **édesebb**)
- **D:** $10 : 1{,}5 \\approx 6{,}67$ dl víz (hígabb)

A helyes válasz a **C kancsó**.

*Sokan tévesen a legnagyobb szörpmennyiséget (B: 3 dl) választják, de az arány a szörp és a víz hányadosától függ.*`
},
{
  id: 'G8-M-A-07',
  slotId: 'M-A-07',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.4',
  thinkingSub: '2.4',
  title: 'Túraútvonal a turistatérképen',
  difficulty: 5,
  scenario: 'Egy **1 : 40 000** méretarányú turistatérképen a kilátó és a menedékház közötti ösvény hossza **20 cm**. Egy osztály átlagosan **5 km/h** sebességgel halad ezen a szakaszon.',
  question: 'Hány perc alatt teszi meg az osztály a távot?',
  visual: {
    type: 'table',
    caption: 'Túraadatok',
    headers: ['Adat', 'Érték'],
    rows: [
      ['Méretarány', '1 : 40 000'],
      ['Térképi távolság', '20 cm'],
      ['Átlagsebesség', '5 km/h']
    ]
  },
  options: ['66 perc', '80 perc', '96 perc', '120 perc'],
  answer: '96 perc',
  keywords: ['méretarány', 'mértékegység-átváltás', 'időszámítás'],
  solution: `**Valódi távolság:**
$20 \\cdot 40\\,000 = 800\\,000\\text{ cm} = 8\\,000\\text{ m} = 8\\text{ km}$.

**Menetidő:**
$t = 8 : 5 = 1{,}6\\text{ óra}$.

**Átváltás percre:** $1{,}6 \\cdot 60 = \\mathbf{96}$ perc (1 óra 36 perc).

*A 66 perc a leggyakoribb csapda: az 1,6 óra nem 1 óra 6 perc, hanem $1\\text{ óra} + 0{,}6 \\cdot 60\\text{ perc} = 1\\text{ óra } 36\\text{ perc}$.*`
},
{
  id: 'G8-M-A-08',
  slotId: 'M-A-08',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'L alakú terasz burkolása',
  difficulty: 6,
  scenario: 'Egy L alakú teraszt (méretei az ábrán) **40 cm × 40 cm**-es térkövekkel burkolnak. A vágások miatt a pontos területhez képest **10%-kal több** térkövet rendelnek (szükség esetén felfelé kerekítve egész darabra).',
  question: 'Hány darab térkövet kell rendelni?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 10,
      h: 6
    },
    cut: {
      w: 4,
      h: 2
    },
    unit: 'm'
  },
  options: ['325 db', '357 db', '358 db', '413 db'],
  answer: '358 db',
  keywords: ['L alakú terület', 'százalékos növelés', 'felfelé kerekítés'],
  solution: `**Terasz területe:**
$T = 10 \\cdot 6 - 4 \\cdot 2 = 60 - 8 = 52\\text{ m}^2$.

**Egy térkő területe:** $0{,}4 \\cdot 0{,}4 = 0{,}16\\text{ m}^2$.

**Pontos darabszám:** $52 : 0{,}16 = 325$ db.

**10% vágási ráhagyással:** $325 \\cdot 1{,}1 = 357{,}5 \\to \\mathbf{358}$ db (felfelé kerekítve).

*A 325 db a ráhagyás nélküli darabszám, a 357 db lefelé kerekítés, a 413 db pedig akkor adódik, ha elfelejtjük levonni a kivágott 4 × 2 m-es részt.*`
},
{
  id: 'G8-M-A-09',
  slotId: 'M-A-09',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.1',
  thinkingSub: '2.1',
  title: 'Gyümölcsturmix a mérőpohárban',
  difficulty: 3,
  scenario: 'Dóra négy összetevőből készít gyümölcsturmixot; az oszlopdiagram az egyes alapanyagok mennyiségét mutatja milliliterben. Az elkészült italt egy **800 ml-es** mérőpohárba önti, amelynek skálája **50 ml-enként** van beosztva.',
  question: 'Hány osztásnyi hely marad **üresen** a mérőpohár tetejéig?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Narancslé',
        value: 180,
        color: '#f59e0b'
      },
      {
        label: 'Almalé',
        value: 140,
        color: '#22c55e'
      },
      {
        label: 'Joghurt',
        value: 130,
        color: '#3b82f6'
      },
      {
        label: 'Víz',
        value: 100,
        color: '#06b6d4'
      }
    ],
    yLabel: 'ml',
    yMax: 200
  },
  options: ['4 osztás', '5 osztás', '11 osztás', '16 osztás'],
  answer: '5 osztás',
  keywords: ['oszlopdiagram', 'skála', 'összeadás'],
  solution: `**Összes összetevő:**
$180 + 140 + 130 + 100 = 550\\text{ ml}$.

**Üresen maradó térfogat:**
$800 - 550 = 250\\text{ ml}$.

**Osztások száma (50 ml/osztás):**
$250 : 50 = \\mathbf{5}$ osztás.

*A 11 osztás a megtöltött rész ($550 : 50$), a 16 osztás pedig a teljes 800 ml-es mérőpohár beosztásainak száma.*`
},
{
  id: 'G8-M-A-10',
  slotId: 'M-A-10',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.1',
  thinkingSub: '2.2',
  title: 'Pontok a számegyenesen',
  difficulty: 4,
  scenario: 'A számegyenesen a **−2** és **2** közötti szakaszt **16** egyenlő részre osztották. Az $A$ és $B$ pontok a megjelölt osztáspontokon állnak.',
  question: 'Mennyi az $A$ és $B$ pontok számértékének **összege**?',
  visual: {
    type: 'numberLine',
    min: -2,
    max: 2,
    divisions: 16,
    labelEvery: 4,
    points: [
      {
        x: -1.25,
        label: 'A'
      },
      {
        x: 0.75,
        label: 'B'
      }
    ]
  },
  options: ['−2', '−0,5', '0,5', '2'],
  answer: '−0,5',
  keywords: ['számegyenes', 'racionális számok', 'negatív számok'],
  solution: `A teljes szakasz hossza $2 - (-2) = 4$ egység, ezt 16 részre osztották, tehát **1 osztás** $= 4 : 16 = 0{,}25$.

Leolvasás:
- $A$ a $-1$-től 1 osztással balra van: $A = -1{,}25$,
- $B$ a $0$-tól 3 osztással jobbra van: $B = 0{,}75$.

**Összeg:** $-1{,}25 + 0{,}75 = \\mathbf{-0{,}5}$.

*A 2 a két pont közötti távolság ($0{,}75 - (-1{,}25) = 2$), a −2 pedig a kivonásuk ($-1{,}25 - 0{,}75$).*`
},
{
  id: 'G8-M-A-11',
  slotId: 'M-A-11',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.6',
  thinkingSub: '2.3',
  title: 'Autóbérlési ajánlatok',
  difficulty: 3,
  scenario: 'Egy hétvégi kirándulásra két autókölcsönző ajánlatát hasonlítják össze. A bérleti díjat forintban a megadott képletek adják meg, ahol $n$ a napok száma, $k$ pedig a megtett kilométerek száma. A család **3 napra** bérelne autót, és **260 km**-t tervez megtenni.',
  question: 'Mennyivel olcsóbb a kedvezőbb ajánlat?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Alfa Autó',
        formula: 'D = 9 500 · n + 65 · k'
      },
      {
        label: 'Béta Rent',
        formula: 'D = 12 000 · n + 40 · k'
      }
    ]
  },
  options: ['1 000 Ft', '2 500 Ft', '4 000 Ft', '6 500 Ft'],
  answer: '1 000 Ft',
  keywords: ['behelyettesítés', 'képlet', 'költség-összehasonlítás'],
  solution: `Helyettesítsük be az $n = 3$ és $k = 260$ értékeket mindkét képletbe:

- **Alfa Autó:** $9\\,500 \\cdot 3 + 65 \\cdot 260 = 28\\,500 + 16\\,900 = 45\\,400$ Ft.
- **Béta Rent:** $12\\,000 \\cdot 3 + 40 \\cdot 260 = 36\\,000 + 10\\,400 = 46\\,400$ Ft.

**Különbség:** $46\\,400 - 45\\,400 = \\mathbf{1\\,000}$ Ft (az Alfa Autó ennyivel olcsóbb).

*A 6 500 Ft csak a kilométerdíjak különbsége, a 2 500 Ft pedig csupán az 1 napi alapdíjak eltérése.*`
},
{
  id: 'G8-M-A-12',
  slotId: 'M-A-12',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.2',
  thinkingSub: '2.2',
  title: 'Ügyeleti beosztás a táborban',
  difficulty: 3,
  scenario: 'Egy nyári táborban **6 csapat** (A, B, C, D, E, F) ebben a sorrendben váltja egymást a konyhai ügyeletben. Az 1. napon az **A csapat** volt az ügyeletes, és minden nap pontosan egy csapat ad ügyeletet.',
  question: 'Melyik csapat lesz az ügyeletes a tábor **40. napján**?',
  visual: {
    type: 'sequence',
    elements: ['A', 'B', 'C', 'D', 'E', 'F', 'A', '?']
  },
  options: ['C csapat', 'D csapat', 'E csapat', 'F csapat'],
  answer: 'D csapat',
  keywords: ['maradékos osztás', 'ciklikusság', 'oszthatóság'],
  solution: `A beosztás **6 naponta** ismétlődik, ezért osszuk el 40-et 6-tal maradékosan:
$40 = 6 \\cdot 6 + 4$.

6 teljes ciklus (36 nap) után a 37. napon újra az A csapat következik:
- 37. nap (1. maradék): A
- 38. nap (2. maradék): B
- 39. nap (3. maradék): C
- 40. nap (4. maradék): **D csapat**.

*Az E csapat akkor jönne ki, ha az 1. napot 0-nak tekintenénk és ahhoz adnánk hozzá a 4-es maradékot.*`
},
{
  id: 'G8-M-A-13',
  slotId: 'M-A-13',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.4',
  title: 'Kosárlabda-mérkőzés labdabirtoklása',
  difficulty: 5,
  scenario: 'Egy **40 perces** kosárlabda-mérkőzés két félideje egyaránt 20 percig tart. Az ábra a két csapat százalékos labdabirtoklását mutatja az első és a második félidőben.',
  question: 'Összesen hány percig volt a labda a **hazai csapatnál** a teljes mérkőzés során?',
  visual: {
    type: 'groupedBar',
    categories: ['1. félidő (20 perc)', '2. félidő (20 perc)'],
    series: [
      {
        name: 'Hazai (%)',
        values: [60, 45],
        color: '#2563eb'
      },
      {
        name: 'Vendég (%)',
        values: [40, 55],
        color: '#f59e0b'
      }
    ],
    yMax: 100,
    yLabel: 'Százalék (%)'
  },
  options: ['19 perc', '21 perc', '22 perc', '24 perc'],
  answer: '21 perc',
  keywords: ['százalékérték', 'oszlopdiagram', 'időszámítás'],
  solution: `Számoljuk ki a hazai csapat labdabirtoklását félidőnként:
- **1. félidő (20 perc, 60%):** $20 \\cdot 0{,}60 = 12$ perc.
- **2. félidő (20 perc, 45%):** $20 \\cdot 0{,}45 = 9$ perc.

**Összesen:** $12 + 9 = \\mathbf{21}$ perc.

*A 19 perc a vendégcsapat teljes labdabirtoklása ($8 + 11 = 19$ perc), a 24 perc pedig akkor adódna, ha a 60%-ot a teljes 40 percre számolnánk.*`
},
{
  id: 'G8-M-A-14',
  slotId: 'M-A-14',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.3',
  title: 'Villamosok közös indulása',
  difficulty: 4,
  scenario: 'Egy végállomásról a **4-es villamos 8 percenként**, a **6-os villamos 12 percenként**, a **14-es villamos 15 percenként** indul. Reggel **07:10**-kor mindhárom villamos egyszerre indult el.',
  question: 'Mikor indul el ismét **mindhárom** villamos egyszerre?',
  visual: {
    type: 'table',
    caption: 'Villamosok követési ideje',
    headers: ['Járat', 'Indulási gyakoriság', 'Első közös indulás'],
    rows: [
      ['4-es', '8 perc', '07:10'],
      ['6-os', '12 perc', '07:10'],
      ['14-es', '15 perc', '07:10']
    ]
  },
  options: ['07:34', '07:45', '08:10', '09:10'],
  answer: '09:10',
  keywords: ['legkisebb közös többszörös', 'lkkt', 'időszámítás'],
  solution: `A következő közös indulásig a három követési idő **legkisebb közös többszöröse** telik el:
$8 = 2^3$, $12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$.
$\\text{lkkt}(8; 12; 15) = 2^3 \\cdot 3 \\cdot 5 = 120\\text{ perc} = 2\\text{ óra}$.

$07{:}10 + 2\\text{ óra} = \\mathbf{09{:}10}$.

*A 07:34 csak a 4-es és a 6-os (24 perc), a 08:10 csak a 6-os és a 14-es (60 perc) közös indulása, a 07:45 pedig a három idő téves összege (35 perc).*`
},
{
  id: 'G8-M-A-15',
  slotId: 'M-A-15',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Búzatermés a szántóföldön',
  difficulty: 4,
  scenario: 'Egy téglalap alakú szántóföld **400 m** hosszú és **150 m** széles. A területen hektáronként átlagosan **6,5 tonna** búza terem ($1\\text{ hektár} = 10\\,000\\text{ m}^2$). A betakarított búzát **13 tonna** teherbírású teherautóval szállítják el.',
  question: 'Hány fordulóval tudja a teherautó elszállítani az egész termést?',
  visual: {
    type: 'rectangle',
    widthM: 400,
    heightM: 150,
    unit: 'm',
    label: 'Szántóföld'
  },
  options: ['3 forduló', '4 forduló', '6 forduló', '30 forduló'],
  answer: '3 forduló',
  keywords: ['hektár', 'mértékegység-átváltás', 'terület'],
  solution: `**A szántóföld területe:**
$T = 400 \\cdot 150 = 60\\,000\\text{ m}^2$.

**Átváltás hektárra:**
$60\\,000 : 10\\,000 = 6\\text{ hektár}$.

**Összes búzatermés:**
$6 \\cdot 6{,}5 = 39\\text{ tonna}$.

**Fordulók száma:**
$39 : 13 = \\mathbf{3}$ forduló.

*A 30 forduló akkor jönne ki, ha 1 hektárt tévesen 1 000 m²-nek vennénk.*`
},
{
  id: 'G8-M-A-16',
  slotId: 'M-A-16',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.3',
  title: 'Futóóra adatai',
  difficulty: 5,
  scenario: 'Egy futó sportórája két adatot rögzített edzés közben: **1 kilométerhez 1 250 lépésre** van szüksége, és **20 perc alatt 3 000 lépést** tett meg egyenletes tempóban.',
  question: 'Melyik műveletsorral számítható ki, hogy hány **kilométert** tenne meg ugyanezzel a tempóval **1 óra** alatt?',
  visual: {
    type: 'table',
    caption: 'Sportóra adatai',
    headers: ['Mért adat', 'Érték'],
    rows: [
      ['Lépések száma 1 km-en', '1 250 lépés'],
      ['Lépések száma 20 perc alatt', '3 000 lépés']
    ]
  },
  options: ['3 000 · 3 : 1 250', '3 000 : 3 : 1 250', '3 000 · 20 : 1 250', '1 250 · 3 : 3 000'],
  answer: '3 000 · 3 : 1 250',
  keywords: ['műveletsor felírása', 'arány', 'idő'],
  solution: `1 óra $= 60$ perc, ami a 20 percnek pontosan a **3-szorosa**.

1. **Lépések száma 1 óra alatt:** $3\\,000 \\cdot 3$ ($= 9\\,000$ lépés).
2. **Kilométerek száma:** mivel 1 km-hez $1\\,250$ lépés kell, elosztjuk $1\\,250$-nel:
$\\mathbf{3\\,000 \\cdot 3 : 1\\,250}$ ($= 7{,}2$ km).

*A 3 000 · 20 : 1 250 akkor adódna, ha a 20 percet szorzóként használnánk a 60 : 20 = 3 helyett.*`
},
{
  id: 'G8-M-A-17',
  slotId: 'M-A-17',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Konyhaszekrények összeválogatása',
  difficulty: 6,
  scenario: 'Dávid egy **310 cm** hosszú fal mellé szeretne konyhaszekrényeket tenni egymás mellé, és legfeljebb **240 000 Ft**-ot szán a vásárlásra. A választható elemek adatait a táblázat mutatja.',
  question: 'A megadott négy összeállítás közül **melyik fér el** a falon és **fér bele** a 240 000 Ft-os keretbe is?',
  visual: {
    type: 'table',
    caption: 'Konyhai elemek',
    headers: ['Elem', 'Szélesség', 'Ár'],
    rows: [
      ['Mosogatós (M)', '80 cm', '65 000 Ft'],
      ['Fiókos (F)', '60 cm', '55 000 Ft'],
      ['Polcos (P)', '50 cm', '35 000 Ft'],
      ['Kamraszekrény (K)', '70 cm', '72 000 Ft']
    ]
  },
  options: ['1 M + 2 F + 2 P', '1 M + 1 F + 2 P + 1 K', '1 M + 1 F + 3 P', '1 M + 5 P'],
  answer: '1 M + 1 F + 3 P',
  keywords: ['műveletsor', 'költségkeret', 'feltételvizsgálat'],
  solution: `Ellenőrizzük mindkét feltételt (szélesség $\\le 310$ cm és ár $\\le 240\\,000$ Ft):

- **1 M + 2 F + 2 P:** $80 + 2\\cdot 60 + 2\\cdot 50 = 300$ cm (jó), ár: $65 + 110 + 70 = 245$ ezer Ft (túl drága).
- **1 M + 1 F + 2 P + 1 K:** $80 + 60 + 100 + 70 = 310$ cm (jó), ár: $65 + 55 + 70 + 72 = 262$ ezer Ft (túl drága).
- **1 M + 1 F + 3 P:** $80 + 60 + 150 = 290$ cm ($\\le 310$), ár: $65 + 55 + 105 = 225$ ezer Ft ($\\le 240$) — **mindkettő teljesül!**
- **1 M + 5 P:** $80 + 250 = 330$ cm (nem fér el), ár: $65 + 175 = 240$ ezer Ft (jó).

*Az 1 M + 5 P pontosan belefér az árkeretbe, de 20 cm-rel lelóg a falról.*`
},
{
  id: 'G8-M-A-18',
  slotId: 'M-A-18',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.4',
  title: 'Hangszerek hangterjedelme',
  difficulty: 5,
  scenario: 'A zenében **1 oktáv** ugrás azt jelenti, hogy a hang frekvenciája **megkétszereződik** (2 oktávnál megnégyszereződik, 3 oktávnál nyolcszorosára nő). A táblázat négy hangszer legmélyebb és legmagasabb hangjának frekvenciáját mutatja.',
  question: 'Melyik hangszer hangterjedelme **nagyobb, mint 3 oktáv**?',
  visual: {
    type: 'table',
    caption: 'Hangszerek frekvenciatartománya',
    headers: ['Hangszer', 'Legmélyebb hang', 'Legmagasabb hang'],
    rows: [
      ['Fuvola', '262 Hz', '2 093 Hz'],
      ['Oboa', '233 Hz', '1 568 Hz'],
      ['Klarinét', '147 Hz', '1 568 Hz'],
      ['Trombita', '165 Hz', '988 Hz']
    ]
  },
  options: ['Fuvola', 'Oboa', 'Klarinét', 'Trombita'],
  answer: 'Klarinét',
  keywords: ['arányszámítás', 'hatványozás', 'frekvencia'],
  solution: `3 oktáv terjedelemnél a legmagasabb frekvencia pontosan $2^3 = \\mathbf{8}$-szorosa a legmélyebbnek. Szorozzuk meg minden hangszer alsó frekvenciáját 8-cal:

- **Fuvola:** $262 \\cdot 8 = 2\\,096$ Hz $> 2\\,093$ Hz (hajszállal kevesebb mint 3 oktáv).
- **Oboa:** $233 \\cdot 8 = 1\\,864$ Hz $> 1\\,568$ Hz (kevesebb).
- **Klarinét:** $147 \\cdot 8 = 1\\,176$ Hz $< 1\\,568$ Hz (**több mint 3 oktáv!**).
- **Trombita:** $165 \\cdot 8 = 1\\,320$ Hz $> 988$ Hz (kevesebb).

*A fuvolánál a legnagyobb a két frekvencia különbsége (1 831 Hz), de az oktáv nem különbség, hanem arány (szorzat)!*`
},
{
  id: 'G8-M-A-19',
  slotId: 'M-A-19',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.3',
  title: 'Tájfutóverseny rajtidői',
  difficulty: 4,
  scenario: 'Egy tájfutóversenyen a versenyzőket **3 percenként** indítják egymás után. Az első induló **09:20**-kor rajtolt. Márk **hetedikként** indult, és **10:52**-kor ért célba.',
  question: 'Mennyi idő alatt teljesítette Márk a pályát?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '09:20',
        label: '1. versenyző rajtja',
        color: '#2563eb'
      },
      {
        t: '+3 perc',
        label: 'Indítási időköz',
        color: '#64748b'
      },
      {
        t: '10:52',
        label: 'Márk (7. induló) célba érkezése',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['71 perc', '74 perc', '77 perc', '92 perc'],
  answer: '74 perc',
  keywords: ['időszámítás', 'sorszám', 'időköz'],
  solution: `Mivel az 1. versenyző 09:20-kor indul, a **7. induló** rajtjáig $7 - 1 = \\mathbf{6}$ időköz telik el:
$6 \\cdot 3 = 18$ perc.

**Márk rajtideje:** $09{:}20 + 18\\text{ perc} = 09{:}38$.

**Futásidő $09{:}38$-tól $10{:}52$-ig:**
- $09{:}38 \\to 10{:}00$: $22$ perc,
- $10{:}00 \\to 10{:}52$: $52$ perc.

Összesen: $22 + 52 = \\mathbf{74}$ perc.

*A 71 perc a klasszikus „kerítésoszlop-hiba”: $7 \\cdot 3 = 21$ perccel számolva a 8. versenyző rajtidejét kapjuk.*`
},
{
  id: 'G8-M-A-20',
  slotId: 'M-A-20',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.3',
  title: 'Betét kamatos kamattal',
  difficulty: 5,
  scenario: 'Eszter **200 000 Ft**-ot helyez el egy megtakarítási számlán **évi 5%-os** kamatra. Az első év végén a kamatot nem veszi fel, hanem a tőkéhez írják, így a második évben már a megnövelt összeg kamatozik tovább 5%-kal.',
  question: 'Mennyi pénze lesz Eszternek a **második év végén**?',
  visual: {
    type: 'table',
    caption: 'Megtakarítás feltételei',
    headers: ['Kezdő tőke', 'Éves kamat', 'Futamidő'],
    rows: [
      ['200 000 Ft', '5% (tőkésítve)', '2 év']
    ]
  },
  options: ['210 000 Ft', '220 000 Ft', '220 500 Ft', '225 000 Ft'],
  answer: '220 500 Ft',
  keywords: ['kamatos kamat', 'százalékérték', 'pénzügyi matek'],
  solution: `**1. év vége:**
$200\\,000 \\cdot 1{,}05 = 210\\,000$ Ft (10 000 Ft kamat).

**2. év vége (kamatos kamat):**
$210\\,000 \\cdot 1{,}05 = \\mathbf{220\\,500}$ Ft (az 1. évi 10 000 Ft kamat is megkamatozik 500 Ft-tal).

*A 220 000 Ft egyszerű kamatozásnál (tőkésítés nélkül) jönne ki, a 210 000 Ft pedig csak az 1. év végi összeg.*`
},
{
  id: 'G8-M-A-21',
  slotId: 'M-A-21',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.3',
  thinkingSub: '2.3',
  title: 'Fényút a Naprendszerben',
  difficulty: 6,
  scenario: 'A fény sebessége vákuumban megközelítőleg **$3 \\cdot 10^5\\text{ km/s}$**. A Nap és a Föld átlagos távolsága **$1{,}5 \\cdot 10^8\\text{ km}$**.',
  question: 'Hány **perc** és hány **másodperc** alatt ér el a napfény a Földre?',
  visual: {
    type: 'formula',
    formula: 't = s : v',
    variables: [
      {
        name: 's',
        desc: '1,5 · 10⁸ km (Nap–Föld távolság)'
      },
      {
        name: 'v',
        desc: '3 · 10⁵ km/s (fénysebesség)'
      }
    ]
  },
  options: ['5 perc', '8 perc 20 másodperc', '8 perc 33 másodperc', '83 perc 20 másodperc'],
  answer: '8 perc 20 másodperc',
  keywords: ['normálalak', 'hatványozás', 'időátváltás'],
  solution: `**Idő másodpercben:**
$t = \\dfrac{1{,}5 \\cdot 10^8}{3 \\cdot 10^5} = 0{,}5 \\cdot 10^{8-5} = 0{,}5 \\cdot 10^3 = 500\\text{ másodperc}$.

**Átváltás percre és másodpercre:**
$500 : 60 = 8$, maradék $20$, tehát $\\mathbf{8\\text{ perc } 20\\text{ másodperc}}$.

*A 8 perc 33 másodperc azért csapda, mert $500 : 60 \\approx 8{,}33$ perc, de $0{,}33$ perc nem 33 másodperc, hanem $0{,}33 \\cdot 60 = 20$ másodperc!*`
},
{
  id: 'G8-M-A-22',
  slotId: 'M-A-22',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Reakcióidő alatt megtett út',
  difficulty: 5,
  scenario: 'Egy személyautó **72 km/h** egyenletes sebességgel halad az országúton. A sofőr egy akadályt észlel, és a fékezés megkezdéséig **0,8 másodperc** reakcióidő telik el, amely alatt az autó változatlan sebességgel gurul tovább.',
  question: 'Hány métert tesz meg az autó a reakcióidő alatt?',
  visual: {
    type: 'formula',
    formula: 's = v · t',
    variables: [
      {
        name: 'v',
        desc: '72 km/h (átváltandó m/s-ra)'
      },
      {
        name: 't',
        desc: '0,8 s (reakcióidő)'
      }
    ]
  },
  options: ['16 m', '20 m', '25 m', '57,6 m'],
  answer: '16 m',
  keywords: ['sebesség átváltás', 'km/h', 'm/s', 'útszámítás'],
  solution: `**Sebesség átváltása m/s-ra** (osztás $3{,}6$-tel):
$72\\text{ km/h} = 72 : 3{,}6 = 20\\text{ m/s}$.

**Reakcióidő alatt megtett út:**
$s = v \\cdot t = 20 \\cdot 0{,}8 = \\mathbf{16}$ m.

*Az 57,6 m akkor jönne ki, ha átváltás nélkül szoroznánk ($72 \\cdot 0{,}8$), a 25 m pedig szorzás helyett osztásból ($20 : 0{,}8$).*`
},
{
  id: 'G8-M-A-23',
  slotId: 'M-A-23',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.4',
  title: 'Webshopos rendelés ÁFÁ-val és kuponnal',
  difficulty: 4,
  scenario: 'Egy webáruházban egy fejhallgató **nettó ára 20 000 Ft**, amelyre **27% ÁFA** rakódik. Panna rendelkezik egy kuponnal, amely a **bruttó árból 10%** kedvezményt ad, de a rendeléshez még **1 490 Ft** szállítási díjat kell fizetni.',
  question: 'Mennyit fizet Panna összesen?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Nettó ár',
        price: '20 000 Ft'
      },
      {
        label: 'ÁFA',
        price: '+27%'
      },
      {
        label: 'Kupon (bruttóból)',
        price: '−10%'
      },
      {
        label: 'Szállítás',
        price: '1 490 Ft'
      }
    ]
  },
  options: ['22 860 Ft', '24 350 Ft', '24 890 Ft', '26 890 Ft'],
  answer: '24 350 Ft',
  keywords: ['ÁFA', 'bruttó ár', 'kedvezmény', 'műveletsor'],
  solution: `**1. Bruttó ár (+27% ÁFA):**
$20\\,000 \\cdot 1{,}27 = 25\\,400$ Ft.

**2. Kuponkedvezmény (−10% a bruttó árból):**
$25\\,400 \\cdot 0{,}90 = 22\\,860$ Ft.

**3. Szállítási díjjal együtt:**
$22\\,860 + 1\\,490 = \\mathbf{24\\,350}$ Ft.

*A 24 890 Ft akkor adódna, ha a 27%-ból egyszerűen levonnánk 10%-ot (+17%), a 22 860 Ft pedig a szállítási díj nélküli összeg.*`
},
{
  id: 'G8-M-A-24',
  slotId: 'M-A-24',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.4',
  title: 'Süteménykészítés a kamra készletéből',
  difficulty: 4,
  scenario: 'Egy **8 szeletes** kakaós süteményhez szükséges alapanyagokat a receptkártya mutatja. Otthon a kamrában **1 000 g liszt**, **400 g cukor** és **12 tojás** van.',
  question: 'Legfeljebb hány **szelet** sütemény készíthető el, ha csak egész adagokat sütnek?',
  visual: {
    type: 'recipe',
    servingsOriginal: 8,
    ingredients: [
      {
        name: 'Liszt',
        amount: 250,
        unit: 'g'
      },
      {
        name: 'Cukor',
        amount: 120,
        unit: 'g'
      },
      {
        name: 'Tojás',
        amount: 3,
        unit: 'db'
      }
    ]
  },
  options: ['20 szelet', '24 szelet', '27 szelet', '32 szelet'],
  answer: '24 szelet',
  keywords: ['arányszámítás', 'recept', 'szűk keresztmetszet'],
  solution: `Nézzük meg, mindegyik alapanyag hány teljes adagra elegendő:
- **Liszt:** $1\\,000 : 250 = 4$ adag,
- **Cukor:** $400 : 120 = 3{,}33\\ldots \\to \\mathbf{3}$ teljes adag,
- **Tojás:** $12 : 3 = 4$ adag.

A cukor szab határt, ezért legfeljebb **3 teljes adag** süthető:
$3 \\cdot 8 = \\mathbf{24}$ szelet.

*A 32 szelet (4 adag) a liszt vagy a tojás alapján jönne ki, de ehhez 480 g cukorra lenne szükség.*`
},
{
  id: 'G8-M-A-25',
  slotId: 'M-A-25',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.4',
  title: 'Kétszakaszos kerékpártúra átlagsebessége',
  difficulty: 7,
  scenario: 'Levente két város között oda-vissza kerékpározott. A **30 km**-es odafelé tartó, emelkedős szakaszon **15 km/h** átlagsebességgel haladt, a **30 km**-es visszafelé úton pedig **30 km/h** átlagsebességgel tekert.',
  question: 'Mennyi volt Levente átlagsebessége a **teljes 60 km-es útra**?',
  visual: {
    type: 'table',
    caption: 'Kerékpártúra szakaszai',
    headers: ['Szakasz', 'Távolság', 'Átlagsebesség'],
    rows: [
      ['Odafelé (emelkedő)', '30 km', '15 km/h'],
      ['Visszafelé (lejtő)', '30 km', '30 km/h']
    ]
  },
  options: ['18 km/h', '20 km/h', '22,5 km/h', '25 km/h'],
  answer: '20 km/h',
  keywords: ['átlagsebesség', 'útszámítás', 'időszámítás'],
  solution: `Az átlagsebesség mindig az **összes út** és az **összes idő** hányadosa:
- **Odafelé idő:** $t_1 = 30 : 15 = 2$ óra.
- **Visszafelé idő:** $t_2 = 30 : 30 = 1$ óra.
- **Összesen:** $s = 30 + 30 = 60$ km, $t = 2 + 1 = 3$ óra.

**Átlagsebesség:** $v_{\\text{átlag}} = 60 : 3 = \\mathbf{20}$ km/h.

*A 22,5 km/h a két sebesség számtani átlaga ($(15 + 30) : 2$), de az emelkedőn kétszer annyi ideig tekert, mint a lejtőn, ezért az átlag közelebb van a 15 km/h-hoz.*`
},
{
  id: 'G8-M-A-26',
  slotId: 'M-A-26',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Átlagsebesség és átváltás — kerékpártúra',
  difficulty: 5,
  scenario: 'Dóra egy két szakaszból álló kerékpártúrát tesz megállás nélkül. Az első **24 km**-es szakaszt **1 óra 15 perc**, a második **12 km**-es szakaszt **45 perc** alatt teljesíti.',
  question: 'Mekkora Dóra teljes túrára számított átlagsebessége m/s-ban?',
  visual: {
    type: 'table',
    caption: 'A kerékpártúra adatai',
    headers: ['Szakasz', 'Távolság', 'Időtartam'],
    rows: [
      ['1. szakasz', '24 km', '1 óra 15 perc'],
      ['2. szakasz', '12 km', '45 perc']
    ]
  },
  options: ['4,8 m/s', '5 m/s', '6 m/s', '18 m/s'],
  answer: '5 m/s',
  keywords: ['átlagsebesség', 'mértékegység-átváltás', 'km/h', 'm/s'],
  solution: `**Összes megtett út:** $s = 24 + 12 = 36$ km.

**Összes időtartam:** $t = 1\\text{ óra } 15\\text{ perc} + 45\\text{ perc} = 2$ óra.

**Átlagsebesség km/h-ban:** $v = \\dfrac{36}{2} = 18$ km/h.

**Átváltás m/s-ba** ($1\\text{ m/s} = 3{,}6\\text{ km/h}$):
$$v = 18 : 3{,}6 = \\mathbf{5}\\text{ m/s}$$

*A 18 m/s akkor jön ki, ha elmarad a km/h → m/s átváltás.*`
},
{
  id: 'G8-M-A-27',
  slotId: 'M-A-27',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'L alakú terasz burkolása és szegélyezése',
  difficulty: 5,
  scenario: 'Egy L alakú kerti terasz külső méretei **10 m × 7 m**, a kivágott sarok mérete **4 m × 3 m** (lásd az ábrát). A járólappal való burkolás **8 500 Ft/m²**, a terasz teljes külső kerülete mentén körbefutó szegélykő pedig **1 200 Ft/m**.',
  question: 'Mennyibe kerül összesen a burkolás és a szegélykő?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 10,
      h: 7
    },
    cut: {
      w: 4,
      h: 3
    },
    unit: 'm'
  },
  options: ['493 000 Ft', '525 400 Ft', '533 800 Ft', '635 800 Ft'],
  answer: '533 800 Ft',
  keywords: ['L alak', 'terület', 'kerület', 'költségszámítás'],
  solution: `**Terület (burkolás):** a teljes téglalapból levonjuk a kivágott sarkot:
$$T = 10 \\cdot 7 - 4 \\cdot 3 = 70 - 12 = 58\\text{ m}^2$$
Burkolás költsége: $58 \\cdot 8500 = 493\\,000$ Ft.

**Kerület (szegélykő):** a kivágott sarok két oldala „kitolható” a téglalap oldalaihoz, így a kerület megegyezik a $10 \\times 7$ m-es téglalap kerületével:
$$K = 2 \\cdot (10 + 7) = 34\\text{ m}$$
Szegélykő költsége: $34 \\cdot 1200 = 40\\,800$ Ft.

**Összesen:** $493\\,000 + 40\\,800 = \\mathbf{533\\,800}$ Ft.

*A 635 800 Ft akkor jön ki, ha a kivágott sarkot elfelejtjük levonni a területből; a 493 000 Ft-ból pedig hiányzik a szegélykő.*`
},
{
  id: 'G8-M-A-28',
  slotId: 'M-A-28',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.3',
  title: 'Csoportos múzeumi belépő és kedvezmény',
  difficulty: 4,
  scenario: 'Egy 8. osztály (**24 diák** és **3 felnőtt kísérő**) természettudományi múzeumba megy. A jegyárakat és a tárlatvezetés díját a táblázat tartalmazza. Mivel legalább 20 diák érkezik, a **belépőjegyek teljes árából 15% kedvezményt** kapnak (a tárlatvezetés díjából nem jár kedvezmény).',
  question: 'Mennyit kell összesen fizetnie a csoportnak?',
  visual: {
    type: 'table',
    caption: 'Múzeumi díjszabás',
    headers: ['Tétel', 'Ár', 'Megjegyzés'],
    rows: [
      ['Diákjegy', '1 800 Ft/fő', '15% csoportkedvezmény'],
      ['Felnőttjegy', '3 200 Ft/fő', '15% csoportkedvezmény'],
      ['Tárlatvezetés', '9 600 Ft/csoport', 'nincs kedvezmény']
    ]
  },
  options: ['53 040 Ft', '54 480 Ft', '55 920 Ft', '62 400 Ft'],
  answer: '54 480 Ft',
  keywords: ['műveletsor', 'százalékérték', 'kedvezmény', 'árlista'],
  solution: `**Belépőjegyek alapára:**
$$24 \\cdot 1800 + 3 \\cdot 3200 = 43\\,200 + 9600 = 52\\,800\\text{ Ft}$$

**15% kedvezmény után (85%):**
$$52\\,800 \\cdot 0{,}85 = 44\\,880\\text{ Ft}$$

**Tárlatvezetéssel együtt:**
$$44\\,880 + 9600 = \\mathbf{54\\,480}\\text{ Ft}$$

*Az 53 040 Ft akkor jön ki, ha tévesen a tárlatvezetés díjából is levonjuk a 15%-ot; az 55 920 Ft pedig, ha csak a diákjegyekre számolunk kedvezményt.*`
},
{
  id: 'G8-M-A-29',
  slotId: 'M-A-29',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Szobabútorok kiválasztása — falhossz és keret',
  difficulty: 5,
  scenario: 'Peti szobájában egy **360 cm** hosszú fal mellé szeretne új bútorokat állítani egymás mellé, és legfeljebb **620 zed** áll rendelkezésére. A táblázat a választható bútorelemeket mutatja.',
  question: 'Melyik összeállítás fér el a 360 cm-es fal mentén ÉS marad a 620 zedes kereten belül?',
  visual: {
    type: 'table',
    caption: 'Választható bútorelemek',
    headers: ['Bútorelem', 'Hosszúság', 'Ár'],
    rows: [
      ['Íróasztal', '140 cm', '250 zed'],
      ['Könyvespolc', '80 cm', '115 zed'],
      ['Szekrény', '100 cm', '195 zed'],
      ['Komód', '90 cm', '165 zed']
    ]
  },
  options: [
    '1 íróasztal, 1 szekrény, 1 komód',
    '1 íróasztal, 2 szekrény',
    '1 íróasztal, 3 könyvespolc',
    '2 szekrény, 1 komód, 1 könyvespolc'
  ],
  answer: '1 íróasztal, 1 szekrény, 1 komód',
  keywords: ['műveletsor', 'táblázat', 'két feltétel', 'költségkeret'],
  solution: `Ellenőrizzük mindkét feltételt (hossz $\\le 360$ cm, ár $\\le 620$ zed):

- **1 íróasztal, 1 szekrény, 1 komód:**
  $140 + 100 + 90 = 330\\text{ cm} \\le 360\\text{ cm}$,
  $250 + 195 + 165 = 610\\text{ zed} \\le 620\\text{ zed}$ → **mindkét feltétel teljesül!**
- **1 íróasztal, 2 szekrény:** $340$ cm (jó), de $250 + 2 \\cdot 195 = 640$ zed (túl drága).
- **1 íróasztal, 3 könyvespolc:** $250 + 3 \\cdot 115 = 595$ zed (jó), de $140 + 3 \\cdot 80 = 380$ cm (nem fér el).
- **2 szekrény, 1 komód, 1 könyvespolc:** $370$ cm és $670$ zed (egyik sem jó).

*A leggyakoribb hiba, ha csak az árat vagy csak a falhosszt ellenőrizzük.*`
},
{
  id: 'G8-M-A-30',
  slotId: 'M-A-30',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.3',
  title: 'Tájfutóverseny — egyéni rajtidő és futásidő',
  difficulty: 4,
  scenario: 'Egy iskolai tájfutóversenyen a 8. osztályos kategóriában az első versenyző **9:10**-kor rajtol, és minden további versenyző pontosan **3 perccel** az előtte induló után rajtolhat. Bence **7.-ként** indult, és **10:42**-kor ért célba.',
  question: 'Mennyi idő alatt teljesítette Bence a távot?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '09:10',
        label: '1. versenyző rajtja',
        color: '#2563eb'
      },
      {
        t: '09:13',
        label: '2. versenyző rajtja (+3 perc)',
        color: '#64748b'
      },
      {
        t: '?',
        label: '7. versenyző (Bence) rajtja',
        color: '#f59e0b',
        highlight: true
      },
      {
        t: '10:42',
        label: 'Bence célba érkezése',
        color: '#16a34a'
      }
    ]
  },
  options: ['71 perc', '74 perc', '77 perc', '92 perc'],
  answer: '74 perc',
  keywords: ['időszámítás', 'tájfutás', 'közök száma'],
  solution: `A 7. versenyző előtt **6 db** 3 perces időköz telik el (nem 7!):
$$6 \\cdot 3 = 18\\text{ perc}$$

**Bence rajtideje:** $9:10 + 18\\text{ perc} = 9:28$.

**Futásidő** $9:28$-tól $10:42$-ig:
- $9:28$-tól $10:00$-ig: $32$ perc,
- $10:00$-tól $10:42$-ig: $42$ perc.

Összesen: $32 + 42 = \\mathbf{74}$ perc.

*A 71 perc a klasszikus „+1 hiba” eredménye, ha $7 \\cdot 3 = 21$ percet adunk a 9:10-hez.*`
},
{
  id: 'G8-M-A-31',
  slotId: 'M-A-31',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Hengeres tartály feltöltése — liter és m³',
  difficulty: 6,
  scenario: 'Egy henger alakú öntözőtartály alapjának sugara **1 m**, magassága **1,5 m** ($\\pi \\approx 3{,}14$). A teljesen üres tartályt egy szivattyúval **30 liter/perc** sebességgel töltik fel.',
  question: 'Hány perc alatt telik meg színültig a tartály?',
  visual: {
    type: 'cylinder',
    rLabel: 'r = 1 m',
    hLabel: 'm = 1,5 m',
    label: 'Öntözőtartály (30 L/perc)'
  },
  options: ['15,7 perc', '157 perc', '314 perc', '471 perc'],
  answer: '157 perc',
  keywords: ['henger', 'térfogat', 'mértékegység-átváltás', 'liter'],
  solution: `**A henger térfogata:**
$$V = r^2 \\cdot \\pi \\cdot m = 1^2 \\cdot 3{,}14 \\cdot 1{,}5 = 4{,}71\\text{ m}^3$$

**Átváltás literbe** ($1\\text{ m}^3 = 1000\\text{ liter}$):
$$4{,}71\\text{ m}^3 = 4710\\text{ liter}$$

**Feltöltési idő:**
$$4710 : 30 = \\mathbf{157}\\text{ perc}$$

*A 15,7 perc akkor jön ki, ha $1\\text{ m}^3 = 100\\text{ liter}$-rel váltunk; a 314 perc pedig, ha tévesen a $2r\\pi m$ palástképletet használjuk.*`
},
{
  id: 'G8-M-A-32',
  slotId: 'M-A-32',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.3',
  title: 'Lépésszámláló — megtett út műveletsora',
  difficulty: 4,
  scenario: 'Egy futó sportórája egyenletes tempójú edzés közben két adatot rögzített (lásd a táblázatot). A futó ugyanezzel a tempóval **1,5 órán** (90 percen) keresztül fut.',
  question: 'Melyik műveletsor adja meg, hogy hány kilométert tesz meg 1,5 óra alatt?',
  visual: {
    type: 'table',
    caption: 'A sportóra adatai',
    headers: ['Mért adat', 'Érték'],
    rows: [
      ['Lépések száma kilométerenként', '1 600 lépés'],
      ['Lépések száma 20 percenként', '3 200 lépés']
    ]
  },
  options: [
    '3200 : 20 · 90 : 1600',
    '3200 · 20 : 90 : 1600',
    '1600 : 3200 · 90 : 20',
    '3200 : 1600 · 20 : 90'
  ],
  answer: '3200 : 20 · 90 : 1600',
  keywords: ['műveletsor', 'arányszámítás', 'lépésszámláló'],
  solution: `Bontsuk lépésekre a számítást:
1. **1 perc alatt megtett lépések száma:** $3200 : 20$ ($= 160$ lépés/perc).
2. **90 perc (1,5 óra) alatt megtett lépések:** $(3200 : 20) \\cdot 90$ ($= 14\\,400$ lépés).
3. **Megtett távolság kilométerben** (1600 lépés = 1 km):
$$3200 : 20 \\cdot 90 : 1600 = 9\\text{ km}$$

*A harmadik opció fordítva osztja el a lépésszámokat, a negyedik pedig a 20 és a 90 perc arányát cseréli fel.*`
},
{
  id: 'G8-M-A-33',
  slotId: 'M-A-33',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'Kerti kavicságyás — térfogat és tömeg',
  difficulty: 4,
  scenario: 'Egy téglalap alakú kerti pihenőhely **6 m** hosszú és **4,5 m** széles. A területet **10 cm** vastagságban díszkaviccsal töltik fel. **1 m³** díszkavics tömege **1,6 tonna**.',
  question: 'Hány tonna díszkavicsra van szükség a feltöltéshez?',
  visual: {
    type: 'rectangle',
    widthM: 6,
    heightM: 4.5,
    label: 'Feltöltési vastagság: 10 cm',
    fill: '#e2e8f0',
    unit: 'm'
  },
  options: ['2,7 tonna', '3,36 tonna', '4,32 tonna', '43,2 tonna'],
  answer: '4,32 tonna',
  keywords: ['téglatest', 'térfogat', 'mértékegység-átváltás', 'tömeg'],
  solution: `**Mértékegységek egyeztetése:** $10\\text{ cm} = 0{,}1\\text{ m}$.

**Kavics térfogata:**
$$V = 6 \\cdot 4{,}5 \\cdot 0{,}1 = 2{,}7\\text{ m}^3$$

**Tömeg kiszámítása:**
$$m = 2{,}7 \\cdot 1{,}6 = \\mathbf{4{,}32}\\text{ tonna}$$

*A 43,2 tonna akkor adódik, ha a 10 cm-t 1 méternek számoljuk; a 2,7 tonna pedig maga a térfogat, a sűrűséggel való szorzás nélkül.*`
},
{
  id: 'G8-M-A-34',
  slotId: 'M-A-34',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Szörp hígítási aránya — melyik az édesebb?',
  difficulty: 3,
  scenario: 'Egy málnaszörp ajánlott hígítási aránya **1 : 6**, vagyis 1 rész szörphöz 6 rész vizet kell önteni. Négy különböző kancsóban az ábrán látható arányban (szörp : víz) keverték be az italt.',
  question: 'Melyik kancsóban lesz az ital ÉDESEBB (töményebb), mint az 1 : 6 ajánlott arányú szörp?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'A kancsó',
        formula: '2 : 13'
      },
      {
        label: 'B kancsó',
        formula: '3 : 18'
      },
      {
        label: 'C kancsó',
        formula: '4 : 21'
      },
      {
        label: 'D kancsó',
        formula: '5 : 32'
      }
    ]
  },
  options: ['2 : 13', '3 : 18', '4 : 21', '5 : 32'],
  answer: '4 : 21',
  keywords: ['arány', '1-hez viszonyítás', 'összehasonlítás'],
  solution: `Váltsuk át mindegyik arányt **1 rész szörphöz** viszonyítva (minél kevesebb víz jut 1 rész szörpre, annál édesebb az ital):

- $2 : 13 = 1 : 6{,}5$ → több víz, kevésbé édes.
- $3 : 18 = 1 : 6$ → pontosan ugyanolyan édes.
- **$4 : 21 = 1 : 5{,}25$** → kevesebb víz, tehát **édesebb**!
- $5 : 32 = 1 : 6{,}4$ → több víz, kevésbé édes.

*Vigyázat: a nagyobb második szám (több víz) hígabb, nem édesebb italt jelent.*`
},
{
  id: 'G8-M-A-35',
  slotId: 'M-A-35',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.4',
  title: 'Szállásfoglalás — két egymás utáni kedvezmény',
  difficulty: 5,
  scenario: 'Egy **60 000 Ft**-os hétvégi szálláscsomag árát először **20%**-kal csökkentették az őszi akcióban. A törzsvendégek az így kapott akciós árból még további **10%** kedvezményt kapnak.',
  question: 'Mennyit fizet egy törzsvendég a szálláscsomagért?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Alapár',
        price: '60 000 Ft'
      },
      {
        label: 'Őszi akció',
        price: '−20%'
      },
      {
        label: 'Törzsvendég (az akciós árból)',
        price: '−10%'
      }
    ]
  },
  options: ['42 000 Ft', '43 200 Ft', '45 000 Ft', '48 000 Ft'],
  answer: '43 200 Ft',
  keywords: ['százalékérték', 'egymás utáni kedvezmény', 'árengedmény'],
  solution: `**1. lépés (20% kedvezmény az alapárból):**
$$60\\,000 \\cdot 0{,}8 = 48\\,000\\text{ Ft}$$

**2. lépés (további 10% kedvezmény a 48 000 Ft-ból):**
$$48\\,000 \\cdot 0{,}9 = \\mathbf{43\\,200}\\text{ Ft}$$

*A 42 000 Ft a tipikus csapda: a két százalékot nem szabad egyszerűen összeadni ($20\\% + 10\\% = 30\\%$), mert a 10% már a csökkentett árból számítódik (a tényleges összkedvezmény $28\\%$, hiszen $0{,}8 \\cdot 0{,}9 = 0{,}72$).*`
},
{
  id: 'G8-M-A-36',
  slotId: 'M-A-36',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'Szoba falainak festése — vödrök száma',
  difficulty: 6,
  scenario: 'Egy téglalap alaprajzú szoba **5 m** hosszú, **4 m** széles és **2,8 m** magas. A **négy oldalfalat** (a mennyezetet nem) kifestik. Az ajtó és az ablak együttes felülete **6,4 m²**, ezeket nem festik. Egy vödör festék **12 m²** felületre elegendő, és csak egész vödör vásárolható.',
  question: 'Legalább hány vödör festéket kell vásárolni?',
  visual: {
    type: 'table',
    caption: 'A festendő szoba adatai',
    headers: ['Adat', 'Érték'],
    rows: [
      ['Szoba alapterülete', '5 m × 4 m'],
      ['Belmagasság', '2,8 m'],
      ['Ajtó és ablak (nem festendő)', '6,4 m²'],
      ['1 vödör kiadóssága', '12 m²']
    ]
  },
  options: ['3 vödör', '4 vödör', '5 vödör', '6 vödör'],
  answer: '4 vödör',
  keywords: ['oldalfelület', 'terület', 'felfelé kerekítés', 'valós helyzet'],
  solution: `**A szoba kerülete:** $K = 2 \\cdot (5 + 4) = 18$ m.

**A négy oldalfal teljes felülete:**
$$A_{\\text{fal}} = 18 \\cdot 2{,}8 = 50{,}4\\text{ m}^2$$

**Festendő felület** (nyílászárók levonásával):
$$A = 50{,}4 - 6{,}4 = 44\\text{ m}^2$$

**Szükséges vödrök száma:**
$$44 : 12 = 3{,}67 \\implies \\mathbf{4}\\text{ vödör}$$

*A 3 vödör csak $36\\text{ m}^2$-re lenne elég, ezért a valóság miatt felfelé kell kerekíteni. Az 5 vödör akkor jön ki, ha elfelejtjük levonni a nyílászárókat ($50{,}4 : 12 = 4{,}2 \\to 5$).*`
},
{
  id: 'G8-M-A-37',
  slotId: 'M-A-37',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.1',
  thinkingSub: '2.4',
  title: 'Gyümölcsturmix — diagram és mérőpohár',
  difficulty: 3,
  scenario: 'Zsófi egy 1 literes mérőpohárban gyümölcsturmixot kever az oszlopdiagramon látható összetevőkből. Ezután a kész turmixból **2 dl**-t kiönt a húgának.',
  question: 'Hány milliliternél áll ezután a maradék turmix szintje a mérőpohár skáláján?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Narancslé',
        value: 175,
        color: '#f97316'
      },
      {
        label: 'Almalé',
        value: 150,
        color: '#22c55e'
      },
      {
        label: 'Mangópüré',
        value: 125,
        color: '#eab308'
      },
      {
        label: 'Víz',
        value: 200,
        color: '#3b82f6'
      }
    ],
    yLabel: 'ml',
    yMax: 250
  },
  options: ['450 ml', '550 ml', '630 ml', '650 ml'],
  answer: '450 ml',
  keywords: ['oszlopdiagram', 'skála', 'mértékegység-átváltás', 'ml és dl'],
  solution: `**Összetevők összesen** az oszlopdiagramról:
$$175 + 150 + 125 + 200 = 650\\text{ ml}$$

**Kiöntött mennyiség átváltása:** $2\\text{ dl} = 200\\text{ ml}$.

**Maradék turmix szintje:**
$$650 - 200 = \\mathbf{450}\\text{ ml}$$

*A 630 ml akkor adódik, ha $2\\text{ dl}$-t $20\\text{ ml}$-nek váltunk át; a 650 ml pedig a kiöntés előtti mennyiség.*`
},
{
  id: 'G8-M-A-38',
  slotId: 'M-A-38',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.3',
  title: 'Nettó árból bruttó ár — 27%-os áfa',
  difficulty: 4,
  scenario: 'Egy webáruházban egy fejhallgató **nettó ára 18 000 Ft**, amelyre **27% áfa** rakódik. Online rendeléskor a bruttó árhoz még **1 290 Ft** szállítási díj adódik (a szállítási díj már bruttó ár).',
  question: 'Mennyit kell összesen fizetni a rendelésért?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Fejhallgató nettó ára',
        price: '18 000 Ft'
      },
      {
        label: 'ÁFA',
        price: '+27%'
      },
      {
        label: 'Szállítási díj (bruttó)',
        price: '1 290 Ft'
      }
    ]
  },
  options: ['21 990 Ft', '22 860 Ft', '24 150 Ft', '24 498 Ft'],
  answer: '24 150 Ft',
  keywords: ['százalékérték', 'áfa', 'bruttó ár'],
  solution: `**A fejhallgató bruttó ára (127%):**
$$18\\,000 \\cdot 1{,}27 = 22\\,860\\text{ Ft}$$

**Szállítási díjjal együtt:**
$$22\\,860 + 1290 = \\mathbf{24\\,150}\\text{ Ft}$$

*A 24 498 Ft akkor jön ki, ha tévesen a már bruttó szállítási díjra is rászámoljuk a 27% áfát; a 22 860 Ft-ból pedig lemaradt a szállítási díj.*`
},
{
  id: 'G8-M-A-39',
  slotId: 'M-A-39',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.4',
  thinkingSub: '2.4',
  title: 'Turistatérkép méretaránya és gyaloglási idő',
  difficulty: 4,
  scenario: 'Egy **1 : 25 000** méretarányú turistatérképen két kilátó közötti túraútvonal hossza **24 cm**. Egy 8. osztály **4,5 km/h** átlagsebességgel gyalogol ezen a szakaszon.',
  question: 'Hány perc alatt teszi meg az osztály a két kilátó közötti utat?',
  visual: {
    type: 'formula',
    formula: 'M = 1 : 25 000',
    variables: [
      {
        name: 'Térképi távolság',
        desc: '24 cm'
      },
      {
        name: 'Átlagsebesség',
        desc: '4,5 km/h'
      }
    ]
  },
  options: ['60 perc', '80 perc', '93 perc', '120 perc'],
  answer: '80 perc',
  keywords: ['méretarány', 'térkép', 'sebesség', 'időszámítás'],
  solution: `**Valódi távolság:**
$$s = 24 \\cdot 25\\,000 = 600\\,000\\text{ cm} = 6000\\text{ m} = 6\\text{ km}$$

**Menetidő órában:**
$$t = \\dfrac{6}{4{,}5} = \\dfrac{4}{3}\\text{ óra} = 1\\dfrac{1}{3}\\text{ óra}$$

**Átváltás percre:**
$$\\dfrac{4}{3} \\cdot 60 = \\mathbf{80}\\text{ perc}$$

*A 93 perc a tipikus tizedes-óra csapda: $1{,}33$ órát sokan 1 óra 33 percnek ($60 + 33 = 93$ perc) olvasnak le.*`
},
{
  id: 'G8-M-A-40',
  slotId: 'M-A-40',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Szántóföld bevetése — hektár és négyzetméter',
  difficulty: 5,
  scenario: 'Egy téglalap alakú szántóföld **400 m** hosszú és **150 m** széles. A gazda **hektáronként 180 kg** búzavetőmagot szór el ($1\\text{ hektár} = 10\\,000\\text{ m}^2$). A vetőmagot **25 kg**-os zsákokban árulják.',
  question: 'Legalább hány zsák vetőmagot kell vásárolnia a gazdának?',
  visual: {
    type: 'rectangle',
    widthM: 400,
    heightM: 150,
    label: '1 hektár = 10 000 m²',
    fill: '#fef3c7',
    unit: 'm'
  },
  options: ['43 zsák', '44 zsák', '48 zsák', '432 zsák'],
  answer: '44 zsák',
  keywords: ['hektár', 'mértékegység-átváltás', 'terület', 'felfelé kerekítés'],
  solution: `**A szántóföld területe:**
$$T = 400 \\cdot 150 = 60\\,000\\text{ m}^2 = 6\\text{ hektár}$$

**Szükséges vetőmag:**
$$6 \\cdot 180 = 1080\\text{ kg}$$

**Zsákok száma:**
$$1080 : 25 = 43{,}2 \\implies \\mathbf{44}\\text{ zsák}$$

*A 43 zsák csak $1075$ kg-ot tartalmazna, ezért felfelé kell kerekíteni. A 432 zsák akkor jön ki, ha $1\\text{ hektár} = 1000\\text{ m}^2$-rel számolunk.*`
},
{
  id: 'G8-M-A-41',
  slotId: 'M-A-41',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.3',
  title: 'Egyforma ajándékcsomagok — legnagyobb közös osztó',
  difficulty: 5,
  scenario: 'Egy iskolai gyűjtésen **72 db** csokoládét, **108 db** müzliszeletet és **144 db** mandarint szeretnének maradék nélkül a lehető legtöbb **egyforma** ajándékcsomagba szétosztani.',
  question: 'Hány darab termék kerül ÖSSZESEN egy ajándékcsomagba?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Csokoládé',
        count: 72,
        unit: 'db',
        color: '#fde68a'
      },
      {
        label: 'Müzliszelet',
        count: 108,
        unit: 'db',
        color: '#fed7aa'
      },
      {
        label: 'Mandarin',
        count: 144,
        unit: 'db',
        color: '#fecaca'
      }
    ]
  },
  options: ['9 db', '12 db', '18 db', '36 db'],
  answer: '9 db',
  keywords: ['legnagyobb közös osztó', 'lnko', 'szétosztás'],
  solution: `A legtöbb egyforma csomag száma a három szám **legnagyobb közös osztója**:
- $72 = 2^3 \\cdot 3^2$,
- $108 = 2^2 \\cdot 3^3$,
- $144 = 2^4 \\cdot 3^2$.

$$\\text{lnko}(72;\\ 108;\\ 144) = 2^2 \\cdot 3^2 = 36\\text{ csomag}$$

**Egy csomag tartalma:**
- csokoládé: $72 : 36 = 2$ db,
- müzliszelet: $108 : 36 = 3$ db,
- mandarin: $144 : 36 = 4$ db.

Összesen egy csomagban: $2 + 3 + 4 = \\mathbf{9}$ db termék.

*A 36 db a csomagok száma, nem az egy csomagba kerülő darabszám.*`
},
{
  id: 'G8-M-A-42',
  slotId: 'M-A-42',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.4',
  title: 'Padlóburkolás vágás nélkül — legnagyobb négyzetlap',
  difficulty: 6,
  scenario: 'Egy **420 cm × 300 cm** méretű fürdőszoba padlóját a lehető legnagyobb méretű, egyforma **négyzet alakú** járólapokkal szeretnék vágás nélkül (a fuga vastagságát elhanyagolva) lefedni.',
  question: 'Hány darab ilyen járólapra lesz szükség?',
  visual: {
    type: 'rectangle',
    widthM: 420,
    heightM: 300,
    label: 'Négyzet alakú lapokkal vágás nélkül',
    fill: '#e0f2fe',
    unit: 'cm'
  },
  options: ['12 db', '35 db', '60 db', '140 db'],
  answer: '35 db',
  keywords: ['legnagyobb közös osztó', 'lnko', 'lefedés', 'négyzetlap'],
  solution: `A vágás nélküli lefedéshez a négyzetlap oldalhosszának osztania kell a $420$-at és a $300$-at is. A lehető legnagyobb ilyen oldalhossz a két szám **legnagyobb közös osztója**:
$$\\text{lnko}(420;\\ 300) = 60\\text{ cm}$$

**Darabszám irányonként:**
- hosszában: $420 : 60 = 7$ lap,
- szélességben: $300 : 60 = 5$ lap.

**Összesen:** $7 \\cdot 5 = \\mathbf{35}$ db járólap.

*A 60 a lap oldalhossza (cm-ben), a 12 a $7 + 5$ téves összege, a 140 pedig 30 cm-es lapokkal adódna.*`
},
{
  id: 'G8-M-A-43',
  slotId: 'M-A-43',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.3',
  title: 'Villamosok közös indulása — legkisebb közös többszörös',
  difficulty: 4,
  scenario: 'Egy végállomásról a **4-es** villamos **8 percenként**, a **6-os** villamos **12 percenként**, a **14-es** villamos pedig **15 percenként** indul. Reggel **7:20**-kor mindhárom villamos egyszerre indult.',
  question: 'Mikor indul legközelebb mindhárom villamos egyszerre?',
  visual: {
    type: 'table',
    caption: 'Villamosok indulási időközei',
    headers: ['Járat', 'Indulási időköz'],
    rows: [
      ['4-es villamos', '8 perc'],
      ['6-os villamos', '12 perc'],
      ['14-es villamos', '15 perc']
    ]
  },
  options: ['7:55', '8:20', '8:40', '9:20'],
  answer: '9:20',
  keywords: ['legkisebb közös többszörös', 'lkkt', 'időszámítás'],
  solution: `A következő közös indulásig eltelt idő a három szám **legkisebb közös többszöröse**:
- $8 = 2^3$,
- $12 = 2^2 \\cdot 3$,
- $15 = 3 \\cdot 5$.

$$\\text{lkkt}(8;\\ 12;\\ 15) = 2^3 \\cdot 3 \\cdot 5 = 120\\text{ perc} = 2\\text{ óra}$$

**Következő közös indulás:** $7:20 + 2\\text{ óra} = \\mathbf{9:20}$.

*A 8:20 (60 perc) nem jó, mert a 60 nem osztható 8-cal; a 7:55 pedig a három időköz összegét ($8 + 12 + 15 = 35$ perc) adja hozzá.*`
},
{
  id: 'G8-M-A-44',
  slotId: 'M-A-44',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.2',
  thinkingSub: '2.2',
  title: 'Elmosódott azonosító — oszthatóság 12-vel',
  difficulty: 7,
  scenario: 'Egy raktári dobozon az ötjegyű azonosítószám egyik számjegye elmosódott: **47 5?2**. A leltárlistából tudjuk, hogy a szám osztható **12-vel**.',
  question: 'Mennyi a kérdőjel helyére írható ÖSSZES megfelelő számjegy összege?',
  visual: {
    type: 'sequence',
    elements: ['4', '7', '5', '?', '2']
  },
  options: ['9', '12', '15', '18'],
  answer: '12',
  keywords: ['oszthatósági szabály', '12-vel való oszthatóság', 'maradék'],
  solution: `Egy szám pontosan akkor osztható **12-vel**, ha **4-gyel és 3-mal** is osztható (mivel 3 és 4 relatív prímek).

1. **4-gyel való oszthatóság:** az utolsó két számjegyből álló $?2$ szám osztható 4-gyel, tehát:
   $$? \\in \\{1;\\ 3;\\ 5;\\ 7;\\ 9\\}$$

2. **3-mal való oszthatóság:** a számjegyek összege $4 + 7 + 5 + ? + 2 = 18 + ?$ osztható 3-mal, tehát:
   $$? \\in \\{0;\\ 3;\\ 6;\\ 9\\}$$

**Mindkét feltételnek megfelelő számjegyek:** $3$ és $9$.
Összegük: $3 + 9 = \\mathbf{12}$.

*A 18 akkor jön ki, ha a 3-mal való oszthatóság összes megoldását ($0 + 3 + 6 + 9$) összeadjuk, megfeledkezve a 4-gyel való oszthatóságról.*`
},
{
  id: 'G8-M-A-45',
  slotId: 'M-A-45',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.4',
  thinkingSub: '2.4',
  title: 'Könyvolvasás — a maradék törtrésze',
  difficulty: 5,
  scenario: 'Eszter egy **240 oldalas** regényt olvas. Az első napon elolvasta a könyv $\\frac{1}{4}$ részét, a második napon pedig a **maradék** $\\frac{2}{5}$ részét.',
  question: 'Hány olvasatlan oldala maradt még Eszternek a második nap után?',
  visual: {
    type: 'table',
    caption: 'Olvasási napló (240 oldalas regény)',
    headers: ['Nap', 'Elolvasott mennyiség'],
    rows: [
      ['1. nap', 'a teljes könyv 1/4 része'],
      ['2. nap', 'a maradék 2/5 része']
    ]
  },
  options: ['72 oldal', '84 oldal', '108 oldal', '132 oldal'],
  answer: '108 oldal',
  keywords: ['törtek', 'törtrész', 'maradék'],
  solution: `**1. nap:** $240 \\cdot \\dfrac{1}{4} = 60$ oldal.
Maradék az 1. nap után: $240 - 60 = 180$ oldal.

**2. nap** (a maradék $\\frac{2}{5}$ része):
$$180 \\cdot \\dfrac{2}{5} = 72\\text{ oldal}$$

**Hátralévő oldalak száma:**
$$180 - 72 = \\mathbf{108}\\text{ oldal}$$

*A 84 oldal a leggyakoribb csapda: akkor adódik, ha a $\\frac{2}{5}$ részt is a teljes 240 oldalból számoljuk ($240 - 60 - 96 = 84$).*`
},
{
  id: 'G8-M-A-46',
  slotId: 'M-A-46',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.2',
  thinkingSub: '2.3',
  title: 'Labdabirtoklás két félidőben',
  difficulty: 5,
  scenario: 'Egy labdarúgó-mérkőzés **első félideje 45 perc**, a **második félidő** (hosszabbítással együtt) **50 perc** volt. A diagram a két csapat labdabirtoklási arányát mutatja félidőnként.',
  question: 'Összesen hány percig birtokolta a labdát a hazai csapat a teljes mérkőzésen?',
  visual: {
    type: 'groupedBar',
    categories: ['1. félidő (45 perc)', '2. félidő (50 perc)'],
    series: [
      {
        name: 'Hazai (%)',
        values: [40, 60],
        color: '#2563eb'
      },
      {
        name: 'Vendég (%)',
        values: [60, 40],
        color: '#ef4444'
      }
    ],
    yMax: 100,
    yLabel: '%'
  },
  options: ['45 perc', '47 perc', '47,5 perc', '48 perc'],
  answer: '48 perc',
  keywords: ['százalékérték', 'oszlopdiagram', 'súlyozott rész'],
  solution: `**1. félidő** (45 perc, 40%):
$$45 \\cdot 0{,}4 = 18\\text{ perc}$$

**2. félidő** (50 perc, 60%):
$$50 \\cdot 0{,}6 = 30\\text{ perc}$$

**Összesen:** $18 + 30 = \\mathbf{48}$ perc.

*A 47,5 perc akkor jön ki, ha a két százalék átlagával ($50\\%$) számolunk ($95 \\cdot 0{,}5 = 47{,}5$) — ez azonban csak azonos hosszúságú félidőknél lenne igaz!*`
},
{
  id: 'G8-M-A-47',
  slotId: 'M-A-47',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.4',
  title: 'Hangszerek hangterjedelme — oktávok száma',
  difficulty: 6,
  scenario: 'A zenében **1 oktáv** terjedelem esetén a magasabb hang frekvenciája pontosan **kétszerese** a mélyebb hangénak (így 2 oktávnál 4-szerese, 3 oktávnál $2^3 = 8$-szorosa). A táblázat négy hangszer legmélyebb és legmagasabb alaphangjának frekvenciáját mutatja.',
  question: 'Melyik hangszer hangterjedelme HALADJA MEG a 3 oktávot?',
  visual: {
    type: 'table',
    caption: 'Hangszerek frekvenciatartománya',
    headers: ['Hangszer', 'Legmélyebb hang', 'Legmagasabb hang'],
    rows: [
      ['Fuvola', '262 Hz', '2 093 Hz'],
      ['Oboa', '233 Hz', '1 568 Hz'],
      ['Klarinét', '147 Hz', '1 568 Hz'],
      ['Trombita', '165 Hz', '988 Hz']
    ]
  },
  options: ['Fuvola', 'Oboa', 'Klarinét', 'Trombita'],
  answer: 'Klarinét',
  keywords: ['arány', 'hatványozás', 'oktáv', 'összehasonlítás'],
  solution: `3 oktávhoz a legmélyebb hang frekvenciájának **8-szorosa** ($2^3 = 8$) szükséges:

- **Fuvola:** $262 \\cdot 8 = 2096\\text{ Hz} > 2093\\text{ Hz}$ (hajszállal 3 oktáv alatt).
- **Oboa:** $233 \\cdot 8 = 1864\\text{ Hz} > 1568\\text{ Hz}$ (kevesebb mint 3 oktáv).
- **Klarinét:** $147 \\cdot 8 = 1176\\text{ Hz} < 1568\\text{ Hz}$ → **meghaladja a 3 oktávot!**
- **Trombita:** $165 \\cdot 8 = 1320\\text{ Hz} > 988\\text{ Hz}$ (kevesebb mint 3 oktáv).

*A fuvola csak 3 Hz-cel marad el a pontosan 3 oktávtól, ezért mindenképpen érdemes pontosan beszorozni 8-cal!*`
},
{
  id: 'G8-M-A-48',
  slotId: 'M-A-48',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.3',
  thinkingSub: '2.3',
  title: 'Űrszonda rádiójele — számolás normálalakkal',
  difficulty: 6,
  scenario: 'A Mars és a Föld távolsága egy adott napon $2{,}25 \\cdot 10^8\\text{ km}$. A Marsról küldött rádiójelek a fény sebességével, $3 \\cdot 10^5\\text{ km/s}$-mal haladnak.',
  question: 'Hány perc alatt ér el a rádiójel a Marsról a Földre?',
  visual: {
    type: 'formula',
    formula: 't = s : v',
    variables: [
      {
        name: 's (távolság)',
        desc: '2,25 · 10⁸ km'
      },
      {
        name: 'v (sebesség)',
        desc: '3 · 10⁵ km/s'
      }
    ]
  },
  options: ['7,5 perc', '12,5 perc', '125 perc', '750 perc'],
  answer: '12,5 perc',
  keywords: ['normálalak', 'hatvány', 'időszámítás', 'csillagászat'],
  solution: `**Időtartam másodpercben:**
$$t = \\dfrac{2{,}25 \\cdot 10^8}{3 \\cdot 10^5} = \\dfrac{2{,}25}{3} \\cdot 10^{8-5} = 0{,}75 \\cdot 10^3 = 750\\text{ másodperc}$$

**Átváltás percre** ($1\\text{ perc} = 60\\text{ másodperc}$):
$$750 : 60 = \\mathbf{12{,}5}\\text{ perc}$$

*A 750 perc akkor jön ki, ha elfelejtjük a másodpercet percre váltani; a 7,5 perc pedig 100-zal való osztás hibája.*`
},
{
  id: 'G8-M-A-49',
  slotId: 'M-A-49',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.1',
  thinkingSub: '2.1',
  title: 'Hőmérő skála — leolvasás és csökkenés',
  difficulty: 3,
  scenario: 'Egy laboratóriumi hőmérő egyenlő osztásközű skáláján a **K** pont mutatja a kiindulási hőmérsékletet (°C-ban). Egy hűtési kísérlet során a hőmérséklet innen **14 °C**-kal csökken.',
  question: 'Mennyi lesz a hőmérséklet a hűtés után?',
  visual: {
    type: 'numberLine',
    min: -20,
    max: 60,
    divisions: 16,
    labelEvery: 4,
    points: [
      {
        x: 5,
        label: 'K'
      }
    ]
  },
  options: ['−13 °C', '−10 °C', '−9 °C', '19 °C'],
  answer: '−9 °C',
  keywords: ['számegyenes', 'skála', 'negatív számok'],
  solution: `**Egy osztásköz értéke:** a $0$ és a $20$ között **4** egyenlő rész van, tehát egy osztásköz $20 : 4 = 5$ °C.

**A K pont értéke:** egy osztással van a $0$ felett, vagyis $K = 5$ °C.

**14 °C-os csökkenés után:**
$$5 - 14 = \\mathbf{-9}\\text{ °C}$$

*A −13 °C akkor jön ki, ha egy osztásközt 1 °C-nak olvasunk ($1 - 14 = -13$); a 19 °C pedig összeadás eredménye.*`
},
{
  id: 'G8-M-A-50',
  slotId: 'M-A-50',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.3',
  title: 'Repülőjárat időzónán át — éjféli átlépéssel',
  difficulty: 5,
  scenario: 'Budapest és Dubaj között **+3 óra** az időeltolódás (vagyis Dubajban 3 órával többet mutat az óra, mint Budapesten). Egy közvetlen repülőjárat budapesti idő szerint **22:35**-kor indul, és dubaji helyi idő szerint másnap **06:50**-kor száll le.',
  question: 'Mennyi a járat tényleges repülési ideje?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '22:35',
        label: 'Indulás Budapestről (budapesti idő)',
        color: '#2563eb'
      },
      {
        t: '+3 óra',
        label: 'Időeltolódás Dubaj javára',
        color: '#f59e0b'
      },
      {
        t: '06:50',
        label: 'Érkezés Dubajba (helyi idő, másnap)',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['4 óra 45 perc', '5 óra 15 perc', '8 óra 15 perc', '11 óra 15 perc'],
  answer: '5 óra 15 perc',
  keywords: ['időzóna', 'időszámítás', 'repülőjárat'],
  solution: `Számoljuk át mindkét időpontot **budapesti időre**:
- Indulás: $22:35$.
- Érkezés budapesti idő szerint: $06:50 - 3\\text{ óra} = 03:50$ (másnap).

**Repülési idő** $22:35$-től másnap $03:50$-ig:
- $22:35$-től éjfélig ($24:00$): $1\\text{ óra } 25\\text{ perc}$,
- éjféltől $03:50$-ig: $3\\text{ óra } 50\\text{ perc}$.

Összesen: $4\\text{ óra } 75\\text{ perc} = \\mathbf{5\\text{ óra } 15\\text{ perc}}$.

*A 8 óra 15 perc akkor jön ki, ha megfeledkezünk az időeltolódásról; a 11 óra 15 perc pedig, ha rossz irányban (+3 óra) vesszük figyelembe.*`
},
{
  id: 'G8-M-K-01',
  slotId: 'M-K-01',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Osztálykirándulás — jegykombináció',
  difficulty: 5,
  scenario: 'Egy **28 fős** 8. osztály **3 kísérőtanárral** látogat el egy természettudományi kiállításra. A jegyárakat a táblázat mutatja. Ha külön jegyeket vesznek, legalább 20 diákjegy vásárlásakor a diákjegyek árából **10% kedvezményt** adnak (a felnőttjegyekre és a csoportos jegyekre ez nem vonatkozik). A 10 fős csoportos jegy életkortól függetlenül használható.',
  question: 'Mennyit fizet az osztály összesen a legolcsóbb jegykombináció választásával?',
  visual: {
    type: 'table',
    caption: 'Kiállítási jegyárak',
    headers: ['Jegytípus', 'Tartalom', 'Ár'],
    rows: [
      ['Diákjegy', '1 diák', '1 800 Ft'],
      ['Felnőttjegy', '1 felnőtt', '3 200 Ft'],
      ['Kis csoportos', '5 diák + 1 felnőtt', '10 200 Ft'],
      ['Nagy csoportos', '10 fő (kortól függetlenül)', '16 500 Ft']
    ]
  },
  options: ['51 300 Ft', '52 500 Ft', '52 700 Ft', '54 960 Ft'],
  answer: '51 300 Ft',
  keywords: ['költségszámítás', 'optimalizálás', 'százalékszámítás'],
  solution: `Összesen $28 + 3 = 31$ fő megy a kiállításra. Hasonlítsuk össze a fő lehetőségeket:

1. **Külön jegyek (10% diákkedvezménnyel):**
   $28 \\cdot 1800 \\cdot 0{,}9 + 3 \\cdot 3200 = 45\\,360 + 9600 = 54\\,960$ Ft.
2. **3 kis csoportos (15 diák + 3 felnőtt) + 1 nagy csoportos (10 diák) + 3 diákjegy:**
   $3 \\cdot 10\\,200 + 16\\,500 + 3 \\cdot 1800 = 30\\,600 + 16\\,500 + 5400 = 52\\,500$ Ft.
3. **3 nagy csoportos (30 fő: 27 diák + 3 felnőtt) + 1 diákjegy:**
   $3 \\cdot 16\\,500 + 1800 = 49\\,500 + 1800 = \\mathbf{51\\,300}$ Ft.

*Az 52 700 Ft akkor jönne ki, ha a 31. főre felnőttjegyet vennénk ($49\\,500 + 3200$), pedig a tanárokat érdemes a kortól független csoportos jegybe számítani.*`
},
{
  id: 'G8-M-K-02',
  slotId: 'M-K-02',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.5',
  title: 'Két sportbolt akciója',
  difficulty: 6,
  scenario: `Egy **36 000 Ft**-os görkorcsolyát két sportbolt különböző akcióval kínál (lásd az ábrát). Két diák összehasonlítja az ajánlatokat:
- **Anna** azt állítja: az Alpok Sportban összesen 35% a kedvezmény, ezért ott olcsóbb.
- **Bence** azt állítja: a Völgy Sportban pontosan **1 100 Ft-tal** olcsóbb a görkorcsolya.`,
  question: 'Kinek van igaza?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Alpok Sport',
        formula: '−25%, majd a csökkentett árból még −10%'
      },
      {
        label: 'Völgy Sport',
        formula: '−30%, majd −2 000 Ft kupon'
      }
    ]
  },
  options: ['Csak Annának', 'Csak Bencének', 'Mindkettőjüknek', 'Egyiküknek sem'],
  answer: 'Csak Bencének',
  keywords: ['százalékszámítás', 'többlépcsős kedvezmény', 'állítás értékelése'],
  solution: `Számítsuk ki mindkét bolt végső árát:

- **Alpok Sport:** $36\\,000 \\cdot 0{,}75 = 27\\,000$ Ft, majd ebből $-10\\%$:
  $27\\,000 \\cdot 0{,}90 = 24\\,300$ Ft.
  (Ez összesen csak $1 - 0{,}75 \\cdot 0{,}90 = 0{,}325 = 32{,}5\\%$ kedvezmény, nem $35\\%$!)
- **Völgy Sport:** $36\\,000 \\cdot 0{,}70 = 25\\,200$ Ft, majd a kupon levonása:
  $25\\,200 - 2000 = 23\\,200$ Ft.

Különbség: $24\\,300 - 23\\,200 = 1100$ Ft a Völgy Sport javára.

Tehát **csak Bencének van igaza**.

*A leggyakoribb csapda a két egymás utáni százalék egyszerű összeadása ($25\\% + 10\\% = 35\\%$), ami 23 400 Ft-ot adna.*`
},
{
  id: 'G8-M-K-03',
  slotId: 'M-K-03',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Gokart-bajnokság utolsó futama',
  difficulty: 6,
  scenario: 'A gokart-bajnokság győztese az lesz, akinek a legtöbb az összpontszáma. Az utolsó futam előtt az első négy versenyző pontszáma: **1. Dávid: 248 pont**, **2. Eszter: 237 pont**, **3. Gergő: 226 pont**, **4. Hanga: 211 pont**. A futamokon elért helyezésekért járó pontokat a táblázat mutatja. Pontegyenlőség esetén a több futamgyőzelem dönt, amiben Eszter áll jobban.',
  question: 'Legalább hányadik helyen kell végeznie Dávidnak az utolsó futamban ahhoz, hogy a többiek eredményétől függetlenül biztosan megnyerje a bajnokságot?',
  visual: {
    type: 'table',
    caption: 'Futamok pontozása',
    headers: ['Helyezés', '1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.'],
    rows: [
      ['Pontszám', '25', '18', '15', '12', '10', '8', '6', '4']
    ]
  },
  options: ['2. helyen', '3. helyen', '4. helyen', '5. helyen'],
  answer: '3. helyen',
  keywords: ['esetvizsgálat', 'legrosszabb eset', 'pontrendszer'],
  solution: `A legrosszabb eset Dávid számára, ha a 2. helyezett **Eszter megnyeri** az utolsó futamot:
$$237 + 25 = 262 \\text{ pont.}$$

Mivel pontegyenlőségnél Eszter nyerne, Dávidnak legalább **263 pontra** van szüksége:
$$263 - 248 = 15 \\text{ pont.}$$

A táblázatból a 4. hely csak 12 pontot ad ($248 + 12 = 260 < 262$), a **3. hely** viszont pontosan 15 pontot ($248 + 15 = 263 > 262$). (Gergő legfeljebb $226 + 25 = 251$ pontig juthat, így ő nem veszélyezteti Dávidot.)

Tehát Dávidnak legalább a **3. helyen** kell végeznie.

*A 4. hely választása tipikus hiba, ha valaki csak Dávid 11 pontos előnyét nézi, és 11 pontnál többet (12-t) már elégnek hisz.*`
},
{
  id: 'G8-M-K-04',
  slotId: 'M-K-04',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Terasz térkövezése tartalékkal',
  difficulty: 6,
  scenario: 'Egy **8,4 m × 4,5 m**-es téglalap alakú terasz közepén egy **2 m × 1,5 m**-es virágágyást hagynak ki, oda nem kerül térkő. A burkolandó területnél **10%-kal több** térkövet rendelnek a vágási veszteség miatt. Egy csomag térkő **1,6 m²**-re elegendő, csak egész csomag vásárolható, és **6 400 Ft**-ba kerül.',
  question: 'Mennyibe kerül a teraszhoz szükséges térkő?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5.8,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.8, 0.8],
          [9.2, 0.8],
          [9.2, 5.3],
          [0.8, 5.3]
        ],
        fill: '#e2e8f0',
        stroke: '#475569'
      },
      {
        kind: 'polygon',
        points: [
          [4, 2.3],
          [6, 2.3],
          [6, 3.8],
          [4, 3.8]
        ],
        fill: '#bbf7d0',
        stroke: '#15803d',
        label: 'Virágágyás'
      },
      {
        kind: 'dim',
        from: [0.8, 0.8],
        to: [9.2, 0.8],
        text: '8,4 m',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [9.2, 0.8],
        to: [9.2, 5.3],
        text: '4,5 m',
        offset: -0.55
      },
      {
        kind: 'dim',
        from: [4, 2.3],
        to: [6, 2.3],
        text: '2 m',
        offset: -0.35
      },
      {
        kind: 'dim',
        from: [6, 2.3],
        to: [6, 3.8],
        text: '1,5 m',
        offset: -0.5
      }
    ]
  },
  options: ['140 800 Ft', '147 200 Ft', '153 600 Ft', '166 400 Ft'],
  answer: '153 600 Ft',
  keywords: ['terület', 'százalékszámítás', 'felfelé kerekítés'],
  solution: `1. **Burkolandó terület:**
   $$T = 8{,}4 \\cdot 4{,}5 - 2 \\cdot 1{,}5 = 37{,}8 - 3 = 34{,}8 \\text{ m}^2.$$
2. **10% vágási tartalékkal:**
   $$34{,}8 \\cdot 1{,}1 = 38{,}28 \\text{ m}^2.$$
3. **Szükséges csomagok száma (felfelé kerekítve):**
   $$38{,}28 : 1{,}6 = 23{,}925 \\to 24 \\text{ csomag.}$$
4. **Költség:**
   $$24 \\cdot 6400 = \\mathbf{153\\,600} \\text{ Ft.}$$

*A 147 200 Ft (23 csomag) a lefelé kerekítés, a 140 800 Ft (22 csomag) a 10% tartalék elhagyása, a 166 400 Ft (26 csomag) pedig a virágágyás levonásának elmulasztása miatt adódik.*`
},
{
  id: 'G8-M-K-05',
  slotId: 'M-K-05',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.3',
  thinkingSub: '3.2',
  title: 'Medence feltöltése szivárgással',
  difficulty: 6,
  scenario: 'Egy **18 m³**-es kerti medence jelenleg pontosan a **negyedéig** van vízzel. Két kerti tömlővel egyszerre kezdik tölteni: az egyik **45 liter/perc**, a másik **30 liter/perc** vízhozamú. A töltés közben egy hibás leeresztőszelepen percenként **15 liter** víz szivárog el.',
  question: 'Mennyi idő múlva lesz színültig tele a medence?',
  visual: {
    type: 'pool',
    volumeM3: 18,
    flowLmin: 75
  },
  options: ['3 óra', '3 óra 45 perc', '4 óra', '5 óra'],
  answer: '3 óra 45 perc',
  keywords: ['térfogat', 'mértékegység-átváltás', 'vízhozam'],
  solution: `1. **Hiányzó víz mennyisége:** a medence $\\frac{3}{4}$ része üres:
   $$\\frac{3}{4} \\cdot 18 \\text{ m}^3 = 13{,}5 \\text{ m}^3 = 13\\,500 \\text{ liter.}$$
2. **Nettó töltési sebesség:**
   $$45 + 30 - 15 = 60 \\text{ liter/perc.}$$
3. **Szükséges idő:**
   $$13\\,500 : 60 = 225 \\text{ perc} = \\mathbf{3 \\text{ óra } 45 \\text{ perc.}}$$

*A 3 óra a szivárgás elhagyásából ($13\\,500 : 75$), az 5 óra pedig abból adódik, ha a teljes 18 m³-rel számolunk ($18\\,000 : 60$).*`
},
{
  id: 'G8-M-K-06',
  slotId: 'M-K-06',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.2',
  thinkingSub: '3.2',
  title: 'Nap és Hold egyszerre az égen',
  difficulty: 6,
  scenario: 'A meteorológiai szolgálat adatai szerint egy tavaszi napon a Nap és a Hold kelési, illetve nyugvási időpontjait a táblázat tartalmazza (a Hold hajnalban nyugodott le, majd délután újra felkelt).',
  question: 'Összesen hány percig volt látható a Nap és a Hold **együtt** az égbolton ezen a napon?',
  visual: {
    type: 'table',
    caption: 'Nap- és holdadatok (adott nap)',
    headers: ['Égitest', 'Látható ettől', 'Látható eddig'],
    rows: [
      ['Nap', '05:47', '19:18'],
      ['Hold (hajnali szakasz)', '00:00', '04:35'],
      ['Hold (esti szakasz)', '17:42', '23:50']
    ]
  },
  options: ['96 perc', '136 perc', '144 perc', '168 perc'],
  answer: '96 perc',
  keywords: ['időintervallum', 'metszet', 'számolás idővel'],
  solution: `Keressük meg a Nap ($05:47$–$19:18$) és a Hold láthatósági időszakai közös részét:

- A hajnali holdidőszak ($00:00$–$04:35$) még napkelte ($05:47$) előtt véget ér, itt nincs átfedés.
- Az esti holdidőszak ($17:42$–$23:50$) átfed a nappallal: a közös intervallum **$17:42$-től $19:18$-ig** tart.

Ennek hossza:
- $17:42$-től $18:00$-ig: $18$ perc,
- $18:00$-tól $19:18$-ig: $1$ óra $18$ perc $= 78$ perc.

Összesen: $18 + 78 = \\mathbf{96 \\text{ perc}}$ (azaz $1$ óra $36$ perc).

*A 144 perc tipikus kivonási hiba ($19 - 17 = 2$ óra, $42 - 18 = 24$ perc $\\to 2$ óra $24$ perc), a 136 perc pedig az 1 óra 36 perc hibás, 100-as alapú átváltása.*`
},
{
  id: 'G8-M-K-07',
  slotId: 'M-K-07',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.2',
  title: 'Áremelés, majd nyári kiárusítás',
  difficulty: 6,
  scenario: 'Egy műszaki webáruházban egy hordozható hangszóró árát tavasszal **20%-kal megemelték**, majd a nyári kiárusításon a megemelt árból **25% kedvezményt** adtak. Így a hangszóró végül **21 600 Ft**-ba került.',
  question: 'Mennyi volt a hangszóró eredeti ára a tavaszi áremelés előtt?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. lépés (tavasz)',
        formula: 'Eredeti ár + 20%'
      },
      {
        label: '2. lépés (nyár)',
        formula: 'Megemelt ár − 25% = 21 600 Ft'
      }
    ]
  },
  options: ['22 680 Ft', '23 040 Ft', '23 760 Ft', '24 000 Ft'],
  answer: '24 000 Ft',
  keywords: ['százalékalap', 'többlépcsős árváltozás'],
  solution: `Jelölje $x$ az eredeti árat:
- Tavaszi emelés után: $1{,}20 \\cdot x$.
- Nyári 25%-os kedvezmény után: $(1{,}20 \\cdot x) \\cdot 0{,}75 = 0{,}90 \\cdot x$.

Ez egyenlő $21\\,600$ Ft-tal:
$$0{,}90 \\cdot x = 21\\,600 \\implies x = 21\\,600 : 0{,}90 = \\mathbf{24\\,000 \\text{ Ft.}}$$

*A 23 760 Ft ($21\\,600 \\cdot 1{,}10$) akkor adódik, ha a 10%-os csökkenést hibásan a végár 10%-ával próbáljuk visszapótolni; a 22 680 Ft pedig a $25\\% - 20\\% = 5\\%$ tévhit eredménye.*`
},
{
  id: 'G8-M-K-08',
  slotId: 'M-K-08',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.4',
  thinkingSub: '3.2',
  title: 'Nyári diákmunka bevétele',
  difficulty: 6,
  scenario: 'Marci a nyári diákmunkával keresett pénzének $\\frac{1}{4}$-ét félretette egy kerékpárra. A **maradék** $\\frac{2}{5}$-éből fejhallgatót vásárolt, végül az **ezután megmaradt** összeg $\\frac{1}{3}$-át könyvekre költötte. Így pontosan **27 000 Ft**-ja maradt.',
  question: 'Mennyit keresett Marci összesen a nyári diákmunkával?',
  visual: {
    type: 'figure',
    width: 10,
    height: 2.6,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.8],
          [2.75, 0.8],
          [2.75, 1.9],
          [0.5, 1.9]
        ],
        fill: '#bfdbfe',
        stroke: '#1d4ed8',
        label: '1/4'
      },
      {
        kind: 'polygon',
        points: [
          [2.75, 0.8],
          [5.45, 0.8],
          [5.45, 1.9],
          [2.75, 1.9]
        ],
        fill: '#fde68a',
        stroke: '#b45309',
        label: 'mar. 2/5'
      },
      {
        kind: 'polygon',
        points: [
          [5.45, 0.8],
          [6.8, 0.8],
          [6.8, 1.9],
          [5.45, 1.9]
        ],
        fill: '#fecaca',
        stroke: '#b91c1c',
        label: '1/3'
      },
      {
        kind: 'polygon',
        points: [
          [6.8, 0.8],
          [9.5, 0.8],
          [9.5, 1.9],
          [6.8, 1.9]
        ],
        fill: '#bbf7d0',
        stroke: '#15803d',
        label: '27 000 Ft'
      }
    ]
  },
  options: ['67 500 Ft', '81 000 Ft', '90 000 Ft', '108 000 Ft'],
  answer: '90 000 Ft',
  keywords: ['törtrész', 'maradék', 'visszaszámolás'],
  solution: `Követhetjük a megmaradó részeket lépésről lépésre:
1. A kerékpárra félretett $\\frac{1}{4}$ után marad: $1 - \\frac{1}{4} = \\frac{3}{4}$.
2. A maradék $\\frac{2}{5}$-ének elköltése után a maradék $\\frac{3}{5}$-e marad meg:
   $$\\frac{3}{4} \\cdot \\frac{3}{5} = \\frac{9}{20}.$$
3. Ennek $\\frac{1}{3}$-a elköltése után a $\\frac{2}{3}$-a marad:
   $$\\frac{9}{20} \\cdot \\frac{2}{3} = \\frac{3}{10}.$$

Tehát az eredeti összeg $\\frac{3}{10}$ része $27\\,000$ Ft:
$$\\frac{1}{10} \\text{ rész} = 9000 \\text{ Ft} \\implies \\text{teljes összeg} = 10 \\cdot 9000 = \\mathbf{90\\,000 \\text{ Ft.}}$$

*Visszafelé is számolhatunk: $27\\,000 : \\frac{2}{3} = 40\\,500$, majd $40\\,500 : \\frac{3}{5} = 67\\,500$, végül $67\\,500 : \\frac{3}{4} = 90\\,000$ Ft. A 67 500 Ft a legutolsó visszaszámolási lépés elhagyása.*`
},
{
  id: 'G8-M-K-09',
  slotId: 'M-K-09',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Késő vonat és csatlakozás',
  difficulty: 5,
  scenario: 'Nóra Szegedről Győrbe utazik budapesti átszállással. A szegedi vonat **07:45-kor** indul, menetideje **2 óra 28 perc**, de útközben **14 percet késik**. A Nyugati pályaudvarról a Déli pályaudvarra gyaloglással és metróval együtt **22 perc** alatt jut el. A Déliből Győrbe minden óra **10-kor és 40-kor** indul vonat, amelynek menetideje **1 óra 25 perc**.',
  question: 'Mikor érkezik meg Nóra legkorábban Győrbe?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '07:45',
        label: 'Indulás Szegedről (menetidő 2 ó 28 p + 14 p késés)',
        color: '#2563eb'
      },
      {
        t: 'Átszállás',
        label: 'Nyugati pu. → Déli pu. (22 perc)',
        color: '#f59e0b'
      },
      {
        t: ':10 / :40',
        label: 'Győri vonatok indulása (menetidő 1 ó 25 p)',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['12:05', '12:14', '12:35', '12:55'],
  answer: '12:35',
  keywords: ['menetrend', 'számolás idővel', 'várakozási idő'],
  solution: `1. **Érkezés a Nyugati pályaudvarra:**
   $07:45 + 2 \\text{ ó } 28 \\text{ p} = 10:13$, a $14$ perc késéssel: $10:27$.
2. **Érkezés a Déli pályaudvarra:**
   $10:27 + 22 \\text{ p} = 10:49$.
3. **Következő győri vonat:** a $10:40$-est épp lekéste, így a **$11:10$-es** vonattal tud továbbmenni.
4. **Érkezés Győrbe:**
   $11:10 + 1 \\text{ ó } 25 \\text{ p} = \\mathbf{12:35}$.

*A 12:05 akkor jönne ki, ha elfelejtenénk a 14 perc késést (akkor elérné a 10:40-est); a 12:14 pedig ha a 10:49-hez azonnal hozzáadnánk az 1 óra 25 percet, várakozás nélkül.*`
},
{
  id: 'G8-M-K-10',
  slotId: 'M-K-10',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.5',
  title: 'Mobil díjcsomagok éves összehasonlítása',
  difficulty: 6,
  scenario: 'Peti havonta átlagosan **145 percet** telefonál és **6,4 GB** mobilinternetet használ. A táblázat három havi díjcsomag feltételeit mutatja. A benne foglalt adatkeret túllépésekor **minden megkezdett GB** után kell fizetni a túlhasználati díjat.',
  question: 'Mennyivel olcsóbb Petinek a legkedvezőbb díjcsomag a legdrágábbnál egy teljes év (12 hónap) alatt?',
  visual: {
    type: 'table',
    caption: 'Havi mobil díjcsomagok',
    headers: ['Csomag', 'Alapdíj', 'Ingyen perc (utána)', 'Adatkeret (utána)'],
    rows: [
      ['Alap', '2 900 Ft', '50 perc (28 Ft/perc)', '3 GB (400 Ft/GB)'],
      ['Plusz', '4 600 Ft', '120 perc (20 Ft/perc)', '6 GB (350 Ft/GB)'],
      ['Maxi', '6 500 Ft', 'korlátlan', '10 GB']
    ]
  },
  options: ['1 710 Ft', '12 600 Ft', '19 920 Ft', '20 520 Ft'],
  answer: '20 520 Ft',
  keywords: ['díjcsomag', 'felfelé kerekítés', 'költségösszehasonlítás'],
  solution: `A $6{,}4$ GB a „minden megkezdett GB” szabály miatt **7 GB**-nak számít a túlhasználatnál.

Számoljuk ki a havi költségeket:
- **Alap:** $2900 + (145 - 50) \\cdot 28 + (7 - 3) \\cdot 400 = 2900 + 2660 + 1600 = 7160$ Ft/hó.
- **Plusz:** $4600 + (145 - 120) \\cdot 20 + (7 - 6) \\cdot 350 = 4600 + 500 + 350 = 5450$ Ft/hó.
- **Maxi:** $6500$ Ft/hó.

A legkedvezőbb a **Plusz** ($5450$ Ft), a legdrágább az **Alap** ($7160$ Ft).
Havi különbség: $7160 - 5450 = 1710$ Ft.
Éves különbség: $1710 \\cdot 12 = \\mathbf{20\\,520 \\text{ Ft.}}$

*A 12 600 Ft a Maxi és a Plusz különbsége (sokan az alapdíj miatt a Maxit hiszik legdrágábbnak); az 1 710 Ft csak egy hónapra szól; a 19 920 Ft pedig lefelé kerekített 6 GB-tal számol.*`
},
{
  id: 'G8-M-K-11',
  slotId: 'M-K-11',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.6',
  title: 'Röplabda-bajnokság — biztos továbbjutás',
  difficulty: 7,
  scenario: 'Egy 6 csapatos iskolai bajnokságban győzelemért **3 pont**, döntetlenért **1 pont**, vereségért **0 pont** jár. A döntőbe az **első két** csapat jut. A bajnokságból még **4 forduló** van hátra, a jelenlegi állást a táblázat mutatja. Pontegyenlőség esetén a Baglyok állnak jobban a Sasoknál.',
  question: 'Legalább hány mérkőzést kell **megnyerniük** a Sasoknak a hátralévő 4 fordulóban ahhoz, hogy (ha a többi meccsükön döntetlent is elérhetnek) a többi csapat eredményétől függetlenül biztosan bejussanak az első kettőbe?',
  visual: {
    type: 'table',
    caption: 'Bajnoki tabella (4 fordulóval a vége előtt)',
    headers: ['Helyezés', 'Csapat', 'Pontszám'],
    rows: [
      ['1.', 'Sasok', '19'],
      ['2.', 'Sólymok', '16'],
      ['3.', 'Baglyok', '14'],
      ['4.', 'Fecskék', '11'],
      ['5.', 'Veréb SE', '7'],
      ['6.', 'Sirályok', '5']
    ]
  },
  options: ['1 mérkőzést', '2 mérkőzést', '3 mérkőzést', '4 mérkőzést'],
  answer: '2 mérkőzést',
  keywords: ['esetvizsgálat', 'pontrendszer', 'legrosszabb eset'],
  solution: `Mivel az **első két** hely jut tovább, a Sasoknak elég a jelenlegi 3. helyezett (Baglyok) lehetséges maximális pontszámát szigorúan megelőzniük (mert pontegyenlőségnél a Baglyok jobbak).

- A Baglyok 4 meccsből legfeljebb $14 + 4 \\cdot 3 = 26$ pontot szerezhetnek. (A Fecskék max. $11 + 12 = 23$ pontot.)
- A Sasoknak tehát legalább **27 pontra** van szükségük, amihez a 19 pontjuk mellé még $27 - 19 = \\mathbf{8 \\text{ pont}}$ kell 4 mérkőzésből.

Vizsgáljuk a győzelmek számát (ha a többi meccs döntetlen):
- **1 győzelem** + 3 döntetlen $= 3 + 3 = 6 < 8$ pont (nem elég).
- **2 győzelem** + 2 döntetlen $= 6 + 2 = 8 \\ge 8$ pont (elég!).

Tehát legalább **2 mérkőzést** kell megnyerniük.

*A 3 mérkőzés választása akkor fordul elő, ha elfelejtjük, hogy a nem megnyert meccseken döntetlennel 1-1 pont még szerezhető ($3 \\cdot 2 = 6 < 8$).*`
},
{
  id: 'G8-M-K-12',
  slotId: 'M-K-12',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.4',
  thinkingSub: '3.2',
  title: 'Körtúra turistatérképen',
  difficulty: 5,
  scenario: 'Egy **1 : 25 000** méretarányú turistatérképen egy körtúra három egyenes szakaszból áll: $A \\to B$ **10 cm**, $B \\to C$ **6 cm**, $C \\to A$ **10 cm**. A túrázók az $A \\to B \\to C$ emelkedőn átlagosan **4 km/óra**, a $C \\to A$ lejtőn **5 km/óra** sebességgel haladnak, és a $C$ kilátónál **20 percet** pihennek.',
  question: 'Mennyi ideig tart a teljes túra a pihenővel együtt?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5.5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.2, 1],
          [8.8, 1],
          [5.8, 4.6]
        ],
        fill: '#dcfce7',
        stroke: '#15803d'
      },
      {
        kind: 'point',
        at: [1.2, 1],
        label: 'A',
        color: '#1d4ed8'
      },
      {
        kind: 'point',
        at: [8.8, 1],
        label: 'B',
        color: '#1d4ed8'
      },
      {
        kind: 'point',
        at: [5.8, 4.6],
        label: 'C (kilátó)',
        color: '#dc2626'
      },
      {
        kind: 'dim',
        from: [1.2, 1],
        to: [8.8, 1],
        text: '10 cm',
        offset: -0.45
      },
      {
        kind: 'dim',
        from: [8.8, 1],
        to: [5.8, 4.6],
        text: '6 cm',
        offset: -0.6
      },
      {
        kind: 'dim',
        from: [5.8, 4.6],
        to: [1.2, 1],
        text: '10 cm',
        offset: -0.6
      }
    ]
  },
  options: ['1 óra 30 perc', '1 óra 40 perc', '1 óra 50 perc', '2 óra 10 perc'],
  answer: '1 óra 50 perc',
  keywords: ['méretarány', 'sebesség', 'számolás idővel'],
  solution: `1. **Méretarány átváltása:** $1 : 25\\,000$ azt jelenti, hogy $1 \\text{ cm}$ a térképen $25\\,000 \\text{ cm} = 250 \\text{ m} = 0{,}25 \\text{ km}$ a valóságban.
2. **Emelkedő ($A \\to B \\to C$):**
   $(10 + 6) \\cdot 0{,}25 = 16 \\cdot 0{,}25 = 4 \\text{ km}$.
   Menetidő $4 \\text{ km/óra}$ sebességgel: $4 : 4 = 1 \\text{ óra} = 60 \\text{ perc}$.
3. **Lejtő ($C \\to A$):**
   $10 \\cdot 0{,}25 = 2{,}5 \\text{ km}$.
   Menetidő $5 \\text{ km/óra}$ sebességgel: $2{,}5 : 5 = 0{,}5 \\text{ óra} = 30 \\text{ perc}$.
4. **Teljes idő a pihenővel:**
   $60 + 30 + 20 = 110 \\text{ perc} = \\mathbf{1 \\text{ óra } 50 \\text{ perc.}}$

*Az 1 óra 30 perc a pihenőidő kifelejtése.*`
},
{
  id: 'G8-M-K-13',
  slotId: 'M-K-13',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.2',
  title: 'Családi költségvetés — drágulás hatása',
  difficulty: 5,
  scenario: 'A Kovács család havi nettó bevétele **600 000 Ft**, amelynek elosztását a kördiagram mutatja. A következő hónaptól a **Lakhatás és rezsi** kiadása **15%-kal**, az **Élelmiszer** kiadása **10%-kal** emelkedik, míg a bevétel és a többi kiadás változatlan marad. A többletköltséget a megtakarításból fedezik.',
  question: 'Hány forint marad havonta megtakarításra az emelkedés után?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Lakhatás, rezsi (35%)',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Élelmiszer (30%)',
        value: 30,
        color: '#16a34a'
      },
      {
        label: 'Közlekedés (15%)',
        value: 15,
        color: '#f59e0b'
      },
      {
        label: 'Egyéb (10%)',
        value: 10,
        color: '#8b5cf6'
      },
      {
        label: 'Megtakarítás (10%)',
        value: 10,
        color: '#06b6d4'
      }
    ]
  },
  options: ['10 500 Ft', '28 500 Ft', '42 000 Ft', '45 000 Ft'],
  answer: '10 500 Ft',
  keywords: ['kördiagram', 'százalékszámítás', 'költségvetés'],
  solution: `Számítsuk ki az érintett tételeket forintban:
- **Lakhatás és rezsi:** $600\\,000 \\cdot 0{,}35 = 210\\,000$ Ft.
  Ennek $+15\\%$-os növekedése: $210\\,000 \\cdot 0{,}15 = 31\\,500$ Ft.
- **Élelmiszer:** $600\\,000 \\cdot 0{,}30 = 180\\,000$ Ft.
  Ennek $+10\\%$-os növekedése: $180\\,000 \\cdot 0{,}10 = 18\\,000$ Ft.
- **Eredeti megtakarítás:** $600\\,000 \\cdot 0{,}10 = 60\\,000$ Ft.

Az összes többletköltség $31\\,500 + 18\\,000 = 49\\,500$ Ft, így a megmaradó megtakarítás:
$$60\\,000 - 49\\,500 = \\mathbf{10\\,500 \\text{ Ft.}}$$

*A 45 000 Ft akkor jönne ki, ha a megtakarítást csökkentenénk $15\\% + 10\\% = 25\\%$-kal ($60\\,000 \\cdot 0{,}75$).*`
},
{
  id: 'G8-M-K-14',
  slotId: 'M-K-14',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.1',
  title: 'Könyvesbolti klubkártya — mikor térül meg?',
  difficulty: 6,
  scenario: `Egy könyvesboltban kétféle kedvezmény közül választhatunk egy évre (a kettő nem vonható össze):
- **Klubkártya:** éves díja **3 600 Ft**, és **15% kedvezményt** ad minden könyv listaárából.
- **Diákigazolvány:** ingyenes, és **6% kedvezményt** ad minden könyv listaárából.`,
  question: 'Mekkora éves listaáras könyvvásárlásnál lesz a két megoldás teljes éves költsége (a kártyadíjat is beleszámítva) pontosan egyenlő?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Klubkártya',
        formula: '3 600 Ft + 85% listaár'
      },
      {
        label: 'Diákigazolvány',
        formula: '0 Ft + 94% listaár'
      }
    ]
  },
  options: ['24 000 Ft', '36 000 Ft', '40 000 Ft', '60 000 Ft'],
  answer: '40 000 Ft',
  keywords: ['százalékalap', 'költségösszehasonlítás', 'küszöbérték'],
  solution: `A klubkártya $15\\% - 6\\% = \\mathbf{9\\%}$-kal nagyobb kedvezményt ad a diákigazolványnál.

Akkor egyenlő a két megoldás összköltsége, ha ez a $9\\%$-os többletkedvezmény pontosan fedezi a $3600$ Ft-os kártyadíjat:
$$0{,}09 \\cdot x = 3600 \\implies x = 3600 : 0{,}09 = \\mathbf{40\\,000 \\text{ Ft.}}$$

Ellenőrzés:
- Klubkártyával: $3600 + 40\\,000 \\cdot 0{,}85 = 3600 + 34\\,000 = 37\\,600$ Ft.
- Diákigazolvánnyal: $40\\,000 \\cdot 0{,}94 = 37\\,600$ Ft.

*A 24 000 Ft ($3600 : 0{,}15$) a 6%-os diákkedvezmény figyelmen kívül hagyása; a 60 000 Ft ($3600 : 0{,}06$) a két százalék összekeverése.*`
},
{
  id: 'G8-M-K-15',
  slotId: 'M-K-15',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.5',
  title: 'Pogácsák dobozolása maradékkal',
  difficulty: 7,
  scenario: `Egy pékségben több mint **100**, de kevesebb mint **250** pogácsát sütöttek. A csomagoláskor észrevették, hogy:
- **6-osával** dobozolva **5** pogácsa marad,
- **8-asával** dobozolva **7** pogácsa marad,
- **9-esével** dobozolva **8** pogácsa marad.`,
  question: 'Melyik állítás **igaz biztosan** a megsütött pogácsák számára?',
  visual: {
    type: 'table',
    caption: 'Csomagolási próbák (100 < n < 250)',
    headers: ['Dobozméret', '6 db', '8 db', '9 db'],
    rows: [
      ['Maradék', '5 db', '7 db', '8 db']
    ]
  },
  options: [
    'A pogácsák száma egyértelműen 143.',
    'Ha 12-esével dobozolnák, biztosan 11 pogácsa maradna.',
    'A pogácsák száma biztosan osztható 5-tel.',
    'Ha 4-esével dobozolnák, biztosan 1 pogácsa maradna.'
  ],
  answer: 'Ha 12-esével dobozolnák, biztosan 11 pogácsa maradna.',
  keywords: ['maradékos osztás', 'lkkt', 'állítás értékelése'],
  solution: `Minden esetben pontosan **1 pogácsa hiányzik** egy teljes dobozhoz! Vagyis $n + 1$ osztható $6$-tal, $8$-cal és $9$-cel is.

Határozzuk meg a legkisebb közös többszöröst:
$$\\text{lkkt}(6, 8, 9) = 72.$$

Így $n + 1$ a $72$ többszöröse lehet. A $100 < n < 250$ tartományban két megoldás van:
- $n + 1 = 144 \\implies n = 143$,
- $n + 1 = 216 \\implies n = 215$.

Vizsgáljuk az állításokat:
- A) Hamis, mert $215$ is lehetséges.
- **B) Igaz:** mivel $72$ osztható $12$-vel, $n + 1$ mindenképp osztható $12$-vel, így $n$ $12$-vel osztva mindig **11** maradékot ad ($143 = 12 \\cdot 11 + 11$, $215 = 12 \\cdot 17 + 11$).
- C) Hamis, mert $143$ nem osztható $5$-tel.
- D) Hamis, mert $n + 1$ osztható $4$-gyel, így $n$ $4$-gyel osztva **3** maradékot ad.

*Sok diák megáll az első megoldásnál (143), és tévesen egyértelműnek gondolja.*`
},
{
  id: 'G8-M-K-16',
  slotId: 'M-K-16',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.2',
  title: 'Kamatos kamat vagy egyszerű kamat?',
  difficulty: 6,
  scenario: `Dóra **500 000 Ft**-ot köt le **2 évre**. Két bank ajánlata közül választhat:
- **Kék Bank:** évi **6% kamatos kamat** (az első év kamata hozzáadódik a tőkéhez, és a második évben az is kamatozik), kezelési költség nincs.
- **Zöld Bank:** évi **8% egyszerű kamat** (mindkét évben az eredeti 500 000 Ft 8%-át fizetik ki), de a 2 év végén egyszeri **12 000 Ft** kezelési költséget vonnak le.`,
  question: 'Melyik banknál kap kézhez több pénzt Dóra a 2 év végén, és mennyivel?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék Bank',
        formula: '6%/év kamatos kamat, 0 Ft díj'
      },
      {
        label: 'Zöld Bank',
        formula: '8%/év egyszerű kamat, −12 000 Ft díj'
      }
    ]
  },
  options: [
    '6 200 Ft-tal a Zöld Banknál',
    '8 000 Ft-tal a Zöld Banknál',
    '9 400 Ft-tal a Zöld Banknál',
    '5 800 Ft-tal a Kék Banknál'
  ],
  answer: '6 200 Ft-tal a Zöld Banknál',
  keywords: ['kamatos kamat', 'egyszerű kamat', 'százalékszámítás'],
  solution: `Számítsuk ki mindkét banknál a 2 év végén kapott összeget:

- **Kék Bank (kamatos kamat):**
  $$500\\,000 \\cdot 1{,}06^2 = 500\\,000 \\cdot 1{,}1236 = 561\\,800 \\text{ Ft.}$$
- **Zöld Bank (egyszerű kamat mínusz díj):**
  Éves kamat: $500\\,000 \\cdot 0{,}08 = 40\\,000$ Ft.
  Két év után: $500\\,000 + 2 \\cdot 40\\,000 - 12\\,000 = 568\\,000$ Ft.

Különbség: $568\\,000 - 561\\,800 = \\mathbf{6\\,200 \\text{ Ft}}$ a **Zöld Bank** javára.

*A 8 000 Ft akkor jön ki, ha a Kék Bankot is egyszerű kamattal számoljuk ($560\\,000$ Ft); a 9 400 Ft pedig ha a Zöld Bankot tévesen kamatos kamattal ($571\\,200$ Ft).*`
},
{
  id: 'G8-M-K-17',
  slotId: 'M-K-17',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.2',
  title: 'Csillagászati jelenségek együttállása',
  difficulty: 5,
  scenario: `Három periodikus csillagászati jelenség **2024-ben** egyszerre volt megfigyelhető:
- az **A üstökös** minden **6. évben**,
- a **B meteorraj csúcspontja** minden **8. évben**,
- a **C bolygóegyüttállás** minden **10. évben** tér vissza.`,
  question: 'Melyik évben jelentkezik legközelebb **mindhárom** jelenség egyszerre, és 2024 és az az év **között** (a két végpontot nem számítva) hány olyan év van, amikor az **A és B** egyszerre látható?',
  visual: {
    type: 'timelineYears',
    start: 2024,
    end: 2040,
    series: [
      {
        label: 'A (6 év)',
        step: 6,
        color: '#2563eb'
      },
      {
        label: 'B (8 év)',
        step: 8,
        color: '#16a34a'
      },
      {
        label: 'C (10 év)',
        step: 10,
        color: '#f59e0b'
      }
    ]
  },
  options: [
    '2084-ben, és közben 2 alkalommal',
    '2144-ben, és közben 4 alkalommal',
    '2144-ben, és közben 5 alkalommal',
    '2264-ben, és közben 9 alkalommal'
  ],
  answer: '2144-ben, és közben 4 alkalommal',
  keywords: ['lkkt', 'periodicitás', 'intervallum'],
  solution: `1. **Mindhárom együtt:**
   $$\\text{lkkt}(6, 8, 10) = 120 \\text{ év.}$$
   Legközelebb: $2024 + 120 = \\mathbf{2144}$.
2. **A és B együtt:**
   $$\\text{lkkt}(6, 8) = 24 \\text{ év.}$$
   A $2024$ és $2144$ közötti évek (a végpontok nélkül):
   $2048,\\ 2072,\\ 2096,\\ 2120$ — ez pontosan **4 alkalom** ($120 : 24 - 1 = 4$).

*Az 5 alkalom a 2144-es (vagy 2024-es) végpont beleszámításából adódik; a 2084 a hibás $\\text{lkkt} = 60$ következménye (60 nem osztható 8-cal).*`
},
{
  id: 'G8-M-K-18',
  slotId: 'M-K-18',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.2',
  title: 'Jótékonysági ajándékcsomagok',
  difficulty: 5,
  scenario: 'Egy iskolai jótékonysági vásárra **84 db** csokoládét, **126 db** narancsot és **168 db** müzliszeletet adományoztak. A diákok a lehető **legtöbb egyforma** ajándékcsomagot állítják össze úgy, hogy egyetlen darab se maradjon ki. Minden csomagot **1 500 Ft**-ért adnak el, de a díszcsomagolás költsége csomagonként **180 Ft**.',
  question: 'Hány forint tiszta bevétel (haszon) gyűlik össze, ha az összes csomagot eladják?',
  visual: {
    type: 'table',
    caption: 'Adományozott termékek',
    headers: ['Termék', 'Csokoládé', 'Narancs', 'Müzliszelet'],
    rows: [
      ['Darabszám', '84 db', '126 db', '168 db']
    ]
  },
  options: ['18 480 Ft', '27 720 Ft', '55 440 Ft', '63 000 Ft'],
  answer: '55 440 Ft',
  keywords: ['lnko', 'költségszámítás', 'bevétel'],
  solution: `1. **Legtöbb egyforma csomag száma:**
   $$84 = 2 \\cdot 42, \\quad 126 = 3 \\cdot 42, \\quad 168 = 4 \\cdot 42.$$
   Mivel $\\text{lnko}(2, 3, 4) = 1$, ezért $\\text{lnko}(84, 126, 168) = \\mathbf{42}$ csomag készíthető.
2. **Tiszta bevétel csomagonként:**
   $$1500 - 180 = 1320 \\text{ Ft.}$$
3. **Összes tiszta bevétel:**
   $$42 \\cdot 1320 = \\mathbf{55\\,440 \\text{ Ft.}}$$

*A 63 000 Ft a csomagolási költség levonásának elmulasztása ($42 \\cdot 1500$); a 27 720 Ft a 21 csomagos, nem maximális felosztás eredménye.*`
},
{
  id: 'G8-M-K-19',
  slotId: 'M-K-19',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.2',
  thinkingSub: '3.2',
  title: 'Közös adás a diákrádióban',
  difficulty: 6,
  scenario: `Egy iskolarádió stúdiójában három műsorvezető ügyel egy nap:
- **Lili:** 08:35-től 14:10-ig,
- **Máté:** 10:50-től 16:25-ig,
- **Nóri:** 12:15-től 18:00-ig.

Hármas beszélgetős műsort csak akkor tudnak sugározni, amikor **mindhárman** a stúdióban vannak. A stúdióban azonban **13:00-tól 13:20-ig** technikai karbantartás miatt szünetel az adás.`,
  question: 'Legfeljebb hány percig tudnak hárman együtt élő adást tartani ezen a napon?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '08:35–14:10',
        label: 'Lili a stúdióban',
        color: '#2563eb'
      },
      {
        t: '10:50–16:25',
        label: 'Máté a stúdióban',
        color: '#16a34a'
      },
      {
        t: '12:15–18:00',
        label: 'Nóri a stúdióban',
        color: '#8b5cf6'
      },
      {
        t: '13:00–13:20',
        label: 'Technikai karbantartás (nincs adás)',
        color: '#ef4444',
        highlight: true
      }
    ]
  },
  options: ['95 perc', '105 perc', '115 perc', '135 perc'],
  answer: '95 perc',
  keywords: ['időintervallum', 'metszet', 'számolás idővel'],
  solution: `1. **Mikor van bent mindhárom műsorvezető?**
   - Legkésőbbi érkezés: $12:15$ (Nóri).
   - Legkorábbi távozás: $14:10$ (Lili).
   A közös jelenlét tehát **$12:15$-től $14:10$-ig** tart.
2. **A közös időtartam hossza:**
   $12:15 \\to 14:15$ pontosan $2$ óra ($120$ perc), ebből $5$ perccel kevesebb: $115$ perc.
3. **Karbantartás levonása:**
   A $13:00$–$13:20$ ($20$ perc) teljes egészében beleesik a közös időbe:
   $$115 - 20 = \\mathbf{95 \\text{ perc.}}$$

*A 115 perc a karbantartás kifelejtése; a 105 perc pedig a $14:10 - 12:15$ hibás kivonásából ($2$ óra $5$ perc $= 125$ perc, mínusz $20$) ered.*`
},
{
  id: 'G8-M-K-20',
  slotId: 'M-K-20',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.2',
  title: 'Falfesték keverése két réteghez',
  difficulty: 5,
  scenario: 'Egy szoba falához a világoskék festéket három összetevőből keverik **1 : 3 : 2** arányban (kék pigment : fehér alapozó : víz). Egy liter kész festékkeverék **6 m²** falfelület egyszeri lefestésére elegendő. Egy **54 m²**-es falfelületet **két rétegben** kell lefesteni.',
  question: 'Hány liter fehér alapozóra van szükség a teljes munkához?',
  visual: {
    type: 'recipe',
    servingsOriginal: 1,
    ingredients: [
      {
        name: 'Kék pigment',
        amount: 1,
        unit: 'rész'
      },
      {
        name: 'Fehér alapozó',
        amount: 3,
        unit: 'rész'
      },
      {
        name: 'Víz',
        amount: 2,
        unit: 'rész'
      }
    ],
    highlight: 'Fehér alapozó'
  },
  options: ['4,5 liter', '6 liter', '9 liter', '10,8 liter'],
  answer: '9 liter',
  keywords: ['arányszámítás', 'arányos osztás', 'terület'],
  solution: `1. **Kétszer festendő felület:**
   $$54 \\cdot 2 = 108 \\text{ m}^2.$$
2. **Szükséges festékkeverék:**
   $$108 : 6 = 18 \\text{ liter.}$$
3. **Arányos osztás ($1 : 3 : 2$):**
   Összesen $1 + 3 + 2 = 6$ rész, tehát $1$ rész $= 18 : 6 = 3$ liter.
   A fehér alapozó $3$ rész:
   $$3 \\cdot 3 = \\mathbf{9 \\text{ liter.}}$$

*A 4,5 liter csak egyetlen réteggel számol; a 6 liter a víz mennyisége (2 rész); a 10,8 liter pedig 5 részre osztásból adódik.*`
},
{
  id: 'G8-M-K-21',
  slotId: 'M-K-21',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.4',
  thinkingSub: '3.6',
  title: 'Két nyomtató eltolt indulással',
  difficulty: 7,
  scenario: 'Az iskolaújság teljes példányszámát az új, gyorsabb nyomtató egyedül **3 óra**, a régebbi nyomtató egyedül **6 óra** alatt nyomtatja ki. Reggel **08:00-kor** csak a régebbi nyomtatót indítják el, majd **09:00-kor** bekapcsolják mellé az új nyomtatót is, és onnantól együtt dolgoznak a munka végéig.',
  question: 'Hány óra hány perckor készül el a teljes példányszám?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Régebbi nyomtató',
        formula: 'Egyedül 6 óra (indul: 08:00)'
      },
      {
        label: 'Új nyomtató',
        formula: 'Egyedül 3 óra (indul: 09:00)'
      }
    ]
  },
  options: ['10:00', '10:20', '10:40', '11:00'],
  answer: '10:40',
  keywords: ['közös munka', 'törtek', 'számolás idővel'],
  solution: `1. **08:00 és 09:00 között** a régebbi nyomtató 1 óra alatt a munka $\\frac{1}{6}$ részét végzi el.
   Hátravan a munka $1 - \\frac{1}{6} = \\frac{5}{6}$ része.
2. **09:00-tól együtt dolgoznak:** 1 óra alatt elvégzik a munka
   $$\\frac{1}{6} + \\frac{1}{3} = \\frac{3}{6} = \\frac{1}{2} \\text{ részét.}$$
3. **A maradék $\\frac{5}{6}$ részhez szükséges idő:**
   $$\\frac{5}{6} : \\frac{1}{2} = \\frac{5}{3} \\text{ óra} = 1 \\text{ óra } 40 \\text{ perc.}$$
4. **Befejezés időpontja:**
   $$09:00 + 1 \\text{ ó } 40 \\text{ p} = \\mathbf{10:40}.$$

*A 10:00 akkor adódna, ha mindkét gép 08:00-kor indult volna (2 óra közös munka); a 11:00 pedig ha elfelejtjük levonni az első órában már elvégzett $\\frac{1}{6}$ munkát.*`
},
{
  id: 'G8-M-K-22',
  slotId: 'M-K-22',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Repülőút időzónákon át',
  difficulty: 6,
  scenario: 'Egy repülőgép Budapestről (**UTC+1**) helyi idő szerint **10:25-kor** indul Londonba (**UTC+0**), a repülési idő **2 óra 35 perc**. Londonban **1 óra 50 perc** átszállási idő után indul tovább a járat New Yorkba (**UTC−5**), ahová **7 óra 40 perc** repülés után érkezik meg.',
  question: 'Hány óra van **New York-i helyi idő szerint**, amikor a gép leszáll?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '10:25',
        label: 'Indulás Budapest (UTC+1) — repülés 2 ó 35 p',
        color: '#2563eb'
      },
      {
        t: 'London',
        label: 'UTC+0 — átszállás 1 ó 50 p',
        color: '#f59e0b'
      },
      {
        t: 'New York',
        label: 'UTC−5 — repülés 7 ó 40 p',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['15:30', '16:30', '17:30', '22:30'],
  answer: '16:30',
  keywords: ['időzóna', 'számolás idővel'],
  solution: `1. **Összes eltelt idő az utazás alatt:**
   $$2 \\text{ ó } 35 \\text{ p} + 1 \\text{ ó } 50 \\text{ p} + 7 \\text{ ó } 40 \\text{ p} = 11 \\text{ ó } 65 \\text{ p} = 12 \\text{ ó } 05 \\text{ p.}$$
2. **Érkezés budapesti (UTC+1) idő szerint:**
   $$10:25 + 12 \\text{ ó } 05 \\text{ p} = 22:30.$$
3. **Átszámítás New York-i (UTC−5) időre:**
   A két város között $(+1) - (-5) = 6$ óra az időeltolódás (New Yorkban 6 órával kevesebb van):
   $$22:30 - 6 \\text{ óra} = \\mathbf{16:30}.$$

*A 17:30 csak 5 órát von le (UTC+0-hoz képest); a 15:30 duplán számolja a londoni 1 órát; a 22:30 pedig az időeltolódás nélküli budapesti idő.*`
},
{
  id: 'G8-M-K-23',
  slotId: 'M-K-23',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.1',
  thinkingSub: '3.5',
  title: 'Hűtőház meghibásodása',
  difficulty: 5,
  scenario: 'Egy hűtőház hőmérséklete reggel **−14 °C**. Műszaki hiba miatt **4 órán át** óránként **2,5 °C-kal** melegszik a terem. Ezután bekapcsolják a tartalék hűtőt, amely **3 órán át** óránként **3,5 °C-kal** hűti vissza. A tárolt áru megromlik, ha a hőmérséklet bármikor **−5 °C fölé** emelkedik.',
  question: 'Melyik állítás **igaz** a folyamatról?',
  visual: {
    type: 'numberLine',
    min: -16,
    max: 0,
    divisions: 16,
    labelEvery: 2,
    points: [
      {
        x: -14,
        label: 'Reggel (−14 °C)'
      },
      {
        x: -5,
        label: 'Határ (−5 °C)'
      }
    ]
  },
  options: [
    'Az áru nem romlott meg, mert a folyamat végén −14,5 °C lett a teremben.',
    'Az áru megromlott, bár a folyamat végén hidegebb lett, mint reggel.',
    'Az áru nem romlott meg, mert a legmagasabb hőmérséklet −4 °C volt, ami kisebb, mint −5 °C.',
    'Az áru megromlott, és a folyamat végén is melegebb maradt, mint reggel.'
  ],
  answer: 'Az áru megromlott, bár a folyamat végén hidegebb lett, mint reggel.',
  keywords: ['negatív számok', 'számegyenes', 'állítás értékelése'],
  solution: `1. **4 óra melegedés után (legmagasabb hőmérséklet):**
   $$-14 + 4 \\cdot 2{,}5 = -14 + 10 = -4 \\text{ °C.}$$
   Mivel $-4 > -5$, a hőmérséklet **−5 °C fölé** emelkedett, tehát az áru **megromlott**.
2. **3 óra visszahűtés után (véghőmérséklet):**
   $$-4 - 3 \\cdot 3{,}5 = -4 - 10{,}5 = -14{,}5 \\text{ °C.}$$
   Mivel $-14{,}5 < -14$, a folyamat végén **hidegebb** lett, mint reggel.

Tehát a második állítás igaz.

*A harmadik opció klasszikus negatív számokkal kapcsolatos csapda: a számegyenesen a $-4$ jobbra van a $-5$-től, tehát $-4 > -5$.*`
},
{
  id: 'G8-M-K-24',
  slotId: 'M-K-24',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.6',
  thinkingSub: '3.2',
  title: 'Megállási távolság nedves úton',
  difficulty: 6,
  scenario: 'Egy személyautó megállási távolsága (méterben) a reakcióút és a fékút összege (lásd a képleteket). Nedves úton a fékút a száraz úti érték **1,5-szerese**, a reakcióút viszont változatlan. Egy autós **70 km/óra** sebességgel halad **nedves úton**, és **70 méterrel** maga előtt akadályt észlel.',
  question: 'Meg tud-e állni az akadály előtt, és hány méterrel előtte (vagy mennyivel csúszna túl)?',
  visual: {
    type: 'formula',
    formula: 's_r = 0,28 · v   |   s_f(száraz) = v² / 140',
    variables: [
      {
        name: 'v',
        desc: 'sebesség (km/óra)'
      },
      {
        name: 's_r',
        desc: 'reakcióút (m)'
      },
      {
        name: 's_f',
        desc: 'fékút száraz úton (m); nedves úton 1,5-szerese'
      }
    ]
  },
  options: [
    'Igen, 15,4 m-rel az akadály előtt megállna',
    'Igen, 17,5 m-rel az akadály előtt megállna',
    'Nem, 2,1 m-rel túlcsúszna',
    'Nem, 11,9 m-rel túlcsúszna'
  ],
  answer: 'Nem, 2,1 m-rel túlcsúszna',
  keywords: ['képlet behelyettesítés', 'megállási távolság', 'tizedes törtek'],
  solution: `Helyettesítsük be $v = 70$-et:
1. **Reakcióút:**
   $$s_r = 0{,}28 \\cdot 70 = 19{,}6 \\text{ m.}$$
2. **Fékút száraz úton:**
   $$s_{f,\\text{száraz}} = \\frac{70^2}{140} = \\frac{4900}{140} = 35 \\text{ m.}$$
3. **Fékút nedves úton:**
   $$s_{f,\\text{nedves}} = 35 \\cdot 1{,}5 = 52{,}5 \\text{ m.}$$
4. **Teljes megállási távolság:**
   $$19{,}6 + 52{,}5 = 72{,}1 \\text{ m.}$$

Mivel $72{,}1 - 70 = \\mathbf{2{,}1 \\text{ m}}$, az autó nem tud megállni, **2,1 m-rel túlcsúszna**.

*A 15,4 m a száraz fékúttal számol; a 17,5 m kihagyja a reakcióutat; a 11,9 m pedig a reakcióutat is hibásan megszorozza 1,5-tel.*`
},
{
  id: 'G8-M-K-25',
  slotId: 'M-K-25',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Esővízgyűjtő tartály a záporban',
  difficulty: 6,
  scenario: 'Egy henger alakú kerti esővízgyűjtő tartály belső **átmérője 1 m**, **magassága 1,2 m**, és jelenleg **30 cm** magasan áll benne a víz. Egy zápor során a tartályba vezetett **25 m²**-es tetőről minden négyzetméterre **30 liter** esővíz esik ($\\pi \\approx 3{,}14$).',
  question: 'Megtelik-e a tartály a zápor végére, és hány liter hely marad benne (vagy hány liter folyik túl)?',
  visual: {
    type: 'cylinder',
    dLabel: 'd = 1 m',
    hLabel: '1,2 m',
    label: 'Jelenlegi vízszint: 30 cm'
  },
  options: [
    'Nem telik meg, 162 liter hely marad',
    'Nem telik meg, 192 liter hely marad',
    'Nem telik meg, 2 076 liter hely marad',
    'Megtelik, 43,5 liter folyik túl'
  ],
  answer: 'Megtelik, 43,5 liter folyik túl',
  keywords: ['henger térfogata', 'mértékegység-átváltás', 'összehasonlítás'],
  solution: `1. **Tartály sugara és szabad magassága:**
   $r = 1 : 2 = 0{,}5 \\text{ m}$,
   $h_{\\text{szabad}} = 1{,}2 - 0{,}3 = 0{,}9 \\text{ m}$.
2. **Szabad térfogat (literben):**
   $$V_{\\text{szabad}} = \\pi \\cdot r^2 \\cdot h_{\\text{szabad}} \\approx 3{,}14 \\cdot 0{,}5^2 \\cdot 0{,}9 = 3{,}14 \\cdot 0{,}25 \\cdot 0{,}9 = 0{,}7065 \\text{ m}^3 = 706{,}5 \\text{ liter.}$$
3. **A tetőről beérkező esővíz:**
   $$25 \\cdot 30 = 750 \\text{ liter.}$$
4. **Összehasonlítás:**
   $$750 - 706{,}5 = \\mathbf{43{,}5 \\text{ liter}}$$
   víz folyik túl, tehát a tartály **megtelik**.

*A 192 liter a meglévő 30 cm víz elhagyásából ($942 - 750$), a 2 076 liter pedig az átmérő és a sugár összekeveréséből ($r = 1$ m) adódik.*`
},
{
  id: 'G8-M-K-26',
  slotId: 'M-K-26',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.2',
  title: 'Sós fürdőoldat keverése',
  difficulty: 6,
  scenario: 'Egy gyógyfürdő laboratóriumában két különböző töménységű sóoldatot öntenek össze, majd tiszta vízzel hígítják a keveréket. A felhasznált mennyiségeket a táblázat mutatja.',
  question: 'Hány tömegszázalékos lesz az elkészült sóoldat?',
  visual: {
    type: 'table',
    caption: 'A keverék összetevői',
    headers: ['Összetevő', 'Tömeg (kg)', 'Sókoncentráció'],
    rows: [
      ['1. sóoldat', '15', '8%'],
      ['2. sóoldat', '25', '16%'],
      ['Tiszta víz', '10', '0%']
    ]
  },
  options: ['8%', '10,4%', '12%', '13%'],
  answer: '10,4%',
  keywords: ['keverés', 'százalékszámítás', 'arány'],
  solution: `**Oldott só tömege:**
- az 1. oldatban: $15 \\cdot 0{,}08 = 1{,}2\\text{ kg}$,
- a 2. oldatban: $25 \\cdot 0{,}16 = 4{,}0\\text{ kg}$,
- a tiszta vízben: $0\\text{ kg}$.

Összes só: $1{,}2 + 4{,}0 = 5{,}2\\text{ kg}$.

**A keverék össztömege:** $15 + 25 + 10 = 50\\text{ kg}$.

**Koncentráció:** $\\dfrac{5{,}2}{50} = 0{,}104 = \\mathbf{10{,}4\\%}$.

*A 13% akkor jön ki, ha elfelejtjük hozzáadni a 10 kg tiszta vizet ($5{,}2 : 40$); a 12% és a 8% pedig a százalékok egyszerű átlagolása.*`
},
{
  id: 'G8-M-K-27',
  slotId: 'M-K-27',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Kerti kőpillérek — hány raklap tégla kell?',
  difficulty: 6,
  scenario: 'Gáborék kertkapujához **két** egyforma, **2,4 m** magas, belül üreges téglapillért építenek. Az ábra mutatja egy sor felülnézetét (**6 darab** azonos dísztégla) és az első négy sor oldalnézetét. Egy tégla **7,5 cm** magas (a habarcs vastagságát elhanyagoljuk). Egy raklapon **120 darab** tégla van, és a raklapok nem bonthatók meg.',
  question: 'Legalább hány raklap dísztéglát kell megvásárolni a két pillérhez együtt?',
  visual: {
    type: 'figure',
    width: 11,
    height: 5.4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.8, 3.6],
          [2.3, 3.6],
          [2.3, 4.3],
          [0.8, 4.3]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [2.3, 3.6],
          [3.8, 3.6],
          [3.8, 4.3],
          [2.3, 4.3]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [0.8, 1.4],
          [2.3, 1.4],
          [2.3, 2.1],
          [0.8, 2.1]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [2.3, 1.4],
          [3.8, 1.4],
          [3.8, 2.1],
          [2.3, 2.1]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [0.8, 2.1],
          [1.5, 2.1],
          [1.5, 3.6],
          [0.8, 3.6]
        ],
        fill: '#fdba74',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [3.1, 2.1],
          [3.8, 2.1],
          [3.8, 3.6],
          [3.1, 3.6]
        ],
        fill: '#fdba74',
        stroke: '#9a3412'
      },
      {
        kind: 'text',
        at: [2.3, 0.7],
        text: 'Egy sor felülnézete (6 db)',
        size: 12
      },
      {
        kind: 'polygon',
        points: [
          [6.2, 1.4],
          [8.8, 1.4],
          [8.8, 2.1],
          [6.2, 2.1]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [6.2, 2.1],
          [8.8, 2.1],
          [8.8, 2.8],
          [6.2, 2.8]
        ],
        fill: '#fdba74',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [6.2, 2.8],
          [8.8, 2.8],
          [8.8, 3.5],
          [6.2, 3.5]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      },
      {
        kind: 'polygon',
        points: [
          [6.2, 3.5],
          [8.8, 3.5],
          [8.8, 4.2],
          [6.2, 4.2]
        ],
        fill: '#fdba74',
        stroke: '#9a3412'
      },
      {
        kind: 'line',
        from: [7.5, 1.4],
        to: [7.5, 2.1],
        color: '#9a3412',
        width: 1.5
      },
      {
        kind: 'line',
        from: [7.5, 2.8],
        to: [7.5, 3.5],
        color: '#9a3412',
        width: 1.5
      },
      {
        kind: 'dim',
        from: [8.8, 1.4],
        to: [8.8, 2.1],
        text: '7,5 cm',
        offset: -0.9
      },
      {
        kind: 'text',
        at: [7.5, 4.7],
        text: 'Teljes magasság: 2,4 m',
        size: 12,
        color: '#1e40af'
      },
      {
        kind: 'text',
        at: [7.5, 0.7],
        text: 'Első 4 sor oldalnézete',
        size: 12
      }
    ]
  },
  options: ['2 raklap', '3 raklap', '4 raklap', '5 raklap'],
  answer: '4 raklap',
  keywords: ['raklap', 'felfelé kerekítés', 'mértékegység-átváltás'],
  solution: `**Mértékegység-átváltás:** $2{,}4\\text{ m} = 240\\text{ cm}$.

**Sorok száma egy pillérben:** $240 : 7{,}5 = 32\\text{ sor}$.

**Szükséges téglák száma:**
- egy pillérhez: $32 \\cdot 6 = 192\\text{ db}$,
- két pillérhez: $2 \\cdot 192 = 384\\text{ db}$.

**Raklapok száma:** $384 : 120 = 3{,}2$. Mivel a raklap nem bontható meg, felfelé kell kerekíteni: **4 raklap** szükséges.

*A 3 raklap lefelé kerekítés (csak 360 tégla lenne, ami nem elég); a 2 raklap akkor adódik, ha csak egyetlen pillérrel számolunk ($192 : 120 = 1{,}6 \\to 2$).*`
},
{
  id: 'G8-M-K-28',
  slotId: 'M-K-28',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.2',
  title: 'Dupla akció a sportszerboltban',
  difficulty: 6,
  scenario: 'Egy túrakerékpár eredeti ára **180 000 Ft**. Tavasszal **15%-kal megemelték**, majd ősszel a megemelt árból **20% kedvezményt** adtak. A vevő a pénztárnál még egy **5%-os** törzsvásárlói kupont is beválthat a már leárazott árból.',
  question: 'Hány forintot fizet végül a vevő a kerékpárért?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. Tavaszi áremelés',
        formula: '180 000 Ft + 15%'
      },
      {
        label: '2. Őszi leárazás',
        formula: 'emelt ár − 20%'
      },
      {
        label: '3. Törzsvásárlói kupon',
        formula: 'leárazott ár − 5%'
      }
    ]
  },
  options: ['155 250 Ft', '157 320 Ft', '162 000 Ft', '165 600 Ft'],
  answer: '157 320 Ft',
  keywords: ['százalékszámítás', 'több lépés', 'árengedmény'],
  solution: `A százalékos változások mindig az előző árra vonatkoznak, ezért a szorzótényezőket összeszorozzuk:

1. Tavaszi ár (+15%): $180\\,000 \\cdot 1{,}15 = 207\\,000\\text{ Ft}$.
2. Őszi ár (−20%): $207\\,000 \\cdot 0{,}80 = 165\\,600\\text{ Ft}$.
3. Kuponnal (−5%): $165\\,600 \\cdot 0{,}95 = \\mathbf{157\\,320\\text{ Ft}}$.

*A 162 000 Ft akkor jön ki, ha egyszerűen összeadjuk a százalékokat ($+15\\% - 20\\% - 5\\% = -10\\%$); a 165 600 Ft-nál kimaradt a kupon; a 155 250 Ft pedig a 20%-ot és az 5%-ot összevonta 25%-nak ($207\\,000 \\cdot 0{,}75$).*`
},
{
  id: 'G8-M-K-29',
  slotId: 'M-K-29',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.2',
  title: 'Uszodabérlet vagy napijegy?',
  difficulty: 5,
  scenario: 'Ádám a hónapban pontosan **17 alkalommal** szeretne elmenni az uszodába. A táblázatban látható jegy- és bérlettípusok közül választhat. A 10 alkalmas bérlet tulajdonosai a 10 alkalom lejárta után kedvezményes, **1 100 Ft-os** kiegészítő jegyet válthatnak.',
  question: 'Melyik a legolcsóbb megoldás Ádámnak a 17 alkalomra, és mennyibe kerül összesen?',
  visual: {
    type: 'table',
    caption: 'Uszodai díjszabás',
    headers: ['Jegytípus', 'Ár', 'Megjegyzés'],
    rows: [
      ['Napijegy', '1 400 Ft', '1 belépésre'],
      ['10 alkalmas bérlet', '11 500 Ft', 'Utána kiegészítő jegy: 1 100 Ft/alk.'],
      ['Havi korlátlan bérlet', '19 800 Ft', 'Bármennyi belépésre']
    ]
  },
  options: [
    '10 alkalmas bérlet + 7 kiegészítő jegy (19 200 Ft)',
    'Havi korlátlan bérlet (19 800 Ft)',
    '10 alkalmas bérlet + 7 napijegy (21 300 Ft)',
    'Két darab 10 alkalmas bérlet (23 000 Ft)'
  ],
  answer: '10 alkalmas bérlet + 7 kiegészítő jegy (19 200 Ft)',
  keywords: ['összehasonlítás', 'optimalizálás', 'költségszámítás'],
  solution: `Számoljuk ki az egyes lehetőségek költségét 17 alkalomra:

- **Csak napijegy:** $17 \\cdot 1\\,400 = 23\\,800\\text{ Ft}$.
- **Két 10 alkalmas bérlet:** $2 \\cdot 11\\,500 = 23\\,000\\text{ Ft}$.
- **Havi korlátlan bérlet:** $19\\,800\\text{ Ft}$.
- **10 alkalmas bérlet + 7 kiegészítő jegy:** $11\\,500 + 7 \\cdot 1\\,100 = 11\\,500 + 7\\,700 = \\mathbf{19\\,200\\text{ Ft}}$.

Tehát a **10 alkalmas bérlet + 7 kiegészítő jegy** a legolcsóbb, 600 Ft-tal kedvezőbb a havi bérletnél is.

*A 21 300 Ft akkor adódik, ha a további 7 alkalomra a teljes árú 1 400 Ft-os napijegyet számoljuk.*`
},
{
  id: 'G8-M-K-30',
  slotId: 'M-K-30',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.1',
  thinkingSub: '3.1',
  title: 'Kilátótornyok — melyik oszlop hiányzik?',
  difficulty: 5,
  scenario: 'Négy híres kilátó- és adótorony magassága: **Sas-torony: 296 m**, **Duna-torony: 264 m**, **Kőszikla-torony: 252 m**, **Bérc-torony: 232 m**. Az alábbi oszlopdiagram ezen négy torony közül **hármat** ábrázol (nevek nélkül). A függőleges skála **200 m-től 300 m-ig** tart, egyenlő beosztásokkal.',
  question: 'Melyik toronyhoz tartozó oszlop HIÁNYZIK a diagramról?',
  visual: {
    type: 'figure',
    width: 11,
    height: 6.4,
    shapes: [
      {
        kind: 'line',
        from: [1.8, 1.8],
        to: [10.2, 1.8],
        color: '#cbd5e1',
        dashed: true,
        width: 1.2
      },
      {
        kind: 'line',
        from: [1.8, 2.8],
        to: [10.2, 2.8],
        color: '#cbd5e1',
        dashed: true,
        width: 1.2
      },
      {
        kind: 'line',
        from: [1.8, 3.8],
        to: [10.2, 3.8],
        color: '#cbd5e1',
        dashed: true,
        width: 1.2
      },
      {
        kind: 'line',
        from: [1.8, 4.8],
        to: [10.2, 4.8],
        color: '#cbd5e1',
        dashed: true,
        width: 1.2
      },
      {
        kind: 'line',
        from: [1.8, 5.8],
        to: [10.2, 5.8],
        color: '#cbd5e1',
        dashed: true,
        width: 1.2
      },
      {
        kind: 'line',
        from: [1.8, 0.8],
        to: [10.2, 0.8],
        color: '#334155',
        width: 2
      },
      {
        kind: 'line',
        from: [1.8, 0.8],
        to: [1.8, 6],
        color: '#334155',
        width: 2
      },
      {
        kind: 'text',
        at: [1, 0.8],
        text: '200 m',
        size: 12
      },
      {
        kind: 'text',
        at: [1, 5.8],
        text: '300 m',
        size: 12
      },
      {
        kind: 'polygon',
        points: [
          [2.7, 0.8],
          [4.3, 0.8],
          [4.3, 5.6],
          [2.7, 5.6]
        ],
        fill: '#3b82f6',
        stroke: '#1e3a8a'
      },
      {
        kind: 'polygon',
        points: [
          [5.2, 0.8],
          [6.8, 0.8],
          [6.8, 4],
          [5.2, 4]
        ],
        fill: '#3b82f6',
        stroke: '#1e3a8a'
      },
      {
        kind: 'polygon',
        points: [
          [7.7, 0.8],
          [9.3, 0.8],
          [9.3, 2.4],
          [7.7, 2.4]
        ],
        fill: '#3b82f6',
        stroke: '#1e3a8a'
      },
      {
        kind: 'text',
        at: [3.5, 0.4],
        text: '1.',
        size: 12
      },
      {
        kind: 'text',
        at: [6, 0.4],
        text: '2.',
        size: 12
      },
      {
        kind: 'text',
        at: [8.5, 0.4],
        text: '3.',
        size: 12
      }
    ]
  },
  options: ['Sas-torony', 'Duna-torony', 'Kőszikla-torony', 'Bérc-torony'],
  answer: 'Kőszikla-torony',
  keywords: ['skála', 'oszlopdiagram', 'csonkolt tengely'],
  solution: `A 200 m és 300 m közötti tartomány **5 egyenlő részre** van osztva, így egy rácsköz:
$$(300 - 200) : 5 = 20\\text{ m}.$$

A vízszintes rácsvonalak tehát alulról felfelé: $220$, $240$, $260$, $280$, $300\\text{ m}$.

Olvassuk le a három oszlopot:
1. oszlop: majdnem $300\\text{ m}$ → **Sas-torony** ($296\\text{ m}$).
2. oszlop: egyértelműen a $260\\text{ m}$-es vonal **fölött** van → **Duna-torony** ($264\\text{ m}$).
3. oszlop: $220$ és $240\\text{ m}$ között → **Bérc-torony** ($232\\text{ m}$).

A **Kőszikla-torony** ($252\\text{ m}$, amely a $260\\text{ m}$-es vonal alatt lenne) tehát **hiányzik**.`
},
{
  id: 'G8-M-K-31',
  slotId: 'M-K-31',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.2',
  title: 'Három kompjárat közös indulása',
  difficulty: 6,
  scenario: 'Egy kikötőből reggel **7:00-kor** egyszerre indul három kompjárat: az **A** komp **18 percenként**, a **B** komp **24 percenként**, a **C** komp pedig **36 percenként**. Délelőtt **11:00 és 12:30 között** karbantartás miatt minden járat szünetel, majd **12:30-kor** mindhárom komp ismét egyszerre indul újra.',
  question: 'Hány óra hány perckor indul el mindhárom komp utoljára egyszerre 17:00 előtt?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '07:00',
        label: 'A (18 p), B (24 p), C (36 p) közös indulása',
        color: '#2563eb'
      },
      {
        t: '11:00',
        label: 'Karbantartási szünet kezdete',
        color: '#f59e0b',
        highlight: true
      },
      {
        t: '12:30',
        label: 'Közös újraindulás a szünet után',
        color: '#16a34a'
      },
      {
        t: '17:00',
        label: 'Kérdezett időhatár vége',
        color: '#64748b'
      }
    ]
  },
  options: ['16:06', '16:30', '16:36', '16:42'],
  answer: '16:06',
  keywords: ['legkisebb közös többszörös', 'időszámítás', 'periodicitás'],
  solution: `A három komp egyszerre mindig az időközeik legkisebb közös többszöröse múlva indul:
$$18 = 2 \\cdot 3^2, \\quad 24 = 2^3 \\cdot 3, \\quad 36 = 2^2 \\cdot 3^2$$
$$\\text{lkkt}(18; 24; 36) = 2^3 \\cdot 3^2 = 72\\text{ perc} = 1\\text{ óra } 12\\text{ perc}.$$

A karbantartás után **12:30-kor** indulnak újra együtt, így a délutáni közös indulások:
- $12{:}30$,
- $13{:}42$,
- $14{:}54$,
- $\\mathbf{16{:}06}$ (a következő $17{:}18$ már 17:00 után van).

*A 16:36 akkor jön ki, ha figyelmen kívül hagyjuk a szünetet és 7:00-tól számolunk tovább ($7{:}00 + 8 \\cdot 72\\text{ perc}$); a 16:42 pedig akkor, ha tévesen 36 percet veszünk közös többszörösnek.*`
},
{
  id: 'G8-M-K-32',
  slotId: 'M-K-32',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.3',
  thinkingSub: '3.2',
  title: 'Baktériumtenyészet normálalakban',
  difficulty: 6,
  scenario: 'Egy laboratóriumi tenyészetben kezdetben $2{,}5 \\cdot 10^5$ baktérium él. A baktériumok száma **40 percenként megduplázódik**. Pontosan **4 óra** elteltével fertőtlenítőszert adnak a mintához, amelynek hatására a baktériumok **80%-a elpusztul**.',
  question: 'Hány baktérium marad életben a fertőtlenítés után, normálalakban felírva?',
  visual: {
    type: 'table',
    caption: 'Kísérleti paraméterek',
    headers: ['Jellemző', 'Érték'],
    rows: [
      ['Kezdeti darabszám', '2,5 · 10⁵ db'],
      ['Duplázódási idő', '40 perc'],
      ['Növekedési időtartam', '4 óra'],
      ['Elpusztult arány', '80%']
    ]
  },
  options: ['3,2 · 10⁵', '1,6 · 10⁶', '3,2 · 10⁶', '1,28 · 10⁷'],
  answer: '3,2 · 10⁶',
  keywords: ['normálalak', 'hatványozás', 'százalékszámítás'],
  solution: `**Duplázódások száma:** $4\\text{ óra} = 240\\text{ perc}$, tehát $240 : 40 = 6$ duplázódás történik.

A baktériumok száma $2^6 = 64$-szeresére nő:
$$2{,}5 \\cdot 10^5 \\cdot 64 = 160 \\cdot 10^5 = 1{,}6 \\cdot 10^7.$$

**Fertőtlenítés után:** ha 80% elpusztul, akkor **20%** ($0{,}2$) marad életben:
$$0{,}2 \\cdot 1{,}6 \\cdot 10^7 = 0{,}32 \\cdot 10^7 = \\mathbf{3{,}2 \\cdot 10^6}.$$

*A $1{,}28 \\cdot 10^7$ az elpusztult 80%-ot adja meg; a $3{,}2 \\cdot 10^5$-nél elcsúszott a 10-es hatvány kitevője; az $1{,}6 \\cdot 10^6$ pedig 5 duplázódás eredménye.*`
},
{
  id: 'G8-M-K-33',
  slotId: 'M-K-33',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.5',
  title: 'Maradékok és oszthatóság — melyik állítás igaz?',
  difficulty: 6,
  scenario: 'Egy $n$ pozitív egész számot **6-tal osztva 5 maradékot** kapunk. Négy diák fogalmazott meg állítást az $n$ számról.',
  question: 'Melyik diákok állítása igaz **minden** ilyen $n$ számra?',
  visual: {
    type: 'table',
    caption: 'A négy diák állítása',
    headers: ['Diák', 'Állítás'],
    rows: [
      ['Anna', 'n biztosan páratlan szám.'],
      ['Bence', 'n + 1 biztosan osztható 6-tal.'],
      ['Csilla', 'n biztosan osztható 5-tel.'],
      ['Dávid', 'n² számot 3-mal osztva mindig 1 a maradék.']
    ]
  },
  options: ['Csak Anna és Bence', 'Anna, Bence és Dávid', 'Anna, Bence és Csilla', 'Mind a négy diáké'],
  answer: 'Anna, Bence és Dávid',
  keywords: ['maradékos osztás', 'oszthatóság', 'állítások értékelése'],
  solution: `Mivel $n$ 6-tal osztva 5 maradékot ad, felírható $n = 6k + 5$ alakban ($k \\ge 0$ egész).

- **Anna (IGAZ):** $n = 6k + 5 = 2(3k + 2) + 1$, tehát mindig páratlan.
- **Bence (IGAZ):** $n + 1 = 6k + 6 = 6(k + 1)$, mindig osztható 6-tal.
- **Csilla (HAMIS):** Ellenpélda: $n = 11$ ($11 = 6 \\cdot 1 + 5$), de 11 nem osztható 5-tel.
- **Dávid (IGAZ):** $n = 6k + 5 = 3(2k + 1) + 2$, tehát $n$ 3-mal osztva 2 maradékot ad. Ekkor:
  $$n^2 = (3m + 2)^2 = 9m^2 + 12m + 4 = 3(3m^2 + 4m + 1) + 1,$$
  vagyis $n^2$ 3-mal osztva mindig **1** maradékot ad.

Így **Anna, Bence és Dávid** állítása igaz minden ilyen számra.`
},
{
  id: 'G8-M-K-34',
  slotId: 'M-K-34',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Két vonat találkozása eltérő indulással',
  difficulty: 6,
  scenario: 'Két állomás **300 km** távolságra van egymástól. Az **A** állomásról **8:00-kor** indul egy személyvonat **60 km/h** átlagsebességgel **B** felé. A **B** állomásról fél órával később, **8:30-kor** indul vele szembe egy gyorsvonat **90 km/h** átlagsebességgel.',
  question: 'Hány óra hány perckor találkozik a két vonat?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '08:00',
        label: 'Személyvonat indul A-ból (60 km/h)',
        color: '#2563eb'
      },
      {
        t: '08:30',
        label: 'Gyorsvonat indul B-ből szembe (90 km/h)',
        color: '#ef4444'
      },
      {
        t: '?',
        label: 'Találkozás a 300 km-es szakaszon',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['9:48', '10:00', '10:18', '10:30'],
  answer: '10:18',
  keywords: ['sebesség', 'találkozás', 'időszámítás'],
  solution: `**1. lépés (8:00–8:30):** A személyvonat fél óra alatt megtesz:
$$60 \\cdot 0{,}5 = 30\\text{ km-t.}$$

**2. lépés:** 8:30-kor a két vonat távolsága $300 - 30 = 270\\text{ km}$.

**3. lépés:** Egymással szemben haladva a közeledési sebességük $60 + 90 = 150\\text{ km/h}$.
A találkozásig hátralévő idő 8:30-tól:
$$\\dfrac{270}{150} = 1{,}8\\text{ óra} = 1\\text{ óra } 48\\text{ perc}.$$

**Találkozás időpontja:** $8{:}30 + 1\\text{ óra } 48\\text{ perc} = \\mathbf{10{:}18}$.

*A 10:00 és a 10:30 akkor jön ki, ha a teljes 300 km-t osztjuk 150-nel ($2\\text{ óra}$), figyelmen kívül hagyva a 30 km-es előnyt; a 9:48 pedig az $1\\text{ óra } 48\\text{ percet}$ tévesen 8:00-hoz adja hozzá.*`
},
{
  id: 'G8-M-K-35',
  slotId: 'M-K-35',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.5',
  title: 'Részvényárfolyam — visszatért-e az eredeti értékre?',
  difficulty: 7,
  scenario: 'Egy vállalat részvényének árfolyama az év négy negyedévében a táblázat szerint változott. Minden százalékos változás az **előző negyedév végi** árfolyamhoz képest értendő.',
  question: 'Hogyan viszonyul az év végi árfolyam az év elejihez?',
  visual: {
    type: 'table',
    caption: 'Negyedéves árfolyamváltozások',
    headers: ['Időszak', 'I. negyedév', 'II. negyedév', 'III. negyedév', 'IV. negyedév'],
    rows: [
      ['Változás', '−20%', '+25%', '−10%', '+10%']
    ]
  },
  options: [
    '1%-kal alacsonyabb az év elejinél',
    'Pontosan megegyezik az év elejivel',
    '5%-kal magasabb az év elejinél',
    '5%-kal alacsonyabb az év elejinél'
  ],
  answer: '1%-kal alacsonyabb az év elejinél',
  keywords: ['százalékszámítás', 'szorzótényező', 'értékelés'],
  solution: `Jelölje az év eleji árfolyamot $100\\%$ (vagy $1$). Szorozzuk össze a négy negyedév szorzótényezőit:
$$1 \\cdot 0{,}80 \\cdot 1{,}25 \\cdot 0{,}90 \\cdot 1{,}10$$

- Az első két negyedév után: $0{,}80 \\cdot 1{,}25 = 1{,}00$ (itt valóban visszatért 100%-ra!).
- A harmadik és negyedik negyedév után: $1{,}00 \\cdot 0{,}90 \\cdot 1{,}10 = 0{,}99 = 99\\%$.

Az év végi árfolyam tehát **1%-kal alacsonyabb** az év elejinél.

*A „pontosan megegyezik” csapda: a −10% és a +10% nem oltja ki egymást, mert a +10% már a kisebb (90%-os) alapra számítódik. A +5% a százalékok téves összeadásából ($-20+25-10+10$) adódik.*`
},
{
  id: 'G8-M-K-36',
  slotId: 'M-K-36',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Telekkerítés tekercses dróthálóval és oszlopokkal',
  difficulty: 6,
  scenario: 'Egy **32 m × 18 m**-es téglalap alakú telket dróthálóval kerítenek körbe, de az egyik 32 m-es oldal közepén kihagynak egy **4 m** széles kapunyílást. A dróthálót csak egész, **15 méteres** tekercsekben árulják (**14 500 Ft/tekercs**). A kerítés mentén **2 méterenként** oszlopot állítanak (a kapunyílás két oldalán is áll egy-egy oszlop), egy oszlop ára **3 200 Ft**.',
  question: 'Mennyibe kerül összesen a drótháló és az oszlopok megvásárlása?',
  visual: {
    type: 'rectangle',
    widthM: 32,
    heightM: 18,
    unit: 'm',
    label: 'Telek alaprajza (egyik 32 m-es oldalon 4 m kapu)'
  },
  options: ['243 800 Ft', '255 100 Ft', '258 300 Ft', '261 500 Ft'],
  answer: '258 300 Ft',
  keywords: ['kerület', 'felfelé kerekítés', 'költségszámítás'],
  solution: `**Kerítés hossza:**
$$K = 2 \\cdot (32 + 18) = 100\\text{ m}, \\quad \\text{kapu nélkül: } 100 - 4 = 96\\text{ m}.$$

**Drótháló tekercsek:** $96 : 15 = 6{,}4 \\to$ felfelé kerekítve **7 tekercs** kell.
Drótháló ára: $7 \\cdot 14\\,500 = 101\\,500\\text{ Ft}$.

**Oszlopok száma:** A 96 m-es kerítés egy nyílt vonal (a kapu egyik oldalától a másikig), amelynek 2 m-es osztásai a sarkokra is pontosan illeszkednek ($14\\text{ m}$, $18\\text{ m}$, $32\\text{ m}$, $18\\text{ m}$, $14\\text{ m}$ mind páros). Mivel mindkét végén áll oszlop:
$$96 : 2 + 1 = 49\\text{ oszlop}.$$
Oszlopok ára: $49 \\cdot 3\\,200 = 156\\,800\\text{ Ft}$.

**Összesen:** $101\\,500 + 156\\,800 = \\mathbf{258\\,300\\text{ Ft}}$.

*A 243 800 Ft-nál 6 tekercsre kerekítettünk lefelé; a 255 100 Ft-nál lemaradt a +1 oszlop (48 db); a 261 500 Ft pedig a teljes 100 m-re számolt 50 oszlopot.*`
},
{
  id: 'G8-M-K-37',
  slotId: 'M-K-37',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.3',
  thinkingSub: '3.2',
  title: 'Rádiójel a Marsról',
  difficulty: 6,
  scenario: 'Egy marsjáró rádiójelet küld a Földre abban a pillanatban, amikor a két bolygó távolsága $2{,}25 \\cdot 10^8\\text{ km}$. A rádióhullámok a fény sebességével, $3 \\cdot 10^8\\text{ m/s}$-mal terjednek.',
  question: 'Hány perc alatt ér el a rádiójel a Marsról a Földre?',
  visual: {
    type: 'table',
    caption: 'Csillagászati adatok',
    headers: ['Mennyiség', 'Érték'],
    rows: [
      ['Föld–Mars távolság', '2,25 · 10⁸ km'],
      ['Rádióhullám sebessége', '3 · 10⁸ m/s']
    ]
  },
  options: ['0,75 perc', '7,5 perc', '12,5 perc', '125 perc'],
  answer: '12,5 perc',
  keywords: ['normálalak', 'mértékegység-átváltás', 'sebesség'],
  solution: `**1. Mértékegység-átváltás** (km → m, szorzás $10^3$-nal):
$$s = 2{,}25 \\cdot 10^8\\text{ km} = 2{,}25 \\cdot 10^{11}\\text{ m}.$$

**2. Terjedési idő másodpercben:**
$$t = \\dfrac{s}{v} = \\dfrac{2{,}25 \\cdot 10^{11}}{3 \\cdot 10^8} = 0{,}75 \\cdot 10^3 = 750\\text{ s}.$$

**3. Átváltás percre:**
$$750 : 60 = \\mathbf{12{,}5\\text{ perc}}.$$

*A 0,75 perc akkor jön ki, ha elfelejtjük a km → m átváltást; a 7,5 perc pedig 60 helyett 100-zal való osztás hibája.*`
},
{
  id: 'G8-M-K-38',
  slotId: 'M-K-38',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.5',
  title: 'Két állásajánlat éves bevétele',
  difficulty: 6,
  scenario: 'Dóra egy teljes évre (12 hónapra) két állásajánlat közül választhat. Az **A cég** havi **400 000 Ft**-ot kínál, plusz az év végén a teljes éves fizetés **15%-át** bónuszként. A **B cég** az első 6 hónapban havi **420 000 Ft**-ot, a második 6 hónapban pedig **10%-kal magasabb** havi bért fizet, bónusz nélkül.',
  question: 'Melyik ajánlat ad nagyobb éves bevételt, és mennyivel?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'A cég',
        formula: '12 × 400 000 Ft + 15% éves bónusz'
      },
      {
        label: 'B cég',
        formula: '6 × 420 000 Ft + 6 × (420 000 + 10%)'
      }
    ]
  },
  options: [
    'Az A cég ajánlata 228 000 Ft-tal több',
    'Az A cég ajánlata 480 000 Ft-tal több',
    'A B cég ajánlata 432 000 Ft-tal több',
    'A két ajánlat pontosan egyenlő'
  ],
  answer: 'Az A cég ajánlata 228 000 Ft-tal több',
  keywords: ['százalékszámítás', 'összehasonlítás', 'éves bevétel'],
  solution: `**A cég éves bevétele:**
- Alapbér: $12 \\cdot 400\\,000 = 4\\,800\\,000\\text{ Ft}$.
- Éves bónusz (15%): $4\\,800\\,000 \\cdot 0{,}15 = 720\\,000\\text{ Ft}$.
- Összesen: $4\\,800\\,000 + 720\\,000 = 5\\,520\\,000\\text{ Ft}$.

**B cég éves bevétele:**
- Első 6 hónap: $6 \\cdot 420\\,000 = 2\\,520\\,000\\text{ Ft}$.
- Második 6 hónap (+10%): $420\\,000 \\cdot 1{,}10 = 462\\,000\\text{ Ft/hó}$, így $6 \\cdot 462\\,000 = 2\\,772\\,000\\text{ Ft}$.
- Összesen: $2\\,520\\,000 + 2\\,772\\,000 = 5\\,292\\,000\\text{ Ft}$.

**Különbség:** $5\\,520\\,000 - 5\\,292\\,000 = \\mathbf{228\\,000\\text{ Ft}}$ az **A cég** javára.

*A „B cég 432 000 Ft-tal több” akkor jön ki, ha a 15%-os bónuszt csak egyetlen havi fizetésre számoljuk (60 000 Ft).*`
},
{
  id: 'G8-M-K-39',
  slotId: 'M-K-39',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Víztartály feltöltésének teljes költsége',
  difficulty: 7,
  scenario: 'Egy kertészet henger alakú víztartályának átmérője **2 m**, magassága **3 m** ($\\pi \\approx 3{,}14$). A tartály jelenleg pontosan **egyharmadáig** van tele. A hiányzó részt egy **20 liter/perc** hozamú szivattyúval töltik fel, amely működés közben **240 Ft/óra** áramot fogyaszt, a víz díja pedig **500 Ft/m³**.',
  question: 'Mennyibe kerül összesen a tartály színültig töltése (vízdíj és áramköltség együtt)?',
  visual: {
    type: 'cylinder',
    dLabel: '2 m',
    hLabel: '3 m',
    label: 'Henger alakú víztartály (1/3-ig tele)'
  },
  options: ['3 140 Ft', '4 396 Ft', '6 594 Ft', '17 584 Ft'],
  answer: '4 396 Ft',
  keywords: ['henger', 'térfogat', 'űrtartalom', 'költségszámítás'],
  solution: `**1. A tartály térfogata:** az átmérő $d = 2\\text{ m}$, így a sugár $r = 1\\text{ m}$.
$$V = r^2 \\cdot \\pi \\cdot h = 1^2 \\cdot 3{,}14 \\cdot 3 = 9{,}42\\text{ m}^3.$$

**2. A pótolandó vízmennyiség** (a tartály $\\frac{2}{3}$ része):
$$V_{\\text{pótol}} = \\dfrac{2}{3} \\cdot 9{,}42 = 6{,}28\\text{ m}^3 = 6\\,280\\text{ liter}.$$

**3. Vízdíj:** $6{,}28 \\cdot 500 = 3\\,140\\text{ Ft}$.

**4. Szivattyúzási idő és áramköltség:**
$$t = 6\\,280 : 20 = 314\\text{ perc}.$$
Mivel $240\\text{ Ft/óra} = 240 : 60 = 4\\text{ Ft/perc}$, az áramköltség: $314 \\cdot 4 = 1\\,256\\text{ Ft}$.

**Összesen:** $3\\,140 + 1\\,256 = \\mathbf{4\\,396\\text{ Ft}}$.

*A 3 140 Ft csak a vízdíj; a 6 594 Ft a teljes üres tartály feltöltési költsége; a 17 584 Ft pedig az átmérő és a sugár összekeveréséből ($r = 2\\text{ m}$) ered.*`
},
{
  id: 'G8-M-K-40',
  slotId: 'M-K-40',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.5',
  title: 'Megéri-e a távolabbi benzinkúthoz elmenni?',
  difficulty: 6,
  scenario: 'Tamás autójába pontosan **45 liter** benzinre van szüksége, az autó fogyasztása **6 liter / 100 km**. A lakóhelyéhez közeli kúton **640 Ft/liter** a benzin. Egy másik kút **25 km-rel** távolabb van (oda-vissza **50 km** kitérő), ahol **620 Ft/liter** az ár. Ha oda megy, a kitérő alatt elfogyasztott benzint is meg kell vennie ottani áron, hogy ugyanannyi üzemanyaggal érjen haza.',
  question: 'Melyik állítás igaz a két tankolási lehetőség összehasonlításáról?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Közeli kút',
        formula: '45 L × 640 Ft/L (0 km kitérő)'
      },
      {
        label: 'Távolabbi kút',
        formula: '620 Ft/L, de 2×25 km kitérő (6 L/100 km)'
      }
    ]
  },
  options: [
    'A közeli kút 960 Ft-tal olcsóbb',
    'A távolabbi kút 900 Ft-tal olcsóbb',
    'A közeli kút 30 Ft-tal olcsóbb',
    'A két lehetőség pontosan ugyanannyiba kerül'
  ],
  answer: 'A közeli kút 960 Ft-tal olcsóbb',
  keywords: ['üzemanyag', 'összehasonlítás', 'érvelés'],
  solution: `**Közeli kút költsége:**
$$45 \\cdot 640 = 28\\,800\\text{ Ft}.$$

**Távolabbi kút költsége:**
Az oda-vissza $50\\text{ km}$-es kitérő fogyasztása:
$$\\dfrac{50}{100} \\cdot 6 = 3\\text{ liter}.$$
Összesen tehát $45 + 3 = 48\\text{ liter}$ benzint kell vásárolnia:
$$48 \\cdot 620 = 29\\,760\\text{ Ft}.$$

**Összehasonlítás:** $29\\,760 - 28\\,800 = \\mathbf{960\\text{ Ft}}$-tal olcsóbb a **közeli kút**.

*A „távolabbi kút 900 Ft-tal olcsóbb” akkor jön ki, ha megfeledkezünk a kitérő üzemanyagáról ($45 \\cdot 20\\text{ Ft}$); a 30 Ft-os különbség pedig csak az odaút (1,5 liter) fogyasztásával számol.*`
},
{
  id: 'G8-M-K-41',
  slotId: 'M-K-41',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.1',
  thinkingSub: '3.1',
  title: 'Okosórák akkumulátor-tesztje',
  difficulty: 5,
  scenario: 'Négy okosóra üzemidejét mérték normál használat és folyamatos GPS-követés mellett (lásd a diagramot). Eszter olyan órát keres, amely **mindkét** feltételt teljesíti: (1) GPS-módban legalább **30 óráig** működik, és (2) a GPS-mód üzemideje legalább **35%-a** a normál üzemidőnek.',
  question: 'Melyik okosóra felel meg mindkét feltételnek?',
  visual: {
    type: 'groupedBar',
    categories: ['A típus', 'B típus', 'C típus', 'D típus'],
    series: [
      {
        name: 'Normál mód',
        color: '#2563eb',
        values: [100, 60, 80, 120]
      },
      {
        name: 'GPS mód',
        color: '#16a34a',
        values: [32, 24, 30, 36]
      }
    ],
    yMax: 120,
    yLabel: 'Üzemidő (óra)'
  },
  options: ['A típus', 'B típus', 'C típus', 'D típus'],
  answer: 'C típus',
  keywords: ['csoportosított oszlopdiagram', 'százalékos arány', 'feltételek vizsgálata'],
  solution: `Ellenőrizzük mindkét feltételt a négy típusra:

- **A típus:** GPS $= 32\\text{ óra} \\ge 30$ (OK), arány: $\\dfrac{32}{100} = 32\\% < 35\\%$ (nem jó).
- **B típus:** GPS $= 24\\text{ óra} < 30$ (már az 1. feltételen elbukik, bár $\\dfrac{24}{60} = 40\\%$).
- **C típus:** GPS $= 30\\text{ óra} \\ge 30$ (OK), arány: $\\dfrac{30}{80} = 0{,}375 = \\mathbf{37{,}5\\%} \\ge 35\\%$ (**mindkettő OK!**).
- **D típus:** GPS $= 36\\text{ óra} \\ge 30$ (OK), arány: $\\dfrac{36}{120} = 30\\% < 35\\%$ (nem jó).

Tehát kizárólag a **C típus** felel meg mindkét feltételnek.`
},
{
  id: 'G8-M-K-42',
  slotId: 'M-K-42',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.4',
  thinkingSub: '3.2',
  title: 'Tájfutó útvonal méretarányos térképen',
  difficulty: 6,
  scenario: 'Egy **1 : 25 000** méretarányú tájfutó-térképen az $A$ ponttól a $B$ pontig **6 cm** keletre, majd $B$-től $C$-ig **8 cm** északra vezet a kijelölt turistaút. Egy tájfutó választhat: a turistaúton **12 km/h** átlagsebességgel tud futni, míg a nehezebb terepen, $A$-ból $C$-be toronyiránt csak **10 km/h** sebességgel halad.',
  question: 'Hogyan alakul a toronyiránt megtett út ideje a kijelölt turistaúthoz képest?',
  visual: {
    type: 'figure',
    width: 10,
    height: 6.4,
    shapes: [
      {
        kind: 'line',
        from: [2.4, 1],
        to: [6, 1],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [6, 1],
        to: [6, 5.8],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [2.4, 1],
        to: [6, 5.8],
        color: '#ef4444',
        dashed: true,
        width: 2.2
      },
      {
        kind: 'rightAngle',
        at: [6, 1],
        d1: [-1, 0],
        d2: [0, 1]
      },
      {
        kind: 'point',
        at: [2.4, 1],
        label: 'A',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [6, 1],
        label: 'B',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [6, 5.8],
        label: 'C',
        color: '#0f172a'
      },
      {
        kind: 'dim',
        from: [2.4, 1],
        to: [6, 1],
        text: '6 cm',
        offset: -0.5
      },
      {
        kind: 'dim',
        from: [6, 1],
        to: [6, 5.8],
        text: '8 cm',
        offset: -0.7
      },
      {
        kind: 'text',
        at: [8.4, 5.4],
        text: '1 : 25 000',
        size: 13,
        color: '#475569'
      }
    ]
  },
  options: [
    '2,5 perccel gyorsabb toronyiránt',
    '5 perccel gyorsabb toronyiránt',
    '2,5 perccel lassabb toronyiránt',
    'Pontosan ugyanannyi idő'
  ],
  answer: '2,5 perccel gyorsabb toronyiránt',
  keywords: ['méretarány', 'Pitagorasz-tétel', 'sebesség'],
  solution: `**1. Méretarány:** $1\\text{ cm}$ a térképen $25\\,000\\text{ cm} = 250\\text{ m} = 0{,}25\\text{ km}$ a valóságban.

**2. Kijelölt turistaút ($A \\to B \\to C$):**
- Térképen: $6 + 8 = 14\\text{ cm}$, valóságban: $14 \\cdot 0{,}25 = 3{,}5\\text{ km}$.
- Menetidő 12 km/h-val: $\\dfrac{3{,}5}{12}\\text{ óra} = \\dfrac{3{,}5}{12} \\cdot 60 = 17{,}5\\text{ perc}$.

**3. Toronyiránt ($A \\to C$):**
- Pitagorasz-tétellel: $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$, valóságban: $10 \\cdot 0{,}25 = 2{,}5\\text{ km}$.
- Menetidő 10 km/h-val: $\\dfrac{2{,}5}{10}\\text{ óra} = 0{,}25\\text{ óra} = 15\\text{ perc}$.

**Különbség:** $17{,}5 - 15 = \\mathbf{2{,}5\\text{ perccel gyorsabb}}$ toronyiránt.

*Az 5 perc akkor adódik, ha mindkét úton 12 km/h sebességgel számolunk ($1\\text{ km} : 12\\text{ km/h} = 5\\text{ perc}$).*`
},
{
  id: 'G8-M-K-43',
  slotId: 'M-K-43',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.6',
  title: 'Könyvek dobozolása maradékkal',
  difficulty: 7,
  scenario: 'Egy iskolai könyvtárba **100 és 200 közötti** számú új könyv érkezett. A könyvtáros kipróbált háromféle csomagolást, és a táblázatban feljegyezte, hány könyv maradt ki.',
  question: 'Hány új könyv érkezett a könyvtárba?',
  visual: {
    type: 'table',
    caption: 'Csomagolási próbák eredménye',
    headers: ['Csoportméret', 'Kimaradó könyvek száma'],
    rows: [
      ['6-osával', '4 könyv marad ki'],
      ['8-asával', '6 könyv marad ki'],
      ['5-ösével', '0 könyv marad ki']
    ]
  },
  options: ['130', '160', '170', '190'],
  answer: '190',
  keywords: ['maradékos osztás', 'közös többszörös', 'esetvizsgálat'],
  solution: `Vegyük észre, hogy 6-osával csomagolva 4 marad ki (vagyis **2 hiányzik** a következő teljes 6-oshoz), és 8-asával csomagolva 6 marad ki (itt is **2 hiányzik** a következő 8-ashoz)!

Ezért $N + 2$ osztható 6-tal és 8-cal is, tehát osztható a legkisebb közös többszörösükkel:
$$\\text{lkkt}(6; 8) = 24 \\implies N = 24k - 2.$$

A 100 és 200 közötti ilyen számok:
- $24 \\cdot 5 - 2 = 118$,
- $24 \\cdot 6 - 2 = 142$,
- $24 \\cdot 7 - 2 = 166$,
- $24 \\cdot 8 - 2 = \\mathbf{190}$.

Ezek közül egyedül a **190** osztható 5-tel ($190 = 5 \\cdot 38$). Ellenőrzés: $190 = 6 \\cdot 31 + 4$ és $190 = 8 \\cdot 23 + 6$.`
},
{
  id: 'G8-M-K-44',
  slotId: 'M-K-44',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.4',
  thinkingSub: '3.2',
  title: 'Medence feltöltése szivárgó szeleppel',
  difficulty: 6,
  scenario: 'Egy **24 m³**-es üres medencét a főcsap **60 liter/perc** hozammal tölt. Emellett egy kerti tömlőt is belógatnak, amely önmagában **10 óra** alatt töltené meg a medencét. A leeresztő szelep azonban nem zár tökéletesen, így **óránként 1 200 liter** víz elfolyik.',
  question: 'Hány óra alatt telik meg a medence, ha mindkét csap nyitva van és a szelep szivárog?',
  visual: {
    type: 'pool',
    volumeM3: 24,
    flowLmin: 60
  },
  options: ['3 óra 20 perc', '4 óra', '5 óra', '6 óra'],
  answer: '5 óra',
  keywords: ['űrtartalom', 'áramlás', 'együttes munka'],
  solution: `Váltsuk át a medence térfogatát literre, és számoljuk ki az óránkénti vízmennyiségeket:
$$24\\text{ m}^3 = 24\\,000\\text{ liter}.$$

- **Főcsap:** $60\\text{ L/perc} = 60 \\cdot 60 = 3\\,600\\text{ L/óra}$.
- **Kerti tömlő:** $24\\,000 : 10 = 2\\,400\\text{ L/óra}$.
- **Szivárgás:** $-1\\,200\\text{ L/óra}$.

**Nettó töltési sebesség:** $3\\,600 + 2\\,400 - 1\\,200 = 4\\,800\\text{ L/óra}$.

**Szükséges idő:** $24\\,000 : 4\\,800 = \\mathbf{5\\text{ óra}}$.

*A 4 óra a szivárgás kihagyásával ($24\\,000 : 6\\,000$), a 3 óra 20 perc pedig a szivárgás téves hozzáadásával ($24\\,000 : 7\\,200$) adódik.*`
},
{
  id: 'G8-M-K-45',
  slotId: 'M-K-45',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.1',
  thinkingSub: '3.5',
  title: 'Negatív törtek a számegyenesen',
  difficulty: 6,
  scenario: 'A számegyenesen egyenlő közű beosztásokkal megjelöltük az $a$, $b$ és $c$ számok helyét.',
  question: 'Melyik állítás **HAMIS** a számegyenes alapján?',
  visual: {
    type: 'numberLine',
    min: -2,
    max: 2,
    divisions: 8,
    labelEvery: 2,
    points: [
      {
        x: -1.5,
        label: 'a'
      },
      {
        x: -0.5,
        label: 'b'
      },
      {
        x: 0.5,
        label: 'c'
      }
    ]
  },
  options: ['a · b > c', 'b + c = 0', 'a : b = 3', 'a² < 4 · c'],
  answer: 'a² < 4 · c',
  keywords: ['számegyenes', 'negatív számok', 'állítások értékelése'],
  solution: `A $-2$ és $2$ közötti 4 egységnyi szakasz 8 egyenlő részre van osztva, így egy beosztás $0{,}5$.
A leolvasható értékek: $a = -1{,}5$, $b = -0{,}5$, $c = 0{,}5$.

Ellenőrizzük az állításokat:
- $a \\cdot b > c$: $(-1{,}5) \\cdot (-0{,}5) = 0{,}75 > 0{,}5$ → **IGAZ**.
- $b + c = 0$: $-0{,}5 + 0{,}5 = 0$ → **IGAZ**.
- $a : b = 3$: $(-1{,}5) : (-0{,}5) = 3$ → **IGAZ**.
- $a^2 < 4 \\cdot c$: $(-1{,}5)^2 = 2{,}25$, míg $4 \\cdot 0{,}5 = 2$, és $2{,}25 < 2$ → **HAMIS**.

*Gyakori hiba, hogy a negatív szám négyzetét is negatívnak vesszük ($-2{,}25$), holott $(-1{,}5)^2 = +2{,}25$.*`
},
{
  id: 'G8-M-K-46',
  slotId: 'M-K-46',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.2',
  thinkingSub: '3.5',
  title: 'Nettó ár, 27%-os áfa és kétféle akció',
  difficulty: 7,
  scenario: 'Egy laptop **bruttó** (27%-os áfát tartalmazó) ára **254 000 Ft**. Az üzlet két akciót hirdetett meg, amelyek közül csak egy választható (lásd a táblázatot).',
  question: 'Melyik akcióval fizet kevesebbet a vásárló, és mennyivel?',
  visual: {
    type: 'table',
    caption: 'Választható akciók (eredeti bruttó ár: 254 000 Ft, áfa: 27%)',
    headers: ['Akció', 'Feltétel'],
    rows: [
      [
        '1. akció',
        '25 000 Ft kedvezmény a nettó árból (az áfát a csökkentett nettó árra számolják)'
      ],
      ['2. akció', '10% kedvezmény az eredeti bruttó árból']
    ]
  },
  options: [
    'Az 1. akció 6 350 Ft-tal olcsóbb',
    'A 2. akció 400 Ft-tal olcsóbb',
    'Az 1. akció 400 Ft-tal olcsóbb',
    'A 2. akció 6 350 Ft-tal olcsóbb'
  ],
  answer: 'Az 1. akció 6 350 Ft-tal olcsóbb',
  keywords: ['áfa', 'nettó-bruttó', 'százalékszámítás', 'érvelés'],
  solution: `**Eredeti nettó ár:** a bruttó ár a nettó $127\\%$-a, tehát:
$$\\text{Nettó ár} = 254\\,000 : 1{,}27 = 200\\,000\\text{ Ft}.$$

**1. akció:**
- Csökkentett nettó ár: $200\\,000 - 25\\,000 = 175\\,000\\text{ Ft}$.
- Új bruttó ár (+27% áfa): $175\\,000 \\cdot 1{,}27 = 222\\,250\\text{ Ft}$.

**2. akció:**
- 10% kedvezmény a bruttó árból: $254\\,000 \\cdot 0{,}90 = 228\\,600\\text{ Ft}$.

**Összehasonlítás:** $228\\,600 - 222\\,250 = \\mathbf{6\\,350\\text{ Ft}}$-tal olcsóbb az **1. akció**.

*A „2. akció 400 Ft-tal olcsóbb” a tipikus csapda: aki csak a 25 000 Ft-ot hasonlítja össze a 25 400 Ft-tal ($254\\,000$-nek a 10%-a), megfeledkezik róla, hogy a nettó árból elengedett 25 000 Ft után nem kell megfizetni a 27% áfát sem ($25\\,000 \\cdot 1{,}27 = 31\\,750\\text{ Ft}$ valódi megtakarítás).*`
},
{
  id: 'G8-M-K-47',
  slotId: 'M-K-47',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Fürdőszoba burkolása — dobozok és vágási ráhagyás',
  difficulty: 6,
  scenario: 'Egy L alakú fürdőszoba padlóját (méretei az ábrán) **25 cm × 25 cm**-es járólapokkal burkolják. A vágási veszteség miatt a padló területéhez **10% tartalékot** számolnak hozzá. Egy dobozban **12 darab** járólap van, és csak egész dobozokat lehet vásárolni.',
  question: 'Legalább hány doboz járólapot kell megvásárolni?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 4,
      h: 3
    },
    cut: {
      w: 1,
      h: 1
    },
    unit: 'm'
  },
  options: ['15 doboz', '16 doboz', '17 doboz', '18 doboz'],
  answer: '17 doboz',
  keywords: ['terület', 'százalékszámítás', 'felfelé kerekítés'],
  solution: `**1. Padló területe:**
$$T = 4 \\cdot 3 - 1 \\cdot 1 = 12 - 1 = 11\\text{ m}^2.$$

**2. 10% vágási ráhagyással:**
$$T_{\\text{össz}} = 11 \\cdot 1{,}10 = 12{,}1\\text{ m}^2.$$

**3. Egy járólap területe és a szükséges lapszám:**
$$T_{\\text{lap}} = 0{,}25 \\cdot 0{,}25 = 0{,}0625\\text{ m}^2 \\quad (\\text{azaz } 1\\text{ m}^2\\text{-re } 16\\text{ lap kell}).$$
Szükséges lapok: $12{,}1 \\cdot 16 = 193{,}6 \\to$ legalább 194 lap.

**4. Dobozok száma:**
$$193{,}6 : 12 \\approx 16{,}13 \\to \\mathbf{17\\text{ doboz}}$$
(16 doboz csak $192$ lapot tartalmaz, ami nem elég).

*A 15 doboz a 10%-os ráhagyás kihagyásával ($176 : 12 = 14{,}67 \\to 15$), a 16 doboz lefelé kerekítéssel, a 18 doboz pedig a hiányzó $1 \\times 1$-es sarok figyelmen kívül hagyásával jön ki.*`
},
{
  id: 'G8-M-K-48',
  slotId: 'M-K-48',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Repülőút időzónákon át',
  difficulty: 5,
  scenario: 'Egy utas **Budapesten (UTC+1)** helyi idő szerint **kedden 9:40-kor** száll fel, és **2 óra 35 perc** repülés után érkezik meg **Londonba (UTC+0)**. Itt **1 óra 50 percet** vár az átszállásra, majd **7 óra 45 perc** repülés után landol **New Yorkban (UTC−5)**.',
  question: 'Helyi idő szerint mikor landol a repülőgép New Yorkban?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '09:40',
        label: 'Felszállás Budapesten (UTC+1)',
        color: '#2563eb'
      },
      {
        t: '+2:35',
        label: 'Repülés Londonba (UTC+0)',
        color: '#64748b'
      },
      {
        t: '+1:50',
        label: 'Átszállási várakozás Londonban',
        color: '#f59e0b'
      },
      {
        t: '+7:45',
        label: 'Repülés New Yorkba (UTC−5)',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['Kedd 14:00', 'Kedd 15:50', 'Kedd 16:50', 'Szerda 03:50'],
  answer: 'Kedd 15:50',
  keywords: ['időzóna', 'időszámítás', 'átszállás'],
  solution: `**1. Összes eltelt idő:**
$$2\\text{ ó } 35\\text{ p} + 1\\text{ ó } 50\\text{ p} + 7\\text{ ó } 45\\text{ p} = 10\\text{ ó } 130\\text{ p} = 12\\text{ óra } 10\\text{ perc}.$$

**2. Érkezés budapesti (UTC+1) idő szerint:**
$$\\text{kedd } 9{:}40 + 12\\text{ ó } 10\\text{ p} = \\text{kedd } 21{:}50.$$

**3. Átszámítás New York-i (UTC−5) időre:**
Budapest (UTC+1) és New York (UTC−5) között $1 - (-5) = 6\\text{ óra}$ a különbség, New Yorkban korábban van:
$$21{:}50 - 6\\text{ óra} = \\mathbf{\\text{kedd } 15{:}50}.$$

*A kedd 16:50 csak 5 óra időeltolódással számol (kihagyja Budapest +1 óráját); a szerda 03:50 hozzáadja a 6 órát levonás helyett; a kedd 14:00 pedig elfelejti a londoni átszállást.*`
},
{
  id: 'G8-M-K-49',
  slotId: 'M-K-49',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.2',
  title: 'Útépítés — erősítés érkezik munka közben',
  difficulty: 6,
  scenario: 'Egy útszakasz aszfaltozását **8 azonos teljesítményű gép** **15 nap** alatt végezné el. A munkát 8 géppel kezdik el, de **6 nap** elteltével **2 gép** meghibásodik, így csak 6 gép folytatja. Újabb **2 nap** múlva érkezik **4 tartalékgép**, így onnantól 10 gép dolgozik egyszerre a befejezésig.',
  question: 'Összesen hány nap alatt készül el az útszakasz?',
  visual: {
    type: 'table',
    caption: 'A munkavégzés szakaszai (terv: 8 gép × 15 nap)',
    headers: ['Szakasz', 'Dolgozó gépek száma', 'Időtartam'],
    rows: [
      ['1. szakasz', '8 gép', '6 nap'],
      ['2. szakasz', '6 gép', '2 nap'],
      ['3. szakasz', '10 gép', '? nap']
    ]
  },
  options: ['12 nap', '14 nap', '15 nap', '16 nap'],
  answer: '14 nap',
  keywords: ['fordított arányosság', 'munkavégzés', 'több lépés'],
  solution: `Számoljunk **gépnapban** (1 gép 1 napi munkája):

**Teljes elvégzendő munka:** $8 \\cdot 15 = 120\\text{ gépnap}$.

- **1. szakasz (6 nap, 8 gép):** $6 \\cdot 8 = 48\\text{ gépnap}$.
- **2. szakasz (2 nap, 6 gép):** $2 \\cdot 6 = 12\\text{ gépnap}$.

Eddig elkészült: $48 + 12 = 60\\text{ gépnap}$, tehát még $120 - 60 = 60\\text{ gépnap}$ van hátra.

- **3. szakasz (10 gép):** $60 : 10 = 6\\text{ nap}$.

**Összes idő:** $6 + 2 + 6 = \\mathbf{14\\text{ nap}}$.

*A 12 nap akkor jön ki, ha az egész munkát 10 géppel osztjuk ($120 : 10$).*`
},
{
  id: 'G8-M-K-50',
  slotId: 'M-K-50',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.3',
  thinkingSub: '3.5',
  title: 'Adatközpont mentése — belefér-e az éjszakai ablakba?',
  difficulty: 7,
  scenario: 'Egy iskola szerveréről **1,8 TB** (terabájt) adatot kell biztonsági mentésként feltölteni a felhőbe egy **6 órás** éjszakai karbantartási ablak alatt. A hálózat állandó feltöltési sebessége **80 MB/s** (megabájt/másodperc). Az informatikai tízes váltószámmal számolunk: $1\\text{ TB} = 10^6\\text{ MB}$.',
  question: 'Hogyan alakul a biztonsági mentés a 6 órás karbantartási ablakhoz képest?',
  visual: {
    type: 'table',
    caption: 'Szervermentési adatok',
    headers: ['Paraméter', 'Érték'],
    rows: [
      ['Mentendő adatmennyiség', '1,8 TB (1 TB = 10⁶ MB)'],
      ['Feltöltési sebesség', '80 MB/s'],
      ['Karbantartási ablak', '6 óra']
    ]
  },
  options: [
    'Belefér, 15 perccel hamarabb végez',
    'Belefér, pontosan 6 óra alatt végez',
    'Nem fér bele, 15 perccel tovább tart',
    'Nem fér bele, 25 perccel tovább tart'
  ],
  answer: 'Nem fér bele, 15 perccel tovább tart',
  keywords: ['normálalak', 'mértékegység-átváltás', 'időszámítás', 'értékelés'],
  solution: `**1. Adatmennyiség MB-ban:**
$$1{,}8\\text{ TB} = 1{,}8 \\cdot 10^6\\text{ MB} = 1\\,800\\,000\\text{ MB}.$$

**2. Szükséges idő másodpercben:**
$$t = \\dfrac{1\\,800\\,000}{80} = 22\\,500\\text{ s}.$$

**3. Átváltás órára és percre** ($1\\text{ óra} = 3\\,600\\text{ s}$):
$$22\\,500 : 3\\,600 = 6{,}25\\text{ óra} = 6\\text{ óra } 15\\text{ perc}$$
(mert $0{,}25\\text{ óra} = 0{,}25 \\cdot 60 = 15\\text{ perc}$).

A mentés tehát **nem fér bele**, **15 perccel tovább tart** a 6 órás ablaknál.

*A „25 perccel tovább tart” a klasszikus csapda: a $6{,}25\\text{ óra}$ tizedes részét ($0{,}25$) tévesen 25 percnek olvassuk 15 perc helyett.*`
},
{
  id: 'G8-M-T-01',
  slotId: 'M-T-01',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.5',
  title: 'Laboratóriumi mérleg',
  difficulty: 2,
  scenario: 'A kémiaórán egy tálcán konyhasót mérnek le. A mérleg skálája a tálca és a só együttes tömegét mutatja grammban. A tálca üresen **0,25 kg**.',
  question: 'Hány kilogramm só van a tálcán?',
  visual: {
    type: 'scale',
    min: 0,
    max: 2000,
    step: 250,
    value: 1350,
    unit: 'g',
    label: 'Tálca + só együttes tömege'
  },
  options: ['1,1 kg', '1,6 kg', '1,15 kg', '0,85 kg'],
  answer: '1,1 kg',
  keywords: ['skála', 'mértékegység-átváltás', 'tömeg'],
  solution: `A mérleg **1350 g**-ot mutat, ami kilogrammban:
$1350\\text{ g} = 1{,}35\\text{ kg}$.

A só tömege a tálca tömegének levonásával:
$1{,}35 - 0{,}25 = \\mathbf{1{,}1}\\text{ kg}$.

*Az 1,6 kg akkor adódna, ha összeadnánk a két tömeget.*`
},
{
  id: 'G8-M-T-02',
  slotId: 'M-T-02',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.1',
  thinkingSub: '1.2',
  title: 'Negatív tizedes tört a számegyenesen',
  difficulty: 2,
  scenario: 'A számegyenesen a −3 és a −1 közötti szakaszt 8 egyenlő részre osztottuk.',
  question: 'Melyik számot jelöli az $A$ pont?',
  visual: {
    type: 'numberLine',
    min: -3,
    max: -1,
    divisions: 8,
    labelEvery: 4,
    points: [
      {
        x: -2.25,
        label: 'A'
      }
    ]
  },
  options: ['−2,25', '−1,75', '−2,75', '−2,2'],
  answer: '−2,25',
  keywords: ['számegyenes', 'negatív számok', 'tizedes tört'],
  solution: `A $-3$ és $-1$ közötti távolság $2$ egység, amelyet $8$ egyenlő részre osztottunk, így egy osztás értéke:
$\\frac{2}{8} = 0{,}25$.

Az $A$ pont a $-2$-től **1 osztással balra** (a kisebb számok felé) helyezkedik el:
$-2 - 0{,}25 = \\mathbf{-2{,}25}$.

*A −1,75 a −2-től jobbra lenne 1 osztással.*`
},
{
  id: 'G8-M-T-03',
  slotId: 'M-T-03',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Kerti tó halai — műveletsor',
  difficulty: 2,
  scenario: 'Balázs kerti tavat tervez. A szaküzletben egy táblázat alapján összeírta, melyik halfajból hány darabot szeretne, és fajtánként legalább hány liter víz szükséges 1 halnak.',
  question: 'Melyik műveletsorral számítható ki, hogy legalább hány literes kerti tóra van szüksége Balázsnak?',
  visual: {
    type: 'table',
    caption: 'Tervezett halállomány és vízigény',
    headers: ['Halfaj', 'Vízigény (L/db)', 'Darabszám (db)'],
    rows: [
      ['Aranyhal', '15', '4'],
      ['Koi ponty', '40', '2'],
      ['Kárász', '12', '5'],
      ['Szivárványos ökle', '6', '6']
    ]
  },
  options: [
    '15 · 4 + 40 · 2 + 12 · 5 + 6 · 6',
    '(15 + 40 + 12 + 6) · (4 + 2 + 5 + 6)',
    '15 + 40 + 12 + 6',
    '15 · 4 · 40 · 2 · 12 · 5 · 6 · 6'
  ],
  answer: '15 · 4 + 40 · 2 + 12 · 5 + 6 · 6',
  keywords: ['műveletsor', 'táblázat', 'szorzás és összeadás'],
  solution: `Minden halfajnál megszorozzuk az 1 halra jutó vízigényt a darabszámmal, majd az így kapott mennyiségeket összeadjuk:

$15 \\cdot 4 + 40 \\cdot 2 + 12 \\cdot 5 + 6 \\cdot 6$

*(Az összegeket szorzó kifejezés minden halat minden faj vízigényével megszorozna.)*`
},
{
  id: 'G8-M-T-04',
  slotId: 'M-T-04',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Sebesség átváltása',
  difficulty: 2,
  scenario: 'A táblázat három közlekedési mód átlagsebességét mutatja km/h-ban. Tudjuk, hogy $1\\text{ m/s} = 3{,}6\\text{ km/h}$.',
  question: 'Hány m/s a kerékpár sebessége?',
  visual: {
    type: 'table',
    caption: 'Átlagsebességek',
    headers: ['Közlekedési mód', 'Sebesség (km/h)'],
    rows: [
      ['Gyaloglás', '5,4'],
      ['Kerékpár', '21,6'],
      ['Elektromos roller', '36,0']
    ]
  },
  options: ['6 m/s', '7,2 m/s', '10 m/s', '77,76 m/s'],
  answer: '6 m/s',
  keywords: ['mértékegység-átváltás', 'sebesség', 'km/h', 'm/s'],
  solution: `A $\\text{km/h}$-ról $\\text{m/s}$-ra való átváltáshoz $3{,}6$-del osztunk:

$21{,}6 : 3{,}6 = 216 : 36 = \\mathbf{6}\\text{ m/s}$.

*A 77,76 m/s akkor jönne ki, ha osztás helyett szoroznánk 3,6-del.*`
},
{
  id: 'G8-M-T-05',
  slotId: 'M-T-05',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Repülőút és időzóna',
  difficulty: 3,
  scenario: 'Egy repülőgép budapesti helyi idő szerint **09:40**-kor indul Londonba, és londoni helyi idő szerint **11:15**-kor száll le. Budapesten az órák **1 órával előrébb** járnak a londoni időnél.',
  question: 'Mennyi ideig tartott a repülőút?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Indulás (Budapest)',
        h: 9,
        m: 40
      },
      {
        label: 'Érkezés (London)',
        h: 11,
        m: 15
      }
    ]
  },
  options: ['2 óra 35 perc', '1 óra 35 perc', '35 perc', '2 óra 25 perc'],
  answer: '2 óra 35 perc',
  keywords: ['időszámítás', 'időzóna', 'menetidő'],
  solution: `Váltsuk át a leszállás idejét budapesti időre (1 órával több):
$11\\text{:15} + 1\\text{ óra} = 12\\text{:15}$.

A menetidő $09\\text{:40}$-től $12\\text{:15}$-ig:
- $09\\text{:40} \\to 11\\text{:40}$: $2$ óra,
- $11\\text{:40} \\to 12\\text{:15}$: $35$ perc.

Összesen **2 óra 35 perc**.

*Az 1 óra 35 perc az időzóna-különbség figyelembevétele nélkül jön ki.*`
},
{
  id: 'G8-M-T-06',
  slotId: 'M-T-06',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.1',
  thinkingSub: '1.6',
  title: 'Téli hőmérséklet-ingadozás',
  difficulty: 2,
  scenario: 'Egy hegyi mérőállomáson leolvasták a hajnali ($H$) és a délutáni ($D$) hőmérsékletet °C-ban. Az értékeket a számegyenes mutatja.',
  question: 'Hány °C-kal emelkedett a hőmérséklet hajnaltól délutánig?',
  visual: {
    type: 'numberLine',
    min: -12,
    max: 8,
    divisions: 10,
    labelEvery: 2,
    points: [
      {
        x: -8,
        label: 'H'
      },
      {
        x: 4,
        label: 'D'
      }
    ]
  },
  options: ['12 °C', '4 °C', '−12 °C', '8 °C'],
  answer: '12 °C',
  keywords: ['számegyenes', 'negatív számok', 'különbség'],
  solution: `A számegyenesről leolvasható, hogy egy osztás $2\\text{ °C}$:
$H = -8\\text{ °C}$, $D = +4\\text{ °C}$.

A hőmérséklet-emelkedés:
$4 - (-8) = 4 + 8 = \\mathbf{12}\\text{ °C}$.

*A −8 °C-tól 0 °C-ig 8 fokot, majd 0 °C-tól +4 °C-ig még 4 fokot emelkedett.*`
},
{
  id: 'G8-M-T-07',
  slotId: 'M-T-07',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.1',
  title: 'Normálalak felismerése',
  difficulty: 2,
  scenario: 'Egy kisváros lakossága **38 500 fő**. Ezt a számot normálalakban szeretnénk felírni ($a \\cdot 10^n$, ahol $1 \\le a < 10$).',
  question: 'Melyik a 38 500 helyes normálalakja?',
  options: ['3,85 · 10⁴', '38,5 · 10³', '3,85 · 10³', '0,385 · 10⁵'],
  answer: '3,85 · 10⁴',
  keywords: ['normálalak', 'hatványozás', 'helyi érték'],
  solution: `Normálalakban az első tényezőnek $1$ és $10$ közé kell esnie, tehát $a = 3{,}85$.

A tizedesvesszőt $4$ helyi értékkel toltuk balra ($38\\,500 = 3{,}85 \\cdot 10\\,000$), ezért a kitevő $4$:
$38\\,500 = \\mathbf{3{,}85 \\cdot 10^4}$.

*A 38,5 · 10³ és a 0,385 · 10⁵ értéke ugyan megegyezik 38 500-zal, de nem normálalakok.*`
},
{
  id: 'G8-M-T-08',
  slotId: 'M-T-08',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.4',
  thinkingSub: '1.2',
  title: 'Tört és százalék megfeleltetése',
  difficulty: 2,
  scenario: 'Egy iskolai sportnapon a résztvevők $\\frac{3}{8}$ része választotta a kosárlabdát.',
  question: 'A résztvevők hány százaléka választotta a kosárlabdát?',
  options: ['37,5%', '38%', '32,5%', '3,75%'],
  answer: '37,5%',
  keywords: ['közönséges tört', 'tizedes tört', 'százalék'],
  solution: `Váltsuk át a $\\frac{3}{8}$ törtet tizedes törtre, majd százalékra:

$\\frac{3}{8} = 3 : 8 = 0{,}375 = \\mathbf{37{,}5\\%}$.

*Hasznos tényismeret: $\\frac{1}{8} = 12{,}5\\%$, így $\\frac{3}{8} = 3 \\cdot 12{,}5\\% = 37{,}5\\%$.*`
},
{
  id: 'G8-M-T-09',
  slotId: 'M-T-09',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.6',
  thinkingSub: '1.4',
  title: 'Mozgási energia képlete',
  difficulty: 3,
  scenario: 'Fizikából ismert, hogy egy mozgó test mozgási energiája (joule-ban, J) a mellékelt képlettel számítható ki.',
  question: 'Mennyi egy **4 kg** tömegű, **5 m/s** sebességgel haladó test mozgási energiája?',
  visual: {
    type: 'formula',
    formula: 'E = 0,5 · m · v²',
    variables: [
      {
        name: 'm',
        desc: 'a test tömege (kg)'
      },
      {
        name: 'v',
        desc: 'a test sebessége (m/s)'
      }
    ]
  },
  options: ['50 J', '100 J', '20 J', '40 J'],
  answer: '50 J',
  keywords: ['képlet', 'behelyettesítés', 'hatványozás'],
  solution: `Helyettesítsük be $m = 4$ és $v = 5$ értékeket a képletbe (először a négyzetre emelést végezzük el!):

$E = 0{,}5 \\cdot 4 \\cdot 5^2 = 0{,}5 \\cdot 4 \\cdot 25 = 2 \\cdot 25 = \\mathbf{50}\\text{ J}$.

*A 100 J akkor adódik, ha kimarad a 0,5-ös szorzó; a 20 J pedig akkor, ha a sebességet 2-vel szorozzuk négyzetre emelés helyett.*`
},
{
  id: 'G8-M-T-10',
  slotId: 'M-T-10',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.2',
  thinkingSub: '1.2',
  title: 'Futóverseny részidői',
  difficulty: 2,
  scenario: 'A táblázat négy nyolcadikos futó 400 méteren elért idejét mutatja (perc:másodperc,századmásodperc formátumban).',
  question: 'Hány másodperccel volt gyorsabb az első helyezett a második helyezettnél?',
  visual: {
    type: 'table',
    caption: '400 m-es síkfutás eredményei',
    headers: ['Versenyző', 'Időeredmény'],
    rows: [
      ['Bence', '0:58,40'],
      ['Dávid', '1:01,20'],
      ['Gergő', '0:57,95'],
      ['Milán', '0:58,05']
    ]
  },
  options: ['0,10 másodperccel', '0,45 másodperccel', '0,90 másodperccel', '3,25 másodperccel'],
  answer: '0,10 másodperccel',
  keywords: ['időeredmény', 'összehasonlítás', 'tizedes törtek'],
  solution: `A legkisebb idő a leggyorsabb futás:
1. helyezett: Gergő ($57{,}95\\text{ s}$),
2. helyezett: Milán ($58{,}05\\text{ s}$).

A különbség:
$58{,}05 - 57{,}95 = \\mathbf{0{,}10}\\text{ másodperc}$.

*A 0,45 másodperc Gergő és a harmadik helyezett Bence idejének különbsége.*`
},
{
  id: 'G8-M-T-11',
  slotId: 'M-T-11',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Hektár és négyzetméter',
  difficulty: 3,
  scenario: 'Egy nemzeti park új védett rétjének területe **2,4 hektár** (ha). Tudjuk, hogy $1\\text{ ha} = 10\\,000\\text{ m}^2$.',
  question: 'Hány négyzetméter ez a terület?',
  options: ['24 000 m²', '2 400 m²', '240 000 m²', '240 m²'],
  answer: '24 000 m²',
  keywords: ['mértékegység-átváltás', 'hektár', 'terület'],
  solution: `Mivel $1\\text{ ha} = 10\\,000\\text{ m}^2$, a hektárban megadott értéket $10\\,000$-rel szorozzuk:

$2{,}4 \\cdot 10\\,000 = \\mathbf{24\\,000}\\text{ m}^2$.

*Gyakori hiba az $1\\text{ ha} = 1000\\text{ m}^2$ váltószám használata, amely 2 400 m²-t adna.*`
},
{
  id: 'G8-M-T-12',
  slotId: 'M-T-12',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.1',
  title: 'Kötéldarabok — legnagyobb közös osztó',
  difficulty: 3,
  scenario: 'Egy táborban két kötelet — egy **48 m** és egy **72 m** hosszút — egyforma, a lehető leghosszabb darabokra szeretnének vágni úgy, hogy ne maradjon hulladék.',
  question: 'Milyen hosszú lesz egy-egy kötéldarab?',
  options: ['24 m', '12 m', '16 m', '144 m'],
  answer: '24 m',
  keywords: ['legnagyobb közös osztó', 'lnko', 'oszthatóság'],
  solution: `A két hossz legnagyobb közös osztóját keressük:
- $48 = 2^4 \\cdot 3$,
- $72 = 2^3 \\cdot 3^2$.

A közös prímtényezők legkisebb hatványainak szorzata:
$\\text{lnko}(48; 72) = 2^3 \\cdot 3 = 8 \\cdot 3 = \\mathbf{24}\\text{ m}$.

*A 12 m is közös osztó, de nem a legnagyobb; a 144 m a legkisebb közös többszörös.*`
},
{
  id: 'G8-M-T-13',
  slotId: 'M-T-13',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.2',
  thinkingSub: '1.2',
  title: 'Intervallumba eső racionális szám',
  difficulty: 2,
  scenario: 'A −1,5 és a −0,8 közötti nyílt intervallumba eső számokat vizsgáljuk a számegyenesen.',
  question: 'Az alábbiak közül melyik szám esik a **−1,5** és **−0,8** közé?',
  visual: {
    type: 'numberLine',
    min: -2,
    max: 0,
    divisions: 10,
    labelEvery: 5,
    points: []
  },
  options: ['−1,25', '−1,6', '−0,75', '−0,5'],
  answer: '−1,25',
  keywords: ['intervallum', 'negatív számok', 'összehasonlítás'],
  solution: `A keresett számra igaznak kell lennie, hogy $-1{,}5 < x < -0{,}8$.

Negatív számoknál a nagyobb abszolút értékű szám a kisebb:
- $-1{,}6 < -1{,}5$ (balra esik),
- $-0{,}75 > -0{,}8$ és $-0{,}5 > -0{,}8$ (jobbra esnek),
- $-1{,}5 < \\mathbf{-1{,}25} < -0{,}8$ (az intervallumba esik).`
},
{
  id: 'G8-M-T-14',
  slotId: 'M-T-14',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Szavatossági idő a naptárban',
  difficulty: 2,
  scenario: 'Egy doboz túródesszertet **április 19-én** gyártottak. A csomagolás szerint a gyártástól számítva **18 napig** fogyasztható. (Április 30 napos.)',
  question: 'Melyik napon jár le a szavatossági ideje?',
  options: ['május 7.', 'május 6.', 'május 8.', 'május 9.'],
  answer: 'május 7.',
  keywords: ['naptár', 'időszámítás'],
  solution: `Április $30$ napos, így április $19$-től a hónap végéig:
$30 - 19 = 11$ nap telik el.

A fennmaradó napok száma májusban:
$18 - 11 = 7$ nap, vagyis a szavatossági idő **május 7-én** jár le.

*A május 6. akkor jönne ki, ha áprilist 31 naposnak számolnánk.*`
},
{
  id: 'G8-M-T-15',
  slotId: 'M-T-15',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Műveleti sorrend hatványokkal',
  difficulty: 4,
  scenario: 'Adott az alábbi számszerű kifejezés: $12 - 3^2 \\cdot 2 + (-4)^2$.',
  question: 'Mennyi a kifejezés értéke?',
  options: ['10', '−22', '22', '16'],
  answer: '10',
  keywords: ['műveleti sorrend', 'hatványozás', 'negatív számok'],
  solution: `A műveleti sorrend: először a hatványozás, majd a szorzás, végül az összeadás és kivonás balról jobbra.

1. Hatványozás: $3^2 = 9$ és $(-4)^2 = (-4) \\cdot (-4) = 16$.
2. Szorzás: $9 \\cdot 2 = 18$.
3. Kivonás és összeadás: $12 - 18 + 16 = -6 + 16 = \\mathbf{10}$.

*A −22 akkor jönne ki, ha a $(-4)^2$-t tévesen $-16$-nak számolnánk.*`
},
{
  id: 'G8-M-T-16',
  slotId: 'M-T-16',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.5',
  title: 'Mérőhenger — milliliter és köbdeciméter',
  difficulty: 2,
  scenario: 'A kísérlethez desztillált vizet töltöttek egy mérőhengerbe. A skála milliliterben ($1\\text{ ml} = 1\\text{ cm}^3$) mutatja a folyadék térfogatát.',
  question: 'Hány $\\text{dm}^3$ (liter) víz van a mérőhengerben?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1000,
    step: 100,
    value: 650,
    unit: 'ml',
    label: 'Mérőhenger térfogata'
  },
  options: ['0,65 dm³', '6,5 dm³', '0,065 dm³', '65 dm³'],
  answer: '0,65 dm³',
  keywords: ['skála', 'űrtartalom', 'mértékegység-átváltás'],
  solution: `A mérőhenger **650 ml** ($= 650\\text{ cm}^3$) vizet mutat.

Mivel $1\\text{ dm}^3 = 1\\text{ liter} = 1000\\text{ ml} = 1000\\text{ cm}^3$:
$650 : 1000 = \\mathbf{0{,}65}\\text{ dm}^3$.`
},
{
  id: 'G8-M-T-17',
  slotId: 'M-T-17',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.2',
  thinkingSub: '1.4',
  title: 'Akciós kerékpársisak',
  difficulty: 2,
  scenario: 'Egy sportboltban szezonvégi leárazást tartanak. A kerékpársisak árcédulájának adatai a képen láthatók.',
  question: 'Hány forinttal lett olcsóbb a sisak az akcióban?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Eredeti ár',
        price: '16 000 Ft'
      },
      {
        label: 'Kedvezmény',
        price: '15%'
      }
    ]
  },
  options: ['2 400 Ft', '13 600 Ft', '1 600 Ft', '3 200 Ft'],
  answer: '2 400 Ft',
  keywords: ['százalékérték', 'kedvezmény', 'akció'],
  solution: `A $16\\,000\\text{ Ft}$ $15\\%$-a a kedvezmény összege:
- $10\\% = 1\\,600\\text{ Ft}$,
- $5\\% = 800\\text{ Ft}$,
- $15\\% = 1\\,600 + 800 = \\mathbf{2\\,400}\\text{ Ft}$.

*(Vagy egy lépésben: $16\\,000 \\cdot 0{,}15 = 2\\,400\\text{ Ft}$.) A 13 600 Ft már a csökkentett ár, nem a kedvezmény!*`
},
{
  id: 'G8-M-T-18',
  slotId: 'M-T-18',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.3',
  thinkingSub: '1.4',
  title: 'Sajtos tészta receptje',
  difficulty: 1,
  scenario: 'A receptkártyán a hozzávalók **1 főre** vannak megadva. A hétvégi ebédre **6 főre** főznek.',
  question: 'Hány gramm sajtra lesz szükség 6 főre?',
  visual: {
    type: 'recipe',
    servingsOriginal: 1,
    servingsTarget: 6,
    ingredients: [
      {
        name: 'Tészta',
        amount: 120,
        unit: 'g'
      },
      {
        name: 'Sajt',
        amount: 45,
        unit: 'g'
      },
      {
        name: 'Tejföl',
        amount: 35,
        unit: 'g'
      }
    ],
    highlight: 'Sajt'
  },
  options: ['270 g', '240 g', '720 g', '210 g'],
  answer: '270 g',
  keywords: ['arányszámítás', 'recept', 'szorzás'],
  solution: `1 főre $45\\text{ g}$ sajt kell, ezért $6$ főre ennek hatszorosa:

$45 \\cdot 6 = \\mathbf{270}\\text{ g}$.

*A 720 g a tészta, a 210 g pedig a tejföl mennyisége 6 főre.*`
},
{
  id: 'G8-M-T-19',
  slotId: 'M-T-19',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.4',
  thinkingSub: '1.4',
  title: 'Térképes méretarány',
  difficulty: 3,
  scenario: 'Egy turistatérkép méretaránya **1 : 25 000**. A térképen két kilátó távolsága pontosan **6 cm**.',
  question: 'Hány kilométer a két kilátó valódi távolsága légvonalban?',
  options: ['1,5 km', '15 km', '0,15 km', '2,5 km'],
  answer: '1,5 km',
  keywords: ['méretarány', 'térkép', 'mértékegység-átváltás'],
  solution: `Az $1 : 25\\,000$ méretarány azt jelenti, hogy $1\\text{ cm}$ a térképen a valóságban $25\\,000\\text{ cm} = 250\\text{ m}$.

Így $6\\text{ cm}$ a valóságban:
$6 \\cdot 250\\text{ m} = 1\\,500\\text{ m} = \\mathbf{1{,}5}\\text{ km}$.

*Ellenőrzés centiméterben: $6 \\cdot 25\\,000 = 150\\,000\\text{ cm}$, és $1\\text{ km} = 100\\,000\\text{ cm}$.*`
},
{
  id: 'G8-M-T-20',
  slotId: 'M-T-20',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Henger alakú esővízgyűjtő',
  difficulty: 3,
  scenario: 'Egy henger alakú esővízgyűjtő hordó alapkörének sugara **r = 5 dm**, magassága **m = 10 dm**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
  question: 'Hány liter víz fér a hordóba, ha színültig megtelik?',
  visual: {
    type: 'cylinder',
    rLabel: 'r = 5 dm',
    hLabel: 'm = 10 dm',
    label: 'Esővízgyűjtő hordó'
  },
  options: ['785 liter', '314 liter', '157 liter', '1 570 liter'],
  answer: '785 liter',
  keywords: ['henger', 'térfogat', 'liter'],
  solution: `A henger térfogata $V = r^2 \\cdot \\pi \\cdot m$:

$V = 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785}\\text{ dm}^3$.

Mivel $1\\text{ dm}^3 = 1\\text{ liter}$, a hordóba **785 liter** víz fér.

*A 314 liter akkor jönne ki, ha $r^2$ helyett $2r$-rel szoroznánk (kerületképlet).*`
},
{
  id: 'G8-M-T-21',
  slotId: 'M-T-21',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.4',
  title: 'Csillagászati távolság normálalakból',
  difficulty: 2,
  scenario: 'A Föld és a Hold távolsága a Hold földtávoli pontjában megközelítőleg **$4{,}05 \\cdot 10^5$ km**.',
  question: 'Hány kilométer ez a távolság közönséges alakban leírva?',
  options: ['405 000 km', '40 500 km', '4 050 000 km', '4 050 km'],
  answer: '405 000 km',
  keywords: ['normálalak', 'hatványozás', 'helyi érték'],
  solution: `Mivel $10^5 = 100\\,000$, a tizedesvesszőt $5$ helyi értékkel jobbra toljuk:

$4{,}05 \\cdot 100\\,000 = \\mathbf{405\\,000}\\text{ km}$.

*Két lépésben: $4{,}05 \\cdot 100 = 405$, majd még három nulla kerül a végére.*`
},
{
  id: 'G8-M-T-22',
  slotId: 'M-T-22',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Animációs film képkockái',
  difficulty: 2,
  scenario: 'Egy digitális animációban másodpercenként **30 képkocka** pereg le. A diákok egy **2 perc 15 másodperces** rövidfilmet készítenek.',
  question: 'Melyik műveletsorral számolható ki, hogy összesen hány képkockából áll a film?',
  options: ['135 · 30', '2,15 · 60 · 30', '215 · 30', '120 · 15 · 30'],
  answer: '135 · 30',
  keywords: ['műveletsor', 'időátváltás', 'szorzás'],
  solution: `Először váltsuk át a film hosszát másodpercbe:
$2\\text{ perc } 15\\text{ másodperc} = 2 \\cdot 60 + 15 = 120 + 15 = 135\\text{ másodperc}$.

Mivel minden másodpercben $30$ képkocka van, az összes képkocka száma:
$\\mathbf{135 \\cdot 30}$.

*Csapda: 2 perc 15 másodperc NEM 2,15 perc, hanem $2{,}25$ perc!*`
},
{
  id: 'G8-M-T-23',
  slotId: 'M-T-23',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Hűségbónusz a cégnél',
  difficulty: 1,
  scenario: 'Egy vállalatnál a dolgozók a munkaviszonyuk hossza alapján kapnak egyszeri hűségbónuszt az alábbi táblázat szerint.',
  question: 'Mennyi bónuszt kap Eszter, ha a havi fizetése **240 zed**, és idén **15 éve** dolgozik a cégnél?',
  visual: {
    type: 'table',
    caption: 'Hűségbónusz táblázat',
    headers: ['Ledolgozott évek', 'Bónusz összege'],
    rows: [
      ['5 év után', '0,5 havi fizetés'],
      ['10 év után', '1,5 havi fizetés'],
      ['15 év után', '2,5 havi fizetés'],
      ['20 év után', '4 havi fizetés']
    ]
  },
  options: ['600 zed', '360 zed', '480 zed', '960 zed'],
  answer: '600 zed',
  keywords: ['táblázat', 'szorzás', 'tizedes tört'],
  solution: `A táblázatból leolvasható, hogy **15 év** munkaviszony után **2,5 havi fizetés** jár:

$240 \\cdot 2{,}5 = 240 \\cdot 2 + 240 \\cdot 0{,}5 = 480 + 120 = \\mathbf{600}\\text{ zed}$.`
},
{
  id: 'G8-M-T-24',
  slotId: 'M-T-24',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.3',
  title: 'Tehetségkutató műsorszámai',
  difficulty: 4,
  scenario: 'Az iskolai tehetségkutatón **11 csoport** lép fel. Minden csoport legalább **1**, de legfeljebb **2** műsorszámmal jelentkezhetett. A műsorban összesen **17 produkciót** láthatott a közönség.',
  question: 'Hány csoport készült két műsorszámmal?',
  options: ['6', '5', '7', '11'],
  answer: '6',
  keywords: ['maradék', 'logikus számlálás', 'kivonás'],
  solution: `Mivel mind a $11$ csoport előad legalább $1$ műsorszámot, ez már $11$ produkció.

A fennmaradó produkciók száma:
$17 - 11 = \\mathbf{6}$.

Mivel egy csoport legfeljebb még $1$ további műsorszámot adhatott elő, pontosan **6 csoport** készült két műsorszámmal (és $11 - 6 = 5$ csoport eggyel).`
},
{
  id: 'G8-M-T-25',
  slotId: 'M-T-25',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.4',
  title: 'Két üstökös találkozása',
  difficulty: 3,
  scenario: 'Két visszatérő üstökös **2024-ben** egyszerre volt látható az égbolton. Az A üstökös **6 évente**, a B üstökös **8 évente** tér vissza.',
  question: 'Melyik évben lesznek legközelebb újra egyszerre láthatók?',
  visual: {
    type: 'timelineYears',
    start: 2024,
    end: 2036,
    series: [
      {
        label: 'A (6 év)',
        step: 6,
        color: '#2563eb'
      },
      {
        label: 'B (8 év)',
        step: 8,
        color: '#ef4444'
      }
    ]
  },
  options: ['2048-ban', '2038-ban', '2072-ben', '2040-ben'],
  answer: '2048-ban',
  keywords: ['legkisebb közös többszörös', 'lkkt', 'időszámítás'],
  solution: `A két periódus legkisebb közös többszörösét keressük:
- $6$ többszörösei: $6, 12, 18, \\mathbf{24}, 30, \\dots$
- $8$ többszörösei: $8, 16, \\mathbf{24}, 32, \\dots$

Tehát $\\text{lkkt}(6; 8) = 24$ év múlva találkoznak újra:
$2024 + 24 = \\mathbf{2048}$-ban.

*A 2072 a két szám szorzatával ($6 \\cdot 8 = 48$ év) számolna, nem a legkisebb közös többszörössel.*`
},
{
  id: 'G8-M-T-26',
  slotId: 'M-T-26',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.4',
  thinkingSub: '1.2',
  title: 'Tört, tizedestört és százalék',
  difficulty: 1,
  scenario: 'Egy iskola diákönkormányzati szavazásán a szavazók $\\frac{5}{8}$-a az őszi biciklitúrát támogatta.',
  question: 'Melyik tizedestört és százalék felel meg ennek az aránynak?',
  options: ['0,58 és 58%', '0,625 és 62,5%', '0,65 és 65%', '0,85 és 85%'],
  answer: '0,625 és 62,5%',
  keywords: ['közönséges tört', 'tizedestört', 'százalék'],
  solution: `A közönséges törtet osztással váltjuk tizedestörtbe:
$$\\frac{5}{8} = 5 : 8 = 0{,}625$$

Százalékba váltáshoz 100-zal szorzunk:
$$0{,}625 \\cdot 100\\% = \\mathbf{62{,}5\\%}$$

*A 0,58 gyakori tévesztés: a számláló és a nevező számjegyeit nem szabad egyszerűen egymás mellé írni.*`
},
{
  id: 'G8-M-T-27',
  slotId: 'M-T-27',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.2',
  thinkingSub: '1.4',
  title: 'Kördiagram — osztálypénz felhasználása',
  difficulty: 2,
  scenario: 'A 8. b osztály **60 000 Ft**-ot költött a tanév végi kirándulásra. A kördiagram a kiadások százalékos megoszlását mutatja.',
  question: 'Hány forintot költött az osztály **belépőkre**?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Szállás',
        value: 45,
        color: '#2563eb'
      },
      {
        label: 'Belépők',
        value: 35,
        color: '#16a34a'
      },
      {
        label: 'Utazás',
        value: 12,
        color: '#f59e0b'
      },
      {
        label: 'Egyéb',
        value: 8,
        color: '#64748b'
      }
    ]
  },
  options: ['18 000 Ft', '21 000 Ft', '24 000 Ft', '27 000 Ft'],
  answer: '21 000 Ft',
  keywords: ['kördiagram', 'százalékérték', 'adatleolvasás'],
  solution: `A kördiagramról leolvasható, hogy a belépők az összkiadás **35%**-át teszik ki.

Százalékérték számítása:
$$60\\,000 \\cdot 0{,}35 = 600 \\cdot 35 = \\mathbf{21\\,000\\text{ Ft}}$$

*A 27 000 Ft a szállás (45%) költsége lenne.*`
},
{
  id: 'G8-M-T-28',
  slotId: 'M-T-28',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Sebesség átváltása',
  difficulty: 2,
  scenario: 'Egy országúti kerékpáros egyenletes **54 km/h** sebességgel gurul le egy lejtőn.',
  question: 'Hány **m/s** ez a sebesség?',
  options: ['5,4 m/s', '15 m/s', '18 m/s', '194,4 m/s'],
  answer: '15 m/s',
  keywords: ['mértékegység-átváltás', 'sebesség', 'km/h', 'm/s'],
  solution: `Mivel $1\\text{ km} = 1000\\text{ m}$ és $1\\text{ óra} = 3600\\text{ s}$, a váltószám $3{,}6$:
$$54\\text{ km/h} = \\frac{54\\,000\\text{ m}}{3600\\text{ s}} = 54 : 3{,}6 = \\mathbf{15\\text{ m/s}}$$

*A 194,4 m/s akkor adódna, ha osztás helyett megszoroznánk 3,6-del.*`
},
{
  id: 'G8-M-T-29',
  slotId: 'M-T-29',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Esővízgyűjtő tartály — köbméter és liter',
  difficulty: 2,
  scenario: 'Egy kerti esővízgyűjtő hordóba egy zápor után **0,24 m³** víz gyűlt össze.',
  question: 'Hány **liter** víz van a hordóban?',
  visual: {
    type: 'cylinder',
    label: 'V = 0,24 m³'
  },
  options: ['2,4 liter', '24 liter', '240 liter', '2400 liter'],
  answer: '240 liter',
  keywords: ['mértékegység-átváltás', 'térfogat', 'űrtartalom', 'liter'],
  solution: `Tudjuk, hogy $1\\text{ m}^3 = 1000\\text{ dm}^3$ és $1\\text{ dm}^3 = 1\\text{ liter}$, tehát $1\\text{ m}^3 = 1000\\text{ liter}$.

$$0{,}24\\text{ m}^3 = 0{,}24 \\cdot 1000\\text{ liter} = \\mathbf{240\\text{ liter}}$$

*A 24 liter akkor jönne ki, ha 100-zal szoroznánk 1000 helyett (mint a területnél).*`
},
{
  id: 'G8-M-T-30',
  slotId: 'M-T-30',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Műveleti sorrend negatív számokkal',
  difficulty: 3,
  scenario: 'Számítsd ki az alábbi kifejezés értékét: $(-3)^2 - 4 \\cdot (-5)$.',
  question: 'Mennyi a műveletsor eredménye?',
  options: ['−29', '−11', '11', '29'],
  answer: '29',
  keywords: ['műveleti sorrend', 'hatványozás', 'negatív számok'],
  solution: `Először a hatványozást és a szorzást végezzük el, majd a kivonást:
- $(-3)^2 = (-3) \\cdot (-3) = 9$
- $4 \\cdot (-5) = -20$
- $9 - (-20) = 9 + 20 = \\mathbf{29}$

*A −11 akkor jönne ki, ha 9 − 20-at számolnánk; a −29 pedig akkor, ha a $(-3)^2$-et hibásan −9-nek vennénk.*`
},
{
  id: 'G8-M-T-31',
  slotId: 'M-T-31',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Hátizsák pakolása — műveletsor felírása',
  difficulty: 2,
  scenario: 'Bence egynapos túrára csomagol. Az alábbi táblázat mutatja, miből hány darabot tesz a hátizsákjába, és egy-egy darabnak mekkora a tömege.',
  question: 'Melyik műveletsorral számolható ki a felszerelések össztömege kilogrammban?',
  visual: {
    type: 'table',
    caption: 'A hátizsák tartalma',
    headers: ['Felszerelés', 'Tömeg (kg/db)', 'Darabszám (db)'],
    rows: [
      ['Kulacs (vízzel)', '0,75', '2'],
      ['Szendvics', '0,25', '3'],
      ['Esőkabát', '0,4', '1'],
      ['Gyümölcs', '0,35', '2']
    ]
  },
  options: [
    '0,75 + 0,25 + 0,4 + 0,35',
    '2 + 3 + 1 + 2',
    '0,75 · 2 + 0,25 · 3 + 0,4 · 1 + 0,35 · 2',
    '(0,75 + 0,25 + 0,4 + 0,35) · (2 + 3 + 1 + 2)'
  ],
  answer: '0,75 · 2 + 0,25 · 3 + 0,4 · 1 + 0,35 · 2',
  keywords: ['műveletsor', 'táblázat', 'össztömeg'],
  solution: `Minden felszerelésből az egy darab tömegét meg kell szorozni a darabszámmal, majd ezeket a szorzatokat összeadni:
$$0{,}75 \\cdot 2 + 0{,}25 \\cdot 3 + 0{,}4 \\cdot 1 + 0{,}35 \\cdot 2$$

*A negyedik opció tévesen minden darabot minden tömeggel megszorozna.*`
},
{
  id: 'G8-M-T-32',
  slotId: 'M-T-32',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Kör alakú futópálya kerülete',
  difficulty: 3,
  scenario: 'Egy sporttelep bemelegítő köre szabályos kör alakú, sugara **25 m**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
  question: 'Milyen hosszú egy teljes kör a pályán?',
  visual: {
    type: 'figure',
    width: 8,
    height: 8,
    shapes: [
      {
        kind: 'circle',
        c: [4, 4],
        r: 3,
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'line',
        from: [4, 4],
        to: [7, 4],
        color: '#ef4444',
        width: 2.5
      },
      {
        kind: 'point',
        at: [4, 4],
        color: '#0f172a'
      },
      {
        kind: 'text',
        at: [5.5, 4.55],
        text: 'r = 25 m',
        color: '#b91c1c'
      }
    ]
  },
  options: ['78,5 m', '157 m', '314 m', '1962,5 m'],
  answer: '157 m',
  keywords: ['kör', 'kerület', 'sugár'],
  solution: `A kör kerülete $K = 2 \\cdot r \\cdot \\pi$:
$$K = 2 \\cdot 25 \\cdot 3{,}14 = 50 \\cdot 3{,}14 = \\mathbf{157\\text{ m}}$$

*A 78,5 m a félkör hossza ($r \\cdot \\pi$), az 1962,5 m pedig a kör területének számértéke ($r^2 \\cdot \\pi$).*`
},
{
  id: 'G8-M-T-33',
  slotId: 'M-T-33',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Henger alakú fémdoboz térfogata',
  difficulty: 4,
  scenario: 'Egy henger alakú tárolódoboz alaplapjának sugara **5 cm**, magassága **10 cm**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
  question: 'Mekkora a fémdoboz térfogata?',
  visual: {
    type: 'cylinder',
    rLabel: 'r = 5 cm',
    hLabel: 'm = 10 cm'
  },
  options: ['157 cm³', '314 cm³', '785 cm³', '1570 cm³'],
  answer: '785 cm³',
  keywords: ['henger', 'térfogat', 'behelyettesítés'],
  solution: `A henger térfogata $V = r^2 \\cdot \\pi \\cdot m$:
$$V = 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785\\text{ cm}^3}$$

*A 314 cm³ a henger palástjának területe ($2 \\cdot r \\cdot \\pi \\cdot m$), a 157 cm³ pedig akkor adódik, ha elfelejtjük négyzetre emelni a sugarat.*`
},
{
  id: 'G8-M-T-34',
  slotId: 'M-T-34',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Videóvágás — képkockák száma',
  difficulty: 2,
  scenario: 'Egy természetfilmben 1 másodperc alatt pontosan **30 képkocka** jelenik meg. Zsófi egy **2 perc 15 másodperces** jelenetet vág meg.',
  question: 'Melyik műveletsorral számolható ki a jelenet összes képkockájának száma?',
  options: ['2,15 · 60 · 30', '2 · 15 · 30', '135 · 30', '215 · 30'],
  answer: '135 · 30',
  keywords: ['számolás idővel', 'mértékegység-átváltás', 'műveletsor'],
  solution: `Először váltsuk át az időtartamot másodpercbe ($1\\text{ perc} = 60\\text{ másodperc}$):
$$2\\text{ perc } 15\\text{ mp} = 2 \\cdot 60 + 15 = 120 + 15 = 135\\text{ mp}$$

Mivel másodpercenként 30 képkocka van, a helyes műveletsor: $\\mathbf{135 \\cdot 30}$.

*A 2,15 · 60 hibás: 15 másodperc nem 0,15 perc, hanem negyed perc (0,25 perc).*`
},
{
  id: 'G8-M-T-35',
  slotId: 'M-T-35',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Szavatossági idő — naptári számolás',
  difficulty: 2,
  scenario: 'Egy doboz friss tej május 19-én készült, és a gyártástól számított **16 napig** fogyasztható. (Május 31 napos.)',
  question: 'Melyik napon jár le a tej szavatossága?',
  options: ['június 3.', 'június 4.', 'június 5.', 'június 6.'],
  answer: 'június 4.',
  keywords: ['naptár', 'számolás idővel', 'hónapváltás'],
  solution: `Május 31 napos, ezért május 19-től a hónap végéig $31 - 19 = 12$ nap telik el.

A 16 napból még $16 - 12 = 4$ nap marad júniusra, így a szavatosság **június 4-én** jár le.

*A június 5. akkor adódna, ha májust tévesen 30 naposnak vennénk.*`
},
{
  id: 'G8-M-T-36',
  slotId: 'M-T-36',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.1',
  thinkingSub: '1.4',
  title: 'Hőmérséklet-emelkedés télen',
  difficulty: 1,
  scenario: 'Egy hegyi meteorológiai állomáson hajnalban **−14 °C**-ot, délután pedig **+6 °C**-ot mértek.',
  question: 'Hány °C-kal volt melegebb délután, mint hajnalban?',
  visual: {
    type: 'numberLine',
    min: -20,
    max: 10,
    divisions: 15,
    labelEvery: 5,
    points: [
      {
        x: -14,
        label: 'Hajnal'
      },
      {
        x: 6,
        label: 'Délután'
      }
    ]
  },
  options: ['8 °C', '14 °C', '20 °C', '−20 °C'],
  answer: '20 °C',
  keywords: ['számegyenes', 'negatív számok', 'különbség'],
  solution: `A két hőmérséklet különbsége a számegyenesen mért távolságuk:
$$6 - (-14) = 6 + 14 = \\mathbf{20\\text{ °C}}$$

*A 8 °C akkor adódna, ha 14 − 6-ot számolnánk, figyelmen kívül hagyva a mínusz előjelet.*`
},
{
  id: 'G8-M-T-37',
  slotId: 'M-T-37',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.2',
  thinkingSub: '1.6',
  title: 'Triatlonváltó összeállítása',
  difficulty: 2,
  scenario: 'Egy sportklub három versenyzője közül választja ki a triatlonváltó tagjait. Az alábbi táblázat a legjobb időeredményeiket mutatja (perc:másodperc,tized). Minden számban a **leggyorsabb** versenyző indul.',
  question: 'Milyen sorrendben induljanak a versenyzők (úszás – kerékpár – futás)?',
  visual: {
    type: 'table',
    caption: 'Legjobb időeredmények (perc:mp,tized)',
    headers: ['Versenyző', 'Úszás', 'Kerékpár', 'Futás'],
    rows: [
      ['Dóra', '12:45,8', '38:12,4', '21:08,5'],
      ['Eszter', '12:49,2', '37:58,9', '21:14,1'],
      ['Fanni', '13:02,0', '38:04,3', '20:59,7']
    ]
  },
  options: [
    'Dóra – Eszter – Fanni',
    'Dóra – Fanni – Eszter',
    'Fanni – Eszter – Dóra',
    'Eszter – Dóra – Fanni'
  ],
  answer: 'Dóra – Eszter – Fanni',
  keywords: ['időeredmény', 'összehasonlítás', 'táblázat'],
  solution: `A leggyorsabb mindig a **legkisebb** időeredmény:
- **Úszás:** 12:45,8 < 12:49,2 < 13:02,0 → **Dóra**
- **Kerékpár:** 37:58,9 < 38:04,3 < 38:12,4 → **Eszter**
- **Futás:** 20:59,7 < 21:08,5 < 21:14,1 → **Fanni**

A helyes sorrend tehát: **Dóra – Eszter – Fanni**.`
},
{
  id: 'G8-M-T-38',
  slotId: 'M-T-38',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.3',
  thinkingSub: '1.4',
  title: 'Üzemanyag-fogyasztás',
  difficulty: 3,
  scenario: 'Egy személyautó átlagos fogyasztása **6,4 liter** minden **100 km**-en.',
  question: 'Hány liter üzemanyagot fogyaszt az autó egy **350 km**-es úton?',
  options: ['19,2 liter', '22,4 liter', '24,6 liter', '25,6 liter'],
  answer: '22,4 liter',
  keywords: ['arányszámítás', 'egyenes arányosság', 'fogyasztás'],
  solution: `A 350 km a 100 km-nek $350 : 100 = 3{,}5$-szöröse, ezért a fogyasztás is 3,5-szöröse lesz:
$$3{,}5 \\cdot 6{,}4 = 3 \\cdot 6{,}4 + 0{,}5 \\cdot 6{,}4 = 19{,}2 + 3{,}2 = \\mathbf{22{,}4\\text{ liter}}$$

*A 19,2 liter csak 300 km-re, a 25,6 liter pedig 400 km-re vonatkozik.*`
},
{
  id: 'G8-M-T-39',
  slotId: 'M-T-39',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.6',
  title: 'Nemzetközi videóhívás — időzónák',
  difficulty: 2,
  scenario: 'A táblázat négy város téli időzónáját mutatja a greenwichi időhöz (UTC) képest. Egy online diáktalálkozó **budapesti idő szerint 15:30-kor** kezdődik.',
  question: 'Hány óra van ekkor **New Yorkban**?',
  visual: {
    type: 'table',
    caption: 'Időzónák (téli időszámítás)',
    headers: ['Város', 'Időzóna'],
    rows: [
      ['New York', 'UTC−5'],
      ['London', 'UTC+0'],
      ['Budapest', 'UTC+1'],
      ['Tokió', 'UTC+9']
    ]
  },
  options: ['08:30', '09:30', '10:30', '21:30'],
  answer: '09:30',
  keywords: ['időzóna', 'számolás idővel', 'negatív számok'],
  solution: `Budapest (UTC+1) és New York (UTC−5) között az időeltolódás:
$$1 - (-5) = 6\\text{ óra}$$

New Yorkban 6 órával **kevesebb** van, mint Budapesten:
$$15{:}30 - 6\\text{ óra} = \\mathbf{09{:}30}$$

*A 10:30 akkor jönne ki, ha csak 5 órát vonnánk le; a 21:30 pedig akkor, ha kivonás helyett összeadnánk.*`
},
{
  id: 'G8-M-T-40',
  slotId: 'M-T-40',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Sportegyesületi hűségbónusz',
  difficulty: 2,
  scenario: 'Egy sportegyesület a tagsági évek száma alapján éves hűségbónuszt ad a táblázat szerint. Gábor havi tagdíja **6400 Ft**, és idén **15 éve** tagja az egyesületnek.',
  question: 'Mekkora hűségbónuszt kap Gábor?',
  visual: {
    type: 'table',
    caption: 'Hűségbónusz a tagsági évek után',
    headers: ['Tagsági idő', 'Bónusz mértéke'],
    rows: [
      ['5 év után', '1,5 havi tagdíj'],
      ['10 év után', '2,5 havi tagdíj'],
      ['15 év után', '3,5 havi tagdíj'],
      ['20 év után', '5 havi tagdíj']
    ]
  },
  options: ['16 000 Ft', '22 400 Ft', '32 000 Ft', '96 000 Ft'],
  answer: '22 400 Ft',
  keywords: ['táblázat', 'szorzás', 'tizedestört'],
  solution: `A táblázatból leolvasható, hogy 15 év tagság után **3,5 havi tagdíj** jár:
$$3{,}5 \\cdot 6400 = 3 \\cdot 6400 + 0{,}5 \\cdot 6400 = 19\\,200 + 3200 = \\mathbf{22\\,400\\text{ Ft}}$$

*A 16 000 Ft a 10 éves, a 32 000 Ft a 20 éves bónusz; a 96 000 Ft pedig 15 · 6400 lenne.*`
},
{
  id: 'G8-M-T-41',
  slotId: 'M-T-41',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.4',
  thinkingSub: '1.4',
  title: 'Turistatérkép méretaránya',
  difficulty: 3,
  scenario: 'Egy turistatérkép méretaránya **1 : 25 000**. Két kilátó távolsága a térképen **6,4 cm**.',
  question: 'Hány **kilométer** a két kilátó légvonalbeli távolsága a valóságban?',
  options: ['0,16 km', '1,6 km', '16 km', '160 km'],
  answer: '1,6 km',
  keywords: ['méretarány', 'térkép', 'mértékegység-átváltás'],
  solution: `A $1 : 25\\,000$ méretarány azt jelenti, hogy $1\\text{ cm}$ a térképen $25\\,000\\text{ cm}$ a valóságban.

$$6{,}4 \\cdot 25\\,000\\text{ cm} = 160\\,000\\text{ cm}$$

Átváltva méterbe, majd kilométerbe ($1\\text{ km} = 100\\,000\\text{ cm}$):
$$160\\,000\\text{ cm} = 1600\\text{ m} = \\mathbf{1{,}6\\text{ km}}$$`
},
{
  id: 'G8-M-T-42',
  slotId: 'M-T-42',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.2',
  title: 'Oszthatóság 36-tal',
  difficulty: 3,
  scenario: 'Egy négyjegyű szám akkor osztható **36-tal**, ha 4-gyel és 9-cel is osztható.',
  question: 'Melyik szám osztható 36-tal az alábbiak közül?',
  options: ['2340', '2342', '2344', '2349'],
  answer: '2340',
  keywords: ['oszthatósági szabályok', '4-gyel oszthatóság', '9-cel oszthatóság'],
  solution: `Ellenőrizzük mindkét feltételt:
- **4-gyel oszthatóság** (az utolsó két jegyből álló szám osztható 4-gyel): a 40 és a 44 osztható 4-gyel, a 42 és a 49 nem.
- **9-cel oszthatóság** (a számjegyek összege osztható 9-cel):
  - $2340$: $2 + 3 + 4 + 0 = 9$ (osztható 9-cel ✓)
  - $2344$: $2 + 3 + 4 + 4 = 13$ (nem osztható 9-cel ✗)

Tehát a **2340** osztható 36-tal ($2340 : 36 = 65$).`
},
{
  id: 'G8-M-T-43',
  slotId: 'M-T-43',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.4',
  title: 'Világítótornyok — legkisebb közös többszörös',
  difficulty: 3,
  scenario: 'Két világítótorony fénye 20:00-kor egyszerre villan fel. Az egyik **12 másodpercenként**, a másik **18 másodpercenként** ad fényjelet.',
  question: 'Hány másodperc múlva villannak fel legközelebb újra egyszerre?',
  options: ['6 másodperc', '30 másodperc', '36 másodperc', '216 másodperc'],
  answer: '36 másodperc',
  keywords: ['legkisebb közös többszörös', 'lkkt', 'periódus'],
  solution: `A két szám legkisebb közös többszörösét keressük:
- 12 többszörösei: 12, 24, **36**, 48, ...
- 18 többszörösei: 18, **36**, 54, ...

$$\\operatorname{lkkt}(12; 18) = \\mathbf{36\\text{ másodperc}}$$

*A 6 a két szám legnagyobb közös osztója (lnko), a 216 pedig a szorzatuk ($12 \\cdot 18$).*`
},
{
  id: 'G8-M-T-44',
  slotId: 'M-T-44',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.4',
  title: 'Virágcsokrok — legnagyobb közös osztó',
  difficulty: 3,
  scenario: 'Egy virágüzletben **48 szál** tulipánból és **72 szál** nárciszból szeretnének egyforma csokrokat kötni úgy, hogy minden virágot felhasználjanak.',
  question: 'Legfeljebb hány egyforma csokor készíthető?',
  options: ['12', '16', '24', '36'],
  answer: '24',
  keywords: ['legnagyobb közös osztó', 'lnko', 'oszthatóság'],
  solution: `A 48 és a 72 legnagyobb közös osztóját keressük:
- $48 = 2^4 \\cdot 3$
- $72 = 2^3 \\cdot 3^2$

A közös prímtényezők kisebb kitevőjű szorzata:
$$\\operatorname{lnko}(48; 72) = 2^3 \\cdot 3 = 8 \\cdot 3 = \\mathbf{24}$$

Így legfeljebb **24** csokor készülhet (mindegyikben 2 tulipán és 3 nárcisz lesz).`
},
{
  id: 'G8-M-T-45',
  slotId: 'M-T-45',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.3',
  title: 'Szavalóverseny — nevezések száma',
  difficulty: 4,
  scenario: 'Egy kerületi szavalóversenyre **11 iskola** nevezett. Minden iskola legalább 1, de legfeljebb 2 diákot küldhetett. Összesen **17 diák** indult a versenyen.',
  question: 'Hány iskola küldött két diákot?',
  options: ['5', '6', '8', '11'],
  answer: '6',
  keywords: ['maradék', 'logikai következtetés', 'osztás'],
  solution: `Minden iskola küldött legalább 1 diákot, ez $11 \\cdot 1 = 11$ diák.

A fennmaradó $17 - 11 = \\mathbf{6}$ diák mind olyan iskolából érkezett, amelyik második diákot is nevezett.

*Ellenőrzés:* 6 iskola 2 diákot ($6 \\cdot 2 = 12$) és 5 iskola 1 diákot ($5 \\cdot 1 = 5$) küldött; összesen $12 + 5 = 17$ diák.`
},
{
  id: 'G8-M-T-46',
  slotId: 'M-T-46',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.2',
  thinkingSub: '1.2',
  title: 'Egész számok két tizedestört között',
  difficulty: 2,
  scenario: 'A számegyenesen kijelöltük a **−3,5** és a **2,5** helyét.',
  question: 'Hány **egész szám** esik a −3,5 és a 2,5 közé?',
  visual: {
    type: 'numberLine',
    min: -5,
    max: 5,
    divisions: 10,
    labelEvery: 1,
    points: [
      {
        x: -3.5,
        label: '−3,5'
      },
      {
        x: 2.5,
        label: '2,5'
      }
    ]
  },
  options: ['5', '6', '7', '8'],
  answer: '6',
  keywords: ['intervallum', 'egész számok', 'számegyenes'],
  solution: `Soroljuk fel a $-3{,}5$-nél nagyobb és $2{,}5$-nél kisebb egész számokat:
$$-3,\\ -2,\\ -1,\\ 0,\\ 1,\\ 2$$

Ez összesen **6** egész szám.

*Az 5 akkor jönne ki, ha kihagynánk a 0-t — a 0 is egész szám!*`
},
{
  id: 'G8-M-T-47',
  slotId: 'M-T-47',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.2',
  title: 'Föld–Hold távolság normálalakban',
  difficulty: 2,
  scenario: 'A Föld és a Hold átlagos távolsága körülbelül **384 000 km**.',
  question: 'Melyik ennek a számnak a helyes **normálalakja**?',
  options: ['38,4 · 10⁴', '3,84 · 10⁵', '3,84 · 10⁶', '0,384 · 10⁶'],
  answer: '3,84 · 10⁵',
  keywords: ['normálalak', 'hatvány', 'helyi érték'],
  solution: `Normálalakban a számot $a \\cdot 10^n$ alakba írjuk, ahol $1 \\le a < 10$.

A $384\\,000$-ben a tizedesvesszőt 5 helyi értékkel balra toljuk:
$$384\\,000 = \\mathbf{3{,}84 \\cdot 10^5}$$

*A $38{,}4 \\cdot 10^4$ és a $0{,}384 \\cdot 10^6$ értéke ugyanakkora, de nem normálalak, mert az első tényező nem 1 és 10 közé esik.*`
},
{
  id: 'G8-M-T-48',
  slotId: 'M-T-48',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.2',
  title: 'Negatív kitevős normálalak',
  difficulty: 4,
  scenario: 'Egy esőcsepp tömege normálalakban $4{,}5 \\cdot 10^{-2}\\text{ g}$.',
  question: 'Mennyi ez hagyományos tizedestört alakban?',
  options: ['0,45 g', '0,045 g', '0,0045 g', '450 g'],
  answer: '0,045 g',
  keywords: ['normálalak', 'negatív kitevő', 'tizedestört'],
  solution: `A $10^{-2} = \\frac{1}{100} = 0{,}01$, vagyis a tizedesvesszőt 2 helyi értékkel balra toljuk:
$$4{,}5 \\cdot 10^{-2} = 4{,}5 : 100 = \\mathbf{0{,}045\\text{ g}}$$

*A 0,0045 g a $4{,}5 \\cdot 10^{-3}$ értéke lenne (a kitevő nem a tizedesvessző utáni nullák számát, hanem az eltolás lépésszámát adja meg).*`
},
{
  id: 'G8-M-T-49',
  slotId: 'M-T-49',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Kerekítés századokra',
  difficulty: 1,
  scenario: 'Egy laboratóriumi mérleg **14,3862 g** tömeget mutatott.',
  question: 'Mennyi ez a tömeg **századokra** (két tizedesjegyre) kerekítve?',
  options: ['14,38 g', '14,39 g', '14,4 g', '14,386 g'],
  answer: '14,39 g',
  keywords: ['kerekítés', 'tizedestört', 'századok'],
  solution: `A századok helyén a **8**-as áll, az utána következő ezredjegy pedig **6**.

Mivel $6 \\ge 5$, felfelé kerekítünk:
$$14{,}3862 \\approx \\mathbf{14{,}39\\text{ g}}$$

*A 14,4 g tizedekre, a 14,386 g ezredekre kerekített érték.*`
},
{
  id: 'G8-M-T-50',
  slotId: 'M-T-50',
  grade: 8,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.6',
  thinkingSub: '1.4',
  title: 'Képletbe behelyettesítés — Celsius és Fahrenheit',
  difficulty: 3,
  scenario: 'A Celsius-fokban ($C$) mért hőmérsékletet az alábbi képlettel válthatjuk át Fahrenheit-fokba ($F$). Egy nyári délutánon **25 °C** van.',
  question: 'Hány Fahrenheit-foknak felel meg a 25 °C?',
  visual: {
    type: 'formula',
    formula: 'F = 1,8 · C + 32',
    variables: [
      {
        name: 'C',
        desc: 'hőmérséklet Celsius-fokban (°C)'
      },
      {
        name: 'F',
        desc: 'hőmérséklet Fahrenheit-fokban (°F)'
      }
    ]
  },
  options: ['57 °F', '72 °F', '77 °F', '82 °F'],
  answer: '77 °F',
  keywords: ['képlet', 'behelyettesítés', 'hőmérséklet'],
  solution: `Behelyettesítjük a $C = 25$ értéket a képletbe:
$$F = 1{,}8 \\cdot 25 + 32 = 45 + 32 = \\mathbf{77\\text{ °F}}$$

*Az 57 °F akkor adódna, ha elfelejtenénk megszorozni 1,8-del ($25 + 32$).*`
},
{
  id: 'G8-S-A-01',
  slotId: 'S-A-01',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Fizikadolgozatok súlyozott átlaga',
  difficulty: 4,
  scenario: 'A 8.B osztály **20 tanulója** fizikadolgozatot írt. A pontdiagram minden pontja egy-egy tanuló érdemjegyét mutatja.',
  question: 'Mennyi az osztály fizikadolgozatainak átlaga?',
  visual: {
    type: 'dotPlot',
    dots: [
      {
        x: 1,
        count: 1
      },
      {
        x: 2,
        count: 3
      },
      {
        x: 3,
        count: 5
      },
      {
        x: 4,
        count: 7
      },
      {
        x: 5,
        count: 4
      }
    ],
    xMin: 1,
    xMax: 5,
    label: 'Fizikadolgozat érdemjegyei (fő)'
  },
  options: ['3,00', '3,45', '3,50', '3,60'],
  answer: '3,50',
  keywords: ['súlyozott átlag', 'pontdiagram', 'gyakoriság'],
  solution: `Összeadjuk az érdemjegyeket a gyakoriságukkal megszorozva:
$$1 \\cdot 1 + 2 \\cdot 3 + 3 \\cdot 5 + 4 \\cdot 7 + 5 \\cdot 4 = 1 + 6 + 15 + 28 + 20 = 70$$

A tanulók száma $1 + 3 + 5 + 7 + 4 = 20$, így az átlag:
$$\\frac{70}{20} = \\mathbf{3{,}50}$$

*A 3,00 a lehetséges jegyek (1, 2, 3, 4, 5) súlyozatlan átlaga — a gyakoriságokat kötelező figyelembe venni!*`
},
{
  id: 'G8-S-A-02',
  slotId: 'S-A-02',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Futóedzések — medián és terjedelem',
  difficulty: 5,
  scenario: 'Dóra nyolc egymást követő edzésen feljegyezte, hány kilométert futott. Az adatokat a táblázat mutatja.',
  question: 'Mennyi a nyolc táv **mediánjának** és **terjedelmének** a különbsége (medián − terjedelem)?',
  visual: {
    type: 'table',
    caption: 'Dóra futóedzései (km)',
    headers: ['1. nap', '2. nap', '3. nap', '4. nap', '5. nap', '6. nap', '7. nap', '8. nap'],
    rows: [
      ['4,2', '5,8', '3,6', '6,4', '5,0', '4,8', '6,1', '5,4']
    ]
  },
  options: ['2,2 km', '2,4 km', '2,6 km', '2,8 km'],
  answer: '2,4 km',
  keywords: ['medián', 'terjedelem', 'tizedes törtek'],
  solution: `Először növekvő sorrendbe rendezzük a 8 adatot:
$$3{,}6;\\quad 4{,}2;\\quad 4{,}8;\\quad \\mathbf{5{,}0};\\quad \\mathbf{5{,}4};\\quad 5{,}8;\\quad 6{,}1;\\quad 6{,}4$$

- **Medián** (páros elemszámnál a két középső átlaga):
  $$\\frac{5{,}0 + 5{,}4}{2} = 5{,}2 \\text{ km}$$
- **Terjedelem** (legnagyobb − legkisebb):
  $$6{,}4 - 3{,}6 = 2{,}8 \\text{ km}$$
- **Különbségük:** $5{,}2 - 2{,}8 = \\mathbf{2{,}4}$ km.

*A 2,8 km maga a terjedelem, a 2,2 km akkor adódik, ha a mediánt 5,0-nak vesszük.*`
},
{
  id: 'G8-S-A-03',
  slotId: 'S-A-03',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Túrafelszerelés megkötéssel',
  difficulty: 4,
  scenario: 'Máté az osztálykirándulásra 2 széldzseki (kék, zöld), 3 hátizsák (fekete, piros, szürke) és 2 kulacs (fém, műanyag) közül állít össze egy teljes felszerelést. A **zöld dzsekihez** azonban nem viszi el a **piros hátizsákot**, mert nem tetszik neki együtt.',
  question: 'Hányféle különböző felszerelést állíthat össze Máté?',
  visual: {
    type: 'treeDiagram',
    root: 'Felszerelés',
    levels: [
      {
        label: 'Dzseki',
        branches: ['Kék', 'Zöld']
      },
      {
        label: 'Hátizsák',
        branches: ['Fekete', 'Piros', 'Szürke']
      },
      {
        label: 'Kulacs',
        branches: ['Fém', 'Műanyag']
      }
    ]
  },
  options: ['8', '10', '11', '12'],
  answer: '10',
  keywords: ['kombinatorika', 'fadiagram', 'szorzási szabály'],
  solution: `Megkötés nélkül a fadiagram leveleinek száma:
$$2 \\cdot 3 \\cdot 2 = 12$$

A tiltott pár (zöld dzseki + piros hátizsák) mindkét kulaccsal kiesik, vagyis $1 \\cdot 1 \\cdot 2 = 2$ összeállítást le kell vonni:
$$12 - 2 = \\mathbf{10}$$

*A 11 gyakori hiba: aki csak 1-et von le, megfeledkezik róla, hogy a tiltott dzseki–hátizsák párhoz 2-féle kulacs tartozik.*`
},
{
  id: 'G8-S-A-04',
  slotId: 'S-A-04',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.1',
  title: 'Kedvenc szabadidős sport — piktogram és táblázat',
  difficulty: 5,
  scenario: 'Egy iskolai felmérésben megkérdezték a diákokat, melyik a kedvenc szabadidős sportjuk. Az eredmények arányát a piktogram mutatja: minden sportágnál a szám azt jelzi, hány **azonos értékű jel** tartozik hozzá.',
  question: 'Melyik főeloszlás (Úszás; Kerékpár; Futás; Kosárlabda) alapján készülhetett ez a piktogram?',
  visual: {
    type: 'pictogram',
    items: [
      {
        count: 3,
        label: 'Úszás',
        unit: 'jel',
        color: '#dbeafe'
      },
      {
        count: 2,
        label: 'Kerékpár',
        unit: 'jel',
        color: '#dcfce7'
      },
      {
        count: 4,
        label: 'Futás',
        unit: 'jel',
        color: '#fef3c7'
      },
      {
        count: 6,
        label: 'Kosárlabda',
        unit: 'jel',
        color: '#fce7f3'
      }
    ]
  },
  options: ['42; 28; 56; 84 fő', '45; 30; 64; 90 fő', '36; 24; 48; 60 fő', '30; 25; 40; 60 fő'],
  answer: '42; 28; 56; 84 fő',
  keywords: ['piktogram', 'arány', 'adatok megfeleltetése'],
  solution: `A jelek aránya: $3 : 2 : 4 : 6$. Minden kategória létszámának ugyanazzal a $k$ számmal kell oszthatónak lennie (1 jel $= k$ fő):

- **42; 28; 56; 84:** $42 : 3 = 14$, $28 : 2 = 14$, $56 : 4 = 14$, $84 : 6 = 14$ — mindenhol **$k = 14$ fő/jel**, tehát ez a helyes!
- A többi opciónál az arány megbomlik (pl. $45 : 3 = 15$, de $64 : 4 = 16$; illetve $36 : 3 = 12$, de $60 : 6 = 10$).

*Fontos minden oszlopot ellenőrizni, mert a csalétkek az első két-három számra még stimmelnek.*`
},
{
  id: 'G8-S-A-05',
  slotId: 'S-A-05',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Havi diákmunka-kereset — célátlag',
  difficulty: 4,
  scenario: 'Bence fél éven át feljegyezte, hány ezer forintot keresett hétvégi kutyasétáltatással. A havi bevételeket az oszlopdiagram mutatja.',
  question: 'Hány ezer forintot kellene keresnie a 7. hónapban (júliusban), hogy a **hét hónap átlaga** pontosan **24 ezer Ft** legyen?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Jan',
        value: 18,
        color: '#2563eb'
      },
      {
        label: 'Feb',
        value: 22,
        color: '#2563eb'
      },
      {
        label: 'Már',
        value: 16,
        color: '#2563eb'
      },
      {
        label: 'Ápr',
        value: 26,
        color: '#2563eb'
      },
      {
        label: 'Máj',
        value: 24,
        color: '#2563eb'
      },
      {
        label: 'Jún',
        value: 30,
        color: '#2563eb'
      }
    ],
    xLabel: 'Hónap',
    yLabel: 'Bevétel (ezer Ft)',
    yMax: 35
  },
  options: ['28 ezer Ft', '30 ezer Ft', '32 ezer Ft', '36 ezer Ft'],
  answer: '32 ezer Ft',
  keywords: ['átlag', 'oszlopdiagram', 'hiányzó adat'],
  solution: `Az első 6 hónap összbevétele:
$$18 + 22 + 16 + 26 + 24 + 30 = 136 \\text{ ezer Ft}$$

Ha 7 hónap átlaga $24$ ezer Ft, akkor a 7 hónap összbevételének ennyinek kell lennie:
$$7 \\cdot 24 = 168 \\text{ ezer Ft}$$

A 7. hónapban szükséges bevétel:
$$168 - 136 = \\mathbf{32} \\text{ ezer Ft}$$

*A 28 ezer Ft abból a hibából jön, ha valaki csak 6 hónapra szoroz, majd a júniusi adattal keveri össze a hiányzó részt.*`
},
{
  id: 'G8-S-A-06',
  slotId: 'S-A-06',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.3',
  title: 'Dobókocka-kísérlet és várható eredmény',
  difficulty: 3,
  scenario: 'Egy osztály **80-szor** dobott egy különleges dobókockával, és a kapott számok gyakoriságát táblázatba gyűjtötte.',
  question: 'A kísérlet relatív gyakorisága alapján hány **páros** dobás várható, ha ezzel a kockával **200-szor** dobunk?',
  visual: {
    type: 'frequencyTable',
    caption: '80 dobás eredménye',
    headers: ['Dobott szám', 'Gyakoriság (db)'],
    rows: [
      ['1', 12],
      ['2', 15],
      ['3', 11],
      ['4', 18],
      ['5', 13],
      ['6', 11]
    ]
  },
  options: ['100', '105', '110', '120'],
  answer: '110',
  keywords: ['relatív gyakoriság', 'gyakorisági táblázat', 'dobókocka'],
  solution: `A páros számok (2, 4, 6) együttes gyakorisága a 80 dobásból:
$$15 + 18 + 11 = 44$$

A páros dobások relatív gyakorisága:
$$\\frac{44}{80} = \\frac{11}{20} = 0{,}55 = 55\\%$$

200 dobásból várhatóan:
$$200 \\cdot 0{,}55 = \\mathbf{110}$$

*A 100 a szabályos kocka elméleti 50%-a — itt azonban a feladat kifejezetten a kísérleti relatív gyakoriságot kérdezte.*`
},
{
  id: 'G8-S-A-07',
  slotId: 'S-A-07',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Páros háromjegyű számok ismétlés nélkül',
  difficulty: 5,
  scenario: 'Az alábbi öt számkártyából **háromjegyű, páros** számokat rakunk ki úgy, hogy minden számkártyát legfeljebb egyszer használhatunk fel.',
  question: 'Hány különböző páros háromjegyű szám alkotható ezekből a kártyákból?',
  visual: {
    type: 'sequence',
    elements: ['0', '2', '3', '5', '7']
  },
  options: ['18', '21', '24', '27'],
  answer: '21',
  keywords: ['kombinatorika', 'esetbontás', 'számképzés'],
  solution: `A páros végződés miatt két esetet kell megkülönböztetni, mert a $0$ nem állhat a százasok helyén:

1. **0-ra végződő számok:** az egyesek helyén a $0$ áll (1 lehetőség). A százasokra a maradék 4 számjegy bármelyike kerülhet, a tízesekre a maradék 3:
   $$4 \\cdot 3 \\cdot 1 = 12$$
2. **2-re végződő számok:** az egyesek helyén a $2$ áll (1 lehetőség). A százasokra a $0$ nem kerülhet, így csak 3 számjegy (3, 5, 7) választható; a tízesekre viszont a $0$ is visszajön, így oda is 3 marad:
   $$3 \\cdot 3 \\cdot 1 = 9$$

Összesen: $12 + 9 = \\mathbf{21}$ szám.

*A 24 akkor jön ki, ha megfeledkezünk arról, hogy 2-re végződő számnál a 0 nem állhat az első helyen ($4 \\cdot 3 \\cdot 2 = 24$).*`
},
{
  id: 'G8-S-A-08',
  slotId: 'S-A-08',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Nyelvtanulók az évfolyamon',
  difficulty: 5,
  scenario: 'A 8. évfolyam **60 tanulója** közül **34-en** tanulnak angolt, **29-en** németet, és **9-en** egyik nyelvet sem tanulják.',
  question: 'Ha véletlenszerűen kiválasztunk egy 8. osztályos tanulót, mi a valószínűsége, hogy **mindkét** nyelvet tanulja?',
  visual: {
    type: 'venn',
    universe: 60,
    sets: [
      {
        label: 'Angol (34)',
        color: '#2563eb'
      },
      {
        label: 'Német (29)',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: '?',
      both: '?',
      onlyB: '?',
      neither: 9
    }
  },
  options: ['15%', '20%', '25%', '30%'],
  answer: '20%',
  keywords: ['halmazok', 'Venn-diagram', 'logikai szita', 'valószínűség'],
  solution: `Legalább az egyik nyelvet tanulók száma:
$$60 - 9 = 51 \\text{ fő}$$

A két nyelv létszámának összege $34 + 29 = 63$, amelyben a mindkét nyelvet tanulókat kétszer számoltuk:
$$\\text{Mindkét nyelv} = 63 - 51 = 12 \\text{ fő}$$

A keresett valószínűség:
$$\\frac{12}{60} = \\frac{1}{5} = \\mathbf{20\\%}$$

*A 15% a 9 fő (egyik sem) aránya; ha elfelejtjük levonni a 9-et 60-ból, 3 főt (5%-ot) kapnánk metszetnek.*`
},
{
  id: 'G8-S-A-09',
  slotId: 'S-A-09',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.7',
  thinkingSub: '2.4',
  title: 'Kerékpártúra oda-vissza más úton',
  difficulty: 5,
  scenario: 'Almádi ($A$) és Csopak ($C$) között Balatonfüreden ($B$) át vezet a túraútvonal: $A$-ból $B$-be **3 különböző** kerékpárút, $B$-ből $C$-be **4 különböző** út vezet (lásd a fadiagramot). A csoport elteker $A$-ból $C$-be, majd vissza $A$-ba úgy, hogy **visszafelé egyik szakaszon sem** használja az odafelé választott utat.',
  question: 'Hányféle oda-vissza túraútvonalat választhat a csoport?',
  visual: {
    type: 'treeDiagram',
    root: 'A (Almádi)',
    levels: [
      {
        label: 'A → B',
        branches: ['Út 1', 'Út 2', 'Út 3']
      },
      {
        label: 'B → C',
        branches: ['a', 'b', 'c', 'd']
      }
    ]
  },
  options: ['24', '72', '120', '144'],
  answer: '72',
  keywords: ['eseménygráf', 'útvonalak', 'kombinatorika'],
  solution: `- **Odafelé ($A \\to B \\to C$):** $3 \\cdot 4 = 12$ útvonal (a fadiagram levelei).
- **Visszafelé ($C \\to B \\to A$):** a $C \\to B$ szakaszon az odafelé használt 1 út kiesik, így $4 - 1 = 3$ lehetőség marad; a $B \\to A$ szakaszon $3 - 1 = 2$ lehetőség marad. Ez $3 \\cdot 2 = 6$ visszaút.

Összesen:
$$12 \\cdot 6 = \\mathbf{72}$$

*A 144 akkor jönne ki, ha visszafelé bármelyik utat újra választhatnák ($12 \\cdot 12$), a 24 pedig összeadás ($12 + 12$) eredménye.*`
},
{
  id: 'G8-S-A-10',
  slotId: 'S-A-10',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Könyvolvasási kihívás — módusz és medián',
  difficulty: 4,
  scenario: 'Egy nyári olvasási kihíváson 15 tanuló vett részt. A pontdiagram azt mutatja, hány könyvet olvastak el fejenként.',
  question: 'Mennyivel nagyobb a **módusz**, mint a **medián**?',
  visual: {
    type: 'dotPlot',
    dots: [
      {
        x: 1,
        count: 2
      },
      {
        x: 2,
        count: 2
      },
      {
        x: 3,
        count: 3
      },
      {
        x: 4,
        count: 2
      },
      {
        x: 5,
        count: 1
      },
      {
        x: 6,
        count: 4
      },
      {
        x: 7,
        count: 1
      }
    ],
    xMin: 1,
    xMax: 7,
    label: 'Elolvasott könyvek száma (db)'
  },
  options: ['1', '2', '3', '4'],
  answer: '2',
  keywords: ['módusz', 'medián', 'pontdiagram'],
  solution: `- **Módusz** (a leggyakrabban előforduló érték): a 6-os oszlop a legmagasabb (4 pont), tehát a módusz **$6$**.
- **Medián** (15 adatnál a középső, azaz a $\\frac{15 + 1}{2} = 8.$ adat sorrendben):
  - 1 könyv: 1–2. adat
  - 2 könyv: 3–4. adat
  - 3 könyv: 5–7. adat
  - 4 könyv: **8**–9. adat → a medián **$4$**.

A különbség: $6 - 4 = \\mathbf{2}$.

*A 3 akkor jön ki, ha a mediánt a skála közepének (3-nak vagy 4-nek) tippeljük összeszámlálás nélkül.*`
},
{
  id: 'G8-S-A-11',
  slotId: 'S-A-11',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Tombolaborítékok visszatevés nélkül',
  difficulty: 6,
  scenario: 'Az iskolabál tomboláján **10 lezárt boríték** maradt az asztalon. A tartalmukat a gyakorisági táblázat mutatja. Két borítékot húznak ki egymás után, **visszatevés nélkül**.',
  question: 'Mi a valószínűsége, hogy **mindkét** kihúzott borítékban **könyvutalvány** van?',
  visual: {
    type: 'frequencyTable',
    caption: 'Megmaradt tombolaborítékok',
    headers: ['Nyeremény', 'Darabszám'],
    rows: [
      ['Fődíj', 2],
      ['Könyvutalvány', 5],
      ['Csokoládé', 3]
    ]
  },
  options: ['2/9', '1/4', '1/3', '5/18'],
  answer: '2/9',
  keywords: ['valószínűség', 'visszatevés nélküli húzás', 'kétlépéses kísérlet'],
  solution: `- Az **első** húzáskor 10 borítékból 5 könyvutalvány: $P_1 = \\frac{5}{10} = \\frac{1}{2}$.
- Ha az első könyvutalvány volt, akkor a **második** húzáskor már csak 9 boríték marad, és abból 4 könyvutalvány: $P_2 = \\frac{4}{9}$.

A két esemény együttes valószínűsége:
$$P = \\frac{5}{10} \\cdot \\frac{4}{9} = \\frac{20}{90} = \\mathbf{\\frac{2}{9}}$$

*Az 1/4 ($\\frac{5}{10} \\cdot \\frac{5}{10}$) a visszatevéses húzás eredménye lenne.*`
},
{
  id: 'G8-S-A-12',
  slotId: 'S-A-12',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.9',
  thinkingSub: '2.2',
  title: 'Iskolai ösztöndíj feltételei',
  difficulty: 4,
  scenario: 'A tanulmányi ösztöndíjat az a diák kapja meg, akire igaz az alábbi szabály: **tanulmányi átlaga legalább 4,5 ÉS (van versenyhelyezése VAGY legfeljebb 10 óra hiányzása van) ÉS NEM volt szaktanári figyelmeztetése**. A jelöltek adatait a táblázat mutatja.',
  question: 'Hány tanuló kapja meg az ösztöndíjat a hat jelölt közül?',
  visual: {
    type: 'table',
    caption: 'Ösztöndíjra jelentkezők',
    headers: ['Név', 'Átlag', 'Versenyhelyezés', 'Hiányzás (óra)', 'Figyelmeztetés'],
    rows: [
      ['Ádám', '4,7', 'Igen', '18', 'Nem'],
      ['Bogi', '4,5', 'Nem', '8', 'Nem'],
      ['Csaba', '4,9', 'Igen', '4', 'Igen'],
      ['Dia', '4,4', 'Igen', '2', 'Nem'],
      ['Emil', '4,6', 'Nem', '12', 'Nem'],
      ['Fanni', '4,8', 'Nem', '10', 'Nem']
    ]
  },
  options: ['2', '3', '4', '5'],
  answer: '3',
  keywords: ['logikai műveletek', 'ÉS', 'VAGY', 'NEM'],
  solution: `Vizsgáljuk meg sorban mind a hat tanulót a három ÉS-feltételre:

1. **Ádám:** átlag $4{,}7 \\ge 4{,}5$ ✓, versenyhelyezés Igen ✓ (VAGY teljesül!), figyelmeztetés Nem ✓ → **megkapja**.
2. **Bogi:** átlag $4{,}5 \\ge 4{,}5$ ✓, hiányzás $8 \\le 10$ ✓, figyelmeztetés Nem ✓ → **megkapja**.
3. **Csaba:** figyelmeztetés Igen ✗ → nem kapja meg.
4. **Dia:** átlag $4{,}4 < 4{,}5$ ✗ → nem kapja meg.
5. **Emil:** nincs versenyhelyezése ÉS hiányzása $12 > 10$ ✗ → nem kapja meg.
6. **Fanni:** átlag $4{,}8 \\ge 4{,}5$ ✓, hiányzás $10 \\le 10$ ✓, figyelmeztetés Nem ✓ → **megkapja**.

Összesen **3** tanuló (Ádám, Bogi, Fanni) kapja meg az ösztöndíjat.

*A 2 akkor jön ki, ha a „legalább 4,5” vagy „legfeljebb 10” határértékeket szigorúan értelmezzük.*`
},
{
  id: 'G8-S-A-13',
  slotId: 'S-A-13',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Nyomtató-előfizetés háromhavi átlag alapján',
  difficulty: 5,
  scenario: 'Nóra otthoni nyomtató-előfizetést szeretne választani, ezért három hónapon át feljegyezte, mennyit nyomtatott és szkennelt (első táblázat). A szolgáltató négy havi csomagot kínál: **Alap** (90 fekete-fehér, 25 színes, 4 GB, **2800 Ft**), **Diák** (120 fekete-fehér, 20 színes, 5 GB, **3100 Ft**), **Plusz** (110 fekete-fehér, 30 színes, 4,5 GB, **3400 Ft**), **Pro** (150 fekete-fehér, 40 színes, 6 GB, **4200 Ft**).',
  question: 'Melyik a **legolcsóbb** csomag, amely **mindhárom** kategóriában többet tartalmaz Nóra háromhavi átlagánál?',
  visual: {
    type: 'table',
    caption: 'Nóra háromhavi nyomtatási adatai',
    headers: ['Kategória', 'Szeptember', 'Október', 'November'],
    rows: [
      ['Fekete-fehér (oldal)', '84', '114', '102'],
      ['Színes (oldal)', '18', '33', '21'],
      ['Felhő-szkennelés (GB)', '3,4', '4,8', '3,8']
    ]
  },
  options: ['Alap csomag', 'Diák csomag', 'Plusz csomag', 'Pro csomag'],
  answer: 'Plusz csomag',
  keywords: ['átlagszámítás', 'adat-összehasonlítás', 'táblázat'],
  solution: `Számoljuk ki Nóra háromhavi átlagait kategóriánként:
- **Fekete-fehér:** $\\frac{84 + 114 + 102}{3} = \\frac{300}{3} = 100$ oldal
- **Színes:** $\\frac{18 + 33 + 21}{3} = \\frac{72}{3} = 24$ oldal
- **Felhő-szkennelés:** $\\frac{3{,}4 + 4{,}8 + 3{,}8}{3} = \\frac{12{,}0}{3} = 4{,}0$ GB

Vessük össze a csomagokkal (minden értéknél **több** kell az átlagnál):
- **Alap** (90; 25; 4 GB): a fekete-fehér kevés ($90 < 100$), a 4 GB pedig nem több $4{,}0$-nál ✗
- **Diák** (120; 20; 5 GB): a színes kevés ($20 < 24$) ✗
- **Plusz** (110; 30; 4,5 GB): $110 > 100$, $30 > 24$, $4{,}5 > 4{,}0$ ✓ — ára **3400 Ft**
- **Pro** (150; 40; 6 GB): mindenben több ✓ — de drágább (4200 Ft)

A legolcsóbb megfelelő csomag a **Plusz csomag**.`
},
{
  id: 'G8-S-A-14',
  slotId: 'S-A-14',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.2',
  title: 'Téli reggelek medián hőmérséklete',
  difficulty: 3,
  scenario: 'Egy januári héten reggel 7 órakor a következő hőmérsékleteket mérték egy meteorológiai állomáson: **−4,5 °C; 1,2 °C; −7,0 °C; −2,8 °C; 0,5 °C; −5,1 °C; −1,4 °C**.',
  question: 'Mennyi volt a hét reggeli hőmérsékleteinek **mediánja**?',
  visual: null,
  options: ['−4,5 °C', '−2,8 °C', '−2,7 °C', '−1,4 °C'],
  answer: '−2,8 °C',
  keywords: ['medián', 'negatív számok', 'sorba rendezés'],
  solution: `A 7 mért hőmérsékletet növekvő sorrendbe rendezzük (a negatív számoknál a nagyobb abszolút értékű a kisebb!):
$$-7{,}0;\\quad -5{,}1;\\quad -4{,}5;\\quad \\mathbf{-2{,}8};\\quad -1{,}4;\\quad 0{,}5;\\quad 1{,}2$$

7 adatnál a középső a 4. elem, tehát a medián **−2,8 °C**.

*A −2,7 °C az adatok számtani átlaga ($-19{,}1 : 7 \\approx -2{,}73$), nem a medián!*`
},
{
  id: 'G8-S-A-15',
  slotId: 'S-A-15',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Távolugrás — medián új ugrás után',
  difficulty: 4,
  scenario: 'Kristóf nyolc távolugró kísérletének eredménye (méterben): **4,60; 4,85; 4,70; 5,10; 4,90; 4,75; 5,05; 4,80**. Egy kilencedik kísérleten **5,20 métert** ugrott.',
  question: 'Mennyivel nőtt a kísérletek **mediánja** a kilencedik ugrás hatására?',
  visual: null,
  options: ['0,025 m-rel', '0,05 m-rel', '0,10 m-rel', 'Nem változott'],
  answer: '0,025 m-rel',
  keywords: ['medián', 'adatbővítés', 'tizedes törtek'],
  solution: `Rendezzük sorba az első 8 ugrást:
$$4{,}60;\\ 4{,}70;\\ 4{,}75;\\ \\mathbf{4{,}80};\\ \\mathbf{4{,}85};\\ 4{,}90;\\ 5{,}05;\\ 5{,}10$$

- **8 ugrás mediánja:** $\\frac{4{,}80 + 4{,}85}{2} = 4{,}825$ m.
- Az új **5,20 m** a sor végére kerül (9 adat lesz), így a középső az 5. elem: **4,85 m**.

A növekedés:
$$4{,}85 - 4{,}825 = \\mathbf{0{,}025} \\text{ m}$$

*A 0,05 m a 4. és az 5. elem különbsége — de az eredeti medián pontosan a kettő félútján volt.*`
},
{
  id: 'G8-S-A-16',
  slotId: 'S-A-16',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Két osztály versenyeredményei',
  difficulty: 5,
  scenario: 'A 8.A és a 8.B osztály négy tantárgyi vetélkedőn vett részt. A két osztály elért pontszámait a csoportosított oszlopdiagram mutatja.',
  question: 'Melyik osztály **átlagpontszáma** lett magasabb a négy vetélkedőn, és **mennyivel**?',
  visual: {
    type: 'groupedBar',
    categories: ['Matematika', 'Történelem', 'Biológia', 'Angol'],
    series: [
      {
        name: '8.A',
        color: '#2563eb',
        values: [84, 72, 68, 88]
      },
      {
        name: '8.B',
        color: '#f59e0b',
        values: [76, 86, 78, 84]
      }
    ],
    yMax: 100,
    yLabel: 'Pontszám'
  },
  options: ['A 8.B, 3 ponttal', 'A 8.B, 12 ponttal', 'A 8.A, 3 ponttal', 'Egyenlő lett az átlaguk'],
  answer: 'A 8.B, 3 ponttal',
  keywords: ['csoportosított oszlopdiagram', 'átlag', 'összehasonlítás'],
  solution: `Számoljuk ki mindkét osztály összpontszámát és átlagát:

- **8.A:** $84 + 72 + 68 + 88 = 312$ pont → átlag: $312 : 4 = 78$ pont.
- **8.B:** $76 + 86 + 78 + 84 = 324$ pont → átlag: $324 : 4 = 81$ pont.

A 8.B átlaga magasabb, mégpedig $81 - 78 = \\mathbf{3}$ ponttal.

*A 12 pont az összpontszámok különbsége ($324 - 312$), nem az átlagoké.*`
},
{
  id: 'G8-S-A-17',
  slotId: 'S-A-17',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.3',
  title: 'Két dobókocka összege',
  difficulty: 5,
  scenario: 'Egy társasjátékban egyszerre két szabályos (1-től 6-ig számozott) dobókockával dobunk. Csak akkor léphetünk ki a börtönből, ha a két dobott szám összege **legalább 9**.',
  question: 'Mi a valószínűsége, hogy egy dobással kiléphetünk a börtönből?',
  visual: null,
  options: ['1/6', '1/4', '5/18', '1/3'],
  answer: '5/18',
  keywords: ['klasszikus valószínűség', 'két dobókocka', 'kedvező esetek'],
  solution: `Két dobókockával összesen $6 \\cdot 6 = 36$ egyenlően valószínű rendezett számpár dobható.

Írjuk össze a legalább 9 összeget adó párokat:
- **Összeg = 9:** $(3;6), (4;5), (5;4), (6;3)$ → 4 eset
- **Összeg = 10:** $(4;6), (5;5), (6;4)$ → 3 eset
- **Összeg = 11:** $(5;6), (6;5)$ → 2 eset
- **Összeg = 12:** $(6;6)$ → 1 eset

Kedvező esetek száma: $4 + 3 + 2 + 1 = 10$.
$$P = \\frac{10}{36} = \\mathbf{\\frac{5}{18}}$$

*Az 1/6 ($\\frac{6}{36}$) akkor jön ki, ha a 9-es összeget nem számoljuk bele („több mint 9”), az 1/3 pedig a 4 lehetséges összeg (9, 10, 11, 12) és a 12 téves hányadosa.*`
},
{
  id: 'G8-S-A-18',
  slotId: 'S-A-18',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Golyók hozzáadása adott valószínűséghez',
  difficulty: 6,
  scenario: 'Egy átlátszatlan dobozban **5 piros** és **15 kék** golyó van. Szeretnénk még néhány **piros** golyót betenni a dobozba úgy, hogy vaktában húzva egy golyót a piros húzásának valószínűsége pontosan **40%** legyen.',
  question: 'Hány piros golyót kell még a dobozba tenni?',
  visual: null,
  options: ['3', '5', '6', '10'],
  answer: '5',
  keywords: ['valószínűség', 'egyenlet', 'százalék'],
  solution: `Legyen $x$ a betett piros golyók száma. Ekkor a dobozban $5 + x$ piros és összesen $20 + x$ golyó lesz. A $40\\% = \\frac{2}{5}$, így:
$$\\frac{5 + x}{20 + x} = \\frac{2}{5}$$

Keresztbe szorozva:
$$5(5 + x) = 2(20 + x)$$
$$25 + 5x = 40 + 2x \\implies 3x = 15 \\implies x = \\mathbf{5}$$

Ellenőrzés: $5 + 5 = 10$ piros a $20 + 5 = 25$ golyóból, és $\\frac{10}{25} = 40\\%$ ✓.

*A 3 tipikus csapda: aki csak a 20 golyó 40%-át (8-at) számolja ki, és $8 - 5 = 3$-at mond, elfelejti, hogy a betett golyók az összlétszámot is növelik!*`
},
{
  id: 'G8-S-A-19',
  slotId: 'S-A-19',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Sakk-kör körmérkőzése hiányzóval',
  difficulty: 6,
  scenario: 'Az iskolai sakk-körnek **10 tagja** van. A féléves bajnokságon eredetileg mindenki mindenkivel **két játszmát** játszana (egyet világossal, egyet sötéttel), azonban az egyik diák betegség miatt egyetlen játszmán sem tudott részt venni.',
  question: 'Hány játszmát játszottak le összesen a bajnokságon?',
  visual: null,
  options: ['36', '72', '81', '90'],
  answer: '72',
  keywords: ['kombinatorika', 'körmérkőzés', 'szorzási szabály'],
  solution: `A betegség miatt $10 - 1 = 9$ játékos vett részt a bajnokságon.

Mivel mindenki mindenkivel **két** játszmát játszott (egy világos és egy sötét partit), minden játékos a másik $8$ társával játszott világossal — vagyis a rendezett párok számát keressük:
$$9 \\cdot 8 = \\mathbf{72}$$

(Másik gondolatmenet: a párok száma $\\frac{9 \\cdot 8}{2} = 36$, és minden pár 2 játszmát játszik, így $36 \\cdot 2 = 72$.)

*A 36 egyfordulós körmérkőzés lenne, a 90 pedig a 10 fős, teljes létszámú bajnokság játszmaszáma ($10 \\cdot 9$).*`
},
{
  id: 'G8-S-A-20',
  slotId: 'S-A-20',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Robotika és fotókör',
  difficulty: 5,
  scenario: 'Egy **32 fős** 8. osztályban a tanulók egy része robotikára, egy része fotókörre jár. A Venn-diagram mutatja, hogy **11-en csak robotikára**, **6-an mindkettőre**, **7-en pedig egyikre sem** járnak.',
  question: 'Hányan járnak **összesen fotókörre** ebben az osztályban?',
  visual: {
    type: 'venn',
    universe: 32,
    sets: [
      {
        label: 'Robotika',
        color: '#2563eb'
      },
      {
        label: 'Fotókör',
        color: '#f59e0b'
      }
    ],
    regions: {
      onlyA: 11,
      both: 6,
      onlyB: '?',
      neither: 7
    }
  },
  options: ['8', '14', '15', '17'],
  answer: '14',
  keywords: ['Venn-diagram', 'halmazok', 'részhalmaz'],
  solution: `Először meghatározzuk, hányan járnak **csak fotókörre**:
$$32 - (11 + 6 + 7) = 32 - 24 = 8 \\text{ fő}$$

A kérdés azonban arra vonatkozik, hányan járnak **összesen** fotókörre — ebbe a mindkét szakkörre járó 6 tanuló is beleszámít:
$$8 + 6 = \\mathbf{14} \\text{ fő}$$

*A 8 a „csak fotókörre” járók száma — gyakori hiba, ha itt megállunk és nem adjuk hozzá a metszetet.*`
},
{
  id: 'G8-S-A-21',
  slotId: 'S-A-21',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Súlyozott átlag dupla témazáróval',
  difficulty: 6,
  scenario: 'Zsombor matematikából eddig **4 kisdolgozatot** írt, ezek átlaga **3,50**. Következik egy **témazáró dolgozat**, amely **dupla súllyal** (2 jegyként) számít bele az átlagba.',
  question: 'Milyen érdemjegyet kell kapnia a témazáróra, hogy a súlyozott átlaga pontosan **4,00** legyen?',
  visual: null,
  options: ['3', '4', '5', 'Nem érhető el 4,00'],
  answer: '5',
  keywords: ['súlyozott átlag', 'hiányzó adat', 'egyenlet'],
  solution: `A 4 kisdolgozat jegyeinek összege:
$$4 \\cdot 3{,}50 = 14$$

A témazáró dupla súlyával az összsúly $4 + 2 = 6$ lesz. A $4{,}00$-s átlaghoz szükséges súlyozott összeg:
$$6 \\cdot 4{,}00 = 24$$

A témazáró dupla jegyére tehát $24 - 14 = 10$ pontnak kell jutnia, vagyis a témazáró jegye:
$$x = \\frac{10}{2} = \\mathbf{5}$$

*Ha elfelejtjük a dupla súlyt, $5 \\cdot 4 - 14 = 6$ jönne ki, amiből tévesen azt gondolnánk, hogy nem érhető el a 4,00.*`
},
{
  id: 'G8-S-A-22',
  slotId: 'S-A-22',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.2',
  thinkingSub: '2.3',
  title: 'Közlekedés az iskolába — kördiagram',
  difficulty: 4,
  scenario: 'Egy iskola felső tagozatosaitól megkérdezték, hogyan járnak iskolába. Az eredményeket a kördiagram mutatja. Tudjuk, hogy pontosan **72 tanuló** jár **busszal**.',
  question: 'Hány tanuló jár **gyalog** iskolába?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Gyalog',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Busz',
        value: 30,
        color: '#f59e0b'
      },
      {
        label: 'Kerékpár',
        value: 25,
        color: '#16a34a'
      },
      {
        label: 'Autó',
        value: 10,
        color: '#ef4444'
      }
    ]
  },
  options: ['77', '80', '84', '96'],
  answer: '84',
  keywords: ['kördiagram', 'százalékalap', 'százalékérték'],
  solution: `A kördiagramról leolvasható, hogy a busszal járók a felsősök **30%-át** teszik ki, ami **72 fő**:
$$100\\% = \\frac{72}{0{,}30} = 240 \\text{ fő}$$

A gyalog járók aránya **35%**:
$$240 \\cdot 0{,}35 = \\mathbf{84} \\text{ fő}$$

*(Gyorsabb aránypárral: $72 : 30 \\cdot 35 = 2{,}4 \\cdot 35 = 84$.) A 77 abból a hibából adódik, ha a 72-höz egyszerűen hozzáadjuk az 5% különbséget ($72 + 5$).*`
},
{
  id: 'G8-S-A-23',
  slotId: 'S-A-23',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Napi képernyőidő hisztogramról',
  difficulty: 3,
  scenario: 'Negyven 8. osztályos tanulót kérdeztek meg a napi átlagos képernyőidejéről. Az eloszlást a hisztogram mutatja.',
  question: 'A megkérdezett tanulók hány százaléka tölt **legalább 3 órát** naponta képernyő előtt?',
  visual: {
    type: 'histogram',
    bins: [
      {
        range: '0–1 óra',
        count: 4,
        color: '#2563eb'
      },
      {
        range: '1–2 óra',
        count: 10,
        color: '#2563eb'
      },
      {
        range: '2–3 óra',
        count: 14,
        color: '#2563eb'
      },
      {
        range: '3–4 óra',
        count: 8,
        color: '#f59e0b'
      },
      {
        range: '4–5 óra',
        count: 4,
        color: '#f59e0b'
      }
    ],
    xLabel: 'Napi képernyőidő',
    yLabel: 'Tanulók száma (fő)'
  },
  options: ['20%', '30%', '35%', '65%'],
  answer: '30%',
  keywords: ['hisztogram', 'relatív gyakoriság', 'százalék'],
  solution: `A „legalább 3 óra” kategóriába a **3–4 óra** (8 fő) és a **4–5 óra** (4 fő) oszlop tartozik:
$$8 + 4 = 12 \\text{ fő}$$

Az összes tanuló száma $4 + 10 + 14 + 8 + 4 = 40$ fő, így a keresett arány:
$$\\frac{12}{40} = \\frac{3}{10} = \\mathbf{30\\%}$$

*A 20% csak a 3–4 órás oszlopot számolja ($8/40$), a 65% pedig a 2–3 órás oszlopot is hozzáveszi.*`
},
{
  id: 'G8-S-A-24',
  slotId: 'S-A-24',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Két dobókocka — a nagyobbik legalább 5',
  difficulty: 7,
  scenario: 'Két szabályos dobókockával dobunk egyszerre, és csak a **nagyobbik** dobott számot jegyezzük fel (egyenlő dobásoknál a közös értéket).',
  question: 'Mi a valószínűsége, hogy a feljegyzett szám **legalább 5**?',
  visual: null,
  options: ['1/3', '4/9', '5/9', '2/3'],
  answer: '5/9',
  keywords: ['valószínűség', 'komplementer esemény', 'két dobókocka'],
  solution: `Használjuk a **komplementer (ellentett) eseményt**! Akkor **nem** lesz legalább 5 a nagyobbik szám, ha **mindkét** kockával legfeljebb 4-et dobunk (1, 2, 3 vagy 4).

- Mindkét kocka $\\le 4$: $4 \\cdot 4 = 16$ eset a $6 \\cdot 6 = 36$-ból.
- A komplementer valószínűsége: $P(\\text{mindkettő } \\le 4) = \\frac{16}{36} = \\frac{4}{9}$.

Tehát annak valószínűsége, hogy legalább az egyik kocka 5 vagy 6:
$$P = 1 - \\frac{4}{9} = \\mathbf{\\frac{5}{9}}$$

*A 2/3 ($\\frac{1}{3} + \\frac{1}{3}$) tipikus hiba: kétszer számolja azokat az eseteket, amikor mindkét kockán 5 vagy 6 van. A 4/9 maga a komplementer esemény.*`
},
{
  id: 'G8-S-A-25',
  slotId: 'S-A-25',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Számozott kártyák — páratlan összeg',
  difficulty: 7,
  scenario: 'Egy dobozban **1-től 10-ig** számozott kártyák vannak (minden szám egyszer). Vaktában, **visszatevés nélkül** kihúzunk belőle **két** kártyát.',
  question: 'Mi a valószínűsége, hogy a két kihúzott szám **összege páratlan** lesz?',
  visual: null,
  options: ['5/18', '4/9', '1/2', '5/9'],
  answer: '5/9',
  keywords: ['valószínűség', 'visszatevés nélküli húzás', 'paritás'],
  solution: `Az 1–10 számok között **5 páros** és **5 páratlan** szám van. Két szám összege pontosan akkor **páratlan**, ha az egyik **páros**, a másik **páratlan**.

Számoljuk ki a két lehetséges húzási sorrendet (visszatevés nélkül):
1. **Először páros, aztán páratlan:** $\\frac{5}{10} \\cdot \\frac{5}{9} = \\frac{25}{90}$
2. **Először páratlan, aztán páros:** $\\frac{5}{10} \\cdot \\frac{5}{9} = \\frac{25}{90}$

A két kizáró eset összege:
$$P = \\frac{25}{90} + \\frac{25}{90} = \\frac{50}{90} = \\mathbf{\\frac{5}{9}}$$

*(Összes rendezetlen pár: $\\binom{10}{2} = 45$, vegyes párok száma: $5 \\cdot 5 = 25$, így $\\frac{25}{45} = \\frac{5}{9}$.)*

*Az 1/2 a leggyakoribb csapda: visszatevés nélkül az első kártya kihúzása után a másik paritásból több marad a dobozban (5 a 9-ből), ezért a páratlan összeg esélye meghaladja az 50%-ot!*`
},
{
  id: 'G8-S-A-26',
  slotId: 'S-A-26',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Számkártya — páros vagy 3-mal osztható',
  difficulty: 4,
  scenario: 'Egy dobozban 1-től 24-ig számozott, egyforma kártyák vannak. Csukott szemmel kihúzunk egy kártyát.',
  question: 'Mi a valószínűsége, hogy a kihúzott szám páros vagy 3-mal osztható?',
  visual: null,
  options: ['1/2', '2/3', '5/6', '1/6'],
  answer: '2/3',
  keywords: ['valószínűség', 'oszthatóság', 'halmazunió'],
  solution: `Összes eset: $24$.

- Páros számok (2-vel oszthatók): $24 : 2 = 12$ db.
- 3-mal osztható számok: $24 : 3 = 8$ db.
- Mindkettővel (6-tal) oszthatók: $24 : 6 = 4$ db (ezeket kétszer számoltuk).

Kedvező esetek: $12 + 8 - 4 = 16$.

$$P = \\frac{16}{24} = \\mathbf{\\frac{2}{3}}$$

*Az 5/6 akkor jön ki, ha elfelejtjük levonni a 6-tal osztható számokat ($20/24$).*`
},
{
  id: 'G8-S-A-27',
  slotId: 'S-A-27',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Háromjegyű kód 5-tel oszthatóan',
  difficulty: 5,
  scenario: 'A $0, 2, 5, 7, 8$ számjegyekből háromjegyű, 5-tel osztható számokat képezünk úgy, hogy egy számban minden számjegy legfeljebb egyszer szerepelhet.',
  question: 'Hány ilyen háromjegyű szám képezhető?',
  visual: null,
  options: ['18', '21', '24', '40'],
  answer: '21',
  keywords: ['kombinatorika', 'számképzés', 'oszthatóság'],
  solution: `Egy szám akkor osztható 5-tel, ha 0-ra vagy 5-re végződik. Vizsgáljuk külön a két esetet (az első jegy nem lehet 0):

- **0-ra végződik:** az első jegy 4-féle ($2, 5, 7, 8$), a második 3-féle → $4 \\cdot 3 = 12$ szám.
- **5-re végződik:** az első jegy 3-féle ($2, 7, 8$, mert 0 nem lehet), a második 3-féle (itt már a 0 is választható) → $3 \\cdot 3 = 9$ szám.

Összesen: $12 + 9 = \\mathbf{21}$ szám.

*A 24 akkor adódik, ha az 5-re végződő számoknál a 0-t is engedjük első számjegynek.*`
},
{
  id: 'G8-S-A-28',
  slotId: 'S-A-28',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: 'Osztályfotó — ketten egymás mellett',
  difficulty: 5,
  scenario: 'Öt tanuló — Anna, Bence, Csilla, Dávid és Emma — egy sorban áll fel fényképezéshez. Anna és Bence ragaszkodik hozzá, hogy közvetlenül egymás mellett álljanak.',
  question: 'Hányféle sorrendben állhatnak fel?',
  visual: null,
  options: ['24', '48', '60', '120'],
  answer: '48',
  keywords: ['kombinatorika', 'permutáció', 'feltételes sorrend'],
  solution: `Tekintsük Annát és Bencét egyetlen összetartozó „blokknak”. Így 4 elemet kell sorba rendezni (a blokk + Csilla, Dávid, Emma):

$$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$$

A blokkon belül Anna és Bence 2-féleképpen állhat (Anna–Bence vagy Bence–Anna), ezért:

$$24 \\cdot 2 = \\mathbf{48}$$

*A 24-nél kimarad a két diák egymás közötti felcserélése, a 120 pedig a feltétel nélküli összes sorrend ($5!$). *`
},
{
  id: 'G8-S-A-29',
  slotId: 'S-A-29',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Nyelvtanulás — csak angol',
  difficulty: 4,
  scenario: 'Egy 40 fős évfolyamon felmérték, kik tanulnak angolt és kik németet. A Venn-diagramról leolvasható, hogy 9-en mindkét nyelvet tanulják, 11-en csak németet, 6-an pedig egyiket sem.',
  question: 'Az évfolyam hány százaléka tanul CSAK angolt?',
  visual: {
    type: 'venn',
    universe: 40,
    sets: [
      {
        label: 'Angol',
        color: '#2563eb'
      },
      {
        label: 'Német',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: '?',
      both: 9,
      onlyB: 11,
      neither: 6
    }
  },
  options: ['22,5%', '35%', '50%', '57,5%'],
  answer: '35%',
  keywords: ['Venn-diagram', 'halmazok', 'százalékszámítás'],
  solution: `Először kiszámítjuk a csak angolt tanulók létszámát:

$$40 - (9 + 11 + 6) = 40 - 26 = 14 \\text{ fő}$$

Ez a 40 fős évfolyam hány százaléka?

$$\\frac{14}{40} = \\frac{7}{20} = 0{,}35 = \\mathbf{35\\%}$$

*Az 57,5% a teljes angol halmaz aránya ($23/40$), beleértve a németet is tanulókat.*`
},
{
  id: 'G8-S-A-30',
  slotId: 'S-A-30',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Focibajnokság — átlagos gólszám',
  difficulty: 4,
  scenario: 'Az iskolai kispályás focibajnokság 20 mérkőzésén esett gólok számát az alábbi gyakorisági táblázat foglalja össze.',
  question: 'Mennyi a mérkőzésenkénti átlagos gólszám?',
  visual: {
    type: 'frequencyTable',
    caption: 'Gólok száma mérkőzésenként',
    headers: ['Gólok száma', 'Mérkőzések száma'],
    rows: [
      ['0', 2],
      ['1', 5],
      ['2', 6],
      ['3', 4],
      ['4', 2],
      ['5', 1]
    ]
  },
  options: ['2,0', '2,1', '2,5', '3,0'],
  answer: '2,1',
  keywords: ['gyakorisági táblázat', 'súlyozott átlag'],
  solution: `Először összeadjuk az összes rúgott gólt (gólszám $\\cdot$ gyakoriság):

$$0 \\cdot 2 + 1 \\cdot 5 + 2 \\cdot 6 + 3 \\cdot 4 + 4 \\cdot 2 + 5 \\cdot 1 = 0 + 5 + 12 + 12 + 8 + 5 = 42$$

Ezt elosztjuk a mérkőzések számával ($20$):

$$\\text{Átlag} = \\frac{42}{20} = \\mathbf{2{,}1}$$

*A 2,5 a 0–5 számok súlyozatlan átlaga, a 2,0 pedig a módusz és a medián.*`
},
{
  id: 'G8-S-A-31',
  slotId: 'S-A-31',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Akadályverseny — két osztály összehasonlítása',
  difficulty: 5,
  scenario: 'Az iskolai akadályverseny 4 állomásán a 8.a és a 8.b osztály által szerzett pontszámokat a csoportosított oszlopdiagram mutatja (állomásonként legfeljebb 20 pont volt szerezhető).',
  question: 'Mennyivel nagyobb a 8.b osztály állomásonkénti átlagpontszáma a 8.a osztályénál?',
  visual: {
    type: 'groupedBar',
    categories: ['Ügyességi', 'Logikai', 'Kísérleti', 'Kreatív'],
    series: [
      {
        name: '8.a',
        color: '#2563eb',
        values: [13, 18, 11, 16]
      },
      {
        name: '8.b',
        color: '#f59e0b',
        values: [17, 14, 19, 15]
      }
    ],
    yMax: 20,
    yLabel: 'Pontszám'
  },
  options: ['1,5 pont', '1,75 pont', '2,25 pont', '7 pont'],
  answer: '1,75 pont',
  keywords: ['csoportosított oszlopdiagram', 'átlag', 'összehasonlítás'],
  solution: `Számítsuk ki mindkét osztály összpontszámát és átlagát:

- **8.a:** $13 + 18 + 11 + 16 = 58$ pont $\\Rightarrow$ átlag: $58 : 4 = 14{,}5$ pont.
- **8.b:** $17 + 14 + 19 + 15 = 65$ pont $\\Rightarrow$ átlag: $65 : 4 = 16{,}25$ pont.

A két átlag különbsége:

$$16{,}25 - 14{,}5 = \\mathbf{1{,}75} \\text{ pont}$$

*(Gyorsabban: az összpontszámok különbsége $65 - 58 = 7$ pont, ezt 4-gyel osztva $7 : 4 = 1{,}75$ pont. A 7 pont az összkülönbség, nem az átlagoké.)*`
},
{
  id: 'G8-S-A-32',
  slotId: 'S-A-32',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.7',
  thinkingSub: '2.3',
  title: 'Röplabdabajnokság — oda-vissza körmérkőzés',
  difficulty: 5,
  scenario: 'A megyei röplabdabajnokságban 9 csapat indul. A kiírás szerint minden csapat minden másik csapattal pontosan kétszer játszik (egyszer hazai pályán, egyszer idegenben).',
  question: 'Hány mérkőzést rendeznek összesen a bajnokságban?',
  visual: null,
  options: ['36', '72', '81', '144'],
  answer: '72',
  keywords: ['gráf', 'élek száma', 'körmérkőzés'],
  solution: `Egyetlen körben 9 csapat között minden páros egyszer játszik (teljes gráf éleinek száma):

$$\\frac{9 \\cdot 8}{2} = 36 \\text{ mérkőzés}$$

Mivel minden pár kétszer (oda-vissza) mérkőzik meg egymással:

$$36 \\cdot 2 = \\mathbf{72} \\text{ mérkőzés}$$

*(Másképp: mind a 9 csapatnak 8 hazai meccse van, így $9 \\cdot 8 = 72$. A 36 csak egy kör eredménye, a 144-nél kétszer számoltuk minden meccset.)*`
},
{
  id: 'G8-S-A-33',
  slotId: 'S-A-33',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Két dobókocka — összeg legalább 9',
  difficulty: 5,
  scenario: 'Két szabályos, hatoldalú dobókockával (egy pirossal és egy kékkel) egyszerre dobunk, és összeadjuk a dobott pontszámokat.',
  question: 'Mi a valószínűsége, hogy a két szám összege legalább 9?',
  visual: null,
  options: ['1/6', '5/18', '4/11', '5/12'],
  answer: '5/18',
  keywords: ['valószínűség', 'két kocka', 'esetek összeszámlálása'],
  solution: `Összes lehetséges kimenetel: $6 \\cdot 6 = 36$.

A kedvező (legalább 9-es összegű) számpárok:
- **9:** $(3;6), (4;5), (5;4), (6;3)$ — 4 eset
- **10:** $(4;6), (5;5), (6;4)$ — 3 eset
- **11:** $(5;6), (6;5)$ — 2 eset
- **12:** $(6;6)$ — 1 eset

Összesen $4 + 3 + 2 + 1 = 10$ kedvező eset:

$$P = \\frac{10}{36} = \\mathbf{\\frac{5}{18}}$$

*Az 1/6 akkor jön ki, ha a 9-et kihagyjuk („9-nél nagyobb”), a 4/11 pedig abból a tévhitből, hogy a 11 lehetséges összeg (2–12) egyforma esélyű.*`
},
{
  id: 'G8-S-A-34',
  slotId: 'S-A-34',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Fesztiválmenü — kizárt párosítás',
  difficulty: 4,
  scenario: 'Egy gasztrofesztiválon egy háromfogásos menü 1 levesből, 1 főételből és 1 desszertből áll. A kínálatot a táblázat mutatja. A séf kérése szerint a gyümölcsleves mellé egyik csokoládés desszert (csokimousse, brownie) sem választható.',
  question: 'Hányféle megengedett háromfogásos menü állítható össze?',
  visual: {
    type: 'table',
    caption: 'Fesztiválmenü kínálata',
    headers: ['Fogás', 'Választható ételek'],
    rows: [
      ['Leves (3)', 'Húsleves, Paradicsomleves, Gyümölcsleves'],
      ['Főétel (4)', 'Rántott sajt, Csirkepaprikás, Lasagne, Lazac'],
      ['Desszert (3)', 'Somlói, Csokimousse, Brownie']
    ]
  },
  options: ['24', '28', '34', '36'],
  answer: '28',
  keywords: ['kombinatorika', 'szorzási szabály', 'kizárás'],
  solution: `Feltétel nélkül az összes lehetséges menü száma:

$$3 \\cdot 4 \\cdot 3 = 36$$

A kizárt kombinációk (gyümölcsleves + bármelyik a 4 főételből + valamelyik a 2 csokoládés desszertből):

$$1 \\cdot 4 \\cdot 2 = 8$$

A megengedett menük száma:

$$36 - 8 = \\mathbf{28}$$

*A 34 akkor adódik, ha csak 2-t vonunk le a 36-ból, megfeledkezve arról, hogy mind a 4 főétellel kizárt az a 2 desszert.*`
},
{
  id: 'G8-S-A-35',
  slotId: 'S-A-35',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.3',
  title: 'Zenei ízlés — komplementer esemény',
  difficulty: 3,
  scenario: 'Egy 200 fős iskolai felmérésben minden diák pontosan egy kedvenc zenei műfajt jelölt meg. Az eredményeket a kördiagram mutatja. Véletlenszerűen kiválasztunk egy tanulót a megkérdezettek közül.',
  question: 'Mi a valószínűsége, hogy a kiválasztott tanuló NEM a popzenét és NEM a klasszikus zenét jelölte meg?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Pop',
        value: 80,
        color: '#2563eb'
      },
      {
        label: 'Rock',
        value: 50,
        color: '#ef4444'
      },
      {
        label: 'Hip-hop',
        value: 40,
        color: '#f59e0b'
      },
      {
        label: 'Klasszikus',
        value: 30,
        color: '#16a34a'
      }
    ]
  },
  options: ['0,45', '0,55', '0,60', '0,85'],
  answer: '0,45',
  keywords: ['valószínűség', 'komplementer esemény', 'kördiagram'],
  solution: `A kördiagramról leolvasható, hogy a pop aránya $40\\%$, a klasszikus zenéé $15\\%$.

A kettő együtt: $40\\% + 15\\% = 55\\% = 0{,}55$.

A komplementer esemény (sem pop, sem klasszikus, vagyis rock vagy hip-hop) valószínűsége:

$$P = 1 - 0{,}55 = \\mathbf{0{,}45}$$

*A 0,55 magának a kizárt eseménynek a valószínűsége, nem a komplementeréé.*`
},
{
  id: 'G8-S-A-36',
  slotId: 'S-A-36',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Heti sportolás — átlag és medián',
  difficulty: 6,
  scenario: 'Tíz nyolcadikos diákot megkérdeztek, hány órát sportoltak a múlt héten. Az adatokat (órában) az alábbi pontdiagram ábrázolja.',
  question: 'Mennyivel nagyobb az adatsor átlaga a mediánjánál?',
  visual: {
    type: 'dotPlot',
    values: [2, 3, 3, 4, 4, 5, 5, 6, 6, 14],
    xMin: 1,
    xMax: 15,
    label: 'Heti sportolási idő (óra)'
  },
  options: ['0,2 óra', '0,7 óra', '1,2 óra', '12 óra'],
  answer: '0,7 óra',
  keywords: ['pontdiagram', 'átlag', 'medián', 'kiugró érték'],
  solution: `A 10 adat növekvő sorrendben: $2, 3, 3, 4, 4, 5, 5, 6, 6, 14$.

- **Átlag:** $\\dfrac{2 + 3 + 3 + 4 + 4 + 5 + 5 + 6 + 6 + 14}{10} = \\dfrac{52}{10} = 5{,}2$ óra.
- **Medián:** páros elemszámnál az 5. és 6. adat átlaga: $\\dfrac{4 + 5}{2} = 4{,}5$ óra.

A kettő különbsége:

$$5{,}2 - 4{,}5 = \\mathbf{0{,}7} \\text{ óra}$$

*A 12 óra az adatsor terjedelme ($14 - 2$), az 1,2 óra pedig akkor jön ki, ha a mediánt 4-nek vesszük.*`
},
{
  id: 'G8-S-A-37',
  slotId: 'S-A-37',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Sportkörök — metszet kiszámítása',
  difficulty: 5,
  scenario: 'Egy 36 fős évfolyamon 22 tanuló jár kosárlabdára, 19 tanuló jár úszásra, 4-en pedig egyik sportágra sem járnak.',
  question: 'Hány tanuló jár mindkét sportágra?',
  visual: {
    type: 'venn',
    universe: 36,
    sets: [
      {
        label: 'Kosárlabda (22)',
        color: '#2563eb'
      },
      {
        label: 'Úszás (19)',
        color: '#0891b2'
      }
    ],
    regions: {
      both: '?',
      neither: 4
    }
  },
  options: ['5 fő', '9 fő', '13 fő', '17 fő'],
  answer: '9 fő',
  keywords: ['Venn-diagram', 'metszet', 'halmazok'],
  solution: `Legalább az egyik sportágra járó tanulók száma:

$$36 - 4 = 32 \\text{ fő}$$

Ha összeadjuk a két sportkör létszámát ($22 + 19 = 41$), a mindkettőre járókat kétszer számoltuk. Így a metszet:

$$41 - 32 = \\mathbf{9} \\text{ fő}$$

*Az 5 fő akkor jön ki, ha a 4 nem sportoló tanulót elfelejtjük levonni ($22 + 19 - 36 = 5$).*`
},
{
  id: 'G8-S-A-38',
  slotId: 'S-A-38',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: 'Hárombetűs azonosítók',
  difficulty: 4,
  scenario: 'Az $\\{A, E, K, L, M, T\\}$ betűkészletből 3 betűs raktárkódokat készítünk úgy, hogy a kód magánhangzóval kezdődjön, mássalhangzóra végződjön, és a betűk ismétlődhetnek.',
  question: 'Hány különböző ilyen kód létezik?',
  visual: null,
  options: ['16', '32', '48', '216'],
  answer: '48',
  keywords: ['kombinatorika', 'ismétléses variáció', 'szorzási szabály'],
  solution: `A készletben 2 magánhangzó ($A, E$) és 4 mássalhangzó ($K, L, M, T$), összesen 6 betű van.

- **1. hely** (magánhangzó): 2-féle
- **2. hely** (bármelyik betű, ismétlés megengedett): 6-féle
- **3. hely** (mássalhangzó): 4-féle

Összesen:

$$2 \\cdot 6 \\cdot 4 = \\mathbf{48}$$

*A 32 akkor adódik, ha a középső helyre tévesen csak a 4 maradék betűt engedjük, a 216 pedig a feltétel nélküli $6^3$.*`
},
{
  id: 'G8-S-A-39',
  slotId: 'S-A-39',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: 'Pizzafeltétek — három különböző',
  difficulty: 5,
  scenario: 'Egy pizzériában 7 különböző feltét (sonka, gomba, kukorica, olívabogyó, bacon, jalapeno, ananász) közül pontosan 3 különbözőt választhatunk az akciós pizzára. A feltétek felrakási sorrendje nem számít.',
  question: 'Hányféle különböző pizzát állíthatunk össze?',
  visual: null,
  options: ['21', '35', '105', '210'],
  answer: '35',
  keywords: ['kombinatorika', 'kombináció', 'ismétlés nélküli kiválasztás'],
  solution: `Ha a sorrend számítana, $7 \\cdot 6 \\cdot 5 = 210$-féleképpen választhatnánk 3 feltétet.

Mivel ugyanaz a 3 feltét $3! = 3 \\cdot 2 \\cdot 1 = 6$-féle sorrendben adja ugyanazt a pizzát, osztanunk kell 6-tal:

$$\\binom{7}{3} = \\frac{7 \\cdot 6 \\cdot 5}{3 \\cdot 2 \\cdot 1} = \\mathbf{35}$$

*A 210 a sorrend figyelembevételével kapott szám, a 21 pedig a téves $7 \\cdot 3$ szorzat.*`
},
{
  id: 'G8-S-A-40',
  slotId: 'S-A-40',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Könyvtári kölcsönzések — szombati ugrás',
  difficulty: 6,
  scenario: 'Egy városi könyvtárban hétfőtől péntekig (5 munkanapon) naponta átlagosan 64 könyvet kölcsönöztek ki. A szombati olvasónap után a hétfőtől szombatig tartó 6 napos időszak napi átlaga 70 könyvre emelkedett.',
  question: 'Hány könyvet kölcsönöztek ki szombaton?',
  visual: {
    type: 'table',
    caption: 'Könyvtári kölcsönzési adatok',
    headers: ['Időszak', 'Napok száma', 'Napi átlag'],
    rows: [
      ['Hétfő–péntek', '5 nap', '64 könyv'],
      ['Hétfő–szombat', '6 nap', '70 könyv']
    ]
  },
  options: ['76 könyv', '80 könyv', '94 könyv', '100 könyv'],
  answer: '100 könyv',
  keywords: ['átlag', 'összeg visszaszámítása', 'statisztika'],
  solution: `Számítsuk ki a kikölcsönzött könyvek összmennyiségét a két időszakban:

- Hétfőtől péntekig (5 nap): $5 \\cdot 64 = 320$ könyv.
- Hétfőtől szombatig (6 nap): $6 \\cdot 70 = 420$ könyv.

A kettő különbsége a szombati kölcsönzés:

$$420 - 320 = \\mathbf{100} \\text{ könyv}$$

*A 76 könyv tipikus hiba: csak a 6-os átlagnövekedést adja hozzá a 70-hez ($70 + 6$), mintha csak egy nap átlagát kellett volna megemelni.*`
},
{
  id: 'G8-S-A-41',
  slotId: 'S-A-41',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.1',
  title: 'Papírgyűjtés — osztályok aránya',
  difficulty: 3,
  scenario: 'A nyolcadik évfolyam négy osztálya papírgyűjtési versenyen vett részt. Az egyes osztályok által összegyűjtött mennyiségeket az ábra mutatja.',
  question: 'Az évfolyam teljes összmennyiségének hány százalékát gyűjtötte a 8.b osztály?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: '8.a',
        count: 180,
        unit: 'kg',
        color: '#dbeafe'
      },
      {
        label: '8.b',
        count: 240,
        unit: 'kg',
        color: '#fef3c7'
      },
      {
        label: '8.c',
        count: 150,
        unit: 'kg',
        color: '#dcfce7'
      },
      {
        label: '8.d',
        count: 180,
        unit: 'kg',
        color: '#f3e8ff'
      }
    ]
  },
  options: ['24%', '30%', '32%', '40%'],
  answer: '32%',
  keywords: ['adatgyűjtés', 'relatív gyakoriság', 'százalékszámítás'],
  solution: `Az évfolyam által gyűjtött összes papír:

$$180 + 240 + 150 + 180 = 750 \\text{ kg}$$

A 8.b osztály részesedése:

$$\\frac{240}{750} = \\frac{24}{75} = \\frac{8}{25} = 0{,}32 = \\mathbf{32\\%}$$

*A 24% akkor jön ki, ha a 240 kg-ot tévesen 1000 kg-hoz viszonyítjuk.*`
},
{
  id: 'G8-S-A-42',
  slotId: 'S-A-42',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Golyóhúzás visszatevés nélkül',
  difficulty: 6,
  scenario: 'Egy átlátszatlan zsákban 4 piros és 6 kék golyó van. Egymás után, visszatevés nélkül kihúzunk 2 golyót.',
  question: 'Mi a valószínűsége, hogy mindkét kihúzott golyó piros?',
  visual: null,
  options: ['2/15', '4/25', '1/5', '2/5'],
  answer: '2/15',
  keywords: ['valószínűség', 'kétlépéses kísérlet', 'visszatevés nélkül'],
  solution: `- Az első húzásnál 10 golyóból 4 piros: $P_1 = \\dfrac{4}{10}$.
- Ha az első piros volt, visszatevés nélkül már csak 9 golyó marad, ebből 3 piros: $P_2 = \\dfrac{3}{9}$.

A két esemény együttes valószínűsége:

$$P = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90} = \\mathbf{\\frac{2}{15}}$$

*A 4/25 a visszatevéses húzás eredménye ($\\frac{4}{10} \\cdot \\frac{4}{10}$).*`
},
{
  id: 'G8-S-A-43',
  slotId: 'S-A-43',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Három érmedobás — pontosan két fej',
  difficulty: 3,
  scenario: 'Egy szabályos pénzérmét háromszor egymás után feldobunk. A lehetséges kimeneteleket (F = fej, Í = írás) a fadiagram szemlélteti.',
  question: 'Mi a valószínűsége, hogy pontosan kétszer dobunk fejet?',
  visual: {
    type: 'treeDiagram',
    root: 'Start',
    levels: [
      {
        label: '1. dobás',
        branches: ['F', 'Í']
      },
      {
        label: '2. dobás',
        branches: ['F', 'Í']
      },
      {
        label: '3. dobás',
        branches: ['F', 'Í']
      }
    ]
  },
  options: ['1/8', '1/4', '3/8', '1/2'],
  answer: '3/8',
  keywords: ['fadiagram', 'valószínűség', 'érmedobás'],
  solution: `A fadiagramnak $2 \\cdot 2 \\cdot 2 = 8$ egyenlő esélyű végpontja (kimenetele) van.

A pontosan két fejet tartalmazó kimenetelek: **FFÍ**, **FÍF**, **ÍFF** — ez 3 kedvező eset.

$$P = \\mathbf{\\frac{3}{8}}$$

*Az 1/2 a „legalább két fej” valószínűsége (4/8, mert ott az FFF is beleszámít).*`
},
{
  id: 'G8-S-A-44',
  slotId: 'S-A-44',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.4',
  thinkingSub: '2.3',
  title: 'Büfé-felmérés — becslés mintából',
  difficulty: 4,
  scenario: 'Egy 600 fős iskolában a diákönkormányzat meg akarja becsülni, hányan támogatják az egészséges büfékínálat bevezetését. Véletlenszerűen megkérdeztek 48 tanulót, és közülük 30-an igennel szavaztak.',
  question: 'A reprezentatív minta alapján körülbelül hány diák támogatja a javaslatot az egész iskolában?',
  visual: {
    type: 'table',
    caption: 'Reprezentatív mintavétel eredménye',
    headers: ['Válasz', 'Mintában (fő)'],
    rows: [
      ['Támogatja', '30'],
      ['Nem támogatja', '18'],
      ['Összesen megkérdezett', '48']
    ]
  },
  options: ['300 fő', '360 fő', '375 fő', '420 fő'],
  answer: '375 fő',
  keywords: ['mintavétel', 'relatív gyakoriság', 'becslés'],
  solution: `A mintában a támogatók relatív gyakorisága:

$$\\frac{30}{48} = \\frac{5}{8} = 0{,}625 = 62{,}5\\%$$

Ezt az arányt kiterjesztjük a 600 fős teljes iskolára:

$$600 \\cdot \\frac{5}{8} = 75 \\cdot 5 = \\mathbf{375} \\text{ fő}$$

*A 360 fő pontatlan, 60%-os kerekítésből adódik, a 300 fő pedig csak a tanulók fele.*`
},
{
  id: 'G8-S-A-45',
  slotId: 'S-A-45',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: '100 méteres döntő — dobogós sorrend',
  difficulty: 4,
  scenario: 'Az iskolai atlétikaverseny 100 méteres síkfutásának döntőjébe 8 versenyző jutott be. Holtverseny nincs.',
  question: 'Hányféleképpen alakulhat ki az arany-, az ezüst- és a bronzérmes sorrendje?',
  visual: null,
  options: ['24', '56', '336', '512'],
  answer: '336',
  keywords: ['kombinatorika', 'variáció', 'dobogó'],
  solution: `Az érmeknél számít a sorrend, és egy versenyző csak egy helyet szerezhet meg:

- **1. hely (arany):** 8-féleképpen
- **2. hely (ezüst):** a maradék 7 futóból 7-féleképpen
- **3. hely (bronz):** a maradék 6 futóból 6-féleképpen

Összesen:

$$8 \\cdot 7 \\cdot 6 = \\mathbf{336}$$

*Az 56-nál nem vettük figyelembe a sorrendet ($\\binom{8}{3}$), az 512 ($8^3$) pedig megengedné, hogy ugyanaz a futó több érmet is nyerjen.*`
},
{
  id: 'G8-S-A-46',
  slotId: 'S-A-46',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.2',
  thinkingSub: '2.2',
  title: '1000 méteres futás — medián hisztogramról',
  difficulty: 5,
  scenario: 'A 8. évfolyam 40 diákjának 1000 méteres futóeredményeit (perc:másodperc) a hisztogram mutatja. A 40 időeredményt növekvő sorrendbe állítjuk.',
  question: 'Melyik időintervallumba esik az adatsor mediánja?',
  visual: {
    type: 'histogram',
    bins: [
      {
        range: '3:30–3:59',
        count: 4,
        color: '#2563eb'
      },
      {
        range: '4:00–4:29',
        count: 15,
        color: '#2563eb'
      },
      {
        range: '4:30–4:59',
        count: 11,
        color: '#2563eb'
      },
      {
        range: '5:00–5:29',
        count: 7,
        color: '#2563eb'
      },
      {
        range: '5:30–5:59',
        count: 3,
        color: '#2563eb'
      }
    ],
    xLabel: 'Időeredmény (perc:mp)',
    yLabel: 'Tanulók száma (fő)'
  },
  options: ['3:30–3:59', '4:00–4:29', '4:30–4:59', '5:00–5:29'],
  answer: '4:30–4:59',
  keywords: ['hisztogram', 'medián', 'halmozott gyakoriság'],
  solution: `Összesen $4 + 15 + 11 + 7 + 3 = 40$ adat van, ezért a medián a növekvő sorrendben a **20. és 21.** adat átlaga.

Számoljuk a halmozott gyakoriságokat:
- **3:30–3:59:** az 1–4. futó (összesen 4)
- **4:00–4:29:** az 5–19. futó (összesen $4 + 15 = 19$)
- **4:30–4:59:** a 20–30. futó (összesen $19 + 11 = 30$)

A 20. és a 21. adat is a **4:30–4:59** intervallumba esik.

*A 4:00–4:29 a legmagasabb oszlop (módusz sávja), de ott csak a 19. adatig jutunk el!*`
},
{
  id: 'G8-S-A-47',
  slotId: 'S-A-47',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Nyári tábor — százalékos Venn-diagram',
  difficulty: 6,
  scenario: 'Egy 150 fős nyári táborban a gyerekek 64%-a tud úszni, 52%-a tud kerékpározni, 10%-uk pedig egyik sportot sem űzi.',
  question: 'Hány táborozó tud úszni is és kerékpározni is?',
  visual: {
    type: 'venn',
    universe: 150,
    sets: [
      {
        label: 'Úszás (64%)',
        color: '#0891b2'
      },
      {
        label: 'Kerékpár (52%)',
        color: '#16a34a'
      }
    ],
    regions: {
      both: '?',
      neither: '10%'
    }
  },
  options: ['24 fő', '36 fő', '39 fő', '54 fő'],
  answer: '39 fő',
  keywords: ['Venn-diagram', 'százalék', 'metszet'],
  solution: `Legalább az egyik sportot űzők aránya:

$$100\\% - 10\\% = 90\\%$$

A mindkét sportot űzők (metszet) aránya:

$$64\\% + 52\\% - 90\\% = 116\\% - 90\\% = 26\\%$$

Létszámra átszámítva (150 főnek a 26%-a):

$$150 \\cdot 0{,}26 = \\mathbf{39} \\text{ fő}$$

*A 24 fő akkor jön ki, ha a 10%-ot nem vonjuk ki ($116\\% - 100\\% = 16\\%$, és $150 \\cdot 0{,}16 = 24$).*`
},
{
  id: 'G8-S-A-48',
  slotId: 'S-A-48',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.9',
  thinkingSub: '2.2',
  title: 'Futóverseny — logikai sorrend',
  difficulty: 5,
  scenario: `Négy barát — Áron, Bogi, Csongor és Dóra — egy terepfutás első négy helyén végzett (nincs holtverseny). Tudjuk, hogy:
1. Áron nem lett első, de megelőzte Bogit.
2. Dóra közvetlenül Csongor előtt végzett.
3. Csongor megelőzte Bogit.`,
  question: 'Ki végzett a harmadik helyen?',
  visual: null,
  options: ['Áron', 'Bogi', 'Csongor', 'Dóra'],
  answer: 'Áron',
  keywords: ['logika', 'következtetés', 'sorrend'],
  solution: `A 2. feltétel szerint (Dóra, Csongor) egymás után áll a sorrendben: ez lehet $(1., 2.)$, $(2., 3.)$ vagy $(3., 4.)$.

- Ha $(2., 3.)$ vagy $(3., 4.)$ lenne, akkor az 1. helyre Áronnak vagy Boginak kellene kerülnie. Mivel Áron nem lett első, Bogi lenne az 1., de akkor Áron nem előzhetné meg Bogit — ellentmondás!
- Tehát **Dóra 1., Csongor 2.**

A maradék 3. és 4. helyen Áron megelőzte Bogit, így **Áron 3., Bogi 4.** (Csongor is megelőzte Bogit: $2 < 4$, minden feltétel teljesül.)

A harmadik helyezett tehát **Áron**.

*Csongor a 2., Dóra az 1., Bogi pedig a 4. helyen végzett.*`
},
{
  id: 'G8-S-A-49',
  slotId: 'S-A-49',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Tombola — legalább egy nyerő jegy',
  difficulty: 7,
  scenario: 'Az iskolai tombola dobozában lévő 15 sorsjegy szín szerinti eloszlását az oszlopdiagram mutatja. Csak a piros sorsjegyek nyernek. Egyszerre (visszatevés nélkül) kihúzunk 2 sorsjegyet.',
  question: 'Mi a valószínűsége, hogy legalább az egyik kihúzott sorsjegy nyerő?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Piros (nyerő)',
        value: 5,
        color: '#ef4444'
      },
      {
        label: 'Kék',
        value: 6,
        color: '#2563eb'
      },
      {
        label: 'Zöld',
        value: 4,
        color: '#16a34a'
      }
    ],
    yMax: 8,
    yLabel: 'Sorsjegyek száma (db)'
  },
  options: ['3/7', '4/7', '5/9', '2/3'],
  answer: '4/7',
  keywords: ['valószínűség', 'komplementer esemény', 'visszatevés nélkül', 'oszlopdiagram'],
  solution: `Összesen $5 + 6 + 4 = 15$ sorsjegy van, ebből $5$ nyerő (piros) és $10$ nem nyerő.

Számítsuk ki a komplementer esemény (egyik sem nyer, azaz mindkettő nem-piros) valószínűségét:

$$P(\\text{egyik sem nyer}) = \\frac{10}{15} \\cdot \\frac{9}{14} = \\frac{90}{210} = \\frac{3}{7}$$

Így a legalább egy nyerő jegy valószínűsége:

$$P(\\text{legalább egy nyer}) = 1 - \\frac{3}{7} = \\mathbf{\\frac{4}{7}}$$

*A 3/7 a komplementer esemény (semmit sem nyerünk), az 5/9 a visszatevéses húzás eredménye ($1 - (\\frac{2}{3})^2$), a 2/3 pedig a téves összeadás ($\\frac{5}{15} + \\frac{5}{15}$).*`
},
{
  id: 'G8-S-A-50',
  slotId: 'S-A-50',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.7',
  thinkingSub: '2.4',
  title: 'Túraösvények a kilátótól a táborig',
  difficulty: 7,
  scenario: 'Az osztálykiránduláson a Kilátótól a Táborig kijelölt, egyirányú (lefelé vezető) túraösvényeken lehet lejutni. Az egyes pontok közötti ösvények számát a táblázat mutatja.',
  question: 'Hány különböző útvonalon juthat el a csapat a Kilátótól a Táborig?',
  visual: {
    type: 'table',
    caption: 'Egyirányú túraösvények száma',
    headers: ['Szakasz', 'Ösvények száma'],
    rows: [
      ['Kilátó → Forrás', '3'],
      ['Forrás → Tábor', '4'],
      ['Kilátó → Barlang', '2'],
      ['Barlang → Tábor', '5'],
      ['Forrás → Barlang', '2']
    ]
  },
  options: ['16', '22', '42', '52'],
  answer: '52',
  keywords: ['eseménygráf', 'utak összeszámlálása', 'szorzási és összeadási szabály'],
  solution: `A Kilátótól a Táborig háromféle csomópont-sorrendben juthatunk el:

1. **Kilátó → Forrás → Tábor:** $3 \\cdot 4 = 12$ útvonal
2. **Kilátó → Barlang → Tábor:** $2 \\cdot 5 = 10$ útvonal
3. **Kilátó → Forrás → Barlang → Tábor:** $3 \\cdot 2 \\cdot 5 = 30$ útvonal

A három kizáró eset összege:

$$12 + 10 + 30 = \\mathbf{52} \\text{ útvonal}$$

*A 22 akkor jön ki, ha elfelejtjük a Forrás → Barlang összekötő ágat, a 16 pedig a számok téves összeadásából ($3+4+2+5+2$).*`
},
{
  id: 'G8-S-K-01',
  slotId: 'S-K-01',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Pótolt dolgozatok átlaga',
  difficulty: 6,
  scenario: 'Egy 8. osztály 21 tanulója megírta a történelemdolgozatot; az érdemjegyek eloszlását a diagram mutatja. Négy hiányzó tanuló utólag pótolta a dolgozatot, és velük együtt a 25 fős osztály átlaga pontosan **3,6** lett.',
  question: 'Mennyi lett a 4 pótló tanuló dolgozatainak átlaga?',
  visual: {
    type: 'histogram',
    bins: [
      {
        range: '1',
        count: 1
      },
      {
        range: '2',
        count: 3
      },
      {
        range: '3',
        count: 5
      },
      {
        range: '4',
        count: 7
      },
      {
        range: '5',
        count: 5
      }
    ],
    xLabel: 'Érdemjegy',
    yLabel: 'Tanulók száma (fő)'
  },
  options: ['3,5', '3,75', '4,0', '4,25'],
  answer: '3,75',
  keywords: ['átlag', 'összeg', 'gyakoriság', 'hiányzó adatok'],
  solution: `**1. Az első 21 tanuló jegyeinek összege:**
$$1 \\cdot 1 + 2 \\cdot 3 + 3 \\cdot 5 + 4 \\cdot 7 + 5 \\cdot 5 = 1 + 6 + 15 + 28 + 25 = 75$$

**2. A teljes 25 fős osztály jegyeinek összege:**
$$25 \\cdot 3{,}6 = 90$$

**3. A 4 pótló tanuló jegyeinek összege és átlaga:**
$$90 - 75 = 15, \\qquad \\frac{15}{4} = \\mathbf{3{,}75}$$

*A 3,5 vagy 4,0 tipikus becslési hiba, ha nem számoljuk ki a két összeg különbségét.*`
},
{
  id: 'G8-S-K-02',
  slotId: 'S-K-02',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.1',
  title: 'Szakkörök az évfolyamon',
  difficulty: 6,
  scenario: 'Egy iskola 8. évfolyamára **80** diák jár. A diákok **65%-a** jár sportkörre, **45%-a** zeneiskolába, és **15%-a** egyikbe sem.',
  question: 'Hány olyan nyolcadikos van, aki **csak az egyik** foglalkozásra jár (vagy csak sportkörre, vagy csak zeneiskolába)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Sportkör (65%)',
        color: '#2563eb'
      },
      {
        label: 'Zeneiskola (45%)',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: '?',
      both: '?',
      onlyB: '?',
      neither: '15%'
    },
    universe: 80
  },
  options: ['20 fő', '48 fő', '56 fő', '68 fő'],
  answer: '48 fő',
  keywords: ['halmazok', 'Venn-diagram', 'százalék', 'kizáró vagy'],
  solution: `**1. Létszámok kiszámítása 80 főből:**
- Sportkör: $80 \\cdot 0{,}65 = 52$ fő
- Zeneiskola: $80 \\cdot 0{,}45 = 36$ fő
- Egyik sem: $80 \\cdot 0{,}15 = 12$ fő

**2. Legalább az egyikre járók (unió):**
$$80 - 12 = 68\\text{ fő}$$

**3. Mindkettőre járók (metszet):**
$$52 + 36 - 68 = 20\\text{ fő}$$

**4. Csak az egyikre járók:**
$$68 - 20 = \\mathbf{48}\\text{ fő}$$
*(Ellenőrzés: csak sport $52 - 20 = 32$, csak zene $36 - 20 = 16$, együtt $32 + 16 = 48$.)*

*A 20 fő a mindkettőre járók száma, a 68 fő pedig az unió — a kérdés kifejezetten a „csak egyik” részre vonatkozott.*`
},
{
  id: 'G8-S-K-03',
  slotId: 'S-K-03',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.4',
  thinkingSub: '3.5',
  title: 'Napelem-termelés és fogyasztás',
  difficulty: 7,
  scenario: 'Egy családi ház negyedéves napelem-termelését és áramfogyasztását (kWh-ban) mutatja a csoportosított oszlopdiagram.',
  question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
  visual: {
    type: 'groupedBar',
    categories: ['I. n.év', 'II. n.év', 'III. n.év', 'IV. n.év'],
    series: [
      {
        name: 'Termelés',
        color: '#16a34a',
        values: [500, 1200, 1100, 500]
      },
      {
        name: 'Fogyasztás',
        color: '#2563eb',
        values: [950, 650, 700, 1000]
      }
    ],
    yMax: 1400,
    yLabel: 'Energia (kWh)'
  },
  options: [
    'Az éves teljes termelés pontosan megegyezik az éves teljes fogyasztással.',
    'A második félévben több áramot termeltek, mint az első félévben.',
    'A III. negyedévben a termelés több mint kétszerese volt a fogyasztásnak.',
    'A fogyasztás negyedéves átlaga meghaladja a 850 kWh-t.'
  ],
  answer: 'Az éves teljes termelés pontosan megegyezik az éves teljes fogyasztással.',
  keywords: ['csoportosított oszlopdiagram', 'állítások értékelése', 'összeg', 'átlag'],
  solution: `Ellenőrizzük az állításokat egyenként:

- **1. állítás:**
  - Éves termelés: $500 + 1200 + 1100 + 500 = 3300\\text{ kWh}$.
  - Éves fogyasztás: $950 + 650 + 700 + 1000 = 3300\\text{ kWh}$.
  - Megegyeznek → **IGAZ**.
- **2. állítás:** I. félév termelése $500 + 1200 = 1700\\text{ kWh}$, II. félévé $1100 + 500 = 1600\\text{ kWh}$ → hamis.
- **3. állítás:** III. negyedévben $2 \\cdot 700 = 1400 > 1100$, tehát nem kétszerese → hamis.
- **4. állítás:** Fogyasztás átlaga $\\frac{3300}{4} = 825\\text{ kWh} < 850\\text{ kWh}$ → hamis.`
},
{
  id: 'G8-S-K-04',
  slotId: 'S-K-04',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Nyolcadik futó: átlag és medián',
  difficulty: 6,
  scenario: 'Egy atlétikaedzésen 7 futó 100 méteres idejét rögzítették a táblázatban. Egy nyolcadik futó is csatlakozik a csapathoz úgy, hogy a 8 fős csapat **átlagideje pontosan 13,4 s** legyen.',
  question: 'Mennyi lesz ekkor a 8 fős csapat idejeinek **mediánja**?',
  visual: {
    type: 'table',
    caption: '100 méteres futóidők (s)',
    headers: ['1. futó', '2. futó', '3. futó', '4. futó', '5. futó', '6. futó', '7. futó'],
    rows: [
      ['12,4', '12,8', '13,0', '13,2', '13,5', '13,8', '14,4']
    ]
  },
  options: ['13,2 s', '13,35 s', '13,4 s', '13,5 s'],
  answer: '13,35 s',
  keywords: ['átlag', 'medián', 'új adat hatása'],
  solution: `**1. A 7 futó idejének összege:**
$$12{,}4 + 12{,}8 + 13{,}0 + 13{,}2 + 13{,}5 + 13{,}8 + 14{,}4 = 93{,}1\\text{ s}$$

**2. A 8. futó ideje:**
A 8 fős csapat összesített ideje $8 \\cdot 13{,}4 = 107{,}2\\text{ s}$, ezért a 8. futó ideje:
$$107{,}2 - 93{,}1 = 14{,}1\\text{ s}$$

**3. Rendezett sor és új medián:**
$$12{,}4;\\ 12{,}8;\\ 13{,}0;\\ \\mathbf{13{,}2};\\ \\mathbf{13{,}5};\\ 13{,}8;\\ 14{,}1;\\ 14{,}4$$
Páros elemszámnál (8 adat) a medián a 4. és az 5. elem átlaga:
$$\\frac{13{,}2 + 13{,}5}{2} = \\mathbf{13{,}35\\text{ s}}$$

*A 13,2 s az eredeti 7 adat mediánja volt, a 13,4 s pedig az új átlag, nem a medián.*`
},
{
  id: 'G8-S-K-05',
  slotId: 'S-K-05',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Két golyó visszatevés nélkül',
  difficulty: 6,
  scenario: 'Egy átlátszatlan dobozban **4 kék**, **2 piros** és **2 zöld** egyforma golyó van. Csukott szemmel, **visszatevés nélkül** egymás után két golyót húzunk ki.',
  question: 'Mennyi a valószínűsége annak, hogy a két kihúzott golyó **különböző színű**?',
  options: ['2/7', '5/8', '5/7', '3/4'],
  answer: '5/7',
  keywords: ['valószínűség', 'visszatevés nélküli húzás', 'komplementer esemény'],
  solution: `Összesen $4 + 2 + 2 = 8$ golyó van, így visszatevés nélkül $8 \\cdot 7 = 56$ egyenlő esélyű rendezett pár húzható.

Számoljuk ki először a **komplementer esemény** (azonos színűek) kedvező eseteit:
- Kék–kék: $4 \\cdot 3 = 12$
- Piros–piros: $2 \\cdot 1 = 2$
- Zöld–zöld: $2 \\cdot 1 = 2$

Azonos színű pár összesen $12 + 2 + 2 = 16$ van, tehát:
$$P(\\text{azonos}) = \\frac{16}{56} = \\frac{2}{7}$$

Így a különböző színűek valószínűsége:
$$P(\\text{különböző}) = 1 - \\frac{2}{7} = \\mathbf{\\frac{5}{7}}$$

*A 2/7 az azonos színűek valószínűsége; az 5/8 akkor jönne ki, ha visszatevéssel számolnánk ($1 - \\frac{16+4+4}{64} = \\frac{40}{64} = \\frac{5}{8}$).*`
},
{
  id: 'G8-S-K-06',
  slotId: 'S-K-06',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Ebédmenü feltétellel',
  difficulty: 5,
  scenario: 'Egy étterem ebédmenüjében egy főételt, egy köretet és egy italt választhatunk a táblázatból. A **bolognai tészta** azonban önálló egytálétel, ezért ahhoz **nem jár köret**; a többi három főétel mellé mindhárom köret választható.',
  question: 'Hány különböző ebédmenü állítható össze?',
  visual: {
    type: 'table',
    caption: 'Ebédmenü kínálat',
    headers: ['Főétel (4)', 'Köret (3)', 'Ital (3)'],
    rows: [
      ['Rántott csirke', 'Rizs', 'Ásványvíz'],
      ['Grillezett hal', 'Sült burgonya', 'Limonádé'],
      ['Cézár-saláta', 'Párolt zöldség', 'Jeges tea'],
      ['Bolognai tészta (köret nélkül)', '—', '—']
    ]
  },
  options: ['19', '27', '30', '36'],
  answer: '30',
  keywords: ['kombinatorika', 'szorzási szabály', 'esetszétválasztás'],
  solution: `Válasszuk szét két esetre a főétel szerint:

- **Körettel választható főételek (3 db):** $3 \\text{ főétel} \\cdot 3 \\text{ köret} \\cdot 3 \\text{ ital} = 27$ menü.
- **Bolognai tészta (köret nélkül):** $1 \\text{ főétel} \\cdot 3 \\text{ ital} = 3$ menü.

Összesen: $27 + 3 = \\mathbf{30}$ különböző menü.

*A 36 a feltétel figyelmen kívül hagyása ($4 \\cdot 3 \\cdot 3$), a 27 pedig a bolognai tészta teljes kihagyása.*`
},
{
  id: 'G8-S-K-07',
  slotId: 'S-K-07',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Várrom és barlang — kirándulók',
  difficulty: 7,
  scenario: 'Egy **37 fős** osztálykiránduláson a diákok két program (várrom, barlang) közül választhattak, de **4-en** egyikre sem mentek el, a parkban maradtak. **10 diák** mindkét helyszínen járt. A várromot összesen **kétszer annyian** nézték meg, mint ahányan **csak** a barlangba mentek el.',
  question: 'Hányan látogatták meg a **várromot** összesen?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Várrom',
        color: '#2563eb'
      },
      {
        label: 'Barlang',
        color: '#b45309'
      }
    ],
    regions: {
      onlyA: '?',
      both: 10,
      onlyB: 'x',
      neither: 4
    },
    universe: 37
  },
  options: ['12 fő', '21 fő', '22 fő', '26 fő'],
  answer: '22 fő',
  keywords: ['Venn-diagram', 'halmazok', 'egyenlet'],
  solution: `Jelölje $x$ a **csak barlangba** menők számát!

**1. A két program uniója:**
$$37 - 4 = 33\\text{ fő}$$

**2. A részek kifejezése $x$-szel:**
- A várromot összesen $2x$-en látták (ez magában foglalja a 10 közös látogatót is).
- Tehát az unió = $(\\text{várrom összesen}) + (\\text{csak barlang}) = 2x + x = 3x$.

**3. Egyenlet és megoldás:**
$$3x = 33 \\implies x = 11$$

A várromot látogatók száma: $2x = 2 \\cdot 11 = \\mathbf{22\\text{ fő}}$ *(ebből $22 - 10 = 12$ fő csak a várromnál járt)*.

*A 12 fő csak a várromot megnézők száma, a 21 fő pedig a barlangot látogatóké ($11 + 10$).*`
},
{
  id: 'G8-S-K-08',
  slotId: 'S-K-08',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.4',
  thinkingSub: '3.5',
  title: 'Két osztály Cooper-futása',
  difficulty: 6,
  scenario: 'Két nyolcadik osztály 12 perces Cooper-futásának statisztikai adatait hasonlítják össze az alábbi kártyákon.',
  question: 'Melyik állítás **biztosan IGAZ** a megadott adatok alapján?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '8.a osztály (20 fő)',
        formula: 'Terjedelem: 400 m',
        result: 'Átlag: 2150 m'
      },
      {
        label: '8.b osztály (30 fő)',
        formula: 'Terjedelem: 900 m',
        result: 'Átlag: 2250 m'
      }
    ]
  },
  options: [
    'A két osztály együttes átlaga 2210 m.',
    'A két osztály együttes átlaga 2200 m.',
    'A 8.b osztály legjobb futója biztosan többet futott, mint a 8.a legjobbja.',
    'A két osztály együttes terjedelme biztosan 1300 m.'
  ],
  answer: 'A két osztály együttes átlaga 2210 m.',
  keywords: ['súlyozott átlag', 'terjedelem', 'állítások értékelése'],
  solution: `**A két osztály együttes átlaga (létszámmal súlyozva):**
$$\\bar{x} = \\frac{20 \\cdot 2150 + 30 \\cdot 2250}{20 + 30} = \\frac{43\\,000 + 67\\,500}{50} = \\frac{110\\,500}{50} = \\mathbf{2210\\text{ m}}$$

Miért hamis a többi állítás?
- **2200 m:** csak egyenlő létszámú osztályoknál lenne igaz ($\\frac{2150 + 2250}{2}$).
- **Legjobb futó:** a 8.a-ban futhat 19 diák 2130 m-t és 1 diák 2530 m-t (átlag 2150 m, terjedelem 400 m), míg a 8.b-ben 29 diák 2280 m-t és 1 diák 1380 m-t (átlag 2250 m, terjedelem 900 m) — ekkor a 8.a legjobbja jobb!
- **Terjedelem:** két csoport egyesítésekor a terjedelem nem az eredeti terjedelmek összege.`
},
{
  id: 'G8-S-K-09',
  slotId: 'S-K-09',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.2',
  thinkingSub: '3.5',
  title: 'Könyvtári szavazás — kördiagram',
  difficulty: 6,
  scenario: 'Egy iskola felső tagozatosai (összesen **240 fő**) megszavazták, milyen műfajú könyveket szerezzen be az iskolai könyvtár. Az eredményt a kördiagram mutatja.',
  question: 'Melyik állítás **HAMIS** a felmérés eredményeiről?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Fantasy',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Krimi',
        value: 25,
        color: '#ef4444'
      },
      {
        label: 'Ismeretterjesztő',
        value: 20,
        color: '#16a34a'
      },
      {
        label: 'Sci-fi',
        value: 15,
        color: '#f59e0b'
      },
      {
        label: 'Egyéb',
        value: 5,
        color: '#64748b'
      }
    ]
  },
  options: [
    'A fantasy könyvekre szavazók száma 24 fővel több, mint a krimire szavazóké.',
    'Az ismeretterjesztő és a sci-fi kategóriát együtt pontosan 84-en választották.',
    'A krimi kategória körcikkének középponti szöge pontosan 90°.',
    'A fantasy kategória körcikkének középponti szöge pontosan 120°.'
  ],
  answer: 'A fantasy kategória körcikkének középponti szöge pontosan 120°.',
  keywords: ['kördiagram', 'középponti szög', 'százalékszámítás', 'állítások'],
  solution: `Számoljuk ki az egyes kategóriák létszámát (240 főből) és középponti szögét (360°-ból):

- **Fantasy (35%):** $240 \\cdot 0{,}35 = 84$ fő, szöge $360^\\circ \\cdot 0{,}35 = \\mathbf{126^\\circ}$ (nem $120^\\circ$!).
- **Krimi (25%):** $240 \\cdot 0{,}25 = 60$ fő, szöge $360^\\circ \\cdot 0{,}25 = 90^\\circ$. Különbség: $84 - 60 = 24$ fő → igaz.
- **Ismeretterjesztő + Sci-fi ($20\\% + 15\\% = 35\\%$):** $240 \\cdot 0{,}35 = 84$ fő → igaz.

Tehát a negyedik állítás **hamis** (a $120^\\circ$ pontosan $\\frac{1}{3} \\approx 33{,}3\\%$ lenne, nem $35\\%$).`
},
{
  id: 'G8-S-K-10',
  slotId: 'S-K-10',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Napi képernyőidő — becsült átlag',
  difficulty: 6,
  scenario: 'Egy 25 fős nyolcadik osztály diákjainak napi átlagos képernyőidejét (percben) 30 perces sávokba sorolták. A becsült átlagot az egyes sávok **középértékével** (osztályközép: 45, 75, 105, 135, 165 perc) számoljuk ki.',
  question: 'Mennyi a diákok becsült napi átlagos képernyőideje?',
  visual: {
    type: 'histogram',
    bins: [
      {
        range: '30–60',
        count: 4
      },
      {
        range: '60–90',
        count: 8
      },
      {
        range: '90–120',
        count: 7
      },
      {
        range: '120–150',
        count: 4
      },
      {
        range: '150–180',
        count: 2
      }
    ],
    xLabel: 'Napi képernyőidő (perc)',
    yLabel: 'Tanulók száma (fő)'
  },
  options: ['90,0 perc', '95,4 perc', '105,0 perc', '110,4 perc'],
  answer: '95,4 perc',
  keywords: ['hisztogram', 'osztályközép', 'súlyozott átlag'],
  solution: `**1. Összes tanuló száma:**
$$4 + 8 + 7 + 4 + 2 = 25\\text{ fő}$$

**2. Súlyozott összeg az osztályközepekkel:**
$$45 \\cdot 4 + 75 \\cdot 8 + 105 \\cdot 7 + 135 \\cdot 4 + 165 \\cdot 2 = 180 + 600 + 735 + 540 + 330 = 2385\\text{ perc}$$

**3. Becsült átlag:**
$$\\frac{2385}{25} = \\mathbf{95{,}4\\text{ perc}}$$

*A 105,0 perc az öt sáv közepének súlyozatlan átlaga; a 110,4 perc pedig a felső sávhatárokkal számolt túlbecslés.*`
},
{
  id: 'G8-S-K-11',
  slotId: 'S-K-11',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Három nyelv a nyári táborban',
  difficulty: 7,
  scenario: 'Egy nyelviskola **50 fős** nyári táborában **mindenki** tanul legalább egyet az angol, német és spanyol nyelvek közül. A felmérés adatai a táblázatban láthatók.',
  question: 'Hány diák tanul **csak németet** a táborban?',
  visual: {
    type: 'table',
    caption: 'Nyelvtanulók létszáma (50 fő)',
    headers: ['Csoport', 'Létszám (fő)'],
    rows: [
      ['Angol', 32],
      ['Német', 24],
      ['Spanyol', 18],
      ['Angol és német is', 12],
      ['Angol és spanyol is', 8],
      ['Német és spanyol is', 7]
    ]
  },
  options: ['3 fő', '5 fő', '8 fő', '11 fő'],
  answer: '8 fő',
  keywords: ['három halmaz', 'logikai szita', 'halmazműveletek'],
  solution: `**1. Mindhárom nyelvet tanulók száma ($x$) a logikai szita formulával:**
$$|A \\cup N \\cup S| = |A| + |N| + |S| - |A \\cap N| - |A \\cap S| - |N \\cap S| + x$$
$$50 = 32 + 24 + 18 - 12 - 8 - 7 + x$$
$$50 = 47 + x \\implies x = 3\\text{ fő}$$

**2. A németesek felbontása:**
- Csak angol és német: $12 - 3 = 9$ fő
- Csak német és spanyol: $7 - 3 = 4$ fő
- Mindhárom nyelv: $3$ fő

**3. Csak németet tanulók:**
$$24 - (9 + 4 + 3) = \\mathbf{8\\text{ fő}}$$

*Az 5 fő akkor jönne ki ($24 - 12 - 7 = 5$), ha elfelejtenénk visszapótolni a kétszer levont 3 főt, akik mindhárom nyelvet tanulják.*`
},
{
  id: 'G8-S-K-12',
  slotId: 'S-K-12',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Háromjegyű páros számok 0-val',
  difficulty: 6,
  scenario: 'A **0, 1, 2, 3, 4, 5** számjegyekből háromjegyű, **páros** számokat alkotunk úgy, hogy egy számban **minden számjegy legfeljebb egyszer** szerepelhet (és a szám természetesen nem kezdődhet 0-val).',
  question: 'Hány ilyen háromjegyű páros szám létezik?',
  options: ['48', '52', '60', '72'],
  answer: '52',
  keywords: ['kombinatorika', 'páros számok', 'esetszétválasztás', 'ismétlés nélkül'],
  solution: `Mivel a 0 szerepel a számjegyek között, a százas és az egyes helyi érték feltétele ütközhet — ezért **esetszétválasztásra** van szükség az utolsó számjegy szerint:

- **1. eset — a szám 0-ra végződik (1 lehetőség):**
  - Százas helyi érték: $5$ lehetőség ($1, 2, 3, 4, 5$)
  - Tízes helyi érték: $4$ megmaradt számjegy
  - Ebben az esetben: $5 \\cdot 4 \\cdot 1 = 20$ szám.

- **2. eset — a szám 2-re vagy 4-re végződik (2 lehetőség):**
  - Százas helyi érték: nem lehet 0 és nem lehet az utolsó jegy → $4$ lehetőség
  - Tízes helyi érték: a 0 már választható, 2 jegyet elhasználtunk → $4$ lehetőség
  - Ebben az esetben: $4 \\cdot 4 \\cdot 2 = 32$ szám.

Összesen: $20 + 32 = \\mathbf{52}$ szám.

*A 60 ($5 \\cdot 4 \\cdot 3$) hibás, mert nem veszi figyelembe, hogy a 2-es vagy 4-es végződésnél a 0 nem kerülhet az első helyre.*`
},
{
  id: 'G8-S-K-13',
  slotId: 'S-K-13',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Ki hagyta nyitva az ablakot?',
  difficulty: 7,
  scenario: `Négy diák (Anna, Bence, Csaba, Dóra) közül **pontosan egy** hagyta nyitva szünetben a tanterem ablakát. Megkérdezték őket, és tudjuk, hogy **pontosan egy** diák mondott igazat, a másik három hazudott:

- **Anna:** „Bence hagyta nyitva.”
- **Bence:** „Dóra hagyta nyitva.”
- **Csaba:** „Én nem hagytam nyitva.”
- **Dóra:** „Bence hazudik.”`,
  question: 'Ki hagyta nyitva az ablakot?',
  options: ['Anna', 'Bence', 'Csaba', 'Dóra'],
  answer: 'Csaba',
  keywords: ['logika', 'igazmondók és hazudósok', 'esetvizsgálat'],
  solution: `Figyeljük meg, hogy **Bence** és **Dóra** állítása egymás ellentettje („Dóra volt” vs. „Bence hazudik”), ezért közülük **pontosan egy** mond igazat!

Mivel összesen csak **egy** igazmondó van a négy diák között, **Anna** és **Csaba** biztosan hazudik:
- Csaba állítása („Én nem hagytam nyitva”) hamis → tehát **Csaba hagyta nyitva az ablakot**!

*Ellenőrzés Csaba esetén:*
- Anna („Bence volt”): hamis
- Bence („Dóra volt”): hamis
- Csaba („Nem én voltam”): hamis
- Dóra („Bence hazudik”): **igaz** (pontosan 1 igaz állítás — stimmel!).`
},
{
  id: 'G8-S-K-14',
  slotId: 'S-K-14',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Túraútvonalak a kilátóhoz',
  difficulty: 6,
  scenario: 'Az ábrán látható egyirányú túraútvonal-hálózaton az **A** kiindulópontból az **E** kilátóba szeretnénk eljutni, kizárólag a nyilak irányát követve.',
  question: 'Hány különböző útvonalon juthatunk el **A**-ból **E**-be?',
  visual: {
    type: 'figure',
    width: 11,
    height: 6,
    shapes: [
      {
        kind: 'line',
        from: [1, 3],
        to: [3.7, 4.85],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1, 3],
        to: [3.65, 3],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1, 3],
        to: [3.7, 1.15],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 5],
        to: [4, 3.35],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 5],
        to: [6.65, 4.55],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 1],
        to: [4, 2.65],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 1],
        to: [6.65, 1.45],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 3],
        to: [6.7, 4.35],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 3],
        to: [6.7, 1.65],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [7, 4.5],
        to: [7, 1.85],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [7, 4.5],
        to: [9.7, 3.15],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [7, 1.5],
        to: [9.7, 2.85],
        arrow: true,
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [1, 3],
        label: 'A',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [4, 5],
        label: 'B',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [4, 3],
        label: 'C',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [4, 1],
        label: 'D',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [7, 4.5],
        label: 'F',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [7, 1.5],
        label: 'G',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [10, 3],
        label: 'E',
        color: '#16a34a'
      }
    ]
  },
  options: ['8', '10', '12', '16'],
  answer: '12',
  keywords: ['irányított gráf', 'utak összeszámlálása', 'kombinatorika'],
  solution: `Számoljuk meg lépésről lépésre, hány úton juthatunk el az egyes csomópontokba (a beérkező nyilak kezdőpontjainak értékeit összeadva):

- $A = 1$
- $B = 1$ (csak $A$-ból)
- $D = 1$ (csak $A$-ból)
- $C = A + B + D = 1 + 1 + 1 = 3$
- $F = B + C = 1 + 3 = 4$
- $G = D + C + F = 1 + 3 + 4 = 8$
- $E = F + G = 4 + 8 = \\mathbf{12}$

*A 8 akkor jönne ki, ha elfelejtenénk az $F \\to G$ lefelé mutató összekötő utat.*`
},
{
  id: 'G8-S-K-15',
  slotId: 'S-K-15',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Szabadidős felmérés — valószínűség',
  difficulty: 6,
  scenario: 'Egy **40 fős** évfolyamon felmérték, ki néz rendszeresen sorozatokat és ki játszik számítógépes játékokkal. **24-en** néznek sorozatokat, **18-an** játszanak, és **6-an** egyiket sem csinálják. Véletlenszerűen kisorsolunk egy diákot.',
  question: 'Hány százalék a valószínűsége annak, hogy a kisorsolt diák **csak az egyik** tevékenységet végzi (vagy csak sorozatot néz, vagy csak játszik)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Sorozat (24)',
        color: '#2563eb'
      },
      {
        label: 'Játék (18)',
        color: '#ec4899'
      }
    ],
    regions: {
      onlyA: '?',
      both: '?',
      onlyB: '?',
      neither: 6
    },
    universe: 40
  },
  options: ['20%', '40%', '65%', '85%'],
  answer: '65%',
  keywords: ['valószínűség', 'Venn-diagram', 'százalék'],
  solution: `**1. Legalább az egyik tevékenységet végzők:**
$$40 - 6 = 34\\text{ fő}$$

**2. Mindkettőt végzők (metszet):**
$$24 + 18 - 34 = 8\\text{ fő}$$

**3. Csak az egyiket végzők:**
- Csak sorozat: $24 - 8 = 16$ fő
- Csak játék: $18 - 8 = 10$ fő
- Együtt: $16 + 10 = 26$ fő

**4. Valószínűség százalékban:**
$$P = \\frac{26}{40} = 0{,}65 = \\mathbf{65\\%}$$

*A 20% a mindkettőt végzők aránya ($8/40$), a 85% pedig a legalább az egyiket végzőké ($34/40$).*`
},
{
  id: 'G8-S-K-16',
  slotId: 'S-K-16',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Súlyozott év végi eredmény',
  difficulty: 5,
  scenario: 'Fizikából az év végi százalékos eredményt három összetevő súlyozott átlagából számítják a táblázat szerint. Nóra már teljesítette a kísérleteket és a röpdolgozatokat.',
  question: 'Legalább hány százalékos átlagot kell elérnie Nórának a **témazárókon**, hogy az összesített eredménye elérje a **80%-ot**?',
  visual: {
    type: 'table',
    caption: 'Fizika értékelési rendszer',
    headers: ['Összetevő', 'Súly', 'Nóra eredménye'],
    rows: [
      ['Kísérletek', '20%', '85%'],
      ['Röpdolgozatok', '30%', '70%'],
      ['Témazárók', '50%', '?']
    ]
  },
  options: ['80%', '82%', '84%', '85%'],
  answer: '84%',
  keywords: ['súlyozott átlag', 'egyenlet', 'százalék'],
  solution: `Jelölje $x$ a témazárók szükséges százalékos átlagát! A súlyozott átlag egyenlete:
$$0{,}20 \\cdot 85 + 0{,}30 \\cdot 70 + 0{,}50 \\cdot x = 80$$

Számoljuk ki az ismert tagokat:
$$17 + 21 + 0{,}5x = 80$$
$$38 + 0{,}5x = 80$$
$$0{,}5x = 42 \\implies x = \\mathbf{84\\%}$$

*A 85% a súlyozatlan átlag csapdája ($\\frac{85 + 70 + x}{3} = 80 \\implies x = 85\\%$).*`
},
{
  id: 'G8-S-K-17',
  slotId: 'S-K-17',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Két dobókocka összege',
  difficulty: 6,
  scenario: 'Két szabályos, hatoldalú dobókockával (egy pirossal és egy kékkel) egyszerre dobunk, és összeadjuk a két dobott számot.',
  question: 'Mennyi a valószínűsége annak, hogy a két dobott szám összege **legalább 9**?',
  options: ['1/6', '1/4', '5/18', '1/3'],
  answer: '5/18',
  keywords: ['két dobókocka', 'valószínűség', 'eseménytér'],
  solution: `Két kockával dobva $6 \\cdot 6 = 36$ egyenlő esélyű rendezett pár van.

Írjuk fel a legalább 9-es összeget adó párokat (piros; kék):
- **Összeg 9:** $(3;6),\\ (4;5),\\ (5;4),\\ (6;3)$ → 4 eset
- **Összeg 10:** $(4;6),\\ (5;5),\\ (6;4)$ → 3 eset
- **Összeg 11:** $(5;6),\\ (6;5)$ → 2 eset
- **Összeg 12:** $(6;6)$ → 1 eset

Kedvező esetek száma: $4 + 3 + 2 + 1 = 10$.
$$P = \\frac{10}{36} = \\mathbf{\\frac{5}{18}}$$

*Az 1/6 ($6/36$) akkor jönne ki, ha nem különböztetnénk meg a két kocka sorrendjét (pl. a $(3;6)$-ot és $(6;3)$-at egynek számolnánk).*`
},
{
  id: 'G8-S-K-18',
  slotId: 'S-K-18',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Számzáras kerékpárzár kódja',
  difficulty: 6,
  scenario: `Egy négyjegyű kerékpárzárhoz a **0–9** számjegyekből választunk kódot az alábbi szabályokkal:
- az **első** számjegy nem lehet 0;
- a **második és a harmadik** számjegy megegyezik egymással (bármelyik számjegy 0-tól 9-ig);
- az **utolsó** számjegy páros, de **nem egyezhet meg** a középső számjeggyel.`,
  question: 'Hány különböző kód felel meg ezeknek a feltételeknek?',
  options: ['360', '405', '450', '500'],
  answer: '405',
  keywords: ['kombinatorika', 'feltételes összeszámlálás', 'komplementer leszámolás'],
  solution: `**1. módszer (komplementer leszámolás):**
- A tiltás nélkül: 1. jegyre $9$ lehetőség ($1\\text{–}9$), a két azonos középső jegyre $10$ lehetőség ($00, 11, \\dots, 99$), az utolsó páros jegyre $5$ lehetőség ($0, 2, 4, 6, 8$):
  $$9 \\cdot 10 \\cdot 5 = 450\\text{ kód}$$
- A tiltott esetek (amikor a középső és az utolsó jegy egyezik, tehát mindhárom ugyanaz a páros jegy): $9 \\cdot 5 = 45$ kód.
- Megengedett kódok: $450 - 45 = \\mathbf{405}$.

**2. módszer (esetszétválasztás):**
- Ha a középső jegy páratlan ($5$ féle): az utolsó bármelyik páros lehet ($5$ féle) → $9 \\cdot 5 \\cdot 5 = 225$.
- Ha a középső jegy páros ($5$ féle): az utolsó csak a másik $4$ páros egyik lehet → $9 \\cdot 5 \\cdot 4 = 180$.
- Összesen: $225 + 180 = \\mathbf{405}$.

*A 360 ($9 \\cdot 10 \\cdot 4$) hibásan azt feltételezi, hogy a középső jegy mindig páros.*`
},
{
  id: 'G8-S-K-19',
  slotId: 'S-K-19',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Két számkártya szorzata',
  difficulty: 7,
  scenario: 'Egy dobozban 1-től 9-ig számozott egyforma kártyák vannak (9 db). Csukott szemmel, **visszatevés nélkül** kihúzunk két kártyát, és összeszorozzuk a rajtuk lévő számokat.',
  question: 'Mennyi a valószínűsége annak, hogy a két szám **szorzata páros**?',
  options: ['5/18', '4/9', '13/18', '56/81'],
  answer: '13/18',
  keywords: ['valószínűség', 'komplementer esemény', 'visszatevés nélkül', 'páros szorzat'],
  solution: `Az 1–9 számok között **5 páratlan** ($1, 3, 5, 7, 9$) és **4 páros** ($2, 4, 6, 8$) van.

Két egész szám szorzata pontosan akkor **páratlan**, ha **mindkét** tényező páratlan. Használjuk a komplementer eseményt!

$$P(\\text{szorzat páratlan}) = P(\\text{mindkettő páratlan}) = \\frac{5}{9} \\cdot \\frac{4}{8} = \\frac{20}{72} = \\frac{5}{18}$$

Ebből a páros szorzat valószínűsége:
$$P(\\text{szorzat páros}) = 1 - \\frac{5}{18} = \\mathbf{\\frac{13}{18}}$$

*Az 5/18 a páratlan szorzat valószínűsége; az 56/81 pedig visszatevéses húzásnál jönne ki ($1 - \\frac{25}{81}$).*`
},
{
  id: 'G8-S-K-20',
  slotId: 'S-K-20',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.6',
  title: 'Röplabdatorna — visszalépő csapatok',
  difficulty: 6,
  scenario: 'Egy iskolai röplabdatornára eredetileg **8 csapat** nevezett, és körmérkőzést terveztek (mindenki mindenkivel pontosan egyszer játszik). A sorsolás előtt azonban **2 csapat** visszalépett, így csak a maradék 6 csapat játssza le egymással a körmérkőzést.',
  question: '**Hány mérkőzéssel kevesebbet** kell lejátszani a két csapat visszalépése miatt?',
  options: ['12', '13', '14', '15'],
  answer: '13',
  keywords: ['teljes gráf', 'élek száma', 'körmérkőzés'],
  solution: `Egy $n$ csapatos körmérkőzésen az összes mérkőzés száma (egy $n$ csúcsú teljes gráf éleinek száma) $\\frac{n(n - 1)}{2}$.

- **8 csapattal:** $\\frac{8 \\cdot 7}{2} = 28$ mérkőzés.
- **6 csapattal:** $\\frac{6 \\cdot 5}{2} = 15$ mérkőzés.
- **Különbség:** $28 - 15 = \\mathbf{13}$ mérkőzéssel kevesebb.

*Ellenőrzés közvetlenül:* a 2 visszalépő csapat a maradék 6 ellen $2 \\cdot 6 = 12$ meccset játszott volna, plusz egymás ellen $1$-et: $12 + 1 = 13$.

*A 12 elfelejti a két visszalépő egymás elleni meccsét, a 14 pedig ($2 \\cdot 7$) kétszer számolja azt; a 15 a megmaradó meccsek száma.*`
},
{
  id: 'G8-S-K-21',
  slotId: 'S-K-21',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Pékség két műszakja és pénteki terv',
  difficulty: 5,
  scenario: 'Egy pékségben reggeli és délutáni műszakban sütnek kiflit; a diagram az első négy munkanap termelését mutatja (száz darabban). A pékség célja, hogy az **5 munkanap** (hétfőtől péntekig) együttes napi átlaga pontosan **2600 db** (26 száz db) legyen. Pénteken a reggeli műszak a pénteki mennyiség **60%-át** süti meg.',
  question: 'Hány kiflit kell sütnie a **délutáni műszaknak** pénteken?',
  visual: {
    type: 'groupedBar',
    categories: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök'],
    series: [
      {
        name: 'Reggeli (×100 db)',
        color: '#2563eb',
        values: [12, 15, 14, 19]
      },
      {
        name: 'Délutáni (×100 db)',
        color: '#f59e0b',
        values: [8, 11, 10, 11]
      }
    ],
    yMax: 20,
    yLabel: 'Mennyiség (×100 db)'
  },
  options: ['1000 db', '1200 db', '1800 db', '3000 db'],
  answer: '1200 db',
  keywords: ['átlag', 'csoportosított oszlopdiagram', 'százalékszámítás'],
  solution: `**1. Az első 4 nap összesített termelése (száz darabban):**
- Reggeli: $12 + 15 + 14 + 19 = 60$
- Délutáni: $8 + 11 + 10 + 11 = 40$
- Összesen: $60 + 40 = 100$ (azaz $10\\,000$ db).

**2. Az 5 napra kitűzött összes mennyiség és a pénteki cél:**
$$5 \\cdot 2600 = 13\\,000\\text{ db}$$
Péntekre maradó mennyiség: $13\\,000 - 10\\,000 = 3000\\text{ db}$.

**3. A pénteki délutáni műszak része ($100\\% - 60\\% = 40\\%$):**
$$3000 \\cdot 0{,}40 = \\mathbf{1200\\text{ db}}$$

*Az 1800 db a pénteki reggeli műszak része (60%), a 3000 db pedig a teljes pénteki mennyiség.*`
},
{
  id: 'G8-S-K-22',
  slotId: 'S-K-22',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Ösztöndíj feltételek vizsgálata',
  difficulty: 4,
  scenario: `Egy alapítvány nyolcadikos ösztöndíjára az a diák jogosult, akire **mindkét** alábbi feltétel teljesül:
1. A tanulmányi átlaga **legalább 4,5**, ÉS egyetlen tantárgyból sincs **3-asnál rosszabb** jegye;
2. **VAGY** van megyei versenyhelyezése, **VAGY** legalább **20 óra** közösségi munkát végzett.`,
  question: 'A táblázat alapján melyik diák jogosult az ösztöndíjra?',
  visual: {
    type: 'table',
    caption: 'Ösztöndíj-pályázók adatai',
    headers: ['Diák', 'Átlag', 'Legrosszabb jegy', 'Megyei verseny', 'Közösségi munka'],
    rows: [
      ['Áron', '4,7', '2', 'Igen', '25 óra'],
      ['Bogi', '4,5', '4', 'Nem', '22 óra'],
      ['Csongor', '4,8', '4', 'Nem', '18 óra'],
      ['Emese', '4,4', '4', 'Igen', '30 óra']
    ]
  },
  options: ['Áron', 'Bogi', 'Csongor', 'Emese'],
  answer: 'Bogi',
  keywords: ['logikai műveletek', 'ÉS/VAGY feltétel', 'táblázat'],
  solution: `Vizsgáljuk meg a négy pályázót mindkét feltételre:

- **Áron:** átlaga jó ($4{,}7 \\ge 4{,}5$), de van 2-ese (3-asnál rosszabb) → 1. feltétel **nem teljesül**.
- **Bogi:** átlaga $4{,}5 \\ge 4{,}5$ és legrosszabb jegye 4 → 1. feltétel **teljesül**; közösségi munkája $22 \\ge 20$ óra → 2. feltétel is **teljesül**!
- **Csongor:** 1. feltétel teljesül, de sem versenyhelyezése nincs, sem 20 órája ($18 < 20$) → 2. feltétel **nem teljesül**.
- **Emese:** átlaga $4{,}4 < 4{,}5$ → 1. feltétel **nem teljesül**.

Tehát egyedül **Bogi** jogosult az ösztöndíjra.`
},
{
  id: 'G8-S-K-23',
  slotId: 'S-K-23',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: '500 forint érmékből',
  difficulty: 6,
  scenario: 'Egy italautomatába pontosan **500 Ft**-ot szeretnénk bedobni **200 Ft-os, 100 Ft-os és 50 Ft-os** érmékből (mindegyik fajtából elegendő van nálunk, és nem kötelező mindegyikből használni). A bedobás sorrendje nem számít.',
  question: 'Hányféleképpen állítható össze pontosan az 500 Ft?',
  options: ['9', '10', '12', '15'],
  answer: '12',
  keywords: ['kombinatorika', 'rendszerezett összeszámlálás', 'pénzösszeg'],
  solution: `Rendszerezzük a lehetőségeket a **200 Ft-os** érmék száma szerint (a maradékot 100 Ft-osból és 50 Ft-osból rakjuk ki):

- **2 db 200 Ft-os (marad 100 Ft):** a 100 Ft-osok száma lehet $1$ vagy $0$ → **2** lehetőség.
- **1 db 200 Ft-os (marad 300 Ft):** a 100 Ft-osok száma lehet $3, 2, 1$ vagy $0$ → **4** lehetőség.
- **0 db 200 Ft-os (marad 500 Ft):** a 100 Ft-osok száma lehet $5, 4, 3, 2, 1$ vagy $0$ → **6** lehetőség.

Összesen: $2 + 4 + 6 = \\mathbf{12}$-féleképpen.

*A 9 akkor jönne ki, ha minden érmefajtából legalább egyet akarnánk használni (vagy ha kihagynánk a 0 db 100 Ft-os eseteket).*`
},
{
  id: 'G8-S-K-24',
  slotId: 'S-K-24',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Három büntetődobás',
  difficulty: 7,
  scenario: 'Kosárlabda-edzésen Peti minden egyes büntetődobását egymástól függetlenül **2/3 valószínűséggel** értékesíti. Egymás után **három** büntetődobást végez el.',
  question: 'Mennyi a valószínűsége annak, hogy **legalább kétszer** bedobja a kosarat?',
  options: ['8/27', '12/27', '20/27', '26/27'],
  answer: '20/27',
  keywords: ['valószínűség', 'független események', 'binomális eloszlás'],
  solution: `A találat valószínűsége $p = \\frac{2}{3}$, a rontásé $1 - p = \\frac{1}{3}$. A „legalább kétszer” esemény két kizáró esetből áll:

- **Pontosan 3 találat (TTT):**
  $$P(3) = \\left(\\frac{2}{3}\\right)^3 = \\frac{8}{27}$$

- **Pontosan 2 találat (TTR, TRT, RTT — 3 különböző sorrend!):**
  $$P(2) = 3 \\cdot \\left(\\frac{2}{3}\\right)^2 \\cdot \\frac{1}{3} = 3 \\cdot \\frac{4}{27} = \\frac{12}{27}$$

Összeadva:
$$P(\\text{legalább 2}) = \\frac{8}{27} + \\frac{12}{27} = \\mathbf{\\frac{20}{27}}$$

*A 8/27 a mindhárom találat, a 12/27 a pontosan két találat, a 26/27 pedig a legalább egy találat valószínűsége.*`
},
{
  id: 'G8-S-K-25',
  slotId: 'S-K-25',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Módusz, medián és átlag összevetése',
  difficulty: 5,
  scenario: 'Egy 15 fős csoport tanulói megszámolták, hány könyvet olvastak el a nyári szünetben. Az adatokat a pontdiagram mutatja.',
  question: 'Melyik sorrend igaz az adatsor **móduszára**, **mediánjára** és **átlagára**?',
  visual: {
    type: 'dotPlot',
    dots: [
      {
        x: 0,
        count: 1
      },
      {
        x: 1,
        count: 1
      },
      {
        x: 2,
        count: 4
      },
      {
        x: 3,
        count: 2
      },
      {
        x: 4,
        count: 3
      },
      {
        x: 5,
        count: 3
      },
      {
        x: 6,
        count: 1
      }
    ],
    xMin: 0,
    xMax: 6,
    label: 'Nyáron elolvasott könyvek száma (db)'
  },
  options: [
    'módusz < medián < átlag',
    'módusz < átlag < medián',
    'medián < módusz < átlag',
    'átlag < medián < módusz'
  ],
  answer: 'módusz < medián < átlag',
  keywords: ['módusz', 'medián', 'átlag', 'pontdiagram'],
  solution: `Olvassuk le a 15 adatot növekvő sorrendben:
$$0;\\ 1;\\ 2;\\ 2;\\ 2;\\ 2;\\ 3;\\ \\mathbf{3};\\ 4;\\ 4;\\ 4;\\ 5;\\ 5;\\ 5;\\ 6$$

- **Módusz** (leggyakoribb érték): $\\mathbf{2}$ (4-szer szerepel).
- **Medián** (a 15 adat közül a 8. elem): $\\mathbf{3}$.
- **Átlag:**
  $$\\frac{0 \\cdot 1 + 1 \\cdot 1 + 2 \\cdot 4 + 3 \\cdot 2 + 4 \\cdot 3 + 5 \\cdot 3 + 6 \\cdot 1}{15} = \\frac{48}{15} = \\mathbf{3{,}2}$$

Mivel $2 < 3 < 3{,}2$, a helyes sorrend: **módusz < medián < átlag**.`
},
{
  id: 'G8-S-K-26',
  slotId: 'S-K-26',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Átszervezett bajnokság mérkőzései',
  difficulty: 6,
  scenario: 'Egy **10 csapatos** iskolai kézilabda-bajnokságot eredetileg **oda-vissza körmérkőzéses** rendszerben terveztek (mindenki mindenkivel kétszer játszik). Kezdés előtt 2 csapat visszalépett, ezért a maradék **8 csapatot** két 4 fős csoportra osztották: csoporton belül mindenki mindenkivel kétszer játszik, végül a két csoport győztese **egyetlen döntőt** vív.',
  question: 'Hány mérkőzéssel lesz **kevesebb** az átszervezett tornán az eredeti tervhez képest?',
  visual: {
    type: 'table',
    caption: 'Lebonyolítási tervek összehasonlítása',
    headers: ['Terv', 'Csapatok', 'Lebonyolítás'],
    rows: [
      ['Eredeti', '10 csapat', 'Egyetlen csoport, oda-vissza körmérkőzés'],
      ['Új', '2 × 4 csapat', 'Csoportonként oda-vissza + 1 döntő']
    ]
  },
  options: ['20', '65', '66', '77'],
  answer: '65',
  keywords: ['gráf', 'teljes gráf élei', 'körmérkőzés', 'bajnokság'],
  solution: `**Eredeti terv** ($10$ csapat, oda-vissza): minden csapat a másik $9$-cel kétszer játszik, a hazai–vendég sorrend számít:
$$10 \\cdot 9 = 90 \\text{ mérkőzés.}$$

**Új terv** (két $4$ fős csoport, oda-vissza + döntő):
- Egy csoportban: $4 \\cdot 3 = 12$ mérkőzés.
- Két csoportban együtt: $2 \\cdot 12 = 24$ mérkőzés.
- A döntővel együtt: $24 + 1 = 25$ mérkőzés.

**Különbség:** $90 - 25 = \\mathbf{65}$ mérkőzéssel kevesebb.

*A 20 akkor jön ki, ha az eredeti tervnél elfelejtjük az oda-vissza szorzót ($45 - 25$), a 66 pedig akkor, ha a döntőt kihagyjuk.*`
},
{
  id: 'G8-S-K-27',
  slotId: 'S-K-27',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Ösztöndíj-pályázat feltételei',
  difficulty: 6,
  scenario: `Egy alapítványi ösztöndíjat az a nyolcadikos kap meg, akire igaz az alábbi két feltétel **legalább egyike**:
- **(átlag ≥ 4,5 ÉS hiányzás ≤ 15 óra)**, VAGY
- **(versenyen 1–3. helyezett ÉS átlag ≥ 4,2 ÉS közösségi munka ≥ 20 óra)**.`,
  question: 'A táblázat alapján hány diák jogosult az ösztöndíjra?',
  visual: {
    type: 'table',
    caption: 'Jelentkezők adatai',
    headers: ['Diák', 'Átlag', 'Hiányzás (óra)', 'Versenyhelyezés', 'Közösségi (óra)'],
    rows: [
      ['Anna', '4,6', '12', '4. hely', '15'],
      ['Bence', '4,5', '16', '2. hely', '22'],
      ['Csilla', '4,4', '8', '3. hely', '18'],
      ['Dávid', '4,2', '20', '1. hely', '20'],
      ['Eszter', '4,8', '15', 'nincs', '10'],
      ['Feri', '4,1', '5', '1. hely', '30']
    ]
  },
  options: ['2 diák', '3 diák', '4 diák', '5 diák'],
  answer: '4 diák',
  keywords: ['logikai feltétel', 'ÉS', 'VAGY', 'táblázat elemzése'],
  solution: `Vizsgáljuk meg sorban az 1. ágat ($\\text{átlag} \\ge 4{,}5$ és $\\text{hiányzás} \\le 15$) és a 2. ágat ($\\text{1–3. hely}$, $\\text{átlag} \\ge 4{,}2$, $\\text{közösségi} \\ge 20$):

- **Anna:** 1. ág IGAZ ($4{,}6 \\ge 4{,}5$ és $12 \\le 15$) → **kap**.
- **Bence:** 1. ág HAMIS ($16 > 15$), de 2. ág IGAZ (2. hely, $4{,}5 \\ge 4{,}2$, $22 \\ge 20$) → **kap**.
- **Csilla:** 1. ág HAMIS ($4{,}4 < 4{,}5$), 2. ág HAMIS ($18 < 20$) → nem kap.
- **Dávid:** 1. ág HAMIS, de 2. ág IGAZ (1. hely, $4{,}2 \\ge 4{,}2$, $20 \\ge 20$) → **kap**.
- **Eszter:** 1. ág IGAZ ($4{,}8 \\ge 4{,}5$ és $15 \\le 15$) → **kap**.
- **Feri:** 1. ág HAMIS, 2. ág HAMIS ($4{,}1 < 4{,}2$) → nem kap.

Összesen **4 diák** (Anna, Bence, Dávid, Eszter) jogosult az ösztöndíjra.

*Tipikus hiba a peremértékek ($\\ge 4{,}2$, $\\le 15$, $\\ge 20$) kizárása — Dávid és Eszter pontosan a határon teljesíti a feltételt.*`
},
{
  id: 'G8-S-K-28',
  slotId: 'S-K-28',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.2',
  thinkingSub: '3.5',
  title: 'Csonkolt tengelyű reklámdiagram',
  difficulty: 5,
  scenario: 'Négy mobilszolgáltató ügyfél-elégedettségét (százalékban) az alábbi oszlopdiagram mutatja. A **Gamma** reklámjában ez áll: *„A diagramon az oszlopunk négyszer olyan magas, mint a Deltáé, tehát négyszer olyan elégedettek az ügyfeleink!”*',
  question: 'Melyik értékelés **helyes** matematikai szempontból?',
  visual: {
    type: 'barChart',
    yMin: 80,
    yMax: 100,
    yLabel: 'Elégedettség (%)',
    xLabel: 'Szolgáltató',
    bars: [
      {
        label: 'Alfa',
        value: 92,
        color: '#64748b'
      },
      {
        label: 'Béta',
        value: 88,
        color: '#64748b'
      },
      {
        label: 'Gamma',
        value: 96,
        color: '#2563eb'
      },
      {
        label: 'Delta',
        value: 84,
        color: '#ef4444'
      }
    ]
  },
  options: [
    'A reklám hamis: a csonkolt tengely miatt látszik 4-szeresnek, a valóságban csak 12 százalékpont (kb. 14%) a különbség.',
    'A reklám igaz, mert 96 − 80 = 16, ami pontosan négyszerese a 84 − 80 = 4 értéknek.',
    'A reklám hamis, mert a Gamma elégedettsége valójában csak kétszerese a Deltáénak.',
    'A reklám hamis, mert az oszlopdiagramon nem szabad százalékos értékeket ábrázolni.'
  ],
  answer: 'A reklám hamis: a csonkolt tengely miatt látszik 4-szeresnek, a valóságban csak 12 százalékpont (kb. 14%) a különbség.',
  keywords: ['félrevezető diagram', 'csonkolt tengely', 'adatábrázolás', 'értékelés'],
  solution: `A függőleges tengely nem $0$-tól, hanem **$80$-tól** indul (csonkolt tengely).

- **Vizuális magasságok:** Gamma $96 - 80 = 16$ egység, Delta $84 - 80 = 4$ egység — a rajzon valóban $4$-szeres a különbség.
- **Valódi értékek:** $96\\%$ és $84\\%$. A különbség mindössze $96 - 84 = 12$ százalékpont, az arány pedig:
$$\\frac{96}{84} = \\frac{8}{7} \\approx 1{,}143 \\quad (\\text{kb. } 14{,}3\\%\\text{-kal nagyobb}).$$

*A csonkolt tengely felnagyítja a kis különbségeket, ezért az oszlopok magasságának aránya ilyenkor nem egyezik a valódi adatok arányával.*`
},
{
  id: 'G8-S-K-29',
  slotId: 'S-K-29',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Két golyó visszatevés nélkül',
  difficulty: 6,
  scenario: 'Egy átlátszatlan zsákban **4 piros** és **6 kék** golyó van. Egymás után kihúzunk két golyót **visszatevés nélkül**.',
  question: 'Mennyi a valószínűsége, hogy a két kihúzott golyó **azonos színű**?',
  options: ['2/15', '7/15', '8/15', '13/25'],
  answer: '7/15',
  keywords: ['valószínűség', 'visszatevés nélkül', 'összetett esemény'],
  solution: `Két egymást kizáró kedvező eset van: **mindkettő piros** vagy **mindkettő kék**.

- Mindkettő piros: $P(\\text{PP}) = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90}$.
- Mindkettő kék: $P(\\text{KK}) = \\frac{6}{10} \\cdot \\frac{5}{9} = \\frac{30}{90}$.

Összesítve:
$$P(\\text{azonos}) = \\frac{12 + 30}{90} = \\frac{42}{90} = \\mathbf{\\frac{7}{15}}.$$

*A $\\frac{13}{25}$ visszatevéses húzással jönne ki ($\\frac{16+36}{100}$), a $\\frac{8}{15}$ pedig annak a valószínűsége, hogy különböző színűeket húzunk.*`
},
{
  id: 'G8-S-K-30',
  slotId: 'S-K-30',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Vegyes diákbizottság összeállítása',
  difficulty: 6,
  scenario: 'Az évfolyam diákbizottságába **5 fiú** és **4 lány** jelentkezett. Közülük **4 főt** választanak be úgy, hogy a bizottságban **pontosan 2 fiú és 2 lány** legyen (a kiválasztás sorrendje nem számít).',
  question: 'Hányféle különböző bizottság állítható össze?',
  options: ['16', '60', '126', '240'],
  answer: '60',
  keywords: ['kombinatorika', 'kombináció', 'szorzási elv'],
  solution: `A fiúkat és a lányokat egymástól függetlenül választhatjuk ki, sorrend nélkül:

- $2$ fiú kiválasztása $5$-ből: $\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10$-féleképpen.
- $2$ lány kiválasztása $4$-ből: $\\binom{4}{2} = \\frac{4 \\cdot 3}{2} = 6$-féleképpen.

A szorzási elv alapján:
$$10 \\cdot 6 = \\mathbf{60} \\text{ különböző bizottság.}$$

*A 16 a helytelen összeadásból ($10 + 6$), a 126 a feltétel nélküli választásból ($\\binom{9}{4}$), a 240 pedig abból adódik, ha a sorrendet is figyelembe vesszük ($5 \\cdot 4 \\cdot 4 \\cdot 3$).*`
},
{
  id: 'G8-S-K-31',
  slotId: 'S-K-31',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Háromjegyű, 5-tel osztható számok',
  difficulty: 7,
  scenario: 'A $\\{0, 1, 2, 3, 4, 5\\}$ számjegyek felhasználásával **háromjegyű, 5-tel osztható** természetes számokat képzünk úgy, hogy egy számban **minden számjegy különböző** (és 0 nem állhat az első helyen).',
  question: 'Hány ilyen háromjegyű szám létezik?',
  options: ['32', '36', '40', '60'],
  answer: '36',
  keywords: ['kombinatorika', 'számképzés', 'esetvizsgálat', 'oszthatóság'],
  solution: `Egy szám akkor osztható $5$-tel, ha $0$-ra vagy $5$-re végződik. Mivel a $0$ nem állhat elöl, bontsuk két esetre:

1. **Az utolsó jegy $0$:**
   - Százasok helyére bármelyik másik jegy kerülhet: $5$ lehetőség ($1, 2, 3, 4, 5$).
   - Tízesek helyére a maradék $4$ jegy: $4$ lehetőség.
   - Összesen: $5 \\cdot 4 = 20$ szám.

2. **Az utolsó jegy $5$:**
   - Százasok helyére nem kerülhet sem a $0$, sem az $5$: $4$ lehetőség ($1, 2, 3, 4$).
   - Tízesek helyére a $0$ már visszajöhet, így a maradék $3$ nemnulla + a $0$: $4$ lehetőség.
   - Összesen: $4 \\cdot 4 = 16$ szám.

A két eset együtt: $20 + 16 = \\mathbf{36}$ szám.

*A 40 akkor jön ki, ha a 2. esetben elfelejtjük, hogy a 0 nem állhat elöl ($5 \\cdot 4 \\cdot 2$); a 32 pedig akkor, ha a 0-t a középső helyről is kizárjuk.*`
},
{
  id: 'G8-S-K-32',
  slotId: 'S-K-32',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.1',
  title: 'Nyelvi szakkör — feltételes esély',
  difficulty: 5,
  scenario: 'A 8. évfolyam **60 tanulójának** nyelvválasztását és szakköri részvételét a táblázat foglalja össze. Véletlenszerűen kisorsolunk egy tanulót **azok közül, akik járnak nyelvi szakkörre**.',
  question: 'Mennyi a valószínűsége, hogy a kiválasztott tanuló **angolt** tanul?',
  visual: {
    type: 'table',
    caption: '8. évfolyam nyelvválasztása (fő)',
    headers: ['Nyelv', 'Jár szakkörre', 'Nem jár szakkörre', 'Összesen'],
    rows: [
      ['Angol', '14', '22', '36'],
      ['Német', '10', '14', '24'],
      ['Összesen', '24', '36', '60']
    ]
  },
  options: ['7/30', '7/18', '5/12', '7/12'],
  answer: '7/12',
  keywords: ['feltételes valószínűség', 'kontingenciatábla', 'táblázat'],
  solution: `A sorsolás **csak a szakkörre járók** csoportjából történik, ezért az összes lehetséges eset száma $14 + 10 = 24$ (nem $60$!).

Közülük $14$ tanuló angolos, tehát a keresett valószínűség:
$$P = \\frac{14}{24} = \\mathbf{\\frac{7}{12}}.$$

*A $\\frac{7}{30}$ a teljes évfolyamhoz ($\\frac{14}{60}$), a $\\frac{7}{18}$ az összes angoloshoz ($\\frac{14}{36}$) viszonyít; a $\\frac{5}{12}$ pedig a németes szakkörösök aránya.*`
},
{
  id: 'G8-S-K-33',
  slotId: 'S-K-33',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Úthálózat lezárt kereszteződéssel',
  difficulty: 6,
  scenario: 'Egy városrész téglalap alakú utcahálózatán az $A$ pontból a $B$ pontba szeretnénk eljutni úgy, hogy minden lépésben csak **jobbra (keletre) vagy felfelé (északra)** haladhatunk. A $K$ kereszteződés útjavítás miatt **le van zárva**, azon nem haladhatunk át.',
  question: 'Hány különböző legrövidebb útvonal vezet $A$-ból $B$-be $K$ kikerülésével?',
  visual: {
    type: 'figure',
    width: 3,
    height: 2,
    grid: true,
    shapes: [
      {
        kind: 'point',
        at: [0, 0],
        label: 'A',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [3, 2],
        label: 'B',
        color: '#16a34a'
      },
      {
        kind: 'point',
        at: [1, 1],
        label: 'K (lezárva)',
        color: '#ef4444'
      }
    ]
  },
  options: ['4', '5', '6', '10'],
  answer: '4',
  keywords: ['úthálózat', 'gráf', 'utak száma', 'komplementer'],
  solution: `**1. Összes legrövidebb út $A$-ból $B$-be** ($3$ jobbra, $2$ fel — összesen $5$ lépés):
$$\\binom{5}{2} = \\frac{5 \\cdot 4}{2} = 10 \\text{ út.}$$

**2. A tiltott $K$ ponton áthaladó utak:**
- $A \\to K$ ($1$ jobbra, $1$ fel): $2$ út.
- $K \\to B$ ($2$ jobbra, $1$ fel): $\\binom{3}{1} = 3$ út.
- Együtt: $2 \\cdot 3 = 6$ tiltott út.

**3. Megengedett utak:** $10 - 6 = \\mathbf{4}$ út.

*A 6 a tiltott utak száma, az 5 pedig akkor jön ki, ha a két szakasz útjait összeszorzás helyett összeadjuk ($2 + 3 = 5$).*`
},
{
  id: 'G8-S-K-34',
  slotId: 'S-K-34',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Hiányzó ugrás — átlag, medián, terjedelem',
  difficulty: 7,
  scenario: `Egy 7 fős atlétikacsoport távolugrás-eredményeit (cm-ben) feljegyezték, de egy eredmény olvashatatlan lett:
**410, 425, 440, 440, 465, 490, ?**
Tudjuk, hogy a 7 eredmény **átlaga pontosan 450 cm**.`,
  question: 'Mennyi a teljes, 7 elemű adatsor **mediánja** és **terjedelme**?',
  options: [
    'Medián: 440 cm, terjedelem: 80 cm',
    'Medián: 440 cm, terjedelem: 70 cm',
    'Medián: 450 cm, terjedelem: 80 cm',
    'Medián: 465 cm, terjedelem: 80 cm'
  ],
  answer: 'Medián: 440 cm, terjedelem: 80 cm',
  keywords: ['átlag', 'medián', 'terjedelem', 'hiányzó adat'],
  solution: `**1. A hiányzó adat meghatározása:**
- A $7$ adat összege: $7 \\cdot 450 = 3150$ cm.
- A $6$ ismert adat összege: $410 + 425 + 440 + 440 + 465 + 490 = 2670$ cm.
- A hiányzó eredmény: $3150 - 2670 = 480$ cm.

**2. Rendezés növekvő sorrendbe:**
$$410,\\; 425,\\; 440,\\; \\mathbf{440},\\; 465,\\; 480,\\; 490$$

- **Medián** ($7$ adatnál a $4.$ elem): **$440$ cm**.
- **Terjedelem:** $490 - 410 = \\mathbf{80}$ cm.

*A 70 cm-es terjedelem hibás, mert a 480 nem a legnagyobb érték; a 450 cm pedig az átlag, nem a medián.*`
},
{
  id: 'G8-S-K-35',
  slotId: 'S-K-35',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Ki hagyta bekapcsolva a hőlégfúvót?',
  difficulty: 7,
  scenario: `A technikalaborban négy diák — **Ádám, Bori, Csaba és Dóra** — közül **pontosan egy** hagyta bekapcsolva a hőlégfúvót. A megkérdezéskor **pontosan egy diák mondott igazat**, a másik három hazudott:
- **Ádám:** „Bori hagyta bekapcsolva.”
- **Bori:** „Dóra hagyta bekapcsolva.”
- **Csaba:** „Én nem voltam.”
- **Dóra:** „Bori hazudik.”`,
  question: 'Ki hagyta bekapcsolva a hőlégfúvót?',
  options: ['Ádám', 'Bori', 'Csaba', 'Dóra'],
  answer: 'Csaba',
  keywords: ['logika', 'igazságérték', 'esetvizsgálat', 'ellentmondás'],
  solution: `Vizsgáljuk meg mind a négy lehetséges felelőst, és számoljuk meg, hány állítás igaz:

- Ha **Ádám**: Ádám (H), Bori (H), Csaba (I), Dóra (I) → $2$ igaz (nem jó).
- Ha **Bori**: Ádám (I), Bori (H), Csaba (I), Dóra (I) → $3$ igaz (nem jó).
- Ha **Csaba**: Ádám (H), Bori (H), Csaba (H), Dóra (I) → **pontosan $1$ igaz** ✓
- Ha **Dóra**: Ádám (H), Bori (I), Csaba (I), Dóra (H) → $2$ igaz (nem jó).

Gyorsabb úton is látható: Bori és Dóra állítása egymás ellentettje, ezért kettőjük közül **pontosan az egyik** igazat mond. Így a másik két diáknak (Ádámnak és Csabának) biztosan hazudnia kell — Csaba hazugságából pedig azonnal következik, hogy **Csaba** volt a felelős!`
},
{
  id: 'G8-S-K-36',
  slotId: 'S-K-36',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: 'Betűkeverés — „TAVASZ”',
  difficulty: 6,
  scenario: 'A **„TAVASZ”** szó 6 betűjét egy-egy kártyára írták (a két **A** kártya teljesen egyforma). A 6 kártyát egymás mellé rakva 6 betűs jelsorozatokat alkotunk (az értelmetlenek is számítanak).',
  question: 'Hány **különböző** 6 betűs betűsorozat alkotható?',
  options: ['120', '180', '360', '720'],
  answer: '360',
  keywords: ['ismétléses permutáció', 'kombinatorika', 'anagramma'],
  solution: `Ha mind a $6$ betű különböző lenne, akkor $6! = 6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$ sorrend létezne.

Mivel azonban a két **A** betű felcserélése nem ad új szót, minden különböző betűsorozatot pontosan $2! = 2$-szer számoltunk meg:
$$\\frac{6!}{2!} = \\frac{720}{2} = \\mathbf{360}.$$

*A 720 akkor jön ki, ha elfelejtünk osztani a két azonos A betű miatt; a 120 pedig csak 5 betű permutációja ($5!$), ami figyelmen kívül hagyja a második A betű elhelyezkedését.*`
},
{
  id: 'G8-S-K-37',
  slotId: 'S-K-37',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: 'Zoknik a sötét fiókban',
  difficulty: 6,
  scenario: 'Egy sötét fiókban **7 fekete**, **5 szürke** és **4 kék** zokni hever ömlesztve. Nem látjuk a színeket, és egyesével húzzuk ki a zoknikat.',
  question: '**Legalább hány** zoknit kell kihúznunk ahhoz, hogy **biztosan** legyen köztük **két különböző színű pár** (például 2 fekete és 2 szürke, vagy 2 fekete és 2 kék, vagy 2 szürke és 2 kék)?',
  options: ['4', '6', '9', '10'],
  answer: '10',
  keywords: ['skatulya-elv', 'legrosszabb eset', 'kombinatorika'],
  solution: `Keressük meg a **legrosszabb esetet**, amikor még nincs két különböző színű párunk:

1. Kihúzhatjuk a legtöbb darabszámú színből az **összes** zoknit: $7$ feketét (ekkor még csak egyetlen színből van párunk).
2. A maradék két színből kihúzhatunk $1$ szürkét és $1$ kéket — így még mindig nincs második színű pár!

Eddig $7 + 1 + 1 = 9$ zoknit húztunk ki, és még nem teljesült a feltétel.

A **10. zokni** viszont már csak szürke vagy kék lehet, amellyel biztosan kialakul a második színű pár is. Tehát legalább **$10$ zoknit** kell kihúznunk.

*A 4 csak egyetlen párt garantál, a 9 pedig a legrosszabb eset — onnan még $+1$ húzás kell a biztos teljesüléshez.*`
},
{
  id: 'G8-S-K-38',
  slotId: 'S-K-38',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Négy érmedobás — legalább két fej',
  difficulty: 6,
  scenario: 'Egy szabályos pénzérmét **négyszer** egymás után feldobunk, és feljegyezzük a dobások sorrendjét.',
  question: 'Mennyi a valószínűsége, hogy **legalább kétszer** fejet dobunk?',
  options: ['3/8', '5/16', '11/16', '15/16'],
  answer: '11/16',
  keywords: ['valószínűség', 'komplementer esemény', 'érmedobás'],
  solution: `Az összes egyformán valószínű dobássorozat száma $2^4 = 16$.

Számoljuk meg az ellentétes (kedvezőtlen) eseteket, amikor **kevesebb mint 2 fej** esik:
- **0 fej** (ÍÍÍÍ): $1$ eset.
- **1 fej** (FÍÍÍ, ÍFÍÍ, ÍÍFÍ, ÍÍÍF): $4$ eset.

Így a kedvező esetek száma $16 - 1 - 4 = 11$, a keresett valószínűség:
$$P(\\text{legalább 2 fej}) = \\mathbf{\\frac{11}{16}}.$$

*A $\\frac{15}{16}$ a „legalább 1 fej” esélye, a $\\frac{5}{16}$ a komplementer esemény, a $\\frac{3}{8} = \\frac{6}{16}$ pedig a „pontosan 2 fej” valószínűsége.*`
},
{
  id: 'G8-S-K-39',
  slotId: 'S-K-39',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.4',
  thinkingSub: '3.5',
  title: 'Iskolai felmérés mintavétele',
  difficulty: 5,
  scenario: `Egy 600 fős általános iskola diákönkormányzata meg akarja tudni, a tanulók hány százaléka támogatná, hogy a büfé helyett csendes pihenősarok legyen. Négy mintavételi terv merült fel:
- **A)** Megkérdezik az összes 8. osztályost (75 fő).
- **B)** Megkérdezik a büfé előtt sorban álló első 60 diákot.
- **C)** Minden osztály (1–8. évf.) névsorából véletlenszerűen kisorsolnak 3–3 diákot (72 fő).
- **D)** Kitesznek egy önkéntes szavazást az iskola honlapjára.`,
  question: 'Melyik mintavételi terv adja a **legkevésbé torzított**, leginkább reprezentatív képet a teljes iskoláról?',
  options: [
    'Az A terv, mert 75 fő a legnagyobb létszámú rögzített minta.',
    'A B terv, mert a büfénél találhatók a témában leginkább érintett diákok.',
    'A C terv, mert minden évfolyam arányosan és véletlenszerűen képviselteti magát.',
    'A D terv, mert az online szavazáson elvileg mind a 600 diák részt vehet.'
  ],
  answer: 'A C terv, mert minden évfolyam arányosan és véletlenszerűen képviselteti magát.',
  keywords: ['mintavétel', 'reprezentatív minta', 'torzítás', 'statisztikai módszer'],
  solution: `Egy felmérés akkor **reprezentatív**, ha a minta tükrözi a teljes sokaság összetételét, és minden tagnak ismert, véletlen esélye van bekerülni:

- **A** korosztályosan torzít (az alsósok és a többi felsős véleménye kimarad).
- **B** súlyos kiválasztási torzítást okoz: akik a büfé előtt állnak, nyilvánvalóan használják a büfét, így nagy többségben elleneznék a megszüntetését.
- **D** önkiválasztásos: jellemzően csak a leghangosabb, legerősebb véleményű diákok szavaznak (és többször is szavazhatnak).
- **C** **rétegzett véletlen mintavétel**: minden évfolyamból azonos módon, véletlenszerűen választ, ezért ez a legkevésbé torzított terv.`
},
{
  id: 'G8-S-K-40',
  slotId: 'S-K-40',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Két dobókocka — páros szorzat és nagy összeg',
  difficulty: 6,
  scenario: 'Két szabályos hatoldalú dobókockát egyszerre feldobunk.',
  question: 'Mennyi a valószínűsége, hogy a két dobott szám **szorzata páros** ÉS az **összege legalább 9**?',
  options: ['1/6', '1/4', '5/18', '3/4'],
  answer: '1/4',
  keywords: ['valószínűség', 'dobókocka', 'összetett feltétel'],
  solution: `Két kockánál összesen $6 \\cdot 6 = 36$ egyformán valószínű számpár létezik.

Soroljuk fel azokat a párokat, amelyeknél az **összeg $\\ge 9$**, és ellenőrizzük a szorzat párosságát (akkor páros, ha legalább az egyik szám páros):
- Összeg $= 9$: $(3;6),\\ (4;5),\\ (5;4),\\ (6;3)$ → mind a $4$ szorzata páros.
- Összeg $= 10$: $(4;6),\\ (6;4)$ páros szorzatú, **de $(5;5)$ szorzata $25$ (páratlan!)** → $2$ kedvező eset.
- Összeg $= 11$: $(5;6),\\ (6;5)$ → $2$ kedvező eset.
- Összeg $= 12$: $(6;6)$ → $1$ kedvező eset.

Összesen $4 + 2 + 2 + 1 = 9$ kedvező eset van:
$$P = \\frac{9}{36} = \\mathbf{\\frac{1}{4}}.$$

*A $\\frac{5}{18} = \\frac{10}{36}$ akkor jön ki, ha elfelejtjük kizárni az $(5;5)$ páratlan szorzatú dobást.*`
},
{
  id: 'G8-S-K-41',
  slotId: 'S-K-41',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Virágcsokor — legalább 2 piros',
  difficulty: 7,
  scenario: 'Egy virágboltban **4 különböző piros** és **3 különböző fehér** virágból szeretnének **3 szálas** csokrot kötni (a szálak sorrendje nem számít).',
  question: 'Hányféle olyan csokor állítható össze, amelyben **legalább 2 piros** virág van?',
  options: ['12', '18', '22', '35'],
  answer: '22',
  keywords: ['kombinatorika', 'kombináció', 'esetbontás'],
  solution: `A „legalább 2 piros” feltétel két egymást kizáró esetet jelent:

1. **Pontosan 2 piros és 1 fehér:**
   $$\\binom{4}{2} \\cdot \\binom{3}{1} = 6 \\cdot 3 = 18 \\text{ csokor.}$$

2. **Mind a 3 szál piros (0 fehér):**
   $$\\binom{4}{3} = 4 \\text{ csokor.}$$

Összesen: $18 + 4 = \\mathbf{22}$ különböző csokor.

*A 18 csak a „pontosan 2 piros” eset, a 35 pedig az összes lehetséges 3 szálas csokor száma ($\\binom{7}{3} = 35$).*`
},
{
  id: 'G8-S-K-42',
  slotId: 'S-K-42',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Iskolai minilottó — pontosan 2 találat',
  difficulty: 7,
  scenario: 'Az iskolai minilottón az **1-től 10-ig** terjedő egész számok közül **3 különböző számot** sorsolnak ki. Marci egy szelvényen 3 számot jelöl be.',
  question: 'Mennyi a valószínűsége, hogy Marcinak **pontosan 2 találata** lesz?',
  options: ['1/120', '7/120', '7/40', '11/60'],
  answer: '7/40',
  keywords: ['valószínűség', 'lottó', 'kombináció'],
  solution: `**Összes lehetséges húzás** ($10$-ből $3$ szám, sorrend nélkül):
$$\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120.$$

**Kedvező húzások** (pontosan $2$ találat):
- Marci $3$ száma közül $2$-t kell kihúzni: $\\binom{3}{2} = 3$-féleképpen.
- A maradék $7$ nem megjelölt szám közül $1$-et kell kihúzni: $\\binom{7}{1} = 7$-féleképpen.
- Kedvező esetek száma: $3 \\cdot 7 = 21$.

**Valószínűség:**
$$P = \\frac{21}{120} = \\mathbf{\\frac{7}{40}}.$$

*A $\\frac{7}{120}$ akkor jön ki, ha elfelejtjük megszorozni $3$-mal (melyik $2$ szám talál be a $3$-ból); a $\\frac{11}{60} = \\frac{22}{120}$ a „legalább 2 találat” esélye.*`
},
{
  id: 'G8-S-K-43',
  slotId: 'S-K-43',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.5',
  title: 'Két osztály összevont átlaga',
  difficulty: 6,
  scenario: 'A táblázat a két nyolcadik osztály matematika-témazárójának átlagát mutatja. Egy diák így számolja ki az évfolyam átlagát: $\\frac{3{,}6 + 4{,}1}{2} = 3{,}85$.',
  question: 'Mennyi az évfolyam **valódi átlaga**, és mi a helyes indoklás?',
  visual: {
    type: 'table',
    caption: 'Matematika-témazáró eredmények',
    headers: ['Osztály', 'Létszám (fő)', 'Osztályátlag'],
    rows: [
      ['8.a', '20', '3,6'],
      ['8.b', '30', '4,1']
    ]
  },
  options: [
    '3,9 — mert a nagyobb létszámú 8.b osztály nagyobb súllyal számít.',
    '3,85 — mert két osztály átlagának átlaga mindig egyenlő a közös átlaggal.',
    '3,8 — mert a kisebb létszámú 8.a osztály átlaga jobban lehúzza az eredményt.',
    '3,95 — mert a 8.b-ben 10 fővel többen vannak, így 0,1-del nő az átlag.'
  ],
  answer: '3,9 — mert a nagyobb létszámú 8.b osztály nagyobb súllyal számít.',
  keywords: ['súlyozott átlag', 'csoportátlag', 'indoklás'],
  solution: `Eltérő létszámú csoportok átlagát nem szabad egyszerűen elátlagolni — az összes jegy összegét kell elosztani az összlétszámmal (**súlyozott átlag**):

- 8.a jegyeinek összege: $20 \\cdot 3{,}6 = 72$.
- 8.b jegyeinek összege: $30 \\cdot 4{,}1 = 123$.
- Összesen: $72 + 123 = 195$, összlétszám: $20 + 30 = 50$ fő.

$$\\text{Évfolyamátlag} = \\frac{195}{50} = \\mathbf{3{,}9}.$$

*Mivel a 8.b osztály létszáma nagyobb ($30 > 20$), a közös átlag közelebb esik a $4{,}1$-hez, mint a $3{,}6$-hoz.*`
},
{
  id: 'G8-S-K-44',
  slotId: 'S-K-44',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Nyári tábor — három foglalkozás',
  difficulty: 6,
  scenario: `Egy **45 fős** nyári táborban a táborozók sport (S), zene (Z) és programozás (P) foglalkozásokra jelentkezhettek. **5 fő** egyikre sem jár. A többiekről tudjuk:
- **S:** 22 fő, **Z:** 20 fő, **P:** 18 fő;
- **S és Z:** 9 fő, **S és P:** 8 fő, **Z és P:** 7 fő.`,
  question: 'Hány táborozó jár **mindhárom** foglalkozásra?',
  options: ['2 fő', '4 fő', '6 fő', '9 fő'],
  answer: '4 fő',
  keywords: ['halmazok', 'logikai szita', 'három halmaz'],
  solution: `Először határozzuk meg, hányan járnak a három foglalkozás közül **legalább egyre**:
$$|S \\cup Z \\cup P| = 45 - 5 = 40 \\text{ fő.}$$

Alkalmazzuk a három halmazra vonatkozó **logikai szita** formulát (jelölje $x$ a mindháromra járók számát):
$$|S \\cup Z \\cup P| = |S| + |Z| + |P| - |S \\cap Z| - |S \\cap P| - |Z \\cap P| + x$$
$$40 = 22 + 20 + 18 - (9 + 8 + 7) + x$$
$$40 = 60 - 24 + x = 36 + x \\implies x = \\mathbf{4} \\text{ fő.}$$

*A 9 fő akkor jön ki, ha elfelejtjük levonni az 5 főt, aki egyik foglalkozásra sem jár ($45 - 36 = 9$).*`
},
{
  id: 'G8-S-K-45',
  slotId: 'S-K-45',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Szerencsekerék és két doboz',
  difficulty: 7,
  scenario: `Egy vetélkedőn a játékos először megpörget egy szerencsekereket, amely **1/3** eséllyel az **A dobozt**, **2/3** eséllyel a **B dobozt** jelöli ki. Ezután a kijelölt dobozból vakon húz egy érmét:
- az **A dobozban** 3 arany és 1 ezüst érme van,
- a **B dobozban** 1 arany és 3 ezüst érme van.`,
  question: 'Mennyi a valószínűsége, hogy a játékos **aranyérmét** húz?',
  visual: {
    type: 'treeDiagram',
    root: 'Start',
    levels: [
      {
        label: 'Doboz',
        branches: ['A (1/3)', 'B (2/3)']
      },
      {
        label: 'Érme',
        branches: ['Arany', 'Ezüst']
      }
    ]
  },
  options: ['1/4', '5/12', '1/2', '7/12'],
  answer: '5/12',
  keywords: ['fadiagram', 'teljes valószínűség', 'kétlépcsős kísérlet'],
  solution: `A fadiagram két kedvező ágának valószínűségét kell összeadnunk:

- **A dobozból arany:** $P(A \\text{ és arany}) = \\frac{1}{3} \\cdot \\frac{3}{4} = \\frac{3}{12}$.
- **B dobozból arany:** $P(B \\text{ és arany}) = \\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{2}{12}$.

Összesen:
$$P(\\text{arany}) = \\frac{3}{12} + \\frac{2}{12} = \\mathbf{\\frac{5}{12}}.$$

*Az $\\frac{1}{2}$ tipikus csapda: akkor jön ki, ha a két dobozhoz egyenlő ($\\frac{1}{2}$–$\\frac{1}{2}$) esélyt rendelünk, vagy egyszerűen összeöntjük a két doboz érméit ($\\frac{4}{8}$).*`
},
{
  id: 'G8-S-K-46',
  slotId: 'S-K-46',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.1',
  thinkingSub: '3.5',
  title: 'Kerékpáreladások — darabszám és arány',
  difficulty: 5,
  scenario: 'A csoportosított oszlopdiagram két kerékpárbolt (Központi és Kertvárosi) havi eladásait mutatja három kategóriában.',
  question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
  visual: {
    type: 'groupedBar',
    categories: ['Városi', 'Túra', 'Gyerek'],
    series: [
      {
        name: 'Központi',
        color: '#2563eb',
        values: [40, 30, 30]
      },
      {
        name: 'Kertvárosi',
        color: '#16a34a',
        values: [30, 20, 10]
      }
    ],
    yMax: 50,
    yLabel: 'Eladott darab'
  },
  options: [
    'A Központi boltban nagyobb a városi kerékpárok aránya az összeladáson belül, mint a Kertvárosiban.',
    'A Kertvárosi boltban a városi kerékpárok az összeladás pontosan 50%-át teszik ki, míg a Központiban 40%-át.',
    'A két boltban együtt a túrakerékpárokból adták el a legkevesebbet.',
    'A Központi boltban pontosan kétszer annyi kerékpárt adtak el összesen, mint a Kertvárosiban.'
  ],
  answer: 'A Kertvárosi boltban a városi kerékpárok az összeladás pontosan 50%-át teszik ki, míg a Központiban 40%-át.',
  keywords: ['csoportosított oszlopdiagram', 'relatív gyakoriság', 'állítás értékelése'],
  solution: `Számoljuk ki a két bolt összeladását:
- **Központi:** $40 + 30 + 30 = 100$ db.
- **Kertvárosi:** $30 + 20 + 10 = 60$ db.

Ellenőrizzük a városi kerékpárok **arányát**:
- Központi: $\\frac{40}{100} = 40\\%$.
- Kertvárosi: $\\frac{30}{60} = 50\\%$.

Tehát a **második állítás IGAZ**.

*A többi állítás hamis: az első összekeveri a nagyobb darabszámot ($40 > 30$) a nagyobb aránnyal; a harmadikban a gyerekkerékpárból fogyott a legkevesebb ($40 < 50$); a negyedikben $100 \\ne 2 \\cdot 60$.*`
},
{
  id: 'G8-S-K-47',
  slotId: 'S-K-47',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Négyjegyű, 4-gyel osztható számok',
  difficulty: 7,
  scenario: 'Az $\\{1, 2, 3, 4, 5\\}$ számjegyekből **négyjegyű, 4-gyel osztható** számokat alkotunk úgy, hogy egy számban **minden számjegy különböző**.',
  question: 'Hány ilyen négyjegyű szám létezik?',
  options: ['18', '24', '30', '48'],
  answer: '24',
  keywords: ['kombinatorika', '4-gyel való oszthatóság', 'számképzés'],
  solution: `Egy szám pontosan akkor osztható $4$-gyel, ha az **utolsó két jegyéből** alkotott kétjegyű szám osztható $4$-gyel.

Az $\\{1, 2, 3, 4, 5\\}$ halmazból különböző jegyekkel képezhető, $4$-gyel osztható végződések:
$$12,\\; 24,\\; 32,\\; 52 \\quad (\\text{összesen } 4 \\text{ féle végződés}).$$

Minden egyes végződéshez a megmaradt $3$ számjegyből az első két helyre $3 \\cdot 2 = 6$-féleképpen választhatunk jegyeket.

Összesen: $4 \\cdot 6 = \\mathbf{24}$ ilyen négyjegyű szám létezik.

*A 48 az összes páros (2-vel osztható) négyjegyű szám száma, a 18 pedig akkor jön ki, ha az egyik 4-gyel osztható végződést (gyakran az 52-t vagy a 24-et) kifelejtjük.*`
},
{
  id: 'G8-S-K-48',
  slotId: 'S-K-48',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.1',
  title: 'Kiugró érték hatása az átlagra és mediánra',
  difficulty: 5,
  scenario: 'A pontdiagram egy 9 fős informatikaszakkör tagjainak heti gyakorlási idejét mutatja (órában). A szakkör egyik tagja kiugróan sokat, **15 órát** gyakorol hetente, a többiek 2 és 5 óra között.',
  question: 'Hogyan változik a csoport **átlaga** és **mediánja**, ha a 15 órát gyakorló tanuló elhagyja a szakkört?',
  visual: {
    type: 'dotPlot',
    values: [2, 3, 3, 4, 4, 4, 5, 5, 15],
    xMin: 1,
    xMax: 16,
    label: 'Heti gyakorlási idő (óra)'
  },
  options: [
    'Az átlag 1,25 órával csökken (3,75 órára), a medián változatlanul 4 óra marad.',
    'Az átlag és a medián is 1 órával csökken.',
    'Az átlag 3,75 órára csökken, a medián 3,5 órára csökken.',
    'Az átlag 4 órára csökken, a medián változatlan marad.'
  ],
  answer: 'Az átlag 1,25 órával csökken (3,75 órára), a medián változatlanul 4 óra marad.',
  keywords: ['pontdiagram', 'kiugró érték', 'átlag', 'medián'],
  solution: `**Eredetileg (9 fő):** $2,\\ 3,\\ 3,\\ 4,\\ \\mathbf{4},\\ 4,\\ 5,\\ 5,\\ 15$.
- Összeg: $45$ óra, **átlag:** $\\frac{45}{9} = 5$ óra.
- **Medián** ($5.$ elem): $4$ óra.

**A 15 órás adat elhagyása után (8 fő):** $2,\\ 3,\\ 3,\\ \\mathbf{4},\\ \\mathbf{4},\\ 4,\\ 5,\\ 5$.
- Összeg: $45 - 15 = 30$ óra, **új átlag:** $\\frac{30}{8} = 3{,}75$ óra (csökkenés: $5 - 3{,}75 = \\mathbf{1{,}25}$ óra).
- **Új medián** (a $4.$ és $5.$ elem átlaga): $\\frac{4 + 4}{2} = \\mathbf{4}$ óra (változatlan).

*A kiugró érték erősen elhúzza az átlagot, míg a medián érzéketlen rá.*`
},
{
  id: 'G8-S-K-49',
  slotId: 'S-K-49',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Sport és zene — Venn-diagram és százalék',
  difficulty: 4,
  scenario: 'Egy **40 fős** nyolcadikos évfolyamon **24 fő** sportol (S), **18 fő** jár zenére (Z), és **6 fő** egyikre sem jár (lásd a Venn-diagramot).',
  question: 'Az évfolyam **hány százaléka** jár mindkét foglalkozásra, és hányan járnak **csak sportra**?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Sport (24)',
        color: '#2563eb'
      },
      {
        label: 'Zene (18)',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: '?',
      both: '?',
      onlyB: '?',
      neither: 6
    },
    universe: 40
  },
  options: [
    '20% jár mindkettőre, 16 fő csak sportra.',
    '15% jár mindkettőre, 18 fő csak sportra.',
    '20% jár mindkettőre, 24 fő csak sportra.',
    '5% jár mindkettőre, 22 fő csak sportra.'
  ],
  answer: '20% jár mindkettőre, 16 fő csak sportra.',
  keywords: ['Venn-diagram', 'halmazok', 'metszet', 'százalék'],
  solution: `**1. Legalább egyikre járók száma:**
$$40 - 6 = 34 \\text{ fő.}$$

**2. Mindkettőre járók (metszet):**
$$|S \\cap Z| = 24 + 18 - 34 = 8 \\text{ fő.}$$

**3. Százalékos arány és „csak sport”:**
- Mindkettőre járók aránya: $\\frac{8}{40} = 0{,}20 = \\mathbf{20\\%}$.
- Csak sportra járók: $24 - 8 = \\mathbf{16}$ fő.

*Az 5% akkor jön ki, ha elfelejtjük levonni a 6 főt ($24 + 18 - 40 = 2$); a 24 fő pedig nem vonja le a metszetet a sportolók közül.*`
},
{
  id: 'G8-S-K-50',
  slotId: 'S-K-50',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Tombola — legalább egy nyeremény',
  difficulty: 7,
  scenario: 'Egy iskolai tombolán **15 szelvény** maradt az urnában, amelyek közül **3 nyerő**, a többi 12 üres. Lilla egyszerre **2 szelvényt** húz (visszatevés nélkül).',
  question: 'Mennyi a valószínűsége, hogy Lilla **legalább egy nyerő** szelvényt húz?',
  options: ['9/25', '13/35', '2/5', '22/35'],
  answer: '13/35',
  keywords: ['valószínűség', 'visszatevés nélkül', 'komplementer esemény', 'tombola'],
  solution: `A legegyszerűbb az ellentétes eseménnyel (komplementerrel) számolni: **egyik szelvény sem nyerő**.

- 1. húzás üres: $\\frac{12}{15} = \\frac{4}{5}$.
- 2. húzás is üres (visszatevés nélkül): $\\frac{11}{14}$.

$$P(\\text{0 nyerő}) = \\frac{4}{5} \\cdot \\frac{11}{14} = \\frac{44}{70} = \\frac{22}{35}.$$

Így a legalább egy nyeremény valószínűsége:
$$P(\\text{legalább 1 nyerő}) = 1 - \\frac{22}{35} = \\mathbf{\\frac{13}{35}}.$$

*A $\\frac{9}{25}$ visszatevéses húzással jön ki ($1 - (\\frac{4}{5})^2$), a $\\frac{2}{5}$ egyszerűen megduplázza az 1 húzás esélyét ($2 \\cdot \\frac{3}{15}$), a $\\frac{22}{35}$ pedig pont a nyeremény nélküli esély.*`
},
{
  id: 'G8-S-T-01',
  slotId: 'S-T-01',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Ügyfélszolgálati várakozás — oszlopdiagram',
  difficulty: 3,
  scenario: 'Egy városi ügyfélszolgálaton felmérték, átlagosan hány percet kell várni a sorra kerülésre az egyes kétórás idősávokban. Nóra olyan időpontban szeretne érkezni, amikor a várható várakozási idő **legfeljebb 15 perc**.',
  question: 'Az alábbi időpontok közül melyik felel meg Nóra feltételének?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: '8–10',
        value: 18,
        color: '#2563eb'
      },
      {
        label: '10–12',
        value: 32,
        color: '#2563eb'
      },
      {
        label: '12–14',
        value: 24,
        color: '#2563eb'
      },
      {
        label: '14–16',
        value: 12,
        color: '#2563eb'
      },
      {
        label: '16–18',
        value: 20,
        color: '#2563eb'
      }
    ],
    xLabel: 'Idősáv (óra)',
    yLabel: 'Várakozási idő (perc)',
    yMax: 35
  },
  options: ['9:20', '11:10', '14:40', '16:30'],
  answer: '14:40',
  keywords: ['oszlopdiagram', 'adatleolvasás', 'időintervallum', 'legfeljebb'],
  solution: `A „legfeljebb 15 perc” azt jelenti, hogy a várakozási idő $\\le 15$ perc.

A diagramról leolvasható, hogy csak a **14–16 órás** idősávban teljesül ez ($12 \\le 15$ perc).

A megadott időpontok közül a **14:40** esik ebbe az idősávba.

*A 9:20 a 8–10 órás sávba esik (18 perc), ami már meghaladja a 15 percet.*`
},
{
  id: 'G8-S-T-02',
  slotId: 'S-T-02',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Dolgozatjegyek — relatív gyakoriság',
  difficulty: 2,
  scenario: 'A 8.b osztály matematika témazáró dolgozatának osztályzatait a gyakorisági táblázat foglalja össze.',
  question: 'Mennyi a 4-es osztályzat relatív gyakorisága százalékban kifejezve?',
  visual: {
    type: 'frequencyTable',
    caption: '8.b matematika témazáró',
    headers: ['Osztályzat', 'Gyakoriság (fő)'],
    rows: [
      ['5 (jeles)', 6],
      ['4 (jó)', 8],
      ['3 (közepes)', 7],
      ['2 (elégséges)', 3],
      ['1 (elégtelen)', 1]
    ]
  },
  options: ['8%', '25%', '32%', '40%'],
  answer: '32%',
  keywords: ['relatív gyakoriság', 'gyakorisági táblázat', 'százalék'],
  solution: `Összesen $6 + 8 + 7 + 3 + 1 = 25$ tanuló írt dolgozatot, közülük $8$-an kaptak 4-est.

$$\\text{Relatív gyakoriság} = \\frac{8}{25} = \\frac{32}{100} = 0{,}32 = \\mathbf{32\\%}.$$

*A 8% a puszta darabszám összetévesztése a százalékkal, a 25% pedig a teljes osztálylétszám száma.*`
},
{
  id: 'G8-S-T-03',
  slotId: 'S-T-03',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Havi zsebpénz elosztása — kördiagram',
  difficulty: 2,
  scenario: 'Ádám havonta **20 000 Ft** zsebpénzt kap. A kördiagram azt mutatja, hogyan osztja be ezt az összeget.',
  question: 'Hány forintot költ Ádám havonta sportra?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Sport',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Könyv',
        value: 25,
        color: '#16a34a'
      },
      {
        label: 'Megtakarítás',
        value: 25,
        color: '#f59e0b'
      },
      {
        label: 'Mozi',
        value: 15,
        color: '#ef4444'
      }
    ]
  },
  options: ['3 500 Ft', '5 000 Ft', '7 000 Ft', '8 500 Ft'],
  answer: '7 000 Ft',
  keywords: ['kördiagram', 'százalékérték', 'adatleolvasás'],
  solution: `A kördiagramról leolvasható, hogy a sport részesedése **35%**.

$$20\\,000 \\cdot 0{,}35 = 200 \\cdot 35 = \\mathbf{7\\,000}\\text{ Ft}.$$

*A 3 500 Ft 10 000 Ft-nak a 35%-a lenne, az 5 000 Ft pedig a 25%-os kategóriák (könyv, megtakarítás) értéke.*`
},
{
  id: 'G8-S-T-04',
  slotId: 'S-T-04',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.4',
  title: 'Színes golyók — komplementer valószínűség',
  difficulty: 2,
  scenario: 'Egy átlátszatlan dobozban azonos méretű színes golyók vannak az ábra szerinti darabszámban. Vaktában kihúzunk egy golyót.',
  question: 'Mennyi a valószínűsége annak, hogy **nem kék** golyót húzunk?',
  visual: {
    type: 'pictogram',
    items: [
      {
        count: 5,
        label: 'Piros',
        unit: 'db',
        color: '#fee2e2'
      },
      {
        count: 7,
        label: 'Kék',
        unit: 'db',
        color: '#dbeafe'
      },
      {
        count: 8,
        label: 'Zöld',
        unit: 'db',
        color: '#dcfce7'
      }
    ]
  },
  options: ['0,35', '0,4', '0,65', '0,75'],
  answer: '0,65',
  keywords: ['klasszikus valószínűség', 'kedvező esetek', 'komplementer esemény'],
  solution: `Összesen $5 + 7 + 8 = 20$ golyó van a dobozban.

A nem kék golyók (piros vagy zöld) száma: $5 + 8 = 13$.

$$P(\\text{nem kék}) = \\frac{13}{20} = \\frac{65}{100} = \\mathbf{0{,}65}.$$

*A 0,35 éppen a kék golyó húzásának valószínűsége ($7/20$).*`
},
{
  id: 'G8-S-T-05',
  slotId: 'S-T-05',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.6',
  title: 'Téli hőmérséklet — terjedelem',
  difficulty: 3,
  scenario: 'Egy hegyi meteorológiai állomáson egy téli napon 4 óránként mérték a levegő hőmérsékletét (°C). Az adatokat a vonaldiagram mutatja.',
  question: 'Mennyi a mért napi hőmérsékletek terjedelme?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Hőmérséklet',
        color: '#2563eb',
        points: [
          {
            x: '0 óra',
            y: -5
          },
          {
            x: '4 óra',
            y: -10
          },
          {
            x: '8 óra',
            y: -5
          },
          {
            x: '12 óra',
            y: 5
          },
          {
            x: '16 óra',
            y: 10
          },
          {
            x: '20 óra',
            y: 0
          }
        ]
      }
    ],
    xLabel: 'Időpont',
    yLabel: 'Hőmérséklet (°C)',
    yMin: -15,
    yMax: 15
  },
  options: ['0 °C', '10 °C', '15 °C', '20 °C'],
  answer: '20 °C',
  keywords: ['vonaldiagram', 'terjedelem', 'negatív számok'],
  solution: `A terjedelem a legnagyobb és a legkisebb adat különbsége.

A diagramról: $\\max = 10\\text{ °C}$ (16 órakor), $\\min = -10\\text{ °C}$ (4 órakor).

$$R = 10 - (-10) = 10 + 10 = \\mathbf{20}\\text{ °C}.$$

*A 0 °C akkor adódna, ha a két értéket összeadnánk kivonás helyett.*`
},
{
  id: 'G8-S-T-06',
  slotId: 'S-T-06',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Dobókocka-kísérlet — medián',
  difficulty: 3,
  scenario: 'Egy dobókockával **21 alkalommal** dobtak, a dobott számok gyakoriságát a táblázat rögzíti.',
  question: 'Mennyi a 21 dobásból álló adatsor mediánja?',
  visual: {
    type: 'frequencyTable',
    caption: '21 dobás eredménye',
    headers: ['Dobott szám', 'Gyakoriság (db)'],
    rows: [
      ['1', 2],
      ['2', 3],
      ['3', 4],
      ['4', 5],
      ['5', 4],
      ['6', 3]
    ]
  },
  options: ['3', '3,5', '4', '5'],
  answer: '4',
  keywords: ['medián', 'gyakorisági táblázat', 'sorba rendezés'],
  solution: `$21$ adat esetén a medián a növekvő sorrendben álló **11. elem** ($\\frac{21 + 1}{2} = 11$).

A halmozott gyakoriságok:
- 1-esig: $2$ db
- 2-esig: $2 + 3 = 5$ db
- 3-asig: $5 + 4 = 9$ db
- 4-esig: $9 + 5 = 14$ db

A 10., 11., 12., 13. és 14. elem egyaránt **4**, így a medián $\\mathbf{4}$.

*A 3,5 az $1, 2, 3, 4, 5, 6$ számok közepe lenne a gyakoriságok figyelmen kívül hagyásával.*`
},
{
  id: 'G8-S-T-07',
  slotId: 'S-T-07',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.4',
  title: 'Két pénzérme feldobása',
  difficulty: 2,
  scenario: 'Két szabályos pénzérmét egyszerre dobunk fel. Az összes lehetséges kimenetelt a fadiagram szemlélteti (F = fej, Í = írás).',
  question: 'Mennyi a valószínűsége annak, hogy **legalább egy fej** lesz a két dobás között?',
  visual: {
    type: 'treeDiagram',
    root: 'Dobás',
    levels: [
      {
        label: '1. érme',
        branches: ['F', 'Í']
      },
      {
        label: '2. érme',
        branches: ['F', 'Í']
      }
    ]
  },
  options: ['0,25', '0,5', '0,75', '1'],
  answer: '0,75',
  keywords: ['valószínűség', 'fadiagram', 'legalább egy'],
  solution: `A 4 egyenlő esélyű kimenetel: $\\text{FF},\\ \\text{FÍ},\\ \\text{ÍF},\\ \\text{ÍÍ}$.

Legalább egy fej szerepel $3$ esetben ($\\text{FF},\\ \\text{FÍ},\\ \\text{ÍF}$).

$$P = \\frac{3}{4} = \\mathbf{0{,}75}.$$

*A 0,5 a „pontosan egy fej” esemény valószínűsége lenne, a 0,25 pedig a „két fej” eseté.*`
},
{
  id: 'G8-S-T-08',
  slotId: 'S-T-08',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Ebédmenü összeállítása — szorzási szabály',
  difficulty: 2,
  scenario: 'Egy étterem ebédmenüjében a vendég egy levest, egy főételt és egy desszertet választhat a táblázatban látható kínálatból.',
  question: 'Hány különböző háromfogásos menü állítható össze?',
  visual: {
    type: 'table',
    caption: 'Napi menükínálat',
    headers: ['Fogás', 'Választható ételek száma'],
    rows: [
      ['Leves', '3-féle'],
      ['Főétel', '4-féle'],
      ['Desszert', '2-féle']
    ]
  },
  options: ['9', '14', '24', '36'],
  answer: '24',
  keywords: ['kombinatorika', 'szorzási szabály', 'összeszámlálás'],
  solution: `A három fogás egymástól függetlenül választható ki, ezért a lehetőségek számát összeszorozzuk:

$$3 \\cdot 4 \\cdot 2 = \\mathbf{24}.$$

*A 9 akkor jönne ki, ha szorzás helyett összeadnánk a számokat ($3 + 4 + 2$).*`
},
{
  id: 'G8-S-T-09',
  slotId: 'S-T-09',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.2',
  title: 'Szakkörök — halmazok uniója',
  difficulty: 2,
  scenario: 'Egy 30 fős osztályban felmérték, hányan járnak robotika ($R$) és hányan fotó ($F$) szakkörre. A létszámokat a Venn-diagram mutatja.',
  question: 'Hány eleme van az $R \\cup F$ halmaznak (azaz hányan járnak legalább az egyik szakkörre)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Robotika (R)',
        color: '#2563eb'
      },
      {
        label: 'Fotó (F)',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: 9,
      both: 5,
      onlyB: 8,
      neither: 8
    },
    universe: 30
  },
  options: ['5', '17', '22', '27'],
  answer: '22',
  keywords: ['Venn-diagram', 'unió', 'halmazműveletek'],
  solution: `Az $R \\cup F$ unióba a két körben lévő összes tanuló beletartozik, mindenkit egyszer számolva:

$$|R \\cup F| = 9 + 5 + 8 = \\mathbf{22}.$$

(Másképp: $30 - 8 = 22$.)

*Az 5 a metszet ($R \\cap F$), a 17 a csak egy szakkörre járók száma, a 27 pedig a 5 fő kétszeri beszámításából ($14 + 13$) adódik.*`
},
{
  id: 'G8-S-T-10',
  slotId: 'S-T-10',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Logikai állítás tagadása',
  difficulty: 4,
  scenario: 'Tekintsük az alábbi kijelentést egy iskola nyolcadik évfolyamáról: *„Minden nyolcadikos szeret úszni.”*',
  question: 'Melyik állítás a fenti kijelentés pontos logikai tagadása?',
  options: [
    'Egyetlen nyolcadikos sem szeret úszni.',
    'Van olyan nyolcadikos, aki nem szeret úszni.',
    'Minden nyolcadikos utál úszni.',
    'A nyolcadikosok többsége nem szeret úszni.'
  ],
  answer: 'Van olyan nyolcadikos, aki nem szeret úszni.',
  keywords: ['logikai állítás', 'tagadás', 'kvantor'],
  solution: `A *„Minden $x$-re igaz $P(x)$”* típusú állítás akkor hamis, ha **létezik legalább egy** olyan $x$, amelyre $P(x)$ nem igaz.

Tehát a helyes tagadás: **„Van olyan nyolcadikos, aki nem szeret úszni.”**

*Gyakori tévedés az „Egyetlen sem…” válasz: ahhoz, hogy a „mindenki” állítás megdőljön, már egyetlen ellenpélda is elég.*`
},
{
  id: 'G8-S-T-11',
  slotId: 'S-T-11',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.7',
  thinkingSub: '1.4',
  title: 'Sakk-körmérkőzés — játszmák száma',
  difficulty: 4,
  scenario: 'Egy iskolai sakkverseny döntőjébe **6 tanuló** jutott be. Körmérkőzést játszanak, vagyis mindenki pontosan egyszer játszik mindegyik másik döntőssel.',
  question: 'Összesen hány sakkjátszmát játszanak a döntőben?',
  options: ['12', '15', '30', '36'],
  answer: '15',
  keywords: ['teljes gráf', 'élek száma', 'kombinatorika'],
  solution: `A 6 versenyző mindegyike $5$ másik játékossal mérkőzik meg, de így minden játszmát kétszer számoltunk (mindkét fél szemszögéből):

$$\\frac{6 \\cdot 5}{2} = \\frac{30}{2} = \\mathbf{15}.$$

*A 30 akkor adódik, ha megfeledkezünk a 2-vel való osztásról (oda-vissza vágó esetén lenne ennyi).*`
},
{
  id: 'G8-S-T-12',
  slotId: 'S-T-12',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Könyvtári kölcsönzések — csoportosított oszlopdiagram',
  difficulty: 3,
  scenario: 'Egy városi könyvtár a csoportosított oszlopdiagramon rögzítette, hány ezer kötetet kölcsönöztek négy témakörben 2023-ban és 2024-ben.',
  question: 'A két év alatt **összesen** melyik témakörből kölcsönözték a **legkevesebb** kötetet?',
  visual: {
    type: 'groupedBar',
    categories: ['Regény', 'Sci-fi', 'Történelem', 'Képregény'],
    series: [
      {
        name: '2023',
        color: '#2563eb',
        values: [14, 11, 8, 10]
      },
      {
        name: '2024',
        color: '#f59e0b',
        values: [16, 13, 11, 8]
      }
    ],
    yMax: 20,
    yLabel: 'Kölcsönzések (ezer db)'
  },
  options: ['Regény', 'Sci-fi', 'Történelem', 'Képregény'],
  answer: 'Képregény',
  keywords: ['csoportosított oszlopdiagram', 'összehasonlítás', 'adatleolvasás'],
  solution: `Összegezzük a két év adatait témakörönként (ezer db):
- Regény: $14 + 16 = 30$
- Sci-fi: $11 + 13 = 24$
- Történelem: $8 + 11 = 19$
- Képregény: $10 + 8 = \\mathbf{18}$

A két év alatt összesen a **Képregény** témakörből kölcsönözték a legkevesebbet ($18$ ezer kötet).

*Csapda: 2023-ban a Történelem volt a legkisebb (8), de a két év összegében a Képregény kevesebb.*`
},
{
  id: 'G8-S-T-13',
  slotId: 'S-T-13',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Napi gyaloglás — számtani átlag',
  difficulty: 2,
  scenario: 'Bence öt tanítási napon feljegyezte, hány kilométert gyalogolt. Az eredményeket az oszlopdiagram mutatja.',
  question: 'Átlagosan hány kilométert gyalogolt Bence egy nap ezen a héten?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Hétfő',
        value: 6,
        color: '#2563eb'
      },
      {
        label: 'Kedd',
        value: 8,
        color: '#2563eb'
      },
      {
        label: 'Szerda',
        value: 5,
        color: '#2563eb'
      },
      {
        label: 'Csütörtök',
        value: 9,
        color: '#2563eb'
      },
      {
        label: 'Péntek',
        value: 7,
        color: '#2563eb'
      }
    ],
    xLabel: 'Nap',
    yLabel: 'Távolság (km)',
    yMax: 10
  },
  options: ['6 km', '6,5 km', '7 km', '7,5 km'],
  answer: '7 km',
  keywords: ['számtani átlag', 'oszlopdiagram'],
  solution: `Az öt nap távolságainak összege:

$$6 + 8 + 5 + 9 + 7 = 35\\text{ km}.$$

Az átlag:

$$\\frac{35}{5} = \\mathbf{7}\\text{ km}.$$

*Ha csak a hétfői és a keddi, vagy csak a legkisebb és legnagyobb értéket átlagolnánk, véletlenül itt ugyanaz jönne ki ($\\frac{5+9}{2}=7$), de általában minden adatot össze kell adni.*`
},
{
  id: 'G8-S-T-14',
  slotId: 'S-T-14',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.1',
  title: 'Cipőméretek — módusz',
  difficulty: 1,
  scenario: 'Egy nyolcadikos tánccsoport tagjainak cipőméretét a gyakorisági táblázat mutatja.',
  question: 'Mennyi a cipőméretek módusza?',
  visual: {
    type: 'frequencyTable',
    caption: 'Tánccsoport cipőméretei',
    headers: ['Cipőméret', 'Gyakoriság (fő)'],
    rows: [
      ['37', 2],
      ['38', 5],
      ['39', 9],
      ['40', 6],
      ['41', 3]
    ]
  },
  options: ['9', '39', '39,2', '41'],
  answer: '39',
  keywords: ['módusz', 'gyakorisági táblázat', 'alapfogalom'],
  solution: `A **módusz** a leggyakrabban előforduló adatérték.

A legnagyobb gyakoriság a $9$ fő, amely a **39**-es cipőmérethez tartozik, tehát a módusz $\\mathbf{39}$.

*Gyakori hiba a 9 megjelölése: a 9 a gyakoriság, nem maga a cipőméret. A 41 pedig a legnagyobb érték (maximum), nem a módusz.*`
},
{
  id: 'G8-S-T-15',
  slotId: 'S-T-15',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.4',
  title: 'Közlekedési módok — középponti szög',
  difficulty: 3,
  scenario: 'Egy iskolában megkérdezték a nyolcadikosokat, hogyan járnak reggelente iskolába. Az eredményt kördiagramon ábrázolták.',
  question: 'Hány fokos középponti szög tartozik a **Kerékpár** körcikkhez?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Busz',
        value: 40,
        color: '#2563eb'
      },
      {
        label: 'Kerékpár',
        value: 25,
        color: '#16a34a'
      },
      {
        label: 'Gyalog',
        value: 20,
        color: '#f59e0b'
      },
      {
        label: 'Autó',
        value: 15,
        color: '#ef4444'
      }
    ]
  },
  options: ['25°', '72°', '90°', '144°'],
  answer: '90°',
  keywords: ['kördiagram', 'középponti szög', 'százalék'],
  solution: `A teljes kör középponti szöge $360^\\circ$. A Kerékpár részesedése **25%**, azaz a teljes kör negyede:

$$360^\\circ \\cdot 0{,}25 = \\frac{360^\\circ}{4} = \\mathbf{90^\\circ}.$$

*A 25° a százalékérték közvetlen átvétele szögként; a 72° a Gyalog (20%), a 144° a Busz (40%) körcikk szöge.*`
},
{
  id: 'G8-S-T-16',
  slotId: 'S-T-16',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Két üzem energiafogyasztása — vonaldiagram',
  difficulty: 2,
  scenario: 'A vonaldiagram két gyáregység (A és B üzem) havi energiafogyasztását mutatja megawattórában (MWh) januártól májusig.',
  question: 'Melyik hónapban volt a **legnagyobb a különbség** a két üzem fogyasztása között?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'A üzem',
        color: '#2563eb',
        points: [
          {
            x: 'Jan',
            y: 25
          },
          {
            x: 'Feb',
            y: 20
          },
          {
            x: 'Már',
            y: 20
          },
          {
            x: 'Ápr',
            y: 15
          },
          {
            x: 'Máj',
            y: 20
          }
        ]
      },
      {
        name: 'B üzem',
        color: '#ef4444',
        points: [
          {
            x: 'Jan',
            y: 20
          },
          {
            x: 'Feb',
            y: 25
          },
          {
            x: 'Már',
            y: 25
          },
          {
            x: 'Ápr',
            y: 30
          },
          {
            x: 'Máj',
            y: 25
          }
        ]
      }
    ],
    xLabel: 'Hónap',
    yLabel: 'Fogyasztás (MWh)',
    yMin: 0,
    yMax: 30
  },
  options: ['Január', 'Március', 'Április', 'Május'],
  answer: 'Április',
  keywords: ['vonaldiagram', 'különbség', 'összehasonlítás'],
  solution: `A két görbe közötti függőleges távolság (különbség) havonta:
- Január: $|25 - 20| = 5\\text{ MWh}$
- Február: $|20 - 25| = 5\\text{ MWh}$
- Március: $|20 - 25| = 5\\text{ MWh}$
- Április: $|15 - 30| = \\mathbf{15\\text{ MWh}}$
- Május: $|20 - 25| = 5\\text{ MWh}$

A legnagyobb különbség **áprilisban** volt.`
},
{
  id: 'G8-S-T-17',
  slotId: 'S-T-17',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Futóverseny időeredményei — hisztogram',
  difficulty: 2,
  scenario: 'Egy iskolai 2000 méteres futóverseny résztvevőinek időeredményeit (perc) hisztogram mutatja.',
  question: 'Hány versenyző ért célba **9 perc alatt**?',
  visual: {
    type: 'histogram',
    bins: [
      {
        range: '7–8',
        count: 4,
        color: '#2563eb'
      },
      {
        range: '8–9',
        count: 11,
        color: '#2563eb'
      },
      {
        range: '9–10',
        count: 15,
        color: '#2563eb'
      },
      {
        range: '10–11',
        count: 8,
        color: '#2563eb'
      },
      {
        range: '11–12',
        count: 2,
        color: '#2563eb'
      }
    ],
    xLabel: 'Időeredmény (perc)',
    yLabel: 'Versenyzők száma (fő)'
  },
  options: ['4 fő', '11 fő', '15 fő', '30 fő'],
  answer: '15 fő',
  keywords: ['hisztogram', 'intervallum', 'adatleolvasás'],
  solution: `A 9 perc alatti eredmények a **7–8** és a **8–9** perces intervallumokba tartoznak:

$$4 + 11 = \\mathbf{15}\\text{ fő}.$$

*A 11 fő csak a 8–9 perces oszlopot veszi figyelembe, a 30 fő pedig a 9–10 perces oszlopot is hozzáadja.*`
},
{
  id: 'G8-S-T-18',
  slotId: 'S-T-18',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Könyvolvasási kihívás — összegzett oldalszám',
  difficulty: 3,
  scenario: 'Eszter egy héten át minden nap feljegyezte, hány oldalt olvasott el a kedvenc regényéből. Az adatokat az oszlopdiagram mutatja.',
  question: 'Melyik napon érte el vagy lépte túl az addig elolvasott oldalak összege a **100 oldalt**?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Hétfő',
        value: 25,
        color: '#16a34a'
      },
      {
        label: 'Kedd',
        value: 30,
        color: '#16a34a'
      },
      {
        label: 'Szerda',
        value: 20,
        color: '#16a34a'
      },
      {
        label: 'Csütörtök',
        value: 35,
        color: '#16a34a'
      },
      {
        label: 'Péntek',
        value: 40,
        color: '#16a34a'
      }
    ],
    xLabel: 'Nap',
    yLabel: 'Elolvasott oldalak (db)',
    yMax: 45
  },
  options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
  answer: 'Csütörtök',
  keywords: ['oszlopdiagram', 'halmozott összeg', 'adatleolvasás'],
  solution: `Számítsuk ki a halmozott oldalszámot napról napra:
- Hétfő: $25$ oldal
- Kedd: $25 + 30 = 55$ oldal
- Szerda: $55 + 20 = 75$ oldal
- Csütörtök: $75 + 35 = \\mathbf{110}$ oldal ($\\ge 100$)

Eszter **csütörtökön** lépte túl a 100 elolvasott oldalt.

*Szerda végén még csak 75 oldalnál tartott, pénteken pedig már a 150-et is elérte.*`
},
{
  id: 'G8-S-T-19',
  slotId: 'S-T-19',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.2',
  title: 'Tanulási idő és pontszám — pontdiagram',
  difficulty: 2,
  scenario: 'Nyolc diák egy témazáró előtti felkészülési idejét (óra) és az elért pontszámát (legfeljebb 50 pont) pontdiagramon ábrázolták.',
  question: 'Milyen összefüggés olvasható le a pontdiagramról a felkészülési idő és a pontszám között?',
  visual: {
    type: 'scatterPlot',
    points: [
      {
        x: 1,
        y: 18
      },
      {
        x: 2,
        y: 24
      },
      {
        x: 3,
        y: 28
      },
      {
        x: 4,
        y: 33
      },
      {
        x: 5,
        y: 36
      },
      {
        x: 6,
        y: 42
      },
      {
        x: 7,
        y: 45
      },
      {
        x: 8,
        y: 48
      }
    ],
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 50,
    xLabel: 'Felkészülési idő (óra)',
    yLabel: 'Elért pontszám'
  },
  options: [
    'Pozitív kapcsolat: több tanulással jellemzően magasabb pontszám jár',
    'Negatív kapcsolat: több tanulással alacsonyabb pontszám jár',
    'Nincs felismerhető kapcsolat a két adat között',
    'Minden diák pontosan ugyanannyi pontot ért el'
  ],
  answer: 'Pozitív kapcsolat: több tanulással jellemzően magasabb pontszám jár',
  keywords: ['pontdiagram', 'korreláció', 'adatábrázolás'],
  solution: `A pontok balról jobbra haladva egyenletesen felfelé emelkednek: a hosszabb felkészülési időhöz magasabb pontszám tartozik.

Ez **pozitív (növekvő) kapcsolatot** jelent a két változó között.

*Negatív kapcsolatnál a pontok balról jobbra lefelé tartanának, kapcsolat hiányában pedig rendezetlenül szóródnának.*`
},
{
  id: 'G8-S-T-20',
  slotId: 'S-T-20',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Páros elemszámú adatsor mediánja',
  difficulty: 3,
  scenario: 'Egy meteorológiai naplóban nyolc tavaszi nap napi csúcshőmérsékletét (°C) rögzítették az alábbi táblázatban.',
  question: 'Mennyi a nyolc napi csúcshőmérséklet mediánja?',
  visual: {
    type: 'table',
    caption: 'Napi csúcshőmérsékletek (°C)',
    headers: ['1. nap', '2. nap', '3. nap', '4. nap', '5. nap', '6. nap', '7. nap', '8. nap'],
    rows: [
      ['14', '19', '12', '21', '16', '15', '22', '18']
    ]
  },
  options: ['16 °C', '17 °C', '17,5 °C', '18 °C'],
  answer: '17 °C',
  keywords: ['medián', 'páros elemszám', 'sorba rendezés'],
  solution: `Rendezzük az adatokat növekvő sorrendbe:

$$12,\\ 14,\\ 15,\\ \\mathbf{16},\\ \\mathbf{18},\\ 19,\\ 21,\\ 22.$$

Mivel az adatok száma páros ($8$), a medián a két középső (4. és 5.) elem számtani átlaga:

$$\\frac{16 + 18}{2} = \\mathbf{17}\\text{ °C}.$$

*Ha sorba rendezés nélkül vennénk a középső két számot ($21$ és $16$), hibásan $18{,}5$-öt kapnánk.*`
},
{
  id: 'G8-S-T-21',
  slotId: 'S-T-21',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Nyáron olvasott könyvek — pontdiagram átlaga',
  difficulty: 3,
  scenario: 'A pontdiagram azt mutatja, hány könyvet olvastak el a nyári szünetben egy 10 fős olvasókör tagjai (egy pont egy tanulót jelöl).',
  question: 'Átlagosan hány könyvet olvasott el egy szakköri tag a nyáron?',
  visual: {
    type: 'dotPlot',
    values: [1, 2, 2, 3, 3, 3, 4, 4, 6, 7],
    xMin: 1,
    xMax: 7,
    label: 'Elolvasott könyvek száma (db)'
  },
  options: ['3', '3,5', '4', '4,5'],
  answer: '3,5',
  keywords: ['pontdiagram', 'számtani átlag'],
  solution: `Olvassuk le a 10 adatot és adjuk össze őket:

$$1 + 2 \\cdot 2 + 3 \\cdot 3 + 2 \\cdot 4 + 6 + 7 = 1 + 4 + 9 + 8 + 6 + 7 = 35.$$

A 10 tanulóra jutó átlag:

$$\\frac{35}{10} = \\mathbf{3{,}5}\\text{ könyv}.$$

*A 3 a módusz és a medián értéke, nem a számtani átlag.*`
},
{
  id: 'G8-S-T-22',
  slotId: 'S-T-22',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.2',
  title: 'Nyelvtanulás — halmazok különbsége',
  difficulty: 2,
  scenario: 'Egy 64 fős nyolcadik évfolyamon az angol ($A$) és a német ($N$) nyelvet tanulók számát a Venn-diagram mutatja.',
  question: 'Hány eleme van az $A \\setminus N$ halmaznak (vagyis hányan tanulnak **csak angolul**)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Angol (A)',
        color: '#2563eb'
      },
      {
        label: 'Német (N)',
        color: '#ef4444'
      }
    ],
    regions: {
      onlyA: 26,
      both: 14,
      onlyB: 18,
      neither: 6
    },
    universe: 64
  },
  options: ['14', '18', '26', '40'],
  answer: '26',
  keywords: ['Venn-diagram', 'halmazok különbsége', 'halmazműveletek'],
  solution: `Az $A \\setminus N$ különbséghalmaz azokat az elemeket tartalmazza, amelyek benne vannak az $A$ halmazban, de **nincsenek** benne az $N$ halmazban.

A Venn-diagramról közvetlenül leolvasható: $|A \\setminus N| = \\mathbf{26}$.

*A 40 az összes angolul tanuló ($26 + 14$), a 14 a metszet ($A \\cap N$), a 18 pedig az $N \\setminus A$ különbség.*`
},
{
  id: 'G8-S-T-23',
  slotId: 'S-T-23',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Különböző számjegyekből álló kód',
  difficulty: 4,
  scenario: 'Az $1, 2, 3, 4$ számjegyek felhasználásával háromjegyű kerékpárzár-kódot készítünk úgy, hogy **minden számjegy legfeljebb egyszer** szerepelhet a kódban.',
  question: 'Hány különböző háromjegyű kód készíthető?',
  options: ['12', '24', '64', '81'],
  answer: '24',
  keywords: ['kombinatorika', 'ismétlés nélküli variáció', 'szorzási szabály'],
  solution: `A három helyi értékre egymás után választjuk ki a számjegyeket ismétlés nélkül:
- 1. helyre: $4$-féle számjegy,
- 2. helyre: a maradék $3$-féle számjegy,
- 3. helyre: a maradék $2$-féle számjegy.

$$4 \\cdot 3 \\cdot 2 = \\mathbf{24}.$$

*A 64 ($4^3$) akkor lenne helyes, ha a számjegyek ismétlődhetnének.*`
},
{
  id: 'G8-S-T-24',
  slotId: 'S-T-24',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.1',
  title: 'Valószínűség értékkészlete',
  difficulty: 1,
  scenario: 'Egy véletlen kísérlet során különböző események bekövetkezésének valószínűségét vizsgáljuk.',
  question: 'Az alábbi számok közül melyik **nem lehet** egy esemény valószínűsége?',
  options: ['0', '0,35', '1', '1,2'],
  answer: '1,2',
  keywords: ['valószínűség', 'biztos esemény', 'lehetetlen esemény'],
  solution: `Minden esemény valószínűsége $0$ és $1$ közé esik ($0 \\le P(A) \\le 1$), ahol $0$ a lehetetlen, $1$ pedig a biztos esemény valószínűsége.

Mivel $1{,}2 > 1$, a **1,2** nem lehet valószínűség.

*A 0 és az 1 határesetként megengedett (lehetetlen, illetve biztos esemény).*`
},
{
  id: 'G8-S-T-25',
  slotId: 'S-T-25',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.4',
  title: 'Dobókocka — prímszám dobása',
  difficulty: 2,
  scenario: 'Egy szabályos, hatoldalú dobókockával egyszer dobunk.',
  question: 'Mennyi a valószínűsége annak, hogy **prímszámot** dobunk?',
  options: ['1/6', '1/3', '1/2', '2/3'],
  answer: '1/2',
  keywords: ['klasszikus valószínűség', 'dobókocka', 'prímszám'],
  solution: `Az összes lehetséges dobás: $\\{1, 2, 3, 4, 5, 6\\}$ ($6$ eset).

Ezek közül a prímszámok: $2, 3, 5$ ($3$ kedvező eset — az $1$ nem prímszám!).

$$P(\\text{prímszám}) = \\frac{3}{6} = \\mathbf{\\frac{1}{2}}.$$

*A 2/3 akkor jönne ki, ha az 1-et is tévesen prímszámnak vennénk; az 1/3 pedig ha a 2-t kifelejtenénk.*`
},
{
  id: 'G8-S-T-26',
  slotId: 'S-T-26',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Állítás tagadása — kvízdöntő',
  difficulty: 2,
  scenario: 'Egy iskolai kvízverseny után a zsűri elnöke ezt mondta: **„Minden döntős legalább 18 pontot szerzett.”** Később kiderült, hogy ez az állítás **hamis**.',
  question: 'Melyik állítás az eredeti kijelentés pontos **tagadása** (vagyis biztosan igaz)?',
  options: [
    'Egyetlen döntős sem szerzett 18 pontot.',
    'Van olyan döntős, aki 18 pontnál kevesebbet szerzett.',
    'Minden döntős 18 pontnál kevesebbet szerzett.',
    'Van olyan döntős, aki pontosan 18 pontot szerzett.'
  ],
  answer: 'Van olyan döntős, aki 18 pontnál kevesebbet szerzett.',
  keywords: ['logika', 'állítás tagadása', 'kvantor'],
  solution: `A **„Minden $x$-re teljesül $P$”** alakú állítás tagadása: **„Van olyan $x$, amelyre nem teljesül $P$”**.

A „legalább $18$” ($\\ge 18$) tagadása a „$18$-nál kevesebb” ($< 18$).

Így a helyes tagadás: **„Van olyan döntős, aki 18 pontnál kevesebbet szerzett.”**

*A „Minden döntős 18 pontnál kevesebbet szerzett” túl erős: már egyetlen 18 pont alatti döntős is cáfolja az eredeti állítást.*`
},
{
  id: 'G8-S-T-27',
  slotId: 'S-T-27',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.6',
  title: 'Heti olvasási idő — hisztogram',
  difficulty: 2,
  scenario: 'Egy 8. osztályos évfolyamon felmérték, ki hány órát olvas szabadidőben egy héten. Az eredményeket a hisztogram mutatja (az intervallumok balról zártak, jobbról nyitottak, az utolsó mindkét végén zárt).',
  question: 'Hány tanuló olvas hetente **legalább 4 órát**?',
  visual: {
    type: 'histogram',
    bins: [
      {
        range: '0–2',
        count: 6,
        color: '#64748b'
      },
      {
        range: '2–4',
        count: 14,
        color: '#2563eb'
      },
      {
        range: '4–6',
        count: 9,
        color: '#16a34a'
      },
      {
        range: '6–8',
        count: 4,
        color: '#0d9488'
      }
    ],
    xLabel: 'Olvasási idő (óra/hét)',
    yLabel: 'Tanulók száma (fő)'
  },
  options: ['9 fő', '13 fő', '23 fő', '27 fő'],
  answer: '13 fő',
  keywords: ['hisztogram', 'adatleolvasás', 'intervallum'],
  solution: `A „legalább 4 óra” a **4–6** és a **6–8** órás oszlopokat jelenti együtt:

$9 + 4 = \\mathbf{13}$ fő.

*A 9 fő csak a 4–6 órás sávot számolja, a 27 fő pedig a 2 órától felfelé eső összes tanulót ($14 + 9 + 4$).*`
},
{
  id: 'G8-S-T-28',
  slotId: 'S-T-28',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Osztálykirándulás — relatív gyakoriság',
  difficulty: 3,
  scenario: 'A 8.b osztály tanulói szavaztak a tavaszi kirándulás célpontjáról. Mindenki pontosan egy helyszínre szavazott; az eredményt a gyakorisági táblázat mutatja.',
  question: 'Mennyi az **Egerre** leadott szavazatok **relatív gyakorisága** százalékban?',
  visual: {
    type: 'frequencyTable',
    caption: 'Kirándulási célpontok (szavazatok)',
    headers: ['Helyszín', 'Szavazatok (fő)'],
    rows: [
      ['Balaton', 12],
      ['Eger', 8],
      ['Pécs', 7],
      ['Sopron', 5]
    ]
  },
  options: ['8%', '20%', '25%', '32%'],
  answer: '25%',
  keywords: ['relatív gyakoriság', 'gyakorisági táblázat', 'százalék'],
  solution: `Az összes szavazat száma: $12 + 8 + 7 + 5 = 32$ fő.

Az Egerre leadott szavazatok relatív gyakorisága:
$$\\frac{8}{32} = \\frac{1}{4} = 0{,}25 = \\mathbf{25\\%}$$

*A 8% a puszta darabszámot keveri össze a százalékkal, a 32% pedig az összlétszámot.*`
},
{
  id: 'G8-S-T-29',
  slotId: 'S-T-29',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Kosárlabdacsapat pontjai — terjedelem',
  difficulty: 3,
  scenario: 'Az iskolai kosárlabdacsapat öt bajnoki mérkőzésen szerzett pontjait az oszlopdiagram mutatja.',
  question: 'Mennyi az öt mérkőzés pontszámainak **terjedelme**?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: '1. meccs',
        value: 64,
        color: '#2563eb'
      },
      {
        label: '2. meccs',
        value: 52,
        color: '#2563eb'
      },
      {
        label: '3. meccs',
        value: 78,
        color: '#16a34a'
      },
      {
        label: '4. meccs',
        value: 61,
        color: '#2563eb'
      },
      {
        label: '5. meccs',
        value: 70,
        color: '#2563eb'
      }
    ],
    xLabel: 'Mérkőzések',
    yLabel: 'Pontszám',
    yMax: 85
  },
  options: ['6 pont', '26 pont', '64 pont', '65 pont'],
  answer: '26 pont',
  keywords: ['terjedelem', 'oszlopdiagram', 'statisztika'],
  solution: `A terjedelem a legnagyobb és a legkisebb adat különbsége:

- Legnagyobb pontszám: $78$ (3. meccs)
- Legkisebb pontszám: $52$ (2. meccs)

$$\\text{Terjedelem} = 78 - 52 = \\mathbf{26}\\text{ pont}$$

*A 6 pont az utolsó és az első meccs különbsége ($70 - 64$), a 65 pont pedig a pontszámok átlaga.*`
},
{
  id: 'G8-S-T-30',
  slotId: 'S-T-30',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Iskolába járás — kördiagram',
  difficulty: 2,
  scenario: 'Egy iskola **200** felső tagozatos diákját kérdezték meg arról, hogyan járnak leggyakrabban iskolába. A megoszlást a kördiagram mutatja.',
  question: 'Hány diák jár **kerékpárral** iskolába?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Busz',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Kerékpár',
        value: 25,
        color: '#16a34a'
      },
      {
        label: 'Gyalog',
        value: 25,
        color: '#f59e0b'
      },
      {
        label: 'Autó',
        value: 15,
        color: '#ef4444'
      }
    ]
  },
  options: ['25 fő', '40 fő', '50 fő', '70 fő'],
  answer: '50 fő',
  keywords: ['kördiagram', 'százalékérték', 'adatleolvasás'],
  solution: `A kördiagramról leolvasható, hogy a kerékpárral járók aránya **25%**.

A $200$ fő $25\\%$-a:
$$200 \\cdot 0{,}25 = \\mathbf{50}\\text{ fő}$$

*A 25 fő a százalékszámot veszi létszámnak, a 70 fő a busszal járók száma ($35\\%$-a a 200-nak).*`
},
{
  id: 'G8-S-T-31',
  slotId: 'S-T-31',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.2',
  title: 'Fizikajegyek — módusz',
  difficulty: 2,
  scenario: 'A pontdiagram a 8.a osztály egyik csoportjának 15 tanulója által kapott fizikadolgozat-jegyeket mutatja.',
  question: 'Mennyi a jegyek **módusza**?',
  visual: {
    type: 'dotPlot',
    values: [1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5],
    xMin: 1,
    xMax: 5,
    label: 'Fizikadolgozat jegyei'
  },
  options: ['3', '4', '5', '6'],
  answer: '4',
  keywords: ['módusz', 'pontdiagram', 'statisztika'],
  solution: `A **módusz** a leggyakrabban előforduló adat.

A pontdiagramon a **4-es** jegy fölött van a legtöbb pont ($6$ darab), tehát a módusz: **4**.

*A 6 a leggyakoribb jegy előfordulási száma (gyakorisága), nem maga a módusz!*`
},
{
  id: 'G8-S-T-32',
  slotId: 'S-T-32',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.7',
  thinkingSub: '1.6',
  title: 'Drón útvonala — fadiagram',
  difficulty: 3,
  scenario: 'Egy programozott drón a Start pontból indul, majd az 1. és a 2. ellenőrzőponton át érkezik a célba. A lehetséges útvonalakat a fadiagram ábrázolja.',
  question: 'Hány olyan különböző útvonal van a Startból a célba, amelyik áthalad a **B** ponton?',
  visual: {
    type: 'treeDiagram',
    root: 'Start',
    levels: [
      {
        label: '1. pont',
        branches: ['A', 'B']
      },
      {
        label: '2. pont',
        branches: ['É', 'D']
      },
      {
        label: 'Cél',
        branches: ['1', '2']
      }
    ]
  },
  options: ['2', '4', '6', '8'],
  answer: '4',
  keywords: ['fadiagram', 'eseménygráf', 'utak száma'],
  solution: `A **B** pontból két ág indul a 2. szintre (É és D), és mindkettőből két-két ág a célba (1 és 2):

$$1 \\cdot 2 \\cdot 2 = \\mathbf{4}$$

A 4 útvonal: B–É–1, B–É–2, B–D–1, B–D–2.

*A 8 az összes lehetséges útvonal száma (az A-n áthaladókkal együtt).*`
},
{
  id: 'G8-S-T-33',
  slotId: 'S-T-33',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Palánták magassága — medián',
  difficulty: 3,
  scenario: 'A biológia szakkörön megmérték hat paradicsompalánta magasságát. Az adatokat a táblázat tartalmazza.',
  question: 'Mennyi a hat palánta magasságának **mediánja**?',
  visual: {
    type: 'table',
    caption: 'Palánták magassága',
    headers: ['Palánta', '1.', '2.', '3.', '4.', '5.', '6.'],
    rows: [
      ['Magasság (cm)', '24', '18', '31', '22', '28', '19']
    ]
  },
  options: ['22 cm', '23 cm', '24 cm', '26,5 cm'],
  answer: '23 cm',
  keywords: ['medián', 'páros elemszám', 'táblázat'],
  solution: `Először rendezzük növekvő sorrendbe az adatokat:
$$18,\\ 19,\\ \\mathbf{22},\\ \\mathbf{24},\\ 28,\\ 31$$

Mivel páros számú ($6$) adat van, a medián a két középső elem átlaga:
$$\\text{Medián} = \\frac{22 + 24}{2} = \\mathbf{23}\\text{ cm}$$

*A 26,5 cm akkor jönne ki, ha sorba rendezés nélkül a 3. és 4. elem (31 és 22) átlagát vennénk.*`
},
{
  id: 'G8-S-T-34',
  slotId: 'S-T-34',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.2',
  title: 'Halmazok metszete',
  difficulty: 2,
  scenario: 'Adott két számhalmaz: $A = \\{2;\\ 4;\\ 6;\\ 8;\\ 10;\\ 12\\}$ és $B = \\{3;\\ 6;\\ 9;\\ 12;\\ 15\\}$.',
  question: 'Melyik az $A \\cap B$ (metszet) halmaz?',
  options: ['{6; 12}', '{2; 3; 4; 6; 8; 9; 10; 12; 15}', '{2; 4; 8; 10}', '{3; 9; 15}'],
  answer: '{6; 12}',
  keywords: ['halmazok', 'metszet', 'halmazművelet'],
  solution: `Az $A \\cap B$ metszet a két halmaz **közös elemeit** tartalmazza.

Mindkét halmazban szerepel a $6$ és a $12$, tehát:
$$A \\cap B = \\mathbf{\\{6;\\ 12\\}}$$

*A $\\{2; 3; 4; 6; 8; 9; 10; 12; 15\\}$ az unió ($A \\cup B$), a $\\{2; 4; 8; 10\\}$ pedig az $A \\setminus B$ különbség.*`
},
{
  id: 'G8-S-T-35',
  slotId: 'S-T-35',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.2',
  title: 'Logika — megengedő VAGY',
  difficulty: 2,
  scenario: 'Tekintsük az alábbi összetett állítást egy természetes számról: **„A szám páros VAGY osztható 5-tel.”**',
  question: 'Melyik számra **HAMIS** ez az állítás?',
  options: ['14', '25', '27', '30'],
  answer: '27',
  keywords: ['logika', 'vagy kapcsolat', 'oszthatóság'],
  solution: `A megengedő **VAGY** kapcsolat akkor hamis, ha **mindkét** részállítás hamis:

- $14$: páros → **igaz**
- $25$: osztható $5$-tel → **igaz**
- $30$: páros is és osztható $5$-tel is → **igaz**
- $27$: nem páros és nem osztható $5$-tel → **hamis**

*Sokan a 30-at választják tévesen, mert a kizáró „vagy-vagy”-ra gondolnak, pedig a matematikai VAGY megengedő.*`
},
{
  id: 'G8-S-T-36',
  slotId: 'S-T-36',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.2',
  title: 'Logika — ÉS feltétel',
  difficulty: 2,
  scenario: 'Egy kalandparkban az ifjúsági kedvezmény feltétele: **„A látogató legfeljebb 14 éves ÉS van érvényes diákigazolványa.”**',
  question: 'Az alábbi négy diák közül **ki kapja meg** a kedvezményt?',
  options: [
    'Bence, aki 15 éves és van érvényes diákigazolványa.',
    'Lili, aki 14 éves és van érvényes diákigazolványa.',
    'Máté, aki 13 éves, de otthon felejtette a diákigazolványát.',
    'Nóra, aki 14 éves, de lejárt a diákigazolványa.'
  ],
  answer: 'Lili, aki 14 éves és van érvényes diákigazolványa.',
  keywords: ['logika', 'és kapcsolat', 'feltétel'],
  solution: `Az **ÉS** feltételhez mindkét résznek teljesülnie kell:
1. „legfeljebb 14 éves” $\\iff$ életkor $\\le 14$ (tehát a $14$ éves még beletartozik!),
2. van **érvényes** diákigazolványa.

Mindkét feltétel csak **Lilire** igaz.

*Bence túl idős ($15 > 14$), Máténál nincs igazolvány, Nóra igazolványa pedig nem érvényes.*`
},
{
  id: 'G8-S-T-37',
  slotId: 'S-T-37',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Szekrénykód — szorzási szabály',
  difficulty: 2,
  scenario: 'Az uszodai öltözőszekrényhez 3 karakteres kódot kell beállítani: az első helyre 4-féle betű (A, B, C, D), a második helyre 5-féle számjegy (1, 2, 3, 4, 5), a harmadik helyre 2-féle jel (*, #) választható.',
  question: 'Hány különböző szekrénykód állítható be?',
  options: ['11', '20', '32', '40'],
  answer: '40',
  keywords: ['kombinatorika', 'szorzási szabály'],
  solution: `A három választás egymástól független, ezért a lehetőségek számát összeszorozzuk:

$$4 \\cdot 5 \\cdot 2 = \\mathbf{40}$$

*A 11 az összeadás hibája ($4 + 5 + 2$), a 20 pedig csak az első két helyet szorozza össze.*`
},
{
  id: 'G8-S-T-38',
  slotId: 'S-T-38',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Diákönkormányzat — elnök és helyettes',
  difficulty: 3,
  scenario: 'A 8.c osztályból **6** tanuló jelöltette magát a diákönkormányzatba. Közülük egy **elnököt** és egy **helyettest** választanak (ugyanaz a személy nem töltheti be mindkét tisztséget).',
  question: 'Hányféleképpen választható ki az elnök és a helyettes?',
  options: ['11', '15', '30', '36'],
  answer: '30',
  keywords: ['kombinatorika', 'szorzási szabály', 'ismétlés nélküli'],
  solution: `Az elnököt $6$-féleképpen választhatjuk ki. Miután őt megválasztották, a helyettes szerepére már csak $5$ jelölt marad:

$$6 \\cdot 5 = \\mathbf{30}$$

*A 36 megengedné, hogy ugyanaz legyen az elnök és a helyettes is ($6 \\cdot 6$); a 15 akkor lenne jó, ha a két tisztség egyforma lenne (nem számítana a sorrend).*`
},
{
  id: 'G8-S-T-39',
  slotId: 'S-T-39',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.4',
  title: 'Dobókocka — klasszikus valószínűség',
  difficulty: 2,
  scenario: 'Egy szabályos, hatoldalú dobókockával (1-től 6-ig számozva) dobunk egyszer.',
  question: 'Mennyi a valószínűsége, hogy **4-nél nagyobb** számot dobunk?',
  options: ['1/6', '1/3', '1/2', '2/3'],
  answer: '1/3',
  keywords: ['valószínűség', 'dobókocka', 'klasszikus valószínűség'],
  solution: `Összes lehetséges kimenetel: $6$ (1, 2, 3, 4, 5, 6).

A **4-nél nagyobb** számok: $5$ és $6$, vagyis $2$ kedvező eset van.

$$P = \\frac{2}{6} = \\mathbf{\\frac{1}{3}}$$

*Az 1/2 akkor jönne ki, ha a 4-et is beleszámolnánk („legalább 4”), de a „4-nél nagyobb” szigorú egyenlőtlenség.*`
},
{
  id: 'G8-S-T-40',
  slotId: 'S-T-40',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.4',
  title: 'Színes golyók — valószínűség százalékban',
  difficulty: 3,
  scenario: 'Egy átlátszatlan dobozban **9 kék**, **6 piros** és **5 zöld** egyforma méretű golyó van. Csukott szemmel kihúzunk egy golyót.',
  question: 'Mennyi a valószínűsége, hogy **piros** golyót húzunk?',
  options: ['6%', '25%', '30%', '33%'],
  answer: '30%',
  keywords: ['valószínűség', 'százalék', 'klasszikus valószínűség'],
  solution: `A golyók teljes száma: $9 + 6 + 5 = 20$ darab.

A kedvező esetek száma (piros golyók): $6$.

$$P = \\frac{6}{20} = \\frac{3}{10} = 0{,}3 = \\mathbf{30\\%}$$

*A 6% a piros golyók darabszámát téveszti össze a százalékkal, a 25% a zöld golyók aránya ($5/20$).*`
},
{
  id: 'G8-S-T-41',
  slotId: 'S-T-41',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.4',
  thinkingSub: '1.1',
  title: 'Reprezentatív mintavétel — kerékpártároló',
  difficulty: 2,
  scenario: 'Egy 400 fős általános iskola vezetősége felmérést akar készíteni arról, hogy a diákok támogatják-e egy új kerékpártároló építését az udvaron.',
  question: 'Az alábbiak közül melyik **mintavételi módszer** adja a legmegbízhatóbb, legkevésbé torzított képet az iskola diákjainak véleményéről?',
  options: [
    'Csak a reggel kerékpárral érkező diákokat kérdezik meg.',
    'Az iskola minden osztályából véletlenszerűen sorsolnak 5–5 tanulót, és őket kérdezik meg.',
    'Csak a 8.a osztály tanulóit kérdezik meg.',
    'Csak az alsós osztályok tanítóit kérdezik meg.'
  ],
  answer: 'Az iskola minden osztályából véletlenszerűen sorsolnak 5–5 tanulót, és őket kérdezik meg.',
  keywords: ['statisztikai módszer', 'mintavétel', 'reprezentatív minta'],
  solution: `A megbízható (reprezentatív) mintának az **egész sokaságot** (minden évfolyamot és közlekedési szokást) arányosan kell képviselnie, véletlenszerű kiválasztással.

A minden osztályból véletlenszerűen sorsolt 5–5 tanuló ezt teljesíti.

*A kerékpárral érkezők megkérdezése erősen felfelé torzítaná a támogatottságot, egyetlen osztály vagy csak a tanítók véleménye pedig nem képviseli a teljes diákságot.*`
},
{
  id: 'G8-S-T-42',
  slotId: 'S-T-42',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Alvásidő hétköznap és hétvégén',
  difficulty: 3,
  scenario: 'A csoportosított oszlopdiagram négy nyolcadikos diák átlagos napi alvásidejét mutatja hétköznap és hétvégén.',
  question: 'Kinek a **legnagyobb a különbsége** a hétvégi és a hétköznapi alvásideje között?',
  visual: {
    type: 'groupedBar',
    categories: ['Anna', 'Bence', 'Csilla', 'Dávid'],
    series: [
      {
        name: 'Hétköznap',
        color: '#2563eb',
        values: [7, 8, 6, 8]
      },
      {
        name: 'Hétvége',
        color: '#16a34a',
        values: [9, 9, 10, 10]
      }
    ],
    yMax: 12,
    yLabel: 'Alvásidő (óra)'
  },
  options: ['Anna', 'Bence', 'Csilla', 'Dávid'],
  answer: 'Csilla',
  keywords: ['csoportosított oszlopdiagram', 'adatleolvasás', 'különbség'],
  solution: `Számoljuk ki mindenkinek a hétvégi és a hétköznapi alvásideje közötti különbséget:

- Anna: $9 - 7 = 2$ óra
- Bence: $9 - 8 = 1$ óra
- **Csilla:** $10 - 6 = \\mathbf{4}$ óra
- Dávid: $10 - 8 = 2$ óra

A legnagyobb különbség **Csillánál** van (4 óra).

*Dávid is 10 órát alszik hétvégén, de hétköznap is 8-at, így nála a különbség csak 2 óra.*`
},
{
  id: 'G8-S-T-43',
  slotId: 'S-T-43',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.6',
  title: 'Szakkörök — halmazok uniója Venn-diagramon',
  difficulty: 3,
  scenario: 'A 8.a osztály **30** tanulójának szakköri részvételét a Venn-diagram mutatja ($R$: robotika, $F$: fotó).',
  question: 'Hány tanuló jár **legalább az egyik** szakkörre ($R \\cup F$)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Robotika (R)',
        color: '#2563eb'
      },
      {
        label: 'Fotó (F)',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: 11,
      both: 5,
      onlyB: 8,
      neither: 6
    },
    universe: 30
  },
  options: ['5 fő', '19 fő', '24 fő', '29 fő'],
  answer: '24 fő',
  keywords: ['Venn-diagram', 'unió', 'halmazok'],
  solution: `Az $R \\cup F$ unióba a két körben szereplő mindhárom tartomány beletartozik:

$$11 + 5 + 8 = \\mathbf{24}\\text{ fő}$$

(Ugyanez megkapható a külső rész levonásával is: $30 - 6 = 24$ fő.)

*A 19 fő kihagyja a mindkét szakkörre járó 5 diákot ($11 + 8$), a 29 fő pedig kétszer számolja a metszetet ($16 + 13$).*`
},
{
  id: 'G8-S-T-44',
  slotId: 'S-T-44',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Kétjegyű számok a 0, 2, 5, 8 jegyekből',
  difficulty: 4,
  scenario: 'A **0, 2, 5, 8** számjegyek felhasználásával kétjegyű számokat alkotunk úgy, hogy egy számban minden számjegy **legfeljebb egyszer** szerepelhet.',
  question: 'Hány ilyen kétjegyű szám képezhető?',
  options: ['6', '9', '12', '16'],
  answer: '9',
  keywords: ['kombinatorika', 'kétjegyű számok', 'nulla kizárása'],
  solution: `A kétjegyű szám **első (tízes) számjegye nem lehet 0**, ezért ide $3$-féle jegy választható (2, 5 vagy 8).

A **második (egyes) számjegy** már lehet $0$ is, de nem egyezhet meg az elsővel, így a maradék $3$ jegyből választhatunk:

$$3 \\cdot 3 = \\mathbf{9}$$

*A 12 a $4 \\cdot 3$ szorzatból adódik, amely a 0-val kezdődő (valójában egyjegyű) számokat is beleszámolja; a 16 pedig az ismétlést is megengedné.*`
},
{
  id: 'G8-S-T-45',
  slotId: 'S-T-45',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Igazságérték — matematikai állítások',
  difficulty: 1,
  scenario: 'Olvasd el figyelmesen az alábbi négy matematikai állítást!',
  question: 'Melyik állítás **HAMIS**?',
  options: [
    'Minden négyzet téglalap.',
    'Van olyan prímszám, amelyik páros.',
    'Minden páros szám osztható 4-gyel.',
    'A 0 egész szám.'
  ],
  answer: 'Minden páros szám osztható 4-gyel.',
  keywords: ['logika', 'igazságérték', 'ellenpélda'],
  solution: `Ellenőrizzük az állításokat egyenként:

- „Minden négyzet téglalap.” — **igaz** (a négyzet derékszögű négyszög).
- „Van olyan prímszám, amelyik páros.” — **igaz** (a $2$ páros prímszám).
- **„Minden páros szám osztható 4-gyel.”** — **hamis**, ellenpélda például a $6$ vagy a $10$.
- „A 0 egész szám.” — **igaz**.

*Általános („minden…”) állítás cáfolatához egyetlen ellenpélda is elegendő.*`
},
{
  id: 'G8-S-T-46',
  slotId: 'S-T-46',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.7',
  thinkingSub: '1.6',
  title: 'Uzsonnacsomag — fadiagram',
  difficulty: 2,
  scenario: 'Az iskolai büfében egy uzsonnacsomag egy szendvicsből és egy italból áll. A választható összeállításokat a fadiagram mutatja.',
  question: 'Hány különböző uzsonnacsomag állítható össze a fadiagram alapján?',
  visual: {
    type: 'treeDiagram',
    root: 'Menü',
    levels: [
      {
        label: 'Szendvics',
        branches: ['Sajtos', 'Sonkás']
      },
      {
        label: 'Ital',
        branches: ['Tea', 'Víz', 'Almalé']
      }
    ]
  },
  options: ['5', '6', '8', '9'],
  answer: '6',
  keywords: ['fadiagram', 'kombinatorika', 'összeszámlálás'],
  solution: `A fadiagram alsó szintjén lévő végpontok (levelek) száma adja a lehetőségek számát:

$2$ szendvics $\\times\\ 3$ ital $= 2 \\cdot 3 = \\mathbf{6}$ különböző uzsonnacsomag.

*Az 5 az összeadás téves eredménye ($2 + 3$).*`
},
{
  id: 'G8-S-T-47',
  slotId: 'S-T-47',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.4',
  title: 'Könyvtári kölcsönzés — körcikk szöge',
  difficulty: 4,
  scenario: 'Az iskolai könyvtár egy havi kölcsönzéseinek műfaj szerinti megoszlását mutatja a kördiagram.',
  question: 'Hány fokos a **Sci-fi** műfajhoz tartozó körcikk középponti szöge?',
  visual: {
    type: 'pieChart',
    slices: [
      {
        label: 'Kaland',
        value: 40,
        color: '#2563eb'
      },
      {
        label: 'Sci-fi',
        value: 25,
        color: '#16a34a'
      },
      {
        label: 'Történelem',
        value: 20,
        color: '#f59e0b'
      },
      {
        label: 'Ismeretterj.',
        value: 15,
        color: '#8b5cf6'
      }
    ]
  },
  options: ['25°', '72°', '90°', '144°'],
  answer: '90°',
  keywords: ['kördiagram', 'középponti szög', 'százalék'],
  solution: `A teljes kör középponti szöge $360^\\circ$. A Sci-fi aránya a diagramról leolvasva **25%** (vagyis $\\frac{1}{4}$).

$$360^\\circ \\cdot 0{,}25 = \\mathbf{90^\\circ}$$

*A 25° a százalékszámot veszi foknak; a 72° a 20%-os Történelem, a 144° pedig a 40%-os Kaland körcikk szöge.*`
},
{
  id: 'G8-S-T-48',
  slotId: 'S-T-48',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Célba dobás — átlag gyakorisági táblázatból',
  difficulty: 4,
  scenario: 'A sportnapon **20** tanuló négy-négy kísérlettel dobott célba. Az elért találatok számát a gyakorisági táblázat foglalja össze.',
  question: 'Mennyi a 20 tanuló találatainak **átlaga**?',
  visual: {
    type: 'frequencyTable',
    caption: 'Célba dobás eredményei',
    headers: ['Találatok száma', 'Tanulók száma (fő)'],
    rows: [
      ['0 találat', 1],
      ['1 találat', 4],
      ['2 találat', 7],
      ['3 találat', 6],
      ['4 találat', 2]
    ]
  },
  options: ['2', '2,2', '2,5', '4'],
  answer: '2,2',
  keywords: ['átlag', 'gyakorisági táblázat', 'súlyozott átlag'],
  solution: `Számoljuk össze az összes találatot (minden értéket szorozva a gyakoriságával):

$$0 \\cdot 1 + 1 \\cdot 4 + 2 \\cdot 7 + 3 \\cdot 6 + 4 \\cdot 2 = 0 + 4 + 14 + 18 + 8 = 44$$

Osztva a tanulók számával ($20$):
$$\\text{Átlag} = \\frac{44}{20} = \\mathbf{2{,}2}$$

*A 2 csak a lehetséges találatszámok (0, 1, 2, 3, 4) egyszerű átlaga a gyakoriságok figyelembevétele nélkül; a 4 a gyakoriságok átlaga ($20 : 5$).*`
},
{
  id: 'G8-S-T-49',
  slotId: 'S-T-49',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.1',
  title: 'Koronghúzás — lehetetlen esemény',
  difficulty: 1,
  scenario: 'Egy vászonzsákban **4 kék** és **6 sárga** korong van, más színű korong nincs benne. Csukott szemmel kihúzunk egy korongot.',
  question: 'Mennyi a valószínűsége annak, hogy **piros** korongot húzunk?',
  options: ['0', '1/10', '1/2', '1'],
  answer: '0',
  keywords: ['valószínűség', 'lehetetlen esemény'],
  solution: `Mivel a zsákban egyetlen piros korong sincs ($0$ kedvező eset), a piros korong kihúzása **lehetetlen esemény**.

A lehetetlen esemény valószínűsége:
$$P = \\frac{0}{10} = \\mathbf{0}$$

*Az 1 a biztos esemény valószínűsége (pl. hogy kék vagy sárga korongot húzunk).*`
},
{
  id: 'G8-S-T-50',
  slotId: 'S-T-50',
  grade: 8,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Havi csapadék — vonaldiagram',
  difficulty: 3,
  scenario: 'A vonaldiagram egy meteorológiai állomáson mért havi csapadékmennyiséget mutatja májustól októberig (mm-ben).',
  question: 'Melyik két egymást követő hónap között volt a **legnagyobb csökkenés** a csapadékmennyiségben?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Csapadék',
        color: '#2563eb',
        points: [
          {
            x: 'Máj',
            y: 65
          },
          {
            x: 'Jún',
            y: 80
          },
          {
            x: 'Júl',
            y: 55
          },
          {
            x: 'Aug',
            y: 45
          },
          {
            x: 'Szept',
            y: 60
          },
          {
            x: 'Okt',
            y: 55
          }
        ]
      }
    ],
    xLabel: 'Hónap',
    yLabel: 'Csapadék (mm)',
    yMin: 0,
    yMax: 90
  },
  options: [
    'Május és június között',
    'Június és július között',
    'Július és augusztus között',
    'Szeptember és október között'
  ],
  answer: 'Június és július között',
  keywords: ['vonaldiagram', 'adatleolvasás', 'csökkenés'],
  solution: `Vizsgáljuk meg a csökkenő szakaszokat két egymást követő hónap között:

- **Június → július:** $80 - 55 = \\mathbf{25}$ mm csökkenés
- Július → augusztus: $55 - 45 = 10$ mm csökkenés
- Szeptember → október: $60 - 55 = 5$ mm csökkenés

(Május–június és augusztus–szeptember között növekedés volt.)

A legnagyobb csökkenés tehát **június és július között** történt.

*A május–június szakasz is meredek, de ott növekedett ($+15$ mm), nem csökkent a csapadék.*`
}
];
