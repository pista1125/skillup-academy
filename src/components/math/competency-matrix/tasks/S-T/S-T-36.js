export default {
  id: 'S-T-36',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '4.9',
      thinkingSub: '1.6',
      title: 'Logika — ÉS kapcsolat',
      difficulty: 2,
      scenario: 'A moziba 12-es karikás filmre csak az mehet be, aki **elmúlt 12 éves ÉS szülővel érkezett**.',
      question: 'Bemehet-e a 13 éves Kata, ha **egyedül** jött?',
      options: ['Igen', 'Nem', 'Csak engedéllyel', 'Csak hétvégén'],
      answer: 'Nem',
      keywords: ['logika', 'ÉS', 'igazság'],
      solution: `Az **ÉS** kapcsolatnál **mindkét** feltételnek teljesülnie kell.

Kata 12-nél idősebb ✓, de **nincs szülővel** ✗ → **nem mehet be**.

**A helyes válasz: Nem.**`
    }
  }
};
