import type { PracticeQuizSet } from '../../../../types';
import { FloorPlanCompare, MapScaleRuler, UnitScaleLadder } from '../figures';

/**
 * 5.3 Méretarány, térkép – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * A méretarány jelentése (1 : M), kulcsfontosságú átváltások (100 000 cm = 1 km, 100 cm = 1 m),
 * számítás két irányba, léptékvonal és egyszerű alaprajzok.
 */

export const meretaranyQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'meret6-e-1',
      question: `Mit jelent az $1 : 50\\,000$ méretarány? $1\\text{ cm}$ a térképen hány **méter** a valóságban?`,
      options: ['$500\\text{ m}$', '$50\\text{ m}$', '$5000\\text{ m}$', '$5\\text{ m}$'],
      correctAnswer: 0,
      explanation: `$1\\text{ cm}$ a térképen $50\\,000\\text{ cm}$ a valóságban. Mivel $1\\text{ m} = 100\\text{ cm}$, két nulla levágásával $50\\,000\\text{ cm} = 500\\text{ m}$.`,
      questionTypeBadge: 'Méretarány jelentése',
    },
    {
      id: 'meret6-e-2',
      question: `Hány centiméter felel meg $1\\text{ km}$-nek?`,
      options: ['$1000\\text{ cm}$', '$10\\,000\\text{ cm}$', '$100\\,000\\text{ cm}$', '$1\\,000\\,000\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ km} = 1000\\text{ m}$ és $1\\text{ m} = 100\\text{ cm}$, ezért $1\\text{ km} = 1000 \\cdot 100 = 100\\,000\\text{ cm}$ ($5$ nulla!).`,
      questionTypeBadge: 'Mértékegység',
      figure: <UnitScaleLadder highlightJump="cm-km" hideUnknown={true} />,
    },
    {
      id: 'meret6-e-3',
      question: `Egy $1 : 100\\,000$ méretarányú térképen $A$ és $B$ város távolsága $7\\text{ cm}$. Hány kilométer a valóságban?`,
      options: ['$0{,}7\\text{ km}$', '$7\\text{ km}$', '$70\\text{ km}$', '$700\\text{ m}$'],
      correctAnswer: 1,
      explanation: `$1 : 100\\,000$ esetén $1\\text{ cm} \\leftrightarrow 100\\,000\\text{ cm} = 1\\text{ km}$, ezért $7\\text{ cm}$ a valóságban $7\\text{ km}$.`,
      questionTypeBadge: 'Térképről valóságba',
      figure: (
        <MapScaleRuler
          pointA="A"
          pointB="B"
          scaleLabel="1 : 100 000"
          mapDistanceLabel="7 cm"
          realDistanceLabel="?"
          rulerTicks={['0', '2', '4', '6', '7 cm']}
          hideUnknown="real"
        />
      ),
    },
    {
      id: 'meret6-e-4',
      question: `Egy szoba $1 : 100$ léptékű alaprajzán az egyik fal $6\\text{ cm}$ hosszú. Hány méter hosszú ez a fal a valóságban?`,
      options: ['$6\\text{ m}$', '$60\\text{ m}$', '$0{,}6\\text{ m}$', '$600\\text{ m}$'],
      correctAnswer: 0,
      explanation: `$1\\text{ cm}$ az alaprajzon $100\\text{ cm} = 1\\text{ m}$, tehát $6\\text{ cm}$ a valóságban $6\\text{ m}$.`,
      questionTypeBadge: 'Alaprajz',
    },
    {
      id: 'meret6-e-5',
      question: `Hány kilométer a $300\\,000\\text{ cm}$?`,
      options: ['$0{,}3\\text{ km}$', '$30\\text{ km}$', '$300\\text{ km}$', '$3\\text{ km}$'],
      correctAnswer: 3,
      explanation: `$\\text{cm}$-ből $\\text{km}$-be $100\\,000$-rel osztunk ($5$ nulla levágása): $300\\,000\\text{ cm} = 3\\text{ km}$.`,
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'meret6-e-6',
      question: `Egy $1 : 50\\,000$ méretarányú turistatérképen két forrás távolsága $8\\text{ cm}$. Hány kilométer a távolságuk a valóságban?`,
      options: ['$2\\text{ km}$', '$8\\text{ km}$', '$40\\text{ km}$', '$4\\text{ km}$'],
      correctAnswer: 3,
      explanation: `$1\\text{ cm} \\leftrightarrow 50\\,000\\text{ cm} = 0{,}5\\text{ km}$, ezért $8\\text{ cm} \\leftrightarrow 8 \\cdot 0{,}5 = 4\\text{ km}$.`,
      questionTypeBadge: 'Térképről valóságba',
    },
    {
      id: 'meret6-e-7',
      question: `Két település valós távolsága $10\\text{ km}$. Hány centiméterre vannak egymástól egy $1 : 200\\,000$ méretarányú térképen?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$10\\text{ km} = 1\\,000\\,000\\text{ cm}$. Osszuk el $200\\,000$-rel: $\\frac{1\\,000\\,000}{200\\,000} = 5\\text{ cm}$ (vagy $1\\text{ cm} = 2\\text{ km} \\implies 10 : 2 = 5\\text{ cm}$).`,
      questionTypeBadge: 'Valóságból térképre',
    },
    {
      id: 'meret6-e-8',
      question: `Egy iskolaudvar $1 : 1000$ méretarányú térképén a futópálya $4{,}5\\text{ cm}$ hosszú. Hány méter hosszú a valóságban?`,
      options: ['$4{,}5\\text{ m}$', '$450\\text{ m}$', '$45\\text{ m}$', '$4500\\text{ m}$'],
      correctAnswer: 2,
      explanation: `$4{,}5 \\cdot 1000 = 4500\\text{ cm}$. Átváltva méterbe ($: 100$): $4500\\text{ cm} = 45\\text{ m}$.`,
      questionTypeBadge: 'Térképről valóságba',
    },
    {
      id: 'meret6-e-9',
      question: `Egy térkép grafikus léptékvonalán $1\\text{ cm}$ hosszú szakasz $2\\text{ km}$-t jelöl. Hány kilométer a valóságban egy $5{,}5\\text{ cm}$-es útvonal?`,
      options: ['$11\\text{ km}$', '$9\\text{ km}$', '$10\\text{ km}$', '$10{,}5\\text{ km}$'],
      correctAnswer: 0,
      explanation: `Ha $1\\text{ cm}$ a léptékvonalon $2\\text{ km}$, akkor $5{,}5\\text{ cm}$ a valóságban $5{,}5 \\cdot 2 = 11\\text{ km}$.`,
      questionTypeBadge: 'Léptékvonal',
    },
    {
      id: 'meret6-e-10',
      question: `Egy szoba $1 : 200$ léptékű alaprajzán hány centiméter hosszú egy valóságban $8\\text{ m}$-es fal?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$8\\text{ m} = 800\\text{ cm}$. Az $1 : 200$ méretarány miatt $800 : 200 = 4\\text{ cm}$ lesz az alaprajzon.`,
      questionTypeBadge: 'Alaprajz',
      figure: (
        <FloorPlanCompare
          title="Szoba alaprajza"
          scaleLabel="1 : 200"
          planWidthLabel="?"
          planHeightLabel="3 cm"
          realWidthLabel="8 m"
          realHeightLabel="6 m"
        />
      ),
    },
  ],

  medium: [
    {
      id: 'meret6-m-1',
      question: `Egy $1 : 25\\,000$ méretarányú turistatérképen egy erdei ösvény $12\\text{ cm}$ hosszú. Hány kilométer hosszú az ösvény a valóságban?`,
      options: ['$3\\text{ km}$', '$2{,}5\\text{ km}$', '$4\\text{ km}$', '$30\\text{ km}$'],
      correctAnswer: 0,
      explanation: `$12 \\cdot 25\\,000 = 300\\,000\\text{ cm} = 3\\text{ km}$ (vagy $1\\text{ cm} \\leftrightarrow 250\\text{ m} = 0{,}25\\text{ km}$, így $12 \\cdot 0{,}25 = 3\\text{ km}$).`,
      questionTypeBadge: 'Térképről valóságba',
    },
    {
      id: 'meret6-m-2',
      question: `Két kilátó valós távolsága $6{,}5\\text{ km}$. Hány centiméterre vannak egymástól egy $1 : 50\\,000$ méretarányú térképen?`,
      options: ['$11\\text{ cm}$', '$12{,}5\\text{ cm}$', '$13\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$6{,}5\\text{ km} = 650\\,000\\text{ cm}$. Osztva $50\\,000$-rel: $\\frac{650\\,000}{50\\,000} = 13\\text{ cm}$.`,
      questionTypeBadge: 'Valóságból térképre',
      figure: (
        <MapScaleRuler
          pointA="M"
          pointB="N"
          scaleLabel="1 : 50 000"
          mapDistanceLabel="?"
          realDistanceLabel="6,5 km"
          rulerTicks={['0', '4', '8', '12', '?']}
          hideUnknown="map"
        />
      ),
    },
    {
      id: 'meret6-m-3',
      question: `Egy $1 : 50$ méretarányú szoba-alaprajzon mekkora téglalap jelöl egy $200\\text{ cm}$ hosszú és $90\\text{ cm}$ széles ágyat?`,
      options: [
        '$2\\text{ cm} \\times 0{,}9\\text{ cm}$',
        '$4\\text{ cm} \\times 1{,}8\\text{ cm}$',
        '$5\\text{ cm} \\times 2{,}2\\text{ cm}$',
        '$4\\text{ cm} \\times 2{,}5\\text{ cm}$',
      ],
      correctAnswer: 1,
      explanation: `Osszuk mindkét méretet $50$-nel: hossz $200 : 50 = 4\\text{ cm}$, szélesség $90 : 50 = 1{,}8\\text{ cm}$.`,
      questionTypeBadge: 'Alaprajz',
    },
    {
      id: 'meret6-m-4',
      question: `Egy $1 : 10\\,000$ léptékű várostérképen két villamosmegálló távolsága $4{,}2\\text{ cm}$. Hány **méter** van közöttük a valóságban?`,
      options: ['$42\\text{ m}$', '$4200\\text{ m}$', '$42\\,000\\text{ m}$', '$420\\text{ m}$'],
      correctAnswer: 3,
      explanation: `$4{,}2 \\cdot 10\\,000 = 42\\,000\\text{ cm}$. Átváltva méterbe ($: 100$): $42\\,000 : 100 = 420\\text{ m}$.`,
      questionTypeBadge: 'Térképről valóságba',
    },
    {
      id: 'meret6-m-5',
      question: `Egy $24\\text{ km}$-es autóút hány centiméter hosszú egy $1 : 300\\,000$ méretarányú térképen?`,
      options: ['$6\\text{ cm}$', '$7{,}2\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$24\\text{ km} = 2\\,400\\,000\\text{ cm}$. Osztva $300\\,000$-rel: $\\frac{2\\,400\\,000}{300\\,000} = 8\\text{ cm}$.`,
      questionTypeBadge: 'Valóságból térképre',
    },
    {
      id: 'meret6-m-6',
      question: `Egy térkép léptékvonalán $2\\text{ cm}$ hosszú szakasz $500\\text{ m}$-t jelent a valóságban. Hány métert jelent ezen a térképen egy $9\\text{ cm}$-es szakasz?`,
      options: ['$1800\\text{ m}$', '$2000\\text{ m}$', '$2250\\text{ m}$', '$2500\\text{ m}$'],
      correctAnswer: 2,
      explanation: `Ha $2\\text{ cm} \\leftrightarrow 500\\text{ m}$, akkor $1\\text{ cm} \\leftrightarrow 250\\text{ m}$. Így $9\\text{ cm} \\leftrightarrow 9 \\cdot 250 = 2250\\text{ m}$.`,
      questionTypeBadge: 'Léptékvonal',
    },
    {
      id: 'meret6-m-7',
      question: `Egy $1 : 40\\,000$ méretarányú térképen egy túrázó előbb $5\\text{ cm}$-es, majd $7{,}5\\text{ cm}$-es szakaszt tesz meg. Hány kilométert gyalogolt összesen?`,
      options: ['$5\\text{ km}$', '$4{,}5\\text{ km}$', '$5{,}5\\text{ km}$', '$6\\text{ km}$'],
      correctAnswer: 0,
      explanation: `A térképen összesen $5 + 7{,}5 = 12{,}5\\text{ cm}$-t ment. A valóságban: $12{,}5 \\cdot 40\\,000 = 500\\,000\\text{ cm} = 5\\text{ km}$.`,
      questionTypeBadge: 'Többszakaszos út',
    },
    {
      id: 'meret6-m-8',
      question: `Egy $1 : 150$ méretarányú alaprajzon egy folyosó hossza $8\\text{ cm}$. Hány méter hosszú a folyosó a valóságban?`,
      options: ['$1{,}2\\text{ m}$', '$10{,}5\\text{ m}$', '$12\\text{ m}$', '$15\\text{ m}$'],
      correctAnswer: 2,
      explanation: `$8 \\cdot 150 = 1200\\text{ cm}$. Átváltva méterbe ($: 100$): $1200\\text{ cm} = 12\\text{ m}$.`,
      questionTypeBadge: 'Alaprajz',
    },
    {
      id: 'meret6-m-9',
      question: `Egy $1 : 250\\,000$ léptékű térképen két állomás távolsága $3{,}6\\text{ cm}$. Hány kilométerre vannak egymástól a valóságban?`,
      options: ['$7{,}5\\text{ km}$', '$8{,}4\\text{ km}$', '$9\\text{ km}$', '$9{,}6\\text{ km}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ cm} \\leftrightarrow 250\\,000\\text{ cm} = 2{,}5\\text{ km}$. Így $3{,}6\\text{ cm} \\leftrightarrow 3{,}6 \\cdot 2{,}5 = 9\\text{ km}$.`,
      questionTypeBadge: 'Térképről valóságba',
    },
    {
      id: 'meret6-m-10',
      question: `Melyik állítás **HAMIS** az alábbiak közül?`,
      options: [
        'Az $1 : 100\\,000$ térképen $1\\text{ cm}$ pontosan $1\\text{ km}$-t jelent.',
        'A $250\\,000\\text{ cm}$ valós távolság $2{,}5\\text{ km}$.',
        'Az $1 : 50$ alaprajzon $2\\text{ cm}$ a valóságban $1\\text{ m}$.',
        'Az $1 : 20\\,000$ térképen $1\\text{ cm}$ a valóságban $2\\text{ km}$.',
      ],
      correctAnswer: 3,
      explanation: `Az $1 : 20\\,000$ térképen $1\\text{ cm} = 20\\,000\\text{ cm} = 200\\text{ m} = 0{,}2\\text{ km}$, és **nem** $2\\text{ km}$!`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],

  hard: [
    {
      id: 'meret6-h-1',
      question: `Egy téglalap alakú nappali $1 : 100$ léptékű alaprajzon $6{,}5\\text{ cm}$ hosszú és $4{,}2\\text{ cm}$ széles. Hány méter a nappali valós kerülete?`,
      options: ['$10{,}7\\text{ m}$', '$21{,}4\\text{ m}$', '$27{,}3\\text{ m}$', '$42{,}8\\text{ m}$'],
      correctAnswer: 1,
      explanation: `$1 : 100$ esetén $1\\text{ cm} \\leftrightarrow 1\\text{ m}$, tehát a valós oldalak $6{,}5\\text{ m}$ és $4{,}2\\text{ m}$. A kerület: $2 \\cdot (6{,}5 + 4{,}2) = 2 \\cdot 10{,}7 = 21{,}4\\text{ m}$.`,
      questionTypeBadge: 'Alaprajz kerülete',
      figure: (
        <FloorPlanCompare
          title="Nappali alaprajza"
          scaleLabel="1 : 100"
          planWidthLabel="6,5 cm"
          planHeightLabel="4,2 cm"
          realWidthLabel="?"
          realHeightLabel="?"
          hideUnknown="real"
        />
      ),
    },
    {
      id: 'meret6-h-2',
      question: `Egy $1 : 50\\,000$ méretarányú térképen két táborhely távolsága $14\\text{ cm}$. Egy túrázó $3{,}5\\text{ km/h}$ sebességgel indul az egyikből a másikba. Hány óra alatt ér oda?`,
      options: ['$2\\text{ óra}$', '$1{,}5\\text{ óra}$', '$2{,}5\\text{ óra}$', '$3\\text{ óra}$'],
      correctAnswer: 0,
      explanation: `A valós távolság $14 \\cdot 0{,}5 = 7\\text{ km}$. A menetidő: $t = \\frac{7}{3{,}5} = 2\\text{ óra}$.`,
      questionTypeBadge: 'Térkép és sebesség',
    },
    {
      id: 'meret6-h-3',
      question: `Egy térkép léptékvonalán $4\\text{ cm}$ hosszú szakasz $1\\text{ km}$-t jelöl. Hány **milliméter** hosszú ezen a térképen egy $750\\text{ m}$-es utca?`,
      options: ['$25\\text{ mm}$', '$35\\text{ mm}$', '$40\\text{ mm}$', '$30\\text{ mm}$'],
      correctAnswer: 3,
      explanation: `$1\\text{ km} = 1000\\text{ m}$-hez $4\\text{ cm} = 40\\text{ mm}$ tartozik. Mivel $750\\text{ m}$ az $1000\\text{ m}$-nek a $\\frac{3}{4}$ része, a térképen $40 \\cdot \\frac{3}{4} = 30\\text{ mm}$ hosszú lesz.`,
      questionTypeBadge: 'Léptékvonal',
    },
    {
      id: 'meret6-h-4',
      question: `Egy autó $60\\text{ km/h}$ egyenletes sebességgel $45\\text{ perc}$ alatt tesz meg két város közötti távot. Hány centiméter ez a távolság egy $1 : 300\\,000$ méretarányú térképen?`,
      options: ['$12\\text{ cm}$', '$13{,}5\\text{ cm}$', '$15\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A valós út: $45\\text{ perc} = 0{,}75\\text{ óra} \\implies 60 \\cdot 0{,}75 = 45\\text{ km} = 4\\,500\\,000\\text{ cm}$. A térképen: $4\\,500\\,000 : 300\\,000 = 15\\text{ cm}$.`,
      questionTypeBadge: 'Térkép és mozgás',
    },
    {
      id: 'meret6-h-5',
      question: `Egy $1 : 250$ léptékű alaprajzon egy téglalap alakú kert oldalai $12\\text{ cm}$ és $8\\text{ cm}$. Hány méter kerítés kell a kert körbekerítéséhez, ha egy $2\\text{ m}$ széles kapunál nem tesznek kerítést?`,
      options: ['$96\\text{ m}$', '$98\\text{ m}$', '$100\\text{ m}$', '$102\\text{ m}$'],
      correctAnswer: 1,
      explanation: `Valós oldalak: $12 \\cdot 2{,}5 = 30\\text{ m}$ és $8 \\cdot 2{,}5 = 20\\text{ m}$. A kerület $2 \\cdot (30 + 20) = 100\\text{ m}$, amiből levonjuk a $2\\text{ m}$-es kaput: $100 - 2 = 98\\text{ m}$.`,
      questionTypeBadge: 'Alaprajz kerülete',
    },
    {
      id: 'meret6-h-6',
      question: `Egy $1 : 75\\,000$ méretarányú térképen egy turistaút $8\\text{ cm}$ hosszú. Hány centiméter hosszú ugyanez az út egy $1 : 100\\,000$-es térképen?`,
      options: ['$6\\text{ cm}$', '$4{,}5\\text{ cm}$', '$7{,}5\\text{ cm}$', '$10{,}5\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Előbb a valós hossz: $8 \\cdot 75\\,000 = 600\\,000\\text{ cm} = 6\\text{ km}$. Az $1 : 100\\,000$-es térképen $1\\text{ cm} = 1\\text{ km}$, így a keresett hossz $6\\text{ cm}$.`,
      questionTypeBadge: 'Két térkép',
    },
    {
      id: 'meret6-h-7',
      question: `Egy $1 : 200$ léptékű alaprajzon egy téglalap alakú udvar kerülete $22\\text{ cm}$. Hány méter az udvar valós kerülete?`,
      options: ['$11\\text{ m}$', '$22\\text{ m}$', '$44\\text{ m}$', '$88\\text{ m}$'],
      correctAnswer: 2,
      explanation: `Minden oldal $200$-szorosára nő a valóságban, így a kerület is $200$-szoros lesz: $22 \\cdot 200 = 4400\\text{ cm} = 44\\text{ m}$.`,
      questionTypeBadge: 'Alaprajz kerülete',
    },
    {
      id: 'meret6-h-8',
      question: `Egy $1 : 25\\,000$ méretarányú térképen egy túraútvonal $28\\text{ cm}$ hosszú. Ha egy túrázó reggel $8{:}30$-kor indul $3{,}5\\text{ km/h}$ sebességgel, hány órakor ér célba?`,
      options: ['$10{:}00$-kor', '$10{:}15$-kor', '$10{:}30$-kor', '$11{:}00$-kor'],
      correctAnswer: 2,
      explanation: `Valós távolság: $28 \\cdot 25\\,000 = 700\\,000\\text{ cm} = 7\\text{ km}$. Menetidő: $7 : 3{,}5 = 2\\text{ óra}$. Érkezés: $8{:}30 + 2\\text{ óra} = 10{:}30$-kor.`,
      questionTypeBadge: 'Térkép és menetidő',
    },
    {
      id: 'meret6-h-9',
      question: `Egy kerékpáros egy $1 : 120\\,000$ méretarányú térképen $15\\text{ cm}$-es távolságot $45\\text{ perc}$ alatt tesz meg. Mekkora a sebessége $\\text{km/h}$-ban?`,
      options: ['$18\\text{ km/h}$', '$20\\text{ km/h}$', '$27\\text{ km/h}$', '$24\\text{ km/h}$'],
      correctAnswer: 3,
      explanation: `Valós távolság: $15 \\cdot 120\\,000 = 1\\,800\\,000\\text{ cm} = 18\\text{ km}$. Az idő $45\\text{ perc} = 0{,}75\\text{ óra}$, így a sebesség $v = \\frac{18}{0{,}75} = 24\\text{ km/h}$.`,
      questionTypeBadge: 'Térkép és sebesség',
    },
    {
      id: 'meret6-h-10',
      question: `Egy $1 : 40$ léptékű modellautó hossza $11{,}5\\text{ cm}$, és a valódi autó garázsába úgy állnak be, hogy elöl-hátul maradjon $70\\text{ cm}$ szabad hely. Legalább hány méter hosszú legyen a garázs?`,
      options: ['$4{,}6\\text{ m}$', '$5{,}3\\text{ m}$', '$6\\text{ m}$', '$6{,}4\\text{ m}$'],
      correctAnswer: 2,
      explanation: `A valódi autó hossza $11{,}5 \\cdot 40 = 460\\text{ cm} = 4{,}6\\text{ m}$. Ha elöl és hátul is marad $70\\text{ cm}$ ($0{,}7\\text{ m}$), akkor összesen $4{,}6 + 0{,}7 + 0{,}7 = 6\\text{ m}$ hosszú garázs kell.`,
      questionTypeBadge: 'Szöveges lépték',
    },
  ],

  cheatSheets: [
    {
      title: 'A méretarány két iránya (1 : M)',
      items: [
        'Mindig **Rajz : Valóság** sorrendben olvasd!',
        'Térképről valóságba: $d_{\\text{valós}} = d_{\\text{térkép}} \\cdot M$, majd váltsd át $\\text{m}$-be vagy $\\text{km}$-be!',
        'Valóságból térképre: előbb válts $\\text{cm}$-be, aztán ossz $M$-mel: $d_{\\text{térkép}} = d_{\\text{valós (cm)}} : M$.',
      ],
    },
    {
      title: 'Hosszúság-átváltások térképhez',
      items: [
        '$1\\text{ cm} = 10\\text{ mm}$, $1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 1000\\text{ m}$',
        '**$1\\text{ km} = 100\\,000\\text{ cm}$** ($5$ nulla levágása vagy hozzáírása!)',
        'Gyors támpont: $1 : 100\\,000 \\implies 1\\text{ cm} = 1\\text{ km}$; $1 : 50\\,000 \\implies 1\\text{ cm} = 0{,}5\\text{ km}$.',
      ],
    },
    {
      title: 'Alaprajzok és léptékvonal',
      items: [
        '$1 : 100$ alaprajz $\\implies 1\\text{ cm} = 1\\text{ m}$; $1 : 50$ alaprajz $\\implies 2\\text{ cm} = 1\\text{ m}$.',
        'A léptékvonalon mérd le, hány $\\text{cm}$-hez milyen valós táv tartozik, és arányosan szorozz!',
        'Józanész-próba: térképen $\\text{cm}$-ek, valóságban $\\text{m}$-ek vagy $\\text{km}$-ek vannak.',
      ],
    },
  ],
};
