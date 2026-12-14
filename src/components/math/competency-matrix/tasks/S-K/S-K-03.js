export default {
  id: 'S-K-03',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '3.5',
      title: 'Kedvenc gyümölcs a két negyedikben',
      difficulty: 5,
      scenario: 'A 4.a és a 4.b osztályban megszavazták a kedvenc gyümölcsöt. Mindenki pontosan egy gyümölcsre szavazott.',
      question: 'Melyik állítás **IGAZ** a diagram alapján?',
      visual: {
        type: 'groupedBar',
        categories: ['Alma', 'Körte', 'Banán'],
        yMax: 15,
        yLabel: 'Szavazat (fő)',
        series: [
          {
            name: '4.a',
            values: [12, 6, 10],
            color: '#2563eb'
          },
          {
            name: '4.b',
            values: [8, 9, 11],
            color: '#f59e0b'
          }
        ]
      },
      options: [
        'A 4.a osztályba többen járnak, mint a 4.b-be.',
        'A két osztályban együtt a banán kapta a legtöbb szavazatot.',
        'A körtét a két osztályban együtt pontosan 12-en választották.',
        'Az almára a 4.b-ben többen szavaztak, mint a 4.a-ban.'
      ],
      answer: 'A két osztályban együtt a banán kapta a legtöbb szavazatot.',
      keywords: ['csoportosított oszlopdiagram', 'állítás értékelése', 'összehasonlítás'],
      solution: `Ellenőrizzük sorban az állításokat!

- 4.a létszáma: 12 + 6 + 10 = 28 fő; 4.b létszáma: 8 + 9 + 11 = 28 fő → egyenlők, tehát az első állítás hamis.
- Összes szavazat gyümölcsönként:
  - Alma: 12 + 8 = 20 fő
  - Körte: 6 + 9 = 15 fő
  - Banán: 10 + 11 = **21 fő** → valóban a banán kapta a legtöbbet!
- A körte 15 szavazatot kapott (nem 12-t), az almára pedig a 4.a-ban szavaztak többen (12 > 8).

*Vigyázz: az egyes oszlopok közül a 4.a almája a legmagasabb (12), de a két osztályt együtt kell összeadni!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Igaz állítások a diagramról',
      difficulty: 7,
      scenario: 'Az alábbi csoportosított oszlopdiagram két osztály (**6.a** és **6.b**) kedvenc tantárgyát mutatja. Vizsgáld meg az állításokat!',
      question: 'Melyik állítás **IGAZ** a diagram alapján?',
      visual: {
        type: 'groupedBar',
        categories: ['Matek', 'Magyar', 'Történelem', 'Rajz', 'Testnevelés'],
        yMax: 12,
        yLabel: 'Tanulók száma',
        series: [
          {
            name: '6.a',
            color: '#2563eb',
            values: [8, 6, 4, 3, 7]
          },
          {
            name: '6.b',
            color: '#ef4444',
            values: [5, 9, 6, 2, 8]
          }
        ]
      },
      options: [
        'A 6.a-ban a testnevelést választották a legtöbben.',
        'A 6.b-ben senki sem választotta a rajzot.',
        'Mindkét osztályban többen választották a magyart, mint a történelmet.',
        'A két osztályban összesen ugyanannyian választották a matekot, mint a magyart.'
      ],
      answer: 'Mindkét osztályban többen választották a magyart, mint a történelmet.',
      keywords: ['logika', 'igaz-hamis', 'diagram-értelmezés'],
      solution: `**Állítások sorra vétele:**

1. *A 6.a-ban a testnevelést választották a legtöbben.* → A 6.a-ban a **matek** a legnépszerűbb (8 > 7). **HAMIS.**
2. *A 6.b-ben senki sem választotta a rajzot.* → A diagramon **2 fő** választotta. **HAMIS.**
3. *Mindkét osztályban többen választották a magyart, mint a történelmet.*
   - 6.a: magyar 6, történelem 4 → $6 > 4$ ✓
   - 6.b: magyar 9, történelem 6 → $9 > 6$ ✓
   - **IGAZ.**
4. *Összesen ugyanannyian matek, mint magyar?* → Matek: $8+5 = 13$; magyar: $6+9 = 15$. **HAMIS.**

**A helyes válasz a 3. állítás.**`
    },
    8: {
      contentSub: '4.4',
      thinkingSub: '3.5',
      title: 'Napelem-termelés és fogyasztás',
      difficulty: 7,
      scenario: 'Egy családi ház negyedéves napelem-termelését és áramfogyasztását (kWh-ban) mutatja a csoportosított oszlopdiagram.',
      question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
      visual: {
        type: 'groupedBar',
        categories: ['I. n.év', 'II. n.év', 'III. n.év', 'IV. n.év'],
        series: [
          {
            name: 'Termelés',
            color: '#16a34a',
            values: [500, 1200, 1100, 500]
          },
          {
            name: 'Fogyasztás',
            color: '#2563eb',
            values: [950, 650, 700, 1000]
          }
        ],
        yMax: 1400,
        yLabel: 'Energia (kWh)'
      },
      options: [
        'Az éves teljes termelés pontosan megegyezik az éves teljes fogyasztással.',
        'A második félévben több áramot termeltek, mint az első félévben.',
        'A III. negyedévben a termelés több mint kétszerese volt a fogyasztásnak.',
        'A fogyasztás negyedéves átlaga meghaladja a 850 kWh-t.'
      ],
      answer: 'Az éves teljes termelés pontosan megegyezik az éves teljes fogyasztással.',
      keywords: ['csoportosított oszlopdiagram', 'állítások értékelése', 'összeg', 'átlag'],
      solution: `Ellenőrizzük az állításokat egyenként:

- **1. állítás:**
  - Éves termelés: $500 + 1200 + 1100 + 500 = 3300\\text{ kWh}$.
  - Éves fogyasztás: $950 + 650 + 700 + 1000 = 3300\\text{ kWh}$.
  - Megegyeznek → **IGAZ**.
- **2. állítás:** I. félév termelése $500 + 1200 = 1700\\text{ kWh}$, II. félévé $1100 + 500 = 1600\\text{ kWh}$ → hamis.
- **3. állítás:** III. negyedévben $2 \\cdot 700 = 1400 > 1100$, tehát nem kétszerese → hamis.
- **4. állítás:** Fogyasztás átlaga $\\frac{3300}{4} = 825\\text{ kWh} < 850\\text{ kWh}$ → hamis.`
    }
  }
};
