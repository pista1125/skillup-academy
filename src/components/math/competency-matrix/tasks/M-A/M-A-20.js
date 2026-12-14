export default {
  id: 'M-A-20',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.3',
      title: 'Gyűjtögetés a perselybe',
      difficulty: 2,
      scenario: 'Zoli perselyében már van **1 500 Ft**. A következő **6 héten** át minden héten betesz még **400 Ft**-ot, és nem vesz ki belőle semmit.',
      question: 'Hány forint lesz a perselyében a 6 hét végén?',
      visual: {
        type: 'table',
        caption: 'Zoli megtakarítása',
        headers: ['Kezdő összeg', 'Heti betét', 'Időtartam'],
        rows: [
          ['1 500 Ft', '400 Ft / hét', '6 hét']
        ]
      },
      options: ['2 400 Ft', '3 500 Ft', '3 900 Ft', '4 300 Ft'],
      answer: '3 900 Ft',
      keywords: ['szorzás', 'összeadás', 'pénzszámolás'],
      solution: `Először számoljuk ki, mennyit gyűjt össze a 6 hét alatt:
6 · 400 = **2 400 Ft**.

Ehhez adjuk hozzá a már meglévő összeget:
1 500 + 2 400 = **3 900 Ft**.`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Bank — kamat 1 évre',
      difficulty: 4,
      scenario: 'A bankban **180 000 Ft**-ot helyezel el **1 évre**, a kamat **4%**.',
      question: 'Mennyi **kamatot kapsz** 1 év múlva?',
      visual: {
        type: 'priceTag',
        original: 180000,
        discountPercent: 4,
        currency: 'Ft',
        label: 'Tőke és kamat'
      },
      options: ['4800 Ft', '6200 Ft', '7200 Ft', '7800 Ft'],
      answer: '7200 Ft',
      keywords: ['százalékszámítás', 'kamat', 'bank'],
      solution: '$180000 \\cdot \\tfrac{4}{100} = 7200$ Ft kamat.'
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Betét kamatos kamattal',
      difficulty: 5,
      scenario: 'Eszter **200 000 Ft**-ot helyez el egy megtakarítási számlán **évi 5%-os** kamatra. Az első év végén a kamatot nem veszi fel, hanem a tőkéhez írják, így a második évben már a megnövelt összeg kamatozik tovább 5%-kal.',
      question: 'Mennyi pénze lesz Eszternek a **második év végén**?',
      visual: {
        type: 'table',
        caption: 'Megtakarítás feltételei',
        headers: ['Kezdő tőke', 'Éves kamat', 'Futamidő'],
        rows: [
          ['200 000 Ft', '5% (tőkésítve)', '2 év']
        ]
      },
      options: ['210 000 Ft', '220 000 Ft', '220 500 Ft', '225 000 Ft'],
      answer: '220 500 Ft',
      keywords: ['kamatos kamat', 'százalékérték', 'pénzügyi matek'],
      solution: `**1. év vége:**
$200\\,000 \\cdot 1{,}05 = 210\\,000$ Ft (10 000 Ft kamat).

**2. év vége (kamatos kamat):**
$210\\,000 \\cdot 1{,}05 = \\mathbf{220\\,500}$ Ft (az 1. évi 10 000 Ft kamat is megkamatozik 500 Ft-tal).

*A 220 000 Ft egyszerű kamatozásnál (tőkésítés nélkül) jönne ki, a 210 000 Ft pedig csak az 1. év végi összeg.*`
    }
  }
};
