export default {
  id: 'A-K-15',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '3.3',
      title: 'Kockavár elölnézetből',
      difficulty: 5,
      scenario: 'A képen látható kockaépítményt **pontosan elölről** (a nyíl irányából) nézzük meg.',
      question: 'Milyen magasnak látjuk az egyes oszlopokat balról jobbra haladva?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 1, 2],
          [1, 0, 1]
        ],
        front: true
      },
      options: ['1, 0, 1', '2, 0, 2', '2, 1, 2', '3, 1, 3'],
      answer: '2, 1, 2',
      keywords: ['elölnézet', 'test nézete', 'kockaépítmény'],
      solution: `Elölről nézve minden oszlopban a **legmagasabb** torony látszik (a mögötte lévő magasabb kilóg az előtte lévő fölött)!

- **Bal oszlop:** elöl 1, hátul 2 → elölről **2** kocka magasnak látszik.
- **Középső oszlop:** elöl 0, hátul 1 → elölről **1** kocka magasnak látszik.
- **Jobb oszlop:** elöl 1, hátul 2 → elölről **2** kocka magasnak látszik.

A helyes sorrend: **2, 1, 2**.

*Vigyázz: ne add össze az első és a hátsó sor magasságát (3, 1, 3), mert a két sor egymás mögött áll, nem egymáson!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett kocka — belseje',
      difficulty: 6,
      scenario: 'Egy **3 × 3 × 3-as** kockát kívülről befestünk, majd szétszedjük.',
      question: 'Hány kis kockának nincs festett oldala?',
      visual: {
        type: 'bigCube',
        n: 3,
        highlight: 'inner'
      },
      options: ['0', '1', '6', '8'],
      answer: '1',
      keywords: ['festett kocka', 'térbeli'],
      solution: 'Belső = a $(n-2)^3 = 1^3 = \\mathbf{1}$ db kocka.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Fesztiválsátor ponyvaigénye',
      difficulty: 6,
      scenario: 'Egy fesztiválsátor háromszög alapú hasáb alakú: alapja egyenlő szárú háromszög, amelynek alapéle **3 m**, magassága **2 m**, a sátor hossza pedig **4 m**. A sátor két ferde tetőoldalát és két háromszög alakú homlokzatát vízhatlan ponyvából varrják (az alját nem). A ponyva ára **2500 Ft/m²**.',
      question: 'Mennyibe kerül a sátorhoz szükséges ponyva?',
      visual: {
        type: 'triPrism',
        baseLabel: '3 m',
        heightLabel: '2 m',
        lengthLabel: '4 m',
        sideLabel: 's = ?'
      },
      options: ['50 000 Ft', '55 000 Ft', '65 000 Ft', '95 000 Ft'],
      answer: '65 000 Ft',
      keywords: ['háromszög alapú hasáb', 'Pitagorasz-tétel', 'felszín'],
      solution: `**A ferde tetőszár ($s$) hossza** Pitagorasz-tétellel (a fél alap $3 : 2 = 1{,}5\\text{ m}$):
$s = \\sqrt{1{,}5^2 + 2^2} = \\sqrt{2{,}25 + 4} = \\sqrt{6{,}25} = 2{,}5\\text{ m}$.

**Ponyvafelület:**
- két háromszög homlokzat: $2 \\cdot \\dfrac{3 \\cdot 2}{2} = 6\\text{ m}^2$,
- két ferde tetőoldal: $2 \\cdot (2{,}5 \\cdot 4) = 20\\text{ m}^2$.
Összesen $6 + 20 = 26\\text{ m}^2$.

**Költség:** $26 \\cdot 2500 = \\mathbf{65\\,000\\text{ Ft}}$.

*Az 50 000 Ft lehagyja a két háromszög homlokzatot, az 55 000 Ft a ferde szár helyett a 2 m-es magassággal számol, a 95 000 Ft pedig az alját ($12\\text{ m}^2$) is beleszámolja.*`
    }
  }
};
