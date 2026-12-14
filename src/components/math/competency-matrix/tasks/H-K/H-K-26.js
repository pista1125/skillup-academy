export default {
  id: 'H-K-26',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Üveggolyók tíz dobozban',
      difficulty: 5,
      scenario: 'Marci 10 dobozba gyűjt üveggolyókat: az 1. dobozba **2**, a 2. dobozba **4**, a 3. dobozba **6** golyót tesz, és minden következő dobozba **2-vel többet**, egészen a 10. dobozig, amibe **20 golyó** kerül.',
      question: 'Hány üveggolyó van összesen a 10 dobozban?',
      visual: {
        type: 'sequence',
        elements: ['2', '4', '6', '...', '18', '20']
      },
      options: ['90 golyó', '100 golyó', '110 golyó', '120 golyó'],
      answer: '110 golyó',
      keywords: ['sorozat összege', 'párosítás', 'páros számok'],
      solution: `Párosítsuk össze az első és az utolsó dobozt, majd haladjunk befelé:

- 2 + 20 = 22
- 4 + 18 = 22
- 6 + 16 = 22
- 8 + 14 = 22
- 10 + 12 = 22

Összesen 5 egyenlő pár van, mindegyik összege 22:
5 · 22 = **110 golyó**.

*Vigyázz: nem 10 · 10 = 100, mert a középső számok átlaga 11, nem 10!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Páros számok összege — 1-100',
      difficulty: 6,
      scenario: 'Számítsuk ki az első **50 páros** pozitív egész szám összegét: $2 + 4 + 6 + \\dots + 100$.',
      question: 'Mennyi az összeg?',
      visual: {
        type: 'sequence',
        elements: ['2', '4', '6', '...', '98', '100']
      },
      options: ['2450', '2500', '2550', '5050'],
      answer: '2550',
      keywords: ['számtani sorozat', 'összeg'],
      solution: '$S = \\dfrac{(2+100) \\cdot 50}{2} = \\mathbf{2550}$.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Hattal osztható számok összege',
      difficulty: 5,
      scenario: 'Egy ellenőrző algoritmus az összes **18-tól 96-ig** terjedő, **6-tal osztható** egész számot összeadja (a 18-at és a 96-ot is beleértve).',
      question: 'Mennyi lesz a program által kiszámított összeg?',
      visual: {
        type: 'sequence',
        elements: ['18', '24', '30', '…', '90', '96']
      },
      options: ['702', '741', '798', '1596'],
      answer: '798',
      keywords: ['számtani sorozat', 'összegképlet', 'oszthatóság'],
      solution: `A számok egy számtani sorozatot alkotnak, ahol $a_1 = 18$, $a_n = 96$, a különbség $d = 6$.

**Tagok száma:** $18 = 6 \\cdot 3$ és $96 = 6 \\cdot 16$, tehát $n = 16 - 3 + 1 = 14$ darab szám van.

**Összeg (Gauss-módszerrel):**
$$S = \\frac{(a_1 + a_n) \\cdot n}{2} = \\frac{(18 + 96) \\cdot 14}{2} = 114 \\cdot 7 = \\mathbf{798}.$$

*A 741 akkor adódik, ha a tagszámot hibásan $16 - 3 = 13$-nak vesszük; az 1596 pedig a 2-vel való osztás elmaradásából jön.*`
    }
  }
};
