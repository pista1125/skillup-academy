export default {
  id: 'M-K-44',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Közös zászlószínezés',
      difficulty: 6,
      scenario: 'Az iskolai díszítéshez **50 papírzászlót** kell kiszínezni. Sára **10 perc alatt 6 zászlót**, Marci **10 perc alatt 4 zászlót** tud kiszínezni. Egyszerre kezdenek dolgozni.',
      question: 'Hány perc alatt színezik ki együtt mind az 50 zászlót?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Sára',
            formula: '6 zászló / 10 perc'
          },
          {
            label: 'Marci',
            formula: '4 zászló / 10 perc'
          }
        ]
      },
      options: ['25 perc', '40 perc', '50 perc', '60 perc'],
      answer: '50 perc',
      keywords: ['közös munka', 'arány', 'idő'],
      solution: `Számoljuk ki, hány zászlót színeznek ki együtt 10 perc alatt:
6 + 4 = **10 zászló**.

Az 50 zászlóhoz ennyiszer 10 percre van szükség:
50 : 10 = **5 alkalom**, vagyis 5 · 10 = **50 perc**.

*Vigyázz: nem szabad összeadni a két gyerek külön idejét, mert együtt gyorsabban végeznek!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Vegyes munka — autómosás',
      difficulty: 6,
      scenario: 'Apa **8 percenként**, fia **12 percenként** mos meg egy autót. **2 óra** alatt hány autót mosnak meg **együtt** (párhuzamosan dolgozva)?',
      question: 'Hány autót mosnak meg **összesen**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Apa',
            formula: '120 / 8',
            result: '15 db'
          },
          {
            label: 'Fia',
            formula: '120 / 12',
            result: '10 db'
          }
        ]
      },
      options: ['20 db', '22 db', '25 db', '30 db'],
      answer: '25 db',
      keywords: ['arány', 'munkaidő'],
      solution: `Apa: $120/8 = 15$ db. Fia: $120/12 = 10$ db.

Együtt: $15 + 10 = \\mathbf{25}$ db.`
    },
    8: {
      contentSub: '1.1.4',
      thinkingSub: '3.2',
      title: 'Medence feltöltése szivárgó szeleppel',
      difficulty: 6,
      scenario: 'Egy **24 m³**-es üres medencét a főcsap **60 liter/perc** hozammal tölt. Emellett egy kerti tömlőt is belógatnak, amely önmagában **10 óra** alatt töltené meg a medencét. A leeresztő szelep azonban nem zár tökéletesen, így **óránként 1 200 liter** víz elfolyik.',
      question: 'Hány óra alatt telik meg a medence, ha mindkét csap nyitva van és a szelep szivárog?',
      visual: {
        type: 'pool',
        volumeM3: 24,
        flowLmin: 60
      },
      options: ['3 óra 20 perc', '4 óra', '5 óra', '6 óra'],
      answer: '5 óra',
      keywords: ['űrtartalom', 'áramlás', 'együttes munka'],
      solution: `Váltsuk át a medence térfogatát literre, és számoljuk ki az óránkénti vízmennyiségeket:
$$24\\text{ m}^3 = 24\\,000\\text{ liter}.$$

- **Főcsap:** $60\\text{ L/perc} = 60 \\cdot 60 = 3\\,600\\text{ L/óra}$.
- **Kerti tömlő:** $24\\,000 : 10 = 2\\,400\\text{ L/óra}$.
- **Szivárgás:** $-1\\,200\\text{ L/óra}$.

**Nettó töltési sebesség:** $3\\,600 + 2\\,400 - 1\\,200 = 4\\,800\\text{ L/óra}$.

**Szükséges idő:** $24\\,000 : 4\\,800 = \\mathbf{5\\text{ óra}}$.

*A 4 óra a szivárgás kihagyásával ($24\\,000 : 6\\,000$), a 3 óra 20 perc pedig a szivárgás téves hozzáadásával ($24\\,000 : 7\\,200$) adódik.*`
    }
  }
};
