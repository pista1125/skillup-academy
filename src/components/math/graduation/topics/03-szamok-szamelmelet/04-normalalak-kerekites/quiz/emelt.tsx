import React from 'react';
import type { PracticeQuizSet } from '../../../../types';
import {
  EmeltIntervalFigure,
  EmeltSubErrorFigure,
  EmeltRectErrorFigure,
  EmeltCubeErrorFigure,
  EmeltDensityFigure,
} from './emelt-figures';

export const normalalakKerekitesEmeltQuiz: PracticeQuizSet = {
  easy: [
    {
      id: 'nrm-e-e-1',
      question: 'Egy valós $x$ szám tizedekre kerekített értéke $7{,}2$. Melyik intervallumba esik $x$?',
      figure: <EmeltIntervalFigure />,
      options: ['$[7{,}1;\\, 7{,}3[$', '$[7{,}15;\\, 7{,}25[$', '$]7{,}15;\\, 7{,}25]$', '$[7{,}15;\\, 7{,}25]$'],
      correctAnswer: 1,
      explanation:
        'Tizedekre kerekítésnél $d = 0{,}1$, tehát a hibahatár $d/2 = 0{,}05$. A $7{,}15$ még $7{,}2$-re kerekítődik, a $7{,}25$ már $7{,}3$-ra, így $[7{,}15;\\, 7{,}25[$.',
      questionTypeBadge: 'Kerekítési intervallum',
    },
    {
      id: 'nrm-e-e-2',
      question: 'Egy pozitív számot százasokra kerekítve $1600$-at kapunk. Mennyi a maximális lehetséges abszolút kerekítési hiba?',
      options: ['$100$', '$25$', '$50$', '$0{,}5$'],
      correctAnswer: 2,
      explanation:
        'A kerekítési egység $d = 100$, a maximális kerekítési hiba ennek a fele: $\\Delta = 100 / 2 = 50$.',
      questionTypeBadge: 'Kerekítési hiba',
    },
    {
      id: 'nrm-e-e-3',
      question: 'Egy rúd pontos hossza $50{,}0\\text{ cm}$, a mért érték $49{,}2\\text{ cm}$. Mennyi a mérés **abszolút hibája**?',
      options: ['$0{,}8\\text{ cm}$', '$-0{,}8\\text{ cm}$', '$1{,}6\\%$', '$0{,}016\\text{ cm}$'],
      correctAnswer: 0,
      explanation:
        'Az abszolút hiba mindig nemnegatív, és a pontos meg a mért érték különbségének abszolút értéke: $|50{,}0 - 49{,}2| = 0{,}8\\text{ cm}$.',
      questionTypeBadge: 'Abszolút hiba',
    },
    {
      id: 'nrm-e-e-4',
      question: 'Egy rúd pontos hossza $50{,}0\\text{ cm}$, a mért érték $49{,}0\\text{ cm}$. Hány százalék a mérés **relatív hibája**?',
      options: ['$1\\%$', '$0{,}5\\%$', '$4\\%$', '$2\\%$'],
      correctAnswer: 3,
      explanation:
        'Az abszolút hiba $\\Delta = |50{,}0 - 49{,}0| = 1{,}0\\text{ cm}$, a relatív hiba $\\delta = \\dfrac{1{,}0}{50{,}0} = 0{,}02 = 2\\%$.',
      questionTypeBadge: 'Relatív hiba',
    },
    {
      id: 'nrm-e-e-5',
      question: 'Ha $a = 12{,}0 \\pm 0{,}3\\text{ cm}$ és $b = 8{,}0 \\pm 0{,}2\\text{ cm}$, mennyi az $a + b$ összeg maximális abszolút hibája?',
      options: ['$0{,}1\\text{ cm}$', '$0{,}5\\text{ cm}$', '$0{,}25\\text{ cm}$', '$0{,}06\\text{ cm}$'],
      correctAnswer: 1,
      explanation:
        'Összeadásnál az abszolút hibahatárok összeadódnak: $\\Delta(a + b) = 0{,}3 + 0{,}2 = 0{,}5\\text{ cm}$.',
      questionTypeBadge: 'Hibaterjedés',
    },
    {
      id: 'nrm-e-e-6',
      question: 'Ha $a = 15{,}0 \\pm 0{,}4$ és $b = 9{,}0 \\pm 0{,}3$, mennyi az $a - b$ különbség maximális abszolút hibája?',
      figure: <EmeltSubErrorFigure />,
      options: ['$0{,}1$', '$0{,}35$', '$0{,}7$', '$0{,}4$'],
      correctAnswer: 2,
      explanation:
        'Kivonásnál az abszolút hibahatárok szintén **összeadódnak**: $a - b \\in [14{,}6 - 9{,}3;\\, 15{,}4 - 8{,}7] = [5{,}3;\\, 6{,}7]$, tehát $\\Delta(a - b) = 0{,}4 + 0{,}3 = 0{,}7$.',
      questionTypeBadge: 'Hibaterjedés',
    },
    {
      id: 'nrm-e-e-7',
      question: 'Mennyi a $\\sqrt{1{,}6 \\cdot 10^7}$ kifejezés értéke normálalakban?',
      options: ['$4 \\cdot 10^3$', '$4 \\cdot 10^{3{,}5}$', '$1{,}6 \\cdot 10^3$', '$4 \\cdot 10^4$'],
      correctAnswer: 0,
      explanation:
        'Páros kitevőre alakítunk: $\\sqrt{1{,}6 \\cdot 10^7} = \\sqrt{16 \\cdot 10^6} = 4 \\cdot 10^3$.',
      questionTypeBadge: 'Normálalak',
    },
    {
      id: 'nrm-e-e-8',
      question: 'Egy pozitív szám egészre kerekített értéke $25$. Melyik szám **NEM** lehetett az eredeti szám?',
      options: ['$24{,}5$', '$25{,}49$', '$24{,}99$', '$25{,}5$'],
      correctAnswer: 3,
      explanation:
        'Az egészre $25$-re kerekítődő számok intervalluma $[24{,}5;\\, 25{,}5[$. A $25{,}5$ már felfelé, $26$-ra kerekítődik.',
      questionTypeBadge: 'Kerekítési intervallum',
    },
    {
      id: 'nrm-e-e-9',
      question: 'Az alábbi négy mérés közül melyiknek a **legkisebb** a relatív hibája?',
      options: ['$20 \\pm 0{,}5\\text{ cm}$', '$80 \\pm 1{,}6\\text{ cm}$', '$10 \\pm 0{,}3\\text{ cm}$', '$50 \\pm 1{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation:
        'A relatív hibák sorban: $0{,}5/20 = 2{,}5\\%$, $1{,}6/80 = 2{,}0\\%$, $0{,}3/10 = 3{,}0\\%$, $1{,}5/50 = 3{,}0\\%$. A legkisebb a $2{,}0\\%$.',
      questionTypeBadge: 'Relatív hiba',
    },
    {
      id: 'nrm-e-e-10',
      question: 'Mennyi $(2{,}5 \\cdot 10^{-4}) \\cdot (8 \\cdot 10^9)$ normálalakban?',
      options: ['$2 \\cdot 10^5$', '$20 \\cdot 10^5$', '$2 \\cdot 10^6$', '$2 \\cdot 10^4$'],
      correctAnswer: 2,
      explanation:
        '$(2{,}5 \\cdot 8) \\cdot 10^{-4 + 9} = 20 \\cdot 10^5 = 2 \\cdot 10^6$.',
      questionTypeBadge: 'Normálalak',
    },
  ],

  medium: [
    {
      id: 'nrm-e-m-1',
      question: 'Egy téglalap oldalai $a = 8{,}0 \\pm 0{,}2\\text{ cm}$ és $b = 5{,}0 \\pm 0{,}1\\text{ cm}$. Mennyi a téglalap **legnagyobb** lehetséges területe?',
      figure: <EmeltRectErrorFigure />,
      options: ['$40{,}00\\text{ cm}^2$', '$41{,}82\\text{ cm}^2$', '$41{,}80\\text{ cm}^2$', '$42{,}00\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation:
        'A legnagyobb területet a két felső korlát szorzata adja: $T_{\\max} = a_{\\max} \\cdot b_{\\max} = 8{,}2 \\cdot 5{,}1 = 41{,}82\\text{ cm}^2$.',
      questionTypeBadge: 'Terület hibaterjedése',
    },
    {
      id: 'nrm-e-m-2',
      question: 'Egy téglalap oldalai $a = 8{,}0 \\pm 0{,}2\\text{ cm}$ és $b = 5{,}0 \\pm 0{,}1\\text{ cm}$. Mennyi a téglalap **legkisebb** lehetséges kerülete?',
      options: ['$25{,}4\\text{ cm}$', '$25{,}7\\text{ cm}$', '$26{,}0\\text{ cm}$', '$25{,}2\\text{ cm}$'],
      correctAnswer: 0,
      explanation:
        '$K_{\\min} = 2(a_{\\min} + b_{\\min}) = 2(7{,}8 + 4{,}9) = 2 \\cdot 12{,}7 = 25{,}4\\text{ cm}$.',
      questionTypeBadge: 'Kerület hibaterjedése',
    },
    {
      id: 'nrm-e-m-3',
      question: 'Egy négyzet oldalhossza tized centiméterre kerekítve $10{,}0\\text{ cm}$. Melyik a négyzet területének pontos felső korlátja ($T_{\\max}$)?',
      options: ['$100{,}5\\text{ cm}^2$', '$101{,}0\\text{ cm}^2$', '$102{,}01\\text{ cm}^2$', '$101{,}0025\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation:
        'Az oldalhossz felső korlátja $10{,}05\\text{ cm}$, így $T < 10{,}05^2 = 101{,}0025\\text{ cm}^2$.',
      questionTypeBadge: 'Kerekítési intervallum',
    },
    {
      id: 'nrm-e-m-4',
      question: 'Ha $4{,}0 \\le x \\le 4{,}4$ és $2{,}0 \\le y \\le 2{,}2$, mennyi az $\\dfrac{x}{y}$ hányados **legnagyobb** lehetséges értéke?',
      options: ['$2{,}0$', '$2{,}1$', '$2{,}2$', '$2{,}4$'],
      correctAnswer: 2,
      explanation:
        'A legnagyobb hányadost a legnagyobb számláló és a legkisebb nevező adja: $\\dfrac{x_{\\max}}{y_{\\min}} = \\dfrac{4{,}4}{2{,}0} = 2{,}2$.',
      questionTypeBadge: 'Hányados korlátai',
    },
    {
      id: 'nrm-e-m-5',
      question: 'Egy kocka élhosszát $2\\%$ relatív hibával mérjük. Körülbelül hány százalék a kocka térfogatának maximális relatív hibája?',
      figure: <EmeltCubeErrorFigure />,
      options: ['$2\\%$', '$6\\%$', '$8\\%$', '$4\\%$'],
      correctAnswer: 1,
      explanation:
        'Mivel $V = a^3$, kis hibáknál a relatív hiba a kitevővel szorzódik: $\\delta V \\approx 3 \\cdot \\delta a = 3 \\cdot 2\\% = 6\\%$ (pontosan $1{,}02^3 - 1 = 6{,}12\\%$).',
      questionTypeBadge: 'Hatvány hibaterjedése',
    },
    {
      id: 'nrm-e-m-6',
      question: 'Két közelítő adat $a = 20{,}4 \\pm 0{,}2$ és $b = 20{,}0 \\pm 0{,}2$. Hány százalék az $a - b$ különbség maximális relatív hibája a névleges különbséghez képest?',
      options: ['$1\\%$', '$2\\%$', '$50\\%$', '$100\\%$'],
      correctAnswer: 3,
      explanation:
        'A névleges különbség $20{,}4 - 20{,}0 = 0{,}4$, a hibahatár $\\Delta(a - b) = 0{,}2 + 0{,}2 = 0{,}4$. A relatív hiba $\\dfrac{0{,}4}{0{,}4} = 1 = 100\\%$!',
      questionTypeBadge: 'Kivonási hiba',
    },
    {
      id: 'nrm-e-m-7',
      question: 'Egy kör sugarát $r = 10{,}0 \\pm 0{,}1\\text{ cm}$-nek mértük. Körülbelül hány százalék a kör területének ($T = r^2\\pi$) maximális relatív hibája?',
      options: ['$2\\%$', '$1\\%$', '$0{,}5\\%$', '$3{,}14\\%$'],
      correctAnswer: 0,
      explanation:
        'A sugár relatív hibája $\\delta r = 0{,}1 / 10{,}0 = 1\\%$. Mivel $T$ négyzetesen függ $r$-től, $\\delta T \\approx 2 \\cdot 1\\% = 2\\%$.',
      questionTypeBadge: 'Hatvány hibaterjedése',
    },
    {
      id: 'nrm-e-m-8',
      question: 'Mennyi a $\\dfrac{6{,}4 \\cdot 10^{-5} + 1{,}6 \\cdot 10^{-4}}{4 \\cdot 10^{-6}}$ tört értéke normálalakban?',
      options: ['$2 \\cdot 10^1$', '$5{,}6 \\cdot 10^0$', '$5{,}6 \\cdot 10^1$', '$5{,}6 \\cdot 10^2$'],
      correctAnswer: 2,
      explanation:
        'Számláló: $0{,}64 \\cdot 10^{-4} + 1{,}6 \\cdot 10^{-4} = 2{,}24 \\cdot 10^{-4}$. Osztva $4 \\cdot 10^{-6}$-tal: $\\dfrac{2{,}24}{4} \\cdot 10^{-4 - (-6)} = 0{,}56 \\cdot 10^2 = 5{,}6 \\cdot 10^1$.',
      questionTypeBadge: 'Összetett művelet',
    },
    {
      id: 'nrm-e-m-9',
      question: 'Egy pozitív szám két tizedesjegyre kerekített értéke $0{,}50$. Hány százalék a legnagyobb lehetséges relatív kerekítési hiba a kerekített értékhez képest?',
      options: ['$0{,}5\\%$', '$1\\%$', '$2\\%$', '$0{,}1\\%$'],
      correctAnswer: 1,
      explanation:
        'Századokra kerekítésnél $\\Delta = 0{,}005$, így $\\delta = \\dfrac{0{,}005}{0{,}50} = 0{,}01 = 1\\%$.',
      questionTypeBadge: 'Relatív hiba',
    },
    {
      id: 'nrm-e-m-10',
      question: 'Egy raktárba $40$ darab egyforma dobozt tesznek, mindegyik tömege egész kilogrammra kerekítve $12\\text{ kg}$. Melyik a $40$ doboz össztömegének pontos felső korlátja?',
      options: ['$480\\text{ kg}$', '$490\\text{ kg}$', '$520\\text{ kg}$', '$500\\text{ kg}$'],
      correctAnswer: 3,
      explanation:
        'Egy doboz tömege $m < 12{,}5\\text{ kg}$, tehát $40$ doboz össztömege $M < 40 \\cdot 12{,}5 = 500\\text{ kg}$.',
      questionTypeBadge: 'Hibaterjedés',
    },
  ],

  hard: [
    {
      id: 'nrm-e-h-1',
      question: 'Egy fémtest tömege $m = 400 \\pm 4\\text{ g}$, térfogata $V = 50 \\pm 1\\text{ cm}^3$. Mennyi a $\\rho = \\dfrac{m}{V}$ sűrűség **legnagyobb** lehetséges értéke két tizedesjegyre kerekítve?',
      figure: <EmeltDensityFigure />,
      options: ['$8{,}08\\text{ g/cm}^3$', '$8{,}16\\text{ g/cm}^3$', '$8{,}24\\text{ g/cm}^3$', '$7{,}76\\text{ g/cm}^3$'],
      correctAnswer: 2,
      explanation:
        'A legnagyobb sűrűség $\\rho_{\\max} = \\dfrac{m_{\\max}}{V_{\\min}} = \\dfrac{404}{49} \\approx 8{,}2449 \\approx 8{,}24\\text{ g/cm}^3$.',
      questionTypeBadge: 'Hányados korlátai',
    },
    {
      id: 'nrm-e-h-2',
      question: 'Egyenletes mozgásnál a megtett út relatív hibája $1{,}5\\%$, az eltelt idő relatív hibája $2{,}5\\%$. Körülbelül hány százalék a $v = \\dfrac{s}{t}$ sebesség maximális relatív hibája?',
      options: ['$4{,}0\\%$', '$1{,}0\\%$', '$3{,}75\\%$', '$2{,}0\\%$'],
      correctAnswer: 0,
      explanation:
        'Hányadosnál kis hibák esetén a relatív hibák összeadódnak: $\\delta v \\approx \\delta s + \\delta t = 1{,}5\\% + 2{,}5\\% = 4{,}0\\%$.',
      questionTypeBadge: 'Relatív hibaterjedés',
    },
    {
      id: 'nrm-e-h-3',
      question: 'Egy fémgolyó sugarát $r = 5{,}0 \\pm 0{,}1\\text{ cm}$-nek mértük. Körülbelül hány százalék a golyó térfogatának ($V = \\dfrac{4}{3}r^3\\pi$) maximális relatív hibája?',
      options: ['$2\\%$', '$4\\%$', '$8\\%$', '$6\\%$'],
      correctAnswer: 3,
      explanation:
        'A sugár relatív hibája $\\delta r = 0{,}1 / 5{,}0 = 2\\%$. Mivel $V$ a sugár köbével arányos, $\\delta V \\approx 3 \\cdot 2\\% = 6\\%$.',
      questionTypeBadge: 'Hatvány hibaterjedése',
    },
    {
      id: 'nrm-e-h-4',
      question: 'Az $x$ szám tizedekre kerekítve $4{,}2$, az $y$ szám tizedekre kerekítve $2{,}8$. Pontosan melyik intervallumba esik az $x - y$ különbség?',
      options: ['$[1{,}3;\\, 1{,}5[$', '$]1{,}3;\\, 1{,}5[$', '$[1{,}3;\\, 1{,}5]$', '$[1{,}35;\\, 1{,}45[$'],
      correctAnswer: 1,
      explanation:
        '$4{,}15 \\le x < 4{,}25$ és $2{,}75 \\le y < 2{,}85$. Mivel $y < 2{,}85$ szigorú, $x - y > 4{,}15 - 2{,}85 = 1{,}3$; és mivel $x < 4{,}25$ szigorú, $x - y < 4{,}25 - 2{,}75 = 1{,}5$. Tehát $]1{,}3;\\, 1{,}5[$.',
      questionTypeBadge: 'Kerekítési intervallum',
    },
    {
      id: 'nrm-e-h-5',
      question: 'Egy diák az $1{,}02^{10}$ ($\\approx 1{,}219$) kiszámításakor elrontja a bázist, és $1{,}03^{10}$-t ($\\approx 1{,}344$) számol. Körülbelül hány százalékos relatív hibát okozott ez az $1\\%$-os alaphiba?',
      options: ['$1\\%$', '$5\\%$', '$10\\%$', '$20\\%$'],
      correctAnswer: 2,
      explanation:
        'A relatív eltérés $\\dfrac{1{,}344 - 1{,}219}{1{,}219} = \\dfrac{0{,}125}{1{,}219} \\approx 10{,}3\\% \\approx 10\\%$ (a $10$. hatvány miatt a relatív hiba kb. $10$-szeresére nő).',
      questionTypeBadge: 'Közbenső kerekítés',
    },
    {
      id: 'nrm-e-h-6',
      question: 'Két pozitív mért mennyiség $a = a_0 \\pm \\Delta a$ és $b = b_0 \\pm \\Delta b$ (ahol $\\Delta a < a_0$ és $\\Delta b < b_0$). Melyik képlet adja meg az $\\dfrac{a}{b}$ hányados **legkisebb** lehetséges értékét?',
      options: ['$\\dfrac{a_0 - \\Delta a}{b_0 - \\Delta b}$', '$\\dfrac{a_0 - \\Delta a}{b_0 + \\Delta b}$', '$\\dfrac{a_0 + \\Delta a}{b_0 + \\Delta b}$', '$\\dfrac{a_0 + \\Delta a}{b_0 - \\Delta b}$'],
      correctAnswer: 1,
      explanation:
        'Egy pozitív tört akkor a legkisebb, ha a számlálója a lehető legkisebb ($a_0 - \\Delta a$), a nevezője pedig a lehető legnagyobb ($b_0 + \\Delta b$).',
      questionTypeBadge: 'Hányados korlátai',
    },
    {
      id: 'nrm-e-h-7',
      question: 'Egy derékszögű háromszög befogói $a = 3{,}0 \\pm 0{,}1\\text{ cm}$ és $b = 4{,}0 \\pm 0{,}1\\text{ cm}$. Mennyi az átfogó **legnagyobb** lehetséges értéke két tizedesjegyre kerekítve?',
      options: ['$5{,}14\\text{ cm}$', '$5{,}10\\text{ cm}$', '$5{,}20\\text{ cm}$', '$5{,}07\\text{ cm}$'],
      correctAnswer: 0,
      explanation:
        'A legnagyobb átfogóhoz a két legnagyobb befogót vesszük: $c_{\\max} = \\sqrt{3{,}1^2 + 4{,}1^2} = \\sqrt{9{,}61 + 16{,}81} = \\sqrt{26{,}42} \\approx 5{,}14\\text{ cm}$.',
      questionTypeBadge: 'Geometriai hibaterjedés',
    },
    {
      id: 'nrm-e-h-8',
      question: 'Egy termőföld területét $1\\%$ relatív hibával, a hektáronkénti terméshozamot $3\\%$ relatív hibával ismerjük. Körülbelül hány százalék a teljes termés tömegének maximális relatív hibája?',
      options: ['$1{,}5\\%$', '$2\\%$', '$3\\%$', '$4\\%$'],
      correctAnswer: 3,
      explanation:
        'A teljes termés a terület és a hozam szorzata, így a relatív hibák összeadódnak: $1\\% + 3\\% = 4\\%$.',
      questionTypeBadge: 'Relatív hibaterjedés',
    },
    {
      id: 'nrm-e-h-9',
      question: 'Egy test mozgási energiája $E = \\dfrac{1}{2}mv^2$. Ha a tömeg relatív hibája $1\\%$, a sebességé pedig $2\\%$, körülbelül hány százalék a mozgási energia maximális relatív hibája?',
      options: ['$3\\%$', '$4\\%$', '$5\\%$', '$6\\%$'],
      correctAnswer: 2,
      explanation:
        'Szorzatnál és hatványnál a relatív hibák súlyozva összeadódnak: $\\delta E \\approx \\delta m + 2\\delta v = 1\\% + 2 \\cdot 2\\% = 5\\%$.',
      questionTypeBadge: 'Fizikai hibaterjedés',
    },
    {
      id: 'nrm-e-h-10',
      question: 'Egy pozitív mennyiséget századokra kerekítve $2{,}50$-nek adnak meg. Hányad részére csökken a maximális relatív kerekítési hiba, ha századok helyett **ezredekre** kerekítve adják meg ugyanezt a mennyiséget?',
      options: ['Tizedére ($1/10$-ére)', 'Felére ($1/2$-ére)', 'Századára ($1/100$-ára)', 'Nem változik'],
      correctAnswer: 0,
      explanation:
        'A kerekítési egység $0{,}01$-ről $0{,}001$-re (tizedére) csökken, így a maximális abszolút és relatív hiba is pontosan a tizedére csökken.',
      questionTypeBadge: 'Pontosság',
    },
  ],

  cheatSheets: [
    {
      title: 'Kerekítési intervallum és hibafogalmak',
      items: [
        '$d$ egységre kerekített $a$ érték: $a - d/2 \\le x < a + d/2$',
        'Abszolút hiba: $\\Delta x = |x - \\tilde{x}|$ (mértékegységgel)',
        'Relatív hiba: $\\delta x = \\dfrac{\\Delta x}{|x|}$ (gyakran $\\%$-ban)',
        'Különböző nagyságrendű méréseket a relatív hibával hasonlítunk össze!',
      ],
    },
    {
      title: 'Hibaterjedés pontos (intervallum) módszerrel',
      items: [
        'Összeg: $[a_{\\min}+b_{\\min};\\, a_{\\max}+b_{\\max}]$, $\\Delta = \\Delta a + \\Delta b$',
        'Különbség: $[a_{\\min}-b_{\\max};\\, a_{\\max}-b_{\\min}]$, $\\Delta = \\Delta a + \\Delta b$',
        'Szorzat ($a,b>0$): $[a_{\\min}b_{\\min};\\, a_{\\max}b_{\\max}]$',
        'Hányados ($a,b>0$): $[a_{\\min}/b_{\\max};\\, a_{\\max}/b_{\\min}]$',
      ],
    },
    {
      title: 'Kis relatív hibák és kerekítési szabályok',
      items: [
        'Szorzat/hányados: $\\delta(a \\cdot b) \\approx \\delta a + \\delta b$, $\\delta(a/b) \\approx \\delta a + \\delta b$',
        'Hatvány: $\\delta(a^n) \\approx n \\cdot \\delta a$ (pl. $r^2 \\to 2\\delta r$, $a^3 \\to 3\\delta a$)',
        'Kivonásnál két közeli szám relatív hibája drasztikusan megnőhet!',
        'Közbenső kerekítés tilos: tárold a számológép memóriájában, csak a végén kerekíts!',
      ],
    },
  ],
};
