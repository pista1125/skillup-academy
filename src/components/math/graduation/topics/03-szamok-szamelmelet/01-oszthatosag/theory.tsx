import type { GradLevel, GradLessonBlock } from '../../../types';
import {
  DivisibilityRulesCardFig,
  DivisorCountGridFig,
  EratosthenesSieveFig,
  EuclidInfinitudeFig,
  EuclideanDivisionLineFig,
  GcdLcmBalanceFig,
  GcdLcmVennFig,
  PrimeFactorTreeFig,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const oszthatosagTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: 'A középszintű érettségin az oszthatóság szinte minden feladatsorban felbukkan: az I. részben rövid számjegykeresős, oszthatósági szabályos vagy LNKO/LKKT-s feladatként (2–4 pont), a II. részben pedig szöveges problémákban (csomagolás, találkozási idők, beosztás).',
    typicalTasks: [
      'Hiányzó számjegy(ek) meghatározása úgy, hogy egy többjegyű szám osztható legyen pl. 12-vel, 15-tel, 36-tal vagy 45-tel',
      'Két vagy három szám prímtényezős felbontása, LNKO-juk és LKKT-jük kiszámítása',
      'Szöveges feladatok: azonos méretű csomagok/csempék (LNKO) vagy közös találkozási időpontok (LKKT)',
      'Két szám ismeretlen egyikének meghatározása az LNKO, az LKKT és a másik szám ismeretében',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: 'Emelt szinten az írásbelin rendszeresen előkerülnek az osztók számára, a maradékos osztásra és az oszthatósági bizonyításokra épülő összetett feladatok (12–16 pont), a szóbeli érettségin pedig önálló tételként kérdezhetik az oszthatóság tulajdonságait, a számelmélet alaptételét és Euklidesz tételét a prímszámok végtelen sokaságáról.',
    typicalTasks: [
      'Oszthatósági állítások bizonyítása (pl. összeg, szorzat oszthatósága; egymást követő egészek szorzata)',
      'Maradékos osztás és maradékosztályok alkalmazása négyzetek, köbök maradékára',
      'Pozitív osztók számának meghatározása, illetve adott osztószámú legkisebb szám keresése',
      'Szóbeli bizonyítás: végtelen sok prímszám létezik (Euklidesz tétele)',
    ],
  },
  {
    type: 'text',
    body: 'A számelmélet az egész számok ($\\mathbb{Z}$) belső szerkezetét vizsgálja. Ebben az altémában tisztázzuk, mikor oszt egy egész szám egy másikat, hogyan gyorsítják fel a munkát az oszthatósági szabályok, hogyan épül fel minden természetes szám prímszámokból, és hogyan oldunk meg LNKO-val, LKKT-vel, maradékokkal és osztószámmal kapcsolatos érettségi feladatokat.',
  },

  // ── 1. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Osztó, többszörös és az oszthatóság fogalma' },
  {
    type: 'definition',
    term: 'Oszthatóság (a | b)',
    body: 'Legyen $a$ és $b$ két egész szám, ahol $a \\neq 0$. Azt mondjuk, hogy **$a$ osztója $b$-nek** (más szóval **$b$ többszöröse $a$-nak**, vagy **$b$ osztható $a$-val**), ha létezik olyan $k \\in \\mathbb{Z}$ egész szám, amelyre\n$$b = a \\cdot k.$$\nJelölése: $a \\mid b$. Ha nem osztja, akkor $a \\nmid b$.',
  },
  {
    type: 'text',
    body: 'Figyelj a jelölés irányára! A függőleges vonal ($a \\mid b$) **nem** osztásjel: mindig a bal oldalon áll az **osztó**, a jobb oldalon a **többszörös**. Például $6 \\mid 42$ igaz (mert $42 = 6 \\cdot 7$), de $42 \\mid 6$ hamis. A $0$ minden nem nulla egész számnak többszöröse ($a \\mid 0$, mert $0 = a \\cdot 0$), viszont a $0$ nem osztója egyetlen nem nulla számnak sem.',
  },
  {
    type: 'rule',
    title: 'Triviális osztók és negatív osztók',
    body: 'Minden $n \\neq 0$ egész számnak osztója az $1$, a $-1$, az $n$ és a $-n$. Az érettségin – ha nincs másként kikötve – a **pozitív osztók** halmazát vizsgáljuk. Például a $12$ pozitív osztói: $\\{1, 2, 3, 4, 6, 12\\}$ (6 db), az összes egész osztója pedig ennek kétszerese (12 db).',
  },
  {
    type: 'tip',
    title: 'Osztópárok módszere',
    body: 'Kisebb számok összes pozitív osztóját hiba nélkül úgy írhatod fel, ha **párban** keresed őket $1$-től $\\sqrt{n}$-ig haladva! A $36$ esetén: $1 \\cdot 36$, $2 \\cdot 18$, $3 \\cdot 12$, $4 \\cdot 9$, $6 \\cdot 6$ — így biztosan nem marad ki egyetlen osztó sem.',
  },

  // ── 2. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Oszthatósági szabályok' },
  {
    type: 'text',
    body: 'A tízes számrendszerben felírt számokról osztás elvégzése nélkül is gyorsan eldönthetjük a legfontosabb osztókat. A szabályok két nagy csoportba sorolhatók: a **végződés alapú** szabályok a $10 = 2 \\cdot 5$ hatványait használják ki, míg a **számjegyösszeg alapú** szabályok azon alapulnak, hogy $10^k - 1 = 99\\ldots 9$ mindig osztható $9$-cel (és $3$-mal is).',
  },
  {
    type: 'figure',
    figure: <DivisibilityRulesCardFig />,
    caption: 'A legfontosabb oszthatósági szabályok három csoportja: végződés, számjegyösszeg és relatív prím párok.',
  },
  {
    type: 'rule',
    title: 'Végződés alapú oszthatósági szabályok (2, 4, 8, 5, 10, 25, 100)',
    body: '- **2-vel osztható:** az utolsó számjegye páros ($0, 2, 4, 6, 8$).\n- **5-tel osztható:** az utolsó számjegye $0$ vagy $5$.\n- **10-zel osztható:** az utolsó számjegye $0$.\n- **4-gyel osztható:** az utolsó **két** számjegyéből képzett kétjegyű szám osztható $4$-gyel (mert $4 \\mid 100$).\n- **25-tel osztható:** az utolsó két számjegye $00, 25, 50$ vagy $75$ (mert $25 \\mid 100$).\n- **8-cal osztható:** az utolsó **három** számjegyéből képzett szám osztható $8$-cal (mert $8 \\mid 1000$).',
  },
  {
    type: 'rule',
    title: 'Számjegyösszeg alapú szabályok (3 és 9)',
    body: '- **3-mal osztható:** a számjegyeinek összege osztható $3$-mal.\n- **9-cel osztható:** a számjegyeinek összege osztható $9$-cel.\n\n**Bónusz tulajdonság:** egy szám $3$-as, illetve $9$-es osztási maradéka megegyezik a számjegyei összegének $3$-as, illetve $9$-es maradékával!',
  },
  {
    type: 'tip',
    title: '„Kilencesek elhagyása” nagy számoknál',
    body: 'Ha egy hosszú számról (pl. $9\\,367\\,281$) kell eldönteni, osztható-e $9$-cel, ne add össze minden jegyét egyszerre: a $9$-eseket és a $9$-re kiegészítő párokat ($3+6$, $7+2$, $8+1$) gondolatban húzd ki! Mivel minden elhagyható, a maradék $0$, tehát a szám osztható $9$-cel.',
  },

  // ── 3. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Összetett oszthatósági szabályok és relatív prímek' },
  {
    type: 'definition',
    term: 'Relatív prímek (társprímek)',
    body: 'Két pozitív egész számot **relatív prímeknek** nevezünk, ha legnagyobb közös osztójuk $1$, vagyis nincs $1$-nél nagyobb közös osztójuk: $\\text{LNKO}(a, b) = 1$. Például $8$ és $15$ relatív prímek, pedig egyikük sem prímszám!',
  },
  {
    type: 'rule',
    title: 'Összetett oszthatósági szabály',
    body: 'Ha $a$ és $b$ **relatív prímek** ($\\text{LNKO}(a, b) = 1$), akkor egy $n$ egész szám pontosan akkor osztható $a \\cdot b$-vel, ha **külön-külön osztható $a$-val is és $b$-vel is**.\n\nGyakori érettségi esetek:\n- **6-tal:** $2$-vel és $3$-mal\n- **12-vel:** $3$-mal és $4$-gyel\n- **15-tel:** $3$-mal és $5$-tel\n- **18-cal:** $2$-vel és $9$-cel\n- **36-tal:** $4$-gyel és $9$-cel\n- **45-tel:** $5$-tel és $9$-cel',
  },
  {
    type: 'tip',
    title: 'Miért nem elég 2-vel és 4-gyel vizsgálni a 8-at?',
    body: 'Mert $\\text{LNKO}(2, 4) = 2 \\neq 1$, vagyis nem relatív prímek! A $12$ például osztható $2$-vel is és $4$-gyel is, mégsem osztható $8$-cal. Ugyanígy a $36$-ot **nem** $6$-tal és $6$-tal, hanem $4$-gyel és $9$-cel ellenőrizzük! Hiányzó számjegyes feladatnál **mindig a végződés alapú feltétellel** (2, 4, 5, 25) kezdj, mert az leszűkíti az utolsó jegyet, és csak utána alkalmazd a $3$-as vagy $9$-es szabályt.',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik $x$ számjegy esetén osztható a $\\overline{35x4}$ négyjegyű szám $12$-vel?',
        options: ['$x = 0, 3, 6, 9$', '$x = 2, 5, 8$', '$x = 0, 6$'],
        correct: 2,
        feedback:
          'A $12 = 3 \\cdot 4$ szabályhoz $4$-gyel és $3$-mal is oszthatónak kell lennie. A $4$-gyel való oszthatósághoz $\\overline{x4}$ osztható $4$-gyel, így $x \\in \\{0, 2, 4, 6, 8\\}$. A számjegyek összege $3 + 5 + x + 4 = 12 + x$, ami akkor osztható $3$-mal, ha $x \\in \\{0, 3, 6, 9\\}$. A két halmaz közös elemei: $x = 0$ és $x = 6$.',
      },
      {
        question: 'Melyik állítás IGAZ az alábbiak közül?',
        options: [
          'Ha egy szám osztható $4$-gyel és $6$-tal, akkor biztosan osztható $24$-gyel.',
          'Ha egy szám osztható $4$-gyel és $9$-cel, akkor biztosan osztható $36$-tal.',
          'Ha egy szám osztható $3$-mal és $6$-tal, akkor biztosan osztható $18$-cal.',
        ],
        correct: 1,
        feedback:
          'Mivel $\\text{LNKO}(4, 9) = 1$, a $4$-gyel és $9$-cel való együttes oszthatóság garantálja a $4 \\cdot 9 = 36$-tal való oszthatóságot. Ezzel szemben a $12$ osztható $4$-gyel és $6$-tal is, mégsem osztható $24$-gyel (és a $6$ osztható $3$-mal és $6$-tal, mégsem osztható $18$-cal).',
      },
      {
        question: 'Melyik a legkisebb pozitív egész szám, amely osztható $45$-tel, és csak a $0$ és az $1$ számjegyeket tartalmazza?',
        options: ['$111\\,111\\,1110$', '$111\\,110$', '$111\\,111\\,111$'],
        correct: 0,
        feedback:
          'A $45$-tel való oszthatósághoz $5$-tel és $9$-cel is oszthatónak kell lennie. Csak $0$ és $1$ jegyekből állva az utolsó jegy csak $0$ lehet ($5$-tel osztható). A $9$-cel való oszthatósághoz legalább kilenc darab $1$-es kell, tehát a legkisebb ilyen szám az $1\\,111\\,111\\,110$.',
      },
    ],
  },

  // ── 4. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Prímszámok, összetett számok és Eratoszthenész szitája' },
  {
    type: 'definition',
    term: 'Prímszám és összetett szám',
    body: 'A pozitív egész számokat a pozitív osztóik száma alapján három csoportra osztjuk:\n- **Az $1$:** pontosan **egy** pozitív osztója van ($1$). **Se nem prímszám, se nem összetett szám!**\n- **Prímszám:** pontosan **két** pozitív osztója van ($1$ és önmaga). Az első néhány prím: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, \\ldots$\n- **Összetett szám:** **kettőnél több** pozitív osztója van (pl. $4, 6, 8, 9, 10, 12, \\ldots$).',
  },
  {
    type: 'text',
    body: 'A **$2$ az egyetlen páros prímszám**, mert minden más páros pozitív számnak a $2$ is osztója az $1$-en és önmagán kívül. Ha egy $N$-ig terjedő tartomány összes prímszámát szeretnénk megkeresni, **Eratoszthenész szitáját** használjuk: kihúzzuk az $1$-et, majd sorban a még nem kihúzott legkisebb számot megtartjuk prímnek, a valódi többszöröseit pedig kihúzzuk.',
  },
  {
    type: 'figure',
    figure: <EratosthenesSieveFig />,
    caption: 'Eratoszthenész szitája 1-től 30-ig: a 30-nál nem nagyobb prímszámok száma 10.',
  },
  {
    type: 'rule',
    title: 'Prímteszt négyzetgyökig',
    body: 'Ha egy $n > 1$ egész szám összetett, akkor biztosan van olyan $p$ prímosztója, amelyre $p \\le \\sqrt{n}$. Ezért egy számról úgy döntjük el, hogy prím-e, hogy megpróbáljuk elosztani a $\\sqrt{n}$-nél nem nagyobb prímszámokkal. Ha egyik sem osztja, akkor $n$ biztosan **prímszám**!',
  },
  {
    type: 'tip',
    title: 'Gyakori „álprímek” az érettségin',
    body: 'Vigyázz a $51, 57, 87, 91, 119, 143$ számokkal — ránézésre prímnek tűnnek, pedig összetettek: $51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$, $87 = 3 \\cdot 29$, $91 = 7 \\cdot 13$, $119 = 7 \\cdot 17$, $143 = 11 \\cdot 13$. A $91$-et különösen érdemes megjegyezni!',
  },

  // ── 5. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Prímtényezős felbontás' },
  {
    type: 'text',
    body: 'Minden $1$-nél nagyobb természetes szám felírható prímszámok szorzataként. Ezt nevezzük **prímtényezős (kanonikus) felbontásnak**. Az azonos prímtényezőket hatványalakban vonjuk össze, a prímeket pedig növekvő sorrendben írjuk fel: $n = p_1^{\\alpha_1} \\cdot p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$.',
  },
  {
    type: 'figure',
    figure: <PrimeFactorTreeFig />,
    caption: 'A 360 prímtényezős felbontása osztófával és függőleges elrendezéssel: mindkét út ugyanarra a kanonikus alakra vezet.',
  },
  {
    type: 'rule',
    title: 'Két gyors módszer a prímtényezős felbontáshoz',
    body: '1. **Függőleges osztás:** a szám mellé húzott vonal jobb oldalára írjuk a legkisebb prímosztót, balra a hányadost, amíg $1$-hez nem érünk.\n2. **Gyorsbontás kerek tényezőkkel:** ha a szám $0$-ra végződik, azonnal válassz le $10 = 2 \\cdot 5$ tényezőket! Például $1800 = 18 \\cdot 100 = (2 \\cdot 3^2) \\cdot (2^2 \\cdot 5^2) = 2^3 \\cdot 3^2 \\cdot 5^2$.',
  },
  {
    type: 'tip',
    title: 'Mikor négyzetszám egy szám a prímtényezős alakjából?',
    body: 'Egy pozitív egész szám pontosan akkor **négyzetszám**, ha a prímtényezős felbontásában **minden kitevő páros** (köbszámnál minden kitevő osztható $3$-mal). Így azonnal megmondható, melyik a legkisebb pozitív egész, amellyel megszorozva pl. a $360 = 2^3 \\cdot 3^2 \\cdot 5^1$ négyzetszám lesz: a páratlan kitevőjű prímekből kell még egy-egy, tehát $2 \\cdot 5 = 10$-zel ($3600 = 60^2$).',
  },

  // ── 6. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Legnagyobb közös osztó (LNKO)' },
  {
    type: 'definition',
    term: 'Legnagyobb közös osztó (LNKO(a, b) vagy (a, b))',
    body: 'Két (vagy több), nem mind nulla egész szám **legnagyobb közös osztója** az a legnagyobb pozitív egész szám, amely mindegyik adott számnak osztója. Rövid jelölése: $\\text{LNKO}(a, b)$ vagy egyszerűen $(a, b)$.',
  },
  {
    type: 'rule',
    title: 'LNKO kiszámítása prímtényezős felbontással',
    body: 'Írjuk fel a számok prímtényezős felbontását! Az **LNKO** a **közös** prímtényezők **kisebb** (több szám esetén a legkisebb) kitevőjű hatványainak szorzata.\n\nHa nincs közös prímtényező, akkor $\\text{LNKO}(a, b) = 1$ (a számok relatív prímek).',
  },
  {
    type: 'figure',
    figure: <GcdLcmVennFig />,
    caption: 'A 84 és a 90 prímtényezői Venn-diagramon: a metszet adja az LNKO-t, az unió az LKKT-t.',
  },
  {
    type: 'tip',
    title: 'Euklideszi algoritmus nagy számok LNKO-jára',
    body: 'Ha két nagy számot nehéz prímtényezőkre bontani (pl. $1071$ és $462$), használhatod a maradékos osztáson alapuló **euklideszi algoritmust**: $\\text{LNKO}(a, b) = \\text{LNKO}(b, r)$, ahol $r$ az $a : b$ osztás maradéka. Például: $1071 = 2 \\cdot 462 + 147$, majd $462 = 3 \\cdot 147 + 21$, végül $147 = 7 \\cdot 21 + 0$, tehát az utolsó nem nulla maradék az $\\text{LNKO} = 21$.',
  },

  // ── 7. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Legkisebb közös többszörös (LKKT) és az LNKO·LKKT összefüggés' },
  {
    type: 'definition',
    term: 'Legkisebb közös többszörös (LKKT(a, b) vagy [a, b])',
    body: 'Két (vagy több) pozitív egész szám **legkisebb közös többszöröse** az a legkisebb pozitív egész szám, amely mindegyik adott számnak többszöröse. Jelölése: $\\text{LKKT}(a, b)$ vagy $[a, b]$.',
  },
  {
    type: 'rule',
    title: 'LKKT kiszámítása prímtényezős felbontással',
    body: 'Az **LKKT** az **összes** előforduló prímtényező **nagyobb** (több szám esetén a legnagyobb) kitevőjű hatványainak szorzata.\n\nRelatív prímek esetén ($\\text{LNKO}(a, b) = 1$) egyszerűen $\\text{LKKT}(a, b) = a \\cdot b$.',
  },
  {
    type: 'rule',
    title: 'Az LNKO és LKKT szorzatának tétele (két számra!)',
    body: 'Bármely két $a, b$ pozitív egész számra igaz:\n$$\\text{LNKO}(a, b) \\cdot \\text{LKKT}(a, b) = a \\cdot b.$$\nEnnek oka, hogy minden egyes $p$ prímtényező kitevőjére $\\min(\\alpha, \\beta) + \\max(\\alpha, \\beta) = \\alpha + \\beta$.',
  },
  {
    type: 'figure',
    figure: <GcdLcmBalanceFig />,
    caption: 'Az LNKO(a, b) · LKKT(a, b) = a · b egyensúly-összefüggés a 12 és 18 példáján.',
  },
  {
    type: 'tip',
    title: 'Hogyan keressünk számpárokat adott LNKO és LKKT mellett?',
    body: 'Ha adott $d = \\text{LNKO}(a, b)$ és $m = \\text{LKKT}(a, b)$, írd fel a számokat $a = d \\cdot x$ és $b = d \\cdot y$ alakban, ahol $\\text{LNKO}(x, y) = 1$! Ekkor $m = d \\cdot x \\cdot y$, vagyis $x \\cdot y = \\dfrac{m}{d}$. Elég tehát az $\\dfrac{m}{d}$ számot **relatív prím** tényezők szorzatára bontani!',
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $\\text{LNKO}(48, 72)$ és $\\text{LKKT}(48, 72)$?',
        options: [
          '$\\text{LNKO} = 24$, $\\text{LKKT} = 144$',
          '$\\text{LNKO} = 12$, $\\text{LKKT} = 288$',
          '$\\text{LNKO} = 24$, $\\text{LKKT} = 288$',
        ],
        correct: 0,
        feedback:
          '$48 = 2^4 \\cdot 3$ és $72 = 2^3 \\cdot 3^2$. A közös prímek kisebb hatványai: $\\text{LNKO} = 2^3 \\cdot 3 = 24$. Az összes prím nagyobb hatványai: $\\text{LKKT} = 2^4 \\cdot 3^2 = 16 \\cdot 9 = 144$. Ellenőrzés: $24 \\cdot 144 = 3456 = 48 \\cdot 72$.',
      },
      {
        question: 'Két pozitív egész szám szorzata $540$, a legnagyobb közös osztójuk $6$. Mennyi a legkisebb közös többszörösük?',
        options: ['$90$', '$180$', '$60$'],
        correct: 0,
        feedback:
          'Az $\\text{LNKO}(a, b) \\cdot \\text{LKKT}(a, b) = a \\cdot b$ képletből $\\text{LKKT}(a, b) = \\dfrac{540}{6} = 90$.',
      },
      {
        question: 'Melyik a legkisebb pozitív egész szám, amellyel a $75$-öt megszorozva négyzetszámot kapunk?',
        options: ['$5$', '$3$', '$15$'],
        correct: 1,
        feedback:
          '$75 = 3^1 \\cdot 5^2$. Az $5$ kitevője már páros, a $3$ kitevője páratlan ($1$), ezért elég $3$-mal szorozni: $75 \\cdot 3 = 225 = 15^2$.',
      },
      {
        question: 'Két város között két buszjárat indul reggel $6:00$-kor, az egyik $18$, a másik $24$ percenként. Mikor indulnak legközelebb újra egyszerre?',
        options: ['$6:72$-kor, azaz $7:12$-kor', '$6:06$-kor', '$7:36$-kor'],
        correct: 0,
        feedback:
          'Közös ismétlődési időpontot keresünk, tehát $\\text{LKKT}(18, 24)$ kell: $18 = 2 \\cdot 3^2$, $24 = 2^3 \\cdot 3$, így $\\text{LKKT} = 2^3 \\cdot 3^2 = 72$ perc $= 1$ óra $12$ perc, azaz $7:12$-kor.',
      },
    ],
  },

  // ── 8. szakasz ───────────────────────────────────────────────────────────────
  { type: 'section', title: 'Szöveges feladatok LNKO-val és LKKT-vel' },
  {
    type: 'text',
    body: 'A szöveges feladatokban a legfontosabb lépés felismerni, hogy a keresett mennyiség **kisebb/egyenlő** a megadott számoknál (felosztás, darabolás → **LNKO**), vagy **nagyobb/egyenlő** náluk (ismétlődés, összeillesztés → **LKKT**).',
  },
  {
    type: 'rule',
    title: 'LNKO vagy LKKT? – Kulcsszavak szöveges feladatokhoz',
    body: '- **LNKO kell**, ha különböző mennyiségeket akarunk **maradék nélkül, egyforma legnagyobb** részekre osztani: pl. csomagok összeállítása, téglalap lefedése a lehető legnagyobb négyzet alakú lapokkal, rudak darabolása.\n- **LKKT kell**, ha különböző periódusú események **legközelebbi együttes bekövetkezését** keressük: pl. buszok/villamosok közös indulása, fogaskerekek visszatérése kezdőállásba, téglalapokból a legkisebb négyzet kirakása.',
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd, mit kérdez a feladat!',
    body: 'LNKO-s csomagolós feladatnál vigyázz: a kérdés néha a **csomagok legnagyobb száma** (ez maga az LNKO), máskor viszont az, hogy **hány darab kerül egy csomagba** (ez $a / \\text{LNKO}$ és $b / \\text{LNKO}$)! LKKT-s feladatnál pedig figyeld meg, kell-e hozzáadni maradékot (pl. „mindegyikkel osztva $2$ a maradék” $\\Rightarrow \\text{LKKT} + 2$).',
  },

  // ── 9. szakasz (EMELT) ───────────────────────────────────────────────────────
  { type: 'section', title: 'Az oszthatóság tulajdonságai és bizonyításuk', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: 'Emelt szinten az oszthatóság alaptulajdonságait nemcsak alkalmazni, hanem a definíció ($a \\mid b \\iff \\exists k \\in \\mathbb{Z}: b = a \\cdot k$) segítségével **bizonyítani** is tudni kell.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az oszthatóság 5 legfontosabb tulajdonsága (a, b, c, d ∈ ℤ)',
    body: '1. **Reflexivitás:** minden $a \\neq 0$ esetén $a \\mid a$ (mert $a = a \\cdot 1$).\n2. **Tranzitivitás:** ha $a \\mid b$ és $b \\mid c$, akkor $a \\mid c$.\n   *Bizonyítás:* $b = a k_1$ és $c = b k_2 \\Rightarrow c = a(k_1 k_2)$, és $k_1 k_2 \\in \\mathbb{Z}$, így $a \\mid c$.\n3. **Szorzat oszthatósága:** ha $a \\mid b$, akkor bármely $c \\in \\mathbb{Z}$ esetén $a \\mid b \\cdot c$.\n   *Bizonyítás:* $b = a k \\Rightarrow b c = a (k c)$, ahol $k c \\in \\mathbb{Z}$.\n4. **Összeg és különbség (lineáris kombináció):** ha $d \\mid a$ és $d \\mid b$, akkor tetszőleges $x, y \\in \\mathbb{Z}$ esetén $d \\mid (ax + by)$ (speciálisan $d \\mid (a + b)$ és $d \\mid (a - b)$).\n   *Bizonyítás:* $a = d k_1, b = d k_2 \\Rightarrow ax + by = d(k_1 x + k_2 y)$.\n5. **Euklidesz lemmája:** ha $p$ prím és $p \\mid a \\cdot b$, akkor $p \\mid a$ vagy $p \\mid b$ (általánosabban: ha $a \\mid bc$ és $\\text{LNKO}(a, b) = 1$, akkor $a \\mid c$).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Kiemelős és szorzattá alakításos bizonyítások',
    body: 'Oszthatósági bizonyításnál (pl. „igazold, hogy $6 \\mid (n^3 - n)$ minden $n \\in \\mathbb{Z}$ esetén”) szinte mindig két trükk működik:\n1. **Szorzattá alakítás:** $n^3 - n = (n - 1)n(n + 1)$, amely három egymást követő egész szám szorzata — köztük biztosan van $2$-vel és $3$-mal osztható, és mivel $\\text{LNKO}(2, 3) = 1$, a szorzat osztható $6$-tal.\n2. **Esetbontás maradékok szerint:** ha a szorzattá alakítás nem elég, vizsgáld a maradékosztályokat!',
  },

  // ── 10. szakasz (EMELT) ──────────────────────────────────────────────────────
  { type: 'section', title: 'Maradékos osztás és maradékosztályok', levels: EMELT },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A maradékos osztás tétele',
    body: 'Bármely $a \\in \\mathbb{Z}$ egész szám és $b \\in \\mathbb{Z}^+$ pozitív egész szám esetén **egyértelműen** létezik olyan $q \\in \\mathbb{Z}$ (hányados) és $r \\in \\mathbb{Z}$ (maradék), amelyre:\n$$a = b \\cdot q + r \\quad \\text{és} \\quad 0 \\le r < b.$$\nA maradék tehát **soha nem lehet negatív**, és mindig szigorúan kisebb a $b$ osztónál!',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <EuclideanDivisionLineFig />,
    caption: 'A maradékos osztás szemléltetése számegyenesen: pozitív és negatív osztandó esetén is 0 ≤ r < b.',
  },
  {
    type: 'text',
    levels: EMELT,
    body: 'Egy adott $m \\in \\mathbb{Z}^+$ osztóval osztva minden egész szám pontosan egy maradékot ad a $\\{0, 1, 2, \\ldots, m - 1\\}$ halmazból. Az azonos $m$-es maradékot adó számok alkotják a **maradékosztályokat** (pl. $m = 3$ esetén a $3k$, $3k+1$ és $3k+2$ alakú számok). Ha $a$ és $b$ ugyanazt a maradékot adja $m$-mel osztva (azaz $m \\mid (a - b)$), akkor azt mondjuk, $a$ és $b$ **kongruens modulo $m$**: $a \\equiv b \\pmod{m}$.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Műveletek maradékokkal és négyzetszámok maradékai',
    body: 'Összeg, különbség és szorzat $m$-es maradékát megkapjuk, ha előbb magukat a tényezőket helyettesítjük a maradékukkal, és az eredményt újra elosztjuk $m$-mel.\n\n**Nagyon hasznos érettségi tények négyzetszámok maradékairól:**\n- **$3$-mal osztva:** egy négyzetszám maradéka csak **$0$ vagy $1$** lehet (mert $(3k)^2 = 9k^2$, $(3k \\pm 1)^2 = 3(3k^2 \\pm 2k) + 1$).\n- **$4$-gyel osztva:** egy négyzetszám maradéka csak **$0$ vagy $1$** lehet (páros négyzete $4k^2$, páratlané $4k^2 + 4k + 1$).\n- **$8$-cal osztva:** páratlan négyzetszám maradéka mindig **$1$** (mert $(2k+1)^2 = 4k(k+1) + 1$, és $k(k+1)$ páros).',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mennyi a $-25$ szám $7$-tel való maradékos osztásakor kapott $(q; r)$ pár?',
        options: ['$q = -3,\\; r = -4$', '$q = -4,\\; r = 3$', '$q = -3,\\; r = 4$'],
        correct: 1,
        feedback:
          'A maradéknak $0 \\le r < 7$-et kell teljesítenie. Mivel $-25 = 7 \\cdot (-4) + 3 = -28 + 3$, a hányados $q = -4$, a maradék pedig $r = 3$.',
      },
      {
        question: 'Lehet-e egy egész szám négyzete $4k + 3$ alakú ($k \\in \\mathbb{Z}$)?',
        options: [
          'Igen, például $k = 1$ esetén.',
          'Csak akkor, ha a szám páratlan.',
          'Nem, mert négyzetszám $4$-gyel osztva csak $0$ vagy $1$ maradékot adhat.',
        ],
        correct: 2,
        feedback:
          'Páros szám négyzete $(2m)^2 = 4m^2$ (maradék $0$), páratlané $(2m+1)^2 = 4(m^2+m) + 1$ (maradék $1$). Így $4k + 2$ és $4k + 3$ alakú négyzetszám nem létezik!',
      },
      {
        question: 'Ha $d \\mid a$ és $d \\mid b$, akkor melyik kifejezést osztja biztosan $d$?',
        options: ['$a \\cdot b + 1$', '$3a - 5b$', '$a + 2$'],
        correct: 1,
        feedback:
          'Az oszthatóság lineáris kombinációs tulajdonsága miatt $d \\mid (ax + by)$ tetszőleges $x, y \\in \\mathbb{Z}$ esetén, így $x = 3, y = -5$ választással $d \\mid (3a - 5b)$ mindig igaz.',
      },
    ],
  },

  // ── 11. szakasz (EMELT) ──────────────────────────────────────────────────────
  { type: 'section', title: 'A számelmélet alaptétele és a pozitív osztók száma', levels: EMELT },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A számelmélet alaptétele',
    body: 'Minden $1$-nél nagyobb természetes szám felírható prímszámok szorzataként, és ez a felbontás a tényezők sorrendjétől eltekintve **egyértelmű**:\n$$n = p_1^{\\alpha_1} \\cdot p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k},$$\nahol $p_1 < p_2 < \\ldots < p_k$ különböző prímszámok és $\\alpha_i \\ge 1$ egész kitevők.\n\n*(Ezért sem tekintjük az $1$-et prímszámnak: különben $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$ miatt megsérülne az egyértelműség!)*',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Pozitív osztók számának képlete (d(n))',
    body: 'Ha $n = p_1^{\\alpha_1} \\cdot p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}$, akkor $n$ minden pozitív osztója $p_1^{\\beta_1} \\cdot p_2^{\\beta_2} \\cdots p_k^{\\beta_k}$ alakú, ahol $0 \\le \\beta_i \\le \\alpha_i$. Mivel az $i$-edik kitevőre $\\alpha_i + 1$ lehetőség van, és ezeket egymástól függetlenül választjuk, a pozitív osztók száma:\n$$d(n) = (\\alpha_1 + 1)(\\alpha_2 + 1) \\cdots (\\alpha_k + 1).$$',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DivisorCountGridFig />,
    caption: 'A 72 = 2³ · 3² összes pozitív osztója 4 × 3-as táblázatban: minden kitevőnél a 0. hatvány is megengedett.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Páratlan sok osztó = négyzetszám!',
    body: 'A $d(n) = (\\alpha_1 + 1)\\cdots(\\alpha_k + 1)$ szorzat pontosan akkor **páratlan**, ha minden $(\\alpha_i + 1)$ páratlan, vagyis minden $\\alpha_i$ **páros** — tehát $n$ **négyzetszám**! Ez klasszikus érettségi gondolatmenet (pl. a híres nyitott-zárt szekrények feladata).',
  },

  // ── 12. szakasz (EMELT) ──────────────────────────────────────────────────────
  { type: 'section', title: 'Végtelen sok prímszám (Euklidesz tétele)', levels: EMELT },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Euklidesz tétele (Kr. e. ~300)',
    body: '**Tétel:** Végtelen sok prímszám létezik.\n\n**Indirekt bizonyítás:**\n1. Tegyük fel, hogy csak **véges sok** prímszám van; jelöljük őket $p_1, p_2, \\ldots, p_n$-nel.\n2. Képezzük az\n$$N = p_1 \\cdot p_2 \\cdots p_n + 1$$\npozitív egész számot. Mivel $p_1 \\ge 2$, biztosan $N > 1$.\n3. Minden $1$-nél nagyobb természetes számnak van prímosztója (a legkisebb $1$-nél nagyobb osztója biztosan prím). Legyen $p$ az $N$ egy prímosztója: $p \\mid N$.\n4. Mivel az indirekt feltevés szerint minden prímszám szerepel a listában, $p$ megegyezik valamelyik $p_i$-vel, így $p \\mid (p_1 \\cdot p_2 \\cdots p_n)$.\n5. Az oszthatóság különbség-tulajdonsága miatt $p \\mid (N - p_1 p_2 \\cdots p_n)$, vagyis $p \\mid 1$. Ez azonban **ellentmondás**, mert $p \\ge 2$ prímszám nem oszthatja az $1$-et!\n6. Következésképp a feltevésünk hamis, tehát **végtelen sok prímszám létezik**.',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <EuclidInfinitudeFig />,
    caption: 'Euklidesz indirekt bizonyításának négy lépése — az emelt szintű szóbeli érettségi egyik kedvenc tétele.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp — vigyázz az N prím voltára!',
    body: 'A szóbeli vizsgán **ne mondd**, hogy „$N = p_1 p_2 \\cdots p_n + 1$ biztosan prímszám”! Ez ugyanis nem mindig igaz: például $2 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11 \\cdot 13 + 1 = 30\\,031 = 59 \\cdot 509$ összetett! A helyes indoklás az, hogy $N > 1$, ezért **van egy $p$ prímosztója** (amely lehet maga $N$, vagy egy kisebb prím is), és ez a $p$ nem lehet egyik $p_i$ sem.',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Hány pozitív osztója van a $360 = 2^3 \\cdot 3^2 \\cdot 5^1$ számnak?',
        options: ['$6$', '$18$', '$24$'],
        correct: 2,
        feedback:
          'A képlet szerint $d(360) = (3 + 1)(2 + 1)(1 + 1) = 4 \\cdot 3 \\cdot 2 = 24$. Ne feledd el a $+1$-et a kitevőkhöz adni, és az $5^1$-nél az $1$-es kitevőt sem!',
      },
      {
        question: 'Melyik a legkisebb pozitív egész szám, amelynek pontosan $12$ pozitív osztója van?',
        options: ['$60$', '$72$', '$96$'],
        correct: 0,
        feedback:
          'A $12$ szorzatalakjai: $12 = 12$ ($2^{11} = 2048$), $6 \\cdot 2$ ($2^5 \\cdot 3 = 96$), $4 \\cdot 3$ ($2^3 \\cdot 3^2 = 72$), $3 \\cdot 2 \\cdot 2$ ($2^2 \\cdot 3^1 \\cdot 5^1 = 60$). A legkisebb ezek közül a $60$!',
      },
      {
        question: 'Euklidesz bizonyításában miért kapunk ellentmondást az $N = p_1 p_2 \\cdots p_n + 1$ számmal?',
        options: [
          'Mert $N$ mindig prímszám, de nagyobb minden $p_i$-nél.',
          'Mert $N$-nek van $p$ prímosztója, amely egyszerre osztja $N$-et és $p_1 \\cdots p_n$-t, így $p \\mid 1$ adódna.',
          'Mert $N$ páratlan, ezért nem osztható $2$-vel.',
        ],
        correct: 1,
        feedback:
          '$N$ nem feltétlenül prím (pl. $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 59 \\cdot 509$), de $N > 1$ miatt biztosan van $p$ prímosztója, és ha minden prím benne lenne a listában, akkor $p \\mid (N - p_1\\cdots p_n) = 1$, ami lehetetlen.',
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Oszthatóság ($a \\mid b$):** létezik $k \\in \\mathbb{Z}$, hogy $b = ak$. A bal oldalon az osztó, a jobb oldalon a többszörös áll.',
      '**Oszthatósági szabályok:** végződés ($2, 4, 8, 5, 10, 25$), számjegyösszeg ($3, 9$), relatív prím párok ($6 = 2\\cdot 3$, $12 = 3\\cdot 4$, $15 = 3\\cdot 5$, $36 = 4\\cdot 9$, $45 = 5\\cdot 9$).',
      '**Prímszám:** pontosan $2$ pozitív osztója van ($1$ se nem prím, se nem összetett; $2$ az egyetlen páros prím). Prímteszthez elég $\\sqrt{n}$-ig próbálni a prímeket.',
      '**LNKO:** közös prímtényezők kisebb kitevőjű hatványainak szorzata (darabolás, egyforma csomagok).',
      '**LKKT:** összes prímtényező nagyobb kitevőjű hatványainak szorzata (találkozás, periódusok).',
      '**Két számra:** $\\text{LNKO}(a, b) \\cdot \\text{LKKT}(a, b) = a \\cdot b$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Oszthatóság tulajdonságai:** tranzitivitás, szorzat és lineáris kombináció oszthatósága ($d \\mid a, d \\mid b \\Rightarrow d \\mid ax + by$), Euklidesz lemmája ($p \\mid ab \\Rightarrow p \\mid a$ vagy $p \\mid b$).',
      '**Maradékos osztás:** $a = bq + r$, $0 \\le r < b$ (egyértelmű; negatív $a$-nál is $r \\ge 0$). Négyzetszám $3$-as és $4$-es maradéka csak $0$ vagy $1$.',
      '**Pozitív osztók száma:** ha $n = p_1^{\\alpha_1} \\cdots p_k^{\\alpha_k}$, akkor $d(n) = (\\alpha_1 + 1)\\cdots(\\alpha_k + 1)$. Páratlan sok osztó $\\iff$ négyzetszám.',
      '**Euklidesz tétele:** végtelen sok prímszám van (indirekt bizonyítás az $N = p_1\\cdots p_n + 1$ szám egy $p$ prímosztójával).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a lépésről lépésre levezetett mintapéldákat, a tipikus érettségi hibákat és a pontozott vizsgafeladatokat!',
  },
];
