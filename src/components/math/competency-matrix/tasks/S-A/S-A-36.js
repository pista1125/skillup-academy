export default {
  id: 'S-A-36',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Összehasonlítás — átlag vs. medián',
      difficulty: 5,
      scenario: 'Öt jutalom értéke Ft-ban: $1000, 1500, 2000, 2500, 13000$.',
      question: 'Mennyivel **nagyobb az átlag a mediánnál**?',
      options: ['0 Ft', '1500 Ft', '2000 Ft', '2500 Ft'],
      answer: '2000 Ft',
      keywords: ['átlag', 'medián', 'outlier'],
      solution: `**Átlag:** $\\dfrac{1000+1500+2000+2500+13000}{5} = \\dfrac{20000}{5} = 4000$ Ft.

**Medián:** rendezve a középső = $2000$ Ft.

Különbség: $4000 - 2000 = \\mathbf{2000}$ Ft.

**A helyes válasz: 2000 Ft.**`
    }
  }
};
