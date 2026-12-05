import type { PracticeQuizSet } from '../../../../types';
import {
  AreaScalingFigure,
  CongruenceCompositionFigure,
  SimilarTrianglesQuizFigure,
} from '../figures';

/**
 * 8.5 Egybevágóság, nagyítás és kicsinyítés – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Egybevágóság mint transzformációk egymásutánja, hasonlósági arány (k), hosszak, kerület és terület (k²).
 */
export const egybevagosagQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ebn8-e-1',
      question: `Az alábbiak közül melyik **NEM** egybevágósági transzformáció?`,
      options: [
        'Tengelyes tükrözés',
        'Középpontos tükrözés',
        'A $k = 2$ arányú nagyítás',
        'Forgatás egy adott pont körül',
      ],
      correctAnswer: 2,
      explanation: `A $k = 2$ arányú nagyítás megváltoztatja az oldalak hosszát és a területet, tehát hasonlósági, és nem egybevágósági transzformáció.`,
      questionTypeBadge: 'Egybevágóság alapfogalmai',
    },
    {
      id: 'ebn8-e-2',
      question: `Az ábrán az $ABC$ háromszögből tengelyes tükrözéssel, majd eltolással kaptuk az $A_2B_2C_2$ háromszöget. Milyen kapcsolat van az $ABC$ és az $A_2B_2C_2$ háromszög között?`,
      options: [
        'Egybevágók, mert egybevágósági transzformációk egymásutánjával keletkeztek',
        'Nem egybevágók, mert eltoltuk őket',
        'Csak a szögeik egyenlők, az oldalaik nem',
        'A területük kétszeresére nőtt',
      ],
      correctAnswer: 0,
      explanation: `Egybevágósági transzformációk (tengelyes tükrözés, eltolás, középpontos tükrözés, forgatás) egymásutánja ismét egybevágóságot ad, így minden oldal és szög változatlan.`,
      questionTypeBadge: 'Transzformációk egymásutánja',
      figure: (
        <CongruenceCompositionFigure
          maxWidth={410}
          ariaLabel="ABC háromszög tengelyes tükrözése a t tengelyre, majd eltolása a v vektorral"
        />
      ),
    },
    {
      id: 'ebn8-e-3',
      question: `Melyik egybevágósági transzformáció **fordítja meg** az alakzat körüljárási irányát?`,
      options: ['Eltolás', 'Forgatás', 'Középpontos tükrözés', 'Tengelyes tükrözés'],
      correctAnswer: 3,
      explanation: `Az eltolás, a forgatás és a középpontos tükrözés megtartja, egyedül a **tengelyes tükrözés** fordítja meg a körüljárási irányt.`,
      questionTypeBadge: 'Körüljárási irány',
    },
    {
      id: 'ebn8-e-4',
      question: `Két hasonló háromszög hasonlósági aránya $k = 2$. Hányszorosa a nagyobb háromszög **területe** a kisebbének?`,
      options: ['$2$-szerese', '$4$-szerese', '$6$-szorosa', '$8$-szorosa'],
      correctAnswer: 1,
      explanation: `Hasonló síkidomok területének aránya a hasonlósági arány négyzete: $k^2 = 2^2 = \\mathbf{4}$.`,
      questionTypeBadge: 'Terület és hasonlósági arány',
    },
    {
      id: 'ebn8-e-5',
      question: `Két hasonló síkidom hasonlósági aránya $k = 1$. Mit jelent ez a két síkidomra nézve?`,
      options: [
        'A két síkidom egybevágó',
        'A területük biztosan $1\\text{ cm}^2$',
        'Csak a kerületük egyenlő, az alakjuk eltérő',
        'Az egyik a másik fele',
      ],
      correctAnswer: 0,
      explanation: `Ha $k = 1$, akkor minden oldal $1$-szeresére változik, vagyis pontosan ugyanakkora marad — a két síkidom **egybevágó**.`,
      questionTypeBadge: 'Hasonlósági arány',
    },
    {
      id: 'ebn8-e-6',
      question: `Egy négyzetet $k = 3$ hasonlósági aránnyal nagyítunk. Hányszorosára nő a négyzet **kerülete**?`,
      options: ['$1{,}5$-szeresére', '$3$-szorosára', '$6$-szorosára', '$9$-szeresére'],
      correctAnswer: 1,
      explanation: `A kerület ugyanabban az arányban változik, mint az oldalak hossza, azaz $k = \\mathbf{3}$-szorosára nő.`,
      questionTypeBadge: 'Kerület nagyításkor',
    },
    {
      id: 'ebn8-e-7',
      question: `Egy derékszögű háromszög két befogója $5\\text{ cm}$ és $12\\text{ cm}$. Ha $k = 0{,}5$ hasonlósági aránnyal kicsinyítjük, mekkorák lesznek a kapott háromszög befogói?`,
      options: [
        '$2{,}5\\text{ cm}$ és $6\\text{ cm}$',
        '$10\\text{ cm}$ és $24\\text{ cm}$',
        '$4{,}5\\text{ cm}$ és $11{,}5\\text{ cm}$',
        '$1{,}25\\text{ cm}$ és $3\\text{ cm}$',
      ],
      correctAnswer: 0,
      explanation: `Minden oldalhosszt megszorzunk $k = 0{,}5$-tel: $5 \\cdot 0{,}5 = 2{,}5\\text{ cm}$ és $12 \\cdot 0{,}5 = 6\\text{ cm}$.`,
      questionTypeBadge: 'Kicsinyítés aránnyal',
    },
    {
      id: 'ebn8-e-8',
      question: `Egy háromszög szögei $40^\\circ$, $60^\\circ$ és $80^\\circ$. Ha $k = 4$ aránnyal nagyítjuk, hány fokos lesz a nagyított háromszög legnagyobb szöge?`,
      options: ['$20^\\circ$', '$80^\\circ$', '$160^\\circ$', '$320^\\circ$'],
      correctAnswer: 1,
      explanation: `A nagyítás szögtartó transzformáció, így a szögek nem változnak — a legnagyobb szög továbbra is **$80^\\circ$**.`,
      questionTypeBadge: 'Szögtartás',
    },
    {
      id: 'ebn8-e-9',
      question: `Egy téglalap rövidebb oldala $6\\text{ cm}$. Egy hozzá hasonló nagyobb téglalap megfelelő oldala $15\\text{ cm}$. Mennyi a hasonlósági arány ($k$), ha az eredetiből a nagyobbat állítjuk elő?`,
      options: ['$k = 0{,}4$', '$k = 2$', '$k = 2{,}5$', '$k = 9$'],
      correctAnswer: 2,
      explanation: `A hasonlósági arány a kép és az eredeti megfelelő oldalának hányadosa: $k = \\frac{15}{6} = \\mathbf{2{,}5}$.`,
      questionTypeBadge: 'Hasonlósági arány számítása',
    },
    {
      id: 'ebn8-e-10',
      question: `Ha egy síkidomon egymás után két tengelyes tükrözést hajtunk végre, milyen lesz a végső kép körüljárási iránya az eredetihez képest?`,
      options: [
        'Ellentétes az eredetivel',
        'Megegyező az eredetivel',
        'Mindig derékszögű lesz',
        'Nem lehet eldönteni',
      ],
      correctAnswer: 1,
      explanation: `Az első tengelyes tükrözés megfordítja a körüljárást, a második visszafordítja, így a végső kép körüljárása **megegyező** az eredetivel.`,
      questionTypeBadge: 'Tükrözések egymásutánja',
    },
  ],
  medium: [
    {
      id: 'ebn8-m-1',
      question: `Az ábrán látható kisebb derékszögű háromszög területe $T_1 = 12\\text{ cm}^2$. Ha $k = 2{,}5$ hasonlósági aránnyal felnagyítjuk, mekkora lesz a nagyobb háromszög területe ($?$)?`,
      options: ['$30\\text{ cm}^2$', '$60\\text{ cm}^2$', '$75\\text{ cm}^2$', '$150\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A terület $k^2$-szeresére nő: $T_2 = k^2 \\cdot T_1 = 2{,}5^2 \\cdot 12 = 6{,}25 \\cdot 12 = \\mathbf{75\\text{ cm}^2}$.`,
      questionTypeBadge: 'Terület nagyításkor',
      figure: (
        <AreaScalingFigure
          mode="quiz-area"
          leftLabel="T₁ = 12 cm²"
          scaleLabel="k = 2,5"
          rightLabel="?"
          maxWidth={390}
          ariaLabel="Két hasonló derékszögű háromszög T1 = 12 cm² területtel és k = 2,5 nagyítási aránnyal"
        />
      ),
    },
    {
      id: 'ebn8-m-2',
      question: `Az ábrán két hasonló derékszögű háromszög látható. A kisebbik befogói $6\\text{ cm}$ és $8\\text{ cm}$, a nagyobbik megfelelő rövidebb befogója $15\\text{ cm}$. Hány centiméter a nagyobbik háromszög hosszabbik befogója ($?$)?`,
      options: ['$17\\text{ cm}$', '$20\\text{ cm}$', '$22{,}5\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A hasonlósági arány $k = \\frac{15}{6} = 2{,}5$. Így a hosszabbik befogó: $8 \\cdot 2{,}5 = \\mathbf{20\\text{ cm}}$.`,
      questionTypeBadge: 'Hasonló háromszög oldala',
      figure: (
        <SimilarTrianglesQuizFigure
          a1="6 cm"
          b1="8 cm"
          a2="15 cm"
          b2="?"
          maxWidth={390}
          ariaLabel="Két hasonló derékszögű háromszög 6 cm, 8 cm és 15 cm, ? befogókkal"
        />
      ),
    },
    {
      id: 'ebn8-m-3',
      question: `Két hasonló síkidom hasonlósági aránya $k = \\frac{1}{3}$ (kicsinyítés). Ha a nagyobbik síkidom területe $54\\text{ cm}^2$, mekkora a kisebbik területe?`,
      options: ['$18\\text{ cm}^2$', '$9\\text{ cm}^2$', '$6\\text{ cm}^2$', '$3\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A terület aránya $k^2 = \\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$, ezért a kisebbik terület $54 \\cdot \\frac{1}{9} = \\mathbf{6\\text{ cm}^2}$.`,
      questionTypeBadge: 'Terület kicsinyítése',
    },
    {
      id: 'ebn8-m-4',
      question: `Egy sokszög minden oldalát $20\\%$-kal megnöveljük. Hány százalékkal nő a sokszög **területe**?`,
      options: ['$20\\%$-kal', '$40\\%$-kal', '$44\\%$-kal', '$144\\%$-kal'],
      correctAnswer: 2,
      explanation: `A $+20\\%$ oldal-növelés $k = 1{,}2$ hasonlósági aránynak felel meg. A terület aránya $k^2 = 1{,}2^2 = 1{,}44$, ami **$44\\%$-os** növekedés.`,
      questionTypeBadge: 'Százalékos területváltozás',
    },
    {
      id: 'ebn8-m-5',
      question: `Két hasonló háromszög kerületének aránya $3 : 5$. Mi a **területeik** aránya (a kisebbtől a nagyobb felé)?`,
      options: ['$3 : 5$', '$6 : 10$', '$9 : 25$', '$27 : 125$'],
      correctAnswer: 2,
      explanation: `A kerületek aránya megegyezik a hasonlósági aránnyal ($k = \\frac{3}{5}$), a területek aránya ennek négyzete: $3^2 : 5^2 = \\mathbf{9 : 25}$.`,
      questionTypeBadge: 'Kerületarányból területarány',
    },
    {
      id: 'ebn8-m-6',
      question: `Két hasonló háromszög területe $16\\text{ cm}^2$ és $36\\text{ cm}^2$. Ha a kisebbik háromszög egyik oldala $6\\text{ cm}$, mennyi a nagyobbik megfelelő oldala?`,
      options: ['$8\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$', '$13{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Területarány: $k^2 = \\frac{36}{16} = \\frac{9}{4} \\Rightarrow k = \\sqrt{\\frac{9}{4}} = \\frac{3}{2} = 1{,}5$. A megfelelő oldal: $6 \\cdot 1{,}5 = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Területarányból oldalhossz',
    },
    {
      id: 'ebn8-m-7',
      question: `Egy négyzet minden oldalát $10\\%$-kal csökkentjük. Hány százalékkal csökken a négyzet területe?`,
      options: ['$10\\%$-kal', '$19\\%$-kal', '$20\\%$-kal', '$81\\%$-kal'],
      correctAnswer: 1,
      explanation: `A $-10\\%$ változás $k = 0{,}9$ arányt jelent. Az új terület az eredeti $0{,}9^2 = 0{,}81$-szerese, azaz $81\\%$-a, tehát a csökkenés $100\\% - 81\\% = \\mathbf{19\\%}$.`,
      questionTypeBadge: 'Százalékos csökkenés',
    },
    {
      id: 'ebn8-m-8',
      question: `Melyik állítás **HAMIS** az egybevágósági transzformációkra nézve?`,
      options: [
        'Minden egybevágósági transzformáció távolságtartó',
        'Minden egybevágósági transzformáció területtartó',
        'A tengelyes tükrözés mindig megtartja a körüljárási irányt',
        'Két egybevágósági transzformáció egymásutánja is egybevágósági transzformáció',
      ],
      correctAnswer: 2,
      explanation: `A tengelyes tükrözés **megfordítja** (ellentétesre változtatja) a körüljárási irányt, tehát a harmadik állítás hamis.`,
      questionTypeBadge: 'Tulajdonságok elemzése',
    },
    {
      id: 'ebn8-m-9',
      question: `Egy $24\\text{ cm}$ kerületű háromszöget eltolunk egy vektorral, majd $90^\\circ$-kal elforgatunk, végül $k = 1{,}5$ hasonlósági aránnyal nagyítunk. Mennyi lesz a kapott háromszög kerülete?`,
      options: ['$24\\text{ cm}$', '$36\\text{ cm}$', '$54\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eltolás és a forgatás egybevágósági transzformáció, így nem változtatják a kerületet ($24\\text{ cm}$). Ezután a $k = 1{,}5$ nagyítás $1{,}5$-szörösére növeli: $24 \\cdot 1{,}5 = \\mathbf{36\\text{ cm}}$.`,
      questionTypeBadge: 'Transzformációk lánca',
    },
    {
      id: 'ebn8-m-10',
      question: `Egy térkép méretaránya $1 : 50\\,000$. Hány kilométer a valóságban egy olyan egyenes út, amely a térképen $6\\text{ cm}$ hosszú?`,
      options: ['$0{,}3\\text{ km}$', '$3\\text{ km}$', '$30\\text{ km}$', '$5\\text{ km}$'],
      correctAnswer: 1,
      explanation: `A valóságos hossz $6 \\cdot 50\\,000 = 300\\,000\\text{ cm} = 3\\,000\\text{ m} = \\mathbf{3\\text{ km}}$.`,
      questionTypeBadge: 'Méretarány a gyakorlatban',
    },
  ],
  hard: [
    {
      id: 'ebn8-h-1',
      question: `Két hasonló háromszög területének aránya $4 : 49$. Ha a nagyobbik háromszög kerülete $63\\text{ cm}$, mekkora a kisebbik háromszög kerülete?`,
      options: ['$9\\text{ cm}$', '$18\\text{ cm}$', '$27\\text{ cm}$', '$36\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel a területek aránya $k^2 = \\frac{4}{49}$, a hasonlósági arány $k = \\sqrt{\\frac{4}{49}} = \\frac{2}{7}$. A kisebbik kerület: $63 \\cdot \\frac{2}{7} = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Területarányból kerület',
    },
    {
      id: 'ebn8-h-2',
      question: `Egy téglalap egyik oldalát $20\\%$-kal növeljük, a másik oldalát viszont $20\\%$-kal csökkentjük. Hogyan változik a téglalap területe?`,
      options: [
        'Nem változik ($0\\%$)',
        '$4\\%$-kal csökken',
        '$4\\%$-kal nő',
        '$8\\%$-kal csökken',
      ],
      correctAnswer: 1,
      explanation: `Az új terület $T' = (1{,}2 \\cdot a) \\cdot (0{,}8 \\cdot b) = 0{,}96 \\cdot a \\cdot b$, ami az eredeti $96\\%$-a — vagyis **$4\\%$-kal csökken**.`,
      questionTypeBadge: 'Oldalak eltérő változása',
    },
    {
      id: 'ebn8-h-3',
      question: `Egy kör alakú pizzát úgy nagyítunk fel, hogy az átmérője az eredeti $1{,}5$-szerese legyen ($k = 1{,}5$). Hány százalékkal nő meg a pizza területe?`,
      options: ['$50\\%$-kal', '$125\\%$-kal', '$150\\%$-kal', '$225\\%$-kal'],
      correctAnswer: 1,
      explanation: `A terület $k^2 = 1{,}5^2 = 2{,}25$-szörösére nő, ami az eredeti $225\\%$-a. A **növekedés** tehát $225\\% - 100\\% = \\mathbf{125\\%}$.`,
      questionTypeBadge: 'Kör területének nagyítása',
    },
    {
      id: 'ebn8-h-4',
      question: `Az ábrán két hasonló derékszögű háromszög látható. A nagyobbik kerülete pontosan kétszerese a kisebbikének ($K_2 = 2 \\cdot K_1$). Ha a kisebbik területe $T_1 = 18\\text{ cm}^2$, mekkora a két háromszög területének **különbsége** ($T_2 - T_1$)?`,
      options: ['$18\\text{ cm}^2$', '$36\\text{ cm}^2$', '$54\\text{ cm}^2$', '$72\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Mivel $K_2 = 2 \\cdot K_1$, a hasonlósági arány $k = 2$, így $T_2 = 2^2 \\cdot 18 = 72\\text{ cm}^2$. A területek különbsége: $72 - 18 = \\mathbf{54\\text{ cm}^2}$.`,
      questionTypeBadge: 'Területkülönbség számítása',
      figure: (
        <AreaScalingFigure
          mode="quiz-area"
          leftLabel="T₁ = 18 cm²"
          scaleLabel="K₂ = 2·K₁"
          rightLabel="T₂ = ?"
          maxWidth={390}
          ariaLabel="Két hasonló derékszögű háromszög T1 = 18 cm² és kétszeres kerülettel"
        />
      ),
    },
    {
      id: 'ebn8-h-5',
      question: `Egy háromszög minden oldalát $30\\%$-kal megnöveljük. Hány százalékkal nő meg a háromszög területe?`,
      options: ['$30\\%$-kal', '$60\\%$-kal', '$69\\%$-kal', '$90\\%$-kal'],
      correctAnswer: 2,
      explanation: `A $+30\\%$ oldal-növelésnél $k = 1{,}3$. A területarány $k^2 = 1{,}3^2 = 1{,}69$, ami **$69\\%$-os** területnövekedést jelent.`,
      questionTypeBadge: 'Százalékos növelés',
    },
    {
      id: 'ebn8-h-6',
      question: `Két hasonló sokszög közül a nagyobbik területe $125\\text{ cm}^2$, a kisebbiké $20\\text{ cm}^2$. Ha a két sokszög kerületének összege $56\\text{ cm}$, mekkora a **kisebbik** sokszög kerülete?`,
      options: ['$14\\text{ cm}$', '$16\\text{ cm}$', '$20\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A területek aránya $k^2 = \\frac{125}{20} = \\frac{25}{4}$, így $k = \\frac{5}{2} = 2{,}5$. Tehát $K_2 = 2{,}5 \\cdot K_1$. Mivel $K_1 + 2{,}5 K_1 = 3{,}5 K_1 = 56$, adódik $K_1 = 56 : 3{,}5 = \\mathbf{16\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenletes terület-kerület feladat',
    },
    {
      id: 'ebn8-h-7',
      question: `Egy $1 : 200$ méretarányú alaprajzon egy téglalap alakú terem területe $15\\text{ cm}^2$. Hány **négyzetméter** a terem területe a valóságban?`,
      options: ['$30\\text{ m}^2$', '$60\\text{ m}^2$', '$300\\text{ m}^2$', '$600\\text{ m}^2$'],
      correctAnswer: 1,
      explanation: `A hosszak aránya $k = 200$, ezért a területek aránya $k^2 = 200^2 = 40\\,000$. A valóságos terület $15 \\cdot 40\\,000 = 600\\,000\\text{ cm}^2 = \\mathbf{60\\text{ m}^2}$ (mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$).`,
      questionTypeBadge: 'Alaprajz területe',
    },
    {
      id: 'ebn8-h-8',
      question: `Hány százalékkal kell megnövelni egy négyzet oldalát ahhoz, hogy a területe pontosan $96\\%$-kal nőjön?`,
      options: ['$40\\%$-kal', '$48\\%$-kal', '$96\\%$-kal', '$30\\%$-kal'],
      correctAnswer: 0,
      explanation: `A $96\\%$-os növekedés azt jelenti, hogy $T' = 1{,}96 \\cdot T$, vagyis $k^2 = 1{,}96$. Ebből $k = \\sqrt{1{,}96} = 1{,}4$, tehát az oldalt **$40\\%$-kal** kell növelni.`,
      questionTypeBadge: 'Visszafelé keresett százalék',
    },
    {
      id: 'ebn8-h-9',
      question: `Az $ABC$ háromszög területe $32\\text{ cm}^2$. Először középpontosan tükrözzük egy $O$ pontra, majd $45^\\circ$-kal elforgatjuk, végül $k = \\frac{3}{4}$ aránnyal kicsinyítjük. Mekkora lesz a kapott háromszög területe?`,
      options: ['$24\\text{ cm}^2$', '$18\\text{ cm}^2$', '$16\\text{ cm}^2$', '$27\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A középpontos tükrözés és a forgatás egybevágósági transzformáció (a terület $32\\text{ cm}^2$ marad). A $k = \\frac{3}{4}$ kicsinyítésnél $T' = \\left(\\frac{3}{4}\\right)^2 \\cdot 32 = \\frac{9}{16} \\cdot 32 = \\mathbf{18\\text{ cm}^2}$.`,
      questionTypeBadge: 'Egybevágóság és kicsinyítés együtt',
    },
    {
      id: 'ebn8-h-10',
      question: `Két hasonló síkidom területe $27\\text{ cm}^2$ és $75\\text{ cm}^2$. Ha a kisebbik egyik átlója $9\\text{ cm}$, hány centiméter a nagyobbik megfelelő átlója?`,
      options: ['$12\\text{ cm}$', '$15\\text{ cm}$', '$18\\text{ cm}$', '$25\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A területek aránya $k^2 = \\frac{75}{27} = \\frac{25}{9}$, tehát $k = \\sqrt{\\frac{25}{9}} = \\frac{5}{3}$. A nagyobbik megfelelő átló: $9 \\cdot \\frac{5}{3} = \\mathbf{15\\text{ cm}}$.`,
      questionTypeBadge: 'Területarányból átló',
    },
  ],
  cheatSheets: [
    {
      title: 'Egybevágósági transzformációk',
      items: [
        '**Tengelyes tükrözés, eltolás, középpontos tükrözés, forgatás** és ezek egymásutánja.',
        'Mindegyik **távolság-, szög-, kerület- és területtartó**.',
        '**Körüljárási irány:** eltolás, középpontos tükrözés és forgatás megtartja; tengelyes tükrözés megfordítja (de a kép egybevágó!).',
      ],
    },
    {
      title: 'Hasonlósági arány (k) és méretek',
      items: [
        '$k = \\frac{\\text{új oldal}}{\\text{eredeti oldal}}$ ($k > 1$: nagyítás; $0 < k < 1$: kicsinyítés; $k = 1$: egybevágóság).',
        '**Oldalak, átlók, kerület:** $k$-szorosára változnak ($K\' = k \\cdot K$).',
        '**Terület:** $k^2$-szeresére változik ($T\' = k^2 \\cdot T$).',
        '**Szögek:** soha nem változnak ($1\\times$).',
      ],
    },
    {
      title: 'Százalékok és visszafelé számolás',
      items: [
        'Oldal $+20\\%$ $\\implies k = 1{,}2 \\implies T\' = 1{,}44 \\cdot T$ ($+44\\%$ terület).',
        'Oldal $-10\\%$ $\\implies k = 0{,}9 \\implies T\' = 0{,}81 \\cdot T$ ($-19\\%$ terület).',
        'Területarányból ($k^2$) az oldalarány ($k$) **négyzetgyökvonással** adódik: $k = \\sqrt{T\' / T}$.',
      ],
    },
  ],
};
