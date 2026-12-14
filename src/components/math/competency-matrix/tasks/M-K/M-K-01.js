export default {
  id: 'M-K-01',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Állatkerti belépők és uzsonna',
      difficulty: 5,
      scenario: 'A Kovács család (**2 felnőtt** és **2 gyerek**) az állatkertbe megy. A családi jegy 2 felnőttre és 2 gyerekre érvényes. Mind a négyen kérnek egy-egy uzsonnacsomagot is.',
      question: 'Mennyit fizetnek **összesen**, ha az **olcsóbb** jegymegoldást választják?',
      visual: {
        type: 'table',
        caption: 'Állatkerti árak',
        headers: ['Tétel', 'Ár'],
        rows: [
          ['Felnőtt jegy', '1 600 Ft'],
          ['Gyerekjegy', '950 Ft'],
          ['Családi jegy (2 felnőtt + 2 gyerek)', '4 300 Ft'],
          ['Uzsonnacsomag (1 főre)', '850 Ft']
        ]
      },
      options: ['6 900 Ft', '7 700 Ft', '8 500 Ft', '9 100 Ft'],
      answer: '7 700 Ft',
      keywords: ['költségvetés', 'összehasonlítás', 'többlépéses'],
      solution: `Először hasonlítsuk össze a jegyek árát!
- Külön jegyekkel: 2 · 1 600 + 2 · 950 = 3 200 + 1 900 = **5 100 Ft**.
- Családi jeggyel: **4 300 Ft** — ez olcsóbb!

A 4 uzsonnacsomag ára: 4 · 850 = **3 400 Ft**.

Összesen fizetnek: 4 300 + 3 400 = **7 700 Ft**.

*Vigyázz: a 8 500 Ft akkor jön ki, ha a drágább külön jegyekkel számolsz (5 100 + 3 400)!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Családi kirándulás',
      difficulty: 6,
      scenario: 'Egy 4 fős család kirándulni megy. A kirándulás költségei:',
      question: 'Mennyit költött a család összesen? Mennyibe került egy főre a kirándulás?',
      visual: {
        type: 'table',
        caption: 'Kirándulás költségei',
        headers: ['Tétel', 'Egység', 'Ár / db', 'Összeg'],
        rows: [
          ['Vonatjegy oda-vissza (felnőtt)', '2 db', '4 200 Ft', '?'],
          ['Vonatjegy oda-vissza (gyerek)', '2 db', '2 100 Ft', '?'],
          ['Múzeumbelépő', '4 db', '1 500 Ft', '?'],
          ['Ebéd', '4 adag', '2 800 Ft', '?'],
          ['Fagyi', '4 db', '450 Ft', '?']
        ]
      },
      answer: {
        total: 32400,
        perPerson: 8100
      },
      keywords: ['műveletsor', 'szöveges feladat', 'osztás'],
      solution: `**Részösszegek:**

- Felnőtt vonat: $2 \\cdot 4200 = 8400$ Ft
- Gyerek vonat: $2 \\cdot 2100 = 4200$ Ft
- Múzeum: $4 \\cdot 1500 = 6000$ Ft
- Ebéd: $4 \\cdot 2800 = 11\\,200$ Ft
- Fagyi: $4 \\cdot 450 = 1800$ Ft

**Összesen:** $8400 + 4200 + 6000 + 11\\,200 + 1800 = \\mathbf{32\\,400}$ Ft

**Egy főre:** $32\\,400 \\div 4 = \\mathbf{8\\,100}$ Ft`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Osztálykirándulás — jegykombináció',
      difficulty: 5,
      scenario: 'Egy **28 fős** 8. osztály **3 kísérőtanárral** látogat el egy természettudományi kiállításra. A jegyárakat a táblázat mutatja. Ha külön jegyeket vesznek, legalább 20 diákjegy vásárlásakor a diákjegyek árából **10% kedvezményt** adnak (a felnőttjegyekre és a csoportos jegyekre ez nem vonatkozik). A 10 fős csoportos jegy életkortól függetlenül használható.',
      question: 'Mennyit fizet az osztály összesen a legolcsóbb jegykombináció választásával?',
      visual: {
        type: 'table',
        caption: 'Kiállítási jegyárak',
        headers: ['Jegytípus', 'Tartalom', 'Ár'],
        rows: [
          ['Diákjegy', '1 diák', '1 800 Ft'],
          ['Felnőttjegy', '1 felnőtt', '3 200 Ft'],
          ['Kis csoportos', '5 diák + 1 felnőtt', '10 200 Ft'],
          ['Nagy csoportos', '10 fő (kortól függetlenül)', '16 500 Ft']
        ]
      },
      options: ['51 300 Ft', '52 500 Ft', '52 700 Ft', '54 960 Ft'],
      answer: '51 300 Ft',
      keywords: ['költségszámítás', 'optimalizálás', 'százalékszámítás'],
      solution: `Összesen $28 + 3 = 31$ fő megy a kiállításra. Hasonlítsuk össze a fő lehetőségeket:

1. **Külön jegyek (10% diákkedvezménnyel):**
   $28 \\cdot 1800 \\cdot 0{,}9 + 3 \\cdot 3200 = 45\\,360 + 9600 = 54\\,960$ Ft.
2. **3 kis csoportos (15 diák + 3 felnőtt) + 1 nagy csoportos (10 diák) + 3 diákjegy:**
   $3 \\cdot 10\\,200 + 16\\,500 + 3 \\cdot 1800 = 30\\,600 + 16\\,500 + 5400 = 52\\,500$ Ft.
3. **3 nagy csoportos (30 fő: 27 diák + 3 felnőtt) + 1 diákjegy:**
   $3 \\cdot 16\\,500 + 1800 = 49\\,500 + 1800 = \\mathbf{51\\,300}$ Ft.

*Az 52 700 Ft akkor jönne ki, ha a 31. főre felnőttjegyet vennénk ($49\\,500 + 3200$), pedig a tanárokat érdemes a kortól független csoportos jegybe számítani.*`
    }
  }
};
