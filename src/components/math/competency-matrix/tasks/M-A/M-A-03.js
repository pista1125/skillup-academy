export default {
  id: 'M-A-03',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Kerti medence feltöltése',
      difficulty: 5,
      scenario: 'Egy kerti kismedencébe **2 m³** víz fér (1 m³ = 1 000 liter). A locsolócsőből percenként **20 liter** víz folyik bele.',
      question: 'Hány perc alatt telik meg az üres medence?',
      visual: {
        type: 'pool',
        volumeM3: 2,
        flowLmin: 20
      },
      options: ['40 perc', '50 perc', '100 perc', '200 perc'],
      answer: '100 perc',
      keywords: ['űrmérték', 'átváltás', 'osztás'],
      solution: `Először váltsuk át a medence térfogatát literbe:
2 m³ = 2 · 1 000 = **2 000 liter**.

Most osszuk el a percenkénti 20 literrel:
2 000 : 20 = **100 perc**.

*Vigyázz: az 50 perc csak 1 m³ (1 000 liter) feltöltéséhez lenne elég!*`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Medence feltöltése',
      difficulty: 4,
      scenario: 'Egy medence térfogata **5,4 m³**. A kerti csapból percenként **3 liter** víz folyik.',
      question: 'Hány óra alatt telik meg a medence, ha folyamatosan engedjük a vizet?',
      visual: {
        type: 'pool',
        volumeM3: 5.4,
        flowLmin: 3
      },
      options: ['25 óra', '30 óra', '45 óra', '90 óra'],
      answer: '30 óra',
      keywords: ['mértékegység-átváltás', 'térfogat', 'idő'],
      solution: `**Térfogat átváltása literre, majd idő számítása:**

1. $5{,}4$ m³ = $5400$ liter.
2. Összes perc: $\\dfrac{5400}{3} = 1800$ perc.
3. Óra: $\\dfrac{1800}{60} = 30$ óra.

**A helyes válasz: 30 óra.**`
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Öntözőtartály feltöltése',
      difficulty: 4,
      scenario: 'Egy kerti öntözőtartály térfogata **6 m³**, és jelenleg **25%-ig** van tele vízzel. Egy szivattyúval **30 liter/perc** sebességgel töltik tovább egészen a teljes megtelésig.',
      question: 'Hány percig kell működnie a szivattyúnak?',
      visual: {
        type: 'pool',
        volumeM3: 6,
        flowLmin: 30
      },
      options: ['50 perc', '150 perc', '180 perc', '200 perc'],
      answer: '150 perc',
      keywords: ['mértékegység-átváltás', 'köbméter', 'liter', 'százalék'],
      solution: `**Átváltás literre:** $1\\text{ m}^3 = 1\\,000\\text{ liter}$, tehát a tartály teljes térfogata $6 \\cdot 1\\,000 = 6\\,000\\text{ liter}$.

**Hiányzó vízmennyiség:** a tartály 25%-a már tele van, így $75\\%$-át kell még feltölteni:
$6\\,000 \\cdot 0{,}75 = 4\\,500\\text{ liter}$.

**Feltöltési idő:** $4\\,500 : 30 = \\mathbf{150}$ perc.

*Az 50 perc a már benne lévő 25% feltöltési ideje, a 200 perc pedig a teljesen üres tartályé lenne.*`
    }
  }
};
