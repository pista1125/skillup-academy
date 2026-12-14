export default {
  id: 'M-K-26',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '3.2',
      title: 'Limonádé keverése kancsókba',
      difficulty: 5,
      scenario: 'Kata 4 pohár limonádéhoz **600 ml** vizet, **150 ml** citromlevet és **50 ml** szörpöt kever össze. A születésnapi bulira **12 pohár** limonádét készít, és **1 literes** kancsókba tölti.',
      question: 'Legalább hány **1 literes** kancsóra lesz szüksége?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 12,
        ingredients: [
          {
            name: 'Víz',
            amount: 600,
            unit: 'ml'
          },
          {
            name: 'Citromlé',
            amount: 150,
            unit: 'ml'
          },
          {
            name: 'Szörp',
            amount: 50,
            unit: 'ml'
          }
        ]
      },
      options: ['2 kancsó', '3 kancsó', '4 kancsó', '6 kancsó'],
      answer: '3 kancsó',
      keywords: ['űrtartalom', 'átváltás', 'maradékos osztás'],
      solution: `Egy adag (4 pohár) limonádé mennyisége:
600 + 150 + 50 = **800 ml**.

A 12 pohár pont 3-szor annyi, mint 4 pohár (12 : 4 = 3), ezért 3 adagra van szükség:
3 · 800 = **2 400 ml**.

Mivel 1 liter = 1 000 ml, a 2 400 ml az **2 liter és 400 ml**. Két kancsóba nem fér bele, a maradék 400 ml-nek is kell egy kancsó, így legalább **3 kancsó** szükséges.

*Vigyázz: ha csak lefelé kerekíted a 2 400 ml-t 2 literre, a 400 ml limonádé kifolyna!*`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Keverékfeladat — ezüst ötvözet',
      difficulty: 6,
      scenario: 'Egy ötvöző **80 g ezüstöt** szeretne készíteni **925‰-es** tisztaságú ezüstből. Rendelkezésre áll **999‰-es tiszta ezüst** és **700‰-es réz-ezüst keverék**.',
      question: 'Hány **gramm 999‰-es** ezüstöt kell használni?',
      visual: {
        type: 'formula',
        formula: '999x + 700(80-x) = 925 · 80',
        variables: [
          {
            name: 'x',
            desc: 'tiszta ezüst (g)'
          }
        ]
      },
      options: ['40 g', '52 g', '60 g', '75 g'],
      answer: '60 g',
      keywords: ['keverés', 'egyenlet', 'arány'],
      solution: `$999x + 700(80-x) = 925 \\cdot 80 = 74\\,000$.

$999x + 56\\,000 - 700x = 74\\,000$

$299x = 18\\,000 \\Rightarrow x \\approx 60{,}2$ g → **kb. 60 g**.`
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Sós fürdőoldat keverése',
      difficulty: 6,
      scenario: 'Egy gyógyfürdő laboratóriumában két különböző töménységű sóoldatot öntenek össze, majd tiszta vízzel hígítják a keveréket. A felhasznált mennyiségeket a táblázat mutatja.',
      question: 'Hány tömegszázalékos lesz az elkészült sóoldat?',
      visual: {
        type: 'table',
        caption: 'A keverék összetevői',
        headers: ['Összetevő', 'Tömeg (kg)', 'Sókoncentráció'],
        rows: [
          ['1. sóoldat', '15', '8%'],
          ['2. sóoldat', '25', '16%'],
          ['Tiszta víz', '10', '0%']
        ]
      },
      options: ['8%', '10,4%', '12%', '13%'],
      answer: '10,4%',
      keywords: ['keverés', 'százalékszámítás', 'arány'],
      solution: `**Oldott só tömege:**
- az 1. oldatban: $15 \\cdot 0{,}08 = 1{,}2\\text{ kg}$,
- a 2. oldatban: $25 \\cdot 0{,}16 = 4{,}0\\text{ kg}$,
- a tiszta vízben: $0\\text{ kg}$.

Összes só: $1{,}2 + 4{,}0 = 5{,}2\\text{ kg}$.

**A keverék össztömege:** $15 + 25 + 10 = 50\\text{ kg}$.

**Koncentráció:** $\\dfrac{5{,}2}{50} = 0{,}104 = \\mathbf{10{,}4\\%}$.

*A 13% akkor jön ki, ha elfelejtjük hozzáadni a 10 kg tiszta vizet ($5{,}2 : 40$); a 12% és a 8% pedig a százalékok egyszerű átlagolása.*`
    }
  }
};
