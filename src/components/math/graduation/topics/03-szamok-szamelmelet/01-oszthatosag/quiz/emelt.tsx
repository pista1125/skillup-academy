import type { PracticeQuizSet } from '../../../../types';
import {
  DivisorGridQuizFig,
  FractionDivisibilityFig,
  ModuloCycleQuizFig,
  PrimePowerTargetFig,
  RemainderLineQuizFig,
} from './emelt-figures';

export const oszthatosagQuizEmelt: PracticeQuizSet = {
  easy: [
    {
      id: 'ost-e-e-1',
      question: 'Hány pozitív osztója van az $n = 2^4 \\cdot 3^2 \\cdot 5^1$ számnak?',
      figure: <DivisorGridQuizFig />,
      options: ['$8$', '$24$', '$30$', '$40$'],
      correctAnswer: 2,
      explanation:
        'A pozitív osztók számának képletével: $d(n) = (4 + 1)(2 + 1)(1 + 1) = 5 \\cdot 3 \\cdot 2 = 30$.',
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'ost-e-e-2',
      question: 'Mennyi a $-37$ szám $6$-tal való maradékos osztásakor kapott $r$ maradék ($0 \\le r < 6$)?',
      figure: <RemainderLineQuizFig />,
      options: ['$-1$', '$1$', '$4$', '$5$'],
      correctAnswer: 3,
      explanation:
        'A maradék nem lehet negatív: $-37 = 6 \\cdot (-7) + 5 = -42 + 5$, ahol $0 \\le 5 < 6$. Tehát a hányados $q = -7$, a maradék $r = 5$.',
      questionTypeBadge: 'Maradékos osztás',
    },
    {
      id: 'ost-e-e-3',
      question: 'Ha $d \\mid a$ és $d \\mid b$ ($a, b, d \\in \\mathbb{Z}, d \\neq 0$), melyik kifejezést osztja **biztosan** $d$?',
      options: ['$5a - 3b$', '$a \\cdot b + 1$', '$a + b + 2$', '$a^2 + 1$'],
      correctAnswer: 0,
      explanation:
        'Az oszthatóság lineáris kombinációs tulajdonsága szerint tetszőleges $x, y \\in \\mathbb{Z}$ esetén $d \\mid (ax + by)$; az $x = 5, y = -3$ választás a $5a - 3b$ kifejezést adja.',
      questionTypeBadge: 'Oszthatóság tulajdonságai',
    },
    {
      id: 'ost-e-e-4',
      question: 'Mi a legfontosabb számelméleti oka annak, hogy az $1$-et nem tekintjük prímszámnak?',
      options: [
        'Mert az $1$ páratlan szám.',
        'Mert különben a prímtényezős felbontás nem lenne egyértelmű (és az $1$-nek csak egy pozitív osztója van).',
        'Mert az $1$ nem osztható $2$-vel.',
        'Mert az $1$ minden számnak többszöröse.',
      ],
      correctAnswer: 1,
      explanation:
        'Ha az $1$ prím lenne, pl. $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1^2 \\cdot 2 \\cdot 3$ végtelen sokféleképpen lenne felbontható, így sérülne a számelmélet alaptétele.',
      questionTypeBadge: 'Számelmélet alaptétele',
    },
    {
      id: 'ost-e-e-5',
      question: 'Melyik lehet egy egész szám négyzetének $4$-gyel való osztási maradéka?',
      options: ['Csak $0$ vagy $1$', 'Csak $0$ vagy $2$', '$0, 1$ vagy $2$', '$0, 1, 2$ vagy $3$'],
      correctAnswer: 0,
      explanation:
        'Páros szám négyzete $(2k)^2 = 4k^2$ (maradék $0$), páratlané $(2k+1)^2 = 4(k^2+k) + 1$ (maradék $1$). Más maradék nem fordulhat elő.',
      questionTypeBadge: 'Maradékosztályok',
    },
    {
      id: 'ost-e-e-6',
      question: 'Hány pozitív osztója van a $p^5$ számnak, ahol $p$ prímszám?',
      options: ['$2$', '$5$', '$6$', '$10$'],
      correctAnswer: 2,
      explanation:
        'A $p^5$ pozitív osztói: $1, p, p^2, p^3, p^4, p^5$, ami $5 + 1 = 6$ darab.',
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'ost-e-e-7',
      question: 'Melyik állítás fejezi ki Euklidesz lemmáját ($p$ prímszám, $a, b \\in \\mathbb{Z}$)?',
      options: [
        'Ha $p \\mid (a + b)$, akkor $p \\mid a$ és $p \\mid b$.',
        'Ha $p \\mid (a \\cdot b)$, akkor $p \\mid a$ vagy $p \\mid b$.',
        'Ha $p \\mid a^2$, akkor $p^2 \\mid a$.',
        'Ha $p \\nmid a$ és $p \\nmid b$, akkor $p \\nmid (a + b)$.',
      ],
      correctAnswer: 1,
      explanation:
        'Euklidesz lemmája szerint ha egy $p$ prímszám osztja két egész szám szorzatát, akkor a két tényező közül legalább az egyiket osztja.',
      questionTypeBadge: 'Oszthatóság tulajdonságai',
    },
    {
      id: 'ost-e-e-8',
      question: 'Melyik a legkisebb pozitív egész szám, amelynek pontosan $3$ pozitív osztója van?',
      options: ['$2$', '$3$', '$6$', '$4$'],
      correctAnswer: 3,
      explanation:
        '$d(n) = 3$ csak úgy lehetséges, ha $n = p^2$ ($p$ prím). A legkisebb prímszám $p = 2$, így $n = 2^2 = 4$ (osztói: $1, 2, 4$).',
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'ost-e-e-9',
      question: 'Ha $a$ maradéka $7$-tel osztva $4$, $b$ maradéka $7$-tel osztva $5$, mennyi az $a \\cdot b$ szorzat maradéka $7$-tel osztva?',
      options: ['$2$', '$4$', '$6$', '$1$'],
      correctAnswer: 2,
      explanation:
        'Szorzat maradéka a maradékok szorzatának maradéka: $4 \\cdot 5 = 20 = 7 \\cdot 2 + 6$, tehát a maradék $6$.',
      questionTypeBadge: 'Maradékszámítás',
    },
    {
      id: 'ost-e-e-10',
      question: 'Hány **egész** (pozitív és negatív) osztója van a $30$-nak?',
      options: ['$8$', '$16$', '$12$', '$6$'],
      correctAnswer: 1,
      explanation:
        '$30 = 2^1 \\cdot 3^1 \\cdot 5^1$, így a pozitív osztók száma $(1+1)(1+1)(1+1) = 8$. Mivel minden pozitív osztónak megvan az ellentettje is, összesen $2 \\cdot 8 = 16$ egész osztója van.',
      questionTypeBadge: 'Egész osztók',
    },
  ],

  medium: [
    {
      id: 'ost-e-m-1',
      question: 'Mennyi a $3^{2027}$ szám $5$-tel való osztási maradéka?',
      figure: <ModuloCycleQuizFig />,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 1,
      explanation:
        'A $3$ hatványainak $5$-ös maradékai $4$-es periódussal ismétlődnek: $3^1 \\equiv 3$, $3^2 = 9 \\equiv 4$, $3^3 = 27 \\equiv 2$, $3^4 = 81 \\equiv 1 \\pmod{5}$. Mivel $2027 = 4 \\cdot 506 + 3$, a maradék megegyezik $3^3$ maradékával, azaz $2$.',
      questionTypeBadge: 'Hatvány maradéka',
    },
    {
      id: 'ost-e-m-2',
      question: 'Melyik a legkisebb pozitív egész szám, amelynek pontosan $15$ pozitív osztója van?',
      figure: <PrimePowerTargetFig />,
      options: ['$144$', '$180$', '$240$', '$324$'],
      correctAnswer: 0,
      explanation:
        'A $15$ kétféleképpen írható fel $1$-nél nagyobb szorzatként: $15 \\Rightarrow 2^{14} = 16\\,384$, illetve $5 \\cdot 3 \\Rightarrow 2^4 \\cdot 3^2 = 16 \\cdot 9 = 144$. A legkisebb ilyen szám a $144$.',
      questionTypeBadge: 'Osztószám-inverz',
    },
    {
      id: 'ost-e-m-3',
      question: 'Hány olyan $n \\in \\mathbb{Z}^+$ pozitív egész szám van, amelyre a $\\dfrac{3n + 17}{n + 1}$ tört értéke egész szám?',
      figure: <FractionDivisibilityFig />,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation:
        '$\\dfrac{3n + 17}{n + 1} = \\dfrac{3(n + 1) + 14}{n + 1} = 3 + \\dfrac{14}{n + 1}$. Ez akkor egész, ha $(n + 1) \\mid 14$. Mivel $n \\ge 1$, ezért $n + 1 \\ge 2$; a $14$ ilyen pozitív osztói: $2, 7, 14$, ahonnan $n \\in \\{1, 6, 13\\}$ ($3$ megoldás).',
      questionTypeBadge: 'Tört egész értékei',
    },
    {
      id: 'ost-e-m-4',
      question: 'Hány $6$-tal osztható pozitív osztója van a $360 = 2^3 \\cdot 3^2 \\cdot 5$ számnak?',
      options: ['$6$', '$8$', '$18$', '$12$'],
      correctAnswer: 3,
      explanation:
        'A $6$-tal osztható osztók a $2$ kitevőjénél $\\{1, 2, 3\\}$ ($3$ lehetőség), a $3$-nál $\\{1, 2\\}$ ($2$ lehetőség), az $5$-nél $\\{0, 1\\}$ ($2$ lehetőség) választhatnak: $3 \\cdot 2 \\cdot 2 = 12$ (vagy másképp: $d(360 / 6) = d(60) = 12$).',
      questionTypeBadge: 'Feltételes osztószám',
    },
    {
      id: 'ost-e-m-5',
      question: 'Pontosabban mely pozitív egész számoknak van **páratlan** számú pozitív osztójuk?',
      options: [
        'A négyzetszámoknak.',
        'A prímszámoknak.',
        'A páratlan számoknak.',
        'A $2$-hatványoknak.',
      ],
      correctAnswer: 0,
      explanation:
        '$d(n) = (\\alpha_1 + 1)\\cdots(\\alpha_k + 1)$ pontosan akkor páratlan, ha minden tényezője páratlan, vagyis minden $\\alpha_i$ páros — ez pontosan a négyzetszámokat jellemzi.',
      questionTypeBadge: 'Osztók számának paritása',
    },
    {
      id: 'ost-e-m-6',
      question: 'Euklidesz bizonyításában a prímszámok végtelen sokaságára az $N = p_1 p_2 \\cdots p_n + 1$ számot képezzük. Melyik állítás **biztosan** igaz $N$-re?',
      options: [
        '$N$ biztosan prímszám.',
        '$N$ biztosan összetett szám.',
        '$N > 1$, ezért van $p$ prímosztója, amely nem egyezhet meg egyik $p_i$-vel sem.',
        '$N$ biztosan osztható $3$-mal.',
      ],
      correctAnswer: 2,
      explanation:
        '$N$ nem feltétlenül prím (pl. $2\\cdot 3\\cdot 5\\cdot 7\\cdot 11\\cdot 13 + 1 = 30\\,031 = 59 \\cdot 509$), de $N > 1$ miatt biztosan létezik $p$ prímosztója, és mivel minden $p_i$-vel osztva $1$ a maradék, $p \\neq p_i$.',
      questionTypeBadge: 'Euklidesz tétele',
    },
    {
      id: 'ost-e-m-7',
      question: 'Mennyi $\\text{LNKO}(437, 323)$ az euklideszi algoritmussal?',
      options: ['$1$', '$19$', '$17$', '$23$'],
      correctAnswer: 1,
      explanation:
        '$437 = 1 \\cdot 323 + 114$; $\\;323 = 2 \\cdot 114 + 95$; $\\;114 = 1 \\cdot 95 + 19$; $\\;95 = 5 \\cdot 19 + 0$. Az utolsó nem nulla maradék a $19$.',
      questionTypeBadge: 'Euklideszi algoritmus',
    },
    {
      id: 'ost-e-m-8',
      question: 'Hány olyan $100$-nál nem nagyobb pozitív egész szám van, amelynek pontosan $3$ pozitív osztója van?',
      options: ['$2$', '$3$', '$5$', '$4$'],
      correctAnswer: 3,
      explanation:
        'Pontosan $3$ pozitív osztójuk a prímszámok négyzeteinek ($p^2$) van. $100$-ig ezek: $2^2 = 4$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$ ($11^2 = 121 > 100$) — összesen $4$ darab.',
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'ost-e-m-9',
      question: 'Melyik a legnagyobb pozitív egész szám az alábbiak közül, amely **minden** $n \\in \\mathbb{Z}$ esetén osztója az $n^3 - n$ kifejezésnek?',
      options: ['$6$', '$12$', '$8$', '$24$'],
      correctAnswer: 0,
      explanation:
        '$n^3 - n = (n - 1)n(n + 1)$ három egymást követő egész szám szorzata, így mindig osztható $2$-vel és $3$-mal, tehát $6$-tal. Mivel $n = 2$ esetén $2^3 - 2 = 6$, a $6$-nál nagyobb szám nem lehet minden $n$-re osztó.',
      questionTypeBadge: 'Oszthatósági bizonyítás',
    },
    {
      id: 'ost-e-m-10',
      question: 'Ha egy $n$ egész szám $5$-tel osztva $2$ maradékot ad, mennyi az $n^2 + 3n + 1$ kifejezés maradéka $5$-tel osztva?',
      options: ['$0$', '$3$', '$1$', '$4$'],
      correctAnswer: 2,
      explanation:
        'Helyettesítsük $n$ helyébe a maradékát ($2$-t): $2^2 + 3 \\cdot 2 + 1 = 4 + 6 + 1 = 11$, és $11 = 5 \\cdot 2 + 1$, tehát a maradék $1$.',
      questionTypeBadge: 'Maradékosztályok',
    },
  ],

  hard: [
    {
      id: 'ost-e-h-1',
      question: 'Hány nullára végződik a $25! = 1 \\cdot 2 \\cdot 3 \\cdots 25$ szorzat?',
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 1,
      explanation:
        'A végződő nullák száma megegyezik az $5$-ös prímtényezők számával $25!$-ban: $\\left\\lfloor \\dfrac{25}{5} \\right\\rfloor + \\left\\lfloor \\dfrac{25}{25} \\right\\rfloor = 5 + 1 = 6$ (a $25 = 5^2$ két darab $5$-öst ad!).',
      questionTypeBadge: 'Legendre-formula',
    },
    {
      id: 'ost-e-h-2',
      question: 'Egy pozitív egész szám $p^2 \\cdot q^k$ alakú ($p, q$ különböző prímszámok), és pontosan $18$ pozitív osztója van. Mennyi $k$ értéke?',
      options: ['$3$', '$4$', '$6$', '$5$'],
      correctAnswer: 3,
      explanation:
        'A képlet szerint $(2 + 1)(k + 1) = 18 \\Rightarrow 3(k + 1) = 18 \\Rightarrow k + 1 = 6 \\Rightarrow k = 5$.',
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'ost-e-h-3',
      question: 'Két pozitív egész szám összege $216$, a legnagyobb közös osztójuk $27$. Hány ilyen rendezetlen $\\{a; b\\}$ számpár létezik?',
      options: ['$2$', '$3$', '$4$', '$8$'],
      correctAnswer: 0,
      explanation:
        '$a = 27x, b = 27y$, ahol $\\text{LNKO}(x, y) = 1$ és $x + y = \\dfrac{216}{27} = 8$. Az $x \\le y$ felbontások: $(1; 7)$, $(2; 6)$, $(3; 5)$, $(4; 4)$. Ezek közül csak az $(1; 7)$ és a $(3; 5)$ relatív prím, tehát $2$ számpár létezik: $\\{27; 189\\}$ és $\\{81; 135\\}$.',
      questionTypeBadge: 'LNKO-s számpárok',
    },
    {
      id: 'ost-e-h-4',
      question: 'Mennyi a $2^{100} + 3^{100}$ összeg $5$-tel való osztási maradéka?',
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 2,
      explanation:
        '$2^4 = 16 \\equiv 1 \\pmod{5}$ és $3^4 = 81 \\equiv 1 \\pmod{5}$. Mivel $100 = 4 \\cdot 25$, ezért $2^{100} = (2^4)^{25} \\equiv 1$ és $3^{100} = (3^4)^{25} \\equiv 1 \\pmod{5}$. Összegük maradéka $1 + 1 = 2$.',
      questionTypeBadge: 'Hatványok maradéka',
    },
    {
      id: 'ost-e-h-5',
      question: 'Ha $p > 3$ prímszám, akkor az alábbiak közül melyik szám **biztosan** osztója a $p^2 - 1$ számnak?',
      options: ['$16$', '$24$', '$36$', '$48$'],
      correctAnswer: 1,
      explanation:
        '$p^2 - 1 = (p - 1)(p + 1)$. Két egymást követő páros szám szorzata osztható $8$-cal, továbbá $3 \\nmid p$ miatt valamelyik tényező osztható $3$-mal. Mivel $\\text{LNKO}(8, 3) = 1$, $24 \\mid (p^2 - 1)$ mindig teljesül (és $p = 5$ esetén $p^2 - 1 = 24$, tehát a többi opció nem osztója).',
      questionTypeBadge: 'Prímszámok oszthatósága',
    },
    {
      id: 'ost-e-h-6',
      question: 'Hány olyan pozitív egész szám van $1$-től $100$-ig, amelynek **páratlan** számú pozitív osztója van?',
      options: ['$50$', '$25$', '$9$', '$10$'],
      correctAnswer: 3,
      explanation:
        'Pontosan a négyzetszámoknak van páratlan sok pozitív osztójuk. $1$-től $100$-ig ezek: $1^2, 2^2, 3^2, \\ldots, 10^2$, azaz pontosan $10$ darab.',
      questionTypeBadge: 'Osztószám-paritás',
    },
    {
      id: 'ost-e-h-7',
      question: 'Hány **négyzetszám** pozitív osztója van a $2^{10} \\cdot 3^5 \\cdot 5^2$ számnak?',
      options: ['$36$', '$24$', '$18$', '$72$'],
      correctAnswer: 0,
      explanation:
        'Egy osztó akkor négyzetszám, ha minden prímtényezőjének kitevője páros: a $2$-höz $\\{0, 2, 4, 6, 8, 10\\}$ ($6$ lehetőség), a $3$-hoz $\\{0, 2, 4\\}$ ($3$ lehetőség), az $5$-höz $\\{0, 2\\}$ ($2$ lehetőség) választható. Összesen $6 \\cdot 3 \\cdot 2 = 36$.',
      questionTypeBadge: 'Négyzetszám osztók',
    },
    {
      id: 'ost-e-h-8',
      question: 'Melyik a legnagyobb olyan $k$ pozitív egész szám, amelyre $3^k \\mid 20!$?',
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 2,
      explanation:
        'A $20!$-ban a $3$ prímtényező kitevője: $\\left\\lfloor \\dfrac{20}{3} \\right\\rfloor + \\left\\lfloor \\dfrac{20}{9} \\right\\rfloor = 6 + 2 = 8$ (a $9$ és a $18$ két-két $3$-as tényezőt tartalmaz).',
      questionTypeBadge: 'Prímhatvány faktoriálisban',
    },
    {
      id: 'ost-e-h-9',
      question: 'Hány olyan $n \\in \\mathbb{Z}$ egész szám létezik (negatívak is megengedettek!), amelyre $(n - 3) \\mid (n + 5)$?',
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 3,
      explanation:
        '$n + 5 = (n - 3) + 8$, így $(n - 3) \\mid (n + 5) \\iff (n - 3) \\mid 8$. A $8$-nak $8$ darab egész osztója van ($\\pm 1, \\pm 2, \\pm 4, \\pm 8$), és mindegyik egyedi $n$ értéket ad.',
      questionTypeBadge: 'Oszthatósági egyenlet',
    },
    {
      id: 'ost-e-h-10',
      question: 'Ha $a$ és $b$ relatív prím pozitív egész számok ($\\text{LNKO}(a, b) = 1$), melyik lehet $\\text{LNKO}(a + b,\\; a - b)$ értéke?',
      options: [
        'Csak $1$',
        'Csak $1$ vagy $2$',
        '$1, 2$ vagy $4$',
        'Bármely pozitív egész szám',
      ],
      correctAnswer: 1,
      explanation:
        'Ha $d \\mid (a + b)$ és $d \\mid (a - b)$, akkor $d$ osztja az összegüket ($2a$) és a különbségüket ($2b$) is, tehát $d \\mid \\text{LNKO}(2a, 2b) = 2 \\cdot \\text{LNKO}(a, b) = 2$. Így az LNKO csak $1$ vagy $2$ lehet!',
      questionTypeBadge: 'LNKO tulajdonság',
    },
  ],

  cheatSheets: [
    {
      title: 'Oszthatóság és maradékos osztás',
      items: [
        '$d \\mid a$ és $d \\mid b \\Rightarrow d \\mid (ax + by)$ tetszőleges $x, y \\in \\mathbb{Z}$ esetén',
        'Maradékos osztás: $a = bq + r$, ahol **mindig** $0 \\le r < b$ (negatív $a$-nál is!)',
        'Négyzetszám maradéka $3$-mal és $4$-gyel osztva csak $0$ vagy $1$; páratlan négyzetszám $8$-as maradéka $1$',
      ],
    },
    {
      title: 'Számelmélet alaptétele és osztószám',
      items: [
        'Ha $n = p_1^{\\alpha_1} \\cdots p_k^{\\alpha_k}$, akkor $d(n) = (\\alpha_1 + 1)\\cdots(\\alpha_k + 1)$',
        'Páratlan sok pozitív osztó $\\iff$ $n$ négyzetszám; pontosan $3$ osztó $\\iff$ $n = p^2$',
        'Egész osztók száma $= 2 \\cdot d(n)$',
      ],
    },
    {
      title: 'Bizonyítási minták (írásbeli és szóbeli)',
      items: [
        'Euklidesz tétele: indirekt $p_1, \\ldots, p_n \\Rightarrow N = p_1\\cdots p_n + 1 > 1$ egy $p$ prímosztója ellentmondás ($p \\mid 1$)',
        'Szorzattá alakítás: $n^3 - n = (n-1)n(n+1)$ ($6 \\mid$); $p > 3$ prímre $p^2 - 1 = (p-1)(p+1)$ ($24 \\mid$)',
        'Tört egész értékei: válaszd le az egész részt ($\\frac{an+b}{n+c} = a + \\frac{b-ac}{n+c}$)',
      ],
    },
  ],
};
