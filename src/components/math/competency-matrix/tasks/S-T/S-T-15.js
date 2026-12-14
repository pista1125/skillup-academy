export default {
  id: 'S-T-15',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc évszak a 4.c-ben',
      difficulty: 2,
      scenario: 'A 4.c-ben külön számolták össze a fiúk és a lányok kedvenc évszakát. Az eredményt a diagram mutatja.',
      question: 'Összesen hány tanuló választotta a **nyarat**?',
      visual: {
        type: 'groupedBar',
        categories: ['Tavasz', 'Nyár', 'Ősz', 'Tél'],
        yMax: 10,
        yLabel: 'Tanulók (fő)',
        series: [
          {
            name: 'Fiúk',
            color: '#2563eb',
            values: [3, 7, 2, 4]
          },
          {
            name: 'Lányok',
            color: '#ec4899',
            values: [5, 6, 3, 2]
          }
        ]
      },
      options: ['7 tanuló', '11 tanuló', '13 tanuló', '16 tanuló'],
      answer: '13 tanuló',
      keywords: ['csoportosított oszlopdiagram', 'leolvasás', 'összeadás'],
      solution: `A **Nyár** oszlopairól leolvassuk:
- Fiúk: **7 fő**
- Lányok: **6 fő**

Összesen: 7 + 6 = **13 tanuló** választotta a nyarat.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc évszak — kördiagram',
      difficulty: 2,
      scenario: 'Az osztályban megkérdezték, melyik a kedvenc évszak. A kördiagram a válaszok arányát mutatja.',
      question: 'Melyik évszakot **szereti a legtöbb tanuló**?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Tavasz (25%)',
            value: 25,
            color: '#84cc16'
          },
          {
            label: 'Nyár (40%)',
            value: 40,
            color: '#f59e0b'
          },
          {
            label: 'Ősz (20%)',
            value: 20,
            color: '#ef4444'
          },
          {
            label: 'Tél (15%)',
            value: 15,
            color: '#0ea5e9'
          }
        ]
      },
      options: ['Tavasz', 'Nyár', 'Ősz', 'Tél'],
      answer: 'Nyár',
      keywords: ['kördiagram', 'legtöbb'],
      solution: `**A legnagyobb cikk a 40%-os nyári.**

**A helyes válasz: Nyár.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '1.4',
      title: 'Közlekedési módok — középponti szög',
      difficulty: 3,
      scenario: 'Egy iskolában megkérdezték a nyolcadikosokat, hogyan járnak reggelente iskolába. Az eredményt kördiagramon ábrázolták.',
      question: 'Hány fokos középponti szög tartozik a **Kerékpár** körcikkhez?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Busz',
            value: 40,
            color: '#2563eb'
          },
          {
            label: 'Kerékpár',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Gyalog',
            value: 20,
            color: '#f59e0b'
          },
          {
            label: 'Autó',
            value: 15,
            color: '#ef4444'
          }
        ]
      },
      options: ['25°', '72°', '90°', '144°'],
      answer: '90°',
      keywords: ['kördiagram', 'középponti szög', 'százalék'],
      solution: `A teljes kör középponti szöge $360^\\circ$. A Kerékpár részesedése **25%**, azaz a teljes kör negyede:

$$360^\\circ \\cdot 0{,}25 = \\frac{360^\\circ}{4} = \\mathbf{90^\\circ}.$$

*A 25° a százalékérték közvetlen átvétele szögként; a 72° a Gyalog (20%), a 144° a Busz (40%) körcikk szöge.*`
    }
  }
};
