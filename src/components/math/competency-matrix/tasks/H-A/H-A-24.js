export default {
  id: 'H-A-24',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Dolgozatok javítása',
      difficulty: 3,
      scenario: 'A tanító néni **20 perc alatt 5 dolgozatot** javít ki. Az osztályban **20 tanuló** írt dolgozatot.',
      question: 'Hány perc alatt javítja ki az összes dolgozatot, ha ugyanolyan tempóban halad?',
      visual: {
        type: 'table',
        caption: 'Javítási idő',
        headers: ['Dolgozatok száma', 'Idő'],
        rows: [
          ['5 db', '20 perc'],
          ['10 db', '40 perc'],
          ['20 db', '?']
        ]
      },
      options: ['60 perc', '75 perc', '80 perc', '100 perc'],
      answer: '80 perc',
      keywords: ['arányosság', 'idő', 'táblázat'],
      solution: `A 20 dolgozat pontosan 4-szer annyi, mint az 5 dolgozat (20 : 5 = 4).

Ezért a javításhoz 4-szer annyi idő kell:
- 4 · 20 = **80 perc**

*Másik út: 1 dolgozat 20 : 5 = 4 perc, így 20 dolgozat 20 · 4 = 80 perc.*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 5:8',
      difficulty: 4,
      scenario: 'A arány **5 : 8**. Ha A mennyiség 75...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '5 egység = 75',
            result: ''
          },
          {
            label: 'B',
            formula: '8 egység = ?',
            result: ''
          }
        ]
      },
      options: ['70', '120', '170', '240'],
      answer: '120',
      keywords: ['arányosság'],
      solution: '1 egység = $15$. 8 egység = **120**.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Szabadtéri színház — nézőtér férőhelye',
      difficulty: 6,
      scenario: 'Egy szabadtéri színház nézőterén **12 sor** található. Az 1. sorban **14 szék** áll, és minden következő sorban **2 székkel több**, mint az előzőben (14, 16, 18, ...).',
      question: 'Hány néző fér el összesen a 12 soros nézőtéren?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 14
          },
          {
            label: '2. sor',
            count: 16
          },
          {
            label: '3. sor',
            count: 18
          }
        ]
      },
      options: ['288 fő', '300 fő', '312 fő', '324 fő'],
      answer: '300 fő',
      keywords: ['sorozat összege', 'számtani sorozat', 'Gauss-módszer'],
      solution: `A 12. (utolsó) sorban lévő székek száma:
$$a_{12} = 14 + 11 \\cdot 2 = 36\\text{ szék}.$$

A sorok párba állíthatók (1. és 12., 2. és 11., ...): minden párban $14 + 36 = 50$ szék van, és összesen $12 : 2 = 6$ pár van:
$$S_{12} = \\frac{14 + 36}{2} \\cdot 12 = 25 \\cdot 12 = \\mathbf{300}\\text{ fő}.$$

*A 312 fő akkor jön ki, ha a 12. sort tévesen $14 + 12 \\cdot 2 = 38$-nak számoljuk ($11$ lépés helyett $12$-t adunk hozzá).*`
    }
  }
};
