export default {
  id: 'M-A-06',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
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
    6: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Gyümölcssaláta arány',
      difficulty: 4,
      scenario: 'Egy receptben a **gyümölcssaláta** arányai: **2 rész** alma, **3 rész** banán, **1 rész** szőlő. Panni **3 kg alma**-hoz elkészíti a salátát.',
      question: 'Hány kg banánra van szüksége?',
      visual: {
        type: 'recipe',
        servingsOriginal: '2 : 3 : 1',
        servingsTarget: '3 kg alma',
        ingredients: [
          {
            name: 'Alma',
            amount: 2,
            unit: 'rész'
          },
          {
            name: 'Banán',
            amount: 3,
            unit: 'rész'
          },
          {
            name: 'Szőlő',
            amount: 1,
            unit: 'rész'
          }
        ],
        highlight: 'Banán'
      },
      options: ['2 kg', '3 kg', '4,5 kg', '6 kg'],
      answer: '4,5 kg',
      keywords: ['arány', 'szorzás'],
      solution: `**Arány alkalmazása:**

1. 2 rész alma = 3 kg → **1 rész** = $3 \\div 2 = 1{,}5$ kg.
2. Banán 3 rész: $3 \\cdot 1{,}5 = 4{,}5$ kg.

**A helyes válasz: 4,5 kg.**`
    },
    8: {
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
    }
  }
};
