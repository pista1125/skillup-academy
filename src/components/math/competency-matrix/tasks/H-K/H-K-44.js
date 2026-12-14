export default {
  id: 'H-K-44',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.6',
      title: 'Állatkerti jegyek a családnak',
      difficulty: 7,
      scenario: 'Az állatkertben **2 felnőtt** és **3 gyerek** jegy együtt **8 000 Ft**. Egy felnőtt jegy **500 Ft-tal drágább**, mint egy gyerekjegy.',
      question: 'Mennyibe kerül **1 gyerekjegy**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Összesen',
            formula: '2 felnőtt + 3 gyerek = 8 000 Ft'
          },
          {
            label: 'Árkülönbség',
            formula: '1 felnőtt = 1 gyerek + 500 Ft'
          }
        ]
      },
      options: ['1 200 Ft', '1 400 Ft', '1 600 Ft', '1 900 Ft'],
      answer: '1 400 Ft',
      keywords: ['nyitott mondat', 'egyenlő részek', 'árkülönbség'],
      solution: `A 2 felnőtt jegy miatt összesen 2 · 500 = **1 000 Ft-tal** fizetnek többet, mintha mind az 5 jegy gyerekjegy lenne.

1. Vonjuk le ezt a többletet: 8 000 − 1 000 = **7 000 Ft** (ennyibe kerülne 5 gyerekjegy).
2. Osszuk el 5 egyenlő részre: 7 000 : 5 = **1 400 Ft** egy gyerekjegy.

Ellenőrzés: 3 gyerek = 3 · 1 400 = 4 200 Ft, 2 felnőtt = 2 · 1 900 = 3 800 Ft, együtt 4 200 + 3 800 = 8 000 Ft.

*Vigyázz: az 1 900 Ft a felnőtt jegy ára, és 2 felnőtt miatt kétszer 500 Ft-ot kell levonni, nem csak egyszer!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Mozijegy — diák és felnőtt',
      difficulty: 6,
      scenario: 'Egy moziban **3 felnőtt** és **5 diák** jegy **10 600 Ft**. Egy felnőtt jegy **600 Ft-tal** drágább, mint egy diák.',
      question: 'Mennyibe kerül egy **diákjegy**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '3F + 5D',
            formula: '= 10 600',
            result: ''
          },
          {
            label: 'F',
            formula: '= D + 600',
            result: ''
          }
        ]
      },
      options: ['1000 Ft', '1050 Ft', '1100 Ft', '1200 Ft'],
      answer: '1100 Ft',
      keywords: ['egyenlet', 'rendszer'],
      solution: '$3(D+600) + 5D = 10\\,600$ → $8D = 8800$ → $D = \\mathbf{1100}$ Ft.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Színházlátogatás — hány felnőtt kísérő?',
      difficulty: 5,
      scenario: 'Egy iskolai színházlátogatásra összesen **32 fő** (diákok és kísérő felnőttek) ment együtt. A diákjegy **2 400 Ft**, a felnőttjegy **3 900 Ft**, és összesen **87 300 Ft-ot** fizettek a jegyekért.',
      question: 'Hány felnőtt kísérő volt a csoportban?',
      visual: {
        type: 'table',
        caption: 'Színházjegy-adatok',
        headers: ['Jegytípus', 'Egységár', 'Darabszám'],
        rows: [
          ['Diákjegy', '2 400 Ft', '32 − x'],
          ['Felnőttjegy', '3 900 Ft', 'x'],
          ['Összesen', '87 300 Ft', '32 fő']
        ]
      },
      options: ['6 felnőtt', '7 felnőtt', '8 felnőtt', '25 felnőtt'],
      answer: '7 felnőtt',
      keywords: ['egyenlet', 'szöveges feladat', 'kétismeretlenes'],
      solution: `Legyen a felnőtt kísérők száma $x$, ekkor a diákok száma $32 - x$.

**Egyenlet a teljes összegre:**
$$3900x + 2400(32 - x) = 87\\,300$$
$$3900x + 76\\,800 - 2400x = 87\\,300$$
$$1500x = 10\\,500 \\implies x = \\mathbf{7}.$$

Ellenőrzés: $7 \\cdot 3900 + 25 \\cdot 2400 = 27\\,300 + 60\\,000 = 87\\,300$ Ft.

*A 25 felnőtt csapda: 25 a diákok száma, nem a felnőtteké!*`
    }
  }
};
