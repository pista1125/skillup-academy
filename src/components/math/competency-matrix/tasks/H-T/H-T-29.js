export default {
  id: 'H-T-29',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Hatágú hópelyhek',
      difficulty: 2,
      scenario: 'Flóra papírból hatágú hópelyheket vág ki, és felírja, hány ága van összesen 1, 2, 3, 4 és 5 hópehelynek.',
      question: 'Hány ága van összesen **6** hópehelynek?',
      visual: {
        type: 'sequence',
        elements: ['6', '12', '18', '24', '30', '?']
      },
      options: ['32 ág', '34 ág', '36 ág', '42 ág'],
      answer: '36 ág',
      keywords: ['sorozat', 'szorzás', 'többszörös'],
      solution: 'Minden újabb hópehely **6 ággal** növeli az összes ág számát: 30 + 6 = **36 ág** (vagy 6 · 6 = 36).'
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 6',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['7', '14', '21', '28', '35', '?']
      },
      options: ['41', '42', '43', '45'],
      answer: '42',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **+7**. Következő: **42**.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '1.4',
      title: 'Számtani sorozat tizedik tagja',
      difficulty: 2,
      scenario: 'Egy számtani sorozat 1. eleme **5**, és minden további eleme **4**-gyel nagyobb az előzőnél.',
      question: 'Mennyi a sorozat **10. tagja**?',
      visual: {
        type: 'sequence',
        elements: [5, 9, 13, 17, '…']
      },
      options: ['37', '41', '45', '49'],
      answer: '41',
      keywords: ['számtani sorozat', 'adott sorszámú elem'],
      solution: `Az 1. elemtől a 10. elemig $10 - 1 = 9$ lépést teszünk:
$a_{10} = 5 + 9 \\cdot 4 = 5 + 36 = \\mathbf{41}$.

*A 45 tipikus hiba: $5 + 10 \\cdot 4$ valójában a 11. tagot adja meg.*`
    }
  }
};
