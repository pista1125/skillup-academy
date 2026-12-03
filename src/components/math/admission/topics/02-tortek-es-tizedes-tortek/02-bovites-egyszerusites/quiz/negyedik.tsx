import type { PracticeQuizSet } from '../../../../types';
import { FractionBars, FractionPies, bar } from '../../figures';
import { FractionTransform, GroupedGrid } from '../figures';

/**
 * 2.2 Törtek bővítése és egyszerűsítése – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Egyenlő törtek képen, továbbosztás (bővítés), összevonás (egyszerűsítés), kakukktojás, kis számok.
 */
export const bovitesQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'bov4-e-1',
      question: `Az első szalag $\\frac{1}{2}$-e színes. A 6 egyenlő részre osztott második szalagból hány részt színezzünk ki, hogy ugyanannyi legyen?`,
      options: ['3', '1', '2', '4'],
      correctAnswer: 0,
      explanation: `A 6 rész fele 3 rész ($2 \\cdot 3 = 6$ és $1 \\cdot 3 = 3$): $\\frac{1}{2} = \\frac{3}{6}$. Az 1 azért hibás, mert a számlálót is meg kell szorozni 3-mal.`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionBars
          rows={[
            bar(2, 1, { label: { n: 1, d: 2 } }),
            bar(6, 0, { label: { n: '?', d: 6 } }),
          ]}
        />
      ),
    },
    {
      id: 'bov4-e-2',
      question: `Az első pizza $\\frac{1}{3}$-a színes. Hány szeletet színezzünk ki a 6 szeletes pizzából, hogy ugyanannyi legyen?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 1,
      explanation: `Ha 3 szeletből 6 szelet lesz, minden szeletet kettévágtunk ($3 \\cdot 2 = 6$). Az 1 színes szeletből is $1 \\cdot 2 = 2$ szelet lesz: $\\frac{1}{3} = \\frac{2}{6}$.`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionPies
          r={46}
          pies={[
            { parts: 3, filled: 1, label: { n: 1, d: 3 } },
            { parts: 6, filled: 0, label: { n: '?', d: 6 } },
          ]}
        />
      ),
    },
    {
      id: 'bov4-e-3',
      question: `Melyik tört egyenlő a $\\frac{1}{2}$-del?`,
      options: ['$\\frac{3}{8}$', '$\\frac{2}{5}$', '$\\frac{5}{10}$', '$\\frac{4}{6}$'],
      correctAnswer: 2,
      explanation: `10-nek a fele 5 ($1 \\cdot 5 = 5$, $2 \\cdot 5 = 10$), tehát $\\frac{1}{2} = \\frac{5}{10}$. A $\\frac{3}{8}$ kevesebb a félnél (8 fele 4), a $\\frac{4}{6}$ pedig több a félnél.`,
      questionTypeBadge: 'Bővítés',
    },
    {
      id: 'bov4-e-4',
      question: `A felső, 8 részes szalagból 4 rész színes ($\\frac{4}{8}$). Melyik egyszerűbb tört egyenlő vele?`,
      options: ['$\\frac{1}{4}$', '$\\frac{2}{8}$', '$\\frac{1}{8}$', '$\\frac{1}{2}$'],
      correctAnswer: 3,
      explanation: `A 8 résznek a 4 pontosan a fele ($4 : 4 = 1$, $8 : 4 = 2$): $\\frac{4}{8} = \\frac{1}{2}$. A $\\frac{2}{8}$ azért hibás, mert csak a számlálót felezte.`,
      questionTypeBadge: 'Egyszerűsítés',
      figure: (
        <FractionBars
          rows={[
            bar(8, 4, { label: { n: 4, d: 8 } }),
            bar(2, 0, { label: { n: '?', d: 2 } }),
          ]}
        />
      ),
    },
    {
      id: 'bov4-e-5',
      question: `Egy csokitábla $\\frac{1}{4}$ része van nálad. Ha minden negyedet kettévágsz, hány nyolcadod lesz?`,
      options: ['2', '1', '4', '6'],
      correctAnswer: 0,
      explanation: `Ha minden negyedet kettévágunk, 4 részből 8 lesz, az 1 negyedből pedig 2 nyolcad: $\\frac{1}{4} = \\frac{2}{8}$.`,
      questionTypeBadge: 'Bővítés',
    },
    {
      id: 'bov4-e-6',
      question: `Melyik tört egyenlő a $\\frac{6}{10}$-del?`,
      options: ['$\\frac{4}{8}$', '$\\frac{3}{5}$', '$\\frac{3}{10}$', '$\\frac{2}{5}$'],
      correctAnswer: 1,
      explanation: `A 6-ot és a 10-et is elosztjuk 2-vel: $\\frac{6 : 2}{10 : 2} = \\frac{3}{5}$. A $\\frac{4}{8}$ hibás: kivonással ($-2$) nem szabad egyszerűsíteni!`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov4-e-7',
      question: `Melyik tört **nem** egyenlő a többivel?`,
      options: ['$\\frac{1}{2}$', '$\\frac{3}{6}$', '$\\frac{3}{5}$', '$\\frac{4}{8}$'],
      correctAnswer: 2,
      explanation: `$\\frac{1}{2} = \\frac{3}{6} = \\frac{4}{8}$, ezek mind pontosan egy felet jelentenek. A $\\frac{3}{5}$ viszont több a félnél, mert 5 fele 2 és fél.`,
      questionTypeBadge: 'Egyenlő törtek',
    },
    {
      id: 'bov4-e-8',
      question: `Az első pizza $\\frac{3}{4}$-e színes. Hány szeletet színezzünk ki a 8 szeletesből, hogy ugyanannyi legyen?`,
      options: ['3', '4', '7', '6'],
      correctAnswer: 3,
      explanation: `A 8 szelet kétszer annyi, mint a 4 szelet ($4 \\cdot 2 = 8$). A 3 színes szeletet is megduplázzuk: $3 \\cdot 2 = 6$, tehát $\\frac{3}{4} = \\frac{6}{8}$.`,
      questionTypeBadge: 'Bővítés',
      figure: (
        <FractionPies
          r={46}
          pies={[
            { parts: 4, filled: 3, label: { n: 3, d: 4 } },
            { parts: 8, filled: 0, label: { n: '?', d: 8 } },
          ]}
        />
      ),
    },
    {
      id: 'bov4-e-9',
      question: `Ha a $\\frac{2}{6}$ tört számlálóját és nevezőjét is elosztjuk 2-vel, mit kapunk?`,
      options: ['$\\frac{1}{3}$', '$\\frac{1}{6}$', '$\\frac{2}{3}$', '$\\frac{1}{4}$'],
      correctAnswer: 0,
      explanation: `$2 : 2 = 1$ és $6 : 2 = 3$, tehát $\\frac{2}{6} = \\frac{1}{3}$. Mindkét számot el kell osztani 2-vel.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov4-e-10',
      question: `Egy egész torta $\\frac{4}{4}$. Hány nyolcad van egy egész tortában?`,
      options: ['4', '8', '2', '16'],
      correctAnswer: 1,
      explanation: `Egy egész torta 8 nyolcadból áll: $\\frac{4}{4} = \\frac{8}{8} = 1$. Ha a számláló és a nevező egyenlő, a tört 1 egész.`,
      questionTypeBadge: 'Az egész mint tört',
    },
  ],
  medium: [
    {
      id: 'bov4-m-1',
      question: `A felső szalag $\\frac{2}{5}$-e színes. Az alsó, 10 részre osztott szalagból hány részt színezzünk ki, hogy ugyanakkora legyen?`,
      options: ['2', '4', '5', '7'],
      correctAnswer: 1,
      explanation: `10 rész kétszer annyi, mint 5 rész ($5 \\cdot 2 = 10$). A 2 színes részt is 2-vel szorozzuk: $2 \\cdot 2 = 4$, tehát $\\frac{2}{5} = \\frac{4}{10}$. A 7 hibás ($2 + 5$).`,
      questionTypeBadge: 'Bővítés',
      figure: (
        <FractionBars
          rows={[
            bar(5, 2, { label: { n: 2, d: 5 } }),
            bar(10, 0, { label: { n: '?', d: 10 } }),
          ]}
        />
      ),
    },
    {
      id: 'bov4-m-2',
      question: `A 12 négyzetből 9 színes ($\\frac{9}{12}$). Ha oszloponként (3-asával) összekötjük őket, a téglalap hányad része színes?`,
      options: ['$\\frac{3}{4}$', '$\\frac{3}{12}$', '$\\frac{9}{4}$', '$\\frac{1}{4}$'],
      correctAnswer: 0,
      explanation: `4 egyforma oszlop van, és ebből 3 színes ($9 : 3 = 3$, $12 : 3 = 4$): $\\frac{9}{12} = \\frac{3}{4}$. Az $\\frac{1}{4}$ a fehér rész.`,
      questionTypeBadge: 'Egyszerűsítés',
      figure: <GroupedGrid rows={3} cols={4} filled={9} byColumn colGroups />,
    },
    {
      id: 'bov4-m-3',
      question: `Melyik tört egyenlő a $\\frac{2}{3}$-dal?`,
      options: ['$\\frac{4}{5}$', '$\\frac{4}{9}$', '$\\frac{6}{9}$', '$\\frac{2}{6}$'],
      correctAnswer: 2,
      explanation: `Ha a $\\frac{2}{3}$ mindkét számát 3-mal szorozzuk: $\\frac{2 \\cdot 3}{3 \\cdot 3} = \\frac{6}{9}$. A $\\frac{4}{5}$ hibás, mert hozzáadással ($+2$) jött ki.`,
      questionTypeBadge: 'Egyenlő törtek',
    },
    {
      id: 'bov4-m-4',
      question: `Melyik szám áll a kérdőjel helyén: $\\frac{1}{4} = \\frac{3}{?}$`,
      options: ['6', '7', '8', '12'],
      correctAnswer: 3,
      explanation: `A számláló 3-szorosára nőtt ($1 \\cdot 3 = 3$), ezért a nevezőt is 3-mal szorozzuk: $4 \\cdot 3 = 12$. A 6 hibás ($4 + 2$).`,
      questionTypeBadge: 'Hiányzó szám',
      figure: (
        <FractionTransform
          steps={[
            { n: 1, d: 4 },
            { n: 3, d: '?' },
          ]}
          arrows={[{ op: '· 3' }]}
        />
      ),
    },
    {
      id: 'bov4-m-5',
      question: `Egy 15 kockás csokiból Bori 10 kockát evett meg ($\\frac{10}{15}$). Ha 5-ösével összefogjuk a kockákat, a csoki hányad részét ette meg?`,
      options: ['$\\frac{2}{3}$', '$\\frac{2}{15}$', '$\\frac{5}{10}$', '$\\frac{1}{3}$'],
      correctAnswer: 0,
      explanation: `$10 : 5 = 2$ és $15 : 5 = 3$, tehát $\\frac{10}{15} = \\frac{2}{3}$. A $\\frac{5}{10}$ hibás: kivonással ($-5$) nem lehet egyszerűsíteni.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov4-m-6',
      question: `A $\\frac{3}{5}$ mindkét számát megszorozzuk 3-mal. Melyik törtet kapjuk?`,
      options: ['$\\frac{6}{8}$', '$\\frac{9}{15}$', '$\\frac{9}{5}$', '$\\frac{3}{15}$'],
      correctAnswer: 1,
      explanation: `$3 \\cdot 3 = 9$ és $5 \\cdot 3 = 15$, tehát $\\frac{9}{15}$. A $\\frac{6}{8}$ összeadással ($+3$) jött ki.`,
      questionTypeBadge: 'Bővítés',
    },
    {
      id: 'bov4-m-7',
      question: `Melyik pizza színes része **nem** fél pizza?`,
      options: ['A', 'C', 'B', 'D'],
      correctAnswer: 2,
      explanation: `Az A ($\\frac{2}{4}$), a C ($\\frac{5}{10}$) és a D ($\\frac{4}{8}$) mind pontosan fél pizza. A B pizza $\\frac{4}{6}$-a színes, ami több a félnél (6 szelet fele 3 szelet).`,
      questionTypeBadge: 'Kakukktojás',
      figure: (
        <FractionPies
          r={38}
          pies={[
            { parts: 4, filled: 2, label: 'A' },
            { parts: 6, filled: 4, label: 'B' },
            { parts: 10, filled: 5, label: 'C' },
            { parts: 8, filled: 4, label: 'D' },
          ]}
        />
      ),
    },
    {
      id: 'bov4-m-8',
      question: `Melyik a **legegyszerűbb** tört, amely egyenlő a $\\frac{8}{12}$-del?`,
      options: ['$\\frac{4}{6}$', '$\\frac{4}{12}$', '$\\frac{3}{4}$', '$\\frac{2}{3}$'],
      correctAnswer: 3,
      explanation: `A 8 és a 12 is osztható 4-gyel: $\\frac{8 : 4}{12 : 4} = \\frac{2}{3}$. A $\\frac{4}{6}$ is egyenlő vele, de még nem a legegyszerűbb, mert mindkettő páros.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'bov4-m-9',
      question: `Pótold a hiányzó számot: $\\frac{10}{20} = \\frac{?}{2}$`,
      options: ['1', '2', '5', '10'],
      correctAnswer: 0,
      explanation: `A 20-at 10-zel osztottuk el, hogy 2 legyen ($20 : 10 = 2$). A számlálót is 10-zel osztjuk: $10 : 10 = 1$, tehát $\\frac{10}{20} = \\frac{1}{2}$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'bov4-m-10',
      question: `Dani szerint $\\frac{1}{3} = \\frac{2}{4}$, mert a számlálóhoz és a nevezőhöz is 1-et adott. Igaza van?`,
      options: [
        'Igen, mert ugyanannyit adott hozzá',
        'Nem, a 2/4 fél, ami nagyobb a harmadnál',
        'Igen, mert 1 + 1 = 2 és 3 + 1 = 4',
        'Nem, a 2/4 kisebb a harmadnál',
      ],
      correctAnswer: 1,
      explanation: `Nincs igaza: a $\\frac{2}{4}$ pontosan egy fél ($\\frac{1}{2}$), ami nagyobb az $\\frac{1}{3}$-nál. Hozzáadással megváltozik a tört értéke.`,
      questionTypeBadge: 'Tipikus hiba',
    },
  ],
  hard: [
    {
      id: 'bov4-h-1',
      question: `A 15 egyforma négyzetből 6 színes ($\\frac{6}{15}$). A téglalap hányad része **nem** színes (legegyszerűbb alakban)?`,
      options: ['$\\frac{2}{5}$', '$\\frac{9}{15}$', '$\\frac{3}{5}$', '$\\frac{3}{15}$'],
      correctAnswer: 2,
      explanation: `15-ből 6 színes, így $15 - 6 = 9$ négyzet fehér: $\\frac{9}{15}$. Mindkettőt 3-mal osztva (oszloponként összefogva): $\\frac{3}{5}$. A $\\frac{2}{5}$ a színes rész.`,
      questionTypeBadge: 'Ábra és egyszerűsítés',
      figure: <GroupedGrid rows={3} cols={5} filled={6} byColumn />,
    },
    {
      id: 'bov4-h-2',
      question: `Mennyi áll a kérdőjel helyén, ha $\\frac{3}{5} = \\frac{12}{?}$?`,
      options: ['14', '15', '16', '20'],
      correctAnswer: 3,
      explanation: `A számláló 4-szeresére nőtt ($3 \\cdot 4 = 12$), ezért a nevezőt is 4-gyel szorozzuk: $5 \\cdot 4 = 20$. A 14 hibás ($5 + 9$).`,
      questionTypeBadge: 'Hiányzó szám',
      figure: (
        <FractionTransform
          steps={[
            { n: 3, d: 5 },
            { n: 12, d: '?' },
          ]}
          arrows={[{ op: '· ?' }]}
        />
      ),
    },
    {
      id: 'bov4-h-3',
      question: `Három szalagon ugyanakkora a színes rész: $\\frac{2}{3}$, $\\frac{4}{6}$, $\\frac{6}{9}$. Hány tizenötöd színes a 4. szalagon?`,
      options: ['10', '8', '9', '12'],
      correctAnswer: 0,
      explanation: `A 15 a 3-nak az 5-szöröse ($3 \\cdot 5 = 15$), ezért $2 \\cdot 5 = 10$: $\\frac{2}{3} = \\frac{10}{15}$. A 8 azért csapda, mert a 12-es nevező kimaradt a sorból.`,
      questionTypeBadge: 'Egyenlő törtek',
      figure: (
        <FractionBars
          rows={[
            bar(3, 2, { label: { n: 2, d: 3 } }),
            bar(6, 4, { label: { n: 4, d: 6 } }),
            bar(9, 6, { label: { n: 6, d: 9 } }),
            bar(15, 0, { label: { n: '?', d: 15 } }),
          ]}
          rowHeight={26}
        />
      ),
    },
    {
      id: 'bov4-h-4',
      question: `Egy 24 fős osztályban 18 gyerek szereti a csokifagyit. Az osztály hányad része ez (legegyszerűbb alakban)?`,
      options: ['$\\frac{9}{12}$', '$\\frac{3}{4}$', '$\\frac{1}{4}$', '$\\frac{2}{3}$'],
      correctAnswer: 1,
      explanation: `A $\\frac{18}{24}$ mindkét tagját elosztjuk 6-tal: $\\frac{18 : 6}{24 : 6} = \\frac{3}{4}$. A $\\frac{9}{12}$ még tovább egyszerűsíthető 3-mal, az $\\frac{1}{4}$ pedig azok aránya, akik nem szeretik.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'bov4-h-5',
      question: `Melyik tört **nem** egyenlő a $\\frac{3}{4}$-del?`,
      options: ['$\\frac{6}{8}$', '$\\frac{9}{12}$', '$\\frac{8}{9}$', '$\\frac{15}{20}$'],
      correctAnswer: 2,
      explanation: `$\\frac{3}{4} = \\frac{6}{8}$ (·2) $= \\frac{9}{12}$ (·3) $= \\frac{15}{20}$ (·5). A $\\frac{8}{9}$ azért nem egyenlő, mert a 9 nem többszöröse a 4-nek (hozzáadással $+5$ lenne).`,
      questionTypeBadge: 'Kakukktojás',
    },
    {
      id: 'bov4-h-6',
      question: `Melyik szám kerül a kérdőjel helyére: $\\frac{6}{9} = \\frac{?}{12}$?`,
      options: ['9', '4', '6', '8'],
      correctAnswer: 3,
      explanation: `Előbb egyszerűsítsük a $\\frac{6}{9}$-et 3-mal: $\\frac{2}{3}$. A 12 a 3-nak a 4-szerese, így $2 \\cdot 4 = 8$: $\\frac{6}{9} = \\frac{2}{3} = \\frac{8}{12}$.`,
      questionTypeBadge: 'Kétlépéses feladat',
    },
    {
      id: 'bov4-h-7',
      question: `Egy 20 szeletes tortából 8 szelet maradt. A torta hányad része **fogyott el** (legegyszerűbb alakban)?`,
      options: ['$\\frac{3}{5}$', '$\\frac{2}{5}$', '$\\frac{12}{20}$', '$\\frac{4}{10}$'],
      correctAnswer: 0,
      explanation: `$20 - 8 = 12$ szelet fogyott el, ez $\\frac{12}{20}$. 4-gyel egyszerűsítve $\\frac{3}{5}$. A $\\frac{2}{5}$ a maradék, a $\\frac{12}{20}$ pedig nincs egyszerűsítve.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'bov4-h-8',
      question: `Az első pizza $\\frac{5}{6}$ része színes. Hány szeletet színezzünk ki a 18 szeletesből, hogy ugyanannyi legyen?`,
      options: ['17', '15', '10', '3'],
      correctAnswer: 1,
      explanation: `A 18 a 6-nak a 3-szorosa ($6 \\cdot 3 = 18$), tehát $5 \\cdot 3 = 15$ szeletet kell kiszínezni: $\\frac{5}{6} = \\frac{15}{18}$.`,
      questionTypeBadge: 'Bővítés',
      figure: (
        <FractionPies
          r={46}
          pies={[
            { parts: 6, filled: 5, label: { n: 5, d: 6 } },
            { parts: 18, filled: 0, label: { n: '?', d: 18 } },
          ]}
        />
      ),
    },
    {
      id: 'bov4-h-9',
      question: `Hány tört egyenlő a $\\frac{2}{5}$-del az alábbiak közül: $\\frac{4}{10}$, $\\frac{6}{15}$, $\\frac{4}{7}$, $\\frac{8}{20}$, $\\frac{5}{8}$?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 2,
      explanation: `A $\\frac{4}{10}$ (·2), a $\\frac{6}{15}$ (·3) és a $\\frac{8}{20}$ (·4) egyenlő a $\\frac{2}{5}$-del. A $\\frac{4}{7}$ és az $\\frac{5}{8}$ nem (hozzáadással kapták). Ez összesen **3** tört.`,
      questionTypeBadge: 'Megszámlálás',
    },
    {
      id: 'bov4-h-10',
      question: `Peti 4 pohárral töltött meg egy kancsót, és ez a kancsó $\\frac{2}{5}$ része. Hány pohár a kancsó $\\frac{4}{5}$ része?`,
      options: ['4', '10', '6', '8'],
      correctAnswer: 3,
      explanation: `A $\\frac{4}{5}$ pontosan kétszerese a $\\frac{2}{5}$-nek ($2 \\cdot 2 = 4$), tehát kétszer annyi pohár kell: $4 \\cdot 2 = 8$ pohár. (10 pohár az egész kancsó lenne.)`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenlő törtek',
      items: [
        'Ugyanaz a rész többféleképpen is felírható: 1/2 = 2/4 = 4/8 = 5/10.',
        'Ha kétszer annyi szeletre vágjuk a pizzát, kétszer annyi szelet kell.',
        'Gyakori egyenlők: 1/3 = 2/6, 3/4 = 6/8, 2/5 = 4/10.',
      ],
    },
    {
      title: 'Bővítés (továbbosztás)',
      items: [
        'A számlálót és a nevezőt UGYANAZZAL a számmal szorozzuk: (2 · 3)/(3 · 3) = 6/9.',
        'A tört értéke nem változik, csak kisebbek lesznek a darabok.',
        'Soha ne adj hozzá és ne vonj ki ugyanannyit: 1/3 ≠ 2/4!',
      ],
    },
    {
      title: 'Egyszerűsítés (összevonás)',
      items: [
        'A számlálót és a nevezőt UGYANAZZAL a számmal osztjuk: (8 : 4)/(12 : 4) = 2/3.',
        'Mindig a legkisebb egész számokra törekedj: 4/8 = 2/4 = 1/2.',
      ],
    },
    {
      title: 'Ellenőrzés rajzzal',
      items: [
        'Pizzán vagy szalagon ugyanannyi részt kell lefednie a két törtnek.',
        'A fehér és a színes rész együtt mindig az egészet adja (pl. 6/15 színes → 9/15 = 3/5 fehér).',
      ],
    },
  ],
};
