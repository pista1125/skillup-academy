export default {
  id: 'H-A-30',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Korcsolyapálya bérleti díja',
      difficulty: 4,
      scenario: 'A műjégpályán a belépő **600 Ft**, a korcsolyakölcsönzés pedig óránként **350 Ft**. Az összes költséget a keretben látható szabály adja meg.',
      question: 'Mennyit fizet Anna, ha **4 órát** korcsolyázik?',
      visual: {
        type: 'formula',
        formula: 'Díj = 600 + 350 · órák száma',
        variables: [
          {
            name: 'órák száma',
            desc: 'hány órát korcsolyázunk'
          }
        ],
        example: {
          '2 óra': '1 300 Ft'
        }
      },
      options: ['1 400 Ft', '1 950 Ft', '2 000 Ft', '2 350 Ft'],
      answer: '2 000 Ft',
      keywords: ['hozzárendelési szabály', 'behelyettesítés', 'díjszámítás'],
      solution: `Helyettesítsük be a 4 órát a szabályba! Először szorzunk:
- 350 · 4 = 1 400 Ft

Ezután hozzáadjuk a belépő árát:
- 600 + 1 400 = **2 000 Ft**

*Vigyázz: az 1 400 Ft csak a korcsolyakölcsönzés, a belépőt ne felejtsd el hozzáadni!*`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Telefondíj — 60 perc',
      difficulty: 4,
      scenario: 'Havi alapdíj: **3000 Ft**, perc: **10 Ft**.',
      question: 'Mennyi a **60 perces** hónap havidíja?',
      visual: {
        type: 'formula',
        formula: 'havidíj = 3000 + 10 · p',
        variables: [
          {
            name: 'p',
            desc: 'percek'
          }
        ],
        example: {
          p: 60
        }
      },
      options: ['3500', '3600', '3700', '4100'],
      answer: '3600',
      keywords: ['hozzárendelés', 'behelyettesítés'],
      solution: '$3000 + 10 \\cdot 60 = 3000 + 600 = 3600$ Ft.'
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '2.3',
      title: 'Késedelmi pótlék képlettel',
      difficulty: 7,
      scenario: 'Egy vízszolgáltató szerződése szerint késedelmes befizetés esetén a számla **$S$** összegére **2,4%** adminisztrációs díjat, továbbá a számla összegének **5,5%**-át késedelmi pótlékként is felszámítják.',
      question: 'Melyik műveletsorral számítható ki a két pluszdíj **együttes** összege?',
      visual: {
        type: 'table',
        caption: 'Késedelmes fizetés díjai',
        headers: ['Tétel', 'Mérték'],
        rows: [
          ['Számla eredeti összege', 'S'],
          ['Adminisztrációs díj', '2,4%'],
          ['Késedelmi pótlék', '5,5%']
        ]
      },
      options: [
        'S · (2,4 + 5,5) : 100',
        '(S · 2,4 · 5,5) : 100',
        'S : (2,4 + 5,5) · 100',
        'S · (100 + 2,4 + 5,5) : 100'
      ],
      answer: 'S · (2,4 + 5,5) : 100',
      keywords: ['hozzárendelési szabály', 'százalékérték', 'kifejezés felírása'],
      solution: `Mindkét pluszdíj alapja a számla $S$ összege:
- adminisztrációs díj: $S \\cdot \\dfrac{2{,}4}{100}$,
- késedelmi pótlék: $S \\cdot \\dfrac{5{,}5}{100}$.

A kettő összege közös tényező kiemelésével:
$$S \\cdot \\frac{2{,}4}{100} + S \\cdot \\frac{5{,}5}{100} = S \\cdot \\frac{2{,}4 + 5{,}5}{100} = \\mathbf{S \\cdot (2{,}4 + 5{,}5) : 100}.$$

*A „S · (100 + 2,4 + 5,5) : 100” a teljes fizetendő számlát adná meg (az eredeti S összeggel együtt), a szorzat pedig tévesen összeszoroztatná a két százaléklábat.*`
    }
  }
};
