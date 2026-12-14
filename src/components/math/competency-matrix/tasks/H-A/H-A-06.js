export default {
  id: 'H-A-06',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.2',
      title: 'Szabálygép táblázata',
      difficulty: 5,
      scenario: 'Máté szabálygépe mindig ugyanazzal a szabállyal alakítja át a beírt számot a kimeneti számmá. A táblázatban 4 példa látható.',
      question: 'Melyik szám jön ki a gépből, ha **14-et** írunk be?',
      visual: {
        type: 'table',
        caption: 'Máté szabálygépe',
        headers: ['Bemenet', 'Kimenet'],
        rows: [
          [3, 7],
          [5, 11],
          [8, 17],
          [10, 21],
          [14, '?']
        ]
      },
      options: ['25', '28', '29', '31'],
      answer: '29',
      keywords: ['szabálygép', 'hozzárendelés', 'táblázat'],
      solution: `Keressük meg a szabályt a megadott párok alapján!
- 3 → 2 · 3 + 1 = 7
- 5 → 2 · 5 + 1 = 11
- 8 → 2 · 8 + 1 = 17
- 10 → 2 · 10 + 1 = 21

A szabály: **szorozzuk meg 2-vel, majd adjunk hozzá 1-et**.
A 14-re alkalmazva: 2 · 14 + 1 = 28 + 1 = **29**.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Kabát leárazása',
      difficulty: 4,
      scenario: 'Egy kabát eredeti ára **12 000 Ft**. A boltban **25% kedvezménnyel** árulják.',
      question: 'Mennyibe kerül a kabát a **kedvezmény után**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Kabát (eredeti)',
            price: '12 000 Ft'
          },
          {
            label: 'Kedvezmény',
            price: '-25%'
          }
        ]
      },
      options: ['3 000 Ft', '8 000 Ft', '9 000 Ft', '9 600 Ft'],
      answer: '9 000 Ft',
      keywords: ['százalék', 'kedvezmény', 'alkalmazás'],
      solution: `**Százalékszámítás:**

Kedvezmény: $12\\,000 \\cdot 0{,}25 = 3\\,000$ Ft.

Új ár: $12\\,000 - 3\\,000 = \\mathbf{9\\,000}$ Ft.

Más módon: $12\\,000 \\cdot 0{,}75 = 9\\,000$ Ft.`
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Télikabát — kétlépéses kedvezmény',
      difficulty: 5,
      scenario: 'Egy télikabát eredeti árát a szezonvégi leárazáson **20%-kal csökkentették**. Eszter a pénztárnál törzsvásárlói kártyával az akciós árból további **10% kedvezményt** kapott, így végül **18 000 Ft**-ot fizetett.',
      question: 'Mennyibe került a télikabát eredetileg?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Eredeti ár',
            price: '? Ft'
          },
          {
            label: 'Szezonvégi leárazás',
            price: '−20%'
          },
          {
            label: 'Törzsvásárlói kedvezmény',
            price: '−10%'
          },
          {
            label: 'Fizetett összeg',
            price: '18 000 Ft'
          }
        ]
      },
      options: ['23 400 Ft', '25 000 Ft', '25 714 Ft', '26 000 Ft'],
      answer: '25 000 Ft',
      keywords: ['százalékalap', 'egymás utáni százalék', 'kedvezmény'],
      solution: `A 20%-os engedmény után az eredeti ár $80\\%$-át ($0{,}8$-szorosát), majd a további 10%-os kedvezménnyel ennek $90\\%$-át ($0{,}9$-szeresét) kell fizetni:
$$0{,}8 \\cdot 0{,}9 = 0{,}72 \\quad (72\\%).$$

Tehát $18\\,000\\text{ Ft}$ az eredeti ár $72\\%$-a:
$$\\text{Eredeti ár} = 18\\,000 : 0{,}72 = \\mathbf{25\\,000}\\text{ Ft}.$$

*A 25 714 Ft akkor jönne ki, ha a két kedvezményt összeadnánk (30%, vagyis $18\\,000 : 0{,}7$), de a második kedvezmény már a csökkentett árból vonódik le.*`
    }
  }
};
