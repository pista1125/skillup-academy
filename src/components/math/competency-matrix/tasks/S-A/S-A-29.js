export default {
  id: 'S-A-29',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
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
    6: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Venn — csak olvas',
      difficulty: 4,
      scenario: 'Egy könyvtári kérdőívre 40 fő válaszolt. **22** olvas szépirodalmat, **18** szakkönyvet, **10** mindkettőt.',
      question: 'Hányan olvasnak **csak szépirodalmat**?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Szépirod.',
            color: '#ec4899'
          },
          {
            label: 'Szakkönyv',
            color: '#2563eb'
          }
        ],
        regions: {
          onlyA: 12,
          onlyB: 8,
          both: 10,
          neither: 10
        },
        universe: 40
      },
      options: ['8', '10', '12', '18'],
      answer: '12',
      keywords: ['Venn', 'metszet'],
      solution: `**Csak szépirodalom:** $22 - 10 = \\mathbf{12}$.

**A helyes válasz: 12.**`
    },
    8: {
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
    }
  }
};
