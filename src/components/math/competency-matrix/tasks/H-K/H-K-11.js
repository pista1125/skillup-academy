export default {
  id: 'H-K-11',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '3.2',
      title: 'Mikor éri utol Zsófi Dávidot?',
      difficulty: 6,
      scenario: 'Dávidnak most **2 400 Ft**-ja van, és minden héten **300 Ft**-ot tesz hozzá. Zsófinak most **1 200 Ft**-ja van, de ő minden héten **600 Ft**-ot tesz félre.',
      question: 'Hány **hét** múlva lesz pontosan **ugyanannyi** pénzük?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Dávid',
            formula: '2 400 Ft + hetente 300 Ft'
          },
          {
            label: 'Zsófi',
            formula: '1 200 Ft + hetente 600 Ft'
          }
        ]
      },
      options: ['2 hét múlva', '3 hét múlva', '4 hét múlva', '6 hét múlva'],
      answer: '4 hét múlva',
      keywords: ['utolérés', 'takarékoskodás', 'különbség csökkenése'],
      solution: `Nézzük meg, mekkora a különbség most, és mennyivel csökken hetente!

- Induláskor Dávidnak 2 400 − 1 200 = **1 200 Ft-tal** többje van.
- Hetente Zsófi 600 − 300 = **300 Ft-tal** többet tesz félre, tehát ennyivel csökkenti a lemaradását.

Hány hét alatt dolgozza le az 1 200 Ft-os különbséget?
1 200 : 300 = **4 hét** múlva.

Ellenőrzés 4 hét múlva:
- Dávid: 2 400 + 4 · 300 = 2 400 + 1 200 = 3 600 Ft
- Zsófi: 1 200 + 4 · 600 = 1 200 + 2 400 = 3 600 Ft

*Vigyázz: ne 600-zal oszd el az 1 200-at, mert közben Dávid pénze is nő hetente 300 Ft-tal!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Órák tanulás × Jegy',
      difficulty: 6,
      scenario: 'A pontdiagram órák tanulás és jegy kapcsolatát mutatja.',
      question: 'Milyen az összefüggés?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Órák tanulás',
        yLabel: 'Jegy',
        xMin: 0,
        xMax: 10,
        yMin: 1,
        yMax: 5,
        points: [
          {
            x: 0,
            y: 2
          },
          {
            x: 1,
            y: 2.5
          },
          {
            x: 2,
            y: 3
          },
          {
            x: 3,
            y: 3.5
          },
          {
            x: 4,
            y: 4
          },
          {
            x: 5,
            y: 4.2
          },
          {
            x: 6,
            y: 4.5
          },
          {
            x: 7,
            y: 4.8
          },
          {
            x: 8,
            y: 5
          }
        ]
      },
      options: ['Több tanulás → jobb jegy', 'Órák nő → Jegy csökken', 'Nincs kapcsolat', 'Fordított arány'],
      answer: 'Több tanulás → jobb jegy',
      keywords: ['pontdiagram', 'összefüggés'],
      solution: 'A pontok trendje: **Több tanulás → jobb jegy**.'
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '3.2',
      title: 'Két taxitársaság reptéri tarifája',
      difficulty: 6,
      scenario: 'Gábor oda-vissza taxival megy a reptérre, ugyanazzal a társasággal. A **Villám Taxi** mindkét útra felszámolja a **900 Ft** alapdíjat, a kilométerdíja **450 Ft/km**. A **Zöld Taxi** egy órán belüli visszaút esetén csak egyszer számol fel **3 000 Ft** oda-vissza alapdíjat, a kilométerdíja pedig **400 Ft/km**.',
      question: 'Hány kilométeres egyirányú reptéri távolság esetén kerül pontosan ugyanannyiba az oda-vissza út a két társaságnál?',
      visual: {
        type: 'table',
        caption: 'Taxitarifák oda-vissza útra',
        headers: ['Társaság', 'Alapdíj (oda-vissza)', 'Km-díj'],
        rows: [
          ['Villám Taxi', '2 · 900 Ft = 1 800 Ft', '450 Ft/km'],
          ['Zöld Taxi', '3 000 Ft (egyszeri)', '400 Ft/km']
        ]
      },
      options: ['12 km', '15 km', '24 km', '42 km'],
      answer: '12 km',
      keywords: ['lineáris függvény', 'metszéspont', 'tarifa', 'egyenlet'],
      solution: `Jelölje $x$ az **egyirányú** távolságot (km). Az oda-vissza út hossza $2x\\text{ km}$.

- **Villám Taxi teljes ára:** $2 \\cdot 900 + 450 \\cdot 2x = 1800 + 900x$.
- **Zöld Taxi teljes ára:** $3000 + 400 \\cdot 2x = 3000 + 800x$.

**Egyenlőség:**
$$1800 + 900x = 3000 + 800x$$
$$100x = 1200 \\Rightarrow x = \\mathbf{12\\text{ km}}.$$

*A 24 km az oda-vissza megtett teljes táv (ha elfelejtjük elosztani 2-vel), a 42 km pedig akkor jön ki, ha a Villám Taxinál csak egyetlen 900 Ft-os alapdíjjal számolunk.*`
    }
  }
};
