export default {
  id: 'S-A-08',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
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
    6: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Halmazok — nyelvtanulók',
      difficulty: 4,
      scenario: 'Egy osztály 25 tanulója közül **15** tanul **angolt**, **10** tanul **németet**, és **4** tanuló **mindkét** nyelvet tanulja.',
      question: 'Hányan tanulnak **csak angolt** (németet nem)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Angol',
            color: '#2563eb'
          },
          {
            label: 'Német',
            color: '#dc2626'
          }
        ],
        regions: {
          onlyA: 11,
          onlyB: 6,
          both: 4,
          neither: 4
        },
        universe: 25
      },
      options: ['4', '6', '11', '15'],
      answer: '11',
      keywords: ['Venn-diagram', 'halmazműveletek', 'szitaformula'],
      solution: `**Venn-diagram kiszámolása:**

- Csak angol: $15 - 4 = \\mathbf{11}$
- Csak német: $10 - 4 = 6$
- Mindkettő: $4$
- Egyiket sem: $25 - (11+6+4) = 4$

**A helyes válasz: 11 tanuló.**`
    },
    8: {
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
    }
  }
};
