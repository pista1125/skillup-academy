import type { ExamType, LessonBlock } from '../../../types';
import {
  EratosthenesGrid,
  NumberThreeGroups,
  ParityPrimeDiagram,
  PrimeCheckSteps,
  PrimeSumParityCases,
  QuickCompositeFilters,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályosoknak szól)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const primekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a prímszámok gyakran **rejtett csapdaként** vagy **paritási gondolkodtatóként** jelennek meg: meg kell állapítani nagyobb két- vagy háromjegyű számokról, hogy prímek-e (vigyázva az 51, 57, 87, 91 típusú álprímekre), prímszámok összegéből, szorzatából kell kitalálni az ismeretlen tényezőket a **2** különleges szerepének felhasználásával, vagy több feltételnek megfelelő prímeket kell megkeresni és megszámolni.`,
    typicalTasks: [
      'Melyik szám prímszám az alábbiak közül: 51, 79, 87, 91, 93?',
      'Három különböző prímszám összege 22, a két kisebbik különbsége 5. Mekkora a három prímszám szorzata?',
      'Hány olyan kétjegyű prímszám van, amelynek a számjegyeit felcserélve is prímszámot kapunk?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén biztosan kell ismerni a prímszámok és az összetett számok fogalmát, az **1** és a **2** különleges szerepét, valamint a prímszámokat **50-ig**. Gyakori kérdés, hogy adott számok közül válaszd ki a prímeket (vigyázva az 1-re, a 2-re, a 39-re és a 49-re!), írj fel egy páros számot két prím összegeként, vagy találj ki két prímet az összegükből és a különbségükből.`,
    typicalTasks: [
      'Sorold fel a 20 és 40 közé eső prímszámokat!',
      'Két prímszám összege 29. Melyik ez a két prímszám?',
      'Írd fel a 36-ot két prímszám összegeként minden lehetséges módon!',
    ],
  },

  // ── 1. Alapfeladatok ───────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Csoportosítás: 1, prím vagy összetett?',
    difficulty: 1,
    basedOn: 'Mi a prímszám és mi az összetett szám?',
    problem: `Csoportosítsd az alábbi számokat: **1, 2, 9, 13, 15, 19, 21, 27, 29**!
a) Melyek a prímszámok?
b) Melyek az összetett számok?
c) Melyik szám nem tartozik egyik csoportba sem, és miért?`,
    figure: <NumberThreeGroups />,
    steps: [
      { text: `Nézzük meg egyesével az osztókat! Az **1**-nek csak egyetlen osztója van (önmaga), ezért **sem nem prím, sem nem összetett**.` },
      { text: `A **2** osztói az 1 és a 2 (2 osztó → **prím**). Ugyanígy a **13**, a **19** és a **29** is csak 1-gyel és önmagával osztható (**prímek**).` },
      { text: `A többieknek van más osztójuk is: $9 = 3 \\cdot 3$, $15 = 3 \\cdot 5$, $21 = 3 \\cdot 7$, $27 = 3 \\cdot 9$, tehát ezek mind **összetett számok**.` },
    ],
    answer: `a) 2, 13, 19, 29; b) 9, 15, 21, 27; c) az 1 (csak 1 osztója van).`,
  },
  {
    type: 'example',
    title: 'Prímszámok 30 és 50 között',
    difficulty: 1,
    basedOn: 'Eratoszthenész szitája és a prímszámok listája',
    levels: HATODIK,
    problem: `a) Írd le a **30 és 50 közé** eső összes prímszámot!
b) Hány prímszám van ebben a tartományban?
c) Melyik az egyetlen **ikerprím-pár** 30 és 50 között?`,
    steps: [
      { text: `A 30 és 50 közötti páros számok mind összetettek (oszthatók 2-vel), az 5-re végződők (35, 45) oszthatók 5-tel. A maradék páratlan jelöltek: 31, 33, 37, 39, 41, 43, 47, 49.` },
      {
        text: `Szűrjük ki a 3-mal és 7-tel oszthatókat: $33 = 3 \\cdot 11$, $39 = 3 \\cdot 13$, $49 = 7 \\cdot 7$. Marad: **31, 37, 41, 43, 47**.`,
        figure: <EratosthenesGrid max={50} highlightNumbers={[31, 37, 41, 43, 47]} title="30 és 50 közötti prímszámok" />,
      },
      { text: `Ezek száma **5 darab**. Közülük a **41 és 43** különbsége 2, tehát ez az egyetlen ikerprím-pár ebben a sávban.` },
    ],
    answer: `a) 31, 37, 41, 43, 47; b) 5 darab; c) (41, 43).`,
  },
  {
    type: 'example',
    title: 'Prímség eldöntése 100-ig: 79, 87, 91, 97',
    difficulty: 1,
    basedOn: 'Prímség gyors eldöntése',
    levels: NYOLCADIK,
    problem: `Döntsd el az alábbi négy számról, hogy prímszám-e vagy összetett: **79, 87, 91, 97**! Ha összetett, add meg egy nem triviális osztóját is!`,
    steps: [
      { text: `100-ig elég a **2, 3, 5, 7** prímszámokkal ellenőrizni az oszthatóságot (mivel $11^2 = 121 > 100$). Mind a négy szám páratlan és nem 5-re végződik, így a 2 és az 5 kiesik.` },
      { text: `**79:** jegyösszege $7 + 9 = 16$ (nem osztható 3-mal). 7-tel osztva: $79 = 70 + 9$, maradék 2. Egyik sem osztja → **79 prím**.` },
      { text: `**87:** jegyösszege $8 + 7 = 15$, ez osztható 3-mal! Valóban: $87 = 3 \\cdot 29$ → **összetett**.` },
      {
        text: `**91:** jegyösszege $9 + 1 = 10$ (3 nem osztja), de 7-tel: $91 = 70 + 21 = 7 \\cdot 13$ → **összetett**.`,
        figure: (
          <PrimeCheckSteps
            targetLabel="91"
            boundLabel="Elég a 2, 3, 5, 7 próba"
            checks={[
              { p: 2, status: 'no', note: 'páratlan' },
              { p: 3, status: 'no', note: '9+1 = 10' },
              { p: 5, status: 'no', note: '1-re végz.' },
              { p: 7, status: 'yes', note: '7 · 13' },
            ]}
            verdict="91 = 7 · 13 → összetett"
            verdictTone="composite"
          />
        ),
      },
      { text: `**97:** jegyösszege $9 + 7 = 16$ (3 nem osztja). 7-tel: $97 = 70 + 27$, maradék 6. Egyik sem osztja → **97 prím**.` },
    ],
    answer: `79 és 97 prímszám; 87 (= 3 · 29) és 91 (= 7 · 13) összetett.`,
  },
  {
    type: 'example',
    title: 'Két prím összege és különbsége',
    difficulty: 1,
    basedOn: 'Paritás prímekkel: a 2-es kulcsszerepe',
    problem: `a) Két prímszám összege **25**. Melyik ez a két prímszám?
b) Két prímszám különbsége **17**. Melyik ez a két prímszám?`,
    figure: (
      <ParityPrimeDiagram
        left="2"
        op="+"
        right="páratlan prím"
        result="páratlan"
        caption="Páratlan összegnél vagy különbségnél az egyik prím biztosan 2!"
      />
    ),
    steps: [
      { text: `**a)** A 25 **páratlan** szám. Két 2-nél nagyobb prím (két páratlan szám) összege mindig páros lenne, tehát az egyik prímnek **2**-nek kell lennie.` },
      { text: `A másik prím: $25 - 2 = 23$. Ellenőrzés: a 2 és a 23 is prímszám, $2 + 23 = 25$. ✓` },
      { text: `**b)** A 17 szintén **páratlan**, ezért a két prím egyike páros, a másik páratlan. A kisebbik prímszám tehát **2** (mert 2-nél kisebb prím nincs).` },
      { text: `A nagyobbik prím: $2 + 17 = 19$. Ellenőrzés: a 2 és a 19 is prím, $19 - 2 = 17$. ✓` },
    ],
    answer: `a) 2 és 23; b) 2 és 19.`,
  },

  // ── 2. Közepes feladatok ───────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Álprímek kiszűrése',
    difficulty: 2,
    basedOn: 'Mikor biztosan összetett egy szám? (végződés, számjegyösszeg, szorzat)',
    levels: HATODIK,
    problem: `Zsombor leírta hat páratlan számot, és azt állítja, hogy mindegyik prímszám: **27, 39, 47, 49, 51, 57**.
a) Melyik az az **egyetlen** szám a listából, amelyik tényleg prímszám?
b) A többi ötről mutasd meg, milyen két 1-nél nagyobb szám szorzatára bontható!`,
    figure: <QuickCompositeFilters highlight="sum3" />,
    steps: [
      { text: `Vizsgáljuk meg az oszthatóságot 3-mal (jegyösszeggel) és 7-tel!` },
      { text: `**3-mal oszthatók:**
- $27$: $2 + 7 = 9$, tehát $27 = 3 \\cdot 9$;
- $39$: $3 + 9 = 12$, tehát $39 = 3 \\cdot 13$;
- $51$: $5 + 1 = 6$, tehát $51 = 3 \\cdot 17$;
- $57$: $5 + 7 = 12$, tehát $57 = 3 \\cdot 19$.` },
      { text: `**7-tel osztható:** $49 = 7 \\cdot 7$.` },
      { text: `**47:** jegyösszege $4 + 7 = 11$ (nem osztható 3-mal), 7-tel maradékot ad ($7 \\cdot 6 = 42$). Sem a 2, 3, 5, 7 nem osztja, tehát **47 prímszám**!` },
    ],
    answer: `a) 47; b) 27 = 3 · 9, 39 = 3 · 13, 49 = 7 · 7, 51 = 3 · 17, 57 = 3 · 19.`,
  },
  {
    type: 'example',
    title: 'Prímség vizsgálata 100 fölött: 127 és 143',
    difficulty: 2,
    basedOn: 'Prímség gyors eldöntése',
    levels: NYOLCADIK,
    problem: `Döntsd el a **127**-ről és a **143**-ról, hogy prím-e vagy összetett! Indokold, meddig kell ellenőrizni a prímszámokat!`,
    steps: [
      { text: `Mindkét szám kisebb mint $13^2 = 169$ (mert $12^2 = 144 > 143$ és $11^2 = 121 < 127$). Ezért mindkettőnél elég a **11-nél nem nagyobb prímszámokkal** próbálkozni: **2, 3, 5, 7, 11**.` },
      { text: `**127:** páratlan (2 nem osztja); jegyösszege $1+2+7=10$ (3 nem osztja); 7-re végződik (5 nem osztja); $127 = 70 + 57$ (7 nem osztja); $127 = 11 \\cdot 11 + 6$ (11 nem osztja). Mivel egyik prím sem osztja 11-ig, a **127 prímszám**.` },
      { text: `**143:** 2, 3 ($1+4+3=8$), 5 és 7 ($143 = 140 + 3$) nem osztja. Viszont **11-gyel**: $143 = 110 + 33 = 11 \\cdot 13$. Tehát a **143 összetett szám**!` },
    ],
    answer: `Elég a 2, 3, 5, 7, 11 prímekkel próbálni; a 127 prímszám, a 143 = 11 · 13 összetett.`,
  },
  {
    type: 'example',
    title: 'Páros szám felírása két prím összegeként',
    difficulty: 2,
    basedOn: 'Prímszámok összege és különbsége (Goldbach-jellegű felvételi trükkök)',
    problem: `Írd fel a **36**-ot két prímszám összegeként **minden lehetséges módon** (az összeadandók sorrendje nem számít)!`,
    steps: [
      { text: `Haladjunk sorban a prímszámokon legfeljebb a 36 feléig, vagyis **18-ig**: 2, 3, 5, 7, 11, 13, 17.` },
      {
        text: `Nézzük meg mindegyik párját ($36 - p$):
- $2 + 34$ (34 összetett, páros)
- $3 + 33$ (33 = 3 · 11, összetett)
- **$5 + 31$** ✓ (mindkettő prím)
- **$7 + 29$** ✓ (mindkettő prím)
- $11 + 25$ (25 = 5 · 5, összetett)
- **$13 + 23$** ✓ (mindkettő prím)
- **$17 + 19$** ✓ (mindkettő prím)`,
      },
      { text: `A következő prím a 19 lenne, ami már $19 + 17$, vagyis az előző pár fordítottja. Így pontosan **4 különböző** felbontást találtunk.` },
    ],
    answer: `4 módon: 5 + 31, 7 + 29, 13 + 23 és 17 + 19.`,
  },
  {
    type: 'example',
    title: 'Prímek alkotása számjegyekből',
    difficulty: 2,
    basedOn: 'Eratoszthenész szitája és a prímszámok listája',
    levels: HATODIK,
    problem: `Az **1, 2, 3, 7** számjegyekből (ismétlés nélkül) kétjegyű számokat készítünk.
a) Hány kétjegyű szám készíthető összesen?
b) Ezek közül melyek **prímszámok**?`,
    steps: [
      { text: `**a)** Az első jegy 4-féle, a második a maradék 3-ból választható: $4 \\cdot 3 = 12$ kétjegyű szám van.` },
      { text: `**b)** A prímszám nem végződhet 2-re (mert akkor páros és nagyobb 2-nél), tehát a 2 csak az első helyen állhat. Nézzük az összes lehetőséget:
- 1-gyel kezdődők: 12 (páros), **13** ✓, **17** ✓
- 2-vel kezdődők: 21 ($3 \\cdot 7$), **23** ✓, 27 ($3 \\cdot 9$)
- 3-mal kezdődők: **31** ✓, 32 (páros), **37** ✓
- 7-tel kezdődők: **71** ✓, 72 (páros), **73** ✓` },
      { text: `Összesen **7 darab** kétjegyű prímszámot kapunk.` },
    ],
    answer: `a) 12 kétjegyű szám; b) 7 darab prímszám: 13, 17, 23, 31, 37, 71, 73.`,
  },
  {
    type: 'example',
    title: 'Mírp számok (tükörprímek) két jeggyel',
    difficulty: 2,
    basedOn: 'Ikerprímek és szisztematikus keresés',
    levels: NYOLCADIK,
    problem: `Olyan kétjegyű prímszámokat keresünk, amelyek számjegyeit felcserélve egy **másik** prímszámot kapunk (ezeket *mírp számoknak* nevezzük).
a) Miért csak az **1, 3, 7, 9** számjegyekből állhat egy ilyen szám?
b) Sorold fel az összes ilyen kétjegyű prímszámot!`,
    steps: [
      { text: `**a)** Egy kétjegyű prím utolsó jegye csak páratlan lehet és nem lehet 5 (különben osztható 2-vel vagy 5-tel), vagyis az egyesek helyén csak **1, 3, 7 vagy 9** állhat. Mivel a megfordított szám is kétjegyű prím, annak az utolsó jegye — vagyis az eredeti szám **első jegye** — szintén csak 1, 3, 7 vagy 9 lehet.` },
      { text: `**b)** Mivel különböző prímszámot kell kapnunk, a két jegy nem lehet azonos (a 11 kiesik). Vizsgáljuk a 6 lehetséges számjegypárt:
- **1 és 3:** 13 és 31 — mindkettő prím! ✓
- **1 és 7:** 17 és 71 — mindkettő prím! ✓
- **1 és 9:** 19 prím, de $91 = 7 \\cdot 13$ összetett ✗
- **3 és 7:** 37 és 73 — mindkettő prím! ✓
- **3 és 9:** $39 = 3 \\cdot 13$ összetett ✗
- **7 és 9:** 79 és 97 — mindkettő prím! ✓` },
      { text: `Így pontosan 4 pár, vagyis **8 darab** ilyen kétjegyű prímszám van.` },
    ],
    answer: `a) Mindkét jegynek páratlannak és 5-től különbözőnek kell lennie; b) 13, 17, 31, 37, 71, 73, 79, 97 (8 db).`,
  },

  // ── 3. Felvételi szintű feladatok ──────────────────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Prímszámok összege és különbsége láncban',
    difficulty: 3,
    basedOn: 'Paritás prímekkel: a 2-es kulcsszerepe',
    levels: HATODIK,
    problem: `Három prímszámot gondoltunk ki: $p$, $q$ és $r$. Tudjuk, hogy:
- $p + q = 31$
- $q - r = 10$
Mekkora $p$, $q$ és $r$?`,
    steps: [
      { text: `Az első egyenletből $p + q = 31$, ami **páratlan**! Két prímszám összege csak úgy lehet páratlan, ha az egyikük **2**, a másik pedig $31 - 2 = 29$ (ami prím).` },
      { text: `Tehát $p$ és $q$ egyik értéke 2, a másik 29. Nézzük meg a második feltételt: $q - r = 10$. Ha $q = 2$ lenne, akkor $2 - r = 10$, ami pozitív $r$-re lehetetlen.` },
      { text: `Ezért biztosan **$q = 29$** és **$p = 2$**. Ebből $r = 29 - 10 = 19$, ami szintén prímszám! Ellenőrzés: $2 + 29 = 31$, $29 - 19 = 10$, és 2, 29, 19 mind prímszámok. ✓` },
    ],
    answer: `$p = 2$, $q = 29$, $r = 19$.`,
  },
  {
    type: 'example',
    title: 'Három különböző prímszám összege és szorzata',
    difficulty: 3,
    basedOn: 'Paritás prímekkel: a 2-es kulcsszerepe',
    problem: `Három **különböző** prímszám összege **22**. A két kisebbik prímszám különbsége **5**.
a) Mekkora a három prímszám?
b) Mennyi a szorzatuk?`,
    steps: [
      { text: `**a)** Három prímszám összege **22**, ami **páros**. Ha mindhárom prím páratlan lenne, akkor az összegük is páratlan lenne! Mivel a három prím különböző, csak **egy** lehet páros — mégpedig a **2**, amely egyben a legkisebb is közülük.` },
      { text: `A két kisebbik prím különbsége 5, tehát a középső prím: $2 + 5 = 7$ (prím ✓).` },
      { text: `A legnagyobb prím: $22 - 2 - 7 = 13$ (prím ✓). A három prímszám tehát a **2, 7, 13**.` },
      { text: `**b)** Szorzatuk: $2 \\cdot 7 \\cdot 13 = 14 \\cdot 13 = 182$.` },
    ],
    answer: `a) 2, 7 és 13; b) 182.`,
  },
  {
    type: 'example',
    title: 'A p, p + 2, p + 4 prímhármas',
    difficulty: 3,
    basedOn: 'Ikerprímek és szisztematikus keresés',
    levels: HATODIK,
    problem: `Olyan $p$ prímszámot keresünk, amelyre $p$, $p + 2$ és $p + 4$ **mindhárman prímszámok**.
a) Próbáld ki az első néhány prímszámot ($p = 2, 3, 5, 7, 11$)! Melyik jó?
b) Miért nem létezhet másik ilyen prímhármas 3 fölött?`,
    steps: [
      {
        text: `**a)** Próbáljuk végig:
- $p = 2$: $2, 4, 6$ (a 4 és a 6 összetett) ✗
- $p = 3$: **$3, 5, 7$** (mindhárom prím!) ✓
- $p = 5$: $5, 7, 9$ ($9 = 3 \\cdot 3$) ✗
- $p = 7$: $7, 9, 11$ ($9 = 3 \\cdot 3$) ✗
- $p = 11$: $11, 13, 15$ ($15 = 3 \\cdot 5$) ✗`,
      },
      { text: `**b)** Figyeld meg a 3-mal való osztási maradékokat! Ha $p > 3$ prímszám, akkor nem osztható 3-mal, így 3-mal osztva vagy **1**, vagy **2** a maradéka:
- ha $p$ maradéka **1**, akkor $p + 2$ maradéka $1 + 2 = 3$, tehát $p + 2$ osztható **3**-mal (és nagyobb 3-nál, így összetett);
- ha $p$ maradéka **2**, akkor $p + 4$ maradéka $2 + 4 = 6$, tehát $p + 4$ osztható **3**-mal (összetett).` },
      { text: `Tehát a **3, 5, 7** az **egyetlen** ilyen prímhármas!` },
    ],
    answer: `a) Csak a p = 3 jó (3, 5, 7); b) mert 3 fölött a p, p + 2, p + 4 közül az egyik mindig osztható 3-mal.`,
  },
  {
    type: 'example',
    title: 'Kétjegyű mírp és két prímszám különbsége négyzetekkel',
    difficulty: 3,
    basedOn: 'Ikerprímek és szisztematikus keresés',
    levels: NYOLCADIK,
    problem: `a) Egy kétjegyű prímszám számjegyeinek összege **10**, és a számjegyeit felcserélve is prímszámot kapunk. Melyik lehet ez a szám?
b) Keress két olyan prímszámot ($p > q$), amelyek négyzetének különbsége **24**, azaz $p^2 - q^2 = 24$!`,
    steps: [
      { text: `**a)** A számjegyek összege 10, és mivel maga a szám és a megfordítottja is kétjegyű prím, mindkét számjegy csak az **1, 3, 7, 9** közül kerülhet ki. Ezekből 10-et csak az $1 + 9$ és a $3 + 7$ ad:` },
      { text: `- **1 és 9:** 19 prím, de $91 = 7 \\cdot 13$ összetett, így sem a 19, sem a 91 nem jó.
- **3 és 7:** mind a **37**, mind a **73** prímszám! Tehát a keresett szám a **37** vagy a **73**.` },
      { text: `**b)** Szorzat alakban: $p^2 - q^2 = (p - q)(p + q) = 24$. Ha $q = 2$, akkor $p^2 = 28$, ami nem négyzetszám. Így $p$ és $q$ is **páratlan prím**, tehát $p - q$ és $p + q$ is **páros**!` },
      { text: `A 24 felbontásai két páros tényezőre ($p - q < p + q$):
- $2 \\cdot 12$: $p - q = 2$ és $p + q = 12 \\implies 2p = 14 \\implies p = 7$, $q = 5$ (mindkettő prím! $7^2 - 5^2 = 49 - 25 = 24$ ✓).
- $4 \\cdot 6$: $p - q = 4$ és $p + q = 6 \\implies 2p = 10 \\implies p = 5$, $q = 1$ (az 1 nem prím ✗).` },
    ],
    answer: `a) 37 vagy 73; b) p = 7 és q = 5.`,
  },
  {
    type: 'example',
    title: 'Három prímszám összege páros — a 2-es kényszerítő ereje',
    difficulty: 3,
    basedOn: 'Prímszámok összege és különbsége (Goldbach-jellegű felvételi trükkök)',
    problem: `a) Három **különböző** prímszám összege **38**, és a két nagyobbik prím ikerprím-párt alkot. Melyik ez a három prímszám?
b) Három prímszám (lehetnek egyenlők is) összege **24**, és a szorzatuk **0-ra végződik**. Melyik lehet ez a három prímszám?`,
    figure: <PrimeSumParityCases highlightCase="three-even" />,
    steps: [
      { text: `**a)** A 38 **páros** szám. Három páratlan szám összege páratlan lenne, ezért a három különböző prímszám között lennie kell egy **páros prímnek** — ez csak a **2** lehet.` },
      { text: `A két nagyobbik prím összege így $38 - 2 = 36$. Mivel ikerprímek, különbségük **2**, vagyis $q + (q + 2) = 36 \\implies 2q = 34 \\implies q = 17$, a nagyobbik pedig $17 + 2 = 19$. Mindkettő prím! ✓` },
      { text: `**b)** Ha három egész szám szorzata **0-ra végződik**, akkor a szorzat osztható $10 = 2 \\cdot 5$-tel. Mivel a három tényező prímszám, közöttük kötelezően szerepel a **2** és az **5** is!` },
      { text: `A harmadik prím tehát: $24 - 2 - 5 = 17$, amely valóban prímszám! Ellenőrzés: $2 + 5 + 17 = 24$, és $2 \\cdot 5 \\cdot 17 = 170$ (0-ra végződik). ✓` },
    ],
    answer: `a) 2, 17 és 19; b) 2, 5 és 17.`,
  },
  {
    type: 'example',
    title: 'Prímség eldöntése √n-ig nagyobb számoknál',
    difficulty: 3,
    basedOn: 'Prímség gyors eldöntése',
    levels: NYOLCADIK,
    problem: `Döntsd el az alábbi négy számról, hogy prímszám-e vagy összetett: **167, 187, 221, 247**!
Add meg, mely prímszámokig elég ellenőrizni, az összetetteket pedig írd fel két prím szorzataként!`,
    steps: [
      { text: `A **167**-nél $13^2 = 169 > 167$, ezért elég **11-ig** ($2, 3, 5, 7, 11$) próbálni. A **187, 221, 247** számok mind kisebbek $17^2 = 289$-nél, így elég **13-ig** ($2, 3, 5, 7, 11, 13$) vizsgálni az oszthatóságot.` },
      { text: `**167:** páratlan ($2$ ✗); jegyösszege $1+6+7=14$ ($3$ ✗); $7$-re végződik ($5$ ✗); $167 = 140 + 27$ ($7$ ✗); $167 = 110 + 57$ ($11$ ✗). Egyik sem osztja 11-ig → **167 prímszám**!` },
      { text: `**187:** $2, 3, 5, 7$ ($187 = 140 + 47$) nem osztja, de $11$-gyel: $187 = 110 + 77 = 11 \\cdot 17$ → **összetett**.` },
      {
        text: `**221:** $2, 3, 5, 7$ ($221 = 210 + 11$), $11$ ($221 = 220 + 1$) nem osztja, viszont $13$-mal: $221 = 130 + 91 = 13 \\cdot 10 + 13 \\cdot 7 = 13 \\cdot 17$ → **összetett**!`,
        figure: (
          <PrimeCheckSteps
            targetLabel="221 = ?"
            boundLabel="15² = 225 > 221 → elég: 2..13"
            checks={[
              { p: 3, status: 'no', note: '2+2+1 = 5' },
              { p: 7, status: 'no', note: '210 + 11' },
              { p: 11, status: 'no', note: '220 + 1' },
              { p: 13, status: 'yes', note: '13 · 17' },
            ]}
            verdict="221 = 13 · 17 → ÖSSZETETT!"
            verdictTone="composite"
          />
        ),
      },
      { text: `**247:** $2, 3$ ($2+4+7=13$), $5, 7$ ($247 = 210 + 37$), $11$ ($247 = 220 + 27$) nem osztja, de $13$-mal: $247 = 260 - 13 = 13 \\cdot 19$ → **összetett**!` },
    ],
    answer: `167 prímszám; 187 = 11 · 17, 221 = 13 · 17, 247 = 13 · 19 (összetettek).`,
  },

  // ── 4. Tipikus hibák ──────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Az 1-et is beleszámolja a prímek közé',
    wrong: `„A 10-nél kisebb prímszámok összege $1 + 2 + 3 + 5 + 7 = 18$.”`,
    why: `Az **1 nem prímszám** (csak 1 osztója van, a prímnek pedig pontosan 2 különböző osztója van).`,
    right: `A 10-nél kisebb prímszámok: 2, 3, 5, 7; összegük $2 + 3 + 5 + 7 = 17$.`,
  },
  {
    type: 'mistake',
    title: 'Megfeledkezik a 2-ről, mint egyetlen páros prímről',
    wrong: `„Ha két prím összege 27, akkor nincs megoldás, mert két prím összege mindig páros.”`,
    why: `Csak a 2-nél nagyobb prímek páratlanok! A **2** páros prímszám, ezért $2 + \\text{páratlan prím} = \\text{páratlan}$.`,
    right: `Ha $p + q = 27$, az egyik prím a **2**, a másik $27 - 2 = 25$ — itt most valóban nincs megoldás, mert a 25 összetett ($5 \\cdot 5$), de például 29-re van: $2 + 27$ nem, 31-re: $2 + 29 = 31$ ✓! Mindig ellenőrizd a 2-t!`,
  },
  {
    type: 'mistake',
    title: 'Álprímet (51, 57, 87, 91) prímnek néz',
    wrong: `„A 51 és a 91 prímszámok, mert nem oszthatók sem 2-vel, sem 5-tel, sem 9-cel.”`,
    why: `A prímséghez a **3-mal** és a **7-tel** való oszthatóságot is ellenőrizni kell (a 3-mal osztható szám nem biztos, hogy 9-cel is osztható!).`,
    right: `$51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$, $87 = 3 \\cdot 29$, $91 = 7 \\cdot 13$ — mind összetett számok!`,
  },
  {
    type: 'mistake',
    title: '„1, 3, 7 vagy 9-re végződik, tehát biztosan prím”',
    wrong: `„A 111, a 119 és a 143 prímszám, mert egyik sem páros, és egyik sem 5-re végződik.”`,
    why: `Az 1, 3, 7 vagy 9 végződés **csak** a 2-vel és az 5-tel való oszthatóságot zárja ki. A **3-mal**, **7-tel**, **11-gyel**, **13-mal** való oszthatóságot ettől még ellenőrizni kell!`,
    right: `$111 = 3 \\cdot 37$, $119 = 7 \\cdot 17$, $143 = 11 \\cdot 13$ — mindhárom **összetett** szám!`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés: jegyösszeg, aztán 7-tel osztás',
    body: `Ha egy 100 alatti páratlan számról el akarod dönteni, hogy prím-e, nézd meg az utolsó jegyét (ne legyen 5), majd add össze a jegyeit (ne legyen osztható 3-mal), végül vonj ki belőle 70-et vagy 49-et vagy 21-et, hogy lásd, osztható-e 7-tel (pl. $91 - 70 = 21$, tehát $91 = 7 \\cdot 13$). Ha egyik sem osztja, a szám **biztosan prím**!`,
  },
  {
    type: 'tip',
    title: 'Páratlan összeg/különbség → azonnal próbáld a 2-t!',
    body: `Amint egy prímszámos feladatban azt látod, hogy két prím összege vagy különbsége **páratlan**, vagy három prím összege **páros**, ne találgass! Azonnal tudod, hogy a **2** biztosan köztük van — ezzel egy ismeretlen rögtön eltűnik.`,
  },

  // ── 5. Így jöhet a felvételin ──────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Prímszámok 50-ig, álprím és két prím összege',
    points: 5,
    levels: HATODIK,
    problem: `a) Írd fel az alábbi számok közül csak a **prímszámokat**: 1, 2, 19, 27, 39, 43, 49, 51!
b) Két prímszám összege **45**, különbségük pedig **41**. Melyik ez a két prímszám?
c) Melyik az a legkisebb kétjegyű prímszám, amelyet ha megfordítunk (felcseréljük a számjegyeit), **összetett** számot kapunk?`,
    steps: [
      { text: `**a)** Az 1 nem prím. A $27 = 3 \\cdot 9$, $39 = 3 \\cdot 13$, $49 = 7 \\cdot 7$, $51 = 3 \\cdot 17$ mind összetettek. A valódi prímek: **2, 19, 43**.` },
      { text: `**b)** Mivel a két prím összege **45** (páratlan), az egyikük biztosan **2**! A másik prím: $45 - 2 = 43$. Ellenőrzés a különbséggel: $43 - 2 = 41$ ✓, és a 43 valóban prím.` },
      { text: `**c)** Nézzük sorban a legkisebb kétjegyű prímeket:
- 11 → megfordítva 11 (prím ✗)
- 13 → megfordítva 31 (prím ✗)
- 17 → megfordítva 71 (prím ✗)
- **19** → megfordítva **91** $= 7 \\cdot 13$ (összetett! ✓).
*(Megjegyzés: ha az 50-ig ismert prímek közül az 19 után a 23-at nézzük: $23 \\to 32$, de a 19 kisebb nála!)*` },
    ],
    answer: `a) 2, 19, 43; b) 2 és 43; c) 19 (mivel 91 = 7 · 13 összetett).`,
    scoring: [
      `a) 2 pont: pontosan a három prím (2, 19, 43) kiválasztásáért (minden hiba vagy hiány −1 pont, minimum 0).`,
      `b) 2 pont: 1 pont a 2 felismeréséért (paritási indoklással vagy próbaellenőrzéssel), 1 pont a 2 és 43 megadásáért.`,
      `c) 1 pont: 19 megadásáért (ha a 23-at írja a 91 félreértése miatt, 0 pont).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Prímség ellenőrzése, három prím és számképzés',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Döntsd el, melyik prímszám és melyik összetett: **87, 89, 91, 113**! Az összetetteket írd fel két 1-nél nagyobb egész szám szorzataként!
b) Három különböző prímszám összege **32**. A két nagyobbik prím különbsége **8**. Add meg a három prímszámot!
c) Hány olyan kétjegyű prímszám van, amelynek mindkét számjegye **páratlan prímszám** (tehát 3, 5 vagy 7)?`,
    steps: [
      {
        text: `**a)** 113-ig is elég a 2, 3, 5, 7 prímszámokkal ellenőrizni (mivel $11^2 = 121 > 113$):
- $87 = 3 \\cdot 29$ (jegyösszege $8+7=15$) → **összetett**;
- **89**: 2, 3 ($8+9=17$), 5, 7 ($89 = 70+19$) nem osztja → **prím**;
- $91 = 7 \\cdot 13$ ($91 = 70+21$) → **összetett**;
- **113**: 2, 3 ($1+1+3=5$), 5, 7 ($113 = 70+42+1$) nem osztja → **prím**.`,
      },
      { text: `**b)** Három különböző prím összege **32** (páros). Ha mindhárom páratlan lenne, az összegük páratlan lenne; tehát a legkisebb prím biztosan **2**. A másik két prím összege $32 - 2 = 30$, különbségük 8.` },
      { text: `A középső prím: $(30 - 8) : 2 = 11$, a legnagyobb: $11 + 8 = 19$. Ellenőrzés: 2, 11 és 19 mind prímszámok, $2 + 11 + 19 = 32$, és $19 - 11 = 8$. ✓` },
      {
        text: `**c)** A szóba jövő számjegyek: 3, 5, 7. Kétjegyű prím nem végződhet 5-re (különben osztható 5-tel), és a két azonos jegyű számok ($33, 55, 77$) oszthatók 11-gyel. Maradnak:
- 3-ra végződők: **53** ✓, **73** ✓;
- 7-re végződők: **37** ✓, $57 = 3 \\cdot 19$ (összetett ✗).
Tehát pontosan **3 darab** ilyen prímszám van: 37, 53 és 73.`,
      },
    ],
    answer: `a) 89 és 113 prím; 87 = 3 · 29, 91 = 7 · 13; b) 2, 11 és 19; c) 3 darab (37, 53, 73).`,
    scoring: [
      `a) 2 pont: mind a négy szám helyes besorolása és a két összetett szám felbontása (3 helyes: 1 pont).`,
      `b) 2 pont: 1 pont a 2 felismeréséért paritással, 1 pont a 2, 11, 19 megadásáért.`,
      `c) 2 pont: 1 pont a szűkítésért (az 57 kizárásával), 1 pont a helyes darabszámért és felsorolásért (3 darab: 37, 53, 73).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
