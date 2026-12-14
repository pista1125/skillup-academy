export default {
  id: 'H-K-07',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Könyvtári kölcsönzések',
      difficulty: 5,
      scenario: 'A csoportosított oszlopdiagram azt mutatja, hány **mesekönyvet** és hány **ismeretterjesztő könyvet** kölcsönöztek ki a negyedikesek négy hónap alatt.',
      question: 'Melyik hónapban kölcsönözték ki **összesen a legtöbb** könyvet?',
      visual: {
        type: 'groupedBar',
        categories: ['Jan', 'Feb', 'Már', 'Ápr'],
        yMax: 50,
        yLabel: 'Könyvek (db)',
        series: [
          {
            name: 'Mesekönyv',
            color: '#2563eb',
            values: [35, 42, 38, 45]
          },
          {
            name: 'Ismeretterjesztő',
            color: '#f59e0b',
            values: [28, 25, 34, 20]
          }
        ]
      },
      options: ['Januárban', 'Februárban', 'Márciusban', 'Áprilisban'],
      answer: 'Márciusban',
      keywords: ['oszlopdiagram', 'összesítés', 'összehasonlítás'],
      solution: `Adjuk össze mindegyik hónapban a két oszlop értékét!

- Január: 35 + 28 = **63 könyv**
- Február: 42 + 25 = **67 könyv**
- Március: 38 + 34 = **72 könyv**
- Április: 45 + 20 = **65 könyv**

A legtöbb könyvet **márciusban** (72 darabot) kölcsönözték ki.

*Vigyázz: áprilisban van a legmagasabb egyes oszlop (45), de a másik oszlop alacsony (20), ezért az összegük kisebb, mint márciusban!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Energiafelhasználás',
      difficulty: 6,
      scenario: 'A csoportosított oszlopdiagram egy családi ház havi **villany-** és **gázfogyasztását** mutatja (kWh-ban mérve, hogy össze lehessen hasonlítani).',
      question: 'Melyik hónapban volt a **legnagyobb az összfogyasztás** (villany + gáz)?',
      visual: {
        type: 'groupedBar',
        categories: ['Okt', 'Nov', 'Dec', 'Jan', 'Feb'],
        yMax: 900,
        yLabel: 'kWh',
        series: [
          {
            name: 'Villany',
            color: '#f59e0b',
            values: [320, 350, 380, 400, 370]
          },
          {
            name: 'Gáz',
            color: '#ef4444',
            values: [250, 380, 480, 520, 450]
          }
        ]
      },
      options: ['November', 'December', 'Január', 'Február'],
      answer: 'Január',
      keywords: ['csoportosított oszlopdiagram', 'összehasonlítás', 'összeg'],
      solution: `**Összegek kiszámítása:**

- Okt: $320 + 250 = 570$
- Nov: $350 + 380 = 730$
- Dec: $380 + 480 = 860$
- **Jan: $400 + 520 = 920$** — legnagyobb
- Feb: $370 + 450 = 820$

**A helyes válasz: Január (920 kWh).**`
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '3.5',
      title: 'Nappali és éjszakai áramfogyasztás',
      difficulty: 6,
      scenario: 'Egy háztartás januári és júliusi villamosenergia-fogyasztását három tarifazóna (nappali, éjszakai, csúcsidős) szerint ábrázolták az alábbi csoportosított oszlopdiagramon.',
      question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
      visual: {
        type: 'groupedBar',
        categories: ['Január', 'Július'],
        series: [
          {
            name: 'Nappali',
            color: '#2563eb',
            values: [180, 140]
          },
          {
            name: 'Éjszakai',
            color: '#0891b2',
            values: [120, 60]
          },
          {
            name: 'Csúcsidős',
            color: '#f59e0b',
            values: [60, 50]
          }
        ],
        yMax: 200,
        yLabel: 'Fogyasztás (kWh)'
      },
      options: [
        'Júliusban az éjszakai fogyasztás nagyobb arányt tett ki a havi fogyasztásból, mint januárban.',
        'Januárban a nappali fogyasztás pontosan a teljes havi fogyasztás 50%-a volt.',
        'Júliusban a csúcsidős fogyasztás kisebb arányt tett ki a havi fogyasztásból, mint januárban.',
        'A két hónap teljes fogyasztásának különbsége 90 kWh.'
      ],
      answer: 'Januárban a nappali fogyasztás pontosan a teljes havi fogyasztás 50%-a volt.',
      keywords: ['csoportosított oszlopdiagram', 'arány', 'állítások értékelése'],
      solution: `**Havi összfogyasztások:**
- Január: $180 + 120 + 60 = 360\\text{ kWh}$.
- Július: $140 + 60 + 50 = 250\\text{ kWh}$.

**Állítások ellenőrzése:**
- **Nappali arány januárban:** $\\frac{180}{360} = 0{,}5 = \\mathbf{50\\%}$ → **IGAZ**.
- Éjszakai arány: januárban $\\frac{120}{360} \\approx 33{,}3\\%$, júliusban $\\frac{60}{250} = 24\\%$ (kisebb, tehát hamis).
- Csúcsidős arány: januárban $\\frac{60}{360} \\approx 16{,}7\\%$, júliusban $\\frac{50}{250} = 20\\%$ (nagyobb, tehát hamis).
- Különbség: $360 - 250 = 110\\text{ kWh} \\ne 90\\text{ kWh}$ (hamis).

*A csúcsidős állítás tipikus csapda: júliusban kWh-ban kevesebb ($50 < 60$), de a kisebb összfogyasztás miatt arányában nagyobb ($20\\% > 16{,}7\\%$) volt.*`
    }
  }
};
