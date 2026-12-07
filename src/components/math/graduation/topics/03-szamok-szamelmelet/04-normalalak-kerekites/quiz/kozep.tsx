import React from 'react';
import type { PracticeQuizSet } from '../../../../types';
import {
  KozepMicroscopeFigure,
  KozepNumberLineRoundFigure,
  KozepScaleFigure,
  KozepTankFigure,
  KozepSpeedFigure,
} from './kozep-figures';

export const normalalakKerekitesKozepQuiz: PracticeQuizSet = {
  easy: [
    {
      id: 'nrm-k-e-1',
      question: 'Melyik a $650\\,000$ szám szabályos normálalakja?',
      options: ['$65 \\cdot 10^4$', '$6{,}5 \\cdot 10^5$', '$6{,}5 \\cdot 10^4$', '$0{,}65 \\cdot 10^6$'],
      correctAnswer: 1,
      explanation:
        'A tizedesvesszőt $5$ helyiértékkel balra toljuk a $6$-os mögé, így $1 \\le 6{,}5 < 10$ teljesül: $650\\,000 = 6{,}5 \\cdot 10^5$.',
      questionTypeBadge: 'Normálalak',
    },
    {
      id: 'nrm-k-e-2',
      question: 'Egy sejt átmérője $0{,}0000084\\text{ m}$. Melyik ennek a számnak a normálalakja?',
      figure: <KozepMicroscopeFigure />,
      options: ['$8{,}4 \\cdot 10^{-5}\\text{ m}$', '$84 \\cdot 10^{-7}\\text{ m}$', '$8{,}4 \\cdot 10^{-6}\\text{ m}$', '$8{,}4 \\cdot 10^{6}\\text{ m}$'],
      correctAnswer: 2,
      explanation:
        'A $8$-as előtt összesen $6$ darab nulla áll (a tizedesvessző előtti nullával együtt), tehát $6$ lépés jobbra: $8{,}4 \\cdot 10^{-6}\\text{ m}$.',
      questionTypeBadge: 'Normálalak',
    },
    {
      id: 'nrm-k-e-3',
      question: 'Az alábbiak közül melyik van **szabályos normálalakban**?',
      options: ['$14{,}2 \\cdot 10^3$', '$0{,}75 \\cdot 10^5$', '$3{,}04 \\cdot 10^{-6}$', '$10 \\cdot 10^2$'],
      correctAnswer: 2,
      explanation:
        'Normálalaknál $1 \\le a < 10$ szükséges. Egyedül a $3{,}04 \\cdot 10^{-6}$ teljesíti ezt ($14{,}2 \\ge 10$, $0{,}75 < 1$, és $a = 10$ sem megengedett).',
      questionTypeBadge: 'Definíció',
    },
    {
      id: 'nrm-k-e-4',
      question: 'Melyik tizedes tört egyenlő a $5{,}2 \\cdot 10^{-3}$ számmal?',
      options: ['$0{,}0052$', '$0{,}00052$', '$0{,}052$', '$5200$'],
      correctAnswer: 0,
      explanation:
        'A $10^{-3}$ miatt a tizedesvesszőt $3$ helyiértékkel balra toljuk (összesen $3$ nulla áll az $5$-ös előtt): $0{,}0052$.',
      questionTypeBadge: 'Átírás',
    },
    {
      id: 'nrm-k-e-5',
      question: 'Mennyi a $6{,}448$ szám **tizedekre** kerekítve?',
      figure: <KozepNumberLineRoundFigure />,
      options: ['$6{,}5$', '$6{,}4$', '$6{,}45$', '$6{,}0$'],
      correctAnswer: 1,
      explanation:
        'Tizedekre kerekítésnél kizárólag a századok helyén álló jegyet ($4$) nézzük. Mivel $4 < 5$, lefelé kerekítünk: $6{,}4$.',
      questionTypeBadge: 'Kerekítés',
    },
    {
      id: 'nrm-k-e-6',
      question: 'Mennyi a $37\\,849$ szám **ezrekre** kerekítve?',
      options: ['$37\\,000$', '$37\\,800$', '$37\\,850$', '$38\\,000$'],
      correctAnswer: 3,
      explanation:
        'Az ezresek ($7$) után a százasok helyén $8 \\ge 5$ áll, ezért felfelé kerekítünk: $38\\,000$.',
      questionTypeBadge: 'Kerekítés',
    },
    {
      id: 'nrm-k-e-7',
      question: 'Mennyi a $(2 \\cdot 10^4) \\cdot (3 \\cdot 10^5)$ szorzat értéke?',
      options: ['$6 \\cdot 10^9$', '$6 \\cdot 10^{20}$', '$5 \\cdot 10^9$', '$6 \\cdot 10^1$'],
      correctAnswer: 0,
      explanation:
        'A számokat szorozzuk ($2 \\cdot 3 = 6$), a $10$-es hatványok kitevőit összeadjuk ($4 + 5 = 9$): $6 \\cdot 10^9$.',
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'nrm-k-e-8',
      question: 'Hány négyzetméter ($\\text{m}^2$) a $4\\text{ km}^2$ terület?',
      options: ['$4 \\cdot 10^3\\text{ m}^2$', '$4 \\cdot 10^4\\text{ m}^2$', '$4 \\cdot 10^6\\text{ m}^2$', '$4 \\cdot 10^9\\text{ m}^2$'],
      correctAnswer: 2,
      explanation:
        'Mivel $1\\text{ km} = 10^3\\text{ m}$, ezért $1\\text{ km}^2 = (10^3)^2 = 10^6\\text{ m}^2$, tehát $4\\text{ km}^2 = 4 \\cdot 10^6\\text{ m}^2$.',
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'nrm-k-e-9',
      question: 'Hány **értékes jegye** van a $0{,}00405$ számnak?',
      options: ['$2$', '$3$', '$5$', '$6$'],
      correctAnswer: 1,
      explanation:
        'A vezető nullák ($0{,}00$) nem értékes jegyek; a $4, 0, 5$ számjegyek értékesek, így összesen $3$ értékes jegy van ($4{,}05 \\cdot 10^{-3}$).',
      questionTypeBadge: 'Értékes jegyek',
    },
    {
      id: 'nrm-k-e-10',
      question: 'Egy $10\\,000\\text{ Ft}$-os utalványból legfeljebb hány darab $1800\\text{ Ft}$-os könyv vásárolható?',
      options: ['$5$ darab', '$6$ darab', '$5{,}56$ darab', '$4$ darab'],
      correctAnswer: 0,
      explanation:
        '$10\\,000 / 1800 = 5{,}555\\dots$ Mivel csak egész darab könyvet lehet megvenni és a keretet nem léphetjük túl, lefelé kerekítünk: $5$ darab.',
      questionTypeBadge: 'Ésszerű kerekítés',
    },
  ],

  medium: [
    {
      id: 'nrm-k-m-1',
      question: 'Mi a $450 \\cdot 10^{-7}$ szám szabályos normálalakja?',
      options: ['$4{,}5 \\cdot 10^{-9}$', '$4{,}5 \\cdot 10^{-6}$', '$45 \\cdot 10^{-6}$', '$4{,}5 \\cdot 10^{-5}$'],
      correctAnswer: 3,
      explanation:
        'Mivel $450 = 4{,}5 \\cdot 10^2$, ezért $450 \\cdot 10^{-7} = 4{,}5 \\cdot 10^2 \\cdot 10^{-7} = 4{,}5 \\cdot 10^{-5}$.',
      questionTypeBadge: 'Korrigálás',
    },
    {
      id: 'nrm-k-m-2',
      question: 'Mennyi $(5 \\cdot 10^6) \\cdot (6 \\cdot 10^{-2})$ normálalakban?',
      options: ['$3 \\cdot 10^4$', '$3 \\cdot 10^5$', '$30 \\cdot 10^4$', '$3 \\cdot 10^3$'],
      correctAnswer: 1,
      explanation:
        '$(5 \\cdot 6) \\cdot 10^{6 + (-2)} = 30 \\cdot 10^4 = (3 \\cdot 10^1) \\cdot 10^4 = 3 \\cdot 10^5$.',
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'nrm-k-m-3',
      question: 'Mennyi a $\\dfrac{1{,}8 \\cdot 10^4}{6 \\cdot 10^8}$ hányados normálalakban?',
      options: ['$0{,}3 \\cdot 10^{-4}$', '$3 \\cdot 10^{-3}$', '$3 \\cdot 10^{-5}$', '$3 \\cdot 10^{-4}$'],
      correctAnswer: 2,
      explanation:
        '$\\dfrac{1{,}8}{6} \\cdot 10^{4 - 8} = 0{,}3 \\cdot 10^{-4} = (3 \\cdot 10^{-1}) \\cdot 10^{-4} = 3 \\cdot 10^{-5}$.',
      questionTypeBadge: 'Osztás',
    },
    {
      id: 'nrm-k-m-4',
      question: 'Mennyi a $4{,}2 \\cdot 10^5 + 7 \\cdot 10^4$ összeg normálalakban?',
      options: ['$4{,}9 \\cdot 10^5$', '$1{,}12 \\cdot 10^9$', '$1{,}12 \\cdot 10^6$', '$4{,}27 \\cdot 10^5$'],
      correctAnswer: 0,
      explanation:
        'Közös kitevőre hozva: $4{,}2 \\cdot 10^5 + 0{,}7 \\cdot 10^5 = 4{,}9 \\cdot 10^5$.',
      questionTypeBadge: 'Összeadás',
    },
    {
      id: 'nrm-k-m-5',
      question: 'Hány kilobájt ($\\text{kB}$) a $3{,}2\\text{ GB}$ adatmennyiség? ($1\\text{ GB} = 10^9\\text{ B}$, $1\\text{ kB} = 10^3\\text{ B}$)',
      figure: <KozepScaleFigure />,
      options: ['$3{,}2 \\cdot 10^3\\text{ kB}$', '$3{,}2 \\cdot 10^6\\text{ kB}$', '$3{,}2 \\cdot 10^{12}\\text{ kB}$', '$3{,}2 \\cdot 10^{-6}\\text{ kB}$'],
      correctAnswer: 1,
      explanation:
        '$\\dfrac{3{,}2 \\cdot 10^9\\text{ B}}{10^3\\text{ B/kB}} = 3{,}2 \\cdot 10^{9 - 3} = 3{,}2 \\cdot 10^6\\text{ kB}$.',
      questionTypeBadge: 'SI-prefixumok',
    },
    {
      id: 'nrm-k-m-6',
      question: 'Egy téglatest alakú tartály belső méretei $5\\text{ m}$, $4\\text{ m}$ és $2\\text{ m}$. Hány liter víz fér bele? Add meg normálalakban!',
      figure: <KozepTankFigure />,
      options: ['$4 \\cdot 10^1\\text{ liter}$', '$4 \\cdot 10^3\\text{ liter}$', '$4 \\cdot 10^5\\text{ liter}$', '$4 \\cdot 10^4\\text{ liter}$'],
      correctAnswer: 3,
      explanation:
        'A térfogat $V = 5 \\cdot 4 \\cdot 2 = 40\\text{ m}^3$. Mivel $1\\text{ m}^3 = 10^3\\text{ liter}$, ezért $40 \\cdot 10^3 = 4 \\cdot 10^4\\text{ liter}$.',
      questionTypeBadge: 'Térfogat-átváltás',
    },
    {
      id: 'nrm-k-m-7',
      question: 'Hány $\\text{m/s}$-nak felel meg a $108\\text{ km/h}$ sebesség?',
      options: ['$388{,}8\\text{ m/s}$', '$18\\text{ m/s}$', '$30\\text{ m/s}$', '$36\\text{ m/s}$'],
      correctAnswer: 2,
      explanation:
        'Mivel $1\\text{ m/s} = 3{,}6\\text{ km/h}$, ezért $\\text{km/h}$-ból $\\text{m/s}$-ba $3{,}6$-tal osztunk: $108 / 3{,}6 = 30\\text{ m/s}$.',
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'nrm-k-m-8',
      question: 'Mennyi $(4 \\cdot 10^{-3})^2$ normálalakban?',
      options: ['$1{,}6 \\cdot 10^{-5}$', '$1{,}6 \\cdot 10^{-6}$', '$8 \\cdot 10^{-6}$', '$1{,}6 \\cdot 10^{-7}$'],
      correctAnswer: 0,
      explanation:
        '$(4 \\cdot 10^{-3})^2 = 4^2 \\cdot 10^{-3 \\cdot 2} = 16 \\cdot 10^{-6} = 1{,}6 \\cdot 10^{-5}$.',
      questionTypeBadge: 'Hatványozás',
    },
    {
      id: 'nrm-k-m-9',
      question: 'Melyik a legjobb nagyságrendi becslés a $\\dfrac{7{,}92 \\cdot 10^6}{2{,}05 \\cdot 10^3}$ hányadosra?',
      options: ['$400$', '$4000$', '$40\\,000$', '$16\\,000$'],
      correctAnswer: 1,
      explanation:
        'Kerekítsük a tényezőket $1$ értékes jegyre: $\\dfrac{8 \\cdot 10^6}{2 \\cdot 10^3} = 4 \\cdot 10^3 = 4000$.',
      questionTypeBadge: 'Becslés',
    },
    {
      id: 'nrm-k-m-10',
      question: 'Egy $74\\text{ m}^2$-es tetőt $1{,}8\\text{ m}^2$-es tetőlemezekkel fednek be, és $10\\%$ vágási veszteséggel kell számolni. Legalább hány lemezt kell vásárolni?',
      options: ['$41$ lemezt', '$45$ lemezt', '$46$ lemezt', '$47$ lemezt'],
      correctAnswer: 2,
      explanation:
        'A szükséges összfelület $74 \\cdot 1{,}10 = 81{,}4\\text{ m}^2$. A lemezek száma $81{,}4 / 1{,}8 \\approx 45{,}22$, tehát felfelé kerekítve legalább $46$ lemez kell.',
      questionTypeBadge: 'Ésszerű kerekítés',
    },
  ],

  hard: [
    {
      id: 'nrm-k-h-1',
      question: 'Mennyi a $3{,}1 \\cdot 10^{-4} - 8 \\cdot 10^{-5}$ különbség normálalakban?',
      options: ['$2{,}3 \\cdot 10^{-5}$', '$2{,}3 \\cdot 10^{-4}$', '$-4{,}9 \\cdot 10^{-4}$', '$3{,}02 \\cdot 10^{-4}$'],
      correctAnswer: 1,
      explanation:
        'Közös kitevőre ($10^{-4}$) hozva: $8 \\cdot 10^{-5} = 0{,}8 \\cdot 10^{-4}$, így $(3{,}1 - 0{,}8) \\cdot 10^{-4} = 2{,}3 \\cdot 10^{-4}$.',
      questionTypeBadge: 'Kivonás',
    },
    {
      id: 'nrm-k-h-2',
      question: 'A Föld–Nap távolságot vegyük $1{,}5 \\cdot 10^8\\text{ km}$-nek, a fény sebességét $3 \\cdot 10^5\\text{ km/s}$-nak. Hány másodperc alatt ér a napfény a Földre?',
      figure: <KozepSpeedFigure />,
      options: ['$5 \\cdot 10^2\\text{ s}$', '$5 \\cdot 10^3\\text{ s}$', '$2 \\cdot 10^3\\text{ s}$', '$5 \\cdot 10^1\\text{ s}$'],
      correctAnswer: 0,
      explanation:
        '$t = \\dfrac{s}{c} = \\dfrac{1{,}5 \\cdot 10^8}{3 \\cdot 10^5} = 0{,}5 \\cdot 10^3 = 5 \\cdot 10^2\\text{ s}$ ($500\\text{ s}$).',
      questionTypeBadge: 'Alkalmazás',
    },
    {
      id: 'nrm-k-h-3',
      question: 'Hány négyzetcentiméter ($\\text{cm}^2$) a $2{,}5\\text{ ha}$ terület normálalakban? ($1\\text{ ha} = 10^4\\text{ m}^2$)',
      options: ['$2{,}5 \\cdot 10^6\\text{ cm}^2$', '$2{,}5 \\cdot 10^7\\text{ cm}^2$', '$2{,}5 \\cdot 10^{10}\\text{ cm}^2$', '$2{,}5 \\cdot 10^8\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation:
        '$1\\text{ ha} = 10^4\\text{ m}^2$ és $1\\text{ m}^2 = 10^4\\text{ cm}^2$, így $1\\text{ ha} = 10^8\\text{ cm}^2$. Tehát $2{,}5\\text{ ha} = 2{,}5 \\cdot 10^8\\text{ cm}^2$.',
      questionTypeBadge: 'Terület-átváltás',
    },
    {
      id: 'nrm-k-h-4',
      question: 'Mennyi a $\\sqrt{9 \\cdot 10^{-6}}$ négyzetgyök értéke normálalakban?',
      options: ['$3 \\cdot 10^{-6}$', '$9 \\cdot 10^{-3}$', '$3 \\cdot 10^{-3}$', '$4{,}5 \\cdot 10^{-3}$'],
      correctAnswer: 2,
      explanation:
        '$\\sqrt{9 \\cdot 10^{-6}} = \\sqrt{9} \\cdot \\sqrt{10^{-6}} = 3 \\cdot 10^{-6/2} = 3 \\cdot 10^{-3}$.',
      questionTypeBadge: 'Gyökvonás',
    },
    {
      id: 'nrm-k-h-5',
      question: 'Mennyi a $\\dfrac{(2 \\cdot 10^3)^4}{4 \\cdot 10^7}$ kifejezés értéke normálalakban?',
      options: ['$2 \\cdot 10^5$', '$4 \\cdot 10^5$', '$4 \\cdot 10^0$', '$8 \\cdot 10^5$'],
      correctAnswer: 1,
      explanation:
        'A számláló $(2 \\cdot 10^3)^4 = 16 \\cdot 10^{12}$. Elosztva $4 \\cdot 10^7$-tel: $\\dfrac{16}{4} \\cdot 10^{12 - 7} = 4 \\cdot 10^5$.',
      questionTypeBadge: 'Összetett művelet',
    },
    {
      id: 'nrm-k-h-6',
      question: 'Az alábbi négy pozitív szám közül melyik a **legnagyobb**?',
      options: ['$8{,}5 \\cdot 10^{-5}$', '$9{,}9 \\cdot 10^{-6}$', '$0{,}000095$', '$1{,}2 \\cdot 10^{-4}$'],
      correctAnswer: 3,
      explanation:
        'Normálalakban: $8{,}5 \\cdot 10^{-5}$, $9{,}9 \\cdot 10^{-6}$, $9{,}5 \\cdot 10^{-5}$ és $1{,}2 \\cdot 10^{-4}$. A legnagyobb a legnagyobb kitevőjű: $1{,}2 \\cdot 10^{-4}$.',
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'nrm-k-h-7',
      question: 'Hány köbmilliméter ($\\text{mm}^3$) egy $0{,}04\\text{ dm}^3$-es edény térfogata?',
      options: ['$4 \\cdot 10^4\\text{ mm}^3$', '$4 \\cdot 10^2\\text{ mm}^3$', '$4 \\cdot 10^5\\text{ mm}^3$', '$4 \\cdot 10^6\\text{ mm}^3$'],
      correctAnswer: 0,
      explanation:
        '$1\\text{ dm} = 10^2\\text{ mm} \\implies 1\\text{ dm}^3 = (10^2)^3 = 10^6\\text{ mm}^3$. Így $0{,}04 \\cdot 10^6 = 4 \\cdot 10^4\\text{ mm}^3$.',
      questionTypeBadge: 'Térfogat-átváltás',
    },
    {
      id: 'nrm-k-h-8',
      question: 'Egy zöld lézerfény hullámhossza $5 \\cdot 10^{-7}\\text{ m}$. Hány nanométer ($\\text{nm}$, $10^{-9}\\text{ m}$) ez?',
      options: ['$5\\text{ nm}$', '$50\\text{ nm}$', '$500\\text{ nm}$', '$5000\\text{ nm}$'],
      correctAnswer: 2,
      explanation:
        '$\\dfrac{5 \\cdot 10^{-7}\\text{ m}}{10^{-9}\\text{ m/nm}} = 5 \\cdot 10^{-7 - (-9)} = 5 \\cdot 10^2 = 500\\text{ nm}$.',
      questionTypeBadge: 'SI-prefixumok',
    },
    {
      id: 'nrm-k-h-9',
      question: 'Egy tudományos számológép kijelzőjén a `2.45E-04` felirat látható. Melyik számmal egyenlő ez?',
      options: ['$24\\,500$', '$0{,}00245$', '$2{,}45^{-4}$', '$0{,}000245$'],
      correctAnswer: 3,
      explanation:
        'A számológép `E-04` jelölése $\\cdot 10^{-4}$-et jelent, tehát $2{,}45 \\cdot 10^{-4} = 0{,}000245$.',
      questionTypeBadge: 'Számológép',
    },
    {
      id: 'nrm-k-h-10',
      question: 'Egy üzem naponta $1{,}2 \\cdot 10^5$ darab csavart gyárt, egy csavar tömege $7{,}5\\text{ g}$. Hány tonna ($1\\text{ t} = 10^6\\text{ g}$) csavart gyártanak $20$ nap alatt?',
      options: ['$18\\text{ t}$', '$1{,}8\\text{ t}$', '$180\\text{ t}$', '$9\\text{ t}$'],
      correctAnswer: 0,
      explanation:
        'Össztömeg grammban: $1{,}2 \\cdot 10^5 \\cdot 7{,}5 \\cdot 20 = 1{,}2 \\cdot 150 \\cdot 10^5 = 1{,}8 \\cdot 10^7\\text{ g}$. Tonnában ($10^6$-nal osztva): $1{,}8 \\cdot 10^1 = 18\\text{ t}$.',
      questionTypeBadge: 'Szöveges feladat',
    },
  ],

  cheatSheets: [
    {
      title: 'Normálalak és műveletek',
      items: [
        '$a \\cdot 10^k$, ahol $1 \\le a < 10$ és $k \\in \\mathbb{Z}$',
        'Szorzás: $(a \\cdot 10^m)(b \\cdot 10^n) = (ab) \\cdot 10^{m+n}$',
        'Osztás: $\\frac{a \\cdot 10^m}{b \\cdot 10^n} = \\frac{a}{b} \\cdot 10^{m-n}$',
        'Összeadás/kivonás: előbb közös $10^m$ kitevőre hozni!',
      ],
    },
    {
      title: 'SI-prefixumok és váltószámok',
      items: [
        '$\\text{n}=10^{-9}$, $\\mu=10^{-6}$, $\\text{m}=10^{-3}$, $\\text{c}=10^{-2}$',
        '$\\text{k}=10^3$, $\\text{M}=10^6$, $\\text{G}=10^9$, $\\text{T}=10^{12}$',
        '$1\\text{ m}^2 = 10^4\\text{ cm}^2$, $1\\text{ ha} = 10^4\\text{ m}^2$, $1\\text{ km}^2 = 10^6\\text{ m}^2$',
        '$1\\text{ m}^3 = 10^3\\text{ dm}^3 = 10^3\\text{ l} = 10^6\\text{ cm}^3$, $1\\text{ m/s} = 3{,}6\\text{ km/h}$',
      ],
    },
    {
      title: 'Kerekítés és becslés',
      items: [
        'Egy lépésben kerekíts a következő jegy alapján ($0$–$4$ le, $5$–$9$ fel)',
        'Vezető nullák nem értékes jegyek ($0{,}00405 \\to 3$ értékes jegy)',
        'Minimum darabszám (busz, vödör): felfelé; maximum (vásárlás): lefelé',
        'Becslés: kerekíts $1$ értékes jegyre és ellenőrizd a nagyságrendet!',
      ],
    },
  ],
};
