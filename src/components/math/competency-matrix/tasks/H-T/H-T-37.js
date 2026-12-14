export default {
  id: 'H-T-37',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kiránduló buszok',
      difficulty: 2,
      scenario: 'Az iskola három busszal megy kirándulni. A kártyák a jelek számát mutatják, és **1 jel = 5 tanuló**.',
      question: 'Hány tanuló utazik a **2. busszal**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: '1. busz',
            count: 6,
            unit: 'jel',
            color: '#dbeafe'
          },
          {
            label: '2. busz',
            count: 8,
            unit: 'jel',
            color: '#dcfce7'
          },
          {
            label: '3. busz',
            count: 7,
            unit: 'jel',
            color: '#fef3c7'
          }
        ]
      },
      options: ['30 tanuló', '35 tanuló', '40 tanuló', '45 tanuló'],
      answer: '40 tanuló',
      keywords: ['piktogram', 'szorzás', 'leolvasás'],
      solution: `A 2. busznál **8 jel** látható, és minden jel 5 tanulót jelent:

8 · 5 = **40 tanuló**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Osztálykirándulás — buszok',
      difficulty: 2,
      scenario: 'Három iskolai busz utaslétszámát piktogramon mutatjuk (egy figura = 5 fő).',
      question: 'Hány tanuló utazott a **B busszal**?',
      visual: {
        type: 'pictogram',
        unit: 5,
        unitLabel: 'fő',
        rows: [
          {
            label: 'A busz',
            count: 6
          },
          {
            label: 'B busz',
            count: 9
          },
          {
            label: 'C busz',
            count: 7
          }
        ]
      },
      options: ['35', '40', '45', '50'],
      answer: '45',
      keywords: ['piktogram', 'leolvasás'],
      solution: '9 figura × 5 fő = **45** tanuló.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '1.4',
      title: 'Osztálykirándulás — buszköltség',
      difficulty: 3,
      scenario: 'Egy különjáratú busz bérleti díja rögzített összeg, ezért az egy diákra jutó költség **fordítottan arányos** a résztvevők számával.',
      question: 'Mennyit fizet egy diák, ha **24** helyett **30** fő utazik a busszal?',
      visual: {
        type: 'table',
        caption: 'Buszbérlés költségmegosztása',
        headers: ['Résztvevők száma (fő)', 'Egy főre jutó díj (Ft)'],
        rows: [
          ['24', '5 000'],
          ['30', '?']
        ]
      },
      options: ['3 600 Ft', '4 000 Ft', '4 400 Ft', '6 250 Ft'],
      answer: '4 000 Ft',
      keywords: ['fordított arányosság', 'szorzat állandósága'],
      solution: `Fordított arányosságnál a két mennyiség szorzata (a busz teljes bérleti díja) állandó:
$$24 \\cdot 5000 = 120\\,000\\text{ Ft.}$$

30 diák esetén egy főre jut:
$$120\\,000 : 30 = \\mathbf{4000}\\text{ Ft.}$$

*A 6 250 Ft tévesen egyenes arányossággal számolt ($5000 \\cdot 30 : 24$), pedig több utasnál kevesebbet fizet egy fő.*`
    }
  }
};
