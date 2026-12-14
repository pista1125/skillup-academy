export default {
  id: 'M-A-14',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '2.3',
      title: 'Legnagyobb és legkisebb szám',
      difficulty: 5,
      scenario: 'A négy számkártya (**6, 2, 9, 1**) mindegyikének egyszeri felhasználásával kirakjuk a **legnagyobb** és a **legkisebb** négyjegyű számot.',
      question: 'Mennyi a két szám **különbsége**?',
      visual: {
        type: 'sequence',
        elements: ['6', '2', '9', '1']
      },
      options: ['8 252', '8 352', '8 362', '8 452'],
      answer: '8 352',
      keywords: ['helyi érték', 'számképzés', 'kivonás'],
      solution: `Rendezzük a számjegyeket csökkenő és növekvő sorrendbe:

- Legnagyobb négyjegyű szám: **9 621**.
- Legkisebb négyjegyű szám: **1 269**.

Vonjuk ki őket egymásból:
9 621 − 1 269 = **8 352**.

*Ellenőrzés összeadással: 1 269 + 8 352 = 9 621.*`
    },
    6: {
      contentSub: '1.1.3',
      thinkingSub: '2.3',
      title: 'Legnagyobb szám',
      difficulty: 4,
      scenario: 'A matek versenyen a **3, 5, 0, 7** számjegyek mindegyikét **pontosan egyszer** használva kell a **legnagyobb négyjegyű** számot felírni.',
      question: 'Mennyi ez a legnagyobb szám?',
      visual: {
        type: 'sequence',
        elements: ['3', '5', '0', '7']
      },
      options: ['7 530', '7 503', '7 350', '5 730'],
      answer: '7 530',
      keywords: ['helyi érték', 'rendezés'],
      solution: `**Legnagyobb szám szabálya:**

A legnagyobb számot úgy kapjuk, hogy a számjegyeket **csökkenő sorrendbe** rendezzük:

$$7, 5, 3, 0 \\;\\Longrightarrow\\; \\mathbf{7530}.$$

A 0 az egyeseknél van, így nem „pazaroljuk" magasabb helyre.`
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Villamosok közös indulása',
      difficulty: 4,
      scenario: 'Egy végállomásról a **4-es villamos 8 percenként**, a **6-os villamos 12 percenként**, a **14-es villamos 15 percenként** indul. Reggel **07:10**-kor mindhárom villamos egyszerre indult el.',
      question: 'Mikor indul el ismét **mindhárom** villamos egyszerre?',
      visual: {
        type: 'table',
        caption: 'Villamosok követési ideje',
        headers: ['Járat', 'Indulási gyakoriság', 'Első közös indulás'],
        rows: [
          ['4-es', '8 perc', '07:10'],
          ['6-os', '12 perc', '07:10'],
          ['14-es', '15 perc', '07:10']
        ]
      },
      options: ['07:34', '07:45', '08:10', '09:10'],
      answer: '09:10',
      keywords: ['legkisebb közös többszörös', 'lkkt', 'időszámítás'],
      solution: `A következő közös indulásig a három követési idő **legkisebb közös többszöröse** telik el:
$8 = 2^3$, $12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$.
$\\text{lkkt}(8; 12; 15) = 2^3 \\cdot 3 \\cdot 5 = 120\\text{ perc} = 2\\text{ óra}$.

$07{:}10 + 2\\text{ óra} = \\mathbf{09{:}10}$.

*A 07:34 csak a 4-es és a 6-os (24 perc), a 08:10 csak a 6-os és a 14-es (60 perc) közös indulása, a 07:45 pedig a három idő téves összege (35 perc).*`
    }
  }
};
