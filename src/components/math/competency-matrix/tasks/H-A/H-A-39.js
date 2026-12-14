export default {
  id: 'H-A-39',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '2.4',
      title: 'Gyertya égése',
      difficulty: 5,
      scenario: 'Egy **24 cm** magas gyertya egyenletesen ég. A táblázatban látható, milyen magas maradt az első két óra után.',
      question: 'Milyen magas lesz a gyertya **5 óra** égés után?',
      visual: {
        type: 'table',
        caption: 'A gyertya magassága',
        headers: ['Égési idő', 'Magasság'],
        rows: [
          ['0 óra', '24 cm'],
          ['1 óra', '21 cm'],
          ['2 óra', '18 cm'],
          ['5 óra', '?']
        ]
      },
      options: ['6 cm', '9 cm', '12 cm', '15 cm'],
      answer: '9 cm',
      keywords: ['változók kapcsolata', 'csökkenő sorozat', 'táblázat'],
      solution: `Nézzük meg, mennyit fogy a gyertya 1 óra alatt:
- 24 − 21 = 3 cm óránként.

5 óra alatt elfogy: 5 · 3 = 15 cm.
Ennyi marad belőle: 24 − 15 = **9 cm**.

*Vigyázz: a 15 cm az elfogyott rész, a kérdés a megmaradt magasság!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Áremelés után leárazás',
      difficulty: 5,
      scenario: 'Egy termék ára **10%-kal drágult**, majd **10%-kal csökkent**. Eredeti ár: **5000 Ft**.',
      question: 'Mennyi a **végső ár**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredeti',
            formula: '5000 Ft',
            result: ''
          },
          {
            label: '+10%',
            formula: '5500',
            result: ''
          },
          {
            label: '−10%',
            formula: '?',
            result: ''
          }
        ]
      },
      options: ['4900 Ft', '4950 Ft', '5000 Ft', '5050 Ft'],
      answer: '4950 Ft',
      keywords: ['százalék', 'összetett'],
      solution: '$5000 \\cdot 1{,}1 \\cdot 0{,}9 = 5000 \\cdot 0{,}99 = \\mathbf{4950}$ Ft.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.4',
      title: 'Vissza az eredeti árra',
      difficulty: 6,
      scenario: 'Egy téli kabát árát a szezon kezdetén **25%-kal megemelték**.',
      question: 'Hány százalékkal kell csökkenteni az **új árat**, hogy pontosan visszaálljon az eredeti ár?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. lépés (áremelés)',
            formula: 'Eredeti ár → +25%'
          },
          {
            label: '2. lépés (leárazás)',
            formula: 'Új ár → −?% = Eredeti ár'
          }
        ]
      },
      options: ['15%', '20%', '25%', '30%'],
      answer: '20%',
      keywords: ['százalékláb', 'százalékalap változása', 'áremelés'],
      solution: `Válasszunk egy kényelmes eredeti árat, például **100 zed**-et (az eredmény független az eredeti ártól):
- 25%-os emelés után az új ár: $100 \\cdot 1{,}25 = 125$ zed.
- Ahhoz, hogy visszajussunk 100 zedre, **25 zeddel** kell csökkenteni a 125 zedes árat.

Ennek aránya az új árhoz képest:
$$\\frac{25}{125} = \\frac{1}{5} = 0{,}20 = \\mathbf{20\\%}.$$

*A 25% a leggyakoribb csapda: ha a 125-ből vonnánk le 25%-ot, akkor $125 \\cdot 0{,}75 = 93{,}75$-öt kapnánk, ami már kevesebb az eredeti árnál.*`
    }
  }
};
