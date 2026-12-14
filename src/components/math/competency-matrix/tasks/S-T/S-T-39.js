export default {
  id: 'S-T-39',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.2',
      title: 'Melyik zacskóból húzzunk?',
      difficulty: 3,
      scenario: 'Négy átlátszatlan zacskóban csak **piros** és **fehér** golyók vannak. Csukott szemmel egyetlen golyót húzunk.',
      question: 'Melyik zacskóból a **legnagyobb az esélye**, hogy **piros** golyót húzunk?',
      visual: {
        type: 'table',
        caption: 'Golyók a zacskókban',
        headers: ['Zacskó', 'Piros golyó', 'Összes golyó'],
        rows: [
          ['A zacskó', '1 db', '10 db'],
          ['B zacskó', '1 db', '100 db'],
          ['C zacskó', '1 db', '1000 db'],
          ['D zacskó', '0 db', '10 db']
        ]
      },
      options: ['Az A zacskóból', 'A B zacskóból', 'A C zacskóból', 'A D zacskóból'],
      answer: 'Az A zacskóból',
      keywords: ['valószínűség', 'esély', 'összehasonlítás'],
      solution: `A D zacskóban egyáltalán nincs piros golyó. Az A, B és C zacskóban egyaránt **1 piros golyó** van.

Ott a legnagyobb az esély eltalálni az egyetlen pirosat, ahol a **legkevesebb** az összes golyó: **az A zacskóból** (10 golyó közül 1 piros).`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Úszóverseny — sorsolt pálya',
      difficulty: 2,
      scenario: 'Egy úszóversenyen **8 pálya** van, melyeket véletlenszerűen sorsolnak ki. A **középső pályák** a **4.** és az **5.** pálya.',
      question: 'Mennyi a valószínűsége, hogy egy versenyző **középső pályát** kap?',
      options: ['$\\tfrac{1}{8}$', '$\\tfrac{1}{4}$', '$\\tfrac{3}{8}$', '$\\tfrac{1}{2}$'],
      answer: '$\\tfrac{1}{4}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `**Kedvező:** 2 (a 4. és 5. pálya).

**Összes:** 8 pálya.

$$P = \\dfrac{2}{8} = \\dfrac{1}{4}$$

**A helyes válasz: $\\tfrac{1}{4}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.4',
      title: 'Dobókocka — klasszikus valószínűség',
      difficulty: 2,
      scenario: 'Egy szabályos, hatoldalú dobókockával (1-től 6-ig számozva) dobunk egyszer.',
      question: 'Mennyi a valószínűsége, hogy **4-nél nagyobb** számot dobunk?',
      options: ['1/6', '1/3', '1/2', '2/3'],
      answer: '1/3',
      keywords: ['valószínűség', 'dobókocka', 'klasszikus valószínűség'],
      solution: `Összes lehetséges kimenetel: $6$ (1, 2, 3, 4, 5, 6).

A **4-nél nagyobb** számok: $5$ és $6$, vagyis $2$ kedvező eset van.

$$P = \\frac{2}{6} = \\mathbf{\\frac{1}{3}}$$

*Az 1/2 akkor jönne ki, ha a 4-et is beleszámolnánk („legalább 4”), de a „4-nél nagyobb” szigorú egyenlőtlenség.*`
    }
  }
};
