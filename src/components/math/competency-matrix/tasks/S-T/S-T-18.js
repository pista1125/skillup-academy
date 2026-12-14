export default {
  id: 'S-T-18',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Matekdolgozat jegyei',
      difficulty: 2,
      scenario: 'Az oszlopdiagram a 4.a osztály legutóbbi matekdolgozatának jegyeit mutatja.',
      question: 'Hány tanuló kapott **legalább 4-est** (vagyis 4-est vagy 5-öst)?',
      visual: {
        type: 'barChart',
        xLabel: 'Érdemjegy',
        yLabel: 'Tanulók (fő)',
        yMax: 10,
        bars: [
          {
            label: '2-es',
            value: 2,
            color: '#f97316'
          },
          {
            label: '3-as',
            value: 5,
            color: '#eab308'
          },
          {
            label: '4-es',
            value: 9,
            color: '#3b82f6'
          },
          {
            label: '5-ös',
            value: 8,
            color: '#22c55e'
          }
        ]
      },
      options: ['9 tanuló', '14 tanuló', '17 tanuló', '24 tanuló'],
      answer: '17 tanuló',
      keywords: ['oszlopdiagram', 'gyakoriság', 'legalább'],
      solution: `A 4-est és az 5-öst kapott tanulók számát összeadjuk:
9 + 8 = **17 tanuló** kapott legalább 4-est.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Félévi jegyek eloszlása',
      difficulty: 2,
      scenario: 'Egy osztályban a matematika félévi jegyek eloszlását oszlopdiagram mutatja.',
      question: 'Hány tanuló kapott **ötöst**?',
      visual: {
        type: 'barChart',
        xLabel: 'Jegy',
        yLabel: 'Tanulók száma',
        yMin: 0,
        yMax: 10,
        bars: [
          {
            label: '1',
            value: 1,
            color: '#ef4444'
          },
          {
            label: '2',
            value: 2,
            color: '#f97316'
          },
          {
            label: '3',
            value: 6,
            color: '#eab308'
          },
          {
            label: '4',
            value: 8,
            color: '#84cc16'
          },
          {
            label: '5',
            value: 5,
            color: '#22c55e'
          }
        ]
      },
      options: ['3', '5', '6', '8'],
      answer: '5',
      keywords: ['oszlopdiagram', 'osztályzat'],
      solution: `**Az 5-ös jegy oszlopa 5 tanulót mutat.**

**A helyes válasz: 5.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Könyvolvasási kihívás — összegzett oldalszám',
      difficulty: 3,
      scenario: 'Eszter egy héten át minden nap feljegyezte, hány oldalt olvasott el a kedvenc regényéből. Az adatokat az oszlopdiagram mutatja.',
      question: 'Melyik napon érte el vagy lépte túl az addig elolvasott oldalak összege a **100 oldalt**?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Hétfő',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Kedd',
            value: 30,
            color: '#16a34a'
          },
          {
            label: 'Szerda',
            value: 20,
            color: '#16a34a'
          },
          {
            label: 'Csütörtök',
            value: 35,
            color: '#16a34a'
          },
          {
            label: 'Péntek',
            value: 40,
            color: '#16a34a'
          }
        ],
        xLabel: 'Nap',
        yLabel: 'Elolvasott oldalak (db)',
        yMax: 45
      },
      options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
      answer: 'Csütörtök',
      keywords: ['oszlopdiagram', 'halmozott összeg', 'adatleolvasás'],
      solution: `Számítsuk ki a halmozott oldalszámot napról napra:
- Hétfő: $25$ oldal
- Kedd: $25 + 30 = 55$ oldal
- Szerda: $55 + 20 = 75$ oldal
- Csütörtök: $75 + 35 = \\mathbf{110}$ oldal ($\\ge 100$)

Eszter **csütörtökön** lépte túl a 100 elolvasott oldalt.

*Szerda végén még csak 75 oldalnál tartott, pénteken pedig már a 150-et is elérte.*`
    }
  }
};
