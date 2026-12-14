export default {
  id: 'S-A-38',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: 'Kétbetűs jelszavak',
      difficulty: 3,
      scenario: 'Négy betűkártyánk van: **A, E, K, T**. Kétbetűs jelszavakat rakunk ki belőlük úgy, hogy egy kártyát csak egyszer használhatunk fel (tehát a két betű különböző).',
      question: 'Hány különböző kétbetűs jelszó rakható ki?',
      options: ['8 jelszó', '12 jelszó', '16 jelszó', '24 jelszó'],
      answer: '12 jelszó',
      keywords: ['kombinatorika', 'betűkártyák', 'összeszámlálás'],
      solution: `1. Az első betű **4**-féle lehet (A, E, K vagy T).
2. Mivel ugyanazt a kártyát nem használhatjuk még egyszer, a második betű már csak **3**-féle lehet.

Összesen: 4 · 3 = **12 jelszó**.

*Vigyázz: ha egy betűt kétszer is használhatnánk (pl. AA), akkor lenne 4 · 4 = 16.*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Kétbetűs „szavak"',
      difficulty: 3,
      scenario: 'Az $\\{A, B, C, D\\}$ betűkből **különböző** betűkkel kétbetűs szavakat képzünk.',
      question: 'Hány ilyen szó képezhető?',
      options: ['6', '8', '12', '16'],
      answer: '12',
      keywords: ['kombinatorika', 'variáció'],
      solution: `Az első betűre 4, a másodikra **3** (már nem ismétlődhet) lehetőség:

$$4 \\cdot 3 = \\mathbf{12}$$

**A helyes válasz: 12.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: 'Hárombetűs azonosítók',
      difficulty: 4,
      scenario: 'Az $\\{A, E, K, L, M, T\\}$ betűkészletből 3 betűs raktárkódokat készítünk úgy, hogy a kód magánhangzóval kezdődjön, mássalhangzóra végződjön, és a betűk ismétlődhetnek.',
      question: 'Hány különböző ilyen kód létezik?',
      visual: null,
      options: ['16', '32', '48', '216'],
      answer: '48',
      keywords: ['kombinatorika', 'ismétléses variáció', 'szorzási szabály'],
      solution: `A készletben 2 magánhangzó ($A, E$) és 4 mássalhangzó ($K, L, M, T$), összesen 6 betű van.

- **1. hely** (magánhangzó): 2-féle
- **2. hely** (bármelyik betű, ismétlés megengedett): 6-féle
- **3. hely** (mássalhangzó): 4-féle

Összesen:

$$2 \\cdot 6 \\cdot 4 = \\mathbf{48}$$

*A 32 akkor adódik, ha a középső helyre tévesen csak a 4 maradék betűt engedjük, a 216 pedig a feltétel nélküli $6^3$.*`
    }
  }
};
