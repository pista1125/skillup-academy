export default {
  id: 'H-T-20',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '1.4',
      title: 'Mi a számgép szabálya?',
      difficulty: 3,
      scenario: 'A táblázatban a bemenő számokból ugyanazzal a szabállyal kapjuk a kimenő számokat.',
      question: 'Mi a számgép **szabálya**?',
      visual: {
        type: 'table',
        headers: ['Bemenet', 'Kimenet'],
        rows: [
          [2, 6],
          [4, 12],
          [5, 15],
          [7, 21]
        ]
      },
      options: ['Hozzáad 4-et', 'Megszorozza 3-mal', 'Megszorozza 2-vel', 'Hozzáad 8-at'],
      answer: 'Megszorozza 3-mal',
      keywords: ['szabálygép', 'hozzárendelés', 'szorzás'],
      solution: `Ellenőrizzük a sorokat:
- 2 · 3 = 6
- 4 · 3 = 12
- 5 · 3 = 15
- 7 · 3 = 21

Mindegyiknél igaz, hogy a gép **megszorozza 3-mal** a bemenő számot.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Legnagyobb érték keresése',
      difficulty: 2,
      scenario: 'A táblázat ${s.rows.length} érték.',
      question: 'Melyiknek van a **legnagyobb** értéke?',
      visual: {
        type: 'table',
        caption: 'Adatok',
        headers: ['Jel', 'Érték'],
        rows: [
          ['A', '12.4'],
          ['B', '12.04'],
          ['C', '14.2'],
          ['D', '13.8']
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['összehasonlítás', 'adatleolvasás'],
      solution: 'A legnagyobb: **C** = 14.2.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Betonkeverési arány',
      difficulty: 2,
      scenario: 'Egy kerti járda betonozásához a cementet, a homokot és a kavicsot **1 : 2 : 4** térfogatarányban keverik. A keverőbe **18 liter homokot** lapátolnak.',
      question: 'Hány liter **kavicsot** kell hozzáadni ehhez az adaghoz?',
      visual: {
        type: 'table',
        caption: 'Betonkeverék arányai',
        headers: ['Összetevő', 'Cement', 'Homok', 'Kavics'],
        rows: [
          ['Arányrész', '1', '2', '4']
        ]
      },
      options: ['9 liter', '27 liter', '36 liter', '72 liter'],
      answer: '36 liter',
      keywords: ['arány', 'arányos osztás', 'térfogatarány'],
      solution: `A homok **2 arányrész**, a kavics **4 arányrész**, vagyis kavicsból pontosan **kétszer annyi** kell, mint homokból:
$$18 \\cdot 2 = \\mathbf{36\\text{ liter}}$$

Egységre számolva is: $1\\text{ rész} = 18 : 2 = 9\\text{ liter}$, így $4\\text{ rész} = 4 \\cdot 9 = 36\\text{ liter}$.

*A 72 liter akkor jönne ki, ha a 18 litert 1 résznek vennénk ($18 \\cdot 4$).*`
    }
  }
};
