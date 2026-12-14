export default {
  id: 'H-A-34',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.2',
      title: 'Szabálygép visszafelé',
      difficulty: 4,
      scenario: 'Egy számolós gép minden bemenő számot megszoroz **3-mal**, majd **kivon belőle 2-t**.',
      question: 'Melyik számot dobtuk be, ha a gép a **25**-öt adta ki?',
      visual: {
        type: 'table',
        caption: 'Bemenet és kimenet',
        headers: ['Bemenő szám', 'Kimenő szám'],
        rows: [
          ['4', '10'],
          ['6', '16'],
          ['?', '25']
        ]
      },
      options: ['7-et', '8-at', '9-et', '10-et'],
      answer: '9-et',
      keywords: ['szabálygép', 'visszafelé számolás', 'hozzárendelés'],
      solution: `Végezzük el a műveleteket fordított sorrendben és ellentétesen!
1. A kivonás ellentéte az összeadás: 25 + 2 = 27.
2. A 3-mal szorzás ellentéte a 3-mal osztás: 27 : 3 = **9-et** dobtunk be.

Ellenőrzés: 9 · 3 − 2 = 27 − 2 = 25.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Osztály — fiúk aránya',
      difficulty: 4,
      scenario: 'Egy **32 fős** osztályban **14 fiú** van.',
      question: 'Hány **százaléka** a fiúk az osztálynak? (kerekíts egészre)',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Fiú',
            value: 44,
            color: '#2563eb'
          },
          {
            label: 'Lány',
            value: 56,
            color: '#ec4899'
          }
        ]
      },
      options: ['40%', '42%', '44%', '46%'],
      answer: '44%',
      keywords: ['százalék', 'arány'],
      solution: '$14 \\div 32 = 0{,}4375 \\approx \\mathbf{44\\%}$.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '2.4',
      title: 'Fotószakkör létszáma',
      difficulty: 5,
      scenario: 'Egy **24 fős** fotószakkörben jelenleg **15 fiú** és **9 lány** vesz részt. A következő héten újabb lányok csatlakoznak (fiúk nem lépnek be és nem lépnek ki).',
      question: 'Hány lánynak kell csatlakoznia, hogy a lányok aránya pontosan **50%** legyen a szakkörben?',
      visual: {
        type: 'table',
        caption: 'Jelenlegi létszám',
        headers: ['Csoport', 'Létszám'],
        rows: [
          ['Fiúk', '15 fő'],
          ['Lányok', '9 fő'],
          ['Összesen', '24 fő']
        ]
      },
      options: ['3 fő', '4 fő', '6 fő', '12 fő'],
      answer: '6 fő',
      keywords: ['egyenlet', 'százalékos arány', 'összlétszám változása'],
      solution: `Ha $x$ lány csatlakozik, akkor a lányok száma $9 + x$, az összlétszám pedig $24 + x$ lesz:
$$\\frac{9 + x}{24 + x} = 0{,}5$$

Szorozzunk $(24 + x)$-szel:
$$9 + x = 12 + 0{,}5x \\implies 0{,}5x = 3 \\implies x = \\mathbf{6}\\text{ fő}.$$

Még gyorsabb gondolatmenet: 50%-os aránynál ugyanannyi lány van, mint fiú (15 fő), tehát $15 - 9 = 6$ lány kell még.

*A „3 fő” a klasszikus csapda: 24-nek a fele 12, és $12 - 9 = 3$, de ekkor az összlétszám már 27 lenne ($12/27 \\approx 44{,}4\\% \\ne 50\\%$).*`
    }
  }
};
