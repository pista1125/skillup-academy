export default {
  id: 'S-T-25',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '1.2',
      title: 'Futóverseny sorrendje',
      difficulty: 4,
      scenario: 'Négy barát futóversenyt rendezett. Tudjuk, hogy **Márk gyorsabb, mint Áron**, **Áron gyorsabb, mint Kornél**, és **Csaba lassabb, mint Kornél**.',
      question: 'Melyik állítás **biztosan igaz**?',
      visual: null,
      options: [
        'Csaba gyorsabb, mint Áron.',
        'Kornél a leggyorsabb a négy fiú közül.',
        'Márk gyorsabb, mint Csaba.',
        'Áron lassabb, mint Csaba.'
      ],
      answer: 'Márk gyorsabb, mint Csaba.',
      keywords: ['logika', 'reláció', 'sorrend'],
      solution: `Rakjuk sorba a fiúkat a leggyorsabbtól a leglassabbig:
**Márk → Áron → Kornél → Csaba**.

A sorrendből látszik, hogy **Márk gyorsabb, mint Csaba**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Dobókocka — lehetetlen esemény',
      difficulty: 1,
      scenario: 'Egy hagyományos dobókockával dobunk (1-től 6-ig).',
      question: 'Melyik **lehetetlen** esemény?',
      options: ['Párosat dobunk', '5-nél nagyobbat dobunk', '7-et dobunk', '1-et dobunk'],
      answer: '7-et dobunk',
      keywords: ['valószínűség', 'lehetetlen'],
      solution: `A dobókockán csak 1–6 szerepel, **7 nem fordulhat elő** → lehetetlen esemény.

**A helyes válasz: 7-et dobunk.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.4',
      title: 'Dobókocka — prímszám dobása',
      difficulty: 2,
      scenario: 'Egy szabályos, hatoldalú dobókockával egyszer dobunk.',
      question: 'Mennyi a valószínűsége annak, hogy **prímszámot** dobunk?',
      options: ['1/6', '1/3', '1/2', '2/3'],
      answer: '1/2',
      keywords: ['klasszikus valószínűség', 'dobókocka', 'prímszám'],
      solution: `Az összes lehetséges dobás: $\\{1, 2, 3, 4, 5, 6\\}$ ($6$ eset).

Ezek közül a prímszámok: $2, 3, 5$ ($3$ kedvező eset — az $1$ nem prímszám!).

$$P(\\text{prímszám}) = \\frac{3}{6} = \\mathbf{\\frac{1}{2}}.$$

*A 2/3 akkor jönne ki, ha az 1-et is tévesen prímszámnak vennénk; az 1/3 pedig ha a 2-t kifelejtenénk.*`
    }
  }
};
