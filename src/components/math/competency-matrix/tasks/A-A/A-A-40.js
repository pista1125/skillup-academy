export default {
  id: 'A-A-40',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '2.4',
      title: 'Túra három szakaszban',
      difficulty: 4,
      scenario: 'A cserkészek egy tisztásról indultak. Először **3 km**-t mentek **északra**, aztán **5 km**-t **keletre**, végül **3 km**-t **délre**.',
      question: 'Hol vannak most a tisztáshoz képest?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'point',
            at: [1, 1],
            label: 'tisztás'
          },
          {
            kind: 'line',
            from: [1, 1],
            to: [1, 4],
            color: '#2563eb',
            width: 3,
            arrow: true
          },
          {
            kind: 'text',
            at: [7.4, 4.4],
            text: 'É ↑',
            color: '#ef4444'
          }
        ]
      },
      options: ['Keletre, 5 km-re', 'Keletre, 11 km-re', 'Északra, 3 km-re', 'Nyugatra, 5 km-re'],
      answer: 'Keletre, 5 km-re',
      keywords: ['égtájak', 'útvonal'],
      solution: `Rajzold tovább az útvonalat (egy rácsnyi 1 km)!

- 3 km északra: felfelé 3,
- 5 km keletre: jobbra 5,
- 3 km délre: lefelé 3 — ezzel visszaértek a tisztás magasságába.

A végpont tehát a tisztástól **keletre, 5 km-re** van.

*A 11 km a megtett út hossza (3 + 5 + 3), nem a távolság.*`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.4',
      title: 'Túra — 3 szakasz',
      difficulty: 5,
      scenario: 'A túrázó **(0;0)**-ból indul: 4 egység észak, 3 egység kelet, 2 egység dél.',
      question: 'Milyen irányba van a kiindulóponthoz képest a végpont?',
      visual: {
        type: 'compass',
        center: 'S',
        points: [
          {
            label: 'V',
            direction: 'NE'
          }
        ]
      },
      options: ['Északra', 'Északkeletre', 'Keletre', 'Délkeletre'],
      answer: 'Északkeletre',
      keywords: ['égtájak', 'útvonal'],
      solution: 'Végpont: $(3; 2)$. $x>0, y>0$ → **északkeletre**.'
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '2.4',
      title: 'Hol van a tájékozódási futó?',
      difficulty: 6,
      scenario: 'Egy tájfutó a rajttól **3 km**-t fut **északra**, aztán **7 km**-t **keletre**, végül **9 km**-t **délre**.',
      question: 'Milyen messze van légvonalban a rajttól?',
      options: ['≈ 7,6 km', '≈ 9,2 km', '13 km', '19 km'],
      answer: '≈ 9,2 km',
      keywords: ['égtájak', 'Pitagorasz-tétel', 'elmozdulás'],
      solution: `Vegyük a rajtot origónak (kelet: $+x$, észak: $+y$).

- 3 km észak: $(0; 3)$,
- 7 km kelet: $(7; 3)$,
- 9 km dél: $(7; -6)$.

Távolság: $\\sqrt{7^2 + 6^2} = \\sqrt{85} \\approx \\mathbf{9{,}2}$ km.

*A 19 km a lefutott út; a 13 km a „kelet + dél” ($7 + 6$) összeg.*`
    }
  }
};
