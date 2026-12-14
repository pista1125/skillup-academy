export default {
  id: 'S-K-26',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Sakkverseny — hátralévő játszmák',
      difficulty: 5,
      scenario: 'Öt barát (**Ádám, Bence, Csaba, Dóra, Eszter**) házi sakkversenyt rendez. Mindenki pontosan egyszer játszik mindenkivel. Az ábrán a vonalak azt mutatják, melyik **4 játszmát** játszották már le.',
      question: 'Hány játszma van még hátra a versenyből?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        shapes: [
          {
            kind: 'line',
            from: [4, 5],
            to: [6.5, 3.3],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [4, 5],
            to: [1.5, 3.3],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [6.5, 3.3],
            to: [5.5, 1],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [1.5, 3.3],
            to: [5.5, 1],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'point',
            at: [4, 5],
            label: 'Ádám',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [6.5, 3.3],
            label: 'Bence',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [5.5, 1],
            label: 'Csaba',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [2.5, 1],
            label: 'Dóra',
            color: '#1e40af'
          },
          {
            kind: 'point',
            at: [1.5, 3.3],
            label: 'Eszter',
            color: '#1e40af'
          }
        ]
      },
      options: ['4 játszma', '5 játszma', '6 játszma', '10 játszma'],
      answer: '6 játszma',
      keywords: ['gráf', 'élek száma', 'összeszámlálás', 'kézfogás'],
      solution: `Számoljuk ki először, hány játszma van **összesen** 5 gyerek között:
- Ádám 4 másik gyerekkel játszik,
- Bence még 3 új ellenféllel,
- Csaba még 2-vel,
- Dóra még 1-gyel (Eszterrel).

Összesen: 4 + 3 + 2 + 1 = **10 játszma**.

Ebből 4 játszmát már lejátszottak, tehát hátra van:
10 − 4 = **6 játszma**.

*Vigyázz: a 10 az összes játszma száma, ebből még ki kell vonni a már lejátszott 4-et!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Teljes gráf élei',
      difficulty: 6,
      scenario: 'Egy osztálybulin **6 ember** mindegyike kezet fog mindenkivel **pontosan egyszer**.',
      question: 'Hány kézfogás történik?',
      options: ['6', '12', '15', '30'],
      answer: '15',
      keywords: ['gráf', 'kombinatorika'],
      solution: `**Párok száma (teljes gráf élei):**

$\${6 \\choose 2} = \\dfrac{6 \\cdot 5}{2} = \\mathbf{15}$$

**A helyes válasz: 15.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Átszervezett bajnokság mérkőzései',
      difficulty: 6,
      scenario: 'Egy **10 csapatos** iskolai kézilabda-bajnokságot eredetileg **oda-vissza körmérkőzéses** rendszerben terveztek (mindenki mindenkivel kétszer játszik). Kezdés előtt 2 csapat visszalépett, ezért a maradék **8 csapatot** két 4 fős csoportra osztották: csoporton belül mindenki mindenkivel kétszer játszik, végül a két csoport győztese **egyetlen döntőt** vív.',
      question: 'Hány mérkőzéssel lesz **kevesebb** az átszervezett tornán az eredeti tervhez képest?',
      visual: {
        type: 'table',
        caption: 'Lebonyolítási tervek összehasonlítása',
        headers: ['Terv', 'Csapatok', 'Lebonyolítás'],
        rows: [
          ['Eredeti', '10 csapat', 'Egyetlen csoport, oda-vissza körmérkőzés'],
          ['Új', '2 × 4 csapat', 'Csoportonként oda-vissza + 1 döntő']
        ]
      },
      options: ['20', '65', '66', '77'],
      answer: '65',
      keywords: ['gráf', 'teljes gráf élei', 'körmérkőzés', 'bajnokság'],
      solution: `**Eredeti terv** ($10$ csapat, oda-vissza): minden csapat a másik $9$-cel kétszer játszik, a hazai–vendég sorrend számít:
$$10 \\cdot 9 = 90 \\text{ mérkőzés.}$$

**Új terv** (két $4$ fős csoport, oda-vissza + döntő):
- Egy csoportban: $4 \\cdot 3 = 12$ mérkőzés.
- Két csoportban együtt: $2 \\cdot 12 = 24$ mérkőzés.
- A döntővel együtt: $24 + 1 = 25$ mérkőzés.

**Különbség:** $90 - 25 = \\mathbf{65}$ mérkőzéssel kevesebb.

*A 20 akkor jön ki, ha az eredeti tervnél elfelejtjük az oda-vissza szorzót ($45 - 25$), a 66 pedig akkor, ha a döntőt kihagyjuk.*`
    }
  }
};
