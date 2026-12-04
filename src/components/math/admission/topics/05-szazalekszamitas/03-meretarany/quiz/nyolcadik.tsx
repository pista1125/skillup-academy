import type { PracticeQuizSet } from '../../../../types';
import { FloorPlanCompare, MapScaleRuler, ZoomScaleCard } from '../figures';

/**
 * 5.3 Méretarány, térkép – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Kicsinyítés (1 : M) és nagyítás (M : 1), a méretarány meghatározása,
 * két térkép összehasonlítása, valamint az alaprajzok területaránya (1 : k²).
 */

export const meretaranyQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'meret8-e-1',
      question: `Mit jelent a $25 : 1$ méretarány egy műszaki rajzon?`,
      options: [
        'A rajz $25$-ször nagyobb a valóságnál (nagyítás).',
        'A valóság $25$-ször nagyobb a rajznál (kicsinyítés).',
        '$25\\text{ cm}$ a rajzon $1\\text{ m}$ a valóságban.',
        'A rajz területe $25$-szöröse a valóságnak.',
      ],
      correctAnswer: 0,
      explanation: `A méretarány mindig **Rajz : Valóság** sorrendű. A $25 : 1$ nagyítás, tehát a rajz minden hossza $25$-szöröse a valós hossznak.`,
      questionTypeBadge: 'Nagyítás jelentése',
    },
    {
      id: 'meret8-e-2',
      question: `Két település távolsága egy térképen $4\\text{ cm}$, a valóságban pedig $8\\text{ km}$. Mi ennek a térképnek a méretaránya?`,
      options: ['$1 : 2000$', '$1 : 20\\,000$', '$1 : 200\\,000$', '$1 : 2\\,000\\,000$'],
      correctAnswer: 2,
      explanation: `Váltsuk a $8\\text{ km}$-t centiméterbe: $8\\text{ km} = 800\\,000\\text{ cm}$. A méretarány: $4 : 800\\,000 = 1 : 200\\,000$.`,
      questionTypeBadge: 'Méretarány keresése',
    },
    {
      id: 'meret8-e-3',
      question: `Egy apró alkatrész valós hossza $3{,}5\\text{ mm}$. Hány **centiméter** hosszú lesz egy $10 : 1$ nagyítású rajzon?`,
      options: ['$0{,}35\\text{ cm}$', '$35\\text{ cm}$', '$350\\text{ mm}$', '$3{,}5\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `$10 : 1$ nagyításnál a valós hosszt $10$-zel szorozzuk: $3{,}5\\text{ mm} \\cdot 10 = 35\\text{ mm} = 3{,}5\\text{ cm}$.`,
      questionTypeBadge: 'Nagyítás',
      figure: (
        <ZoomScaleCard
          mode="enlarge"
          enlargeScale="10 : 1"
          enlargeRealLabel="Valóság: 3,5 mm"
          enlargeDrawingLabel="Rajz: ?"
          hideUnknown="drawing"
        />
      ),
    },
    {
      id: 'meret8-e-4',
      question: `Egy $1 : 250\\,000$ méretarányú térképen két város $6\\text{ cm}$-re van egymástól. Hány kilométer a valós távolságuk?`,
      options: ['$12\\text{ km}$', '$15\\text{ km}$', '$25\\text{ km}$', '$150\\text{ km}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ cm} \\leftrightarrow 250\\,000\\text{ cm} = 2{,}5\\text{ km}$. Így $6\\text{ cm}$ a valóságban $6 \\cdot 2{,}5 = 15\\text{ km}$.`,
      questionTypeBadge: 'Térképszámítás',
    },
    {
      id: 'meret8-e-5',
      question: `Egy $1 : 100$ méretarányú alaprajzon $1\\text{ cm}^2$ terület hány négyzetméternek felel meg a valóságban?`,
      options: ['$1\\text{ m}^2$', '$10\\text{ m}^2$', '$100\\text{ m}^2$', '$10\\,000\\text{ m}^2$'],
      correctAnswer: 0,
      explanation: `$1 : 100$ léptékben $1\\text{ cm}$ a rajzon $1\\text{ m}$ a valóságban, ezért egy $1\\text{ cm} \\times 1\\text{ cm}$-es négyzet valójában $1\\text{ m} \\times 1\\text{ m} = 1\\text{ m}^2$ területű.`,
      questionTypeBadge: 'Területarány',
    },
    {
      id: 'meret8-e-6',
      question: `Egy kerékpárút az $1 : 50\\,000$-es térképen $8\\text{ cm}$ hosszú. Hány centiméter hosszú ugyanez az út egy $1 : 100\\,000$-es térképen?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A második térképen kétszer akkora az $M$ szám ($100\\,000$ a $50\\,000$ helyett), így a rajz kétszer jobban kicsinyít: a szakasz feleakkora, $8 : 2 = 4\\text{ cm}$ lesz.`,
      questionTypeBadge: 'Két térkép',
    },
    {
      id: 'meret8-e-7',
      question: `Két állomás valós távolsága $22{,}5\\text{ km}$. Hány centiméterre lesznek egymástól egy $1 : 150\\,000$ méretarányú térképen?`,
      options: ['$12\\text{ cm}$', '$13{,}5\\text{ cm}$', '$15\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$22{,}5\\text{ km} = 2\\,250\\,000\\text{ cm}$. Osztva $150\\,000$-rel: $\\frac{2\\,250\\,000}{150\\,000} = \\frac{225}{15} = 15\\text{ cm}$.`,
      questionTypeBadge: 'Valóságból térképre',
    },
    {
      id: 'meret8-e-8',
      question: `Egy $20 : 1$ nagyítású biológiai rajzon egy bogár hossza $8\\text{ cm}$. Hány milliméter a bogár valós hossza?`,
      options: ['$0{,}4\\text{ mm}$', '$1{,}6\\text{ mm}$', '$2{,}5\\text{ mm}$', '$4\\text{ mm}$'],
      correctAnswer: 3,
      explanation: `$8\\text{ cm} = 80\\text{ mm}$. Mivel $20 : 1$ a nagyítás, a valós méret $80 : 20 = 4\\text{ mm}$.`,
      questionTypeBadge: 'Nagyítás',
    },
    {
      id: 'meret8-e-9',
      question: `Egy szoba alaprajzán egy $10\\text{ m}$-es fal hossza $5\\text{ cm}$. Mi az alaprajz méretaránya?`,
      options: ['$1 : 20$', '$1 : 200$', '$1 : 500$', '$1 : 2000$'],
      correctAnswer: 1,
      explanation: `$10\\text{ m} = 1000\\text{ cm}$. A méretarány: $5 : 1000 = 1 : 200$.`,
      questionTypeBadge: 'Méretarány keresése',
    },
    {
      id: 'meret8-e-10',
      question: `Ha egy alaprajzon a hosszúságok méretaránya $1 : 50$, akkor milyen arányban áll egymással az alaprajz és a valós szoba **területe**?`,
      options: ['$1 : 50$', '$1 : 100$', '$1 : 2500$', '$1 : 5000$'],
      correctAnswer: 2,
      explanation: `Ha a hosszúságok aránya $1 : k$, a területek aránya $1 : k^2$, tehát $1 : 50^2 = 1 : 2500$.`,
      questionTypeBadge: 'Területarány',
    },
  ],

  medium: [
    {
      id: 'meret8-m-1',
      question: `Egy térképen két város távolsága $2{,}5\\text{ cm}$, a valóságban $15\\text{ km}$. Határozd meg a térkép méretarányát!`,
      options: ['$1 : 60\\,000$', '$1 : 300\\,000$', '$1 : 600\\,000$', '$1 : 750\\,000$'],
      correctAnswer: 2,
      explanation: `$15\\text{ km} = 1\\,500\\,000\\text{ cm}$. Az arány: $2{,}5 : 1\\,500\\,000 = 5 : 3\\,000\\,000 = 1 : 600\\,000$.`,
      questionTypeBadge: 'Méretarány keresése',
      figure: (
        <MapScaleRuler
          pointA="A"
          pointB="B"
          scaleLabel="?"
          mapDistanceLabel="2,5 cm"
          realDistanceLabel="15 km"
          rulerTicks={['0', '1', '2', '2,5 cm']}
          hideUnknown="scale"
        />
      ),
    },
    {
      id: 'meret8-m-2',
      question: `Egy $0{,}4\\text{ mm}$ vastagságú alkatrészt a műszaki rajzon $2{,}4\\text{ cm}$ vastagnak ábrázoltak. Milyen nagyítású a rajz?`,
      options: ['$6 : 1$', '$15 : 1$', '$40 : 1$', '$60 : 1$'],
      correctAnswer: 3,
      explanation: `Hozzuk azonos mértékegységre: $2{,}4\\text{ cm} = 24\\text{ mm}$. A $\\text{Rajz} : \\text{Valóság}$ arány: $24 : 0{,}4 = 240 : 4 = 60 : 1$.`,
      questionTypeBadge: 'Nagyítás keresése',
    },
    {
      id: 'meret8-m-3',
      question: `Egy túraútvonal az $1 : 40\\,000$-es térképen $15\\text{ cm}$ hosszú. Hány centiméter hosszú ugyanez az útvonal egy $1 : 120\\,000$-es térképen?`,
      options: ['$5\\text{ cm}$', '$7{,}5\\text{ cm}$', '$10\\text{ cm}$', '$45\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A második térképen $120\\,000 : 40\\,000 = 3$-szor nagyobb az $M$ szám, ezért ugyanaz a táv $3$-szor rövidebb rajta: $15 : 3 = 5\\text{ cm}$.`,
      questionTypeBadge: 'Két térkép',
    },
    {
      id: 'meret8-m-4',
      question: `Egy $1 : 200$ méretarányú alaprajzon egy szoba területe $12\\text{ cm}^2$. Hány négyzetméter a szoba valós területe?`,
      options: ['$24\\text{ m}^2$', '$48\\text{ m}^2$', '$240\\text{ m}^2$', '$480\\text{ m}^2$'],
      correctAnswer: 1,
      explanation: `$1 : 200$ esetén $1\\text{ cm} \\leftrightarrow 2\\text{ m}$, így a területarány $1\\text{ cm}^2 \\leftrightarrow 2^2 = 4\\text{ m}^2$. A valós terület tehát $12 \\cdot 4 = 48\\text{ m}^2$ (és nem $24\\text{ m}^2$!).`,
      questionTypeBadge: 'Területarány',
      figure: (
        <FloorPlanCompare
          title="Szoba területe"
          scaleLabel="1 : 200"
          planWidthLabel="4 cm"
          planHeightLabel="3 cm"
          realWidthLabel="?"
          realHeightLabel="?"
          planAreaLabel="12 cm²"
          realAreaLabel="?"
          showAreaRatio={true}
          hideUnknown="area"
        />
      ),
    },
    {
      id: 'meret8-m-5',
      question: `Ugyanaz az út egy $1 : 60\\,000$-es térképen $10\\text{ cm}$, egy másik térképen pedig $4\\text{ cm}$ hosszú. Mi a második térkép méretaránya?`,
      options: ['$1 : 24\\,000$', '$1 : 120\\,000$', '$1 : 150\\,000$', '$1 : 240\\,000$'],
      correctAnswer: 2,
      explanation: `A valós távolság: $10 \\cdot 60\\,000 = 600\\,000\\text{ cm} = 6\\text{ km}$. A második térképen: $4 : 600\\,000 = 1 : 150\\,000$.`,
      questionTypeBadge: 'Két térkép',
    },
    {
      id: 'meret8-m-6',
      question: `Egy $15 : 1$ nagyítású rajzon egy négyzet alakú mikrochip oldalhossza $6\\text{ cm}$. Hány $\\text{mm}^2$ a mikrochip **valós területe**?`,
      options: ['$16\\text{ mm}^2$', '$24\\text{ mm}^2$', '$36\\text{ mm}^2$', '$60\\text{ mm}^2$'],
      correctAnswer: 0,
      explanation: `A rajzon az oldal $6\\text{ cm} = 60\\text{ mm}$. A valós oldalhossz: $60 : 15 = 4\\text{ mm}$. Így a valós terület: $4 \\cdot 4 = 16\\text{ mm}^2$.`,
      questionTypeBadge: 'Nagyítás és terület',
    },
    {
      id: 'meret8-m-7',
      question: `Egy park valós területe $1800\\text{ m}^2$. Hány $\\text{cm}^2$ lesz a területe egy $1 : 300$ méretarányú helyszínrajzon?`,
      options: ['$6\\text{ cm}^2$', '$20\\text{ cm}^2$', '$60\\text{ cm}^2$', '$200\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation: `$1 : 300$ esetén $1\\text{ cm} \\leftrightarrow 3\\text{ m}$, így $1\\text{ cm}^2 \\leftrightarrow 3^2 = 9\\text{ m}^2$. A helyszínrajzon a terület: $1800 : 9 = 200\\text{ cm}^2$.`,
      questionTypeBadge: 'Területarány',
    },
    {
      id: 'meret8-m-8',
      question: `Egy $1 : 25\\,000$ méretarányú térképen egy ösvény $64\\text{ mm}$ hosszú. Hány kilométer a valóságban?`,
      options: ['$0{,}16\\text{ km}$', '$1{,}6\\text{ km}$', '$2{,}56\\text{ km}$', '$16\\text{ km}$'],
      correctAnswer: 1,
      explanation: `$64\\text{ mm} = 6{,}4\\text{ cm}$. A valós hossz: $6{,}4 \\cdot 25\\,000 = 160\\,000\\text{ cm} = 1{,}6\\text{ km}$.`,
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'meret8-m-9',
      question: `Egy $1 : 50\\,000$ léptékű térképen két állomás $18\\text{ cm}$-re van egymástól. Hány perc alatt ér át egy jármű $36\\text{ km/h}$ átlagsebességgel?`,
      options: ['$15\\text{ perc}$', '$20\\text{ perc}$', '$25\\text{ perc}$', '$30\\text{ perc}$'],
      correctAnswer: 0,
      explanation: `Valós táv: $18 \\cdot 0{,}5 = 9\\text{ km}$. A menetidő: $\\frac{9}{36} = \\frac{1}{4}\\text{ óra} = 15\\text{ perc}$.`,
      questionTypeBadge: 'Térkép és sebesség',
    },
    {
      id: 'meret8-m-10',
      question: `Melyik állítás **HAMIS** a méretaránnyal kapcsolatban?`,
      options: [
        'Ha egy rajzon $20 : 1$ a méretarány, akkor a rajz $20$-szor nagyobb a valóságnál.',
        'Ugyanaz az út az $1 : 200\\,000$-es térképen negyedolyan hosszú, mint az $1 : 50\\,000$-esen.',
        'Egy $1 : 100$-as alaprajzon egy $10\\text{ cm}^2$-es terület valós párja $10\\text{ m}^2$.',
        'Ha az alaprajz méretaránya $1 : 50$, akkor a valós terület az alaprajzi terület $50$-szerese.',
      ],
      correctAnswer: 3,
      explanation: `A területek aránya nem $1 : 50$, hanem $1 : 50^2 = 1 : 2500$, tehát a valós terület az alaprajzi terület $2500$-szorosa!`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],

  hard: [
    {
      id: 'meret8-h-1',
      question: `Egy téglalap alakú telek területe az alaprajzon $16\\text{ cm}^2$, a valóságban pedig $400\\text{ m}^2$. Mi az alaprajz méretaránya?`,
      options: ['$1 : 25$', '$1 : 250$', '$1 : 500$', '$1 : 2500$'],
      correctAnswer: 2,
      explanation: `Az alaprajz $1\\text{ cm}^2$-e a valóságban $400 : 16 = 25\\text{ m}^2$-nek felel meg. Mivel $\\sqrt{25} = 5$, ezért $1\\text{ cm} \\leftrightarrow 5\\text{ m} = 500\\text{ cm}$, vagyis a méretarány $1 : 500$.`,
      questionTypeBadge: 'Területből méretarány',
    },
    {
      id: 'meret8-h-2',
      question: `Egy $1 : 10\\,000$ méretarányú térképen egy téglalap alakú szántóföld oldalai $4\\text{ cm}$ és $5\\text{ cm}$. Hány **hektár** a szántóföld valós területe? ($1\\text{ ha} = 10\\,000\\text{ m}^2$)`,
      options: ['$2\\text{ ha}$', '$20\\text{ ha}$', '$200\\text{ ha}$', '$0{,}2\\text{ ha}$'],
      correctAnswer: 1,
      explanation: `$1 : 10\\,000$ léptékben $1\\text{ cm} \\leftrightarrow 100\\text{ m}$, így a valós oldalak $400\\text{ m}$ és $500\\text{ m}$. A terület: $400 \\cdot 500 = 200\\,000\\text{ m}^2 = 20\\text{ ha}$.`,
      questionTypeBadge: 'Terület és hektár',
    },
    {
      id: 'meret8-h-3',
      question: `Két falu közötti távolság egy $1 : 100\\,000$-es térképen $12\\text{ cm}$-rel hosszabb, mint egy $1 : 250\\,000$-es térképen. Hány kilométer a két falu valós távolsága?`,
      options: ['$12\\text{ km}$', '$15\\text{ km}$', '$18\\text{ km}$', '$20\\text{ km}$'],
      correctAnswer: 3,
      explanation: `Legyen a valós távolság $d\\text{ km}$. Az $1 : 100\\,000$-es térképen $d\\text{ cm}$, az $1 : 250\\,000$-es térképen $\\frac{d}{2{,}5} = 0{,}4d\\text{ cm}$ hosszú. A különbség $d - 0{,}4d = 0{,}6d = 12 \\implies d = 20\\text{ km}$.`,
      questionTypeBadge: 'Két térkép egyenlettel',
    },
    {
      id: 'meret8-h-4',
      question: `Egy téglalap területe az $1 : 200$ léptékű alaprajzon $36\\text{ cm}^2$. Hány $\\text{cm}^2$ lenne ugyanannak a téglalapnak a területe egy $1 : 300$-as alaprajzon?`,
      options: ['$16\\text{ cm}^2$', '$24\\text{ cm}^2$', '$27\\text{ cm}^2$', '$54\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `Az első alaprajzon $1\\text{ cm}^2 \\leftrightarrow 4\\text{ m}^2$, így a valós terület $36 \\cdot 4 = 144\\text{ m}^2$. A második ($1 : 300$) alaprajzon $1\\text{ cm}^2 \\leftrightarrow 9\\text{ m}^2$, ezért a rajz területe $144 : 9 = 16\\text{ cm}^2$.`,
      questionTypeBadge: 'Két alaprajz területe',
    },
    {
      id: 'meret8-h-5',
      question: `Egy alkatrész $25 : 1$ nagyítású műszaki rajzán a hossza $10\\text{ cm}$. Hány **milliméter** hosszú ugyanez az alkatrész egy $1 : 2$ méretarányú (kicsinyített) katalógusrajzon?`,
      options: ['$1\\text{ mm}$', '$2\\text{ mm}$', '$4\\text{ mm}$', '$8\\text{ mm}$'],
      correctAnswer: 1,
      explanation: `Először a valós méret: $10\\text{ cm} = 100\\text{ mm}$, így a valóságban $100 : 25 = 4\\text{ mm}$. A $1 : 2$ kicsinyített rajzon ennek a fele: $4 : 2 = 2\\text{ mm}$.`,
      questionTypeBadge: 'Nagyítás és kicsinyítés',
    },
    {
      id: 'meret8-h-6',
      question: `Egy $1 : 50$ méretarányú alaprajzon egy téglalap alakú szoba oldalai $10\\text{ cm}$ és $8\\text{ cm}$. Mennyibe kerül a szoba padlójának burkolása, ha $1\\text{ m}^2$ burkolat ára $4500\\text{ Ft}$?`,
      options: ['$45\\,000\\text{ Ft}$', '$72\\,000\\text{ Ft}$', '$90\\,000\\text{ Ft}$', '$180\\,000\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `Valós oldalak: $10 \\cdot 0{,}5 = 5\\text{ m}$ és $8 \\cdot 0{,}5 = 4\\text{ m}$. A szoba területe $5 \\cdot 4 = 20\\text{ m}^2$. A burkolás költsége: $20 \\cdot 4500 = 90\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Alaprajz és költség',
    },
    {
      id: 'meret8-h-7',
      question: `Egy $1 : 100\\,000$-es térképen $A$ és $B$ város $36\\text{ cm}$-re van egymástól. Reggel $8{:}00$-kor elindul két kerékpáros $A$-ból és $B$-ből egymással szemben $15\\text{ km/h}$ és $9\\text{ km/h}$ sebességgel. Hány órakor találkoznak?`,
      options: ['$9{:}30$-kor', '$9{:}45$-kor', '$10{:}00$-kor', '$10{:}15$-kor'],
      correctAnswer: 0,
      explanation: `Valós távolság: $36\\text{ km}$. Közeledési sebességük $15 + 9 = 24\\text{ km/h}$, így $\\frac{36}{24} = 1{,}5\\text{ óra} = 1\\text{ óra } 30\\text{ perc}$ múlva, vagyis $9{:}30$-kor találkoznak.`,
      questionTypeBadge: 'Térkép és találkozás',
    },
    {
      id: 'meret8-h-8',
      question: `Egy mikroszkópos felvételen $400 : 1$ nagyításban egy sejt átmérője $12\\text{ mm}$. Hány **centiméter** lenne ugyanennek a sejtnek az átmérője egy $1000 : 1$ nagyítású ábrán?`,
      options: ['$1{,}5\\text{ cm}$', '$2{,}4\\text{ cm}$', '$2{,}5\\text{ cm}$', '$3\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A sejt valós átmérője $\\frac{12}{400} = 0{,}03\\text{ mm}$. Az $1000 : 1$-es ábrán: $0{,}03 \\cdot 1000 = 30\\text{ mm} = 3\\text{ cm}$ (vagy arányosan: $12 \\cdot \\frac{1000}{400} = 30\\text{ mm} = 3\\text{ cm}$).`,
      questionTypeBadge: 'Két nagyítás',
    },
    {
      id: 'meret8-h-9',
      question: `Egy $1 : 200\\,000$ méretarányú térképen két város közötti út $15\\text{ cm}$. Egy utazó az út első $\\frac{2}{5}$ részét gyalog ($6\\text{ km/h}$), a maradékot busszal ($54\\text{ km/h}$) teszi meg. Mennyi a teljes menetideje?`,
      options: ['$2\\text{ óra } 15\\text{ perc}$', '$2\\text{ óra } 20\\text{ perc}$', '$2\\text{ óra } 30\\text{ perc}$', '$2\\text{ óra } 40\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Valós távolság: $15 \\cdot 2 = 30\\text{ km}$. Gyalog: $30 \\cdot \\frac{2}{5} = 12\\text{ km}$, ideje $12 : 6 = 2\\text{ óra}$. Busszal: $30 - 12 = 18\\text{ km}$, ideje $\\frac{18}{54} = \\frac{1}{3}\\text{ óra} = 20\\text{ perc}$. Összesen $2\\text{ óra } 20\\text{ perc}$.`,
      questionTypeBadge: 'Térkép és utazás',
    },
    {
      id: 'meret8-h-10',
      question: `Egy lakásról először $1 : 100$ léptékű, majd $1 : 50$ léptékű alaprajz készül. Hányszor **nagyobb területet** foglal el ugyanaz a lakás a papíron az $1 : 50$-es rajzon, mint az $1 : 100$-ason?`,
      options: ['$2$-szer', '$2{,}5$-szer', '$4$-szer', '$8$-szor'],
      correctAnswer: 2,
      explanation: `Az $1 : 50$-es alaprajzon minden fal $2$-szer hosszabb a papíron, mint az $1 : 100$-ason, így a papíron elfoglalt terület $2^2 = 4$-szer nagyobb lesz!`,
      questionTypeBadge: 'Területarány-logika',
    },
  ],

  cheatSheets: [
    {
      title: 'Kicsinyítés (1 : M) és nagyítás (M : 1)',
      items: [
        'Mindig **Rajz : Valóság** sorrendben olvasd a méretarányt!',
        'Kicsinyítés ($1 : M$): valós hossz $= \\text{rajz} \\cdot M$; rajzhossz $= \\text{valós} : M$.',
        'Nagyítás ($M : 1$): rajzhossz $= \\text{valós} \\cdot M$; valós hossz $= \\text{rajz} : M$.',
      ],
    },
    {
      title: 'Méretarány meghatározása és két térkép',
      items: [
        'Méretarány keresésekor **előbb hozd azonos mértékegységre** (pl. $\\text{cm}$), utána egyszerűsíts $1 : M$ vagy $M : 1$ alakra!',
        '$1\\text{ km} = 1000\\text{ m} = 100\\,000\\text{ cm}$ ($5$ nulla!).',
        'Két térképen ugyanaz a valós út: $d_1 \\cdot M_1 = d_2 \\cdot M_2$ (nagyobb $M \\implies$ rövidebb szakasz).',
      ],
    },
    {
      title: 'Alaprajz területe: a 1 : k² szabály',
      items: [
        'Ha a hosszúságok méretaránya $1 : k$, a **területek** aránya **$1 : k^2$**!',
        'Mindig emlékezz: $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$ ($100^2$), és $1\\text{ ha} = 10\\,000\\text{ m}^2$.',
        'Gyors próba: számold ki, mennyit ér $1\\text{ cm}$ a valóságban (pl. $2\\text{ m}$), akkor $1\\text{ cm}^2 = 2^2 = 4\\text{ m}^2$!',
      ],
    },
  ],
};
