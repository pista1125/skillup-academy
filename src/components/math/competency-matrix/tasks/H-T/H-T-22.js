export default {
  id: 'H-T-22',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Szorzás hiányzó tényezővel',
      difficulty: 3,
      scenario: 'Keresd meg, melyik szám teszi igazzá az alábbi nyitott mondatot!',
      question: 'Melyik szám kerül a **□** helyére?',
      visual: {
        type: 'formula',
        formula: '6 · □ = 42',
        variables: [
          {
            name: '□',
            desc: 'a hiányzó szorzótényező'
          }
        ]
      },
      options: ['6', '7', '8', '9'],
      answer: '7',
      keywords: ['nyitott mondat', 'szorzás', 'osztás'],
      solution: `Gondoljuk át a 6-os szorzótáblát, vagy osszuk el a 42-t 6-tal:

42 : 6 = **7**.

Ellenőrzés: 6 · 7 = 42.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Legnagyobb érték keresése',
      difficulty: 2,
      scenario: 'A táblázat ${s.rows.length} érték.',
      question: 'Melyiknek van a **legnagyobb** értéke?',
      visual: {
        type: 'table',
        caption: 'Adatok',
        headers: ['Jel', 'Érték'],
        rows: [
          ['Anna', '132'],
          ['Bea', '145'],
          ['Cili', '138'],
          ['Dóri', '150']
        ]
      },
      options: ['Anna', 'Bea', 'Cili', 'Dóri'],
      answer: 'Dóri',
      keywords: ['összehasonlítás', 'adatleolvasás'],
      solution: 'A legnagyobb: **Dóri** = 150.'
    },
    8: {
      contentSub: '2.1.2',
      thinkingSub: '1.2',
      title: 'Pont a függvény grafikonján',
      difficulty: 2,
      scenario: 'Adott az $f(x) = -3x + 5$ lineáris függvény.',
      question: 'Az alábbi pontok közül melyik **van rajta** az $f$ függvény grafikonján?',
      visual: {
        type: 'formula',
        formula: 'f(x) = −3 · x + 5'
      },
      options: ['(2; −1)', '(2; 11)', '(−1; 2)', '(0; −5)'],
      answer: '(2; −1)',
      keywords: ['lineáris függvény', 'grafikon', 'behelyettesítés'],
      solution: `Egy $(x; y)$ pont akkor van rajta a grafikonon, ha $f(x) = y$.

Ellenőrizzük a $(2; -1)$ pontot:
$$f(2) = -3 \\cdot 2 + 5 = -6 + 5 = \\mathbf{-1}$$

A többi pont nem illeszkedik: $f(-1) = -3 \\cdot (-1) + 5 = 8 \\neq 2$, és $f(0) = 5 \\neq -5$.

*A (2; 11) előjelhibából adódik ($3 \\cdot 2 + 5 = 11$).*`
    }
  }
};
