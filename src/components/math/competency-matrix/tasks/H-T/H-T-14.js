export default {
  id: 'H-T-14',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Hiányzó szám a dobozban',
      difficulty: 2,
      scenario: 'Figyeld meg az alábbi nyitott mondatot!',
      question: 'Melyik szám kerül a **□** helyére, hogy az egyenlőség igaz legyen?',
      visual: {
        type: 'formula',
        formula: '□ + 24 = 60',
        variables: [
          {
            name: '□',
            desc: 'a keresett szám'
          }
        ]
      },
      options: ['34', '36', '46', '84'],
      answer: '36',
      keywords: ['nyitott mondat', 'kivonás', 'hiányzó tag'],
      solution: `Ha 60-ból elvesszük a 24-et, megkapjuk a hiányzó számot:

60 − 24 = **36**.

Ellenőrzés: 36 + 24 = 60.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Hőmérséklet — tavasz',
      difficulty: 2,
      scenario: 'A diagram egy hét napjainak átlaghőmérsékletét mutatja.',
      question: 'Melyik napon volt a **legmelegebb**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: '°C',
        yMin: 0,
        yMax: 29,
        series: [
          {
            name: 'Hőm.',
            color: '#ef4444',
            points: [
              {
                x: 'Hé',
                y: 18
              },
              {
                x: 'Ke',
                y: 20
              },
              {
                x: 'Sze',
                y: 22
              },
              {
                x: 'Csü',
                y: 24
              },
              {
                x: 'Pé',
                y: 21
              },
              {
                x: 'Szo',
                y: 19
              },
              {
                x: 'Vas',
                y: 17
              }
            ]
          }
        ]
      },
      options: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök'],
      answer: 'Csütörtök',
      keywords: ['vonaldiagram', 'adatleolvasás'],
      solution: 'A legmagasabb oszlop: **24°C** a(z) **csütörtök** napon.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.1',
      title: 'Egyenes meredeksége',
      difficulty: 3,
      scenario: 'A koordináta-rendszerben ábrázolt egyenes átmegy a $P(0; 3)$ és a $Q(1; 1)$ pontokon.',
      question: 'Mennyi ennek az egyenesnek a meredeksége?',
      visual: {
        type: 'coordinateGrid',
        xMin: -2,
        xMax: 4,
        yMin: -2,
        yMax: 5,
        lines: [
          {
            x1: -1,
            y1: 5,
            x2: 2,
            y2: -1,
            color: '#2563eb'
          }
        ],
        points: [
          {
            label: 'P',
            x: 0,
            y: 3,
            color: '#ef4444'
          },
          {
            label: 'Q',
            x: 1,
            y: 1,
            color: '#ef4444'
          }
        ]
      },
      options: ['−2', '−0,5', '2', '3'],
      answer: '−2',
      keywords: ['meredekség', 'lineáris függvény', 'koordináta-rendszer'],
      solution: `A meredekség megmutatja, mennyit változik $y$, ha $x$ értéke $1$-gyel nő.

A $P(0; 3)$ pontból a $Q(1; 1)$ pontba jutva $x$ növekedése $+1$, miközben $y$ változása $1 - 3 = -2$:
$$m = \\frac{y_Q - y_P}{x_Q - x_P} = \\frac{1 - 3}{1 - 0} = \\mathbf{-2}$$

*A 3 az $y$-tengelymetszet, a $+2$ pedig az előjel elhagyásából adódik (a grafikon jobbra lefelé tart, így a meredekség negatív).*`
    }
  }
};
