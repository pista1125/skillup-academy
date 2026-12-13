export default {
  id: 'A-A-30',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '2.4',
      title: 'Befestett nagy kocka',
      difficulty: 6,
      scenario: 'Egy nagy kockát **27** kis kockából raktunk össze (3 × 3 × 3). Utána a nagy kocka minden lapját kékre festettük.',
      question: 'Hány **kis négyzet** lett kék a nagy kocka felszínén?',
      visual: {
        type: 'cubeStack',
        heights: [
          [3, 3, 3],
          [3, 3, 3],
          [3, 3, 3]
        ],
        front: false
      },
      options: ['9', '27', '36', '54'],
      answer: '54',
      keywords: ['kocka', 'lapok', 'felszín'],
      solution: `A kockának **6 lapja** van (elöl, hátul, bal, jobb, fent, lent).

Minden lapon 3 · 3 = **9** kis négyzet látszik.

Összesen 6 · 9 = **54** kis négyzet lett kék.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Akvárium — festendő felület',
      difficulty: 4,
      scenario: 'Egy **tető nélküli** akvárium külső méretei **50 cm × 30 cm × 20 cm**. Az üveg külső oldalát beöntőzzük (5 oldal).',
      question: 'Mekkora a befestendő **felület** összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 50,
          w: 30,
          h: 20
        },
        unit: 'cm'
      },
      options: ['3100 cm²', '4700 cm²', '5700 cm²', '6200 cm²'],
      answer: '4700 cm²',
      keywords: ['felszín', 'téglatest', 'akvárium'],
      solution: `A tető nélküli akváriumnak **5 oldala** van: az alja és 4 függőleges oldal.

- **Alj:** $50 \\cdot 30 = 1500$ cm²
- **Két hosszú oldal:** $2 \\cdot (50 \\cdot 20) = 2000$ cm²
- **Két rövid oldal:** $2 \\cdot (30 \\cdot 20) = 1200$ cm²

Összesen: $1500 + 2000 + 1200 = \\mathbf{4700}$ cm².`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'A víztorony palástja',
      difficulty: 5,
      scenario: 'Egy henger alakú víztartály átmérője **4 m**, magassága **10 m**. Csak az oldalfalát (a palástot) festik újra.',
      question: 'Mekkora felületet festenek? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'cylinder',
        dLabel: '4 m',
        hLabel: '10 m'
      },
      options: ['62,8 m²', '125,6 m²', '138,16 m²', '251,2 m²'],
      answer: '125,6 m²',
      keywords: ['henger', 'palást', 'kör kerülete'],
      solution: `A palást kiterítve téglalap: egyik oldala a kör kerülete, a másik a magasság.

$P = d \\cdot \\pi \\cdot m \\approx 4 \\cdot 3{,}14 \\cdot 10 = \\mathbf{125{,}6}$ m².

*A 251,2 m² akkor jön ki, ha a 4 m-t sugárnak vesszük; a 138,16 m² már az egyik alaplapot is tartalmazza.*`
    }
  }
};
