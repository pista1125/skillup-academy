import type { PracticeQuizSet } from '../../../../types';
import { DivisorPairsArc, MultipleJumpLine, RemainderCycleWheel } from '../figures';

/**
 * 3.5 Osztó és többszörös – gyakorló kvíz a 8. osztályosoknak (9. évfolyamra felvételi, '9-osztaly').
 */
export const osztoTobbszorosQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'oszt8-e-1',
      question: `Az alábbiak közül melyik számnak van **páratlan számú** pozitív osztója?`,
      options: ['48', '50', '64', '72'],
      correctAnswer: 2,
      explanation: `Egy pozitív egész számnak pontosan akkor van páratlan sok osztója, ha **négyzetszám**. A $64 = 8^2$ osztói: 1, 2, 4, 8, 16, 32, 64 (7 darab).`,
      questionTypeBadge: 'Osztók paritása',
    },
    {
      id: 'oszt8-e-2',
      question: `Melyik kétjegyű számnak van **pontosan 3** pozitív osztója?`,
      options: ['16', '25', '36', '18'],
      correctAnswer: 1,
      explanation: `Pontosan 3 osztója a prímszámok négyzeteinek van ($1, p, p^2$). A **25** ($5^2$) osztói: 1, 5, 25 (3 darab).`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'oszt8-e-3',
      question: `Hány darab **5-tel osztható** pozitív egész szám van **1-től 120-ig** (120-at is beleértve)?`,
      options: ['23', '24', '25', '20'],
      correctAnswer: 1,
      explanation: `Az osztás egész része adja meg a darabszámot: $120 : 5 = \\mathbf{24}$ darab ($1 \\cdot 5$-től $24 \\cdot 5$-ig).`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszt8-e-4',
      question: `Ha ma **hétfő** van, milyen nap lesz **10 nap múlva**?`,
      options: ['kedd', 'szerda', 'péntek', 'csütörtök'],
      correctAnswer: 3,
      explanation: `$10 : 7 = 1$, maradék **3**. Egy teljes hét után újra hétfő van, majd 3 napot lépünk előre: kedd, szerda, **csütörtök**.`,
      questionTypeBadge: 'Ciklikus maradék',
      figure: (
        <RemainderCycleWheel
          labels={['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V']}
          startIndex={0}
          centerTitle="7 napos hét"
          centerSub="Hétfő + 10 nap → ?"
          maxWidth={280}
        />
      ),
    },
    {
      id: 'oszt8-e-5',
      question: `Melyik állítás **igaz** a **0** és az **1** oszthatósági viszonyairól?`,
      options: [
        'A 0 osztója az 1-nek.',
        'Az 1 minden egész számnak többszöröse.',
        'A 0 minden nemnulla egész számnak többszöröse.',
        'Az 1-nek 2 pozitív osztója van.',
      ],
      correctAnswer: 2,
      explanation: `Minden $n \\neq 0$ esetén $0 = 0 \\cdot n$, tehát a **0 minden nemnulla egész számnak többszöröse** (de 0-val nem osztunk, így nem osztója semminek).`,
      questionTypeBadge: 'Elmélet',
    },
    {
      id: 'oszt8-e-6',
      question: `Egy $a$ egész számra teljesül, hogy $a = 14 \\cdot 6 + 5$. Mennyi a maradék, ha $a$-t **6-tal** osztjuk el?`,
      options: ['1', '5', '6', '2'],
      correctAnswer: 1,
      explanation: `Mivel $0 \\le 5 < 6$, a maradékos osztás $a = q \\cdot 6 + r$ alakjából közvetlenül leolvasható, hogy a maradék **5**.`,
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'oszt8-e-7',
      question: `Melyik oszthatósági jelölés **helyes**?`,
      options: ['$6 \\mid 42$', '$42 \\mid 6$', '$5 \\mid 42$', '$0 \\mid 7$'],
      correctAnswer: 0,
      explanation: `Az $a \\mid b$ jelölés azt jelenti, hogy „$a$ osztója $b$-nek”. Mivel $42 = 7 \\cdot 6$, a **$6 \\mid 42$** állítás igaz.`,
      questionTypeBadge: 'Jelölés',
    },
    {
      id: 'oszt8-e-8',
      question: `Egy $n$ természetes számot **8-cal** osztva **15** a hányados. Mennyi a különbség a **legnagyobb** és a **legkisebb** ilyen $n$ szám között?`,
      options: ['8', '7', '9', '15'],
      correctAnswer: 1,
      explanation: `A legkisebb ilyen szám $15 \\cdot 8 + 0 = 120$, a legnagyobb $15 \\cdot 8 + 7 = 127$. A különbségük $127 - 120 = \\mathbf{7}$.`,
      questionTypeBadge: 'Határok',
    },
    {
      id: 'oszt8-e-9',
      question: `Egy ismétlődő betűsorozat eleje: **A, B, C, D, A, B, C, D, …** Melyik betű áll a **25.** helyen?`,
      options: ['A', 'B', 'C', 'D'],
      correctAnswer: 0,
      explanation: `A ciklus hossza 4. $25 : 4 = 6$, maradék **1**. Hat teljes ciklus után az 1. elem következik, ami az **A**.`,
      questionTypeBadge: 'Sorozat eleme',
    },
    {
      id: 'oszt8-e-10',
      question: `Az ábrán egy szám összes pozitív osztója látható növekvő sorrendben, párba kötve. Mennyi a két hiányzó (**?**) osztó **összege**?`,
      options: ['15', '19', '20', '17'],
      correctAnswer: 3,
      explanation: `A külső pár $1 \\cdot 42 = 42$, tehát a szám a 42. A két hiányzó osztó: a 7 párja ($42 : 7 = 6$, már ott van, a 6 párja a 7!), tehát a 21 és a 2 párban van, a **3** (párja a **14**, hiszen $3 \\cdot 14 = 42$). Összegük: $3 + 14 = \\mathbf{17}$.`,
      questionTypeBadge: 'Osztópárok',
      figure: <DivisorPairsArc numberLabel="?" divisors={[1, 2, '?', 6, 7, '?', 21, 42]} hideProduct maxWidth={340} />,
    },
  ],
  medium: [
    {
      id: 'oszt8-m-1',
      question: `Hány darab **4-gyel osztható** egész szám van **100-tól 250-ig** (mindkét határt beleértve)?`,
      options: ['37', '38', '39', '36'],
      correctAnswer: 1,
      explanation: `$250 : 4 = 62$ (mar. 2) és $99 : 4 = 24$ (mar. 3). Így $62 - 24 = \\mathbf{38}$ darab (a $25 \\cdot 4 = 100$-tól a $62 \\cdot 4 = 248$-ig: $62 - 25 + 1 = 38$).`,
      questionTypeBadge: 'Intervallum',
    },
    {
      id: 'oszt8-m-2',
      question: `Hány olyan **kétjegyű** pozitív egész szám van, amelynek **páratlan számú** pozitív osztója van?`,
      options: ['5', '7', '8', '6'],
      correctAnswer: 3,
      explanation: `Csak a négyzetszámoknak van páratlan számú osztójuk. A kétjegyű négyzetszámok: $16, 25, 36, 49, 64, 81$ ($4^2$-től $9^2$-ig) — összesen **6 darab**.`,
      questionTypeBadge: 'Osztók paritása',
    },
    {
      id: 'oszt8-m-3',
      question: `Ha most **10 óra** van (24 órás időszámítás szerint), hány óra lesz pontosan **100 óra múlva**?`,
      options: ['12 óra', '16 óra', '14 óra', '18 óra'],
      correctAnswer: 2,
      explanation: `Egy nap 24 óra. $100 : 24 = 4$, maradék **4** ($4 \\cdot 24 = 96$). Négy teljes nap után újra 10 óra van, + 4 óra = **14 óra**.`,
      questionTypeBadge: 'Ciklikus maradék',
    },
    {
      id: 'oszt8-m-4',
      question: `Ha ma **péntek** van, milyen nap volt **60 nappal ezelőtt**?`,
      options: ['hétfő', 'kedd', 'szerda', 'vasárnap'],
      correctAnswer: 0,
      explanation: `$60 : 7 = 8$, maradék **4**. Nyolc teljes héttel ezelőtt péntek volt; innen **4 napot visszafelé** lépve: csütörtök, szerda, kedd, **hétfő**.`,
      questionTypeBadge: 'Visszafelé a naptárban',
    },
    {
      id: 'oszt8-m-5',
      question: `Melyik a **legkisebb** kétjegyű pozitív egész szám, amely **4-gyel** és **6-tal** osztva is **3 maradékot** ad?`,
      options: ['15', '27', '19', '21'],
      correctAnswer: 0,
      explanation: `Ha kivonunk belőle 3-at, osztható 4-gyel és 6-tal is, tehát a 12 többszöröse. A legkisebb pozitív ilyen szám a $12 + 3 = \\mathbf{15}$ ($15 : 4 = 3$ mar. 3, $15 : 6 = 2$ mar. 3).`,
      questionTypeBadge: 'Közös maradék',
    },
    {
      id: 'oszt8-m-6',
      question: `A számegyenesen a **4** és az **5** közös többszörösei ismétlődnek. Hány pozitív **közös többszörösük** van **1-től 150-ig**?`,
      options: ['6', '8', '7', '5'],
      correctAnswer: 2,
      explanation: `A 4 és az 5 legkisebb közös többszöröse a **20**, így minden közös többszörös a 20 többszöröse. $150 : 20 = \\mathbf{7}$ darab (20, 40, 60, 80, 100, 120, 140).`,
      questionTypeBadge: 'Közös többszörösök',
      figure: <MultipleJumpLine max={40} stepA={4} stepB={5} hideCommon maxWidth={340} />,
    },
    {
      id: 'oszt8-m-7',
      question: `Ha egy $n$ pozitív egész szám **7-tel osztva 5** maradékot ad, mennyi lesz a maradék, ha $(n + 10)$-et osztjuk **7-tel**?`,
      options: ['1', '2', '3', '5'],
      correctAnswer: 0,
      explanation: `$n = 7k + 5 \\implies n + 10 = 7k + 15 = 7(k + 2) + \\mathbf{1}$, tehát a maradék **1**.`,
      questionTypeBadge: 'Maradékokkal számolás',
    },
    {
      id: 'oszt8-m-8',
      question: `Hány olyan pozitív egész szám van **1-től 100-ig**, amelynek **pontosan 3** pozitív osztója van?`,
      options: ['3', '5', '10', '4'],
      correctAnswer: 3,
      explanation: `Pontosan 3 osztója csak a prímszámok négyzeteinek van: $2^2 = 4$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$ (a $11^2 = 121 > 100$). Ez **4 darab** szám.`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'oszt8-m-9',
      question: `Most **március** van. Milyen hónap lesz pontosan **50 hónap múlva**?`,
      options: ['április', 'június', 'május', 'január'],
      correctAnswer: 2,
      explanation: `Egy év 12 hónapból áll. $50 : 12 = 4$, maradék **2**. Négy teljes év után újra március van, + 2 hónap = **május**.`,
      questionTypeBadge: 'Ciklikus maradék',
    },
    {
      id: 'oszt8-m-10',
      question: `Egy pozitív egész számot **9-cel** elosztva a hányados **kétszerese a maradéknak**, és a maradék **nem 0**. Melyik a **legnagyobb** ilyen szám?`,
      options: ['135', '144', '152', '160'],
      correctAnswer: 2,
      explanation: `9-cel osztva a legnagyobb lehetséges maradék a **8**. Ekkor a hányados $2 \\cdot 8 = 16$, a szám pedig $16 \\cdot 9 + 8 = 144 + 8 = \\mathbf{152}$.`,
      questionTypeBadge: 'Maradékos feladat',
    },
  ],
  hard: [
    {
      id: 'oszt8-h-1',
      question: `Melyik a **legkisebb** pozitív egész szám, amely **4-gyel osztva 1**, **5-tel osztva 2** maradékot ad?`,
      options: ['13', '17', '21', '37'],
      correctAnswer: 1,
      explanation: `Írjuk fel az 5-tel osztva 2 maradékot adó számokat: 2, 7, 12, **17**, … Ezek közül az első, amely 4-gyel osztva 1-et ad maradékul, a **17** ($17 = 4 \\cdot 4 + 1$).`,
      questionTypeBadge: 'Együttes maradék',
    },
    {
      id: 'oszt8-h-2',
      question: `Hány olyan **háromjegyű** pozitív egész szám van, amely osztható **6-tal**, de **nem** osztható **4-gyel**?`,
      options: ['75', '50', '100', '150'],
      correctAnswer: 0,
      explanation: `A háromjegyű 6-os többszörösök száma: $999 : 6 - 99 : 6 = 166 - 16 = 150$. Amelyik 6-tal és 4-gyel is osztható, az osztható 12-vel: $999 : 12 - 99 : 12 = 83 - 8 = 75$. Így $150 - 75 = \\mathbf{75}$ ilyen szám van.`,
      questionTypeBadge: 'Intervallum és oszthatóság',
    },
    {
      id: 'oszt8-h-3',
      question: `Egy $n$ egész szám **5-tel osztva 3** maradékot ad. Mennyi lesz a maradék, ha $n^2$-et osztjuk **5-tel**?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 3,
      explanation: `$n = 5k + 3$, ezért $n^2 = (5k + 3)^2 = 25k^2 + 30k + 9 = 5(5k^2 + 6k + 1) + \\mathbf{4}$ (pl. $n = 3$ esetén $3^2 = 9 = 1 \\cdot 5 + 4$).`,
      questionTypeBadge: 'Maradékokkal számolás',
    },
    {
      id: 'oszt8-h-4',
      question: `Hány olyan **kétjegyű** pozitív egész szám van, amely **7-tel osztva 3** maradékot ad?`,
      options: ['12', '13', '14', '15'],
      correctAnswer: 1,
      explanation: `A $7k + 3$ alakú kétjegyű számok: a legkisebb $10 = 1 \\cdot 7 + 3$, a legnagyobb $94 = 13 \\cdot 7 + 3$ (a következő $101$ már háromjegyű). Darabszámuk: $13 - 1 + 1 = \\mathbf{13}$.`,
      questionTypeBadge: 'Megszámolás maradékkal',
    },
    {
      id: 'oszt8-h-5',
      question: `Egy szabályos, **6 elemből álló** ismétlődő számsorozat eleje:\n\n**2, 5, 1, 4, 2, 3, 2, 5, 1, 4, 2, 3, …**\n\nMennyi az **első 50 elem összege**?`,
      options: ['136', '140', '143', '144'],
      correctAnswer: 2,
      explanation: `Egy 6 elemű blokk összege: $2 + 5 + 1 + 4 + 2 + 3 = 17$. Mivel $50 = 8 \\cdot 6 + 2$, az összeg $8 \\cdot 17 + (2 + 5) = 136 + 7 = \\mathbf{143}$.`,
      questionTypeBadge: 'Periodikus összeg',
    },
    {
      id: 'oszt8-h-6',
      question: `Melyik a **legkisebb háromjegyű** szám, amely **4-gyel, 5-tel és 6-tal osztva is 3 maradékot** ad?`,
      options: ['103', '117', '183', '123'],
      correctAnswer: 3,
      explanation: `Ha 3-at kivonunk belőle, osztható 4-gyel, 5-tel és 6-tal is, tehát a 60 többszöröse. A 60 többszörösei: 60, 120, 180… A legkisebb háromjegyű megoldás: $120 + 3 = \\mathbf{123}$.`,
      questionTypeBadge: 'Közös maradék',
    },
    {
      id: 'oszt8-h-7',
      question: `Hány olyan pozitív egész szám van **1-től 100-ig**, amely osztható **3-mal vagy 5-tel**?`,
      options: ['46', '47', '53', '48'],
      correctAnswer: 1,
      explanation: `3-mal osztható: $100 : 3 = 33$ db; 5-tel osztható: $100 : 5 = 20$ db. A 15 többszöröseit ($100 : 15 = 6$ db) mindkettőbe beleszámoltuk, ezért le kell vonni egyszer: $33 + 20 - 6 = \\mathbf{47}$.`,
      questionTypeBadge: 'Logikai szita',
    },
    {
      id: 'oszt8-h-8',
      question: `Melyik a **legkisebb** pozitív egész szám, amelyet **3-mal, 4-gyel és 5-tel** osztva rendre **2, 3 és 4** maradékot kapunk?`,
      options: ['59', '61', '29', '119'],
      correctAnswer: 0,
      explanation: `Mindhárom osztásnál **1 hiányzik** a következő többszöröshöz, így $(n + 1)$ osztható 3-mal, 4-gyel és 5-tel is, vagyis 60 többszöröse. A legkisebb ilyen pozitív szám: $60 - 1 = \\mathbf{59}$.`,
      questionTypeBadge: 'Együttes maradék',
    },
    {
      id: 'oszt8-h-9',
      question: `Egy **négyjegyű** $n$ pozitív egész számra teljesül, hogy pozitív osztóinak száma **páratlan**, és osztható **10-zel**. Melyik a **legkisebb** ilyen $n$ szám?`,
      options: ['1000', '1024', '1600', '2500'],
      correctAnswer: 2,
      explanation: `Páratlan sok osztója csak négyzetszámnak ($k^2$) van. Ha $10 \\mid k^2$, akkor $10 \\mid k$, így $k = 10, 20, 30, 40, \\dots$ Az első négyjegyű ilyen négyzet a $40^2 = \\mathbf{1600}$ (a $30^2 = 900$ még háromjegyű).`,
      questionTypeBadge: 'Osztók és négyzetszámok',
    },
    {
      id: 'oszt8-h-10',
      question: `Egy kör alakú társasjáték-táblán **8 mező** van (1-től 8-ig számozva). Bence a **3-as** mezőn áll, és pontosan **75 mezőt** lép előre az óramutató járásával megegyező irányban. Melyik mezőre érkezik?`,
      options: ['4', '5', '6', '7'],
      correctAnswer: 2,
      explanation: `$75 : 8 = 9$, maradék **3** ($9 \\cdot 8 = 72$). Kilenc teljes kör után visszatér a 3-asra, majd 3 mezőt lép tovább: 4, 5, **6**.`,
      questionTypeBadge: 'Körpályás ciklus',
      figure: (
        <RemainderCycleWheel
          labels={['8', '1', '2', '3', '4', '5', '6', '7']}
          startIndex={3}
          centerTitle="8 mezős kör"
          centerSub="3-asról +75 lépés → ?"
          maxWidth={280}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Osztók száma és paritása',
      items: [
        'Minden d osztónak van n : d párja, kivéve ha n = d² (négyzetszám).',
        'Páratlan sok osztója pontosan a négyzetszámoknak van.',
        'Pontosan 2 osztó: prímszámok; pontosan 3 osztó: prímszámok négyzetei (p²).',
        '0 minden nemnulla számnak többszöröse, de nem osztója semminek.',
      ],
    },
    {
      title: 'Többszörösök intervallumban',
      items: [
        '1-től N-ig a d többszöröseinek száma az N : d osztás egész része.',
        'A-tól B-ig: (B-ig lévők) − ((A − 1)-ig lévők).',
        'Vagy az első (k₁·d) és utolsó (k₂·d) többszörössel: k₂ − k₁ + 1.',
      ],
    },
    {
      title: 'Maradékos osztás és ciklusok',
      items: [
        'a = q · b + r, ahol 0 ≤ r < b.',
        'k hosszú ciklusnál oszd el a lépésszámot k-val, és lépj tovább a maradékkal.',
        '0 maradék a ciklus k-adik (utolsó) elemét jelenti.',
      ],
    },
    {
      title: 'Együttes maradékok',
      items: [
        'Azonos maradék (r): LKKT többszöröse + r.',
        'Azonos hiány (h): LKKT többszöröse − h.',
        'Különböző maradékok: sorold a nagyobb osztó szerint, és keresd az első közöset.',
      ],
    },
  ],
};
