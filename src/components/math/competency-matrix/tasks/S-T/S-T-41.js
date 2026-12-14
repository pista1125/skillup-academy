export default {
  id: 'S-T-41',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Biciklik színe a tárolóban',
      difficulty: 2,
      scenario: 'Az iskola biciklitárolójában megszámolták a kerékpárokat szín szerint.',
      question: 'Hány **kék** bicikli áll a tárolóban?',
      visual: {
        type: 'frequencyTable',
        caption: 'Biciklik az udvaron',
        headers: ['Szín', 'Darabszám'],
        rows: [
          ['Piros', 9],
          ['Kék', 14],
          ['Zöld', 7],
          ['Fekete', 10]
        ]
      },
      options: ['7 bicikli', '9 bicikli', '14 bicikli', '40 bicikli'],
      answer: '14 bicikli',
      keywords: ['gyakorisági táblázat', 'adatleolvasás'],
      solution: `A táblázatban a **Kék** sor mellett a **14** áll.

Tehát **14 bicikli** kék a tárolóban.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Autók színe — táblázat',
      difficulty: 2,
      scenario: 'Egy parkolóban megszámolták a gépkocsik színét.',
      question: 'Hány **piros** autó parkol?',
      visual: {
        type: 'frequencyTable',
        caption: 'Autók színe',
        headers: ['Szín', 'Darab'],
        rows: [
          ['Fehér', 12],
          ['Fekete', 9],
          ['Piros', 7],
          ['Kék', 5],
          ['Egyéb', 3]
        ]
      },
      options: ['5', '7', '9', '12'],
      answer: '7',
      keywords: ['táblázat', 'leolvasás'],
      solution: `**A Piros sorában 7 áll.**

**A helyes válasz: 7.**`
    },
    8: {
      contentSub: '4.4',
      thinkingSub: '1.1',
      title: 'Reprezentatív mintavétel — kerékpártároló',
      difficulty: 2,
      scenario: 'Egy 400 fős általános iskola vezetősége felmérést akar készíteni arról, hogy a diákok támogatják-e egy új kerékpártároló építését az udvaron.',
      question: 'Az alábbiak közül melyik **mintavételi módszer** adja a legmegbízhatóbb, legkevésbé torzított képet az iskola diákjainak véleményéről?',
      options: [
        'Csak a reggel kerékpárral érkező diákokat kérdezik meg.',
        'Az iskola minden osztályából véletlenszerűen sorsolnak 5–5 tanulót, és őket kérdezik meg.',
        'Csak a 8.a osztály tanulóit kérdezik meg.',
        'Csak az alsós osztályok tanítóit kérdezik meg.'
      ],
      answer: 'Az iskola minden osztályából véletlenszerűen sorsolnak 5–5 tanulót, és őket kérdezik meg.',
      keywords: ['statisztikai módszer', 'mintavétel', 'reprezentatív minta'],
      solution: `A megbízható (reprezentatív) mintának az **egész sokaságot** (minden évfolyamot és közlekedési szokást) arányosan kell képviselnie, véletlenszerű kiválasztással.

A minden osztályból véletlenszerűen sorsolt 5–5 tanuló ezt teljesíti.

*A kerékpárral érkezők megkérdezése erősen felfelé torzítaná a támogatottságot, egyetlen osztály vagy csak a tanítók véleménye pedig nem képviseli a teljes diákságot.*`
    }
  }
};
