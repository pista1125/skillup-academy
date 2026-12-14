export default {
  id: 'H-T-16',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kvízjáték pontszámai',
      difficulty: 2,
      scenario: 'Az oszlopdiagram négy tanuló pontszámát mutatja az iskolai természetismeret-kvízen.',
      question: 'Hány pontot szerzett **Marci**?',
      visual: {
        type: 'barChart',
        xLabel: 'Tanuló',
        yLabel: 'Pont',
        yMax: 50,
        bars: [
          {
            label: 'Anna',
            value: 38,
            color: '#2563eb'
          },
          {
            label: 'Bence',
            value: 44,
            color: '#16a34a'
          },
          {
            label: 'Dóra',
            value: 32,
            color: '#f59e0b'
          },
          {
            label: 'Marci',
            value: 41,
            color: '#0891b2'
          }
        ]
      },
      options: ['32 pontot', '38 pontot', '41 pontot', '44 pontot'],
      answer: '41 pontot',
      keywords: ['oszlopdiagram', 'leolvasás', 'pontszám'],
      solution: `Keressük meg a **Marci** feliratú oszlopot!

Az oszlop tetején lévő érték **41 pontot** mutat.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Iskolai verseny — pontszámok',
      difficulty: 2,
      scenario: 'A diagram öt tanuló pontszámát mutatja egy matematikaversenyen.',
      question: 'Hány pontot ért el **Dóra**?',
      visual: {
        type: 'barChart',
        xLabel: 'Tanuló',
        yLabel: 'Pont',
        bars: [
          {
            label: 'Anna',
            value: 62
          },
          {
            label: 'Béla',
            value: 78
          },
          {
            label: 'Csaba',
            value: 55
          },
          {
            label: 'Dóra',
            value: 91
          },
          {
            label: 'Eszter',
            value: 73
          }
        ]
      },
      options: ['78', '82', '91', '95'],
      answer: '91',
      keywords: ['oszlopdiagram', 'adatleolvasás'],
      solution: 'Dóra oszlopa a legmagasabb: **91 pont**.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '1.4',
      title: 'Ohm törvényének alkalmazása',
      difficulty: 3,
      scenario: 'Egy egyszerű áramkörben a feszültség $U = 12\\text{ V}$, az áramerősség pedig $I = 0{,}5\\text{ A}$. A mennyiségek közötti összefüggést Ohm törvénye ($U = I \\cdot R$) adja meg.',
      question: 'Mekkora a fogyasztó $R$ ellenállása?',
      visual: {
        type: 'formula',
        formula: 'U = I · R',
        variables: [
          {
            name: 'U',
            desc: 'feszültség (V)'
          },
          {
            name: 'I',
            desc: 'áramerősség (A)'
          },
          {
            name: 'R',
            desc: 'ellenállás (Ω)'
          }
        ]
      },
      options: ['6 Ω', '12,5 Ω', '24 Ω', '60 Ω'],
      answer: '24 Ω',
      keywords: ['képlet átrendezése', 'Ohm törvénye', 'tizedes tört'],
      solution: `Rendezzük át az $U = I \\cdot R$ képletet $R$-re:
$$R = \\frac{U}{I} = \\frac{12}{0{,}5} = \\mathbf{24\\text{ Ω}}$$

*A 6 Ω akkor jön ki, ha osztás helyett összeszorozzuk a két számot ($12 \\cdot 0{,}5 = 6$).*`
    }
  }
};
