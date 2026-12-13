export default {
  id: 'A-A-45',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'A STOP tábla kerülete',
      difficulty: 3,
      scenario: 'A STOP tábla **nyolcszög** alakú, és minden oldala egyforma: **25 cm**.',
      question: 'Mekkora a tábla kerülete?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2.09, 0.8],
              [3.91, 0.8],
              [5.2, 2.09],
              [5.2, 3.91],
              [3.91, 5.2],
              [2.09, 5.2],
              [0.8, 3.91],
              [0.8, 2.09]
            ],
            fill: '#dc2626',
            stroke: '#7f1d1d'
          },
          {
            kind: 'text',
            at: [3, 3],
            text: 'STOP',
            size: 22,
            color: '#ffffff'
          },
          {
            kind: 'dim',
            from: [2.09, 0.8],
            to: [3.91, 0.8],
            text: '25 cm',
            offset: -0.45
          }
        ]
      },
      options: ['1 m 50 cm', '2 m', '2 m 50 cm', '3 m'],
      answer: '2 m',
      keywords: ['kerület', 'nyolcszög', 'mértékegység'],
      solution: `A nyolcszögnek **8** oldala van: 8 · 25 cm = **200 cm**.

200 cm = **2 m**.`
    },
    6: {
      contentSub: '3.1.1',
      thinkingSub: '2.3',
      title: 'Szabályos nyolcszög szöge',
      difficulty: 5,
      scenario: 'Egy **szabályos nyolcszög** (STOP-tábla formája) belső szögeit vizsgáljuk.',
      question: 'Mekkora egy belső szöge?',
      visual: {
        type: 'formula',
        text: 'szabályos nyolcszög'
      },
      options: ['108°', '120°', '135°', '144°'],
      answer: '135°',
      keywords: ['szög', 'szabályos sokszög'],
      solution: '$(8-2) \\cdot 180° = 1080°$. Egy szög: $\\dfrac{1080°}{8} = \\mathbf{135°}$.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '2.4',
      title: 'Nyolcszögek és négyzetek a járdán',
      difficulty: 5,
      scenario: 'Egy járdát szabályos nyolcszög alakú lapokkal és köztük kis négyzetekkel burkolnak, hézag nélkül. Minden csúcsban **két nyolcszög és egy négyzet** találkozik.',
      question: 'Mekkora szög marad szabadon egy csúcsnál a két nyolcszög mellett (ezt tölti ki a négyzet)?',
      options: ['45°', '60°', '90°', '135°'],
      answer: '90°',
      keywords: ['szabályos sokszög', 'belső szög', 'parkettázás'],
      solution: `A szabályos nyolcszög egy belső szöge: $\\dfrac{(8 - 2) \\cdot 180°}{8} = 135°$.

Egy csúcs körül $360°$ van: $360° - 2 \\cdot 135° = \\mathbf{90°}$ — pont egy négyzet derékszöge.`
    }
  }
};
