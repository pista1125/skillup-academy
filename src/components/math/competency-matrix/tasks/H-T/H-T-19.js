export default {
  id: 'H-T-19',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Uzsonnablokk a büfében',
      difficulty: 2,
      scenario: 'A büfében vásárolt uzsonna árait látod az alábbi listán.',
      question: 'Melyik termék a **legolcsóbb**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Szendvics',
            price: '420 Ft'
          },
          {
            label: 'Alma',
            price: '150 Ft'
          },
          {
            label: 'Ásványvíz',
            price: '230 Ft'
          },
          {
            label: 'Müzliszelet',
            price: '290 Ft'
          }
        ]
      },
      options: ['Szendvics (420 Ft)', 'Alma (150 Ft)', 'Ásványvíz (230 Ft)', 'Müzliszelet (290 Ft)'],
      answer: 'Alma (150 Ft)',
      keywords: ['árlista', 'összehasonlítás', 'leolvasás'],
      solution: `Hasonlítsuk össze az árakat: **150 Ft**, 230 Ft, 290 Ft, 420 Ft.

A legkisebb ár a 150 Ft, tehát az **Alma (150 Ft)** a legolcsóbb.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kassza-blokk',
      difficulty: 2,
      scenario: 'A vásárlás kasszablokkja négy tételt tartalmaz.',
      question: 'Melyik tétel a **legdrágább**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            name: 'Kenyér',
            price: '480 Ft'
          },
          {
            name: 'Tej (1 l)',
            price: '379 Ft'
          },
          {
            name: 'Sajt (20 dkg)',
            price: '1240 Ft'
          },
          {
            name: 'Joghurt',
            price: '249 Ft'
          }
        ]
      },
      options: ['Kenyér', 'Tej', 'Sajt', 'Joghurt'],
      answer: 'Sajt',
      keywords: ['ár', 'összehasonlítás'],
      solution: 'A legnagyobb ár: **1240 Ft** — a sajt.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '1.4',
      title: 'Eredeti ár leárazás után',
      difficulty: 4,
      scenario: 'Egy túrahátizsák árát **20%-kal** csökkentették, így most **12 000 Ft**-ba kerül.',
      question: 'Mennyi volt a hátizsák **eredeti ára** a leárazás előtt?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Kedvezmény',
            price: '−20%'
          },
          {
            label: 'Akciós ár',
            price: '12 000 Ft'
          }
        ]
      },
      options: ['14 400 Ft', '15 000 Ft', '16 000 Ft', '18 000 Ft'],
      answer: '15 000 Ft',
      keywords: ['százalékalap', 'leárazás', 'százalékszámítás'],
      solution: `A 20%-os leárazás után az akciós ár az eredeti ár **$100\\% - 20\\% = 80\\%$-a**.

Tehát az eredeti ár ($100\\%$):
$$\\frac{12\\,000}{0{,}8} = \\mathbf{15\\,000\\text{ Ft}}$$

Ellenőrzés: $15\\,000 \\cdot 0{,}2 = 3000\\text{ Ft}$ kedvezmény, $15\\,000 - 3000 = 12\\,000\\text{ Ft}$.

*A 14 400 Ft gyakori csapda: az akciós ár 20%-át adja hozzá ($12\\,000 \\cdot 1{,}2$), pedig a 20% az eredeti árból jött le.*`
    }
  }
};
