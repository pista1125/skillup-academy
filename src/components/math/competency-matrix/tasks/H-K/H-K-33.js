export default {
  id: 'H-K-33',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '3.2',
      title: 'Két könyvesbolt ajánlata',
      difficulty: 6,
      scenario: 'Az osztálykönyvtárba **4 egyforma mesekönyvet** szeretnének venni. A Kék boltban 1 könyv **1 200 Ft**, de 3 könyv mellé a 4. ajándék. A Zöld boltban minden könyv **950 Ft**.',
      question: 'Melyik boltban olcsóbb a 4 könyv, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék bolt',
            formula: '3 fizetős + 1 ajándék (1 200 Ft/db)'
          },
          {
            label: 'Zöld bolt',
            formula: '4 könyv, darabja 950 Ft'
          }
        ]
      },
      options: [
        'A Kék boltban 200 Ft-tal olcsóbb',
        'A Zöld boltban 200 Ft-tal olcsóbb',
        'A Kék boltban 250 Ft-tal olcsóbb',
        'Mindkét boltban ugyanannyi'
      ],
      answer: 'A Kék boltban 200 Ft-tal olcsóbb',
      keywords: ['ajánlatok összehasonlítása', 'szorzás', 'kivonás'],
      solution: `Számoljuk ki mindkét boltban a 4 könyv árát:

- Kék bolt (csak 3 könyvért fizetünk): 3 · 1 200 = **3 600 Ft**
- Zöld bolt (mind a 4 könyvért fizetünk): 4 · 950 = **3 800 Ft**

Különbség: 3 800 − 3 600 = **200 Ft**.
Tehát **a Kék boltban 200 Ft-tal olcsóbb**.

*Vigyázz: ne hasonlítsd össze pusztán az egy darab árát (1 200 Ft és 950 Ft), mert az ajándék könyv mindent megváltoztat!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Egymást követő áremelések',
      difficulty: 6,
      scenario: 'Egy termék ára először **20%-kal nőtt**, majd **25%-kal nőtt**. Az eredeti ár **8000 Ft**.',
      question: 'Mennyi a **végső ár**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredeti',
            formula: '8000',
            result: ''
          },
          {
            label: '+20%',
            formula: '9600',
            result: ''
          },
          {
            label: '+25%',
            formula: '?',
            result: ''
          }
        ]
      },
      options: ['11 000 Ft', '11 600 Ft', '12 000 Ft', '12 600 Ft'],
      answer: '12 000 Ft',
      keywords: ['százalék', 'összetett'],
      solution: '$8000 \\cdot 1{,}2 \\cdot 1{,}25 = 8000 \\cdot 1{,}5 = \\mathbf{12\\,000}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '3.2',
      title: 'Tavasz–őszi árváltozás visszafelé',
      difficulty: 6,
      scenario: 'Egy kerékpár árát tavasszal **20%-kal megemelték**, majd ősszel a megemelt árból **25% kedvezményt** adtak. Így az őszi akciós ár **108 000 Ft** lett.',
      question: 'Mennyi volt a kerékpár eredeti (emelés előtti) ára, és hogyan viszonyul ehhez a végső ár?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. lépés (tavasz)',
            formula: 'eredeti ár · 1,20',
            result: '+20%'
          },
          {
            label: '2. lépés (ősz)',
            formula: 'új ár · 0,75',
            result: '108 000 Ft'
          }
        ]
      },
      options: [
        '113 400 Ft (5%-kal alacsonyabb a végső ár)',
        '113 684 Ft (5%-kal alacsonyabb a végső ár)',
        '118 800 Ft (10%-kal magasabb a végső ár)',
        '120 000 Ft (10%-kal alacsonyabb a végső ár)'
      ],
      answer: '120 000 Ft (10%-kal alacsonyabb a végső ár)',
      keywords: ['százalékszámítás', 'százalékalap', 'egymást követő változás'],
      solution: `Jelölje $x$ az eredeti árat! A két változás szorzótényezőinek szorzata:
$$1{,}20 \\cdot 0{,}75 = 0{,}90.$$

Tehát a végső ár az eredeti ár **$90\\%$-a**, azaz **10%-kal alacsonyabb** az eredetinél!

**Eredeti ár kiszámítása:**
$$0{,}90 \\cdot x = 108\\,000 \\implies x = \\frac{108\\,000}{0{,}90} = \\mathbf{120\\,000\\text{ Ft}}.$$

*Tipikus hiba összeadni a százalékokat ($+20\\% - 25\\% = -5\\%$), mert a 25%-os csökkentés már a megemelt, nagyobb alapra vonatkozik.*`
    }
  }
};
