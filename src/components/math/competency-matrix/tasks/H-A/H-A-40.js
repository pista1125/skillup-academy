export default {
  id: 'H-A-40',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Eperlekvár főzése',
      difficulty: 4,
      scenario: 'Nagymama **3 kosár** eperből **2 üveg** lekvárt tud főzni. A kertből ma **12 kosár** epret szedtek le.',
      question: 'Hány üveg lekvárt tud főzni a nagymama a **12 kosár** eperből?',
      visual: {
        type: 'table',
        caption: 'Lekvárfőzés aránya',
        headers: ['Eper (kosár)', 'Lekvár (üveg)'],
        rows: [
          ['3 kosár', '2 üveg'],
          ['6 kosár', '4 üveg'],
          ['12 kosár', '?']
        ]
      },
      options: ['6 üveg', '8 üveg', '9 üveg', '10 üveg'],
      answer: '8 üveg',
      keywords: ['arányosság', 'táblázat', 'szorzás'],
      solution: `Nézzük meg, hányszor annyi eper van ma, mint 3 kosár:
- 12 : 3 = 4-szer annyi eper.

Ezért a lekvár is **4-szer annyi** lesz:
- 4 · 2 = **8 üveg** lekvár.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Vitaminterv — napi adag',
      difficulty: 4,
      scenario: 'A napi ajánlott C-vitamin **80 mg**. A reggeli **50 mg**-ot tartalmaz.',
      question: 'Hány **százaléka** teljesült a napi adagnak?',
      visual: {
        type: 'formula',
        formula: 'arány = 50 / 80',
        variables: [
          {
            name: 'fogyasztott',
            desc: '50 mg'
          },
          {
            name: 'cél',
            desc: '80 mg'
          }
        ],
        example: {
          'eredmény': '?'
        }
      },
      options: ['50%', '60%', '62,5%', '75%'],
      answer: '62,5%',
      keywords: ['százalék', 'arány'],
      solution: '$50 \\div 80 = 0{,}625 = \\mathbf{62{,}5\\%}$.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '2.3',
      title: 'Fahrenheit átváltása Celsius-fokra',
      difficulty: 4,
      scenario: 'A Fahrenheit ($F$) és a Celsius ($C$) hőmérsékleti skála közötti összefüggést az **$F = 1{,}8 \\cdot C + 32$** képlet írja le. Egy amerikai időjárás-jelentés **68 °F**-ot mutat.',
      question: 'Hány °C-nak felel meg a 68 °F?',
      visual: {
        type: 'formula',
        formula: 'F = 1,8 · C + 32',
        variables: [
          {
            name: 'F',
            desc: 'hőmérséklet Fahrenheitben (68 °F)'
          },
          {
            name: 'C',
            desc: 'hőmérséklet Celsius-fokban (?)'
          }
        ]
      },
      options: ['18 °C', '20 °C', '36 °C', '55,6 °C'],
      answer: '20 °C',
      keywords: ['képlet átrendezése', 'egyenlet', 'hőmérséklet'],
      solution: `Helyettesítsük be $F = 68$-at a képletbe, és fejezzük ki $C$-t:
$$68 = 1{,}8 \\cdot C + 32$$

Vonjunk ki mindkét oldalból 32-t:
$$36 = 1{,}8 \\cdot C$$

Osszunk $1{,}8$-del:
$$C = 36 : 1{,}8 = \\mathbf{20}\\text{ °C}.$$

*A 36 °C esetén elmaradt az $1{,}8$-del való osztás, az 55,6 °C pedig akkor jön ki, ha kivonás helyett hozzáadtuk a 32-t ($100 : 1{,}8$).*`
    }
  }
};
