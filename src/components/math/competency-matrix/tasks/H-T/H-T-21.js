export default {
  id: 'H-T-21',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Palacsintatészta 8 főre',
      difficulty: 3,
      scenario: 'A recept **4 főre** szól, de a hétvégi ebédre **8 főnek** sütnek palacsintát (kétszer annyian lesznek).',
      question: 'Hány gramm **lisztre** lesz szükség **8 főre**?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 8,
        highlight: 'Liszt',
        ingredients: [
          {
            name: 'Liszt',
            amount: 250,
            unit: 'g'
          },
          {
            name: 'Tojás',
            amount: 2,
            unit: 'db'
          },
          {
            name: 'Tej',
            amount: 4,
            unit: 'dl'
          }
        ]
      },
      options: ['400 g', '450 g', '500 g', '600 g'],
      answer: '500 g',
      keywords: ['arányosság', 'recept', 'duplázás'],
      solution: `Mivel 8 fő kétszer annyi, mint 4 fő, a lisztből is kétszer annyi kell:

250 · 2 = **500 g**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Legnagyobb érték keresése',
      difficulty: 2,
      scenario: 'A táblázat ${s.rows.length} érték.',
      question: 'Melyiknek van a **legnagyobb** értéke?',
      visual: {
        type: 'table',
        caption: 'Adatok',
        headers: ['Jel', 'Érték'],
        rows: [
          ['X', '8.5'],
          ['Y', '8.05'],
          ['Z', '9'],
          ['W', '7.8']
        ]
      },
      options: ['X', 'Y', 'Z', 'W'],
      answer: 'Z',
      keywords: ['összehasonlítás', 'adatleolvasás'],
      solution: 'A legnagyobb: **Z** = 9.'
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '1.5',
      title: 'Fogaskerék műszaki rajza',
      difficulty: 3,
      scenario: 'Egy apró fogaskerék műszaki rajza **5 : 2** méretarányban készült (vagyis a rajzon lévő 5 cm a valóságban 2 cm-nek felel meg). A fogaskerék átmérője a rajzon **15 cm**.',
      question: 'Mekkora a fogaskerék valódi átmérője?',
      visual: {
        type: 'table',
        caption: 'Méretarány: 5 : 2',
        headers: ['Mérés helye', 'Rajzon', 'Valóságban'],
        rows: [
          ['Arány', '5 rész', '2 rész'],
          ['Átmérő', '15 cm', '?']
        ]
      },
      options: ['3 cm', '6 cm', '7,5 cm', '37,5 cm'],
      answer: '6 cm',
      keywords: ['méretarány', 'nagyítás', 'arányosság'],
      solution: `Az $5 : 2$ arány azt jelenti, hogy a rajzon lévő méret 5 rész, a valódi méret pedig 2 rész.

1 rész nagysága:
$$15 : 5 = 3\\text{ cm}$$

A valódi átmérő (2 rész):
$$2 \\cdot 3 = \\mathbf{6\\text{ cm}}$$

*A 37,5 cm a fordított irányú számítás ($15 \\cdot 5 : 2$), ami még nagyobb lenne a nagyított rajznál.*`
    }
  }
};
