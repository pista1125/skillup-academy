export default {
  id: 'S-A-48',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '2.4',
      title: 'Sorban állás a büfénél',
      difficulty: 4,
      scenario: 'Négy barát — Bálint, Csenge, Dávid és Eszter — egymás mögött áll a büfénél. Tudjuk, hogy Csenge Bálint **előtt** áll, Dávid Bálint **mögött** áll, Eszter pedig pontosan Csenge **előtt** áll.',
      question: 'Ki áll a sorban elölről a **harmadik** helyen?',
      options: ['Bálint', 'Csenge', 'Dávid', 'Eszter'],
      answer: 'Bálint',
      keywords: ['logika', 'sorrend', 'reláció'],
      solution: `Rakjuk sorba a gyerekeket elölről hátrafelé az állítások alapján!

1. Csenge Bálint előtt, Dávid pedig Bálint mögött áll → **Csenge, Bálint, Dávid**.
2. Eszter pontosan Csenge előtt áll → **Eszter, Csenge, Bálint, Dávid**.

Elölről számolva a 3. helyen **Bálint** áll.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Könyvek a polcon',
      difficulty: 4,
      scenario: '**4 különböző** könyvet polcra rakunk egymás mellé.',
      question: 'Hányféleképpen rendezhetők?',
      options: ['12', '16', '24', '64'],
      answer: '24',
      keywords: ['permutáció'],
      solution: `$$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '2.2',
      title: 'Futóverseny — logikai sorrend',
      difficulty: 5,
      scenario: `Négy barát — Áron, Bogi, Csongor és Dóra — egy terepfutás első négy helyén végzett (nincs holtverseny). Tudjuk, hogy:
1. Áron nem lett első, de megelőzte Bogit.
2. Dóra közvetlenül Csongor előtt végzett.
3. Csongor megelőzte Bogit.`,
      question: 'Ki végzett a harmadik helyen?',
      visual: null,
      options: ['Áron', 'Bogi', 'Csongor', 'Dóra'],
      answer: 'Áron',
      keywords: ['logika', 'következtetés', 'sorrend'],
      solution: `A 2. feltétel szerint (Dóra, Csongor) egymás után áll a sorrendben: ez lehet $(1., 2.)$, $(2., 3.)$ vagy $(3., 4.)$.

- Ha $(2., 3.)$ vagy $(3., 4.)$ lenne, akkor az 1. helyre Áronnak vagy Boginak kellene kerülnie. Mivel Áron nem lett első, Bogi lenne az 1., de akkor Áron nem előzhetné meg Bogit — ellentmondás!
- Tehát **Dóra 1., Csongor 2.**

A maradék 3. és 4. helyen Áron megelőzte Bogit, így **Áron 3., Bogi 4.** (Csongor is megelőzte Bogit: $2 < 4$, minden feltétel teljesül.)

A harmadik helyezett tehát **Áron**.

*Csongor a 2., Dóra az 1., Bogi pedig a 4. helyen végzett.*`
    }
  }
};
