import type { ExamType, LessonBlock } from '../../../types';
import {
  LastDigitCycle,
  PowerAnatomy,
  PowerIdentitiesCards,
  ScientificNotationCard,
  SignBracketCompare,
  SquareAndCubeVisual,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 3.9 Pozitív egész kitevőjű hatványok – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők karakterre pontosan a `theory.tsx` egy-egy látható szakaszcímére hivatkoznak.
 */
export const hatvanyokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a hatványok szinte mindig megjelennek: az 1. feladatban **negatív alapokkal, törtekkel és műveleti sorrenddel** tesztelik a pontosságot, később pedig **hatványazonosságokkal**, **közös alapra hozással**, **normálalakkal** vagy **utolsó számjegyes** gondolkodtató feladattal találkozol.`,
    typicalTasks: [
      'Számítsd ki: $(-2)^4 - 2^4 + (-3)^3 : 9 - 5^0$!',
      'Írd fel egyetlen $2$-es hatványként: $\\frac{8^4 \\cdot 4^5}{16^3}$!',
      'Mi a $3^{2026} + 2^{2025}$ összeg utolsó számjegye? Írd fel normálalakban: $360\\,000 \\cdot 5000$!',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a hatványok leginkább **értékszámítási feladatokban**, **a 10 hatványainál**, **műveleti sorrendes** kifejezésekben és **duplázós-felezős szöveges vagy sorozatos** feladatokban szerepelnek. A biztos alap a négyzet- és köbszámok, valamint a $2$, $3$, $5$, $10$ hatványainak gyors felismerése.`,
    typicalTasks: [
      'Számítsd ki: $3 \\cdot 2^4 - 5^2 + 1^{100}$!',
      'Melyik a nagyobb: $2^6$ vagy $4^3$? Tedd sorrendbe: $3^4$, $4^3$, $2^6$, $10^2$!',
      'Egy baktérium minden órában megduplázódik. Hány lesz belőle $6$ óra múlva, ha $1$-gyel indulunk?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Hatványértékek, négyzet és köb kiszámítása',
    difficulty: 1,
    basedOn: 'A hatvány fogalma, alap és kitevő',
    problem: `Számítsd ki az alábbi hatványok értékét!
a) $3^4$
b) $5^3$
c) $1^{2026} + 0^{15} + 12^1$
d) Melyik számot kell az $x$ helyére írni, ha $x^3 = 64$?`,
    figure: <SquareAndCubeVisual n={4} />,
    steps: [
      { text: `**a)** $3^4 = 3 \\cdot 3 \\cdot 3 \\cdot 3 = 9 \\cdot 9 = \\mathbf{81}$.` },
      { text: `**b)** $5^3 = 5 \\cdot 5 \\cdot 5 = 25 \\cdot 5 = \\mathbf{125}$.` },
      { text: `**c)** $1^{2026} = 1$, $0^{15} = 0$, $12^1 = 12$. Összesen: $1 + 0 + 12 = \\mathbf{13}$.` },
      {
        text: `**d)** Melyik szám köbe $64$? A fenti ábrán is látható, hogy $4 \\cdot 4 \\cdot 4 = 64$, tehát $x = \\mathbf{4}$.`,
        figure: <PowerAnatomy base="4" exponent="3" productLabel="4 · 4 · 4" factorCountText="3 tényező" value="64" />,
      },
    ],
    answer: `a) $81$; b) $125$; c) $13$; d) $4$.`,
  },
  {
    type: 'example',
    title: 'A 10 hatványai és hatványok összehasonlítása',
    difficulty: 1,
    basedOn: 'A 10 hatványai és a fontos hatványértékek',
    problem: `a) Írd fel $10$-es alapú hatványként: **százezer**, illetve **$1\\,000\\,000\\,000$**!
b) Tedd növekvő sorrendbe a következő számokat: $2^5$, $3^3$, $5^2$, $10^1$, $1^9$!`,
    steps: [
      { text: `**a)** A százezerben ($100\\,000$) öt $0$ van, tehát $10^5$. Az egymilliárdban ($1\\,000\\,000\\,000$) kilenc $0$ van, tehát $10^9$.` },
      {
        text: `**b)** Számoljuk ki mindegyik értékét:
- $1^9 = 1$
- $10^1 = 10$
- $5^2 = 25$
- $3^3 = 27$
- $2^5 = 32$`,
      },
      { text: `Növekvő sorrendben: $1^9 < 10^1 < 5^2 < 3^3 < 2^5$.` },
    ],
    answer: `a) $10^5$ és $10^9$; b) $1^9 < 10^1 < 5^2 < 3^3 < 2^5$.`,
  },
  {
    type: 'example',
    title: 'Negatív alapok, törtek és nulladik hatvány',
    difficulty: 1,
    basedOn: 'Negatív alap, zárójel, törtek és a nulladik hatvány',
    levels: NYOLCADIK,
    problem: `Számítsd ki az alábbi kifejezéseket!
a) $(-2)^4$ és $-2^4$
b) $(-3)^3$
c) $\\left(-\\frac{2}{5}\\right)^2$ és $\\left(1\\frac{1}{2}\\right)^3$
d) $0{,}4^2$ és $(-9)^0 - 9^0$`,
    figure: <SignBracketCompare base={2} exp={4} />,
    steps: [
      { text: `**a)** Páros kitevő zárójellel pozitív: $(-2)^4 = 16$. Zárójel nélkül a mínusz kívül marad: $-2^4 = -(2^4) = -16$.` },
      { text: `**b)** Páratlan kitevőnél a mínusz megmarad: $(-3)^3 = (-3)\\cdot(-3)\\cdot(-3) = -27$.` },
      {
        text: `**c)** Páros kitevőnél a negatív tört négyzete pozitív: $\\left(-\\frac{2}{5}\\right)^2 = \\frac{4}{25}$. A vegyes számot előbb áltörtbe írjuk: $\\left(1\\frac{1}{2}\\right)^3 = \\left(\\frac{3}{2}\\right)^3 = \\frac{27}{8} = 3\\frac{3}{8}$.`,
      },
      {
        text: `**d)** $0{,}4^2 = 0{,}4 \\cdot 0{,}4 = 0{,}16$ (két tizedesjegy!). A nulladik hatványnál: $(-9)^0 = 1$, viszont $-9^0 = -(9^0) = -1$, így $(-9)^0 - 9^0 = 1 - 1 = 0$ (mivel az első értéke $1$, és ebből kivonjuk $9^0 = 1$-et!).`,
      },
    ],
    answer: `a) $16$ és $-16$; b) $-27$; c) $\\frac{4}{25}$ és $3\\frac{3}{8}$; d) $0{,}16$ és $0$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Műveleti sorrend hatványokkal',
    difficulty: 2,
    basedOn: 'Hatványok a műveleti sorrendben',
    problem: `Számítsd ki lépésről lépésre!
a) $4 + 3 \\cdot 2^4 - 6^2 : 4$
b) $(2 + 3)^2 \\cdot 2 - (10 - 2^3)^4$`,
    steps: [
      { text: `**a)** Előbb a hatványokat számoljuk ki: $2^4 = 16$ és $6^2 = 36$. Így a kifejezés: $4 + 3 \\cdot 16 - 36 : 4$.` },
      { text: `Ezután a szorzás és az osztás következik: $3 \\cdot 16 = 48$ és $36 : 4 = 9$.` },
      { text: `Végül az összeadás és a kivonás balról jobbra: $4 + 48 - 9 = 52 - 9 = \\mathbf{43}$.` },
      { text: `**b)** Előbb a zárójelek belsejét számoljuk ki (a második zárójelben a hatványt előre véve!): $(2 + 3) = 5$, illetve $(10 - 2^3) = (10 - 8) = 2$.` },
      { text: `Most hatványozunk: $5^2 \\cdot 2 - 2^4 = 25 \\cdot 2 - 16 = 50 - 16 = \\mathbf{34}$.` },
    ],
    answer: `a) $43$; b) $34$.`,
  },
  {
    type: 'example',
    title: 'Kettőződő sorozatok és kerek számok hatványai',
    difficulty: 2,
    basedOn: 'A 10 hatványai és a fontos hatványértékek',
    levels: HATODIK,
    problem: `a) Egy papírlapot félbehajtunk, majd újra félbehajtunk, és ezt összesen **$7$-szer** megismételjük. Hány egyforma réteg lesz a papírban a $7$. hajtás után?
b) Mennyi $30^2 + 20^3 - 10^3$?
c) Melyik pozitív egész számokra igaz, hogy $n^2 < 50$ és $n^3 > 50$?`,
    steps: [
      { text: `**a)** Minden hajtás megduplázza a rétegek számát: $1.$ hajtás után $2^1 = 2$, $2.$ után $2^2 = 4$, …, a $7$. hajtás után $2^7 = \\mathbf{128}$ réteg lesz.` },
      { text: `**b)** $30^2 = 900$, $20^3 = 8000$, $10^3 = 1000$. Ezért $900 + 8000 - 1000 = 8900 - 1000 = \\mathbf{7900}$.` },
      { text: `**c)** Próbáljuk ki az egész számokat: $3^3 = 27 < 50$ (nem jó), $4^3 = 64 > 50$ és $4^2 = 16 < 50$ (**jó**), $5^2 = 25 < 50$ és $5^3 = 125 > 50$ (**jó**), $6^2 = 36 < 50$ és $6^3 = 216 > 50$ (**jó**), $7^2 = 49 < 50$ és $7^3 = 343 > 50$ (**jó**), $8^2 = 64 > 50$ (már nem jó). Tehát $n \\in \\{4, 5, 6, 7\\}$.` },
    ],
    answer: `a) $128$ réteg; b) $7900$; c) $4, 5, 6, 7$.`,
  },
  {
    type: 'example',
    title: 'Közös alapra hozás és hatványazonosságok',
    difficulty: 2,
    basedOn: 'A hatványozás azonosságai és közös alapra hozás',
    levels: NYOLCADIK,
    problem: `Írd fel egyetlen hatványként, majd ha egyszerű, számítsd ki az értékét!
a) $\\frac{8^4 \\cdot 4^5}{16^3}$
b) $\\frac{(3^4)^3 \\cdot 9^2}{27^5}$`,
    figure: <PowerIdentitiesCards />,
    steps: [
      { text: `**a)** Minden tényező a $2$ hatványa: $8 = 2^3$, $4 = 2^2$, $16 = 2^4$. Helyettesítsük be:
$$
\\frac{(2^3)^4 \\cdot (2^2)^5}{(2^4)^3} = \\frac{2^{12} \\cdot 2^{10}}{2^{12}}
$$` },
      { text: `A $2^{12}$ egyszerűsíthető (vagy összeadjuk és kivonjuk a kitevőket): $2^{12 + 10 - 12} = 2^{10} = \\mathbf{1024}$.` },
      { text: `**b)** Minden tényező a $3$ hatványa: $9 = 3^2$, $27 = 3^3$:
$$
\\frac{3^{12} \\cdot (3^2)^2}{(3^3)^5} = \\frac{3^{12} \\cdot 3^4}{3^{15}} = \\frac{3^{16}}{3^{15}} = 3^1 = \\mathbf{3}
$$` },
    ],
    answer: `a) $2^{10} = 1024$; b) $3^1 = 3$.`,
  },
  {
    type: 'example',
    title: 'Normálalak felírása és szorzás normálalakban',
    difficulty: 2,
    basedOn: 'Normálalak és a hatványok utolsó számjegye',
    levels: NYOLCADIK,
    problem: `a) Írd fel normálalakban: $72\\,500\\,000$!
b) Melyik szám normálalakja nagyobb: $4{,}8 \\cdot 10^6$ vagy $9{,}2 \\cdot 10^5$?
c) Számítsd ki és add meg normálalakban: $(3{,}5 \\cdot 10^4) \\cdot (4 \\cdot 10^3)$!`,
    figure: <ScientificNotationCard original="72 500 000" mantissa="7,25" exponent="7" shiftNote="7 hellyel balra lép a tizedesvessző → k = 7" />,
    steps: [
      { text: `**a)** A $72\\,500\\,000$-ben a tizedesvesszőt $7$ hellyel kell balra tolni, hogy $1$ és $10$ közötti számot ($7{,}25$) kapjunk: $7{,}25 \\cdot 10^7$.` },
      { text: `**b)** Normálalakban először a **$10$ kitevőjét** nézzük: mivel $10^6 > 10^5$, a $4{,}8 \\cdot 10^6 = 4\\,800\\,000$ sokkal nagyobb, mint a $9{,}2 \\cdot 10^5 = 920\\,000$ (hiába nagyobb a $9{,}2$, mint a $4{,}8$!).` },
      { text: `**c)** Csoportosítsuk a számokat és a $10$-hatványokat: $(3{,}5 \\cdot 4) \\cdot (10^4 \\cdot 10^3) = 14 \\cdot 10^7$. Ez még **nem** normálalak, mert $14 \\ge 10$! Írjuk át a $14$-et: $14 = 1{,}4 \\cdot 10^1$, így $1{,}4 \\cdot 10^1 \\cdot 10^7 = \\mathbf{1{,}4 \\cdot 10^8}$.` },
    ],
    answer: `a) $7{,}25 \\cdot 10^7$; b) $4{,}8 \\cdot 10^6$; c) $1{,}4 \\cdot 10^8$.`,
  },

  // ── Nehezebb feladatok (difficulty: 3) ─────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Összetett műveletsor és hiányzó kitevő keresése',
    difficulty: 3,
    basedOn: 'Hatványok a műveleti sorrendben',
    levels: HATODIK,
    problem: `a) Számítsd ki: $\\bigl(3 \\cdot (2^5 - 5^2) + 4^2\\bigr) : 37 + 2^3 \\cdot 5^2$!
b) Melyik szám hiányzik a négyzetből, ha $2^{\\square} + 3^3 = 91$?`,
    steps: [
      { text: `**a)** Számoljuk ki a belső zárójelben a hatványokat: $2^5 = 32$, $5^2 = 25$, így $32 - 25 = 7$.` },
      { text: `A külső zárójel értéke: $3 \\cdot 7 + 4^2 = 21 + 16 = 37$.` },
      { text: `Elosztjuk $37$-tel: $37 : 37 = 1$. A második tag: $2^3 \\cdot 5^2 = 8 \\cdot 25 = 200$. Összesen: $1 + 200 = \\mathbf{201}$.` },
      { text: `**b)** $3^3 = 27$, tehát $2^{\\square} = 91 - 27 = 64$. Mivel $64 = 2^6$, a hiányzó kitevő $\\mathbf{6}$.` },
    ],
    answer: `a) $201$; b) $6$.`,
  },
  {
    type: 'example',
    title: 'Nagy hatványok összehasonlítása (közös alap vagy kitevő)',
    difficulty: 3,
    basedOn: 'A hatványozás azonosságai és közös alapra hozás',
    levels: NYOLCADIK,
    problem: `Állítsd növekvő sorrendbe számológép nélkül a következő három számot:
$$
2^{40}, \\quad 3^{30}, \\quad 5^{20}
$$`,
    steps: [
      { text: `A kitevők ($40$, $30$, $20$) legnagyobb közös osztója **$10$**. Írjuk át mindhárom hatványt úgy, hogy a külső kitevő $10$ legyen!` },
      {
        text: `- $2^{40} = (2^4)^{10} = 16^{10}$
- $3^{30} = (3^3)^{10} = 27^{10}$
- $5^{20} = (5^2)^{10} = 25^{10}$`,
      },
      { text: `Most mindhárom hatványnak ugyanaz a kitevője ($10$), ezért elég az alapokat összehasonlítani: $16 < 25 < 27$.` },
    ],
    answer: `$2^{40} < 5^{20} < 3^{30}$.`,
  },
  {
    type: 'example',
    title: 'Hatványok utolsó számjegye',
    difficulty: 3,
    basedOn: 'Normálalak és a hatványok utolsó számjegye',
    levels: NYOLCADIK,
    problem: `Mi a $3^{2026} + 7^{2025} - 6^{100}$ kifejezés **utolsó számjegye**?`,
    figure: <LastDigitCycle base={3} digits={['3', '9', '7', '1']} remainderNote="A 3ⁿ és a 7ⁿ is 4-es periódussal ismétlődik!" />,
    steps: [
      { text: `**1. tag ($3^{2026}$):** a $3$ hatványainak utolsó jegyei $4$-es ciklussal ismétlődnek: $3, 9, 7, 1$. Osszuk el a kitevőt $4$-gyel: $2026 = 4 \\cdot 506 + 2$, a maradék **$2$**, ezért a $3^{2026}$ utolsó jegye ugyanaz, mint a $3^2$-é: **$9$**.` },
      { text: `**2. tag ($7^{2025}$):** a $7$ hatványainak utolsó jegyei: $7^1 \\to 7$, $7^2 \\to 9$, $7^3 \\to 3$, $7^4 \\to 1$ ($4$-es ciklus). $2025 = 4 \\cdot 506 + 1$, a maradék **$1$**, ezért a $7^{2025}$ utolsó jegye **$7$**.` },
      { text: `**3. tag ($6^{100}$):** a $6$ bármely pozitív egész hatványa **$6$**-ra végződik (hiszen $6 \\cdot 6 = 36$).` },
      { text: `Számoljunk csak az utolsó jegyekkel: $9 + 7 - 6 = 16 - 6 = 10$, tehát az utolsó számjegy **$0$**! (Azaz a kifejezés osztható $10$-zel.)` },
    ],
    answer: `$0$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'A kitevőt szorzóként kezeli',
    wrong: `$4^3 = 4 \\cdot 3 = 12$, vagy $10^4 = 40$.`,
    why: `A kitevő azt adja meg, **hányszor** szorozzuk össze az alapot önmagával, nem pedig azt, hogy mivel szorozzuk az alapot.`,
    right: `$4^3 = 4 \\cdot 4 \\cdot 4 = 64$, és $10^4 = 10\\,000$.`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti a zárójelet negatív alapnál',
    levels: NYOLCADIK,
    wrong: `„A $-5$-öt négyzetre emelem: $-5^2 = 25$.”`,
    why: `Zárójel nélkül a $-5^2$ jelentése $-(5^2) = -25$. Ha valóban a $-5$-öt akarod négyzetre emelni, **kötelező** a zárójel!`,
    right: `$(-5)^2 = +25$, míg $-5^2 = -25$.`,
  },
  {
    type: 'mistake',
    title: 'Tizedes tört hatványozásánál rossz a tizedesjegyek száma',
    levels: NYOLCADIK,
    wrong: `$0{,}2^3 = 0{,}8$ vagy $0{,}05^2 = 0{,}25$.`,
    why: `Szorzáskor a tizedesjegyek száma **összeadódik**: három darab egytizedeses szám szorzatában $1 + 1 + 1 = 3$ tizedesjegy lesz!`,
    right: `$0{,}2^3 = 0{,}2 \\cdot 0{,}2 \\cdot 0{,}2 = 0{,}008$ és $0{,}05^2 = 0{,}0025$.`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés párossággal és utolsó jeggyel',
    body: `Ha két hatvány összegét vagy műveleti sorát számolod ki a felvételin, **1 másodperc alatt** ellenőrizheted az eredmény paritását és utolsó számjegyét: páros alap bármely pozitív hatványa páros, páratlan alapé páratlan, és $5^n$ mindig $5$-re végződik!`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Hatványok, azonosságok és normálalak',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Számítsd ki: $(-3)^2 - 3^2 + (-2)^3 - 5^0$!
b) Írd fel egyetlen $2$-es alapú hatványként: $\\frac{16^3 \\cdot 8^2}{4^7}$!
c) A Föld és a Nap átlagos távolsága körülbelül $150\\,000\\,000\\text{ km}$. Írd fel ezt a számot **normálalakban**!
d) Mi az utolsó számjegye a $2^{2026}$ számnak?`,
    steps: [
      { text: `**a)** $(-3)^2 = 9$, $-3^2$ (kivonás) $= -9$, $(-2)^3 = -8$, $5^0 = 1$. Így $9 - 9 + (-8) - 1 = \\mathbf{-9}$.` },
      { text: `**b)** Közös alap a $2$: $\\frac{(2^4)^3 \\cdot (2^3)^2}{(2^2)^7} = \\frac{2^{12} \\cdot 2^6}{2^{14}} = \\frac{2^{18}}{2^{14}} = \\mathbf{2^4}$ ($= 16$).` },
      { text: `**c)** $150\\,000\\,000$-ban a tizedesvessző $8$ hellyel lép balra: $\\mathbf{1{,}5 \\cdot 10^8}\\text{ km}$.` },
      { text: `**d)** A $2$ hatványainak utolsó jegyei: $2^1 \\to 2$, $2^2 \\to 4$, $2^3 \\to 8$, $2^4 \\to 6$ ($4$-es ciklus). $2026 = 4 \\cdot 506 + 2$, maradék $2$, tehát a $2^{2026}$ utolsó számjegye $\\mathbf{4}$.` },
    ],
    answer: `a) $-9$; b) $2^4$ ($16$); c) $1{,}5 \\cdot 10^8\\text{ km}$; d) $4$.`,
    scoring: [
      `a) 2 pont: $1$ pont a helyes hatványértékekért ($(-3)^2=9$, $(-2)^3=-8$, $5^0=1$), $1$ pont a végeredményért ($-9$).`,
      `b) 2 pont: $1$ pont a $2$-es alapra való átírásért, $1$ pont a $2^4$ eredményért.`,
      `c) 1 pont: $1{,}5 \\cdot 10^8\\text{ km}$.`,
      `d) 1 pont: $4$ (a $4$-es ciklus maradékos indoklásával).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Hatványok, műveleti sorrend és szöveges feladat',
    points: 5,
    levels: HATODIK,
    problem: `a) Számítsd ki: $5 \\cdot 2^3 + (10 - 3^2)^5 - 4^2 : 2$!
b) Írd ki a hiányzó számot: $10^{\\square} = 10\\,000$, illetve $\\square^3 = 125$!
c) Egy számítógépes játékban minden szinten **háromszor annyi** pontot kapsz, mint az előzőn. Ha az $1$. szinten $3$ pontot kapsz, hány pontot kapsz az $5$. szinten?`,
    steps: [
      { text: `**a)** Előbb a hatványok és a zárójel: $2^3 = 8$, $3^2 = 9 \\implies (10 - 9)^5 = 1^5 = 1$, és $4^2 = 16$. Majd szorzás és osztás: $5 \\cdot 8 + 1 - 16 : 2 = 40 + 1 - 8 = \\mathbf{33}$.` },
      { text: `**b)** A $10\\,000$-ben négy $0$ van, tehát $10^4 = 10\\,000$; és $5^3 = 5 \\cdot 5 \\cdot 5 = 125$, tehát a hiányzó számok: **$4$** és **$5$**.` },
      { text: `**c)** Az $1$. szinten $3^1 = 3$, a $2$. szinten $3^2 = 9$, …, az $5$. szinten $3^5 = 3 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 3 = \\mathbf{243}$ pontot kapsz.` },
    ],
    answer: `a) $33$; b) $4$ és $5$; c) $243$ pont.`,
    scoring: [
      `a) 2 pont: $1$ pont a helyes műveleti sorrendért és köztes értékekért, $1$ pont a $33$-as végeredményért.`,
      `b) 2 pont: $1$-$1$ pont a $4$ és az $5$ helyes megadásáért.`,
      `c) 1 pont: $243$ pont.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés vagy azonosság nem világos, nézd át újra a Tananyag fül megfelelő szakaszát!`,
  },
];
