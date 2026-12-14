export default {
  id: 'H-T-18',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '1.4',
      title: 'Gyűjtött gesztenyék',
      difficulty: 3,
      scenario: 'Zsófi négy napon át gyűjtött gesztenyét. Minden nap többet talált, a számok a sorozatban láthatók.',
      question: 'Hány gesztenyét gyűjtött Zsófi a **négy nap alatt összesen**?',
      visual: {
        type: 'sequence',
        elements: [4, 6, 8, 10]
      },
      options: ['24 db', '26 db', '28 db', '30 db'],
      answer: '28 db',
      keywords: ['sorozat összege', 'összeadás', 'darabszám'],
      solution: `Adjuk össze a négy számot:

4 + 6 = 10, majd 10 + 8 = 18, végül 18 + 10 = **28 db**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Vonat — GYSEV menetrend',
      difficulty: 2,
      scenario: 'A táblázat a GYSEV egy vonatjáratának megállóit és indulási idejét mutatja.',
      question: 'Mikor indul a vonat **Csornáról**?',
      visual: {
        type: 'table',
        caption: 'Menetrend',
        headers: ['Állomás', 'Indulás'],
        rows: [
          ['Sopron', '7:12'],
          ['Fertőszentmiklós', '7:38'],
          ['Csorna', '8:05'],
          ['Kapuvár', '8:24'],
          ['Győr', '8:52']
        ]
      },
      options: ['7:38', '8:05', '8:24', '8:52'],
      answer: '8:05',
      keywords: ['táblázat', 'menetrend'],
      solution: 'A táblázat szerint Csornáról **8:05**-kor indul.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '1.1',
      title: 'Homlokzatfestés ideje',
      difficulty: 3,
      scenario: 'Egy épület homlokzatának lefestéséhez szükséges időt a dolgozó festők számának függvényében a táblázat mutatja. Minden festő azonos tempóban dolgozik.',
      question: 'Hány óra alatt végez **8 festő** ugyanezzel a munkával?',
      visual: {
        type: 'table',
        caption: 'Festők száma és a munkaidő',
        headers: ['Festők száma (fő)', '2', '3', '4', '6'],
        rows: [
          ['Munkaidő (óra)', '12', '8', '6', '4']
        ]
      },
      options: ['2 óra', '3 óra', '3,5 óra', '4 óra'],
      answer: '3 óra',
      keywords: ['fordított arányosság', 'változók közötti kapcsolat', 'táblázat'],
      solution: `A festők száma és a munkaidő **fordítottan arányos**: szorzatuk minden oszlopban állandó:
$$2 \\cdot 12 = 3 \\cdot 8 = 4 \\cdot 6 = 6 \\cdot 4 = 24\\text{ munkaóra}$$

8 festő esetén:
$$24 : 8 = \\mathbf{3\\text{ óra}}$$

*A 2 óra akkor adódna, ha tévesen lineáris csökkenést feltételeznénk ($6 \\to 4$ óra, tehát $8 \\to 2$ óra).*`
    }
  }
};
