export default {
  id: 'M-K-11',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Sportnapra vásárolt frissítők',
      difficulty: 5,
      scenario: 'A 4. b osztály sportnapjára a tanító néni **8 000 Ft**-ból vásárol. A táblázat mutatja, mit tett már a kosárba. A maradék pénzből **400 Ft-os** müzliszeleteket vesz.',
      question: 'Legfeljebb hány **müzliszeletet** tud még venni?',
      visual: {
        type: 'table',
        caption: 'Kosár tartalma',
        headers: ['Termék', 'Egységár', 'Mennyiség'],
        rows: [
          ['Ásványvíz (csomag)', '950 Ft', '3 csomag'],
          ['Alma (kg)', '650 Ft', '4 kg'],
          ['Pohár (csomag)', '550 Ft', '2 csomag']
        ]
      },
      options: ['2 db', '3 db', '4 db', '5 db'],
      answer: '3 db',
      keywords: ['költség', 'maradék', 'vásárlás'],
      solution: `Számoljuk ki a kosárban lévő dolgok árát:
- Ásványvíz: 3 · 950 = **2 850 Ft**
- Alma: 4 · 650 = **2 600 Ft**
- Pohár: 2 · 550 = **1 100 Ft**
- Összesen eddig: 2 850 + 2 600 + 1 100 = **6 550 Ft**.

Maradék pénz: 8 000 − 6 550 = **1 450 Ft**.

Hány 400 Ft-os müzliszelet telik ebből? 3 · 400 = 1 200 Ft (belefér), 4 · 400 = 1 600 Ft (túl sok). Tehát legfeljebb **3 db** müzliszeletet tud venni.

*Vigyázz: itt nem szabad felfelé kerekíteni, mert 4 darabra nincs elég pénze!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Kirándulás — 3 fő költsége',
      difficulty: 6,
      scenario: '3 fős csapat kirándul. Egy főre: busz 1500 Ft, vonat 2200 Ft, múzeum 1000 Ft, uzsonna 890 Ft.',
      question: 'Mennyi a **teljes** és **egy főre eső** költség?',
      visual: {
        type: 'table',
        caption: 'Költségek',
        headers: ['Tétel', '1 fő', 'Összesen'],
        rows: [
          ['Busz', '1500 Ft', '4500 Ft'],
          ['Vonat', '2200 Ft', '6600 Ft'],
          ['Múzeum', '1000 Ft', '3000 Ft'],
          ['Uzsonna', '890 Ft', '2670 Ft']
        ]
      },
      options: [
        '16 770 Ft, egy fő: 5590 Ft',
        '16 870 Ft, egy fő: 5690 Ft',
        '16 670 Ft, egy fő: 5490 Ft',
        '33 540 Ft, egy fő: 11 180 Ft'
      ],
      answer: '16 770 Ft, egy fő: 5590 Ft',
      keywords: ['műveletsor', 'szöveges feladat'],
      solution: 'Összesen: **16 770 Ft**. Egy főre: $16770 / 3 = $ **5590 Ft**.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '3.6',
      title: 'Röplabda-bajnokság — biztos továbbjutás',
      difficulty: 7,
      scenario: 'Egy 6 csapatos iskolai bajnokságban győzelemért **3 pont**, döntetlenért **1 pont**, vereségért **0 pont** jár. A döntőbe az **első két** csapat jut. A bajnokságból még **4 forduló** van hátra, a jelenlegi állást a táblázat mutatja. Pontegyenlőség esetén a Baglyok állnak jobban a Sasoknál.',
      question: 'Legalább hány mérkőzést kell **megnyerniük** a Sasoknak a hátralévő 4 fordulóban ahhoz, hogy (ha a többi meccsükön döntetlent is elérhetnek) a többi csapat eredményétől függetlenül biztosan bejussanak az első kettőbe?',
      visual: {
        type: 'table',
        caption: 'Bajnoki tabella (4 fordulóval a vége előtt)',
        headers: ['Helyezés', 'Csapat', 'Pontszám'],
        rows: [
          ['1.', 'Sasok', '19'],
          ['2.', 'Sólymok', '16'],
          ['3.', 'Baglyok', '14'],
          ['4.', 'Fecskék', '11'],
          ['5.', 'Veréb SE', '7'],
          ['6.', 'Sirályok', '5']
        ]
      },
      options: ['1 mérkőzést', '2 mérkőzést', '3 mérkőzést', '4 mérkőzést'],
      answer: '2 mérkőzést',
      keywords: ['esetvizsgálat', 'pontrendszer', 'legrosszabb eset'],
      solution: `Mivel az **első két** hely jut tovább, a Sasoknak elég a jelenlegi 3. helyezett (Baglyok) lehetséges maximális pontszámát szigorúan megelőzniük (mert pontegyenlőségnél a Baglyok jobbak).

- A Baglyok 4 meccsből legfeljebb $14 + 4 \\cdot 3 = 26$ pontot szerezhetnek. (A Fecskék max. $11 + 12 = 23$ pontot.)
- A Sasoknak tehát legalább **27 pontra** van szükségük, amihez a 19 pontjuk mellé még $27 - 19 = \\mathbf{8 \\text{ pont}}$ kell 4 mérkőzésből.

Vizsgáljuk a győzelmek számát (ha a többi meccs döntetlen):
- **1 győzelem** + 3 döntetlen $= 3 + 3 = 6 < 8$ pont (nem elég).
- **2 győzelem** + 2 döntetlen $= 6 + 2 = 8 \\ge 8$ pont (elég!).

Tehát legalább **2 mérkőzést** kell megnyerniük.

*A 3 mérkőzés választása akkor fordul elő, ha elfelejtjük, hogy a nem megnyert meccseken döntetlennel 1-1 pont még szerezhető ($3 \\cdot 2 = 6 < 8$).*`
    }
  }
};
