export default {
  id: 'S-K-13',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '3.1',
      title: 'Futóverseny sorrendje',
      difficulty: 5,
      scenario: 'Négy barát (Ádám, Bori, Csaba, Dóra) futóversenyen indult, holtverseny nem volt. Bori gyorsabb volt Ádámnál, de lassabb Dóránál. Csaba nem lett utolsó, Ádám előtt ért célba, de Bori mögött.',
      question: 'Ki ért célba **harmadiknak**?',
      options: ['Ádám', 'Bori', 'Csaba', 'Dóra'],
      answer: 'Csaba',
      keywords: ['logikai sorrend', 'kizárás', 'állítások'],
      solution: `Rakjuk sorba a futókat a leggyorsabbtól a leglassabbig!

1. Bori gyorsabb Ádámnál, de lassabb Dóránál → **Dóra, Bori, Ádám** (ez a három sorrendje).
2. Csaba Bori mögött, de Ádám előtt ért célba → Csaba pontosan **Bori és Ádám közé** kerül.

A teljes sorrend:
1. Dóra, 2. Bori, **3. Csaba**, 4. Ádám.

Tehát **Csaba** ért célba harmadiknak.

*Vigyázz: a „gyorsabb” elöl van a sorrendben (kisebb sorszám), a „lassabb” hátul!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Logikai állítások — kombinált',
      difficulty: 6,
      scenario: `A 6.a osztály 25 tanulójáról tudjuk:

- **12** fiú, **13** lány.
- **15** tanuló zenél (összesen), **8** táncol.
- **4** tanuló **zenél ÉS táncol**.`,
      question: 'Melyik állítás biztosan **IGAZ**?',
      options: [
        'Mindegyik lány zenél.',
        'A zenélők között van fiú és lány is.',
        'Legalább 6 tanuló nem zenél és nem táncol.',
        'A táncolók többsége fiú.'
      ],
      answer: 'Legalább 6 tanuló nem zenél és nem táncol.',
      keywords: ['logika', 'halmaz', 'igaz-hamis'],
      solution: `**Zenél vagy táncol:** $15 + 8 - 4 = 19$.

**Egyiket sem:** $25 - 19 = \\mathbf{6}$ — ez pontosan 6, tehát „legalább 6" **IGAZ**.

A többi nem dönthető el a megadott adatokból, vagy közvetlen cáfolható.

**A helyes válasz: „Legalább 6 tanuló nem zenél és nem táncol."**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ki hagyta nyitva az ablakot?',
      difficulty: 7,
      scenario: `Négy diák (Anna, Bence, Csaba, Dóra) közül **pontosan egy** hagyta nyitva szünetben a tanterem ablakát. Megkérdezték őket, és tudjuk, hogy **pontosan egy** diák mondott igazat, a másik három hazudott:

- **Anna:** „Bence hagyta nyitva.”
- **Bence:** „Dóra hagyta nyitva.”
- **Csaba:** „Én nem hagytam nyitva.”
- **Dóra:** „Bence hazudik.”`,
      question: 'Ki hagyta nyitva az ablakot?',
      options: ['Anna', 'Bence', 'Csaba', 'Dóra'],
      answer: 'Csaba',
      keywords: ['logika', 'igazmondók és hazudósok', 'esetvizsgálat'],
      solution: `Figyeljük meg, hogy **Bence** és **Dóra** állítása egymás ellentettje („Dóra volt” vs. „Bence hazudik”), ezért közülük **pontosan egy** mond igazat!

Mivel összesen csak **egy** igazmondó van a négy diák között, **Anna** és **Csaba** biztosan hazudik:
- Csaba állítása („Én nem hagytam nyitva”) hamis → tehát **Csaba hagyta nyitva az ablakot**!

*Ellenőrzés Csaba esetén:*
- Anna („Bence volt”): hamis
- Bence („Dóra volt”): hamis
- Csaba („Nem én voltam”): hamis
- Dóra („Bence hazudik”): **igaz** (pontosan 1 igaz állítás — stimmel!).`
    }
  }
};
