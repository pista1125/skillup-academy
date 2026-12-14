export default {
  id: 'S-K-32',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.5',
      title: 'Két szerencsekerék összehasonlítása',
      difficulty: 5,
      scenario: 'Marci akkor nyer, ha a mutató **zöld** cikkelyen áll meg. Az **A keréken** 8 egyforma cikkelyből 3 zöld, a **B keréken** 4 egyforma cikkelyből 2 zöld.',
      question: 'Melyik keréken nagyobb az esélye a zöldre, és miért?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        shapes: [
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 0,
            end: 45,
            fill: '#22c55e',
            stroke: '#166534'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 45,
            end: 90,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 90,
            end: 135,
            fill: '#22c55e',
            stroke: '#166534'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 135,
            end: 180,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 180,
            end: 225,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 225,
            end: 270,
            fill: '#22c55e',
            stroke: '#166534'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 270,
            end: 315,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'sector',
            c: [2.5, 2.7],
            r: 1.7,
            start: 315,
            end: 360,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'text',
            at: [2.5, 0.4],
            text: 'A kerék (8-ból 3 zöld)',
            size: 13
          },
          {
            kind: 'sector',
            c: [7.5, 2.7],
            r: 1.7,
            start: 0,
            end: 90,
            fill: '#22c55e',
            stroke: '#166534'
          },
          {
            kind: 'sector',
            c: [7.5, 2.7],
            r: 1.7,
            start: 90,
            end: 180,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'sector',
            c: [7.5, 2.7],
            r: 1.7,
            start: 180,
            end: 270,
            fill: '#22c55e',
            stroke: '#166534'
          },
          {
            kind: 'sector',
            c: [7.5, 2.7],
            r: 1.7,
            start: 270,
            end: 360,
            fill: '#f1f5f9',
            stroke: '#475569'
          },
          {
            kind: 'text',
            at: [7.5, 0.4],
            text: 'B kerék (4-ből 2 zöld)',
            size: 13
          }
        ]
      },
      options: [
        'A B keréken, mert a fele zöld, míg az A keréken kevesebb mint a fele',
        'Az A keréken, mert azon 3 zöld cikkely van, a B-n pedig csak 2',
        'Egyforma az esély, mert mindkettőn van zöld és fehér rész is',
        'Az A keréken, mert azon összesen több cikkely van'
      ],
      answer: 'A B keréken, mert a fele zöld, míg az A keréken kevesebb mint a fele',
      keywords: ['valószínűség', 'szerencsekerék', 'esély összehasonlítása'],
      solution: `Hasonlítsuk össze, mekkora része zöld a két keréknek!
- A **B keréken** 4 cikkelyből 2 zöld: ez pontosan a kerék **fele** (ha minden cikkelyt kettévágnánk, 8-ból 4 lenne zöld).
- Az **A keréken** 8 cikkelyből csak **3** zöld, ami kevesebb, mint a fele (a fele 4 lenne).

Ezért a **B keréken** nagyobb az esélye a zöldre.

*Vigyázz: nem a zöld cikkelyek darabszáma számít egyedül, hanem az, hogy a teljes kerék mekkora részét foglalják el!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Osztály — véletlen tanuló',
      difficulty: 6,
      scenario: 'A 6.a osztályban **15 fiú** és **10 lány** van. A fiúk közül **6 visel** szemüveget, a lányok közül **4**. Egy tanulót véletlenszerűen kiválasztunk.',
      question: 'Mennyi a valószínűsége, hogy a kiválasztott **szemüveges lány**?',
      options: ['$\\tfrac{4}{25}$', '$\\tfrac{4}{10}$', '$\\tfrac{1}{5}$', '$\\tfrac{10}{25}$'],
      answer: '$\\tfrac{4}{25}$',
      keywords: ['valószínűség', 'kétszeres feltétel'],
      solution: `**Összes tanuló:** $15 + 10 = 25$. **Szemüveges lány:** 4.

$$P = \\dfrac{4}{25}$$

**A helyes válasz: $\\tfrac{4}{25}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.1',
      title: 'Nyelvi szakkör — feltételes esély',
      difficulty: 5,
      scenario: 'A 8. évfolyam **60 tanulójának** nyelvválasztását és szakköri részvételét a táblázat foglalja össze. Véletlenszerűen kisorsolunk egy tanulót **azok közül, akik járnak nyelvi szakkörre**.',
      question: 'Mennyi a valószínűsége, hogy a kiválasztott tanuló **angolt** tanul?',
      visual: {
        type: 'table',
        caption: '8. évfolyam nyelvválasztása (fő)',
        headers: ['Nyelv', 'Jár szakkörre', 'Nem jár szakkörre', 'Összesen'],
        rows: [
          ['Angol', '14', '22', '36'],
          ['Német', '10', '14', '24'],
          ['Összesen', '24', '36', '60']
        ]
      },
      options: ['7/30', '7/18', '5/12', '7/12'],
      answer: '7/12',
      keywords: ['feltételes valószínűség', 'kontingenciatábla', 'táblázat'],
      solution: `A sorsolás **csak a szakkörre járók** csoportjából történik, ezért az összes lehetséges eset száma $14 + 10 = 24$ (nem $60$!).

Közülük $14$ tanuló angolos, tehát a keresett valószínűség:
$$P = \\frac{14}{24} = \\mathbf{\\frac{7}{12}}.$$

*A $\\frac{7}{30}$ a teljes évfolyamhoz ($\\frac{14}{60}$), a $\\frac{7}{18}$ az összes angoloshoz ($\\frac{14}{36}$) viszonyít; a $\\frac{5}{12}$ pedig a németes szakkörösök aránya.*`
    }
  }
};
