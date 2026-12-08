import type { PracticeQuizSet } from '../../../../types';
import { QuizBalanceScale, QuizRectPerimeter, QuizTicketsCard, QuizTwoLinesGraph } from './kozep-figures';

/**
 * 6.2 Egyenletrendszerek – középszintű gyakorló kvíz (érettségi, 2024-es vizsgaleírás).
 * Kizárólag kétismeretlenes lineáris egyenletrendszerek!
 * easy: alap rendszerek, behelyettesítés, összeadás, grafikus esetek felismerése;
 * medium: egyenlő együtthatók, két egyenes metszéspontja, zárójeles rendszerek, egyszerű szöveges feladatok;
 * hard: törtes és reciprokos rendszerek, keverés, mozgás, kétjegyű szám, életkor, párhuzamossági feltétel.
 */

export const egyenletrendszerekQuizKozep: PracticeQuizSet = {
  easy: [
    {
      id: 'erz-k-e-1',
      question: 'Mi a $\\begin{cases} x + y = 10 \\\\ x - y = 4 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(3; 7)$', '$(7; 3)$', '$(6; 4)$', '$(8; 2)$'],
      correctAnswer: 1,
      explanation: 'A két egyenletet összeadva $y$ kiesik: $2x = 14 \\Rightarrow x = 7$. Visszaírva: $7 + y = 10 \\Rightarrow y = 3$. Ellenőrzés: $7 + 3 = 10$ és $7 - 3 = 4$.',
      questionTypeBadge: 'Összeadás módszere',
    },
    {
      id: 'erz-k-e-2',
      question: 'Melyik számpár megoldása a $\\begin{cases} 2x + y = 9 \\\\ x - y = 3 \\end{cases}$ egyenletrendszernek?',
      options: ['$(1; 4)$', '$(3; 3)$', '$(4; 1)$', '$(5; -1)$'],
      correctAnswer: 2,
      explanation: 'Összeadva a két egyenletet: $3x = 12 \\Rightarrow x = 4$. A másodikból: $4 - y = 3 \\Rightarrow y = 1$. Ellenőrzés: $2 \\cdot 4 + 1 = 9$.',
      questionTypeBadge: 'Egyenletrendszer',
    },
    {
      id: 'erz-k-e-3',
      question: 'Az ábrán egy kétismeretlenes lineáris egyenletrendszer két egyenese látható. Hány megoldása van a rendszernek?',
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 0,
      explanation: 'A két egyenes párhuzamos és nem esik egybe, tehát nincs közös pontjuk — a rendszernek $0$ megoldása van.',
      questionTypeBadge: 'Grafikus jelentés',
      figure: <QuizTwoLinesGraph mode="parallel" label1="e₁" label2="e₂" />,
    },
    {
      id: 'erz-k-e-4',
      question: 'Mi a $\\begin{cases} y = 3x \\\\ x + y = 12 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(9; 3)$', '$(4; 8)$', '$(2; 6)$', '$(3; 9)$'],
      correctAnswer: 3,
      explanation: 'Behelyettesítjük $y = 3x$-et a második egyenletbe: $x + 3x = 12 \\Rightarrow 4x = 12 \\Rightarrow x = 3$, ahonnan $y = 3 \\cdot 3 = 9$.',
      questionTypeBadge: 'Behelyettesítés',
    },
    {
      id: 'erz-k-e-5',
      question: 'Mi az ábrán látható egyenletrendszer megoldása?',
      options: ['$x = 5,\\ y = 3$', '$x = 3,\\ y = 5$', '$x = 6,\\ y = 2$', '$x = 4,\\ y = 4$'],
      correctAnswer: 0,
      explanation: 'Az (1) egyenletből kivonjuk a (2) egyenletet: $(2x + y) - (x + y) = 13 - 8 \\Rightarrow x = 5$. Visszaírva (2)-be: $5 + y = 8 \\Rightarrow y = 3$.',
      questionTypeBadge: 'Elimináció',
      figure: <QuizBalanceScale row1="2·x + y = 13" row2="x + y = 8" />,
    },
    {
      id: 'erz-k-e-6',
      question: 'Melyik egyenletrendszernek megoldása a $(2; 5)$ számpár?',
      options: [
        '$\\begin{cases} x + y = 7 \\\\ x - y = 3 \\end{cases}$',
        '$\\begin{cases} 2x + y = 10 \\\\ x + y = 7 \\end{cases}$',
        '$\\begin{cases} x + y = 7 \\\\ y - x = 3 \\end{cases}$',
        '$\\begin{cases} x + y = 8 \\\\ y - x = 3 \\end{cases}$',
      ],
      correctAnswer: 2,
      explanation: 'Behelyettesítve $x = 2, y = 5$-öt: $2 + 5 = 7$ és $5 - 2 = 3$, tehát mindkét egyenlet teljesül. Az elsőben $2 - 5 = -3 \\ne 3$.',
      questionTypeBadge: 'Ellenőrzés',
    },
    {
      id: 'erz-k-e-7',
      question: 'Az ábrán egy egyenletrendszer két egyenese egybeesik. Hány megoldása van a rendszernek?',
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 3,
      explanation: 'Két egybeeső egyenesnek minden pontja közös, ezért a rendszernek végtelen sok megoldása van.',
      questionTypeBadge: 'Grafikus jelentés',
      figure: <QuizTwoLinesGraph mode="coincident" label1="e₁" label2="e₂" />,
    },
    {
      id: 'erz-k-e-8',
      question: 'Ha $3x + y = 11$ és $x = 2$, mennyi $y$ értéke?',
      options: ['$y = 3$', '$y = 5$', '$y = 6$', '$y = 7$'],
      correctAnswer: 1,
      explanation: 'Behelyettesítve $x = 2$-t: $3 \\cdot 2 + y = 11 \\Rightarrow 6 + y = 11 \\Rightarrow y = 5$.',
      questionTypeBadge: 'Visszahelyettesítés',
    },
    {
      id: 'erz-k-e-9',
      question: 'Mi a $\\begin{cases} x + 2y = 10 \\\\ x - 2y = 2 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(6; 2)$', '$(2; 6)$', '$(4; 3)$', '$(8; 1)$'],
      correctAnswer: 0,
      explanation: 'Összeadva: $2x = 12 \\Rightarrow x = 6$. Visszaírva az elsőbe: $6 + 2y = 10 \\Rightarrow 2y = 4 \\Rightarrow y = 2$.',
      questionTypeBadge: 'Összeadás módszere',
    },
    {
      id: 'erz-k-e-10',
      question: 'Két szám összege $15$, különbsége $3$. Melyik a nagyobbik szám?',
      options: ['$6$', '$8$', '$9$', '$12$'],
      correctAnswer: 2,
      explanation: '$x + y = 15$ és $x - y = 3$. Összeadva: $2x = 18 \\Rightarrow x = 9$ (a kisebbik szám $y = 6$).',
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  medium: [
    {
      id: 'erz-k-m-1',
      question: 'Mi a $\\begin{cases} 2x + 3y = 16 \\\\ x - y = 3 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(2; 5)$', '$(5; 2)$', '$(4; 1)$', '$(6; 3)$'],
      correctAnswer: 1,
      explanation: 'A másodikból $x = y + 3$. Az elsőbe írva: $2(y + 3) + 3y = 16 \\Rightarrow 5y = 10 \\Rightarrow y = 2$, így $x = 5$. Ellenőrzés: $10 + 6 = 16$, $5 - 2 = 3$.',
      questionTypeBadge: 'Behelyettesítés',
    },
    {
      id: 'erz-k-m-2',
      question: 'Mi a $\\begin{cases} 3x + 2y = 18 \\\\ 5x - 2y = 14 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(3; 4)$', '$(2; 6)$', '$(4; 3)$', '$(5; 1)$'],
      correctAnswer: 2,
      explanation: 'Összeadva: $8x = 32 \\Rightarrow x = 4$. Az elsőbe visszaírva: $12 + 2y = 18 \\Rightarrow y = 3$. Ellenőrzés: $5 \\cdot 4 - 2 \\cdot 3 = 14$.',
      questionTypeBadge: 'Egyenlő együtthatók',
    },
    {
      id: 'erz-k-m-3',
      question: 'Melyik pontban metszi egymást az $e_1: y = 3x - 2$ és az $e_2: y = x + 4$ egyenes?',
      options: ['$(3; 7)$', '$(2; 6)$', '$(7; 3)$', '$(4; 8)$'],
      correctAnswer: 0,
      explanation: 'Egyenlővé téve: $3x - 2 = x + 4 \\Rightarrow 2x = 6 \\Rightarrow x = 3$. Visszaírva: $y = 3 + 4 = 7$. A metszéspont: $(3; 7)$.',
      questionTypeBadge: 'Metszéspont',
      figure: <QuizTwoLinesGraph mode="intersect" label1="y = 3x − 2" label2="y = x + 4" />,
    },
    {
      id: 'erz-k-m-4',
      question: 'Egy téglalap kerülete $36\\text{ cm}$, oldalainak különbsége $4\\text{ cm}$. Mekkorák a téglalap oldalai?',
      options: ['$10\\text{ cm}$ és $6\\text{ cm}$', '$12\\text{ cm}$ és $8\\text{ cm}$', '$10\\text{ cm}$ és $8\\text{ cm}$', '$11\\text{ cm}$ és $7\\text{ cm}$'],
      correctAnswer: 3,
      explanation: 'A kerület fele $a + b = 18$, és $a - b = 4$. Összeadva: $2a = 22 \\Rightarrow a = 11\\text{ cm}$, $b = 7\\text{ cm}$. Ellenőrzés: $2(11 + 7) = 36$.',
      questionTypeBadge: 'Geometriai feladat',
      figure: <QuizRectPerimeter perimeterText="K = 36 cm" diffText="a − b = 4 cm" />,
    },
    {
      id: 'erz-k-m-5',
      question: 'Hány megoldása van a $\\begin{cases} 2x - 4y = 8 \\\\ x - 2y = 5 \\end{cases}$ egyenletrendszernek?',
      options: ['$1$', '$0$', 'Végtelen sok', '$2$'],
      correctAnswer: 1,
      explanation: 'A másodikat $2$-vel szorozva $2x - 4y = 10$, ami ellentmond az elsőnek ($2x - 4y = 8$). Két párhuzamos egyenesről van szó, tehát $0$ megoldás van.',
      questionTypeBadge: 'Megoldások száma',
    },
    {
      id: 'erz-k-m-6',
      question: 'Az ábrán szereplő adatok alapján hány diákjegyet vásároltak?',
      options: ['$8$', '$10$', '$12$', '$14$'],
      correctAnswer: 2,
      explanation: '$x + y = 20$ és $1200x + 2000y = 30\\ 400$ ($/400$: $3x + 5y = 76$). Az elsőt $-3$-mal szorozva $-3x - 3y = -60$, összeadva $2y = 16 \\Rightarrow y = 8$, tehát $x = 12$ diákjegy.',
      questionTypeBadge: 'Szöveges feladat',
      figure: (
        <QuizTicketsCard
          item1="Diákjegy: 1200 Ft"
          item2="Felnőttjegy: 2000 Ft"
          totalCount="Összesen: 20 db"
          totalSum="Összár: 30 400 Ft"
        />
      ),
    },
    {
      id: 'erz-k-m-7',
      question: 'Mi a $\\begin{cases} 4x + 3y = 17 \\\\ 2x + 5y = 19 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(2; 3)$', '$(3; 2)$', '$(5; 1)$', '$(1; 4)$'],
      correctAnswer: 0,
      explanation: 'A másodikat $-2$-vel szorozva $-4x - 10y = -38$. Összeadva az elsővel: $-7y = -21 \\Rightarrow y = 3$. Visszaírva: $4x + 9 = 17 \\Rightarrow x = 2$.',
      questionTypeBadge: 'Egyenlő együtthatók',
    },
    {
      id: 'erz-k-m-8',
      question: 'Melyik $k$ valós számra van **végtelen sok** megoldása a $\\begin{cases} 3x - 6y = 12 \\\\ x - 2y = k \\end{cases}$ rendszernek?',
      options: ['$k = 12$', '$k = 6$', '$k = -4$', '$k = 4$'],
      correctAnswer: 3,
      explanation: 'Az első egyenletet $3$-mal elosztva $x - 2y = 4$. Ahhoz, hogy a két egyenes egybeessen, $k = 4$-nek kell lennie.',
      questionTypeBadge: 'Egybeeső egyenesek',
    },
    {
      id: 'erz-k-m-9',
      question: 'Mi a $\\begin{cases} 2(x + 1) - y = 9 \\\\ x + 3(y - 1) = 11 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(3; 5)$', '$(5; 3)$', '$(4; 1)$', '$(6; 5)$'],
      correctAnswer: 1,
      explanation: 'Rendezve: $2x - y = 7$ és $x + 3y = 14$. Az elsőből $y = 2x - 7$, beírva: $x + 6x - 21 = 14 \\Rightarrow 7x = 35 \\Rightarrow x = 5$, $y = 3$.',
      questionTypeBadge: 'Zárójeles rendszer',
    },
    {
      id: 'erz-k-m-10',
      question: 'Egy számtani sorozat $3.$ tagja $11$, a $7.$ tagja $23$. Mennyi az első tag ($a_1$) és a differencia ($d$)?',
      options: ['$a_1 = 3,\\ d = 4$', '$a_1 = 7,\\ d = 2$', '$a_1 = 5,\\ d = 3$', '$a_1 = 2,\\ d = 3$'],
      correctAnswer: 2,
      explanation: '$a_1 + 2d = 11$ és $a_1 + 6d = 23$. Kivonva az elsőt a másodikból: $4d = 12 \\Rightarrow d = 3$, ahonnan $a_1 = 11 - 6 = 5$.',
      questionTypeBadge: 'Sorozat alkalmazása',
    },
  ],
  hard: [
    {
      id: 'erz-k-h-1',
      question: 'Mi a $\\begin{cases} \\dfrac{x}{2} + \\dfrac{y}{3} = 4 \\\\[6pt] \\dfrac{x}{2} - \\dfrac{y}{3} = 2 \\end{cases}$ egyenletrendszer megoldása?',
      options: ['$(6; 3)$', '$(3; 6)$', '$(4; 6)$', '$(8; 0)$'],
      correctAnswer: 0,
      explanation: 'Összeadva a két egyenletet: $x = 6$. Kivonva a másodikat az elsőből: $\\dfrac{2y}{3} = 2 \\Rightarrow y = 3$. Ellenőrzés: $3 + 1 = 4$, $3 - 1 = 2$.',
      questionTypeBadge: 'Törtes rendszer',
    },
    {
      id: 'erz-k-h-2',
      question: 'Egy kétjegyű szám számjegyeinek összege $9$. Ha a számjegyeket felcseréljük, az eredetinél $45$-tel kisebb számot kapunk. Melyik az eredeti szám?',
      options: ['$27$', '$63$', '$81$', '$72$'],
      correctAnswer: 3,
      explanation: '$x + y = 9$ és $(10x + y) - (10y + x) = 45 \\Rightarrow 9(x - y) = 45 \\Rightarrow x - y = 5$. Összeadva: $2x = 14 \\Rightarrow x = 7, y = 2$, tehát $72$ ($72 - 27 = 45$).',
      questionTypeBadge: 'Számjegyes feladat',
    },
    {
      id: 'erz-k-h-3',
      question: 'Mi a $\\begin{cases} \\dfrac{1}{x} + \\dfrac{1}{y} = 7 \\\\[6pt] \\dfrac{1}{x} - \\dfrac{1}{y} = 3 \\end{cases}$ egyenletrendszer megoldása ($x, y \\ne 0$)?',
      options: [
        '$(5; 2)$',
        '$\\left(\\dfrac{1}{5};\\ \\dfrac{1}{2}\\right)$',
        '$\\left(\\dfrac{1}{2};\\ \\dfrac{1}{5}\\right)$',
        '$(2; 5)$',
      ],
      correctAnswer: 1,
      explanation: 'Legyen $u = \\frac{1}{x}, v = \\frac{1}{y}$. Ekkor $u + v = 7$ és $u - v = 3 \\Rightarrow u = 5, v = 2$. Visszaalakítva: $x = \\frac{1}{5}$ és $y = \\frac{1}{2}$.',
      questionTypeBadge: 'Reciprokos rendszer',
    },
    {
      id: 'erz-k-h-4',
      question: 'Egy hajó folyásirányban $60\\text{ km}$-t $3$ óra alatt, árral szemben pedig ugyanezt a $60\\text{ km}$-t $5$ óra alatt tesz meg. Mekkora a folyó sebessége?',
      options: ['$16\\text{ km/h}$', '$6\\text{ km/h}$', '$4\\text{ km/h}$', '$8\\text{ km/h}$'],
      correctAnswer: 2,
      explanation: '$v + c = \\frac{60}{3} = 20$ és $v - c = \\frac{60}{5} = 12$. Kivonva a másodikat az elsőből: $2c = 8 \\Rightarrow c = 4\\text{ km/h}$ (a hajóé $16\\text{ km/h}$).',
      questionTypeBadge: 'Mozgásos feladat',
    },
    {
      id: 'erz-k-h-5',
      question: 'Ha $(x; y)$ megoldása a $\\begin{cases} 3x - 5y = -1 \\\\ 4x + 3y = 18 \\end{cases}$ egyenletrendszernek, mennyi $x + y$ értéke?',
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 1,
      explanation: 'Az elsőt $3$-mal ($9x - 15y = -3$), a másodikat $5$-tel ($20x + 15y = 90$) szorozva és összeadva: $29x = 87 \\Rightarrow x = 3$. Visszaírva: $9 - 5y = -1 \\Rightarrow y = 2$. Így $x + y = 5$.',
      questionTypeBadge: 'Egyenlő együtthatók',
    },
    {
      id: 'erz-k-h-6',
      question: '$10\\%$-os és $30\\%$-os sóoldatból összesen $20\\text{ kg}$ $15\\%$-os sóoldatot készítünk. Hány kilogramm kell a $30\\%$-os oldatból?',
      options: ['$5\\text{ kg}$', '$10\\text{ kg}$', '$15\\text{ kg}$', '$4\\text{ kg}$'],
      correctAnswer: 0,
      explanation: '$x + y = 20$ és $0{,}1x + 0{,}3y = 0{,}15 \\cdot 20 = 3$ ($/\\cdot 10$: $x + 3y = 30$). Kivonva az elsőt: $2y = 10 \\Rightarrow y = 5\\text{ kg}$ ($x = 15\\text{ kg}$).',
      questionTypeBadge: 'Keverési feladat',
    },
    {
      id: 'erz-k-h-7',
      question: 'Melyik síknegyedben van az $y = -2x + 7$ és a $3x - y = 8$ egyenesek metszéspontja?',
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 0,
      explanation: 'Behelyettesítve: $3x - (-2x + 7) = 8 \\Rightarrow 5x = 15 \\Rightarrow x = 3$, ahonnan $y = -6 + 7 = 1$. Mivel $x > 0$ és $y > 0$, a $(3; 1)$ pont az I. síknegyedben van.',
      questionTypeBadge: 'Koordináta-sík',
    },
    {
      id: 'erz-k-h-8',
      question: 'Ma az apa $3$-szor annyi idős, mint a fia. $12$ év múlva már csak $2$-szer annyi idős lesz nála. Hány éves ma az apa?',
      options: ['$24$', '$30$', '$42$', '$36$'],
      correctAnswer: 3,
      explanation: '$a = 3f$ és $a + 12 = 2(f + 12) \\Rightarrow 3f + 12 = 2f + 24 \\Rightarrow f = 12$, tehát $a = 3 \\cdot 12 = 36$ éves. ($12$ év múlva $48 = 2 \\cdot 24$.)',
      questionTypeBadge: 'Életkor feladat',
    },
    {
      id: 'erz-k-h-9',
      question: 'Mi a $\\begin{cases} \\dfrac{2}{x} + \\dfrac{3}{y} = 2 \\\\[6pt] \\dfrac{6}{x} - \\dfrac{3}{y} = 2 \\end{cases}$ egyenletrendszer megoldása ($x, y \\ne 0$)?',
      options: ['$(3; 2)$', '$\\left(\\dfrac{1}{2};\\ \\dfrac{1}{3}\\right)$', '$(2; 3)$', '$(4; 3)$'],
      correctAnswer: 2,
      explanation: 'Összeadva: $\\dfrac{8}{x} = 4 \\Rightarrow x = 2$. Visszaírva az elsőbe: $1 + \\dfrac{3}{y} = 2 \\Rightarrow \\dfrac{3}{y} = 1 \\Rightarrow y = 3$. Ellenőrzés: $\\frac{6}{2} - \\frac{3}{3} = 2$.',
      questionTypeBadge: 'Reciprokos rendszer',
    },
    {
      id: 'erz-k-h-10',
      question: 'Melyik $m$ valós számra nincs megoldása a $\\begin{cases} mx + 3y = 7 \\\\ 2x - 6y = 5 \\end{cases}$ egyenletrendszernek?',
      options: ['$m = 1$', '$m = -1$', '$m = 6$', '$m = -4$'],
      correctAnswer: 1,
      explanation: 'A két egyenes akkor párhuzamos, ha az $x$- és $y$-együtthatók aránya egyenlő: $\\dfrac{m}{2} = \\dfrac{3}{-6} = -\\dfrac{1}{2} \\Rightarrow m = -1$. Ekkor $-x + 3y = 7 \\iff 2x - 6y = -14 \\ne 5$, tehát $0$ megoldás.',
      questionTypeBadge: 'Párhuzamosság',
    },
  ],
  cheatSheets: [
    {
      title: 'Két alapmódszer',
      items: [
        '**Behelyettesítés:** ha van $1$ vagy $-1$ együttható, fejezd ki és írd be a **másik** egyenletbe.',
        '**Egyenlő együtthatók:** szorozz ellentett együtthatókra (a jobb oldalt is!), majd **add össze** a két egyenletet.',
        'A megoldás **mindig rendezett számpár**: $(x; y)$, és ellenőrizz **mindkét** eredeti egyenletben!',
      ],
    },
    {
      title: 'Grafikus jelentés és megoldásszám',
      items: [
        '**Metsző egyenesek** ($m_1 \\ne m_2$): pontosan **$1$ megoldás**.',
        '**Párhuzamos egyenesek** (ellentmondás, pl. $0 = 5$): **$0$ megoldás**.',
        '**Egybeeső egyenesek** (azonosság, $0 = 0$): **végtelen sok megoldás**.',
      ],
    },
    {
      title: 'Szöveges és törtes rendszerek',
      items: [
        '**Kétjegyű szám:** értéke $10x + y$, felcserélt számjegyekkel $10y + x$.',
        '**Folyón hajózás:** lefelé $v + c$, felfelé $v - c$.',
        '**Reciprokos rendszer:** vezess be $u = \\frac{1}{x}, v = \\frac{1}{y}$ új ismeretleneket ($x, y \\ne 0$).',
        'Szöveges feladatnál a végén a **szövegbe is ellenőrizz vissza**!',
      ],
    },
  ],
};
