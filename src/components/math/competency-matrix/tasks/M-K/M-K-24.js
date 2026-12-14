export default {
  id: 'M-K-24',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '3.2',
      title: 'Almák a kosárban',
      difficulty: 6,
      scenario: 'A konyhai mérleg egy kosarat mutat, amelyben **6 egyforma alma** van. Az üres kosár tömege **240 g**.',
      question: 'Hány gramm **egyetlen alma**?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1500,
        step: 150,
        value: 1200,
        unit: 'g',
        label: 'Kosár + 6 alma'
      },
      options: ['140 g', '160 g', '200 g', '240 g'],
      answer: '160 g',
      keywords: ['mérleg', 'skála', 'tömeg'],
      solution: `A mérleg **1 200 g**-ot mutat, ez a kosár és a 6 alma tömege együtt.

Vonjuk le az üres kosár tömegét: 1 200 − 240 = **960 g** (ennyi a 6 alma).

Egy alma tömege: 960 : 6 = **160 g**.

*Vigyázz: a 200 g akkor jön ki, ha elfelejted levonni a kosár 240 g-ját (1 200 : 6 = 200)!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Születésnap — meghívók',
      difficulty: 6,
      scenario: 'Lacika **30 meghívót** ír a születésnapra. A fiúknak **3 meghívón több** lesz, mint a lányoknak. Egyenlő mennyiségű fiú és lány érkezik családtagonként (minden vendég egyedül jön).',
      question: 'Hány **fiút** hívott meg Lacika?',
      visual: {
        type: 'formula',
        formula: 'f + l = 30, f = l + 3',
        variables: [
          {
            name: 'f',
            desc: 'fiúk száma'
          },
          {
            name: 'l',
            desc: 'lányok száma'
          }
        ]
      },
      options: ['13,5', '15', '16', '16,5'],
      answer: '16,5',
      keywords: ['egyenletrendszer', 'születésnap'],
      solution: `$f + l = 30$ és $f = l + 3$.

$(l+3) + l = 30 \\Rightarrow 2l = 27 \\Rightarrow l = 13{,}5$.

$f = 13{,}5 + 3 = \\mathbf{16{,}5}$.

*Megjegyzés: nem egész megoldás mutatja, hogy a feltétel csak elméleti.*`
    },
    8: {
      contentSub: '1.2.6',
      thinkingSub: '3.2',
      title: 'Megállási távolság nedves úton',
      difficulty: 6,
      scenario: 'Egy személyautó megállási távolsága (méterben) a reakcióút és a fékút összege (lásd a képleteket). Nedves úton a fékút a száraz úti érték **1,5-szerese**, a reakcióút viszont változatlan. Egy autós **70 km/óra** sebességgel halad **nedves úton**, és **70 méterrel** maga előtt akadályt észlel.',
      question: 'Meg tud-e állni az akadály előtt, és hány méterrel előtte (vagy mennyivel csúszna túl)?',
      visual: {
        type: 'formula',
        formula: 's_r = 0,28 · v   |   s_f(száraz) = v² / 140',
        variables: [
          {
            name: 'v',
            desc: 'sebesség (km/óra)'
          },
          {
            name: 's_r',
            desc: 'reakcióút (m)'
          },
          {
            name: 's_f',
            desc: 'fékút száraz úton (m); nedves úton 1,5-szerese'
          }
        ]
      },
      options: [
        'Igen, 15,4 m-rel az akadály előtt megállna',
        'Igen, 17,5 m-rel az akadály előtt megállna',
        'Nem, 2,1 m-rel túlcsúszna',
        'Nem, 11,9 m-rel túlcsúszna'
      ],
      answer: 'Nem, 2,1 m-rel túlcsúszna',
      keywords: ['képlet behelyettesítés', 'megállási távolság', 'tizedes törtek'],
      solution: `Helyettesítsük be $v = 70$-et:
1. **Reakcióút:**
   $$s_r = 0{,}28 \\cdot 70 = 19{,}6 \\text{ m.}$$
2. **Fékút száraz úton:**
   $$s_{f,\\text{száraz}} = \\frac{70^2}{140} = \\frac{4900}{140} = 35 \\text{ m.}$$
3. **Fékút nedves úton:**
   $$s_{f,\\text{nedves}} = 35 \\cdot 1{,}5 = 52{,}5 \\text{ m.}$$
4. **Teljes megállási távolság:**
   $$19{,}6 + 52{,}5 = 72{,}1 \\text{ m.}$$

Mivel $72{,}1 - 70 = \\mathbf{2{,}1 \\text{ m}}$, az autó nem tud megállni, **2,1 m-rel túlcsúszna**.

*A 15,4 m a száraz fékúttal számol; a 17,5 m kihagyja a reakcióutat; a 11,9 m pedig a reakcióutat is hibásan megszorozza 1,5-tel.*`
    }
  }
};
