export default {
  id: 'H-A-07',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Csomagküldés visszafelé',
      difficulty: 5,
      scenario: 'Egy csomagküldő cégnél a szállítási díj **350 Ft alapdíjból** és **kilogrammonként 250 Ft-ból** áll. Zoli csomagjáért összesen **1350 Ft-ot** fizettek.',
      question: 'Hány kilogramm volt Zoli csomagja?',
      visual: {
        type: 'formula',
        formula: 'Díj = 350 + tömeg · 250',
        variables: [
          {
            name: '350 Ft',
            desc: 'alapdíj'
          },
          {
            name: '250 Ft',
            desc: '1 kg díja'
          }
        ]
      },
      options: ['3 kg', '4 kg', '5 kg', '6 kg'],
      answer: '4 kg',
      keywords: ['hozzárendelési szabály', 'visszafelé számolás', 'osztás'],
      solution: `Számoljunk visszafelé!

1. Először vonjuk le az alapdíjat a teljes összegből:
   1350 − 350 = **1000 Ft** (ennyibe került a csomag súlya)
2. Osszuk el ezt 250 Ft-tal, mert 1 kg 250 Ft:
   1000 : 250 = **4 kg**

*Ellenőrzés: 350 + 4 · 250 = 350 + 1000 = 1350 Ft. Helyes!*`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Taxi viteldíj',
      difficulty: 4,
      scenario: 'Egy taxi viteldíja: **800 Ft alapdíj**, és **280 Ft** kilométerenként.',
      question: 'Mennyibe kerül egy **7 km-es** út?',
      visual: {
        type: 'formula',
        formula: 'díj = 800 + 280 · k',
        variables: [
          {
            name: 'k',
            desc: 'megtett kilométer'
          }
        ],
        example: {
          k: 7
        }
      },
      options: ['1 960 Ft', '2 240 Ft', '2 760 Ft', '3 080 Ft'],
      answer: '2 760 Ft',
      keywords: ['hozzárendelési szabály', 'behelyettesítés'],
      solution: `**Behelyettesítés:**

$\\text{díj} = 800 + 280 \\cdot 7 = 800 + 1960 = \\mathbf{2760}$ Ft.`
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Két taxitársaság összehasonlítása',
      difficulty: 5,
      scenario: 'Egy városban két taxitársaság működik, eltérő alapdíjjal és kilométerdíjjal (lásd a táblán). Mindkét cégnél a teljes viteldíj az alapdíj és a megtett távolsággal arányos díj összege.',
      question: 'Hány kilométeres út esetén fizetünk **pontosan ugyanannyit** mindkét társaságnál?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Villám Taxi',
            formula: '900 Ft + 380 Ft/km'
          },
          {
            label: 'Korona Taxi',
            formula: '1 500 Ft + 320 Ft/km'
          }
        ]
      },
      options: ['8 km', '10 km', '12 km', '15 km'],
      answer: '10 km',
      keywords: ['lineáris függvény', 'egyenlet', 'összehasonlítás'],
      solution: `Legyen a megtett út $x$ km. A két viteldíj egyenlősége:
$$900 + 380x = 1500 + 320x$$
$$380x - 320x = 1500 - 900$$
$$60x = 600 \\implies x = \\mathbf{10}\\text{ km}.$$

Ellenőrzés: $900 + 3800 = 4700$ Ft és $1500 + 3200 = 4700$ Ft.

*A 15 km akkor jön ki, ha a két alapdíj különbségét (600 Ft) hibásan 40-nel osztjuk, vagy a kilométerdíjak különbségét elnézzük.*`
    }
  }
};
