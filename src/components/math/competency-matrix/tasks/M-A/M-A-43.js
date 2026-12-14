export default {
  id: 'M-A-43',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '2.2',
      title: 'Két villogó lámpa',
      difficulty: 6,
      scenario: 'A karácsonyfán a piros lámpa **4 másodpercenként**, a kék lámpa **6 másodpercenként** villan fel. Most éppen **egyszerre** villantak fel.',
      question: 'Hány másodperc múlva villannak fel **legközelebb** újra egyszerre?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Piros lámpa',
            formula: 'minden 4. másodpercben',
            result: '4 mp'
          },
          {
            label: 'Kék lámpa',
            formula: 'minden 6. másodpercben',
            result: '6 mp'
          }
        ]
      },
      options: ['10 másodperc múlva', '12 másodperc múlva', '18 másodperc múlva', '24 másodperc múlva'],
      answer: '12 másodperc múlva',
      keywords: ['közös többszörös', 'idő', 'szabály'],
      solution: `Írjuk fel, hány másodperc múlva villannak fel az egyes lámpák:

- piros lámpa: 4, 8, **12**, 16, 20, 24, ...
- kék lámpa: 6, **12**, 18, 24, ...

Az első közös időpont a **12 másodperc**.

*Vigyázz: a 24-nél is egyszerre villannak, de a kérdés a legközelebbi időpontot kérdezi!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Legkisebb közös többszörös — játékóra',
      difficulty: 5,
      scenario: 'A játszóházban az egyik csengő **6 percenként**, a másik **10 percenként** szólal meg. **Most éppen együtt szóltak.**',
      question: 'Hány perc múlva szólnak **legközelebb egyszerre**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Csengő A',
            formula: '6 perc',
            result: ''
          },
          {
            label: 'Csengő B',
            formula: '10 perc',
            result: ''
          }
        ]
      },
      options: ['16', '20', '30', '60'],
      answer: '30',
      keywords: ['legkisebb közös többszörös', 'játék'],
      solution: 'lkkt(6, 10) = **30**. 30 perc múlva.'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Villamosok közös indulása — legkisebb közös többszörös',
      difficulty: 4,
      scenario: 'Egy végállomásról a **4-es** villamos **8 percenként**, a **6-os** villamos **12 percenként**, a **14-es** villamos pedig **15 percenként** indul. Reggel **7:20**-kor mindhárom villamos egyszerre indult.',
      question: 'Mikor indul legközelebb mindhárom villamos egyszerre?',
      visual: {
        type: 'table',
        caption: 'Villamosok indulási időközei',
        headers: ['Járat', 'Indulási időköz'],
        rows: [
          ['4-es villamos', '8 perc'],
          ['6-os villamos', '12 perc'],
          ['14-es villamos', '15 perc']
        ]
      },
      options: ['7:55', '8:20', '8:40', '9:20'],
      answer: '9:20',
      keywords: ['legkisebb közös többszörös', 'lkkt', 'időszámítás'],
      solution: `A következő közös indulásig eltelt idő a három szám **legkisebb közös többszöröse**:
- $8 = 2^3$,
- $12 = 2^2 \\cdot 3$,
- $15 = 3 \\cdot 5$.

$$\\text{lkkt}(8;\\ 12;\\ 15) = 2^3 \\cdot 3 \\cdot 5 = 120\\text{ perc} = 2\\text{ óra}$$

**Következő közös indulás:** $7:20 + 2\\text{ óra} = \\mathbf{9:20}$.

*A 8:20 (60 perc) nem jó, mert a 60 nem osztható 8-cal; a 7:55 pedig a három időköz összegét ($8 + 12 + 15 = 35$ perc) adja hozzá.*`
    }
  }
};
