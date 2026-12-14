export default {
  id: 'A-T-40',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '1.1',
      title: 'Cipősdoboz lapjai',
      difficulty: 1,
      scenario: 'A képen egy téglatest alakú cipősdoboz látható.',
      question: 'Hány **lapja** van egy téglatestnek?',
      visual: {
        type: 'box3d',
        box: {
          l: 30,
          w: 20,
          h: 12
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['4 db', '6 db', '8 db', '12 db'],
      answer: '6 db',
      keywords: ['téglatest', 'lapok száma', 'testek'],
      solution: `A téglatestnek van egy alsó és egy felső lapja (2), valamint négy oldallapja (4).

Összesen: 2 + 4 = **6 db** lapja van.

*A 8 a csúcsok, a 12 pedig az élek száma.*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '1.1',
      title: 'Téglatest felszíne — kicsi doboz',
      difficulty: 3,
      scenario: 'Egy téglatest doboz méretei **2 cm × 3 cm × 4 cm**.',
      question: 'Mekkora a **felszíne**?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 2
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['24 cm²', '26 cm²', '52 cm²', '72 cm²'],
      answer: '52 cm²',
      keywords: ['felszín', 'téglatest'],
      solution: '$A = 2(ab + bc + ca) = 2(2\\cdot3 + 3\\cdot4 + 4\\cdot2) = 2(6+12+8) = 2\\cdot26 = \\mathbf{52}$ cm².'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Hengeres konzervdoboz térfogata',
      difficulty: 4,
      scenario: 'Egy henger alakú konzervdoboz alapkörének sugara **5 cm**, magassága **10 cm**.',
      question: 'Mekkora a konzervdoboz térfogata? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'cylinder',
        rLabel: 'r = 5 cm',
        hLabel: 'm = 10 cm'
      },
      options: ['157 cm³', '314 cm³', '785 cm³', '3140 cm³'],
      answer: '785 cm³',
      keywords: ['henger', 'térfogat', 'képlet'],
      solution: `A henger térfogata az alapkör területe szorozva a magassággal:

$V = r^2 \\cdot \\pi \\cdot m$.

Behelyettesítve ($r = 5$ cm, $m = 10$ cm, $\\pi \\approx 3{,}14$):

$V \\approx 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785}$ cm³.

*A 314 cm³ a palást területe ($2 \\cdot 5 \\cdot 3{,}14 \\cdot 10$), a 3140 cm³ pedig akkor jönne ki, ha az átmérő négyzetével számolnánk.*`
    }
  }
};
