export default {
  id: 'A-K-46',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'L-alakú játszótér burkolása',
      difficulty: 6,
      scenario: 'Az ábrán egy L-alakú játszótér alaprajza látható. A gumiburkolatból **1 m²** ára **200 Ft**.',
      question: 'Mennyibe kerül a teljes játszótér leburkolása?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 7,
          h: 5
        },
        cut: {
          w: 3,
          h: 2
        },
        unit: 'm'
      },
      options: ['4800 Ft', '5800 Ft', '6400 Ft', '7000 Ft'],
      answer: '5800 Ft',
      keywords: ['terület', 'összetett alakzat', 'szorzás'],
      solution: `Először számoljuk ki a játszótér területét!

- A teljes nagy téglalap: 7 · 5 = **35 m²**.
- A kivágott sarok téglalapja 3 m széles és 5 − 3 = 2 m magas: 3 · 2 = **6 m²**.
- A játszótér területe: 35 − 6 = **29 m²**.

A burkolat ára: 29 · 200 = **5800 Ft**.

*Vigyázz: a 4800 Ft a kerülettel számolt eredmény (24 · 200), a 7000 Ft pedig a kivágott részt nem vonta le!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.3',
      title: 'Medence feltöltése',
      difficulty: 7,
      scenario: 'Egy medence alakja **téglatest**, méretei **8 m × 3 m × 1{,}5 m**. A vizet **80 liter/perc** sebességgel töltik.',
      question: 'Hány **óra** alatt telik meg **színig** a medence?',
      visual: {
        type: 'box3d',
        box: {
          l: 8,
          w: 3,
          h: 1.5
        },
        unit: 'm'
      },
      options: ['5 óra', '6 óra', '7{,}5 óra', '10 óra'],
      answer: '7{,}5 óra',
      keywords: ['térfogat', 'egységátváltás', 'idő'],
      solution: `**Térfogat:** $V = 8 \\cdot 3 \\cdot 1{,}5 = 36$ m³.

**Átváltás:** $1$ m³ $= 1000$ liter, tehát $36$ m³ $= 36\\,000$ liter.

**Idő:** $\\dfrac{36\\,000}{80} = 450$ perc $= \\dfrac{450}{60} = \\mathbf{7{,}5}$ óra.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Hengeres medence feltöltése',
      difficulty: 7,
      scenario: 'Egy kerti, henger alakú medence belső átmérője **4 m**, magassága **1,2 m**. A medencét a pereme alatt **20 cm**-rel állítják le (tehát csak **1 m** magasan töltik fel). A kerti csap percenként **40 liter** vizet ad. ($\\pi \\approx 3{,}14$)',
      question: 'Körülbelül mennyi idő alatt telik meg a medence a kívánt szintig?',
      visual: {
        type: 'cylinder',
        dLabel: 'd = 4 m',
        hLabel: 'm = 1,2 m',
        label: 'Töltési magasság: 1,0 m (40 L/perc)'
      },
      options: ['3 óra 14 perc', '5 óra 14 perc', '6 óra 17 perc', '20 óra 56 perc'],
      answer: '5 óra 14 perc',
      keywords: ['henger', 'térfogat', 'időszámítás', 'átmérő'],
      solution: `**1. Méretek:** $r = 4 : 2 = 2\\text{ m}$, a víz magassága $m = 1{,}2 - 0{,}2 = 1{,}0\\text{ m}$.

**2. A víz térfogata:**
$V = r^2 \\pi m \\approx 2^2 \\cdot 3{,}14 \\cdot 1{,}0 = 12{,}56\\text{ m}^3 = 12\\,560\\text{ liter}$.

**3. Töltési idő:**
$t = 12\\,560 : 40 = 314\\text{ perc}$.
Órára váltva ($314 = 5 \\cdot 60 + 14$): **5 óra 14 perc**.

*A 3 óra 14 perc a 314 perc téves (100-as) átváltása; a 6 óra 17 perc színültig ($1{,}2\\text{ m}$) számol; a 20 óra 56 perc sugár helyett átmérővel számol.*`
    }
  }
};
