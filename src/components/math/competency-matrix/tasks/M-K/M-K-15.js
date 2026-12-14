export default {
  id: 'M-K-15',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '3.5',
      title: 'Ki evett több pizzát?',
      difficulty: 5,
      scenario: 'Két egyforma méretű pizzát szeleteltek fel: a sajtosat **8**, a sonkásat **6** egyenlő szeletre. Eszter a sajtosból **4 szeletet**, Peti a sonkásból **3 szeletet**, Zsófi pedig a sajtosból **3 szeletet** evett.',
      question: 'Melyik állítás **igaz**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        shapes: [
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 0,
            end: 45,
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 45,
            end: 90,
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 90,
            end: 135,
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 135,
            end: 180,
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 180,
            end: 225,
            fill: '#ffffff',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 225,
            end: 270,
            fill: '#ffffff',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 270,
            end: 315,
            fill: '#ffffff',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [2.4, 2.7],
            r: 1.7,
            start: 315,
            end: 360,
            fill: '#ffffff',
            stroke: '#92400e'
          },
          {
            kind: 'text',
            at: [2.4, 0.5],
            text: 'Sajtos (8 szelet)',
            size: 12
          },
          {
            kind: 'sector',
            c: [7.6, 2.7],
            r: 1.7,
            start: 0,
            end: 60,
            fill: '#fecaca',
            stroke: '#991b1b'
          },
          {
            kind: 'sector',
            c: [7.6, 2.7],
            r: 1.7,
            start: 60,
            end: 120,
            fill: '#fecaca',
            stroke: '#991b1b'
          },
          {
            kind: 'sector',
            c: [7.6, 2.7],
            r: 1.7,
            start: 120,
            end: 180,
            fill: '#fecaca',
            stroke: '#991b1b'
          },
          {
            kind: 'sector',
            c: [7.6, 2.7],
            r: 1.7,
            start: 180,
            end: 240,
            fill: '#ffffff',
            stroke: '#991b1b'
          },
          {
            kind: 'sector',
            c: [7.6, 2.7],
            r: 1.7,
            start: 240,
            end: 300,
            fill: '#ffffff',
            stroke: '#991b1b'
          },
          {
            kind: 'sector',
            c: [7.6, 2.7],
            r: 1.7,
            start: 300,
            end: 360,
            fill: '#ffffff',
            stroke: '#991b1b'
          },
          {
            kind: 'text',
            at: [7.6, 0.5],
            text: 'Sonkás (6 szelet)',
            size: 12
          }
        ]
      },
      options: [
        'Eszter és Peti ugyanannyit evett.',
        'Eszter többet evett, mint Peti, mert 4 több mint 3.',
        'Peti többet evett, mint Eszter, mert a sonkás szeletei nagyobbak.',
        'Peti és Zsófi ugyanannyit evett.'
      ],
      answer: 'Eszter és Peti ugyanannyit evett.',
      keywords: ['tört', 'ekvivalencia', 'összehasonlítás'],
      solution: `Nézzük meg, az egész pizza mekkora részét ették meg!
- **Eszter:** 8 szeletből 4-et → pontosan **fél** pizzát.
- **Peti:** 6 szeletből 3-at → szintén pontosan **fél** pizzát.
- **Zsófi:** 8 szeletből 3-at → kevesebb, mint fél pizzát.

Tehát **Eszter és Peti ugyanannyit evett**.

*Vigyázz: nem elég csak a szeletek számát összehasonlítani, mert a két pizzát különböző méretű szeletekre vágták!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Két bolt — melyik olcsóbb?',
      difficulty: 7,
      scenario: 'Eredeti ár mindkét boltban 30 000 Ft. **A bolt:** 10% kedvezmény, aztán a maradékból még 8%. **B bolt:** egyszerű 15% kedvezmény.',
      question: 'Melyik bolt olcsóbb, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A bolt',
            formula: '30000 × 0.90 × 0.92',
            result: '24 840 Ft'
          },
          {
            label: 'B bolt',
            formula: '30000 × 0.85',
            result: '25 500 Ft'
          }
        ]
      },
      options: ['A bolt, 660 Ft', 'B bolt, 660 Ft', 'Ugyanannyi', 'A bolt, 1320 Ft'],
      answer: 'A bolt, 660 Ft',
      keywords: ['százalékszámítás', 'érvelés'],
      solution: '**A:** 24 840 Ft, **B:** 25 500 Ft. Különbség: 660 Ft. **A bolt** az olcsóbb.'
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '3.5',
      title: 'Pogácsák dobozolása maradékkal',
      difficulty: 7,
      scenario: `Egy pékségben több mint **100**, de kevesebb mint **250** pogácsát sütöttek. A csomagoláskor észrevették, hogy:
- **6-osával** dobozolva **5** pogácsa marad,
- **8-asával** dobozolva **7** pogácsa marad,
- **9-esével** dobozolva **8** pogácsa marad.`,
      question: 'Melyik állítás **igaz biztosan** a megsütött pogácsák számára?',
      visual: {
        type: 'table',
        caption: 'Csomagolási próbák (100 < n < 250)',
        headers: ['Dobozméret', '6 db', '8 db', '9 db'],
        rows: [
          ['Maradék', '5 db', '7 db', '8 db']
        ]
      },
      options: [
        'A pogácsák száma egyértelműen 143.',
        'Ha 12-esével dobozolnák, biztosan 11 pogácsa maradna.',
        'A pogácsák száma biztosan osztható 5-tel.',
        'Ha 4-esével dobozolnák, biztosan 1 pogácsa maradna.'
      ],
      answer: 'Ha 12-esével dobozolnák, biztosan 11 pogácsa maradna.',
      keywords: ['maradékos osztás', 'lkkt', 'állítás értékelése'],
      solution: `Minden esetben pontosan **1 pogácsa hiányzik** egy teljes dobozhoz! Vagyis $n + 1$ osztható $6$-tal, $8$-cal és $9$-cel is.

Határozzuk meg a legkisebb közös többszöröst:
$$\\text{lkkt}(6, 8, 9) = 72.$$

Így $n + 1$ a $72$ többszöröse lehet. A $100 < n < 250$ tartományban két megoldás van:
- $n + 1 = 144 \\implies n = 143$,
- $n + 1 = 216 \\implies n = 215$.

Vizsgáljuk az állításokat:
- A) Hamis, mert $215$ is lehetséges.
- **B) Igaz:** mivel $72$ osztható $12$-vel, $n + 1$ mindenképp osztható $12$-vel, így $n$ $12$-vel osztva mindig **11** maradékot ad ($143 = 12 \\cdot 11 + 11$, $215 = 12 \\cdot 17 + 11$).
- C) Hamis, mert $143$ nem osztható $5$-tel.
- D) Hamis, mert $n + 1$ osztható $4$-gyel, így $n$ $4$-gyel osztva **3** maradékot ad.

*Sok diák megáll az első megoldásnál (143), és tévesen egyértelműnek gondolja.*`
    }
  }
};
