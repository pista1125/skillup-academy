import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BinomialAreaFigure,
  LikeTermsFigure,
  PhysicsFormulasFigure,
  PolynomialEqualityFigure,
  SubstitutionNegativeFigure,
  TrapezoidFormulaFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const betukifejezesekExamples: GradLessonBlock[] = [
  // ═══════════════════════════════════════════════════════════
  // 11 KIDOLGOZOTT PÉLDA
  // ═══════════════════════════════════════════════════════════
  {
    type: 'example',
    title: 'Polinom rendezése, fokszám és főegyüttható',
    difficulty: 1,
    basedOn: 'Egytagok, polinomok és fokszám',
    problem:
      'Rendezd $x$ csökkenő hatványai szerint a $P(x) = 4x^3 - 2x + 7 - 4x^3 + 5x^2 - 3x - 1$ polinomot, majd add meg a fokszámát, a főegyütthatóját és a konstans tagját!',
    steps: [
      {
        text: 'Csoportosítsuk az egynemű tagokat: $(4x^3 - 4x^3) + 5x^2 + (-2x - 3x) + (7 - 1)$.',
      },
      {
        text: 'Az $x^3$-ös tagok kiejtik egymást ($4 - 4 = 0$), így a rendezett alak: $P(x) = 5x^2 - 5x + 6$.',
      },
      {
        text: 'A legnagyobb nem nulla együtthatójú hatvány az $x^2$, tehát a fokszám $2$, a főegyüttható $5$, a konstans tag pedig $6$.',
      },
    ],
    answer: '$P(x) = 5x^2 - 5x + 6$; fokszám: $2$, főegyüttható: $5$, konstans tag: $6$.',
  },
  {
    type: 'example',
    title: 'Kétváltozós egynemű kifejezések összevonása',
    difficulty: 1,
    basedOn: 'Egynemű kifejezések összevonása',
    problem: 'Vond össze az egynemű tagokat: $5a^2b - 3ab^2 + 2a^2b - 7ba^2 + 4ab^2 - 6$.',
    figure: <LikeTermsFigure />,
    steps: [
      {
        text: 'Vegyük észre, hogy a szorzás felcserélhetősége miatt $-7ba^2 = -7a^2b$, tehát egynemű az $5a^2b$ és $2a^2b$ tagokkal.',
      },
      {
        text: 'Az $a^2b$-s tagok összevonása: $(5 + 2 - 7)a^2b = 0 \\cdot a^2b = 0$.',
      },
      {
        text: 'Az $ab^2$-es tagok összevonása: $(-3 + 4)ab^2 = 1 \\cdot ab^2 = ab^2$. A $-6$ konstans tag egyedül marad.',
      },
    ],
    answer: '$ab^2 - 6$',
  },
  {
    type: 'example',
    title: 'Egymásba ágyazott zárójelek felbontása',
    difficulty: 2,
    basedOn: 'Zárójelfelbontás és előjel-szabályok',
    problem: 'Bontsd fel a zárójeleket és egyszerűsíts: $4x - [2x - 3(x - 5) + 1] - (x - 8)$.',
    steps: [
      {
        text: 'Belülről kifelé haladunk: először a $-3(x - 5)$ tagot bontjuk fel a szögletes zárójelen belül: $-3(x - 5) = -3x + 15$.',
      },
      {
        text: 'Összevonjuk a szögletes zárójel belsejét: $2x - 3x + 15 + 1 = -x + 16$.',
      },
      {
        text: 'Most felbontjuk a szögletes és a hátsó kerek zárójelet (mindkettő előtt mínusz áll, így minden belső előjel megfordul): $4x - (-x + 16) - (x - 8) = 4x + x - 16 - x + 8$.',
      },
      {
        text: 'Összevonás: $(4 + 1 - 1)x + (-16 + 8) = 4x - 8$.',
      },
    ],
    answer: '$4x - 8$',
  },
  {
    type: 'example',
    title: 'Kéttagok szorzata és különbsége',
    difficulty: 2,
    basedOn: 'Egytag szorzása polinommal, polinomok szorzása',
    problem: 'Végezd el a kijelölt műveleteket és vond össze az egynemű tagokat: $(2x - 3)(3x + 5) - (x - 4)(x + 2)$.',
    figure: <BinomialAreaFigure />,
    steps: [
      {
        text: 'Az első szorzat kifejtése: $(2x - 3)(3x + 5) = 6x^2 + 10x - 9x - 15 = 6x^2 + x - 15$.',
      },
      {
        text: 'A második szorzat kifejtése **zárójelen belül**, mert mínusz jel áll előtte: $(x - 4)(x + 2) = x^2 + 2x - 4x - 8 = x^2 - 2x - 8$.',
      },
      {
        text: 'Felbontjuk a mínuszos zárójelet: $(6x^2 + x - 15) - (x^2 - 2x - 8) = 6x^2 + x - 15 - x^2 + 2x + 8$.',
      },
      {
        text: 'Összevonás: $(6 - 1)x^2 + (1 + 2)x + (-15 + 8) = 5x^2 + 3x - 7$.',
      },
    ],
    answer: '$5x^2 + 3x - 7$',
  },
  {
    type: 'example',
    title: 'Helyettesítési érték előzetes egyszerűsítéssel',
    difficulty: 1,
    basedOn: 'Helyettesítési érték kiszámítása',
    problem: 'Számítsd ki a $K(x) = (x - 2)(x + 5) - x(x + 1) + 4$ kifejezés helyettesítési értékét az $x = -3$ helyen!',
    figure: <SubstitutionNegativeFigure />,
    steps: [
      {
        text: 'Előbb egyszerűsítjük a kifejezést: $(x^2 + 3x - 10) - (x^2 + x) + 4 = x^2 + 3x - 10 - x^2 - x + 4$.',
      },
      {
        text: 'Az $x^2$-es tagok kiesnek, marad: $K(x) = 2x - 6$.',
      },
      {
        text: 'Behelyettesítjük $x = -3$-at zárójelben: $K(-3) = 2 \\cdot (-3) - 6 = -6 - 6 = -12$.',
      },
    ],
    answer: '$-12$',
  },
  {
    type: 'example',
    title: 'Trapéz területképletének átrendezése',
    difficulty: 2,
    basedOn: 'Képletek átrendezése adott változóra',
    problem:
      'Fejezd ki a trapéz $T = \\frac{a + c}{2} \\cdot m$ területképletéből az $a$ alapot, majd számítsd ki $a$-t, ha $T = 42\\text{ cm}^2$, $c = 5\\text{ cm}$ és $m = 6\\text{ cm}$!',
    figure: <TrapezoidFormulaFigure />,
    steps: [
      {
        text: 'Szorozzuk meg mindkét oldalt $2$-vel a tört eltüntetéséhez: $2T = (a + c)m$.',
      },
      {
        text: 'Osszuk el mindkét oldalt $m$-mel ($m > 0$): $\\frac{2T}{m} = a + c$.',
      },
      {
        text: 'Vonjunk ki mindkét oldalból $c$-t: $a = \\frac{2T}{m} - c$.',
      },
      {
        text: 'Behelyettesítés: $a = \\frac{2 \\cdot 42}{6} - 5 = 14 - 5 = 9\\text{ cm}$.',
      },
    ],
    answer: '$a = \\frac{2T}{m} - c$, a megadott adatokkal $a = 9\\text{ cm}$.',
  },
  {
    type: 'example',
    title: 'Gyorsuló mozgás út–idő képletének átrendezése',
    difficulty: 2,
    basedOn: 'Fizikai és geometriai képletek átrendezése',
    problem:
      'Az egyenletesen gyorsuló mozgás során megtett út képlete $s = v_0 t + \\frac{1}{2}at^2$. Fejezd ki a képletből az $a$ gyorsulást, majd számítsd ki, ha $s = 50\\text{ m}$, $v_0 = 4\\text{ m/s}$ és $t = 5\\text{ s}$!',
    figure: <PhysicsFormulasFigure />,
    steps: [
      {
        text: 'Vonjuk ki mindkét oldalból a $v_0 t$ tagot: $s - v_0 t = \\frac{1}{2}at^2$.',
      },
      {
        text: 'Szorozzunk meg mindkét oldalt $2$-vel: $2(s - v_0 t) = at^2$.',
      },
      {
        text: 'Osszunk el $t^2$-tel ($t > 0$): $a = \\frac{2(s - v_0 t)}{t^2}$.',
      },
      {
        text: 'Behelyettesítés: $a = \\frac{2(50 - 4 \\cdot 5)}{5^2} = \\frac{2 \\cdot 30}{25} = \\frac{60}{25} = 2{,}4\\text{ m/s}^2$.',
      },
    ],
    answer: '$a = \\frac{2(s - v_0 t)}{t^2}$, a megadott adatokkal $a = 2{,}4\\text{ m/s}^2$.',
  },
  {
    type: 'example',
    title: 'Téglatest felszínképletéből egy él kifejezése',
    difficulty: 2,
    basedOn: 'Kiemelés a képletátrendezésben',
    problem: 'Fejezd ki a téglatest $A = 2ab + 2ac + 2bc$ felszínképletéből a $c$ élet ($a, b, c > 0$)!',
    steps: [
      {
        text: 'A $c$-t nem tartalmazó $2ab$ tagot átvisszük a bal oldalra: $A - 2ab = 2ac + 2bc$.',
      },
      {
        text: 'A jobb oldalon mindkét tagban szerepel $c$ (sőt $2c$ is), ezért kiemeljük $c$-t: $A - 2ab = c(2a + 2b) = 2c(a + b)$.',
      },
      {
        text: 'Elosztunk $2(a + b)$-vel (mivel $a, b > 0$, biztosan nem $0$): $c = \\frac{A - 2ab}{2(a + b)}$.',
      },
    ],
    answer: '$c = \\frac{A - 2ab}{2(a + b)}$',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Ismeretlen együtthatók meghatározása polinom-azonosságból',
    difficulty: 2,
    basedOn: 'Polinomok fokszáma és együtthatók összehasonlítása',
    problem:
      'Határozd meg az $a, b, c$ valós számokat úgy, hogy a $(ax + b)(2x - 3) + c = 6x^2 - 5x - 1$ egyenlőség minden valós $x$-re teljesüljön!',
    figure: <PolynomialEqualityFigure />,
    steps: [
      {
        text: 'Fejtsük ki a bal oldalt és rendezzük $x$ hatványai szerint: $(ax + b)(2x - 3) + c = 2ax^2 - 3ax + 2bx - 3b + c = 2ax^2 + (2b - 3a)x + (c - 3b)$.',
      },
      {
        text: 'Két polinom pontosan akkor egyenlő minden $x$-re, ha azonos fokú együtthatóik megegyeznek:\n- $x^2$ együtthatója: $2a = 6 \\implies a = 3$.\n- $x$ együtthatója: $2b - 3a = -5 \\implies 2b - 9 = -5 \\implies 2b = 4 \\implies b = 2$.\n- konstans tag: $c - 3b = -1 \\implies c - 6 = -1 \\implies c = 5$.',
      },
      {
        text: 'Ellenőrzés: $(3x + 2)(2x - 3) + 5 = 6x^2 - 9x + 4x - 6 + 5 = 6x^2 - 5x - 1$.',
      },
    ],
    answer: '$a = 3,\\ b = 2,\\ c = 5$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres kifejezés függetlensége a változótól',
    difficulty: 3,
    basedOn: 'Összetett, többszörös zárójeles és paraméteres kifejezések',
    problem:
      'Rendezd $x$ csökkenő hatványai szerint a $K(x) = (x - 2p)(x + 3) - (x - p)(x + 1) + 4p$ kifejezést, majd határozd meg, melyik $p$ valós számra lesz $K(x)$ értéke független $x$-től!',
    steps: [
      {
        text: 'Fejtsük ki a két szorzatot: $(x - 2p)(x + 3) = x^2 + (3 - 2p)x - 6p$, valamint $(x - p)(x + 1) = x^2 + (1 - p)x - p$.',
      },
      {
        text: 'Végezzük el a kivonást (zárójel megtartásával): $K(x) = x^2 + (3 - 2p)x - 6p - x^2 - (1 - p)x + p + 4p$.',
      },
      {
        text: 'Az $x^2$-es tagok kiesnek; vonjuk össze az $x$-es és a konstans tagokat: $K(x) = (3 - 2p - 1 + p)x + (-6p + p + 4p) = (2 - p)x - p$.',
      },
      {
        text: 'A kifejezés pontosan akkor független $x$-től, ha $x$ együtthatója $0$: $2 - p = 0 \\implies p = 2$. Ekkor $K(x) = -2$ minden valós $x$-re.',
      },
    ],
    answer: '$K(x) = (2 - p)x - p$; $x$-től független, ha $p = 2$ (ekkor értéke $-2$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Számlálóban és nevezőben is szereplő változó kifejezése',
    difficulty: 3,
    basedOn: 'Több helyen szereplő változó kifejezése',
    problem: 'Fejezd ki $x$-et az $y = \\frac{3x - 2}{2x + 5}$ képletből ($x \\neq -\\frac{5}{2}$), és add meg, milyen $y$ értékre nincs értelmezve az eredmény!',
    steps: [
      {
        text: 'Szorozzuk meg mindkét oldalt a nevezővel ($2x + 5 \\neq 0$): $y(2x + 5) = 3x - 2$.',
      },
      {
        text: 'Bontsuk fel a zárójelet: $2xy + 5y = 3x - 2$.',
      },
      {
        text: 'Gyűjtsük az $x$-et tartalmazó tagokat a bal oldalra, a többit a jobbra: $2xy - 3x = -5y - 2$.',
      },
      {
        text: 'Emeljük ki $x$-et: $x(2y - 3) = -5y - 2$, innen $x = \\frac{-5y - 2}{2y - 3} = \\frac{5y + 2}{3 - 2y}$. A nevező nem lehet $0$, tehát $y \\neq \\frac{3}{2}$.',
      },
    ],
    answer: '$x = \\frac{5y + 2}{3 - 2y}$ ($y \\neq \\frac{3}{2}$).',
  },

  // ═══════════════════════════════════════════════════════════
  // 5 TIPIKUS HIBA
  // ═══════════════════════════════════════════════════════════
  {
    type: 'mistake',
    title: 'Zárójel előtti mínusz csak az első tagra hat',
    wrong: '$5x - (2x - 7) = 5x - 2x - 7 = 3x - 7$',
    why: 'A zárójel előtti mínusz jel az **egész zárójel** $-1$-szeresét jelenti, nem csak az első tagét. A $-7$ tag előjele is meg kell hogy forduljon!',
    right: '$5x - (2x - 7) = 5x - 2x + 7 = 3x + 7$',
  },
  {
    type: 'mistake',
    title: 'Nem egynemű tagok összevonása',
    wrong: '$2x + 3x^2 = 5x^3$',
    why: 'Összeadáskor **soha** nem adjuk össze a kitevőket (az csak szorzáskor történik: $2x \\cdot 3x^2 = 6x^3$). Mivel $x$ és $x^2$ nem egyneműek, a $2x + 3x^2$ kifejezés már nem vonható össze tovább.',
    right: '$2x + 3x^2$ marad $3x^2 + 2x$ (nem vonható össze tovább).',
  },
  {
    type: 'mistake',
    title: 'Negatív szám behelyettesítése zárójel nélkül',
    wrong: 'Ha $x = -3$, akkor $-x^2 = (-(-3))^2 = 9$ és $x^2 = -3^2 = -9$.',
    why: 'Pont fordítva! A hatványozás magasabb rendű művelet, mint az előjelképzés: $-x^2$ azt jelenti, hogy $-(x^2)$, míg $x^2$ azt jelenti, hogy a teljes $x$ számot (a mínusszal együtt) emeljük négyzetre.',
    right: 'Ha $x = -3$, akkor $x^2 = (-3)^2 = 9$, és $-x^2 = -((-3)^2) = -9$.',
  },
  {
    type: 'mistake',
    title: 'Reciprokösszegnél tagonkénti reciprok',
    wrong: '$\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies R = R_1 + R_2$',
    why: 'Egy összeg reciproka **nem** egyenlő a reciprokok összegével (pl. $\\frac{1}{2} + \\frac{1}{2} = 1$, de $2 + 2 = 4 \\neq 1$). Előbb mindig közös nevezőre kell hozni!',
    right: '$\\frac{1}{R} = \\frac{R_2 + R_1}{R_1 R_2} \\implies R = \\frac{R_1 R_2}{R_1 + R_2}$.',
  },
  {
    type: 'mistake',
    title: 'A keresett változó a képlet mindkét oldalán marad',
    wrong: 'Fejezd ki $x$-et az $ax + b = cx + d$ egyenletből: $ax = cx + d - b \\implies x = \\frac{cx + d - b}{a}$.',
    why: 'Ez nem megoldás, mert a keresett $x$ változó a jobb oldalon is megmaradt! Mindig az összes $x$-es tagot egy oldalra kell vinni és kiemelni $x$-et.',
    right: '$ax - cx = d - b \\implies x(a - c) = d - b \\implies x = \\frac{d - b}{a - c}$ ($a \\neq c$).',
  },

  // ═══════════════════════════════════════════════════════════
  // 4 ÉRETTSÉGI FELADAT (2 KÖZÉP + 2 EMELT)
  // ═══════════════════════════════════════════════════════════
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész: Zárójelfelbontás és helyettesítési érték',
    points: 4,
    problem:
      'Egyszerűsítsd az $A(x) = (2x - 1)(x + 3) - 2(x^2 - 4x + 5)$ kifejezést, majd számítsd ki a helyettesítési értékét az $x = -\\frac{1}{2}$ helyen!',
    steps: [
      {
        text: 'Fejtsük ki a két zárójeles szorzatot: $(2x - 1)(x + 3) = 2x^2 + 6x - x - 3 = 2x^2 + 5x - 3$, és $-2(x^2 - 4x + 5) = -2x^2 + 8x - 10$.',
      },
      {
        text: 'Vonjuk össze az egynemű tagokat: $A(x) = (2 - 2)x^2 + (5 + 8)x + (-3 - 10) = 13x - 13$.',
      },
      {
        text: 'Helyettesítsük be $x = -\\frac{1}{2}$-et: $A\\left(-\\frac{1}{2}\\right) = 13 \\cdot \\left(-\\frac{1}{2}\\right) - 13 = -\\frac{13}{2} - \\frac{26}{2} = -\\frac{39}{2} = -19{,}5$.',
      },
    ],
    answer: '$A(x) = 13x - 13$; helyettesítési érték: $-19{,}5$ (vagy $-\\frac{39}{2}$).',
    scoring: [
      'A $(2x - 1)(x + 3)$ szorzat helyes kifejtése: **1 pont**.',
      'A $-2(x^2 - 4x + 5)$ zárójel helyes felbontása előjelekkel együtt: **1 pont**.',
      'Az egyszerűsített alak ($13x - 13$) megadása: **1 pont**.',
      'A helyettesítési érték ($-19{,}5$) pontos kiszámítása: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész: Trapéz alakú telek területe és képletátrendezés',
    points: 12,
    problem:
      'Egy trapéz alakú telek rövidebb alapja $c = x$ méter, hosszabb alapja $a = 2x + 4$ méter, magassága pedig $m = x - 1$ méter ($x > 1$).\n\n**a)** Írd fel a telek $T(x)$ területét $x$ függvényében, rendezett polinom alakban!\n**b)** Számítsd ki a telek területét, ha $x = 6\\text{ m}$!\n**c)** Rendezd át a trapéz $T = \\frac{a + c}{2} \\cdot m$ területképletét $m$-re, majd számítsd ki, mekkora magasságú telek területe lenne $88\\text{ m}^2$ változatlan alapok ($a = 16\\text{ m}$, $c = 6\\text{ m}$) mellett!',
    steps: [
      {
        text: '**a)** Helyettesítsük be a méreteket a területképletbe: $T(x) = \\frac{(2x + 4) + x}{2} \\cdot (x - 1) = \\frac{3x + 4}{2}(x - 1)$.',
      },
      {
        text: 'Fejtsük ki a számlálót: $(3x + 4)(x - 1) = 3x^2 - 3x + 4x - 4 = 3x^2 + x - 4$. Így $T(x) = \\frac{3x^2 + x - 4}{2} = 1{,}5x^2 + 0{,}5x - 2$.',
      },
      {
        text: '**b)** Behelyettesítés $x = 6$ esetén: $T(6) = 1{,}5 \\cdot 6^2 + 0{,}5 \\cdot 6 - 2 = 54 + 3 - 2 = 55\\text{ m}^2$. (Ellenőrzés: $a = 16, c = 6, m = 5 \\implies \\frac{16 + 6}{2} \\cdot 5 = 55$.)',
      },
      {
        text: '**c)** Képletátrendezés: $T = \\frac{a + c}{2} \\cdot m \\implies 2T = (a + c)m \\implies m = \\frac{2T}{a + c}$ ($a + c > 0$).',
      },
      {
        text: 'Behelyettesítés $T = 88$, $a = 16$, $c = 6$ adatokkal: $m = \\frac{2 \\cdot 88}{16 + 6} = \\frac{176}{22} = 8\\text{ m}$.',
      },
    ],
    answer: '**a)** $T(x) = 1{,}5x^2 + 0{,}5x - 2$; **b)** $55\\text{ m}^2$; **c)** $m = \\frac{2T}{a + c}$, a keresett magasság $8\\text{ m}$.',
    scoring: [
      '**a)** A területképlet felírása $x$-szel: **1 pont**; a számláló kifejtése és összevonása: **2 pont**; rendezett polinom alak: **1 pont**.',
      '**b)** Helyes behelyettesítés ($x = 6$): **1 pont**; a $55\\text{ m}^2$ terület kiszámítása mértékegységgel: **2 pont**.',
      '**c)** Szorzás $2$-vel ($2T = (a + c)m$): **1 pont**; $m = \\frac{2T}{a + c}$ kifejezése: **2 pont**; a $8\\text{ m}$ érték kiszámítása: **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint: Paraméteres polinom-azonosság és nullapolinom-vizsgálat',
    points: 14,
    problem:
      'Adott a $P(x) = (x^2 + ax + 2)(2x - b) - 2x^3$ polinom, ahol $a, b \\in \\mathbb{R}$ paraméterek.\n\n**a)** Fejtsd ki és rendezd $P(x)$-et $x$ csökkenő hatványai szerint!\n**b)** Határozd meg $a$ és $b$ értékét úgy, hogy $P(x) = 3x^2 - 5x - 6$ minden valós $x$-re teljesüljön!\n**c)** Létezik-e olyan $(a; b)$ valós számpár, amelyre $P(x) = 0$ minden valós $x$-re teljesül? Válaszodat indokold!',
    steps: [
      {
        text: '**a)** Fejtsük ki a szorzatot: $(x^2 + ax + 2)(2x - b) = 2x^3 - bx^2 + 2ax^2 - abx + 4x - 2b$.',
      },
      {
        text: 'Vonjuk ki a $2x^3$ tagot és rendezzük $x$ hatványai szerint: $P(x) = (2a - b)x^2 + (4 - ab)x - 2b$.',
      },
      {
        text: '**b)** Az együtthatók összehasonlításával:\n- konstans tag: $-2b = -6 \\implies b = 3$;\n- $x^2$ együtthatója: $2a - b = 3 \\implies 2a - 3 = 3 \\implies a = 3$;\n- ellenőrzés az $x$ együtthatójára: $4 - ab = 4 - 3 \\cdot 3 = -5$, ami pontosan megegyezik a jobb oldallal!',
      },
      {
        text: '**c)** Ha $P(x) = 0$ minden $x$-re teljesülne, akkor mindhárom együtthatónak $0$-nak kellene lennie:\n- $-2b = 0 \\implies b = 0$;\n- $2a - b = 0 \\implies 2a = 0 \\implies a = 0$;\n- ekkor viszont az $x$-es együttható $4 - ab = 4 - 0 = 4 \\neq 0$, ami ellentmondás! Tehát ilyen számpár nem létezik.',
      },
    ],
    answer: '**a)** $P(x) = (2a - b)x^2 + (4 - ab)x - 2b$; **b)** $a = 3,\\ b = 3$; **c)** Nem létezik.',
    scoring: [
      '**a)** A $(x^2 + ax + 2)(2x - b)$ szorzat helyes kifejtése (mind a 6 tag): **3 pont**; $2x^3$ kiejtése és rendezés $x$ hatványai szerint: **2 pont**.',
      '**b)** Az együtthatók egyenlőségéből adódó rendszer felírása: **2 pont**; $b = 3$ és $a = 3$ kiszámítása: **2 pont**; a harmadik egyenlet ($4 - ab = -5$) ellenőrzése: **1 pont**.',
      '**c)** Mindhárom együttható $0$-val való egyenlővé tétele: **2 pont**; az ellentmondás ($4 = 0$) levezetése és a válasz kimondása: **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint: Párhuzamos ellenállások és törtes képletátrendezés',
    points: 16,
    problem:
      'Két párhuzamosan kapcsolt ellenállás ($R_1, R_2 > 0$) eredő ellenállását a $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$ összefüggés adja meg.\n\n**a)** Fejezd ki $R_1$-et $R$ és $R_2$ segítségével! Milyen feltételnek kell teljesülnie $R$ és $R_2$ között, hogy $R_1 > 0$ legyen?\n**b)** Tudjuk, hogy $R_2 = R_1 + 6\\ \\Omega$ és az eredő ellenállás $R = 4\\ \\Omega$. Határozd meg $R_1$ és $R_2$ értékét!\n**c)** A kapott $R_1$ értékkel fejezd ki $x$-et az $y = \\frac{R_1 x + 4}{x - 2}$ egyenletből ($x \\neq 2$), és add meg, melyik $y$ értékre nincs értelmezve az új képlet!',
    steps: [
      {
        text: '**a)** Rendezzük $\\frac{1}{R_1}$-re: $\\frac{1}{R_1} = \\frac{1}{R} - \\frac{1}{R_2} = \\frac{R_2 - R}{R \\cdot R_2}$. Reciprokot véve: $R_1 = \\frac{R \\cdot R_2}{R_2 - R}$.',
      },
      {
        text: 'Mivel $R > 0$ és $R_2 > 0$, a számláló pozitív; tehát $R_1 > 0$ pontosan akkor teljesül, ha a nevező pozitív: $R_2 - R > 0 \\iff R_2 > R$.',
      },
      {
        text: '**b)** Helyettesítsük be $R = 4$ és $R_2 = R_1 + 6$ adatokat az $R = \\frac{R_1 R_2}{R_1 + R_2}$ alakba: $4 = \\frac{R_1(R_1 + 6)}{2R_1 + 6}$.',
      },
      {
        text: 'Szorzás $2R_1 + 6$-tal: $8R_1 + 24 = R_1^2 + 6R_1 \\implies R_1^2 - 2R_1 - 24 = 0 \\implies (R_1 - 6)(R_1 + 4) = 0$. Mivel $R_1 > 0$, ezért $R_1 = 6\\ \\Omega$, és $R_2 = 12\\ \\Omega$.',
      },
      {
        text: '**c)** Az $R_1 = 6$ behelyettesítésével: $y = \\frac{6x + 4}{x - 2} \\implies y(x - 2) = 6x + 4 \\implies xy - 2y = 6x + 4 \\implies x(y - 6) = 2y + 4 \\implies x = \\frac{2y + 4}{y - 6}$. Kikötés: $y \\neq 6$.',
      },
    ],
    answer: '**a)** $R_1 = \\frac{R R_2}{R_2 - R}$, feltétel: $R_2 > R$; **b)** $R_1 = 6\\ \\Omega,\\ R_2 = 12\\ \\Omega$; **c)** $x = \\frac{2y + 4}{y - 6}$ ($y \\neq 6$).',
    scoring: [
      '**a)** Közös nevezőre hozás ($\\frac{1}{R_1} = \\frac{R_2 - R}{R R_2}$): **2 pont**; reciprok vételével $R_1 = \\frac{R R_2}{R_2 - R}$: **2 pont**; a $R_2 > R$ feltétel indoklása: **2 pont**.',
      '**b)** Az egyenlet felírása $R_1$-re: **2 pont**; rendezés másodfokú egyenletre ($R_1^2 - 2R_1 - 24 = 0$): **2 pont**; pozitív gyök kiválasztása és $R_1 = 6\\ \\Omega, R_2 = 12\\ \\Omega$ megadása: **2 pont**.',
      '**c)** Szorzás $(x - 2)$-vel és zárójelfelbontás: **1 pont**; $x$ kiemelése és kifejezése ($x = \\frac{2y + 4}{y - 6}$): **2 pont**; a $y \\neq 6$ kikötés megadása: **1 pont**.',
    ],
  },
];
