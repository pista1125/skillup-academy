export default {
  id: 'A-T-21',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Kiskert körbekerítése',
      difficulty: 2,
      scenario: 'Nagymama téglalap alakú kiskertje **14 m** hosszú és **6 m** széles. Teljesen körbekerítik dróthálóval.',
      question: 'Hány méter dróthálóra van szükség a kert **kerületéhez**?',
      visual: {
        type: 'rectangle',
        widthM: 14,
        heightM: 6,
        unit: 'm',
        label: 'kiskert',
        fill: '#dcfce7'
      },
      options: ['20 m', '34 m', '40 m', '84 m'],
      answer: '40 m',
      keywords: ['kerület', 'téglalap'],
      solution: `A téglalap kerülete a négy oldal összege:

14 + 6 + 14 + 6 = **40 m**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Téglalap kerülete — virágágyás',
      difficulty: 1,
      scenario: 'Egy virágágyás **9 m** hosszú és **3 m** széles.',
      question: 'Mekkora az ágyás **kerülete**?',
      visual: {
        type: 'rectangle',
        widthM: 9,
        heightM: 3,
        label: 'virág',
        fill: '#ffd0d0',
        unit: 'm'
      },
      options: ['12 m', '18 m', '24 m', '27 m'],
      answer: '24 m',
      keywords: ['kerület', 'téglalap'],
      solution: '$K = 2 \\cdot (9 + 3) = 2 \\cdot 12 = \\mathbf{24}$ m.'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Paralelogramma alakú virágágyás',
      difficulty: 3,
      scenario: 'Egy paralelogramma alakú virágágyás egyik oldala **8 m**, a hozzá tartozó magasság **4,5 m**, a másik oldala **6 m**.',
      question: 'Mekkora a virágágyás területe?',
      visual: {
        type: 'figure',
        width: 10.5,
        height: 5.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.8],
              [7.5, 0.8],
              [9.3, 4.5],
              [2.8, 4.5]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'line',
            from: [2.8, 4.5],
            to: [2.8, 0.8],
            color: '#dc2626',
            dashed: true,
            width: 2
          },
          {
            kind: 'rightAngle',
            at: [2.8, 0.8],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'dim',
            from: [1, 0.8],
            to: [7.5, 0.8],
            text: '8 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [2.8, 0.8],
            to: [2.8, 4.5],
            text: '4,5 m',
            offset: -0.65
          },
          {
            kind: 'dim',
            from: [7.5, 0.8],
            to: [9.3, 4.5],
            text: '6 m',
            offset: -0.55
          }
        ]
      },
      options: ['27 m²', '28 m²', '36 m²', '48 m²'],
      answer: '36 m²',
      keywords: ['paralelogramma területe', 'magasság'],
      solution: `A paralelogramma területe az oldal és a **hozzá tartozó magasság** szorzata:
$T = a \\cdot m_a = 8 \\cdot 4{,}5 = \\mathbf{36}$ m².

*A 48 m² a két oldal szorzata ($8 \\cdot 6$), a 28 m pedig a kerülete — a 6 m-es oldalra a területhez nincs szükség.*`
    }
  }
};
