export default {
  id: 'S-A-16',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Úszóverseny — időeredmények terjedelme',
      difficulty: 4,
      scenario: 'Hat versenyző 100 m-es úszási időeredményei másodpercben: $62, 58, 65, 60, 71, 59$.',
      question: 'Mekkora az **időeredmények terjedelme**?',
      options: ['9 s', '11 s', '13 s', '15 s'],
      answer: '13 s',
      keywords: ['terjedelem', 'max', 'min'],
      solution: `**Legnagyobb érték:** $71$ s.

**Legkisebb érték:** $58$ s.

**Terjedelem:** $71 - 58 = \\mathbf{13}$ s.

**A helyes válasz: 13 s.**`
    }
  }
};
