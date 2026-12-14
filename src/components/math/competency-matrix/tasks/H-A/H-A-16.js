export default {
  id: 'H-A-16',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Füzetek a papírboltban',
      difficulty: 3,
      scenario: 'A papírboltban **3 egyforma füzet** összesen **540 Ft-ba** kerül. Eszter **7 ilyen füzetet** szeretne venni az új tanévre.',
      question: 'Mennyit fizet Eszter a **7 füzetért**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: '3 db füzet',
            price: '540 Ft'
          },
          {
            label: '7 db füzet',
            price: '? Ft'
          }
        ]
      },
      options: ['1080 Ft', '1260 Ft', '1440 Ft', '1620 Ft'],
      answer: '1260 Ft',
      keywords: ['arányosság', 'egységár', 'vásárlás'],
      solution: `Először számoljuk ki **1 füzet** árát:
- 540 : 3 = **180 Ft**

Ezután szorozzuk meg 7-tel:
- 7 · 180 = 7 · 100 + 7 · 80 = 700 + 560 = **1260 Ft**

*Vigyázz: a 1080 Ft csak 6 füzet ára (2 · 540 Ft)!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Áremelés — 15%',
      difficulty: 4,
      scenario: 'Egy kiflit a pékségben **15%-kal** drágított. Az új ára **345 Ft**.',
      question: 'Mennyi volt az **eredeti** ár?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredeti ár',
            formula: '100%',
            result: '?'
          },
          {
            label: 'Új ár',
            formula: '115% = 345 Ft',
            result: ''
          }
        ]
      },
      options: ['280 Ft', '300 Ft', '320 Ft', '330 Ft'],
      answer: '300 Ft',
      keywords: ['százalékalap', 'áremelés'],
      solution: '$115\\% = 345$ → $1\\% = 3$. $100\\% = \\mathbf{300}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.4',
      title: 'Áremelés, majd akció — nettó változás',
      difficulty: 5,
      scenario: 'Egy sportboltban egy kerékpár árát tavasszal **20%-kal megemelték**, majd ősszel a megemelt árat **25%-kal csökkentették**.',
      question: 'Hogyan változott a kerékpár őszi ára az eredeti (tavaszi emelés előtti) árához képest?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Tavaszi változás',
            formula: 'eredeti ár · 1,20',
            result: '+20%'
          },
          {
            label: 'Őszi változás',
            formula: 'új ár · 0,75',
            result: '−25%'
          }
        ]
      },
      options: ['10%-kal csökkent', '5%-kal csökkent', 'Változatlan maradt', '5%-kal nőtt'],
      answer: '10%-kal csökkent',
      keywords: ['százalékos változás', 'egymás utáni százalék'],
      solution: `Legyen az eredeti ár $A$. A tavaszi 20%-os emelés után az ár $1{,}2 \\cdot A$.

Az őszi 25%-os csökkentés után ennek $75\\%$-a marad:
$$1{,}2 \\cdot A \\cdot 0{,}75 = 0{,}9 \\cdot A.$$

Mivel az új ár az eredeti $90\\%$-a, a végső ár **10%-kal csökkent**.

*Az 5%-os csökkenés tipikus csapda ($+20\\% - 25\\% = -5\\%$), mert a két százalékszámításnak más az alapja.*`
    }
  }
};
