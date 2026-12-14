export default {
  id: 'M-A-37',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '2.1',
      title: 'Eladott limonádék a héten',
      difficulty: 2,
      scenario: 'Dóriék a sportnapon limonádét árultak. Az oszlopdiagram mutatja, hány pohárral adtak el négy különböző napon.',
      question: 'Hány pohár limonádét adtak el **összesen** a két legforgalmasabb napon?',
      visual: {
        type: 'barChart',
        yLabel: 'Poharak (db)',
        yMax: 40,
        bars: [
          {
            label: 'Csütörtök',
            value: 18,
            color: '#3b82f6'
          },
          {
            label: 'Péntek',
            value: 24,
            color: '#3b82f6'
          },
          {
            label: 'Szombat',
            value: 35,
            color: '#16a34a'
          },
          {
            label: 'Vasárnap',
            value: 29,
            color: '#16a34a'
          }
        ]
      },
      options: ['53 pohár', '59 pohár', '64 pohár', '106 pohár'],
      answer: '64 pohár',
      keywords: ['oszlopdiagram', 'összehasonlítás', 'összeadás'],
      solution: `Keressük meg a két legmagasabb oszlopot a diagramon:

- Szombat: **35 pohár**
- Vasárnap: **29 pohár**

Adjuk össze a két számot: 35 + 29 = **64 pohár**.

*Vigyázz: a 106 pohár mind a négy nap összege, a kérdés csak a két legforgalmasabb napot kérdezi!*`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '2.2',
      title: 'Heti zsebpénz — oszlopdiagram',
      difficulty: 4,
      scenario: 'Egy család 5 gyerekének heti zsebpénzét az oszlopdiagram mutatja.',
      question: 'Mennyi az **átlag** zsebpénz?',
      visual: {
        type: 'barChart',
        caption: 'Heti zsebpénz (Ft)',
        categories: ['Anna', 'Bence', 'Cili', 'Dávid', 'Emese'],
        values: [2500, 3000, 2000, 3500, 4000],
        yLabel: 'Ft'
      },
      options: ['2800 Ft', '3000 Ft', '3200 Ft', '3500 Ft'],
      answer: '3000 Ft',
      keywords: ['átlag', 'család'],
      solution: `Összeg: $2500 + 3000 + 2000 + 3500 + 4000 = 15000$ Ft.

Átlag: $15000 / 5 = \\mathbf{3000}$ Ft.`
    },
    8: {
      contentSub: '1.3.1',
      thinkingSub: '2.4',
      title: 'Gyümölcsturmix — diagram és mérőpohár',
      difficulty: 3,
      scenario: 'Zsófi egy 1 literes mérőpohárban gyümölcsturmixot kever az oszlopdiagramon látható összetevőkből. Ezután a kész turmixból **2 dl**-t kiönt a húgának.',
      question: 'Hány milliliternél áll ezután a maradék turmix szintje a mérőpohár skáláján?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Narancslé',
            value: 175,
            color: '#f97316'
          },
          {
            label: 'Almalé',
            value: 150,
            color: '#22c55e'
          },
          {
            label: 'Mangópüré',
            value: 125,
            color: '#eab308'
          },
          {
            label: 'Víz',
            value: 200,
            color: '#3b82f6'
          }
        ],
        yLabel: 'ml',
        yMax: 250
      },
      options: ['450 ml', '550 ml', '630 ml', '650 ml'],
      answer: '450 ml',
      keywords: ['oszlopdiagram', 'skála', 'mértékegység-átváltás', 'ml és dl'],
      solution: `**Összetevők összesen** az oszlopdiagramról:
$$175 + 150 + 125 + 200 = 650\\text{ ml}$$

**Kiöntött mennyiség átváltása:** $2\\text{ dl} = 200\\text{ ml}$.

**Maradék turmix szintje:**
$$650 - 200 = \\mathbf{450}\\text{ ml}$$

*A 630 ml akkor adódik, ha $2\\text{ dl}$-t $20\\text{ ml}$-nek váltunk át; a 650 ml pedig a kiöntés előtti mennyiség.*`
    }
  }
};
