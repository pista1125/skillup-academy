import type { PracticeQuizSet } from '../../../../types';
import { GcdLcmExponentTable, PrimeVennDiagram } from '../figures';

/**
 * 3.8 LNKO és LKKT – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * LNKO és LKKT két és három számra prímtényezős felbontással, szorzattétel,
 * relatív prímek, törtek közös nevezője, csempézés/térkitöltés és maradékos LKKT-feladatok.
 */
export const lnkoLkktQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'lnko8-e-1',
      question: `Mennyi $\\text{LNKO}(24; 60)$?`,
      options: ['6', '24', '12', '120'],
      correctAnswer: 2,
      explanation: `$24 = 2^3 \\cdot 3$ és $60 = 2^2 \\cdot 3 \\cdot 5$. A közös prímtényezők kisebb kitevővel: $2^2 \\cdot 3 = \\mathbf{12}$.`,
      questionTypeBadge: 'LNKO számítása',
    },
    {
      id: 'lnko8-e-2',
      question: `Mennyi $\\text{LKKT}(18; 24)$?`,
      options: ['72', '6', '48', '432'],
      correctAnswer: 0,
      explanation: `$18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3 \\implies \\text{LKKT}(18; 24) = 2^3 \\cdot 3^2 = 8 \\cdot 9 = \\mathbf{72}$.`,
      questionTypeBadge: 'LKKT számítása',
    },
    {
      id: 'lnko8-e-3',
      question: `A táblázat két szám kanonikus alakját mutatja. Mennyi $\\text{LNKO}(A; B)$?`,
      options: ['18', '36', '108', '756'],
      correctAnswer: 1,
      explanation: `Az LNKO-hoz csak a közös prímtényezőket vesszük a kisebb kitevővel ($5$ és $7$ nem közös): $2^2 \\cdot 3^2 = 4 \\cdot 9 = \\mathbf{36}$.`,
      questionTypeBadge: 'Kanonikus alak',
      figure: (
        <GcdLcmExponentTable
          primes={['2', '3', '5', '7']}
          rows={[
            { label: 'A', powers: ['2³', '3²', '5¹', '—'] },
            { label: 'B', powers: ['2²', '3³', '—', '7¹'] },
          ]}
          gcdPowers={['?', '?', '?', '?']}
          lcmPowers={['2³', '3³', '5¹', '7¹']}
          gcdValue="?"
          lcmValue="7560"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'lnko8-e-4',
      question: `Melyik számpár **relatív prím**?`,
      options: ['14 és 21', '15 és 28', '18 és 24', '26 és 39'],
      correctAnswer: 1,
      explanation: `$15 = 3 \\cdot 5$ és $28 = 2^2 \\cdot 7$ — nincs közös prímtényezőjük, tehát $\\text{LNKO}(15; 28) = 1$. (A többinél van közös osztó: 7, 6, illetve 13.)`,
      questionTypeBadge: 'Relatív prímek',
    },
    {
      id: 'lnko8-e-5',
      question: `Ha $a$ és $b$ pozitív egész számok, és $a$ **osztója** $b$-nek, mennyi $\\text{LNKO}(a; b) + \\text{LKKT}(a; b)$?`,
      options: ['$2a$', '$a \\cdot b$', '$b - a$', '$a + b$'],
      correctAnswer: 3,
      explanation: `Ha $a$ osztója $b$-nek, akkor $\\text{LNKO}(a; b) = a$ és $\\text{LKKT}(a; b) = b$, így az összegük $a + b$.`,
      questionTypeBadge: 'Különleges eset',
    },
    {
      id: 'lnko8-e-6',
      question: `Két pozitív egész szám legnagyobb közös osztója **6**, legkisebb közös többszöröse **90**. Mennyi a két szám **szorzata**?`,
      options: ['96', '15', '540', '270'],
      correctAnswer: 2,
      explanation: `A szorzattétel szerint $a \\cdot b = \\text{LNKO}(a; b) \\cdot \\text{LKKT}(a; b) = 6 \\cdot 90 = \\mathbf{540}$.`,
      questionTypeBadge: 'Szorzattétel',
    },
    {
      id: 'lnko8-e-7',
      question: `Mennyi $\\frac{5}{18} + \\frac{7}{24}$ legegyszerűbb alakban?`,
      options: ['$\\frac{41}{72}$', '$\\frac{12}{42}$', '$\\frac{19}{36}$', '$\\frac{43}{72}$'],
      correctAnswer: 0,
      explanation: `A legkisebb közös nevező $\\text{LKKT}(18; 24) = 72$. Így $\\frac{20}{72} + \\frac{21}{72} = \\frac{41}{72}$.`,
      questionTypeBadge: 'Törtek közös nevezője',
    },
    {
      id: 'lnko8-e-8',
      question: `A Venn-diagramról olvasd le: mennyi a két szám **LNKO**-ja és **LKKT**-ja?`,
      options: [
        'LNKO = 10, LKKT = 90',
        'LNKO = 6, LKKT = 60',
        'LNKO = 3, LKKT = 180',
        'LNKO = 6, LKKT = 180',
      ],
      correctAnswer: 3,
      explanation: `A metszetben $2$ és $3$ áll, tehát $\\text{LNKO} = 2 \\cdot 3 = 6$. Az összes tényező szorzata: $(2 \\cdot 5) \\cdot (2 \\cdot 3) \\cdot 3 = 180$.`,
      questionTypeBadge: 'Venn-diagram',
      figure: (
        <PrimeVennDiagram
          labelA="A"
          labelB="B"
          leftOnly={['2', '5']}
          common={['2', '3']}
          rightOnly={['3']}
          gcdLabel="LNKO = ?"
          lcmLabel="LKKT = ?"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'lnko8-e-9',
      question: `Mennyi $\\text{LNKO}(12; 18; 30)$?`,
      options: ['3', '6', '12', '180'],
      correctAnswer: 1,
      explanation: `$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$, $30 = 2 \\cdot 3 \\cdot 5$. Mindháromban a $2^1$ és a $3^1$ közös, tehát $\\text{LNKO} = 2 \\cdot 3 = \\mathbf{6}$.`,
      questionTypeBadge: 'Három szám LNKO',
    },
    {
      id: 'lnko8-e-10',
      question: `Egy toronyóra **12 percenként**, egy másik harang **16 percenként** szólal meg. Ha délben egyszerre szólnak, hány perc múlva szólnak újra egyszerre?`,
      options: ['4 perc', '28 perc', '48 perc', '192 perc'],
      correctAnswer: 2,
      explanation: `Mindkét periódus többszöröse kell: $\\text{LKKT}(12; 16) = 2^4 \\cdot 3 = \\mathbf{48}$ perc.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  medium: [
    {
      id: 'lnko8-m-1',
      question: `Két pozitív egész szám legnagyobb közös osztója **12**, legkisebb közös többszöröse **180**. Ha az egyik szám **36**, mekkora a másik szám?`,
      options: ['45', '60', '72', '90'],
      correctAnswer: 1,
      explanation: `A szorzattételből: $36 \\cdot b = 12 \\cdot 180 \\implies b = \\frac{12 \\cdot 180}{36} = \\frac{180}{3} = \\mathbf{60}$.`,
      questionTypeBadge: 'Szorzattétel',
    },
    {
      id: 'lnko8-m-2',
      question: `Mennyi $\\text{LKKT}(18; 24; 30)$?`,
      options: ['120', '180', '720', '360'],
      correctAnswer: 3,
      explanation: `$18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3$, $30 = 2 \\cdot 3 \\cdot 5$. Minden prím a legnagyobb kitevővel: $2^3 \\cdot 3^2 \\cdot 5 = 8 \\cdot 9 \\cdot 5 = \\mathbf{360}$.`,
      questionTypeBadge: 'Három szám LKKT',
    },
    {
      id: 'lnko8-m-3',
      question: `A táblázat három szám ($A, B, C$) prímtényezős alakját mutatja. Mennyi az $\\text{LKKT}(A; B; C) : \\text{LNKO}(A; B; C)$ hányados?`,
      options: ['30', '12', '60', '360'],
      correctAnswer: 0,
      explanation: `$\\text{LNKO} = 2^2 \\cdot 3 = 12$, $\\text{LKKT} = 2^3 \\cdot 3^2 \\cdot 5 = 360$. Hányadosuk: $360 : 12 = \\mathbf{30}$.`,
      questionTypeBadge: 'Prímhatvány-táblázat',
      figure: (
        <GcdLcmExponentTable
          primes={['2', '3', '5']}
          rows={[
            { label: 'A', powers: ['2³', '3¹', '—'] },
            { label: 'B', powers: ['2²', '3²', '—'] },
            { label: 'C', powers: ['2²', '3¹', '5¹'] },
          ]}
          gcdPowers={['?', '?', '?']}
          lcmPowers={['?', '?', '?']}
          gcdValue="?"
          lcmValue="?"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'lnko8-m-4',
      question: `**Hány** pozitív közös osztója van a **72**-nek és a **108**-nak?`,
      options: ['6', '8', '9', '12'],
      correctAnswer: 2,
      explanation: `$\\text{LNKO}(72; 108) = 36 = 2^2 \\cdot 3^2$. A közös osztók pontosan a $36$ osztói ($1, 2, 3, 4, 6, 9, 12, 18, 36$), darabszámuk $(2 + 1)(2 + 1) = \\mathbf{9}$.`,
      questionTypeBadge: 'Közös osztók száma',
    },
    {
      id: 'lnko8-m-5',
      question: `Egy **56 cm × 42 cm**-es téglalapot a **lehető legnagyobb** egyforma négyzetekkel fedünk le maradék nélkül. **Hány négyzetre** van szükség?`,
      options: ['14', '12', '7', '24'],
      correctAnswer: 1,
      explanation: `Egy négyzet oldalhossza $\\text{LNKO}(56; 42) = 14\\text{ cm}$. Így $56 : 14 = 4$ oszlop és $42 : 14 = 3$ sor jön ki: $4 \\cdot 3 = \\mathbf{12}$ négyzet.`,
      questionTypeBadge: 'Csempézés (LNKO)',
    },
    {
      id: 'lnko8-m-6',
      question: `**15 cm × 20 cm**-es téglalapokból forgatás nélkül a **legkisebb négyzetet** rakjuk ki. Mekkora lesz ennek a négyzetnek a **kerülete**?`,
      options: ['60 cm', '120 cm', '300 cm', '240 cm'],
      correctAnswer: 3,
      explanation: `A legkisebb négyzet oldalhossza $\\text{LKKT}(15; 20) = 60\\text{ cm}$. A kérdés a **kerületre** vonatkozik: $4 \\cdot 60 = \\mathbf{240}\\text{ cm}$.`,
      questionTypeBadge: 'Négyzet építése (LKKT)',
    },
    {
      id: 'lnko8-m-7',
      question: `Hány olyan **háromjegyű** pozitív egész szám van, amely osztható **15-tel és 25-tel is**?`,
      options: ['12', '11', '13', '6'],
      correctAnswer: 0,
      explanation: `$\\text{LKKT}(15; 25) = 75$. A háromjegyű többszörösök $2 \\cdot 75 = 150$-től $13 \\cdot 75 = 975$-ig tartanak: $13 - 2 + 1 = \\mathbf{12}$ darab.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'lnko8-m-8',
      question: `Két pozitív egész szám legnagyobb közös osztója **10**, és a szorzatuk **1200**. Mennyi a két szám **LKKT**-ja?`,
      options: ['60', '240', '120', '1200'],
      correctAnswer: 2,
      explanation: `Mivel $\\text{LNKO} \\cdot \\text{LKKT} = a \\cdot b$, ezért $\\text{LKKT} = 1200 : 10 = \\mathbf{120}$.`,
      questionTypeBadge: 'Szorzattétel',
    },
    {
      id: 'lnko8-m-9',
      question: `Három villamos **8:00-kor** egyszerre indul a végállomásról. Az első **8**, a második **12**, a harmadik **18** percenként indul. Mikor indul újra mindhárom egyszerre?`,
      options: ['8:36-kor', '9:12-kor', '8:48-kor', '9:24-kor'],
      correctAnswer: 1,
      explanation: `$\\text{LKKT}(8; 12; 18) = 2^3 \\cdot 3^2 = 72$ perc = $1$ óra $12$ perc. Tehát $8:00 + 1\\text{ óra }12\\text{ perc} = \\mathbf{9:12}$.`,
      questionTypeBadge: 'Járatok (LKKT)',
    },
    {
      id: 'lnko8-m-10',
      question: `Egyszerűsítsd a $\\frac{84}{126}$ törtet a legegyszerűbb alakra! Mennyi a kapott tört számlálójának és nevezőjének **összege**?`,
      options: ['5', '10', '15', '7'],
      correctAnswer: 0,
      explanation: `$\\text{LNKO}(84; 126) = 42$. Így $\\frac{84 : 42}{126 : 42} = \\frac{2}{3}$, és $2 + 3 = \\mathbf{5}$.`,
      questionTypeBadge: 'Tört egyszerűsítése',
    },
  ],
  hard: [
    {
      id: 'lnko8-h-1',
      question: `Melyik a legkisebb **100-nál nagyobb** pozitív egész szám, amelyet **4-gyel, 5-tel és 6-tal** elosztva is **3** maradékot kapunk?`,
      options: ['63', '117', '183', '123'],
      correctAnswer: 3,
      explanation: `$N - 3$ többszöröse $\\text{LKKT}(4; 5; 6) = 60$-nak, tehát $N = 60k + 3$: $3, 63, \\mathbf{123}, \\dots$ A legkisebb $100$-nál nagyobb a **123**.`,
      questionTypeBadge: 'Maradékos LKKT',
    },
    {
      id: 'lnko8-h-2',
      question: `Melyik a legkisebb pozitív egész szám, amelyet **5-tel** osztva **4**, **6-tal** osztva **5**, **8-cal** osztva pedig **7** maradékot kapunk?`,
      options: ['239', '119', '121', '59'],
      correctAnswer: 1,
      explanation: `Minden osztónál pontosan **1 hiányzik** a teljes oszthatósághoz! Így $N + 1$ osztható $5$-tel, $6$-tal és $8$-cal is. $\\text{LKKT}(5; 6; 8) = 120$, tehát $N = 120 - 1 = \\mathbf{119}$.`,
      questionTypeBadge: 'Maradékos trükk',
    },
    {
      id: 'lnko8-h-3',
      question: `Két pozitív egész szám legnagyobb közös osztója **8**, az összegük pedig **72**. **Hány különböző** ilyen számpár létezik (a két szám sorrendjétől eltekintve)?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 2,
      explanation: `Írjuk a számokat $a = 8x$, $b = 8y$ alakba, ahol $\\text{LNKO}(x; y) = 1$. Ekkor $8(x + y) = 72 \\implies x + y = 9$. A lehetséges $x \\le y$ felbontások: $(1; 8)$ ✓, $(2; 7)$ ✓, $(3; 6)$ ✗ (itt az LNKO 24 lenne!), $(4; 5)$ ✓ — tehát **3** számpár van: $(8; 64)$, $(16; 56)$ és $(32; 40)$.`,
      questionTypeBadge: 'Számpár keresése',
    },
    {
      id: 'lnko8-h-4',
      question: `Két pozitív egész szám legnagyobb közös osztója **6**, legkisebb közös többszöröse **210**, és mindkét szám **nagyobb 6-nál**. Mennyi a két szám **összege**?`,
      options: ['72', '216', '84', '66'],
      correctAnswer: 0,
      explanation: `$a = 6x$, $b = 6y$ ($\\text{LNKO}(x; y) = 1$). A szorzattételből $6x \\cdot 6y = 6 \\cdot 210 \\implies x \\cdot y = 35$. Mivel mindkét szám $> 6$, $x, y > 1$, így csak $5$ és $7$ lehet: a számok $6 \\cdot 5 = 30$ és $6 \\cdot 7 = 42$, összegük $30 + 42 = \\mathbf{72}$.`,
      questionTypeBadge: 'Szorzattétel + feltétel',
    },
    {
      id: 'lnko8-h-5',
      question: `Egy **36 cm × 48 cm × 60 cm**-es téglatest alakú ládát teljesen ki akarunk tölteni a **lehető legnagyobb**, egyforma **kockákkal** úgy, hogy ne maradjon üres hely. **Hány kocka** fér a ládába?`,
      options: ['12', '36', '120', '60'],
      correctAnswer: 3,
      explanation: `A kocka éle $\\text{LNKO}(36; 48; 60) = 12\\text{ cm}$. Az egyes élek mentén $36:12 = 3$, $48:12 = 4$ és $60:12 = 5$ kocka fér el, összesen $3 \\cdot 4 \\cdot 5 = \\mathbf{60}$ kocka.`,
      questionTypeBadge: 'Térkitöltés (LNKO)',
    },
    {
      id: 'lnko8-h-6',
      question: `Melyik a **legnagyobb háromjegyű** szám, amely osztható **12-vel és 15-tel**, de **nem** osztható **8-cal**?`,
      options: ['960', '900', '990', '840'],
      correctAnswer: 1,
      explanation: `$\\text{LKKT}(12; 15) = 60$. A legnagyobb háromjegyű többszörös a $960$, de $960 : 8 = 120$ (osztható $8$-cal!). A következő lefelé a $960 - 60 = \\mathbf{900}$, és $900$ már nem osztható $8$-cal.`,
      questionTypeBadge: 'Feltételes LKKT',
    },
    {
      id: 'lnko8-h-7',
      question: `Hány olyan $1 \\le n \\le 50$ pozitív egész szám van, amelyre $\\text{LNKO}(n; 12) = 1$?`,
      options: ['16', '18', '17', '20'],
      correctAnswer: 2,
      explanation: `$\\text{LNKO}(n; 12) = 1$ pontosan akkor teljesül, ha $n$ sem $2$-vel, sem $3$-mal nem osztható. $1$-től $48$-ig minden $12$-es blokkban $4$ ilyen szám van ($1, 5, 7, 11$), ez $4 \\cdot 4 = 16$ db. A maradékból a $49$ jó, az $50$ páros — összesen $16 + 1 = \\mathbf{17}$ darab.`,
      questionTypeBadge: 'Relatív prímek száma',
    },
    {
      id: 'lnko8-h-8',
      question: `Legyen $A = 2^a \\cdot 3^2 \\cdot 5$ és $B = 2^3 \\cdot 3^b$. Ha $\\text{LNKO}(A; B) = 72$ és $\\text{LKKT}(A; B) = 2160$, mennyi $a + b$?`,
      options: ['7', '5', '6', '8'],
      correctAnswer: 0,
      explanation: `$72 = 2^3 \\cdot 3^2$ és $2160 = 2^4 \\cdot 3^3 \\cdot 5$. A $2$-es alapú kitevők: $\\min(a; 3) = 3$ és $\\max(a; 3) = 4 \\implies a = 4$. A $3$-as alapú kitevők: $\\min(2; b) = 2$ és $\\max(2; b) = 3 \\implies b = 3$. Így $a + b = 4 + 3 = \\mathbf{7}$.`,
      questionTypeBadge: 'Kanonikus kitevők',
    },
    {
      id: 'lnko8-h-9',
      question: `Két **kétjegyű** pozitív egész szám legnagyobb közös osztója **1**, legkisebb közös többszöröse pedig **143**. Mennyi a két szám **különbsége**?`,
      options: ['12', '24', '2', '142'],
      correctAnswer: 2,
      explanation: `Mivel relatív prímek, szorzatuk megegyezik az LKKT-val: $a \\cdot b = 143 = 11 \\cdot 13$. Mindkét szám kétjegyű, tehát a két szám csak a $11$ és a $13$ lehet! Különbségük: $13 - 11 = \\mathbf{2}$.`,
      questionTypeBadge: 'Szorzattétel + prímfelbontás',
    },
    {
      id: 'lnko8-h-10',
      question: `Egy raktárban lévő dobozok száma **300 és 400 között** van. Ha **12-esével**, **15-ösével** vagy **18-asával** csomagoljuk őket, mindhárom esetben **5 doboz marad ki**. Hány doboz van a raktárban?`,
      options: ['185', '355', '375', '365'],
      correctAnswer: 3,
      explanation: `$N - 5$ osztható $12$-vel, $15$-tel és $18$-cal is. $\\text{LKKT}(12; 15; 18) = 2^2 \\cdot 3^2 \\cdot 5 = 180$. A $180k + 5$ számok közül a $300$ és $400$ közé eső érték: $2 \\cdot 180 + 5 = \\mathbf{365}$.`,
      questionTypeBadge: 'Maradékos LKKT',
    },
  ],
  cheatSheets: [
    {
      title: 'Kanonikus alak: LNKO és LKKT',
      items: [
        'LNKO: csak a MINDEN számban szereplő prímek, a LEGKISEBB kitevővel.',
        'LKKT: az ÖSSZES előforduló prím, a LEGNAGYOBB kitevővel.',
        'Három vagy több számra ugyanez a kitevő-szabály érvényes!',
      ],
    },
    {
      title: 'Szorzattétel és különleges esetek',
      items: [
        'KÉT számra: LNKO(a; b) · LKKT(a; b) = a · b. (Három számra NEM igaz!)',
        'Ha a osztója b-nek: LNKO = a, LKKT = b.',
        'Relatív prímek (LNKO = 1): LKKT = a · b. Két szomszédos egész mindig relatív prím!',
      ],
    },
    {
      title: 'Maradékos LKKT-feladatok',
      items: [
        'Ha mindegyikkel osztva r a maradék: N − r osztható az LKKT-val → N = LKKT · k + r.',
        'Ha mindegyik osztóból ugyanannyi (pl. 1) hiányzik: N + 1 osztható az LKKT-val → N = LKKT · k − 1.',
        'Mindig ellenőrizd a végső feltételt (kétjegyű, 100-nál nagyobb, intervallum)!',
      ],
    },
    {
      title: 'Geometriai és szöveges típusok',
      items: [
        'Téglalap/téglatest felosztása legnagyobb négyzetekre/kockákra → LNKO adja az élhosszt.',
        'Kis téglalapokból legkisebb négyzet építése → LKKT adja a négyzet oldalát.',
        'Ne felejtsd: kérdés-e a csempe mérete vagy a darabszám (területek hányadosa)!',
      ],
    },
  ],
};
