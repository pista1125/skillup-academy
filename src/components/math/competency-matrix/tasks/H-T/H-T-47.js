export default {
  id: 'H-T-47',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '1.4',
      title: 'Lépcsőfokok az emeletig',
      difficulty: 3,
      scenario: 'Egy lakóházban minden emeletre **16 lépcsőfok** vezet fel.',
      question: 'Hány lépcsőfokot kell megmászni az **5. emeletig**?',
      visual: {
        type: 'table',
        caption: 'Lépcsőfokok száma',
        headers: ['Emelet', '1.', '2.', '3.', '5.'],
        rows: [
          ['Lépcsőfokok', '16', '32', '48', '?']
        ]
      },
      options: ['64 lépcsőfok', '72 lépcsőfok', '80 lépcsőfok', '96 lépcsőfok'],
      answer: '80 lépcsőfok',
      keywords: ['sorozat', 'sorszám', 'szorzás'],
      solution: `Emeletenként 16 lépcsőfok van, ezért az 5. emeletig:

5 · 16 = **80 lépcsőfok**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Lépcsőfokok',
      difficulty: 2,
      scenario: 'Egy lépcsőház szintenként 18 lépcsőfokot tartalmaz.',
      question: 'Hány lépcsőfokot kell megmászni a **4. emeletig**?',
      visual: {
        type: 'sequence',
        elements: ['1. em. → 18', '2. em. → 36', '3. em. → 54', '4. em. → ?']
      },
      options: ['68', '70', '72', '76'],
      answer: '72',
      keywords: ['szorzás', 'sorozat'],
      solution: '$18 \\cdot 4 = \\mathbf{72}$ fok.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '1.4',
      title: 'Lépcsős díszfal',
      difficulty: 2,
      scenario: 'Egy kertben díszkockákból lépcsős falat raknak: az 1. sorban **3**, a 2. sorban **5**, a 3. sorban **7**, a 4. sorban **9** kocka van, és minden további sorban 2-vel több.',
      question: 'Hány díszkocka kerül a **12. sorba**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 3
          },
          {
            label: '2. sor',
            count: 5
          },
          {
            label: '3. sor',
            count: 7
          },
          {
            label: '4. sor',
            count: 9
          }
        ]
      },
      options: ['23 db', '25 db', '27 db', '29 db'],
      answer: '25 db',
      keywords: ['számtani sorozat', 'adott sorszámú elem', 'szabálykövetés'],
      solution: `Az $n$-edik sorban $2n + 1$ kocka van (ellenőrzés: $n=1 \\to 3$, $n=4 \\to 9$).
A 12. sorban:
$$2 \\cdot 12 + 1 = \\mathbf{25}\\text{ db.}$$

*A 27 db akkor adódna, ha $3 + 12 \\cdot 2$-vel számolnánk (12 lépést 11 helyett).*`
    }
  }
};
