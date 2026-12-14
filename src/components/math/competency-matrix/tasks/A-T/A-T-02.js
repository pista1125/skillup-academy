export default {
  id: 'A-T-02',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '1.6',
      title: 'Iránytű a táborban',
      difficulty: 2,
      scenario: 'Az ábrán a középső **T** pont a táborhely, az **A, B, C, D** betűk pedig a környék állomásait jelölik.',
      question: 'Melyik állomás van a táborhelytől **délkeletre**?',
      visual: {
        type: 'compass',
        center: 'T',
        points: [
          {
            label: 'A',
            direction: 'N'
          },
          {
            label: 'B',
            direction: 'E'
          },
          {
            label: 'C',
            direction: 'SE'
          },
          {
            label: 'D',
            direction: 'W'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['égtájak', 'iránytű', 'tájékozódás'],
      solution: `A **délkelet** a dél (D, lefelé) és a kelet (K, jobbra) között, vagyis **jobbra lefelé** található.

Ebben az irányban a **C** állomás van.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Égtájak — térkép',
      difficulty: 2,
      scenario: 'Egy turistatérképet látsz égtájjelzéssel. A szálloda (S) északon, a tó (T) nyugaton, a rom (R) délen helyezkedik el a központi ponthoz képest.',
      question: 'Milyen irányban van a szálloda?',
      visual: {
        type: 'compass',
        center: 'K',
        points: [
          {
            label: 'S',
            direction: 'N'
          },
          {
            label: 'T',
            direction: 'W'
          },
          {
            label: 'R',
            direction: 'S'
          }
        ]
      },
      options: ['Északra', 'Délre', 'Keletre', 'Nyugatra'],
      answer: 'Északra',
      keywords: ['égtájak', 'tájékozódás'],
      solution: 'A szöveg és a térkép egyértelműen közli: a szálloda (S) **északra** helyezkedik el a központhoz képest. **A helyes válasz: Északra.**'
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Irányváltás tájfutáson',
      difficulty: 2,
      scenario: 'Egy tájfutó a kilátótól ($K$) **északkelet (ÉK)** felé indul el. Az első útelágazásnál **135°-kal jobbra** (az óramutató járásával megegyező irányba) fordul.',
      question: 'Melyik égtáj irányába halad tovább?',
      visual: {
        type: 'compass',
        center: 'K',
        points: [
          {
            direction: 'NE',
            label: '1'
          }
        ]
      },
      options: ['Kelet (K)', 'Délkelet (DK)', 'Dél (D)', 'Délnyugat (DNy)'],
      answer: 'Dél (D)',
      keywords: ['égtájak', 'iránytű', 'elforgatás'],
      solution: `Az égtájak egymástól **45°-onként** következnek az óramutató járása szerint:
É (0°) $\\to$ ÉK (45°) $\\to$ K (90°) $\\to$ DK (135°) $\\to$ D (180°).

Északkeletről **135°-kal jobbra** fordulva (3 darab 45°-os lépés):
$45^\\circ + 135^\\circ = 180^\\circ$, vagyis **Dél (D)** irányába halad tovább.`
    }
  }
};
