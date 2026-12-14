export default {
  id: 'M-K-08',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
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
    6: {
      contentSub: '1.1.4',
      thinkingSub: '3.2',
      title: 'Zsebpénz részei',
      difficulty: 5,
      scenario: 'Botond **6 000 Ft** zsebpénzt kapott. Az összeg $\\tfrac{1}{3}$-át **könyvre**, $\\tfrac{1}{4}$-ét **ajándékra**, a maradékot **megtakarítja**.',
      question: 'Hány forintot tesz félre megtakarításként?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Könyv (1/3)',
            count: '?',
            unit: 'Ft',
            color: '#dbeafe'
          },
          {
            label: 'Ajándék (1/4)',
            count: '?',
            unit: 'Ft',
            color: '#fde68a'
          },
          {
            label: 'Megtakarítás',
            count: '?',
            unit: 'Ft',
            color: '#dcfce7'
          }
        ]
      },
      answer: '2 500 Ft',
      keywords: ['tört', 'rész-egész', 'közös nevező'],
      solution: `**Közös nevezős összeg a költéshez:**

1. Könyv: $\\tfrac{1}{3}$ → $\\tfrac{4}{12}$.
2. Ajándék: $\\tfrac{1}{4}$ → $\\tfrac{3}{12}$.
3. Elköltött rész: $\\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{12}$.
4. Megtakarítás része: $1 - \\tfrac{7}{12} = \\tfrac{5}{12}$.
5. Összeg: $6000 \\cdot \\tfrac{5}{12} = 500 \\cdot 5 = \\mathbf{2500}$ Ft.`
    },
    8: {
      contentSub: '1.1.4',
      thinkingSub: '3.2',
      title: 'Nyári diákmunka bevétele',
      difficulty: 6,
      scenario: 'Marci a nyári diákmunkával keresett pénzének $\\frac{1}{4}$-ét félretette egy kerékpárra. A **maradék** $\\frac{2}{5}$-éből fejhallgatót vásárolt, végül az **ezután megmaradt** összeg $\\frac{1}{3}$-át könyvekre költötte. Így pontosan **27 000 Ft**-ja maradt.',
      question: 'Mennyit keresett Marci összesen a nyári diákmunkával?',
      visual: {
        type: 'figure',
        width: 10,
        height: 2.6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.8],
              [2.75, 0.8],
              [2.75, 1.9],
              [0.5, 1.9]
            ],
            fill: '#bfdbfe',
            stroke: '#1d4ed8',
            label: '1/4'
          },
          {
            kind: 'polygon',
            points: [
              [2.75, 0.8],
              [5.45, 0.8],
              [5.45, 1.9],
              [2.75, 1.9]
            ],
            fill: '#fde68a',
            stroke: '#b45309',
            label: 'mar. 2/5'
          },
          {
            kind: 'polygon',
            points: [
              [5.45, 0.8],
              [6.8, 0.8],
              [6.8, 1.9],
              [5.45, 1.9]
            ],
            fill: '#fecaca',
            stroke: '#b91c1c',
            label: '1/3'
          },
          {
            kind: 'polygon',
            points: [
              [6.8, 0.8],
              [9.5, 0.8],
              [9.5, 1.9],
              [6.8, 1.9]
            ],
            fill: '#bbf7d0',
            stroke: '#15803d',
            label: '27 000 Ft'
          }
        ]
      },
      options: ['67 500 Ft', '81 000 Ft', '90 000 Ft', '108 000 Ft'],
      answer: '90 000 Ft',
      keywords: ['törtrész', 'maradék', 'visszaszámolás'],
      solution: `Követhetjük a megmaradó részeket lépésről lépésre:
1. A kerékpárra félretett $\\frac{1}{4}$ után marad: $1 - \\frac{1}{4} = \\frac{3}{4}$.
2. A maradék $\\frac{2}{5}$-ének elköltése után a maradék $\\frac{3}{5}$-e marad meg:
   $$\\frac{3}{4} \\cdot \\frac{3}{5} = \\frac{9}{20}.$$
3. Ennek $\\frac{1}{3}$-a elköltése után a $\\frac{2}{3}$-a marad:
   $$\\frac{9}{20} \\cdot \\frac{2}{3} = \\frac{3}{10}.$$

Tehát az eredeti összeg $\\frac{3}{10}$ része $27\\,000$ Ft:
$$\\frac{1}{10} \\text{ rész} = 9000 \\text{ Ft} \\implies \\text{teljes összeg} = 10 \\cdot 9000 = \\mathbf{90\\,000 \\text{ Ft.}}$$

*Visszafelé is számolhatunk: $27\\,000 : \\frac{2}{3} = 40\\,500$, majd $40\\,500 : \\frac{3}{5} = 67\\,500$, végül $67\\,500 : \\frac{3}{4} = 90\\,000$ Ft. A 67 500 Ft a legutolsó visszaszámolási lépés elhagyása.*`
    }
  }
};
