export default {
  id: 'S-K-33',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Városi közlekedés — utak',
      difficulty: 7,
      scenario: 'Egy útvonaltervező szerint **A→B**-be 2, **B→C**-be 3, **C→D**-be 2 különböző járat indul naponta.',
      question: 'Hányféleképpen juthatunk **A→B→C→D** útvonalon?',
      options: ['7', '8', '10', '12'],
      answer: '12',
      keywords: ['szorzási elv', 'utak'],
      solution: `**Szorzási elv:** $2 \\cdot 3 \\cdot 2 = \\mathbf{12}$.

**A helyes válasz: 12.**`
    }
  }
};
