export default {
  id: 'S-T-19',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Napi olvasás átlaga',
      difficulty: 4,
      scenario: 'Peti 4 napon át felírta, hány oldalt olvasott el a kedvenc könyvéből.',
      question: 'Hány oldalt olvasott el Peti **átlagosan** egy nap alatt?',
      visual: {
        type: 'table',
        caption: 'Elolvasott oldalak száma',
        headers: ['Nap', 'Oldalak száma'],
        rows: [
          ['Hétfő', '10 oldal'],
          ['Kedd', '14 oldal'],
          ['Szerda', '12 oldal'],
          ['Csütörtök', '16 oldal']
        ]
      },
      options: ['12 oldal', '13 oldal', '14 oldal', '15 oldal'],
      answer: '13 oldal',
      keywords: ['átlag', 'összeadás', 'osztás'],
      solution: `1. Összeadjuk a 4 nap oldalait:
10 + 14 + 12 + 16 = **52 oldal**.

2. Elosztjuk a napok számával (4-gyel):
52 : 4 = **13 oldal** volt a napi átlag.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Napi internethasználat',
      difficulty: 2,
      scenario: 'Egy felmérésben a 20 diáktól megkérdezték, naponta hány órát internetezik.',
      question: 'Hány tanuló internetezik naponta **2 órát**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Napi internetes órák',
        headers: ['Óra', 'Tanulók száma'],
        rows: [
          ['0', 1],
          ['1', 4],
          ['2', 7],
          ['3', 5],
          ['4', 3]
        ]
      },
      options: ['3', '5', '7', '8'],
      answer: '7',
      keywords: ['gyakoriság', 'táblázat'],
      solution: `**A 2 óra soránál 7 áll.**

Ellenőrzés: $1+4+7+5+3 = 20$ ✓

**A helyes válasz: 7.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '1.2',
      title: 'Tanulási idő és pontszám — pontdiagram',
      difficulty: 2,
      scenario: 'Nyolc diák egy témazáró előtti felkészülési idejét (óra) és az elért pontszámát (legfeljebb 50 pont) pontdiagramon ábrázolták.',
      question: 'Milyen összefüggés olvasható le a pontdiagramról a felkészülési idő és a pontszám között?',
      visual: {
        type: 'scatterPlot',
        points: [
          {
            x: 1,
            y: 18
          },
          {
            x: 2,
            y: 24
          },
          {
            x: 3,
            y: 28
          },
          {
            x: 4,
            y: 33
          },
          {
            x: 5,
            y: 36
          },
          {
            x: 6,
            y: 42
          },
          {
            x: 7,
            y: 45
          },
          {
            x: 8,
            y: 48
          }
        ],
        xMin: 0,
        xMax: 10,
        yMin: 0,
        yMax: 50,
        xLabel: 'Felkészülési idő (óra)',
        yLabel: 'Elért pontszám'
      },
      options: [
        'Pozitív kapcsolat: több tanulással jellemzően magasabb pontszám jár',
        'Negatív kapcsolat: több tanulással alacsonyabb pontszám jár',
        'Nincs felismerhető kapcsolat a két adat között',
        'Minden diák pontosan ugyanannyi pontot ért el'
      ],
      answer: 'Pozitív kapcsolat: több tanulással jellemzően magasabb pontszám jár',
      keywords: ['pontdiagram', 'korreláció', 'adatábrázolás'],
      solution: `A pontok balról jobbra haladva egyenletesen felfelé emelkednek: a hosszabb felkészülési időhöz magasabb pontszám tartozik.

Ez **pozitív (növekvő) kapcsolatot** jelent a két változó között.

*Negatív kapcsolatnál a pontok balról jobbra lefelé tartanának, kapcsolat hiányában pedig rendezetlenül szóródnának.*`
    }
  }
};
