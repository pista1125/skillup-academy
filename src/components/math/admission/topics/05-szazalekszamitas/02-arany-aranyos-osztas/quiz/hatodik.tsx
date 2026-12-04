import type { PracticeQuizSet } from '../../../../types';
import { MixtureBeakerDiagram, RatioPartsBar, RatioSimplifyCard } from '../figures';

/**
 * 5.2 Arány, arányos osztás – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Arány jelentése és sorrendje, egyszerűsítés, mértékegységek egyeztetése, arányos osztás (összeg, egy rész, különbség), egyszerű keverékek.
 */
export const aranyQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'arany6-e-1',
      question: `Egy szakkörön $6$ fiú és $10$ lány vesz részt. Mennyi a fiúk és a lányok számának aránya a legegyszerűbb alakban?`,
      options: ['$5 : 3$', '$6 : 16$', '$3 : 5$', '$2 : 3$'],
      correctAnswer: 2,
      explanation: `A fiúk és lányok aránya $6 : 10$. Mindkét számot $2$-vel osztva kapjuk: $\\mathbf{3 : 5}$. (A sorrend számít: a fiúk állnak elöl!)`,
      questionTypeBadge: 'Arány egyszerűsítése',
    },
    {
      id: 'arany6-e-2',
      question: `Egy dobozban $4$ piros és $8$ kék golyó van. Mennyi a **piros golyók** és az **összes golyó** számának aránya legegyszerűbb alakban?`,
      options: ['$1 : 3$', '$1 : 2$', '$2 : 3$', '$3 : 1$'],
      correctAnswer: 0,
      explanation: `Összesen $4 + 8 = 12$ golyó van a dobozban. A piros és az összes golyó aránya $4 : 12$, ami $4$-gyel osztva $\\mathbf{1 : 3}$.`,
      questionTypeBadge: 'Rész–egész arány',
    },
    {
      id: 'arany6-e-3',
      question: `Egyszerűsítsd a lehető legkisebb egész számokra a $18 : 24$ arányt!`,
      options: ['$9 : 12$', '$3 : 4$', '$2 : 3$', '$4 : 3$'],
      correctAnswer: 1,
      explanation: `A $18$ és a $24$ legnagyobb közös osztója a $6$. Mindkét tagot $6$-tal osztva: $18 : 24 = \\mathbf{3 : 4}$.`,
      questionTypeBadge: 'Arány egyszerűsítése',
    },
    {
      id: 'arany6-e-4',
      question: `Mennyi a $25\\text{ cm} : 1\\text{ m}$ arány legegyszerűbb alakja?`,
      options: ['$25 : 1$', '$1 : 25$', '$1 : 5$', '$1 : 4$'],
      correctAnswer: 3,
      explanation: `Először váltsuk át azonos mértékegységbe: $1\\text{ m} = 100\\text{ cm}$. Így $25 : 100 \\xrightarrow{:25} \\mathbf{1 : 4}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
    },
    {
      id: 'arany6-e-5',
      question: `Két testvér $2 : 3$ arányban oszt el egymás között $3500\\text{ Ft}$-ot. Hány forintot kap az, aki a kisebbik részt kapja?`,
      options: ['$700\\text{ Ft}$', '$1400\\text{ Ft}$', '$2100\\text{ Ft}$', '$1750\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `Összesen $2 + 3 = 5\\text{ rész}$ van. $1\\text{ rész} = 3500 : 5 = 700\\text{ Ft}$. A kisebbik rész ($2\\text{ rész}$) értéke $2 \\cdot 700 = \\mathbf{1400\\text{ Ft}}$.`,
      questionTypeBadge: 'Arányos osztás',
    },
    {
      id: 'arany6-e-6',
      question: `Nézd meg a szalagdiagramot! Ha összesen $2500\\text{ Ft}$-ot osztunk el $2 : 3$ arányban, mennyi egyetlen egységrész értéke?`,
      options: ['$250\\text{ Ft}$', '$400\\text{ Ft}$', '$500\\text{ Ft}$', '$1000\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A szalagon $2 + 3 = 5$ egyforma doboz (rész) látható. Így $1\\text{ rész} = 2500 : 5 = \\mathbf{500\\text{ Ft}}$.`,
      questionTypeBadge: 'Egységrész-diagram',
      figure: (
        <RatioPartsBar
          parts={[2, 3]}
          labels={['2 rész', '3 rész']}
          totalLabel="2500 Ft"
          partValueLabel="1 rész = ?"
          hideUnknown={false}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'arany6-e-7',
      question: `Mennyi a $15\\text{ perc} : 1\\text{ óra}$ arány legegyszerűbb alakja?`,
      options: ['$1 : 4$', '$15 : 1$', '$1 : 3$', '$1 : 6$'],
      correctAnswer: 0,
      explanation: `Mivel $1\\text{ óra} = 60\\text{ perc}$, az arány $15 : 60$. Mindkettőt $15$-tel elosztva: $\\mathbf{1 : 4}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
    },
    {
      id: 'arany6-e-8',
      question: `A szörpöt és a vizet $1 : 5$ arányban keverjük össze. Hány dl vizet kell önteni $2\\text{ dl}$ szörphöz?`,
      options: ['$5\\text{ dl}$', '$7\\text{ dl}$', '$12\\text{ dl}$', '$10\\text{ dl}$'],
      correctAnswer: 3,
      explanation: `A szörp $1\\text{ rész}$, ami most $2\\text{ dl}$. A víz $5\\text{ rész}$, tehát $5 \\cdot 2 = \\mathbf{10\\text{ dl}}$ víz szükséges.`,
      questionTypeBadge: 'Keverék aránya',
    },
    {
      id: 'arany6-e-9',
      question: `Melyik arány egyenlő a $36 : 48$ aránnyal legegyszerűbb alakban?`,
      options: ['$6 : 8$', '$3 : 4$', '$4 : 3$', '$9 : 16$'],
      correctAnswer: 1,
      explanation: `Mindkét tagot elosztjuk a legnagyobb közös osztójukkal, $12$-vel: $36 : 12 = 3$ és $48 : 12 = 4$, tehát $\\mathbf{3 : 4}$.`,
      questionTypeBadge: 'Arány egyszerűsítése',
    },
    {
      id: 'arany6-e-10',
      question: `Anna és Béla $4 : 5$ arányban osztanak szét $4500\\text{ Ft}$-ot. Hány forintot kap Béla?`,
      options: ['$500\\text{ Ft}$', '$2000\\text{ Ft}$', '$2500\\text{ Ft}$', '$3000\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `Összesen $4 + 5 = 9\\text{ rész}$ van. $1\\text{ rész} = 4500 : 9 = 500\\text{ Ft}$. Bélának $5\\text{ rész}$ jut: $5 \\cdot 500 = \\mathbf{2500\\text{ Ft}}$.`,
      questionTypeBadge: 'Arányos osztás',
    },
  ],
  medium: [
    {
      id: 'arany6-m-1',
      question: `Kövesd az ábra lépéseit! Mennyi a $30\\text{ dkg} : 1{,}5\\text{ kg}$ arány legegyszerűbb alakja?`,
      options: ['$1 : 5$', '$1 : 50$', '$20 : 1$', '$3 : 15$'],
      correctAnswer: 0,
      explanation: `Mivel $1\\text{ kg} = 100\\text{ dkg}$, ezért $1{,}5\\text{ kg} = 150\\text{ dkg}$. Így $30 : 150 \\xrightarrow{:30} \\mathbf{1 : 5}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
      figure: (
        <RatioSimplifyCard
          title="Mértékegységek egyeztetése és egyszerűsítés"
          steps={[
            { ratioText: '30 dkg : 1,5 kg', badge: 'eltérő mértékegység' },
            { ratioText: '30 dkg : 150 dkg', opText: '1 kg = 100 dkg', badge: 'azonos egység' },
            { ratioText: '? : ?', opText: 'osztás 30-cal', badge: 'legegyszerűbb alak' },
          ]}
          hideUnknown
          maxWidth={390}
        />
      ),
    },
    {
      id: 'arany6-m-2',
      question: `Pisti és Dani zsebpénzének aránya $3 : 7$. Daninak $2400\\text{ Ft}$-tal több pénze van, mint Pistinek. Hány forintja van Pistinek?`,
      options: ['$600\\text{ Ft}$', '$1200\\text{ Ft}$', '$1800\\text{ Ft}$', '$4200\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A különbség $7 - 3 = 4\\text{ rész}$, ami $2400\\text{ Ft}$-nak felel meg. Tehát $1\\text{ rész} = 2400 : 4 = 600\\text{ Ft}$, Pistinek pedig $3 \\cdot 600 = \\mathbf{1800\\text{ Ft}}$ van.`,
      questionTypeBadge: 'Különbségből osztás',
    },
    {
      id: 'arany6-m-3',
      question: `Egy pohárba kakaószirupot és tejet öntünk $1 : 4$ arányban, így összesen $10\\text{ dl}$ kakaós italt kapunk. Hány dl tej van az italban?`,
      options: ['$2\\text{ dl}$', '$4\\text{ dl}$', '$6\\text{ dl}$', '$8\\text{ dl}$'],
      correctAnswer: 3,
      explanation: `Összesen $1 + 4 = 5\\text{ rész} = 10\\text{ dl}$, tehát $1\\text{ rész} = 2\\text{ dl}$. A tej $4\\text{ rész}$: $4 \\cdot 2 = \\mathbf{8\\text{ dl}}$.`,
      questionTypeBadge: 'Keverék diagrammal',
      figure: (
        <MixtureBeakerDiagram
          title="10 dl kakaós ital 1 : 4 arányban"
          components={[
            { label: 'Kakaó', amountLabel: '? dl', parts: 1, color: 'purple' },
            { label: 'Tej', amountLabel: '? dl', parts: 4, color: 'emerald' },
          ]}
          totalLabel="10 dl (5 rész)"
          ratioLabel="1 : 4"
          hideUnknown
          maxWidth={390}
        />
      ),
    },
    {
      id: 'arany6-m-4',
      question: `Mennyi a $45\\text{ perc} : 2\\text{ óra}$ arány legegyszerűbb alakja?`,
      options: ['$3 : 4$', '$3 : 8$', '$9 : 4$', '$45 : 2$'],
      correctAnswer: 1,
      explanation: `Váltsuk át $2\\text{ óra} = 120\\text{ perc}$-re! Így $45 : 120 \\xrightarrow{:15} \\mathbf{3 : 8}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
    },
    {
      id: 'arany6-m-5',
      question: `Egy társasjáték dobozában a fehér és a fekete bábuk aránya $5 : 4$. Ha $20$ fehér bábu van a dobozban, hány bábu van **összesen**?`,
      options: ['$16$', '$29$', '$36$', '$45$'],
      correctAnswer: 2,
      explanation: `A $20$ fehér bábu $5\\text{ résznek}$ felel meg, így $1\\text{ rész} = 20 : 5 = 4$ bábu. Összesen $5 + 4 = 9\\text{ rész}$ van: $9 \\cdot 4 = \\mathbf{36}$ bábu.`,
      questionTypeBadge: 'Egy részből az egész',
    },
    {
      id: 'arany6-m-6',
      question: `Sárga és kék festékből $2 : 5$ arányban keverünk ki $35\\text{ dl}$ zöld festéket. Hány dl-rel van több **kék** festék a keverékben, mint **sárga**?`,
      options: ['$15\\text{ dl}$', '$10\\text{ dl}$', '$25\\text{ dl}$', '$20\\text{ dl}$'],
      correctAnswer: 0,
      explanation: `Összesen $2 + 5 = 7\\text{ rész} = 35\\text{ dl}$, tehát $1\\text{ rész} = 5\\text{ dl}$. A két szín különbsége $5 - 2 = 3\\text{ rész}$, azaz $3 \\cdot 5 = \\mathbf{15\\text{ dl}}$.`,
      questionTypeBadge: 'Keverék és különbség',
    },
    {
      id: 'arany6-m-7',
      question: `Mennyi a $800\\text{ g} : 2{,}4\\text{ kg}$ arány legegyszerűbb egész számokkal felírt alakja?`,
      options: ['$1 : 2$', '$1 : 3$', '$2 : 3$', '$1 : 4$'],
      correctAnswer: 1,
      explanation: `Mivel $2{,}4\\text{ kg} = 2400\\text{ g}$, az arány $800 : 2400$. Mindkettőt $800$-zal osztva: $\\mathbf{1 : 3}$.`,
      questionTypeBadge: 'Mértékegység egyeztetése',
    },
    {
      id: 'arany6-m-8',
      question: `Egy $36$ fős osztályban a fiúk és a lányok létszámának aránya $4 : 5$. Hány lány jár ebbe az osztályba?`,
      options: ['$12$', '$16$', '$18$', '$20$'],
      correctAnswer: 3,
      explanation: `Összesen $4 + 5 = 9\\text{ rész} = 36$ fő, tehát $1\\text{ rész} = 4$ fő. A lányok száma $5 \\cdot 4 = \\mathbf{20}$ fő.`,
      questionTypeBadge: 'Arányos osztás',
    },
    {
      id: 'arany6-m-9',
      question: `Az ábra két szakaszt hasonlít össze $2 : 5$ arányban. Ha a különbségük $18\\text{ cm}$, milyen hosszú a **hosszabbik** szakasz?`,
      options: ['$12\\text{ cm}$', '$24\\text{ cm}$', '$30\\text{ cm}$', '$42\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A két szakasz különbsége $5 - 2 = 3\\text{ rész} = 18\\text{ cm}$, így $1\\text{ rész} = 6\\text{ cm}$. A hosszabbik szakasz ($5\\text{ rész}$) hossza $5 \\cdot 6 = \\mathbf{30\\text{ cm}}$.`,
      questionTypeBadge: 'Különbségből osztás',
      figure: (
        <RatioPartsBar
          parts={[2, 5]}
          labels={['Rövidebb (2 rész)', 'Hosszabb (5 rész)']}
          diffLabel="18 cm"
          partValueLabel="1 rész = ?"
          hideUnknown={false}
          maxWidth={400}
        />
      ),
    },
    {
      id: 'arany6-m-10',
      question: `Egy kancsóban $1{,}2\\text{ liter}$ málnaszörpöt és $3{,}6\\text{ liter}$ vizet keverünk össze. Mennyi a **szörp** és a **teljes elkészült ital** aránya legegyszerűbb alakban?`,
      options: ['$1 : 4$', '$1 : 3$', '$3 : 4$', '$1 : 2$'],
      correctAnswer: 0,
      explanation: `A teljes ital mennyisége $1{,}2 + 3{,}6 = 4{,}8\\text{ liter}$. Így $\\text{szörp} : \\text{teljes ital} = 1{,}2 : 4{,}8 = 12 : 48 = \\mathbf{1 : 4}$.`,
      questionTypeBadge: 'Rész–egész keveréknél',
    },
  ],
  hard: [
    {
      id: 'arany6-h-1',
      question: `Két dobozban összesen $56$ színes ceruza van $3 : 5$ arányban. Hány ceruzát kell áttenni a nagyobbik dobozból a kisebbikbe, hogy mindkét dobozban ugyanannyi legyen?`,
      options: ['$5$', '$7$', '$14$', '$21$'],
      correctAnswer: 1,
      explanation: `Összesen $3 + 5 = 8\\text{ rész} = 56$, így $1\\text{ rész} = 7$ ceruza. Eredetileg $21$ és $35$ ceruza van. Egyenlőhöz mindkettőben $56 : 2 = 28$ kell legyen, tehát $35 - 28 = \\mathbf{7}$ ceruzát kell áttenni.`,
      questionTypeBadge: 'Áthelyezés és egyensúly',
    },
    {
      id: 'arany6-h-2',
      question: `Egy téglalap hosszabbik és rövidebbik oldalának aránya $5 : 2$. A hosszabbik oldal $18\\text{ cm}$-rel hosszabb a rövidebbiknél. Mekkora a téglalap kerülete?`,
      options: ['$42\\text{ cm}$', '$60\\text{ cm}$', '$72\\text{ cm}$', '$84\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A két oldal különbsége $5 - 2 = 3\\text{ rész} = 18\\text{ cm}$, tehát $1\\text{ rész} = 6\\text{ cm}$. Az oldalak $5 \\cdot 6 = 30\\text{ cm}$ és $2 \\cdot 6 = 12\\text{ cm}$. A kerület: $2 \\cdot (30 + 12) = \\mathbf{84\\text{ cm}}$.`,
      questionTypeBadge: 'Geometriai szöveges',
    },
    {
      id: 'arany6-h-3',
      question: `Két barát $2 : 7$ arányban osztott szét egy pénzösszeget. A nagyobbik rész $3500\\text{ Ft}$-tal több, mint a kisebbik rész. Hány forint volt a **teljes elosztott összeg**?`,
      options: ['$4500\\text{ Ft}$', '$4900\\text{ Ft}$', '$6300\\text{ Ft}$', '$7000\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A különbség $7 - 2 = 5\\text{ rész} = 3500\\text{ Ft}$, ezért $1\\text{ rész} = 700\\text{ Ft}$. A teljes összeg $2 + 7 = 9\\text{ rész}$, vagyis $9 \\cdot 700 = \\mathbf{6300\\text{ Ft}}$.`,
      questionTypeBadge: 'Különbségből az egész',
    },
    {
      id: 'arany6-h-4',
      question: `Egy $15\\text{ dl}$-es kancsóban szörp és víz $1 : 4$ arányú keveréke van. Ha még $3\\text{ dl}$ vizet öntünk hozzá, mi lesz a szörp és a víz új aránya?`,
      options: ['$1 : 5$', '$1 : 6$', '$3 : 14$', '$2 : 9$'],
      correctAnswer: 0,
      explanation: `Eredetileg $1 + 4 = 5\\text{ rész} = 15\\text{ dl} \\implies 1\\text{ rész} = 3\\text{ dl}$, tehát $3\\text{ dl}$ szörp és $12\\text{ dl}$ víz volt. Új víz: $12 + 3 = 15\\text{ dl}$. Új arány: $3 : 15 = \\mathbf{1 : 5}$.`,
      questionTypeBadge: 'Keverék hígítása',
    },
    {
      id: 'arany6-h-5',
      question: `Zsófi és Marci dióinak aránya $3 : 7$. Miután Marci adott Zsófinak $10$ diót, mindkettejüknek pontosan ugyanannyi diója lett. Hány diójuk volt **összesen**?`,
      options: ['$40$', '$50$', '$60$', '$70$'],
      correctAnswer: 1,
      explanation: `A különbségük $7 - 3 = 4\\text{ rész}$ volt. Hogy egyenlő legyen ($5$ és $5$ rész), Marcinak ennek a felét, $2\\text{ részt}$ kellett átadnia. Tehát $2\\text{ rész} = 10 \\implies 1\\text{ rész} = 5$. Összesen $3 + 7 = 10\\text{ rész} = \\mathbf{50}$ dió.`,
      questionTypeBadge: 'Kiegyenlítés visszafele',
    },
    {
      id: 'arany6-h-6',
      question: `Egy kétnapos túrán az 1. és a 2. napon megtett utak aránya $3 : 4$ (lásd az ábrát). Ha a két nap átlagosan $28\\text{ km}$-t gyalogoltak, hány km-t tettek meg az **1. napon**?`,
      options: ['$12\\text{ km}$', '$16\\text{ km}$', '$24\\text{ km}$', '$32\\text{ km}$'],
      correctAnswer: 2,
      explanation: `A két nap átlaga $28\\text{ km}$, tehát a két nap alatt összesen $2 \\cdot 28 = 56\\text{ km}$-t tettek meg. Ez $3 + 4 = 7\\text{ rész}$, tehát $1\\text{ rész} = 8\\text{ km}$. Az 1. napon $3 \\cdot 8 = \\mathbf{24\\text{ km}}$-t gyalogoltak.`,
      questionTypeBadge: 'Átlag és arány',
      figure: (
        <RatioPartsBar
          parts={[3, 4]}
          labels={['1. nap (3 rész)', '2. nap (4 rész)']}
          totalLabel="?"
          partValueLabel="1 rész = ?"
          hideUnknown
          maxWidth={390}
        />
      ),
    },
    {
      id: 'arany6-h-7',
      question: `Egy kosárban $45$ alma és körte van $4 : 5$ arányban. Miután megesznek $5$ almát és $5$ körtét, mi lesz a megmaradt **alma és körte** aránya legegyszerűbb alakban?`,
      options: ['$3 : 4$', '$4 : 5$', '$2 : 3$', '$5 : 6$'],
      correctAnswer: 0,
      explanation: `Eredetileg $9\\text{ rész} = 45 \\implies 1\\text{ rész} = 5$, így $20$ alma és $25$ körte volt. $5$–$5$ megevése után $15$ alma és $20$ körte maradt, az arányuk $15 : 20 \\xrightarrow{:5} \\mathbf{3 : 4}$.`,
      questionTypeBadge: 'Változó mennyiségek',
    },
    {
      id: 'arany6-h-8',
      question: `Egy kerékpáros $20\\text{ perc}$ alatt $6\\text{ km}$-t tesz meg, egy futó pedig $1\\text{ óra}$ alatt $12\\text{ km}$-t. Mi a kerékpáros és a futó $1\\text{ óra}$ alatt megtett útjainak aránya legegyszerűbb alakban?`,
      options: ['$1 : 2$', '$2 : 3$', '$2 : 1$', '$3 : 2$'],
      correctAnswer: 3,
      explanation: `A kerékpáros $1\\text{ óra}$ ($3 \\cdot 20\\text{ perc}$) alatt $3 \\cdot 6 = 18\\text{ km}$-t tesz meg. A futó $12\\text{ km}$-t. Az arányuk $18 : 12 \\xrightarrow{:6} \\mathbf{3 : 2}$.`,
      questionTypeBadge: 'Időegyeztetéses arány',
    },
    {
      id: 'arany6-h-9',
      question: `Egy fonalat $2 : 3$ arányban két darabra vágunk, a hosszabb darab $45\\text{ cm}$. Ha ezután a rövidebb darabból levágunk $6\\text{ cm}$-t, mi lesz a rövidített darab és a hosszabb darab új aránya?`,
      options: ['$2 : 5$', '$8 : 15$', '$4 : 9$', '$5 : 9$'],
      correctAnswer: 1,
      explanation: `A hosszabb darab $3\\text{ rész} = 45\\text{ cm} \\implies 1\\text{ rész} = 15\\text{ cm}$, így a rövidebb $2 \\cdot 15 = 30\\text{ cm}$ volt. Levágás után $30 - 6 = 24\\text{ cm}$. Az új arány $24 : 45 \\xrightarrow{:3} \\mathbf{8 : 15}$.`,
      questionTypeBadge: 'Többlépéses arány',
    },
    {
      id: 'arany6-h-10',
      question: `Egy festő sárga és kék festéket kever $2 : 3$ arányban. Ha kék festékből $1{,}5\\text{ literrel}$ többet használ, mint sárgából, hány liter festéket kevert össze **összesen**?`,
      options: ['$4{,}5\\text{ liter}$', '$6\\text{ liter}$', '$7{,}5\\text{ liter}$', '$9\\text{ liter}$'],
      correctAnswer: 2,
      explanation: `A különbség $3 - 2 = 1\\text{ rész} = 1{,}5\\text{ liter}$. Összesen $2 + 3 = 5\\text{ rész}$ festék van, ami $5 \\cdot 1{,}5 = \\mathbf{7{,}5\\text{ liter}}$.`,
      questionTypeBadge: 'Keverék diagrammal',
      figure: (
        <MixtureBeakerDiagram
          title="Sárga és kék festék 2 : 3 arányban"
          components={[
            { label: 'Sárga', amountLabel: '? l', parts: 2, color: 'amber' },
            { label: 'Kék', amountLabel: '? l', parts: 3, color: 'indigo' },
          ]}
          totalLabel="? l (különbség: 1,5 l)"
          ratioLabel="2 : 3"
          hideUnknown
          maxWidth={390}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Arány felírása és sorrendje',
      items: [
        'Az a : b arány sorrendje szigorúan kötött (fiúk : lányok ≠ lányok : fiúk).',
        'Rész–egész aránynál a második tag az összes rész (a + b)!',
        'Egyszerűsítés: mindkét tagot oszd el a közös osztóval (LNKO).',
      ],
    },
    {
      title: 'Mértékegységek egyeztetése',
      items: [
        'Eltérő mértékegységeket TILOS közvetlenül egyszerűsíteni!',
        'Előbb válts azonos egységre: 1 m = 100 cm, 1 kg = 100 dkg = 1000 g, 1 óra = 60 perc.',
        'Példa: 25 cm : 1 m = 25 cm : 100 cm = 1 : 4.',
      ],
    },
    {
      title: 'Egységrész-módszer 3 esete',
      items: [
        'Összeg adott (S): 1 rész = S : (a + b).',
        'Egyik rész adott (A): 1 rész = A : a.',
        'Különbség adott (D): 1 rész = D : (b − a) — vigyázz, itt a különbséggel osztunk!',
      ],
    },
    {
      title: 'Keverékek és ellenőrzés',
      items: [
        'Szörp–víz keveréknél figyeld, hogy egy összetevőt vagy a teljes italt adták-e meg.',
        'Víz hozzáadásakor csak a víz és a teljes keverék nő, a szörp mennyisége változatlan!',
        'Mindig ellenőrizd a végeredményt: visszakapjuk-e az eredeti arányt és összeget/különbséget?',
      ],
    },
  ],
};
