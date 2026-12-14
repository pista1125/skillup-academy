export default {
  id: 'S-T-24',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.2',
      title: 'Színes pörgettyű',
      difficulty: 3,
      scenario: 'Egy kör alakú pörgettyűt 4 egyforma negyedre osztottak: **3 negyed sárga** és **1 negyed kék**. Megpörgetjük a nyilat.',
      question: 'Melyik állítás **igaz** a pörgetésre?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 0,
            end: 90,
            fill: '#3b82f6',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 90,
            end: 180,
            fill: '#fde047',
            stroke: '#854d0e'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 180,
            end: 270,
            fill: '#fde047',
            stroke: '#854d0e'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 270,
            end: 360,
            fill: '#fde047',
            stroke: '#854d0e'
          },
          {
            kind: 'line',
            from: [3, 3],
            to: [4.2, 4.1],
            color: '#0f172a',
            width: 3,
            arrow: true
          },
          {
            kind: 'point',
            at: [3, 3],
            color: '#0f172a'
          },
          {
            kind: 'text',
            at: [4, 4.5],
            text: 'Kék',
            color: '#1e3a8a'
          },
          {
            kind: 'text',
            at: [2, 2],
            text: 'Sárga',
            color: '#854d0e'
          }
        ]
      },
      options: [
        'A sárgára nagyobb az esély, mert a pörgettyű nagyobb része sárga.',
        'A kékre nagyobb az esély, mert kevesebb van belőle.',
        'Mindkét színre pontosan ugyanakkora az esély.',
        'Lehetetlen, hogy a nyíl a kék mezőn álljon meg.'
      ],
      answer: 'A sárgára nagyobb az esély, mert a pörgettyű nagyobb része sárga.',
      keywords: ['valószínűség', 'pörgettyű', 'esély'],
      solution: `A 4 egyforma részből 3 sárga és csak 1 kék.

Mivel a sárga terület háromszor akkora, mint a kék, **a sárgára nagyobb az esély**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Biztos vagy lehetetlen?',
      difficulty: 1,
      scenario: 'Egy dobozban **csak piros** golyók vannak.',
      question: 'Milyen esemény az, hogy „piros golyót húzunk"?',
      options: ['Lehetetlen', 'Lehetséges, de nem biztos', 'Biztos', 'Véletlen, nem eldönthető'],
      answer: 'Biztos',
      keywords: ['valószínűség', 'biztos esemény'],
      solution: `Ha **csak piros** golyók vannak, akkor minden húzás piros lesz → **biztos** esemény.

**A helyes válasz: Biztos.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.1',
      title: 'Valószínűség értékkészlete',
      difficulty: 1,
      scenario: 'Egy véletlen kísérlet során különböző események bekövetkezésének valószínűségét vizsgáljuk.',
      question: 'Az alábbi számok közül melyik **nem lehet** egy esemény valószínűsége?',
      options: ['0', '0,35', '1', '1,2'],
      answer: '1,2',
      keywords: ['valószínűség', 'biztos esemény', 'lehetetlen esemény'],
      solution: `Minden esemény valószínűsége $0$ és $1$ közé esik ($0 \\le P(A) \\le 1$), ahol $0$ a lehetetlen, $1$ pedig a biztos esemény valószínűsége.

Mivel $1{,}2 > 1$, a **1,2** nem lehet valószínűség.

*A 0 és az 1 határesetként megengedett (lehetetlen, illetve biztos esemény).*`
    }
  }
};
