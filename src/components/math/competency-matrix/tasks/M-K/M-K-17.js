export default {
  id: 'M-K-17',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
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
    6: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'LKKT — 3, 4, 6 évente',
      difficulty: 6,
      scenario: 'Három ünnep találkozik 2024-ben. Utána A 3, B 4, C 6 évente ismétlődik.',
      question: 'Mikor esnek **legközelebb** egybe?',
      visual: {
        type: 'timelineYears',
        start: 2024,
        end: 2040,
        series: [
          {
            label: 'A',
            step: 3,
            color: '#2563eb'
          },
          {
            label: 'B',
            step: 4,
            color: '#16a34a'
          },
          {
            label: 'C',
            step: 6,
            color: '#ef4444'
          }
        ]
      },
      options: ['2031', '2036', '2041', '2048'],
      answer: '2036',
      keywords: ['legkisebb közös többszörös'],
      solution: 'lkkt(3, 4, 6) = **12**. 2024 + 12 = **2036**.'
    },
    8: {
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
    }
  }
};
