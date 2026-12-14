export default {
  id: 'S-T-40',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '1.1',
      title: 'Dobókocka — milyen esemény?',
      difficulty: 1,
      scenario: 'Egy hagyományos hatoldalú dobókockán az **1, 2, 3, 4, 5, 6** pöttyök találhatók. Egyszer dobunk vele.',
      question: 'Milyen esemény az, hogy **7-est dobunk**?',
      options: [
        'Lehetetlen esemény',
        'Biztos esemény',
        'Nagyon valószínű esemény',
        'Lehetséges, de nem biztos esemény'
      ],
      answer: 'Lehetetlen esemény',
      keywords: ['valószínűség', 'lehetetlen esemény', 'dobókocka'],
      solution: `A hatoldalú dobókockán nincs 7-es oldal, a legnagyobb szám a 6.

Ezért 7-est dobni **lehetetlen esemény**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '1.6',
      title: 'Énekkari próba — részvétel',
      difficulty: 2,
      scenario: 'Az énekkar 20 tagja közül a keddi próbára **15-en** mentek el. Véletlenszerűen kiválasztunk egy tagot.',
      question: 'Mennyi a valószínűsége, hogy a kiválasztott tag **elment** a próbára?',
      options: ['$\\tfrac{1}{4}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{4}$', '$\\tfrac{4}{5}$'],
      answer: '$\\tfrac{3}{4}$',
      keywords: ['valószínűség', 'klasszikus', 'arány'],
      solution: `**Kedvező:** 15 tag.

**Összes:** 20 tag.

$$P = \\dfrac{15}{20} = \\dfrac{3}{4}$$

**A helyes válasz: $\\tfrac{3}{4}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '1.4',
      title: 'Színes golyók — valószínűség százalékban',
      difficulty: 3,
      scenario: 'Egy átlátszatlan dobozban **9 kék**, **6 piros** és **5 zöld** egyforma méretű golyó van. Csukott szemmel kihúzunk egy golyót.',
      question: 'Mennyi a valószínűsége, hogy **piros** golyót húzunk?',
      options: ['6%', '25%', '30%', '33%'],
      answer: '30%',
      keywords: ['valószínűség', 'százalék', 'klasszikus valószínűség'],
      solution: `A golyók teljes száma: $9 + 6 + 5 = 20$ darab.

A kedvező esetek száma (piros golyók): $6$.

$$P = \\frac{6}{20} = \\frac{3}{10} = 0{,}3 = \\mathbf{30\\%}$$

*A 6% a piros golyók darabszámát téveszti össze a százalékkal, a 25% a zöld golyók aránya ($5/20$).*`
    }
  }
};
