export default {
  id: 'S-A-27',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Számzár a biciklin',
      difficulty: 4,
      scenario: 'Marci biciklizárján három forgatható tárcsa van. A táblázat mutatja, melyik tárcsán milyen számjegyek szerepelnek.',
      question: 'Hány különböző háromjegyű kód állítható be a záron?',
      visual: {
        type: 'table',
        caption: 'A biciklizár tárcsái',
        headers: ['Tárcsa', 'Választható számjegyek'],
        rows: [
          ['1. tárcsa', '1, 2'],
          ['2. tárcsa', '3, 4, 5'],
          ['3. tárcsa', '8, 9']
        ]
      },
      options: ['7 különböző kód', '10 különböző kód', '12 különböző kód', '18 különböző kód'],
      answer: '12 különböző kód',
      keywords: ['kombinatorika', 'összeszámlálás', 'kód'],
      solution: `Nézzük meg, hányféleképpen választhatunk az egyes tárcsákról:

- 1. tárcsa: 2-féle számjegy
- 2. tárcsa: 3-féle számjegy
- 3. tárcsa: 2-féle számjegy

Összesen: 2 · 3 · 2 = **12 különböző kód**.

*Vigyázz: nem összeadni kell a lehetőségeket (2 + 3 + 2 = 7), hanem összeszorozni!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Jelszó — 3 számjegy',
      difficulty: 4,
      scenario: 'Egy lakatkombinációhoz 3 számjegyet kell beállítani, mindegyik 0–9 közötti. A számjegyek **ismétlődhetnek**.',
      question: 'Hányféle jelszó lehetséges?',
      options: ['30', '300', '720', '1000'],
      answer: '1000',
      keywords: ['szorzási elv', 'kombinatorika'],
      solution: `Minden hely 10 lehetőség:

$$10 \\cdot 10 \\cdot 10 = \\mathbf{1000}$$

**A helyes válasz: 1000.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Háromjegyű kód 5-tel oszthatóan',
      difficulty: 5,
      scenario: 'A $0, 2, 5, 7, 8$ számjegyekből háromjegyű, 5-tel osztható számokat képezünk úgy, hogy egy számban minden számjegy legfeljebb egyszer szerepelhet.',
      question: 'Hány ilyen háromjegyű szám képezhető?',
      visual: null,
      options: ['18', '21', '24', '40'],
      answer: '21',
      keywords: ['kombinatorika', 'számképzés', 'oszthatóság'],
      solution: `Egy szám akkor osztható 5-tel, ha 0-ra vagy 5-re végződik. Vizsgáljuk külön a két esetet (az első jegy nem lehet 0):

- **0-ra végződik:** az első jegy 4-féle ($2, 5, 7, 8$), a második 3-féle → $4 \\cdot 3 = 12$ szám.
- **5-re végződik:** az első jegy 3-féle ($2, 7, 8$, mert 0 nem lehet), a második 3-féle (itt már a 0 is választható) → $3 \\cdot 3 = 9$ szám.

Összesen: $12 + 9 = \\mathbf{21}$ szám.

*A 24 akkor adódik, ha az 5-re végződő számoknál a 0-t is engedjük első számjegynek.*`
    }
  }
};
