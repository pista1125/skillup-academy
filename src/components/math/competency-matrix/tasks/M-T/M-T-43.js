export default {
  id: 'M-T-43',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Tízes csomagok a polcon',
      difficulty: 1,
      scenario: 'Egy papírboltban **10-esével** csomagolják a színes ceruzákat.',
      question: 'Melyik polcról lehet maradék nélkül 10-es csomagokat készíteni?',
      visual: {
        type: 'table',
        caption: 'Ceruzák a polcokon',
        headers: ['Polc', 'Ceruzák száma'],
        rows: [
          ['1. polc', '145 db'],
          ['2. polc', '260 db'],
          ['3. polc', '305 db'],
          ['4. polc', '412 db']
        ]
      },
      options: ['az 1. polcról', 'a 2. polcról', 'a 3. polcról', 'a 4. polcról'],
      answer: 'a 2. polcról',
      keywords: ['oszthatóság', '10-zel osztható'],
      solution: `Egy szám akkor osztható maradék nélkül 10-zel, ha az utolsó számjegye **0**.

A 260 végződik 0-ra (260 : 10 = 26 csomag), tehát **a 2. polcról**.`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Oszthatóság: 205 / 5?',
      difficulty: 2,
      scenario: 'Adott a **205** szám.',
      question: '**Osztható-e** 5-mal?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Szám',
            formula: '205',
            result: ''
          },
          {
            label: 'Osztó',
            formula: '5',
            result: ''
          }
        ]
      },
      options: ['Igen', 'Nem'],
      answer: 'Igen',
      keywords: ['oszthatóság'],
      solution: '$205 \\div 5 = 41$, **maradék nélkül** → **Igen**.'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '1.4',
      title: 'Világítótornyok — legkisebb közös többszörös',
      difficulty: 3,
      scenario: 'Két világítótorony fénye 20:00-kor egyszerre villan fel. Az egyik **12 másodpercenként**, a másik **18 másodpercenként** ad fényjelet.',
      question: 'Hány másodperc múlva villannak fel legközelebb újra egyszerre?',
      options: ['6 másodperc', '30 másodperc', '36 másodperc', '216 másodperc'],
      answer: '36 másodperc',
      keywords: ['legkisebb közös többszörös', 'lkkt', 'periódus'],
      solution: `A két szám legkisebb közös többszörösét keressük:
- 12 többszörösei: 12, 24, **36**, 48, ...
- 18 többszörösei: 18, **36**, 54, ...

$$\\operatorname{lkkt}(12; 18) = \\mathbf{36\\text{ másodperc}}$$

*A 6 a két szám legnagyobb közös osztója (lnko), a 216 pedig a szorzatuk ($12 \\cdot 18$).*`
    }
  }
};
