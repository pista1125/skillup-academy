// GENERÁLT FÁJL — ne szerkeszd kézzel! Forrás: tasks/<cella>/*.js (levels[4]).
// Újragenerálás: node src/components/math/competency-matrix/consolidate_local.mjs
export const COMPETENCY_TASKS: any[] = [
{
  id: 'G4-A-A-01',
  slotId: 'A-A-01',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Virágágyás a négyzethálón',
  difficulty: 3,
  scenario: 'Panni négyzethálós lapra rajzolta le a kert új virágágyását. Egy kis négyzet a valóságban **1 m²**.',
  question: 'Mekkora a virágágyás **területe**?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7, 1],
          [7, 3],
          [4, 3],
          [4, 5],
          [1, 5]
        ],
        fill: '#bbf7d0',
        stroke: '#166534'
      }
    ]
  },
  options: ['14 m²', '16 m²', '18 m²', '20 m²'],
  answer: '18 m²',
  keywords: ['terület', 'lefedés', 'négyzetháló'],
  solution: `Bontsuk két téglalapra a virágágyást!

- alsó rész: 6 négyzet hosszú, 2 sor → 6 · 2 = 12 négyzet
- felső rész: 3 négyzet hosszú, 2 sor → 3 · 2 = 6 négyzet

Összesen 12 + 6 = **18 négyzet**, vagyis **18 m²**.

*Vigyázz: a 20 a körülötte futó vonal hossza (kerület), nem a terület!*`
},
{
  id: 'G4-A-A-02',
  slotId: 'A-A-02',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.1',
  title: 'Jelzőszámok a térképen',
  difficulty: 3,
  scenario: 'A rácsos térképen egy pont helyét két jelzőszámmal adjuk meg. Az **első** jelzőszám azt mondja meg, hányat lépünk **jobbra**, a **második**, hogy hányat **felfelé** a bal alsó saroktól. Például az (1; 4) pont: 1 jobbra, 4 felfelé.',
  question: 'Melyik pont helye **(3; 2)**?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: 2,
        y: 3
      },
      {
        label: 'B',
        x: 3,
        y: 2
      },
      {
        label: 'C',
        x: 3,
        y: 4
      },
      {
        label: 'D',
        x: 4,
        y: 3
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['helymeghatározás', 'jelzőszám', 'rács'],
  solution: `Az első jelzőszám 3: **3 lépés jobbra**. A második jelzőszám 2: **2 lépés felfelé**.

Ott a **B** pont van.

*Az A pont a (2; 3) — ott a két szám helyet cserélt.*`
},
{
  id: 'G4-A-A-03',
  slotId: 'A-A-03',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.3',
  title: 'Dobókockák dobozban',
  difficulty: 4,
  scenario: 'Egy doboz belseje **4 cm** hosszú, **3 cm** széles és **2 cm** magas. Bele akarunk pakolni minél több **1 cm élű** kis kockát.',
  question: 'Hány kis kocka fér a dobozba?',
  visual: {
    type: 'box3d',
    box: {
      l: 4,
      w: 3,
      h: 2
    },
    cubeEdge: 1,
    unit: 'cm'
  },
  options: ['9', '12', '20', '24'],
  answer: '24',
  keywords: ['egységkocka', 'térfogat', 'rétegek'],
  solution: `Az alján egy rétegben hosszában 4, szélességében 3 kocka fér el:
4 · 3 = **12 kocka** egy rétegben.

Magasságban 2 réteg fér el: 12 · 2 = **24 kocka**.`
},
{
  id: 'G4-A-A-04',
  slotId: 'A-A-04',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Fél ház tükrözése',
  difficulty: 4,
  scenario: 'Dani egy ház felét rajzolta le a négyzethálóra. A piros szaggatott vonal a tükörtengely: a ház másik fele ennek a tükörképe lesz.',
  question: 'Hány kis négyzetből fog állni a **teljes** ház?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [4, 1],
          [1, 1],
          [1, 3],
          [2, 3],
          [2, 4],
          [4, 4]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'line',
        from: [4, 0],
        to: [4, 5],
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['8', '12', '16', '18'],
  answer: '16',
  keywords: ['tengelyes tükrözés', 'szimmetria', 'terület'],
  solution: `A megrajzolt fél ház: alul 3 · 2 = 6 négyzet, felül 2 · 1 = 2 négyzet, összesen **8 négyzet**.

A tükörkép ugyanakkora, mint az eredeti, ezért a másik fél is 8 négyzet.

A teljes ház: 8 + 8 = **16 négyzet**.`
},
{
  id: 'G4-A-A-05',
  slotId: 'A-A-05',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Kerítés a veteményes körül',
  difficulty: 3,
  scenario: 'Nagypapa téglalap alakú veteményese **8 m** hosszú és **5 m** széles. Körbekeríti, de **1 m** széles kaput hagy, oda nem kell kerítés.',
  question: 'Hány méter kerítésre van szüksége?',
  visual: {
    type: 'rectangle',
    widthM: 8,
    heightM: 5,
    label: 'veteményes',
    fill: '#dcfce7'
  },
  options: ['24 m', '25 m', '26 m', '40 m'],
  answer: '25 m',
  keywords: ['kerület', 'téglalap'],
  solution: `A téglalap kerülete: 8 + 5 + 8 + 5 = **26 m**.

A kapu helyére nem kell kerítés: 26 − 1 = **25 m**.

*A 40 a veteményes területe (8 · 5 = 40 m²) — az most nem kell.*`
},
{
  id: 'G4-A-A-06',
  slotId: 'A-A-06',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Falfestés ajtóval',
  difficulty: 4,
  scenario: 'A kamra egyik fala **5 m** széles és **3 m** magas. A falban van egy ajtó, amely **1 m** széles és **2 m** magas. Az ajtót nem festik be.',
  question: 'Hány **négyzetméter** falat kell befesteni?',
  visual: {
    type: 'figure',
    width: 5,
    height: 3,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [5, 0],
          [5, 3],
          [0, 3]
        ],
        fill: '#fef9c3',
        stroke: '#854d0e'
      },
      {
        kind: 'polygon',
        points: [
          [3, 0],
          [4, 0],
          [4, 2],
          [3, 2]
        ],
        fill: '#a16207',
        stroke: '#713f12',
        label: 'ajtó'
      },
      {
        kind: 'dim',
        from: [0, 3],
        to: [5, 3],
        text: '5 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [0, 0],
        to: [0, 3],
        text: '3 m',
        offset: 0.6
      }
    ]
  },
  options: ['13 m²', '15 m²', '16 m²', '17 m²'],
  answer: '13 m²',
  keywords: ['terület', 'téglalap', 'kivonás'],
  solution: `Az egész fal: 5 · 3 = **15 m²** (15 kis négyzet).

Az ajtó: 1 · 2 = **2 m²**.

Befestendő: 15 − 2 = **13 m²**.`
},
{
  id: 'G4-A-A-07',
  slotId: 'A-A-07',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.3',
  title: 'Hajóval a kincsig',
  difficulty: 3,
  scenario: 'A kalózok hajója (H) a térképen a piros pontnál áll. A kincs a **K** szigeten van, pontosan **keletre** a hajótól.',
  question: 'Hány rácsnyit kell a hajónak **kelet felé** haladnia, hogy a kincses szigethez érjen?',
  visual: {
    type: 'treasureMap',
    gridW: 10,
    gridH: 7,
    start: {
      label: 'H',
      x: 2,
      y: 3
    },
    islands: [
      {
        label: 'K',
        x: 8,
        y: 3
      },
      {
        label: 'S',
        x: 5,
        y: 6
      }
    ]
  },
  options: ['5', '6', '7', '8'],
  answer: '6',
  keywords: ['égtájak', 'térkép', 'rács'],
  solution: `A térképen a kelet jobbra van (a jobb felső sarokban lévő iránytű szerint).

A hajó a 2. rácsvonalon, a K sziget a 8. rácsvonalon van ugyanabban a sorban.

8 − 2 = **6 rácsnyi** utat kell megtenni.`
},
{
  id: 'G4-A-A-08',
  slotId: 'A-A-08',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.1',
  thinkingSub: '2.3',
  title: 'Kockatorony',
  difficulty: 4,
  scenario: 'Lili egyforma kockákból építményt rakott az asztalra. Ahol egy kocka áll, alatta mindig van egy másik kocka vagy az asztal.',
  question: 'Hány kockából építette Lili az építményt?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 1, 1],
      [1, 1, 0]
    ]
  },
  options: ['5', '6', '7', '8'],
  answer: '6',
  keywords: ['test', 'egységkocka', 'számlálás'],
  solution: `Számoljuk oszloponként!

- hátsó sor: 2 + 1 + 1 = 4 kocka (a bal hátsó oszlop 2 kocka magas)
- első sor: 1 + 1 = 2 kocka

Összesen 4 + 2 = **6 kocka**.

*A bal hátsó oszlop alsó kockáját nem látjuk teljesen, de ott kell lennie, különben a felső kocka nem állna meg.*`
},
{
  id: 'G4-A-A-09',
  slotId: 'A-A-09',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'Szimmetrikus betű',
  difficulty: 2,
  scenario: 'Ha egy betűt függőlegesen félbehajtunk, és a két fele pontosan fedi egymást, akkor van **függőleges szimmetriatengelye**.',
  question: 'Melyik betűnek van függőleges szimmetriatengelye?',
  visual: {
    type: 'figure',
    width: 8,
    height: 2.4,
    shapes: [
      {
        kind: 'text',
        at: [1, 1],
        text: 'F',
        size: 44
      },
      {
        kind: 'text',
        at: [3, 1],
        text: 'M',
        size: 44
      },
      {
        kind: 'text',
        at: [5, 1],
        text: 'R',
        size: 44
      },
      {
        kind: 'text',
        at: [7, 1],
        text: 'G',
        size: 44
      }
    ]
  },
  options: ['F', 'M', 'R', 'G'],
  answer: 'M',
  keywords: ['szimmetria', 'tengely', 'betűk'],
  solution: `Az **M** betű bal és jobb fele egymás tükörképe: középen függőlegesen félbehajtva fedik egymást.

Az F, az R és a G jobb oldala más, mint a bal, ezért nincs függőleges tengelyük.`
},
{
  id: 'G4-A-A-10',
  slotId: 'A-A-10',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Csempézés félúton',
  difficulty: 4,
  scenario: 'A fürdőszoba falát egyforma, négyzet alakú csempékkel burkolják. A falra **6** csempe fér egy sorban, és **4** sor kell. A színes rész már kész.',
  question: 'Hány csempe **hiányzik** még?',
  visual: {
    type: 'figure',
    width: 6,
    height: 4,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [6, 0],
          [6, 2],
          [2, 2],
          [2, 3],
          [0, 3]
        ],
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [6, 0],
          [6, 4],
          [0, 4]
        ],
        fill: 'none',
        stroke: '#334155'
      }
    ]
  },
  options: ['8', '10', '12', '14'],
  answer: '10',
  keywords: ['lefedés', 'terület', 'csempe'],
  solution: `Az egész fal: 6 · 4 = **24 csempe**.

Kész: az alsó két sor 6 · 2 = 12, a harmadik sorban még 2, vagyis 12 + 2 = **14 csempe**.

Hiányzik: 24 − 14 = **10 csempe**.`
},
{
  id: 'G4-A-A-11',
  slotId: 'A-A-11',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.2',
  thinkingSub: '2.3',
  title: 'Doboz három kockának',
  difficulty: 4,
  scenario: 'Három egyforma, **2 cm** élű kockát egymás mellé, egy sorba teszünk. Olyan téglatest alakú dobozt keresünk, amelybe így, egy sorban éppen belefér a három kocka.',
  question: 'Mekkora a **legkisebb** ilyen doboz?',
  visual: {
    type: 'cubeStack',
    heights: [
      [1, 1, 1]
    ],
    front: false
  },
  options: ['2 cm × 2 cm × 2 cm', '3 cm × 1 cm × 1 cm', '6 cm × 2 cm × 2 cm', '6 cm × 6 cm × 2 cm'],
  answer: '6 cm × 2 cm × 2 cm',
  keywords: ['befoglaló test', 'téglatest', 'kocka'],
  solution: `A három kocka egymás mellett: hosszúság 2 + 2 + 2 = **6 cm**.

Szélessége és magassága ugyanaz, mint egy kockáé: **2 cm** és **2 cm**.

A legkisebb doboz: **6 cm × 2 cm × 2 cm**.`
},
{
  id: 'G4-A-A-12',
  slotId: 'A-A-12',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.2',
  title: 'Háromszögek egy háromszögben',
  difficulty: 5,
  scenario: 'Egy nagy háromszög csúcsából két egyenes szakaszt húztunk le az alsó oldalra.',
  question: 'Hány **háromszög** látható összesen az ábrán?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.5],
          [7, 0.5],
          [4, 4.5]
        ],
        fill: '#e0e7ff',
        stroke: '#3730a3'
      },
      {
        kind: 'line',
        from: [4, 4.5],
        to: [3, 0.5],
        color: '#3730a3'
      },
      {
        kind: 'line',
        from: [4, 4.5],
        to: [5, 0.5],
        color: '#3730a3'
      }
    ]
  },
  options: ['3', '4', '5', '6'],
  answer: '6',
  keywords: ['háromszög', 'számlálás', 'rendszerezés'],
  solution: `Számoljunk rendszeresen!

- **1 részből** álló háromszög: 3 db (bal, közép, jobb)
- **2 részből** álló: 2 db (bal + közép, közép + jobb)
- **3 részből** álló: 1 db (az egész nagy háromszög)

Összesen 3 + 2 + 1 = **6 háromszög**.`
},
{
  id: 'G4-A-A-13',
  slotId: 'A-A-13',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.2',
  title: 'Négyzet alakú zsebkendő',
  difficulty: 3,
  scenario: 'Egy négyzet alakú zsebkendőt úgy szeretnénk egyetlen egyenes mentén félbehajtani, hogy a két fele pontosan fedje egymást.',
  question: 'Hány ilyen hajtásvonal (szimmetriatengely) van?',
  visual: {
    type: 'figure',
    width: 5,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.5],
          [4.5, 0.5],
          [4.5, 4.5],
          [0.5, 4.5]
        ],
        fill: '#fce7f3',
        stroke: '#9d174d'
      }
    ]
  },
  options: ['1', '2', '4', '8'],
  answer: '4',
  keywords: ['szimmetriatengely', 'négyzet'],
  solution: `A négyzetet félbehajthatjuk:

- függőlegesen (1),
- vízszintesen (2),
- az egyik átló mentén (3),
- a másik átló mentén (4).

Összesen **4** szimmetriatengelye van.`
},
{
  id: 'G4-A-A-14',
  slotId: 'A-A-14',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'Biciklitúra a rácson',
  difficulty: 4,
  scenario: 'Bence a rácsos térképen az **S** ponttól indult, és a kék útvonalon a **C** pontig tekert. Egy rácsnyi út egy egységnyi.',
  question: 'Hány egységnyi utat tett meg összesen?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'line',
        from: [1, 1],
        to: [1, 4],
        color: '#2563eb',
        width: 3
      },
      {
        kind: 'line',
        from: [1, 4],
        to: [5, 4],
        color: '#2563eb',
        width: 3
      },
      {
        kind: 'line',
        from: [5, 4],
        to: [5, 2],
        color: '#2563eb',
        width: 3,
        arrow: true
      },
      {
        kind: 'point',
        at: [1, 1],
        label: 'S'
      },
      {
        kind: 'point',
        at: [5, 2],
        label: 'C',
        color: '#16a34a'
      }
    ]
  },
  options: ['6', '7', '9', '10'],
  answer: '9',
  keywords: ['útvonal', 'rács', 'hosszúság'],
  solution: `Szakaszonként:

- felfelé: 3 egység,
- jobbra: 4 egység,
- lefelé: 2 egység.

Összesen 3 + 4 + 2 = **9 egység**.

*A 6 egység az S és C közti legrövidebb út lenne, de Bence nem azon ment.*`
},
{
  id: 'G4-A-A-15',
  slotId: 'A-A-15',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Parketta a gyerekszobában',
  difficulty: 4,
  scenario: 'A gyerekszoba téglalap alakú: **4 m** hosszú és **3 m** széles. A parkettalapok olyan méretűek, hogy **1 m²** lefedéséhez **2** lap kell.',
  question: 'Hány parkettalap kell a teljes padlóhoz?',
  visual: {
    type: 'rectangle',
    widthM: 4,
    heightM: 3,
    label: 'gyerekszoba',
    fill: '#fde68a'
  },
  options: ['12', '14', '24', '28'],
  answer: '24',
  keywords: ['terület', 'lefedés'],
  solution: `A padló területe: 4 · 3 = **12 m²**.

Minden négyzetméterhez 2 lap kell: 12 · 2 = **24 lap**.

*A 14 a szoba kerülete lenne (4 + 3 + 4 + 3), az nem segít.*`
},
{
  id: 'G4-A-A-16',
  slotId: 'A-A-16',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.3',
  title: 'Hány liter fér az akváriumba?',
  difficulty: 4,
  scenario: 'Egy **1 dm** élű kockába pontosan **1 liter** víz fér. Az akvárium belseje **5 dm** hosszú, **3 dm** széles és **2 dm** magas.',
  question: 'Hány liter víz fér a tele akváriumba?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 3,
      h: 2
    },
    cubeEdge: 1,
    unit: 'dm'
  },
  options: ['10 liter', '15 liter', '30 liter', '60 liter'],
  answer: '30 liter',
  keywords: ['térfogat', 'liter', 'egységkocka'],
  solution: `Gondolj 1 dm élű kockákra!

Az alján egy rétegben 5 · 3 = **15 kocka** fér el. Két réteg fér egymásra: 15 · 2 = **30 kocka**.

Mindegyik 1 liter, tehát **30 liter** víz fér bele.`
},
{
  id: 'G4-A-A-17',
  slotId: 'A-A-17',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'Számjegyek tükörben',
  difficulty: 3,
  scenario: 'Az alábbi számjegyeket **függőleges** tengelyre tükrözzük (mintha tükör elé tartanánk őket).',
  question: 'Melyik számjegy tükörképe **más**, mint az eredeti?',
  visual: {
    type: 'figure',
    width: 6,
    height: 2.4,
    shapes: [
      {
        kind: 'text',
        at: [1, 1],
        text: '0',
        size: 44
      },
      {
        kind: 'text',
        at: [3, 1],
        text: '8',
        size: 44
      },
      {
        kind: 'text',
        at: [5, 1],
        text: '3',
        size: 44
      }
    ]
  },
  options: ['0', '8', '3', 'Mindegyik ugyanolyan marad.'],
  answer: '3',
  keywords: ['tükrözés', 'szimmetria'],
  solution: `A **0** és a **8** bal és jobb oldala egyforma, ezért a tükörképük ugyanolyan.

A **3** minden íve jobbra domborodik; tükörben balra fordul, így a tükörképe más. (A 3-nak csak **vízszintes** szimmetriatengelye van.)`
},
{
  id: 'G4-A-A-18',
  slotId: 'A-A-18',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.1',
  thinkingSub: '2.3',
  title: 'Derékszögek a ház rajzán',
  difficulty: 4,
  scenario: 'Zsófi egy ház körvonalát rajzolta meg: egy téglalap alakú fal fölé háromszög alakú tetőt tett (a fal és a tető közti vonalat már kiradírozta).',
  question: 'Hány **derékszög** van a ház körvonalában (az ötszög csúcsainál)?',
  visual: {
    type: 'figure',
    width: 8,
    height: 7,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7, 1],
          [7, 4],
          [4, 6.5],
          [1, 4]
        ],
        fill: '#fee2e2',
        stroke: '#991b1b'
      }
    ]
  },
  options: ['2', '3', '4', '5'],
  answer: '2',
  keywords: ['derékszög', 'sokszög', 'szög'],
  solution: `Nézzük végig az öt csúcsot!

- a két alsó sarok: **derékszög** (a fal függőleges, a talaj vízszintes),
- a fal tetején lévő két sarok: itt a fal és a ferde tető találkozik — ez **nagyobb** a derékszögnél (tompaszög),
- a tető csúcsa: ez is **tompaszög**, mert a tető lapos.

Derékszög tehát **2** van.`
},
{
  id: 'G4-A-A-19',
  slotId: 'A-A-19',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.1',
  thinkingSub: '2.4',
  title: 'Mit látunk elölről?',
  difficulty: 5,
  scenario: 'Márk kockákból építményt rakott. Elölről nézve (a nyíl irányából) minden oszlopnak csak a legmagasabb részét látjuk.',
  question: 'Hány kis négyzetet látunk, ha az építményt **elölről** nézzük?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 1],
      [1, 3]
    ]
  },
  options: ['4', '5', '6', '7'],
  answer: '5',
  keywords: ['nézet', 'test ábrázolása', 'kocka'],
  solution: `Elölről nézve a bal és a jobb oszlopsort látjuk, a magasabbik takarja a mögötte lévőt.

- bal oldalon: hátul 2, elöl 1 kocka magas → **2** négyzet látszik,
- jobb oldalon: hátul 1, elöl 3 kocka magas → **3** négyzet látszik.

Összesen 2 + 3 = **5 négyzet**.

*A 7 az összes kocka száma — de ezek közül néhány takarásban van.*`
},
{
  id: 'G4-A-A-20',
  slotId: 'A-A-20',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Melyik kert kerítése a legrövidebb?',
  difficulty: 5,
  scenario: 'Három téglalap alakú kertet terveztek. Mindhárom pontosan **12** kis négyzetből áll (egy kis négyzet oldala 1 m).',
  question: 'Melyik kert körbekerítéséhez kell a **legrövidebb** kerítés?',
  visual: {
    type: 'figure',
    width: 13,
    height: 9,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 7],
          [12, 7],
          [12, 8],
          [0, 8]
        ],
        fill: '#bfdbfe',
        label: 'A'
      },
      {
        kind: 'polygon',
        points: [
          [0, 3],
          [6, 3],
          [6, 5],
          [0, 5]
        ],
        fill: '#bbf7d0',
        label: 'B'
      },
      {
        kind: 'polygon',
        points: [
          [8, 0],
          [12, 0],
          [12, 3],
          [8, 3]
        ],
        fill: '#fde68a',
        label: 'C'
      }
    ]
  },
  options: ['A kerté', 'B kerté', 'C kerté', 'Mindhárom kerítés ugyanolyan hosszú.'],
  answer: 'C kerté',
  keywords: ['kerület', 'terület', 'összehasonlítás'],
  solution: `Ugyanakkora a terület, de a kerület különböző lehet!

- **A**: 12 m × 1 m → 12 + 1 + 12 + 1 = **26 m**
- **B**: 6 m × 2 m → 6 + 2 + 6 + 2 = **16 m**
- **C**: 4 m × 3 m → 4 + 3 + 4 + 3 = **14 m**

A **C** kert kerítése a legrövidebb. (Minél „zömökebb” a téglalap, annál rövidebb a kerítése.)`
},
{
  id: 'G4-A-A-21',
  slotId: 'A-A-21',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.1',
  title: 'Melyik szigetre ér?',
  difficulty: 3,
  scenario: 'A csónak a piros **S** pontból indul. Először **3** rácsnyit megy **északra**, aztán **2** rácsnyit **keletre**.',
  question: 'Melyik szigethez érkezik?',
  visual: {
    type: 'treasureMap',
    gridW: 8,
    gridH: 6,
    start: {
      label: 'S',
      x: 1,
      y: 1
    },
    islands: [
      {
        label: 'A',
        x: 3,
        y: 4
      },
      {
        label: 'B',
        x: 4,
        y: 3
      },
      {
        label: 'C',
        x: 1,
        y: 4
      }
    ]
  },
  options: ['Az A szigethez', 'A B szigethez', 'A C szigethez', 'Egyik szigethez sem'],
  answer: 'Az A szigethez',
  keywords: ['égtájak', 'útvonal', 'térkép'],
  solution: `Az iránytű szerint az észak felfelé, a kelet jobbra van.

- 3 rácsnyit északra: az S-ből felfelé 3-at lépünk,
- majd 2-t keletre: jobbra 2-t lépünk.

Ott az **A** sziget van.

*A B szigethez az vezetne, ha 2-t mennénk északra és 3-at keletre.*`
},
{
  id: 'G4-A-A-22',
  slotId: 'A-A-22',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'A ház homlokzata',
  difficulty: 6,
  scenario: 'Egy kerti ház elejét (homlokzatát) négyzethálóra rajzoltuk. Egy kis négyzet **1 m²**. A tető ferde vonalai átlósan vágják ketté a kis négyzeteket.',
  question: 'Mekkora a homlokzat **területe**?',
  visual: {
    type: 'figure',
    width: 6,
    height: 8,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [5, 1],
          [5, 5],
          [3, 7],
          [1, 5]
        ],
        fill: '#fed7aa',
        stroke: '#9a3412'
      }
    ]
  },
  options: ['18 m²', '20 m²', '22 m²', '24 m²'],
  answer: '20 m²',
  keywords: ['terület', 'átdarabolás', 'fél négyzet'],
  solution: `**A fal:** 4 · 4 = **16 m²**.

**A tető:** egy 4 m széles, 2 m magas téglalapnak (4 · 2 = 8 négyzet) éppen a **fele**, mert a ferde vonalak a kis négyzeteket átlósan felezik. A két „levágott” sarok összeillesztve kiadja a hiányzó felet.
8 : 2 = **4 m²**.

**Összesen:** 16 + 4 = **20 m²**.`
},
{
  id: 'G4-A-A-23',
  slotId: 'A-A-23',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Háromszög alakú ágyás',
  difficulty: 5,
  scenario: 'A kert sarkában egy háromszög alakú virágágyás van. Egy kis négyzet **1 m²**.',
  question: 'Mekkora a virágágyás **területe**?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7, 1],
          [1, 5]
        ],
        fill: '#bbf7d0',
        stroke: '#166534'
      },
      {
        kind: 'rightAngle',
        at: [1, 1],
        d1: [1, 0],
        d2: [0, 1]
      }
    ]
  },
  options: ['10 m²', '12 m²', '20 m²', '24 m²'],
  answer: '12 m²',
  keywords: ['terület', 'háromszög', 'téglalap fele'],
  solution: `Egészítsük ki a háromszöget téglalappá! A téglalap 6 m hosszú és 4 m magas:
6 · 4 = **24 m²**.

Az átló a téglalapot két egyforma háromszögre vágja, ezért a virágágyás a fele:
24 : 2 = **12 m²**.`
},
{
  id: 'G4-A-A-24',
  slotId: 'A-A-24',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.3',
  title: 'Negyed fordulat jobbra',
  difficulty: 2,
  scenario: 'Dóri a kilátóban **észak** felé néz. Ezután negyed fordulatot tesz **jobbra**.',
  question: 'Merre néz most Dóri?',
  visual: {
    type: 'compass',
    points: []
  },
  options: ['Észak', 'Kelet', 'Dél', 'Nyugat'],
  answer: 'Kelet',
  keywords: ['égtájak', 'fordulat'],
  solution: `Ha észak felé nézünk, a jobb kezünk **kelet** felé mutat.

Negyed fordulat jobbra: É → **K**.`
},
{
  id: 'G4-A-A-25',
  slotId: 'A-A-25',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'A legrövidebb út a rácson',
  difficulty: 4,
  scenario: 'A hajó (H) csak a rácsvonalak mentén haladhat: észak, dél, kelet vagy nyugat felé. El akar jutni a **K** szigetre.',
  question: 'Legkevesebb hány rácsnyi utat kell megtennie?',
  visual: {
    type: 'treasureMap',
    gridW: 8,
    gridH: 6,
    start: {
      label: 'H',
      x: 1,
      y: 1
    },
    islands: [
      {
        label: 'K',
        x: 6,
        y: 4
      }
    ]
  },
  options: ['5', '7', '8', '9'],
  answer: '8',
  keywords: ['útvonal', 'rács', 'legrövidebb út'],
  solution: `Keletre a H-tól a K-ig 6 − 1 = **5** rácsnyi a különbség, északra 4 − 1 = **3** rácsnyi.

Bármilyen sorrendben lépünk, legalább 5 + 3 = **8** rácsnyit kell megtenni.`
},
{
  id: 'G4-A-A-26',
  slotId: 'A-A-26',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'Szalvétahajtogatás',
  difficulty: 4,
  scenario: 'Egy **téglalap** alakú (nem négyzet) szalvétát egy egyenes mentén félbehajtunk úgy, hogy a két fele pontosan fedje egymást.',
  question: 'Hányféle ilyen hajtásvonal van?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.5],
          [7.5, 0.5],
          [7.5, 4.5],
          [0.5, 4.5]
        ],
        fill: '#e0f2fe',
        stroke: '#0369a1'
      }
    ]
  },
  options: ['1', '2', '4', 'végtelen sok'],
  answer: '2',
  keywords: ['szimmetriatengely', 'téglalap'],
  solution: `A téglalap félbehajtható:

- hosszában középen,
- keresztben középen.

Az **átló mentén nem**: ha kipróbálod, a két háromszög nem fedi egymást, mert a téglalap oldalai nem egyforma hosszúak.

Tehát **2** hajtásvonal van. (A négyzetnek 4 lenne.)`
},
{
  id: 'G4-A-A-27',
  slotId: 'A-A-27',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Hatszög alakú asztal',
  difficulty: 3,
  scenario: 'A játszóház asztala **hatszög** alakú, minden oldala **50 cm** hosszú. Körbe akarják ragasztani díszszalaggal.',
  question: 'Milyen hosszú szalag kell?',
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
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'dim',
        from: [2.5, 0.902],
        to: [5.5, 0.902],
        text: '50 cm',
        offset: -0.5
      }
    ]
  },
  options: ['2 m', '2 m 50 cm', '3 m', '3 m 50 cm'],
  answer: '3 m',
  keywords: ['kerület', 'hatszög', 'mértékegység'],
  solution: `A hatszögnek 6 egyforma oldala van: 6 · 50 cm = **300 cm**.

300 cm = **3 m** (mert 100 cm = 1 m).`
},
{
  id: 'G4-A-A-28',
  slotId: 'A-A-28',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Képkeret',
  difficulty: 4,
  scenario: 'Egy fényképkeretet négyzethálóra rajzoltunk. A színes rész a keret, a fehér rész a kép helye.',
  question: 'Hány kis négyzetből áll **csak a keret**?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [6, 0],
          [6, 5],
          [0, 5]
        ],
        fill: '#c4b5fd',
        stroke: '#5b21b6'
      },
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [5, 1],
          [5, 4],
          [1, 4]
        ],
        fill: '#ffffff',
        stroke: '#5b21b6'
      }
    ]
  },
  options: ['12', '14', '18', '30'],
  answer: '18',
  keywords: ['terület', 'kivonás', 'keret'],
  solution: `A teljes keret a képpel együtt: 6 · 5 = **30** négyzet.

A kép helye: 4 · 3 = **12** négyzet.

Csak a keret: 30 − 12 = **18** négyzet.`
},
{
  id: 'G4-A-A-29',
  slotId: 'A-A-29',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.3',
  title: 'Pötty a tükör túloldalán',
  difficulty: 4,
  scenario: 'A rácson a piros szaggatott egyenes egy tükör. Az **A** pontot erre a tükörre tükrözzük. Egy pont helyét (első jelzőszám; második jelzőszám) alakban adjuk meg.',
  question: 'Hol lesz az A pont tükörképe?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: 1,
        y: 3
      }
    ],
    lines: [
      {
        x1: 4,
        y1: 0,
        x2: 4,
        y2: 5,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['(5; 3)', '(6; 3)', '(7; 3)', '(1; 5)'],
  answer: '(7; 3)',
  keywords: ['tengelyes tükrözés', 'rács', 'helymeghatározás'],
  solution: `Az A pont a tükörtől **3** rácsnyira van balra (a tükör a 4-nél, az A az 1-nél).

A tükörkép ugyanolyan messze, de a **másik oldalon** van: 4 + 3 = 7. A magasság nem változik.

A tükörkép: **(7; 3)**.`
},
{
  id: 'G4-A-A-30',
  slotId: 'A-A-30',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'Befestett nagy kocka',
  difficulty: 6,
  scenario: 'Egy nagy kockát **27** kis kockából raktunk össze (3 × 3 × 3). Utána a nagy kocka minden lapját kékre festettük.',
  question: 'Hány **kis négyzet** lett kék a nagy kocka felszínén?',
  visual: {
    type: 'cubeStack',
    heights: [
      [3, 3, 3],
      [3, 3, 3],
      [3, 3, 3]
    ],
    front: false
  },
  options: ['9', '27', '36', '54'],
  answer: '54',
  keywords: ['kocka', 'lapok', 'felszín'],
  solution: `A kockának **6 lapja** van (elöl, hátul, bal, jobb, fent, lent).

Minden lapon 3 · 3 = **9** kis négyzet látszik.

Összesen 6 · 9 = **54** kis négyzet lett kék.`
},
{
  id: 'G4-A-A-31',
  slotId: 'A-A-31',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Háromszög alakú zászló',
  difficulty: 3,
  scenario: 'A sportnapra háromszög alakú zászlócskákat varrnak. Egy zászló mindhárom oldala **egyforma hosszú**, és a zászló körül varrt szegély **36 cm**.',
  question: 'Milyen hosszú a zászló egy oldala?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.6],
          [5, 0.6],
          [3, 4.06]
        ],
        fill: '#fecaca',
        stroke: '#b91c1c'
      }
    ]
  },
  options: ['9 cm', '12 cm', '18 cm', '33 cm'],
  answer: '12 cm',
  keywords: ['kerület', 'háromszög', 'osztás'],
  solution: `A szegély a háromszög kerülete: a három oldal együtt 36 cm.

Mivel mindhárom oldal egyforma: 36 : 3 = **12 cm**.`
},
{
  id: 'G4-A-A-32',
  slotId: 'A-A-32',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.4',
  title: 'Hátra arc, aztán balra',
  difficulty: 4,
  scenario: 'Gergő **észak** felé néz. Először fél fordulatot tesz (hátra arc), aztán negyed fordulatot **balra**.',
  question: 'Merre néz a végén?',
  visual: {
    type: 'compass',
    points: []
  },
  options: ['Észak', 'Kelet', 'Dél', 'Nyugat'],
  answer: 'Kelet',
  keywords: ['égtájak', 'fordulat'],
  solution: `1. Fél fordulat északról: most **dél** felé néz.
2. Ha dél felé nézünk, a bal kezünk **kelet** felé mutat. Negyed fordulat balra: **kelet**.

*Tipp: ha bizonytalan vagy, állj fel és próbáld ki!*`
},
{
  id: 'G4-A-A-33',
  slotId: 'A-A-33',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.4',
  title: 'Masni az ajándékdobozon',
  difficulty: 6,
  scenario: 'Egy kocka alakú ajándékdoboz éle **10 cm**. A szalagot kétszer tekerjük körbe rajta keresztben (egyszer hosszában, egyszer széltében, mindkétszer átmegy a doboz tetején és alján), és a masnira még **20 cm** kell.',
  question: 'Milyen hosszú szalag kell összesen?',
  options: ['60 cm', '80 cm', '1 m', '1 m 20 cm'],
  answer: '1 m',
  keywords: ['kocka', 'él', 'hosszúság'],
  solution: `Egy körbetekerés a doboz tetején, egyik oldalán, alján és másik oldalán megy végig: 4 · 10 = **40 cm**.

Két körbetekerés: 2 · 40 = **80 cm**.

A masnival: 80 + 20 = **100 cm = 1 m**.`
},
{
  id: 'G4-A-A-34',
  slotId: 'A-A-34',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'Milyen messze lakik Juli?',
  difficulty: 4,
  scenario: 'A falu térképén egy rácsnyi távolság a valóságban **50 m**. Ádám háza az **Á**, Juli háza a **J** pontnál van, ugyanazon az egyenes utcán.',
  question: 'Milyen messze van a két ház egymástól?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 4,
    points: [
      {
        label: 'Á',
        x: 1,
        y: 2
      },
      {
        label: 'J',
        x: 6,
        y: 2
      }
    ],
    lines: [
      {
        x1: 0,
        y1: 2,
        x2: 8,
        y2: 2,
        color: '#94a3b8'
      }
    ]
  },
  options: ['200 m', '250 m', '300 m', '350 m'],
  answer: '250 m',
  keywords: ['távolság', 'térkép', 'arány'],
  solution: `A két ház között 6 − 1 = **5 rácsnyi** a távolság.

Egy rácsnyi 50 m, így 5 · 50 = **250 m**.`
},
{
  id: 'G4-A-A-35',
  slotId: 'A-A-35',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'A tábor alaprajza',
  difficulty: 4,
  scenario: 'A nyári tábor téglalap alakú területének négy sarka a rácson: **(1; 1)**, **(5; 1)**, **(5; 4)** és **(1; 4)**. Egy kis négyzet **100 m²**.',
  question: 'Mekkora a tábor területe?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: '',
        x: 1,
        y: 1
      },
      {
        label: '',
        x: 5,
        y: 1
      },
      {
        label: '',
        x: 5,
        y: 4
      },
      {
        label: '',
        x: 1,
        y: 4
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 1,
        x2: 5,
        y2: 1
      },
      {
        x1: 5,
        y1: 1,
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
        y2: 1
      }
    ]
  },
  options: ['700 m²', '1200 m²', '1400 m²', '2000 m²'],
  answer: '1200 m²',
  keywords: ['koordináták', 'terület', 'téglalap'],
  solution: `A téglalap szélessége 5 − 1 = **4** rácsnyi, magassága 4 − 1 = **3** rácsnyi.

Kis négyzetek száma: 4 · 3 = **12**.

Egy négyzet 100 m², tehát 12 · 100 = **1200 m²**.

*Vigyázz: a területhez a két oldalt **összeszorozzuk** (4 · 3), nem összeadjuk (4 + 3 = 7).*`
},
{
  id: 'G4-A-A-36',
  slotId: 'A-A-36',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'A háromszög harmadik oldala',
  difficulty: 3,
  scenario: 'Egy háromszög alakú telek körül **20 m** hosszú kerítés fut. A telek egyik oldala **6 m**, a másik **8 m** hosszú.',
  question: 'Milyen hosszú a harmadik oldal?',
  options: ['4 m', '6 m', '8 m', '14 m'],
  answer: '6 m',
  keywords: ['kerület', 'háromszög', 'hiányzó adat'],
  solution: `A kerület a három oldal összege.

A két ismert oldal együtt: 6 + 8 = **14 m**.

A harmadik oldal: 20 − 14 = **6 m**.`
},
{
  id: 'G4-A-A-37',
  slotId: 'A-A-37',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'Fejjel lefelé fordított kártyák',
  difficulty: 4,
  scenario: 'Betűkártyákat az asztalon **fél fordulattal** elforgatunk (fejjel lefelé fordítjuk, de nem fordítjuk meg a kártyát).',
  question: 'Melyik betű **néz ki másképp** a fél fordulat után?',
  visual: {
    type: 'figure',
    width: 8,
    height: 2.4,
    shapes: [
      {
        kind: 'text',
        at: [1, 1],
        text: 'N',
        size: 44
      },
      {
        kind: 'text',
        at: [3, 1],
        text: 'S',
        size: 44
      },
      {
        kind: 'text',
        at: [5, 1],
        text: 'Z',
        size: 44
      },
      {
        kind: 'text',
        at: [7, 1],
        text: 'E',
        size: 44
      }
    ]
  },
  options: ['N', 'S', 'Z', 'E'],
  answer: 'E',
  keywords: ['forgatás', 'középpontos szimmetria', 'betűk'],
  solution: `Fél fordulat után az N, az S és a Z ugyanúgy néz ki — ezek a betűk középpontosan szimmetrikusak.

Az **E** fél fordulat után „háttal” áll: a vízszintes szárai balra mutatnak, így másképp néz ki.`
},
{
  id: 'G4-A-A-38',
  slotId: 'A-A-38',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'Plusz jel a terítőn',
  difficulty: 5,
  scenario: 'Egy négyzet alakú terítő közepére plusz jel alakú mintát hímeztek (a zöld négyzetek).',
  question: 'Hány szimmetriatengelye van a mintának?',
  visual: {
    type: 'grid',
    w: 5,
    h: 5,
    shadedCells: [
      [2, 0],
      [2, 1],
      [2, 2],
      [2, 3],
      [2, 4],
      [0, 2],
      [1, 2],
      [3, 2],
      [4, 2]
    ]
  },
  options: ['1', '2', '4', '8'],
  answer: '4',
  keywords: ['szimmetriatengely', 'minta'],
  solution: `A plusz jel félbehajtható:

- függőlegesen középen,
- vízszintesen középen,
- és mindkét **átló** mentén is: az egyik szár pontosan a másikra kerül.

Összesen **4** szimmetriatengelye van.`
},
{
  id: 'G4-A-A-39',
  slotId: 'A-A-39',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.1',
  thinkingSub: '2.3',
  title: 'Kockaháló kartonból',
  difficulty: 5,
  scenario: 'Andris egy kocka hálóját vágta ki kartonból. A háló minden négyzete **4 cm** oldalú.',
  question: 'Mekkora kartonra volt szükség (csak a háló területe)?',
  visual: {
    type: 'figure',
    width: 5,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [3, 1],
          [3, 2],
          [2, 2]
        ],
        fill: '#bae6fd'
      },
      {
        kind: 'polygon',
        points: [
          [2, 2],
          [3, 2],
          [3, 3],
          [2, 3]
        ],
        fill: '#bae6fd'
      },
      {
        kind: 'polygon',
        points: [
          [2, 3],
          [3, 3],
          [3, 4],
          [2, 4]
        ],
        fill: '#bae6fd'
      },
      {
        kind: 'polygon',
        points: [
          [2, 4],
          [3, 4],
          [3, 5],
          [2, 5]
        ],
        fill: '#bae6fd'
      },
      {
        kind: 'polygon',
        points: [
          [1, 3],
          [2, 3],
          [2, 4],
          [1, 4]
        ],
        fill: '#bae6fd'
      },
      {
        kind: 'polygon',
        points: [
          [3, 3],
          [4, 3],
          [4, 4],
          [3, 4]
        ],
        fill: '#bae6fd'
      },
      {
        kind: 'dim',
        from: [2, 1],
        to: [3, 1],
        text: '4 cm',
        offset: -0.45
      }
    ]
  },
  options: ['24 cm²', '64 cm²', '96 cm²', '144 cm²'],
  answer: '96 cm²',
  keywords: ['háló', 'kocka', 'terület'],
  solution: `A kocka hálója **6** egyforma négyzetből áll.

Egy négyzet területe: 4 · 4 = **16 cm²**.

A teljes háló: 6 · 16 = **96 cm²**.

*A 24 a háló 6 négyzetének kerülete lenne (6 · 4) — ez nem terület.*`
},
{
  id: 'G4-A-A-40',
  slotId: 'A-A-40',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.1',
  thinkingSub: '2.4',
  title: 'Túra három szakaszban',
  difficulty: 4,
  scenario: 'A cserkészek egy tisztásról indultak. Először **3 km**-t mentek **északra**, aztán **5 km**-t **keletre**, végül **3 km**-t **délre**.',
  question: 'Hol vannak most a tisztáshoz képest?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'point',
        at: [1, 1],
        label: 'tisztás'
      },
      {
        kind: 'line',
        from: [1, 1],
        to: [1, 4],
        color: '#2563eb',
        width: 3,
        arrow: true
      },
      {
        kind: 'text',
        at: [7.4, 4.4],
        text: 'É ↑',
        color: '#ef4444'
      }
    ]
  },
  options: ['Keletre, 5 km-re', 'Keletre, 11 km-re', 'Északra, 3 km-re', 'Nyugatra, 5 km-re'],
  answer: 'Keletre, 5 km-re',
  keywords: ['égtájak', 'útvonal'],
  solution: `Rajzold tovább az útvonalat (egy rácsnyi 1 km)!

- 3 km északra: felfelé 3,
- 5 km keletre: jobbra 5,
- 3 km délre: lefelé 3 — ezzel visszaértek a tisztás magasságába.

A végpont tehát a tisztástól **keletre, 5 km-re** van.

*A 11 km a megtett út hossza (3 + 5 + 3), nem a távolság.*`
},
{
  id: 'G4-A-A-41',
  slotId: 'A-A-41',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Kis és nagy szőnyeg',
  difficulty: 5,
  scenario: 'A kis szőnyeg **2 m** széles és **3 m** hosszú. A nagy szőnyeg minden oldala **kétszer** olyan hosszú.',
  question: 'Hányszor akkora a nagy szőnyeg **területe**, mint a kicsié?',
  visual: {
    type: 'figure',
    width: 11,
    height: 7,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [3, 0],
          [3, 2],
          [0, 2]
        ],
        fill: '#fbcfe8',
        label: 'kicsi'
      },
      {
        kind: 'polygon',
        points: [
          [4, 0],
          [10, 0],
          [10, 4],
          [4, 4]
        ],
        fill: '#c7d2fe',
        label: 'nagy'
      }
    ]
  },
  options: ['2-szer', '3-szor', '4-szer', '6-szor'],
  answer: '4-szer',
  keywords: ['terület', 'nagyítás', 'összehasonlítás'],
  solution: `- kis szőnyeg: 2 · 3 = **6 m²**
- nagy szőnyeg: 4 · 6 = **24 m²**

24 : 6 = **4**, vagyis a nagy szőnyeg területe **4-szer** akkora.

A rácson is látszik: a nagy szőnyegbe pontosan 4 kis szőnyeg fér.`
},
{
  id: 'G4-A-A-42',
  slotId: 'A-A-42',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'Kettévágott négyzet',
  difficulty: 5,
  scenario: 'Egy **8 cm** oldalú, négyzet alakú papírlapot az átlója mentén kettévágunk. Két egyforma háromszöget kapunk.',
  question: 'Mekkora **egy** háromszög területe?',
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
        fill: '#fef08a',
        stroke: '#854d0e'
      },
      {
        kind: 'line',
        from: [1, 1],
        to: [5, 5],
        color: '#854d0e',
        dashed: true
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [5, 1],
        text: '8 cm',
        offset: -0.45
      }
    ]
  },
  options: ['8 cm²', '16 cm²', '32 cm²', '64 cm²'],
  answer: '32 cm²',
  keywords: ['terület', 'háromszög', 'négyzet fele'],
  solution: `A négyzet területe: 8 · 8 = **64 cm²**.

Az átló két egyforma részre vágja, így egy háromszög: 64 : 2 = **32 cm²**.`
},
{
  id: 'G4-A-A-43',
  slotId: 'A-A-43',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.3',
  title: 'Találkozás félúton',
  difficulty: 3,
  scenario: 'Anna és Bori egy egyenes utca két végén laknak. A számegyenesen Anna háza a **2**-nél, Bori háza a **10**-nél van (egy egység 100 m). Pontosan félúton akarnak találkozni.',
  question: 'Melyik számnál lesz a találkozási pont?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 12,
    divisions: 12,
    labelEvery: 1,
    points: [
      {
        x: 2,
        label: 'Anna'
      },
      {
        x: 10,
        label: 'Bori'
      }
    ]
  },
  options: ['4', '5', '6', '8'],
  answer: '6',
  keywords: ['felezőpont', 'számegyenes', 'távolság'],
  solution: `A két ház távolsága: 10 − 2 = **8** egység.

Ennek a fele 4 egység. Annától 4 egységet lépve: 2 + 4 = **6**.

(Ellenőrzés: Boritól is 10 − 6 = 4 egység.)`
},
{
  id: 'G4-A-A-44',
  slotId: 'A-A-44',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Nyíl alakú tábla',
  difficulty: 6,
  scenario: 'Egy nyíl alakú útjelző táblát négyzethálóra rajzoltunk. Egy kis négyzet **1 dm²**. A nyíl hegyének ferde oldalai átlósan felezik a kis négyzeteket.',
  question: 'Mekkora a tábla területe?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 2],
          [4, 2],
          [4, 1],
          [6, 3],
          [4, 5],
          [4, 4],
          [1, 4]
        ],
        fill: '#86efac',
        stroke: '#166534'
      }
    ]
  },
  options: ['8 dm²', '10 dm²', '12 dm²', '14 dm²'],
  answer: '10 dm²',
  keywords: ['terület', 'átdarabolás', 'fél négyzet'],
  solution: `**A nyíl szára:** 3 · 2 = **6** egész négyzet.

**A nyíl hegye:** egy 2 négyzet széles, 4 négyzet magas téglalapnak (8 négyzet) a fele, mert a ferde oldalak a négyzeteket átlósan vágják:
8 : 2 = **4** négyzet.

**Összesen:** 6 + 4 = **10 dm²**.`
},
{
  id: 'G4-A-A-45',
  slotId: 'A-A-45',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.3',
  title: 'A STOP tábla kerülete',
  difficulty: 3,
  scenario: 'A STOP tábla **nyolcszög** alakú, és minden oldala egyforma: **25 cm**.',
  question: 'Mekkora a tábla kerülete?',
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
        fill: '#dc2626',
        stroke: '#7f1d1d'
      },
      {
        kind: 'text',
        at: [3, 3],
        text: 'STOP',
        size: 22,
        color: '#ffffff'
      },
      {
        kind: 'dim',
        from: [2.09, 0.8],
        to: [3.91, 0.8],
        text: '25 cm',
        offset: -0.45
      }
    ]
  },
  options: ['1 m 50 cm', '2 m', '2 m 50 cm', '3 m'],
  answer: '2 m',
  keywords: ['kerület', 'nyolcszög', 'mértékegység'],
  solution: `A nyolcszögnek **8** oldala van: 8 · 25 cm = **200 cm**.

200 cm = **2 m**.`
},
{
  id: 'G4-A-A-46',
  slotId: 'A-A-46',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.4',
  thinkingSub: '2.3',
  title: 'Tejesdobozok a kartonban',
  difficulty: 4,
  scenario: 'Egy kartonba **1 literes** tejesdobozokat pakoltak: egy rétegben **3 sor** van, soronként **4 doboz**, és **2 réteg** került egymásra.',
  question: 'Hány liter tej van a kartonban?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 2, 2, 2],
      [2, 2, 2, 2],
      [2, 2, 2, 2]
    ],
    front: false
  },
  options: ['9 liter', '12 liter', '24 liter', '36 liter'],
  answer: '24 liter',
  keywords: ['térfogat', 'rétegek', 'szorzás'],
  solution: `Egy rétegben: 3 · 4 = **12 doboz**.

Két rétegben: 12 · 2 = **24 doboz**.

Mindegyik 1 liter, tehát **24 liter** tej van a kartonban.`
},
{
  id: 'G4-A-A-47',
  slotId: 'A-A-47',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.2',
  thinkingSub: '2.2',
  title: 'A TÜKÖR szó a tükörben',
  difficulty: 4,
  scenario: 'A **TÜKÖR** szó betűit egyenként megnézzük: melyiknek van **függőleges** szimmetriatengelye (azaz tükörben ugyanúgy néz ki)?',
  question: 'Hány ilyen betű van a TÜKÖR szóban?',
  visual: {
    type: 'figure',
    width: 10,
    height: 2.4,
    shapes: [
      {
        kind: 'text',
        at: [1, 1],
        text: 'T',
        size: 44
      },
      {
        kind: 'text',
        at: [3, 1],
        text: 'Ü',
        size: 44
      },
      {
        kind: 'text',
        at: [5, 1],
        text: 'K',
        size: 44
      },
      {
        kind: 'text',
        at: [7, 1],
        text: 'Ö',
        size: 44
      },
      {
        kind: 'text',
        at: [9, 1],
        text: 'R',
        size: 44
      }
    ]
  },
  options: ['1', '2', '3', '4'],
  answer: '3',
  keywords: ['szimmetria', 'tükrözés', 'betűk'],
  solution: `Nézzük sorban:

- **T** — igen, a szára középen van.
- **Ü** — igen, a két pötty és az U is szimmetrikus.
- **K** — nem, a két ferde szára jobbra áll.
- **Ö** — igen.
- **R** — nem, a hasa jobbra van.

Összesen **3** ilyen betű van: T, Ü, Ö.`
},
{
  id: 'G4-A-A-48',
  slotId: 'A-A-48',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.3.3',
  thinkingSub: '2.4',
  title: 'Iskolába a térképen',
  difficulty: 5,
  scenario: 'Petra a kék útvonalon megy otthonról (O) az iskolába (I). A térképen egy rácsnyi a valóságban **100 m**.',
  question: 'Milyen hosszú Petra útja?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'line',
        from: [1, 1],
        to: [1, 3],
        color: '#2563eb',
        width: 3
      },
      {
        kind: 'line',
        from: [1, 3],
        to: [4, 3],
        color: '#2563eb',
        width: 3
      },
      {
        kind: 'line',
        from: [4, 3],
        to: [4, 5],
        color: '#2563eb',
        width: 3
      },
      {
        kind: 'line',
        from: [4, 5],
        to: [7, 5],
        color: '#2563eb',
        width: 3,
        arrow: true
      },
      {
        kind: 'point',
        at: [1, 1],
        label: 'O'
      },
      {
        kind: 'point',
        at: [7, 5],
        label: 'I',
        color: '#16a34a'
      }
    ]
  },
  options: ['700 m', '900 m', '1 km', '1 km 200 m'],
  answer: '1 km',
  keywords: ['útvonal', 'térkép', 'mértékegység'],
  solution: `Szakaszonként: 2 + 3 + 2 + 3 = **10 rácsnyi**.

10 · 100 m = **1000 m = 1 km**.`
},
{
  id: 'G4-A-A-49',
  slotId: 'A-A-49',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.2.2',
  thinkingSub: '2.3',
  title: 'Doboz a labdának',
  difficulty: 4,
  scenario: 'Egy labda átmérője (a legszélesebb része) **12 cm**. Kocka alakú dobozt keresünk hozzá, amelybe éppen belefér.',
  question: 'Legalább mekkora legyen a doboz éle?',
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
        fill: '#fdba74',
        stroke: '#9a3412'
      },
      {
        kind: 'line',
        from: [1, 3],
        to: [5, 3],
        color: '#9a3412',
        dashed: true
      },
      {
        kind: 'text',
        at: [3, 3.45],
        text: '12 cm'
      }
    ]
  },
  options: ['6 cm', '12 cm', '24 cm', '36 cm'],
  answer: '12 cm',
  keywords: ['befoglaló test', 'kocka', 'átmérő'],
  solution: `A labda minden irányban **12 cm** széles (ez az átmérője).

A dobozba akkor fér bele, ha a doboz hosszúsága, szélessége és magassága is legalább 12 cm. Kocka esetén ez a doboz **éle: 12 cm**.

*A 6 cm a labda sugara (az átmérő fele) — ekkora dobozba nem fér bele.*`
},
{
  id: 'G4-A-A-50',
  slotId: 'A-A-50',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'A',
  contentSub: '3.1.3',
  thinkingSub: '2.4',
  title: 'Járda a homokozó körül',
  difficulty: 6,
  scenario: 'A homokozó **4 m** hosszú és **3 m** széles téglalap. Körülötte mindenhol **1 m** széles járdát raknak le (a sarkokban is).',
  question: 'Mekkora a **járda** területe?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [6, 0],
          [6, 5],
          [0, 5]
        ],
        fill: '#d6d3d1',
        stroke: '#44403c'
      },
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [5, 1],
          [5, 4],
          [1, 4]
        ],
        fill: '#fde68a',
        stroke: '#92400e',
        label: 'homok'
      }
    ]
  },
  options: ['14 m²', '18 m²', '26 m²', '30 m²'],
  answer: '18 m²',
  keywords: ['terület', 'kivonás', 'keret'],
  solution: `A járdával együtt a terület 1 + 4 + 1 = **6 m** hosszú és 1 + 3 + 1 = **5 m** széles:
6 · 5 = **30 m²**.

A homokozó: 4 · 3 = **12 m²**.

A járda: 30 − 12 = **18 m²**.

*A 14 m² úgy jönne ki, ha a sarkokat kihagynánk (4 + 4 + 3 + 3) — de a sarkokba is jut járda.*`
}
];
