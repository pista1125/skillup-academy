export default {
  id: 'H-K-14',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.6',
      title: 'Almás és körtés láda',
      difficulty: 7,
      scenario: 'Egy **almás láda** és egy **körtés láda** együtt **26 kg**. Egy almás láda és **két** körtés láda együtt **38 kg**.',
      question: 'Hány kilogramm egy **almás láda**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. mérés',
            formula: '1 almás + 1 körtés = 26 kg'
          },
          {
            label: '2. mérés',
            formula: '1 almás + 2 körtés = 38 kg'
          }
        ]
      },
      options: ['12 kg', '13 kg', '14 kg', '16 kg'],
      answer: '14 kg',
      keywords: ['összefüggés', 'különbség', 'tömeg'],
      solution: `Hasonlítsuk össze a két mérést!

A 2. mérésben pontosan **1 körtés ládával** van több, mint az 1. mérésben.
Ezért a tömegek különbsége éppen 1 körtés láda tömege:
38 − 26 = **12 kg** egy körtés láda.

Most már az 1. mérésből megkapjuk az almás ládát:
26 − 12 = **14 kg**.

Ellenőrzés: 14 + 12 = 26 kg, és 14 + 12 + 12 = 38 kg.

*Vigyázz: a 12 kg a körtés láda tömege — mindig ellenőrizd, melyik ládát kérdezi a feladat!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Testvérek kora',
      difficulty: 7,
      scenario: 'Anna most **4×** idősebb, mint öccse. **9 év múlva** csak 2× annyi idős lesz.',
      question: 'Hány évesek most?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'A = 4P',
            result: ''
          },
          {
            label: '9 év múlva',
            formula: 'A + 9 = 2(P + 9)',
            result: ''
          }
        ]
      },
      options: ['P=3, A=12', 'P=4, A=13', 'P=5, A=14', 'P=2, A=11'],
      answer: 'P=3, A=12',
      keywords: ['egyenlet'],
      solution: '$4x + 9 = 2(x + 9)$ → $x = 3$. **Anna: 12, öcs: 3**.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '3.2',
      title: 'Megállási távolság képlete',
      difficulty: 6,
      scenario: 'Száraz aszfalton egy autó teljes megállási távolságát (méterben) az $s = 0{,}3 \\cdot v + \\frac{v^2}{150}$ képlet közelíti, ahol $v$ a sebesség km/h-ban. Az első tag a reakcióút, a második tag ($\\frac{v^2}{150}$) pedig a fékút. Egy fékezési tesztnél a fékút pontosan **24 méter** volt.',
      question: 'Mennyi volt az autó teljes megállási távolsága ($s$)?',
      visual: {
        type: 'formula',
        formula: 's = 0,3 · v + v² / 150',
        variables: [
          {
            name: 's',
            desc: 'teljes megállási távolság (m)'
          },
          {
            name: 'v',
            desc: 'haladási sebesség (km/h)'
          },
          {
            name: 'v² / 150',
            desc: 'fékút = 24 m'
          }
        ]
      },
      options: ['36 m', '42 m', '48 m', '60 m'],
      answer: '42 m',
      keywords: ['képletátrendezés', 'négyzetgyök', 'behelyettesítés'],
      solution: `**1. A sebesség meghatározása a fékútból:**
$$\\frac{v^2}{150} = 24$$
$$v^2 = 24 \\cdot 150 = 3600 \\Rightarrow v = 60\\text{ km/h}.$$

**2. A reakcióút kiszámítása:**
$$0{,}3 \\cdot 60 = 18\\text{ m}.$$

**3. Teljes megállási távolság:**
$$s = 18 + 24 = \\mathbf{42\\text{ m}}.$$

*A 60 m csapda: ez a kiszámított sebesség számértéke (km/h), még nem a megállási távolság.*`
    }
  }
};
