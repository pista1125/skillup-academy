export default {
  id: 'M-T-38',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '1.4',
      title: 'Muffinok a zsúrra',
      difficulty: 2,
      scenario: 'Anya egy tepsiben **6 muffint** süt. A születésnapi zsúrra **4 tepsivel** készít.',
      question: 'Hány muffint süt Anya összesen?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: '1 tepsi',
            count: 6,
            unit: 'muffin',
            color: '#fef3c7'
          },
          {
            label: 'Tepsik száma',
            count: 4,
            unit: 'db',
            color: '#dbeafe'
          }
        ]
      },
      options: ['10 db', '18 db', '24 db', '28 db'],
      answer: '24 db',
      keywords: ['arányszámítás', 'szorzás'],
      solution: `Minden tepsiben 6 muffin van, és 4 tepsi készül:

4 · 6 = **24 db** muffin.`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '1.4',
      title: 'Születésnap — torta szelet',
      difficulty: 2,
      scenario: 'Dóri születésnapján **24 szelet tortát** vágtak. A vendégek **18 szeletet** fogyasztottak el.',
      question: 'Hány szelet torta **maradt**?',
      visual: {
        type: 'pictogram',
        caption: 'Torta szeletek',
        icon: 'cake',
        total: 24,
        eaten: 18
      },
      options: ['4', '6', '8', '12'],
      answer: '6',
      keywords: ['kivonás', 'születésnap'],
      solution: '$24 - 18 = \\mathbf{6}$ szelet maradt.'
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '1.4',
      title: 'Üzemanyag-fogyasztás',
      difficulty: 3,
      scenario: 'Egy személyautó átlagos fogyasztása **6,4 liter** minden **100 km**-en.',
      question: 'Hány liter üzemanyagot fogyaszt az autó egy **350 km**-es úton?',
      options: ['19,2 liter', '22,4 liter', '24,6 liter', '25,6 liter'],
      answer: '22,4 liter',
      keywords: ['arányszámítás', 'egyenes arányosság', 'fogyasztás'],
      solution: `A 350 km a 100 km-nek $350 : 100 = 3{,}5$-szöröse, ezért a fogyasztás is 3,5-szöröse lesz:
$$3{,}5 \\cdot 6{,}4 = 3 \\cdot 6{,}4 + 0{,}5 \\cdot 6{,}4 = 19{,}2 + 3{,}2 = \\mathbf{22{,}4\\text{ liter}}$$

*A 19,2 liter csak 300 km-re, a 25,6 liter pedig 400 km-re vonatkozik.*`
    }
  }
};
