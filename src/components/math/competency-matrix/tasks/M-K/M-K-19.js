export default {
  id: 'M-K-19',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '3.1',
      title: 'Bögrék csomagolása dobozokba',
      difficulty: 4,
      scenario: 'Egy fazekasműhelyben **68 kézzel festett bögrét** csomagolnak. Először a lehető legtöbb **nagy dobozt** töltik meg teljesen, a maradékot pedig **kis dobozokba** teszik.',
      question: 'Hány **nagy** és hány **kis** dobozra van szükség?',
      visual: {
        type: 'table',
        caption: 'Dobozméretek',
        headers: ['Doboz típusa', 'Férőhely'],
        rows: [
          ['Nagy doboz', '8 bögre'],
          ['Kis doboz', '4 bögre']
        ]
      },
      options: [
        '8 nagy és 1 kis doboz',
        '8 nagy és 2 kis doboz',
        '7 nagy és 3 kis doboz',
        '9 nagy és 0 kis doboz'
      ],
      answer: '8 nagy és 1 kis doboz',
      keywords: ['maradékos osztás', 'csomagolás'],
      solution: `Nézzük meg, hány nagy doboz telik meg teljesen!
68 : 8 = **8**, mert 8 · 8 = 64 bögre fér 8 nagy dobozba.

Maradék: 68 − 64 = **4 bögre**. Ez pontosan megtölt **1 kis dobozt**.

Tehát **8 nagy és 1 kis doboz** kell.

*Vigyázz: a 7 nagy és 3 kis dobozba is belefér 68 bögre (56 + 12), de a feladat szerint a lehető legtöbb nagy dobozt kell megtölteni!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'Edzésterv — három sportág',
      difficulty: 6,
      scenario: 'Péter edzésterve: **futás 3 naponta, úszás 4 naponta, kerékpár 6 naponta**. Ma mindhárom sportágat edzette.',
      question: 'Hány **nap múlva** edzi legközelebb egyszerre mindhármat?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Futás',
            formula: '3 naponta',
            result: ''
          },
          {
            label: 'Úszás',
            formula: '4 naponta',
            result: ''
          },
          {
            label: 'Kerékpár',
            formula: '6 naponta',
            result: ''
          }
        ]
      },
      options: ['6', '12', '18', '24'],
      answer: '12',
      keywords: ['legkisebb közös többszörös', 'edzés'],
      solution: 'lkkt(3, 4, 6) = **12**. 12 nap múlva.'
    },
    8: {
      contentSub: '1.1.2',
      thinkingSub: '3.2',
      title: 'Közös adás a diákrádióban',
      difficulty: 6,
      scenario: `Egy iskolarádió stúdiójában három műsorvezető ügyel egy nap:
- **Lili:** 08:35-től 14:10-ig,
- **Máté:** 10:50-től 16:25-ig,
- **Nóri:** 12:15-től 18:00-ig.

Hármas beszélgetős műsort csak akkor tudnak sugározni, amikor **mindhárman** a stúdióban vannak. A stúdióban azonban **13:00-tól 13:20-ig** technikai karbantartás miatt szünetel az adás.`,
      question: 'Legfeljebb hány percig tudnak hárman együtt élő adást tartani ezen a napon?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '08:35–14:10',
            label: 'Lili a stúdióban',
            color: '#2563eb'
          },
          {
            t: '10:50–16:25',
            label: 'Máté a stúdióban',
            color: '#16a34a'
          },
          {
            t: '12:15–18:00',
            label: 'Nóri a stúdióban',
            color: '#8b5cf6'
          },
          {
            t: '13:00–13:20',
            label: 'Technikai karbantartás (nincs adás)',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      options: ['95 perc', '105 perc', '115 perc', '135 perc'],
      answer: '95 perc',
      keywords: ['időintervallum', 'metszet', 'számolás idővel'],
      solution: `1. **Mikor van bent mindhárom műsorvezető?**
   - Legkésőbbi érkezés: $12:15$ (Nóri).
   - Legkorábbi távozás: $14:10$ (Lili).
   A közös jelenlét tehát **$12:15$-től $14:10$-ig** tart.
2. **A közös időtartam hossza:**
   $12:15 \\to 14:15$ pontosan $2$ óra ($120$ perc), ebből $5$ perccel kevesebb: $115$ perc.
3. **Karbantartás levonása:**
   A $13:00$–$13:20$ ($20$ perc) teljes egészében beleesik a közös időbe:
   $$115 - 20 = \\mathbf{95 \\text{ perc.}}$$

*A 115 perc a karbantartás kifelejtése; a 105 perc pedig a $14:10 - 12:15$ hibás kivonásából ($2$ óra $5$ perc $= 125$ perc, mínusz $20$) ered.*`
    }
  }
};
