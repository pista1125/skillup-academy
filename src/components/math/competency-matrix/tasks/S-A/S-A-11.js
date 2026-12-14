export default {
  id: 'S-A-11',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.2',
      title: 'Melyik zacskót válassza Lili?',
      difficulty: 4,
      scenario: 'Négy átlátszatlan zacskóban piros és fehér golyók vannak. Lili akkor nyer, ha csukott szemmel **piros** golyót húz.',
      question: 'Melyik zacskóból a **legnagyobb** az esélye, hogy piros golyót húzzon?',
      visual: {
        type: 'table',
        caption: 'Golyók a zacskókban',
        headers: ['Zacskó', 'Piros golyó', 'Fehér golyó', 'Összesen'],
        rows: [
          ['A zacskó', '1', '9', '10'],
          ['B zacskó', '10', '90', '100'],
          ['C zacskó', '3', '7', '10'],
          ['D zacskó', '100', '900', '1000']
        ]
      },
      options: ['A zacskó', 'B zacskó', 'C zacskó', 'D zacskó'],
      answer: 'C zacskó',
      keywords: ['esély', 'arány', 'valószínűség', 'összehasonlítás'],
      solution: `Nézzük meg, hány golyóból mennyi a piros az egyes zacskókban:

- **A zacskó:** 10 golyóból 1 piros (minden 10. golyó piros).
- **B zacskó:** 100 golyóból 10 piros → ez is minden 10. golyó!
- **D zacskó:** 1000 golyóból 100 piros → ez is minden 10. golyó!
- **C zacskó:** 10 golyóból **3** piros → itt sokkal nagyobb az esély a pirosra!

Tehát a **C zacskóból** a legnagyobb az esélye a nyerésre.

*Vigyázz: a D zacskóban van a legtöbb piros (100 db), de 900 fehér is van mellette!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Lottósorsolás — nyerőszám valószínűsége',
      difficulty: 4,
      scenario: 'Egy kis lottón **1-től 20-ig** számozott golyók közül húznak **egyet**. A nyerőszámok **5-tel oszthatók** (5, 10, 15, 20).',
      question: 'Mennyi a **valószínűsége**, hogy a húzott szám nyerőszám?',
      visual: {
        type: 'frequencyTable',
        caption: 'Számok 1-től 20-ig',
        headers: ['Típus', 'Darab'],
        rows: [
          ['5-tel osztható (nyerő)', 4],
          ['Nem 5-tel osztható', 16]
        ]
      },
      options: ['$\\tfrac{1}{20}$', '$\\tfrac{1}{5}$', '$\\tfrac{1}{4}$', '$\\tfrac{4}{5}$'],
      answer: '$\\tfrac{1}{5}$',
      keywords: ['klasszikus valószínűség', 'oszthatóság'],
      solution: `**Klasszikus valószínűség:**

Kedvező: $\\{5, 10, 15, 20\\}$ → **4 darab**. Összes: $20$.

$$P = \\dfrac{4}{20} = \\dfrac{1}{5}$$

**A helyes válasz: $\\tfrac{1}{5}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Tombolaborítékok visszatevés nélkül',
      difficulty: 6,
      scenario: 'Az iskolabál tomboláján **10 lezárt boríték** maradt az asztalon. A tartalmukat a gyakorisági táblázat mutatja. Két borítékot húznak ki egymás után, **visszatevés nélkül**.',
      question: 'Mi a valószínűsége, hogy **mindkét** kihúzott borítékban **könyvutalvány** van?',
      visual: {
        type: 'frequencyTable',
        caption: 'Megmaradt tombolaborítékok',
        headers: ['Nyeremény', 'Darabszám'],
        rows: [
          ['Fődíj', 2],
          ['Könyvutalvány', 5],
          ['Csokoládé', 3]
        ]
      },
      options: ['2/9', '1/4', '1/3', '5/18'],
      answer: '2/9',
      keywords: ['valószínűség', 'visszatevés nélküli húzás', 'kétlépéses kísérlet'],
      solution: `- Az **első** húzáskor 10 borítékból 5 könyvutalvány: $P_1 = \\frac{5}{10} = \\frac{1}{2}$.
- Ha az első könyvutalvány volt, akkor a **második** húzáskor már csak 9 boríték marad, és abból 4 könyvutalvány: $P_2 = \\frac{4}{9}$.

A két esemény együttes valószínűsége:
$$P = \\frac{5}{10} \\cdot \\frac{4}{9} = \\frac{20}{90} = \\mathbf{\\frac{2}{9}}$$

*Az 1/4 ($\\frac{5}{10} \\cdot \\frac{5}{10}$) a visszatevéses húzás eredménye lenne.*`
    }
  }
};
