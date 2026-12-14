export default {
  id: 'M-A-12',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '2.3',
      title: 'Matricák sorba rendezése',
      difficulty: 3,
      scenario: 'Máté **30 darab** színes matricát ragaszt sorokba a füzetébe. Minden teljes sorba **7 matrica** kerül.',
      question: 'Hány matrica marad ki az utolsó, nem teljes sorba?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 7
          },
          {
            label: '2. sor',
            count: 7
          },
          {
            label: '3. sor',
            count: 7
          }
        ]
      },
      options: ['1 matrica', '2 matrica', '3 matrica', '4 matrica'],
      answer: '2 matrica',
      keywords: ['maradékos osztás', 'maradék'],
      solution: `Osszuk el a 30 matricát 7-esével:
4 teljes sorba 4 · 7 = **28 matrica** fér el.

A kimaradó matricák száma:
30 − 28 = **2 matrica**.

*Vigyázz: a 4 a teljes sorok száma, a kérdés viszont a maradékra kérdez!*`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '2.3',
      title: 'Könyvtári polc',
      difficulty: 4,
      scenario: 'A könyvtárosnak **85 könyvet** kell elrendeznie. Minden polcra **pontosan 12** könyv fér.',
      question: 'Hány polcot tölt meg teljesen, és hány könyv marad a következő, nem teljes polcon?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. polc',
            count: 12
          },
          {
            label: '2. polc',
            count: 12
          },
          {
            label: '...',
            count: 12
          },
          {
            label: 'utolsó',
            count: 1
          }
        ]
      },
      options: [
        '6 teljes polc, 13 marad',
        '7 teljes polc, 1 marad',
        '7 teljes polc, 11 marad',
        '8 teljes polc, 0 marad'
      ],
      answer: '7 teljes polc, 1 marad',
      keywords: ['osztás maradékkal', 'oszthatóság'],
      solution: `**Osztás maradékkal:**

$$85 \\div 12 = 7\\ \\text{(teljes polc)}, \\text{maradék}\\ 85 - 7 \\cdot 12 = 85 - 84 = 1.$$

Tehát **7 teljes** polc és **1 könyv** marad a 8. polcra.`
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '2.2',
      title: 'Ügyeleti beosztás a táborban',
      difficulty: 3,
      scenario: 'Egy nyári táborban **6 csapat** (A, B, C, D, E, F) ebben a sorrendben váltja egymást a konyhai ügyeletben. Az 1. napon az **A csapat** volt az ügyeletes, és minden nap pontosan egy csapat ad ügyeletet.',
      question: 'Melyik csapat lesz az ügyeletes a tábor **40. napján**?',
      visual: {
        type: 'sequence',
        elements: ['A', 'B', 'C', 'D', 'E', 'F', 'A', '?']
      },
      options: ['C csapat', 'D csapat', 'E csapat', 'F csapat'],
      answer: 'D csapat',
      keywords: ['maradékos osztás', 'ciklikusság', 'oszthatóság'],
      solution: `A beosztás **6 naponta** ismétlődik, ezért osszuk el 40-et 6-tal maradékosan:
$40 = 6 \\cdot 6 + 4$.

6 teljes ciklus (36 nap) után a 37. napon újra az A csapat következik:
- 37. nap (1. maradék): A
- 38. nap (2. maradék): B
- 39. nap (3. maradék): C
- 40. nap (4. maradék): **D csapat**.

*Az E csapat akkor jönne ki, ha az 1. napot 0-nak tekintenénk és ahhoz adnánk hozzá a 4-es maradékot.*`
    }
  }
};
