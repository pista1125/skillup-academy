export default {
  id: 'H-K-23',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Két csónak találkozása',
      difficulty: 6,
      scenario: 'Egy tó két partja **1 800 m**-re van egymástól. Egyszerre indul el egymás felé két evezős csónak: a piros percenként **100 m**-t, a kék percenként **80 m**-t tesz meg.',
      question: 'Hány **perc** múlva találkoznak?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Piros csónak',
            formula: '100 m / perc →'
          },
          {
            label: 'Kék csónak',
            formula: '← 80 m / perc'
          },
          {
            label: 'Távolság',
            formula: '1 800 m'
          }
        ]
      },
      options: ['9 perc', '10 perc', '18 perc', '20 perc'],
      answer: '10 perc',
      keywords: ['egymás felé haladás', 'távolság', 'idő'],
      solution: `Mivel a két csónak **egymás felé** halad, minden percben közelednek egymáshoz:
100 + 80 = **180 m**-rel 1 perc alatt.

Hány perc alatt teszik meg együtt az 1 800 m távolságot?
1 800 : 180 = **10 perc**.

Ellenőrzés: 10 perc alatt a piros 1 000 m-t, a kék 800 m-t evez, együtt 1 000 + 800 = 1 800 m.

*Vigyázz: a 18 perc csak akkor lenne jó, ha csak a piros csónak evezne egyedül!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Vonatok szembe — számítás',
      difficulty: 6,
      scenario: 'Budapestről és Miskolcról egyszerre indul el két vonat egymás felé. A távolság **180 km**. Az egyik 70 km/h, a másik 90 km/h sebességgel halad.',
      question: 'Hány **perc** múlva találkoznak?',
      visual: {
        type: 'formula',
        formula: 't = s / (v_1 + v_2)',
        variables: [
          {
            name: 's',
            desc: '180 km'
          },
          {
            name: 'v_1',
            desc: '70 km/h'
          },
          {
            name: 'v_2',
            desc: '90 km/h'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['55', '60', '67,5', '72'],
      answer: '67,5',
      keywords: ['egyenlet', 'mozgás'],
      solution: '$t = 180 \\div 160 = 1{,}125$ h $= \\mathbf{67{,}5}$ perc.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Utolérés az autópályán',
      difficulty: 7,
      scenario: 'Egy teherautó állandó **80 km/h** sebességgel elindul egy autópálya-pihenőhelyről. **45 perccel később** ugyaninnen, ugyanabba az irányba elindul egy személyautó állandó **110 km/h** sebességgel.',
      question: 'A személyautó indulásától számítva hány óra múlva éri utol a teherautót, és milyen messze a pihenőhelytől?',
      visual: {
        type: 'formula',
        formula: 's = v · t',
        variables: [
          {
            name: 'Teherautó',
            desc: 'v₁ = 80 km/h, előny: 45 perc (0,75 óra)'
          },
          {
            name: 'Személyautó',
            desc: 'v₂ = 110 km/h, utolérés ideje: t'
          }
        ]
      },
      options: [
        '1,5 óra múlva, 165 km-re',
        '2 óra múlva, 160 km-re',
        '2 óra múlva, 220 km-re',
        '2,75 óra múlva, 220 km-re'
      ],
      answer: '2 óra múlva, 220 km-re',
      keywords: ['utolérés', 'elsőfokú egyenlet', 'sebesség'],
      solution: `Jelölje $t$ (órában) a személyautó indulásától az utolérésig eltelt időt. Ekkor a teherautó már $t + 0{,}75$ órája halad.

**Egyenlet a megtett utak egyenlőségére:**
$$110 \\cdot t = 80 \\cdot (t + 0{,}75)$$
$$110t = 80t + 60$$
$$30t = 60 \\Rightarrow t = \\mathbf{2\\text{ óra}}.$$

**Távolság a pihenőhelytől:**
$$s = 110 \\cdot 2 = \\mathbf{220\\text{ km}}.$$

*A „2 óra, 160 km” a teherautó 2 óra alatti útja (az előny nélkül); a „2,75 óra” pedig a teherautó indulásától mért idő, nem a személyautóétól.*`
    }
  }
};
