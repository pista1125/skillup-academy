export default {
  id: 'H-A-45',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Zsebpénz gyűjtése',
      difficulty: 4,
      scenario: 'Kati minden héten félretesz a zsebpénzéből a perselyébe: az 1. héten **200 Ft**-ot, a 2. héten **300 Ft**-ot, a 3. héten **400 Ft**-ot, és minden héten 100 Ft-tal többet tesz bele.',
      question: 'Mennyi pénz lesz Kati perselyében **összesen** az első **5 hét** után?',
      visual: {
        type: 'sequence',
        elements: ['200', '300', '400', '500', '?']
      },
      options: ['600 Ft', '1 500 Ft', '2 000 Ft', '2 500 Ft'],
      answer: '2 000 Ft',
      keywords: ['sorozat összege', 'pénz', 'szabálykövetés'],
      solution: `Először keressük meg az 5. hét összegét:
- 500 + 100 = 600 Ft.

Ezután adjuk össze mind az öt hét félretett pénzét:
- 200 + 300 + 400 + 500 + 600 = **2 000 Ft**.

*Vigyázz: a 600 Ft csak az 5. héten betett összeg, nem a teljes persely!*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Zsebpénz — sorozat',
      difficulty: 4,
      scenario: 'Zsófi az első héten **500 Ft** zsebpénzt kap, és minden héten **100 Ft-tal többet**, mint az előzőn.',
      question: 'Mennyit kap a **12. héten**?',
      visual: {
        type: 'sequence',
        elements: ['500', '600', '700', '800', '...', '?']
      },
      options: ['1500 Ft', '1600 Ft', '1700 Ft', '1800 Ft'],
      answer: '1600 Ft',
      keywords: ['sorozat', 'n-edik tag'],
      solution: '$a_{12} = 500 + 11 \\cdot 100 = \\mathbf{1600}$ Ft.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '2.4',
      title: 'Két testvér megtakarítása',
      difficulty: 5,
      scenario: 'Lilinek jelenleg **14 000 Ft** megtakarítása van, és minden héten **1500 Ft**-ot tesz félre. Bátyjának, Máténak **26 000 Ft**-ja van, ő pedig hetente **900 Ft**-ot tesz félre.',
      question: 'Hány hét múlva lesz pontosan ugyanannyi pénzük?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Lili megtakarítása',
            formula: '14 000 + 1500 · h'
          },
          {
            label: 'Máté megtakarítása',
            formula: '26 000 + 900 · h'
          }
        ]
      },
      options: ['12 hét', '15 hét', '20 hét', '25 hét'],
      answer: '20 hét',
      keywords: ['elsőfokú egyenlet', 'lineáris összefüggés', 'megtakarítás'],
      solution: `Jelölje $h$ az eltelt hetek számát! Egyenlőség akkor áll fenn, ha:
$$14\\,000 + 1500h = 26\\,000 + 900h$$

Rendezzük az egyenletet:
$$1500h - 900h = 26\\,000 - 14\\,000$$
$$600h = 12\\,000 \\implies h = 12\\,000 : 600 = \\mathbf{20}\\text{ hét}.$$

Ellenőrzés: mindkettőjüknek $14\\,000 + 30\\,000 = 44\\,000$ Ft-ja lesz.

*Másképp: Máté előnye 12 000 Ft, Lili hetente $1500 - 900 = 600$ Ft-tal dolgozza le ezt, így $12\\,000 : 600 = 20$ hét kell.*`
    }
  }
};
