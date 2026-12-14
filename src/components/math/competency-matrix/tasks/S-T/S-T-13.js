export default {
  id: 'S-T-13',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc italok a menzán',
      difficulty: 2,
      scenario: 'Megkérdezték a negyedikeseket, melyik italt szeretik a legjobban. Mindenki pontosan egyszer szavazott.',
      question: 'Hány gyerek szavazott **összesen**?',
      visual: {
        type: 'barChart',
        yLabel: 'Szavazatok (db)',
        yMax: 12,
        bars: [
          {
            label: 'Víz',
            value: 8,
            color: '#38bdf8'
          },
          {
            label: 'Almalé',
            value: 11,
            color: '#22c55e'
          },
          {
            label: 'Kakaó',
            value: 9,
            color: '#a16207'
          },
          {
            label: 'Tea',
            value: 5,
            color: '#f59e0b'
          }
        ]
      },
      options: ['28 gyerek', '31 gyerek', '33 gyerek', '35 gyerek'],
      answer: '33 gyerek',
      keywords: ['oszlopdiagram', 'összesen', 'összeadás'],
      solution: `Összeadjuk az összes oszlop értékét:
8 + 11 + 9 + 5 = **33 gyerek** szavazott összesen.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc italok — oszlopdiagram',
      difficulty: 2,
      scenario: 'A napközisek között felmérték, milyen italt kérnek leggyakrabban ebédhez.',
      question: 'Hányan kérnek **vizet**?',
      visual: {
        type: 'barChart',
        xLabel: 'Ital',
        yLabel: 'Tanulók száma',
        yMin: 0,
        yMax: 20,
        bars: [
          {
            label: 'Víz',
            value: 14,
            color: '#0ea5e9'
          },
          {
            label: 'Tea',
            value: 9,
            color: '#84cc16'
          },
          {
            label: 'Lé',
            value: 11,
            color: '#f59e0b'
          },
          {
            label: 'Tej',
            value: 6,
            color: '#e2e8f0'
          }
        ]
      },
      options: ['9', '11', '14', '20'],
      answer: '14',
      keywords: ['oszlopdiagram', 'adatleolvasás'],
      solution: `**Leolvasás:**

A **Víz** oszlopa **14**-ig ér fel.

**A helyes válasz: 14.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Napi gyaloglás — számtani átlag',
      difficulty: 2,
      scenario: 'Bence öt tanítási napon feljegyezte, hány kilométert gyalogolt. Az eredményeket az oszlopdiagram mutatja.',
      question: 'Átlagosan hány kilométert gyalogolt Bence egy nap ezen a héten?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Hétfő',
            value: 6,
            color: '#2563eb'
          },
          {
            label: 'Kedd',
            value: 8,
            color: '#2563eb'
          },
          {
            label: 'Szerda',
            value: 5,
            color: '#2563eb'
          },
          {
            label: 'Csütörtök',
            value: 9,
            color: '#2563eb'
          },
          {
            label: 'Péntek',
            value: 7,
            color: '#2563eb'
          }
        ],
        xLabel: 'Nap',
        yLabel: 'Távolság (km)',
        yMax: 10
      },
      options: ['6 km', '6,5 km', '7 km', '7,5 km'],
      answer: '7 km',
      keywords: ['számtani átlag', 'oszlopdiagram'],
      solution: `Az öt nap távolságainak összege:

$$6 + 8 + 5 + 9 + 7 = 35\\text{ km}.$$

Az átlag:

$$\\frac{35}{5} = \\mathbf{7}\\text{ km}.$$

*Ha csak a hétfői és a keddi, vagy csak a legkisebb és legnagyobb értéket átlagolnánk, véletlenül itt ugyanaz jönne ki ($\\frac{5+9}{2}=7$), de általában minden adatot össze kell adni.*`
    }
  }
};
