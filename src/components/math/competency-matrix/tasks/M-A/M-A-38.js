export default {
  id: 'M-A-38',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '2.4',
      title: 'Két bolt füzetárai',
      difficulty: 3,
      scenario: 'Az egyik papírboltban egy füzet **350 Ft**-ba kerül. A másik boltban **4 füzet** egy csomagban **1200 Ft**. Anna **4 füzetet** szeretne venni.',
      question: 'Mennyivel olcsóbb a csomag, mint ha darabonként venné meg a 4 füzetet?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. bolt (darabonként)',
            formula: '4 × 350 Ft',
            result: '? Ft'
          },
          {
            label: '2. bolt (csomag)',
            formula: '4 db együtt',
            result: '1200 Ft'
          }
        ]
      },
      options: ['150 Ft-tal', '200 Ft-tal', '250 Ft-tal', '350 Ft-tal'],
      answer: '200 Ft-tal',
      keywords: ['ár-összehasonlítás', 'szorzás', 'kivonás'],
      solution: `Számoljuk ki, mennyibe kerül 4 füzet az első boltban:

- darabonként: 4 · 350 = **1400 Ft**
- csomagban: **1200 Ft**
- a különbség: 1400 − 1200 = **200 Ft**

Tehát **200 Ft-tal** olcsóbb a csomag.`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Városnézés — jegyár emelés',
      difficulty: 4,
      scenario: 'Egy városnéző busz jegye **2500 Ft** volt, majd **8%-kal emelkedett**.',
      question: 'Mennyi lett az **új jegyár**?',
      visual: {
        type: 'priceTag',
        original: 2500,
        discountPercent: -8,
        currency: 'Ft',
        label: 'Áremelkedés'
      },
      options: ['2580 Ft', '2700 Ft', '2780 Ft', '2820 Ft'],
      answer: '2700 Ft',
      keywords: ['százalékos emelés', 'városnézés'],
      solution: 'Emelés: $2500 \\cdot 0{,}08 = 200$ Ft. Új ár: $2500 + 200 = \\mathbf{2700}$ Ft.'
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Nettó árból bruttó ár — 27%-os áfa',
      difficulty: 4,
      scenario: 'Egy webáruházban egy fejhallgató **nettó ára 18 000 Ft**, amelyre **27% áfa** rakódik. Online rendeléskor a bruttó árhoz még **1 290 Ft** szállítási díj adódik (a szállítási díj már bruttó ár).',
      question: 'Mennyit kell összesen fizetni a rendelésért?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Fejhallgató nettó ára',
            price: '18 000 Ft'
          },
          {
            label: 'ÁFA',
            price: '+27%'
          },
          {
            label: 'Szállítási díj (bruttó)',
            price: '1 290 Ft'
          }
        ]
      },
      options: ['21 990 Ft', '22 860 Ft', '24 150 Ft', '24 498 Ft'],
      answer: '24 150 Ft',
      keywords: ['százalékérték', 'áfa', 'bruttó ár'],
      solution: `**A fejhallgató bruttó ára (127%):**
$$18\\,000 \\cdot 1{,}27 = 22\\,860\\text{ Ft}$$

**Szállítási díjjal együtt:**
$$22\\,860 + 1290 = \\mathbf{24\\,150}\\text{ Ft}$$

*A 24 498 Ft akkor jön ki, ha tévesen a már bruttó szállítási díjra is rászámoljuk a 27% áfát; a 22 860 Ft-ból pedig lemaradt a szállítási díj.*`
    }
  }
};
