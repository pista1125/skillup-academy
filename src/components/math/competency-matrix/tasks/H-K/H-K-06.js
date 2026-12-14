export default {
  id: 'H-K-06',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Állatkerti belépők',
      difficulty: 7,
      scenario: 'Az állatkertben a **felnőtt jegy 1 500 Ft**, a **gyerekjegy 1 000 Ft**. Egy család összesen **5 jegyet** vett, és **6 000 Ft**-ot fizetett.',
      question: 'Hány **gyerekjegyet** vettek?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Felnőtt jegy',
            formula: '1 500 Ft / db'
          },
          {
            label: 'Gyerekjegy',
            formula: '1 000 Ft / db'
          },
          {
            label: 'Összesen',
            formula: '5 jegy = 6 000 Ft'
          }
        ]
      },
      options: ['1 gyerekjegy', '2 gyerekjegy', '3 gyerekjegy', '4 gyerekjegy'],
      answer: '3 gyerekjegy',
      keywords: ['próbálgatás', 'nyitott mondat', 'kétféle ár'],
      solution: `Tegyük fel először, hogy mind az 5 jegy gyerekjegy volt!
Akkor 5 · 1 000 = **5 000 Ft**-ot fizettek volna.

Valójában 6 000 Ft-ot fizettek, vagyis 6 000 − 5 000 = **1 000 Ft-tal többet**.

Minden felnőtt jegy 1 500 − 1 000 = **500 Ft-tal drágább** a gyerekjegynél.
Hányszor 500 Ft tesz ki 1 000 Ft-ot?
1 000 : 500 = **2 felnőtt jegy**.

A maradék 5 − 2 = **3 gyerekjegy**.
Ellenőrzés: 2 · 1 500 + 3 · 1 000 = 3 000 + 3 000 = 6 000 Ft.

*Vigyázz: a 2 a felnőtt jegyek száma — mindig ellenőrizd, melyik jegytípusra kérdez a feladat!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Mozijegy',
      difficulty: 6,
      scenario: 'Egy moziban a **felnőtt jegy 1 800 Ft**, a **gyerekjegy 1 200 Ft**. Egy családi estére **7 jegyet** vettek, és összesen **11 400 Ft**-ot fizettek.',
      question: 'Hány **gyerekjegyet** vettek?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Jegyek száma',
            formula: 'F + Gy = 7',
            result: ''
          },
          {
            label: 'Ár',
            formula: '1800F + 1200Gy = 11400',
            result: 'Gy = ?'
          }
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '2',
      keywords: ['egyenletrendszer', 'szöveges feladat'],
      solution: `**Egyenletrendszer:**

Legyen $F$ a felnőtt, $Gy$ a gyerekjegyek száma.

$F + Gy = 7 \\Rightarrow F = 7 - Gy$

Behelyettesítve az árképletbe: $1800(7 - Gy) + 1200Gy = 11\\,400$

$12\\,600 - 1800Gy + 1200Gy = 11\\,400$

$-600Gy = -1200 \\Rightarrow Gy = \\mathbf{2}$.

Felnőtt: $F = 5$.

Ellenőrzés: $5 \\cdot 1800 + 2 \\cdot 1200 = 9000 + 2400 = 11\\,400$ Ft ✓`
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Mozibérlet vagy alkalmi jegy?',
      difficulty: 5,
      scenario: `Egy moziban kétféle díjszabás közül lehet választani egy hónapra:
- **Alkalmi jegy:** 2 400 Ft minden vetítésre.
- **Havi bérlet:** 5 600 Ft alapdíj, és ezen felül 1 000 Ft minden vetítésre.`,
      question: 'Legalább hány film megnézése esetén lesz a havi bérlet **olcsóbb**, mint az alkalmi jegy?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Alkalmi jegy',
            formula: '2 400 · x Ft'
          },
          {
            label: 'Havi bérlet',
            formula: '5 600 + 1 000 · x Ft'
          }
        ]
      },
      options: ['3 film', '4 film', '5 film', '6 film'],
      answer: '5 film',
      keywords: ['egyenlőtlenség', 'tarifa-összehasonlítás', 'lineáris függvény'],
      solution: `Jelölje $x$ a megnézett filmek számát. A bérlet akkor olcsóbb, ha:
$$5600 + 1000x < 2400x$$
$$5600 < 1400x$$
$$4 < x$$

Mivel $x$ egész szám, legalább **5 film** megnézése esetén lesz olcsóbb a bérlet (5 filmnél: bérlet $10\\,600\\text{ Ft}$, alkalmi $12\\,000\\text{ Ft}$).

*A 4 film a leggyakoribb csapda: 4 filmnél pontosan egyenlő a két összeg ($9\\,600\\text{ Ft}$), a bérlet még nem olcsóbb.*`
    }
  }
};
