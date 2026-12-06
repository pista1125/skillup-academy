import type { PracticeQuizSet } from '../../../../types';
import {
  PackedRectanglesFigure,
  StaircasePerimeterFigure,
} from '../figures';

/**
 * 10.4 Kerület és terület – 8. osztályos gyakorló kvíz ('9-osztaly').
 */
export const keruletTeruletQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'krt8-e-1',
      question: `Egy $12\\text{ cm} \\times 8\\text{ cm}$-es téglalap jobb felső sarkából háromlépcsős, derékszögű lépcsőt vágunk ki az ábra szerint. Mennyi a megmaradt lépcsős alakzat **kerülete**?`,
      options: ['$32\\text{ cm}$', '$36\\text{ cm}$', '$40\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A lépcsős határszakaszok kivetítve pontosan kiadják a befoglaló téglalap két oldalát, így a kerület változatlanul $2 \\cdot (12 + 8) = \\mathbf{40\\text{ cm}}$.`,
      questionTypeBadge: 'Lépcsős kerület',
      figure: (
        <StaircasePerimeterFigure
          mode="staircase"
          widthLabel="12 cm"
          heightLabel="8 cm"
          title="Mennyi a lépcsős alakzat kerülete?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt8-e-2',
      question: `Ha egy téglalap mindkét oldalát kétszeresére növeljük, hányszorosára nő a **területe**?`,
      options: ['$2$-szeresére', '$4$-szeresére', '$6$-szorosára', '$8$-szorosára'],
      correctAnswer: 1,
      explanation: `$T' = (2a) \\cdot (2b) = 4 \\cdot a \\cdot b = 4T$, tehát a terület **$4$-szeresére** nő.`,
      questionTypeBadge: 'Oldalak skálázása',
      figure: (
        <PackedRectanglesFigure
          mode="scaling-double"
          showSolution={false}
          title="Hányszorosára nő a terület duplázáskor?"
          footer="Az eredeti téglalap oldalai a és b, a nagyítotté 2a és 2b."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt8-e-3',
      question: `Ha egy négyzet kerülete $20\\%$-kal nő, hány százalékkal nő az oldala?`,
      options: ['$5\\%$-kal', '$10\\%$-kal', '$20\\%$-kal', '$40\\%$-kal'],
      correctAnswer: 2,
      explanation: `Mivel $K = 4a$, a kerület egyenesen arányos az oldallal, így az oldal is pontosan **$20\\%$-kal** nő.`,
      questionTypeBadge: 'Arányosság',
    },
    {
      id: 'krt8-e-4',
      question: `Egy téglalap egyik oldalát $3$-szorosára, a másikat $2$-szeresére növeljük. Hányszorosára változik a téglalap területe?`,
      options: ['$5$-szörösére', '$6$-szorosára', '$9$-szeresére', '$12$-szeresére'],
      correctAnswer: 1,
      explanation: `$T' = (3a) \\cdot (2b) = 6ab = 6T$, tehát a terület **$6$-szorosára** nő.`,
      questionTypeBadge: 'Oldalak skálázása',
    },
    {
      id: 'krt8-e-5',
      question: `Egy négyzet területe $81\\text{ cm}^2$. Hányszorosára változik a **kerülete**, ha az oldalát harmadára csökkentjük?`,
      options: ['Harmadára csökken', 'Kilencedére csökken', 'Felére csökken', 'Nem változik'],
      correctAnswer: 0,
      explanation: `A kerület arányos az oldallal: ha az oldal harmada lesz, a kerület is a **harmadára csökken** ($36\\text{ cm}$-ről $12\\text{ cm}$-re).`,
      questionTypeBadge: 'Skálázás',
    },
    {
      id: 'krt8-e-6',
      question: `Egy $18\\text{ cm} \\times 10\\text{ cm}$-es téglalap mind a négy sarkából kivágunk egy-egy $2\\text{ cm} \\times 2\\text{ cm}$-es négyzetet. Mennyi a megmaradt kereszt alakú síkidom **kerülete**?`,
      options: ['$40\\text{ cm}$', '$48\\text{ cm}$', '$56\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A $4$ sarokkivágás egyike sem változtatja meg a kerületet, így az továbbra is a befoglaló téglalap kerülete: $2 \\cdot (18 + 10) = \\mathbf{56\\text{ cm}}$.`,
      questionTypeBadge: 'Sarokkivágások',
    },
    {
      id: 'krt8-e-7',
      question: `Egy téglalap területe $120\\text{ cm}^2$. Ha az egyik oldalát megduplázzuk, a másikat megfelezzük, mennyi lesz az új téglalap területe?`,
      options: ['$60\\text{ cm}^2$', '$120\\text{ cm}^2$', '$240\\text{ cm}^2$', '$480\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `$T' = (2a) \\cdot \\frac{b}{2} = a \\cdot b = \\mathbf{120\\text{ cm}^2}$ — a terület változatlan marad.`,
      questionTypeBadge: 'Területváltozás',
    },
    {
      id: 'krt8-e-8',
      question: `Egy téglalap alakú telek hosszát $10\\%$-kal megnöveljük, a szélességét változatlanul hagyjuk. Hány százalékkal nő a telek területe?`,
      options: ['$5\\%$-kal', '$10\\%$-kal', '$20\\%$-kal', '$21\\%$-kal'],
      correctAnswer: 1,
      explanation: `$T' = (1{,}1a) \\cdot b = 1{,}1 \\cdot T$, tehát a terület pontosan **$10\\%$-kal** nő.`,
      questionTypeBadge: 'Százalékos változás',
    },
    {
      id: 'krt8-e-9',
      question: `Egy négyzet kerülete $48\\text{ cm}$. Mennyi lesz a területe, ha minden oldalát felére csökkentjük?`,
      options: ['$12\\text{ cm}^2$', '$24\\text{ cm}^2$', '$36\\text{ cm}^2$', '$72\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az eredeti oldal $48 : 4 = 12\\text{ cm}$, fele $6\\text{ cm}$, így az új terület $6^2 = \\mathbf{36\\text{ cm}^2}$ (az eredeti $144\\text{ cm}^2$ negyede).`,
      questionTypeBadge: 'Skálázás',
    },
    {
      id: 'krt8-e-10',
      question: `Egy $20\\text{ cm} \\times 14\\text{ cm}$-es téglalap egyik oldalának közepéből $4\\text{ cm}$ mély, $6\\text{ cm}$ széles U-alakú bemélyedést vágunk ki. Mennyivel **nő** a kerület?`,
      options: ['$4\\text{ cm}$-rel', '$6\\text{ cm}$-rel', '$8\\text{ cm}$-rel', '$12\\text{ cm}$-rel'],
      correctAnswer: 2,
      explanation: `Az U-bemélyedés két $4\\text{ cm}$-es oldalfala kerül pluszba a határra, tehát $2 \\cdot 4 = \\mathbf{8\\text{ cm}}$-rel nő a kerület.`,
      questionTypeBadge: 'U-bemélyedés',
    },
  ],
  medium: [
    {
      id: 'krt8-m-1',
      question: `Egy téglalap egyik oldalát $20\\%$-kal megnöveljük, a másikat $20\\%$-kal csökkentjük. Hány százalékkal változik a téglalap területe?`,
      options: ['Nem változik ($0\\%$)', '$4\\%$-kal csökken', '$4\\%$-kal nő', '$8\\%$-kal csökken'],
      correctAnswer: 1,
      explanation: `Az új terület szorzója $1{,}2 \\cdot 0{,}8 = 0{,}96$, vagyis az eredeti $96\\%$-a, tehát **$4\\%$-kal csökken**.`,
      questionTypeBadge: 'Százalékos változás',
    },
    {
      id: 'krt8-m-2',
      question: `Az alábbi ábrán $4$ egybevágó téglalapból raktunk össze egy nagy téglalapot. Ha a nagy téglalap felső oldala $12\\text{ cm}$, mennyi egy kis téglalap **területe**?`,
      options: ['$24\\text{ cm}^2$', '$36\\text{ cm}^2$', '$48\\text{ cm}^2$', '$64\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A felső fekvő téglalap hosszabbik oldala $a = 12\\text{ cm}$ pontosan $3$ álló téglalap rövidebbik oldalával ($3b$) egyenlő, így $b = 4\\text{ cm}$. Egy kis téglalap területe $12 \\cdot 4 = \\mathbf{48\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kirakós téglalapok',
      figure: (
        <PackedRectanglesFigure
          mode="packed-4-rect"
          labelA="b"
          labelB="b"
          outerLabel="12 cm"
          title="Négy egybevágó téglalapból kirakott nagy téglalap"
          footer="A 4 téglalap egybevágó."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt8-m-3',
      question: `Egy négyzet területét $44\\%$-kal növeljük úgy, hogy négyzet maradjon. Hány százalékkal kellett növelni az oldalát?`,
      options: ['$12\\%$-kal', '$20\\%$-kal', '$22\\%$-kal', '$44\\%$-kal'],
      correctAnswer: 1,
      explanation: `Az új terület $1{,}44 \\cdot T = (1{,}2 \\cdot a)^2$, tehát az oldal szorzója $1{,}2$, ami **$20\\%$-os** növelést jelent.`,
      questionTypeBadge: 'Visszafele skálázás',
    },
    {
      id: 'krt8-m-4',
      question: `Négy egybevágó téglalapból az alábbi ábra szerint egy nagy négyzetet állítottunk össze. Egy kis téglalap oldalai $a = 9\\text{ cm}$ és $b = 3\\text{ cm}$. Mennyi a középső kis négyzet **területe**?`,
      options: ['$9\\text{ cm}^2$', '$27\\text{ cm}^2$', '$36\\text{ cm}^2$', '$81\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A belső kis négyzet oldala $a - b = 9 - 3 = 6\\text{ cm}$, így a területe $6^2 = \\mathbf{36\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kirakós négyzet',
      figure: (
        <PackedRectanglesFigure
          mode="packed-square"
          labelA="?"
          labelB="3 cm"
          outerLabel="a + b"
          title="Mekkora a középső sárga négyzet területe?"
          footer="A 4 téglalap egybevágó, oldalaik a = 9 cm és b = 3 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt8-m-5',
      question: `Egy négyzet oldalát $10\\%$-kal megnöveljük. Hány százalékkal nő a négyzet **területe**?`,
      options: ['$10\\%$-kal', '$20\\%$-kal', '$21\\%$-kal', '$100\\%$-kal'],
      correctAnswer: 2,
      explanation: `$T' = (1{,}1a)^2 = 1{,}21a^2$, tehát a terület **$21\\%$-kal** nő.`,
      questionTypeBadge: 'Százalékos növekedés',
    },
    {
      id: 'krt8-m-6',
      question: `Egy téglalap oldalainak aránya $3 : 5$, kerülete $64\\text{ cm}$. Hány négyzetcentiméter a téglalap területe?`,
      options: ['$120\\text{ cm}^2$', '$180\\text{ cm}^2$', '$240\\text{ cm}^2$', '$300\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A félkerület $32\\text{ cm}$, amely $3 + 5 = 8$ egyenlő részből áll ($1$ rész $= 4\\text{ cm}$). Az oldalak $12\\text{ cm}$ és $20\\text{ cm}$, a terület $12 \\cdot 20 = \\mathbf{240\\text{ cm}^2}$.`,
      questionTypeBadge: 'Oldalarány',
    },
    {
      id: 'krt8-m-7',
      question: `Egy $20\\text{ cm} \\times 12\\text{ cm}$-es téglalap két szemközti $20\\text{ cm}$-es oldalából középen kivágunk egy-egy $3\\text{ cm}$ mély, $4\\text{ cm}$ széles U-bemélyedést. Mennyi a megmaradt alakzat **területe** és **kerülete**?`,
      options: [
        '$T = 216\\text{ cm}^2$, $K = 76\\text{ cm}$',
        '$T = 216\\text{ cm}^2$, $K = 64\\text{ cm}$',
        '$T = 228\\text{ cm}^2$, $K = 76\\text{ cm}$',
        '$T = 216\\text{ cm}^2$, $K = 70\\text{ cm}$',
      ],
      correctAnswer: 0,
      explanation: `Terület: $20 \\cdot 12 - 2 \\cdot (3 \\cdot 4) = 240 - 24 = \\mathbf{216\\text{ cm}^2}$. Kerület: $2 \\cdot (20 + 12) + 4 \\cdot 3 = 64 + 12 = \\mathbf{76\\text{ cm}}$.`,
      questionTypeBadge: 'U-bemélyedés',
    },
    {
      id: 'krt8-m-8',
      question: `Egy téglalap hosszát $50\\%$-kal növeljük, szélességét pedig úgy csökkentjük, hogy a terület változatlan maradjon. Hány százalékkal kell csökkenteni a szélességet?`,
      options: ['$25\\%$-kal', '$33{,}3\\%$-kal ($\\frac{1}{3}$-ával)', '$40\\%$-kal', '$50\\%$-kal'],
      correctAnswer: 1,
      explanation: `A hossz szorzója $\\frac{3}{2}$, ezért a szélesség szorzója a reciproka, $\\frac{2}{3}$ kell legyen, ami $\\frac{1}{3}$-os ($33{,}3\\%$-os) csökkentés.`,
      questionTypeBadge: 'Állandó terület',
    },
    {
      id: 'krt8-m-9',
      question: `Egy négyzet és egy téglalap területe egyaránt $144\\text{ cm}^2$. A téglalap hosszabbik oldala $18\\text{ cm}$. Mennyivel nagyobb a téglalap kerülete a négyzet kerületénél?`,
      options: ['$2\\text{ cm}$-rel', '$4\\text{ cm}$-rel', '$6\\text{ cm}$-rel', '$8\\text{ cm}$-rel'],
      correctAnswer: 1,
      explanation: `A négyzet oldala $12\\text{ cm}$, kerülete $4 \\cdot 12 = 48\\text{ cm}$. A téglalap másik oldala $144 : 18 = 8\\text{ cm}$, kerülete $2 \\cdot (18 + 8) = 52\\text{ cm}$. Különbség: $52 - 48 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'krt8-m-10',
      question: `Egy $16\\text{ m} \\times 10\\text{ m}$-es udvar közepén egy $6\\text{ m} \\times 4\\text{ m}$-es szökőkút van, a fennmaradó részt gyepesítik. Hány zsák fűmag kell, ha $1$ zsák $17\\text{ m}^2$-re elég?`,
      options: ['$6$ zsák', '$7$ zsák', '$8$ zsák', '$9$ zsák'],
      correctAnswer: 2,
      explanation: `A gyepesítendő terület $16 \\cdot 10 - 6 \\cdot 4 = 160 - 24 = 136\\text{ m}^2$. Szükséges zsákok: $136 : 17 = \\mathbf{8}$ zsák.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  hard: [
    {
      id: 'krt8-h-1',
      question: `Négy egybevágó téglalapból egy nagy négyzetet raktunk ki az alábbi ábra szerint. Egy kis téglalap kerülete $34\\text{ cm}$, a középső kis négyzet területe $49\\text{ cm}^2$. Mennyi a nagy négyzet területe?`,
      options: ['$196\\text{ cm}^2$', '$225\\text{ cm}^2$', '$256\\text{ cm}^2$', '$289\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation: `A kis téglalap kerülete $2(a+b) = 34 \\implies a + b = 17\\text{ cm}$. A nagy négyzet oldala pontosan $a + b = 17\\text{ cm}$, így területe $17^2 = \\mathbf{289\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kirakós négyzet',
      figure: (
        <PackedRectanglesFigure
          mode="packed-square"
          labelA="T = 49 cm²"
          labelB="b"
          outerLabel="?"
          title="Mekkora a nagy négyzet területe?"
          footer="A 4 téglalap egybevágó, a belső lyuk négyzet alakú."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt8-h-2',
      question: `Egy téglalap egyik oldalát $40\\%$-kal megnöveltük, a másikat $25\\%$-kal csökkentettük. Hány százalékkal változott a területe?`,
      options: ['$5\\%$-kal nőtt', '$15\\%$-kal nőtt', '$5\\%$-kal csökkent', '$10\\%$-kal nőtt'],
      correctAnswer: 0,
      explanation: `Az új terület szorzója $1{,}4 \\cdot 0{,}75 = 1{,}05$, tehát a terület **$5\\%$-kal nőtt**.`,
      questionTypeBadge: 'Százalékos változás',
    },
    {
      id: 'krt8-h-3',
      question: `Egy $24\\text{ cm} \\times 18\\text{ cm}$-es téglalap sarkából kivágunk egy kisebb téglalapot úgy, hogy a megmaradt L-alakzat kerülete ugyanannyi marad, a területe viszont a felére csökken. Hány négyzetcentiméter a megmaradt L-alakzat területe?`,
      options: ['$108\\text{ cm}^2$', '$180\\text{ cm}^2$', '$216\\text{ cm}^2$', '$324\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az eredeti téglalap területe $24 \\cdot 18 = 432\\text{ cm}^2$, ennek a fele $\\mathbf{216\\text{ cm}^2}$ (például egy $18\\text{ cm} \\times 12\\text{ cm}$-es sarok kivágásával).`,
      questionTypeBadge: 'Darabolás',
    },
    {
      id: 'krt8-h-4',
      question: `Öt egybevágó téglalapból egy $30\\text{ cm} \\times 20\\text{ cm}$-es nagy téglalapot tudunk kirakni maradék nélkül. Mennyi egy kis téglalap **területe**?`,
      options: ['$60\\text{ cm}^2$', '$100\\text{ cm}^2$', '$120\\text{ cm}^2$', '$150\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A nagy téglalap területe $30 \\cdot 20 = 600\\text{ cm}^2$, amelyet $5$ egybevágó téglalap pontosan lefed, így egy kis téglalap területe $600 : 5 = \\mathbf{120\\text{ cm}^2}$.`,
      questionTypeBadge: 'Területmegosztás',
    },
    {
      id: 'krt8-h-5',
      question: `Egy négyzet oldalát $4\\text{ cm}$-rel megnövelve a területe $72\\text{ cm}^2$-rel nőtt. Mennyi volt az eredeti négyzet **kerülete**?`,
      options: ['$24\\text{ cm}$', '$28\\text{ cm}$', '$32\\text{ cm}$', '$36\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az új terület $(a+4)^2 = a^2 + 8a + 16$. A növekmény $8a + 16 = 72 \\implies 8a = 56 \\implies a = 7\\text{ cm}$. Az eredeti kerület $4 \\cdot 7 = \\mathbf{28\\text{ cm}}$.`,
      questionTypeBadge: 'Algebrai feladat',
    },
    {
      id: 'krt8-h-6',
      question: `Egy téglalap területe $60\\text{ cm}^2$. Ha az egyik oldalát $3\\text{ cm}$-rel megnöveljük, a másikat pedig változatlanul hagyjuk, a terület $75\\text{ cm}^2$-re nő. Mennyi az eredeti téglalap **kerülete**?`,
      options: ['$28\\text{ cm}$', '$32\\text{ cm}$', '$34\\text{ cm}$', '$38\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A többletterület $75 - 60 = 15\\text{ cm}^2$, amely a $3\\text{ cm}$-es növelésből származik ($3 \\cdot b = 15 \\implies b = 5\\text{ cm}$). Az eredeti másik oldal $60 : 5 = 12\\text{ cm}$, a kerület $2 \\cdot (12 + 5) = \\mathbf{34\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalváltoztatás',
    },
    {
      id: 'krt8-h-7',
      question: `Egy négyzet alakú parkot körben egyenletes szélességű sétány vesz körül. A belső füves négyzet oldala $12\\text{ m}$, a sétány területe pedig $112\\text{ m}^2$. Hány méter széles a sétány?`,
      options: ['$1\\text{ m}$', '$2\\text{ m}$', '$3\\text{ m}$', '$4\\text{ m}$'],
      correctAnswer: 1,
      explanation: `A külső négyzet területe $12^2 + 112 = 144 + 112 = 256\\text{ m}^2 = 16^2\\text{ m}^2$, tehát a külső oldal $16\\text{ m}$. Mivel a sétány mindkét végen növeli az oldalt, szélessége $\\frac{16 - 12}{2} = \\mathbf{2\\text{ m}}$.`,
      questionTypeBadge: 'Kerti sétány',
    },
    {
      id: 'krt8-h-8',
      question: `Az alábbi $4$ egybevágó téglalapból álló nagy téglalap kerülete $70\\text{ cm}$. Mennyi egy kis téglalap **kerülete**?`,
      options: ['$32\\text{ cm}$', '$36\\text{ cm}$', '$40\\text{ cm}$', '$44\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az ábra szerint $a = 3b$. A nagy téglalap oldalai $a = 3b$ és $a + b = 4b$, így kerülete $2 \\cdot (3b + 4b) = 14b = 70\\text{ cm} \\implies b = 5\\text{ cm}$, $a = 15\\text{ cm}$. Egy kis téglalap kerülete $2 \\cdot (15 + 5) = \\mathbf{40\\text{ cm}}$.`,
      questionTypeBadge: 'Kirakós téglalapok',
      figure: (
        <PackedRectanglesFigure
          mode="packed-4-rect"
          labelA="b"
          labelB="b"
          outerLabel="?"
          title="A nagy téglalap kerülete 70 cm"
          footer="A 4 téglalap egybevágó."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt8-h-9',
      question: `Egy szimmetrikus kereszt alakzatot $5$ darab egybevágó négyzetből állítunk össze (egy középső négyzet $4$ oldalához csatlakozik egy-egy ugyanolyan négyzet). Ha a kereszt kerülete $60\\text{ cm}$, mennyi a **területe**?`,
      options: ['$100\\text{ cm}^2$', '$125\\text{ cm}^2$', '$150\\text{ cm}^2$', '$180\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A kereszt külső határán mind a $4$ kiálló négyzetnek $3$-szor $a$ oldala van kint, a középsőnek pedig $0$, így $K = 12a = 60\\text{ cm} \\implies a = 5\\text{ cm}$. A terület $5 \\cdot 5^2 = \\mathbf{125\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kereszt alakzat',
    },
    {
      id: 'krt8-h-10',
      question: `Egy $12\\text{ cm}$ oldalú négyzet területét egy ugyanolyan kerületű téglalap területével hasonlítjuk össze, amelynek egyik oldala $50\\%$-kal hosszabb, mint a négyzet oldala. Hány százalékkal kisebb a téglalap területe a négyzeténél?`,
      options: ['$15\\%$-kal', '$20\\%$-kal', '$25\\%$-kal', '$30\\%$-kal'],
      correctAnswer: 2,
      explanation: `A négyzet oldala $12\\text{ cm}$, területe $144\\text{ cm}^2$. A téglalap hosszabbik oldala $1{,}5 \\cdot 12 = 18\\text{ cm}$, rövidebbik (ugyanolyan $24\\text{ cm}$-es félkerület mellett) $24 - 18 = 6\\text{ cm}$, területe $18 \\cdot 6 = 108\\text{ cm}^2$. A csökkenés $144 - 108 = 36\\text{ cm}^2$, ami $\\frac{36}{144} = \\frac{1}{4} = \\mathbf{25\\%}$.`,
      questionTypeBadge: 'Százalékos összehasonlítás',
    },
  ],
  cheatSheets: [
    {
      title: 'Lépcsős és bemélyedéses kerületek',
      items: [
        '**Lépcsős sarokkivágás:** a vízszintes és függőleges szakaszok kivetítve kiadják a befoglaló téglalap oldalait $\\implies K = 2(a + b)$ (változatlan!).',
        '**U-bemélyedés:** a két merőleges oldalfal új határszakasz $\\implies K = 2(a + b) + 2d$.',
      ],
    },
    {
      title: 'Oldalváltozás és skálázás',
      items: [
        `Minden oldal $k$-szorosa $\\implies K' = k \\cdot K$, $T' = k^2 \\cdot T$.`,
        'Százalékos módosításnál szorozz: pl. $+20\\%$ és $-20\\%$ $\\implies 1{,}2 \\cdot 0{,}8 = 0{,}96$ ($-4\\%$).',
      ],
    },
    {
      title: 'Egybevágó téglalapok kirakása',
      items: [
        'Keress azonos teljes oldalhosszakat (pl. $a = 3b$), vagy használj kerületet ($a + b = K / 2$).',
        '$4$ egybevágó $a \\times b$ téglalapból kirakott nagy négyzet külső oldala $a + b$, a belső lyuké $a - b$.',
      ],
    },
  ],
};
