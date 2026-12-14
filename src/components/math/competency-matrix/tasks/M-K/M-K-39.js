export default {
  id: 'M-K-39',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '3.2',
      title: 'Csokoládé megosztása',
      difficulty: 5,
      scenario: 'Egy tábla csokoládé **24 kockából** áll. Nóra megeszi az egész tábla **harmadát**, öccse pedig az egész tábla **negyedét**.',
      question: 'Hány kocka csokoládé **marad** meg?',
      visual: {
        type: 'figure',
        width: 6,
        height: 4,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [6, 0],
              [6, 4],
              [0, 4]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          }
        ]
      },
      options: ['6 kocka', '10 kocka', '12 kocka', '14 kocka'],
      answer: '10 kocka',
      keywords: ['törtrész', 'harmad', 'negyed'],
      solution: `Számoljuk ki külön-külön, ki hány kockát evett meg a 24 kockás táblából:
- Nóra (harmada): 24 : 3 = **8 kocka**
- Öccse (negyede): 24 : 4 = **6 kocka**

Együtt megettek: 8 + 6 = **14 kockát**.
Megmaradt: 24 − 14 = **10 kocka**.

*Vigyázz: a 14 az elfogyasztott kockák száma, a kérdés viszont a megmaradt csokira vonatkozik!*`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Keverési feladat — gyümölcslé',
      difficulty: 7,
      scenario: 'Egy **6 L**-es kancsóban **narancslé 30%-os koncentrációjú** (víz + narancs). Hozzáöntünk **4 L tiszta narancslevet**.',
      question: 'Mennyi lesz az új keverék **narancskoncentrációja**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredeti narancs',
            formula: '6 × 0.30',
            result: '1.8 L'
          },
          {
            label: 'Hozzáadott',
            formula: '4 L',
            result: '4.0 L'
          },
          {
            label: 'Összes térfogat',
            formula: '6 + 4',
            result: '10 L'
          }
        ]
      },
      options: ['38%', '50%', '58%', '70%'],
      answer: '58%',
      keywords: ['keverés', 'arány', 'százalék'],
      solution: `Eredeti narancs: $6 \\cdot 0{,}3 = 1{,}8$ L.

Új narancs összesen: $1{,}8 + 4 = 5{,}8$ L, teljes: $10$ L.

$5{,}8 / 10 = \\mathbf{58\\%}$.`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Víztartály feltöltésének teljes költsége',
      difficulty: 7,
      scenario: 'Egy kertészet henger alakú víztartályának átmérője **2 m**, magassága **3 m** ($\\pi \\approx 3{,}14$). A tartály jelenleg pontosan **egyharmadáig** van tele. A hiányzó részt egy **20 liter/perc** hozamú szivattyúval töltik fel, amely működés közben **240 Ft/óra** áramot fogyaszt, a víz díja pedig **500 Ft/m³**.',
      question: 'Mennyibe kerül összesen a tartály színültig töltése (vízdíj és áramköltség együtt)?',
      visual: {
        type: 'cylinder',
        dLabel: '2 m',
        hLabel: '3 m',
        label: 'Henger alakú víztartály (1/3-ig tele)'
      },
      options: ['3 140 Ft', '4 396 Ft', '6 594 Ft', '17 584 Ft'],
      answer: '4 396 Ft',
      keywords: ['henger', 'térfogat', 'űrtartalom', 'költségszámítás'],
      solution: `**1. A tartály térfogata:** az átmérő $d = 2\\text{ m}$, így a sugár $r = 1\\text{ m}$.
$$V = r^2 \\cdot \\pi \\cdot h = 1^2 \\cdot 3{,}14 \\cdot 3 = 9{,}42\\text{ m}^3.$$

**2. A pótolandó vízmennyiség** (a tartály $\\frac{2}{3}$ része):
$$V_{\\text{pótol}} = \\dfrac{2}{3} \\cdot 9{,}42 = 6{,}28\\text{ m}^3 = 6\\,280\\text{ liter}.$$

**3. Vízdíj:** $6{,}28 \\cdot 500 = 3\\,140\\text{ Ft}$.

**4. Szivattyúzási idő és áramköltség:**
$$t = 6\\,280 : 20 = 314\\text{ perc}.$$
Mivel $240\\text{ Ft/óra} = 240 : 60 = 4\\text{ Ft/perc}$, az áramköltség: $314 \\cdot 4 = 1\\,256\\text{ Ft}$.

**Összesen:** $3\\,140 + 1\\,256 = \\mathbf{4\\,396\\text{ Ft}}$.

*A 3 140 Ft csak a vízdíj; a 6 594 Ft a teljes üres tartály feltöltési költsége; a 17 584 Ft pedig az átmérő és a sugár összekeveréséből ($r = 2\\text{ m}$) ered.*`
    }
  }
};
