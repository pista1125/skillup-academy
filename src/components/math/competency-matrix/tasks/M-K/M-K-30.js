export default {
  id: 'M-K-30',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '3.1',
      title: 'Két busz közös indulása',
      difficulty: 5,
      scenario: 'A végállomásról reggel **8:00-kor** egyszerre indul a 4-es és a 7-es busz. A 4-es busz **15 percenként**, a 7-es busz **20 percenként** jár.',
      question: 'Mikor indulnak el **harmadszor** egyszerre (a 8:00-as indulást is beleszámítva)?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '08:00',
            label: 'A 4-es és a 7-es busz egyszerre indul',
            color: '#2563eb',
            highlight: true
          },
          {
            t: '15 perc',
            label: 'A 4-es busz követési ideje',
            color: '#16a34a'
          },
          {
            t: '20 perc',
            label: 'A 7-es busz követési ideje',
            color: '#d97706'
          }
        ]
      },
      options: ['9:00-kor', '9:35-kor', '10:00-kor', '11:00-kor'],
      answer: '10:00-kor',
      keywords: ['közös többszörös', 'menetrend', 'időszámítás'],
      solution: `Keressük meg, hány perc múlva indulnak újra egyszerre:
- 4-es busz: 15, 30, 45, **60** perc múlva
- 7-es busz: 20, 40, **60** perc múlva

Tehát minden **60 percben** (1 óránként) egyszerre indulnak:
1. alkalom: 8:00
2. alkalom: 9:00
3. alkalom: **10:00**

*Vigyázz: a 8:00-as indulás már az 1. alkalom, ezért a 3. alkalom 10:00-kor van, nem 11:00-kor!*`
    },
    6: {
      contentSub: '1.1.2',
      thinkingSub: '3.1',
      title: 'Ismétlődő események — 5. alkalom',
      difficulty: 6,
      scenario: 'Egy busz minden **8 percben** indul, az első **18:00-kor**.',
      question: 'Hánykor indul a **5. busz**?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '18:00',
            label: '1. busz',
            color: '#2563eb'
          },
          {
            t: '18:08',
            label: '2. busz',
            color: '#2563eb'
          },
          {
            t: '…',
            label: '',
            color: '#cbd5e1'
          },
          {
            t: '?',
            label: '5. busz',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      options: ['18:24', '18:32', '18:40', '18:48'],
      answer: '18:32',
      keywords: ['időintervallum', 'sorozat'],
      solution: 'Az 1. busz után még 4 busz indul, mindegyik 8 perccel később: $4 \\cdot 8 = 32$ perc. Az 5. busz tehát **18:32**-kor indul.\n\n*Vigyázz: nem $5 \\cdot 8 = 40$ percet kell hozzáadni, mert az 1. busz már 18:00-kor elindult.*'
    },
    8: {
      contentSub: '1.3.1',
      thinkingSub: '3.1',
      title: 'Kilátótornyok — melyik oszlop hiányzik?',
      difficulty: 5,
      scenario: 'Négy híres kilátó- és adótorony magassága: **Sas-torony: 296 m**, **Duna-torony: 264 m**, **Kőszikla-torony: 252 m**, **Bérc-torony: 232 m**. Az alábbi oszlopdiagram ezen négy torony közül **hármat** ábrázol (nevek nélkül). A függőleges skála **200 m-től 300 m-ig** tart, egyenlő beosztásokkal.',
      question: 'Melyik toronyhoz tartozó oszlop HIÁNYZIK a diagramról?',
      visual: {
        type: 'figure',
        width: 11,
        height: 6.4,
        shapes: [
          {
            kind: 'line',
            from: [1.8, 1.8],
            to: [10.2, 1.8],
            color: '#cbd5e1',
            dashed: true,
            width: 1.2
          },
          {
            kind: 'line',
            from: [1.8, 2.8],
            to: [10.2, 2.8],
            color: '#cbd5e1',
            dashed: true,
            width: 1.2
          },
          {
            kind: 'line',
            from: [1.8, 3.8],
            to: [10.2, 3.8],
            color: '#cbd5e1',
            dashed: true,
            width: 1.2
          },
          {
            kind: 'line',
            from: [1.8, 4.8],
            to: [10.2, 4.8],
            color: '#cbd5e1',
            dashed: true,
            width: 1.2
          },
          {
            kind: 'line',
            from: [1.8, 5.8],
            to: [10.2, 5.8],
            color: '#cbd5e1',
            dashed: true,
            width: 1.2
          },
          {
            kind: 'line',
            from: [1.8, 0.8],
            to: [10.2, 0.8],
            color: '#334155',
            width: 2
          },
          {
            kind: 'line',
            from: [1.8, 0.8],
            to: [1.8, 6],
            color: '#334155',
            width: 2
          },
          {
            kind: 'text',
            at: [1, 0.8],
            text: '200 m',
            size: 12
          },
          {
            kind: 'text',
            at: [1, 5.8],
            text: '300 m',
            size: 12
          },
          {
            kind: 'polygon',
            points: [
              [2.7, 0.8],
              [4.3, 0.8],
              [4.3, 5.6],
              [2.7, 5.6]
            ],
            fill: '#3b82f6',
            stroke: '#1e3a8a'
          },
          {
            kind: 'polygon',
            points: [
              [5.2, 0.8],
              [6.8, 0.8],
              [6.8, 4],
              [5.2, 4]
            ],
            fill: '#3b82f6',
            stroke: '#1e3a8a'
          },
          {
            kind: 'polygon',
            points: [
              [7.7, 0.8],
              [9.3, 0.8],
              [9.3, 2.4],
              [7.7, 2.4]
            ],
            fill: '#3b82f6',
            stroke: '#1e3a8a'
          },
          {
            kind: 'text',
            at: [3.5, 0.4],
            text: '1.',
            size: 12
          },
          {
            kind: 'text',
            at: [6, 0.4],
            text: '2.',
            size: 12
          },
          {
            kind: 'text',
            at: [8.5, 0.4],
            text: '3.',
            size: 12
          }
        ]
      },
      options: ['Sas-torony', 'Duna-torony', 'Kőszikla-torony', 'Bérc-torony'],
      answer: 'Kőszikla-torony',
      keywords: ['skála', 'oszlopdiagram', 'csonkolt tengely'],
      solution: `A 200 m és 300 m közötti tartomány **5 egyenlő részre** van osztva, így egy rácsköz:
$$(300 - 200) : 5 = 20\\text{ m}.$$

A vízszintes rácsvonalak tehát alulról felfelé: $220$, $240$, $260$, $280$, $300\\text{ m}$.

Olvassuk le a három oszlopot:
1. oszlop: majdnem $300\\text{ m}$ → **Sas-torony** ($296\\text{ m}$).
2. oszlop: egyértelműen a $260\\text{ m}$-es vonal **fölött** van → **Duna-torony** ($264\\text{ m}$).
3. oszlop: $220$ és $240\\text{ m}$ között → **Bérc-torony** ($232\\text{ m}$).

A **Kőszikla-torony** ($252\\text{ m}$, amely a $260\\text{ m}$-es vonal alatt lenne) tehát **hiányzik**.`
    }
  }
};
