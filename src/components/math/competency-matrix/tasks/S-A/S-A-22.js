export default {
  id: 'S-A-22',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.1',
      title: 'Háziállatok az osztályban',
      difficulty: 2,
      scenario: 'Megkérdezték az osztály tanulóit, hány háziállatuk van otthon. A pontdiagramon minden kék pont egy tanulót jelöl.',
      question: 'Hány gyereknek van **legalább 2** háziállata?',
      visual: {
        type: 'dotPlot',
        values: [0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4],
        xMin: 0,
        xMax: 4,
        label: 'Háziállatok száma gyerekenként'
      },
      options: ['3 gyereknek', '5 gyereknek', '6 gyereknek', '8 gyereknek'],
      answer: '6 gyereknek',
      keywords: ['pontdiagram', 'gyakoriság', 'legalább'],
      solution: `A „legalább 2” azt jelenti, hogy **2, 3 vagy 4** háziállata van:

- 2 háziállat: 3 gyerek
- 3 háziállat: 2 gyerek
- 4 háziállat: 1 gyerek

Összesen: 3 + 2 + 1 = **6 gyereknek** van legalább 2 háziállata.

*Vigyázz: a „legalább 2” a 2-est is beleszámítja, nem csak a 3-at és a 4-et!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Medián pontdiagramról',
      difficulty: 4,
      scenario: 'Egy osztály hat tanulója egy kisdolgozaton ennyi pontot ért el.',
      question: 'Mennyi a **medián**?',
      visual: {
        type: 'dotPlot',
        xLabel: 'Pont',
        xMin: 0,
        xMax: 10,
        dots: [
          {
            x: 4,
            count: 1
          },
          {
            x: 6,
            count: 2
          },
          {
            x: 7,
            count: 1
          },
          {
            x: 8,
            count: 1
          },
          {
            x: 10,
            count: 1
          }
        ]
      },
      options: ['6', '6,5', '7', '7,5'],
      answer: '6,5',
      keywords: ['medián'],
      solution: `**Rendezés:** $4,\\,6,\\,6,\\,7,\\,8,\\,10$.

Páros elemszám (6) → a 3. és 4. elem átlaga:

$$\\text{medián} = \\dfrac{6+7}{2} = \\mathbf{6{,}5}$$

**A helyes válasz: 6,5.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '2.3',
      title: 'Közlekedés az iskolába — kördiagram',
      difficulty: 4,
      scenario: 'Egy iskola felső tagozatosaitól megkérdezték, hogyan járnak iskolába. Az eredményeket a kördiagram mutatja. Tudjuk, hogy pontosan **72 tanuló** jár **busszal**.',
      question: 'Hány tanuló jár **gyalog** iskolába?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Gyalog',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Busz',
            value: 30,
            color: '#f59e0b'
          },
          {
            label: 'Kerékpár',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Autó',
            value: 10,
            color: '#ef4444'
          }
        ]
      },
      options: ['77', '80', '84', '96'],
      answer: '84',
      keywords: ['kördiagram', 'százalékalap', 'százalékérték'],
      solution: `A kördiagramról leolvasható, hogy a busszal járók a felsősök **30%-át** teszik ki, ami **72 fő**:
$$100\\% = \\frac{72}{0{,}30} = 240 \\text{ fő}$$

A gyalog járók aránya **35%**:
$$240 \\cdot 0{,}35 = \\mathbf{84} \\text{ fő}$$

*(Gyorsabb aránypárral: $72 : 30 \\cdot 35 = 2{,}4 \\cdot 35 = 84$.) A 77 abból a hibából adódik, ha a 72-höz egyszerűen hozzáadjuk az 5% különbséget ($72 + 5$).*`
    }
  }
};
