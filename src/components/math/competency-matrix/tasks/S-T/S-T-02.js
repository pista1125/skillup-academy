export default {
  id: 'S-T-02',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Háziállatok az osztályban',
      difficulty: 1,
      scenario: 'A 4.b osztályban összeírták, kinek milyen háziállata van otthon (mindenki egy állatot mondott).',
      question: 'Hány gyereknek van **kutyája vagy macskája** összesen?',
      visual: {
        type: 'table',
        caption: 'Háziállatok a 4.b-ben',
        headers: ['Háziállat', 'Gyerekek száma'],
        rows: [
          ['Kutya', '8 fő'],
          ['Macska', '6 fő'],
          ['Hörcsög', '4 fő'],
          ['Aranyhal', '5 fő']
        ]
      },
      options: ['12 gyereknek', '14 gyereknek', '15 gyereknek', '23 gyereknek'],
      answer: '14 gyereknek',
      keywords: ['táblázat', 'leolvasás', 'összeadás'],
      solution: `A táblázatból leolvassuk:
- Kutya: **8 fő**
- Macska: **6 fő**

Összesen: 8 + 6 = **14 gyereknek** van kutyája vagy macskája.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Gyakorisági táblázat',
      difficulty: 2,
      scenario: 'Egy dobókockát 30-szor feldobtunk, és feljegyeztük a dobott számokat.',
      question: 'Melyik számot dobtuk a **legtöbbször**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Dobások gyakorisága',
        headers: ['Dobott szám', 'Gyakoriság'],
        rows: [
          ['1', 4],
          ['2', 6],
          ['3', 3],
          ['4', 8],
          ['5', 5],
          ['6', 4]
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '4',
      keywords: ['gyakoriság', 'táblázat', 'adatleolvasás'],
      solution: `**Gyakoriságok összehasonlítása:**

A legnagyobb gyakoriság **8**, ami a **4**-es dobáshoz tartozik.

Ellenőrzés — az összes dobás: $4+6+3+8+5+4 = 30$ ✓

**A helyes válasz: 4.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Dolgozatjegyek — relatív gyakoriság',
      difficulty: 2,
      scenario: 'A 8.b osztály matematika témazáró dolgozatának osztályzatait a gyakorisági táblázat foglalja össze.',
      question: 'Mennyi a 4-es osztályzat relatív gyakorisága százalékban kifejezve?',
      visual: {
        type: 'frequencyTable',
        caption: '8.b matematika témazáró',
        headers: ['Osztályzat', 'Gyakoriság (fő)'],
        rows: [
          ['5 (jeles)', 6],
          ['4 (jó)', 8],
          ['3 (közepes)', 7],
          ['2 (elégséges)', 3],
          ['1 (elégtelen)', 1]
        ]
      },
      options: ['8%', '25%', '32%', '40%'],
      answer: '32%',
      keywords: ['relatív gyakoriság', 'gyakorisági táblázat', 'százalék'],
      solution: `Összesen $6 + 8 + 7 + 3 + 1 = 25$ tanuló írt dolgozatot, közülük $8$-an kaptak 4-est.

$$\\text{Relatív gyakoriság} = \\frac{8}{25} = \\frac{32}{100} = 0{,}32 = \\mathbf{32\\%}.$$

*A 8% a puszta darabszám összetévesztése a százalékkal, a 25% pedig a teljes osztálylétszám száma.*`
    }
  }
};
