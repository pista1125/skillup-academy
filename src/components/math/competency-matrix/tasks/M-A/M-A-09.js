export default {
  id: 'M-A-09',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '2.1',
      title: 'Liszt kimérése mérlegen',
      difficulty: 2,
      scenario: 'Zsófi **1 kg** (1 000 g) lisztet szeretne kimérni a süteményhez. A mérleg most az ábrán látható mennyiséget mutatja.',
      question: 'Hány gramm lisztet kell még a tálba öntenie?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        value: 650,
        unit: 'g',
        label: 'A tálban lévő liszt tömege'
      },
      options: ['250 g', '350 g', '450 g', '650 g'],
      answer: '350 g',
      keywords: ['skála', 'mérleg', 'tömeg', 'kivonás'],
      solution: `A mérleg **650 g**-ot mutat, Zsófinak pedig **1 000 g**-ra van szüksége.

Számoljuk ki a hiányzó mennyiséget:
1 000 − 650 = **350 g**.

*Vigyázz: 650 + 450 már 1 100 g lenne — a tízesekre különösen figyelj!*`
    },
    6: {
      contentSub: '1.3.1',
      thinkingSub: '2.1',
      title: 'Főző-hőmérő',
      difficulty: 3,
      scenario: 'A konyhai hőmérő skáláját nézed a pecsenye sütésekor. Az ideális maghőmérséklet **82 °C**.',
      question: 'Hány fokkal **kevesebb** az ideálisnál a most mutatott érték?',
      visual: {
        type: 'scale',
        min: 0,
        max: 120,
        step: 10,
        unit: '°C',
        value: 68,
        label: 'Jelenlegi maghőmérséklet'
      },
      options: ['12 °C', '14 °C', '18 °C', '22 °C'],
      answer: '14 °C',
      keywords: ['skála', 'kivonás'],
      solution: `**Skála + kivonás:**

1. Leolvasás: a mutató **68 °C**-ot jelez.
2. Különbség: $82 - 68 = 14$ °C.

**14 °C-kal alacsonyabb az ideálisnál.**`
    },
    8: {
      contentSub: '1.3.1',
      thinkingSub: '2.1',
      title: 'Gyümölcsturmix a mérőpohárban',
      difficulty: 3,
      scenario: 'Dóra négy összetevőből készít gyümölcsturmixot; az oszlopdiagram az egyes alapanyagok mennyiségét mutatja milliliterben. Az elkészült italt egy **800 ml-es** mérőpohárba önti, amelynek skálája **50 ml-enként** van beosztva.',
      question: 'Hány osztásnyi hely marad **üresen** a mérőpohár tetejéig?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Narancslé',
            value: 180,
            color: '#f59e0b'
          },
          {
            label: 'Almalé',
            value: 140,
            color: '#22c55e'
          },
          {
            label: 'Joghurt',
            value: 130,
            color: '#3b82f6'
          },
          {
            label: 'Víz',
            value: 100,
            color: '#06b6d4'
          }
        ],
        yLabel: 'ml',
        yMax: 200
      },
      options: ['4 osztás', '5 osztás', '11 osztás', '16 osztás'],
      answer: '5 osztás',
      keywords: ['oszlopdiagram', 'skála', 'összeadás'],
      solution: `**Összes összetevő:**
$180 + 140 + 130 + 100 = 550\\text{ ml}$.

**Üresen maradó térfogat:**
$800 - 550 = 250\\text{ ml}$.

**Osztások száma (50 ml/osztás):**
$250 : 50 = \\mathbf{5}$ osztás.

*A 11 osztás a megtöltött rész ($550 : 50$), a 16 osztás pedig a teljes 800 ml-es mérőpohár beosztásainak száma.*`
    }
  }
};
