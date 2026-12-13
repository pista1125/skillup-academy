export default {
  id: 'A-A-48',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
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
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.4',
      title: 'Térképen — úthossz',
      difficulty: 5,
      scenario: 'A hajó **H(1;2)** és az **A sziget (6;2)**, **B sziget (6;6)**. A hajó először $A$-ba megy, majd $B$-be.',
      question: 'Mennyi rácsegységet tesz meg **összesen**?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 8,
        start: {
          x: 1,
          y: 2,
          label: 'H'
        },
        islands: [
          {
            x: 6,
            y: 2,
            label: 'A'
          },
          {
            x: 6,
            y: 6,
            label: 'B'
          }
        ]
      },
      options: ['5', '7', '9', '11'],
      answer: '9',
      keywords: ['távolság', 'útvonal'],
      solution: '$H\\to A$: $|6-1| = 5$. $A\\to B$: $|6-2|=4$. Összesen: $5+4 = \\mathbf{9}$.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Túraútvonal a turistatérképen',
      difficulty: 4,
      scenario: 'Egy **1 : 50 000** méretarányú turistatérképen a túraútvonal három egyenes szakaszból áll: **4,2 cm**, **3,6 cm** és **5,2 cm**.',
      question: 'Milyen hosszú a túraútvonal a valóságban?',
      options: ['0,65 km', '6,5 km', '13 km', '65 km'],
      answer: '6,5 km',
      keywords: ['méretarány', 'térkép', 'mértékegység-átváltás'],
      solution: `A térképen: $4{,}2 + 3{,}6 + 5{,}2 = 13$ cm.

Valóságban: $13 \\cdot 50\\,000 = 650\\,000$ cm $= 6500$ m $= \\mathbf{6{,}5}$ km.`
    }
  }
};
