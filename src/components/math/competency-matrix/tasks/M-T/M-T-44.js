export default {
  id: 'M-T-44',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '1.2',
      title: 'Kettővel és öttel is osztható',
      difficulty: 3,
      scenario: 'Peti egy olyan számra gondolt, amely **2-vel is és 5-tel is** osztható maradék nélkül.',
      question: 'Melyik számra gondolhatott Peti?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. feltétel',
            formula: 'páros (2-vel osztható)'
          },
          {
            label: '2. feltétel',
            formula: '5-tel osztható'
          }
        ]
      },
      options: ['a 25', 'a 32', 'a 40', 'a 45'],
      answer: 'a 40',
      keywords: ['közös többszörös', 'oszthatóság'],
      solution: `A 2-vel osztható számok párosak, az 5-tel oszthatók 0-ra vagy 5-re végződnek.

Mindkét feltételnek csak a 0-ra végződő szám felel meg, vagyis **a 40** (40 : 2 = 20 és 40 : 5 = 8).`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Prímszám felismerése',
      difficulty: 2,
      scenario: 'Négy szám közül kell kiválasztanod a prímszámot.',
      question: 'Melyik **prímszám** a következők közül?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '21',
            result: ''
          },
          {
            label: 'B',
            formula: '27',
            result: ''
          },
          {
            label: 'C',
            formula: '29',
            result: ''
          },
          {
            label: 'D',
            formula: '33',
            result: ''
          }
        ]
      },
      options: ['21', '27', '29', '33'],
      answer: '29',
      keywords: ['prímszám', 'oszthatóság'],
      solution: '$21 = 3 \\cdot 7$, $27 = 3^3$, $33 = 3 \\cdot 11$. A **29** csak 1-gyel és önmagával osztható → **prím**.'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '1.4',
      title: 'Virágcsokrok — legnagyobb közös osztó',
      difficulty: 3,
      scenario: 'Egy virágüzletben **48 szál** tulipánból és **72 szál** nárciszból szeretnének egyforma csokrokat kötni úgy, hogy minden virágot felhasználjanak.',
      question: 'Legfeljebb hány egyforma csokor készíthető?',
      options: ['12', '16', '24', '36'],
      answer: '24',
      keywords: ['legnagyobb közös osztó', 'lnko', 'oszthatóság'],
      solution: `A 48 és a 72 legnagyobb közös osztóját keressük:
- $48 = 2^4 \\cdot 3$
- $72 = 2^3 \\cdot 3^2$

A közös prímtényezők kisebb kitevőjű szorzata:
$$\\operatorname{lnko}(48; 72) = 2^3 \\cdot 3 = 8 \\cdot 3 = \\mathbf{24}$$

Így legfeljebb **24** csokor készülhet (mindegyikben 2 tulipán és 3 nárcisz lesz).`
    }
  }
};
