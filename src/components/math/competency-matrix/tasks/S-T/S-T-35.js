export default {
  id: 'S-T-35',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Játszóház belépési szabálya',
      difficulty: 2,
      scenario: 'Egy játszóházba akkor mehet be egy gyerek, ha **legalább 10 éves VAGY van vele felnőtt kísérő**. Marci 9 éves, és az apukájával érkezett.',
      question: 'Bemehet-e Marci a játszóházba?',
      options: [
        'Igen, mert van vele felnőtt kísérő',
        'Nem, mert még nincs 10 éves',
        'Nem, mert mindkét feltétel kell',
        'Csak 12 éves kortól lehet bemenni'
      ],
      answer: 'Igen, mert van vele felnőtt kísérő',
      keywords: ['logika', 'VAGY kapcsolat', 'feltétel'],
      solution: `A **VAGY** szó azt jelenti, hogy elég, ha a két feltétel közül legalább az egyik teljesül.

Marci még nincs 10 éves, de **van vele felnőtt kísérő**, ezért **bemehet**.`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '1.6',
      title: 'Logika — VAGY kapcsolat',
      difficulty: 2,
      scenario: 'Adott a szabály: „A gyerek bemehet a medencébe, ha **úszósapkát visel VAGY 12 évesnél idősebb**."',
      question: 'Bemehet-e Peti, aki 10 éves és visel úszósapkát?',
      options: ['Igen', 'Nem', 'Nem eldönthető', 'Csak ha fizet'],
      answer: 'Igen',
      keywords: ['logika', 'VAGY', 'igazság'],
      solution: `A **VAGY** kapcsolat elég, ha az egyik feltétel teljesül.

Peti visel úszósapkát → **az első feltétel teljesül** → **bemehet**.

**A helyes válasz: Igen.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '1.2',
      title: 'Logika — megengedő VAGY',
      difficulty: 2,
      scenario: 'Tekintsük az alábbi összetett állítást egy természetes számról: **„A szám páros VAGY osztható 5-tel.”**',
      question: 'Melyik számra **HAMIS** ez az állítás?',
      options: ['14', '25', '27', '30'],
      answer: '27',
      keywords: ['logika', 'vagy kapcsolat', 'oszthatóság'],
      solution: `A megengedő **VAGY** kapcsolat akkor hamis, ha **mindkét** részállítás hamis:

- $14$: páros → **igaz**
- $25$: osztható $5$-tel → **igaz**
- $30$: páros is és osztható $5$-tel is → **igaz**
- $27$: nem páros és nem osztható $5$-tel → **hamis**

*Sokan a 30-at választják tévesen, mert a kizáró „vagy-vagy”-ra gondolnak, pedig a matematikai VAGY megengedő.*`
    }
  }
};
