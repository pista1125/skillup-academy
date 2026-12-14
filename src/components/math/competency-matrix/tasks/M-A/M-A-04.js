export default {
  id: 'M-A-04',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'Nappali falának festése',
      difficulty: 4,
      scenario: 'A nappali téglalap alakú fala **6 m** széles és **3 m** magas. Egy doboz festék **6 m²** fal lefestésére elég.',
      question: 'Hány doboz festékre van szükség a teljes falhoz?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 3,
        label: 'nappali fala',
        fill: '#e0f2fe',
        unit: 'm'
      },
      options: ['2 doboz', '3 doboz', '4 doboz', '6 doboz'],
      answer: '3 doboz',
      keywords: ['terület', 'téglalap', 'osztás'],
      solution: `Számítsuk ki a fal területét:
6 · 3 = **18 m²**.

Mivel egy doboz 6 m²-re elég, osszuk el:
18 : 6 = **3 doboz**.

*Vigyázz: most a területre volt szükségünk, nem a kerületre (6 + 3 + 6 + 3 = 18 m véletlenül ugyanannyi, de festéshez mindig területet számolunk).*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'Szoba festése',
      difficulty: 4,
      scenario: 'Egy téglalap alakú szoba alapterülete **3 m × 4 m**. A mennyezetet ki kell festeni. Egy doboz festékkel **6 m²** felület festhető le.',
      question: 'Legkevesebb hány doboz festékre van szükség?',
      visual: {
        type: 'rectangle',
        widthM: 3,
        heightM: 4,
        label: 'Mennyezet alaprajza',
        fill: '#fef3c7'
      },
      options: ['1 doboz', '2 doboz', '3 doboz', '4 doboz'],
      answer: '2 doboz',
      keywords: ['terület', 'osztás', 'kerekítés értelmezés szerint'],
      solution: `**Terület, majd doboz-szám:**

1. Terület: $3 \\cdot 4 = 12$ m².
2. Osztás: $\\dfrac{12}{6} = 2$ doboz.

**A helyes válasz: 2 doboz.** (Pontosan kijön.)`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'Hengeres fémtartály festése',
      difficulty: 6,
      scenario: 'Egy mezőgazdasági telepen egy **2 m sugarú**, **5 m magas** függőleges henger alakú fémtartály **palástját és felső lapját** festik le rozsdagátló festékkel ($\\pi \\approx 3{,}14$). Egy doboz festék **12 m²** felületre elegendő, és egy doboz ára **6 800 Ft**.',
      question: 'Mennyibe kerül a szükséges festék, ha csak egész dobozokat lehet vásárolni?',
      visual: {
        type: 'cylinder',
        rLabel: 'r = 2 m',
        hLabel: 'm = 5 m',
        label: 'Fémtartály (palást + felső lap)'
      },
      options: ['40 800 Ft', '42 704 Ft', '47 600 Ft', '54 400 Ft'],
      answer: '47 600 Ft',
      keywords: ['henger', 'palást', 'felszín', 'felfelé kerekítés'],
      solution: `**Festendő felület:**
- Palást: $A_p = 2 \\cdot r \\cdot \\pi \\cdot m = 2 \\cdot 2 \\cdot 3{,}14 \\cdot 5 = 62{,}8\\text{ m}^2$.
- Felső körlap: $A_t = r^2 \\cdot \\pi = 2^2 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$.
- Összesen: $62{,}8 + 12{,}56 = 75{,}36\\text{ m}^2$.

**Dobozok száma:** $75{,}36 : 12 = 6{,}28 \\to \\mathbf{7\\text{ doboz}}$ (felfelé kell kerekíteni, mert 6 doboz nem elég).

**Költség:** $7 \\cdot 6\\,800 = \\mathbf{47\\,600}$ Ft.

*A 40 800 Ft (6 doboz) lefelé kerekítésből vagy a tető elhagyásából adódik, az 54 400 Ft (8 doboz) pedig akkor, ha az alsó lapot is lefestenénk.*`
    }
  }
};
