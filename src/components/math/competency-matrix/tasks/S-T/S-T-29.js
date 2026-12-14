export default {
  id: 'S-T-29',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Társasjáték-délután pontjai',
      difficulty: 1,
      scenario: 'Négy csapat társasjátékozott a napköziben. Az oszlopdiagram a csapatok pontszámát mutatja.',
      question: 'Hány pontot szerzett a **Rókák** csapata?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Sünik',
            value: 14,
            color: '#f59e0b'
          },
          {
            label: 'Rókák',
            value: 18,
            color: '#ef4444'
          },
          {
            label: 'Baglyok',
            value: 12,
            color: '#6366f1'
          },
          {
            label: 'Vidrák',
            value: 16,
            color: '#10b981'
          }
        ],
        yMax: 20,
        yLabel: 'Pontszám'
      },
      options: ['12 pont', '14 pont', '16 pont', '18 pont'],
      answer: '18 pont',
      keywords: ['oszlopdiagram', 'leolvasás'],
      solution: `A **Rókák** oszlopa **18**-ig ér fel, és a tetején is a **18** szerepel.

A Rókák csapata **18 pontot** szerzett.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Sportbajnokság — csapatok pontjai',
      difficulty: 2,
      scenario: 'Egy iskolai sportbajnokság végeredményét oszlopdiagram mutatja.',
      question: 'Hány pontot szerzett a **Tigrisek** csapata?',
      visual: {
        type: 'barChart',
        xLabel: 'Csapat',
        yLabel: 'Pont',
        yMin: 0,
        yMax: 30,
        bars: [
          {
            label: 'Sasok',
            value: 22,
            color: '#a16207'
          },
          {
            label: 'Tigrisek',
            value: 18,
            color: '#f97316'
          },
          {
            label: 'Farkasok',
            value: 25,
            color: '#64748b'
          },
          {
            label: 'Medvék',
            value: 15,
            color: '#92400e'
          }
        ]
      },
      options: ['15', '18', '22', '25'],
      answer: '18',
      keywords: ['oszlopdiagram', 'leolvasás'],
      solution: `**A Tigrisek oszlopa 18 pontig ér fel.**

**A helyes válasz: 18.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Kosárlabdacsapat pontjai — terjedelem',
      difficulty: 3,
      scenario: 'Az iskolai kosárlabdacsapat öt bajnoki mérkőzésen szerzett pontjait az oszlopdiagram mutatja.',
      question: 'Mennyi az öt mérkőzés pontszámainak **terjedelme**?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: '1. meccs',
            value: 64,
            color: '#2563eb'
          },
          {
            label: '2. meccs',
            value: 52,
            color: '#2563eb'
          },
          {
            label: '3. meccs',
            value: 78,
            color: '#16a34a'
          },
          {
            label: '4. meccs',
            value: 61,
            color: '#2563eb'
          },
          {
            label: '5. meccs',
            value: 70,
            color: '#2563eb'
          }
        ],
        xLabel: 'Mérkőzések',
        yLabel: 'Pontszám',
        yMax: 85
      },
      options: ['6 pont', '26 pont', '64 pont', '65 pont'],
      answer: '26 pont',
      keywords: ['terjedelem', 'oszlopdiagram', 'statisztika'],
      solution: `A terjedelem a legnagyobb és a legkisebb adat különbsége:

- Legnagyobb pontszám: $78$ (3. meccs)
- Legkisebb pontszám: $52$ (2. meccs)

$$\\text{Terjedelem} = 78 - 52 = \\mathbf{26}\\text{ pont}$$

*A 6 pont az utolsó és az első meccs különbsége ($70 - 64$), a 65 pont pedig a pontszámok átlaga.*`
    }
  }
};
