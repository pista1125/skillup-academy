export default {
  id: 'M-T-03',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Vásárlás a pékségben',
      difficulty: 2,
      scenario: 'Máté reggelit vett a pékségben. A táblázat mutatja, mennyibe kerültek az ételek.',
      question: 'Mennyit fizetett Máté **összesen**?',
      visual: {
        type: 'table',
        caption: 'Pékségi vásárlás',
        headers: ['Termék', 'Ár'],
        rows: [
          ['Kakaós csiga', '320 Ft'],
          ['Kifli (2 db)', '160 Ft'],
          ['Almalé', '290 Ft']
        ]
      },
      options: ['670 Ft', '750 Ft', '770 Ft', '810 Ft'],
      answer: '770 Ft',
      keywords: ['összeadás', 'vásárlás', 'forint'],
      solution: `Adjuk össze a három árat:

- 320 + 160 = **480 Ft**
- 480 + 290 = **770 Ft**

Máté összesen **770 Ft**-ot fizetett.`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Vásárlás a boltban',
      difficulty: 2,
      scenario: 'Péter bevásárolt a boltban. A vásárlásáról a következő blokkot kapta.',
      question: 'Mennyit fizetett összesen Péter?',
      visual: {
        type: 'table',
        caption: 'Vásárlási blokk',
        headers: ['Termék', 'Mennyiség', 'Egységár', 'Összesen'],
        rows: [
          ['Tej', '2 doboz', '399 Ft', '798 Ft'],
          ['Kenyér', '1 db', '520 Ft', '520 Ft'],
          ['Vaj', '3 db', '650 Ft', '1950 Ft'],
          ['Alma', '1 kg', '732 Ft', '732 Ft']
        ]
      },
      options: ['3 800 Ft', '3 900 Ft', '4 000 Ft', '4 100 Ft'],
      answer: '4 000 Ft',
      keywords: ['műveletsor', 'összeadás'],
      solution: `**A részösszegek összeadása:**

$$798 + 520 + 1950 + 732 = 4000\\ \\text{Ft}$$

Részlépések: $798+520=1318$, majd $1318+1950=3268$, végül $3268+732=4000$.

**A helyes válasz: 4 000 Ft.**`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Kerti tó halai — műveletsor',
      difficulty: 2,
      scenario: 'Balázs kerti tavat tervez. A szaküzletben egy táblázat alapján összeírta, melyik halfajból hány darabot szeretne, és fajtánként legalább hány liter víz szükséges 1 halnak.',
      question: 'Melyik műveletsorral számítható ki, hogy legalább hány literes kerti tóra van szüksége Balázsnak?',
      visual: {
        type: 'table',
        caption: 'Tervezett halállomány és vízigény',
        headers: ['Halfaj', 'Vízigény (L/db)', 'Darabszám (db)'],
        rows: [
          ['Aranyhal', '15', '4'],
          ['Koi ponty', '40', '2'],
          ['Kárász', '12', '5'],
          ['Szivárványos ökle', '6', '6']
        ]
      },
      options: [
        '15 · 4 + 40 · 2 + 12 · 5 + 6 · 6',
        '(15 + 40 + 12 + 6) · (4 + 2 + 5 + 6)',
        '15 + 40 + 12 + 6',
        '15 · 4 · 40 · 2 · 12 · 5 · 6 · 6'
      ],
      answer: '15 · 4 + 40 · 2 + 12 · 5 + 6 · 6',
      keywords: ['műveletsor', 'táblázat', 'szorzás és összeadás'],
      solution: `Minden halfajnál megszorozzuk az 1 halra jutó vízigényt a darabszámmal, majd az így kapott mennyiségeket összeadjuk:

$15 \\cdot 4 + 40 \\cdot 2 + 12 \\cdot 5 + 6 \\cdot 6$

*(Az összegeket szorzó kifejezés minden halat minden faj vízigényével megszorozna.)*`
    }
  }
};
