export default {
  id: 'A-K-11',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '3.5',
      title: 'Melyikből lesz zárt kocka?',
      difficulty: 5,
      scenario: 'Négy különböző, 6 négyzetből álló papíralakzatot vágtunk ki (A, B, C, D).',
      question: 'Melyik állítás **igaz** a négy rajzra?',
      visual: {
        type: 'cubeNets'
      },
      options: [
        'Csak az A rajzból hajtogatható zárt kocka, a többiből nem.',
        'Az A és a B rajzból is hajtogatható zárt kocka.',
        'A D rajzból azért lehet kockát hajtogatni, mert 6 négyzetből áll.',
        'A C rajz 6 négyzetből áll, ezért biztosan zárt kockát ad.'
      ],
      answer: 'Csak az A rajzból hajtogatható zárt kocka, a többiből nem.',
      keywords: ['kockaháló', 'testháló', 'állítás értékelése'],
      solution: `Képzeljük el, mi történik hajtogatáskor!

- **A (kereszt):** a középső négyes sáv körbeéri a kockát, a két oldalsó négyzet pedig bezárja az alját és a tetejét → **jó kockaháló**.
- **B:** a két lelógó négyzet ugyanazon az oldalon van, ezért az egyik lap átfedi a másikat, a másik oldal pedig nyitva marad → **nem jó**.
- **C (3 × 2-es téglalap)** és **D (6 egy sorban):** hajtogatáskor lapok kerülnek egymásra, nem záródik be kockává → **nem jó**.

Tehát **csak az A rajzból** hajtogatható zárt kocka.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett kocka — 1 oldal',
      difficulty: 6,
      scenario: 'Egy **3 × 3 × 3-as** kockát kívülről befestünk, majd szétszedjük kis kockákra.',
      question: 'Hány kis kockának lesz **pontosan 1 oldala** festett?',
      visual: {
        type: 'bigCube',
        n: 3,
        highlight: 'face'
      },
      options: ['6', '8', '12', '27'],
      answer: '6',
      keywords: ['festett kocka', 'térbeli gondolkodás'],
      solution: '1 oldala festett = lapok közepe. 6 lap × 1 középkocka = **6**.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Víztartály rozsdavédő festése',
      difficulty: 6,
      scenario: 'Egy gazdaságban egy **2 m átmérőjű** és **3 m magas**, felül **nyitott** henger alakú fém víztartály **külső palástját és külső alját** rozsdavédő festékkel kenik le. **1 doboz** festék **6 m²** felületre elegendő. ($\\pi \\approx 3{,}14$)',
      question: 'Legalább hány doboz festéket kell megvásárolni?',
      visual: {
        type: 'cylinder',
        dLabel: 'd = 2 m',
        hLabel: 'm = 3 m',
        label: 'felül nyitott tartály'
      },
      options: ['3 doboz', '4 doboz', '5 doboz', '9 doboz'],
      answer: '4 doboz',
      keywords: ['henger felszíne', 'nyitott henger', 'felfelé kerekítés'],
      solution: `**Sugár:** $r = d : 2 = 2 : 2 = 1\\text{ m}$.

**Alap területe (csak az alja):** $T_{\\text{alap}} = r^2 \\pi \\approx 1^2 \\cdot 3{,}14 = 3{,}14\\text{ m}^2$.

**Palást területe:** $T_{\\text{palást}} = 2 r \\pi m \\approx 2 \\cdot 1 \\cdot 3{,}14 \\cdot 3 = 18{,}84\\text{ m}^2$.

**Összes festendő felület:** $3{,}14 + 18{,}84 = 21{,}98\\text{ m}^2$.

**Dobozok száma:** $21{,}98 : 6 \\approx 3{,}66$ — ezért legalább **4 doboz** festék kell.

*Az 5 doboz zárt hengerrel számol (tetejével együtt: $25{,}12 : 6 \\approx 4{,}19 \\to 5$), a 9 doboz sugár helyett átmérővel számol, a 3 doboz pedig hibás lefelé kerekítés.*`
    }
  }
};
