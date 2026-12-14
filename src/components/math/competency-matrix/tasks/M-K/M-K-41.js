export default {
  id: 'M-K-41',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.6',
      title: 'Gesztenyegyűjtés az erdőben',
      difficulty: 6,
      scenario: 'Réka és Márk együtt **180 darab** gesztenyét gyűjtött. Márk **kétszer annyi** gesztenyét talált, mint Réka.',
      question: 'Hány gesztenyét gyűjtött **Márk**?',
      visual: {
        type: 'table',
        caption: 'Őszi gyűjtés',
        headers: ['Gyerek', 'Gesztenyék száma'],
        rows: [
          ['Réka', '1 rész'],
          ['Márk', '2 rész (kétszer annyi)'],
          ['Összesen', '180 darab']
        ]
      },
      options: ['60 darab', '90 darab', '120 darab', '150 darab'],
      answer: '120 darab',
      keywords: ['arányos osztás', 'kétszerese', 'logika'],
      solution: `Ha Réka gyűjtése **1 rész**, akkor Márké **2 rész**.
Kettőjüké együtt 1 + 2 = **3 egyenlő rész**, ami 180 darab.

Egy rész (vagyis Réka gesztenyéi):
180 : 3 = **60 darab**.

Márk kétszer annyit gyűjtött:
2 · 60 = **120 darab**.

*Vigyázz: a 60 darab Réka mennyisége, a 90 darab pedig akkor lenne igaz, ha egyenlően gyűjtöttek volna!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Egyenlet — őszi gyűjtés',
      difficulty: 6,
      scenario: 'Az osztály **gesztenyét gyűjtött**. A fiúk összesen **3 kg-mal** többet, mint a lányok; együtt **21 kg-ot** gyűjtöttek.',
      question: 'Hány **kg gesztenyét** gyűjtöttek a **lányok**?',
      visual: {
        type: 'formula',
        formula: 'x + (x + 3) = 21',
        variables: [
          {
            name: 'x',
            desc: 'lányok (kg)'
          }
        ]
      },
      options: ['8 kg', '9 kg', '10 kg', '12 kg'],
      answer: '9 kg',
      keywords: ['egyenlet', 'szöveges'],
      solution: '$x + (x+3) = 21 \\Rightarrow 2x = 18 \\Rightarrow x = \\mathbf{9}$ kg a lányok.'
    },
    8: {
      contentSub: '1.3.1',
      thinkingSub: '3.1',
      title: 'Okosórák akkumulátor-tesztje',
      difficulty: 5,
      scenario: 'Négy okosóra üzemidejét mérték normál használat és folyamatos GPS-követés mellett (lásd a diagramot). Eszter olyan órát keres, amely **mindkét** feltételt teljesíti: (1) GPS-módban legalább **30 óráig** működik, és (2) a GPS-mód üzemideje legalább **35%-a** a normál üzemidőnek.',
      question: 'Melyik okosóra felel meg mindkét feltételnek?',
      visual: {
        type: 'groupedBar',
        categories: ['A típus', 'B típus', 'C típus', 'D típus'],
        series: [
          {
            name: 'Normál mód',
            color: '#2563eb',
            values: [100, 60, 80, 120]
          },
          {
            name: 'GPS mód',
            color: '#16a34a',
            values: [32, 24, 30, 36]
          }
        ],
        yMax: 120,
        yLabel: 'Üzemidő (óra)'
      },
      options: ['A típus', 'B típus', 'C típus', 'D típus'],
      answer: 'C típus',
      keywords: ['csoportosított oszlopdiagram', 'százalékos arány', 'feltételek vizsgálata'],
      solution: `Ellenőrizzük mindkét feltételt a négy típusra:

- **A típus:** GPS $= 32\\text{ óra} \\ge 30$ (OK), arány: $\\dfrac{32}{100} = 32\\% < 35\\%$ (nem jó).
- **B típus:** GPS $= 24\\text{ óra} < 30$ (már az 1. feltételen elbukik, bár $\\dfrac{24}{60} = 40\\%$).
- **C típus:** GPS $= 30\\text{ óra} \\ge 30$ (OK), arány: $\\dfrac{30}{80} = 0{,}375 = \\mathbf{37{,}5\\%} \\ge 35\\%$ (**mindkettő OK!**).
- **D típus:** GPS $= 36\\text{ óra} \\ge 30$ (OK), arány: $\\dfrac{36}{120} = 30\\% < 35\\%$ (nem jó).

Tehát kizárólag a **C típus** felel meg mindkét feltételnek.`
    }
  }
};
