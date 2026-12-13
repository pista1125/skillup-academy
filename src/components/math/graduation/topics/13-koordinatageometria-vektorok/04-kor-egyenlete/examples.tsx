import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ChordDistanceFigure,
  CircleLinePositionsFigure,
  DiameterCircleFigure,
  ExternalTangentsFigure,
  TangentNormalFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.4 A kör egyenlete, kör és egyenes – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const korEgyenleteExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák (közép + emelt) ────────────────────────
  {
    type: 'example',
    title: 'Kör egyenletének felírása középpontból és sugárból',
    difficulty: 1,
    basedOn: 'A kör középponti egyenlete',
    problem: `Írd fel annak a körnek a középponti és általános egyenletét, amelynek középpontja $O(3; -4)$, sugara pedig $r = 5$! Halad-e át a kör az origón?`,
    steps: [
      {
        text: `Behelyettesítjük $u = 3$, $v = -4$ és $r = 5$ értékeit az $(x - u)^2 + (y - v)^2 = r^2$ középponti egyenletbe:
$$
(x - 3)^2 + (y - (-4))^2 = 5^2 \\quad \\Longrightarrow \\quad (x - 3)^2 + (y + 4)^2 = 25.
$$`,
      },
      {
        text: `Az általános egyenlethez felbontjuk a zárójeleket és nullára rendezzük:
$$
(x^2 - 6x + 9) + (y^2 + 8y + 16) = 25 \\quad \\Longrightarrow \\quad x^2 + y^2 - 6x + 8y = 0.
$$`,
      },
      {
        text: `Az origó $O_0(0; 0)$ behelyettesítésével: $(0 - 3)^2 + (0 + 4)^2 = 9 + 16 = 25 = r^2$, tehát a kör **áthalad az origón** (ezt az általános egyenletben a $C = 0$ konstans tag is azonnal mutatja).`,
      },
    ],
    answer: `Középponti alak: $(x - 3)^2 + (y + 4)^2 = 25$; általános alak: $x^2 + y^2 - 6x + 8y = 0$. A kör áthalad az origón.`,
  },

  {
    type: 'example',
    title: 'Pont helyzetének vizsgálata a körhöz képest',
    difficulty: 1,
    basedOn: 'Pont helyzete a körhöz képest és a körlap',
    problem: `Adott a $k: (x + 2)^2 + (y - 3)^2 = 20$ egyenletű kör. Döntsd el, hogyan helyezkednek el a körhöz képest az $A(0; 7)$, $B(-3; 1)$ és $C(3; 5)$ pontok!`,
    steps: [
      {
        text: `Behelyettesítjük az $A(0; 7)$ pont koordinátáit a bal oldalba:
$$
(0 + 2)^2 + (7 - 3)^2 = 4 + 16 = 20 = r^2.
$$
Tehát $A$ **a körvonalon** helyezkedik el.`,
      },
      {
        text: `A $B(-3; 1)$ pontra:
$$
(-3 + 2)^2 + (1 - 3)^2 = 1 + 4 = 5 < 20.
$$
Tehát $B$ **belső pont** (a kör belsejében van).`,
      },
      {
        text: `A $C(3; 5)$ pontra:
$$
(3 + 2)^2 + (5 - 3)^2 = 25 + 4 = 29 > 20.
$$
Tehát $C$ **külső pont** (a körön kívül van).`,
      },
    ],
    answer: `$A$ a körvonalon van, $B$ belső pont, $C$ külső pont.`,
  },

  {
    type: 'example',
    title: 'Középpont és sugár leolvasása teljes négyzetté alakítással',
    difficulty: 2,
    basedOn: 'A kör általános egyenlete és teljes négyzetté alakítás',
    problem: `Határozd meg a $2x^2 + 2y^2 - 12x + 8y - 24 = 0$ egyenletű kör középpontját és sugarát!`,
    steps: [
      {
        text: `Először elosztjuk az egyenlet mindkét oldalát $2$-vel, hogy $x^2$ és $y^2$ együtthatója $1$ legyen:
$$
x^2 + y^2 - 6x + 4y - 12 = 0.
$$`,
      },
      {
        text: `Csoportosítjuk az $x$-es és $y$-os tagokat, a konstanst átvisszük a jobb oldalra:
$$
(x^2 - 6x) + (y^2 + 4y) = 12.
$$`,
      },
      {
        text: `Teljes négyzetté alakítunk: $-6$ fele $-3$ (négyzete $9$), $4$ fele $2$ (négyzete $4$). Mindkét számot hozzáadjuk **mindkét oldalhoz**:
$$
(x^2 - 6x + 9) + (y^2 + 4y + 4) = 12 + 9 + 4,
$$
$$
(x - 3)^2 + (y + 2)^2 = 25.
$$`,
      },
      {
        text: `Leolvassuk a középpontot és a sugarat: $O(3; -2)$ és $r = \\sqrt{25} = 5$.`,
      },
    ],
    answer: `A kör középpontja $O(3; -2)$, sugara $r = 5$.`,
  },

  {
    type: 'example',
    title: 'Kör egyenlete az átmérő két végpontjából',
    difficulty: 2,
    basedOn: 'Kör egyenletének felírása különböző adatokból',
    problem: `Egy kör egyik átmérőjének két végpontja $A(-3; 2)$ és $B(5; -4)$. Írd fel a kör középponti egyenletét!`,
    figure: <DiameterCircleFigure maxWidth={480} />,
    steps: [
      {
        text: `A kör középpontja az $AB$ átmérő felezőpontja:
$$
u = \\frac{-3 + 5}{2} = 1, \\qquad v = \\frac{2 + (-4)}{2} = -1 \\quad \\Longrightarrow \\quad O(1; -1).
$$`,
      },
      {
        text: `A sugár négyzete az $OA$ távolság négyzete:
$$
r^2 = OA^2 = (1 - (-3))^2 + (-1 - 2)^2 = 4^2 + (-3)^2 = 16 + 9 = 25.
$$
*(Ellenőrzés: $r = 5$, az átmérő $AB = \\sqrt{8^2 + (-6)^2} = 10 = 2r$.)*`,
      },
      {
        text: `A kör középponti egyenlete:
$$
(x - 1)^2 + (y + 1)^2 = 25.
$$`,
      },
    ],
    answer: `$(x - 1)^2 + (y + 1)^2 = 25$.`,
  },

  {
    type: 'example',
    title: 'Tengelyeket érintő kör egyenlete',
    difficulty: 2,
    basedOn: 'Kör egyenletének felírása különböző adatokból',
    problem: `Írd fel annak a körnek az egyenletét, amelynek középpontja a $2x - y = 5$ egyenesen fekszik, a kör érinti az $x$-tengelyt, és középpontjának abszcisszája $u = 4$!`,
    steps: [
      {
        text: `Mivel $O(4; v)$ rajta van a $2x - y = 5$ egyenesen, behelyettesítve:
$$
2 \\cdot 4 - v = 5 \\quad \\Longrightarrow \\quad v = 3.
$$
Tehát a kör középpontja $O(4; 3)$.`,
      },
      {
        text: `Mivel a kör érinti az $x$-tengelyt, a sugara megegyezik a középpont $x$-tengelytől mért távolságával:
$$
r = \\lvert v \\rvert = \\lvert 3 \\rvert = 3 \\quad \\Longrightarrow \\quad r^2 = 9.
$$`,
      },
      {
        text: `A kör egyenlete:
$$
(x - 4)^2 + (y - 3)^2 = 9.
$$`,
      },
    ],
    answer: `$(x - 4)^2 + (y - 3)^2 = 9$.`,
  },

  {
    type: 'example',
    title: 'Kör és egyenes kölcsönös helyzetének vizsgálata',
    difficulty: 2,
    basedOn: 'Kör és egyenes kölcsönös helyzete',
    problem: `Döntsd el a középpont és az egyenes távolságának segítségével, hogyan helyezkedik el a $k: (x - 2)^2 + (y + 1)^2 = 16$ körhöz képest az $e: 3x + 4y - 22 = 0$ egyenes!`,
    figure: <CircleLinePositionsFigure maxWidth={500} />,
    steps: [
      {
        text: `Leolvassuk a kör középpontját és sugarát: $O(2; -1)$ és $r = \\sqrt{16} = 4$.`,
      },
      {
        text: `Kiszámítjuk az $O(2; -1)$ pont távolságát az $e: 3x + 4y - 22 = 0$ egyenestől:
$$
d(O, e) = \\frac{\\lvert 3 \\cdot 2 + 4 \\cdot (-1) - 22 \\rvert}{\\sqrt{3^2 + 4^2}} = \\frac{\\lvert 6 - 4 - 22 \\rvert}{5} = \\frac{20}{5} = 4.
$$`,
      },
      {
        text: `Mivel $d(O, e) = 4 = r$, az $e$ egyenes **érinti** a $k$ kört (pontosan $1$ közös pontjuk van).`,
      },
    ],
    answer: `$d(O, e) = 4 = r$, tehát az $e$ egyenes **érintője** a $k$ körnek.`,
  },

  {
    type: 'example',
    title: 'Kör és egyenes metszéspontjai, valamint a húr hossza',
    difficulty: 2,
    basedOn: 'Kör és egyenes metszéspontjai, húr hossza',
    problem: `Számítsd ki a $k: (x - 1)^2 + (y - 2)^2 = 25$ kör és az $e: y = x + 2$ egyenes metszéspontjait, majd határozd meg a körből kimetszett $AB$ húr hosszát!`,
    figure: <ChordDistanceFigure maxWidth={480} />,
    steps: [
      {
        text: `Behelyettesítjük $y = x + 2$-t a kör egyenletébe:
$$
(x - 1)^2 + (x + 2 - 2)^2 = 25 \\quad \\Longrightarrow \\quad (x - 1)^2 + x^2 = 25.
$$`,
      },
      {
        text: `Felbontjuk a zárójelet és rendezzük a másodfokú egyenletet:
$$
x^2 - 2x + 1 + x^2 = 25 \\quad \\Longrightarrow \\quad 2x^2 - 2x - 24 = 0 \\quad /:2
$$
$$
x^2 - x - 12 = 0 \\quad \\Longrightarrow \\quad (x - 4)(x + 3) = 0.
$$
Innen $x_1 = 4$ és $x_2 = -3$.`,
      },
      {
        text: `Az egyenes egyenletébe ($y = x + 2$) visszahelyettesítve:
- $x_1 = 4 \\implies y_1 = 6$, tehát $A(4; 6)$;
- $x_2 = -3 \\implies y_2 = -1$, tehát $B(-3; -1)$.`,
      },
      {
        text: `Az $AB$ húr hossza a két pont távolságképletével:
$$
AB = \\sqrt{(4 - (-3))^2 + (6 - (-1))^2} = \\sqrt{7^2 + 7^2} = \\sqrt{98} = 7\\sqrt{2} \\approx 9{,}90.
$$`,
      },
    ],
    answer: `Metszéspontok: $A(4; 6)$ és $B(-3; -1)$; a húr hossza $AB = 7\\sqrt{2}$.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Érintő egyenlete a kör egy adott pontjában',
    difficulty: 2,
    basedOn: 'A kör érintőjének egyenlete adott pontban',
    problem: `Írd fel a $k: (x - 2)^2 + (y + 3)^2 = 25$ körhöz a $P_0(5; 1)$ pontjában húzott érintő egyenletét!`,
    figure: <TangentNormalFigure maxWidth={480} />,
    steps: [
      {
        text: `Először ellenőrizzük, hogy $P_0(5; 1)$ valóban rajta van-e a körön:
$$
(5 - 2)^2 + (1 + 3)^2 = 3^2 + 4^2 = 9 + 16 = 25.
$$
Igen, $P_0$ a körvonalon van!`,
      },
      {
        text: `A kör középpontja $O(2; -3)$, így az érintő normálvektora:
$$
\\vec{n} = \\overrightarrow{OP_0} = (5 - 2;\\; 1 - (-3)) = (3;\\; 4).
$$`,
      },
      {
        text: `Az érintő egyenlete a normálvektoros (vagy szétbontási) képlettel:
$$
3(x - 5) + 4(y - 1) = 0 \\quad \\Longrightarrow \\quad 3x + 4y - 19 = 0.
$$
*(Ellenőrzés a szétbontási képlettel: $3(x - 2) + 4(y + 3) = 25 \\implies 3x - 6 + 4y + 12 = 25 \\implies 3x + 4y = 19$.)*`,
      },
    ],
    answer: `Az érintő egyenlete: $3x + 4y = 19$ (vagy $3x + 4y - 19 = 0$).`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Külső pontból húzott érintők egyenletei és érintőszakasz hossza',
    difficulty: 3,
    basedOn: 'Külső pontból húzott és adott irányú érintők',
    problem: `Határozd meg az $x^2 + y^2 = 10$ körhöz a $Q(5; 5)$ külső pontból húzott érintők egyenleteit és az érintőszakaszok hosszát!`,
    figure: <ExternalTangentsFigure maxWidth={480} />,
    steps: [
      {
        text: `Ellenőrzés: $5^2 + 5^2 = 50 > 10$, tehát $Q(5; 5)$ külső pont. Az origótól mért távolsága $OQ = \\sqrt{50}$, így az érintőszakasz hossza:
$$
t = \\sqrt{OQ^2 - r^2} = \\sqrt{50 - 10} = \\sqrt{40} = 2\\sqrt{10}.
$$`,
      },
      {
        text: `A $Q(5; 5)$ ponton átmenő, $m$ meredekségű egyenes egyenlete:
$$
y - 5 = m(x - 5) \\quad \\Longrightarrow \\quad mx - y + (5 - 5m) = 0.
$$
Az érintés feltétele $d(O, e) = r = \\sqrt{10}$:
$$
\\frac{\\lvert 5 - 5m \\rvert}{\\sqrt{m^2 + 1}} = \\sqrt{10} \\quad \\Longrightarrow \\quad 25(1 - m)^2 = 10(m^2 + 1).
$$`,
      },
      {
        text: `Elosztjuk $5$-tel és rendezzük:
$$
5(1 - 2m + m^2) = 2m^2 + 2 \\quad \\Longrightarrow \\quad 3m^2 - 10m + 3 = 0.
$$
A másodfokú egyenlet gyökei:
$$
m_{1,2} = \\frac{10 \\pm \\sqrt{100 - 36}}{6} = \\frac{10 \\pm 8}{6} \\quad \\Longrightarrow \\quad m_1 = 3,\\; m_2 = \\frac{1}{3}.
$$`,
      },
      {
        text: `A két érintő egyenlete:
- $m_1 = 3$: $y - 5 = 3(x - 5) \\implies y = 3x - 10$ (azaz $3x - y - 10 = 0$),
- $m_2 = \\frac{1}{3}$: $y - 5 = \\frac{1}{3}(x - 5) \\implies y = \\frac{1}{3}x + \\frac{10}{3}$ (azaz $x - 3y + 10 = 0$).`,
      },
    ],
    answer: `Az érintők: $3x - y - 10 = 0$ és $x - 3y + 10 = 0$; az érintőszakaszok hossza $t = 2\\sqrt{10}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Két kör kölcsönös helyzete és közös húrjának egyenlete',
    difficulty: 3,
    basedOn: 'Két kör kölcsönös helyzete és metszéspontjai',
    problem: `Adott két kör: $k_1: x^2 + y^2 = 25$ és $k_2: (x - 5)^2 + (y - 5)^2 = 25$. Állapítsd meg a két kör kölcsönös helyzetét, írd fel a közös húr egyenletét, és határozd meg a metszéspontokat!`,
    steps: [
      {
        text: `A két kör adatai: $O_1(0; 0)$, $r_1 = 5$ és $O_2(5; 5)$, $r_2 = 5$. A középpontok távolsága:
$$
d = O_1 O_2 = \\sqrt{5^2 + 5^2} = \\sqrt{50} = 5\\sqrt{2} \\approx 7{,}07.
$$
Mivel $\\lvert r_1 - r_2 \\rvert = 0 < 5\\sqrt{2} < 10 = r_1 + r_2$, a két kör **metszi egymást** ($2$ metszéspont).`,
      },
      {
        text: `Mindkét egyenletet általános alakra hozzuk:
$$
k_1:\\; x^2 + y^2 - 25 = 0, \\qquad k_2:\\; x^2 + y^2 - 10x - 10y + 25 = 0.
$$
Kivonjuk $k_2$-t $k_1$-ből:
$$
10x + 10y - 50 = 0 \\quad \\Longrightarrow \\quad x + y = 5 \\quad (y = 5 - x).
$$
Ez a közös húr egyenlete.`,
      },
      {
        text: `Behelyettesítjük $y = 5 - x$-et $k_1$-be:
$$
x^2 + (5 - x)^2 = 25 \\quad \\Longrightarrow \\quad 2x^2 - 10x + 25 = 25 \\quad \\Longrightarrow \\quad 2x(x - 5) = 0.
$$
Innen $x_1 = 0 \\implies y_1 = 5$, illetve $x_2 = 5 \\implies y_2 = 0$.`,
      },
    ],
    answer: `A két kör metszi egymást; a közös húr egyenlete $x + y = 5$; a metszéspontok $M_1(0; 5)$ és $M_2(5; 0)$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Háromszög köré írható kör egyenlete',
    difficulty: 3,
    basedOn: 'Összetett koordinátageometriai körfeladatok',
    problem: `Írd fel az $A(1; 1)$, $B(5; 1)$ és $C(3; 5)$ csúcsú háromszög köré írható kör egyenletét!`,
    steps: [
      {
        text: `Felírjuk az $AB$ oldal felezőmerőlegesét ($f_{AB}$). Az $AB$ oldal vízszintes ($y = 1$), felezőpontja $F_{AB}(3; 1)$, így a felezőmerőlegese a függőleges:
$$
f_{AB}:\\; x = 3.
$$`,
      },
      {
        text: `Felírjuk az $AC$ oldal felezőmerőlegesét ($f_{AC}$). Az $AC$ szakasz felezőpontja $F_{AC}(2; 3)$, normálvektora $\\overrightarrow{AC} = (2; 4) \\parallel (1; 2)$:
$$
1 \\cdot (x - 2) + 2 \\cdot (y - 3) = 0 \\quad \\Longrightarrow \\quad x + 2y = 8.
$$`,
      },
      {
        text: `A két felezőmerőleges metszéspontja adja a köré írt kör $O$ középpontját ($x = 3$ behelyettesítve):
$$
3 + 2y = 8 \\quad \\Longrightarrow \\quad y = 2{,}5 \\quad \\Longrightarrow \\quad O(3; 2{,}5).
$$`,
      },
      {
        text: `A sugár négyzete $r^2 = OC^2 = (3 - 3)^2 + (5 - 2{,}5)^2 = 2{,}5^2 = 6{,}25 = \\frac{25}{4}$.
*(Ellenőrzés: $OA^2 = (3 - 1)^2 + (2{,}5 - 1)^2 = 4 + 2{,}25 = 6{,}25$.)*`,
      },
    ],
    answer: `$(x - 3)^2 + (y - 2{,}5)^2 = 6{,}25$ (azaz $(x - 3)^2 + \\left(y - \\frac{5}{2}\\right)^2 = \\frac{25}{4}$).`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Középpont koordinátáinak előjelcseréje',
    wrong: `Az $(x + 3)^2 + (y - 5)^2 = 16$ kör középpontja $O(3; -5)$.`,
    why: `A középponti egyenlet $(x - u)^2 + (y - v)^2 = r^2$, amelyben **kivonás** szerepel! Ezért $(x + 3)^2 = (x - (-3))^2$, vagyis a zárójelben látható szám **ellentettje** adja a középpont koordinátáját.`,
    right: `Az $(x + 3)^2 + (y - 5)^2 = 16$ kör középpontja $O(-3; 5)$ (és sugara $r = 4$).`,
  },
  {
    type: 'mistake',
    title: 'A jobb oldalról r² helyett r leolvasása',
    wrong: `Az $(x - 1)^2 + (y + 2)^2 = 9$ kör sugara $r = 9$.`,
    why: `A kör egyenletének jobb oldalán mindig a sugár **négyzete** ($r^2$) áll, nem maga a sugár! Gyakran az ellenkező irányban is hibáznak: $r = 5$ esetén $5$-öt írnak a jobb oldalra $25$ helyett.`,
    right: `Mivel $r^2 = 9$, a kör sugara $r = \\sqrt{9} = 3$.`,
  },
  {
    type: 'mistake',
    title: 'Teljes négyzetté alakításnál a jobb oldal elfelejtése',
    wrong: `$x^2 - 6x + y^2 + 4y = 12 \\implies (x - 3)^2 + (y + 2)^2 = 12$.`,
    why: `A bal oldalhoz hozzáadtuk $3^2 = 9$-et és $2^2 = 4$-et a teljes négyzetekhez, de elfelejtettük ugyanezeket a **jobb oldalhoz** is hozzáadni! Így a sugár hibás lett.`,
    right: `Mindkét oldalhoz hozzáadva $9 + 4 = 13$-at: $(x - 3)^2 + (y + 2)^2 = 12 + 9 + 4 = 25$, tehát $r = 5$.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Érintőképlet alkalmazása a körön kívüli pontra',
    wrong: `Az $x^2 + y^2 = 25$ körhöz a $Q(7; 1)$ pontból húzott érintő egyenlete $7x + y = 25$.`,
    why: `A $Q(7; 1)$ pont **nincs rajta** a körön ($7^2 + 1^2 = 50 \\ne 25$)! A $x_0 x + y_0 y = r^2$ képlet csak körvonalbeli pontra ad érintőt; külső pontból **két** érintő indul, amelyeket a $d(O, e) = r$ feltétellel vagy Thalesz-körrel kell megkeresni.`,
    right: `Először ellenőrizd: $7^2 + 1^2 = 50 > 25$ (külső pont), majd írd fel $y - 1 = m(x - 7)$ alakban és oldd meg $d(O, e) = 5$-re ($m_1 = -\\frac{3}{4}$, $m_2 = \\frac{4}{3}$).`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Belső érintkezés elfelejtése két kör esetén',
    wrong: `Az $O_1(0; 0)$, $r_1 = 3$ kört az $O_2(5; 0)$ középpontú kör akkor érinti, ha $r_1 + r_2 = 5$, vagyis csak $r_2 = 2$ a megoldás.`,
    why: `Két kör nemcsak **kívülről** ($d = r_1 + r_2$), hanem **belülről** ($d = \\lvert r_1 - r_2 \\rvert$) is érintheti egymást! Itt egy nagyobb, $r_2 = 8$ sugarú kör belülről foglalja magába és érinti az első kört.`,
    right: `Külső érintés: $3 + r_2 = 5 \\implies r_2 = 2$; belső érintés: $\\lvert r_2 - 3 \\rvert = 5 \\implies r_2 = 8$. Mindkét megoldás érvényes!`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat (2 KOZEP + 2 EMELT) ─
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Kör középpontja, sugara és pont helyzete',
    points: 4,
    problem: `Adott a $k$ kör az $x^2 + y^2 + 4x - 6y - 3 = 0$ egyenletével.
a) Határozd meg a kör középpontjának koordinátáit és sugarát!
b) Számítással döntsd el, hogy a $P(1; 5)$ pont a kör belsejében, a körvonalon vagy a körön kívül helyezkedik-e el!`,
    steps: [
      {
        text: `**a)** Teljes négyzetté alakítjuk az egyenletet:
$$
(x^2 + 4x + 4) + (y^2 - 6y + 9) = 3 + 4 + 9 \\quad \\Longrightarrow \\quad (x + 2)^2 + (y - 3)^2 = 16.
$$
A középpont $O(-2; 3)$, a sugár $r = \\sqrt{16} = 4$.`,
      },
      {
        text: `**b)** Behelyettesítjük $P(1; 5)$-öt a kör egyenletének bal oldalába:
$$
(1 + 2)^2 + (5 - 3)^2 = 3^2 + 2^2 = 9 + 4 = 13 < 16.
$$
Mivel $13 < 16$, a $P(1; 5)$ pont a **kör belsejében** helyezkedik el.`,
      },
    ],
    answer: `a) $O(-2; 3)$, $r = 4$. b) A $P(1; 5)$ pont a kör belsejében van.`,
    scoring: [
      'a) Teljes négyzetté alakítás: **1 pont**; középpont $O(-2; 3)$ és sugár $r = 4$ megadása: **1 pont**.',
      'b) $P(1; 5)$ behelyettesítése ($13$): **1 pont**; helyes következtetés (belső pont, mert $13 < 16$): **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Kör és egyenes metszéspontjai, háromszög területe',
    points: 12,
    problem: `Adott az $O(2; -1)$ középpontú kör, amely áthalad a $P(5; 3)$ ponton, valamint az $e: x + y - 6 = 0$ egyenes.
a) Írd fel a kör egyenletét!
b) Számítsd ki a kör és az $e$ egyenes $A$ és $B$ metszéspontjainak koordinátáit!
c) Számítsd ki az $OAB$ háromszög kerületét és területét!`,
    steps: [
      {
        text: `**a)** A sugár négyzete:
$$
r^2 = OP^2 = (5 - 2)^2 + (3 - (-1))^2 = 3^2 + 4^2 = 25 \\quad (r = 5).
$$
A kör egyenlete: $(x - 2)^2 + (y + 1)^2 = 25$.`,
      },
      {
        text: `**b)** Az egyenesből $y = 6 - x$. Behelyettesítve a kör egyenletébe:
$$
(x - 2)^2 + (7 - x)^2 = 25 \\quad \\Longrightarrow \\quad (x^2 - 4x + 4) + (49 - 14x + x^2) = 25,
$$
$$
2x^2 - 18x + 28 = 0 \\quad \\Longrightarrow \\quad x^2 - 9x + 14 = 0 \\quad \\Longrightarrow \\quad (x - 2)(x - 7) = 0.
$$
Innen $x_1 = 2 \\implies y_1 = 4$, tehát $A(2; 4)$; és $x_2 = 7 \\implies y_2 = -1$, tehát $B(7; -1)$.`,
      },
      {
        text: `**c)** A háromszög két oldala sugár: $OA = OB = 5$. Az $AB$ húr hossza:
$$
AB = \\sqrt{(7 - 2)^2 + (-1 - 4)^2} = \\sqrt{25 + 25} = 5\\sqrt{2} \\approx 7{,}07.
$$
A kerület: $K = 5 + 5 + 5\\sqrt{2} = 10 + 5\\sqrt{2} \\approx 17{,}07$.
Mivel $OA^2 + OB^2 = 25 + 25 = 50 = AB^2$, az $OAB$ háromszög az $O$ csúcsnál **derékszögű** (szintén látható: $\\overrightarrow{OA} = (0; 5) \\perp \\overrightarrow{OB} = (5; 0)$), így területe:
$$
T = \\frac{OA \\cdot OB}{2} = \\frac{5 \\cdot 5}{2} = 12{,}5.
$$`,
      },
    ],
    answer: `a) $(x - 2)^2 + (y + 1)^2 = 25$. b) $A(2; 4)$ és $B(7; -1)$. c) $K = 10 + 5\\sqrt{2} \\approx 17{,}07$, $T = 12{,}5$.`,
    scoring: [
      'a) $r^2 = 25$ kiszámítása: **2 pont**; kör egyenletének felírása: **1 pont**.',
      'b) Behelyettesítés és másodfokú egyenlet ($x^2 - 9x + 14 = 0$): **3 pont**; $A(2; 4)$ és $B(7; -1)$ megadása: **2 pont**.',
      'c) $AB = 5\\sqrt{2}$ és kerület ($10 + 5\\sqrt{2}$): **2 pont**; terület ($T = 12{,}5$, akár derékszöggel, akár magassággal): **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Érintő adott pontban és paraméteres érintő',
    points: 14,
    problem: `Adott a $k: x^2 + y^2 - 4x + 2y - 20 = 0$ egyenletű kör.
a) Határozd meg a kör középpontját és sugarát!
b) Igazold, hogy a $P_0(6; 2)$ pont rajta van a körön, majd írd fel a körhöz $P_0$-ban húzott $e$ érintő egyenletét!
c) Határozd meg az $e$-vel párhuzamos másik érintő ($f$) egyenletét, valamint a két érintő közötti távolságot!`,
    steps: [
      {
        text: `**a)** Teljes négyzetté alakítással:
$$
(x - 2)^2 + (y + 1)^2 = 20 + 4 + 1 = 25.
$$
A középpont $O(2; -1)$, a sugár $r = 5$.`,
      },
      {
        text: `**b)** $P_0(6; 2)$ behelyettesítve: $(6 - 2)^2 + (2 + 1)^2 = 16 + 9 = 25$, tehát $P_0 \\in k$.
A normálvektor $\\vec{n} = \\overrightarrow{OP_0} = (4; 3)$, így az $e$ érintő egyenlete:
$$
4(x - 6) + 3(y - 2) = 0 \\quad \\Longrightarrow \\quad 4x + 3y - 30 = 0.
$$`,
      },
      {
        text: `**c)** Az $e$-vel párhuzamos egyenesek egyenlete $4x + 3y + c = 0$. Az érintés feltétele $d(O, f) = 5$:
$$
\\frac{\\lvert 4 \\cdot 2 + 3 \\cdot (-1) + c \\rvert}{\\sqrt{4^2 + 3^2}} = 5 \\quad \\Longrightarrow \\quad \\lvert 5 + c \\rvert = 25.
$$
Innen $5 + c = 25 \\implies c_1 = 20$, vagy $5 + c = -25 \\implies c_2 = -30$ (ez maga $e$).
Tehát a másik érintő: $f: 4x + 3y + 20 = 0$.
*(Ellenőrzés: a két párhuzamos érintő távolsága a kör átmérője, $2r = 10$; képlettel $\\frac{\\lvert 20 - (-30) \\rvert}{5} = 10$.)*`,
      },
    ],
    answer: `a) $O(2; -1)$, $r = 5$. b) $e: 4x + 3y - 30 = 0$. c) $f: 4x + 3y + 20 = 0$, távolságuk $10$.`,
    scoring: [
      'a) Középponti alak, $O(2; -1)$ és $r = 5$: **3 pont**.',
      'b) $P_0 \\in k$ igazolása: **1 pont**; $\\vec{n} = (4; 3)$ és $e: 4x + 3y - 30 = 0$: **4 pont**.',
      'c) Párhuzamos egyenes $4x + 3y + c = 0$ és $d(O, f) = 5$ felírása: **3 pont**; $f: 4x + 3y + 20 = 0$: **2 pont**; távolság ($10$): **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Két kör érintkezése és közös érintője',
    points: 15,
    problem: `Adott a $k_1: (x - 1)^2 + (y - 2)^2 = 16$ kör és az $O_2(9; 8)$ pont.
a) Mekkora $r_2$ sugarú $O_2$ középpontú $k_2$ kör érinti a $k_1$ kört? Add meg az összes lehetséges megoldást!
b) A kisebbik sugárhoz tartozó (kívülről érintő) $k_2$ kör esetén határozd meg a két kör $E$ érintési pontjának koordinátáit!
c) Írd fel a két kör $E$ pontban húzott közös érintőjének egyenletét!`,
    steps: [
      {
        text: `**a)** A $k_1$ kör adatai: $O_1(1; 2)$, $r_1 = 4$. A két középpont távolsága:
$$
d = O_1 O_2 = \\sqrt{(9 - 1)^2 + (8 - 2)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10.
$$
- **Külső érintkezés:** $r_1 + r_2 = d \\implies 4 + r_2 = 10 \\implies r_2 = 6$.
- **Belső érintkezés:** $\\lvert r_2 - r_1 \\rvert = d \\implies \\lvert r_2 - 4 \\rvert = 10$. Mivel $r_2 > 0$, innen $r_2 = 14$.`,
      },
      {
        text: `**b)** Külső érintkezésnél ($r_1 = 4$, $r_2 = 6$) az $E$ érintési pont az $O_1 O_2$ szakaszt $O_1$-től $4 : 6 = 2 : 3$ arányban osztja:
$$
\\overrightarrow{O_1 O_2} = (8; 6), \\qquad \\overrightarrow{O_1 E} = \\frac{4}{10} \\overrightarrow{O_1 O_2} = \\frac{2}{5}(8; 6) = (3{,}2;\\; 2{,}4).
$$
Így az érintési pont:
$$
E = (1 + 3{,}2;\\; 2 + 2{,}4) = (4{,}2;\\; 4{,}4).
$$
*(Ellenőrzés: $(4{,}2 - 1)^2 + (4{,}4 - 2)^2 = 3{,}2^2 + 2{,}4^2 = 10{,}24 + 5{,}76 = 16$.)*`,
      },
      {
        text: `**c)** A közös érintő merőleges az $O_1 O_2$ centrálisra, így normálvektora $\\overrightarrow{O_1 O_2} = (8; 6) \\parallel (4; 3)$, és átmegy $E(4{,}2; 4{,}4)$-en:
$$
4(x - 4{,}2) + 3(y - 4{,}4) = 0 \\quad \\Longrightarrow \\quad 4x + 3y - 30 = 0.
$$
*(Ellenőrzés hatványvonallal: $k_1 - k_2$ is pontosan $4x + 3y - 30 = 0$-t ad!)*`,
      },
    ],
    answer: `a) $r_2 = 6$ (külső érintés) vagy $r_2 = 14$ (belső érintés). b) $E(4{,}2; 4{,}4)$. c) $4x + 3y - 30 = 0$.`,
    scoring: [
      'a) $d = O_1 O_2 = 10$: **2 pont**; külső érintés ($r_2 = 6$): **2 pont**; belső érintés ($r_2 = 14$): **2 pont**.',
      'b) Az osztáspont-arány ($4:6$) felismerése és $E(4{,}2; 4{,}4)$ kiszámítása: **5 pont**.',
      'c) Normálvektor $(4; 3)$ (vagy hatványvonal) és $4x + 3y - 30 = 0$ felírása: **4 pont**.',
    ],
  },
];
