export default {
  id: 'S-K-05',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Golyók hozzáadása a zacskóhoz',
      difficulty: 4,
      scenario: 'Egy nem átlátszó zacskóban 3 piros és 7 kék golyó van. Marci csak piros golyókat tehet még bele, hogy csukott szemmel **nagyobb legyen az esélye a piros** golyó kihúzására, mint a kékére.',
      question: '**Legalább hány** piros golyót kell még a zacskóba tennie?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Piros golyó',
            count: 3,
            unit: 'db',
            color: '#fee2e2'
          },
          {
            label: 'Kék golyó',
            count: 7,
            unit: 'db',
            color: '#dbeafe'
          }
        ]
      },
      options: ['4 golyót', '5 golyót', '7 golyót', '8 golyót'],
      answer: '5 golyót',
      keywords: ['valószínűség', 'esély', 'összehasonlítás'],
      solution: `Akkor nagyobb a piros kihúzásának esélye, ha **több** piros golyó van a zacskóban, mint kék.

Mivel 7 kék golyó van, legalább **8 piros** golyóra van szükség.
Már van benne 3 piros, ezért még ennyit kell beletenni:
8 − 3 = **5 golyót**.

*Vigyázz: ha csak 4 pirosat teszel hozzá, akkor 7 piros és 7 kék lesz — ilyenkor egyenlő az esély, nem nagyobb!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két golyóhúzás — kombinált valószínűség',
      difficulty: 6,
      scenario: 'Egy dobozban **2 piros** és **3 zöld** golyó van. **Kettőt húzunk egymás után** visszatevés nélkül. Nézd meg a fadiagramot a lehetséges kimenetelekről!',
      question: 'Mennyi a valószínűsége, hogy **mindkét** golyó **piros**?',
      visual: {
        type: 'treeDiagram',
        root: '2 húzás',
        levels: [
          {
            label: '1. húzás',
            branches: ['piros', 'zöld']
          },
          {
            label: '2. húzás',
            branches: ['piros', 'zöld']
          }
        ]
      },
      options: ['$\\tfrac{1}{25}$', '$\\tfrac{1}{10}$', '$\\tfrac{2}{15}$', '$\\tfrac{4}{25}$'],
      answer: '$\\tfrac{1}{10}$',
      keywords: ['valószínűség', 'visszatevés nélkül', 'fadiagram'],
      solution: `**Visszatevés nélküli húzás:**

Első húzás piros: összesen 5 golyóból 2 piros.

$$P_1 = \\dfrac{2}{5}$$

Maradt 1 piros és 3 zöld, összesen 4 golyó. Második piros:

$$P_2 = \\dfrac{1}{4}$$

A két húzás együtt (szorzás, mert **ÉS**):

$$P(\\text{piros, piros}) = \\dfrac{2}{5} \\cdot \\dfrac{1}{4} = \\dfrac{2}{20} = \\dfrac{1}{10}$$

**A helyes válasz: $\\tfrac{1}{10}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két golyó visszatevés nélkül',
      difficulty: 6,
      scenario: 'Egy átlátszatlan dobozban **4 kék**, **2 piros** és **2 zöld** egyforma golyó van. Csukott szemmel, **visszatevés nélkül** egymás után két golyót húzunk ki.',
      question: 'Mennyi a valószínűsége annak, hogy a két kihúzott golyó **különböző színű**?',
      options: ['2/7', '5/8', '5/7', '3/4'],
      answer: '5/7',
      keywords: ['valószínűség', 'visszatevés nélküli húzás', 'komplementer esemény'],
      solution: `Összesen $4 + 2 + 2 = 8$ golyó van, így visszatevés nélkül $8 \\cdot 7 = 56$ egyenlő esélyű rendezett pár húzható.

Számoljuk ki először a **komplementer esemény** (azonos színűek) kedvező eseteit:
- Kék–kék: $4 \\cdot 3 = 12$
- Piros–piros: $2 \\cdot 1 = 2$
- Zöld–zöld: $2 \\cdot 1 = 2$

Azonos színű pár összesen $12 + 2 + 2 = 16$ van, tehát:
$$P(\\text{azonos}) = \\frac{16}{56} = \\frac{2}{7}$$

Így a különböző színűek valószínűsége:
$$P(\\text{különböző}) = 1 - \\frac{2}{7} = \\mathbf{\\frac{5}{7}}$$

*A 2/7 az azonos színűek valószínűsége; az 5/8 akkor jönne ki, ha visszatevéssel számolnánk ($1 - \\frac{16+4+4}{64} = \\frac{40}{64} = \\frac{5}{8}$).*`
    }
  }
};
