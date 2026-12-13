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
}
];
