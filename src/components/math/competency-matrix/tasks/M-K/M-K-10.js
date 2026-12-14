export default {
  id: 'M-K-10',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '3.6',
      title: 'A titkos négyjegyű kód',
      difficulty: 7,
      scenario: 'Egy kincsesláda négyjegyű kódját a **2, 5, 7 és 9** számjegyekből rakták ki úgy, hogy mindegyiket egyszer használták fel. A kód **páros** szám, és az **ezresek** helyén álló számjegy **kisebb 6-nál**. A kód a feltételeknek megfelelő **legnagyobb** szám.',
      question: 'Mi a kincsesláda kódja?',
      visual: {
        type: 'sequence',
        elements: ['?', '?', '?', '?']
      },
      options: ['5 792', '5 972', '7 952', '9 752'],
      answer: '5 972',
      keywords: ['helyi érték', 'számjegyek', 'logika'],
      solution: `Nézzük sorban a feltételeket!
1. A szám **páros**, ezért az egyesek helyén csak a **2** állhat: _ _ _ 2.
2. Az **ezresek** helyén 6-nál kisebb számjegy áll: a maradék 5, 7, 9 közül csak az **5** lehet ez: 5 _ _ 2.
3. A **legnagyobb** számot keressük, ezért a maradék 9-et a százasok, a 7-et a tízesek helyére tesszük: **5 972**.

*Vigyázz: az 5 792 a legkisebb ilyen szám, a 7 952 és a 9 752 pedig megsérti az ezresekre vonatkozó feltételt!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Kirándulás — 4 fő költsége',
      difficulty: 6,
      scenario: '4 fős csapat kirándul. Egy főre: busz 2800 Ft, vonat 3600 Ft, múzeum 1800 Ft, uzsonna 1200 Ft.',
      question: 'Mennyi a **teljes** és **egy főre eső** költség?',
      visual: {
        type: 'table',
        caption: 'Költségek',
        headers: ['Tétel', '1 fő', 'Összesen'],
        rows: [
          ['Busz', '2800 Ft', '11 200 Ft'],
          ['Vonat', '3600 Ft', '14 400 Ft'],
          ['Múzeum', '1800 Ft', '7200 Ft'],
          ['Uzsonna', '1200 Ft', '4800 Ft']
        ]
      },
      options: [
        '37 600 Ft, egy fő: 9400 Ft',
        '37 700 Ft, egy fő: 9500 Ft',
        '37 500 Ft, egy fő: 9300 Ft',
        '75 200 Ft, egy fő: 18 800 Ft'
      ],
      answer: '37 600 Ft, egy fő: 9400 Ft',
      keywords: ['műveletsor', 'szöveges feladat'],
      solution: 'Összesen: **37 600 Ft**. Egy főre: $37600 / 4 = $ **9400 Ft**.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '3.5',
      title: 'Mobil díjcsomagok éves összehasonlítása',
      difficulty: 6,
      scenario: 'Peti havonta átlagosan **145 percet** telefonál és **6,4 GB** mobilinternetet használ. A táblázat három havi díjcsomag feltételeit mutatja. A benne foglalt adatkeret túllépésekor **minden megkezdett GB** után kell fizetni a túlhasználati díjat.',
      question: 'Mennyivel olcsóbb Petinek a legkedvezőbb díjcsomag a legdrágábbnál egy teljes év (12 hónap) alatt?',
      visual: {
        type: 'table',
        caption: 'Havi mobil díjcsomagok',
        headers: ['Csomag', 'Alapdíj', 'Ingyen perc (utána)', 'Adatkeret (utána)'],
        rows: [
          ['Alap', '2 900 Ft', '50 perc (28 Ft/perc)', '3 GB (400 Ft/GB)'],
          ['Plusz', '4 600 Ft', '120 perc (20 Ft/perc)', '6 GB (350 Ft/GB)'],
          ['Maxi', '6 500 Ft', 'korlátlan', '10 GB']
        ]
      },
      options: ['1 710 Ft', '12 600 Ft', '19 920 Ft', '20 520 Ft'],
      answer: '20 520 Ft',
      keywords: ['díjcsomag', 'felfelé kerekítés', 'költségösszehasonlítás'],
      solution: `A $6{,}4$ GB a „minden megkezdett GB” szabály miatt **7 GB**-nak számít a túlhasználatnál.

Számoljuk ki a havi költségeket:
- **Alap:** $2900 + (145 - 50) \\cdot 28 + (7 - 3) \\cdot 400 = 2900 + 2660 + 1600 = 7160$ Ft/hó.
- **Plusz:** $4600 + (145 - 120) \\cdot 20 + (7 - 6) \\cdot 350 = 4600 + 500 + 350 = 5450$ Ft/hó.
- **Maxi:** $6500$ Ft/hó.

A legkedvezőbb a **Plusz** ($5450$ Ft), a legdrágább az **Alap** ($7160$ Ft).
Havi különbség: $7160 - 5450 = 1710$ Ft.
Éves különbség: $1710 \\cdot 12 = \\mathbf{20\\,520 \\text{ Ft.}}$

*A 12 600 Ft a Maxi és a Plusz különbsége (sokan az alapdíj miatt a Maxit hiszik legdrágábbnak); az 1 710 Ft csak egy hónapra szól; a 19 920 Ft pedig lefelé kerekített 6 GB-tal számol.*`
    }
  }
};
