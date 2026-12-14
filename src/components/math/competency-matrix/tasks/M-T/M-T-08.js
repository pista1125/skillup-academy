export default {
  id: 'M-T-08',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Születésnapi pizza',
      difficulty: 2,
      scenario: 'Egy kerek pizzát **8 egyenlő** szeletre vágtak. A képen a sárga szeletek maradtak még a tányéron.',
      question: 'A pizza mekkora része maradt meg?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        shapes: [
          {
            kind: 'circle',
            c: [3, 3],
            r: 2.4,
            fill: '#f8fafc',
            stroke: '#334155'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.4,
            start: 0,
            end: 45,
            fill: '#fbbf24',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.4,
            start: 45,
            end: 90,
            fill: '#fbbf24',
            stroke: '#92400e'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2.4,
            start: 90,
            end: 135,
            fill: '#fbbf24',
            stroke: '#92400e'
          },
          {
            kind: 'line',
            from: [0.6, 3],
            to: [5.4, 3],
            color: '#64748b'
          },
          {
            kind: 'line',
            from: [3, 0.6],
            to: [3, 5.4],
            color: '#64748b'
          },
          {
            kind: 'line',
            from: [1.3, 1.3],
            to: [4.7, 4.7],
            color: '#64748b'
          },
          {
            kind: 'line',
            from: [1.3, 4.7],
            to: [4.7, 1.3],
            color: '#64748b'
          }
        ]
      },
      options: ['két nyolcad', 'három nyolcad', 'öt nyolcad', 'három negyed'],
      answer: 'három nyolcad',
      keywords: ['tört', 'nyolcad', 'ábra'],
      solution: `Az egész pizza **8 egyenlő** szeletből áll, ebből **3 szelet** sárga.

Ez a pizza **három nyolcad** része.`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Tort felosztása',
      difficulty: 2,
      scenario: 'Egy születésnapi tortát **8 egyenlő** szeletre vágtunk. A vendégek **3 szeletet** megettek.',
      question: 'A torta **mekkora része** maradt meg (közönséges tört alakjában)?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: 'Összes',
            count: 8
          },
          {
            label: 'Megmaradt',
            count: 5
          }
        ]
      },
      options: ['$\\tfrac{3}{8}$', '$\\tfrac{5}{8}$', '$\\tfrac{3}{5}$', '$\\tfrac{5}{3}$'],
      answer: '$\\tfrac{5}{8}$',
      keywords: ['tört', 'rész-egész'],
      solution: `**Rész-egész gondolkodás:**

1. Az egész tortát $8$ szeletre osztottuk, ez a **nevező**.
2. Megmaradt: $8 - 3 = 5$ szelet, ez a **számláló**.
3. A megmaradt rész: $\\mathbf{\\tfrac{5}{8}}$.`
    },
    8: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Tört és százalék megfeleltetése',
      difficulty: 2,
      scenario: 'Egy iskolai sportnapon a résztvevők $\\frac{3}{8}$ része választotta a kosárlabdát.',
      question: 'A résztvevők hány százaléka választotta a kosárlabdát?',
      options: ['37,5%', '38%', '32,5%', '3,75%'],
      answer: '37,5%',
      keywords: ['közönséges tört', 'tizedes tört', 'százalék'],
      solution: `Váltsuk át a $\\frac{3}{8}$ törtet tizedes törtre, majd százalékra:

$\\frac{3}{8} = 3 : 8 = 0{,}375 = \\mathbf{37{,}5\\%}$.

*Hasznos tényismeret: $\\frac{1}{8} = 12{,}5\\%$, így $\\frac{3}{8} = 3 \\cdot 12{,}5\\% = 37{,}5\\%$.*`
    }
  }
};
