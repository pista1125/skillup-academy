export default {
  id: 'A-K-26',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.1',
      title: 'Kereszt alakú medál szimmetriatengelyei',
      difficulty: 5,
      scenario: 'Egy szimmetrikus kereszt alakú medált rajzoltunk a négyzethálóra. Szimmetriatengely az az egyenes, amely mentén félbehajtva a két rész pontosan fedi egymást.',
      question: 'Hány **szimmetriatengelye** van ennek az alakzatnak?',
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
            fill: '#fecaca',
            stroke: '#991b1b'
          }
        ]
      },
      options: ['1', '2', '4', '8'],
      answer: '4',
      keywords: ['szimmetria', 'szimmetriatengely', 'tükrözés'],
      solution: `Keressük meg az összes olyan egyenest, amely mentén a kereszt két egyforma félre hajtható!

- **1 függőleges** tengely (középen, fentről lefelé)
- **1 vízszintes** tengely (középen, balról jobbra)
- **2 átlós** tengely (a bal alsó saroktól a jobb felsőig, és a bal felsőtől a jobb alsóig)

Összesen 1 + 1 + 2 = **4 szimmetriatengelye** van.

*Vigyázz: sokan csak a függőleges és a vízszintes tengelyt számolják meg (2), és megfeledkeznek a két átlós hajtásvonalról!*`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.2',
      title: 'Forgásszimmetria',
      difficulty: 6,
      scenario: 'Egy **szabályos ötágú csillag** középpontja körül forgatva mikor kerül először önmagára (0°-tól különböző szög)?',
      question: 'Mekkora a legkisebb szög, amivel forgatva önmagára kerül?',
      visual: {
        type: 'formula',
        text: 'szabályos 5-ágú csillag'
      },
      options: ['36°', '60°', '72°', '90°'],
      answer: '72°',
      keywords: ['forgásszimmetria'],
      solution: '5-ágú → $\\dfrac{360°}{5} = \\mathbf{72°}$.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '3.5',
      title: 'Forgásszimmetrikus csempeminta',
      difficulty: 5,
      scenario: 'Egy múzeum padlójára szabályos 12-szög alakú díszcsempét terveznek. A csempe peremén minden **harmadik** csúcsot sötétkékre festenek (összesen 4 csúcsot, egymástól egyenlő távolságra), a közepébe pedig egy szabályos **6-ágú** csillagot rajzolnak.',
      question: 'Melyik állítás **igaz** a kész díszcsempe forgásszimmetriájára?',
      visual: {
        type: 'figure',
        width: 8,
        height: 8,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [7, 4],
              [6.6, 5.5],
              [5.5, 6.6],
              [4, 7],
              [2.5, 6.6],
              [1.4, 5.5],
              [1, 4],
              [1.4, 2.5],
              [2.5, 1.4],
              [4, 1],
              [5.5, 1.4],
              [6.6, 2.5]
            ],
            fill: '#f8fafc',
            stroke: '#334155'
          },
          {
            kind: 'line',
            from: [4, 2],
            to: [4, 6],
            color: '#d97706',
            width: 2.2
          },
          {
            kind: 'line',
            from: [2.27, 3],
            to: [5.73, 5],
            color: '#d97706',
            width: 2.2
          },
          {
            kind: 'line',
            from: [2.27, 5],
            to: [5.73, 3],
            color: '#d97706',
            width: 2.2
          },
          {
            kind: 'point',
            at: [7, 4],
            color: '#1d4ed8'
          },
          {
            kind: 'point',
            at: [4, 7],
            color: '#1d4ed8'
          },
          {
            kind: 'point',
            at: [1, 4],
            color: '#1d4ed8'
          },
          {
            kind: 'point',
            at: [4, 1],
            color: '#1d4ed8'
          },
          {
            kind: 'text',
            at: [4, 0.3],
            text: '4 kék csúcs + 6-ágú csillag',
            size: 12,
            color: '#475569'
          }
        ]
      },
      options: [
        'A legkisebb (0°-nál nagyobb) forgatási szög 180°, amellyel önmagába vihető.',
        'A legkisebb (0°-nál nagyobb) forgatási szög 30°, mert mindkét részlet a 12-szögön alapul.',
        'A legkisebb (0°-nál nagyobb) forgatási szög 60°, mert a csillag 6-ágú.',
        'A mintának egyáltalán nincs 360°-nál kisebb forgásszimmetriája.'
      ],
      answer: 'A legkisebb (0°-nál nagyobb) forgatási szög 180°, amellyel önmagába vihető.',
      keywords: ['forgásszimmetria', 'lkkt', 'állítások értékelése'],
      solution: `Vizsgáljuk külön-külön a két részlet legkisebb forgásszimmetria-szögét:

- A **4 festett csúcs** $360^\\circ : 4 = 90^\\circ$-onként kerül önmagára ($90^\\circ, 180^\\circ, 270^\\circ, 360^\\circ$).
- A **6-ágú csillag** $360^\\circ : 6 = 60^\\circ$-onként kerül önmagára ($60^\\circ, 120^\\circ, 180^\\circ, 240^\\circ, 300^\\circ, 360^\\circ$).

A teljes csempe akkor kerül pontosan önmagára, ha **mindkét** részlet egyszerre fedi önmagát: ez a két szög legkisebb közös többszöröse, $\\text{lkkt}(90^\\circ;\\ 60^\\circ) = \\mathbf{180^\\circ}$.

*$30^\\circ$-nál és $60^\\circ$-nál a kék csúcsok nem kerülnek kék csúcsokra; $90^\\circ$-nál pedig a 6-ágú csillag nem fedi önmagát.*`
    }
  }
};
