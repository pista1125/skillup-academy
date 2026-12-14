export default {
  id: 'M-K-05',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '3.5',
      title: 'Kerti medence feltöltése',
      difficulty: 6,
      scenario: 'Bence és apukája egy **1 200 literes** kerti medencét tölt meg vízzel két tömlőből egyszerre. Bence azt mondja: „Fél óra alatt tele lesz.” Apukája szerint: „Több mint fél óra kell hozzá.”',
      question: 'Kinek van **igaza**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék tömlő',
            formula: '15 liter / perc'
          },
          {
            label: 'Zöld tömlő',
            formula: '25 liter / perc'
          },
          {
            label: 'Medence',
            formula: '1 200 liter'
          }
        ]
      },
      options: [
        'Bencének van igaza, pontosan 30 perc alatt tele lesz.',
        'Apukájának van igaza, mert 48 perc kell hozzá.',
        'Apukájának van igaza, mert 40 perc kell hozzá.',
        'Egyiküknek sincs igaza, mert már 20 perc alatt tele lesz.'
      ],
      answer: 'Bencének van igaza, pontosan 30 perc alatt tele lesz.',
      keywords: ['űrtartalom', 'idő', 'állítás értékelése'],
      solution: `A két tömlőből együtt percenként 15 + 25 = **40 liter** víz folyik a medencébe.

Fél óra = **30 perc**. Ennyi idő alatt: 30 · 40 = **1 200 liter** víz folyik be.

Vagyis a medence pontosan 30 perc (fél óra) alatt megtelik, tehát **Bencének van igaza**.

*Vigyázz: a 40 a percenkénti liter mennyisége, nem a percek száma (1 200 : 40 = 30 perc)!*`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '3.5',
      title: 'Medence feltöltése két csapból',
      difficulty: 6,
      scenario: 'Egy **12 m³**-es strandmedencét töltünk. Az **A csap** percenként **8 liter**, a **B csap** percenként **12 liter** vizet ad. Először csak az A csapot nyitjuk meg **30 percre**, majd **mindkettőt** egyszerre nyitva hagyjuk.',
      question: 'Összesen hány perc alatt telik meg a medence?',
      visual: {
        type: 'pool',
        volumeM3: 12,
        flowLmin: 20
      },
      answer: '618 perc',
      keywords: ['mértékegység-átváltás', 'műveletsor', 'idő'],
      solution: `**Lépésenként:**

1. **Teljes térfogat literben:** $12$ m³ $= 12\\,000$ liter.
2. **Az A csap 30 perc alatt:** $8 \\cdot 30 = 240$ liter.
3. **Még hátralévő:** $12\\,000 - 240 = 11\\,760$ liter.
4. **Két csap együtt:** $8 + 12 = 20$ L/perc. Szükséges idő: $11\\,760 \\div 20 = 588$ perc.
5. **Összesen:** $30 + 588 = \\mathbf{618}$ perc.`
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '3.2',
      title: 'Medence feltöltése szivárgással',
      difficulty: 6,
      scenario: 'Egy **18 m³**-es kerti medence jelenleg pontosan a **negyedéig** van vízzel. Két kerti tömlővel egyszerre kezdik tölteni: az egyik **45 liter/perc**, a másik **30 liter/perc** vízhozamú. A töltés közben egy hibás leeresztőszelepen percenként **15 liter** víz szivárog el.',
      question: 'Mennyi idő múlva lesz színültig tele a medence?',
      visual: {
        type: 'pool',
        volumeM3: 18,
        flowLmin: 75
      },
      options: ['3 óra', '3 óra 45 perc', '4 óra', '5 óra'],
      answer: '3 óra 45 perc',
      keywords: ['térfogat', 'mértékegység-átváltás', 'vízhozam'],
      solution: `1. **Hiányzó víz mennyisége:** a medence $\\frac{3}{4}$ része üres:
   $$\\frac{3}{4} \\cdot 18 \\text{ m}^3 = 13{,}5 \\text{ m}^3 = 13\\,500 \\text{ liter.}$$
2. **Nettó töltési sebesség:**
   $$45 + 30 - 15 = 60 \\text{ liter/perc.}$$
3. **Szükséges idő:**
   $$13\\,500 : 60 = 225 \\text{ perc} = \\mathbf{3 \\text{ óra } 45 \\text{ perc.}}$$

*A 3 óra a szivárgás elhagyásából ($13\\,500 : 75$), az 5 óra pedig abból adódik, ha a teljes 18 m³-rel számolunk ($18\\,000 : 60$).*`
    }
  }
};
