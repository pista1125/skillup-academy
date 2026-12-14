export default {
  id: 'H-A-33',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.2',
      title: 'A számvarázsló gép',
      difficulty: 2,
      scenario: 'Máté kitalált egy számvarázsló gépet, amely minden bedobott számmal ugyanazt a két műveletet végzi el. A táblázat mutatja, mit adott ki a gép.',
      question: 'Melyik számot adja ki a gép, ha a **10**-et dobjuk be?',
      visual: {
        type: 'table',
        caption: 'Számvarázsló gép',
        headers: ['Bedobott szám', 'Kiadott szám'],
        rows: [
          ['3', '7'],
          ['5', '11'],
          ['8', '17'],
          ['10', '?']
        ]
      },
      options: ['19-et', '20-at', '21-et', '22-t'],
      answer: '21-et',
      keywords: ['szabálygép', 'táblázat', 'szabály felismerése'],
      solution: `Keressük meg a gép szabályát!
- 3 · 2 + 1 = 7
- 5 · 2 + 1 = 11
- 8 · 2 + 1 = 17

A szabály: **szorozd meg 2-vel, és adj hozzá 1-et**.
A 10-re alkalmazva: 10 · 2 + 1 = **21-et** ad ki a gép.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Tippek aránya',
      difficulty: 4,
      scenario: 'Egy totó-szelvényen **12 találatból 9** volt jó.',
      question: 'Hány **százalékos** a találati arány?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Jó tipp',
            formula: '9',
            result: ''
          },
          {
            label: 'Összes',
            formula: '12',
            result: ''
          }
        ]
      },
      options: ['70%', '72%', '75%', '80%'],
      answer: '75%',
      keywords: ['százalék', 'arány'],
      solution: '$9 \\div 12 = 0{,}75 = \\mathbf{75\\%}$.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Kosárlabda büntetődobások',
      difficulty: 4,
      scenario: 'Egy kosárlabdázó a bajnokságban a büntetődobásainak **75%**-át értékesítette, ami pontosan **54** sikeres dobást jelentett.',
      question: 'Hány büntetődobást **hibázott el** összesen a bajnokságban?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Sikeres (54 db)',
            value: 75,
            color: '#16a34a'
          },
          {
            label: 'Hibázott',
            value: 25,
            color: '#ef4444'
          }
        ]
      },
      options: ['14 db', '18 db', '24 db', '72 db'],
      answer: '18 db',
      keywords: ['százalékalap', 'arány', 'kördiagram'],
      solution: `A 75% felel meg 54 dobásnak. Először számoljuk ki az összes dobás számát (százalékalap):
$$\\text{Összes dobás} = 54 : 0{,}75 = 72\\text{ db}.$$

A hibázott dobások száma a maradék 25%:
$$72 - 54 = \\mathbf{18}\\text{ db}$$
(vagy egyszerűen: a 25% pontosan a 75% harmada, tehát $54 : 3 = 18$).

*A 72 db az összes dobás száma, a 14 db pedig akkor jönne ki, ha 54-nek vennénk a 25%-át ($13{,}5 \\approx 14$).*`
    }
  }
};
