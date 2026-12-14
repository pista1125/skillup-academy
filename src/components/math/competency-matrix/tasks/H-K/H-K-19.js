export default {
  id: 'H-K-19',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '3.5',
      title: 'Színes gyöngysor',
      difficulty: 6,
      scenario: 'Eszter karkötőt fűz ismétlődő mintával: **2 piros, 1 sárga, 2 kék** gyöngyöt fűz fel újra meg újra (egy 5 gyöngyös szakasz ismétlődik).',
      question: 'Milyen színű lesz a **23. gyöngy**, és addig összesen hány **sárga** gyöngyöt fűzött fel?',
      visual: {
        type: 'figure',
        width: 11,
        height: 2,
        grid: false,
        shapes: [
          {
            kind: 'circle',
            c: [1, 1],
            r: 0.4,
            fill: '#ef4444',
            stroke: '#991b1b'
          },
          {
            kind: 'circle',
            c: [2, 1],
            r: 0.4,
            fill: '#ef4444',
            stroke: '#991b1b'
          },
          {
            kind: 'circle',
            c: [3, 1],
            r: 0.4,
            fill: '#facc15',
            stroke: '#a16207'
          },
          {
            kind: 'circle',
            c: [4, 1],
            r: 0.4,
            fill: '#3b82f6',
            stroke: '#1e40af'
          },
          {
            kind: 'circle',
            c: [5, 1],
            r: 0.4,
            fill: '#3b82f6',
            stroke: '#1e40af'
          },
          {
            kind: 'circle',
            c: [6, 1],
            r: 0.4,
            fill: '#ef4444',
            stroke: '#991b1b'
          },
          {
            kind: 'circle',
            c: [7, 1],
            r: 0.4,
            fill: '#ef4444',
            stroke: '#991b1b'
          },
          {
            kind: 'circle',
            c: [8, 1],
            r: 0.4,
            fill: '#facc15',
            stroke: '#a16207'
          },
          {
            kind: 'circle',
            c: [9, 1],
            r: 0.4,
            fill: '#3b82f6',
            stroke: '#1e40af'
          },
          {
            kind: 'circle',
            c: [10, 1],
            r: 0.4,
            fill: '#3b82f6',
            stroke: '#1e40af'
          }
        ]
      },
      options: ['piros, és 4 sárga', 'sárga, és 4 sárga', 'sárga, és 5 sárga', 'kék, és 5 sárga'],
      answer: 'sárga, és 5 sárga',
      keywords: ['ismétlődő minta', 'maradékos osztás', 'sorszám'],
      solution: `Egy teljes minta **5 gyöngyből** áll (P, P, S, K, K), és mindegyikben **1 sárga** van.

Osszuk el a 23-at 5-tel:
23 = 4 · 5 + 3 (vagyis 4 teljes minta, és még 3 gyöngy).

- A 4 teljes mintában 4 · 1 = **4 sárga** gyöngy van (ez az első 20 gyöngy).
- A maradék 3 gyöngy sorrendben: 21. piros, 22. piros, **23. sárga**.

Így a 23. gyöngy **sárga**, és vele együtt összesen 4 + 1 = **5 sárga** gyöngyöt fűzött fel.

*Vigyázz: ne felejtsd el beleszámolni magát a 23. gyöngyöt is a sárga gyöngyök közé!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Sorozat összege',
      difficulty: 7,
      scenario: 'Valaki az első hónapban 1000 Ft-ot tesz félre, és minden hónapban 500 Ft-tal többet, mint az előzőben.',
      question: 'Mennyit gyűjt **8 hónap** alatt?',
      visual: {
        type: 'table',
        caption: 'Befizetések',
        headers: ['Hónap', '1', '2', '3', '...', '8'],
        rows: [
          ['Összeg', '1000 Ft', '1500 Ft', '2000 Ft', '...', '4500 Ft']
        ]
      },
      options: ['21 500 Ft', '22 000 Ft', '22 500 Ft', '44 000 Ft'],
      answer: '22 000 Ft',
      keywords: ['sorozat', 'összeg'],
      solution: `$a_{8} = 1000 + 7 \\cdot 500 = 4500$.

$S = \\dfrac{(1000+4500) \\cdot 8}{2} = 22000$.

**22 000 Ft.**`
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '3.2',
      title: 'Két térkép méretaránya',
      difficulty: 5,
      scenario: 'Egy erdei tanösvény hossza az **A térképen**, amelynek méretaránya **1 : 25 000**, pontosan **12 cm**. Ugyanez a tanösvény egy másik, **B jelű** térképen **7,5 cm** hosszú.',
      question: 'Mekkora a **B térkép** méretaránya?',
      visual: {
        type: 'table',
        caption: 'Ugyanazon tanösvény hossza két térképen',
        headers: ['Térkép', 'Méretarány', 'Térképi hossz'],
        rows: [
          ['A térkép', '1 : 25 000', '12 cm'],
          ['B térkép', '1 : ?', '7,5 cm']
        ]
      },
      options: ['1 : 15 625', '1 : 32 500', '1 : 40 000', '1 : 50 000'],
      answer: '1 : 40 000',
      keywords: ['méretarány', 'fordított arányosság', 'átváltás'],
      solution: `**1. A tanösvény valódi hossza az A térképből:**
$$12\\text{ cm} \\cdot 25\\,000 = 300\\,000\\text{ cm}\\ (= 3\\text{ km}).$$

**2. A B térkép méretaránya:**
Ha $7{,}5\\text{ cm}$ felel meg $300\\,000\\text{ cm}$-nek, akkor $1\\text{ cm}$ a valóságban:
$$\\frac{300\\,000}{7{,}5} = 40\\,000\\text{ cm}.$$

A B térkép méretaránya tehát **1 : 40 000**.

*Az 1 : 15 625 ($25\\,000 \\cdot 7{,}5 : 12$) egyenes arányossággal számolt hiba — pedig ha a rajzon rövidebb az út, a térkép jobban kicsinyít, tehát a nevező nagyobb.*`
    }
  }
};
