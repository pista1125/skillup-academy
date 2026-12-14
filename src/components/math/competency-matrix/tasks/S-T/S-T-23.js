export default {
  id: 'S-T-23',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.2',
      title: 'Arany matrica a dobozban',
      difficulty: 3,
      scenario: 'Három dobozban matricák vannak, és **mindegyik dobozban pontosan 1 arany matrica** van, a többi kék. Csukott szemmel egyetlen matricát húzhatsz ki.',
      question: 'Melyik dobozból a **legnagyobb az esélye**, hogy elsőre az arany matricát húzod ki?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'A doboz',
            count: '10 db',
            unit: 'ebből 1 arany',
            color: '#fef3c7'
          },
          {
            label: 'B doboz',
            count: '50 db',
            unit: 'ebből 1 arany',
            color: '#e0f2fe'
          },
          {
            label: 'C doboz',
            count: '200 db',
            unit: 'ebből 1 arany',
            color: '#f1f5f9'
          }
        ]
      },
      options: [
        'Az A dobozból (10 matrica).',
        'A B dobozból (50 matrica).',
        'A C dobozból (200 matrica).',
        'Mindhárom dobozból ugyanakkora az esély.'
      ],
      answer: 'Az A dobozból (10 matrica).',
      keywords: ['valószínűség', 'esély', 'összehasonlítás'],
      solution: `Mindegyik dobozban csak 1 arany matrica van.

Minél kevesebb a többi matrica mellette, annál nagyobb az esély, hogy pont az aranyat húzzuk ki. Ezért **az A dobozból (10 matrica)** a legnagyobb az esély.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Fagylalt ízek eladása',
      difficulty: 2,
      scenario: 'Egy cukrászda egy nap alatt ennyi gombóc fagylaltot adott el ízenként.',
      question: 'Mennyivel fogyott **több** vaníliából, mint csokiból?',
      visual: {
        type: 'barChart',
        xLabel: 'Íz',
        yLabel: 'Eladott gombóc',
        yMin: 0,
        yMax: 50,
        bars: [
          {
            label: 'Vanília',
            value: 40,
            color: '#fef3c7'
          },
          {
            label: 'Csoki',
            value: 28,
            color: '#78350f'
          },
          {
            label: 'Eper',
            value: 32,
            color: '#ec4899'
          },
          {
            label: 'Pisztácia',
            value: 15,
            color: '#65a30d'
          }
        ]
      },
      options: ['8', '12', '15', '20'],
      answer: '12',
      keywords: ['oszlopdiagram', 'különbség'],
      solution: `**Különbség:**

$40 - 28 = \\mathbf{12}$ gombóc.

**A helyes válasz: 12.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Különböző számjegyekből álló kód',
      difficulty: 4,
      scenario: 'Az $1, 2, 3, 4$ számjegyek felhasználásával háromjegyű kerékpárzár-kódot készítünk úgy, hogy **minden számjegy legfeljebb egyszer** szerepelhet a kódban.',
      question: 'Hány különböző háromjegyű kód készíthető?',
      options: ['12', '24', '64', '81'],
      answer: '24',
      keywords: ['kombinatorika', 'ismétlés nélküli variáció', 'szorzási szabály'],
      solution: `A három helyi értékre egymás után választjuk ki a számjegyeket ismétlés nélkül:
- 1. helyre: $4$-féle számjegy,
- 2. helyre: a maradék $3$-féle számjegy,
- 3. helyre: a maradék $2$-féle számjegy.

$$4 \\cdot 3 \\cdot 2 = \\mathbf{24}.$$

*A 64 ($4^3$) akkor lenne helyes, ha a számjegyek ismétlődhetnének.*`
    }
  }
};
