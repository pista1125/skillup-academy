export default {
  id: 'H-K-24',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Kerti medence feltöltése',
      difficulty: 6,
      scenario: 'Egy **600 literes** kerti medencét két slaggal egyszerre töltenek fel. A kék slagból percenként **15 liter**, a zöld slagból percenként **25 liter** víz folyik.',
      question: 'Hány **perc** alatt telik meg a medence?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék slag',
            formula: '15 liter / perc'
          },
          {
            label: 'Zöld slag',
            formula: '25 liter / perc'
          },
          {
            label: 'Medence',
            formula: '600 liter'
          }
        ]
      },
      options: ['12 perc', '15 perc', '24 perc', '40 perc'],
      answer: '15 perc',
      keywords: ['közös munka', 'űrtartalom', 'idő'],
      solution: `Számoljuk ki, mennyi víz folyik a medencébe **1 perc** alatt, ha mindkét slag nyitva van!
15 + 25 = **40 liter** percenként.

Ennyi perc alatt telik meg a 600 literes medence:
600 : 40 = **15 perc**.

Ellenőrzés: 15 perc alatt a kék slagból 15 · 15 = 225 liter, a zöldből 15 · 25 = 375 liter folyik; együtt 225 + 375 = 600 liter.

*Vigyázz: a 40 perc csak a kék slaggal, a 24 perc pedig csak a zöld slaggal való töltés ideje!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Medence feltöltése',
      difficulty: 6,
      scenario: 'Két csap együtt tölt fel egy medencét. Az egyik egymaga **6 óra** alatt tölti meg, a másik **4 óra** alatt.',
      question: 'Hány **óra** alatt töltik meg együtt a medencét?',
      visual: {
        type: 'formula',
        formula: '1/t = 1/t_1 + 1/t_2',
        variables: [
          {
            name: 't_1',
            desc: '6 óra'
          },
          {
            name: 't_2',
            desc: '4 óra'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['2', '2,2', '2,4', '3'],
      answer: '2,4',
      keywords: ['egyenlet', 'munka'],
      solution: '$\\frac{1}{t} = \\frac{1}{6} + \\frac{1}{4} = \\frac{5}{12}$ → $t = \\mathbf{2{,}4}$ óra.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Medence töltése nyitott lefolyóval',
      difficulty: 7,
      scenario: 'Egy üres, **18 m³**-es medencébe a vastag csapból percenként **60 liter**, a vékonyabb csapból percenként **40 liter** víz folyik. A nyitva felejtett lefolyón percenként **25 liter** víz távozik. Mindkét csapot egyszerre nyitják meg, majd pontosan **2 óra múlva** észreveszik és elzárják a lefolyót.',
      question: 'A lefolyó elzárásától számítva még hány percig kell tölteni a medencét, hogy színültig megteljen?',
      visual: {
        type: 'pool',
        volumeM3: 18,
        flowLmin: 100
      },
      options: ['60 perc', '90 perc', '120 perc', '180 perc'],
      answer: '90 perc',
      keywords: ['térfogat-átváltás', 'töltési sebesség', 'többlépéses folyamat'],
      solution: `**1. Térfogat literben:**
$$18\\text{ m}^3 = 18\\,000\\text{ liter}.$$

**2. Vízmennyiség az első 2 óra (120 perc) után:**
Nyitott lefolyóval a nettó töltés $60 + 40 - 25 = 75\\text{ L/perc}$.
$$120 \\cdot 75 = 9\\,000\\text{ liter}.$$

**3. Hátralévő térfogat és idő zárt lefolyóval:**
Hátravan: $18\\,000 - 9\\,000 = 9\\,000\\text{ liter}$.
Zárt lefolyóval a töltés $60 + 40 = 100\\text{ L/perc}$:
$$\\frac{9\\,000}{100} = \\mathbf{90\\text{ perc}}.$$

*A 120 perc akkor adódik, ha a második szakaszban is $75\\text{ L/perc}$-cel számolunk; a 60 perc pedig akkor, ha az első 2 órában megfeledkezünk a lefolyó veszteségéről.*`
    }
  }
};
