export default {
  id: 'H-K-20',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.2',
      thinkingSub: '3.2',
      title: 'Kirándulás térképen',
      difficulty: 5,
      scenario: 'Egy kirándulótérképen **2 cm** a valóságban **500 m**-nek felel meg. A kilátótól a menedékházig **6 cm**, onnan a forrásig még **4 cm** az út a térképen.',
      question: 'Hány **métert** gyalogolunk összesen a kilátótól a menedékházon át a forrásig?',
      visual: {
        type: 'figure',
        width: 11,
        height: 3.5,
        grid: false,
        shapes: [
          {
            kind: 'line',
            from: [1, 2],
            to: [6.5, 2],
            color: '#2563eb',
            width: 3
          },
          {
            kind: 'line',
            from: [6.5, 2],
            to: [10, 2],
            color: '#16a34a',
            width: 3
          },
          {
            kind: 'point',
            at: [1, 2],
            label: 'Kilátó',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [6.5, 2],
            label: 'Menedékház',
            color: '#f59e0b'
          },
          {
            kind: 'point',
            at: [10, 2],
            label: 'Forrás',
            color: '#16a34a'
          },
          {
            kind: 'dim',
            from: [1, 2],
            to: [6.5, 2],
            text: '6 cm',
            offset: -0.5
          },
          {
            kind: 'dim',
            from: [6.5, 2],
            to: [10, 2],
            text: '4 cm',
            offset: -0.5
          },
          {
            kind: 'text',
            at: [5.5, 0.5],
            text: 'Térkép: 2 cm = 500 m',
            size: 12,
            color: '#475569'
          }
        ]
      },
      options: ['1 500 m', '2 000 m', '2 500 m', '5 000 m'],
      answer: '2 500 m',
      keywords: ['méretarány', 'térkép', 'távolság'],
      solution: `Adjuk össze először a teljes útvonal hosszát a térképen:
6 cm + 4 cm = **10 cm**.

Mivel **2 cm** a valóságban 500 m, nézzük meg, hányszor van meg 2 cm a 10 cm-ben:
10 : 2 = **5-ször**.

A valóságos távolság tehát:
5 · 500 m = **2 500 m**.

*Vigyázz: ne 10-zel szorozd meg az 500 m-t, mert 500 m nem 1 cm-hez, hanem 2 cm-hez tartozik!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Ár × Kereslet',
      difficulty: 6,
      scenario: 'A pontdiagram egy termék árának (Ft) és napi eladásának (db) kapcsolatát mutatja.',
      question: 'Milyen az **összefüggés**?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Ár (Ft)',
        yLabel: 'Eladás (db)',
        xMin: 200,
        xMax: 700,
        yMin: 0,
        yMax: 120,
        points: [
          {
            x: 250,
            y: 110
          },
          {
            x: 300,
            y: 95
          },
          {
            x: 350,
            y: 82
          },
          {
            x: 400,
            y: 70
          },
          {
            x: 450,
            y: 55
          },
          {
            x: 500,
            y: 42
          },
          {
            x: 600,
            y: 28
          },
          {
            x: 650,
            y: 18
          }
        ]
      },
      options: ['Drágább → kevesebbet adnak el', 'Ár nő → Eladás nő', 'Nincs kapcsolat', 'Egyenes arány'],
      answer: 'Drágább → kevesebbet adnak el',
      keywords: ['pontdiagram', 'fordított'],
      solution: 'A pontok trendje: **Drágább → kevesebbet adnak el** (fordított kapcsolat).'
    },
    8: {
      contentSub: '2.1.2',
      thinkingSub: '3.4',
      title: 'Két lineáris függvény metszéspontja',
      difficulty: 6,
      scenario: 'A koordináta-rendszerben két egyenes egy-egy szakaszát rajzoltuk meg. Az $f$ egyenes átmegy az $A(0; -1)$ és $B(2; 3)$ pontokon, a $g$ egyenes pedig a $C(0; 8)$ és $D(4; 4)$ pontokon.',
      question: 'Mik az $f$ és a $g$ egyenes metszéspontjának koordinátái?',
      visual: {
        type: 'coordinateGrid',
        xMin: -1,
        xMax: 6,
        yMin: -2,
        yMax: 9,
        points: [
          {
            label: 'A',
            x: 0,
            y: -1,
            color: '#2563eb'
          },
          {
            label: 'B',
            x: 2,
            y: 3,
            color: '#2563eb'
          },
          {
            label: 'C',
            x: 0,
            y: 8,
            color: '#ef4444'
          },
          {
            label: 'D',
            x: 4,
            y: 4,
            color: '#ef4444'
          }
        ],
        lines: [
          {
            x1: 0,
            y1: -1,
            x2: 2,
            y2: 3,
            color: '#2563eb'
          },
          {
            x1: 0,
            y1: 8,
            x2: 4,
            y2: 4,
            color: '#ef4444'
          }
        ]
      },
      options: ['(2; 6)', '(3; 4)', '(3; 5)', '(4; 7)'],
      answer: '(3; 5)',
      keywords: ['lineáris függvény', 'meredekség', 'metszéspont', 'koordináta-rendszer'],
      solution: `**1. Az $f$ egyenes egyenlete:**
Meredekség: $m_f = \\frac{3 - (-1)}{2 - 0} = 2$, $y$-tengelymetszet: $-1$.
$$f(x) = 2x - 1.$$

**2. A $g$ egyenes egyenlete:**
Meredekség: $m_g = \\frac{4 - 8}{4 - 0} = -1$, $y$-tengelymetszet: $8$.
$$g(x) = -x + 8.$$

**3. Metszéspont:**
$$2x - 1 = -x + 8 \\Rightarrow 3x = 9 \\Rightarrow x = 3.$$
$$y = 2 \\cdot 3 - 1 = 5.$$

A metszéspont koordinátái: **$(3; 5)$**.

*A $(2; 6)$ csak a $g$ egyenesre, a $(4; 7)$ csak az $f$ egyenesre illeszkedik — a metszéspontnak mindkét szabályt egyszerre kell kielégítenie.*`
    }
  }
};
