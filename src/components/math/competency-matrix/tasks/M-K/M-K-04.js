export default {
  id: 'M-K-04',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Kutyafuttató kerítése és kapuja',
      difficulty: 7,
      scenario: 'Egy téglalap alakú kutyafuttató **18 m** hosszú és **12 m** széles. Körbekerítik, de egy **2 m** széles kaput hagynak. A kerítés **1 métere 150 Ft**, a kapu pedig **950 Ft**.',
      question: 'Mennyibe kerül a kerítés és a kapu **összesen**?',
      visual: {
        type: 'rectangle',
        widthM: 18,
        heightM: 12,
        unit: 'm',
        label: 'kutyafuttató',
        fill: '#dcfce7'
      },
      options: ['8 700 Ft', '9 350 Ft', '9 650 Ft', '9 950 Ft'],
      answer: '9 650 Ft',
      keywords: ['kerület', 'téglalap', 'költség'],
      solution: `1. A téglalap kerülete: 18 + 12 + 18 + 12 = **60 m**.
2. A kapu helyére nem kell kerítés: 60 − 2 = **58 m** kerítés kell.
3. A kerítés ára: 58 · 150 = **8 700 Ft**.
4. A kapuval együtt: 8 700 + 950 = **9 650 Ft**.

*Vigyázz: a 8 700 Ft-ból kimaradt a kapu ára, a 9 950 Ft-nál pedig a kapu 2 méterét nem vontad le a kerítésből!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Kerékpárút burkolása',
      difficulty: 6,
      scenario: 'Egy **téglalap alakú** kerékpárút **2 m széles** és **150 m hosszú**. Egy **1 m²**-es kerámia burkolólap ára **1 200 Ft**, és **8%** többletet kell rendelni a vágások miatt.',
      question: 'Hány **egész** burkolólapot kell rendelni, és mennyibe kerül a burkolat?',
      visual: {
        type: 'rectangle',
        widthM: 2,
        heightM: 15,
        label: 'Kerékpárút (2 m × 150 m — ábra kicsinyítve)',
        fill: '#bbf7d0'
      },
      answer: {
        lapok: 324,
        ar: 388800
      },
      keywords: ['terület', 'százalékszámítás', 'kerekítés'],
      solution: `**Három lépés:**

1. **Terület:** $2 \\cdot 150 = 300$ m².
2. **Többlet (8%):** $300 \\cdot 1{,}08 = 324$ m², tehát **324** egész lapra van szükség.
3. **Ár:** $324 \\cdot 1200 = \\mathbf{388\\,800}$ Ft.

A vágási többletet mindig **felfelé egész**-re kell kerekíteni; itt pontosan egész szám jött ki.`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Terasz térkövezése tartalékkal',
      difficulty: 6,
      scenario: 'Egy **8,4 m × 4,5 m**-es téglalap alakú terasz közepén egy **2 m × 1,5 m**-es virágágyást hagynak ki, oda nem kerül térkő. A burkolandó területnél **10%-kal több** térkövet rendelnek a vágási veszteség miatt. Egy csomag térkő **1,6 m²**-re elegendő, csak egész csomag vásárolható, és **6 400 Ft**-ba kerül.',
      question: 'Mennyibe kerül a teraszhoz szükséges térkő?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5.8,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.8, 0.8],
              [9.2, 0.8],
              [9.2, 5.3],
              [0.8, 5.3]
            ],
            fill: '#e2e8f0',
            stroke: '#475569'
          },
          {
            kind: 'polygon',
            points: [
              [4, 2.3],
              [6, 2.3],
              [6, 3.8],
              [4, 3.8]
            ],
            fill: '#bbf7d0',
            stroke: '#15803d',
            label: 'Virágágyás'
          },
          {
            kind: 'dim',
            from: [0.8, 0.8],
            to: [9.2, 0.8],
            text: '8,4 m',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [9.2, 0.8],
            to: [9.2, 5.3],
            text: '4,5 m',
            offset: -0.55
          },
          {
            kind: 'dim',
            from: [4, 2.3],
            to: [6, 2.3],
            text: '2 m',
            offset: -0.35
          },
          {
            kind: 'dim',
            from: [6, 2.3],
            to: [6, 3.8],
            text: '1,5 m',
            offset: -0.5
          }
        ]
      },
      options: ['140 800 Ft', '147 200 Ft', '153 600 Ft', '166 400 Ft'],
      answer: '153 600 Ft',
      keywords: ['terület', 'százalékszámítás', 'felfelé kerekítés'],
      solution: `1. **Burkolandó terület:**
   $$T = 8{,}4 \\cdot 4{,}5 - 2 \\cdot 1{,}5 = 37{,}8 - 3 = 34{,}8 \\text{ m}^2.$$
2. **10% vágási tartalékkal:**
   $$34{,}8 \\cdot 1{,}1 = 38{,}28 \\text{ m}^2.$$
3. **Szükséges csomagok száma (felfelé kerekítve):**
   $$38{,}28 : 1{,}6 = 23{,}925 \\to 24 \\text{ csomag.}$$
4. **Költség:**
   $$24 \\cdot 6400 = \\mathbf{153\\,600} \\text{ Ft.}$$

*A 147 200 Ft (23 csomag) a lefelé kerekítés, a 140 800 Ft (22 csomag) a 10% tartalék elhagyása, a 166 400 Ft (26 csomag) pedig a virágágyás levonásának elmulasztása miatt adódik.*`
    }
  }
};
