export default {
  id: 'A-K-13',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.1',
      title: 'A szabályos kereszt tengelyei',
      difficulty: 4,
      scenario: 'A négyzethálón látható kereszt 5 egyforma kis négyzetből áll.',
      question: 'Hány **szimmetriatengelye** van ennek a keresztnek?',
      visual: {
        type: 'figure',
        width: 5,
        height: 5,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 1],
              [3, 1],
              [3, 2],
              [4, 2],
              [4, 3],
              [3, 3],
              [3, 4],
              [2, 4],
              [2, 3],
              [1, 3],
              [1, 2],
              [2, 2]
            ],
            fill: '#bfdbfe',
            stroke: '#1e40af'
          }
        ]
      },
      options: ['1', '2', '4', '8'],
      answer: '4',
      keywords: ['szimmetriatengely', 'tengelyes szimmetria', 'sokszög'],
      solution: `Keressük meg az összes olyan egyenest, amely mentén félbehajtva a kereszt két fele pontosan fedi egymást!

1. **1 függőleges** tengely (pontosan középen)
2. **1 vízszintes** tengely (pontosan középen)
3. **2 átlós** tengely (a középső négyzet két átlója mentén)

Összesen **4** szimmetriatengelye van.

*Vigyázz: sokan csak a függőleges és a vízszintes tengelyt veszik észre, pedig a két átló is tükörtengely!*`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.3',
      title: 'Szimmetriatengelyek összetett alakzatnál',
      difficulty: 6,
      scenario: 'Egy alakzat **négyzet**, amelynek minden oldalára **szabályos háromszöget** ragasztunk kívülre (csillag-forma).',
      question: 'Hány **szimmetriatengelye** van ennek az alakzatnak?',
      visual: {
        type: 'formula',
        text: 'négyzet + 4 szabályos háromszög (kifelé)'
      },
      options: ['2', '4', '8', '12'],
      answer: '4',
      keywords: ['szimmetria', 'összetett alakzat'],
      solution: 'A négyzetnek **4** szimmetriatengelye van (2 oldalfelező + 2 átló). A szimmetriát a kifelé ragasztott egybevágó háromszögek **megőrzik**, ezért az összetett alakzatnak is **4** tengelye marad.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '3.5',
      title: 'Logótervek szimmetriája',
      difficulty: 5,
      scenario: 'Egy grafikus négy különböző síkidomból tervez logót: **szabályos ötszög**, **rombusz** (nem négyzet), **téglalap** (nem négyzet) és **egyenlő szárú trapéz** (nem téglalap). A szimmetriájukról négy állítás hangzik el.',
      question: 'Melyik állítás **IGAZ**?',
      visual: {
        type: 'figure',
        width: 12,
        height: 3.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.5, 2.7],
              [2.45, 2],
              [2.1, 0.9],
              [0.9, 0.9],
              [0.55, 2]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [1.5, 0.35],
            text: 'szab. ötszög',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [4.5, 2.7],
              [5.4, 1.8],
              [4.5, 0.9],
              [3.6, 1.8]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'text',
            at: [4.5, 0.35],
            text: 'rombusz',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [6.5, 1],
              [8.5, 1],
              [8.5, 2.6],
              [6.5, 2.6]
            ],
            fill: '#fef3c7',
            stroke: '#b45309'
          },
          {
            kind: 'text',
            at: [7.5, 0.35],
            text: 'téglalap',
            size: 11
          },
          {
            kind: 'polygon',
            points: [
              [9.4, 1],
              [11.6, 1],
              [11.1, 2.6],
              [9.9, 2.6]
            ],
            fill: '#fce7f3',
            stroke: '#9d174d'
          },
          {
            kind: 'text',
            at: [10.5, 0.35],
            text: 'egyenlő sz. trapéz',
            size: 11
          }
        ]
      },
      options: [
        'A szabályos ötszög középpontosan szimmetrikus.',
        'A téglalapnak és a rombusznak is pontosan 2 szimmetriatengelye van, és mindkettő középpontosan szimmetrikus.',
        'Az egyenlő szárú trapéz középpontosan szimmetrikus, de nincs szimmetriatengelye.',
        'Mind a négy síkidom középpontosan szimmetrikus.'
      ],
      answer: 'A téglalapnak és a rombusznak is pontosan 2 szimmetriatengelye van, és mindkettő középpontosan szimmetrikus.',
      keywords: ['tengelyes szimmetria', 'középpontos szimmetria', 'állítások értékelése'],
      solution: `Vizsgáljuk meg sorban a négy alakzatot:
- **Szabályos ötszög:** 5 szimmetriatengelye van, de **nem** középpontosan szimmetrikus (páratlan oldalszámú szabályos sokszög 180°-os elforgatáskor nem fed önmagára).
- **Rombusz (nem négyzet):** **2** szimmetriatengely (a két átló) és középpontosan szimmetrikus.
- **Téglalap (nem négyzet):** **2** szimmetriatengely (a két oldalfelező merőleges) és középpontosan szimmetrikus.
- **Egyenlő szárú trapéz (nem téglalap):** **1** szimmetriatengelye van, de **nem** középpontosan szimmetrikus.

Ezért kizárólag a második állítás **igaz**.`
    }
  }
};
