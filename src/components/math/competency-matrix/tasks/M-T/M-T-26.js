export default {
  id: 'M-T-26',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'A csokoládé része',
      difficulty: 2,
      scenario: 'Beni egy **8 egyenlő kockából** álló csokoládéból megevett **2 kockát**. Az ábrán kék szín jelöli a megevett részt.',
      question: 'A csokoládé mekkora részét ette meg Beni?',
      visual: {
        type: 'figure',
        width: 6,
        height: 4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [2, 1],
              [2, 2],
              [1, 2]
            ],
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [1, 2],
              [2, 2],
              [2, 3],
              [1, 3]
            ],
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [2, 1],
              [3, 1],
              [3, 2],
              [2, 2]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [2, 2],
              [3, 2],
              [3, 3],
              [2, 3]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [3, 1],
              [4, 1],
              [4, 2],
              [3, 2]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [3, 2],
              [4, 2],
              [4, 3],
              [3, 3]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [4, 1],
              [5, 1],
              [5, 2],
              [4, 2]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [4, 2],
              [5, 2],
              [5, 3],
              [4, 3]
            ],
            fill: '#fef3c7',
            stroke: '#92400e'
          }
        ]
      },
      options: ['a felét', 'a harmadát', 'a negyedét', 'a nyolcadát'],
      answer: 'a negyedét',
      keywords: ['tört', 'negyed', 'ábra'],
      solution: `A csokoládé 8 egyforma kockából áll, és 4 egyforma, 2-kockás oszlopra osztható.

Beni pontosan 1 ilyen oszlopot (2 kockát) evett meg a 4-ből, tehát a csokoládé **negyedét** ette meg.`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Pontdiagram — kedvenc sportág',
      difficulty: 2,
      scenario: 'Egy iskolai felmérésen a gyerekek a kedvenc sportágukat jelölték pontokkal.',
      question: 'Hány gyerek választotta a **kosárlabdát**?',
      visual: {
        type: 'dotPlot',
        caption: 'Kedvenc sportág szavazatai',
        categories: ['Foci', 'Kosárlabda', 'Úszás', 'Kézilabda'],
        counts: [8, 5, 6, 3]
      },
      options: ['3', '5', '6', '8'],
      answer: '5',
      keywords: ['pontdiagram', 'leolvasás', 'sport'],
      solution: 'A **Kosárlabda** oszlop fölött **5 pont** látható. **Válasz: 5 gyerek.**'
    },
    8: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Tört, tizedestört és százalék',
      difficulty: 1,
      scenario: 'Egy iskola diákönkormányzati szavazásán a szavazók $\\frac{5}{8}$-a az őszi biciklitúrát támogatta.',
      question: 'Melyik tizedestört és százalék felel meg ennek az aránynak?',
      options: ['0,58 és 58%', '0,625 és 62,5%', '0,65 és 65%', '0,85 és 85%'],
      answer: '0,625 és 62,5%',
      keywords: ['közönséges tört', 'tizedestört', 'százalék'],
      solution: `A közönséges törtet osztással váltjuk tizedestörtbe:
$$\\frac{5}{8} = 5 : 8 = 0{,}625$$

Százalékba váltáshoz 100-zal szorzunk:
$$0{,}625 \\cdot 100\\% = \\mathbf{62{,}5\\%}$$

*A 0,58 gyakori tévesztés: a számláló és a nevező számjegyeit nem szabad egyszerűen egymás mellé írni.*`
    }
  }
};
