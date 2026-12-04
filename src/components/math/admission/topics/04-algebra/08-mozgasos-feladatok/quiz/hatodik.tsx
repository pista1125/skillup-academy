import type { PracticeQuizSet } from '../../../../types';
import { MeetingCatchUpDiagram, SvtTriangleDiagram } from '../figures';

/**
 * 4.8 Mozgásos feladatok – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Alapképletek (s = v · t), mértékegységek (óra–perc, km/h ↔ m/s), többszakaszos utak és egyszerű kétmozgós feladatok.
 */

export const mozgasQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'mozg6-e-1',
      question: `Az $s$–$v$–$t$ háromszög segítségével számítsd ki, mennyi idő alatt tesz meg egy jármű $120\\text{ km}$-t $40\\text{ km/h}$ sebességgel!`,
      options: ['$2\\text{ óra}$', '$3\\text{ óra}$', '$4\\text{ óra}$', '$4800\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Az időt keressük, ezért $t = \\frac{s}{v} = \\frac{120}{40} = 3\\text{ óra}$.`,
      questionTypeBadge: 'Alapképlet',
      figure: <SvtTriangleDiagram sLabel="120 km" vLabel="40 km/h" tLabel="?" highlight="t" />,
    },
    {
      id: 'mozg6-e-2',
      question: `Egy kerékpáros $18\\text{ km/h}$ egyenletes sebességgel $2{,}5\\text{ órán}$ át halad. Hány kilométert tesz meg?`,
      options: ['$36\\text{ km}$', '$42\\text{ km}$', '$45\\text{ km}$', '$54\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Az út képlete: $s = v \\cdot t = 18 \\cdot 2{,}5 = 36 + 9 = 45\\text{ km}$.`,
      questionTypeBadge: 'Út számítása',
    },
    {
      id: 'mozg6-e-3',
      question: `Egy gyalogos $12\\text{ km}$-es utat $3\\text{ óra}$ alatt tesz meg. Mekkora a sebessége?`,
      options: ['$4\\text{ km/h}$', '$6\\text{ km/h}$', '$9\\text{ km/h}$', '$36\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `A sebesség képlete: $v = \\frac{s}{t} = \\frac{12}{3} = 4\\text{ km/h}$.`,
      questionTypeBadge: 'Sebesség számítása',
    },
    {
      id: 'mozg6-e-4',
      question: `Hány óra a $30\\text{ perc}$?`,
      options: ['$0{,}3\\text{ óra}$', '$0{,}5\\text{ óra}$', '$0{,}6\\text{ óra}$', '$3\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Mivel $1\\text{ óra} = 60\\text{ perc}$, ezért $30\\text{ perc} = \\frac{30}{60} = \\frac{1}{2} = 0{,}5\\text{ óra}$.`,
      questionTypeBadge: 'Időátváltás',
    },
    {
      id: 'mozg6-e-5',
      question: `Hány perc az $1{,}25\\text{ óra}$?`,
      options: ['$65\\text{ perc}$', '$75\\text{ perc}$', '$85\\text{ perc}$', '$125\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `Az órát $60$-nal szorozzuk: $1{,}25 \\cdot 60 = 60 + 15 = 75\\text{ perc}$.`,
      questionTypeBadge: 'Időátváltás',
    },
    {
      id: 'mozg6-e-6',
      question: `Váltsd át a $36\\text{ km/h}$ sebességet $\\text{m/s}$-ba!`,
      options: ['$3{,}6\\text{ m/s}$', '$10\\text{ m/s}$', '$12\\text{ m/s}$', '$36\\text{ m/s}$'],
      correctAnswer: 1,
      explanation: `$\\text{km/h}$-ról $\\text{m/s}$-ra $3{,}6$-tal osztunk: $36 : 3{,}6 = 10\\text{ m/s}$.`,
      questionTypeBadge: 'Sebességváltás',
    },
    {
      id: 'mozg6-e-7',
      question: `Mekkora sebesség felel meg $15\\text{ m/s}$-nak $\\text{km/h}$-ban?`,
      options: ['$45\\text{ km/h}$', '$50\\text{ km/h}$', '$54\\text{ km/h}$', '$60\\text{ km/h}$'],
      correctAnswer: 2,
      explanation: `$\\text{m/s}$-ról $\\text{km/h}$-ra $3{,}6$-tal szorzunk: $15 \\cdot 3{,}6 = 45 + 9 = 54\\text{ km/h}$.`,
      questionTypeBadge: 'Sebességváltás',
    },
    {
      id: 'mozg6-e-8',
      question: `Egy autó $80\\text{ km/h}$ sebességgel $45\\text{ percen}$ át halad. Hány kilométert tesz meg?`,
      options: ['$36\\text{ km}$', '$45\\text{ km}$', '$60\\text{ km}$', '$64\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Először váltsuk át az időt órába: $45\\text{ perc} = \\frac{45}{60} = \\frac{3}{4}\\text{ óra}$. Így $s = 80 \\cdot \\frac{3}{4} = 60\\text{ km}$.`,
      questionTypeBadge: 'Út törtórával',
    },
    {
      id: 'mozg6-e-9',
      question: `Egy vonat $90\\text{ km/h}$ sebességgel $270\\text{ km}$-t tesz meg. Mennyi ideig tart az út?`,
      options: ['$2\\text{ óra}$', '$2{,}5\\text{ óra}$', '$3\\text{ óra}$', '$3{,}5\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `$t = \\frac{s}{v} = \\frac{270}{90} = 3\\text{ óra}$.`,
      questionTypeBadge: 'Idő számítása',
    },
    {
      id: 'mozg6-e-10',
      question: `Két autó egyszerre indul egymással szemben $55\\text{ km/h}$ és $45\\text{ km/h}$ sebességgel. Mennyivel csökken a távolságuk $1\\text{ óra}$ alatt?`,
      options: ['$10\\text{ km}$', '$50\\text{ km}$', '$90\\text{ km}$', '$100\\text{ km}$'],
      correctAnswer: 3,
      explanation: `Szembehaladásnál a sebességek összeadódnak: $55 + 45 = 100\\text{ km}$-rel közelednek egymáshoz óránként.`,
      questionTypeBadge: 'Közeledési sebesség',
    },
  ],

  medium: [
    {
      id: 'mozg6-m-1',
      question: `Egy busz $60\\text{ km/h}$ sebességgel $1\\text{ óra } 30\\text{ percet}$ halad. Hány kilométert tesz meg?`,
      options: ['$78\\text{ km}$', '$80\\text{ km}$', '$90\\text{ km}$', '$95\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Vigyázzunk az óra–perc átváltásra: $1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$ (nem $1{,}3$!). Így $s = 60 \\cdot 1{,}5 = 90\\text{ km}$.`,
      questionTypeBadge: 'Óra–perc csapda',
    },
    {
      id: 'mozg6-m-2',
      question: `Egy futár $24\\text{ km/h}$ sebességgel $1\\text{ óra } 20\\text{ percen}$ át motorozik. Mekkora utat tesz meg?`,
      options: ['$28{,}8\\text{ km}$', '$30\\text{ km}$', '$32\\text{ km}$', '$36\\text{ km}$'],
      correctAnswer: 2,
      explanation: `$20\\text{ perc} = \\frac{20}{60} = \\frac{1}{3}\\text{ óra}$, tehát $t = 1\\frac{1}{3} = \\frac{4}{3}\\text{ óra}$. Az út: $s = 24 \\cdot \\frac{4}{3} = 8 \\cdot 4 = 32\\text{ km}$.`,
      questionTypeBadge: 'Törtóra',
    },
    {
      id: 'mozg6-m-3',
      question: `Hány perc alatt tesz meg egy gyalogos $4\\text{ km}$-t $6\\text{ km/h}$ sebességgel?`,
      options: ['$24\\text{ perc}$', '$30\\text{ perc}$', '$40\\text{ perc}$', '$45\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `Az idő órában: $t = \\frac{4}{6} = \\frac{2}{3}\\text{ óra}$. Percre váltva: $\\frac{2}{3} \\cdot 60 = 40\\text{ perc}$.`,
      questionTypeBadge: 'Idő percben',
    },
    {
      id: 'mozg6-m-4',
      question: `Mennyivel nagyobb a $20\\text{ m/s}$ sebesség a $68\\text{ km/h}$ sebességnél $\\text{km/h}$-ban kifejezve?`,
      options: ['$4\\text{ km/h}$', '$12\\text{ km/h}$', '$48\\text{ km/h}$', '$52\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `Váltsuk át a $20\\text{ m/s}$-ot $\\text{km/h}$-ba: $20 \\cdot 3{,}6 = 72\\text{ km/h}$. A különbség: $72 - 68 = 4\\text{ km/h}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'mozg6-m-5',
      question: `Két település távolsága $120\\text{ km}$. Egyszerre indul egymással szemben két kerékpáros $18\\text{ km/h}$ és $12\\text{ km/h}$ sebességgel. Hány óra múlva találkoznak?`,
      options: ['$3\\text{ óra}$', '$4\\text{ óra}$', '$5\\text{ óra}$', '$6\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Közeledési sebességük: $18 + 12 = 30\\text{ km/h}$. A találkozási idő: $t = \\frac{120}{30} = 4\\text{ óra}$.`,
      questionTypeBadge: 'Szembehaladás',
      figure: (
        <MeetingCatchUpDiagram
          mode="meeting"
          leftName="A"
          rightName="B"
          leftSpeed="18 km/h"
          rightSpeed="12 km/h"
          totalDistanceLabel="120 km"
          meetLabel="?"
        />
      ),
    },
    {
      id: 'mozg6-m-6',
      question: `Egy vonat reggel $7{:}40$-kor indul, és $195\\text{ km}$-t tesz meg $78\\text{ km/h}$ egyenletes sebességgel. Hány óra hány perckor érkezik meg?`,
      options: ['$9{:}50$', '$10{:}00$', '$10{:}10$', '$10{:}20$'],
      correctAnswer: 2,
      explanation: `A menetidő: $t = \\frac{195}{78} = 2{,}5\\text{ óra} = 2\\text{ óra } 30\\text{ perc}$. Így az érkezés: $7{:}40 + 2\\text{ óra } 30\\text{ perc} = 10{:}10$.`,
      questionTypeBadge: 'Érkezési időpont',
    },
    {
      id: 'mozg6-m-7',
      question: `Egy robogó egyenletes sebességgel $3\\text{ perc}$ alatt $1200\\text{ m}$-t tesz meg. Hány métert halad ugyanezzel a sebességgel $15\\text{ perc}$ alatt?`,
      options: ['$3600\\text{ m}$', '$4800\\text{ m}$', '$6000\\text{ m}$', '$7200\\text{ m}$'],
      correctAnswer: 2,
      explanation: `A sebesség $v = \\frac{1200}{3} = 400\\text{ m/perc}$, így $15\\text{ perc}$ alatt $400 \\cdot 15 = 6000\\text{ m}$-t tesz meg (vagy ötször annyi idő alatt ötször annyi utat: $5 \\cdot 1200 = 6000\\text{ m}$).`,
      questionTypeBadge: 'Egyenletes mozgás',
    },
    {
      id: 'mozg6-m-8',
      question: `Egy túrázó $2\\text{ órán}$ át $5\\text{ km/h}$ sebességgel, majd további $1{,}5\\text{ órán}$ át $4\\text{ km/h}$ sebességgel gyalogol. Hány kilométert tett meg összesen?`,
      options: ['$14\\text{ km}$', '$15\\text{ km}$', '$16\\text{ km}$', '$18\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Az első szakasz: $2 \\cdot 5 = 10\\text{ km}$. A második szakasz: $1{,}5 \\cdot 4 = 6\\text{ km}$. Összesen: $10 + 6 = 16\\text{ km}$.`,
      questionTypeBadge: 'Többszakaszos út',
    },
    {
      id: 'mozg6-m-9',
      question: `$A$ és $B$ városból reggel $8{:}00$-kor egyszerre indul két autó egymással szemben $65\\text{ km/h}$ és $55\\text{ km/h}$ sebességgel. Ha $10{:}15$-kor találkoznak, milyen messze van egymástól a két város?`,
      options: ['$240\\text{ km}$', '$258\\text{ km}$', '$270\\text{ km}$', '$285\\text{ km}$'],
      correctAnswer: 2,
      explanation: `A találkozásig $2\\text{ óra } 15\\text{ perc} = 2{,}25\\text{ óra}$ telt el. Együtt óránként $65 + 55 = 120\\text{ km}$-t tesznek meg, így a távolság: $120 \\cdot 2{,}25 = 240 + 30 = 270\\text{ km}$.`,
      questionTypeBadge: 'Szembehaladás',
    },
    {
      id: 'mozg6-m-10',
      question: `Egy autó $150\\text{ km}$-t tesz meg $1\\text{ óra } 40\\text{ perc}$ alatt. Mekkora a sebessége?`,
      options: ['$80\\text{ km/h}$', '$90\\text{ km/h}$', '$100\\text{ km/h}$', '$107\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `$1\\text{ óra } 40\\text{ perc} = 1\\frac{40}{60} = 1\\frac{2}{3} = \\frac{5}{3}\\text{ óra}$. Így $v = \\frac{150}{\\frac{5}{3}} = 150 \\cdot \\frac{3}{5} = 90\\text{ km/h}$.`,
      questionTypeBadge: 'Sebesség törtidőből',
    },
  ],

  hard: [
    {
      id: 'mozg6-h-1',
      question: `Zoli $48\\text{ km}$-es kerékpártúrára indul. Az első $30\\text{ km}$-t $15\\text{ km/h}$ sebességgel tekeri le, majd $20\\text{ percet}$ pihen, végül a maradék $18\\text{ km}$-t $12\\text{ km/h}$-val teszi meg. Mennyi idő telt el az indulástól az érkezésig?`,
      options: [
        '$3\\text{ óra } 30\\text{ perc}$',
        '$3\\text{ óra } 40\\text{ perc}$',
        '$3\\text{ óra } 50\\text{ perc}$',
        '$4\\text{ óra } 10\\text{ perc}$',
      ],
      correctAnswer: 2,
      explanation: `Az első szakasz: $30 : 15 = 2\\text{ óra} = 120\\text{ perc}$. A pihenő: $20\\text{ perc}$. A második szakasz: $18 : 12 = 1{,}5\\text{ óra} = 90\\text{ perc}$. Összesen: $120 + 20 + 90 = 230\\text{ perc} = 3\\text{ óra } 50\\text{ perc}$.`,
      questionTypeBadge: 'Többszakaszos út',
    },
    {
      id: 'mozg6-h-2',
      question: `Két város távolsága $192\\text{ km}$. Egyszerre indul el egymással szemben $A$-ból egy személyautó $52\\text{ km/h}$, $B$-ből pedig egy furgon $44\\text{ km/h}$ sebességgel. Hány kilométerre $A$-tól találkoznak?`,
      options: ['$88\\text{ km}$', '$96\\text{ km}$', '$104\\text{ km}$', '$112\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Közeledési sebességük: $52 + 44 = 96\\text{ km/h}$. A találkozási idő: $t = \\frac{192}{96} = 2\\text{ óra}$. Addig az $A$-ból induló autó $52 \\cdot 2 = 104\\text{ km}$-t tesz meg.`,
      questionTypeBadge: 'Találkozási hely',
      figure: (
        <MeetingCatchUpDiagram
          mode="meeting"
          leftName="A"
          rightName="B"
          leftSpeed="52 km/h"
          rightSpeed="44 km/h"
          totalDistanceLabel="192 km"
          meetLabel="?"
        />
      ),
    },
    {
      id: 'mozg6-h-3',
      question: `Egy család $180\\text{ km}$-re utazik, és $12{:}00$-ra szeretne megérkezni. Az első $100\\text{ km}$-t $80\\text{ km/h}$-val teszik meg, majd $15\\text{ perc}$ pihenő után a maradék $80\\text{ km}$-t $60\\text{ km/h}$-val. Legkésőbb mikor kell elindulniuk?`,
      options: ['$8{:}50$', '$9{:}00$', '$9{:}10$', '$9{:}20$'],
      correctAnswer: 2,
      explanation: `1. szakasz: $\\frac{100}{80} = 1{,}25\\text{ óra} = 75\\text{ perc}$. Pihenő: $15\\text{ perc}$. 2. szakasz: $\\frac{80}{60} = \\frac{4}{3}\\text{ óra} = 80\\text{ perc}$. Összesen: $75 + 15 + 80 = 170\\text{ perc} = 2\\text{ óra } 50\\text{ perc}$. $12{:}00$-ból visszaszámolva: $9{:}10$.`,
      questionTypeBadge: 'Visszaszámolás',
    },
    {
      id: 'mozg6-h-4',
      question: `Egy $150\\text{ m}$ hosszú vonat $72\\text{ km/h}$ sebességgel halad át egy $450\\text{ m}$ hosszú hídon. Hány másodperc telik el attól a pillanattól, hogy a mozdony eleje ráhajt a hídra, addig, amíg az utolsó kocsi is elhagyja azt?`,
      options: ['$22{,}5\\text{ s}$', '$25\\text{ s}$', '$30\\text{ s}$', '$35\\text{ s}$'],
      correctAnswer: 2,
      explanation: `A mozdony elejének a híd hosszán felül még a vonat saját hosszát is meg kell tennie, hogy a vége is leérjen: $s = 450 + 150 = 600\\text{ m}$. A sebesség: $72 : 3{,}6 = 20\\text{ m/s}$. Az idő: $t = \\frac{600}{20} = 30\\text{ s}$.`,
      questionTypeBadge: 'Hosszúság és út',
    },
    {
      id: 'mozg6-h-5',
      question: `Két túrázó ugyanabból a faluból egyszerre indul el **ellentétes** irányba. Az egyik $4{,}5\\text{ km/h}$, a másik $5{,}5\\text{ km/h}$ sebességgel halad. Mennyi idő múlva lesz köztük a távolság $25\\text{ km}$?`,
      options: [
        '$2\\text{ óra}$',
        '$2\\text{ óra } 15\\text{ perc}$',
        '$2\\text{ óra } 30\\text{ perc}$',
        '$3\\text{ óra}$',
      ],
      correctAnswer: 2,
      explanation: `Ellentétes irányba indulva óránként $4{,}5 + 5{,}5 = 10\\text{ km}$-rel távolodnak egymástól. Így $t = \\frac{25}{10} = 2{,}5\\text{ óra} = 2\\text{ óra } 30\\text{ perc}$.`,
      questionTypeBadge: 'Távolodás',
    },
    {
      id: 'mozg6-h-6',
      question: `Egy autó $210\\text{ km}$-es utat pontosan $3\\text{ óra}$ alatt tett meg. Az első $105\\text{ km}$-re $1\\text{ óra } 45\\text{ perc}$ kellett neki. Mekkora sebességgel haladt az út második felén?`,
      options: ['$70\\text{ km/h}$', '$75\\text{ km/h}$', '$84\\text{ km/h}$', '$90\\text{ km/h}$'],
      correctAnswer: 2,
      explanation: `A második félre maradt út $210 - 105 = 105\\text{ km}$, a maradék idő $3\\text{ óra} - 1\\text{ óra } 45\\text{ perc} = 1\\text{ óra } 15\\text{ perc} = 1{,}25\\text{ óra} = \\frac{5}{4}\\text{ óra}$. Így $v = \\frac{105}{\\frac{5}{4}} = 21 \\cdot 4 = 84\\text{ km/h}$.`,
      questionTypeBadge: 'Hiányzó sebesség',
      figure: <SvtTriangleDiagram sLabel="105 km" vLabel="?" tLabel="1,25 óra" highlight="v" />,
    },
    {
      id: 'mozg6-h-7',
      question: `Marci $10{:}00$-kor biciklivel elindul a $15\\text{ km}$-re lévő strandra $15\\text{ km/h}$ sebességgel. Ott tölt $2\\text{ óra } 30\\text{ percet}$, majd hazafelé $10\\text{ km/h}$ sebességgel teker. Hány órakor ér haza?`,
      options: ['$14{:}00$-kor', '$14{:}30$-kor', '$15{:}00$-kor', '$15{:}30$-kor'],
      correctAnswer: 2,
      explanation: `Odaút: $15 : 15 = 1\\text{ óra}$. Strand: $2{,}5\\text{ óra}$. Visszaút: $15 : 10 = 1{,}5\\text{ óra}$. Összes idő: $1 + 2{,}5 + 1{,}5 = 5\\text{ óra}$. Tehát $10{:}00 + 5\\text{ óra} = 15{:}00$-kor ér haza.`,
      questionTypeBadge: 'Oda-vissza út',
    },
    {
      id: 'mozg6-h-8',
      question: `Reggel $8{:}00$-kor elindul egy gyalogos $5\\text{ km/h}$ sebességgel. Egy órával később, $9{:}00$-kor ugyaninnen utána indul egy kerékpáros $15\\text{ km/h}$ sebességgel. Mennyi idő alatt éri utol a kerékpáros a gyalogost?`,
      options: ['$20\\text{ perc}$', '$30\\text{ perc}$', '$45\\text{ perc}$', '$1\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `$9{:}00$-ig a gyalogos $5 \\cdot 1 = 5\\text{ km}$ előnyre tett szert. A kerékpáros óránként $15 - 5 = 10\\text{ km}$-t hoz be rajta, így $\\frac{5}{10} = 0{,}5\\text{ óra} = 30\\text{ perc}$ alatt éri utol.`,
      questionTypeBadge: 'Utolérés',
    },
    {
      id: 'mozg6-h-9',
      question: `Két település távolsága $162\\text{ km}$. Egyszerre indul el egymással szemben egy teherautó $48\\text{ km/h}$ sebességgel és egy személyautó. Ha $1\\text{ óra } 30\\text{ perc}$ múlva találkoznak, mekkora a személyautó sebessége?`,
      options: ['$54\\text{ km/h}$', '$58\\text{ km/h}$', '$60\\text{ km/h}$', '$64\\text{ km/h}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$. Együttes közeledési sebességük: $\\frac{162}{1{,}5} = 108\\text{ km/h}$. Ebből a személyautó sebessége: $108 - 48 = 60\\text{ km/h}$.`,
      questionTypeBadge: 'Hiányzó sebesség',
    },
    {
      id: 'mozg6-h-10',
      question: `Anna az első $12\\text{ km}$-t $4\\text{ km/h}$ sebességgel gyalogolja le, majd a következő $12\\text{ km}$-t $6\\text{ km/h}$ sebességgel teszi meg. Mennyi az egész $24\\text{ km}$-es útra számított átlagsebessége?`,
      options: ['$4{,}8\\text{ km/h}$', '$5\\text{ km/h}$', '$5{,}2\\text{ km/h}$', '$4{,}5\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `Első szakasz ideje: $12 : 4 = 3\\text{ óra}$. Második szakasz ideje: $12 : 6 = 2\\text{ óra}$. Összes út $24\\text{ km}$, összes idő $3 + 2 = 5\\text{ óra}$, tehát az átlagsebesség $\\frac{24}{5} = 4{,}8\\text{ km/h}$.`,
      questionTypeBadge: 'Átlagsebesség',
    },
  ],

  cheatSheets: [
    {
      title: 'Az út, sebesség és idő képletei',
      items: [
        'Megtett út: $s = v \\cdot t$',
        'Sebesség: $v = \\frac{s}{t}$',
        'Időtartam: $t = \\frac{s}{v}$',
      ],
    },
    {
      title: 'Idő- és sebességváltások',
      items: [
        '$\\text{km/h} \\xrightarrow{: 3{,}6} \\text{m/s}$ és $\\text{m/s} \\xrightarrow{\\cdot 3{,}6} \\text{km/h}$',
        '$15\\text{ perc} = \\frac{1}{4}\\text{ óra} = 0{,}25\\text{ óra}$; $20\\text{ perc} = \\frac{1}{3}\\text{ óra}$',
        '$30\\text{ perc} = 0{,}5\\text{ óra}$; $45\\text{ perc} = 0{,}75\\text{ óra}$',
      ],
    },
    {
      title: 'Szembehaladás és szakaszok',
      items: [
        'Egyidejű szembehaladás: $(v_1 + v_2) \\cdot t = d$',
        'Többszakaszos útnál számold külön az egyes szakaszok idejét, és add hozzá a pihenőt is!',
        'Érkezési időpontnál a tizedesórát alakítsd vissza óra–percbe ($0{,}1\\text{ óra} = 6\\text{ perc}$)!',
      ],
    },
    {
      title: 'Tipikus csapdák',
      items: [
        '$1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$ (és **nem** $1{,}3\\text{ óra}$!)',
        'Mindig egyeztesd a mértékegységeket szorzás és osztás előtt!',
        'Józanész-próba: egy gyalogos kb. $4\\text{–}6\\text{ km/h}$, kerékpáros $15\\text{–}25\\text{ km/h}$.',
      ],
    },
  ],
};
