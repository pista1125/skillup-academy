import type { PracticeQuizSet } from '../../../../types';
import {
  CongruentShapesGridFigure,
  GridScalingFigure,
  SimilarTrianglesQuizFigure,
} from '../figures';

/**
 * 8.5 Egybevágóság, nagyítás és kicsinyítés – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Egybevágó alakzatok felismerése, nagyítás és kicsinyítés négyzethálón, mi változik és mi nem.
 */
export const egybevagosagQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'ebn6-e-1',
      question: `Az ábrán négy alakzat látható a négyzethálón ($A$, $B$, $C$ és $D$). Melyik két alakzat **egybevágó**?`,
      options: ['$A$ és $B$', '$A$ és $D$', '$B$ és $C$', '$C$ és $D$'],
      correctAnswer: 0,
      explanation: `Az $A$ és a $B$ is ugyanakkora, $4$ kis négyzetből álló „L”-alakú idom, csak $B$ $90^\\circ$-kal el van forgatva. ($C$ $5$ négyzetből áll, $D$ pedig $2 \\times 2$-es négyzet.)`,
      questionTypeBadge: 'Egybevágóság négyzethálón',
      figure: (
        <CongruentShapesGridFigure
          mode="quiz-pick"
          maxWidth={410}
          ariaLabel="Négy alakzat négyzethálón: A, B, C és D"
        />
      ),
    },
    {
      id: 'ebn6-e-2',
      question: `Mikor mondjuk két síkbeli alakzatról, hogy **egybevágók**?`,
      options: [
        'Ha az alakjuk és a méretük is pontosan megegyezik',
        'Ha csak a kerületük egyenlő, de az alakjuk más',
        'Ha csak a szögeik egyenlők, de az egyik kisebb',
        'Ha pontosan ugyanabba az irányba állnak a lapon',
      ],
      correctAnswer: 0,
      explanation: `Két alakzat akkor egybevágó, ha elcsúsztatással, elforgatással vagy átfordítással hézagmentesen fedésbe hozhatók — azaz az alakjuk és a méretük is azonos.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'ebn6-e-3',
      question: `Az ábrán látható $ABC$ és $A'B'C'$ derékszögű háromszögek egybevágók. Ha $AB = 6\\text{ cm}$, $AC = 5\\text{ cm}$ és $A'C' = 5\\text{ cm}$, mekkora az $A'B'$ oldal ($?$)?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$11\\text{ cm}$', '$3\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az egybevágó háromszögek megfelelő oldalai egyenlők: az $AC = 5\\text{ cm}$-es befogónak $A'C'$ felel meg, így az $AB = 6\\text{ cm}$-es befogó párja $A'B' = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Egybevágó háromszögek',
      figure: (
        <CongruentShapesGridFigure
          mode="quiz-triangle"
          unknownLabel="?"
          maxWidth={390}
          ariaLabel="Két egybevágó derékszögű háromszög, ahol az egyik befogó ?"
        />
      ),
    },
    {
      id: 'ebn6-e-4',
      question: `Egy $4\\text{ cm}$ széles és $7\\text{ cm}$ hosszú téglalapot a **kétszeresére nagyítunk**. Mekkorák lesznek az új téglalap oldalai?`,
      options: [
        '$6\\text{ cm}$ és $9\\text{ cm}$',
        '$8\\text{ cm}$ és $14\\text{ cm}$',
        '$2\\text{ cm}$ és $3{,}5\\text{ cm}$',
        '$16\\text{ cm}$ és $28\\text{ cm}$',
      ],
      correctAnswer: 1,
      explanation: `Kétszeres nagyításkor minden oldal hosszát megszorozzuk $2$-vel: $4 \\cdot 2 = 8\\text{ cm}$ és $7 \\cdot 2 = 14\\text{ cm}$.`,
      questionTypeBadge: 'Nagyítás számítása',
    },
    {
      id: 'ebn6-e-5',
      question: `Egy háromszög egyik szöge $50^\\circ$. Felnagyítjuk a háromszöget a **háromszorosára**. Hány fokos lesz a megfelelő szög a nagyított háromszögben?`,
      options: ['$50^\\circ$', '$150^\\circ$', '$100^\\circ$', '$25^\\circ$'],
      correctAnswer: 0,
      explanation: `Nagyításkor a szögek nagysága **soha nem változik**, így a szög továbbra is **$50^\\circ$** marad.`,
      questionTypeBadge: 'Szögek nagyításkor',
    },
    {
      id: 'ebn6-e-6',
      question: `Egy $12\\text{ cm}$ oldalú négyzetet a **felére kicsinyítünk**. Hány centiméter lesz a kicsinyített négyzet egy oldala?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$10\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Felére kicsinyítéskor minden oldal hosszát elosztjuk $2$-vel: $12 : 2 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Kicsinyítés számítása',
    },
    {
      id: 'ebn6-e-7',
      question: `Melyik tulajdonság **NEM** változik meg, ha egy téglalapot kétszeresére nagyítunk?`,
      options: [
        'A téglalap kerülete',
        'A téglalap oldalainak hossza',
        'A téglalap szögeinek nagysága ($90^\\circ$)',
        'A téglalap által lefedett kis négyzetek száma',
      ],
      correctAnswer: 2,
      explanation: `Nagyításkor az oldalak, a kerület és a lefedett kis négyzetek száma is megnő, a szögek (a derékszögek) azonban mindig változatlanok maradnak.`,
      questionTypeBadge: 'Változatlan tulajdonság',
    },
    {
      id: 'ebn6-e-8',
      question: `Egy háromszög kerülete $15\\text{ cm}$. Ha minden oldalát a **kétszeresére nagyítjuk**, mennyi lesz a nagyított háromszög kerülete?`,
      options: ['$17\\text{ cm}$', '$30\\text{ cm}$', '$45\\text{ cm}$', '$60\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ha minden oldal $2$-szeresére nő, akkor az oldalak összege — vagyis a kerület — is $2$-szeresére nő: $15 \\cdot 2 = \\mathbf{30\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület nagyításkor',
    },
    {
      id: 'ebn6-e-9',
      question: `Egy téglalap oldalai $8\\text{ cm}$ és $10\\text{ cm}$ hosszúak. A téglalapot a **felére kicsinyítjük**. Mennyi lesz a kicsinyített téglalap kerülete?`,
      options: ['$9\\text{ cm}$', '$18\\text{ cm}$', '$36\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A kicsinyített oldalak $4\\text{ cm}$ és $5\\text{ cm}$, így a kerület $2 \\cdot (4 + 5) = \\mathbf{18\\text{ cm}}$ (az eredeti $36\\text{ cm}$-es kerület fele).`,
      questionTypeBadge: 'Kerület kicsinyítéskor',
    },
    {
      id: 'ebn6-e-10',
      question: `Két négyzet egybevágó. Ha az egyik négyzet oldala $9\\text{ cm}$, mekkora a másik négyzet területe?`,
      options: ['$18\\text{ cm}^2$', '$36\\text{ cm}^2$', '$81\\text{ cm}^2$', '$27\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Mivel a két négyzet egybevágó, a másik négyzet oldala is $9\\text{ cm}$, így a területe $9 \\cdot 9 = \\mathbf{81\\text{ cm}^2}$.`,
      questionTypeBadge: 'Egybevágó négyzetek',
    },
  ],
  medium: [
    {
      id: 'ebn6-m-1',
      question: `Az ábrán látható kis derékszögű háromszög befogói $2$ és $3$ egység hosszúak. Nagyítással a rövidebb befogója $4$ egység lett. Hány egység hosszú lesz a másik befogó ($?$)?`,
      options: ['$5\\text{ egység}$', '$6\\text{ egység}$', '$7\\text{ egység}$', '$9\\text{ egység}$'],
      correctAnswer: 1,
      explanation: `A $2$ egység hosszú befogóból $4$ egység lett, tehát $2$-szeres nagyítás történt. Így a $3$ egység hosszú befogó is duplázódik: $3 \\cdot 2 = \\mathbf{6\\text{ egység}}$.`,
      questionTypeBadge: 'Nagyítás négyzethálón',
      figure: (
        <GridScalingFigure
          mode="quiz-scale"
          unknownSide="?"
          maxWidth={400}
          ariaLabel="Kis derékszögű háromszög 2 és 3 egység befogókkal, és nagyított képe 4 és ? befogókkal"
        />
      ),
    },
    {
      id: 'ebn6-m-2',
      question: `Egy négyzethálón rajzolt négyzet pontosan $1$ kis négyzetből áll. Hány kis négyzetet fog lefedni, ha a **kétszeresére** nagyítjuk?`,
      options: ['$2$ kis négyzetet', '$3$ kis négyzetet', '$4$ kis négyzetet', '$8$ kis négyzetet'],
      correctAnswer: 2,
      explanation: `A $2$-szeresére nagyított négyzet szélessége is és magassága is $2$ egység lesz, így $2 \\cdot 2 = \\mathbf{4}$ kis négyzetből áll.`,
      questionTypeBadge: 'Terület négyzethálón',
    },
    {
      id: 'ebn6-m-3',
      question: `Egy téglalap a négyzethálón $6$ egység hosszú és $4$ egység széles (vagyis $24$ kis négyzetből áll). Hány kis négyzetből fog állni, ha a **felére kicsinyítjük**?`,
      options: ['$12$ kis négyzetből', '$8$ kis négyzetből', '$6$ kis négyzetből', '$4$ kis négyzetből'],
      correctAnswer: 2,
      explanation: `Felére kicsinyítve a téglalap oldalai $6 : 2 = 3$ és $4 : 2 = 2$ egység hosszúak lesznek, tehát $3 \\cdot 2 = \\mathbf{6}$ kis négyzetből áll.`,
      questionTypeBadge: 'Kicsinyítés és terület',
    },
    {
      id: 'ebn6-m-4',
      question: `Az ábrán a jobb oldali derékszögű háromszöget a bal oldali háromszög nagyításával kaptuk. A függőleges befogó $4\\text{ cm}$-ről $12\\text{ cm}$-re nőtt. Hány centiméter a vízszintes befogó ($?$)?`,
      options: ['$14\\text{ cm}$', '$16\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A $4\\text{ cm}$-ből $12\\text{ cm}$ lett, tehát $12 : 4 = 3$-szoros a nagyítás. Ezért a $6\\text{ cm}$-es befogó képe $6 \\cdot 3 = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Hiányzó oldal nagyításkor',
      figure: (
        <SimilarTrianglesQuizFigure
          a1="4 cm"
          b1="6 cm"
          a2="12 cm"
          b2="?"
          maxWidth={390}
          ariaLabel="Két hasonló derékszögű háromszög 4 cm, 6 cm és 12 cm, ? befogókkal"
        />
      ),
    },
    {
      id: 'ebn6-m-5',
      question: `Egy $1\\text{ cm} \\times 9\\text{ cm}$-es téglalap és egy $3\\text{ cm} \\times 3\\text{ cm}$-es négyzet területe egyaránt $9\\text{ cm}^2$. Egybevágó-e ez a két síkidom?`,
      options: [
        'Igen, mert a területük egyenlő',
        'Igen, mert mindkettő négyszög',
        'Nem, mert az alakjuk és az oldalaik hossza eltérő',
        'Csak akkor, ha eltoljuk őket egymásra',
      ],
      correctAnswer: 2,
      explanation: `Az egybevágósághoz nem elég az azonos terület: az alaknak és az oldalak hosszának is meg kell egyeznie. A téglalap kerülete $20\\text{ cm}$, a négyzeté $12\\text{ cm}$, így nem egybevágók.`,
      questionTypeBadge: 'Terület vs egybevágóság',
    },
    {
      id: 'ebn6-m-6',
      question: `Egy háromszög szögei $40^\\circ$, $70^\\circ$ és $70^\\circ$. Ha a háromszöget a **felére kicsinyítjük**, mekkorák lesznek az új háromszög szögei?`,
      options: [
        '$20^\\circ$, $35^\\circ$ és $35^\\circ$',
        '$40^\\circ$, $70^\\circ$ és $70^\\circ$',
        '$80^\\circ$, $140^\\circ$ és $140^\\circ$',
        '$60^\\circ$, $60^\\circ$ és $60^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Sem a nagyítás, sem a kicsinyítés nem változtatja meg a szögeket, ezért a kicsinyített háromszög szögei is pontosan **$40^\\circ$, $70^\\circ$ és $70^\\circ$**.`,
      questionTypeBadge: 'Szögek kicsinyítéskor',
    },
    {
      id: 'ebn6-m-7',
      question: `A négyzethálón egy ferde szakasz egyik végpontjából a másikba úgy jutunk el, hogy $3$ egységet lépünk jobbra és $2$ egységet felfelé. Hány lépéssel jutunk el a két végpont között, ha a szakaszt a **háromszorosára nagyítjuk**?`,
      options: [
        '$6$ jobbra és $5$ felfelé',
        '$9$ jobbra és $6$ felfelé',
        '$3$ jobbra és $6$ felfelé',
        '$1$ jobbra és $2$ felfelé',
      ],
      correctAnswer: 1,
      explanation: `Háromszoros nagyításkor a vízszintes és a függőleges rácslépések száma is háromszorozódik: $3 \\cdot 3 = 9$ jobbra, $2 \\cdot 3 = 6$ felfelé.`,
      questionTypeBadge: 'Rácslépések nagyítása',
    },
    {
      id: 'ebn6-m-8',
      question: `Egy szabályos ötszög kerülete $35\\text{ cm}$. Kicsinyítés után a kerülete $7\\text{ cm}$ lett. Hányad részére kicsinyítettük az ötszöget?`,
      options: ['A felére', 'A harmadára', 'Az ötödére', 'A hetedére'],
      correctAnswer: 2,
      explanation: `Mivel $35 : 7 = 5$, a kerület és minden oldal az **ötödére** csökkent.`,
      questionTypeBadge: 'Kicsinyítés aránya',
    },
    {
      id: 'ebn6-m-9',
      question: `Egy derékszögű háromszög egyik hegyesszöge $28^\\circ$. Háromszorosára nagyítjuk a háromszöget. Hány fokos a nagyított háromszög **másik** hegyesszöge?`,
      options: ['$28^\\circ$', '$62^\\circ$', '$84^\\circ$', '$96^\\circ$'],
      correctAnswer: 1,
      explanation: `A derékszögű háromszög másik hegyesszöge eredetileg $90^\\circ - 28^\\circ = 62^\\circ$, és nagyításkor a szögek nem változnak, tehát **$62^\\circ$** marad.`,
      questionTypeBadge: 'Derékszögű háromszög szögei',
    },
    {
      id: 'ebn6-m-10',
      question: `Egy négyzet kerülete $24\\text{ cm}$. A négyzetet a **kétszeresére nagyítjuk**. Mekkora lesz a nagyított négyzet területe?`,
      options: ['$36\\text{ cm}^2$', '$72\\text{ cm}^2$', '$144\\text{ cm}^2$', '$288\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az eredeti négyzet oldala $24 : 4 = 6\\text{ cm}$. Kétszeres nagyítás után az oldal $12\\text{ cm}$, így a területe $12 \\cdot 12 = \\mathbf{144\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kerületből nagyított terület',
    },
  ],
  hard: [
    {
      id: 'ebn6-h-1',
      question: `Egy „L”-alakú síkidom a négyzethálón $5$ kis négyzetből áll, a kerülete pedig $12$ egység. Ha az egész idomot a **kétszeresére nagyítjuk** a négyzethálón, hány kis négyzetből fog állni, és mennyi lesz a kerülete?`,
      options: [
        '$10$ kis négyzetből, $24$ egység kerülettel',
        '$20$ kis négyzetből, $24$ egység kerülettel',
        '$20$ kis négyzetből, $48$ egység kerülettel',
        '$15$ kis négyzetből, $24$ egység kerülettel',
      ],
      correctAnswer: 1,
      explanation: `Kétszeres nagyításkor a kerület $2$-szeresére nő ($12 \\cdot 2 = 24$ egység), viszont minden $1 \\times 1$-es kis négyzet helyén egy $2 \\times 2 = 4$ kis négyzetből álló rész lesz, tehát $5 \\cdot 4 = \\mathbf{20}$ kis négyzetből áll.`,
      questionTypeBadge: 'Összetett rácsalakzat',
    },
    {
      id: 'ebn6-h-2',
      question: `Egy felnagyított téglalap $36$ kis négyzetből áll a négyzethálón. Tudjuk, hogy ezt egy eredeti téglalap **kétszeres nagyításával** kaptuk. Hány kis négyzetből állt az **eredeti** téglalap?`,
      options: ['$18$ kis négyzetből', '$12$ kis négyzetből', '$9$ kis négyzetből', '$6$ kis négyzetből'],
      correctAnswer: 2,
      explanation: `Kétszeres nagyításkor a kis négyzetek száma $4$-szeresére nő, tehát visszafelé osztanunk kell $4$-gyel: $36 : 4 = \\mathbf{9}$ kis négyzet.`,
      questionTypeBadge: 'Visszaszámolás nagyításból',
    },
    {
      id: 'ebn6-h-3',
      question: `Egy négyszög négy oldalának hossza $4\\text{ cm}$, $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$. Felnagyítjuk úgy, hogy a legrövidebb oldala $10\\text{ cm}$ legyen. Mennyi lesz a leghosszabb oldala?`,
      options: ['$16\\text{ cm}$', '$20\\text{ cm}$', '$25\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A legrövidebb oldal $4\\text{ cm}$-ről $10\\text{ cm}$-re nőtt, ami $10 : 4 = 2{,}5$-szeres nagyítás. A leghosszabb oldal is $2{,}5$-szerese lesz: $10 \\cdot 2{,}5 = \\mathbf{25\\text{ cm}}$.`,
      questionTypeBadge: 'Nagyítás nem egész szorzóval',
    },
    {
      id: 'ebn6-h-4',
      question: `Két egybevágó derékszögű háromszöget a leghosszabb oldaluk mentén összeillesztve egy $6\\text{ cm} \\times 8\\text{ cm}$-es téglalapot kapunk. Mekkora az egyik háromszög területe?`,
      options: ['$12\\text{ cm}^2$', '$24\\text{ cm}^2$', '$28\\text{ cm}^2$', '$48\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A téglalap területe $6 \\cdot 8 = 48\\text{ cm}^2$. Mivel a két háromszög egybevágó, területük egyenlő, így egy háromszög területe $48 : 2 = \\mathbf{24\\text{ cm}^2}$.`,
      questionTypeBadge: 'Egybevágóság és terület',
    },
    {
      id: 'ebn6-h-5',
      question: `Az ábrán egy $3\\text{ cm}$ és $4\\text{ cm}$ befogójú derékszögű háromszöget úgy nagyítottunk fel, hogy a rövidebb befogója $15\\text{ cm}$ lett. Hány négyzetcentiméter a felnagyított derékszögű háromszög **területe**?`,
      options: ['$30\\text{ cm}^2$', '$60\\text{ cm}^2$', '$150\\text{ cm}^2$', '$300\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A rövidebb befogó $3\\text{ cm}$-ről $15\\text{ cm}$-re nőtt, tehát $15 : 3 = 5$-szörös a nagyítás. Így a másik befogó $4 \\cdot 5 = 20\\text{ cm}$, a derékszögű háromszög területe pedig $\\frac{15 \\cdot 20}{2} = \\mathbf{150\\text{ cm}^2}$.`,
      questionTypeBadge: 'Nagyított háromszög területe',
      figure: (
        <SimilarTrianglesQuizFigure
          a1="3 cm"
          b1="4 cm"
          a2="15 cm"
          b2="?"
          maxWidth={390}
          ariaLabel="3 cm és 4 cm befogójú derékszögű háromszög felnagyítva 15 cm és ? befogókra"
        />
      ),
    },
    {
      id: 'ebn6-h-6',
      question: `Egy négyzetet a **háromszorosára** nagyítunk a négyzethálón. Ha a nagyított négyzet pontosan $81$ kis négyzetből áll, mennyi volt az **eredeti** négyzet kerülete?`,
      options: ['$9\\text{ egység}$', '$12\\text{ egység}$', '$27\\text{ egység}$', '$36\\text{ egység}$'],
      correctAnswer: 1,
      explanation: `A $81$ kis négyzetből álló nagyított négyzet oldala $9$ egység ($9 \\cdot 9 = 81$). Mivel ez $3$-szoros nagyítással jött létre, az eredeti oldal $9 : 3 = 3$ egység, kerülete $4 \\cdot 3 = \\mathbf{12\\text{ egység}}$.`,
      questionTypeBadge: 'Visszafelé keresett kerület',
    },
    {
      id: 'ebn6-h-7',
      question: `Egy téglalap alakú fénykép mérete $10\\text{ cm} \\times 15\\text{ cm}$. Úgy nagyítjuk fel, hogy az alakja ne torzuljon, és a rövidebb oldala $25\\text{ cm}$ legyen. Hány centiméter lesz a hosszabbik oldala?`,
      options: ['$30\\text{ cm}$', '$35\\text{ cm}$', '$37{,}5\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A $10\\text{ cm}$-es oldal $25\\text{ cm}$-re nőtt, ami $25 : 10 = 2{,}5$-szeres nagyítás. A hosszabbik oldal: $15 \\cdot 2{,}5 = \\mathbf{37{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Fénykép nagyítása',
    },
    {
      id: 'ebn6-h-8',
      question: `Egy $4\\text{ cm} \\times 6\\text{ cm}$-es téglalap oldalait először $3$-szorosára nagyítjuk, majd a kapott téglalapot a **felére kicsinyítjük**. Mennyi lesz az így kapott téglalap kerülete?`,
      options: ['$20\\text{ cm}$', '$30\\text{ cm}$', '$40\\text{ cm}$', '$60\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eredeti kerület $2 \\cdot (4 + 6) = 20\\text{ cm}$. A $3$-szoros nagyítás után $60\\text{ cm}$, majd a felére kicsinyítés után $60 : 2 = \\mathbf{30\\text{ cm}}$ lesz.`,
      questionTypeBadge: 'Lépcsős átalakítás',
    },
    {
      id: 'ebn6-h-9',
      question: `Egy háromszög kerülete $18\\text{ cm}$, leghosszabb oldala pedig $8\\text{ cm}$. Ha úgy nagyítjuk fel, hogy a leghosszabb oldala $20\\text{ cm}$ legyen, mekkora lesz a nagyított háromszög kerülete?`,
      options: ['$30\\text{ cm}$', '$36\\text{ cm}$', '$45\\text{ cm}$', '$54\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A leghosszabb oldal $20 : 8 = 2{,}5$-szörösére nőtt, ezért a kerület is $2{,}5$-szörösére nő: $18 \\cdot 2{,}5 = \\mathbf{45\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalból kerület',
    },
    {
      id: 'ebn6-h-10',
      question: `Egy négyzethálós lépcsős alakzat $6$ kis négyzetből áll. Ha a kétszeresére nagyítjuk, mennyivel **több** kis négyzetből fog állni a nagyított alakzat, mint az eredeti?`,
      options: ['$6$ kis négyzettel több', '$12$ kis négyzettel több', '$18$ kis négyzettel több', '$24$ kis négyzettel több'],
      correctAnswer: 2,
      explanation: `Kétszeres nagyításkor minden kis négyzet helyén $4$ kis négyzet keletkezik, így a nagyított alakzat $6 \\cdot 4 = 24$ kis négyzetből áll. A különbség: $24 - 6 = \\mathbf{18}$ kis négyzet.`,
      questionTypeBadge: 'Területkülönbség',
    },
  ],
  cheatSheets: [
    {
      title: 'Egybevágó alakzatok',
      items: [
        'Két alakzat **egybevágó**, ha az alakjuk és a méretük is pontosan azonos.',
        'Elcsúsztatással, elforgatással vagy átfordítással hézagmentesen fedésbe hozhatók.',
        'Minden megfelelő oldaluk, szögük, kerületük és területük egyenlő.',
        'Az azonos terület önmagában még nem jelent egybevágóságot (pl. $1 \\times 4$ és $2 \\times 2$)!',
      ],
    },
    {
      title: 'Nagyítás és kicsinyítés négyzethálón',
      items: [
        '**$2$-szeres nagyítás:** minden oldalhossz és rácslépés duplázódik ($\\cdot 2$).',
        '**Felére kicsinyítés:** minden oldalhossz és rácslépés feleződik ($: 2$).',
        'Ferdén futó szakaszoknál számold külön a vízszintes és függőleges rácslépéseket!',
      ],
    },
    {
      title: 'Mi változik és mi nem?',
      items: [
        '**Szögek:** SOHA nem változnak ($90^\\circ$ nagyítás után is $90^\\circ$).',
        '**Oldalak és kerület:** $2$-szeres nagyításnál $2$-szeres, felére kicsinyítésnél fele.',
        '**Kis négyzetek száma (terület):** $2$-szeres nagyításnál $4$-szeres ($2 \\cdot 2$), felére kicsinyítésnél a negyede ($: 4$).',
      ],
    },
  ],
};
