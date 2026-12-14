export default {
  id: 'S-T-04',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.1',
      title: 'Színes golyók a zacskóban',
      difficulty: 1,
      scenario: 'Egy átlátszatlan zacskóban **5 piros** és **3 kék** golyó van. Más színű golyó nincs benne.',
      question: 'Milyen esemény az, hogy csukott szemmel **zöld** golyót húzunk ki a zacskóból?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Piros golyó',
            count: '🔴🔴🔴🔴🔴',
            unit: '5 db',
            color: '#fee2e2'
          },
          {
            label: 'Kék golyó',
            count: '🔵🔵🔵',
            unit: '3 db',
            color: '#dbeafe'
          }
        ]
      },
      options: ['Biztos', 'Lehetetlen', 'Lehetséges, de nem biztos', 'Nagyon valószínű'],
      answer: 'Lehetetlen',
      keywords: ['valószínűség', 'lehetetlen esemény', 'golyóhúzás'],
      solution: `A zacskóban egyetlen zöld golyó sincs, csak piros és kék.

Ezért zöld golyót húzni **lehetetlen**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '1.2',
      title: 'Biztos, lehetetlen, lehetséges',
      difficulty: 2,
      scenario: 'Egy zsákban **5 piros** és **3 kék** golyó van. Behunyt szemmel húzunk egyet.',
      question: 'Melyik állítás **IGAZ**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Piros',
            count: 5,
            unit: 'db',
            color: '#ef4444'
          },
          {
            label: 'Kék',
            count: 3,
            unit: 'db',
            color: '#2563eb'
          }
        ]
      },
      options: [
        'Biztos, hogy piros golyót húzunk.',
        'Lehetetlen kék golyót húzni.',
        'Lehetséges, hogy piros vagy kék golyót húzunk.',
        'Biztos, hogy zöld golyót húzunk.'
      ],
      answer: 'Lehetséges, hogy piros vagy kék golyót húzunk.',
      keywords: ['biztos', 'lehetetlen', 'lehetséges', 'valószínűség'],
      solution: `**Események vizsgálata:**

- A zsákban van piros **és** kék is, így mindkettő húzása **lehetséges**, de egyik sem **biztos**.
- Zöld golyó nincs a zsákban → zöld húzása **lehetetlen**.

**A helyes válasz:** *Lehetséges, hogy piros vagy kék golyót húzunk.*`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.4',
      title: 'Színes golyók — komplementer valószínűség',
      difficulty: 2,
      scenario: 'Egy átlátszatlan dobozban azonos méretű színes golyók vannak az ábra szerinti darabszámban. Vaktában kihúzunk egy golyót.',
      question: 'Mennyi a valószínűsége annak, hogy **nem kék** golyót húzunk?',
      visual: {
        type: 'pictogram',
        items: [
          {
            count: 5,
            label: 'Piros',
            unit: 'db',
            color: '#fee2e2'
          },
          {
            count: 7,
            label: 'Kék',
            unit: 'db',
            color: '#dbeafe'
          },
          {
            count: 8,
            label: 'Zöld',
            unit: 'db',
            color: '#dcfce7'
          }
        ]
      },
      options: ['0,35', '0,4', '0,65', '0,75'],
      answer: '0,65',
      keywords: ['klasszikus valószínűség', 'kedvező esetek', 'komplementer esemény'],
      solution: `Összesen $5 + 7 + 8 = 20$ golyó van a dobozban.

A nem kék golyók (piros vagy zöld) száma: $5 + 8 = 13$.

$$P(\\text{nem kék}) = \\frac{13}{20} = \\frac{65}{100} = \\mathbf{0{,}65}.$$

*A 0,35 éppen a kék golyó húzásának valószínűsége ($7/20$).*`
    }
  }
};
