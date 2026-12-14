export default {
  id: 'S-T-42',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Napi olvasási idő',
      difficulty: 1,
      scenario: 'Bence feljegyezte, hány percet olvasott hétfőtől péntekig. Az adatokat az oszlopdiagram mutatja.',
      question: 'Melyik napon olvasott Bence a **legkevesebbet**?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Hétfő',
            value: 25,
            color: '#3b82f6'
          },
          {
            label: 'Kedd',
            value: 15,
            color: '#3b82f6'
          },
          {
            label: 'Szerda',
            value: 30,
            color: '#3b82f6'
          },
          {
            label: 'Csüt.',
            value: 20,
            color: '#3b82f6'
          },
          {
            label: 'Péntek',
            value: 35,
            color: '#3b82f6'
          }
        ],
        yMax: 40,
        yLabel: 'Idő (perc)'
      },
      options: ['Hétfőn', 'Kedden', 'Csütörtökön', 'Pénteken'],
      answer: 'Kedden',
      keywords: ['oszlopdiagram', 'legkisebb érték'],
      solution: `A legalacsonyabb oszlop a **Kedd** fölött van (**15 perc**).

Tehát **kedden** olvasott a legkevesebbet.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Napi alvásidő',
      difficulty: 2,
      scenario: 'Egy héten át feljegyezték, Peti hány órát aludt egy-egy éjjel.',
      question: 'Melyik nap aludt a **legkevesebbet**?',
      visual: {
        type: 'barChart',
        xLabel: 'Nap',
        yLabel: 'Óra',
        yMin: 0,
        yMax: 12,
        bars: [
          {
            label: 'H',
            value: 9,
            color: '#2563eb'
          },
          {
            label: 'K',
            value: 8,
            color: '#2563eb'
          },
          {
            label: 'Sze',
            value: 6,
            color: '#ef4444'
          },
          {
            label: 'Cs',
            value: 9,
            color: '#2563eb'
          },
          {
            label: 'P',
            value: 7,
            color: '#f59e0b'
          },
          {
            label: 'Szo',
            value: 10,
            color: '#22c55e'
          },
          {
            label: 'V',
            value: 11,
            color: '#22c55e'
          }
        ]
      },
      options: ['Hétfő', 'Szerda', 'Péntek', 'Vasárnap'],
      answer: 'Szerda',
      keywords: ['oszlopdiagram', 'minimum'],
      solution: `**A legkisebb oszlop (6 óra) a szerdához tartozik.**

**A helyes válasz: Szerda.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Alvásidő hétköznap és hétvégén',
      difficulty: 3,
      scenario: 'A csoportosított oszlopdiagram négy nyolcadikos diák átlagos napi alvásidejét mutatja hétköznap és hétvégén.',
      question: 'Kinek a **legnagyobb a különbsége** a hétvégi és a hétköznapi alvásideje között?',
      visual: {
        type: 'groupedBar',
        categories: ['Anna', 'Bence', 'Csilla', 'Dávid'],
        series: [
          {
            name: 'Hétköznap',
            color: '#2563eb',
            values: [7, 8, 6, 8]
          },
          {
            name: 'Hétvége',
            color: '#16a34a',
            values: [9, 9, 10, 10]
          }
        ],
        yMax: 12,
        yLabel: 'Alvásidő (óra)'
      },
      options: ['Anna', 'Bence', 'Csilla', 'Dávid'],
      answer: 'Csilla',
      keywords: ['csoportosított oszlopdiagram', 'adatleolvasás', 'különbség'],
      solution: `Számoljuk ki mindenkinek a hétvégi és a hétköznapi alvásideje közötti különbséget:

- Anna: $9 - 7 = 2$ óra
- Bence: $9 - 8 = 1$ óra
- **Csilla:** $10 - 6 = \\mathbf{4}$ óra
- Dávid: $10 - 8 = 2$ óra

A legnagyobb különbség **Csillánál** van (4 óra).

*Dávid is 10 órát alszik hétvégén, de hétköznap is 8-at, így nála a különbség csak 2 óra.*`
    }
  }
};
