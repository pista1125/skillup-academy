export default {
  id: 'A-K-35',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett 3×3×3-as kocka',
      difficulty: 7,
      scenario: 'Egy **3 × 3 × 3**-as nagy kockát 27 kis fehér kockából ragasztottunk össze, majd kívülről minden oldalát **pirosra** festettük. Ezután szétszedtük a 27 kis kockára.',
      question: 'Hány kis kockának lett **pontosan 3 lapja** piros?',
      visual: {
        type: 'bigCube',
        n: 3
      },
      options: ['4', '6', '8', '12'],
      answer: '8',
      keywords: ['kocka', 'csúcsok', 'térlátás'],
      solution: `Három festett lapja csak azoknak a kis kockáknak lesz, amelyek a nagy kocka **sarkain (csúcsain)** vannak!

- A felső rétegben **4 sarokkocka** van.
- Az alsó rétegben is **4 sarokkocka** van.

Összesen 4 + 4 = **8 kis kockának** lett pontosan 3 lapja piros.

*Vigyázz: a 12 az élek száma — az élek közepén lévő kis kockáknak csak 2 lapja lesz piros!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.5',
      title: 'Festett kocka 5×5×5 — 3 oldal',
      difficulty: 7,
      scenario: 'Egy **5 × 5 × 5**-ös kockát befestünk.',
      question: 'Hány kis kockának lesz **pontosan 3 oldala** festett?',
      visual: {
        type: 'bigCube',
        n: 5,
        highlight: 'corner'
      },
      options: ['4', '8', '12', '24'],
      answer: '8',
      keywords: ['festett kocka', 'térbeli'],
      solution: '3 oldala festett = sarokkockák. Minden kockának **8 sarka** van.'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.6',
      title: 'Kívül festett 5 × 5 × 5-ös kocka',
      difficulty: 7,
      scenario: 'Egy **5 × 5 × 5**-ös nagy fakockát kívülről minden oldalán pirosra festenek, majd szétvágják $1 \\times 1 \\times 1$-es kis kockákra.',
      question: 'Hány kis kockának lesz **pontosan 1** festett oldala, és hánynak marad **egyik oldala sem** festett?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 5,
          h: 5
        },
        cubeEdge: 1,
        unit: 'egység'
      },
      options: [
        '54 egyoldalas és 27 festetlen',
        '36 egyoldalas és 27 festetlen',
        '54 egyoldalas és 64 festetlen',
        '96 egyoldalas és 27 festetlen'
      ],
      answer: '54 egyoldalas és 27 festetlen',
      keywords: ['kocka', 'térbeli gondolkodás', 'összeszámlálás'],
      solution: `A nagy kocka külső rétegét levéve belül egy $(5 - 2) \\times (5 - 2) \\times (5 - 2) = 3 \\times 3 \\times 3$-as **festetlen mag** marad:
- **0 oldal festett:** $3^3 = \\mathbf{27}$ kis kocka.

A **pontosan 1 oldalán** festett kockák a 6 lap belsejében (a szélek nélkül) helyezkednek el; mindegyik lapon egy $3 \\times 3$-as négyzetben:
- **1 oldal festett:** $6 \\cdot 3^2 = 6 \\cdot 9 = \\mathbf{54}$ kis kocka.

*Ellenőrzés az összes $5^3 = 125$ kockára:* 8 sarok (3 oldal) + $12 \\cdot 3 = 36$ él (2 oldal) + 54 lapbelső (1 oldal) + 27 belső (0 oldal) $= 125$.`
    }
  }
};
