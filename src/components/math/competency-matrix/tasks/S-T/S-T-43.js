export default {
  id: 'S-T-43',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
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
    6: {
      contentSub: '4.8',
      thinkingSub: '1.6',
      title: 'Venn-diagram — leolvasás',
      difficulty: 2,
      scenario: 'Az osztályban a sporttevékenységet Venn-diagram ábrázolja: tenisz és úszás.',
      question: 'Hányan **mindkét** sportot űzik?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Tenisz',
            color: '#22c55e'
          },
          {
            label: 'Úszás',
            color: '#0ea5e9'
          }
        ],
        regions: {
          onlyA: 5,
          onlyB: 8,
          both: 3,
          neither: 9
        },
        universe: 25
      },
      options: ['3', '5', '8', '9'],
      answer: '3',
      keywords: ['Venn-diagram', 'metszet'],
      solution: `**A két halmaz metszetében 3 áll.**

**A helyes válasz: 3.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '1.6',
      title: 'Szakkörök — halmazok uniója Venn-diagramon',
      difficulty: 3,
      scenario: 'A 8.a osztály **30** tanulójának szakköri részvételét a Venn-diagram mutatja ($R$: robotika, $F$: fotó).',
      question: 'Hány tanuló jár **legalább az egyik** szakkörre ($R \\cup F$)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Robotika (R)',
            color: '#2563eb'
          },
          {
            label: 'Fotó (F)',
            color: '#16a34a'
          }
        ],
        regions: {
          onlyA: 11,
          both: 5,
          onlyB: 8,
          neither: 6
        },
        universe: 30
      },
      options: ['5 fő', '19 fő', '24 fő', '29 fő'],
      answer: '24 fő',
      keywords: ['Venn-diagram', 'unió', 'halmazok'],
      solution: `Az $R \\cup F$ unióba a két körben szereplő mindhárom tartomány beletartozik:

$$11 + 5 + 8 = \\mathbf{24}\\text{ fő}$$

(Ugyanez megkapható a külső rész levonásával is: $30 - 6 = 24$ fő.)

*A 19 fő kihagyja a mindkét szakkörre járó 5 diákot ($11 + 8$), a 29 fő pedig kétszer számolja a metszetet ($16 + 13$).*`
    }
  }
};
