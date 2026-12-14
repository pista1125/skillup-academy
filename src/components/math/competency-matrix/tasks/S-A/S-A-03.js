export default {
  id: 'S-A-03',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Fagylalt és tölcsér',
      difficulty: 3,
      scenario: 'A fagyizóban **3-féle** gombóc (csoki, vanília, eper) és **2-féle** tölcsér (édes, ostya) közül lehet választani. Mindenki egy gombócot kér egy tölcsérbe.',
      question: 'Hányféle különböző fagylaltot lehet összeállítani?',
      visual: {
        type: 'treeDiagram',
        root: 'Fagylalt',
        levels: [
          {
            label: 'Gombóc',
            branches: ['Csoki', 'Vanília', 'Eper']
          },
          {
            label: 'Tölcsér',
            branches: ['Édes', 'Ostya']
          }
        ]
      },
      options: ['5 féle', '6 féle', '8 féle', '9 féle'],
      answer: '6 féle',
      keywords: ['fadiagram', 'összeszámlálás', 'kombináció'],
      solution: `Mind a 3-féle gombóc kérhető a 2-féle tölcsér bármelyikébe:

3 · 2 = **6 féle** fagylalt.

A fadiagram alsó sorában is meg tudjuk számolni a 6 végpontot.

*Vigyázz: nem összeadni kell (3 + 2 = 5), hanem szorozni!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Ruhakombinációk',
      difficulty: 4,
      scenario: 'Zolinak **3 pólója** (piros, kék, zöld) és **2 nadrágja** (fekete, farmer) van. Minden nap egy pólót és egy nadrágot vesz fel.',
      question: 'Hányféleképpen tudja összeállítani az öltözékét?',
      visual: {
        type: 'treeDiagram',
        root: 'Öltözék',
        levels: [
          {
            label: 'Póló',
            branches: ['piros', 'kék', 'zöld']
          },
          {
            label: 'Nadrág',
            branches: ['fekete', 'farmer']
          }
        ]
      },
      options: ['3', '5', '6', '9'],
      answer: '6',
      keywords: ['kombinatorika', 'összeszámlálás', 'szorzási elv'],
      solution: `**Szorzási szabály:**

Minden pólóhoz **2** nadrág tartozhat, és **3** pólónk van:

$$3 \\cdot 2 = \\mathbf{6}$$

**A 6 öltözék:** (piros-fekete), (piros-farmer), (kék-fekete), (kék-farmer), (zöld-fekete), (zöld-farmer).

**A helyes válasz: 6.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Túrafelszerelés megkötéssel',
      difficulty: 4,
      scenario: 'Máté az osztálykirándulásra 2 széldzseki (kék, zöld), 3 hátizsák (fekete, piros, szürke) és 2 kulacs (fém, műanyag) közül állít össze egy teljes felszerelést. A **zöld dzsekihez** azonban nem viszi el a **piros hátizsákot**, mert nem tetszik neki együtt.',
      question: 'Hányféle különböző felszerelést állíthat össze Máté?',
      visual: {
        type: 'treeDiagram',
        root: 'Felszerelés',
        levels: [
          {
            label: 'Dzseki',
            branches: ['Kék', 'Zöld']
          },
          {
            label: 'Hátizsák',
            branches: ['Fekete', 'Piros', 'Szürke']
          },
          {
            label: 'Kulacs',
            branches: ['Fém', 'Műanyag']
          }
        ]
      },
      options: ['8', '10', '11', '12'],
      answer: '10',
      keywords: ['kombinatorika', 'fadiagram', 'szorzási szabály'],
      solution: `Megkötés nélkül a fadiagram leveleinek száma:
$$2 \\cdot 3 \\cdot 2 = 12$$

A tiltott pár (zöld dzseki + piros hátizsák) mindkét kulaccsal kiesik, vagyis $1 \\cdot 1 \\cdot 2 = 2$ összeállítást le kell vonni:
$$12 - 2 = \\mathbf{10}$$

*A 11 gyakori hiba: aki csak 1-et von le, megfeledkezik róla, hogy a tiltott dzseki–hátizsák párhoz 2-féle kulacs tartozik.*`
    }
  }
};
