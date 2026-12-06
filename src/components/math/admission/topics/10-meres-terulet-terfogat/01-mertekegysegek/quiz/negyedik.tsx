import type { PracticeQuizSet } from '../../../../types';
import {
  BalanceScaleMassFigure,
  MixedUnitSplitFigure,
  RulerAndMeasuringCupFigure,
  UnitLadderFigure,
} from '../figures';

/**
 * 10.1 Hosszúság, tömeg, űrtartalom – 4. osztályos kvíz ('8-osztaly').
 */
export const mertekegysegekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'mert4-e-1',
      question: `Hány centiméter $1$ méter?`,
      options: ['$10\\text{ cm}$', '$100\\text{ cm}$', '$1000\\text{ cm}$', '$50\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ m} = 10\\text{ dm} = \\mathbf{100\\text{ cm}}$.`,
      questionTypeBadge: 'Alapváltás',
    },
    {
      id: 'mert4-e-2',
      question: `Hány dekagramm $1$ kilogramm?`,
      options: ['$10\\text{ dkg}$', '$50\\text{ dkg}$', '$100\\text{ dkg}$', '$1000\\text{ dkg}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ kg} = \\mathbf{100\\text{ dkg}} = 1000\\text{ g}$. Vigyázz, a $\\text{kg}$ és a $\\text{dkg}$ között $100$ a váltószám!`,
      questionTypeBadge: 'Tömegváltás',
      figure: (
        <UnitLadderFigure
          kind="mass"
          gradeLevel="4"
          hideFactorIndex={0}
          title="Mekkora a váltószám a kg és a dkg között?"
          footer="1 kg = 1000 g és 1 dkg = 10 g."
          maxWidth={420}
        />
      ),
    },
    {
      id: 'mert4-e-3',
      question: `Melyik mértékegység illik legjobban egy **ceruza hosszához**?`,
      options: ['$15\\text{ mm}$', '$15\\text{ cm}$', '$15\\text{ dm}$', '$15\\text{ m}$'],
      correctAnswer: 1,
      explanation: `Egy átlagos ceruza nagyjából egy arasznyi, vagyis körülbelül **$15\\text{ cm}$** hosszú.`,
      questionTypeBadge: 'Becslés',
    },
    {
      id: 'mert4-e-4',
      question: `Hány milliméter $6\\text{ cm}$?`,
      options: ['$60\\text{ mm}$', '$600\\text{ mm}$', '$6000\\text{ mm}$', '$16\\text{ mm}$'],
      correctAnswer: 0,
      explanation: `Mivel $1\\text{ cm} = 10\\text{ mm}$, ezért $6\\text{ cm} = 6 \\cdot 10 = \\mathbf{60\\text{ mm}}$.`,
      questionTypeBadge: 'Hosszúságváltás',
    },
    {
      id: 'mert4-e-5',
      question: `Hány deciliter $3$ liter tej?`,
      options: ['$30\\text{ dl}$', '$300\\text{ dl}$', '$3000\\text{ dl}$', '$13\\text{ dl}$'],
      correctAnswer: 0,
      explanation: `Mivel $1\\text{ l} = 10\\text{ dl}$, ezért $3\\text{ l} = 3 \\cdot 10 = \\mathbf{30\\text{ dl}}$.`,
      questionTypeBadge: 'Űrtartalom-váltás',
    },
    {
      id: 'mert4-e-6',
      question: `Melyik mértékegység illik egy **személyautó tömegéhez**?`,
      options: ['$1200\\text{ g}$', '$1200\\text{ dkg}$', '$1200\\text{ kg}$', '$120\\text{ kg}$'],
      correctAnswer: 2,
      explanation: `Egy személyautó sokkal nehezebb egy embernél is: körülbelül **$1200\\text{ kg}$** (míg $1200\\text{ dkg} = 12\\text{ kg}$, ami csak egy iskolatáska vagy kisbicikli tömege).`,
      questionTypeBadge: 'Becslés',
    },
    {
      id: 'mert4-e-7',
      question: `Az alábbi vonalzón látható pálca pontosan hány milliméter hosszú?`,
      options: ['$32\\text{ mm}$', '$42\\text{ mm}$', '$48\\text{ mm}$', '$52\\text{ mm}$'],
      correctAnswer: 1,
      explanation: `A pálca a $4\\text{ cm}$-es jel után még $2$ kis milliméter-beosztásig ér, vagyis $4\\text{ cm } 2\\text{ mm} = \\mathbf{42\\text{ mm}}$.`,
      questionTypeBadge: 'Leolvasás vonalzóról',
      figure: (
        <RulerAndMeasuringCupFigure
          mode="ruler"
          objectLengthCm={4.2}
          objectLengthLabel="?"
          title="Olvasd le a pálca hosszát a vonalzóról!"
          footer="Minden nagy jel 1 cm, minden kis beosztás 1 mm."
          maxWidth={430}
        />
      ),
    },
    {
      id: 'mert4-e-8',
      question: `Hány kilométer $5000$ méter?`,
      options: ['$5\\text{ km}$', '$50\\text{ km}$', '$500\\text{ km}$', '$50\\,000\\text{ km}$'],
      correctAnswer: 0,
      explanation: `Mivel $1\\text{ km} = 1000\\text{ m}$, nagyobb egységbe váltva osztunk $1000$-rel: $5000 : 1000 = \\mathbf{5\\text{ km}}$.`,
      questionTypeBadge: 'Hosszúságváltás',
    },
    {
      id: 'mert4-e-9',
      question: `Hány gramm $40\\text{ dkg}$ sajt?`,
      options: ['$4\\text{ g}$', '$400\\text{ g}$', '$4000\\text{ g}$', '$44\\text{ g}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ dkg} = 10\\text{ g}$, ezért $40\\text{ dkg} = 40 \\cdot 10 = \\mathbf{400\\text{ g}}$.`,
      questionTypeBadge: 'Tömegváltás',
    },
    {
      id: 'mert4-e-10',
      question: `Az alábbi mérőpohárban hány deciliter folyadék van?`,
      options: ['$2\\text{ dl}$', '$3\\text{ dl}$', '$4\\text{ dl}$', '$5\\text{ dl}$'],
      correctAnswer: 1,
      explanation: `A folyadékszint pontosan a $300\\text{ ml}$-es vonalnál áll. Mivel $1\\text{ dl} = 100\\text{ ml}$, ezért $300\\text{ ml} = \\mathbf{3\\text{ dl}}$.`,
      questionTypeBadge: 'Mérőpohár leolvasása',
      figure: (
        <RulerAndMeasuringCupFigure
          mode="cup"
          liquidMl={300}
          liquidLabel="?"
          title="Hány dl folyadék van a pohárban?"
          footer="1 dl = 100 ml."
          maxWidth={360}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'mert4-m-1',
      question: `Mennyi $3\\text{ m } 45\\text{ cm}$ centiméterben?`,
      options: ['$34\\text{ cm}$', '$345\\text{ cm}$', '$3045\\text{ cm}$', '$75\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$3\\text{ m} = 300\\text{ cm}$, ehhez hozzáadjuk a $45\\text{ cm}$-t: $300 + 45 = \\mathbf{345\\text{ cm}}$.`,
      questionTypeBadge: 'Vegyes alak',
      figure: (
        <MixedUnitSplitFigure
          leftLabel="3 m 45 cm"
          partALabel="3 m = 300 cm"
          partBLabel="45 cm"
          totalLabel="?"
          note="Add össze a két részt centiméterben!"
          title="Mennyi 3 m 45 cm összesen?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'mert4-m-2',
      question: `Hány dekagramm $2\\text{ kg } 8\\text{ dkg}$?`,
      options: ['$28\\text{ dkg}$', '$208\\text{ dkg}$', '$280\\text{ dkg}$', '$2008\\text{ dkg}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ kg} = 100\\text{ dkg}$, ezért $2\\text{ kg} = 200\\text{ dkg}$. Így $200 + 8 = \\mathbf{208\\text{ dkg}}$.`,
      questionTypeBadge: 'Vegyes tömeg',
    },
    {
      id: 'mert4-m-3',
      question: `Mennyi $4\\text{ l } 5\\text{ dl}$ milliliterben?`,
      options: ['$45\\text{ ml}$', '$450\\text{ ml}$', '$4500\\text{ ml}$', '$4050\\text{ ml}$'],
      correctAnswer: 2,
      explanation: `$4\\text{ l} = 40\\text{ dl}$, így $4\\text{ l } 5\\text{ dl} = 45\\text{ dl}$. Mivel $1\\text{ dl} = 100\\text{ ml}$, ez $45 \\cdot 100 = \\mathbf{4500\\text{ ml}}$.`,
      questionTypeBadge: 'Vegyes űrtartalom',
    },
    {
      id: 'mert4-m-4',
      question: `Melyik a **leghosszabb** az alábbiak közül?`,
      options: ['$2\\text{ m } 5\\text{ cm}$', '$25\\text{ dm}$', '$2150\\text{ mm}$', '$240\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Váltsunk át mindent centiméterre: $2\\text{ m } 5\\text{ cm} = 205\\text{ cm}$; $25\\text{ dm} = \\mathbf{250\\text{ cm}}$; $2150\\text{ mm} = 215\\text{ cm}$; $240\\text{ cm}$. A legnagyobb a $25\\text{ dm}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'mert4-m-5',
      question: `Egy $2\\text{ literes}$ kancsó tele van almalével. Kitöltünk belőle $6\\text{ dl}$-t egy pohárba és $400\\text{ ml}$-t egy másikba. Hány deciliter almalé marad a kancsóban?`,
      options: ['$8\\text{ dl}$', '$10\\text{ dl}$', '$12\\text{ dl}$', '$14\\text{ dl}$'],
      correctAnswer: 1,
      explanation: `A kancsóban $2\\text{ l} = 20\\text{ dl}$ volt. A második pohárba $400\\text{ ml} = 4\\text{ dl}$ került. Összesen kivettünk $6 + 4 = 10\\text{ dl}$-t, így maradt $20 - 10 = \\mathbf{10\\text{ dl}}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'mert4-m-6',
      question: `Az alábbi kétkarú mérleg egyensúlyban van. Hány dekagrammos a jobb oldali ismeretlen súly?`,
      options: ['$15\\text{ dkg}$', '$150\\text{ dkg}$', '$105\\text{ dkg}$', '$55\\text{ dkg}$'],
      correctAnswer: 1,
      explanation: `A bal oldalon $1\\text{ kg } 50\\text{ dkg} = 100 + 50 = \\mathbf{150\\text{ dkg}}$ van. Egyensúlyban a jobb oldalon is $150\\text{ dkg}$-nak kell lennie.`,
      questionTypeBadge: 'Mérlegelés',
      figure: (
        <BalanceScaleMassFigure
          leftLabel="1 kg 50 dkg"
          rightLabel="? dkg"
          tilt="equal"
          title="Egyensúlyban lévő kétkarú mérleg"
          footer="Hány dekagramm egyensúlyozza ki a bal oldali tömeget?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'mert4-m-7',
      question: `Pótold a hiányzó számot: $6\\text{ km} - \\square\\text{ m} = 2500\\text{ m}$`,
      options: ['$350\\text{ m}$', '$3500\\text{ m}$', '$4500\\text{ m}$', '$8500\\text{ m}$'],
      correctAnswer: 1,
      explanation: `$6\\text{ km} = 6000\\text{ m}$, így $6000 - 2500 = \\mathbf{3500\\text{ m}}$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'mert4-m-8',
      question: `Hány darab $20\\text{ cm}$-es pálcikát lehet kirakni egymás után egy $4\\text{ m}$-es szalag mentén?`,
      options: ['$2$', '$10$', '$20$', '$40$'],
      correctAnswer: 2,
      explanation: `$4\\text{ m} = 400\\text{ cm}$. Ennyiszer fér bele a $20\\text{ cm}$: $400 : 20 = \\mathbf{20}$ darab.`,
      questionTypeBadge: 'Osztásos feladat',
    },
    {
      id: 'mert4-m-9',
      question: `Egy tábla csokoládé tömege $100\\text{ g}$. Hány tábla csokoládé ad ki pontosan $1\\text{ kg}$-ot?`,
      options: ['$5$ tábla', '$10$ tábla', '$20$ tábla', '$100$ tábla'],
      correctAnswer: 1,
      explanation: `$1\\text{ kg} = 1000\\text{ g}$, és $1000 : 100 = \\mathbf{10}$ tábla.`,
      questionTypeBadge: 'Hétköznapi tömeg',
    },
    {
      id: 'mert4-m-10',
      question: `Melyik állítás **HAMIS** az alábbiak közül?`,
      options: [
        '$5\\text{ dm} = 50\\text{ cm}$',
        '$2\\text{ l} = 2000\\text{ ml}$',
        '$3\\text{ kg} = 30\\text{ dkg}$',
        '$7\\text{ cm} = 70\\text{ mm}$',
      ],
      correctAnswer: 2,
      explanation: `$1\\text{ kg} = 100\\text{ dkg}$, ezért $3\\text{ kg} = 300\\text{ dkg}$, nem $30\\text{ dkg}$! Tehát a harmadik állítás hamis.`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'mert4-h-1',
      question: `Egy $2\\text{ m } 50\\text{ cm}$ hosszú fadarabból levágunk először $8\\text{ dm}$-t, majd még $45\\text{ cm}$-t. Hány centiméter fadarab marad?`,
      options: ['$115\\text{ cm}$', '$125\\text{ cm}$', '$135\\text{ cm}$', '$165\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Váltsunk át mindent centiméterre: $2\\text{ m } 50\\text{ cm} = 250\\text{ cm}$, $8\\text{ dm} = 80\\text{ cm}$. A maradék: $250 - 80 - 45 = \\mathbf{125\\text{ cm}}$.`,
      questionTypeBadge: 'Többlépéses kivonás',
    },
    {
      id: 'mert4-h-2',
      question: `Egy boltba érkezett $4$ láda alma. Minden láda üresen $2\\text{ kg}$, almával együtt pedig $14\\text{ kg}$. Hány kilogramm alma van a $4$ ládában összesen?`,
      options: ['$44\\text{ kg}$', '$48\\text{ kg}$', '$56\\text{ kg}$', '$64\\text{ kg}$'],
      correctAnswer: 1,
      explanation: `Egy ládában $14 - 2 = 12\\text{ kg}$ alma van. A $4$ ládában összesen $4 \\cdot 12 = \\mathbf{48\\text{ kg}}$ alma van.`,
      questionTypeBadge: 'Bruttó–nettó tömeg',
    },
    {
      id: 'mert4-h-3',
      question: `Peti és Sári versenyt futottak. Peti $1\\text{ km } 200\\text{ m}$-t futott, Sári pedig $950\\text{ m}$-t. Hány méterrel futott többet Peti, mint Sári?`,
      options: ['$150\\text{ m}$-rel', '$250\\text{ m}$-rel', '$350\\text{ m}$-rel', '$450\\text{ m}$-rel'],
      correctAnswer: 1,
      explanation: `Peti távja $1200\\text{ m}$. A különbség: $1200 - 950 = \\mathbf{250\\text{ m}}$.`,
      questionTypeBadge: 'Különbség',
    },
    {
      id: 'mert4-h-4',
      question: `Egy $5\\text{ literes}$ fazekat szeretnénk megtölteni egy $250\\text{ ml}$-es merőkanállal. Hányszor kell telimeríteni a merőkanalat?`,
      options: ['$10$-szer', '$15$-ször', '$20$-szor', '$25$-ször'],
      correctAnswer: 2,
      explanation: `$5\\text{ l} = 5000\\text{ ml}$. Mivel $4$ darab $250\\text{ ml}$-es kanál ad ki $1000\\text{ ml}$-t ($1$ litert), $5$ literhez $5 \\cdot 4 = \\mathbf{20}$ merítés kell.`,
      questionTypeBadge: 'Űrtartalom-számítás',
    },
    {
      id: 'mert4-h-5',
      question: `Melyik a **legkisebb** tömeg az alábbiak közül?`,
      options: ['$1\\text{ kg } 8\\text{ dkg}$', '$1100\\text{ g}$', '$99\\text{ dkg}$', '$1\\text{ kg } 10\\text{ g}$'],
      correctAnswer: 2,
      explanation: `Váltsuk át grammra: $1\\text{ kg } 8\\text{ dkg} = 1080\\text{ g}$; $1100\\text{ g}$; $99\\text{ dkg} = \\mathbf{990\\text{ g}}$; $1\\text{ kg } 10\\text{ g} = 1010\\text{ g}$. A legkisebb a $99\\text{ dkg}$.`,
      questionTypeBadge: 'Sorrendbe állítás',
    },
    {
      id: 'mert4-h-6',
      question: `Egy kertet kerítéssel vesznek körbe. Három darab $4\\text{ m}$-es és két darab $25\\text{ dm}$-es drótháló-tekercset használnak fel pontosan. Hány méter hosszú a kerítés?`,
      options: ['$14\\text{ m}$', '$17\\text{ m}$', '$19\\text{ m}$', '$62\\text{ m}$'],
      correctAnswer: 1,
      explanation: `A három $4\\text{ m}$-es tekercs $3 \\cdot 4 = 12\\text{ m}$. A két $25\\text{ dm}$-es tekercs együtt $50\\text{ dm} = 5\\text{ m}$. Összesen: $12 + 5 = \\mathbf{17\\text{ m}}$.`,
      questionTypeBadge: 'Kerítés hossza',
    },
    {
      id: 'mert4-h-7',
      question: `Egy kancsóban $1\\text{ l } 5\\text{ dl}$ szörp van, ami $1$ rész szörp és $4$ rész víz keveréke (összesen $5$ egyenlő rész). Hány deciliter tömény szörp van benne?`,
      options: ['$2\\text{ dl}$', '$3\\text{ dl}$', '$4\\text{ dl}$', '$5\\text{ dl}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ l } 5\\text{ dl} = 15\\text{ dl}$. Az $5$ egyenlő részből $1$ rész: $15 : 5 = \\mathbf{3\\text{ dl}}$.`,
      questionTypeBadge: 'Arányos osztás',
    },
    {
      id: 'mert4-h-8',
      question: `Pótold a hiányzó mérőszámot: $3\\text{ m } 5\\text{ mm} = \\square\\text{ mm}$`,
      options: ['$35\\text{ mm}$', '$305\\text{ mm}$', '$3005\\text{ mm}$', '$3500\\text{ mm}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ m} = 1000\\text{ mm}$, így $3\\text{ m} = 3000\\text{ mm}$. Ehhez jön $5\\text{ mm}$: $3000 + 5 = \\mathbf{3005\\text{ mm}}$.`,
      questionTypeBadge: 'Helyiértékes csapda',
    },
    {
      id: 'mert4-h-9',
      question: `Egy $1\\text{ kg}$-os liszteszacskóból kiveszünk először $25\\text{ dkg}$-ot, majd a maradékból még $150\\text{ g}$-ot. Hány dekagramm liszt marad a zacskóban?`,
      options: ['$40\\text{ dkg}$', '$50\\text{ dkg}$', '$60\\text{ dkg}$', '$75\\text{ dkg}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ kg} = 100\\text{ dkg}$, és $150\\text{ g} = 15\\text{ dkg}$. A maradék: $100 - 25 - 15 = \\mathbf{60\\text{ dkg}}$.`,
      questionTypeBadge: 'Szöveges tömegfeladat',
    },
    {
      id: 'mert4-h-10',
      question: `Három csiga egymás mögött mászik. Az első $1\\text{ m } 4\\text{ dm}$-t, a második $135\\text{ cm}$-t, a harmadik $1500\\text{ mm}$-t tett meg. Mennyi a három csiga által megtett **összes** távolság centiméterben?`,
      options: ['$415\\text{ cm}$', '$425\\text{ cm}$', '$435\\text{ cm}$', '$445\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Váltsunk mindent centiméterre: $1\\text{ m } 4\\text{ dm} = 140\\text{ cm}$; a második $135\\text{ cm}$; a harmadik $1500\\text{ mm} = 150\\text{ cm}$. Összesen: $140 + 135 + 150 = \\mathbf{425\\text{ cm}}$.`,
      questionTypeBadge: 'Összesítés',
    },
  ],
  cheatSheets: [
    {
      title: 'Hosszúság váltószámai',
      items: [
        '$1\\text{ km} = 1000\\text{ m}$',
        '$1\\text{ m} = 10\\text{ dm} = 100\\text{ cm} = 1000\\text{ mm}$',
        '$1\\text{ dm} = 10\\text{ cm}$, $1\\text{ cm} = 10\\text{ mm}$',
      ],
    },
    {
      title: 'Tömeg és űrtartalom váltószámai',
      items: [
        '$1\\text{ kg} = 100\\text{ dkg} = 1000\\text{ g}$ (a kg–dkg váltószám **100**!)',
        '$1\\text{ dkg} = 10\\text{ g}$',
        '$1\\text{ l} = 10\\text{ dl} = 1000\\text{ ml}$, $1\\text{ dl} = 100\\text{ ml}$',
      ],
    },
    {
      title: 'Biztos átváltási trükkök',
      items: [
        '**Kisebb egység felé:** szorzunk (több lesz a mérőszám).',
        '**Nagyobb egység felé:** osztunk (kevesebb lesz a mérőszám).',
        '**Vegyes alaknál** ($3\\text{ m } 5\\text{ cm}$): külön váltsd át az első részt ($300\\text{ cm}$), aztán add hozzá a másodikat ($305\\text{ cm}$)!',
      ],
    },
  ],
};
