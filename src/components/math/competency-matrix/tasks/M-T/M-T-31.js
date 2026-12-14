export default {
  id: 'M-T-31',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Csempék a konyhafalon',
      difficulty: 2,
      scenario: 'A konyhafalra **5 sorban**, soronként **8 darab** egyforma csempét ragasztottak fel.',
      question: 'Hány csempét használtak fel összesen?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 8
          },
          {
            label: '2. sor',
            count: 8
          },
          {
            label: '3. sor',
            count: 8
          },
          {
            label: '4. sor',
            count: 8
          },
          {
            label: '5. sor',
            count: 8
          }
        ]
      },
      options: ['13 db', '26 db', '35 db', '40 db'],
      answer: '40 db',
      keywords: ['szorzás', 'csempesor', 'terület'],
      solution: `Mind az 5 sorban 8 csempe van:

5 · 8 = **40 db** csempe.`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '1.3',
      title: 'Csempesor — téglalap területe',
      difficulty: 2,
      scenario: 'Egy fürdőszoba padlójára **4 sorban**, soronként **6 db** négyzet alakú csempét raktak le.',
      question: 'Hány csempe fedi le a padlót?',
      visual: {
        type: 'tileRows',
        rows: 4,
        cols: 6,
        caption: 'Csempesor a padlón'
      },
      options: ['10', '20', '24', '26'],
      answer: '24',
      keywords: ['szorzás', 'téglalap'],
      solution: '$4 \\cdot 6 = \\mathbf{24}$ csempe.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Hátizsák pakolása — műveletsor felírása',
      difficulty: 2,
      scenario: 'Bence egynapos túrára csomagol. Az alábbi táblázat mutatja, miből hány darabot tesz a hátizsákjába, és egy-egy darabnak mekkora a tömege.',
      question: 'Melyik műveletsorral számolható ki a felszerelések össztömege kilogrammban?',
      visual: {
        type: 'table',
        caption: 'A hátizsák tartalma',
        headers: ['Felszerelés', 'Tömeg (kg/db)', 'Darabszám (db)'],
        rows: [
          ['Kulacs (vízzel)', '0,75', '2'],
          ['Szendvics', '0,25', '3'],
          ['Esőkabát', '0,4', '1'],
          ['Gyümölcs', '0,35', '2']
        ]
      },
      options: [
        '0,75 + 0,25 + 0,4 + 0,35',
        '2 + 3 + 1 + 2',
        '0,75 · 2 + 0,25 · 3 + 0,4 · 1 + 0,35 · 2',
        '(0,75 + 0,25 + 0,4 + 0,35) · (2 + 3 + 1 + 2)'
      ],
      answer: '0,75 · 2 + 0,25 · 3 + 0,4 · 1 + 0,35 · 2',
      keywords: ['műveletsor', 'táblázat', 'össztömeg'],
      solution: `Minden felszerelésből az egy darab tömegét meg kell szorozni a darabszámmal, majd ezeket a szorzatokat összeadni:
$$0{,}75 \\cdot 2 + 0{,}25 \\cdot 3 + 0{,}4 \\cdot 1 + 0{,}35 \\cdot 2$$

*A negyedik opció tévesen minden darabot minden tömeggel megszorozna.*`
    }
  }
};
