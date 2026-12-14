export default {
  id: 'S-A-20',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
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
    6: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Venn — zenei klub és sportkör',
      difficulty: 4,
      scenario: 'Egy 30 fős osztályban **14** tanuló jár zenei klubba, **16** sportkörbe, és **6** tanuló **mindkettőbe**.',
      question: 'Hány tanuló jár **legalább az egyikbe**?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Zene',
            color: '#a855f7'
          },
          {
            label: 'Sport',
            color: '#22c55e'
          }
        ],
        regions: {
          onlyA: 8,
          onlyB: 10,
          both: 6,
          neither: 6
        },
        universe: 30
      },
      options: ['20', '24', '26', '30'],
      answer: '24',
      keywords: ['Venn', 'szitaformula'],
      solution: `**Szitaformula:**

$$|Z \\cup S| = 14 + 16 - 6 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    },
    8: {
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
    }
  }
};
