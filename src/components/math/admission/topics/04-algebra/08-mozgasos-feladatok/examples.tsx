import type { ExamType, LessonBlock } from '../../../types';
import {
  DistanceTimeGraph,
  GapSnapshots,
  MeetingCatchUpDiagram,
  MotionPlanTable,
  RoundTripSketch,
  SegmentTimeline,
  SvtTriangleDiagram,
  UnitConversionCard,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const mozgasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a mozgásos feladatok általában az **alapösszefüggés** ($s = v \\cdot t$), az **óra–perc átváltások** (pl. $1\\text{ óra } 15\\text{ perc} = 1{,}25\\text{ óra}$), a $\\text{km/h} \\leftrightarrow \\text{m/s}$ átváltás, a **többszakaszos utak** (pihenőidővel, érkezési időponttal), az **egyszerű, egyidejű szembehaladás** és a kis számokkal megadott **utolérés** köré épülnek.`,
    typicalTasks: [
      'Egy kerékpáros $18\\text{ km/h}$ sebességgel $1\\text{ óra } 20\\text{ percet}$ teker. Mekkora utat tesz meg?',
      'Két település $175\\text{ km}$-re van egymástól. Szembeindul két autó $42\\text{ km/h}$ és $28\\text{ km/h}$ sebességgel. Mikor találkoznak?',
      'Egy túrázó két szakaszból álló úton halad közbülső pihenővel; mikor kell indulnia, hogy időben célba érjen?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a mozgásos feladatok között kiemelt szerepe van az **eltérő idejű találkozásnak**, az **utolérésnek** (azonos irányú mozgás), az **átlagsebesség** csapdájának ($v_{\\text{átlag}} = \\frac{s_{\\text{összes}}}{t_{\\text{összes}}}$), valamint a 4. feladat típusú **idő–út grafikon** pontos leolvasásának.`,
    typicalTasks: [
      'Az egyik autó $1$ órával később indul a másikkal szemben. Mikor és hol találkoznak?',
      'Egy $30\\text{ km}$-rel hátrébb induló gyorsabb jármű mennyi idő alatt éri utol a lassabbat?',
      'Olvasd le az idő–út grafikonról két jármű sebességét, a pihenőidőt és a találkozás vagy utolérés időpontját!',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Út és idő számítása törtórával',
    difficulty: 1,
    basedOn: 'Az út, a sebesség és az idő kapcsolata',
    problem: `a) Egy személyautó $78\\text{ km/h}$ egyenletes sebességgel halad $1\\text{ óra } 20\\text{ percen}$ át. Hány kilométert tesz meg?
b) Egy másik autó $195\\text{ km}$-es utat $65\\text{ km/h}$ sebességgel tesz meg. Mennyi ideig tart az út?`,
    steps: [
      {
        text: `**a)** Váltsuk át először az időt **órába**! Mivel $20\\text{ perc} = \\frac{20}{60} = \\frac{1}{3}\\text{ óra}$, ezért $t = 1\\frac{1}{3} = \\frac{4}{3}\\text{ óra}$. (Ne kerekítsd $1{,}33$-ra, törtként pontos és könnyen egyszerűsödik!)`,
        figure: (
          <SvtTriangleDiagram
            sLabel="?"
            vLabel="78 km/h"
            tLabel="4/3 óra"
            highlight="s"
            caption="Az s-t keressük: s = v · t"
          />
        ),
      },
      {
        text: `Alkalmazzuk az $s = v \\cdot t$ képletet: $s = 78 \\cdot \\frac{4}{3} = 26 \\cdot 4 = 104\\text{ km}$.`,
      },
      {
        text: `**b)** Itt az időt ($t$) keressük, ezért $t = \\frac{s}{v} = \\frac{195}{65} = 3\\text{ óra}$.`,
      },
    ],
    answer: `a) $104\\text{ km}$; b) $3\\text{ óra}$.`,
  },
  {
    type: 'example',
    title: 'Sebességváltás és két mozgó összehasonlítása',
    difficulty: 1,
    basedOn: 'Mértékegységek átváltása',
    problem: `Egy futó $5\\text{ m/s}$ sebességgel fut, egy kerékpáros pedig $19{,}8\\text{ km/h}$ sebességgel halad. Melyikük a gyorsabb, és mennyivel nagyobb a sebessége $\\text{km/h}$-ban kifejezve?`,
    steps: [
      {
        text: `Hozzuk közös mértékegységre a két sebességet! A kérdés $\\text{km/h}$-ban kéri a különbséget, ezért váltsuk át az $5\\text{ m/s}$-ot $\\text{km/h}$-ba a $3{,}6$-os szabállyal.`,
        figure: <UnitConversionCard />,
      },
      {
        text: `A $\\text{m/s} \\to \\text{km/h}$ irányban **szorzunk** $3{,}6$-tal: $5 \\cdot 3{,}6 = 18\\text{ km/h}$.`,
      },
      {
        text: `Hasonlítsuk össze: a kerékpáros $19{,}8\\text{ km/h} > 18\\text{ km/h}$, tehát a kerékpáros gyorsabb, mégpedig $19{,}8 - 18 = 1{,}8\\text{ km/h}$-val (ami $0{,}5\\text{ m/s}$-nak felel meg).`,
      },
    ],
    answer: `A kerékpáros gyorsabb $1{,}8\\text{ km/h}$-val ($19{,}8\\text{ km/h}$ vs. $18\\text{ km/h}$).`,
  },
  {
    type: 'example',
    title: 'Gyalog vagy kerékpárral az iskolába?',
    difficulty: 1,
    basedOn: 'Mit jelent a mozgásos feladat?',
    levels: HATODIK,
    problem: `Zsófi az iskolától $1{,}2\\text{ km}$-re lakik. Gyalog $4\\text{ km/h}$, kerékpárral $12\\text{ km/h}$ sebességgel szokott menni.
a) Hány perc az út gyalog, és hány perc kerékpárral?
b) Ha gyalog megy, legkésőbb mikor kell elindulnia, hogy $7{:}55$-re beérjen?`,
    figure: (
      <MotionPlanTable
        rows={[
          { label: 'Gyalog', s: '1,2 km', v: '4 km/h', t: '?' },
          { label: 'Kerékpárral', s: '1,2 km', v: '12 km/h', t: '?' },
        ]}
      />
    ),
    steps: [
      {
        text: `**a)** Mindkét sorban az idő hiányzik, ezért osztunk: $t = s : v$. Gyalog: $1{,}2 : 4 = 0{,}3\\text{ óra}$. Percbe váltva: $0{,}3 \\cdot 60 = 18\\text{ perc}$.`,
      },
      {
        text: `Kerékpárral: $1{,}2 : 12 = 0{,}1\\text{ óra} = 0{,}1 \\cdot 60 = 6\\text{ perc}$. (Józanész-próba: háromszor gyorsabban megy, ezért harmadannyi idő kell: $18 : 3 = 6$.)`,
      },
      {
        text: `**b)** Gyalog $18$ perc az út, ezért $7{:}55$-ből vonjunk vissza $18$ percet: $7{:}55 - 18\\text{ perc} = 7{:}37$.`,
      },
    ],
    answer: `a) Gyalog $18$ perc, kerékpárral $6$ perc; b) legkésőbb $7{:}37$-kor.`,
  },
  {
    type: 'example',
    title: 'Egy túra leolvasása idő–út grafikonról',
    difficulty: 1,
    basedOn: 'Idő–út grafikon leolvasása',
    levels: NYOLCADIK,
    problem: `Az alábbi grafikon egy kerékpáros útját mutatja.
a) Mekkora sebességgel haladt az első $2$ órában?
b) Mennyi ideig pihent, és milyen messze járt ekkor a kiindulóponttól?
c) Mekkora volt a sebessége a pihenő utáni szakaszon?`,
    figure: (
      <DistanceTimeGraph
        series={[
          {
            label: 'Kerékpáros',
            points: [
              { t: 0, s: 0 },
              { t: 2, s: 36 },
              { t: 3, s: 36 },
              { t: 5, s: 60 },
            ],
          },
        ]}
        tMax={5}
        sMax={70}
        tStep={1}
        sStep={10}
      />
    ),
    steps: [
      {
        text: `**a)** $0$-tól $2$ óráig a távolság $0\\text{ km}$-ről $36\\text{ km}$-re nőtt. A sebesség: $v_1 = \\frac{36}{2} = 18\\text{ km/h}$.`,
      },
      {
        text: `**b)** A vízszintes szakasz $t = 2$ órától $t = 3$ óráig tart, tehát $3 - 2 = 1\\text{ órán}$ át pihent, $36\\text{ km}$-re a kiindulóponttól.`,
      },
      {
        text: `**c)** $t = 3$ és $t = 5$ óra között ($\\Delta t = 2\\text{ óra}$) a megtett út $36\\text{ km}$-ről $60\\text{ km}$-re nőtt ($\\Delta s = 60 - 36 = 24\\text{ km}$). A sebesség: $v_2 = \\frac{24}{2} = 12\\text{ km/h}$.`,
      },
    ],
    answer: `a) $18\\text{ km/h}$; b) $1\\text{ órát}$ pihent, $36\\text{ km}$-re; c) $12\\text{ km/h}$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Egyidejű szembehaladás két város között',
    difficulty: 2,
    basedOn: 'Szemből haladás és találkozás',
    levels: HATODIK,
    problem: `Két város távolsága $175\\text{ km}$. Reggel $8{:}00$-kor elindul egymással szemben egy teherautó $42\\text{ km/h}$ és egy kisteherautó $28\\text{ km/h}$ sebességgel.
a) Hány óra múlva, és hány óra hány perckor találkoznak?
b) Hány kilométerre az első városból történik a találkozás?`,
    steps: [
      {
        text: `**a)** Mivel egyszerre indulnak egymással szemben, óránként a két sebesség összegével, azaz $42 + 28 = 70\\text{ km}$-rel közelednek egymáshoz.`,
        figure: (
          <MeetingCatchUpDiagram
            mode="meeting"
            leftName="T"
            rightName="K"
            leftSpeed="42 km/h"
            rightSpeed="28 km/h"
            totalDistanceLabel="175 km"
            meetLabel="?"
          />
        ),
      },
      {
        text: `A találkozásig eltelt idő: $t = \\frac{175}{70} = \\frac{5}{2} = 2{,}5\\text{ óra} = 2\\text{ óra } 30\\text{ perc}$.
Reggel $8{:}00 + 2\\text{ óra } 30\\text{ perc} = 10{:}30$-kor találkoznak.`,
      },
      {
        text: `**b)** Az első városból induló teherautó $2{,}5\\text{ óra}$ alatt $s_1 = 42 \\cdot 2{,}5 = 84 + 21 = 105\\text{ km}$-t tesz meg. (Ellenőrzés: a másik $28 \\cdot 2{,}5 = 70\\text{ km}$-t; $105 + 70 = 175\\text{ km}$.)`,
      },
    ],
    answer: `a) $2{,}5\\text{ óra}$ múlva, $10{:}30$-kor; b) $105\\text{ km}$-re az első városból.`,
  },
  {
    type: 'example',
    title: 'Kata utoléri az öccsét',
    difficulty: 2,
    basedOn: 'Utolérés és azonos irányú mozgás',
    levels: HATODIK,
    problem: `Marci $8{:}00$-kor gyalog indul el otthonról a nagymamájához $5\\text{ km/h}$ sebességgel. Nővére, Kata $8{:}30$-kor kerékpárral indul utána ugyanazon az úton, $15\\text{ km/h}$ sebességgel.
a) Hány órakor éri utol Kata Marcit?
b) Hány kilométerre vannak ekkor az otthonuktól?`,
    figure: (
      <MeetingCatchUpDiagram
        mode="catchup"
        leftName="K"
        rightName="M"
        leftSpeed="15 km/h"
        rightSpeed="5 km/h"
        gapLabel="?"
        meetLabel="?"
      />
    ),
    steps: [
      {
        text: `**Előny:** $8{:}00$ és $8{:}30$ között csak Marci halad, fél órán át: $5 \\cdot \\frac{1}{2} = 2{,}5\\text{ km}$. Amikor Kata elindul, Marci $2{,}5\\text{ km}$-re jár előtte.`,
      },
      {
        text: `**Behozás:** egy irányba mennek, ezért óránként a különbséggel, $15 - 5 = 10\\text{ km}$-rel fogy a távolság. A $2{,}5\\text{ km}$ ledolgozásához $2{,}5 : 10 = 0{,}25\\text{ óra} = 15\\text{ perc}$ kell.`,
        figure: (
          <GapSnapshots
            mode="catchup"
            v1={15}
            v2={5}
            d={2.5}
            times={[0, 0.125, 0.25]}
            names={['K', 'M']}
            timeLabels={['8:30', '+7,5 perc', '+15 perc']}
            caption="A távolság 2,5 km, 7,5 perc múlva 1,25 km, 15 perc múlva 0"
          />
        ),
      },
      {
        text: `**a)** $8{:}30 + 15\\text{ perc} = 8{:}45$-kor éri utol.`,
      },
      {
        text: `**b)** Kata $15$ perc ($\\frac{1}{4}$ óra) alatt $15 \\cdot \\frac{1}{4} = 3{,}75\\text{ km}$-t tesz meg. Ellenőrzés: Marci $8{:}00$-tól $8{:}45$-ig, $\\frac{3}{4}$ órán át ment: $5 \\cdot \\frac{3}{4} = 3{,}75\\text{ km}$. Egyezik.`,
      },
    ],
    answer: `a) $8{:}45$-kor; b) $3{,}75\\text{ km}$-re az otthonuktól.`,
  },
  {
    type: 'example',
    title: 'Horgászat a tónál: oda-vissza út pihenővel',
    difficulty: 2,
    basedOn: 'Többszakaszos mozgás és oda-vissza út',
    levels: HATODIK,
    problem: `Bence $9{:}00$-kor kerékpárral indul a $6\\text{ km}$-re lévő tóhoz. Odafelé $12\\text{ km/h}$-val teker, a tónál $40$ percig horgászik, hazafelé pedig fáradtan, $9\\text{ km/h}$-val megy.
a) Hány órakor ér haza?
b) Ha $10{:}30$-ra otthon kell lennie, legfeljebb hány percig horgászhat?`,
    figure: (
      <RoundTripSketch
        from="O"
        to="T"
        distanceLabel="6 km"
        goLabel="oda: 12 km/h, ? perc"
        backLabel="vissza: 9 km/h, ? perc"
        restLabel="40 perc ott"
        caption="O: otthon, T: tó"
      />
    ),
    steps: [
      {
        text: `Oda: $6 : 12 = \\frac{1}{2}$ óra $= 30$ perc. Vissza: $6 : 9 = \\frac{2}{3}$ óra $= \\frac{2}{3} \\cdot 60 = 40$ perc. (Az út ugyanannyi, de lassabban megy, ezért visszafelé tovább tart.)`,
      },
      {
        text: `**a)** A teljes idő a horgászattal együtt: $30 + 40 + 40 = 110\\text{ perc} = 1\\text{ óra } 50\\text{ perc}$. Így $9{:}00 + 1\\text{ óra } 50\\text{ perc} = 10{:}50$-kor ér haza.`,
        figure: (
          <SegmentTimeline
            startClock="9:00"
            segments={[
              { label: 'oda', minutes: 30, kind: 'move', detail: '6 km, 12 km/h' },
              { label: 'horgászat', minutes: 40, kind: 'rest' },
              { label: 'vissza', minutes: 40, kind: 'move', detail: '6 km, 9 km/h' },
            ]}
          />
        ),
      },
      {
        text: `**b)** $9{:}00$-tól $10{:}30$-ig $90$ perc telik el. Ebből a kerékpározás $30 + 40 = 70$ perc, a horgászatra $90 - 70 = 20$ perc marad.`,
      },
    ],
    answer: `a) $10{:}50$-kor; b) legfeljebb $20$ percig.`,
  },
  {
    type: 'example',
    title: 'Találkozás eltérő idejű indulással',
    difficulty: 2,
    basedOn: 'Szemből haladás és találkozás',
    levels: NYOLCADIK,
    problem: `Az egymástól $240\\text{ km}$-re lévő $A$ és $B$ városból két autó indul egymással szemben. Az $A$-ból induló autó $7{:}00$-kor rajtol $40\\text{ km/h}$ sebességgel, a $B$-ből induló pedig $8{:}00$-kor $60\\text{ km/h}$ sebességgel.
a) Mikor találkoznak?
b) Milyen messze lesznek ekkor $A$-tól?`,
    steps: [
      {
        text: `**a)** Számoljuk ki először az $A$-ból induló autó $1$ órás előnyét ($7{:}00$-tól $8{:}00$-ig): $s_{\\text{előny}} = 40 \\cdot 1 = 40\\text{ km}$.`,
        figure: (
          <MeetingCatchUpDiagram
            mode="meeting"
            leftName="A"
            rightName="B"
            leftSpeed="40 km/h"
            rightSpeed="60 km/h"
            totalDistanceLabel="240 km"
            headStartLabel="1 óra (40 km)"
            meetLabel="?"
          />
        ),
      },
      {
        text: `$8{:}00$-kor a két autó között már csak $240 - 40 = 200\\text{ km}$ a távolság. Ettől kezdve egyszerre haladnak szembe, közeledési sebességük $40 + 60 = 100\\text{ km/h}$.`,
      },
      {
        text: `A közös utazási idő $8{:}00$-tól: $t = \\frac{200}{100} = 2\\text{ óra}$. Tehát $8{:}00 + 2\\text{ óra} = 10{:}00$-kor találkoznak.`,
      },
      {
        text: `**b)** Az $A$-ból induló autó összesen $1 + 2 = 3\\text{ órát}$ ment $40\\text{ km/h}$-val, így $s_A = 40 \\cdot 3 = 120\\text{ km}$-re $A$-tól találkoznak. (Ellenőrzés: $B$ $2\\text{ óra}$ alatt $60 \\cdot 2 = 120\\text{ km}$-t tett meg, $120 + 120 = 240\\text{ km}$.)`,
      },
    ],
    answer: `a) $10{:}00$-kor; b) $120\\text{ km}$-re $A$-tól.`,
  },
  {
    type: 'example',
    title: 'Utolérés azonos irányban',
    difficulty: 2,
    basedOn: 'Utolérés és azonos irányú mozgás',
    levels: NYOLCADIK,
    problem: `Reggel $8{:}00$-kor elindul egy kerékpáros $A$-ból $15\\text{ km/h}$ sebességgel. Ugyaninnen, ugyanabba az irányba $9{:}00$-kor utána indul egy robogós $25\\text{ km/h}$ sebességgel.
a) Mikor éri utol a robogós a kerékpárost?
b) Hány kilométerre $A$-tól történik az utolérés?`,
    steps: [
      {
        text: `**a)** Az első órában ($8{:}00$–$9{:}00$) a kerékpáros egyedül halad, így $\\Delta s_0 = 15 \\cdot 1 = 15\\text{ km}$ előnyre tesz szert.`,
        figure: (
          <MeetingCatchUpDiagram
            mode="catchup"
            leftName="R"
            rightName="K"
            leftSpeed="25 km/h"
            rightSpeed="15 km/h"
            gapLabel="15 km"
            meetLabel="?"
          />
        ),
      },
      {
        text: `$9{:}00$-tól a robogós óránként $25 - 15 = 10\\text{ km}$-rel csökkenti a lemaradást. Az utolérési idő: $t = \\frac{15}{25 - 15} = \\frac{15}{10} = 1{,}5\\text{ óra} = 1\\text{ óra } 30\\text{ perc}$.`,
      },
      {
        text: `Tehát $9{:}00 + 1\\text{ óra } 30\\text{ perc} = 10{:}30$-kor éri utol.`,
      },
      {
        text: `**b)** A robogós $1{,}5\\text{ óra}$ alatt $25 \\cdot 1{,}5 = 37{,}5\\text{ km}$-t tesz meg. (Ellenőrzés: a kerékpáros $2{,}5\\text{ óra}$ alatt $15 \\cdot 2{,}5 = 37{,}5\\text{ km}$-t megy, pontosan ugyanannyit!)`,
      },
    ],
    answer: `a) $10{:}30$-kor; b) $37{,}5\\text{ km}$-re $A$-tól.`,
  },
  {
    type: 'example',
    title: 'Milyen gyorsan kell visszajönni a kívánt átlaghoz?',
    difficulty: 2,
    basedOn: 'Átlagsebesség',
    levels: NYOLCADIK,
    problem: `Egy autós $A$-ból a $90\\text{ km}$-re lévő $B$-be $45\\text{ km/h}$ átlagsebességgel jut el (sok volt a dugó). Mekkora sebességgel kell ugyanazon az úton visszajönnie, hogy az egész oda-vissza út átlagsebessége $60\\text{ km/h}$ legyen?`,
    figure: (
      <RoundTripSketch
        from="A"
        to="B"
        distanceLabel="90 km"
        goLabel="oda: 45 km/h"
        backLabel="vissza: ? km/h"
        caption="Az egész útra: átlagsebesség 60 km/h"
      />
    ),
    steps: [
      {
        text: `**A csábító, de hibás gondolat:** „$45$ és $x$ átlaga legyen $60$, tehát $x = 75$.” Ez csak akkor lenne igaz, ha a két sebességgel egyforma **ideig** menne. Itt egyforma **utat** tesz meg, ezért az időkkel kell számolni.`,
      },
      {
        text: `Az egész út $2 \\cdot 90 = 180\\text{ km}$. A $60\\text{ km/h}$-s átlaghoz az összes idő $180 : 60 = 3\\text{ óra}$ lehet.`,
      },
      {
        text: `Az odaút ideje $90 : 45 = 2\\text{ óra}$. A visszaútra tehát $3 - 2 = 1\\text{ óra}$ marad, így a szükséges sebesség $90 : 1 = 90\\text{ km/h}$.`,
        figure: (
          <SegmentTimeline
            segments={[
              { label: 'oda: 45 km/h', minutes: 120, kind: 'move', durationLabel: '2 óra', detail: '90 km' },
              { label: 'vissza: 90 km/h', minutes: 60, kind: 'move', durationLabel: '1 óra', detail: '90 km' },
            ]}
            caption="Összesen 3 óra alatt 180 km: 180 : 3 = 60 km/h"
          />
        ),
      },
      {
        text: `**Ellenőrzés:** $(90 + 90) : (2 + 1) = 180 : 3 = 60\\text{ km/h}$. A $75\\text{ km/h}$-val viszont a visszaút $90 : 75 = 1{,}2$ óra lenne, az átlag pedig $180 : 3{,}2 = 56{,}25\\text{ km/h}$, kevesebb a kívántnál.`,
      },
    ],
    answer: `$90\\text{ km/h}$ sebességgel (nem $75\\text{ km/h}$-val!).`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Többszakaszos utazás pihenővel és visszaszámolt indulással',
    difficulty: 3,
    basedOn: 'Többszakaszos mozgás és oda-vissza út',
    levels: HATODIK,
    problem: `Egy család $135\\text{ km}$-re lakó nagyszülőkhöz utazik. Az út első $75\\text{ km}$-ét autópályán $90\\text{ km/h}$ sebességgel teszik meg, majd megállnak $25\\text{ percre}$ pihenni. A hátralévő szakaszt $60\\text{ km/h}$ sebességgel folytatják.
Legkésőbb mikor kell elindulniuk otthonról, ha pontosan $11{:}00$-ra szeretnének megérkezni?`,
    steps: [
      {
        text: `Számoljuk ki az első szakasz idejét: $t_1 = \\frac{75}{90} = \\frac{5}{6}\\text{ óra}$. Váltsuk percre: $\\frac{5}{6} \\cdot 60 = 50\\text{ perc}$.`,
      },
      {
        text: `A második szakasz hossza: $135 - 75 = 60\\text{ km}$. Ennek ideje $60\\text{ km/h}$ sebességgel: $t_2 = \\frac{60}{60} = 1\\text{ óra} = 60\\text{ perc}$.`,
      },
      {
        text: `Adjuk össze a két menetidőt és a pihenőt: $t_{\\text{összes}} = 50\\text{ perc} + 25\\text{ perc} + 60\\text{ perc} = 135\\text{ perc} = 2\\text{ óra } 15\\text{ perc}$.`,
        figure: (
          <SegmentTimeline
            segments={[
              { label: 'autópálya', minutes: 50, kind: 'move', detail: '75 km, 90 km/h' },
              { label: 'pihenő', minutes: 25, kind: 'rest' },
              { label: 'országút', minutes: 60, kind: 'move', detail: '60 km, 60 km/h' },
            ]}
            caption="50 + 25 + 60 = 135 perc, a végén 11:00"
          />
        ),
      },
      {
        text: `Számoljunk vissza $11{:}00$-tól $2\\text{ óra } 15\\text{ percet}$: $11{:}00 - 2\\text{ óra} = 9{:}00$, és $9{:}00 - 15\\text{ perc} = 8{:}45$.`,
      },
    ],
    answer: `Legkésőbb $8{:}45$-kor kell elindulniuk.`,
  },
  {
    type: 'example',
    title: 'Vonattal a múzeumba: odaér-e időben Péter?',
    difficulty: 3,
    basedOn: 'Időpontok és menetidő',
    levels: HATODIK,
    problem: `Péter vonata $8{:}52$-kor indul. A célállomás $189\\text{ km}$-re van, a vonat menet közben $84\\text{ km/h}$ sebességgel halad, és útközben $3$ állomáson áll meg, mindegyiken $2$ percre. A célállomástól a múzeumig $2\\text{ km}$-t kell gyalogolnia $4\\text{ km/h}$ sebességgel.
a) Hány órakor érkezik a vonat?
b) Odaér-e Péter a múzeumba $11{:}40$-re? Ha nem, hány percet késik?`,
    steps: [
      {
        text: `**Menetidő:** $189 : 84 = 2{,}25\\text{ óra} = 2\\text{ óra } 15\\text{ perc}$ (mert $0{,}25\\text{ óra} = 15\\text{ perc}$). A megállások: $3 \\cdot 2 = 6\\text{ perc}$. A vonat teljes ideje $2\\text{ óra } 21\\text{ perc}$.`,
      },
      {
        text: `**a)** Lépjünk kerek órán át! $8{:}52 \\to 9{:}00$ ez $8$ perc, a maradék $2\\text{ óra } 21\\text{ perc} - 8\\text{ perc} = 2\\text{ óra } 13\\text{ perc}$. Így $9{:}00 + 2\\text{ óra } 13\\text{ perc} = 11{:}13$-kor érkezik.`,
        figure: (
          <SegmentTimeline
            startClock="8:52"
            segments={[
              { label: 'vonat', minutes: 141, kind: 'move', durationLabel: '2 óra 21 perc', detail: '189 km, 84 km/h + 6 perc állás' },
              { label: 'gyalog', minutes: 30, kind: 'move', durationLabel: '30 perc', detail: '2 km, 4 km/h' },
            ]}
            caption="A múzeumhoz érkezés: 11:43, a cél 11:40 volt"
          />
        ),
      },
      {
        text: `**b)** A gyaloglás ideje: $2 : 4 = 0{,}5\\text{ óra} = 30\\text{ perc}$. Péter tehát $11{:}13 + 30\\text{ perc} = 11{:}43$-kor ér a múzeumhoz. Ez $3$ perccel később van, mint $11{:}40$.`,
      },
    ],
    answer: `a) $11{:}13$-kor; b) nem ér oda, $3$ percet késik ($11{:}43$-kor érkezik).`,
  },
  {
    type: 'example',
    title: 'Átlagsebesség oda-vissza úton és ismeretlen távval',
    difficulty: 3,
    basedOn: 'Átlagsebesség',
    levels: NYOLCADIK,
    problem: `a) Egy kerékpáros felfelé a $18\\text{ km}$-es hegyi úton $9\\text{ km/h}$, lefelé ugyanazon az úton $18\\text{ km/h}$ sebességgel halad. Mennyi az egész útra számított átlagsebessége?
b) Egy autó $A$-ból $B$-be $30\\text{ km/h}$, majd vissza $B$-ből $A$-ba $60\\text{ km/h}$ sebességgel megy (az $A$–$B$ távolságot nem ismerjük). Mennyi az oda-vissza út átlagsebessége?`,
    steps: [
      {
        text: `**a)** Felfelé az idő: $t_1 = \\frac{18}{9} = 2\\text{ óra}$. Lefelé az idő: $t_2 = \\frac{18}{18} = 1\\text{ óra}$.`,
        figure: (
          <RoundTripSketch
            from="L"
            to="CS"
            distanceLabel="18 km"
            goLabel="fel: 9 km/h, 2 óra"
            backLabel="le: 18 km/h, 1 óra"
            caption="L: a hegy lába, CS: a csúcs"
          />
        ),
      },
      {
        text: `Összes út $s_{\\text{összes}} = 18 + 18 = 36\\text{ km}$, összes idő $t_{\\text{összes}} = 2 + 1 = 3\\text{ óra}$. Így $v_{\\text{átlag}} = \\frac{36}{3} = 12\\text{ km/h}$. *(Figyelem: nem $\\frac{9+18}{2} = 13{,}5\\text{ km/h}$!)*`,
      },
      {
        text: `**b)** Jelöljük az $A$ és $B$ közötti távolságot $d$-vel (vagy vegyünk fel egy kényelmes próbatávot, például $d = 60\\text{ km}$-t!). Betűvel általánosan: $t_1 = \\frac{d}{30}$ és $t_2 = \\frac{d}{60}$.`,
      },
      {
        text: `Az összes út $2d$, az összes idő $\\frac{d}{30} + \\frac{d}{60} = \\frac{2d + d}{60} = \\frac{3d}{60} = \\frac{d}{20}$. Ezért:
$$
v_{\\text{átlag}} = \\frac{2d}{\\frac{d}{20}} = 2d \\cdot \\frac{20}{d} = 40\\text{ km/h}
$$`,
      },
    ],
    answer: `a) $12\\text{ km/h}$; b) $40\\text{ km/h}$.`,
  },
  {
    type: 'example',
    title: 'Utolérés ismeretlen sebességekkel: egyenlet felírása',
    difficulty: 3,
    basedOn: 'Utolérés és azonos irányú mozgás',
    levels: NYOLCADIK,
    problem: `Egy busz elindul a pályaudvarról. Fél órával később ugyanonnan, ugyanazon az úton elindul utána egy személyautó, amely óránként $20\\text{ km}$-rel gyorsabb a busznál. Az autó az indulása után $2$ órával éri utol a buszt.
a) Mekkora a busz és az autó sebessége?
b) Hány kilométerre a pályaudvartól történik az utolérés?`,
    figure: (
      <MeetingCatchUpDiagram
        mode="catchup"
        leftName="A"
        rightName="B"
        leftSpeed="v + 20 km/h"
        rightSpeed="v km/h"
        gapLabel="fél óra előny"
        meetLabel="2 óra múlva"
      />
    ),
    steps: [
      {
        text: `Legyen a busz sebessége $v$ (km/h), az autóé $v + 20$. Táblázatba rendezve az utolérésig:`,
        figure: (
          <MotionPlanTable
            rows={[
              { label: 'Busz', s: '2,5 · v', v: 'v', t: '2,5 óra' },
              { label: 'Autó', s: '2 · (v + 20)', v: 'v + 20', t: '2 óra' },
            ]}
            caption="Utoléréskor ugyanott vannak: a két út egyenlő"
          />
        ),
      },
      {
        text: `A busz fél órával tovább ment, mint az autó: $2 + 0{,}5 = 2{,}5$ órát. Utoléréskor mindketten ugyanolyan messze vannak a pályaudvartól, ezért a két út egyenlő:
$$
2{,}5v = 2(v + 20)
$$`,
      },
      {
        text: `Bontsuk fel a zárójelet: $2{,}5v = 2v + 40$, vonjunk ki mindkét oldalból $2v$-t: $0{,}5v = 40$, tehát $v = 80$. A busz sebessége $80\\text{ km/h}$, az autóé $80 + 20 = 100\\text{ km/h}$.`,
      },
      {
        text: `**b)** Az autó $2$ óra alatt $100 \\cdot 2 = 200\\text{ km}$-t tesz meg. Ellenőrzés: a busz $2{,}5$ óra alatt $80 \\cdot 2{,}5 = 200\\text{ km}$-t. Egyezik. (Másképp is látszik: a busz előnye $80 \\cdot 0{,}5 = 40\\text{ km}$, az autó óránként $20\\text{ km}$-t hoz be, ehhez valóban $40 : 20 = 2$ óra kell.)`,
      },
    ],
    answer: `a) A busz $80\\text{ km/h}$, az autó $100\\text{ km/h}$; b) $200\\text{ km}$-re a pályaudvartól.`,
  },
  {
    type: 'example',
    title: 'Két túrázó utolérése idő–út grafikonon',
    difficulty: 3,
    basedOn: 'Idő–út grafikon leolvasása',
    levels: NYOLCADIK,
    problem: `Az ábrán Anna és Béla ugyanazon az útvonalon megtett útjának idő–út grafikonja látható.
a) Mennyivel később indult Béla, mint Anna?
b) Mikor és hány kilométernél érte utol Béla Annát?
c) Mekkora volt Anna és Béla átlagsebessége a teljes mozgása során ($0$–$5\\text{ óra}$, illetve $1$–$4\\text{ óra}$)?`,
    figure: (
      <DistanceTimeGraph
        series={[
          {
            label: 'Anna',
            points: [
              { t: 0, s: 0 },
              { t: 2, s: 30 },
              { t: 3, s: 30 },
              { t: 5, s: 60 },
            ],
          },
          {
            label: 'Béla',
            points: [
              { t: 1, s: 0 },
              { t: 4, s: 60 },
            ],
          },
        ]}
        tMax={5}
        sMax={70}
        tStep={1}
        sStep={10}
      />
    ),
    steps: [
      {
        text: `**a)** Anna grafikonja a $t = 0$ pontból, Béláé a $t = 1$ pontból indul, tehát Béla **$1$ órával később** indult.`,
      },
      {
        text: `**b)** A két görbe metszéspontja Anna vízszintes pihenőszakaszán ($s = 30\\text{ km}$) van. Béla egyenletes sebessége: $v_B = \\frac{60}{4 - 1} = 20\\text{ km/h}$. A $30\\text{ km}$-t $t_B = \\frac{30}{20} = 1{,}5\\text{ óra}$ alatt teszi meg, tehát $t = 1 + 1{,}5 = 2{,}5\\text{ óránál}$ ($2\\text{ óra } 30\\text{ perckor}$), $30\\text{ km}$-nél éri utol Annát.`,
      },
      {
        text: `**c)** Anna $60\\text{ km}$-t tett meg $5\\text{ óra}$ alatt (a pihenő is beleszámít az út idejébe!): $v_{\\text{átlag, Anna}} = \\frac{60}{5} = 12\\text{ km/h}$. Béla $60\\text{ km}$-t tett meg $3\\text{ óra}$ alatt: $v_{\\text{átlag, Béla}} = \\frac{60}{3} = 20\\text{ km/h}$.`,
      },
    ],
    answer: `a) $1$ órával később; b) $2{,}5$ óránál, $30\\text{ km}$-nél; c) Anna átlagsebessége $12\\text{ km/h}$, Béláé $20\\text{ km/h}$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Tizedes óra és óra–perc összekeverése',
    wrong: `„$2\\text{ óra } 15\\text{ perc} = 2{,}15\\text{ óra}$, és $1{,}4\\text{ óra} = 1\\text{ óra } 40\\text{ perc}$.”`,
    why: `Az óra $60$ percből áll, nem $100$-ból! A $15\\text{ perc}$ az óra negyede ($0{,}25\\text{ óra}$), míg a $0{,}4\\text{ óra} = 0{,}4 \\cdot 60 = 24\\text{ perc}$!`,
    right: `$2\\text{ óra } 15\\text{ perc} = 2{,}25\\text{ óra}$, és $1{,}4\\text{ óra} = 1\\text{ óra } 24\\text{ perc}$.`,
  },
  {
    type: 'mistake',
    title: 'A találkozás nem mindig félúton van',
    levels: HATODIK,
    wrong: `„A teherautó és a kisteherautó a $175\\text{ km}$-es út két végéről szemben indul, tehát a felénél, $175 : 2 = 87{,}5\\text{ km}$-nél találkoznak.”`,
    why: `Egyszerre indulnak, ezért a találkozásig **ugyanannyi ideig** mennek, nem ugyanannyi utat. A gyorsabb ($42\\text{ km/h}$) ugyanannyi idő alatt többet tesz meg, ezért a találkozási pont a **lassabbik** induló helyéhez van közelebb. Félúton csak egyforma sebességnél találkoznának.`,
    right: `Előbb az idő: $175 : (42 + 28) = 2{,}5\\text{ óra}$, utána az utak: $42 \\cdot 2{,}5 = 105\\text{ km}$ és $28 \\cdot 2{,}5 = 70\\text{ km}$. A találkozás az első várostól $105\\text{ km}$-re van.`,
  },
  {
    type: 'mistake',
    title: 'Utolérésnél elfelejtett előny',
    levels: HATODIK,
    wrong: `„Marci $5\\text{ km/h}$-val, Kata fél órával később $15\\text{ km/h}$-val indul. Kata $10\\text{ km/h}$-val gyorsabb, tehát fél óra alatt behozza a fél órás késést.”`,
    why: `A késést nem **időben**, hanem **távolságban** kell behozni. Amikor Kata elindul, Marci $5 \\cdot \\frac{1}{2} = 2{,}5\\text{ km}$-re jár előtte, és ezt a távolságot kell a $10\\text{ km/h}$-s különbséggel ledolgozni.`,
    right: `Előny $2{,}5\\text{ km}$, behozás óránként $15 - 5 = 10\\text{ km}$, tehát $2{,}5 : 10 = 0{,}25\\text{ óra} = 15$ perc alatt éri utol, $8{:}45$-kor.`,
  },
  {
    type: 'mistake',
    title: 'Átlagsebesség számítása a két sebesség átlagaként',
    levels: NYOLCADIK,
    wrong: `„Oda $50\\text{ km/h}$, vissza $70\\text{ km/h}$, tehát az átlagsebesség $60\\text{ km/h}$.”`,
    why: `Az odaúton a kisebb sebesség miatt **több időt** töltesz, mint a visszaúton! Emiatt a lassabb sebesség nagyobb súllyal esik latba, az átlagsebesség mindig kisebb lesz $60\\text{ km/h}$-nál.`,
    right: `Mindig $v_{\\text{átlag}} = \\frac{s_{\\text{összes}}}{t_{\\text{összes}}}$: pl. $350\\text{ km}$-es úton oda $7\\text{ óra}$, vissza $5\\text{ óra}$, így $\\frac{700}{12} = 58\\frac{1}{3}\\text{ km/h}$.`,
  },
  {
    type: 'mistake',
    title: 'Idő–út grafikonon a pihenőidő kihagyása az átlagsebességből',
    levels: NYOLCADIK,
    wrong: `„A grafikonon a túrázó $1$ órát állt, azt nem veszem bele az utazási időbe az átlagsebességnél.”`,
    why: `A teljes útra vonatkozó átlagsebesség a teljes eltelt időt használja az indulástól az érkezésig, amibe a közbülső megállás is beletartozik (kivéve, ha a feladat külön csak a *haladási* átlagsebességet kérdezi).`,
    right: `Oszd el a teljes utat a teljes eltelt idővel ($t_{\\text{vég}} - t_{\\text{kezd}}$)!`,
  },
  {
    type: 'tip',
    title: 'Váltás előbb, szorzás utána!',
    body: `Mindig a **számítás legelején** írd át az összes adatot összhangba ($\\text{km}$ és $\\text{óra}$, vagy $\\text{m}$ és $\\text{s}$), és írd melléjük a mértékegységet! Így azonnal látod, ha egy percet véletlenül óraként akartál beszorozni.`,
  },
  {
    type: 'tip',
    title: 'Készíts gyors vonalrajzot minden kétmozgós feladatnál!',
    body: `Rajzold fel az $A$ és $B$ pontot, nyíllal a haladási irányokat (szembe $\\to\\leftarrow$ vagy azonos irány $\\to\\to$), és írd a nyilak fölé a sebességeket! Ebből egy pillanat alatt látszik, hogy összeadni vagy kivonni kell-e a sebességeket.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kerékpáros találkozó és menetidő (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Péter és Dani két, egymástól $45\\text{ km}$-re lévő településről indulnak el reggel $9{:}00$-kor egymással szemben kerékpárral. Péter sebessége $18\\text{ km/h}$, Dani sebessége $12\\text{ km/h}$.
a) Hány óra múlva, és hány óra hány perckor találkoznak?
b) Hány kilométert tesz meg Péter a találkozásig?
c) Ha Dani a találkozás után $15\\text{ perc}$ pihenőt tart, majd változatlan $12\\text{ km/h}$-s sebességgel továbbteker Péter indulási helyéig, hány óra hány percre ér oda?`,
    steps: [
      {
        text: `**a)** Egymással szemben haladnak egyszerre indulva, így óránként $18 + 12 = 30\\text{ km}$-rel közelednek egymáshoz.
A találkozási idő: $t = \\frac{45}{30} = 1{,}5\\text{ óra} = 1\\text{ óra } 30\\text{ perc}$.
Így $9{:}00 + 1\\text{ óra } 30\\text{ perc} = 10{:}30$-kor találkoznak.`,
        figure: (
          <MeetingCatchUpDiagram
            mode="meeting"
            leftName="P"
            rightName="D"
            leftSpeed="18 km/h"
            rightSpeed="12 km/h"
            totalDistanceLabel="45 km"
            meetLabel="?"
          />
        ),
      },
      {
        text: `**b)** Péter $1{,}5\\text{ óra}$ alatt $18 \\cdot 1{,}5 = 27\\text{ km}$-t tesz meg.`,
      },
      {
        text: `**c)** Daninak még pontosan Péter által megtett $27\\text{ km}$-t kell letekernie $12\\text{ km/h}$-val: $t_2 = \\frac{27}{12} = \\frac{9}{4} = 2{,}25\\text{ óra} = 2\\text{ óra } 15\\text{ perc}$.
Ehhez hozzájön a $15\\text{ perces}$ pihenő, azaz $10{:}30$-tól összesen $2\\text{ óra } 30\\text{ perc}$ telik el: $10{:}30 + 2\\text{ óra } 30\\text{ perc} = 13{:}00$-ra ér célba.`,
      },
    ],
    answer: `a) $1{,}5\\text{ óra}$ múlva, $10{:}30$-kor; b) $27\\text{ km}$-t; c) $13{:}00$-ra.`,
    scoring: [
      `a) 2 pont: 1 pont a $30\\text{ km/h}$ közeledési sebesség és $1{,}5\\text{ óra}$ kiszámításáért, 1 pont a $10{:}30$-as időpontért.`,
      `b) 1 pont: a $27\\text{ km}$ helyes kiszámításáért.`,
      `c) 2 pont: 1 pont a hátralévő $2\\text{ óra } 15\\text{ perc}$ menetidőért, 1 pont a pihenő hozzáadásával kapott $13{:}00$ érkezésért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Két kiránduló idő–út grafikonja (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az alábbi grafikon Dávid és Eszter útját mutatja a kiindulóponttól mért távolság függvényében (az idő tengelyen a $0$ a reggel $8{:}00$-t jelenti).
a) Mekkora sebességgel haladt Dávid $8{:}00$-tól $9{:}30$-ig, és hány percet pihent a $60\\text{ km}$-es állomáson?
b) Mikor és a kiindulóponttól hány kilométerre találkozott Dávid és Eszter?
c) Mekkora Eszter sebessége?
d) Számítsd ki Dávid teljes, $8{:}00$-tól $12{:}00$-ig tartó útjának átlagsebességét!`,
    figure: (
      <DistanceTimeGraph
        series={[
          {
            label: 'Dávid',
            points: [
              { t: 0, s: 0 },
              { t: 1.5, s: 60 },
              { t: 2, s: 60 },
              { t: 4, s: 0 },
            ],
          },
          {
            label: 'Eszter',
            points: [
              { t: 1, s: 0 },
              { t: 3, s: 60 },
            ],
          },
        ]}
        tMax={4}
        sMax={70}
        tStep={0.5}
        sStep={15}
        xLabel="Idő (óra)"
        yLabel="Távolság (km)"
        tTickLabels={{
          0: '8:00',
          0.5: '8:30',
          1: '9:00',
          1.5: '9:30',
          2: '10:00',
          2.5: '10:30',
          3: '11:00',
          3.5: '11:30',
          4: '12:00',
        }}
      />
    ),
    steps: [
      {
        text: `**a)** $8{:}00$-tól $9{:}30$-ig ($1{,}5\\text{ óra}$) Dávid $60\\text{ km}$-t tett meg, így sebessége $v_1 = \\frac{60}{1{,}5} = 40\\text{ km/h}$. A vízszintes szakasz $9{:}30$-tól $10{:}00$-ig tart, tehát $30\\text{ percet}$ pihent.`,
      },
      {
        text: `**b)** A két grafikon pontosan a $10{:}30$-as függőleges vonalon, $45\\text{ km}$-nél metszi egymást. Ellenőrzés számítással: Dávid $10{:}00$-tól $2\\text{ óra}$ alatt tér vissza $60\\text{ km}$-ről ($30\\text{ km/h}$), így $10{:}30$-kor $60 - 15 = 45\\text{ km}$-nél jár; Eszter $9{:}00$-tól $10{:}30$-ig ($1{,}5\\text{ óra}$) $30\\text{ km/h}$-val $45\\text{ km}$-t tesz meg.`,
      },
      {
        text: `**c)** Eszter $9{:}00$-tól $11{:}00$-ig ($2\\text{ óra}$) tesz meg $60\\text{ km}$-t, tehát sebessége $v_E = \\frac{60}{2} = 30\\text{ km/h}$.`,
      },
      {
        text: `**d)** Dávid elment $60\\text{ km}$-re, majd vissza $0$-ra, tehát összes megtett útja $s_{\\text{összes}} = 60 + 60 = 120\\text{ km}$. A teljes eltelt idő $8{:}00$-tól $12{:}00$-ig $t_{\\text{összes}} = 4\\text{ óra}$. Ezért az átlagsebessége: $v_{\\text{átlag}} = \\frac{120}{4} = 30\\text{ km/h}$.`,
      },
    ],
    answer: `a) $40\\text{ km/h}$ és $30\\text{ perc}$ pihenő; b) $10{:}30$-kor, $45\\text{ km}$-nél; c) $30\\text{ km/h}$; d) $30\\text{ km/h}$.`,
    scoring: [
      `a) 2 pont: 1 pont Dávid $40\\text{ km/h}$-s sebességéért, 1 pont a $30\\text{ perces}$ pihenő leolvasásáért.`,
      `b) 1 pont: a találkozási pont ($10{:}30$, $45\\text{ km}$) helyes megadásáért.`,
      `c) 1 pont: Eszter $30\\text{ km/h}$-s sebességéért.`,
      `d) 2 pont: 1 pont a $120\\text{ km}$-es oda-vissza teljes út felismeréséért, 1 pont a $30\\text{ km/h}$ átlagsebességért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha bármelyik képletet, átváltást vagy grafikonos szabályt szeretnéd átismételni, kattints vissza a Tananyag fülre!`,
  },
];
