import type { PracticeQuizSet } from '../../../../types';
import {
  DryMatterBalance,
  OfferComparisonCard,
  SolutionMixingDiagram,
  SuccessiveChangeChain,
} from '../figures';

/**
 * 5.6 Többlépéses százalékos feladatok – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Egymást követő százalékos változások, geometriai méretváltozások, kamatos kamat,
 * akciók és árrés összehasonlítása, oldatok keverése/hígítása és szárazanyag-megmaradás.
 */
export const tobblepesesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'sztobb8-e-1',
      question: `Egy áru árát először $10\\%$-kal emelték, majd az új árat $10\\%$-kal csökkentették. Hány százaléka a végső ár az eredetinek?`,
      options: ['$100\\%$', '$99\\%$', '$101\\%$', '$98\\%$'],
      correctAnswer: 1,
      explanation: `Összetett szorzó: $1{,}10 \\cdot 0{,}90 = 0{,}99$, vagyis a végső ár az eredeti **$99\\%$-a** ($1\\%$-kal kevesebb).`,
      questionTypeBadge: 'Összetett szorzó',
    },
    {
      id: 'sztobb8-e-2',
      question: `Az ábrán látható szorzólánc szerint egy $1000\\text{ Ft}$-os termék árát előbb $20\\%$-kal emelték, majd $10\\%$-kal csökkentették. Mennyi lett a végső ár?`,
      options: ['$1100\\text{ Ft}$', '$1000\\text{ Ft}$', '$1080\\text{ Ft}$', '$1120\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `$1000 \\cdot 1{,}20 = 1200\\text{ Ft}$, majd $1200 \\cdot 0{,}90 = \\mathbf{1080\\text{ Ft}}$ (összetett szorzó: $1{,}20 \\cdot 0{,}90 = 1{,}08$).`,
      questionTypeBadge: 'Szorzólánc',
      figure: (
        <SuccessiveChangeChain
          title="Árváltozás két lépésben"
          startLabel="1000 Ft"
          middleLabel="1200 Ft"
          endLabel="?"
          step1={{ percentLabel: '+20%', multiplierLabel: '· 1,20', positive: true }}
          step2={{ percentLabel: '−10%', multiplierLabel: '· 0,90', positive: false }}
          hideUnknown
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sztobb8-e-3',
      question: `Egy telefon ára két egymást követő hónapban egyaránt $10\\%$-kal csökkent. Hány százalékkal lett olcsóbb összesen az eredeti árhoz képest?`,
      options: ['$19\\%$', '$20\\%$', '$18\\%$', '$21\\%$'],
      correctAnswer: 0,
      explanation: `Az összetett szorzó $0{,}90 \\cdot 0{,}90 = 0{,}81$, tehát a végső ár $81\\%$, ami $100\\% - 81\\% = \\mathbf{19\\%}$-os csökkenést jelent.`,
      questionTypeBadge: 'Két csökkentés',
    },
    {
      id: 'sztobb8-e-4',
      question: `Egy bolti akcióban „Kettőt fizet, hármat vihet” ajánlat van. Hány százalékos kedvezménynek felel meg ez darabarányosan?`,
      options: ['$25\\%$', '$30\\%$', '$50\\%$', '$33{,}3\\%$'],
      correctAnswer: 3,
      explanation: `$3$ termék közül $1$ ingyen van, tehát a kedvezmény aránya $\\frac{1}{3} \\approx \\mathbf{33{,}3\\%}$.`,
      questionTypeBadge: 'Bolti akció',
    },
    {
      id: 'sztobb8-e-5',
      question: `Egy szupermarketben „a második egyforma termék féláron” kapható. Hány százalékos kedvezményt kapunk összesen, ha pontosan $2$ darabot vásárolunk?`,
      options: ['$50\\%$', '$25\\%$', '$33{,}3\\%$', '$20\\%$'],
      correctAnswer: 1,
      explanation: `Két darab teljes ára $2$ egység lenne, ehelyett $1 + 0{,}5 = 1{,}5$ egységet fizetünk. A megtakarítás $\\frac{0{,}5}{2} = 0{,}25 = \\mathbf{25\\%}$.`,
      questionTypeBadge: 'Mennyiségi kedvezmény',
    },
    {
      id: 'sztobb8-e-6',
      question: `Az ábra szerint $200\\text{ g}$ $15\\%$-os sóoldathoz $100\\text{ g}$ tiszta vizet öntünk. Hány százalékos lesz a kapott oldat?`,
      options: ['$10\\%$', '$12\\%$', '$7{,}5\\%$', '$15\\%$'],
      correctAnswer: 0,
      explanation: `A só tömege állandó: $200 \\cdot 0{,}15 = 30\\text{ g}$. Az új oldat tömege $200 + 100 = 300\\text{ g}$, így a töménység $\\frac{30}{300} = 0{,}10 = \\mathbf{10\\%}$.`,
      questionTypeBadge: 'Oldat hígítása',
      figure: (
        <SolutionMixingDiagram
          title="Sóoldat hígítása tiszta vízzel"
          left={{ label: 'Eredeti oldat', mass: '200 g', percent: '15%-os', solute: '30 g só' }}
          right={{ label: 'Tiszta víz', mass: '100 g', percent: '0%-os', solute: '0 g só' }}
          result={{ label: 'Új oldat', mass: '300 g', percent: '? %', solute: '30 g só' }}
          hideUnknown
          unknownTarget="result"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sztobb8-e-7',
      question: `Egy bankszámlára $100\\,000\\text{ Ft}$-ot teszünk be évi $10\\%$-os kamatos kamatra. Mennyi pénzünk lesz pontosan $2$ év múlva?`,
      options: ['$120\\,000\\text{ Ft}$', '$110\\,000\\text{ Ft}$', '$121\\,000\\text{ Ft}$', '$122\\,000\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `$2$ év alatt kétszer szorozzuk $1{,}10$-zel: $100\\,000 \\cdot 1{,}10^2 = 100\\,000 \\cdot 1{,}21 = \\mathbf{121\\,000\\text{ Ft}}$.`,
      questionTypeBadge: 'Kamatos kamat',
    },
    {
      id: 'sztobb8-e-8',
      question: `Egy négyzet oldalát $20\\%$-kal megnöveljük. Hány százalékkal nő a négyzet területe?`,
      options: ['$20\\%$', '$40\\%$', '$24\\%$', '$44\\%$'],
      correctAnswer: 3,
      explanation: `Az új oldal $1{,}2a$, ezért az új terület $(1{,}2a)^2 = 1{,}44 a^2$, ami **$\\mathbf{44\\%}$-os** növekedést jelent.`,
      questionTypeBadge: 'Geometriai változás',
    },
    {
      id: 'sztobb8-e-9',
      question: `Egy $20\\%$-kal leértékelt kabát árából a pénztárnál még egy $10\\%$-os kupont is levonnak. Hány százalékos a teljes kedvezmény az eredeti árhoz képest?`,
      options: ['$28\\%$', '$30\\%$', '$25\\%$', '$32\\%$'],
      correctAnswer: 0,
      explanation: `Összetett szorzó: $0{,}80 \\cdot 0{,}90 = 0{,}72$, vagyis a fizetendő ár $72\\%$, tehát a teljes kedvezmény $100\\% - 72\\% = \\mathbf{28\\%}$.`,
      questionTypeBadge: 'Kombinált kedvezmény',
    },
    {
      id: 'sztobb8-e-10',
      question: `Egy friss gyümölcs $80\\%$ vizet tartalmaz. Hány kilogramm szárazanyag van $50\\text{ kg}$ ilyen friss gyümölcsben?`,
      options: ['$40\\text{ kg}$', '$10\\text{ kg}$', '$20\\text{ kg}$', '$15\\text{ kg}$'],
      correctAnswer: 1,
      explanation: `A szárazanyag aránya $100\\% - 80\\% = 20\\%$. Így $50\\text{ kg} \\cdot 0{,}20 = \\mathbf{10\\text{ kg}}$ szárazanyag van benne.`,
      questionTypeBadge: 'Szárazanyag',
    },
  ],

  medium: [
    {
      id: 'sztobb8-m-1',
      question: `Két egymást követő évben egy termék ára először $20\\%$-kal, majd $30\\%$-kal nőtt. Hány százalékkal nőtt az ára összesen az eredetihez képest?`,
      options: ['$50\\%$', '$60\\%$', '$56\\%$', '$52\\%$'],
      correctAnswer: 2,
      explanation: `Összetett szorzó: $1{,}20 \\cdot 1{,}30 = 1{,}56$, azaz az áremelkedés összesen **$\\mathbf{56\\%}$**.`,
      questionTypeBadge: 'Összetett szorzó',
    },
    {
      id: 'sztobb8-m-2',
      question: `Egy város lakossága az $1$. évben $10\\%$-kal nőtt, a $2$. évben $10\\%$-kal csökkent. Ha most $99\\,000$ lakosa van, mennyi volt a lakosság $2$ évvel ezelőtt?`,
      options: ['$99\\,000$', '$101\\,000$', '$98\\,000$', '$100\\,000$'],
      correctAnswer: 3,
      explanation: `$x \\cdot 1{,}10 \\cdot 0{,}90 = 0{,}99x = 99\\,000 \\implies x = \\frac{99\\,000}{0{,}99} = \\mathbf{100\\,000}$.`,
      questionTypeBadge: 'Visszakövetkeztetés',
      figure: (
        <SuccessiveChangeChain
          title="Lakosságváltozás 2 év alatt"
          startLabel="?"
          middleLabel="1,10·x"
          endLabel="99 000 fő"
          step1={{ percentLabel: '+10%', multiplierLabel: '· 1,10', positive: true }}
          step2={{ percentLabel: '−10%', multiplierLabel: '· 0,90', positive: false }}
          hideStart
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sztobb8-m-3',
      question: `Hány százalékkal kell növelni egy téglalap szélességét, ha a hosszát $20\\%$-kal csökkentjük, hogy a területe ne változzon?`,
      options: ['$25\\%$', '$20\\%$', '$30\\%$', '$15\\%$'],
      correctAnswer: 0,
      explanation: `Új hossz: $0{,}8a$. Új szélesség: $kb$. A változatlan területhez $0{,}8 \\cdot k = 1 \\implies k = \\frac{1}{0{,}8} = 1{,}25$, ami **$\\mathbf{25\\%}$-os** növekedés.`,
      questionTypeBadge: 'Terület állandósága',
    },
    {
      id: 'sztobb8-m-4',
      question: `Egy kocka minden élét $10\\%$-kal megnöveljük. Hány százalékkal nő a kocka térfogata?`,
      options: ['$30\\%$', '$33{,}1\\%$', '$31\\%$', '$21\\%$'],
      correctAnswer: 1,
      explanation: `Az új él $1{,}1a$, ezért az új térfogat $(1{,}1a)^3 = 1{,}331a^3$, ami **$\\mathbf{33{,}1\\%}$-os** térfogat-növekedést jelent.`,
      questionTypeBadge: 'Térfogatváltozás',
    },
    {
      id: 'sztobb8-m-5',
      question: `Egy $2000\\text{ Ft}$-os pólóból $4$ darabot szeretnél venni. Az ábra két akciója közül melyik olcsóbb, és mennyivel?`,
      options: [
        '$400\\text{ Ft}$-tal az A ajánlat olcsóbb',
        '$400\\text{ Ft}$-tal a B ajánlat olcsóbb',
        '$200\\text{ Ft}$-tal az A ajánlat olcsóbb',
        'Mindkettő egyformán $6000\\text{ Ft}$',
      ],
      correctAnswer: 0,
      explanation: `Az A ajánlatban $4$ póló ára $3 \\cdot 2000 = 6000\\text{ Ft}$. A B ajánlatban $1$ póló $2000 \\cdot 0{,}80 = 1600\\text{ Ft}$, így $4$ póló $4 \\cdot 1600 = 6400\\text{ Ft}$. Az A ajánlat **$400\\text{ Ft}$-tal olcsóbb**.`,
      questionTypeBadge: 'Ajánlatok összehasonlítása',
      figure: (
        <OfferComparisonCard
          title="4 póló vásárlása (egységár: 2000 Ft)"
          offerA={{
            name: 'A ajánlat',
            headline: '3-at fizet, 4-et vihet',
            detailLine1: '1 db ára: 2000 Ft',
            detailLine2: '4 db ára: ? Ft',
            discountBadge: '25% kedvezmény',
          }}
          offerB={{
            name: 'B ajánlat',
            headline: '20% kedvezmény',
            detailLine1: '20% kedvezmény minden pólóra',
            detailLine2: '4 db ára: ? Ft',
            discountBadge: '20% kedvezmény',
          }}
          hideUnknown
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sztobb8-m-6',
      question: `Egy $15\\,000\\text{ Ft}$-os táska árát először $20\\%$-kal megemelték, majd az emelt árból $15\\%$ kedvezményt adtak. Mennyi lett az akciós ár?`,
      options: ['$15\\,750\\text{ Ft}$', '$15\\,000\\text{ Ft}$', '$15\\,300\\text{ Ft}$', '$14\\,850\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `Emelés után: $15\\,000 \\cdot 1{,}20 = 18\\,000\\text{ Ft}$. Kedvezmény után: $18\\,000 \\cdot 0{,}85 = \\mathbf{15\\,300\\text{ Ft}}$.`,
      questionTypeBadge: 'Kétlépéses ár',
    },
    {
      id: 'sztobb8-m-7',
      question: `Összekeverünk $300\\text{ g}$ $20\\%$-os és $200\\text{ g}$ $45\\%$-os cukoroldatot. Hány százalékos lesz a keverék?`,
      options: ['$32{,}5\\%$', '$25\\%$', '$35\\%$', '$30\\%$'],
      correctAnswer: 3,
      explanation: `Cukor: $300 \\cdot 0{,}20 + 200 \\cdot 0{,}45 = 60 + 90 = 150\\text{ g}$. Teljes tömeg: $300 + 200 = 500\\text{ g}$. Töménység: $\\frac{150}{500} = 0{,}30 = \\mathbf{30\\%}$.`,
      questionTypeBadge: 'Oldatok keverése',
    },
    {
      id: 'sztobb8-m-8',
      question: `Egy $400\\text{ g}$-os, $15\\%$-os sóoldatból hány gramm tiszta vizet kell elpárologtatni, hogy az oldat $20\\%$-os legyen?`,
      options: ['$100\\text{ g}$', '$80\\text{ g}$', '$120\\text{ g}$', '$150\\text{ g}$'],
      correctAnswer: 0,
      explanation: `A só tömege állandó: $400 \\cdot 0{,}15 = 60\\text{ g}$. Ez a $20\\%$-os új oldatban $60 : 0{,}20 = 300\\text{ g}$ teljes tömeget jelent, tehát $400 - 300 = \\mathbf{100\\text{ g}}$ víz párolgott el.`,
      questionTypeBadge: 'Bepárlás',
    },
    {
      id: 'sztobb8-m-9',
      question: `$200\\,000\\text{ Ft}$-ot helyezünk el a bankban évi $5\\%$-os kamatos kamatra. Mennyi pénzünk lesz $2$ év múlva?`,
      options: ['$220\\,000\\text{ Ft}$', '$220\\,500\\text{ Ft}$', '$210\\,500\\text{ Ft}$', '$225\\,000\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `$200\\,000 \\cdot 1{,}05^2 = 200\\,000 \\cdot 1{,}1025 = \\mathbf{220\\,500\\text{ Ft}}$.`,
      questionTypeBadge: 'Kamatos kamat',
    },
    {
      id: 'sztobb8-m-10',
      question: `Egy osztályban a fiúk száma $50\\%$-kal több a lányok számánál. Az osztály tanulóinak hány százaléka lány?`,
      options: ['$33{,}3\\%$', '$45\\%$', '$40\\%$', '$50\\%$'],
      correctAnswer: 2,
      explanation: `Ha a lányok száma $L$, a fiúké $1{,}5 L$, összesen $2{,}5 L$ diák van. A lányok aránya $\\frac{L}{2{,}5 L} = \\frac{1}{2{,}5} = 0{,}40 = \\mathbf{40\\%}$.`,
      questionTypeBadge: 'Arány és százalék',
    },
  ],

  hard: [
    {
      id: 'sztobb8-h-1',
      question: `Hány gramm $20\\%$-os és hány gramm $50\\%$-os cukoroldatot kell összekeverni, hogy $300\\text{ gramm}$ $30\\%$-os oldatot kapjunk?`,
      options: [
        '$200\\text{ g}$ ($20\\%$-os) és $100\\text{ g}$ ($50\\%$-os)',
        '$150\\text{ g}$ ($20\\%$-os) és $150\\text{ g}$ ($50\\%$-os)',
        '$100\\text{ g}$ ($20\\%$-os) és $200\\text{ g}$ ($50\\%$-os)',
        '$250\\text{ g}$ ($20\\%$-os) és $50\\text{ g}$ ($50\\%$-os)',
      ],
      correctAnswer: 0,
      explanation: `Az oldott cukor egyenlete: $0{,}20x + 0{,}50(300 - x) = 0{,}30 \\cdot 300 \\implies -0{,}30x + 150 = 90 \\implies x = \\mathbf{200\\text{ g}}$, a másik oldat $300 - 200 = \\mathbf{100\\text{ g}}$.`,
      questionTypeBadge: 'Keverési egyenlet',
      figure: (
        <SolutionMixingDiagram
          title="Két cukoroldat keverése 300 g 30%-osra"
          left={{ label: '20%-os oldat', mass: '? g', percent: '20%-os', solute: '?' }}
          right={{ label: '50%-os oldat', mass: '(300 − x) g', percent: '50%-os', solute: '0,5(300−x)' }}
          result={{ label: 'Keverék', mass: '300 g', percent: '30%-os', solute: '90 g cukor' }}
          hideUnknown
          unknownTarget="left"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sztobb8-h-2',
      question: `Egy friss gyümölcs $80\\%$ vizet tartalmaz. Szárítás után az aszalt gyümölcs víztartalma $20\\%$-ra csökken. Hány kg aszalt gyümölcsöt kapunk $100\\text{ kg}$ friss gyümölcsből?`,
      options: ['$20\\text{ kg}$', '$40\\text{ kg}$', '$25\\text{ kg}$', '$50\\text{ kg}$'],
      correctAnswer: 2,
      explanation: `A szárazanyag változatlan! $100\\text{ kg}$ friss gyümölcsben $20\\text{ kg}$ a szárazanyag ($20\\%$). Az aszalt gyümölcsben ez a $80\\%$-ot teszi ki, tehát $20 : 0{,}80 = \\mathbf{25\\text{ kg}}$.`,
      questionTypeBadge: 'Szárazanyag-megmaradás',
      figure: (
        <DryMatterBalance
          title="100 kg friss gyümölcs aszalása"
          freshTotalLabel="100 kg friss gyümölcs"
          freshDryShort="20 kg"
          freshDryLabel="20 kg szárazanyag (20%)"
          freshWaterLabel="80 kg víz (80%)"
          driedDryShort="80%"
          driedWaterShort="20%"
          hideUnknown
          maxWidth={400}
        />
      ),
    },
    {
      id: 'sztobb8-h-3',
      question: `Egy kereskedő az áruira olyan kikiáltási árat határoz meg, hogy a $20\\%$-os engedmény megadása után is $10\\%$ haszna legyen. Hány százalékkal tette a beszerzési ár fölé a kikiáltási árat?`,
      options: ['$30\\%$', '$37{,}5\\%$', '$35\\%$', '$40\\%$'],
      correctAnswer: 1,
      explanation: `Legyen a beszerzési ár $100$. Az elvárt eladási ár $110$. Ha ez a kikiáltási ár $80\\%$-a, akkor $K = 110 : 0{,}80 = 137{,}5$, vagyis **$\\mathbf{37{,}5\\%}$-kal** emelt.`,
      questionTypeBadge: 'Árrés és haszon',
    },
    {
      id: 'sztobb8-h-4',
      question: `Ha egy számot megnövelünk $25\\%$-kal, majd a kapott számot csökkentjük $x\\%$-kal, és pontosan visszakapjuk az eredeti számot, mennyi az $x$?`,
      options: ['$25$', '$15$', '$18$', '$20$'],
      correctAnswer: 3,
      explanation: `$1{,}25 \\cdot \\left(1 - \\frac{x}{100}\\right) = 1 \\implies 1 - \\frac{x}{100} = \\frac{1}{1{,}25} = 0{,}80 \\implies x = \\mathbf{20}$.`,
      questionTypeBadge: 'Inverz változás',
    },
    {
      id: 'sztobb8-h-5',
      question: `Egy tőke $2$ év alatt évi azonos kamatos kamattal összesen $21\\%$-ot növekedett. Hány százalékos volt az éves kamatláb?`,
      options: ['$10\\%$', '$10{,}5\\%$', '$11\\%$', '$9{,}5\\%$'],
      correctAnswer: 0,
      explanation: `$(1 + r)^2 = 1{,}21 \\implies 1 + r = 1{,}10 \\implies r = 0{,}10 = \\mathbf{10\\%}$.`,
      questionTypeBadge: 'Kamatos kamat visszafelé',
    },
    {
      id: 'sztobb8-h-6',
      question: `Egy $20\\,000\\text{ Ft}$-os télikabát árát két egymást követő hónapban ugyanannyiszor ugyanannyi százalékkal csökkentették, így végül $12\\,800\\text{ Ft}$ lett az ára. Hány százalékos volt egy-egy árcsökkentés?`,
      options: ['$18\\%$', '$20\\%$', '$16\\%$', '$25\\%$'],
      correctAnswer: 1,
      explanation: `A két lépés összetett szorzója $\\frac{12\\,800}{20\\,000} = 0{,}64$. Mivel $k^2 = 0{,}64$, egy lépés szorzója $k = 0{,}80$, ami **$\\mathbf{20\\%}$-os** csökkentés.`,
      questionTypeBadge: 'Egyenlő árcsökkentések',
    },
    {
      id: 'sztobb8-h-7',
      question: `Egy téglalap hosszát $25\\%$-kal megnöveljük, szélességét pedig $12\\%$-kal csökkentjük. Hány százalékkal változik meg a téglalap területe?`,
      options: ['$+13\\%$', '$+8\\%$', '$+10\\%$', '$+12\\%$'],
      correctAnswer: 2,
      explanation: `Az új terület szorzója $1{,}25 \\cdot 0{,}88 = 1{,}10$, tehát a terület **$\\mathbf{10\\%}$-kal nő**.`,
      questionTypeBadge: 'Terület szorzója',
    },
    {
      id: 'sztobb8-h-8',
      question: `$60\\text{ kg}$ friss gomba $90\\%$ vizet tartalmaz. Hány kilogramm víz párolog el belőle szárítás közben, ha a szárított gomba víztartalma már csak $40\\%$?`,
      options: ['$45\\text{ kg}$', '$54\\text{ kg}$', '$40\\text{ kg}$', '$50\\text{ kg}$'],
      correctAnswer: 3,
      explanation: `A szárazanyag $60 \\cdot 0{,}10 = 6\\text{ kg}$. A szárított gombában ez $100\\% - 40\\% = 60\\%$-ot tesz ki, így a szárított gomba tömege $6 : 0{,}60 = 10\\text{ kg}$. Az elpárolgott víz: $60 - 10 = \\mathbf{50\\text{ kg}}$.`,
      questionTypeBadge: 'Szárazanyag és veszteség',
    },
    {
      id: 'sztobb8-h-9',
      question: `Egy $30\\,000\\text{ Ft}$-os dzsekit két áruházban kétféleképpen áraznak le: az $1$. áruház előbb $20\\%$-ot enged, majd levon egy $3000\\text{ Ft}$-os kupont; a $2$. áruház előbb vonja le a $3000\\text{ Ft}$-os kupont, majd ad $20\\%$ kedvezményt. Melyik áruházban olcsóbb a dzseki, és mennyivel?`,
      options: [
        'Az $1$. áruházban $600\\text{ Ft}$-tal olcsóbb',
        'A $2$. áruházban $600\\text{ Ft}$-tal olcsóbb',
        'Mindkét áruházban pontosan $21\\,000\\text{ Ft}$',
        'Az $1$. áruházban $300\\text{ Ft}$-tal olcsóbb',
      ],
      correctAnswer: 0,
      explanation: `Az $1$. áruházban: $30\\,000 \\cdot 0{,}80 - 3000 = 24\\,000 - 3000 = 21\\,000\\text{ Ft}$. A $2$. áruházban: $(30\\,000 - 3000) \\cdot 0{,}80 = 27\\,000 \\cdot 0{,}80 = 21\\,600\\text{ Ft}$. Az $1$. áruházban **$600\\text{ Ft}$-tal olcsóbb**.`,
      questionTypeBadge: 'Kupon és kedvezmény sorrendje',
    },
    {
      id: 'sztobb8-h-10',
      question: `$150\\text{ g}$ $10\\%$-os sóoldathoz hány gramm $30\\%$-os sóoldatot kell önteni, hogy a keverék pontosan $22\\%$-os legyen?`,
      options: ['$200\\text{ g}$', '$225\\text{ g}$', '$250\\text{ g}$', '$180\\text{ g}$'],
      correctAnswer: 1,
      explanation: `Az oldott só egyenlete: $150 \\cdot 0{,}10 + 0{,}30x = 0{,}22(150 + x) \\implies 15 + 0{,}30x = 33 + 0{,}22x \\implies 0{,}08x = 18 \\implies x = \\mathbf{225\\text{ g}}$.`,
      questionTypeBadge: 'Ismeretlen tömegű oldat',
    },
  ],

  cheatSheets: [
    {
      title: 'Egymást követő változások és szorzó-módszer',
      items: [
        'Növekedés $+p\\%$ → szorzó: $1 + \\frac{p}{100}$ (pl. $+20\\% \\to \\cdot 1{,}20$).',
        'Csökkenés $-p\\%$ → szorzó: $1 - \\frac{p}{100}$ (pl. $-20\\% \\to \\cdot 0{,}80$).',
        'Két lépés együtt: $k = k_1 \\cdot k_2$. Például $+20\\%$ majd $-20\\% \\implies 1{,}2 \\cdot 0{,}8 = 0{,}96$ ($-4\\%$).',
        'Visszaszámolás az eredetire: $A = A_{\\text{végső}} : (k_1 \\cdot k_2)$.',
      ],
    },
    {
      title: 'Geometria, kamatos kamat és bolti akciók',
      items: [
        'Téglalap területe: $T_{\\text{új}} = k_a \\cdot k_b \\cdot T$. Változatlan területhez $k_a \\cdot k_b = 1$.',
        'Kocka térfogata: $+10\\%$ él $\\implies 1{,}1^3 = 1{,}331 \\implies +33{,}1\\%$ térfogat.',
        'Kamatos kamat $n$ évre: $T_n = T_0 \\cdot (1 + r)^n$.',
        '„$m$-et fizet, $n$-et vihet” kedvezmény: $\\frac{n - m}{n} \\cdot 100\\%$ (pl. „2-t fizet, 3-at vihet” $\\approx 33{,}3\\%$).',
        'Kereskedői árrés: a kedvezmény a kikiáltási árból, a haszon a beszerzési árból számítandó.',
      ],
    },
    {
      title: 'Oldatok keverése és hígítása',
      items: [
        'Töménység: $\\frac{m_{\\text{oldott anyag}}}{m_{\\text{teljes oldat}}} \\cdot 100\\%$.',
        'Hígításkor / bepárláskor (csak víz változik): az oldott anyag tömege ÁLLANDÓ.',
        'Keveréskor: $m_1 \\cdot \\frac{p_1}{100} + m_2 \\cdot \\frac{p_2}{100} = (m_1 + m_2) \\cdot \\frac{p_{\\text{új}}}{100}$.',
      ],
    },
    {
      title: 'Szárazanyag-megmaradás és OH 6. feladat',
      items: [
        'Aszalás / szárítás közben a szárazanyag tömege VÁLTOZATLAN, csak a víz csökken.',
        'Lépések: (1) szárazanyag kg-ban, (2) új szárazanyag-% $= 100\\% - \\text{új víz\\%}$, (3) osztás.',
        'OH 6. feladatban mindig írd le az alapot, minden köztes lépést mértékegységgel és a válaszmondatot!',
      ],
    },
  ],
};
