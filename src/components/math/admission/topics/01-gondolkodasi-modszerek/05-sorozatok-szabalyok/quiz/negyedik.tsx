import type { PracticeQuizSet } from '../../../../types';
import { IoMachine, JumpSequence, MatchFigures, PeriodPattern, RuleTable } from '../figures';

/**
 * 1.5 Sorozatok, szabályok – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Képlet nélkül: lépések a tagok között, hiányzó tag, ismétlődő minta csoportokban, gyufás alakzatok, gép és táblázat.
 */
export const sorozatokQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'szr4-e-1',
      question: `Folytasd a sorozatot! Mi a következő tag?

4, 9, 14, 19, …`,
      options: ['23', '25', '24', '29'],
      correctAnswer: 2,
      explanation: `A sorozat mindig **5-tel** nő: $4 + 5 = 9$, $9 + 5 = 14$, $14 + 5 = 19$. A következő tag $19 + 5 = 24$.`,
      questionTypeBadge: 'Folytatás',
    },
    {
      id: 'szr4-e-2',
      question: `Mi a következő tag?

80, 72, 64, 56, …`,
      options: ['48', '52', '46', '40'],
      correctAnswer: 0,
      explanation: `A sorozat mindig **8-cal csökken**: $80 - 8 = 72$, $72 - 8 = 64$, $64 - 8 = 56$. A következő tag $56 - 8 = 48$.`,
      questionTypeBadge: 'Csökkenő sorozat',
    },
    {
      id: 'szr4-e-3',
      question: `Mi a következő tag?

3, 6, 12, 24, …`,
      options: ['27', '30', '36', '48'],
      correctAnswer: 3,
      explanation: `A különbségek (3, 6, 12) nem egyformák, de minden tag az előző **kétszerese**: $3 \\cdot 2 = 6$, $6 \\cdot 2 = 12$, $12 \\cdot 2 = 24$. A következő: $24 \\cdot 2 = 48$. (A 27 akkor jönne ki, ha csak az első lépést, a „+3”-at néznéd.)`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'szr4-e-4',
      question: `Mi a 10, 13, 16, 19, 22, … sorozat **3. tagja**?`,
      options: ['3', '16', '13', '19'],
      correctAnswer: 1,
      explanation: `A 3. helyen a **16** áll (1. tag 10, 2. tag 13, 3. tag 16). A 3 csak a sorszám, azt mutatja, hányadik helyről van szó.`,
      questionTypeBadge: 'Sorszám és tag',
    },
    {
      id: 'szr4-e-5',
      question: `Melyik szám hiányzik a sorozatból?`,
      options: ['14', '16', '15', '13'],
      correctAnswer: 2,
      explanation: `A $7 \\to 11$ és a $19 \\to 23$ lépés is **+4**. A hiányzó tag $11 + 4 = 15$. Ellenőrzés a jobb szomszéddal: $15 + 4 = 19$ ✓.`,
      questionTypeBadge: 'Hiányzó tag',
      figure: <JumpSequence terms={[7, 11, '?', 19, 23]} jumps={['+4', '?', '?', '+4']} />,
    },
    {
      id: 'szr4-e-6',
      question: `A gyöngysoron a **piros, kék, sárga, zöld** gyöngy ismétlődik mindig ugyanebben a sorrendben. Milyen színű a **10.** gyöngy?`,
      options: ['piros', 'kék', 'sárga', 'zöld'],
      correctAnswer: 1,
      explanation: `Egy csoport 4 gyöngyből áll, a 4. és a 8. gyöngy zöld (csoport vége). Utána újra kezdődik: a 9. piros, a **10. kék**.`,
      questionTypeBadge: 'Ismétlődő minta',
      figure: (
        <PeriodPattern
          items={[
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'kék' },
            { s: 'circle', c: 'sárga' },
            { s: 'circle', c: 'zöld' },
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'kék' },
          ]}
          ask="10."
        />
      ),
    },
    {
      id: 'szr4-e-7',
      question: `A gép a bemenetet megszorozza 3-mal, majd hozzáad 4-et. Mit ad ki a gép, ha az 5-öt tesszük bele?`,
      options: ['12', '27', '20', '19'],
      correctAnswer: 3,
      explanation: `A gép sorrendben dolgozik: először $5 \\cdot 3 = 15$, majd $15 + 4 = 19$. (A 27 akkor jönne ki, ha előbb adnál hozzá 4-et, és utána szoroznál.)`,
      questionTypeBadge: 'Számológép',
      figure: <IoMachine rule="· 3, majd + 4" input="5" output="?" />,
    },
    {
      id: 'szr4-e-8',
      question: `Gyufaszálakból négyzetsort rakunk ki. Hány gyufa kell a **4. ábrához**?`,
      options: ['13', '16', '12', '14'],
      correctAnswer: 0,
      explanation: `A gyufák száma: 4, 7, 10, … Minden új négyzethez **3** gyufa kell, mert a bal oldala közös az előzővel. A 4. ábrához $10 + 3 = 13$ gyufa kell. (A 16 akkor jönne ki, ha mindegyik négyzetet külön raknánk ki.)`,
      questionTypeBadge: 'Gyufás alakzat',
      figure: <MatchFigures kind="squares" counts={[1, 2, 3]} showCounts unknown />,
    },
    {
      id: 'szr4-e-9',
      question: `Melyik sorozatra igaz a szabály? „Az első tag 6, és minden további tag **5-tel nagyobb** az előzőnél.”`,
      options: ['5, 11, 17, 23, …', '6, 11, 16, 21, …', '6, 30, 150, 750, …', '11, 16, 21, 26, …'],
      correctAnswer: 1,
      explanation: `A sorozat 6-tal indul, és mindig 5-öt adunk hozzá: 6, 11, 16, 21, … A 11, 16, 21, … is 5-tel nő, de nem 6-tal kezdődik; a 6, 30, 150, … pedig szorzással (· 5) készült.`,
      questionTypeBadge: 'Szabály szavakkal',
    },
    {
      id: 'szr4-e-10',
      question: `Mi a következő tag?

2, 3, 5, 8, 12, …`,
      options: ['16', '15', '17', '20'],
      correctAnswer: 2,
      explanation: `A lépések egyre nagyobbak: +1, +2, +3, +4. A következő lépés +5, így a következő tag $12 + 5 = 17$. (A 16 akkor jönne ki, ha a +4-et ismételnéd.)`,
      questionTypeBadge: 'Növekvő lépések',
    },
  ],
  medium: [
    {
      id: 'szr4-m-1',
      question: `Mi a következő tag a sorozatban?`,
      options: ['17', '15', '13', '11'],
      correctAnswer: 3,
      explanation: `A lépések **váltakoznak**: +4, −2, +4, −2, +4. A következő lépés −2, így a tag $13 - 2 = 11$. (A 17 akkor jönne ki, ha csak a +4-et folytatnád.)`,
      questionTypeBadge: 'Váltakozó lépések',
      figure: <JumpSequence terms={[5, 9, 7, 11, 9, 13, '?']} jumps={['+4', '−2', '+4', '−2', '+4', '?']} />,
    },
    {
      id: 'szr4-m-2',
      question: `A gép a bemenetet megszorozza 4-gyel, majd elvesz belőle 3-at. A gép **29**-et adott ki. Mi volt a bemenet?`,
      options: ['8', '113', '26', '7'],
      correctAnswer: 0,
      explanation: `Visszafelé, **fordított sorrendben, ellenkező művelettel**: $29 + 3 = 32$, majd $32 : 4 = 8$. Ellenőrzés: $8 \\cdot 4 - 3 = 29$ ✓. (A 113 a gép előre futtatása: $29 \\cdot 4 - 3$.)`,
      questionTypeBadge: 'Gép visszafelé',
      figure: <IoMachine rule="· 4, majd − 3" input="?" output="29" />,
    },
    {
      id: 'szr4-m-3',
      question: `A táblázat egy gép működését mutatja. Mit ad ki a gép, ha a **20**-at tesszük bele?`,
      options: ['19', '40', '41', '24'],
      correctAnswer: 2,
      explanation: `Minden oszlopban a kimenet a bemenet **kétszerese, meg 1**: $3 \\cdot 2 + 1 = 7$, $5 \\cdot 2 + 1 = 11$, $7 \\cdot 2 + 1 = 15$. Ezért $20 \\cdot 2 + 1 = 41$. (A 19 akkor jön ki, ha az alsó sort egyszerűen 4-gyel folytatod, de a 20 nem a 7 utáni bemenet.)`,
      questionTypeBadge: 'Táblázat',
      figure: <RuleTable labels={['bemenet', 'kimenet']} top={[3, 5, 7, 20]} bottom={[7, 11, 15, '?']} />,
    },
    {
      id: 'szr4-m-4',
      question: `A minta: **sárga háromszög, kék kör, kék kör**, és ez ismétlődik. Hány **kék kör** van az első 15 alakzat között?`,
      options: ['5', '10', '12', '8'],
      correctAnswer: 1,
      explanation: `Egy csoport 3 alakzatból áll, ebben 2 kék kör van. A 15 alakzat pontosan $15 : 3 = 5$ csoport, így a kék körök száma $5 \\cdot 2 = 10$.`,
      questionTypeBadge: 'Ismétlődő minta',
      figure: (
        <PeriodPattern
          items={[
            { s: 'triangle', c: 'sárga' },
            { s: 'circle', c: 'kék' },
            { s: 'circle', c: 'kék' },
            { s: 'triangle', c: 'sárga' },
            { s: 'circle', c: 'kék' },
            { s: 'circle', c: 'kék' },
          ]}
          period={3}
        />
      ),
    },
    {
      id: 'szr4-m-5',
      question: `Gyufaszálakból háromszögsort rakunk ki az ábra szerint. Hány háromszög van azon az ábrán, amelyhez **15** gyufa kell?`,
      options: ['7', '5', '8', '6'],
      correctAnswer: 0,
      explanation: `A gyufák száma: 3, 5, 7, … minden új háromszöghöz **2** gyufa kell. Folytatva: 9 (4 háromszög), 11 (5), 13 (6), **15 (7 háromszög)**. (Az 5 akkor jönne ki, ha minden háromszöghöz 3 gyufát számolnál.)`,
      questionTypeBadge: 'Gyufás alakzat',
      figure: <MatchFigures kind="triangles" counts={[1, 2, 3]} showCounts />,
    },
    {
      id: 'szr4-m-6',
      question: `Mi a következő tag?

640, 320, 160, 80, …`,
      options: ['0', '60', '20', '40'],
      correctAnswer: 3,
      explanation: `Minden tag az előző **fele**: $640 : 2 = 320$, $320 : 2 = 160$, $160 : 2 = 80$. A következő: $80 : 2 = 40$.`,
      questionTypeBadge: 'Osztás',
    },
    {
      id: 'szr4-m-7',
      question: `Panni az első nap 3 oldalt olvas el a könyvéből, és minden nap **2 oldallal többet**, mint előző nap. Hány oldalt olvas el **összesen** az első 5 napon?`,
      options: ['11', '35', '25', '15'],
      correctAnswer: 1,
      explanation: `A napi oldalszámok: 3, 5, 7, 9, 11. Összesen $3 + 5 + 7 + 9 + 11 = 35$ oldal. (A 11 csak az 5. nap, nem az összes.)`,
      questionTypeBadge: 'Szöveges sorozat',
    },
    {
      id: 'szr4-m-8',
      question: `Melyik szabály igaz **minden** tagra?

5, 10, 20, 40, …`,
      options: ['mindig 5-tel nő', 'a lépések: +5, +10, +15, …', 'minden tag az előző kétszerese', 'mindig 10-zel nő'],
      correctAnswer: 2,
      explanation: `$5 \\cdot 2 = 10$, $10 \\cdot 2 = 20$, $20 \\cdot 2 = 40$: minden tag az előző **kétszerese**. A „mindig 5-tel nő” csak az első lépésre igaz, a lépések pedig +5, +10, +20, nem +15.`,
      questionTypeBadge: 'Szabály keresése',
    },
    {
      id: 'szr4-m-9',
      question: `Hányadik tag a **25** a 4, 7, 10, 13, … sorozatban?`,
      options: ['25.', '7.', '9.', '8.'],
      correctAnswer: 3,
      explanation: `Folytassuk a 3-as lépésekkel: 4 (1.), 7 (2.), 10 (3.), 13 (4.), 16 (5.), 19 (6.), 22 (7.), **25 (8.)**. (A 7 a lépések száma, nem a sorszám: az 1. tagtól 7 lépés vezet a 8. tagig.)`,
      questionTypeBadge: 'Sorszám',
    },
    {
      id: 'szr4-m-10',
      question: `A kerítés lécei: **fehér, fehér, zöld**, és ez ismétlődik. Hány **zöld** léc van az első 20 léc között?`,
      options: ['6', '7', '10', '5'],
      correctAnswer: 0,
      explanation: `A zöld lécek a 3., 6., 9., 12., 15., 18. helyen vannak (a csoportok vége). A 19. és a 20. léc fehér. Tehát **6** zöld léc van.`,
      questionTypeBadge: 'Ismétlődő minta',
    },
  ],
  hard: [
    {
      id: 'szr4-h-1',
      question: `Gyufaszálakból egymás mellé házakat rakunk ki (a szomszédos házak fala közös). Hány házból áll az a sor, amelyhez pontosan **51** gyufa kell?`,
      options: ['17', '10', '9', '11'],
      correctAnswer: 1,
      explanation: `1 házhoz 6, 2 házhoz 11 gyufa kell: minden új házhoz **5** gyufa jön. Folytatva: 16, 21, 26, 31, 36, 41, 46, **51** – ez a 10. szám, tehát **10** ház.`,
      questionTypeBadge: 'Gyufás alakzat',
      figure: <MatchFigures kind="houses" counts={[1, 2]} showCounts />,
    },
    {
      id: 'szr4-h-2',
      question: `A gyöngysoron a **piros, kék, kék, sárga, zöld** gyöngy ismétlődik. Milyen színű a **23.** gyöngy?`,
      options: ['piros', 'sárga', 'kék', 'zöld'],
      correctAnswer: 2,
      explanation: `Egy csoport 5 gyöngy, a csoportok az 5., 10., 15., 20. gyönggyel érnek véget (zöld). Utána: 21. piros, 22. kék, **23. kék**.`,
      questionTypeBadge: 'Ismétlődő minta',
      figure: (
        <PeriodPattern
          items={[
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'kék' },
            { s: 'circle', c: 'kék' },
            { s: 'circle', c: 'sárga' },
            { s: 'circle', c: 'zöld' },
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'kék' },
          ]}
          ask="23."
        />
      ),
    },
    {
      id: 'szr4-h-3',
      question: `A táblázat egy gép működését mutatja. Mit ad ki a gép, ha a **10**-et tesszük bele?`,
      options: ['32', '23', '35', '17'],
      correctAnswer: 0,
      explanation: `Minden oszlopban a kimenet a bemenet **háromszorosa, meg 2**: $1 \\cdot 3 + 2 = 5$, $2 \\cdot 3 + 2 = 8$, $4 \\cdot 3 + 2 = 14$. Ezért $10 \\cdot 3 + 2 = 32$. (A 17 csak a következő oszlop, az 5-ös bemenethez tartozna.)`,
      questionTypeBadge: 'Táblázat',
      figure: <RuleTable labels={['bemenet', 'kimenet']} top={[1, 2, 3, 4, 10]} bottom={[5, 8, 11, 14, '?']} />,
    },
    {
      id: 'szr4-h-4',
      question: `Mi a sorozat **8. tagja**?

1, 2, 4, 7, 11, 16, …`,
      options: ['22', '21', '28', '29'],
      correctAnswer: 3,
      explanation: `A lépések: +1, +2, +3, +4, +5, tehát mindig eggyel nagyobb. A 7. tag $16 + 6 = 22$, a 8. tag $22 + 7 = 29$. (A 22 csak a 7. tag.)`,
      questionTypeBadge: 'Növekvő lépések',
      figure: <JumpSequence terms={[1, 2, 4, 7, 11, 16]} jumps={['+1', '+2', '+3', '+4', '+5']} ellipsis showIndex />,
    },
    {
      id: 'szr4-h-5',
      question: `Ma szerda van. Milyen nap lesz **30 nap múlva**?`,
      options: ['csütörtök', 'hétfő', 'péntek', 'szombat'],
      correctAnswer: 2,
      explanation: `A hét napjai 7-esével ismétlődnek. 28 nap ($4 \\cdot 7$) múlva újra szerda lesz, utána még 2 nap: csütörtök, **péntek**.`,
      questionTypeBadge: 'Hét napjai',
    },
    {
      id: 'szr4-h-6',
      question: `A gép három lépésben dolgozik: **+ 5**, majd **· 2**, majd **− 4**. A gép 30-at adott ki. Mi volt a bemenet?`,
      options: ['13', '12', '17', '34'],
      correctAnswer: 1,
      explanation: `Visszafelé, az utolsó lépéstől: $30 + 4 = 34$, $34 : 2 = 17$, $17 - 5 = 12$. Ellenőrzés: $12 + 5 = 17$, $17 \\cdot 2 = 34$, $34 - 4 = 30$ ✓. (A 17 és a 34 csak részeredmény.)`,
      questionTypeBadge: 'Gép visszafelé',
    },
    {
      id: 'szr4-h-7',
      question: `A sorozat mindig ugyanannyival nő. Mennyi a két hiányzó tag **összege**?

8, ?, 20, 26, ?`,
      options: ['46', '40', '34', '44'],
      correctAnswer: 0,
      explanation: `A 20-tól a 26-ig a lépés **+6**. Így a 2. tag $8 + 6 = 14$ (ellenőrzés: $14 + 6 = 20$ ✓), az 5. tag $26 + 6 = 32$. Összegük $14 + 32 = 46$.`,
      questionTypeBadge: 'Hiányzó tagok',
    },
    {
      id: 'szr4-h-8',
      question: `A gyöngysoron a **kék, kék, piros, sárga** gyöngy ismétlődik. Hány **kék** gyöngy van az első 30 gyöngy között?`,
      options: ['14', '15', '7', '16'],
      correctAnswer: 3,
      explanation: `Egy csoport 4 gyöngy, benne 2 kék. 7 teljes csoport 28 gyöngy, ebben $7 \\cdot 2 = 14$ kék. A 29. és a 30. gyöngy egy új csoport eleje: mindkettő kék. Összesen $14 + 2 = 16$.`,
      questionTypeBadge: 'Ismétlődő minta',
    },
    {
      id: 'szr4-h-9',
      question: `Gyufaszálakból egy sorban négyzeteket rakunk ki úgy, hogy a szomszédos négyzetek oldala közös. Hány gyufa kell **12 négyzethez**?`,
      options: ['48', '37', '36', '39'],
      correctAnswer: 1,
      explanation: `Az első négyzethez 4 gyufa kell, minden további négyzethez még 3. A 11 további négyzethez $11 \\cdot 3 = 33$, összesen $4 + 33 = 37$ gyufa. (A 48 a 12 különálló négyzet, a 36 pedig a bal szélső gyufa nélküli szám.)`,
      questionTypeBadge: 'Gyufás alakzat',
    },
    {
      id: 'szr4-h-10',
      question: `A sorozat első tagja 3. Minden további tagot úgy kapunk, hogy az előzőt **megszorozzuk 2-vel, majd elveszünk belőle 1-et**. Mi az **5. tag**?`,
      options: ['34', '32', '33', '17'],
      correctAnswer: 2,
      explanation: `$3 \\cdot 2 - 1 = 5$, $5 \\cdot 2 - 1 = 9$, $9 \\cdot 2 - 1 = 17$, $17 \\cdot 2 - 1 = 33$. A tagok: 3, 5, 9, 17, **33**. (A 17 csak a 4. tag.)`,
      questionTypeBadge: 'Kétlépéses szabály',
    },
  ],
  cheatSheets: [
    {
      title: 'Sorszám és tag',
      items: [
        'Sorszám: hányadik helyen áll (1., 2., 3., …).',
        'Tag: az a szám, amely azon a helyen áll.',
        'A 2, 5, 8, 11 sorozat 4. tagja a 11 (nem a 4).',
      ],
    },
    {
      title: 'Így keresd a szabályt',
      items: [
        'Írd a lépéseket a tagok közé (+, −, ·, :).',
        'Ha a különbség nem állandó: nézd meg, hányszorosára nő.',
        'Lehetnek váltakozó (+3, −1, …) vagy egyre nagyobb (+1, +2, +3, …) lépések.',
        'Ellenőrizd a szabályt MINDEN megadott tagon!',
        'Hiányzó tag: számold ki a bal szomszédból, ellenőrizd a jobbal.',
      ],
    },
    {
      title: 'Ismétlődő minta és alakzatok',
      items: [
        'Keresd meg az ismétlődő csoportot, és számolj csoportokban.',
        'A csoport utolsó eleme a csoporthossz többszöröseinél áll (pl. 4., 8., 12., …).',
        'Gyufás sor: nézd meg, mi kerül hozzá az új ábrához (négyzetsornál 3 gyufa).',
      ],
    },
    {
      title: 'Gép és táblázat',
      items: [
        'Előre: a lépéseket sorban végezd el.',
        'Visszafelé: fordított sorrendben, ellenkező művelettel (+ helyett −, · helyett :).',
        'Táblázatnál nézd meg, hogyan lesz a felső számból az alsó, és ellenőrizd minden oszlopban.',
      ],
    },
  ],
};
