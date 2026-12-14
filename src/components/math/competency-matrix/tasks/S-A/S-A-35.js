export default {
  id: 'S-A-35',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.2',
      title: 'Színes pörgettyű',
      difficulty: 3,
      scenario: 'A képen látható pörgettyű 8 egyenlő cikkelyre van osztva (K = kék, P = piros, Z = zöld, S = sárga). Megpörgetjük a nyilat.',
      question: 'Melyiknek **nagyobb az esélye**: annak, hogy kék mezőn áll meg, vagy annak, hogy **nem kék** mezőn?',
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
            fill: '#3b82f6',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 45,
            end: 90,
            fill: '#ef4444',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 90,
            end: 135,
            fill: '#22c55e',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 135,
            end: 180,
            fill: '#3b82f6',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 180,
            end: 225,
            fill: '#facc15',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 225,
            end: 270,
            fill: '#ef4444',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 270,
            end: 315,
            fill: '#3b82f6',
            stroke: '#1e293b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.3,
            start: 315,
            end: 360,
            fill: '#22c55e',
            stroke: '#1e293b'
          },
          {
            kind: 'text',
            at: [4.43, 3.59],
            text: 'K',
            size: 14
          },
          {
            kind: 'text',
            at: [3.59, 4.43],
            text: 'P',
            size: 14
          },
          {
            kind: 'text',
            at: [2.41, 4.43],
            text: 'Z',
            size: 14
          },
          {
            kind: 'text',
            at: [1.57, 3.59],
            text: 'K',
            size: 14
          },
          {
            kind: 'text',
            at: [1.57, 2.41],
            text: 'S',
            size: 14
          },
          {
            kind: 'text',
            at: [2.41, 1.57],
            text: 'P',
            size: 14
          },
          {
            kind: 'text',
            at: [3.59, 1.57],
            text: 'K',
            size: 14
          },
          {
            kind: 'text',
            at: [4.43, 2.41],
            text: 'Z',
            size: 14
          },
          {
            kind: 'line',
            from: [3, 3],
            to: [3.85, 3.85],
            color: '#0f172a',
            arrow: true,
            width: 3
          },
          {
            kind: 'point',
            at: [3, 3],
            color: '#0f172a'
          }
        ]
      },
      options: [
        'A kéknek nagyobb (3 cikkely)',
        'A nem kéknek nagyobb (5 cikkely)',
        'A nem kéknek nagyobb (4 cikkely)',
        'Egyenlő az esélyük (4-4 cikkely)'
      ],
      answer: 'A nem kéknek nagyobb (5 cikkely)',
      keywords: ['pörgettyű', 'esély', 'ellentétes esemény'],
      solution: `Számoljuk meg a cikkelyeket az ábrán!

- Kék (K) cikkely: **3 db**.
- Nem kék cikkely: 8 − 3 = **5 db** (2 piros, 2 zöld és 1 sárga).

Mivel 5 > 3, **a nem kéknek nagyobb (5 cikkely)** az esélye.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Komplementer esemény',
      difficulty: 4,
      scenario: 'Egy zsákban **3 zöld** és **7 sárga** golyó van. Egyet húzunk.',
      question: 'Mennyi a valószínűsége, hogy **nem zöldet** húzunk?',
      options: ['$\\tfrac{3}{10}$', '$\\tfrac{1}{2}$', '$\\tfrac{7}{10}$', '$\\tfrac{4}{5}$'],
      answer: '$\\tfrac{7}{10}$',
      keywords: ['komplementer', 'valószínűség'],
      solution: `$P(\\text{nem zöld}) = \\dfrac{7}{10}$, mert 7 sárga a 10-ből.

Vagy komplementerrel: $1 - \\dfrac{3}{10} = \\dfrac{7}{10}$.

**A helyes válasz: $\\tfrac{7}{10}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Zenei ízlés — komplementer esemény',
      difficulty: 3,
      scenario: 'Egy 200 fős iskolai felmérésben minden diák pontosan egy kedvenc zenei műfajt jelölt meg. Az eredményeket a kördiagram mutatja. Véletlenszerűen kiválasztunk egy tanulót a megkérdezettek közül.',
      question: 'Mi a valószínűsége, hogy a kiválasztott tanuló NEM a popzenét és NEM a klasszikus zenét jelölte meg?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Pop',
            value: 80,
            color: '#2563eb'
          },
          {
            label: 'Rock',
            value: 50,
            color: '#ef4444'
          },
          {
            label: 'Hip-hop',
            value: 40,
            color: '#f59e0b'
          },
          {
            label: 'Klasszikus',
            value: 30,
            color: '#16a34a'
          }
        ]
      },
      options: ['0,45', '0,55', '0,60', '0,85'],
      answer: '0,45',
      keywords: ['valószínűség', 'komplementer esemény', 'kördiagram'],
      solution: `A kördiagramról leolvasható, hogy a pop aránya $40\\%$, a klasszikus zenéé $15\\%$.

A kettő együtt: $40\\% + 15\\% = 55\\% = 0{,}55$.

A komplementer esemény (sem pop, sem klasszikus, vagyis rock vagy hip-hop) valószínűsége:

$$P = 1 - 0{,}55 = \\mathbf{0{,}45}$$

*A 0,55 magának a kizárt eseménynek a valószínűsége, nem a komplementeréé.*`
    }
  }
};
