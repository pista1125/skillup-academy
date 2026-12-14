export default {
  id: 'S-T-33',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.4',
      title: 'Iskolakerti palánták',
      difficulty: 3,
      scenario: 'A negyedikesek megmérték négy növény magasságát az iskolakertben.',
      question: 'Melyik növény pontosan **kétszer olyan magas**, mint a körömvirág?',
      visual: {
        type: 'table',
        caption: 'Növények magassága',
        headers: ['Növény', 'Magasság'],
        rows: [
          ['Körömvirág', '25 cm'],
          ['Petrezselyem', '15 cm'],
          ['Napraforgó', '80 cm'],
          ['Bársonyvirág', '50 cm']
        ]
      },
      options: ['Körömvirág', 'Petrezselyem', 'Napraforgó', 'Bársonyvirág'],
      answer: 'Bársonyvirág',
      keywords: ['táblázat', 'összehasonlítás', 'kétszeres'],
      solution: `A körömvirág magassága **25 cm**. Ennek a kétszerese:

25 · 2 = **50 cm**.

A táblázatban a **Bársonyvirág** 50 cm magas.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kerti növények magassága',
      difficulty: 2,
      scenario: 'Réka naponta mérte kedvenc növényeinek a magasságát centiméterben.',
      question: 'Melyik növény **kétszer olyan magas**, mint a tulipán?',
      visual: {
        type: 'frequencyTable',
        caption: 'Növények magassága',
        headers: ['Növény', 'Magasság (cm)'],
        rows: [
          ['Tulipán', 15],
          ['Rózsa', 45],
          ['Muskátli', 20],
          ['Napraforgó', 30],
          ['Liliom', 25]
        ]
      },
      options: ['Rózsa', 'Muskátli', 'Napraforgó', 'Liliom'],
      answer: 'Napraforgó',
      keywords: ['táblázat', 'összehasonlítás', 'kétszeres'],
      solution: `A tulipán magassága **15 cm**, ennek kétszerese $2 \\cdot 15 = \\mathbf{30}$ cm.

A táblázat szerint ez a **Napraforgó** (30 cm).

**A helyes válasz: Napraforgó.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Palánták magassága — medián',
      difficulty: 3,
      scenario: 'A biológia szakkörön megmérték hat paradicsompalánta magasságát. Az adatokat a táblázat tartalmazza.',
      question: 'Mennyi a hat palánta magasságának **mediánja**?',
      visual: {
        type: 'table',
        caption: 'Palánták magassága',
        headers: ['Palánta', '1.', '2.', '3.', '4.', '5.', '6.'],
        rows: [
          ['Magasság (cm)', '24', '18', '31', '22', '28', '19']
        ]
      },
      options: ['22 cm', '23 cm', '24 cm', '26,5 cm'],
      answer: '23 cm',
      keywords: ['medián', 'páros elemszám', 'táblázat'],
      solution: `Először rendezzük növekvő sorrendbe az adatokat:
$$18,\\ 19,\\ \\mathbf{22},\\ \\mathbf{24},\\ 28,\\ 31$$

Mivel páros számú ($6$) adat van, a medián a két középső elem átlaga:
$$\\text{Medián} = \\frac{22 + 24}{2} = \\mathbf{23}\\text{ cm}$$

*A 26,5 cm akkor jönne ki, ha sorba rendezés nélkül a 3. és 4. elem (31 és 22) átlagát vennénk.*`
    }
  }
};
