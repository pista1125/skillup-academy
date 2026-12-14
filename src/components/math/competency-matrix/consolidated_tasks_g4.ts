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
},
{
  id: 'G4-A-K-01',
  slotId: 'A-K-01',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.1',
  title: 'Kincskereső kalózhajó',
  difficulty: 5,
  scenario: 'A kalózhajó (H) a térkép piros pontjáról indul. Először **7** rácsnyit hajózik **keletre**, majd **5** rácsnyit **északra**, utána **3** rácsnyit **nyugatra**, végül **1** rácsnyit **délre**.',
  question: 'Melyik szigethez érkezik meg a hajó?',
  visual: {
    type: 'treasureMap',
    gridW: 10,
    gridH: 8,
    start: {
      label: 'H',
      x: 1,
      y: 1
    },
    islands: [
      {
        label: 'A',
        x: 5,
        y: 5
      },
      {
        label: 'B',
        x: 7,
        y: 5
      },
      {
        label: 'C',
        x: 5,
        y: 3
      },
      {
        label: 'D',
        x: 3,
        y: 5
      }
    ]
  },
  options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
  answer: 'A sziget',
  keywords: ['égtájak', 'térkép', 'útvonal'],
  solution: `Kövessük lépésről lépésre a hajó útját a (1; 1) pontról!

- 7 rács keletre (jobbra): 1 + 7 = 8 → (8; 1)
- 5 rács északra (felfelé): 1 + 5 = 6 → (8; 6)
- 3 rács nyugatra (balra): 8 − 3 = 5 → (5; 6)
- 1 rács délre (lefelé): 6 − 1 = 5 → (5; 5)

Az (5; 5) helyen az **A sziget** van.

*Vigyázz: ha elfelejted az utolsó 1 lépést délre, még az A sziget fölött jársz.*`
},
{
  id: 'G4-A-K-02',
  slotId: 'A-K-02',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Ferdeszélű kiskert',
  difficulty: 5,
  scenario: 'Bori négyzethálós lapra rajzolta le a kert új fűszerágyását. Egy kis négyzet a valóságban **1 m²**.',
  question: 'Mekkora a fűszerágyás **területe**?',
  visual: {
    type: 'figure',
    width: 7,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [6, 1],
          [6, 3],
          [5, 4],
          [2, 4],
          [1, 3]
        ],
        fill: '#bbf7d0',
        stroke: '#166534'
      }
    ]
  },
  options: ['13 m²', '14 m²', '15 m²', '16 m²'],
  answer: '14 m²',
  keywords: ['terület', 'négyzetháló', 'fél négyzet'],
  solution: `Számoljuk meg először a teljes kis négyzeteket, majd a fél négyzeteket!

- Alsó téglalap: 5 négyzet széles, 2 sor magas → 5 · 2 = **10 négyzet**.
- Felső sor: középen **3 teljes négyzet**, bal és jobb szélén pedig 1-1 **fél négyzet**.
- A két fél négyzet együtt pontosan **1 teljes négyzetet** ad.

Összesen: 10 + 3 + 1 = **14 m²**.

*Vigyázz: ne hagyd ki a két fél négyzetet, de ne is számold őket külön-külön 1-1 egésznek!*`
},
{
  id: 'G4-A-K-03',
  slotId: 'A-K-03',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.5',
  title: 'Festett nagy kocka — sarkok és belseje',
  difficulty: 6,
  scenario: 'Egy 3 × 3 × 3-as nagy kockát kívülről minden oldalán pirosra festünk, majd szétszedjük 27 kis kockára.',
  question: 'Melyik állítás **igaz** a kis kockákra?',
  visual: {
    type: 'bigCube',
    n: 3
  },
  options: [
    'Pontosan 8 kis kockának van 3 festett lapja.',
    'Pontosan 6 kis kockának van 3 festett lapja.',
    'Minden kis kockának van legalább egy festett lapja.',
    'Egyetlen kis kockának sincs pontosan 2 festett lapja.'
  ],
  answer: 'Pontosan 8 kis kockának van 3 festett lapja.',
  keywords: ['kocka', 'sarok', 'állítás értékelése'],
  solution: `Vizsgáljuk meg, hány festett lapja lehet egy kis kockának!

- **3 festett lap:** csak a nagy kocka sarkain lévő kis kockáknak van 3 látható lapja. Egy kockának **8 sarka** van, tehát pontosan **8** ilyen kis kocka van. Az első állítás **igaz**.
- **2 festett lap:** az élek közepén lévő 12 kis kocka.
- **1 festett lap:** a 6 lap közepén lévő 6 kis kocka.
- **0 festett lap:** a nagy kocka legközepén 1 kis kocka teljesen festetlen marad.

*Vigyázz: a legbelső 1 kockát nem éri a festék, ezért nem igaz, hogy minden kis kocka festett!*`
},
{
  id: 'G4-A-K-04',
  slotId: 'A-K-04',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'L-alakú játszótér',
  difficulty: 5,
  scenario: 'A képen egy L-alakú játszótér alaprajza látható. A sarkok mind derékszögűek, és a méretek méterben vannak megadva.',
  question: 'Mekkora a játszótér **területe**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 7,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [9, 1],
          [9, 3],
          [5, 3],
          [5, 6],
          [1, 6]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [9, 1],
        text: '8 m',
        offset: -0.55
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 6],
        text: '5 m',
        offset: 0.65
      },
      {
        kind: 'dim',
        from: [1, 6],
        to: [5, 6],
        text: '4 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [9, 1],
        to: [9, 3],
        text: '2 m',
        offset: -0.65
      }
    ]
  },
  options: ['24 m²', '26 m²', '28 m²', '40 m²'],
  answer: '28 m²',
  keywords: ['terület', 'L-alak', 'téglalapra bontás'],
  solution: `Vágjuk szét a játszóteret egy vízszintes vonallal két téglalapra!

- **Alsó téglalap:** 8 m hosszú és 2 m magas → 8 · 2 = **16 m²**.
- **Felső téglalap:** 4 m széles, magassága pedig 5 − 2 = 3 m → 4 · 3 = **12 m²**.

A két rész együtt: 16 + 12 = **28 m²**.

*Másik út: az egész 8 · 5 = 40 m²-es téglalapból hiányzik a jobb felső 4 · 3 = 12 m²-es sarok → 40 − 12 = 28 m².*`
},
{
  id: 'G4-A-K-05',
  slotId: 'A-K-05',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.3',
  title: 'Halastó és a stég',
  difficulty: 5,
  scenario: 'A rácsos térképen egy téglalap alakú halastó három sarkát jelöltük be: A(1; 2), B(5; 2) és C(5; 5). (Az első szám a jobbra, a második a felfelé lépések száma.) A horgászstég a hiányzó **D** saroktól **2** egységgel jobbra és **1** egységgel lefelé van.',
  question: 'Mi a **horgászstég** jelzőszámpárja?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 7,
    yMin: 0,
    yMax: 6,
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
        y: 5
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
        y2: 5
      }
    ]
  },
  options: ['(1; 5)', '(3; 4)', '(3; 6)', '(4; 3)'],
  answer: '(3; 4)',
  keywords: ['jelzőszám', 'téglalap', 'tájékozódás'],
  solution: `Először keressük meg a téglalap negyedik sarkát (D)!

- D pontosan A fölött van (első száma 1), és pontosan C magasságában (második száma 5): **D(1; 5)**.
- Innen lépjünk a stéghez: **2-vel jobbra** (1 + 2 = 3) és **1-gyel lefelé** (5 − 1 = 4).

A horgászstég helye: **(3; 4)**.

*Vigyázz: az (1; 5) még csak a D sarok, a (4; 3)-nál pedig felcserélődött a két szám!*`
},
{
  id: 'G4-A-K-06',
  slotId: 'A-K-06',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Színes papír a játékdobozra',
  difficulty: 6,
  scenario: 'Egy felül nyitott, téglatest alakú játékdoboz **5 dm** hosszú, **3 dm** széles és **2 dm** magas. A **négy oldallapját** kívülről színes papírral vonjuk be (az alját és a nyitott tetejét nem).',
  question: 'Hány **dm²** színes papírra van szükség összesen?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 3,
      h: 2
    },
    cubeEdge: null,
    unit: 'dm'
  },
  options: ['16 dm²', '30 dm²', '32 dm²', '47 dm²'],
  answer: '32 dm²',
  keywords: ['téglatest', 'felszín', 'oldallap'],
  solution: `Számoljuk ki a négy oldallap területét páronként!

- Elülső és hátsó lap (mindkettő 5 dm × 2 dm): 5 · 2 = 10 dm², kettő együtt: 2 · 10 = **20 dm²**.
- Bal és jobb oldali lap (mindkettő 3 dm × 2 dm): 3 · 2 = 6 dm², kettő együtt: 2 · 6 = **12 dm²**.

Összesen: 20 + 12 = **32 dm²**.

*Vigyázz: a 16 dm² csak két oldal (egy elülső és egy oldalsó), a 47 dm² pedig az alját (5 · 3 = 15 dm²) is beleszámolja!*`
},
{
  id: 'G4-A-K-07',
  slotId: 'A-K-07',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.3',
  title: 'Tükrözött alakzat kerülete',
  difficulty: 5,
  scenario: 'Ádám egy szimmetrikus alakzat bal felét rajzolta le a négyzethálóra, ahol egy kis négyzet oldala **1 cm**. A piros szaggatott vonal a tükörtengely.',
  question: 'Hány centiméter lesz a **teljes** alakzat **kerülete**?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [4, 1],
          [1, 1],
          [1, 3],
          [2, 3],
          [2, 5],
          [4, 5]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'line',
        from: [4, 0],
        to: [4, 6],
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['14 cm', '20 cm', '24 cm', '28 cm'],
  answer: '20 cm',
  keywords: ['tengelyes tükrözés', 'kerület', 'szimmetria'],
  solution: `A teljes alakzat kerületét csak a **külső** határvonal adja — a középső piros tükörtengely a belsejébe kerül!

Számoljuk meg a bal fél külső oldalainak hosszát:
- alul: 3 cm
- bal alsó függőleges: 2 cm
- kis vízszintes lépcső: 1 cm
- bal felső függőleges: 2 cm
- felül: 2 cm

A bal fél külső széle: 3 + 2 + 1 + 2 + 2 = **10 cm**.
A jobb fél ennek pontos tükörképe, tehát az is 10 cm.

A teljes kerület: 10 + 10 = **20 cm**.

*Vigyázz: aki a fél alakzat teljes kerületét (14 cm) duplázza meg (28 cm), az a belső tükörtengelyt is kétszer beleszámolja!*`
},
{
  id: 'G4-A-K-08',
  slotId: 'A-K-08',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.2',
  title: 'Mennyi hiányzik a nagy kockához?',
  difficulty: 6,
  scenario: 'Gergő egyforma kis kockákból lépcsős építményt rakott. Szeretné kiegészíteni egy teljes, **3 × 3 × 3-as** nagy kockává.',
  question: 'Hány kis kockát kell még **hozzátennie**?',
  visual: {
    type: 'cubeStack',
    heights: [
      [3, 3, 2],
      [2, 2, 1],
      [1, 1, 0]
    ],
    front: true
  },
  options: ['9', '12', '15', '27'],
  answer: '12',
  keywords: ['egységkocka', 'kiegészítés', 'kocka'],
  solution: `Először számoljuk meg, hány kocka van már az építményben soronként!

- hátsó sor: 3 + 3 + 2 = 8 kocka
- középső sor: 2 + 2 + 1 = 5 kocka
- első sor: 1 + 1 + 0 = 2 kocka

Most összesen: 8 + 5 + 2 = **15 kocka** van kész.

Egy teljes 3 × 3 × 3-as nagy kockában 3 · 3 · 3 = **27 kocka** van.

Hiányzik még: 27 − 15 = **12 kocka**.

*Vigyázz: a 15 a már meglévő kockák száma, a kérdés a hiányzókat kérdezi!*`
},
{
  id: 'G4-A-K-09',
  slotId: 'A-K-09',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.2',
  title: 'Erdei túra égtájakkal',
  difficulty: 5,
  scenario: 'Bence a táborból (O) indulva túrázik. Először **400 m**-t megy **északra**, majd **600 m**-t **keletre**, utána **400 m**-t **délre**, végül **250 m**-t **nyugatra**.',
  question: 'Milyen messze és milyen irányban van most Bence a tábortól?',
  visual: {
    type: 'compass',
    center: 'O',
    points: []
  },
  options: ['350 m-re keletre', '350 m-re nyugatra', '850 m-re keletre', '1650 m-re északra'],
  answer: '350 m-re keletre',
  keywords: ['égtájak', 'távolság', 'ellentétes irány'],
  solution: `Vizsgáljuk külön az észak–dél és a kelet–nyugat irányú szakaszokat!

- **Észak–dél:** 400 m északra, majd 400 m délre → pontosan visszajutott ugyanabba a vonalba (0 m eltérés).
- **Kelet–nyugat:** 600 m keletre, majd 250 m nyugatra → 600 − 250 = **350 m keletre**.

Bence tehát **350 m-re keletre** van a tábortól.

*Vigyázz: a 600 m és a 250 m ellentétes irányú, ezért kivonjuk őket egymásból, nem összeadjuk!*`
},
{
  id: 'G4-A-K-10',
  slotId: 'A-K-10',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.3',
  title: 'Séta a pékségen át a könyvtárba',
  difficulty: 6,
  scenario: 'A városrész térképén minden kis négyzet oldala **100 m** hosszú utcaszakasz. Anna az Iskolától (I) a Pékségen (P) át elsétál a Könyvtárba (K), mindig csak a rácsvonalak mentén, a legrövidebb úton.',
  question: 'Hány métert sétál Anna összesen?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'point',
        at: [1, 1],
        label: 'I (Iskola)',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [4, 1],
        label: 'P (Pékség)',
        color: '#d97706'
      },
      {
        kind: 'point',
        at: [6, 4],
        label: 'K (Könyvtár)',
        color: '#16a34a'
      }
    ]
  },
  options: ['600 m', '700 m', '800 m', '900 m'],
  answer: '800 m',
  keywords: ['rács', 'útvonal', 'hosszúság'],
  solution: `Számoljuk meg a legrövidebb utat szakaszonként a rácsvonalakon!

- **Iskola → Pékség:** (1; 1)-től (4; 1)-ig 3 lépés jobbra → **300 m**.
- **Pékség → Könyvtár:** (4; 1)-től (6; 4)-ig 2 lépés jobbra és 3 lépés felfelé → 2 + 3 = 5 lépés → **500 m**.

Összesen: 300 + 500 = **800 m**.

*Mindegy, hogy a pékség után előbb jobbra vagy előbb felfelé fordul Anna, a legrövidebb út mindenképp 5 rácsnyi.*`
},
{
  id: 'G4-A-K-11',
  slotId: 'A-K-11',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.5',
  title: 'Melyikből lesz zárt kocka?',
  difficulty: 5,
  scenario: 'Négy különböző, 6 négyzetből álló papíralakzatot vágtunk ki (A, B, C, D).',
  question: 'Melyik állítás **igaz** a négy rajzra?',
  visual: {
    type: 'cubeNets'
  },
  options: [
    'Csak az A rajzból hajtogatható zárt kocka, a többiből nem.',
    'Az A és a B rajzból is hajtogatható zárt kocka.',
    'A D rajzból azért lehet kockát hajtogatni, mert 6 négyzetből áll.',
    'A C rajz 6 négyzetből áll, ezért biztosan zárt kockát ad.'
  ],
  answer: 'Csak az A rajzból hajtogatható zárt kocka, a többiből nem.',
  keywords: ['kockaháló', 'testháló', 'állítás értékelése'],
  solution: `Képzeljük el, mi történik hajtogatáskor!

- **A (kereszt):** a középső négyes sáv körbeéri a kockát, a két oldalsó négyzet pedig bezárja az alját és a tetejét → **jó kockaháló**.
- **B:** a két lelógó négyzet ugyanazon az oldalon van, ezért az egyik lap átfedi a másikat, a másik oldal pedig nyitva marad → **nem jó**.
- **C (3 × 2-es téglalap)** és **D (6 egy sorban):** hajtogatáskor lapok kerülnek egymásra, nem záródik be kockává → **nem jó**.

Tehát **csak az A rajzból** hajtogatható zárt kocka.`
},
{
  id: 'G4-A-K-12',
  slotId: 'A-K-12',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.4',
  title: 'Fagyizó és játszótér a vadasparkban',
  difficulty: 4,
  scenario: 'A vadaspark térképén az Oroszlán (O) az (1; 4), a Zsiráf (Z) az (5; 4) pontban van. A fagyizó pontosan **félúton** van az Oroszlán és a Zsiráf között, a játszótér pedig a fagyizótól **2** egységgel **lefelé** található.',
  question: 'Mi a **játszótér** jelzőszámpárja?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 6,
    points: [
      {
        label: 'O',
        x: 1,
        y: 4,
        color: '#d97706'
      },
      {
        label: 'Z',
        x: 5,
        y: 4,
        color: '#16a34a'
      }
    ]
  },
  options: ['(2; 3)', '(3; 2)', '(3; 4)', '(4; 2)'],
  answer: '(3; 2)',
  keywords: ['jelzőszám', 'felezőpont', 'rács'],
  solution: `Haladjunk két lépésben!

- Az O(1; 4) és Z(5; 4) ugyanabban a magasságban (4) van. Az 1 és az 5 között pontosan félúton a **3** áll, ezért a fagyizó helye **(3; 4)**.
- A játszótér innen **2 egységgel lefelé** van, tehát a második jelzőszám 2-vel csökken: 4 − 2 = 2.

A játszótér helye: **(3; 2)**.

*Vigyázz: a (3; 4) még a fagyizó, a (2; 3)-nál pedig felcserélődtek a jelzőszámok!*`
},
{
  id: 'G4-A-K-13',
  slotId: 'A-K-13',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.1',
  title: 'A szabályos kereszt tengelyei',
  difficulty: 4,
  scenario: 'A négyzethálón látható kereszt 5 egyforma kis négyzetből áll.',
  question: 'Hány **szimmetriatengelye** van ennek a keresztnek?',
  visual: {
    type: 'figure',
    width: 5,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [3, 1],
          [3, 2],
          [4, 2],
          [4, 3],
          [3, 3],
          [3, 4],
          [2, 4],
          [2, 3],
          [1, 3],
          [1, 2],
          [2, 2]
        ],
        fill: '#bfdbfe',
        stroke: '#1e40af'
      }
    ]
  },
  options: ['1', '2', '4', '8'],
  answer: '4',
  keywords: ['szimmetriatengely', 'tengelyes szimmetria', 'sokszög'],
  solution: `Keressük meg az összes olyan egyenest, amely mentén félbehajtva a kereszt két fele pontosan fedi egymást!

1. **1 függőleges** tengely (pontosan középen)
2. **1 vízszintes** tengely (pontosan középen)
3. **2 átlós** tengely (a középső négyzet két átlója mentén)

Összesen **4** szimmetriatengelye van.

*Vigyázz: sokan csak a függőleges és a vízszintes tengelyt veszik észre, pedig a két átló is tükörtengely!*`
},
{
  id: 'G4-A-K-14',
  slotId: 'A-K-14',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.2',
  title: 'Doboz a kockavárnak',
  difficulty: 6,
  scenario: 'Marci **1 cm** élű kis kockákból építette ezt a várat. Szeretne hozzá egy olyan téglatest alakú dobozt, amelybe a vár **szétszedés nélkül** pontosan belefér.',
  question: 'Mekkora a **legkisebb** ilyen doboz?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 1, 0, 1],
      [1, 3, 2, 0]
    ],
    front: true
  },
  options: ['3 cm × 2 cm × 2 cm', '4 cm × 2 cm × 3 cm', '4 cm × 3 cm × 3 cm', '4 cm × 4 cm × 3 cm'],
  answer: '4 cm × 2 cm × 3 cm',
  keywords: ['befoglaló test', 'téglatest', 'kockaépítmény'],
  solution: `Mérjük meg a vár legnagyobb kiterjedését mindhárom irányban!

- **Szélesség (balról jobbra):** 4 oszlop → **4 cm**.
- **Mélység (elölről hátra):** 2 sor → **2 cm**.
- **Magasság (alulról felfelé):** a legmagasabb torony 3 kocka magas → **3 cm**.

A legkisebb doboz tehát **4 cm × 2 cm × 3 cm** méretű.`
},
{
  id: 'G4-A-K-15',
  slotId: 'A-K-15',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.3',
  title: 'Kockavár elölnézetből',
  difficulty: 5,
  scenario: 'A képen látható kockaépítményt **pontosan elölről** (a nyíl irányából) nézzük meg.',
  question: 'Milyen magasnak látjuk az egyes oszlopokat balról jobbra haladva?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 1, 2],
      [1, 0, 1]
    ],
    front: true
  },
  options: ['1, 0, 1', '2, 0, 2', '2, 1, 2', '3, 1, 3'],
  answer: '2, 1, 2',
  keywords: ['elölnézet', 'test nézete', 'kockaépítmény'],
  solution: `Elölről nézve minden oszlopban a **legmagasabb** torony látszik (a mögötte lévő magasabb kilóg az előtte lévő fölött)!

- **Bal oszlop:** elöl 1, hátul 2 → elölről **2** kocka magasnak látszik.
- **Középső oszlop:** elöl 0, hátul 1 → elölről **1** kocka magasnak látszik.
- **Jobb oszlop:** elöl 1, hátul 2 → elölről **2** kocka magasnak látszik.

A helyes sorrend: **2, 1, 2**.

*Vigyázz: ne add össze az első és a hátsó sor magasságát (3, 1, 3), mert a két sor egymás mögött áll, nem egymáson!*`
},
{
  id: 'G4-A-K-16',
  slotId: 'A-K-16',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.6',
  title: 'Melyik hajó ér hamarabb a kincshez?',
  difficulty: 6,
  scenario: 'Két hajó indul egyszerre a **K** kincses szigetre: az **A** hajó (piros pont) és a **B** szigetnél várakozó hajó. Mindkettő csak a rácsvonalakon haladhat, és 1 rácsnyi út **10 perc** hajózás.',
  question: 'Hány perccel **hamarabb** ér a K szigetre a közelebbi hajó?',
  visual: {
    type: 'treasureMap',
    gridW: 10,
    gridH: 7,
    start: {
      label: 'A',
      x: 1,
      y: 1
    },
    islands: [
      {
        label: 'B',
        x: 4,
        y: 6
      },
      {
        label: 'K',
        x: 9,
        y: 4
      }
    ]
  },
  options: ['30 perccel', '40 perccel', '50 perccel', '70 perccel'],
  answer: '40 perccel',
  keywords: ['térkép', 'útvonal', 'időszámítás'],
  solution: `Számoljuk ki mindkét hajó legrövidebb útját a K(9; 4) szigetig!

- **A hajó** az (1; 1) pontról: keletre 9 − 1 = 8, északra 4 − 1 = 3 → összesen 8 + 3 = **11 rács** → 11 · 10 = **110 perc**.
- **B hajó** a (4; 6) pontról: keletre 9 − 4 = 5, délre 6 − 4 = 2 → összesen 5 + 2 = **7 rács** → 7 · 10 = **70 perc**.

A különbség: 110 − 70 = **40 perc**.

*Vigyázz: a 70 perc a B hajó teljes menetideje, nem az időbeli előnye!*`
},
{
  id: 'G4-A-K-17',
  slotId: 'A-K-17',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.3',
  title: 'Kivágás a félbehajtott lapból',
  difficulty: 6,
  scenario: 'Zsófi egy téglalap alakú papírlapot középen, a piros szaggatott vonal mentén félbehajtott. A hajtásél mellől kivágta a szürkével jelölt kis négyzetet (1 × 1 egység), majd kinyitotta a lapot.',
  question: 'Milyen alakú **lyuk** lesz a kinyitott papírlapon?',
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
          [7, 1],
          [7, 4],
          [4, 4]
        ],
        fill: '#fef9c3',
        stroke: '#854d0e'
      },
      {
        kind: 'polygon',
        points: [
          [4, 2],
          [5, 2],
          [5, 3],
          [4, 3]
        ],
        fill: '#94a3b8',
        stroke: '#334155',
        dashed: true
      },
      {
        kind: 'line',
        from: [4, 0],
        to: [4, 5],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'text',
        at: [2.2, 2.5],
        text: 'hajtásél →',
        size: 12,
        color: '#ef4444'
      }
    ]
  },
  options: [
    'Egy 1 × 1-es kis négyzet.',
    'Egy 2 × 1-es téglalap.',
    'Két különálló kis négyzet.',
    'Egy 2 × 2-es négyzet.'
  ],
  answer: 'Egy 2 × 1-es téglalap.',
  keywords: ['papírhajtás', 'tükrözés', 'szimmetria'],
  solution: `Amikor Zsófi kinyitja a lapot, a kivágott rész tükörképe megjelenik a piros hajtásél túloldalán is.

Mivel a szürke kis négyzet közvetlenül a **hajtásélhez ér**, a két 1 × 1-es kivágás összeér középen.

Így egy **2 egység széles és 1 egység magas téglalap** alakú lyuk keletkezik.

*Ha nem a hajtásélnél vágott volna, hanem beljebb, akkor két különálló lyuk lett volna.*`
},
{
  id: 'G4-A-K-18',
  slotId: 'A-K-18',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.2',
  title: 'Drótból hatszög és négyzet',
  difficulty: 4,
  scenario: 'Peti egy **48 cm** hosszú drótból olyan **szabályos hatszöget** hajlított, amelynek minden oldala egyenlő hosszú. Ezután kiegyenesítette a 48 cm-es drótot, és egy **négyzetet** hajlított belőle.',
  question: 'Hány centiméterrel hosszabb a négyzet egy oldala, mint a hatszög egy oldala?',
  visual: {
    type: 'figure',
    width: 9,
    height: 4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.3, 2],
          [2.1, 3.4],
          [3.7, 3.4],
          [4.5, 2],
          [3.7, 0.6],
          [2.1, 0.6]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: '6 oldal'
      },
      {
        kind: 'polygon',
        points: [
          [5.6, 0.8],
          [8, 0.8],
          [8, 3.2],
          [5.6, 3.2]
        ],
        fill: '#dcfce7',
        stroke: '#166534',
        label: '4 oldal'
      }
    ]
  },
  options: ['2 cm-rel', '4 cm-rel', '6 cm-rel', '8 cm-rel'],
  answer: '4 cm-rel',
  keywords: ['szabályos sokszög', 'kerület', 'osztás'],
  solution: `Mindkét alakzat kerülete ugyanannyi: **48 cm**.

- A szabályos hatszög egy oldala: 48 : 6 = **8 cm**.
- A négyzet egy oldala: 48 : 4 = **12 cm**.

A különbség: 12 − 8 = **4 cm**.

*Minél kevesebb egyenlő oldalra osztjuk ugyanazt a kerületet, annál hosszabb lesz egy-egy oldal.*`
},
{
  id: 'G4-A-K-19',
  slotId: 'A-K-19',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.6',
  title: 'Festett kocka — pontosan 2 piros lap',
  difficulty: 7,
  scenario: 'Egy 3 × 3 × 3-as nagy kockát kívülről minden oldalán befestünk, majd szétszedjük 27 kis kockára.',
  question: 'Hány kis kockának lett **pontosan 2 lapja** befestve?',
  visual: {
    type: 'bigCube',
    n: 3
  },
  options: ['6', '8', '12', '18'],
  answer: '12',
  keywords: ['kocka', 'élek', 'térlátás'],
  solution: `Pontosan 2 festett lapja azoknak a kis kockáknak lesz, amelyek a nagy kocka **élein**, a két sarokkocka **között** helyezkednek el.

- Egy kockának összesen **12 éle** van (4 alul, 4 felül, 4 oldalt).
- Minden élen pontosan **1** ilyen középső kis kocka van.

Összesen: 12 · 1 = **12 kis kocka**.

*Ellenőrzés a 27 kockára: 8 (3 lapos) + 12 (2 lapos) + 6 (1 lapos) + 1 (0 lapos) = 27.*`
},
{
  id: 'G4-A-K-20',
  slotId: 'A-K-20',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Kert ferde kerítéssel',
  difficulty: 6,
  scenario: 'A négyzethálón egy telek alaprajza látható. Egy kis négyzet a valóságban **1 m²**.',
  question: 'Mekkora a telek **területe**?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [7, 1],
          [5, 4],
          [1, 4]
        ],
        fill: '#bbf7d0',
        stroke: '#166534'
      }
    ]
  },
  options: ['14 m²', '15 m²', '16 m²', '18 m²'],
  answer: '15 m²',
  keywords: ['terület', 'átdarabolás', 'háromszög'],
  solution: `Vágjuk ketté a telket egy függőleges vonallal egy téglalapra és egy derékszögű háromszögre!

- **Bal oldali téglalap:** 4 négyzet széles, 3 sor magas → 4 · 3 = **12 m²**.
- **Jobb oldali háromszög:** pontosan a fele egy 2 × 3-as téglalapnak. A 2 · 3 = 6 négyzet fele: 6 : 2 = **3 m²**.

Összesen: 12 + 3 = **15 m²**.

*Vigyázz: ha a jobb oldali 2 × 3-as téglalapot nem felezed el, 18 m²-t kapsz!*`
},
{
  id: 'G4-A-K-21',
  slotId: 'A-K-21',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.6',
  title: 'Kettős tükrözés a négyzethálón',
  difficulty: 7,
  scenario: 'A **P** pontot először tükrözzük a **piros** függőleges tengelyre, majd az így kapott pontot tükrözzük a **kék** vízszintes tengelyre.',
  question: 'Melyik pontba érkezünk a második tükrözés után?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'line',
        from: [4, 0],
        to: [4, 6],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'line',
        from: [0, 3],
        to: [8, 3],
        color: '#2563eb',
        dashed: true
      },
      {
        kind: 'point',
        at: [2, 5],
        label: 'P',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [6, 1],
        label: 'A',
        color: '#16a34a'
      },
      {
        kind: 'point',
        at: [6, 2],
        label: 'B',
        color: '#d97706'
      },
      {
        kind: 'point',
        at: [5, 1],
        label: 'C',
        color: '#7c3aed'
      },
      {
        kind: 'point',
        at: [7, 1],
        label: 'D',
        color: '#db2777'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'A',
  keywords: ['kettős tükrözés', 'tengelyes tükrözés', 'négyzetháló'],
  solution: `Végezzük el a két tükrözést egymás után!

1. **Tükrözés a piros függőleges tengelyre:** P a piros vonaltól **2** egységre van balra, ezért tükörképe **2** egységre lesz tőle jobbra, ugyanabban a sorban.
2. **Tükrözés a kék vízszintes tengelyre:** ez az új pont a kék vonaltól **2** egységre van felfelé, ezért tükörképe **2** egységre lesz tőle lefelé, ugyanabban az oszlopban.

Így pontosan az **A** pontba érkezünk!`
},
{
  id: 'G4-A-K-22',
  slotId: 'A-K-22',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.5',
  title: 'Igaz vagy hamis a négyszögekről?',
  difficulty: 4,
  scenario: 'Négy tanuló állítást mondott a négyzetről és a téglalapról.',
  question: 'Melyik állítás **hamis**?',
  visual: {
    type: 'figure',
    width: 9,
    height: 4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [3, 1],
          [3, 3],
          [1, 3]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: 'négyzet'
      },
      {
        kind: 'polygon',
        points: [
          [4.5, 1],
          [8, 1],
          [8, 3],
          [4.5, 3]
        ],
        fill: '#dcfce7',
        stroke: '#166534',
        label: 'téglalap'
      }
    ]
  },
  options: [
    'A négyzetnek minden szöge derékszög.',
    'A téglalap szemközti oldalai egyenlő hosszúak.',
    'Minden téglalap egyben négyzet is.',
    'Minden négyzet egyben téglalap is.'
  ],
  answer: 'Minden téglalap egyben négyzet is.',
  keywords: ['négyzet', 'téglalap', 'állítás értékelése'],
  solution: `Nézzük meg, mit jelent a két fogalom!

- **Téglalap:** olyan négyszög, amelynek minden szöge derékszög (szemközti oldalai egyenlők).
- **Négyzet:** olyan téglalap, amelynek **minden oldala egyenlő** hosszú.

Ezért minden négyzet téglalap is, de **nem minden téglalap négyzet** (például a képen látható téglalap hosszabbik oldala nagyobb a rövidebbnél).

A hamis állítás tehát: **Minden téglalap egyben négyzet is.**`
},
{
  id: 'G4-A-K-23',
  slotId: 'A-K-23',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.2',
  title: 'Fakockák pakolása dobozba',
  difficulty: 7,
  scenario: 'Egy téglatest alakú doboz belseje **7 cm** hosszú, **4 cm** széles és **5 cm** magas. **2 cm** élű fakockákat pakolunk bele úgy, hogy a kockákat nem szabad elvágni.',
  question: 'Legfeljebb hány **2 cm** élű fakocka fér a dobozba?',
  visual: {
    type: 'box3d',
    box: {
      l: 7,
      w: 4,
      h: 5
    },
    cubeEdge: 2,
    unit: 'cm'
  },
  options: ['12', '14', '17', '18'],
  answer: '12',
  keywords: ['dobozba pakolás', 'maradék', 'téglatest'],
  solution: `Mivel a kockákat nem lehet elvágni, minden irányban külön nézzük meg, hány egész **2 cm**-es kocka fér el!

- **Hosszában (7 cm):** 3 kocka fér el (3 · 2 = 6 cm, 1 cm üresen marad).
- **Szélességében (4 cm):** 2 kocka fér el (2 · 2 = 4 cm).
- **Magasságában (5 cm):** 2 réteg fér el (2 · 2 = 4 cm, 1 cm üresen marad).

Összesen: 3 · 2 · 2 = **12 fakocka**.

*Vigyázz: nem szabad a doboz térfogatát (140) elosztani a kockáéval (8), mert az üres 1 cm-es résekbe nem fér újabb kocka!*`
},
{
  id: 'G4-A-K-24',
  slotId: 'A-K-24',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.6',
  title: 'Kivágott sarok — hogyan változik a kerület?',
  difficulty: 7,
  scenario: 'Egy **6 cm × 4 cm**-es téglalap alakú kartonlap jobb felső sarkából kivágtunk egy **2 cm × 2 cm**-es négyzetet (a szaggatott rész).',
  question: 'Hogyan változott a kartonlap **kerülete** a kivágás után?',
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
          [5, 3],
          [5, 5],
          [1, 5]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [5, 3],
          [7, 3],
          [7, 5],
          [5, 5]
        ],
        fill: 'none',
        stroke: '#64748b',
        dashed: true
      }
    ]
  },
  options: ['4 cm-rel kisebb lett', '2 cm-rel kisebb lett', 'nem változott', '4 cm-rel nagyobb lett'],
  answer: 'nem változott',
  keywords: ['kerület', 'átdarabolás', 'kivágás'],
  solution: `Számoljuk ki a kerületet a kivágás előtt és után!

- **Előtte:** 6 + 4 + 6 + 4 = **20 cm**.
- **Utána:** alul 6, jobb oldalt 2, befelé 2, felfelé 2, felül 4, bal oldalt 4 → 6 + 2 + 2 + 2 + 4 + 4 = **20 cm**.

A két eltűnt külső szakasz (2 + 2 cm) helyett két pontosan ugyanakkora belső szakasz (2 + 2 cm) keletkezett, ezért a kerület **nem változott**.

*Vigyázz: a terület valóban kisebb lett (4 cm²-rel), de a kerület ugyanannyi maradt!*`
},
{
  id: 'G4-A-K-25',
  slotId: 'A-K-25',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.2',
  title: 'Visszaút a kilátótól a táborba',
  difficulty: 5,
  scenario: 'A cserkészek a táborból (O) indulva elmentek a kilátóhoz: **300 m**-t **nyugatra**, majd **500 m**-t **északra**, végül **100 m**-t **keletre** sétáltak. A kilátótól két egyenes szakaszból álló legrövidebb úton akarnak **visszatérni a táborba**.',
  question: 'Merre és mennyit kell menniük vissza a táborba?',
  visual: {
    type: 'compass',
    center: 'O',
    points: []
  },
  options: [
    '500 m-t délre és 200 m-t keletre',
    '500 m-t délre és 200 m-t nyugatra',
    '500 m-t északra és 200 m-t keletre',
    '500 m-t délre és 400 m-t keletre'
  ],
  answer: '500 m-t délre és 200 m-t keletre',
  keywords: ['égtájak', 'visszaút', 'tájékozódás'],
  solution: `Először nézzük meg, hol van a kilátó a táborhoz képest!

- Nyugat–kelet irányban: 300 m nyugatra, majd 100 m keletre → **200 m-re nyugatra** a tábortól.
- Észak–dél irányban: **500 m-re északra** a tábortól.

A **visszaúthoz** mindkét irányt meg kell fordítani:
- észak helyett **500 m délre**,
- nyugat helyett **200 m keletre**.

A helyes válasz: **500 m-t délre és 200 m-t keletre**.`
},
{
  id: 'G4-A-K-26',
  slotId: 'A-K-26',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.1',
  title: 'Kereszt alakú medál szimmetriatengelyei',
  difficulty: 5,
  scenario: 'Egy szimmetrikus kereszt alakú medált rajzoltunk a négyzethálóra. Szimmetriatengely az az egyenes, amely mentén félbehajtva a két rész pontosan fedi egymást.',
  question: 'Hány **szimmetriatengelye** van ennek az alakzatnak?',
  visual: {
    type: 'figure',
    width: 5,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [3, 1],
          [3, 2],
          [4, 2],
          [4, 3],
          [3, 3],
          [3, 4],
          [2, 4],
          [2, 3],
          [1, 3],
          [1, 2],
          [2, 2]
        ],
        fill: '#fecaca',
        stroke: '#991b1b'
      }
    ]
  },
  options: ['1', '2', '4', '8'],
  answer: '4',
  keywords: ['szimmetria', 'szimmetriatengely', 'tükrözés'],
  solution: `Keressük meg az összes olyan egyenest, amely mentén a kereszt két egyforma félre hajtható!

- **1 függőleges** tengely (középen, fentről lefelé)
- **1 vízszintes** tengely (középen, balról jobbra)
- **2 átlós** tengely (a bal alsó saroktól a jobb felsőig, és a bal felsőtől a jobb alsóig)

Összesen 1 + 1 + 2 = **4 szimmetriatengelye** van.

*Vigyázz: sokan csak a függőleges és a vízszintes tengelyt számolják meg (2), és megfeledkeznek a két átlós hajtásvonalról!*`
},
{
  id: 'G4-A-K-27',
  slotId: 'A-K-27',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Kerti tó területének becslése',
  difficulty: 5,
  scenario: 'A négyzethálón egy kerti tó alaprajza látható. Egy kis négyzet **1 m²**. Becsléskor a teljesen lefedett négyzeteket egésznek, a félig lefedett négyzeteket **félnek** számoljuk.',
  question: 'Mekkora a kerti tó területe?',
  visual: {
    type: 'figure',
    width: 7,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [5, 1],
          [6, 2],
          [6, 3],
          [5, 4],
          [2, 4],
          [1, 3],
          [1, 2]
        ],
        fill: '#bae6fd',
        stroke: '#0369a1'
      }
    ]
  },
  options: ['11 m²', '13 m²', '15 m²', '17 m²'],
  answer: '13 m²',
  keywords: ['terület', 'becslés', 'négyzetháló'],
  solution: `Számoljuk meg külön a teljes és a fél négyzeteket!

- **Teljes négyzetek:** az alsó sorban 3, a középső sorban 5, a felső sorban 3 → 3 + 5 + 3 = **11 teljes négyzet**.
- **Fél négyzetek:** a négy sarokban 1-1 fél négyzet van, vagyis **4 fél négyzet** = 2 egész négyzet.

Összesen 11 + 2 = **13 m²**.

*Vigyázz: a 15 m² a teljes befoglaló téglalap területe (5 · 3 = 15), abból le kell vonni a négy levágott sarkot!*`
},
{
  id: 'G4-A-K-28',
  slotId: 'A-K-28',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.1',
  title: 'Melyikből lesz zárt kocka?',
  difficulty: 4,
  scenario: 'Marci négy alakzatot vágott ki kartonból. Mindegyikből megpróbál egy **zárt kockát** hajtogatni úgy, hogy a négyzetek ne fedjék egymást.',
  question: 'Melyik ábra hajtható össze zárt kockává?',
  visual: {
    type: 'cubeNets'
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'A',
  keywords: ['kockaháló', 'test', 'hajtogatás'],
  solution: `Nézzük meg sorban a négy alakzatot!

- **A:** a 4 négyzetből álló sáv adja a kocka oldallapjait, a két kiálló négyzet pedig az alját és a tetejét → **ebből lesz zárt kocka**.
- **B:** a két kiálló négyzet ugyanazon az oldalon van, ezért hajtogatáskor egymásra fednének.
- **C:** egy 2 × 3-as téglalap, nem hajtható zárt kockává.
- **D:** mind a 6 négyzet egy sorban van, így az alja és a teteje nyitva maradna.

A helyes válasz: **A**.`
},
{
  id: 'G4-A-K-29',
  slotId: 'A-K-29',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Fényképkeret területe',
  difficulty: 5,
  scenario: 'Egy téglalap alakú fényképkeret külső mérete **10 cm × 8 cm**. A közepén egy **6 cm × 4 cm**-es nyílás van a fényképnek.',
  question: 'Hány **cm²** a keret fa részének a területe?',
  visual: {
    type: 'figure',
    width: 12,
    height: 10,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [11, 1],
          [11, 9],
          [1, 9]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [3, 3],
          [9, 3],
          [9, 7],
          [3, 7]
        ],
        fill: '#ffffff',
        stroke: '#92400e',
        label: 'fénykép'
      },
      {
        kind: 'dim',
        from: [1, 9],
        to: [11, 9],
        text: '10 cm',
        offset: 0.5
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 9],
        text: '8 cm',
        offset: 0.7
      },
      {
        kind: 'dim',
        from: [3, 7],
        to: [9, 7],
        text: '6 cm',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [9, 3],
        to: [9, 7],
        text: '4 cm',
        offset: -0.65
      }
    ]
  },
  options: ['24 cm²', '48 cm²', '56 cm²', '80 cm²'],
  answer: '56 cm²',
  keywords: ['terület', 'téglalap', 'kivonás'],
  solution: `Számoljuk ki először a teljes külső téglalap, majd a belső nyílás területét!

- Külső téglalap: 10 · 8 = **80 cm²**
- Fénykép helye: 6 · 4 = **24 cm²**

A keret fa részének területe: 80 − 24 = **56 cm²**.`
},
{
  id: 'G4-A-K-30',
  slotId: 'A-K-30',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.2',
  title: 'Kincskereső útvonal',
  difficulty: 4,
  scenario: 'A kincskereső hajó a **H** pontból indul. Először **4 rácsnyit keletre**, majd **3 rácsnyit északra**, végül **2 rácsnyit nyugatra** hajózik.',
  question: 'Melyik szigetre érkezik a hajó?',
  visual: {
    type: 'treasureMap',
    gridW: 9,
    gridH: 7,
    start: {
      label: 'H',
      x: 2,
      y: 2
    },
    islands: [
      {
        label: 'A',
        x: 4,
        y: 5
      },
      {
        label: 'B',
        x: 6,
        y: 5
      },
      {
        label: 'C',
        x: 4,
        y: 1
      },
      {
        label: 'D',
        x: 8,
        y: 5
      }
    ]
  },
  options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
  answer: 'A sziget',
  keywords: ['égtájak', 'térkép', 'útvonal'],
  solution: `Kövesd lépésről lépésre a hajót az iránytű szerint (É fel, D le, K jobbra, Ny balra)!

1. Indulás: **H** pont (2. oszlop, 2. sor)
2. 4 rácsnyi **keletre** (jobbra): 2 + 4 = 6. oszlop, 2. sor
3. 3 rácsnyi **északra** (fel): 6. oszlop, 2 + 3 = 5. sor (itt van a B sziget)
4. 2 rácsnyi **nyugatra** (balra): 6 − 2 = 4. oszlop, 5. sor

Így a hajó az **A szigetre** érkezik.

*Vigyázz: aki az utolsó lépést elfelejti, a B szigetre jut!*`
},
{
  id: 'G4-A-K-31',
  slotId: 'A-K-31',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Melyik dobozba fér több kocka?',
  difficulty: 5,
  scenario: 'Két dobozba **1 cm élű** kis kockákat pakolunk. A **kék** doboz kocka alakú, éle **4 cm**. A **piros** doboz **5 cm** hosszú, **4 cm** széles és **3 cm** magas.',
  question: 'Melyik dobozba fér több kis kocka, és **mennyivel** több?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék doboz (kocka)',
        formula: '4 cm × 4 cm × 4 cm'
      },
      {
        label: 'Piros doboz (téglatest)',
        formula: '5 cm × 4 cm × 3 cm'
      }
    ]
  },
  options: [
    'A kékbe, 4 kockával több',
    'A pirosba, 4 kockával több',
    'A kékbe, 8 kockával több',
    'Egyenlő sok fér beléjük'
  ],
  answer: 'A kékbe, 4 kockával több',
  keywords: ['térfogat', 'egységkocka', 'összehasonlítás'],
  solution: `Számoljuk ki, hány 1 cm élű kocka fér az egyes dobozokba!

- **Kék doboz:** egy rétegben 4 · 4 = 16 kocka, 4 rétegben 16 · 4 = **64 kocka**.
- **Piros doboz:** egy rétegben 5 · 4 = 20 kocka, 3 rétegben 20 · 3 = **60 kocka**.

A különbség: 64 − 60 = **4 kocka**, tehát **a kékbe fér 4 kockával több**.`
},
{
  id: 'G4-A-K-32',
  slotId: 'A-K-32',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.1',
  title: 'Négy jelzőszámos pont',
  difficulty: 4,
  scenario: 'A négyzethálós térképen négy pontot jelöltünk be: **A(1; 1)**, **B(5; 1)**, **C(5; 5)** és **D(1; 5)**. (Az első szám a jobbra, a második a felfelé lépések száma.)',
  question: 'Milyen síkidomot kapunk, ha sorban összekötjük a négy pontot?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 6,
    points: [
      {
        label: 'A',
        x: 1,
        y: 1
      },
      {
        label: 'B',
        x: 5,
        y: 1
      },
      {
        label: 'C',
        x: 5,
        y: 5
      },
      {
        label: 'D',
        x: 1,
        y: 5
      }
    ]
  },
  options: ['Négyzet', 'Nem négyzet téglalap', 'Háromszög', 'Ötszög'],
  answer: 'Négyzet',
  keywords: ['helymeghatározás', 'jelzőszám', 'négyzet'],
  solution: `Mérjük meg az oldalak hosszát a rácson!

- A-tól B-ig vízszintesen: 5 − 1 = **4 egység**
- B-től C-ig függőlegesen: 5 − 1 = **4 egység**
- C-től D-ig: **4 egység**, D-től A-ig: **4 egység**

A szögek a rácsvonalak miatt derékszögek, és mind a négy oldal egyenlő hosszú, ezért az alakzat egy **négyzet**.`
},
{
  id: 'G4-A-K-33',
  slotId: 'A-K-33',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.1',
  title: 'Szemközti lapok a kockahálón',
  difficulty: 6,
  scenario: 'Egy dobókocka hálóját rajzoltuk le a négyzethálóra, a lapokra számokat írtunk **1-től 6-ig**. Ha összehajtjuk a hálót kockává, minden lapnak lesz egy szemközti párja.',
  question: 'Melyik szám kerül a **2-es** lappal **szembe**?',
  visual: {
    type: 'figure',
    width: 5,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 3],
          [3, 3],
          [3, 4],
          [2, 4]
        ],
        fill: '#fef3c7',
        label: '1'
      },
      {
        kind: 'polygon',
        points: [
          [1, 2],
          [2, 2],
          [2, 3],
          [1, 3]
        ],
        fill: '#fde68a',
        label: '2'
      },
      {
        kind: 'polygon',
        points: [
          [2, 2],
          [3, 2],
          [3, 3],
          [2, 3]
        ],
        fill: '#fef3c7',
        label: '3'
      },
      {
        kind: 'polygon',
        points: [
          [3, 2],
          [4, 2],
          [4, 3],
          [3, 3]
        ],
        fill: '#fef3c7',
        label: '4'
      },
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [3, 1],
          [3, 2],
          [2, 2]
        ],
        fill: '#fef3c7',
        label: '5'
      },
      {
        kind: 'polygon',
        points: [
          [2, 0],
          [3, 0],
          [3, 1],
          [2, 1]
        ],
        fill: '#fef3c7',
        label: '6'
      }
    ]
  },
  options: ['1', '4', '5', '6'],
  answer: '4',
  keywords: ['kockaháló', 'szemközti lap', 'térlátás'],
  solution: `Képzeljük el, hogy a **3-as** lap marad alul az asztalon, a többi lapot pedig felhajtjuk!

- A **2-es** lap lesz a bal oldalfal.
- A **4-es** lap lesz a jobb oldalfal.
- Az **1-es** a hátsó fal, az **5-ös** az elülső fal, a **6-os** pedig a teteje (a 3-assal szemben).

A bal és a jobb oldalfal egymással szemben van, tehát a **2-essel szembe a 4-es** kerül.`
},
{
  id: 'G4-A-K-34',
  slotId: 'A-K-34',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.5',
  title: 'Melyik állítás igaz a szimmetriára?',
  difficulty: 5,
  scenario: 'Zsófi és Bence egy **négyzetről** és egy **hosszúkás téglalapról** vitatkoznak. Mindkettőt papírból vágták ki, és próbálják félbehajtani őket.',
  question: 'Melyik állítás **igaz**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 4,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.7],
          [3.6, 0.7],
          [3.6, 3.3],
          [1, 3.3]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: 'négyzet'
      },
      {
        kind: 'polygon',
        points: [
          [5, 1.1],
          [9.2, 1.1],
          [9.2, 2.9],
          [5, 2.9]
        ],
        fill: '#dcfce7',
        stroke: '#166534',
        label: 'téglalap'
      }
    ]
  },
  options: [
    'A négyzetnek 4, a hosszúkás téglalapnak 2 szimmetriatengelye van.',
    'A négyzetnek és a hosszúkás téglalapnak is 4 szimmetriatengelye van.',
    'A hosszúkás téglalap átlója is szimmetriatengely.',
    'A négyzetnek csak 2 szimmetriatengelye van.'
  ],
  answer: 'A négyzetnek 4, a hosszúkás téglalapnak 2 szimmetriatengelye van.',
  keywords: ['szimmetriatengely', 'négyzet', 'téglalap', 'állítás'],
  solution: `- A **négyzet** félbehajtható függőlegesen, vízszintesen, és mindkét átlója mentén is → **4 szimmetriatengely**.
- A **hosszúkás téglalap** csak függőlegesen és vízszintesen hajtható pontosan félbe → **2 szimmetriatengely**. (Ha átlósan hajtod félbe, a két sarok kilóg, nem fedi egymást!)

Ezért az első állítás az igaz.`
},
{
  id: 'G4-A-K-35',
  slotId: 'A-K-35',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.5',
  title: 'Festett 3×3×3-as kocka',
  difficulty: 7,
  scenario: 'Egy **3 × 3 × 3**-as nagy kockát 27 kis fehér kockából ragasztottunk össze, majd kívülről minden oldalát **pirosra** festettük. Ezután szétszedtük a 27 kis kockára.',
  question: 'Hány kis kockának lett **pontosan 3 lapja** piros?',
  visual: {
    type: 'bigCube',
    n: 3
  },
  options: ['4', '6', '8', '12'],
  answer: '8',
  keywords: ['kocka', 'csúcsok', 'térlátás'],
  solution: `Három festett lapja csak azoknak a kis kockáknak lesz, amelyek a nagy kocka **sarkain (csúcsain)** vannak!

- A felső rétegben **4 sarokkocka** van.
- Az alsó rétegben is **4 sarokkocka** van.

Összesen 4 + 4 = **8 kis kockának** lett pontosan 3 lapja piros.

*Vigyázz: a 12 az élek száma — az élek közepén lévő kis kockáknak csak 2 lapja lesz piros!*`
},
{
  id: 'G4-A-K-36',
  slotId: 'A-K-36',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'Vitorla a négyzethálón',
  difficulty: 6,
  scenario: 'Peti egy derékszögű háromszög alakú vitorlát rajzolt a négyzethálóra. Egy kis négyzet területe **1 cm²**.',
  question: 'Hány **cm²** a vitorla területe?',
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
        fill: '#bae6fd',
        stroke: '#0369a1'
      },
      {
        kind: 'rightAngle',
        at: [1, 1],
        d1: [1, 0],
        d2: [0, 1]
      }
    ]
  },
  options: ['10 cm²', '12 cm²', '18 cm²', '24 cm²'],
  answer: '12 cm²',
  keywords: ['terület', 'háromszög', 'felezés'],
  solution: `Egészítsük ki a háromszöget egy téglalappá!

- A téglalap 6 négyzet széles és 4 négyzet magas: 6 · 4 = **24 cm²**.
- A háromszög pontosan ennek a téglalapnak a **fele**.

A vitorla területe: 24 : 2 = **12 cm²**.

*Vigyázz: a 24 cm² az egész téglalap területe — a háromszöghöz el kell felezni!*`
},
{
  id: 'G4-A-K-37',
  slotId: 'A-K-37',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.2',
  title: 'Hiányzó kockák a téglatesthez',
  difficulty: 6,
  scenario: 'Boti **1 cm élű** kis kockákból rakta össze az ábrán látható építményt. Ki szeretné egészíteni egy teljes, tömör **3 × 2 × 2**-es téglatestté (3 kocka széles, 2 kocka mély, 2 kocka magas).',
  question: '**Legalább hány** új kis kockát kell még hozzátennie?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 2, 1],
      [1, 1, 0]
    ],
    front: true
  },
  options: ['4', '5', '6', '7'],
  answer: '5',
  keywords: ['kockaépítmény', 'befoglaló test', 'kiegészítés'],
  solution: `Számoljuk meg, hány kocka kell összesen, és hány van már meg!

- A teljes **3 × 2 × 2**-es téglatesthez 3 · 2 · 2 = **12 kocka** kell.
- Ami már megvan oszloponként:
  - hátsó sor: 2 + 2 + 1 = 5 kocka
  - első sor: 1 + 1 + 0 = 2 kocka
  - együtt: 5 + 2 = **7 kocka**.

Hiányzik még: 12 − 7 = **5 kocka**.`
},
{
  id: 'G4-A-K-38',
  slotId: 'A-K-38',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.1',
  thinkingSub: '3.4',
  title: 'Hazaút a sétából',
  difficulty: 6,
  scenario: 'Dóra a házuktól (**H**) indul sétálni a rácson: megy **3 saroknyit keletre**, aztán **4 saroknyit északra**, majd **1 saroknyit nyugatra**, végül **1 saroknyit délre**.',
  question: 'Merre és mennyit kell mennie innen, hogy visszajusson a **H** ponthoz?',
  visual: {
    type: 'figure',
    width: 8,
    height: 7,
    grid: true,
    shapes: [
      {
        kind: 'point',
        at: [2, 1],
        label: 'H',
        color: '#ef4444'
      },
      {
        kind: 'line',
        from: [7, 5.4],
        to: [7, 6.5],
        color: '#ef4444',
        arrow: true,
        width: 2
      },
      {
        kind: 'text',
        at: [7, 6.8],
        text: 'É',
        color: '#ef4444',
        size: 12
      },
      {
        kind: 'text',
        at: [7, 5.1],
        text: 'D',
        color: '#475569',
        size: 11
      },
      {
        kind: 'text',
        at: [6.3, 5.95],
        text: 'Ny',
        color: '#475569',
        size: 11
      },
      {
        kind: 'text',
        at: [7.65, 5.95],
        text: 'K',
        color: '#475569',
        size: 11
      }
    ]
  },
  options: [
    '2 saroknyit nyugatra és 3 saroknyit délre',
    '2 saroknyit keletre és 3 saroknyit északra',
    '4 saroknyit nyugatra és 5 saroknyit délre',
    '3 saroknyit nyugatra és 2 saroknyit délre'
  ],
  answer: '2 saroknyit nyugatra és 3 saroknyit délre',
  keywords: ['égtájak', 'visszatérés', 'útvonal'],
  solution: `Nézzük meg külön a kelet–nyugati és az észak–déli elmozdulást!

- **Kelet–nyugat:** 3 keletre, majd 1 nyugatra → végül 3 − 1 = **2 saroknyival keletebbre** van a háztól.
- **Észak–dél:** 4 északra, majd 1 délre → végül 4 − 1 = **3 saroknyival északabbra** van a háztól.

Ahhoz, hogy visszajusson a H ponthoz, ennek az ellenkezőjét kell megtennie: **2 saroknyit nyugatra és 3 saroknyit délre**.`
},
{
  id: 'G4-A-K-39',
  slotId: 'A-K-39',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Kerti medence csempézése',
  difficulty: 7,
  scenario: 'Egy téglatest alakú kis kerti medence **4 m** hosszú, **3 m** széles és **1 m** mély. Az **alját** és a **négy oldalfalát** belülről 1 m²-es lapokkal burkolják (a teteje nyitott).',
  question: 'Hány **m²** burkolólapra van szükség összesen?',
  visual: {
    type: 'box3d',
    box: {
      l: 4,
      w: 3,
      h: 1
    },
    cubeEdge: null,
    unit: 'm'
  },
  options: ['12 m²', '20 m²', '26 m²', '38 m²'],
  answer: '26 m²',
  keywords: ['felszín', 'téglatest', 'terület'],
  solution: `Számoljuk ki külön az alját és a négy oldalfalat!

- **Alja:** 4 · 3 = **12 m²**
- **Két hosszabb oldalfal:** 2 · (4 · 1) = **8 m²**
- **Két rövidebb oldalfal:** 2 · (3 · 1) = **6 m²**

Összesen: 12 + 8 + 6 = **26 m²**.

*Vigyázz: a 38 m² akkor jönne ki, ha a medence nyitott tetejét is leburkolnánk!*`
},
{
  id: 'G4-A-K-40',
  slotId: 'A-K-40',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.1',
  thinkingSub: '3.5',
  title: 'Melyik állítás hamis a síkidomokra?',
  difficulty: 5,
  scenario: 'A táblára négy síkidomot rajzoltunk: egy négyzetet, egy hosszúkás téglalapot, egy háromszöget és egy szabályos hatszöget.',
  question: 'Melyik állítás **hamis** (NEM igaz)?',
  visual: {
    type: 'figure',
    width: 12,
    height: 3.5,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 0.75],
          [2.5, 0.75],
          [2.5, 2.75],
          [0.5, 2.75]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [3.3, 1],
          [6.1, 1],
          [6.1, 2.5],
          [3.3, 2.5]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'polygon',
        points: [
          [6.9, 0.75],
          [9.1, 0.75],
          [8, 2.75]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [11.7, 1.75],
          [11.2, 2.62],
          [10.2, 2.62],
          [9.7, 1.75],
          [10.2, 0.88],
          [11.2, 0.88]
        ],
        fill: '#fce7f3',
        stroke: '#9d174d'
      }
    ]
  },
  options: [
    'Minden négyzet egyben téglalap is.',
    'A háromszögnek 3 csúcsa és 3 oldala van.',
    'A szabályos hatszög mind a 6 oldala egyenlő hosszú.',
    'Minden téglalapnak egyenlő hosszú mind a 4 oldala.'
  ],
  answer: 'Minden téglalapnak egyenlő hosszú mind a 4 oldala.',
  keywords: ['síkidomok', 'tulajdonságok', 'állítás'],
  solution: `Vizsgáljuk meg mindegyik állítást!

- **Igaz:** minden négyzetnek 4 derékszöge van, ezért minden négyzet egyben téglalap is.
- **Igaz:** a háromszögnek 3 csúcsa és 3 oldala van.
- **Igaz:** a szabályos sokszögek minden oldala egyenlő hosszú.
- **Hamis:** egy hosszúkás téglalapnak csak a szemközti oldalai egyenlők, a szomszédos oldalai különböző hosszúak.

Tehát az utolsó állítás hamis.`
},
{
  id: 'G4-A-K-41',
  slotId: 'A-K-41',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.2',
  thinkingSub: '3.6',
  title: 'Nagyobb kockák a dobozban',
  difficulty: 7,
  scenario: 'Egy doboz belseje **7 cm** hosszú, **4 cm** széles és **4 cm** magas. **2 cm élű** fakockákat pakolunk bele úgy, hogy a doboz tetejét le tudjuk zárni.',
  question: '**Legfeljebb hány** 2 cm élű fakocka fér a dobozba?',
  visual: {
    type: 'box3d',
    box: {
      l: 7,
      w: 4,
      h: 4
    },
    cubeEdge: 2,
    unit: 'cm'
  },
  options: ['10', '12', '14', '16'],
  answer: '12',
  keywords: ['pakolás', 'kocka', 'maradék', 'térfogat'],
  solution: `Nézzük meg külön-külön, hány **2 cm élű** kocka fér el az egyes irányokban!

- **Hosszában (7 cm):** 3 kocka fér el (3 · 2 = 6 cm), a maradék 1 cm-be nem fér új kocka.
- **Szélességében (4 cm):** 4 : 2 = **2 kocka**.
- **Magasságában (4 cm):** 4 : 2 = **2 réteg**.

Összesen: 3 · 2 · 2 = **12 fakocka**.

*Vigyázz: ha a térfogatokat osztanád el (112 : 8 = 14), az becsapna, mert a megmaradó 1 cm-es résbe nem lehet kettévágni egy fakockát!*`
},
{
  id: 'G4-A-K-42',
  slotId: 'A-K-42',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.1',
  title: 'Félbehajtott papír kivágása',
  difficulty: 6,
  scenario: 'Anna egy téglalap alakú papírlapot középen **függőlegesen félbehajtott** a piros szaggatott vonal mentén, majd a hajtásvonalon egy kis **háromszöget** vágott ki belőle (az ábrán a fehér rész).',
  question: 'Milyen alakú lyuk lesz a papír közepén, ha Anna **kinyitja** a lapot?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [3, 1],
          [5.4, 1],
          [5.4, 5],
          [3, 5]
        ],
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [3, 2],
          [4.2, 3],
          [3, 4]
        ],
        fill: '#ffffff',
        stroke: '#1e40af',
        dashed: true
      },
      {
        kind: 'line',
        from: [3, 0.4],
        to: [3, 5.6],
        color: '#ef4444',
        dashed: true,
        width: 2
      },
      {
        kind: 'text',
        at: [3, 5.8],
        text: 'hajtásvonal',
        color: '#ef4444',
        size: 11
      }
    ]
  },
  options: ['Háromszög', 'Rombusz (gyémánt alakú négyszög)', 'Kör', 'Két külön háromszög'],
  answer: 'Rombusz (gyémánt alakú négyszög)',
  keywords: ['szimmetria', 'papírhajtás', 'tükrözés'],
  solution: `A hajtásvonal a tükörtengely. Amikor Anna kinyitja a papírt, a kivágott háromszög másik oldalon megjelenik a tükörképe is.

A két háromszög a hajtásvonal mentén összeér, így együtt egy **rombusz (gyémánt alakú négyszög)** alakú lyukat alkotnak.`
},
{
  id: 'G4-A-K-43',
  slotId: 'A-K-43',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.1',
  thinkingSub: '3.2',
  title: 'Kockaháló kerülete',
  difficulty: 6,
  scenario: 'Egy **3 cm élű** kockának lerajzoltuk a kereszt alakú hálóját, amely 6 egyforma négyzetből áll.',
  question: 'Hány **cm** ennek a kiterített hálónak a **kerülete** (a külső körvonala)?',
  visual: {
    type: 'figure',
    width: 5,
    height: 6,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 4],
          [3, 4],
          [3, 5],
          [2, 5]
        ],
        fill: '#fef3c7'
      },
      {
        kind: 'polygon',
        points: [
          [1, 3],
          [2, 3],
          [2, 4],
          [1, 4]
        ],
        fill: '#fef3c7'
      },
      {
        kind: 'polygon',
        points: [
          [2, 3],
          [3, 3],
          [3, 4],
          [2, 4]
        ],
        fill: '#fef3c7'
      },
      {
        kind: 'polygon',
        points: [
          [3, 3],
          [4, 3],
          [4, 4],
          [3, 4]
        ],
        fill: '#fef3c7'
      },
      {
        kind: 'polygon',
        points: [
          [2, 2],
          [3, 2],
          [3, 3],
          [2, 3]
        ],
        fill: '#fef3c7'
      },
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [3, 1],
          [3, 2],
          [2, 2]
        ],
        fill: '#fef3c7'
      },
      {
        kind: 'dim',
        from: [2, 5],
        to: [3, 5],
        text: '3 cm',
        offset: 0.4
      }
    ]
  },
  options: ['36 cm', '42 cm', '48 cm', '54 cm'],
  answer: '42 cm',
  keywords: ['kockaháló', 'kerület', 'négyzet'],
  solution: `Számoljuk meg, hány darab **3 cm-es** szakasz alkotja a háló külső határát!

Körbehaladva a külső körvonalon pontosan **14 négyzetoldalt** számolhatunk meg (a belső közös vonalak nem számítanak bele a kerületbe).

A háló kerülete: 14 · 3 = **42 cm**.

*Vigyázz: a 36 cm a kocka 12 élének az összege, az 54 cm² pedig a háló területe lenne!*`
},
{
  id: 'G4-A-K-44',
  slotId: 'A-K-44',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.3',
  title: 'A téglalap hiányzó csúcsa',
  difficulty: 5,
  scenario: 'A négyzethálón egy téglalap három csúcsát jelöltük be: **A(1; 2)**, **B(6; 2)** és **C(6; 5)**. (Az első szám a jobbra, a második a felfelé lépések száma.)',
  question: 'Mi a téglalap negyedik csúcsának (**D**) jelzőszáma?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 7,
    yMin: 0,
    yMax: 6,
    points: [
      {
        label: 'A',
        x: 1,
        y: 2
      },
      {
        label: 'B',
        x: 6,
        y: 2
      },
      {
        label: 'C',
        x: 6,
        y: 5
      }
    ],
    lines: [
      {
        x1: 1,
        y1: 2,
        x2: 6,
        y2: 2,
        color: '#2563eb'
      },
      {
        x1: 6,
        y1: 2,
        x2: 6,
        y2: 5,
        color: '#2563eb'
      }
    ]
  },
  options: ['(1; 5)', '(5; 1)', '(2; 5)', '(1; 6)'],
  answer: '(1; 5)',
  keywords: ['helymeghatározás', 'jelzőszám', 'téglalap'],
  solution: `A D csúcsnak pontosan az **A** pont fölött és a **C** ponttal egy magasságban kell lennie!

- Az A pont az **1.** oszlopban van → a D első jelzőszáma **1**.
- A C pont az **5.** sorban van → a D második jelzőszáma **5**.

A negyedik csúcs jelzőszáma tehát **(1; 5)**.

*Vigyázz: az (5; 1) pontnál felcserélődött a két jelzőszám!*`
},
{
  id: 'G4-A-K-45',
  slotId: 'A-K-45',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.6',
  title: 'Elfordított négyzet a négyzetben',
  difficulty: 7,
  scenario: 'Egy **6 cm × 6 cm**-es nagy négyzet oldalainak felezőpontjait összekötöttük, így kaptuk a kék, elfordított négyzetet.',
  question: 'Hány **cm²** a kék négyzet területe?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0],
          [6, 0],
          [6, 6],
          [0, 6]
        ],
        fill: '#f8fafc',
        stroke: '#334155'
      },
      {
        kind: 'polygon',
        points: [
          [3, 0],
          [6, 3],
          [3, 6],
          [0, 3]
        ],
        fill: '#93c5fd',
        stroke: '#1e40af'
      }
    ]
  },
  options: ['12 cm²', '18 cm²', '24 cm²', '36 cm²'],
  answer: '18 cm²',
  keywords: ['terület', 'átdarabolás', 'négyzet'],
  solution: `Számoljuk ki a nagy négyzet területét, majd hasonlítsuk össze a kék résszel!

- A nagy négyzet területe: 6 · 6 = **36 cm²**.
- Ha a négy fehér sarokháromszöget behajtjuk a kék négyzet belsejébe, pontosan lefedik a kék négyzetet!
- Vagyis a kék négyzet pontosan a nagy négyzet **fele**: 36 : 2 = **18 cm²**.`
},
{
  id: 'G4-A-K-46',
  slotId: 'A-K-46',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.3',
  thinkingSub: '3.2',
  title: 'L-alakú játszótér burkolása',
  difficulty: 6,
  scenario: 'Az ábrán egy L-alakú játszótér alaprajza látható. A gumiburkolatból **1 m²** ára **200 Ft**.',
  question: 'Mennyibe kerül a teljes játszótér leburkolása?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 7,
      h: 5
    },
    cut: {
      w: 3,
      h: 2
    },
    unit: 'm'
  },
  options: ['4800 Ft', '5800 Ft', '6400 Ft', '7000 Ft'],
  answer: '5800 Ft',
  keywords: ['terület', 'összetett alakzat', 'szorzás'],
  solution: `Először számoljuk ki a játszótér területét!

- A teljes nagy téglalap: 7 · 5 = **35 m²**.
- A kivágott sarok téglalapja 3 m széles és 5 − 3 = 2 m magas: 3 · 2 = **6 m²**.
- A játszótér területe: 35 − 6 = **29 m²**.

A burkolat ára: 29 · 200 = **5800 Ft**.

*Vigyázz: a 4800 Ft a kerülettel számolt eredmény (24 · 200), a 7000 Ft pedig a kivágott részt nem vonta le!*`
},
{
  id: 'G4-A-K-47',
  slotId: 'A-K-47',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Félig megtöltött doboz',
  difficulty: 5,
  scenario: 'Egy téglatest alakú doboz **6 cm** hosszú, **5 cm** széles és **4 cm** magas. A doboznak pontosan a **felét** töltöttük meg **1 cm élű** cukorkockákkal.',
  question: 'Hány cukorkocka van most a dobozban?',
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
  options: ['30 db', '48 db', '60 db', '120 db'],
  answer: '60 db',
  keywords: ['térfogat', 'felezés', 'egységkocka'],
  solution: `Számoljuk ki, hány kocka férne a teljes dobozba!

- Egy rétegben: 6 · 5 = **30 kocka**.
- A 4 rétegben összesen: 30 · 4 = **120 kocka**.

Mivel a doboz csak **félig** van tele: 120 : 2 = **60 cukorkocka** van benne.`
},
{
  id: 'G4-A-K-48',
  slotId: 'A-K-48',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.2.4',
  thinkingSub: '3.2',
  title: 'Ajándékdoboz átkötése szalaggal',
  difficulty: 6,
  scenario: 'Egy kocka alakú ajándékdoboz éle **15 cm**. Keresztben körbekötjük szalaggal (kétszer kerüli meg a dobozt az alján, a tetején és az oldallapjain), a tetején pedig még **20 cm** szalag kell a masnira.',
  question: 'Hány **cm** szalagra van szükség összesen?',
  visual: {
    type: 'box3d',
    box: {
      l: 15,
      w: 15,
      h: 15
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['80 cm', '120 cm', '140 cm', '180 cm'],
  answer: '140 cm',
  keywords: ['kocka', 'élek', 'kerület'],
  solution: `Számoljuk meg, hányszor fut végig a szalag egy 15 cm-es lapon!

- Egy körbekötés 4 lapon halad át (teteje, jobb oldala, alja, bal oldala): 4 · 15 = **60 cm**.
- A keresztben átkötéshez két ilyen kör kell: 2 · 60 = **120 cm**.
- Ehhez jön a masni: 120 + 20 = **140 cm**.

*Vigyázz: aki a masnit elfelejti, 120 cm-t kap; aki az alját és a hátsó oldalakat kihagyja, 80 cm-t!*`
},
{
  id: 'G4-A-K-49',
  slotId: 'A-K-49',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.1.2',
  thinkingSub: '3.3',
  title: 'Tükrözött alakzat kerülete',
  difficulty: 6,
  scenario: 'A négyzethálóra egy szimmetrikus alakzat **bal felét** rajzoltuk le. A piros szaggatott vonal a tükörtengely. Egy kis négyzet oldala **1 cm**.',
  question: 'Hány **cm** lesz a **teljes** (tükrözéssel kiegészített) alakzat **kerülete**?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [4, 1],
          [2, 1],
          [2, 2],
          [1, 2],
          [1, 4],
          [2, 4],
          [2, 5],
          [4, 5]
        ],
        fill: '#ddd6fe',
        stroke: '#5b21b6'
      },
      {
        kind: 'line',
        from: [4, 0],
        to: [4, 6],
        color: '#ef4444',
        dashed: true,
        width: 2
      }
    ]
  },
  options: ['14 cm', '20 cm', '24 cm', '28 cm'],
  answer: '20 cm',
  keywords: ['tükrözés', 'szimmetria', 'kerület'],
  solution: `Számoljuk meg a bal fél **külső** határvonalának hosszát (a piros tükörtengelyt ne számoljuk bele, mert az a teljes alakzat belsejébe kerül)!

- Alul: 2 cm
- Lépcsőn felfelé: 1 + 1 + 2 + 1 + 1 = 6 cm
- Felül: 2 cm
- Bal fél külső vonala együtt: 2 + 6 + 2 = **10 cm**.

A jobb fél ennek pontos tükörképe, tehát az is **10 cm**.
A teljes alakzat kerülete: 10 + 10 = **20 cm**.

*Vigyázz: ha a piros tengely 4 cm-es szakaszát is beleszámolnád mindkét félnél, 28 cm-t kapnál!*`
},
{
  id: 'G4-A-K-50',
  slotId: 'A-K-50',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'K',
  contentSub: '3.3.3',
  thinkingSub: '3.4',
  title: 'Pont tükrözése a rácson',
  difficulty: 7,
  scenario: 'A négyzethálón a piros szaggatott egyenes a tükörtengely (a **4-es** oszlop vonalán fut). A **P(1; 3)** pontot tükrözzük erre a tengelyre, így kapjuk a **P\'** pontot.',
  question: 'Mi a **P\'** pont jelzőszáma?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 6,
    points: [
      {
        label: 'P',
        x: 1,
        y: 3
      }
    ],
    lines: [
      {
        x1: 4,
        y1: 0,
        x2: 4,
        y2: 6,
        color: '#ef4444',
        dashed: true
      }
    ]
  },
  options: ['(7; 3)', '(5; 3)', '(3; 7)', '(7; 4)'],
  answer: '(7; 3)',
  keywords: ['tükrözés', 'jelzőszám', 'helymeghatározás'],
  solution: `Tükrözéskor a tükörkép ugyanolyan távol van a tengelytől, csak a másik oldalon, és ugyanabban a magasságban marad!

- A **P** pont az 1-es oszlopban, a tengely a 4-es oszlopban van → távolságuk 4 − 1 = **3 egység**.
- A tengelytől 3 egységgel jobbra: 4 + 3 = **7-es oszlop**.
- A magasság (második jelzőszám) változatlanul **3** marad.

A tükörkép jelzőszáma tehát **(7; 3)**.`
},
{
  id: 'G4-A-T-01',
  slotId: 'A-T-01',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Tükörkép a függőleges tükörben',
  difficulty: 2,
  scenario: 'Zsófi egy kartonlapra nagy **P** betűt rajzolt (A ábra), majd egy függőlegesen álló tükör elé tartotta.',
  question: 'Melyik ábra mutatja a **P** betű tükörképét a függőleges tükörben?',
  visual: {
    type: 'mirrorChoice',
    letter: 'P',
    axis: 'vertical'
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['tengelyes tükrözés', 'tükörkép', 'szimmetria'],
  solution: `A függőleges tükörben a bal és a jobb oldal felcserélődik, a betű teteje viszont felül marad.

A **P** betű pocakja az eredetin jobbra néz, ezért a tükörképben **balra** néz és felül marad: ez a **C** ábra.`
},
{
  id: 'G4-A-T-02',
  slotId: 'A-T-02',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.6',
  title: 'Iránytű a táborban',
  difficulty: 2,
  scenario: 'Az ábrán a középső **T** pont a táborhely, az **A, B, C, D** betűk pedig a környék állomásait jelölik.',
  question: 'Melyik állomás van a táborhelytől **délkeletre**?',
  visual: {
    type: 'compass',
    center: 'T',
    points: [
      {
        label: 'A',
        direction: 'N'
      },
      {
        label: 'B',
        direction: 'E'
      },
      {
        label: 'C',
        direction: 'SE'
      },
      {
        label: 'D',
        direction: 'W'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['égtájak', 'iránytű', 'tájékozódás'],
  solution: `A **délkelet** a dél (D, lefelé) és a kelet (K, jobbra) között, vagyis **jobbra lefelé** található.

Ebben az irányban a **C** állomás van.`
},
{
  id: 'G4-A-T-03',
  slotId: 'A-T-03',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.1',
  title: 'Melyik az ötszög?',
  difficulty: 1,
  scenario: 'Máté négy különböző sokszöget vágott ki színes papírból, és betűkkel jelölte meg őket.',
  question: 'Melyik betűvel jelölt síkidom **ötszög**?',
  visual: {
    type: 'figure',
    width: 12,
    height: 4,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 1],
          [2.5, 1],
          [1.5, 3]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af',
        label: 'A'
      },
      {
        kind: 'polygon',
        points: [
          [3.5, 1],
          [5.5, 1],
          [5.5, 3],
          [3.5, 3]
        ],
        fill: '#dcfce7',
        stroke: '#166534',
        label: 'B'
      },
      {
        kind: 'polygon',
        points: [
          [6.8, 1],
          [8.2, 1],
          [8.6, 2.2],
          [7.5, 3.1],
          [6.4, 2.2]
        ],
        fill: '#fef3c7',
        stroke: '#92400e',
        label: 'C'
      },
      {
        kind: 'polygon',
        points: [
          [9.8, 1],
          [11, 1],
          [11.6, 2],
          [11, 3],
          [9.8, 3],
          [9.2, 2]
        ],
        fill: '#fce7f3',
        stroke: '#9d174d',
        label: 'D'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['sokszög', 'ötszög', 'síkidom'],
  solution: `Számoljuk meg a síkidomok oldalait:
- **A**: 3 oldal (háromszög)
- **B**: 4 oldal (négyszög)
- **C**: 5 oldal (**ötszög**)
- **D**: 6 oldal (hatszög)

Az ötszög tehát a **C** alakzat.`
},
{
  id: 'G4-A-T-04',
  slotId: 'A-T-04',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Kocka hálója',
  difficulty: 4,
  scenario: 'Lili kartonpapírból szeretne egy dobókockát összehajtogatni. Négy kivágott mintát rajzolt le.',
  question: 'Melyik mintából hajtogatható össze **kocka** átfedés nélkül?',
  visual: {
    type: 'cubeNets'
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'A',
  keywords: ['kocka', 'testháló', 'hajtogatás'],
  solution: `Egy kockának 6 négyzet alakú lapja van, amelyek hajtogatáskor nem fedhetik egymást.

- A **C** egyetlen téglalap, a **D** hat négyzet egy sorban (nem ad alapot és tetőt), a **B**-nél pedig két lap egymásra hajlik.
- Az **A** (kereszt alakú háló) pontosan összeáll egy kockává.`
},
{
  id: 'G4-A-T-05',
  slotId: 'A-T-05',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Képeslap kerülete',
  difficulty: 1,
  scenario: 'Bence egy téglalap alakú képeslap szélét színes szalaggal díszíti körbe. A lap **12 cm** hosszú és **8 cm** széles.',
  question: 'Mekkora a képeslap **kerülete**?',
  visual: {
    type: 'rectangle',
    widthM: 12,
    heightM: 8,
    unit: 'cm',
    label: 'képeslap',
    fill: '#fef3c7'
  },
  options: ['20 cm', '32 cm', '40 cm', '96 cm'],
  answer: '40 cm',
  keywords: ['kerület', 'téglalap'],
  solution: `A téglalap kerületéhez összeadjuk mind a négy oldalának hosszát:

12 + 8 + 12 + 8 = **40 cm**.`
},
{
  id: 'G4-A-T-06',
  slotId: 'A-T-06',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Színes papírlap területe',
  difficulty: 2,
  scenario: 'Anna egy **9 cm** hosszú és **4 cm** széles téglalap alakú színes papírlapot vágott ki.',
  question: 'Mekkora a papírlap **területe**?',
  visual: {
    type: 'rectangle',
    widthM: 9,
    heightM: 4,
    unit: 'cm',
    label: 'papírlap',
    fill: '#fde68a'
  },
  options: ['13 cm²', '26 cm²', '36 cm²', '40 cm²'],
  answer: '36 cm²',
  keywords: ['terület', 'téglalap'],
  solution: `A téglalap területét úgy kapjuk meg, hogy összeszorozzuk a két szomszédos oldalát:

9 · 4 = **36 cm²**.`
},
{
  id: 'G4-A-T-07',
  slotId: 'A-T-07',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.3',
  title: 'Ellentétes égtáj',
  difficulty: 1,
  scenario: 'Marci a kiránduláson pontosan **észak** felé néz, majd megfordul az ellenkező irányba.',
  question: 'Melyik égtáj felé néz most Marci?',
  visual: {
    type: 'compass',
    center: '•',
    points: []
  },
  options: ['Észak', 'Dél', 'Kelet', 'Nyugat'],
  answer: 'Dél',
  keywords: ['égtájak', 'irányok', 'tájékozódás'],
  solution: `Az iránytűn **északkal** (É) szemben pontosan **dél** (D) található.

Marci tehát **dél** felé néz.`
},
{
  id: 'G4-A-T-08',
  slotId: 'A-T-08',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kis zászló kerülete',
  difficulty: 2,
  scenario: 'Egy háromszög alakú kis zászló mindhárom oldala **7 cm** hosszú.',
  question: 'Hány centiméter a zászló **kerülete**?',
  visual: {
    type: 'triangle',
    base: 7,
    side: 7,
    unit: 'cm'
  },
  options: ['14 cm', '21 cm', '28 cm', '49 cm'],
  answer: '21 cm',
  keywords: ['kerület', 'háromszög'],
  solution: `A háromszög kerülete a három oldal hosszának összege:

7 + 7 + 7 = 3 · 7 = **21 cm**.`
},
{
  id: 'G4-A-T-09',
  slotId: 'A-T-09',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Pont keresése a rácson',
  difficulty: 2,
  scenario: 'A négyzethálón az **első** szám azt mutatja, hányat lépünk **jobbra**, a **második** pedig azt, hányat **felfelé** a bal alsó saroktól.',
  question: 'Melyik pont található a **(4; 3)** helyen?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'A',
        x: 1,
        y: 4
      },
      {
        label: 'B',
        x: 4,
        y: 1
      },
      {
        label: 'C',
        x: 4,
        y: 3
      },
      {
        label: 'D',
        x: 3,
        y: 4
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['helymeghatározás', 'jelzőszám', 'rács'],
  solution: `A bal alsó sarokból indulva lépjünk **4-et jobbra** és **3-at felfelé**.

Ott a **C** pont található.`
},
{
  id: 'G4-A-T-10',
  slotId: 'A-T-10',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.2',
  title: 'Melyik a tükörtengely?',
  difficulty: 2,
  scenario: 'Mindegyik kék síkidomon húztunk egy piros szaggatott vonalat.',
  question: 'Melyik ábrán **tükörtengelye** a piros vonal a síkidomnak?',
  visual: {
    type: 'figure',
    width: 12,
    height: 4,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.4, 1],
          [2.4, 1],
          [2.4, 2.8],
          [0.4, 2.8]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'line',
        from: [1, 0.6],
        to: [1, 3.2],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'text',
        at: [1.4, 0.3],
        text: 'A',
        bold: true
      },
      {
        kind: 'polygon',
        points: [
          [3.4, 1],
          [5.4, 1],
          [5.4, 2.8],
          [3.4, 2.8]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'line',
        from: [4.4, 0.6],
        to: [4.4, 3.2],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'text',
        at: [4.4, 0.3],
        text: 'B',
        bold: true
      },
      {
        kind: 'polygon',
        points: [
          [6.4, 1],
          [8.4, 1],
          [6.4, 2.8]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'line',
        from: [7.4, 0.6],
        to: [7.4, 3.2],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'text',
        at: [7.4, 0.3],
        text: 'C',
        bold: true
      },
      {
        kind: 'polygon',
        points: [
          [9.4, 1],
          [11.4, 1],
          [11.4, 1.8],
          [10.2, 1.8],
          [10.2, 2.8],
          [9.4, 2.8]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      },
      {
        kind: 'line',
        from: [10.4, 0.6],
        to: [10.4, 3.2],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'text',
        at: [10.4, 0.3],
        text: 'D',
        bold: true
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['szimmetriatengely', 'tükörtengely', 'szimmetria'],
  solution: `Akkor tükörtengely a piros vonal, ha mentén félbehajtva a két rész pontosan fedi egymást.

Ez csak a **B** ábrán igaz, ahol a vonal pontosan kettéfelezi a téglalapot.`
},
{
  id: 'G4-A-T-11',
  slotId: 'A-T-11',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.1',
  title: 'Kocka élei szívószálból',
  difficulty: 2,
  scenario: 'Dóri szívószálakból és gyurmagolyókból egy **kocka** vázát építi meg. Minden élhez 1 szívószálat használ.',
  question: 'Hány **éle** van egy kockának, vagyis hány szívószál kell hozzá?',
  visual: {
    type: 'box3d',
    box: {
      l: 3,
      w: 3,
      h: 3
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['6 db', '8 db', '10 db', '12 db'],
  answer: '12 db',
  keywords: ['kocka', 'él', 'testek'],
  solution: `A kockának:
- alul **4** éle,
- felül **4** éle,
- oldalt pedig **4** álló éle van.

Összesen 4 + 4 + 4 = **12 éle** van, tehát **12 db** szívószál kell.`
},
{
  id: 'G4-A-T-12',
  slotId: 'A-T-12',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Kiskockákból épített nagy kocka',
  difficulty: 3,
  scenario: 'Peti egyforma kis fakockákból összerakott egy **2 × 2 × 2**-es nagy kockát.',
  question: 'Hány kis fakockát használt fel összesen?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 2],
      [2, 2]
    ],
    front: true
  },
  options: ['4 db', '6 db', '8 db', '12 db'],
  answer: '8 db',
  keywords: ['kocka', 'egységkocka', 'térfogat'],
  solution: `Az alsó rétegben 2 · 2 = **4** kis kocka van.

Mivel 2 réteg áll egymáson, összesen 4 · 2 = **8 db** kis fakockát használt fel.`
},
{
  id: 'G4-A-T-13',
  slotId: 'A-T-13',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Fali csempe területe',
  difficulty: 2,
  scenario: 'Egy téglalap alakú fali csempe **8 cm** hosszú és **6 cm** széles.',
  question: 'Mekkora egy csempe **területe**?',
  visual: {
    type: 'rectangle',
    widthM: 8,
    heightM: 6,
    unit: 'cm',
    label: 'csempe',
    fill: '#e0f2fe'
  },
  options: ['14 cm²', '28 cm²', '42 cm²', '48 cm²'],
  answer: '48 cm²',
  keywords: ['terület', 'téglalap'],
  solution: `A téglalap területe a két oldal szorzata:

8 · 6 = **48 cm²**.`
},
{
  id: 'G4-A-T-14',
  slotId: 'A-T-14',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.2',
  title: 'Derékszög a faliórán',
  difficulty: 2,
  scenario: 'Az ábrán négy falióra mutat különböző egész órákat.',
  question: 'Melyik órán zár be a két mutató pontosan **derékszöget**?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'A',
        h: 2,
        m: 0
      },
      {
        label: 'B',
        h: 3,
        m: 0
      },
      {
        label: 'C',
        h: 5,
        m: 0
      },
      {
        label: 'D',
        h: 6,
        m: 0
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['derékszög', 'óra', 'szög'],
  solution: `A derékszög olyan, mint egy papírlap sarka (a körlap negyede).

**3 órakor** a nagymutató felfelé (12-re), a kismutató jobbra (3-ra) mutat, így pontosan derékszöget zárnak be. Ez a **B** óra.`
},
{
  id: 'G4-A-T-15',
  slotId: 'A-T-15',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Tükörkép a vízszintes tükörben',
  difficulty: 3,
  scenario: 'Az A ábrán látható **L** betűt egy alatta fekvő, **vízszintes** tükörben nézzük (mintha a víz felszínén tükröződne).',
  question: 'Melyik ábra mutatja az **L** betű tükörképét a vízszintes tükörben?',
  visual: {
    type: 'mirrorChoice',
    letter: 'L',
    axis: 'horizontal'
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['tengelyes tükrözés', 'vízszintes tengely', 'tükörkép'],
  solution: `A vízszintes tükörben a felső és az alsó rész cserél helyet, a bal és a jobb oldal viszont ugyanazon az oldalon marad.

Az **L** betű talpa így felülre kerül és továbbra is jobbra mutat: ez a **B** ábra.`
},
{
  id: 'G4-A-T-16',
  slotId: 'A-T-16',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Hajóút a kincses térképen',
  difficulty: 3,
  scenario: 'A térképen a hajó a piros **H** pontról indul. Először **3 négyzetet megy keletre**, majd **2 négyzetet északra**.',
  question: 'Melyik szigethez érkezik a hajó?',
  visual: {
    type: 'treasureMap',
    gridW: 7,
    gridH: 5,
    start: {
      x: 2,
      y: 1,
      label: 'H'
    },
    islands: [
      {
        x: 5,
        y: 1,
        label: 'A'
      },
      {
        x: 5,
        y: 3,
        label: 'B'
      },
      {
        x: 2,
        y: 3,
        label: 'C'
      },
      {
        x: 4,
        y: 3,
        label: 'D'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['égtájak', 'térkép', 'útvonal'],
  solution: `A **H** ponttól:
- **3 lépés keletre** (jobbra) az **A** szigethez vezet,
- onnan **2 lépés északra** (felfelé) a **B** szigethez jutunk.`
},
{
  id: 'G4-A-T-17',
  slotId: 'A-T-17',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Jelzőszám leolvasása',
  difficulty: 2,
  scenario: 'A rácson az **első** jelzőszám a **jobbra**, a **második** a **felfelé** megtett lépések száma a bal alsó saroktól.',
  question: 'Mi a piros **P** pont két jelzőszáma?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'P',
        x: 5,
        y: 2
      }
    ]
  },
  options: ['(2; 5)', '(5; 2)', '(5; 3)', '(4; 2)'],
  answer: '(5; 2)',
  keywords: ['helymeghatározás', 'jelzőszám', 'rács'],
  solution: `A **P** ponthoz a bal alsó saroktól **5 lépést** megyünk jobbra, majd **2 lépést** felfelé.

A P pont jelzőszámai tehát: **(5; 2)**.`
},
{
  id: 'G4-A-T-18',
  slotId: 'A-T-18',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.5',
  title: 'Osztályterem ajtajának magassága',
  difficulty: 1,
  scenario: 'A 4. osztályosok a tanteremben található tárgyak méreteit becsülik meg.',
  question: 'Az alábbiak közül melyik lehet leginkább egy **osztályterem ajtajának** magassága?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [2, 0.5],
          [4, 0.5],
          [4, 4.5],
          [2, 4.5]
        ],
        fill: '#fde68a',
        stroke: '#92400e',
        label: 'ajtó'
      },
      {
        kind: 'circle',
        c: [3.65, 2.3],
        r: 0.12,
        fill: '#78350f',
        stroke: '#78350f'
      },
      {
        kind: 'line',
        from: [4.6, 0.5],
        to: [4.6, 4.5],
        color: '#334155',
        width: 1.5
      },
      {
        kind: 'dim',
        from: [4.6, 0.5],
        to: [4.6, 4.5],
        text: '?',
        offset: -0.45
      }
    ]
  },
  options: ['20 cm', '2 m', '20 m', '2 km'],
  answer: '2 m',
  keywords: ['becslés', 'hosszúság', 'mértékegység'],
  solution: `Egy felnőtt ember magassága kicsit kevesebb, mint 2 méter, az ajtón pedig kényelmesen átfér.

- 20 cm egy vonalzó hossza, túl kicsi.
- 20 m egy magas ház magassága, túl nagy.

A helyes becslés tehát **2 m**.`
},
{
  id: 'G4-A-T-19',
  slotId: 'A-T-19',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Doboz megtöltése kis kockákkal',
  difficulty: 4,
  scenario: 'Egy téglatest alakú doboz belseje **5 cm** hosszú, **2 cm** széles és **3 cm** magas.',
  question: 'Hány darab **1 cm élű** kis kocka fér a dobozba?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 2,
      h: 3
    },
    cubeEdge: 1,
    unit: 'cm'
  },
  options: ['10 db', '20 db', '30 db', '36 db'],
  answer: '30 db',
  keywords: ['térfogat', 'téglatest', 'egységkocka'],
  solution: `Az alsó rétegbe 5 · 2 = **10** kis kocka fér el.

Mivel 3 réteg fér egymásra, összesen 10 · 3 = **30 db** kis kocka fér a dobozba.`
},
{
  id: 'G4-A-T-20',
  slotId: 'A-T-20',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kishajó vitorlájának kerülete',
  difficulty: 2,
  scenario: 'Egy kishajó háromszög alakú vitorlájának alsó éle **6 m**, a másik két oldala egyenként **5 m** hosszú.',
  question: 'Mekkora a vitorla **kerülete**?',
  visual: {
    type: 'triangle',
    base: 6,
    side: 5,
    unit: 'm'
  },
  options: ['11 m', '15 m', '16 m', '30 m'],
  answer: '16 m',
  keywords: ['kerület', 'háromszög'],
  solution: `Összeadjuk a háromszög három oldalának hosszát:

6 + 5 + 5 = **16 m**.`
},
{
  id: 'G4-A-T-21',
  slotId: 'A-T-21',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Kiskert körbekerítése',
  difficulty: 2,
  scenario: 'Nagymama téglalap alakú kiskertje **14 m** hosszú és **6 m** széles. Teljesen körbekerítik dróthálóval.',
  question: 'Hány méter dróthálóra van szükség a kert **kerületéhez**?',
  visual: {
    type: 'rectangle',
    widthM: 14,
    heightM: 6,
    unit: 'm',
    label: 'kiskert',
    fill: '#dcfce7'
  },
  options: ['20 m', '34 m', '40 m', '84 m'],
  answer: '40 m',
  keywords: ['kerület', 'téglalap'],
  solution: `A téglalap kerülete a négy oldal összege:

14 + 6 + 14 + 6 = **40 m**.`
},
{
  id: 'G4-A-T-22',
  slotId: 'A-T-22',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.6',
  title: 'Színezett alakzat területe',
  difficulty: 2,
  scenario: 'Kata zöldre színezett néhány kis négyzetet a négyzethálón. Minden kis négyzet területe **1 cm²**.',
  question: 'Mekkora a zöldre színezett alakzat **területe**?',
  visual: {
    type: 'grid',
    w: 6,
    h: 4,
    shadedCells: [
      [2, 0],
      [1, 1],
      [2, 1],
      [3, 1],
      [4, 1],
      [2, 2],
      [3, 2]
    ]
  },
  options: ['6 cm²', '7 cm²', '8 cm²', '10 cm²'],
  answer: '7 cm²',
  keywords: ['terület', 'négyzetháló', 'számlálás'],
  solution: `Számoljuk meg a zöldre színezett kis négyzeteket soronként:
- felső sor: 1 db
- középső sor: 4 db
- alsó sor: 2 db

Összesen 1 + 4 + 2 = **7 kis négyzet**, vagyis a terület **7 cm²**.`
},
{
  id: 'G4-A-T-23',
  slotId: 'A-T-23',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Négyzet alakú fénykép területe',
  difficulty: 1,
  scenario: 'Egy négyzet alakú fénykép minden oldala **7 cm** hosszú.',
  question: 'Mekkora a fénykép **területe**?',
  visual: {
    type: 'rectangle',
    widthM: 7,
    heightM: 7,
    unit: 'cm',
    label: 'fénykép',
    fill: '#e0e7ff'
  },
  options: ['14 cm²', '28 cm²', '42 cm²', '49 cm²'],
  answer: '49 cm²',
  keywords: ['terület', 'négyzet'],
  solution: `A négyzet területéhez összeszorozzuk két oldalát:

7 · 7 = **49 cm²**.`
},
{
  id: 'G4-A-T-24',
  slotId: 'A-T-24',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.6',
  title: 'Építmény kis kockákból',
  difficulty: 4,
  scenario: 'Gergő egyforma kis kockákból épített egy lépcsőzetes tornyot. A kockák szorosan egymáson állnak, nincs alattuk üres hely.',
  question: 'Hány kis kockából áll az építmény **összesen**?',
  visual: {
    type: 'cubeStack',
    heights: [
      [3, 2, 1],
      [1, 1, 0]
    ],
    front: true
  },
  options: ['6 db', '7 db', '8 db', '9 db'],
  answer: '8 db',
  keywords: ['kockaépítmény', 'térbeli tájékozódás', 'számlálás'],
  solution: `Számoljuk meg az oszlopok magasságát soronként:
- hátsó sor (balról jobbra): 3 + 2 + 1 = **6 db**
- elülső sor (balról jobbra): 1 + 1 = **2 db**

Összesen 6 + 2 = **8 db** kis kockából áll az építmény.`
},
{
  id: 'G4-A-T-25',
  slotId: 'A-T-25',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.2',
  title: 'Derékszögek a négyszögben',
  difficulty: 3,
  scenario: 'Az ábrán egy kék négyszöget rajzoltunk a négyzethálóra.',
  question: 'Hány **derékszöge** van ennek a négyszögnek?',
  visual: {
    type: 'figure',
    width: 7,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [6, 1],
          [4, 4],
          [1, 4]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      }
    ]
  },
  options: ['1 db', '2 db', '3 db', '4 db'],
  answer: '2 db',
  keywords: ['derékszög', 'négyszög', 'sokszög'],
  solution: `A négyzetháló vonalai pontosan derékszögben találkoznak.

A bal alsó és a bal felső sarokban az oldalak a rácsvonalak mentén futnak, így ez **2 derékszög**. A jobb oldali ferde oldal egyik végén sem zár be derékszöget.

A négyszögnek tehát **2 db** derékszöge van.`
},
{
  id: 'G4-A-T-26',
  slotId: 'A-T-26',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'L alakú játszótér kerülete',
  difficulty: 3,
  scenario: 'A négyzethálón egy L alakú kis játszótér alaprajza látható. Minden oldal hossza leolvasható az ábráról.',
  question: 'Mekkora a játszótér **kerülete**?',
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
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'dim',
        from: [7, 1],
        to: [1, 1],
        text: '6 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [7, 3],
        to: [7, 1],
        text: '2 m',
        offset: 0.55
      },
      {
        kind: 'dim',
        from: [4, 3],
        to: [7, 3],
        text: '3 m',
        offset: 0.4
      },
      {
        kind: 'dim',
        from: [4, 5],
        to: [4, 3],
        text: '2 m',
        offset: 0.55
      },
      {
        kind: 'dim',
        from: [1, 5],
        to: [4, 5],
        text: '3 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 5],
        text: '4 m',
        offset: 0.55
      }
    ]
  },
  options: ['16 m', '18 m', '20 m', '22 m'],
  answer: '20 m',
  keywords: ['kerület', 'L-alak', 'összeadás'],
  solution: `Adjuk össze a játszótér mind a 6 oldalának a hosszát!

6 + 2 + 3 + 2 + 3 + 4 = **20 m**.

A játszótér kerülete **20 m**.`
},
{
  id: 'G4-A-T-27',
  slotId: 'A-T-27',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Pont helye a rácson',
  difficulty: 1,
  scenario: 'A négyzetrácson az **első** jelzőszám azt mutatja, hányat lépünk **jobbra**, a **második**, hogy hányat **felfelé** a bal alsó saroktól.',
  question: 'Mi a **K** pont két jelzőszáma?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'K',
        x: 4,
        y: 2
      }
    ]
  },
  options: ['(2; 4)', '(3; 2)', '(4; 2)', '(4; 3)'],
  answer: '(4; 2)',
  keywords: ['jelzőszám', 'rács', 'leolvasás'],
  solution: `A bal alsó saroktól **4 lépést** megyünk jobbra, majd **2 lépést** felfelé, hogy elérjük a **K** pontot.

A K pont jelzőszámai tehát **(4; 2)**.

*A (2; 4) pontnál a két szám fel van cserélve.*`
},
{
  id: 'G4-A-T-28',
  slotId: 'A-T-28',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.6',
  title: 'Szőnyeg területe a rácson',
  difficulty: 2,
  scenario: 'Misi négyzethálós lapra rajzolta le a zöld mintás szőnyeget.',
  question: 'Hány kis négyzetet fed le a zöld szőnyeg?',
  visual: {
    type: 'grid',
    w: 7,
    h: 5,
    shadedCells: [
      [1, 1],
      [2, 1],
      [3, 1],
      [4, 1],
      [1, 2],
      [2, 2],
      [3, 2],
      [4, 2],
      [5, 2],
      [2, 3],
      [3, 3],
      [4, 3]
    ]
  },
  options: ['10 db', '11 db', '12 db', '14 db'],
  answer: '12 db',
  keywords: ['terület', 'négyzetháló', 'számlálás'],
  solution: `Számoljuk meg soronként a zöld négyzeteket!

- felső zöld sor: 4 db
- középső zöld sor: 5 db
- alsó zöld sor: 3 db

Összesen: 4 + 5 + 3 = **12 db** kis négyzet.`
},
{
  id: 'G4-A-T-29',
  slotId: 'A-T-29',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'L alakú terasz területe',
  difficulty: 3,
  scenario: 'A terasz alaprajza négyzethálón látható. Egy kis négyzet a valóságban **1 m²**-t jelent.',
  question: 'Mekkora a terasz **területe**?',
  visual: {
    type: 'figure',
    width: 7,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [6, 1],
          [6, 3],
          [3, 3],
          [3, 5],
          [1, 5]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      }
    ]
  },
  options: ['12 m²', '14 m²', '16 m²', '18 m²'],
  answer: '14 m²',
  keywords: ['terület', 'L-alak', 'négyzetháló'],
  solution: `Osszuk két téglalapra a teraszt!

- alsó rész: 5 · 2 = **10 m²**
- felső rész: 2 · 2 = **4 m²**

Összesen: 10 + 4 = **14 m²**.`
},
{
  id: 'G4-A-T-30',
  slotId: 'A-T-30',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.3',
  title: 'Vitorlás fordulása',
  difficulty: 2,
  scenario: 'Egy vitorlás **észak (É)** felé halad, majd **jobbra** fordul egy negyed fordulatot.',
  question: 'Melyik égtáj felé halad ezután?',
  visual: {
    type: 'compass',
    center: '',
    points: [
      {
        label: 'É',
        direction: 'N'
      }
    ]
  },
  options: ['Kelet (K)', 'Nyugat (Ny)', 'Dél (D)', 'Észak (É)'],
  answer: 'Kelet (K)',
  keywords: ['égtájak', 'iránytű', 'fordulás'],
  solution: `Nézzük az iránytűt: ha észak (É) felé nézünk, akkor tőlünk **jobbra** van **kelet (K)**.

Egy negyed fordulat jobbra tehát **Kelet (K)** irányba visz.`
},
{
  id: 'G4-A-T-31',
  slotId: 'A-T-31',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Félbehajtott papír tükörképe',
  difficulty: 3,
  scenario: 'Bogi félbehajtott egy lapot a piros szaggatott tükörtengely mentén, és az **L** pontban átszúrta. Kihajtás után a jobb oldalon is megjelenik a lyuk tükörképe.',
  question: 'Melyik pontban lesz a lyuk tükörképe?',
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
          [1, 4],
          [4, 4]
        ],
        fill: '#e0f2fe',
        stroke: '#0284c7'
      },
      {
        kind: 'line',
        from: [4, 0],
        to: [4, 5],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'point',
        at: [2, 3],
        label: 'L',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [5, 3],
        label: 'A',
        color: '#475569'
      },
      {
        kind: 'point',
        at: [6, 3],
        label: 'B',
        color: '#475569'
      },
      {
        kind: 'point',
        at: [6, 2],
        label: 'C',
        color: '#475569'
      },
      {
        kind: 'point',
        at: [7, 3],
        label: 'D',
        color: '#475569'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'B',
  keywords: ['tükrözés', 'szimmetria', 'hajtogatás'],
  solution: `Az **L** pont a piros tükörtengelytől balra **2 rácsközre** van.

A tükörképe ugyanabban a magasságban, a tengelytől jobbra is **2 rácsközre** lesz: ez a **B** pont.`
},
{
  id: 'G4-A-T-32',
  slotId: 'A-T-32',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Betű függőleges tükörképe',
  difficulty: 2,
  scenario: 'Az **A** képen az eredeti **R** betű látható. Egy függőleges tükörben megfordul a jobb és a bal oldala.',
  question: 'Melyik kép mutatja az **R** betű függőleges tükörképét?',
  visual: {
    type: 'mirrorChoice',
    letter: 'R',
    axis: 'vertical'
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['tükörkép', 'tengelyes tükrözés'],
  solution: `Függőleges tükörben az **R** betű függőleges szára a jobb oldalra kerül, a feje viszont felül marad.

Ez a **C** ábra.

*A B fejjel lefelé tükrözött, a D pedig elforgatott.*`
},
{
  id: 'G4-A-T-33',
  slotId: 'A-T-33',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Drótkocka éleinek hossza',
  difficulty: 3,
  scenario: 'Ádám pálcikákból egy **5 cm** élű kockát épít. Egy kockának **12** egyenlő hosszú éle van.',
  question: 'Összesen hány centiméter pálcikára van szüksége?',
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
  options: ['20 cm', '30 cm', '40 cm', '60 cm'],
  answer: '60 cm',
  keywords: ['kocka', 'élek száma', 'szorzás'],
  solution: `A kockának 12 éle van, és mindegyik 5 cm hosszú:

12 · 5 = **60 cm**.

Összesen **60 cm** pálcika kell a kockához.`
},
{
  id: 'G4-A-T-34',
  slotId: 'A-T-34',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.2',
  title: 'Tükörtengelyek a H betűn',
  difficulty: 2,
  scenario: 'Az ábrán egy szabályos, egyenes vonalakból rajzolt nagy **H** betű látható.',
  question: 'Hány **tükörtengelye** (szimmetriatengelye) van ennek a H betűnek?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1.5, 0.5],
          [2.1, 0.5],
          [2.1, 4.5],
          [1.5, 4.5]
        ],
        fill: '#1e40af',
        stroke: '#1e3a8a'
      },
      {
        kind: 'polygon',
        points: [
          [3.9, 0.5],
          [4.5, 0.5],
          [4.5, 4.5],
          [3.9, 4.5]
        ],
        fill: '#1e40af',
        stroke: '#1e3a8a'
      },
      {
        kind: 'polygon',
        points: [
          [2.1, 2.2],
          [3.9, 2.2],
          [3.9, 2.8],
          [2.1, 2.8]
        ],
        fill: '#1e40af',
        stroke: '#1e3a8a'
      }
    ]
  },
  options: ['0 db', '1 db', '2 db', '4 db'],
  answer: '2 db',
  keywords: ['szimmetriatengely', 'tükörtengely'],
  solution: `A **H** betűt kétféleképpen hajthatjuk félbe úgy, hogy a két fele pontosan fedje egymást:

1. középen **függőlegesen**,
2. középen **vízszintesen**.

Összesen tehát **2 db** tükörtengelye van.`
},
{
  id: 'G4-A-T-35',
  slotId: 'A-T-35',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.2',
  title: 'Derékszögek az ötszögben',
  difficulty: 2,
  scenario: 'A négyzethálón egy ötszög látható. A rács vonalai mindenhol derékszöget zárnak be egymással.',
  question: 'Hány **derékszöge** van ennek az ötszögnek?',
  visual: {
    type: 'figure',
    width: 7,
    height: 5,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [6, 1],
          [6, 4],
          [3, 4],
          [1, 2]
        ],
        fill: '#dbeafe',
        stroke: '#1e40af'
      }
    ]
  },
  options: ['1 db', '2 db', '3 db', '4 db'],
  answer: '3 db',
  keywords: ['derékszög', 'ötszög', 'sokszög'],
  solution: `Nézzük meg az ötszög 5 csúcsát:

- bal alsó, jobb alsó és jobb felső sarok: ezek pontosan követik a négyzetrácsot, tehát **3 db derékszög**;
- a bal felső két saroknál ferde oldal van, ott tompaszögek találhatók.

Az ötszögnek összesen **3 db** derékszöge van.`
},
{
  id: 'G4-A-T-36',
  slotId: 'A-T-36',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.1',
  thinkingSub: '1.1',
  title: 'Sokszög megnevezése',
  difficulty: 1,
  scenario: 'Nézd meg alaposan az ábrán látható sokszöget, és számold meg az oldalait!',
  question: 'Hogyan nevezzük ezt a sokszöget?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [3, 4.4],
          [5.1, 2.9],
          [4.3, 0.7],
          [1.7, 0.7],
          [0.9, 2.9]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      }
    ]
  },
  options: ['négyszög', 'ötszög', 'hatszög', 'hétszög'],
  answer: 'ötszög',
  keywords: ['sokszög', 'ötszög', 'oldalak száma'],
  solution: 'A sokszögnek **5 oldala** (és 5 csúcsa) van, ezért a neve **ötszög**.'
},
{
  id: 'G4-A-T-37',
  slotId: 'A-T-37',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.6',
  title: 'Sziget északra a hajótól',
  difficulty: 2,
  scenario: 'A kincses térképen a piros **H** kör jelöli a hajót, a sárga foltok pedig a szigeteket.',
  question: 'Melyik sziget van pontosan **északra (É)** a hajótól?',
  visual: {
    type: 'treasureMap',
    gridW: 8,
    gridH: 6,
    start: {
      x: 3,
      y: 2,
      label: 'H'
    },
    islands: [
      {
        x: 3,
        y: 5,
        label: 'A'
      },
      {
        x: 6,
        y: 2,
        label: 'B'
      },
      {
        x: 1,
        y: 2,
        label: 'C'
      },
      {
        x: 5,
        y: 4,
        label: 'D'
      }
    ]
  },
  options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
  answer: 'A sziget',
  keywords: ['égtájak', 'térkép', 'észak'],
  solution: `A térképen az **észak (É)** irány egyenesen **felfelé** mutat.

A hajóval (H) egy oszlopban, pontosan fölötte az **A sziget** található.`
},
{
  id: 'G4-A-T-38',
  slotId: 'A-T-38',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Kockaépítmény megszámolása',
  difficulty: 2,
  scenario: 'Peti egyforma kis fakockákból építette ezt a testet. Minden felső kocka alatt van tartó kocka.',
  question: 'Hány kis kockából áll az építmény?',
  visual: {
    type: 'cubeStack',
    heights: [
      [2, 1, 1],
      [1, 1, 0]
    ],
    front: true
  },
  options: ['5 db', '6 db', '7 db', '8 db'],
  answer: '6 db',
  keywords: ['kockaépítmény', 'egységkocka', 'térlátás'],
  solution: `Számoljuk meg oszloponként a kockákat!

- hátsó sor: 2 + 1 + 1 = **4 kocka**
- első sor: 1 + 1 = **2 kocka**

Összesen: 4 + 2 = **6 db** kis kocka.`
},
{
  id: 'G4-A-T-39',
  slotId: 'A-T-39',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.4',
  thinkingSub: '1.4',
  title: 'Kis kockák a dobozban',
  difficulty: 3,
  scenario: 'Egy doboz **5 cm** hosszú, **2 cm** széles és **3 cm** magas. Teljesen megtöltjük **1 cm** élű kis kockákkal.',
  question: 'Hány kis kocka fér a dobozba?',
  visual: {
    type: 'box3d',
    box: {
      l: 5,
      w: 2,
      h: 3
    },
    cubeEdge: 1,
    unit: 'cm'
  },
  options: ['10 db', '15 db', '25 db', '30 db'],
  answer: '30 db',
  keywords: ['térfogat', 'egységkocka', 'rétegek'],
  solution: `Az alján egy rétegben 5 · 2 = **10 db** kis kocka fér el.

A doboz 3 cm magas, ezért 3 ilyen réteg fér bele:

10 · 3 = **30 db** kis kocka.`
},
{
  id: 'G4-A-T-40',
  slotId: 'A-T-40',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.1',
  title: 'Cipősdoboz lapjai',
  difficulty: 1,
  scenario: 'A képen egy téglatest alakú cipősdoboz látható.',
  question: 'Hány **lapja** van egy téglatestnek?',
  visual: {
    type: 'box3d',
    box: {
      l: 30,
      w: 20,
      h: 12
    },
    cubeEdge: null,
    unit: 'cm'
  },
  options: ['4 db', '6 db', '8 db', '12 db'],
  answer: '6 db',
  keywords: ['téglatest', 'lapok száma', 'testek'],
  solution: `A téglatestnek van egy alsó és egy felső lapja (2), valamint négy oldallapja (4).

Összesen: 2 + 4 = **6 db** lapja van.

*A 8 a csúcsok, a 12 pedig az élek száma.*`
},
{
  id: 'G4-A-T-41',
  slotId: 'A-T-41',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.3',
  title: 'Tükrözött pont jelzőszámai',
  difficulty: 4,
  scenario: 'A **P** pont jelzőszámai **(1; 3)**. A piros szaggatott vonal függőleges tükörtengely a 4-es osztásnál.',
  question: 'Mi lesz a **P** pont tükörképének a két jelzőszáma?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 8,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'P',
        x: 1,
        y: 3,
        color: '#2563eb'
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
  options: ['(6; 3)', '(7; 3)', '(7; 2)', '(3; 7)'],
  answer: '(7; 3)',
  keywords: ['tükrözés', 'jelzőszám', 'rács'],
  solution: `A **P** pont az 1-es osztásnál van, a piros tükörtengely pedig a 4-esnél, így a távolságuk: 4 − 1 = **3 lépés**.

A tükörkép a tengelytől jobbra is 3 lépésre lesz: 4 + 3 = **7**. A magassága nem változik (3).

A tükörkép jelzőszámai: **(7; 3)**.`
},
{
  id: 'G4-A-T-42',
  slotId: 'A-T-42',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Csempesorok a falon',
  difficulty: 2,
  scenario: 'A konyhafalra **4 sorban**, soronként **6 darab** egyforma sárga csempét ragasztottak.',
  question: 'Hány csempe van összesen a falon?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 6
      },
      {
        label: '2. sor',
        count: 6
      },
      {
        label: '3. sor',
        count: 6
      },
      {
        label: '4. sor',
        count: 6
      }
    ]
  },
  options: ['10 db', '18 db', '24 db', '28 db'],
  answer: '24 db',
  keywords: ['csempe', 'lefedés', 'szorzás'],
  solution: `4 sorban, minden sorban 6 csempe van:

4 · 6 = **24 db** csempe.`
},
{
  id: 'G4-A-T-43',
  slotId: 'A-T-43',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.3',
  thinkingSub: '1.6',
  title: 'Távolság a szigetig',
  difficulty: 2,
  scenario: 'A térképen a hajó (**H**) és a sziget (**S**) egy sorban van. Egy rácsköz **1 km**-t jelent.',
  question: 'Hány kilométerre van a sziget a hajótól?',
  visual: {
    type: 'treasureMap',
    gridW: 8,
    gridH: 5,
    start: {
      x: 2,
      y: 3,
      label: 'H'
    },
    islands: [
      {
        x: 7,
        y: 3,
        label: 'S'
      }
    ]
  },
  options: ['4 km', '5 km', '6 km', '7 km'],
  answer: '5 km',
  keywords: ['távolság', 'térkép', 'rács'],
  solution: `Számoljuk meg a rácsközöket a **H** ponttól kelet felé az **S** szigetig!

7 − 2 = **5 rácsköz**, vagyis **5 km**.`
},
{
  id: 'G4-A-T-44',
  slotId: 'A-T-44',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.2',
  thinkingSub: '1.1',
  title: 'Négyzet tükörtengelyei',
  difficulty: 2,
  scenario: 'A képen egy **4 cm** oldalú négyzet látható.',
  question: 'Hány **tükörtengelye** (szimmetriatengelye) van egy négyzetnek?',
  visual: {
    type: 'rectangle',
    widthM: 4,
    heightM: 4,
    label: 'négyzet',
    fill: '#fde68a',
    unit: 'cm'
  },
  options: ['1 db', '2 db', '4 db', '8 db'],
  answer: '4 db',
  keywords: ['négyzet', 'szimmetriatengely', 'tükörtengely'],
  solution: `A négyzetet 4 egyenes mentén hajthatjuk félbe pontos fedéssel:

- 1 függőleges és 1 vízszintes középvonal (2 db),
- a 2 átlója (2 db).

Összesen **4 db** tükörtengelye van.`
},
{
  id: 'G4-A-T-45',
  slotId: 'A-T-45',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Konzervdoboz felülnézete',
  difficulty: 1,
  scenario: 'Egy henger alakú konzervdoboz az asztalon áll. Pontosan **felülről** nézünk le rá.',
  question: 'Milyen síkidomot látunk felülnézetből?',
  visual: {
    type: 'cylinder',
    hLabel: '12 cm',
    label: 'konzervdoboz'
  },
  options: ['kört', 'négyzetet', 'háromszöget', 'téglalapot'],
  answer: 'kört',
  keywords: ['henger', 'felülnézet', 'kör'],
  solution: 'A henger teteje (alaplapja) **kör** alakú, ezért pontosan felülről nézve **kört** látunk.'
},
{
  id: 'G4-A-T-46',
  slotId: 'A-T-46',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.5',
  title: 'Konyhapadló burkolása',
  difficulty: 4,
  scenario: 'A konyhapadló **3 m** hosszú és **2 m** széles. **1 dm** oldalú négyzet alakú kis lapokkal rakják ki. (1 m = 10 dm)',
  question: 'Hány darab 1 dm oldalú lapra van szükség?',
  visual: {
    type: 'rectangle',
    widthM: 3,
    heightM: 2,
    label: 'konyhapadló',
    fill: '#e0f2fe',
    unit: 'm'
  },
  options: ['60 db', '100 db', '600 db', '6000 db'],
  answer: '600 db',
  keywords: ['mértékegység', 'terület', 'lefedés'],
  solution: `Váltsuk át a padló méreteit deciméterbe!

- hosszúság: 3 m = **30 dm**
- szélesség: 2 m = **20 dm**

Egy sorba 30 lap fér, és 20 sor van: 30 · 20 = **600 db** lap.`
},
{
  id: 'G4-A-T-47',
  slotId: 'A-T-47',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.4',
  title: 'Háromszög alakú zászló kerülete',
  difficulty: 2,
  scenario: 'A képen látható háromszög alakú papírzászló alapja **8 cm**, a másik két oldala egyaránt **6 cm** hosszú.',
  question: 'Mekkora a zászló **kerülete**?',
  visual: {
    type: 'triangle',
    base: 8,
    side: 6,
    unit: 'cm'
  },
  options: ['14 cm', '18 cm', '20 cm', '22 cm'],
  answer: '20 cm',
  keywords: ['kerület', 'háromszög'],
  solution: `A háromszög kerülete a három oldal hosszának összege:

8 + 6 + 6 = **20 cm**.`
},
{
  id: 'G4-A-T-48',
  slotId: 'A-T-48',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.2.1',
  thinkingSub: '1.3',
  title: 'Melyikből lesz kocka?',
  difficulty: 3,
  scenario: 'Négy papírkivágást látsz az ábrán. A vonalak mentén szeretnénk őket zárt kockává összehajtogatni.',
  question: 'Melyik kivágásból lehet **kockát** hajtogatni?',
  visual: {
    type: 'cubeNets'
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'A',
  keywords: ['kockaháló', 'kocka', 'hajtogatás'],
  solution: `Az **A** kereszt alakú háló 6 négyzetből áll, és összehajtva minden lap a helyére kerül.

- A B-nél két lap egymásra hajlik,
- a C egy téglalap,
- a D 6 egymás melletti négyzetből nem záródik be oldalt.

Csak az **A** kivágásból lesz kocka.`
},
{
  id: 'G4-A-T-49',
  slotId: 'A-T-49',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.1.3',
  thinkingSub: '1.5',
  title: 'Ceruza hossza a vonalzón',
  difficulty: 3,
  scenario: 'Bence egy vonalzó mellé tette a ceruzáját a 2-es osztástól indulva. A vonalzón a számok **centimétereket** jelölnek.',
  question: 'Hány centiméter hosszú a ceruza?',
  visual: {
    type: 'figure',
    width: 12,
    height: 3.4,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0, 0.4],
          [12, 0.4],
          [12, 1.5],
          [0, 1.5]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'line',
        from: [0, 1.5],
        to: [0, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [0, 0.85],
        text: '0',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [1, 1.5],
        to: [1, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [1, 0.85],
        text: '1',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [2, 1.5],
        to: [2, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [2, 0.85],
        text: '2',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [3, 1.5],
        to: [3, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [3, 0.85],
        text: '3',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [4, 1.5],
        to: [4, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [4, 0.85],
        text: '4',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [5, 1.5],
        to: [5, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [5, 0.85],
        text: '5',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [6, 1.5],
        to: [6, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [6, 0.85],
        text: '6',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [7, 1.5],
        to: [7, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [7, 0.85],
        text: '7',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [8, 1.5],
        to: [8, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [8, 0.85],
        text: '8',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [9, 1.5],
        to: [9, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [9, 0.85],
        text: '9',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [10, 1.5],
        to: [10, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [10, 0.85],
        text: '10',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [11, 1.5],
        to: [11, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [11, 0.85],
        text: '11',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'line',
        from: [12, 1.5],
        to: [12, 1.15],
        color: '#78350f',
        width: 1.5
      },
      {
        kind: 'text',
        at: [12, 0.85],
        text: '12',
        size: 11,
        color: '#78350f',
        bold: true
      },
      {
        kind: 'polygon',
        points: [
          [2, 1.9],
          [9, 1.9],
          [9, 2.5],
          [2, 2.5]
        ],
        fill: '#fca5a5',
        stroke: '#991b1b'
      },
      {
        kind: 'polygon',
        points: [
          [9, 1.9],
          [10, 2.2],
          [9, 2.5]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'line',
        from: [2, 1.5],
        to: [2, 1.9],
        color: '#ef4444',
        dashed: true,
        width: 1.5
      },
      {
        kind: 'line',
        from: [10, 1.5],
        to: [10, 2.2],
        color: '#ef4444',
        dashed: true,
        width: 1.5
      }
    ]
  },
  options: ['7 cm', '8 cm', '9 cm', '10 cm'],
  answer: '8 cm',
  keywords: ['mérés', 'hosszúság', 'vonalzó'],
  solution: `A ceruza a **2 cm**-es jelnél kezdődik, a hegye pedig a **10 cm**-es jelnél végződik.

A hossza: 10 − 2 = **8 cm**.

*Vigyázz: nem a 0-tól indul, ezért nem 10 cm!*`
},
{
  id: 'G4-A-T-50',
  slotId: 'A-T-50',
  grade: 4,
  contentArea: 'A',
  thinkingLevel: 'T',
  contentSub: '3.3.1',
  thinkingSub: '1.3',
  title: 'Hajó útja délre',
  difficulty: 2,
  scenario: 'A kincses térképen a hajó (**H**) **3 rácsközt** halad egyenesen **dél (D)** felé.',
  question: 'Melyik szigethez érkezik meg?',
  visual: {
    type: 'treasureMap',
    gridW: 7,
    gridH: 6,
    start: {
      x: 4,
      y: 5,
      label: 'H'
    },
    islands: [
      {
        x: 4,
        y: 2,
        label: 'A'
      },
      {
        x: 4,
        y: 3,
        label: 'B'
      },
      {
        x: 1,
        y: 5,
        label: 'C'
      },
      {
        x: 6,
        y: 2,
        label: 'D'
      }
    ]
  },
  options: ['A sziget', 'B sziget', 'C sziget', 'D sziget'],
  answer: 'A sziget',
  keywords: ['égtájak', 'dél', 'térkép'],
  solution: `A **dél (D)** irány a térképen egyenesen **lefelé** mutat.

A hajótól (H) 3 rácsközt lefelé lépve pontosan az **A szigethez** érkezünk.`
},
{
  id: 'G4-H-A-01',
  slotId: 'H-A-01',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Palacsintarecept nagyobb csapatnak',
  difficulty: 3,
  scenario: 'A szakácskönyvben **4 főre** szól a palacsintarecept. Nagyi azonban **6 főre** szeretne sütni.',
  question: 'Hány gramm **lisztre** lesz szüksége nagyinak 6 főre?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 6,
    highlight: 'Liszt',
    ingredients: [
      {
        name: 'Liszt',
        amount: 200,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 400,
        unit: 'ml'
      },
      {
        name: 'Tojás',
        amount: 2,
        unit: 'db'
      }
    ]
  },
  options: ['250 g', '300 g', '350 g', '400 g'],
  answer: '300 g',
  keywords: ['arányosság', 'recept', 'egységre bontás'],
  solution: `Először számoljuk ki, mennyi liszt kell **1 főre**!

- 4 főre 200 g liszt kell, tehát 1 főre: 200 : 4 = **50 g**
- 6 főre ennek a hatszorosa kell: 6 · 50 = **300 g**

*Vigyázz: nem 200 g-mal kell többet venni (az 8 főre lenne), hanem csak a felével, 100 g-mal!*`
},
{
  id: 'G4-H-A-02',
  slotId: 'H-A-02',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Paradicsomszósz befőzése',
  difficulty: 4,
  scenario: 'Anya házi paradicsomszószt főz. **5 nagy paradicsomból** pontosan **fél liter** szósz lesz.',
  question: 'Hány ilyen paradicsom kell **3 liter** szószhoz?',
  visual: {
    type: 'table',
    caption: 'Paradicsomszósz készítése',
    headers: ['Szósz mennyisége', 'Paradicsomok száma'],
    rows: [
      ['fél liter', '5 db'],
      ['1 liter', '10 db'],
      ['3 liter', '?']
    ]
  },
  options: ['15 db', '25 db', '30 db', '35 db'],
  answer: '30 db',
  keywords: ['arányosság', 'táblázat', 'liter'],
  solution: `Ha fél literhez 5 paradicsom kell, akkor **1 literhez** kétszer annyi:
- 2 · 5 = **10 paradicsom**

3 literhez háromszor annyi kell, mint 1 literhez:
- 3 · 10 = **30 paradicsom**

*Vigyázz: a 15 db a 3 · 5 szorzat, de az csak 3 fél literhez, vagyis másfél literhez elég!*`
},
{
  id: 'G4-H-A-03',
  slotId: 'H-A-03',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Kerti kőlapok sorai',
  difficulty: 4,
  scenario: 'Gábor színes kőlapokból rak ki egy lépcsőzetes utat a kertben. Az 1. sorban **3 lap**, a 2. sorban **5 lap**, a 3. sorban **7 lap**, a 4. sorban **9 lap** van.',
  question: 'Hány kőlap lesz a **8. sorban**, ha ugyanezzel a szabállyal folytatja?',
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
  options: ['15 db', '17 db', '18 db', '19 db'],
  answer: '17 db',
  keywords: ['sorozat', 'szabálykövetés', 'sorszám'],
  solution: `Minden új sorban **2-vel több** kőlap van, mint az előzőben.

Folytassuk a 4. sortól:
- 5. sor: 9 + 2 = 11 db
- 6. sor: 11 + 2 = 13 db
- 7. sor: 13 + 2 = 15 db
- 8. sor: 15 + 2 = **17 db**

*Gyorsabban: a 4. sortól a 8. sorig 4 lépés van, 9 + 4 · 2 = 17 db.*`
},
{
  id: 'G4-H-A-04',
  slotId: 'H-A-04',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Kerékpárkölcsönzés szabálya',
  difficulty: 4,
  scenario: 'A tóparti kölcsönzőben egy kerékpár **alapdíja 400 Ft**, és ezen felül **minden óra 300 Ft-ba** kerül.',
  question: 'Mennyit fizet Bence, ha **4 órára** kölcsönöz egy kerékpárt?',
  visual: {
    type: 'formula',
    formula: 'Fizetendő = 400 + órák száma · 300',
    variables: [
      {
        name: '400 Ft',
        desc: 'egyszeri alapdíj'
      },
      {
        name: '300 Ft',
        desc: 'óránkénti díj'
      }
    ]
  },
  options: ['1200 Ft', '1500 Ft', '1600 Ft', '2800 Ft'],
  answer: '1600 Ft',
  keywords: ['hozzárendelési szabály', 'alapdíj', 'kétlépéses számítás'],
  solution: `Először számoljuk ki a 4 óra díját:
- 4 · 300 = **1200 Ft**

Ehhez adjuk hozzá az egyszeri alapdíjat:
- 1200 + 400 = **1600 Ft**

*Vigyázz: az alapdíjat csak egyszer kell kifizetni, nem minden órában!*`
},
{
  id: 'G4-H-A-05',
  slotId: 'H-A-05',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Kirándulótérkép léptéke',
  difficulty: 4,
  scenario: 'A kirándulótérképen **2 cm** a valóságban **500 métert** jelent. A kilátó és a forrás közötti út a térképen **6 cm** hosszú.',
  question: 'Hány méter a kilátó és a forrás közötti út a valóságban?',
  visual: {
    type: 'table',
    caption: 'Térképi és valódi távolság',
    headers: ['Térképen', 'Valóságban'],
    rows: [
      ['2 cm', '500 m'],
      ['4 cm', '1000 m'],
      ['6 cm', '?']
    ]
  },
  options: ['1200 m', '1500 m', '2000 m', '3000 m'],
  answer: '1500 m',
  keywords: ['méretarány', 'lépték', 'térkép'],
  solution: `Nézzük meg, hányszorosa a 6 cm a 2 cm-nek!
- 6 : 2 = **3-szorosa**

Ezért a valódi távolság is 3-szorosa az 500 méternek:
- 3 · 500 = **1500 m**

*Vigyázz: a 3000 m akkor lenne jó, ha 1 cm jelentene 500 m-t, nem 2 cm!*`
},
{
  id: 'G4-H-A-06',
  slotId: 'H-A-06',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.2',
  title: 'Szabálygép táblázata',
  difficulty: 5,
  scenario: 'Máté szabálygépe mindig ugyanazzal a szabállyal alakítja át a beírt számot a kimeneti számmá. A táblázatban 4 példa látható.',
  question: 'Melyik szám jön ki a gépből, ha **14-et** írunk be?',
  visual: {
    type: 'table',
    caption: 'Máté szabálygépe',
    headers: ['Bemenet', 'Kimenet'],
    rows: [
      [3, 7],
      [5, 11],
      [8, 17],
      [10, 21],
      [14, '?']
    ]
  },
  options: ['25', '28', '29', '31'],
  answer: '29',
  keywords: ['szabálygép', 'hozzárendelés', 'táblázat'],
  solution: `Keressük meg a szabályt a megadott párok alapján!
- 3 → 2 · 3 + 1 = 7
- 5 → 2 · 5 + 1 = 11
- 8 → 2 · 8 + 1 = 17
- 10 → 2 · 10 + 1 = 21

A szabály: **szorozzuk meg 2-vel, majd adjunk hozzá 1-et**.
A 14-re alkalmazva: 2 · 14 + 1 = 28 + 1 = **29**.`
},
{
  id: 'G4-H-A-07',
  slotId: 'H-A-07',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Csomagküldés visszafelé',
  difficulty: 5,
  scenario: 'Egy csomagküldő cégnél a szállítási díj **350 Ft alapdíjból** és **kilogrammonként 250 Ft-ból** áll. Zoli csomagjáért összesen **1350 Ft-ot** fizettek.',
  question: 'Hány kilogramm volt Zoli csomagja?',
  visual: {
    type: 'formula',
    formula: 'Díj = 350 + tömeg · 250',
    variables: [
      {
        name: '350 Ft',
        desc: 'alapdíj'
      },
      {
        name: '250 Ft',
        desc: '1 kg díja'
      }
    ]
  },
  options: ['3 kg', '4 kg', '5 kg', '6 kg'],
  answer: '4 kg',
  keywords: ['hozzárendelési szabály', 'visszafelé számolás', 'osztás'],
  solution: `Számoljunk visszafelé!

1. Először vonjuk le az alapdíjat a teljes összegből:
   1350 − 350 = **1000 Ft** (ennyibe került a csomag súlya)
2. Osszuk el ezt 250 Ft-tal, mert 1 kg 250 Ft:
   1000 : 250 = **4 kg**

*Ellenőrzés: 350 + 4 · 250 = 350 + 1000 = 1350 Ft. Helyes!*`
},
{
  id: 'G4-H-A-08',
  slotId: 'H-A-08',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.4',
  title: 'Hol olcsóbb az alma?',
  difficulty: 5,
  scenario: 'A piacon **3 kg alma 900 Ft**, a sarki zöldségesnél pedig **2 kg alma 640 Ft**. Nagypapa **5 kg almát** szeretne venni.',
  question: 'Mennyivel olcsóbb az **5 kg alma** a piacon, mint a zöldségesnél?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Piac',
        formula: '3 kg → 900 Ft'
      },
      {
        label: 'Zöldséges',
        formula: '2 kg → 640 Ft'
      }
    ]
  },
  options: ['20 Ft-tal', '80 Ft-tal', '100 Ft-tal', '260 Ft-tal'],
  answer: '100 Ft-tal',
  keywords: ['arányosság', 'egységár', 'összehasonlítás'],
  solution: `Számoljuk ki mindkét helyen **1 kg alma** árát!

- Piac: 900 : 3 = **300 Ft/kg**
- Zöldséges: 640 : 2 = **320 Ft/kg**

1 kg alma 320 − 300 = **20 Ft-tal** olcsóbb a piacon.
5 kg almánál a különbség: 5 · 20 = **100 Ft**.

*Vigyázz: a 20 Ft csak 1 kilogrammra vonatkozik, nem 5 kilogrammra!*`
},
{
  id: 'G4-H-A-09',
  slotId: 'H-A-09',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.4',
  thinkingSub: '2.2',
  title: 'Kirándulóbusz üzemanyaga',
  difficulty: 4,
  scenario: 'Az osztálykirándulásra induló kisbusz egyenletesen halad az autópályán. A táblázat mutatja, hány liter üzemanyagot fogyaszt különböző távokon.',
  question: 'Hány liter üzemanyag fogy **150 km** megtétele alatt?',
  visual: {
    type: 'table',
    caption: 'A kisbusz fogyasztása',
    headers: ['Megtett út', 'Üzemanyag'],
    rows: [
      ['20 km', '4 liter'],
      ['40 km', '8 liter'],
      ['60 km', '12 liter'],
      ['150 km', '?']
    ]
  },
  options: ['24 liter', '28 liter', '30 liter', '32 liter'],
  answer: '30 liter',
  keywords: ['egyenes arányosság', 'táblázat', 'változók kapcsolata'],
  solution: `Ha 20 km-en 4 liter fogy, akkor feleakkora távon, **10 km-en** feleannyi:
- 4 : 2 = **2 liter**

A 150 km pontosan 15-ször 10 km, ezért:
- 15 · 2 = **30 liter**

*Másik út: 150 km = 60 km + 60 km + 30 km → 12 + 12 + 6 = 30 liter.*`
},
{
  id: 'G4-H-A-10',
  slotId: 'H-A-10',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.1',
  thinkingSub: '2.2',
  title: 'Tavirózsák a kerti tóban',
  difficulty: 4,
  scenario: 'A kerti tóban a tavirózsák száma **minden héten megduplázódik**. Az 1. héten 3, a 2. héten 6, a 3. héten 12, a 4. héten 24 tavirózsa nyílt.',
  question: 'Hány tavirózsa lesz a **6. héten**?',
  visual: {
    type: 'sequence',
    elements: [3, 6, 12, 24, '?', '?']
  },
  options: ['48 db', '72 db', '96 db', '108 db'],
  answer: '96 db',
  keywords: ['sorozat', 'duplázás', 'szabálykövetés'],
  solution: `Minden héten 2-vel szorozzuk az előző heti számot:

- 4. hét: 24 db
- 5. hét: 24 · 2 = **48 db**
- 6. hét: 48 · 2 = **96 db**

*Vigyázz: a 48 db az 5. hétre vonatkozik, a kérdés a 6. hétre kérdez rá!*`
},
{
  id: 'G4-H-A-11',
  slotId: 'H-A-11',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.3',
  title: 'Gondoltam egy számra',
  difficulty: 3,
  scenario: 'Nóri gondolt egy számra, megszorozta **3-mal**, majd hozzáadott **14-et**, és így **50-et** kapott.',
  question: 'Melyik szám áll a **□** helyén?',
  visual: {
    type: 'formula',
    formula: '3 · □ + 14 = 50'
  },
  options: ['12', '16', '18', '36'],
  answer: '12',
  keywords: ['nyitott mondat', 'visszafelé számolás', 'gondoltam egy számra'],
  solution: `Csináljuk visszafelé a műveleteket!

1. A +14 ellentéte a −14:
   50 − 14 = **36** (ennyi a 3 · □)
2. A ·3 ellentéte a :3:
   36 : 3 = **12**

*Ellenőrzés: 3 · 12 + 14 = 36 + 14 = 50. Igaz!*`
},
{
  id: 'G4-H-A-12',
  slotId: 'H-A-12',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.2',
  thinkingSub: '2.1',
  title: 'Matrica-gyűjtemény növekedése',
  difficulty: 3,
  scenario: 'Ádám állatos matricákat gyűjt. Az oszlopdiagram mutatja, hány matricája volt az első 4 hét végén.',
  question: 'Ha minden héten **ugyanannyival** több matricája lesz, hány matricája lesz a **7. hét** végén?',
  visual: {
    type: 'barChart',
    xLabel: 'Hét',
    yLabel: 'Matricák száma (db)',
    yMax: 40,
    bars: [
      {
        label: '1. hét',
        value: 12,
        color: '#2563eb'
      },
      {
        label: '2. hét',
        value: 19,
        color: '#2563eb'
      },
      {
        label: '3. hét',
        value: 26,
        color: '#2563eb'
      },
      {
        label: '4. hét',
        value: 33,
        color: '#2563eb'
      }
    ]
  },
  options: ['47 db', '50 db', '54 db', '61 db'],
  answer: '54 db',
  keywords: ['oszlopdiagram', 'növekedés', 'folytatás'],
  solution: `Nézzük meg, mennyivel nő a matricák száma hetente:
- 19 − 12 = 7
- 26 − 19 = 7
- 33 − 26 = 7

Hetente **7 matricával** lesz több. A 4. héttől a 7. hétig 3 hét telik el:
- 3 · 7 = 21 új matrica
- 33 + 21 = **54 db**`
},
{
  id: 'G4-H-A-13',
  slotId: 'H-A-13',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.1',
  title: 'Reggeli melegedés',
  difficulty: 2,
  scenario: 'Egy tavaszi délelőttön óránként megmérték a hőmérsékletet. A vonaldiagram 8 órától 11 óráig mutatja az adatokat.',
  question: 'Ha továbbra is **ugyanilyen ütemben** melegszik az idő, hány fok lesz **13 órakor**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Időpont',
    yLabel: 'Hőmérséklet (°C)',
    yMin: 0,
    yMax: 30,
    series: [
      {
        name: 'Hőmérséklet',
        color: '#ea580c',
        points: [
          {
            x: '8 óra',
            y: 11
          },
          {
            x: '9 óra',
            y: 14
          },
          {
            x: '10 óra',
            y: 17
          },
          {
            x: '11 óra',
            y: 20
          }
        ]
      }
    ]
  },
  options: ['23 °C', '25 °C', '26 °C', '29 °C'],
  answer: '26 °C',
  keywords: ['vonaldiagram', 'leolvasás', 'folytatás'],
  solution: `A grafikonról látszik, hogy minden órában **3 °C-kal** melegebb lesz (11 → 14 → 17 → 20).

Folytassuk 11 órától:
- 12 órakor: 20 + 3 = 23 °C
- 13 órakor: 23 + 3 = **26 °C**`
},
{
  id: 'G4-H-A-14',
  slotId: 'H-A-14',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.3',
  title: 'Kétlépéses szabálygép visszafelé',
  difficulty: 5,
  scenario: 'A varázsdoboz a bedobott számból először **kivon 8-at**, majd a kapott eredményt **megszorozza 4-gyel**. A dobozból a **36** jött ki.',
  question: 'Melyik számot dobtuk be a dobozba?',
  visual: {
    type: 'formula',
    formula: '(□ − 8) · 4 = 36'
  },
  options: ['11', '15', '17', '20'],
  answer: '17',
  keywords: ['nyitott mondat', 'zárójel', 'visszafelé számolás'],
  solution: `Haladjunk visszafelé az utolsó művelettől!

1. Utoljára 4-gyel szoroztunk, ezért most osszunk 4-gyel:
   36 : 4 = **9** (ennyi volt a zárójelben: □ − 8)
2. Előtte 8-at vontunk ki, ezért most adjunk hozzá 8-at:
   9 + 8 = **17**

*Ellenőrzés: (17 − 8) · 4 = 9 · 4 = 36. Helyes!*`
},
{
  id: 'G4-H-A-15',
  slotId: 'H-A-15',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.2',
  title: 'Tábori szendvicsek',
  difficulty: 2,
  scenario: 'Az erdei iskolában minden gyerek ugyanannyi szendvicset kap egy napra. A táblázatban két kisebb csoport adatai láthatók.',
  question: 'Hány szendvicset kell készíteni **9 gyereknek**?',
  visual: {
    type: 'table',
    caption: 'Napi szendvicsadag',
    headers: ['Gyerekek száma', 'Szendvicsek száma'],
    rows: [
      ['3 gyerek', '12 db'],
      ['5 gyerek', '20 db'],
      ['9 gyerek', '?']
    ]
  },
  options: ['27 db', '32 db', '36 db', '40 db'],
  answer: '36 db',
  keywords: ['arányosság', 'táblázat', 'szorzás'],
  solution: `Nézzük meg, hány szendvics jut **1 gyerekre**:
- 12 : 3 = **4 db** (és 20 : 5 = 4 db, valóban ugyanannyi!)

9 gyereknek:
- 9 · 4 = **36 szendvics**`
},
{
  id: 'G4-H-A-16',
  slotId: 'H-A-16',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Füzetek a papírboltban',
  difficulty: 3,
  scenario: 'A papírboltban **3 egyforma füzet** összesen **540 Ft-ba** kerül. Eszter **7 ilyen füzetet** szeretne venni az új tanévre.',
  question: 'Mennyit fizet Eszter a **7 füzetért**?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: '3 db füzet',
        price: '540 Ft'
      },
      {
        label: '7 db füzet',
        price: '? Ft'
      }
    ]
  },
  options: ['1080 Ft', '1260 Ft', '1440 Ft', '1620 Ft'],
  answer: '1260 Ft',
  keywords: ['arányosság', 'egységár', 'vásárlás'],
  solution: `Először számoljuk ki **1 füzet** árát:
- 540 : 3 = **180 Ft**

Ezután szorozzuk meg 7-tel:
- 7 · 180 = 7 · 100 + 7 · 80 = 700 + 560 = **1260 Ft**

*Vigyázz: a 1080 Ft csak 6 füzet ára (2 · 540 Ft)!*`
},
{
  id: 'G4-H-A-17',
  slotId: 'H-A-17',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Kockatornyok összes kockája',
  difficulty: 4,
  scenario: 'Peti egymás mellé **6 tornyot** épít fakockákból. Az 1. toronyban **2**, a 2.-ban **4**, a 3.-ban **6**, a 4.-ben **8** kocka van, és minden további torony 2 kockával magasabb az előzőnél.',
  question: 'Hány fakockát használt fel Peti a **6 toronyhoz összesen**?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. torony',
        count: 2
      },
      {
        label: '2. torony',
        count: 4
      },
      {
        label: '3. torony',
        count: 6
      },
      {
        label: '4. torony',
        count: 8
      }
    ]
  },
  options: ['30 db', '36 db', '42 db', '48 db'],
  answer: '42 db',
  keywords: ['sorozat összege', 'szabálykövetés', 'összeadás'],
  solution: `Írjuk fel mind a 6 torony kockaszámát:
- 2, 4, 6, 8, 10, 12

Adjuk össze őket párba állítva:
- (2 + 12) + (4 + 10) + (6 + 8) = 14 + 14 + 14 = **42 db**

*Vigyázz: a 30 db csak az első 5 torony összege!*`
},
{
  id: 'G4-H-A-18',
  slotId: 'H-A-18',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.1',
  thinkingSub: '2.3',
  title: 'Társasjáték pontszáma',
  difficulty: 4,
  scenario: 'Egy társasjátékban minden összegyűjtött csillag **15 pontot**, minden korona pedig **40 pontot** ér. Lili **6 csillagot** és **3 koronát** gyűjtött a játék végére.',
  question: 'Hány pontot ért el Lili összesen?',
  visual: {
    type: 'formula',
    formula: 'Pontszám = 15 · csillag + 40 · korona',
    variables: [
      {
        name: 'csillag',
        desc: '6 db'
      },
      {
        name: 'korona',
        desc: '3 db'
      }
    ]
  },
  options: ['180 pont', '210 pont', '240 pont', '285 pont'],
  answer: '210 pont',
  keywords: ['képlet', 'behelyettesítés', 'műveleti sorrend'],
  solution: `Helyettesítsük be Lili számait a szabályba:

- Csillagok pontja: 15 · 6 = **90 pont**
- Koronák pontja: 40 · 3 = **120 pont**

Összesen: 90 + 120 = **210 pont**.

*Vigyázz: először a két szorzást kell elvégezni, csak utána az összeadást!*`
},
{
  id: 'G4-H-A-19',
  slotId: 'H-A-19',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.4',
  title: 'Kerékpártúra pihenővel',
  difficulty: 4,
  scenario: 'Misi egyenletes tempóban teker: **4 km-t 15 perc alatt** tesz meg. A nagymamája **12 km-re** lakik, és Misi útközben tart egy **10 perces** pihenőt is.',
  question: 'Mennyi idő alatt ér el Misi a nagymamájához?',
  visual: {
    type: 'table',
    caption: 'Misi kerékpározása',
    headers: ['Távolság', 'Tekerési idő'],
    rows: [
      ['4 km', '15 perc'],
      ['8 km', '30 perc'],
      ['12 km', '?']
    ]
  },
  options: ['45 perc', '50 perc', '55 perc', '60 perc'],
  answer: '55 perc',
  keywords: ['arányosság', 'idő', 'kétlépéses probléma'],
  solution: `1. A 12 km pontosan 3-szorosa a 4 km-nek (12 : 4 = 3), ezért a tekerési idő:
   3 · 15 = **45 perc**

2. Ehhez hozzá kell adni a 10 perces pihenőt is:
   45 + 10 = **55 perc**

*Vigyázz: a 45 perc csak a tekerés ideje, a pihenőről ne feledkezz meg!*`
},
{
  id: 'G4-H-A-20',
  slotId: 'H-A-20',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.4',
  title: 'Olvasási verseny pontjai',
  difficulty: 6,
  scenario: 'Anna és Bálint olvasási pontokat gyűjt. A grafikon az első 4 hét eredményét mutatja: Anna minden héten **10 pontot**, Bálint minden héten **5 pontot** szerez.',
  question: 'Ha ugyanígy folytatják, melyik héten lesz Annának **10 ponttal többje**, mint Bálintnak?',
  visual: {
    type: 'lineChart',
    xLabel: 'Hét',
    yLabel: 'Összes pont',
    yMin: 0,
    yMax: 50,
    series: [
      {
        name: 'Anna',
        color: '#2563eb',
        points: [
          {
            x: '1. hét',
            y: 10
          },
          {
            x: '2. hét',
            y: 20
          },
          {
            x: '3. hét',
            y: 30
          },
          {
            x: '4. hét',
            y: 40
          }
        ]
      },
      {
        name: 'Bálint',
        color: '#16a34a',
        points: [
          {
            x: '1. hét',
            y: 25
          },
          {
            x: '2. hét',
            y: 30
          },
          {
            x: '3. hét',
            y: 35
          },
          {
            x: '4. hét',
            y: 40
          }
        ]
      }
    ]
  },
  options: ['5. héten', '6. héten', '7. héten', '8. héten'],
  answer: '6. héten',
  keywords: ['vonaldiagram', 'összehasonlítás', 'folytatás'],
  solution: `A 4. héten mindkettőjüknek **40 pontja** van, vagyis ekkor egyenlőek.

Folytassuk hétről hétre:
- **5. hét:** Anna 40 + 10 = 50 pont, Bálint 40 + 5 = 45 pont → különbség 5 pont.
- **6. hét:** Anna 50 + 10 = 60 pont, Bálint 45 + 5 = 50 pont → különbség **10 pont**.

Tehát a **6. héten** lesz Annának 10 ponttal többje.`
},
{
  id: 'G4-H-A-21',
  slotId: 'H-A-21',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Málnaszörp keverése',
  difficulty: 3,
  scenario: 'A születésnapi bulira málnaszörpöt kevernek: minden **1 pohár szörphöz 4 pohár vizet** öntenek. Összesen **3 pohár szörpöt** használnak fel.',
  question: 'Hány pohár **kész ital** lesz belőle összesen?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Szörp',
        formula: '1 rész'
      },
      {
        label: 'Víz',
        formula: '4 rész'
      }
    ]
  },
  options: ['12 pohár', '15 pohár', '16 pohár', '18 pohár'],
  answer: '15 pohár',
  keywords: ['arány', 'keverés', 'összes mennyiség'],
  solution: `1 pohár szörpből és 4 pohár vízből együtt 1 + 4 = **5 pohár** kész ital lesz.

Ha 3 pohár szörpöt használnak fel:
- Víz: 3 · 4 = 12 pohár
- Kész ital összesen: 12 + 3 = **15 pohár** (vagy 3 · 5 = 15 pohár)

*Vigyázz: a 12 pohár csak a víz mennyisége, a 3 pohár szörpöt is bele kell számolni!*`
},
{
  id: 'G4-H-A-22',
  slotId: 'H-A-22',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Gyöngykarkötő aránya',
  difficulty: 4,
  scenario: 'Dóra úgy fűz karkötőt, hogy minden **3 kék gyöngy** mellé **5 piros gyöngyöt** tesz. A karkötőre összesen **15 kék gyöngy** került.',
  question: 'Hány **piros gyöngy** van Dóra karkötőjén?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék gyöngy',
        formula: '3 db / minta'
      },
      {
        label: 'Piros gyöngy',
        formula: '5 db / minta'
      }
    ]
  },
  options: ['20 db', '25 db', '30 db', '40 db'],
  answer: '25 db',
  keywords: ['arányosság', 'csoportosítás', 'szorzás'],
  solution: `Nézzük meg, hányszor ismétlődött a 3 kék gyöngyből álló minta!
- 15 : 3 = **5-ször**

Mivel minden mintában 5 piros gyöngy is van:
- 5 · 5 = **25 piros gyöngy**`
},
{
  id: 'G4-H-A-23',
  slotId: 'H-A-23',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Biciklitúra a térképen',
  difficulty: 4,
  scenario: 'A biciklitérképen **3 cm** a valóságban **6 km-t** jelent. A család egy **14 km hosszú** túraútvonalat tervez.',
  question: 'Hány centiméter hosszú ez az útvonal a térképen?',
  visual: {
    type: 'table',
    caption: 'Biciklitérkép léptéke',
    headers: ['Térképen', 'Valóságban'],
    rows: [
      ['3 cm', '6 km'],
      ['1 cm', '2 km'],
      ['?', '14 km']
    ]
  },
  options: ['6 cm', '7 cm', '8 cm', '28 cm'],
  answer: '7 cm',
  keywords: ['méretarány', 'térkép', 'osztás'],
  solution: `Ha 3 cm a valóságban 6 km, akkor **1 cm** a térképen:
- 6 : 3 = **2 km**

A 14 km-es útvonal hossza a térképen:
- 14 : 2 = **7 cm**

*Vigyázz: a térképen a távolság száma kisebb lesz, osztani kell 2-vel, nem szorozni!*`
},
{
  id: 'G4-H-A-24',
  slotId: 'H-A-24',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Dolgozatok javítása',
  difficulty: 3,
  scenario: 'A tanító néni **20 perc alatt 5 dolgozatot** javít ki. Az osztályban **20 tanuló** írt dolgozatot.',
  question: 'Hány perc alatt javítja ki az összes dolgozatot, ha ugyanolyan tempóban halad?',
  visual: {
    type: 'table',
    caption: 'Javítási idő',
    headers: ['Dolgozatok száma', 'Idő'],
    rows: [
      ['5 db', '20 perc'],
      ['10 db', '40 perc'],
      ['20 db', '?']
    ]
  },
  options: ['60 perc', '75 perc', '80 perc', '100 perc'],
  answer: '80 perc',
  keywords: ['arányosság', 'idő', 'táblázat'],
  solution: `A 20 dolgozat pontosan 4-szer annyi, mint az 5 dolgozat (20 : 5 = 4).

Ezért a javításhoz 4-szer annyi idő kell:
- 4 · 20 = **80 perc**

*Másik út: 1 dolgozat 20 : 5 = 4 perc, így 20 dolgozat 20 · 4 = 80 perc.*`
},
{
  id: 'G4-H-A-25',
  slotId: 'H-A-25',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Téglalépcső 9. foka',
  difficulty: 6,
  scenario: 'A kőműves egy lépcsőt rak téglákból. Az 1. fokhoz **2 tégla**, a 2. fokhoz **5 tégla**, a 3. fokhoz **8 tégla**, a 4. fokhoz **11 tégla** kell.',
  question: 'Hány téglából áll a **9. lépcsőfok**, ha a szabály változatlan marad?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. fok',
        count: 2
      },
      {
        label: '2. fok',
        count: 5
      },
      {
        label: '3. fok',
        count: 8
      },
      {
        label: '4. fok',
        count: 11
      }
    ]
  },
  options: ['23 db', '26 db', '27 db', '29 db'],
  answer: '26 db',
  keywords: ['sorozat', 'szabálykövetés', 'adott sorszámú elem'],
  solution: `Minden következő lépcsőfokhoz **3-mal több** tégla kell (2, 5, 8, 11).

A 4. foktól a 9. fokig **5 lépés** van (9 − 4 = 5), mindegyiknél +3 tégla:
- 5 · 3 = 15 további tégla
- 11 + 15 = **26 tégla**

*Ellenőrzés felsorolással: 5. fok: 14, 6. fok: 17, 7. fok: 20, 8. fok: 23, 9. fok: **26**.*`
},
{
  id: 'G4-H-A-26',
  slotId: 'H-A-26',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Építőkocka-lépcső 7. sora',
  difficulty: 3,
  scenario: 'Beni kis fakockákból lépcsőt épít. Az első négy sorban a kockák száma az ábrán látható, és minden új sorban ugyanannyival több kocka van, mint az előzőben.',
  question: 'Hány kocka lesz a **7. sorban**?',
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
  options: ['13 kocka', '15 kocka', '17 kocka', '19 kocka'],
  answer: '15 kocka',
  keywords: ['sorozat', 'szabálykövetés', 'adott sorszámú elem'],
  solution: `Nézzük meg, mennyivel nő a kockák száma soronként:
- 3 → 5 → 7 → 9, tehát minden új sorban **2-vel több** kocka van.

Folytassuk a 7. sorig:
- 5. sor: 9 + 2 = 11 kocka
- 6. sor: 11 + 2 = 13 kocka
- 7. sor: 13 + 2 = **15 kocka**

*Vigyázz: a 13 a 6. sor, nem a 7.!*`
},
{
  id: 'G4-H-A-27',
  slotId: 'H-A-27',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Mozaikcsempék sorai',
  difficulty: 4,
  scenario: 'Rajzórán Nóri színes négyzetekből rak ki mintát. Az 1. sorban 2, a 2. sorban 5, a 3. sorban 8, a 4. sorban 11 négyzet van, és minden további sor ugyanazzal a szabállyal nő.',
  question: 'Hány négyzet lesz a **8. sorban**?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 2
      },
      {
        label: '2. sor',
        count: 5
      },
      {
        label: '3. sor',
        count: 8
      },
      {
        label: '4. sor',
        count: 11
      }
    ]
  },
  options: ['20 négyzet', '21 négyzet', '23 négyzet', '26 négyzet'],
  answer: '23 négyzet',
  keywords: ['sorozat', 'szabály', 'adott sorszámú elem'],
  solution: `Minden új sorban **3-mal több** négyzet van: 5 − 2 = 3, 8 − 5 = 3.

A 4. sorban 11 négyzet áll, innen még 4 sort lépünk előre a 8. sorig:
- 4 · 3 = 12 négyzetet kell hozzáadni
- 11 + 12 = **23 négyzet**

*Vigyázz: a 8. sor nem 8 · 3 = 24, mert az 1. sorban csak 2 négyzet volt!*`
},
{
  id: 'G4-H-A-28',
  slotId: 'H-A-28',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Virágcserepek az emeleteken',
  difficulty: 5,
  scenario: 'Egy iskola öt emeletén az ablakpárkányokra virágcserepeket tesznek. Az 1. emeleten 3, a 2. emeleten 5, a 3. emeleten 7 cserép áll, és minden magasabb emeleten 2-vel több van.',
  question: 'Hány virágcserép van **összesen** az első **5 emeleten**?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. emelet',
        count: 3
      },
      {
        label: '2. emelet',
        count: 5
      },
      {
        label: '3. emelet',
        count: 7
      }
    ]
  },
  options: ['25 cserép', '30 cserép', '35 cserép', '40 cserép'],
  answer: '35 cserép',
  keywords: ['sorozat', 'összeg', 'szabálykövetés'],
  solution: `Írjuk fel mind az öt emelet cserepeinek számát:
- 1. emelet: 3
- 2. emelet: 5
- 3. emelet: 7
- 4. emelet: 7 + 2 = 9
- 5. emelet: 9 + 2 = 11

Adjuk össze őket: 3 + 5 + 7 + 9 + 11 = **35 cserép**.

*Vigyázz: a kérdés az összes cserépre vonatkozik, nem csak az 5. emeletre!*`
},
{
  id: 'G4-H-A-29',
  slotId: 'H-A-29',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Biciklikölcsönzés díja',
  difficulty: 3,
  scenario: 'A tóparti kölcsönzőben egy bicikli elviteléért **500 Ft** alapdíjat kell fizetni, és minden megkezdett óráért még **400 Ft**-ot.',
  question: 'Mennyit fizet Zalán, ha **5 órára** kölcsönöz biciklit?',
  visual: {
    type: 'table',
    caption: 'Biciklikölcsönzés díjszabása',
    headers: ['Idő', 'Fizetendő összeg'],
    rows: [
      ['1 óra', '900 Ft'],
      ['2 óra', '1 300 Ft'],
      ['3 óra', '1 700 Ft'],
      ['5 óra', '?']
    ]
  },
  options: ['2 000 Ft', '2 100 Ft', '2 500 Ft', '2 900 Ft'],
  answer: '2 500 Ft',
  keywords: ['hozzárendelési szabály', 'táblázat', 'alapdíj'],
  solution: `Számoljuk ki először az 5 óra óradíját:
- 5 · 400 = 2 000 Ft

Ehhez jön még az egyszeri alapdíj:
- 2 000 + 500 = **2 500 Ft**

*Vigyázz: az 500 Ft alapdíjat csak egyszer kell kifizetni, nem óránként!*`
},
{
  id: 'G4-H-A-30',
  slotId: 'H-A-30',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Korcsolyapálya bérleti díja',
  difficulty: 4,
  scenario: 'A műjégpályán a belépő **600 Ft**, a korcsolyakölcsönzés pedig óránként **350 Ft**. Az összes költséget a keretben látható szabály adja meg.',
  question: 'Mennyit fizet Anna, ha **4 órát** korcsolyázik?',
  visual: {
    type: 'formula',
    formula: 'Díj = 600 + 350 · órák száma',
    variables: [
      {
        name: 'órák száma',
        desc: 'hány órát korcsolyázunk'
      }
    ],
    example: {
      '2 óra': '1 300 Ft'
    }
  },
  options: ['1 400 Ft', '1 950 Ft', '2 000 Ft', '2 350 Ft'],
  answer: '2 000 Ft',
  keywords: ['hozzárendelési szabály', 'behelyettesítés', 'díjszámítás'],
  solution: `Helyettesítsük be a 4 órát a szabályba! Először szorzunk:
- 350 · 4 = 1 400 Ft

Ezután hozzáadjuk a belépő árát:
- 600 + 1 400 = **2 000 Ft**

*Vigyázz: az 1 400 Ft csak a korcsolyakölcsönzés, a belépőt ne felejtsd el hozzáadni!*`
},
{
  id: 'G4-H-A-31',
  slotId: 'H-A-31',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Kézműves szakkör — visszafelé',
  difficulty: 5,
  scenario: 'Egy kézműves foglalkozáson a részvételi díj **400 Ft** alapdíjból és minden elkészített karkötő után **300 Ft** anyagárból áll.',
  question: 'Lili összesen **1 900 Ft**-ot fizetett. Hány karkötőt készített?',
  visual: {
    type: 'formula',
    formula: 'Összesen = 400 + 300 · darabszám',
    variables: [
      {
        name: 'darabszám',
        desc: 'elkészített karkötők száma'
      }
    ]
  },
  options: ['4 karkötő', '5 karkötő', '6 karkötő', '7 karkötő'],
  answer: '5 karkötő',
  keywords: ['hozzárendelés visszafelé', 'alapdíj', 'osztás'],
  solution: `Számoljunk visszafelé!
1. Vonjuk le az alapdíjat a teljes összegből: 1 900 − 400 = 1 500 Ft.
2. Ennyit fizetett a karkötők anyagáért. Egy karkötő 300 Ft, ezért: 1 500 : 300 = **5 karkötő**.

Ellenőrzés: 400 + 5 · 300 = 400 + 1 500 = 1 900 Ft.`
},
{
  id: 'G4-H-A-32',
  slotId: 'H-A-32',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Két csónakkölcsönző összehasonlítása',
  difficulty: 6,
  scenario: 'A strandon két kölcsönzőből lehet csónakot bérelni. Gáborék **4 órára** szeretnének csónakot kivenni.',
  question: 'Mennyivel **olcsóbb** a kedvezőbb kölcsönző 4 órára?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék Csónak',
        formula: '800 Ft alap + 500 Ft / óra'
      },
      {
        label: 'Sárga Csónak',
        formula: '200 Ft alap + 700 Ft / óra'
      }
    ]
  },
  options: ['100 Ft-tal', '200 Ft-tal', '400 Ft-tal', '600 Ft-tal'],
  answer: '200 Ft-tal',
  keywords: ['összehasonlítás', 'hozzárendelési szabály', 'különbség'],
  solution: `Számoljuk ki mindkét kölcsönző díját 4 órára:
- Kék Csónak: 800 + 4 · 500 = 800 + 2 000 = **2 800 Ft**
- Sárga Csónak: 200 + 4 · 700 = 200 + 2 800 = **3 000 Ft**

A kettő különbsége: 3 000 − 2 800 = **200 Ft-tal** olcsóbb a Kék Csónak.

*Vigyázz: nem elég csak az alapdíjakat összehasonlítani!*`
},
{
  id: 'G4-H-A-33',
  slotId: 'H-A-33',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.2',
  title: 'A számvarázsló gép',
  difficulty: 2,
  scenario: 'Máté kitalált egy számvarázsló gépet, amely minden bedobott számmal ugyanazt a két műveletet végzi el. A táblázat mutatja, mit adott ki a gép.',
  question: 'Melyik számot adja ki a gép, ha a **10**-et dobjuk be?',
  visual: {
    type: 'table',
    caption: 'Számvarázsló gép',
    headers: ['Bedobott szám', 'Kiadott szám'],
    rows: [
      ['3', '7'],
      ['5', '11'],
      ['8', '17'],
      ['10', '?']
    ]
  },
  options: ['19-et', '20-at', '21-et', '22-t'],
  answer: '21-et',
  keywords: ['szabálygép', 'táblázat', 'szabály felismerése'],
  solution: `Keressük meg a gép szabályát!
- 3 · 2 + 1 = 7
- 5 · 2 + 1 = 11
- 8 · 2 + 1 = 17

A szabály: **szorozd meg 2-vel, és adj hozzá 1-et**.
A 10-re alkalmazva: 10 · 2 + 1 = **21-et** ad ki a gép.`
},
{
  id: 'G4-H-A-34',
  slotId: 'H-A-34',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.2',
  title: 'Szabálygép visszafelé',
  difficulty: 4,
  scenario: 'Egy számolós gép minden bemenő számot megszoroz **3-mal**, majd **kivon belőle 2-t**.',
  question: 'Melyik számot dobtuk be, ha a gép a **25**-öt adta ki?',
  visual: {
    type: 'table',
    caption: 'Bemenet és kimenet',
    headers: ['Bemenő szám', 'Kimenő szám'],
    rows: [
      ['4', '10'],
      ['6', '16'],
      ['?', '25']
    ]
  },
  options: ['7-et', '8-at', '9-et', '10-et'],
  answer: '9-et',
  keywords: ['szabálygép', 'visszafelé számolás', 'hozzárendelés'],
  solution: `Végezzük el a műveleteket fordított sorrendben és ellentétesen!
1. A kivonás ellentéte az összeadás: 25 + 2 = 27.
2. A 3-mal szorzás ellentéte a 3-mal osztás: 27 : 3 = **9-et** dobtunk be.

Ellenőrzés: 9 · 3 − 2 = 27 − 2 = 25.`
},
{
  id: 'G4-H-A-35',
  slotId: 'H-A-35',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.1',
  title: 'Babcsíra növekedése',
  difficulty: 3,
  scenario: 'A negyedikesek minden nap megmérték az osztály ablakában növekvő babcsíra magasságát, és vonaldiagramon ábrázolták. A növény minden nap ugyanannyit nőtt.',
  question: 'Ha a növény továbbra is ugyanolyan ütemben nő, milyen magas lesz a **6. napon**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Nap',
    yLabel: 'Magasság (cm)',
    yMin: 0,
    yMax: 20,
    series: [
      {
        name: 'Babcsíra',
        color: '#16a34a',
        points: [
          {
            x: '1. nap',
            y: 3
          },
          {
            x: '2. nap',
            y: 6
          },
          {
            x: '3. nap',
            y: 9
          },
          {
            x: '4. nap',
            y: 12
          }
        ]
      }
    ]
  },
  options: ['15 cm', '16 cm', '18 cm', '21 cm'],
  answer: '18 cm',
  keywords: ['vonaldiagram', 'leolvasás', 'folytatás'],
  solution: `Olvassuk le a grafikonról a magasságokat: 3 cm, 6 cm, 9 cm, 12 cm.
A babcsíra naponta **3 cm-t** nő.

Folytassuk a 6. napig:
- 5. nap: 12 + 3 = 15 cm
- 6. nap: 15 + 3 = **18 cm**

*Vigyázz: a 15 cm az 5. napi magasság!*`
},
{
  id: 'G4-H-A-36',
  slotId: 'H-A-36',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.1',
  thinkingSub: '2.2',
  title: 'Kerékpártúra távolsága',
  difficulty: 4,
  scenario: 'Eszter és apukája biciklizni indult. A grafikon azt mutatja, hány kilométert tettek meg az indulástól számítva egyenletes tempóban.',
  question: 'Hány kilométert tesznek meg összesen **1 óra 15 perc** (75 perc) alatt ugyanezzel a tempóval?',
  visual: {
    type: 'lineChart',
    xLabel: 'Eltelt idő',
    yLabel: 'Megtett út (km)',
    yMin: 0,
    yMax: 25,
    series: [
      {
        name: 'Megtett út',
        color: '#2563eb',
        points: [
          {
            x: '0 perc',
            y: 0
          },
          {
            x: '15 perc',
            y: 4
          },
          {
            x: '30 perc',
            y: 8
          },
          {
            x: '45 perc',
            y: 12
          }
        ]
      }
    ]
  },
  options: ['16 km', '18 km', '20 km', '24 km'],
  answer: '20 km',
  keywords: ['grafikon', 'egyenletes mozgás', 'folytatás'],
  solution: `A grafikonról látszik, hogy minden **15 percben 4 km-t** tesznek meg.

Folytassuk a 15 perces lépéseket 75 percig:
- 60 perc (1 óra): 12 + 4 = 16 km
- 75 perc (1 óra 15 perc): 16 + 4 = **20 km**

Vagy szorzással: 75 perc = 5 · 15 perc, így 5 · 4 = **20 km**.`
},
{
  id: 'G4-H-A-37',
  slotId: 'H-A-37',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.3',
  title: 'Gondoltam egy számra',
  difficulty: 3,
  scenario: 'Bálint így játszik a húgával: „Gondoltam egy számra. Megszoroztam **4-gyel**, majd hozzáadtam **12-t**, és **40**-et kaptam.”',
  question: 'Melyik számra gondolt Bálint?',
  visual: {
    type: 'formula',
    formula: '□ · 4 + 12 = 40',
    variables: [
      {
        name: '□',
        desc: 'a gondolt szám'
      }
    ]
  },
  options: ['6-ra', '7-re', '8-ra', '13-ra'],
  answer: '7-re',
  keywords: ['nyitott mondat', 'gondoltam egy számra', 'visszafelé számolás'],
  solution: `Fejtsük meg visszafelé a műveleteket!
1. Mielőtt hozzáadta a 12-t, ennyi volt: 40 − 12 = 28.
2. Mielőtt megszorozta 4-gyel, ennyi volt: 28 : 4 = **7-re** gondolt.

Ellenőrzés: 7 · 4 + 12 = 28 + 12 = 40.

*Vigyázz: a 13 akkor jön ki, ha 40 + 12-vel számolsz kivonás helyett!*`
},
{
  id: 'G4-H-A-38',
  slotId: 'H-A-38',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.2',
  thinkingSub: '2.4',
  title: 'Matricaalbum oldalai',
  difficulty: 5,
  scenario: 'Dóra matricaalbumában minden tele oldalra **8 matrica** fér. Néhány oldal már megtelt, és van még **5 matrica** az utolsó, félkész oldalon. Összesen **53 matricája** van.',
  question: 'Hány **teljesen tele** oldala van Dórának?',
  visual: {
    type: 'formula',
    formula: '□ · 8 + 5 = 53',
    variables: [
      {
        name: '□',
        desc: 'a teljesen tele oldalak száma'
      }
    ]
  },
  options: ['5 oldal', '6 oldal', '7 oldal', '8 oldal'],
  answer: '6 oldal',
  keywords: ['nyitott mondat', 'szöveges feladat', 'osztás'],
  solution: `1. Vegyük le az utolsó, félkész oldal 5 matricáját az összesből:
   53 − 5 = 48 matrica van a teljesen tele oldalakon.
2. Egy tele oldalra 8 matrica fér, ezért:
   48 : 8 = **6 oldal** telt meg teljesen.

Ellenőrzés: 6 · 8 + 5 = 48 + 5 = 53 matrica.`
},
{
  id: 'G4-H-A-39',
  slotId: 'H-A-39',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.4',
  thinkingSub: '2.4',
  title: 'Gyertya égése',
  difficulty: 5,
  scenario: 'Egy **24 cm** magas gyertya egyenletesen ég. A táblázatban látható, milyen magas maradt az első két óra után.',
  question: 'Milyen magas lesz a gyertya **5 óra** égés után?',
  visual: {
    type: 'table',
    caption: 'A gyertya magassága',
    headers: ['Égési idő', 'Magasság'],
    rows: [
      ['0 óra', '24 cm'],
      ['1 óra', '21 cm'],
      ['2 óra', '18 cm'],
      ['5 óra', '?']
    ]
  },
  options: ['6 cm', '9 cm', '12 cm', '15 cm'],
  answer: '9 cm',
  keywords: ['változók kapcsolata', 'csökkenő sorozat', 'táblázat'],
  solution: `Nézzük meg, mennyit fogy a gyertya 1 óra alatt:
- 24 − 21 = 3 cm óránként.

5 óra alatt elfogy: 5 · 3 = 15 cm.
Ennyi marad belőle: 24 − 15 = **9 cm**.

*Vigyázz: a 15 cm az elfogyott rész, a kérdés a megmaradt magasság!*`
},
{
  id: 'G4-H-A-40',
  slotId: 'H-A-40',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Eperlekvár főzése',
  difficulty: 4,
  scenario: 'Nagymama **3 kosár** eperből **2 üveg** lekvárt tud főzni. A kertből ma **12 kosár** epret szedtek le.',
  question: 'Hány üveg lekvárt tud főzni a nagymama a **12 kosár** eperből?',
  visual: {
    type: 'table',
    caption: 'Lekvárfőzés aránya',
    headers: ['Eper (kosár)', 'Lekvár (üveg)'],
    rows: [
      ['3 kosár', '2 üveg'],
      ['6 kosár', '4 üveg'],
      ['12 kosár', '?']
    ]
  },
  options: ['6 üveg', '8 üveg', '9 üveg', '10 üveg'],
  answer: '8 üveg',
  keywords: ['arányosság', 'táblázat', 'szorzás'],
  solution: `Nézzük meg, hányszor annyi eper van ma, mint 3 kosár:
- 12 : 3 = 4-szer annyi eper.

Ezért a lekvár is **4-szer annyi** lesz:
- 4 · 2 = **8 üveg** lekvár.`
},
{
  id: 'G4-H-A-41',
  slotId: 'H-A-41',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Kirándulótérkép léptéke',
  difficulty: 3,
  scenario: 'Egy kirándulótérképen **1 cm** a valóságban **200 métert** jelent. A térképen a kilátó és a patak közötti ösvény **6 cm** hosszú.',
  question: 'Hány méter hosszú ez az ösvény a valóságban?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Térképen',
        formula: '1 cm → 200 m',
        result: '6 cm'
      },
      {
        label: 'Valóságban',
        formula: '6 · 200 m',
        result: '? m'
      }
    ]
  },
  options: ['600 m', '800 m', '1 200 m', '1 400 m'],
  answer: '1 200 m',
  keywords: ['méretarány', 'térkép', 'lépték'],
  solution: `Mivel 1 cm a térképen 200 m a valóságban, a 6 cm-hez szoroznunk kell:
- 6 · 200 = **1 200 m**.`
},
{
  id: 'G4-H-A-42',
  slotId: 'H-A-42',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Gofri receptje 12 főre',
  difficulty: 3,
  scenario: 'Anyával gofrit sütünk a szülinapi bulira. A szakácskönyv receptje **4 főre** szól, de mi **12 főre** szeretnénk sütni.',
  question: 'Hány gramm **lisztre** lesz szükség 12 főre?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 12,
    highlight: 'Liszt',
    ingredients: [
      {
        name: 'Liszt',
        amount: 250,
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
    ]
  },
  options: ['500 g', '750 g', '900 g', '1 000 g'],
  answer: '750 g',
  keywords: ['recept', 'arányosság', 'szorzás'],
  solution: `Hányszor több emberre sütünk, mint a receptben?
- 12 : 4 = **3-szor** annyi főre.

Ezért minden hozzávalóból 3-szor annyi kell. A liszt mennyisége:
- 250 · 3 = **750 g**.`
},
{
  id: 'G4-H-A-43',
  slotId: 'H-A-43',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.1',
  thinkingSub: '2.3',
  title: 'Kerítés festése',
  difficulty: 4,
  scenario: 'Apukával lefestjük a kerti kerítést. **2 doboz** festék pontosan **6 méter** kerítésre elég. A kerítésünk **18 méter** hosszú.',
  question: 'Hány doboz festék kell a teljes **18 méteres** kerítéshez?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '2 doboz festék',
        formula: '6 méter kerítésre elég'
      },
      {
        label: 'Teljes kerítés',
        formula: '18 méter hosszú',
        result: '? doboz'
      }
    ]
  },
  options: ['4 doboz', '6 doboz', '9 doboz', '12 doboz'],
  answer: '6 doboz',
  keywords: ['arányosság', 'egységre bontás', 'osztás'],
  solution: `Kétféleképpen is kiszámolhatjuk:
- 18 méter pontosan 3-szor annyi, mint 6 méter (18 : 6 = 3), így 3 · 2 = **6 doboz** festék kell.
- Vagy: 1 doboz 6 : 2 = 3 méterre elég, ezért 18 : 3 = **6 doboz** kell.

*Vigyázz: a 9 doboz akkor jön ki, ha 18 : 2-t számolsz!*`
},
{
  id: 'G4-H-A-44',
  slotId: 'H-A-44',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.2.2',
  thinkingSub: '2.3',
  title: 'Játékvonat és az igazi mozdony',
  difficulty: 4,
  scenario: 'Kristóf modellvonatán **1 cm** a valóságban **50 cm**-nek felel meg. A játékmozdony hossza **24 cm**.',
  question: 'Hány **méter** hosszú az igazi mozdony?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Modell',
        formula: '1 cm → 50 cm',
        result: '24 cm'
      },
      {
        label: 'Igazi mozdony',
        formula: '24 · 50 cm',
        result: '? m'
      }
    ]
  },
  options: ['10 m', '12 m', '15 m', '24 m'],
  answer: '12 m',
  keywords: ['méretarány', 'mértékegység-váltás', 'modell'],
  solution: `1. Számoljuk ki az igazi mozdony hosszát centiméterben:
   24 · 50 = 1 200 cm.
2. Váltsuk át méterbe (100 cm = 1 m):
   1 200 : 100 = **12 m**.

*Tipp: 2 cm a modellen 100 cm = 1 m a valóságban, ezért 24 : 2 = 12 m!*`
},
{
  id: 'G4-H-A-45',
  slotId: 'H-A-45',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Zsebpénz gyűjtése',
  difficulty: 4,
  scenario: 'Kati minden héten félretesz a zsebpénzéből a perselyébe: az 1. héten **200 Ft**-ot, a 2. héten **300 Ft**-ot, a 3. héten **400 Ft**-ot, és minden héten 100 Ft-tal többet tesz bele.',
  question: 'Mennyi pénz lesz Kati perselyében **összesen** az első **5 hét** után?',
  visual: {
    type: 'sequence',
    elements: ['200', '300', '400', '500', '?']
  },
  options: ['600 Ft', '1 500 Ft', '2 000 Ft', '2 500 Ft'],
  answer: '2 000 Ft',
  keywords: ['sorozat összege', 'pénz', 'szabálykövetés'],
  solution: `Először keressük meg az 5. hét összegét:
- 500 + 100 = 600 Ft.

Ezután adjuk össze mind az öt hét félretett pénzét:
- 200 + 300 + 400 + 500 + 600 = **2 000 Ft**.

*Vigyázz: a 600 Ft csak az 5. héten betett összeg, nem a teljes persely!*`
},
{
  id: 'G4-H-A-46',
  slotId: 'H-A-46',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.2',
  thinkingSub: '2.2',
  title: 'Bábszínház nézőtere',
  difficulty: 5,
  scenario: 'A bábszínházban az 1. sorban **6 szék** van, a 2. sorban **8 szék**, a 3. sorban **10 szék**, és hátrafelé minden sorban 2-vel több szék áll.',
  question: 'Hányadik sorban van pontosan **20 szék**?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 6
      },
      {
        label: '2. sor',
        count: 8
      },
      {
        label: '3. sor',
        count: 10
      }
    ]
  },
  options: ['6. sorban', '7. sorban', '8. sorban', '10. sorban'],
  answer: '8. sorban',
  keywords: ['sorozat', 'elem sorszáma', 'szabálykövetés'],
  solution: `Soroljuk fel a sorokat kettesével haladva:
- 1. sor: 6, 2. sor: 8, 3. sor: 10, 4. sor: 12,
- 5. sor: 14, 6. sor: 16, 7. sor: 18, **8. sor: 20**.

Így a **8. sorban** áll pontosan 20 szék.

*Vigyázz: a 10. sorban már 24 szék lenne, mert az 1. sor 6 székkel indult, nem 2-vel!*`
},
{
  id: 'G4-H-A-47',
  slotId: 'H-A-47',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.1',
  thinkingSub: '2.2',
  title: 'Kisvasút kocsijainak számozása',
  difficulty: 2,
  scenario: 'Az erdei kisvasút kocsijaiban sorban számozzák az üléseket. Az 1. kocsiban a 16-os, a 2.-ban a 32-es, a 3.-ban a 48-as, a 4.-ben a 64-es az utolsó ülés.',
  question: 'Hányas az utolsó ülés az **5. kocsiban**?',
  visual: {
    type: 'sequence',
    elements: ['16', '32', '48', '64', '?']
  },
  options: ['72-es', '76-os', '80-as', '84-es'],
  answer: '80-as',
  keywords: ['sorozat', 'következő elem', 'szabály'],
  solution: `Minden kocsiban ugyanannyi ülés van:
- 32 − 16 = 16 ülés kocsinként.

Az 5. kocsi utolsó ülése: 64 + 16 = **80-as**.`
},
{
  id: 'G4-H-A-48',
  slotId: 'H-A-48',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.4.3',
  thinkingSub: '2.4',
  title: 'Könyvek a polcokon',
  difficulty: 6,
  scenario: 'Egy négy polcból álló könyvespolcon a legfelső polcon **9 könyv** áll, és lefelé haladva minden polcon **4-gyel több** könyv van, mint a felette levőn.',
  question: 'Hány könyv van **összesen** a négy polcon?',
  visual: {
    type: 'table',
    caption: 'Könyvek száma polconként',
    headers: ['Polc', 'Könyvek száma'],
    rows: [
      ['1. polc (felső)', '9 db'],
      ['2. polc', '13 db'],
      ['3. polc', '?'],
      ['4. polc (alsó)', '?']
    ]
  },
  options: ['52 könyv', '56 könyv', '60 könyv', '64 könyv'],
  answer: '60 könyv',
  keywords: ['sorozat összege', 'táblázat', 'összeadás'],
  solution: `Számoljuk ki a hiányzó két polcot:
- 3. polc: 13 + 4 = 17 könyv
- 4. polc: 17 + 4 = 21 könyv

Adjuk össze mind a négy polcot:
- 9 + 13 + 17 + 21 = (9 + 21) + (13 + 17) = 30 + 30 = **60 könyv**.`
},
{
  id: 'G4-H-A-49',
  slotId: 'H-A-49',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.1.3',
  thinkingSub: '2.4',
  title: 'Csomagküldés díja',
  difficulty: 2,
  scenario: 'A postán egy doboz feladása **600 Ft** alapdíjba kerül, és ezen felül minden kilogrammért **200 Ft**-ot kell fizetni.',
  question: 'Mennyibe kerül egy **6 kg**-os csomag feladása?',
  visual: {
    type: 'table',
    caption: 'Csomagküldési díjak',
    headers: ['Tömeg', 'Díj'],
    rows: [
      ['1 kg', '800 Ft'],
      ['2 kg', '1 000 Ft'],
      ['3 kg', '1 200 Ft'],
      ['6 kg', '?']
    ]
  },
  options: ['1 200 Ft', '1 600 Ft', '1 800 Ft', '2 000 Ft'],
  answer: '1 800 Ft',
  keywords: ['hozzárendelési szabály', 'táblázat', 'alapdíj'],
  solution: `1. A 6 kg tömegdíja: 6 · 200 = 1 200 Ft.
2. Ehhez hozzáadjuk az alapdíjat: 1 200 + 600 = **1 800 Ft**.

*Vigyázz: nem lehet egyszerűen megduplázni a 3 kg-os csomag 1 200 Ft-os díját, mert akkor az alapdíjat kétszer számolnád!*`
},
{
  id: 'G4-H-A-50',
  slotId: 'H-A-50',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'A',
  contentSub: '2.3.1',
  thinkingSub: '2.4',
  title: 'Uszodabérlet vagy napijegy?',
  difficulty: 6,
  scenario: 'Az uszodában egy napijegy **650 Ft**, egy **10 alkalmas bérlet** pedig **5 200 Ft**. Peti havonta 10-szer jár úszni.',
  question: 'Mennyit **spórol** Peti egy hónapban, ha napijegyek helyett a 10 alkalmas bérletet veszi meg?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napijegy',
        formula: '650 Ft / alkalom'
      },
      {
        label: '10 alkalmas bérlet',
        formula: '5 200 Ft összesen'
      }
    ]
  },
  options: ['1 100 Ft-ot', '1 200 Ft-ot', '1 300 Ft-ot', '1 500 Ft-ot'],
  answer: '1 300 Ft-ot',
  keywords: ['összehasonlítás', 'költségszámítás', 'különbség'],
  solution: `1. Számoljuk ki, mennyibe kerülne 10 napijegy:
   10 · 650 = 6 500 Ft.
2. Vonjuk ki belőle a bérlet árát:
   6 500 − 5 200 = **1 300 Ft-ot** spórol Peti.`
},
{
  id: 'G4-H-K-01',
  slotId: 'H-K-01',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.1',
  title: 'Edzésidő és távolugrás',
  difficulty: 4,
  scenario: 'Egy sportnapon 8 negyedikes gyereknél feljegyezték, hány órát edzenek hetente, és hány centimétert ugrottak távolba.',
  question: 'Mit mutat a pontdiagram az edzésidő és a távolugrás eredménye közötti kapcsolatról?',
  visual: {
    type: 'scatterPlot',
    xMin: 0,
    xMax: 5,
    yMin: 100,
    yMax: 250,
    xLabel: 'Heti edzésidő (óra)',
    yLabel: 'Távolugrás (cm)',
    points: [
      {
        x: 1,
        y: 125
      },
      {
        x: 1,
        y: 140
      },
      {
        x: 2,
        y: 155
      },
      {
        x: 2,
        y: 165
      },
      {
        x: 3,
        y: 180
      },
      {
        x: 3,
        y: 195
      },
      {
        x: 4,
        y: 210
      },
      {
        x: 5,
        y: 230
      }
    ]
  },
  options: [
    'Minél többet edzenek, általában annál nagyobbat ugranak.',
    'Minél többet edzenek, általában annál kisebbet ugranak.',
    'Minden gyerek pontosan ugyanannyit ugrott.',
    'Nincs semmilyen kapcsolat az edzésidő és az ugrás hossza között.'
  ],
  answer: 'Minél többet edzenek, általában annál nagyobbat ugranak.',
  keywords: ['pontdiagram', 'összefüggés', 'változók kapcsolata'],
  solution: `Nézzük meg a pontok elhelyezkedését balról jobbra haladva!

- Aki hetente **1 órát** edz, 125–140 cm-t ugrott.
- Aki **3 órát** edz, már 180–195 cm-t ugrott.
- Aki **5 órát** edz, 230 cm-t ugrott.

A pontok balról jobbra haladva egyre magasabbra kerülnek, tehát **minél többet edzenek, általában annál nagyobbat ugranak**.

*Vigyázz: ne csak egyetlen pontot nézz meg, hanem az összes pont közös irányát!*`
},
{
  id: 'G4-H-K-02',
  slotId: 'H-K-02',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Testvérek életkora',
  difficulty: 6,
  scenario: 'Nóri most **4 évvel idősebb** az öccsénél, Bencénél. **3 év múlva** a két testvér együtt pontosan **26 éves** lesz.',
  question: 'Hány éves most Nóri?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Különbség most',
        formula: 'Nóri = Bence + 4 év'
      },
      {
        label: '3 év múlva együtt',
        formula: 'Nóri + Bence = 26 év'
      }
    ]
  },
  options: ['8 éves', '10 éves', '12 éves', '15 éves'],
  answer: '12 éves',
  keywords: ['életkor', 'összeg és különbség', 'nyitott mondat'],
  solution: `Számoljuk ki először, hány évesek **most** együtt!

3 év múlva mindkét gyerek 3 évvel idősebb lesz, tehát együtt 3 + 3 = 6 évvel lesznek idősebbek:
26 − 6 = **20 év** a mostani koruk összege.

Ha Nóri is ugyanannyi idős lenne, mint Bence, akkor együtt 20 − 4 = 16 évesek lennének.
- Bence most: 16 : 2 = **8 éves**
- Nóri most: 8 + 4 = **12 éves**

Ellenőrzés: 3 év múlva Bence 11, Nóri 15 éves lesz, együtt 11 + 15 = 26 év.

*Vigyázz: 3 év múlva mindkét testvér öregszik 3 évet, nem csak az egyikük! Ha csak 3-at vonsz ki 26-ból, elcsúszik a megoldás.*`
},
{
  id: 'G4-H-K-03',
  slotId: 'H-K-03',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Perselyben gyűlő zsebpénz',
  difficulty: 6,
  scenario: 'Marci hétfőn **200 Ft**-ot tesz a perselyébe, majd minden következő napon **100 Ft-tal többet**, mint az előző napon.',
  question: 'Mennyi pénz gyűlik össze a perselyben **péntek estére** (5 nap alatt)?',
  visual: {
    type: 'table',
    caption: 'Marci napi befizetései',
    headers: ['Nap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
    rows: [
      ['Befizetés', '200 Ft', '300 Ft', '?', '?', '?']
    ]
  },
  options: ['600 Ft', '1 400 Ft', '2 000 Ft', '2 500 Ft'],
  answer: '2 000 Ft',
  keywords: ['sorozat összege', 'takarékoskodás', 'szabálykövetés'],
  solution: `Írjuk fel, mennyi pénzt tesz Marci a perselybe az egyes napokon!

- Hétfő: 200 Ft
- Kedd: 300 Ft
- Szerda: 400 Ft
- Csütörtök: 500 Ft
- Péntek: 600 Ft

Adjuk össze az 5 nap befizetéseit:
200 + 300 + 400 + 500 + 600 = **2 000 Ft**.

*Vigyázz: a 600 Ft csak a pénteki befizetés, a kérdés viszont az összes pénzre vonatkozik!*`
},
{
  id: 'G4-H-K-04',
  slotId: 'H-K-04',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Gyümölcstál arányai',
  difficulty: 4,
  scenario: 'Anya minden **3 alma** mellé **2 körtét** tesz a gyümölcstálba. Összesen **12 alma** került a tálba.',
  question: 'Hány **gyümölcs** van így **összesen** a tálban?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Szabály',
        formula: '3 alma mellé 2 körte'
      },
      {
        label: 'A tálban',
        formula: '12 alma + ? körte'
      }
    ]
  },
  options: ['8 darab', '18 darab', '20 darab', '24 darab'],
  answer: '20 darab',
  keywords: ['arány', 'csoportosítás', 'összes darab'],
  solution: `Nézzük meg, hányszor került 3 alma a tálba!

12 : 3 = **4 csoport** alma van a tálban.

Minden csoporthoz 2 körte tartozik:
4 · 2 = **8 körte**.

Összesen a tálban: 12 alma + 8 körte = **20 darab** gyümölcs.

*Vigyázz: a 8 darab csak a körték száma — a kérdés az összes gyümölcsre kíváncsi!*`
},
{
  id: 'G4-H-K-05',
  slotId: 'H-K-05',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.1',
  title: 'Két kerékpáros találkozása',
  difficulty: 5,
  scenario: 'Peti és Sári ugyanazon a **30 km-es** kerékpárúton tekernek **egymás felé**. A grafikon megmutatja, hány kilométerre vannak a rajttól az indulás után.',
  question: 'Hány **perc** múlva találkoznak, és hány **kilométerre** a rajttól?',
  visual: {
    type: 'lineChart',
    xLabel: 'Idő (perc)',
    yLabel: 'Távolság a rajttól (km)',
    yMin: 0,
    yMax: 30,
    series: [
      {
        name: 'Peti',
        color: '#2563eb',
        points: [
          {
            x: '0',
            y: 0
          },
          {
            x: '10',
            y: 5
          },
          {
            x: '20',
            y: 10
          },
          {
            x: '30',
            y: 15
          }
        ]
      },
      {
        name: 'Sári',
        color: '#ef4444',
        points: [
          {
            x: '0',
            y: 30
          },
          {
            x: '10',
            y: 20
          },
          {
            x: '20',
            y: 10
          },
          {
            x: '30',
            y: 0
          }
        ]
      }
    ]
  },
  options: [
    '10 perc múlva, 10 km-re',
    '15 perc múlva, 15 km-re',
    '20 perc múlva, 10 km-re',
    '30 perc múlva, 15 km-re'
  ],
  answer: '20 perc múlva, 10 km-re',
  keywords: ['vonaldiagram', 'metszéspont', 'találkozás'],
  solution: `A két kerékpáros akkor találkozik, amikor **ugyanabban az időpontban ugyanannyi kilométerre** vannak a rajttól — vagyis ahol a két vonal metszi egymást.

A grafikonon a kék és a piros vonal a **20 percnél** találkozik, pontosan **10 km** magasságban.

*Vigyázz: nem félúton (15 km-nél) találkoznak, mert Sári gyorsabban teker, mint Peti!*`
},
{
  id: 'G4-H-K-06',
  slotId: 'H-K-06',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Állatkerti belépők',
  difficulty: 7,
  scenario: 'Az állatkertben a **felnőtt jegy 1 500 Ft**, a **gyerekjegy 1 000 Ft**. Egy család összesen **5 jegyet** vett, és **6 000 Ft**-ot fizetett.',
  question: 'Hány **gyerekjegyet** vettek?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Felnőtt jegy',
        formula: '1 500 Ft / db'
      },
      {
        label: 'Gyerekjegy',
        formula: '1 000 Ft / db'
      },
      {
        label: 'Összesen',
        formula: '5 jegy = 6 000 Ft'
      }
    ]
  },
  options: ['1 gyerekjegy', '2 gyerekjegy', '3 gyerekjegy', '4 gyerekjegy'],
  answer: '3 gyerekjegy',
  keywords: ['próbálgatás', 'nyitott mondat', 'kétféle ár'],
  solution: `Tegyük fel először, hogy mind az 5 jegy gyerekjegy volt!
Akkor 5 · 1 000 = **5 000 Ft**-ot fizettek volna.

Valójában 6 000 Ft-ot fizettek, vagyis 6 000 − 5 000 = **1 000 Ft-tal többet**.

Minden felnőtt jegy 1 500 − 1 000 = **500 Ft-tal drágább** a gyerekjegynél.
Hányszor 500 Ft tesz ki 1 000 Ft-ot?
1 000 : 500 = **2 felnőtt jegy**.

A maradék 5 − 2 = **3 gyerekjegy**.
Ellenőrzés: 2 · 1 500 + 3 · 1 000 = 3 000 + 3 000 = 6 000 Ft.

*Vigyázz: a 2 a felnőtt jegyek száma — mindig ellenőrizd, melyik jegytípusra kérdez a feladat!*`
},
{
  id: 'G4-H-K-07',
  slotId: 'H-K-07',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.1',
  title: 'Könyvtári kölcsönzések',
  difficulty: 5,
  scenario: 'A csoportosított oszlopdiagram azt mutatja, hány **mesekönyvet** és hány **ismeretterjesztő könyvet** kölcsönöztek ki a negyedikesek négy hónap alatt.',
  question: 'Melyik hónapban kölcsönözték ki **összesen a legtöbb** könyvet?',
  visual: {
    type: 'groupedBar',
    categories: ['Jan', 'Feb', 'Már', 'Ápr'],
    yMax: 50,
    yLabel: 'Könyvek (db)',
    series: [
      {
        name: 'Mesekönyv',
        color: '#2563eb',
        values: [35, 42, 38, 45]
      },
      {
        name: 'Ismeretterjesztő',
        color: '#f59e0b',
        values: [28, 25, 34, 20]
      }
    ]
  },
  options: ['Januárban', 'Februárban', 'Márciusban', 'Áprilisban'],
  answer: 'Márciusban',
  keywords: ['oszlopdiagram', 'összesítés', 'összehasonlítás'],
  solution: `Adjuk össze mindegyik hónapban a két oszlop értékét!

- Január: 35 + 28 = **63 könyv**
- Február: 42 + 25 = **67 könyv**
- Március: 38 + 34 = **72 könyv**
- Április: 45 + 20 = **65 könyv**

A legtöbb könyvet **márciusban** (72 darabot) kölcsönözték ki.

*Vigyázz: áprilisban van a legmagasabb egyes oszlop (45), de a másik oszlop alacsony (20), ezért az összegük kisebb, mint márciusban!*`
},
{
  id: 'G4-H-K-08',
  slotId: 'H-K-08',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Bábszínházi nézőtér',
  difficulty: 6,
  scenario: 'Egy bábszínház nézőterén az első sorban **12 szék** van. Minden hátrébb lévő sorban **3 székkel több** áll, mint az előtte lévőben.',
  question: 'Hány szék van összesen az **első 6 sorban**?',
  visual: {
    type: 'table',
    caption: 'Székek száma soronként',
    headers: ['Sor', '1.', '2.', '3.', '4.', '5.', '6.'],
    rows: [
      ['Székek', '12', '15', '18', '?', '?', '?']
    ]
  },
  options: ['27 szék', '90 szék', '117 szék', '120 szék'],
  answer: '117 szék',
  keywords: ['sorozat összege', 'szabálykövetés', 'táblázat'],
  solution: `Számoljuk ki a hiányzó sorok székszámát (+3 minden sorban):

- 1. sor: 12
- 2. sor: 15
- 3. sor: 18
- 4. sor: 21
- 5. sor: 24
- 6. sor: 27

Adjuk össze ügyesen, párosítva a szélekről befelé:
(12 + 27) + (15 + 24) + (18 + 21) = 39 + 39 + 39 = 3 · 39 = **117 szék**.

*Vigyázz: a 27 csak a 6. sor székeinek száma, a 90 pedig az első 5 sor összege!*`
},
{
  id: 'G4-H-K-09',
  slotId: 'H-K-09',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.3',
  thinkingSub: '3.2',
  title: 'Szabálygép visszafelé',
  difficulty: 6,
  scenario: 'Bori szabálygépe a bedobott számkártya számát először **megszorozza 3-mal**, majd az eredményből **kivon 4-et**. A gépből a **23** jött ki.',
  question: 'Melyik számkártyát dobta be Bori a gépbe?',
  visual: {
    type: 'formula',
    formula: '□ · 3 − 4 = 23',
    variables: [
      {
        name: '□',
        desc: 'a bedobott számkártya száma'
      }
    ]
  },
  options: ['7-es kártya', '9-es kártya', '11-es kártya', '65-ös kártya'],
  answer: '9-es kártya',
  keywords: ['szabálygép', 'visszafelé számolás', 'nyitott mondat'],
  solution: `Haladjunk **visszafelé** a gép lépésein, minden művelet ellentettjét elvégezve!

1. A kivonás ellentettje az összeadás: 23 + 4 = **27**.
2. A 3-mal való szorzás ellentettje a 3-mal való osztás: 27 : 3 = **9**.

Ellenőrzés előrefelé: 9 · 3 = 27, majd 27 − 4 = 23. Pontosan jó!

*Vigyázz: ne a kivonást végezd el újra (23 − 4), és ne 23-at szorozz 3-mal — visszafelé haladva mindig az ellentétes műveletet használjuk!*`
},
{
  id: 'G4-H-K-10',
  slotId: 'H-K-10',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Napijegy vagy heti bérlet?',
  difficulty: 5,
  scenario: 'Az uszodában egy **napijegy 800 Ft**, a **heti bérlet pedig 3 500 Ft** (amivel egy héten bármennyiszer be lehet menni).',
  question: 'Melyik állítás **IGAZ**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napijegy',
        formula: '800 Ft / alkalom'
      },
      {
        label: 'Heti bérlet',
        formula: '3 500 Ft / hét'
      }
    ]
  },
  options: [
    '4 alkalomra már olcsóbb a heti bérlet.',
    '5 alkalomra a heti bérlettel 500 Ft-ot spórolunk.',
    '3 alkalomra a napijegyek többe kerülnek 3 000 Ft-nál.',
    'Pontosan 5 napijegy kerül annyiba, mint a heti bérlet.'
  ],
  answer: '5 alkalomra a heti bérlettel 500 Ft-ot spórolunk.',
  keywords: ['díjszabás', 'összehasonlítás', 'állítás értékelése'],
  solution: `Számoljuk ki a napijegyek árát különböző alkalomszámokra!

- 3 alkalom: 3 · 800 = 2 400 Ft (ez kevesebb 3 000 Ft-nál → a 3. állítás hamis).
- 4 alkalom: 4 · 800 = 3 200 Ft (ez még olcsóbb, mint a 3 500 Ft-os bérlet → az 1. állítás hamis).
- 5 alkalom: 5 · 800 = 4 000 Ft (nem egyenlő 3 500 Ft-tal → a 4. állítás hamis).

5 alkalomra a különbség: 4 000 − 3 500 = **500 Ft**, tehát a heti bérlettel valóban **500 Ft-ot spórolunk**.

*Vigyázz: mindig számold ki pontosan mind a négy állítást, mielőtt választasz!*`
},
{
  id: 'G4-H-K-11',
  slotId: 'H-K-11',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.2',
  title: 'Mikor éri utol Zsófi Dávidot?',
  difficulty: 6,
  scenario: 'Dávidnak most **2 400 Ft**-ja van, és minden héten **300 Ft**-ot tesz hozzá. Zsófinak most **1 200 Ft**-ja van, de ő minden héten **600 Ft**-ot tesz félre.',
  question: 'Hány **hét** múlva lesz pontosan **ugyanannyi** pénzük?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Dávid',
        formula: '2 400 Ft + hetente 300 Ft'
      },
      {
        label: 'Zsófi',
        formula: '1 200 Ft + hetente 600 Ft'
      }
    ]
  },
  options: ['2 hét múlva', '3 hét múlva', '4 hét múlva', '6 hét múlva'],
  answer: '4 hét múlva',
  keywords: ['utolérés', 'takarékoskodás', 'különbség csökkenése'],
  solution: `Nézzük meg, mekkora a különbség most, és mennyivel csökken hetente!

- Induláskor Dávidnak 2 400 − 1 200 = **1 200 Ft-tal** többje van.
- Hetente Zsófi 600 − 300 = **300 Ft-tal** többet tesz félre, tehát ennyivel csökkenti a lemaradását.

Hány hét alatt dolgozza le az 1 200 Ft-os különbséget?
1 200 : 300 = **4 hét** múlva.

Ellenőrzés 4 hét múlva:
- Dávid: 2 400 + 4 · 300 = 2 400 + 1 200 = 3 600 Ft
- Zsófi: 1 200 + 4 · 600 = 1 200 + 2 400 = 3 600 Ft

*Vigyázz: ne 600-zal oszd el az 1 200-at, mert közben Dávid pénze is nő hetente 300 Ft-tal!*`
},
{
  id: 'G4-H-K-12',
  slotId: 'H-K-12',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.1',
  title: 'Két palánta növekedése',
  difficulty: 5,
  scenario: 'A vonaldiagram egy napraforgó- és egy paradicsompalánta magasságát mutatja az ültetést követő 3 héten át. Mindkét növény egyenletesen nő.',
  question: 'Ha ugyanígy nőnek tovább, hány centiméterrel lesz magasabb a napraforgó a paradicsomnál a **4. héten**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Idő',
    yLabel: 'Magasság (cm)',
    yMin: 0,
    yMax: 30,
    series: [
      {
        name: 'Napraforgó',
        color: '#f59e0b',
        points: [
          {
            x: '0. hét',
            y: 0
          },
          {
            x: '1. hét',
            y: 10
          },
          {
            x: '2. hét',
            y: 20
          },
          {
            x: '3. hét',
            y: 30
          }
        ]
      },
      {
        name: 'Paradicsom',
        color: '#16a34a',
        points: [
          {
            x: '0. hét',
            y: 10
          },
          {
            x: '1. hét',
            y: 15
          },
          {
            x: '2. hét',
            y: 20
          },
          {
            x: '3. hét',
            y: 25
          }
        ]
      }
    ]
  },
  options: ['5 cm-rel', '10 cm-rel', '15 cm-rel', '40 cm-rel'],
  answer: '10 cm-rel',
  keywords: ['vonaldiagram', 'folytatás', 'növekedési ütem'],
  solution: `Olvassuk le a grafikonról, mennyit nőnek hetente a növények!

- A napraforgó hetente **10 cm**-t nő (0 → 10 → 20 → 30), ezért a 4. héten: 30 + 10 = **40 cm** lesz.
- A paradicsom hetente **5 cm**-t nő (10 → 15 → 20 → 25), ezért a 4. héten: 25 + 5 = **30 cm** lesz.

A különbség a 4. héten: 40 − 30 = **10 cm**.

*Vigyázz: az 5 cm csak a 3. heti különbség, a 40 cm pedig a napraforgó teljes magassága, nem a különbség!*`
},
{
  id: 'G4-H-K-13',
  slotId: 'H-K-13',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Matricaalbumok',
  difficulty: 6,
  scenario: 'Lilinek **3-szor annyi** matricája van, mint Gergőnek. Ha Lili adna Gergőnek **10 matricát**, akkor pontosan **ugyanannyi** matricájuk lenne.',
  question: 'Hány matricája van most **Gergőnek**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Most',
        formula: 'Lili = 3 · Gergő'
      },
      {
        label: 'Átadás után',
        formula: 'Lili − 10 = Gergő + 10'
      }
    ]
  },
  options: ['5 matrica', '10 matrica', '15 matrica', '20 matrica'],
  answer: '10 matrica',
  keywords: ['többszörös', 'átadás', 'nyitott mondat'],
  solution: `Ha Lili ad 10 matricát Gergőnek, és így egyenlő lesz a matricáik száma, akkor most Lilinek **2 · 10 = 20 matricával** van többje (mert az egyiknél 10-zel csökken, a másiknál 10-zel nő).

Rajzoljuk fel részekkel:
- Gergő: 1 rész
- Lili: 3 rész

A különbség 3 − 1 = **2 rész**, és ez éppen **20 matrica**.
Tehát 1 rész = 20 : 2 = **10 matrica**.

Gergőnek most **10 matricája** van (Lilinek 30).
Ellenőrzés: 30 − 10 = 20 és 10 + 10 = 20.

*Vigyázz: ha valaki 10-et ad át a másiknak, a különbségük nem 10, hanem 20 volt!*`
},
{
  id: 'G4-H-K-14',
  slotId: 'H-K-14',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.6',
  title: 'Almás és körtés láda',
  difficulty: 7,
  scenario: 'Egy **almás láda** és egy **körtés láda** együtt **26 kg**. Egy almás láda és **két** körtés láda együtt **38 kg**.',
  question: 'Hány kilogramm egy **almás láda**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. mérés',
        formula: '1 almás + 1 körtés = 26 kg'
      },
      {
        label: '2. mérés',
        formula: '1 almás + 2 körtés = 38 kg'
      }
    ]
  },
  options: ['12 kg', '13 kg', '14 kg', '16 kg'],
  answer: '14 kg',
  keywords: ['összefüggés', 'különbség', 'tömeg'],
  solution: `Hasonlítsuk össze a két mérést!

A 2. mérésben pontosan **1 körtés ládával** van több, mint az 1. mérésben.
Ezért a tömegek különbsége éppen 1 körtés láda tömege:
38 − 26 = **12 kg** egy körtés láda.

Most már az 1. mérésből megkapjuk az almás ládát:
26 − 12 = **14 kg**.

Ellenőrzés: 14 + 12 = 26 kg, és 14 + 12 + 12 = 38 kg.

*Vigyázz: a 12 kg a körtés láda tömege — mindig ellenőrizd, melyik ládát kérdezi a feladat!*`
},
{
  id: 'G4-H-K-15',
  slotId: 'H-K-15',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.1',
  thinkingSub: '3.2',
  title: 'Társasjáték pontszáma',
  difficulty: 5,
  scenario: 'Egy társasjátékban minden **arany tallér 50 pontot**, minden **ezüst tallér 20 pontot** ér. Ádám **6 arany tallért** szerzett, és összesen **420 pontja** lett.',
  question: 'Hány **ezüst tallért** szerzett Ádám?',
  visual: {
    type: 'formula',
    formula: 'Összpont = arany · 50 + ezüst · 20',
    variables: [
      {
        name: 'arany',
        desc: '6 db'
      },
      {
        name: 'Összpont',
        desc: '420 pont'
      }
    ]
  },
  options: ['4 ezüst tallér', '6 ezüst tallér', '8 ezüst tallér', '12 ezüst tallér'],
  answer: '6 ezüst tallér',
  keywords: ['képlet', 'visszafelé számolás', 'pontrendszer'],
  solution: `Számoljuk ki először, hány pontot ért a 6 arany tallér!
6 · 50 = **300 pont**.

A maradék pontot az ezüst tallérok adták:
420 − 300 = **120 pont**.

Mivel egy ezüst tallér 20 pontot ér:
120 : 20 = **6 ezüst tallér**.

*Vigyázz: a 120 még a pontszám, nem a tallérok száma — el kell osztani 20-szal!*`
},
{
  id: 'G4-H-K-16',
  slotId: 'H-K-16',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.2',
  title: 'Lépcsőzetes csempeminta',
  difficulty: 6,
  scenario: 'Máté sárga csempékből épít egyre hosszabb sorokat a rajz szerint: az 1. sorban 3, a 2. sorban 5, a 3. sorban 7, a 4. sorban 9 csempe van.',
  question: 'Hány csempe lesz a **10. sorban**?',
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
  options: ['19 csempe', '20 csempe', '21 csempe', '23 csempe'],
  answer: '21 csempe',
  keywords: ['csempesor', 'adott sorszámú elem', 'szabálykövetés'],
  solution: `Keressük meg a kapcsolatot a sor sorszáma és a csempék száma között!

- 1. sor: 2 · 1 + 1 = 3
- 2. sor: 2 · 2 + 1 = 5
- 3. sor: 2 · 3 + 1 = 7
- 4. sor: 2 · 4 + 1 = 9

Minden sorban a sorszám kétszeresénél 1-gyel több csempe van.
A 10. sorban tehát: 2 · 10 + 1 = **21 csempe**.

(Ellenőrizhetjük kettesével lépkedve is: 5. sor: 11, 6.: 13, 7.: 15, 8.: 17, 9.: 19, 10.: 21.)

*Vigyázz: ha egyszerűen megduplázod a 10-et (20), lemarad az első sorban lévő plusz 1 csempe!*`
},
{
  id: 'G4-H-K-17',
  slotId: 'H-K-17',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.6',
  title: 'Gyufaszál-négyzetek',
  difficulty: 6,
  scenario: 'Anna gyufaszálakból egymáshoz csatlakozó négyzeteket rak ki egy sorba. 1 négyzethez **4**, 2 négyzethez **7**, 3 négyzethez **10** gyufaszál kell.',
  question: 'Hány gyufaszál kell **8** ilyen egymáshoz csatlakozó négyzethez?',
  visual: {
    type: 'figure',
    width: 11,
    height: 3,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.5, 1],
          [1.5, 1],
          [1.5, 2],
          [0.5, 2]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'text',
        at: [1, 0.4],
        text: '1 négyzet (4)',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [3, 1],
          [4, 1],
          [4, 2],
          [3, 2]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'polygon',
        points: [
          [4, 1],
          [5, 1],
          [5, 2],
          [4, 2]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'text',
        at: [4, 0.4],
        text: '2 négyzet (7)',
        size: 11
      },
      {
        kind: 'polygon',
        points: [
          [6.5, 1],
          [7.5, 1],
          [7.5, 2],
          [6.5, 2]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'polygon',
        points: [
          [7.5, 1],
          [8.5, 1],
          [8.5, 2],
          [7.5, 2]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'polygon',
        points: [
          [8.5, 1],
          [9.5, 1],
          [9.5, 2],
          [8.5, 2]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'text',
        at: [8, 0.4],
        text: '3 négyzet (10)',
        size: 11
      }
    ]
  },
  options: ['24 gyufaszál', '25 gyufaszál', '28 gyufaszál', '32 gyufaszál'],
  answer: '25 gyufaszál',
  keywords: ['gyufaszál', 'mintázat', 'szabálykövetés'],
  solution: `Az első négyzethez **4 gyufaszál** kell. Minden további négyzethez már csak **3 új gyufaszál** kell, mert a bal oldali fala közös az előző négyzettel!

8 négyzethez az első után még 7 új négyzetet teszünk hozzá:
4 + 7 · 3 = 4 + 21 = **25 gyufaszál**.

Másképp: a bal szélen van 1 kezdő gyufaszál, és minden négyzet 3-at ad hozzá: 1 + 8 · 3 = **25 gyufaszál**.

*Vigyázz: 8 · 4 = 32 csak akkor lenne igaz, ha a négyzetek nem érnének össze!*`
},
{
  id: 'G4-H-K-18',
  slotId: 'H-K-18',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.1',
  thinkingSub: '3.1',
  title: 'Olvasási napló szabálya',
  difficulty: 5,
  scenario: 'Dóri minden este felírja, hányadik oldalig jutott a könyvében. Az első 5 este számai láthatók a sorozatban.',
  question: 'Ha ugyanezzel a szabállyal folytatja, a **7. estén** (a kérdőjel **utáni** napon) hányadik oldalig jut el?',
  visual: {
    type: 'sequence',
    elements: [2, 4, 7, 11, 16, '?']
  },
  options: ['22. oldal', '28. oldal', '29. oldal', '30. oldal'],
  answer: '29. oldal',
  keywords: ['számsorozat', 'növekvő különbség', 'szabálykövetés'],
  solution: `Vizsgáljuk meg, mennyivel nőnek az egymást követő számok!

- 2 → 4: **+2**
- 4 → 7: **+3**
- 7 → 11: **+4**
- 11 → 16: **+5**

A különbség minden este 1-gyel nagyobb! Folytassuk a sort:
- 6. este (a kérdőjel helye): 16 + 6 = **22. oldal**
- 7. este: 22 + 7 = **29. oldal**

*Vigyázz: a 22. oldal a 6. este eredménye — a kérdés a 7. estére kérdez!*`
},
{
  id: 'G4-H-K-19',
  slotId: 'H-K-19',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.5',
  title: 'Színes gyöngysor',
  difficulty: 6,
  scenario: 'Eszter karkötőt fűz ismétlődő mintával: **2 piros, 1 sárga, 2 kék** gyöngyöt fűz fel újra meg újra (egy 5 gyöngyös szakasz ismétlődik).',
  question: 'Milyen színű lesz a **23. gyöngy**, és addig összesen hány **sárga** gyöngyöt fűzött fel?',
  visual: {
    type: 'figure',
    width: 11,
    height: 2,
    grid: false,
    shapes: [
      {
        kind: 'circle',
        c: [1, 1],
        r: 0.4,
        fill: '#ef4444',
        stroke: '#991b1b'
      },
      {
        kind: 'circle',
        c: [2, 1],
        r: 0.4,
        fill: '#ef4444',
        stroke: '#991b1b'
      },
      {
        kind: 'circle',
        c: [3, 1],
        r: 0.4,
        fill: '#facc15',
        stroke: '#a16207'
      },
      {
        kind: 'circle',
        c: [4, 1],
        r: 0.4,
        fill: '#3b82f6',
        stroke: '#1e40af'
      },
      {
        kind: 'circle',
        c: [5, 1],
        r: 0.4,
        fill: '#3b82f6',
        stroke: '#1e40af'
      },
      {
        kind: 'circle',
        c: [6, 1],
        r: 0.4,
        fill: '#ef4444',
        stroke: '#991b1b'
      },
      {
        kind: 'circle',
        c: [7, 1],
        r: 0.4,
        fill: '#ef4444',
        stroke: '#991b1b'
      },
      {
        kind: 'circle',
        c: [8, 1],
        r: 0.4,
        fill: '#facc15',
        stroke: '#a16207'
      },
      {
        kind: 'circle',
        c: [9, 1],
        r: 0.4,
        fill: '#3b82f6',
        stroke: '#1e40af'
      },
      {
        kind: 'circle',
        c: [10, 1],
        r: 0.4,
        fill: '#3b82f6',
        stroke: '#1e40af'
      }
    ]
  },
  options: ['piros, és 4 sárga', 'sárga, és 4 sárga', 'sárga, és 5 sárga', 'kék, és 5 sárga'],
  answer: 'sárga, és 5 sárga',
  keywords: ['ismétlődő minta', 'maradékos osztás', 'sorszám'],
  solution: `Egy teljes minta **5 gyöngyből** áll (P, P, S, K, K), és mindegyikben **1 sárga** van.

Osszuk el a 23-at 5-tel:
23 = 4 · 5 + 3 (vagyis 4 teljes minta, és még 3 gyöngy).

- A 4 teljes mintában 4 · 1 = **4 sárga** gyöngy van (ez az első 20 gyöngy).
- A maradék 3 gyöngy sorrendben: 21. piros, 22. piros, **23. sárga**.

Így a 23. gyöngy **sárga**, és vele együtt összesen 4 + 1 = **5 sárga** gyöngyöt fűzött fel.

*Vigyázz: ne felejtsd el beleszámolni magát a 23. gyöngyöt is a sárga gyöngyök közé!*`
},
{
  id: 'G4-H-K-20',
  slotId: 'H-K-20',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.2',
  thinkingSub: '3.2',
  title: 'Kirándulás térképen',
  difficulty: 5,
  scenario: 'Egy kirándulótérképen **2 cm** a valóságban **500 m**-nek felel meg. A kilátótól a menedékházig **6 cm**, onnan a forrásig még **4 cm** az út a térképen.',
  question: 'Hány **métert** gyalogolunk összesen a kilátótól a menedékházon át a forrásig?',
  visual: {
    type: 'figure',
    width: 11,
    height: 3.5,
    grid: false,
    shapes: [
      {
        kind: 'line',
        from: [1, 2],
        to: [6.5, 2],
        color: '#2563eb',
        width: 3
      },
      {
        kind: 'line',
        from: [6.5, 2],
        to: [10, 2],
        color: '#16a34a',
        width: 3
      },
      {
        kind: 'point',
        at: [1, 2],
        label: 'Kilátó',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [6.5, 2],
        label: 'Menedékház',
        color: '#f59e0b'
      },
      {
        kind: 'point',
        at: [10, 2],
        label: 'Forrás',
        color: '#16a34a'
      },
      {
        kind: 'dim',
        from: [1, 2],
        to: [6.5, 2],
        text: '6 cm',
        offset: -0.5
      },
      {
        kind: 'dim',
        from: [6.5, 2],
        to: [10, 2],
        text: '4 cm',
        offset: -0.5
      },
      {
        kind: 'text',
        at: [5.5, 0.5],
        text: 'Térkép: 2 cm = 500 m',
        size: 12,
        color: '#475569'
      }
    ]
  },
  options: ['1 500 m', '2 000 m', '2 500 m', '5 000 m'],
  answer: '2 500 m',
  keywords: ['méretarány', 'térkép', 'távolság'],
  solution: `Adjuk össze először a teljes útvonal hosszát a térképen:
6 cm + 4 cm = **10 cm**.

Mivel **2 cm** a valóságban 500 m, nézzük meg, hányszor van meg 2 cm a 10 cm-ben:
10 : 2 = **5-ször**.

A valóságos távolság tehát:
5 · 500 m = **2 500 m**.

*Vigyázz: ne 10-zel szorozd meg az 500 m-t, mert 500 m nem 1 cm-hez, hanem 2 cm-hez tartozik!*`
},
{
  id: 'G4-H-K-21',
  slotId: 'H-K-21',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.2',
  thinkingSub: '3.5',
  title: 'Fagyieladás és hőmérséklet',
  difficulty: 5,
  scenario: 'A fagyizóban négy napon feljegyezték a délutáni hőmérsékletet és az eladott fagyi mennyiségét.',
  question: 'Melyik állítás **HAMIS** a táblázat adatai alapján?',
  visual: {
    type: 'table',
    caption: 'Hőmérséklet és fagyieladás',
    headers: ['Nap', 'Hőmérséklet', 'Eladott fagyi'],
    rows: [
      ['Hétfő', '22 °C', '80 gombóc'],
      ['Kedd', '26 °C', '140 gombóc'],
      ['Szerda', '20 °C', '60 gombóc'],
      ['Csütörtök', '30 °C', '200 gombóc']
    ]
  },
  options: [
    'Minél melegebb volt, annál több gombóc fagyi fogyott.',
    'Csütörtökön 140 gombóccal több fogyott, mint szerdán.',
    'Hétfőn és szerdán együtt pontosan annyi fogyott, mint kedden.',
    'Minden 2 °C melegedésre mindig pontosan 20 gombóccal több fogyott.'
  ],
  answer: 'Minden 2 °C melegedésre mindig pontosan 20 gombóccal több fogyott.',
  keywords: ['táblázat', 'állítás értékelése', 'összefüggés'],
  solution: `Ellenőrizzük sorban az állításokat!

1. Hőmérséklet szerint rendezve: 20 °C → 60, 22 °C → 80, 26 °C → 140, 30 °C → 200 gombóc. Valóban nő, tehát **igaz**.
2. Csütörtök − szerda: 200 − 60 = 140 gombóc → **igaz**.
3. Hétfő + szerda: 80 + 60 = 140 gombóc, ami megegyezik keddel → **igaz**.
4. Nézzük a 4. állítást: 20 °C-ról 22 °C-ra (+2 °C) valóban 20 gombóccal nőtt (60 → 80). De 22 °C-ról 26 °C-ra (+4 °C, vagyis kétszer 2 °C) már **60 gombóccal** nőtt (80 → 140), nem 40-nel! Ez az állítás tehát **hamis**.

*Vigyázz: ha egy szabályszerűség az első két adatnál teljesül, attól még a többi adatnál is ellenőrizni kell!*`
},
{
  id: 'G4-H-K-22',
  slotId: 'H-K-22',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Palacsintasütés osztálybulira',
  difficulty: 4,
  scenario: 'A palacsintarecept **4 főre** szól. Az osztálybulira **12 főre** sütnek palacsintát, de otthon csak **250 g** liszt van.',
  question: 'Hány **gramm lisztet** kell még vásárolni?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 12,
    highlight: 'Liszt',
    ingredients: [
      {
        name: 'Liszt',
        amount: 200,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 3,
        unit: 'dl'
      },
      {
        name: 'Tojás',
        amount: 2,
        unit: 'db'
      }
    ]
  },
  options: ['150 g', '350 g', '450 g', '600 g'],
  answer: '350 g',
  keywords: ['recept', 'arányosság', 'többlépéses számítás'],
  solution: `Először számoljuk ki, hányszorosára kell növelni a receptet!
12 : 4 = **3-szoros** adagra van szükség.

Ennyi liszt kell összesen:
3 · 200 g = **600 g** liszt.

Mivel otthon már van 250 g, még ennyit kell venni:
600 − 250 = **350 g** lisztet.

*Vigyázz: a 600 g az összes szükséges liszt — ne felejtsd el levonni belőle az otthon meglévő 250 g-ot!*`
},
{
  id: 'G4-H-K-23',
  slotId: 'H-K-23',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Két csónak találkozása',
  difficulty: 6,
  scenario: 'Egy tó két partja **1 800 m**-re van egymástól. Egyszerre indul el egymás felé két evezős csónak: a piros percenként **100 m**-t, a kék percenként **80 m**-t tesz meg.',
  question: 'Hány **perc** múlva találkoznak?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Piros csónak',
        formula: '100 m / perc →'
      },
      {
        label: 'Kék csónak',
        formula: '← 80 m / perc'
      },
      {
        label: 'Távolság',
        formula: '1 800 m'
      }
    ]
  },
  options: ['9 perc', '10 perc', '18 perc', '20 perc'],
  answer: '10 perc',
  keywords: ['egymás felé haladás', 'távolság', 'idő'],
  solution: `Mivel a két csónak **egymás felé** halad, minden percben közelednek egymáshoz:
100 + 80 = **180 m**-rel 1 perc alatt.

Hány perc alatt teszik meg együtt az 1 800 m távolságot?
1 800 : 180 = **10 perc**.

Ellenőrzés: 10 perc alatt a piros 1 000 m-t, a kék 800 m-t evez, együtt 1 000 + 800 = 1 800 m.

*Vigyázz: a 18 perc csak akkor lenne jó, ha csak a piros csónak evezne egyedül!*`
},
{
  id: 'G4-H-K-24',
  slotId: 'H-K-24',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Kerti medence feltöltése',
  difficulty: 6,
  scenario: 'Egy **600 literes** kerti medencét két slaggal egyszerre töltenek fel. A kék slagból percenként **15 liter**, a zöld slagból percenként **25 liter** víz folyik.',
  question: 'Hány **perc** alatt telik meg a medence?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék slag',
        formula: '15 liter / perc'
      },
      {
        label: 'Zöld slag',
        formula: '25 liter / perc'
      },
      {
        label: 'Medence',
        formula: '600 liter'
      }
    ]
  },
  options: ['12 perc', '15 perc', '24 perc', '40 perc'],
  answer: '15 perc',
  keywords: ['közös munka', 'űrtartalom', 'idő'],
  solution: `Számoljuk ki, mennyi víz folyik a medencébe **1 perc** alatt, ha mindkét slag nyitva van!
15 + 25 = **40 liter** percenként.

Ennyi perc alatt telik meg a 600 literes medence:
600 : 40 = **15 perc**.

Ellenőrzés: 15 perc alatt a kék slagból 15 · 15 = 225 liter, a zöldből 15 · 25 = 375 liter folyik; együtt 225 + 375 = 600 liter.

*Vigyázz: a 40 perc csak a kék slaggal, a 24 perc pedig csak a zöld slaggal való töltés ideje!*`
},
{
  id: 'G4-H-K-25',
  slotId: 'H-K-25',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Málnaszörp keverése',
  difficulty: 6,
  scenario: 'Egy kancsó málnaszörphöz **1 dl szörpöt** és **4 dl vizet** keverünk össze. Az osztálykirándulásra **3 liter** (30 dl) kész italt szeretnénk keverni pontosan ugyanezzel az aránnyal.',
  question: 'Hány **deciliter szörp** kell a 3 liter kész italhoz?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1 adag recept',
        formula: '1 dl szörp + 4 dl víz'
      },
      {
        label: 'Cél',
        formula: '30 dl kész ital'
      }
    ]
  },
  options: ['5 dl', '6 dl', '8 dl', '24 dl'],
  answer: '6 dl',
  keywords: ['arány', 'keverés', 'mértékegység'],
  solution: `Először nézzük meg, mennyi **kész ital** lesz 1 adagból!
1 dl szörp + 4 dl víz = **5 dl kész ital**.

Hány adag kell a 30 dl kész italhoz?
30 : 5 = **6 adag**.

Mivel minden adaghoz 1 dl szörp kell:
6 · 1 dl = **6 dl szörp** (és 6 · 4 = 24 dl víz).

*Vigyázz: a 30 dl-t ne 4-gyel oszd el, mert a kész italban a szörp és a víz együtt 5 rész, nem 4!*`
},
{
  id: 'G4-H-K-26',
  slotId: 'H-K-26',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Üveggolyók tíz dobozban',
  difficulty: 5,
  scenario: 'Marci 10 dobozba gyűjt üveggolyókat: az 1. dobozba **2**, a 2. dobozba **4**, a 3. dobozba **6** golyót tesz, és minden következő dobozba **2-vel többet**, egészen a 10. dobozig, amibe **20 golyó** kerül.',
  question: 'Hány üveggolyó van összesen a 10 dobozban?',
  visual: {
    type: 'sequence',
    elements: ['2', '4', '6', '...', '18', '20']
  },
  options: ['90 golyó', '100 golyó', '110 golyó', '120 golyó'],
  answer: '110 golyó',
  keywords: ['sorozat összege', 'párosítás', 'páros számok'],
  solution: `Párosítsuk össze az első és az utolsó dobozt, majd haladjunk befelé:

- 2 + 20 = 22
- 4 + 18 = 22
- 6 + 16 = 22
- 8 + 14 = 22
- 10 + 12 = 22

Összesen 5 egyenlő pár van, mindegyik összege 22:
5 · 22 = **110 golyó**.

*Vigyázz: nem 10 · 10 = 100, mert a középső számok átlaga 11, nem 10!*`
},
{
  id: 'G4-H-K-27',
  slotId: 'H-K-27',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Bábszínházi széksorok',
  difficulty: 5,
  scenario: 'A bábszínház nézőterén **6 sor** van. Az 1. sorban **8 szék** áll, és minden következő sorban **2-vel több** szék van, mint az előzőben.',
  question: 'Hány szék van összesen a 6 sorban?',
  visual: {
    type: 'table',
    caption: 'Székek száma soronként',
    headers: ['Sor', '1. sor', '2. sor', '3. sor', '4. sor', '5. sor', '6. sor'],
    rows: [
      ['Székek', '8', '10', '12', '?', '?', '?']
    ]
  },
  options: ['60 szék', '72 szék', '78 szék', '84 szék'],
  answer: '78 szék',
  keywords: ['sorozat összege', 'szabálykövetés', 'táblázat'],
  solution: `Írjuk fel mind a 6 sor székeinek számát:
8, 10, 12, 14, 16, 18.

Párosítsuk az elsőt az utolsóval:
- 8 + 18 = 26
- 10 + 16 = 26
- 12 + 14 = 26

Három 26-os párunk van:
3 · 26 = **78 szék**.

*Vigyázz: ha csak 5 sort adsz össze, 60-at kapsz — számold meg, hogy mind a 6 sor benne legyen!*`
},
{
  id: 'G4-H-K-28',
  slotId: 'H-K-28',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Lépcsőzés a táborban',
  difficulty: 4,
  scenario: 'Zsófi egy **5 napos** táborban minden reggel lépcsőzik. Az 1. napon **6 lépcsőfokot** fut meg, majd minden következő napon **3-mal többet**, mint az előző napon.',
  question: 'Hány lépcsőfokot fut meg Zsófi összesen az 5 nap alatt?',
  visual: {
    type: 'sequence',
    elements: ['6', '9', '12', '15', '18']
  },
  options: ['45 lépcsőfok', '54 lépcsőfok', '60 lépcsőfok', '66 lépcsőfok'],
  answer: '60 lépcsőfok',
  keywords: ['sorozat összege', 'összeadás', 'szabálykövetés'],
  solution: `Az öt nap lépcsőfokai: 6, 9, 12, 15 és 18.

Adjuk össze őket ügyesen, párban:
- 6 + 18 = 24
- 9 + 15 = 24
- és középen marad a 12.

Összesen: 24 + 24 + 12 = **60 lépcsőfok**.

*Vigyázz: a 18 csak az 5. napi adag, a feladat viszont mind az 5 nap összegét kérdezi!*`
},
{
  id: 'G4-H-K-29',
  slotId: 'H-K-29',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Hegyi túra felfelé',
  difficulty: 6,
  scenario: 'A család egy **5 km** hosszú hegyi ösvényen túrázik felfelé. Az első kilométert **12 perc** alatt teszik meg, de az emelkedő miatt minden következő kilométer **2 perccel** tovább tart az előzőnél.',
  question: 'Mennyi idő alatt érnek fel az 5 km-es ösvény végére?',
  visual: {
    type: 'table',
    caption: 'Menetidő kilométerenként',
    headers: ['Szakasz', '1. km', '2. km', '3. km', '4. km', '5. km'],
    rows: [
      ['Idő (perc)', '12', '14', '16', '?', '?']
    ]
  },
  options: ['1 óra 10 perc', '1 óra 20 perc', '1 óra 30 perc', '1 óra 40 perc'],
  answer: '1 óra 20 perc',
  keywords: ['sorozat összege', 'időszámítás', 'táblázat'],
  solution: `Az egyes kilométerek menetideje:
12, 14, 16, 18 és 20 perc.

Összesen:
- 12 + 20 = 32 perc
- 14 + 18 = 32 perc
- plusz a középső 16 perc

32 + 32 + 16 = **80 perc**.
Mivel 1 óra = 60 perc, 80 − 60 = 20 perc, tehát a túra **1 óra 20 perc** alatt ér véget.

*Vigyázz: 80 perc nem 1 óra 30 perc — mindig 60-at vonj ki belőle az átváltásnál!*`
},
{
  id: 'G4-H-K-30',
  slotId: 'H-K-30',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Életkor és testmagasság',
  difficulty: 4,
  scenario: 'A pontdiagram 7 gyerek életkorát és testmagasságát mutatja. Minden pont egy-egy gyereket jelöl.',
  question: 'Melyik állítás **igaz** a diagram alapján?',
  visual: {
    type: 'scatterPlot',
    xMin: 4,
    xMax: 12,
    yMin: 100,
    yMax: 160,
    xLabel: 'Életkor (év)',
    yLabel: 'Magasság (cm)',
    points: [
      {
        x: 5,
        y: 110
      },
      {
        x: 6,
        y: 116
      },
      {
        x: 7,
        y: 122
      },
      {
        x: 8,
        y: 128
      },
      {
        x: 9,
        y: 135
      },
      {
        x: 10,
        y: 140
      },
      {
        x: 11,
        y: 146
      }
    ]
  },
  options: [
    'Minél idősebb egy gyerek, általában annál magasabb.',
    'Minél idősebb egy gyerek, annál alacsonyabb.',
    'Minden gyerek pontosan ugyanakkora.',
    'A 10 éves gyerek alacsonyabb, mint a 6 éves.'
  ],
  answer: 'Minél idősebb egy gyerek, általában annál magasabb.',
  keywords: ['pontdiagram', 'összefüggés', 'állítás értékelése'],
  solution: `Ahogy a vízszintes tengelyen jobbra haladunk (nő az életkor), a pontok egyre magasabbra kerülnek (nő a testmagasság):
- az 5 éves gyerek 110 cm,
- a 11 éves gyerek 146 cm magas.

Ezért igaz az első állítás: **minél idősebb egy gyerek, általában annál magasabb**.

*Vigyázz: mindig ellenőrizd mindkét tengely feliratát, mielőtt irányt mondasz!*`
},
{
  id: 'G4-H-K-31',
  slotId: 'H-K-31',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.1',
  title: 'Hátralévő oldalak a mesekönyvből',
  difficulty: 6,
  scenario: 'Bence minden este ugyanannyi oldalt olvas el a mesekönyvéből. A pontdiagram az egyes napok végén mutatja, hány oldal van még **hátra** a könyvből.',
  question: 'Ha Bence ugyanígy olvas tovább, hány oldal marad hátra a **6. nap** végére, és hány oldalas volt a teljes könyv?',
  visual: {
    type: 'scatterPlot',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 100,
    xLabel: 'Eltelt napok',
    yLabel: 'Hátralévő oldalak',
    points: [
      {
        x: 1,
        y: 85
      },
      {
        x: 2,
        y: 70
      },
      {
        x: 3,
        y: 55
      },
      {
        x: 4,
        y: 40
      },
      {
        x: 5,
        y: 25
      }
    ]
  },
  options: [
    '10 oldal marad, 100 oldalas a könyv',
    '15 oldal marad, 100 oldalas a könyv',
    '10 oldal marad, 85 oldalas a könyv',
    '5 oldal marad, 95 oldalas a könyv'
  ],
  answer: '10 oldal marad, 100 oldalas a könyv',
  keywords: ['pontdiagram', 'folytatás', 'visszaszámolás'],
  solution: `Nézzük meg, mennyivel csökken naponta a hátralévő oldalak száma:
85 − 70 = 15, 70 − 55 = 15, tehát Bence minden nap **15 oldalt** olvas.

- A 6. nap végére hátramarad: 25 − 15 = **10 oldal**.
- Az olvasás előtt (0. napon) a teljes könyv: 85 + 15 = **100 oldal** volt.

*Vigyázz: a 85 oldal az 1. nap végén maradt hátra — az első napi 15 oldalt hozzá kell adni a teljes könyvhöz!*`
},
{
  id: 'G4-H-K-32',
  slotId: 'H-K-32',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.4',
  thinkingSub: '3.5',
  title: 'Születési hónap és kvízeredmény',
  difficulty: 5,
  scenario: 'A pontdiagram 8 tanuló születési hónapját (1 = január, 2 = február, …) és egy kvízen elért helyes válaszainak számát mutatja.',
  question: 'Mit mutat a diagram a születési hónap és a kvízeredmény kapcsolatáról?',
  visual: {
    type: 'scatterPlot',
    xMin: 1,
    xMax: 10,
    yMin: 0,
    yMax: 10,
    xLabel: 'Születési hónap',
    yLabel: 'Helyes válaszok (db)',
    points: [
      {
        x: 2,
        y: 8
      },
      {
        x: 3,
        y: 3
      },
      {
        x: 4,
        y: 9
      },
      {
        x: 5,
        y: 5
      },
      {
        x: 6,
        y: 2
      },
      {
        x: 7,
        y: 8
      },
      {
        x: 8,
        y: 4
      },
      {
        x: 9,
        y: 7
      }
    ]
  },
  options: [
    'Nincs egyértelmű kapcsolat a két adat között.',
    'A későbbi hónapban születettek mindig több pontot kaptak.',
    'A korai hónapban születettek mindig több pontot kaptak.',
    'Minden tanuló legalább 5 helyes választ adott.'
  ],
  answer: 'Nincs egyértelmű kapcsolat a két adat között.',
  keywords: ['pontdiagram', 'függetlenség', 'állítás értékelése'],
  solution: `Nézzük meg a pontok elhelyezkedését: a korai hónapokban is van magas (8, 9) és alacsony (3) eredmény, és a későbbi hónapokban is (2, 4, 7, 8).

A pontok összevissza szóródnak, sem emelkedő, sem csökkenő irány nem látszik, tehát **nincs egyértelmű kapcsolat a két adat között**.

*Vigyázz: nem minden pontdiagram mutat összefüggést — ha a pontok szétszórva állnak, a két mennyiség független!*`
},
{
  id: 'G4-H-K-33',
  slotId: 'H-K-33',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.3',
  thinkingSub: '3.2',
  title: 'Két könyvesbolt ajánlata',
  difficulty: 6,
  scenario: 'Az osztálykönyvtárba **4 egyforma mesekönyvet** szeretnének venni. A Kék boltban 1 könyv **1 200 Ft**, de 3 könyv mellé a 4. ajándék. A Zöld boltban minden könyv **950 Ft**.',
  question: 'Melyik boltban olcsóbb a 4 könyv, és mennyivel?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék bolt',
        formula: '3 fizetős + 1 ajándék (1 200 Ft/db)'
      },
      {
        label: 'Zöld bolt',
        formula: '4 könyv, darabja 950 Ft'
      }
    ]
  },
  options: [
    'A Kék boltban 200 Ft-tal olcsóbb',
    'A Zöld boltban 200 Ft-tal olcsóbb',
    'A Kék boltban 250 Ft-tal olcsóbb',
    'Mindkét boltban ugyanannyi'
  ],
  answer: 'A Kék boltban 200 Ft-tal olcsóbb',
  keywords: ['ajánlatok összehasonlítása', 'szorzás', 'kivonás'],
  solution: `Számoljuk ki mindkét boltban a 4 könyv árát:

- Kék bolt (csak 3 könyvért fizetünk): 3 · 1 200 = **3 600 Ft**
- Zöld bolt (mind a 4 könyvért fizetünk): 4 · 950 = **3 800 Ft**

Különbség: 3 800 − 3 600 = **200 Ft**.
Tehát **a Kék boltban 200 Ft-tal olcsóbb**.

*Vigyázz: ne hasonlítsd össze pusztán az egy darab árát (1 200 Ft és 950 Ft), mert az ajándék könyv mindent megváltoztat!*`
},
{
  id: 'G4-H-K-34',
  slotId: 'H-K-34',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.6',
  title: 'Anya és Emma életkora',
  difficulty: 7,
  scenario: 'Anya most **24 évvel idősebb** Emmánál. **4 év múlva** anya pontosan **3-szor** annyi idős lesz, mint Emma.',
  question: 'Hány éves Emma **most**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Most',
        formula: 'Anya 24 évvel idősebb Emmánál'
      },
      {
        label: '4 év múlva',
        formula: 'Anya = 3 · Emma életkora'
      }
    ]
  },
  options: ['6 éves', '8 éves', '10 éves', '12 éves'],
  answer: '8 éves',
  keywords: ['életkor', 'korkülönbség', 'nyitott mondat'],
  solution: `A korkülönbség soha nem változik: 4 év múlva is **24 év** lesz köztük.

4 év múlva anya életkora 3 egyforma rész, Emmáé 1 rész. A különbségük 3 − 1 = **2 rész**, ami 24 év:
- 1 rész = 24 : 2 = **12 év** (ennyi idős lesz Emma 4 év múlva).
- Most Emma 4 évvel fiatalabb: 12 − 4 = **8 éves**.

Ellenőrzés: most Emma 8, anya 8 + 24 = 32 éves. 4 év múlva Emma 12, anya 36 éves, és 3 · 12 = 36.

*Vigyázz: a 12 év Emma életkora 4 év múlva — ne felejtsd el levonni belőle a 4 évet!*`
},
{
  id: 'G4-H-K-35',
  slotId: 'H-K-35',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.1',
  thinkingSub: '3.2',
  title: 'Kerítésoszlopok a kertnél',
  difficulty: 5,
  scenario: 'Egy **36 m** hosszú egyenes kerítés mellé **3 méterenként** oszlopokat állítanak. A kerítés mindkét végére is kerül egy-egy oszlop.',
  question: 'Hány oszlopra van szükség összesen?',
  visual: {
    type: 'figure',
    width: 10,
    height: 3,
    shapes: [
      {
        kind: 'line',
        from: [0.5, 1.2],
        to: [9.5, 1.2],
        color: '#94a3b8',
        width: 2
      },
      {
        kind: 'line',
        from: [1, 0.8],
        to: [1, 2.2],
        color: '#1e40af',
        width: 4
      },
      {
        kind: 'line',
        from: [3, 0.8],
        to: [3, 2.2],
        color: '#1e40af',
        width: 4
      },
      {
        kind: 'line',
        from: [5, 0.8],
        to: [5, 2.2],
        color: '#1e40af',
        width: 4
      },
      {
        kind: 'line',
        from: [9, 0.8],
        to: [9, 2.2],
        color: '#1e40af',
        width: 4
      },
      {
        kind: 'dim',
        from: [1, 2.2],
        to: [3, 2.2],
        text: '3 m',
        offset: 0.4
      },
      {
        kind: 'dim',
        from: [3, 2.2],
        to: [5, 2.2],
        text: '3 m',
        offset: 0.4
      },
      {
        kind: 'text',
        at: [7, 1.7],
        text: '...',
        size: 18
      },
      {
        kind: 'text',
        at: [5, 0.3],
        text: 'Összesen 36 m',
        size: 13
      }
    ]
  },
  options: ['11 oszlop', '12 oszlop', '13 oszlop', '14 oszlop'],
  answer: '13 oszlop',
  keywords: ['oszlopok és közök', 'osztás', 'szabály'],
  solution: `Először számoljuk ki, hány **3 méteres köz** van a 36 méterben:
36 : 3 = **12 köz**.

Mivel a kerítés mindkét végére is kerül oszlop, az oszlopok száma mindig **1-gyel több**, mint a közök száma:
12 + 1 = **13 oszlop**.

*Vigyázz: a 36 : 3 = 12 csak a közök száma — az induló oszlopot is hozzá kell számolni!*`
},
{
  id: 'G4-H-K-36',
  slotId: 'H-K-36',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.2',
  title: 'Mikor éri utol a napraforgó a babot?',
  difficulty: 6,
  scenario: 'Két palánta magasságát minden héten megmérték. A napraforgó **10 cm-ről** indult és hetente **6 cm-t** nő, a bab **22 cm-ről** indult és hetente **3 cm-t** nő.',
  question: 'Hányadik hét végén lesz a két növény **egyforma magas**, és mekkora lesz akkor a magasságuk?',
  visual: {
    type: 'lineChart',
    xLabel: 'Hét',
    yLabel: 'Magasság (cm)',
    yMin: 0,
    yMax: 40,
    series: [
      {
        name: 'Napraforgó',
        color: '#f59e0b',
        points: [
          {
            x: '0.',
            y: 10
          },
          {
            x: '1.',
            y: 16
          },
          {
            x: '2.',
            y: 22
          }
        ]
      },
      {
        name: 'Bab',
        color: '#16a34a',
        points: [
          {
            x: '0.',
            y: 22
          },
          {
            x: '1.',
            y: 25
          },
          {
            x: '2.',
            y: 28
          }
        ]
      }
    ]
  },
  options: ['3. héten, 28 cm', '4. héten, 34 cm', '5. héten, 40 cm', '4. héten, 31 cm'],
  answer: '4. héten, 34 cm',
  keywords: ['vonaldiagram', 'utolérés', 'növekedés'],
  solution: `Folytassuk mindkét növény növekedését hétről hétre:

- 2. hét: napraforgó 22 cm, bab 28 cm
- 3. hét: napraforgó 22 + 6 = 28 cm, bab 28 + 3 = 31 cm
- 4. hét: napraforgó 28 + 6 = **34 cm**, bab 31 + 3 = **34 cm**

Másképp: az induláskor 22 − 10 = 12 cm a lemaradás, és hetente 6 − 3 = 3 cm-t hoz be a napraforgó, tehát 12 : 3 = **4 hét** múlva éri utol **34 cm** magasságnál.

*Vigyázz: a 3. héten a napraforgó 28 cm, de addigra a bab is nőtt 31 cm-re!*`
},
{
  id: 'G4-H-K-37',
  slotId: 'H-K-37',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.6',
  title: 'Kézfogások a sakkcsoportban',
  difficulty: 7,
  scenario: 'Egy **6 fős** sakkcsoportban a verseny előtt minden gyerek **mindenki mással** pontosan egyszer kezet fog.',
  question: 'Hány kézfogás történik összesen?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5,
    shapes: [
      {
        kind: 'line',
        from: [3, 4.3],
        to: [4.8, 3.3],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3, 4.3],
        to: [4.8, 1.5],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3, 4.3],
        to: [3, 0.6],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3, 4.3],
        to: [1.2, 1.5],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3, 4.3],
        to: [1.2, 3.3],
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [3, 4.3],
        label: '1.',
        color: '#ef4444'
      },
      {
        kind: 'point',
        at: [4.8, 3.3],
        label: '2.',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [4.8, 1.5],
        label: '3.',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [3, 0.6],
        label: '4.',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [1.2, 1.5],
        label: '5.',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [1.2, 3.3],
        label: '6.',
        color: '#1e40af'
      }
    ]
  },
  options: ['12 kézfogás', '15 kézfogás', '24 kézfogás', '30 kézfogás'],
  answer: '15 kézfogás',
  keywords: ['kézfogás', 'sorozat összege', 'párosítás'],
  solution: `Számoljuk össze, hány **új** kézfogása van sorban mindegyik gyereknek:

- Az 1. gyerek **5** másikkal fog kezet.
- A 2. gyereknek **4** új kézfogása marad (az 1.-vel már fogott).
- A 3. gyereknek **3** új, a 4.-nek **2** új, az 5.-nek **1** új, a 6.-nak már 0 új kézfogása van.

Összesen: 5 + 4 + 3 + 2 + 1 = **15 kézfogás**.

*Vigyázz: ha 6 · 5 = 30-at számolsz, minden kézfogást kétszer számoltál meg (mindkét gyerek felől)!*`
},
{
  id: 'G4-H-K-38',
  slotId: 'H-K-38',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Napi új angol szavak',
  difficulty: 5,
  scenario: 'Lilla angolul tanul. Az 1. napon **4 új szót** tanul meg, és minden következő napon **2-vel többet**, mint az előző napon.',
  question: 'Hány új szót tanul meg Lilla összesen **1 hét (7 nap)** alatt?',
  visual: {
    type: 'table',
    caption: 'Megtanult új szavak naponta',
    headers: ['Nap', '1.', '2.', '3.', '4.', '5.', '6.', '7.'],
    rows: [
      ['Szavak', '4', '6', '8', '?', '?', '?', '?']
    ]
  },
  options: ['56 szó', '64 szó', '70 szó', '78 szó'],
  answer: '70 szó',
  keywords: ['sorozat összege', 'táblázat', 'szabálykövetés'],
  solution: `A 7 nap alatt megtanult szavak száma:
4, 6, 8, 10, 12, 14 és 16.

Párosítsuk a két végétől befelé:
- 4 + 16 = 20
- 6 + 14 = 20
- 8 + 12 = 20
- középen marad a 10.

Összesen: 20 + 20 + 20 + 10 = **70 szó**.

*Vigyázz: ne hagyd ki a középső, 4. napi 10 szót, amikor párokba rendezed a számokat!*`
},
{
  id: 'G4-H-K-39',
  slotId: 'H-K-39',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.1',
  title: 'Duplázódó tavirózsák',
  difficulty: 6,
  scenario: 'Egy kerti tóban az 1. napon **2 tavirózsa** nyílik. Minden következő napon **megduplázódik** a tavirózsák száma (2, 4, 8, …).',
  question: 'Hányadik napon lesz pontosan **64 tavirózsa** a tóban?',
  visual: {
    type: 'sequence',
    elements: ['2', '4', '8', '16', '?', '?']
  },
  options: ['5. napon', '6. napon', '7. napon', '8. napon'],
  answer: '6. napon',
  keywords: ['duplázódás', 'sorozat', 'sorszám'],
  solution: `Számoljuk ki napról napra, hány tavirózsa van a tóban:

- 1. nap: 2
- 2. nap: 2 · 2 = 4
- 3. nap: 4 · 2 = 8
- 4. nap: 8 · 2 = 16
- 5. nap: 16 · 2 = 32
- 6. nap: 32 · 2 = **64**

Tehát a **6. napon** lesz 64 tavirózsa a tóban.

*Vigyázz: az 1. napon már 2 tavirózsa volt, nem 1 — ha 1-ről indulnál, 1 nappal elcsúsznál!*`
},
{
  id: 'G4-H-K-40',
  slotId: 'H-K-40',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.1',
  thinkingSub: '3.5',
  title: 'Hőmérséklet és limonádé',
  difficulty: 5,
  scenario: 'A táblázat egy strandbüfé déli hőmérsékletét és az aznap eladott limonádék számát mutatja.',
  question: 'Melyik állítás **hamis** a táblázat alapján?',
  visual: {
    type: 'table',
    caption: 'Hőmérséklet és limonádé-eladás',
    headers: ['Hőmérséklet', '20 °C', '22 °C', '24 °C', '26 °C', '28 °C'],
    rows: [
      ['Eladott pohár', '15', '25', '35', '45', '55']
    ]
  },
  options: [
    'Minden 2 °C-os emelkedésnél 10 pohárral több limonádé fogyott.',
    '28 °C-on 40 pohárral többet adtak el, mint 20 °C-on.',
    'Ha a szabály folytatódik, 30 °C-on 65 pohár fogyna.',
    'A 26 °C-os napon kétszer annyi limonádé fogyott, mint 22 °C-on.'
  ],
  answer: 'A 26 °C-os napon kétszer annyi limonádé fogyott, mint 22 °C-on.',
  keywords: ['táblázat', 'összefüggés', 'hamis állítás'],
  solution: `Ellenőrizzük sorban az állításokat:

1. 15 → 25 → 35 → 45 → 55: valóban 10-zel nő minden 2 °C-nál (igaz).
2. 55 − 15 = 40 pohárral több (igaz).
3. 55 + 10 = 65 pohár (igaz).
4. 22 °C-on 25 pohár fogyott, ennek kétszerese 2 · 25 = 50 pohár, de 26 °C-on csak **45 pohár** fogyott — ez az állítás **hamis**!

*Vigyázz: a kérdés a **hamis** állítást keresi, nem az igazat!*`
},
{
  id: 'G4-H-K-41',
  slotId: 'H-K-41',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.3',
  thinkingSub: '3.2',
  title: 'Kétlépéses szabálygép visszafelé',
  difficulty: 6,
  scenario: 'Egy szabálygép minden beadott számot először **megszoroz 3-mal**, majd az eredményhez **hozzáad 5-öt**. Nyitott mondattal: **□ · 3 + 5 = 32**.',
  question: 'Melyik számot adtuk be a gépbe, ha **32** jött ki belőle?',
  visual: {
    type: 'formula',
    formula: '□  →  · 3  →  + 5  →  32',
    example: {
      Bemenet: '4',
      Kimenet: '4 · 3 + 5 = 17'
    }
  },
  options: ['7', '9', '11', '12'],
  answer: '9',
  keywords: ['szabálygép', 'visszafelé számolás', 'nyitott mondat'],
  solution: `Haladjunk **visszafelé** a gépben, minden lépés ellentettjével:

1. Az utolsó lépés a „+ 5” volt, ezért vonjunk ki 5-öt:
   32 − 5 = **27**
2. Az első lépés a „· 3” volt, ezért osszunk 3-mal:
   27 : 3 = **9**

Ellenőrzés: 9 · 3 + 5 = 27 + 5 = 32.

*Vigyázz: visszafelé a műveletek sorrendje is megfordul — először az 5-öt kell kivonni, nem 3-mal osztani!*`
},
{
  id: 'G4-H-K-42',
  slotId: 'H-K-42',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.1.3',
  thinkingSub: '3.2',
  title: 'Napijegy vagy havi uszodabérlet?',
  difficulty: 6,
  scenario: 'Az uszodában egy napijegy **800 Ft**. Aki havi bérletet vesz, egyszer fizet **2 400 Ft-ot**, utána pedig minden belépés csak **400 Ft**.',
  question: 'Legalább hány alkalommal kell egy hónapban úszni menni, hogy a bérlet **olcsóbb** legyen, mint a napijegyek?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napijegy',
        formula: '800 Ft / alkalom'
      },
      {
        label: 'Havi bérlet',
        formula: '2 400 Ft + 400 Ft / alkalom'
      }
    ]
  },
  options: ['5 alkalommal', '6 alkalommal', '7 alkalommal', '8 alkalommal'],
  answer: '7 alkalommal',
  keywords: ['díjszabás', 'összehasonlítás', 'utolérés'],
  solution: `Minden alkalommal 800 − 400 = **400 Ft-ot** spórolunk a bérlettel, amivel a 2 400 Ft-os alapárat kell behozni:

- 2 400 : 400 = **6 alkalom** — ekkor a két lehetőség **pontosan ugyanannyi**:
  - Napijegy: 6 · 800 = 4 800 Ft
  - Bérlet: 2 400 + 6 · 400 = 4 800 Ft

- A **7. alkalomnál** lesz a bérlet először **olcsóbb**:
  - Napijegy: 7 · 800 = 5 600 Ft
  - Bérlet: 2 400 + 7 · 400 = 5 200 Ft

*Vigyázz: 6 alkalomnál még nem olcsóbb a bérlet, csak egyenlő az áruk!*`
},
{
  id: 'G4-H-K-43',
  slotId: 'H-K-43',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Két szakaszos biciklitúra',
  difficulty: 5,
  scenario: 'Ádámék **54 km** hosszú biciklitúrát terveznek. Az első **2 órában** óránként **12 km-t** tekernek, utána elfáradnak, és már csak óránként **10 km-t** haladnak.',
  question: 'Összesen hány óra alatt teszik meg az 54 km-es utat?',
  visual: {
    type: 'table',
    caption: 'A biciklitúra szakaszai',
    headers: ['Szakasz', 'Haladás', 'Időtartam'],
    rows: [
      ['1. szakasz', '12 km / óra', '2 óra'],
      ['2. szakasz', '10 km / óra', '? óra']
    ]
  },
  options: ['3 óra alatt', '4 óra alatt', '5 óra alatt', '6 óra alatt'],
  answer: '5 óra alatt',
  keywords: ['út és idő', 'arányosság', 'többlépéses'],
  solution: `Számoljuk ki lépésenként:

1. Az első 2 órában megtett út: 2 · 12 = **24 km**.
2. A hátralévő út: 54 − 24 = **30 km**.
3. Ennyi idő kell a 2. szakaszra: 30 : 10 = **3 óra**.
4. A teljes menetidő: 2 + 3 = **5 óra**.

*Vigyázz: a 3 óra csak a második szakasz ideje — az első 2 órát is hozzá kell adni!*`
},
{
  id: 'G4-H-K-44',
  slotId: 'H-K-44',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.6',
  title: 'Állatkerti jegyek a családnak',
  difficulty: 7,
  scenario: 'Az állatkertben **2 felnőtt** és **3 gyerek** jegy együtt **8 000 Ft**. Egy felnőtt jegy **500 Ft-tal drágább**, mint egy gyerekjegy.',
  question: 'Mennyibe kerül **1 gyerekjegy**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Összesen',
        formula: '2 felnőtt + 3 gyerek = 8 000 Ft'
      },
      {
        label: 'Árkülönbség',
        formula: '1 felnőtt = 1 gyerek + 500 Ft'
      }
    ]
  },
  options: ['1 200 Ft', '1 400 Ft', '1 600 Ft', '1 900 Ft'],
  answer: '1 400 Ft',
  keywords: ['nyitott mondat', 'egyenlő részek', 'árkülönbség'],
  solution: `A 2 felnőtt jegy miatt összesen 2 · 500 = **1 000 Ft-tal** fizetnek többet, mintha mind az 5 jegy gyerekjegy lenne.

1. Vonjuk le ezt a többletet: 8 000 − 1 000 = **7 000 Ft** (ennyibe kerülne 5 gyerekjegy).
2. Osszuk el 5 egyenlő részre: 7 000 : 5 = **1 400 Ft** egy gyerekjegy.

Ellenőrzés: 3 gyerek = 3 · 1 400 = 4 200 Ft, 2 felnőtt = 2 · 1 900 = 3 800 Ft, együtt 4 200 + 3 800 = 8 000 Ft.

*Vigyázz: az 1 900 Ft a felnőtt jegy ára, és 2 felnőtt miatt kétszer 500 Ft-ot kell levonni, nem csak egyszer!*`
},
{
  id: 'G4-H-K-45',
  slotId: 'H-K-45',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.3.2',
  thinkingSub: '3.2',
  title: 'Gyűjtés gördeszkára',
  difficulty: 5,
  scenario: 'Peti gördeszkára gyűjt, amely **7 000 Ft-ba** kerül. A perselyében már van **2 500 Ft**, és minden hét végén **750 Ft** zsebpénzt tesz hozzá. Nyitott mondattal: **2 500 + □ · 750 = 7 000**.',
  question: 'Hány hét múlva gyűlik össze pontosan a gördeszka ára?',
  visual: {
    type: 'table',
    caption: 'Peti megtakarítási terve',
    headers: ['Kezdeti pénz', 'Heti zsebpénz', 'Gördeszka ára'],
    rows: [
      ['2 500 Ft', '750 Ft / hét', '7 000 Ft']
    ]
  },
  options: ['5 hét múlva', '6 hét múlva', '7 hét múlva', '8 hét múlva'],
  answer: '6 hét múlva',
  keywords: ['nyitott mondat', 'megtakarítás', 'osztás'],
  solution: `1. Számoljuk ki, mennyi pénz hiányzik még:
   7 000 − 2 500 = **4 500 Ft**.

2. Nézzük meg, hány hét alatt gyűlik össze 4 500 Ft heti 750 Ft-tal:
   - 2 hét: 1 500 Ft
   - 4 hét: 3 000 Ft
   - 6 hét: **4 500 Ft** (vagyis 4 500 : 750 = **6 hét**).

*Vigyázz: ne a teljes 7 000 Ft-ot oszd el 750-nel — a már meglévő 2 500 Ft-ot először vond le!*`
},
{
  id: 'G4-H-K-46',
  slotId: 'H-K-46',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.2',
  title: 'Kockapiramis építése',
  difficulty: 5,
  scenario: 'Dani építőkockákból piramist épít. A legalsó sorba **12 kockát** tesz, és minden felsőbb sorba **2-vel kevesebbet** rak, egészen addig, amíg a legfelső sorban már csak **2 kocka** van.',
  question: 'Hány építőkockából áll a teljes piramis?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 12
      },
      {
        label: '2. sor',
        count: 10
      },
      {
        label: '3. sor',
        count: 8
      },
      {
        label: '4. sor',
        count: 6
      }
    ]
  },
  options: ['36 kocka', '40 kocka', '42 kocka', '48 kocka'],
  answer: '42 kocka',
  keywords: ['sorozat összege', 'mintázat', 'építőkocka'],
  solution: `Az ábra az első 4 sort mutatja, de a piramis még 2 sorral folytatódik (4 kocka és 2 kocka).

Mind a 6 sor együtt:
12 + 10 + 8 + 6 + 4 + 2.

Párosítva:
- 12 + 2 = 14
- 10 + 4 = 14
- 8 + 6 = 14

3 · 14 = **42 kocka**.

*Vigyázz: a 36 kocka csak az ábrán látható 4 sor összege — a hiányzó 4-es és 2-es sort is hozzá kell adni!*`
},
{
  id: 'G4-H-K-47',
  slotId: 'H-K-47',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.2',
  thinkingSub: '3.6',
  title: 'Gyufaszál-háromszögek sora',
  difficulty: 6,
  scenario: 'Anna gyufaszálakból egymáshoz kapcsolódó háromszögeket rak ki. Az 1. háromszöghöz **3 gyufaszál** kell, minden további háromszöghöz viszont már csak **2 új gyufaszál** szükséges (2 háromszög: 5 szál; 3 háromszög: 7 szál).',
  question: 'Hány gyufaszál kell **10 egymáshoz kapcsolódó háromszög** kirakásához?',
  visual: {
    type: 'figure',
    width: 8,
    height: 3,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 0.7],
          [3, 0.7],
          [2, 2.3]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'polygon',
        points: [
          [3, 0.7],
          [4, 2.3],
          [2, 2.3]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'polygon',
        points: [
          [3, 0.7],
          [5, 0.7],
          [4, 2.3]
        ],
        fill: 'none',
        stroke: '#b45309'
      },
      {
        kind: 'text',
        at: [6.4, 1.5],
        text: '...',
        size: 20
      }
    ]
  },
  options: ['20 gyufaszál', '21 gyufaszál', '23 gyufaszál', '30 gyufaszál'],
  answer: '21 gyufaszál',
  keywords: ['mintázat', 'gyufaszál', 'adott sorszámú elem'],
  solution: `Az első háromszöghöz **3** gyufaszál kell, a maradék **9** háromszöghöz pedig egyenként **2** új gyufaszál:

3 + 9 · 2 = 3 + 18 = **21 gyufaszál**.

(Másképp: 1 induló gyufaszál, plusz minden háromszöghöz 2 új → 1 + 10 · 2 = 21.)

*Vigyázz: nem 10 · 3 = 30, mert a szomszédos háromszögek közös oldalán nem kell dupla gyufaszál!*`
},
{
  id: 'G4-H-K-48',
  slotId: 'H-K-48',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.1',
  thinkingSub: '3.2',
  title: 'Négyszer felezett szalag',
  difficulty: 5,
  scenario: 'Egy **160 cm** hosszú szalagot félbevágunk, az egyik felét elrakjuk, a másikat újra félbevágjuk. Ezt a felezést összesen **4-szer** végezzük el egymás után.',
  question: 'Milyen hosszú lesz a 4. vágás után kapott legkisebb szalagdarab?',
  visual: {
    type: 'sequence',
    elements: ['160', '80', '40', '?', '?']
  },
  options: ['5 cm', '10 cm', '20 cm', '40 cm'],
  answer: '10 cm',
  keywords: ['felezés', 'sorozat', 'osztás'],
  solution: `Kövesd végig mind a 4 felezést:

- Kiindulás: 160 cm
- 1. vágás: 160 : 2 = 80 cm
- 2. vágás: 80 : 2 = 40 cm
- 3. vágás: 40 : 2 = 20 cm
- 4. vágás: 20 : 2 = **10 cm**

*Vigyázz: a 160 cm a vágások előtti hossz, nem az 1. vágás eredménye!*`
},
{
  id: 'G4-H-K-49',
  slotId: 'H-K-49',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.4.3',
  thinkingSub: '3.1',
  title: 'Páratlan matricák gyűjtése',
  difficulty: 6,
  scenario: 'Gergő matricákat gyűjt: az 1. napon **1**, a 2. napon **3**, a 3. napon **5** matricát kap, és minden nap a következő **páratlan** számú matricát gyűjti be.',
  question: 'Hány matricája lesz Gergőnek összesen a **7. nap** végére?',
  visual: {
    type: 'table',
    caption: 'Napi új matricák',
    headers: ['Nap', '1.', '2.', '3.', '4.', '5.', '6.', '7.'],
    rows: [
      ['Új matrica', '1', '3', '5', '7', '9', '11', '?']
    ]
  },
  options: ['36 matrica', '42 matrica', '49 matrica', '56 matrica'],
  answer: '49 matrica',
  keywords: ['páratlan számok', 'sorozat összege', 'négyzetszám'],
  solution: `A 7. napon **13** matricát kap. Adjuk össze a 7 nap matricáit párban:

- 1 + 13 = 14
- 3 + 11 = 14
- 5 + 9 = 14
- és középen marad a 7.

Összesen: 14 + 14 + 14 + 7 = 42 + 7 = **49 matrica**.
(Érdekesség: az első 7 páratlan szám összege pontosan 7 · 7 = 49!)

*Vigyázz: a 36 csak az első 6 nap összege — a 7. napi 13 matricát is hozzá kell adni!*`
},
{
  id: 'G4-H-K-50',
  slotId: 'H-K-50',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'K',
  contentSub: '2.2.1',
  thinkingSub: '3.2',
  title: 'Mézeskalács az iskolai vásárra',
  difficulty: 6,
  scenario: 'A mézeskalács-recept **4 tepsi** süteményhez adja meg a hozzávalókat. Az iskolai vásárra **12 tepsi** mézeskalácsot sütnek. A boltban a mézet **200 g-os** üvegekben árulják.',
  question: 'Legalább hány üveg mézet kell venni a 12 tepsihez, és hány gramm méz marad meg belőle?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 12,
    ingredients: [
      {
        name: 'liszt',
        amount: 300,
        unit: 'g'
      },
      {
        name: 'méz',
        amount: 120,
        unit: 'g'
      },
      {
        name: 'vaj',
        amount: 80,
        unit: 'g'
      }
    ],
    highlight: 'méz'
  },
  options: ['2 üveg, 40 g marad', '2 üveg, 60 g marad', '3 üveg, 240 g marad', '1 üveg, 80 g marad'],
  answer: '2 üveg, 40 g marad',
  keywords: ['arányosság', 'recept', 'maradék'],
  solution: `1. Nézzük meg, hányszorosára kell növelni a receptet:
   12 : 4 = **3-szoros** adag kell.

2. Ennyi mézre van szükség:
   3 · 120 = **360 g méz**.

3. Egy üveg 200 g (kevés), **2 üveg** viszont 2 · 200 = **400 g** (elég).
4. Ennyi méz marad meg:
   400 − 360 = **40 g**.

*Vigyázz: ne a 12-vel szorozd meg a 120 grammot — a 120 g már 4 tepsihez elég, nem csak 1-hez!*`
},
{
  id: 'G4-H-T-01',
  slotId: 'H-T-01',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Őszi hőmérséklet',
  difficulty: 2,
  scenario: 'Egy szeptemberi héten minden délben megmérték a hőmérsékletet az iskola udvarán. A vonaldiagram ezt mutatja.',
  question: 'Hány fok volt **szerdán** délben?',
  visual: {
    type: 'lineChart',
    xLabel: 'Nap',
    yLabel: '°C',
    yMin: 0,
    yMax: 25,
    series: [
      {
        name: 'Hőmérséklet',
        color: '#0891b2',
        points: [
          {
            x: 'Hétfő',
            y: 18
          },
          {
            x: 'Kedd',
            y: 20
          },
          {
            x: 'Szerda',
            y: 15
          },
          {
            x: 'Csüt.',
            y: 14
          },
          {
            x: 'Péntek',
            y: 19
          }
        ]
      }
    ]
  },
  options: ['14 °C', '15 °C', '18 °C', '20 °C'],
  answer: '15 °C',
  keywords: ['vonaldiagram', 'leolvasás', 'hőmérséklet'],
  solution: `Keressük meg az alsó tengelyen a **Szerda** feliratot, majd menjünk felfelé a pontig!

A pont pontosan a **15 °C** vonalán áll.`
},
{
  id: 'G4-H-T-02',
  slotId: 'H-T-02',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Gyümölcsös ládák tömege',
  difficulty: 1,
  scenario: 'A táblázat négy gyümölcsös láda tömegét mutatja a piacon.',
  question: 'Melyik láda a **legnehezebb**?',
  visual: {
    type: 'table',
    headers: ['Láda', 'Gyümölcs', 'Tömeg (kg)'],
    rows: [
      ['A', 'Alma', 14],
      ['B', 'Körte', 11],
      ['C', 'Szilva', 18],
      ['D', 'Barack', 9]
    ]
  },
  options: ['A (Alma)', 'B (Körte)', 'C (Szilva)', 'D (Barack)'],
  answer: 'C (Szilva)',
  keywords: ['táblázat', 'leolvasás', 'összehasonlítás'],
  solution: `Hasonlítsuk össze a tömegeket: 9 kg, 11 kg, 14 kg, **18 kg**.

A legnagyobb szám a 18, tehát a **C (Szilva)** láda a legnehezebb.`
},
{
  id: 'G4-H-T-03',
  slotId: 'H-T-03',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Számkártyák sorban',
  difficulty: 2,
  scenario: 'A kártyákon álló számok egy szabály szerint követik egymást.',
  question: 'Melyik szám kerül a **kérdőjel** helyére?',
  visual: {
    type: 'sequence',
    elements: [7, 13, 19, 25, 31, '?']
  },
  options: ['35', '36', '37', '38'],
  answer: '37',
  keywords: ['számsorozat', 'szabálykövetés', 'következő elem'],
  solution: `Nézzük meg, mennyivel nőnek a számok: 13 − 7 = 6, 19 − 13 = 6, 25 − 19 = 6, 31 − 25 = 6.

Minden szám 6-tal nagyobb az előzőnél, ezért: 31 + 6 = **37**.`
},
{
  id: 'G4-H-T-04',
  slotId: 'H-T-04',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.4',
  thinkingSub: '1.6',
  title: 'Olvasott oldalak két héten',
  difficulty: 3,
  scenario: 'Három barát feljegyezte, hány oldalt olvasott el az első és a második héten.',
  question: 'Ki olvasott a **legtöbbet** a **2. héten**?',
  visual: {
    type: 'groupedBar',
    categories: ['Bori', 'Máté', 'Lili'],
    series: [
      {
        name: '1. hét',
        color: '#2563eb',
        values: [30, 45, 25]
      },
      {
        name: '2. hét',
        color: '#f59e0b',
        values: [40, 35, 50]
      }
    ],
    yMax: 60,
    yLabel: 'Oldal'
  },
  options: ['Bori (40 oldal)', 'Máté (35 oldal)', 'Lili (50 oldal)', 'Máté (45 oldal)'],
  answer: 'Lili (50 oldal)',
  keywords: ['oszlopdiagram', 'összehasonlítás', 'leolvasás'],
  solution: `A 2. hetet a **narancssárga** oszlopok mutatják:
- Bori: 40 oldal
- Máté: 35 oldal
- Lili: **50 oldal**

A legtöbbet a 2. héten **Lili (50 oldal)** olvasta.`
},
{
  id: 'G4-H-T-05',
  slotId: 'H-T-05',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Biciklitúra a tóparton',
  difficulty: 2,
  scenario: 'A vonaldiagram azt mutatja, hány kilométert tekert le egy család a délelőtti túrán.',
  question: 'Hány kilométert tettek meg **11:00 óráig**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Óra',
    yLabel: 'km',
    yMin: 0,
    yMax: 25,
    series: [
      {
        name: 'Út',
        color: '#16a34a',
        points: [
          {
            x: '8:00',
            y: 0
          },
          {
            x: '9:00',
            y: 6
          },
          {
            x: '10:00',
            y: 12
          },
          {
            x: '11:00',
            y: 18
          },
          {
            x: '12:00',
            y: 24
          }
        ]
      }
    ]
  },
  options: ['6 km', '12 km', '18 km', '24 km'],
  answer: '18 km',
  keywords: ['vonaldiagram', 'távolság', 'leolvasás'],
  solution: `Minden órában 6 km-rel haladnak tovább: 9:00-kor 6 km, 10:00-kor 12 km, **11:00-kor 18 km**.

A 11:00 fölötti pont **18 km**-nél van.`
},
{
  id: 'G4-H-T-06',
  slotId: 'H-T-06',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Hármasával előre',
  difficulty: 1,
  scenario: 'Az alábbi sorozatban minden szám **3-mal nagyobb** az előzőnél.',
  question: 'Melyik szám hiányzik a végéről?',
  visual: {
    type: 'sequence',
    elements: [5, 8, 11, 14, '?']
  },
  options: ['15', '16', '17', '18'],
  answer: '17',
  keywords: ['számsorozat', 'szabálykövetés', 'összeadás'],
  solution: `Az utolsó megadott szám a 14. A szabály szerint 3-at adunk hozzá:

14 + 3 = **17**.`
},
{
  id: 'G4-H-T-07',
  slotId: 'H-T-07',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.4',
  title: 'Bűvös számgép',
  difficulty: 2,
  scenario: 'A számgép minden bedobott számból ugyanazzal a szabállyal készít új számot: **hozzáad 8-at**.',
  question: 'Mi jön ki a gépből, ha a **27-et** dobjuk be?',
  visual: {
    type: 'table',
    headers: ['Bedobott szám', 'Kijövő szám'],
    rows: [
      [4, 12],
      [9, 17],
      [15, 23],
      [27, '?']
    ]
  },
  options: ['33', '35', '36', '38'],
  answer: '35',
  keywords: ['szabálygép', 'hozzárendelés', 'táblázat'],
  solution: `Alkalmazzuk a gép szabályát a 27-re:

27 + 8 = **35**.`
},
{
  id: 'G4-H-T-08',
  slotId: 'H-T-08',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.1',
  thinkingSub: '1.4',
  title: 'Négyzet alakú karám',
  difficulty: 2,
  scenario: 'Egy négyzet kerületét úgy kapjuk meg, hogy az oldalhosszt megszorozzuk **4-gyel**.',
  question: 'Mekkora a kerülete annak a négyzetnek, amelynek az oldala **12 m**?',
  visual: {
    type: 'formula',
    formula: 'Kerület = 4 · oldal',
    variables: [
      {
        name: 'oldal',
        desc: 'a négyzet egyik oldalának hossza'
      }
    ],
    example: {
      oldal: '5 m',
      'Kerület': '20 m'
    }
  },
  options: ['16 m', '24 m', '48 m', '52 m'],
  answer: '48 m',
  keywords: ['képlet', 'négyzet', 'kerület'],
  solution: `Helyettesítsük be a 12 m-t a szabályba:

4 · 12 = **48 m**.`
},
{
  id: 'G4-H-T-09',
  slotId: 'H-T-09',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.2',
  thinkingSub: '1.6',
  title: 'Kincs a rácsos térképen',
  difficulty: 2,
  scenario: 'A térképen a pont helyét két számmal adjuk meg: az első mutatja, hányat lépünk **jobbra**, a második, hogy hányat **felfelé** a (0; 0) saroktól.',
  question: 'Melyik számpár mutatja a **Kincs** helyét?',
  visual: {
    type: 'coordinateGrid',
    xMin: 0,
    xMax: 6,
    yMin: 0,
    yMax: 5,
    points: [
      {
        label: 'Kincs',
        x: 4,
        y: 3,
        color: '#ef4444'
      }
    ]
  },
  options: ['(3; 4)', '(4; 3)', '(4; 2)', '(5; 3)'],
  answer: '(4; 3)',
  keywords: ['rács', 'számpár', 'leolvasás'],
  solution: `A (0; 0) sarokból indulva **4-et** lépünk jobbra, majd **3-at** felfelé.

Így a Kincs helye: **(4; 3)**.`
},
{
  id: 'G4-H-T-10',
  slotId: 'H-T-10',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Pékség reggeli eladása',
  difficulty: 2,
  scenario: 'A piktogram azt mutatja, hány darabot adtak el reggel a pékségben az egyes péksüteményekből.',
  question: 'Hány **pogácsát** adtak el reggel?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Kifli',
        count: 45,
        unit: 'db',
        color: '#fef3c7'
      },
      {
        label: 'Zsemle',
        count: 60,
        unit: 'db',
        color: '#dbeafe'
      },
      {
        label: 'Kakaós csiga',
        count: 30,
        unit: 'db',
        color: '#fce7f3'
      },
      {
        label: 'Pogácsa',
        count: 55,
        unit: 'db',
        color: '#dcfce7'
      }
    ]
  },
  options: ['30 db', '45 db', '55 db', '60 db'],
  answer: '55 db',
  keywords: ['piktogram', 'leolvasás', 'darabszám'],
  solution: 'A zöld **Pogácsa** kártyán lévő szám: **55 db**.'
},
{
  id: 'G4-H-T-11',
  slotId: 'H-T-11',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.2',
  title: 'Csempesorok lépcsője',
  difficulty: 3,
  scenario: 'Az ábrán egy csempeminta első négy sorát látod. Minden új sorban **2-vel több** csempe van, mint az előzőben.',
  question: 'Hány csempe lesz a **6. sorban**?',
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
  options: ['10 db', '12 db', '14 db', '16 db'],
  answer: '12 db',
  keywords: ['ábrasorozat', 'szabálykövetés', 'sorszám'],
  solution: `Folytassuk kettesével a sorokat:
- 5. sor: 8 + 2 = 10 db
- 6. sor: 10 + 2 = **12 db**

(Rövidebben: a sor sorszámának kétszerese, 6 · 2 = **12 db**.)`
},
{
  id: 'G4-H-T-12',
  slotId: 'H-T-12',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Kirándulóvonat menetrendje',
  difficulty: 2,
  scenario: 'A táblázat az erdei kisvasút megállóit és indulási idejét mutatja.',
  question: 'Mikor indul a kisvasút a **Kilátó** megállóból?',
  visual: {
    type: 'table',
    headers: ['Megálló', 'Indulás'],
    rows: [
      ['Állomás', '9:00'],
      ['Tópart', '9:15'],
      ['Kilátó', '9:35'],
      ['Vadaspark', '9:50']
    ]
  },
  options: ['9:00-kor', '9:15-kor', '9:35-kor', '9:50-kor'],
  answer: '9:35-kor',
  keywords: ['menetrend', 'táblázat', 'leolvasás'],
  solution: `Keressük meg a táblázatban a **Kilátó** sort!

Mellette az indulási idő: **9:35-kor**.`
},
{
  id: 'G4-H-T-13',
  slotId: 'H-T-13',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Matricalapok ára',
  difficulty: 2,
  scenario: 'A papírboltban **2 csomag** matrica **360 Ft**-ba kerül.',
  question: 'Mennyibe kerül **4 csomag** matrica?',
  visual: {
    type: 'table',
    headers: ['Csomagok száma', 'Ár (Ft)'],
    rows: [
      ['2 csomag', '360 Ft'],
      ['4 csomag', '?']
    ]
  },
  options: ['540 Ft', '620 Ft', '720 Ft', '800 Ft'],
  answer: '720 Ft',
  keywords: ['arányosság', 'duplázás', 'ár'],
  solution: `A 4 csomag pontosan kétszer annyi, mint a 2 csomag, ezért az ára is a kétszerese:

360 · 2 = **720 Ft**.`
},
{
  id: 'G4-H-T-14',
  slotId: 'H-T-14',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Hiányzó szám a dobozban',
  difficulty: 2,
  scenario: 'Figyeld meg az alábbi nyitott mondatot!',
  question: 'Melyik szám kerül a **□** helyére, hogy az egyenlőség igaz legyen?',
  visual: {
    type: 'formula',
    formula: '□ + 24 = 60',
    variables: [
      {
        name: '□',
        desc: 'a keresett szám'
      }
    ]
  },
  options: ['34', '36', '46', '84'],
  answer: '36',
  keywords: ['nyitott mondat', 'kivonás', 'hiányzó tag'],
  solution: `Ha 60-ból elvesszük a 24-et, megkapjuk a hiányzó számot:

60 − 24 = **36**.

Ellenőrzés: 36 + 24 = 60.`
},
{
  id: 'G4-H-T-15',
  slotId: 'H-T-15',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Hóréteg a hegyen',
  difficulty: 3,
  scenario: 'A vonaldiagram azt mutatja, hány centiméter volt a hóréteg a sípályán öt napon át.',
  question: 'Melyik napon volt a **legvastagabb** a hóréteg?',
  visual: {
    type: 'lineChart',
    xLabel: 'Nap',
    yLabel: 'cm',
    yMin: 0,
    yMax: 40,
    series: [
      {
        name: 'Hóréteg',
        color: '#2563eb',
        points: [
          {
            x: 'Hétfő',
            y: 20
          },
          {
            x: 'Kedd',
            y: 25
          },
          {
            x: 'Szerda',
            y: 35
          },
          {
            x: 'Csüt.',
            y: 30
          },
          {
            x: 'Péntek',
            y: 30
          }
        ]
      }
    ]
  },
  options: ['Kedden (25 cm)', 'Szerdán (35 cm)', 'Csütörtökön (30 cm)', 'Pénteken (30 cm)'],
  answer: 'Szerdán (35 cm)',
  keywords: ['vonaldiagram', 'legnagyobb érték', 'leolvasás'],
  solution: `A vonaldiagram legmagasabb pontja **szerdán** van, **35 cm**-nél.

Tehát **Szerdán (35 cm)** volt a legvastagabb a hóréteg.`
},
{
  id: 'G4-H-T-16',
  slotId: 'H-T-16',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Kvízjáték pontszámai',
  difficulty: 2,
  scenario: 'Az oszlopdiagram négy tanuló pontszámát mutatja az iskolai természetismeret-kvízen.',
  question: 'Hány pontot szerzett **Marci**?',
  visual: {
    type: 'barChart',
    xLabel: 'Tanuló',
    yLabel: 'Pont',
    yMax: 50,
    bars: [
      {
        label: 'Anna',
        value: 38,
        color: '#2563eb'
      },
      {
        label: 'Bence',
        value: 44,
        color: '#16a34a'
      },
      {
        label: 'Dóra',
        value: 32,
        color: '#f59e0b'
      },
      {
        label: 'Marci',
        value: 41,
        color: '#0891b2'
      }
    ]
  },
  options: ['32 pontot', '38 pontot', '41 pontot', '44 pontot'],
  answer: '41 pontot',
  keywords: ['oszlopdiagram', 'leolvasás', 'pontszám'],
  solution: `Keressük meg a **Marci** feliratú oszlopot!

Az oszlop tetején lévő érték **41 pontot** mutat.`
},
{
  id: 'G4-H-T-17',
  slotId: 'H-T-17',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Papírgyűjtés kilogrammban',
  difficulty: 2,
  scenario: 'A 4. a osztály négy napon át gyűjtött papírt. A diagram a napi mennyiséget mutatja kilogrammban.',
  question: 'Hány kilogramm papírt gyűjtöttek **kedden**?',
  visual: {
    type: 'barChart',
    xLabel: 'Nap',
    yLabel: 'kg',
    yMax: 60,
    bars: [
      {
        label: 'Hétfő',
        value: 35,
        color: '#0891b2'
      },
      {
        label: 'Kedd',
        value: 50,
        color: '#0891b2'
      },
      {
        label: 'Szerda',
        value: 40,
        color: '#0891b2'
      },
      {
        label: 'Csüt.',
        value: 45,
        color: '#0891b2'
      }
    ]
  },
  options: ['35 kg-ot', '40 kg-ot', '45 kg-ot', '50 kg-ot'],
  answer: '50 kg-ot',
  keywords: ['oszlopdiagram', 'leolvasás', 'tömeg'],
  solution: 'A **Kedd** oszlop a legmagasabb, értéke pontosan **50 kg-ot** mutat.'
},
{
  id: 'G4-H-T-18',
  slotId: 'H-T-18',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.3',
  thinkingSub: '1.4',
  title: 'Gyűjtött gesztenyék',
  difficulty: 3,
  scenario: 'Zsófi négy napon át gyűjtött gesztenyét. Minden nap többet talált, a számok a sorozatban láthatók.',
  question: 'Hány gesztenyét gyűjtött Zsófi a **négy nap alatt összesen**?',
  visual: {
    type: 'sequence',
    elements: [4, 6, 8, 10]
  },
  options: ['24 db', '26 db', '28 db', '30 db'],
  answer: '28 db',
  keywords: ['sorozat összege', 'összeadás', 'darabszám'],
  solution: `Adjuk össze a négy számot:

4 + 6 = 10, majd 10 + 8 = 18, végül 18 + 10 = **28 db**.`
},
{
  id: 'G4-H-T-19',
  slotId: 'H-T-19',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Uzsonnablokk a büfében',
  difficulty: 2,
  scenario: 'A büfében vásárolt uzsonna árait látod az alábbi listán.',
  question: 'Melyik termék a **legolcsóbb**?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Szendvics',
        price: '420 Ft'
      },
      {
        label: 'Alma',
        price: '150 Ft'
      },
      {
        label: 'Ásványvíz',
        price: '230 Ft'
      },
      {
        label: 'Müzliszelet',
        price: '290 Ft'
      }
    ]
  },
  options: ['Szendvics (420 Ft)', 'Alma (150 Ft)', 'Ásványvíz (230 Ft)', 'Müzliszelet (290 Ft)'],
  answer: 'Alma (150 Ft)',
  keywords: ['árlista', 'összehasonlítás', 'leolvasás'],
  solution: `Hasonlítsuk össze az árakat: **150 Ft**, 230 Ft, 290 Ft, 420 Ft.

A legkisebb ár a 150 Ft, tehát az **Alma (150 Ft)** a legolcsóbb.`
},
{
  id: 'G4-H-T-20',
  slotId: 'H-T-20',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.4',
  title: 'Mi a számgép szabálya?',
  difficulty: 3,
  scenario: 'A táblázatban a bemenő számokból ugyanazzal a szabállyal kapjuk a kimenő számokat.',
  question: 'Mi a számgép **szabálya**?',
  visual: {
    type: 'table',
    headers: ['Bemenet', 'Kimenet'],
    rows: [
      [2, 6],
      [4, 12],
      [5, 15],
      [7, 21]
    ]
  },
  options: ['Hozzáad 4-et', 'Megszorozza 3-mal', 'Megszorozza 2-vel', 'Hozzáad 8-at'],
  answer: 'Megszorozza 3-mal',
  keywords: ['szabálygép', 'hozzárendelés', 'szorzás'],
  solution: `Ellenőrizzük a sorokat:
- 2 · 3 = 6
- 4 · 3 = 12
- 5 · 3 = 15
- 7 · 3 = 21

Mindegyiknél igaz, hogy a gép **megszorozza 3-mal** a bemenő számot.`
},
{
  id: 'G4-H-T-21',
  slotId: 'H-T-21',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Palacsintatészta 8 főre',
  difficulty: 3,
  scenario: 'A recept **4 főre** szól, de a hétvégi ebédre **8 főnek** sütnek palacsintát (kétszer annyian lesznek).',
  question: 'Hány gramm **lisztre** lesz szükség **8 főre**?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 8,
    highlight: 'Liszt',
    ingredients: [
      {
        name: 'Liszt',
        amount: 250,
        unit: 'g'
      },
      {
        name: 'Tojás',
        amount: 2,
        unit: 'db'
      },
      {
        name: 'Tej',
        amount: 4,
        unit: 'dl'
      }
    ]
  },
  options: ['400 g', '450 g', '500 g', '600 g'],
  answer: '500 g',
  keywords: ['arányosság', 'recept', 'duplázás'],
  solution: `Mivel 8 fő kétszer annyi, mint 4 fő, a lisztből is kétszer annyi kell:

250 · 2 = **500 g**.`
},
{
  id: 'G4-H-T-22',
  slotId: 'H-T-22',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Szorzás hiányzó tényezővel',
  difficulty: 3,
  scenario: 'Keresd meg, melyik szám teszi igazzá az alábbi nyitott mondatot!',
  question: 'Melyik szám kerül a **□** helyére?',
  visual: {
    type: 'formula',
    formula: '6 · □ = 42',
    variables: [
      {
        name: '□',
        desc: 'a hiányzó szorzótényező'
      }
    ]
  },
  options: ['6', '7', '8', '9'],
  answer: '7',
  keywords: ['nyitott mondat', 'szorzás', 'osztás'],
  solution: `Gondoljuk át a 6-os szorzótáblát, vagy osszuk el a 42-t 6-tal:

42 : 6 = **7**.

Ellenőrzés: 6 · 7 = 42.`
},
{
  id: 'G4-H-T-23',
  slotId: 'H-T-23',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.2',
  thinkingSub: '1.5',
  title: 'Kirándulótérkép léptéke',
  difficulty: 4,
  scenario: 'Egy kirándulótérképen **2 cm** a valóságban **10 km**-t jelent. A két falu közötti távolság a térképen **6 cm**.',
  question: 'Hány kilométerre van egymástól a két falu a valóságban?',
  visual: {
    type: 'table',
    headers: ['Térképen (cm)', 'Valóságban (km)'],
    rows: [
      ['2 cm', '10 km'],
      ['4 cm', '20 km'],
      ['6 cm', '?']
    ]
  },
  options: ['24 km', '25 km', '30 km', '36 km'],
  answer: '30 km',
  keywords: ['méretarány', 'térkép', 'arányosság'],
  solution: `A 6 cm pontosan háromszor annyi, mint a 2 cm:

3 · 10 = **30 km**.

(A táblázatból is látszik: minden 2 cm-rel 10 km-t nő a távolság, így 20 + 10 = **30 km**.)`
},
{
  id: 'G4-H-T-24',
  slotId: 'H-T-24',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Visszaszámláló sorozat',
  difficulty: 2,
  scenario: 'A kártyákon lévő számok egyenletesen csökkennek.',
  question: 'Melyik szám kerül a **kérdőjel** helyére?',
  visual: {
    type: 'sequence',
    elements: [50, 43, 36, 29, '?']
  },
  options: ['21', '22', '23', '24'],
  answer: '22',
  keywords: ['számsorozat', 'kivonás', 'következő elem'],
  solution: `Nézzük meg, mennyivel csökkennek a számok: 50 − 43 = 7, 43 − 36 = 7, 36 − 29 = 7.

Minden lépésben 7-et vonunk ki: 29 − 7 = **22**.`
},
{
  id: 'G4-H-T-25',
  slotId: 'H-T-25',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Duplázódó számkártyák',
  difficulty: 4,
  scenario: 'A sorozatban minden szám az előzőnek a **kétszerese**.',
  question: 'Melyik szám kerül a **kérdőjel** helyére?',
  visual: {
    type: 'sequence',
    elements: [3, 6, 12, 24, '?']
  },
  options: ['36', '42', '48', '54'],
  answer: '48',
  keywords: ['számsorozat', 'duplázás', 'következő elem'],
  solution: `Ellenőrizzük a szabályt: 3 · 2 = 6, 6 · 2 = 12, 12 · 2 = 24.

A következő szám: 24 · 2 = **48**.`
},
{
  id: 'G4-H-T-26',
  slotId: 'H-T-26',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Visszaszámlálás tízesével',
  difficulty: 1,
  scenario: 'Egy társasjáték mezőin visszafelé haladunk ugyanazzal a szabállyal.',
  question: 'Melyik szám kerül a kérdőjel helyére?',
  visual: {
    type: 'sequence',
    elements: ['95', '85', '75', '65', '55', '?']
  },
  options: ['40', '45', '50', '60'],
  answer: '45',
  keywords: ['sorozat', 'visszaszámlálás', 'szabály'],
  solution: `Minden lépésben **10-zel kevesebb** lesz a szám: 95 − 10 = 85, 85 − 10 = 75.

Ezért a következő szám: 55 − 10 = **45**.`
},
{
  id: 'G4-H-T-27',
  slotId: 'H-T-27',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Ugrálás négyesével',
  difficulty: 1,
  scenario: 'Egy kis béka minden ugrással ugyanannyit halad előre a számozott köveken.',
  question: 'Melyik számra ugrik legközelebb a béka?',
  visual: {
    type: 'sequence',
    elements: ['4', '8', '12', '16', '20', '?']
  },
  options: ['22', '24', '26', '28'],
  answer: '24',
  keywords: ['sorozat', 'többszörös', 'szabály'],
  solution: `A béka minden ugrással **4-gyel nagyobb** számra érkezik: 4 + 4 = 8, 8 + 4 = 12.

A 20 után a következő szám: 20 + 4 = **24**.`
},
{
  id: 'G4-H-T-28',
  slotId: 'H-T-28',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.4',
  title: 'Növekvő lépések',
  difficulty: 3,
  scenario: 'A számsorozatban az egymás melletti számok különbsége minden lépésben **1-gyel nő**.',
  question: 'Melyik szám következik a sorozatban?',
  visual: {
    type: 'sequence',
    elements: ['2', '4', '7', '11', '16', '?']
  },
  options: ['20', '21', '22', '23'],
  answer: '22',
  keywords: ['sorozat', 'különbség', 'szabálykövetés'],
  solution: `Nézzük meg, mennyivel nőnek a számok: +2, +3, +4, +5.

A következő lépésben **6-ot** kell hozzáadni: 16 + 6 = **22**.`
},
{
  id: 'G4-H-T-29',
  slotId: 'H-T-29',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.2',
  title: 'Hatágú hópelyhek',
  difficulty: 2,
  scenario: 'Flóra papírból hatágú hópelyheket vág ki, és felírja, hány ága van összesen 1, 2, 3, 4 és 5 hópehelynek.',
  question: 'Hány ága van összesen **6** hópehelynek?',
  visual: {
    type: 'sequence',
    elements: ['6', '12', '18', '24', '30', '?']
  },
  options: ['32 ág', '34 ág', '36 ág', '42 ág'],
  answer: '36 ág',
  keywords: ['sorozat', 'szorzás', 'többszörös'],
  solution: 'Minden újabb hópehely **6 ággal** növeli az összes ág számát: 30 + 6 = **36 ág** (vagy 6 · 6 = 36).'
},
{
  id: 'G4-H-T-30',
  slotId: 'H-T-30',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.4',
  title: 'Feleződő szalag',
  difficulty: 2,
  scenario: 'Nóri egy szalagot minden lépésben pontosan kettévág, és felírja az új darab hosszát centiméterben.',
  question: 'Hány centiméter hosszú lesz a következő darab?',
  visual: {
    type: 'sequence',
    elements: ['80', '40', '20', '10', '?']
  },
  options: ['2 cm', '4 cm', '5 cm', '8 cm'],
  answer: '5 cm',
  keywords: ['sorozat', 'felezés', 'osztás'],
  solution: `Minden szám az előzőnek a **fele** (2-vel osztunk): 80 : 2 = 40, 40 : 2 = 20, 20 : 2 = 10.

Ezért a következő hossz: 10 : 2 = **5 cm**.`
},
{
  id: 'G4-H-T-31',
  slotId: 'H-T-31',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.1',
  thinkingSub: '1.4',
  title: 'Duplázódó pontok',
  difficulty: 3,
  scenario: 'Egy kvízjátékban minden helyes válasz után **megduplázódik** a pontszám.',
  question: 'Hány pont jár a következő helyes válasz után?',
  visual: {
    type: 'sequence',
    elements: ['3', '6', '12', '24', '48', '?']
  },
  options: ['60 pont', '72 pont', '84 pont', '96 pont'],
  answer: '96 pont',
  keywords: ['sorozat', 'duplázás', 'szorzás'],
  solution: `Minden szám az előző kétszerese: 3 · 2 = 6, 6 · 2 = 12, ..., 24 · 2 = 48.

A következő pontszám: 48 · 2 = **96 pont**.`
},
{
  id: 'G4-H-T-32',
  slotId: 'H-T-32',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Matekverseny pontszámai',
  difficulty: 1,
  scenario: 'Az oszlopdiagram négy negyedikes tanuló pontszámát mutatja az iskolai matekversenyen.',
  question: 'Ki szerezte a **legtöbb** pontot?',
  visual: {
    type: 'barChart',
    xLabel: 'Tanuló',
    yLabel: 'Pont',
    yMin: 0,
    yMax: 50,
    bars: [
      {
        label: 'Lili',
        value: 36,
        color: '#2563eb'
      },
      {
        label: 'Marci',
        value: 44,
        color: '#16a34a'
      },
      {
        label: 'Sára',
        value: 32,
        color: '#f59e0b'
      },
      {
        label: 'Áron',
        value: 40,
        color: '#ef4444'
      }
    ]
  },
  options: ['Lili', 'Marci', 'Sára', 'Áron'],
  answer: 'Marci',
  keywords: ['oszlopdiagram', 'leolvasás', 'legnagyobb'],
  solution: 'A legmagasabb oszlop **Marcié** (44 pont), ezért ő szerezte a legtöbb pontot.'
},
{
  id: 'G4-H-T-33',
  slotId: 'H-T-33',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Osztálypóló színe',
  difficulty: 1,
  scenario: 'A 4. b osztály megszavazta, milyen színű legyen a kirándulós pólójuk.',
  question: 'Hányan szavaztak a **lila** pólóra?',
  visual: {
    type: 'barChart',
    xLabel: 'Szín',
    yLabel: 'Szavazat',
    yMin: 0,
    yMax: 20,
    bars: [
      {
        label: 'Zöld',
        value: 8,
        color: '#16a34a'
      },
      {
        label: 'Kék',
        value: 14,
        color: '#2563eb'
      },
      {
        label: 'Narancs',
        value: 6,
        color: '#f59e0b'
      },
      {
        label: 'Lila',
        value: 11,
        color: '#8b5cf6'
      }
    ]
  },
  options: ['6 tanuló', '8 tanuló', '11 tanuló', '14 tanuló'],
  answer: '11 tanuló',
  keywords: ['oszlopdiagram', 'leolvasás', 'szavazás'],
  solution: 'A **Lila** felirat feletti oszlop magassága **11**, tehát **11 tanuló** szavazott a lila pólóra.'
},
{
  id: 'G4-H-T-34',
  slotId: 'H-T-34',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Fagyieladás tavasztól nyárig',
  difficulty: 2,
  scenario: 'A diagram azt mutatja, hány doboz epres fagyit adtak el a cukrászdában négy hónap alatt.',
  question: 'Melyik hónapban adtak el a **legtöbb** doboz fagyit?',
  visual: {
    type: 'barChart',
    xLabel: 'Hónap',
    yLabel: 'Doboz',
    yMin: 0,
    yMax: 70,
    bars: [
      {
        label: 'Ápr',
        value: 35,
        color: '#2563eb'
      },
      {
        label: 'Máj',
        value: 50,
        color: '#16a34a'
      },
      {
        label: 'Jún',
        value: 65,
        color: '#f59e0b'
      },
      {
        label: 'Júl',
        value: 55,
        color: '#ef4444'
      }
    ]
  },
  options: ['Április', 'Május', 'Június', 'Július'],
  answer: 'Június',
  keywords: ['oszlopdiagram', 'leolvasás', 'összehasonlítás'],
  solution: 'A legmagasabb oszlop a **Jún** (június) oszlopa, amely **65** dobozt mutat.'
},
{
  id: 'G4-H-T-35',
  slotId: 'H-T-35',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Délutáni hőmérséklet',
  difficulty: 2,
  scenario: 'A vonaldiagram egy májusi hét délutáni hőmérsékletét mutatja Celsius-fokban.',
  question: 'Melyik napon volt a **leghűvösebb**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Nap',
    yLabel: '°C',
    yMin: 0,
    yMax: 30,
    series: [
      {
        name: 'Hőmérséklet',
        color: '#f59e0b',
        points: [
          {
            x: 'Hé',
            y: 18
          },
          {
            x: 'Ke',
            y: 20
          },
          {
            x: 'Sze',
            y: 15
          },
          {
            x: 'Csü',
            y: 22
          },
          {
            x: 'Pé',
            y: 25
          },
          {
            x: 'Szo',
            y: 24
          }
        ]
      }
    ]
  },
  options: ['Hétfőn', 'Kedden', 'Szerdán', 'Csütörtökön'],
  answer: 'Szerdán',
  keywords: ['vonaldiagram', 'leolvasás', 'legkisebb'],
  solution: 'A vonaldiagram legmélyebb pontja **Sze** (szerda) felett van, ahol 15 °C-ot mértek. Tehát **szerdán** volt a leghűvösebb.'
},
{
  id: 'G4-H-T-36',
  slotId: 'H-T-36',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Futóverseny eredményei',
  difficulty: 2,
  scenario: 'A táblázat a 60 méteres futóverseny négy legjobb idejét mutatja másodpercben. Aki **kevesebb** idő alatt ér célba, az a gyorsabb.',
  question: 'Ki végzett a **2. helyen**?',
  visual: {
    type: 'table',
    caption: '60 m futás',
    headers: ['Versenyző', 'Idő (másodperc)'],
    rows: [
      ['Gergő', '12'],
      ['Dóra', '10'],
      ['Máté', '11'],
      ['Zsófi', '13']
    ]
  },
  options: ['Gergő', 'Dóra', 'Máté', 'Zsófi'],
  answer: 'Máté',
  keywords: ['táblázat', 'sorrend', 'leolvasás'],
  solution: `Rendezzük az időket növekvő sorrendbe: 10 mp (Dóra), **11 mp (Máté)**, 12 mp (Gergő), 13 mp (Zsófi).

A 2. helyen tehát **Máté** végzett.`
},
{
  id: 'G4-H-T-37',
  slotId: 'H-T-37',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Kiránduló buszok',
  difficulty: 2,
  scenario: 'Az iskola három busszal megy kirándulni. A kártyák a jelek számát mutatják, és **1 jel = 5 tanuló**.',
  question: 'Hány tanuló utazik a **2. busszal**?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: '1. busz',
        count: 6,
        unit: 'jel',
        color: '#dbeafe'
      },
      {
        label: '2. busz',
        count: 8,
        unit: 'jel',
        color: '#dcfce7'
      },
      {
        label: '3. busz',
        count: 7,
        unit: 'jel',
        color: '#fef3c7'
      }
    ]
  },
  options: ['30 tanuló', '35 tanuló', '40 tanuló', '45 tanuló'],
  answer: '40 tanuló',
  keywords: ['piktogram', 'szorzás', 'leolvasás'],
  solution: `A 2. busznál **8 jel** látható, és minden jel 5 tanulót jelent:

8 · 5 = **40 tanuló**.`
},
{
  id: 'G4-H-T-38',
  slotId: 'H-T-38',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.4',
  title: 'Szabálygép: hozzáadás',
  difficulty: 2,
  scenario: 'A szabálygép minden bemenő számhoz ugyanazt a számot adja hozzá, hogy megkapja a kimenő számot.',
  question: 'Melyik szám kerül a kérdőjel helyére?',
  visual: {
    type: 'table',
    caption: 'Szabálygép',
    headers: ['Bemenet', '3', '8', '15', '24'],
    rows: [
      ['Kimenet', '10', '15', '22', '?']
    ]
  },
  options: ['29', '30', '31', '32'],
  answer: '31',
  keywords: ['szabálygép', 'táblázat', 'összeadás'],
  solution: `Nézzük meg a párokat: 3 + 7 = 10, 8 + 7 = 15, 15 + 7 = 22. A szabály: **adj hozzá 7-et**.

Ezért a 24-ből: 24 + 7 = **31**.`
},
{
  id: 'G4-H-T-39',
  slotId: 'H-T-39',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.3',
  thinkingSub: '1.4',
  title: 'Ákos szabálya',
  difficulty: 3,
  scenario: 'Ákos minden bemenő számból ugyanazzal a szabállyal számolja ki a kimenő számot.',
  question: 'Melyik szám hiányzik a táblázatból?',
  visual: {
    type: 'table',
    caption: 'Ákos táblázata',
    headers: ['Bemenet', '2', '4', '6', '9'],
    rows: [
      ['Kimenet', '6', '12', '18', '?']
    ]
  },
  options: ['21', '24', '27', '30'],
  answer: '27',
  keywords: ['hozzárendelés', 'szabály', 'szorzás'],
  solution: `Minden kimenő szám a bemenő szám **háromszorosa**: 2 · 3 = 6, 4 · 3 = 12, 6 · 3 = 18.

Ezért a 9-hez tartozó szám: 9 · 3 = **27**.`
},
{
  id: 'G4-H-T-40',
  slotId: 'H-T-40',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Hiányzó tényező',
  difficulty: 2,
  scenario: 'A kártyán látható egyenlőségből egy számot eltakart egy négyzet.',
  question: 'Melyik szám áll a **□** helyén?',
  visual: {
    type: 'formula',
    formula: '□ · 6 = 42',
    variables: [
      {
        name: '□',
        desc: 'a hiányzó szám'
      }
    ]
  },
  options: ['6', '7', '8', '9'],
  answer: '7',
  keywords: ['nyitott mondat', 'szorzás', 'osztás'],
  solution: `Azt a számot keressük, amelyet 6-tal megszorozva 42-t kapunk:

42 : 6 = **7**. Ellenőrzés: 7 · 6 = 42.`
},
{
  id: 'G4-H-T-41',
  slotId: 'H-T-41',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.2',
  thinkingSub: '1.4',
  title: 'Golyók a dobozban',
  difficulty: 3,
  scenario: 'Egy dobozban **150 golyó** volt. Később még **□ darabot** tettünk bele, így összesen **420 golyó** lett benne.',
  question: 'Hány golyót tettünk a dobozba (**□** értéke)?',
  visual: {
    type: 'formula',
    formula: '150 + □ = 420',
    variables: [
      {
        name: '□',
        desc: 'a betett golyók száma'
      }
    ]
  },
  options: ['230 db', '270 db', '330 db', '370 db'],
  answer: '270 db',
  keywords: ['nyitott mondat', 'kivonás', 'összeadás'],
  solution: `A hiányzó tagot kivonással kapjuk meg:

420 − 150 = **270 db**. Ellenőrzés: 150 + 270 = 420.`
},
{
  id: 'G4-H-T-42',
  slotId: 'H-T-42',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.1',
  thinkingSub: '1.6',
  title: 'Úszóbérletek ára',
  difficulty: 1,
  scenario: 'Négy különböző havi úszóbérlet árát látod az árlistán.',
  question: 'Melyik bérlet a **legolcsóbb**?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Kezdő',
        price: '4 800 Ft'
      },
      {
        label: 'Haladó',
        price: '6 200 Ft'
      },
      {
        label: 'Családi',
        price: '8 500 Ft'
      },
      {
        label: 'Diák',
        price: '3 900 Ft'
      }
    ],
    currency: 'Ft'
  },
  options: ['Kezdő', 'Haladó', 'Családi', 'Diák'],
  answer: 'Diák',
  keywords: ['árlista', 'összehasonlítás', 'leolvasás'],
  solution: 'A legkisebb összeg **3 900 Ft**, amely a **Diák** bérlet ára.'
},
{
  id: 'G4-H-T-43',
  slotId: 'H-T-43',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Palacsintatészta 8 főre',
  difficulty: 3,
  scenario: 'A recept **4 főre** szól, de a hétvégi vendégségre **8 főre** sütünk palacsintát.',
  question: 'Hány **tojás** kell 8 főre?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 8,
    highlight: 'Tojás',
    ingredients: [
      {
        name: 'Liszt',
        amount: 250,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 4,
        unit: 'dl'
      },
      {
        name: 'Tojás',
        amount: 3,
        unit: 'db'
      }
    ]
  },
  options: ['3 db', '5 db', '6 db', '9 db'],
  answer: '6 db',
  keywords: ['arányosság', 'recept', 'duplázás'],
  solution: `A 8 fő pontosan a **kétszerese** a 4 főnek (8 : 4 = 2), ezért minden hozzávalóból kétszer annyi kell.

Tojásból: 3 · 2 = **6 db**.`
},
{
  id: 'G4-H-T-44',
  slotId: 'H-T-44',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.2.1',
  thinkingSub: '1.4',
  title: 'Kutyatáp adagolása',
  difficulty: 2,
  scenario: 'Mogyoró, a kiskutya naponta **4 kanál** tápot kap.',
  question: 'Hány kanál tápot kap Mogyoró **5 nap** alatt?',
  visual: {
    type: 'table',
    caption: 'Napi etetés',
    headers: ['Napok száma', '1 nap', '2 nap', '3 nap', '5 nap'],
    rows: [
      ['Táp (kanál)', '4', '8', '12', '?']
    ]
  },
  options: ['16 kanál', '18 kanál', '20 kanál', '24 kanál'],
  answer: '20 kanál',
  keywords: ['arányosság', 'táblázat', 'szorzás'],
  solution: `Naponta 4 kanál tápot kap, így 5 nap alatt:

5 · 4 = **20 kanál** táp fogy el.`
},
{
  id: 'G4-H-T-45',
  slotId: 'H-T-45',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.4',
  thinkingSub: '1.5',
  title: 'Vonat indulása és érkezése',
  difficulty: 2,
  scenario: 'A vonat pontosan **1 óra** alatt teszi meg az utat két város között.',
  question: 'Mikor érkezik meg a vonat?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Indulás',
        formula: '09:25',
        result: ''
      },
      {
        label: 'Érkezés',
        formula: 'Indulás + 1 óra',
        result: '?'
      }
    ]
  },
  options: ['08:25', '10:15', '10:25', '11:25'],
  answer: '10:25',
  keywords: ['időpont', 'összefüggés', 'időtartam'],
  solution: `Az indulás 09:25-kor van, ehhez 1 órát hozzáadva:

9 + 1 = 10 óra, a percek változatlanok → **10:25**.`
},
{
  id: 'G4-H-T-46',
  slotId: 'H-T-46',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.3.1',
  thinkingSub: '1.4',
  title: 'Keksztartalék',
  difficulty: 2,
  scenario: 'Egy nagy dobozban **48 darab** keksz van. A család naponta **6 darabot** eszik meg belőle.',
  question: 'Hány **napra** elég egy doboz keksz?',
  visual: {
    type: 'formula',
    formula: 'napok = összes keksz : napi adag',
    variables: [
      {
        name: 'összes keksz',
        desc: '48 db'
      },
      {
        name: 'napi adag',
        desc: '6 db'
      }
    ]
  },
  options: ['6 napra', '7 napra', '8 napra', '9 napra'],
  answer: '8 napra',
  keywords: ['szabály', 'osztás', 'behelyettesítés'],
  solution: `Helyettesítsük be a számokat a szabályba:

48 : 6 = **8 napra** elég a keksz.`
},
{
  id: 'G4-H-T-47',
  slotId: 'H-T-47',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.4',
  title: 'Lépcsőfokok az emeletig',
  difficulty: 3,
  scenario: 'Egy lakóházban minden emeletre **16 lépcsőfok** vezet fel.',
  question: 'Hány lépcsőfokot kell megmászni az **5. emeletig**?',
  visual: {
    type: 'table',
    caption: 'Lépcsőfokok száma',
    headers: ['Emelet', '1.', '2.', '3.', '5.'],
    rows: [
      ['Lépcsőfokok', '16', '32', '48', '?']
    ]
  },
  options: ['64 lépcsőfok', '72 lépcsőfok', '80 lépcsőfok', '96 lépcsőfok'],
  answer: '80 lépcsőfok',
  keywords: ['sorozat', 'sorszám', 'szorzás'],
  solution: `Emeletenként 16 lépcsőfok van, ezért az 5. emeletig:

5 · 16 = **80 lépcsőfok**.`
},
{
  id: 'G4-H-T-48',
  slotId: 'H-T-48',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.2',
  thinkingSub: '1.2',
  title: 'Ismétlődő gyöngysor',
  difficulty: 4,
  scenario: 'Kincső háromféle gyöngyből fűz nyakláncot ismétlődő sorrendben: **csillag, kör, háromszög**, majd újra elölről.',
  question: 'Melyik gyöngy lesz a **10.** a sorban?',
  visual: {
    type: 'sequence',
    elements: ['★', '●', '▲', '★', '●', '▲']
  },
  options: ['★ (csillag)', '● (kör)', '▲ (háromszög)', 'egyik sem'],
  answer: '★ (csillag)',
  keywords: ['ábrasorozat', 'ismétlődés', 'sorszám'],
  solution: `A 3 elemű minta háromszor ismétlődik teljesen a 9. gyöngyig (3 · 3 = 9), tehát a 9. gyöngy ▲.

A **10.** gyöngy új mintát kezd, ezért **★ (csillag)** lesz.`
},
{
  id: 'G4-H-T-49',
  slotId: 'H-T-49',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.4.3',
  thinkingSub: '1.4',
  title: 'Lépcsős kockatorony',
  difficulty: 3,
  scenario: 'Peti építőkockákból négy soros lépcsőt épít. Az 1. sorba 2, a 2. sorba 4, a 3. sorba 6, a 4. sorba 8 kockát tesz.',
  question: 'Hány építőkockát használt fel Peti **összesen** a 4 sorhoz?',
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
  options: ['16 kocka', '18 kocka', '20 kocka', '24 kocka'],
  answer: '20 kocka',
  keywords: ['sorozat összege', 'összeadás', 'lépcső'],
  solution: `Adjuk össze a négy sorban lévő kockákat:

2 + 4 + 6 + 8 = **20 kocka**.`
},
{
  id: 'G4-H-T-50',
  slotId: 'H-T-50',
  grade: 4,
  contentArea: 'H',
  thinkingLevel: 'T',
  contentSub: '2.1.4',
  thinkingSub: '1.4',
  title: 'Családi életkorok',
  difficulty: 4,
  scenario: 'Bogi **10 éves**, az édesapja **28 évvel** idősebb nála, a nagypapája pedig **26 évvel** idősebb az édesapjánál.',
  question: 'Hány éves Bogi **nagypapája**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Bogi',
        formula: '10 év',
        result: '10'
      },
      {
        label: 'Apa',
        formula: '10 + 28',
        result: '38'
      },
      {
        label: 'Nagypapa',
        formula: '38 + 26',
        result: '?'
      }
    ]
  },
  options: ['54 éves', '62 éves', '64 éves', '66 éves'],
  answer: '64 éves',
  keywords: ['összefüggés', 'életkor', 'összeadás'],
  solution: `Először Bogi apukájának kora: 10 + 28 = **38 év**.

A nagypapa 26 évvel idősebb nála: 38 + 26 = **64 éves**.`
},
{
  id: 'G4-M-A-01',
  slotId: 'M-A-01',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Iskolaszer-vásárlás és visszajáró',
  difficulty: 3,
  scenario: 'Nóri a papírboltban megveszi a **tolltartót** és a **ceruzakészletet**. A kasszánál egy **5 000 Ft**-os bankjeggyel fizet.',
  question: 'Mennyi visszajárót kap Nóri?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Tolltartó',
        price: '1 850 Ft'
      },
      {
        label: 'Vonalzó',
        price: '450 Ft'
      },
      {
        label: 'Ceruzakészlet',
        price: '1 200 Ft'
      }
    ]
  },
  options: ['1 950 Ft', '2 050 Ft', '2 150 Ft', '3 050 Ft'],
  answer: '1 950 Ft',
  keywords: ['vásárlás', 'visszajáró', 'összeadás', 'kivonás'],
  solution: `Először adjuk össze a két megvásárolt dolog árát:
1 850 + 1 200 = **3 050 Ft**.

Most vonjuk ki ezt a 5 000 Ft-ból:
5 000 − 3 050 = **1 950 Ft**.

*Vigyázz: a 3 050 Ft a fizetendő összeg, nem a visszajáró — és a vonalzót Nóri nem vette meg!*`
},
{
  id: 'G4-M-A-02',
  slotId: 'M-A-02',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.4',
  title: 'Kirándulóvonat és séta',
  difficulty: 4,
  scenario: 'A 4.b osztály reggel **8:15-kor** indul a kirándulóvonattal. A vonatút **45 percig** tart, majd az állomástól még **20 percet** sétálnak a kilátóig.',
  question: 'Hány órakor érnek fel a kilátóhoz?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '08:15',
        label: 'Indulás az állomásról',
        color: '#2563eb'
      },
      {
        t: '+45 perc',
        label: 'Utazás vonattal',
        color: '#16a34a'
      },
      {
        t: '+20 perc',
        label: 'Séta a kilátóig',
        color: '#f59e0b'
      },
      {
        t: '?',
        label: 'Érkezés a kilátóhoz',
        highlight: true,
        color: '#ef4444'
      }
    ]
  },
  options: ['09:00', '09:10', '09:20', '09:35'],
  answer: '09:20',
  keywords: ['időszámítás', 'óra', 'perc', 'menetrend'],
  solution: `Számoljunk lépésenként az indulástól!

- A vonatút vége: 08:15 + 45 perc = **09:00** (mert 15 + 45 = 60 perc = 1 óra).
- A séta vége: 09:00 + 20 perc = **09:20**.

*Vigyázz: egy óra 60 percből áll, nem 100-ból!*`
},
{
  id: 'G4-M-A-03',
  slotId: 'M-A-03',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Kerti medence feltöltése',
  difficulty: 5,
  scenario: 'Egy kerti kismedencébe **2 m³** víz fér (1 m³ = 1 000 liter). A locsolócsőből percenként **20 liter** víz folyik bele.',
  question: 'Hány perc alatt telik meg az üres medence?',
  visual: {
    type: 'pool',
    volumeM3: 2,
    flowLmin: 20
  },
  options: ['40 perc', '50 perc', '100 perc', '200 perc'],
  answer: '100 perc',
  keywords: ['űrmérték', 'átváltás', 'osztás'],
  solution: `Először váltsuk át a medence térfogatát literbe:
2 m³ = 2 · 1 000 = **2 000 liter**.

Most osszuk el a percenkénti 20 literrel:
2 000 : 20 = **100 perc**.

*Vigyázz: az 50 perc csak 1 m³ (1 000 liter) feltöltéséhez lenne elég!*`
},
{
  id: 'G4-M-A-04',
  slotId: 'M-A-04',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.3',
  title: 'Nappali falának festése',
  difficulty: 4,
  scenario: 'A nappali téglalap alakú fala **6 m** széles és **3 m** magas. Egy doboz festék **6 m²** fal lefestésére elég.',
  question: 'Hány doboz festékre van szükség a teljes falhoz?',
  visual: {
    type: 'rectangle',
    widthM: 6,
    heightM: 3,
    label: 'nappali fala',
    fill: '#e0f2fe',
    unit: 'm'
  },
  options: ['2 doboz', '3 doboz', '4 doboz', '6 doboz'],
  answer: '3 doboz',
  keywords: ['terület', 'téglalap', 'osztás'],
  solution: `Számítsuk ki a fal területét:
6 · 3 = **18 m²**.

Mivel egy doboz 6 m²-re elég, osszuk el:
18 : 6 = **3 doboz**.

*Vigyázz: most a területre volt szükségünk, nem a kerületre (6 + 3 + 6 + 3 = 18 m véletlenül ugyanannyi, de festéshez mindig területet számolunk).*`
},
{
  id: 'G4-M-A-05',
  slotId: 'M-A-05',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.2',
  thinkingSub: '2.3',
  title: 'Alma pakolása ládákba',
  difficulty: 4,
  scenario: 'A gyümölcsösben **52 kg** almát szedtek le. Egy ládába legfeljebb **8 kg** alma fér.',
  question: 'Legalább hány láda kell ahhoz, hogy az összes almát el tudják pakolni?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Leszedett alma',
        count: 52,
        unit: 'kg',
        color: '#fee2e2'
      },
      {
        label: 'Egy láda férőhelye',
        count: 8,
        unit: 'kg',
        color: '#fef3c7'
      }
    ]
  },
  options: ['6 láda', '7 láda', '8 láda', '9 láda'],
  answer: '7 láda',
  keywords: ['maradékos osztás', 'csomagolás', 'felfelé kerekítés'],
  solution: `Osszuk el az 52 kg almát 8 kg-os adagokra:
52 : 8 = **6**, maradék **4 kg** (mert 6 · 8 = 48, és 52 − 48 = 4).

A 6 tele láda után még 4 kg alma maradt, amelynek kell egy újabb láda.
Összesen 6 + 1 = **7 láda** szükséges.

*Vigyázz: ha csak 6 ládát választasz, 4 kg alma kint marad!*`
},
{
  id: 'G4-M-A-06',
  slotId: 'M-A-06',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Palacsinta több főre',
  difficulty: 3,
  scenario: 'A palacsintarecept **2 főre** szól, de Anya vasárnap **6 főre** süt palacsintát.',
  question: 'Hány gramm lisztre lesz szüksége?',
  visual: {
    type: 'recipe',
    servingsOriginal: 2,
    servingsTarget: 6,
    highlight: 'Liszt',
    ingredients: [
      {
        name: 'Liszt',
        amount: 150,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 2,
        unit: 'dl'
      },
      {
        name: 'Tojás',
        amount: 1,
        unit: 'db'
      }
    ]
  },
  options: ['300 g', '450 g', '600 g', '900 g'],
  answer: '450 g',
  keywords: ['arányosítás', 'recept', 'szorzás'],
  solution: `Nézzük meg, hányszor annyi emberre süt Anya:
6 : 2 = **3-szor** annyira.

Ezért a liszt mennyiségét is 3-mal kell megszorozni:
150 · 3 = **450 g**.

*Vigyázz: ne 6-tal szorozz (900 g), mert a recept már 2 főre szól, nem 1 főre!*`
},
{
  id: 'G4-M-A-07',
  slotId: 'M-A-07',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.4',
  thinkingSub: '2.3',
  title: 'Túraútvonal a térképen',
  difficulty: 4,
  scenario: 'Egy kirándulótérképen **1 cm** a valóságban **200 m**-t jelent. A tábor és a tó közötti ösvény a térképen **7 cm** hosszú.',
  question: 'Hány méter hosszú ez az ösvény a valóságban?',
  visual: {
    type: 'formula',
    formula: '1 cm a térképen = 200 m a valóságban',
    variables: [
      {
        name: 'Térképen mért út',
        desc: '7 cm'
      }
    ]
  },
  options: ['1 200 m', '1 400 m', '1 600 m', '2 100 m'],
  answer: '1 400 m',
  keywords: ['méretarány', 'térkép', 'szorzás'],
  solution: `Minden egyes centiméter 200 métert ér a valóságban.

7 cm esetén:
7 · 200 = **1 400 m**.`
},
{
  id: 'G4-M-A-08',
  slotId: 'M-A-08',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.3',
  title: 'L alakú udvar füvesítése',
  difficulty: 5,
  scenario: 'Az ábrán egy L alakú iskolaudvar méretei láthatók. Szeretnénk kiszámolni, mekkora a **területe**.',
  question: 'Hány négyzetméter az udvar területe?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 10,
      h: 8
    },
    cut: {
      w: 4,
      h: 3
    },
    unit: 'm'
  },
  options: ['56 m²', '60 m²', '68 m²', '80 m²'],
  answer: '68 m²',
  keywords: ['terület', 'L alak', 'darabolás'],
  solution: `Egészítsük ki az udvart egy nagy téglalappá, majd vonjuk ki a hiányzó sarkot!

- A nagy téglalap területe: 10 · 8 = **80 m²**.
- A kivágott sarok szélessége 4 m, magassága pedig 8 − 5 = **3 m**.
- A kivágott rész területe: 4 · 3 = **12 m²**.

Az udvar területe: 80 − 12 = **68 m²**.

*Vigyázz: a 80 m² a teljes téglalap, abból még le kell vonni a hiányzó részt!*`
},
{
  id: 'G4-M-A-09',
  slotId: 'M-A-09',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.1',
  thinkingSub: '2.1',
  title: 'Liszt kimérése mérlegen',
  difficulty: 2,
  scenario: 'Zsófi **1 kg** (1 000 g) lisztet szeretne kimérni a süteményhez. A mérleg most az ábrán látható mennyiséget mutatja.',
  question: 'Hány gramm lisztet kell még a tálba öntenie?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1000,
    step: 100,
    value: 650,
    unit: 'g',
    label: 'A tálban lévő liszt tömege'
  },
  options: ['250 g', '350 g', '450 g', '650 g'],
  answer: '350 g',
  keywords: ['skála', 'mérleg', 'tömeg', 'kivonás'],
  solution: `A mérleg **650 g**-ot mutat, Zsófinak pedig **1 000 g**-ra van szüksége.

Számoljuk ki a hiányzó mennyiséget:
1 000 − 650 = **350 g**.

*Vigyázz: 650 + 450 már 1 100 g lenne — a tízesekre különösen figyelj!*`
},
{
  id: 'G4-M-A-10',
  slotId: 'M-A-10',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.1',
  thinkingSub: '2.1',
  title: 'Távolság a számegyenesen',
  difficulty: 3,
  scenario: 'A számegyenesen a **0** és a **200** közötti szakaszt **10 egyenlő részre** osztottuk.',
  question: 'Mennyivel nagyobb a **B** pontnál lévő szám az **A** pontnál lévő számnál?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 200,
    divisions: 10,
    labelEvery: 2,
    points: [
      {
        x: 60,
        label: 'A'
      },
      {
        x: 160,
        label: 'B'
      }
    ]
  },
  options: ['80 egységgel', '90 egységgel', '100 egységgel', '120 egységgel'],
  answer: '100 egységgel',
  keywords: ['számegyenes', 'beosztás', 'különbség'],
  solution: `Először nézzük meg, mennyit ér egy kis osztás:
200 : 10 = **20**.

- Az **A** pont a 3. osztásnál van: 3 · 20 = **60**.
- A **B** pont a 8. osztásnál van: 8 · 20 = **160**.

A különbségük: 160 − 60 = **100** (vagy 5 osztás · 20 = 100).`
},
{
  id: 'G4-M-A-11',
  slotId: 'M-A-11',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.6',
  thinkingSub: '2.2',
  title: 'Rollerkölcsönzés a parkban',
  difficulty: 4,
  scenario: 'A parkban a rollerkölcsönzés alapdíja **300 Ft**, és ehhez minden óráért **200 Ft**-ot kell fizetni. Bence **4 órára** kölcsönzött rollert.',
  question: 'Hány forintot fizetett összesen?',
  visual: {
    type: 'formula',
    formula: 'Díj = 300 Ft + 200 Ft · órák száma',
    variables: [
      {
        name: 'Alapdíj',
        desc: '300 Ft egyszeri díj'
      },
      {
        name: 'Óradíj',
        desc: '200 Ft minden órára'
      }
    ]
  },
  options: ['800 Ft', '1 100 Ft', '1 400 Ft', '2 000 Ft'],
  answer: '1 100 Ft',
  keywords: ['behelyettesítés', 'műveleti sorrend', 'szorzás'],
  solution: `Először a 4 óra díját számoljuk ki szorzással:
200 · 4 = **800 Ft**.

Ehhez adjuk hozzá az egyszeri alapdíjat:
300 + 800 = **1 100 Ft**.

*Vigyázz: ne add össze előbb a 300-at és a 200-at (500 · 4 = 2 000 Ft), mert az alapdíjat csak egyszer kell kifizetni!*`
},
{
  id: 'G4-M-A-12',
  slotId: 'M-A-12',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.2',
  thinkingSub: '2.3',
  title: 'Matricák sorba rendezése',
  difficulty: 3,
  scenario: 'Máté **30 darab** színes matricát ragaszt sorokba a füzetébe. Minden teljes sorba **7 matrica** kerül.',
  question: 'Hány matrica marad ki az utolsó, nem teljes sorba?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 7
      },
      {
        label: '2. sor',
        count: 7
      },
      {
        label: '3. sor',
        count: 7
      }
    ]
  },
  options: ['1 matrica', '2 matrica', '3 matrica', '4 matrica'],
  answer: '2 matrica',
  keywords: ['maradékos osztás', 'maradék'],
  solution: `Osszuk el a 30 matricát 7-esével:
4 teljes sorba 4 · 7 = **28 matrica** fér el.

A kimaradó matricák száma:
30 − 28 = **2 matrica**.

*Vigyázz: a 4 a teljes sorok száma, a kérdés viszont a maradékra kérdez!*`
},
{
  id: 'G4-M-A-13',
  slotId: 'M-A-13',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Múzeumi belépőjegyek',
  difficulty: 4,
  scenario: 'A múzeumba a gyerekjegy **300 Ft**, a felnőttjegy **500 Ft**. A 4.a osztályból **24 gyerek** és **3 felnőtt** kísérő megy kirándulni.',
  question: 'Hány forintba kerülnek a belépőjegyek összesen?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Gyerekek',
        count: 24,
        unit: 'fő',
        color: '#dbeafe'
      },
      {
        label: 'Felnőtt kísérők',
        count: 3,
        unit: 'fő',
        color: '#dcfce7'
      }
    ]
  },
  options: ['7 200 Ft', '8 100 Ft', '8 700 Ft', '9 600 Ft'],
  answer: '8 700 Ft',
  keywords: ['műveletsor', 'szorzás', 'összeadás'],
  solution: `Számoljuk ki külön a gyerek- és a felnőttjegyek árát!

- Gyerekjegyek: 24 · 300 = **7 200 Ft**.
- Felnőttjegyek: 3 · 500 = **1 500 Ft**.

Összesen: 7 200 + 1 500 = **8 700 Ft**.`
},
{
  id: 'G4-M-A-14',
  slotId: 'M-A-14',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.3',
  thinkingSub: '2.3',
  title: 'Legnagyobb és legkisebb szám',
  difficulty: 5,
  scenario: 'A négy számkártya (**6, 2, 9, 1**) mindegyikének egyszeri felhasználásával kirakjuk a **legnagyobb** és a **legkisebb** négyjegyű számot.',
  question: 'Mennyi a két szám **különbsége**?',
  visual: {
    type: 'sequence',
    elements: ['6', '2', '9', '1']
  },
  options: ['8 252', '8 352', '8 362', '8 452'],
  answer: '8 352',
  keywords: ['helyi érték', 'számképzés', 'kivonás'],
  solution: `Rendezzük a számjegyeket csökkenő és növekvő sorrendbe:

- Legnagyobb négyjegyű szám: **9 621**.
- Legkisebb négyjegyű szám: **1 269**.

Vonjuk ki őket egymásból:
9 621 − 1 269 = **8 352**.

*Ellenőrzés összeadással: 1 269 + 8 352 = 9 621.*`
},
{
  id: 'G4-M-A-15',
  slotId: 'M-A-15',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Limonádé poharakba töltése',
  difficulty: 3,
  scenario: 'Egy kancsóban **2 liter** (20 dl) limonádé van. Bori **6 darab**, egyenként **2 dl**-es poharat tölt meg vele színültig.',
  question: 'Hány deciliter limonádé marad a kancsóban?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kancsó limonádé',
        formula: '2 liter',
        result: '20 dl'
      },
      {
        label: 'Kitöltött poharak',
        formula: '6 · 2 dl',
        result: '? dl'
      }
    ]
  },
  options: ['6 dl', '8 dl', '10 dl', '12 dl'],
  answer: '8 dl',
  keywords: ['űrmérték', 'deciliter', 'szorzás', 'kivonás'],
  solution: `Először számoljuk ki, mennyi limonádé került a poharakba:
6 · 2 = **12 dl**.

A 2 liter összesen 20 dl, ezért a kancsóban maradt:
20 − 12 = **8 dl**.

*Vigyázz: a 12 dl a kitöltött mennyiség, a kérdés a maradékra vonatkozik!*`
},
{
  id: 'G4-M-A-16',
  slotId: 'M-A-16',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.4',
  thinkingSub: '2.4',
  title: 'Féláras könyvesbolti akció',
  difficulty: 4,
  scenario: 'A könyvesboltban szombaton minden termék **féláron** kapható. Kristóf megveszi a mesekönyvet és a társasjátékot is.',
  question: 'Hány forintot fizet összesen az akcióban?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Mesekönyv (eredeti ár)',
        price: '2 400 Ft'
      },
      {
        label: 'Társasjáték (eredeti ár)',
        price: '3 600 Ft'
      }
    ]
  },
  options: ['2 400 Ft', '3 000 Ft', '4 200 Ft', '6 000 Ft'],
  answer: '3 000 Ft',
  keywords: ['felezés', 'törtrész', 'vásárlás'],
  solution: `Felezzük meg mindkét termék árát:

- Mesekönyv féláron: 2 400 : 2 = **1 200 Ft**.
- Társasjáték féláron: 3 600 : 2 = **1 800 Ft**.

Összesen: 1 200 + 1 800 = **3 000 Ft**.

*Másképp is számolhatsz: az eredeti ár összesen 2 400 + 3 600 = 6 000 Ft, ennek a fele 6 000 : 2 = **3 000 Ft**.*`
},
{
  id: 'G4-M-A-17',
  slotId: 'M-A-17',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.4',
  thinkingSub: '2.3',
  title: 'Csokoládé megosztása',
  difficulty: 3,
  scenario: 'Egy **16 kockából** álló csokoládé **negyedét** megette Dóri, majd az egész tábla **felét** odaadta az öccsének.',
  question: 'Hány kocka csokoládé maradt meg?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [5, 1],
          [5, 5],
          [1, 5]
        ],
        fill: '#d6b38c',
        stroke: '#78350f'
      }
    ]
  },
  options: ['2 kocka', '4 kocka', '6 kocka', '8 kocka'],
  answer: '4 kocka',
  keywords: ['törtrész', 'negyed', 'fél', 'osztás'],
  solution: `Számoljuk ki külön-külön a törtrészeket a 16 kockából!

- Dóri része (negyede): 16 : 4 = **4 kocka**.
- Öccse része (fele): 16 : 2 = **8 kocka**.

Összesen elfogyott és elajándékozott: 4 + 8 = 12 kocka.
Megmaradt: 16 − 12 = **4 kocka**.`
},
{
  id: 'G4-M-A-18',
  slotId: 'M-A-18',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Kalandregény olvasása',
  difficulty: 4,
  scenario: 'Misi egy **180 oldalas** kalandregényt olvas. Már elolvasott belőle **60 oldalt**, a többit pedig napi **15 oldallal** haladva fejezi be.',
  question: 'Hány nap alatt olvassa el a könyv hátralévő részét?',
  visual: {
    type: 'table',
    caption: 'Misi olvasási naplója',
    headers: ['Könyv hossza', 'Már elolvasva', 'Napi adag'],
    rows: [
      ['180 oldal', '60 oldal', '15 oldal / nap']
    ]
  },
  options: ['6 nap', '8 nap', '10 nap', '12 nap'],
  answer: '8 nap',
  keywords: ['kivonás', 'osztás', 'szöveges feladat'],
  solution: `Először nézzük meg, hány oldal van még hátra:
180 − 60 = **120 oldal**.

Ha naponta 15 oldalt olvas el, akkor ennyi nap kell még:
120 : 15 = **8 nap** (mert 8 · 15 = 120).

*Vigyázz: a 12 nap az egész 180 oldalas könyvre vonatkozna (180 : 15 = 12)!*`
},
{
  id: 'G4-M-A-19',
  slotId: 'M-A-19',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'Tábori sátrak alapterülete',
  difficulty: 4,
  scenario: 'A nyári táborban **3 egyforma**, téglalap alakú nagy sátor áll a réten. Egy sátor **5 m** hosszú és **4 m** széles.',
  question: 'Hány négyzetméter a **3 sátor** alapterülete összesen?',
  visual: {
    type: 'rectangle',
    widthM: 5,
    heightM: 4,
    label: 'egy sátor alapja',
    fill: '#fef3c7',
    unit: 'm'
  },
  options: ['20 m²', '45 m²', '54 m²', '60 m²'],
  answer: '60 m²',
  keywords: ['terület', 'téglalap', 'szorzás'],
  solution: `Egy sátor alapterülete:
5 · 4 = **20 m²**.

Mivel 3 egyforma sátor van:
20 · 3 = **60 m²**.

*Vigyázz: a 54 m² a 3 sátor kerületeinek összege (3 · 18 = 54 m), nem a terület!*`
},
{
  id: 'G4-M-A-20',
  slotId: 'M-A-20',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.3',
  title: 'Gyűjtögetés a perselybe',
  difficulty: 2,
  scenario: 'Zoli perselyében már van **1 500 Ft**. A következő **6 héten** át minden héten betesz még **400 Ft**-ot, és nem vesz ki belőle semmit.',
  question: 'Hány forint lesz a perselyében a 6 hét végén?',
  visual: {
    type: 'table',
    caption: 'Zoli megtakarítása',
    headers: ['Kezdő összeg', 'Heti betét', 'Időtartam'],
    rows: [
      ['1 500 Ft', '400 Ft / hét', '6 hét']
    ]
  },
  options: ['2 400 Ft', '3 500 Ft', '3 900 Ft', '4 300 Ft'],
  answer: '3 900 Ft',
  keywords: ['szorzás', 'összeadás', 'pénzszámolás'],
  solution: `Először számoljuk ki, mennyit gyűjt össze a 6 hét alatt:
6 · 400 = **2 400 Ft**.

Ehhez adjuk hozzá a már meglévő összeget:
1 500 + 2 400 = **3 900 Ft**.`
},
{
  id: 'G4-M-A-21',
  slotId: 'M-A-21',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Tejeladás a gazdaságban',
  difficulty: 5,
  scenario: 'Az oszlopdiagram azt mutatja, hány liter tejet adtak el a gazdaságban négy nap alatt. Egy liter tej ára **150 Ft**.',
  question: 'Hány forint bevételük volt a **4 nap** alatt összesen?',
  visual: {
    type: 'barChart',
    xLabel: 'Nap',
    yLabel: 'Liter',
    yMax: 25,
    bars: [
      {
        label: 'Hétfő',
        value: 15,
        color: '#3b82f6'
      },
      {
        label: 'Kedd',
        value: 20,
        color: '#3b82f6'
      },
      {
        label: 'Szerda',
        value: 10,
        color: '#3b82f6'
      },
      {
        label: 'Csütörtök',
        value: 15,
        color: '#3b82f6'
      }
    ]
  },
  options: ['6 000 Ft', '7 500 Ft', '9 000 Ft', '9 500 Ft'],
  answer: '9 000 Ft',
  keywords: ['oszlopdiagram', 'összeadás', 'szorzás'],
  solution: `Olvassuk le és adjuk össze a 4 nap alatt eladott tejet:
15 + 20 + 10 + 15 = **60 liter**.

Mivel 1 liter 150 Ft, szorozzunk:
60 · 150 = **9 000 Ft** (mert 6 · 15 = 90, és két nulla kerül mögé).`
},
{
  id: 'G4-M-A-22',
  slotId: 'M-A-22',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Kerékpártúra a tóparthoz',
  difficulty: 3,
  scenario: 'Gergő egyenletes tempóban biciklizik a **10 km**-re lévő tóparthoz. Minden **2 km**-t **8 perc** alatt tesz meg.',
  question: 'Hány perc alatt ér el a tóparthoz?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '0 km',
        label: 'Indulás otthonról',
        color: '#2563eb'
      },
      {
        t: '2 km',
        label: '8 perc elteltével',
        color: '#16a34a'
      },
      {
        t: '10 km',
        label: 'Tópart — hány perc?',
        highlight: true,
        color: '#ef4444'
      }
    ]
  },
  options: ['32 perc', '40 perc', '48 perc', '80 perc'],
  answer: '40 perc',
  keywords: ['arányosítás', 'út', 'idő'],
  solution: `Nézzük meg, hány 2 km-es szakaszból áll a 10 km-es út:
10 : 2 = **5 szakasz**.

Minden szakasz 8 percig tart:
5 · 8 = **40 perc**.

*Vigyázz: ne szorozd meg 10-zel a 8-at (80 perc), mert 8 perc alatt nem 1 km-t, hanem 2 km-t tesz meg!*`
},
{
  id: 'G4-M-A-23',
  slotId: 'M-A-23',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.2',
  thinkingSub: '2.4',
  title: 'Két doboz összehasonlítása',
  difficulty: 6,
  scenario: 'A kék dobozban **3 darab**, egyenként **450 g**-os mesekönyv van. A zöld dobozban **2 kg** alma van (a dobozok saját tömegét nem számítjuk).',
  question: 'Hány grammal **nehezebb** a zöld doboz tartalma a kék dobozénál?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék doboz',
        formula: '3 · 450 g könyv',
        result: '? g'
      },
      {
        label: 'Zöld doboz',
        formula: '2 kg alma',
        result: '2 000 g'
      }
    ]
  },
  options: ['550 g-mal', '650 g-mal', '750 g-mal', '1 350 g-mal'],
  answer: '650 g-mal',
  keywords: ['tömeg', 'átváltás', 'összehasonlítás'],
  solution: `Először számoljuk ki a kék dobozban lévő könyvek tömegét:
3 · 450 = **1 350 g**.

A zöld dobozban 2 kg = **2 000 g** alma van.

Vonjuk ki őket egymásból:
2 000 − 1 350 = **650 g**.

*Vigyázz: az 1 350 g még csak a könyvek tömege, nem a két doboz különbsége!*`
},
{
  id: 'G4-M-A-24',
  slotId: 'M-A-24',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.2',
  title: 'Buszok közös indulása',
  difficulty: 6,
  scenario: 'A végállomásról reggel **8:00-kor** egyszerre indul az 1-es és a 2-es busz. Az 1-es busz **12 percenként**, a 2-es busz **15 percenként** indul újra.',
  question: 'Mikor indulnak el legközelebb **ismét egyszerre**?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Közös indulás',
        h: 8,
        m: 0
      }
    ]
  },
  options: ['08:30', '08:45', '09:00', '09:12'],
  answer: '09:00',
  keywords: ['közös többszörös', 'időszámítás', 'menetrend'],
  solution: `Írjuk fel, hány perc múlva indulnak újra az egyes buszok!

- 1-es busz (12 percenként): 12, 24, 36, 48, **60** perc múlva.
- 2-es busz (15 percenként): 15, 30, 45, **60** perc múlva.

Legközelebb **60 perc** (vagyis 1 óra) múlva indulnak újra egyszerre:
08:00 + 1 óra = **09:00**.`
},
{
  id: 'G4-M-A-25',
  slotId: 'M-A-25',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.4',
  title: 'Ki ér előbb a célba?',
  difficulty: 6,
  scenario: 'Anna és Peti egyszerre indulnak el egy **12 km**-es biciklitúrára. Anna **3 km**-t tesz meg **12 perc** alatt, Peti **2 km**-t tesz meg **7 perc** alatt.',
  question: 'Hány perccel **hamarabb** ér célba Peti, mint Anna?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Anna',
        formula: '3 km / 12 perc',
        result: '12 km-es út'
      },
      {
        label: 'Peti',
        formula: '2 km / 7 perc',
        result: '12 km-es út'
      }
    ]
  },
  options: ['4 perccel', '5 perccel', '6 perccel', '8 perccel'],
  answer: '6 perccel',
  keywords: ['időszámítás', 'arányosítás', 'összehasonlítás'],
  solution: `Számoljuk ki mindkettőjük teljes menetidejét!

- Anna: 12 : 3 = 4 szakasz, tehát 4 · 12 = **48 perc**.
- Peti: 12 : 2 = 6 szakasz, tehát 6 · 7 = **42 perc**.

Peti ennyivel hamarabb ér célba:
48 − 42 = **6 perccel**.`
},
{
  id: 'G4-M-A-26',
  slotId: 'M-A-26',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Biciklitúra a tóhoz',
  difficulty: 3,
  scenario: 'Máté a tópartra biciklizik, amely **12 km**-re van otthonról. Minden **3 km**-t **10 perc** alatt tesz meg, és útközben **5 percet** pihen egy padnál.',
  question: 'Összesen hány perc alatt ér ki Máté a tóhoz?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '0 km',
        label: 'Indulás otthonról',
        color: '#2563eb'
      },
      {
        t: '3 km / 10 p',
        label: 'Egyenletes tekerés',
        color: '#16a34a'
      },
      {
        t: '+5 perc',
        label: 'Pihenő a padnál',
        color: '#f59e0b',
        highlight: true
      },
      {
        t: '12 km',
        label: 'Érkezés a tóhoz',
        color: '#ef4444'
      }
    ]
  },
  options: ['35 perc', '40 perc', '45 perc', '50 perc'],
  answer: '45 perc',
  keywords: ['időszámítás', 'arány', 'távolság'],
  solution: `Nézzük meg, hány 3 km-es szakaszból áll a 12 km-es út:

- szakaszok száma: 12 : 3 = **4 szakasz**
- tekerési idő: 4 · 10 = **40 perc**
- a pihenővel együtt: 40 + 5 = **45 perc**

*Vigyázz: ne felejtsd el hozzáadni az 5 perces pihenőt a 40 perc tekeréshez!*`
},
{
  id: 'G4-M-A-27',
  slotId: 'M-A-27',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.3',
  title: 'L-alakú játszótér kerülete',
  difficulty: 4,
  scenario: 'Egy L-alakú játszótér hosszabb oldalait megmérték, és ráírták az ábrára. A két beugró oldal hossza kiszámolható a megadott méretekből.',
  question: 'Hány méter hosszú a játszótér **kerülete**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 7,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [9, 1],
          [9, 4],
          [5, 4],
          [5, 6],
          [1, 6]
        ],
        fill: '#dcfce7',
        stroke: '#166534'
      },
      {
        kind: 'dim',
        from: [9, 1],
        to: [1, 1],
        text: '8 m',
        offset: 0.5
      },
      {
        kind: 'dim',
        from: [1, 1],
        to: [1, 6],
        text: '5 m',
        offset: 0.6
      },
      {
        kind: 'dim',
        from: [1, 6],
        to: [5, 6],
        text: '4 m',
        offset: 0.45
      },
      {
        kind: 'dim',
        from: [9, 4],
        to: [9, 1],
        text: '3 m',
        offset: 0.6
      }
    ]
  },
  options: ['20 m', '24 m', '26 m', '32 m'],
  answer: '26 m',
  keywords: ['kerület', 'L-alakzat', 'összeadás'],
  solution: `Először számoljuk ki a két hiányzó oldalt:

- a vízszintes beugró: 8 − 4 = **4 m**
- a függőleges beugró: 5 − 3 = **2 m**

Most adjuk össze mind a 6 oldal hosszát:
8 + 5 + 4 + 2 + 4 + 3 = **26 m**.

*Vigyázz: a 20 m csak a négy megadott szám összege, a két beugró oldal is a kerület része!*`
},
{
  id: 'G4-M-A-28',
  slotId: 'M-A-28',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Belépőjegyek az állatkertbe',
  difficulty: 4,
  scenario: 'Az állatkertben a felnőttjegy **2400 Ft**, a gyerekjegy **1300 Ft**. Egy család **2 felnőtt** és **3 gyerek** jegyet vesz, és egy **10 000 Ft**-os bankjeggyel fizet.',
  question: 'Mennyi visszajárót kap a család?',
  visual: {
    type: 'table',
    caption: 'Állatkerti belépőárak',
    headers: ['Jegytípus', 'Ár'],
    rows: [
      ['Felnőttjegy', '2400 Ft'],
      ['Gyerekjegy', '1300 Ft']
    ]
  },
  options: ['1300 Ft', '1700 Ft', '2300 Ft', '8700 Ft'],
  answer: '1300 Ft',
  keywords: ['vásárlás', 'visszajáró', 'műveletsor'],
  solution: `Számoljuk ki először a jegyek árát külön-külön:

- 2 felnőttjegy: 2 · 2400 = **4800 Ft**
- 3 gyerekjegy: 3 · 1300 = **3900 Ft**
- összesen: 4800 + 3900 = **8700 Ft**

A visszajáró: 10 000 − 8700 = **1300 Ft**.

*Vigyázz: a 8700 Ft a jegyek ára, a kérdés viszont a visszajárót kérdezi!*`
},
{
  id: 'G4-M-A-29',
  slotId: 'M-A-29',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Jegyek a bábszínházba',
  difficulty: 5,
  scenario: 'A bábszínház előadására a teljes árú jegy **1200 Ft**, a gyerekjegy pedig ennek pontosan a **fele**. Egy csoport **4 teljes árú** és **8 gyerekjegyet** vásárolt.',
  question: 'Mennyit fizetett összesen a csoport?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Teljes árú jegy',
        price: '1200 Ft'
      },
      {
        label: 'Gyerekjegy',
        price: 'félár'
      }
    ]
  },
  options: ['7200 Ft', '8400 Ft', '9600 Ft', '9900 Ft'],
  answer: '9600 Ft',
  keywords: ['vásárlás', 'felezés', 'szorzás'],
  solution: `Először számoljuk ki egy gyerekjegy árát:

- 1 gyerekjegy: 1200 : 2 = **600 Ft**
- 4 teljes árú jegy: 4 · 1200 = **4800 Ft**
- 8 gyerekjegy: 8 · 600 = **4800 Ft**

Összesen: 4800 + 4800 = **9600 Ft**.`
},
{
  id: 'G4-M-A-30',
  slotId: 'M-A-30',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.4',
  title: 'Érkezés a kirándulásra',
  difficulty: 3,
  scenario: 'Az osztály busza reggel **8:15-kor** indul az iskolától. A menetidő **1 óra 35 perc**, és útközben megállnak **20 percre** tízóraizni.',
  question: 'Hány órakor érkezik meg a busz a kirándulás helyszínére?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '08:15',
        label: 'Indulás az iskolától',
        color: '#2563eb'
      },
      {
        t: '+1 ó 35 p',
        label: 'Utazás busszal',
        color: '#16a34a'
      },
      {
        t: '+20 perc',
        label: 'Tízórai pihenő',
        color: '#f59e0b',
        highlight: true
      },
      {
        t: '?',
        label: 'Érkezés',
        color: '#ef4444'
      }
    ]
  },
  options: ['9:50', '10:00', '10:10', '10:20'],
  answer: '10:10',
  keywords: ['időszámítás', 'menetrend', 'óra'],
  solution: `Adjunk hozzá lépésenként az indulási időhöz:

- 8:15 + 1 óra 35 perc = **9:50**
- 9:50-hez még 10 perc: **10:00**
- a maradék 10 perc hozzáadásával: **10:10**

*Vigyázz: 1 óra 60 perc, ezért 9:50 + 20 perc nem 9:70, hanem 10:10!*`
},
{
  id: 'G4-M-A-31',
  slotId: 'M-A-31',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Kerti hordó feltöltése',
  difficulty: 4,
  scenario: 'Egy kerti öntözőhordóba összesen **120 liter** víz fér. Most **30 liter** van benne, és a kerti csapból percenként **6 liter** víz folyik bele.',
  question: 'Hány perc alatt telik meg teljesen a hordó?',
  visual: {
    type: 'scale',
    min: 0,
    max: 120,
    step: 20,
    value: 30,
    unit: 'L',
    label: 'Jelenlegi vízszint a hordóban (teljesen: 120 L)'
  },
  options: ['12 perc', '15 perc', '20 perc', '25 perc'],
  answer: '15 perc',
  keywords: ['űrtartalom', 'osztás', 'skála'],
  solution: `Először nézzük meg, mennyi víz hiányzik még a hordóból:

- hiányzó víz: 120 − 30 = **90 liter**
- percenként 6 liter folyik bele: 90 : 6 = **15 perc**

*Vigyázz: a 20 perc akkor lenne igaz, ha üres hordót töltenénk (120 : 6 = 20), de már van benne 30 liter!*`
},
{
  id: 'G4-M-A-32',
  slotId: 'M-A-32',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Kutyatáp egy hétre',
  difficulty: 5,
  scenario: 'Morzsa kutya minden nap **250 g** tápot eszik meg. A gazdája vett egy **2 kg**-os zsák tápot.',
  question: 'Hány teljes napra elég ez a zsák táp Morzsának?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napi adag',
        formula: '1 napra',
        result: '250 g'
      },
      {
        label: 'Teljes zsák',
        formula: '2 kg',
        result: '? napra'
      }
    ]
  },
  options: ['4 napra', '6 napra', '8 napra', '10 napra'],
  answer: '8 napra',
  keywords: ['tömeg', 'mértékegység-átváltás', 'osztás'],
  solution: `Váltsuk át a kilogrammot grammra! 1 kg = 1000 g, ezért:

- 2 kg = **2000 g**
- 1000 g-ba 4-szer fér bele a 250 g (4 · 250 = 1000)
- ezért 2000 g-ba kétszer annyiszor: 2000 : 250 = **8 nap**

*Vigyázz: mindig azonos mértékegységben (grammban) számolj!*`
},
{
  id: 'G4-M-A-33',
  slotId: 'M-A-33',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'Deszkakeret a homokozóhoz',
  difficulty: 4,
  scenario: 'Az óvoda téglalap alakú homokozója **4 m** hosszú és **2 m** széles. A szélét **150 cm** hosszú deszkákkal szeretnék körberakni.',
  question: 'Hány deszkára lesz szükség a teljes kerethez?',
  visual: {
    type: 'rectangle',
    widthM: 4,
    heightM: 2,
    label: 'homokozó',
    fill: '#fef3c7',
    unit: 'm'
  },
  options: ['6 deszka', '8 deszka', '10 deszka', '12 deszka'],
  answer: '8 deszka',
  keywords: ['kerület', 'mértékegység-átváltás', 'téglalap'],
  solution: `Számoljuk ki a homokozó kerületét, majd váltsuk át centiméterbe:

- kerület: 4 + 2 + 4 + 2 = **12 m**
- centiméterben: 12 m = **1200 cm**
- 2 deszka hossza 300 cm (3 m), így 1200 : 150 = **8 deszka**

*Vigyázz: 1 m = 100 cm, ne keverd össze a métert a centiméterrel!*`
},
{
  id: 'G4-M-A-34',
  slotId: 'M-A-34',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.3',
  title: 'Pogácsák a pikniken',
  difficulty: 2,
  scenario: 'A kirándulásra **48 pogácsát** sütöttek. Eredetileg **6 gyerekre** számoltak, de még **2 barátjuk** is csatlakozott hozzájuk. Mindenki egyformán kap.',
  question: 'Hány pogácsa jut így egy gyereknek?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Eredetileg',
        formula: '48 pogácsa, 6 gyerek',
        result: '8 db / fő'
      },
      {
        label: 'Végül',
        formula: '48 pogácsa, 6 + 2 gyerek',
        result: '? db / fő'
      }
    ]
  },
  options: ['4 pogácsa', '6 pogácsa', '8 pogácsa', '10 pogácsa'],
  answer: '6 pogácsa',
  keywords: ['osztás', 'összeadás', 'egyenlő elosztás'],
  solution: `Először számoljuk össze, hányan lettek a pikniken:

- gyerekek száma: 6 + 2 = **8 gyerek**
- egy gyereknek jut: 48 : 8 = **6 pogácsa**

*Vigyázz: ha többen osztoznak ugyanannyi pogácsán, mindenkinek kevesebb jut!*`
},
{
  id: 'G4-M-A-35',
  slotId: 'M-A-35',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Nyári napközis tábor',
  difficulty: 5,
  scenario: 'Egy napközis tábor **1 napra 1800 Ft**-ba kerül. Ha valaki **5 napra** jelentkezik, akkor a teljes árból **1500 Ft** kedvezményt kap.',
  question: 'Mennyit fizet az, aki mind az 5 napra jelentkezik?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: '1 nap ára',
        price: '1800 Ft'
      },
      {
        label: '5 napos engedmény',
        price: '1500 Ft'
      }
    ]
  },
  options: ['6500 Ft', '7200 Ft', '7500 Ft', '9000 Ft'],
  answer: '7500 Ft',
  keywords: ['vásárlás', 'kedvezmény', 'szorzás'],
  solution: `Számoljuk ki először az 5 nap árát kedvezmény nélkül:

- 5 nap ára: 5 · 1800 = **9000 Ft**
- ebből levonjuk a kedvezményt: 9000 − 1500 = **7500 Ft**

*Vigyázz: a kedvezményt egyszer kell levonni az 5 napos teljes árból, nem minden napból!*`
},
{
  id: 'G4-M-A-36',
  slotId: 'M-A-36',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.5',
  thinkingSub: '2.4',
  title: 'Festék a gyerekszobába',
  difficulty: 5,
  scenario: 'A gyerekszoba egyik fala **5 m** hosszú és **3 m** magas. Egy doboz festék **4 m²** fal befestésére elég.',
  question: 'Legalább hány doboz festéket kell venni, hogy az egész falat befesthessék?',
  visual: {
    type: 'rectangle',
    widthM: 5,
    heightM: 3,
    label: 'gyerekszoba fala',
    fill: '#e0f2fe',
    unit: 'm'
  },
  options: ['3 doboz', '4 doboz', '5 doboz', '6 doboz'],
  answer: '4 doboz',
  keywords: ['terület', 'maradékos osztás', 'téglalap'],
  solution: `Először számoljuk ki a fal területét:

- fal területe: 5 · 3 = **15 m²**
- hány doboz kell: 15 : 4 = **3 doboz**, és még **3 m²** marad befestetlenül

Mivel 3 doboz csak 12 m²-re elég, meg kell venni a 4. dobozt is: **4 doboz** kell.

*Vigyázz: ilyenkor felfelé kell kerekíteni, mert a maradék falrészhez is kell festék!*`
},
{
  id: 'G4-M-A-37',
  slotId: 'M-A-37',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.2',
  thinkingSub: '2.1',
  title: 'Eladott limonádék a héten',
  difficulty: 2,
  scenario: 'Dóriék a sportnapon limonádét árultak. Az oszlopdiagram mutatja, hány pohárral adtak el négy különböző napon.',
  question: 'Hány pohár limonádét adtak el **összesen** a két legforgalmasabb napon?',
  visual: {
    type: 'barChart',
    yLabel: 'Poharak (db)',
    yMax: 40,
    bars: [
      {
        label: 'Csütörtök',
        value: 18,
        color: '#3b82f6'
      },
      {
        label: 'Péntek',
        value: 24,
        color: '#3b82f6'
      },
      {
        label: 'Szombat',
        value: 35,
        color: '#16a34a'
      },
      {
        label: 'Vasárnap',
        value: 29,
        color: '#16a34a'
      }
    ]
  },
  options: ['53 pohár', '59 pohár', '64 pohár', '106 pohár'],
  answer: '64 pohár',
  keywords: ['oszlopdiagram', 'összehasonlítás', 'összeadás'],
  solution: `Keressük meg a két legmagasabb oszlopot a diagramon:

- Szombat: **35 pohár**
- Vasárnap: **29 pohár**

Adjuk össze a két számot: 35 + 29 = **64 pohár**.

*Vigyázz: a 106 pohár mind a négy nap összege, a kérdés csak a két legforgalmasabb napot kérdezi!*`
},
{
  id: 'G4-M-A-38',
  slotId: 'M-A-38',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.2',
  thinkingSub: '2.4',
  title: 'Két bolt füzetárai',
  difficulty: 3,
  scenario: 'Az egyik papírboltban egy füzet **350 Ft**-ba kerül. A másik boltban **4 füzet** egy csomagban **1200 Ft**. Anna **4 füzetet** szeretne venni.',
  question: 'Mennyivel olcsóbb a csomag, mint ha darabonként venné meg a 4 füzetet?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. bolt (darabonként)',
        formula: '4 × 350 Ft',
        result: '? Ft'
      },
      {
        label: '2. bolt (csomag)',
        formula: '4 db együtt',
        result: '1200 Ft'
      }
    ]
  },
  options: ['150 Ft-tal', '200 Ft-tal', '250 Ft-tal', '350 Ft-tal'],
  answer: '200 Ft-tal',
  keywords: ['ár-összehasonlítás', 'szorzás', 'kivonás'],
  solution: `Számoljuk ki, mennyibe kerül 4 füzet az első boltban:

- darabonként: 4 · 350 = **1400 Ft**
- csomagban: **1200 Ft**
- a különbség: 1400 − 1200 = **200 Ft**

Tehát **200 Ft-tal** olcsóbb a csomag.`
},
{
  id: 'G4-M-A-39',
  slotId: 'M-A-39',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.4',
  thinkingSub: '2.3',
  title: 'Térkép a faluról',
  difficulty: 3,
  scenario: 'Egy falutérkép egyenes útján a számegyenes beosztásai centimétereket mutatnak. A térképen **1 cm** a valóságban **200 m**-t jelent.',
  question: 'Hány méter a távolság a valóságban az iskola és a könyvtár között?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 8,
    divisions: 8,
    labelEvery: 1,
    points: [
      {
        x: 1,
        label: 'Iskola'
      },
      {
        x: 7,
        label: 'Könyvtár'
      }
    ]
  },
  options: ['800 m', '1200 m', '1400 m', '1600 m'],
  answer: '1200 m',
  keywords: ['méretarány', 'számegyenes', 'távolság'],
  solution: `Olvassuk le a két pont közötti távolságot a számegyenesről:

- Iskola az 1-nél, Könyvtár a 7-nél van
- távolság a térképen: 7 − 1 = **6 cm**
- a valóságban: 6 · 200 = **1200 m**

*Vigyázz: az iskola nem a 0-nál, hanem az 1-nél van, ezért 7 − 1 = 6 cm a távolság!*`
},
{
  id: 'G4-M-A-40',
  slotId: 'M-A-40',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.3',
  thinkingSub: '2.4',
  title: 'Új kerékpárút építése',
  difficulty: 4,
  scenario: 'Két falu között **3 km** hosszú kerékpárutat építenek. Az első héten **1250 m**-t, a második héten **950 m**-t készítettek el belőle.',
  question: 'Hány méter kerékpárút van még hátra?',
  visual: {
    type: 'table',
    caption: 'Elkészült szakaszok',
    headers: ['Időszak', 'Hossz'],
    rows: [
      ['1. hét', '1250 m'],
      ['2. hét', '950 m'],
      ['Teljes terv', '3 km']
    ]
  },
  options: ['700 m', '800 m', '900 m', '1200 m'],
  answer: '800 m',
  keywords: ['hosszúság', 'mértékegység-átváltás', 'kivonás'],
  solution: `Váltsuk át a teljes hosszt méterbe! 1 km = 1000 m, tehát:

- teljes terv: 3 km = **3000 m**
- eddig elkészült: 1250 + 950 = **2200 m**
- hátravan: 3000 − 2200 = **800 m**`
},
{
  id: 'G4-M-A-41',
  slotId: 'M-A-41',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.3',
  title: 'Egyforma gyümölcscsomagok',
  difficulty: 5,
  scenario: 'Zsuzsi néni **12 almát** és **18 körtét** szeretne egyforma csomagokba tenni úgy, hogy egyetlen gyümölcs se maradjon ki, és minden csomagban ugyanannyi alma és ugyanannyi körte legyen.',
  question: 'Legfeljebb hány egyforma csomagot tud készíteni?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Alma',
        count: 12,
        unit: 'db',
        color: '#fee2e2'
      },
      {
        label: 'Körte',
        count: 18,
        unit: 'db',
        color: '#fef9c3'
      }
    ]
  },
  options: ['3 csomagot', '4 csomagot', '6 csomagot', '9 csomagot'],
  answer: '6 csomagot',
  keywords: ['közös osztó', 'osztás', 'csomagolás'],
  solution: `Keressük meg azt a legnagyobb számot, amellyel a 12 is és a 18 is maradék nélkül osztható:

- a 12 osztói: 1, 2, 3, 4, **6**, 12
- a 18 osztói: 1, 2, 3, **6**, 9, 18

A legnagyobb közös osztó a **6**, tehát **6 csomagot** tud készíteni (mindegyikbe 2 alma és 3 körte kerül).

*Vigyázz: 4 csomag nem jó, mert a 18 körte nem osztható 4 felé maradék nélkül!*`
},
{
  id: 'G4-M-A-42',
  slotId: 'M-A-42',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.2',
  thinkingSub: '2.3',
  title: 'Muffinok dobozolása',
  difficulty: 3,
  scenario: 'A cukrászdában **50 muffint** sütöttek, és **6 darabos** dobozokba csomagolják őket. A teljesen megtelt dobozokat eladják, a kimaradó muffinokat pedig a cukrászok kóstolják meg.',
  question: 'Hány muffin marad ki a dobozokból?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Összes muffin',
        count: 50,
        unit: 'db',
        color: '#ffedd5'
      },
      {
        label: 'Egy dobozban',
        count: 6,
        unit: 'db',
        color: '#dbeafe'
      }
    ]
  },
  options: ['2 muffin', '4 muffin', '6 muffin', '8 muffin'],
  answer: '2 muffin',
  keywords: ['maradékos osztás', 'csomagolás'],
  solution: `Osszuk el az 50 muffint 6-osával dobozokba:

- 8 dobozba belefér: 8 · 6 = **48 muffin**
- kimarad: 50 − 48 = **2 muffin**

*Vigyázz: a 8 a teli dobozok száma, a kérdés a kimaradó muffinokat kérdezi!*`
},
{
  id: 'G4-M-A-43',
  slotId: 'M-A-43',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.4.1',
  thinkingSub: '2.2',
  title: 'Két villogó lámpa',
  difficulty: 6,
  scenario: 'A karácsonyfán a piros lámpa **4 másodpercenként**, a kék lámpa **6 másodpercenként** villan fel. Most éppen **egyszerre** villantak fel.',
  question: 'Hány másodperc múlva villannak fel **legközelebb** újra egyszerre?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Piros lámpa',
        formula: 'minden 4. másodpercben',
        result: '4 mp'
      },
      {
        label: 'Kék lámpa',
        formula: 'minden 6. másodpercben',
        result: '6 mp'
      }
    ]
  },
  options: ['10 másodperc múlva', '12 másodperc múlva', '18 másodperc múlva', '24 másodperc múlva'],
  answer: '12 másodperc múlva',
  keywords: ['közös többszörös', 'idő', 'szabály'],
  solution: `Írjuk fel, hány másodperc múlva villannak fel az egyes lámpák:

- piros lámpa: 4, 8, **12**, 16, 20, 24, ...
- kék lámpa: 6, **12**, 18, 24, ...

Az első közös időpont a **12 másodperc**.

*Vigyázz: a 24-nél is egyszerre villannak, de a kérdés a legközelebbi időpontot kérdezi!*`
},
{
  id: 'G4-M-A-44',
  slotId: 'M-A-44',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.3',
  thinkingSub: '2.2',
  title: 'Számkártyákból a legnagyobb páros',
  difficulty: 4,
  scenario: 'Gergő négy számkártyát húzott: **3**, **7**, **2** és **5**. Mindegyik kártyát pontosan egyszer felhasználva egy négyjegyű **páros** számot akar kirakni.',
  question: 'Melyik a **legnagyobb** ilyen négyjegyű páros szám?',
  visual: {
    type: 'sequence',
    elements: ['3', '7', '2', '5']
  },
  options: ['7532', '7523', '7352', '5732'],
  answer: '7532',
  keywords: ['helyi érték', 'páros szám', 'számképzés'],
  solution: `Ahhoz, hogy a szám **páros** legyen, az egyesek helyére páros számjegynek kell kerülnie:

- a négy kártya közül csak a **2** páros, tehát az kerül a végére
- a maradék három kártyából (7, 5, 3) csökkenő sorrendben kapjuk a legnagyobb számot: **7, 5, 3**

Így a keresett szám: **7532**.

*Vigyázz: a 7523 páratlan, mert 3-ra végződik!*`
},
{
  id: 'G4-M-A-45',
  slotId: 'M-A-45',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.1.4',
  thinkingSub: '2.1',
  title: 'Torta szeletei',
  difficulty: 2,
  scenario: 'Egy kerek tortát **8 egyenlő szeletre** vágtak fel. Bence megette a torta **felét** (kék szeletek), Réka pedig még **1 szeletet** (narancssárga szelet).',
  question: 'A torta hány szelete maradt meg?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    grid: false,
    shapes: [
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 0,
        end: 45,
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 45,
        end: 90,
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 90,
        end: 135,
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 135,
        end: 180,
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 180,
        end: 225,
        fill: '#fdba74',
        stroke: '#9a3412'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 225,
        end: 270,
        fill: '#f8fafc',
        stroke: '#64748b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 270,
        end: 315,
        fill: '#f8fafc',
        stroke: '#64748b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 315,
        end: 360,
        fill: '#f8fafc',
        stroke: '#64748b'
      }
    ]
  },
  options: ['2 szelet', '3 szelet', '4 szelet', '5 szelet'],
  answer: '3 szelet',
  keywords: ['tört', 'fél', 'ábra leolvasása'],
  solution: `Számoljuk össze, hány szelet fogyott el:

- a 8 szelet fele: 8 : 2 = **4 szelet** (Bence)
- Réka még megevett **1 szeletet**, összesen 4 + 1 = **5 szelet** fogyott el
- megmaradt: 8 − 5 = **3 szelet**`
},
{
  id: 'G4-M-A-46',
  slotId: 'M-A-46',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.1',
  thinkingSub: '2.4',
  title: 'Könyvolvasás a szünetben',
  difficulty: 4,
  scenario: 'Lili egy **165 oldalas** mesekönyvet olvas. Az első **4 napon** minden nap **25 oldalt** olvasott el belőle.',
  question: 'Hány oldala van még hátra a könyvből?',
  visual: {
    type: 'table',
    caption: 'Lili olvasási naplója',
    headers: ['Adat', 'Érték'],
    rows: [
      ['Könyv hossza', '165 oldal'],
      ['Napi olvasás', '25 oldal'],
      ['Eltelt napok', '4 nap']
    ]
  },
  options: ['45 oldal', '65 oldal', '75 oldal', '100 oldal'],
  answer: '65 oldal',
  keywords: ['szorzás', 'kivonás', 'szöveges feladat'],
  solution: `Először számoljuk ki, hány oldalt olvasott el Lili 4 nap alatt:

- elolvasott oldalak: 4 · 25 = **100 oldal**
- hátralévő oldalak: 165 − 100 = **65 oldal**

*Vigyázz: a 100 oldal az elolvasott rész, a kérdés a hátralévő oldalakat kérdezi!*`
},
{
  id: 'G4-M-A-47',
  slotId: 'M-A-47',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Színes ceruzák ára',
  difficulty: 4,
  scenario: 'A papírboltban **4 egyforma** színes ceruza **600 Ft**-ba kerül. Peti **7 darabot** szeretne venni ugyanebből a ceruzából.',
  question: 'Mennyit kell fizetnie Petinek a 7 ceruzáért?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '4 ceruza',
        formula: 'összesen',
        result: '600 Ft'
      },
      {
        label: '7 ceruza',
        formula: 'ugyanilyen áron',
        result: '? Ft'
      }
    ]
  },
  options: ['900 Ft', '1000 Ft', '1050 Ft', '1200 Ft'],
  answer: '1050 Ft',
  keywords: ['egységár', 'arányszámítás', 'vásárlás'],
  solution: `Először számoljuk ki **1 ceruza** árát:

- 1 ceruza ára: 600 : 4 = **150 Ft**
- 7 ceruza ára: 7 · 150 = **1050 Ft**

*Segítség: 7 · 150 = 7 · 100 + 7 · 50 = 700 + 350 = 1050 Ft.*`
},
{
  id: 'G4-M-A-48',
  slotId: 'M-A-48',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.2.3',
  thinkingSub: '2.3',
  title: 'Palacsinta receptje',
  difficulty: 3,
  scenario: 'Nagymama palacsintareceptje **3 főre** szól, és **6 tojás** kell hozzá. Vasárnap **8 főre** szeretne sütni ugyanezzel az aránnyal.',
  question: 'Hány tojásra lesz szüksége nagymamának?',
  visual: {
    type: 'recipe',
    servingsOriginal: 3,
    servingsTarget: 8,
    highlight: 'Tojás',
    ingredients: [
      {
        name: 'Liszt',
        amount: 300,
        unit: 'g'
      },
      {
        name: 'Tojás',
        amount: 6,
        unit: 'db'
      },
      {
        name: 'Tej',
        amount: 6,
        unit: 'dl'
      }
    ]
  },
  options: ['12 tojás', '14 tojás', '16 tojás', '18 tojás'],
  answer: '16 tojás',
  keywords: ['recept', 'arányszámítás', '1-hez viszonyítva'],
  solution: `Számoljuk ki, hány tojás kell **1 főre**:

- 1 főre: 6 : 3 = **2 tojás**
- 8 főre: 8 · 2 = **16 tojás**`
},
{
  id: 'G4-M-A-49',
  slotId: 'M-A-49',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.1',
  thinkingSub: '2.4',
  title: 'A hátizsák és a könyvek tömege',
  difficulty: 6,
  scenario: 'Egy üres iskolatáska tömege **750 g**. Amikor Bálint beletett **5 egyforma** tankönyvet, a mérleg az ábrán látható értéket mutatta.',
  question: 'Hány gramm egyetlen tankönyv tömege?',
  visual: {
    type: 'scale',
    min: 0,
    max: 3000,
    step: 500,
    value: 2500,
    unit: 'g',
    label: 'Megpakolt iskolatáska tömege'
  },
  options: ['300 g', '350 g', '400 g', '500 g'],
  answer: '350 g',
  keywords: ['skála', 'tömeg', 'kivonás', 'osztás'],
  solution: `Olvassuk le a mérlegről az össztömeget: **2500 g**.

- vegyük le belőle az üres táska tömegét: 2500 − 750 = **1750 g** (ez az 5 tankönyv)
- osszuk el 5 egyenlő részre: 1750 : 5 = **350 g**

*Vigyázz: az 500 g akkor jön ki, ha elfelejted levonni az üres táska tömegét (2500 : 5 = 500)!*`
},
{
  id: 'G4-M-A-50',
  slotId: 'M-A-50',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'A',
  contentSub: '1.3.4',
  thinkingSub: '2.4',
  title: 'Mikor induljunk a moziba?',
  difficulty: 6,
  scenario: 'A rajzfilm **16:00-kor** kezdődik a moziban. A családnak **15 perccel** a kezdés előtt ott kell lennie a jegyek miatt. Az út gyalog **25 perc**, és útközben **10 percet** várnak a nagymamára a parknál.',
  question: 'Legkésőbb hány órakor kell elindulniuk otthonról?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Film kezdése',
        h: 16,
        m: 0
      }
    ]
  },
  options: ['15:00', '15:10', '15:20', '15:25'],
  answer: '15:10',
  keywords: ['időszámítás', 'visszaszámolás', 'óra'],
  solution: `Adjuk össze, mennyi időre van szükség a film kezdése előtt:

- jegyvásárlás + séta + várakozás: 15 + 25 + 10 = **50 perc**
- számoljunk vissza 50 percet 16:00-tól: 16:00 − 50 perc = **15:10**

*Vigyázz: ne hagyd ki egyik részidőt sem, mindhárom beleszámít az indulásba!*`
},
{
  id: 'G4-M-K-01',
  slotId: 'M-K-01',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Állatkerti belépők és uzsonna',
  difficulty: 5,
  scenario: 'A Kovács család (**2 felnőtt** és **2 gyerek**) az állatkertbe megy. A családi jegy 2 felnőttre és 2 gyerekre érvényes. Mind a négyen kérnek egy-egy uzsonnacsomagot is.',
  question: 'Mennyit fizetnek **összesen**, ha az **olcsóbb** jegymegoldást választják?',
  visual: {
    type: 'table',
    caption: 'Állatkerti árak',
    headers: ['Tétel', 'Ár'],
    rows: [
      ['Felnőtt jegy', '1 600 Ft'],
      ['Gyerekjegy', '950 Ft'],
      ['Családi jegy (2 felnőtt + 2 gyerek)', '4 300 Ft'],
      ['Uzsonnacsomag (1 főre)', '850 Ft']
    ]
  },
  options: ['6 900 Ft', '7 700 Ft', '8 500 Ft', '9 100 Ft'],
  answer: '7 700 Ft',
  keywords: ['költségvetés', 'összehasonlítás', 'többlépéses'],
  solution: `Először hasonlítsuk össze a jegyek árát!
- Külön jegyekkel: 2 · 1 600 + 2 · 950 = 3 200 + 1 900 = **5 100 Ft**.
- Családi jeggyel: **4 300 Ft** — ez olcsóbb!

A 4 uzsonnacsomag ára: 4 · 850 = **3 400 Ft**.

Összesen fizetnek: 4 300 + 3 400 = **7 700 Ft**.

*Vigyázz: a 8 500 Ft akkor jön ki, ha a drágább külön jegyekkel számolsz (5 100 + 3 400)!*`
},
{
  id: 'G4-M-K-02',
  slotId: 'M-K-02',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.5',
  title: 'Füzetcsomag két papírboltban',
  difficulty: 5,
  scenario: 'Lilinek **12 füzetre** van szüksége az új tanévhez. Két papírbolt ajánlatát nézi meg, és mindkét helyen a csomagokat választja.',
  question: 'Melyik állítás **igaz** a két ajánlatról?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Suli Bolt',
        formula: '4-es csomag: 920 Ft',
        result: '3 csomag kell'
      },
      {
        label: 'Ceruza Bolt',
        formula: '3-as csomag: 750 Ft',
        result: '4. csomag féláron!'
      }
    ]
  },
  options: [
    'A Ceruza Bolt 135 Ft-tal olcsóbb.',
    'A Suli Bolt 240 Ft-tal olcsóbb.',
    'A két boltban pontosan ugyanannyiba kerül.',
    'A Suli Bolt 135 Ft-tal olcsóbb.'
  ],
  answer: 'A Ceruza Bolt 135 Ft-tal olcsóbb.',
  keywords: ['összehasonlítás', 'ajánlat', 'indoklás'],
  solution: `Számoljuk ki 12 füzet árát mindkét boltban!
- **Suli Bolt:** 12 : 4 = 3 csomag kell. Áruk: 3 · 920 = **2 760 Ft**.
- **Ceruza Bolt:** 12 : 3 = 4 csomag kell. Az első 3 csomag ára: 3 · 750 = 2 250 Ft. A 4. csomag féláron: 750 : 2 = 375 Ft. Összesen: 2 250 + 375 = **2 625 Ft**.

Különbség: 2 760 − 2 625 = **135 Ft**. Tehát a **Ceruza Bolt 135 Ft-tal olcsóbb**.

*Vigyázz: ha elfelejted a 4. csomag félárát, a Ceruza Bolt 3 000 Ft-nak tűnik, és tévesen a Suli Bolt jön ki 240 Ft-tal olcsóbbnak!*`
},
{
  id: 'G4-M-K-03',
  slotId: 'M-K-03',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.2',
  title: 'Osztálykirándulás kisbuszokkal',
  difficulty: 5,
  scenario: 'A negyedikesek múzeumba mennek: **54 gyerek** és **5 kísérő tanár** utazik. Olyan kisbuszokat bérelnek, amelyekben a sofőrön kívül **9 utas** fér el.',
  question: 'Mennyibe kerül az összes szükséges kisbusz kibérlése?',
  visual: {
    type: 'table',
    caption: 'Utazási adatok',
    headers: ['Adat', 'Érték'],
    rows: [
      ['Gyerekek száma', '54 fő'],
      ['Kísérő tanárok száma', '5 fő'],
      ['1 kisbusz férőhelye', '9 utas'],
      ['1 kisbusz bérleti díja', '1 200 Ft']
    ]
  },
  options: ['7 200 Ft', '7 800 Ft', '8 400 Ft', '9 600 Ft'],
  answer: '8 400 Ft',
  keywords: ['maradékos osztás', 'felfelé kerekítés', 'költség'],
  solution: `Összes utas: 54 + 5 = **59 fő**.

Osszuk el 9-cel: 59 : 9 = **6**, és marad még **5 fő**.

Mivel a maradék 5 ember nem maradhat le, egy 7. kisbusz is kell, tehát **7 kisbuszt** kell bérelni.

A bérleti díj: 7 · 1 200 = **8 400 Ft**.

*Vigyázz: a 7 200 Ft csak 6 kisbusz ára — akkor 5 utasnak nem jutna hely!*`
},
{
  id: 'G4-M-K-04',
  slotId: 'M-K-04',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Kutyafuttató kerítése és kapuja',
  difficulty: 7,
  scenario: 'Egy téglalap alakú kutyafuttató **18 m** hosszú és **12 m** széles. Körbekerítik, de egy **2 m** széles kaput hagynak. A kerítés **1 métere 150 Ft**, a kapu pedig **950 Ft**.',
  question: 'Mennyibe kerül a kerítés és a kapu **összesen**?',
  visual: {
    type: 'rectangle',
    widthM: 18,
    heightM: 12,
    unit: 'm',
    label: 'kutyafuttató',
    fill: '#dcfce7'
  },
  options: ['8 700 Ft', '9 350 Ft', '9 650 Ft', '9 950 Ft'],
  answer: '9 650 Ft',
  keywords: ['kerület', 'téglalap', 'költség'],
  solution: `1. A téglalap kerülete: 18 + 12 + 18 + 12 = **60 m**.
2. A kapu helyére nem kell kerítés: 60 − 2 = **58 m** kerítés kell.
3. A kerítés ára: 58 · 150 = **8 700 Ft**.
4. A kapuval együtt: 8 700 + 950 = **9 650 Ft**.

*Vigyázz: a 8 700 Ft-ból kimaradt a kapu ára, a 9 950 Ft-nál pedig a kapu 2 méterét nem vontad le a kerítésből!*`
},
{
  id: 'G4-M-K-05',
  slotId: 'M-K-05',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.3',
  thinkingSub: '3.5',
  title: 'Kerti medence feltöltése',
  difficulty: 6,
  scenario: 'Bence és apukája egy **1 200 literes** kerti medencét tölt meg vízzel két tömlőből egyszerre. Bence azt mondja: „Fél óra alatt tele lesz.” Apukája szerint: „Több mint fél óra kell hozzá.”',
  question: 'Kinek van **igaza**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék tömlő',
        formula: '15 liter / perc'
      },
      {
        label: 'Zöld tömlő',
        formula: '25 liter / perc'
      },
      {
        label: 'Medence',
        formula: '1 200 liter'
      }
    ]
  },
  options: [
    'Bencének van igaza, pontosan 30 perc alatt tele lesz.',
    'Apukájának van igaza, mert 48 perc kell hozzá.',
    'Apukájának van igaza, mert 40 perc kell hozzá.',
    'Egyiküknek sincs igaza, mert már 20 perc alatt tele lesz.'
  ],
  answer: 'Bencének van igaza, pontosan 30 perc alatt tele lesz.',
  keywords: ['űrtartalom', 'idő', 'állítás értékelése'],
  solution: `A két tömlőből együtt percenként 15 + 25 = **40 liter** víz folyik a medencébe.

Fél óra = **30 perc**. Ennyi idő alatt: 30 · 40 = **1 200 liter** víz folyik be.

Vagyis a medence pontosan 30 perc (fél óra) alatt megtelik, tehát **Bencének van igaza**.

*Vigyázz: a 40 a percenkénti liter mennyisége, nem a percek száma (1 200 : 40 = 30 perc)!*`
},
{
  id: 'G4-M-K-06',
  slotId: 'M-K-06',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.2',
  title: 'Buszok közös indulása',
  difficulty: 6,
  scenario: 'A városi pályaudvarról reggel **8:00-kor** egyszerre indul a piros, a kék és a zöld busz. Mindegyik járat egyenletes időközönként indul újra.',
  question: 'Mikor indulnak legközelebb **mindhárman egyszerre**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Piros busz',
        formula: '10 percenként'
      },
      {
        label: 'Kék busz',
        formula: '15 percenként'
      },
      {
        label: 'Zöld busz',
        formula: '20 percenként'
      }
    ]
  },
  options: ['8:30-kor', '8:45-kor', '9:00-kor', '9:20-kor'],
  answer: '9:00-kor',
  keywords: ['közös többszörös', 'idő', 'menetrend'],
  solution: `Írjuk fel, hány perc múlva indulnak újra a buszok:
- Piros (10-esével): 10, 20, 30, 40, 50, **60**
- Kék (15-ösével): 15, 30, 45, **60**
- Zöld (20-asával): 20, 40, **60**

A legkisebb közös szám a **60 perc**, vagyis 1 óra. 8:00 + 1 óra = **9:00-kor**.

*Vigyázz: 8:30-kor a piros és a kék valóban egyszerre indul, de a zöld 8:20-kor és 8:40-kor megy!*`
},
{
  id: 'G4-M-K-07',
  slotId: 'M-K-07',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Születésnapi vásárlás',
  difficulty: 5,
  scenario: 'Nóra **5 000 Ft**-ot kapott a születésnapjára. Vesz belőle egy akciós társasjátékot és **2 egyforma kártyacsomagot**.',
  question: 'Mennyi pénze marad Nórának a vásárlás után?',
  visual: {
    type: 'priceTag',
    items: [
      {
        label: 'Társasjáték eredeti ára',
        price: '3 400 Ft'
      },
      {
        label: 'Kedvezmény a játékra',
        price: '650 Ft'
      },
      {
        label: 'Kártyacsomag (1 db)',
        price: '780 Ft'
      }
    ]
  },
  options: ['40 Ft', '690 Ft', '1 470 Ft', '1 690 Ft'],
  answer: '690 Ft',
  keywords: ['vásárlás', 'kedvezmény', 'maradék pénz'],
  solution: `1. A társasjáték akciós ára: 3 400 − 650 = **2 750 Ft**.
2. A 2 kártyacsomag ára: 2 · 780 = **1 560 Ft**.
3. Összesen fizetett: 2 750 + 1 560 = **4 310 Ft**.
4. Maradt neki: 5 000 − 4 310 = **690 Ft**.

*Vigyázz: a 40 Ft akkor jön ki, ha elfelejted levonni a 650 Ft kedvezményt; az 1 470 Ft pedig akkor, ha csak 1 kártyacsomaggal számolsz!*`
},
{
  id: 'G4-M-K-08',
  slotId: 'M-K-08',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.4',
  thinkingSub: '3.2',
  title: 'Zsebpénz beosztása',
  difficulty: 6,
  scenario: 'Máténak **2 400 Ft** zsebpénze van. A **felét** a perselyébe teszi, a **negyedéből** könyvet vesz, a maradékot pedig két egyenlő részre osztja fagyira és matricára.',
  question: 'Mennyit költ Máté **matricára**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1.4],
          [5, 1.4],
          [5, 2.6],
          [1, 2.6]
        ],
        fill: '#bfdbfe',
        stroke: '#1e40af',
        label: 'Persely (fél)'
      },
      {
        kind: 'polygon',
        points: [
          [5, 1.4],
          [7, 1.4],
          [7, 2.6],
          [5, 2.6]
        ],
        fill: '#bbf7d0',
        stroke: '#166534',
        label: 'Könyv'
      },
      {
        kind: 'polygon',
        points: [
          [7, 1.4],
          [8, 1.4],
          [8, 2.6],
          [7, 2.6]
        ],
        fill: '#fde68a',
        stroke: '#92400e',
        label: 'F'
      },
      {
        kind: 'polygon',
        points: [
          [8, 1.4],
          [9, 1.4],
          [9, 2.6],
          [8, 2.6]
        ],
        fill: '#fecaca',
        stroke: '#991b1b',
        label: 'M'
      },
      {
        kind: 'text',
        at: [5, 3.3],
        text: 'Teljes zsebpénz: 2 400 Ft',
        size: 13
      },
      {
        kind: 'text',
        at: [8, 0.7],
        text: 'F = fagyi, M = matrica',
        size: 11,
        bold: false,
        color: '#475569'
      }
    ]
  },
  options: ['200 Ft', '300 Ft', '400 Ft', '600 Ft'],
  answer: '300 Ft',
  keywords: ['tört', 'fél', 'negyed', 'pénz'],
  solution: `- Persely (fél): 2 400 : 2 = **1 200 Ft**.
- Könyv (negyed): 2 400 : 4 = **600 Ft**.
- Maradék pénz: 2 400 − 1 200 − 600 = **600 Ft**.

A maradék 600 Ft-ot két egyenlő részre osztja: 600 : 2 = **300 Ft** jut a matricára.

*Vigyázz: a 600 Ft a fagyira és a matricára együtt jut, azt még felezni kell!*`
},
{
  id: 'G4-M-K-09',
  slotId: 'M-K-09',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Vonatút átszállással',
  difficulty: 5,
  scenario: 'Hanna a nagymamájához utazik vonattal. Az első vonat **9:25-kor** indul, és **45 percig** megy. Átszálláskor **20 percet** vár, majd a második vonat **50 perc** alatt ér célba.',
  question: 'Hány órakor érkezik meg Hanna a nagymamájához?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '09:25',
        label: '1. vonat indul (45 perc út)',
        color: '#2563eb'
      },
      {
        t: 'átszállás',
        label: 'Várakozás a csatlakozásra (20 perc)',
        color: '#f59e0b'
      },
      {
        t: '?',
        label: '2. vonat megérkezik (50 perc út)',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['11:00', '11:10', '11:20', '11:30'],
  answer: '11:20',
  keywords: ['időszámítás', 'menetrend', 'átszállás'],
  solution: `Haladjunk lépésről lépésre!
- 1. vonat érkezése: 9:25 + 45 perc = **10:10**.
- Várakozás után (2. vonat indulása): 10:10 + 20 perc = **10:30**.
- Megérkezés a nagymamához: 10:30 + 50 perc = **11:20**.

*Vigyázz: ha kihagyod a 20 perc várakozást, 11:00 jön ki!*`
},
{
  id: 'G4-M-K-10',
  slotId: 'M-K-10',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.3',
  thinkingSub: '3.6',
  title: 'A titkos négyjegyű kód',
  difficulty: 7,
  scenario: 'Egy kincsesláda négyjegyű kódját a **2, 5, 7 és 9** számjegyekből rakták ki úgy, hogy mindegyiket egyszer használták fel. A kód **páros** szám, és az **ezresek** helyén álló számjegy **kisebb 6-nál**. A kód a feltételeknek megfelelő **legnagyobb** szám.',
  question: 'Mi a kincsesláda kódja?',
  visual: {
    type: 'sequence',
    elements: ['?', '?', '?', '?']
  },
  options: ['5 792', '5 972', '7 952', '9 752'],
  answer: '5 972',
  keywords: ['helyi érték', 'számjegyek', 'logika'],
  solution: `Nézzük sorban a feltételeket!
1. A szám **páros**, ezért az egyesek helyén csak a **2** állhat: _ _ _ 2.
2. Az **ezresek** helyén 6-nál kisebb számjegy áll: a maradék 5, 7, 9 közül csak az **5** lehet ez: 5 _ _ 2.
3. A **legnagyobb** számot keressük, ezért a maradék 9-et a százasok, a 7-et a tízesek helyére tesszük: **5 972**.

*Vigyázz: az 5 792 a legkisebb ilyen szám, a 7 952 és a 9 752 pedig megsérti az ezresekre vonatkozó feltételt!*`
},
{
  id: 'G4-M-K-11',
  slotId: 'M-K-11',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Sportnapra vásárolt frissítők',
  difficulty: 5,
  scenario: 'A 4. b osztály sportnapjára a tanító néni **8 000 Ft**-ból vásárol. A táblázat mutatja, mit tett már a kosárba. A maradék pénzből **400 Ft-os** müzliszeleteket vesz.',
  question: 'Legfeljebb hány **müzliszeletet** tud még venni?',
  visual: {
    type: 'table',
    caption: 'Kosár tartalma',
    headers: ['Termék', 'Egységár', 'Mennyiség'],
    rows: [
      ['Ásványvíz (csomag)', '950 Ft', '3 csomag'],
      ['Alma (kg)', '650 Ft', '4 kg'],
      ['Pohár (csomag)', '550 Ft', '2 csomag']
    ]
  },
  options: ['2 db', '3 db', '4 db', '5 db'],
  answer: '3 db',
  keywords: ['költség', 'maradék', 'vásárlás'],
  solution: `Számoljuk ki a kosárban lévő dolgok árát:
- Ásványvíz: 3 · 950 = **2 850 Ft**
- Alma: 4 · 650 = **2 600 Ft**
- Pohár: 2 · 550 = **1 100 Ft**
- Összesen eddig: 2 850 + 2 600 + 1 100 = **6 550 Ft**.

Maradék pénz: 8 000 − 6 550 = **1 450 Ft**.

Hány 400 Ft-os müzliszelet telik ebből? 3 · 400 = 1 200 Ft (belefér), 4 · 400 = 1 600 Ft (túl sok). Tehát legfeljebb **3 db** müzliszeletet tud venni.

*Vigyázz: itt nem szabad felfelé kerekíteni, mert 4 darabra nincs elég pénze!*`
},
{
  id: 'G4-M-K-12',
  slotId: 'M-K-12',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.5',
  title: 'Könyvrendelés — bolt vagy webshop?',
  difficulty: 5,
  scenario: 'Dóri **3 egyforma könyvet** szeretne megvenni. A helyi könyvesboltban és egy webshopban is megnézte az árakat. A webshopban **5 000 Ft alatt** szállítási díjat is kell fizetni.',
  question: 'Hol jár jobban Dóri, és **mennyivel** fizet kevesebbet?',
  visual: {
    type: 'table',
    caption: 'Könyvárak összehasonlítása',
    headers: ['Vásárlás helye', '1 könyv ára', 'Szállítási díj'],
    rows: [
      ['Könyvesbolt', '1 650 Ft', '0 Ft'],
      ['Webshop', '1 390 Ft', '890 Ft (5 000 Ft alatt)']
    ]
  },
  options: [
    'A könyvesboltban, 110 Ft-tal olcsóbb.',
    'A webshopban, 780 Ft-tal olcsóbb.',
    'A webshopban, 110 Ft-tal olcsóbb.',
    'A könyvesboltban, 260 Ft-tal olcsóbb.'
  ],
  answer: 'A könyvesboltban, 110 Ft-tal olcsóbb.',
  keywords: ['árösszehasonlítás', 'szállítási díj', 'döntés'],
  solution: `- **Könyvesbolt:** 3 · 1 650 = **4 950 Ft**.
- **Webshop:** 3 · 1 390 = **4 170 Ft**. Mivel ez kevesebb mint 5 000 Ft, hozzá kell adni a szállítási díjat: 4 170 + 890 = **5 060 Ft**.

Különbség: 5 060 − 4 950 = **110 Ft**. Tehát a **könyvesboltban 110 Ft-tal olcsóbb**.

*Vigyázz: ha elfelejted a 890 Ft szállítási díjat, a webshop tűnik 780 Ft-tal olcsóbbnak!*`
},
{
  id: 'G4-M-K-13',
  slotId: 'M-K-13',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Rollerre gyűjtött 500 Ft-osok',
  difficulty: 5,
  scenario: 'Ádám egy **9 500 Ft-os** rollerre gyűjt. Az oszlopdiagram mutatja, hány darab **500 Ft-ost** tett félre 4 hónap alatt. A nagypapája megígérte, hogy még **1 000 Ft**-ot ad hozzá.',
  question: 'Hány **500 Ft-os** hiányzik még Ádámnak a rollerhez?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Január',
        value: 3,
        color: '#3b82f6'
      },
      {
        label: 'Február',
        value: 4,
        color: '#3b82f6'
      },
      {
        label: 'Március',
        value: 2,
        color: '#3b82f6'
      },
      {
        label: 'Április',
        value: 5,
        color: '#3b82f6'
      }
    ],
    yMax: 6,
    yLabel: '500 Ft-os (db)'
  },
  options: ['2 db 500 Ft-os', '3 db 500 Ft-os', '5 db 500 Ft-os', '14 db 500 Ft-os'],
  answer: '3 db 500 Ft-os',
  keywords: ['oszlopdiagram', 'pénz', 'hiányzó összeg'],
  solution: `1. Összegyűjtött 500 Ft-osok: 3 + 4 + 2 + 5 = **14 db**.
2. Ez forintban: 14 · 500 = **7 000 Ft**.
3. A nagypapa pénzével együtt: 7 000 + 1 000 = **8 000 Ft**.
4. Még hiányzik: 9 500 − 8 000 = **1 500 Ft**, ami 1 500 : 500 = **3 db 500 Ft-os**.

*Vigyázz: az 5 db 500 Ft-os akkor jön ki, ha elfelejted hozzáadni a nagypapa 1 000 Ft-ját!*`
},
{
  id: 'G4-M-K-14',
  slotId: 'M-K-14',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.5',
  title: 'Akácméz két méhésztől',
  difficulty: 6,
  scenario: 'Anya **3 kg** akácmézet szeretne venni a piacon. Két méhész kínálatát hasonlítja össze.',
  question: 'Mennyivel olcsóbb **3 kg** méz Ilona néninél, mint Péter bácsinál?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Péter bácsi',
        formula: '500 g-os üveg',
        result: '1 450 Ft'
      },
      {
        label: 'Ilona néni',
        formula: '1 kg-os üveg',
        result: '2 750 Ft'
      }
    ]
  },
  options: ['150 Ft-tal', '300 Ft-tal', '450 Ft-tal', '1 300 Ft-tal'],
  answer: '450 Ft-tal',
  keywords: ['tömeg', 'átváltás', 'árösszehasonlítás'],
  solution: `Tudjuk, hogy 1 kg = 1 000 g, tehát 1 kg mézhez **2 darab** 500 g-os üveg kell.
- **Péter bácsinál** 3 kg méz = 3 · 2 = **6 üveg**. Ára: 6 · 1 450 = **8 700 Ft**.
- **Ilona néninél** 3 kg méz = **3 üveg**. Ára: 3 · 2 750 = **8 250 Ft**.

Különbség: 8 700 − 8 250 = **450 Ft**.

*Vigyázz: a 150 Ft csak 1 kg méz árkülönbsége (2 900 − 2 750), de anya 3 kg-ot vesz!*`
},
{
  id: 'G4-M-K-15',
  slotId: 'M-K-15',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.4',
  thinkingSub: '3.5',
  title: 'Ki evett több pizzát?',
  difficulty: 5,
  scenario: 'Két egyforma méretű pizzát szeleteltek fel: a sajtosat **8**, a sonkásat **6** egyenlő szeletre. Eszter a sajtosból **4 szeletet**, Peti a sonkásból **3 szeletet**, Zsófi pedig a sajtosból **3 szeletet** evett.',
  question: 'Melyik állítás **igaz**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    shapes: [
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 0,
        end: 45,
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 45,
        end: 90,
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 90,
        end: 135,
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 135,
        end: 180,
        fill: '#fde68a',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 180,
        end: 225,
        fill: '#ffffff',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 225,
        end: 270,
        fill: '#ffffff',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 270,
        end: 315,
        fill: '#ffffff',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [2.4, 2.7],
        r: 1.7,
        start: 315,
        end: 360,
        fill: '#ffffff',
        stroke: '#92400e'
      },
      {
        kind: 'text',
        at: [2.4, 0.5],
        text: 'Sajtos (8 szelet)',
        size: 12
      },
      {
        kind: 'sector',
        c: [7.6, 2.7],
        r: 1.7,
        start: 0,
        end: 60,
        fill: '#fecaca',
        stroke: '#991b1b'
      },
      {
        kind: 'sector',
        c: [7.6, 2.7],
        r: 1.7,
        start: 60,
        end: 120,
        fill: '#fecaca',
        stroke: '#991b1b'
      },
      {
        kind: 'sector',
        c: [7.6, 2.7],
        r: 1.7,
        start: 120,
        end: 180,
        fill: '#fecaca',
        stroke: '#991b1b'
      },
      {
        kind: 'sector',
        c: [7.6, 2.7],
        r: 1.7,
        start: 180,
        end: 240,
        fill: '#ffffff',
        stroke: '#991b1b'
      },
      {
        kind: 'sector',
        c: [7.6, 2.7],
        r: 1.7,
        start: 240,
        end: 300,
        fill: '#ffffff',
        stroke: '#991b1b'
      },
      {
        kind: 'sector',
        c: [7.6, 2.7],
        r: 1.7,
        start: 300,
        end: 360,
        fill: '#ffffff',
        stroke: '#991b1b'
      },
      {
        kind: 'text',
        at: [7.6, 0.5],
        text: 'Sonkás (6 szelet)',
        size: 12
      }
    ]
  },
  options: [
    'Eszter és Peti ugyanannyit evett.',
    'Eszter többet evett, mint Peti, mert 4 több mint 3.',
    'Peti többet evett, mint Eszter, mert a sonkás szeletei nagyobbak.',
    'Peti és Zsófi ugyanannyit evett.'
  ],
  answer: 'Eszter és Peti ugyanannyit evett.',
  keywords: ['tört', 'ekvivalencia', 'összehasonlítás'],
  solution: `Nézzük meg, az egész pizza mekkora részét ették meg!
- **Eszter:** 8 szeletből 4-et → pontosan **fél** pizzát.
- **Peti:** 6 szeletből 3-at → szintén pontosan **fél** pizzát.
- **Zsófi:** 8 szeletből 3-at → kevesebb, mint fél pizzát.

Tehát **Eszter és Peti ugyanannyit evett**.

*Vigyázz: nem elég csak a szeletek számát összehasonlítani, mert a két pizzát különböző méretű szeletekre vágták!*`
},
{
  id: 'G4-M-K-16',
  slotId: 'M-K-16',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.2',
  title: 'Palacsintasütés a zsúrra',
  difficulty: 5,
  scenario: 'A családi palacsintarecept **4 főre** szól. Zoliék **12 főre** sütnek palacsintát a születésnapi zsúrra. A kamrában már van **500 g** liszt, de tojást még egyáltalán nem vettek.',
  question: 'Hány gramm **lisztet** kell még venniük, és hány **tojás** kell összesen?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 12,
    highlight: 'Liszt',
    ingredients: [
      {
        name: 'Liszt',
        amount: 250,
        unit: 'g'
      },
      {
        name: 'Tej',
        amount: 4,
        unit: 'dl'
      },
      {
        name: 'Tojás',
        amount: 2,
        unit: 'db'
      }
    ]
  },
  options: [
    '250 g liszt és 6 tojás',
    '750 g liszt és 6 tojás',
    '250 g liszt és 8 tojás',
    '500 g liszt és 6 tojás'
  ],
  answer: '250 g liszt és 6 tojás',
  keywords: ['recept', 'arány', 'tömeg'],
  solution: `12 fő az 4 főnek a **3-szorosa** (12 : 4 = 3), ezért minden hozzávalóból 3-szor annyi kell.

- **Liszt:** 3 · 250 = **750 g** kell összesen. Mivel 500 g már van otthon, még 750 − 500 = **250 g** lisztet kell venni.
- **Tojás:** 3 · 2 = **6 db** tojás kell.

*Vigyázz: a 750 g a teljes lisztmennyiség, abból le kell vonni a kamrában lévő 500 g-ot!*`
},
{
  id: 'G4-M-K-17',
  slotId: 'M-K-17',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.2',
  title: 'Fesztiválok egy évben',
  difficulty: 6,
  scenario: 'Egy városban **2024-ben** egyszerre rendezték meg a virágfesztivált, a bábszínházi találkozót és a kórustalálkozót. A virágfesztivál **2 évente**, a bábszínházi találkozó **3 évente**, a kórustalálkozó **4 évente** van.',
  question: 'Melyik évben rendezik meg legközelebb **mindhármat** egyszerre?',
  visual: {
    type: 'timelineYears',
    start: 2024,
    end: 2038,
    series: [
      {
        label: 'Virág',
        step: 2,
        color: '#16a34a'
      },
      {
        label: 'Báb',
        step: 3,
        color: '#2563eb'
      },
      {
        label: 'Kórus',
        step: 4,
        color: '#f59e0b'
      }
    ]
  },
  options: ['2030-ban', '2032-ben', '2033-ban', '2036-ban'],
  answer: '2036-ban',
  keywords: ['közös többszörös', 'időegyenes', 'évek'],
  solution: `Keressük a legkisebb számot, amely osztható 2-vel, 3-mal és 4-gyel is!
- 2 többszörösei: 2, 4, 6, 8, 10, **12**
- 3 többszörösei: 3, 6, 9, **12**
- 4 többszörösei: 4, 8, **12**

Tehát **12 év** múlva esnek újra egy évbe: 2024 + 12 = **2036-ban**.

*Vigyázz: 2030-ban nincs kórustalálkozó, 2032-ben pedig nincs bábszínházi találkozó!*`
},
{
  id: 'G4-M-K-18',
  slotId: 'M-K-18',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.1',
  thinkingSub: '3.1',
  title: 'Vízállomás és célkapu a futópályán',
  difficulty: 4,
  scenario: 'A számegyenes egy futópálya métereit mutatja **200 m**-től **600 m**-ig, egyenlő beosztásokkal. Az **A** pontnál vízállomás, a **B** pontnál célkapu van.',
  question: 'Hány métert fut az, aki a vízállomástól elmegy a célkapuig, majd **vissza is fut** a vízállomáshoz?',
  visual: {
    type: 'numberLine',
    min: 200,
    max: 600,
    divisions: 8,
    labelEvery: 2,
    points: [
      {
        x: 350,
        label: 'A'
      },
      {
        x: 550,
        label: 'B'
      }
    ]
  },
  options: ['200 m', '350 m', '400 m', '550 m'],
  answer: '400 m',
  keywords: ['számegyenes', 'beosztás', 'távolság'],
  solution: `A 200 m és 600 m közötti 400 m-es szakasz **8 egyenlő** részre van osztva, tehát 1 beosztás 400 : 8 = **50 m**.
- **A** pont: 200 + 3 · 50 = **350 m**
- **B** pont: 200 + 7 · 50 = **550 m**

A két pont távolsága: 550 − 350 = **200 m**. Oda-vissza ennek a kétszerese: 2 · 200 = **400 m**.

*Vigyázz: a 200 m csak az odaút, de a kérdés az oda-vissza távot kérdezi!*`
},
{
  id: 'G4-M-K-19',
  slotId: 'M-K-19',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.1',
  title: 'Bögrék csomagolása dobozokba',
  difficulty: 4,
  scenario: 'Egy fazekasműhelyben **68 kézzel festett bögrét** csomagolnak. Először a lehető legtöbb **nagy dobozt** töltik meg teljesen, a maradékot pedig **kis dobozokba** teszik.',
  question: 'Hány **nagy** és hány **kis** dobozra van szükség?',
  visual: {
    type: 'table',
    caption: 'Dobozméretek',
    headers: ['Doboz típusa', 'Férőhely'],
    rows: [
      ['Nagy doboz', '8 bögre'],
      ['Kis doboz', '4 bögre']
    ]
  },
  options: [
    '8 nagy és 1 kis doboz',
    '8 nagy és 2 kis doboz',
    '7 nagy és 3 kis doboz',
    '9 nagy és 0 kis doboz'
  ],
  answer: '8 nagy és 1 kis doboz',
  keywords: ['maradékos osztás', 'csomagolás'],
  solution: `Nézzük meg, hány nagy doboz telik meg teljesen!
68 : 8 = **8**, mert 8 · 8 = 64 bögre fér 8 nagy dobozba.

Maradék: 68 − 64 = **4 bögre**. Ez pontosan megtölt **1 kis dobozt**.

Tehát **8 nagy és 1 kis doboz** kell.

*Vigyázz: a 7 nagy és 3 kis dobozba is belefér 68 bögre (56 + 12), de a feladat szerint a lehető legtöbb nagy dobozt kell megtölteni!*`
},
{
  id: 'G4-M-K-20',
  slotId: 'M-K-20',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.6',
  title: 'Három testvér életkora',
  difficulty: 7,
  scenario: 'Gergő, Anna és a kisöccsük, Marci életkorának összege **31 év**. Anna **3 évvel idősebb** Marcinál, Gergő pedig **kétszer annyi idős**, mint Marci.',
  question: 'Hány éves **Gergő**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Marci',
        formula: 'legfiatalabb'
      },
      {
        label: 'Anna',
        formula: 'Marcinál 3 évvel idősebb'
      },
      {
        label: 'Gergő',
        formula: 'Marci korának kétszerese'
      }
    ]
  },
  options: ['7 éves', '10 éves', '14 éves', '16 éves'],
  answer: '14 éves',
  keywords: ['életkor', 'rész-egész', 'logikai számolás'],
  solution: `Képzeljük el, hogy Anna is pont annyi idős lenne, mint Marci (3 évvel fiatalabb). Akkor a három kor összege: 31 − 3 = **28 év** lenne.

Így Marci 1 rész, Anna 1 rész, Gergő pedig 2 rész — összesen **4 egyenlő rész** tesz ki 28 évet.
- 1 rész (Marci kora): 28 : 4 = **7 év**.
- Anna kora: 7 + 3 = **10 év**.
- Gergő kora: 2 · 7 = **14 év**.

Ellenőrzés: 7 + 10 + 14 = 31 év!

*Vigyázz: a 7 év Marci kora, a kérdés viszont Gergőt kérdezi!*`
},
{
  id: 'G4-M-K-21',
  slotId: 'M-K-21',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.2',
  title: 'Füzetek bekötése együtt',
  difficulty: 4,
  scenario: 'Tanév elején anya és Balázs egyszerre lát neki **30 füzet** bekötésének. A kártyák mutatják, ki milyen gyorsan dolgozik.',
  question: 'Mennyi idő alatt végeznek együtt a **30 füzettel**?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Anya',
        formula: '4 füzet / 10 perc'
      },
      {
        label: 'Balázs',
        formula: '2 füzet / 10 perc'
      }
    ]
  },
  options: ['30 perc', '40 perc', '50 perc', '60 perc'],
  answer: '50 perc',
  keywords: ['közös munka', 'arány', 'idő'],
  solution: `Együtt 10 perc alatt 4 + 2 = **6 füzetet** kötnek be.

Hányszor 6 füzet a 30? 30 : 6 = **5-ször** 10 perc kell.

5 · 10 = **50 perc** alatt végeznek együtt.

*Vigyázz: ne add össze a két külön idejüket — együtt gyorsabban végeznek, mint külön-külön!*`
},
{
  id: 'G4-M-K-22',
  slotId: 'M-K-22',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Mikor induljunk az edzésre?',
  difficulty: 5,
  scenario: 'Levente úszóedzése **16:30-kor** kezdődik. Az öltözködéshez **15 perc**, a buszúthoz **25 perc**, otthonról a megállóig pedig **10 perc** séta kell.',
  question: 'Legkésőbb mikor kell elindulniuk otthonról?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '?',
        label: 'Indulás otthonról (10 perc séta)',
        color: '#ef4444',
        highlight: true
      },
      {
        t: 'busz',
        label: 'Utazás az uszodáig (25 perc)',
        color: '#2563eb'
      },
      {
        t: 'öltöző',
        label: 'Átöltözés az uszodában (15 perc)',
        color: '#f59e0b'
      },
      {
        t: '16:30',
        label: 'Úszóedzés kezdete',
        color: '#16a34a'
      }
    ]
  },
  options: ['15:30-kor', '15:40-kor', '15:50-kor', '15:55-kor'],
  answer: '15:40-kor',
  keywords: ['időszámítás', 'visszaszámolás', 'napirend'],
  solution: `Adjuk össze a szükséges időket: 10 + 25 + 15 = **50 perc**.

Számoljunk vissza **16:30-tól** 50 percet:
- 30 percet vissza: 16:00
- még 20 percet vissza: **15:40**.

Tehát legkésőbb **15:40-kor** kell elindulniuk.

*Vigyázz: a 15:55-ből kimaradt az öltözködés 15 perce, a 15:50-ből pedig a 10 perc séta!*`
},
{
  id: 'G4-M-K-23',
  slotId: 'M-K-23',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.5',
  title: 'A bábszínházi előadás játékideje',
  difficulty: 4,
  scenario: 'A két óra a bábszínházi előadás kezdetét és végét mutatja. Az előadás közepén volt egy **15 perces** szünet is.',
  question: 'Hány percig tartott **maga az előadás** (a szünet nélkül)?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Kezdés',
        h: 10,
        m: 15
      },
      {
        label: 'Vége',
        h: 11,
        m: 50
      }
    ]
  },
  options: ['75 perc', '80 perc', '95 perc', '110 perc'],
  answer: '80 perc',
  keywords: ['óra', 'időtartam', 'szünet'],
  solution: `10:15-től 11:50-ig eltelt idő:
- 10:15-től 11:15-ig: 1 óra = 60 perc
- 11:15-től 11:50-ig: 35 perc
- Összesen: 60 + 35 = **95 perc**.

Ebből levonjuk a 15 perces szünetet: 95 − 15 = **80 perc**.

*Vigyázz: a 95 perc a szünettel együtt értendő, a 110 perc pedig akkor jön ki, ha hozzáadod a szünetet kivonás helyett!*`
},
{
  id: 'G4-M-K-24',
  slotId: 'M-K-24',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.1',
  thinkingSub: '3.2',
  title: 'Almák a kosárban',
  difficulty: 6,
  scenario: 'A konyhai mérleg egy kosarat mutat, amelyben **6 egyforma alma** van. Az üres kosár tömege **240 g**.',
  question: 'Hány gramm **egyetlen alma**?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1500,
    step: 150,
    value: 1200,
    unit: 'g',
    label: 'Kosár + 6 alma'
  },
  options: ['140 g', '160 g', '200 g', '240 g'],
  answer: '160 g',
  keywords: ['mérleg', 'skála', 'tömeg'],
  solution: `A mérleg **1 200 g**-ot mutat, ez a kosár és a 6 alma tömege együtt.

Vonjuk le az üres kosár tömegét: 1 200 − 240 = **960 g** (ennyi a 6 alma).

Egy alma tömege: 960 : 6 = **160 g**.

*Vigyázz: a 200 g akkor jön ki, ha elfelejted levonni a kosár 240 g-ját (1 200 : 6 = 200)!*`
},
{
  id: 'G4-M-K-25',
  slotId: 'M-K-25',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.3',
  thinkingSub: '3.2',
  title: 'Esővízgyűjtő hordó a kertben',
  difficulty: 7,
  scenario: 'A kertben álló **200 literes** hordóban reggel **85 liter** esővíz volt. A táblázat mutatja, hogyan változott a víz mennyisége a nap folyamán.',
  question: 'Hány liter víz **hiányzik még** este ahhoz, hogy a 200 literes hordó teljesen tele legyen?',
  visual: {
    type: 'table',
    caption: 'A hordó vízmennyiségének változása',
    headers: ['Esemény', 'Víz mennyisége'],
    rows: [
      ['Kezdeti víz', '85 liter'],
      ['Reggeli öntözés', '6 kanna (5 liter/kanna)'],
      ['Délutáni eső', '45 liter érkezett'],
      ['Esti öntözés', '4 vödör (10 liter/vödör)']
    ]
  },
  options: ['60 liter', '100 liter', '140 liter', '160 liter'],
  answer: '140 liter',
  keywords: ['űrtartalom', 'többlépéses', 'maradék'],
  solution: `Követjük a víz mennyiségét lépésről lépésre!
1. Reggeli öntözés: 6 · 5 = 30 liter elment → 85 − 30 = **55 liter** maradt.
2. Délutáni eső: 55 + 45 = **100 liter** lett benne.
3. Esti öntözés: 4 · 10 = 40 liter elment → 100 − 40 = **60 liter** maradt este a hordóban.

Ahhoz, hogy a 200 literes hordó tele legyen, még 200 − 60 = **140 liter** víz hiányzik.

*Vigyázz: a 60 liter az, amennyi este a hordóban maradt — a kérdés azt kérdezi, mennyi hiányzik még!*`
},
{
  id: 'G4-M-K-26',
  slotId: 'M-K-26',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.3',
  thinkingSub: '3.2',
  title: 'Limonádé keverése kancsókba',
  difficulty: 5,
  scenario: 'Kata 4 pohár limonádéhoz **600 ml** vizet, **150 ml** citromlevet és **50 ml** szörpöt kever össze. A születésnapi bulira **12 pohár** limonádét készít, és **1 literes** kancsókba tölti.',
  question: 'Legalább hány **1 literes** kancsóra lesz szüksége?',
  visual: {
    type: 'recipe',
    servingsOriginal: 4,
    servingsTarget: 12,
    ingredients: [
      {
        name: 'Víz',
        amount: 600,
        unit: 'ml'
      },
      {
        name: 'Citromlé',
        amount: 150,
        unit: 'ml'
      },
      {
        name: 'Szörp',
        amount: 50,
        unit: 'ml'
      }
    ]
  },
  options: ['2 kancsó', '3 kancsó', '4 kancsó', '6 kancsó'],
  answer: '3 kancsó',
  keywords: ['űrtartalom', 'átváltás', 'maradékos osztás'],
  solution: `Egy adag (4 pohár) limonádé mennyisége:
600 + 150 + 50 = **800 ml**.

A 12 pohár pont 3-szor annyi, mint 4 pohár (12 : 4 = 3), ezért 3 adagra van szükség:
3 · 800 = **2 400 ml**.

Mivel 1 liter = 1 000 ml, a 2 400 ml az **2 liter és 400 ml**. Két kancsóba nem fér bele, a maradék 400 ml-nek is kell egy kancsó, így legalább **3 kancsó** szükséges.

*Vigyázz: ha csak lefelé kerekíted a 2 400 ml-t 2 literre, a 400 ml limonádé kifolyna!*`
},
{
  id: 'G4-M-K-27',
  slotId: 'M-K-27',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Társasjáték ára kétszer változik',
  difficulty: 4,
  scenario: 'Zsombor **5 000 Ft**-ot gyűjtött egy társasjátékra, amely eredetileg **4 800 Ft**-ba került. Hétfőn **650 Ft**-tal megemelték az árát, majd pénteken **900 Ft**-tal olcsóbb lett.',
  question: 'Mennyi pénze marad Zsombornak, ha pénteken megveszi a játékot?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Eredeti ár',
        formula: '4 800 Ft'
      },
      {
        label: 'Hétfői változás',
        formula: '+ 650 Ft'
      },
      {
        label: 'Pénteki akció',
        formula: '− 900 Ft'
      }
    ]
  },
  options: ['200 Ft', '250 Ft', '450 Ft', '700 Ft'],
  answer: '450 Ft',
  keywords: ['árváltozás', 'összeadás', 'kivonás'],
  solution: `Számoljuk ki a játék pénteki árát lépésenként:
- Hétfőn: 4 800 + 650 = **5 450 Ft**
- Pénteken: 5 450 − 900 = **4 550 Ft**

Zsombor 5 000 Ft-ból fizet, így marad:
5 000 − 4 550 = **450 Ft**.

*Vigyázz: a 250 Ft csak az emelés és az akció különbsége (900 − 650), de Zsombornak eleve 200 Ft-tal több pénze volt az eredeti árnál!*`
},
{
  id: 'G4-M-K-28',
  slotId: 'M-K-28',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.2',
  title: 'Melyik boltban olcsóbb a csomag?',
  difficulty: 5,
  scenario: 'Lili **3 füzetet** és **2 tollat** szeretne venni ugyanabban a boltban. A Napfény Boltban 3 füzet együtt 1 050 Ft, egy toll 260 Ft. A Csillag Boltban egy füzet 380 Ft, két toll együtt 490 Ft.',
  question: 'Mennyivel olcsóbb a kedvezőbb boltban a teljes vásárlás?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napfény Bolt',
        formula: '3 füzet: 1 050 Ft | 1 toll: 260 Ft'
      },
      {
        label: 'Csillag Bolt',
        formula: '1 füzet: 380 Ft | 2 toll: 490 Ft'
      }
    ]
  },
  options: ['40 Ft', '60 Ft', '90 Ft', '120 Ft'],
  answer: '60 Ft',
  keywords: ['ajánlatok összehasonlítása', 'vásárlás'],
  solution: `Számoljuk ki mindkét boltban a 3 füzet és a 2 toll teljes árát:
- Napfény Bolt: 1 050 + 2 · 260 = 1 050 + 520 = **1 570 Ft**
- Csillag Bolt: 3 · 380 + 490 = 1 140 + 490 = **1 630 Ft**

A két összeg különbsége:
1 630 − 1 570 = **60 Ft**.

*Vigyázz: a Napfény Boltban a 3 füzet ára már együtt van megadva, nem kell újra 3-mal szorozni!*`
},
{
  id: 'G4-M-K-29',
  slotId: 'M-K-29',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.2',
  title: 'Uszoda — bérlet vagy napijegy?',
  difficulty: 4,
  scenario: 'Az uszodában egy gyerek napijegy **750 Ft**, a havi korlátlan bérlet pedig **5 200 Ft**. Máté egy hónapban többször szeretne úszni menni.',
  question: '**Legalább hány** alkalommal kell mennie, hogy a bérlet már olcsóbb legyen, mint a napijegyek együtt?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Napijegy',
        formula: '750 Ft / alkalom'
      },
      {
        label: 'Havi bérlet',
        formula: '5 200 Ft (korlátlan)'
      }
    ]
  },
  options: ['6 alkalommal', '7 alkalommal', '8 alkalommal', '9 alkalommal'],
  answer: '7 alkalommal',
  keywords: ['bérlet', 'összehasonlítás', 'szorzás'],
  solution: `Nézzük meg, mennyibe kerülnek a napijegyek 6 és 7 alkalomra:
- 6 alkalom: 6 · 750 = **4 500 Ft** (ez még olcsóbb, mint az 5 200 Ft-os bérlet)
- 7 alkalom: 7 · 750 = **5 250 Ft** (ez már drágább, mint a bérlet!)

Tehát legalább **7 alkalommal** kell mennie, hogy megérje a bérlet.

*Vigyázz: 6 alkalomra még a napijegy a kedvezőbb, nem a bérlet!*`
},
{
  id: 'G4-M-K-30',
  slotId: 'M-K-30',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.1',
  title: 'Két busz közös indulása',
  difficulty: 5,
  scenario: 'A végállomásról reggel **8:00-kor** egyszerre indul a 4-es és a 7-es busz. A 4-es busz **15 percenként**, a 7-es busz **20 percenként** jár.',
  question: 'Mikor indulnak el **harmadszor** egyszerre (a 8:00-as indulást is beleszámítva)?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '08:00',
        label: 'A 4-es és a 7-es busz egyszerre indul',
        color: '#2563eb',
        highlight: true
      },
      {
        t: '15 perc',
        label: 'A 4-es busz követési ideje',
        color: '#16a34a'
      },
      {
        t: '20 perc',
        label: 'A 7-es busz követési ideje',
        color: '#d97706'
      }
    ]
  },
  options: ['9:00-kor', '9:35-kor', '10:00-kor', '11:00-kor'],
  answer: '10:00-kor',
  keywords: ['közös többszörös', 'menetrend', 'időszámítás'],
  solution: `Keressük meg, hány perc múlva indulnak újra egyszerre:
- 4-es busz: 15, 30, 45, **60** perc múlva
- 7-es busz: 20, 40, **60** perc múlva

Tehát minden **60 percben** (1 óránként) egyszerre indulnak:
1. alkalom: 8:00
2. alkalom: 9:00
3. alkalom: **10:00**

*Vigyázz: a 8:00-as indulás már az 1. alkalom, ezért a 3. alkalom 10:00-kor van, nem 11:00-kor!*`
},
{
  id: 'G4-M-K-31',
  slotId: 'M-K-31',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.1',
  thinkingSub: '3.1',
  title: 'Közös edzésnapok a hónapban',
  difficulty: 6,
  scenario: 'Ádám **minden 3. napon** focizik, Eszter **minden 4. napon** úszik. Egy hónap **1-jén** mindketten edzenek.',
  question: 'A hónap **1-je és 30-a között** összesen hány napon edzenek mindketten ugyanazon a napon (1-jét is beleszámítva)?',
  visual: {
    type: 'numberLine',
    min: 1,
    max: 25,
    divisions: 24,
    labelEvery: 3,
    points: [
      {
        x: 1,
        label: 'Közös'
      }
    ]
  },
  options: ['2 napon', '3 napon', '4 napon', '5 napon'],
  answer: '3 napon',
  keywords: ['közös többszörös', 'naptár', 'ismétlődés'],
  solution: `A 3 és a 4 legkisebb közös többszöröse **12**, tehát 12 naponta edzenek ugyanazon a napon.

Soroljuk fel a közös napokat 1-jétől kezdve:
- 1. nap
- 1 + 12 = **13.** nap
- 13 + 12 = **25.** nap

A következő a 37. nap lenne, az már túl van 30-án. Összesen tehát **3 napon** edzenek együtt.

*Vigyázz: ne felejtsd el beleszámolni a hónap 1. napját sem!*`
},
{
  id: 'G4-M-K-32',
  slotId: 'M-K-32',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.1',
  title: 'Duplázódó matricagyűjtemény',
  difficulty: 5,
  scenario: 'Bence matricákat gyűjt: hétfőn **5 matricát** kapott, és utána minden nap **kétszer annyit**, mint az előző napon.',
  question: 'Hány matricája lett **összesen** az első **5 nap** (hétfőtől péntekig) végére?',
  visual: {
    type: 'sequence',
    elements: ['5', '10', '20', '40', '?']
  },
  options: ['80 matrica', '125 matrica', '155 matrica', '160 matrica'],
  answer: '155 matrica',
  keywords: ['duplázás', 'összegzés', 'sorozat'],
  solution: `Írjuk fel, hány matricát kapott az egyes napokon:
- Hétfő: 5
- Kedd: 2 · 5 = 10
- Szerda: 2 · 10 = 20
- Csütörtök: 2 · 20 = 40
- Péntek: 2 · 40 = 80

Adjuk össze mind az öt napot:
5 + 10 + 20 + 40 + 80 = **155 matrica**.

*Vigyázz: a 80 csak a pénteken kapott matricák száma, a kérdés az 5 nap összesített darabszámára vonatkozik!*`
},
{
  id: 'G4-M-K-33',
  slotId: 'M-K-33',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.3',
  thinkingSub: '3.6',
  title: 'Három egymás utáni oldalszám',
  difficulty: 6,
  scenario: 'Egy mesekönyvben **három egymás utáni** oldalszám (például 7, 8, 9) összege **363**.',
  question: 'Melyik a **legnagyobb** a három oldalszám közül?',
  visual: {
    type: 'sequence',
    elements: ['?', '?', '?']
  },
  options: ['120. oldal', '121. oldal', '122. oldal', '123. oldal'],
  answer: '122. oldal',
  keywords: ['egymás utáni számok', 'osztás', 'logika'],
  solution: `Három egymás utáni szám közül a középső pontosan az összeg harmada:
363 : 3 = **121**.

Így a három oldalszám: **120**, **121** és **122**.
Ellenőrzés: 120 + 121 + 122 = 363.

A legnagyobb tehát a **122. oldal**.

*Vigyázz: a 121 a középső szám, a feladat viszont a legnagyobbat kérdezi!*`
},
{
  id: 'G4-M-K-34',
  slotId: 'M-K-34',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Találkozás a bicikliúton',
  difficulty: 6,
  scenario: 'Anna és Peti **24 km**-re laknak egymástól egy egyenes bicikliút két végén. Egyszerre elindulnak egymás felé: Anna óránként **7 km**-t, Peti óránként **5 km**-t tesz meg.',
  question: 'Hány **perc** múlva találkoznak?',
  visual: {
    type: 'figure',
    width: 10,
    height: 3,
    grid: false,
    shapes: [
      {
        kind: 'line',
        from: [1, 1.4],
        to: [9, 1.4],
        color: '#334155',
        width: 2
      },
      {
        kind: 'line',
        from: [1.5, 1.85],
        to: [3.3, 1.85],
        color: '#2563eb',
        arrow: true,
        width: 2
      },
      {
        kind: 'line',
        from: [8.5, 1.85],
        to: [6.7, 1.85],
        color: '#16a34a',
        arrow: true,
        width: 2
      },
      {
        kind: 'point',
        at: [1, 1.4],
        label: 'Anna',
        color: '#2563eb'
      },
      {
        kind: 'point',
        at: [9, 1.4],
        label: 'Peti',
        color: '#16a34a'
      },
      {
        kind: 'text',
        at: [2.4, 2.35],
        text: '7 km/óra',
        color: '#2563eb',
        size: 12
      },
      {
        kind: 'text',
        at: [7.6, 2.35],
        text: '5 km/óra',
        color: '#16a34a',
        size: 12
      },
      {
        kind: 'dim',
        from: [1, 1.4],
        to: [9, 1.4],
        text: '24 km',
        offset: -0.6
      }
    ]
  },
  options: ['60 perc', '90 perc', '120 perc', '180 perc'],
  answer: '120 perc',
  keywords: ['találkozás', 'távolság', 'időátváltás'],
  solution: `Egy óra alatt ketten együtt ennyivel kerülnek közelebb egymáshoz:
7 + 5 = **12 km**.

A 24 km-es távolságot ennyi óra alatt teszik meg együtt:
24 : 12 = **2 óra**.

Váltsuk át percekre (1 óra = 60 perc):
2 · 60 = **120 perc**.

*Vigyázz: nem csak az egyik gyerek halad, ezért a két távolságot össze kell adni!*`
},
{
  id: 'G4-M-K-35',
  slotId: 'M-K-35',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.5',
  title: 'Sütivásár — kijön a focilabda?',
  difficulty: 6,
  scenario: 'A 4.b osztály sütivásárt rendezett: **18 szelet** sütit adtak el darabonként **350 Ft**-ért, és **2 400 Ft**-ért limonádét. Az alapanyagok **3 100 Ft**-ba kerültek. A megmaradó haszonból egy **6 000 Ft**-os focilabdát szeretnének venni.',
  question: 'Melyik állítás **igaz**?',
  visual: {
    type: 'table',
    caption: 'Sütivásár elszámolása',
    headers: ['Tétel', 'Összeg'],
    rows: [
      ['Süti eladás (18 db × 350 Ft)', '?'],
      ['Limonádé eladás', '2 400 Ft'],
      ['Alapanyagok ára (kiadás)', '3 100 Ft']
    ]
  },
  options: [
    'Meg tudják venni a labdát, és 400 Ft marad.',
    'Pontosan 6 000 Ft haszon marad, így kijön a labda.',
    '400 Ft még hiányzik a labdához.',
    '1 400 Ft még hiányzik a labdához.'
  ],
  answer: '400 Ft még hiányzik a labdához.',
  keywords: ['bevétel', 'kiadás', 'állítás értékelése'],
  solution: `Számoljuk ki a süti eladásából származó bevételt:
18 · 350 = 10 · 350 + 8 · 350 = 3 500 + 2 800 = **6 300 Ft**.

Összes bevétel a limonádéval együtt:
6 300 + 2 400 = **8 700 Ft**.

Vonjuk le az alapanyagok árát:
8 700 − 3 100 = **5 600 Ft** haszon.

A 6 000 Ft-os labdához még hiányzik:
6 000 − 5 600 = **400 Ft**.

*Vigyázz: a 3 100 Ft-os kiadást le kell vonni a bevételből, különben tévesen úgy tűnne, hogy bőven kijön a labda!*`
},
{
  id: 'G4-M-K-36',
  slotId: 'M-K-36',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Kerítésépítés költsége',
  difficulty: 6,
  scenario: 'Az iskolakert téglalap alakú: **12 m** hosszú és **7 m** széles. Körbekerítik, de egy **2 m** széles kaput kihagynak. A kerítés minden **1 métere 250 Ft**-ba kerül.',
  question: 'Mennyibe kerül a kerítés összesen?',
  visual: {
    type: 'rectangle',
    widthM: 12,
    heightM: 7,
    label: 'iskolakert',
    fill: '#dcfce7',
    unit: 'm'
  },
  options: ['4 250 Ft', '8 500 Ft', '9 000 Ft', '9 500 Ft'],
  answer: '9 000 Ft',
  keywords: ['kerület', 'téglalap', 'költségszámítás'],
  solution: `Először számoljuk ki a téglalap kerületét:
12 + 7 + 12 + 7 = **38 m**.

A 2 m-es kapu helyére nem kell kerítés:
38 − 2 = **36 m**.

A kerítés teljes ára:
36 · 250 = **9 000 Ft**.
(Tipp: 4 · 250 = 1 000, és 36 = 9 · 4, ezért 9 · 1 000 = 9 000 Ft.)

*Vigyázz: a 9 500 Ft-nál lemaradt a kapu kivonása, a 4 250 Ft-nál pedig csak a kert két oldalát számoltad!*`
},
{
  id: 'G4-M-K-37',
  slotId: 'M-K-37',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.3',
  thinkingSub: '3.6',
  title: 'Négyjegyű lakatkód rejtvénye',
  difficulty: 7,
  scenario: 'Egy négyjegyű lakatkódról ennyit tudunk: az **ezrese 3**, a **százasa kétszerese az ezresének**, a **tízese 4-gyel kisebb a százasánál**, a **négy számjegy összege pedig 19**.',
  question: 'Mi a négyjegyű lakatkód?',
  visual: {
    type: 'sequence',
    elements: ['?', '?', '?', '?']
  },
  options: ['3-6-2-6', '3-6-2-8', '3-6-4-6', '3-6-8-2'],
  answer: '3-6-2-8',
  keywords: ['helyi érték', 'számjegy', 'logikai rejtvény'],
  solution: `Határozzuk meg a számjegyeket sorban:
- Ezres: **3**
- Százas: 2 · 3 = **6**
- Tízes: 6 − 4 = **2**

Az első három számjegy összege: 3 + 6 + 2 = **11**.
Mivel mind a négy számjegy összege 19, az egyes:
19 − 11 = **8**.

A lakatkód tehát **3-6-2-8**.

*Vigyázz: a tízest a százasból (6) kell kivonni, nem pedig az ezresből!*`
},
{
  id: 'G4-M-K-38',
  slotId: 'M-K-38',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.5',
  title: 'Zsebpénz — melyik ajánlat jobb?',
  difficulty: 5,
  scenario: 'Dóra kétféle zsebpénz-ajánlat közül választhat **4 hétre**. Az **A ajánlatban** hetente **850 Ft**-ot kap. A **B ajánlatban** rögtön kap **1 000 Ft**-ot, és mellé hetente **650 Ft**-ot.',
  question: 'Melyik állítás **igaz** a 4 hét végén?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'A ajánlat',
        formula: '4 hét × 850 Ft'
      },
      {
        label: 'B ajánlat',
        formula: '1 000 Ft + 4 hét × 650 Ft'
      }
    ]
  },
  options: [
    'Az A ajánlattal 200 Ft-tal többet kap.',
    'A B ajánlattal 200 Ft-tal többet kap.',
    'A B ajánlattal 800 Ft-tal többet kap.',
    'Mindkét ajánlattal pontosan ugyanannyit kap.'
  ],
  answer: 'A B ajánlattal 200 Ft-tal többet kap.',
  keywords: ['ajánlatok összehasonlítása', 'állítás értékelése'],
  solution: `Számoljuk ki mindkét ajánlat teljes összegét 4 hétre:
- A ajánlat: 4 · 850 = **3 400 Ft**
- B ajánlat: 1 000 + 4 · 650 = 1 000 + 2 600 = **3 600 Ft**

A B ajánlat 3 600 − 3 400 = **200 Ft-tal többet** ad.

*Vigyázz: a kezdő 1 000 Ft-ot csak egyszer kapja meg a B ajánlatban, nem minden héten!*`
},
{
  id: 'G4-M-K-39',
  slotId: 'M-K-39',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.1.4',
  thinkingSub: '3.2',
  title: 'Csokoládé megosztása',
  difficulty: 5,
  scenario: 'Egy tábla csokoládé **24 kockából** áll. Nóra megeszi az egész tábla **harmadát**, öccse pedig az egész tábla **negyedét**.',
  question: 'Hány kocka csokoládé **marad** meg?',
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
          [6, 4],
          [0, 4]
        ],
        fill: '#fde68a',
        stroke: '#92400e'
      }
    ]
  },
  options: ['6 kocka', '10 kocka', '12 kocka', '14 kocka'],
  answer: '10 kocka',
  keywords: ['törtrész', 'harmad', 'negyed'],
  solution: `Számoljuk ki külön-külön, ki hány kockát evett meg a 24 kockás táblából:
- Nóra (harmada): 24 : 3 = **8 kocka**
- Öccse (negyede): 24 : 4 = **6 kocka**

Együtt megettek: 8 + 6 = **14 kockát**.
Megmaradt: 24 − 14 = **10 kocka**.

*Vigyázz: a 14 az elfogyasztott kockák száma, a kérdés viszont a megmaradt csokira vonatkozik!*`
},
{
  id: 'G4-M-K-40',
  slotId: 'M-K-40',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.2',
  title: 'Almalé — nagy vagy kis doboz?',
  difficulty: 6,
  scenario: 'A kirándulásra **4 liter** almalét kell venni. A **fél literes** doboz **240 Ft**, a **2 literes** doboz **880 Ft**.',
  question: 'Mennyit spórolunk, ha **2 literes** dobozokat veszünk a fél literesek helyett?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kis doboz (fél liter)',
        formula: '240 Ft / db'
      },
      {
        label: 'Nagy doboz (2 liter)',
        formula: '880 Ft / db'
      }
    ]
  },
  options: ['80 Ft', '160 Ft', '320 Ft', '640 Ft'],
  answer: '160 Ft',
  keywords: ['egységár', 'űrtartalom', 'megtakarítás'],
  solution: `Először nézzük meg, hány doboz kell 4 literhez:
- Fél literesből 1 literhez 2 db kell, így 4 literhez 4 · 2 = **8 doboz**.
  Ára: 8 · 240 = **1 920 Ft**.
- 2 literesből 4 : 2 = **2 doboz** kell.
  Ára: 2 · 880 = **1 760 Ft**.

A megtakarítás: 1 920 − 1 760 = **160 Ft**.

*Vigyázz: a 80 Ft csak 2 liter almalénél a különbség, nekünk viszont 4 literre van szükségünk!*`
},
{
  id: 'G4-M-K-41',
  slotId: 'M-K-41',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.6',
  title: 'Gesztenyegyűjtés az erdőben',
  difficulty: 6,
  scenario: 'Réka és Márk együtt **180 darab** gesztenyét gyűjtött. Márk **kétszer annyi** gesztenyét talált, mint Réka.',
  question: 'Hány gesztenyét gyűjtött **Márk**?',
  visual: {
    type: 'table',
    caption: 'Őszi gyűjtés',
    headers: ['Gyerek', 'Gesztenyék száma'],
    rows: [
      ['Réka', '1 rész'],
      ['Márk', '2 rész (kétszer annyi)'],
      ['Összesen', '180 darab']
    ]
  },
  options: ['60 darab', '90 darab', '120 darab', '150 darab'],
  answer: '120 darab',
  keywords: ['arányos osztás', 'kétszerese', 'logika'],
  solution: `Ha Réka gyűjtése **1 rész**, akkor Márké **2 rész**.
Kettőjüké együtt 1 + 2 = **3 egyenlő rész**, ami 180 darab.

Egy rész (vagyis Réka gesztenyéi):
180 : 3 = **60 darab**.

Márk kétszer annyit gyűjtött:
2 · 60 = **120 darab**.

*Vigyázz: a 60 darab Réka mennyisége, a 90 darab pedig akkor lenne igaz, ha egyenlően gyűjtöttek volna!*`
},
{
  id: 'G4-M-K-42',
  slotId: 'M-K-42',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.2',
  title: 'Kisbuszok az osztálykirándulásra',
  difficulty: 5,
  scenario: 'Az osztálykirándulásra a 4.a-ból **26 gyerek**, a 4.b-ből **24 gyerek** és **4 tanár** utazik. Egy kisbuszban legfeljebb **16 utas** fér el.',
  question: 'Legalább hány kisbuszt kell bérelni, és hány **üres hely** marad összesen?',
  visual: {
    type: 'table',
    caption: 'Kirándulás résztvevői',
    headers: ['Csoport', 'Létszám'],
    rows: [
      ['4.a osztály', '26 fő'],
      ['4.b osztály', '24 fő'],
      ['Kísérő tanárok', '4 fő']
    ]
  },
  options: [
    '3 kisbusz, 6 üres hely',
    '4 kisbusz, 6 üres hely',
    '4 kisbusz, 10 üres hely',
    '4 kisbusz, 14 üres hely'
  ],
  answer: '4 kisbusz, 10 üres hely',
  keywords: ['maradékos osztás', 'felfelé kerekítés', 'kirándulás'],
  solution: `Összes utas száma:
26 + 24 + 4 = **54 fő**.

Osszuk el 16-tal:
3 · 16 = 48, és 54 − 48 = 6 fő marad.
Mivel a maradék 6 utasnak is kell busz, legalább **4 kisbuszt** kell bérelni.

A 4 kisbuszban összesen 4 · 16 = **64 hely** van, így ennyi hely marad üresen:
64 − 54 = **10 üres hely**.

*Vigyázz: a 6 a maradék utasok száma az utolsó buszban, nem az üres helyeké!*`
},
{
  id: 'G4-M-K-43',
  slotId: 'M-K-43',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.4',
  thinkingSub: '3.2',
  title: 'Délutáni programtervezés',
  difficulty: 4,
  scenario: 'Barnabás **14:15-kor** indul el otthonról. A séta a zeneteremig **20 perc**, a zongoraóra **45 perc**, utána **15 percet** sétál a könyvtárba, ahol **35 percet** olvas.',
  question: 'Hány órakor lép ki a könyvtárból?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Indulás otthonról',
        h: 14,
        m: 15
      }
    ]
  },
  options: ['15:50-kor', '16:00-kor', '16:10-kor', '16:20-kor'],
  answer: '16:10-kor',
  keywords: ['időszámítás', 'menetrend', 'óra'],
  solution: `Adjuk össze az összes időtartamot:
20 + 45 + 15 + 35 = **115 perc**.

Váltsuk át órára és percre (1 óra = 60 perc):
115 perc = **1 óra 55 perc**.

Adjuk hozzá a 14:15-höz:
- 14:15 + 1 óra = 15:15
- 15:15 + 45 perc = 16:00
- 16:00 + 10 perc = **16:10**

*Vigyázz: egy óra 60 perc, nem 100 perc — ezért 15:15 + 55 perc nem 15:70, hanem 16:10!*`
},
{
  id: 'G4-M-K-44',
  slotId: 'M-K-44',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.2',
  title: 'Közös zászlószínezés',
  difficulty: 6,
  scenario: 'Az iskolai díszítéshez **50 papírzászlót** kell kiszínezni. Sára **10 perc alatt 6 zászlót**, Marci **10 perc alatt 4 zászlót** tud kiszínezni. Egyszerre kezdenek dolgozni.',
  question: 'Hány perc alatt színezik ki együtt mind az 50 zászlót?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Sára',
        formula: '6 zászló / 10 perc'
      },
      {
        label: 'Marci',
        formula: '4 zászló / 10 perc'
      }
    ]
  },
  options: ['25 perc', '40 perc', '50 perc', '60 perc'],
  answer: '50 perc',
  keywords: ['közös munka', 'arány', 'idő'],
  solution: `Számoljuk ki, hány zászlót színeznek ki együtt 10 perc alatt:
6 + 4 = **10 zászló**.

Az 50 zászlóhoz ennyiszer 10 percre van szükség:
50 : 10 = **5 alkalom**, vagyis 5 · 10 = **50 perc**.

*Vigyázz: nem szabad összeadni a két gyerek külön idejét, mert együtt gyorsabban végeznek!*`
},
{
  id: 'G4-M-K-45',
  slotId: 'M-K-45',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.4.2',
  thinkingSub: '3.5',
  title: 'Muffinok dobozolása — melyik hamis?',
  difficulty: 6,
  scenario: 'Anya **60 muffint** sütött, és egyforma dobozokba akarja csomagolni őket úgy, hogy **ne maradjon ki** egyetlen muffin sem.',
  question: 'Melyik állítás **hamis**?',
  visual: {
    type: 'table',
    caption: 'Elérhető dobozméretek',
    headers: ['Doboz típusa', 'Befogadóképesség'],
    rows: [
      ['Kis doboz', '4 db'],
      ['Ötös doboz', '5 db'],
      ['Hatos doboz', '6 db'],
      ['Nyolcas doboz', '8 db']
    ]
  },
  options: [
    '4-es dobozokba maradék nélkül el tudja rakni, 15 doboz kell.',
    '5-ös dobozokba maradék nélkül el tudja rakni, 12 doboz kell.',
    '6-os dobozokba maradék nélkül el tudja rakni, 10 doboz kell.',
    '8-as dobozokba maradék nélkül el tudja rakni, 8 doboz kell.'
  ],
  answer: '8-as dobozokba maradék nélkül el tudja rakni, 8 doboz kell.',
  keywords: ['oszthatóság', 'maradék', 'állítás értékelése'],
  solution: `Ellenőrizzük a szorzatokat:
- 15 · 4 = **60** (igaz, nincs maradék)
- 12 · 5 = **60** (igaz, nincs maradék)
- 10 · 6 = **60** (igaz, nincs maradék)
- 8 · 8 = **64**, nem 60! (60 : 8 = 7, maradék **4** muffin.)

Tehát a 8-as dobozokról szóló állítás **hamis**.

*Vigyázz: a kérdés a HAMIS állítást keresi, nem az igazat!*`
},
{
  id: 'G4-M-K-46',
  slotId: 'M-K-46',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.1',
  thinkingSub: '3.2',
  title: 'Könyvtári késedelmi díj',
  difficulty: 5,
  scenario: 'Soma **2 mesekönyvet** és **1 lexikont** felejtett el időben visszavinni a könyvtárba. Mindegyikkel **5 napot** késett. Egy **1 000 Ft**-os bankjeggyel fizet.',
  question: 'Mennyi visszajárót kap Soma?',
  visual: {
    type: 'table',
    caption: 'Könyvtári késedelmi díjak',
    headers: ['Könyv típusa', 'Díj / nap'],
    rows: [
      ['Mesekönyv', '40 Ft'],
      ['Képregény', '60 Ft'],
      ['Lexikon', '90 Ft']
    ]
  },
  options: ['150 Ft', '250 Ft', '350 Ft', '850 Ft'],
  answer: '150 Ft',
  keywords: ['táblázat', 'költségszámítás', 'visszajáró'],
  solution: `Számoljuk ki, mennyi a napi késedelmi díj a 3 könyvre együtt:
2 · 40 + 90 = 80 + 90 = **170 Ft** naponta.

5 napra összesen:
5 · 170 = **850 Ft**.

Az 1 000 Ft-osból kapott visszajáró:
1 000 − 850 = **150 Ft**.

*Vigyázz: a 850 Ft a fizetendő díj, a 350 Ft-nál pedig csak 1 mesekönyvvel számoltál 2 helyett!*`
},
{
  id: 'G4-M-K-47',
  slotId: 'M-K-47',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.5',
  thinkingSub: '3.2',
  title: 'Padlószőnyeg az L-alakú szobába',
  difficulty: 7,
  scenario: 'A játszószoba L-alakú (lásd az ábrát). A teljes padlót szőnyeggel borítják be, amelynek **1 m²-e 300 Ft**-ba kerül.',
  question: 'Mennyibe kerül a padlószőnyeg az egész szobába?',
  visual: {
    type: 'polygonL',
    outer: {
      w: 6,
      h: 5
    },
    cut: {
      w: 2,
      h: 2
    },
    unit: 'm'
  },
  options: ['6 600 Ft', '7 200 Ft', '7 800 Ft', '9 000 Ft'],
  answer: '7 800 Ft',
  keywords: ['terület', 'L-alak', 'költségszámítás'],
  solution: `Számoljuk ki az L-alakú szoba területét úgy, hogy a nagy téglalapból kivonjuk a hiányzó sarkot:
- Nagy téglalap: 6 · 5 = **30 m²**
- Hiányzó sarok: 2 · 2 = **4 m²**
- A szoba területe: 30 − 4 = **26 m²**

A szőnyeg teljes ára:
26 · 300 = **7 800 Ft**.

*Vigyázz: a 9 000 Ft a teljes 30 m² ára (a kivágott sarok nélkül), a 6 600 Ft pedig a kerületből számolt téves ár!*`
},
{
  id: 'G4-M-K-48',
  slotId: 'M-K-48',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.1',
  thinkingSub: '3.2',
  title: 'Narancsok a konyhai mérlegen',
  difficulty: 5,
  scenario: 'Az üres gyümölcsöstál tömege **250 g**. Miután belekerült **3 egyforma** narancs, a mérleg **850 g**-ot mutat.',
  question: 'Hány grammot mutatna a mérleg, ha az üres tálba **5 ilyen** narancsot tennénk?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1000,
    step: 100,
    value: 850,
    unit: 'g',
    label: 'Tál + 3 egyforma narancs'
  },
  options: ['1 000 g', '1 150 g', '1 250 g', '1 450 g'],
  answer: '1 250 g',
  keywords: ['tömeg', 'skála', 'egységre való következtetés'],
  solution: `Először vonjuk le az üres tál tömegét, hogy megkapjuk a 3 narancs tömegét:
850 − 250 = **600 g**.

Egy narancs tömege:
600 : 3 = **200 g**.

5 narancs tömege:
5 · 200 = **1 000 g**.

A mérleg a tál tömegét is méri, ezért összesen:
1 000 + 250 = **1 250 g**.

*Vigyázz: az 1 000 g csak az 5 narancs tömege — ne felejtsd el hozzáadni a 250 g-os tálat!*`
},
{
  id: 'G4-M-K-49',
  slotId: 'M-K-49',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.2.3',
  thinkingSub: '3.6',
  title: 'Lombseprés — többen gyorsabban',
  difficulty: 7,
  scenario: '**2 gyerek** egyforma tempóban **2 óra** (120 perc) alatt szedi össze a lehullott faleveleket az udvaron.',
  question: 'Hány perc alatt végeznének ugyanezzel a munkával **6-an**, ha mindenki ugyanolyan gyorsan dolgozik?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '2 gyerek',
        formula: '120 perc'
      },
      {
        label: '6 gyerek',
        formula: '? perc'
      }
    ]
  },
  options: ['20 perc', '40 perc', '60 perc', '360 perc'],
  answer: '40 perc',
  keywords: ['fordított arány', 'munkaidő', 'osztás'],
  solution: `6 gyerek pontosan **3-szor annyi**, mint 2 gyerek (6 : 2 = 3).

Mivel 3-szor többen dolgoznak ugyanazon a munkán, **3-szor gyorsabban**, vagyis harmadannyi idő alatt végeznek:
120 : 3 = **40 perc**.

*Vigyázz: több ember kevesebb idő alatt végez! Ne szorozz 3-mal (360 perc), és ne 6-tal oszd el a 120-at (20 perc), hanem 3-mal!*`
},
{
  id: 'G4-M-K-50',
  slotId: 'M-K-50',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'K',
  contentSub: '1.3.2',
  thinkingSub: '3.4',
  title: 'Könyvolvasási terv',
  difficulty: 6,
  scenario: 'Zsófi egy **150 oldalas** könyvet olvas. A diagram mutatja, hány oldalt olvasott el hétfőtől csütörtökig. A maradék oldalakat **pénteken és szombaton egyenlően** elosztva akarja elolvasni.',
  question: 'Hány oldalt kell elolvasnia **pénteken**?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Hétfő',
        value: 24,
        color: '#2563eb'
      },
      {
        label: 'Kedd',
        value: 18,
        color: '#2563eb'
      },
      {
        label: 'Szerda',
        value: 30,
        color: '#2563eb'
      },
      {
        label: 'Csütörtök',
        value: 22,
        color: '#2563eb'
      }
    ],
    xLabel: 'Nap',
    yLabel: 'Oldalak száma',
    yMax: 35
  },
  options: ['24 oldal', '28 oldal', '47 oldal', '56 oldal'],
  answer: '28 oldal',
  keywords: ['oszlopdiagram', 'összeadás', 'felezés'],
  solution: `Adjuk össze a hétfőtől csütörtökig elolvasott oldalakat:
24 + 18 + 30 + 22 = **94 oldal**.

Ennyi oldal maradt még hátra a 150-ből:
150 − 94 = **56 oldal**.

Mivel két napra egyenlően osztja el:
56 : 2 = **28 oldal** jut péntekre (és 28 oldal szombatra).

*Vigyázz: az 56 oldal a két napra maradó összes oldal, ezt még felezni kell!*`
},
{
  id: 'G4-M-T-01',
  slotId: 'M-T-01',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.5',
  title: 'Konyhai mérleg és a cukor',
  difficulty: 2,
  scenario: 'Bori palacsintához mér ki cukrot a konyhai mérlegen. A skála 0-tól 1000 grammig mutat.',
  question: 'Hány gramm cukor hiányzik még ahhoz, hogy pontosan **1 kilogramm** legyen a tálban?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1000,
    step: 100,
    unit: 'g',
    value: 750,
    label: 'Mérleg kijelzése'
  },
  options: ['150 g', '250 g', '350 g', '750 g'],
  answer: '250 g',
  keywords: ['skála', 'mérleg', 'kilogramm', 'gramm'],
  solution: `A mérleg **750 g**-ot mutat, és **1 kg = 1000 g**.

1000 − 750 = **250 g** hiányzik még.`
},
{
  id: 'G4-M-T-02',
  slotId: 'M-T-02',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.1',
  thinkingSub: '1.2',
  title: 'Számegyenes 0-tól 100-ig',
  difficulty: 2,
  scenario: 'A számegyenesen 0 és 100 között **10 egyenlő részre** osztottuk a szakaszt.',
  question: 'Melyik betű jelöli a **70**-et?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 100,
    divisions: 10,
    labelEvery: 5,
    points: [
      {
        x: 30,
        label: 'A'
      },
      {
        x: 60,
        label: 'B'
      },
      {
        x: 70,
        label: 'C'
      },
      {
        x: 80,
        label: 'D'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['számegyenes', 'beosztás', 'tízesek'],
  solution: `100-at 10 egyenlő részre osztva egy beosztás 100 : 10 = **10** egységet ér.

Az 50 után két beosztással (50 + 20 = 70) áll a **C** pont.`
},
{
  id: 'G4-M-T-03',
  slotId: 'M-T-03',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Vásárlás a pékségben',
  difficulty: 2,
  scenario: 'Máté reggelit vett a pékségben. A táblázat mutatja, mennyibe kerültek az ételek.',
  question: 'Mennyit fizetett Máté **összesen**?',
  visual: {
    type: 'table',
    caption: 'Pékségi vásárlás',
    headers: ['Termék', 'Ár'],
    rows: [
      ['Kakaós csiga', '320 Ft'],
      ['Kifli (2 db)', '160 Ft'],
      ['Almalé', '290 Ft']
    ]
  },
  options: ['670 Ft', '750 Ft', '770 Ft', '810 Ft'],
  answer: '770 Ft',
  keywords: ['összeadás', 'vásárlás', 'forint'],
  solution: `Adjuk össze a három árat:

- 320 + 160 = **480 Ft**
- 480 + 290 = **770 Ft**

Máté összesen **770 Ft**-ot fizetett.`
},
{
  id: 'G4-M-T-04',
  slotId: 'M-T-04',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Hosszúságok átváltása',
  difficulty: 2,
  scenario: 'Zoli négy hosszúságot próbált átváltani a füzetében.',
  question: 'Melyik átváltás **IGAZ**?',
  visual: {
    type: 'table',
    caption: 'Zoli jegyzetei',
    headers: ['Jel', 'Átváltás'],
    rows: [
      ['A', '2 m = 20 cm'],
      ['B', '3 dm = 30 cm'],
      ['C', '4 cm = 400 mm'],
      ['D', '1 km = 100 m']
    ]
  },
  options: ['2 m = 20 cm', '3 dm = 30 cm', '4 cm = 400 mm', '1 km = 100 m'],
  answer: '3 dm = 30 cm',
  keywords: ['mértékegység-átváltás', 'hosszúság', 'deciméter'],
  solution: `1 dm = 10 cm, ezért **3 dm = 3 · 10 = 30 cm** — ez igaz!

*A többi hibás: 2 m = 200 cm, 4 cm = 40 mm, 1 km = 1000 m.*`
},
{
  id: 'G4-M-T-05',
  slotId: 'M-T-05',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Kirándulóvonat menetideje',
  difficulty: 3,
  scenario: 'Az osztálykiránduláson a vonat **8:30**-kor indult és **10:15**-kor érkezett meg.',
  question: 'Mennyi ideig tartott a vonatút?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Indulás',
        h: 8,
        m: 30
      },
      {
        label: 'Érkezés',
        h: 10,
        m: 15
      }
    ]
  },
  options: ['1 óra 15 perc', '1 óra 45 perc', '2 óra 15 perc', '2 óra 45 perc'],
  answer: '1 óra 45 perc',
  keywords: ['időszámítás', 'menetidő', 'óra'],
  solution: `Számoljunk lépésenként:

- 8:30-tól 9:30-ig: **1 óra**
- 9:30-tól 10:00-ig: **30 perc**
- 10:00-tól 10:15-ig: **15 perc**

Összesen **1 óra 45 perc** telt el.`
},
{
  id: 'G4-M-T-06',
  slotId: 'M-T-06',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.6',
  title: 'Tavaszi hőmérő',
  difficulty: 2,
  scenario: 'Tavaszi reggelen Eszter megnézte a kertben lévő hőmérőt. A skála **0 °C-tól 20 °C-ig** tart, minden osztás 1 fokot jelent.',
  question: 'Hány Celsius-fokot mutat a **H** jelű pont?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 20,
    divisions: 20,
    labelEvery: 5,
    points: [
      {
        x: 14,
        label: 'H'
      }
    ]
  },
  options: ['12 °C', '13 °C', '14 °C', '16 °C'],
  answer: '14 °C',
  keywords: ['hőmérő', 'skála', 'leolvasás'],
  solution: `A 15-ös jelölés előtt pontosan egy osztással áll a **H** pont.

15 − 1 = **14 °C**.`
},
{
  id: 'G4-M-T-07',
  slotId: 'M-T-07',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.1',
  title: 'Helyi érték a négyjegyű számban',
  difficulty: 1,
  scenario: 'Az **5482** számot helyiérték-táblázatba írtuk.',
  question: 'Melyik számjegy áll a **százasok** helyén?',
  visual: {
    type: 'table',
    caption: 'Helyiérték-táblázat',
    headers: ['Ezresek (E)', 'Százasok (Sz)', 'Tízesek (T)', 'Egyesek (e)'],
    rows: [
      ['5', '4', '8', '2']
    ]
  },
  options: ['2', '4', '5', '8'],
  answer: '4',
  keywords: ['helyi érték', 'százas', 'négyjegyű szám'],
  solution: `A táblázat második oszlopa a százasok helye (Sz), ott a **4**-es számjegy áll.

5482 = 5 · 1000 + **4** · 100 + 8 · 10 + 2.`
},
{
  id: 'G4-M-T-08',
  slotId: 'M-T-08',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.4',
  thinkingSub: '1.2',
  title: 'Születésnapi pizza',
  difficulty: 2,
  scenario: 'Egy kerek pizzát **8 egyenlő** szeletre vágtak. A képen a sárga szeletek maradtak még a tányéron.',
  question: 'A pizza mekkora része maradt meg?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'circle',
        c: [3, 3],
        r: 2.4,
        fill: '#f8fafc',
        stroke: '#334155'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.4,
        start: 0,
        end: 45,
        fill: '#fbbf24',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.4,
        start: 45,
        end: 90,
        fill: '#fbbf24',
        stroke: '#92400e'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.4,
        start: 90,
        end: 135,
        fill: '#fbbf24',
        stroke: '#92400e'
      },
      {
        kind: 'line',
        from: [0.6, 3],
        to: [5.4, 3],
        color: '#64748b'
      },
      {
        kind: 'line',
        from: [3, 0.6],
        to: [3, 5.4],
        color: '#64748b'
      },
      {
        kind: 'line',
        from: [1.3, 1.3],
        to: [4.7, 4.7],
        color: '#64748b'
      },
      {
        kind: 'line',
        from: [1.3, 4.7],
        to: [4.7, 1.3],
        color: '#64748b'
      }
    ]
  },
  options: ['két nyolcad', 'három nyolcad', 'öt nyolcad', 'három negyed'],
  answer: 'három nyolcad',
  keywords: ['tört', 'nyolcad', 'ábra'],
  solution: `Az egész pizza **8 egyenlő** szeletből áll, ebből **3 szelet** sárga.

Ez a pizza **három nyolcad** része.`
},
{
  id: 'G4-M-T-09',
  slotId: 'M-T-09',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Osztályterem kerülete',
  difficulty: 2,
  scenario: 'Egy téglalap alakú osztályterem **9 m** hosszú és **6 m** széles.',
  question: 'Mekkora az osztályterem **kerülete**?',
  visual: {
    type: 'rectangle',
    widthM: 9,
    heightM: 6,
    label: 'osztályterem',
    fill: '#e0f2fe',
    unit: 'm'
  },
  options: ['15 m', '24 m', '30 m', '54 m'],
  answer: '30 m',
  keywords: ['kerület', 'téglalap'],
  solution: `A téglalap szemközti oldalai egyenlők, ezért mind a négy oldalt összeadjuk:

9 + 6 + 9 + 6 = **30 m**.

*Az 54 m² a terület lenne (9 · 6), nem a kerület.*`
},
{
  id: 'G4-M-T-10',
  slotId: 'M-T-10',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.2',
  thinkingSub: '1.2',
  title: 'Melyik állat a legnehezebb?',
  difficulty: 4,
  scenario: 'A vadasparkban megmérték négy kölyökállat tömegét, de különböző mértékegységekben jegyezték fel.',
  question: 'Melyik állat a **legnehezebb**?',
  visual: {
    type: 'table',
    caption: 'Állatok tömege',
    headers: ['Állat', 'Tömeg'],
    rows: [
      ['Róka', '4 kg 20 dkg'],
      ['Borz', '450 dkg'],
      ['Hód', '4100 g'],
      ['Vidra', '3 kg 900 g']
    ]
  },
  options: ['Róka', 'Borz', 'Hód', 'Vidra'],
  answer: 'Borz',
  keywords: ['összehasonlítás', 'tömeg', 'átváltás'],
  solution: `Váltsuk át mindet grammba (1 kg = 1000 g, 1 dkg = 10 g):

- Róka: 4000 + 200 = **4200 g**
- Borz: 450 · 10 = **4500 g**
- Hód: **4100 g**
- Vidra: 3000 + 900 = **3900 g**

A legnagyobb a 4500 g, tehát a **Borz** a legnehezebb.`
},
{
  id: 'G4-M-T-11',
  slotId: 'M-T-11',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Kerékpártúra méterben',
  difficulty: 2,
  scenario: 'A hétvégi családi kerékpártúra **4 km 250 m** hosszú.',
  question: 'Hány **méter** ez összesen?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Túra hossza',
        formula: '4 km és 250 m',
        result: '? m'
      }
    ]
  },
  options: ['425 m', '4025 m', '4250 m', '4520 m'],
  answer: '4250 m',
  keywords: ['kilométer', 'méter', 'átváltás'],
  solution: `1 km = 1000 m, ezért 4 km = 4 · 1000 = **4000 m**.

4000 + 250 = **4250 m**.`
},
{
  id: 'G4-M-T-12',
  slotId: 'M-T-12',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.1',
  title: 'Egyforma gyümölcscsomagok',
  difficulty: 4,
  scenario: 'Noémi **12** almát és **18** körtét szeretne egyforma csomagokba tenni úgy, hogy egyik gyümölcsből se maradjon ki egyetlen darab sem.',
  question: 'Az alábbiak közül **hány** egyforma csomagot tud készíteni?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Alma',
        count: 12,
        unit: 'db',
        color: '#fee2e2'
      },
      {
        label: 'Körte',
        count: 18,
        unit: 'db',
        color: '#fef9c3'
      }
    ]
  },
  options: ['4 csomagot', '5 csomagot', '6 csomagot', '8 csomagot'],
  answer: '6 csomagot',
  keywords: ['közös osztó', 'osztás', 'csomagolás'],
  solution: `Olyan számot keresünk, amellyel a 12 is és a 18 is maradék nélkül osztható:

- 12 : 6 = 2 alma minden csomagba
- 18 : 6 = 3 körte minden csomagba

Tehát **6 csomagot** tud készíteni (a 4, az 5 és a 8 nem osztója mindkét számnak).`
},
{
  id: 'G4-M-T-13',
  slotId: 'M-T-13',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.2',
  thinkingSub: '1.2',
  title: 'Pontszámok 300 és 400 között',
  difficulty: 2,
  scenario: 'Egy társasjátékban **300 és 400 pont közötti** eredményért jár ezüstérem.',
  question: 'Melyik pontszám ér ezüstérmet?',
  visual: {
    type: 'numberLine',
    min: 200,
    max: 500,
    divisions: 3,
    labelEvery: 1,
    points: [
      {
        x: 350,
        label: 'Ezüst'
      }
    ]
  },
  options: ['298 pont', '345 pont', '402 pont', '435 pont'],
  answer: '345 pont',
  keywords: ['intervallum', 'számegyenes', 'összehasonlítás'],
  solution: `A 300-nál nagyobb és 400-nál kisebb számot keressük.

300 < **345** < 400, tehát a **345 pont** ér ezüstérmet.`
},
{
  id: 'G4-M-T-14',
  slotId: 'M-T-14',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Bábszínház vége',
  difficulty: 2,
  scenario: 'A bábszínházi előadás **15:20**-kor kezdődik, és **1 óra 25 percig** tart.',
  question: 'Hány órakor ér véget az előadás?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Kezdés',
        h: 15,
        m: 20
      }
    ]
  },
  options: ['16:35', '16:45', '16:55', '17:45'],
  answer: '16:45',
  keywords: ['időszámítás', 'óra', 'perc'],
  solution: `Adjunk hozzá előbb 1 órát, majd 25 percet:

- 15:20 + 1 óra = **16:20**
- 16:20 + 25 perc = **16:45**

Az előadás **16:45**-kor ér véget.`
},
{
  id: 'G4-M-T-15',
  slotId: 'M-T-15',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Zárójeles számolás',
  difficulty: 3,
  scenario: 'Dóra egy zárójeles műveletsort írt fel a táblára.',
  question: 'Mennyi a műveletsor eredménye?',
  visual: {
    type: 'formula',
    formula: '20 + 4 · (9 − 3)'
  },
  options: ['38', '44', '53', '56'],
  answer: '44',
  keywords: ['műveleti sorrend', 'zárójel', 'szorzás'],
  solution: `Először a zárójelben lévő kivonást végezzük el, utána a szorzást, végül az összeadást:

1. 9 − 3 = **6**
2. 4 · 6 = **24**
3. 20 + 24 = **44**`
},
{
  id: 'G4-M-T-16',
  slotId: 'M-T-16',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.5',
  title: 'Eper dekagrammban',
  difficulty: 2,
  scenario: 'Anya epret mért le a konyhai mérlegen, amely grammban mutatja a tömeget.',
  question: 'Hány **dekagramm (dkg)** eper van a mérlegen?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1000,
    step: 100,
    unit: 'g',
    value: 600,
    label: 'Eper tömege'
  },
  options: ['6 dkg', '60 dkg', '600 dkg', '6000 dkg'],
  answer: '60 dkg',
  keywords: ['skála', 'gramm', 'dekagramm'],
  solution: `A mérleg **600 g**-ot mutat.

1 dkg = 10 g, ezért 600 : 10 = **60 dkg**.`
},
{
  id: 'G4-M-T-17',
  slotId: 'M-T-17',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.5',
  title: 'Tej a mérőpohárban',
  difficulty: 2,
  scenario: 'A mérőpohárban lévő tej mennyiségét a skála milliliterben mutatja. Egy bögrébe **200 ml** tej fér.',
  question: 'Hány bögrét lehet teleönteni a mérőpohárban lévő tejjel?',
  visual: {
    type: 'scale',
    min: 0,
    max: 1000,
    step: 100,
    unit: 'ml',
    value: 800,
    label: 'Mérőpohár'
  },
  options: ['2 bögrét', '3 bögrét', '4 bögrét', '5 bögrét'],
  answer: '4 bögrét',
  keywords: ['űrtartalom', 'skála', 'osztás'],
  solution: `A mérőpohárban **800 ml** tej van.

800 : 200 = **4 bögrét** lehet teleönteni.`
},
{
  id: 'G4-M-T-18',
  slotId: 'M-T-18',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.4',
  title: 'Hiányzó szám a felbontásban',
  difficulty: 2,
  scenario: 'Ádám helyi értékek szerint bontotta fel a **4638** számot, de egy szám kimaradt.',
  question: 'Melyik szám hiányzik a négyzet helyéről?',
  visual: {
    type: 'formula',
    formula: '4000 + □ + 30 + 8 = 4638'
  },
  options: ['a 6', 'a 60', 'a 600', 'a 6000'],
  answer: 'a 600',
  keywords: ['számfelbontás', 'helyi érték'],
  solution: `A 4638-ban a 6-os a százasok helyén áll, tehát **600**-at ér:

4000 + **600** + 30 + 8 = 4638.`
},
{
  id: 'G4-M-T-19',
  slotId: 'M-T-19',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Kerekítés százasra',
  difficulty: 1,
  scenario: 'Az iskolai könyvtár polcain **2374** mesekönyv sorakozik.',
  question: 'Mennyi a **2374** százasokra kerekítve?',
  visual: {
    type: 'numberLine',
    min: 2300,
    max: 2400,
    divisions: 10,
    labelEvery: 5,
    points: [
      {
        x: 2374,
        label: '2374'
      }
    ]
  },
  options: ['2300 db', '2370 db', '2380 db', '2400 db'],
  answer: '2400 db',
  keywords: ['kerekítés', 'százasok', 'számegyenes'],
  solution: `Százasokra kerekítésnél a tízesek helyén álló számjegyet nézzük: ez a **7**.

Mivel 7 ≥ 5, felfelé kerekítünk: **2400 db**. (A számegyenesen is a 2400-hoz van közelebb.)`
},
{
  id: 'G4-M-T-20',
  slotId: 'M-T-20',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.1',
  thinkingSub: '1.2',
  title: 'Számegyenes 1000-ig',
  difficulty: 3,
  scenario: 'A számegyenesen 0 és 1000 között **5 egyenlő részre** osztottuk a szakaszt.',
  question: 'Melyik pont jelöli a **600**-at?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 1000,
    divisions: 5,
    labelEvery: 5,
    points: [
      {
        x: 200,
        label: 'A'
      },
      {
        x: 400,
        label: 'B'
      },
      {
        x: 600,
        label: 'C'
      },
      {
        x: 800,
        label: 'D'
      }
    ]
  },
  options: ['A', 'B', 'C', 'D'],
  answer: 'C',
  keywords: ['számegyenes', 'ezres számkör', 'beosztás'],
  solution: `Egy beosztás értéke: 1000 : 5 = **200**.

A pontok sorban: A = 200, B = 400, **C = 600**, D = 800.`
},
{
  id: 'G4-M-T-21',
  slotId: 'M-T-21',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.3',
  thinkingSub: '1.4',
  title: 'Limonádé kancsóban',
  difficulty: 3,
  scenario: 'Egy kancsó limonádéhoz **3 citrom** és **2 kanál méz** kell. Lili **4 kancsó** limonádét készít a vendégeknek.',
  question: 'Hány **citromra** lesz szüksége?',
  visual: {
    type: 'recipe',
    servingsOriginal: 1,
    servingsTarget: 4,
    ingredients: [
      {
        name: 'Citrom',
        amount: 3,
        unit: 'db'
      },
      {
        name: 'Méz',
        amount: 2,
        unit: 'kanál'
      },
      {
        name: 'Víz',
        amount: 1,
        unit: 'liter'
      }
    ],
    highlight: 'Citrom'
  },
  options: ['7 db', '8 db', '12 db', '15 db'],
  answer: '12 db',
  keywords: ['arány', 'szorzás', 'recept'],
  solution: `1 kancsóhoz 3 citrom kell, ezért 4 kancsóhoz négyszer annyi:

4 · 3 = **12 db** citrom.`
},
{
  id: 'G4-M-T-22',
  slotId: 'M-T-22',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.2',
  thinkingSub: '1.6',
  title: 'Könyvtári kölcsönzések',
  difficulty: 1,
  scenario: 'Az oszlopdiagram azt mutatja, hány mesekönyvet kölcsönöztek ki a gyerekek a hét napjain.',
  question: 'Melyik napon kölcsönözték ki **a legtöbb** könyvet?',
  visual: {
    type: 'barChart',
    xLabel: 'Nap',
    yLabel: 'Könyvek (db)',
    yMax: 30,
    bars: [
      {
        label: 'Hétfő',
        value: 14
      },
      {
        label: 'Kedd',
        value: 22
      },
      {
        label: 'Szerda',
        value: 18
      },
      {
        label: 'Csütörtök',
        value: 27
      },
      {
        label: 'Péntek',
        value: 20
      }
    ]
  },
  options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
  answer: 'Csütörtök',
  keywords: ['oszlopdiagram', 'leolvasás', 'legnagyobb'],
  solution: 'A legmagasabb oszlop a **Csütörtök** (27 könyv), tehát azon a napon kölcsönözték ki a legtöbbet.'
},
{
  id: 'G4-M-T-23',
  slotId: 'M-T-23',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.4',
  title: 'Matricaosztás maradékkal',
  difficulty: 3,
  scenario: 'Bence **38** matricát oszt szét egyenlően **5** barátja között. Mindenki a lehető legtöbbet kapja.',
  question: 'Hány matrica **marad** ki a szétosztás után?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Matricák',
        count: 38,
        unit: 'db',
        color: '#dbeafe'
      },
      {
        label: 'Barátok',
        count: 5,
        unit: 'fő',
        color: '#dcfce7'
      }
    ]
  },
  options: ['2 db', '3 db', '4 db', '7 db'],
  answer: '3 db',
  keywords: ['maradékos osztás', 'maradék'],
  solution: `Minden barát **7** matricát kap, mert 5 · 7 = **35**.

A maradék: 38 − 35 = **3 db** matrica.`
},
{
  id: 'G4-M-T-24',
  slotId: 'M-T-24',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Vásárlás a papírboltban',
  difficulty: 2,
  scenario: 'Léna füzetet, tollat és radírt vett a papírboltban. Nézd meg a blokkot!',
  question: 'Mennyit fizetett Léna **összesen**?',
  visual: {
    type: 'table',
    caption: 'Papírbolti blokk',
    headers: ['Áru', 'Ár'],
    rows: [
      ['Vonalas füzet', '450 Ft'],
      ['Kék toll', '280 Ft'],
      ['Radír', '190 Ft']
    ]
  },
  options: ['820 Ft', '910 Ft', '920 Ft', '940 Ft'],
  answer: '920 Ft',
  keywords: ['összeadás', 'blokk', 'vásárlás'],
  solution: `Adjuk össze a három tételt:

- 450 + 280 = **730 Ft**
- 730 + 190 = **920 Ft**

Léna összesen **920 Ft**-ot fizetett.`
},
{
  id: 'G4-M-T-25',
  slotId: 'M-T-25',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.4',
  thinkingSub: '1.2',
  title: 'Csokoládé negyede',
  difficulty: 4,
  scenario: 'Egy tábla csokoládét **12 egyenlő** kockára törtek. Kristóf megette a tábla **egynegyed** részét (a zöldre színezett részt).',
  question: 'Hány kocka csokoládét evett meg Kristóf?',
  visual: {
    type: 'grid',
    w: 4,
    h: 3,
    shadedCells: [
      [0, 0],
      [0, 1],
      [0, 2]
    ]
  },
  options: ['2 kockát', '3 kockát', '4 kockát', '6 kockát'],
  answer: '3 kockát',
  keywords: ['negyed', 'tört', 'osztás'],
  solution: `A 12 kocka egynegyed részét úgy kapjuk meg, hogy elosztjuk 4-gyel:

12 : 4 = **3 kocka**. (Az ábrán is 3 zöld kocka látható.)`
},
{
  id: 'G4-M-T-26',
  slotId: 'M-T-26',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.4',
  thinkingSub: '1.2',
  title: 'A csokoládé része',
  difficulty: 2,
  scenario: 'Beni egy **8 egyenlő kockából** álló csokoládéból megevett **2 kockát**. Az ábrán kék szín jelöli a megevett részt.',
  question: 'A csokoládé mekkora részét ette meg Beni?',
  visual: {
    type: 'figure',
    width: 6,
    height: 4,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [2, 1],
          [2, 2],
          [1, 2]
        ],
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [1, 2],
          [2, 2],
          [2, 3],
          [1, 3]
        ],
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'polygon',
        points: [
          [2, 1],
          [3, 1],
          [3, 2],
          [2, 2]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [2, 2],
          [3, 2],
          [3, 3],
          [2, 3]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [3, 1],
          [4, 1],
          [4, 2],
          [3, 2]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [3, 2],
          [4, 2],
          [4, 3],
          [3, 3]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [4, 1],
          [5, 1],
          [5, 2],
          [4, 2]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      },
      {
        kind: 'polygon',
        points: [
          [4, 2],
          [5, 2],
          [5, 3],
          [4, 3]
        ],
        fill: '#fef3c7',
        stroke: '#92400e'
      }
    ]
  },
  options: ['a felét', 'a harmadát', 'a negyedét', 'a nyolcadát'],
  answer: 'a negyedét',
  keywords: ['tört', 'negyed', 'ábra'],
  solution: `A csokoládé 8 egyforma kockából áll, és 4 egyforma, 2-kockás oszlopra osztható.

Beni pontosan 1 ilyen oszlopot (2 kockát) evett meg a 4-ből, tehát a csokoládé **negyedét** ette meg.`
},
{
  id: 'G4-M-T-27',
  slotId: 'M-T-27',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.4',
  thinkingSub: '1.4',
  title: 'Zsebpénz és képregény',
  difficulty: 2,
  scenario: 'Máté **1 200 Ft** zsebpénzt kapott. Az ábra mutatja, hogy a pénze **negyedét** egy képregényre költötte.',
  question: 'Hány forintba került a képregény?',
  visual: {
    type: 'figure',
    width: 6,
    height: 5.5,
    shapes: [
      {
        kind: 'sector',
        c: [3, 3],
        r: 2,
        start: 0,
        end: 90,
        fill: '#93c5fd',
        stroke: '#1e40af'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2,
        start: 90,
        end: 180,
        fill: '#f1f5f9',
        stroke: '#64748b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2,
        start: 180,
        end: 270,
        fill: '#f1f5f9',
        stroke: '#64748b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2,
        start: 270,
        end: 360,
        fill: '#f1f5f9',
        stroke: '#64748b'
      },
      {
        kind: 'text',
        at: [3, 0.45],
        text: 'Kék rész: képregény (1 negyed)',
        size: 12,
        color: '#1e3a8a'
      }
    ]
  },
  options: ['200 Ft', '300 Ft', '400 Ft', '600 Ft'],
  answer: '300 Ft',
  keywords: ['negyed', 'osztás', 'pénz'],
  solution: `Egy mennyiség negyedét úgy kapjuk meg, hogy elosztjuk 4-gyel:

1 200 : 4 = **300 Ft**.`
},
{
  id: 'G4-M-T-28',
  slotId: 'M-T-28',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Liszt a palacsintához',
  difficulty: 2,
  scenario: 'Nagymama **2 kg 350 g** lisztet mér ki a palacsintához.',
  question: 'Hány **gramm** lisztet mért ki összesen?',
  visual: {
    type: 'formula',
    formula: '2 kg 350 g = ? g',
    variables: [
      {
        name: '1 kg',
        desc: '1 000 g'
      }
    ]
  },
  options: ['235 g', '2 035 g', '2 350 g', '2 530 g'],
  answer: '2 350 g',
  keywords: ['mértékegység-átváltás', 'tömeg', 'kilogramm', 'gramm'],
  solution: `Mivel 1 kg = 1 000 g, ezért 2 kg = 2 · 1 000 = 2 000 g.

Ehhez jön még 350 g: 2 000 + 350 = **2 350 g**.`
},
{
  id: 'G4-M-T-29',
  slotId: 'M-T-29',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.3',
  thinkingSub: '1.5',
  title: 'Limonádé a kancsóban',
  difficulty: 2,
  scenario: 'Egy nagy kancsóban **3 liter** limonádé van.',
  question: 'Hány **deciliter** (dl) limonádé van a kancsóban?',
  visual: {
    type: 'formula',
    formula: '3 liter = ? dl',
    variables: [
      {
        name: '1 liter',
        desc: '10 dl'
      }
    ]
  },
  options: ['13 dl', '30 dl', '300 dl', '3 000 dl'],
  answer: '30 dl',
  keywords: ['mértékegység-átváltás', 'űrtartalom', 'liter', 'deciliter'],
  solution: `1 liter = 10 dl, ezért 3 liter:

3 · 10 = **30 dl**.`
},
{
  id: 'G4-M-T-30',
  slotId: 'M-T-30',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.3',
  title: 'Hetesével ugrálva',
  difficulty: 1,
  scenario: 'Az alábbi kártyákon a **7 többszörösei** következnek egymás után sorrendben.',
  question: 'Melyik szám kerül a kérdőjel helyére?',
  visual: {
    type: 'sequence',
    elements: [7, 14, 21, 28, '?']
  },
  options: ['32', '34', '35', '36'],
  answer: '35',
  keywords: ['többszörös', 'számsorozat', 'szorzótábla'],
  solution: `A számok minden lépésben 7-tel nőnek (7 · 1, 7 · 2, 7 · 3, 7 · 4, ...).

A következő szám: 28 + 7 = **35** (vagyis 7 · 5).`
},
{
  id: 'G4-M-T-31',
  slotId: 'M-T-31',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Csempék a konyhafalon',
  difficulty: 2,
  scenario: 'A konyhafalra **5 sorban**, soronként **8 darab** egyforma csempét ragasztottak fel.',
  question: 'Hány csempét használtak fel összesen?',
  visual: {
    type: 'tileRows',
    rows: [
      {
        label: '1. sor',
        count: 8
      },
      {
        label: '2. sor',
        count: 8
      },
      {
        label: '3. sor',
        count: 8
      },
      {
        label: '4. sor',
        count: 8
      },
      {
        label: '5. sor',
        count: 8
      }
    ]
  },
  options: ['13 db', '26 db', '35 db', '40 db'],
  answer: '40 db',
  keywords: ['szorzás', 'csempesor', 'terület'],
  solution: `Mind az 5 sorban 8 csempe van:

5 · 8 = **40 db** csempe.`
},
{
  id: 'G4-M-T-32',
  slotId: 'M-T-32',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Kerítés a kiskert körül',
  difficulty: 2,
  scenario: 'Zoliék téglalap alakú kiskertje **9 m** hosszú és **4 m** széles.',
  question: 'Mekkora a kiskert **kerülete**?',
  visual: {
    type: 'rectangle',
    widthM: 9,
    heightM: 4,
    label: 'kiskert',
    fill: '#dcfce7',
    unit: 'm'
  },
  options: ['13 m', '22 m', '26 m', '36 m'],
  answer: '26 m',
  keywords: ['kerület', 'téglalap'],
  solution: `A téglalap kerületét a négy oldal hosszának összege adja:

9 + 4 + 9 + 4 = **26 m**.

*Vigyázz: a 36 m² a kert területe (9 · 4), nem a kerülete!*`
},
{
  id: 'G4-M-T-33',
  slotId: 'M-T-33',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.5',
  thinkingSub: '1.4',
  title: 'Padló a gyerekszobában',
  difficulty: 2,
  scenario: 'A gyerekszoba padlója téglalap alakú: **6 m** hosszú és **4 m** széles.',
  question: 'Mekkora a szoba **területe**?',
  visual: {
    type: 'rectangle',
    widthM: 6,
    heightM: 4,
    label: 'gyerekszoba',
    fill: '#dbeafe',
    unit: 'm'
  },
  options: ['10 m²', '20 m²', '24 m²', '28 m²'],
  answer: '24 m²',
  keywords: ['terület', 'téglalap'],
  solution: `A téglalap területét a két szomszédos oldal szorzatával számoljuk ki:

6 · 4 = **24 m²**.

*A 20 m a szoba kerülete (6 + 4 + 6 + 4).*`
},
{
  id: 'G4-M-T-34',
  slotId: 'M-T-34',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Mikor ér véget a bábelőadás?',
  difficulty: 2,
  scenario: 'A bábelőadás **09:15-kor** kezdődik, és pontosan **1 óra 20 percig** tart.',
  question: 'Mikor ér véget az előadás?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Kezdés',
        h: 9,
        m: 15
      }
    ]
  },
  options: ['10:25-kor', '10:35-kor', '10:45-kor', '11:35-kor'],
  answer: '10:35-kor',
  keywords: ['időszámítás', 'óra', 'időtartam'],
  solution: `Adjunk hozzá először 1 órát: 09:15 + 1 óra = 10:15.

Ezután adjunk hozzá 20 percet: 10:15 + 20 perc = **10:35-kor**.`
},
{
  id: 'G4-M-T-35',
  slotId: 'M-T-35',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Mikor indult az erdei séta?',
  difficulty: 3,
  scenario: 'Bogiék erdei sétája **1 óra 30 percig** tartott, és **16:00-kor** értek vissza a parkolóba.',
  question: 'Mikor indultak el sétálni?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Visszaérkezés',
        h: 16,
        m: 0
      }
    ]
  },
  options: ['14:00-kor', '14:30-kor', '15:00-kor', '15:30-kor'],
  answer: '14:30-kor',
  keywords: ['időszámítás', 'visszaszámolás', 'óra'],
  solution: `Számoljunk vissza 16:00-tól!

1 órával korábban 15:00 volt. Innen még 30 perccel korábban: **14:30-kor** indultak.`
},
{
  id: 'G4-M-T-36',
  slotId: 'M-T-36',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.1',
  thinkingSub: '1.6',
  title: 'Tavaszi hőmérséklet',
  difficulty: 2,
  scenario: 'Az udvari hőmérő reggel **8 °C**-ot mutatott, délben pedig **19 °C**-ot.',
  question: 'Hány fokkal lett melegebb reggeltől délig?',
  visual: {
    type: 'numberLine',
    min: 0,
    max: 25,
    divisions: 25,
    labelEvery: 5,
    points: [
      {
        x: 8,
        label: 'Reggel'
      },
      {
        x: 19,
        label: 'Délben'
      }
    ]
  },
  options: ['9 °C-kal', '11 °C-kal', '12 °C-kal', '27 °C-kal'],
  answer: '11 °C-kal',
  keywords: ['skála', 'hőmérséklet', 'kivonás'],
  solution: `A különbséget kivonással kapjuk meg:

19 − 8 = **11 °C-kal** lett melegebb.`
},
{
  id: 'G4-M-T-37',
  slotId: 'M-T-37',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.2',
  thinkingSub: '1.2',
  title: 'Ki a legmagasabb?',
  difficulty: 2,
  scenario: 'Négy negyedikes gyerek megmérte a magasságát, és táblázatba írták az adatokat.',
  question: 'Ki a **legmagasabb** a négy gyerek közül?',
  visual: {
    type: 'table',
    caption: 'Gyerekek magassága',
    headers: ['Név', 'Magasság'],
    rows: [
      ['Ádám', '138 cm'],
      ['Bori', '1 m 42 cm'],
      ['Csaba', '145 cm'],
      ['Dóri', '1 m 39 cm']
    ]
  },
  options: ['Ádám', 'Bori', 'Csaba', 'Dóri'],
  answer: 'Csaba',
  keywords: ['összehasonlítás', 'hosszúság', 'centiméter'],
  solution: `Váltsunk át mindent centiméterbe (1 m = 100 cm):

- Ádám: 138 cm
- Bori: 142 cm
- Csaba: **145 cm**
- Dóri: 139 cm

A legnagyobb szám a 145, tehát **Csaba** a legmagasabb.`
},
{
  id: 'G4-M-T-38',
  slotId: 'M-T-38',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.3',
  thinkingSub: '1.4',
  title: 'Muffinok a zsúrra',
  difficulty: 2,
  scenario: 'Anya egy tepsiben **6 muffint** süt. A születésnapi zsúrra **4 tepsivel** készít.',
  question: 'Hány muffint süt Anya összesen?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: '1 tepsi',
        count: 6,
        unit: 'muffin',
        color: '#fef3c7'
      },
      {
        label: 'Tepsik száma',
        count: 4,
        unit: 'db',
        color: '#dbeafe'
      }
    ]
  },
  options: ['10 db', '18 db', '24 db', '28 db'],
  answer: '24 db',
  keywords: ['arányszámítás', 'szorzás'],
  solution: `Minden tepsiben 6 muffin van, és 4 tepsi készül:

4 · 6 = **24 db** muffin.`
},
{
  id: 'G4-M-T-39',
  slotId: 'M-T-39',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Vonatút a Balatonra',
  difficulty: 4,
  scenario: 'A kirándulóvonat **08:20-kor** indul, és **10:05-kor** érkezik meg a Balatonra.',
  question: 'Mennyi ideig tartott a vonatút?',
  visual: {
    type: 'clockPair',
    times: [
      {
        label: 'Indulás',
        h: 8,
        m: 20
      },
      {
        label: 'Érkezés',
        h: 10,
        m: 5
      }
    ]
  },
  options: ['1 óra 35 perc', '1 óra 45 perc', '2 óra 15 perc', '2 óra 25 perc'],
  answer: '1 óra 45 perc',
  keywords: ['időszámítás', 'időtartam', 'menetrend'],
  solution: `Lépkedjünk előre az órán:

- 08:20-tól 09:20-ig: **1 óra**
- 09:20-tól 10:00-ig: **40 perc**
- 10:00-tól 10:05-ig: **5 perc**

Összesen 1 óra + 40 perc + 5 perc = **1 óra 45 perc**.`
},
{
  id: 'G4-M-T-40',
  slotId: 'M-T-40',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.4',
  title: 'Hány éves az iskola?',
  difficulty: 3,
  scenario: 'A Napfény Általános Iskolát **1985**-ben nyitották meg. A jubileumi ünnepséget **2025**-ben tartják.',
  question: 'Hány éves lesz ekkor az iskola?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '1985',
        label: 'Az iskola megnyitása',
        color: '#2563eb'
      },
      {
        t: '2025',
        label: 'Jubileumi ünnepség',
        color: '#16a34a',
        highlight: true
      }
    ]
  },
  options: ['30 éves', '35 éves', '40 éves', '45 éves'],
  answer: '40 éves',
  keywords: ['évszám', 'kivonás', 'időszámítás'],
  solution: `Számoljuk ki a két évszám különbségét!

1985-től 2000-ig 15 év telt el, 2000-től 2025-ig pedig 25 év.
15 + 25 = **40 éves** (2025 − 1985 = 40).`
},
{
  id: 'G4-M-T-41',
  slotId: 'M-T-41',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.3.4',
  thinkingSub: '1.6',
  title: 'Délutáni program',
  difficulty: 2,
  scenario: 'Kende **15:00-kor** érkezik haza az iskolából. **45 percig** tanul, majd **30 percig** focizik az udvaron.',
  question: 'Mikor végez a focival?',
  visual: {
    type: 'timeline',
    events: [
      {
        t: '15:00',
        label: 'Hazaérkezés',
        color: '#2563eb'
      },
      {
        t: '+45 perc',
        label: 'Tanulás',
        color: '#f59e0b'
      },
      {
        t: '+30 perc',
        label: 'Foci az udvaron',
        color: '#16a34a'
      }
    ]
  },
  options: ['15:45-kor', '16:05-kor', '16:15-kor', '16:25-kor'],
  answer: '16:15-kor',
  keywords: ['idővonal', 'időszámítás', 'perc'],
  solution: `A két program együtt: 45 + 30 = 75 perc, vagyis **1 óra 15 perc**.

15:00 + 1 óra 15 perc = **16:15-kor** végez.`
},
{
  id: 'G4-M-T-42',
  slotId: 'M-T-42',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.2',
  title: 'Öttel osztható számkártya',
  difficulty: 2,
  scenario: 'A tanító néni négy számkártyát tett a táblára. Egyik közülük maradék nélkül osztható **5-tel**.',
  question: 'Melyik szám osztható maradék nélkül **5-tel**?',
  visual: {
    type: 'sequence',
    elements: [124, 230, 318, 452]
  },
  options: ['a 124', 'a 230', 'a 318', 'a 452'],
  answer: 'a 230',
  keywords: ['oszthatóság', '5-tel osztható'],
  solution: `Azok a számok oszthatók maradék nélkül 5-tel, amelyek **0-ra vagy 5-re** végződnek.

A négy kártya közül csak **a 230** végződik 0-ra (230 : 5 = 46).`
},
{
  id: 'G4-M-T-43',
  slotId: 'M-T-43',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.2',
  title: 'Tízes csomagok a polcon',
  difficulty: 1,
  scenario: 'Egy papírboltban **10-esével** csomagolják a színes ceruzákat.',
  question: 'Melyik polcról lehet maradék nélkül 10-es csomagokat készíteni?',
  visual: {
    type: 'table',
    caption: 'Ceruzák a polcokon',
    headers: ['Polc', 'Ceruzák száma'],
    rows: [
      ['1. polc', '145 db'],
      ['2. polc', '260 db'],
      ['3. polc', '305 db'],
      ['4. polc', '412 db']
    ]
  },
  options: ['az 1. polcról', 'a 2. polcról', 'a 3. polcról', 'a 4. polcról'],
  answer: 'a 2. polcról',
  keywords: ['oszthatóság', '10-zel osztható'],
  solution: `Egy szám akkor osztható maradék nélkül 10-zel, ha az utolsó számjegye **0**.

A 260 végződik 0-ra (260 : 10 = 26 csomag), tehát **a 2. polcról**.`
},
{
  id: 'G4-M-T-44',
  slotId: 'M-T-44',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.1',
  thinkingSub: '1.2',
  title: 'Kettővel és öttel is osztható',
  difficulty: 3,
  scenario: 'Peti egy olyan számra gondolt, amely **2-vel is és 5-tel is** osztható maradék nélkül.',
  question: 'Melyik számra gondolhatott Peti?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: '1. feltétel',
        formula: 'páros (2-vel osztható)'
      },
      {
        label: '2. feltétel',
        formula: '5-tel osztható'
      }
    ]
  },
  options: ['a 25', 'a 32', 'a 40', 'a 45'],
  answer: 'a 40',
  keywords: ['közös többszörös', 'oszthatóság'],
  solution: `A 2-vel osztható számok párosak, az 5-tel oszthatók 0-ra vagy 5-re végződnek.

Mindkét feltételnek csak a 0-ra végződő szám felel meg, vagyis **a 40** (40 : 2 = 20 és 40 : 5 = 8).`
},
{
  id: 'G4-M-T-45',
  slotId: 'M-T-45',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.4',
  title: 'Maradékos osztás — diók',
  difficulty: 3,
  scenario: 'A mókus **29 diót** akar elosztani **4 egyforma** kupacba úgy, hogy minden kupacba ugyanannyi jusson.',
  question: 'Hány dió **marad ki** az osztás után?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Összes dió',
        count: 29,
        unit: 'db',
        color: '#fde68a'
      },
      {
        label: 'Kupacok',
        count: 4,
        unit: 'db',
        color: '#dcfce7'
      }
    ]
  },
  options: ['1 db', '2 db', '3 db', '7 db'],
  answer: '1 db',
  keywords: ['maradékos osztás', 'maradék'],
  solution: `Osszuk el a 29-et 4-gyel!

A 29-ben a 4 megvan **7-szer**, mert 7 · 4 = 28.
A maradék: 29 − 28 = **1 db** dió.`
},
{
  id: 'G4-M-T-46',
  slotId: 'M-T-46',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.4.2',
  thinkingSub: '1.1',
  title: 'Páratlan rajtszám',
  difficulty: 1,
  scenario: 'A futóversenyen négy barát az alábbi rajtszámokat kapta.',
  question: 'Melyik rajtszám **páratlan**?',
  visual: {
    type: 'sequence',
    elements: [24, 38, 51, 66]
  },
  options: ['a 24', 'a 38', 'az 51', 'a 66'],
  answer: 'az 51',
  keywords: ['páros', 'páratlan'],
  solution: `A páratlan számok utolsó számjegye 1, 3, 5, 7 vagy 9.

A négy rajtszám közül csak **az 51** végződik 1-re, a többi páros.`
},
{
  id: 'G4-M-T-47',
  slotId: 'M-T-47',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.1',
  title: 'Helyi érték — 4 725',
  difficulty: 2,
  scenario: 'Nézd meg a **4 725** számot a helyiérték-táblázatban!',
  question: 'Mennyi a **7-es** számjegy értéke ebben a számban?',
  visual: {
    type: 'table',
    caption: 'Helyiérték-táblázat',
    headers: ['Ezres (E)', 'Százas (Sz)', 'Tízes (T)', 'Egyes (e)'],
    rows: [
      ['4', '7', '2', '5']
    ]
  },
  options: ['a 7', 'a 70', 'a 700', 'a 7 000'],
  answer: 'a 700',
  keywords: ['helyi érték', 'százas'],
  solution: `A 7-es számjegy a **százasok** helyén áll, ezért 7 százast ér:

7 · 100 = **700**.`
},
{
  id: 'G4-M-T-48',
  slotId: 'M-T-48',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.2',
  title: 'Hiányzó tag a számfelbontásban',
  difficulty: 3,
  scenario: 'Nóri helyi értékek szerint bontott fel egy négyjegyű számot, de az egyik tag lemaradt.',
  question: 'Melyik szám hiányzik a kérdőjel helyéről?',
  visual: {
    type: 'formula',
    formula: '3 000 + ? + 40 + 6 = 3 846'
  },
  options: ['a 8', 'a 80', 'a 800', 'a 8 000'],
  answer: 'a 800',
  keywords: ['számfelbontás', 'helyi érték'],
  solution: `A 3 846 számban 3 ezres (3 000), **8 százas (800)**, 4 tízes (40) és 6 egyes (6) van.

Így a kérdőjel helyére a **800** kerül.`
},
{
  id: 'G4-M-T-49',
  slotId: 'M-T-49',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.2.1',
  thinkingSub: '1.4',
  title: 'Kerekítés százasokra',
  difficulty: 3,
  scenario: 'Egy falunapon **2 684** látogató vett részt. Az újságban **százasokra kerekítve** írják meg a létszámot.',
  question: 'Mennyi a **2 684** százasokra kerekített értéke?',
  visual: {
    type: 'numberLine',
    min: 2600,
    max: 2700,
    divisions: 10,
    labelEvery: 5,
    points: [
      {
        x: 2684,
        label: '2 684'
      }
    ]
  },
  options: ['2 600 fő', '2 680 fő', '2 700 fő', '3 000 fő'],
  answer: '2 700 fő',
  keywords: ['kerekítés', 'százas', 'számegyenes'],
  solution: `A 2 684 a 2 600 és a 2 700 közé esik. Mivel a tízesek helyén **8** áll (ami 5 vagy nagyobb), felfelé kerekítünk.

Százasokra kerekítve: **2 700 fő**.`
},
{
  id: 'G4-M-T-50',
  slotId: 'M-T-50',
  grade: 4,
  contentArea: 'M',
  thinkingLevel: 'T',
  contentSub: '1.1.3',
  thinkingSub: '1.2',
  title: 'Római szám a mesekönyvben',
  difficulty: 4,
  scenario: 'Bence kedvenc mesekönyvében a fejezeteket római számokkal jelölik. Most a **XIV.** fejezetnél tart.',
  question: 'Hányadik fejezetnél tart Bence?',
  visual: {
    type: 'formula',
    formula: 'XIV = ?',
    variables: [
      {
        name: 'X',
        desc: '10'
      },
      {
        name: 'V',
        desc: '5'
      },
      {
        name: 'I',
        desc: '1'
      }
    ]
  },
  options: ['a 14. fejezetnél', 'a 16. fejezetnél', 'a 19. fejezetnél', 'a 24. fejezetnél'],
  answer: 'a 14. fejezetnél',
  keywords: ['római szám', 'számírás'],
  solution: `Az X értéke 10. Az IV jelben a kisebb szám (I = 1) a nagyobb (V = 5) előtt áll, ezért kivonjuk belőle: 5 − 1 = 4.

Összesen: 10 + 4 = **14**, tehát **a 14. fejezetnél** tart.`
},
{
  id: 'G4-S-A-01',
  slotId: 'S-A-01',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Nyári olvasás — átlag',
  difficulty: 4,
  scenario: 'Öt barát összeszámolta, hány könyvet olvasott el a nyári szünetben. Az eredményt a pontdiagram mutatja (egy kék pont egy gyereket jelent).',
  question: 'Átlagosan hány könyvet olvasott el egy gyerek?',
  visual: {
    type: 'dotPlot',
    values: [2, 3, 4, 4, 7],
    xMin: 1,
    xMax: 8,
    label: 'Elolvasott könyvek száma'
  },
  options: ['3 könyvet', '4 könyvet', '5 könyvet', '6 könyvet'],
  answer: '4 könyvet',
  keywords: ['átlag', 'pontdiagram', 'összegzés'],
  solution: `Olvassuk le az 5 gyerek adatait a pontdiagramról: 2, 3, 4, 4 és 7 könyv.

1. Összesen elolvasott könyvek: 2 + 3 + 4 + 4 + 7 = **20 könyv**.
2. Osszuk el az 5 gyerek között egyenlően: 20 : 5 = **4 könyv**.

*Vigyázz: ha csak a különböző számokat adnád össze (2 + 3 + 4 + 7), elfelejtenéd, hogy ketten is 4 könyvet olvastak!*`
},
{
  id: 'G4-S-A-02',
  slotId: 'S-A-02',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Távolugrás az udvaron',
  difficulty: 3,
  scenario: 'Hat negyedikes tanuló távolugrásban mérte össze az erejét. Az eredményeiket centiméterben a táblázat mutatja.',
  question: 'Mennyivel ugrott nagyobbat a **legtávolabbra** ugró gyerek a **legkisebbet** ugrónál?',
  visual: {
    type: 'table',
    caption: 'Távolugrás eredmények',
    headers: ['Tanuló', 'Bence', 'Dóra', 'Máté', 'Lili', 'Ákos', 'Sára'],
    rows: [
      ['Ugrás (cm)', '115', '128', '142', '119', '136', '124']
    ]
  },
  options: ['19 cm-rel', '23 cm-rel', '27 cm-rel', '31 cm-rel'],
  answer: '27 cm-rel',
  keywords: ['terjedelem', 'táblázat', 'legnagyobb', 'legkisebb'],
  solution: `Keressük meg a legnagyobb és a legkisebb ugrást a táblázatban:

- legnagyobb eredmény: **142 cm** (Máté)
- legkisebb eredmény: **115 cm** (Bence)

A különbség: 142 − 115 = **27 cm**.

*Vigyázz: ne az első és az utolsó oszlopot vond ki egymásból, mindig keresd meg a tényleges legnagyobbat és legkisebbet!*`
},
{
  id: 'G4-S-A-03',
  slotId: 'S-A-03',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Fagylalt és tölcsér',
  difficulty: 3,
  scenario: 'A fagyizóban **3-féle** gombóc (csoki, vanília, eper) és **2-féle** tölcsér (édes, ostya) közül lehet választani. Mindenki egy gombócot kér egy tölcsérbe.',
  question: 'Hányféle különböző fagylaltot lehet összeállítani?',
  visual: {
    type: 'treeDiagram',
    root: 'Fagylalt',
    levels: [
      {
        label: 'Gombóc',
        branches: ['Csoki', 'Vanília', 'Eper']
      },
      {
        label: 'Tölcsér',
        branches: ['Édes', 'Ostya']
      }
    ]
  },
  options: ['5 féle', '6 féle', '8 féle', '9 féle'],
  answer: '6 féle',
  keywords: ['fadiagram', 'összeszámlálás', 'kombináció'],
  solution: `Mind a 3-féle gombóc kérhető a 2-féle tölcsér bármelyikébe:

3 · 2 = **6 féle** fagylalt.

A fadiagram alsó sorában is meg tudjuk számolni a 6 végpontot.

*Vigyázz: nem összeadni kell (3 + 2 = 5), hanem szorozni!*`
},
{
  id: 'G4-S-A-04',
  slotId: 'S-A-04',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.2',
  title: 'Színes golyók a dobozban',
  difficulty: 3,
  scenario: 'Egy dobozban színes golyók vannak: **5 piros**, **2 kék** és **8 sárga**. Csukott szemmel kihúzunk egy golyót.',
  question: 'Melyik állítás **igaz** a húzásra?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Piros',
        count: 5,
        unit: 'golyó',
        color: '#fecaca'
      },
      {
        label: 'Kék',
        count: 2,
        unit: 'golyó',
        color: '#bfdbfe'
      },
      {
        label: 'Sárga',
        count: 8,
        unit: 'golyó',
        color: '#fef08a'
      }
    ]
  },
  options: [
    'A legnagyobb eséllyel sárga golyót húzunk',
    'Biztosan sárga golyót húzunk',
    'A kék és a piros golyónak ugyanakkora az esélye',
    'Lehetetlen kék golyót húzni'
  ],
  answer: 'A legnagyobb eséllyel sárga golyót húzunk',
  keywords: ['esély', 'valószínűség', 'biztos', 'lehetetlen'],
  solution: `Hasonlítsuk össze a golyók számát: 8 sárga, 5 piros és 2 kék van a dobozban.

Mivel sárga golyóból van a legtöbb, **a legnagyobb eséllyel sárga golyót húzunk**.

*Vigyázz: a sárga nem biztos, mert piros és kék is van a dobozban — és a kék sem lehetetlen, mert 2 darab van belőle!*`
},
{
  id: 'G4-S-A-05',
  slotId: 'S-A-05',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Gesztenyegyűjtés a parkban',
  difficulty: 4,
  scenario: 'Négy barát gesztenyét gyűjtött a parkban. Az oszlopdiagram mutatja, ki hány darabot talált.',
  question: 'Ha összeöntik a gesztenyéket, és **egyenlően** elosztják egymás között, hány gesztenye jut mindenkinek?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Bence',
        value: 18,
        color: '#2563eb'
      },
      {
        label: 'Dóra',
        value: 26,
        color: '#16a34a'
      },
      {
        label: 'Gergő',
        value: 14,
        color: '#f59e0b'
      },
      {
        label: 'Sára',
        value: 22,
        color: '#ec4899'
      }
    ],
    yLabel: 'darab',
    yMax: 30
  },
  options: ['18 gesztenye', '20 gesztenye', '22 gesztenye', '24 gesztenye'],
  answer: '20 gesztenye',
  keywords: ['átlag', 'oszlopdiagram', 'egyenlő elosztás'],
  solution: `1. Adjuk össze a négy gyerek gesztenyéit:
18 + 26 + 14 + 22 = **80 gesztenye**.

2. Osszuk el egyenlően a 4 gyerek között:
80 : 4 = **20 gesztenye** jut mindenkinek.

*Tipp: párosítsd ügyesen a számokat: (18 + 22) + (26 + 14) = 40 + 40 = 80!*`
},
{
  id: 'G4-S-A-06',
  slotId: 'S-A-06',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.3',
  title: 'A színes szerencsekerék',
  difficulty: 3,
  scenario: 'A szerencsekerék 8 egyenlő cikkre van osztva: **5 kék (K)**, **2 sárga (S)** és **1 piros (P)** cikkre.',
  question: 'Hány kék cikket kellene **pirosra** átszínezni ahhoz, hogy a kéknek és a pirosnak **ugyanakkora** legyen az esélye?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    shapes: [
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 0,
        end: 45,
        fill: '#93c5fd',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 45,
        end: 90,
        fill: '#93c5fd',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 90,
        end: 135,
        fill: '#93c5fd',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 135,
        end: 180,
        fill: '#93c5fd',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 180,
        end: 225,
        fill: '#93c5fd',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 225,
        end: 270,
        fill: '#fef08a',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 270,
        end: 315,
        fill: '#fef08a',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [4, 3],
        r: 2.4,
        start: 315,
        end: 360,
        fill: '#fca5a5',
        stroke: '#1e3a8a'
      },
      {
        kind: 'text',
        at: [5.4, 3.58],
        text: 'K',
        size: 13
      },
      {
        kind: 'text',
        at: [4.58, 4.4],
        text: 'K',
        size: 13
      },
      {
        kind: 'text',
        at: [3.42, 4.4],
        text: 'K',
        size: 13
      },
      {
        kind: 'text',
        at: [2.6, 3.58],
        text: 'K',
        size: 13
      },
      {
        kind: 'text',
        at: [2.6, 2.42],
        text: 'K',
        size: 13
      },
      {
        kind: 'text',
        at: [3.42, 1.6],
        text: 'S',
        size: 13
      },
      {
        kind: 'text',
        at: [4.58, 1.6],
        text: 'S',
        size: 13
      },
      {
        kind: 'text',
        at: [5.4, 2.42],
        text: 'P',
        size: 13
      }
    ]
  },
  options: ['1 cikket', '2 cikket', '3 cikket', '4 cikket'],
  answer: '2 cikket',
  keywords: ['esély', 'pörgettyű', 'egyenlő esély'],
  solution: `A kék és a piros cikkek száma együtt: 5 + 1 = **6 cikk**.

Ahhoz, hogy egyenlő legyen az esélyük, ugyanannyi cikknek kell lenniük: 6 : 2 = **3 kék** és **3 piros**.

Mivel most 5 kék van, 5 − 3 = **2 cikket** kell pirosra átszínezni (ekkor 3 kék és 1 + 2 = 3 piros lesz).

*Vigyázz: ha 4 cikket színeznél át, akkor 1 kék és 5 piros lenne — csak felcserélődne a két szín!*`
},
{
  id: 'G4-S-A-07',
  slotId: 'S-A-07',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Kétjegyű számok kártyákból',
  difficulty: 5,
  scenario: 'A négy számkártyából **kétjegyű** számokat rakunk ki. Egy számban ugyanazt a kártyát **nem** használhatjuk fel kétszer.',
  question: 'Hány különböző kétjegyű szám rakható ki?',
  visual: {
    type: 'sequence',
    elements: ['2', '5', '7', '9']
  },
  options: ['8 szám', '10 szám', '12 szám', '16 szám'],
  answer: '12 szám',
  keywords: ['számkártya', 'összeszámlálás', 'ismétlés nélkül'],
  solution: `Válasszuk ki sorban a két számjegyet!

1. A tízesek helyére mind a **4** kártya kerülhet (2, 5, 7 vagy 9).
2. Az egyesek helyére a maradék **3** kártya bármelyike kerülhet.

Összesen: 4 · 3 = **12 különböző kétjegyű szám**.

*Vigyázz: a 16 akkor lenne jó, ha a 22, 55, 77, 99 számokat is ki lehetne rakni, de minden kártyából csak egy van!*`
},
{
  id: 'G4-S-A-08',
  slotId: 'S-A-08',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Úszás és foci az osztályban',
  difficulty: 4,
  scenario: 'A 4.a osztály **24 tanulója** közül **13** jár úszni, **11** jár focizni, és **4** tanuló mindkettőre jár.',
  question: 'Hány olyan gyerek van az osztályban, aki **sem úszni, sem focizni** nem jár?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Úszás',
        color: '#2563eb'
      },
      {
        label: 'Foci',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: 9,
      both: 4,
      onlyB: 7,
      neither: '?'
    },
    universe: 24
  },
  options: ['2 fő', '4 fő', '6 fő', '8 fő'],
  answer: '4 fő',
  keywords: ['Venn-diagram', 'halmaz', 'egyik sem'],
  solution: `1. Számoljuk össze, hány gyerek jár legalább az egyik sportra:
- csak úszni: 13 − 4 = 9 fő
- mindkettőre: 4 fő
- csak focizni: 11 − 4 = 7 fő

Összesen sportol: 9 + 4 + 7 = **20 fő**.

2. Aki egyikre sem jár: 24 − 20 = **4 fő**.

*Vigyázz: a 4 mindkettőre járót ne számold kétszer (13 + 11 = 24 nem azt jelenti, hogy mindenki sportol)!*`
},
{
  id: 'G4-S-A-09',
  slotId: 'S-A-09',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.7',
  thinkingSub: '2.4',
  title: 'Kirándulás a kilátóhoz',
  difficulty: 4,
  scenario: 'Az osztály az **Iskolából** a **Parkon** át sétál a **Kilátóhoz**. Az Iskolától a Parkig **3**, a Parktól a Kilátóig **4** különböző ösvény vezet.',
  question: 'Hányféle különböző útvonalon juthatnak el az Iskolától a Kilátóig?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    shapes: [
      {
        kind: 'line',
        from: [1.2, 2.6],
        to: [3.1, 3.9],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3.1, 3.9],
        to: [5, 2.6],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1.2, 2.6],
        to: [5, 2.6],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1.2, 2.6],
        to: [3.1, 1.3],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3.1, 1.3],
        to: [5, 2.6],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [5, 2.6],
        to: [6.9, 4.3],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [6.9, 4.3],
        to: [8.8, 2.6],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [5, 2.6],
        to: [6.9, 3.2],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [6.9, 3.2],
        to: [8.8, 2.6],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [5, 2.6],
        to: [6.9, 2],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [6.9, 2],
        to: [8.8, 2.6],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [5, 2.6],
        to: [6.9, 0.9],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [6.9, 0.9],
        to: [8.8, 2.6],
        color: '#16a34a'
      },
      {
        kind: 'point',
        at: [1.2, 2.6],
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [5, 2.6],
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [8.8, 2.6],
        color: '#0f172a'
      },
      {
        kind: 'text',
        at: [1.2, 0.4],
        text: 'Iskola',
        size: 13
      },
      {
        kind: 'text',
        at: [5, 0.4],
        text: 'Park',
        size: 13
      },
      {
        kind: 'text',
        at: [8.8, 0.4],
        text: 'Kilátó',
        size: 13
      }
    ]
  },
  options: ['7 útvonalon', '9 útvonalon', '12 útvonalon', '14 útvonalon'],
  answer: '12 útvonalon',
  keywords: ['útvonalak', 'gráf', 'szorzási szabály'],
  solution: `Bármelyik első szakaszt választjuk a **3** közül, a Parktól **4**-féleképpen mehetünk tovább.

Összesen: 3 · 4 = **12 útvonalon** juthatnak el a Kilátóig.

*Vigyázz: nem összeadni kell az ösvényeket (3 + 4 = 7), hanem szorozni!*`
},
{
  id: 'G4-S-A-10',
  slotId: 'S-A-10',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.1',
  title: 'Könyvkölcsönzés két osztályban',
  difficulty: 2,
  scenario: 'A diagram azt mutatja, hány könyvet kölcsönzött ki a 4.a és a 4.b osztály az iskolai könyvtárból három hónap alatt.',
  question: 'Mennyivel **több** könyvet kölcsönzött a 4.b osztály a három hónap alatt együttvéve, mint a 4.a?',
  visual: {
    type: 'groupedBar',
    categories: ['Szeptember', 'Október', 'November'],
    series: [
      {
        name: '4.a osztály',
        values: [14, 18, 12],
        color: '#2563eb'
      },
      {
        name: '4.b osztály',
        values: [16, 15, 21],
        color: '#f59e0b'
      }
    ],
    yMax: 25,
    yLabel: 'könyv (db)'
  },
  options: ['6 könyvvel', '8 könyvvel', '9 könyvvel', '12 könyvvel'],
  answer: '8 könyvvel',
  keywords: ['oszlopdiagram', 'összehasonlítás', 'összeg'],
  solution: `1. A 4.a osztály összes könyve:
14 + 18 + 12 = **44 könyv**.

2. A 4.b osztály összes könyve:
16 + 15 + 21 = **52 könyv**.

3. A különbség: 52 − 44 = **8 könyvvel** kölcsönzött többet a 4.b.`
},
{
  id: 'G4-S-A-11',
  slotId: 'S-A-11',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.2',
  title: 'Melyik zacskót válassza Lili?',
  difficulty: 4,
  scenario: 'Négy átlátszatlan zacskóban piros és fehér golyók vannak. Lili akkor nyer, ha csukott szemmel **piros** golyót húz.',
  question: 'Melyik zacskóból a **legnagyobb** az esélye, hogy piros golyót húzzon?',
  visual: {
    type: 'table',
    caption: 'Golyók a zacskókban',
    headers: ['Zacskó', 'Piros golyó', 'Fehér golyó', 'Összesen'],
    rows: [
      ['A zacskó', '1', '9', '10'],
      ['B zacskó', '10', '90', '100'],
      ['C zacskó', '3', '7', '10'],
      ['D zacskó', '100', '900', '1000']
    ]
  },
  options: ['A zacskó', 'B zacskó', 'C zacskó', 'D zacskó'],
  answer: 'C zacskó',
  keywords: ['esély', 'arány', 'valószínűség', 'összehasonlítás'],
  solution: `Nézzük meg, hány golyóból mennyi a piros az egyes zacskókban:

- **A zacskó:** 10 golyóból 1 piros (minden 10. golyó piros).
- **B zacskó:** 100 golyóból 10 piros → ez is minden 10. golyó!
- **D zacskó:** 1000 golyóból 100 piros → ez is minden 10. golyó!
- **C zacskó:** 10 golyóból **3** piros → itt sokkal nagyobb az esély a pirosra!

Tehát a **C zacskóból** a legnagyobb az esélye a nyerésre.

*Vigyázz: a D zacskóban van a legtöbb piros (100 db), de 900 fehér is van mellette!*`
},
{
  id: 'G4-S-A-12',
  slotId: 'S-A-12',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.9',
  thinkingSub: '2.4',
  title: 'Ki a legfiatalabb?',
  difficulty: 4,
  scenario: `Négy unokatestvér életkoráról a következőket tudjuk:
- Anna idősebb Csabánál.
- Bálint fiatalabb Dórinál.
- Csaba idősebb Dórinál.`,
  question: 'Ki a **legfiatalabb** a négy gyerek közül?',
  options: ['Anna', 'Bálint', 'Csaba', 'Dóri'],
  answer: 'Bálint',
  keywords: ['logika', 'sorba rendezés', 'reláció'],
  solution: `Rakjuk sorba a négy gyereket a legidősebbtől a legfiatalabbig!

1. Anna idősebb Csabánál → Anna > Csaba
2. Csaba idősebb Dórinál → Anna > Csaba > Dóri
3. Bálint fiatalabb Dórinál → Anna > Csaba > Dóri > **Bálint**

A legfiatalabb tehát **Bálint**.`
},
{
  id: 'G4-S-A-13',
  slotId: 'S-A-13',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.7',
  thinkingSub: '2.3',
  title: 'Bicikliutak a falvak között',
  difficulty: 5,
  scenario: 'Négy falu (A, B, C és D) között kerékpárutak futnak az ábra szerint. Egy falun **legfeljebb egyszer** mehetünk keresztül.',
  question: 'Hány különböző útvonalon juthatunk el **A-ból D-be**?',
  visual: {
    type: 'figure',
    width: 8,
    height: 5,
    shapes: [
      {
        kind: 'line',
        from: [1.5, 2.5],
        to: [4, 4.2],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [1.5, 2.5],
        to: [4, 0.8],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [4, 4.2],
        to: [4, 0.8],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [4, 4.2],
        to: [6.5, 2.5],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [4, 0.8],
        to: [6.5, 2.5],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'point',
        at: [1.5, 2.5],
        label: 'A',
        color: '#dc2626'
      },
      {
        kind: 'point',
        at: [4, 4.2],
        label: 'B',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [4, 0.8],
        label: 'C',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [6.5, 2.5],
        label: 'D',
        color: '#16a34a'
      }
    ]
  },
  options: ['2 útvonalon', '3 útvonalon', '4 útvonalon', '5 útvonalon'],
  answer: '4 útvonalon',
  keywords: ['gráf', 'útvonalak', 'összeszámlálás'],
  solution: `Írjuk fel sorban az összes lehetséges útvonalat A-ból D-be:

1. A → B → D
2. A → C → D
3. A → B → C → D
4. A → C → B → D

Más út nincs, mert minden falun csak egyszer mehetünk át. Összesen **4 útvonalon** juthatunk el A-ból D-be.

*Vigyázz: ne feledkezz meg a középső B–C útról, amelyet mindkét irányban használhatunk!*`
},
{
  id: 'G4-S-A-14',
  slotId: 'S-A-14',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.2',
  thinkingSub: '2.1',
  title: 'Faültetés az iskolakertben',
  difficulty: 3,
  scenario: 'A negyedik évfolyam három osztálya facsemetéket ültetett. Az ábra mutatja, hány **csomag** csemetét ültetett el mindegyik osztály. Egy csomagban **20 facsemete** van.',
  question: 'Hány facsemetét ültetett el a három osztály **összesen**?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: '4.a osztály',
        count: 4,
        unit: 'csomag',
        color: '#bbf7d0'
      },
      {
        label: '4.b osztály',
        count: 6,
        unit: 'csomag',
        color: '#86efac'
      },
      {
        label: '4.c osztály',
        count: 5,
        unit: 'csomag',
        color: '#dcfce7'
      }
    ]
  },
  options: ['150 facsemetét', '260 facsemetét', '300 facsemetét', '320 facsemetét'],
  answer: '300 facsemetét',
  keywords: ['piktogram', 'szorzás', 'összegzés'],
  solution: `1. Számoljuk össze a csomagokat:
4 + 6 + 5 = **15 csomag**.

2. Minden csomagban 20 facsemete van:
15 · 20 = **300 facsemete**.

*Vigyázz: 15 csak a csomagok száma, még meg kell szorozni 20-szal!*`
},
{
  id: 'G4-S-A-15',
  slotId: 'S-A-15',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.4',
  title: 'Tejeladás a kisboltban',
  difficulty: 4,
  scenario: 'A vonaldiagram mutatja, hány liter tejet adtak el a sarki kisboltban hétfőtől péntekig.',
  question: 'Hány liter tejet adtak el a hét **első három napján** (hétfőn, kedden és szerdán) összesen?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Eladott tej',
        color: '#2563eb',
        points: [
          {
            x: 'H',
            y: 25
          },
          {
            x: 'K',
            y: 35
          },
          {
            x: 'Sz',
            y: 30
          },
          {
            x: 'Cs',
            y: 45
          },
          {
            x: 'P',
            y: 40
          }
        ]
      }
    ],
    xLabel: 'Nap',
    yLabel: 'liter',
    yMin: 0,
    yMax: 50
  },
  options: ['85 liter', '90 liter', '95 liter', '100 liter'],
  answer: '90 liter',
  keywords: ['vonaldiagram', 'adatgyűjtés', 'összeadás'],
  solution: `Olvassuk le az első három nap értékeit a grafikonról:

- Hétfő (H): **25 liter**
- Kedd (K): **35 liter**
- Szerda (Sz): **30 liter**

Összesen: 25 + 35 + 30 = **90 liter**.

*Tipp: 25 + 35 = 60, és 60 + 30 = 90.*`
},
{
  id: 'G4-S-A-16',
  slotId: 'S-A-16',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Tavaszi hőmérséklet',
  difficulty: 3,
  scenario: 'Egy áprilisi héten minden délben feljegyezték a hőmérsékletet az iskola udvarán.',
  question: 'Hány fok a különbség a **legmelegebb** és a **leghidegebb** déli mérés között?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Hétfő',
        value: 14,
        color: '#3b82f6'
      },
      {
        label: 'Kedd',
        value: 19,
        color: '#f59e0b'
      },
      {
        label: 'Szerda',
        value: 12,
        color: '#3b82f6'
      },
      {
        label: 'Csütörtök',
        value: 21,
        color: '#ef4444'
      },
      {
        label: 'Péntek',
        value: 17,
        color: '#f59e0b'
      }
    ],
    yLabel: '°C',
    yMax: 25
  },
  options: ['7 °C', '8 °C', '9 °C', '11 °C'],
  answer: '9 °C',
  keywords: ['terjedelem', 'oszlopdiagram', 'különbség'],
  solution: `Olvassuk le a legmagasabb és a legalacsonyabb oszlopot:

- legmelegebb (csütörtök): **21 °C**
- leghidegebb (szerda): **12 °C**

A különbség: 21 − 12 = **9 °C**.`
},
{
  id: 'G4-S-A-17',
  slotId: 'S-A-17',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Dobókocka-játék',
  difficulty: 2,
  scenario: 'Marci és Nóri egy szabályos dobókockával (1-től 6-ig számozva) játszik. Marci akkor kap pontot, ha **4-nél nagyobb** számot dob. Nóri akkor kap pontot, ha **páros** számot dob.',
  question: 'Kinek van **nagyobb esélye** egy dobásból pontot szerezni?',
  options: [
    'Marcinak, 2-féle dobással',
    'Marcinak, 3-féle dobással',
    'Nórinak, 3-féle dobással',
    'Egyenlő az esélyük'
  ],
  answer: 'Nórinak, 3-féle dobással',
  keywords: ['dobókocka', 'esély', 'összehasonlítás'],
  solution: `Írjuk ki mindkét gyerek nyerő dobásait:

- Marci (4-nél nagyobb): 5, 6 → **2-féle** dobás.
- Nóri (páros szám): 2, 4, 6 → **3-féle** dobás.

Mivel 3 több mint 2, **Nórinak** van nagyobb esélye, **3-féle dobással**.

*Vigyázz: a 4 nem nagyobb 4-nél, ezért Marcinak csak az 5 és a 6 jó!*`
},
{
  id: 'G4-S-A-18',
  slotId: 'S-A-18',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.3',
  title: 'Társasjáték három fordulóban',
  difficulty: 4,
  scenario: 'Három barát három fordulón át társasjátékozott. A táblázat mutatja, ki hány pontot szerzett az egyes fordulókban.',
  question: 'Mennyivel szerzett több pontot az **első** helyezett, mint a **harmadik** helyezett?',
  visual: {
    type: 'table',
    caption: 'Társasjáték pontszámok',
    headers: ['Játékos', '1. forduló', '2. forduló', '3. forduló'],
    rows: [
      ['Peti', '18', '24', '15'],
      ['Zsófi', '22', '19', '25'],
      ['Áron', '16', '28', '17']
    ]
  },
  options: ['5 ponttal', '7 ponttal', '9 ponttal', '11 ponttal'],
  answer: '9 ponttal',
  keywords: ['táblázat', 'összegzés', 'összehasonlítás'],
  solution: `Számoljuk ki minden játékos összpontszámát!

- Peti: 18 + 24 + 15 = **57 pont** (3. helyezett)
- Zsófi: 22 + 19 + 25 = **66 pont** (1. helyezett)
- Áron: 16 + 28 + 17 = **61 pont** (2. helyezett)

A különbség az első és a harmadik között: 66 − 57 = **9 ponttal** több.`
},
{
  id: 'G4-S-A-19',
  slotId: 'S-A-19',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Tízórai a büfében',
  difficulty: 5,
  scenario: 'Az iskolai büfében **2-féle** szendvics (sajtos, sonkás), **2-féle** gyümölcs (alma, körte) és **3-féle** ital (víz, tea, almalé) kapható.',
  question: 'Hányféle különböző tízórait állíthatunk össze, ha mindegyikből **egyet-egyet** választunk?',
  visual: {
    type: 'treeDiagram',
    root: 'Tízórai',
    levels: [
      {
        label: 'Szendvics',
        branches: ['Sajtos', 'Sonkás']
      },
      {
        label: 'Gyümölcs',
        branches: ['Alma', 'Körte']
      },
      {
        label: 'Ital',
        branches: ['Víz', 'Tea', 'Almalé']
      }
    ]
  },
  options: ['7 féle', '10 féle', '12 féle', '18 féle'],
  answer: '12 féle',
  keywords: ['fadiagram', 'kombinatorika', 'többlépéses'],
  solution: `Szorozzuk össze a választási lehetőségek számát:

1. Szendvics és gyümölcs együtt: 2 · 2 = **4 féle** párosítás.
2. Mindegyikhez 3-féle ital választható: 4 · 3 = **12 féle** tízórai.

*Vigyázz: ha összeadod a számokat (2 + 2 + 3 = 7), nem a párosítások számát kapod!*`
},
{
  id: 'G4-S-A-20',
  slotId: 'S-A-20',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Rajzszakkör és furulya',
  difficulty: 5,
  scenario: 'A 4.b osztályban **26 tanuló** van. Közülük **4** gyerek sem rajzszakkörre, sem furulyára nem jár. **14** gyerek jár rajzszakkörre és **13** gyerek jár furulyára.',
  question: 'Hány gyerek jár **mindkét** szakkörre?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Rajz (14)',
        color: '#f59e0b'
      },
      {
        label: 'Furulya (13)',
        color: '#8b5cf6'
      }
    ],
    regions: {
      onlyA: '',
      both: '?',
      onlyB: '',
      neither: 4
    },
    universe: 26
  },
  options: ['3 fő', '5 fő', '7 fő', '9 fő'],
  answer: '5 fő',
  keywords: ['Venn-diagram', 'metszet', 'halmazok'],
  solution: `1. Számoljuk ki, hány gyerek jár legalább az egyik szakkörre:
26 − 4 = **22 fő**.

2. Ha összeadjuk a két szakkör létszámát: 14 + 13 = **27**.

3. Ez azért több 22-nél, mert akik mindkét szakkörre járnak, kétszer lettek megszámolva:
27 − 22 = **5 fő** jár mindkét szakkörre.

*Ellenőrzés: csak rajz 14 − 5 = 9, mindkettő 5, csak furulya 13 − 5 = 8, egyik sem 4 → 9 + 5 + 8 + 4 = 26!*`
},
{
  id: 'G4-S-A-21',
  slotId: 'S-A-21',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Hiányzó pontszám az átlaghoz',
  difficulty: 6,
  scenario: 'Emma négy kvízjátékon a táblázatban látható pontokat szerezte. Szeretné, ha az **5 játék** átlaga pontosan **14 pont** lenne.',
  question: 'Hány pontot kell szereznie az **5. játékban**?',
  visual: {
    type: 'table',
    caption: 'Emma kvízpontjai',
    headers: ['Játék', '1.', '2.', '3.', '4.', '5.'],
    rows: [
      ['Pontszám', '12', '15', '11', '14', '?']
    ]
  },
  options: ['14 pontot', '16 pontot', '18 pontot', '20 pontot'],
  answer: '18 pontot',
  keywords: ['átlag', 'hiányzó adat', 'visszaszámolás'],
  solution: `1. Ha 5 játék átlaga 14 pont, akkor az 5 játékban összesen ennyi pontot kell szerezni:
5 · 14 = **70 pont**.

2. Az első négy játékban eddig összegyűlt:
12 + 15 + 11 + 14 = **52 pont**.

3. Az 5. játékban még ennyi kell:
70 − 52 = **18 pont**.

*Vigyázz: ha csak 14 pontot szerezne, az átlaga 14 alatt maradna, mert korábban 12-t és 11-et is kapott!*`
},
{
  id: 'G4-S-A-22',
  slotId: 'S-A-22',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.1',
  title: 'Háziállatok az osztályban',
  difficulty: 2,
  scenario: 'Megkérdezték az osztály tanulóit, hány háziállatuk van otthon. A pontdiagramon minden kék pont egy tanulót jelöl.',
  question: 'Hány gyereknek van **legalább 2** háziállata?',
  visual: {
    type: 'dotPlot',
    values: [0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4],
    xMin: 0,
    xMax: 4,
    label: 'Háziállatok száma gyerekenként'
  },
  options: ['3 gyereknek', '5 gyereknek', '6 gyereknek', '8 gyereknek'],
  answer: '6 gyereknek',
  keywords: ['pontdiagram', 'gyakoriság', 'legalább'],
  solution: `A „legalább 2” azt jelenti, hogy **2, 3 vagy 4** háziállata van:

- 2 háziállat: 3 gyerek
- 3 háziállat: 2 gyerek
- 4 háziállat: 1 gyerek

Összesen: 3 + 2 + 1 = **6 gyereknek** van legalább 2 háziállata.

*Vigyázz: a „legalább 2” a 2-est is beleszámítja, nem csak a 3-at és a 4-et!*`
},
{
  id: 'G4-S-A-23',
  slotId: 'S-A-23',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Pingpong-bajnokság',
  difficulty: 6,
  scenario: 'Öt barát (Kati, Laci, Misi, Nóra és Ottó) pingpong-bajnokságot rendez. Mindenki **pontosan egyszer** játszik mindenki mással.',
  question: 'Hány mérkőzést játszanak **összesen**?',
  options: ['8 mérkőzést', '10 mérkőzést', '15 mérkőzést', '20 mérkőzést'],
  answer: '10 mérkőzést',
  keywords: ['párosítás', 'összeszámlálás', 'kombinatorika'],
  solution: `Számoljuk össze a mérkőzéseket úgy, hogy egyet se számoljunk kétszer!

- Kati játszik a másik **4** gyerekkel (4 meccs).
- Laci már játszott Katival, így még **3** új ellenfele marad (3 meccs).
- Misinek még **2** új ellenfele marad (2 meccs).
- Nórának már csak **1** új ellenfele marad, Ottó (1 meccs).

Összesen: 4 + 3 + 2 + 1 = **10 mérkőzés**.

*Vigyázz: az 5 · 4 = 20 minden meccset kétszer számolna (pl. Kati–Laci és Laci–Kati ugyanaz a meccs)!*`
},
{
  id: 'G4-S-A-24',
  slotId: 'S-A-24',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.9',
  thinkingSub: '2.4',
  title: 'Számok három alakzatban',
  difficulty: 6,
  scenario: 'Az ábrán egy kék **téglalap**, egy zöld **kör** és egy piros **háromszög** részben fedi egymást, bennük pedig számok láthatók.',
  question: 'Melyik szám van benne a **téglalapban és a körben is**, de **nincs benne a háromszögben**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 7,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.8, 1.5],
          [6.2, 1.5],
          [6.2, 5.5],
          [0.8, 5.5]
        ],
        fill: 'none',
        stroke: '#2563eb'
      },
      {
        kind: 'circle',
        c: [6, 3.8],
        r: 2.4,
        fill: 'none',
        stroke: '#16a34a'
      },
      {
        kind: 'polygon',
        points: [
          [3, 0.6],
          [9.2, 0.6],
          [6.1, 4.4]
        ],
        fill: 'none',
        stroke: '#dc2626'
      },
      {
        kind: 'text',
        at: [2.2, 3.8],
        text: '12',
        size: 15
      },
      {
        kind: 'text',
        at: [4.5, 4.6],
        text: '18',
        size: 15
      },
      {
        kind: 'text',
        at: [5.2, 2.6],
        text: '25',
        size: 15
      },
      {
        kind: 'text',
        at: [7.4, 4.5],
        text: '31',
        size: 15
      },
      {
        kind: 'text',
        at: [6.8, 2.2],
        text: '44',
        size: 15
      },
      {
        kind: 'text',
        at: [4, 1],
        text: '57',
        size: 15
      }
    ]
  },
  options: ['A 12', 'A 18', 'A 25', 'A 31'],
  answer: 'A 18',
  keywords: ['logika', 'halmazok', 'feltétel'],
  solution: `Vizsgáljuk meg a válaszlehetőségeket sorban:

- **12:** csak a téglalapban van benne (a körön kívül esik).
- **18:** benne van a kék téglalapban és a zöld körben is, és a piros háromszög felett van (tehát nincs benne).
- **25:** mindhárom alakzatban benne van (a háromszögben is!).
- **31:** csak a zöld körben van benne (a téglalapon kívül).

A helyes válasz tehát **a 18**.`
},
{
  id: 'G4-S-A-25',
  slotId: 'S-A-25',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.4',
  thinkingSub: '2.2',
  title: 'Osztálykirándulás — szavazás',
  difficulty: 5,
  scenario: 'A 4.c osztály **28 tanulója** szavazott az osztálykirándulás helyszínéről. A táblázat a kedden leadott **23 szavazatot** mutatja. Szerdán a hiányzó **5 gyerek** is szavazott, és **mind az öten** a **Várra** szavaztak.',
  question: 'Melyik helyszín nyert végül, és hány szavazattal?',
  visual: {
    type: 'frequencyTable',
    caption: 'Keddi szavazatok',
    headers: ['Helyszín', 'Szavazatok'],
    rows: [
      ['Állatkert', 9],
      ['Vár', 6],
      ['Kalandpark', 8]
    ]
  },
  options: [
    'A Vár, 11 szavazattal',
    'Az Állatkert, 9 szavazattal',
    'A Kalandpark, 13 szavazattal',
    'A Vár, 10 szavazattal'
  ],
  answer: 'A Vár, 11 szavazattal',
  keywords: ['gyakorisági táblázat', 'szavazás', 'adatfrissítés'],
  solution: `Adjuk hozzá a szerdai 5 szavazatot a Vár szavazataihoz:

- Állatkert: 9 szavazat
- Vár: 6 + 5 = **11 szavazat**
- Kalandpark: 8 szavazat

Összesen 9 + 11 + 8 = 28 szavazat. A legtöbbet **a Vár** kapta, **11 szavazattal**.`
},
{
  id: 'G4-S-A-26',
  slotId: 'S-A-26',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Számkártyák a dobozban',
  difficulty: 3,
  scenario: 'Egy dobozban az 1-től 9-ig számozott kártyák vannak, minden számból pontosan egy. Csukott szemmel kihúzunk egy kártyát.',
  question: 'Melyik eseménynek **nagyobb az esélye**, és hány kártya tartozik hozzá?',
  visual: {
    type: 'sequence',
    elements: [1, 2, 3, 4, 5, 6, 7, 8, 9]
  },
  options: [
    'Páros számot húzunk (4 kártya)',
    'Páros számot húzunk (5 kártya)',
    'Páratlan számot húzunk (5 kártya)',
    'Egyenlő az esélyük (4-4 kártya)'
  ],
  answer: 'Páratlan számot húzunk (5 kártya)',
  keywords: ['esély', 'páros', 'páratlan', 'számkártya'],
  solution: `Válogassuk szét a kártyákat páros és páratlan számokra!

- Páros számok: 2, 4, 6, 8 → **4 kártya**.
- Páratlan számok: 1, 3, 5, 7, 9 → **5 kártya**.

Mivel a páratlan kártyákból több van (5 > 4), nagyobb az esélye, hogy **páratlan számot húzunk (5 kártya)**.`
},
{
  id: 'G4-S-A-27',
  slotId: 'S-A-27',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Számzár a biciklin',
  difficulty: 4,
  scenario: 'Marci biciklizárján három forgatható tárcsa van. A táblázat mutatja, melyik tárcsán milyen számjegyek szerepelnek.',
  question: 'Hány különböző háromjegyű kód állítható be a záron?',
  visual: {
    type: 'table',
    caption: 'A biciklizár tárcsái',
    headers: ['Tárcsa', 'Választható számjegyek'],
    rows: [
      ['1. tárcsa', '1, 2'],
      ['2. tárcsa', '3, 4, 5'],
      ['3. tárcsa', '8, 9']
    ]
  },
  options: ['7 különböző kód', '10 különböző kód', '12 különböző kód', '18 különböző kód'],
  answer: '12 különböző kód',
  keywords: ['kombinatorika', 'összeszámlálás', 'kód'],
  solution: `Nézzük meg, hányféleképpen választhatunk az egyes tárcsákról:

- 1. tárcsa: 2-féle számjegy
- 2. tárcsa: 3-féle számjegy
- 3. tárcsa: 2-féle számjegy

Összesen: 2 · 3 · 2 = **12 különböző kód**.

*Vigyázz: nem összeadni kell a lehetőségeket (2 + 3 + 2 = 7), hanem összeszorozni!*`
},
{
  id: 'G4-S-A-28',
  slotId: 'S-A-28',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: 'Állatfigurák a polcon',
  difficulty: 4,
  scenario: 'Lili három különböző plüssállatot — egy kutyát, egy cicát és egy nyuszit — szeretne egymás mellé ültetni a polcra.',
  question: 'Hány különböző sorrendben teheti ki őket?',
  options: ['3 sorrendben', '6 sorrendben', '9 sorrendben', '12 sorrendben'],
  answer: '6 sorrendben',
  keywords: ['sorrend', 'permutáció', 'összeszámlálás'],
  solution: `Számoljuk meg lépésről lépésre, melyik helyre hány állat kerülhet:

- Az 1. helyre **3** állat közül választhatunk.
- A 2. helyre a maradék **2** állat közül.
- A 3. helyre a maradék **1** állat kerül.

Összesen: 3 · 2 · 1 = **6 sorrendben**.`
},
{
  id: 'G4-S-A-29',
  slotId: 'S-A-29',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Olvasó- és rajzszakkör',
  difficulty: 3,
  scenario: 'A 4.b osztály 28 tanulójáról készült a Venn-diagram. A számok azt mutatják, hány gyerek jár olvasó- és rajzszakkörre.',
  question: 'Hány tanuló jár **csak** olvasószakkörre?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Olvasószakkör',
        color: '#2563eb'
      },
      {
        label: 'Rajzszakkör',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: '?',
      both: 6,
      onlyB: 8,
      neither: 5
    },
    universe: 28
  },
  options: ['7 tanuló', '9 tanuló', '11 tanuló', '15 tanuló'],
  answer: '9 tanuló',
  keywords: ['Venn-diagram', 'halmaz', 'hiányzó adat'],
  solution: `Először adjuk össze az ábráról leolvasható többi tanulót:
6 + 8 + 5 = 19 tanuló.

Az osztályban összesen 28 tanuló van, ezért a hiányzó részbe:
28 − 19 = **9 tanuló** kerül.

*Vigyázz: a 6 fő mindkét szakkörre jár, őket nem szabad beleszámolni a „csak olvasószakkör” részbe!*`
},
{
  id: 'G4-S-A-30',
  slotId: 'S-A-30',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.3',
  title: 'Iskolai focimeccsek nézői',
  difficulty: 4,
  scenario: 'Az iskolai focibajnokság négy mérkőzésén megszámolták a nézőket. Az eredményeket a táblázat mutatja.',
  question: 'Hány néző volt **átlagosan** egy mérkőzésen?',
  visual: {
    type: 'table',
    caption: 'Nézőszámok a bajnokságon',
    headers: ['Mérkőzés', 'Nézők száma'],
    rows: [
      ['1. meccs', '35 fő'],
      ['2. meccs', '42 fő'],
      ['3. meccs', '38 fő'],
      ['4. meccs', '45 fő']
    ]
  },
  options: ['38 néző', '40 néző', '42 néző', '160 néző'],
  answer: '40 néző',
  keywords: ['átlag', 'táblázat', 'összegzés'],
  solution: `1. Adjuk össze a négy mérkőzés nézőszámát:
35 + 42 + 38 + 45 = 160 néző.

2. Osszuk el a mérkőzések számával (4-gyel):
160 : 4 = **40 néző**.

*Vigyázz: a 160 a négy meccs összes nézője, az átlaghoz el kell osztani 4-gyel!*`
},
{
  id: 'G4-S-A-31',
  slotId: 'S-A-31',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.4',
  title: 'Matekdolgozat jegyei',
  difficulty: 3,
  scenario: 'Az oszlopdiagram a 4.a osztály legutóbbi matekdolgozatának osztályzatait mutatja.',
  question: 'Mennyivel többen kaptak **4-est vagy 5-öst**, mint 2-est vagy 3-ast?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: '2-es',
        value: 2,
        color: '#f59e0b'
      },
      {
        label: '3-as',
        value: 5,
        color: '#3b82f6'
      },
      {
        label: '4-es',
        value: 9,
        color: '#10b981'
      },
      {
        label: '5-ös',
        value: 8,
        color: '#16a34a'
      }
    ],
    xLabel: 'Osztályzat',
    yLabel: 'Tanulók száma (fő)',
    yMax: 10
  },
  options: ['7 tanulóval', '9 tanulóval', '10 tanulóval', '17 tanulóval'],
  answer: '10 tanulóval',
  keywords: ['oszlopdiagram', 'összehasonlítás', 'különbség'],
  solution: `1. A 4-est vagy 5-öst kapott tanulók száma:
9 + 8 = 17 tanuló.

2. A 2-est vagy 3-ast kapott tanulók száma:
2 + 5 = 7 tanuló.

3. A különbség: 17 − 7 = **10 tanulóval** többen.`
},
{
  id: 'G4-S-A-32',
  slotId: 'S-A-32',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Sakkverseny öt gyerekkel',
  difficulty: 6,
  scenario: 'Öt barát — Anna, Bence, Csaba, Dóra és Emma — sakkversenyt rendez. Mindenki pontosan egyszer játszik mindenki mással.',
  question: 'Hány sakkjátszma lesz összesen a versenyen?',
  options: ['5 játszma', '10 játszma', '15 játszma', '20 játszma'],
  answer: '10 játszma',
  keywords: ['párosítás', 'összeszámlálás', 'kombinatorika'],
  solution: `Számoljuk meg sorban az új játszmákat, hogy egyet se számoljunk kétszer!

- Anna játszik a többi **4** gyerekkel.
- Bence már játszott Annával, így neki **3** új ellenfele marad.
- Csabának **2** új ellenfele marad (Dóra és Emma).
- Dóra játszik Emmával: ez **1** játszma.

Összesen: 4 + 3 + 2 + 1 = **10 játszma**.

*Vigyázz: ha 5 · 4 = 20-szal számolsz, minden meccset kétszer számoltál meg (oda-vissza)!*`
},
{
  id: 'G4-S-A-33',
  slotId: 'S-A-33',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.4',
  title: 'Két dobókocka összege',
  difficulty: 5,
  scenario: 'Egy piros és egy kék dobókockával dobunk egyszerre, majd összeadjuk a két kidobott számot.',
  question: 'Az alábbiak közül melyik összegnek a **legnagyobb az esélye**?',
  options: ['A 3-as összegnek', 'A 6-os összegnek', 'A 11-es összegnek', 'A 12-es összegnek'],
  answer: 'A 6-os összegnek',
  keywords: ['dobókocka', 'esély', 'összeg'],
  solution: `Írjuk fel, hányféleképpen kaphatjuk meg az egyes összegeket (piros + kék):

- **3**: 1+2, 2+1 → 2-féle
- **6**: 1+5, 2+4, 3+3, 4+2, 5+1 → **5-féle**
- **11**: 5+6, 6+5 → 2-féle
- **12**: 6+6 → 1-féle

A 6-os összeg jöhet ki a legtöbbféleképpen, ezért **a 6-os összegnek** a legnagyobb az esélye.`
},
{
  id: 'G4-S-A-34',
  slotId: 'S-A-34',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: 'Tízórai az iskolai büfében',
  difficulty: 2,
  scenario: 'Az iskolai büfében 3-féle szendvics (sajtos, sonkás, szalámis) és 4-féle üdítő (alma, narancs, barack, víz) kapható.',
  question: 'Hányféle tízórait állíthatsz össze, ha 1 szendvicset és 1 üdítőt választasz?',
  options: ['7-féle tízórai', '9-féle tízórai', '12-féle tízórai', '16-féle tízórai'],
  answer: '12-féle tízórai',
  keywords: ['párosítás', 'szorzás', 'kombinatorika'],
  solution: `Mind a 3 szendvics mellé 4 különböző üdítő választható:

3 · 4 = **12-féle tízórai**.

*Vigyázz: a 3 + 4 = 7 csak akkor lenne jó, ha vagy szendvicset, vagy üdítőt választhatnál, nem pedig mindkettőt!*`
},
{
  id: 'G4-S-A-35',
  slotId: 'S-A-35',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.2',
  title: 'Színes pörgettyű',
  difficulty: 3,
  scenario: 'A képen látható pörgettyű 8 egyenlő cikkelyre van osztva (K = kék, P = piros, Z = zöld, S = sárga). Megpörgetjük a nyilat.',
  question: 'Melyiknek **nagyobb az esélye**: annak, hogy kék mezőn áll meg, vagy annak, hogy **nem kék** mezőn?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    grid: false,
    shapes: [
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 0,
        end: 45,
        fill: '#3b82f6',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 45,
        end: 90,
        fill: '#ef4444',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 90,
        end: 135,
        fill: '#22c55e',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 135,
        end: 180,
        fill: '#3b82f6',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 180,
        end: 225,
        fill: '#facc15',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 225,
        end: 270,
        fill: '#ef4444',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 270,
        end: 315,
        fill: '#3b82f6',
        stroke: '#1e293b'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 315,
        end: 360,
        fill: '#22c55e',
        stroke: '#1e293b'
      },
      {
        kind: 'text',
        at: [4.43, 3.59],
        text: 'K',
        size: 14
      },
      {
        kind: 'text',
        at: [3.59, 4.43],
        text: 'P',
        size: 14
      },
      {
        kind: 'text',
        at: [2.41, 4.43],
        text: 'Z',
        size: 14
      },
      {
        kind: 'text',
        at: [1.57, 3.59],
        text: 'K',
        size: 14
      },
      {
        kind: 'text',
        at: [1.57, 2.41],
        text: 'S',
        size: 14
      },
      {
        kind: 'text',
        at: [2.41, 1.57],
        text: 'P',
        size: 14
      },
      {
        kind: 'text',
        at: [3.59, 1.57],
        text: 'K',
        size: 14
      },
      {
        kind: 'text',
        at: [4.43, 2.41],
        text: 'Z',
        size: 14
      },
      {
        kind: 'line',
        from: [3, 3],
        to: [3.85, 3.85],
        color: '#0f172a',
        arrow: true,
        width: 3
      },
      {
        kind: 'point',
        at: [3, 3],
        color: '#0f172a'
      }
    ]
  },
  options: [
    'A kéknek nagyobb (3 cikkely)',
    'A nem kéknek nagyobb (5 cikkely)',
    'A nem kéknek nagyobb (4 cikkely)',
    'Egyenlő az esélyük (4-4 cikkely)'
  ],
  answer: 'A nem kéknek nagyobb (5 cikkely)',
  keywords: ['pörgettyű', 'esély', 'ellentétes esemény'],
  solution: `Számoljuk meg a cikkelyeket az ábrán!

- Kék (K) cikkely: **3 db**.
- Nem kék cikkely: 8 − 3 = **5 db** (2 piros, 2 zöld és 1 sárga).

Mivel 5 > 3, **a nem kéknek nagyobb (5 cikkely)** az esélye.`
},
{
  id: 'G4-S-A-36',
  slotId: 'S-A-36',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.4',
  title: 'Napi olvasási idő',
  difficulty: 5,
  scenario: 'Gergő öt napon át feljegyezte, hány percet olvasott délutánonként. Az adatai a táblázatban láthatók.',
  question: 'Mennyi a napi olvasási idők **átlaga**, és mennyi a **terjedelme** (a legnagyobb és a legkisebb érték különbsége)?',
  visual: {
    type: 'table',
    caption: 'Gergő olvasási ideje',
    headers: ['Nap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
    rows: [
      ['Idő (perc)', '15', '25', '20', '35', '25']
    ]
  },
  options: [
    'Átlag: 24 perc, terjedelem: 20 perc',
    'Átlag: 25 perc, terjedelem: 20 perc',
    'Átlag: 24 perc, terjedelem: 15 perc',
    'Átlag: 20 perc, terjedelem: 24 perc'
  ],
  answer: 'Átlag: 24 perc, terjedelem: 20 perc',
  keywords: ['átlag', 'terjedelem', 'táblázat'],
  solution: `1. **Átlag:** Adjuk össze az 5 nap adatait, és osszuk el 5-tel!
15 + 25 + 20 + 35 + 25 = 120 perc.
120 : 5 = **24 perc**.

2. **Terjedelem:** A legnagyobb adat 35 perc, a legkisebb 15 perc.
35 − 15 = **20 perc**.`
},
{
  id: 'G4-S-A-37',
  slotId: 'S-A-37',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Foci és úszás',
  difficulty: 5,
  scenario: 'A 4.c osztályban 24 tanuló van, és mindenki jár legalább az egyik sportra a foci és az úszás közül. Focizik 15 gyerek, úszik 13 gyerek.',
  question: 'Hány tanuló jár **mindkét** sportra?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Foci (15)',
        color: '#16a34a'
      },
      {
        label: 'Úszás (13)',
        color: '#0284c7'
      }
    ],
    regions: {
      both: '?',
      neither: 0
    },
    universe: 24
  },
  options: ['2 tanuló', '4 tanuló', '6 tanuló', '9 tanuló'],
  answer: '4 tanuló',
  keywords: ['Venn-diagram', 'metszet', 'halmaz'],
  solution: `1. Ha összeadjuk a két sport létszámát:
15 + 13 = 28.

2. Az osztályban csak 24 tanuló van. Azért kaptunk 28-at, mert akik mindkét sportra járnak, kétszer lettek megszámolva:
28 − 24 = **4 tanuló** jár mindkettőre.`
},
{
  id: 'G4-S-A-38',
  slotId: 'S-A-38',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.3',
  title: 'Kétbetűs jelszavak',
  difficulty: 3,
  scenario: 'Négy betűkártyánk van: **A, E, K, T**. Kétbetűs jelszavakat rakunk ki belőlük úgy, hogy egy kártyát csak egyszer használhatunk fel (tehát a két betű különböző).',
  question: 'Hány különböző kétbetűs jelszó rakható ki?',
  options: ['8 jelszó', '12 jelszó', '16 jelszó', '24 jelszó'],
  answer: '12 jelszó',
  keywords: ['kombinatorika', 'betűkártyák', 'összeszámlálás'],
  solution: `1. Az első betű **4**-féle lehet (A, E, K vagy T).
2. Mivel ugyanazt a kártyát nem használhatjuk még egyszer, a második betű már csak **3**-féle lehet.

Összesen: 4 · 3 = **12 jelszó**.

*Vigyázz: ha egy betűt kétszer is használhatnánk (pl. AA), akkor lenne 4 · 4 = 16.*`
},
{
  id: 'G4-S-A-39',
  slotId: 'S-A-39',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Kétfeltétes pizza',
  difficulty: 5,
  scenario: 'A pizzériában négy extra feltét közül — kukorica, gomba, sonka, olívabogyó — pontosan **2 különböző** feltétet választhatsz a pizzádra.',
  question: 'Hányféle kétfeltétes pizza rendelhető?',
  options: ['4-féle', '6-féle', '8-féle', '12-féle'],
  answer: '6-féle',
  keywords: ['kombinatorika', 'párosítás', 'sorrend nem számít'],
  solution: `Soroljuk fel a lehetséges párokat (a sorrend nem számít, mert a kukorica–gomba ugyanaz a pizza, mint a gomba–kukorica):

- kukoricával: kukorica–gomba, kukorica–sonka, kukorica–olíva (**3**)
- gombával (új párok): gomba–sonka, gomba–olíva (**2**)
- sonkával (új pár): sonka–olíva (**1**)

Összesen: 3 + 2 + 1 = **6-féle** pizza.`
},
{
  id: 'G4-S-A-40',
  slotId: 'S-A-40',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.4',
  title: 'Nyári tábor turnusai',
  difficulty: 4,
  scenario: 'A csoportosított oszlopdiagram azt mutatja, hány lány és hány fiú vett részt egy nyári tábor három turnusában.',
  question: 'Összesen hány **lánnyal** több táborozott a három turnusban együtt, mint fiúval?',
  visual: {
    type: 'groupedBar',
    categories: ['1. turnus', '2. turnus', '3. turnus'],
    series: [
      {
        name: 'Lányok',
        values: [18, 22, 16],
        color: '#ec4899'
      },
      {
        name: 'Fiúk',
        values: [14, 20, 19],
        color: '#2563eb'
      }
    ],
    yMax: 25,
    yLabel: 'Tanulók (fő)'
  },
  options: ['2 fővel több', '3 fővel több', '4 fővel több', '6 fővel több'],
  answer: '3 fővel több',
  keywords: ['csoportosított oszlopdiagram', 'összegzés', 'különbség'],
  solution: `1. Lányok száma összesen:
18 + 22 + 16 = 56 fő.

2. Fiúk száma összesen:
14 + 20 + 19 = 53 fő.

3. Különbség: 56 − 53 = **3 fővel több** lány táborozott.`
},
{
  id: 'G4-S-A-41',
  slotId: 'S-A-41',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.2',
  thinkingSub: '2.4',
  title: 'Nyáron olvasott könyvek',
  difficulty: 4,
  scenario: 'Négy barát felírta, hány könyvjelet szerzett a nyári olvasóversenyen. Egy jel **2 elolvasott könyvet** jelent.',
  question: 'Átlagosan hány **könyvet** olvasott el egy gyerek?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Bori',
        count: 4,
        unit: 'jel',
        color: '#dbeafe'
      },
      {
        label: 'Máté',
        count: 3,
        unit: 'jel',
        color: '#dcfce7'
      },
      {
        label: 'Nóra',
        count: 5,
        unit: 'jel',
        color: '#fef3c7'
      },
      {
        label: 'Peti',
        count: 4,
        unit: 'jel',
        color: '#fce7f3'
      }
    ]
  },
  options: ['4 könyvet', '6 könyvet', '8 könyvet', '16 könyvet'],
  answer: '8 könyvet',
  keywords: ['piktogram', 'átlag', 'adatábrázolás'],
  solution: `1. Számoljuk össze a jeleket:
4 + 3 + 5 + 4 = 16 jel.

2. Mivel 1 jel 2 könyvet ér, összesen:
16 · 2 = 32 könyvet olvastak el.

3. Négy gyerek átlaga:
32 : 4 = **8 könyvet**.

*Vigyázz: a 4 a jelek átlaga, nem a könyvek száma!*`
},
{
  id: 'G4-S-A-42',
  slotId: 'S-A-42',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.5',
  thinkingSub: '2.3',
  title: 'Piros golyó húzása',
  difficulty: 4,
  scenario: 'Négy nem átlátszó zacskóban piros és fehér golyók vannak a táblázat szerint. Csukott szemmel húzunk egy golyót.',
  question: 'Melyik zacskóból a **legnagyobb az esélye**, hogy piros golyót húzunk?',
  visual: {
    type: 'table',
    caption: 'Golyók a zacskókban',
    headers: ['Zacskó', 'Piros golyó', 'Fehér golyó'],
    rows: [
      ['A zacskó', '2 db', '3 db'],
      ['B zacskó', '2 db', '8 db'],
      ['C zacskó', '2 db', '18 db'],
      ['D zacskó', '2 db', '98 db']
    ]
  },
  options: [
    'Az A zacskóból (5 golyó)',
    'A B zacskóból (10 golyó)',
    'A C zacskóból (20 golyó)',
    'A D zacskóból (100 golyó)'
  ],
  answer: 'Az A zacskóból (5 golyó)',
  keywords: ['valószínűség', 'esély', 'összehasonlítás'],
  solution: `Mind a négy zacskóban ugyanannyi, pontosan **2 piros** golyó van.

Akkor a legnagyobb az esélye a piros golyónak, ha a legkevesebb fehér golyó van mellette (vagyis a legkevesebb az összes golyó):
- A zacskó: 2 + 3 = **5 golyó** (ebből 2 piros)
- B zacskó: 10 golyó, C: 20 golyó, D: 100 golyó.

Ezért **az A zacskóból (5 golyó)** a legnagyobb az esély.`
},
{
  id: 'G4-S-A-43',
  slotId: 'S-A-43',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.2',
  title: 'Kétszeres érmedobás',
  difficulty: 3,
  scenario: 'Kétszer egymás után feldobunk egy pénzérmét. A fadiagram az összes lehetséges kimenetelt mutatja.',
  question: 'Hány olyan lehetséges eredmény van, amelyben **legalább egy Fej** szerepel?',
  visual: {
    type: 'treeDiagram',
    root: 'Dobás',
    levels: [
      {
        label: '1. dobás',
        branches: ['Fej', 'Írás']
      },
      {
        label: '2. dobás',
        branches: ['Fej', 'Írás']
      }
    ]
  },
  options: ['1 eredmény', '2 eredmény', '3 eredmény', '4 eredmény'],
  answer: '3 eredmény',
  keywords: ['fadiagram', 'érmedobás', 'összeszámlálás'],
  solution: `Olvassuk le a fadiagram mind a 4 ágát fentről lefelé:

1. Fej – Fej (van benne Fej ✓)
2. Fej – Írás (van benne Fej ✓)
3. Írás – Fej (van benne Fej ✓)
4. Írás – Írás (nincs benne Fej)

Tehát **3 eredmény** tartalmaz legalább egy Fejet.`
},
{
  id: 'G4-S-A-44',
  slotId: 'S-A-44',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.7',
  thinkingSub: '2.3',
  title: 'Kirándulóutak a kilátóhoz',
  difficulty: 4,
  scenario: 'A Táborból a Kilátóhoz kétféleképpen juthatunk el: az Erdőn át vezető ösvényeken, vagy a közvetlen patak menti úton (kék vonal). Mindig csak előre, a Kilátó felé haladunk.',
  question: 'Hány különböző útvonalon juthatunk el a Táborból a Kilátóhoz?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    grid: false,
    shapes: [
      {
        kind: 'line',
        from: [1, 2.5],
        to: [3, 3.8],
        color: '#16a34a',
        width: 2.5
      },
      {
        kind: 'line',
        from: [3, 3.8],
        to: [5, 3.2],
        color: '#16a34a',
        width: 2.5
      },
      {
        kind: 'line',
        from: [1, 2.5],
        to: [3, 2.3],
        color: '#16a34a',
        width: 2.5
      },
      {
        kind: 'line',
        from: [3, 2.3],
        to: [5, 3.2],
        color: '#16a34a',
        width: 2.5
      },
      {
        kind: 'line',
        from: [5, 3.2],
        to: [7, 4.1],
        color: '#d97706',
        width: 2.5
      },
      {
        kind: 'line',
        from: [7, 4.1],
        to: [9, 2.5],
        color: '#d97706',
        width: 2.5
      },
      {
        kind: 'line',
        from: [5, 3.2],
        to: [9, 2.5],
        color: '#d97706',
        width: 2.5
      },
      {
        kind: 'line',
        from: [5, 3.2],
        to: [7, 2.1],
        color: '#d97706',
        width: 2.5
      },
      {
        kind: 'line',
        from: [7, 2.1],
        to: [9, 2.5],
        color: '#d97706',
        width: 2.5
      },
      {
        kind: 'line',
        from: [1, 2.5],
        to: [5, 0.9],
        color: '#0284c7',
        width: 2.5
      },
      {
        kind: 'line',
        from: [5, 0.9],
        to: [9, 2.5],
        color: '#0284c7',
        width: 2.5
      },
      {
        kind: 'point',
        at: [1, 2.5],
        color: '#1e293b'
      },
      {
        kind: 'point',
        at: [5, 3.2],
        color: '#1e293b'
      },
      {
        kind: 'point',
        at: [9, 2.5],
        color: '#1e293b'
      },
      {
        kind: 'text',
        at: [1, 1.85],
        text: 'Tábor',
        size: 13
      },
      {
        kind: 'text',
        at: [5, 3.85],
        text: 'Erdő',
        size: 13
      },
      {
        kind: 'text',
        at: [9, 1.85],
        text: 'Kilátó',
        size: 13
      },
      {
        kind: 'text',
        at: [5, 0.45],
        text: 'Patak menti út',
        size: 11,
        color: '#0284c7'
      }
    ]
  },
  options: ['5 útvonalon', '6 útvonalon', '7 útvonalon', '8 útvonalon'],
  answer: '7 útvonalon',
  keywords: ['útvonalak', 'eseménygráf', 'összeszámlálás'],
  solution: `1. Számoljuk meg az Erdőn át vezető útvonalakat:
- Táborból az Erdőbe **2** ösvény vezet.
- Az Erdőből a Kilátóhoz **3** ösvény vezet.
Így az Erdőn át 2 · 3 = 6 útvonal van.

2. Ehhez hozzáadjuk a közvetlen patak menti utat:
6 + 1 = **7 útvonalon**.`
},
{
  id: 'G4-S-A-45',
  slotId: 'S-A-45',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.6',
  thinkingSub: '2.4',
  title: 'Futóverseny döntője',
  difficulty: 5,
  scenario: 'A futóverseny döntőjébe négy gyerek jutott: Ádám, Bence, Cili és Dóra. Holtverseny nincs.',
  question: 'Hányféleképpen alakulhat az **első két hely** (az 1. és a 2. helyezett) sorrendje?',
  options: ['6-féleképpen', '8-féleképpen', '12-féleképpen', '16-féleképpen'],
  answer: '12-féleképpen',
  keywords: ['sorrend', 'dobogó', 'kombinatorika'],
  solution: `1. Az 1. helyre a **4** gyerek közül bárki beérhet.
2. A 2. helyre a maradék **3** gyerek közül kerülhet valaki.

Összesen: 4 · 3 = **12-féleképpen**.

*Vigyázz: itt számít a sorrend, mert más eredmény, ha Ádám az első és Bence a második, mint fordítva!*`
},
{
  id: 'G4-S-A-46',
  slotId: 'S-A-46',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.3',
  thinkingSub: '2.2',
  title: 'Pontszámok a kvízen',
  difficulty: 2,
  scenario: 'A pontdiagram azt mutatja, hány pontot szereztek a gyerekek egy 10 pontos természetismeret-kvízen. Minden kék pötty 1 tanulót jelöl.',
  question: 'Melyik volt a **leggyakoribb** pontszám, és hány tanuló érte el?',
  visual: {
    type: 'dotPlot',
    dots: [
      {
        x: 5,
        count: 1
      },
      {
        x: 6,
        count: 2
      },
      {
        x: 7,
        count: 3
      },
      {
        x: 8,
        count: 5
      },
      {
        x: 9,
        count: 3
      },
      {
        x: 10,
        count: 2
      }
    ],
    xMin: 5,
    xMax: 10,
    label: 'Kvíz pontszámok'
  },
  options: ['7 pont (3 tanuló)', '8 pont (5 tanuló)', '9 pont (3 tanuló)', '10 pont (5 tanuló)'],
  answer: '8 pont (5 tanuló)',
  keywords: ['pontdiagram', 'gyakoriság', 'módusz'],
  solution: `Keressük meg azt a számot, amelyik fölött a legmagasabb a pöttyök oszlopa!

A **8** fölött **5 pötty** van, a többi pontszámnál kevesebb (1, 2 vagy 3).

Tehát a leggyakoribb eredmény a **8 pont (5 tanuló)**.`
},
{
  id: 'G4-S-A-47',
  slotId: 'S-A-47',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.8',
  thinkingSub: '2.4',
  title: 'Kedvenc gyümölcsök',
  difficulty: 4,
  scenario: 'A 4.a osztályban megkérdezték a gyerekeket, ki szereti az almát és ki a körtét. Az eredményeket a Venn-diagram mutatja.',
  question: 'Hány tanuló szereti **legalább az egyik** gyümölcsöt (az almát vagy a körtét, vagy mindkettőt)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Alma',
        color: '#ef4444'
      },
      {
        label: 'Körte',
        color: '#eab308'
      }
    ],
    regions: {
      onlyA: 9,
      both: 7,
      onlyB: 6,
      neither: 2
    }
  },
  options: ['15 tanuló', '16 tanuló', '22 tanuló', '24 tanuló'],
  answer: '22 tanuló',
  keywords: ['Venn-diagram', 'unió', 'halmaz'],
  solution: `A „legalább az egyik” azt jelenti, hogy a két körön belüli összes tanulót összeadjuk:

- csak almát szereti: 9 fő
- mindkettőt szereti: 7 fő
- csak körtét szereti: 6 fő

Összesen: 9 + 7 + 6 = **22 tanuló**.

*Vigyázz: a körökön kívüli 2 tanuló egyik gyümölcsöt sem szereti, őket nem szabad beleszámolni!*`
},
{
  id: 'G4-S-A-48',
  slotId: 'S-A-48',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.9',
  thinkingSub: '2.4',
  title: 'Sorban állás a büfénél',
  difficulty: 4,
  scenario: 'Négy barát — Bálint, Csenge, Dávid és Eszter — egymás mögött áll a büfénél. Tudjuk, hogy Csenge Bálint **előtt** áll, Dávid Bálint **mögött** áll, Eszter pedig pontosan Csenge **előtt** áll.',
  question: 'Ki áll a sorban elölről a **harmadik** helyen?',
  options: ['Bálint', 'Csenge', 'Dávid', 'Eszter'],
  answer: 'Bálint',
  keywords: ['logika', 'sorrend', 'reláció'],
  solution: `Rakjuk sorba a gyerekeket elölről hátrafelé az állítások alapján!

1. Csenge Bálint előtt, Dávid pedig Bálint mögött áll → **Csenge, Bálint, Dávid**.
2. Eszter pontosan Csenge előtt áll → **Eszter, Csenge, Bálint, Dávid**.

Elölről számolva a 3. helyen **Bálint** áll.`
},
{
  id: 'G4-S-A-49',
  slotId: 'S-A-49',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.1',
  thinkingSub: '2.4',
  title: 'Iskolai tombola',
  difficulty: 4,
  scenario: 'Az iskolai farsangon négyféle színű tombolajegyet adtak el. Az eladott darabszámokat az oszlopdiagram mutatja. Egy tombolajegy ára **50 Ft**.',
  question: 'Mennyi pénz gyűlt össze **összesen** a tombolajegyekből?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Piros',
        value: 25,
        color: '#ef4444'
      },
      {
        label: 'Kék',
        value: 40,
        color: '#2563eb'
      },
      {
        label: 'Zöld',
        value: 15,
        color: '#16a34a'
      },
      {
        label: 'Sárga',
        value: 20,
        color: '#eab308'
      }
    ],
    xLabel: 'Sorsjegy színe',
    yLabel: 'Eladott darab',
    yMax: 45
  },
  options: ['500 Ft', '4000 Ft', '5000 Ft', '5500 Ft'],
  answer: '5000 Ft',
  keywords: ['oszlopdiagram', 'összegzés', 'szorzás'],
  solution: `1. Először adjuk össze az eladott tombolajegyeket:
25 + 40 + 15 + 20 = 100 darab.

2. Mivel 1 jegy 50 Ft-ba kerül:
100 · 50 = **5000 Ft**.`
},
{
  id: 'G4-S-A-50',
  slotId: 'S-A-50',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'A',
  contentSub: '4.9',
  thinkingSub: '2.4',
  title: 'Ülésrend a kirándulóbuszon',
  difficulty: 6,
  scenario: 'Fanni, Gábor, Hanna és Imre négy egymás melletti ülésen ül a buszban (1., 2., 3., 4. szék balról jobbra). Tudjuk, hogy Imre a 4. széken ül, Fanni nem ül a szélén, Hanna közvetlenül Fanni bal oldalán ül, és Gábor nem ül Imre mellett.',
  question: 'Melyik széken ül **Gábor**?',
  options: ['Az 1. széken', 'A 2. széken', 'A 3. széken', 'A 4. széken'],
  answer: 'Az 1. széken',
  keywords: ['logika', 'kizárás', 'ülésrend'],
  solution: `Haladjunk lépésről lépésre a feltételekkel!

1. **Imre** a **4.** széken ül.
2. **Gábor** nem ül Imre mellett, tehát a 3. széken sem ülhet (csak az 1. vagy a 2. széken).
3. **Fanni** nem ül a szélén (sem az 1., sem a 4. széken), tehát a 2. vagy a 3. széken ül, **Hanna** pedig közvetlenül tőle balra:
   - Ha Hanna az 1., Fanni a 2. széken ülne, akkor Gábornak csak a 3. szék maradna — de ő nem ülhet Imre mellett!
   - Ezért **Hanna** a **2.**, **Fanni** pedig a **3.** széken ül.

Így a sorrend: 1. Gábor, 2. Hanna, 3. Fanni, 4. Imre. Gábor tehát **az 1. széken** ül.`
},
{
  id: 'G4-S-K-01',
  slotId: 'S-K-01',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Ötnapos olvasási átlag',
  difficulty: 5,
  scenario: 'Bence négy napon át felírta, hány oldalt olvasott el a mesekönyvéből. Pénteken is olvasni szeretne, hogy az **5 nap átlaga pontosan 7 oldal** legyen.',
  question: 'Hány oldalt kell elolvasnia pénteken?',
  visual: {
    type: 'barChart',
    xLabel: 'Nap',
    yLabel: 'Oldalszám',
    yMax: 10,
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
      }
    ]
  },
  options: ['5 oldal', '6 oldal', '7 oldal', '8 oldal'],
  answer: '7 oldal',
  keywords: ['átlag', 'hiányzó adat', 'oszlopdiagram'],
  solution: `Ha 5 nap átlaga 7 oldal, akkor 5 nap alatt összesen ennyi oldalt kell elolvasnia:
5 · 7 = **35 oldal**.

Az első négy nap együtt:
6 + 8 + 5 + 9 = **28 oldal**.

Péntekre még ennyi hiányzik:
35 − 28 = **7 oldal**.

*Vigyázz: az első négy nap átlaga is 7 oldal (28 : 4 = 7), ezért pont 7 oldalt kell olvasnia pénteken, hogy az átlag megmaradjon!*`
},
{
  id: 'G4-S-K-02',
  slotId: 'S-K-02',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.1',
  title: 'Úszás és foci az osztályban',
  difficulty: 5,
  scenario: 'A 4.a osztály **26 tanulója** közül 9 gyerek csak úszni jár, 8 csak focizni, 4 pedig egyik sportra sem. A többiek mindkét sportra járnak.',
  question: 'Hány gyerek jár **összesen úszni**?',
  visual: {
    type: 'venn',
    universe: 26,
    sets: [
      {
        label: 'Úszás',
        color: '#2563eb'
      },
      {
        label: 'Foci',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: 9,
      both: '?',
      onlyB: 8,
      neither: 4
    }
  },
  options: ['5 gyerek', '9 gyerek', '14 gyerek', '17 gyerek'],
  answer: '14 gyerek',
  keywords: ['Venn-diagram', 'halmaz', 'metszet'],
  solution: `Először számoljuk ki, hányan járnak mindkét sportra!
A három ismert rész összege: 9 + 8 + 4 = 21 gyerek.
A középső rész (mindkettő): 26 − 21 = **5 gyerek**.

Az úszók köre a „csak úszás” és a „mindkettő” részből áll:
9 + 5 = **14 gyerek**.

*Vigyázz: a 9 csak azokat mutatja, akik kizárólag úsznak — a középen lévő 5 gyereket is hozzá kell adni!*`
},
{
  id: 'G4-S-K-03',
  slotId: 'S-K-03',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.1',
  thinkingSub: '3.5',
  title: 'Kedvenc gyümölcs a két negyedikben',
  difficulty: 5,
  scenario: 'A 4.a és a 4.b osztályban megszavazták a kedvenc gyümölcsöt. Mindenki pontosan egy gyümölcsre szavazott.',
  question: 'Melyik állítás **IGAZ** a diagram alapján?',
  visual: {
    type: 'groupedBar',
    categories: ['Alma', 'Körte', 'Banán'],
    yMax: 15,
    yLabel: 'Szavazat (fő)',
    series: [
      {
        name: '4.a',
        values: [12, 6, 10],
        color: '#2563eb'
      },
      {
        name: '4.b',
        values: [8, 9, 11],
        color: '#f59e0b'
      }
    ]
  },
  options: [
    'A 4.a osztályba többen járnak, mint a 4.b-be.',
    'A két osztályban együtt a banán kapta a legtöbb szavazatot.',
    'A körtét a két osztályban együtt pontosan 12-en választották.',
    'Az almára a 4.b-ben többen szavaztak, mint a 4.a-ban.'
  ],
  answer: 'A két osztályban együtt a banán kapta a legtöbb szavazatot.',
  keywords: ['csoportosított oszlopdiagram', 'állítás értékelése', 'összehasonlítás'],
  solution: `Ellenőrizzük sorban az állításokat!

- 4.a létszáma: 12 + 6 + 10 = 28 fő; 4.b létszáma: 8 + 9 + 11 = 28 fő → egyenlők, tehát az első állítás hamis.
- Összes szavazat gyümölcsönként:
  - Alma: 12 + 8 = 20 fő
  - Körte: 6 + 9 = 15 fő
  - Banán: 10 + 11 = **21 fő** → valóban a banán kapta a legtöbbet!
- A körte 15 szavazatot kapott (nem 12-t), az almára pedig a 4.a-ban szavaztak többen (12 > 8).

*Vigyázz: az egyes oszlopok közül a 4.a almája a legmagasabb (12), de a két osztályt együtt kell összeadni!*`
},
{
  id: 'G4-S-K-04',
  slotId: 'S-K-04',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Elmosódott pontszám a társasjátékban',
  difficulty: 6,
  scenario: 'Zsófi négy fordulóban játszott társasjátékot, de a 2. forduló pontszáma elmosódott. Annyit tud, hogy a négy forduló **átlaga 15 pont** lett.',
  question: 'Hány pontot szerzett Zsófi a 2. fordulóban?',
  visual: {
    type: 'table',
    caption: 'Zsófi pontszámai',
    headers: ['Forduló', '1.', '2.', '3.', '4.'],
    rows: [
      ['Pontszám', '14', '?', '18', '16']
    ]
  },
  options: ['10 pont', '12 pont', '14 pont', '15 pont'],
  answer: '12 pont',
  keywords: ['átlag', 'hiányzó adat', 'táblázat'],
  solution: `A négy forduló átlaga 15 pont, ezért összesen ennyi pontot szerzett:
4 · 15 = **60 pont**.

A három ismert forduló összege:
14 + 18 + 16 = **48 pont**.

A hiányzó 2. forduló pontszáma:
60 − 48 = **12 pont**.

*Vigyázz: sokan csak a három látható szám átlagát számolják ki (16), pedig mind a 4 fordulóval kell számolni!*`
},
{
  id: 'G4-S-K-05',
  slotId: 'S-K-05',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Golyók hozzáadása a zacskóhoz',
  difficulty: 4,
  scenario: 'Egy nem átlátszó zacskóban 3 piros és 7 kék golyó van. Marci csak piros golyókat tehet még bele, hogy csukott szemmel **nagyobb legyen az esélye a piros** golyó kihúzására, mint a kékére.',
  question: '**Legalább hány** piros golyót kell még a zacskóba tennie?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Piros golyó',
        count: 3,
        unit: 'db',
        color: '#fee2e2'
      },
      {
        label: 'Kék golyó',
        count: 7,
        unit: 'db',
        color: '#dbeafe'
      }
    ]
  },
  options: ['4 golyót', '5 golyót', '7 golyót', '8 golyót'],
  answer: '5 golyót',
  keywords: ['valószínűség', 'esély', 'összehasonlítás'],
  solution: `Akkor nagyobb a piros kihúzásának esélye, ha **több** piros golyó van a zacskóban, mint kék.

Mivel 7 kék golyó van, legalább **8 piros** golyóra van szükség.
Már van benne 3 piros, ezért még ennyit kell beletenni:
8 − 3 = **5 golyót**.

*Vigyázz: ha csak 4 pirosat teszel hozzá, akkor 7 piros és 7 kék lesz — ilyenkor egyenlő az esély, nem nagyobb!*`
},
{
  id: 'G4-S-K-06',
  slotId: 'S-K-06',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Uzsonna a büféből',
  difficulty: 5,
  scenario: 'A büfében 3-féle szendvics (sajtos, sonkás, vajas) és 3-féle ital (tea, kakaó, almalé) közül választhatunk egy-egy darabot. Peti azonban **a sonkás szendvics mellé nem kér kakaót**, a többi párosítás mind jó neki.',
  question: 'Hányféle uzsonnát állíthat össze Peti?',
  visual: {
    type: 'treeDiagram',
    root: 'Uzsonna',
    levels: [
      {
        label: 'Szendvics',
        branches: ['Sajtos', 'Sonkás', 'Vajas']
      },
      {
        label: 'Ital',
        branches: ['Tea', 'Kakaó', 'Almalé']
      }
    ]
  },
  options: ['6-féle', '7-féle', '8-féle', '9-féle'],
  answer: '8-féle',
  keywords: ['kombinatorika', 'fadiagram', 'feltétel'],
  solution: `Feltétel nélkül mind a 3 szendvicshez 3-féle italt választhatna:
3 · 3 = **9-féle** uzsonna.

Ebből pontosan **1** párosítás (sonkás szendvics + kakaó) esik ki:
9 − 1 = **8-féle** uzsonna marad.

*Vigyázz: a többi szendvics mellé továbbra is kérhet kakaót, és a sonkás mellé is kérhet teát vagy almalevet!*`
},
{
  id: 'G4-S-K-07',
  slotId: 'S-K-07',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Állatkerti kirándulás',
  difficulty: 6,
  scenario: 'Egy **25 fős** osztály állatkertben járt. **14 gyerek** megnézte a zsiráfokat, **14 gyerek** megnézte a pingvineket, és **6 gyerek** mindkettőt látta.',
  question: 'Hány gyerek **nem nézte meg egyiket sem**?',
  visual: {
    type: 'venn',
    universe: 25,
    sets: [
      {
        label: 'Zsiráf',
        color: '#f59e0b'
      },
      {
        label: 'Pingvin',
        color: '#2563eb'
      }
    ],
    regions: {
      onlyA: '?',
      both: 6,
      onlyB: '?',
      neither: '?'
    }
  },
  options: ['2 gyerek', '3 gyerek', '4 gyerek', '6 gyerek'],
  answer: '3 gyerek',
  keywords: ['Venn-diagram', 'két halmaz', 'kívüliek'],
  solution: `Számoljuk ki először, hányan láttak csak egyféle állatot!

- Csak zsiráf: 14 − 6 = **8 gyerek**.
- Csak pingvin: 14 − 6 = **8 gyerek**.

Legalább az egyik állatot megnézte:
8 + 6 + 8 = **22 gyerek**.

Aki egyiket sem nézte meg:
25 − 22 = **3 gyerek**.

*Vigyázz: ne add össze egyszerűen a 14 + 14-et (28), mert a középen lévő 6 gyereket akkor kétszer számolnád!*`
},
{
  id: 'G4-S-K-08',
  slotId: 'S-K-08',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.4',
  thinkingSub: '3.5',
  title: 'Melyik csapat dobott jobban?',
  difficulty: 6,
  scenario: 'A két csapat célba dobott. A Zöld csapat kapitánya büszkén mondja: „Mi 45 pontot szereztünk, a Kékek csak 40-et, tehát egy főre nézve is mi dobtunk jobban!”',
  question: 'Igaza van-e a Zöld csapat kapitányának?',
  visual: {
    type: 'comparison',
    items: [
      {
        label: 'Kék csapat (4 fő)',
        formula: 'Pontok: 8, 10, 12, 10',
        result: 'Összesen: 40 pont'
      },
      {
        label: 'Zöld csapat (5 fő)',
        formula: 'Pontok: 9, 9, 9, 9, 9',
        result: 'Összesen: 45 pont'
      }
    ]
  },
  options: [
    'Igen, mert a Zöld csapat 5 ponttal többet szerzett összesen.',
    'Nem, mert a Kék csapat átlaga 10 pont, a Zöldé csak 9 pont.',
    'Nem, mert a két csapat átlaga egyenlő.',
    'Igen, mert a Zöld csapatban mindenki ugyanannyit dobott.'
  ],
  answer: 'Nem, mert a Kék csapat átlaga 10 pont, a Zöldé csak 9 pont.',
  keywords: ['átlag', 'összehasonlítás', 'indoklás'],
  solution: `A két csapatban nem ugyanannyian vannak (4 fő és 5 fő), ezért az **átlagot** kell összehasonlítani!

- Kék csapat átlaga: 40 : 4 = **10 pont/fő**.
- Zöld csapat átlaga: 45 : 5 = **9 pont/fő**.

A Kék csapat egy főre jutó eredménye jobb (10 > 9), tehát a kapitánynak **nincs igaza**.

*Vigyázz: különböző létszámú csapatokat nem igazságos pusztán az összpontszám alapján összehasonlítani!*`
},
{
  id: 'G4-S-K-09',
  slotId: 'S-K-09',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.2',
  thinkingSub: '3.5',
  title: 'Szavazás az osztálypólóról',
  difficulty: 4,
  scenario: 'Az osztálykirándulásra közös pólószínt választottak a gyerekek. Mindenki pontosan egyszer szavazott.',
  question: 'Melyik állítás **HAMIS** a diagram alapján?',
  visual: {
    type: 'barChart',
    xLabel: 'Pólószín',
    yLabel: 'Szavazat (db)',
    yMax: 14,
    bars: [
      {
        label: 'Kék',
        value: 12,
        color: '#2563eb'
      },
      {
        label: 'Piros',
        value: 6,
        color: '#ef4444'
      },
      {
        label: 'Zöld',
        value: 4,
        color: '#16a34a'
      },
      {
        label: 'Sárga',
        value: 2,
        color: '#eab308'
      }
    ]
  },
  options: [
    'Pontosan a gyerekek fele a kék pólóra szavazott.',
    'A piros pólóra kétszer annyian szavaztak, mint a zöldre.',
    'A zöldre és a sárgára együtt ugyanannyian szavaztak, mint a pirosra.',
    'Összesen 24 gyerek szavazott.'
  ],
  answer: 'A piros pólóra kétszer annyian szavaztak, mint a zöldre.',
  keywords: ['oszlopdiagram', 'állítás értékelése', 'adatleolvasás'],
  solution: `Számoljuk ki először az összes szavazatot:
12 + 6 + 4 + 2 = **24 gyerek** → a 4. állítás igaz.

- Kék: 12 szavazat, ami pontosan a 24 fele → az 1. állítás igaz.
- Zöld + Sárga = 4 + 2 = 6, ami egyenlő a pirossal (6) → a 3. állítás igaz.
- A zöld 4 szavazatot kapott, ennek a kétszerese 2 · 4 = 8 lenne, de a piros csak 6-ot kapott → tehát a **2. állítás hamis**.

*Vigyázz: a kérdés a HAMIS állítást keresi — mindig olvasd el pontosan, igazat vagy hamisat kérnek!*`
},
{
  id: 'G4-S-K-10',
  slotId: 'S-K-10',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Könyvkölcsönzés a pontdiagramon',
  difficulty: 6,
  scenario: 'A pontdiagram megmutatja, hogy egy **10 fős** olvasókör tagjai hány könyvet kölcsönöztek ki a hónapban (1 pötty = 1 gyerek).',
  question: 'Hány könyvet kellene még együtt kikölcsönözniük, hogy a 10 gyerek **átlaga 4 könyv** legyen?',
  visual: {
    type: 'dotPlot',
    xMin: 1,
    xMax: 5,
    label: 'Kölcsönzött könyvek száma (db)',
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
        count: 2
      },
      {
        x: 4,
        count: 3
      },
      {
        x: 5,
        count: 1
      }
    ]
  },
  options: ['4 könyvet', '8 könyvet', '10 könyvet', '14 könyvet'],
  answer: '10 könyvet',
  keywords: ['pontdiagram', 'átlag', 'gyakoriság'],
  solution: `Számoljuk össze, hány könyvet kölcsönöztek eddig összesen!

- 1 könyv: 1 · 1 = 1
- 2 könyv: 3 · 2 = 6
- 3 könyv: 2 · 3 = 6
- 4 könyv: 3 · 4 = 12
- 5 könyv: 1 · 5 = 5

Eddig összesen: 1 + 6 + 6 + 12 + 5 = **30 könyv**.

Ahhoz, hogy 10 gyerek átlaga 4 könyv legyen, összesen 10 · 4 = **40 könyv** kell.
Még ennyi hiányzik: 40 − 30 = **10 könyv**.

*Vigyázz: nem a pöttyök számát (10), hanem a könyvek számát kell összeadni!*`
},
{
  id: 'G4-S-K-11',
  slotId: 'S-K-11',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.6',
  title: 'Vízfesték és zsírkréta',
  difficulty: 7,
  scenario: 'Egy **24 fős** rajzszakkörön minden gyerek fest vízfestékkel vagy rajzol zsírkrétával (van, aki mindkettővel). **16 gyerek** használ vízfestéket, és **13 gyerek** használ zsírkrétát.',
  question: 'Hány gyerek használ **csak vízfestéket** (zsírkrétát nem)?',
  options: ['5 gyerek', '8 gyerek', '11 gyerek', '16 gyerek'],
  answer: '11 gyerek',
  keywords: ['halmaz', 'metszet', 'logika'],
  solution: `Ha összeadjuk a két csoportot: 16 + 13 = **29**.
Mivel összesen csak 24 gyerek van, a többletet azok adják, akiket mindkét csoportban megszámoltunk:
29 − 24 = **5 gyerek** használ mindkettőt.

A vízfestékes 16 gyerekből vegyük el a mindkettőt használó 5-öt:
16 − 5 = **11 gyerek** használ csak vízfestéket.

*Vigyázz: az 5 a mindkettőt használók száma, de a kérdés a „csak vízfestéket” használókra kérdez rá!*`
},
{
  id: 'G4-S-K-12',
  slotId: 'S-K-12',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Kétjegyű páros számok kártyákból',
  difficulty: 6,
  scenario: 'A négy számkártyából (`2`, `5`, `7`, `8`) **kétjegyű páros számokat** rakunk ki. Egy számban minden kártyát legfeljebb egyszer használhatunk fel.',
  question: 'Hány különböző kétjegyű páros számot tudunk kirakni?',
  visual: {
    type: 'sequence',
    elements: ['2', '5', '7', '8']
  },
  options: ['4 darab', '6 darab', '8 darab', '12 darab'],
  answer: '6 darab',
  keywords: ['kombinatorika', 'páros szám', 'számkártya'],
  solution: `Egy szám akkor páros, ha az **egyesek helyén** páros számjegy áll.
A kártyák közül csak a **2** és a **8** páros (2 lehetőség).

- Ha **2** áll hátul, elé a maradék 3 kártya kerülhet: 52, 72, 82 (3 szám).
- Ha **8** áll hátul, elé a maradék 3 kártya kerülhet: 28, 58, 78 (3 szám).

Összesen 3 · 2 = **6 darab** kétjegyű páros szám rakható ki.

*Vigyázz: egy kártyát nem használhatsz fel kétszer, ezért a 22 és a 88 nem számít bele!*`
},
{
  id: 'G4-S-K-13',
  slotId: 'S-K-13',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.1',
  title: 'Futóverseny sorrendje',
  difficulty: 5,
  scenario: 'Négy barát (Ádám, Bori, Csaba, Dóra) futóversenyen indult, holtverseny nem volt. Bori gyorsabb volt Ádámnál, de lassabb Dóránál. Csaba nem lett utolsó, Ádám előtt ért célba, de Bori mögött.',
  question: 'Ki ért célba **harmadiknak**?',
  options: ['Ádám', 'Bori', 'Csaba', 'Dóra'],
  answer: 'Csaba',
  keywords: ['logikai sorrend', 'kizárás', 'állítások'],
  solution: `Rakjuk sorba a futókat a leggyorsabbtól a leglassabbig!

1. Bori gyorsabb Ádámnál, de lassabb Dóránál → **Dóra, Bori, Ádám** (ez a három sorrendje).
2. Csaba Bori mögött, de Ádám előtt ért célba → Csaba pontosan **Bori és Ádám közé** kerül.

A teljes sorrend:
1. Dóra, 2. Bori, **3. Csaba**, 4. Ádám.

Tehát **Csaba** ért célba harmadiknak.

*Vigyázz: a „gyorsabb” elöl van a sorrendben (kisebb sorszám), a „lassabb” hátul!*`
},
{
  id: 'G4-S-K-14',
  slotId: 'S-K-14',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Utak az iskolába',
  difficulty: 5,
  scenario: 'Gergő **Otthonról** a **Parkon** át mehet az **Iskolába**: a Parkig 3 ösvény, onnan az Iskoláig 2 ösvény vezet. Ezen kívül van 1 közvetlen zöld bicikliút is Otthonról az Iskolába, amely elkerüli a Parkot.',
  question: 'Hány különböző útvonalon juthat el Gergő **Otthonról az Iskolába** (mindig előre haladva)?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    grid: false,
    shapes: [
      {
        kind: 'line',
        from: [1, 2.8],
        to: [3, 4.1],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3, 4.1],
        to: [5, 2.8],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1, 2.8],
        to: [5, 2.8],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1, 2.8],
        to: [3, 1.5],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [3, 1.5],
        to: [5, 2.8],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [5, 2.8],
        to: [7, 3.9],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [7, 3.9],
        to: [9, 2.8],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [5, 2.8],
        to: [7, 1.7],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [7, 1.7],
        to: [9, 2.8],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [1, 2.8],
        to: [5, 0.5],
        color: '#16a34a',
        dashed: true
      },
      {
        kind: 'line',
        from: [5, 0.5],
        to: [9, 2.8],
        color: '#16a34a',
        dashed: true
      },
      {
        kind: 'point',
        at: [1, 2.8],
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [5, 2.8],
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [9, 2.8],
        color: '#0f172a'
      },
      {
        kind: 'text',
        at: [1, 3.5],
        text: 'Otthon',
        size: 12
      },
      {
        kind: 'text',
        at: [5, 3.5],
        text: 'Park',
        size: 12
      },
      {
        kind: 'text',
        at: [9, 3.5],
        text: 'Iskola',
        size: 12
      },
      {
        kind: 'text',
        at: [5, 0.15],
        text: 'Bicikliút',
        size: 11,
        color: '#16a34a'
      }
    ]
  },
  options: ['5 útvonalon', '6 útvonalon', '7 útvonalon', '8 útvonalon'],
  answer: '7 útvonalon',
  keywords: ['útvonal', 'gráf', 'összeszámlálás'],
  solution: `Bontsuk két esetre az utakat!

1. **A Parkon át:** a 3 első ösvény mindegyikét összeköthetjük a 2 második ösvény bármelyikével → 3 · 2 = **6 útvonal**.
2. **A Parkot elkerülve:** a közvetlen zöld bicikliút még **1 útvonal**.

Összesen: 6 + 1 = **7 útvonal**.

*Vigyázz: a 3 és a 2 ösvényt össze kell szorozni (3 · 2 = 6), nem összeadni, a külön bicikliutat viszont hozzáadjuk!*`
},
{
  id: 'G4-S-K-15',
  slotId: 'S-K-15',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.5',
  title: 'Melyik pörgettyűvel érdemes játszani?',
  difficulty: 5,
  scenario: 'A játékban akkor nyersz, ha a pörgettyű **kék** mezőn áll meg. Az **A** pörgettyű 4 egyenlő szeletből áll (2 kék), a **B** pörgettyű 8 egyenlő szeletből áll (3 kék).',
  question: 'Melyik pörgettyűvel nagyobb az esélyed a nyerésre, és miért?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    grid: false,
    shapes: [
      {
        kind: 'sector',
        c: [2.5, 2.2],
        r: 1.7,
        start: 0,
        end: 90,
        fill: '#60a5fa'
      },
      {
        kind: 'sector',
        c: [2.5, 2.2],
        r: 1.7,
        start: 90,
        end: 180,
        fill: '#fde047'
      },
      {
        kind: 'sector',
        c: [2.5, 2.2],
        r: 1.7,
        start: 180,
        end: 270,
        fill: '#60a5fa'
      },
      {
        kind: 'sector',
        c: [2.5, 2.2],
        r: 1.7,
        start: 270,
        end: 360,
        fill: '#fde047'
      },
      {
        kind: 'text',
        at: [2.5, 4.4],
        text: 'A pörgettyű',
        size: 13
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 0,
        end: 45,
        fill: '#60a5fa'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 45,
        end: 90,
        fill: '#fde047'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 90,
        end: 135,
        fill: '#60a5fa'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 135,
        end: 180,
        fill: '#fde047'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 180,
        end: 225,
        fill: '#fde047'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 225,
        end: 270,
        fill: '#60a5fa'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 270,
        end: 315,
        fill: '#fde047'
      },
      {
        kind: 'sector',
        c: [7.5, 2.2],
        r: 1.7,
        start: 315,
        end: 360,
        fill: '#fde047'
      },
      {
        kind: 'text',
        at: [7.5, 4.4],
        text: 'B pörgettyű',
        size: 13
      }
    ]
  },
  options: [
    'Az A-val, mert annak pontosan a fele kék, a B-nek kevesebb mint a fele.',
    'A B-vel, mert azon 3 kék szelet van, az A-n pedig csak 2.',
    'Mindkettővel ugyanakkora az esély, mert mindkettőn két szín van.',
    'A B-vel, mert azon több szelet van összesen.'
  ],
  answer: 'Az A-val, mert annak pontosan a fele kék, a B-nek kevesebb mint a fele.',
  keywords: ['valószínűség', 'pörgettyű', 'esély összehasonlítása'],
  solution: `Hasonlítsuk össze, a kör mekkora része kék!

- Az **A** pörgettyűn 4 egyenlő szeletből 2 kék — ez pontosan a kör **fele** (ugyanannyi kék, mint sárga).
- A **B** pörgettyűn 8 egyenlő szeletből csak 3 kék és 5 sárga — ez **kevesebb, mint a fele** (a fele 4 szelet lenne).

Ezért az **A pörgettyűvel** nagyobb az esély a kékre!

*Vigyázz: nem a kék szeletek darabszáma számít, hanem hogy a teljes kör mekkora részét fedik le!*`
},
{
  id: 'G4-S-K-16',
  slotId: 'S-K-16',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Új játékos a kosárcsapatban',
  difficulty: 6,
  scenario: 'Egy kosárlabdacsapat **5 játékosának** átlagos magassága **140 cm**. Csatlakozik hozzájuk egy 6. játékos, aki **152 cm** magas.',
  question: 'Mennyi lett a 6 játékos **új átlagmagassága**?',
  options: ['141 cm', '142 cm', '144 cm', '146 cm'],
  answer: '142 cm',
  keywords: ['átlag', 'új elem', 'osztás'],
  solution: `Számoljuk ki az 5 játékos összmagasságát:
5 · 140 = **700 cm**.

Adjuk hozzá a 6. játékos magasságát:
700 + 152 = **852 cm**.

Osszuk el a 6 játékos között egyenlően:
852 : 6 = **142 cm**.

*Vigyázz: nem a 140 és a 152 felét (146 cm) kell venni, mert a 140 cm öt gyerek átlaga, a 152 cm pedig csak egy gyereké!*`
},
{
  id: 'G4-S-K-17',
  slotId: 'S-K-17',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Kutyák és macskák a 4.c-ben',
  difficulty: 6,
  scenario: 'A 4.c osztály **28 tanulóját** megkérdezték, kinek van otthon kutyája vagy macskája. A diagramról hiányzik a „csak macskája van” szám.',
  question: 'Hány gyereknek van **pontosan egyféle** háziállata (vagy csak kutyája, vagy csak macskája)?',
  visual: {
    type: 'venn',
    universe: 28,
    sets: [
      {
        label: 'Kutya',
        color: '#b45309'
      },
      {
        label: 'Macska',
        color: '#7c3aed'
      }
    ],
    regions: {
      onlyA: 7,
      both: 4,
      onlyB: '?',
      neither: 6
    }
  },
  options: ['11 gyereknek', '15 gyereknek', '18 gyereknek', '22 gyereknek'],
  answer: '18 gyereknek',
  keywords: ['Venn-diagram', 'halmaz', 'hiányzó adat'],
  solution: `Először számoljuk ki a hiányzó „csak macska” részt!
A három ismert rész összege: 7 + 4 + 6 = 17 gyerek.
Csak macskája van: 28 − 17 = **11 gyereknek**.

Most adjuk össze a „csak kutya” és a „csak macska” részt:
7 + 11 = **18 gyereknek** van pontosan egyféle háziállata.

*Vigyázz: a 11 csak a macskások száma, a 22-ben pedig benne van a 4 „mindkettő” is!*`
},
{
  id: 'G4-S-K-18',
  slotId: 'S-K-18',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Kerékpárzár kódja',
  difficulty: 6,
  scenario: 'Nóri kerékpárzárjának kódja **egy betűből** (A, B, C vagy D) és **egy számjegyből** (1, 2, 3, 4 vagy 5) áll. Nóri a **B betűt nem** szereti, a számjegyek közül pedig **csak páratlant** szeretne választani.',
  question: 'Hány különböző kódot választhat Nóri?',
  options: ['6-féle', '9-féle', '12-féle', '20-féle'],
  answer: '9-féle',
  keywords: ['kombinatorika', 'kód', 'feltétel'],
  solution: `Nézzük meg külön, hány jó betű és hány jó számjegy van!

- Betűk (A, B, C, D közül a B kiesik): **3-féle** (A, C, D).
- Páratlan számjegyek (1, 2, 3, 4, 5 közül): **3-féle** (1, 3, 5).

Minden jó betűhöz bármelyik jó számjegy választható:
3 · 3 = **9-féle** kód.

*Vigyázz: a jó betűk és jó számjegyek számát össze kell szorozni (3 · 3 = 9), nem összeadni (3 + 3 = 6)!*`
},
{
  id: 'G4-S-K-19',
  slotId: 'S-K-19',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.6',
  title: 'Két kártya összege',
  difficulty: 6,
  scenario: 'Az asztalon négy lefordított kártya van: `1`, `2`, `3`, `4`. Dávid csukott szemmel felfordít **két** kártyát, és összeadja a rajtuk lévő számokat.',
  question: 'Melyik eseménynek **nagyobb az esélye**: az összeg páros, vagy az összeg páratlan?',
  visual: {
    type: 'sequence',
    elements: ['1', '2', '3', '4']
  },
  options: [
    'A páros összegnek nagyobb az esélye.',
    'A páratlan összegnek nagyobb az esélye.',
    'Mindkettőnek pontosan ugyanakkora az esélye.',
    'Lehetetlen páros összeget kapni.'
  ],
  answer: 'A páratlan összegnek nagyobb az esélye.',
  keywords: ['valószínűség', 'esetek felsorolása', 'páros és páratlan'],
  solution: `Írjuk fel az összes lehetséges kártyapárt és az összegüket!

- 1 + 2 = 3 (páratlan)
- 1 + 3 = 4 (páros)
- 1 + 4 = 5 (páratlan)
- 2 + 3 = 5 (páratlan)
- 2 + 4 = 6 (páros)
- 3 + 4 = 7 (páratlan)

A 6 lehetséges párból **4 ad páratlan** és csak **2 ad páros** összeget.
Tehát a **páratlan összegnek nagyobb az esélye**.

*Vigyázz: bár 2 páros és 2 páratlan kártya van, két kártyát nem tudsz önmagával párba állítani, ezért több a páratlan összeg!*`
},
{
  id: 'G4-S-K-20',
  slotId: 'S-K-20',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.6',
  title: 'Útkeresés lezárt kereszteződéssel',
  difficulty: 7,
  scenario: 'A rácsos térképen **A**-tól **B**-ig csak **jobbra** és **felfelé** lépve haladhatunk a rácsvonalakon. A piros **X**-szel jelölt kereszteződés le van zárva, azon nem mehetünk át.',
  question: 'Hány különböző útvonalon juthatunk el **A**-tól **B**-ig?',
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
        label: 'X',
        color: '#ef4444'
      }
    ]
  },
  options: ['3 útvonalon', '4 útvonalon', '6 útvonalon', '10 útvonalon'],
  answer: '4 útvonalon',
  keywords: ['útvonal', 'rács', 'feltételes összeszámlálás'],
  solution: `Soroljuk fel rendszerezetten a lehetséges utakat (J = jobbra, F = fel), elkerülve az X pontot!

- Ha **felfelé** indulunk, az első kereszteződésből nem mehetünk jobbra (ott van X), ezért muszáj még egyszer felfelé mennünk, majd háromszor jobbra:
  1. **F − F − J − J − J**
- Ha **jobbra** indulunk, az első kereszteződésből nem mehetünk felfelé (ott van X), ezért muszáj még egyszer jobbra mennünk. A (2; 0) pontból háromféleképpen érhetünk B-be:
  2. **J − J − F − F − J**
  3. **J − J − F − J − F**
  4. **J − J − J − F − F**

Összesen **4 útvonalon** juthatunk el A-tól B-ig.

*Vigyázz: lezárás nélkül 10 út lenne, de az X pont 6 utat elvág!*`
},
{
  id: 'G4-S-K-21',
  slotId: 'S-K-21',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Két csapat közös gesztenyeátlaga',
  difficulty: 6,
  scenario: 'A Sünik csapatában **4 gyerek** átlagosan **20 gesztenyét**, a Mókusok csapatában **6 gyerek** átlagosan **30 gesztenyét** gyűjtött.',
  question: 'Hány gesztenye jut **átlagosan egy gyerekre**, ha a két csapatot összevonjuk?',
  visual: {
    type: 'table',
    caption: 'Gesztenyegyűjtés eredményei',
    headers: ['Csapat', 'Gyerekek száma', 'Átlag fejenként'],
    rows: [
      ['Sünik', '4 fő', '20 db'],
      ['Mókusok', '6 fő', '30 db']
    ]
  },
  options: ['24 db', '25 db', '26 db', '28 db'],
  answer: '26 db',
  keywords: ['átlag', 'összesítés', 'táblázat'],
  solution: `Számoljuk ki, hány gesztenyét gyűjtöttek a csapatok összesen!

- Sünik: 4 · 20 = **80 db**.
- Mókusok: 6 · 30 = **180 db**.

Együtt: 80 + 180 = **260 db** gesztenye.
Gyerekek száma együtt: 4 + 6 = **10 fő**.

Közös átlag: 260 : 10 = **26 db**.

*Vigyázz: nem a 20 és a 30 felét (25 db) kapjuk, mert a Mókusok többen vannak, így a 30-as átlag jobban „húzza felfelé” a közös átlagot!*`
},
{
  id: 'G4-S-K-22',
  slotId: 'S-K-22',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Arany oklevél az olvasóversenyen',
  difficulty: 4,
  scenario: 'Arany oklevelet az a tanuló kap, aki **legalább 5 könyvet** elolvasott, **írt olvasónaplót**, **és nem késett** a leadással.',
  question: 'Ki kap arany oklevelet a táblázat alapján?',
  visual: {
    type: 'table',
    caption: 'Olvasóverseny adatai',
    headers: ['Tanuló', 'Elolvasott könyv', 'Írt olvasónaplót?', 'Késett?'],
    rows: [
      ['Anna', '6 db', 'Igen', 'Nem'],
      ['Balázs', '8 db', 'Nem', 'Nem'],
      ['Cili', '5 db', 'Igen', 'Igen'],
      ['Dávid', '4 db', 'Igen', 'Nem']
    ]
  },
  options: ['Csak Anna', 'Anna és Cili', 'Anna és Dávid', 'Anna és Balázs'],
  answer: 'Csak Anna',
  keywords: ['logikai feltétel', 'táblázat', 'kizárás'],
  solution: `Ellenőrizzük mindhárom feltételt minden gyereknél!

- **Anna:** 6 könyv (legalább 5 ✓), írt naplót (✓), nem késett (✓) → **kap oklevelet!**
- **Balázs:** 8 könyv (✓), de **nem írt** olvasónaplót (✗).
- **Cili:** 5 könyv (✓), írt naplót (✓), de **késett** (✗).
- **Dávid:** csak 4 könyvet olvasott (kevesebb mint 5 ✗).

Tehát **csak Anna** kap arany oklevelet.

*Vigyázz: mindhárom feltételnek egyszerre kell teljesülnie — ha akár egy is hiányzik, nem jár az oklevél!*`
},
{
  id: 'G4-S-K-23',
  slotId: 'S-K-23',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: 'Kétgombócos fagyi',
  difficulty: 6,
  scenario: 'A fagyizóban **5-féle íz** van: csoki, vanília, eper, citrom és pisztácia. Lili **két különböző ízű** gombócot kér egy tölcsérbe (nem számít, melyik kerül alulra és melyik felülre).',
  question: 'Hány különböző kétgombócos fagyit kérhet Lili?',
  options: ['8-féle', '10-féle', '15-féle', '20-féle'],
  answer: '10-féle',
  keywords: ['kombinatorika', 'párosítás', 'összeszámlálás'],
  solution: `Párosítsuk sorban az ízeket úgy, hogy egyetlen párt se számoljunk kétszer!

- A **csokihoz** választható: vanília, eper, citrom, pisztácia (**4 pár**).
- A **vaníliához** (a csoki már volt): eper, citrom, pisztácia (**3 pár**).
- Az **eperhez** (ami még nem volt): citrom, pisztácia (**2 pár**).
- A **citromhoz** (ami még nem volt): pisztácia (**1 pár**).

Összesen: 4 + 3 + 2 + 1 = **10-féle** fagyi.

*Vigyázz: ha 5 · 4 = 20-at számolsz, minden ízpárt kétszer számoltál meg (pl. csoki–eper és eper–csoki ugyanaz)!*`
},
{
  id: 'G4-S-K-24',
  slotId: 'S-K-24',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.6',
  title: 'Melyik dobozban van a csoki?',
  difficulty: 7,
  scenario: `Három zárt doboz közül **pontosan az egyikben** van csoki. A dobozokon lévő feliratok közül **csak egy igaz**, a másik kettő hamis:
- **Piros doboz:** „A csoki ebben a dobozban van.”
- **Kék doboz:** „A csoki nem ebben a dobozban van.”
- **Zöld doboz:** „A csoki nem a piros dobozban van.”`,
  question: 'Melyik dobozban van a csoki?',
  visual: {
    type: 'figure',
    width: 10,
    height: 3.4,
    grid: false,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [0.4, 0.4],
          [3.1, 0.4],
          [3.1, 2.4],
          [0.4, 2.4]
        ],
        fill: '#fee2e2',
        stroke: '#dc2626',
        label: '?'
      },
      {
        kind: 'polygon',
        points: [
          [3.65, 0.4],
          [6.35, 0.4],
          [6.35, 2.4],
          [3.65, 2.4]
        ],
        fill: '#dbeafe',
        stroke: '#2563eb',
        label: '?'
      },
      {
        kind: 'polygon',
        points: [
          [6.9, 0.4],
          [9.6, 0.4],
          [9.6, 2.4],
          [6.9, 2.4]
        ],
        fill: '#dcfce7',
        stroke: '#16a34a',
        label: '?'
      },
      {
        kind: 'text',
        at: [1.75, 2.9],
        text: 'Piros doboz',
        size: 12,
        color: '#dc2626'
      },
      {
        kind: 'text',
        at: [5, 2.9],
        text: 'Kék doboz',
        size: 12,
        color: '#2563eb'
      },
      {
        kind: 'text',
        at: [8.25, 2.9],
        text: 'Zöld doboz',
        size: 12,
        color: '#16a34a'
      }
    ]
  },
  options: ['A piros dobozban', 'A kék dobozban', 'A zöld dobozban', 'Nem lehet eldönteni'],
  answer: 'A kék dobozban',
  keywords: ['igazmondó rejtvény', 'logika', 'esetvizsgálat'],
  solution: `Próbáljuk ki mind a három lehetőséget, és számoljuk meg, hány felirat igaz!

1. **Ha a pirosban van:** a Piros felirat igaz, a Kék is igaz (tényleg nincs a kékben), a Zöld hamis → **2 igaz** (nem jó!).
2. **Ha a kékben van:** a Piros hamis, a Kék hamis (hiszen ott van!), a Zöld igaz (tényleg nincs a pirosban) → **pontosan 1 igaz** (JÓ!).
3. **Ha a zöldben van:** a Piros hamis, a Kék igaz, a Zöld igaz → **2 igaz** (nem jó!).

Tehát a csoki biztosan **a kék dobozban** van.

*Vigyázz: nem elég ránézésre tippelni — mindig próbáld végig mindhárom esetet!*`
},
{
  id: 'G4-S-K-25',
  slotId: 'S-K-25',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Testvérek a családi napon',
  difficulty: 5,
  scenario: 'A 4.b osztály 24 tanulóját megkérdezték, hány testvérük van. A családi napra minden negyedikes elhozza az **összes testvérét** is.',
  question: 'Hány **gyerek** lesz ott összesen a családi napon (a 4.b-sek és a testvéreik együtt)?',
  visual: {
    type: 'frequencyTable',
    caption: 'Testvérek száma a 4.b osztályban',
    headers: ['Testvérek száma', 'Gyerekek száma'],
    rows: [
      ['0 testvér', 6],
      ['1 testvér', 10],
      ['2 testvér', 5],
      ['3 testvér', 3]
    ]
  },
  options: ['29 gyerek', '30 gyerek', '48 gyerek', '53 gyerek'],
  answer: '53 gyerek',
  keywords: ['gyakorisági táblázat', 'összesítés', 'szorzás'],
  solution: `Először számoljuk ki, hány **testvér** érkezik összesen!

- 6 gyereknek 0 testvére van: 6 · 0 = 0
- 10 gyereknek 1 testvére van: 10 · 1 = 10
- 5 gyereknek 2 testvére van: 5 · 2 = 10
- 3 gyereknek 3 testvére van: 3 · 3 = 9

Testvérek száma együtt: 0 + 10 + 10 + 9 = **29 testvér**.

Ne felejtsük ki magukat a negyedikeseket sem (24 fő):
24 + 29 = **53 gyerek** lesz összesen a családi napon.

*Vigyázz: a 29 csak a testvérek száma — a 4.b-s gyerekeket is hozzá kell adni!*`
},
{
  id: 'G4-S-K-26',
  slotId: 'S-K-26',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Sakkverseny — hátralévő játszmák',
  difficulty: 5,
  scenario: 'Öt barát (**Ádám, Bence, Csaba, Dóra, Eszter**) házi sakkversenyt rendez. Mindenki pontosan egyszer játszik mindenkivel. Az ábrán a vonalak azt mutatják, melyik **4 játszmát** játszották már le.',
  question: 'Hány játszma van még hátra a versenyből?',
  visual: {
    type: 'figure',
    width: 8,
    height: 6,
    shapes: [
      {
        kind: 'line',
        from: [4, 5],
        to: [6.5, 3.3],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [4, 5],
        to: [1.5, 3.3],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [6.5, 3.3],
        to: [5.5, 1],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'line',
        from: [1.5, 3.3],
        to: [5.5, 1],
        color: '#2563eb',
        width: 2.5
      },
      {
        kind: 'point',
        at: [4, 5],
        label: 'Ádám',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [6.5, 3.3],
        label: 'Bence',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [5.5, 1],
        label: 'Csaba',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [2.5, 1],
        label: 'Dóra',
        color: '#1e40af'
      },
      {
        kind: 'point',
        at: [1.5, 3.3],
        label: 'Eszter',
        color: '#1e40af'
      }
    ]
  },
  options: ['4 játszma', '5 játszma', '6 játszma', '10 játszma'],
  answer: '6 játszma',
  keywords: ['gráf', 'élek száma', 'összeszámlálás', 'kézfogás'],
  solution: `Számoljuk ki először, hány játszma van **összesen** 5 gyerek között:
- Ádám 4 másik gyerekkel játszik,
- Bence még 3 új ellenféllel,
- Csaba még 2-vel,
- Dóra még 1-gyel (Eszterrel).

Összesen: 4 + 3 + 2 + 1 = **10 játszma**.

Ebből 4 játszmát már lejátszottak, tehát hátra van:
10 − 4 = **6 játszma**.

*Vigyázz: a 10 az összes játszma száma, ebből még ki kell vonni a már lejátszott 4-et!*`
},
{
  id: 'G4-S-K-27',
  slotId: 'S-K-27',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Osztálykirándulás — igaz állítás',
  difficulty: 6,
  scenario: 'A két negyedik osztály tanulói szavaztak, hova menjenek kirándulni. Mindenki pontosan egy helyre szavazott, az eredményeket a táblázat mutatja.',
  question: 'Melyik állítás **IGAZ** a táblázat alapján?',
  visual: {
    type: 'frequencyTable',
    caption: 'Kirándulási szavazás',
    headers: ['Helyszín', 'Szavazatok (fő)'],
    rows: [
      ['Állatkert', 14],
      ['Planetárium', 9],
      ['Vár', 11],
      ['Botanikus kert', 6]
    ]
  },
  options: [
    'Az Állatkertet és a Botanikus kertet együtt pontosan a gyerekek fele választotta',
    'A Planetáriumot és a Várat együtt kevesebben választották, mint az Állatkertet',
    'Az Állatkertet több mint kétszer annyian választották, mint a Planetáriumot',
    'A Várra 4-gyel többen szavaztak, mint a Botanikus kertre'
  ],
  answer: 'Az Állatkertet és a Botanikus kertet együtt pontosan a gyerekek fele választotta',
  keywords: ['táblázat', 'állítások értékelése', 'logika'],
  solution: `Összesen 14 + 9 + 11 + 6 = **40 gyerek** szavazott, ennek a fele 40 : 2 = **20 fő**.

Ellenőrizzük az állításokat:
- Állatkert + Botanikus kert: 14 + 6 = **20 fő** → ez pontosan a 40 fele, tehát **IGAZ**!
- Planetárium + Vár: 9 + 11 = 20 fő, ami több, mint 14 (hamis).
- A Planetárium kétszerese: 2 · 9 = 18, az Állatkert csak 14 (hamis).
- Vár és Botanikus kert különbsége: 11 − 6 = 5 fő, nem 4 (hamis).

*Vigyázz: mindig ellenőrizd mind a négy állítást számolással, ne csak ránézésre!*`
},
{
  id: 'G4-S-K-28',
  slotId: 'S-K-28',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.1',
  thinkingSub: '3.1',
  title: 'Könyvkölcsönzés két hónapban',
  difficulty: 5,
  scenario: 'Az iskolai könyvtárban feljegyezték, hány könyvet kölcsönöztek ki a gyerekek októberben és novemberben négy témakörből.',
  question: 'Összesen hány könyvvel **többet** kölcsönöztek novemberben, mint októberben?',
  visual: {
    type: 'groupedBar',
    categories: ['Mese', 'Kaland', 'Állatok', 'Képregény'],
    series: [
      {
        name: 'Október',
        color: '#3b82f6',
        values: [18, 24, 15, 21]
      },
      {
        name: 'November',
        color: '#f59e0b',
        values: [22, 19, 25, 24]
      }
    ],
    yMax: 40,
    yLabel: 'Kölcsönzések (db)'
  },
  options: ['10 könyvvel', '12 könyvvel', '15 könyvvel', '17 könyvvel'],
  answer: '12 könyvvel',
  keywords: ['csoportosított oszlopdiagram', 'összehasonlítás', 'adatgyűjtés'],
  solution: `Adjuk össze külön a két hónap kölcsönzéseit:
- Október: 18 + 24 + 15 + 21 = **78 könyv**
- November: 22 + 19 + 25 + 24 = **90 könyv**

A különbség: 90 − 78 = **12 könyvvel** több.

*Vigyázz: a Kaland könyveknél novemberben kevesebbet kölcsönöztek (19 < 24), ezért a növekedéseket nem szabad egyszerűen összeadni a csökkenés levonása nélkül!*`
},
{
  id: 'G4-S-K-29',
  slotId: 'S-K-29',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Üveggolyók — egyenlő esély',
  difficulty: 6,
  scenario: 'Egy átlátszatlan zacskóban **6 piros**, **5 kék** és **7 zöld** üveggolyó van. Anna először kivesz **2 zöld** golyót, majd annyi **piros** golyót tesz még bele, hogy csukott szemmel húzva a piros és a nem piros golyó esélye pontosan egyforma legyen.',
  question: 'Hány piros golyót kell a zacskóba tennie Annának?',
  options: ['2 piros golyót', '4 piros golyót', '6 piros golyót', '10 piros golyót'],
  answer: '4 piros golyót',
  keywords: ['valószínűség', 'egyenlő esély', 'zacskó'],
  solution: `Számoljuk ki, hány **nem piros** golyó marad a zacskóban, miután Anna kivesz 2 zöldet:
- zöld marad: 7 − 2 = 5 golyó
- kék marad: 5 golyó
- nem piros összesen: 5 + 5 = **10 golyó**

Akkor egyforma a piros és a nem piros esélye, ha pirosból is **10** van a zacskóban.
Mivel most 6 piros van, még be kell tennie: 10 − 6 = **4 piros golyót**.

*Vigyázz: ha elfelejted kivonni a 2 kivett zöld golyót, tévesen 6-ot kapsz!*`
},
{
  id: 'G4-S-K-30',
  slotId: 'S-K-30',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Vegyes páros váltófutás',
  difficulty: 5,
  scenario: 'A 4.a osztályból **4 lány** és **3 fiú** jelentkezett a vegyes páros váltóra (egy pár 1 lányból és 1 fiúból áll). Van köztük **2 testvérpár** (1-1 fiú és lány), és a szabály szerint testvérek nem alkothatnak egy párt.',
  question: 'Hány különböző szabályos vegyes párt állíthat össze a tanár?',
  options: ['7 pár', '9 pár', '10 pár', '12 pár'],
  answer: '10 pár',
  keywords: ['kombinatorika', 'párképzés', 'feltétel'],
  solution: `Először számoljuk meg az összes lehetséges lány–fiú párt megkötés nélkül:
4 · 3 = **12 pár**.

Ebből 2 testvérpár nem indulhat együtt, ezért levonjuk őket:
12 − 2 = **10 pár**.

*Vigyázz: a 4 + 3 = 7 csak a gyerekek száma, a párok számához szorozni kell!*`
},
{
  id: 'G4-S-K-31',
  slotId: 'S-K-31',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Háromjegyű páratlan számok',
  difficulty: 6,
  scenario: 'Zolinak négy számkártyája van: **1, 3, 4** és **6**. Ezekből választ ki hármat, és különböző számjegyekből álló, háromjegyű **páratlan** számokat rak ki.',
  question: 'Hány különböző háromjegyű páratlan számot tud kirakni Zoli?',
  options: ['6 szám', '8 szám', '12 szám', '24 szám'],
  answer: '12 szám',
  keywords: ['kombinatorika', 'számképzés', 'páratlan'],
  solution: `Egy szám akkor páratlan, ha az utolsó (egyesek helyén álló) számjegye páratlan: itt csak az **1** vagy a **3** lehet.

- Ha **1**-re végződik, a maradék 3 kártyából (3, 4, 6) az első helyre 3-féle, a másodikra 2-féle kerülhet: 3 · 2 = **6 szám** (341, 361, 431, 461, 631, 641).
- Ha **3**-ra végződik, ugyanígy 3 · 2 = **6 szám** (143, 163, 413, 463, 613, 643).

Összesen: 6 + 6 = **12 szám**.

*Vigyázz: a 24 az összes háromjegyű szám darabszáma, a fele páros, a fele páratlan!*`
},
{
  id: 'G4-S-K-32',
  slotId: 'S-K-32',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.5',
  title: 'Két szerencsekerék összehasonlítása',
  difficulty: 5,
  scenario: 'Marci akkor nyer, ha a mutató **zöld** cikkelyen áll meg. Az **A keréken** 8 egyforma cikkelyből 3 zöld, a **B keréken** 4 egyforma cikkelyből 2 zöld.',
  question: 'Melyik keréken nagyobb az esélye a zöldre, és miért?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    shapes: [
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 0,
        end: 45,
        fill: '#22c55e',
        stroke: '#166534'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 45,
        end: 90,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 90,
        end: 135,
        fill: '#22c55e',
        stroke: '#166534'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 135,
        end: 180,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 180,
        end: 225,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 225,
        end: 270,
        fill: '#22c55e',
        stroke: '#166534'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 270,
        end: 315,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'sector',
        c: [2.5, 2.7],
        r: 1.7,
        start: 315,
        end: 360,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'text',
        at: [2.5, 0.4],
        text: 'A kerék (8-ból 3 zöld)',
        size: 13
      },
      {
        kind: 'sector',
        c: [7.5, 2.7],
        r: 1.7,
        start: 0,
        end: 90,
        fill: '#22c55e',
        stroke: '#166534'
      },
      {
        kind: 'sector',
        c: [7.5, 2.7],
        r: 1.7,
        start: 90,
        end: 180,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'sector',
        c: [7.5, 2.7],
        r: 1.7,
        start: 180,
        end: 270,
        fill: '#22c55e',
        stroke: '#166534'
      },
      {
        kind: 'sector',
        c: [7.5, 2.7],
        r: 1.7,
        start: 270,
        end: 360,
        fill: '#f1f5f9',
        stroke: '#475569'
      },
      {
        kind: 'text',
        at: [7.5, 0.4],
        text: 'B kerék (4-ből 2 zöld)',
        size: 13
      }
    ]
  },
  options: [
    'A B keréken, mert a fele zöld, míg az A keréken kevesebb mint a fele',
    'Az A keréken, mert azon 3 zöld cikkely van, a B-n pedig csak 2',
    'Egyforma az esély, mert mindkettőn van zöld és fehér rész is',
    'Az A keréken, mert azon összesen több cikkely van'
  ],
  answer: 'A B keréken, mert a fele zöld, míg az A keréken kevesebb mint a fele',
  keywords: ['valószínűség', 'szerencsekerék', 'esély összehasonlítása'],
  solution: `Hasonlítsuk össze, mekkora része zöld a két keréknek!
- A **B keréken** 4 cikkelyből 2 zöld: ez pontosan a kerék **fele** (ha minden cikkelyt kettévágnánk, 8-ból 4 lenne zöld).
- Az **A keréken** 8 cikkelyből csak **3** zöld, ami kevesebb, mint a fele (a fele 4 lenne).

Ezért a **B keréken** nagyobb az esélye a zöldre.

*Vigyázz: nem a zöld cikkelyek darabszáma számít egyedül, hanem az, hogy a teljes kerék mekkora részét foglalják el!*`
},
{
  id: 'G4-S-K-33',
  slotId: 'S-K-33',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Kerékpárutak a fagyizóig',
  difficulty: 6,
  scenario: 'Az iskolától a parkig **3** kerékpárút, a parktól a tópartig **2** út, a tóparttól a fagyizóig pedig **2** sétány vezet. A parktól a fagyizóig van **1** közvetlen rövidítő út is, amely nem érinti a tópartot.',
  question: 'Hány különböző útvonalon juthat el Bori az iskolától a fagyizóig, ha végig előre halad?',
  visual: {
    type: 'figure',
    width: 10,
    height: 5,
    shapes: [
      {
        kind: 'line',
        from: [1, 2.5],
        to: [2.5, 3.6],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [2.5, 3.6],
        to: [4, 2.5],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1, 2.5],
        to: [4, 2.5],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [1, 2.5],
        to: [2.5, 1.4],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [2.5, 1.4],
        to: [4, 2.5],
        color: '#2563eb'
      },
      {
        kind: 'line',
        from: [4, 2.5],
        to: [5.2, 3.3],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [5.2, 3.3],
        to: [6.5, 2.5],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [4, 2.5],
        to: [5.2, 1.7],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [5.2, 1.7],
        to: [6.5, 2.5],
        color: '#16a34a'
      },
      {
        kind: 'line',
        from: [6.5, 2.5],
        to: [7.8, 3.3],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [7.8, 3.3],
        to: [9, 2.5],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [6.5, 2.5],
        to: [7.8, 1.7],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [7.8, 1.7],
        to: [9, 2.5],
        color: '#f59e0b'
      },
      {
        kind: 'line',
        from: [4, 2.5],
        to: [6.5, 0.7],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'line',
        from: [6.5, 0.7],
        to: [9, 2.5],
        color: '#ef4444',
        dashed: true
      },
      {
        kind: 'point',
        at: [1, 2.5],
        label: 'Iskola',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [4, 2.5],
        label: 'Park',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [6.5, 2.5],
        label: 'Tópart',
        color: '#0f172a'
      },
      {
        kind: 'point',
        at: [9, 2.5],
        label: 'Fagyizó',
        color: '#ef4444'
      }
    ]
  },
  options: ['8 útvonal', '12 útvonal', '13 útvonal', '15 útvonal'],
  answer: '15 útvonal',
  keywords: ['eseménygráf', 'útvonalak', 'szorzási szabály'],
  solution: `Bontsuk két esetre aszerint, hogy Bori érinti-e a tópartot!

1. **A tóparton át:** Iskola → Park (3) → Tópart (2) → Fagyizó (2):
   3 · 2 · 2 = **12 útvonal**.
2. **A rövidítő úton:** Iskola → Park (3) → Fagyizó közvetlenül (1):
   3 · 1 = **3 útvonal**.

Összesen: 12 + 3 = **15 útvonal**.

*Vigyázz: a rövidítő út eléréséhez is 3-féleképpen juthat el a parkig, ezért nem 12 + 1 = 13, hanem 12 + 3 = 15!*`
},
{
  id: 'G4-S-K-34',
  slotId: 'S-K-34',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Papírgyűjtés — hiányzó adat az átlagból',
  difficulty: 5,
  scenario: 'Luca 5 napon át vitt papírt az iskolai gyűjtésre. Az első négy nap adatait a táblázat mutatja. Azt szeretné, ha az 5 nap **átlaga pontosan 14 kg** lenne.',
  question: 'Hány kilogramm papírt kell bevinnie pénteken?',
  visual: {
    type: 'table',
    caption: 'Luca papírgyűjtése',
    headers: ['Nap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
    rows: [
      ['Mennyiség', '12 kg', '15 kg', '11 kg', '14 kg', '?']
    ]
  },
  options: ['14 kg', '16 kg', '18 kg', '20 kg'],
  answer: '18 kg',
  keywords: ['átlag', 'hiányzó adat', 'táblázat'],
  solution: `Ha az 5 nap átlaga 14 kg, akkor az 5 nap alatt összesen ennyi papírt kell bevinnie:
5 · 14 = **70 kg**.

Az első négy napon eddig bevitt:
12 + 15 + 11 + 14 = **52 kg**.

Péntekre ennyi hiányzik még:
70 − 52 = **18 kg**.

*Vigyázz: ha pénteken csak 14 kg-ot vinne, az átlag kevesebb lenne 14 kg-nál, mert hétfőn és szerdán is kevesebbet vitt!*`
},
{
  id: 'G4-S-K-35',
  slotId: 'S-K-35',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.5',
  title: 'Ki ette meg az utolsó linzert?',
  difficulty: 7,
  scenario: `Eltűnt az utolsó linzer a tányérról. Három testvér közül pontosan **egy** ette meg, és csak **egyikük mond igazat**, a másik kettő nem:
- **Dávid:** „Én nem ettem meg.”
- **Emma:** „Dávid ette meg.”
- **Fanni:** „Én nem ettem meg.”`,
  question: 'Ki ette meg a linzert?',
  options: ['Dávid', 'Emma', 'Fanni', 'Nem dönthető el'],
  answer: 'Fanni',
  keywords: ['logika', 'igazmondás', 'esetvizsgálat'],
  solution: `Próbáljuk ki mindhárom esetet, és számoljuk meg, hányan mondanak igazat!

- **Ha Dávid ette meg:** Dávid nem mond igazat, de Emma (igaz) és Fanni (igaz) is igazat mond → 2 igaz, ez nem jó.
- **Ha Emma ette meg:** Dávid (igaz) és Fanni (igaz) igazat mond, Emma nem → 2 igaz, ez sem jó.
- **Ha Fanni ette meg:** Dávid igazat mond, Emma nem, Fanni sem → pontosan **1 igaz**!

Tehát **Fanni** ette meg a linzert.

*Vigyázz: ha csak Emma mondatából indulsz ki, könnyű Dávidra tippelni, de akkor Fanni is igazat mondana!*`
},
{
  id: 'G4-S-K-36',
  slotId: 'S-K-36',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.2',
  title: 'Betűkockák — „BABA”',
  difficulty: 4,
  scenario: 'Petinek 4 betűkockája van: **B, A, B, A**. Mind a négy kockát egymás mellé rakva 4 betűs „szavakat” (akár értelmetleneket is) állít össze belőlük.',
  question: 'Hány különböző 4 betűs „szót” tud kirakni Peti?',
  options: ['4 szó', '6 szó', '8 szó', '12 szó'],
  answer: '6 szó',
  keywords: ['kombinatorika', 'ismétlődő betűk', 'összeszámlálás'],
  solution: `Írjuk fel sorban az összes különböző elrendezést aszerint, hogy hová kerül a két **B** betű:
1. **BB**AA (1. és 2. helyen)
2. **B**A**B**A (1. és 3. helyen)
3. **B**AA**B** (1. és 4. helyen)
4. A**BB**A (2. és 3. helyen)
5. A**B**A**B** (2. és 4. helyen)
6. AA**BB** (3. és 4. helyen)

Összesen **6 szó** rakható ki.

*Vigyázz: a két B és a két A egyforma, ezért felcserélésükkel nem kapunk új szót!*`
},
{
  id: 'G4-S-K-37',
  slotId: 'S-K-37',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: 'Csapatkapitány és helyettes',
  difficulty: 6,
  scenario: 'A vetélkedőre 5 gyerek jelentkezett: **3 lány** (Blanka, Cili, Éva) és **2 fiú** (Ákos, Dani). Közülük választanak **1 csapatkapitányt** és **1 helyettest** (ugyanaz a gyerek nem lehet mindkettő). A csapatkapitány csak lány lehet, a helyettes viszont bárki a maradék négy gyerek közül.',
  question: 'Hányféleképpen választható ki a csapatkapitány és a helyettese?',
  options: ['7-féleképpen', '10-féleképpen', '12-féleképpen', '20-féleképpen'],
  answer: '12-féleképpen',
  keywords: ['kombinatorika', 'feltételes kiválasztás', 'szorzási szabály'],
  solution: `Válasszuk ki először a csapatkapitányt, majd a helyettest:
- A csapatkapitány csak lány lehet, erre **3** lehetőség van (Blanka, Cili vagy Éva).
- Miután a kapitányt kiválasztottuk, a többi **4** gyerek közül bárki lehet a helyettes.

Összesen: 3 · 4 = **12-féleképpen**.

*Vigyázz: a helyettes nem csak fiú lehet, a másik két lány közül is választható, ezért nem 3 · 2 = 6!*`
},
{
  id: 'G4-S-K-38',
  slotId: 'S-K-38',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.1',
  title: 'Két pénzérme — ki nyer többször?',
  difficulty: 5,
  scenario: 'Peti és Sári egyszerre feldob **két pénzérmét** (egy 10 forintosat és egy 20 forintosat). Peti akkor nyer, ha **két egyforma** oldal jön ki. Sári akkor nyer, ha **legalább egy fej** jön ki.',
  question: 'Kinek nagyobb az esélye a nyerésre, és hányféle kimenetellel nyer?',
  options: [
    'Sárinak, mert 3 kimenetellel nyer, Peti csak 2-vel',
    'Petinek, mert 3 kimenetellel nyer, Sári csak 2-vel',
    'Egyforma az esélyük, mert mindketten 2 kimenetellel nyernek',
    'Sárinak, mert mind a 4 kimenetellel nyer'
  ],
  answer: 'Sárinak, mert 3 kimenetellel nyer, Peti csak 2-vel',
  keywords: ['valószínűség', 'pénzérme', 'kimenetel', 'esély'],
  solution: `Írjuk fel mind a **4** egyforma esélyű kimenetelt (10 Ft; 20 Ft):
1. (Fej; Fej)
2. (Fej; Írás)
3. (Írás; Fej)
4. (Írás; Írás)

- **Peti** (két egyforma): (Fej; Fej) és (Írás; Írás) → **2 kimenetel**.
- **Sári** (legalább egy fej): (Fej; Fej), (Fej; Írás) és (Írás; Fej) → **3 kimenetel**.

Tehát **Sárinak** nagyobb az esélye (3 kimenetel a 2 ellenében).

*Vigyázz: a (Fej; Írás) és az (Írás; Fej) két külön kimenetel, ezért nem 3, hanem 4 eset van összesen!*`
},
{
  id: 'G4-S-K-39',
  slotId: 'S-K-39',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.4',
  thinkingSub: '3.2',
  title: 'Sportnap — évfolyamok összehasonlítása',
  difficulty: 6,
  scenario: 'A csoportosított oszlopdiagram azt mutatja, hány lány és hány fiú vett részt az iskolai sportnapon a 3–6. évfolyamból.',
  question: 'Hány fővel több tanuló vett részt a **legnépesebb** évfolyamból, mint a **legkevesebb** résztvevőt adó évfolyamból?',
  visual: {
    type: 'groupedBar',
    categories: ['3. évf.', '4. évf.', '5. évf.', '6. évf.'],
    series: [
      {
        name: 'Lányok',
        color: '#ec4899',
        values: [16, 22, 18, 24]
      },
      {
        name: 'Fiúk',
        color: '#2563eb',
        values: [20, 18, 24, 14]
      }
    ],
    yMax: 40,
    yLabel: 'Tanulók (fő)'
  },
  options: ['4 fővel', '6 fővel', '8 fővel', '10 fővel'],
  answer: '6 fővel',
  keywords: ['csoportosított oszlopdiagram', 'terjedelem', 'összesítés'],
  solution: `Számoljuk ki minden évfolyam összes résztvevőjét:
- 3. évf.: 16 + 20 = **36 fő** (legkevesebb)
- 4. évf.: 22 + 18 = **40 fő**
- 5. évf.: 18 + 24 = **42 fő** (legtöbb)
- 6. évf.: 24 + 14 = **38 fő**

A különbség a legtöbb és a legkevesebb között:
42 − 36 = **6 fővel** több.

*Vigyázz: a legmagasabb egyes oszlop 24, a legalacsonyabb 14 (különbségük 10), de a kérdés az évfolyamok összlétszámáról szól!*`
},
{
  id: 'G4-S-K-40',
  slotId: 'S-K-40',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Két dobókocka összege',
  difficulty: 6,
  scenario: 'Két hagyományos, 6 oldalú dobókockával dobunk egyszerre, és összeadjuk a két dobott számot.',
  question: 'A felsorolt összegek közül melyiknek a **legnagyobb az esélye**, hogy kijön?',
  options: ['Az összeg 4', 'Az összeg 6', 'Az összeg 7', 'Az összeg 11'],
  answer: 'Az összeg 7',
  keywords: ['valószínűség', 'dobókocka', 'összeg', 'esély'],
  solution: `Számoljuk össze, hányféleképpen jöhet ki az egyes összeg (első kocka + második kocka):
- **4:** 1+3, 2+2, 3+1 → **3-féleképpen**
- **6:** 1+5, 2+4, 3+3, 4+2, 5+1 → **5-féleképpen**
- **7:** 1+6, 2+5, 3+4, 4+3, 5+2, 6+1 → **6-féleképpen**
- **11:** 5+6, 6+5 → **2-féleképpen**

A legtöbbféleképpen a **7** jöhet ki, ezért ennek a legnagyobb az esélye.

*Vigyázz: a 2+5 és az 5+2 két külön dobásnak számít, mert az egyik vagy a másik kocka mutatja a 2-est!*`
},
{
  id: 'G4-S-K-41',
  slotId: 'S-K-41',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: 'Háromszálas virágcsokor',
  difficulty: 6,
  scenario: 'A virágboltban **tulipán, nárcisz** és **rózsa** kapható (mindegyikből sok szál van). Nóri pontosan **3 szálból** álló csokrot kér, és szeretné, ha **legalább két különböző** virágfajta lenne benne.',
  question: 'Hány különböző összetételű csokrot köttethet Nóri?',
  options: ['3 csokor', '6 csokor', '7 csokor', '10 csokor'],
  answer: '7 csokor',
  keywords: ['kombinatorika', 'csoportosítás', 'esetvizsgálat'],
  solution: `Vizsgáljuk meg, hány fajta virág lehet a 3 szálas csokorban!

1. **Mindhárom szál különböző (3 fajta):**
   1 tulipán, 1 nárcisz, 1 rózsa → **1 csokor**.
2. **Pontosan 2 fajta virág (2 egyforma + 1 másik):**
   - 2 tulipán + 1 nárcisz, vagy 2 tulipán + 1 rózsa (2 db)
   - 2 nárcisz + 1 tulipán, vagy 2 nárcisz + 1 rózsa (2 db)
   - 2 rózsa + 1 tulipán, vagy 2 rózsa + 1 nárcisz (2 db)
   Összesen 2 + 2 + 2 = **6 csokor**.

Együtt: 1 + 6 = **7 csokor**.

*Vigyázz: a 3 egyforma szálból álló csokrokat (3 tulipán, 3 nárcisz, 3 rózsa) ki kellett zárni, mert a feltétel szerint legalább két fajta kell!*`
},
{
  id: 'G4-S-K-42',
  slotId: 'S-K-42',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.2',
  title: 'Zsírkréták csukott szemmel',
  difficulty: 4,
  scenario: 'Egy dobozban **5 piros**, **4 kék** és **3 sárga** zsírkréta van. Csukott szemmel húzunk ki krétákat egymás után úgy, hogy a kihúzottakat nem tesszük vissza.',
  question: '**Legalább hány** krétát kell kihúznunk ahhoz, hogy **biztosan** legyen köztük legalább egy piros?',
  options: ['4 krétát', '6 krétát', '8 krétát', '12 krétát'],
  answer: '8 krétát',
  keywords: ['biztos esemény', 'legrosszabb eset', 'valószínűség'],
  solution: `Gondoljuk végig a legpechesebb esetet, amikor a lehető legtovább nem húzunk pirosat!
Először kihúzhatjuk az összes kéket (4 db) és az összes sárgát (3 db):
4 + 3 = **7 kréta**, és még egyetlen piros sincs köztük.

A **8. kréta** viszont már biztosan piros lesz, mert más szín nem maradt a dobozban!
Tehát legalább **8 krétát** kell kihúznunk.

*Vigyázz: a 7 kréta még nem elég biztosan, mert mind a 7 lehet kék és sárga!*`
},
{
  id: 'G4-S-K-43',
  slotId: 'S-K-43',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.9',
  thinkingSub: '3.2',
  title: 'Futóverseny sorrendje',
  difficulty: 6,
  scenario: `Négy barát (**Gábor, Helga, Imre, Jázmin**) futóversenyen indult, holtverseny nem volt.
- Gábor hamarabb ért célba, mint Jázmin, de később, mint Helga.
- Imre nem lett első, és nem lett utolsó sem.
- Imre közvetlenül Jázmin előtt ért célba.`,
  question: 'Ki ért célba a **második** helyen?',
  options: ['Gábor', 'Helga', 'Imre', 'Jázmin'],
  answer: 'Gábor',
  keywords: ['logika', 'sorbarendezés', 'feltételek'],
  solution: `Következtessünk lépésről lépésre!
1. Az első mondat szerint a sorrend hármójuk között: **Helga**, utána **Gábor**, utána **Jázmin**.
2. A harmadik mondat szerint **Imre** is Jázmin előtt végzett. Így Jázmin előtt mindhárom társa ott van, tehát **Jázmin a 4. (utolsó)**.
3. Mivel Imre közvetlenül Jázmin előtt ért célba, **Imre a 3.** (ez teljesíti azt is, hogy nem első és nem utolsó).
4. Az első két helyen Helga és Gábor van, Helga hamarabb ért be → **1. Helga, 2. Gábor**.

A második helyen **Gábor** ért célba.

*Vigyázz: ha nem veszed észre, hogy Jázmin előtt mindhárom gyerek célba ért, könnyű Imrét a 2. helyre tenni!*`
},
{
  id: 'G4-S-K-44',
  slotId: 'S-K-44',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Szakkörök a 4.b osztályban',
  difficulty: 6,
  scenario: 'A 4.b osztályba **28 tanuló** jár. **16-an** járnak úszásra, **13-an** járnak rajzszakkörre, és **5-en** egyikre sem járnak.',
  question: 'Hány tanuló jár **mindkét** szakkörre?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Úszás (16)',
        color: '#3b82f6'
      },
      {
        label: 'Rajz (13)',
        color: '#f59e0b'
      }
    ],
    regions: {
      onlyA: '',
      onlyB: '',
      both: '?',
      neither: 5
    },
    universe: 28
  },
  options: ['4 tanuló', '6 tanuló', '7 tanuló', '10 tanuló'],
  answer: '6 tanuló',
  keywords: ['Venn-diagram', 'halmazok', 'metszet'],
  solution: `Először számoljuk ki, hányan járnak **legalább az egyik** szakkörre:
28 − 5 = **23 tanuló**.

Ha összeadjuk az úszók és a rajzosok számát:
16 + 13 = **29 fő**.

Ez azért több 23-nál, mert a mindkét szakkörre járókat kétszer számoltuk:
29 − 23 = **6 tanuló** jár mindkettőre.

*Vigyázz: ha elfelejted levonni az 5 kívülit, 29 − 28 = 1-et kapsz, ami hibás!*`
},
{
  id: 'G4-S-K-45',
  slotId: 'S-K-45',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.5',
  thinkingSub: '3.5',
  title: 'Tombolazsákok — melyikből húzzunk?',
  difficulty: 5,
  scenario: `A farsangi tombolán két zsák közül választhatsz, és csukott szemmel egy golyót húzol. Ha **arany** golyót húzol, nyersz.
- Az **1. zsákban** 10 golyó van, ebből **3 arany**.
- A **2. zsákban** 100 golyó van, ebből **25 arany**.`,
  question: 'Melyik zsákból nagyobb az esélyed nyerni, és miért?',
  options: [
    'Az 1. zsákból, mert ha 100 golyó lenne benne ilyen arányban, 30 lenne arany',
    'A 2. zsákból, mert abban 25 arany golyó van, az 1.-ben csak 3',
    'Egyforma az esély, mert mindkettőben több a nem arany golyó',
    'A 2. zsákból, mert abban 10-szer annyi golyó van összesen'
  ],
  answer: 'Az 1. zsákból, mert ha 100 golyó lenne benne ilyen arányban, 30 lenne arany',
  keywords: ['valószínűség', 'esély összehasonlítása', 'arány'],
  solution: `Tegyük összehasonlíthatóvá a két zsákot! Képzeljük el, hogy az **1. zsákból** 10 teljesen egyformát összeöntünk:
- összes golyó: 10 · 10 = **100 golyó**
- arany golyó: 10 · 3 = **30 arany**

A **2. zsákban** 100 golyóból csak **25 arany** van. Mivel 30 több, mint 25, az **1. zsákból** nagyobb az esély nyerni.

*Vigyázz: önmagában az, hogy 25 > 3, megtévesztő, mert a 2. zsákban sokkal több a nem nyerő golyó is!*`
},
{
  id: 'G4-S-K-46',
  slotId: 'S-K-46',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.2',
  thinkingSub: '3.5',
  title: 'Gyümölcsök az ebédlőben — hamis állítás',
  difficulty: 6,
  scenario: 'Az iskolai ebédlőben négy napon át feljegyezték, hány darab alma és körte fogyott el.',
  question: 'Melyik állítás **HAMIS** a diagram alapján?',
  visual: {
    type: 'groupedBar',
    categories: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök'],
    series: [
      {
        name: 'Alma',
        color: '#ef4444',
        values: [24, 30, 18, 28]
      },
      {
        name: 'Körte',
        color: '#22c55e',
        values: [16, 20, 22, 12]
      }
    ],
    yMax: 40,
    yLabel: 'Elfogyott gyümölcs (db)'
  },
  options: [
    'A négy nap alatt összesen 100 alma fogyott',
    'Szerdán volt az egyetlen nap, amikor több körte fogyott, mint alma',
    'Kedden fogyott a legtöbb gyümölcs összesen',
    'Csütörtökön pontosan kétszer annyi alma fogyott, mint körte'
  ],
  answer: 'Csütörtökön pontosan kétszer annyi alma fogyott, mint körte',
  keywords: ['diagram', 'állítások értékelése', 'hamis állítás'],
  solution: `Ellenőrizzük sorban a négy állítást:
- Alma összesen: 24 + 30 + 18 + 28 = **100 db** → igaz.
- Szerdán 22 körte és 18 alma fogyott (22 > 18), a többi napon az alma volt több → igaz.
- Napi összesen: hétfő 40, kedd **50**, szerda 40, csütörtök 40 → kedden fogyott a legtöbb, igaz.
- Csütörtökön 12 körte és 28 alma fogyott. A 12 kétszerese 2 · 12 = **24**, nem 28 → ez **HAMIS**!

*Vigyázz: a kérdés a HAMIS állítást keresi, nem az igazat!*`
},
{
  id: 'G4-S-K-47',
  slotId: 'S-K-47',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.6',
  thinkingSub: '3.6',
  title: 'Biciklizár növekvő kódjai',
  difficulty: 7,
  scenario: 'Levi biciklizárján egy **háromjegyű** kódot kell beállítani az **1, 2, 3, 4, 5** számjegyekből. A számjegyeknek balról jobbra **szigorúan növekedniük** kell (például a 135 jó, de a 153 és a 224 nem).',
  question: 'Hány különböző szabályos kódot tud beállítani Levi?',
  options: ['6 kód', '8 kód', '10 kód', '15 kód'],
  answer: '10 kód',
  keywords: ['kombinatorika', 'növekvő számjegyek', 'összeszámlálás'],
  solution: `Soroljuk fel rendszerezetten az első számjegy szerint!
- **1-gyel kezdődők:** 123, 124, 125, 134, 135, 145 → **6 kód**
- **2-vel kezdődők:** 234, 235, 245 → **3 kód**
- **3-mal kezdődők:** 345 → **1 kód**
- 4-gyel már nem kezdődhet, mert nincs utána két nagyobb számjegy.

Összesen: 6 + 3 + 1 = **10 kód**.

*Vigyázz: ha 1-gyel kezdődik, a 134 és 135 mellé a 145-öt se hagyd ki!*`
},
{
  id: 'G4-S-K-48',
  slotId: 'S-K-48',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.3',
  thinkingSub: '3.2',
  title: 'Déli hőmérséklet — eltérés az átlagtól',
  difficulty: 4,
  scenario: 'Öt napon át megmérték a déli hőmérsékletet az iskola udvarán. Az adatokat a vonaldiagram mutatja.',
  question: 'Hány fokkal volt **melegebb** a legmelegebb nap az 5 nap **átlagánál**?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Hőmérséklet',
        color: '#ef4444',
        points: [
          {
            x: 'Hétfő',
            y: 14
          },
          {
            x: 'Kedd',
            y: 16
          },
          {
            x: 'Szerda',
            y: 20
          },
          {
            x: 'Csütörtök',
            y: 18
          },
          {
            x: 'Péntek',
            y: 12
          }
        ]
      }
    ],
    xLabel: 'Nap',
    yLabel: 'Hőmérséklet (°C)',
    yMin: 0,
    yMax: 25
  },
  options: ['2 °C-kal', '4 °C-kal', '6 °C-kal', '8 °C-kal'],
  answer: '4 °C-kal',
  keywords: ['vonaldiagram', 'átlag', 'különbség'],
  solution: `Számoljuk ki az 5 nap átlaghőmérsékletét:
- Összeg: 14 + 16 + 20 + 18 + 12 = **80 °C**
- Átlag: 80 : 5 = **16 °C**

A legmelegebb nap szerda volt **20 °C**-kal.
Az eltérés az átlagtól: 20 − 16 = **4 °C-kal** melegebb.

*Vigyázz: a 8 °C a legmelegebb és a leghidegebb nap különbsége (20 − 12), nem az átlagtól való eltérés!*`
},
{
  id: 'G4-S-K-49',
  slotId: 'S-K-49',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.7',
  thinkingSub: '3.2',
  title: 'Hangya útja a négyzethálón',
  difficulty: 6,
  scenario: 'Egy hangya a kék téglalap **A** sarkából szeretne eljutni a **B** sarokba a rácsvonalakon haladva. Minden lépésben csak **jobbra** vagy **felfelé** mehet.',
  question: 'Hány különböző útvonalon juthat el a hangya A-ból B-be?',
  visual: {
    type: 'figure',
    width: 5,
    height: 4,
    grid: true,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 1],
          [4, 1],
          [4, 3],
          [1, 3]
        ],
        fill: '#eff6ff',
        stroke: '#1e40af'
      },
      {
        kind: 'point',
        at: [1, 1],
        label: 'A',
        color: '#16a34a'
      },
      {
        kind: 'point',
        at: [4, 3],
        label: 'B',
        color: '#ef4444'
      }
    ]
  },
  options: ['5 útvonal', '6 útvonal', '9 útvonal', '10 útvonal'],
  answer: '10 útvonal',
  keywords: ['útvonalak', 'négyzetháló', 'gráf', 'összeszámlálás'],
  solution: `Írjuk be minden rácspontba, hány úton juthat oda a hangya (a balról és alulról érkező számok összege):
- **Alsó sor** (A-tól jobbra): 1, 1, 1, 1
- **Középső sor:** 1, 1+1 = **2**, 2+1 = **3**, 3+1 = **4**
- **Felső sor:** 1, 1+2 = **3**, 3+3 = **6**, 6+4 = **10** (ez a B pont!)

A hangya **10 útvonalon** juthat el A-ból B-be.

*Vigyázz: az 5 csak az egy úthoz szükséges lépések száma (3 jobbra + 2 fel), nem az útvonalak száma!*`
},
{
  id: 'G4-S-K-50',
  slotId: 'S-K-50',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'K',
  contentSub: '4.8',
  thinkingSub: '3.2',
  title: 'Nyári tábor — pontosan egy sportág',
  difficulty: 7,
  scenario: 'Egy nyári táborban **32 gyerek** van. **19-en** fociznak, **17-en** kosárlabdáznak, és **4-en** egyik sportot sem választották.',
  question: 'Hány gyerek választotta **pontosan az egyik** sportot (tehát nem mindkettőt és nem is egyiket sem)?',
  options: ['8 gyerek', '16 gyerek', '20 gyerek', '28 gyerek'],
  answer: '20 gyerek',
  keywords: ['halmazok', 'Venn-diagram', 'pontosan egy'],
  solution: `Haladjunk lépésről lépésre:
1. Legalább az egyik sportot választók száma:
   32 − 4 = **28 gyerek**.
2. A két sportág létszámának összege: 19 + 17 = **36**, tehát aki mindkettőt választotta:
   36 − 28 = **8 gyerek**.
3. Csak egy sportot választók:
   - csak foci: 19 − 8 = 11 gyerek
   - csak kosárlabda: 17 − 8 = 9 gyerek
   Összesen: 11 + 9 = **20 gyerek** (vagy röviden: 28 − 8 = 20).

*Vigyázz: a 8 a mindkét sportot választók száma, a 28 pedig a legalább egyet választóké — a „pontosan egy” ezek különbsége!*`
},
{
  id: 'G4-S-T-01',
  slotId: 'S-T-01',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Kedvenc gyümölcsök a 4.a-ban',
  difficulty: 1,
  scenario: 'A 4.a osztály tanulói megszavazták a kedvenc gyümölcsüket. Az eredményt az oszlopdiagram mutatja.',
  question: 'Mennyivel többen választották az **epret**, mint a **körtét**?',
  visual: {
    type: 'barChart',
    yLabel: 'Tanulók (fő)',
    yMax: 14,
    bars: [
      {
        label: 'Alma',
        value: 9,
        color: '#ef4444'
      },
      {
        label: 'Eper',
        value: 12,
        color: '#ec4899'
      },
      {
        label: 'Banán',
        value: 7,
        color: '#eab308'
      },
      {
        label: 'Körte',
        value: 6,
        color: '#22c55e'
      }
    ]
  },
  options: ['4 fővel', '5 fővel', '6 fővel', '7 fővel'],
  answer: '6 fővel',
  keywords: ['oszlopdiagram', 'leolvasás', 'különbség'],
  solution: `Leolvassuk a két oszlop értékét:
- Eper: **12 fő**
- Körte: **6 fő**

A különbség: 12 − 6 = **6 fővel** többen választották az epret.`
},
{
  id: 'G4-S-T-02',
  slotId: 'S-T-02',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Háziállatok az osztályban',
  difficulty: 1,
  scenario: 'A 4.b osztályban összeírták, kinek milyen háziállata van otthon (mindenki egy állatot mondott).',
  question: 'Hány gyereknek van **kutyája vagy macskája** összesen?',
  visual: {
    type: 'table',
    caption: 'Háziállatok a 4.b-ben',
    headers: ['Háziállat', 'Gyerekek száma'],
    rows: [
      ['Kutya', '8 fő'],
      ['Macska', '6 fő'],
      ['Hörcsög', '4 fő'],
      ['Aranyhal', '5 fő']
    ]
  },
  options: ['12 gyereknek', '14 gyereknek', '15 gyereknek', '23 gyereknek'],
  answer: '14 gyereknek',
  keywords: ['táblázat', 'leolvasás', 'összeadás'],
  solution: `A táblázatból leolvassuk:
- Kutya: **8 fő**
- Macska: **6 fő**

Összesen: 8 + 6 = **14 gyereknek** van kutyája vagy macskája.`
},
{
  id: 'G4-S-T-03',
  slotId: 'S-T-03',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Áprilisi időjárás',
  difficulty: 2,
  scenario: 'Panni április minden napján feljegyezte, milyen volt az időjárás. A 30 nap adatait oszlopdiagramra rajzolta.',
  question: 'Hány nap **nem volt napos** áprilisban?',
  visual: {
    type: 'barChart',
    yLabel: 'Napok száma',
    yMax: 16,
    bars: [
      {
        label: 'Napos',
        value: 14,
        color: '#f59e0b'
      },
      {
        label: 'Felhős',
        value: 8,
        color: '#94a3b8'
      },
      {
        label: 'Esős',
        value: 6,
        color: '#3b82f6'
      },
      {
        label: 'Szeles',
        value: 2,
        color: '#06b6d4'
      }
    ]
  },
  options: ['14 nap', '16 nap', '18 nap', '22 nap'],
  answer: '16 nap',
  keywords: ['oszlopdiagram', 'leolvasás', 'összeadás'],
  solution: `A nem napos napok a felhős, az esős és a szeles napok:
8 + 6 + 2 = **16 nap**.

*(Ellenőrzés: a 30 napból 14 volt napos, tehát 30 − 14 = 16 nap nem volt napos.)*`
},
{
  id: 'G4-S-T-04',
  slotId: 'S-T-04',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.1',
  title: 'Színes golyók a zacskóban',
  difficulty: 1,
  scenario: 'Egy átlátszatlan zacskóban **5 piros** és **3 kék** golyó van. Más színű golyó nincs benne.',
  question: 'Milyen esemény az, hogy csukott szemmel **zöld** golyót húzunk ki a zacskóból?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Piros golyó',
        count: '🔴🔴🔴🔴🔴',
        unit: '5 db',
        color: '#fee2e2'
      },
      {
        label: 'Kék golyó',
        count: '🔵🔵🔵',
        unit: '3 db',
        color: '#dbeafe'
      }
    ]
  },
  options: ['Biztos', 'Lehetetlen', 'Lehetséges, de nem biztos', 'Nagyon valószínű'],
  answer: 'Lehetetlen',
  keywords: ['valószínűség', 'lehetetlen esemény', 'golyóhúzás'],
  solution: `A zacskóban egyetlen zöld golyó sincs, csak piros és kék.

Ezért zöld golyót húzni **lehetetlen**.`
},
{
  id: 'G4-S-T-05',
  slotId: 'S-T-05',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Délelőtti hőmérséklet',
  difficulty: 2,
  scenario: 'Az osztálykiránduláson óránként megmérték a levegő hőmérsékletét 8 órától délig. Az adatokat a vonaldiagram mutatja.',
  question: 'Hány fokkal volt melegebb **12 órakor**, mint **8 órakor**?',
  visual: {
    type: 'lineChart',
    xLabel: 'Időpont',
    yLabel: 'Hőmérséklet (°C)',
    yMin: 10,
    yMax: 24,
    series: [
      {
        name: 'Hőmérséklet',
        color: '#ef4444',
        points: [
          {
            x: '8 óra',
            y: 12
          },
          {
            x: '9 óra',
            y: 14
          },
          {
            x: '10 óra',
            y: 17
          },
          {
            x: '11 óra',
            y: 19
          },
          {
            x: '12 óra',
            y: 21
          }
        ]
      }
    ]
  },
  options: ['7 °C-kal', '8 °C-kal', '9 °C-kal', '10 °C-kal'],
  answer: '9 °C-kal',
  keywords: ['vonaldiagram', 'hőmérséklet', 'különbség'],
  solution: `Leolvassuk a két időponthoz tartozó hőmérsékletet:
- 8 órakor: **12 °C**
- 12 órakor: **21 °C**

A különbség: 21 − 12 = **9 °C-kal** volt melegebb.`
},
{
  id: 'G4-S-T-06',
  slotId: 'S-T-06',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Dobókocka — páros dobások',
  difficulty: 2,
  scenario: 'Zsófi 20-szor dobott egy hagyományos dobókockával, és gyakorisági táblázatba írta az eredményeket.',
  question: 'Hányszor dobott Zsófi **páros számot** (2-est, 4-est vagy 6-ost)?',
  visual: {
    type: 'frequencyTable',
    caption: 'Dobások eredménye',
    headers: ['Dobott szám', 'Hányszor fordult elő'],
    rows: [
      ['1', 3],
      ['2', 4],
      ['3', 2],
      ['4', 5],
      ['5', 3],
      ['6', 3]
    ]
  },
  options: ['8 alkalommal', '10 alkalommal', '12 alkalommal', '14 alkalommal'],
  answer: '12 alkalommal',
  keywords: ['gyakorisági táblázat', 'páros szám', 'dobókocka'],
  solution: `A páros számok a 2, a 4 és a 6. Összeadjuk a gyakoriságukat:
4 + 5 + 3 = **12 alkalommal** dobott páros számot.`
},
{
  id: 'G4-S-T-07',
  slotId: 'S-T-07',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.2',
  title: 'Gombok a dobozban',
  difficulty: 1,
  scenario: 'Egy dobozban csak **6 kék** és **4 sárga** gomb van. Csukott szemmel kiveszünk belőle egyet.',
  question: 'Melyik esemény **biztos**?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Kék gomb',
        count: '🔵🔵🔵🔵🔵🔵',
        unit: '6 db',
        color: '#dbeafe'
      },
      {
        label: 'Sárga gomb',
        count: '🟡🟡🟡🟡',
        unit: '4 db',
        color: '#fef9c3'
      }
    ]
  },
  options: [
    'Kék gombot húzunk.',
    'Sárga gombot húzunk.',
    'Kék vagy sárga gombot húzunk.',
    'Zöld gombot húzunk.'
  ],
  answer: 'Kék vagy sárga gombot húzunk.',
  keywords: ['valószínűség', 'biztos esemény'],
  solution: 'Mivel a dobozban kizárólag kék és sárga gombok vannak, bármelyiket húzzuk is ki, **biztosan** kék vagy sárga lesz.'
},
{
  id: 'G4-S-T-08',
  slotId: 'S-T-08',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Fagylaltválasztás',
  difficulty: 2,
  scenario: 'A fagyizóban **2-féle tölcsér** (édes, ropogós) és **3-féle íz** (vanília, csoki, eper) közül választhatunk.',
  question: 'Hányféleképpen állíthatunk össze egy **1 gombócos** fagylaltot?',
  visual: {
    type: 'treeDiagram',
    root: 'Fagyi',
    levels: [
      {
        label: 'Tölcsér',
        branches: ['Édes', 'Ropogós']
      },
      {
        label: 'Íz',
        branches: ['Vanília', 'Csoki', 'Eper']
      }
    ]
  },
  options: ['5-féleképpen', '6-féleképpen', '8-féleképpen', '9-féleképpen'],
  answer: '6-féleképpen',
  keywords: ['kombinatorika', 'összeszámlálás', 'fadiagram'],
  solution: `Mindkét tölcsérhez 3-féle ízt választhatunk:
2 · 3 = **6-féleképpen** állíthatunk össze egy 1 gombócos fagylaltot.`
},
{
  id: 'G4-S-T-09',
  slotId: 'S-T-09',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.2',
  title: 'Ki mit sportol?',
  difficulty: 2,
  scenario: 'A Venn-diagram azt mutatja, hogy egy csoportból hány gyerek jár **úszásra** és hányan **focira**.',
  question: 'Összesen hány gyerek jár **úszásra** (akár focira is jár mellette)?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Úszás',
        color: '#2563eb'
      },
      {
        label: 'Foci',
        color: '#16a34a'
      }
    ],
    regions: {
      onlyA: 7,
      both: 4,
      onlyB: 5,
      neither: 3
    },
    universe: 19
  },
  options: ['7 gyerek', '9 gyerek', '11 gyerek', '16 gyerek'],
  answer: '11 gyerek',
  keywords: ['Venn-diagram', 'halmazok', 'összeadás'],
  solution: `Az úszás körében két rész van:
- Csak úszásra jár: **7 gyerek**
- Úszásra és focira is jár: **4 gyerek**

Összesen: 7 + 4 = **11 gyerek** jár úszásra.`
},
{
  id: 'G4-S-T-10',
  slotId: 'S-T-10',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Testmagasságok — igaz állítás',
  difficulty: 2,
  scenario: 'Négy negyedikes gyerek testmagasságát megmérték, és táblázatba írták.',
  question: 'Melyik állítás **igaz** a táblázat alapján?',
  visual: {
    type: 'table',
    caption: 'Testmagasságok',
    headers: ['Név', 'Magasság'],
    rows: [
      ['Bence', '138 cm'],
      ['Dóra', '142 cm'],
      ['Gergő', '135 cm'],
      ['Lili', '140 cm']
    ]
  },
  options: [
    'Bence a legmagasabb a négy gyerek közül.',
    'Gergő magasabb, mint Bence.',
    'Lili magasabb Bencénél, de alacsonyabb Dóránál.',
    'Dóra és Lili egyforma magasak.'
  ],
  answer: 'Lili magasabb Bencénél, de alacsonyabb Dóránál.',
  keywords: ['logika', 'igaz állítás', 'összehasonlítás'],
  solution: `Ellenőrizzük a számokat:
- Bence: 138 cm, Lili: 140 cm, Dóra: 142 cm.

Mivel 138 < 140 < 142, **Lili magasabb Bencénél, de alacsonyabb Dóránál**.`
},
{
  id: 'G4-S-T-11',
  slotId: 'S-T-11',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.7',
  thinkingSub: '1.4',
  title: 'Utak a kilátón át',
  difficulty: 3,
  scenario: 'A táborból a kilátóhoz **2 ösvény** vezet (Patak út, Erdő út). A kilátótól a tóhoz **3 ösvény** vezet (Kék, Sárga, Zöld).',
  question: 'Hány különböző útvonalon juthatunk el a táborból a kilátón át a tóhoz?',
  visual: {
    type: 'treeDiagram',
    root: 'Tábor',
    levels: [
      {
        label: 'Kilátóig',
        branches: ['Patak út', 'Erdő út']
      },
      {
        label: 'Tóig',
        branches: ['Kék', 'Sárga', 'Zöld']
      }
    ]
  },
  options: ['5 útvonalon', '6 útvonalon', '8 útvonalon', '9 útvonalon'],
  answer: '6 útvonalon',
  keywords: ['eseménygráf', 'útvonalak', 'fadiagram'],
  solution: `A kilátóig 2-féleképpen, onnan a tóig mindkét esetben 3-féleképpen mehetünk tovább:
2 · 3 = **6 útvonalon** juthatunk el a tóhoz.`
},
{
  id: 'G4-S-T-12',
  slotId: 'S-T-12',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.6',
  title: 'Kedvenc sportok — piktogram',
  difficulty: 2,
  scenario: 'Az iskolai sportnapon felmérték a gyerekek kedvenc sportját. A piktogramban **1 jel = 5 gyereket** jelent.',
  question: 'Hány gyerek választotta az **úszást**?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Foci',
        count: '⚽⚽⚽⚽',
        unit: '4 jel',
        color: '#dcfce7'
      },
      {
        label: 'Úszás',
        count: '🏊🏊🏊',
        unit: '3 jel',
        color: '#dbeafe'
      },
      {
        label: 'Kosárlabda',
        count: '🏀🏀',
        unit: '2 jel',
        color: '#ffedd5'
      }
    ]
  },
  options: ['3 gyerek', '10 gyerek', '15 gyerek', '20 gyerek'],
  answer: '15 gyerek',
  keywords: ['piktogram', 'adatábrázolás', 'szorzás'],
  solution: `Az úszásnál **3 jel** látható, és minden jel 5 gyereket jelent:
3 · 5 = **15 gyerek** választotta az úszást.`
},
{
  id: 'G4-S-T-13',
  slotId: 'S-T-13',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Kedvenc italok a menzán',
  difficulty: 2,
  scenario: 'Megkérdezték a negyedikeseket, melyik italt szeretik a legjobban. Mindenki pontosan egyszer szavazott.',
  question: 'Hány gyerek szavazott **összesen**?',
  visual: {
    type: 'barChart',
    yLabel: 'Szavazatok (db)',
    yMax: 12,
    bars: [
      {
        label: 'Víz',
        value: 8,
        color: '#38bdf8'
      },
      {
        label: 'Almalé',
        value: 11,
        color: '#22c55e'
      },
      {
        label: 'Kakaó',
        value: 9,
        color: '#a16207'
      },
      {
        label: 'Tea',
        value: 5,
        color: '#f59e0b'
      }
    ]
  },
  options: ['28 gyerek', '31 gyerek', '33 gyerek', '35 gyerek'],
  answer: '33 gyerek',
  keywords: ['oszlopdiagram', 'összesen', 'összeadás'],
  solution: `Összeadjuk az összes oszlop értékét:
8 + 11 + 9 + 5 = **33 gyerek** szavazott összesen.`
},
{
  id: 'G4-S-T-14',
  slotId: 'S-T-14',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Érmefeldobás — fej vagy írás',
  difficulty: 2,
  scenario: 'Máté és Anna 30-szor feldobott egy 100 forintos érmét, és táblázatba írták az eredményt.',
  question: 'Mennyivel többször lett **fej**, mint **írás**?',
  visual: {
    type: 'table',
    caption: 'Érmefeldobások (30 dobás)',
    headers: ['Eredmény', 'Darabszám'],
    rows: [
      ['Fej', '17 db'],
      ['Írás', '13 db']
    ]
  },
  options: ['3 alkalommal', '4 alkalommal', '5 alkalommal', '30 alkalommal'],
  answer: '4 alkalommal',
  keywords: ['táblázat', 'gyakoriság', 'különbség'],
  solution: `A táblázatból leolvassuk a két értéket:
- Fej: **17**
- Írás: **13**

A különbség: 17 − 13 = **4 alkalommal** lett többször fej.`
},
{
  id: 'G4-S-T-15',
  slotId: 'S-T-15',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Kedvenc évszak a 4.c-ben',
  difficulty: 2,
  scenario: 'A 4.c-ben külön számolták össze a fiúk és a lányok kedvenc évszakát. Az eredményt a diagram mutatja.',
  question: 'Összesen hány tanuló választotta a **nyarat**?',
  visual: {
    type: 'groupedBar',
    categories: ['Tavasz', 'Nyár', 'Ősz', 'Tél'],
    yMax: 10,
    yLabel: 'Tanulók (fő)',
    series: [
      {
        name: 'Fiúk',
        color: '#2563eb',
        values: [3, 7, 2, 4]
      },
      {
        name: 'Lányok',
        color: '#ec4899',
        values: [5, 6, 3, 2]
      }
    ]
  },
  options: ['7 tanuló', '11 tanuló', '13 tanuló', '16 tanuló'],
  answer: '13 tanuló',
  keywords: ['csoportosított oszlopdiagram', 'leolvasás', 'összeadás'],
  solution: `A **Nyár** oszlopairól leolvassuk:
- Fiúk: **7 fő**
- Lányok: **6 fő**

Összesen: 7 + 6 = **13 tanuló** választotta a nyarat.`
},
{
  id: 'G4-S-T-16',
  slotId: 'S-T-16',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Heti esőmérés',
  difficulty: 2,
  scenario: 'Egy iskola udvarán hétfőtől péntekig minden nap megmérték, hány milliméter eső esett.',
  question: 'Melyik napon esett a **legtöbb** eső, és mennyi?',
  visual: {
    type: 'lineChart',
    xLabel: 'Nap',
    yLabel: 'Csapadék (mm)',
    yMin: 0,
    yMax: 10,
    series: [
      {
        name: 'Csapadék',
        color: '#2563eb',
        points: [
          {
            x: 'Hétfő',
            y: 4
          },
          {
            x: 'Kedd',
            y: 0
          },
          {
            x: 'Szerda',
            y: 8
          },
          {
            x: 'Csütörtök',
            y: 6
          },
          {
            x: 'Péntek',
            y: 2
          }
        ]
      }
    ]
  },
  options: ['Hétfőn, 4 mm', 'Szerdán, 8 mm', 'Csütörtökön, 6 mm', 'Pénteken, 2 mm'],
  answer: 'Szerdán, 8 mm',
  keywords: ['vonaldiagram', 'maximum', 'leolvasás'],
  solution: `A vonaldiagram legmagasabb pontja **szerdán** van, a 8-as értéknél.

Tehát **szerdán** esett a legtöbb eső, **8 mm**.`
},
{
  id: 'G4-S-T-17',
  slotId: 'S-T-17',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.6',
  title: 'Fák a városi parkban',
  difficulty: 3,
  scenario: 'A kertészek megszámolták a városi park fáit. A piktogramon **1 fa jel = 50 fát** jelent.',
  question: 'Hány **fenyőfa** áll a parkban?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Tölgy',
        count: '🌳🌳🌳🌳',
        unit: '4 jel',
        color: '#dcfce7'
      },
      {
        label: 'Bükk',
        count: '🌳🌳🌳',
        unit: '3 jel',
        color: '#d1fae5'
      },
      {
        label: 'Fenyő',
        count: '🌲🌲🌲🌲🌲',
        unit: '5 jel',
        color: '#bbf7d0'
      },
      {
        label: 'Nyír',
        count: '🌿🌿',
        unit: '2 jel',
        color: '#ecfccb'
      }
    ]
  },
  options: ['5 fenyőfa', '150 fenyőfa', '200 fenyőfa', '250 fenyőfa'],
  answer: '250 fenyőfa',
  keywords: ['piktogram', 'szorzás', 'adatábrázolás'],
  solution: `A fenyőnél **5 jel** szerepel, és 1 jel 50 fát jelent:
5 · 50 = **250 fenyőfa** áll a parkban.`
},
{
  id: 'G4-S-T-18',
  slotId: 'S-T-18',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Matekdolgozat jegyei',
  difficulty: 2,
  scenario: 'Az oszlopdiagram a 4.a osztály legutóbbi matekdolgozatának jegyeit mutatja.',
  question: 'Hány tanuló kapott **legalább 4-est** (vagyis 4-est vagy 5-öst)?',
  visual: {
    type: 'barChart',
    xLabel: 'Érdemjegy',
    yLabel: 'Tanulók (fő)',
    yMax: 10,
    bars: [
      {
        label: '2-es',
        value: 2,
        color: '#f97316'
      },
      {
        label: '3-as',
        value: 5,
        color: '#eab308'
      },
      {
        label: '4-es',
        value: 9,
        color: '#3b82f6'
      },
      {
        label: '5-ös',
        value: 8,
        color: '#22c55e'
      }
    ]
  },
  options: ['9 tanuló', '14 tanuló', '17 tanuló', '24 tanuló'],
  answer: '17 tanuló',
  keywords: ['oszlopdiagram', 'gyakoriság', 'legalább'],
  solution: `A 4-est és az 5-öst kapott tanulók számát összeadjuk:
9 + 8 = **17 tanuló** kapott legalább 4-est.`
},
{
  id: 'G4-S-T-19',
  slotId: 'S-T-19',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Napi olvasás átlaga',
  difficulty: 4,
  scenario: 'Peti 4 napon át felírta, hány oldalt olvasott el a kedvenc könyvéből.',
  question: 'Hány oldalt olvasott el Peti **átlagosan** egy nap alatt?',
  visual: {
    type: 'table',
    caption: 'Elolvasott oldalak száma',
    headers: ['Nap', 'Oldalak száma'],
    rows: [
      ['Hétfő', '10 oldal'],
      ['Kedd', '14 oldal'],
      ['Szerda', '12 oldal'],
      ['Csütörtök', '16 oldal']
    ]
  },
  options: ['12 oldal', '13 oldal', '14 oldal', '15 oldal'],
  answer: '13 oldal',
  keywords: ['átlag', 'összeadás', 'osztás'],
  solution: `1. Összeadjuk a 4 nap oldalait:
10 + 14 + 12 + 16 = **52 oldal**.

2. Elosztjuk a napok számával (4-gyel):
52 : 4 = **13 oldal** volt a napi átlag.`
},
{
  id: 'G4-S-T-20',
  slotId: 'S-T-20',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Kilátók magassága',
  difficulty: 3,
  scenario: 'Az oszlopdiagram négy magyarországi kilátó magasságát mutatja méterben.',
  question: 'Mennyivel magasabb a **legmagasabb** kilátó a **legalacsonyabbnál**?',
  visual: {
    type: 'barChart',
    yLabel: 'Magasság (m)',
    yMax: 35,
    bars: [
      {
        label: 'Sas-kő',
        value: 18,
        color: '#64748b'
      },
      {
        label: 'Kék-hegy',
        value: 32,
        color: '#2563eb'
      },
      {
        label: 'Tölgyes',
        value: 24,
        color: '#16a34a'
      },
      {
        label: 'Nap-tető',
        value: 14,
        color: '#f59e0b'
      }
    ]
  },
  options: ['14 m-rel', '18 m-rel', '20 m-rel', '22 m-rel'],
  answer: '18 m-rel',
  keywords: ['terjedelem', 'oszlopdiagram', 'különbség'],
  solution: `Megkeressük a legmagasabb és a legalacsonyabb kilátót:
- Legmagasabb (Kék-hegy): **32 m**
- Legalacsonyabb (Nap-tető): **14 m**

A különbség (terjedelem): 32 − 14 = **18 m-rel** magasabb.`
},
{
  id: 'G4-S-T-21',
  slotId: 'S-T-21',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Nyári mesekönyvek — pontdiagram',
  difficulty: 2,
  scenario: 'A pontdiagramon minden kék pont egy gyereket jelöl. Az alsó szám azt mutatja, hány mesekönyvet olvasott el a nyáron.',
  question: 'Hány gyerek olvasott el **3-nál több** mesekönyvet?',
  visual: {
    type: 'dotPlot',
    label: 'Elolvasott mesekönyvek száma',
    xMin: 1,
    xMax: 5,
    dots: [
      {
        x: 1,
        count: 2
      },
      {
        x: 2,
        count: 4
      },
      {
        x: 3,
        count: 5
      },
      {
        x: 4,
        count: 3
      },
      {
        x: 5,
        count: 1
      }
    ]
  },
  options: ['3 gyerek', '4 gyerek', '5 gyerek', '9 gyerek'],
  answer: '4 gyerek',
  keywords: ['pontdiagram', 'leolvasás', 'összeszámlálás'],
  solution: `A 3-nál több könyv azt jelenti, hogy **4** vagy **5** könyvet olvasott el:
- 4 könyv: **3 pont**
- 5 könyv: **1 pont**

Összesen: 3 + 1 = **4 gyerek** olvasott el 3-nál több mesekönyvet.`
},
{
  id: 'G4-S-T-22',
  slotId: 'S-T-22',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Gyümölcsnap az iskolában',
  difficulty: 3,
  scenario: 'Az iskolai gyümölcsnapon feljegyezték, hány darab fogyott az egyes gyümölcsökből.',
  question: 'Hány darabbal több fogyott a **leggyakoribb** gyümölcsből, mint a **legritkábból**?',
  visual: {
    type: 'frequencyTable',
    caption: 'Elfogyott gyümölcsök',
    headers: ['Gyümölcs', 'Darabszám'],
    rows: [
      ['Alma', 12],
      ['Körte', 7],
      ['Banán', 15],
      ['Szilva', 6]
    ]
  },
  options: ['6 darabbal', '8 darabbal', '9 darabbal', '11 darabbal'],
  answer: '9 darabbal',
  keywords: ['gyakorisági táblázat', 'terjedelem', 'leggyakoribb'],
  solution: `A táblázatból leolvassuk a legtöbbet és a legkevesebbet:
- Leggyakoribb (Banán): **15 db**
- Legritkább (Szilva): **6 db**

A különbség: 15 − 6 = **9 darabbal** több fogyott banánból.`
},
{
  id: 'G4-S-T-23',
  slotId: 'S-T-23',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.2',
  title: 'Arany matrica a dobozban',
  difficulty: 3,
  scenario: 'Három dobozban matricák vannak, és **mindegyik dobozban pontosan 1 arany matrica** van, a többi kék. Csukott szemmel egyetlen matricát húzhatsz ki.',
  question: 'Melyik dobozból a **legnagyobb az esélye**, hogy elsőre az arany matricát húzod ki?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'A doboz',
        count: '10 db',
        unit: 'ebből 1 arany',
        color: '#fef3c7'
      },
      {
        label: 'B doboz',
        count: '50 db',
        unit: 'ebből 1 arany',
        color: '#e0f2fe'
      },
      {
        label: 'C doboz',
        count: '200 db',
        unit: 'ebből 1 arany',
        color: '#f1f5f9'
      }
    ]
  },
  options: [
    'Az A dobozból (10 matrica).',
    'A B dobozból (50 matrica).',
    'A C dobozból (200 matrica).',
    'Mindhárom dobozból ugyanakkora az esély.'
  ],
  answer: 'Az A dobozból (10 matrica).',
  keywords: ['valószínűség', 'esély', 'összehasonlítás'],
  solution: `Mindegyik dobozban csak 1 arany matrica van.

Minél kevesebb a többi matrica mellette, annál nagyobb az esély, hogy pont az aranyat húzzuk ki. Ezért **az A dobozból (10 matrica)** a legnagyobb az esély.`
},
{
  id: 'G4-S-T-24',
  slotId: 'S-T-24',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.2',
  title: 'Színes pörgettyű',
  difficulty: 3,
  scenario: 'Egy kör alakú pörgettyűt 4 egyforma negyedre osztottak: **3 negyed sárga** és **1 negyed kék**. Megpörgetjük a nyilat.',
  question: 'Melyik állítás **igaz** a pörgetésre?',
  visual: {
    type: 'figure',
    width: 6,
    height: 6,
    shapes: [
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 0,
        end: 90,
        fill: '#3b82f6',
        stroke: '#1e3a8a'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 90,
        end: 180,
        fill: '#fde047',
        stroke: '#854d0e'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 180,
        end: 270,
        fill: '#fde047',
        stroke: '#854d0e'
      },
      {
        kind: 'sector',
        c: [3, 3],
        r: 2.3,
        start: 270,
        end: 360,
        fill: '#fde047',
        stroke: '#854d0e'
      },
      {
        kind: 'line',
        from: [3, 3],
        to: [4.2, 4.1],
        color: '#0f172a',
        width: 3,
        arrow: true
      },
      {
        kind: 'point',
        at: [3, 3],
        color: '#0f172a'
      },
      {
        kind: 'text',
        at: [4, 4.5],
        text: 'Kék',
        color: '#1e3a8a'
      },
      {
        kind: 'text',
        at: [2, 2],
        text: 'Sárga',
        color: '#854d0e'
      }
    ]
  },
  options: [
    'A sárgára nagyobb az esély, mert a pörgettyű nagyobb része sárga.',
    'A kékre nagyobb az esély, mert kevesebb van belőle.',
    'Mindkét színre pontosan ugyanakkora az esély.',
    'Lehetetlen, hogy a nyíl a kék mezőn álljon meg.'
  ],
  answer: 'A sárgára nagyobb az esély, mert a pörgettyű nagyobb része sárga.',
  keywords: ['valószínűség', 'pörgettyű', 'esély'],
  solution: `A 4 egyforma részből 3 sárga és csak 1 kék.

Mivel a sárga terület háromszor akkora, mint a kék, **a sárgára nagyobb az esély**.`
},
{
  id: 'G4-S-T-25',
  slotId: 'S-T-25',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.2',
  title: 'Futóverseny sorrendje',
  difficulty: 4,
  scenario: 'Négy barát futóversenyt rendezett. Tudjuk, hogy **Márk gyorsabb, mint Áron**, **Áron gyorsabb, mint Kornél**, és **Csaba lassabb, mint Kornél**.',
  question: 'Melyik állítás **biztosan igaz**?',
  visual: null,
  options: [
    'Csaba gyorsabb, mint Áron.',
    'Kornél a leggyorsabb a négy fiú közül.',
    'Márk gyorsabb, mint Csaba.',
    'Áron lassabb, mint Csaba.'
  ],
  answer: 'Márk gyorsabb, mint Csaba.',
  keywords: ['logika', 'reláció', 'sorrend'],
  solution: `Rakjuk sorba a fiúkat a leggyorsabbtól a leglassabbig:
**Márk → Áron → Kornél → Csaba**.

A sorrendből látszik, hogy **Márk gyorsabb, mint Csaba**.`
},
{
  id: 'G4-S-T-26',
  slotId: 'S-T-26',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Életkorok sorrendje',
  difficulty: 2,
  scenario: 'Három testvér közül **Bori** idősebb **Ákosnál**, és **Ákos** idősebb **Csabánál**.',
  question: 'Melyik állítás biztosan **IGAZ**?',
  options: ['Bori idősebb Csabánál', 'Csaba a legidősebb', 'Ákos idősebb Borinál', 'Bori a legfiatalabb'],
  answer: 'Bori idősebb Csabánál',
  keywords: ['logika', 'rendezés', 'igaz állítás'],
  solution: `Tegyük sorba a testvéreket a legidősebbtől a legfiatalabbig:

**Bori → Ákos → Csaba**.

Ebből látszik, hogy **Bori idősebb Csabánál**.`
},
{
  id: 'G4-S-T-27',
  slotId: 'S-T-27',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.2',
  thinkingSub: '1.6',
  title: 'Kertészeti faültetés',
  difficulty: 2,
  scenario: 'Az iskola környékén fákat ültettek. A piktogramon **1 jel = 50 fa**.',
  question: 'Hány **tölgyfát** ültettek?',
  visual: {
    type: 'pictogram',
    items: [
      {
        label: 'Hársfa',
        count: 4,
        unit: 'jel',
        color: '#dcfce7'
      },
      {
        label: 'Tölgyfa',
        count: 6,
        unit: 'jel',
        color: '#fef3c7'
      },
      {
        label: 'Nyírfa',
        count: 3,
        unit: 'jel',
        color: '#e0f2fe'
      },
      {
        label: 'Fenyő',
        count: 5,
        unit: 'jel',
        color: '#ede9fe'
      }
    ]
  },
  options: ['6 fa', '250 fa', '300 fa', '350 fa'],
  answer: '300 fa',
  keywords: ['piktogram', 'adatleolvasás', 'szorzás'],
  solution: `A **Tölgyfa** kártyáján **6 jel** van, és 1 jel **50 fát** jelent.

6 · 50 = **300 fa**.`
},
{
  id: 'G4-S-T-28',
  slotId: 'S-T-28',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Osztálykirándulás — szavazás',
  difficulty: 1,
  scenario: 'A 4.b osztály megszavazta, hova menjenek kirándulni. Az eredményt a gyakorisági táblázat mutatja.',
  question: 'Hány gyerek szavazott az **állatkertre**?',
  visual: {
    type: 'frequencyTable',
    caption: 'Kirándulás szavazatai',
    headers: ['Helyszín', 'Szavazatok'],
    rows: [
      ['Vár', 6],
      ['Állatkert', 11],
      ['Kalandpark', 8],
      ['Múzeum', 3]
    ]
  },
  options: ['6 gyerek', '8 gyerek', '11 gyerek', '28 gyerek'],
  answer: '11 gyerek',
  keywords: ['gyakorisági táblázat', 'adatleolvasás'],
  solution: `Keressük meg a táblázatban az **Állatkert** sort: mellette a **11** áll.

Tehát **11 gyerek** szavazott az állatkertre.`
},
{
  id: 'G4-S-T-29',
  slotId: 'S-T-29',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Társasjáték-délután pontjai',
  difficulty: 1,
  scenario: 'Négy csapat társasjátékozott a napköziben. Az oszlopdiagram a csapatok pontszámát mutatja.',
  question: 'Hány pontot szerzett a **Rókák** csapata?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Sünik',
        value: 14,
        color: '#f59e0b'
      },
      {
        label: 'Rókák',
        value: 18,
        color: '#ef4444'
      },
      {
        label: 'Baglyok',
        value: 12,
        color: '#6366f1'
      },
      {
        label: 'Vidrák',
        value: 16,
        color: '#10b981'
      }
    ],
    yMax: 20,
    yLabel: 'Pontszám'
  },
  options: ['12 pont', '14 pont', '16 pont', '18 pont'],
  answer: '18 pont',
  keywords: ['oszlopdiagram', 'leolvasás'],
  solution: `A **Rókák** oszlopa **18**-ig ér fel, és a tetején is a **18** szerepel.

A Rókák csapata **18 pontot** szerzett.`
},
{
  id: 'G4-S-T-30',
  slotId: 'S-T-30',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Könyvek a nyári szünetben',
  difficulty: 2,
  scenario: 'A 4.a osztályosok feljegyezték, hány könyvet olvastak el a nyári szünetben. A pontdiagramon **egy kék pont egy gyereket** jelent.',
  question: 'Hány gyerek olvasott el pontosan **3 könyvet**?',
  visual: {
    type: 'dotPlot',
    dots: [
      {
        x: 1,
        count: 2
      },
      {
        x: 2,
        count: 5
      },
      {
        x: 3,
        count: 6
      },
      {
        x: 4,
        count: 3
      },
      {
        x: 5,
        count: 2
      }
    ],
    xMin: 1,
    xMax: 5,
    label: 'Elolvasott könyvek száma'
  },
  options: ['3 gyerek', '5 gyerek', '6 gyerek', '18 gyerek'],
  answer: '6 gyerek',
  keywords: ['pontdiagram', 'adatleolvasás', 'gyakoriság'],
  solution: `Számoljuk meg a kék pontokat a **3**-as szám fölött: **6 pont** van ott.

Mivel 1 pont 1 gyereket jelent, **6 gyerek** olvasott el pontosan 3 könyvet.`
},
{
  id: 'G4-S-T-31',
  slotId: 'S-T-31',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Születésnapok évszakonként',
  difficulty: 1,
  scenario: 'Az oszlopdiagram megmutatja, hány negyedikes született az egyes évszakokban.',
  question: 'Melyik évszakban született a **legtöbb** tanuló?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Tavasz',
        value: 7,
        color: '#22c55e'
      },
      {
        label: 'Nyár',
        value: 9,
        color: '#f59e0b'
      },
      {
        label: 'Ősz',
        value: 6,
        color: '#ea580c'
      },
      {
        label: 'Tél',
        value: 4,
        color: '#3b82f6'
      }
    ],
    yMax: 10,
    yLabel: 'Tanulók (fő)'
  },
  options: ['Tavasz', 'Nyár', 'Ősz', 'Tél'],
  answer: 'Nyár',
  keywords: ['oszlopdiagram', 'legnagyobb érték', 'módusz'],
  solution: `A legmagasabb oszlop a **Nyár** oszlopa (**9 tanuló**).

Tehát **nyáron** született a legtöbb tanuló.`
},
{
  id: 'G4-S-T-32',
  slotId: 'S-T-32',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.7',
  thinkingSub: '1.6',
  title: 'Kirándulóútvonalak a hegyen',
  difficulty: 3,
  scenario: 'A táborból két ösvény (**A** és **B**) vezet a tisztásra, onnan pedig három különböző úton (**1**, **2**, **3**) lehet feljutni a kilátóba. A fadiagram az összes lehetőséget mutatja.',
  question: 'Hány különböző útvonalon juthatunk el a táborból a kilátóba?',
  visual: {
    type: 'treeDiagram',
    root: 'Tábor',
    levels: [
      {
        label: 'Tisztásig',
        branches: ['A', 'B']
      },
      {
        label: 'Kilátóig',
        branches: ['1', '2', '3']
      }
    ]
  },
  options: ['5 útvonal', '6 útvonal', '7 útvonal', '9 útvonal'],
  answer: '6 útvonal',
  keywords: ['fadiagram', 'útvonal', 'összeszámlálás'],
  solution: `Az **A** ösvényről 3 út vezet tovább (A–1, A–2, A–3), és a **B** ösvényről is 3 út (B–1, B–2, B–3).

2 · 3 = **6 útvonal** van összesen.`
},
{
  id: 'G4-S-T-33',
  slotId: 'S-T-33',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.4',
  title: 'Iskolakerti palánták',
  difficulty: 3,
  scenario: 'A negyedikesek megmérték négy növény magasságát az iskolakertben.',
  question: 'Melyik növény pontosan **kétszer olyan magas**, mint a körömvirág?',
  visual: {
    type: 'table',
    caption: 'Növények magassága',
    headers: ['Növény', 'Magasság'],
    rows: [
      ['Körömvirág', '25 cm'],
      ['Petrezselyem', '15 cm'],
      ['Napraforgó', '80 cm'],
      ['Bársonyvirág', '50 cm']
    ]
  },
  options: ['Körömvirág', 'Petrezselyem', 'Napraforgó', 'Bársonyvirág'],
  answer: 'Bársonyvirág',
  keywords: ['táblázat', 'összehasonlítás', 'kétszeres'],
  solution: `A körömvirág magassága **25 cm**. Ennek a kétszerese:

25 · 2 = **50 cm**.

A táblázatban a **Bársonyvirág** 50 cm magas.`
},
{
  id: 'G4-S-T-34',
  slotId: 'S-T-34',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.2',
  title: 'Számok az alakzatokban',
  difficulty: 3,
  scenario: 'Az ábrán egy kék négyzet, egy piros kör és egy zöld háromszög részben fedi egymást, és számokat írtunk beléjük.',
  question: 'Melyik szám van benne a **négyzetben és a körben is**, de **nincs benne a háromszögben**?',
  visual: {
    type: 'figure',
    width: 10,
    height: 7,
    shapes: [
      {
        kind: 'polygon',
        points: [
          [1, 2],
          [6, 2],
          [6, 6.5],
          [1, 6.5]
        ],
        fill: 'none',
        stroke: '#2563eb'
      },
      {
        kind: 'circle',
        c: [6.2, 4.2],
        r: 2.3,
        fill: 'none',
        stroke: '#dc2626'
      },
      {
        kind: 'polygon',
        points: [
          [3.5, 0.5],
          [8.5, 0.5],
          [5.8, 4.5]
        ],
        fill: 'none',
        stroke: '#16a34a'
      },
      {
        kind: 'text',
        at: [2.5, 4.5],
        text: '24',
        size: 16,
        bold: true
      },
      {
        kind: 'text',
        at: [5, 5.2],
        text: '37',
        size: 16,
        bold: true
      },
      {
        kind: 'text',
        at: [5.3, 3],
        text: '51',
        size: 16,
        bold: true
      },
      {
        kind: 'text',
        at: [7.4, 4.2],
        text: '68',
        size: 16,
        bold: true
      },
      {
        kind: 'text',
        at: [5.8, 1.3],
        text: '19',
        size: 16,
        bold: true
      }
    ]
  },
  options: ['24', '37', '51', '68'],
  answer: '37',
  keywords: ['halmazok', 'Venn-diagram', 'metszet'],
  solution: `A kék négyzet és a piros kör közös részében két szám áll: a **37** és az **51**.

Az 51 benne van a zöld háromszögben is, a **37** viszont nincs. Tehát a jó válasz a **37**.`
},
{
  id: 'G4-S-T-35',
  slotId: 'S-T-35',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Játszóház belépési szabálya',
  difficulty: 2,
  scenario: 'Egy játszóházba akkor mehet be egy gyerek, ha **legalább 10 éves VAGY van vele felnőtt kísérő**. Marci 9 éves, és az apukájával érkezett.',
  question: 'Bemehet-e Marci a játszóházba?',
  options: [
    'Igen, mert van vele felnőtt kísérő',
    'Nem, mert még nincs 10 éves',
    'Nem, mert mindkét feltétel kell',
    'Csak 12 éves kortól lehet bemenni'
  ],
  answer: 'Igen, mert van vele felnőtt kísérő',
  keywords: ['logika', 'VAGY kapcsolat', 'feltétel'],
  solution: `A **VAGY** szó azt jelenti, hogy elég, ha a két feltétel közül legalább az egyik teljesül.

Marci még nincs 10 éves, de **van vele felnőtt kísérő**, ezért **bemehet**.`
},
{
  id: 'G4-S-T-36',
  slotId: 'S-T-36',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Könyvtári kölcsönzés',
  difficulty: 2,
  scenario: 'A könyvtárból csak az kölcsönözhet új mesekönyvet, akinek **van olvasójegye ÉS nincs nála lejárt könyv**. Lilinek van olvasójegye, de van nála egy lejárt könyv.',
  question: 'Kölcsönözhet-e Lili most új mesekönyvet?',
  options: [
    'Nem, mert a második feltétel nem teljesül',
    'Igen, mert van olvasójegye',
    'Igen, mert elég az egyik feltétel',
    'Csak ha két olvasójegye van'
  ],
  answer: 'Nem, mert a második feltétel nem teljesül',
  keywords: ['logika', 'ÉS kapcsolat', 'feltétel'],
  solution: `Az **ÉS** szó miatt mindkét feltételnek egyszerre kell teljesülnie.

Lilinél van egy lejárt könyv, ezért a második feltétel nem teljesül — **nem kölcsönözhet** új könyvet.`
},
{
  id: 'G4-S-T-37',
  slotId: 'S-T-37',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Tornaruha összeállítása',
  difficulty: 2,
  scenario: 'Zoli **3 különböző póló** (fehér, kék, zöld) és **2 rövidnadrág** (fekete, szürke) közül választhat tornaórára.',
  question: 'Hányféleképpen öltözhet fel Zoli?',
  options: ['5-féleképpen', '6-féleképpen', '8-féleképpen', '9-féleképpen'],
  answer: '6-féleképpen',
  keywords: ['kombinatorika', 'összeszámlálás', 'szorzás'],
  solution: `Mind a 3 pólóhoz 2 különböző nadrágot vehet fel:

3 · 2 = **6-féleképpen** öltözhet fel.`
},
{
  id: 'G4-S-T-38',
  slotId: 'S-T-38',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Tízórai választás',
  difficulty: 3,
  scenario: 'A büfében **3-féle szendvics** (sajtos, sonkás, vajas) és **4-féle gyümölcslé** (alma, narancs, barack, körte) kapható. Anna egy szendvicset és egy gyümölcslevet kér.',
  question: 'Hány különböző tízórait állíthat össze Anna?',
  options: [
    '7 különböző tízórait',
    '10 különböző tízórait',
    '12 különböző tízórait',
    '16 különböző tízórait'
  ],
  answer: '12 különböző tízórait',
  keywords: ['kombinatorika', 'összeszámlálás', 'szorzási elv'],
  solution: `Mind a 3 szendvicshez 4-féle gyümölcslevet választhat:

3 · 4 = **12 különböző tízórai** állítható össze.`
},
{
  id: 'G4-S-T-39',
  slotId: 'S-T-39',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.2',
  title: 'Melyik zacskóból húzzunk?',
  difficulty: 3,
  scenario: 'Négy átlátszatlan zacskóban csak **piros** és **fehér** golyók vannak. Csukott szemmel egyetlen golyót húzunk.',
  question: 'Melyik zacskóból a **legnagyobb az esélye**, hogy **piros** golyót húzunk?',
  visual: {
    type: 'table',
    caption: 'Golyók a zacskókban',
    headers: ['Zacskó', 'Piros golyó', 'Összes golyó'],
    rows: [
      ['A zacskó', '1 db', '10 db'],
      ['B zacskó', '1 db', '100 db'],
      ['C zacskó', '1 db', '1000 db'],
      ['D zacskó', '0 db', '10 db']
    ]
  },
  options: ['Az A zacskóból', 'A B zacskóból', 'A C zacskóból', 'A D zacskóból'],
  answer: 'Az A zacskóból',
  keywords: ['valószínűség', 'esély', 'összehasonlítás'],
  solution: `A D zacskóban egyáltalán nincs piros golyó. Az A, B és C zacskóban egyaránt **1 piros golyó** van.

Ott a legnagyobb az esély eltalálni az egyetlen pirosat, ahol a **legkevesebb** az összes golyó: **az A zacskóból** (10 golyó közül 1 piros).`
},
{
  id: 'G4-S-T-40',
  slotId: 'S-T-40',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.1',
  title: 'Dobókocka — milyen esemény?',
  difficulty: 1,
  scenario: 'Egy hagyományos hatoldalú dobókockán az **1, 2, 3, 4, 5, 6** pöttyök találhatók. Egyszer dobunk vele.',
  question: 'Milyen esemény az, hogy **7-est dobunk**?',
  options: [
    'Lehetetlen esemény',
    'Biztos esemény',
    'Nagyon valószínű esemény',
    'Lehetséges, de nem biztos esemény'
  ],
  answer: 'Lehetetlen esemény',
  keywords: ['valószínűség', 'lehetetlen esemény', 'dobókocka'],
  solution: `A hatoldalú dobókockán nincs 7-es oldal, a legnagyobb szám a 6.

Ezért 7-est dobni **lehetetlen esemény**.`
},
{
  id: 'G4-S-T-41',
  slotId: 'S-T-41',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Biciklik színe a tárolóban',
  difficulty: 2,
  scenario: 'Az iskola biciklitárolójában megszámolták a kerékpárokat szín szerint.',
  question: 'Hány **kék** bicikli áll a tárolóban?',
  visual: {
    type: 'frequencyTable',
    caption: 'Biciklik az udvaron',
    headers: ['Szín', 'Darabszám'],
    rows: [
      ['Piros', 9],
      ['Kék', 14],
      ['Zöld', 7],
      ['Fekete', 10]
    ]
  },
  options: ['7 bicikli', '9 bicikli', '14 bicikli', '40 bicikli'],
  answer: '14 bicikli',
  keywords: ['gyakorisági táblázat', 'adatleolvasás'],
  solution: `A táblázatban a **Kék** sor mellett a **14** áll.

Tehát **14 bicikli** kék a tárolóban.`
},
{
  id: 'G4-S-T-42',
  slotId: 'S-T-42',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Napi olvasási idő',
  difficulty: 1,
  scenario: 'Bence feljegyezte, hány percet olvasott hétfőtől péntekig. Az adatokat az oszlopdiagram mutatja.',
  question: 'Melyik napon olvasott Bence a **legkevesebbet**?',
  visual: {
    type: 'barChart',
    bars: [
      {
        label: 'Hétfő',
        value: 25,
        color: '#3b82f6'
      },
      {
        label: 'Kedd',
        value: 15,
        color: '#3b82f6'
      },
      {
        label: 'Szerda',
        value: 30,
        color: '#3b82f6'
      },
      {
        label: 'Csüt.',
        value: 20,
        color: '#3b82f6'
      },
      {
        label: 'Péntek',
        value: 35,
        color: '#3b82f6'
      }
    ],
    yMax: 40,
    yLabel: 'Idő (perc)'
  },
  options: ['Hétfőn', 'Kedden', 'Csütörtökön', 'Pénteken'],
  answer: 'Kedden',
  keywords: ['oszlopdiagram', 'legkisebb érték'],
  solution: `A legalacsonyabb oszlop a **Kedd** fölött van (**15 perc**).

Tehát **kedden** olvasott a legkevesebbet.`
},
{
  id: 'G4-S-T-43',
  slotId: 'S-T-43',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.8',
  thinkingSub: '1.6',
  title: 'Háziállatok a 4.c-ben',
  difficulty: 2,
  scenario: 'A Venn-diagram azt mutatja, hány gyereknek van otthon **kutyája**, illetve **macskája**.',
  question: 'Hány gyereknek van **kutyája és macskája is**?',
  visual: {
    type: 'venn',
    sets: [
      {
        label: 'Kutya',
        color: '#f59e0b'
      },
      {
        label: 'Macska',
        color: '#8b5cf6'
      }
    ],
    regions: {
      onlyA: 7,
      onlyB: 6,
      both: 4,
      neither: 8
    },
    universe: 25
  },
  options: ['4 gyereknek', '6 gyereknek', '7 gyereknek', '8 gyereknek'],
  answer: '4 gyereknek',
  keywords: ['Venn-diagram', 'metszet', 'halmazok'],
  solution: `A két kör közös (átfedő) részében a **4** áll.

Tehát **4 gyereknek** van kutyája és macskája is.`
},
{
  id: 'G4-S-T-44',
  slotId: 'S-T-44',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.6',
  thinkingSub: '1.4',
  title: 'Kétjegyű számok kártyákból',
  difficulty: 4,
  scenario: 'Három számkártyánk van: **2**, **5** és **8**. Kétjegyű számokat rakunk ki belőlük úgy, hogy egy számban **minden kártyát legfeljebb egyszer** használunk fel.',
  question: 'Hány különböző kétjegyű számot tudunk kirakni?',
  options: ['3 számot', '6 számot', '9 számot', '12 számot'],
  answer: '6 számot',
  keywords: ['kombinatorika', 'számképzés', 'összeszámlálás'],
  solution: `Soroljuk fel az összes lehetőséget:

- 2-essel kezdődő: **25, 28**
- 5-össel kezdődő: **52, 58**
- 8-assal kezdődő: **82, 85**

Összesen 3 · 2 = **6 számot** tudunk kirakni.`
},
{
  id: 'G4-S-T-45',
  slotId: 'S-T-45',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.9',
  thinkingSub: '1.1',
  title: 'Igaz vagy hamis állítás?',
  difficulty: 1,
  scenario: 'A tanító néni négy állítást írt fel a táblára a számokról.',
  question: 'Melyik állítás **IGAZ**?',
  options: [
    'Minden 0-ra végződő szám páros',
    'A 15 páros szám',
    'Minden kétjegyű szám nagyobb 50-nél',
    'A 8 kisebb, mint 5'
  ],
  answer: 'Minden 0-ra végződő szám páros',
  keywords: ['logika', 'igazságérték', 'páros számok'],
  solution: `Nézzük meg sorban az állításokat:

- A 15 páratlan, a 20 kétjegyű de kisebb 50-nél, a 8 pedig nagyobb 5-nél — ezek hamisak.
- A **0-ra végződő számok** mind oszthatók 2-vel, tehát **minden 0-ra végződő szám páros**.`
},
{
  id: 'G4-S-T-46',
  slotId: 'S-T-46',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.7',
  thinkingSub: '1.6',
  title: 'Fagylalt választása — fadiagram',
  difficulty: 2,
  scenario: 'A fagyizóban kétféle tölcsér (**édes**, **sós**) és négyféle gombóc (**csoki**, **vanília**, **eper**, **citrom**) közül választhatunk egyet-egyet. A fadiagram az összes összeállítást mutatja.',
  question: 'Hány különböző egygombócos fagylalt kérhető?',
  visual: {
    type: 'treeDiagram',
    root: 'Fagyi',
    levels: [
      {
        label: 'Tölcsér',
        branches: ['Édes', 'Sós']
      },
      {
        label: 'Íz',
        branches: ['Csoki', 'Vanília', 'Eper', 'Citrom']
      }
    ]
  },
  options: ['4 különböző fagylalt', '6 különböző fagylalt', '8 különböző fagylalt', '10 különböző fagylalt'],
  answer: '8 különböző fagylalt',
  keywords: ['fadiagram', 'kombinatorika', 'összeszámlálás'],
  solution: `A fadiagram alsó sorában 4 ág tartozik az édes tölcsérhez és 4 ág a sós tölcsérhez.

2 · 4 = **8 különböző fagylalt** kérhető.`
},
{
  id: 'G4-S-T-47',
  slotId: 'S-T-47',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Ügyességi játék pontjainak átlaga',
  difficulty: 4,
  scenario: 'Három jóbarát pontokat gyűjtött egy ügyességi játékban: **Dóra 10 pontot**, **Gergő 14 pontot**, **Máté 12 pontot** szerzett.',
  question: 'Mennyi a három gyerek pontszámának az **átlaga**?',
  options: ['11 pont', '12 pont', '13 pont', '36 pont'],
  answer: '12 pont',
  keywords: ['átlag', 'statisztikai számítás'],
  solution: `Először adjuk össze a három pontszámot:

10 + 14 + 12 = **36 pont**.

Ezután osszuk el 3 egyenlő részre: 36 : 3 = **12 pont**.`
},
{
  id: 'G4-S-T-48',
  slotId: 'S-T-48',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.3',
  thinkingSub: '1.4',
  title: 'Iskolai vásár — sütemények',
  difficulty: 3,
  scenario: 'Az iskolai vásáron feljegyezték, hány darab fogyott az egyes süteményekből.',
  question: 'Mennyivel több **kakaós csiga** fogyott, mint **pogácsa**?',
  visual: {
    type: 'frequencyTable',
    caption: 'Eladott sütemények',
    headers: ['Sütemény', 'Eladott darab'],
    rows: [
      ['Kakaós csiga', 45],
      ['Almás pite', 32],
      ['Pogácsa', 28],
      ['Túróstáska', 35]
    ]
  },
  options: ['13 darabbal', '17 darabbal', '27 darabbal', '73 darabbal'],
  answer: '17 darabbal',
  keywords: ['táblázat', 'különbség', 'terjedelem'],
  solution: `Kakaós csigából **45 darab**, pogácsából **28 darab** fogyott.

45 − 28 = **17 darabbal** fogyott több kakaós csiga.`
},
{
  id: 'G4-S-T-49',
  slotId: 'S-T-49',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.5',
  thinkingSub: '1.1',
  title: 'Labdahúzás — biztos esemény',
  difficulty: 1,
  scenario: 'Egy dobozban **12 sárga** pingponglabda van, más színű labda nincs benne. Csukott szemmel kiveszünk egy labdát.',
  question: 'Milyen esemény az, hogy **sárga labdát** húzunk?',
  options: ['Biztos esemény', 'Lehetetlen esemény', 'Lehetséges, de nem biztos esemény', 'Ritka esemény'],
  answer: 'Biztos esemény',
  keywords: ['valószínűség', 'biztos esemény'],
  solution: `Mivel a dobozban csak sárga labdák vannak, bármelyiket is húzzuk ki, mindenképpen sárga lesz.

Ez tehát **biztos esemény**.`
},
{
  id: 'G4-S-T-50',
  slotId: 'S-T-50',
  grade: 4,
  contentArea: 'S',
  thinkingLevel: 'T',
  contentSub: '4.1',
  thinkingSub: '1.6',
  title: 'Tavaszi hőmérséklet — vonaldiagram',
  difficulty: 2,
  scenario: 'Egy hétig minden délben megmérték a levegő hőmérsékletét az iskola udvarán. Az adatokat a vonaldiagram mutatja.',
  question: 'Melyik napon volt a **legmelegebb**?',
  visual: {
    type: 'lineChart',
    series: [
      {
        name: 'Hőmérséklet',
        color: '#ef4444',
        points: [
          {
            x: 'Hétfő',
            y: 15
          },
          {
            x: 'Kedd',
            y: 20
          },
          {
            x: 'Szerda',
            y: 25
          },
          {
            x: 'Csüt.',
            y: 20
          },
          {
            x: 'Péntek',
            y: 15
          }
        ]
      }
    ],
    yMin: 0,
    yMax: 30,
    yLabel: '°C'
  },
  options: ['Hétfőn', 'Kedden', 'Szerdán', 'Pénteken'],
  answer: 'Szerdán',
  keywords: ['vonaldiagram', 'legnagyobb érték', 'leolvasás'],
  solution: `A vonaldiagram legmagasabb pontja **Szerda** fölött van (**25 °C**).

Tehát **szerdán** volt a legmelegebb.`
}
];
