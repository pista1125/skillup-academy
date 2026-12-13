import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DistancePythagorasFigure,
  PointLineDistanceFigure,
  RatioDivisionPointFigure,
  TriangleCentroidFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.2 Pontok, felezőpont, osztópont, távolság – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const pontokTavolsagExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Két pont távolsága és ismeretlen koordináta meghatározása',
    difficulty: 1,
    basedOn: 'Két pont távolsága a síkban',
    problem: `Adott az $A(-3; 4)$ és a $B(5; -2)$ pont.
a) Számítsd ki az $A$ és $B$ pontok távolságát!
b) Határozd meg azokat a $C(x; 1)$ pontokat, amelyek az $A$ ponttól pontosan $5$ egység távolságra vannak!`,
    figure: <DistancePythagorasFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A két pont távolságképletével (a negatív számokat zárójelbe téve):
$$
d(A, B) = \\sqrt{(5 - (-3))^2 + (-2 - 4)^2} = \\sqrt{8^2 + (-6)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10.
$$`,
      },
      {
        text: `**b)** Felírjuk a $d(A, C) = 5$ feltételt, és mindkét oldalt négyzetre emeljük:
$$
(x - (-3))^2 + (1 - 4)^2 = 5^2 \\quad \\Longrightarrow \\quad (x + 3)^2 + 9 = 25 \\quad \\Longrightarrow \\quad (x + 3)^2 = 16.
$$`,
      },
      {
        text: `Gyököt vonva két megoldást kapunk:
$$
x + 3 = 4 \\;\\Longrightarrow\\; x_1 = 1, \\qquad \\text{vagy} \\qquad x + 3 = -4 \\;\\Longrightarrow\\; x_2 = -7.
$$`,
      },
    ],
    answer: `a) $d(A, B) = 10$. b) Két ilyen pont van: $C_1(1; 1)$ és $C_2(-7; 1)$.`,
  },

  {
    type: 'example',
    title: 'Szakasz felezőpontja és középpontos tükrözés',
    difficulty: 1,
    basedOn: 'Szakasz felezőpontja és középpontos tükrözés',
    problem: `Adott az $A(-4; 7)$ és a $B(6; -1)$ pont.
a) Számítsd ki az $AB$ szakasz $F$ felezőpontját!
b) Tükrözd a $P(2; -5)$ pontot erre az $F$ pontra! Add meg a $P'$ tükörkép koordinátáit!`,
    steps: [
      {
        text: `**a)** A felezőpont koordinátái a végpontok koordinátáinak számtani közepei:
$$
F\\left(\\frac{-4 + 6}{2};\\; \\frac{7 + (-1)}{2}\\right) = F\\left(\\frac{2}{2};\\; \\frac{6}{2}\\right) = F(1; 3).
$$`,
      },
      {
        text: `**b)** Mivel $F$ a $PP'$ szakasz felezőpontja, $P' = 2F - P$:
$$
x_{P'} = 2 \\cdot 1 - 2 = 0, \\qquad y_{P'} = 2 \\cdot 3 - (-5) = 6 + 5 = 11.
$$
*(Ellenőrzés: $P(2; -5)$ és $P'(0; 11)$ felezőpontja $\\left(\\frac{2+0}{2};\\, \\frac{-5+11}{2}\\right) = (1; 3) = F$.)*`,
      },
    ],
    answer: `a) $F(1; 3)$. b) $P'(0; 11)$.`,
  },

  {
    type: 'example',
    title: 'Szakasz két harmadolópontjának meghatározása',
    difficulty: 1,
    basedOn: 'Szakasz harmadolópontjai',
    problem: `Határozd meg az $A(-5; 2)$ és $B(7; -4)$ pontok által meghatározott $AB$ szakasz két harmadolópontját ($H_1$-et és $H_2$-t)!`,
    steps: [
      {
        text: `Az $A$-hoz közelebbi $H_1$ harmadolópontban $A$ kapja a $2$-es súlyt:
$$
H_1\\left(\\frac{2 \\cdot (-5) + 7}{3};\\; \\frac{2 \\cdot 2 + (-4)}{3}\\right) = H_1\\left(\\frac{-3}{3};\\; \\frac{0}{3}\\right) = H_1(-1; 0).
$$`,
      },
      {
        text: `A $B$-hez közelebbi $H_2$ harmadolópontban $B$ kapja a $2$-es súlyt:
$$
H_2\\left(\\frac{-5 + 2 \\cdot 7}{3};\\; \\frac{2 + 2 \\cdot (-4)}{3}\\right) = H_2\\left(\\frac{9}{3};\\; \\frac{-6}{3}\\right) = H_2(3; -2).
$$`,
      },
      {
        text: `**Ellenőrzés vektoros lépkedéssel:** $\\overrightarrow{AB} = (12; -6)$, ennek harmada $(4; -2)$. Valóban: $(-5; 2) \\xrightarrow{+(4;-2)} (-1; 0) \\xrightarrow{+(4;-2)} (3; -2) \\xrightarrow{+(4;-2)} (7; -4)$.`,
      },
    ],
    answer: `A két harmadolópont $H_1(-1; 0)$ és $H_2(3; -2)$.`,
  },

  {
    type: 'example',
    title: 'Háromszög súlypontja és hiányzó csúcs visszakeresése',
    difficulty: 2,
    basedOn: 'A háromszög súlypontja',
    problem: `a) Számítsd ki az $A(-2; 1)$, $B(4; -3)$, $C(7; 8)$ csúcsú háromszög $S$ súlypontját!
b) Egy másik, $PQR$ háromszög két csúcsa $P(1; 5)$ és $Q(-3; 2)$, súlypontja pedig $S_2(2; 1)$. Határozd meg a harmadik $R$ csúcs koordinátáit!`,
    figure: <TriangleCentroidFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** A súlypont a három csúcs koordinátáinak átlaga:
$$
S\\left(\\frac{-2 + 4 + 7}{3};\\; \\frac{1 + (-3) + 8}{3}\\right) = S\\left(\\frac{9}{3};\\; \\frac{6}{3}\\right) = S(3; 2).
$$`,
      },
      {
        text: `**b)** A súlypontképletből $R = 3S_2 - P - Q$:
$$
x_R = 3 \\cdot 2 - 1 - (-3) = 6 - 1 + 3 = 8, \\qquad
y_R = 3 \\cdot 1 - 5 - 2 = 3 - 7 = -4.
$$`,
      },
    ],
    answer: `a) $S(3; 2)$. b) $R(8; -4)$.`,
  },

  {
    type: 'example',
    title: 'Paralelogramma negyedik csúcsa és átlóinak hossza',
    difficulty: 2,
    basedOn: 'Paralelogramma negyedik csúcsa',
    problem: `Az $ABCD$ paralelogramma három csúcsa $A(-1; 2)$, $B(4; 0)$ és $C(5; 6)$. Határozd meg a $D$ csúcs koordinátáit, az átlók közös $K$ metszéspontját, valamint a két átló hosszát!`,
    steps: [
      {
        text: `Mivel az $AC$ és $BD$ átlók felezik egymást, $A + C = B + D$, ahonnan:
$$
x_D = x_A + x_C - x_B = -1 + 5 - 4 = 0, \\qquad
y_D = y_A + y_C - y_B = 2 + 6 - 0 = 8.
$$
Tehát $D(0; 8)$.`,
      },
      {
        text: `Az átlók közös $K$ felezőpontja (az $AC$ átló felezőpontja):
$$
K\\left(\\frac{-1 + 5}{2};\\; \\frac{2 + 6}{2}\\right) = K(2; 4).
$$
*(Ellenőrzés $BD$-vel: $\\left(\\frac{4 + 0}{2};\\, \\frac{0 + 8}{2}\\right) = (2; 4)$.)*`,
      },
      {
        text: `A két átló hossza:
$$
d(A, C) = \\sqrt{(5 - (-1))^2 + (6 - 2)^2} = \\sqrt{36 + 16} = \\sqrt{52} = 2\\sqrt{13},
$$
$$
d(B, D) = \\sqrt{(0 - 4)^2 + (8 - 0)^2} = \\sqrt{16 + 64} = \\sqrt{80} = 4\\sqrt{5}.
$$`,
      },
    ],
    answer: `$D(0; 8)$, $K(2; 4)$, $AC = 2\\sqrt{13} \\approx 7{,}21$, $BD = 4\\sqrt{5} \\approx 8{,}94$.`,
  },

  {
    type: 'example',
    title: 'Derékszögű és egyenlő szárú háromszög igazolása koordinátákkal',
    difficulty: 2,
    basedOn: 'Síkidomok vizsgálata koordinátákkal',
    problem: `Adott az $A(1; 2)$, $B(5; 0)$ és $C(3; 6)$ pont. Igazold, hogy az $ABC$ háromszög derékszögű és egyenlő szárú, majd számítsd ki a kerületét és a területét!`,
    steps: [
      {
        text: `Számítsuk ki a három oldal hosszának négyzetét:
$$
AB^2 = (5 - 1)^2 + (0 - 2)^2 = 16 + 4 = 20,
$$
$$
AC^2 = (3 - 1)^2 + (6 - 2)^2 = 4 + 16 = 20,
$$
$$
BC^2 = (3 - 5)^2 + (6 - 0)^2 = 4 + 36 = 40.
$$`,
      },
      {
        text: `Mivel $AB^2 = AC^2 = 20$, az $AB$ és $AC$ oldalak egyenlők ($AB = AC = \\sqrt{20} = 2\\sqrt{5}$), tehát a háromszög **egyenlő szárú**.
Továbbá $AB^2 + AC^2 = 20 + 20 = 40 = BC^2$, így a Pitagorasz-tétel megfordítása miatt a háromszög az **$A$ csúcsnál derékszögű**.`,
      },
      {
        text: `A kerület és a terület ($BC = \\sqrt{40} = 2\\sqrt{10}$):
$$
K = 2\\sqrt{5} + 2\\sqrt{5} + 2\\sqrt{10} = 4\\sqrt{5} + 2\\sqrt{10} \\approx 15{,}27, \\qquad
T = \\frac{AB \\cdot AC}{2} = \\frac{\\sqrt{20} \\cdot \\sqrt{20}}{2} = 10.
$$`,
      },
    ],
    answer: `Az $ABC$ háromszög $A$-nál derékszögű, egyenlő szárú; $K = 4\\sqrt{5} + 2\\sqrt{10} \\approx 15{,}27$, $T = 10$.`,
  },

  {
    type: 'example',
    title: 'Rombusz tulajdonságainak igazolása, kerülete és területe',
    difficulty: 2,
    basedOn: 'Síkidomok vizsgálata koordinátákkal',
    problem: `Igazold, hogy az $A(0; 1)$, $B(4; 4)$, $C(8; 1)$, $D(4; -2)$ pontok egy rombusz csúcsai, majd számítsd ki a rombusz kerületét és területét!`,
    steps: [
      {
        text: `Számítsuk ki mind a négy oldal hosszát:
$$
AB = \\sqrt{(4-0)^2 + (4-1)^2} = \\sqrt{16 + 9} = 5, \\qquad
BC = \\sqrt{(8-4)^2 + (1-4)^2} = \\sqrt{16 + 9} = 5,
$$
$$
CD = \\sqrt{(4-8)^2 + (-2-1)^2} = \\sqrt{16 + 9} = 5, \\qquad
DA = \\sqrt{(0-4)^2 + (1-(-2))^2} = \\sqrt{16 + 9} = 5.
$$
Mivel mind a négy oldal egyenlő hosszúságú ($a = 5$), az $ABCD$ négyszög valóban **rombusz**.`,
      },
      {
        text: `Az átlók hossza (a $y_A = y_C = 1$ és $x_B = x_D = 4$ miatt különösen egyszerű):
$$
e = AC = |8 - 0| = 8, \\qquad f = BD = |4 - (-2)| = 6.
$$`,
      },
      {
        text: `A rombusz kerülete és területe:
$$
K = 4a = 4 \\cdot 5 = 20, \\qquad T = \\frac{e \\cdot f}{2} = \\frac{8 \\cdot 6}{2} = 24.
$$`,
      },
    ],
    answer: `$AB = BC = CD = DA = 5$ (rombusz); $K = 20$, $T = 24$.`,
  },

  // ── 8–11. EMELT példák ───────────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Szakasz adott arányú belső osztópontja',
    difficulty: 2,
    basedOn: 'Szakasz adott arányú osztópontja',
    problem: `Adott az $A(-3; 7)$ és a $B(7; -3)$ pont. Határozd meg az $AB$ szakasz azon $H$ belső osztópontját, amelyre $AH : HB = 3 : 2$!`,
    figure: <RatioDivisionPointFigure maxWidth={480} />,
    steps: [
      {
        text: `Az $AH : HB = m : n = 3 : 2$ arányban $m = 3$ és $n = 2$. A keresztbe súlyozott átlag képletével ($A$ kapja az $n = 2$, $B$ pedig az $m = 3$ súlyt):
$$
H = \\frac{2A + 3B}{3 + 2} = \\left(\\frac{2 \\cdot (-3) + 3 \\cdot 7}{5};\\; \\frac{2 \\cdot 7 + 3 \\cdot (-3)}{5}\\right).
$$`,
      },
      {
        text: `Kiszámolva a koordinátákat:
$$
x_H = \\frac{-6 + 21}{5} = \\frac{15}{5} = 3, \\qquad y_H = \\frac{14 - 9}{5} = \\frac{5}{5} = 1.
$$
*(Ellenőrzés: $AH = \\sqrt{6^2 + (-6)^2} = 6\\sqrt{2}$ és $HB = \\sqrt{4^2 + (-4)^2} = 4\\sqrt{2}$, arányuk $6\\sqrt{2} : 4\\sqrt{2} = 3 : 2$.)*`,
      },
    ],
    answer: `A keresett osztópont $H(3; 1)$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Pont és egyenes távolsága, paraméteres körérintés',
    difficulty: 3,
    basedOn: 'Pont és egyenes távolsága',
    problem: `a) Számítsd ki a $P_0(2; -3)$ pont és az $e: 3x - 4y + 7 = 0$ egyenes távolságát!
b) Mely valós $k$ értékek esetén érinti az $f: 3x + 4y + k = 0$ egyenes az $O(1; -2)$ középpontú, $r = 5$ sugarú kört?`,
    figure: <PointLineDistanceFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** Az $e$ egyenes már nullára rendezett ($A = 3, B = -4, C = 7$). A pont–egyenes távolságképlettel:
$$
d(P_0, e) = \\frac{|3 \\cdot 2 - 4 \\cdot (-3) + 7|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 12 + 7|}{\\sqrt{25}} = \\frac{25}{5} = 5.
$$`,
      },
      {
        text: `**b)** Az érintés feltétele, hogy a kör középpontjának távolsága az egyenestől egyenlő legyen a sugárral, azaz $d(O, f) = 5$:
$$
\\frac{|3 \\cdot 1 + 4 \\cdot (-2) + k|}{\\sqrt{3^2 + 4^2}} = 5 \\quad \\Longrightarrow \\quad \\frac{|k - 5|}{5} = 5 \\quad \\Longrightarrow \\quad |k - 5| = 25.
$$`,
      },
      {
        text: `Az abszolútértékes egyenlet két megoldása:
$$
k - 5 = 25 \\;\\Longrightarrow\\; k_1 = 30, \\qquad \\text{vagy} \\qquad k - 5 = -25 \\;\\Longrightarrow\\; k_2 = -20.
$$`,
      },
    ],
    answer: `a) $d(P_0, e) = 5$. b) $k_1 = 30$ vagy $k_2 = -20$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Párhuzamos egyenesek távolsága és háromszög magassága',
    difficulty: 3,
    basedOn: 'Párhuzamos egyenesek távolsága és háromszög területe',
    problem: `a) Határozd meg az $e_1: 5x - 12y + 7 = 0$ és az $e_2: 10x - 24y - 38 = 0$ párhuzamos egyenesek távolságát!
b) Adott az $A(1; 1)$, $B(5; 4)$, $C(2; 9)$ háromszög. Számítsd ki az $AB$ oldalhoz tartozó $m_c$ magasságot és a háromszög területét!`,
    steps: [
      {
        text: `**a)** Először azonos $A, B$ együtthatókra hozzuk a két egyenletet: $e_2$-t elosztjuk $2$-vel, így $e_2: 5x - 12y - 19 = 0$. Ekkor $A = 5, B = -12, C_1 = 7, C_2 = -19$:
$$
d(e_1, e_2) = \\frac{|7 - (-19)|}{\\sqrt{5^2 + (-12)^2}} = \\frac{26}{13} = 2.
$$`,
      },
      {
        text: `**b)** Az $AB$ oldal hossza: $c = AB = \\sqrt{(5-1)^2 + (4-1)^2} = \\sqrt{16 + 9} = 5$.
Az $AB$ egyenes irányvektora $\\overrightarrow{AB}(4; 3)$, így normálvektora $\\mathbf{n}(3; -4)$. Mivel $A(1; 1)$ rajta van:
$$
3x - 4y = 3 \\cdot 1 - 4 \\cdot 1 = -1 \\quad \\Longrightarrow \\quad e_{AB}: 3x - 4y + 1 = 0.
$$`,
      },
      {
        text: `A $C(2; 9)$ csúcshoz tartozó magasság és a háromszög területe:
$$
m_c = d(C, e_{AB}) = \\frac{|3 \\cdot 2 - 4 \\cdot 9 + 1|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|-29|}{5} = 5{,}8,
$$
$$
T = \\frac{c \\cdot m_c}{2} = \\frac{5 \\cdot 5{,}8}{2} = 14{,}5.
$$`,
      },
    ],
    answer: `a) $d(e_1, e_2) = 2$. b) $m_c = 5{,}8$, $T = 14{,}5$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Térbeli háromszög oldalai, felezőpontja és súlypontja',
    difficulty: 2,
    basedOn: 'Térbeli pontok távolsága és felezőpontja',
    problem: `A térben adott az $A(1; 2; -1)$, $B(5; -2; 1)$ és $C(3; 0; 6)$ pont. Számítsd ki az $AB$ oldal hosszát és $F$ felezőpontját, a $CF$ súlyvonal hosszát, valamint az $ABC$ háromszög $S$ súlypontját!`,
    steps: [
      {
        text: `Az $AB$ szakasz hossza a térbeli távolságképlettel:
$$
d(A, B) = \\sqrt{(5 - 1)^2 + (-2 - 2)^2 + (1 - (-1))^2} = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6.
$$`,
      },
      {
        text: `Az $AB$ szakasz $F$ felezőpontja és a $CF$ súlyvonal hossza:
$$
F\\left(\\frac{1 + 5}{2};\\; \\frac{2 + (-2)}{2};\\; \\frac{-1 + 1}{2}\\right) = F(3; 0; 0),
$$
$$
d(C, F) = \\sqrt{(3 - 3)^2 + (0 - 0)^2 + (0 - 6)^2} = \\sqrt{36} = 6.
$$`,
      },
      {
        text: `A térbeli háromszög $S$ súlypontja:
$$
S\\left(\\frac{1 + 5 + 3}{3};\\; \\frac{2 + (-2) + 0}{3};\\; \\frac{-1 + 1 + 6}{3}\\right) = S(3; 0; 2).
$$`,
      },
    ],
    answer: `$AB = 6$, $F(3; 0; 0)$, $CF = 6$, $S(3; 0; 2)$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Összeadás kivonás helyett vagy előjelhiba a távolságképletben',
    wrong: `Az $A(-3; 2)$ és $B(5; -4)$ pontok távolsága $\\sqrt{(5 - 3)^2 + (-4 - 2)^2} = \\sqrt{4 + 36} = \\sqrt{40}$.`,
    why: `A negatív koordinátánál elmaradt a zárójel: $x_B - x_A = 5 - (-3) = 5 + 3 = 8$, nem pedig $5 - 3 = 2$! Szintén gyakori hiba, hogy a felezőpont mintájára összeadják a koordinátákat kivonás helyett.`,
    right: `$d(A, B) = \\sqrt{(5 - (-3))^2 + (-4 - 2)^2} = \\sqrt{8^2 + (-6)^2} = \\sqrt{100} = 10$.`,
  },
  {
    type: 'mistake',
    title: 'Felezőpont és végpont képletének összekeverése',
    wrong: `Az $A(2; 6)$ pontot tükrözzük az $F(5; 1)$ pontra: $A' = \\left(\\frac{2 + 5}{2};\\, \\frac{6 + 1}{2}\\right) = (3{,}5; 3{,}5)$.`,
    why: `Ez a számítás $A$ és $F$ felezőpontját adja meg, nem pedig $A$ tükörképét $F$-re! Tükrözésnél $F$ van középen, tehát $A'$-nek $F$ túlsó oldalán kell lennie.`,
    right: `$A' = 2F - A = (2 \\cdot 5 - 2;\\, 2 \\cdot 1 - 6) = (8; -4)$.`,
  },
  {
    type: 'mistake',
    title: 'Paralelogramma negyedik csúcsánál rossz átló választása',
    wrong: `Az $ABCD$ paralelogrammában $A(1; 2)$, $B(5; 1)$, $C(6; 5)$, ezért $D = A + B - C = (0; -2)$.`,
    why: `Az $ABCD$ betűsorrendben $A$ és $C$ a szemközti csúcsok (ezek alkotják az egyik átlót), $B$ és $D$ pedig a másik átlót! Tehát $A + C = B + D$, nem pedig $A + B = C + D$.`,
    right: `Mindig a szemközti csúcsok összegéből vond ki a szomszédos (átló-pár) csúcsot: $D = A + C - B = (1 + 6 - 5;\\, 2 + 5 - 1) = (2; 6)$.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Osztópontnál az m és n súlyok felcserélése',
    wrong: `Ha $AH : HB = 1 : 4$, akkor $H = \\frac{1 \\cdot A + 4 \\cdot B}{5}$.`,
    why: `Az $1 : 4$ arány azt jelenti, hogy $H$ **közelebb van $A$-hoz**, mint $B$-hez! Ha $B$-t szorzod $4$-gyel, a pont $B$-hez húzódik el — ez pontosan a fordított ($4 : 1$) arányú pont!`,
    right: `Keresztbe kell súlyozni: $H = \\frac{nA + mB}{m + n} = \\frac{4A + 1B}{5}$.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Pont és egyenes távolságánál nem nullára rendezett egyenlet vagy rossz nevező',
    wrong: `A $P_0(2; 1)$ pont távolsága a $3x + 4y = 5$ egyenestől $\\frac{|3 \\cdot 2 + 4 \\cdot 1 + 5|}{\\sqrt{2^2 + 1^2}} = \\frac{15}{\\sqrt{5}}$.`,
    why: `Két hiba is van egyszerre: (1) a $3x + 4y = 5$ egyenletet előbb $3x + 4y - 5 = 0$ alakra kell rendezni ($C = -5$, nem $+5$!), és (2) a nevezőben az egyenes normálvektorának hossza ($\\sqrt{A^2 + B^2} = \\sqrt{3^2 + 4^2} = 5$) áll, nem a pont koordinátái!`,
    right: `$d(P_0, e) = \\frac{|3 \\cdot 2 + 4 \\cdot 1 - 5|}{\\sqrt{3^2 + 4^2}} = \\frac{5}{5} = 1$.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat (2 KOZEP + 2 EMELT) ─
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Távolság, felezőpont és tükrözés',
    points: 4,
    problem: `Adott a koordináta-rendszerben az $A(-2; 5)$ és a $B(6; -1)$ pont.
a) Számítsd ki az $AB$ szakasz hosszát és $F$ felezőpontjának koordinátáit!
b) Határozd meg annak a $C$ pontnak a koordinátáit, amelyre $B$ az $AC$ szakasz felezőpontja!`,
    steps: [
      {
        text: `**a)** Az $AB$ szakasz hossza és felezőpontja:
$$
d(A, B) = \\sqrt{(6 - (-2))^2 + (-1 - 5)^2} = \\sqrt{8^2 + (-6)^2} = \\sqrt{100} = 10,
$$
$$
F\\left(\\frac{-2 + 6}{2};\\; \\frac{5 + (-1)}{2}\\right) = F(2; 2).
$$`,
      },
      {
        text: `**b)** Mivel $B$ az $AC$ szakasz felezőpontja, $C = 2B - A$:
$$
x_C = 2 \\cdot 6 - (-2) = 14, \\qquad y_C = 2 \\cdot (-1) - 5 = -7.
$$`,
      },
    ],
    answer: `a) $d(A, B) = 10$, $F(2; 2)$. b) $C(14; -7)$.`,
    scoring: [
      'a) A távolság helyes kiszámítása ($10$): **1 pont**; a felezőpont ($F(2; 2)$): **1 pont**.',
      'b) A $C = 2B - A$ összefüggés felírása és $C(14; -7)$ kiszámítása: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Háromszög típusa, súlypontja és négyzetté kiegészítése',
    points: 12,
    problem: `A koordináta-rendszerben adott az $A(-1; 1)$, $B(5; 3)$ és $C(3; 9)$ pont.
a) Igazold számítással, hogy az $ABC$ háromszög derékszögű és egyenlő szárú, majd számítsd ki a területét!
b) Határozd meg az $ABC$ háromszög $S$ súlypontjának és az $AC$ oldal $K$ felezőpontjának koordinátáit!
c) Add meg a $D$ pont koordinátáit úgy, hogy az $ABCD$ négyszög négyzet legyen, és számítsd ki a négyzet kerületét!`,
    steps: [
      {
        text: `**a)** Az oldalak hosszának négyzetei:
$$
AB^2 = (5 - (-1))^2 + (3 - 1)^2 = 36 + 4 = 40,
$$
$$
BC^2 = (3 - 5)^2 + (9 - 3)^2 = 4 + 36 = 40,
$$
$$
AC^2 = (3 - (-1))^2 + (9 - 1)^2 = 16 + 64 = 80.
$$
Mivel $AB = BC = \\sqrt{40} = 2\\sqrt{10}$, a háromszög egyenlő szárú; mivel $AB^2 + BC^2 = 40 + 40 = 80 = AC^2$, a $B$ csúcsnál derékszögű is. Területe:
$$
T = \\frac{AB \\cdot BC}{2} = \\frac{\\sqrt{40} \\cdot \\sqrt{40}}{2} = 20.
$$`,
      },
      {
        text: `**b)** A súlypont és az $AC$ felezőpontja:
$$
S\\left(\\frac{-1 + 5 + 3}{3};\\; \\frac{1 + 3 + 9}{3}\\right) = S\\left(\\frac{7}{3};\\; \\frac{13}{3}\\right), \\qquad
K\\left(\\frac{-1 + 3}{2};\\; \\frac{1 + 9}{2}\\right) = K(1; 5).
$$`,
      },
      {
        text: `**c)** Mivel az $ABC$ háromszög $B$-nél derékszögű és $AB = BC$, az $ABCD$ paralelogramma automatikusan **négyzet** lesz! A negyedik csúcs:
$$
D = A + C - B = (-1 + 3 - 5;\\; 1 + 9 - 3) = (-3; 7).
$$
A négyzet oldala $a = 2\\sqrt{10}$, így kerülete $K_{\\text{négyzet}} = 4a = 8\\sqrt{10} \\approx 25{,}30$.`,
      },
    ],
    answer: `a) $B$-nél derékszögű, egyenlő szárú, $T = 20$. b) $S\\left(\\frac{7}{3}; \\frac{13}{3}\\right)$, $K(1; 5)$. c) $D(-3; 7)$, $K_{\\text{négyzet}} = 8\\sqrt{10} \\approx 25{,}30$.`,
    scoring: [
      'a) Mindhárom oldal négyzetének kiszámítása ($40, 40, 80$): **3 pont**; egyenlő szárúság és Pitagorasz-tétel megfordítása: **2 pont**; terület ($20$): **1 pont**.',
      'b) $S\\left(\\frac{7}{3}; \\frac{13}{3}\\right)$: **2 pont**; $K(1; 5)$: **1 pont**.',
      'c) $D = A + C - B = (-3; 7)$: **2 pont**; a négyzet kerülete ($8\\sqrt{10}$): **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Háromszög magassága, területe és osztópontja',
    points: 14,
    problem: `Adott az $A(-2; 1)$, $B(6; 7)$ és $C(2; -2)$ csúcsú háromszög.
a) Számítsd ki az $AB$ oldal hosszát, és írd fel az $AB$ egyenes általános ($Ax + By + C = 0$) egyenletét!
b) A pont–egyenes távolságképlet segítségével számítsd ki a $C$ csúcshoz tartozó $m_c$ magasságot és az $ABC$ háromszög területét!
c) Határozd meg az $AB$ szakasz azon $H$ belső osztópontját, amelyre $AH : HB = 3 : 2$, majd számítsd ki a $CHB$ háromszög területét!`,
    steps: [
      {
        text: `**a)** Az $AB$ oldal hossza:
$$
AB = \\sqrt{(6 - (-2))^2 + (7 - 1)^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10.
$$
Az $AB$ egyenes irányvektora $\\overrightarrow{AB}(8; 6) \\parallel (4; 3)$, ezért normálvektora $\\mathbf{n}(3; -4)$. Mivel $A(-2; 1)$ rajta van:
$$
3x - 4y = 3(-2) - 4(1) = -10 \\quad \\Longrightarrow \\quad e_{AB}: 3x - 4y + 10 = 0.
$$`,
      },
      {
        text: `**b)** A $C(2; -2)$ csúcs távolsága az $e_{AB}$ egyenestől:
$$
m_c = d(C, e_{AB}) = \\frac{|3 \\cdot 2 - 4 \\cdot (-2) + 10|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 8 + 10|}{5} = \\frac{24}{5} = 4{,}8.
$$
Az $ABC$ háromszög területe:
$$
T_{ABC} = \\frac{AB \\cdot m_c}{2} = \\frac{10 \\cdot 4{,}8}{2} = 24.
$$`,
      },
      {
        text: `**c)** Az $AH : HB = 3 : 2$ arányú osztópont keresztbe súlyozva:
$$
H = \\frac{2A + 3B}{5} = \\left(\\frac{2(-2) + 3 \\cdot 6}{5};\\; \\frac{2 \\cdot 1 + 3 \\cdot 7}{5}\\right) = \\left(\\frac{14}{5};\\; \\frac{23}{5}\\right) = (2{,}8;\\; 4{,}6).
$$
Mivel a $CHB$ és az $ABC$ háromszög $C$-hez tartozó magassága közös ($m_c$), a területeik aránya az alapok aránya ($HB : AB = 2 : 5$):
$$
T_{CHB} = \\frac{2}{5} \\cdot T_{ABC} = \\frac{2}{5} \\cdot 24 = 9{,}6.
$$`,
      },
    ],
    answer: `a) $AB = 10$, $3x - 4y + 10 = 0$. b) $m_c = 4{,}8$, $T_{ABC} = 24$. c) $H(2{,}8; 4{,}6)$, $T_{CHB} = 9{,}6$.`,
    scoring: [
      'a) $AB = 10$: **2 pont**; $e_{AB}: 3x - 4y + 10 = 0$ egyenletének felírása: **3 pont**.',
      'b) $m_c = 4{,}8$ a pont–egyenes távolságképlettel: **3 pont**; $T_{ABC} = 24$: **1 pont**.',
      'c) A keresztbe súlyozott osztópont $H(2{,}8; 4{,}6)$: **3 pont**; $T_{CHB} = 9{,}6$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kör érintői és párhuzamos egyenesek távolsága',
    points: 15,
    problem: `Adott a $K(2; -1)$ középpontú, $r = 5$ sugarú kör és az $e_1: 3x + 4y - 27 = 0$ egyenes.
a) Igazold a pont–egyenes távolságképlettel, hogy az $e_1$ egyenes érinti a kört!
b) Határozd meg a kör másik, $e_1$-gyel párhuzamos $e_2$ érintőjének egyenletét, és ellenőrizd a párhuzamos egyenesek távolságképletével, hogy $d(e_1, e_2) = 2r$!
c) A $P(7; 11)$ pontból érintőt húzunk a körhöz. Mekkora a $P$ pont és az érintési pont közötti érintőszakasz hossza?`,
    steps: [
      {
        text: `**a)** Kiszámítjuk a $K(2; -1)$ középpont távolságát az $e_1$ egyenestől:
$$
d(K, e_1) = \\frac{|3 \\cdot 2 + 4 \\cdot (-1) - 27|}{\\sqrt{3^2 + 4^2}} = \\frac{|6 - 4 - 27|}{5} = \\frac{|-25|}{5} = 5 = r.
$$
Mivel a távolság egyenlő a sugárral, $e_1$ valóban érinti a kört.`,
      },
      {
        text: `**b)** Az $e_1$-gyel párhuzamos egyenesek egyenlete $3x + 4y + c = 0$. Az érintés feltétele $d(K, e_2) = 5$:
$$
\\frac{|3 \\cdot 2 + 4 \\cdot (-1) + c|}{5} = 5 \\quad \\Longrightarrow \\quad |2 + c| = 25.
$$
Innen $c_1 = -27$ (ez $e_1$), illetve $c_2 = 23$, tehát $e_2: 3x + 4y + 23 = 0$.
A két párhuzamos érintő távolsága:
$$
d(e_1, e_2) = \\frac{|-27 - 23|}{\\sqrt{3^2 + 4^2}} = \\frac{50}{5} = 10 = 2r.
$$`,
      },
      {
        text: `**c)** Először kiszámítjuk a $P(7; 11)$ és a $K(2; -1)$ középpont távolságát:
$$
d(P, K) = \\sqrt{(7 - 2)^2 + (11 - (-1))^2} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13.
$$
Mivel az érintő merőleges az érintési pontba húzott sugárra, a $PKE$ derékszögű háromszögben Pitagorasz-tétellel:
$$
t = \\sqrt{d(P, K)^2 - r^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12.
$$`,
      },
    ],
    answer: `a) $d(K, e_1) = 5 = r$ (érinti). b) $e_2: 3x + 4y + 23 = 0$, $d(e_1, e_2) = 10 = 2r$. c) Az érintőszakasz hossza $t = 12$.`,
    scoring: [
      'a) $d(K, e_1) = 5 = r$ igazolása: **4 pont**.',
      'b) $3x + 4y + c = 0$ és $|2 + c| = 25$ felírása: **3 pont**; $e_2: 3x + 4y + 23 = 0$: **2 pont**; $d(e_1, e_2) = 10 = 2r$ ellenőrzése: **2 pont**.',
      'c) $d(P, K) = 13$ kiszámítása: **2 pont**; Pitagorasz-tétellel $t = 12$: **2 pont**.',
    ],
  },
];
