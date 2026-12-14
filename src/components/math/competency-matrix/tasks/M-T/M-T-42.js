export default {
  id: 'M-T-42',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Öttel osztható számkártya',
      difficulty: 2,
      scenario: 'A tanító néni négy számkártyát tett a táblára. Egyik közülük maradék nélkül osztható **5-tel**.',
      question: 'Melyik szám osztható maradék nélkül **5-tel**?',
      visual: {
        type: 'sequence',
        elements: [124, 230, 318, 452]
      },
      options: ['a 124', 'a 230', 'a 318', 'a 452'],
      answer: 'a 230',
      keywords: ['oszthatóság', '5-tel osztható'],
      solution: `Azok a számok oszthatók maradék nélkül 5-tel, amelyek **0-ra vagy 5-re** végződnek.

A négy kártya közül csak **a 230** végződik 0-ra (230 : 5 = 46).`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Oszthatóság: 126 / 3?',
      difficulty: 2,
      scenario: 'Adott a **126** szám.',
      question: '**Osztható-e** 3-mal?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Szám',
            formula: '126',
            result: ''
          },
          {
            label: 'Osztó',
            formula: '3',
            result: ''
          }
        ]
      },
      options: ['Igen', 'Nem'],
      answer: 'Igen',
      keywords: ['oszthatóság'],
      solution: '$126 \\div 3 = 42$, **maradék nélkül** → **Igen**.'
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '1.2',
      title: 'Oszthatóság 36-tal',
      difficulty: 3,
      scenario: 'Egy négyjegyű szám akkor osztható **36-tal**, ha 4-gyel és 9-cel is osztható.',
      question: 'Melyik szám osztható 36-tal az alábbiak közül?',
      options: ['2340', '2342', '2344', '2349'],
      answer: '2340',
      keywords: ['oszthatósági szabályok', '4-gyel oszthatóság', '9-cel oszthatóság'],
      solution: `Ellenőrizzük mindkét feltételt:
- **4-gyel oszthatóság** (az utolsó két jegyből álló szám osztható 4-gyel): a 40 és a 44 osztható 4-gyel, a 42 és a 49 nem.
- **9-cel oszthatóság** (a számjegyek összege osztható 9-cel):
  - $2340$: $2 + 3 + 4 + 0 = 9$ (osztható 9-cel ✓)
  - $2344$: $2 + 3 + 4 + 4 = 13$ (nem osztható 9-cel ✗)

Tehát a **2340** osztható 36-tal ($2340 : 36 = 65$).`
    }
  }
};
