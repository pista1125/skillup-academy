export default {
  id: 'S-K-20',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '3.6',
      title: 'Útkeresés lezárt kereszteződéssel',
      difficulty: 7,
      scenario: 'A rácsos térképen **A**-tól **B**-ig csak **jobbra** és **felfelé** lépve haladhatunk a rácsvonalakon. A piros **X**-szel jelölt kereszteződés le van zárva, azon nem mehetünk át.',
      question: 'Hány különböző útvonalon juthatunk el **A**-tól **B**-ig?',
      visual: {
        type: 'figure',
        width: 3,
        height: 2,
        grid: true,
        shapes: [
          {
            kind: 'point',
            at: [0, 0],
            label: 'A',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [3, 2],
            label: 'B',
            color: '#16a34a'
          },
          {
            kind: 'point',
            at: [1, 1],
            label: 'X',
            color: '#ef4444'
          }
        ]
      },
      options: ['3 útvonalon', '4 útvonalon', '6 útvonalon', '10 útvonalon'],
      answer: '4 útvonalon',
      keywords: ['útvonal', 'rács', 'feltételes összeszámlálás'],
      solution: `Soroljuk fel rendszerezetten a lehetséges utakat (J = jobbra, F = fel), elkerülve az X pontot!

- Ha **felfelé** indulunk, az első kereszteződésből nem mehetünk jobbra (ott van X), ezért muszáj még egyszer felfelé mennünk, majd háromszor jobbra:
  1. **F − F − J − J − J**
- Ha **jobbra** indulunk, az első kereszteződésből nem mehetünk felfelé (ott van X), ezért muszáj még egyszer jobbra mennünk. A (2; 0) pontból háromféleképpen érhetünk B-be:
  2. **J − J − F − F − J**
  3. **J − J − F − J − F**
  4. **J − J − J − F − F**

Összesen **4 útvonalon** juthatunk el A-tól B-ig.

*Vigyázz: lezárás nélkül 10 út lenne, de az X pont 6 utat elvág!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Városháló — utak száma',
      difficulty: 6,
      scenario: 'Egy városban **A**-ból **B**-be csak **jobbra vagy felfelé** lehet haladni egy $3 \\times 2$-es rácson (3 jobb + 2 fel lépés).',
      question: 'Hányféle rövid út van **A**-ból **B**-be?',
      options: ['5', '6', '10', '15'],
      answer: '10',
      keywords: ['rács-utak', 'kombinatorika'],
      solution: `Összes lépés: **5** (3 jobb + 2 fel). Kiválasztjuk, melyek a „felfelé" lépések:

$\${5 \\choose 2} = \\dfrac{5 \\cdot 4}{2} = \\mathbf{10}$$

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '3.6',
      title: 'Röplabdatorna — visszalépő csapatok',
      difficulty: 6,
      scenario: 'Egy iskolai röplabdatornára eredetileg **8 csapat** nevezett, és körmérkőzést terveztek (mindenki mindenkivel pontosan egyszer játszik). A sorsolás előtt azonban **2 csapat** visszalépett, így csak a maradék 6 csapat játssza le egymással a körmérkőzést.',
      question: '**Hány mérkőzéssel kevesebbet** kell lejátszani a két csapat visszalépése miatt?',
      options: ['12', '13', '14', '15'],
      answer: '13',
      keywords: ['teljes gráf', 'élek száma', 'körmérkőzés'],
      solution: `Egy $n$ csapatos körmérkőzésen az összes mérkőzés száma (egy $n$ csúcsú teljes gráf éleinek száma) $\\frac{n(n - 1)}{2}$.

- **8 csapattal:** $\\frac{8 \\cdot 7}{2} = 28$ mérkőzés.
- **6 csapattal:** $\\frac{6 \\cdot 5}{2} = 15$ mérkőzés.
- **Különbség:** $28 - 15 = \\mathbf{13}$ mérkőzéssel kevesebb.

*Ellenőrzés közvetlenül:* a 2 visszalépő csapat a maradék 6 ellen $2 \\cdot 6 = 12$ meccset játszott volna, plusz egymás ellen $1$-et: $12 + 1 = 13$.

*A 12 elfelejti a két visszalépő egymás elleni meccsét, a 14 pedig ($2 \\cdot 7$) kétszer számolja azt; a 15 a megmaradó meccsek száma.*`
    }
  }
};
