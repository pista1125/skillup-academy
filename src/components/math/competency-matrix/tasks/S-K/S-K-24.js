export default {
  id: 'S-K-24',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '3.6',
      title: 'Melyik dobozban van a csoki?',
      difficulty: 7,
      scenario: `Három zárt doboz közül **pontosan az egyikben** van csoki. A dobozokon lévő feliratok közül **csak egy igaz**, a másik kettő hamis:
- **Piros doboz:** „A csoki ebben a dobozban van.”
- **Kék doboz:** „A csoki nem ebben a dobozban van.”
- **Zöld doboz:** „A csoki nem a piros dobozban van.”`,
      question: 'Melyik dobozban van a csoki?',
      visual: {
        type: 'figure',
        width: 10,
        height: 3.4,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.4, 0.4],
              [3.1, 0.4],
              [3.1, 2.4],
              [0.4, 2.4]
            ],
            fill: '#fee2e2',
            stroke: '#dc2626',
            label: '?'
          },
          {
            kind: 'polygon',
            points: [
              [3.65, 0.4],
              [6.35, 0.4],
              [6.35, 2.4],
              [3.65, 2.4]
            ],
            fill: '#dbeafe',
            stroke: '#2563eb',
            label: '?'
          },
          {
            kind: 'polygon',
            points: [
              [6.9, 0.4],
              [9.6, 0.4],
              [9.6, 2.4],
              [6.9, 2.4]
            ],
            fill: '#dcfce7',
            stroke: '#16a34a',
            label: '?'
          },
          {
            kind: 'text',
            at: [1.75, 2.9],
            text: 'Piros doboz',
            size: 12,
            color: '#dc2626'
          },
          {
            kind: 'text',
            at: [5, 2.9],
            text: 'Kék doboz',
            size: 12,
            color: '#2563eb'
          },
          {
            kind: 'text',
            at: [8.25, 2.9],
            text: 'Zöld doboz',
            size: 12,
            color: '#16a34a'
          }
        ]
      },
      options: ['A piros dobozban', 'A kék dobozban', 'A zöld dobozban', 'Nem lehet eldönteni'],
      answer: 'A kék dobozban',
      keywords: ['igazmondó rejtvény', 'logika', 'esetvizsgálat'],
      solution: `Próbáljuk ki mind a három lehetőséget, és számoljuk meg, hány felirat igaz!

1. **Ha a pirosban van:** a Piros felirat igaz, a Kék is igaz (tényleg nincs a kékben), a Zöld hamis → **2 igaz** (nem jó!).
2. **Ha a kékben van:** a Piros hamis, a Kék hamis (hiszen ott van!), a Zöld igaz (tényleg nincs a pirosban) → **pontosan 1 igaz** (JÓ!).
3. **Ha a zöldben van:** a Piros hamis, a Kék igaz, a Zöld igaz → **2 igaz** (nem jó!).

Tehát a csoki biztosan **a kék dobozban** van.

*Vigyázz: nem elég ránézésre tippelni — mindig próbáld végig mindhárom esetet!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Három húzás visszatevéssel',
      difficulty: 6,
      scenario: 'Egy dobozban **4 piros** és **6 kék** golyó van. **Háromszor húzunk visszatevéssel.**',
      question: 'Mennyi a valószínűsége, hogy **mindháromszor piros** lesz?',
      visual: {
        type: 'treeDiagram',
        root: '3 húzás',
        levels: [
          {
            label: '1. húzás',
            branches: ['P', 'K']
          },
          {
            label: '2. húzás',
            branches: ['P', 'K']
          },
          {
            label: '3. húzás',
            branches: ['P', 'K']
          }
        ]
      },
      options: ['$\\tfrac{1}{125}$', '$\\tfrac{4}{125}$', '$\\tfrac{8}{125}$', '$\\tfrac{12}{125}$'],
      answer: '$\\tfrac{8}{125}$',
      keywords: ['valószínűség', 'függetlenség'],
      solution: `**Egy húzás piros:** $\\tfrac{4}{10} = \\tfrac{2}{5}$. Visszatevéssel a húzások függetlenek:

$$P = \\left(\\dfrac{2}{5}\\right)^3 = \\dfrac{8}{125}$$

**A helyes válasz: $\\tfrac{8}{125}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Három büntetődobás',
      difficulty: 7,
      scenario: 'Kosárlabda-edzésen Peti minden egyes büntetődobását egymástól függetlenül **2/3 valószínűséggel** értékesíti. Egymás után **három** büntetődobást végez el.',
      question: 'Mennyi a valószínűsége annak, hogy **legalább kétszer** bedobja a kosarat?',
      options: ['8/27', '12/27', '20/27', '26/27'],
      answer: '20/27',
      keywords: ['valószínűség', 'független események', 'binomális eloszlás'],
      solution: `A találat valószínűsége $p = \\frac{2}{3}$, a rontásé $1 - p = \\frac{1}{3}$. A „legalább kétszer” esemény két kizáró esetből áll:

- **Pontosan 3 találat (TTT):**
  $$P(3) = \\left(\\frac{2}{3}\\right)^3 = \\frac{8}{27}$$

- **Pontosan 2 találat (TTR, TRT, RTT — 3 különböző sorrend!):**
  $$P(2) = 3 \\cdot \\left(\\frac{2}{3}\\right)^2 \\cdot \\frac{1}{3} = 3 \\cdot \\frac{4}{27} = \\frac{12}{27}$$

Összeadva:
$$P(\\text{legalább 2}) = \\frac{8}{27} + \\frac{12}{27} = \\mathbf{\\frac{20}{27}}$$

*A 8/27 a mindhárom találat, a 12/27 a pontosan két találat, a 26/27 pedig a legalább egy találat valószínűsége.*`
    }
  }
};
