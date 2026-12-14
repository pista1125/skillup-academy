export default {
  id: 'H-K-49',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.1',
      title: 'Páratlan matricák gyűjtése',
      difficulty: 6,
      scenario: 'Gergő matricákat gyűjt: az 1. napon **1**, a 2. napon **3**, a 3. napon **5** matricát kap, és minden nap a következő **páratlan** számú matricát gyűjti be.',
      question: 'Hány matricája lesz Gergőnek összesen a **7. nap** végére?',
      visual: {
        type: 'table',
        caption: 'Napi új matricák',
        headers: ['Nap', '1.', '2.', '3.', '4.', '5.', '6.', '7.'],
        rows: [
          ['Új matrica', '1', '3', '5', '7', '9', '11', '?']
        ]
      },
      options: ['36 matrica', '42 matrica', '49 matrica', '56 matrica'],
      answer: '49 matrica',
      keywords: ['páratlan számok', 'sorozat összege', 'négyzetszám'],
      solution: `A 7. napon **13** matricát kap. Adjuk össze a 7 nap matricáit párban:

- 1 + 13 = 14
- 3 + 11 = 14
- 5 + 9 = 14
- és középen marad a 7.

Összesen: 14 + 14 + 14 + 7 = 42 + 7 = **49 matrica**.
(Érdekesség: az első 7 páratlan szám összege pontosan 7 · 7 = 49!)

*Vigyázz: a 36 csak az első 6 nap összege — a 7. napi 13 matricát is hozzá kell adni!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Gyűjtés — páratlan számok',
      difficulty: 6,
      scenario: 'Egy zsebmalac az **1. napon 1 Ft-ot**, a **2. napon 3 Ft-ot**, az **n-edik napon (2n−1) Ft-ot** kap. **15 napig** gyűjt.',
      question: 'Mennyi pénz lesz benne összesen?',
      visual: {
        type: 'sequence',
        elements: ['1', '3', '5', '...', '29']
      },
      options: ['210', '215', '225', '230'],
      answer: '225',
      keywords: ['sorozat', 'négyzetszám'],
      solution: 'Az első $n$ páratlan szám összege $n^2$: $15^2 = \\mathbf{225}$ Ft.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.6',
      title: 'Páratlan számok összege 21-től 59-ig',
      difficulty: 6,
      scenario: 'Ismert összefüggés, hogy az első $n$ pozitív páratlan szám összege pontosan $n^2$ (például $1 + 3 + 5 = 3^2 = 9$).',
      question: 'Mennyi a **21-től 59-ig** terjedő összes páratlan szám összege ($21 + 23 + \\dots + 59$)?',
      visual: {
        type: 'sequence',
        elements: ['21', '23', '25', '…', '57', '59']
      },
      options: ['760', '779', '800', '840'],
      answer: '800',
      keywords: ['páratlan számok', 'négyzetszám', 'sorozat összege'],
      solution: `Használjuk a négyzetszámos összefüggést két összeg különbségeként!

**1. Az 1-től 59-ig lévő páratlan számok:**
Számuk $\\frac{59 + 1}{2} = 30$, így összegük $30^2 = 900$.

**2. A hiányzó 1-től 19-ig lévő páratlan számok:**
Számuk $\\frac{19 + 1}{2} = 10$, így összegük $10^2 = 100$.

**3. A keresett összeg:**
$$900 - 100 = \\mathbf{800}.$$

*(Ellenőrzés: 20 tag van, átlaguk $\\frac{21 + 59}{2} = 40$, és $20 \\cdot 40 = 800$. A 779 a $30^2 - 11^2$ hiba: ott a 21-et is kivontuk.)*`
    }
  }
};
