import type { ExamType, LessonBlock } from '../../../types';
import {
  FloorPlanCompare,
  GraphicScaleBarDiagram,
  MapScaleRuler,
  ScaleSanityCheckCard,
  TwoMapsCompare,
  UnitScaleLadder,
  ZoomScaleCard,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const meretaranyExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a méretarányos feladatok középpontjában a **térkép ↔ valóság kétirányú átszámítása**, a **$100\\,000\\text{ cm} = 1\\text{ km}$** és **$100\\text{ cm} = 1\\text{ m}$** átváltások biztos használata, a **grafikus léptékvonal** leolvasása, **két különböző térkép összevetése**, valamint az **egyszerű szoba- és telekalaprajzok** oldalhosszainak kiszámítása áll.`,
    typicalTasks: [
      'Mennyi a két város valós távolsága kilométerben, ha az $1 : 50\\,000$-es térképen $7{,}4\\text{ cm}$-re vannak egymástól?',
      'Hány centiméter lesz egy $18\\text{ km}$-es túraútvonal az $1 : 150\\,000$ méretarányú térképen?',
      'Egy $1 : 100$ léptékű alaprajz alapján mekkora a szoba valós kerülete vagy fér-e bele egy adott bútor?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a térképszámítás mellett megjelenik a **nagyítás** ($M : 1$, pl. $20 : 1$), a **méretarány meghatározása** adott távolságokból, **két különböző méretarányú térkép összehasonlítása** (fordított arányosság), valamint az alaprajzok **területaránya** ($1 : M^2$ — vigyázz, ne $1 : M$-mel számolj!).`,
    typicalTasks: [
      'A térképen $4{,}5\\text{ cm}$, a valóságban $18\\text{ km}$ a távolság — mi a térkép méretaránya?',
      'Egy $1 : 50\\,000$-es térképen $8\\text{ cm}$-es út hány $\\text{cm}$ egy $1 : 200\\,000$-es térképen?',
      'Egy $1 : 250$-es alaprajzon a telek területe $24\\text{ cm}^2$. Hány négyzetméter a valóságban?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Térképről valóságba és valóságból térképre',
    difficulty: 1,
    basedOn: 'Térképről a valóságra (szorzás)',
    problem: `a) Egy $1 : 50\\,000$ méretarányú turistatérképen két kilátó távolsága $7{,}6\\text{ cm}$. Hány kilométer ez a valóságban?
b) Két város légvonalbeli távolsága $36\\text{ km}$. Hány centiméterre vannak egymástól egy $1 : 300\\,000$ méretarányú térképen?`,
    steps: [
      {
        text: `**a)** Alkalmazzuk az *„$1\\text{ cm}$ mennyi a valóságban?”* módszert! Az $1 : 50\\,000$ léptéknél $1\\text{ cm}$ a térképen $50\\,000\\text{ cm}$-t jelent. Váltsuk át $\\text{km}$-be ($5$ nulla levágása, vagy osztás $100\\,000$-rel): $50\\,000\\text{ cm} = 0{,}5\\text{ km}$.`,
        figure: (
          <MapScaleRuler
            pointA="K₁"
            pointB="K₂"
            scaleLabel="1 : 50 000"
            mapDistanceLabel="7,6 cm"
            realDistanceLabel="?"
            rulerTicks={['0', '2', '4', '6', '7,6 cm']}
            scaleBarMid="1 km"
            scaleBarEnd="2 km"
          />
        ),
      },
      {
        text: `Szorozzuk meg a térképtávolságot: $7{,}6 \\cdot 0{,}5 = 3{,}8\\text{ km}$. (Ellenőrzés: $7{,}6 \\cdot 50\\,000 = 380\\,000\\text{ cm} = 3800\\text{ m} = 3{,}8\\text{ km}$.)`,
      },
      {
        text: `**b)** Váltsuk át a $36\\text{ km}$-t centiméterbe ($1\\text{ km} = 100\\,000\\text{ cm}$): $36\\text{ km} = 3\\,600\\,000\\text{ cm}$.`,
      },
      {
        text: `Osszuk el a léptékszámmal: $\\frac{3\\,600\\,000}{300\\,000} = \\frac{36}{3} = 12\\text{ cm}$. (Gyorsmódszerrel: $1\\text{ cm} \\leftrightarrow 3\\text{ km}$, így $36 : 3 = 12\\text{ cm}$.)`,
      },
    ],
    answer: `a) $3{,}8\\text{ km}$; b) $12\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Hosszúság-átváltások és léptékvonal leolvasása',
    difficulty: 1,
    basedOn: 'Hosszúság-átváltás a méretarányban (cm ↔ m ↔ km)',
    problem: `a) Egy $1 : 25\\,000$ méretarányú térképen hány **méternek** felel meg $1\\text{ cm}$, és hány $\\text{cm}$ a valóságban $1\\text{ km}$?
b) Egy térkép léptékvonalán $2\\text{ cm}$ hosszú szakasz fölött $1\\text{ km}$ áll. Mi ennek a térképnek a szám-méretaránya?`,
    steps: [
      {
        text: `**a)** Az $1 : 25\\,000$-es lépték azt jelenti, hogy $1\\text{ cm}$ a térképen $25\\,000\\text{ cm}$ a valóságban. Mivel $1\\text{ m} = 100\\text{ cm}$, két nulla levágásával $25\\,000\\text{ cm} = 250\\text{ m}$.`,
        figure: <UnitScaleLadder highlightJump="cm-km" />,
      },
      {
        text: `$1\\text{ km} = 1000\\text{ m}$, amiben a $250\\text{ m}$ pontosan $1000 : 250 = 4$-szer van meg. Tehát $1\\text{ km}$-t ezen a térképen $4\\text{ cm}$ jelöl.`,
      },
      {
        text: `**b)** Ha $2\\text{ cm}$ a térképen $1\\text{ km} = 100\\,000\\text{ cm}$, akkor $1\\text{ cm}$ a térképen $100\\,000 : 2 = 50\\,000\\text{ cm}$, vagyis a méretarány $1 : 50\\,000$.`,
      },
    ],
    answer: `a) $1\\text{ cm} \\leftrightarrow 250\\text{ m}$, és $1\\text{ km} \\leftrightarrow 4\\text{ cm}$; b) $1 : 50\\,000$.`,
  },
  {
    type: 'example',
    title: 'Valóságból a térképre: bicikliút berajzolása',
    difficulty: 1,
    levels: HATODIK,
    basedOn: 'Valóságból a térképre (osztás) és a méretarány kiszámítása',
    problem: `Egy kerékpárút a valóságban $12{,}5\\text{ km}$ hosszú.
a) Hány centiméter hosszú szakasz jelöli ezt az utat egy $1 : 250\\,000$ méretarányú térképen?
b) Ugyanezen a térképen egy tó átmérője $1{,}4\\text{ cm}$. Hány méter a tó valós átmérője?`,
    steps: [
      {
        text: `**a)** Az $1 : 250\\,000$ méretaránynál $1\\text{ cm}$ a térképen $250\\,000\\text{ cm} = 2500\\text{ m} = 2{,}5\\text{ km}$ a valóságban.`,
      },
      {
        text: `A $12{,}5\\text{ km}$-hez osszunk $2{,}5$-del: $12{,}5 : 2{,}5 = 125 : 25 = 5\\text{ cm}$. (Ellenőrzés: $12{,}5\\text{ km} = 1\\,250\\,000\\text{ cm}$, és $1\\,250\\,000 : 250\\,000 = 5\\text{ cm}$.)`,
      },
      {
        text: `**b)** Térképről valóságra szorzunk: $1{,}4 \\cdot 2500\\text{ m} = 3500\\text{ m}$ ($= 3{,}5\\text{ km}$).`,
      },
    ],
    answer: `a) $5\\text{ cm}$; b) $3500\\text{ m}$.`,
  },
  {
    type: 'example',
    title: 'Grafikus léptékvonal és makett hossza',
    difficulty: 1,
    basedOn: 'Alaprajzok és a grafikus léptékvonal',
    problem: `a) Egy túratérkép grafikus léptékvonalán egy $4\\text{ cm}$-es szakaszhoz $2\\text{ km}$ tartozik. Hány kilométer a valóságban egy $7\\text{ cm}$-es térképi útvonal?
b) Egy $1 : 50$ méretarányú mozdonymakett hossza $36\\text{ cm}$. Hány méter hosszú az igazi mozdony?`,
    steps: [
      {
        text: `**a)** A léptékvonalról: $4\\text{ cm} \\leftrightarrow 2\\text{ km}$, tehát $1\\text{ cm} \\leftrightarrow 2 : 4 = 0{,}5\\text{ km}$ ($500\\text{ m}$).`,
        figure: <GraphicScaleBarDiagram />,
      },
      {
        text: `Így $7\\text{ cm}$ a valóságban $7 \\cdot 0{,}5 = 3{,}5\\text{ km}$.`,
      },
      {
        text: `**b)** Az $1 : 50$ kicsinyítésnél a valós mozdony $50$-szer hosszabb: $36\\text{ cm} \\cdot 50 = 1800\\text{ cm} = 18\\text{ m}$.`,
      },
    ],
    answer: `a) $3{,}5\\text{ km}$; b) $18\\text{ m}$.`,
  },
  {
    type: 'example',
    title: 'Nagyított műszaki és biológiai rajzok',
    difficulty: 1,
    basedOn: 'Kicsinyítés és nagyítás (makett, mikroszkóp: M : 1)',
    levels: NYOLCADIK,
    problem: `a) Egy biológiakönyvben egy hangya $15 : 1$ nagyítású rajza látható. Ha a hangya valós hossza $4\\text{ mm}$, hány **centiméter** hosszú a rajzon?
b) Egy óraalkatrész $20 : 1$ nagyítású műszaki rajzán egy fogaskerék átmérője $9\\text{ cm}$. Hány milliméter az alkatrész valós átmérője?`,
    steps: [
      {
        text: `**a)** A $15 : 1$ nagyítás azt jelenti, hogy a rajz $15$-ször nagyobb a valóságnál. Így a hangya hossza a rajzon: $4\\text{ mm} \\cdot 15 = 60\\text{ mm} = 6\\text{ cm}$.`,
        figure: (
          <ZoomScaleCard
            mode="enlarge"
            enlargeScale="15 : 1"
            enlargeRealLabel="Valóság: 4 mm"
            enlargeDrawingLabel="Rajz: ?"
            hideUnknown="drawing"
          />
        ),
      },
      {
        text: `**b)** Itt a rajzról lépünk vissza a valóságba, ezért $20$-szal **osztani** kell! Előbb váltsuk a rajz méretét $\\text{mm}$-be: $9\\text{ cm} = 90\\text{ mm}$.`,
      },
      {
        text: `Valós átmérő: $90\\text{ mm} : 20 = 4{,}5\\text{ mm}$.`,
      },
    ],
    answer: `a) $6\\text{ cm}$; b) $4{,}5\\text{ mm}$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Szoba alaprajza és bútor elhelyezése',
    difficulty: 2,
    basedOn: 'Alaprajzok és a grafikus léptékvonal',
    levels: HATODIK,
    problem: `Egy gyerekszoba $1 : 50$ méretarányú alaprajzán a szoba téglalap alakú: hossza $9\\text{ cm}$, szélessége $6{,}4\\text{ cm}$.
a) Hány méter hosszú és hány méter széles a szoba a valóságban?
b) Befér-e a rövidebb fal mellé egy $3\\text{ m}$ hosszú szekrénysor, ha az egyik sarokban még maradnia kell egy $40\\text{ cm}$ széles ajtónyílásnak?`,
    steps: [
      {
        text: `**a)** Az $1 : 50$ lépték szerint $1\\text{ cm}$ a rajzon $50\\text{ cm} = 0{,}5\\text{ m}$ a valóságban (vagyis $2\\text{ cm}$ ad $1\\text{ m}$-t).`,
        figure: (
          <FloorPlanCompare
            title="Gyerekszoba alaprajza"
            scaleLabel="1 : 50"
            planWidthLabel="9 cm"
            planHeightLabel="6,4 cm"
            realWidthLabel="?"
            realHeightLabel="?"
            hideUnknown="real"
          />
        ),
      },
      {
        text: `Valós hossz: $9 \\cdot 50 = 450\\text{ cm} = 4{,}5\\text{ m}$. Valós szélesség: $6{,}4 \\cdot 50 = 320\\text{ cm} = 3{,}2\\text{ m}$.`,
      },
      {
        text: `**b)** A rövidebb fal hossza $3{,}2\\text{ m} = 320\\text{ cm}$. A szekrénysor ($300\\text{ cm}$) és az ajtónyílás ($40\\text{ cm}$) együtt $300 + 40 = 340\\text{ cm}$-t igényelne, ami több, mint $320\\text{ cm}$ — tehát **nem fér be**!`,
      },
    ],
    answer: `a) $4{,}5\\text{ m}$ hosszú és $3{,}2\\text{ m}$ széles; b) nem fér be ($340\\text{ cm} > 320\\text{ cm}$).`,
  },
  {
    type: 'example',
    title: 'Térképes útvonal és túraidejének kiszámítása',
    difficulty: 2,
    basedOn: 'Térképről a valóságra (szorzás)',
    problem: `Egy $1 : 40\\,000$ méretarányú turistatérképen egy három szakaszból álló körtúra hossza $12\\text{ cm}$, $8{,}5\\text{ cm}$ és $9{,}5\\text{ cm}$.
a) Hány kilométer a teljes körtúra a valóságban?
b) Mennyi idő alatt teszi meg a csoport ezt a túrát, ha átlagosan $4\\text{ km/h}$ sebességgel gyalogolnak (pihenők nélkül)?`,
    steps: [
      {
        text: `**a)** Adjuk össze először a térképen mért szakaszokat: $12 + 8{,}5 + 9{,}5 = 30\\text{ cm}$.`,
      },
      {
        text: `Az $1 : 40\\,000$ méretarányban $1\\text{ cm}$ a valóságban $40\\,000\\text{ cm} = 400\\text{ m} = 0{,}4\\text{ km}$.`,
      },
      {
        text: `A teljes valós túratáv: $30 \\cdot 0{,}4 = 12\\text{ km}$ (ellenőrzés: $30 \\cdot 40\\,000 = 1\\,200\\,000\\text{ cm} = 12\\text{ km}$).`,
      },
      {
        text: `**b)** A menetidő $4\\text{ km/h}$ sebességgel: $t = \\frac{12}{4} = 3\\text{ óra}$.`,
      },
    ],
    answer: `a) $12\\text{ km}$; b) $3\\text{ óra}$.`,
  },
  {
    type: 'example',
    title: 'Két térkép összehasonlítása egyszerű léptékekkel (6. osztály)',
    difficulty: 2,
    levels: HATODIK,
    basedOn: 'Két különböző méretarányú térkép összehasonlítása',
    problem: `Két falu közötti erdei út egy $1 : 50\\,000$ méretarányú térképen $12\\text{ cm}$ hosszú.
a) Hány kilométer hosszú ez az út a valóságban?
b) Hány centiméter hosszú ugyanez az út egy $1 : 150\\,000$ méretarányú térképen?`,
    steps: [
      {
        text: `**a)** Az $1 : 50\\,000$-es térképen $1\\text{ cm} \\leftrightarrow 50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$. Ezért a valós táv: $12 \\cdot 0{,}5 = 6\\text{ km}$.`,
        figure: (
          <TwoMapsCompare
            realDistance="6 km"
            scale1="1 : 50 000"
            length1="12 cm"
            scale2="1 : 150 000"
            length2="4 cm"
          />
        ),
      },
      {
        text: `**b)** A második térképen ($1 : 150\\,000$) $1\\text{ cm} \\leftrightarrow 150\\,000\\text{ cm} = 1{,}5\\text{ km}$. Osztva: $6 : 1{,}5 = 4\\text{ cm}$.`,
      },
      {
        text: `*Gyors ellenőrzés:* a $150\\,000$ pontosan $3$-szor nagyobb az $50\\,000$-nél, ezért a térképi szakasz $3$-szor rövidebb: $12 : 3 = 4\\text{ cm}$.`,
      },
    ],
    answer: `a) $6\\text{ km}$; b) $4\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Méretarány meghatározása és két térkép összehasonlítása',
    difficulty: 2,
    basedOn: 'Valóságból a térképre (osztás) és a méretarány kiszámítása',
    levels: NYOLCADIK,
    problem: `Két falu közötti út a valóságban $14\\text{ km}$ hosszú, és egy térképen $3{,}5\\text{ cm}$-es szakaszként látszik.
a) Határozd meg ennek a térképnek a méretarányát!
b) Hány centiméter hosszú lenne ugyanez az út egy $1 : 200\\,000$ méretarányú térképen?`,
    steps: [
      {
        text: `**a)** Hozzuk azonos mértékegységre a két távolságot ($\\text{cm}$-re): $14\\text{ km} = 1\\,400\\,000\\text{ cm}$.`,
      },
      {
        text: `Írjuk fel a $\\text{Rajz} : \\text{Valóság}$ arányt: $3{,}5 : 1\\,400\\,000$. Szorozzunk $2$-vel, hogy egész szám legyen elöl: $7 : 2\\,800\\,000$. Most osszuk mindkét tagot $7$-tel: $1 : 400\\,000$.`,
      },
      {
        text: `**b)** Használjuk a fordított arányosságot (vagy váltsuk át közvetlenül a $14\\text{ km}$-t): az új térképen $M_2 = 200\\,000$, ami **feleakkora**, mint az első térkép $400\\,000$-es száma — ezért a szakasz **kétszer hosszabb** lesz: $3{,}5 \\cdot 2 = 7\\text{ cm}$! (Ellenőrzés: $1\\,400\\,000 : 200\\,000 = 7\\text{ cm}$.)`,
      },
    ],
    answer: `a) $1 : 400\\,000$; b) $7\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Mikroszkópos nagyítás meghatározása és összehasonlítás',
    difficulty: 2,
    basedOn: 'Kicsinyítés és nagyítás (makett, mikroszkóp: M : 1)',
    levels: NYOLCADIK,
    problem: `Egy $0{,}25\\text{ mm}$ átmérőjű virágporszemet mikroszkóp alatt megrajzoltak, és a rajzon az átmérője $5\\text{ cm}$ lett.
a) Milyen nagyítási méretarányban ($M : 1$) készült a rajz?
b) Ugyanilyen nagyítás mellett hány centiméteresnek látszana egy $0{,}4\\text{ mm}$-es egysejtű?`,
    steps: [
      {
        text: `**a)** Hozzuk azonos mértékegységre ($\\text{mm}$-re): a rajz átmérője $5\\text{ cm} = 50\\text{ mm}$, a valós átmérő $0{,}25\\text{ mm}$.`,
      },
      {
        text: `Írjuk fel a $\\text{Rajz} : \\text{Valóság}$ arányt: $50 : 0{,}25$. Szorozzunk $4$-gyel, hogy hátul $1$ álljon: $200 : 1$. Tehát a nagyítás **$200 : 1$**.`,
      },
      {
        text: `**b)** A $0{,}4\\text{ mm}$-es egysejtű $200$-szoros nagyításban: $0{,}4\\text{ mm} \\cdot 200 = 80\\text{ mm} = 8\\text{ cm}$.`,
      },
    ],
    answer: `a) $200 : 1$; b) $8\\text{ cm}$.`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Kert alaprajza, kerítés és léptékváltás',
    difficulty: 3,
    basedOn: 'Alaprajzok és a grafikus léptékvonal',
    levels: HATODIK,
    problem: `Egy téglalap alakú iskolaudvart kétféle alaprajzon is megrajzoltak. Az $1 : 250$ léptékű rajzon az udvar oldalai $16\\text{ cm}$ és $10\\text{ cm}$.
a) Hány méter kerítés kell az udvar teljes körbekerítéséhez (a kapunak nem hagyunk ki helyet)?
b) Hány centiméter hosszúak lennének ugyanennek az udvarnak az oldalai egy $1 : 500$ méretarányú kisebb vázlaton?`,
    steps: [
      {
        text: `**a)** Az $1 : 250$ léptéknél $1\\text{ cm}$ a rajzon $250\\text{ cm} = 2{,}5\\text{ m}$ a valóságban.`,
      },
      {
        text: `Valós hossz: $16 \\cdot 2{,}5 = 40\\text{ m}$. Valós szélesség: $10 \\cdot 2{,}5 = 25\\text{ m}$.`,
      },
      {
        text: `A kerület: $K = 2 \\cdot (40 + 25) = 2 \\cdot 65 = 130\\text{ m}$ kerítésre van szükség.`,
      },
      {
        text: `**b)** Az $1 : 500$ léptéknél $1\\text{ cm}$ a rajzon $500\\text{ cm} = 5\\text{ m}$. Így a $40\\text{ m}$-es oldal $40 : 5 = 8\\text{ cm}$, a $25\\text{ m}$-es oldal pedig $25 : 5 = 5\\text{ cm}$ lesz! (Észrevehető az is, hogy az $1 : 500$ kétszer akkora kicsinyítés, mint az $1 : 250$, így minden rajzméret pontosan a felére csökkent: $16 : 2 = 8\\text{ cm}$ és $10 : 2 = 5\\text{ cm}$.)`,
      },
    ],
    answer: `a) $130\\text{ m}$ kerítés kell; b) $8\\text{ cm}$ és $5\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Alaprajz területe a méretarányból és fordítva',
    difficulty: 3,
    basedOn: 'Terület és méretarány — a négyzetes csapda (M²)',
    levels: NYOLCADIK,
    problem: `a) Egy $1 : 200$ méretarányú alaprajzon egy sportpálya területe $18\\text{ cm}^2$. Hány négyzetméter a pálya valós területe?
b) Egy másik, téglalap alakú telek valós területe $1500\\text{ m}^2$. Hány $\\text{cm}^2$ a területe egy $1 : 500$ léptékű térképen?`,
    steps: [
      {
        text: `**a)** A hosszúságok méretaránya $1 : 200$, ezért a területek aránya $1 : 200^2 = 1 : 40\\,000$!`,
        figure: (
          <FloorPlanCompare
            title="Sportpálya területe"
            scaleLabel="1 : 200"
            planWidthLabel="6 cm"
            planHeightLabel="3 cm"
            realWidthLabel="12 m"
            realHeightLabel="6 m"
            planAreaLabel="18 cm²"
            realAreaLabel="?"
            showAreaRatio={true}
            hideUnknown="area"
          />
        ),
      },
      {
        text: `Szorozzuk meg az alaprajzi területet $40\\,000$-rel: $T_{\\text{valós}} = 18 \\cdot 40\\,000 = 720\\,000\\text{ cm}^2$. Mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, négy nulla levágásával $72\\text{ m}^2$-t kapunk! (Gyorsellenőrzés: $1\\text{ cm} \\leftrightarrow 2\\text{ m} \\implies 1\\text{ cm}^2 \\leftrightarrow 4\\text{ m}^2 \\implies 18 \\cdot 4 = 72\\text{ m}^2$.)`,
      },
      {
        text: `**b)** Az $1 : 500$ léptéknél $1\\text{ cm}$ a térképen $500\\text{ cm} = 5\\text{ m}$-t jelent. Ezért $1\\text{ cm}^2$ a térképen $5 \\cdot 5 = 25\\text{ m}^2$-nek felel meg.`,
      },
      {
        text: `Osszuk el a valós területet $25\\text{ m}^2$-rel: $T_{\\text{térkép}} = \\frac{1500}{25} = 60\\text{ cm}^2$. (Képlettel: $1500\\text{ m}^2 = 15\\,000\\,000\\text{ cm}^2$, és $15\\,000\\,000 : 500^2 = 15\\,000\\,000 : 250\\,000 = 60\\text{ cm}^2$.)`,
      },
    ],
    answer: `a) $72\\text{ m}^2$; b) $60\\text{ cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Két térkép összehasonlítása és kerékpáros utazás',
    difficulty: 3,
    basedOn: 'Két különböző méretarányú térkép összehasonlítása',
    levels: NYOLCADIK,
    problem: `Az $A$ és $B$ város közötti kerékpárút egy **$1 : 75\\,000$** méretarányú térképen $16\\text{ cm}$ hosszú.
a) Hány centiméter hosszú ugyanez a kerékpárút egy **$1 : 120\\,000$** méretarányú térképen?
b) Reggel $9{:}00$-kor elindul két kerékpáros $A$-ból és $B$-ből egymással szemben $14\\text{ km/h}$ és $10\\text{ km/h}$ sebességgel ezen az úton. Hány óra hány perckor találkoznak?`,
    steps: [
      {
        text: `**a)** Először számoljuk ki a valós távolságot $\\text{cm}$-ben és $\\text{km}$-ben: $d_{\\text{valós}} = 16 \\cdot 75\\,000 = 1\\,200\\,000\\text{ cm} = 12\\text{ km}$.`,
      },
      {
        text: `A második térképen ($1 : 120\\,000$) osszuk el az $1\\,200\\,000\\text{ cm}$-t $120\\,000$-rel: $\\frac{1\\,200\\,000}{120\\,000} = 10\\text{ cm}$. (Arányossággal is látható: $16 \\cdot \\frac{75\\,000}{120\\,000} = 16 \\cdot \\frac{5}{8} = 10\\text{ cm}$.)`,
      },
      {
        text: `**b)** A $12\\text{ km}$-es úton egymással szemben haladva közeledési sebességük $14 + 10 = 24\\text{ km/h}$. A találkozási idő: $t = \\frac{12}{24} = 0{,}5\\text{ óra} = 30\\text{ perc}$, tehát $9{:}30$-kor találkoznak.`,
      },
    ],
    answer: `a) $10\\text{ cm}$; b) $9{:}30$-kor találkoznak.`,
  },
  {
    type: 'example',
    title: 'Hibavadászat és nagyságrendi ellenőrzés: térkép és burkolás',
    difficulty: 3,
    basedOn: 'Tipikus felvételi buktatók és nagyságrendi ellenőrzés',
    problem: `Péter két méretarányos feladatot oldott meg, de mindkettőben hibázott. Keresd meg a hibát és számold ki a helyes választ!
a) „Egy $1 : 200\\,000$-es térképen két település távolsága $3{,}5\\text{ cm}$. Mivel $3{,}5 \\cdot 200\\,000 = 700\\,000\\text{ cm}$, a két település $700\\text{ km}$-re van egymástól.”
b) „Egy téglalap alakú szoba $1 : 50$-es alaprajzán a szoba oldalai $8\\text{ cm}$ és $6\\text{ cm}$, tehát a szoba területe $48\\text{ cm}^2$, ami $48 \\cdot 50 = 2400\\text{ cm}^2 = 0{,}24\\text{ m}^2$.”`,
    steps: [
      {
        text: `**a) Hibakeresés:** $700\\text{ km}$ nagyobb, mint Magyarország kelet–nyugati szélessége — egy $3{,}5\\text{ cm}$-es szakasz egy $1 : 200\\,000$-es térképen biztosan nem lehet ennyi! Péter $1000$-rel osztott $100\\,000$ helyett ($3$ nullát vágott le $5$ helyett).`,
        figure: <ScaleSanityCheckCard />,
      },
      {
        text: `**a) Helyes válasz:** $700\\,000\\text{ cm} : 100\\,000 = 7\\text{ km}$. (Gyorspróba: $1\\text{ cm} \\leftrightarrow 2\\text{ km} \\implies 3{,}5 \\cdot 2 = 7\\text{ km}$.)`,
      },
      {
        text: `**b) Hibakeresés:** egy $0{,}24\\text{ m}^2$-es szobába egyetlen szék sem férne be! Péter a területet csak $50$-nel szorozta meg $50^2 = 2500$ helyett.`,
      },
      {
        text: `**b) Helyes válasz:** számoljuk ki oldalanként: $8\\text{ cm} \\cdot 50 = 400\\text{ cm} = 4\\text{ m}$ és $6\\text{ cm} \\cdot 50 = 300\\text{ cm} = 3\\text{ m}$. A valós terület tehát $4 \\cdot 3 = 12\\text{ m}^2$! (Területaránnyal: $48 \\cdot 50^2 = 120\\,000\\text{ cm}^2 = 12\\text{ m}^2$.)`,
      },
    ],
    answer: `a) $7\\text{ km}$ ($5$ nullát kell levágni, nem $3$-at); b) $12\\text{ m}^2$ (mindkét oldalt szorozni kell $50$-nel, vagyis a területet $50^2 = 2500$-zal).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A 100 000 helyett 1000-rel való osztás (cm → km)',
    wrong: `„$250\\,000\\text{ cm} = 250\\text{ km}$.”`,
    why: `A $250\\,000\\text{ cm}$ méterben $2500\\text{ m}$ ($2$ nulla levágása), és mivel $1000\\text{ m} = 1\\text{ km}$, ez tovább osztva $1000$-rel csak $2{,}5\\text{ km}$!`,
    right: `Mindig **5 helyi értéket** lépj balra $\\text{cm}$-ből $\\text{km}$-be: $250\\,000\\text{ cm} = 2{,}5\\text{ km}$.`,
  },
  {
    type: 'mistake',
    title: 'Valóságból térképre: szorzás az osztás helyett',
    wrong: `„Egy $1 : 50\\,000$-es térképen hány $\\text{cm}$ a $6\\text{ km}$? Mivel $1\\text{ cm} = 0{,}5\\text{ km}$, ezért $6 \\cdot 0{,}5 = 3\\text{ cm}$.”`,
    why: `Ha $1\\text{ cm}$ csak fél kilométert jelöl, akkor $6\\text{ km}$-hez **több** centiméter kell, mint $6$, nem pedig kevesebb!`,
    right: `Osztani kell: $6 : 0{,}5 = 12\\text{ cm}$ (vagy $600\\,000\\text{ cm} : 50\\,000 = 12\\text{ cm}$).`,
  },
  {
    type: 'mistake',
    title: 'Különböző mértékegységek egyszerűsítése a méretarányban',
    wrong: `„A térképen $3\\text{ cm}$, a valóságban $6\\text{ km}$ a távolság, tehát a méretarány $3 : 6 = 1 : 2$.”`,
    why: `A méretarányban a kettőspont két oldalán **kötelezően azonos mértékegységnek** kell állnia! A $3\\text{ cm}$ és a $6\\text{ km}$ nem hasonlítható össze átváltás nélkül.`,
    right: `$6\\text{ km} = 600\\,000\\text{ cm}$, így a méretarány $3 : 600\\,000 = 1 : 200\\,000$.`,
  },
  {
    type: 'mistake',
    title: 'Alaprajz területének szorzása M-mel M² helyett',
    levels: NYOLCADIK,
    wrong: `„Egy $1 : 100$-as alaprajzon a $15\\text{ cm}^2$-es szoba a valóságban $15 \\cdot 100 = 1500\\text{ cm}^2$.”`,
    why: `Egy szoba hossza **és** szélessége is $100$-szorosára nő a valóságban, ezért a terület $100 \\cdot 100 = 10\\,000$-szeresére változik!`,
    right: `$15 \\cdot 100^2 = 150\\,000\\text{ cm}^2 = 15\\text{ m}^2$.`,
  },
  {
    type: 'tip',
    title: 'Mindig két lépésben számolj, ha bizonytalan vagy!',
    body: `Ha sok a nulla, váltsd át először, **mennyi métert vagy kilométert ér $1\\text{ cm}$** a térképen (pl. $1 : 250\\,000 \\implies 2{,}5\\text{ km}$), és ellenőrizd visszaszorzással, hogy a jó nagyságrendet kaptad-e!`,
  },
  {
    type: 'tip',
    title: 'Méretarány felírása: csak azonos mértékegységből szabad egyszerűsíteni!',
    levels: NYOLCADIK,
    body: `Soha ne írd fel úgy a méretarányt, hogy „$3\\text{ cm} : 6\\text{ km} = 1 : 2$”! Mindig váltsd át előbb mindkét adatot **ugyanabba az egységbe** ($3\\text{ cm} : 600\\,000\\text{ cm} = 1 : 200\\,000$)!`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Turistatérkép és iskolaudvar alaprajza (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Egy osztálykirándulás útvonalát egy $1 : 50\\,000$ méretarányú térképen tervezték meg.
a) A térképen a vasútállomástól a várig vezető út $9{,}4\\text{ cm}$ hosszú. Hány **kilométer** ez a valóságban?
b) A vártól a kilátóig vezető ösvény a valóságban $1{,}8\\text{ km}$ hosszú. Hány **centiméter** hosszú ez az ösvény ugyanezen a térképen?
c) Az iskolaudvar egyik téglalap alakú sportpályája egy $1 : 200$ léptékű alaprajzon $11\\text{ cm}$ hosszú és $7\\text{ cm}$ széles. Hány méter hosszú és hány méter széles a sportpálya a valóságban?`,
    steps: [
      {
        text: `**a)** Az $1 : 50\\,000$ méretarányban $1\\text{ cm} \\leftrightarrow 50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$. Így a vasútállomástól a várig tartó út: $9{,}4 \\cdot 0{,}5 = 4{,}7\\text{ km}$ (vagy $9{,}4 \\cdot 50\\,000 = 470\\,000\\text{ cm} = 4{,}7\\text{ km}$).`,
        figure: (
          <MapScaleRuler
            pointA="V"
            pointB="K"
            scaleLabel="1 : 50 000"
            mapDistanceLabel="9,4 cm"
            realDistanceLabel="?"
            hideUnknown="real"
          />
        ),
      },
      {
        text: `**b)** Váltsuk az $1{,}8\\text{ km}$-t $\\text{cm}$-be: $1{,}8\\text{ km} = 180\\,000\\text{ cm}$. Osztva $50\\,000$-rel: $\\frac{180\\,000}{50\\,000} = \\frac{18}{5} = 3{,}6\\text{ cm}$.`,
      },
      {
        text: `**c)** Az $1 : 200$ alaprajzon $1\\text{ cm} \\leftrightarrow 200\\text{ cm} = 2\\text{ m}$. Ezért a pálya hossza $11 \\cdot 2 = 22\\text{ m}$, a szélessége $7 \\cdot 2 = 14\\text{ m}$.`,
      },
    ],
    answer: `a) $4{,}7\\text{ km}$; b) $3{,}6\\text{ cm}$; c) $22\\text{ m}$ hosszú és $14\\text{ m}$ széles.`,
    scoring: [
      `a) 2 pont: 1 pont a $470\\,000\\text{ cm}$ (vagy $1\\text{ cm} = 0{,}5\\text{ km}$) kiszámításáért, 1 pont a helyes $4{,}7\\text{ km}$ átváltásért.`,
      `b) 1 pont: az $1{,}8\\text{ km} = 180\\,000\\text{ cm}$ átváltásért és a $3{,}6\\text{ cm}$ eredményért.`,
      `c) 2 pont: 1 pont a $22\\text{ m}$ hosszért, 1 pont a $14\\text{ m}$ szélességért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Méretarány, térkép-összehasonlítás és területarány (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy új tanösvény tervezésekor két térképet és egy látogatóközpont-alaprajzot használnak.
a) Az „A” térképen a tanösvény két végpontja $6\\text{ cm}$-re van egymástól, míg a valóságban a távolság $15\\text{ km}$. Határozd meg az „A” térkép méretarányát!
b) Hány centiméter hosszú ugyanez a $15\\text{ km}$-es tanösvény a „B” térképen, amelynek méretaránya $1 : 100\\,000$?
c) A látogatóközpont téglalap alakú kiállítóterme egy $1 : 150$ méretarányú alaprajzon $8\\text{ cm}^2$ területű. Hány négyzetméter a kiállítóterem valós területe? Írd le a számolás menetét!`,
    steps: [
      {
        text: `**a)** Váltsuk a $15\\text{ km}$-t centiméterbe: $15\\text{ km} = 1\\,500\\,000\\text{ cm}$. A méretarány: $6 : 1\\,500\\,000$. Osszuk mindkét oldalt $6$-tal: $1 : 250\\,000$.`,
      },
      {
        text: `**b)** A „B” térképen $1 : 100\\,000$ a méretarány, vagyis $1\\text{ cm} \\leftrightarrow 100\\,000\\text{ cm} = 1\\text{ km}$. Így a $15\\text{ km}$-es útvonal pontosan $15\\text{ cm}$ hosszú lesz ezen a térképen.`,
      },
      {
        text: `**c)** Mivel a hosszúságok méretaránya $1 : 150$, a területek aránya $1 : 150^2 = 1 : 22\\,500$. A valós terület centiméterben: $8 \\cdot 22\\,500 = 180\\,000\\text{ cm}^2$. Mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, ez $180\\,000 : 10\\,000 = 18\\text{ m}^2$. (Vagy: $1\\text{ cm} \\leftrightarrow 1{,}5\\text{ m} \\implies 1\\text{ cm}^2 \\leftrightarrow 1{,}5 \\cdot 1{,}5 = 2{,}25\\text{ m}^2 \\implies 8 \\cdot 2{,}25 = 18\\text{ m}^2$.)`,
      },
    ],
    answer: `a) $1 : 250\\,000$; b) $15\\text{ cm}$; c) $18\\text{ m}^2$.`,
    scoring: [
      `a) 2 pont: 1 pont az azonos mértékegységre hozásért ($1\\,500\\,000\\text{ cm}$), 1 pont az egyszerűsített $1 : 250\\,000$ méretarányért.`,
      `b) 1 pont: a $15\\text{ cm}$ helyes kiszámításáért.`,
      `c) 3 pont: 1 pont a négyzetes területarány ($150^2 = 22\\,500$ vagy $1{,}5^2 = 2{,}25\\text{ m}^2$) felismeréséért, 1 pont a szorzásért ($180\\,000\\text{ cm}^2$), 1 pont a helyes $18\\text{ m}^2$ eredményért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Ha bármelyik hosszúság-átváltást, a kétirányú térképszámítást vagy az alaprajzok szabályait át szeretnéd nézni, térj vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Ha bármelyik mértékegység-váltást, a nagyítás szabályát vagy a területarány $1 : M^2$ összefüggését át szeretnéd nézni, térj vissza a Tananyag fülre!`,
  },
];
