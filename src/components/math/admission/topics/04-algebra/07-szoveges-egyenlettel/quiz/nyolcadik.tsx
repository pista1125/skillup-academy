import type { PracticeQuizSet } from '../../../../types';
import { AgeShiftTimeline, ConsecutiveNumbersDiagram, RemainderEquationBar } from '../figures';

/**
 * 4.7 Szöveges feladatok egyenlettel – gyakorló kvíz a 8. osztályosoknak (4 évfolyamos gimnáziumi felvételi, '9-osztaly').
 * Témakörök (OH 10. feladat szintjén): egymást követő páros/páratlan számok, kétjegyű számok (10a + b),
 * életkor-eltolás és arányváltozás, törtrészek és maradék egyenletben (2.6), geometriai szöveges feladatok.
 */
export const szovegesEgyenlettelQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szov8-e-1',
      question: `Három egymást követő **páros** szám összege $78$. Melyik a három szám közül a **legnagyobb**?`,
      options: ['$28$', '$24$', '$26$', '$30$'],
      correctAnswer: 0,
      explanation: `Jelöljük a számokat $n$, $n + 2$, $n + 4$-gyel. Egyenlet: $n + (n + 2) + (n + 4) = 78 \\implies 3n + 6 = 78 \\implies 3n = 72 \\implies n = 24$ (páros egész). A három szám $24, 26, 28$, így a legnagyobb a $28$.`,
      questionTypeBadge: 'Egymást követő páros számok',
      figure: (
        <ConsecutiveNumbersDiagram
          labels={['n', 'n + 2', 'n + 4']}
          subtitle="Egymást követő páros számok (különbség: +2)"
          totalText="Összeg = 78"
          hideValues
        />
      ),
    },
    {
      id: 'szov8-e-2',
      question: `Egy szám $\\frac{2}{3}$-a és $\\frac{1}{4}$-e együtt $22$. Melyik ez a szám?`,
      options: ['$18$', '$24$', '$36$', '$12$'],
      correctAnswer: 1,
      explanation: `Egyenlet: $\\frac{2}{3}x + \\frac{1}{4}x = 22$. Szorozzunk a közös nevezővel ($12$-vel): $8x + 3x = 264 \\implies 11x = 264 \\implies x = 24$. Ellenőrzés: $16 + 6 = 22$.`,
      questionTypeBadge: 'Törtrészes egyenlet',
    },
    {
      id: 'szov8-e-3',
      question: `Egy kétjegyű szám tízes számjegye $x$, egyes számjegye pedig $9 - x$. Melyik kifejezés adja meg a szám **értékét**?`,
      options: ['$90 - 9x$', '$x(9 - x)$', '$9x + 9$', '$10x + 9$'],
      correctAnswer: 2,
      explanation: `A kétjegyű szám helyiértékes alakja $10a + b$: $10x + (9 - x) = 9x + 9$. (A $90 - 9x$ a felcserélt számjegyekkel kapott szám lenne.)`,
      questionTypeBadge: 'Kétjegyű szám',
    },
    {
      id: 'szov8-e-4',
      question: `Most az apa $3$-szor annyi idős, mint a fia. $8$ év múlva az apa életkora pontosan $4$-gyel több lesz, mint a fia akkori életkorának a kétszerese. Melyik egyenlet írja le helyesen ezt a feltételt, ha a fiú most $x$ éves?`,
      options: [
        `$3x + 8 = 2x + 4$`,
        `$3(x + 8) = 2(x + 8) + 4$`,
        `$3x + 8 = 2(x + 8) - 4$`,
        `$3x + 8 = 2(x + 8) + 4$`,
      ],
      correctAnswer: 3,
      explanation: `$8$ év múlva a fiú $x + 8$, az apa $3x + 8$ éves lesz. Az apa akkori kora ($3x + 8$) megegyezik a fiú akkori korának kétszerese plusz $4$-gyel: $3x + 8 = 2(x + 8) + 4$.`,
      questionTypeBadge: 'Életkoros egyenlet',
      figure: (
        <AgeShiftTimeline
          now1="x"
          now2="3x"
          shiftLabel="+8 év múlva"
          future1="x + 8"
          future2="3x + 8"
          relationNote="8 év múlva mindkét életkor +8-cal nő, és az arányfeltétel is ezekre vonatkozik."
        />
      ),
    },
    {
      id: 'szov8-e-5',
      question: `Egy téglalap hosszabbik oldala $6\\text{ cm}$-rel több a rövidebbik oldal kétszeresénél. A téglalap kerülete $60\\text{ cm}$. Mekkora a **rövidebb** oldal?`,
      options: ['$8\\text{ cm}$', '$18\\text{ cm}$', '$22\\text{ cm}$', '$10\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Rövidebb oldal $x$, hosszabb $2x + 6$. Kerület: $2(x + 2x + 6) = 60 \\implies 3x + 6 = 30 \\implies 3x = 24 \\implies x = 8\\text{ cm}$. Ellenőrzés: $2(8 + 22) = 60\\text{ cm}$.`,
      questionTypeBadge: 'Téglalap kerülete',
    },
    {
      id: 'szov8-e-6',
      question: `Egy háromszög három belső szöge $x$, $2x$ és $3x$. Mekkorák a háromszög szögei?`,
      options: [
        `$20^\\circ, 40^\\circ, 120^\\circ$`,
        `$30^\\circ, 60^\\circ, 90^\\circ$`,
        `$40^\\circ, 80^\\circ, 60^\\circ$`,
        `$30^\\circ, 50^\\circ, 100^\\circ$`,
      ],
      correctAnswer: 1,
      explanation: `A belső szögek összege $180^\\circ$: $x + 2x + 3x = 180 \\implies 6x = 180 \\implies x = 30^\\circ$. A szögek $30^\\circ$, $60^\\circ$ és $90^\\circ$.`,
      questionTypeBadge: 'Háromszög szögei',
    },
    {
      id: 'szov8-e-7',
      question: `Tamás elköltötte a pénze $\\frac{1}{3}$-át, majd a **maradék** felét. Mekkora része maradt meg az eredeti $x$ pénzének?`,
      options: [`$\\frac{1}{6}x$`, `$\\frac{2}{3}x$`, `$\\frac{1}{3}x$`, `$\\frac{1}{2}x$`],
      correctAnswer: 2,
      explanation: `Az $\\frac{1}{3}x$ elköltése után $\\frac{2}{3}x$ maradt. Ennek a felét költötte el másodszor, tehát a másik fele maradt meg: $\\frac{1}{2} \\cdot \\frac{2}{3}x = \\frac{1}{3}x$.`,
      questionTypeBadge: 'Maradék törtrésze',
    },
    {
      id: 'szov8-e-8',
      question: `Egy kétjegyű szám egyes számjegye $2$-vel kisebb a tízes számjegyénél, és a két számjegy összege $14$. Melyik ez a kétjegyű szám?`,
      options: ['$68$', '$95$', '$79$', '$86$'],
      correctAnswer: 3,
      explanation: `Tízes jegy $x$, egyes jegy $x - 2$. Összegük: $x + (x - 2) = 14 \\implies 2x = 16 \\implies x = 8$. Az egyes jegy $8 - 2 = 6$, tehát a szám a $86$.`,
      questionTypeBadge: 'Kétjegyű szám',
    },
    {
      id: 'szov8-e-9',
      question: `Három egymást követő **páratlan** szám összege $57$. Melyik a **legkisebb** közülük?`,
      options: ['$17$', '$19$', '$15$', '$21$'],
      correctAnswer: 0,
      explanation: `A három egymást követő páratlan szám $n$, $n + 2$, $n + 4$. Egyenlet: $3n + 6 = 57 \\implies 3n = 51 \\implies n = 17$ (páratlan egész). Ellenőrzés: $17 + 19 + 21 = 57$.`,
      questionTypeBadge: 'Egymást követő páratlan számok',
    },
    {
      id: 'szov8-e-10',
      question: `Ha egy szám $\\frac{3}{4}$-éből kivonunk $5$-öt, akkor $16$-ot kapunk. Melyik ez a szám?`,
      options: ['$24$', '$28$', '$32$', '$21$'],
      correctAnswer: 1,
      explanation: `Egyenlet: $\\frac{3}{4}x - 5 = 16 \\implies \\frac{3}{4}x = 21$. Szorzunk $4$-gyel, osztunk $3$-mal: $x = 28$. Ellenőrzés: $\\frac{3}{4} \\cdot 28 - 5 = 21 - 5 = 16$.`,
      questionTypeBadge: 'Törtrészes egyenlet',
    },
  ],
  medium: [
    {
      id: 'szov8-m-1',
      question: `Egy túra első napján megtették a táv $\\frac{1}{3}$-át, a második napon a **maradék** $\\frac{3}{4}$-ét, a harmadik napon pedig a hátralévő $9\\text{ km}$-t. Hány kilométeres volt a teljes túra?`,
      options: ['$36\\text{ km}$', '$48\\text{ km}$', '$54\\text{ km}$', '$72\\text{ km}$'],
      correctAnswer: 2,
      explanation: `1. nap: $\\frac{1}{3}x$, marad $\\frac{2}{3}x$. 2. nap: $\\frac{3}{4} \\cdot \\frac{2}{3}x = \\frac{1}{2}x$. Egyenlet: $\\frac{1}{3}x + \\frac{1}{2}x + 9 = x$. Szorzunk $6$-tal: $2x + 3x + 54 = 6x \\implies x = 54\\text{ km}$.`,
      questionTypeBadge: 'Törtrész és maradék',
      figure: <RemainderEquationBar finalKnownLabel="9 km" />,
    },
    {
      id: 'szov8-m-2',
      question: `Egy kétjegyű szám számjegyeinek összege $10$. Ha a számjegyeket felcseréljük, az eredetinél $36$-tal **nagyobb** számot kapunk. Melyik az eredeti kétjegyű szám?`,
      options: ['$73$', '$28$', '$46$', '$37$'],
      correctAnswer: 3,
      explanation: `Tízes jegy $x$, egyes jegy $10 - x$. Eredeti szám: $10x + (10 - x) = 9x + 10$; felcserélt szám: $10(10 - x) + x = 100 - 9x$. Egyenlet: $100 - 9x = (9x + 10) + 36 \\implies 54 = 18x \\implies x = 3$. A szám $37$ ($73 - 37 = 36$).`,
      questionTypeBadge: 'Számjegycsere',
    },
    {
      id: 'szov8-m-3',
      question: `Apa most $4$-szer annyi idős, mint a fia. $6$ év múlva az apa már csak $3$-szor annyi idős lesz, mint a fia. Hány éves **most** az apa?`,
      options: ['$48$ éves', '$12$ éves', '$36$ éves', '$42$ éves'],
      correctAnswer: 0,
      explanation: `Most a fiú $x$, apa $4x$. $6$ év múlva: $4x + 6 = 3(x + 6) \\implies 4x + 6 = 3x + 18 \\implies x = 12$. Most az apa $4 \\cdot 12 = 48$ éves. Ellenőrzés: $6$ év múlva $18$ és $54$ évesek ($54 = 3 \\cdot 18$).`,
      questionTypeBadge: 'Életkor-arány',
    },
    {
      id: 'szov8-m-4',
      question: `Négy egymást követő **páros** szám összege $140$. Melyik a **legnagyobb** közülük?`,
      options: ['$36$', '$38$', '$32$', '$40$'],
      correctAnswer: 1,
      explanation: `Jelölés: $n$, $n + 2$, $n + 4$, $n + 6$. Összegük: $4n + 12 = 140 \\implies 4n = 128 \\implies n = 32$ (páros egész). A négy szám $32, 34, 36, 38$; a legnagyobb a $38$.`,
      questionTypeBadge: 'Egymást követő páros számok',
    },
    {
      id: 'szov8-m-5',
      question: `Egy egyenlő szárú háromszög szára $3\\text{ cm}$-rel hosszabb az alapjának kétszeresénél. A háromszög kerülete $41\\text{ cm}$. Mekkora a háromszög **alapja**?`,
      options: ['$17\\text{ cm}$', '$8\\text{ cm}$', '$7\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Alap $x$, szár $2x + 3$. Kerület: $x + 2(2x + 3) = 41 \\implies 5x + 6 = 41 \\implies 5x = 35 \\implies x = 7\\text{ cm}$. Ellenőrzés: $7 + 17 + 17 = 41\\text{ cm}$.`,
      questionTypeBadge: 'Geometriai egyenlet',
    },
    {
      id: 'szov8-m-6',
      question: `Egy szám $\\frac{2}{5}$-e $14$-gyel kisebb ugyanannak a számnak a $\\frac{3}{4}$-énél. Melyik ez a szám?`,
      options: ['$20$', '$60$', '$35$', '$40$'],
      correctAnswer: 3,
      explanation: `Egyenlet: $\\frac{2}{5}x = \\frac{3}{4}x - 14$. Szorzunk $20$-szal: $8x = 15x - 280 \\implies 7x = 280 \\implies x = 40$. Ellenőrzés: $16 = 30 - 14$.`,
      questionTypeBadge: 'Törtrészek különbsége',
    },
    {
      id: 'szov8-m-7',
      question: `Egy raktárban $3$-szor annyi doboz van, mint a szomszédos helyiségben. Ha a nagyobb raktárból elvisznek $18$ dobozt, a kisebbe pedig behoznak $10$ dobozt, akkor a nagyobbikban még így is **kétszer annyi** doboz lesz, mint a kisebbikben. Hány doboz volt eredetileg a **kisebb** helyiségben?`,
      options: ['$38$', '$28$', '$48$', '$114$'],
      correctAnswer: 0,
      explanation: `Kisebb: $x$, nagyobb: $3x$. Változás után: $3x - 18 = 2(x + 10) \\implies 3x - 18 = 2x + 20 \\implies x = 38$. Ellenőrzés: $114 - 18 = 96$, és $38 + 10 = 48$ ($96 = 2 \\cdot 48$).`,
      questionTypeBadge: 'Változó készletek',
    },
    {
      id: 'szov8-m-8',
      question: `Egy háromszögben a $\\beta$ szög $15^\\circ$-kal nagyobb az $\\alpha$ szögnél, a $\\gamma$ szög pedig $15^\\circ$-kal kisebb az $\\alpha$ szög kétszeresénél. Mekkora a **legnagyobb** szög?`,
      options: ['$60^\\circ$', '$75^\\circ$', '$45^\\circ$', '$90^\\circ$'],
      correctAnswer: 1,
      explanation: `$\\alpha = x$, $\\beta = x + 15$, $\\gamma = 2x - 15$. Összegük: $x + (x + 15) + (2x - 15) = 180 \\implies 4x = 180 \\implies x = 45^\\circ$. A szögek $45^\\circ, 60^\\circ, 75^\\circ$; a legnagyobb $75^\\circ$.`,
      questionTypeBadge: 'Háromszög szögei',
    },
    {
      id: 'szov8-m-9',
      question: `Egy könyv $\\frac{1}{4}$-ét hétfőn, az $\\frac{1}{3}$-át kedden olvasta el Dávid (mindkettő a teljes könyv része!), szerdára pedig pontosan $35$ oldal maradt. Hány oldalas a könyv?`,
      options: ['$72$', '$96$', '$84$', '$108$'],
      correctAnswer: 2,
      explanation: `Mivel mindkét tört a teljes $x$ könyvre vonatkozik: $\\frac{1}{4}x + \\frac{1}{3}x + 35 = x$. Szorzunk $12$-vel: $3x + 4x + 420 = 12x \\implies 5x = 420 \\implies x = 84$ oldal.`,
      questionTypeBadge: 'Törtrészek összege',
    },
    {
      id: 'szov8-m-10',
      question: `Egy kétjegyű szám tízes számjegye kétszerese az egyes számjegyének. Ha a két számjegyet felcseréljük, az új szám $27$-tel kisebb lesz az eredetinél. Melyik az eredeti szám?`,
      options: ['$36$', '$42$', '$84$', '$63$'],
      correctAnswer: 3,
      explanation: `Egyes jegy $x$, tízes jegy $2x$. Eredeti szám: $10(2x) + x = 21x$; felcserélt szám: $10x + 2x = 12x$. Egyenlet: $21x - 12x = 27 \\implies 9x = 27 \\implies x = 3$. A szám $63$ ($63 - 36 = 27$).`,
      questionTypeBadge: 'Számjegycsere',
    },
  ],
  hard: [
    {
      id: 'szov8-h-1',
      question: `Egy gazda az almái $\\frac{1}{3}$-át eladta a piacon, majd a **maradék** $\\frac{2}{5}$-ét eltette télire, és még $27\\text{ kg}$-ot ajándékba adott a rokonainak. Így pontosan az eredeti mennyiség $\\frac{1}{4}$-e maradt meg neki. Hány kilogramm almája volt eredetileg?`,
      options: ['$180\\text{ kg}$', '$120\\text{ kg}$', '$240\\text{ kg}$', '$150\\text{ kg}$'],
      correctAnswer: 0,
      explanation: `Eredeti mennyiség $x$. Eladva $\\frac{1}{3}x$, marad $\\frac{2}{3}x$. Eltéve $\\frac{2}{5} \\cdot \\frac{2}{3}x = \\frac{4}{15}x$. Egyenlet: $\\frac{1}{3}x + \\frac{4}{15}x + 27 + \\frac{1}{4}x = x$. Szorozzunk $60$-nal: $20x + 16x + 1620 + 15x = 60x \\implies 9x = 1620 \\implies x = 180\\text{ kg}$.`,
      questionTypeBadge: 'OH 10. feladat szint',
    },
    {
      id: 'szov8-h-2',
      question: `Lili a pénzének a felét és még $300\\text{ Ft}$-ot költött el egy mozijegyre. Ezután a **maradék** pénze $\\frac{2}{3}$-át és még $200\\text{ Ft}$-ot adott egy könyvre. Így végül $800\\text{ Ft}$-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['$5400\\text{ Ft}$', '$6600\\text{ Ft}$', '$6000\\text{ Ft}$', '$7200\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `Mozi után maradt $\\frac{1}{2}x - 300$. Könyv ára: $\\frac{2}{3}\\left(\\frac{1}{2}x - 300\\right) + 200 = \\frac{1}{3}x - 200 + 200 = \\frac{1}{3}x$. A megmaradt összeg: $\\left(\\frac{1}{2}x - 300\\right) - \\frac{1}{3}x = 800 \\implies \\frac{1}{6}x = 1100 \\implies x = 6600\\text{ Ft}$.`,
      questionTypeBadge: 'Maradék és konstans',
    },
    {
      id: 'szov8-h-3',
      question: `Apa most $5$-ször annyi idős, mint a fia. $4$ évvel ezelőtt az apa még $7$-szer annyi idős volt, mint a fia akkori kora. Hány éves lesz a fiú **$5$ év múlva**?`,
      options: ['$12$ éves', '$15$ éves', '$17$ éves', '$20$ éves'],
      correctAnswer: 2,
      explanation: `Most a fiú $x$, apa $5x$. $4$ éve: $5x - 4 = 7(x - 4) \\implies 5x - 4 = 7x - 28 \\implies 2x = 24 \\implies x = 12$. A fiú most $12$ éves, így $5$ év múlva $12 + 5 = 17$ éves lesz!`,
      questionTypeBadge: 'Múlt és jövő életkor',
    },
    {
      id: 'szov8-h-4',
      question: `Egy kétjegyű szám számjegyeinek összege $13$. Ha a számjegyeket felcseréljük, és az új számhoz hozzáadunk $4$-et, az eredeti szám kétszeresét kapjuk. Melyik az eredeti kétjegyű szám?`,
      options: ['$94$', '$58$', '$39$', '$49$'],
      correctAnswer: 3,
      explanation: `Tízes jegy $x$, egyes $13 - x$. Eredeti: $9x + 13$; felcserélt: $10(13 - x) + x = 130 - 9x$. Egyenlet: $(130 - 9x) + 4 = 2(9x + 13) \\implies 134 - 9x = 18x + 26 \\implies 108 = 27x \\implies x = 4$. A szám $49$ ($94 + 4 = 98 = 2 \\cdot 49$).`,
      questionTypeBadge: 'Számjegycsere',
    },
    {
      id: 'szov8-h-5',
      question: `Három egymást követő **páratlan** szám összege $19$-cel több, mint a legnagyobb szám kétszerese. Melyik a **középső** szám?`,
      options: ['$23$', '$21$', '$25$', '$19$'],
      correctAnswer: 0,
      explanation: `A három szám $n$, $n + 2$, $n + 4$. Egyenlet: $n + (n + 2) + (n + 4) = 2(n + 4) + 19 \\implies 3n + 6 = 2n + 27 \\implies n = 21$ (páratlan egész). A számok $21, 23, 25$; a középső $23$.`,
      questionTypeBadge: 'Páratlan számok',
    },
    {
      id: 'szov8-h-6',
      question: `Egy téglalap egyik oldala $3$-szorosa a másiknak. Ha a rövidebbik oldalát megnöveljük $4\\text{ cm}$-rel, a hosszabbikat pedig a felére csökkentjük, akkor a kapott téglalap kerülete $4\\text{ cm}$-rel kisebb lesz, mint az eredeti téglalap kerülete. Mekkora volt eredetileg a **hosszabb** oldal?`,
      options: ['$4\\text{ cm}$', '$12\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Eredeti oldalak: $x$ és $3x$ (kerület $8x$). Új oldalak: $x + 4$ és $\\frac{3}{2}x$ (kerület $2(x + 4 + 1{,}5x) = 5x + 8$). Egyenlet: $5x + 8 = 8x - 4 \\implies 12 = 3x \\implies x = 4\\text{ cm}$. A hosszabb oldal $3 \\cdot 4 = 12\\text{ cm}$.`,
      questionTypeBadge: 'Geometriai egyenlet',
    },
    {
      id: 'szov8-h-7',
      question: `Egy gyűjteményben $200\\text{ Ft}$-os és $500\\text{ Ft}$-os érmék vannak, összesen $28$ darab, összértékük $9200\\text{ Ft}$. Ha az érmék közé még betennénk ugyanannyi $200\\text{ Ft}$-ost, ahány $500\\text{ Ft}$-os jelenleg van benne, hány darab érme lenne **összesen** a gyűjteményben?`,
      options: ['$12$', '$16$', '$40$', '$36$'],
      correctAnswer: 2,
      explanation: `Legyen $x$ db $500\\text{ Ft}$-os és $(28 - x)$ db $200\\text{ Ft}$-os. Érték: $500x + 200(28 - x) = 9200 \\implies 300x + 5600 = 9200 \\implies 300x = 3600 \\implies x = 12$. Ha beteszünk még $12$ érmét, összesen $28 + 12 = 40$ érme lesz.`,
      questionTypeBadge: 'Érték és darabszám',
    },
    {
      id: 'szov8-h-8',
      question: `Egy iskola kirándulásán a tanulók $\\frac{1}{4}$-e $6$. osztályos, a **maradék** $\\frac{2}{5}$-e $7$. osztályos, a többi $27$ tanuló pedig $8$. osztályos. Hány **$7$. osztályos** tanuló vett részt a kiránduláson?`,
      options: ['$60$', '$15$', '$24$', '$18$'],
      correctAnswer: 3,
      explanation: `Összesen $x$ tanuló: $6$. osztályos $\\frac{1}{4}x$, maradék $\\frac{3}{4}x$. $7$. osztályos: $\\frac{2}{5} \\cdot \\frac{3}{4}x = \\frac{3}{10}x$. Egyenlet: $\\frac{1}{4}x + \\frac{3}{10}x + 27 = x$. Szorozzunk $20$-szal: $5x + 6x + 540 = 20x \\implies 9x = 540 \\implies x = 60$. A $7$. osztályosok száma $\\frac{3}{10} \\cdot 60 = 18$.`,
      questionTypeBadge: 'Törtrész és maradék',
    },
    {
      id: 'szov8-h-9',
      question: `Egy háromszög egyik külső szöge $120^\\circ$. A két nem mellette fekvő belső szög közül az egyik $15^\\circ$-kal nagyobb a másik kétszeresénél. Mekkora a háromszög **legnagyobb** belső szöge?`,
      options: ['$85^\\circ$', '$60^\\circ$', '$35^\\circ$', '$120^\\circ$'],
      correctAnswer: 0,
      explanation: `A külső szöggel szomszédos belső szög $180^\\circ - 120^\\circ = 60^\\circ$, a másik két belső szög összege pedig $120^\\circ$. Így $x + (2x + 15) = 120 \\implies 3x = 105 \\implies x = 35^\\circ$. A három szög $60^\\circ, 35^\\circ, 85^\\circ$; a legnagyobb $85^\\circ$.`,
      questionTypeBadge: 'Háromszög külső szöge',
    },
    {
      id: 'szov8-h-10',
      question: `Az $A$, $B$ és $C$ polcon összesen $150$ könyv áll. Az $A$ polcon $6$-tal több van, mint a $B$-n, a $C$ polcon pedig kétszer annyi van, mint a $B$-n. Hány könyvet kell áttenni a $C$ polcról a $B$ polcra, hogy végül a $B$ és a $C$ polcon **ugyanannyi** könyv legyen?`,
      options: ['$36$', '$18$', '$24$', '$16$'],
      correctAnswer: 1,
      explanation: `$B = x$, $A = x + 6$, $C = 2x$. Egyenlet: $(x + 6) + x + 2x = 150 \\implies 4x = 144 \\implies x = 36$. Így $B = 36$ és $C = 72$. Ha $y$ könyvet átteszünk: $72 - y = 36 + y \\implies 2y = 36 \\implies y = 18$.`,
      questionTypeBadge: 'Többlépéses átpakolás',
    },
  ],
  cheatSheets: [
    {
      title: 'Törtrészek és maradék egyenletben',
      items: [
        `Ha az 1. rész $\\frac{1}{3}x$, a **maradék** $x - \\frac{1}{3}x = \\frac{2}{3}x$.`,
        `A **maradék** $\\frac{3}{4}$-e: $\\frac{3}{4} \\cdot \\left(\\frac{2}{3}x\\right) = \\frac{1}{2}x$.`,
        `Törtek eltüntetése: szorozd meg az egyenlet mindkét oldalát a nevezők közös többszörösével!`,
      ],
    },
    {
      title: 'Kétjegyű számok és egymást követők',
      items: [
        `Kétjegyű szám értéke ($a$ tízes, $b$ egyes): $10a + b$; felcserélve: $10b + a$.`,
        `Ha $a + b = S$ és a tízes jegy $x$, akkor az egyes jegy $S - x$.`,
        `Egymást követő **páros** vagy **páratlan** számok: $n$, $n + 2$, $n + 4$. (Ellenőrizd a paritást!)`,
      ],
    },
    {
      title: 'Életkor és geometria egyenlettel',
      items: [
        `$k$ év múlva **mindenki** életkorához $+k$ adódik: $(3x + k) = 2(x + k) + \\dots$`,
        `Téglalap kerülete: $K = 2(a + b)$, félkerület: $a + b = \\frac{K}{2}$.`,
        `Háromszög belső szögeinek összege $180^\\circ$; külső szög $=$ két nem mellette fekvő belső összege.`,
      ],
    },
    {
      title: 'OH 10. feladat (7 pont) ellenőrzőlista',
      items: [
        `1. Szöveges jelölés mértékegységgel ($x$) és a többi adat kifejezése.`,
        `2. Egyenlet felírása és rendezett megoldása köztes lépésekkel.`,
        `3. A ténylegesen kérdezett érték(ek) kiszámítása, szöveges válasz és ellenőrzés!`,
      ],
    },
  ],
};
