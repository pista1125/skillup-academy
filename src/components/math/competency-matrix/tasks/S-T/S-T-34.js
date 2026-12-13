export default {
  id: 'S-T-34',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '4.8',
      thinkingSub: '1.6',
      title: 'Halmaz elemei',
      difficulty: 2,
      scenario: 'Adott a halmaz: $H = \\{2,\\,4,\\,6,\\,8,\\,10\\}$.',
      question: 'Melyik állítás **IGAZ**?',
      options: ['$3 \\in H$', '$6 \\in H$', '$12 \\in H$', '$H$-nak 4 eleme van'],
      answer: '$6 \\in H$',
      keywords: ['halmaz', 'elem'],
      solution: `A **6** szerepel a halmazban ($H = \\{2,4,6,8,10\\}$) → **$6 \\in H$** IGAZ.

A többi hamis: 3 nem eleme; 12 nem eleme; 5 eleme van, nem 4.

**A helyes válasz: $6 \\in H$.**`
    }
  }
};
