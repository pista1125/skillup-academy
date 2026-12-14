export default {
  id: 'S-T-07',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.2',
      title: 'Gombok a dobozban',
      difficulty: 1,
      scenario: 'Egy dobozban csak **6 kék** és **4 sárga** gomb van. Csukott szemmel kiveszünk belőle egyet.',
      question: 'Melyik esemény **biztos**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Kék gomb',
            count: '🔵🔵🔵🔵🔵🔵',
            unit: '6 db',
            color: '#dbeafe'
          },
          {
            label: 'Sárga gomb',
            count: '🟡🟡🟡🟡',
            unit: '4 db',
            color: '#fef9c3'
          }
        ]
      },
      options: [
        'Kék gombot húzunk.',
        'Sárga gombot húzunk.',
        'Kék vagy sárga gombot húzunk.',
        'Zöld gombot húzunk.'
      ],
      answer: 'Kék vagy sárga gombot húzunk.',
      keywords: ['valószínűség', 'biztos esemény'],
      solution: 'Mivel a dobozban kizárólag kék és sárga gombok vannak, bármelyiket húzzuk is ki, **biztosan** kék vagy sárga lesz.'
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '1.2',
      title: 'Érmefeldobás — biztos esemény',
      difficulty: 1,
      scenario: 'Egy szabályos érmét feldobunk. Két lehetséges kimenetele van: **fej** vagy **írás**.',
      question: 'Melyik állítás **IGAZ** az érmedobásra?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Fej',
            count: 1,
            unit: 'oldal',
            color: '#f59e0b'
          },
          {
            label: 'Írás',
            count: 1,
            unit: 'oldal',
            color: '#6b7280'
          }
        ]
      },
      options: [
        'Biztos, hogy fej lesz.',
        'Lehetetlen írást dobni.',
        'Biztos, hogy fej vagy írás lesz.',
        'Biztos, hogy a 6-os oldala jön ki.'
      ],
      answer: 'Biztos, hogy fej vagy írás lesz.',
      keywords: ['biztos esemény', 'valószínűség'],
      solution: `**Események vizsgálata:**

Egy érmének **csak két** kimenetele van: fej vagy írás, így mindenképp egyik vagy másik jön ki → ez **biztos** esemény.

- „Biztos, hogy fej lesz" → **HAMIS**, csak *lehetséges*.
- „Lehetetlen írást dobni" → **HAMIS**, *lehetséges*.
- „6-os oldala jön ki" → **HAMIS**, érmének nincs 6-os oldala.

**A helyes válasz:** *Biztos, hogy fej vagy írás lesz.*`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.4',
      title: 'Két pénzérme feldobása',
      difficulty: 2,
      scenario: 'Két szabályos pénzérmét egyszerre dobunk fel. Az összes lehetséges kimenetelt a fadiagram szemlélteti (F = fej, Í = írás).',
      question: 'Mennyi a valószínűsége annak, hogy **legalább egy fej** lesz a két dobás között?',
      visual: {
        type: 'treeDiagram',
        root: 'Dobás',
        levels: [
          {
            label: '1. érme',
            branches: ['F', 'Í']
          },
          {
            label: '2. érme',
            branches: ['F', 'Í']
          }
        ]
      },
      options: ['0,25', '0,5', '0,75', '1'],
      answer: '0,75',
      keywords: ['valószínűség', 'fadiagram', 'legalább egy'],
      solution: `A 4 egyenlő esélyű kimenetel: $\\text{FF},\\ \\text{FÍ},\\ \\text{ÍF},\\ \\text{ÍÍ}$.

Legalább egy fej szerepel $3$ esetben ($\\text{FF},\\ \\text{FÍ},\\ \\text{ÍF}$).

$$P = \\frac{3}{4} = \\mathbf{0{,}75}.$$

*A 0,5 a „pontosan egy fej” esemény valószínűsége lenne, a 0,25 pedig a „két fej” eseté.*`
    }
  }
};
