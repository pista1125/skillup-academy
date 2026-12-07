import type { PracticeQuizSet } from '../../../../types';
import {
  CounterexampleSetFig,
  ParityTilesFig,
  ProofStepsCard,
  TriangleAnglesFig,
  VennImplicationFig,
} from './kozep-figures';

/**
 * 1.4 Tételek és bizonyítási módszerek – középszintű gyakorló kvíz (érettségi).
 * easy: axióma/definíció/tétel/sejtés, feltétel és állítás, egyszerű ellenpélda, megfordítás;
 * medium: direkt bizonyítási lépések (paritás, oszthatóság, teljes négyzet), ekvivalencia, álbizonyítás;
 * hard: összetettebb oszthatósági/algebrai/geometriai bizonyítások, hibakeresés, feltételek pontossága.
 */

export const bizonyitasQuizKozep: PracticeQuizSet = {
  easy: [
    {
      id: 'biz-k-e-1',
      question: `Melyik fogalom jelent **bizonyítás nélkül igaznak elfogadott kiinduló állítást** a matematikában?`,
      options: ['Tétel', 'Axióma', 'Definíció', 'Sejtés'],
      correctAnswer: 1,
      explanation: `Az **axióma** (alapigazság) olyan kiinduló állítás, amelyet bizonyítás nélkül fogadunk el. A **tételt** bizonyítani kell; a **definíció** egy új fogalom megállapodásszerű meghatározása; a **sejtés** pedig még nem bizonyított (és nem is cáfolt) állítás.`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'biz-k-e-2',
      question: `Melyik állítás **definíció**, és nem bizonyítandó tétel?`,
      options: [
        'A téglalap átlói egyenlő hosszúak.',
        'Minden 6-tal osztható szám páros.',
        'A téglalap olyan négyszög, amelynek minden szöge derékszög.',
        'A háromszög belső szögeinek összege $180^\\circ$.',
      ],
      correctAnswer: 2,
      explanation: `A „téglalap olyan négyszög, amelynek minden szöge derékszög” mondat a téglalap **definíciója** (így nevezzük el ezt a négyszöget). A többi három állítás definíciókból és axiómákból levezethető **tétel**.`,
      questionTypeBadge: 'Definíció vs. tétel',
    },
    {
      id: 'biz-k-e-3',
      question: `Mi a **feltétele** az alábbi tételnek? *„Ha egy háromszög szabályos, akkor minden belső szöge $60^\\circ$.”*`,
      options: [
        'A háromszög minden belső szöge $60^\\circ$.',
        'A háromszög szabályos.',
        'A háromszög belső szögeinek összege $180^\\circ$.',
        'A háromszög nem derékszögű.',
      ],
      correctAnswer: 1,
      explanation: `A „Ha $A$, akkor $B$” alakú tételben a „Ha” utáni rész ($A$: *a háromszög szabályos*) a **feltétel**, az „akkor” utáni rész ($B$: *minden belső szöge $60^\\circ$*) az **állítás**. A többi opció nem a tétel feltétele.`,
      questionTypeBadge: 'Tétel szerkezete',
    },
    {
      id: 'biz-k-e-4',
      question: `Melyik szám **ellenpélda** arra az állításra, hogy *„minden 3-mal osztható egész szám páratlan”*?`,
      options: ['$6$', '$9$', '$4$', '$5$'],
      correctAnswer: 0,
      explanation: `Az ellenpéldának teljesítenie kell a feltételt (osztható 3-mal), de meg kell cáfolnia az állítást (nem páratlan, tehát páros). A **6** osztható 3-mal és páros ✓. A 9 páratlan (igazolja, nem cáfolja); a 4 és az 5 nem osztható 3-mal, így nem is esnek a feltétel hatálya alá.`,
      questionTypeBadge: 'Ellenpélda',
      figure: <CounterexampleSetFig numbers={[3, 4, 5, 6, 9, 15]} label="Melyik szám ellenpélda?" />,
    },
    {
      id: 'biz-k-e-5',
      question: `Mit tudunk biztosan, ha egy **„Minden pozitív egész $n$-re igaz $P(n)$”** állítást kipróbáltunk $n = 1, 2, 3, 4, 5$-re, és mindegyikre igaz lett?`,
      options: [
        'Az állítás biztosan igaz minden pozitív egészre.',
        'Az állítás csak $n \\le 5$-re van igazolva; általánosan még nincs bizonyítva.',
        'Az állítás biztosan hamis $n = 6$-ra.',
        'Még egy példát kell kipróbálni ($n = 6$), és akkor kész a bizonyítás.',
      ],
      correctAnswer: 1,
      explanation: `Véges sok példa **sosem bizonyít** végtelen sok esetre szóló általános állítást (gondolj az $n^2 + n + 41$ kifejezésre, amely 39-ig mindig prím!). Sem $n = 6$-ot, sem az általános igazságot nem garantálja 5 példa.`,
      questionTypeBadge: 'Példa szerepe',
    },
    {
      id: 'biz-k-e-6',
      question: `Hogyan bizonyítható a legegyszerűbben, hogy *„létezik olyan páratlan szám, amely osztható 7-tel”*?`,
      options: [
        'Elég egyetlen megfelelő példát megadni, pl. $21$.',
        'Minden páratlan számot meg kell vizsgálni.',
        'Teljes indukcióval minden $n$-re.',
        'Elég megmutatni, hogy a $14$ páros.',
      ],
      correctAnswer: 0,
      explanation: `A **létezési** („létezik”, „van olyan”) állítás bizonyításához **egyetlen megfelelő példa** megadása és ellenőrzése elegendő: $21$ páratlan és $7 \\mid 21$. A 14 nem páratlan, a többi módszer pedig felesleges vagy nem is alkalmazható.`,
      questionTypeBadge: 'Létezési állítás',
    },
    {
      id: 'biz-k-e-7',
      question: `Mi a **megfordítása** az alábbi tételnek? *„Ha egy szám osztható 10-zel, akkor osztható 5-tel.”*`,
      options: [
        'Ha egy szám nem osztható 10-zel, akkor nem osztható 5-tel.',
        'Ha egy szám osztható 5-tel, akkor osztható 10-zel.',
        'Ha egy szám nem osztható 5-tel, akkor nem osztható 10-zel.',
        'Minden 10-zel osztható szám páros.',
      ],
      correctAnswer: 1,
      explanation: `Az $A \\Rightarrow B$ tétel **megfordítása** a $B \\Rightarrow A$ állítás, azaz felcseréljük a feltételt és az állítást: *„Ha egy szám osztható 5-tel, akkor osztható 10-zel”* (ami egyébként hamis, pl. 15). A harmadik opció a kontrapozíció, az első a megfordítás kontrapozíciója.`,
      questionTypeBadge: 'Tétel megfordítása',
    },
    {
      id: 'biz-k-e-8',
      question: `Az ábrán a 4-gyel osztható számok halmaza ($A$) részhalmaza a páros számok halmazának ($B$). Melyik állítás **hamis**?`,
      options: [
        'Minden 4-gyel osztható szám páros.',
        'Ha egy szám nem páros, akkor nem osztható 4-gyel.',
        'Ha egy szám páros, akkor biztosan osztható 4-gyel.',
        'Létezik olyan páros szám, amely nem osztható 4-gyel.',
      ],
      correctAnswer: 2,
      explanation: `Az $A \\subset B$ ábráról látszik, hogy minden $A$-beli elem $B$-beli (1. opció igaz), ami nincs $B$-ben, az $A$-ban sincs (2. opció igaz), és $B$-ben $A$-n kívül is vannak elemek, pl. 2 vagy 6 (4. opció igaz). A **3. opció** a megfordítás ($B \\Rightarrow A$), amely **hamis**.`,
      questionTypeBadge: 'Venn-diagram és tétel',
      figure: <VennImplicationFig />,
    },
    {
      id: 'biz-k-e-9',
      question: `Hogyan jelölünk egy tetszőleges **páratlan** egész számot egy direkt bizonyításban?`,
      options: ['$2k$ ($k \\in \\mathbb{Z}$)', '$k + 1$ ($k \\in \\mathbb{Z}$)', '$2k + 1$ ($k \\in \\mathbb{Z}$)', '$3k$ ($k \\in \\mathbb{Z}$)'],
      correctAnswer: 2,
      explanation: `Minden páratlan egész felírható $2k + 1$ (vagy $2k - 1$) alakban, ahol $k \\in \\mathbb{Z}$. A $2k$ páros; a $k + 1$ lehet páros is ($k = 1$-re $2$); a $3k$ csak a 3-mal osztható számokat adja (amelyek közt páros is van, pl. 6).`,
      questionTypeBadge: 'Betűs jelölés',
    },
    {
      id: 'biz-k-e-10',
      question: `Melyik állítás írja le a **sejtés** fogalmát?`,
      options: [
        'Olyan állítás, amelyről már bebizonyították, hogy hamis.',
        'Olyan állítás, amelyet sok példa alátámaszt, de még sem bizonyítás, sem ellenpélda nincs rá.',
        'Egy definíció rövidebb megfogalmazása.',
        'Egy tétel megfordítása.',
      ],
      correctAnswer: 1,
      explanation: `A **sejtés** (pl. Goldbach-sejtés) olyan matematikai állítás, amelyről erős a gyanú, hogy igaz, de még **nincs bebizonyítva**, és ellenpéldát sem találtak rá. Ha bebizonyítják, tétel lesz; ha ellenpéldát találnak, megdőlt állítás.`,
      questionTypeBadge: 'Alapfogalmak',
    },
  ],

  medium: [
    {
      id: 'biz-k-m-1',
      question: `Melyik szám **ellenpélda** arra az állításra, hogy *„minden $n$ pozitív egészre $2^n + 1$ prímszám”*?`,
      options: ['$n = 1$', '$n = 2$', '$n = 3$', '$n = 4$'],
      correctAnswer: 2,
      explanation: `Ellenőrizzük sorban: $n = 1 \\Rightarrow 3$ (prím), $n = 2 \\Rightarrow 5$ (prím), **$n = 3 \\Rightarrow 2^3 + 1 = 9 = 3 \\cdot 3$ (összetett!)**, $n = 4 \\Rightarrow 17$ (prím). Tehát $n = 3$ ellenpélda!`,
      questionTypeBadge: 'Ellenpélda keresése',
    },
    {
      id: 'biz-k-m-2',
      question: `Két tetszőleges páratlan szám összegének paritását akarjuk bizonyítani (lásd az ábrát). Miért **hibás**, ha a két számot $2k + 1$ és $2k + 1$ alakban írjuk fel?`,
      options: [
        'Mert a $2k + 1$ nem páratlan szám.',
        'Mert így csak két egyenlő páratlan számra igazoljuk az állítást, nem bármely kettőre.',
        'Mert $k$ csak pozitív szám lehet.',
        'Nem hibás, ez teljesen általános.',
      ],
      correctAnswer: 1,
      explanation: `Ha mindkét számhoz ugyanazt a $k$ változót használjuk, akkor a két szám szükségszerűen **egyenlő**! Két tetszőleges páratlan számhoz két független egész változó kell: $2a + 1$ és $2b + 1$ ($a, b \\in \\mathbb{Z}$), összegük $2(a + b + 1)$.`,
      questionTypeBadge: 'Általános jelölés',
      figure: <ParityTilesFig />,
    },
    {
      id: 'biz-k-m-3',
      question: `Az ábrán egy „bizonyítás” látható arra, hogy $2 = 1$ (ha $x = 1$, akkor $x + 1 = 1$). **Melyik lépés hibás?**`,
      options: ['Az 1. lépés', 'A 2. lépés', 'A 3. lépés', 'A 4. lépés'],
      correctAnswer: 3,
      explanation: `Mivel $x = 1$, ezért $x - 1 = 0$. A **4. lépésben** a diák elosztotta mindkét oldalt $(x - 1)$-gyel, vagyis **nullával osztott**, ami tilos! Az 1–3. lépés mind teljesen helyes ($1 = 1$, $1 = 1$, $0 = 0$).`,
      questionTypeBadge: 'Álbizonyítás hibája',
      figure: <ProofStepsCard />,
    },
    {
      id: 'biz-k-m-4',
      question: `Melyik átalakítás igazolja egyetlen sorban, hogy **minden valós $x$-re** $x^2 - 4x + 7 > 0$?`,
      options: [
        '$x^2 - 4x + 7 = (x - 2)^2 + 3 \\ge 3 > 0$',
        '$x^2 - 4x + 7 = (x - 4)^2 - 9 > 0$',
        '$x = 0$-ra $7 > 0$, $x = 2$-re $3 > 0$, tehát mindig pozitív.',
        '$x^2 - 4x + 7 = x(x - 4) + 7$, és $x(x - 4) \\ge 0$.',
      ],
      correctAnswer: 0,
      explanation: `A teljes négyzetté alakítás: $x^2 - 4x + 7 = (x - 2)^2 + 3$. Mivel $(x - 2)^2 \\ge 0$ minden valós $x$-re, a kifejezés legalább 3, tehát biztosan pozitív. A 2. opció rosszul számolt és nem is ad alsó korlátot; a 3. csak két példa; a 4. hamis, mert $x = 2$-re $x(x - 4) = -4 < 0$.`,
      questionTypeBadge: 'Teljes négyzet',
    },
    {
      id: 'biz-k-m-5',
      question: `Melyik tétel **megfordítása is igaz** (tehát ekvivalencia)?`,
      options: [
        'Ha egy négyszög négyzet, akkor a szemközti oldalai párhuzamosak.',
        'Ha egy háromszög derékszögű, akkor $a^2 + b^2 = c^2$ (ahol $c$ a leghosszabb oldal).',
        'Ha $x = 3$, akkor $x^2 = 9$.',
        'Ha egy szám osztható 9-cel, akkor osztható 3-mal.',
      ],
      correctAnswer: 1,
      explanation: `A **Pitagorasz-tétel megfordítása** is igaz: ha egy háromszög oldalaira $a^2 + b^2 = c^2$, akkor a háromszög derékszögű! Az 1. megfordítását a téglalap/paralelogramma, a 3.-at $x = -3$, a 4.-et a 6 cáfolja.`,
      questionTypeBadge: 'Ekvivalencia',
    },
    {
      id: 'biz-k-m-6',
      question: `Bizonyítani akarjuk, hogy *„három egymást követő egész szám összege osztható 3-mal”*. Melyik jelölés és összeg **helyes**?`,
      options: [
        '$n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$',
        '$n + (n + 2) + (n + 4) = 3n + 6 = 3(n + 2)$',
        '$3n + 3n + 3n = 9n$',
        '$1 + 2 + 3 = 6$, és $3 \\mid 6$.',
      ],
      correctAnswer: 0,
      explanation: `Három egymást követő egész szám: $n,\\; n + 1,\\; n + 2$, összegük $3n + 3 = 3(n + 1)$, ami osztható 3-mal. A 2. opció 2-vel ugrál (egymást követő páros/páratlan számok), a 3. három egyenlő 3-mal osztható szám, a 4. csak egyetlen konkrét példa.`,
      questionTypeBadge: 'Oszthatósági bizonyítás',
    },
    {
      id: 'biz-k-m-7',
      question: `Az ábrán a háromszög belső szögeinek összegét bizonyítjuk a $C$ csúcson átmenő $e \\parallel AB$ egyenessel. Miért igaz, hogy $\\alpha' = \\alpha$ és $\\beta' = \\beta$?`,
      options: [
        'Mert csúcsszögek.',
        'Mert váltószögek párhuzamos egyenesek és szelőjük között.',
        'Mert egyenlő szárú a háromszög.',
        'Mert derékszögű a háromszög.',
      ],
      correctAnswer: 1,
      explanation: `Mivel $e \\parallel AB$, az $AC$ szelő által bezárt $\\alpha$ és $\\alpha'$ **váltószögek**, ezért egyenlők; ugyanígy a $BC$ szelő miatt $\\beta$ és $\\beta'$ is váltószögek. A $C$ csúcsnál $\\alpha' + \\gamma + \\beta' = 180^\\circ$ (egyenesszög), tehát $\\alpha + \\beta + \\gamma = 180^\\circ$. Nem csúcsszögek, és a háromszög tetszőleges.`,
      questionTypeBadge: 'Geometriai bizonyítás',
      figure: <TriangleAnglesFig />,
    },
    {
      id: 'biz-k-m-8',
      question: `Melyik állítás **hamis**?`,
      options: [
        'Ha $a$ és $b$ páros, akkor $a + b$ is páros.',
        'Ha $a$ és $b$ páratlan, akkor $a \\cdot b$ is páratlan.',
        'Ha $a$ és $b$ irracionális, akkor $a + b$ is mindig irracionális.',
        'Ha $a$ és $b$ racionális, akkor $a + b$ is mindig racionális.',
      ],
      correctAnswer: 2,
      explanation: `Két irracionális szám összege **lehet racionális**! Ellenpélda: $a = \\sqrt{2}$ és $b = -\\sqrt{2}$ (vagy $2 - \\sqrt{2}$), összegük $0$ (vagy $2$), ami racionális! A másik három állítás direkt módon bizonyíthatóan igaz.`,
      questionTypeBadge: 'Igaz vagy hamis?',
    },
    {
      id: 'biz-k-m-9',
      question: `Melyik kifejezés **biztosan osztható 2-vel** minden egész $n$ esetén?`,
      options: ['$n^2 + 1$', '$n^2 + n$', '$2n + 1$', '$3n + 1$'],
      correctAnswer: 1,
      explanation: `$n^2 + n = n(n + 1)$ két egymást követő egész szám szorzata, amelyek közül az egyik biztosan páros, így szorzatuk mindig páros. Ellenpéldák a többire: $n = 2$-re $n^2 + 1 = 5$, $2n + 1 = 5$, $3n + 1 = 7$ – mind páratlan.`,
      questionTypeBadge: 'Paritás bizonyítása',
    },
    {
      id: 'biz-k-m-10',
      question: `Mit jelent, hogy egy feltétel **szükséges, de nem elégséges**?`,
      options: [
        'Ha a feltétel teljesül, az állítás biztosan igaz.',
        'A feltétel nélkül az állítás nem lehet igaz, de önmagában még nem garantálja az állítást.',
        'A feltétel és az állítás ekvivalensek.',
        'A feltétel teljesen független az állítástól.',
      ],
      correctAnswer: 1,
      explanation: `Például ahhoz, hogy egy szám 6-tal osztható legyen, **szükséges**, hogy páros legyen (különben biztosan nem osztható 6-tal), de **nem elégséges** (pl. 4 páros, mégsem osztható 6-tal). Az 1. opció az elégséges feltétel, a 3. a szükséges és elégséges.`,
      questionTypeBadge: 'Szükséges és elégséges',
    },
  ],

  hard: [
    {
      id: 'biz-k-h-1',
      question: `Bizonyítani akarjuk, hogy *„ha egy egész szám osztható 4-gyel és 9-cel is, akkor osztható 36-tal”*. Melyik kiegészítő tulajdonság elengedhetetlen ebben az érvelésben?`,
      options: [
        'A 4 páros, a 9 páratlan.',
        'A 4 és a 9 relatív prímek, azaz $(4; 9) = 1$.',
        'A 4 és a 9 is négyzetszám.',
        'A $4 + 9 = 13$ prímszám.',
      ],
      correctAnswer: 1,
      explanation: `Általában $a \\mid n$ és $b \\mid n$ esetén $\\text{lkkt}(a; b) \\mid n$, ami pontosan akkor egyenlő $a \\cdot b$-vel, ha $(a; b) = 1$ (**relatív prímek**). Ha nem relatív prímek (pl. 4 és 6), akkor $12$ mindkettővel osztható, mégsem osztható $4 \\cdot 6 = 24$-gyel!`,
      questionTypeBadge: 'Oszthatóság feltétele',
    },
    {
      id: 'biz-k-h-2',
      question: `Melyik állítás **hamis** minden valós $x, y$ számra vonatkoztatva?`,
      options: [
        '$(x + y)^2 \\ge 4xy$',
        '$x^2 + y^2 \\ge 2xy$',
        '$x^2 + y^2 \\ge 0$',
        '$x^2 + y^2 > 0$',
      ],
      correctAnswer: 3,
      explanation: `Az $x^2 + y^2 > 0$ állítás **hamis**, ellenpélda: $x = 0, y = 0$, ekkor $x^2 + y^2 = 0$, ami nem nagyobb 0-nál! Az első három igaz: $(x + y)^2 - 4xy = (x - y)^2 \\ge 0$; $x^2 + y^2 - 2xy = (x - y)^2 \\ge 0$; négyzetek összege mindig $\\ge 0$.`,
      questionTypeBadge: 'Egyenlőtlenség határa',
    },
    {
      id: 'biz-k-h-3',
      question: `Egy diák így „bizonyította”, hogy $a < b \\Rightarrow a^2 < b^2$: *„Vegyük $a = 2, b = 3$, ekkor $4 < 9$. Ha $a = 1, b = 5$, akkor $1 < 25$. Tehát igaz.”* Melyik **ellenpélda** cáfolja az állítást?`,
      options: ['$a = 0,\\; b = 1$', '$a = -3,\\; b = 2$', '$a = 2,\\; b = 2$', '$a = -1,\\; b = -2$'],
      correctAnswer: 1,
      explanation: `Az $a = -3, b = 2$ esetben a feltétel teljesül ($-3 < 2$), de $a^2 = 9 > 4 = b^2$, tehát az állítás ($a^2 < b^2$) **hamis**! Az $a = 0, b = 1$ teljesíti az állítást ($0 < 1$); az $a = 2, b = 2$ és $a = -1, b = -2$ nem is teljesíti az $a < b$ feltételt.`,
      questionTypeBadge: 'Ellenpélda negatív számmal',
    },
    {
      id: 'biz-k-h-4',
      question: `Mennyi lehet egy **páratlan** egész szám négyzetének **8-cal való osztási maradéka**?`,
      options: ['Csak $1$', '$1$ vagy $5$', '$1$, $3$ vagy $7$', '$1$ vagy $3$'],
      correctAnswer: 0,
      explanation: `Legyen a páratlan szám $2k + 1$ ($k \\in \\mathbb{Z}$). Négyzete: $(2k + 1)^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1$. Mivel $k(k + 1)$ két szomszédos egész szorzata, biztosan páros, így $8 \\mid 4k(k + 1)$. Ezért $(2k + 1)^2$ **mindig 1 maradékot ad** 8-cal osztva!`,
      questionTypeBadge: 'Oszthatósági tétel',
    },
    {
      id: 'biz-k-h-5',
      question: `Tekintsük a következő levezetést:
1. Feltesszük, hogy $\\sqrt{x + 3} = -2$.
2. Mindkét oldalt négyzetre emelve: $x + 3 = 4$.
3. Ebből $x = 1$.

Mi a gond az $x = 1$ „megoldással”?`,
      options: [
        'A 2. lépésben rosszul emeltük négyzetre a $-2$-t.',
        'A négyzetre emelés **nem ekvivalens** átalakítás, hamis gyököt hozhat be; $x = 1$-re $\\sqrt{4} = 2 \\ne -2$.',
        'A 3. lépésben $x = 7$ jön ki.',
        'Nincs gond, $x = 1$ valóban megoldás.',
      ],
      correctAnswer: 1,
      explanation: `A négyzetre emelés ($A = B \\Rightarrow A^2 = B^2$) **nem megfordítható** (nem ekvivalens), mert a $-2$ és $+2$ négyzete is $4$. A gyök mindig nemnegatív, így $\\sqrt{x + 3} = -2$-nek **nincs valós megoldása**!`,
      questionTypeBadge: 'Ekvivalens lépések',
    },
    {
      id: 'biz-k-h-6',
      question: `Bizonyítani akarjuk, hogy *„minden 3-nál nagyobb prímszám 6-tal osztva 1 vagy 5 maradékot ad”*. Miért zárhatók ki a $0, 2, 3, 4$ maradékok?`,
      options: [
        'Mert $6k, 6k+2, 6k+4$ páros (osztható 2-vel), $6k+3$ pedig osztható 3-mal, és $p > 3$ miatt egyik sem lehet prím.',
        'Mert a 6 páros szám.',
        'Mert 2 és 3 nem prímszámok.',
        'Mert minden prímszám osztható 5-tel.',
      ],
      correctAnswer: 0,
      explanation: `Minden egész szám felírható $6k + r$ ($r \\in \\{0, 1, 2, 3, 4, 5\\}$) alakban. Ha $r \\in \\{0, 2, 4\\}$, akkor $2 \\mid 6k + r$; ha $r = 3$, akkor $3 \\mid 6k + 3$. Mivel $p > 3$, ezek valódi osztói lennének $p$-nek, így $p$ összetett lenne. Tehát csak $r = 1$ vagy $r = 5$ lehetséges.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'biz-k-h-7',
      question: `Melyik állítás **kontrapozíciója** annak, hogy *„ha $n^2$ páratlan, akkor $n$ is páratlan”*?`,
      options: [
        'Ha $n$ páratlan, akkor $n^2$ is páratlan.',
        'Ha $n$ páros, akkor $n^2$ is páros.',
        'Ha $n^2$ páros, akkor $n$ is páros.',
        'Ha $n$ páros, akkor $n^2$ páratlan.',
      ],
      correctAnswer: 1,
      explanation: `Az $A \\Rightarrow B$ állítás **kontrapozíciója** $\\neg B \\Rightarrow \\neg A$. Itt $A$: „$n^2$ páratlan”, $B$: „$n$ páratlan”, tehát $\\neg B$: „$n$ páros” és $\\neg A$: „$n^2$ páros”. Az 1. opció a megfordítás, a 3. az inverz ($\\neg A \\Rightarrow \\neg B$). A kontrapozíciót ($n = 2k \\Rightarrow n^2 = 4k^2$ páros) sokkal könnyebb bizonyítani!`,
      questionTypeBadge: 'Kontrapozíció',
    },
    {
      id: 'biz-k-h-8',
      question: `Egy kétjegyű számot és a számjegyeinek felcserélésével kapott kétjegyű számot **összeadjuk**. Melyik számmal osztható az összeg **minden esetben**?`,
      options: ['$9$-cel', '$11$-gyel', '$10$-zel', '$6$-tal'],
      correctAnswer: 1,
      explanation: `Legyen a szám $\\overline{ab} = 10a + b$, a fordítottja $\\overline{ba} = 10b + a$. Összegük: $(10a + b) + (10b + a) = 11(a + b)$, ami **mindig osztható 11-gyel**! (A **különbségük** osztható 9-cel: $9(a - b)$ – ezt keverik sokan össze.)`,
      questionTypeBadge: 'Helyiértékes bizonyítás',
    },
    {
      id: 'biz-k-h-9',
      question: `Melyik állítás **igaz** minden $a, b$ valós számra?`,
      options: [
        '$\\sqrt{a^2 + b^2} = a + b$',
        '$\\sqrt{a^2} = a$',
        '$a^2 + b^2 + 2 > 2a$',
        '$a^2 + b^2 + 1 \\ge 2a + 2b$',
      ],
      correctAnswer: 2,
      explanation: `Rendezzük a 3. opciót: $a^2 - 2a + 2 + b^2 = (a - 1)^2 + b^2 + 1 \\ge 1 > 0$, tehát $a^2 + b^2 + 2 > 2a$ **minden** valós $a, b$-re igaz! Ellenpéldák a többire: az 1.-re $a = 3, b = 4$ ($5 \\ne 7$); a 2.-ra $a = -3$ ($\\sqrt{9} = 3 \\ne -3$); a 4.-re $a = 1, b = 1$ ($3 \\ge 4$, hamis).`,
      questionTypeBadge: 'Egyenlőtlenség',
    },
    {
      id: 'biz-k-h-10',
      question: `Egy állítás igazolására egy diák a következőt írta: *„A $k$ szám 3-mal osztható, mert $k = 3m$, és a $3m$ osztható 3-mal.”* Mi a probléma ezzel, ha $k = 3m$ nem volt megadva a feltételekben?`,
      options: [
        'Helyes direkt bizonyítás.',
        'Körkörös érvelés: épp azt tette fel ($k = 3m$), amit bizonyítania kellett volna.',
        'Indirekt bizonyítás.',
        'Nullával osztott.',
      ],
      correctAnswer: 1,
      explanation: `A **körkörös érvelés** (petitio principii) klasszikus hibája, amikor a bizonyítandó állítást (vagy annak definícióját, itt $k = 3m$-et) feltételként használjuk fel. Mindig csak az adott feltételekből és ismert tételekből szabad kiindulni.`,
      questionTypeBadge: 'Logikai hiba',
    },
  ],

  cheatSheets: [
    {
      title: 'Axióma, definíció, tétel, sejtés',
      items: [
        'Axióma: bizonyítás nélkül elfogadott alapigazság.',
        'Definíció: új fogalom megállapodásszerű leírása (nem kell bizonyítani).',
        'Tétel: logikai lépésekkel bebizonyított állítás (A ⇒ B: feltétel ⇒ állítás).',
        'A megfordítás (B ⇒ A) nem automatikusan igaz; az ekvivalenciához (⇔) mindkét irány kell.',
      ],
    },
    {
      title: 'Példa és ellenpélda',
      items: [
        '„Minden x-re P(x)” → 1 ellenpélda cáfolja, véges sok példa NEM bizonyítja!',
        '„Létezik x, amelyre P(x)” → 1 jó példa bizonyítja!',
        'Az ellenpéldának teljesítenie kell a feltételt, de meg kell sértenie az állítást.',
        'Két független páratlan szám: 2a + 1 és 2b + 1 (különböző betűkkel!).',
      ],
    },
    {
      title: 'Direkt bizonyítási trükkök & csapdák',
      items: [
        'Oszthatóság: páros = 2k, páratlan = 2k + 1, szomszédosak = n, n+1, n+2; két szomszédos szorzata páros.',
        'Egyenlőtlenség: teljes négyzetté alakítás, mert t² ≥ 0 minden valós t-re.',
        'Ne ossz nullával (betűs osztónál vizsgáld a 0 esetet), és √(x²) = |x|!',
        'Körkörös érvelés tilos: ha az állításból indulsz ki, minden lépés legyen ekvivalens (⇔)!',
      ],
    },
  ],
};
