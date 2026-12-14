export default {
  id: 'M-K-29',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.2',
      title: 'Uszoda — bérlet vagy napijegy?',
      difficulty: 4,
      scenario: 'Az uszodában egy gyerek napijegy **750 Ft**, a havi korlátlan bérlet pedig **5 200 Ft**. Máté egy hónapban többször szeretne úszni menni.',
      question: '**Legalább hány** alkalommal kell mennie, hogy a bérlet már olcsóbb legyen, mint a napijegyek együtt?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napijegy',
            formula: '750 Ft / alkalom'
          },
          {
            label: 'Havi bérlet',
            formula: '5 200 Ft (korlátlan)'
          }
        ]
      },
      options: ['6 alkalommal', '7 alkalommal', '8 alkalommal', '9 alkalommal'],
      answer: '7 alkalommal',
      keywords: ['bérlet', 'összehasonlítás', 'szorzás'],
      solution: `Nézzük meg, mennyibe kerülnek a napijegyek 6 és 7 alkalomra:
- 6 alkalom: 6 · 750 = **4 500 Ft** (ez még olcsóbb, mint az 5 200 Ft-os bérlet)
- 7 alkalom: 7 · 750 = **5 250 Ft** (ez már drágább, mint a bérlet!)

Tehát legalább **7 alkalommal** kell mennie, hogy megérje a bérlet.

*Vigyázz: 6 alkalomra még a napijegy a kedvezőbb, nem a bérlet!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Strand — bérlet vagy napijegy',
      difficulty: 7,
      scenario: 'A strand **napijegy 2800 Ft**, **havibérlet 28 000 Ft**.',
      question: 'Legalább hányszor kell menni egy hónapban, hogy a **bérlet megérje**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napijegy',
            formula: '2800 · x',
            result: ''
          },
          {
            label: 'Bérlet',
            formula: '28 000',
            result: ''
          }
        ]
      },
      options: ['9 alkalom', '10 alkalom', '11 alkalom', '14 alkalom'],
      answer: '11 alkalom',
      keywords: ['érvelés', 'összehasonlítás', 'strand'],
      solution: `$2800x > 28000 \\Rightarrow x > 10$.

Legkisebb **egész** $x = \\mathbf{11}$ alkalom.`
    },
    8: {
      contentSub: '1.3.2',
      thinkingSub: '3.2',
      title: 'Uszodabérlet vagy napijegy?',
      difficulty: 5,
      scenario: 'Ádám a hónapban pontosan **17 alkalommal** szeretne elmenni az uszodába. A táblázatban látható jegy- és bérlettípusok közül választhat. A 10 alkalmas bérlet tulajdonosai a 10 alkalom lejárta után kedvezményes, **1 100 Ft-os** kiegészítő jegyet válthatnak.',
      question: 'Melyik a legolcsóbb megoldás Ádámnak a 17 alkalomra, és mennyibe kerül összesen?',
      visual: {
        type: 'table',
        caption: 'Uszodai díjszabás',
        headers: ['Jegytípus', 'Ár', 'Megjegyzés'],
        rows: [
          ['Napijegy', '1 400 Ft', '1 belépésre'],
          ['10 alkalmas bérlet', '11 500 Ft', 'Utána kiegészítő jegy: 1 100 Ft/alk.'],
          ['Havi korlátlan bérlet', '19 800 Ft', 'Bármennyi belépésre']
        ]
      },
      options: [
        '10 alkalmas bérlet + 7 kiegészítő jegy (19 200 Ft)',
        'Havi korlátlan bérlet (19 800 Ft)',
        '10 alkalmas bérlet + 7 napijegy (21 300 Ft)',
        'Két darab 10 alkalmas bérlet (23 000 Ft)'
      ],
      answer: '10 alkalmas bérlet + 7 kiegészítő jegy (19 200 Ft)',
      keywords: ['összehasonlítás', 'optimalizálás', 'költségszámítás'],
      solution: `Számoljuk ki az egyes lehetőségek költségét 17 alkalomra:

- **Csak napijegy:** $17 \\cdot 1\\,400 = 23\\,800\\text{ Ft}$.
- **Két 10 alkalmas bérlet:** $2 \\cdot 11\\,500 = 23\\,000\\text{ Ft}$.
- **Havi korlátlan bérlet:** $19\\,800\\text{ Ft}$.
- **10 alkalmas bérlet + 7 kiegészítő jegy:** $11\\,500 + 7 \\cdot 1\\,100 = 11\\,500 + 7\\,700 = \\mathbf{19\\,200\\text{ Ft}}$.

Tehát a **10 alkalmas bérlet + 7 kiegészítő jegy** a legolcsóbb, 600 Ft-tal kedvezőbb a havi bérletnél is.

*A 21 300 Ft akkor adódik, ha a további 7 alkalomra a teljes árú 1 400 Ft-os napijegyet számoljuk.*`
    }
  }
};
