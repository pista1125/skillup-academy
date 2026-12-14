export default {
  id: 'S-A-21',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Hiányzó pontszám az átlaghoz',
      difficulty: 6,
      scenario: 'Emma négy kvízjátékon a táblázatban látható pontokat szerezte. Szeretné, ha az **5 játék** átlaga pontosan **14 pont** lenne.',
      question: 'Hány pontot kell szereznie az **5. játékban**?',
      visual: {
        type: 'table',
        caption: 'Emma kvízpontjai',
        headers: ['Játék', '1.', '2.', '3.', '4.', '5.'],
        rows: [
          ['Pontszám', '12', '15', '11', '14', '?']
        ]
      },
      options: ['14 pontot', '16 pontot', '18 pontot', '20 pontot'],
      answer: '18 pontot',
      keywords: ['átlag', 'hiányzó adat', 'visszaszámolás'],
      solution: `1. Ha 5 játék átlaga 14 pont, akkor az 5 játékban összesen ennyi pontot kell szerezni:
5 · 14 = **70 pont**.

2. Az első négy játékban eddig összegyűlt:
12 + 15 + 11 + 14 = **52 pont**.

3. Az 5. játékban még ennyi kell:
70 − 52 = **18 pont**.

*Vigyázz: ha csak 14 pontot szerezne, az átlaga 14 alatt maradna, mert korábban 12-t és 11-et is kapott!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Hiányzó jegy meghatározása',
      difficulty: 5,
      scenario: 'Zsuzsi 4 dolgozatot írt: $3, 4, 5, 3$. Az ötödikkel az **átlaga pontosan 4** lett.',
      question: 'Mekkora volt az ötödik jegye?',
      options: ['3', '4', '5', '6'],
      answer: '5',
      keywords: ['átlag', 'ismeretlen'],
      solution: `$$\\dfrac{3+4+5+3+x}{5} = 4 \\;\\Rightarrow\\; 15 + x = 20 \\;\\Rightarrow\\; x = 5$$

**A helyes válasz: 5.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Súlyozott átlag dupla témazáróval',
      difficulty: 6,
      scenario: 'Zsombor matematikából eddig **4 kisdolgozatot** írt, ezek átlaga **3,50**. Következik egy **témazáró dolgozat**, amely **dupla súllyal** (2 jegyként) számít bele az átlagba.',
      question: 'Milyen érdemjegyet kell kapnia a témazáróra, hogy a súlyozott átlaga pontosan **4,00** legyen?',
      visual: null,
      options: ['3', '4', '5', 'Nem érhető el 4,00'],
      answer: '5',
      keywords: ['súlyozott átlag', 'hiányzó adat', 'egyenlet'],
      solution: `A 4 kisdolgozat jegyeinek összege:
$$4 \\cdot 3{,}50 = 14$$

A témazáró dupla súlyával az összsúly $4 + 2 = 6$ lesz. A $4{,}00$-s átlaghoz szükséges súlyozott összeg:
$$6 \\cdot 4{,}00 = 24$$

A témazáró dupla jegyére tehát $24 - 14 = 10$ pontnak kell jutnia, vagyis a témazáró jegye:
$$x = \\frac{10}{2} = \\mathbf{5}$$

*Ha elfelejtjük a dupla súlyt, $5 \\cdot 4 - 14 = 6$ jönne ki, amiből tévesen azt gondolnánk, hogy nem érhető el a 4,00.*`
    }
  }
};
