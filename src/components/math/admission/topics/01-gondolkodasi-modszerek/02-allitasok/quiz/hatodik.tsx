import type { PracticeQuizSet } from '../../../../types';
import { NumberChips, ShapeSet, SpeechBubbles, StatementCards } from '../figures';

/**
 * 1.2 Állítások, a logika nyelve – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Állítás / nem állítás, igazságérték, tagadás (nem ellentét!), megengedő „vagy”, „minden / van olyan / egyik sem”,
 * ellenpélda, „egy példa nem bizonyít”, a „minden” és a „van olyan” tagadása.
 * Nincs: „és”/„vagy” tagadása, „legalább/legfeljebb” tagadási szabálya, „ha…, akkor…” (8. osztályos szint).
 */
export const allitasokQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'all6-e-1',
      question: `Melyik mondat **állítás**?`,
      options: ['Hány oldala van egy hatszögnek?', 'Számold ki a kerületet!', 'A 21 prímszám.', 'A matek a legjobb tantárgy.'],
      correctAnswer: 2,
      explanation: `„A 21 prímszám.” állítás, igazságértéke **hamis** ($21 = 3 \\cdot 7$). A hamis állítás is állítás! A kérdés, a felszólítás és a vélemény nem állítás.`,
      questionTypeBadge: 'Állítás-e?',
    },
    {
      id: 'all6-e-2',
      question: `Melyik kártyán van **hamis** állítás?`,
      options: ['A 36 osztható 4-gyel.', 'A 19 prímszám.', 'Minden négyzet téglalap.', 'A 2,05 nagyobb, mint a 2,5.'],
      correctAnswer: 3,
      explanation: `$2{,}05 < 2{,}50$, tehát az utolsó állítás hamis. A többi igaz: $36 = 9 \\cdot 4$, a 19 prím, és a négyzet is téglalap (minden szöge derékszög).`,
      questionTypeBadge: 'Igazságérték',
      figure: (
        <StatementCards
          items={[
            { text: 'A 36 osztható 4-gyel.', tag: '?' },
            { text: 'A 19 prímszám.', tag: '?' },
            { text: 'Minden négyzet téglalap.', tag: '?' },
            { text: 'A 2,05 nagyobb, mint a 2,5.', tag: '?' },
          ]}
        />
      ),
    },
    {
      id: 'all6-e-3',
      question: `Mi a **tagadása**: „A szám nagyobb 8-nál.”?`,
      options: ['A szám kisebb 8-nál.', 'A szám legfeljebb 8.', 'A szám legalább 8.', 'A szám nagyobb 9-nél.'],
      correctAnswer: 1,
      explanation: `Ami nem nagyobb 8-nál, az **8 vagy kisebb**, vagyis legfeljebb 8. A „kisebb 8-nál” kihagyja a 8-at: a 8-ra az állítás és ez a mondat is hamis lenne.`,
      questionTypeBadge: 'Tagadás',
    },
    {
      id: 'all6-e-4',
      question: `Melyik állítás **igaz**?`,
      options: [
        'A 27 páratlan és osztható 9-cel.',
        'A 14 páros és osztható 4-gyel.',
        'A 35 osztható 5-tel és 3-mal.',
        'Az 50 kétjegyű és páratlan.',
      ],
      correctAnswer: 0,
      explanation: `Az „és” akkor igaz, ha **mindkét** rész igaz. A 27 páratlan, és $27 = 3 \\cdot 9$. A többinél az egyik rész hamis: a 14 nem osztható 4-gyel, a 35 nem osztható 3-mal, az 50 páros.`,
      questionTypeBadge: '„És”',
    },
    {
      id: 'all6-e-5',
      question: `Melyik állítás **hamis**?`,
      options: [
        'A 12 páros vagy osztható 3-mal.',
        'A 9 páros vagy osztható 3-mal.',
        'A 25 páros vagy osztható 3-mal.',
        'A 8 páros vagy osztható 3-mal.',
      ],
      correctAnswer: 2,
      explanation: `A „vagy” csak akkor hamis, ha **egyik rész sem** igaz: a 25 se nem páros, se nem osztható 3-mal. A 12-nél mindkét rész igaz, ezért az is **igaz** (a matematikai „vagy” megengedő).`,
      questionTypeBadge: 'Megengedő „vagy”',
    },
    {
      id: 'all6-e-6',
      question: `Melyik szám **ellenpélda** erre: „**Minden** prímszám páratlan.”?`,
      options: ['9', '2', '1', '15'],
      correctAnswer: 1,
      explanation: `A 2 prímszám (két osztója van: 1 és 2), de páros. Ez az ellenpélda. A 9 és a 15 nem prím, az 1 sem prím, ezért ezek nem cáfolják az állítást.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all6-e-7',
      question: `Mi a **tagadása**: „**Minden** 6.b-s tanuló jár délutáni edzésre.”?`,
      options: [
        'Egyik 6.b-s tanuló sem jár edzésre.',
        'Van olyan 6.b-s tanuló, aki jár edzésre.',
        'Minden 6.b-s tanuló kihagyja az edzést.',
        'Van olyan 6.b-s tanuló, aki nem jár edzésre.',
      ],
      correctAnswer: 3,
      explanation: `„Minden” tagadása: „**van olyan**, amelyik **nem**”. Elég egy tanuló, aki nem jár edzésre. Az „egyik sem” túl erős: ha csak egy tanuló hiányzik, az is hamis.`,
      questionTypeBadge: '„Minden” tagadása',
    },
    {
      id: 'all6-e-8',
      question: `Ezek a számok vannak a kártyákon. Melyik állítás **igaz** rájuk?`,
      options: [
        'Minden szám osztható 3-mal.',
        'Egyik szám sem osztható 10-zel.',
        'Van köztük prímszám.',
        'Van olyan szám, amely páros és osztható 7-tel.',
      ],
      correctAnswer: 3,
      explanation: `A 14 páros, és $14 = 2 \\cdot 7$, tehát az utolsó igaz. A többi hamis: a 14 és a 40 nem osztható 3-mal; a 40 osztható 10-zel; prím nincs ($21 = 3 \\cdot 7$, $33 = 3 \\cdot 11$, $57 = 3 \\cdot 19$, $63 = 7 \\cdot 9$).`,
      questionTypeBadge: 'Van olyan',
      figure: <NumberChips numbers={[14, 21, 33, 40, 57, 63]} perRow={6} />,
    },
    {
      id: 'all6-e-9',
      question: `Mi a **tagadása**: „**Egyik** gyümölcs **sem** rothadt a ládában.”?`,
      options: [
        'Van olyan gyümölcs a ládában, amelyik rothadt.',
        'Minden gyümölcs rothadt a ládában.',
        'Van olyan gyümölcs a ládában, amelyik nem rothadt.',
        'Egyik gyümölcs sem friss a ládában.',
      ],
      correctAnswer: 0,
      explanation: `„Egyik sem” tagadása: „**van olyan**”. Ha nem igaz, hogy egy sem rothadt, akkor legalább egy rothadt. A „minden rothadt” túl erős.`,
      questionTypeBadge: '„Egyik sem” tagadása',
    },
    {
      id: 'all6-e-10',
      question: `Hány **hamis** állítás van a kártyákon?`,
      options: ['2', '1', '3', '4'],
      correctAnswer: 0,
      explanation: `Hamis: „Minden páros szám osztható 4-gyel” (ellenpélda: 6) és „Az 1 prímszám” (az 1-nek csak egy osztója van). Igaz: $7 \\cdot 8 = 56$, a négyzet egy ilyen téglalap, és $\\frac{3}{4} = 0{,}75 > 0{,}67 \\approx \\frac{2}{3}$. Tehát **2** hamis.`,
      questionTypeBadge: 'Igazságérték',
      figure: (
        <StatementCards
          items={[
            { text: '7 · 8 = 56', tag: '?' },
            { text: 'Minden páros szám osztható 4-gyel.', tag: '?' },
            { text: 'Van olyan téglalap, amely négyzet.', tag: '?' },
            { text: 'Az 1 prímszám.', tag: '?' },
            { text: 'A 3/4 nagyobb, mint a 2/3.', tag: '?' },
          ]}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'all6-m-1',
      question: `1-től 30-ig hány számra **igaz**: „A szám páros, **vagy** osztható 5-tel.”?`,
      options: ['21', '18', '15', '3'],
      correctAnswer: 1,
      explanation: `Páros: 15 szám. 5-tel osztható: 6 szám (5, 10, …, 30). A 10, 20, 30 mindkettő, ezeket egyszer számoljuk: $15 + 6 - 3 = 18$. A 21 a kétszer számolt közös rész miatt jön ki.`,
      questionTypeBadge: '„Vagy”',
      figure: <NumberChips numbers={Array.from({ length: 30 }, (_, i) => i + 1)} perRow={10} />,
    },
    {
      id: 'all6-m-2',
      question: `Hány olyan **kétjegyű** szám van, amely **páratlan és** osztható 5-tel?`,
      options: ['18', '45', '9', '10'],
      correctAnswer: 2,
      explanation: `Páratlan és 5-tel osztható: az 5-re végződők. Kétjegyűek: 15, 25, …, 95, ez **9** szám. A 18 az összes kétjegyű 5-tel osztható szám (a 0-ra végződőkkel együtt).`,
      questionTypeBadge: '„És”',
    },
    {
      id: 'all6-m-3',
      question: `Robi szerint „két egymást követő egész szám összege **mindig** prímszám”. Kipróbálta: $1 + 2 = 3$, $2 + 3 = 5$, $3 + 4 = 7$. Mit mondhatunk?`,
      options: [
        'Igaz, mert három példa is mutatja.',
        'Igaz, mert az egyik szám mindig páros.',
        'Nem dönthető el, mert végtelen sok szám van.',
        'Hamis, mert 4 + 5 = 9 nem prím.',
      ],
      correctAnswer: 3,
      explanation: `Egy „mindig”-es állítást a példák nem bizonyítanak, egy **ellenpélda** viszont cáfol: $4 + 5 = 9 = 3 \\cdot 3$ nem prím. Tehát az állítás hamis.`,
      questionTypeBadge: 'Egy példa nem bizonyít',
    },
    {
      id: 'all6-m-4',
      question: `Mi a **tagadása**: „**Van olyan** osztálytárs, akinek **nincs** testvére.”?`,
      options: [
        'Egyik osztálytársnak sincs testvére.',
        'Van olyan osztálytárs, akinek van testvére.',
        'Minden osztálytársnak van testvére.',
        'Minden osztálytársnak nincs testvére.',
      ],
      correctAnswer: 2,
      explanation: `„Van olyan” tagadása „egyik sem”: egyik osztálytárs sincs testvér nélkül, vagyis **mindenkinek van** testvére. A „van olyan, akinek van” az eredetivel együtt is lehet igaz.`,
      questionTypeBadge: '„Van olyan” tagadása',
    },
    {
      id: 'all6-m-5',
      question: `Öt tanuló magassága: **Ági** 152 cm, **Bori** 147 cm, **Csaba** 158 cm, **Dani** 152 cm, **Emese** 149 cm. Melyik állítás **igaz**?`,
      options: [
        'Van két egyforma magas tanuló.',
        'Mindenki magasabb 148 cm-nél.',
        'Egyik lány sem magasabb 150 cm-nél.',
        'Minden fiú magasabb 155 cm-nél.',
      ],
      correctAnswer: 0,
      explanation: `Ági és Dani is 152 cm, ezért az első igaz. A többi hamis: Bori 147 cm; Ági lány és 152 cm; Dani fiú és csak 152 cm.`,
      questionTypeBadge: 'Igaz vagy hamis?',
    },
    {
      id: 'all6-m-6',
      question: `Melyik szám **ellenpélda** erre: „**Minden** 6-ra végződő szám osztható 6-tal.”?`,
      options: ['36', '96', '16', '66'],
      correctAnswer: 2,
      explanation: `A 16 6-ra végződik, de $16 = 2 \\cdot 6 + 4$, tehát nem osztható 6-tal. A 36, a 66 és a 96 ($16 \\cdot 6$) osztható 6-tal, ezek nem cáfolnak.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all6-m-7',
      question: `A múzeumban kedvezményt kap, aki **diák vagy** 65 évnél idősebb. **Nóra** 12 éves diák, **Teri néni** 70 éves, **Feri** 30 éves és dolgozik, **Béla bácsi** 67 éves, és esti egyetemre jár (diák). Hányan kapnak kedvezményt?`,
      options: ['2', '4', '1', '3'],
      correctAnswer: 3,
      explanation: `A „vagy” megengedő: elég az egyik feltétel. Nóra (diák), Teri néni (idősebb 65-nél) és Béla bácsi (mindkettő) kap kedvezményt: **3**-an. Feri egyiknek sem felel meg. A 2 akkor jön ki, ha Béla bácsit kihagyod.`,
      questionTypeBadge: 'Megengedő „vagy”',
    },
    {
      id: 'all6-m-8',
      question: `Nézd meg az alakzatokat! Hány **igaz** állítás van?

**a)** Minden piros alakzat négyzet.
**b)** Van olyan kék alakzat, amelyik kör.
**c)** Egyik négyzet sem kék.
**d)** Minden háromszög piros vagy kék.
**e)** Van olyan háromszög, amelyik zöld.`,
      options: ['3', '2', '4', '5'],
      correctAnswer: 0,
      explanation: `a) Hamis, van piros kör és piros háromszög. b) Igaz. c) Igaz, a négyzetek pirosak és zöldek. d) Igaz. e) Hamis, a zöld alakzat négyzet. Tehát **3** igaz.`,
      questionTypeBadge: 'Minden / van olyan',
      figure: (
        <ShapeSet
          shapes={[
            { kind: 'négyzet', color: 'piros' },
            { kind: 'kör', color: 'kék' },
            { kind: 'háromszög', color: 'piros' },
            { kind: 'négyzet', color: 'zöld' },
            { kind: 'kör', color: 'piros' },
            { kind: 'háromszög', color: 'kék' },
          ]}
        />
      ),
    },
    {
      id: 'all6-m-9',
      question: `Melyik állítás **igazolásához elég egyetlen példa**?`,
      options: [
        'Minden 5-re végződő szám páratlan.',
        'Van olyan prímszám, amely 3-ra végződik.',
        'Egyik négyzetszám sem végződik 7-re.',
        'Minden téglalap átlói egyenlők.',
      ],
      correctAnswer: 1,
      explanation: `A „van olyan” állítás igazolásához egy példa elég: a 13 prím és 3-ra végződik. A „minden” és az „egyik sem” állításokat egy példa nem igazolja, ott meg kell mutatni, hogy **mindig** igazak.`,
      questionTypeBadge: 'Példa és igazolás',
    },
    {
      id: 'all6-m-10',
      question: `Mi a **tagadása**: „**Minden** csomag tömege nagyobb 2 kg-nál.”?`,
      options: [
        'Van olyan csomag, amelynek tömege legfeljebb 2 kg.',
        'Minden csomag tömege kisebb 2 kg-nál.',
        'Van olyan csomag, amelynek tömege kisebb 2 kg-nál.',
        'Egyik csomag tömege sem nagyobb 2 kg-nál.',
      ],
      correctAnswer: 0,
      explanation: `„Minden” → „van olyan, amelyik nem”, és a „nagyobb 2 kg-nál” tagadása „legfeljebb 2 kg”. A „kisebb 2 kg-nál” kihagyja a pontosan 2 kg-os csomagot.`,
      questionTypeBadge: '„Minden” tagadása',
    },
  ],
  hard: [
    {
      id: 'all6-h-1',
      question: `Négy barát közül egy megnyerte a sakkversenyt. **Pontosan egyikük hazudik.** Ki nyert?`,
      options: ['Andi', 'Bálint', 'Cili', 'Dóra'],
      correctAnswer: 3,
      explanation: `Bálint és Dóra mondata egymás tagadása, ezért közülük pontosan egy hazudik. Így Andi és Cili igazat mond: **Dóra** nyert. Ellenőrzés: Andi igaz, Bálint hamis, Cili igaz, Dóra igaz – egy hazug van.`,
      questionTypeBadge: 'Ki mond igazat?',
      figure: (
        <SpeechBubbles
          speakers={[
            { name: 'Andi', text: 'Nem én nyertem.' },
            { name: 'Bálint', text: 'Cili nyert.' },
            { name: 'Cili', text: 'Dóra nyert.' },
            { name: 'Dóra', text: 'Nem Cili nyert.' },
          ]}
        />
      ),
    },
    {
      id: 'all6-h-2',
      question: `Egy kosárban 8 alma van. Mindhárom állítás **igaz**: „**Van olyan** alma, amelyik piros.”, „**Nem minden** alma piros.”, „Legalább 5 alma piros.” Hányféle lehet a piros almák száma?`,
      options: ['3', '4', '2', '7'],
      correctAnswer: 0,
      explanation: `Legalább 5 piros van, és a „nem minden” miatt legfeljebb 7. A piros almák száma 5, 6 vagy 7: **3**-féle. A 4 akkor jön ki, ha a 8-at is beszámolod.`,
      questionTypeBadge: 'Minden / van olyan',
    },
    {
      id: 'all6-h-3',
      question: `Hány **igaz** állítás van a kártyákon?`,
      options: ['2', '3', '4', '1'],
      correctAnswer: 1,
      explanation: `Igaz: minden 9-cel osztható szám osztható 3-mal ($9 = 3 \\cdot 3$); a 16 négyzetszám és 6-ra végződik; a kétjegyű számok legfeljebb 99-ek. Hamis: ami osztható 4-gyel, az 2-vel is; a 2 páros prím. Tehát **3** igaz.`,
      questionTypeBadge: 'Igazságérték',
      figure: (
        <StatementCards
          items={[
            { text: 'Van olyan szám, amely osztható 4-gyel, de 2-vel nem.', tag: '?' },
            { text: 'Minden 9-cel osztható szám osztható 3-mal.', tag: '?' },
            { text: 'Egyik prímszám sem páros.', tag: '?' },
            { text: 'Van olyan négyzetszám, amely 6-ra végződik.', tag: '?' },
            { text: 'Minden kétjegyű szám kisebb 100-nál.', tag: '?' },
          ]}
        />
      ),
    },
    {
      id: 'all6-h-4',
      question: `Mi a **tagadása**: „Az osztály **minden** tanulója kapott **legalább egy** ötöst.”?`,
      options: [
        'Egyik tanuló sem kapott ötöst.',
        'Van olyan tanuló, aki kapott ötöst.',
        'Van olyan tanuló, aki egy ötöst sem kapott.',
        'Van olyan tanuló, aki legfeljebb egy ötöst kapott.',
      ],
      correctAnswer: 2,
      explanation: `„Minden” → „van olyan, amelyre nem igaz”. Ami nem „legalább egy ötös”, az „egy ötös sem”. Tehát: van olyan tanuló, aki **egy ötöst sem** kapott.`,
      questionTypeBadge: '„Minden” tagadása',
    },
    {
      id: 'all6-h-5',
      question: `Hány 50-nél kisebb **kétjegyű** szám van, amelyre igaz: „Osztható 3-mal **vagy** 7-tel, **és egyik** számjegye **sem** páros.”?`,
      options: ['3', '5', '4', '2'],
      correctAnswer: 2,
      explanation: `Csupa páratlan jegyű, 50-nél kisebb kétjegyű számok: 11, 13, 15, 17, 19, 31, 33, 35, 37, 39. Ebből 3-mal osztható: 15, 33, 39; 7-tel osztható: 35. Összesen **4**. (A 35-öt könnyű kihagyni.)`,
      questionTypeBadge: 'És / vagy / egyik sem',
    },
    {
      id: 'all6-h-6',
      question: `Melyik állítás **igaz**? (A számok itt a 0, 1, 2, 3, … természetes számok.)`,
      options: [
        'Minden számnál nagyobb a kétszerese.',
        'Van olyan szám, amely egyenlő a négyzetével.',
        'Egyik szám sem egyenlő a felével.',
        'Minden prímszám páratlan.',
      ],
      correctAnswer: 1,
      explanation: `Az 1 ilyen: $1 \\cdot 1 = 1$ (és a 0 is). A többi hamis, mindegyikre van ellenpélda: a 0 kétszerese 0; a 0 fele 0; a 2 páros prím.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all6-h-7',
      question: `Egy versenyre az nevezhet, aki **12 évnél fiatalabb**, és emellett **klubtag vagy** van edzői ajánlása. Hányan nevezhetnek?

| Név | Kor | Klubtag? | Ajánlás? |
|---|---|---|---|
| Kata | 11 | igen | nem |
| Laci | 12 | igen | igen |
| Marci | 10 | nem | igen |
| Nina | 9 | nem | nem |
| Olga | 11 | igen | igen |`,
      options: ['2', '4', '1', '3'],
      correctAnswer: 3,
      explanation: `Az „és” miatt a kornak **és** a második feltételnek is teljesülnie kell. Laci nem fiatalabb 12-nél, Nina se nem klubtag, se nincs ajánlása. Kata, Marci és Olga nevezhet: **3**-an. (Olgánál mindkét rész igaz, a „vagy” ezt megengedi.)`,
      questionTypeBadge: 'És / vagy',
    },
    {
      id: 'all6-h-8',
      question: `Tudjuk, hogy ez az állítás **hamis**: „**Van olyan** doboz, amelyben **nincs** golyó.” Melyik állítás **biztosan igaz**?`,
      options: [
        'Minden dobozban van golyó.',
        'Egyik dobozban sincs golyó.',
        'Minden dobozban pontosan egy golyó van.',
        'Van olyan doboz, amelyben két golyó van.',
      ],
      correctAnswer: 0,
      explanation: `Ha hamis, akkor a tagadása igaz: egyik doboz sem üres, vagyis **minden dobozban van golyó**. Hogy hány, azt nem tudjuk, ezért a „pontosan egy” és a „két golyó” nem biztos.`,
      questionTypeBadge: 'Tagadás',
    },
    {
      id: 'all6-h-9',
      question: `Melyik szám **ellenpélda** erre: „**Minden** szám, amelynek a számjegyösszege páros, maga is páros.”?`,
      options: ['24', '15', '42', '60'],
      correctAnswer: 1,
      explanation: `A 15 számjegyösszege $1 + 5 = 6$, páros, de a 15 páratlan: ez ellenpélda. A 24, a 42 és a 60 számjegyösszege is 6, de ezek párosak, tehát nem cáfolnak.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all6-h-10',
      question: `Egy szigeten **lovagok** (mindig igazat mondanak) és **lókötők** (mindig hazudnak) élnek. Aladár ezt mondja magáról és Benedekről. Mi ők?`,
      options: ['Aladár lókötő, Benedek lovag', 'Mindketten lovagok', 'Aladár lovag, Benedek lókötő', 'Mindketten lókötők'],
      correctAnswer: 0,
      explanation: `Ha Aladár lovag lenne, igazat mondana, de akkor lókötő volna: ellentmondás. Tehát Aladár **lókötő**, és a mondata hamis: nem mindketten lókötők. Így Benedek **lovag**.`,
      questionTypeBadge: 'Lovagok és lókötők',
      figure: <SpeechBubbles speakers={[{ name: 'Aladár', text: 'Mindketten lókötők vagyunk.' }]} />,
    },
  ],
  cheatSheets: [
    {
      title: 'Állítás és igazságérték',
      items: [
        'Állítás: kijelentő mondat, amelyről egyértelműen eldönthető, hogy igaz (I) vagy hamis (H).',
        'Nem állítás: kérdés, felszólítás, vélemény.',
        'A hamis mondat is állítás!',
      ],
    },
    {
      title: 'Tagadás',
      items: [
        'Az állítás és a tagadása közül mindig pontosan az egyik igaz.',
        'A tagadás nem az ellentét: „nagyobb 8-nál” tagadása „legfeljebb 8” (nem „kisebb 8-nál”).',
        '„Minden … ilyen” → „Van olyan, amelyik nem ilyen.”',
        '„Van olyan … ilyen” → „Egyik sem ilyen.”',
        '„Egyik sem ilyen” → „Van olyan, amelyik ilyen.”',
      ],
    },
    {
      title: '„És” és „vagy”',
      items: [
        '„A és B”: mindkettő igaz.',
        '„A vagy B”: legalább az egyik igaz – a matematikai „vagy” megengedő, lehet mindkettő is.',
        'Számolásnál a közös részt csak egyszer számold!',
      ],
    },
    {
      title: 'Példa és ellenpélda',
      items: [
        '„Minden”-es állítás cáfolatához egy ellenpélda elég.',
        '„Minden”-es állítás igazolásához egy példa (vagy sok példa) nem elég.',
        '„Van olyan” állítás igazolásához egy példa elég.',
      ],
    },
  ],
};
