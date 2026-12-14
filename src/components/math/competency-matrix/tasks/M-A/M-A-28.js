export default {
  id: 'M-A-28',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Belépőjegyek az állatkertbe',
      difficulty: 4,
      scenario: 'Az állatkertben a felnőttjegy **2400 Ft**, a gyerekjegy **1300 Ft**. Egy család **2 felnőtt** és **3 gyerek** jegyet vesz, és egy **10 000 Ft**-os bankjeggyel fizet.',
      question: 'Mennyi visszajárót kap a család?',
      visual: {
        type: 'table',
        caption: 'Állatkerti belépőárak',
        headers: ['Jegytípus', 'Ár'],
        rows: [
          ['Felnőttjegy', '2400 Ft'],
          ['Gyerekjegy', '1300 Ft']
        ]
      },
      options: ['1300 Ft', '1700 Ft', '2300 Ft', '8700 Ft'],
      answer: '1300 Ft',
      keywords: ['vásárlás', 'visszajáró', 'műveletsor'],
      solution: `Számoljuk ki először a jegyek árát külön-külön:

- 2 felnőttjegy: 2 · 2400 = **4800 Ft**
- 3 gyerekjegy: 3 · 1300 = **3900 Ft**
- összesen: 4800 + 3900 = **8700 Ft**

A visszajáró: 10 000 − 8700 = **1300 Ft**.

*Vigyázz: a 8700 Ft a jegyek ára, a kérdés viszont a visszajárót kérdezi!*`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Állatkert — belépőjegy',
      difficulty: 4,
      scenario: 'Az állatkertben a **felnőtt jegy 3500 Ft**, a **gyerekjegy 2100 Ft**. Egy család **2 felnőttel és 3 gyerekkel** érkezik.',
      question: 'Mennyi a **család összköltsége**?',
      visual: {
        type: 'table',
        caption: 'Jegyárak',
        headers: ['Fő', 'Ár/fő', 'Összesen'],
        rows: [
          ['2 felnőtt', '3500 Ft', '7000 Ft'],
          ['3 gyerek', '2100 Ft', '6300 Ft']
        ]
      },
      options: ['12 300 Ft', '13 300 Ft', '14 300 Ft', '15 300 Ft'],
      answer: '13 300 Ft',
      keywords: ['szorzás', 'összeg', 'állatkert'],
      solution: '$2 \\cdot 3500 + 3 \\cdot 2100 = 7000 + 6300 = \\mathbf{13\\,300}$ Ft.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '2.3',
      title: 'Csoportos múzeumi belépő és kedvezmény',
      difficulty: 4,
      scenario: 'Egy 8. osztály (**24 diák** és **3 felnőtt kísérő**) természettudományi múzeumba megy. A jegyárakat és a tárlatvezetés díját a táblázat tartalmazza. Mivel legalább 20 diák érkezik, a **belépőjegyek teljes árából 15% kedvezményt** kapnak (a tárlatvezetés díjából nem jár kedvezmény).',
      question: 'Mennyit kell összesen fizetnie a csoportnak?',
      visual: {
        type: 'table',
        caption: 'Múzeumi díjszabás',
        headers: ['Tétel', 'Ár', 'Megjegyzés'],
        rows: [
          ['Diákjegy', '1 800 Ft/fő', '15% csoportkedvezmény'],
          ['Felnőttjegy', '3 200 Ft/fő', '15% csoportkedvezmény'],
          ['Tárlatvezetés', '9 600 Ft/csoport', 'nincs kedvezmény']
        ]
      },
      options: ['53 040 Ft', '54 480 Ft', '55 920 Ft', '62 400 Ft'],
      answer: '54 480 Ft',
      keywords: ['műveletsor', 'százalékérték', 'kedvezmény', 'árlista'],
      solution: `**Belépőjegyek alapára:**
$$24 \\cdot 1800 + 3 \\cdot 3200 = 43\\,200 + 9600 = 52\\,800\\text{ Ft}$$

**15% kedvezmény után (85%):**
$$52\\,800 \\cdot 0{,}85 = 44\\,880\\text{ Ft}$$

**Tárlatvezetéssel együtt:**
$$44\\,880 + 9600 = \\mathbf{54\\,480}\\text{ Ft}$$

*Az 53 040 Ft akkor jön ki, ha tévesen a tárlatvezetés díjából is levonjuk a 15%-ot; az 55 920 Ft pedig, ha csak a diákjegyekre számolunk kedvezményt.*`
    }
  }
};
