export default {
  id: 'M-A-01',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Iskolaszer-vásárlás és visszajáró',
      difficulty: 3,
      scenario: 'Nóri a papírboltban megveszi a **tolltartót** és a **ceruzakészletet**. A kasszánál egy **5 000 Ft**-os bankjeggyel fizet.',
      question: 'Mennyi visszajárót kap Nóri?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Tolltartó',
            price: '1 850 Ft'
          },
          {
            label: 'Vonalzó',
            price: '450 Ft'
          },
          {
            label: 'Ceruzakészlet',
            price: '1 200 Ft'
          }
        ]
      },
      options: ['1 950 Ft', '2 050 Ft', '2 150 Ft', '3 050 Ft'],
      answer: '1 950 Ft',
      keywords: ['vásárlás', 'visszajáró', 'összeadás', 'kivonás'],
      solution: `Először adjuk össze a két megvásárolt dolog árát:
1 850 + 1 200 = **3 050 Ft**.

Most vonjuk ki ezt a 5 000 Ft-ból:
5 000 − 3 050 = **1 950 Ft**.

*Vigyázz: a 3 050 Ft a fizetendő összeg, nem a visszajáró — és a vonalzót Nóri nem vette meg!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Kedvezményes ár',
      difficulty: 4,
      scenario: 'Egy kabát eredeti ára 12 500 Ft. A boltban 20% kedvezményt adnak.',
      question: 'Mennyibe kerül a kabát a kedvezmény után?',
      visual: {
        type: 'priceTag',
        original: 12500,
        discountPercent: 20,
        currency: 'Ft'
      },
      options: ['9 500 Ft', '10 000 Ft', '10 500 Ft', '11 000 Ft'],
      answer: '10 000 Ft',
      keywords: ['százalékszámítás', 'kedvezmény'],
      solution: `**Kedvezményes ár számítása:**

1. A kedvezmény összege: $12\\,500 \\cdot \\tfrac{20}{100} = 2\\,500$ Ft.
2. A fizetendő ár: $12\\,500 - 2\\,500 = 10\\,000$ Ft.

Ellenőrzés: a fizetendő a teljes ár 80%-a, $12\\,500 \\cdot 0{,}8 = 10\\,000$ Ft. ✓

**A helyes válasz: 10 000 Ft.**`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.4',
      title: 'Kettős akció a sportboltban',
      difficulty: 5,
      scenario: 'Egy télikabát eredeti ára **32 000 Ft**. A szezon végi kiárusításon először **25%-kal** leárazták, majd a maradék készletre további **10%** kedvezményt adtak a már csökkentett árból.',
      question: 'Mennyibe kerül most a kabát?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Eredeti ár',
            price: '32 000 Ft'
          },
          {
            label: '1. leárazás',
            price: '−25%'
          },
          {
            label: '2. leárazás (további)',
            price: '−10%'
          }
        ]
      },
      options: ['20 800 Ft', '21 600 Ft', '22 400 Ft', '24 000 Ft'],
      answer: '21 600 Ft',
      keywords: ['százalékérték', 'egymást követő kedvezmény', 'árváltozás'],
      solution: `**1. leárazás (−25%):** az eredeti ár 75%-a marad:
$32\\,000 \\cdot 0{,}75 = 24\\,000$ Ft.

**2. leárazás (−10% a csökkentett árból):** ennek a 90%-át kell kifizetni:
$24\\,000 \\cdot 0{,}9 = \\mathbf{21\\,600}$ Ft.

*A 20 800 Ft akkor jönne ki, ha a két százalékot egyszerűen összeadnánk (−35%) — de a második kedvezmény már a kisebb alapból (24 000 Ft-ból) számítódik.*`
    }
  }
};
