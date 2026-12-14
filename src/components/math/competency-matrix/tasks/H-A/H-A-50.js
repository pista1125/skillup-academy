export default {
  id: 'H-A-50',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.3.1',
      thinkingSub: '2.4',
      title: 'Uszodabérlet vagy napijegy?',
      difficulty: 6,
      scenario: 'Az uszodában egy napijegy **650 Ft**, egy **10 alkalmas bérlet** pedig **5 200 Ft**. Peti havonta 10-szer jár úszni.',
      question: 'Mennyit **spórol** Peti egy hónapban, ha napijegyek helyett a 10 alkalmas bérletet veszi meg?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napijegy',
            formula: '650 Ft / alkalom'
          },
          {
            label: '10 alkalmas bérlet',
            formula: '5 200 Ft összesen'
          }
        ]
      },
      options: ['1 100 Ft-ot', '1 200 Ft-ot', '1 300 Ft-ot', '1 500 Ft-ot'],
      answer: '1 300 Ft-ot',
      keywords: ['összehasonlítás', 'költségszámítás', 'különbség'],
      solution: `1. Számoljuk ki, mennyibe kerülne 10 napijegy:
   10 · 650 = 6 500 Ft.
2. Vonjuk ki belőle a bérlet árát:
   6 500 − 5 200 = **1 300 Ft-ot** spórol Peti.`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Uszodabérlet — alkalmak',
      difficulty: 4,
      scenario: 'Havi uszodabérlet **7500 Ft** alapdíjból és **450 Ft/alkalom** extra belépőből áll, ha túl van lépve a keret.',
      question: 'Mennyit fizet **14 alkalom** esetén? (alapdíj 10 alkalmat fed)',
      visual: {
        type: 'formula',
        formula: 'díj = 7500 + 450 · (alkalom − 10)',
        variables: [
          {
            name: 'alkalom',
            desc: '14'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['8400 Ft', '9300 Ft', '9750 Ft', '13 800 Ft'],
      answer: '9300 Ft',
      keywords: ['hozzárendelés', 'feltétel'],
      solution: '$7500 + 450 \\cdot (14-10) = 7500 + 1800 = \\mathbf{9300}$ Ft.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '2.4',
      title: 'Uszodabérlet vagy napijegy?',
      difficulty: 6,
      scenario: 'Egy uszodában a napi belépő **1800 Ft**. A havi **Klubkártya** egyszeri **6500 Ft**-ba kerül, de ezzel minden belépés csak **1100 Ft**.',
      question: 'Legalább hány alkalommal kell egy hónapban uszodába menni ahhoz, hogy a Klubkártya **olcsóbb** legyen, mint a napijegyek vásárlása?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napijegy',
            formula: '1800 · n'
          },
          {
            label: 'Klubkártya',
            formula: '6500 + 1100 · n'
          }
        ]
      },
      options: ['8 alkalommal', '9 alkalommal', '10 alkalommal', '11 alkalommal'],
      answer: '10 alkalommal',
      keywords: ['egyenlőtlenség', 'díjcsomag', 'felfelé kerekítés'],
      solution: `Jelölje $n$ a havi alkalmak számát! A Klubkártya akkor olcsóbb, ha:
$$6500 + 1100 \\cdot n < 1800 \\cdot n$$
$$6500 < 700 \\cdot n$$
$$n > 6500 : 700 \\approx 9{,}29.$$

Mivel az alkalmak száma egész, **legalább 10 alkalommal** kell menni.

Ellenőrzés:
- 9 alkalomnál: napijegy $16\\,200$ Ft, Klubkártya $6500 + 9900 = 16\\,400$ Ft (még drágább!).
- 10 alkalomnál: napijegy $18\\,000$ Ft, Klubkártya $6500 + 11\\,000 = 17\\,500$ Ft (már olcsóbb!).

*A „9 alkalommal” a klasszikus lefelé kerekítési hiba.*`
    }
  }
};
