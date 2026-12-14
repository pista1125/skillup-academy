export default {
  id: 'H-T-33',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Osztálypóló színe',
      difficulty: 1,
      scenario: 'A 4. b osztály megszavazta, milyen színű legyen a kirándulós pólójuk.',
      question: 'Hányan szavaztak a **lila** pólóra?',
      visual: {
        type: 'barChart',
        xLabel: 'Szín',
        yLabel: 'Szavazat',
        yMin: 0,
        yMax: 20,
        bars: [
          {
            label: 'Zöld',
            value: 8,
            color: '#16a34a'
          },
          {
            label: 'Kék',
            value: 14,
            color: '#2563eb'
          },
          {
            label: 'Narancs',
            value: 6,
            color: '#f59e0b'
          },
          {
            label: 'Lila',
            value: 11,
            color: '#8b5cf6'
          }
        ]
      },
      options: ['6 tanuló', '8 tanuló', '11 tanuló', '14 tanuló'],
      answer: '11 tanuló',
      keywords: ['oszlopdiagram', 'leolvasás', 'szavazás'],
      solution: 'A **Lila** felirat feletti oszlop magassága **11**, tehát **11 tanuló** szavazott a lila pólóra.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Diagram — szavazatok',
      difficulty: 2,
      scenario: 'A diagram szavazatok adatait mutatja.',
      question: 'Hol a **legnagyobb** érték?',
      visual: {
        type: 'barChart',
        xLabel: '',
        yLabel: '',
        yMin: 0,
        yMax: 28,
        bars: [
          {
            label: 'Piros',
            value: 12,
            color: '#2563eb'
          },
          {
            label: 'Kék',
            value: 18,
            color: '#16a34a'
          },
          {
            label: 'Zöld',
            value: 9,
            color: '#f59e0b'
          },
          {
            label: 'Sárga',
            value: 15,
            color: '#ef4444'
          }
        ]
      },
      options: ['Piros', 'Kék', 'Zöld', 'Sárga'],
      answer: 'Kék',
      keywords: ['oszlopdiagram'],
      solution: 'A legmagasabb: **Kék** (18).'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '1.4',
      title: 'Diákönkormányzati szavazás',
      difficulty: 1,
      scenario: 'Az iskola diákönkormányzati választásán **80** nyolcadikos szavazott négy jelöltre. Az eredményeket az oszlopdiagram mutatja.',
      question: 'A szavazatok hány százalékát kapta Gábor?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Anna',
            value: 28,
            color: '#2563eb'
          },
          {
            label: 'Gábor',
            value: 20,
            color: '#0891b2'
          },
          {
            label: 'Lili',
            value: 18,
            color: '#10b981'
          },
          {
            label: 'Márk',
            value: 14,
            color: '#f59e0b'
          }
        ],
        xLabel: 'Jelölt',
        yLabel: 'Szavazatok (db)',
        yMax: 30
      },
      options: ['20%', '22,5%', '25%', '28%'],
      answer: '25%',
      keywords: ['százalékláb', 'oszlopdiagram', 'arány'],
      solution: `Gábor **20** szavazatot kapott a **80**-ból.
A százalékláb:
$$p = \\frac{20}{80} \\cdot 100\\% = \\frac{1}{4} \\cdot 100\\% = \\mathbf{25\\%}.$$

*A 20% téves, mert a szavazatszámot közvetlenül százaléknak veszi (ez csak 100 szavazónál lenne igaz).*`
    }
  }
};
