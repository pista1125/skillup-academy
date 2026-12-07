import React from 'react';
import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DecimalShiftFigure,
  ScientificOpsCompareFigure,
  AreaVolumeUnitsFigure,
  RoundingIntervalFigure,
  ErrorPropagationRectFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const normalalakKerekitesExamples: GradLessonBlock[] = [
  // ── Alapfeladatok (1) ───────────────────────────────────────
  {
    type: 'section',
    title: 'Alapfeladatok',
  },
  {
    type: 'example',
    title: 'Átírás normálalakra és tizedes alakra',
    difficulty: 1,
    basedOn: 'Átírás normálalakra és tizedes alakra',
    problem:
      'Írd fel normálalakban a $740\\,000$ és a $0{,}0000308$ számot, valamint írd fel tizedes tört alakban a $4{,}25 \\cdot 10^{-3}$ számot!',
    figure: <DecimalShiftFigure />,
    steps: [
      {
        text: '$740\\,000 > 10$: a tizedesvesszőt a végéről $5$ helyiértékkel balra toljuk a $7$-es mögé, így $740\\,000 = 7{,}4 \\cdot 10^5$.',
      },
      {
        text: '$0{,}0000308 < 1$: a tizedesvesszőt $5$ helyiértékkel jobbra toljuk a $3$-as mögé (a $3$-as előtt összesen $5$ nulla áll), így $0{,}0000308 = 3{,}08 \\cdot 10^{-5}$.',
      },
      {
        text: '$4{,}25 \\cdot 10^{-3}$ esetén a negatív kitevő miatt a tizedesvesszőt $3$ helyiértékkel balra toljuk: $0{,}00425$.',
      },
    ],
    answer: '$740\\,000 = 7{,}4 \\cdot 10^5$, $0{,}0000308 = 3{,}08 \\cdot 10^{-5}$, $4{,}25 \\cdot 10^{-3} = 0{,}00425$.',
  },
  {
    type: 'example',
    title: 'Szorzás és osztás normálalakban',
    difficulty: 1,
    basedOn: 'Műveletek normálalakú számokkal és számológép-használat',
    problem:
      'Végezd el az alábbi műveleteket, és az eredményt add meg normálalakban!\n\n' +
      'a) $(3{,}5 \\cdot 10^6) \\cdot (4 \\cdot 10^{-2})$  \n' +
      'b) $\\dfrac{2{,}4 \\cdot 10^3}{6 \\cdot 10^7}$',
    figure: <ScientificOpsCompareFigure />,
    steps: [
      {
        text: 'a) Szorzásnál a mantisszákat szorozzuk, a kitevőket összeadjuk: $(3{,}5 \\cdot 4) \\cdot 10^{6 + (-2)} = 14 \\cdot 10^4$.',
      },
      {
        text: 'Mivel $14 \\ge 10$, korrigálunk: $14 \\cdot 10^4 = (1{,}4 \\cdot 10^1) \\cdot 10^4 = 1{,}4 \\cdot 10^5$.',
      },
      {
        text: 'b) Osztásnál a mantisszákat osztjuk, a kitevőket kivonjuk: $\\dfrac{2{,}4}{6} \\cdot 10^{3 - 7} = 0{,}4 \\cdot 10^{-4}$.',
      },
      {
        text: 'Mivel $0{,}4 < 1$, korrigálunk: $0{,}4 \\cdot 10^{-4} = (4 \\cdot 10^{-1}) \\cdot 10^{-4} = 4 \\cdot 10^{-5}$.',
      },
    ],
    answer: 'a) $1{,}4 \\cdot 10^5$, b) $4 \\cdot 10^{-5}$.',
  },
  {
    type: 'example',
    title: 'Kerekítés különböző pontosságokra',
    difficulty: 1,
    basedOn: 'Kerekítés adott pontosságra és értékes jegyek',
    problem:
      'Kerekítsd a $48{,}7462$ számot: a) egészre, b) tizedekre, c) századokra, d) $3$ értékes jegyre!',
    steps: [
      {
        text: 'a) Egészre: a tizedesjegy $7 \\ge 5$, tehát felfelé kerekítünk: $49$.',
      },
      {
        text: 'b) Tizedekre: a századok helyén $4 < 5$ áll, tehát lefelé kerekítünk: $48{,}7$ (a távolabbi $6$-os nem számít!).',
      },
      {
        text: 'c) Századokra: az ezredek helyén $6 \\ge 5$ áll, tehát felfelé kerekítünk: $48{,}75$.',
      },
      {
        text: 'd) $3$ értékes jegyre: az első három jegy $4, 8, 7$, az ezt követő jegy $4 < 5$, így $48{,}7$.',
      },
    ],
    answer: 'a) $49$, b) $48{,}7$, c) $48{,}75$, d) $48{,}7$.',
  },

  // ── Közepes feladatok (2) ───────────────────────────────────
  {
    type: 'section',
    title: 'Közepes feladatok',
  },
  {
    type: 'example',
    title: 'Különböző kitevőjű normálalakú számok kivonása',
    difficulty: 2,
    basedOn: 'Műveletek normálalakú számokkal és számológép-használat',
    problem: 'Számítsd ki a $4{,}5 \\cdot 10^7 - 6{,}2 \\cdot 10^6$ különbséget, és add meg normálalakban!',
    steps: [
      {
        text: 'Kivonáshoz azonos $10$-es hatványra hozzuk a két tagot. A kisebb kitevőjűt írjuk át $10^7$-es alakra: $6{,}2 \\cdot 10^6 = 0{,}62 \\cdot 10^7$.',
      },
      {
        text: 'Kiemeljük a $10^7$-et: $(4{,}5 - 0{,}62) \\cdot 10^7 = 3{,}88 \\cdot 10^7$.',
      },
      {
        text: 'Ellenőrzés: $1 \\le 3{,}88 < 10$, tehát a végeredmény már szabályos normálalak.',
      },
    ],
    answer: '$3{,}88 \\cdot 10^7$.',
  },
  {
    type: 'example',
    title: 'Terület- és térfogategységek átváltása normálalakban',
    difficulty: 2,
    basedOn: 'SI-prefixumok és mértékegységek átváltása',
    problem:
      'Váltsd át az alábbi mennyiségeket, és az eredményt írd fel normálalakban!\n\n' +
      'a) $3{,}6\\text{ ha} = \\text{? cm}^2$  \n' +
      'b) $0{,}45\\text{ m}^3 = \\text{? ml}$',
    figure: <AreaVolumeUnitsFigure />,
    steps: [
      {
        text: 'a) $1\\text{ ha} = 10^4\\text{ m}^2$, és $1\\text{ m} = 10^2\\text{ cm} \\implies 1\\text{ m}^2 = (10^2)^2 = 10^4\\text{ cm}^2$.',
      },
      {
        text: 'Így $1\\text{ ha} = 10^4 \\cdot 10^4 = 10^8\\text{ cm}^2$, tehát $3{,}6\\text{ ha} = 3{,}6 \\cdot 10^8\\text{ cm}^2$.',
      },
      {
        text: 'b) $1\\text{ ml} = 1\\text{ cm}^3$, és $1\\text{ m}^3 = (10^2)^3 = 10^6\\text{ cm}^3 = 10^6\\text{ ml}$.',
      },
      {
        text: 'Tehát $0{,}45\\text{ m}^3 = 0{,}45 \\cdot 10^6\\text{ ml} = 4{,}5 \\cdot 10^5\\text{ ml}$.',
      },
    ],
    answer: 'a) $3{,}6 \\cdot 10^8\\text{ cm}^2$, b) $4{,}5 \\cdot 10^5\\text{ ml}$.',
  },
  {
    type: 'example',
    title: 'Nagyságrendi becslés és pontos számítás ellenőrzése',
    difficulty: 2,
    basedOn: 'Nagyságrendi becslés és a végeredmény ésszerű kerekítése',
    problem:
      'Becsüld meg fejben a $\\dfrac{6{,}14 \\cdot 10^8 \\cdot 2{,}95 \\cdot 10^{-4}}{1{,}82 \\cdot 10^2}$ tört értékét, majd számítsd ki $3$ értékes jegyre kerekítve!',
    steps: [
      {
        text: 'Becslés $1$ értékes jegyre kerekített tényezőkkel: $\\dfrac{6 \\cdot 10^8 \\cdot 3 \\cdot 10^{-4}}{2 \\cdot 10^2} = \\dfrac{18 \\cdot 10^4}{2 \\cdot 10^2} = 9 \\cdot 10^2 = 900$.',
      },
      {
        text: 'Pontos számítás: a kitevők $8 + (-4) - 2 = 2$, a mantisszák $\\dfrac{6{,}14 \\cdot 2{,}95}{1{,}82} = \\dfrac{18{,}113}{1{,}82} \\approx 9{,}9522$.',
      },
      {
        text: 'A végeredmény $9{,}9522 \\cdot 10^2 \\approx 9{,}95 \\cdot 10^2 = 995$. Ez jól illeszkedik a $900$-as nagyságrendi becsléshez.',
      },
    ],
    answer: 'Becslés: $\\approx 900$; pontos érték $3$ értékes jegyre: $995$ ($9{,}95 \\cdot 10^2$).',
  },

  // ── Nehezebb feladatok (3) ──────────────────────────────────
  {
    type: 'section',
    title: 'Nehezebb feladatok',
  },
  {
    type: 'example',
    title: 'Szöveges feladat kontextus szerinti kerekítéssel',
    difficulty: 3,
    basedOn: 'Nagyságrendi becslés és a végeredmény ésszerű kerekítése',
    problem:
      'Egy nappali festendő falfelülete $54{,}8\\text{ m}^2$. A falat két rétegben kell lefesteni. $1\\text{ liter}$ festék $12\\text{ m}^2$-re elegendő, a festéket pedig $2{,}5\\text{ literes}$ vödrökben árulják $7890\\text{ Ft/vödör}$ áron. Hány vödör festéket kell vásárolni, és mennyibe kerül?',
    steps: [
      {
        text: 'Két réteghez szükséges összfelület: $2 \\cdot 54{,}8 = 109{,}6\\text{ m}^2$.',
      },
      {
        text: 'Szükséges festékmennyiség: $\\dfrac{109{,}6}{12} = 9{,}133\\dots\\text{ liter}$ (nem kerekítünk közben!).',
      },
      {
        text: 'Vödrök száma: $\\dfrac{9{,}133\\dots}{2{,}5} = 3{,}653\\dots$ vödör. Mivel fél vödör nem vehető és a festéknek el kell fogynia a falra, **felfelé** kerekítünk: $4$ vödör kell.',
      },
      {
        text: 'Összköltség: $4 \\cdot 7890 = 31\\,560\\text{ Ft}$.',
      },
    ],
    answer: '$4$ vödör festéket kell vásárolni, ami $31\\,560\\text{ Ft}$-ba kerül.',
  },
  {
    type: 'example',
    title: 'Csillagászati számítás SI-egységekkel',
    difficulty: 3,
    basedOn: 'SI-prefixumok és mértékegységek átváltása',
    problem:
      'A Föld és a Nap átlagos távolsága $1{,}496 \\cdot 10^8\\text{ km}$, a fény sebessége vákuumban $3{,}00 \\cdot 10^8\\text{ m/s}$. Hány perc alatt ér el a napfény a Földre? Az eredményt tized percre kerekítve add meg!',
    steps: [
      {
        text: 'Először közös hosszmértékegységre (méterre) váltunk: $s = 1{,}496 \\cdot 10^8\\text{ km} = 1{,}496 \\cdot 10^8 \\cdot 10^3\\text{ m} = 1{,}496 \\cdot 10^{11}\\text{ m}$.',
      },
      {
        text: 'Az eltelt idő másodpercben: $t = \\dfrac{s}{c} = \\dfrac{1{,}496 \\cdot 10^{11}}{3{,}00 \\cdot 10^8} = \\dfrac{1{,}496}{3} \\cdot 10^3 \\approx 498{,}67\\text{ s}$.',
      },
      {
        text: 'Átváltás percre ($60$-nal osztunk): $\\dfrac{498{,}666\\dots}{60} \\approx 8{,}311\\text{ perc}$.',
      },
      {
        text: 'Tized percre kerekítve: $8{,}3\\text{ perc}$ (kb. $8\\text{ perc } 19\\text{ másodperc}$).',
      },
    ],
    answer: 'A napfény körülbelül $8{,}3\\text{ perc}$ alatt ér a Földre.',
  },

  // ── Emelt szintű feladatok ──────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Emelt szintű feladatok',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Kerekített adatok kerülete és különbsége',
    difficulty: 2,
    basedOn: 'Hibaterjedés összeadásnál és kivonásnál',
    problem:
      'Egy téglalap oldalai tized centiméterre kerekítve $a = 12{,}4\\text{ cm}$ és $b = 7{,}8\\text{ cm}$. Milyen határok között lehet a téglalap $K$ kerülete és az $a - b$ oldalkülönbség?',
    figure: <RoundingIntervalFigure />,
    steps: [
      {
        text: 'Tizedekre kerekítésnél a hibahatár $\\Delta = 0{,}05\\text{ cm}$, tehát $12{,}35 \\le a < 12{,}45$ és $7{,}75 \\le b < 7{,}85$.',
      },
      {
        text: 'A kerület $K = 2(a + b)$: $K_{\\min} = 2(12{,}35 + 7{,}75) = 40{,}2\\text{ cm}$, $K_{\\max} = 2(12{,}45 + 7{,}85) = 40{,}6\\text{ cm}$. Tehát $40{,}2 \\le K < 40{,}6\\text{ cm}$.',
      },
      {
        text: 'A különbségnél $(a - b)_{\\min} = a_{\\min} - b_{\\max} = 12{,}35 - 7{,}85 = 4{,}5\\text{ cm}$ és $(a - b)_{\\max} = a_{\\max} - b_{\\min} = 12{,}45 - 7{,}75 = 4{,}7\\text{ cm}$.',
      },
      {
        text: 'Mivel $b < 7{,}85$ és $a < 12{,}45$ szigorú egyenlőtlenségek, a különbség nyílt intervallumba esik: $4{,}5 < a - b < 4{,}7\\text{ cm}$.',
      },
    ],
    answer: '$40{,}2 \\le K < 40{,}6\\text{ cm}$, és $4{,}5 < a - b < 4{,}7\\text{ cm}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Sűrűség hibaterjedése (hányados korlátai)',
    difficulty: 3,
    basedOn: 'Hibaterjedés szorzásnál, osztásnál és hatványozásnál',
    problem:
      'Egy fémtest tömege $m = 216 \\pm 2\\text{ g}$, térfogata $V = 27{,}0 \\pm 0{,}5\\text{ cm}^3$. Határozd meg a $\\rho = \\dfrac{m}{V}$ sűrűség névleges értékét, a lehetséges legkisebb és legnagyobb értékét, valamint a legnagyobb relatív eltérését százalékban!',
    figure: <ErrorPropagationRectFigure />,
    steps: [
      {
        text: 'A mért adatok határai: $214 \\le m \\le 218\\text{ g}$ és $26{,}5 \\le V \\le 27{,}5\\text{ cm}^3$. Névleges sűrűség: $\\rho_0 = \\dfrac{216}{27{,}0} = 8{,}00\\text{ g/cm}^3$.',
      },
      {
        text: 'A legkisebb sűrűséget a legkisebb tömeg és a legnagyobb térfogat adja: $\\rho_{\\min} = \\dfrac{214}{27{,}5} \\approx 7{,}78\\text{ g/cm}^3$.',
      },
      {
        text: 'A legnagyobb sűrűséget a legnagyobb tömeg és a legkisebb térfogat adja: $\\rho_{\\max} = \\dfrac{218}{26{,}5} \\approx 8{,}23\\text{ g/cm}^3$.',
      },
      {
        text: 'A legnagyobb abszolút eltérés: $8{,}2264 - 8{,}00 = 0{,}2264\\text{ g/cm}^3$. A relatív hiba: $\\dfrac{0{,}2264}{8{,}00} \\approx 0{,}0283 = 2{,}83\\%$ (ez jól egyezik a $\\delta m + \\delta V \\approx 0{,}93\\% + 1{,}85\\% = 2{,}78\\%$ becsléssel).',
      },
    ],
    answer: 'Névleges sűrűség $8{,}00\\text{ g/cm}^3$, lehetséges tartomány $[7{,}78;\\, 8{,}23]\\text{ g/cm}^3$, maximális relatív hiba $\\approx 2{,}83\\%$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Közbenső kerekítés okozta hiba kamatos kamatnál',
    difficulty: 3,
    basedOn: 'Közbenső kerekítés veszélyei – miért tároljunk a számológépben?',
    problem:
      'Egy $1\\,000\\,000\\text{ Ft}$-os befektetés évi $4{,}5\\%$-os kamatos kamattal növekszik $15$ éven át ($K = 10^6 \\cdot 1{,}045^{15}$). Hány forinttal és hány százalékkal téved az a diák, aki az $1{,}045$ kamattényezőt hatványozás előtt $1{,}05$-re kerekíti?',
    steps: [
      {
        text: 'Pontos számítás: $K = 10^6 \\cdot 1{,}045^{15} \\approx 10^6 \\cdot 1{,}9352824 \\approx 1\\,935\\,282\\text{ Ft}$.',
      },
      {
        text: 'Kerekített kamattényezővel: $\\tilde{K} = 10^6 \\cdot 1{,}05^{15} \\approx 10^6 \\cdot 2{,}0789282 \\approx 2\\,078\\,928\\text{ Ft}$.',
      },
      {
        text: 'Abszolút hiba: $\\Delta K = 2\\,078\\,928 - 1\\,935\\,282 = 143\\,646\\text{ Ft}$.',
      },
      {
        text: 'Relatív hiba: $\\delta K = \\dfrac{143\\,646}{1\\,935\\,282} \\approx 0{,}0742 = 7{,}4\\%$. Egy látszólag apró ($0{,}48\\%$-os) kerekítés a $15$. hatványon több mint $15$-szörösére, $7{,}4\\%$-ra duzzadt!',
      },
    ],
    answer: 'A korai kerekítés $143\\,646\\text{ Ft}$-os ($7{,}4\\%$-os) tévedést okoz.',
  },

  // ── Tipikus hibák ───────────────────────────────────────────
  {
    type: 'section',
    title: 'Tipikus hibák',
  },
  {
    type: 'mistake',
    title: 'Nem korrigált „ál-normálalak”',
    wrong: '$(5 \\cdot 10^4) \\cdot (2{,}5 \\cdot 10^3) = 12{,}5 \\cdot 10^7$, vagy $0{,}4 \\cdot 10^{-3}$ marad a végeredményben.',
    why: 'Normálalakban az elöl álló $a$ tényezőnek kötelezően $1 \\le a < 10$ között kell lennie! A $12{,}5 \\ge 10$ és a $0{,}4 < 1$ nem felel meg a definíciónak, így az érettségin pontlevonás jár érte.',
    right: '$12{,}5 \\cdot 10^7 = 1{,}25 \\cdot 10^8$, illetve $0{,}4 \\cdot 10^{-3} = 4 \\cdot 10^{-4}$.',
  },
  {
    type: 'mistake',
    title: 'Összeadásnál a kitevők összeadása',
    wrong: '$3 \\cdot 10^4 + 2 \\cdot 10^3 = 5 \\cdot 10^7$.',
    why: 'A kitevők összeadása kizárólag **szorzásnál** érvényes! Összeadásnál és kivonásnál azonos helyiértékű ($10$-es hatványú) tagokat szabad csak összevonni.',
    right: '$3 \\cdot 10^4 + 2 \\cdot 10^3 = 3 \\cdot 10^4 + 0{,}2 \\cdot 10^4 = 3{,}2 \\cdot 10^4$.',
  },
  {
    type: 'mistake',
    title: 'Kétlépéses (lánc-) kerekítés',
    wrong: '$3{,}446$ tizedekre kerekítve: $3{,}446 \\to 3{,}45 \\to 3{,}5$.',
    why: 'Kerekítéskor mindig kizárólag a kért helyiértéket közvetlenül követő számjegyet nézzük az eredeti számban. Mivel $3{,}446 < 3{,}45$, közelebb van a $3{,}4$-hez, mint a $3{,}5$-höz!',
    right: 'A tizedes jegy ($4$) után $4$-es áll, ezért egy lépésben lefelé kerekítünk: $3{,}446 \\approx 3{,}4$.',
  },
  {
    type: 'mistake',
    title: 'Közbenső kerekítés többlépéses érettségi feladatban',
    wrong: 'Egy geometriai vagy gazdasági feladat közepén a $\\sqrt{3} \\approx 1{,}7$-tel vagy $\\frac{1}{3} \\approx 0{,}33$-dal számolsz tovább.',
    why: 'A korai kerekítés hibája a későbbi szorzások és hatványozások során felerősödik, így a végeredmény eltérhet a javítási útmutatóban elfogadott értéktől.',
    right: 'Tartsd meg a pontos alakot ($\\sqrt{3}$, $\\frac{1}{3}$) vagy használd a számológép memóriáját, és csak a végeredményt kerekítsd!',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Kivonás hibahatáránál a hibák kivonása',
    wrong: 'Ha $a = 15 \\pm 0{,}4$ és $b = 10 \\pm 0{,}3$, akkor $a - b = 5 \\pm (0{,}4 - 0{,}3) = 5 \\pm 0{,}1$.',
    why: 'A két mérés hibája ellentétes irányba is elmozdulhat ($a$ a legnagyobb, $b$ a legkisebb, vagy fordítva), ezért a bizonytalanság kivonásnál is **növekszik**, nem csökken!',
    right: '$a - b \\in [14{,}6 - 10{,}3;\\, 15{,}4 - 9{,}7] = [4{,}3;\\, 5{,}7]$, tehát $a - b = 5 \\pm 0{,}7$ ($\\Delta = 0{,}4 + 0{,}3 = 0{,}7$).',
  },

  // ── Így jöhet az érettségin ─────────────────────────────────
  {
    type: 'section',
    title: 'Így jöhet az érettségin',
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'I. rész – Adatközpont tárhelye (normálalak és SI-prefixumok)',
    points: 4,
    problem:
      'Egy adatközpont egyik meghajtójának kapacitása $1{,}8\\text{ TB}$ ($1\\text{ TB} = 10^{12}\\text{ bájt}$), egy nagyfelbontású fénykép mérete $4{,}5\\text{ MB}$ ($1\\text{ MB} = 10^6\\text{ bájt}$).\n\n' +
      'a) Írd fel mindkét adatmennyiséget bájtokban, normálalakban!  \n' +
      'b) Legfeljebb hány ilyen fénykép fér el a meghajtón? A választ normálalakban add meg!',
    steps: [
      {
        text: 'a) A meghajtó kapacitása: $1{,}8\\text{ TB} = 1{,}8 \\cdot 10^{12}\\text{ bájt}$. Egy fénykép mérete: $4{,}5\\text{ MB} = 4{,}5 \\cdot 10^6\\text{ bájt}$.',
      },
      {
        text: 'b) A fényképek száma a két mennyiség hányadosa: $\\dfrac{1{,}8 \\cdot 10^{12}}{4{,}5 \\cdot 10^6} = \\dfrac{1{,}8}{4{,}5} \\cdot 10^{12 - 6} = 0{,}4 \\cdot 10^6$.',
      },
      {
        text: 'Átírás szabályos normálalakra: $0{,}4 \\cdot 10^6 = 4 \\cdot 10^5$ fénykép.',
      },
    ],
    answer: 'a) $1{,}8 \\cdot 10^{12}\\text{ bájt}$ és $4{,}5 \\cdot 10^6\\text{ bájt}$; b) $4 \\cdot 10^5$ fénykép.',
    scoring: [
      'a) Mindkét mennyiség helyes normálalakú felírása: $1 + 1 = 2$ pont.',
      'b) A hányados helyes felírása és kiszámítása ($0{,}4 \\cdot 10^6$ vagy $400\\,000$): $1$ pont.',
      'b) A végeredmény helyes normálalakja ($4 \\cdot 10^5$): $1$ pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'II. rész – Kerti medence feltöltése és klórozása',
    points: 12,
    problem:
      'Egy téglatest alakú kerti medence alapjának belső méretei $6{,}4\\text{ m}$ és $3{,}5\\text{ m}$, a benne lévő víz mélysége $1{,}45\\text{ m}$.\n\n' +
      'a) Számítsd ki a medencében lévő víz térfogatát köbméterben, majd add meg literben, normálalakban!  \n' +
      'b) A medencét percenként $28\\text{ liter}$ vízhozamú csappal töltik fel. Hány óra alatt telik meg? Az eredményt tized órára kerekítve add meg!  \n' +
      'c) A víz fertőtlenítéséhez minden $10\\text{ m}^3$ vízhez $150\\text{ g}$ klórgranulátum szükséges. A granulátum $250\\text{ g}$-os dobozokban kapható. Legalább hány dobozt kell vásárolni egy teljes feltöltéshez?',
    steps: [
      {
        text: 'a) A víz térfogata: $V = 6{,}4 \\cdot 3{,}5 \\cdot 1{,}45 = 22{,}4 \\cdot 1{,}45 = 32{,}48\\text{ m}^3$. Mivel $1\\text{ m}^3 = 10^3\\text{ dm}^3 = 10^3\\text{ liter}$, ezért $V = 32{,}48 \\cdot 10^3\\text{ l} = 3{,}248 \\cdot 10^4\\text{ liter}$.',
      },
      {
        text: 'b) A feltöltési idő percben: $t = \\dfrac{32\\,480}{28} = 1160\\text{ perc}$.',
      },
      {
        text: 'Átváltás órára: $\\dfrac{1160}{60} = \\dfrac{58}{3} = 19{,}333\\dots\\text{ óra} \\approx 19{,}3\\text{ óra}$.',
      },
      {
        text: 'c) A szükséges klórgranulátum tömege: $\\dfrac{32{,}48}{10} \\cdot 150 = 3{,}248 \\cdot 150 = 487{,}2\\text{ g}$.',
      },
      {
        text: 'A szükséges dobozok száma: $\\dfrac{487{,}2}{250} = 1{,}9488$, tehát felfelé kerekítve legalább **$2$ dobozt** kell vásárolni.',
      },
    ],
    answer: 'a) $32{,}48\\text{ m}^3 = 3{,}248 \\cdot 10^4\\text{ liter}$; b) $19{,}3\\text{ óra}$; c) $2$ doboz.',
    scoring: [
      'a) A térfogat kiszámítása ($32{,}48\\text{ m}^3$): $2$ pont; átváltás literre és helyes normálalak ($3{,}248 \\cdot 10^4\\text{ l}$): $2$ pont.',
      'b) Feltöltési idő percben ($1160\\text{ perc}$): $2$ pont; átváltás órára és helyes tizedre kerekítés ($19{,}3\\text{ óra}$): $2$ pont.',
      'c) Szükséges klórmennyiség ($487{,}2\\text{ g}$): $2$ pont; dobozszám osztása és felfelé kerekítése ($2$ doboz): $2$ pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Telekmérés hibaterjedése és kerítéstervezés',
    points: 14,
    problem:
      'Egy téglalap alakú telek oldalait tized méterre kerekítve mérték meg: $a = 24{,}0\\text{ m}$ és $b = 15{,}0\\text{ m}$.\n\n' +
      'a) Add meg az $a$ és $b$ oldalak valódi hosszának lehetséges intervallumát!  \n' +
      'b) Határozd meg a telek területének legkisebb és legnagyobb lehetséges értékét, valamint a névleges területtől való legnagyobb lehetséges abszolút eltérését!  \n' +
      'c) Hány százalék a terület legnagyobb lehetséges relatív hibája a névleges értékhez képest? Hasonlítsd össze az oldalak maximális relatív hibáinak összegével!  \n' +
      'd) A telek körbekerítéséhez $2\\text{ m}$ hosszú kerítéspaneleket vásárolnak. Garantáltan elegendő-e $39$ panel a teljes kerülethez? Indokold!',
    steps: [
      {
        text: 'a) Tized méterre kerekítésnél $\\Delta = 0{,}05\\text{ m}$, így $23{,}95 \\le a < 24{,}05\\text{ m}$ és $14{,}95 \\le b < 15{,}05\\text{ m}$.',
      },
      {
        text: 'b) Névleges terület: $T_0 = 24{,}0 \\cdot 15{,}0 = 360\\text{ m}^2$. Legkisebb lehetséges terület: $T_{\\min} = 23{,}95 \\cdot 14{,}95 = 358{,}0525\\text{ m}^2$. Legnagyobb terület felső korlátja: $T_{\\max} = 24{,}05 \\cdot 15{,}05 = 361{,}9525\\text{ m}^2$.',
      },
      {
        text: 'Az eltérések: $360 - 358{,}0525 = 1{,}9475\\text{ m}^2$ és $361{,}9525 - 360 = 1{,}9525\\text{ m}^2$, tehát a legnagyobb lehetséges abszolút eltérés (felső korlát) $1{,}9525\\text{ m}^2$.',
      },
      {
        text: 'c) A terület relatív hibája: $\\delta T = \\dfrac{1{,}9525}{360} \\approx 0{,}005424 = 0{,}54\\%$. Az oldalak relatív hibái: $\\delta a = \\dfrac{0{,}05}{24} \\approx 0{,}208\\%$, $\\delta b = \\dfrac{0{,}05}{15} \\approx 0{,}333\\%$, összegük $0{,}542\\% \\approx 0{,}54\\%$ — gyakorlatilag megegyeznek.',
      },
      {
        text: 'd) A kerület felső korlátja: $K_{\\max} = 2(24{,}05 + 15{,}05) = 2 \\cdot 39{,}10 = 78{,}2\\text{ m}$. Mivel $39$ panel hossza csak $39 \\cdot 2 = 78\\text{ m} < 78{,}2\\text{ m}$, **$39$ panel nem garantáltan elegendő** (akár $78{,}15\\text{ m}$ is lehet a kerület, amihez már $40$ panel kell).',
      },
    ],
    answer:
      'a) $[23{,}95;\\, 24{,}05[$ és $[14{,}95;\\, 15{,}05[$; b) $[358{,}0525;\\, 361{,}9525[\\text{ m}^2$, max. eltérés $1{,}9525\\text{ m}^2$; c) $0{,}54\\%$, megegyezik $\\delta a + \\delta b$-vel; d) Nem garantáltan elegendő ($K_{\\max} = 78{,}2\\text{ m} > 78\\text{ m}$).',
    scoring: [
      'a) Mindkét kerekítési intervallum helyes megadása: $2$ pont.',
      'b) $T_{\\min}$ és $T_{\\max}$ kiszámítása: $3$ pont; legnagyobb abszolút eltérés megállapítása: $2$ pont.',
      'c) $\\delta T$ kiszámítása ($0{,}54\\%$): $2$ pont; $\\delta a + \\delta b$ kiszámítása és összehasonlítása: $2$ pont.',
      'd) $K_{\\max} = 78{,}2\\text{ m}$ kiszámítása és helyes következtetés: $3$ pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt II. rész – Szabadesés kísérlet hibaterjedése',
    points: 16,
    problem:
      'Egy fizikai laboratóriumban a szabadon eső test által megtett utat $s = 19{,}6 \\pm 0{,}2\\text{ m}$-nek, az esés idejét $t = 2{,}00 \\pm 0{,}05\\text{ s}$-nak mérték. A nehézségi gyorsulást a $g = \\dfrac{2s}{t^2}$ képlettel számítják.\n\n' +
      'a) Számítsd ki $g$ névleges értékét!  \n' +
      'b) Határozd meg $g$ legkisebb és legnagyobb lehetséges értékét két tizedesjegyre kerekítve!  \n' +
      'c) Számítsd ki az $s$ és $t$ mérések relatív hibáját százalékban, majd becsüld meg $g$ relatív hibáját a $\\delta g \\approx \\delta s + 2\\delta t$ közelítéssel! Melyik mérés pontatlansága okozza a nagyobb hibát?  \n' +
      'd) Hány százalék a $g$ valódi maximális relatív eltérése a névleges értékhez képest?',
    steps: [
      {
        text: 'a) Névleges érték: $g_0 = \\dfrac{2 \\cdot 19{,}6}{2{,}00^2} = \\dfrac{39{,}2}{4} = 9{,}80\\text{ m/s}^2$.',
      },
      {
        text: 'b) A határok: $19{,}4 \\le s \\le 19{,}8\\text{ m}$ és $1{,}95 \\le t \\le 2{,}05\\text{ s}$. Legkisebb érték (legkisebb $s$, legnagyobb $t$): $g_{\\min} = \\dfrac{2 \\cdot 19{,}4}{2{,}05^2} = \\dfrac{38{,}8}{4{,}2025} \\approx 9{,}2326 \\approx 9{,}23\\text{ m/s}^2$.',
      },
      {
        text: 'Legnagyobb érték (legnagyobb $s$, legkisebb $t$): $g_{\\max} = \\dfrac{2 \\cdot 19{,}8}{1{,}95^2} = \\dfrac{39{,}6}{3{,}8025} \\approx 10{,}4142 \\approx 10{,}41\\text{ m/s}^2$.',
      },
      {
        text: 'c) $\\delta s = \\dfrac{0{,}2}{19{,}6} \\approx 1{,}02\\%$, $\\delta t = \\dfrac{0{,}05}{2{,}00} = 2{,}50\\%$. A közelítő relatív hiba: $\\delta g \\approx 1{,}02\\% + 2 \\cdot 2{,}50\\% = 6{,}02\\%$. Az időmérés pontatlansága dominál: már önmagában nagyobb a relatív hibája, és a $t^2$ miatt kétszeres súllyal ($5\\%$) jelentkezik.',
      },
      {
        text: 'd) Valódi relatív eltérések: felfelé $\\dfrac{10{,}4142 - 9{,}80}{9{,}80} \\approx 6{,}27\\%$, lefelé $\\dfrac{9{,}80 - 9{,}2326}{9{,}80} \\approx 5{,}79\\%$. A maximális relatív eltérés tehát $6{,}27\\%$.',
      },
    ],
    answer:
      'a) $9{,}80\\text{ m/s}^2$; b) $g_{\\min} \\approx 9{,}23\\text{ m/s}^2$, $g_{\\max} \\approx 10{,}41\\text{ m/s}^2$; c) $\\delta s \\approx 1{,}02\\%$, $\\delta t = 2{,}50\\%$, $\\delta g \\approx 6{,}02\\%$ (az időmérés dominál); d) $6{,}27\\%$.',
    scoring: [
      'a) Névleges $g_0 = 9{,}80\\text{ m/s}^2$ kiszámítása: $2$ pont.',
      'b) $g_{\\min}$ helyes felírása és kiszámítása ($9{,}23\\text{ m/s}^2$): $3$ pont; $g_{\\max}$ helyes felírása és kiszámítása ($10{,}41\\text{ m/s}^2$): $3$ pont.',
      'c) $\\delta s$ és $\\delta t$ kiszámítása: $2$ pont; $\\delta g \\approx 6{,}02\\%$ és a domináns hibaforrás indoklása: $3$ pont.',
      'd) Mindkét irányú eltérés vizsgálata és a nagyobb ($6{,}27\\%$) kiválasztása: $3$ pont.',
    ],
  },
];
