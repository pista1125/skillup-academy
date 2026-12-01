import type { PracticeQuizSet } from '../../../../types';
import { IoMachine, JumpSequence, MatchFigures, PeriodPattern, RuleTable } from '../figures';

/**
 * 1.5 Sorozatok, szabályok – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Szabálykeresés, több hiányzó tag, maradékos osztás ismétlődő mintánál, alakzatsorozat felbontása,
 * távoli tag: első tag + (sorszám − 1) · lépés, táblázat: tag = lépés · sorszám + valami. Betűs képlet (aₙ) nélkül.
 */
export const sorozatokQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'szr6-e-1',
      question: `Mi a következő tag?

7, 15, 23, 31, …`,
      options: ['38', '41', '39', '47'],
      correctAnswer: 2,
      explanation: `A sorozat mindig **8-cal** nő: $7 + 8 = 15$, $15 + 8 = 23$, $23 + 8 = 31$. A következő tag $31 + 8 = 39$.`,
      questionTypeBadge: 'Folytatás',
    },
    {
      id: 'szr6-e-2',
      question: `Mi a következő tag?

2, 6, 18, 54, …`,
      options: ['162', '90', '108', '58'],
      correctAnswer: 0,
      explanation: `Minden tag az előző **háromszorosa**: $2 \\cdot 3 = 6$, $6 \\cdot 3 = 18$, $18 \\cdot 3 = 54$. A következő: $54 \\cdot 3 = 162$. (Az 58 akkor jönne ki, ha csak az első lépést, a „+4”-et folytatnád.)`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'szr6-e-3',
      question: `Mi a következő tag a sorozatban?`,
      options: ['10', '17', '9', '15'],
      correctAnswer: 3,
      explanation: `A lépések **váltakoznak**: +3, −2, +3, −2. A következő lépés +3, így a tag $12 + 3 = 15$. (A 10 akkor jönne ki, ha a −2-t ismételnéd.)`,
      questionTypeBadge: 'Váltakozó lépések',
      figure: <JumpSequence terms={[10, 13, 11, 14, 12, '?']} jumps={['+3', '−2', '+3', '−2', '?']} />,
    },
    {
      id: 'szr6-e-4',
      question: `A sorozat mindig ugyanannyival nő. Mi a két hiányzó tag?`,
      options: ['10 és 15', '12 és 19', '15 és 20', '13 és 21'],
      correctAnswer: 1,
      explanation: `Az 5-től a 26-ig **3 lépés** van, a különbség $26 - 5 = 21$, így egy lépés $21 : 3 = 7$. A hiányzó tagok: $5 + 7 = 12$ és $12 + 7 = 19$; ellenőrzés: $19 + 7 = 26$ ✓.`,
      questionTypeBadge: 'Hiányzó tagok',
      figure: <JumpSequence terms={[5, '?', '?', 26]} />,
    },
    {
      id: 'szr6-e-5',
      question: `Egy szalagra újra és újra ezt írták: NAPOSNAPOSNAPOS… Melyik betű áll a **32.** helyen?`,
      options: ['N', 'P', 'A', 'S'],
      correctAnswer: 2,
      explanation: `A csoport 5 betű. $32 : 5 = 6$, maradék **2**: 6 teljes csoport után a csoport 2. betűje jön, az **A**.`,
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'szr6-e-6',
      question: `Mi a 3, 8, 13, 18, … sorozat **10. tagja**?`,
      options: ['53', '48', '50', '45'],
      correctAnswer: 1,
      explanation: `A sorozat mindig 5-tel nő. Az 1. tagtól a 10.-ig **9** lépés van: $3 + 9 \\cdot 5 = 48$. (Az 53 a 10 lépéssel számolt, eggyel több lépés.)`,
      questionTypeBadge: 'Távoli tag',
    },
    {
      id: 'szr6-e-7',
      question: `A gép a bemenetet megszorozza 5-tel, majd elvesz belőle 7-et. Mit ad ki a 9-re?`,
      options: ['10', '45', '52', '38'],
      correctAnswer: 3,
      explanation: `Sorrendben: $9 \\cdot 5 = 45$, majd $45 - 7 = 38$. (A 10 akkor jön ki, ha fordított sorrendben dolgozol: $(9 - 7) \\cdot 5$.)`,
      questionTypeBadge: 'Számológép',
      figure: <IoMachine rule="· 5, majd − 7" input="9" output="?" />,
    },
    {
      id: 'szr6-e-8',
      question: `Gyufaszálakból négyzetsort rakunk ki az ábra szerint. Hány gyufa kell **15 négyzethez**?`,
      options: ['46', '60', '45', '49'],
      correctAnswer: 0,
      explanation: `A bal szélen 1 gyufa van, és minden négyzethez még 3 gyufa tartozik: $1 + 15 \\cdot 3 = 46$. (A 60 a 15 különálló négyzet, a 45-ből hiányzik a bal szélső gyufa.)`,
      questionTypeBadge: 'Gyufás alakzat',
      figure: <MatchFigures kind="squares" counts={[1, 2, 3]} showCounts />,
    },
    {
      id: 'szr6-e-9',
      question: `A táblázat egy sorozat tagjait mutatja. Melyik szabály illik **minden** oszlopra?`,
      options: ['tag = sorszám + 5', 'tag = 5 · sorszám − 1', 'tag = 4 · sorszám', 'tag = 5 · sorszám + 4'],
      correctAnswer: 1,
      explanation: `A tag lépésenként 5-tel nő, ezért „5 · sorszám” a kiindulás (5, 10, 15, 20); a tagok ennél 1-gyel kisebbek. Ellenőrzés: $5 \\cdot 4 - 1 = 19$ ✓. (A „tag = 4 · sorszám” csak az 1. oszlopra igaz.)`,
      questionTypeBadge: 'Szabály táblázatból',
      figure: <RuleTable labels={['sorszám', 'tag']} top={[1, 2, 3, 4]} bottom={[4, 9, 14, 19]} />,
    },
    {
      id: 'szr6-e-10',
      question: `Mi a következő tag?

1, 3, 7, 13, 21, …`,
      options: ['29', '30', '31', '34'],
      correctAnswer: 2,
      explanation: `A lépések: +2, +4, +6, +8, mindig 2-vel nagyobbak. A következő lépés +10, így a tag $21 + 10 = 31$. (A 29 akkor jönne ki, ha a +8-at ismételnéd.)`,
      questionTypeBadge: 'Növekvő lépések',
    },
  ],
  medium: [
    {
      id: 'szr6-m-1',
      question: `A gyöngysoron a **piros, piros, kék, sárga, zöld, zöld** csoport ismétlődik. Milyen színű a **48.** gyöngy?`,
      options: ['piros', 'kék', 'sárga', 'zöld'],
      correctAnswer: 3,
      explanation: `A csoport 6 gyöngy. $48 : 6 = 8$, maradék **0**: a 48. gyönggyel éppen a 8. csoport ér véget, tehát ez a csoport **utolsó** eleme, **zöld**. (A 0 maradék nem a csoport első elemét jelenti!)`,
      questionTypeBadge: 'Maradékos osztás',
      figure: (
        <PeriodPattern
          items={[
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'kék' },
            { s: 'circle', c: 'sárga' },
            { s: 'circle', c: 'zöld' },
            { s: 'circle', c: 'zöld' },
            { s: 'circle', c: 'piros' },
            { s: 'circle', c: 'piros' },
          ]}
          ask="48."
        />
      ),
    },
    {
      id: 'szr6-m-2',
      question: `Gyufaszálakból háromszögsort rakunk ki az ábra szerint. Hány gyufa kell **25 háromszöghöz**?`,
      options: ['51', '75', '50', '53'],
      correctAnswer: 0,
      explanation: `A bal szélen 1 gyufa áll, és minden új háromszöghöz 2 gyufa jön (a gyufák száma 3, 5, 7, …). Így $1 + 25 \\cdot 2 = 51$. (A 75 a 25 különálló háromszög.)`,
      questionTypeBadge: 'Gyufás alakzat',
      figure: <MatchFigures kind="triangles" counts={[1, 2, 3]} showCounts />,
    },
    {
      id: 'szr6-m-3',
      question: `Hányadik tagja a **90** a 6, 10, 14, 18, … sorozatnak?`,
      options: ['21.', '23.', '22.', '90.'],
      correctAnswer: 2,
      explanation: `A 6-tól a 90-ig $90 - 6 = 84$-et kell hozzáadni, lépésenként 4-et: $84 : 4 = 21$ lépés. Az 1. tag után 21 lépéssel a **22.** taghoz jutunk. (A 21 a lépések száma, nem a sorszám.)`,
      questionTypeBadge: 'Sorszám',
    },
    {
      id: 'szr6-m-4',
      question: `A sorozat mindig ugyanannyival nő. Melyik szám áll a **középső** kérdőjel helyén?`,
      options: ['16', '20', '14', '24'],
      correctAnswer: 1,
      explanation: `A 8-tól a 32-ig **4 lépés** van (5 tag között), a különbség 24, tehát egy lépés $24 : 4 = 6$. A tagok: 8, 14, **20**, 26, 32. (A 16 akkor jön ki, ha csak 3 lépéssel számolsz.)`,
      questionTypeBadge: 'Hiányzó tagok',
      figure: <JumpSequence terms={[8, '?', '?', '?', 32]} showIndex />,
    },
    {
      id: 'szr6-m-5',
      question: `Bence az edzésterve szerint az első héten naponta 12 percet fut, és minden héten 3 perccel többet, mint az előzőn. Hányadik héten fut naponta **45 percet**?`,
      options: ['12.', '11.', '15.', '13.'],
      correctAnswer: 0,
      explanation: `A 12 perctől a 45-ig $45 - 12 = 33$ perc a növekedés, hetente 3: $33 : 3 = 11$ lépés. Az 1. hét után 11 lépéssel a **12.** héthez jutunk. Ellenőrzés: $12 + 11 \\cdot 3 = 45$ ✓.`,
      questionTypeBadge: 'Szöveges sorozat',
    },
    {
      id: 'szr6-m-6',
      question: `A táblázat egy állandó lépésű sorozatot mutat. Mi a **30. tag**?`,
      options: ['90', '97', '91', '94'],
      correctAnswer: 3,
      explanation: `A tag lépésenként 3-mal nő, és $3 \\cdot 1 + 4 = 7$, tehát tag = 3 · sorszám + 4. A 30. tag: $3 \\cdot 30 + 4 = 94$. Más úton: $7 + 29 \\cdot 3 = 94$ ✓.`,
      questionTypeBadge: 'Távoli tag',
      figure: <RuleTable labels={['sorszám', 'tag']} top={[1, 2, 3, 4, 30]} bottom={[7, 10, 13, 16, '?']} />,
    },
    {
      id: 'szr6-m-7',
      question: `Mi a sorozat **6. tagja**?

1, 4, 16, 64, …`,
      options: ['4096', '1024', '256', '160'],
      correctAnswer: 1,
      explanation: `Minden tag az előző **négyszerese**. 5. tag: $64 \\cdot 4 = 256$, 6. tag: $256 \\cdot 4 = 1024$. (A 256 csak az 5. tag.)`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'szr6-m-8',
      question: `A sorozat: 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, … Mennyi az első **53 tag összege**?`,
      options: ['159', '150', '156', '165'],
      correctAnswer: 2,
      explanation: `Egy csoport (1, 2, 3, 4, 5) összege 15. $53 : 5 = 10$, maradék 3: 10 teljes csoport ($10 \\cdot 15 = 150$), utána még 1, 2, 3. Összesen $150 + 6 = 156$.`,
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'szr6-m-9',
      question: `Gyufaszálakból egymás mellé házakat rakunk ki (a szomszédos házak fala közös). Hány gyufa kell **20 házhoz**?`,
      options: ['120', '100', '106', '101'],
      correctAnswer: 3,
      explanation: `A rajz felbontása: a bal szélen **1** fal, és minden házhoz még **5** gyufa (padló, mennyezet, jobb fal, két tetőgyufa). $1 + 20 \\cdot 5 = 101$. Ellenőrzés: 1 ház 6, 2 ház 11 gyufa ✓.`,
      questionTypeBadge: 'Alakzat felbontása',
      figure: <MatchFigures kind="houses" counts={[1, 2, 3]} showCounts />,
    },
    {
      id: 'szr6-m-10',
      question: `Egy évben január 1. hétfőre esett. Milyen napra esett ugyanennek az évnek a **100. napja**?`,
      options: ['kedd', 'hétfő', 'szerda', 'vasárnap'],
      correctAnswer: 0,
      explanation: `A napok 7-esével ismétlődnek (hétfő az 1. nap). $100 : 7 = 14$, maradék **2**: a hét 2. napja, **kedd**. (A szerda akkor jön ki, ha „100 nap múlva”-ként számolsz, de a 100. nap csak 99 nappal van január 1. után.)`,
      questionTypeBadge: 'Hét napjai',
    },
  ],
  hard: [
    {
      id: 'szr6-h-1',
      question: `Gyufaszálakból 2 sor magas négyzetrácsot rakunk ki az ábra szerint. Hány gyufa kell, ha a rács **12 oszlop** széles?`,
      options: ['72', '62', '60', '96'],
      correctAnswer: 1,
      explanation: `Vízszintes gyufa: 3 sorban oszloponként 1, vagyis oszloponként 3. Függőleges: 2 sorban, oszloponként 2, meg a bal szélen 2. Így oszloponként 5, és még 2: $5 \\cdot 12 + 2 = 62$. Ellenőrzés: 7, 12, 17 ✓.`,
      questionTypeBadge: 'Alakzat felbontása',
      figure: <MatchFigures kind="squares" rows={2} counts={[1, 2, 3]} showCounts />,
    },
    {
      id: 'szr6-h-2',
      question: `Legfeljebb hány négyzetből álló négyzetsort rakhatunk ki **100 gyufából**, ha a szomszédos négyzetek oldala közös?`,
      options: ['25', '34', '33', '32'],
      correctAnswer: 2,
      explanation: `$n$ négyzethez $1 + 3 \\cdot n$ gyufa kell. $1 + 3 \\cdot 33 = 100$, ez pontosan elég; 34 négyzethez már 103 kellene. Tehát **33** négyzet. (A 25 a különálló négyzetekkel számolt eredmény.)`,
      questionTypeBadge: 'Visszafelé',
    },
    {
      id: 'szr6-h-3',
      question: `Az egyik sorozat: 5, 9, 13, 17, … A másik: 61, 58, 55, 52, … Hányadik helyen áll a két sorozatban **ugyanaz a szám**?`,
      options: ['9.', '8.', '10.', '37.'],
      correctAnswer: 0,
      explanation: `Az 1. helyen a különbség $61 - 5 = 56$. Lépésenként az egyik 4-gyel nő, a másik 3-mal csökken, így a különbség 7-tel fogy: $56 : 7 = 8$ lépés kell. Az 1. hely után 8 lépéssel a **9.** helyre jutunk, ott mindkettő 37 ($5 + 8 \\cdot 4 = 37$, $61 - 8 \\cdot 3 = 37$).`,
      questionTypeBadge: 'Két sorozat',
    },
    {
      id: 'szr6-h-4',
      question: `Egy zászlósorban a **piros, fehér, zöld** zászló ismétlődik, összesen 100 zászló van. Hány **piros** zászló van köztük?`,
      options: ['33', '35', '30', '34'],
      correctAnswer: 3,
      explanation: `$100 : 3 = 33$, maradék 1. A 33 teljes csoportban 33 piros van, és a 100. zászló egy új csoport első eleme, tehát szintén piros. Összesen **34**.`,
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'szr6-h-5',
      question: `Mi a sorozat **8. tagja**?

2, 5, 10, 17, 26, …`,
      options: ['50', '64', '65', '82'],
      correctAnswer: 2,
      explanation: `A lépések: +3, +5, +7, +9, mindig 2-vel nagyobbak. Tovább: $26 + 11 = 37$ (6.), $37 + 13 = 50$ (7.), $50 + 15 = 65$ (8.). (Az 50 csak a 7. tag.)`,
      questionTypeBadge: 'Növekvő lépések',
      figure: <JumpSequence terms={[2, 5, 10, 17, 26]} jumps={['+3', '+5', '+7', '+9']} ellipsis showIndex />,
    },
    {
      id: 'szr6-h-6',
      question: `A táblázat egy gép működését mutatja. Melyik bemenetre ad ki a gép **41**-et?`,
      options: ['81', '21', '20', '22'],
      correctAnswer: 1,
      explanation: `Minden oszlopban: kimenet = bemenet · 2 − 1 ($2 \\cdot 2 - 1 = 3$, $5 \\cdot 2 - 1 = 9$, $8 \\cdot 2 - 1 = 15$). Visszafelé: $41 + 1 = 42$, $42 : 2 = 21$. (A 81 a gép előre futtatása.)`,
      questionTypeBadge: 'Gép visszafelé',
      figure: <RuleTable labels={['bemenet', 'kimenet']} top={[2, 5, 8, '?']} bottom={[3, 9, 15, 41]} />,
    },
    {
      id: 'szr6-h-7',
      question: `A 200, 193, 186, 179, … sorozat mindig 7-tel csökken. Mi az **első negatív** tagja?`,
      options: ['−3', '4', '−4', '−10'],
      correctAnswer: 0,
      explanation: `$200 : 7 = 28$, maradék 4: 28 lépés után a tag $200 - 28 \\cdot 7 = 4$, ez még pozitív. A következő: $4 - 7 = -3$, ez az első negatív tag.`,
      questionTypeBadge: 'Távoli tag',
    },
    {
      id: 'szr6-h-8',
      question: `Minden tag az előzőnek **ugyanannyiszorosa**. Mi a 2. tag?

3, ?, ?, 81`,
      options: ['29', '27', '26', '9'],
      correctAnswer: 3,
      explanation: `3 lépés vezet a 3-tól a 81-ig, és mindegyik ugyanannyiszoros. $81 : 3 = 27 = 3 \\cdot 3 \\cdot 3$, tehát mindig ·3. A tagok: 3, **9**, 27, 81. (A 29 az állandó különbséggel számolt hibás eredmény.)`,
      questionTypeBadge: 'Szorzásos sorozat',
    },
    {
      id: 'szr6-h-9',
      question: `Melyik szám **tagja** a 4, 11, 18, 25, … sorozatnak?`,
      options: ['100', '102', '104', '105'],
      correctAnswer: 1,
      explanation: `A tagok úgy készülnek, hogy a 4-hez 7-eseket adunk, tehát a szám − 4 osztható 7-tel. $102 - 4 = 98 = 14 \\cdot 7$ ✓ (ez a 15. tag). A 100, 104, 105 esetén 96, 100, 101 nem osztható 7-tel.`,
      questionTypeBadge: 'Tagja-e?',
    },
    {
      id: 'szr6-h-10',
      question: `Négyzet alakú asztalokat egy sorba tolunk össze. Egy asztalhoz 4-en ülhetnek, két összetolt asztalhoz 6-an, háromhoz 8-an. Legalább hány asztal kell, hogy **30-an** leülhessenek?`,
      options: ['15', '7', '14', '28'],
      correctAnswer: 2,
      explanation: `Minden asztalhoz 2 hely jön (a két hosszanti oldalon), és a két végén még 2: $n$ asztalnál $2 \\cdot n + 2$ hely. $2 \\cdot 14 + 2 = 30$, tehát **14** asztal kell. (A 7 akkor jön ki, ha minden asztalhoz 4 helyet számolsz.)`,
      questionTypeBadge: 'Szöveges sorozat',
    },
  ],
  cheatSheets: [
    {
      title: 'Szabálykeresés',
      items: [
        'Lépések a tagok közé: állandó különbség, szorzás, váltakozó vagy egyre nagyobb lépés.',
        'A szabályt MINDEN megadott tagon ellenőrizd.',
        'Több hiányzó tag (állandó lépés): különbség : lépések száma = egy lépés.',
        '5 tag között 4 lépés van!',
      ],
    },
    {
      title: 'Ismétlődő minta',
      items: [
        'Sorszám : csoport hossza = hányados, maradék.',
        'A maradék mutatja a helyet a következő csoportban.',
        '0 maradék = a csoport UTOLSÓ eleme.',
        'Darabszám: teljes csoportok × egy csoportban + a maradék részben.',
      ],
    },
    {
      title: 'Távoli tag',
      items: [
        'n-edik tag = első tag + (n − 1) · lépés.',
        'Az 1. tagtól a 20.-ig 19 lépés van.',
        'Táblázatban: tag = lépés · sorszám + valami (ellenőrizd egy oszlopon).',
        'Hányadik tag? (szám − első tag) : lépés = lépések száma, a sorszám ennél 1-gyel több.',
      ],
    },
    {
      title: 'Alakzatsorozat és gép',
      items: [
        'Bontsd fel a rajzot: állandó rész + minden új darabhoz ugyanannyi.',
        'Négyzetsor: 1 + 3 · n gyufa; háromszögsor: 1 + 2 · n gyufa.',
        'Gép visszafelé: fordított sorrendben, ellenkező művelettel.',
      ],
    },
  ],
};
