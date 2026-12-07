import type { PracticeQuizSet } from '../../../../types';
import {
  DigitConstraintQuiz,
  Div4EndingQuiz,
  ForbiddenSeatsQuiz,
  GridPathQuiz,
  VennThreeBlankQuiz,
} from './emelt-figures';

/**
 * 2.1 Összeszámlálás, szorzási szabály – emelt szintű gyakorló kvíz (érettségi).
 * easy: 2-halmazos szita, pontosan egy előfordulás, 4-jegyű esetszétválasztás, tiltott pozíciók 4 elemre;
 * medium: 3-halmazos szita, összetett esetszétválasztás (nagyság + paritás), 4-gyel/25-tel oszthatóság;
 * hard: nehezebb 3-halmazos és fixpontmentes szita, két megkötéses számképzés, maradékosztályos oszthatóság.
 */

export const osszeszamlalasQuizEmelt: PracticeQuizSet = {
  easy: [
    {
      id: 'osz-e-e-1',
      question: `Az $1$-től $60$-ig terjedő pozitív egész számok közül hány osztható **2-vel vagy 3-mal**?`,
      options: ['$50$', '$40$', '$30$', '$45$'],
      correctAnswer: 1,
      explanation: `A $60$ számból 2-vel osztható $30$, 3-mal osztható $20$, mindkettővel (6-tal) osztható $10$. Logikai szitával: $30 + 20 - 10 = 40$. Az $50 = 30 + 20$ duplán számolta a 6-tal oszthatókat; a $30$ kétszer vonta ki a 10-et; a $45$ számolási hiba.`,
      questionTypeBadge: 'Logikai szita (2 halmaz)',
    },
    {
      id: 'osz-e-e-2',
      question: `Hány olyan négyjegyű pozitív egész szám van, amelynek **minden számjegye különböző**?`,
      options: ['$4536$', '$5040$', '$3024$', '$4096$'],
      correctAnswer: 0,
      explanation: `Első helyre $9$ féle ($1..9$), másodikra $9$ féle (a $0$ visszajön), harmadikra $8$, negyedikre $7$: $9 \\cdot 9 \\cdot 8 \\cdot 7 = 4536$. Az $5040 = 10 \\cdot 9 \\cdot 8 \\cdot 7$ a $0$-t elöl is engedte; a $3024 = 9 \\cdot 8 \\cdot 7 \\cdot 6$ kihagyta a $0$-t a többi helyről is; a $4096 = 8^4$ rossz képlet.`,
      questionTypeBadge: 'Számképzés',
    },
    {
      id: 'osz-e-e-3',
      question: `Hány olyan háromjegyű pozitív egész szám van, amelyben **pontosan egyszer** szerepel a $9$-es számjegy?`,
      options: ['$243$', '$216$', '$225$', '$252$'],
      correctAnswer: 2,
      explanation: `Bontsuk a $9$-es helye szerint! Elöl: $1 \\cdot 9 \\cdot 9 = 81$. Középen: $8 \\cdot 1 \\cdot 9 = 72$ (elöl nem lehet $0$ és $9$). Hátul: $8 \\cdot 9 \\cdot 1 = 72$. Összesen $81 + 72 + 72 = 225$. A $243 = 3 \\cdot 81$ megfeledkezett róla, hogy a $0$ nem állhat elöl; a $216 = 3 \\cdot 72$ az első esetben is csak $72$-t számolt; a $252$ a „legalább egy 9-es” eredménye ($900 - 8 \\cdot 9 \\cdot 9$).`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz-e-e-4',
      question: `Hány olyan négyjegyű pozitív egész szám létezik, amelyben szerepel **legalább egy $0$**?`,
      options: ['$2700$', '$3439$', '$2160$', '$2439$'],
      correctAnswer: 3,
      explanation: `Komplementer elv: összes négyjegyű szám $9000$; amelyekben nincs $0$: $9^4 = 6561$. A különbség: $9000 - 6561 = 2439$. A $3439 = 10^4 - 9^4$ a $0$-val kezdődő négyjegyű kódokat is beleszámolta; a $2700 = 3 \\cdot 900$ duplán számolta a több nullás eseteket; a $2160$ hibás szorzat.`,
      questionTypeBadge: 'Komplementer elv',
    },
    {
      id: 'osz-e-e-5',
      question: `Egy 50 fős csoportban 32-en beszélnek angolul, 24-en németül, és 8-an egyik nyelven sem. Hányan beszélnek **mindkét** nyelven?`,
      options: ['$14$', '$6$', '$18$', '$12$'],
      correctAnswer: 0,
      explanation: `Legalább egy nyelven beszél: $|A \\cup N| = 50 - 8 = 42$. A szita képletéből $|A \\cap N| = |A| + |N| - |A \\cup N| = 32 + 24 - 42 = 14$. A $6 = 32 + 24 - 50$ megfeledkezett a 8 főről, aki egyiket sem beszéli; a $18$ és $12$ számolási hiba.`,
      questionTypeBadge: 'Logikai szita',
    },
    {
      id: 'osz-e-e-6',
      question: `Hány $500$-nál nagyobb háromjegyű szám létezik, amelynek **minden számjegye különböző**?`,
      options: ['$320$', '$360$', '$400$', '$280$'],
      correctAnswer: 1,
      explanation: `Mivel az $500$-ban két $0$ van, a „$> 500$” és „különböző jegyek” pontosan azt jelenti, hogy az első jegy $\\in \\{5, 6, 7, 8, 9\\}$ ($5$ féle). A második helyre a maradék $9$, a harmadikra $8$ jegy kerülhet: $5 \\cdot 9 \\cdot 8 = 360$. A $320 = 5 \\cdot 8 \\cdot 8$ kihagyta a $0$-t a második helyről; a $400 = 4 \\cdot 10 \\cdot 10$ hibás modell; a $280 = 5 \\cdot 8 \\cdot 7$ kétszer is csökkentette a lehetőségeket.`,
      questionTypeBadge: 'Számképzés korláttal',
    },
    {
      id: 'osz-e-e-7',
      question: `Az $1$-től $100$-ig terjedő pozitív egészek közül hány osztható **3-mal vagy 5-tel**?`,
      options: ['$53$', '$41$', '$47$', '$50$'],
      correctAnswer: 2,
      explanation: `3-mal osztható $\\lfloor 100/3 \\rfloor = 33$, 5-tel osztható $100/5 = 20$, 15-tel osztható $\\lfloor 100/15 \\rfloor = 6$. Szitával: $33 + 20 - 6 = 47$. Az $53 = 33 + 20$ nem vonta ki a 15-tel oszthatókat; a $41 = 47 - 6$ kétszer vonta ki őket; az $50$ kerekítési hiba.`,
      questionTypeBadge: 'Logikai szita',
    },
    {
      id: 'osz-e-e-8',
      question: `Hány olyan négyjegyű **páros** szám van, amelynek minden számjegye különböző?`,
      options: ['$2240$', '$2520$', '$2016$', '$2296$'],
      correctAnswer: 3,
      explanation: `$0$-ra végződik: $9 \\cdot 8 \\cdot 7 \\cdot 1 = 504$. Nem $0$-ra ($2, 4, 6, 8$, $4$ féle): elöl $8$ (nem $0$, nem utolsó), középen $8 \\cdot 7 \\Rightarrow 8 \\cdot 8 \\cdot 7 \\cdot 4 = 1792$. Összesen $504 + 1792 = 2296$. A $2240 = 8 \\cdot 8 \\cdot 7 \\cdot 5$ a páratlan négyjegyűek száma; a $2520 = 9 \\cdot 8 \\cdot 7 \\cdot 5$ nem kezelte külön a $0$-t; a $2016$ mindkét esetben $8$-cal számolt elöl.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
    {
      id: 'osz-e-e-9',
      question: `Négy számozott kártyát ($1, 2, 3, 4$) sorba rakunk. Hány sorrendben teljesül, hogy az $1$-es **nincs** az 1. helyen, és a $2$-es **nincs** a 2. helyen?`,
      options: ['$14$', '$12$', '$16$', '$18$'],
      correctAnswer: 0,
      explanation: `Összes sorrend $4! = 24$. Az $1$-es az 1. helyen: $3! = 6$. A $2$-es a 2. helyen: $3! = 6$. Mindkettő a helyén: $2! = 2$. Komplementer szitával: $24 - (6 + 6 - 2) = 14$. A $12 = 24 - 6 - 6$ elfelejtette visszaadni a 2 közös esetet; a $16$ hibásan kétszer adta vissza; a $18 = 24 - 6$ csak egy feltételt vont le.`,
      questionTypeBadge: 'Tiltott pozíciók',
    },
    {
      id: 'osz-e-e-10',
      question: `Hány olyan háromjegyű szám létezik, amelyben **pontosan egyszer** szerepel a $0$ számjegy?`,
      options: ['$171$', '$162$', '$180$', '$153$'],
      correctAnswer: 1,
      explanation: `A $0$ nem állhat elöl, így két helyre kerülhet: középre ($9 \\cdot 1 \\cdot 9 = 81$) vagy hátulra ($9 \\cdot 9 \\cdot 1 = 81$). Összesen $81 + 81 = 162$. A $171 = 900 - 729$ a „legalább egy 0” esete (benne van a $100, 200, \\dots, 900$ is); a $180 = 2 \\cdot 9 \\cdot 10$ nem zárta ki a második $0$-t; a $153$ hibás kivonás.`,
      questionTypeBadge: 'Esetszétválasztás',
    },
  ],

  medium: [
    {
      id: 'osz-e-m-1',
      question: `Az $1$-től $60$-ig terjedő pozitív egész számok közül hány **nem** osztható sem $2$-vel, sem $3$-mal, sem $5$-tel?`,
      options: ['$12$', '$14$', '$16$', '$18$'],
      correctAnswer: 2,
      explanation: `Háromhalmazos szita: $|A \\cup B \\cup C| = 30 + 20 + 12 - 10 - 6 - 4 + 2 = 44$. Amelyik egyikkel sem osztható: $60 - 44 = 16$. A $18$ elfelejtette hozzáadni a $+2$-t (a 30-cal oszthatókat) az unióhoz; a $14$ kétszer adta hozzá; a $12$ becslési hiba.`,
      questionTypeBadge: 'Logikai szita (3 halmaz)',
      figure: <VennThreeBlankQuiz />,
    },
    {
      id: 'osz-e-m-2',
      question: `Hány olyan $500$-nál nagyobb háromjegyű **páros** szám van, amelynek minden számjegye különböző?`,
      options: ['$184$', '$200$', '$176$', '$192$'],
      correctAnswer: 0,
      explanation: `Bontsuk az első jegy paritása szerint! Páratlan első jegy ($5, 7, 9 \\rightarrow 3$ féle): utolsó jegy $5$ féle páros, középső $8 \\Rightarrow 3 \\cdot 8 \\cdot 5 = 120$. Páros első jegy ($6, 8 \\rightarrow 2$ féle): utolsó jegy $4$ féle páros, középső $8 \\Rightarrow 2 \\cdot 8 \\cdot 4 = 64$. Összesen $120 + 64 = 184$. A $200 = 5 \\cdot 8 \\cdot 5$ figyelmen kívül hagyta, hogy a 6 és 8 csökkenti a páros végződések számát.`,
      questionTypeBadge: 'Összetett esetszétválasztás',
      figure: <DigitConstraintQuiz />,
    },
    {
      id: 'osz-e-m-3',
      question: `Öt különböző könyvet ($1, 2, 3, 4, 5$) állítunk sorba a polcon. Hány sorrendben **nem** kerül az $1$-es könyv az 1. helyre **és** a $2$-es sem a 2. helyre?`,
      options: ['$72$', '$78$', '$84$', '$96$'],
      correctAnswer: 1,
      explanation: `Összes sorrend $5! = 120$. Egy tiltott elem a helyén: $4! = 24$ (kétféleképpen). Mindkettő a helyén: $3! = 6$. Jó sorrendek: $120 - 24 - 24 + 6 = 78$. A $72 = 120 - 48$ elhagyta a $+6$ korrekciót; a $84$ kétszer adta hozzá a $6$-ot; a $96 = 120 - 24$ csak egy feltételt kezelt.`,
      questionTypeBadge: 'Tiltott pozíciók',
      figure: <ForbiddenSeatsQuiz />,
    },
    {
      id: 'osz-e-m-4',
      question: `Hány olyan **25-tel osztható** négyjegyű pozitív egész szám létezik, amelynek minden számjegye különböző?`,
      options: ['$147$', '$168$', '$154$', '$162$'],
      correctAnswer: 2,
      explanation: `A 25-tel osztható különböző jegyű végződések: $50$, $25$, $75$ (a $00$ kiesik). Az $50$-es végződésnél a $0$ már foglalt, így az első két jegy $8 \\cdot 7 = 56$-féle. A $25$ és $75$ végződéseknél ($2$ db) a $0$ nincs elhasználva: első jegy $7$ féle (nem $0$, nem a két hátsó), második $7$ féle (a $0$ visszajön) $\\Rightarrow 2 \\cdot 7 \\cdot 7 = 98$. Összesen $56 + 98 = 154$. A $147 = 3 \\cdot 49$ az $50$-es esetet is $7 \\cdot 7$-tel számolta; a $168 = 3 \\cdot 56$ elöl megengedte a $0$-t.`,
      questionTypeBadge: 'Oszthatóság + esetszétválasztás',
    },
    {
      id: 'osz-e-m-5',
      question: `Az $1, 2, 3, 4, 5$ számjegyekből hány **4-gyel osztható** háromjegyű szám képezhető, ha minden számjegy különböző?`,
      options: ['$16$', '$15$', '$10$', '$12$'],
      correctAnswer: 3,
      explanation: `Az utolsó két számjegynek 4-gyel osztható, különböző jegyű számnak kell lennie az $\\{1, 2, 3, 4, 5\\}$ készletből. Ezek pontosan: $12, 24, 32, 52$ ($4$ db; a $44$ ismétel). Mindegyik végződéshez a maradék $3$ jegy bármelyike állhat elöl: $4 \\cdot 3 = 12$. A $15 = 5 \\cdot 3$ a $44$-et is beleszámolta; a $16 = 4 \\cdot 4$ ismétléssel számolt az első helyen.`,
      questionTypeBadge: '4-gyel oszthatóság',
      figure: <Div4EndingQuiz />,
    },
    {
      id: 'osz-e-m-6',
      question: `Egy $80$ fős konferencián $45$-en beszélnek angolul, $35$-en németül, $25$-en franciául; $15$-en angolul és németül, $10$-en angolul és franciául, $8$-an németül és franciául; $3$-an mindhárom nyelven. Hányan beszélnek **legalább egy** nyelvet a három közül?`,
      options: ['$75$', '$72$', '$69$', '$78$'],
      correctAnswer: 0,
      explanation: `Logikai szitával: $(45 + 35 + 25) - (15 + 10 + 8) + 3 = 105 - 33 + 3 = 75$. A $72$ elhagyta a $+3$-at; a $69$ levonta a $3$-at hozzáadás helyett; a $78$ kétszer adta hozzá a $3$-at.`,
      questionTypeBadge: 'Logikai szita (3 halmaz)',
    },
    {
      id: 'osz-e-m-7',
      question: `Hány $2300$-nál kisebb négyjegyű pozitív egész szám van, amelynek **minden számjegye különböző**?`,
      options: ['$672$', '$616$', '$560$', '$644$'],
      correctAnswer: 1,
      explanation: `Bontsuk az első jegy szerint! Ha $1$-gyel kezdődik: $1 \\cdot 9 \\cdot 8 \\cdot 7 = 504$. Ha $2$-vel kezdődik: a második jegy csak $0$ vagy $1$ lehet ($2$ féle, mert a $2$ foglalt és $3$ már $\\ge 2300$), a maradék két helyre $8 \\cdot 7 = 56 \\Rightarrow 2 \\cdot 56 = 112$. Összesen $504 + 112 = 616$. A $672 = 504 + 3 \\cdot 56$ a $22\\text{xx}$ vagy $23\\text{xx}$ esetek közül is számolt; az $560 = 504 + 56$ kihagyta a $20\\text{xx}$ vagy $21\\text{xx}$ esetet.`,
      questionTypeBadge: 'Összetett esetszétválasztás',
    },
    {
      id: 'osz-e-m-8',
      question: `Hány olyan négyjegyű pozitív egész szám van, amelyben **pontosan egyszer** szerepel a $3$-as számjegy?`,
      options: ['$2916$', '$2592$', '$2673$', '$2430$'],
      correctAnswer: 2,
      explanation: `A $3$-as az 1. helyen: $1 \\cdot 9^3 = 729$. A $3$-as a 2., 3. vagy 4. helyen ($3$ féle hely): elöl $8$ féle (nem $0$, nem $3$), a másik két helyen $9 \\cdot 9 = 81 \\Rightarrow 3 \\cdot 8 \\cdot 81 = 1944$. Összesen $729 + 1944 = 2673$. A $2916 = 4 \\cdot 9^3$ megengedte a $0$-t elöl; a $2592 = 4 \\cdot 8 \\cdot 81$ az első esetben is csak $8$-at számolt.`,
      questionTypeBadge: 'Pontos előfordulás',
    },
    {
      id: 'osz-e-m-9',
      question: `Az ábrán látható egyirányú úthálózaton hány különböző útvonal vezet $A$-ból $D$-be?`,
      options: ['$33$', '$35$', '$48$', '$41$'],
      correctAnswer: 3,
      explanation: `Három diszjunkt útvonaltípus van: $A \\to B \\to C \\to D$ ($3 \\cdot 2 \\cdot 4 = 24$), $A \\to B \\to D$ ($3 \\cdot 3 = 9$), és $A \\to C \\to D$ ($2 \\cdot 4 = 8$). Összesen $24 + 9 + 8 = 41$. A $33 = 24 + 9$ kihagyta az $A \\to C \\to D$ ágat; a $35$ elrontotta a szorzatokat; a $48$ hibásan szorozta össze a közvetlen utakat.`,
      questionTypeBadge: 'Útvonal-számlálás',
      figure: <GridPathQuiz />,
    },
    {
      id: 'osz-e-m-10',
      question: `Hány olyan háromjegyű pozitív egész szám van, amelyben **legalább kétszer** szerepel a $6$-os számjegy?`,
      options: ['$27$', '$28$', '$26$', '$36$'],
      correctAnswer: 0,
      explanation: `Közvetlenül: $66x$ ($x \\ne 6 \\rightarrow 9$ db), $6x6$ ($x \\ne 6 \\rightarrow 9$ db), $x66$ ($x \\in \\{1..9\\} \\setminus \\{6\\} \\rightarrow 8$ db), és a $666$ ($1$ db): $9 + 9 + 8 + 1 = 27$. (Komplementerrel is: $900 - 648 - 225 = 27$.) A $28$ a $066$-ot is beleszámolta; a $26$ kihagyta a $666$-ot.`,
      questionTypeBadge: 'Komplementer / esetszétválasztás',
    },
  ],

  hard: [
    {
      id: 'osz-e-h-1',
      question: `Az $1$-től $210$-ig terjedő pozitív egész számok közül hány **nem** osztható sem $2$-vel, sem $3$-mal, sem $5$-tel?`,
      options: ['$49$', '$56$', '$63$', '$42$'],
      correctAnswer: 1,
      explanation: `Szitával a 2-vel, 3-mal vagy 5-tel oszthatók száma: $105 + 70 + 42 - 35 - 21 - 14 + 7 = 154$. Amelyik egyikkel sem osztható: $210 - 154 = 56$. (Gyors ellenőrzés: minden $30$-as blokkban $8$ ilyen szám van, $7 \\cdot 8 = 56$.) A $63$ elhagyta a $+7$-et az unióból; a $49$ kétszer adta hozzá.`,
      questionTypeBadge: 'Logikai szita (3 halmaz)',
    },
    {
      id: 'osz-e-h-2',
      question: `Hány $500$-nál nagyobb, **5-tel osztható** háromjegyű szám létezik, amelynek minden számjegye különböző?`,
      options: ['$80$', '$64$', '$72$', '$68$'],
      correctAnswer: 2,
      explanation: `Bontsuk az utolsó jegy szerint! Ha $0$-ra végződik: az első jegy $\\in \\{5, 6, 7, 8, 9\\}$ ($5$ féle), középső $8$ féle $\\Rightarrow 5 \\cdot 8 = 40$. Ha $5$-re végződik: az első jegy nem lehet $5$, így $\\in \\{6, 7, 8, 9\\}$ ($4$ féle), középső $8$ féle $\\Rightarrow 4 \\cdot 8 = 32$. Összesen $40 + 32 = 72$. A $80 = 5 \\cdot 8 \\cdot 2$ engedte az $5\\text{x}5$ számokat; a $64 = 4 \\cdot 8 \\cdot 2$ kihagyta az $5\\text{x}0$ számokat.`,
      questionTypeBadge: 'Összetett esetszétválasztás',
    },
    {
      id: 'osz-e-h-3',
      question: `Hány olyan $500$-nál kisebb, **4-gyel osztható** háromjegyű szám van, amelynek minden számjegye különböző?`,
      options: ['$64$', '$72$', '$66$', '$70$'],
      correctAnswer: 3,
      explanation: `Az összes különböző jegyű, 4-gyel osztható kétjegyű végződés $22$ db ($04, 08, 12, \\dots, 96$, a $00, 44, 88$ nélkül). Bontsuk az első jegy ($1, 2, 3, 4$) szerint:
- $1$-essel kezdődő: $22 - 2 = 20$ ($12, 16$ esik ki);
- $2$-essel kezdődő: $22 - 8 = 14$ ($12, 20, 24, 28, 32, 52, 72, 92$ esik ki);
- $3$-assal kezdődő: $22 - 2 = 20$ ($32, 36$ esik ki);
- $4$-essel kezdődő: $22 - 6 = 16$ ($04, 24, 40, 48, 64, 84$ esik ki).
Összesen $20 + 14 + 20 + 16 = 70$. A $72$ vagy $66$ néhány végződés kihagyásából vagy dupla kivonásából ered.`,
      questionTypeBadge: '4-gyel oszthatóság',
    },
    {
      id: 'osz-e-h-4',
      question: `Négy levelet ($1, 2, 3, 4$) teszünk négy megcímzett borítékba ($1, 2, 3, 4$), mindegyikbe egyet. Hányféleképpen fordulhat elő, hogy **egyetlen levél sem** kerül a saját borítékjába?`,
      options: ['$9$', '$8$', '$10$', '$6$'],
      correctAnswer: 0,
      explanation: `Logikai szitával (4 feltételre): $4! - 4 \\cdot 3! + 6 \\cdot 2! - 4 \\cdot 1! + 1 \\cdot 0! = 24 - 24 + 12 - 4 + 1 = 9$. A $8$ lefelejtette a $+1$ (mind a négy a helyén) tagot; a $10$ rossz előjellel kezelte az utolsó tagot; a $6 = 3!$ hibás egyszerűsítés.`,
      questionTypeBadge: 'Fixpontmentes sorrend',
    },
    {
      id: 'osz-e-h-5',
      question: `Hány olyan négyjegyű pozitív egész szám létezik, amelyben **legalább kétszer** szerepel a $0$ számjegy?`,
      options: ['$243$', '$252$', '$261$', '$270$'],
      correctAnswer: 1,
      explanation: `Komplementerrel: összes $9000$; nincs $0$: $9^4 = 6561$; pontosan egy $0$ (a 2., 3. vagy 4. helyen): $3 \\cdot 9^3 = 2187$. Így $9000 - 6561 - 2187 = 252$. (Közvetlenül: pontosan két $0$ az $3 \\cdot 9 \\cdot 9 = 243$, három $0$ az $9$ db $\\Rightarrow 243 + 9 = 252$.) A $243$ kihagyta az ezerrel oszthatóakat ($1000..9000$); a $270$ túlszámolta őket.`,
      questionTypeBadge: 'Komplementer elv',
    },
    {
      id: 'osz-e-h-6',
      question: `A $0, 1, 2, 3, 4, 5$ számjegyekből hány **3-mal osztható** háromjegyű szám képezhető, ha minden számjegy különböző?`,
      options: ['$36$', '$48$', '$40$', '$32$'],
      correctAnswer: 2,
      explanation: `A számjegyek 3-as maradék szerinti osztályai: $\\{0, 3\\}$, $\\{1, 4\\}$, $\\{2, 5\\}$. Mivel mindegyik osztályban csak 2 számjegy van, három különböző jegy összege pontosan akkor osztható 3-mal, ha mindhárom osztályból 1-1 jegyet választunk ($2 \\cdot 2 \\cdot 2 = 8$ hármas). A $0$-t tartalmazó $4$ hármasból egyenként $2 \\cdot 2 \\cdot 1 = 4$ szám képezhető ($16$ db); a $3$-at tartalmazó $4$ hármasból egyenként $3! = 6$ szám ($24$ db). Összesen $16 + 24 = 40$. A $48 = 8 \\cdot 6$ megengedte a $0$-t elöl; a $32 = 8 \\cdot 4$ a $0$ nélkülieknél is csak $4$-et számolt.`,
      questionTypeBadge: '3-mal oszthatóság',
    },
    {
      id: 'osz-e-h-7',
      question: `Hány olyan háromjegyű pozitív egész szám van, amelyben az $1$-es **és** a $2$-es számjegy is szerepel (ismétlés megengedett)?`,
      options: ['$48$', '$54$', '$46$', '$52$'],
      correctAnswer: 3,
      explanation: `Szitával a tiltott esetekre: $A$ = nincs benne $1$-es ($8 \\cdot 9 \\cdot 9 = 648$), $B$ = nincs benne $2$-es ($8 \\cdot 9 \\cdot 9 = 648$), $A \\cap B$ = egyik sincs benne ($7 \\cdot 8 \\cdot 8 = 448$). Így legalább az egyik hiányzik: $648 + 648 - 448 = 848$. Mindkettő szerepel: $900 - 848 = 52$. A $54$ a $012$ és $021$ típusú hibából, a $48$ és $46$ az ismétlődő ($112, 221$) esetek kihagyásából jön.`,
      questionTypeBadge: 'Komplementer szita',
    },
    {
      id: 'osz-e-h-8',
      question: `Hat különböző embert ($A, B, C, D, E, F$) sorba állítunk. Hány sorrendben teljesül, hogy $A$ **nincs** az 1., $B$ **nincs** a 2., és $C$ **nincs** a 3. helyen?`,
      options: ['$426$', '$432$', '$420$', '$360$'],
      correctAnswer: 0,
      explanation: `Komplementer szita 3 feltételre: $6! - 3 \\cdot 5! + 3 \\cdot 4! - 3! = 720 - 360 + 72 - 6 = 426$. A $432$ elhagyta a $-6$-ot; a $360 = 720 - 360$ az összes metszetkorrekciót kihagyta; a $420$ számolási hiba.`,
      questionTypeBadge: 'Tiltott pozíciók (3 feltétel)',
    },
    {
      id: 'osz-e-h-9',
      question: `Hány $3000$-nél nagyobb négyjegyű **páratlan** szám létezik, amelynek minden számjegye különböző?`,
      options: ['$1960$', '$1736$', '$1680$', '$1792$'],
      correctAnswer: 1,
      explanation: `Az első jegy $\\in \\{3, 4, 5, 6, 7, 8, 9\\}$. Bontsuk az első jegy paritása szerint! Páratlan első jegy ($3, 5, 7, 9 \\rightarrow 4$ féle): utolsó jegy $4$ páratlan, középső kettő $8 \\cdot 7 = 56 \\Rightarrow 4 \\cdot 56 \\cdot 4 = 896$. Páros első jegy ($4, 6, 8 \\rightarrow 3$ féle): utolsó jegy $5$ páratlan, középső kettő $56 \\Rightarrow 3 \\cdot 56 \\cdot 5 = 840$. Összesen $896 + 840 = 1736$. Az $1960 = 7 \\cdot 56 \\cdot 5$ nem kezelte a páratlan első és utolsó jegy ütközését.`,
      questionTypeBadge: 'Összetett esetszétválasztás',
    },
    {
      id: 'osz-e-h-10',
      question: `Az $1$-től $1000$-ig terjedő pozitív egész számok közül hány **nem** osztható sem $2$-vel, sem $3$-mal, sem $5$-tel?`,
      options: ['$267$', '$264$', '$266$', '$268$'],
      correctAnswer: 2,
      explanation: `Szitával: $|A| = 500$, $|B| = 333$, $|C| = 200$; páros metszetek: $|A \\cap B| = 166$ (6-tal), $|A \\cap C| = 100$ (10-zel), $|B \\cap C| = 66$ (15-tel); hármas metszet: $|A \\cap B \\cap C| = 33$ (30-cal). Unió: $500 + 333 + 200 - 166 - 100 - 66 + 33 = 734$. Egyikkel sem osztható: $1000 - 734 = 266$. A $267$ kerekítési hiba ($1000 \\cdot \\frac{8}{30} = 266{,}\\overline{6}$), a $264$ csak $990$-ig számolt.`,
      questionTypeBadge: 'Logikai szita (3 halmaz)',
    },
  ],

  cheatSheets: [
    {
      title: 'Logikai szita (tartalmazás-kizárás)',
      items: [
        '2 halmazra: |A ∪ B| = |A| + |B| − |A ∩ B|.',
        '3 halmazra: |A ∪ B ∪ C| = Σ|Aᵢ| − Σ|Aᵢ ∩ Aⱼ| + |A ∩ B ∩ C| (előjelek: + − +).',
        '„Egyik feltétel sem teljesül”: |U| − |A ∪ B ∪ C|.',
        '1..N között d-vel osztható számok darabszáma: ⌊N / d⌋ (lefelé kerekítve!).',
      ],
    },
    {
      title: 'Összetett esetszétválasztás',
      items: [
        'Elöl nagyságkorlát + hátul paritás (különböző jegyekkel): bonts az első jegy paritása szerint!',
        '4-gyel vagy 25-tel osztható, különböző jegyekkel: kezdd az utolsó KÉT jeggyel, és válaszd külön a 0-t tartalmazókat.',
        '3-mal oszthatóság adott halmazból: csoportosíts 3-as maradék szerint ({0,3}, {1,4}, {2,5}).',
        'Mindig ellenőrizd a határszámot (pl. 500, 2300, 3000) – beleesik-e a feltételbe?',
      ],
    },
    {
      title: 'Tiltott pozíciók és pontos előfordulás',
      items: [
        'n elem, k tiltott hely (mindegyik saját helyéről tiltva): n! − C(k,1)(n−1)! + C(k,2)(n−2)! − …',
        'Fixpontmentes permutációk 4 elemre: D₄ = 24 − 24 + 12 − 4 + 1 = 9.',
        '„Pontosan egy d ≠ 0” k-jegyű számban: d elöl (1·9ᵏ⁻¹) + d nem elöl ((k−1)·8·9ᵏ⁻²).',
        '„Legalább két d”: összes − (nincs d) − (pontosan egy d).',
      ],
    },
  ],
};
