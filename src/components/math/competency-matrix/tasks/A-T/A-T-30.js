export default {
  id: 'A-T-30',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Vitorlás fordulása',
      difficulty: 2,
      scenario: 'Egy vitorlás **észak (É)** felé halad, majd **jobbra** fordul egy negyed fordulatot.',
      question: 'Melyik égtáj felé halad ezután?',
      visual: {
        type: 'compass',
        center: '',
        points: [
          {
            label: 'É',
            direction: 'N'
          }
        ]
      },
      options: ['Kelet (K)', 'Nyugat (Ny)', 'Dél (D)', 'Észak (É)'],
      answer: 'Kelet (K)',
      keywords: ['égtájak', 'iránytű', 'fordulás'],
      solution: `Nézzük az iránytűt: ha észak (É) felé nézünk, akkor tőlünk **jobbra** van **kelet (K)**.

Egy negyed fordulat jobbra tehát **Kelet (K)** irányba visz.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Hajó fordulás',
      difficulty: 2,
      scenario: 'Egy hajó **délkeletre** tart. A kapitány **90°-ot balra** fordul.',
      question: 'Milyen irányba halad ezután a hajó?',
      visual: {
        type: 'compass',
        center: 'H',
        points: [
          {
            label: 'indul',
            direction: 'SE'
          }
        ]
      },
      options: ['Északkeletre', 'Északnyugatra', 'Délnyugatra', 'Keletre'],
      answer: 'Északkeletre',
      keywords: ['égtájak', 'fordulás', 'navigáció'],
      solution: `**90° balra** fordulás az iránytűn egy **negyed kör** az óramutatóval ellentétesen.

Délkelet (SE) $\\to$ 90° balra $\\to$ **Északkelet (NE)**.

A helyes válasz: **Északkeletre**.`
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Vitorlás irányváltása',
      difficulty: 2,
      scenario: 'Egy vitorlás hajó a Balatonon **északkeleti (ÉK)** irányba halad. A kormányos ezután **135°-kal az óramutató járásával megegyező irányba** (jobbra) fordítja a hajót.',
      question: 'Melyik égtáj felé halad a vitorlás a fordulás után?',
      visual: {
        type: 'compass',
        center: 'Hajó',
        points: [
          {
            direction: 'NE',
            label: 'ÉK'
          }
        ]
      },
      options: ['Dél (D)', 'Délkelet (DK)', 'Délnyugat (DNy)', 'Nyugat (Ny)'],
      answer: 'Dél (D)',
      keywords: ['égtájak', 'elfordulás', 'iránytű'],
      solution: `A nyolc fő- és mellékégtáj között egy-egy lépés $360^\\circ : 8 = 45^\\circ$.

$135^\\circ = 3 \\cdot 45^\\circ$, tehát **3 lépést** fordulunk az óramutató járásával megegyezően:

$\\text{ÉK} \\xrightarrow{+45^\\circ} \\text{K} \\xrightarrow{+45^\\circ} \\text{DK} \\xrightarrow{+45^\\circ} \\mathbf{\\text{D}}$.

A hajó **Dél (D)** felé halad tovább.`
    }
  }
};
