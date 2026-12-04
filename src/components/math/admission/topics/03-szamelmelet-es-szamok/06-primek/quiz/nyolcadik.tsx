import type { PracticeQuizSet } from '../../../../types';
import { EratosthenesGrid, ParityPrimeDiagram, PrimeCheckSteps } from '../figures';

/**
 * 3.6 Prímszámok és összetett számok – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Prímszámok 100-ig (25 db), √n-es próbaosztás (100 fölött is), álprím csapdák (51, 57, 87, 91, 119, 133, 143, 161, 187),
 * paritási érvelés két és három/négy prímmel, mírp számok, prímek négyzetei és feltételes feladatok.
 */

export const primekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'prim8-e-1',
      question: `Hány prímszám van $1$-től $100$-ig?`,
      options: [`$24$`, `$25$`, `$26$`, `$27$`],
      correctAnswer: 1,
      explanation: `$50$-ig $15$ prímszám van, $51$ és $100$ között még $10$ darab ($53, 59, 61, 67, 71, 73, 79, 83, 89, 97$), tehát összesen **$25$** prímszám található $100$-ig.`,
      questionTypeBadge: 'Prímek 100-ig',
    },
    {
      id: 'prim8-e-2',
      question: `Az alábbiak közül melyik szám **prímszám**?`,
      options: [`$57$`, `$87$`, `$91$`, `$89$`],
      correctAnswer: 3,
      explanation: `Az $57 = 3 \\cdot 19$, a $87 = 3 \\cdot 29$ és a $91 = 7 \\cdot 13$ mind összetett számok. A **$89$**-et sem a $2$, sem a $3$, sem az $5$, sem a $7$ nem osztja, ezért prímszám.`,
      questionTypeBadge: 'Álprím csapda',
      figure: (
        <PrimeCheckSteps
          targetLabel="?"
          boundLabel="100-ig elég: 2, 3, 5, 7"
          checks={[
            { p: 2, status: 'unknown' },
            { p: 3, status: 'unknown' },
            { p: 5, status: 'unknown' },
            { p: 7, status: 'unknown' },
          ]}
          verdict="?"
          verdictTone="unknown"
        />
      ),
    },
    {
      id: 'prim8-e-3',
      question: `Egy $100$-nál kisebb $n > 1$ egész számról el akarjuk dönteni, hogy prím-e. Mely prímszámokig **elég** elvégezni a próbaosztást?`,
      options: [`$7$-ig ($2, 3, 5, 7$)`, `$11$-ig ($2, 3, 5, 7, 11$)`, `$13$-ig`, `$47$-ig`],
      correctAnswer: 0,
      explanation: `Mivel $11^2 = 121 > 100$, minden $100$-nál kisebb összetett számnak van $11$-nél kisebb prímtényezője. Tehát elég a **$2, 3, 5, 7$** prímszámokkal ellenőrizni az oszthatóságot.`,
      questionTypeBadge: 'Próbaosztás √n-ig',
    },
    {
      id: 'prim8-e-4',
      question: `Hány prímszám esik $90$ és $100$ **közé**?`,
      options: [`$1$`, `$2$`, `$3$`, `$0$`],
      correctAnswer: 0,
      explanation: `A $90$ és $100$ közötti páratlanok közül $91 = 7 \\cdot 13$, $93 = 3 \\cdot 31$, $95 = 5 \\cdot 19$ és $99 = 9 \\cdot 11$ mind összetettek. Egyetlen prímszám van ebben a tizesben: a **$97$**.`,
      questionTypeBadge: 'Prímek 100-ig',
      figure: <EratosthenesGrid max={100} hideMarks highlightNumbers={[91, 92, 93, 94, 95, 96, 97, 98, 99, 100]} />,
    },
    {
      id: 'prim8-e-5',
      question: `Két prímszám összege $75$. Mennyi a **nagyobbik** prím?`,
      options: [`$71$`, `$73$`, `$72$`, `$69$`],
      correctAnswer: 1,
      explanation: `Mivel $75$ páratlan, a két prím egyike biztosan páros, vagyis **$2$**. A másik prím: $75 - 2 = 73$ (ami valóban prímszám).`,
      questionTypeBadge: 'Paritás',
    },
    {
      id: 'prim8-e-6',
      question: `Két prímszám különbsége $59$. Melyik ez a két prímszám?`,
      options: [`$2$ és $61$`, `$3$ és $62$`, `$2$ és $57$`, `$5$ és $64$`],
      correctAnswer: 0,
      explanation: `Az $59$ páratlan különbség, ezért a kisebbik prím biztosan **$2$**. A nagyobbik prím $2 + 59 = 61$, és a $61$ prímszám.`,
      questionTypeBadge: 'Paritás',
      figure: <ParityPrimeDiagram left="?" op="−" right="?" result="59 (páratlan)" />,
    },
    {
      id: 'prim8-e-7',
      question: `Melyik kétjegyű prímszámnak lesz **összetett** a tükörképe (ha felcseréljük a számjegyeit)?`,
      options: [`$13$`, `$37$`, `$79$`, `$19$`],
      correctAnswer: 3,
      explanation: `A $13 \\to 31$, $37 \\to 73$ és $79 \\to 97$ mind prímszámot adnak. A **$19$** tükörképe viszont a $91 = 7 \\cdot 13$, ami összetett szám.`,
      questionTypeBadge: 'Mírp számok',
    },
    {
      id: 'prim8-e-8',
      question: `Melyik a **legkisebb háromjegyű** prímszám?`,
      options: [`$103$`, `$101$`, `$107$`, `$109$`],
      correctAnswer: 1,
      explanation: `A $100$ páros. A **$101$**-et sem a $2$, sem a $3$ ($1+0+1=2$), sem az $5$, sem a $7$ ($101 = 70 + 31$, maradék $3$) nem osztja, és mivel $11^2 = 121 > 101$, biztosan prímszám.`,
      questionTypeBadge: 'Prímség eldöntése',
    },
    {
      id: 'prim8-e-9',
      question: `Hány prímszám található a következő halmazban: $\\{1, 2, 27, 51, 53, 87, 97\\}$?`,
      options: [`$2$`, `$4$`, `$3$`, `$5$`],
      correctAnswer: 2,
      explanation: `Az $1$ nem prím. A $27 = 3 \\cdot 9$, az $51 = 3 \\cdot 17$ és a $87 = 3 \\cdot 29$ összetett számok. A prímszámok: **$2, 53, 97$**, tehát **$3$** darab.`,
      questionTypeBadge: 'Csoportosítás',
    },
    {
      id: 'prim8-e-10',
      question: `Melyik számpár alkot **ikerprímeket** $50$ és $80$ között?`,
      options: [`$57$ és $59$`, `$67$ és $69$`, `$71$ és $73$`, `$77$ és $79$`],
      correctAnswer: 2,
      explanation: `Az $57 = 3 \\cdot 19$, a $69 = 3 \\cdot 23$ és a $77 = 7 \\cdot 11$ összetett számok. A **$71$ és $73$** mindketten prímszámok, és különbségük $2$.`,
      questionTypeBadge: 'Ikerprímek',
    },
  ],
  medium: [
    {
      id: 'prim8-m-1',
      question: `Egy $250$-nél kisebb pozitív egész számról ($n > 1$) el akarjuk dönteni, hogy prím-e. Mi a **legnagyobb** prímszám, amellyel még biztosan ellenőrizni kell az oszthatóságot?`,
      options: [`$11$`, `$13$`, `$17$`, `$19$`],
      correctAnswer: 1,
      explanation: `A $\\sqrt{n}$-es szabály szerint elég a $p \\le \\sqrt{250} \\approx 15{,}8$ prímszámokkal próbálkozni (hiszen $17^2 = 289 > 250$). Ezek közül a legnagyobb a **$13$** ($2, 3, 5, 7, 11, 13$).`,
      questionTypeBadge: 'Próbaosztás √n-ig',
    },
    {
      id: 'prim8-m-2',
      question: `Az alábbi háromjegyű számok közül melyik **prímszám**?`,
      options: [`$119$`, `$143$`, `$131$`, `$133$`],
      correctAnswer: 2,
      explanation: `A $119 = 7 \\cdot 17$, a $133 = 7 \\cdot 19$ és a $143 = 11 \\cdot 13$ mind összetettek. A **$131$**-et sem a $2, 3, 5, 7, 11$ nem osztja, és mivel $13^2 = 169 > 131$, a $131$ prímszám.`,
      questionTypeBadge: 'Prímség 100 fölött',
      figure: (
        <PrimeCheckSteps
          targetLabel="?"
          boundLabel="Elég: 2, 3, 5, 7, 11"
          checks={[
            { p: 2, status: 'unknown' },
            { p: 3, status: 'unknown' },
            { p: 5, status: 'unknown' },
            { p: 7, status: 'unknown' },
            { p: 11, status: 'unknown' },
          ]}
          verdict="?"
          verdictTone="unknown"
        />
      ),
    },
    {
      id: 'prim8-m-3',
      question: `Három prímszám szorzata $170$. Mennyi a három prímszám **összege**?`,
      options: [`$24$`, `$19$`, `$27$`, `$22$`],
      correctAnswer: 0,
      explanation: `A $170$ $0$-ra végződik, tehát osztható $10 = 2 \\cdot 5$-tel: $170 = 2 \\cdot 5 \\cdot 17$. Mindhárom prímszám, összegük $2 + 5 + 17 = 24$.`,
      questionTypeBadge: 'Szorzatból prímek',
    },
    {
      id: 'prim8-m-4',
      question: `Három különböző prímszám összege $30$. A két nagyobbik különbsége $6$. Mekkora a **középső** prím?`,
      options: [`$7$`, `$13$`, `$11$`, `$17$`],
      correctAnswer: 2,
      explanation: `Három különböző prím összege páros ($30$), ezért a legkisebbük biztosan **$2$**. A másik kettő összege $28$, különbségük $6$, tehát a középső $(28 - 6) : 2 = 11$, a legnagyobb $17$ (mindkettő prím).`,
      questionTypeBadge: 'Három prím',
    },
    {
      id: 'prim8-m-5',
      question: `Hány olyan kétjegyű prímszám van, amelynek a számjegyeit felcserélve egy **másik** prímszámot kapunk?`,
      options: [`$6$`, `$8$`, `$9$`, `$10$`],
      correctAnswer: 1,
      explanation: `Mindkét jegy csak $1, 3, 7$ vagy $9$ lehet (a $11$ nem jó, mert ugyanazt adja vissza). A jó párok: $(13, 31)$, $(17, 71)$, $(37, 73)$ és $(79, 97)$ — ez $4$ pár, vagyis **$8$** szám. (A $19 \\to 91 = 7 \\cdot 13$ és a $39 = 3 \\cdot 13$ kiesnek.)`,
      questionTypeBadge: 'Mírp számok',
    },
    {
      id: 'prim8-m-6',
      question: `Hány prímszám található $50$ és $100$ **között**?`,
      options: [`$8$`, `$9$`, `$11$`, `$10$`],
      correctAnswer: 3,
      explanation: `Az $50$ és $100$ közötti prímszámok: $53, 59, 61, 67, 71, 73, 79, 83, 89, 97$ — összesen **$10$** darab.`,
      questionTypeBadge: 'Számlálás',
      figure: <EratosthenesGrid max={100} hideMarks />,
    },
    {
      id: 'prim8-m-7',
      question: `Hány különböző módon írható fel a $40$ két prímszám összegeként (az összeadandók sorrendje nem számít)?`,
      options: [`$2$`, `$3$`, `$4$`, `$5$`],
      correctAnswer: 1,
      explanation: `Végigpróbálva a prímeket $20$-ig: **$3 + 37$** ✓, **$11 + 29$** ✓, **$17 + 23$** ✓. (A $13 + 27$-ben $27 = 3 \\cdot 9$, a $19 + 21$-ben $21 = 3 \\cdot 7$ összetett.) Összesen **$3$** módon.`,
      questionTypeBadge: 'Szisztematikus keresés',
    },
    {
      id: 'prim8-m-8',
      question: `Két prímszám négyzetének összege $58$. Mennyi a két prímszám **szorzata**?`,
      options: [`$14$`, `$15$`, `$21$`, `$35$`],
      correctAnswer: 2,
      explanation: `A $58$-nál kisebb prímek négyzetei: $4, 9, 25, 49$. Ezek közül csak $9 + 49 = 58$, vagyis $3^2 + 7^2 = 58$. A két prímszám $3$ és $7$, szorzatuk $3 \\cdot 7 = 21$.`,
      questionTypeBadge: 'Prímek négyzete',
    },
    {
      id: 'prim8-m-9',
      question: `Legyen $p$ és $q$ két **különböző** prímszám. Melyik állítás **igaz** mindig a $p \\cdot q$ szorzatra?`,
      options: [
        `Pontosan $4$ pozitív osztója van.`,
        `Pontosan $3$ pozitív osztója van.`,
        `Mindig páratlan szám.`,
        `Lehet prímszám is.`,
      ],
      correctAnswer: 0,
      explanation: `A $p \\cdot q$ szorzat pozitív osztói pontosan az $1, p, q$ és a $p \\cdot q$ — ez mindig **$4$** különböző pozitív osztó. (Csak akkor lenne páratlan, ha egyik sem $2$.)`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'prim8-m-10',
      question: `Az $1, 3, 7, 9$ számjegyekből (ismétlés nélkül) képezhető $12$ kétjegyű szám közül **hány** prímszám?`,
      options: [`$8$`, `$10$`, `$11$`, `$9$`],
      correctAnswer: 3,
      explanation: `A $12$ számból csak három összetett akad: $39 = 3 \\cdot 13$, $91 = 7 \\cdot 13$ és $93 = 3 \\cdot 31$. A többi **$9$** mind prímszám: $13, 17, 19, 31, 37, 71, 73, 79, 97$.`,
      questionTypeBadge: 'Számképzés',
    },
  ],
  hard: [
    {
      id: 'prim8-h-1',
      question: `Két prímszám négyzetének különbsége $40$, azaz $p^2 - q^2 = 40$. Mennyi $p + q$ értéke?`,
      options: [`$10$`, `$12$`, `$14$`, `$20$`],
      correctAnswer: 0,
      explanation: `$p^2 - q^2 = (p - q)(p + q) = 40$. Ha $q = 2$, akkor $p^2 = 44$ (nem négyzetszám), így mindkettő páratlan prím, tehát $p - q$ és $p + q$ is páros. Az egyetlen megfelelő felbontás $4 \\cdot 10 = 40$ (mert $2 \\cdot 20$ esetén $q = 9$ nem prím). Innen $p + q = 10$ ($p = 7, q = 3$).`,
      questionTypeBadge: 'Algebra és prímek',
    },
    {
      id: 'prim8-h-2',
      question: `Három különböző prímszám összege $48$. A két kisebbik szorzata $34$. Mennyi a **legnagyobb** prím?`,
      options: [`$25$`, `$29$`, `$31$`, `$27$`],
      correctAnswer: 1,
      explanation: `A $48$ páros összeg, így a három különböző prím legkisebbje biztosan **$2$**. A második prím $34 : 2 = 17$, a legnagyobb pedig $48 - 2 - 17 = 29$ (ami prím!).`,
      questionTypeBadge: 'Három prím',
    },
    {
      id: 'prim8-h-3',
      question: `Hány olyan $p$ prímszám létezik, amelyre $p$, $p + 10$ és $p + 14$ **mindhárman prímszámok**?`,
      options: [`$0$`, `$2$`, `$1$`, `Végtelen sok`],
      correctAnswer: 2,
      explanation: `Ha $p = 2$: $2, 12, 16$ nem prím. Ha $p = 3$: **$3, 13, 17$** mindhárom prím! Ha $p > 3$, akkor $p$ nem osztható $3$-mal: ha $3$-mal osztva $1$ a maradéka, akkor $p + 14$ osztható $3$-mal; ha $2$ a maradéka, akkor $p + 10$ osztható $3$-mal. Így csak **$1$** ilyen prímszám van ($p = 3$).`,
      questionTypeBadge: 'Maradékos érvelés',
    },
    {
      id: 'prim8-h-4',
      question: `Hány olyan $p$ prímszám van, amelyre $p^2 + 2$ is prímszám?`,
      options: [`$0$`, `$1$`, `$2$`, `Végtelen sok`],
      correctAnswer: 1,
      explanation: `Ha $p = 2$, $2^2 + 2 = 6$ (összetett). Ha $p = 3$, $3^2 + 2 = 11$ (prím!). Ha $p > 3$, akkor $p$ nem osztható $3$-mal, ezért $p^2$ mindig $1$ maradékot ad $3$-mal osztva, így $p^2 + 2$ osztható $3$-mal (és nagyobb $3$-nál). Tehát csak **$1$** ilyen prím van.`,
      questionTypeBadge: 'Maradékos érvelés',
    },
    {
      id: 'prim8-h-5',
      question: `Az alábbi háromjegyű számok közül melyik **prímszám**?`,
      options: [`$161$`, `$169$`, `$187$`, `$173$`],
      correctAnswer: 3,
      explanation: `A $161 = 7 \\cdot 23$, a $169 = 13 \\cdot 13$ és a $187 = 11 \\cdot 17$ mind összetett számok. A **$173$**-at sem a $2, 3, 5, 7, 11, 13$ nem osztja, és mivel $17^2 = 289 > 173$, a $173$ prímszám.`,
      questionTypeBadge: 'Prímség 100 fölött',
      figure: (
        <PrimeCheckSteps
          targetLabel="?"
          boundLabel="Elég: 2, 3, 5, 7, 11, 13"
          checks={[
            { p: 2, status: 'unknown' },
            { p: 3, status: 'unknown' },
            { p: 5, status: 'unknown' },
            { p: 7, status: 'unknown' },
            { p: 11, status: 'unknown' },
            { p: 13, status: 'unknown' },
          ]}
          verdict="?"
          verdictTone="unknown"
        />
      ),
    },
    {
      id: 'prim8-h-6',
      question: `Hány olyan $100$-nál kisebb prímszám van, amelynek a számjegyei összege $10$?`,
      options: [`$3$`, `$4$`, `$2$`, `$5$`],
      correctAnswer: 0,
      explanation: `A $10$-es jegyösszegű számok $100$-ig: $19, 28, 37, 46, 55, 64, 73, 82, 91$. A párosak és az $55$ kiesnek, a $91 = 7 \\cdot 13$ pedig összetett! Marad **$3$** prímszám: $19, 37$ és $73$.`,
      questionTypeBadge: 'Álprím csapda',
    },
    {
      id: 'prim8-h-7',
      question: `Négy **különböző** prímszám összege $21$. Mennyi a négy prímszám **szorzata**?`,
      options: [`$210$`, `$330$`, `$390$`, `$270$`],
      correctAnswer: 1,
      explanation: `Négy páratlan szám összege páros lenne, ezért a négy különböző prím között biztosan szerepel a **$2$**. A maradék három páratlan prím összege $21 - 2 = 19$. Az egyetlen három különböző páratlan prím, amelyek összege $19$, a $3, 5, 11$ (mert $3+5+7=15$, $3+7+11=21$, $5+7+11=23$). Szorzatuk $2 \\cdot 3 \\cdot 5 \\cdot 11 = 330$.`,
      questionTypeBadge: 'Négy prím',
    },
    {
      id: 'prim8-h-8',
      question: `Egy $3$-nál nagyobb prímszámot elosztunk $6$-tal. Mely maradékokat kaphatjuk?`,
      options: [
        `Csak $1$-et vagy $5$-öt.`,
        `Csak $1$-et, $3$-at vagy $5$-öt.`,
        `$1$-et, $2$-t, $3$-at vagy $5$-öt.`,
        `Csak $1$-et vagy $3$-at.`,
      ],
      correctAnswer: 0,
      explanation: `Ha a $6$-tal való osztási maradék $0, 2$ vagy $4$ lenne, a szám páros (és $>2$); ha $3$ lenne, akkor osztható lenne $3$-mal (és $>3$). Ezért $3$-nál nagyobb prím $6$-tal osztva csak **$1$ vagy $5$** maradékot adhat.`,
      questionTypeBadge: 'Maradékosztályok',
    },
    {
      id: 'prim8-h-9',
      question: `Hány **összetett** szám található két szomszédos prímszám, a $89$ és a $97$ között?`,
      options: [`$5$`, `$6$`, `$7$`, `$8$`],
      correctAnswer: 2,
      explanation: `A $89$ és a $97$ közötti egész számok: $90, 91, 92, 93, 94, 95, 96$ — mind a **$7$** összetett ($91 = 7 \\cdot 13$, $93 = 3 \\cdot 31$, $95 = 5 \\cdot 19$, a többiek párosak).`,
      questionTypeBadge: 'Prímhézag',
    },
    {
      id: 'prim8-h-10',
      question: `Melyik állítás **igaz**?`,
      options: [
        `Ha $p$ és $q$ prímszámok, akkor $p \\cdot q + 1$ mindig prím.`,
        `Minden $5$-nél nagyobb prímszám utolsó számjegye $1, 3, 7$ vagy $9$.`,
        `Ha egy kétjegyű szám nem osztható $2$-vel, $3$-mal és $5$-tel, akkor prím.`,
        `Két prímszám összege soha nem lehet prímszám.`,
      ],
      correctAnswer: 1,
      explanation: `Egy $5$-nél nagyobb prím nem lehet páros (nem végződhet $0, 2, 4, 6, 8$-ra) és nem osztható $5$-tel (nem végződhet $0$-ra vagy $5$-re), így az utolsó jegye csak **$1, 3, 7$ vagy $9$** lehet. A többi cáfolata: $2 \\cdot 7 + 1 = 15$; $49 = 7 \\cdot 7$; $2 + 3 = 5$.`,
      questionTypeBadge: 'Igaz-hamis',
    },
  ],
  cheatSheets: [
    {
      title: 'Prímek 100-ig (25 db)',
      items: [
        '1–50 (15 db): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.',
        '51–100 (10 db): 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.',
        'Az 1 sem nem prím, sem nem összetett; a 2 az egyetlen páros prímszám.',
      ],
    },
    {
      title: 'Prímség gyors eldöntése (√n)',
      items: [
        'Elég a p ≤ √n prímekkel próbálkozni: 100-ig elég a 2, 3, 5, 7 (mert 11² = 121 > 100).',
        '200-ig elég: 2, 3, 5, 7, 11, 13 (mert 17² = 289).',
        'Álprím csapdák: 51 = 3·17, 57 = 3·19, 87 = 3·29, 91 = 7·13, 119 = 7·17, 143 = 11·13.',
      ],
    },
    {
      title: 'Paritási trükkök prímekkel',
      items: [
        'Két prím összege vagy különbsége páratlan → az egyikük biztosan 2!',
        'Három különböző prím összege páros → a legkisebbük biztosan 2!',
        'Négy különböző prím összege páratlan → a legkisebbük biztosan 2!',
      ],
    },
    {
      title: 'Ikerprímek, mírp számok, maradékok',
      items: [
        'Mírp párok két jeggyel (8 szám): 13↔31, 17↔71, 37↔73, 79↔97.',
        'Egyetlen p, p+2, p+4 prímhármas a (3, 5, 7), mert 3 fölött az egyik osztható 3-mal.',
        'Minden 3-nál nagyobb prím 6-tal osztva 1 vagy 5 maradékot ad.',
      ],
    },
  ],
};
