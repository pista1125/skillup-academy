export default {
  id: 'M-K-03',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '3.2',
      title: 'Osztálykirándulás kisbuszokkal',
      difficulty: 5,
      scenario: 'A negyedikesek múzeumba mennek: **54 gyerek** és **5 kísérő tanár** utazik. Olyan kisbuszokat bérelnek, amelyekben a sofőrön kívül **9 utas** fér el.',
      question: 'Mennyibe kerül az összes szükséges kisbusz kibérlése?',
      visual: {
        type: 'table',
        caption: 'Utazási adatok',
        headers: ['Adat', 'Érték'],
        rows: [
          ['Gyerekek száma', '54 fő'],
          ['Kísérő tanárok száma', '5 fő'],
          ['1 kisbusz férőhelye', '9 utas'],
          ['1 kisbusz bérleti díja', '1 200 Ft']
        ]
      },
      options: ['7 200 Ft', '7 800 Ft', '8 400 Ft', '9 600 Ft'],
      answer: '8 400 Ft',
      keywords: ['maradékos osztás', 'felfelé kerekítés', 'költség'],
      solution: `Összes utas: 54 + 5 = **59 fő**.

Osszuk el 9-cel: 59 : 9 = **6**, és marad még **5 fő**.

Mivel a maradék 5 ember nem maradhat le, egy 7. kisbusz is kell, tehát **7 kisbuszt** kell bérelni.

A bérleti díj: 7 · 1 200 = **8 400 Ft**.

*Vigyázz: a 7 200 Ft csak 6 kisbusz ára — akkor 5 utasnak nem jutna hely!*`
    },
    6: {
      contentSub: '1.4.2',
      thinkingSub: '3.2',
      title: 'Évfordulós körtáncok',
      difficulty: 6,
      scenario: 'Egy faluban **három évfordulós ünnepséget** tartanak: az egyiket **3 évente**, a másikat **4 évente**, a harmadikat **6 évente**. Az ünnepek először **2024-ben** estek egybe.',
      question: 'Melyik évben találkoznak legközelebb mindhárman ugyanabban az évben?',
      visual: {
        type: 'timelineYears',
        start: 2024,
        end: 2040,
        series: [
          {
            label: 'A (3 év)',
            step: 3,
            color: '#2563eb'
          },
          {
            label: 'B (4 év)',
            step: 4,
            color: '#16a34a'
          },
          {
            label: 'C (6 év)',
            step: 6,
            color: '#ef4444'
          }
        ]
      },
      answer: '2036',
      keywords: ['legkisebb közös többszörös', 'ciklus'],
      solution: `**Legkisebb közös többszöröst keresünk:**

- $3 = 3$
- $4 = 2^2$
- $6 = 2 \\cdot 3$
- **lkkt(3, 4, 6) = $2^2 \\cdot 3 = 12$**

Tehát 12 évente találkoznak. Legközelebb: $2024 + 12 = \\mathbf{2036}$.`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Gokart-bajnokság utolsó futama',
      difficulty: 6,
      scenario: 'A gokart-bajnokság győztese az lesz, akinek a legtöbb az összpontszáma. Az utolsó futam előtt az első négy versenyző pontszáma: **1. Dávid: 248 pont**, **2. Eszter: 237 pont**, **3. Gergő: 226 pont**, **4. Hanga: 211 pont**. A futamokon elért helyezésekért járó pontokat a táblázat mutatja. Pontegyenlőség esetén a több futamgyőzelem dönt, amiben Eszter áll jobban.',
      question: 'Legalább hányadik helyen kell végeznie Dávidnak az utolsó futamban ahhoz, hogy a többiek eredményétől függetlenül biztosan megnyerje a bajnokságot?',
      visual: {
        type: 'table',
        caption: 'Futamok pontozása',
        headers: ['Helyezés', '1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.'],
        rows: [
          ['Pontszám', '25', '18', '15', '12', '10', '8', '6', '4']
        ]
      },
      options: ['2. helyen', '3. helyen', '4. helyen', '5. helyen'],
      answer: '3. helyen',
      keywords: ['esetvizsgálat', 'legrosszabb eset', 'pontrendszer'],
      solution: `A legrosszabb eset Dávid számára, ha a 2. helyezett **Eszter megnyeri** az utolsó futamot:
$$237 + 25 = 262 \\text{ pont.}$$

Mivel pontegyenlőségnél Eszter nyerne, Dávidnak legalább **263 pontra** van szüksége:
$$263 - 248 = 15 \\text{ pont.}$$

A táblázatból a 4. hely csak 12 pontot ad ($248 + 12 = 260 < 262$), a **3. hely** viszont pontosan 15 pontot ($248 + 15 = 263 > 262$). (Gergő legfeljebb $226 + 25 = 251$ pontig juthat, így ő nem veszélyezteti Dávidot.)

Tehát Dávidnak legalább a **3. helyen** kell végeznie.

*A 4. hely választása tipikus hiba, ha valaki csak Dávid 11 pontos előnyét nézi, és 11 pontnál többet (12-t) már elégnek hisz.*`
    }
  }
};
