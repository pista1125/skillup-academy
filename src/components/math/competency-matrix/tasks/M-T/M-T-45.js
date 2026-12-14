export default {
  id: 'M-T-45',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '1.4',
      title: 'Maradékos osztás — diók',
      difficulty: 3,
      scenario: 'A mókus **29 diót** akar elosztani **4 egyforma** kupacba úgy, hogy minden kupacba ugyanannyi jusson.',
      question: 'Hány dió **marad ki** az osztás után?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Összes dió',
            count: 29,
            unit: 'db',
            color: '#fde68a'
          },
          {
            label: 'Kupacok',
            count: 4,
            unit: 'db',
            color: '#dcfce7'
          }
        ]
      },
      options: ['1 db', '2 db', '3 db', '7 db'],
      answer: '1 db',
      keywords: ['maradékos osztás', 'maradék'],
      solution: `Osszuk el a 29-et 4-gyel!

A 29-ben a 4 megvan **7-szer**, mert 7 · 4 = 28.
A maradék: 29 − 28 = **1 db** dió.`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Maradékos osztás — cukorkák',
      difficulty: 2,
      scenario: 'A tanár **37 cukorkát** akar szétosztani **5 gyerek** között egyenlően.',
      question: 'Hány cukorka **marad** a végén?',
      visual: {
        type: 'pictogram',
        caption: '37 cukorka, 5 gyerek',
        icon: 'candy',
        total: 37,
        groups: 5
      },
      options: ['0', '1', '2', '3'],
      answer: '2',
      keywords: ['maradék', 'osztás'],
      solution: '$37 \\div 5 = 7$, maradék **2** ($5 \\cdot 7 = 35$, $37 - 35 = 2$).'
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '1.3',
      title: 'Szavalóverseny — nevezések száma',
      difficulty: 4,
      scenario: 'Egy kerületi szavalóversenyre **11 iskola** nevezett. Minden iskola legalább 1, de legfeljebb 2 diákot küldhetett. Összesen **17 diák** indult a versenyen.',
      question: 'Hány iskola küldött két diákot?',
      options: ['5', '6', '8', '11'],
      answer: '6',
      keywords: ['maradék', 'logikai következtetés', 'osztás'],
      solution: `Minden iskola küldött legalább 1 diákot, ez $11 \\cdot 1 = 11$ diák.

A fennmaradó $17 - 11 = \\mathbf{6}$ diák mind olyan iskolából érkezett, amelyik második diákot is nevezett.

*Ellenőrzés:* 6 iskola 2 diákot ($6 \\cdot 2 = 12$) és 5 iskola 1 diákot ($5 \\cdot 1 = 5$) küldött; összesen $12 + 5 = 17$ diák.`
    }
  }
};
