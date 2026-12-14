export default {
  id: 'A-K-23',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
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
    6: {
      contentSub: '3.2.2',
      thinkingSub: '3.3',
      title: 'Dobozba pakolás — több réteg',
      difficulty: 6,
      scenario: 'Egy **20 × 15 × 10 cm**-es dobozba **5 cm** élű kis kockákat rakunk.',
      question: 'Hány kis kocka fér el?',
      visual: {
        type: 'box3d',
        box: {
          l: 20,
          w: 15,
          h: 10
        },
        cubeEdge: 5,
        unit: 'cm'
      },
      options: ['12', '18', '24', '30'],
      answer: '24',
      keywords: ['csomagolás', 'térfogat'],
      solution: '$20/5 \\cdot 15/5 \\cdot 10/5 = 4 \\cdot 3 \\cdot 2 = \\mathbf{24}$ db.'
    },
    8: {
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
    }
  }
};
