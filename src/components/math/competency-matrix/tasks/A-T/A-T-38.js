export default {
  id: 'A-T-38',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Kockaépítmény megszámolása',
      difficulty: 2,
      scenario: 'Peti egyforma kis fakockákból építette ezt a testet. Minden felső kocka alatt van tartó kocka.',
      question: 'Hány kis kockából áll az építmény?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 1, 1],
          [1, 1, 0]
        ],
        front: true
      },
      options: ['5 db', '6 db', '7 db', '8 db'],
      answer: '6 db',
      keywords: ['kockaépítmény', 'egységkocka', 'térlátás'],
      solution: `Számoljuk meg oszloponként a kockákat!

- hátsó sor: 2 + 1 + 1 = **4 kocka**
- első sor: 1 + 1 = **2 kocka**

Összesen: 4 + 2 = **6 db** kis kocka.`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Kocka — felülnézet',
      difficulty: 2,
      scenario: 'Egy asztalon **4 egyforma kocka** áll egymás mellett, egyenes vonalban.',
      question: 'Hogyan néz ki a kockák **felülnézete**?',
      visual: {
        type: 'comparison',
        shapes: [
          {
            label: 'A',
            kind: '1×4 sor'
          },
          {
            label: 'B',
            kind: '2×2 négyzet'
          },
          {
            label: 'C',
            kind: '1×1 négyzet'
          },
          {
            label: 'D',
            kind: '4×4 négyzet'
          }
        ]
      },
      options: ['A (1×4 sor)', 'B (2×2)', 'C (1×1)', 'D (4×4)'],
      answer: 'A (1×4 sor)',
      keywords: ['nézet', 'térbeli', 'felülnézet'],
      solution: `**Felülnézetben** csak az számít, mi látszik fentről lefelé nézve.

Négy kocka egymás mellett egyenes vonalban — fentről nézve **négy négyzet egy sorban**, vagyis egy **1×4-es téglalap**.

**A helyes válasz: A.**`
    },
    8: {
      contentSub: '3.2.1',
      thinkingSub: '1.3',
      title: 'Kockaépítmény elölnézete',
      difficulty: 3,
      scenario: 'Az ábrán látható építményt egyforma egységkockákból rakták össze. A nyíl (**▲ ELÖL**) jelzi, melyik irányból nézzük az építményt.',
      question: 'Ha pontosan **elölről** nézzük az építményt, balról jobbra milyen magas oszlopokat látunk?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 3, 1],
          [1, 2, 1]
        ],
        front: true
      },
      options: ['1, 2, 1', '2, 3, 1', '3, 5, 2', '1, 3, 2'],
      answer: '2, 3, 1',
      keywords: ['elölnézet', 'kockaépítmény', 'testek ábrázolása'],
      solution: `Elölnézetben minden oszlopnál az adott oszlopban lévő **legmagasabb** torony magasságát látjuk (a magasabb hátsó kockák kilátszanak az elülsők mögül):

- Bal oszlop: elöl 1, hátul 2 $\\to$ látható magasság: **2**.
- Középső oszlop: elöl 2, hátul 3 $\\to$ látható magasság: **3**.
- Jobb oszlop: elöl 1, hátul 1 $\\to$ látható magasság: **1**.

Tehát balról jobbra **2, 3, 1** magas oszlopokat látunk.

*Az 1, 2, 1 csak az elülső sort veszi figyelembe, a 3, 5, 2 pedig összeadja a két sor magasságát.*`
    }
  }
};
