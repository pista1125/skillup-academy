export default {
  id: 'M-T-46',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '1.1',
      title: 'Páratlan rajtszám',
      difficulty: 1,
      scenario: 'A futóversenyen négy barát az alábbi rajtszámokat kapta.',
      question: 'Melyik rajtszám **páratlan**?',
      visual: {
        type: 'sequence',
        elements: [24, 38, 51, 66]
      },
      options: ['a 24', 'a 38', 'az 51', 'a 66'],
      answer: 'az 51',
      keywords: ['páros', 'páratlan'],
      solution: `A páratlan számok utolsó számjegye 1, 3, 5, 7 vagy 9.

A négy rajtszám közül csak **az 51** végződik 1-re, a többi páros.`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '1.3',
      title: 'Páros-páratlan felismerés',
      difficulty: 2,
      scenario: 'A sportnapon a rajtszámok közül kell kiszűrni a **páratlan számokat**.',
      question: 'Hány **páratlan** szám van az alábbiak között: $12, 17, 24, 35, 48, 51, 60$?',
      visual: {
        type: 'sequence',
        items: [12, 17, 24, 35, 48, 51, 60],
        rule: 'páros/páratlan'
      },
      options: ['2', '3', '4', '5'],
      answer: '3',
      keywords: ['páros', 'páratlan'],
      solution: 'Páratlanok: **17, 35, 51** — összesen **3 db**.'
    },
    8: {
      contentSub: '1.1.2',
      thinkingSub: '1.2',
      title: 'Egész számok két tizedestört között',
      difficulty: 2,
      scenario: 'A számegyenesen kijelöltük a **−3,5** és a **2,5** helyét.',
      question: 'Hány **egész szám** esik a −3,5 és a 2,5 közé?',
      visual: {
        type: 'numberLine',
        min: -5,
        max: 5,
        divisions: 10,
        labelEvery: 1,
        points: [
          {
            x: -3.5,
            label: '−3,5'
          },
          {
            x: 2.5,
            label: '2,5'
          }
        ]
      },
      options: ['5', '6', '7', '8'],
      answer: '6',
      keywords: ['intervallum', 'egész számok', 'számegyenes'],
      solution: `Soroljuk fel a $-3{,}5$-nél nagyobb és $2{,}5$-nél kisebb egész számokat:
$$-3,\\ -2,\\ -1,\\ 0,\\ 1,\\ 2$$

Ez összesen **6** egész szám.

*Az 5 akkor jönne ki, ha kihagynánk a 0-t — a 0 is egész szám!*`
    }
  }
};
