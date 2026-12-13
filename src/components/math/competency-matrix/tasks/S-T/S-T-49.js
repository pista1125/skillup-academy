export default {
  id: 'S-T-49',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Labdahúzás — biztos esemény',
      difficulty: 2,
      scenario: 'Egy dobozban **5 fehér** és **0 fekete** labda van.',
      question: 'Milyen esemény az, hogy „a húzott labda **fehér**"?',
      options: ['Lehetetlen', 'Lehetséges, nem biztos', 'Biztos', 'Egyenlően valószínű'],
      answer: 'Biztos',
      keywords: ['valószínűség', 'biztos'],
      solution: `Csak fehér labdák vannak → minden húzás fehér → **biztos** esemény.

$$P = \\dfrac{5}{5} = 1$$

**A helyes válasz: Biztos.**`
    }
  }
};
