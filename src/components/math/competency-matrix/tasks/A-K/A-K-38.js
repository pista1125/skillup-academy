export default {
  id: 'A-K-38',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.4',
      title: 'Hazaút a sétából',
      difficulty: 6,
      scenario: 'Dóra a házuktól (**H**) indul sétálni a rácson: megy **3 saroknyit keletre**, aztán **4 saroknyit északra**, majd **1 saroknyit nyugatra**, végül **1 saroknyit délre**.',
      question: 'Merre és mennyit kell mennie innen, hogy visszajusson a **H** ponthoz?',
      visual: {
        type: 'figure',
        width: 8,
        height: 7,
        grid: true,
        shapes: [
          {
            kind: 'point',
            at: [2, 1],
            label: 'H',
            color: '#ef4444'
          },
          {
            kind: 'line',
            from: [7, 5.4],
            to: [7, 6.5],
            color: '#ef4444',
            arrow: true,
            width: 2
          },
          {
            kind: 'text',
            at: [7, 6.8],
            text: 'É',
            color: '#ef4444',
            size: 12
          },
          {
            kind: 'text',
            at: [7, 5.1],
            text: 'D',
            color: '#475569',
            size: 11
          },
          {
            kind: 'text',
            at: [6.3, 5.95],
            text: 'Ny',
            color: '#475569',
            size: 11
          },
          {
            kind: 'text',
            at: [7.65, 5.95],
            text: 'K',
            color: '#475569',
            size: 11
          }
        ]
      },
      options: [
        '2 saroknyit nyugatra és 3 saroknyit délre',
        '2 saroknyit keletre és 3 saroknyit északra',
        '4 saroknyit nyugatra és 5 saroknyit délre',
        '3 saroknyit nyugatra és 2 saroknyit délre'
      ],
      answer: '2 saroknyit nyugatra és 3 saroknyit délre',
      keywords: ['égtájak', 'visszatérés', 'útvonal'],
      solution: `Nézzük meg külön a kelet–nyugati és az észak–déli elmozdulást!

- **Kelet–nyugat:** 3 keletre, majd 1 nyugatra → végül 3 − 1 = **2 saroknyival keletebbre** van a háztól.
- **Észak–dél:** 4 északra, majd 1 délre → végül 4 − 1 = **3 saroknyival északabbra** van a háztól.

Ahhoz, hogy visszajusson a H ponthoz, ennek az ellenkezőjét kell megtennie: **2 saroknyit nyugatra és 3 saroknyit délre**.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '3.4',
      title: 'Visszatérés — vektorösszeg',
      difficulty: 7,
      scenario: 'A futár 4 lépést tesz: **(+2; +3)**, **(−1; +2)**, **(+3; −4)**, **(x; y)**. A végén visszaér a kiindulóponthoz.',
      question: 'Mekkora a negyedik lépés **$(x;y)$** vektora?',
      visual: {
        type: 'coordinateGrid',
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        points: [
          {
            label: 'S',
            x: 0,
            y: 0
          }
        ]
      },
      answer: '(−4; −1)',
      keywords: ['vektor', 'visszatérés'],
      solution: `Összeg = 0:

$x$: $2 - 1 + 3 + x = 0 \\Rightarrow x = -4$.

$y$: $3 + 2 - 4 + y = 0 \\Rightarrow y = -1$.

**(−4; −1)**.`
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '3.4',
      title: 'Tájfutó visszatérése a rajthoz',
      difficulty: 5,
      scenario: 'Egy tájfutó a koordináta-rendszer $R(0; 0)$ rajtpontjából indulva három szakaszon az alábbi elmozdulás-vektorokkal halad (1 egység = **100 m**): 1. szakasz $(+5; +2)$, 2. szakasz $(-2; +6)$, 3. szakasz $(+1; -5)$. A 3. pontból egyenesen visszafut a rajtba.',
      question: 'Milyen elmozdulás-vektorral és milyen hosszú úton tér vissza a rajtba?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 7,
        yMin: -1,
        yMax: 9,
        points: [
          {
            label: 'R',
            x: 0,
            y: 0,
            color: '#0f172a'
          },
          {
            label: '1',
            x: 5,
            y: 2
          },
          {
            label: '2',
            x: 3,
            y: 8
          },
          {
            label: '3',
            x: 4,
            y: 3,
            color: '#16a34a'
          }
        ],
        lines: [
          {
            x1: 0,
            y1: 0,
            x2: 5,
            y2: 2
          },
          {
            x1: 5,
            y1: 2,
            x2: 3,
            y2: 8
          },
          {
            x1: 3,
            y1: 8,
            x2: 4,
            y2: 3
          }
        ]
      },
      options: [
        'vektor: (−4; −3), távolság: 500 m',
        'vektor: (4; 3), távolság: 500 m',
        'vektor: (−4; −3), távolság: 700 m',
        'vektor: (−8; −3), távolság: 854 m'
      ],
      answer: 'vektor: (−4; −3), távolság: 500 m',
      keywords: ['vektorösszeg', 'Pitagorasz-tétel', 'koordináta-rendszer'],
      solution: `**1. A 3. pont koordinátái:**
$x = 5 - 2 + 1 = 4$, $y = 2 + 6 - 5 = 3 \\implies (4; 3)$.

**2. A visszatérés vektora** a $(4; 3)$ pontból a $(0; 0)$-ba:
$(0 - 4;\\ 0 - 3) = \\mathbf{(-4; -3)}$.

**3. A visszaút hossza (Pitagorasz-tétel):**
$d = \\sqrt{(-4)^2 + (-3)^2} = \\sqrt{16 + 9} = 5$ egység $= \\mathbf{500\\text{ m}}$.

*A $(4; 3)$ az odaút eredője, nem a visszaúté; a 700 m pedig a rácsvonalak menti távolság ($4 + 3 = 7$ egység).*`
    }
  }
};
