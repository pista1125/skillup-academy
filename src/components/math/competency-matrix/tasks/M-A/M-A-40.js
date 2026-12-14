export default {
  id: 'M-A-40',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Új kerékpárút építése',
      difficulty: 4,
      scenario: 'Két falu között **3 km** hosszú kerékpárutat építenek. Az első héten **1250 m**-t, a második héten **950 m**-t készítettek el belőle.',
      question: 'Hány méter kerékpárút van még hátra?',
      visual: {
        type: 'table',
        caption: 'Elkészült szakaszok',
        headers: ['Időszak', 'Hossz'],
        rows: [
          ['1. hét', '1250 m'],
          ['2. hét', '950 m'],
          ['Teljes terv', '3 km']
        ]
      },
      options: ['700 m', '800 m', '900 m', '1200 m'],
      answer: '800 m',
      keywords: ['hosszúság', 'mértékegység-átváltás', 'kivonás'],
      solution: `Váltsuk át a teljes hosszt méterbe! 1 km = 1000 m, tehát:

- teljes terv: 3 km = **3000 m**
- eddig elkészült: 1250 + 950 = **2200 m**
- hátravan: 3000 − 2200 = **800 m**`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '2.4',
      title: 'Kerékpárút — aszfaltozás',
      difficulty: 4,
      scenario: 'Egy **2,5 km hosszú, 2 m széles** kerékpárutat aszfaltoznak. Az aszfalt **0,05 m vastag**.',
      question: 'Hány **m³ aszfaltra** van szükség?',
      visual: {
        type: 'rectangle',
        widthM: 2500,
        heightM: 2,
        label: 'Kerékpárút (vastagság: 0,05 m)',
        unit: 'm'
      },
      options: ['125 m³', '250 m³', '500 m³', '2500 m³'],
      answer: '250 m³',
      keywords: ['térfogat', 'kerékpárút'],
      solution: '2,5 km = 2500 m. $V = 2500 \\cdot 2 \\cdot 0{,}05 = \\mathbf{250}$ m³.'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Szántóföld bevetése — hektár és négyzetméter',
      difficulty: 5,
      scenario: 'Egy téglalap alakú szántóföld **400 m** hosszú és **150 m** széles. A gazda **hektáronként 180 kg** búzavetőmagot szór el ($1\\text{ hektár} = 10\\,000\\text{ m}^2$). A vetőmagot **25 kg**-os zsákokban árulják.',
      question: 'Legalább hány zsák vetőmagot kell vásárolnia a gazdának?',
      visual: {
        type: 'rectangle',
        widthM: 400,
        heightM: 150,
        label: '1 hektár = 10 000 m²',
        fill: '#fef3c7',
        unit: 'm'
      },
      options: ['43 zsák', '44 zsák', '48 zsák', '432 zsák'],
      answer: '44 zsák',
      keywords: ['hektár', 'mértékegység-átváltás', 'terület', 'felfelé kerekítés'],
      solution: `**A szántóföld területe:**
$$T = 400 \\cdot 150 = 60\\,000\\text{ m}^2 = 6\\text{ hektár}$$

**Szükséges vetőmag:**
$$6 \\cdot 180 = 1080\\text{ kg}$$

**Zsákok száma:**
$$1080 : 25 = 43{,}2 \\implies \\mathbf{44}\\text{ zsák}$$

*A 43 zsák csak $1075$ kg-ot tartalmazna, ezért felfelé kell kerekíteni. A 432 zsák akkor jön ki, ha $1\\text{ hektár} = 1000\\text{ m}^2$-rel számolunk.*`
    }
  }
};
