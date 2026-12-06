import type { ExamType, LessonBlock } from '../../../types';
import {
  AnalogClockFigure,
  SpeedTimeConversionFigure,
  TimelineJumpFigure,
  TimetableTransferFigure,
  TimeZoneShiftFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 10.2 Idő: időpont, időtartam – KIDOLGOZOTT FELADATOK.
 */
export const idoExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin az idővel kapcsolatos feladatok főleg a **mutatós óra leolvasását**, az **érkezési vagy indulási időpont** kiszámítását ugyanazon a napon belül, valamint egy egyszerű **busz- vagy vonatmenetrend** értelmezését kérik.`,
    typicalTasks: [
      'Mennyi idő telt el két mutatós vagy digitális óraállás között?',
      'Mikor ér oda a vonat / mikor ér véget a film? (egész óra és perc ugrások)',
      'Menetrendből a megfelelő járat kiválasztása.',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az időszámításnál rendszeresen előkerül a **60-as váltószám** (óra–perc–másodperc), az **éjfélen átnyúló** időtartam, az **óra törtrésze** ($\\frac{3}{4}\\text{ óra}$, $\\frac{2}{5}\\text{ óra}$), valamint a több átszállásos **menetrendi feladatok** várakozási idővel.`,
    typicalTasks: [
      'Időátváltások másodperc, perc, óra, nap között (60-as váltószám).',
      'Éjszakai utazás vagy műszak időtartama éjfélen át (21:45 → 06:20).',
      'Többszakaszos menetrend átszállással és várakozási idővel.',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin az időszámítás két területen vizsgázik: egyrészt a **tizedes tört alakban adott időegységek** helyes átszámításában ($1{,}25\\text{ óra} = 1\\text{ óra } 15\\text{ perc}$), másrészt szöveges feladatokban (**időzóna-különbség**, illetve az idő és sebesség átszámítása **mozgásos feladatokhoz**).`,
    typicalTasks: [
      'Tizedes órák és percek átszámítása vegyes alakba és fordítva.',
      'Egyszerű időzónás utazási feladatok (pl. Budapest–London vagy Budapest–New York).',
      'Időkülönbség, perc → óra és km/h ↔ m/s átváltás mozgásos szöveges feladatokban.',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Mutatós óra leolvasása és időtartam ugyanazon a napon',
    difficulty: 1,
    basedOn: 'Időpont, időtartam és az óra leolvasása',
    levels: NEGYEDIK,
    problem: `Bori $14:20$-kor kezdett el zongorázni, és az órára nézve pontosan akkor fejezte be a gyakorlást, amikor a délutáni óra mutatói az ábrán látható helyzetben álltak.
a) Hány óra van az ábrán látható délutáni órán ($24$ órás formában)?
b) Hány percig gyakorolt Bori?`,
    figure: (
      <AnalogClockFigure
        hour={15}
        minute={10}
        digitalLabel="?"
        title="Befejezés időpontja (délután)"
        footer="Olvasd le az órát és a percet a mutatókról!"
        maxWidth={310}
      />
    ),
    steps: [
      {
        text: `**a)** A rövid mutató épp a $3$-as után jár, a hosszú mutató a $2$-esen áll ($2 \\cdot 5 = 10\\text{ perc}$). Délután van, ezért $12 + 3 = 15$ óra: $\\mathbf{15:10}$.`,
      },
      {
        text: `**b)** Számoljuk az időtartamot $14:20$-tól $15:10$-ig:
- $14:20 \\to 15:00$: $40\\text{ perc}$
- $15:00 \\to 15:10$: $10\\text{ perc}$
Összesen: $40 + 10 = \\mathbf{50\\text{ perc}}$.`,
      },
    ],
    answer: `a) $15:10$; b) $50$ perc.`,
  },
  {
    type: 'example',
    title: 'Alapvető időátváltások hét, nap, óra és perc között',
    difficulty: 1,
    basedOn: 'Az idő mértékegységei és a 60-as váltószám',
    levels: NEGYEDIK,
    problem: `Pótold a hiányzó számokat!
a) $3\\text{ hét } 4\\text{ nap} = \\square\\text{ nap}$
b) $2\\text{ nap } 6\\text{ óra} = \\square\\text{ óra}$
c) $145\\text{ perc} = \\square\\text{ óra } \\square\\text{ perc}$`,
    steps: [
      {
        text: `**a)** $1\\text{ hét} = 7\\text{ nap}$, így $3\\text{ hét} = 21\\text{ nap}$. Összesen: $21 + 4 = \\mathbf{25\\text{ nap}}$.`,
      },
      {
        text: `**b)** $1\\text{ nap} = 24\\text{ óra}$, így $2\\text{ nap} = 48\\text{ óra}$. Összesen: $48 + 6 = \\mathbf{54\\text{ óra}}$.`,
      },
      {
        text: `**c)** $2\\text{ óra} = 120\\text{ perc}$, a maradék $145 - 120 = 25\\text{ perc}$, tehát $\\mathbf{2\\text{ óra } 25\\text{ perc}}$.`,
      },
    ],
    answer: `a) $25\\text{ nap}$; b) $54\\text{ óra}$; c) $2\\text{ óra } 25\\text{ perc}$.`,
  },
  {
    type: 'example',
    title: 'Átváltás 60-as váltószámmal és óra törtrésze',
    difficulty: 1,
    basedOn: 'Törtrészek órából és percből',
    levels: HATODIK,
    problem: `Váltsd át a következő időket a kért egységbe!
a) $\\frac{3}{4}\\text{ óra} + 25\\text{ perc} = \\square\\text{ perc}$
b) $4\\text{ perc } 18\\text{ mp} = \\square\\text{ mp}$
c) $270\\text{ perc} = \\square\\text{ óra } \\square\\text{ perc}$`,
    steps: [
      {
        text: `**a)** $\\frac{3}{4}\\text{ óra} = (60 : 4) \\cdot 3 = 45\\text{ perc}$. Ehhez jön $25\\text{ perc}$: $45 + 25 = \\mathbf{70\\text{ perc}}$.`,
      },
      {
        text: `**b)** $1\\text{ perc} = 60\\text{ mp}$, így $4\\text{ perc} = 4 \\cdot 60 = 240\\text{ mp}$. Összesen: $240 + 18 = \\mathbf{258\\text{ mp}}$.`,
      },
      {
        text: `**c)** Osszuk el a $270$-et $60$-nal: $4 \\cdot 60 = 240$, a maradék $270 - 240 = 30$. Tehát $\\mathbf{4\\text{ óra } 30\\text{ perc}}$.`,
      },
    ],
    answer: `a) $70\\text{ perc}$; b) $258\\text{ mp}$; c) $4\\text{ óra } 30\\text{ perc}$.`,
  },
  {
    type: 'example',
    title: 'Másodpercből percbe és óra törtrészeinek összehasonlítása',
    difficulty: 1,
    basedOn: 'Törtrészek órából és percből',
    levels: HATODIK,
    problem: `a) Hány perc és hány másodperc $400\\text{ mp}$?
b) Melyik hosszabb: $\\frac{2}{3}\\text{ óra}$ vagy $\\frac{3}{5}\\text{ óra}$, és hány perccel?`,
    steps: [
      {
        text: `**a)** $6 \\cdot 60 = 360\\text{ mp}$, a maradék $400 - 360 = 40\\text{ mp}$, tehát $\\mathbf{6\\text{ perc } 40\\text{ mp}}$.`,
      },
      {
        text: `**b)** Számoljuk ki mindkettőt percben:
- $\\frac{2}{3}\\text{ óra} = (60 : 3) \\cdot 2 = 40\\text{ perc}$
- $\\frac{3}{5}\\text{ óra} = (60 : 5) \\cdot 3 = 36\\text{ perc}$
Tehát a $\\frac{2}{3}\\text{ óra}$ a hosszabb, pontosan $40 - 36 = \\mathbf{4\\text{ perccel}}$.`,
      },
    ],
    answer: `a) $6\\text{ perc } 40\\text{ mp}$; b) $\\frac{2}{3}\\text{ óra}$ a hosszabb, $4\\text{ perccel}$.`,
  },
  {
    type: 'example',
    title: 'Tizedes tört alakban adott idő átszámítása',
    difficulty: 1,
    basedOn: 'Tizedes törtként megadott idő átváltása',
    levels: NYOLCADIK,
    problem: `Számítsd át órára és percre (vagy percre és másodpercre), illetve tizedes órára!
a) $2{,}35\\text{ óra} = \\square\\text{ óra } \\square\\text{ perc}$
b) $3{,}4\\text{ perc} = \\square\\text{ perc } \\square\\text{ mp}$
c) $1\\text{ óra } 18\\text{ perc} = \\square\\text{ óra}$`,
    steps: [
      {
        text: `**a)** Az egész $2\\text{ óra}$, a törtrész $0{,}35 \\cdot 60 = 21\\text{ perc}$: $\\mathbf{2\\text{ óra } 21\\text{ perc}}$.`,
      },
      {
        text: `**b)** Az egész $3\\text{ perc}$, a törtrész $0{,}4 \\cdot 60 = 24\\text{ mp}$: $\\mathbf{3\\text{ perc } 24\\text{ mp}}$.`,
      },
      {
        text: `**c)** A $18$ perc az óra tört része: $\\frac{18}{60} = \\frac{3}{10} = 0{,}3\\text{ óra}$. Így összesen: $\\mathbf{1{,}3\\text{ óra}}$.`,
      },
    ],
    answer: `a) $2\\text{ óra } 21\\text{ perc}$; b) $3\\text{ perc } 24\\text{ mp}$; c) $1{,}3\\text{ óra}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Érkezési idő és egyszerű buszmenetrend',
    difficulty: 2,
    basedOn: 'Menetrendek és átszállásos feladatok',
    levels: NEGYEDIK,
    problem: `Az alábbi táblázat egy kirándulóbusz menetrendjét mutatja:

| Járat | Indulás (Főtér) | Érkezés (Kilátó) |
|---|---|---|
| A járat | $08:25$ | $09:10$ |
| B járat | $09:15$ | $10:05$ |
| C járat | $10:10$ | $10:50$ |

a) Hány percig utazunk a B járattal?
b) Melyik a legkésőbbi járat, amellyel biztosan odaérünk a $10:00$-kor kezdődő programra, és hány percet kell még várnunk a helyszínen?`,
    figure: (
      <TimelineJumpFigure
        points={['09:15', '10:00', '10:05']}
        jumps={['+45 p', '+5 p']}
        highlightMidnightIndex={-1}
        totalLabel="?"
        title="B járat menetideje (09:15 → 10:05)"
        footer="Előbb ugorj 10:00-ra, aztán 10:05-re!"
        maxWidth={430}
      />
    ),
    steps: [
      {
        text: `**a)** A B járat $09:15$-kor indul és $10:05$-kor ér oda.
$09:15$-től $10:00$-ig $45\\text{ perc}$, majd még $5\\text{ perc}$: $45 + 5 = \\mathbf{50\\text{ perc}}$.`,
      },
      {
        text: `**b)** A B járat $10:05$-kor érkezik, azzal már elkésnénk a $10:00$-s programról! Ezért az **A járatot** ($09:10$-es érkezés) kell választanunk.
Várakozási idő $09:10$-től $10:00$-ig: $60 - 10 = \\mathbf{50\\text{ perc}}$.`,
      },
    ],
    answer: `a) $50\\text{ perc}$; b) Az **A járat**, és $50\\text{ percet}$ várunk.`,
  },
  {
    type: 'example',
    title: 'Éjfélen átnyúló utazás és menetrendi átszállás',
    difficulty: 2,
    basedOn: 'Időtartam számítása egész órára ugrással és éjfélen át',
    levels: HATODIK,
    problem: `Egy nemzetközi éjszakai vonat $22:45$-kor indul Budapestről, és másnap reggel $07:15$-kor érkezik meg a célállomásra.
a) Mennyi ideig tartott az utazás?
b) Ha az utasoknak a célállomáson $\\frac{2}{5}\\text{ órát}$ kellett várniuk a csatlakozó buszra, hány óra hány perckor indult tovább a busz?`,
    figure: (
      <TimelineJumpFigure
        points={['22:45', '23:00', '00:00', '07:15']}
        jumps={['+15 p', '+1 óra', '+7 óra 15 p']}
        highlightMidnightIndex={2}
        totalLabel="?"
        title="Éjszakai vonatút: 22:45 → másnap 07:15"
        footer="Add össze az éjfél előtti és az éjfél utáni időt!"
        maxWidth={460}
      />
    ),
    steps: [
      {
        text: `**a)** Számoljunk éjfélig ($23:60 - 22:45$): $1\\text{ óra } 15\\text{ perc}$.
Éjfél után: $7\\text{ óra } 15\\text{ perc}$.
Összesen: $(1 + 7)\\text{ óra } + (15 + 15)\\text{ perc} = \\mathbf{8\\text{ óra } 30\\text{ perc}}$.`,
      },
      {
        text: `**b)** $\\frac{2}{5}\\text{ óra} = (60 : 5) \\cdot 2 = 24\\text{ perc}$.
Az érkezési időhöz adjunk $24$ percet: $07:15 + 24\\text{ perc} = \\mathbf{07:39}$.`,
      },
    ],
    answer: `a) $8\\text{ óra } 30\\text{ perc}$; b) $07:39$-kor.`,
  },
  {
    type: 'example',
    title: 'Időtartam kivonása 60-as kölcsönkéréssel',
    difficulty: 2,
    basedOn: 'Tipikus 60-as és 100-as csapdák és ellenőrzés',
    levels: HATODIK,
    problem: `Egy kerékpárverseny első szakasza $2\\text{ óra } 15\\text{ percig}$, a második szakasza pedig $1\\text{ óra } 48\\text{ percig}$ tartott.
a) Mennyi időt versenyzett a győztes összesen?
b) Mennyivel volt hosszabb az első szakasz a másodiknál?`,
    steps: [
      {
        text: `**a)** Adjuk össze az órákat és a perceket külön:
$(2 + 1)\\text{ óra} + (15 + 48)\\text{ perc} = 3\\text{ óra } 63\\text{ perc}$.
Mivel $63\\text{ perc} = 1\\text{ óra } 3\\text{ perc}$, az összes idő: $\\mathbf{4\\text{ óra } 3\\text{ perc}}$.`,
      },
      {
        text: `**b)** Kivonáskor a $15$ percből nem tudjuk kivonni a $48$ percet, ezért kérjünk kölcsön $1$ órát ($60$ percet):
$2\\text{ óra } 15\\text{ perc} = 1\\text{ óra } 75\\text{ perc}$.
Így a különbség: $(1 - 1)\\text{ óra} + (75 - 48)\\text{ perc} = \\mathbf{27\\text{ perc}}$.`,
      },
    ],
    answer: `a) $4\\text{ óra } 3\\text{ perc}$; b) $27\\text{ perccel}$.`,
  },
  {
    type: 'example',
    title: 'Repülőút időzóna-eltolódással',
    difficulty: 2,
    basedOn: 'Időzónák egyszerű esetben',
    levels: NYOLCADIK,
    problem: `Budapest és Dubaj között $+3$ óra az időeltolódás (amikor Budapesten $12:00$ óra van, Dubajban már $15:00$). Egy repülőgép helyi idő szerint $14:25$-kor száll fel Budapestről, és $5\\text{ óra } 45\\text{ perc}$ múlva landol Dubajban.
a) Hány óra van Budapesten a leszállás pillanatában?
b) Hány óra van helyi idő szerint Dubajban a leszállás pillanatában?`,
    figure: (
      <TimeZoneShiftFigure
        title="Időeltolódás Budapest és Dubaj között (+3 óra)"
        maxWidth={470}
      />
    ),
    steps: [
      {
        text: `**a)** Adjuk hozzá a repülési időt a budapesti induláshoz:
- $14:25 + 5\\text{ óra} = 19:25$
- $19:25 + 45\\text{ perc} = 19:70 = \\mathbf{20:10}$ (budapesti idő).`,
      },
      {
        text: `**b)** Dubajban $3$ órával **több** van, mint Budapesten:
$$20:10 + 3\\text{ óra} = \\mathbf{23:10}\\text{ (dubaji helyi idő)}.$$`,
      },
    ],
    answer: `a) $20:10$; b) $23:10$.`,
  },
  {
    type: 'example',
    title: 'Sebesség átváltása km/h és m/s között',
    difficulty: 2,
    basedOn: 'Idő a mozgásos feladatokban',
    levels: NYOLCADIK,
    problem: `a) Egy autó $90\\text{ km/h}$ sebességgel halad az autópályán. Hány métert tesz meg $1$ másodperc alatt, illetve $15$ másodperc alatt?
b) Egy sprinter $100\\text{ métert}$ $10$ másodperc alatt fut le. Hány $\\text{km/h}$ az átlagsebessége?`,
    figure: <SpeedTimeConversionFigure maxWidth={470} />,
    steps: [
      {
        text: `**a)** Váltsuk át a $90\\text{ km/h}$-t $\\text{m/s}$-ba ($: 3{,}6$):
$$90 : 3{,}6 = \\mathbf{25\\text{ m/s}}.$$
Ez azt jelenti, hogy $1$ másodperc alatt $25\\text{ métert}$, $15$ másodperc alatt pedig $15 \\cdot 25 = \\mathbf{375\\text{ métert}}$ tesz meg.`,
      },
      {
        text: `**b)** A sprinter sebessége: $v = \\frac{100\\text{ m}}{10\\text{ s}} = 10\\text{ m/s}$.
Váltsuk át $\\text{km/h}$-ba ($\\cdot 3{,}6$): $10 \\cdot 3{,}6 = \\mathbf{36\\text{ km/h}}$.`,
      },
    ],
    answer: `a) $25\\text{ m}$ ($25\\text{ m/s}$), $15$ mp alatt $375\\text{ m}$; b) $36\\text{ km/h}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Késő vonat és pontos időpont visszaszámolása',
    difficulty: 3,
    basedOn: 'Időtartam számítása egész órára ugrással és éjfélen át',
    levels: NEGYEDIK,
    problem: `Zoli egy $1\\text{ óra } 25\\text{ perces}$ mozifilmre ment. A film előtt $10\\text{ percig}$ reklámokat vetítettek, és a mozi végén $16:50$-kor lépett ki az ajtón.
a) Hány óra hány perckor kezdődött a vetítés (a reklámokkal együtt)?
b) Ha Zolinak $25\\text{ perc}$ a hazaút gyalog, és $15\\text{ perccel}$ a vetítés előtt ért a moziba, hány órától hány óráig volt távol otthonról összesen?`,
    steps: [
      {
        text: `**a)** A teljes bent töltött idő: $1\\text{ óra } 25\\text{ perc} + 10\\text{ perc} = 1\\text{ óra } 35\\text{ perc}$.
Számoljunk vissza $16:50$-től $1\\text{ óra } 35\\text{ percet}$:
- $16:50 - 1\\text{ óra} = 15:50$
- $15:50 - 35\\text{ perc} = \\mathbf{15:15}$.`,
      },
      {
        text: `**b)** A moziba érkezése ($15\\text{ perccel}$ a kezdés előtt): $15:15 - 15\\text{ perc} = 15:00$.
Indulása otthonról ($25\\text{ perccel}$ korábban): $15:00 - 25\\text{ perc} = \\mathbf{14:35}$.
Hazaérkezése ($16:50 + 25\\text{ perc}$): $16:50 + 10\\text{ perc} + 15\\text{ perc} = \\mathbf{17:15}$.`,
      },
    ],
    answer: `a) $15:15$-kor; b) $14:35$-től $17:15$-ig.`,
  },
  {
    type: 'example',
    title: 'Átszállásos menetrend és teljes utazási idő',
    difficulty: 3,
    basedOn: 'Menetrendek és átszállásos feladatok',
    levels: HATODIK,
    problem: `Marci Szegedre utazik busszal és vonattal. A busz $07:48$-kor indul a faluból, és $37\\text{ perc}$ alatt ér a vasútállomásra. Az állomásról az alábbi vonatok indulnak:
- 1. vonat: $08:20 \\to 09:55$
- 2. vonat: $08:42 \\to 10:10$
- 3. vonat: $09:05 \\to 10:30$
a) Mikor ér Marci a vasútállomásra, és melyik a legkorábbi vonat, amelyet elér (ha az átszálláshoz legalább $10\\text{ perc}$ kell)?
b) Mennyi a teljes utazási ideje a faluból Szegedre (a várakozással együtt)?`,
    figure: <TimetableTransferFigure maxWidth={470} />,
    steps: [
      {
        text: `**a)** A busz érkezése: $07:48 + 37\\text{ perc} = 07:48 + 12\\text{ perc} + 25\\text{ perc} = \\mathbf{08:25}$.
Az 1. vonat ($08:20$) már elment! A legkorábbi elérhető járat a **2. vonat ($08:42$)**, hiszen $08:25$-től $08:42$-ig $17\\text{ perc}$ áll rendelkezésre ($\\ge 10\\text{ perc}$).`,
      },
      {
        text: `**b)** Az első indulás $07:48$, a végső érkezés $10:10$.
Számoljunk időegyenesen:
- $07:48 \\to 08:00$: $12\\text{ perc}$
- $08:00 \\to 10:00$: $2\\text{ óra}$
- $10:00 \\to 10:10$: $10\\text{ perc}$
Teljes idő: $\\mathbf{2\\text{ óra } 22\\text{ perc}}$.`,
      },
    ],
    answer: `a) $08:25$-kor ér oda, a **2. vonatot** ($08:42$) éri el; b) $2\\text{ óra } 22\\text{ perc}$.`,
  },
  {
    type: 'example',
    title: 'Mozgásos feladat és tizedes idő átszámítása',
    difficulty: 3,
    basedOn: 'Idő a mozgásos feladatokban',
    levels: NYOLCADIK,
    problem: `Egy kerékpáros $08:20$-kor indul, és $24\\text{ km/óra}$ átlagsebességgel teker $30\\text{ km}$-t egy pihenőhelyig, ahol $0{,}4\\text{ órát}$ pihen. Ezután még $18\\text{ km}$-t tesz meg $20\\text{ km/óra}$ sebességgel.
a) Mennyi időt töltött a kerékpáros összesen az úton (a pihenővel együtt), órában tizedes törtként?
b) Hány óra hány perckor ér célba?`,
    steps: [
      {
        text: `**a)** Számítsuk ki az egyes szakaszok idejét órában ($t = \\frac{s}{v}$):
- Első szakasz: $t_1 = \\frac{30}{24} = \\frac{5}{4} = 1{,}25\\text{ óra}$.
- Pihenő: $t_p = 0{,}4\\text{ óra}$.
- Második szakasz: $t_2 = \\frac{18}{20} = \\frac{9}{10} = 0{,}9\\text{ óra}$.
Összes idő: $1{,}25 + 0{,}4 + 0{,}9 = \\mathbf{2{,}55\\text{ óra}}$.`,
      },
      {
        text: `**b)** Váltsuk át a $2{,}55\\text{ órát}$ órára és percre:
$0{,}55 \\cdot 60 = 33\\text{ perc}$, tehát a teljes időtartam $2\\text{ óra } 33\\text{ perc}$.
Érkezési időpont: $08:20 + 2\\text{ óra } 33\\text{ perc} = \\mathbf{10:53}$.`,
      },
    ],
    answer: `a) $2{,}55\\text{ óra}$; b) $10:53$-kor.`,
  },
  {
    type: 'example',
    title: 'Időzóna-visszaszámolás keletről nyugatra és éjfél átlépése',
    difficulty: 3,
    basedOn: 'Időzónák egyszerű esetben',
    levels: NYOLCADIK,
    problem: `New Yorkban $6$ órával kevesebb van, mint Budapesten ($-6$ óra). Egy éjszakai járat helyi idő szerint $19:45$-kor indul New Yorkból, és a repülési idő $8{,}5\\text{ óra}$.
a) Hány óra van New Yorkban a leszállás pillanatában (melyik napon)?
b) Hány óra van helyi idő szerint Budapesten a leszálláskor?`,
    steps: [
      {
        text: `**a)** A $8{,}5\\text{ óra} = 8\\text{ óra } 30\\text{ perc}$.
New York-i idő szerint: $19:45 + 8\\text{ óra } 30\\text{ perc} = 27:75 = 28:15$.
Mivel egy nap $24$ óra, $28:15 - 24:00 = \\mathbf{04:15}$ (másnap hajnalban).`,
      },
      {
        text: `**b)** Budapesten $6$ órával **több** van, mint New Yorkban ($+6$ óra):
$$04:15 + 6\\text{ óra} = \\mathbf{10:15}\\text{ (másnap délelőtt, budapesti idő)}.$$`,
      },
    ],
    answer: `a) Másnap $04:15$; b) másnap $10:15$.`,
  },

  // ── Tipikus hibák (4 db) ──────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A 09:05-ös időpontot „9 óra 50 perc”-nek vagy a kis mutatót a 10-esre olvassa',
    levels: NEGYEDIK,
    wrong: `„Ha $09:50$ van, a rövid óramutató még pontosan a $9$-esen áll.”`,
    why: `A rövid mutató folyamatosan halad a két szám között! $09:50$-kor már nagyon közel van a $10$-eshez, hiszen csak $10$ perc hiányzik $10:00$-ig!`,
    right: `Ha a rövid mutató a $9$-es és a $10$-es között van, az óra még mindig **$9$** (mert még nem érte el a $10$-est)!`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti a várakozási időt átszálláskor',
    levels: HATODIK,
    wrong: `„Ha a busz $30$ perc, a vonat $1$ óra $10$ perc, akkor a teljes utazás $1$ óra $40$ perc, függetlenül attól, mennyit vártam az állomáson.”`,
    why: `Az átszálláskor eltöltött várakozási idő is része a teljes utazási időtartamnak! Csak akkor egyezik meg a kettő, ha külön a „menetidőt” (utazással töltött időt) kérdezik.`,
    right: `Teljes utazási idő $= \\text{végső érkezés} - \\text{első indulás}$ (ez automatikusan tartalmazza a várakozást is!).`,
  },
  {
    type: 'mistake',
    title: 'Időzónás feladatnál fordított irányba állítja az órát',
    levels: NYOLCADIK,
    wrong: `„Ha Budapesten $12:00$ van és New Yorkban $06:00$ ($-6$ óra eltérés), akkor egy $15:00$-kor New Yorkból induló és $8$ órás repülés után $23:00 - 6:00 = 17:00$-kor szállunk le Budapesten.”`,
    why: `Budapest **keletebbre** van New Yorktól, ezért Budapesten $6$ órával **több** van ($+6$ óra), nem kevesebb!`,
    right: `New York-i idő szerint $15:00 + 8\\text{ óra} = 23:00$-kor szállunk le, ami Budapesten $+6$ órával több, azaz másnap reggel **$05:00$**!`,
  },
  {
    type: 'mistake',
    title: 'A 20 percet 0,2 órának írja be a sebességképletbe',
    levels: NYOLCADIK,
    wrong: `„$60\\text{ km/h}$ sebességgel $20$ perc alatt $60 \\cdot 0{,}2 = 12\\text{ km}$-t tesz meg az autó.”`,
    why: `A $0{,}2\\text{ óra}$ nem $20$ perc, hanem $0{,}2 \\cdot 60 = 12\\text{ perc}$! A $20\\text{ perc}$ az órának a **harmada** ($\\frac{20}{60} = \\frac{1}{3}\\text{ óra}$).`,
    right: `$20\\text{ perc} = \\frac{1}{3}\\text{ óra}$, így a megtett út $60 \\cdot \\frac{1}{3} = \\mathbf{20\\text{ km}}$.`,
  },
  {
    type: 'tip',
    title: 'A „23:60” trükk éjfél átlépésekor (6. osztály)',
    levels: HATODIK,
    body: `Ha $21:47$-től éjfélig ($24:00$) akarod kiszámolni az időt, ne $24:00$-ból próbálj kivonni! Írd át fejben a $24:00$-t úgy, hogy **$23\\text{ óra } 60\\text{ perc}$** ($23:60$). Így rögtön külön vonhatod ki az órákat és a perceket:
$$(23 - 21)\\text{ óra} = 2\\text{ óra}, \\qquad (60 - 47)\\text{ perc} = 13\\text{ perc} \\implies \\mathbf{2\\text{ óra } 13\\text{ perc}}!$$`,
  },

  // ── Így jöhet a felvételin (MEGLÉVŐK VÁLTOZATLANUL) ───────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Vonatút, múzeumlátogatás és érkezési idő (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Peti és osztálya múzeumba kirándul. A vonatuk $08:35$-kor indul, és $50\\text{ perc}$ múlva érkezik meg a városba. A vasútállomástól $15\\text{ perc}$ séta a múzeum.
a) Hány óra hány perckor szállnak le a vonatról?
b) Hány óra hány perckor érnek a múzeumba?
c) Ha a tárlatvezetés $10:00$-kor kezdődik, hány percet kell még várniuk a múzeum előtt?`,
    steps: [
      {
        text: `**a)** $08:35 + 50\\text{ perc}$: $08:35 + 25\\text{ perc} = 09:00$, maradék $25\\text{ perc}$ után $\\mathbf{09:25}$.`,
      },
      {
        text: `**b)** $09:25 + 15\\text{ perc} = \\mathbf{09:40}$.`,
      },
      {
        text: `**c)** $09:40$-től $10:00$-ig $60 - 40 = \\mathbf{20\\text{ perc}}$ van.`,
      },
    ],
    answer: `a) $09:25$-kor; b) $09:40$-kor; c) $20\\text{ percet}$.`,
    scoring: [
      `a) 2 pont: a 09:25-ös vonatérkezés kiszámításáért.`,
      `b) 1 pont: a 09:40-es múzeumi érkezésért.`,
      `c) 2 pont: a 20 perces várakozási idő helyes megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Éjszakai tábori őrség és törtidők (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Egy nyári táborban az éjszakai őrség $21:50$-től másnap $05:20$-ig tart, és $5$ egyenlő hosszú váltásra osztják fel.
a) Mennyi ideig tart a teljes éjszakai őrség (órában és percben, illetve csak percben)?
b) Hány percig őrködik egy csapattag (egy váltás)?
c) Ha az első őrség pontban $21:50$-kor kezdődik, mikor veszi át a stafétát a harmadik őrség?`,
    steps: [
      {
        text: `**a)** Éjfélig ($23:60 - 21:50$): $2\\text{ óra } 10\\text{ perc}$. Éjfél után: $5\\text{ óra } 20\\text{ perc}$.
Összesen: $\\mathbf{7\\text{ óra } 30\\text{ perc}}$. Percben: $7 \\cdot 60 + 30 = \\mathbf{450\\text{ perc}}$.`,
      },
      {
        text: `**b)** Egy váltás hossza: $450 : 5 = \\mathbf{90\\text{ perc}}$ ($1\\text{ óra } 30\\text{ perc}$).`,
      },
      {
        text: `**c)** A harmadik őrség két teljes váltás ($2 \\cdot 90 = 180\\text{ perc} = 3\\text{ óra}$) elteltével kezd:
$$21:50 + 3\\text{ óra} = 24:50 = \\mathbf{00:50}\\text{ (másnap hajnalban)}.$$`,
      },
    ],
    answer: `a) $7\\text{ óra } 30\\text{ perc}$ ($450\\text{ perc}$); b) $90\\text{ perc}$; c) $00:50$-kor.`,
    scoring: [
      `a) 2 pont: 1 pont a 7 óra 30 percért, 1 pont a 450 percért.`,
      `b) 2 pont: a 90 perc (1 óra 30 perc) kiszámításáért.`,
      `c) 2 pont: a 00:50-es időpont éjféli átlépéssel való megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Tizedes idő, időzóna és utazási terv (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Anna repülővel utazik Budapestről Dublinba, ahol $-1$ óra az időeltolódás (Dublinban $1$ órával kevesebb van). A gép budapesti idő szerint $11:40$-kor indul, és a repülési idő $3{,}15\\text{ óra}$.
a) Fejezd ki a $3{,}15\\text{ órát}$ órában és percben!
b) Hány óra hány perckor száll le a gép Dublinban helyi idő szerint?
c) Ha a dublini szállodába egy helyi busz $1{,}2\\text{ óra}$ alatt viszi el, és $25\\text{ percet}$ vár a csomagokra a leszállás után, hány órakor ér a szállodába?`,
    steps: [
      {
        text: `**a)** $0{,}15\\text{ óra} = 0{,}15 \\cdot 60 = 9\\text{ perc}$, tehát $\\mathbf{3\\text{ óra } 9\\text{ perc}}$.`,
      },
      {
        text: `**b)** Budapesti idő szerint érkezés: $11:40 + 3\\text{ óra } 9\\text{ perc} = 14:49$.
Dublini helyi idő ($-1$ óra): $14:49 - 1\\text{ óra} = \\mathbf{13:49}$.`,
      },
      {
        text: `**c)** A $1{,}2\\text{ óra} = 1\\text{ óra} + 0{,}2 \\cdot 60\\text{ perc} = 1\\text{ óra } 12\\text{ perc}$.
Összes plusz idő a leszállás után: $25\\text{ perc} + 1\\text{ óra } 12\\text{ perc} = 1\\text{ óra } 37\\text{ perc}$.
Érkezés a szállodába: $13:49 + 1\\text{ óra } 37\\text{ perc} = 14:86 = \\mathbf{15:26}$.`,
      },
    ],
    answer: `a) $3\\text{ óra } 9\\text{ perc}$; b) $13:49$; c) $15:26$.`,
    scoring: [
      `a) 2 pont: a 0,15 · 60 = 9 perc felismeréséért és a 3 óra 9 percért.`,
      `b) 2 pont: 1 pont a 14:49-ért, 1 pont a helyi idő (-1 óra = 13:49) megadásáért.`,
      `c) 2 pont: 1 pont az 1,2 óra = 1 óra 12 percért, 1 pont a 15:26 végeredményért.`,
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'theory',
    body: `Szeretnéd átismételni az óra leolvasását és az időmértékegységek váltószámait? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni az éjfél átlépését és az óra törtrészeit? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a tizedes időegységek átszámítását és az időzónákat? Kattints vissza a Tananyag fülre!`,
  },
];
