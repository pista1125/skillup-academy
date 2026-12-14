export default {
  id: 'S-A-37',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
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
    6: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Hobbi — metszet számítás',
      difficulty: 4,
      scenario: 'Az osztályban 25 diákból **15** szereti a focit, **12** az úszást. Összesen **22** diák kedveli legalább az egyiket.',
      question: 'Hányan szeretik **mindkettőt**?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Foci',
            color: '#22c55e'
          },
          {
            label: 'Úszás',
            color: '#0ea5e9'
          }
        ],
        regions: {
          onlyA: 10,
          onlyB: 7,
          both: 5,
          neither: 3
        },
        universe: 25
      },
      options: ['3', '5', '7', '10'],
      answer: '5',
      keywords: ['Venn', 'szitaformula'],
      solution: `**Szitaformula:** $|F \\cup Ú| = |F| + |Ú| - |F \\cap Ú|$.

$22 = 15 + 12 - x \\Rightarrow x = 27 - 22 = \\mathbf{5}$.

**A helyes válasz: 5.**`
    },
    8: {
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
    }
  }
};
