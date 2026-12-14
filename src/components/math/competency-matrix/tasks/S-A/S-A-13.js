export default {
  id: 'S-A-13',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '2.3',
      title: 'Bicikliutak a falvak között',
      difficulty: 5,
      scenario: 'Négy falu (A, B, C és D) között kerékpárutak futnak az ábra szerint. Egy falun **legfeljebb egyszer** mehetünk keresztül.',
      question: 'Hány különböző útvonalon juthatunk el **A-ból D-be**?',
      visual: {
        type: 'figure',
        width: 8,
        height: 5,
        shapes: [
          {
            kind: 'line',
            from: [1.5, 2.5],
            to: [4, 4.2],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [1.5, 2.5],
            to: [4, 0.8],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [4, 4.2],
            to: [4, 0.8],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [4, 4.2],
            to: [6.5, 2.5],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [4, 0.8],
            to: [6.5, 2.5],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'point',
            at: [1.5, 2.5],
            label: 'A',
            color: '#dc2626'
          },
          {
            kind: 'point',
            at: [4, 4.2],
            label: 'B',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [4, 0.8],
            label: 'C',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [6.5, 2.5],
            label: 'D',
            color: '#16a34a'
          }
        ]
      },
      options: ['2 útvonalon', '3 útvonalon', '4 útvonalon', '5 útvonalon'],
      answer: '4 útvonalon',
      keywords: ['gráf', 'útvonalak', 'összeszámlálás'],
      solution: `Írjuk fel sorban az összes lehetséges útvonalat A-ból D-be:

1. A → B → D
2. A → C → D
3. A → B → C → D
4. A → C → B → D

Más út nincs, mert minden falun csak egyszer mehetünk át. Összesen **4 útvonalon** juthatunk el A-ból D-be.

*Vigyázz: ne feledkezz meg a középső B–C útról, amelyet mindkét irányban használhatunk!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '2.3',
      title: 'Úthálózat — város-gráf',
      difficulty: 3,
      scenario: 'Négy település (P, Q, R, S) között utak vannak. Az éleket a gráf mutatja: P–Q, P–R, Q–R, Q–S, R–S.',
      question: 'Hány **különböző él** (út) van a gráfban?',
      options: ['3', '4', '5', '6'],
      answer: '5',
      keywords: ['gráf', 'élek', 'számolás'],
      solution: `**Az élek felsorolása:**

1. P–Q
2. P–R
3. Q–R
4. Q–S
5. R–S

Összesen **5 él**.

**A helyes válasz: 5.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Nyomtató-előfizetés háromhavi átlag alapján',
      difficulty: 5,
      scenario: 'Nóra otthoni nyomtató-előfizetést szeretne választani, ezért három hónapon át feljegyezte, mennyit nyomtatott és szkennelt (első táblázat). A szolgáltató négy havi csomagot kínál: **Alap** (90 fekete-fehér, 25 színes, 4 GB, **2800 Ft**), **Diák** (120 fekete-fehér, 20 színes, 5 GB, **3100 Ft**), **Plusz** (110 fekete-fehér, 30 színes, 4,5 GB, **3400 Ft**), **Pro** (150 fekete-fehér, 40 színes, 6 GB, **4200 Ft**).',
      question: 'Melyik a **legolcsóbb** csomag, amely **mindhárom** kategóriában többet tartalmaz Nóra háromhavi átlagánál?',
      visual: {
        type: 'table',
        caption: 'Nóra háromhavi nyomtatási adatai',
        headers: ['Kategória', 'Szeptember', 'Október', 'November'],
        rows: [
          ['Fekete-fehér (oldal)', '84', '114', '102'],
          ['Színes (oldal)', '18', '33', '21'],
          ['Felhő-szkennelés (GB)', '3,4', '4,8', '3,8']
        ]
      },
      options: ['Alap csomag', 'Diák csomag', 'Plusz csomag', 'Pro csomag'],
      answer: 'Plusz csomag',
      keywords: ['átlagszámítás', 'adat-összehasonlítás', 'táblázat'],
      solution: `Számoljuk ki Nóra háromhavi átlagait kategóriánként:
- **Fekete-fehér:** $\\frac{84 + 114 + 102}{3} = \\frac{300}{3} = 100$ oldal
- **Színes:** $\\frac{18 + 33 + 21}{3} = \\frac{72}{3} = 24$ oldal
- **Felhő-szkennelés:** $\\frac{3{,}4 + 4{,}8 + 3{,}8}{3} = \\frac{12{,}0}{3} = 4{,}0$ GB

Vessük össze a csomagokkal (minden értéknél **több** kell az átlagnál):
- **Alap** (90; 25; 4 GB): a fekete-fehér kevés ($90 < 100$), a 4 GB pedig nem több $4{,}0$-nál ✗
- **Diák** (120; 20; 5 GB): a színes kevés ($20 < 24$) ✗
- **Plusz** (110; 30; 4,5 GB): $110 > 100$, $30 > 24$, $4{,}5 > 4{,}0$ ✓ — ára **3400 Ft**
- **Pro** (150; 40; 6 GB): mindenben több ✓ — de drágább (4200 Ft)

A legolcsóbb megfelelő csomag a **Plusz csomag**.`
    }
  }
};
