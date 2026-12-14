export default {
  id: 'S-T-49',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.1',
      title: 'Labdahúzás — biztos esemény',
      difficulty: 1,
      scenario: 'Egy dobozban **12 sárga** pingponglabda van, más színű labda nincs benne. Csukott szemmel kiveszünk egy labdát.',
      question: 'Milyen esemény az, hogy **sárga labdát** húzunk?',
      options: ['Biztos esemény', 'Lehetetlen esemény', 'Lehetséges, de nem biztos esemény', 'Ritka esemény'],
      answer: 'Biztos esemény',
      keywords: ['valószínűség', 'biztos esemény'],
      solution: `Mivel a dobozban csak sárga labdák vannak, bármelyiket is húzzuk ki, mindenképpen sárga lesz.

Ez tehát **biztos esemény**.`
    },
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
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.1',
      title: 'Koronghúzás — lehetetlen esemény',
      difficulty: 1,
      scenario: 'Egy vászonzsákban **4 kék** és **6 sárga** korong van, más színű korong nincs benne. Csukott szemmel kihúzunk egy korongot.',
      question: 'Mennyi a valószínűsége annak, hogy **piros** korongot húzunk?',
      options: ['0', '1/10', '1/2', '1'],
      answer: '0',
      keywords: ['valószínűség', 'lehetetlen esemény'],
      solution: `Mivel a zsákban egyetlen piros korong sincs ($0$ kedvező eset), a piros korong kihúzása **lehetetlen esemény**.

A lehetetlen esemény valószínűsége:
$$P = \\frac{0}{10} = \\mathbf{0}$$

*Az 1 a biztos esemény valószínűsége (pl. hogy kék vagy sárga korongot húzunk).*`
    }
  }
};
