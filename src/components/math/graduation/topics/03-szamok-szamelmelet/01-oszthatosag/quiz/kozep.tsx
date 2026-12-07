import type { PracticeQuizSet } from '../../../../types';
import {
  BusCycleQuizFig,
  FactorTreeBlankFig,
  MissingDigit36Fig,
  TileRectQuizFig,
  VennGcdQuizFig,
} from './kozep-figures';

export const oszthatosagQuizKozep: PracticeQuizSet = {
  easy: [
    {
      id: 'ost-k-e-1',
      question: 'Melyik állítás igaz az $1$ számra?',
      options: [
        'Az $1$ a legkisebb prímszám.',
        'Az $1$ összetett szám, mert osztható önmagával.',
        'Az $1$ se nem prímszám, se nem összetett szám.',
        'Az $1$-nek két pozitív osztója van.',
      ],
      correctAnswer: 2,
      explanation:
        'A prímszámoknak pontosan **két** pozitív osztójuk van ($1$ és önmaguk), az összetett számoknak kettőnél több. Az $1$-nek csak egyetlen pozitív osztója van, ezért se nem prím, se nem összetett.',
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'ost-k-e-2',
      question: 'Hány prímszám található $1$-től $20$-ig?',
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation:
        'A $20$-nál nem nagyobb prímszámok: $2, 3, 5, 7, 11, 13, 17, 19$ — ez összesen $8$ darab. (Az $1$ nem prím, a $2$ viszont igen!)',
      questionTypeBadge: 'Prímszámok',
    },
    {
      id: 'ost-k-e-3',
      question: 'Melyik szám osztható $4$-gyel az alábbiak közül?',
      options: ['$1342$', '$2716$', '$3518$', '$4122$'],
      correctAnswer: 1,
      explanation:
        'Egy szám akkor osztható $4$-gyel, ha az utolsó két számjegyéből álló szám osztható $4$-gyel. A $42, 16, 18, 22$ közül csak a $16$ osztható $4$-gyel, így a $2716$ a helyes válasz.',
      questionTypeBadge: 'Oszthatósági szabály',
    },
    {
      id: 'ost-k-e-4',
      question: 'Melyik négyjegyű szám osztható $9$-cel az alábbiak közül?',
      options: ['$2345$', '$5213$', '$6142$', '$4176$'],
      correctAnswer: 3,
      explanation:
        'A számjegyek összegei sorban: $2+3+4+5=14$, $5+2+1+3=11$, $6+1+4+2=13$, $4+1+7+6=18$. Csak a $18$ osztható $9$-cel, ezért a $4176$ osztható $9$-cel.',
      questionTypeBadge: 'Oszthatósági szabály',
    },
    {
      id: 'ost-k-e-5',
      question: 'Mi a $180$ prímtényezős felbontása?',
      figure: <FactorTreeBlankFig />,
      options: [
        '$2^2 \\cdot 3^2 \\cdot 5$',
        '$2^3 \\cdot 3 \\cdot 5$',
        '$2 \\cdot 3^2 \\cdot 5^2$',
        '$2^2 \\cdot 3 \\cdot 5^2$',
      ],
      correctAnswer: 0,
      explanation:
        '$180 = 18 \\cdot 10 = (2 \\cdot 3^2) \\cdot (2 \\cdot 5) = 2^2 \\cdot 3^2 \\cdot 5$. Ellenőrzés: $4 \\cdot 9 \\cdot 5 = 180$.',
      questionTypeBadge: 'Prímtényezős felbontás',
    },
    {
      id: 'ost-k-e-6',
      question: 'Mennyi $\\text{LNKO}(24, 36)$?',
      options: ['$6$', '$8$', '$12$', '$72$'],
      correctAnswer: 2,
      explanation:
        '$24 = 2^3 \\cdot 3$ és $36 = 2^2 \\cdot 3^2$. A közös prímtényezők kisebb kitevőjű hatványainak szorzata: $2^2 \\cdot 3 = 12$.',
      questionTypeBadge: 'LNKO',
    },
    {
      id: 'ost-k-e-7',
      question: 'Mennyi $\\text{LKKT}(12, 18)$?',
      options: ['$36$', '$6$', '$72$', '$216$'],
      correctAnswer: 0,
      explanation:
        '$12 = 2^2 \\cdot 3$ és $18 = 2 \\cdot 3^2$. Az összes prímtényező nagyobb kitevőjű hatványainak szorzata: $2^2 \\cdot 3^2 = 36$.',
      questionTypeBadge: 'LKKT',
    },
    {
      id: 'ost-k-e-8',
      question: 'Melyik számpár áll relatív prímekből?',
      options: ['$(6; 9)$', '$(8; 15)$', '$(12; 16)$', '$(14; 21)$'],
      correctAnswer: 1,
      explanation:
        '$8 = 2^3$ és $15 = 3 \\cdot 5$, nincs közös prímtényezőjük, tehát $\\text{LNKO}(8, 15) = 1$. A többi párnak van $1$-nél nagyobb közös osztója ($3$, $4$, illetve $7$).',
      questionTypeBadge: 'Relatív prímek',
    },
    {
      id: 'ost-k-e-9',
      question: 'Hány pozitív osztója van a $24$-nek?',
      options: ['$4$', '$6$', '$7$', '$8$'],
      correctAnswer: 3,
      explanation:
        'A $24$ pozitív osztói párban felírva: $1 \\cdot 24$, $2 \\cdot 12$, $3 \\cdot 8$, $4 \\cdot 6$, vagyis $\\{1, 2, 3, 4, 6, 8, 12, 24\\}$ — összesen $8$ darab.',
      questionTypeBadge: 'Osztók',
    },
    {
      id: 'ost-k-e-10',
      question: 'Melyik szám osztható $15$-tel az alábbiak közül?',
      options: ['$2345$', '$3410$', '$4125$', '$5214$'],
      correctAnswer: 2,
      explanation:
        'A $15 = 3 \\cdot 5$ szabály szerint $5$-tel és $3$-mal is oszthatónak kell lennie. A $4125$ utolsó jegye $5$ ($5 \\mid 4125$), jegyösszege $4+1+2+5 = 12$ ($3 \\mid 12$).',
      questionTypeBadge: 'Összetett oszthatóság',
    },
  ],

  medium: [
    {
      id: 'ost-k-m-1',
      question: 'Mely $x$ számjegyek esetén osztható a $\\overline{4x32}$ négyjegyű szám $36$-tal?',
      figure: <MissingDigit36Fig />,
      options: ['$x = 0$ vagy $x = 9$', 'Csak $x = 9$', '$x = 3$ vagy $x = 6$', 'Csak $x = 0$'],
      correctAnswer: 0,
      explanation:
        '$36 = 4 \\cdot 9$ ($\\text{LNKO}(4, 9) = 1$). A $4$-gyel való oszthatóság teljesül, mert $4 \\mid 32$. A $9$-cel való oszthatósághoz $4 + x + 3 + 2 = 9 + x$ osztható $9$-cel, ami $x = 0$ és $x = 9$ esetén is igaz ($4032$ és $4932$).',
      questionTypeBadge: 'Hiányzó számjegy',
    },
    {
      id: 'ost-k-m-2',
      question: 'Ha $a = 2^3 \\cdot 3 \\cdot 5$ és $b = 2^2 \\cdot 3^2 \\cdot 7$, mennyi $\\text{LNKO}(a, b)$?',
      figure: <VennGcdQuizFig />,
      options: ['$6$', '$24$', '$12$', '$36$'],
      correctAnswer: 2,
      explanation:
        'A közös prímtényezők a $2$ és a $3$; kisebb kitevőjű hatványaik szorzata: $\\text{LNKO}(a, b) = 2^2 \\cdot 3^1 = 4 \\cdot 3 = 12$.',
      questionTypeBadge: 'LNKO prímtényezőkből',
    },
    {
      id: 'ost-k-m-3',
      question: 'Egy $60\\text{ cm} \\times 84\\text{ cm}$-es téglalap alakú felületet vágás nélkül, a lehető legnagyobb egyforma négyzet alakú csempékkel szeretnénk lefedni. Mekkora egy csempe oldala?',
      figure: <TileRectQuizFig />,
      options: ['$6\\text{ cm}$', '$12\\text{ cm}$', '$15\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 1,
      explanation:
        'A csempe oldalhossza $\\text{LNKO}(60, 84)$. Mivel $60 = 2^2 \\cdot 3 \\cdot 5$ és $84 = 2^2 \\cdot 3 \\cdot 7$, ezért $\\text{LNKO}(60, 84) = 2^2 \\cdot 3 = 12\\text{ cm}$.',
      questionTypeBadge: 'Szöveges LNKO',
    },
    {
      id: 'ost-k-m-4',
      question: 'Két buszjárat reggel $7:00$-kor egyszerre indul a végállomásról. Az A busz $15$, a B busz $20$ percenként indul. Mikor indulnak legközelebb újra egyszerre?',
      figure: <BusCycleQuizFig />,
      options: ['$7:35$-kor', '$7:40$-kor', '$7:45$-kor', '$8:00$-kor'],
      correctAnswer: 3,
      explanation:
        'A következő közös indulásig $\\text{LKKT}(15, 20)$ perc telik el. $15 = 3 \\cdot 5$, $20 = 2^2 \\cdot 5 \\Rightarrow \\text{LKKT} = 2^2 \\cdot 3 \\cdot 5 = 60$ perc, azaz pontosan $8:00$-kor.',
      questionTypeBadge: 'Szöveges LKKT',
    },
    {
      id: 'ost-k-m-5',
      question: 'Két pozitív egész szám szorzata $864$, a legnagyobb közös osztójuk $12$. Mennyi a legkisebb közös többszörösük?',
      options: ['$72$', '$36$', '$108$', '$144$'],
      correctAnswer: 0,
      explanation:
        'Az $\\text{LNKO}(a, b) \\cdot \\text{LKKT}(a, b) = a \\cdot b$ összefüggésből $\\text{LKKT}(a, b) = \\dfrac{864}{12} = 72$.',
      questionTypeBadge: 'LNKO·LKKT tétel',
    },
    {
      id: 'ost-k-m-6',
      question: 'Melyik a legkisebb pozitív egész szám, amellyel az $50$-et megszorozva négyzetszámot kapunk?',
      options: ['$5$', '$10$', '$2$', '$25$'],
      correctAnswer: 2,
      explanation:
        '$50 = 2^1 \\cdot 5^2$. Négyzetszámhoz minden kitevőnek párosnak kell lennie: az $5$ kitevője már páros, a $2$ kitevőjéhez elég egy $2$-es tényező ($50 \\cdot 2 = 100 = 10^2$).',
      questionTypeBadge: 'Prímtényezős felbontás',
    },
    {
      id: 'ost-k-m-7',
      question: 'Melyik szám prímszám az alábbiak közül?',
      options: ['$51$', '$87$', '$91$', '$97$'],
      correctAnswer: 3,
      explanation:
        '$51 = 3 \\cdot 17$, $87 = 3 \\cdot 29$, $91 = 7 \\cdot 13$, tehát ezek összetettek. A $97$-et egyik $\\sqrt{97} < 10$ prímszám ($2, 3, 5, 7$) sem osztja, így a $97$ prímszám.',
      questionTypeBadge: 'Prímteszt',
    },
    {
      id: 'ost-k-m-8',
      question: 'Mennyi $\\text{LKKT}(14, 21, 35)$?',
      options: ['$105$', '$210$', '$420$', '$70$'],
      correctAnswer: 1,
      explanation:
        '$14 = 2 \\cdot 7$, $21 = 3 \\cdot 7$, $35 = 5 \\cdot 7$. Az összes prímtényező legnagyobb hatványainak szorzata: $2 \\cdot 3 \\cdot 5 \\cdot 7 = 210$.',
      questionTypeBadge: 'Három szám LKKT-je',
    },
    {
      id: 'ost-k-m-9',
      question: '$48$ piros és $72$ kék golyót a lehető legtöbb egyforma dobozba osztunk el úgy, hogy minden dobozba ugyanannyi piros és ugyanannyi kék golyó kerüljön, maradék nélkül. Hány golyó kerül összesen **egy** dobozba?',
      options: ['$5$', '$24$', '$12$', '$6$'],
      correctAnswer: 0,
      explanation:
        'A dobozok száma $\\text{LNKO}(48, 72) = 24$. Egy dobozba $48 : 24 = 2$ piros és $72 : 24 = 3$ kék golyó kerül, ami összesen $2 + 3 = 5$ golyó.',
      questionTypeBadge: 'Szöveges LNKO',
    },
    {
      id: 'ost-k-m-10',
      question: 'Melyik a legkisebb $1$-nél nagyobb pozitív egész szám, amely $6$-tal, $8$-cal és $10$-zel osztva egyaránt $1$ maradékot ad?',
      options: ['$61$', '$91$', '$121$', '$241$'],
      correctAnswer: 2,
      explanation:
        'Ha a számból levonunk $1$-et, akkor $6$-tal, $8$-cal és $10$-zel is osztható. Mivel $\\text{LKKT}(6, 8, 10) = 120$, a legkisebb $1$-nél nagyobb ilyen szám $120 + 1 = 121$.',
      questionTypeBadge: 'Maradékos LKKT',
    },
  ],

  hard: [
    {
      id: 'ost-k-h-1',
      question: 'Hány olyan $\\overline{3a5b}$ négyjegyű pozitív egész szám létezik, amely osztható $45$-tel?',
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 1,
      explanation:
        '$45 = 5 \\cdot 9$ ($\\text{LNKO}(5, 9) = 1$). $5$-tel osztható $\\Rightarrow b \\in \\{0, 5\\}$. Ha $b = 0$: $3 + a + 5 + 0 = 8 + a$, így $a = 1$ ($3150$). Ha $b = 5$: $3 + a + 5 + 5 = 13 + a$, így $a = 5$ ($3555$). Összesen $2$ ilyen szám van.',
      questionTypeBadge: 'Összetett oszthatóság',
    },
    {
      id: 'ost-k-h-2',
      question: 'Két pozitív egész szám legnagyobb közös osztója $15$, legkisebb közös többszöröse $180$. Ha az egyik szám $45$, mennyi a másik szám?',
      options: ['$30$', '$45$', '$75$', '$60$'],
      correctAnswer: 3,
      explanation:
        'A szorzattétel szerint $45 \\cdot b = \\text{LNKO} \\cdot \\text{LKKT} = 15 \\cdot 180 = 2700$, innen $b = \\dfrac{2700}{45} = 60$. (Ellenőrzés: $\\text{LNKO}(45, 60) = 15$, $\\text{LKKT}(45, 60) = 180$.)',
      questionTypeBadge: 'LNKO·LKKT alkalmazás',
    },
    {
      id: 'ost-k-h-3',
      question: 'Hány olyan rendezetlen $\\{a; b\\}$ pozitív egész számpár van, amelyre $\\text{LNKO}(a, b) = 6$ és $\\text{LKKT}(a, b) = 180$?',
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 2,
      explanation:
        '$a = 6x, b = 6y$, ahol $\\text{LNKO}(x, y) = 1$ és $x \\cdot y = \\dfrac{180}{6} = 30 = 2 \\cdot 3 \\cdot 5$. A $30$ relatív prím felbontásai ($x \\le y$): $(1; 30)$, $(2; 15)$, $(3; 10)$, $(5; 6)$ — összesen $4$ pár.',
      questionTypeBadge: 'Számpárok keresése',
    },
    {
      id: 'ost-k-h-4',
      question: 'Melyik a legkisebb olyan háromjegyű szám, amely $12$-vel és $18$-cal osztva is $5$ maradékot ad?',
      options: ['$113$', '$108$', '$149$', '$101$'],
      correctAnswer: 0,
      explanation:
        '$\\text{LKKT}(12, 18) = 36$, így a szám $36k + 5$ alakú. $k = 2 \\Rightarrow 77$ (kétjegyű), $k = 3 \\Rightarrow 108 + 5 = 113$ (a legkisebb háromjegyű).',
      questionTypeBadge: 'Maradékos LKKT',
    },
    {
      id: 'ost-k-h-5',
      question: '$12\\text{ cm} \\times 18\\text{ cm}$-es téglalap alakú lapokból (elforgatás nélkül, hézag és vágás nélkül) a lehető legkisebb négyzetet rakjuk ki. Hány lapra van szükség?',
      options: ['$4$', '$6$', '$9$', '$12$'],
      correctAnswer: 1,
      explanation:
        'A legkisebb négyzet oldala $\\text{LKKT}(12, 18) = 36\\text{ cm}$. Az egyik irányba $36 : 12 = 3$, a másikba $36 : 18 = 2$ lap fér el, így összesen $3 \\cdot 2 = 6$ lap kell.',
      questionTypeBadge: 'Geometriai LKKT',
    },
    {
      id: 'ost-k-h-6',
      question: 'Melyik a legkisebb pozitív egész szám, amellyel az $540$-et megszorozva köbszámot kapunk?',
      options: ['$10$', '$20$', '$25$', '$50$'],
      correctAnswer: 3,
      explanation:
        '$540 = 2^2 \\cdot 3^3 \\cdot 5^1$. Köbszámhoz minden kitevőnek $3$-mal oszthatónak kell lennie: $2^2$-höz kell $2^1$, $3^3$ már jó, $5^1$-hez kell $5^2$. A legkisebb szorzó $2 \\cdot 5^2 = 50$ ($540 \\cdot 50 = 27\\,000 = 30^3$).',
      questionTypeBadge: 'Prímtényezők és köbszám',
    },
    {
      id: 'ost-k-h-7',
      question: 'Két prímszám összege $85$. Mennyi a szorzatuk?',
      options: ['$170$', '$246$', '$166$', 'Nem határozható meg egyértelműen'],
      correctAnswer: 2,
      explanation:
        'Két egész szám összege csak akkor páratlan ($85$), ha az egyik páros, a másik páratlan. Az egyetlen páros prímszám a $2$, így a másik prím $85 - 2 = 83$ (valóban prím). Szorzatuk: $2 \\cdot 83 = 166$.',
      questionTypeBadge: 'Prímszámok paritása',
    },
    {
      id: 'ost-k-h-8',
      question: 'Egy $36\\text{ cm} \\times 54\\text{ cm} \\times 72\\text{ cm}$ méretű téglatestet a lehető legnagyobb egyforma kockákra vágunk fel maradék nélkül. Hány kockát kapunk?',
      options: ['$24$', '$18$', '$12$', '$36$'],
      correctAnswer: 0,
      explanation:
        'A kocka éle $\\text{LNKO}(36, 54, 72) = 18\\text{ cm}$. A kockák száma: $\\dfrac{36}{18} \\cdot \\dfrac{54}{18} \\cdot \\dfrac{72}{18} = 2 \\cdot 3 \\cdot 4 = 24$.',
      questionTypeBadge: 'Térgeometriai LNKO',
    },
    {
      id: 'ost-k-h-9',
      question: 'Hány nullára végződik a $10! = 1 \\cdot 2 \\cdot 3 \\cdots 10$ szorzat?',
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 1,
      explanation:
        'Minden végződő $0$-t egy $2 \\cdot 5 = 10$ pár ad. Mivel $2$-es tényezőből sokkal több van, mint $5$-ösből, a $10!$-ban előforduló $5$-ös prímek száma dönt: csak az $5$ és a $10 = 2 \\cdot 5$ tartalmaz $5$-öst, tehát pontosan $2$ nullára végződik ($3\\,628\\,800$).',
      questionTypeBadge: 'Prímtényezők szorzatban',
    },
    {
      id: 'ost-k-h-10',
      question: 'Melyik a legnagyobb olyan $36$-tal osztható háromjegyű szám, amelynek mindhárom számjegye különböző?',
      options: ['$936$', '$964$', '$984$', '$972$'],
      correctAnswer: 3,
      explanation:
        'A legnagyobb háromjegyű $36$-tal osztható szám $27 \\cdot 36 = 972$ (mert $28 \\cdot 36 = 1008$). Ennek számjegyei ($9, 7, 2$) mind különbözőek, $4 \\mid 72$ és $9 \\mid (9+7+2) = 18$, tehát $972$ a válasz.',
      questionTypeBadge: 'Összetett oszthatóság',
    },
  ],

  cheatSheets: [
    {
      title: 'Oszthatósági szabályok',
      items: [
        'Végződés: $2$ (páros), $5$ ($0$ vagy $5$), $10$ ($0$), $4$ (utolsó $2$ jegy), $25$ ($00, 25, 50, 75$), $8$ (utolsó $3$ jegy)',
        'Számjegyösszeg: $3$ és $9$ (a maradék is megegyezik a jegyösszeg maradékával)',
        'Összetett (csak relatív prím párral!): $6 = 2\\cdot 3$, $12 = 3\\cdot 4$, $15 = 3\\cdot 5$, $36 = 4\\cdot 9$, $45 = 5\\cdot 9$',
      ],
    },
    {
      title: 'Prímek és prímtényezők',
      items: [
        '$1$ se nem prím, se nem összetett; $2$ az egyetlen páros prímszám',
        'Prímteszt: elég a $\\sqrt{n}$-nél nem nagyobb prímekkel próbálni',
        'Négyzetszám $\\iff$ minden prímtényező kitevője páros (köbszámnál $3$-mal osztható)',
      ],
    },
    {
      title: 'LNKO, LKKT és szöveges feladatok',
      items: [
        'LNKO = közös prímek **kisebb** kitevői (darabolás, egyforma csomagok)',
        'LKKT = összes prím **nagyobb** kitevői (találkozás, periódusok)',
        'Két számra: $\\text{LNKO}(a, b) \\cdot \\text{LKKT}(a, b) = a \\cdot b$',
      ],
    },
  ],
};
