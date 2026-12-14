export default {
  id: 'S-A-43',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.2',
      title: 'Kétszeres érmedobás',
      difficulty: 3,
      scenario: 'Kétszer egymás után feldobunk egy pénzérmét. A fadiagram az összes lehetséges kimenetelt mutatja.',
      question: 'Hány olyan lehetséges eredmény van, amelyben **legalább egy Fej** szerepel?',
      visual: {
        type: 'treeDiagram',
        root: 'Dobás',
        levels: [
          {
            label: '1. dobás',
            branches: ['Fej', 'Írás']
          },
          {
            label: '2. dobás',
            branches: ['Fej', 'Írás']
          }
        ]
      },
      options: ['1 eredmény', '2 eredmény', '3 eredmény', '4 eredmény'],
      answer: '3 eredmény',
      keywords: ['fadiagram', 'érmedobás', 'összeszámlálás'],
      solution: `Olvassuk le a fadiagram mind a 4 ágát fentről lefelé:

1. Fej – Fej (van benne Fej ✓)
2. Fej – Írás (van benne Fej ✓)
3. Írás – Fej (van benne Fej ✓)
4. Írás – Írás (nincs benne Fej)

Tehát **3 eredmény** tartalmaz legalább egy Fejet.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Kétszeres érmefeldobás — két fej',
      difficulty: 4,
      scenario: 'Szabályos érmét **kétszer** feldobunk.',
      question: 'Mennyi a valószínűsége, hogy **mindkétszer fej** lesz?',
      visual: {
        type: 'treeDiagram',
        root: 'Érme',
        levels: [
          {
            label: '1. dobás',
            branches: ['F', 'Í']
          },
          {
            label: '2. dobás',
            branches: ['F', 'Í']
          }
        ]
      },
      options: ['$\\tfrac{1}{4}$', '$\\tfrac{1}{3}$', '$\\tfrac{1}{2}$', '$\\tfrac{2}{3}$'],
      answer: '$\\tfrac{1}{4}$',
      keywords: ['valószínűség', 'független események'],
      solution: `4 egyformán valószínű kimenet: FF, FÍ, ÍF, ÍÍ. **Kedvező: FF (1 darab).**

$$P = \\dfrac{1}{4}$$

**A helyes válasz: $\\tfrac{1}{4}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Három érmedobás — pontosan két fej',
      difficulty: 3,
      scenario: 'Egy szabályos pénzérmét háromszor egymás után feldobunk. A lehetséges kimeneteleket (F = fej, Í = írás) a fadiagram szemlélteti.',
      question: 'Mi a valószínűsége, hogy pontosan kétszer dobunk fejet?',
      visual: {
        type: 'treeDiagram',
        root: 'Start',
        levels: [
          {
            label: '1. dobás',
            branches: ['F', 'Í']
          },
          {
            label: '2. dobás',
            branches: ['F', 'Í']
          },
          {
            label: '3. dobás',
            branches: ['F', 'Í']
          }
        ]
      },
      options: ['1/8', '1/4', '3/8', '1/2'],
      answer: '3/8',
      keywords: ['fadiagram', 'valószínűség', 'érmedobás'],
      solution: `A fadiagramnak $2 \\cdot 2 \\cdot 2 = 8$ egyenlő esélyű végpontja (kimenetele) van.

A pontosan két fejet tartalmazó kimenetelek: **FFÍ**, **FÍF**, **ÍFF** — ez 3 kedvező eset.

$$P = \\mathbf{\\frac{3}{8}}$$

*Az 1/2 a „legalább két fej” valószínűsége (4/8, mert ott az FFF is beleszámít).*`
    }
  }
};
