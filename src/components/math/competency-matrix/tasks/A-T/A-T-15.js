export default {
  id: 'A-T-15',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Tükörkép a vízszintes tükörben',
      difficulty: 3,
      scenario: 'Az A ábrán látható **L** betűt egy alatta fekvő, **vízszintes** tükörben nézzük (mintha a víz felszínén tükröződne).',
      question: 'Melyik ábra mutatja az **L** betű tükörképét a vízszintes tükörben?',
      visual: {
        type: 'mirrorChoice',
        letter: 'L',
        axis: 'horizontal'
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'B',
      keywords: ['tengelyes tükrözés', 'vízszintes tengely', 'tükörkép'],
      solution: `A vízszintes tükörben a felső és az alsó rész cserél helyet, a bal és a jobb oldal viszont ugyanazon az oldalon marad.

Az **L** betű talpa így felülre kerül és továbbra is jobbra mutat: ez a **B** ábra.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '1.3',
      title: 'Betű — vízszintes tengelyes tükörkép',
      difficulty: 2,
      scenario: 'Egy betűkártyát **vízszintes tengelyre** tükrözünk.',
      question: 'Melyik betű tükörképe **önmaga** vízszintes tükrözésnél?',
      visual: {
        type: 'mirrorChoice',
        letter: 'B',
        axis: 'horizontal',
        options: ['A', 'B', 'E', 'F']
      },
      options: ['A', 'B', 'E', 'F'],
      answer: 'B',
      keywords: ['tengelyes tükrözés', 'szimmetria'],
      solution: `**Vízszintes tengelyre** tükrözésnél fent-lent cserélődik.

A **B** betűnek van vízszintes szimmetriatengelye, ezért tükörképe önmaga. Az **E** is, de a szokásos írásmódban a **B** a legáltalánosabban elfogadott.

A helyes válasz: **B**.`
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '1.2',
      title: 'Középpontosan szimmetrikus betű',
      difficulty: 2,
      scenario: 'Az ábrán négy nagy nyomtatott betű látható: **A, H, Z, M**.',
      question: 'Melyik betű **középpontosan szimmetrikus**, de **nincs** szimmetriatengelye?',
      visual: {
        type: 'figure',
        width: 10,
        height: 3,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.5, 0.5],
              [2.3, 0.5],
              [2.3, 2.5],
              [0.5, 2.5]
            ],
            fill: '#ffffff',
            stroke: '#cbd5e1'
          },
          {
            kind: 'text',
            at: [1.4, 1.5],
            text: 'A',
            size: 28,
            color: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [2.9, 0.5],
              [4.7, 0.5],
              [4.7, 2.5],
              [2.9, 2.5]
            ],
            fill: '#ffffff',
            stroke: '#cbd5e1'
          },
          {
            kind: 'text',
            at: [3.8, 1.5],
            text: 'H',
            size: 28,
            color: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [5.3, 0.5],
              [7.1, 0.5],
              [7.1, 2.5],
              [5.3, 2.5]
            ],
            fill: '#ffffff',
            stroke: '#cbd5e1'
          },
          {
            kind: 'text',
            at: [6.2, 1.5],
            text: 'Z',
            size: 28,
            color: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [7.7, 0.5],
              [9.5, 0.5],
              [9.5, 2.5],
              [7.7, 2.5]
            ],
            fill: '#ffffff',
            stroke: '#cbd5e1'
          },
          {
            kind: 'text',
            at: [8.6, 1.5],
            text: 'M',
            size: 28,
            color: '#1e40af'
          }
        ]
      },
      options: ['A', 'H', 'Z', 'M'],
      answer: 'Z',
      keywords: ['középpontos szimmetria', 'tengelyes szimmetria'],
      solution: `Vizsgáljuk meg mind a négy betűt:
- **A** és **M**: van függőleges szimmetriatengelyük, de 180°-kal elforgatva megváltoznak (nem középpontosan szimmetrikusak).
- **H**: középpontosan is szimmetrikus, **és** két szimmetriatengelye is van.
- **Z**: 180°-kal elforgatva önmagát adja (középpontosan szimmetrikus), de **nincs** szimmetriatengelye.

A helyes válasz: **Z**.`
    }
  }
};
