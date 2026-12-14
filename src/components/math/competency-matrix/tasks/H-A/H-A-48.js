export default {
  id: 'H-A-48',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Könyvek a polcokon',
      difficulty: 6,
      scenario: 'Egy négy polcból álló könyvespolcon a legfelső polcon **9 könyv** áll, és lefelé haladva minden polcon **4-gyel több** könyv van, mint a felette levőn.',
      question: 'Hány könyv van **összesen** a négy polcon?',
      visual: {
        type: 'table',
        caption: 'Könyvek száma polconként',
        headers: ['Polc', 'Könyvek száma'],
        rows: [
          ['1. polc (felső)', '9 db'],
          ['2. polc', '13 db'],
          ['3. polc', '?'],
          ['4. polc (alsó)', '?']
        ]
      },
      options: ['52 könyv', '56 könyv', '60 könyv', '64 könyv'],
      answer: '60 könyv',
      keywords: ['sorozat összege', 'táblázat', 'összeadás'],
      solution: `Számoljuk ki a hiányzó két polcot:
- 3. polc: 13 + 4 = 17 könyv
- 4. polc: 17 + 4 = 21 könyv

Adjuk össze mind a négy polcot:
- 9 + 13 + 17 + 21 = (9 + 21) + (13 + 17) = 30 + 30 = **60 könyv**.`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Könyvespolc — sorozat',
      difficulty: 4,
      scenario: 'A legalsó polcon **24** könyv fér el; minden fentebbi polcon **3-mal kevesebb**.',
      question: 'Hány könyv fér a **6.** (legfelső) polcra?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 24,
            label: '1. polc'
          },
          {
            count: 21,
            label: '2. polc'
          },
          {
            count: 18,
            label: '3. polc'
          },
          {
            count: 15,
            label: '4. polc'
          }
        ]
      },
      options: ['6', '9', '12', '15'],
      answer: '9',
      keywords: ['sorozat', 'n-edik tag'],
      solution: '$a_6 = 24 - 5 \\cdot 3 = \\mathbf{9}$ könyv.'
    },
    8: {
      contentSub: '2.1.2',
      thinkingSub: '2.2',
      title: 'Egyenes hozzárendelési szabálya',
      difficulty: 3,
      scenario: 'A koordináta-rendszerben ábrázolt egyenes áthalad az **$A(0; -2)$** és a **$B(2; 4)$** pontokon.',
      question: 'Melyik hozzárendelési szabály tartozik ehhez az egyeneshez?',
      visual: {
        type: 'coordinateGrid',
        xMin: -3,
        xMax: 4,
        yMin: -5,
        yMax: 7,
        points: [
          {
            label: 'A',
            x: 0,
            y: -2,
            color: '#ef4444'
          },
          {
            label: 'B',
            x: 2,
            y: 4,
            color: '#ef4444'
          }
        ],
        lines: [
          {
            x1: -1,
            y1: -5,
            x2: 3,
            y2: 7,
            color: '#2563eb'
          }
        ]
      },
      options: ['y = 3x − 2', 'y = 2x − 2', 'y = 3x + 2', 'y = −3x − 2'],
      answer: 'y = 3x − 2',
      keywords: ['lineáris függvény', 'grafikon', 'meredekség'],
      solution: `A lineáris függvény alakja $y = m \\cdot x + b$.

1. Az $A(0; -2)$ pont megadja az $y$-tengelymetszetet: $b = -2$.
2. A meredekség az $A(0; -2)$ és $B(2; 4)$ pontokból:
$$m = \\frac{4 - (-2)}{2 - 0} = \\frac{6}{2} = 3.$$

Tehát a szabály: $\\mathbf{y = 3x - 2}$.

Ellenőrzés: $x = 2$-re $y = 3 \\cdot 2 - 2 = 4$ ✓.

*A „y = 2x − 2” akkor adódik, ha a $4 - (-2)$ helyett $4 - 2$-vel számolunk, a „y = 3x + 2” pedig előjelhiba a tengelymetszetnél.*`
    }
  }
};
