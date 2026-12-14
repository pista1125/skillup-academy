export default {
  id: 'H-A-04',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Kerékpárkölcsönzés szabálya',
      difficulty: 4,
      scenario: 'A tóparti kölcsönzőben egy kerékpár **alapdíja 400 Ft**, és ezen felül **minden óra 300 Ft-ba** kerül.',
      question: 'Mennyit fizet Bence, ha **4 órára** kölcsönöz egy kerékpárt?',
      visual: {
        type: 'formula',
        formula: 'Fizetendő = 400 + órák száma · 300',
        variables: [
          {
            name: '400 Ft',
            desc: 'egyszeri alapdíj'
          },
          {
            name: '300 Ft',
            desc: 'óránkénti díj'
          }
        ]
      },
      options: ['1200 Ft', '1500 Ft', '1600 Ft', '2800 Ft'],
      answer: '1600 Ft',
      keywords: ['hozzárendelési szabály', 'alapdíj', 'kétlépéses számítás'],
      solution: `Először számoljuk ki a 4 óra díját:
- 4 · 300 = **1200 Ft**

Ehhez adjuk hozzá az egyszeri alapdíjat:
- 1200 + 400 = **1600 Ft**

*Vigyázz: az alapdíjat csak egyszer kell kifizetni, nem minden órában!*`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Telefondíj — hozzárendelési szabály',
      difficulty: 5,
      scenario: 'Egy telefontarifa: **2 500 Ft havi alapdíj**, emellett percenként **12 Ft** a beszélgetés ára.',
      question: 'Mennyibe kerül a **45 perc** beszélgetést tartalmazó havidíj?',
      visual: {
        type: 'formula',
        formula: 'havidíj = 2500 + 12 · p',
        variables: [
          {
            name: 'p',
            desc: 'percek száma'
          }
        ],
        example: {
          p: 45
        }
      },
      options: ['2 540 Ft', '3 040 Ft', '4 500 Ft', '4 540 Ft'],
      answer: '3 040 Ft',
      keywords: ['hozzárendelési szabály', 'behelyettesítés'],
      solution: `**Behelyettesítés:**

$\\text{havidíj} = 2500 + 12 \\cdot 45 = 2500 + 540 = \\mathbf{3040}$ Ft.`
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Mobilnet díjcsomag — visszaszámolás',
      difficulty: 5,
      scenario: 'Egy mobilnet-csomag havi alapdíja **2 800 Ft**, amely **4 GB** adatforgalmat tartalmaz. Ha az ügyfél ennél többet használ, minden további egész GB díja **450 Ft**. Gergő áprilisi számlája pontosan **5 950 Ft** lett.',
      question: 'Hány GB adatforgalmat használt fel Gergő áprilisban?',
      visual: {
        type: 'formula',
        formula: 'D(x) = 2 800 + 450 · (x − 4),  ha x ≥ 4',
        variables: [
          {
            name: 'D(x)',
            desc: 'havi számlaösszeg (Ft)'
          },
          {
            name: 'x',
            desc: 'felhasznált adatforgalom (GB)'
          }
        ]
      },
      options: ['7 GB', '9 GB', '11 GB', '13 GB'],
      answer: '11 GB',
      keywords: ['hozzárendelési szabály', 'lineáris összefüggés', 'egyenlet'],
      solution: `Írjuk fel az egyenletet a $D(x) = 5950$ feltételre:
$$2800 + 450 \\cdot (x - 4) = 5950$$
$$450 \\cdot (x - 4) = 5950 - 2800 = 3150$$
$$x - 4 = 3150 : 450 = 7 \\implies x = 7 + 4 = \\mathbf{11}\\text{ GB}.$$

*A 7 GB csak a 4 GB-os kereten felüli többletforgalom; nem szabad elfelejteni hozzáadni az alapdíjban foglalt 4 GB-ot.*`
    }
  }
};
