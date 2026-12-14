export default {
  id: 'S-T-28',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Osztálykirándulás — szavazás',
      difficulty: 1,
      scenario: 'A 4.b osztály megszavazta, hova menjenek kirándulni. Az eredményt a gyakorisági táblázat mutatja.',
      question: 'Hány gyerek szavazott az **állatkertre**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Kirándulás szavazatai',
        headers: ['Helyszín', 'Szavazatok'],
        rows: [
          ['Vár', 6],
          ['Állatkert', 11],
          ['Kalandpark', 8],
          ['Múzeum', 3]
        ]
      },
      options: ['6 gyerek', '8 gyerek', '11 gyerek', '28 gyerek'],
      answer: '11 gyerek',
      keywords: ['gyakorisági táblázat', 'adatleolvasás'],
      solution: `Keressük meg a táblázatban az **Állatkert** sort: mellette a **11** áll.

Tehát **11 gyerek** szavazott az állatkertre.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Osztálykirándulás — helyszín szavazás',
      difficulty: 2,
      scenario: 'Az osztály kirándulási helyszínre szavazott. Az eredmények a táblázatban szerepelnek.',
      question: 'Hányan szavaztak a **Balatonra**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Szavazás eredménye',
        headers: ['Helyszín', 'Szavazat'],
        rows: [
          ['Balaton', 11],
          ['Mátra', 7],
          ['Bükk', 4],
          ['Velencei-tó', 3]
        ]
      },
      options: ['3', '7', '11', '25'],
      answer: '11',
      keywords: ['táblázat', 'szavazás'],
      solution: `**A Balaton sorában 11 áll.**

**A helyes válasz: 11.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Osztálykirándulás — relatív gyakoriság',
      difficulty: 3,
      scenario: 'A 8.b osztály tanulói szavaztak a tavaszi kirándulás célpontjáról. Mindenki pontosan egy helyszínre szavazott; az eredményt a gyakorisági táblázat mutatja.',
      question: 'Mennyi az **Egerre** leadott szavazatok **relatív gyakorisága** százalékban?',
      visual: {
        type: 'frequencyTable',
        caption: 'Kirándulási célpontok (szavazatok)',
        headers: ['Helyszín', 'Szavazatok (fő)'],
        rows: [
          ['Balaton', 12],
          ['Eger', 8],
          ['Pécs', 7],
          ['Sopron', 5]
        ]
      },
      options: ['8%', '20%', '25%', '32%'],
      answer: '25%',
      keywords: ['relatív gyakoriság', 'gyakorisági táblázat', 'százalék'],
      solution: `Az összes szavazat száma: $12 + 8 + 7 + 5 = 32$ fő.

Az Egerre leadott szavazatok relatív gyakorisága:
$$\\frac{8}{32} = \\frac{1}{4} = 0{,}25 = \\mathbf{25\\%}$$

*A 8% a puszta darabszámot keveri össze a százalékkal, a 32% pedig az összlétszámot.*`
    }
  }
};
