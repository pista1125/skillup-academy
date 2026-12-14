export default {
  id: 'A-K-48',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Ajándékdoboz átkötése szalaggal',
      difficulty: 6,
      scenario: 'Egy kocka alakú ajándékdoboz éle **15 cm**. Keresztben körbekötjük szalaggal (kétszer kerüli meg a dobozt az alján, a tetején és az oldallapjain), a tetején pedig még **20 cm** szalag kell a masnira.',
      question: 'Hány **cm** szalagra van szükség összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 15,
          w: 15,
          h: 15
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['80 cm', '120 cm', '140 cm', '180 cm'],
      answer: '140 cm',
      keywords: ['kocka', 'élek', 'kerület'],
      solution: `Számoljuk meg, hányszor fut végig a szalag egy 15 cm-es lapon!

- Egy körbekötés 4 lapon halad át (teteje, jobb oldala, alja, bal oldala): 4 · 15 = **60 cm**.
- A keresztben átkötéshez két ilyen kör kell: 2 · 60 = **120 cm**.
- Ehhez jön a masni: 120 + 20 = **140 cm**.

*Vigyázz: aki a masnit elfelejti, 120 cm-t kap; aki az alját és a hátsó oldalakat kihagyja, 80 cm-t!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Ajándékcsomag — selyemszalag',
      difficulty: 7,
      scenario: `Egy kocka alakú ajándékdoboz éle **12 cm**. Körbekötjük selyemszalaggal:

- a szalag **mindkét lapközéppárt** körbefogja (vízszintes és függőleges síkban),
- a tetején egy **20 cm hosszú** masni készül.`,
      question: 'Hány cm szalag kell összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 12,
          w: 12,
          h: 12
        },
        cubeEdge: 12,
        unit: 'cm'
      },
      options: ['68 cm', '96 cm', '116 cm', '140 cm'],
      answer: '116 cm',
      keywords: ['kerület', 'kocka', 'összetett'],
      solution: `**Egy kör** a kocka körül: $4 \\cdot 12 = 48$ cm.

**Két egymásra merőleges kör:** $2 \\cdot 48 = 96$ cm.

**Masni:** $+20$ cm.

**Összesen:** $96 + 20 = \\mathbf{116}$ cm.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Selyemszalag henger alakú dobozra',
      difficulty: 4,
      scenario: 'Egy henger alakú ajándékdoboz átmérője **30 cm**, magassága **20 cm**. Két, egymásra merőleges selyemszalaggal kötik át (mindkettő végigmegy a doboz tetején, alján és két szemközti oldalán), a tetején lévő masnihoz pedig még **45 cm** szalagot hagynak rá.',
      question: 'Összesen hány centiméter szalag szükséges a doboz átkötéséhez?',
      visual: {
        type: 'cylinder',
        dLabel: 'd = 30 cm',
        hLabel: 'm = 20 cm',
        label: 'Két merőleges szalag + 45 cm masni'
      },
      options: ['145 cm', '185 cm', '200 cm', '245 cm'],
      answer: '245 cm',
      keywords: ['henger', 'átmérő', 'kerületi gondolkodás'],
      solution: `**1. Egy szalag hossza (egy teljes kör a dobozon):**
A tetőn és az alján egy-egy átmérő ($2 \\cdot 30\\text{ cm}$), a két szemközti oldalon egy-egy magasság ($2 \\cdot 20\\text{ cm}$):
$2 \\cdot 30 + 2 \\cdot 20 = 60 + 40 = 100\\text{ cm}$.

**2. Két egymásra merőleges szalag + masni:**
$2 \\cdot 100 + 45 = \\mathbf{245\\text{ cm}}$.

*A 145 cm csak egyetlen szalaggal számol, a 200 cm kihagyja a masnit, a 185 cm pedig átmérő helyett sugárral ($15\\text{ cm}$) számol.*`
    }
  }
};
