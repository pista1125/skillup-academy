export default {
  id: 'H-T-04',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '1.6',
      title: 'Olvasott oldalak két héten',
      difficulty: 3,
      scenario: 'Három barát feljegyezte, hány oldalt olvasott el az első és a második héten.',
      question: 'Ki olvasott a **legtöbbet** a **2. héten**?',
      visual: {
        type: 'groupedBar',
        categories: ['Bori', 'Máté', 'Lili'],
        series: [
          {
            name: '1. hét',
            color: '#2563eb',
            values: [30, 45, 25]
          },
          {
            name: '2. hét',
            color: '#f59e0b',
            values: [40, 35, 50]
          }
        ],
        yMax: 60,
        yLabel: 'Oldal'
      },
      options: ['Bori (40 oldal)', 'Máté (35 oldal)', 'Lili (50 oldal)', 'Máté (45 oldal)'],
      answer: 'Lili (50 oldal)',
      keywords: ['oszlopdiagram', 'összehasonlítás', 'leolvasás'],
      solution: `A 2. hetet a **narancssárga** oszlopok mutatják:
- Bori: 40 oldal
- Máté: 35 oldal
- Lili: **50 oldal**

A legtöbbet a 2. héten **Lili (50 oldal)** olvasta.`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '1.6',
      title: 'Csoportosított oszlopdiagram',
      difficulty: 3,
      scenario: 'Három tantárgyból írtak dolgozatot négy diákok. A diagram a pontszámokat mutatja.',
      question: 'Melyik diák érte el a **legmagasabb** matematika pontszámot?',
      visual: {
        type: 'groupedBar',
        categories: ['Anna', 'Béla', 'Cili', 'Dani'],
        yMax: 100,
        yLabel: 'Pont',
        series: [
          {
            name: 'Matek',
            color: '#2563eb',
            values: [82, 94, 70, 88]
          },
          {
            name: 'Magyar',
            color: '#16a34a',
            values: [78, 72, 90, 80]
          },
          {
            name: 'Angol',
            color: '#f59e0b',
            values: [85, 80, 75, 92]
          }
        ]
      },
      options: ['Anna', 'Béla', 'Cili', 'Dani'],
      answer: 'Béla',
      keywords: ['csoportosított oszlopdiagram', 'adatleolvasás'],
      solution: `**Leolvasás a kék (matek) oszlopokról:**

Anna 82, **Béla 94**, Cili 70, Dani 88.

**A helyes válasz: Béla (94 pont).**`
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Mályvaszínű falfesték keverése',
      difficulty: 3,
      scenario: 'Egy festékboltban mályvaszínű falfestéket kevernek ki fehér, bordó és szürke alapfestékből **5 : 2 : 3** tömegarányban. A keverőgépbe **1,5 kg** szürke festéket öntenek.',
      question: 'Hány kilogramm **fehér** festéket kell hozzáadni ehhez az adaghoz?',
      visual: {
        type: 'table',
        caption: 'Mályva festék keverési aránya',
        headers: ['Alapfesték', 'Fehér', 'Bordó', 'Szürke'],
        rows: [
          ['Arányrész', '5', '2', '3']
        ]
      },
      options: ['1,0 kg', '2,0 kg', '2,5 kg', '3,0 kg'],
      answer: '2,5 kg',
      keywords: ['arány', 'arányos osztás', 'keverés'],
      solution: `A szürke festék **3 arányrésznek** felel meg, és ez $1{,}5\\text{ kg}$.

1 arányrész tömege:
$$1{,}5 : 3 = 0{,}5\\text{ kg}$$

A fehér festék **5 arányrész**, ezért:
$$5 \\cdot 0{,}5 = \\mathbf{2{,}5\\text{ kg}}$$

*Az 1,0 kg a bordó festék mennyisége lenne ($2 \\cdot 0{,}5$), nem a fehéré.*`
    }
  }
};
