export default {
  id: 'M-T-10',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '1.2',
      title: 'Melyik állat a legnehezebb?',
      difficulty: 4,
      scenario: 'A vadasparkban megmérték négy kölyökállat tömegét, de különböző mértékegységekben jegyezték fel.',
      question: 'Melyik állat a **legnehezebb**?',
      visual: {
        type: 'table',
        caption: 'Állatok tömege',
        headers: ['Állat', 'Tömeg'],
        rows: [
          ['Róka', '4 kg 20 dkg'],
          ['Borz', '450 dkg'],
          ['Hód', '4100 g'],
          ['Vidra', '3 kg 900 g']
        ]
      },
      options: ['Róka', 'Borz', 'Hód', 'Vidra'],
      answer: 'Borz',
      keywords: ['összehasonlítás', 'tömeg', 'átváltás'],
      solution: `Váltsuk át mindet grammba (1 kg = 1000 g, 1 dkg = 10 g):

- Róka: 4000 + 200 = **4200 g**
- Borz: 450 · 10 = **4500 g**
- Hód: **4100 g**
- Vidra: 3000 + 900 = **3900 g**

A legnagyobb a 4500 g, tehát a **Borz** a legnehezebb.`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '1.2',
      title: 'Melyik a nehezebb?',
      difficulty: 2,
      scenario: 'Négy állatot megmértek az állatkertben.',
      question: 'Melyik állat a **legnehezebb**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Strucc',
            count: 120,
            unit: 'kg',
            color: '#fef3c7'
          },
          {
            label: 'Zebra',
            count: 380,
            unit: 'kg',
            color: '#e0e7ff'
          },
          {
            label: 'Tigris',
            count: 220,
            unit: 'kg',
            color: '#fee2e2'
          },
          {
            label: 'Szarvas',
            count: 95,
            unit: 'kg',
            color: '#dcfce7'
          }
        ]
      },
      options: ['Strucc', 'Zebra', 'Tigris', 'Szarvas'],
      answer: 'Zebra',
      keywords: ['összehasonlítás', 'tömeg'],
      solution: `**Összehasonlítás:**

A tömegek: $380 > 220 > 120 > 95$ (kg).

A **zebra** a legnehezebb, $380$ kg-mal.`
    },
    8: {
      contentSub: '1.3.2',
      thinkingSub: '1.2',
      title: 'Futóverseny részidői',
      difficulty: 2,
      scenario: 'A táblázat négy nyolcadikos futó 400 méteren elért idejét mutatja (perc:másodperc,századmásodperc formátumban).',
      question: 'Hány másodperccel volt gyorsabb az első helyezett a második helyezettnél?',
      visual: {
        type: 'table',
        caption: '400 m-es síkfutás eredményei',
        headers: ['Versenyző', 'Időeredmény'],
        rows: [
          ['Bence', '0:58,40'],
          ['Dávid', '1:01,20'],
          ['Gergő', '0:57,95'],
          ['Milán', '0:58,05']
        ]
      },
      options: ['0,10 másodperccel', '0,45 másodperccel', '0,90 másodperccel', '3,25 másodperccel'],
      answer: '0,10 másodperccel',
      keywords: ['időeredmény', 'összehasonlítás', 'tizedes törtek'],
      solution: `A legkisebb idő a leggyorsabb futás:
1. helyezett: Gergő ($57{,}95\\text{ s}$),
2. helyezett: Milán ($58{,}05\\text{ s}$).

A különbség:
$58{,}05 - 57{,}95 = \\mathbf{0{,}10}\\text{ másodperc}$.

*A 0,45 másodperc Gergő és a harmadik helyezett Bence idejének különbsége.*`
    }
  }
};
