export default {
  id: 'S-K-21',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Két csapat közös gesztenyeátlaga',
      difficulty: 6,
      scenario: 'A Sünik csapatában **4 gyerek** átlagosan **20 gesztenyét**, a Mókusok csapatában **6 gyerek** átlagosan **30 gesztenyét** gyűjtött.',
      question: 'Hány gesztenye jut **átlagosan egy gyerekre**, ha a két csapatot összevonjuk?',
      visual: {
        type: 'table',
        caption: 'Gesztenyegyűjtés eredményei',
        headers: ['Csapat', 'Gyerekek száma', 'Átlag fejenként'],
        rows: [
          ['Sünik', '4 fő', '20 db'],
          ['Mókusok', '6 fő', '30 db']
        ]
      },
      options: ['24 db', '25 db', '26 db', '28 db'],
      answer: '26 db',
      keywords: ['átlag', 'összesítés', 'táblázat'],
      solution: `Számoljuk ki, hány gesztenyét gyűjtöttek a csapatok összesen!

- Sünik: 4 · 20 = **80 db**.
- Mókusok: 6 · 30 = **180 db**.

Együtt: 80 + 180 = **260 db** gesztenye.
Gyerekek száma együtt: 4 + 6 = **10 fő**.

Közös átlag: 260 : 10 = **26 db**.

*Vigyázz: nem a 20 és a 30 felét (25 db) kapjuk, mert a Mókusok többen vannak, így a 30-as átlag jobban „húzza felfelé” a közös átlagot!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Két osztály közös átlaga',
      difficulty: 6,
      scenario: 'A 6.a (20 fő) átlaga matekból **4,0**, a 6.b (30 fő) átlaga **3,5**.',
      question: 'Mennyi a **közös átlag**?',
      visual: {
        type: 'groupedBar',
        categories: ['Matek'],
        yMax: 5,
        yLabel: 'Átlag',
        series: [
          {
            name: '6.a',
            color: '#2563eb',
            values: [4]
          },
          {
            name: '6.b',
            color: '#ef4444',
            values: [3.5]
          }
        ]
      },
      options: ['3,70', '3,75', '3,80', '3,85'],
      answer: '3,70',
      keywords: ['súlyozott átlag'],
      solution: `**Teljes pontösszeg:** $20 \\cdot 4{,}0 + 30 \\cdot 3{,}5 = 80 + 105 = 185$.

**Összes tanuló:** 50.

$$\\bar{x} = \\dfrac{185}{50} = \\mathbf{3{,}70}$$

**A helyes válasz: 3,70.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Pékség két műszakja és pénteki terv',
      difficulty: 5,
      scenario: 'Egy pékségben reggeli és délutáni műszakban sütnek kiflit; a diagram az első négy munkanap termelését mutatja (száz darabban). A pékség célja, hogy az **5 munkanap** (hétfőtől péntekig) együttes napi átlaga pontosan **2600 db** (26 száz db) legyen. Pénteken a reggeli műszak a pénteki mennyiség **60%-át** süti meg.',
      question: 'Hány kiflit kell sütnie a **délutáni műszaknak** pénteken?',
      visual: {
        type: 'groupedBar',
        categories: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök'],
        series: [
          {
            name: 'Reggeli (×100 db)',
            color: '#2563eb',
            values: [12, 15, 14, 19]
          },
          {
            name: 'Délutáni (×100 db)',
            color: '#f59e0b',
            values: [8, 11, 10, 11]
          }
        ],
        yMax: 20,
        yLabel: 'Mennyiség (×100 db)'
      },
      options: ['1000 db', '1200 db', '1800 db', '3000 db'],
      answer: '1200 db',
      keywords: ['átlag', 'csoportosított oszlopdiagram', 'százalékszámítás'],
      solution: `**1. Az első 4 nap összesített termelése (száz darabban):**
- Reggeli: $12 + 15 + 14 + 19 = 60$
- Délutáni: $8 + 11 + 10 + 11 = 40$
- Összesen: $60 + 40 = 100$ (azaz $10\\,000$ db).

**2. Az 5 napra kitűzött összes mennyiség és a pénteki cél:**
$$5 \\cdot 2600 = 13\\,000\\text{ db}$$
Péntekre maradó mennyiség: $13\\,000 - 10\\,000 = 3000\\text{ db}$.

**3. A pénteki délutáni műszak része ($100\\% - 60\\% = 40\\%$):**
$$3000 \\cdot 0{,}40 = \\mathbf{1200\\text{ db}}$$

*Az 1800 db a pénteki reggeli műszak része (60%), a 3000 db pedig a teljes pénteki mennyiség.*`
    }
  }
};
