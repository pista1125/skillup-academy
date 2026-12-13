export default {
  id: 'A-A-34',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Milyen messze lakik Juli?',
      difficulty: 4,
      scenario: 'A falu térképén egy rácsnyi távolság a valóságban **50 m**. Ádám háza az **Á**, Juli háza a **J** pontnál van, ugyanazon az egyenes utcán.',
      question: 'Milyen messze van a két ház egymástól?',
      visual: {
        type: 'coordinateGrid',
        xMin: 0,
        xMax: 8,
        yMin: 0,
        yMax: 4,
        points: [
          {
            label: 'Á',
            x: 1,
            y: 2
          },
          {
            label: 'J',
            x: 6,
            y: 2
          }
        ],
        lines: [
          {
            x1: 0,
            y1: 2,
            x2: 8,
            y2: 2,
            color: '#94a3b8'
          }
        ]
      },
      options: ['200 m', '250 m', '300 m', '350 m'],
      answer: '250 m',
      keywords: ['távolság', 'térkép', 'arány'],
      solution: `A két ház között 6 − 1 = **5 rácsnyi** a távolság.

Egy rácsnyi 50 m, így 5 · 50 = **250 m**.`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Két pont távolsága',
      difficulty: 3,
      scenario: 'A **koordináta-rendszerben** $A(2; 1)$ és $B(2; 7)$ pontokat összekötjük.',
      question: 'Mekkora a szakasz hossza?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 5,
        yMin: -1,
        yMax: 9,
        points: [
          {
            label: 'A',
            x: 2,
            y: 1
          },
          {
            label: 'B',
            x: 2,
            y: 7
          }
        ]
      },
      options: ['4', '5', '6', '8'],
      answer: '6',
      keywords: ['koordináta', 'távolság'],
      solution: 'Azonos $x$-ek → $|7 - 1| = \\mathbf{6}$.'
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '2.3',
      title: 'Két pont távolsága',
      difficulty: 4,
      scenario: 'Egy játéktérképen a két kincsesláda helye $A(-2; 1)$ és $B(4; 9)$.',
      question: 'Milyen messze vannak egymástól (egységben)?',
      visual: {
        type: 'coordinateGrid',
        xMin: -3,
        xMax: 5,
        yMin: 0,
        yMax: 10,
        points: [
          {
            label: 'A',
            x: -2,
            y: 1
          },
          {
            label: 'B',
            x: 4,
            y: 9
          }
        ],
        lines: [
          {
            x1: -2,
            y1: 1,
            x2: 4,
            y2: 9,
            dashed: true
          }
        ]
      },
      options: ['8', '10', '≈ 12', '14'],
      answer: '10',
      keywords: ['távolság', 'koordináták', 'Pitagorasz-tétel'],
      solution: `Eltérés: $x$-ben $4 - (-2) = 6$, $y$-ban $9 - 1 = 8$.

$AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = \\mathbf{10}$.`
    }
  }
};
