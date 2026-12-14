export default {
  id: 'S-T-22',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Gyümölcsnap az iskolában',
      difficulty: 3,
      scenario: 'Az iskolai gyümölcsnapon feljegyezték, hány darab fogyott az egyes gyümölcsökből.',
      question: 'Hány darabbal több fogyott a **leggyakoribb** gyümölcsből, mint a **legritkábból**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Elfogyott gyümölcsök',
        headers: ['Gyümölcs', 'Darabszám'],
        rows: [
          ['Alma', 12],
          ['Körte', 7],
          ['Banán', 15],
          ['Szilva', 6]
        ]
      },
      options: ['6 darabbal', '8 darabbal', '9 darabbal', '11 darabbal'],
      answer: '9 darabbal',
      keywords: ['gyakorisági táblázat', 'terjedelem', 'leggyakoribb'],
      solution: `A táblázatból leolvassuk a legtöbbet és a legkevesebbet:
- Leggyakoribb (Banán): **15 db**
- Legritkább (Szilva): **6 db**

A különbség: 15 − 6 = **9 darabbal** több fogyott banánból.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Rendelés — kórházi felmérés',
      difficulty: 2,
      scenario: 'Egy háziorvosi rendelőben egy napon feljegyezték, milyen típusú panasszal érkeztek a betegek.',
      question: 'Melyik panasz volt a **leggyakoribb**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Napi betegforgalom',
        headers: ['Panasz', 'Esetek'],
        rows: [
          ['Megfázás', 14],
          ['Fejfájás', 6],
          ['Hasfájás', 9],
          ['Egyéb', 5]
        ]
      },
      options: ['Megfázás', 'Fejfájás', 'Hasfájás', 'Egyéb'],
      answer: 'Megfázás',
      keywords: ['táblázat', 'gyakoriság'],
      solution: `**A legnagyobb érték 14 → Megfázás.**

**A helyes válasz: Megfázás.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '1.2',
      title: 'Nyelvtanulás — halmazok különbsége',
      difficulty: 2,
      scenario: 'Egy 64 fős nyolcadik évfolyamon az angol ($A$) és a német ($N$) nyelvet tanulók számát a Venn-diagram mutatja.',
      question: 'Hány eleme van az $A \\setminus N$ halmaznak (vagyis hányan tanulnak **csak angolul**)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Angol (A)',
            color: '#2563eb'
          },
          {
            label: 'Német (N)',
            color: '#ef4444'
          }
        ],
        regions: {
          onlyA: 26,
          both: 14,
          onlyB: 18,
          neither: 6
        },
        universe: 64
      },
      options: ['14', '18', '26', '40'],
      answer: '26',
      keywords: ['Venn-diagram', 'halmazok különbsége', 'halmazműveletek'],
      solution: `Az $A \\setminus N$ különbséghalmaz azokat az elemeket tartalmazza, amelyek benne vannak az $A$ halmazban, de **nincsenek** benne az $N$ halmazban.

A Venn-diagramról közvetlenül leolvasható: $|A \\setminus N| = \\mathbf{26}$.

*A 40 az összes angolul tanuló ($26 + 14$), a 14 a metszet ($A \\cap N$), a 18 pedig az $N \\setminus A$ különbség.*`
    }
  }
};
