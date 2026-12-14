export default {
  id: 'S-A-42',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Piros golyó húzása',
      difficulty: 4,
      scenario: 'Négy nem átlátszó zacskóban piros és fehér golyók vannak a táblázat szerint. Csukott szemmel húzunk egy golyót.',
      question: 'Melyik zacskóból a **legnagyobb az esélye**, hogy piros golyót húzunk?',
      visual: {
        type: 'table',
        caption: 'Golyók a zacskókban',
        headers: ['Zacskó', 'Piros golyó', 'Fehér golyó'],
        rows: [
          ['A zacskó', '2 db', '3 db'],
          ['B zacskó', '2 db', '8 db'],
          ['C zacskó', '2 db', '18 db'],
          ['D zacskó', '2 db', '98 db']
        ]
      },
      options: [
        'Az A zacskóból (5 golyó)',
        'A B zacskóból (10 golyó)',
        'A C zacskóból (20 golyó)',
        'A D zacskóból (100 golyó)'
      ],
      answer: 'Az A zacskóból (5 golyó)',
      keywords: ['valószínűség', 'esély', 'összehasonlítás'],
      solution: `Mind a négy zacskóban ugyanannyi, pontosan **2 piros** golyó van.

Akkor a legnagyobb az esélye a piros golyónak, ha a legkevesebb fehér golyó van mellette (vagyis a legkevesebb az összes golyó):
- A zacskó: 2 + 3 = **5 golyó** (ebből 2 piros)
- B zacskó: 10 golyó, C: 20 golyó, D: 100 golyó.

Ezért **az A zacskóból (5 golyó)** a legnagyobb az esély.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Kisorsolt szám',
      difficulty: 4,
      scenario: 'Egy sorsolásnál 1-től 20-ig sorszámozott cédulákból húznak egyet.',
      question: 'Mennyi a valószínűsége, hogy a szám **3-mal osztható**?',
      options: [
        '$\\tfrac{3}{20}$',
        '$\\tfrac{1}{5}$',
        '$\\tfrac{6}{20} = \\tfrac{3}{10}$',
        '$\\tfrac{7}{20}$'
      ],
      answer: '$\\tfrac{6}{20} = \\tfrac{3}{10}$',
      keywords: ['valószínűség', 'oszthatóság'],
      solution: `A 3-mal osztható számok 1–20 között: $3, 6, 9, 12, 15, 18$ → **6 kedvező**.

$$P = \\dfrac{6}{20} = \\dfrac{3}{10}$$

**A helyes válasz: $\\tfrac{6}{20} = \\tfrac{3}{10}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Golyóhúzás visszatevés nélkül',
      difficulty: 6,
      scenario: 'Egy átlátszatlan zsákban 4 piros és 6 kék golyó van. Egymás után, visszatevés nélkül kihúzunk 2 golyót.',
      question: 'Mi a valószínűsége, hogy mindkét kihúzott golyó piros?',
      visual: null,
      options: ['2/15', '4/25', '1/5', '2/5'],
      answer: '2/15',
      keywords: ['valószínűség', 'kétlépéses kísérlet', 'visszatevés nélkül'],
      solution: `- Az első húzásnál 10 golyóból 4 piros: $P_1 = \\dfrac{4}{10}$.
- Ha az első piros volt, visszatevés nélkül már csak 9 golyó marad, ebből 3 piros: $P_2 = \\dfrac{3}{9}$.

A két esemény együttes valószínűsége:

$$P = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90} = \\mathbf{\\frac{2}{15}}$$

*A 4/25 a visszatevéses húzás eredménye ($\\frac{4}{10} \\cdot \\frac{4}{10}$).*`
    }
  }
};
