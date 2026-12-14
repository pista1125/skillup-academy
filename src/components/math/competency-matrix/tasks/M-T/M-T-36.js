export default {
  id: 'M-T-36',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '1.6',
      title: 'Tavaszi hőmérséklet',
      difficulty: 2,
      scenario: 'Az udvari hőmérő reggel **8 °C**-ot mutatott, délben pedig **19 °C**-ot.',
      question: 'Hány fokkal lett melegebb reggeltől délig?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 25,
        divisions: 25,
        labelEvery: 5,
        points: [
          {
            x: 8,
            label: 'Reggel'
          },
          {
            x: 19,
            label: 'Délben'
          }
        ]
      },
      options: ['9 °C-kal', '11 °C-kal', '12 °C-kal', '27 °C-kal'],
      answer: '11 °C-kal',
      keywords: ['skála', 'hőmérséklet', 'kivonás'],
      solution: `A különbséget kivonással kapjuk meg:

19 − 8 = **11 °C-kal** lett melegebb.`
    },
    6: {
      contentSub: '1.1.2',
      thinkingSub: '1.1',
      title: 'Negatív számok — fagypont alatt',
      difficulty: 2,
      scenario: 'Reggel a hőmérő **-3 °C**-ot mutatott, délben **5 °C**-ot.',
      question: 'Hány fokot **emelkedett** a hőmérséklet?',
      visual: {
        type: 'numberLine',
        min: -10,
        max: 10,
        divisions: 20,
        points: [
          {
            x: -3,
            label: 'reggel'
          },
          {
            x: 5,
            label: 'dél'
          }
        ]
      },
      options: ['2 °C', '5 °C', '7 °C', '8 °C'],
      answer: '8 °C',
      keywords: ['negatív szám', 'különbség'],
      solution: '$5 - (-3) = 5 + 3 = \\mathbf{8}$ °C-ot emelkedett.'
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '1.4',
      title: 'Hőmérséklet-emelkedés télen',
      difficulty: 1,
      scenario: 'Egy hegyi meteorológiai állomáson hajnalban **−14 °C**-ot, délután pedig **+6 °C**-ot mértek.',
      question: 'Hány °C-kal volt melegebb délután, mint hajnalban?',
      visual: {
        type: 'numberLine',
        min: -20,
        max: 10,
        divisions: 15,
        labelEvery: 5,
        points: [
          {
            x: -14,
            label: 'Hajnal'
          },
          {
            x: 6,
            label: 'Délután'
          }
        ]
      },
      options: ['8 °C', '14 °C', '20 °C', '−20 °C'],
      answer: '20 °C',
      keywords: ['számegyenes', 'negatív számok', 'különbség'],
      solution: `A két hőmérséklet különbsége a számegyenesen mért távolságuk:
$$6 - (-14) = 6 + 14 = \\mathbf{20\\text{ °C}}$$

*A 8 °C akkor adódna, ha 14 − 6-ot számolnánk, figyelmen kívül hagyva a mínusz előjelet.*`
    }
  }
};
