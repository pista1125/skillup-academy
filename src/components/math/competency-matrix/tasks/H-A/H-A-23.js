export default {
  id: 'H-A-23',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Biciklitúra a térképen',
      difficulty: 4,
      scenario: 'A biciklitérképen **3 cm** a valóságban **6 km-t** jelent. A család egy **14 km hosszú** túraútvonalat tervez.',
      question: 'Hány centiméter hosszú ez az útvonal a térképen?',
      visual: {
        type: 'table',
        caption: 'Biciklitérkép léptéke',
        headers: ['Térképen', 'Valóságban'],
        rows: [
          ['3 cm', '6 km'],
          ['1 cm', '2 km'],
          ['?', '14 km']
        ]
      },
      options: ['6 cm', '7 cm', '8 cm', '28 cm'],
      answer: '7 cm',
      keywords: ['méretarány', 'térkép', 'osztás'],
      solution: `Ha 3 cm a valóságban 6 km, akkor **1 cm** a térképen:
- 6 : 3 = **2 km**

A 14 km-es útvonal hossza a térképen:
- 14 : 2 = **7 cm**

*Vigyázz: a térképen a távolság száma kisebb lesz, osztani kell 2-vel, nem szorozni!*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 2:7',
      difficulty: 4,
      scenario: 'A arány **2 : 7**. Ha A mennyiség 60...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '2 egység = 60',
            result: ''
          },
          {
            label: 'B',
            formula: '7 egység = ?',
            result: ''
          }
        ]
      },
      options: ['160', '210', '260', '420'],
      answer: '210',
      keywords: ['arányosság'],
      solution: '1 egység = $30$. 7 egység = **210**.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '2.4',
      title: 'Uszodabérlet vagy napijegy?',
      difficulty: 6,
      scenario: 'Egy uszodában a napijegy **1 800 Ft**, amely tartalmazza az öltözőszekrény használatát is. A havi bérlet **13 500 Ft**-ba kerül, viszont bérlettel minden belépéskor **350 Ft** szekrénydíjat külön kell fizetni.',
      question: 'Legalább hány alkalommal kell uszodába menni egy hónapban ahhoz, hogy a bérlet **olcsóbb** legyen a napijegyeknél?',
      visual: {
        type: 'table',
        caption: 'Uszodai díjszabás',
        headers: ['Jegy típusa', 'Havi alapdíj', 'Belépésenkénti díj'],
        rows: [
          ['Napijegy', '0 Ft', '1 800 Ft'],
          ['Havi bérlet', '13 500 Ft', '350 Ft (szekrény)']
        ]
      },
      options: ['8 alkalom', '9 alkalom', '10 alkalom', '11 alkalom'],
      answer: '10 alkalom',
      keywords: ['egyenlőtlenség', 'felfelé kerekítés', 'lineáris összefüggés'],
      solution: `Legyen a havi látogatások száma $n$. A bérlet akkor olcsóbb, ha:
$$13\\,500 + 350n < 1800n$$
$$13\\,500 < 1450n$$
$$n > \\frac{13\\,500}{1450} \\approx 9{,}31.$$

Mivel $n$ csak egész szám lehet, legalább **10 alkalommal** kell menni (9 alkalomnál a bérlet $16\\,650$ Ft, a napijegyek $16\\,200$ Ft; 10 alkalomnál a bérlet $17\\,000$ Ft, a napijegyek $18\\,000$ Ft).

*A 8 alkalom akkor jön ki, ha elfelejtjük a 350 Ft-os szekrénydíjat ($13\\,500 : 1800 = 7{,}5 \\to 8$).*`
    }
  }
};
