export default {
  id: 'S-K-04',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Elmosódott pontszám a társasjátékban',
      difficulty: 6,
      scenario: 'Zsófi négy fordulóban játszott társasjátékot, de a 2. forduló pontszáma elmosódott. Annyit tud, hogy a négy forduló **átlaga 15 pont** lett.',
      question: 'Hány pontot szerzett Zsófi a 2. fordulóban?',
      visual: {
        type: 'table',
        caption: 'Zsófi pontszámai',
        headers: ['Forduló', '1.', '2.', '3.', '4.'],
        rows: [
          ['Pontszám', '14', '?', '18', '16']
        ]
      },
      options: ['10 pont', '12 pont', '14 pont', '15 pont'],
      answer: '12 pont',
      keywords: ['átlag', 'hiányzó adat', 'táblázat'],
      solution: `A négy forduló átlaga 15 pont, ezért összesen ennyi pontot szerzett:
4 · 15 = **60 pont**.

A három ismert forduló összege:
14 + 18 + 16 = **48 pont**.

A hiányzó 2. forduló pontszáma:
60 − 48 = **12 pont**.

*Vigyázz: sokan csak a három látható szám átlagát számolják ki (16), pedig mind a 4 fordulóval kell számolni!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Hiányzó adat az átlaghoz',
      difficulty: 6,
      scenario: 'Egy sportbajnokságon **6 meccsen** lőtt góljait egy csapat az alábbi táblázatban rögzítette. A csapat **átlagos góllövése** a bajnokságon **3 gól/meccs**.',
      question: 'Hány gólt lőttek a **6. meccsen**?',
      visual: {
        type: 'table',
        caption: 'Gólok meccsenként',
        headers: ['Meccs', '1.', '2.', '3.', '4.', '5.', '6.'],
        rows: [
          ['Gólok', '2', '4', '1', '5', '3', '?']
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '3',
      keywords: ['átlag', 'hiányzó adat', 'inverz'],
      solution: `**Átlagból visszaszámítás:**

Az átlag definíciója: összeg / darabszám. Mivel az átlag 3, a 6 meccs összesen:

$$S = 3 \\cdot 6 = 18 \\text{ gól}$$

Az ismert 5 meccs összege: $2+4+1+5+3 = 15$.

A 6. meccs: $18 - 15 = \\mathbf{3}$ gól.

**A helyes válasz: 3 gól.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Nyolcadik futó: átlag és medián',
      difficulty: 6,
      scenario: 'Egy atlétikaedzésen 7 futó 100 méteres idejét rögzítették a táblázatban. Egy nyolcadik futó is csatlakozik a csapathoz úgy, hogy a 8 fős csapat **átlagideje pontosan 13,4 s** legyen.',
      question: 'Mennyi lesz ekkor a 8 fős csapat idejeinek **mediánja**?',
      visual: {
        type: 'table',
        caption: '100 méteres futóidők (s)',
        headers: ['1. futó', '2. futó', '3. futó', '4. futó', '5. futó', '6. futó', '7. futó'],
        rows: [
          ['12,4', '12,8', '13,0', '13,2', '13,5', '13,8', '14,4']
        ]
      },
      options: ['13,2 s', '13,35 s', '13,4 s', '13,5 s'],
      answer: '13,35 s',
      keywords: ['átlag', 'medián', 'új adat hatása'],
      solution: `**1. A 7 futó idejének összege:**
$$12{,}4 + 12{,}8 + 13{,}0 + 13{,}2 + 13{,}5 + 13{,}8 + 14{,}4 = 93{,}1\\text{ s}$$

**2. A 8. futó ideje:**
A 8 fős csapat összesített ideje $8 \\cdot 13{,}4 = 107{,}2\\text{ s}$, ezért a 8. futó ideje:
$$107{,}2 - 93{,}1 = 14{,}1\\text{ s}$$

**3. Rendezett sor és új medián:**
$$12{,}4;\\ 12{,}8;\\ 13{,}0;\\ \\mathbf{13{,}2};\\ \\mathbf{13{,}5};\\ 13{,}8;\\ 14{,}1;\\ 14{,}4$$
Páros elemszámnál (8 adat) a medián a 4. és az 5. elem átlaga:
$$\\frac{13{,}2 + 13{,}5}{2} = \\mathbf{13{,}35\\text{ s}}$$

*A 13,2 s az eredeti 7 adat mediánja volt, a 13,4 s pedig az új átlag, nem a medián.*`
    }
  }
};
