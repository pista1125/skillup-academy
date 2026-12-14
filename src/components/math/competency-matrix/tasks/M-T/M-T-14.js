export default {
  id: 'M-T-14',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Bábszínház vége',
      difficulty: 2,
      scenario: 'A bábszínházi előadás **15:20**-kor kezdődik, és **1 óra 25 percig** tart.',
      question: 'Hány órakor ér véget az előadás?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Kezdés',
            h: 15,
            m: 20
          }
        ]
      },
      options: ['16:35', '16:45', '16:55', '17:45'],
      answer: '16:45',
      keywords: ['időszámítás', 'óra', 'perc'],
      solution: `Adjunk hozzá előbb 1 órát, majd 25 percet:

- 15:20 + 1 óra = **16:20**
- 16:20 + 25 perc = **16:45**

Az előadás **16:45**-kor ér véget.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Mozi kezdete',
      difficulty: 2,
      scenario: 'Az iskolai filmklub előadása **19:20**-kor kezdődik. A film **1 óra 35 percig** tart.',
      question: 'Hánykor ér véget a film?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Kezdés',
            h: 19,
            m: 20
          },
          {
            label: 'Vége',
            h: 20,
            m: 55
          }
        ]
      },
      options: ['20:45', '20:50', '20:55', '21:05'],
      answer: '20:55',
      keywords: ['idő', 'összeadás'],
      solution: `**Idő-hozzáadás:**

$$19{:}20 + 1\\ \\text{óra}\\ 35\\ \\text{perc} = 20{:}55.$$

Részlépések: $19{:}20 + 1$ óra $= 20{:}20$, majd $20{:}20 + 35$ perc $= 20{:}55$.

**A helyes válasz: 20:55.**`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Szavatossági idő a naptárban',
      difficulty: 2,
      scenario: 'Egy doboz túródesszertet **április 19-én** gyártottak. A csomagolás szerint a gyártástól számítva **18 napig** fogyasztható. (Április 30 napos.)',
      question: 'Melyik napon jár le a szavatossági ideje?',
      options: ['május 7.', 'május 6.', 'május 8.', 'május 9.'],
      answer: 'május 7.',
      keywords: ['naptár', 'időszámítás'],
      solution: `Április $30$ napos, így április $19$-től a hónap végéig:
$30 - 19 = 11$ nap telik el.

A fennmaradó napok száma májusban:
$18 - 11 = 7$ nap, vagyis a szavatossági idő **május 7-én** jár le.

*A május 6. akkor jönne ki, ha áprilist 31 naposnak számolnánk.*`
    }
  }
};
