export default {
  id: 'H-A-36',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '2.2',
      title: 'Kerékpártúra távolsága',
      difficulty: 4,
      scenario: 'Eszter és apukája biciklizni indult. A grafikon azt mutatja, hány kilométert tettek meg az indulástól számítva egyenletes tempóban.',
      question: 'Hány kilométert tesznek meg összesen **1 óra 15 perc** (75 perc) alatt ugyanezzel a tempóval?',
      visual: {
        type: 'lineChart',
        xLabel: 'Eltelt idő',
        yLabel: 'Megtett út (km)',
        yMin: 0,
        yMax: 25,
        series: [
          {
            name: 'Megtett út',
            color: '#2563eb',
            points: [
              {
                x: '0 perc',
                y: 0
              },
              {
                x: '15 perc',
                y: 4
              },
              {
                x: '30 perc',
                y: 8
              },
              {
                x: '45 perc',
                y: 12
              }
            ]
          }
        ]
      },
      options: ['16 km', '18 km', '20 km', '24 km'],
      answer: '20 km',
      keywords: ['grafikon', 'egyenletes mozgás', 'folytatás'],
      solution: `A grafikonról látszik, hogy minden **15 percben 4 km-t** tesznek meg.

Folytassuk a 15 perces lépéseket 75 percig:
- 60 perc (1 óra): 12 + 4 = 16 km
- 75 perc (1 óra 15 perc): 16 + 4 = **20 km**

Vagy szorzással: 75 perc = 5 · 15 perc, így 5 · 4 = **20 km**.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Felhőtarifa — adatkvóta',
      difficulty: 4,
      scenario: 'Egy felhőszolgáltatás **200 GB** havi kvótát ad. A hónap végén **38 GB** maradt.',
      question: 'Hány **százalékot** használtál el?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Elhasznált',
            formula: '200 − 38 = 162',
            result: ''
          },
          {
            label: 'Összes',
            formula: '200',
            result: ''
          }
        ]
      },
      options: ['75%', '78%', '80%', '81%'],
      answer: '81%',
      keywords: ['százalék', 'arány'],
      solution: '$162 \\div 200 = 0{,}81 = \\mathbf{81\\%}$.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Külső SSD tárhelye',
      difficulty: 3,
      scenario: 'Egy **250 GB**-os külső SSD meghajtón jelenleg **85 GB** szabad hely maradt.',
      question: 'Hány százaléka **foglalt** a meghajtónak?',
      visual: {
        type: 'scale',
        min: 0,
        max: 250,
        step: 50,
        value: 85,
        unit: 'GB',
        label: 'Szabad tárhely (összesen 250 GB)'
      },
      options: ['34%', '64%', '66%', '75%'],
      answer: '66%',
      keywords: ['százalékláb', 'arány', 'skála'],
      solution: `Először számoljuk ki a foglalt terület nagyságát:
$$250 - 85 = 165\\text{ GB}.$$

A foglalt tárhely aránya:
$$\\frac{165}{250} = 0{,}66 = \\mathbf{66\\%}.$$

*A 34% a szabad hely aránya ($85 : 250 = 0{,}34$), nem a foglalt részé.*`
    }
  }
};
