import type { PracticeQuizSet } from '../../../../types';
import { DistanceTimeGraph, MeetingCatchUpDiagram } from '../figures';

/**
 * 4.8 Mozgásos feladatok – gyakorló kvíz a 8. osztályosoknak (4 évfolyamos gimnáziumi felvételi, '9-osztaly').
 * Találkozás eltérő indulással, utolérés, átlagsebesség-csapdák, egyenletfelírás és idő–út grafikon leolvasása.
 */

export const mozgasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'mozg8-e-1',
      question: `Egy gyorsvonat $108\\text{ km/h}$ állandó sebességgel halad $1\\text{ óra } 20\\text{ percen}$ át. Hány kilométert tesz meg?`,
      options: ['$129{,}6\\text{ km}$', '$140\\text{ km}$', '$144\\text{ km}$', '$162\\text{ km}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ óra } 20\\text{ perc} = 1\\frac{1}{3} = \\frac{4}{3}\\text{ óra}$. Így a megtett út: $s = 108 \\cdot \\frac{4}{3} = 36 \\cdot 4 = 144\\text{ km}$.`,
      questionTypeBadge: 'Alapképlet',
    },
    {
      id: 'mozg8-e-2',
      question: `Mennyi a $90\\text{ km/h}$ sebesség $\\text{m/s}$-ban kifejezve?`,
      options: ['$20\\text{ m/s}$', '$25\\text{ m/s}$', '$30\\text{ m/s}$', '$32{,}4\\text{ m/s}$'],
      correctAnswer: 1,
      explanation: `$\\text{km/h}$-ról $\\text{m/s}$-ra $3{,}6$-tal osztunk: $90 : 3{,}6 = 25\\text{ m/s}$.`,
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'mozg8-e-3',
      question: `Két város $210\\text{ km}$-re fekszik egymástól. Egyszerre indul el egymással szemben két autó $65\\text{ km/h}$ és $75\\text{ km/h}$ sebességgel. Hány óra múlva találkoznak?`,
      options: ['$1{,}2\\text{ óra}$', '$1{,}5\\text{ óra}$', '$2\\text{ óra}$', '$2{,}5\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Egyidejű szembehaladásnál összeadjuk a sebességeket: $t = \\frac{210}{65 + 75} = \\frac{210}{140} = 1{,}5\\text{ óra}$.`,
      questionTypeBadge: 'Találkozás',
    },
    {
      id: 'mozg8-e-4',
      question: `Egy kerékpáros $36\\text{ km}$-rel egy robogós előtt halad $14\\text{ km/h}$ sebességgel. A robogós $32\\text{ km/h}$ sebességgel követi ugyanabba az irányba. Hány óra alatt éri utol?`,
      options: ['$0{,}8\\text{ óra}$', '$1{,}5\\text{ óra}$', '$2\\text{ óra}$', '$2{,}5\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `Azonos irányú utolérésnél a sebességek különbségével osztjuk a kezdeti előnyt: $t = \\frac{36}{32 - 14} = \\frac{36}{18} = 2\\text{ óra}$.`,
      questionTypeBadge: 'Utolérés',
      figure: (
        <MeetingCatchUpDiagram
          mode="catchup"
          leftName="R"
          rightName="K"
          leftSpeed="32 km/h"
          rightSpeed="14 km/h"
          gapLabel="36 km"
          meetLabel="?"
        />
      ),
    },
    {
      id: 'mozg8-e-5',
      question: `Egy autó az első $2\\text{ órában}$ $150\\text{ km}$-t, majd a következő $1\\text{ órában}$ $90\\text{ km}$-t tesz meg. Mennyi a teljes $3\\text{ órás}$ út átlagsebessége?`,
      options: ['$75\\text{ km/h}$', '$80\\text{ km/h}$', '$82{,}5\\text{ km/h}$', '$85\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `Az átlagsebesség az összes út és az összes idő hányadosa: $v_{\\text{átlag}} = \\frac{150 + 90}{2 + 1} = \\frac{240}{3} = 80\\text{ km/h}$.`,
      questionTypeBadge: 'Átlagsebesség',
    },
    {
      id: 'mozg8-e-6',
      question: `Az idő–út grafikonról olvasd le, mekkora sebességgel haladt a túrázó az első $2$ órában!`,
      options: ['$6\\text{ km/h}$', '$8\\text{ km/h}$', '$12\\text{ km/h}$', '$16\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `$0$ és $2$ óra között a megtett út $0\\text{ km}$-ről $16\\text{ km}$-re nőtt, tehát a sebesség $v = \\frac{16}{2} = 8\\text{ km/h}$.`,
      questionTypeBadge: 'Grafikon',
      figure: (
        <DistanceTimeGraph
          series={[
            {
              label: 'Túrázó',
              points: [
                { t: 0, s: 0 },
                { t: 2, s: 16 },
                { t: 3, s: 16 },
                { t: 4, s: 24 },
              ],
            },
          ]}
          tMax={4}
          sMax={28}
          tStep={1}
          sStep={4}
        />
      ),
    },
    {
      id: 'mozg8-e-7',
      question: `Mit jelent egy idő–út grafikonon (ahol a függőleges tengely a kiindulóponttól mért távolságot mutatja) a **lefelé dőlő** egyenes szakasz?`,
      options: [
        'A test megállt és pihen',
        'A test lassulva megáll',
        'A test visszafelé halad a kiindulópont irányába',
        'A test sebessége nulla',
      ],
      correctAnswer: 2,
      explanation: `Ha a kiindulóponttól mért távolság az idő előrehaladtával csökken, akkor a test a kiindulópont felé halad vissza.`,
      questionTypeBadge: 'Grafikonértelmezés',
    },
    {
      id: 'mozg8-e-8',
      question: `Egy futó $100\\text{ m}$-t pontosan $10\\text{ másodperc}$ alatt fut le egyenletes sebességgel. Hány $\\text{km/h}$-nak felel meg ez a sebesség?`,
      options: ['$28\\text{ km/h}$', '$32\\text{ km/h}$', '$36\\text{ km/h}$', '$40\\text{ km/h}$'],
      correctAnswer: 2,
      explanation: `A futó sebessége $\\frac{100}{10} = 10\\text{ m/s}$. Átváltva $\\text{km/h}$-ba: $10 \\cdot 3{,}6 = 36\\text{ km/h}$.`,
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'mozg8-e-9',
      question: `Egy autó $1\\text{ órán}$ át $50\\text{ km/h}$, majd újabb $1\\text{ órán}$ át $70\\text{ km/h}$ sebességgel halad. Mennyi az egész út átlagsebessége?`,
      options: ['$58{,}3\\text{ km/h}$', '$60\\text{ km/h}$', '$62\\text{ km/h}$', '$65\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `Mivel **egyenlő időtartamokig** haladt ($1\\text{–}1$ óra), az összes út $50 + 70 = 120\\text{ km}$, az összes idő $2\\text{ óra}$, így $v_{\\text{átlag}} = \\frac{120}{2} = 60\\text{ km/h}$.`,
      questionTypeBadge: 'Átlagsebesség',
    },
    {
      id: 'mozg8-e-10',
      question: `Hány óra a $2\\text{ óra } 24\\text{ perc}$ tizedestört alakban?`,
      options: ['$2{,}24\\text{ óra}$', '$2{,}3\\text{ óra}$', '$2{,}4\\text{ óra}$', '$2{,}5\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `$24\\text{ perc} = \\frac{24}{60} = \\frac{2}{5} = 0{,}4\\text{ óra}$, tehát $2\\text{ óra } 24\\text{ perc} = 2{,}4\\text{ óra}$.`,
      questionTypeBadge: 'Időátváltás',
    },
  ],

  medium: [
    {
      id: 'mozg8-m-1',
      question: `$A$ és $B$ város távolsága $270\\text{ km}$. $A$-ból $8{:}00$-kor indul egy autó $50\\text{ km/h}$ sebességgel, $B$-ből pedig $9{:}00$-kor szembe egy másik $60\\text{ km/h}$-val. Hány órakor találkoznak?`,
      options: ['$10{:}30$-kor', '$10{:}45$-kor', '$11{:}00$-kor', '$11{:}30$-kor'],
      correctAnswer: 2,
      explanation: `$8{:}00$ és $9{:}00$ között az $A$-ból induló autó $50 \\cdot 1 = 50\\text{ km}$ előnyt szerez. A maradék $270 - 50 = 220\\text{ km}$-en $9{:}00$-tól együtt $50 + 60 = 110\\text{ km/h}$-val közelednek, így $\\frac{220}{110} = 2\\text{ óra}$ múlva, $11{:}00$-kor találkoznak.`,
      questionTypeBadge: 'Eltérő indulás',
      figure: (
        <MeetingCatchUpDiagram
          mode="meeting"
          leftName="A"
          rightName="B"
          leftSpeed="50 km/h"
          rightSpeed="60 km/h"
          totalDistanceLabel="270 km"
          headStartLabel="1 óra (50 km)"
          meetLabel="?"
        />
      ),
    },
    {
      id: 'mozg8-m-2',
      question: `Délelőtt $10{:}00$-kor elindul egy teherautó $60\\text{ km/h}$ sebességgel. Fél órával később, $10{:}30$-kor ugyaninnen utána indul egy személyautó $90\\text{ km/h}$ sebességgel. Mikor éri utol a személyautó a teherautót?`,
      options: ['$11{:}00$-kor', '$11{:}15$-kor', '$11{:}30$-kor', '$12{:}00$-kor'],
      correctAnswer: 2,
      explanation: `$10{:}30$-ig a teherautó $60 \\cdot 0{,}5 = 30\\text{ km}$-re jut. Ettől kezdve a személyautó óránként $90 - 60 = 30\\text{ km}$-t hoz be rajta, így $\\frac{30}{30} = 1\\text{ óra}$ alatt, vagyis $11{:}30$-kor éri utol.`,
      questionTypeBadge: 'Utolérés',
    },
    {
      id: 'mozg8-m-3',
      question: `Egy kerékpáros felfelé a $24\\text{ km}$-es úton $12\\text{ km/h}$ sebességgel halad, majd lefelé ugyanazon az úton $24\\text{ km/h}$ sebességgel tér vissza. Mennyi az egész útra számított átlagsebessége?`,
      options: ['$15\\text{ km/h}$', '$16\\text{ km/h}$', '$18\\text{ km/h}$', '$20\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `Felfelé az idő $24 : 12 = 2\\text{ óra}$, lefelé $24 : 24 = 1\\text{ óra}$. Az összes út $48\\text{ km}$, az összes idő $3\\text{ óra}$, ezért $v_{\\text{átlag}} = \\frac{48}{3} = 16\\text{ km/h}$.`,
      questionTypeBadge: 'Átlagsebesség',
    },
    {
      id: 'mozg8-m-4',
      question: `Egy autó $A$-ból $B$-be $40\\text{ km/h}$, majd vissza $B$-ből $A$-ba $60\\text{ km/h}$ sebességgel megy. Mennyi az oda-vissza út átlagsebessége?`,
      options: ['$46\\text{ km/h}$', '$48\\text{ km/h}$', '$50\\text{ km/h}$', '$52\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `Vegyünk például $d = 120\\text{ km}$ távolságot: oda $120 : 40 = 3\\text{ óra}$, vissza $120 : 60 = 2\\text{ óra}$. Összes út $240\\text{ km}$, összes idő $5\\text{ óra}$, tehát $v_{\\text{átlag}} = \\frac{240}{5} = 48\\text{ km/h}$ (és **nem** $50\\text{ km/h}$!).`,
      questionTypeBadge: 'Átlagsebesség csapda',
    },
    {
      id: 'mozg8-m-5',
      question: `Mennyi a grafikonon látható kiránduló **teljes $3\\text{ órás}$ útjára** számított átlagsebessége?`,
      options: ['$15\\text{ km/h}$', '$20\\text{ km/h}$', '$22{,}5\\text{ km/h}$', '$30\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `A teljes megtett út $45\\text{ km}$, a teljes eltelt idő (a $1$ órás pihenővel együtt!) $3\\text{ óra}$, így $v_{\\text{átlag}} = \\frac{45}{3} = 15\\text{ km/h}$.`,
      questionTypeBadge: 'Grafikon',
      figure: (
        <DistanceTimeGraph
          series={[
            {
              label: 'Kiránduló',
              points: [
                { t: 0, s: 0 },
                { t: 1, s: 15 },
                { t: 2, s: 15 },
                { t: 3, s: 45 },
              ],
            },
          ]}
          tMax={3}
          sMax={50}
          tStep={1}
          sStep={15}
        />
      ),
    },
    {
      id: 'mozg8-m-6',
      question: `Két gyalogos $15\\text{ km}$ távolságból egyszerre indul el egymással szemben $4\\text{ km/h}$ és $6\\text{ km/h}$ sebességgel. Hány kilométert tesz meg a találkozásig a gyorsabb gyalogos?`,
      options: ['$6\\text{ km}$', '$7{,}5\\text{ km}$', '$9\\text{ km}$', '$10\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Találkozási idő: $t = \\frac{15}{4 + 6} = 1{,}5\\text{ óra}$. Addig a gyorsabb gyalogos $6 \\cdot 1{,}5 = 9\\text{ km}$-t tesz meg.`,
      questionTypeBadge: 'Találkozási hely',
    },
    {
      id: 'mozg8-m-7',
      question: `Egy motoros $8{:}00$-kor indul $A$-ból $45\\text{ km/h}$ sebességgel. $9{:}00$-kor szembe indul vele $B$-ből egy autó. $A$ és $B$ távolsága $275\\text{ km}$, és $11{:}00$-kor találkoznak. Mekkora az autó sebessége?`,
      options: ['$65\\text{ km/h}$', '$70\\text{ km/h}$', '$75\\text{ km/h}$', '$80\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `A motoros $8{:}00$-tól $11{:}00$-ig ($3\\text{ óra}$) $45 \\cdot 3 = 135\\text{ km}$-t tesz meg. Az autónak a maradék $275 - 135 = 140\\text{ km}$-re $2\\text{ órája}$ volt ($9{:}00$–$11{:}00$), tehát sebessége $\\frac{140}{2} = 70\\text{ km/h}$.`,
      questionTypeBadge: 'Egyenletfelírás',
    },
    {
      id: 'mozg8-m-8',
      question: `Egy gyorsvonat $120\\text{ km/h}$-val halad egy előtte $80\\text{ km/h}$-val közlekedő tehervonat után. Ha a gyorsvonat $1\\text{ óra } 15\\text{ perc}$ alatt éri utol, mekkora volt köztük a távolság az induláskor?`,
      options: ['$40\\text{ km}$', '$45\\text{ km}$', '$50\\text{ km}$', '$60\\text{ km}$'],
      correctAnswer: 2,
      explanation: `$1\\text{ óra } 15\\text{ perc} = 1{,}25\\text{ óra}$. A gyorsvonat óránként $120 - 80 = 40\\text{ km}$-t dolgoz le, tehát a kezdeti távolság $40 \\cdot 1{,}25 = 50\\text{ km}$ volt.`,
      questionTypeBadge: 'Utolérés',
    },
    {
      id: 'mozg8-m-9',
      question: `Az ábrán Anna és Béla azonos irányú mozgásának grafikonja látható. Hány óránál és milyen messze a rajttól éri utol Béla Annát?`,
      options: [
        '$1{,}5\\text{ óránál, } 22{,}5\\text{ km-nél}$',
        '$2\\text{ óránál, } 30\\text{ km-nél}$',
        '$2{,}5\\text{ óránál, } 37{,}5\\text{ km-nél}$',
        '$3\\text{ óránál, } 45\\text{ km-nél}$',
      ],
      correctAnswer: 1,
      explanation: `A két egyenes metszéspontja $t = 2$ óránál és $s = 30\\text{ km}$-nél van. (Anna $15\\text{ km/h}$-val $2$ óra alatt $30\\text{ km}$-re jut; Béla $1$ órával később $30\\text{ km/h}$-val $1$ óra alatt szintén $30\\text{ km}$-re.)`,
      questionTypeBadge: 'Grafikonmetszés',
      figure: (
        <DistanceTimeGraph
          series={[
            {
              label: 'Anna',
              points: [
                { t: 0, s: 0 },
                { t: 3, s: 45 },
              ],
            },
            {
              label: 'Béla',
              points: [
                { t: 1, s: 0 },
                { t: 3, s: 60 },
              ],
            },
          ]}
          tMax={3}
          sMax={60}
          tStep={1}
          sStep={15}
        />
      ),
    },
    {
      id: 'mozg8-m-10',
      question: `Egy gyalogos $A$-ból $B$-be $4\\text{ km/h}$ sebességgel megy, majd visszafelé kerékpárral $12\\text{ km/h}$ sebességgel jön. Ha a teljes oda-vissza út $4\\text{ órát}$ vett igénybe, milyen messze van $A$ és $B$?`,
      options: ['$8\\text{ km}$', '$12\\text{ km}$', '$16\\text{ km}$', '$24\\text{ km}$'],
      correctAnswer: 1,
      explanation: `Legyen az $A$–$B$ távolság $s$ km. Az idők összege: $\\frac{s}{4} + \\frac{s}{12} = 4 \\implies \\frac{3s + s}{12} = 4 \\implies \\frac{4s}{12} = 4 \\implies \\frac{s}{3} = 4 \\implies s = 12\\text{ km}$.`,
      questionTypeBadge: 'Oda-vissza egyenlet',
    },
  ],

  hard: [
    {
      id: 'mozg8-h-1',
      question: `$A$ és $B$ város távolsága $225\\text{ km}$. $A$-ból $7{:}30$-kor indul egy teherautó $50\\text{ km/h}$-val, $B$-ből pedig $8{:}15$-kor szembe egy személyautó $75\\text{ km/h}$-val. Hány óra hány perckor találkoznak?`,
      options: ['$9{:}30$-kor', '$9{:}45$-kor', '$10{:}00$-kor', '$10{:}15$-kor'],
      correctAnswer: 1,
      explanation: `$7{:}30$-tól $8{:}15$-ig ($45\\text{ perc} = 0{,}75\\text{ óra}$) a teherautó $50 \\cdot 0{,}75 = 37{,}5\\text{ km}$-t tesz meg. A maradék $225 - 37{,}5 = 187{,}5\\text{ km}$-en $8{:}15$-től $50 + 75 = 125\\text{ km/h}$-val közelednek: $\\frac{187{,}5}{125} = 1{,}5\\text{ óra} = 1\\text{ óra } 30\\text{ perc}$. Így $8{:}15 + 1{:}30 = 9{:}45$-kor találkoznak.`,
      questionTypeBadge: 'Eltérő indulás',
    },
    {
      id: 'mozg8-h-2',
      question: `Egy autó $120\\text{ km}$-es utat szeretne $60\\text{ km/h}$ átlagsebességgel megtenni. Az első $60\\text{ km}$-en azonban dugó miatt csak $40\\text{ km/h}$-val tudott haladni. Mekkora sebességgel kell mennie a hátralévő $60\\text{ km}$-en, hogy meglegyen a $60\\text{ km/h}$-s átlag?`,
      options: ['$80\\text{ km/h}$', '$90\\text{ km/h}$', '$100\\text{ km/h}$', '$120\\text{ km/h}$'],
      correctAnswer: 3,
      explanation: `A $120\\text{ km}$-es út $60\\text{ km/h}$-s átlaghoz összesen $\\frac{120}{60} = 2\\text{ órát}$ vehet igénybe. Az első $60\\text{ km}$-en elhasznált $\\frac{60}{40} = 1{,}5\\text{ órát}$, így a második $60\\text{ km}$-re csak $0{,}5\\text{ óra}$ maradt: $v_2 = \\frac{60}{0{,}5} = 120\\text{ km/h}$.`,
      questionTypeBadge: 'Átlagsebesség-egyenlet',
    },
    {
      id: 'mozg8-h-3',
      question: `A grafikon egy futár oda-vissza útját mutatja a központtól mért távolság függvényében. Mennyi a futár **teljes $3\\text{ órás}$ útjára** számított átlagsebessége?`,
      options: ['$15\\text{ km/h}$', '$30\\text{ km/h}$', '$36\\text{ km/h}$', '$37{,}5\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `A futár elment $45\\text{ km}$-re, majd visszaért a kiindulópontba ($0\\text{ km}$), tehát összesen $45 + 45 = 90\\text{ km}$-t tett meg $3\\text{ óra}$ alatt. Az átlagsebesség: $\\frac{90}{3} = 30\\text{ km/h}$.`,
      questionTypeBadge: 'Oda-vissza grafikon',
      figure: (
        <DistanceTimeGraph
          series={[
            {
              label: 'Futár',
              points: [
                { t: 0, s: 0 },
                { t: 1.5, s: 45 },
                { t: 2, s: 45 },
                { t: 3, s: 0 },
              ],
            },
          ]}
          tMax={3}
          sMax={50}
          tStep={0.5}
          sStep={15}
        />
      ),
    },
    {
      id: 'mozg8-h-4',
      question: `Egy személyautó $90\\text{ km/h}$-val $40\\text{ km}$ hátrányból indul egy előtte $70\\text{ km/h}$-val haladó teherautó után. Hány óra múlva lesz a személyautó már $20\\text{ km}$-rel **előrébb** a teherautónál?`,
      options: ['$2\\text{ óra}$', '$2{,}5\\text{ óra}$', '$3\\text{ óra}$', '$4\\text{ óra}$'],
      correctAnswer: 2,
      explanation: `Előbb le kell dolgoznia a $40\\text{ km}$ hátrányt, majd még $20\\text{ km}$ előnyre szert tenni — ez összesen $40 + 20 = 60\\text{ km}$ relatív út. Mivel óránként $90 - 70 = 20\\text{ km}$-rel gyorsabb, az idő $\\frac{60}{20} = 3\\text{ óra}$.`,
      questionTypeBadge: 'Utolérés és előzés',
    },
    {
      id: 'mozg8-h-5',
      question: `Ha egy kerékpáros $12\\text{ km/h}$ sebességgel teker két város között, pontosan $1\\text{ órával}$ később ér célba, mintha $15\\text{ km/h}$ sebességgel menne. Milyen messze van egymástól a két város?`,
      options: ['$45\\text{ km}$', '$48\\text{ km}$', '$60\\text{ km}$', '$72\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Legyen a távolság $d$ km. Az idők különbsége $1$ óra: $\\frac{d}{12} - \\frac{d}{15} = 1$. Közös nevezőre hozva ($60$): $\\frac{5d - 4d}{60} = 1 \\implies d = 60\\text{ km}$. (Ellenőrzés: $60 : 12 = 5\\text{ óra}$, $60 : 15 = 4\\text{ óra}$.)`,
      questionTypeBadge: 'Egyenletfelírás',
    },
    {
      id: 'mozg8-h-6',
      question: `$A$ és $B$ városból egyszerre indul el egymással szemben két autó $64\\text{ km/h}$ és $56\\text{ km/h}$ sebességgel. A találkozásukkor a gyorsabbik autó $24\\text{ km}$-rel többet tett meg, mint a lassabbik. Mekkora az $A$–$B$ távolság?`,
      options: ['$240\\text{ km}$', '$300\\text{ km}$', '$360\\text{ km}$', '$420\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Óránként a gyorsabb $64 - 56 = 8\\text{ km}$-rel tesz meg többet. Így a $24\\text{ km}$-es különbség $t = \\frac{24}{8} = 3\\text{ óra}$ alatt alakult ki. A teljes táv: $(64 + 56) \\cdot 3 = 120 \\cdot 3 = 360\\text{ km}$.`,
      questionTypeBadge: 'Útkülönbség',
    },
    {
      id: 'mozg8-h-7',
      question: `Két vonat egymással szemben halad párhuzamos vágányokon: a $120\\text{ m}$ hosszú gyorsvonat $72\\text{ km/h}$-val, a $160\\text{ m}$ hosszú tehervonat $54\\text{ km/h}$-val. Hány másodpercig tart, amíg teljesen elhaladnak egymás mellett?`,
      options: ['$6\\text{ s}$', '$8\\text{ s}$', '$10\\text{ s}$', '$12\\text{ s}$'],
      correctAnswer: 1,
      explanation: `Sebességek $\\text{m/s}$-ban: $72 : 3{,}6 = 20\\text{ m/s}$ és $54 : 3{,}6 = 15\\text{ m/s}$, közeledési sebességük $20 + 15 = 35\\text{ m/s}$. A két vonat teljes hossza együtt $120 + 160 = 280\\text{ m}$, így az elhaladás ideje $t = \\frac{280}{35} = 8\\text{ s}$.`,
      questionTypeBadge: 'Vonatok elhaladása',
    },
    {
      id: 'mozg8-h-8',
      question: `Egy túrázó az út első harmadát $6\\text{ km/h}$ sebességgel, a hátralévő kétharmadát pedig $3\\text{ km/h}$ sebességgel tette meg. Mennyi az egész útra számított átlagsebessége?`,
      options: ['$3{,}6\\text{ km/h}$', '$4\\text{ km/h}$', '$4{,}2\\text{ km/h}$', '$4{,}5\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `Vegyünk például $s = 18\\text{ km}$ teljes utat: az első harmad $6\\text{ km}$ ($6 : 6 = 1\\text{ óra}$), a hátralévő kétharmad $12\\text{ km}$ ($12 : 3 = 4\\text{ óra}$). Így $v_{\\text{átlag}} = \\frac{18}{1 + 4} = \\frac{18}{5} = 3{,}6\\text{ km/h}$.`,
      questionTypeBadge: 'Súlyozott átlagsebesség',
    },
    {
      id: 'mozg8-h-9',
      question: `Az ábrán Kati ($A$-ból $B$-be) és Laci ($B$-ből $A$-ba) mozgása látható. Hány óránál és milyen messze $A$-tól találkoznak?`,
      options: [
        '$1{,}5\\text{ óránál, } 30\\text{ km-nél}$',
        '$2\\text{ óránál, } 40\\text{ km-nél}$',
        '$2{,}5\\text{ óránál, } 50\\text{ km-nél}$',
        '$3\\text{ óránál, } 60\\text{ km-nél}$',
      ],
      correctAnswer: 1,
      explanation: `Kati sebessége $\\frac{80}{4} = 20\\text{ km/h}$, Laci $1$ órával később indul és $\\frac{80}{2} = 40\\text{ km/h}$-val jön vissza. A grafikonok pontosan $t = 2\\text{ óránál}$ és $s = 40\\text{ km}$-nél metszik egymást.`,
      questionTypeBadge: 'Találkozás grafikonon',
      figure: (
        <DistanceTimeGraph
          series={[
            {
              label: 'Kati',
              points: [
                { t: 0, s: 0 },
                { t: 4, s: 80 },
              ],
            },
            {
              label: 'Laci',
              points: [
                { t: 1, s: 80 },
                { t: 3, s: 0 },
              ],
            },
          ]}
          tMax={4}
          sMax={80}
          tStep={1}
          sStep={20}
        />
      ),
    },
    {
      id: 'mozg8-h-10',
      question: `Egy motorcsónak állóvízben $16\\text{ km/h}$ sebességgel halad, a folyó sodrása pedig $4\\text{ km/h}$. Mennyi idő alatt tesz meg a csónak $60\\text{ km}$-t a folyón lefelé, majd azonnal vissza a kiindulópontra?`,
      options: ['$7{,}5\\text{ óra}$', '$8\\text{ óra}$', '$8{,}5\\text{ óra}$', '$9\\text{ óra}$'],
      correctAnswer: 1,
      explanation: `Folyásirányban lefelé a sebességek összeadódnak: $16 + 4 = 20\\text{ km/h}$, így lefelé $\\frac{60}{20} = 3\\text{ óra}$. Felfelé a sodrás lassítja: $16 - 4 = 12\\text{ km/h}$, így felfelé $\\frac{60}{12} = 5\\text{ óra}$. Összesen $3 + 5 = 8\\text{ óra}$.`,
      questionTypeBadge: 'Folyami mozgás',
    },
  ],

  cheatSheets: [
    {
      title: 'Alapképletek és váltások',
      items: [
        '$s = v \\cdot t$, $v = \\frac{s}{t}$, $t = \\frac{s}{v}$',
        '$\\text{km/h} \\xrightarrow{: 3{,}6} \\text{m/s}$ és $\\text{m/s} \\xrightarrow{\\cdot 3{,}6} \\text{km/h}$',
        '$a\\text{ óra } b\\text{ perc} = a + \\frac{b}{60}\\text{ óra}$ (pl. $1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$)',
      ],
    },
    {
      title: 'Találkozás és utolérés',
      items: [
        'Szembehaladás (egyidejű): $(v_1 + v_2) \\cdot t = d$',
        'Eltérő indulásnál előbb számold ki a korábbi előnyét ($s_{\\text{előny}} = v_1 \\cdot \\Delta t$), majd vond le a távból!',
        'Utolérés (azonos irány): $(v_{\\text{gyors}} - v_{\\text{lassú}}) \\cdot t = \\Delta s_0$',
      ],
    },
    {
      title: 'Átlagsebesség-szabályok',
      items: [
        'Mindig $v_{\\text{átlag}} = \\frac{s_{\\text{összes}}}{t_{\\text{összes}}}$',
        'Egyenlő útszakaszokon (oda-vissza) **SOHA** nem $\\frac{v_1 + v_2}{2}$!',
        'Ha nincs megadva az út, vegyél fel jó próbatávot (a sebességek közös többszörösét) vagy jelöld $d$-vel!',
      ],
    },
    {
      title: 'Idő–út grafikon leolvasása',
      items: [
        'Meredekség = sebesség: $v = \\frac{\\Delta s}{\\Delta t}$ (meredekebb $\\implies$ gyorsabb)',
        'Vízszintes szakasz = pihenő ($v = 0$); lefelé dőlő = visszafordulás',
        'Két grafikon metszéspontja = találkozás vagy utolérés időpontja és helye',
      ],
    },
  ],
};
