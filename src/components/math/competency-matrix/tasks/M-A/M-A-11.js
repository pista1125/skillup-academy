export default {
  id: 'M-A-11',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.6',
      thinkingSub: '2.2',
      title: 'Rollerkölcsönzés a parkban',
      difficulty: 4,
      scenario: 'A parkban a rollerkölcsönzés alapdíja **300 Ft**, és ehhez minden óráért **200 Ft**-ot kell fizetni. Bence **4 órára** kölcsönzött rollert.',
      question: 'Hány forintot fizetett összesen?',
      visual: {
        type: 'formula',
        formula: 'Díj = 300 Ft + 200 Ft · órák száma',
        variables: [
          {
            name: 'Alapdíj',
            desc: '300 Ft egyszeri díj'
          },
          {
            name: 'Óradíj',
            desc: '200 Ft minden órára'
          }
        ]
      },
      options: ['800 Ft', '1 100 Ft', '1 400 Ft', '2 000 Ft'],
      answer: '1 100 Ft',
      keywords: ['behelyettesítés', 'műveleti sorrend', 'szorzás'],
      solution: `Először a 4 óra díját számoljuk ki szorzással:
200 · 4 = **800 Ft**.

Ehhez adjuk hozzá az egyszeri alapdíjat:
300 + 800 = **1 100 Ft**.

*Vigyázz: ne add össze előbb a 300-at és a 200-at (500 · 4 = 2 000 Ft), mert az alapdíjat csak egyszer kell kifizetni!*`
    },
    6: {
      contentSub: '1.2.6',
      thinkingSub: '2.2',
      title: 'Taxi viteldíj',
      difficulty: 4,
      scenario: 'A taxi viteldíját a $D = 700 + 320 \\cdot k$ képlettel számolják, ahol **k** a megtett kilométer.',
      question: 'Mennyibe kerül egy **8 km**-es út?',
      visual: {
        type: 'formula',
        formula: 'D = 700 + 320 · k',
        variables: [
          {
            name: '700 Ft',
            desc: 'alapdíj'
          },
          {
            name: '320 Ft',
            desc: 'km-enkénti díj'
          },
          {
            name: 'k',
            desc: 'megtett km'
          }
        ],
        example: {
          k: 8
        }
      },
      options: ['2 560 Ft', '2 860 Ft', '3 260 Ft', '3 560 Ft'],
      answer: '3 260 Ft',
      keywords: ['behelyettesítés', 'szöveges feladat'],
      solution: `**Behelyettesítés:**

$$D = 700 + 320 \\cdot 8 = 700 + 2560 = 3260\\ \\text{Ft}.$$

**A helyes válasz: 3 260 Ft.**`
    },
    8: {
      contentSub: '1.2.6',
      thinkingSub: '2.3',
      title: 'Autóbérlési ajánlatok',
      difficulty: 3,
      scenario: 'Egy hétvégi kirándulásra két autókölcsönző ajánlatát hasonlítják össze. A bérleti díjat forintban a megadott képletek adják meg, ahol $n$ a napok száma, $k$ pedig a megtett kilométerek száma. A család **3 napra** bérelne autót, és **260 km**-t tervez megtenni.',
      question: 'Mennyivel olcsóbb a kedvezőbb ajánlat?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Alfa Autó',
            formula: 'D = 9 500 · n + 65 · k'
          },
          {
            label: 'Béta Rent',
            formula: 'D = 12 000 · n + 40 · k'
          }
        ]
      },
      options: ['1 000 Ft', '2 500 Ft', '4 000 Ft', '6 500 Ft'],
      answer: '1 000 Ft',
      keywords: ['behelyettesítés', 'képlet', 'költség-összehasonlítás'],
      solution: `Helyettesítsük be az $n = 3$ és $k = 260$ értékeket mindkét képletbe:

- **Alfa Autó:** $9\\,500 \\cdot 3 + 65 \\cdot 260 = 28\\,500 + 16\\,900 = 45\\,400$ Ft.
- **Béta Rent:** $12\\,000 \\cdot 3 + 40 \\cdot 260 = 36\\,000 + 10\\,400 = 46\\,400$ Ft.

**Különbség:** $46\\,400 - 45\\,400 = \\mathbf{1\\,000}$ Ft (az Alfa Autó ennyivel olcsóbb).

*A 6 500 Ft csak a kilométerdíjak különbsége, a 2 500 Ft pedig csupán az 1 napi alapdíjak eltérése.*`
    }
  }
};
