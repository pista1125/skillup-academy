export default {
  id: 'H-A-38',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '2.4',
      title: 'Matricaalbum oldalai',
      difficulty: 5,
      scenario: 'Dóra matricaalbumában minden tele oldalra **8 matrica** fér. Néhány oldal már megtelt, és van még **5 matrica** az utolsó, félkész oldalon. Összesen **53 matricája** van.',
      question: 'Hány **teljesen tele** oldala van Dórának?',
      visual: {
        type: 'formula',
        formula: '□ · 8 + 5 = 53',
        variables: [
          {
            name: '□',
            desc: 'a teljesen tele oldalak száma'
          }
        ]
      },
      options: ['5 oldal', '6 oldal', '7 oldal', '8 oldal'],
      answer: '6 oldal',
      keywords: ['nyitott mondat', 'szöveges feladat', 'osztás'],
      solution: `1. Vegyük le az utolsó, félkész oldal 5 matricáját az összesből:
   53 − 5 = 48 matrica van a teljesen tele oldalakon.
2. Egy tele oldalra 8 matrica fér, ezért:
   48 : 8 = **6 oldal** telt meg teljesen.

Ellenőrzés: 6 · 8 + 5 = 48 + 5 = 53 matrica.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Gyűjtés — célteljesítés',
      difficulty: 4,
      scenario: 'Egy osztálygyűjtés célja **60 000 Ft**; eddig **45 000 Ft** gyűlt össze.',
      question: 'Hány **százaléka** teljesült?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Gyűjtött',
            value: 75,
            color: '#22c55e'
          },
          {
            label: 'Hiány',
            value: 25,
            color: '#9ca3af'
          }
        ]
      },
      options: ['60%', '70%', '75%', '80%'],
      answer: '75%',
      keywords: ['százalék', 'arány'],
      solution: '$45\\,000 \\div 60\\,000 = 0{,}75 = \\mathbf{75\\%}$.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Leárazott kerékpár eredeti ára',
      difficulty: 4,
      scenario: 'Egy sportboltban egy kerékpár árát **15%-kal csökkentették**, így az akciós ára **68 000 Ft** lett.',
      question: 'Mennyi volt a kerékpár **eredeti ára** a leárazás előtt?',
      visual: {
        type: 'table',
        caption: 'Kerékpár árcímke',
        headers: ['Adat', 'Érték'],
        rows: [
          ['Kedvezmény mértéke', '−15%'],
          ['Akciós ár', '68 000 Ft'],
          ['Eredeti ár', '?']
        ]
      },
      options: ['78 200 Ft', '79 000 Ft', '80 000 Ft', '83 000 Ft'],
      answer: '80 000 Ft',
      keywords: ['százalékalap', 'leárazás', 'egyenlet'],
      solution: `A 15%-os árcsökkentés után az akciós ár az eredeti ár $100\\% - 15\\% = 85\\%$-a.

Jelölje $x$ az eredeti árat:
$$0{,}85 \\cdot x = 68\\,000$$
$$x = 68\\,000 : 0{,}85 = \\mathbf{80\\,000}\\text{ Ft}.$$

*A 78 200 Ft a tipikus hiba: $68\\,000 \\cdot 1{,}15 = 78\\,200$, de a 15%-ot az eredeti, nagyobb árból vonták le, nem az akciósból.*`
    }
  }
};
