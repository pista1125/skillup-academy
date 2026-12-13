export default {
  id: 'S-K-34',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Hiányzások — medián és módusz',
      difficulty: 6,
      scenario: 'A 15 fős csoport éves hiányzása (nap): $0, 2, 3, 5, 5, 5, 6, 7, 8, 8, 10, 10, 12, 15, 20$.',
      question: 'Mennyi a **medián** és a **módusz**?',
      options: ['medián=7, módusz=5', 'medián=8, módusz=5', 'medián=7, módusz=10', 'medián=8, módusz=10'],
      answer: 'medián=7, módusz=5',
      keywords: ['medián', 'módusz'],
      solution: `**Medián:** 15 adat → a **8. elem** a középső. Számolva sorban: 0,2,3,5,5,5,6,**7**,8,... → medián = **7**.

**Módusz:** az **5** szerepel legtöbbször (3-szor).

**A helyes válasz: medián=7, módusz=5.**`
    }
  }
};
