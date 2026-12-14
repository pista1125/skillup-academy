export default {
  id: 'M-A-46',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Könyvolvasás a szünetben',
      difficulty: 4,
      scenario: 'Lili egy **165 oldalas** mesekönyvet olvas. Az első **4 napon** minden nap **25 oldalt** olvasott el belőle.',
      question: 'Hány oldala van még hátra a könyvből?',
      visual: {
        type: 'table',
        caption: 'Lili olvasási naplója',
        headers: ['Adat', 'Érték'],
        rows: [
          ['Könyv hossza', '165 oldal'],
          ['Napi olvasás', '25 oldal'],
          ['Eltelt napok', '4 nap']
        ]
      },
      options: ['45 oldal', '65 oldal', '75 oldal', '100 oldal'],
      answer: '65 oldal',
      keywords: ['szorzás', 'kivonás', 'szöveges feladat'],
      solution: `Először számoljuk ki, hány oldalt olvasott el Lili 4 nap alatt:

- elolvasott oldalak: 4 · 25 = **100 oldal**
- hátralévő oldalak: 165 − 100 = **65 oldal**

*Vigyázz: a 100 oldal az elolvasott rész, a kérdés a hátralévő oldalakat kérdezi!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Százalékos növekedés — olvasók száma',
      difficulty: 4,
      scenario: 'Egy könyvtár olvasóinak száma **egy év alatt 240-ről 312-re** nőtt.',
      question: 'Hány **százalékkal** növekedett?',
      visual: {
        type: 'barChart',
        caption: 'Olvasók száma',
        categories: ['Tavaly', 'Idén'],
        values: [240, 312],
        yLabel: 'fő'
      },
      options: ['24%', '30%', '32%', '40%'],
      answer: '30%',
      keywords: ['százalék', 'növekedés', 'könyvtár'],
      solution: `Növekedés: $312 - 240 = 72$.

Arány: $72/240 = 0{,}30 = \\mathbf{30\\%}$.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Labdabirtoklás két félidőben',
      difficulty: 5,
      scenario: 'Egy labdarúgó-mérkőzés **első félideje 45 perc**, a **második félidő** (hosszabbítással együtt) **50 perc** volt. A diagram a két csapat labdabirtoklási arányát mutatja félidőnként.',
      question: 'Összesen hány percig birtokolta a labdát a hazai csapat a teljes mérkőzésen?',
      visual: {
        type: 'groupedBar',
        categories: ['1. félidő (45 perc)', '2. félidő (50 perc)'],
        series: [
          {
            name: 'Hazai (%)',
            values: [40, 60],
            color: '#2563eb'
          },
          {
            name: 'Vendég (%)',
            values: [60, 40],
            color: '#ef4444'
          }
        ],
        yMax: 100,
        yLabel: '%'
      },
      options: ['45 perc', '47 perc', '47,5 perc', '48 perc'],
      answer: '48 perc',
      keywords: ['százalékérték', 'oszlopdiagram', 'súlyozott rész'],
      solution: `**1. félidő** (45 perc, 40%):
$$45 \\cdot 0{,}4 = 18\\text{ perc}$$

**2. félidő** (50 perc, 60%):
$$50 \\cdot 0{,}6 = 30\\text{ perc}$$

**Összesen:** $18 + 30 = \\mathbf{48}$ perc.

*A 47,5 perc akkor jön ki, ha a két százalék átlagával ($50\\%$) számolunk ($95 \\cdot 0{,}5 = 47{,}5$) — ez azonban csak azonos hosszúságú félidőknél lenne igaz!*`
    }
  }
};
