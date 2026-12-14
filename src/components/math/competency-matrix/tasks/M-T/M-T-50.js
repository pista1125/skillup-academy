export default {
  id: 'M-T-50',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '1.2',
      title: 'Római szám a mesekönyvben',
      difficulty: 4,
      scenario: 'Bence kedvenc mesekönyvében a fejezeteket római számokkal jelölik. Most a **XIV.** fejezetnél tart.',
      question: 'Hányadik fejezetnél tart Bence?',
      visual: {
        type: 'formula',
        formula: 'XIV = ?',
        variables: [
          {
            name: 'X',
            desc: '10'
          },
          {
            name: 'V',
            desc: '5'
          },
          {
            name: 'I',
            desc: '1'
          }
        ]
      },
      options: ['a 14. fejezetnél', 'a 16. fejezetnél', 'a 19. fejezetnél', 'a 24. fejezetnél'],
      answer: 'a 14. fejezetnél',
      keywords: ['római szám', 'számírás'],
      solution: `Az X értéke 10. Az IV jelben a kisebb szám (I = 1) a nagyobb (V = 5) előtt áll, ezért kivonjuk belőle: 5 − 1 = 4.

Összesen: 10 + 4 = **14**, tehát **a 14. fejezetnél** tart.`
    },
    6: {
      contentSub: '1.1.1',
      thinkingSub: '1.1',
      title: 'Római számok',
      difficulty: 2,
      scenario: 'Egy történelmi emlékművön a **MCMLXXXIV** évszám áll.',
      question: 'Melyik **arab számmal** egyenlő ez a római szám?',
      visual: {
        type: 'formula',
        formula: 'MCMLXXXIV = ?',
        variables: [],
        example: {}
      },
      options: ['1964', '1974', '1984', '1994'],
      answer: '1984',
      keywords: ['római szám'],
      solution: '$M + CM + LXXX + IV = 1000 + 900 + 80 + 4 = \\mathbf{1984}$.'
    },
    8: {
      contentSub: '1.2.6',
      thinkingSub: '1.4',
      title: 'Képletbe behelyettesítés — Celsius és Fahrenheit',
      difficulty: 3,
      scenario: 'A Celsius-fokban ($C$) mért hőmérsékletet az alábbi képlettel válthatjuk át Fahrenheit-fokba ($F$). Egy nyári délutánon **25 °C** van.',
      question: 'Hány Fahrenheit-foknak felel meg a 25 °C?',
      visual: {
        type: 'formula',
        formula: 'F = 1,8 · C + 32',
        variables: [
          {
            name: 'C',
            desc: 'hőmérséklet Celsius-fokban (°C)'
          },
          {
            name: 'F',
            desc: 'hőmérséklet Fahrenheit-fokban (°F)'
          }
        ]
      },
      options: ['57 °F', '72 °F', '77 °F', '82 °F'],
      answer: '77 °F',
      keywords: ['képlet', 'behelyettesítés', 'hőmérséklet'],
      solution: `Behelyettesítjük a $C = 25$ értéket a képletbe:
$$F = 1{,}8 \\cdot 25 + 32 = 45 + 32 = \\mathbf{77\\text{ °F}}$$

*Az 57 °F akkor adódna, ha elfelejtenénk megszorozni 1,8-del ($25 + 32$).*`
    }
  }
};
