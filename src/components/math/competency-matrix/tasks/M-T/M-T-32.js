export default {
  id: 'M-T-32',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Kerítés a kiskert körül',
      difficulty: 2,
      scenario: 'Zoliék téglalap alakú kiskertje **9 m** hosszú és **4 m** széles.',
      question: 'Mekkora a kiskert **kerülete**?',
      visual: {
        type: 'rectangle',
        widthM: 9,
        heightM: 4,
        label: 'kiskert',
        fill: '#dcfce7',
        unit: 'm'
      },
      options: ['13 m', '22 m', '26 m', '36 m'],
      answer: '26 m',
      keywords: ['kerület', 'téglalap'],
      solution: `A téglalap kerületét a négy oldal hosszának összege adja:

9 + 4 + 9 + 4 = **26 m**.

*Vigyázz: a 36 m² a kert területe (9 · 4), nem a kerülete!*`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '1.3',
      title: 'Téglalap kerülete — kert',
      difficulty: 2,
      scenario: 'Egy téglalap alakú veteményes kert **oldalai 8 m és 5 m**.',
      question: 'Mennyi a kert **kerülete**?',
      visual: {
        type: 'rectangle',
        width: 8,
        height: 5,
        unit: 'm',
        label: 'Kert'
      },
      options: ['13 m', '18 m', '26 m', '40 m'],
      answer: '26 m',
      keywords: ['kerület', 'téglalap', 'kert'],
      solution: '$K = 2 \\cdot (8 + 5) = 2 \\cdot 13 = \\mathbf{26}$ m.'
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Kör alakú futópálya kerülete',
      difficulty: 3,
      scenario: 'Egy sporttelep bemelegítő köre szabályos kör alakú, sugara **25 m**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
      question: 'Milyen hosszú egy teljes kör a pályán?',
      visual: {
        type: 'figure',
        width: 8,
        height: 8,
        shapes: [
          {
            kind: 'circle',
            c: [4, 4],
            r: 3,
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'line',
            from: [4, 4],
            to: [7, 4],
            color: '#ef4444',
            width: 2.5
          },
          {
            kind: 'point',
            at: [4, 4],
            color: '#0f172a'
          },
          {
            kind: 'text',
            at: [5.5, 4.55],
            text: 'r = 25 m',
            color: '#b91c1c'
          }
        ]
      },
      options: ['78,5 m', '157 m', '314 m', '1962,5 m'],
      answer: '157 m',
      keywords: ['kör', 'kerület', 'sugár'],
      solution: `A kör kerülete $K = 2 \\cdot r \\cdot \\pi$:
$$K = 2 \\cdot 25 \\cdot 3{,}14 = 50 \\cdot 3{,}14 = \\mathbf{157\\text{ m}}$$

*A 78,5 m a félkör hossza ($r \\cdot \\pi$), az 1962,5 m pedig a kör területének számértéke ($r^2 \\cdot \\pi$).*`
    }
  }
};
