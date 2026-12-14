export default {
  id: 'M-A-23',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '2.4',
      title: 'Két doboz összehasonlítása',
      difficulty: 6,
      scenario: 'A kék dobozban **3 darab**, egyenként **450 g**-os mesekönyv van. A zöld dobozban **2 kg** alma van (a dobozok saját tömegét nem számítjuk).',
      question: 'Hány grammal **nehezebb** a zöld doboz tartalma a kék dobozénál?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék doboz',
            formula: '3 · 450 g könyv',
            result: '? g'
          },
          {
            label: 'Zöld doboz',
            formula: '2 kg alma',
            result: '2 000 g'
          }
        ]
      },
      options: ['550 g-mal', '650 g-mal', '750 g-mal', '1 350 g-mal'],
      answer: '650 g-mal',
      keywords: ['tömeg', 'átváltás', 'összehasonlítás'],
      solution: `Először számoljuk ki a kék dobozban lévő könyvek tömegét:
3 · 450 = **1 350 g**.

A zöld dobozban 2 kg = **2 000 g** alma van.

Vonjuk ki őket egymásból:
2 000 − 1 350 = **650 g**.

*Vigyázz: az 1 350 g még csak a könyvek tömege, nem a két doboz különbsége!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'ÁFA számítás — webshop',
      difficulty: 4,
      scenario: 'Egy webshopban egy termék **nettó ára 16 000 Ft**, az ÁFA **27%**.',
      question: 'Mennyi a **bruttó ár** (ÁFA-val együtt)?',
      visual: {
        type: 'priceTag',
        original: 16000,
        discountPercent: -27,
        currency: 'Ft',
        label: 'Nettó ár'
      },
      options: ['18 320 Ft', '19 320 Ft', '20 320 Ft', '22 320 Ft'],
      answer: '20 320 Ft',
      keywords: ['százalékszámítás', 'ÁFA', 'webshop'],
      solution: 'ÁFA: $16000 \\cdot 0{,}27 = 4320$ Ft. Bruttó: $16000 + 4320 = \\mathbf{20\\,320}$ Ft.'
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.4',
      title: 'Webshopos rendelés ÁFÁ-val és kuponnal',
      difficulty: 4,
      scenario: 'Egy webáruházban egy fejhallgató **nettó ára 20 000 Ft**, amelyre **27% ÁFA** rakódik. Panna rendelkezik egy kuponnal, amely a **bruttó árból 10%** kedvezményt ad, de a rendeléshez még **1 490 Ft** szállítási díjat kell fizetni.',
      question: 'Mennyit fizet Panna összesen?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Nettó ár',
            price: '20 000 Ft'
          },
          {
            label: 'ÁFA',
            price: '+27%'
          },
          {
            label: 'Kupon (bruttóból)',
            price: '−10%'
          },
          {
            label: 'Szállítás',
            price: '1 490 Ft'
          }
        ]
      },
      options: ['22 860 Ft', '24 350 Ft', '24 890 Ft', '26 890 Ft'],
      answer: '24 350 Ft',
      keywords: ['ÁFA', 'bruttó ár', 'kedvezmény', 'műveletsor'],
      solution: `**1. Bruttó ár (+27% ÁFA):**
$20\\,000 \\cdot 1{,}27 = 25\\,400$ Ft.

**2. Kuponkedvezmény (−10% a bruttó árból):**
$25\\,400 \\cdot 0{,}90 = 22\\,860$ Ft.

**3. Szállítási díjjal együtt:**
$22\\,860 + 1\\,490 = \\mathbf{24\\,350}$ Ft.

*A 24 890 Ft akkor adódna, ha a 27%-ból egyszerűen levonnánk 10%-ot (+17%), a 22 860 Ft pedig a szállítási díj nélküli összeg.*`
    }
  }
};
