export default {
  id: 'M-T-07',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyi érték a négyjegyű számban',
      difficulty: 1,
      scenario: 'Az **5482** számot helyiérték-táblázatba írtuk.',
      question: 'Melyik számjegy áll a **százasok** helyén?',
      visual: {
        type: 'table',
        caption: 'Helyiérték-táblázat',
        headers: ['Ezresek (E)', 'Százasok (Sz)', 'Tízesek (T)', 'Egyesek (e)'],
        rows: [
          ['5', '4', '8', '2']
        ]
      },
      options: ['2', '4', '5', '8'],
      answer: '4',
      keywords: ['helyi érték', 'százas', 'négyjegyű szám'],
      solution: `A táblázat második oszlopa a százasok helye (Sz), ott a **4**-es számjegy áll.

5482 = 5 · 1000 + **4** · 100 + 8 · 10 + 2.`
    },
    6: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyiértékek',
      difficulty: 1,
      scenario: 'A **45 027** számot helyiérték-táblázatba írtuk.',
      question: 'Hány **száz** van a számban?',
      visual: {
        type: 'table',
        caption: 'Helyiérték-táblázat',
        headers: ['Tízezres', 'Ezres', 'Százas', 'Tízes', 'Egyes'],
        rows: [
          ['4', '5', '0', '2', '7']
        ]
      },
      options: ['0', '2', '5', '27'],
      answer: '0',
      keywords: ['helyi érték', 'számfelbontás'],
      solution: `**Helyiérték-olvasás:**

A $45\\,027$ szám felbontása: $4 \\cdot 10\\,000 + 5 \\cdot 1000 + 0 \\cdot 100 + 2 \\cdot 10 + 7$.

A **százasok** helyén **0** áll, tehát a számban **0 darab száz** van.`
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Normálalak felismerése',
      difficulty: 2,
      scenario: 'Egy kisváros lakossága **38 500 fő**. Ezt a számot normálalakban szeretnénk felírni ($a \\cdot 10^n$, ahol $1 \\le a < 10$).',
      question: 'Melyik a 38 500 helyes normálalakja?',
      options: ['3,85 · 10⁴', '38,5 · 10³', '3,85 · 10³', '0,385 · 10⁵'],
      answer: '3,85 · 10⁴',
      keywords: ['normálalak', 'hatványozás', 'helyi érték'],
      solution: `Normálalakban az első tényezőnek $1$ és $10$ közé kell esnie, tehát $a = 3{,}85$.

A tizedesvesszőt $4$ helyi értékkel toltuk balra ($38\\,500 = 3{,}85 \\cdot 10\\,000$), ezért a kitevő $4$:
$38\\,500 = \\mathbf{3{,}85 \\cdot 10^4}$.

*A 38,5 · 10³ és a 0,385 · 10⁵ értéke ugyan megegyezik 38 500-zal, de nem normálalakok.*`
    }
  }
};
