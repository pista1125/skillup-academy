export default {
  id: 'S-A-47',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Kedvenc gyümölcsök',
      difficulty: 4,
      scenario: 'A 4.a osztályban megkérdezték a gyerekeket, ki szereti az almát és ki a körtét. Az eredményeket a Venn-diagram mutatja.',
      question: 'Hány tanuló szereti **legalább az egyik** gyümölcsöt (az almát vagy a körtét, vagy mindkettőt)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Alma',
            color: '#ef4444'
          },
          {
            label: 'Körte',
            color: '#eab308'
          }
        ],
        regions: {
          onlyA: 9,
          both: 7,
          onlyB: 6,
          neither: 2
        }
      },
      options: ['15 tanuló', '16 tanuló', '22 tanuló', '24 tanuló'],
      answer: '22 tanuló',
      keywords: ['Venn-diagram', 'unió', 'halmaz'],
      solution: `A „legalább az egyik” azt jelenti, hogy a két körön belüli összes tanulót összeadjuk:

- csak almát szereti: 9 fő
- mindkettőt szereti: 7 fő
- csak körtét szereti: 6 fő

Összesen: 9 + 7 + 6 = **22 tanuló**.

*Vigyázz: a körökön kívüli 2 tanuló egyik gyümölcsöt sem szereti, őket nem szabad beleszámolni!*`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Gyümölcsfák — Venn',
      difficulty: 4,
      scenario: 'Egy kertben **20** fa gyümölcsöt ad, **15** virágzik, **12** mindkettő.',
      question: 'Hány fa **vagy gyümölcsöt ad, vagy virágzik** (nem feltétlenül mindkettő)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Gyümölcs',
            color: '#ef4444'
          },
          {
            label: 'Virág',
            color: '#ec4899'
          }
        ],
        regions: {
          onlyA: 8,
          onlyB: 3,
          both: 12,
          neither: 0
        },
        universe: 23
      },
      options: ['20', '23', '27', '35'],
      answer: '23',
      keywords: ['unió', 'Venn'],
      solution: `**Unió:** $|G \\cup V| = 20 + 15 - 12 = \\mathbf{23}$.

**A helyes válasz: 23.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '2.4',
      title: 'Nyári tábor — százalékos Venn-diagram',
      difficulty: 6,
      scenario: 'Egy 150 fős nyári táborban a gyerekek 64%-a tud úszni, 52%-a tud kerékpározni, 10%-uk pedig egyik sportot sem űzi.',
      question: 'Hány táborozó tud úszni is és kerékpározni is?',
      visual: {
        type: 'venn',
        universe: 150,
        sets: [
          {
            label: 'Úszás (64%)',
            color: '#0891b2'
          },
          {
            label: 'Kerékpár (52%)',
            color: '#16a34a'
          }
        ],
        regions: {
          both: '?',
          neither: '10%'
        }
      },
      options: ['24 fő', '36 fő', '39 fő', '54 fő'],
      answer: '39 fő',
      keywords: ['Venn-diagram', 'százalék', 'metszet'],
      solution: `Legalább az egyik sportot űzők aránya:

$$100\\% - 10\\% = 90\\%$$

A mindkét sportot űzők (metszet) aránya:

$$64\\% + 52\\% - 90\\% = 116\\% - 90\\% = 26\\%$$

Létszámra átszámítva (150 főnek a 26%-a):

$$150 \\cdot 0{,}26 = \\mathbf{39} \\text{ fő}$$

*A 24 fő akkor jön ki, ha a 10%-ot nem vonjuk ki ($116\\% - 100\\% = 16\\%$, és $150 \\cdot 0{,}16 = 24$).*`
    }
  }
};
