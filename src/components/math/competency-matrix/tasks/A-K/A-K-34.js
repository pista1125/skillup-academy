export default {
  id: 'A-K-34',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.5',
      title: 'Melyik állítás igaz a szimmetriára?',
      difficulty: 5,
      scenario: 'Zsófi és Bence egy **négyzetről** és egy **hosszúkás téglalapról** vitatkoznak. Mindkettőt papírból vágták ki, és próbálják félbehajtani őket.',
      question: 'Melyik állítás **igaz**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 4,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.7],
              [3.6, 0.7],
              [3.6, 3.3],
              [1, 3.3]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af',
            label: 'négyzet'
          },
          {
            kind: 'polygon',
            points: [
              [5, 1.1],
              [9.2, 1.1],
              [9.2, 2.9],
              [5, 2.9]
            ],
            fill: '#dcfce7',
            stroke: '#166534',
            label: 'téglalap'
          }
        ]
      },
      options: [
        'A négyzetnek 4, a hosszúkás téglalapnak 2 szimmetriatengelye van.',
        'A négyzetnek és a hosszúkás téglalapnak is 4 szimmetriatengelye van.',
        'A hosszúkás téglalap átlója is szimmetriatengely.',
        'A négyzetnek csak 2 szimmetriatengelye van.'
      ],
      answer: 'A négyzetnek 4, a hosszúkás téglalapnak 2 szimmetriatengelye van.',
      keywords: ['szimmetriatengely', 'négyzet', 'téglalap', 'állítás'],
      solution: `- A **négyzet** félbehajtható függőlegesen, vízszintesen, és mindkét átlója mentén is → **4 szimmetriatengely**.
- A **hosszúkás téglalap** csak függőlegesen és vízszintesen hajtható pontosan félbe → **2 szimmetriatengely**. (Ha átlósan hajtod félbe, a két sarok kilóg, nem fedi egymást!)

Ezért az első állítás az igaz.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Téglalap vs négyzet — tengelyek',
      difficulty: 6,
      scenario: 'Egy **nem négyzet alakú téglalap** és egy **négyzet** szimmetriatengelyeit vizsgáljuk.',
      question: 'Hány tengellyel **több** van a négyzetnek?',
      visual: {
        type: 'comparison',
        a: 4,
        b: 4,
        unit: 'cm'
      },
      options: ['0', '1', '2', '4'],
      answer: '2',
      keywords: ['szimmetria'],
      solution: 'Téglalap: **2** tengely. Négyzet: **4** tengely (a 2 oldalfelező + 2 átló). Különbség: $4 - 2 = \\mathbf{2}$.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '3.5',
      title: 'Négyszögek szimmetriái',
      difficulty: 5,
      scenario: 'Öt különböző négyszöget vizsgálunk: **négyzet**, **nem négyzet téglalap**, **nem négyzet rombusz**, **általános paralelogramma**, valamint **nem téglalap húrtrapéz**.',
      question: 'Az öt alakzat közül hánynak van **pontosan 2** szimmetriatengelye, és hány **középpontosan szimmetrikus**?',
      visual: {
        type: 'table',
        caption: 'A vizsgált öt négyszög',
        headers: ['Alakzat', 'Oldalak / szögek jellemzője'],
        rows: [
          ['Négyzet', '4 egyenlő oldal, 4 derékszög'],
          ['Téglalap (nem négyzet)', 'szemközti oldalak egyenlők, 4 derékszög'],
          ['Rombusz (nem négyzet)', '4 egyenlő oldal, szögei nem 90°-osak'],
          ['Általános paralelogramma', 'szemközti oldalak párhuzamosak'],
          ['Húrtrapéz (nem téglalap)', 'egy pár párhuzamos oldal, egyenlő szárak']
        ]
      },
      options: [
        '2 alakzatnak van pontosan 2 tengelye, és 4 középpontosan szimmetrikus.',
        '3 alakzatnak van pontosan 2 tengelye, és 4 középpontosan szimmetrikus.',
        '2 alakzatnak van pontosan 2 tengelye, és 3 középpontosan szimmetrikus.',
        '3 alakzatnak van pontosan 2 tengelye, és 3 középpontosan szimmetrikus.'
      ],
      answer: '2 alakzatnak van pontosan 2 tengelye, és 4 középpontosan szimmetrikus.',
      keywords: ['tengelyes szimmetria', 'középpontos szimmetria', 'négyszögek'],
      solution: `Vizsgáljuk meg egyesével mind az öt négyszöget:

- **Négyzet:** 4 szimmetriatengely, középpontosan szimmetrikus ✓
- **Téglalap (nem négyzet):** **2** szimmetriatengely ✓, középpontosan szimmetrikus ✓
- **Rombusz (nem négyzet):** **2** szimmetriatengely ✓, középpontosan szimmetrikus ✓
- **Általános paralelogramma:** 0 szimmetriatengely, középpontosan szimmetrikus ✓
- **Húrtrapéz (nem téglalap):** 1 szimmetriatengely, nem középpontosan szimmetrikus.

Tehát **2** alakzatnak van pontosan 2 szimmetriatengelye, és **4** alakzat középpontosan szimmetrikus.

*Gyakori hiba azt hinni, hogy az általános paralelogramma (mivel nincs szimmetriatengelye) középpontosan sem szimmetrikus.*`
    }
  }
};
