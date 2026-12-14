export default {
  id: 'H-A-32',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Két csónakkölcsönző összehasonlítása',
      difficulty: 6,
      scenario: 'A strandon két kölcsönzőből lehet csónakot bérelni. Gáborék **4 órára** szeretnének csónakot kivenni.',
      question: 'Mennyivel **olcsóbb** a kedvezőbb kölcsönző 4 órára?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék Csónak',
            formula: '800 Ft alap + 500 Ft / óra'
          },
          {
            label: 'Sárga Csónak',
            formula: '200 Ft alap + 700 Ft / óra'
          }
        ]
      },
      options: ['100 Ft-tal', '200 Ft-tal', '400 Ft-tal', '600 Ft-tal'],
      answer: '200 Ft-tal',
      keywords: ['összehasonlítás', 'hozzárendelési szabály', 'különbség'],
      solution: `Számoljuk ki mindkét kölcsönző díját 4 órára:
- Kék Csónak: 800 + 4 · 500 = 800 + 2 000 = **2 800 Ft**
- Sárga Csónak: 200 + 4 · 700 = 200 + 2 800 = **3 000 Ft**

A kettő különbsége: 3 000 − 2 800 = **200 Ft-tal** olcsóbb a Kék Csónak.

*Vigyázz: nem elég csak az alapdíjakat összehasonlítani!*`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Telefondíj — 100 perc',
      difficulty: 4,
      scenario: 'Havi alapdíj: **5000 Ft**, perc: **8 Ft**.',
      question: 'Mennyi a **100 perces** hónap havidíja?',
      visual: {
        type: 'formula',
        formula: 'havidíj = 5000 + 8 · p',
        variables: [
          {
            name: 'p',
            desc: 'percek'
          }
        ],
        example: {
          p: 100
        }
      },
      options: ['5700', '5800', '5900', '6300'],
      answer: '5800',
      keywords: ['hozzárendelés', 'behelyettesítés'],
      solution: '$5000 + 8 \\cdot 100 = 5000 + 800 = 5800$ Ft.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '2.1',
      title: 'Gyümölcslevek árának összetétele',
      difficulty: 5,
      scenario: 'A diagram egy-egy liter narancslé és almalé bolti árának százalékos összetételét mutatja. Egy liter narancslé bolti ára **650 Ft**, egy liter almalé bolti ára **550 Ft**.',
      question: 'Mennyivel nagyobb forintban a narancslé **Adók és haszon** része, mint az almaléé?',
      visual: {
        type: 'groupedBar',
        yLabel: 'Arány (%)',
        yMax: 60,
        categories: ['Gyümölcs + gyártás', 'Csomagolás', 'Adók és haszon'],
        series: [
          {
            name: 'Narancslé (650 Ft)',
            color: '#f59e0b',
            values: [46, 18, 36]
          },
          {
            name: 'Almalé (550 Ft)',
            color: '#16a34a',
            values: [38, 22, 40]
          }
        ]
      },
      options: ['14 Ft', '24 Ft', '36 Ft', '100 Ft'],
      answer: '14 Ft',
      keywords: ['diagram leolvasása', 'százalékérték', 'összehasonlítás'],
      solution: `Olvassuk le az „Adók és haszon” oszlopokat: a narancslénél **36%**, az almalénél **40%**.

Számoljuk ki a forintértékeket:
- Narancslé: $650 \\cdot 0{,}36 = 234\\text{ Ft}$,
- Almalé: $550 \\cdot 0{,}40 = 220\\text{ Ft}$.

A különbség:
$$234 - 220 = \\mathbf{14}\\text{ Ft}.$$

*Sokan azért tévednek, mert látják, hogy az almalénél 40% > 36%, de a két százaléknak eltérő az alapja (650 Ft és 550 Ft). A 100 Ft a teljes bolti árak különbsége.*`
    }
  }
};
