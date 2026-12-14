export default {
  id: 'M-T-01',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Konyhai mérleg és a cukor',
      difficulty: 2,
      scenario: 'Bori palacsintához mér ki cukrot a konyhai mérlegen. A skála 0-tól 1000 grammig mutat.',
      question: 'Hány gramm cukor hiányzik még ahhoz, hogy pontosan **1 kilogramm** legyen a tálban?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        unit: 'g',
        value: 750,
        label: 'Mérleg kijelzése'
      },
      options: ['150 g', '250 g', '350 g', '750 g'],
      answer: '250 g',
      keywords: ['skála', 'mérleg', 'kilogramm', 'gramm'],
      solution: `A mérleg **750 g**-ot mutat, és **1 kg = 1000 g**.

1000 − 750 = **250 g** hiányzik még.`
    },
    6: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Konyhai mérleg',
      difficulty: 2,
      scenario: 'Anna egy digitális mérleget lát a konyhában.',
      question: 'Hány gramm a mérlegen látható lisztmennyiség?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        unit: 'g',
        value: 650,
        label: 'Mérleg kijelzése'
      },
      options: ['550 g', '600 g', '650 g', '700 g'],
      answer: '650 g',
      keywords: ['skála', 'leolvasás', 'mérleg'],
      solution: `**Skálaleolvasás lépései:**

1. A skálán **0-tól 1000 g-ig** terjed a tartomány, 100 g-os osztásokkal.
2. A mutató a **600 g** és **700 g** közötti szakasz közepén áll — ez **650 g**.
3. Helyes válasz: **650 g**.`
    },
    8: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Laboratóriumi mérleg',
      difficulty: 2,
      scenario: 'A kémiaórán egy tálcán konyhasót mérnek le. A mérleg skálája a tálca és a só együttes tömegét mutatja grammban. A tálca üresen **0,25 kg**.',
      question: 'Hány kilogramm só van a tálcán?',
      visual: {
        type: 'scale',
        min: 0,
        max: 2000,
        step: 250,
        value: 1350,
        unit: 'g',
        label: 'Tálca + só együttes tömege'
      },
      options: ['1,1 kg', '1,6 kg', '1,15 kg', '0,85 kg'],
      answer: '1,1 kg',
      keywords: ['skála', 'mértékegység-átváltás', 'tömeg'],
      solution: `A mérleg **1350 g**-ot mutat, ami kilogrammban:
$1350\\text{ g} = 1{,}35\\text{ kg}$.

A só tömege a tálca tömegének levonásával:
$1{,}35 - 0{,}25 = \\mathbf{1{,}1}\\text{ kg}$.

*Az 1,6 kg akkor adódna, ha összeadnánk a két tömeget.*`
    }
  }
};
