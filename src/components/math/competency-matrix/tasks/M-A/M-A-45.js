export default {
  id: 'M-A-45',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '2.1',
      title: 'Torta szeletei',
      difficulty: 2,
      scenario: 'Egy kerek tortát **8 egyenlő szeletre** vágtak fel. Bence megette a torta **felét** (kék szeletek), Réka pedig még **1 szeletet** (narancssárga szelet).',
      question: 'A torta hány szelete maradt meg?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        grid: false,
        shapes: [
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 0,
            end: 45,
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 45,
            end: 90,
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 90,
            end: 135,
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 135,
            end: 180,
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 180,
            end: 225,
            fill: '#fdba74',
            stroke: '#9a3412'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 225,
            end: 270,
            fill: '#f8fafc',
            stroke: '#64748b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 270,
            end: 315,
            fill: '#f8fafc',
            stroke: '#64748b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 315,
            end: 360,
            fill: '#f8fafc',
            stroke: '#64748b'
          }
        ]
      },
      options: ['2 szelet', '3 szelet', '4 szelet', '5 szelet'],
      answer: '3 szelet',
      keywords: ['tört', 'fél', 'ábra leolvasása'],
      solution: `Számoljuk össze, hány szelet fogyott el:

- a 8 szelet fele: 8 : 2 = **4 szelet** (Bence)
- Réka még megevett **1 szeletet**, összesen 4 + 1 = **5 szelet** fogyott el
- megmaradt: 8 − 5 = **3 szelet**`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '2.2',
      title: 'Tört műveletek — süti osztás',
      difficulty: 4,
      scenario: 'Egy tortának Bence megette **1/4** részét, Réka **1/3** részét.',
      question: 'Mennyi **maradt** a tortából?',
      visual: {
        type: 'pieChart',
        caption: 'Torta részei',
        slices: [
          {
            label: 'Bence 1/4',
            value: 25
          },
          {
            label: 'Réka 1/3',
            value: 33.33
          },
          {
            label: 'Maradt',
            value: 41.67
          }
        ]
      },
      options: ['1/6', '5/12', '7/12', '2/3'],
      answer: '5/12',
      keywords: ['törtek', 'összeadás', 'kivonás'],
      solution: `Megevett: $\\tfrac{1}{4} + \\tfrac{1}{3} = \\tfrac{3}{12} + \\tfrac{4}{12} = \\tfrac{7}{12}$.

Maradt: $1 - \\tfrac{7}{12} = \\mathbf{\\tfrac{5}{12}}$.`
    },
    8: {
      contentSub: '1.1.4',
      thinkingSub: '2.4',
      title: 'Könyvolvasás — a maradék törtrésze',
      difficulty: 5,
      scenario: 'Eszter egy **240 oldalas** regényt olvas. Az első napon elolvasta a könyv $\\frac{1}{4}$ részét, a második napon pedig a **maradék** $\\frac{2}{5}$ részét.',
      question: 'Hány olvasatlan oldala maradt még Eszternek a második nap után?',
      visual: {
        type: 'table',
        caption: 'Olvasási napló (240 oldalas regény)',
        headers: ['Nap', 'Elolvasott mennyiség'],
        rows: [
          ['1. nap', 'a teljes könyv 1/4 része'],
          ['2. nap', 'a maradék 2/5 része']
        ]
      },
      options: ['72 oldal', '84 oldal', '108 oldal', '132 oldal'],
      answer: '108 oldal',
      keywords: ['törtek', 'törtrész', 'maradék'],
      solution: `**1. nap:** $240 \\cdot \\dfrac{1}{4} = 60$ oldal.
Maradék az 1. nap után: $240 - 60 = 180$ oldal.

**2. nap** (a maradék $\\frac{2}{5}$ része):
$$180 \\cdot \\dfrac{2}{5} = 72\\text{ oldal}$$

**Hátralévő oldalak száma:**
$$180 - 72 = \\mathbf{108}\\text{ oldal}$$

*A 84 oldal a leggyakoribb csapda: akkor adódik, ha a $\\frac{2}{5}$ részt is a teljes 240 oldalból számoljuk ($240 - 60 - 96 = 84$).*`
    }
  }
};
