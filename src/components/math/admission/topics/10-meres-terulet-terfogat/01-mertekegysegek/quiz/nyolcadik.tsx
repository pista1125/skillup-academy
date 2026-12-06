import type { PracticeQuizSet } from '../../../../types';
import {
  BalanceScaleMassFigure,
  MixedUnitSplitFigure,
  UnitLadderFigure,
} from '../figures';

/**
 * 10.1 Hosszúság, tömeg, űrtartalom – 8. osztályos kvíz ('9-osztaly').
 */
export const mertekegysegekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'mert8-e-1',
      question: `Hány méter $2{,}45\\text{ km}$?`,
      options: ['$24{,}5\\text{ m}$', '$245\\text{ m}$', '$2450\\text{ m}$', '$24\\,500\\text{ m}$'],
      correctAnswer: 2,
      explanation: `Mivel $1\\text{ km} = 1000\\text{ m}$, a tizedesvesszőt $3$ helyiértékkel toljuk jobbra: $2{,}45 \\cdot 1000 = \\mathbf{2450\\text{ m}}$.`,
      questionTypeBadge: 'Tizedes átváltás',
    },
    {
      id: 'mert8-e-2',
      question: `Hány kilogramm $0{,}08\\text{ t}$?`,
      options: ['$0{,}8\\text{ kg}$', '$8\\text{ kg}$', '$80\\text{ kg}$', '$800\\text{ kg}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ t} = 1000\\text{ kg}$, tehát $0{,}08 \\cdot 1000 = \\mathbf{80\\text{ kg}}$.`,
      questionTypeBadge: 'Tizedes átváltás',
      figure: (
        <UnitLadderFigure
          kind="mass"
          gradeLevel="6-8"
          hideFactorIndex={1}
          title="Tömegváltás: figyeld a kg és dkg közti lépést!"
          footer="1 t = 1000 kg; de mennyi a váltószám a kg és dkg között?"
          maxWidth={440}
        />
      ),
    },
    {
      id: 'mert8-e-3',
      question: `Hány méter $3\\text{ m } 5\\text{ cm}$ tizedes tört alakban?`,
      options: ['$3{,}5\\text{ m}$', '$3{,}05\\text{ m}$', '$3{,}005\\text{ m}$', '$30{,}5\\text{ m}$'],
      correctAnswer: 1,
      explanation: `$5\\text{ cm} = \\frac{5}{100}\\text{ m} = 0{,}05\\text{ m}$, így $3\\text{ m } 5\\text{ cm} = \\mathbf{3{,}05\\text{ m}}$.`,
      questionTypeBadge: 'Nullás csapda',
    },
    {
      id: 'mert8-e-4',
      question: `Hány dekagramm $1{,}6\\text{ kg}$ liszt?`,
      options: ['$16\\text{ dkg}$', '$160\\text{ dkg}$', '$1600\\text{ dkg}$', '$0{,}16\\text{ dkg}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ kg} = 100\\text{ dkg}$, ezért $1{,}6 \\cdot 100 = \\mathbf{160\\text{ dkg}}$.`,
      questionTypeBadge: 'Tömegváltás',
      figure: (
        <MixedUnitSplitFigure
          leftLabel="1,6 kg"
          partALabel="1 kg = 100 dkg"
          partBLabel="0,6 kg = 60 dkg"
          totalLabel="? dkg"
          note="1 kg = 100 dkg!"
          title="Mennyi 1,6 kg dekagrammban?"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'mert8-e-5',
      question: `Hány hektoliter $75\\text{ l}$?`,
      options: ['$0{,}075\\text{ hl}$', '$0{,}75\\text{ hl}$', '$7{,}5\\text{ hl}$', '$7500\\text{ hl}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ hl} = 100\\text{ l}$, osztunk $100$-zal: $75 : 100 = \\mathbf{0{,}75\\text{ hl}}$.`,
      questionTypeBadge: 'Űrtartalom-váltás',
    },
    {
      id: 'mert8-e-6',
      question: `Hány centiméter $42\\text{ mm}$?`,
      options: ['$0{,}42\\text{ cm}$', '$4{,}2\\text{ cm}$', '$420\\text{ cm}$', '$0{,}042\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ cm} = 10\\text{ mm}$, így $42 : 10 = \\mathbf{4{,}2\\text{ cm}}$.`,
      questionTypeBadge: 'Hosszúságváltás',
    },
    {
      id: 'mert8-e-7',
      question: `Tedd igazzá az egyenlőséget: $2{,}5\\text{ dl} = \\square\\text{ ml}$`,
      options: ['$25$', '$250$', '$2500$', '$0{,}25$'],
      correctAnswer: 1,
      explanation: `$1\\text{ dl} = 100\\text{ ml}$, tehát $2{,}5 \\cdot 100 = \\mathbf{250\\text{ ml}}$.`,
      questionTypeBadge: 'Tedd igazzá!',
    },
    {
      id: 'mert8-e-8',
      question: `Hány kilogramm $4\\text{ kg } 8\\text{ dkg}$ tizedes törtként felírva?`,
      options: ['$4{,}8\\text{ kg}$', '$4{,}08\\text{ kg}$', '$4{,}008\\text{ kg}$', '$40{,}8\\text{ kg}$'],
      correctAnswer: 1,
      explanation: `$8\\text{ dkg} = 0{,}08\\text{ kg}$, tehát $4\\text{ kg } 8\\text{ dkg} = \\mathbf{4{,}08\\text{ kg}}$.`,
      questionTypeBadge: 'Vegyes és tizedes',
    },
    {
      id: 'mert8-e-9',
      question: `Hány liter $0{,}35\\text{ hl}$?`,
      options: ['$3{,}5\\text{ l}$', '$35\\text{ l}$', '$350\\text{ l}$', '$3500\\text{ l}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ hl} = 100\\text{ l}$, ezért $0{,}35 \\cdot 100 = \\mathbf{35\\text{ l}}$.`,
      questionTypeBadge: 'Hektoliter–liter',
    },
    {
      id: 'mert8-e-10',
      question: `Melyik egyenlőség **HAMIS** az alábbiak közül?`,
      options: [
        '$0{,}5\\text{ km} = 500\\text{ m}$',
        '$2{,}4\\text{ m} = 240\\text{ cm}$',
        '$1{,}5\\text{ kg} = 15\\text{ dkg}$',
        '$0{,}25\\text{ l} = 250\\text{ ml}$',
      ],
      correctAnswer: 2,
      explanation: `$1{,}5\\text{ kg} = 1{,}5 \\cdot 100 = 150\\text{ dkg}$, nem $15\\text{ dkg}$! Tehát a harmadik állítás hamis.`,
      questionTypeBadge: 'Csapdafelismerés',
    },
  ],
  medium: [
    {
      id: 'mert8-m-1',
      question: `Tedd igazzá az egyenlőséget: $3{,}4\\text{ m} - 85\\text{ cm} = \\square\\text{ dm}$`,
      options: ['$2{,}55$', '$25{,}5$', '$255$', '$26{,}5$'],
      correctAnswer: 1,
      explanation: `$3{,}4\\text{ m} = 340\\text{ cm}$. Kivonás: $340 - 85 = 255\\text{ cm}$. Mivel $1\\text{ dm} = 10\\text{ cm}$, ezért $255\\text{ cm} = \\mathbf{25{,}5\\text{ dm}}$.`,
      questionTypeBadge: 'Tedd igazzá!',
    },
    {
      id: 'mert8-m-2',
      question: `Tedd igazzá az egyenlőséget: $1{,}2\\text{ hl} + \\square\\text{ l} = 1850\\text{ dl}$`,
      options: ['$6{,}5$', '$65$', '$650$', '$173$'],
      correctAnswer: 1,
      explanation: `$1{,}2\\text{ hl} = 120\\text{ l}$, a jobb oldal $1850\\text{ dl} = 185\\text{ l}$. A hiányzó mennyiség: $185 - 120 = \\mathbf{65\\text{ l}}$.`,
      questionTypeBadge: 'Egyenlőség pótlása',
    },
    {
      id: 'mert8-m-3',
      question: `Az alábbi kétkarú mérleg bal oldalán $2{,}05\\text{ kg}$ liszt van. Hány gramm van a jobb oldalon egyensúly esetén?`,
      options: ['$205\\text{ g}$', '$2005\\text{ g}$', '$2050\\text{ g}$', '$2500\\text{ g}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ kg} = 1000\\text{ g}$, így $2{,}05\\text{ kg} = 2{,}05 \\cdot 1000 = \\mathbf{2050\\text{ g}}$.`,
      questionTypeBadge: 'Mérleg és tizedesek',
      figure: (
        <BalanceScaleMassFigure
          leftLabel="2,05 kg"
          rightLabel="? g"
          tilt="equal"
          title="Egyensúlyban lévő kétkarú mérleg"
          footer="1 kg = 1000 g."
          maxWidth={410}
        />
      ),
    },
    {
      id: 'mert8-m-4',
      question: `Mennyi $0{,}04\\text{ km} + 35\\text{ dm} + 150\\text{ cm}$ méterben?`,
      options: ['$45\\text{ m}$', '$40{,}5\\text{ m}$', '$45{,}5\\text{ m}$', '$59\\text{ m}$'],
      correctAnswer: 0,
      explanation: `$0{,}04\\text{ km} = 40\\text{ m}$; $35\\text{ dm} = 3{,}5\\text{ m}$; $150\\text{ cm} = 1{,}5\\text{ m}$. Összesen: $40 + 3{,}5 + 1{,}5 = \\mathbf{45\\text{ m}}$.`,
      questionTypeBadge: 'Összeadás vegyesen',
    },
    {
      id: 'mert8-m-5',
      question: `Melyik a **legnagyobb** az alábbi tömegek közül?`,
      options: ['$0{,}025\\text{ t}$', '$24{,}5\\text{ kg}$', '$2480\\text{ dkg}$', '$24\\,900\\text{ g}$'],
      correctAnswer: 0,
      explanation: `Váltsunk át kilogrammra: $0{,}025\\text{ t} = \\mathbf{25\\text{ kg}}$; $24{,}5\\text{ kg}$; $2480\\text{ dkg} = 24{,}8\\text{ kg}$; $24\\,900\\text{ g} = 24{,}9\\text{ kg}$. A legnagyobb a $0{,}025\\text{ t}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'mert8-m-6',
      question: `Tedd igazzá az egyenlőséget: $4{,}2\\text{ kg} - \\square\\text{ dkg} = 1850\\text{ g}$`,
      options: ['$23{,}5$', '$235$', '$2350$', '$245$'],
      correctAnswer: 1,
      explanation: `Váltsunk grammra: $4{,}2\\text{ kg} = 4200\\text{ g}$. A kivonandó: $4200 - 1850 = 2350\\text{ g}$. Mivel $1\\text{ dkg} = 10\\text{ g}$, ez $\\mathbf{235\\text{ dkg}}$.`,
      questionTypeBadge: 'Tedd igazzá!',
    },
    {
      id: 'mert8-m-7',
      question: `Egy gyalogos $4{,}8\\text{ km}$-es túrán vesz részt. A táv $\\frac{3}{8}$ részét tette meg eddig. Hány méter van még hátra?`,
      options: ['$1800\\text{ m}$', '$2400\\text{ m}$', '$3000\\text{ m}$', '$3200\\text{ m}$'],
      correctAnswer: 2,
      explanation: `Ha $\\frac{3}{8}$ részt megtett, akkor $\\frac{5}{8}$ rész van hátra. A teljes táv $4800\\text{ m}$, ennek nyolcada $600\\text{ m}$, így $5 \\cdot 600 = \\mathbf{3000\\text{ m}}$ van hátra.`,
      questionTypeBadge: 'Törtrész tizedessel',
    },
    {
      id: 'mert8-m-8',
      question: `Egy $1{,}8\\text{ l}$-es üveg szörpből $1{,}5\\text{ dl}$-es poharakba töltünk. Hány pohár telik meg teljesen?`,
      options: ['$10$ pohár', '$12$ pohár', '$15$ pohár', '$18$ pohár'],
      correctAnswer: 1,
      explanation: `$1{,}8\\text{ l} = 18\\text{ dl}$. Osztjuk $1{,}5$-tel: $18 : 1{,}5 = 180 : 15 = \\mathbf{12}$ pohár.`,
      questionTypeBadge: 'Adagolás',
    },
    {
      id: 'mert8-m-9',
      question: `Hány milliliter $0{,}045\\text{ l} + 2{,}5\\text{ cl}$?`,
      options: ['$47{,}5\\text{ ml}$', '$70\\text{ ml}$', '$475\\text{ ml}$', '$700\\text{ ml}$'],
      correctAnswer: 1,
      explanation: `$0{,}045\\text{ l} = 45\\text{ ml}$, és $2{,}5\\text{ cl} = 25\\text{ ml}$. Összesen: $45 + 25 = \\mathbf{70\\text{ ml}}$.`,
      questionTypeBadge: 'Űrtartalom összeadás',
    },
    {
      id: 'mert8-m-10',
      question: `Egy vasúti sín egy darabja $12{,}5\\text{ m}$ hosszú. Hány darab ilyen sínre van szükség egy $1\\text{ km}$ hosszú egyvágányú szakasz egyik sínszálának kirakásához?`,
      options: ['$40$ darabra', '$80$ darabra', '$100$ darabra', '$125$ darabra'],
      correctAnswer: 1,
      explanation: `$1\\text{ km} = 1000\\text{ m}$. A darabszám: $1000 : 12{,}5 = 10\\,000 : 125 = \\mathbf{80}$ darab.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  hard: [
    {
      id: 'mert8-h-1',
      question: `Tedd igazzá az egyenlőséget: $0{,}24\\text{ hl} - 350\\text{ cl} = \\square\\text{ dl} + 8{,}5\\text{ l}$`,
      options: ['$12$', '$120$', '$150$', '$20{,}5$'],
      correctAnswer: 1,
      explanation: `Váltsunk literre! Bal oldal: $0{,}24\\text{ hl} = 24\\text{ l}$, és $350\\text{ cl} = 3{,}5\\text{ l}$, különbségük $20{,}5\\text{ l}$. Jobb oldalon $20{,}5 - 8{,}5 = 12\\text{ l}$ hiányzik. Mivel $1\\text{ l} = 10\\text{ dl}$, ez $\\mathbf{120\\text{ dl}}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'mert8-h-2',
      question: `Egy $2{,}4\\text{ m}$ hosszú rúd egyenlő távolságokra $6$ helyen van megjelölve, pontosan $5$ egyforma közre osztva (a két végpontot is számolva $6$ jel). Mekkora két szomszédos jel távolsága milliméterben?`,
      options: ['$400\\text{ mm}$', '$480\\text{ mm}$', '$500\\text{ mm}$', '$600\\text{ mm}$'],
      correctAnswer: 1,
      explanation: `$2{,}4\\text{ m} = 2400\\text{ mm}$. Mivel $5$ egyenlő köz van a $6$ jel között, egy köz hossza: $2400 : 5 = \\mathbf{480\\text{ mm}}$.`,
      questionTypeBadge: 'Beosztásos osztás',
    },
    {
      id: 'mert8-h-3',
      question: `Egy $0{,}15\\text{ t}$-s rakomány három ládából áll. Az első láda tömege $42\\text{ kg } 50\\text{ dkg}$, a másodiké $0{,}058\\text{ t}$. Hány dekagramm a harmadik láda?`,
      options: ['$495\\text{ dkg}$', '$4950\\text{ dkg}$', '$5050\\text{ dkg}$', '$4850\\text{ dkg}$'],
      correctAnswer: 1,
      explanation: `Össztömeg: $0{,}15\\text{ t} = 150\\text{ kg}$. Első: $42{,}5\\text{ kg}$, második: $58\\text{ kg}$. A harmadik: $150 - (42{,}5 + 58) = 150 - 100{,}5 = 49{,}5\\text{ kg} = \\mathbf{4950\\text{ dkg}}$.`,
      questionTypeBadge: 'Többlépéses tömeg',
    },
    {
      id: 'mert8-h-4',
      question: `Egy méztermelő $1{,}8\\text{ hl}$ mézet tölt ki $750\\text{ g}$-os üvegekbe (tételezzük fel, hogy $1\\text{ l}$ méz tömege $1{,}4\\text{ kg}$). Hány üveget tud teljesen megtölteni?`,
      options: ['$240$ üveget', '$280$ üveget', '$336$ üveget', '$350$ üveget'],
      correctAnswer: 2,
      explanation: `$1{,}8\\text{ hl} = 180\\text{ l}$. Ennek tömege: $180 \\cdot 1{,}4 = 252\\text{ kg}$. Egy üvegben $0{,}75\\text{ kg}$ ($\\frac{3}{4}\\text{ kg}$) méz van, így az üvegek száma: $252 : 0{,}75 = 252 \\cdot \\frac{4}{3} = \\mathbf{336}$ üveg.`,
      questionTypeBadge: 'Sűrűség és átváltás',
    },
    {
      id: 'mert8-h-5',
      question: `Tedd igazzá az egyenlőséget: $1{,}25\\text{ km} - \\square\\text{ dm} = 820\\text{ m}$`,
      options: ['$430$', '$4300$', '$43\\,000$', '$43$'],
      correctAnswer: 1,
      explanation: `$1{,}25\\text{ km} = 1250\\text{ m}$. A kivonandó: $1250 - 820 = 430\\text{ m}$. Deciméterben ($1\\text{ m} = 10\\text{ dm}$): $430 \\cdot 10 = \\mathbf{4300\\text{ dm}}$.`,
      questionTypeBadge: 'OH egyenlőség',
    },
    {
      id: 'mert8-h-6',
      question: `Egy gyógyszergyárban $2{,}7\\text{ kg}$ hatóanyagból $150\\text{ mg}$-os ($0{,}15\\text{ g}$-os) tablettákat préselnek. Hány tabletta készül?`,
      options: ['$1800$ tabletta', '$18\\,000$ tabletta', '$180\\,000$ tabletta', '$9000$ tabletta'],
      correctAnswer: 1,
      explanation: `$2{,}7\\text{ kg} = 2700\\text{ g}$. Egy tabletta $0{,}15\\text{ g}$, így a darabszám: $2700 : 0{,}15 = 270\\,000 : 15 = \\mathbf{18\\,000}$ tabletta.`,
      questionTypeBadge: 'Kis egységbe váltás',
    },
    {
      id: 'mert8-h-7',
      question: `Egy kertész egy $3{,}6\\text{ m}$-es és egy $24\\text{ dm}$-es lécet végeikkel összeilleszt, de úgy, hogy $15\\text{ cm}$-es szakaszon átfedik egymást (ott csavarozza össze őket). Hány méter hosszú lesz az így kapott összecsavarozott léc?`,
      options: ['$5{,}7\\text{ m}$', '$5{,}85\\text{ m}$', '$6{,}0\\text{ m}$', '$6{,}15\\text{ m}$'],
      correctAnswer: 1,
      explanation: `A két léc külön-külön $3{,}6\\text{ m}$ és $2{,}4\\text{ m}$, összesen $6{,}0\\text{ m}$. Az átfedés $15\\text{ cm} = 0{,}15\\text{ m}$, ezt le kell vonni: $6{,}0 - 0{,}15 = \\mathbf{5{,}85\\text{ m}}$.`,
      questionTypeBadge: 'Átfedéses hossz',
    },
    {
      id: 'mert8-h-8',
      question: `Egy csapból percenként $4{,}5\\text{ liter}$ víz folyik ki. Hány hektoliter víz folyik ki $1\\text{ óra } 20\\text{ perc}$ alatt?`,
      options: ['$3{,}6\\text{ hl}$', '$36\\text{ hl}$', '$2{,}7\\text{ hl}$', '$5{,}4\\text{ hl}$'],
      correctAnswer: 0,
      explanation: `$1\\text{ óra } 20\\text{ perc} = 80\\text{ perc}$. A kifolyt víz: $80 \\cdot 4{,}5 = 360\\text{ liter}$. Mivel $1\\text{ hl} = 100\\text{ l}$, ez $360 : 100 = \\mathbf{3{,}6\\text{ hl}}$.`,
      questionTypeBadge: 'Folyás és átváltás',
    },
    {
      id: 'mert8-h-9',
      question: `Melyik állítás **IGAZ** a négy közül?`,
      options: [
        '$0{,}04\\text{ hl} = 40\\text{ ml}$',
        '$2{,}05\\text{ t} = 2050\\text{ kg}$',
        '$1\\text{ m } 4\\text{ mm} = 1{,}04\\text{ m}$',
        '$3{,}2\\text{ kg} = 32\\text{ dkg}$',
      ],
      correctAnswer: 1,
      explanation: `$2{,}05\\text{ t} = 2{,}05 \\cdot 1000 = \\mathbf{2050\\text{ kg}}$ igaz. (A többi hibás: $0{,}04\\text{ hl} = 4\\text{ l} = 4000\\text{ ml}$; $1\\text{ m } 4\\text{ mm} = 1{,}004\\text{ m}$; $3{,}2\\text{ kg} = 320\\text{ dkg}$.)`,
      questionTypeBadge: 'Csapdák szűrése',
    },
    {
      id: 'mert8-h-10',
      question: `Három futó váltóban összesen $12\\text{ km}$-t futott. Az első $3{,}45\\text{ km}$-t, a második $4250\\text{ m}$-t, a harmadik a maradékot. Hány centiméterrel futott többet a harmadik futó, mint az első?`,
      options: ['$85\\,000\\text{ cm}$-rel', '$8500\\text{ cm}$-rel', '$850\\text{ cm}$-rel', '$125\\,000\\text{ cm}$-rel'],
      correctAnswer: 0,
      explanation: `Első: $3450\\text{ m}$, második: $4250\\text{ m}$. A harmadik távja: $12\\,000 - (3450 + 4250) = 12\\,000 - 7700 = 4300\\text{ m}$. A különbség az elsőhöz képest: $4300 - 3450 = 850\\text{ m} = \\mathbf{85\\,000\\text{ cm}}$.`,
      questionTypeBadge: 'Többlépcsős táv',
    },
  ],
  cheatSheets: [
    {
      title: 'Tizedesvessző-eltolás szabálya',
      items: [
        '**Kisebb egység felé** (szorzás): a vessző **jobbra** ugrik a váltószám nulláinak számával.',
        '**Nagyobb egység felé** (osztás): a vessző **balra** ugrik a váltószám nulláinak számával.',
        '$1\\text{ kg} = 100\\text{ dkg}$ (2 ugrás), $1\\text{ t} = 1000\\text{ kg}$ (3 ugrás), $1\\text{ hl} = 100\\text{ l}$ (2 ugrás).',
      ],
    },
    {
      title: 'Leggyakoribb 8. osztályos csapdák',
      items: [
        '$2\\text{ m } 5\\text{ cm} = 2{,}05\\text{ m}$ (NEM $2{,}5\\text{ m}$!)',
        '$3\\text{ kg } 4\\text{ dkg} = 3{,}04\\text{ kg}$ (NEM $3{,}4\\text{ kg}$!)',
        '$1\\text{ hl} = 100\\text{ l} = 1000\\text{ dl} = 100\\,000\\text{ ml}$',
      ],
    },
    {
      title: '„Tedd igazzá az egyenlőséget!” stratégia',
      items: [
        '1. Válts át **minden tagot** a feladatban előforduló **legkisebb** mértékegységbe.',
        '2. Számolj egész számokkal (összeadás, kivonás), így elkerülöd a tizedesvessző-hibát.',
        '3. A végén váltsd át a kapott eredményt a négyzet utáni kért egységbe!',
      ],
    },
  ],
};
