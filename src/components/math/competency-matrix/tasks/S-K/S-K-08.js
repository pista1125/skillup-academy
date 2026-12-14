export default {
  id: 'S-K-08',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.4',
      thinkingSub: '3.5',
      title: 'Melyik csapat dobott jobban?',
      difficulty: 6,
      scenario: 'A két csapat célba dobott. A Zöld csapat kapitánya büszkén mondja: „Mi 45 pontot szereztünk, a Kékek csak 40-et, tehát egy főre nézve is mi dobtunk jobban!”',
      question: 'Igaza van-e a Zöld csapat kapitányának?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék csapat (4 fő)',
            formula: 'Pontok: 8, 10, 12, 10',
            result: 'Összesen: 40 pont'
          },
          {
            label: 'Zöld csapat (5 fő)',
            formula: 'Pontok: 9, 9, 9, 9, 9',
            result: 'Összesen: 45 pont'
          }
        ]
      },
      options: [
        'Igen, mert a Zöld csapat 5 ponttal többet szerzett összesen.',
        'Nem, mert a Kék csapat átlaga 10 pont, a Zöldé csak 9 pont.',
        'Nem, mert a két csapat átlaga egyenlő.',
        'Igen, mert a Zöld csapatban mindenki ugyanannyit dobott.'
      ],
      answer: 'Nem, mert a Kék csapat átlaga 10 pont, a Zöldé csak 9 pont.',
      keywords: ['átlag', 'összehasonlítás', 'indoklás'],
      solution: `A két csapatban nem ugyanannyian vannak (4 fő és 5 fő), ezért az **átlagot** kell összehasonlítani!

- Kék csapat átlaga: 40 : 4 = **10 pont/fő**.
- Zöld csapat átlaga: 45 : 5 = **9 pont/fő**.

A Kék csapat egy főre jutó eredménye jobb (10 > 9), tehát a kapitánynak **nincs igaza**.

*Vigyázz: különböző létszámú csapatokat nem igazságos pusztán az összpontszám alapján összehasonlítani!*`
    },
    6: {
      contentSub: '4.4',
      thinkingSub: '3.5',
      title: 'Két osztály átlagmagassága',
      difficulty: 6,
      scenario: `A 6.a és a 6.b átlagmagasságát hasonlítjuk össze. Ismerjük:

- 6.a: **20 tanuló**, átlagmagasság **150 cm**.
- 6.b: **15 tanuló**, átlagmagasság **156 cm**.`,
      question: 'Mekkora a **két osztály együttes** átlagmagassága?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '6.a',
            value: '20 fő · 150 cm'
          },
          {
            label: '6.b',
            value: '15 fő · 156 cm'
          }
        ]
      },
      options: ['152 cm', '152,57 cm', '153 cm', '153,5 cm'],
      answer: '152,57 cm',
      keywords: ['súlyozott átlag', 'kombinált minta'],
      solution: `**Súlyozott átlag:**

A két osztály **teljes magasságösszege**:

$$S = 20 \\cdot 150 + 15 \\cdot 156 = 3000 + 2340 = 5340$$

A tanulók száma: $20 + 15 = 35$.

$$\\bar{x} = \\dfrac{5340}{35} \\approx \\mathbf{152{,}57} \\text{ cm}$$

Megjegyzés: **NEM** helyes az egyszerű átlagolás ($\\tfrac{150+156}{2}=153$), mert az osztályok létszáma eltérő — a nagyobb létszámú osztály súlya nagyobb.

**A helyes válasz: 152,57 cm.**`
    },
    8: {
      contentSub: '4.4',
      thinkingSub: '3.5',
      title: 'Két osztály Cooper-futása',
      difficulty: 6,
      scenario: 'Két nyolcadik osztály 12 perces Cooper-futásának statisztikai adatait hasonlítják össze az alábbi kártyákon.',
      question: 'Melyik állítás **biztosan IGAZ** a megadott adatok alapján?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '8.a osztály (20 fő)',
            formula: 'Terjedelem: 400 m',
            result: 'Átlag: 2150 m'
          },
          {
            label: '8.b osztály (30 fő)',
            formula: 'Terjedelem: 900 m',
            result: 'Átlag: 2250 m'
          }
        ]
      },
      options: [
        'A két osztály együttes átlaga 2210 m.',
        'A két osztály együttes átlaga 2200 m.',
        'A 8.b osztály legjobb futója biztosan többet futott, mint a 8.a legjobbja.',
        'A két osztály együttes terjedelme biztosan 1300 m.'
      ],
      answer: 'A két osztály együttes átlaga 2210 m.',
      keywords: ['súlyozott átlag', 'terjedelem', 'állítások értékelése'],
      solution: `**A két osztály együttes átlaga (létszámmal súlyozva):**
$$\\bar{x} = \\frac{20 \\cdot 2150 + 30 \\cdot 2250}{20 + 30} = \\frac{43\\,000 + 67\\,500}{50} = \\frac{110\\,500}{50} = \\mathbf{2210\\text{ m}}$$

Miért hamis a többi állítás?
- **2200 m:** csak egyenlő létszámú osztályoknál lenne igaz ($\\frac{2150 + 2250}{2}$).
- **Legjobb futó:** a 8.a-ban futhat 19 diák 2130 m-t és 1 diák 2530 m-t (átlag 2150 m, terjedelem 400 m), míg a 8.b-ben 29 diák 2280 m-t és 1 diák 1380 m-t (átlag 2250 m, terjedelem 900 m) — ekkor a 8.a legjobbja jobb!
- **Terjedelem:** két csoport egyesítésekor a terjedelem nem az eredeti terjedelmek összege.`
    }
  }
};
