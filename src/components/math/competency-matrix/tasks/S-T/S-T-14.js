export default {
  id: 'S-T-14',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Érmefeldobás — fej vagy írás',
      difficulty: 2,
      scenario: 'Máté és Anna 30-szor feldobott egy 100 forintos érmét, és táblázatba írták az eredményt.',
      question: 'Mennyivel többször lett **fej**, mint **írás**?',
      visual: {
        type: 'table',
        caption: 'Érmefeldobások (30 dobás)',
        headers: ['Eredmény', 'Darabszám'],
        rows: [
          ['Fej', '17 db'],
          ['Írás', '13 db']
        ]
      },
      options: ['3 alkalommal', '4 alkalommal', '5 alkalommal', '30 alkalommal'],
      answer: '4 alkalommal',
      keywords: ['táblázat', 'gyakoriság', 'különbség'],
      solution: `A táblázatból leolvassuk a két értéket:
- Fej: **17**
- Írás: **13**

A különbség: 17 − 13 = **4 alkalommal** lett többször fej.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Érme feldobás — gyakorisági tábla',
      difficulty: 1,
      scenario: 'Egy érmét 40-szer feldobtunk. A kapott eredményeket a táblázat tartalmazza.',
      question: 'Hányszor lett **fej**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Érme feldobás gyakoriságai',
        headers: ['Kimenet', 'Gyakoriság'],
        rows: [
          ['Fej', 23],
          ['Írás', 17]
        ]
      },
      options: ['17', '20', '23', '40'],
      answer: '23',
      keywords: ['gyakoriság', 'táblázat'],
      solution: `**Leolvasás:**

A **Fej** sorában **23** áll.

Ellenőrzés: $23 + 17 = 40$ ✓

**A helyes válasz: 23.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.1',
      title: 'Cipőméretek — módusz',
      difficulty: 1,
      scenario: 'Egy nyolcadikos tánccsoport tagjainak cipőméretét a gyakorisági táblázat mutatja.',
      question: 'Mennyi a cipőméretek módusza?',
      visual: {
        type: 'frequencyTable',
        caption: 'Tánccsoport cipőméretei',
        headers: ['Cipőméret', 'Gyakoriság (fő)'],
        rows: [
          ['37', 2],
          ['38', 5],
          ['39', 9],
          ['40', 6],
          ['41', 3]
        ]
      },
      options: ['9', '39', '39,2', '41'],
      answer: '39',
      keywords: ['módusz', 'gyakorisági táblázat', 'alapfogalom'],
      solution: `A **módusz** a leggyakrabban előforduló adatérték.

A legnagyobb gyakoriság a $9$ fő, amely a **39**-es cipőmérethez tartozik, tehát a módusz $\\mathbf{39}$.

*Gyakori hiba a 9 megjelölése: a 9 a gyakoriság, nem maga a cipőméret. A 41 pedig a legnagyobb érték (maximum), nem a módusz.*`
    }
  }
};
